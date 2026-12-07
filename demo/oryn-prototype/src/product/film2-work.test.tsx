import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { FILM_SURFACES } from '@/app/film-surfaces'
import { centsOrDash, workRecord } from '@/data/work-records'
import { FilmOverlays, parseTimeline, resolveFrame, sampleGeometry, validateTimeline } from '@/film'
import type { Rect } from '@/film'
import { FILM2_WORK_ANCHORS, WORK_INBOX_ROWS, WORK_INBOX_TARGET_ROW, WORK_POST_BUTTON } from './film2-work-layout'
import { WORK_TEXT, workAnchorVisible } from './film2-work-model'

const timeline = parseTimeline(JSON.parse(readFileSync(new URL('../../film/film2/f2-n2-work.timeline.json', import.meta.url), 'utf8')))
const Surface = FILM_SURFACES['film2/f2-n2-work']
if (!Surface) throw new Error('Missing f2-n2-work surface')
const frames = Array.from({ length: 480 }, (_, frame) => frame)
const names = ['work-email', 'work-po', 'work-invoice', 'work-tracker', 'work-tracker-status']
const render = (frame: number): string => renderToStaticMarkup(createElement(Surface, { resolved: resolveFrame(timeline, frame) }))
const cache = new Map<number, string>()
const screen = (frame: number): string => {
  let html = cache.get(frame)
  if (html === undefined) { html = render(frame); cache.set(frame, html) }
  return html
}
const text = (html: string): string => html.replace(/<[^>]*>/g, '').replaceAll('&#x27;', "'").replaceAll('&amp;', '&')
const tagOf = (html: string, name: string): string => {
  const marker = html.indexOf(`data-film-anchor="${name}"`)
  if (marker < 0) throw new Error(`Missing anchor ${name}`)
  return html.slice(html.lastIndexOf('<', marker), html.indexOf('>', marker) + 1)
}
function elementOf(html: string, name: string): string {
  const open = tagOf(html, name)
  const start = html.indexOf(open)
  const tag = /^<(\w+)/.exec(open)?.[1]
  if (!tag) throw new Error(`Invalid anchor ${name}`)
  const pattern = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'g')
  pattern.lastIndex = start
  let depth = 0
  for (let match = pattern.exec(html); match; match = pattern.exec(html)) {
    depth += match[1] ? -1 : match[0].endsWith('/>') ? 0 : 1
    if (depth === 0) return html.slice(start, pattern.lastIndex)
  }
  throw new Error(`Unclosed anchor ${name}`)
}
const inside = (rect: Rect, x: number, y: number): boolean => x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height
const rectOf = (tag: string): Rect => {
  const style = /style="([^"]*)"/.exec(tag)?.[1] ?? ''
  const value = (name: string): number => {
    const match = new RegExp(`(?:^|;)${name}:(-?\\d+(?:\\.\\d+)?)px`).exec(style)
    if (!match) throw new Error(`Missing ${name} in ${tag}`)
    return Number(match[1])
  }
  return { x: value('left'), y: value('top'), width: value('width'), height: value('height') }
}

