import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { authorClip, formatTimeline } from '../../scripts/author-product-clips'
import { FILM_SURFACES } from '@/app/film-surfaces'
import { agentCursorBox, agentLabelSide } from '@/lib/agent-cursor-geometry'
import { FILM2_DETAIL_LOG } from '@/data/film2'
import { FilmOverlays, parseTimeline, resolveFrame, sampleGeometry, validateTimeline } from '@/film'
import type { Rect } from '@/film'
import { CLIP_SPECS } from './clip-specs'
import { FILM2_DETAIL_SEAM, FILM2_DETAIL_SEAM_CURSOR, film2DetailModelAt } from './film2-detail-model'
import { Film2AgentDetailSurface, Film2AgentDetailWindow } from './Film2AgentDetail'
import { FILM2_DETAIL_ANCHORS, FILM2_DETAIL_FRAMES, FILM2_DETAIL_POINTS } from './film2-detail-layout'

const FILE = new URL('../../film/film2/f2-n6-agent-detail.timeline.json', import.meta.url)
const spec = CLIP_SPECS.find((candidate) => candidate.clipId === 'f2-n6-agent-detail')
if (!spec) throw new Error('f2-n6-agent-detail has no clip spec')
const timeline = parseTimeline(JSON.parse(readFileSync(FILE, 'utf8')))
const at = (frame: number) => resolveFrame(timeline, frame)
const surface = (frame: number): string => renderToStaticMarkup(createElement(Film2AgentDetailSurface, { resolved: at(frame) }))
const overlay = (frame: number): string => renderToStaticMarkup(createElement(FilmOverlays, { view: at(frame).view }))
const text = (html: string): string => html.replace(/<[^>]*>/g, '').replaceAll('&#x27;', "'").replaceAll('&amp;', '&')
const inside = (rect: Rect, x: number | null, y: number | null): boolean => x !== null && y !== null && x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height

