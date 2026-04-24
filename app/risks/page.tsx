import Comments from '@/components/ui/Comments'

type Cell = 'L' | 'M' | 'H'

type Risk = {
  id: string
  title: string
  likelihood: Cell
  impact: Cell
  priority: 'Critical' | 'High' | 'Medium' | 'Low' | 'Rejected'
  owner: string
  mitigation: string
  kill?: string
  risk4?: 'Value' | 'Usability' | 'Feasibility' | 'Viability'
}

const risks: Risk[] = [
  { id: 'R1',  title: 'Decline diagnosis wrong',        likelihood: 'M', impact: 'H', priority: 'Critical', owner: 'PM + Data',        risk4: 'Value',       mitigation: 'A1 cohort curve by end-Q1. Pause expansion if acquisition dominates.',                       kill: 'Q1 analytics gate' },
  { id: 'R2',  title: "Chef's Pick picks feel off",     likelihood: 'H', impact: 'H', priority: 'Critical', owner: 'PM + ML',          risk4: 'Value',       mitigation: 'Cold-start survey + rationale strings + feedback loop before auto-commit. Skip/swap < 60%.', kill: 'Q2 trust gate' },
  { id: 'R3',  title: 'Subscription price wrong',       likelihood: 'H', impact: 'H', priority: 'Critical', owner: 'PM + Finance',     risk4: 'Viability',   mitigation: 'Van Westendorp WTP → geo-fenced pilot → national A/B. No gut-pricing.',                     kill: 'Q3 ARR gate' },
  { id: 'R4',  title: 'PDPA snag on personalization',   likelihood: 'M', impact: 'H', priority: 'Critical', owner: 'DPO + PM',         risk4: 'Viability',   mitigation: 'Consent is design input. Consent service Q1, before taste data. Tiered, min-necessary, 24h GPS.' },
  { id: 'R5',  title: 'Layer 1 SLO failure',            likelihood: 'M', impact: 'M', priority: 'High',     owner: 'PM + Eng + Partners', risk4: 'Feasibility', mitigation: 'LT-S1 spike audits 3PL before build. 90-day SLO checkpoint w/ root-cause branch.',          kill: 'Q2 + Q3 tracking' },
  { id: 'R6',  title: "Incumbent copies Chef's Pick",   likelihood: 'M', impact: 'M', priority: 'High',     owner: 'PM',               risk4: 'Value',       mitigation: 'Ship v1 Q2 — 12 mo before large platform can copy. Quarterly competitive teardown.' },
  { id: 'R7',  title: 'Partners reject routine slots',  likelihood: 'M', impact: 'M', priority: 'High',     owner: 'Partnerships + PM', risk4: 'Viability',   mitigation: 'A7 partner discovery Q1. Fallback = priority queue / delivery window.' },
  { id: 'R8',  title: 'Sub does not solve decay',       likelihood: 'M', impact: 'H', priority: 'Critical', owner: 'PM',               risk4: 'Value',       mitigation: 'Lead metric = subscriber cohort retention, not signup. Winback on 2-wk skip.',             kill: 'Q3 retention gate' },
  { id: 'R10', title: 'Assumption cascade',             likelihood: 'L', impact: 'H', priority: 'High',     owner: 'PM',               risk4: 'Value',       mitigation: 'A1/A2 tested Q1 — earliest, cheapest. Weekly Torres cadence surfaces continuous signal.',  kill: 'Q1 analytics gate' },
  { id: 'R11', title: 'Breach on personalization data', likelihood: 'L', impact: 'H', priority: 'High',     owner: 'DPO + SRE',        risk4: 'Viability',   mitigation: 'Encrypt at rest/transit. Min-necessary. 24h GPS cap. 72h PDPA notification SLA.' },
  { id: 'R12', title: '3PL signal quality insufficient', likelihood: 'M', impact: 'M', priority: 'High',     owner: 'Eng + Partners',   risk4: 'Feasibility', mitigation: 'LT-S1 audit first. DPA/SLA enforces push cadence + uptime. Graceful UX degradation.',      kill: 'Q2 tracking gate' },
  { id: 'R13', title: 'Org capacity wrong',             likelihood: 'M', impact: 'M', priority: 'High',     owner: 'PM + Eng Lead',    risk4: 'Feasibility', mitigation: 'Stated as assumption. Roadmap re-scoped at kickoff. Swimlane C most deferrable.' },
]

const rejected: Risk = {
  id: 'R9', title: 'Paywalling baseline fix',
  likelihood: 'L', impact: 'H', priority: 'Rejected', owner: 'PM',
  mitigation: 'Explicitly rejected in anti-goals. Layer 1 ships to all users, not gated. Named here for visibility.',
}

