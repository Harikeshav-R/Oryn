import type { Rect } from '@/film/types'
import { FPS } from './frame'

/**
 * F2-CMP-02 geometry and reveal maths for the Agent log: pure functions of text, metrics and the
 * film frame. Rows are wrapped here (monospaced, word boundaries) and laid out from their full
 * text, so a row never moves or changes height while its characters are still being typed and an
 * anchor rectangle derived from `agentLogRowRect` equals the DOM box on every frame.
 */

/** Log text is typed at 40 characters per second from the frame a row starts. */
export const AGENT_LOG_CHARS_PER_SECOND = 40

export interface AgentLogEntry {
  /** Clip-local frame on which the row starts typing. */
  readonly frame: number
  /** `HH:MM:SS  <glyph> <action>`: the timestamp is fixture text, two spaces, then the action. */
  readonly text: string
}

export interface AgentLogMetrics {
  readonly fontSize: number
  /** Advance of one monospace character in CSS px (IBM Plex Mono is 0.6 em). */
  readonly charWidth: number
  readonly lineHeight: number
  /** Vertical padding inside a row. */
  readonly rowPadY: number
  readonly rowGap: number
  /** Row box inset from the panel's left and right edges. */
  readonly rowInset: number
  /** Text inset from the row box. */
  readonly textInset: number
  /** Panel-local y of the first row. */
  readonly rowsTop: number
  /** Widest line, including the continuation indent. */
  readonly maxChars: number
  readonly noteHeight: number
}

/** The 320 px right-docked panel of the detail window. 38 characters of 7.2 px fit inside the 288 px text column. */
export const AGENT_LOG_FULL: AgentLogMetrics = {
  fontSize: 12, charWidth: 7.2, lineHeight: 18, rowPadY: 6, rowGap: 6, rowInset: 8, textInset: 8, rowsTop: 52, maxChars: 38, noteHeight: 18,
}

/** The three-line variant a wall tile draws: same props, smaller metrics. */
export const AGENT_LOG_COMPACT: AgentLogMetrics = {
  fontSize: 9, charWidth: 5.4, lineHeight: 12, rowPadY: 1, rowGap: 1, rowInset: 4, textInset: 4, rowsTop: 4, maxChars: 50, noteHeight: 12,
}

export interface AgentLogLine {
  /** Half-open character range of the entry text shown on this line. */
  readonly start: number
  readonly end: number
}

/** Length of the `HH:MM:SS  ` lead every continuation line is indented by. */
export function agentLogIndent(text: string): number {
  const at = text.indexOf('  ')
  return at < 0 ? 0 : at + 2
}

/**
 * Greedy word wrap at spaces. The timestamp lead stays on the first line; a continuation line is
 * indented by the lead's width. A word longer than a line is never split.
 */
export function wrapAgentLog(text: string, maxChars: number): readonly AgentLogLine[] {
  const indent = agentLogIndent(text)
  const lines: { start: number; end: number }[] = []
  let start = 0
  let end = indent
  let cursor = indent
  const length = text.length
  while (cursor < length) {
    let wordEnd = text.indexOf(' ', cursor)
    if (wordEnd < 0) wordEnd = length
    const width = (lines.length === 0 ? 0 : indent) + (wordEnd - start)
    if (end > (lines.length === 0 ? indent : start) && width > maxChars) {
      lines.push({ start, end })
      start = cursor
    }
    end = wordEnd
    cursor = wordEnd + 1
  }
  lines.push({ start, end: Math.max(end, start) })
  return lines
}

export interface AgentLogRow {
  readonly index: number
  /** Panel-local box of the row. */
  readonly top: number
  readonly height: number
  readonly lines: readonly AgentLogLine[]
  readonly indent: number
  /** Panel-local top of the row's note, or null. */
  readonly noteTop: number | null
}

export function layoutAgentLog(
  entries: readonly AgentLogEntry[],
  notes: Readonly<Record<number, string>>,
  metrics: AgentLogMetrics,
): readonly AgentLogRow[] {
  const rows: AgentLogRow[] = []
  let top = metrics.rowsTop
  entries.forEach((entry, index) => {
    const lines = wrapAgentLog(entry.text, metrics.maxChars)
    const note = notes[index] !== undefined
    const textHeight = lines.length * metrics.lineHeight
    const height = metrics.rowPadY * 2 + textHeight + (note ? metrics.noteHeight : 0)
    rows.push({ index, top, height, lines, indent: agentLogIndent(entry.text), noteTop: note ? top + metrics.rowPadY + textHeight : null })
    top += height + metrics.rowGap
  })
  return rows
}

/** Characters of a row visible at `frame`: 0 before the row starts, the first character on its start frame. */
export function agentLogCharsAt(frame: number, entryFrame: number, length: number): number {
  if (frame < entryFrame) return 0
  return Math.min(length, Math.floor(((frame - entryFrame) * AGENT_LOG_CHARS_PER_SECOND) / FPS) + 1)
}

/** First frame on which a row's last character is visible. */
export function agentLogCompleteFrame(entryFrame: number, length: number): number {
  return entryFrame + Math.ceil(((length - 1) * FPS) / AGENT_LOG_CHARS_PER_SECOND)
}

/** Absolute rectangle of row `index` of a panel placed at `panel` (used for sidecar anchors). */
export function agentLogRowRect(
  panel: Rect,
  entries: readonly AgentLogEntry[],
  notes: Readonly<Record<number, string>>,
  index: number,
  metrics: AgentLogMetrics = AGENT_LOG_FULL,
): Rect {
  const row = layoutAgentLog(entries, notes, metrics)[index]
  if (!row) throw new RangeError(`The Agent log has no row ${index}.`)
  return { x: panel.x + metrics.rowInset, y: panel.y + row.top, width: panel.width - metrics.rowInset * 2, height: row.height }
}
