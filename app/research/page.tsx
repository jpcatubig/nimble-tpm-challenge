import Comments from '@/components/ui/Comments'

// ── Data ──────────────────────────────────────────────────────────────────────

type Phase = {
  id: string
  label: string
  track: string
  color: string
  bg: string
  border: string
  assumptions: { id: string; headline: string; method: string; threshold: string; kill: string }[]
  note?: string
}

const phases: Phase[] = [
  {
    id: 'w1', label: 'Week 1-2', track: 'Diagnostic',
    color: '#E20041', bg: '#FFF0F3', border: '#FECDD5',
    assumptions: [
      { id: 'A1', headline: 'Decline concentrated in 6+ month cohorts',         method: 'Cohort retention curve, 24mo',   threshold: 'Decay slope ≥ 2× in 6+ mo vs 0-3 mo', kill: 'Acquisition drop-off dominates → pause bet' },
      { id: 'A2', headline: 'Urban solo prof (25-35, Tier-1 SEA) dominant',     method: 'Demo + behavioral segmentation', threshold: 'Segment ≥ 30% of declining volume', kill: 'Different segment → re-run discovery' },
      { id: 'A6', headline: 'Tracking is top-3 churn driver',                   method: 'Support tickets + exit survey + NPS', threshold: '"Delivery/ETA" in top 3 complaints', kill: 'Ranks 4+ → Layer 1 to Q3' },
    ],
    note: 'A1 + A2 = critical pair. Both pass → bet unblocked. Either fails → bet pauses.',
  },
  {
    id: 'w2', label: 'Week 2-4', track: 'Qualitative',
    color: '#5739C0', bg: '#F4F0FF', border: '#DDD6FE',
    assumptions: [
      { id: 'A3', headline: '"Feed me when cooking isn\'t viable" = dominant job', method: '5-8 JTBD switch interviews. 2 recently-lapsed.', threshold: '≥ 4 of 8 produce job without prompting', kill: 'Different job > 50% → refactor JTBD frame' },
      { id: 'A4', headline: 'Decision fatigue = #1 unmet need',                    method: 'Interview coding + in-app micro-survey (2wk)',   threshold: 'Decision friction ≥ 40% or tops ranking', kill: 'Chef\'s Pick becomes secondary, not headline' },
    ],
  },
  {
    id: 'w3', label: 'Week 3-6', track: 'Solution Validation',
    color: '#0BB5AA', bg: '#E6F7F6', border: '#99E6E2',
    assumptions: [
      { id: 'A5', headline: 'Sub + Chef\'s Pick > either alone',           method: 'Concept test 15-20 users + WTP survey 100+',     threshold: 'Tier ladder ≥ 45% preference + spread justifies price', kill: 'Base-alone wins → Chef\'s Pick deferred 1Q' },
      { id: 'A7', headline: 'Partners accept routine-slotted demand',      method: '8-12 partner convos across resto types',         threshold: '≥ 60% neutral-to-positive or negotiable',   kill: 'Rejection → "preferred slots" → priority queue' },
    ],
  },
  {
    id: 'w4', label: 'Week 4-8', track: 'Commercial Viability',
    color: '#F86410', bg: '#FFF4ED', border: '#FDCBA8',
    assumptions: [
      { id: 'A8', headline: 'Cohort WTP supports margin-positive sub', method: 'WTP + unit-econ model + 1-city pilot (500-1k, 4wk)', threshold: 'Break-even ≤ 3mo + signup ≥ 10% target', kill: 'Break-even > 6mo OR signup < 5% → revise bundle' },
    ],
  },
]

const ostBranches = [
  { opp: 'Decision fatigue',         refs: 'A4',     solution: "Chef's Pick queue",       sRefs: 'A5' },
  { opp: 'No routine anchor',        refs: 'A3, A4', solution: 'FeedFast+ base + slots',  sRefs: 'A5' },
  { opp: 'Variety within constraints', refs: 'A3',  solution: "Rotation in Chef's Pick", sRefs: 'A5' },
  { opp: 'Value erodes at frequency', refs: 'A8',   solution: 'Subscription pricing',    sRefs: 'A8' },
]

const methods = [
  ['Cohort retention curve',        'Diagnostic',            'Slope comparisons'],
  ['JTBD discovery interview',      'Diagnostic + Solution', 'JTBD map'],
  ['Switch interview (Christensen)', 'Diagnostic',           'Forces of progress'],
  ['Competitive UX teardown',       'Context',               'Teardown doc, quarterly'],
  ['Concept test (paper prototype)', 'Solution',             'Preference ranking'],
  ['WTP (van Westendorp)',          'Commercial',            'Acceptable price range'],
  ['In-app micro-survey',           'Behavioral',            'Ranked friction list'],
  ['Geo-fenced pilot',              'Commercial',            'Signup, retention, unit-econ'],
  ['Partner discovery',             'Viability',             'Partner trade-off map'],
  ['Ticket + exit survey mining',   'Diagnostic',            'Complaint topic ranking'],
  ['Opportunity Solution Tree',     'Ongoing',               'Live OST bi-weekly'],
]

