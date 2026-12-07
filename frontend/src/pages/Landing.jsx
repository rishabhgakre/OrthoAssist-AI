import { Link } from 'react-router-dom'
import {
  IconBone, IconActivity, IconSparkles, IconArrowRight, IconUpload,
  IconFileReport, IconTimeline, IconCircleCheck, IconUsers, IconPlayerPlay,
} from '@tabler/icons-react'
import { useAuth } from '../context/AuthContext'
import PublicNav from '../components/PublicNav'
import PublicFooter from '../components/PublicFooter'
import Reveal from '../components/Reveal'
import DotGrid from '../components/DotGrid'

const GARNET = '#8B2635'
const PURPLE = '#6B4C9A'
const PINK = '#C71F6E'
const GOLD = '#C9A66B'

const pillars = [
  {
    to: '/learn/structural', icon: IconBone, name: 'Structural Recovery', tag: 'SRS · from X-rays',
    text: 'Compares pre- and post-treatment X-rays to measure fracture gap closure, bone alignment and cortical continuity.',
    color: '#A8823F', tint: '#F5EEDD',
  },
  {
    to: '/learn/functional', icon: IconActivity, name: 'Functional Recovery', tag: 'FRS · from gait video',
    text: 'Analyses a short walking video to score gait speed, cadence, symmetry, balance and knee flexion.',
    color: PURPLE, tint: '#EFE9F6',
  },
  {
    to: '/learn/cori', icon: IconSparkles, name: 'CORI', tag: 'Composite index',
    text: 'Blends structural and functional recovery into one clear number and a recovery stage clinicians can act on.',
    color: PINK, tint: '#FBE3EE',
  },
]

const steps = [
  { icon: IconUpload, title: 'Upload X-rays', text: 'A pre-operative and a follow-up X-ray of the same fracture.' },
  { icon: IconPlayerPlay, title: 'Record a walk', text: 'A short walking clip for lower-limb injuries.' },
  { icon: IconSparkles, title: 'Read the CORI', text: 'One score, a recovery stage, and the reasons behind it.' },
]

const features = [
  { icon: IconTimeline, title: 'Track recovery over time', text: 'Every assessment is stored, so progress is a trend line, not a guess.', color: GARNET, tint: '#F3E0E2' },
  { icon: IconUsers, title: 'Patients needing attention', text: 'Patients with low or lagging scores are flagged so they never get lost.', color: PURPLE, tint: '#EFE9F6' },
  { icon: IconCircleCheck, title: 'Transparent scoring', text: 'Fixed weights and reference values. Every score can be explained.', color: '#A8823F', tint: '#F5EEDD' },
  { icon: IconFileReport, title: 'One-click PDF reports', text: 'Share a clean recovery report with patients and colleagues.', color: PINK, tint: '#FBE3EE' },
]

function Eyebrow({ children, color = GARNET }) {
  return (
    <div className="flex items-center justify-center gap-3 text-[11px] font-mono font-semibold uppercase tracking-[0.2em]" style={{ color }}>
      <span className="h-px w-8" style={{ background: color }} />
      {children}
      <span className="h-px w-8" style={{ background: color }} />
    </div>
  )
}

