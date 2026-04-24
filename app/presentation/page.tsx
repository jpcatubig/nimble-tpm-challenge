'use client'

import Deck from '@/components/presentation/Deck'

export default function PresentationPage() {
  return (
    <div style={{ paddingTop: 'var(--nav-h)', height: '100dvh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Deck />
    </div>
  )
}
