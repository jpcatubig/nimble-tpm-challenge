import React from 'react'
import { Clock, Target, Package, User, ShieldCheck, XCircle, Zap, CheckCircle2, Truck, Lock, CalendarDays, Star, Sparkles, MousePointerClick, TrendingUp, MapPin, Radio, Timer, AlertTriangle, Users, Crown, TrendingDown, AlertOctagon, XOctagon, ShieldAlert, GitPullRequest, LayoutDashboard, Rocket, Activity } from 'lucide-react'

export interface Slide {
  id: string
  type: string
  headline: string
  body: React.ReactNode
  assumptions?: string[]
  crossRef?: { href: string; label: string }
}

/* ── Shared style primitives (dark-mode / navy bg) ── */
const C = {
  white: '#fff',
  dim: 'rgba(255,255,255,.65)',
  muted: 'rgba(255,255,255,.38)',
  teal: '#0BB5AA',
  tealDim: 'rgba(11,181,170,.15)',
  tealBorder: 'rgba(11,181,170,.3)',
  navy: '#201547',
  card: 'rgba(255,255,255,.06)',
  cardBorder: 'rgba(255,255,255,.1)',
  red: '#F87171',
  redDim: 'rgba(248,113,113,.1)',
  redBorder: 'rgba(248,113,113,.25)',
  amber: '#FCD34D',
  amberDim: 'rgba(252,211,77,.08)',
  amberBorder: 'rgba(252,211,77,.25)',
  blue: '#93C5FD',
  blueDim: 'rgba(147,197,253,.1)',
  violet: '#C4B5FD',
  violetDim: 'rgba(196,181,253,.1)',
  green: '#6EE7B7',
  greenDim: 'rgba(110,231,183,.1)',
}

const card = (extra?: React.CSSProperties): React.CSSProperties => ({
  background: C.card, border: `1px solid ${C.cardBorder}`, borderRadius: 12,
  padding: '16px 20px', ...extra,
})

const label = (color = C.teal): React.CSSProperties => ({
  fontSize: 10, fontWeight: 700, color, letterSpacing: '.1em',
  textTransform: 'uppercase' as const, marginBottom: 6,
})

const bigNum = (color = C.teal): React.CSSProperties => ({
  fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color, lineHeight: 1,
  letterSpacing: '-.03em',
})

const grid2: React.CSSProperties = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }
const grid3: React.CSSProperties = { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }

function Stat({ num, sub, color = C.teal }: { num: string; sub: string; color?: string }) {
  return (
    <div style={card()}>
      <div style={bigNum(color)}>{num}</div>
      <div style={{ fontSize: 12, color: C.dim, marginTop: 4 }}>{sub}</div>
    </div>
  )
}

function Pill({ children, color = C.teal }: { children: React.ReactNode; color?: string }) {
  return (
    <span style={{
      display: 'inline-block', fontSize: 10, fontWeight: 700, letterSpacing: '.07em',
      textTransform: 'uppercase', color,
      background: color === C.teal ? C.tealDim : color === C.red ? C.redDim : C.amberDim,
      border: `1px solid ${color === C.teal ? C.tealBorder : color === C.red ? C.redBorder : C.amberBorder}`,
      borderRadius: 99, padding: '2px 10px',
    }}>{children}</span>
  )
}

function Bullets({ items, color = C.dim }: { items: string[]; color?: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {items.map(i => (
        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color }}>
          <span style={{ color: C.teal, flexShrink: 0, marginTop: 2 }}>→</span> {i}
        </div>
      ))}
    </div>
  )
}

