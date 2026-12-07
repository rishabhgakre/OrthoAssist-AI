"""
OpenCV Measurements — extracts clinically-relevant numbers from a bone mask.

For a fractured bone, the contour is often split into two separate pieces
(above and below the fracture line) — we detect this and measure the gap
between them. For a healed/aligned bone, the contour is closer to one
continuous piece.
"""

import math
from dataclasses import dataclass

import cv2
import numpy as np

from app.ai_structural.segmentation import SegmentationResult


@dataclass
class BoneMeasurements:
    gap_mm: float                # estimated fracture gap (0 if continuous)
    alignment_pct: float         # 0-100, how straight the bone axis is
    continuity_pct: float        # 0-100, how unbroken the bone contour is
    bone_angle_deg: float        # measured long-axis angle of the bone
    fracture_line_detected: bool = False  # True when a thin fracture line was found inside the bone


def _fit_bone_axis_angle(mask: np.ndarray) -> float:
    """
    Fits a line through the bone mask's principal axis using PCA on the
    white pixel coordinates, and returns the angle (degrees) from vertical.
    """
    ys, xs = np.where(mask > 0)
    if len(xs) < 2:
        return 0.0

    points = np.column_stack((xs, ys)).astype(np.float64)
    mean = points.mean(axis=0)
    centered = points - mean

    cov = np.cov(centered.T)
    eigvals, eigvecs = np.linalg.eigh(cov)
    principal_axis = eigvecs[:, np.argmax(eigvals)]  # direction of most variance = bone's long axis

    angle_rad = math.atan2(principal_axis[1], principal_axis[0])
    angle_deg = math.degrees(angle_rad) % 180
    return angle_deg


def _find_contour_pieces(mask: np.ndarray, min_area_ratio: float = 0.03):
    """
    Finds separate significant contour pieces in the mask. A fractured bone
    often shows as 2+ disconnected blobs; a well-healed bone as 1.
    Small noise contours (below min_area_ratio of the largest) are ignored.
    """
    contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not contours:
        return []

    areas = [cv2.contourArea(c) for c in contours]
    max_area = max(areas)
    significant = [c for c, a in zip(contours, areas) if a >= max_area * min_area_ratio]
    significant.sort(key=lambda c: c[:, 0, 1].min())
    return significant


