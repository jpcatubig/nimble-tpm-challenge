import Comments from '@/components/ui/Comments'
import MermaidDiagram from '@/components/ui/MermaidDiagram'
import { ExternalLink } from 'lucide-react'

// ── Data ──────────────────────────────────────────────────────────────────────

const consentTiers = [
  { tier: 'T0', name: 'No consent', desc: 'Core service only. Order, pay, track your own order.', bg: '#F3F4F6', border: '#D1D5DB', text: '#374151' },
  { tier: 'T1', name: 'Survey only', desc: 'Chef\'s Pick uses voluntarily declared fields only.', bg: '#E6F7F6', border: '#99E6E2', text: '#088C83' },
  { tier: 'T2', name: '+ Order history', desc: 'Inferred fields from order patterns.', bg: '#F4F0FF', border: '#DDD6FE', text: '#5739C0' },
  { tier: 'T3', name: '+ Ratings', desc: 'Derived-signal layer from feedback + skip/swap.', bg: '#FFF4ED', border: '#FDCBA8', text: '#9A3412' },
]

const consentPurposes = [
  { purpose: 'T&C updates', default: 'Explicit each version', category: 'Legal' },
  { purpose: 'Account (transactional)', default: 'Granted (service-essential)', category: 'Legal' },
  { purpose: 'Marketing — email', default: 'Withdrawn', category: 'Marketing' },
  { purpose: 'Marketing — push', default: 'Withdrawn', category: 'Marketing' },
  { purpose: 'Marketing — SMS', default: 'Withdrawn', category: 'Marketing' },
  { purpose: "Chef's Pick · survey", default: 'At activation', category: 'Personalization' },
  { purpose: "Chef's Pick · + order history", default: 'Opt-in tier', category: 'Personalization' },
  { purpose: "Chef's Pick · + ratings", default: 'Opt-in tier', category: 'Personalization' },
  { purpose: 'Location — address autofill', default: 'Withdrawn', category: 'Location' },
  { purpose: 'Location — Layer 2 tracking', default: 'Withdrawn', category: 'Location' },
  { purpose: 'Analytics cookies', default: 'Banner choice', category: 'Tracking' },
  { purpose: 'Advertising cookies', default: 'Banner choice', category: 'Tracking' },
]

const endpoints = [
  { method: 'POST', path: '/v1/dsr/access', desc: 'Request human + machine readable archive', sla: '≤ 30d typ. 1-3d' },
  { method: 'GET', path: '/v1/dsr/access/{id}/status', desc: 'Status + download link when ready', sla: 'realtime' },
  { method: 'POST', path: '/v1/dsr/export', desc: 'Portable machine-readable archive (JSON)', sla: '≤ 30d' },
  { method: 'POST', path: '/v1/dsr/delete', desc: 'Deletion with secondary confirmation', sla: '≤ 30d typ. 24-48h' },
  { method: 'POST', path: '/v1/dsr/rectify', desc: 'Correct inaccuracy; auto-fulfill where user-editable', sla: 'realtime / escalated' },
  { method: 'POST', path: '/v1/dsr/consent/withdraw', desc: 'Withdraw a specific consent purpose', sla: 'immediate; purge ≤ 24h' },
  { method: 'GET', path: '/v1/dsr/consent', desc: 'Inspect current consent matrix', sla: 'realtime' },
]

