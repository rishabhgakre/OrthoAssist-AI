import { Link } from 'react-router-dom'
import { IconArrowRight } from '@tabler/icons-react'
import PublicNav from './PublicNav'
import PublicFooter from './PublicFooter'
import Reveal from './Reveal'
import DotGrid from './DotGrid'
import { useAuth } from '../context/AuthContext'

/** Shared frame for the three "how it works" pages — app theme: ink hero, cream body. */
export default function ExplainerShell({ tag, title, intro, accent, glow, children, next }) {
  const { isAuthenticated } = useAuth()
  return (
    <div className="min-h-screen bg-page text-body">
      <PublicNav />
      <section className="relative overflow-hidden bg-ink">
        <DotGrid opacity={0.07} />
        <div className="relative mx-auto max-w-3xl px-5 pb-16 pt-16 text-center md:pt-24">
          <Reveal>
            <div className="text-xs font-mono uppercase tracking-widest" style={{ color: accent }}>{tag}</div>
            <h1 className="mt-3 font-display text-4xl font-semibold text-white md:text-5xl">{title}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-[#B9C6BC]">{intro}</p>
          </Reveal>
        </div>
        <div className="flex h-1.5 w-full"><div className="flex-1 bg-gold" /><div className="flex-1 bg-garnet" /><div className="flex-1 bg-amethyst" /><div className="flex-1 bg-rose" /></div>
      </section>

      <div className="mx-auto max-w-4xl space-y-14 px-5 pb-20 pt-14">{children}</div>

      <section className="border-t border-border">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-5 py-10 sm:flex-row">
          <div className="flex flex-wrap gap-3">
            {next.map((n) => (
              <Link key={n.to} to={n.to} className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-card px-4 py-2 text-sm text-body hover:border-garnet hover:text-garnet">
                {n.label} <IconArrowRight size={14} />
              </Link>
            ))}
          </div>
          <Link to={isAuthenticated ? '/dashboard' : '/signup'} className="rounded-xl bg-gold px-5 py-2.5 text-sm font-semibold text-ink hover:bg-gold-bright">
            {isAuthenticated ? 'Go to Dashboard' : 'Create account'}
          </Link>
        </div>
      </section>
      <PublicFooter />
    </div>
  )
}

export function Section({ title, children }) {
  return (
    <Reveal>
      <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-body">
        <span className="h-6 w-1.5 rounded-full bg-garnet" />
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </Reveal>
  )
}

export function Measure({ n, name, color, text }) {
  return (
    <div className="overflow-hidden rounded-xl2 border border-border bg-card shadow-card">
      <div className="h-1.5" style={{ background: color }} />
      <div className="p-5">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full font-mono text-sm font-semibold" style={{ background: color, color: color === '#C9A66B' ? '#031A07' : '#fff' }}>{n}</span>
          <h3 className="font-semibold text-body">{name}</h3>
        </div>
        <p className="mt-3 text-sm text-muted">{text}</p>
      </div>
    </div>
  )
}

export function Tiers() {
  const rows = [
    ['85–100', 'Excellent', '#1E7A5C'],
    ['70–84', 'Good', '#6B9A3E'],
    ['50–69', 'Moderate', '#A8752E'],
    ['0–49', 'Early / Limited', '#8B2635'],
  ]
  return (
    <div className="overflow-hidden rounded-xl2 border border-border bg-card shadow-card">
      {rows.map(([range, label, c]) => (
        <div key={label} className="flex items-center justify-between border-b border-border px-5 py-3 last:border-0">
          <div className="flex items-center gap-3"><span className="h-2.5 w-2.5 rounded-full" style={{ background: c }} /><span className="text-sm text-body">{label}</span></div>
          <span className="font-mono text-sm text-muted">{range}</span>
        </div>
      ))}
    </div>
  )
}
