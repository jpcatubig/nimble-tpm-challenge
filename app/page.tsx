'use client'

import Link from 'next/link'
import Comments from '@/components/ui/Comments'
import { useEffect, useRef } from 'react'

const deliverables = [
  { href: '/presentation',    emoji: '📊', bg: '#EEF2FF', label: 'Executive Presentation',      desc: '9-slide interactive deck with pyramid structure, answer-first, keyboard nav, deep-link anchors.',       arr: 'View deck' },
  { href: '/research',        emoji: '🔍', bg: '#E6F7F6', label: 'Research Methodology',         desc: 'Continuous-discovery plan with assumption validation, JTBD interviews, OST evidence map.',              arr: 'Read' },
  { href: '/plan#backlog',    emoji: '📋', bg: '#FFF7ED', label: 'Backlog',                       desc: 'Two epics story-deep: Chef\'s Pick (FF-CP) + Layer 1 Tracking (FF-LT). Full Gherkin ACs, LNO, 4-risk flags.', arr: 'Open Kanban' },
  { href: '/plan#roadmap',    emoji: '🗺️', bg: '#FEF2F2', label: 'Roadmap',                      desc: '3-swimlane, 12-month Gantt. Team structure, T-shirt estimation, kill criteria at every gate.',          arr: 'View Gantt' },
  { href: '/plan#estimation', emoji: '📐', bg: '#F0FDF4', label: 'Implementation Estimation',    desc: 'T-shirt sizing across 3 squads: ~55 total squad-weeks distributed over 12 months.',                    arr: 'View estimates' },
  { href: '/live-tracking',   emoji: '📍', bg: '#FFF8EC', label: 'Live Order Tracking',          desc: 'Layer 1 architecture, canonical taxonomy, ETA confidence bands, sequence diagram, exception paths.',    arr: 'Read approach' },
  { href: '/risks',           emoji: '⚠️', bg: '#FDF2F8', label: 'Risk Assessment',              desc: '13-item register. Pre-mortem + Cagan 4-risks. Likelihood × Impact matrix. Kill criteria linked.',       arr: 'View register' },
  { href: '/pdpa',            emoji: '🔐', bg: '#FFFBEB', label: 'PDPA / ERD',                   desc: 'Consent model, tiered personalization, Mermaid ERD, DSR endpoints + Postman collection.',              arr: 'View PDPA' },
  { href: '/about',           emoji: '👤', bg: '#F5F3FF', label: 'About JCats',                  desc: 'Candidate background, stack rationale, assumptions registry, time budget.',                             arr: 'Read' },
]

