'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

interface Props {
  chart: string
  className?: string
  fullscreenable?: boolean
}

let mermaidLoaded = false

function FullscreenModal({ svg, onClose }: { svg: string; onClose: () => void }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return createPortal(
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(0,0,0,0.82)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          position: 'relative',
          width: '95vw', height: '92vh',
          background: '#fff', borderRadius: 12,
          overflow: 'auto', padding: 32,
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'sticky', top: 0, float: 'right',
            background: '#1C1628', color: '#fff',
            border: 'none', borderRadius: 8,
            padding: '6px 14px', fontSize: 13, fontWeight: 600,
            cursor: 'pointer', zIndex: 1,
          }}
        >
          ✕ Close
        </button>
        <div
          dangerouslySetInnerHTML={{ __html: svg }}
          style={{ minWidth: 'max-content' }}
        />
      </div>
    </div>,
    document.body,
  )
}

export default function MermaidDiagram({ chart, className, fullscreenable }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [svgContent, setSvgContent] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    async function render() {
      const mermaid = (await import('mermaid')).default
      if (!mermaidLoaded) {
        mermaid.initialize({
          startOnLoad: false,
          theme: 'base',
          themeVariables: {
            primaryColor: '#E6F7F6',
            primaryBorderColor: '#0BB5AA',
            primaryTextColor: '#1C1628',
            lineColor: '#9896A8',
            fontSize: '13px',
          },
        })
        mermaidLoaded = true
      }
      if (!ref.current) return
      const id = `mermaid-${Math.random().toString(36).slice(2)}`
      try {
        const { svg } = await mermaid.render(id, chart)
        if (ref.current) ref.current.innerHTML = svg
        setSvgContent(svg)
      } catch {
        if (ref.current) ref.current.textContent = 'Diagram failed to render.'
      }
    }
    render()
  }, [chart])

  return (
    <div style={{ position: 'relative' }}>
      <div ref={ref} className={className} style={{ overflowX: 'auto', maxWidth: '100%' }} />
      {fullscreenable && svgContent && (
        <button
          onClick={() => setOpen(true)}
          title="View full screen"
          style={{
            position: 'absolute', top: 8, right: 8,
            background: 'rgba(28,22,40,0.75)', color: '#fff',
            border: 'none', borderRadius: 8,
            padding: '5px 12px', fontSize: 12, fontWeight: 600,
            cursor: 'pointer', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', gap: 6,
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>
          </svg>
          Expand
        </button>
      )}
      {open && svgContent && <FullscreenModal svg={svgContent} onClose={() => setOpen(false)} />}
    </div>
  )
}
