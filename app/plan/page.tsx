import Comments from '@/components/ui/Comments'
import GanttChart from '@/components/plan/GanttChart'
import { ExternalLink, Database } from 'lucide-react'

// ── Data ──────────────────────────────────────────────────────────────────────

type StoryType = 'Spike' | 'Enabler' | 'Story' | 'PDPA'
type Size = 'XS' | 'S' | 'M' | 'L' | 'XL'
type LNO = 'L' | 'N' | 'O'

type Story = { id: string; title: string; type: StoryType; size: Size; lno?: LNO }

const apStories: Story[] = [
  { id: 'FF-CP-S1', title: 'Recommender approach + cold-start', type: 'Spike', size: 'S' },
  { id: 'FF-CP-S2', title: 'Queue regeneration strategy on edits', type: 'Spike', size: 'XS' },
  { id: 'FF-CP-E1', title: 'Taste profile data model + ingestion', type: 'Enabler', size: 'M', lno: 'L' },
  { id: 'FF-CP-E2', title: 'Weekly queue generation service', type: 'Enabler', size: 'M', lno: 'L' },
  { id: 'FF-CP-1', title: "Onboarding — what Chef's Pick does", type: 'Story', size: 'S', lno: 'N' },
  { id: 'FF-CP-2', title: 'Trust the first week', type: 'Story', size: 'M', lno: 'L' },
  { id: 'FF-CP-3', title: 'Preference capture (survey)', type: 'Story', size: 'S', lno: 'L' },
  { id: 'FF-CP-4', title: 'View weekly queue', type: 'Story', size: 'M', lno: 'L' },
  { id: 'FF-CP-5', title: 'Swap or skip a slot', type: 'Story', size: 'M', lno: 'L' },
  { id: 'FF-CP-6', title: 'Sunday meal preview digest', type: 'Story', size: 'S', lno: 'N' },
  { id: 'FF-CP-7', title: 'Auto-commit (opt-in)', type: 'Story', size: 'M', lno: 'L' },
  { id: 'FF-CP-8', title: 'Ratings + feedback loop', type: 'Story', size: 'S', lno: 'L' },
  { id: 'FF-CP-9', title: 'Consent — personalization toggle', type: 'PDPA', size: 'S', lno: 'O' },
  { id: 'FF-CP-10', title: "DSR — Chef's Pick data access + delete", type: 'PDPA', size: 'S', lno: 'O' },
]

const ltStories: Story[] = [
  { id: 'FF-LT-S1', title: '3PL partner API audit + SLA inventory', type: 'Spike', size: 'M' },
  { id: 'FF-LT-E1', title: 'Canonical status event taxonomy + ingestion', type: 'Enabler', size: 'L', lno: 'L' },
  { id: 'FF-LT-E2', title: 'ETA model with confidence bands', type: 'Enabler', size: 'M', lno: 'L' },
  { id: 'FF-LT-1', title: 'Accurate status updates', type: 'Story', size: 'M', lno: 'L' },
  { id: 'FF-LT-2', title: 'Honest ETA with confidence', type: 'Story', size: 'M', lno: 'L' },
  { id: 'FF-LT-3', title: 'Proactive delay communication', type: 'Story', size: 'S', lno: 'L' },
  { id: 'FF-LT-4', title: 'Identifiable driver', type: 'Story', size: 'S', lno: 'O' },
]

const typeColor: Record<StoryType, { bg: string; text: string; border: string }> = {
  Spike: { bg: '#FEF3C7', text: '#92400E', border: '#FCD34D' },
  Enabler: { bg: '#F4F0FF', text: '#5739C0', border: '#DDD6FE' },
  Story: { bg: '#E6F7F6', text: '#088C83', border: '#99E6E2' },
  PDPA: { bg: '#FEE2E2', text: '#991B1B', border: '#FCA5A5' },
}

const sizeOrder: Record<Size, number> = { XS: 1, S: 2, M: 3, L: 4, XL: 5 }

const lnoColor: Record<LNO, { bg: string; text: string }> = {
  L: { bg: '#0BB5AA', text: '#fff' },
  N: { bg: '#7D7B8E', text: '#fff' },
  O: { bg: '#B0AEBE', text: '#fff' },
}

