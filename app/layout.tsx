import type { Metadata } from 'next'
import './globals.css'
import Nav from '@/components/layout/Nav'

export const metadata: Metadata = {
  title: 'FeedFast+ — Nimble TPM Challenge | JCats',
  icons: { icon: '/assets/svg 2/vertical.svg' },
  description:
    'Senior Technical Product Manager challenge submission by JCats. FeedFast+ with Chef’s Pick â reversing order-frequency decline through subscription + AI decision removal.',
  openGraph: {
    title: 'FeedFast+ — Nimble TPM Challenge',
    description: 'No decisions. Just meals.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Nav />
        <main style={{ flex: 1 }}>{children}</main>
        <footer style={{
          background: 'var(--navy)',
          color: 'rgba(255,255,255,.5)',
          fontSize: 12,
          padding: '20px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 8,
        }}>
          <span>JCats · Nimble Senior TPM Challenge · 2026</span>
        </footer>
      </body>
    </html>
  )
}
