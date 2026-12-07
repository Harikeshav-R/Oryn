import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { authorClip, formatTimeline } from '../../scripts/author-product-clips'
import { FILM_SURFACES } from '@/app/film-surfaces'
import { FILM2_VALUE } from '@/data/film2'
import { FilmOverlays, parseTimeline, resolveFrame, sampleGeometry, validateTimeline } from '@/film'
import { CLIP_SPECS } from './clip-specs'
import { Film2ValueSurface } from './Film2Value'
import { FILM2_VALUE_ANCHORS, VALUE_CONTEXT, VALUE_HEADLINE, VALUE_TITLE } from './film2-value-layout'
import { VALUE_TEXT, valueAnchorVisible } from './film2-value-model'

const FILE = new URL('../../film/film2/f2-n11-value.timeline.json', import.meta.url)
const spec = CLIP_SPECS.find((candidate) => candidate.clipId === 'f2-n11-value')
if (!spec) throw new Error('f2-n11-value has no clip spec')
const timeline = parseTimeline(JSON.parse(readFileSync(FILE, 'utf8')))
const FRAMES = Array.from({ length: 180 }, (_, frame) => frame)
const NAMES = ['value-view', 'manual-hours', 'review-hours', 'posted-bills-check']
const ORACLE = {
  headline: '63 hours a week of matching → ~6 hours of review',
  check: 'Every posted bill checked',
} as const
const render = (frame: number): string => renderToStaticMarkup(createElement(Film2ValueSurface, { resolved: resolveFrame(timeline, frame) }))
const cache = new Map<number, string>()
const screen = (frame: number): string => {
  let html = cache.get(frame)
  if (html === undefined) {
    html = render(frame)
    cache.set(frame, html)
  }
  return html
}
const text = (html: string): string => html.replace(/<[^>]*>/g, '').replaceAll('&#x27;', "'").replaceAll('&amp;', '&')
const tagOf = (html: string, name: string): string => {
  const marker = html.indexOf(`data-film-anchor="${name}"`)
  if (marker === -1) throw new Error(`no element for anchor ${name}`)
  return html.slice(html.lastIndexOf('<', marker), html.indexOf('>', marker) + 1)
}
function elementOf(html: string, name: string): string {
  const open = tagOf(html, name)
  const start = html.indexOf(open)
  const tag = /^<(\w+)/.exec(open)?.[1]
  if (!tag) throw new Error(`invalid anchor ${name}`)
  const pattern = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'g')
  pattern.lastIndex = start
  let depth = 0
  for (let match = pattern.exec(html); match; match = pattern.exec(html)) {
    depth += match[1] ? -1 : match[0].endsWith('/>') ? 0 : 1
    if (depth === 0) return html.slice(start, pattern.lastIndex)
  }
  throw new Error(`element ${name} is not closed`)
}