const strategy = [
  ['Vision', "Default food-delivery for solo urban professionals — not cheapest, least friction."],
  ['Strategic intent', "Win daily decision loop via subscription + AI Chef's Pick before incumbents copy."],
  ['Leading bet', "FeedFast+ with Chef's Pick."],
  ['Parallel asks', 'Layer 1 tracking fix · PDPA foundation.'],
  ['Anti-goal', "Price war with Grab/Food Panda/ ShopeeFood. Supply expansion. Group/family optimization."],
]

const squads = [
  { name: 'Squad 1 — Lead Bet', members: 10, composition: '1 TPM · 1 Eng Lead · 2 Mobile · 2 Backend · 1 ML/Data · 1 UX · 2 QA', owns: 'FeedFast+ subscription · billing · Chef\'s Pick taste profile · queue gen · auto-commit', capacity: '50%', color: '#2563eb' },
  { name: 'Squad 2 — Platform + PDPA', members: 10, composition: '1 TPM shared · 1 Eng Lead · 3 Backend · 2 Data · 1 Security · 1 QA', owns: 'PDPA consent · DSR · analytics warehouse · experimentation · observability', capacity: '25-30%', color: '#7c3aed' },
  { name: 'Squad 3 — Live Tracking', members: 10, composition: '1 TPM · 1 Eng Lead · 2 Mobile · 3 Backend · 1 SRE · 1 QA (Q2)', owns: '3PL integration · canonical state machine · ETA service · tracking UI', capacity: '20-25%', color: '#059669' },
]

const estimation = [
  { lane: 'A — Lead Bet', weeks: 21, ex: 'Sub billing [L], Recommender [S], Model v2 [L]' },
  { lane: 'B — Platform + PDPA', weeks: 16, ex: 'Consent v1 [M+M], Experimentation [L]' },
  { lane: 'C — Live Tracking', weeks: 18, ex: 'Canonical ingest [L], ETA [M], Layer 1 GA [M+M+S+S]' },
]

// ── Component ─────────────────────────────────────────────────────────────────

function StoryChip({ s }: { s: Story }) {
  const tc = typeColor[s.type]
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px',
      background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8,
    }}>
      <span style={{ background: tc.bg, color: tc.text, border: `1px solid ${tc.border}`, fontSize: 10, fontWeight: 800, padding: '2px 6px', borderRadius: 4, letterSpacing: '.03em', fontFamily: 'var(--font-mono)', flexShrink: 0 }}>{s.id.replace('FF-', '')}</span>
      <span style={{ fontSize: 12, color: 'var(--text)', flex: 1, lineHeight: 1.35 }}>{s.title}</span>
      <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', background: 'var(--bg)', padding: '2px 6px', borderRadius: 4, fontFamily: 'var(--font-mono)' }}>{s.size}</span>
      {s.lno && (
        <span style={{ background: lnoColor[s.lno].bg, color: lnoColor[s.lno].text, fontSize: 10, fontWeight: 800, width: 18, height: 18, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{s.lno}</span>
      )}
    </div>
  )
}

