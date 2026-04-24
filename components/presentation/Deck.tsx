'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import { slides, type Slide } from './slides-data'

export default function Deck() {
  const [current, setCurrent] = useState(0)
  const [dir, setDir] = useState<'next' | 'prev'>('next')
  const [animating, setAnimating] = useState(false)
  const total = slides.length
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const go = useCallback((to: number, direction: 'next' | 'prev') => {
    if (animating || to === current) return
    setDir(direction)
    setAnimating(true)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      setCurrent(to)
      setAnimating(false)
    }, 50) // small delay so exit plays first
  }, [animating, current])

  const prev = useCallback(() => go(Math.max(0, current - 1), 'prev'), [go, current])
  const next = useCallback(() => go(Math.min(total - 1, current + 1), 'next'), [go, current, total])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next()
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev])

  useEffect(() => {
    function onHash() {
      const m = location.hash.match(/slide-(\d+)/)
      if (m) {
        const idx = parseInt(m[1]) - 1
        if (idx >= 0 && idx < total) setCurrent(idx)
      }
    }
    onHash()
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [total])

  useEffect(() => {
    history.replaceState(null, '', `#slide-${current + 1}`)
  }, [current])

  const slide = slides[current]

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative', background: 'var(--navy)' }}>

      {/* Progress bar — top edge */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, zIndex: 10, background: 'rgba(255,255,255,.1)' }}>
        <div style={{
          height: '100%',
          background: 'linear-gradient(90deg, var(--teal), #5ee7df)',
          width: `${((current + 1) / total) * 100}%`,
          transition: 'width .5s cubic-bezier(.4,0,.2,1)',
          borderRadius: '0 2px 2px 0',
          boxShadow: '0 0 12px rgba(11,181,170,.6)',
        }} />
      </div>

      {/* Slide area */}
      <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
        <SlideFrame slide={slide} animating={animating} dir={dir} key={current} />
      </div>

      {/* Bottom bar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 32px', height: 56,
        background: 'rgba(0,0,0,.35)',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid rgba(255,255,255,.08)',
        flexShrink: 0,
      }}>
        {/* Prev */}
        <button onClick={prev} disabled={current === 0} style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.12)',
          borderRadius: 8, padding: '6px 16px', fontSize: 12, fontWeight: 600,
          cursor: current === 0 ? 'not-allowed' : 'pointer',
          opacity: current === 0 ? .3 : 1,
          color: '#fff', transition: 'all .2s',
        }}>
          <ChevronLeft size={14} /> Prev
        </button>

        {/* Dot nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i, i > current ? 'next' : 'prev')}
              title={`Slide ${i + 1}`}
              style={{
                width: i === current ? 24 : 6, height: 6,
                borderRadius: 99,
                background: i === current ? 'var(--teal)' : 'rgba(255,255,255,.25)',
                border: 'none', cursor: 'pointer',
                transition: 'all .3s cubic-bezier(.4,0,.2,1)',
                padding: 0,
                boxShadow: i === current ? '0 0 8px rgba(11,181,170,.7)' : 'none',
              }}
            />
          ))}
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,.45)', marginLeft: 8, fontWeight: 600 }}>
            {current + 1} / {total}
          </span>
        </div>

        {/* Next */}
        <button onClick={next} disabled={current === total - 1} style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: current === total - 1 ? 'rgba(255,255,255,.07)' : 'var(--teal)',
          border: current === total - 1 ? '1px solid rgba(255,255,255,.12)' : 'none',
          borderRadius: 8, padding: '6px 16px', fontSize: 12, fontWeight: 600,
          cursor: current === total - 1 ? 'not-allowed' : 'pointer',
          opacity: current === total - 1 ? .3 : 1,
          color: '#fff', transition: 'all .2s',
        }}>
          Next <ChevronRight size={14} />
        </button>
      </div>

      <style>{`
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(60px) scale(.97); }
          to   { opacity: 1; transform: translateX(0)   scale(1); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-60px) scale(.97); }
          to   { opacity: 1; transform: translateX(0)    scale(1); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(.98); }
          to   { opacity: 1; transform: scale(1); }
        }
        .slide-enter-next { animation: slideInRight .38s cubic-bezier(.4,0,.2,1) both; }
        .slide-enter-prev { animation: slideInLeft  .38s cubic-bezier(.4,0,.2,1) both; }
        .nav-btn-hover:hover { background: rgba(255,255,255,.15) !important; }
      `}</style>
    </div>
  )
}

function SlideFrame({ slide, animating, dir }: { slide: Slide; animating: boolean; dir: 'next' | 'prev' }) {
  const cls = !animating ? (dir === 'next' ? 'slide-enter-next' : 'slide-enter-prev') : ''

  return (
    <div className={cls} style={{
      position: 'absolute', inset: 0,
      display: 'flex', flexDirection: 'column',
      padding: 'clamp(24px, 4vw, 56px) clamp(24px, 6vw, 80px)',
      overflow: 'auto',
    }}>
      {/* Subtle radial glow behind content */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(11,181,170,.09) 0%, transparent 65%)',
      }} />

      {/* Top meta row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'clamp(20px, 3vw, 36px)', position: 'relative', zIndex: 1 }}>
        <span style={{
          fontSize: 10, fontWeight: 700, color: 'var(--teal)',
          letterSpacing: '.12em', textTransform: 'uppercase',
          background: 'rgba(11,181,170,.12)', border: '1px solid rgba(11,181,170,.25)',
          padding: '4px 12px', borderRadius: 99,
        }}>
          {slide.type}
        </span>
        {slide.crossRef && (
          <a href={slide.crossRef.href} style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            fontSize: 11, color: 'rgba(255,255,255,.55)', fontWeight: 600,
            textDecoration: 'none', letterSpacing: '.03em',
            border: '1px solid rgba(255,255,255,.12)',
            padding: '4px 12px', borderRadius: 99,
            transition: 'all .2s',
          }}>
            {slide.crossRef.label} <ExternalLink size={10} />
          </a>
        )}
      </div>

      {/* Headline */}
      <h2 style={{
        fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)',
        fontWeight: 700,
        color: '#fff',
        lineHeight: 1.15,
        letterSpacing: '-.02em',
        marginBottom: 'clamp(16px, 2.5vw, 32px)',
        position: 'relative', zIndex: 1,
        maxWidth: '85%',
      }}>
        {slide.headline}
      </h2>

      {/* Body */}
      <div style={{ flex: 1, position: 'relative', zIndex: 1 }}>
        {slide.body}
      </div>

      {/* Assumption callouts */}
      {slide.assumptions?.map((a, i) => (
        <div key={i} style={{
          marginTop: 16,
          background: 'rgba(245,158,11,.08)',
          border: '1px solid rgba(245,158,11,.3)',
          borderLeft: '3px solid #F59E0B',
          borderRadius: 8, padding: '10px 14px',
          fontSize: 12, color: 'rgba(255,220,100,.85)',
          position: 'relative', zIndex: 1,
        }}>
          <strong style={{ color: '#FCD34D' }}>Assumption:</strong> {a}
        </div>
      ))}
    </div>
  )
}