describe('f2-n2-work', () => {
  test('shows the F2-SC-06 record and equal totals', () => {
    const record = workRecord('INV-48210')
    expect([record.id, record.supplier, record.po, centsOrDash(record.totalCents)]).toEqual(['INV-48210', 'Brightwater Industrial', 'PO-1031', '$6,240.00'])
    if (record.po === null) throw new Error('Work record has no PO')
    expect(centsOrDash(record.poTotalCents)).toBe(centsOrDash(record.totalCents))
    const email = text(elementOf(screen(30), 'work-email'))
    for (const value of [record.id, record.supplier, record.po, centsOrDash(record.totalCents)]) expect(email).toContain(value)
    expect(text(elementOf(screen(120), 'work-po'))).toContain(centsOrDash(record.poTotalCents))
    expect(text(elementOf(screen(120), 'work-invoice'))).toContain(centsOrDash(record.totalCents))
    expect(text(screen(240))).toContain(WORK_TEXT.trackerTitle)
    for (const frame of [240, 479]) expect(text(screen(frame))).toContain(WORK_TEXT.trackerCellAddress)
    expect(WORK_TEXT.trackerCellAddress).toBe('E3')
    expect(text(elementOf(screen(269), 'work-invoice'))).toContain(WORK_TEXT.postButton)
    expect(text(elementOf(screen(270), 'work-invoice'))).toContain(WORK_TEXT.posted)
  })

  test('opens, compares, posts and types in storyboard order', () => {
    const first = (predicate: (frame: number) => boolean): number => frames.find(predicate) ?? -1
    expect(first((frame) => text(elementOf(screen(frame), 'work-email')).includes(WORK_TEXT.attachment))).toBe(30)
    expect(first((frame) => text(elementOf(screen(frame), 'work-po')).includes(WORK_TEXT.poTitle))).toBe(120)
    expect(first((frame) => text(elementOf(screen(frame), 'work-invoice')).includes(WORK_TEXT.match))).toBe(210)
    expect(first((frame) => text(elementOf(screen(frame), 'work-invoice')).includes(WORK_TEXT.posted))).toBe(270)
    expect(first((frame) => text(elementOf(screen(frame), 'work-tracker-status')).includes(WORK_TEXT.trackerStatus[0] as string))).toBe(336)
    for (let frame = 345; frame < 480; frame += 1) expect(text(elementOf(screen(frame), 'work-tracker-status'))).toBe(WORK_TEXT.trackerStatus)
  })

  test('anchor rectangles and visibility agree with timeline on every frame', () => {
    expect(validateTimeline(timeline)).toEqual([])
    expect(Object.keys(timeline.anchors).sort()).toEqual([...names].sort())
    for (const name of names) {
      expect(name).toMatch(/^[a-z]+(-[a-z0-9]+)*$/)
      expect(timeline.anchors[name]?.rect).toEqual(FILM2_WORK_ANCHORS[name])
    }
    for (const frame of frames) {
      const html = screen(frame)
      const view = resolveFrame(timeline, frame).view
      for (const name of names) {
        expect(html.split(`data-film-anchor="${name}"`).length - 1).toBe(1)
        const tag = tagOf(html, name)
        const visible = workAnchorVisible(name, frame)
        expect(!/display:\s*none/.test(tag)).toBe(visible)
        expect(view.overlays[`anchor:${name}`] !== false).toBe(visible)
        if (!visible) expect(text(elementOf(html, name))).toBe('')
        else {
          const local = rectOf(tag)
          const parent = FILM2_WORK_ANCHORS['work-tracker']!
          const actual = name === 'work-tracker-status' ? { ...local, x: local.x + parent.x, y: local.y + parent.y } : local
          expect(actual).toEqual(timeline.anchors[name]!.rect)
        }
      }
    }
  })

  test('Priya’s ink pointer appears only through frame 359 and clicks its targets', () => {
    for (const frame of frames) {
      const view = resolveFrame(timeline, frame).view
      const cursor = sampleGeometry(timeline, frame).cursor
      const html = renderToStaticMarkup(createElement(FilmOverlays, { view }))
      expect(cursor.visible).toBe(frame < 360)
      expect(html.includes('data-film-cursor=')).toBe(frame < 360)
      expect(html.includes(`data-film-cursor-label="${WORK_TEXT.person.first}"`)).toBe(frame < 360)
      expect(html).not.toMatch(/2fd8ff|--arc|arc-mark|data-agent-cursor/i)
      if (frame < 360) { expect(html).toContain('fill="#000"'); expect(view.overlays[`human:label:${WORK_TEXT.person.first}`]).toBe(true) }
    }
    const targets: readonly [number, Rect][] = [
      [30, WORK_INBOX_ROWS[WORK_INBOX_TARGET_ROW]!], [150, FILM2_WORK_ANCHORS['work-po']!],
      [210, FILM2_WORK_ANCHORS['work-invoice']!], [270, WORK_POST_BUTTON], [330, FILM2_WORK_ANCHORS['work-tracker-status']!],
    ]
    expect(timeline.events.filter((event) => event.type === 'cursor' && event.click).map((event) => event.type === 'cursor' && event.frame + event.duration)).toEqual(targets.map(([frame]) => frame))
    for (const [frame, rect] of targets) {
      const cursor = sampleGeometry(timeline, frame).cursor
      expect(inside(rect, cursor.x as number, cursor.y as number)).toBe(true)
    }
  })

  test('all frames exclude forbidden content, surface pointers, scaling and cyan', () => {
    for (const frame of frames) {
      const html = screen(frame).replace(/\s+src="[^"]*"/g, '')
      expect(html).not.toMatch(/INC-0042|INC-0051|INV-48231|INV-4930\d|Kestrel|Elena|AP-RULE-009|AP-RULE-017|handling|manually completed|JOB-0118|prototype|mock|fixture|agent|data-film-cursor|transform|scale\(|zoom|2fd8ff|--arc|arc-mark/i)
      expect(html).not.toMatch(/\b(?:214|196|15|2|1)\s+(?:bills|invoices|posted|exceptions|escalations|failed)\b/i)
    }
  })

  test('forward, reverse and seeded shuffled seeks produce identical markup', () => {
    for (const frame of frames) screen(frame)
    const shuffled = [...frames]
    let seed = 20261206
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      const j = seed % (i + 1)
      ;[shuffled[i], shuffled[j]] = [shuffled[j] as number, shuffled[i] as number]
    }
    for (const frame of [...frames].reverse().concat(shuffled)) expect(render(frame)).toBe(screen(frame))
  })
})
