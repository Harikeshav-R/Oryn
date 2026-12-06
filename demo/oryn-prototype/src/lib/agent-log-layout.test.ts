import { describe, expect, test } from 'bun:test'
import { FILM2_DETAIL_LOG } from '@/data/film2'
import {
  AGENT_LOG_COMPACT,
  AGENT_LOG_FULL,
  agentLogCharsAt,
  agentLogCompleteFrame,
  agentLogIndent,
  agentLogRowRect,
  layoutAgentLog,
  wrapAgentLog,
} from './agent-log-layout'

const rendered = (text: string, maxChars: number): string[] =>
  wrapAgentLog(text, maxChars).map((line, i) => `${i === 0 ? '' : ' '.repeat(agentLogIndent(text))}${text.slice(line.start, line.end)}`)

describe('agent log wrapping', () => {
  test('keeps the timestamp and glyph on the first line and indents continuations by the timestamp lead', () => {
    expect(rendered(FILM2_DETAIL_LOG[3].text, 38)).toEqual(['09:00:09  \u2713 Posting authorized for', '          INV-48210'])
  })

  test('every Film 2 detail row that fits one line stays on one line, and no line exceeds the column', () => {
    for (const entry of FILM2_DETAIL_LOG) {
      for (const line of rendered(entry.text, AGENT_LOG_FULL.maxChars)) expect(line.length).toBeLessThanOrEqual(AGENT_LOG_FULL.maxChars)
    }
    expect(wrapAgentLog(FILM2_DETAIL_LOG[0].text, AGENT_LOG_FULL.maxChars)).toHaveLength(1)
    expect(wrapAgentLog(FILM2_DETAIL_LOG[2].text, AGENT_LOG_FULL.maxChars)).toHaveLength(1)
  })

  test('wrapped lines cover the text with only the dropped break spaces missing', () => {
    const text = FILM2_DETAIL_LOG[3].text
    const lines = wrapAgentLog(text, 30)
    expect(lines.map((line) => text.slice(line.start, line.end)).join(' ')).toBe(text)
  })

  test('a word longer than the column is kept whole', () => {
    expect(rendered('09:00:00  \u203a averyveryverylongunbreakableword', 20)).toEqual(['09:00:00  \u203a', '          averyveryverylongunbreakableword'])
  })
})

describe('agent log typing', () => {
  test('types 40 characters per second from the start frame, first character on the start frame', () => {
    expect(agentLogCharsAt(89, 90, 34)).toBe(0)
    expect(agentLogCharsAt(90, 90, 34)).toBe(1)
    expect(agentLogCharsAt(93, 90, 34)).toBe(5)
    expect(agentLogCharsAt(120, 90, 34)).toBe(34)
    expect(agentLogCharsAt(719, 90, 34)).toBe(34)
  })

  test('completes on the frame the last character appears', () => {
    for (const entry of FILM2_DETAIL_LOG) {
      const done = agentLogCompleteFrame(entry.frame, entry.text.length)
      expect(agentLogCharsAt(done, entry.frame, entry.text.length)).toBe(entry.text.length)
      expect(agentLogCharsAt(done - 1, entry.frame, entry.text.length)).toBeLessThan(entry.text.length)
    }
  })

  test('each detail row finishes before the next one starts', () => {
    FILM2_DETAIL_LOG.slice(0, -1).forEach((entry, i) => {
      expect(agentLogCompleteFrame(entry.frame, entry.text.length)).toBeLessThan((FILM2_DETAIL_LOG[i + 1] as (typeof FILM2_DETAIL_LOG)[number]).frame)
    })
  })
})

describe('agent log layout', () => {
  const notes = { 3: 'Recorded approval' }
  const panel = { x: 960, y: 56, width: 320, height: 664 }

  test('rows stack in order without overlap and reserve their note height from the first frame', () => {
    const rows = layoutAgentLog(FILM2_DETAIL_LOG, notes, AGENT_LOG_FULL)
    rows.slice(1).forEach((row, i) => expect(row.top).toBe((rows[i] as (typeof rows)[number]).top + (rows[i] as (typeof rows)[number]).height + AGENT_LOG_FULL.rowGap))
    expect(rows[3]?.height).toBe(AGENT_LOG_FULL.rowPadY * 2 + 2 * AGENT_LOG_FULL.lineHeight + AGENT_LOG_FULL.noteHeight)
    expect(rows[3]?.noteTop).not.toBeNull()
  })

  test('the full variant keeps every row inside the panel above the caption strip (y 600)', () => {
    const last = layoutAgentLog(FILM2_DETAIL_LOG, notes, AGENT_LOG_FULL).at(-1)
    expect(panel.y + (last?.top ?? 0) + (last?.height ?? 0)).toBeLessThanOrEqual(600)
  })

  test('the absolute row rectangle is the panel origin plus the row box', () => {
    expect(agentLogRowRect(panel, FILM2_DETAIL_LOG, notes, 3)).toEqual({ x: 968, y: 216, width: 304, height: 66 })
    expect(() => agentLogRowRect(panel, FILM2_DETAIL_LOG, notes, 9)).toThrow('no row 9')
  })

  test('the compact variant is smaller than the full one', () => {
    expect(AGENT_LOG_COMPACT.lineHeight).toBeLessThan(AGENT_LOG_FULL.lineHeight)
    expect(AGENT_LOG_COMPACT.rowsTop).toBeLessThan(AGENT_LOG_FULL.rowsTop)
  })
})
