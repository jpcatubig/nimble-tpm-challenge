import Comments from '@/components/ui/Comments'
import MermaidDiagram from '@/components/ui/MermaidDiagram'

// ── Data ──────────────────────────────────────────────────────────────────────

const problems = [
  { n: 1, title: '3PL signal fidelity',    desc: 'GPS jitter, backgrounded driver app, urban canyons. Raw partner signal → perceived inaccuracy.' },
  { n: 2, title: 'Dispatch-timing opacity', desc: 'Order sits on "confirmed" while 3PL re-offers. Customer sees silence.' },
  { n: 3, title: 'ETA hallucination',       desc: '"19:20" → "19:22" → "19:45" drift. Fix is not better ETA — it\'s an honest one.' },
  { n: 4, title: 'Silent failure modes',    desc: 'Driver offline, signal lost, stuck dispatch. Customer guesses. Proactive > reactive.' },
]

const states = [
  { s: 'confirmed',     user: 'Restaurant accepted',         notify: '●' },
  { s: 'preparing',     user: 'Kitchen started',             notify: '—' },
  { s: 'ready-for-pickup', user: 'Ready, no driver yet',     notify: '● if stuck' },
  { s: 'picking-up',    user: 'Driver en route to resto',    notify: '●' },
  { s: 'picked-up',     user: 'Driver has order',            notify: '●' },
  { s: 'en-route',      user: 'Heading to customer',         notify: '—' },
  { s: 'arriving',      user: '< 500m away',                 notify: '●' },
  { s: 'delivered',     user: 'Handoff complete',            notify: '●' },
  { s: 'exception:delay',       user: 'Out-of-band delay',   notify: '● + follow-ups' },
  { s: 'exception:cancelled',   user: 'Cancelled',           notify: '●' },
  { s: 'exception:unreachable', user: 'Driver unreachable',  notify: '● + page' },
]

const slos = [
  { sli: 'Event → canonical state', target: 'p95 < 5s' },
  { sli: '3PL push staleness (en-route)', target: 'p95 < 20s' },
  { sli: '3PL poll staleness',       target: 'p95 < 45s' },
  { sli: 'ETA band miss rate',       target: '< 20%' },
  { sli: 'Delay detected before complaint', target: '> 80%' },
  { sli: 'Unmapped events',          target: '< 0.1%' },
  { sli: 'Notification delivery',    target: '> 99.5%' },
]

const exceptions = [
  { trigger: 'Partner silence > 90s',   ux: 'Overlay: "checking for updates"',   action: 'Alert on-call. Fallback to poller.' },
  { trigger: 'Unmapped 3PL event',      ux: 'UI falls back to "in progress"',    action: 'Store raw, alert, update mapping.' },
  { trigger: 'GPS signal lost',         ux: 'Band widens, "signal intermittent"', action: 'Proactive push after 10 min.' },
  { trigger: 'Cancellation mid-flight', ux: 'State halts, support surfaced',     action: 'Refund workflow fires.' },
  { trigger: 'Duplicate event',         ux: 'Silent drop',                       action: 'Near-dupe logged.' },
]

const sequenceDiagram = `sequenceDiagram
    participant Cx as Customer
    participant StateSvc as State Svc
    participant EventLog as Event Stream
    participant Ingest as Ingest
    participant TPL as 3PL API
    participant ETA as ETA Svc
    participant Notify as Notify

    Cx->>StateSvc: subscribe(orderId)
    StateSvc-->>Cx: confirmed

    TPL-->>Ingest: webhook: driver_assigned
    Ingest->>EventLog: append(picking-up)
    EventLog-->>StateSvc: event
    StateSvc-->>Cx: picking-up
    Notify-->>Cx: "driver on way"

    loop GPS push / poll
        TPL-->>Ingest: position + partner ETA
        Ingest->>EventLog: append(position)
        EventLog-->>ETA: signal
        ETA-->>StateSvc: band
        StateSvc-->>Cx: band 19:18-19:32
    end

    ETA-->>Notify: delay > 10 min
    Notify-->>Cx: "delayed ~15 min"

    TPL-->>Ingest: webhook: delivered
    Ingest->>EventLog: append(delivered)
    StateSvc-->>Cx: delivered`

// ── Component ─────────────────────────────────────────────────────────────────