function EpicCard({
  code, title, outcomeClaim, valueRisk, usabilityRisk, feasibilityRisk, viabilityRisk,
  lno, stories,
}: {
  code: string; title: string; outcomeClaim: string;
  valueRisk: string; usabilityRisk: string; feasibilityRisk: string; viabilityRisk: string;
  lno: 'Leverage' | 'Neutral' | 'Overhead'; stories: Story[];
}) {
  const risks = [
    { k: 'Value', v: valueRisk, color: '#E20041' },
    { k: 'Usability', v: usabilityRisk, color: '#F86410' },
    { k: 'Feasibility', v: feasibilityRisk, color: '#5739C0' },
    { k: 'Viability', v: viabilityRisk, color: '#0BB5AA' },
  ]
  const totalWeeks = stories.reduce((a, s) => a + sizeOrder[s.size], 0)
  const storyCount = stories.filter(s => s.type === 'Story').length
  const enablerCount = stories.filter(s => s.type === 'Enabler').length
  const spikeCount = stories.filter(s => s.type === 'Spike').length
  const pdpaCount = stories.filter(s => s.type === 'PDPA').length

  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: 28, marginBottom: 32 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 20 }}>
        <div>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--teal-accessible)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 4 }}>Epic · {code}</p>
          <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>{title}</h3>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', maxWidth: 620, lineHeight: 1.55, margin: 0 }}>{outcomeClaim}</p>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <span style={{ background: lno === 'Leverage' ? '#0BB5AA' : lno === 'Neutral' ? '#7D7B8E' : '#B0AEBE', color: '#fff', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 99 }}>LNO · {lno}</span>
        </div>
      </div>

      {/* Stats strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 8, marginBottom: 20 }}>
        {[
          { k: 'Stories', v: storyCount },
          { k: 'Enablers', v: enablerCount },
          { k: 'Spikes', v: spikeCount },
          { k: 'PDPA', v: pdpaCount },
          { k: 'Size units', v: totalWeeks },
        ].map(s => (
          <div key={s.k} style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px' }}>
            <p style={{ fontSize: 20, fontWeight: 800, color: 'var(--navy)', margin: 0, lineHeight: 1 }}>{s.v}</p>
            <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.06em', marginTop: 4 }}>{s.k}</p>
          </div>
        ))}
      </div>

      {/* 4-Risk mini-cards */}
      <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 8 }}>Cagan 4-Risk</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 8, marginBottom: 24 }}>
        {risks.map(r => (
          <div key={r.k} style={{ borderLeft: `3px solid ${r.color}`, background: 'var(--bg)', borderRadius: 6, padding: '8px 12px' }}>
            <p style={{ fontSize: 10, fontWeight: 700, color: r.color, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 2 }}>{r.k}</p>
            <p style={{ fontSize: 11.5, color: 'var(--text-muted)', margin: 0, lineHeight: 1.45 }}>{r.v}</p>
          </div>
        ))}
      </div>

      {/* Story chip grid */}
      <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 8 }}>Stories — click Shortcut for full Gherkin ACs</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 6 }}>
        {stories.map(s => <StoryChip key={s.id} s={s} />)}
      </div>
    </div>
  )
}

