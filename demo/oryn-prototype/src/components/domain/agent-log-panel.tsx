import type { CSSProperties } from 'react'
import type { Rect } from '@/film/types'
import {
  AGENT_LOG_COMPACT,
  AGENT_LOG_FULL,
  agentLogCharsAt,
  agentLogCompleteFrame,
  layoutAgentLog,
  type AgentLogEntry,
  type AgentLogMetrics,
} from '@/lib/agent-log-layout'

/**
 * F2-CMP-02 Agent log panel. Rows read `HH:MM:SS  <glyph> <action>`, newest at the bottom, and each
 * is typed at 40 characters per second from the frame its entry starts. The `full` variant is the
 * right-docked 320 px panel of the detail window; `compact` shows the latest three started rows for
 * a wall tile, from the same props. A pure function of `frame`: no timer, clock or randomness, so a
 * seek reproduces the same visible characters.
 */
export interface AgentLogPanelProps {
  readonly entries: readonly AgentLogEntry[]
  /** The frame the panel is sampled at, on the same clock as `entries[].frame`. */
  readonly frame: number
  readonly variant?: 'full' | 'compact'
  /** Where the panel sits in its layer (absolute, CSS px). */
  readonly rect: Rect
  /** A line of evidence under a row, drawn once that row has finished typing. */
  readonly notes?: Readonly<Record<number, string>>
  /** The row drawn as the authorization line: highlighted and, with `anchored`, the `authorization-line` anchor. */
  readonly highlightRow?: number
  /** Emit `agent-log` and `authorization-line` film anchors (one panel per canvas). */
  readonly anchored?: boolean
  /** Rows shown in full as soon as their entry starts. */
  readonly settledRows?: readonly number[]
}

const MONO = 'var(--font-mono)'

function lineStyle(metrics: AgentLogMetrics): CSSProperties {
  return { height: metrics.lineHeight, fontFamily: MONO, fontSize: metrics.fontSize, lineHeight: `${metrics.lineHeight}px`, fontWeight: 500, whiteSpace: 'pre', letterSpacing: 0 }
}

export function AgentLogPanel({ entries, frame, variant = 'full', rect, notes = {}, highlightRow, anchored = false, settledRows }: AgentLogPanelProps) {
  const compact = variant === 'compact'
  const metrics = compact ? AGENT_LOG_COMPACT : AGENT_LOG_FULL
  const rows = layoutAgentLog(entries, notes, metrics)
  const counts = entries.map((entry, i) => settledRows?.includes(i) && frame >= entry.frame ? entry.text.length : agentLogCharsAt(frame, entry.frame, entry.text.length))
  const started = counts.map((count) => count > 0)
  // The compact variant stacks the latest three started rows from the top instead of using the full-height positions.
  const visible = compact ? started.map((_, i) => i).filter((i) => started[i]).slice(-3) : rows.map((row) => row.index).filter((i) => started[i])
  const typing = counts.findIndex((count, i) => count > 0 && count < (entries[i]?.text.length ?? 0))
  let compactTop = metrics.rowsTop
  const placed = new Map<number, number>()
  if (compact) {
    for (const index of visible) {
      placed.set(index, compactTop)
      compactTop += (rows[index]?.height ?? 0) + metrics.rowGap
    }
  }
  return (
    <section
      aria-label="Agent log"
      data-agent-log={variant}
      {...(anchored ? { 'data-film-anchor': 'agent-log' } : {})}
      style={{
        position: 'absolute', left: rect.x, top: rect.y, width: rect.width, height: rect.height, boxSizing: 'border-box', overflow: 'hidden',
        background: 'var(--surface)',
      }}
    >
      {!compact && (
        <>
          <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, width: 1, height: '100%', background: 'var(--border)' }} />
          <h2 className="type-card" style={{ position: 'absolute', left: 16, top: 14, margin: 0 }}>Agent log</h2>
          <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: 44, width: '100%', height: 1, background: 'var(--border)' }} />
        </>
      )}
      {rows.map((row) => {
        const entry = entries[row.index] as AgentLogEntry
        const count = counts[row.index] as number
        const shown = visible.includes(row.index)
        const highlighted = highlightRow === row.index
        const top = compact ? (placed.get(row.index) ?? 0) : row.top
        const note = notes[row.index]
        const anchor = highlighted && anchored ? { 'data-film-anchor': 'authorization-line' } : {}
        return (
          <div
            key={row.index}
            data-agent-log-row={row.index + 1}
            {...anchor}
            style={{
              position: 'absolute', left: metrics.rowInset, top, width: rect.width - metrics.rowInset * 2, height: row.height, boxSizing: 'border-box',
              padding: `${metrics.rowPadY}px ${metrics.textInset}px`, borderRadius: compact ? 2 : 4,
              ...(highlighted ? { background: 'var(--surface-2)', border: '1px solid var(--foreground)' } : {}),
              ...(shown ? {} : { display: 'none' }),
            }}
          >
            {settledRows?.includes(row.index) ? (
              <div data-agent-log-line="" style={{ ...lineStyle(metrics), height: 'auto', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{shown ? entry.text : ''}</div>
            ) : row.lines.map((line, i) => {
              const text = shown ? entry.text.slice(line.start, Math.min(line.end, count)) : ''
              // The caret sits at the end of the line holding the latest revealed character.
              const caret = row.index === typing && i === row.lines.reduce((latest, candidate, at) => (count > candidate.start ? at : latest), 0)
              return (
                <div key={i} data-agent-log-line="" style={lineStyle(metrics)}>
                  {shown && (i === 0 || count > line.start) ? `${i === 0 ? '' : ' '.repeat(row.indent)}${text}` : ''}
                  {caret && <span data-agent-log-caret="" style={{ display: 'inline-block', width: 2, height: metrics.lineHeight - 4, marginLeft: 1, verticalAlign: 'text-bottom', background: 'var(--foreground)' }} />}
                </div>
              )
            })}
            {note !== undefined && shown && (
              <div data-agent-log-note="" style={{ ...lineStyle(metrics), height: metrics.noteHeight, color: 'var(--muted-foreground)', fontSize: compact ? metrics.fontSize : 11, ...(settledRows?.includes(row.index) || frame >= agentLogCompleteFrame(entry.frame, entry.text.length) ? {} : { visibility: 'hidden' }) }}>
                {note}
              </div>
            )}
          </div>
        )
      })}
    </section>
  )
}
