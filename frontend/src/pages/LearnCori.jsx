import ExplainerShell, { Section, Tiers } from '../components/ExplainerShell'
import ScoreRing from '../components/ScoreRing'

const flags = [
  ['Structure ahead of function', 'Structural healing is 20+ points ahead of functional recovery. The bone has healed but walking has not caught up, so physiotherapy may need more focus.'],
  ['Function ahead of structure', 'Functional recovery is 20+ points ahead of structural healing. The patient moves well but the bone may still need monitoring before activity increases.'],
  ['Low structural score', 'Structural score is below 50. Closer monitoring of bone healing is advised, confirmed by direct radiologist review.'],
  ['Low functional score', 'Functional score is below 50. Gait deviates significantly from normal, so a physiotherapy intensity review is worth considering.'],
]

export default function LearnCori() {
  return (
    <ExplainerShell
      tag="Composite Orthopaedic Recovery Index · CORI"
      title="One number for the whole recovery"
      intro="CORI blends how the bone looks with how the patient moves, so a clinician can see overall recovery at a glance and still drill into each part."
      accent="#E8559A"
      glow="bg-rose/45"
      next={[{ to: '/learn/structural', label: 'Structural recovery' }, { to: '/learn/functional', label: 'Functional recovery' }]}
    >
      <Section title="SRS + FRS = CORI">
        <div className="flex flex-wrap items-center justify-center gap-6 rounded-xl2 border border-border bg-card shadow-card p-6">
          <ScoreRing value={83} color="#C9A66B" size={96} label="SRS" />
          <span className="font-mono text-2xl text-faint">+</span>
          <ScoreRing value={68} color="#6B4C9A" size={96} label="FRS" />
          <span className="font-mono text-2xl text-faint">=</span>
          <ScoreRing value={76} color="#C71F6E" size={120} label="CORI" />
        </div>
      </Section>

      <Section title="The formula">
        <div className="rounded-xl2 border border-border bg-card shadow-card p-6 text-center">
          <div className="font-mono text-lg text-body">CORI = w<sub>s</sub> × SRS + w<sub>f</sub> × FRS</div>
          <p className="mt-3 text-sm text-muted">By default both pillars count equally (50% / 50%). For upper-limb injuries where gait does not apply, CORI uses the structural score only.</p>
        </div>
      </Section>

      <Section title="Recovery stages">
        <Tiers />
      </Section>

      <Section title="What gets flagged">
        <div className="grid gap-4 sm:grid-cols-2">
          {flags.map(([name, text]) => (
            <div key={name} className="rounded-xl2 border border-border bg-card p-5 shadow-card" style={{ borderLeft: '4px solid #8B2635' }}>
              <h3 className="text-sm font-semibold text-garnet">{name}</h3>
              <p className="mt-1.5 text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>
      </Section>
    </ExplainerShell>
  )
}
