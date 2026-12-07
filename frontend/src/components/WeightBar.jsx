/** Segmented bar showing how a score is weighted. items: [{label, weight, color}] */
export default function WeightBar({ items }) {
  return (
    <div className="rounded-xl2 border border-border bg-card p-5 shadow-card">
      <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-black/5">
        {items.map((it) => (
          <div key={it.label} style={{ width: `${it.weight}%`, background: it.color }} title={`${it.label} ${it.weight}%`} />
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
        {items.map((it) => (
          <div key={it.label} className="flex items-center gap-2 text-xs text-muted">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: it.color }} />
            <span>{it.label}</span>
            <span className="font-mono font-semibold text-body">{it.weight}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