const retention = [
  { cls: 'Customer account', period: 'Lifetime + 30d', trigger: 'Delete + grace', tone: 'default' },
  { cls: 'Order billing', period: '7 years', trigger: 'Statutory', tone: 'default' },
  { cls: 'Order state events', period: '90d live', trigger: 'Rolling archive', tone: 'default' },
  { cls: 'Telemetry (GPS)', period: '24h post-delivery', trigger: 'Scheduled purge', tone: 'aggressive' },
  { cls: 'Driver legal PII', period: 'Held by 3PL', trigger: 'Per 3PL DPA', tone: 'external' },
  { cls: 'Driver display data', period: 'Per delivery + 30d', trigger: 'Purge job', tone: 'default' },
  { cls: 'Taste profile (survey)', period: 'Lifetime of Chef\'s Pick + 30d', trigger: 'Cancel + grace', tone: 'default' },
  { cls: 'Taste profile (inferred)', period: 'Until consent downgrade', trigger: 'Real-time', tone: 'aggressive' },
  { cls: 'Ratings', period: '2y operational', trigger: 'Rolling anonymize', tone: 'default' },
  { cls: 'Consent events', period: '7 years', trigger: 'Statutory audit', tone: 'legal' },
  { cls: 'DSR requests', period: '3 years', trigger: 'Proof of fulfillment', tone: 'legal' },
  { cls: 'Marketing engagement', period: 'Until withdrawal + 90d', trigger: 'Consent revoke', tone: 'default' },
]

const subProcessors = [
  ['Payment PCI', 'Card processing', 'Tokenized ref + amount'],
  ['Push provider', 'Transactional push', 'User id + push token'],
  ['SMS gateway', 'Transactional SMS', 'Phone + payload'],
  ['Email', 'Transactional + marketing', 'Email + user id'],
  ['Analytics', 'Aggregated ops analytics', 'Anonymized aggregates'],
  ['Maps / geocode', 'Address autofill + routing', 'Address + coords'],
  ['Call-masking (via 3PL)', 'Customer-driver contact', 'Masked session'],
  ['3PL logistics', 'Fleet + dispatch', 'Order + address + min driver fields'],
]

const dataMinPick = {
  collected: ['Cuisine affinity (top 3-5)', 'Dietary restrictions', 'Spice tolerance (1-5)', 'Budget band', 'Preferred time slots', 'Adventurousness (1-5)'],
  notCollected: ['Health conditions', 'Religious affiliation', 'Weight / BMI / calories', 'Household composition'],
  inferred: ['Cuisine drift', 'Time-of-day pattern', 'Price-sensitivity signal', 'Skip / swap / rating patterns'],
}

const erdDiagram = `erDiagram
    USER ||--o{ CONSENT_EVENT : "grants"
    USER ||--o{ ADDRESS : "has"
    USER ||--|| SUBSCRIPTION : "may have"
    USER ||--|| TASTE_PROFILE : "may have"
    USER ||--o{ ORDER : "places"
    USER ||--o{ DSR_REQUEST : "files"

    SUBSCRIPTION ||--|| AUTOPILOT_STATE : "may enable"
    TASTE_PROFILE ||--o{ PROFILE_FIELD : "contains"
    TASTE_PROFILE ||--|| AUTOPILOT_STATE : "feeds"
    AUTOPILOT_STATE ||--o{ WEEKLY_QUEUE : "generates"
    WEEKLY_QUEUE ||--o{ QUEUE_SLOT : "contains"
    QUEUE_SLOT ||--o| ORDER : "realizes as"

    ORDER ||--|| ORDER_STATE : "has"
    ORDER ||--o{ ORDER_STATE_EVENT : "transitions"
    ORDER ||--|| DELIVERY : "fulfilled by"
    ORDER ||--|| MERCHANT : "placed at"

    DELIVERY ||--|| TPL_PARTNER : "fulfilled by"
    DELIVERY ||--|| DRIVER_DISPLAY : "surfaces"
    DELIVERY ||--o{ TELEMETRY_POINT : "tracked with"
    TPL_PARTNER ||--|| TPL_DPA : "signed under"

    MERCHANT ||--|| MERCHANT_AGREEMENT : "signed under"
    DSR_REQUEST ||--|| DSR_OUTCOME : "resolves to"

    USER {
        uuid user_id PK
        string email
        string phone_hash
        string display_name
        enum account_status
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }
    CONSENT_EVENT {
        uuid consent_event_id PK
        uuid subject_id FK
        string purpose
        int version
        enum state
        timestamp ts
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }
    ADDRESS {
        uuid address_id PK
        string geohash_coarse
        string full_address_encrypted
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }
    TASTE_PROFILE {
        uuid profile_id PK
        int schema_version
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }
    PROFILE_FIELD {
        uuid field_id PK
        string field_name
        string field_value
        enum source
        int consent_version
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }
    AUTOPILOT_STATE {
        uuid autopilot_id PK
        enum state
        boolean auto_commit_enabled
        int consent_tier
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }
    ORDER {
        uuid order_id PK
        decimal total
        timestamp placed_at
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }
    DELIVERY {
        uuid delivery_id PK
        string tpl_assignment_ref
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }
    TELEMETRY_POINT {
        uuid point_id PK
        decimal lat
        decimal lng
        timestamp ts
        timestamp created_at
        uuid created_by FK
    }
    DRIVER_DISPLAY {
        uuid display_id PK
        string first_name
        string plate_partial
        string photo_url
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }
    TPL_DPA {
        uuid dpa_id PK
        int version
        string data_minimization_ref
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }
    DSR_REQUEST {
        uuid dsr_id PK
        enum type
        enum status
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }
    DSR_OUTCOME {
        string artifact_ref
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }
    SUBSCRIPTION {
        uuid subscription_id PK
        enum plan
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }
    WEEKLY_QUEUE {
        uuid queue_id PK
        date week_start
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }
    QUEUE_SLOT {
        uuid slot_id PK
        datetime slot_time
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }
    ORDER_STATE {
        enum canonical_state
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }
    ORDER_STATE_EVENT {
        string source
        timestamp created_at
        uuid created_by FK
    }
    TPL_PARTNER {
        string legal_name
        enum integration_shape
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }
    MERCHANT {
        string business_name
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }
    MERCHANT_AGREEMENT {
        int version
        timestamp created_at
        timestamp updated_at
        uuid created_by FK
        uuid updated_by FK
    }`

