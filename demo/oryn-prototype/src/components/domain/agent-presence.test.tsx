import { describe, expect, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'
import { FILM2_DETAIL_LOG, film2WallLog } from '@/data/film2'
import { JOB_0118_CASES } from '@/data/job-0118'
import { AgentCursor } from './agent-cursor'
import { AgentLogPanel } from './agent-log-panel'
import { AGENT_CURSOR_ARC, AGENT_CURSOR_LABEL, agentCursorBox, agentLabelSide } from '@/lib/agent-cursor-geometry'

const panelRect = { x: 960, y: 56, width: 320, height: 664 }
const logAt = (frame: number, extra: Record<string, unknown> = {}) =>
  renderToStaticMarkup(<AgentLogPanel entries={FILM2_DETAIL_LOG} frame={frame} rect={panelRect} {...extra} />)
const text = (html: string): string => html.replace(/<[^>]*>/g, '').replaceAll('&#x27;', "'")

describe('AgentCursor', () => {
  test('is cyan only while executing and ink once stopped', () => {
    const running = renderToStaticMarkup(<AgentCursor x={100} y={100} executing />)
    const stopped = renderToStaticMarkup(<AgentCursor x={100} y={100} executing={false} />)
    expect(running.toUpperCase()).toContain(AGENT_CURSOR_ARC)
    expect(running).toContain('data-agent-cursor="executing"')
    expect(stopped.toUpperCase()).not.toContain(AGENT_CURSOR_ARC)
    expect(stopped).toContain('data-agent-cursor="stopped"')
  })

  test('draws the bot glyph and the exact label, with the arrow tip at the hot spot', () => {
    const html = renderToStaticMarkup(<AgentCursor x={320} y={240} executing phase="hover" />)
    expect(AGENT_CURSOR_LABEL).toBe('Agent \u00b7 Supplier Invoice Reconciler v1.0')
    expect(text(html)).toBe(AGENT_CURSOR_LABEL)
    expect(html).toContain('lucide-bot')
    expect(html).toContain('data-film-cursor="hover"')
    expect(html).toContain('left:320px;top:240px')
  })

  test('a tile cursor carries no film pointer marker and scales about its tip', () => {
    const html = renderToStaticMarkup(<AgentCursor x={20} y={30} executing={false} filmCursor={false} scale={0.25} />)
    expect(html).not.toContain('data-film-cursor')
    expect(html).toContain('transform:scale(0.25)')
  })

  test('the label flips left before it would leave the canvas and its box stays inside it', () => {
    expect(agentLabelSide(900)).toBe('right')
    expect(agentLabelSide(1100)).toBe('left')
    for (const x of [0, 400, 909, 1100, 1270]) {
      const box = agentCursorBox(x, 200, agentLabelSide(x))
      expect(box.x + box.width).toBeLessThanOrEqual(1280 + 14)
      expect(box.x).toBeGreaterThanOrEqual(Math.min(x, 0))
    }
  })
})

describe('AgentLogPanel', () => {
  test('shows no row before its entry starts and types from the start frame at 40 characters a second', () => {
    expect(text(logAt(-1))).toBe('Agent log')
    expect(text(logAt(0))).toBe('Agent log0')
    expect(text(logAt(3))).toBe('Agent log09:00')
    expect(text(logAt(25))).toBe('Agent log09:00:00  \u203a Opened INV-48210 email')
  })

  test('the second row starts on frame 90 and the first stays complete', () => {
    expect(text(logAt(89))).toBe('Agent log09:00:00  \u203a Opened INV-48210 email')
    expect(text(logAt(90))).toBe('Agent log09:00:00  \u203a Opened INV-48210 email0')
  })

  test('the complete log carries the seven exact rows, newest at the bottom, with the wrapped authorization row', () => {
    const html = logAt(719, { notes: { 3: 'Recorded approval \u00b7 Marcus Webb \u00b7 Tier 3' } })
    const rows = [...html.matchAll(/data-agent-log-row="(\d)"/g)].map((match) => match[1])
    expect(rows).toEqual(['1', '2', '3', '4', '5', '6', '7'])
    const body = text(html)
    for (const entry of FILM2_DETAIL_LOG) {
      const words = entry.text.split(' ').filter(Boolean)
      for (const word of words) expect(body).toContain(word)
    }
    expect(body).toContain(`09:00:09  \u2713 Posting authorized for${' '.repeat(10)}INV-48210Recorded approval \u00b7 Marcus Webb \u00b7 Tier 3`)
    const tops = [...html.matchAll(/data-agent-log-row="\d"[^>]*style="[^"]*top:(\d+)px/g)].map((match) => Number(match[1]))
    expect(tops).toEqual([...tops].sort((a, b) => a - b))
  })

  test('a note stays hidden until its row has finished typing', () => {
    const note = { 3: 'Recorded approval' }
    expect(logAt(280, { notes: note })).toContain('visibility:hidden')
    expect(logAt(719, { notes: note })).not.toContain('visibility:hidden')
  })

  test('the caret shows only on the row that is typing', () => {
    expect(logAt(93)).toContain('data-agent-log-caret')
    expect(logAt(719)).not.toContain('data-agent-log-caret')
  })

  test('the highlighted row is the authorization-line anchor only when anchored', () => {
    expect(logAt(719, { highlightRow: 3, anchored: true })).toContain('data-film-anchor="authorization-line"')
    expect(logAt(719, { highlightRow: 3, anchored: true })).toContain('data-film-anchor="agent-log"')
    expect(logAt(719, { highlightRow: 3 })).not.toContain('data-film-anchor')
  })

  test('seeking is a pure function of the frame', () => {
    const frames = [719, 3, 300, 91, 450, 0, 540]
    const first = frames.map((frame) => logAt(frame))
    expect(frames.map((frame) => logAt(frame))).toEqual(first)
    expect(logAt(300)).toBe(first[2] as string)
  })

  test('the compact variant shows the latest three started rows from the same props', () => {
    const wall = film2WallLog(JOB_0118_CASES[9] as (typeof JOB_0118_CASES)[number])
    const entries = wall.map((row, i) => ({ frame: i * 90, text: row }))
    const compact = (frame: number) => text(renderToStaticMarkup(<AgentLogPanel entries={entries} frame={frame} rect={{ x: 0, y: 0, width: 284, height: 60 }} variant="compact" />))
    expect(compact(0)).toBe('0')
    expect(compact(400)).toBe(wall.join(''))
    const four = [...entries, { frame: 360, text: '09:00:09  \u203a Posted' }]
    const html = text(renderToStaticMarkup(<AgentLogPanel entries={four} frame={719} rect={{ x: 0, y: 0, width: 284, height: 60 }} variant="compact" />))
    expect(html).not.toContain('Opened')
    expect(html).toContain('Posted')
    expect(wall[2]).toBe('09:00:06  \u2016 Held \u2014 amount differs from PO')
  })
})