def _estimate_gap_mm(pieces, pixel_to_mm: float) -> float:
    """
    If the bone mask is split into 2+ pieces, estimates the gap between the
    two closest edges of the top and bottom pieces (the fracture line).
    Returns 0.0 if the bone is a single continuous piece (no visible gap).
    """
    if len(pieces) < 2:
        return 0.0

    top_piece, bottom_piece = pieces[0], pieces[1]

    min_dist = float("inf")
    top_pts = top_piece.reshape(-1, 2)
    bottom_pts = bottom_piece.reshape(-1, 2)

    top_sample = top_pts[::max(1, len(top_pts) // 100)]
    bottom_sample = bottom_pts[::max(1, len(bottom_pts) // 100)]

    for p1 in top_sample:
        dists = np.linalg.norm(bottom_sample - p1, axis=1)
        min_dist = min(min_dist, dists.min())

    return round(min_dist * pixel_to_mm, 2)


def _estimate_continuity_pct(pieces, mask: np.ndarray) -> float:
    """
    Continuity = how much of the bone's bounding region is filled by bone
    mask vs gaps. A single continuous piece scores near 100%; a bone split
    by a large visible fracture gap scores lower.
    """
    if len(pieces) <= 1:
        return 100.0

    total_piece_area = sum(cv2.contourArea(c) for c in pieces)
    bounding_area = mask.shape[0] * mask.shape[1]

    fill_ratio = total_piece_area / bounding_area if bounding_area > 0 else 0
    continuity = min(100.0, (fill_ratio / 0.5) * 100.0)
    return round(continuity, 1)


def _odd(n: int) -> int:
    n = int(round(n))
    return n if n % 2 == 1 else n + 1


def _detect_fracture_line(enhanced: np.ndarray, pixel_to_mm: float, axis_deg: float):
    """
    Finds the thin dark fracture line INSIDE the bone.

    Why this exists: a fracture line is a thin dark crack within one connected
    bone silhouette, so thresholding + contour counting (the old approach) sees
    "one piece" and reports gap 0 / continuity 100 even for an obvious fracture.

    Method: a morphological black-hat highlights thin dark ridges. Ridges that run
    parallel to the bone (cortex edges, tibia/fibula gap) are discarded; what is left
    is a ridge that crosses the shaft, i.e. the fracture line.

    Returns (gap_mm, continuity_pct) or None if no fracture line is found.
    NOTE: gap width is in pixels * pixel_to_mm, and pixel_to_mm is only an estimate
    unless the image is calibrated, so treat the mm value as approximate.
    """
    g = cv2.GaussianBlur(enhanced, (3, 3), 0)
    h, w = g.shape[:2]
    if h < 40 or w < 20:
        return None

    k = _odd(max(5, min(h, w) * 0.04))
    bh = cv2.morphologyEx(g, cv2.MORPH_BLACKHAT, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k)))
    # Ignore the very ends (joint surfaces run across the image and look like a "crack") and the border
    bh[: int(h * 0.12)] = 0
    bh[int(h * 0.88):] = 0
    bh[:, : int(w * 0.04)] = 0
    bh[:, int(w * 0.96):] = 0

    thr = max(30.0, 0.45 * float(bh.max()))
    ridge = (bh > thr).astype(np.uint8)
    ridge = cv2.morphologyEx(ridge, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))

    n, labels, _, _ = cv2.connectedComponentsWithStats(ridge)
    keep = np.zeros_like(ridge)
    thicknesses = []
    for i in range(1, n):
        pts = np.column_stack(np.where(labels == i))[:, ::-1].astype(np.float32)
        if len(pts) < 20:
            continue
        (_, _), (rw, rh), ang = cv2.minAreaRect(pts)
        length, thick = max(rw, rh), min(rw, rh)
        a = ang if rw >= rh else ang + 90
        dev = abs(((a - axis_deg) + 90) % 180 - 90)   # angle between ridge and bone axis
        if dev < 8 or thick < 2.0 or length < 8:
            continue                                   # runs along the bone / too thin: not a fracture
        keep[labels == i] = 1
        thicknesses.append(thick)

    if not thicknesses:
        return None

    # Several pieces of one crack: join nearby ones and keep the biggest cluster
    grown = cv2.dilate(keep, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (_odd(min(h, w) * 0.14),) * 2))
    n2, l2 = cv2.connectedComponents(grown)
    best = max(range(1, n2), key=lambda c: int(keep[l2 == c].sum()))
    ys, xs = np.where((l2 == best) & (keep > 0))
    if len(xs) == 0:
        return None
    cx, cy = int(xs.mean()), int(ys.mean())
    extent = float(xs.max() - xs.min() + 1)

    # Width of the bone at the fracture row (to express how much of the shaft the crack crosses)
    t1, _ = cv2.threshold(g, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    vals = g[g > t1]
    t2, _ = cv2.threshold(vals.reshape(-1, 1).astype(np.uint8), 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    bone = (cv2.GaussianBlur(g, (5, 5), 0) > (t1 + t2) / 2).astype(np.uint8)
    bone = cv2.morphologyEx(bone, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_RECT, (_odd(w * 0.04), 3)))
    row = bone[max(0, cy - 4): cy + 5].max(axis=0)
    left = right = cx
    while left > 0 and row[left - 1]:
        left -= 1
    while right < w - 1 and row[right + 1]:
        right += 1
    bone_width = float(right - left + 1)
    if bone_width < extent:
        bone_width = max(extent, 1.0)

    gap_mm = round(float(np.mean(thicknesses)) * pixel_to_mm, 2)
    continuity = round(max(0.0, 100.0 * (1.0 - min(1.0, extent / bone_width))), 1)
    return gap_mm, continuity


def measure_bone(
    segmentation: SegmentationResult,
    pixel_to_mm: float = 0.2,
) -> BoneMeasurements:
    """
    pixel_to_mm: calibration factor. X-rays don't have a fixed real-world
    scale without a calibration marker in the image, so this is a
    configurable estimate — document this assumption clearly in your report,
    or improve it by detecting a known-size reference object if available.
    """
    mask = segmentation.mask
    pieces = _find_contour_pieces(mask)

    angle = _fit_bone_axis_angle(mask)
    gap = _estimate_gap_mm(pieces, pixel_to_mm)
    continuity = _estimate_continuity_pct(pieces, mask)

    # Thin fracture lines never split the silhouette, so look for them directly.
    line = None
    if segmentation.enhanced is not None:
        line = _detect_fracture_line(segmentation.enhanced, pixel_to_mm, angle)
    if line is not None:
        line_gap, line_continuity = line
        gap = max(gap, line_gap)
        continuity = min(continuity, line_continuity)
    if len(pieces) >= 2:
        continuity = min(continuity, 50.0)   # bone visibly split in two: never report it as continuous

    deviation_from_vertical = min(abs(angle - 90), abs(angle - 0), abs(angle - 180))
    alignment_pct = max(0.0, 100.0 - (deviation_from_vertical / 45.0) * 100.0)

    return BoneMeasurements(
        gap_mm=gap,
        alignment_pct=round(alignment_pct, 1),
        continuity_pct=continuity,
        bone_angle_deg=round(angle, 1),
        fracture_line_detected=bool(line is not None or len(pieces) >= 2),
    )