describe('f2-n6-agent-detail clip', () => {
  test('the registered surface is the Film 2 detail window and the committed timeline is the authored one', () => {
    expect(FILM_SURFACES['film2/f2-n6-agent-detail']).toBe(Film2AgentDetailSurface)
    expect(validateTimeline(timeline)).toEqual([])
    expect(readFileSync(FILE, 'utf8')).toBe(formatTimeline(authorClip(spec)))
    expect(timeline.durationFrames).toBe(720)
    expect(timeline.filmStartFrame).toBe(2880)
  })

  test('declares every F2-SC-01 anchor, with essential content above the caption strip', () => {
    expect(Object.keys(timeline.anchors).sort()).toEqual([
      'agent-cursor', 'agent-log', 'authorization-line', 'bill-amount', 'bill-reference', 'detail-window', 'invoice-email', 'invoice-number', 'po-number', 'po-total', 'submit-bill',
    ])
    for (const [name, rect] of Object.entries(FILM2_DETAIL_ANCHORS)) {
      expect(name).toMatch(/^[a-z]+(-[a-z]+)*$/)
      if (name !== 'detail-window' && name !== 'agent-log') expect(rect.y + rect.height).toBeLessThanOrEqual(600)
    }
    expect(Object.keys(timeline.anchors).every((name) => !!FILM2_DETAIL_ANCHORS[name])).toBe(true)
  })

  test('each pointer stop lands inside the anchor the storyboard names', () => {
    const tip = (frame: number) => sampleGeometry(timeline, frame).cursor
    const rect = (name: string) => timeline.anchors[name]?.rect as Rect
    expect(inside(rect('invoice-email'), tip(40).x, tip(40).y)).toBe(true)
    expect(inside(rect('invoice-number'), tip(89).x, tip(89).y)).toBe(true)
    expect(inside(rect('po-number'), tip(150).x, tip(150).y)).toBe(true)
    expect(inside(rect('po-total'), tip(230).x, tip(230).y)).toBe(true)
    expect([tip(330).x, tip(330).y]).toEqual([...FILM2_DETAIL_POINTS.authorization])
    expect(inside(rect('bill-reference'), tip(400).x, tip(400).y)).toBe(true)
    expect(inside(rect('bill-amount'), tip(500).x, tip(500).y)).toBe(true)
    expect(inside(rect('submit-bill'), tip(545).x, tip(545).y)).toBe(true)
    expect(inside(rect('submit-bill'), tip(719).x, tip(719).y)).toBe(true)
  })

  test('the Agent log rows are the F2-DAT-05 script, typed from frames 0/90/180/270/360/450/540', () => {
    expect(FILM2_DETAIL_LOG.map((entry) => entry.frame)).toEqual([0, 90, 180, 270, 360, 450, 540])
    const final = text(surface(719))
    expect(final).toContain('09:00:00  \u203a Opened INV-48210 email')
    expect(final).toContain('09:00:03  \u203a Found PO-1031')
    expect(final).toContain('09:00:06  \u2713 Invoice and PO: $6,240.00')
    expect(final).toContain(`09:00:09  \u2713 Posting authorized for${' '.repeat(10)}INV-48210`)
    expect(final).toContain('09:00:12  \u203a Entered INV-48210')
    expect(final).toContain('09:00:15  \u203a Entered $6,240.00')
    expect(final).toContain('09:00:18  \u203a Submitted bill')
    expect(text(surface(89))).not.toContain('Found PO-1031')
    expect(text(surface(90))).toContain('Found PO-1031'.slice(0, 1))
  })

  test('types the reference and then the amount at about 18 characters a second, in order', () => {
    const view = (frame: number, target: string) => at(frame).view.texts[target]
    expect(view(359, 'bill-reference')).toBeUndefined()
    expect(view(360, 'bill-reference')?.text).toBe('I')
    expect(view(372, 'bill-reference')?.complete).toBe(false)
    expect(view(373, 'bill-reference')?.text).toBe('INV-48210')
    expect(view(449, 'bill-amount')).toBeUndefined()
    expect(view(450, 'bill-amount')?.text).toBe('$')
    expect(view(462, 'bill-amount')?.complete).toBe(false)
    expect(view(463, 'bill-amount')?.text).toBe('$6,240.00')
    for (const [target, start] of [['bill-reference', 360], ['bill-amount', 450]] as const) {
      let done = start
      while (at(done).view.texts[target]?.complete !== true) done += 1
      const rate = (9 - 1) / ((done - start) / 30)
      expect(rate).toBeGreaterThan(17)
      expect(rate).toBeLessThan(19.5)
    }
    expect(at(719).view.texts['bill-reference']?.caret).toBe(false)
    expect(at(719).view.texts['bill-amount']?.caret).toBe(false)
  })

  test('posting is authorized by the recorded approval before Submit exists, and Submit is gated until then', () => {
    const before = surface(FILM2_DETAIL_FRAMES.authorization - 1)
    expect(before).toContain('Awaiting posting authorization')
    expect(FILM2_DETAIL_FRAMES.authorization).toBe(303)
    expect(before).toContain('aria-disabled="true"')
    const authorized = surface(FILM2_DETAIL_FRAMES.authorization + 40)
    expect(authorized).toContain('data-authorization="recorded"')
    expect(authorized).not.toContain('aria-disabled="true"')
    expect(text(surface(719))).toContain('Recorded approval \u00b7 Marcus Webb \u00b7 Tier 3')
    const submit = timeline.events.find((event) => event.type === 'action' && event.action.type === 'AGENT_SUBMIT')
    expect(submit?.frame).toBe(FILM2_DETAIL_FRAMES.submit)
    expect(FILM2_DETAIL_FRAMES.submit).toBeGreaterThan(FILM2_DETAIL_FRAMES.authorization)
    expect(at(FILM2_DETAIL_FRAMES.submit - 1).state.ui.app.agentRun.status).toBe('matched')
    expect(at(FILM2_DETAIL_FRAMES.submit).state.ui.app.agentRun.status).toBe('submitted')
  })

  test('a submitted bill is never called verified', () => {
    const html = surface(719)
    expect(html).toContain('Submitted \u00b7 Not yet verified')
    expect(html).not.toMatch(/Outcome Verified|Verified Complete|Posted successfully/)
    expect(text(html)).not.toContain('Verified')
    expect(text(surface(560))).toContain('Not yet verified')
    const statusTag = (frame: number): string => /<div[^>]*>(?=<svg data-ring)/.exec(surface(frame))?.[0] ?? ''
    expect(statusTag(FILM2_DETAIL_FRAMES.submit - 1)).toContain('display:none')
    expect(statusTag(FILM2_DETAIL_FRAMES.submit)).not.toContain('display:none')
  })

  test('never says prototype, mock or fixture on any frame', () => {
    // Asset URLs are build paths, not UI strings: only text, labels and attributes the viewer can read are checked.
    for (let frame = 0; frame < 720; frame += 6) expect(`${surface(frame)}${overlay(frame)}`.replace(/src="[^"]*"/g, '')).not.toMatch(/prototype|mock|fixture/i)
  })

  test('uses cyan only while the run executes: bar dot, cursor arrow and pill', () => {
    for (let frame = 0; frame < 720; frame += 3) {
      const executing = frame < FILM2_DETAIL_FRAMES.runEnd
      expect(surface(frame).includes('bg-arc')).toBe(executing)
      expect(overlay(frame).toUpperCase().includes('#2FD8FF')).toBe(executing)
      expect(overlay(frame).includes('data-agent-cursor="executing"')).toBe(executing)
    }
    expect(overlay(719)).toContain('data-agent-cursor="stopped"')
    expect(text(surface(719))).toContain('Idle')
    expect(text(surface(560))).toContain('Running')
  })

  test('draws the Film 2 agent cursor, never the human arrow or the first film pointer', () => {
    const html = overlay(100)
    expect(html).toContain('data-agent-cursor')
    expect(html).toContain('Agent \u00b7 Supplier Invoice Reconciler v1.0')
    expect(html).not.toContain('fill="#000"')
    expect(html).not.toContain('data-pointer-style')
  })
})

describe('frame 719 is the wall seam', () => {
  test('the state at frame 719 is exactly FILM2_DETAIL_SEAM, so the wall can reproduce it from the exported model', () => {
    expect(film2DetailModelAt(at(719))).toEqual(FILM2_DETAIL_SEAM)
    expect(FILM2_DETAIL_SEAM.frame).toBe(719)
    const fromClip = renderToStaticMarkup(createElement(Film2AgentDetailWindow, { model: film2DetailModelAt(at(719)) }))
    expect(renderToStaticMarkup(createElement(Film2AgentDetailWindow, { model: FILM2_DETAIL_SEAM }))).toBe(fromClip)
  })

  test('every frame from the run end to the last renders the same window: the seam is settled', () => {
    const settled = surface(719)
    for (const frame of [FILM2_DETAIL_FRAMES.runEnd, 600, 630, 660, 700, 718]) expect(surface(frame)).toBe(settled)
  })

  test('the cursor idles on Submit at the seam: ink, at the Submit tip, with the declared agent-cursor box', () => {
    const view = at(719).view
    expect(view.cursor.x).toBe(FILM2_DETAIL_SEAM_CURSOR.x)
    expect(view.cursor.y).toBe(FILM2_DETAIL_SEAM_CURSOR.y)
    expect(view.cursor.alpha).toBe(FILM2_DETAIL_SEAM_CURSOR.alpha)
    expect(view.overlays['agent:running']).toBe(false)
    expect(FILM2_DETAIL_SEAM_CURSOR.executing).toBe(false)
    expect(inside(timeline.anchors['submit-bill']?.rect as Rect, view.cursor.x, view.cursor.y)).toBe(true)
    expect(FILM2_DETAIL_ANCHORS['agent-cursor']).toEqual(agentCursorBox(view.cursor.x ?? 0, view.cursor.y ?? 0, agentLabelSide(view.cursor.x ?? 0)))
    expect(sampleGeometry(timeline, 719).anchors['agent-cursor']?.rect).toEqual(FILM2_DETAIL_ANCHORS['agent-cursor'])
    expect(sampleGeometry(timeline, FILM2_DETAIL_FRAMES.submit - 1).anchors['agent-cursor']?.rect).toBeNull()
  })

  test('the window shows the whole run: both fields, the submitted state and the complete Agent log', () => {
    const html = text(renderToStaticMarkup(createElement(Film2AgentDetailWindow, { model: FILM2_DETAIL_SEAM })))
    expect(html).toContain('INV-48210')
    expect(html).toContain('$6,240.00')
    expect(html).toContain('Submitted \u00b7 Not yet verified')
    expect(html).toContain('Brightwater Industrial')
    expect(html).toContain('PO-1031')
    expect(html).toContain('Submit')
    expect(html).toContain('Agent log')
  })
})

describe('determinism', () => {
  test('forward, reverse and shuffled seeks give identical state, pointer and markup', () => {
    const frames = Array.from({ length: 720 }, (_, i) => i).filter((frame) => frame % 5 === 0 || frame === 719)
    const sample = (frame: number): string => `${JSON.stringify(at(frame))}|${surface(frame)}|${overlay(frame)}`
    const forward = new Map(frames.map((frame) => [frame, sample(frame)]))
    let seed = 20261206
    const shuffled = [...frames]
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      const j = seed % (i + 1)
      ;[shuffled[i], shuffled[j]] = [shuffled[j] as number, shuffled[i] as number]
    }
    for (const frame of [...frames].reverse()) expect(sample(frame)).toBe(forward.get(frame) as string)
    for (const frame of shuffled) expect(sample(frame)).toBe(forward.get(frame) as string)
  })
})