const cadence = [
  { freq: 'Weekly',    items: ['1-2 user convos rotating states', '30-min sync: notes + OST update'] },
  { freq: 'Monthly',   items: ['OST evidence refresh', 'Assumption registry review', 'Competitive delta'] },
  { freq: 'Quarterly', items: ['Strategy health check', 'Kill / keep / continue gate'] },
]

// ── Component ─────────────────────────────────────────────────────────────────

export default function ResearchPage() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <div className="page-header-inner">
          <div className="page-label">Deliverable · Research</div>
          <h1>Research Methodology</h1>
          <p className="page-desc">Assumption-first validation. Sequenced by blast-radius: diagnostic → solution → commercial. Each has method + threshold + kill.</p>
        </div>
      </div>

      <div className="page-content">

        {/* ── Research Problem ── */}
        <section style={{ marginBottom: 48 }}>
          <div style={{ background: 'var(--navy)', borderRadius: 14, padding: 28, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', right: -60, top: -60, width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle, rgba(11,181,170,.22), transparent 70%)' }} />
            <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--teal)', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 10 }}>Research Problem</p>
            <p style={{ fontSize: 16, color: '#fff', lineHeight: 1.55, maxWidth: 760, marginBottom: 20 }}>
              Order decline is a symptom. Confirm diagnosis before engineering commits at scale.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {[
                { label: 'Diagnostic',  desc: 'Is the decline mechanism what we think?',  refs: 'A1 · A2 · A6' },
                { label: 'Solution',    desc: 'If yes, is the proposed bet correct?',      refs: 'A3 · A4 · A5 · A7 · A8' },
              ].map(i => (
                <div key={i.label} style={{ background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.12)', borderRadius: 10, padding: '14px 18px', flex: '1 1 220px' }}>
                  <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--teal)', marginBottom: 4, letterSpacing: '.05em', textTransform: 'uppercase' }}>{i.refs}</p>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 2 }}>{i.label}</p>
                  <p style={{ fontSize: 12, color: 'rgba(255,255,255,.6)', margin: 0, lineHeight: 1.5 }}>{i.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 12, background: '#FFFBEB', border: '1px solid #FDE68A', borderLeft: '4px solid #F59E0B', borderRadius: 8, padding: '10px 14px', fontSize: 12, color: '#78350F', lineHeight: 1.55 }}>
            <strong style={{ color: '#92400E' }}>Pre-condition: </strong>
            FeedFast has (a) cohort-capable analytics, (b) target-user outreach channel, (c) consent-clean research path. If missing → Week 1 instruments first.
          </div>
        </section>

        {/* ── OST ── */}
        <section style={{ marginBottom: 48 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Opportunity Solution Tree (Torres)</p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>All branches <strong>hypothetical</strong> until the named assumption crosses threshold.</p>

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: 28, overflowX: 'auto' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ background: 'var(--navy)', color: '#fff', borderRadius: 10, padding: '14px 24px', fontSize: 13, fontWeight: 600, textAlign: 'center', maxWidth: 520, lineHeight: 1.4 }}>
                🎯 Desired Outcome<br />
                <span style={{ fontWeight: 400, fontSize: 12, color: 'rgba(255,255,255,.7)' }}>Arrest + reverse order-frequency decline in 6+ month solo-prof cohort</span>
              </div>
              <div style={{ width: 2, height: 20, background: 'var(--border)' }} />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, width: '100%', position: 'relative' }} className="ost-grid">
                <div style={{ position: 'absolute', top: 0, left: '12.5%', right: '12.5%', height: 2, background: 'var(--border)' }} />
                {ostBranches.map((b, i) => (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ width: 2, height: 20, background: 'var(--border)' }} />
                    <div style={{ background: '#F4F0FF', border: '1px solid #DDD6FE', borderRadius: 8, padding: '10px 12px', textAlign: 'center', width: '100%' }}>
                      <p style={{ fontSize: 10, fontWeight: 700, color: '#5739C0', marginBottom: 3, letterSpacing: '.05em', textTransform: 'uppercase' }}>Opp · {b.refs}</p>
                      <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', margin: 0, lineHeight: 1.35 }}>{b.opp}</p>
                    </div>
                    <div style={{ width: 2, height: 14, background: 'var(--border)' }} />
                    <div style={{ background: '#E6F7F6', border: '1px solid #99E6E2', borderRadius: 8, padding: '10px 12px', textAlign: 'center', width: '100%' }}>
                      <p style={{ fontSize: 10, fontWeight: 700, color: '#088C83', marginBottom: 3, letterSpacing: '.05em', textTransform: 'uppercase' }}>Sol · {b.sRefs}</p>
                      <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: 0, lineHeight: 1.35 }}>{b.solution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Validation Timeline ── */}
        <section style={{ marginBottom: 48 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Validation Plan · 90 Days</p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>Sequenced by blast-radius. Each = method + threshold + kill.</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {phases.map((phase, pi) => (
              <div key={phase.id} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }} className="phase-row">
                <div style={{ flexShrink: 0, width: 88, textAlign: 'right', paddingTop: 16 }}>
                  <p style={{ fontSize: 12, fontWeight: 700, color: phase.color }}>{phase.label}</p>
                  <p style={{ fontSize: 10.5, color: 'var(--text-subtle)', lineHeight: 1.3 }}>{phase.track}</p>
                </div>

                <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 18 }}>
                  <div style={{ width: 12, height: 12, borderRadius: '50%', background: phase.color }} />
                  {pi < phases.length - 1 && <div style={{ width: 2, flexGrow: 1, background: 'var(--border)', marginTop: 4, minHeight: 40 }} />}
                </div>

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {phase.assumptions.map(a => (
                    <div key={a.id} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderLeft: `3px solid ${phase.color}`, borderRadius: 8, padding: '14px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                        <span style={{ background: phase.bg, border: `1px solid ${phase.border}`, color: phase.color, fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 99 }}>{a.id}</span>
                        <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', margin: 0, lineHeight: 1.4 }}>{a.headline}</p>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }} className="assumption-grid">
                        <div>
                          <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 3 }}>Method</p>
                          <p style={{ fontSize: 11.5, color: 'var(--text-muted)', lineHeight: 1.45, margin: 0 }}>{a.method}</p>
                        </div>
                        <div>
                          <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--teal-accessible)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 3 }}>✓ Threshold</p>
                          <p style={{ fontSize: 11.5, color: 'var(--text-muted)', lineHeight: 1.45, margin: 0 }}>{a.threshold}</p>
                        </div>
                        <div>
                          <p style={{ fontSize: 10, fontWeight: 700, color: '#E20041', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 3 }}>✕ Kill</p>
                          <p style={{ fontSize: 11.5, color: 'var(--text-muted)', lineHeight: 1.45, margin: 0 }}>{a.kill}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  {phase.note && (
                    <div style={{ background: 'rgba(11,181,170,.06)', border: '1px solid rgba(11,181,170,.2)', borderLeft: '3px solid var(--teal)', borderRadius: 6, padding: '8px 12px', fontSize: 11.5, color: 'var(--text-muted)', lineHeight: 1.5 }}>
                      {phase.note}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Teardown + Cadence ── */}
        <section style={{ marginBottom: 48, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="lower-grid">

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: 20 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 4 }}>Competitive UX Teardown</p>
            <p style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: 12 }}>Context layer, not substitute. Grab · Foodpanda · ShopeeFood + local challenger.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
              {['Subscription', 'Routine / scheduled', 'Personalization', 'Live tracking', 'Solo-user'].map(d => (
                <span key={d} style={{ fontSize: 10.5, background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text-muted)', padding: '3px 8px', borderRadius: 99 }}>{d}</span>
              ))}
            </div>
            <div style={{ background: '#FFF0F3', border: '1px solid #FECDD5', borderLeft: '3px solid #E20041', borderRadius: 6, padding: '8px 12px', fontSize: 11, color: '#78350F', lineHeight: 1.5 }}>
              <strong style={{ color: '#E20041' }}>Kill: </strong>Incumbent ships equivalent at scale → bet pivots to execution-speed differentiation.
            </div>
          </div>

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: 20 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 4 }}>Continuous Discovery Cadence</p>
            <p style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: 12 }}>Dual-track. Cadence survives past validation phase.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {cadence.map(c => (
                <div key={c.freq} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ background: '#F4F0FF', color: '#5739C0', fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 99, flexShrink: 0, marginTop: 2 }}>{c.freq}</span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {c.items.map(item => <p key={item} style={{ fontSize: 11.5, color: 'var(--text-muted)', margin: 0, lineHeight: 1.45 }}>— {item}</p>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Methods table ── */}
        <section style={{ marginBottom: 40 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 12 }}>Methods Reference</p>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ background: 'var(--navy)' }}>
                  {['Method', 'Purpose', 'Output'].map(h => (
                    <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: '.06em', color: 'rgba(255,255,255,.75)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {methods.map(([m, p, o], i) => (
                  <tr key={m} style={{ borderBottom: i < methods.length - 1 ? '1px solid var(--border)' : 'none', background: i % 2 === 0 ? 'transparent' : 'var(--bg)' }}>
                    <td style={{ padding: '8px 14px', fontWeight: 500 }}>{m}</td>
                    <td style={{ padding: '8px 14px', color: 'var(--teal-accessible)', fontWeight: 500 }}>{p}</td>
                    <td style={{ padding: '8px 14px', color: 'var(--text-muted)' }}>{o}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <Comments page="research" />
      </div>

      <style>{`
        @media (max-width: 768px) {
          .assumption-grid { grid-template-columns: 1fr !important; }
          .lower-grid { grid-template-columns: 1fr !important; }
          .ost-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .phase-row { flex-direction: column !important; }
          .phase-row > div:first-child { width: auto !important; text-align: left !important; padding-top: 0 !important; }
        }
      `}</style>
    </div>
  )
}