const methodColor: Record<string, { bg: string; text: string }> = {
  GET: { bg: '#DBEAFE', text: '#1E40AF' },
  POST: { bg: '#D1FAE5', text: '#065F46' },
}

const toneColor: Record<string, { bg: string; text: string }> = {
  default: { bg: '#F4F2F0', text: 'var(--text)' },
  aggressive: { bg: '#FEE2E2', text: '#991B1B' },
  legal: { bg: '#FEF3C7', text: '#92400E' },
  external: { bg: '#F4F0FF', text: '#5739C0' },
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function PdpaPage() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <div className="page-header-inner">
          <div className="page-label">Deliverable · PDPA</div>
          <h1>Consent Model + ERD</h1>
          <p className="page-desc">
            Consent as design input, not bolt-on. Tiered personalization. Mermaid ERD. DSR endpoints + Postman.
          </p>
        </div>
      </div>

      <div className="page-content">

        {/* Postman CTA */}
        <section style={{ marginBottom: 48 }}>
          <div style={{ background: 'var(--navy)', borderRadius: 14, padding: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', right: -40, top: -40, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(11,181,170,.2), transparent 70%)' }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--teal)', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 6 }}>Postman Collection</p>
              <p style={{ fontSize: 15, fontWeight: 600, color: '#fff', marginBottom: 4 }}>DSR + Consent endpoints, executable against sandbox</p>
              <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,.65)', margin: 0 }}>Fork + run. Tests include schema + SLA validation.</p>
            </div>
            <a href="https://www.postman.com/jpcatubig-4067455/nimble/collection/p10gbqk/feedfast-pdpa-consent-dsr?action=share&source=copy-link&creator=54277474" target="_blank" rel="noopener noreferrer"
              style={{ position: 'relative', zIndex: 1, display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--teal)', color: '#fff', fontWeight: 600, fontSize: 14, padding: '11px 22px', borderRadius: 8, textDecoration: 'none' }}>
              Open collection <ExternalLink size={14} />
            </a>
          </div>
        </section>

        {/* ── Framing principle ── */}
        <section style={{ marginBottom: 48 }}>
          <div style={{ background: 'rgba(11,181,170,.06)', border: '1px solid rgba(11,181,170,.25)', borderLeft: '4px solid var(--teal)', borderRadius: 10, padding: '18px 24px' }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--teal-accessible)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Framing Principle</p>
            <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--navy)', marginBottom: 12, lineHeight: 1.5 }}>
              PDPA is a design constraint, not a bolt-on.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
              {[
                ['✕ Consent-as-checkbox', 'Burying "I agree" behind 40-page policy'],
                ['✕ Over-collection', '"Just in case" data. Regret at breach time.'],
                ['✕ Opaque retention', '"As long as necessary" is not a policy'],
              ].map(([k, v]) => (
                <div key={k} style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px' }}>
                  <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--red)', marginBottom: 2 }}>{k}</p>
                  <p style={{ fontSize: 11.5, color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>{v}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Tiered consent ── */}
        <section style={{ marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Tiered Consent — Chef&apos;s Pick</p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>
            One-toggle kills the shallow tier for the deep-tier-averse. Granular = actual user decision.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            {consentTiers.map(t => (
              <div key={t.tier} style={{ background: t.bg, border: `2px solid ${t.border}`, borderRadius: 10, padding: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <span style={{ background: t.text, color: '#fff', fontSize: 11, fontWeight: 800, padding: '2px 8px', borderRadius: 99 }}>{t.tier}</span>
                  <p style={{ fontSize: 13, fontWeight: 700, color: t.text, margin: 0 }}>{t.name}</p>
                </div>
                <p style={{ fontSize: 11.5, color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>{t.desc}</p>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 11.5, color: 'var(--text-subtle)', marginTop: 12, lineHeight: 1.5 }}>
            Downgrade fires purge for newly-unpermitted fields. User sees confirmation when purge completes (FF-CP-E1).
          </p>
        </section>

        {/* ── Consent purposes table ── */}
        <section style={{ marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Consent Purposes</p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>Granular. Revocable. Versioned. Provable (append-only). Plain-language.</p>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ background: 'var(--navy)' }}>
                  {['Purpose', 'Default state', 'Category'].map(h => (
                    <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: '.06em', color: 'rgba(255,255,255,.75)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {consentPurposes.map((p, i) => (
                  <tr key={p.purpose} style={{ borderBottom: i < consentPurposes.length - 1 ? '1px solid var(--border)' : 'none', background: i % 2 === 0 ? 'transparent' : 'var(--bg)' }}>
                    <td style={{ padding: '8px 14px', fontWeight: 500 }}>{p.purpose}</td>
                    <td style={{ padding: '8px 14px', color: 'var(--text-muted)' }}>{p.default}</td>
                    <td style={{ padding: '8px 14px' }}>
                      <span style={{ fontSize: 11, background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text-muted)', padding: '2px 8px', borderRadius: 99 }}>{p.category}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── ERD ── */}
        <section style={{ marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Entity Relationship Diagram</p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>Target entity shape. v1 ships a subset — sequencing on <a href="/plan#roadmap" style={{ color: 'var(--teal-accessible)' }}>roadmap</a>.</p>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: 24, overflowX: 'auto' }}>
            <MermaidDiagram chart={erdDiagram} fullscreenable />
          </div>
          <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8 }}>
            {[
              ['Coarse geohash', 'analytics only; full address encrypted'],
              ['phone_hash', 'lookup only; raw phone in auth layer'],
              ['Driver PII → 3PL', 'min-necessary crosses DPA boundary'],
              ['PROFILE_FIELD tagged', 'source + consent_version = per-field purge'],
            ].map(([k, v]) => (
              <div key={k} style={{ background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 6, padding: '8px 10px', fontSize: 11 }}>
                <strong style={{ color: '#92400E' }}>{k}:</strong> <span style={{ color: '#78350F' }}>{v}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── DSR endpoints ── */}
        <section style={{ marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Data Subject Rights (DSR) Endpoints</p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>Backed by Postman collection above. PDPA SLA: ≤ 30d.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 10 }}>
            {endpoints.map(e => {
              const mc = methodColor[e.method]
              return (
                <div key={e.path} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <span style={{ background: mc.bg, color: mc.text, fontSize: 10, fontWeight: 800, padding: '2px 8px', borderRadius: 4, fontFamily: 'var(--font-mono)' }}>{e.method}</span>
                    <code style={{ fontSize: 12, fontWeight: 600, color: 'var(--navy)', fontFamily: 'var(--font-mono)' }}>{e.path}</code>
                  </div>
                  <p style={{ fontSize: 11.5, color: 'var(--text-muted)', margin: 0, marginBottom: 4, lineHeight: 1.5 }}>{e.desc}</p>
                  <p style={{ fontSize: 10.5, color: 'var(--teal-accessible)', margin: 0, fontFamily: 'var(--font-mono)' }}>SLA: {e.sla}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* ── Retention matrix ── */}
        <section style={{ marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Retention Schedule</p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>Per-class. Per-trigger. Purge receipts logged.</p>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ background: 'var(--navy)' }}>
                  {['Data Class', 'Retention', 'Trigger'].map(h => (
                    <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: '.06em', color: 'rgba(255,255,255,.75)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {retention.map((r, i) => {
                  const tc = toneColor[r.tone]
                  return (
                    <tr key={r.cls} style={{ borderBottom: i < retention.length - 1 ? '1px solid var(--border)' : 'none', background: i % 2 === 0 ? 'transparent' : 'var(--bg)' }}>
                      <td style={{ padding: '8px 14px', fontWeight: 500 }}>{r.cls}</td>
                      <td style={{ padding: '8px 14px' }}>
                        <span style={{ background: tc.bg, color: tc.text, fontSize: 11.5, padding: '2px 8px', borderRadius: 6, fontWeight: 500 }}>{r.period}</span>
                      </td>
                      <td style={{ padding: '8px 14px', color: 'var(--text-muted)', fontSize: 12 }}>{r.trigger}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12, fontSize: 11 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--text-muted)' }}><span style={{ width: 10, height: 10, borderRadius: 3, background: '#FEE2E2' }} />aggressive min.</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--text-muted)' }}><span style={{ width: 10, height: 10, borderRadius: 3, background: '#FEF3C7' }} />statutory</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--text-muted)' }}><span style={{ width: 10, height: 10, borderRadius: 3, background: '#F4F0FF' }} />external processor</span>
          </div>
        </section>

        {/* ── Data min Chef's Pick ── */}
        <section style={{ marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Data Minimization — Chef&apos;s Pick</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
            {[
              { label: 'Collected', color: 'var(--teal-accessible)', bg: 'var(--teal-light)', items: dataMinPick.collected },
              { label: 'Inferred (tier-dependent)', color: '#5739C0', bg: '#F4F0FF', items: dataMinPick.inferred },
              { label: 'NOT collected', color: 'var(--red)', bg: '#FEE2E2', items: dataMinPick.notCollected },
            ].map(c => (
              <div key={c.label} style={{ background: c.bg, border: `1px solid ${c.color}30`, borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 11, fontWeight: 800, color: c.color, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 10 }}>{c.label}</p>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {c.items.map(i => (
                    <li key={i} style={{ fontSize: 12, color: 'var(--text)', lineHeight: 1.5 }}>— {i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ── Sub-processors ── */}
        <section style={{ marginBottom: 40 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Sub-Processors</p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>Each under DPA. New additions trigger privacy review + public changelog.</p>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
              <thead>
                <tr style={{ background: 'var(--bg)' }}>
                  {['Sub-processor', 'Purpose', 'Data shared'].map(h => (
                    <th key={h} style={{ padding: '9px 14px', textAlign: 'left', fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--text-muted)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {subProcessors.map(([a, b, c], i) => (
                  <tr key={a} style={{ borderBottom: i < subProcessors.length - 1 ? '1px solid var(--border)' : 'none' }}>
                    <td style={{ padding: '8px 14px', fontWeight: 600, color: 'var(--navy)' }}>{a}</td>
                    <td style={{ padding: '8px 14px', color: 'var(--text-muted)' }}>{b}</td>
                    <td style={{ padding: '8px 14px', color: 'var(--text-muted)' }}>{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <Comments page="pdpa" />
      </div>
    </div>
  )
}
