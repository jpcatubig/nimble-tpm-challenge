'use client'

import { useState } from 'react'
import ganttData from '@/data/gantt.json'

type TaskBase = typeof ganttData.tasks[0]
type SwimlaneBase = typeof ganttData.swimlanes[0]

type Task = TaskBase & { preSquad?: boolean }
type Swimlane = SwimlaneBase & { squadFormsQ2?: boolean; squadFormsDate?: string; preSquadNote?: string }

const QUARTER_COLORS: Record<string, string> = {
  Q1: '#E6F7F6',
  Q2: '#EEF2F5',
  Q3: '#F8F0FF',
  Q4: '#FFF7ED',
}

function daysBetween(a: string, b: string) {
  return (new Date(b).getTime() - new Date(a).getTime()) / 86400000
}

const totalDays = daysBetween(ganttData.meta.horizonStart, ganttData.meta.horizonEnd)

function pct(date: string) {
  return (daysBetween(ganttData.meta.horizonStart, date) / totalDays) * 100
}

function width(start: string, end: string) {
  return Math.max(0.5, (daysBetween(start, end) / totalDays) * 100)
}

const SIZE_COLORS: Record<string, string> = {
  XS: '#6ee7b7', S: '#34d399', M: '#10b981', L: '#059669', 'L+M': '#047857',
  'M+M': '#0d9488', 'S+S': '#14b8a6', 'M+M+S+S': '#0f766e',
}

function stripeBackground(color: string) {
  return `repeating-linear-gradient(-45deg, ${color}, ${color} 4px, rgba(255,255,255,0.38) 4px, rgba(255,255,255,0.38) 9px)`
}

interface Props {
  onTaskClick?: (task: Task) => void
}

function TaskRow({ task, slColor, isHovered, onHover, onLeave, onClick }: {
  task: Task
  slColor: string
  isHovered: boolean
  onHover: () => void
  onLeave: () => void
  onClick: () => void
}) {
  const left = pct(task.start)
  const w = width(task.start, task.end)
  const isPreSquad = (task as Task).preSquad === true
  const barBg = isPreSquad ? stripeBackground(slColor) : slColor

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
      <div style={{ width: 220, flexShrink: 0, paddingRight: 12 }}>
        <p style={{ fontSize: 11, color: '#4D505B', lineHeight: 1.3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {task.id}
        </p>
      </div>

      <div style={{ flex: 1, position: 'relative', height: 26, background: '#F4F2F0', borderRadius: 4 }}>
        <div
          onClick={onClick}
          onMouseEnter={onHover}
          onMouseLeave={onLeave}
          title={`${task.label} (${task.size}) ${task.start} → ${task.end}${isPreSquad ? ' · Pre-squad: embedded in Squads 1+2' : ''}`}
          style={{
            position: 'absolute',
            left: `${left}%`,
            width: `${w}%`,
            height: '100%',
            background: barBg,
            borderRadius: 4,
            cursor: task.epicAnchor ? 'pointer' : 'default',
            opacity: isHovered ? .85 : 1,
            transition: 'opacity .15s',
            display: 'flex', alignItems: 'center',
            paddingLeft: 6, overflow: 'hidden',
            border: isPreSquad ? `1px dashed ${slColor}` : 'none',
          }}
        >
          <span style={{ fontSize: 10, fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {w > 5 ? task.label : ''}
          </span>
        </div>

        <div style={{
          position: 'absolute',
          left: `calc(${left}% + ${w}% + 4px)`,
          top: '50%', transform: 'translateY(-50%)',
          background: SIZE_COLORS[task.size] || '#6ee7b7',
          color: '#fff', fontSize: 9, fontWeight: 700,
          padding: '1px 5px', borderRadius: 4,
          whiteSpace: 'nowrap',
        }}>
          {task.size}
        </div>
      </div>
    </div>
  )
}

function SquadFormationRow({ color, formationDate }: { color: string; formationDate: string }) {
  const lineLeft = pct(formationDate)
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0, margin: '6px 0' }}>
      <div style={{ width: 220, flexShrink: 0, paddingRight: 12 }}>
        <p style={{ fontSize: 10, fontWeight: 700, color, fontStyle: 'italic', margin: 0 }}>Squad 3 forms</p>
      </div>

      <div style={{ flex: 1, position: 'relative', height: 20 }}>
        {/* Left hatched zone — embedded */}
        <div style={{
          position: 'absolute', left: 0, width: `${lineLeft}%`, top: 0, bottom: 0,
          background: `repeating-linear-gradient(-45deg, transparent, transparent 5px, rgba(5,150,105,0.06) 5px, rgba(5,150,105,0.06) 10px)`,
          borderRadius: '4px 0 0 4px',
          display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 8,
        }}>
          <span style={{ fontSize: 9, fontWeight: 600, color, opacity: 0.65, whiteSpace: 'nowrap' }}>embedded ▶</span>
        </div>

        {/* Vertical formation line */}
        <div style={{
          position: 'absolute', left: `${lineLeft}%`, top: 0, bottom: 0, width: 2,
          borderLeft: `2px dashed ${color}`,
        }} />

        {/* Formation label */}
        <div style={{
          position: 'absolute',
          left: `calc(${lineLeft}% + 5px)`,
          top: '50%', transform: 'translateY(-50%)',
          background: color, color: '#fff', fontSize: 9, fontWeight: 700,
          padding: '2px 7px', borderRadius: 4, whiteSpace: 'nowrap', zIndex: 1,
        }}>
          Squad 3 dedicated →
        </div>
      </div>
    </div>
  )
}

