'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const links = [
  { href: '/',              label: 'Home' },
  { href: '/presentation',  label: 'Deck' },
  { href: '/research',      label: 'Research' },
  { href: '/plan',          label: 'Plan' },
  { href: '/live-tracking', label: 'Live Tracking' },
  { href: '/pdpa',          label: 'PDPA' },
  { href: '/risks',         label: 'Risks' },
  { href: '/about',         label: 'About' },
]

export default function Nav() {
  const pathname = usePathname()

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999,
        height: 'var(--nav-h)',
        background: 'var(--navy)',
        display: 'flex', alignItems: 'center',
        padding: '0 24px',
        gap: '16px',
      }}
    >
      {/* Logo */}
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
        <Image
          src="/assets/nimble-logo.svg"
          alt="Nimble"
          width={88}
          height={28}
          style={{ filter: 'brightness(0) invert(1)' }}
          priority
        />
        <span style={{
          fontSize: 11, fontWeight: 700, color: 'var(--teal)',
          letterSpacing: '.06em', textTransform: 'uppercase',
          borderLeft: '1px solid rgba(255,255,255,.2)',
          paddingLeft: 12,
        }}>TPM Challenge</span>
      </Link>

      {/* Links */}
      <div style={{ display: 'flex', gap: 2, marginLeft: 24, flex: 1, flexWrap: 'wrap' }}>
        {links.map(l => {
          const active = l.href === '/'
            ? pathname === '/'
            : pathname.startsWith(l.href)
          return (
            <Link
              key={l.href}
              href={l.href}
              style={{
                color: active ? '#fff' : 'rgba(255,255,255,.65)',
                fontSize: 13,
                fontWeight: 600,
                padding: '6px 12px',
                borderRadius: 6,
                background: active ? 'rgba(255,255,255,.12)' : 'transparent',
                transition: 'all .15s',
                textDecoration: 'none',
              }}
            >
              {l.label}
            </Link>
          )
        })}
      </div>

      {/* Branding Logo */}
      <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center' }}>
        <Image
          src="/assets/jcats_logo1.png"
          alt="JCats Logo"
          width={60}
          height={30}
          style={{ objectFit: 'contain' }}
        />
      </div>
    </nav>
  )
}
