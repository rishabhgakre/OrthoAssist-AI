"""
Bone Segmentation — classical OpenCV approach (no separate deep model needed).

Bones show up as the brightest, highest-contrast regions in an X-ray, so
within the YOLO-detected bounding box we can reliably isolate the bone
using adaptive thresholding + contour detection, without needing a
pixel-level annotated dataset (which doesn't cleanly exist for this task).

Pipeline (within the ROI only):
    Crop to YOLO bbox
        -> Grayscale + CLAHE (contrast enhancement)
        -> Gaussian blur (denoise)
        -> Otsu thresholding (bone = bright = foreground)
        -> ALL significant contours = the bone piece(s)
        -> Binary mask

NOTE: we intentionally keep ALL significant contours, not just the largest.
A fractured bone often appears as 2+ separate pieces (above/below the
fracture line) — discarding smaller pieces would throw away exactly the
information needed to measure the fracture gap (see measurements.py).
"""

from dataclasses import dataclass
from typing import Optional, Tuple

import cv2
import numpy as np


@dataclass
class SegmentationResult:
    mask: np.ndarray            # binary mask, same size as the cropped ROI
    contour: np.ndarray         # the single largest contour (for simple use cases)
    roi_offset: Tuple[int, int]  # (x1, y1) offset of ROI within original image
    enhanced: Optional[np.ndarray] = None  # grayscale + CLAHE ROI, used to find the thin fracture line


def preprocess_xray(image: np.ndarray) -> np.ndarray:
    """Standard X-ray cleanup: grayscale, CLAHE contrast enhancement, denoise."""
    if len(image.shape) == 3:
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    else:
        gray = image

    clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
    enhanced = clahe.apply(gray)
    denoised = cv2.GaussianBlur(enhanced, (5, 5), 0)
    return denoised


def segment_bone(image: np.ndarray, bbox: Tuple[int, int, int, int]) -> SegmentationResult:
    """
    image: full original X-ray (as loaded by cv2.imread)
    bbox: (x1, y1, x2, y2) from YOLO detection
    """
    x1, y1, x2, y2 = bbox
    roi = image[y1:y2, x1:x2]

    if roi.size == 0:
        raise ValueError("Empty region of interest — check YOLO bbox coordinates.")

    processed = preprocess_xray(roi)

    _, binary = cv2.threshold(processed, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)

    kernel = np.ones((5, 5), np.uint8)
    cleaned = cv2.morphologyEx(binary, cv2.MORPH_CLOSE, kernel)
    cleaned = cv2.morphologyEx(cleaned, cv2.MORPH_OPEN, kernel)

    contours, _ = cv2.findContours(cleaned, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not contours:
        raise ValueError("No bone contour found after segmentation — check image quality.")

    areas = [cv2.contourArea(c) for c in contours]
    max_area = max(areas)
    significant_contours = [
        c for c, a in zip(contours, areas) if a >= max_area * 0.03
    ]

    mask = np.zeros_like(cleaned)
    cv2.drawContours(mask, significant_contours, -1, 255, thickness=cv2.FILLED)

    largest_contour = max(contours, key=cv2.contourArea)

    gray = cv2.cvtColor(roi, cv2.COLOR_BGR2GRAY) if len(roi.shape) == 3 else roi
    enhanced = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8)).apply(gray)

    return SegmentationResult(
        mask=mask,
        contour=largest_contour,
        roi_offset=(x1, y1),
        enhanced=enhanced,
    )