import { Link } from 'react-router-dom'
import DotGrid from './DotGrid'

const explore = [
  { to: '/learn/structural', label: 'Structural recovery (SRS)', hover: 'hover:text-gold-bright' },
  { to: '/learn/functional', label: 'Functional recovery (FRS)', hover: 'hover:text-amethyst-bright' },
  { to: '/learn/cori', label: 'CORI composite index', hover: 'hover:text-[#E8559A]' },
]
const account = [
  { to: '/login', label: 'Sign in' },
  { to: '/signup', label: 'Create account' },
]

function Heading({ children, color }) {
  return (
    <h4 className="mb-4 flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.18em]" style={{ color }}>
      <span className="h-3 w-1 rounded-full" style={{ background: color }} />
      {children}
    </h4>
  )
}

export default function PublicFooter() {
  return (
    <footer className="relative bg-ink">
      <DotGrid opacity={0.05} />
      <div className="flex h-1.5 w-full">
        <div className="flex-1 bg-gold" />
        <div className="flex-1 bg-garnet" />
        <div className="flex-1 bg-amethyst" />
        <div className="flex-1 bg-rose" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <img src="/brand/logo-lockup.png" alt="OrthoAssist AI" className="h-auto w-36 object-contain" draggable={false} />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#93A099]">
            An AI-powered clinical decision support system that measures fracture recovery from X-rays and
            gait, combined into one transparent score.
          </p>
        </div>

        <div>
          <Heading color="#C9A66B">Explore</Heading>
          <ul className="space-y-3">
            {explore.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={`text-sm text-[#B9C6BC] ${l.hover}`}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Heading color="#C85E6E">Get started</Heading>
          <ul className="space-y-3">
            {account.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-[#B9C6BC] hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-ink-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-5 text-center text-xs text-[#6F8276] md:flex-row md:text-left">
          <p>© {new Date().getFullYear()} OrthoAssist AI. All rights reserved.</p>
          <p>Decision support for clinicians. Not a substitute for clinical judgment.</p>
        </div>
      </div>
    </footer>
  )
}