export default function PlanPage() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <div className="page-header-inner">
          <div className="page-label">Deliverable · Plan</div>
          <h1>Roadmap · Backlog · Estimation</h1>
          <p className="page-desc">Strategy deployment → 12-month Gantt → 2 epics story-deep. Shortcut = source of record.</p>
        </div>
      </div>

      <div className="page-content">

        {/* Page TOC */}
        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: '12px 20px',
          marginBottom: 40, display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center'
        }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', margin: 0 }}>Jump:</p>
          <a href="#roadmap" style={{ fontSize: 13, color: 'var(--navy)', fontWeight: 600, textDecoration: 'none' }}>Roadmap</a>
          <a href="#estimation" style={{ fontSize: 13, color: 'var(--navy)', fontWeight: 600, textDecoration: 'none' }}>Estimation</a>
          <a href="#backlog" style={{ fontSize: 13, color: 'var(--navy)', fontWeight: 600, textDecoration: 'none' }}>Backlog</a>
          <a href="https://app.shortcut.com/nimble-4/stories/space/10" target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#fff', background: 'var(--navy)', fontWeight: 600, textDecoration: 'none', marginLeft: 'auto', padding: '7px 14px', borderRadius: 6 }}>
            Shortcut Board <ExternalLink size={13} />
          </a>
        </div>

        {/* ── ROADMAP ── */}
        <section id="roadmap" style={{ scrollMarginTop: 'calc(var(--nav-h) + 24px)', marginBottom: 64 }}>

          {/* Strategy deployment */}
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--teal-accessible)', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 6 }}>Strategy Deployment (Perri)</p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)', fontWeight: 700, color: 'var(--navy)', marginBottom: 16 }}>Vision → Intent → Bet → Asks</h2>

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden', marginBottom: 40 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <tbody>
                {strategy.map(([k, v], i) => (
                  <tr key={k} style={{ borderBottom: i < strategy.length - 1 ? '1px solid var(--border)' : 'none' }}>
                    <td style={{ padding: '12px 20px', fontWeight: 700, color: 'var(--navy)', width: '30%', background: i === strategy.length - 1 ? '#FFF0F3' : 'var(--bg)' }}>{k}</td>
                    <td style={{ padding: '12px 20px', color: 'var(--text)', lineHeight: 1.55 }}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Gantt */}
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>12-Month Gantt</p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>3 parallel swimlanes. Click bars for detail. Squads, not phases.</p>

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: 24, marginBottom: 32 }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 14, marginBottom: 16 }}>
              {squads.map(s => (
                <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: s.color }} />
                  <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)' }}>{s.name.split('—')[1]?.trim() || s.name}</span>
                </div>
              ))}
            </div>
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 16px' }}>
              <GanttChart />
            </div>
          </div>

          {/* Squads */}
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Team Structure</p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 16 }}>2 founding squads + 1 added in Q2. ~25-35 engineers total.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
            {squads.map(s => (
              <div key={s.name} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderTop: `3px solid ${s.color}`, borderRadius: 10, padding: 16 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 6 }}>
                  <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy)' }}>{s.name}</p>
                  <span style={{ fontSize: 11, fontWeight: 700, color: s.color }}>{s.capacity}</span>
                </div>
                <p style={{ fontSize: 11, color: 'var(--text-subtle)', fontFamily: 'var(--font-mono)', marginBottom: 8, lineHeight: 1.5 }}>{s.composition}</p>
                <p style={{ fontSize: 11.5, color: 'var(--text-muted)', lineHeight: 1.55, margin: 0 }}><strong style={{ color: 'var(--text)' }}>Owns:</strong> {s.owns}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── ESTIMATION ── */}
        <section id="estimation" style={{ scrollMarginTop: 'calc(var(--nav-h) + 24px)', marginBottom: 64 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Implementation Estimation</p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>
            T-shirt sizing · XS ≤ 2d · S 2-5d · M 1-2w · L 2-4w · XL 4w+. Total <strong style={{ color: 'var(--navy)' }}>~55 squad-weeks / 12 months</strong>.
          </p>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', marginBottom: 16 }}>
            <div style={{ padding: 20 }}>
              {estimation.map(e => {
                const pct = Math.round((e.weeks / 55) * 100)
                const color = e.lane.startsWith('A') ? '#2563eb' : e.lane.startsWith('B') ? '#7c3aed' : '#059669'
                return (
                  <div key={e.lane} style={{ marginBottom: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy)' }}>{e.lane}</span>
                      <span style={{ fontSize: 12, fontWeight: 700, color, fontFamily: 'var(--font-mono)' }}>{e.weeks} squad-weeks</span>
                    </div>
                    <div style={{ height: 10, background: 'var(--bg)', borderRadius: 99, overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 99 }} />
                    </div>
                    <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4, fontFamily: 'var(--font-mono)' }}>{e.ex}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ── BACKLOG ── */}
        <section id="backlog" style={{ scrollMarginTop: 'calc(var(--nav-h) + 24px)', marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--teal-accessible)', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 6 }}>Deliverable</p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)', fontWeight: 700, color: 'var(--navy)', marginBottom: 12 }}>Backlog — 2 Epics Story-Deep</h2>

          {/* Shortcut callout */}
          <div style={{ background: 'var(--navy)', borderRadius: 12, padding: '16px 20px', marginBottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--teal)', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 2 }}>Source of Record</p>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,.85)', margin: 0 }}>Full board is live. Below = story-deep slice w/ 4-risk + LNO.</p>
            </div>
            <a href="https://app.shortcut.com/nimble-4/stories/space/10" target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--teal)', color: '#fff', fontWeight: 600, fontSize: 13, padding: '9px 18px', borderRadius: 8, textDecoration: 'none' }}>
              <Database size={14} /> Shortcut <ExternalLink size={12} />
            </a>
          </div>

          {/* Legend */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 24, fontSize: 11 }}>
            {(Object.keys(typeColor) as StoryType[]).map(t => (
              <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span style={{ background: typeColor[t].bg, color: typeColor[t].text, border: `1px solid ${typeColor[t].border}`, padding: '2px 6px', borderRadius: 4, fontWeight: 700, fontSize: 10 }}>{t}</span>
              </span>
            ))}
            <span style={{ color: 'var(--text-muted)' }}>·</span>
            {(['L', 'N', 'O'] as LNO[]).map(l => (
              <span key={l} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--text-muted)' }}>
                <span style={{ background: lnoColor[l].bg, color: '#fff', fontSize: 9, fontWeight: 800, width: 16, height: 16, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{l}</span>
                {l === 'L' ? 'Leverage' : l === 'N' ? 'Neutral' : 'Overhead'}
              </span>
            ))}
          </div>

          {/* Epic 1 */}
          <EpicCard
            code="FF-CP"
            title="Chef's Pick — Weekly Meal Queue"
            outcomeClaim="Attacks decision fatigue (Opp 1) + variety within constraints (Opp 3). Primary lead metric impact: upgrade rate + weekly-slot activation + 30/60/90-day retention in target cohort."
            valueRisk="Med-High — 'AI picks for me' carries 'what if wrong' fear. Preview digest (CP-6) + skip/swap (CP-5) lower surprise cost."
            usabilityRisk="High — onboarding is biggest failure mode. Preference capture (CP-3) deliberate. Auto-commit opt-in (CP-7)."
            feasibilityRisk="Med-High — recommender + cold-start + preference learning. Spike S1 de-risks approach before build."
            viabilityRisk="High — taste-data = PDPA surface. Partners may resist slot-committed demand. Consent (CP-9) + DSR (CP-10) + partner convo pre-Q2."
            lno="Leverage"
            stories={apStories}
          />

          {/* Epic 2 */}
          <EpicCard
            code="FF-LT"
            title="Layer 1 — Tracking Baseline Fix"
            outcomeClaim="Universal fix — all users, not gated. Reduces complaint volume ≥ 40% at 90d. Unlocks FeedFast+ Layer 2 perks later."
            valueRisk="Low — brief-stated complaint. Value ≈ trust rebuild, not new capability."
            usabilityRisk="Medium — honest-ETA band is cultural change. Research pattern says honest > narrow-but-wrong."
            feasibilityRisk="High — 3PL signal quality outside our control. Spike LT-S1 audits partner SLA before modeling."
            viabilityRisk="Medium — DPA with 3PL governs driver data flow. Call-masking prevents phone leak."
            lno="Leverage"
            stories={ltStories}
          />
        </section>

        {/* ── Prioritization logic ── */}
        <section style={{ marginBottom: 40 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Prioritization Logic</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, padding: 16 }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy)', marginBottom: 8 }}>WSJF Signal</p>
              <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>
                <li><strong style={{ color: 'var(--red)' }}>Highest</strong> — PDPA consent (legal block on Chef&apos;s Pick data)</li>
                <li><strong style={{ color: 'var(--orange)' }}>High</strong> — Canonical event taxonomy (Layer 1 foundation)</li>
                <li><strong style={{ color: 'var(--text-muted)' }}>Low</strong> — Chef&apos;s Pick auto-commit (trust threshold; ships last)</li>
              </ul>
            </div>
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, padding: 16 }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy)', marginBottom: 8 }}>LNO Allocation Target (Doshi)</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {[
                  { s: 'Sq 1 (Lead Bet)', l: 70, n: 20, o: 10 },
                  { s: 'Sq 2 (Platform)', l: 30, n: 30, o: 40 },
                  { s: 'Sq 3 (Tracking)', l: 20, n: 30, o: 50 },
                ].map(r => (
                  <div key={r.s}>
                    <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 2 }}>{r.s}</p>
                    <div style={{ display: 'flex', height: 10, borderRadius: 4, overflow: 'hidden' }}>
                      <div style={{ width: `${r.l}%`, background: '#0BB5AA' }} />
                      <div style={{ width: `${r.n}%`, background: '#7D7B8E' }} />
                      <div style={{ width: `${r.o}%`, background: '#B0AEBE' }} />
                    </div>
                    <p style={{ fontSize: 10, color: 'var(--text-subtle)', fontFamily: 'var(--font-mono)' }}>L {r.l}% · N {r.n}% · O {r.o}%</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Comments page="plan" />
      </div>
    </div>
  )
}