export default function Landing() {
  const { isAuthenticated } = useAuth()
  const goldBtn = 'inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-semibold text-ink shadow-[0_8px_28px_-8px_rgba(201,166,107,0.7)] hover:bg-gold-bright'

  return (
    <div className="min-h-screen bg-page text-body">
      <PublicNav />

      {/* Hero — dark ink, strong garnet / purple / pink light */}
      <section className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-ink">
        <DotGrid opacity={0.07} />

        <div className="relative mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-5 py-4 text-center sm:py-8">
          <Reveal>
            <img src="/brand/logo-lockup.png" alt="OrthoAssist AI" className="mx-auto mb-3 h-[min(16svh,9rem)] w-auto max-w-full select-none object-contain sm:mb-5 [@media(max-height:600px)]:hidden" draggable={false} />
          </Reveal>
          <Reveal delay={40}>
            <div className="animate-float-slow mb-3 inline-flex sm:mb-5 items-center gap-2 rounded-full border border-garnet-bright/60 bg-garnet/30 px-4 py-1.5 text-xs text-[#F6D3D9]">
              <IconSparkles size={14} /> AI-assisted fracture recovery assessment
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-[2rem] font-semibold leading-[1.1] text-white min-[400px]:text-4xl md:text-6xl">
              Measure recovery.{' '}
              <span className="text-[#E8559A]">Not just healing.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#B9C6BC] sm:mt-5 sm:text-base md:text-lg">
              OrthoAssist AI gives orthopaedic teams an objective view of how a fracture is recovering,
              from the bone on the X-ray to the way the patient walks, combined into one transparent score.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mx-auto mt-5 flex w-full max-w-xs flex-col items-stretch justify-center gap-3 sm:max-w-none sm:mt-8 sm:flex-row sm:items-center">
              {isAuthenticated ? (
                <Link to="/dashboard" className={goldBtn}>Go to Dashboard <IconArrowRight size={16} /></Link>
              ) : (
                <>
                  <Link to="/signup" className={goldBtn}>Get started <IconArrowRight size={16} /></Link>
                  <Link to="/login" className="rounded-xl border border-garnet-bright/70 bg-garnet/25 px-6 py-3 text-sm font-semibold text-white hover:bg-garnet/50">Sign in</Link>
                </>
              )}
            </div>
          </Reveal>
        </div>
        <div className="flex h-1.5 w-full">
          <div className="flex-1" style={{ background: GOLD }} />
          <div className="flex-1" style={{ background: GARNET }} />
          <div className="flex-1" style={{ background: PURPLE }} />
          <div className="flex-1" style={{ background: PINK }} />
        </div>
      </section>

      {/* Pillars */}
      <section className="mx-auto max-w-6xl px-5 2xl:max-w-7xl py-14 sm:py-20">
        <Reveal>
          <Eyebrow>Two sides of recovery</Eyebrow>
          <h2 className="mt-4 text-center font-display text-2xl font-semibold sm:text-3xl text-body md:text-4xl">How OrthoAssist AI helps</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted">
            A healed X-ray does not always mean a patient who walks well. We assess both sides of recovery, then bring them together.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.to} delay={i * 100}>
              <Link
                to={p.to}
                className="group flex h-full flex-col overflow-hidden rounded-xl2 border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
              >
                <div className="h-1.5" style={{ background: p.color }} />
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: p.tint, color: p.color }}>
                    <p.icon size={24} />
                  </div>
                  <div className="text-[11px] font-mono font-semibold uppercase tracking-wider" style={{ color: p.color }}>{p.tag}</div>
                  <h3 className="mt-1 font-display text-xl font-semibold text-body">{p.name}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted">{p.text}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold" style={{ color: p.color }}>
                    How it works
                    <IconArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Steps — garnet band */}
      <section className="relative overflow-hidden" style={{ background: GARNET }}>
        <DotGrid opacity={0.1} />
        <div className="relative mx-auto max-w-6xl px-5 2xl:max-w-7xl py-16">
          <Reveal>
            <h2 className="text-center font-display text-2xl font-semibold sm:text-3xl text-white">From scan to score in three steps</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div className="h-full rounded-xl2 border border-white/15 bg-white/10 p-6 backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold font-mono text-sm font-semibold text-ink">{i + 1}</span>
                    <s.icon size={22} className="text-[#F6D3D9]" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-[#EBD3D8]">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-5 2xl:max-w-7xl py-14 sm:py-20">
        <Reveal>
          <Eyebrow color={PURPLE}>Made for clinics</Eyebrow>
          <h2 className="mt-4 text-center font-display text-2xl font-semibold sm:text-3xl text-body md:text-4xl">Built for clinical workflow</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <div className="h-full rounded-xl2 border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-card-hover" style={{ borderLeft: `4px solid ${f.color}` }}>
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg" style={{ background: f.tint, color: f.color }}>
                  <f.icon size={20} />
                </div>
                <h3 className="text-sm font-semibold text-body">{f.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-5 pb-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-xl2 px-6 py-14 text-center shadow-panel" style={{ background: GARNET }}>
            <DotGrid opacity={0.1} />
            <div className="relative">
              <h2 className="font-display text-2xl font-semibold sm:text-3xl text-white">Ready to see recovery clearly?</h2>
              <p className="mt-3 text-[#F6D8DF]">Create an account and run your first assessment in minutes.</p>
              <Link to={isAuthenticated ? '/dashboard' : '/signup'} className={`${goldBtn} mt-7`}>
                {isAuthenticated ? 'Go to Dashboard' : 'Create account'} <IconArrowRight size={16} />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <PublicFooter />
    </div>
  )
}