export const slides: Slide[] = [
  // ── Slide 1 — The Bet ──────────────────────────────────────────────────────
  {
    id: 'slide-1',
    type: 'Cover · Answer First',
    headline: 'No decisions. Just meals.',
    body: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <p style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: C.dim, maxWidth: 640, lineHeight: 1.6 }}>
          FeedFast reverses order-frequency decline with a subscription product + AI
          meal-planning upgrade — winning the surface where every incumbent under-invests.
        </p>

        <div style={grid3}>
          <Stat num="6+" sub="Month cohort — where decline concentrates" />
          <Stat num="3–5×" sub="Target order frequency / week" color={C.blue} />
          <Stat num="2-tier" sub="Base subscription + Chef's Pick upgrade" color={C.violet} />
        </div>

        <div style={{ display: 'flex', gap: 12, alignItems: 'stretch' }}>
          <div style={{ ...card(), flex: 1, borderColor: C.tealBorder }}>
            <div style={label()}>The Ladder</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: C.dim }}>
              <span>Free</span>
              <span style={{ color: C.muted }}>→</span>
              <span style={{ color: C.white, fontWeight: 600 }}>FeedFast+ Base</span>
              <span style={{ color: C.muted }}>→</span>
              <span style={{ color: C.teal, fontWeight: 700 }}>Chef&apos;s Pick AI</span>
            </div>
          </div>
          <div style={{ ...card(), flex: 1 }}>
            <div style={label(C.amber)}>The Win Metric</div>
            <div style={{ fontSize: 13, color: C.dim }}>Orders/user/month in 6+ month cohort — reversing, not just stabilising</div>
          </div>
        </div>
      </div>
    ),
  },

  // ── Slide 2 — The Problem ─────────────────────────────────────────────────
  {
    id: 'slide-2',
    type: 'Problem Reframe',
    headline: 'The decline is in your repeat users — not acquisition.',
    body: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={grid2}>
          <div style={{ ...card(), borderColor: C.redBorder }}>
            <div style={label(C.red)}>Standard response</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.red, marginBottom: 8 }}>Acquisition spend</div>
            <Bullets color={C.dim} items={['More ads & promos', 'New-user UX polish', 'Win metric: sign-ups']} />
          </div>
          <div style={{ ...card(), borderColor: C.tealBorder }}>
            <div style={label()}>Our diagnosis</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.teal, marginBottom: 8 }}>Frequency decay</div>
            <Bullets color={C.dim} items={['6+ month cohort drift', 'Experience-driven switching', 'Win metric: orders/user/month']} />
          </div>
        </div>

        <div style={{ ...card(), borderColor: C.amberBorder }}>
          <div style={label(C.amber)}>The mechanism</div>
          
          {/* Visual: Standard Response vs Diagnosis */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 12, marginBottom: 16 }}>
            {/* Standard Response Area */}
            <div style={{ 
              flex: 1, background: 'rgba(248,113,113,.05)', border: '1px dashed rgba(248,113,113,.2)', 
              borderRadius: 8, padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center'
            }}>
              <div style={{ fontSize: 10, color: C.red, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 10 }}>
                Month 1: Acquisition Battle
              </div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                <div style={{ background: '#00B14F', color: '#fff', fontWeight: 700, padding: '4px 10px', borderRadius: 12, fontSize: 12 }}>Grab</div>
                <div style={{ background: '#D70F64', color: '#fff', fontWeight: 700, padding: '4px 10px', borderRadius: 12, fontSize: 12 }}>foodpanda</div>
              </div>
              <div style={{ fontSize: 11, color: C.dim, textAlign: 'center', lineHeight: 1.4 }}>
                Incumbents pour capital into<br/>ads, promos &amp; discovery.
              </div>
            </div>

            {/* Connector */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: C.muted, gap: 4 }}>
              <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '.05em', color: C.dim }}>Drop-off</div>
              <div style={{ fontSize: 20 }}>→</div>
            </div>

            {/* Our Diagnosis Area */}
            <div style={{ 
              flex: 1.2, background: C.tealDim, border: `1px solid ${C.tealBorder}`, 
              borderRadius: 8, padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center',
              boxShadow: '0 0 20px rgba(11,181,170,.1)'
            }}>
              <div style={{ fontSize: 10, color: C.teal, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 10 }}>
                Month 6+: The Daily Loop
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{ background: 'rgba(255,255,255,.05)', padding: '4px 10px', borderRadius: 6, fontSize: 12, color: C.white, border: '1px solid rgba(255,255,255,.1)' }}>
                  Solo Users
                </div>
                <span style={{ color: C.teal, fontSize: 14 }}>×</span>
                <div style={{ background: 'rgba(255,255,255,.05)', padding: '4px 10px', borderRadius: 6, fontSize: 12, color: C.white, border: '1px solid rgba(255,255,255,.1)' }}>
                  Decision Fatigue
                </div>
              </div>
              <div style={{ fontSize: 11, color: C.white, textAlign: 'center', lineHeight: 1.4 }}>
                High friction loop. Incumbents lack<br/>a personalized default experience.
              </div>
            </div>
          </div>

          <p style={{ fontSize: 13, color: C.dim, lineHeight: 1.6, textAlign: 'center', margin: 0 }}>
            Grab &amp; Foodpanda own <strong style={{ color: C.white }}>acquisition</strong> and <strong style={{ color: C.white }}>group-order UX</strong>.
            Neither has a product surface that earns the <strong style={{ color: C.amber }}>default choice</strong> on a cooking-not-viable night.
            That gap is ours to win.
          </p>
        </div>
      </div>
    ),
    assumptions: ['Decline concentrated in 6+ month cohorts — tested via cohort retention curve analysis, Week 1–2. Kill criterion: if acquisition dominates, re-diagnose.'],
    crossRef: { href: '/research', label: 'Research methodology' },
  },

  // ── Slide 3 — The User ────────────────────────────────────────────────────
  {
    id: 'slide-3',
    type: 'User + JTBD',
    headline: 'Too busy to cook. Too tired to decide.',
    body: (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 16, flex: 1 }}>
        
        {/* Left Column: The Persona & Target Segment */}
        <div style={{ 
          ...card(), 
          position: 'relative', overflow: 'hidden', 
          display: 'flex', flexDirection: 'column',
          background: 'linear-gradient(180deg, rgba(139,92,246,.1) 0%, rgba(139,92,246,.02) 100%)',
          borderColor: C.violetDim
        }}>
          {/* Abstract background graphic */}
          <div style={{ position: 'absolute', top: -50, right: -50, width: 200, height: 200, background: 'radial-gradient(circle, rgba(139,92,246,.15) 0%, transparent 70%)', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', bottom: -50, left: -50, width: 250, height: 250, background: 'radial-gradient(circle, rgba(11,181,170,.08) 0%, transparent 70%)', borderRadius: '50%' }} />
          
          <div style={label(C.violet)}>Target Persona</div>
          
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', margin: '24px 0', position: 'relative', zIndex: 1 }}>
            {/* Abstract Avatar */}
            <div style={{ 
              width: 80, height: 80, borderRadius: '50%', 
              background: 'linear-gradient(135deg, #A78BFA, #6D28D9)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 40px rgba(139,92,246,.4), inset 0 2px 4px rgba(255,255,255,.3)',
              marginBottom: 16,
              color: '#fff'
            }}>
              <User size={40} strokeWidth={1.5} />
            </div>
            <div style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)', fontWeight: 800, color: C.white, textAlign: 'center', lineHeight: 1.1, letterSpacing: '-.02em' }}>
              Urban Solo<br/>Professional
            </div>
          </div>

          {/* Segment Details */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, position: 'relative', zIndex: 1, marginTop: 'auto' }}>
            <div style={{ background: 'rgba(0,0,0,.3)', border: '1px solid rgba(255,255,255,.05)', padding: 12, borderRadius: 12 }}>
              <div style={{ fontSize: 10, color: C.muted, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 2 }}>Age</div>
              <div style={{ fontSize: 13, color: C.white, fontWeight: 700 }}>25–35 years</div>
            </div>
            <div style={{ background: 'rgba(0,0,0,.3)', border: '1px solid rgba(255,255,255,.05)', padding: 12, borderRadius: 12 }}>
              <div style={{ fontSize: 10, color: C.muted, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 2 }}>Geography</div>
              <div style={{ fontSize: 13, color: C.white, fontWeight: 700 }}>Tier-1 SEA</div>
            </div>
            <div style={{ background: 'rgba(0,0,0,.3)', border: '1px solid rgba(255,255,255,.05)', padding: 12, borderRadius: 12, gridColumn: 'span 2' }}>
              <div style={{ fontSize: 10, color: C.muted, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 2 }}>Lifecycle</div>
              <div style={{ fontSize: 13, color: C.white, fontWeight: 700 }}>6+ months on platform</div>
            </div>
          </div>
        </div>

        {/* Right Column: JTBD, Traits, Use Cases */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          
          {/* Top Right: JTBD (Quote Style) */}
          <div style={{ 
            ...card(), 
            borderColor: C.tealBorder,
            background: 'linear-gradient(135deg, rgba(11,181,170,.12) 0%, rgba(11,181,170,.02) 100%)',
            position: 'relative',
            padding: '24px',
            flex: 1,
            display: 'flex', flexDirection: 'column', justifyContent: 'center'
          }}>
            <div style={{ position: 'absolute', top: 10, right: 20, fontSize: 80, color: 'rgba(11,181,170,.15)', fontFamily: 'serif', lineHeight: 1, userSelect: 'none' }}>&quot;</div>
            <div style={label()}>Job to be done</div>
            <div style={{ fontSize: 'clamp(1.4rem, 2.8vw, 2rem)', fontWeight: 800, color: C.white, lineHeight: 1.2, letterSpacing: '-.02em', maxWidth: '90%', marginTop: 4 }}>
              &quot;Feed me when cooking isn&apos;t viable.&quot;
            </div>
          </div>

          {/* Middle Right: The 2 Use Cases */}
          <div style={{ display: 'flex', gap: 12 }}>
            <div style={{ ...card(), flex: 1, borderTop: `4px solid ${C.red}`, background: 'rgba(255,255,255,.03)' }}>
              <div style={{ fontSize: 10, color: C.red, fontWeight: 800, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '.08em' }}>Emergency lunch</div>
              <div style={{ fontSize: 14, color: C.white, fontWeight: 700, marginBottom: 4 }}>Back-to-back meetings</div>
              <div style={{ fontSize: 12, color: C.dim }}>Zero prep time, need food now</div>
            </div>
            <div style={{ ...card(), flex: 1, borderTop: `4px solid ${C.amber}`, background: 'rgba(255,255,255,.03)' }}>
              <div style={{ fontSize: 10, color: C.amber, fontWeight: 800, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '.08em' }}>Weeknight fuel</div>
              <div style={{ fontSize: 14, color: C.white, fontWeight: 700, marginBottom: 4 }}>Tired after work</div>
              <div style={{ fontSize: 12, color: C.dim }}>Can&apos;t face cooking or deciding</div>
            </div>
          </div>

          {/* Bottom Right: 3 traits */}
          <div style={{ display: 'flex', gap: 12 }}>
            {[
              { icon: <Clock size={20} strokeWidth={2.5} />, title: 'Time > Money', text: 'Hundreds of decisions daily', color: C.blue },
              { icon: <Target size={20} strokeWidth={2.5} />, title: 'Habit-driven', text: 'Loyalty built on routine', color: C.violet },
              { icon: <Package size={20} strokeWidth={2.5} />, title: 'High Intent', text: 'Orders 3–5× / week', color: C.green },
            ].map(r => (
              <div key={r.title} style={{ 
                ...card(), flex: 1,
                display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
                padding: '16px 12px', background: 'rgba(255,255,255,.02)',
                border: '1px solid rgba(255,255,255,.08)'
              }}>
                <div style={{ 
                  color: r.color, marginBottom: 12, 
                  background: `radial-gradient(circle, ${r.color}33 0%, transparent 70%)`, 
                  width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  borderRadius: '50%', border: `1px solid ${r.color}44`
                }}>
                  {r.icon}
                </div>
                <div style={{ fontSize: 12, color: C.white, fontWeight: 800, marginBottom: 4, letterSpacing: '.02em' }}>{r.title}</div>
                <div style={{ fontSize: 11, color: C.dim, lineHeight: 1.4 }}>{r.text}</div>
              </div>
            ))}
          </div>

        </div>
      </div>
    ),
    assumptions: ['"Feed me when cooking isn\'t viable" is the dominant job. Validated via 5–8 discovery interviews during week 2–4.'],
    crossRef: { href: '/research', label: 'Research methodology' },
  },

  // ── Slide 4 — The Gap ─────────────────────────────────────────────────────
  {
    id: 'slide-4',
    type: 'Competitive Framing',
    headline: 'Incumbents win acquisition. We win the daily loop.',
    body: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, flex: 1 }}>
        
        {/* Top: Comparison */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, flex: 1 }}>
          
          {/* Left: Strong At */}
          <div style={{ 
            ...card(), 
            background: 'linear-gradient(180deg, rgba(248,113,113,.05) 0%, transparent 100%)',
            borderColor: C.redBorder, display: 'flex', flexDirection: 'column',
            padding: '24px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div style={{ background: C.redDim, color: C.red, padding: 10, borderRadius: '50%' }}>
                <ShieldCheck size={28} />
              </div>
              <div>
                <div style={{ fontSize: 11, color: C.red, textTransform: 'uppercase', letterSpacing: '.1em', fontWeight: 800 }}>Defended Territory</div>
                <div style={{ fontSize: 22, color: C.white, fontWeight: 700, marginTop: 2 }}>Incumbents excel at</div>
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {[
                { title: 'New-user acquisition', desc: 'Heavy promo & discovery-led growth' },
                { title: 'Group & family orders', desc: 'Complex cart sharing & split payments' },
                { title: 'Horizontal scale', desc: 'Broad reach into groceries & pharmacy' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{ color: C.red, marginTop: 2 }}><CheckCircle2 size={18} /></div>
                  <div>
                    <div style={{ fontSize: 15, color: C.white, fontWeight: 700 }}>{item.title}</div>
                    <div style={{ fontSize: 13, color: C.dim, marginTop: 4, lineHeight: 1.4 }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Weak At */}
          <div style={{ 
            ...card(), 
            background: 'linear-gradient(180deg, rgba(11,181,170,.05) 0%, transparent 100%)',
            borderColor: C.tealBorder, display: 'flex', flexDirection: 'column',
            padding: '24px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div style={{ background: C.tealDim, color: C.teal, padding: 10, borderRadius: '50%' }}>
                <XCircle size={28} />
              </div>
              <div>
                <div style={{ fontSize: 11, color: C.teal, textTransform: 'uppercase', letterSpacing: '.1em', fontWeight: 800 }}>Vulnerable Surface</div>
                <div style={{ fontSize: 22, color: C.white, fontWeight: 700, marginTop: 2 }}>Incumbents fail at</div>
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {[
                { title: 'Routine & habit anchoring', desc: 'No default mechanism for repeating choices' },
                { title: 'Solo-user decision loop', desc: 'High friction for tired, single-meal diners' },
                { title: 'Subscription as a behavior', desc: 'Treats subs as a discount, not a product' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{ color: C.teal, marginTop: 2 }}><Zap size={18} /></div>
                  <div>
                    <div style={{ fontSize: 15, color: C.white, fontWeight: 700 }}>{item.title}</div>
                    <div style={{ fontSize: 13, color: C.dim, marginTop: 4, lineHeight: 1.4 }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>

        {/* Bottom: Winnable Surface */}
        <div style={{ 
          ...card(), 
          borderColor: C.amberBorder, 
          background: 'linear-gradient(90deg, rgba(252,211,77,.08) 0%, rgba(252,211,77,.02) 100%)',
          display: 'flex', alignItems: 'center', gap: 28, padding: '24px 32px'
        }}>
          <div style={{ flexShrink: 0, textAlign: 'center' }}>
            <div style={label(C.amber)}>The winnable surface</div>
            <div style={{ fontSize: 40, color: C.amber, marginTop: 4 }}>🎯</div>
          </div>
          <div style={{ width: 1, height: 60, background: 'rgba(255,255,255,.1)' }} />
          <div>
            <p style={{ fontSize: 'clamp(1.1rem, 2vw, 1.25rem)', color: C.white, fontWeight: 500, lineHeight: 1.5, margin: 0 }}>
              The gap is not in price or selection breadth.<br/>
              It&apos;s in the <strong style={{ color: C.teal, fontWeight: 700 }}>daily decision experience</strong> for solo repeat users on <strong style={{ color: C.amber }}>&quot;cooking is not viable&quot; moments</strong>.
            </p>
          </div>
        </div>
      </div>
    ),
    crossRef: { href: '/research', label: 'Competitive teardown' },
  },

  // ── Slide 5 — Product Structure ───────────────────────────────────────────
  {
    id: 'slide-5',
    type: 'Product Structure',
    headline: 'Two tiers. One bet.',
    body: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, flex: 1, justifyContent: 'center' }}>
        
        {/* Tier 2 */}
        <div style={{ 
          ...card(), borderColor: C.tealBorder, 
          background: 'linear-gradient(90deg, rgba(11,181,170,.1) 0%, rgba(11,181,170,.02) 100%)',
          display: 'flex', alignItems: 'center', gap: 24, padding: '28px 32px'
        }}>
          <div style={{ flex: 1 }}>
            <Pill color={C.teal}>Tier 2 Upgrade</Pill>
            <div style={{ fontSize: 26, fontWeight: 800, color: C.teal, marginTop: 12, marginBottom: 8, letterSpacing: '-.02em' }}>Chef&apos;s Pick ✦ AI</div>
            <div style={{ fontSize: 13, color: C.white, lineHeight: 1.5 }}>The behavior shift. Removes the friction of choice via AI-generated, one-tap queues.</div>
          </div>
          <div style={{ width: 1, height: 80, background: 'rgba(255,255,255,.1)' }} />
          <div style={{ flex: 1.5, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {[
              { icon: <Sparkles size={20} />, text: 'AI weekly meal queue' },
              { icon: <MousePointerClick size={20} />, text: '1-tap confirm / swap' },
              { icon: <TrendingUp size={20} />, text: 'Learns from feedback' },
              { icon: <Zap size={20} />, text: 'Optional auto-commit' },
            ].map(({icon, text}) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ color: C.teal, background: 'rgba(11,181,170,.15)', padding: 10, borderRadius: 10 }}>{icon}</div>
                <span style={{ fontSize: 15, color: C.white, fontWeight: 600 }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tier 1 */}
        <div style={{ 
          ...card(), borderColor: C.blueDim, 
          background: 'linear-gradient(90deg, rgba(59,130,246,.08) 0%, rgba(59,130,246,.02) 100%)',
          display: 'flex', alignItems: 'center', gap: 24, padding: '28px 32px'
        }}>
          <div style={{ flex: 1 }}>
            <Pill color={C.blue}>Tier 1 Base</Pill>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.white, marginTop: 12, marginBottom: 8, letterSpacing: '-.02em' }}>FeedFast+</div>
            <div style={{ fontSize: 13, color: C.dim, lineHeight: 1.5 }}>The convenience baseline. Hard savings and preferred slots to lock in routine.</div>
          </div>
          <div style={{ width: 1, height: 80, background: 'rgba(255,255,255,.1)' }} />
          <div style={{ flex: 1.5, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {[
              { icon: <Truck size={20} />, text: 'Free delivery' },
              { icon: <Lock size={20} />, text: 'Price lock (no surge)' },
              { icon: <CalendarDays size={20} />, text: 'Preferred time slots' },
              { icon: <Star size={20} />, text: 'Early partner access' },
            ].map(({icon, text}) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ color: C.blue, background: 'rgba(147,197,253,.1)', padding: 10, borderRadius: 10 }}>{icon}</div>
                <span style={{ fontSize: 14, color: C.dim, fontWeight: 500 }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tracking */}
        <div style={{ 
          ...card(), borderColor: C.amberBorder, 
          background: 'linear-gradient(90deg, rgba(245,158,11,.08) 0%, rgba(245,158,11,.02) 100%)',
          display: 'flex', alignItems: 'center', gap: 24, padding: '24px 32px'
        }}>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ color: C.amber, background: 'rgba(245,158,11,.15)', padding: 14, borderRadius: '50%' }}>
              <MapPin size={28} />
            </div>
            <div>
              <Pill color={C.amber}>Free Foundation</Pill>
              <div style={{ fontSize: 18, fontWeight: 800, color: C.amber, marginTop: 8, letterSpacing: '-.02em' }}>Live Tracking Layer</div>
            </div>
          </div>
          <div style={{ width: 1, height: 50, background: 'rgba(255,255,255,.1)' }} />
          <div style={{ flex: 1.5 }}>
            <div style={{ fontSize: 14, color: 'rgba(252,211,77,.9)', fontWeight: 500, lineHeight: 1.5 }}>
              Ships to ALL users. Fix the baseline tracking complaint first.<br/>
              Premium behavioral loops (Tiers 1 & 2) layer safely on top of this.
            </div>
          </div>
        </div>
      </div>
    ),
    crossRef: { href: '/plan#backlog', label: 'Backlog detail' },
  },

  // ── Slide 6 — Live Tracking ───────────────────────────────────────────────
  {
    id: 'slide-6',
    type: 'Technical Approach',
    headline: 'Fix tracking for everyone. Enhance it for subscribers.',
    body: (
      <div style={{ display: 'flex', gap: 32, flex: 1 }}>
        
        {/* Left: The Problems */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: C.red }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: C.red, textTransform: 'uppercase', letterSpacing: '.1em' }}>Diagnosis: 4 Friction Points</span>
          </div>
          
          <div style={{ 
            ...card(), borderColor: C.redDim, flex: 1,
            background: 'linear-gradient(180deg, rgba(248,113,113,.05) 0%, transparent 100%)',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '32px'
          }}>
            {[
              { icon: <Radio size={24} />, title: '3PL signal fidelity', sub: 'GPS jitter & urban canyon degradation' },
              { icon: <Timer size={24} />, title: 'Dispatch opacity', sub: '"Order confirmed" sitting silent for minutes' },
              { icon: <Target size={24} />, title: 'ETA hallucination', sub: 'Precision without accuracy destroys trust' },
              { icon: <AlertTriangle size={24} />, title: 'Silent failure modes', sub: 'Driver offline, signal lost — no proactive comms' },
            ].map(p => (
              <div key={p.title} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <div style={{ color: C.red, background: 'rgba(248,113,113,.1)', padding: 12, borderRadius: '50%' }}>{p.icon}</div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: C.white, marginBottom: 4 }}>{p.title}</div>
                  <div style={{ fontSize: 14, color: C.dim, lineHeight: 1.4 }}>{p.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: The Solutions */}
        <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: C.teal }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: C.teal, textTransform: 'uppercase', letterSpacing: '.1em' }}>Treatment: Phased Architecture</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, flex: 1 }}>
            
            {/* Layer 1 */}
            <div style={{ 
              ...card(), borderColor: C.blueDim, flex: 1,
              background: 'linear-gradient(180deg, rgba(59,130,246,.08) 0%, rgba(59,130,246,.02) 100%)',
              padding: '32px', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center'
            }}>
              <div style={{ position: 'absolute', top: -30, right: -20, color: 'rgba(59,130,246,.05)' }}>
                <Users size={180} />
              </div>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <Pill color={C.blue}>Layer 1 Foundation</Pill>
                <div style={{ fontSize: 24, fontWeight: 800, color: C.white, marginTop: 12, marginBottom: 20, letterSpacing: '-.02em' }}>Ships to ALL Users</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {[
                    'Accurate canonical status events',
                    'Honest ETA with confidence bands',
                    'Proactive delay notification',
                    'Driver first name + vehicle (min PII)',
                  ].map(text => (
                    <div key={text} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: C.blue }} />
                      <span style={{ fontSize: 15, color: C.dim, fontWeight: 500 }}>{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Layer 2 */}
            <div style={{ 
              ...card(), borderColor: C.violetDim, flex: 1,
              background: 'linear-gradient(180deg, rgba(139,92,246,.08) 0%, rgba(139,92,246,.02) 100%)',
              padding: '32px', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center'
            }}>
              <div style={{ position: 'absolute', top: -30, right: -20, color: 'rgba(139,92,246,.05)' }}>
                <Crown size={180} />
              </div>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Pill color={C.violet}>Layer 2 FeedFast+</Pill>
                  <span style={{ fontSize: 13, color: C.violet, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em' }}>Ships Q3–Q4</span>
                </div>
                <div style={{ fontSize: 24, fontWeight: 800, color: C.white, marginTop: 12, marginBottom: 20, letterSpacing: '-.02em' }}>Premium Subscriber Loop</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {[
                    'Predictive arrival confidence',
                    'Proactive credit-on-delay',
                    'Smart-home / wearable integrations',
                    'Saved handoff preferences',
                  ].map(text => (
                    <div key={text} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: C.violet }} />
                      <span style={{ fontSize: 15, color: C.dim, fontWeight: 500 }}>{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    ),
    assumptions: ['Single 3PL vs. multi-partner, push vs. poll API — architecture tolerates both. Resolved via FF-LT-S1 spike, Week 1.'],
    crossRef: { href: '/live-tracking', label: 'Full architecture' },
  },

  // ── Slide 7 — Metrics ─────────────────────────────────────────────────────
  {
    id: 'slide-7',
    type: 'Metrics + Outcome',
    headline: 'What winning looks like — and when we\'d know we\'re losing.',
    body: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, flex: 1 }}>
        {/* Main Metric */}
        <div style={{ 
          ...card(), borderColor: C.tealBorder, 
          background: 'linear-gradient(90deg, rgba(11,181,170,.1) 0%, rgba(11,181,170,.02) 100%)',
          padding: '32px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          boxShadow: '0 10px 40px rgba(11,181,170,.1)'
        }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 800, color: C.teal, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 12 }}>The North Star Outcome</div>
            <div style={{ fontSize: 'clamp(1.4rem, 2.8vw, 2rem)', fontWeight: 800, color: C.white, letterSpacing: '-.02em', lineHeight: 1.3 }}>
              Orders / user / month in the 6+ month cohort — <span style={{ color: C.teal }}>reversing</span>
            </div>
            <div style={{ fontSize: 15, color: C.dim, marginTop: 12, fontWeight: 500 }}>Not MAU. Not sign-ups. True behavioral routine change.</div>
          </div>
          <div style={{ color: C.teal, opacity: 0.15, transform: 'scale(1.2)' }}>
            <TrendingUp size={120} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: 24, flex: 1 }}>
          {/* Leading Signals */}
          <div style={{ ...card(), borderColor: C.blueDim, flex: 1, padding: '32px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
              <div style={{ background: C.blueDim, color: C.blue, padding: 10, borderRadius: '50%' }}><Activity size={24} /></div>
              <div style={{ fontSize: 20, fontWeight: 800, color: C.white }}>Leading Signals</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, flex: 1 }}>
              {[
                { title: 'FeedFast+ signup rate', dir: 'up' },
                { title: 'Chef\'s Pick upgrade rate', dir: 'up' },
                { title: 'Swap / skip ratio', dir: 'down', target: '< 40%' },
                { title: '30 / 60 / 90-day retention', dir: 'up' },
              ].map((m, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 16, borderBottom: i < 3 ? '1px solid rgba(255,255,255,.05)' : 'none' }}>
                  <span style={{ fontSize: 16, color: C.dim, fontWeight: 600 }}>{m.title}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    {m.target && <span style={{ fontSize: 14, color: C.muted, fontWeight: 700 }}>{m.target}</span>}
                    {m.dir === 'up' ? <TrendingUp size={22} color={C.green} /> : <TrendingDown size={22} color={C.green} />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Kill Criteria */}
          <div style={{ ...card(), borderColor: C.redDim, flex: 1, padding: '32px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
              <div style={{ background: C.redDim, color: C.red, padding: 10, borderRadius: '50%' }}><AlertOctagon size={24} /></div>
              <div style={{ fontSize: 20, fontWeight: 800, color: C.white }}>Hard Kill Criteria</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, flex: 1 }}>
              {[
                { gate: 'Q1', trigger: 'Decline not in 6m cohort → re-diagnose' },
                { gate: 'Q2', trigger: 'Swap/skip > 60% → pause Chef\'s Pick' },
                { gate: 'Q3', trigger: 'Retention < 50% → pause expansion' },
                { gate: 'Q3', trigger: 'ARR > 30% off model → pricing review' },
              ].map((k, i) => (
                <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'center', paddingBottom: 16, borderBottom: i < 3 ? '1px solid rgba(255,255,255,.05)' : 'none' }}>
                  <div style={{ background: 'rgba(248,113,113,.15)', color: C.red, fontSize: 13, fontWeight: 800, padding: '6px 12px', borderRadius: 8 }}>{k.gate}</div>
                  <span style={{ fontSize: 15, color: C.white, fontWeight: 500, lineHeight: 1.4 }}>{k.trigger}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    crossRef: { href: '/plan#roadmap', label: 'Kill gates detail' },
  },

  // ── Slide 8 — Risks + Anti-goals ─────────────────────────────────────────
  {
    id: 'slide-8',
    type: 'Discipline + Risk',
    headline: 'What we\'re NOT building — and what could kill this.',
    body: (
      <div style={{ display: 'flex', gap: 32, flex: 1 }}>
        {/* Anti-goals */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <XOctagon size={24} color={C.red} />
            <span style={{ fontSize: 16, fontWeight: 800, color: C.red, textTransform: 'uppercase', letterSpacing: '.05em' }}>Scope Discipline</span>
          </div>
          <div style={{ 
            ...card(), borderColor: C.redBorder, flex: 1,
            background: 'linear-gradient(180deg, rgba(248,113,113,.05) 0%, transparent 100%)',
            padding: '32px'
          }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.white, marginBottom: 32 }}>The Anti-Goals</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {[
                { text: 'Meal-kit or raw ingredients', sub: 'We are prepared meals only.' },
                { text: 'Recipe / cooking companion', sub: 'Not competing with YouTube.' },
                { text: 'Group / family order UX', sub: 'Solo diners are the wedge.' },
                { text: 'First-time user discovery feed', sub: 'Habit loop > Acquisition.' },
                { text: 'Loyalty points program', sub: 'Value must be intrinsic.' },
                { text: 'Paywalling tracking baseline', sub: 'Layer 1 is for everyone.' },
              ].map(a => (
                <div key={a.text} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <XCircle size={20} color={C.red} style={{ marginTop: 2, opacity: 0.8 }} />
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: C.dim }}>{a.text}</div>
                    <div style={{ fontSize: 14, color: C.muted, marginTop: 4 }}>{a.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Risks */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
            <ShieldAlert size={24} color={C.amber} />
            <span style={{ fontSize: 16, fontWeight: 800, color: C.amber, textTransform: 'uppercase', letterSpacing: '.05em' }}>Pre-Mortems</span>
          </div>

          {[
            { id: 'R2', title: 'Chef\'s Pick feels off', level: 'Critical Risk', color: C.red, bg: 'rgba(248,113,113,.1)' },
            { id: 'R3', title: 'Subscription price wrong', level: 'Critical Risk', color: C.red, bg: 'rgba(248,113,113,.1)' },
            { id: 'R1', title: 'Decline diagnosis wrong', level: 'Major Risk', color: C.amber, bg: 'rgba(245,158,11,.1)' },
          ].map(r => (
            <div key={r.id} style={{
              ...card(), borderColor: r.color === C.red ? C.redDim : C.amberDim,
              display: 'flex', alignItems: 'center', gap: 16, padding: '24px',
            }}>
              <div style={{ background: r.bg, color: r.color, fontSize: 15, fontWeight: 800, padding: '8px 14px', borderRadius: 8 }}>{r.id}</div>
              <div>
                <div style={{ fontSize: 18, fontWeight: 700, color: C.white, marginBottom: 6 }}>{r.title}</div>
                <div style={{ fontSize: 14, color: r.color, opacity: 0.8 }}>{r.level} · kill gate defined</div>
              </div>
            </div>
          ))}

          <div style={{ ...card(), borderColor: C.tealBorder, background: 'rgba(11,181,170,.05)', padding: '28px', marginTop: 8, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <ShieldCheck size={24} color={C.teal} />
              <div style={{ fontSize: 15, fontWeight: 800, color: C.teal, textTransform: 'uppercase', letterSpacing: '.05em' }}>PDPA Compliance</div>
            </div>
            <div style={{ fontSize: 15, color: C.white, lineHeight: 1.6, fontWeight: 500 }}>
              Design input, not retrofit.<br/>
              <span style={{ color: C.dim, fontWeight: 400 }}>Consent service & DSR endpoints ship Q1, strictly before Chef&apos;s Pick data collection begins.</span>
            </div>
          </div>
        </div>
      </div>
    ),
    crossRef: { href: '/risks', label: 'Full risk register' },
  },

  // ── Slide 9 — Roadmap ─────────────────────────────────────────────────────
  {
    id: 'slide-9',
    type: 'Execution',
    headline: '3 swimlanes. 12 months. Kill criteria at every gate.',
    body: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, flex: 1 }}>
        {/* Kanban Board Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24, flex: 1 }}>
          {[
            { 
              q: 'Q1', phase: 'Now', color: C.blue, icon: <Rocket size={24} />,
              items: [
                { title: 'PDPA consent service', tag: 'Platform' },
                { title: 'Analytics warehouse', tag: 'Platform' },
                { title: 'FeedFast+ base (pilot)', tag: 'Lead Bet' },
                { title: '3PL API spike', tag: 'Tracking' }
              ]
            },
            { 
              q: 'Q2–Q3', phase: 'Next', color: C.violet, icon: <GitPullRequest size={24} />,
              items: [
                { title: 'Chef\'s Pick v1', tag: 'Lead Bet' },
                { title: 'Layer 1 tracking GA', tag: 'Tracking' },
                { title: 'Pricing A/B test', tag: 'Lead Bet' },
                { title: '2nd city expansion', tag: 'Platform' }
              ]
            },
            { 
              q: 'Q4', phase: 'Later', color: C.teal, icon: <LayoutDashboard size={24} />,
              items: [
                { title: 'Chef\'s Pick model v2', tag: 'Lead Bet' },
                { title: 'Layer 2 enhancements', tag: 'Tracking' },
                { title: 'National launch', tag: 'Platform' },
                { title: 'PDPA annual audit', tag: 'Platform' }
              ]
            },
          ].map(col => (
            <div key={col.q} style={{ 
              background: 'rgba(255,255,255,.02)', border: '1px solid rgba(255,255,255,.05)', borderRadius: 16,
              display: 'flex', flexDirection: 'column', overflow: 'hidden'
            }}>
              <div style={{ background: `linear-gradient(90deg, ${col.color}22 0%, transparent 100%)`, borderBottom: `1px solid ${col.color}44`, padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ color: col.color, background: 'rgba(0,0,0,.2)', padding: 10, borderRadius: '50%' }}>{col.icon}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: col.color, textTransform: 'uppercase', letterSpacing: '.05em' }}>{col.phase}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: C.white }}>{col.q}</div>
                </div>
              </div>
              <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 16, flex: 1, background: 'rgba(0,0,0,.1)' }}>
                {col.items.map(i => (
                  <div key={i.title} style={{ ...card(), background: 'rgba(255,255,255,.02)', padding: '16px', border: '1px solid rgba(255,255,255,.05)' }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: C.white, marginBottom: 10 }}>{i.title}</div>
                    <div style={{ display: 'inline-block', fontSize: 11, fontWeight: 800, color: i.tag === 'Lead Bet' ? C.blue : i.tag === 'Platform' ? C.violet : C.teal, background: 'rgba(255,255,255,.05)', padding: '4px 10px', borderRadius: 4, textTransform: 'uppercase' }}>
                      {i.tag}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Stats Footer */}
        <div style={{ ...card(), background: 'rgba(0,0,0,.2)', padding: '24px 32px', display: 'flex', justifyContent: 'space-around', alignItems: 'center', border: '1px solid rgba(255,255,255,.05)' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 36, fontWeight: 800, color: C.blue }}>3</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.dim, textTransform: 'uppercase', letterSpacing: '.05em', marginTop: 8 }}>Parallel Squads</div>
          </div>
          <div style={{ width: 1, height: 50, background: 'rgba(255,255,255,.1)' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 36, fontWeight: 800, color: C.violet }}>~55</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.dim, textTransform: 'uppercase', letterSpacing: '.05em', marginTop: 8 }}>Squad-Weeks Total</div>
          </div>
          <div style={{ width: 1, height: 50, background: 'rgba(255,255,255,.1)' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 36, fontWeight: 800, color: C.red }}>4</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.dim, textTransform: 'uppercase', letterSpacing: '.05em', marginTop: 8 }}>Predefined Kill Gates</div>
          </div>
        </div>
      </div>
    ),
    crossRef: { href: '/plan#roadmap', label: 'Full roadmap' },
  },
]
