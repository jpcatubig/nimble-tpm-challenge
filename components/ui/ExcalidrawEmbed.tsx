'use client'

import { useEffect, useRef, useState } from 'react'

export default function ExcalidrawEmbed() {
  const [loaded, setLoaded] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setLoaded(true)
  }, [])

  if (!loaded) {
    return (
      <div style={{ height: 480, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Loading diagram…</p>
      </div>
    )
  }

  return (
    <div ref={containerRef} style={{ height: 520, borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border)' }}>
      <iframe
        src="https://excalidraw.com/#json=live-tracking-architecture,xxxplaceholder"
        style={{ width: '100%', height: '100%', border: 'none' }}
        title="Live Tracking Architecture (Excalidraw)"
        allow="clipboard-read; clipboard-write"
      />
    </div>
  )
}