describe('f2-n11-value', () => {
  test('registers the value surface and matches its authored timeline', () => {
    expect(FILM_SURFACES['film2/f2-n11-value']).toBe(Film2ValueSurface)
    expect(validateTimeline(timeline)).toEqual([])
    expect(readFileSync(FILE, 'utf8')).toBe(formatTimeline(authorClip(spec)))
    expect(timeline.durationFrames).toBe(180)
    expect(timeline.filmStartFrame).toBe(6360)
    expect(timeline.scene).toBe('N11')
    expect(FRAMES.map((frame) => spec.entryAt(frame)).every((entry) => entry === 'S-1101')).toBe(true)
  })

  test('uses the exact storyboard strings and derives the headline from weekly values', () => {
    expect(VALUE_TEXT.headline).toBe(ORACLE.headline)
    expect(VALUE_TEXT.check).toBe(ORACLE.check)
    expect(VALUE_TEXT.headline).toBe(`${FILM2_VALUE.manualHoursPerWeek} ${VALUE_TEXT.manualCaption} → ~${FILM2_VALUE.reviewHoursPerWeekApprox} ${VALUE_TEXT.reviewCaption}`)
    expect(VALUE_TEXT.manual).toBe(String(FILM2_VALUE.manualHoursPerWeek))
    expect(VALUE_TEXT.review).toBe(`~${FILM2_VALUE.reviewHoursPerWeekApprox}`)
  })

  test('reveals weekly value and bill checking at their storyboard frames without duplicating the headline', () => {
    for (const frame of FRAMES) {
      const html = screen(frame)
      const manual = text(elementOf(html, 'manual-hours'))
      const review = text(elementOf(html, 'review-hours'))
      const check = text(elementOf(html, 'posted-bills-check'))
      expect(manual).toBe(`${VALUE_TEXT.manual}${VALUE_TEXT.manualCaption}`)
      expect(review).toBe(frame < 60 ? '' : `${VALUE_TEXT.review}${VALUE_TEXT.reviewCaption}`)
      expect(check).toBe(frame < 120 ? '' : ORACLE.check)
      expect(html.split(ORACLE.headline).length - 1).toBe(frame < 60 ? 0 : 1)
      expect(text(html).includes(ORACLE.check)).toBe(frame >= 120)
    }
  })

  test('keeps authored anchor and text geometry above the caption strip', () => {
    expect(Object.keys(timeline.anchors).sort()).toEqual([...NAMES].sort())
    expect(Object.keys(FILM2_VALUE_ANCHORS).sort()).toEqual([...NAMES].sort())
    for (const name of NAMES) {
      expect(name).toMatch(/^[a-z]+(-[a-z0-9]+)*$/)
      expect(timeline.anchors[name]?.rect).toEqual(FILM2_VALUE_ANCHORS[name])
    }
    for (const rect of [...Object.values(FILM2_VALUE_ANCHORS), VALUE_TITLE, VALUE_CONTEXT, VALUE_HEADLINE]) {
      expect(rect.x).toBeGreaterThanOrEqual(0)
      expect(rect.y).toBeGreaterThanOrEqual(0)
      expect(rect.width).toBeGreaterThan(0)
      expect(rect.height).toBeGreaterThan(0)
      expect(rect.x + rect.width).toBeLessThanOrEqual(1280)
      expect(rect.y + rect.height).toBeLessThanOrEqual(600)
    }
    for (const frame of FRAMES) {
      const html = screen(frame)
      const geometry = sampleGeometry(timeline, frame)
      for (const name of NAMES) {
        const rect = FILM2_VALUE_ANCHORS[name]
        if (!rect) throw new Error(`missing anchor ${name}`)
        const tag = tagOf(html, name)
        expect(html.split(`data-film-anchor="${name}"`).length - 1).toBe(1)
        expect(valueAnchorVisible(name, frame)).toBe(true)
        expect(tag).not.toMatch(/display:\s*none/)
        expect(geometry.anchors[name]?.rect).toEqual(rect)
        for (const [property, value] of Object.entries({ left: rect.x, top: rect.y, width: rect.width, height: rect.height })) {
          expect(tag).toContain(`${property}:${value}px`)
        }
      }
    }
  })

  test('has no cursor, overlays, cyan, scaling or forbidden material on any frame', () => {
    expect(timeline.events.filter((event) => event.type === 'cursor' || event.type === 'camera' || event.type === 'overlay')).toEqual([])
    for (const frame of FRAMES) {
      const resolved = resolveFrame(timeline, frame)
      const overlay = renderToStaticMarkup(createElement(FilmOverlays, { view: resolved.view }))
      const html = screen(frame)
      expect(resolved.view.cursor.visible).toBe(false)
      expect(resolved.view.outlines).toEqual([])
      expect(resolved.view.overlays).toEqual({})
      expect(overlay).not.toContain('data-film-cursor')
      expect(html).not.toMatch(/data-film-cursor|transform|scale\(|zoom|2fd8ff|--arc|arc-mark|cyan/i)
      const searchable = html.replace(/\s+src="[^"]*"/g, '')
      expect(searchable).not.toMatch(/INC-0042|INC-0051|INV-48231|INV-4930x|Kestrel|Elena|AP-RULE-009|AP-RULE-017|handling|manually completed|JOB-0118|prototype|mock|fixture/i)
      expect(searchable).not.toMatch(/illustrative|estimate|disclosure|measured|\b214\b|\b196\b|38\s*min|~32|\b(?:15|2|1)\s+(?:bills|invoices|items|cases|posted|failed|escalated)\b/i)
    }
  })

  test('forward, reverse and shuffled seeks produce identical markup and views', () => {
    const renderFrame = (frame: number): string => `${JSON.stringify(resolveFrame(timeline, frame))}|${render(frame)}`
    const forward = new Map(FRAMES.map((frame) => [frame, renderFrame(frame)]))
    let seed = 20261206
    const shuffled = [...FRAMES]
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      const j = seed % (i + 1)
      ;[shuffled[i], shuffled[j]] = [shuffled[j] as number, shuffled[i] as number]
    }
    for (const frame of [...FRAMES].reverse().concat(shuffled)) expect(renderFrame(frame)).toBe(forward.get(frame) as string)
  })
})