export default function LiveTrackingPage() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <div className="page-header-inner">
          <div className="page-label">Deliverable · Live Tracking</div>
          <h1>Layer 1 — Baseline Fix</h1>
          <p className="page-desc">
            Architecture, canonical state machine, honest ETA bands, exception paths. Ships to all users — not gated.
          </p>
        </div>
      </div>

      <div className="page-content">

        {/* Posture banner */}
        <section style={{ marginBottom: 48 }}>
          <div style={{ background: 'var(--navy)', borderRadius: 14, padding: 28, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', right: -50, top: -50, width: 240, height: 240, borderRadius: '50%', background: 'radial-gradient(circle, rgba(11,181,170,.2), transparent 70%)' }} />
            <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--teal)', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 10 }}>Posture</p>
            <p style={{ fontSize: 16, color: '#fff', lineHeight: 1.55, maxWidth: 760, marginBottom: 16 }}>
              Two-layer. Layer 1 fixes the baseline for <strong style={{ color: 'var(--teal)' }}>all users</strong> — not behind a paywall. Layer 2 adds premium tracking capabilities inside FeedFast+.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 12 }}>
              <span style={{ background: 'rgba(11,181,170,.2)', color: 'var(--teal)', border: '1px solid rgba(11,181,170,.4)', padding: '4px 10px', borderRadius: 99, fontWeight: 600 }}>Layer 1 — universal fix (this doc)</span>
              <span style={{ background: 'rgba(255,255,255,.08)', color: 'rgba(255,255,255,.7)', border: '1px solid rgba(255,255,255,.15)', padding: '4px 10px', borderRadius: 99 }}>Layer 2 — FeedFast+ perks (scoped only)</span>
            </div>
          </div>
        </section>

        {/* ── Why broken — 4 cards ── */}
        <section style={{ marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Diagnosis</p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>Four compounding problems. A fix that skips one = surface-level.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
            {problems.map(p => (
              <div key={p.n} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderLeft: '3px solid var(--red)', borderRadius: 10, padding: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span style={{ background: '#FEE2E2', color: '#991B1B', fontSize: 10, fontWeight: 800, width: 22, height: 22, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{p.n}</span>
                  <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy)' }}>{p.title}</h3>
                </div>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.55, margin: 0 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Architecture (SVG-style React diagram) ── */}
        <section style={{ marginBottom: 64 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Architecture</p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 24 }}>Source-shape-agnostic. Survives single/multi/hybrid 3PL.</p>

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: 28 }}>
            {/* Row 1: sources */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
              <div style={{ background: '#FFF8EC', border: '2px solid var(--amber)', borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--amber)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 4 }}>Primary source</p>
                <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>3PL Partner API</p>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {['webhooks (push)', 'poll fallback', 'GPS + status'].map(x => (
                    <span key={x} style={{ fontSize: 10, background: '#fff', border: '1px solid #FDCBA8', color: 'var(--text-muted)', padding: '2px 7px', borderRadius: 99 }}>{x}</span>
                  ))}
                </div>
              </div>
              <div style={{ background: '#F5F3FF', border: '1px dashed #C4B5FD', borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 10, fontWeight: 700, color: '#5739C0', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 4 }}>Secondary (hybrid)</p>
                <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>Adapter Plugins</p>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {['merchant fleets', 'second 3PL', 'per-source norm'].map(x => (
                    <span key={x} style={{ fontSize: 10, background: '#fff', border: '1px solid #DDD6FE', color: 'var(--text-muted)', padding: '2px 7px', borderRadius: 99 }}>{x}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Arrow down */}
            <div style={{ textAlign: 'center', color: 'var(--text-subtle)', fontSize: 18, marginBottom: 8 }}>↓</div>

            {/* Row 2: Ingest */}
            <div style={{ background: 'var(--teal-light)', border: '2px solid var(--teal)', borderRadius: 10, padding: 16, marginBottom: 8 }}>
              <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--teal-accessible)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 4 }}>Stage 1</p>
              <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>Telemetry Ingestion Layer</p>
              <p style={{ fontSize: 11.5, color: 'var(--text-muted)', marginBottom: 8, lineHeight: 1.5 }}>Webhooks authoritative · 30s poll en-route · 10s within 5min of delivery · circuit breaker 90s</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {['normalize', 'dedupe', 'retry', 'PDPA scrub'].map(x => (
                  <span key={x} style={{ fontSize: 10, background: '#fff', border: '1px solid #99E6E2', color: 'var(--teal-accessible)', padding: '2px 7px', borderRadius: 99, fontWeight: 600 }}>{x}</span>
                ))}
              </div>
            </div>

            <div style={{ textAlign: 'center', color: 'var(--text-subtle)', fontSize: 18, marginBottom: 8 }}>↓ canonical events</div>

            {/* Row 3: Event stream */}
            <div style={{ background: 'var(--navy)', color: '#fff', borderRadius: 10, padding: 16, marginBottom: 16, textAlign: 'center' }}>
              <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--teal)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 4 }}>Stage 2 · Source of Truth</p>
              <p style={{ fontSize: 14, fontWeight: 700, marginBottom: 2 }}>Canonical Event Stream</p>
              <p style={{ fontSize: 11, color: 'rgba(255,255,255,.6)' }}>Append-only · versioned · auditable · PDPA retention</p>
            </div>

            <div style={{ textAlign: 'center', color: 'var(--text-subtle)', fontSize: 18, marginBottom: 8 }}>↓</div>

            {/* Row 4: three consumers */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
              {[
                { label: 'Order State Svc', desc: 'Per-order state machine. Monotonic. Overlays.', color: '#2563eb', bg: '#EEF4FF' },
                { label: 'ETA Service',     desc: 'Bands, not point estimates. Per-partner accuracy.', color: '#5739C0', bg: '#F4F0FF' },
                { label: 'Notify Engine',   desc: 'Proactive, rate-limited, quiet-hours aware.', color: '#0BB5AA', bg: '#E6F7F6' },
              ].map(b => (
                <div key={b.label} style={{ background: b.bg, border: `2px solid ${b.color}`, borderRadius: 10, padding: 14 }}>
                  <p style={{ fontSize: 12.5, fontWeight: 700, color: b.color, marginBottom: 4 }}>{b.label}</p>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>{b.desc}</p>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', color: 'var(--text-subtle)', fontSize: 18, marginBottom: 8 }}>↓</div>

            {/* Row 5: client */}
            <div style={{ background: 'var(--bg)', border: '2px solid var(--border)', borderRadius: 10, padding: 16, textAlign: 'center' }}>
              <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 4 }}>Stage 5</p>
              <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy)', marginBottom: 2 }}>Customer Tracking Client</p>
              <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>web + mobile · WebSocket/SSE · &quot;checking updates&quot; as first-class state</p>
            </div>
          </div>
        </section>

        {/* ── ETA band visual ── */}
        <section style={{ marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>ETA Confidence Bands</p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 24 }}>Honest &gt; precise. Band narrows as signal strengthens.</p>

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: 28 }}>
            <svg viewBox="0 0 800 200" style={{ width: '100%', height: 'auto', display: 'block' }} preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="bandGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#F86410" stopOpacity=".25" />
                  <stop offset="50%" stopColor="#F86410" stopOpacity=".15" />
                  <stop offset="100%" stopColor="#0BB5AA" stopOpacity=".25" />
                </linearGradient>
              </defs>
              {/* Y axis ticks */}
              <text x="10" y="20" fontSize="10" fill="#7D7B8E">± 20m</text>
              <text x="10" y="190" fontSize="10" fill="#7D7B8E">± 2m</text>
              {/* Band shape */}
              <path d="M 60 15 L 260 30 L 460 70 L 660 110 L 740 150 L 740 165 L 660 140 L 460 130 L 260 170 L 60 185 Z"
                    fill="url(#bandGrad)" stroke="none" />
              {/* Point estimate line */}
              <path d="M 60 100 L 260 100 L 460 100 L 660 125 L 740 158"
                    fill="none" stroke="#201547" strokeWidth="2.5" strokeDasharray="4 4" />
              {/* Event markers */}
              {[
                { x: 60,  label: 'Order placed',  sub: '± 12-20m' },
                { x: 260, label: 'Driver assigned', sub: '± 10-15m' },
                { x: 460, label: 'Picked up',     sub: '± 5-10m' },
                { x: 660, label: 'Within 2km',    sub: '± 2-3m' },
                { x: 740, label: 'Arriving',      sub: '' },
              ].map((e, i) => (
                <g key={i}>
                  <circle cx={e.x} cy={i === 4 ? 158 : i === 3 ? 125 : 100} r="5" fill="#0BB5AA" stroke="#fff" strokeWidth="2" />
                  <text x={e.x} y="15" fontSize="11" fill="#201547" fontWeight="600" textAnchor={i === 0 ? 'start' : i === 4 ? 'end' : 'middle'}>{e.label}</text>
                  {e.sub && <text x={e.x} y="30" fontSize="10" fill="#5A5770" textAnchor={i === 0 ? 'start' : i === 4 ? 'end' : 'middle'}>{e.sub}</text>}
                </g>
              ))}
            </svg>

            <div style={{ marginTop: 16, display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: 12 }}>
              <span style={{ background: 'rgba(248,100,16,.1)', border: '1px solid rgba(248,100,16,.3)', color: '#9A3412', padding: '4px 10px', borderRadius: 99 }}>
                Signal loss → band widens visibly (not hidden)
              </span>
              <span style={{ background: 'rgba(11,181,170,.1)', border: '1px solid rgba(11,181,170,.3)', color: '#088C83', padding: '4px 10px', borderRadius: 99 }}>
                If band cannot be computed → &quot;estimating…&quot; (never fake)
              </span>
            </div>
          </div>
        </section>

        {/* ── Canonical taxonomy ── */}
        <section style={{ marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Canonical State Machine</p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>Strict finite set. Any 3PL event must map — or be rejected.</p>

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, minWidth: 580 }}>
                <thead>
                  <tr style={{ background: 'var(--navy)' }}>
                    {['Canonical State', 'Meaning', 'Notify?'].map(h => (
                      <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: '.06em', color: 'rgba(255,255,255,.75)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {states.map((s, i) => {
                    const isException = s.s.startsWith('exception')
                    return (
                      <tr key={s.s} style={{ borderBottom: i < states.length - 1 ? '1px solid var(--border)' : 'none', background: i % 2 === 0 ? 'transparent' : 'var(--bg)' }}>
                        <td style={{ padding: '8px 14px' }}>
                          <code style={{ background: isException ? '#FEE2E2' : 'var(--teal-light)', color: isException ? '#991B1B' : 'var(--teal-accessible)', fontSize: 11.5, padding: '2px 8px', borderRadius: 6, fontWeight: 600 }}>{s.s}</code>
                        </td>
                        <td style={{ padding: '8px 14px', color: 'var(--text-muted)' }}>{s.user}</td>
                        <td style={{ padding: '8px 14px', fontWeight: 600, color: s.notify === '—' ? 'var(--text-subtle)' : 'var(--teal-accessible)' }}>{s.notify}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── Sequence + Exceptions + SLOs (grid) ── */}
        <section style={{ marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Sequence — Happy Path</p>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: 24, overflowX: 'auto' }}>
            <MermaidDiagram chart={sequenceDiagram} />
          </div>
        </section>

        {/* Exceptions + SLOs side by side */}
        <section style={{ marginBottom: 56, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }} className="lt-grid">

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: 24 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 4 }}>Exception Paths</p>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>Craftsmanship lives here.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {exceptions.map(e => (
                <div key={e.trigger} style={{ borderLeft: '3px solid var(--red)', paddingLeft: 12 }}>
                  <p style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--navy)', marginBottom: 2 }}>{e.trigger}</p>
                  <p style={{ fontSize: 11.5, color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
                    <strong style={{ color: 'var(--text)' }}>UX:</strong> {e.ux} · <strong style={{ color: 'var(--text)' }}>Action:</strong> {e.action}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: 24 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 4 }}>Observability · SLOs</p>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>If not measured, it rots.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {slos.map(s => (
                <div key={s.sli} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: 'var(--bg)', borderRadius: 6 }}>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.sli}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--teal-accessible)', fontFamily: 'var(--font-mono)' }}>{s.target}</span>
                </div>
              ))}
            </div>
            <div style={{ background: '#FEE2E2', border: '1px solid #FCA5A5', borderLeft: '3px solid var(--red)', borderRadius: 6, padding: '10px 12px', marginTop: 12, fontSize: 11.5, color: '#991B1B', lineHeight: 1.5 }}>
              <strong>Kill: </strong> 90-day post-GA, if complaint volume not ↓ ≥ 40% → re-examine root cause (may be 3PL SLA, not tech).
            </div>
          </div>
        </section>

        {/* ── Layer 2 preview ── */}
        <section style={{ marginBottom: 40 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Layer 2 — FeedFast+ Perks (scoped, not built yet)</p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 16 }}>Additive, never paywall over a broken baseline.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
            {[
              ['Predictive arrival', 'Subscriber-granular bands'],
              ['Auto credit on delay', 'No asking. Just credited.'],
              ['Smart-home / wearable', 'Apple Watch, Google Home, Alexa'],
              ['Saved handoff prefs', '"Leave at door" persisted'],
            ].map(([k, v]) => (
              <div key={k} style={{ background: 'var(--bg-card)', border: '1px dashed var(--border)', borderRadius: 8, padding: '10px 14px' }}>
                <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--navy)', marginBottom: 2 }}>{k}</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', margin: 0 }}>{v}</p>
              </div>
            ))}
          </div>
        </section>

        <Comments page="live-tracking" />
      </div>

      <style>{`
        @media (max-width: 768px) {
          .lt-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
