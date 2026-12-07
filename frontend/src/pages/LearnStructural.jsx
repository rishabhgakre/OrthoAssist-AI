import ExplainerShell, { Section, Measure, Tiers } from '../components/ExplainerShell'
import WeightBar from '../components/WeightBar'
import ScoreRing from '../components/ScoreRing'

export default function LearnStructural() {
  return (
    <ExplainerShell
      tag="Structural Recovery Score · SRS"
      title="Is the bone actually healing?"
      intro="The SRS compares a pre-treatment and a post-treatment X-ray of the same fracture and turns the visible change into a single 0–100 score."
      accent="#C9A66B"
      glow="bg-gold/30"
      next={[{ to: '/learn/functional', label: 'Functional recovery' }, { to: '/learn/cori', label: 'CORI' }]}
    >
      <Section title="What is measured">
        <div className="grid gap-4 md:grid-cols-3">
          <Measure n="1" name="Fracture gap" color="#C9A66B" text="How much the visible gap between bone fragments has closed since the first X-ray. A smaller gap means the bone ends are knitting together." />
          <Measure n="2" name="Alignment" color="#8B2635" text="How well the bone fragments line up along the bone axis. Better alignment means the bone is healing in the right shape." />
          <Measure n="3" name="Continuity" color="#6B4C9A" text="How continuous the bone outline is across the fracture line. A smooth, unbroken cortex indicates solid bridging." />
        </div>
      </Section>

      <Section title="How it is combined">
        <p className="mb-5 text-sm text-muted">Each measure is an improvement versus the pre-treatment image. Continuity carries the most weight because it best reflects true bridging.</p>
        <WeightBar items={[
          { label: 'Gap improvement', weight: 30, color: '#C9A66B' },
          { label: 'Alignment improvement', weight: 30, color: '#8B2635' },
          { label: 'Continuity improvement', weight: 40, color: '#6B4C9A' },
        ]} />
      </Section>

      <Section title="Example result">
        <div className="flex items-center gap-6 rounded-xl2 border border-border bg-card shadow-card p-6">
          <ScoreRing value={83} color="#C9A66B" size={112} label="SRS" />
          <p className="text-sm text-muted">An illustrative score of 83% falls in the <span className="font-semibold text-body">Good</span> band: the fracture is well on its way to structural union.</p>
        </div>
      </Section>

      <Section title="Reading the score">
        <Tiers />
      </Section>
    </ExplainerShell>
  )
}
