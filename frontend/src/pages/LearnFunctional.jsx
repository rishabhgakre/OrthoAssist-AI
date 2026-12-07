import ExplainerShell, { Section, Measure, Tiers } from '../components/ExplainerShell'
import WeightBar from '../components/WeightBar'
import ScoreRing from '../components/ScoreRing'

export default function LearnFunctional() {
  return (
    <ExplainerShell
      tag="Functional Recovery Score · FRS"
      title="Can the patient walk well again?"
      intro="The FRS analyses a short walking video with pose estimation and scores how close the patient’s gait is to healthy reference values."
      accent="#B79BDB"
      glow="bg-amethyst/45"
      next={[{ to: '/learn/structural', label: 'Structural recovery' }, { to: '/learn/cori', label: 'CORI' }]}
    >
      <Section title="What is measured">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Measure n="1" name="Walking speed" color="#6B4C9A" text="How fast the patient walks compared with a healthy reference of about 1.2 m/s." />
          <Measure n="2" name="Cadence" color="#C9A66B" text="Steps per minute, compared with a reference of about 110." />
          <Measure n="3" name="Symmetry" color="#8B2635" text="How evenly the left and right sides move. A limp shows up as asymmetry." />
          <Measure n="4" name="Balance" color="#C71F6E" text="How steadily the body stays centred while walking, with less sway meaning better balance." />
          <Measure n="5" name="Knee flexion" color="#3FAF8A" text="How far the knee bends during the swing phase, compared with about 60°." />
        </div>
      </Section>

      <Section title="How it is combined">
        <WeightBar items={[
          { label: 'Speed', weight: 25, color: '#6B4C9A' },
          { label: 'Cadence', weight: 15, color: '#C9A66B' },
          { label: "Symmetry", weight: 25, color: "#8B2635" },
          { label: 'Balance', weight: 20, color: '#C71F6E' },
          { label: 'Knee flexion', weight: 15, color: '#3FAF8A' },
        ]} />
      </Section>

      <Section title="Example result">
        <div className="flex items-center gap-6 rounded-xl2 border border-border bg-card shadow-card p-6">
          <ScoreRing value={68} color="#6B4C9A" size={112} label="FRS" />
          <p className="text-sm text-muted">An illustrative 68% is in the <span className="font-semibold text-body">Moderate</span> band: walking is recovering but not yet close to normal.</p>
        </div>
      </Section>

      <Section title="Reading the score">
        <Tiers />
        <p className="mt-4 rounded-xl border border-[#E3E8E4] bg-white shadow-card p-4 text-sm text-muted">
          Gait analysis applies to lower-limb injuries. For upper-limb fractures, OrthoAssist AI uses the structural score alone.
        </p>
      </Section>
    </ExplainerShell>
  )
}
