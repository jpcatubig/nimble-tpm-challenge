'use client'

import { useRef } from 'react'

export default function ExcalidrawEmbed() {
  const containerRef = useRef<HTMLDivElement>(null)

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