const frameworks = [
  ['Executive Presentation', 'Pyramid principle',     'Answer-first, anti-goals, pre-mortem'],
  ['Research Methodology',   'Continuous Discovery',  'Weekly touchpoints, OST, JTBD interviews'],
  ['Backlog',                'Outcome teams + 4-risk', 'LNO classification, Gherkin ACs, spikes'],
  ['Roadmap',                'Strategy deployment',   'Vision → intent → initiative → option'],
  ['Risk Assessment',        '4-risks × Pre-mortem',  'Likelihood × Impact × kill gate'],
  ['Live Tracking + PDPA',  'Viability risk zone',    'PDPA-as-design-input, data minimisation'],
]

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = 0.5
    }
  }, [])

  return (
    <div className="page-shell">

      {/* ── Full-bleed Hero ── */}
      <section className="hero-section">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="hero-tag">Nimble · Senior Technical PM Challenge</div>
          <h1>
            FeedFast+ <span>with Chef&apos;s Pick</span>
          </h1>
          <p className="hero-sub">
            Reversing order-frequency decline in solo urban professionals — subscription base,
            AI decision removal, and a live-tracking fix that earns back trust.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link href="/presentation" style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: 'var(--teal)', color: '#fff',
              fontWeight: 700, fontSize: 14, padding: '11px 24px',
              borderRadius: 8, textDecoration: 'none',
            }}>
              View Presentation →
            </Link>
            <a href="https://app.shortcut.com/nimble-4" target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: 'rgba(255,255,255,.1)', color: '#fff',
              border: '1px solid rgba(255,255,255,.15)',
              fontWeight: 600, fontSize: 14, padding: '11px 24px',
              borderRadius: 8, textDecoration: 'none',
            }}>
              Explore Backlog
            </a>
          </div>
        </div>
      </section>

      {/* ── The Bet card (full-bleed navy, seamlessly extends hero) ── */}
      <div style={{ background: 'var(--navy)', paddingBottom: 56 }}>
        <div className="content-section" style={{ paddingTop: 8 }}>
          <div style={{
            background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.1)',
            borderRadius: 14, padding: 'clamp(24px, 4vw, 36px)',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', right: -40, top: -40, width: 220, height: 220,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(11,181,170,.25), transparent 70%)',
              pointerEvents: 'none',
            }} />

            <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--teal)', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 12 }}>
              The Bet — One Sentence
            </p>
            <h2 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.8rem)', fontWeight: 700, lineHeight: 1.25, marginBottom: 12, maxWidth: 800, color: '#fff' }}>
              FeedFast reverses order-frequency decline by building a subscription product that anchors habit for solo urban professionals — with an AI Chef&apos;s Pick tier that removes the &quot;what to eat tonight&quot; decision.
            </h2>
            <p style={{ color: 'rgba(255,255,255,.65)', maxWidth: 640, lineHeight: 1.7, marginBottom: 24 }}>
              Winning the one place incumbents systematically under-invest: the daily decision loop for the solo repeat user.
            </p>

            {/* Pillars */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 32 }}>
              {[
                ['Pillar 1', 'Decline is concentrated in 6+ month repeat cohorts drifting away. Frequency decay, not acquisition failure.'],
                ['Pillar 2', 'Incumbents (Grab, Foodpanda, ShopeeFood) optimise for acquisition + group orders. The solo daily decision loop is unaddressed.'],
                ['Pillar 3', 'Subscription + Chef\'s Pick counters all four unmet needs: decision fatigue, no routine anchor, variety-within-constraints, value erosion at frequency.'],
              ].map(([num, text]) => (
                <div key={num} style={{ background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.12)', borderRadius: 8, padding: '12px 16px', flex: '1 1 200px' }}>
                  <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--teal)', marginBottom: 4 }}>{num}</p>
                  <p style={{ fontSize: 13, color: 'rgba(255,255,255,.7)', margin: 0, lineHeight: 1.6 }}>{text}</p>
                </div>
              ))}
            </div>

            {/* Video */}
            <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(255,255,255,.15)', boxShadow: '0 25px 50px -12px rgba(0,0,0,.5)', background: '#000' }}>
              <video
                ref={videoRef}
                src="/FeedFast.mp4"
                autoPlay
                loop
                playsInline
                controls
                width="100%"
                style={{ display: 'block', aspectRatio: '16/9', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Light content area ── */}
      <div style={{ background: 'var(--bg)', paddingTop: 64, paddingBottom: 80 }}>
        <div className="content-section">

          {/* Deliverables */}
          <div style={{ marginBottom: 56 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 4 }}>All Deliverables</p>
            <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 24 }}>Nine challenge deliverables all in one place</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
              {deliverables.map(d => (
                <Link key={d.href} href={d.href} className="d-card-link">
                  <div className="d-card-box">
                    <div style={{ width: 38, height: 38, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, background: d.bg, marginBottom: 10 }}>
                      {d.emoji}
                    </div>
                    <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{d.label}</h3>
                    <p style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.5, flex: 1, margin: 0 }}>{d.desc}</p>
                    <p style={{ marginTop: 12, fontSize: 13, color: 'var(--teal-accessible)', fontWeight: 600, margin: '12px 0 0' }}>{d.arr} →</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* PM Framework table */}
          <div style={{ marginBottom: 48 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 4 }}>PM Framework Stack</p>
            <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 24 }}>Every deliverable is anchored to a named framework lens. No feature-first shortcuts.</p>
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
                    {['Deliverable', 'Primary Lens', 'Method'].map(h => (
                      <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--text-muted)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {frameworks.map(([d, l, m], i) => (
                    <tr key={d} style={{ borderBottom: i < frameworks.length - 1 ? '1px solid var(--border)' : 'none' }}>
                      <td style={{ padding: '10px 16px', fontWeight: 600 }}>{d}</td>
                      <td style={{ padding: '10px 16px', color: 'var(--teal-accessible)', fontWeight: 500 }}>{l}</td>
                      <td style={{ padding: '10px 16px', color: 'var(--text-muted)' }}>{m}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Working principle */}
          <div style={{ background: 'rgba(11,181,170,.06)', border: '1px solid rgba(11,181,170,.25)', borderLeft: '3px solid var(--teal)', borderRadius: 10, padding: '16px 20px', marginBottom: 64 }}>
            <strong style={{ color: 'var(--teal-accessible)' }}>Working principle — </strong>
            No fabricated metrics. No unsupported claims. Every &quot;we believe&quot; is paired with a named assumption (A1–A8), a validation method, and an explicit kill criterion. Find the assumption registry on the{' '}
            <Link href="/about" style={{ color: 'var(--teal-accessible)' }}>About</Link> page and the validation plan on the{' '}
            <Link href="/research" style={{ color: 'var(--teal-accessible)' }}>Research</Link> page.
          </div>

          <Comments page="home" />
        </div>
      </div>
    </div>
  )
}