export default function GanttChart({ onTaskClick }: Props) {
  const [hoveredTask, setHoveredTask] = useState<string | null>(null)

  const swimlaneColors: Record<string, string> = Object.fromEntries(
    ganttData.swimlanes.map((s: SwimlaneBase) => [s.id, s.color])
  )

  return (
    <div style={{ overflowX: 'auto', fontFamily: 'var(--font-sans)' }}>
      {/* Quarter headers */}
      <div style={{ display: 'flex', marginLeft: 220, marginBottom: 4, position: 'relative', height: 28 }}>
        {ganttData.meta.quarterBoundaries.map(q => {
          const left = pct(q.start)
          const w = width(q.start, q.end)
          return (
            <div key={q.label} style={{
              position: 'absolute',
              left: `${left}%`, width: `${w}%`,
              background: QUARTER_COLORS[q.label] || '#f0f0f0',
              border: '1px solid #E8E4E0',
              borderRadius: 4,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, fontWeight: 700, color: '#6B6880',
              letterSpacing: '.06em', textTransform: 'uppercase',
              height: 24,
            }}>
              {q.label}
            </div>
          )
        })}
      </div>

      {/* Swimlanes */}
      {(ganttData.swimlanes as Swimlane[]).map((sl: Swimlane) => {
        const allTasks = (ganttData.tasks as Task[]).filter((t: Task) => t.swimlane === sl.id)
        const preSquadTasks = sl.squadFormsQ2 ? allTasks.filter(t => t.preSquad) : []
        const squadTasks = sl.squadFormsQ2 ? allTasks.filter(t => !t.preSquad) : allTasks

        return (
          <div key={sl.id} style={{ marginBottom: 24 }}>
            {/* Swimlane label */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: sl.color, flexShrink: 0 }} />
              <span style={{ fontSize: 12, fontWeight: 700, color: sl.color, textTransform: 'uppercase', letterSpacing: '.05em' }}>
                {sl.label}
              </span>
              <span style={{ fontSize: 11, color: '#9896A8' }}>{sl.capacityShare}</span>
              {sl.squadFormsQ2 && (
                <span style={{
                  fontSize: 10, fontWeight: 700, color: sl.color,
                  background: '#ECFDF5', border: `1px solid #6EE7B7`,
                  padding: '2px 8px', borderRadius: 99,
                }}>
                  Q1: embedded in Squads 1+2 · Squad 3 dedicated from Q2
                </span>
              )}
            </div>

            {/* Task rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {/* Pre-squad tasks (striped) */}
              {preSquadTasks.map((task: Task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  slColor={sl.color}
                  isHovered={hoveredTask === task.id}
                  onHover={() => setHoveredTask(task.id)}
                  onLeave={() => setHoveredTask(null)}
                  onClick={() => onTaskClick?.(task)}
                />
              ))}

              {/* Formation marker */}
              {sl.squadFormsQ2 && sl.squadFormsDate && preSquadTasks.length > 0 && (
                <SquadFormationRow color={sl.color} formationDate={sl.squadFormsDate} />
              )}

              {/* Squad 3 dedicated tasks (solid) */}
              {squadTasks.map((task: Task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  slColor={sl.color}
                  isHovered={hoveredTask === task.id}
                  onHover={() => setHoveredTask(task.id)}
                  onLeave={() => setHoveredTask(null)}
                  onClick={() => onTaskClick?.(task)}
                />
              ))}
            </div>
          </div>
        )
      })}

      {/* Legend */}
      <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid #E8E4E0', display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <div style={{ width: 28, height: 12, borderRadius: 3, background: stripeBackground('#059669'), border: '1px dashed #059669' }} />
          <span style={{ fontSize: 11, color: '#6B7280' }}>Pre-squad bar — embedded work before Squad 3 forms</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <div style={{ width: 28, height: 12, borderRadius: 3, background: '#059669' }} />
          <span style={{ fontSize: 11, color: '#6B7280' }}>Solid bar — Squad 3 dedicated (Q2+)</span>
        </div>
      </div>

      {/* Milestones */}
      <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <p style={{ fontSize: 11, fontWeight: 700, color: '#9896A8', textTransform: 'uppercase', letterSpacing: '.06em' }}>Kill gates</p>
        {ganttData.killCriteria.map((kc, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 12 }}>
            <span style={{ background: '#FEF3C7', color: '#92400E', fontWeight: 700, padding: '1px 7px', borderRadius: 4, flexShrink: 0 }}>{kc.gate}</span>
            <span style={{ color: '#4D505B' }}><strong>{kc.trigger}</strong> — {kc.response}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