const priorityColor = {
  Critical: { bg: '#FEE2E2', border: '#FCA5A5', text: '#991B1B' },
  High:     { bg: '#FEF3C7', border: '#FCD34D', text: '#92400E' },
  Medium:   { bg: '#DBEAFE', border: '#93C5FD', text: '#1E40AF' },
  Low:      { bg: '#E5E7EB', border: '#D1D5DB', text: '#374151' },
  Rejected: { bg: '#F3F4F6', border: '#D1D5DB', text: '#6B7280' },
}

const risk4Color = {
  Value:       '#E20041',
  Usability:   '#F86410',
  Feasibility: '#5739C0',
  Viability:   '#0BB5AA',
}

const cellOrder: Cell[] = ['L', 'M', 'H']

function severityOf(iLevel: Cell, lLevel: Cell) {
  if ((iLevel === 'H' && lLevel === 'H') || (iLevel === 'H' && lLevel === 'M') || (iLevel === 'M' && lLevel === 'H')) return 'critical'
  if ((iLevel === 'H' && lLevel === 'L') || (iLevel === 'M' && lLevel === 'M')) return 'high'
  if (iLevel === 'L' && lLevel === 'H') return 'medium'
  return 'low'
}

const bgFor = (sev: string) =>
  sev === 'critical' ? 'linear-gradient(135deg, rgba(226,0,65,.12), rgba(226,0,65,.05))'
  : sev === 'high'   ? 'linear-gradient(135deg, rgba(248,100,16,.12), rgba(248,100,16,.04))'
  : sev === 'medium' ? 'linear-gradient(135deg, rgba(87,57,192,.08), rgba(87,57,192,.03))'
  : 'var(--bg)'

const borderFor = (sev: string) =>
  sev === 'critical' ? 'rgba(226,0,65,.25)'
  : sev === 'high'   ? 'rgba(248,100,16,.25)'
  : sev === 'medium' ? 'rgba(87,57,192,.18)'
  : 'var(--border)'

function cellRisks(l: Cell, i: Cell) {
  return risks.filter(r => r.likelihood === l && r.impact === i)
}

const top3 = [
  risks.find(r => r.id === 'R2')!,
  risks.find(r => r.id === 'R3')!,
  risks.find(r => r.id === 'R1')!,
]

const labelFor = (c: Cell) => c === 'H' ? 'High' : c === 'M' ? 'Med' : 'Low'

function HeatCell({ lLevel, iLevel }: { lLevel: Cell; iLevel: Cell }) {
  const sev = severityOf(iLevel, lLevel)
  const rs = cellRisks(lLevel, iLevel)
  const borderCol = borderFor(sev)
  return (
    <div style={{
      background: bgFor(sev), border: `1px solid ${borderCol}`, borderRadius: 8,
      padding: 10, display: 'flex', flexWrap: 'wrap', gap: 4, alignContent: 'flex-start',
      minHeight: 110,
    }}>
      {rs.length === 0
        ? <div style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-subtle)', fontSize: 11 }}>—</div>
        : rs.map(r => (
          <a key={r.id} href={`#${r.id}`} style={{
            fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 99,
            background: '#fff', border: `1px solid ${borderCol}`, color: 'var(--text)',
            textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: risk4Color[r.risk4 ?? 'Value'] }} />
            {r.id}
          </a>
        ))}
    </div>
  )
}

