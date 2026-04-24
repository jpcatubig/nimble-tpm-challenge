import Comments from '@/components/ui/Comments'
import Image from 'next/image'
import { ExternalLink } from 'lucide-react'

const stack = [
  ['Diagrams', 'Mermaid (ERD, sequence), client-rendered'],
  ['Gantt', 'Custom React component (SVG bars, clickable → story detail)'],
  ['Whiteboard', '@excalidraw/excalidraw (live tracking architecture)'],
  ['Content', 'Markdown files in /content, rendered via react-markdown'],
  ['Backlog', 'Shortcut (app.shortcut.com/nimble-4)'],
]

const timeActual = [
  ['Product concept lock + exec pitch skeleton', 'Tue 04-21', '3–4 hr'],
  ['Research methodology + backlog stories + ACs', 'Wed 04-22', '3 hr'],
  ['Live tracking approach + Excalidraw + PDPA ERD', 'Thu 04-23', '3 hr'],
  ['Site scaffold + ingest content', 'Fri 04-24', '3 hr'],
  ['Deck components + Postman collection', 'Sat 04-25', '3 hr'],
  ['Polish + deploy + submit', 'Mon 04-27', '2–3 hr'],
]

export default function AboutPage() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <div className="page-header-inner">
          <div className="page-label">About</div>
          <h1>About this Submission</h1>
          <p className="page-desc">John Paul Catubig · Senior TPM · Challenge tooling, time budget, and candidate note.</p>
        </div>
      </div>

      <div className="page-content-narrow">

        {/* Candidate card */}
        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14,
          padding: '28px 28px', marginBottom: 32,
          display: 'flex', alignItems: 'center', gap: 28, flexWrap: 'wrap',
        }}>
          <Image
            src="/assets/jcats_logo1.png"
            alt="JCats logo"
            width={96}
            height={96}
            style={{ borderRadius: 12, flexShrink: 0, objectFit: 'contain' }}
          />
          <div style={{ flex: 1, minWidth: 220 }}>
            <p style={{ fontSize: 20, fontWeight: 800, color: 'var(--navy)', marginBottom: 4 }}>John Paul Catubig</p>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--teal-accessible)', marginBottom: 12 }}>Senior Technical Product Manager</p>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.75, color: 'var(--text)' }}>
              This hub <strong>is</strong> the submission — not a deck attachment or PDF.<br />
              Nothing fabricated. Every metric is directional or named as an assumption with a kill criterion.
            </p>
          </div>
        </div>

        {/* Stack */}
        <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--navy)', marginBottom: 16 }}>Challenge tooling</h2>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', marginBottom: 40 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <tbody>
              {stack.map(([k, v], i) => (
                <tr key={k} style={{ borderBottom: i < stack.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <td style={{ padding: '12px 20px', fontWeight: 600, color: 'var(--navy)', width: '36%' }}>{k}</td>
                  <td style={{ padding: '12px 20px', color: 'var(--text-muted)' }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Time budget */}
        <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--navy)', marginBottom: 16 }}>Time budget — planned vs. actual</h2>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', marginBottom: 40 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: 'var(--navy)' }}>
                <th style={{ padding: '10px 20px', color: '#fff', textAlign: 'left', fontWeight: 600 }}>Phase</th>
                <th style={{ padding: '10px 20px', color: '#fff', textAlign: 'left', fontWeight: 600 }}>Day</th>
                <th style={{ padding: '10px 20px', color: '#fff', textAlign: 'left', fontWeight: 600 }}>Hours</th>
              </tr>
            </thead>
            <tbody>
              {timeActual.map(([phase, day, hours], i) => (
                <tr key={phase} style={{ borderBottom: i < timeActual.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <td style={{ padding: '12px 20px', color: 'var(--text)' }}>{phase}</td>
                  <td style={{ padding: '12px 20px', color: 'var(--text-muted)' }}>{day}</td>
                  <td style={{ padding: '12px 20px', fontWeight: 600, color: 'var(--navy)' }}>{hours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 56 }}>
          <a href="https://app.shortcut.com/nimble-4" target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'var(--navy)', color: '#fff', fontWeight: 600, fontSize: 13, padding: '10px 20px', borderRadius: 8, textDecoration: 'none' }}>
            Shortcut Workspace <ExternalLink size={12} />
          </a>
          <a href="https://nimblehq.co/compass/" target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text)', fontWeight: 600, fontSize: 13, padding: '10px 20px', borderRadius: 8, textDecoration: 'none' }}>
            Nimble Compass <ExternalLink size={12} />
          </a>
        </div>

        <Comments page="about" />
      </div>
    </div>
  )
}
