/** Faint gold dot grid used on dark brand surfaces (same as the login panel). */
export default function DotGrid({ opacity = 0.06 }) {
  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        opacity,
        backgroundImage: 'radial-gradient(circle at 1px 1px, #C9A66B 1px, transparent 0)',
        backgroundSize: '18px 18px',
      }}
    />
  )
}