export default function RisksPage() {
  const impactRows: Cell[] = ['H', 'M', 'L']
  return (
    <div className="page-shell">
      <div className="page-header">
        <div className="page-header-inner">
          <div className="page-label">Deliverable · Risks</div>
          <h1>Risk Assessment</h1>
          <p className="page-desc">13-risk register. Cagan 4-risks × pre-mortem. Heatmap + top-3 watch + kill criteria.</p>
        </div>
      </div>

      <div className="page-content">

        {/* ── Heatmap ── */}
        <section style={{ marginBottom: 64 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>
            Likelihood × Impact Heatmap
          </p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 24 }}>
            Click any risk chip to jump to its mitigation.
          </p>

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: 28 }}>
            {/* Y-axis label */}
            <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 12 }}>↑ Impact</p>

            {/* Rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {impactRows.map(iLevel => (
                <div key={iLevel} style={{ display: 'grid', gridTemplateColumns: '60px 1fr 1fr 1fr', gap: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', paddingRight: 8 }}>
                    {labelFor(iLevel)}
                  </div>
                  {cellOrder.map(lLevel => (
                    <HeatCell key={`${iLevel}-${lLevel}`} iLevel={iLevel} lLevel={lLevel} />
                  ))}
                </div>
              ))}

              {/* Bottom axis */}
              <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 1fr 1fr', gap: 6, marginTop: 4 }}>
                <div />
                {cellOrder.map(l => (
                  <div key={l} style={{ textAlign: 'center', fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', paddingTop: 4 }}>{labelFor(l)}</div>
                ))}
              </div>
              <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', textAlign: 'right', marginTop: -4 }}>Likelihood →</p>
            </div>

            {/* Legend */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border)', fontSize: 11 }}>
              <span style={{ fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em' }}>Cagan 4-risk:</span>
              {Object.entries(risk4Color).map(([k, v]) => (
                <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--text-muted)' }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: v }} />{k}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Top 3 Watch ── */}
        <section style={{ marginBottom: 64 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>
            Top 3 to Watch
          </p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 24 }}>Highest blast-radius. Early kill gates on all three.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
            {top3.map((r, i) => {
              const pc = priorityColor[r.priority]
              return (
                <div key={r.id} id={r.id} style={{
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  borderTop: `4px solid ${risk4Color[r.risk4 ?? 'Value']}`,
                  borderRadius: 12, padding: 20, scrollMarginTop: 'calc(var(--nav-h) + 24px)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: 'var(--navy)' }}>#{i + 1}</span>
                    <span style={{ background: pc.bg, color: pc.text, border: `1px solid ${pc.border}`, fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 99, letterSpacing: '.04em' }}>{r.priority.toUpperCase()}</span>
                    <span style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 700, color: 'var(--text-subtle)' }}>{r.id}</span>
                  </div>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--navy)', marginBottom: 8, lineHeight: 1.35 }}>{r.title}</h3>
                  <p style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.55, marginBottom: 12 }}>{r.mitigation}</p>
                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: 11 }}>
                    <span style={{ color: 'var(--text-subtle)' }}>Owner: <strong style={{ color: 'var(--text)' }}>{r.owner}</strong></span>
                    {r.kill && <span style={{ color: 'var(--red)', fontWeight: 600 }}>→ {r.kill}</span>}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* ── Full register ── */}
        <section style={{ marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>
            Full Register
          </p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 24 }}>13 rows. Click ID in heatmap to scroll here.</p>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5, minWidth: 760 }}>
                <thead>
                  <tr style={{ background: 'var(--navy)' }}>
                    {['ID', 'Risk', '4-Risk', 'L', 'I', 'Priority', 'Owner', 'Mitigation'].map(h => (
                      <th key={h} style={{ padding: '10px 12px', textAlign: 'left', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: '.06em', color: 'rgba(255,255,255,.75)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {risks.map((r, i) => {
                    const pc = priorityColor[r.priority]
                    return (
                      <tr key={r.id} id={r.id} style={{ borderBottom: i < risks.length - 1 ? '1px solid var(--border)' : 'none', background: i % 2 === 0 ? 'transparent' : 'var(--bg)', scrollMarginTop: 'calc(var(--nav-h) + 24px)' }}>
                        <td style={{ padding: '8px 12px', fontWeight: 700, color: 'var(--navy)' }}>{r.id}</td>
                        <td style={{ padding: '8px 12px', fontWeight: 500, color: 'var(--text)' }}>{r.title}</td>
                        <td style={{ padding: '8px 12px' }}>
                          {r.risk4 && (
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11 }}>
                              <span style={{ width: 6, height: 6, borderRadius: '50%', background: risk4Color[r.risk4] }} />{r.risk4}
                            </span>
                          )}
                        </td>
                        <td style={{ padding: '8px 12px', textAlign: 'center', fontWeight: 600, color: 'var(--text-muted)' }}>{r.likelihood}</td>
                        <td style={{ padding: '8px 12px', textAlign: 'center', fontWeight: 600, color: 'var(--text-muted)' }}>{r.impact}</td>
                        <td style={{ padding: '8px 12px' }}>
                          <span style={{ background: pc.bg, color: pc.text, border: `1px solid ${pc.border}`, fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 99, letterSpacing: '.04em' }}>{r.priority}</span>
                        </td>
                        <td style={{ padding: '8px 12px', color: 'var(--text-muted)', fontSize: 11 }}>{r.owner}</td>
                        <td style={{ padding: '8px 12px', color: 'var(--text-muted)', fontSize: 11.5, lineHeight: 1.5 }}>
                          {r.mitigation}
                          {r.kill && <span style={{ display: 'block', color: 'var(--red)', fontWeight: 600, marginTop: 2 }}>Kill: {r.kill}</span>}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{ marginTop: 16, background: 'var(--bg-card)', border: '1px dashed var(--border)', borderRadius: 10, padding: '12px 16px', fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.55 }}>
            <strong style={{ color: 'var(--text)' }}>{rejected.id} — {rejected.title} (rejected). </strong>
            {rejected.mitigation}
          </div>
        </section>

        {/* ── Out of scope ── */}
        <section style={{ marginBottom: 40 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 12 }}>
            Not Covered
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
            {[
              ['Operational', 'SRE runbooks + on-call'],
              ['Financial model', 'Board-level concern'],
              ['Macro (demand contraction)', 'Market risk, noted as context'],
              ['M&A / competitor acquisition', 'Out of scope'],
            ].map(([k, v]) => (
              <div key={k} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px' }}>
                <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--navy)', marginBottom: 2 }}>{k}</p>
                <p style={{ fontSize: 11.5, color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>{v}</p>
              </div>
            ))}
          </div>
        </section>

        <Comments page="risks" />
      </div>
    </div>
  )
}
