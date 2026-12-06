import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { authorClip, formatTimeline } from '../../scripts/author-product-clips'
import { FilmOverlays, parseTimeline, resolveFrame, sampleGeometry, validateTimeline } from '@/film'
import type { Rect } from '@/film'
import { CLIP_SPECS } from './clip-specs'
import { Film2HealSurface } from './Film2Heal'
import { FILM2_HEAL_ANCHORS, HEAL_CORRECTION_CARD } from './film2-heal-layout'
import { HEAL_ANCHOR_WINDOWS, HEAL_TEXT, healAnchorVisible } from './film2-heal-model'

const FILE = new URL('../../film/film2/f2-n9-heal.timeline.json', import.meta.url)
const spec = CLIP_SPECS.find((candidate) => candidate.clipId === 'f2-n9-heal')
if (!spec) throw new Error('f2-n9-heal has no clip spec')
const timeline = parseTimeline(JSON.parse(readFileSync(FILE, 'utf8')))
const FRAMES = Array.from({ length: 660 }, (_, i) => i)
const NAMES = ['reference-no-old', 'primary-information-tab', 'supplier-invoice-field', 'agent-stop-message', 'incident-id', 'affected-invoices', 'correction-field', 'repair-diff', 'regression-results', 'marcus-approval', 'agent-resume']
const cache = new Map<number, string>()
const render = (frame: number): string => renderToStaticMarkup(createElement(Film2HealSurface, { resolved: resolveFrame(timeline, frame) }))
const screen = (frame: number): string => {
  let html = cache.get(frame)
  if (html === undefined) {
    html = render(frame)
    cache.set(frame, html)
  }
  return html
}
const overlay = (frame: number): string => renderToStaticMarkup(createElement(FilmOverlays, { view: resolveFrame(timeline, frame).view }))
const tagOf = (html: string, name: string): string => {
  const marker = html.indexOf(`data-film-anchor="${name}"`)
  if (marker === -1) throw new Error(`no element for anchor ${name}`)
  return html.slice(html.lastIndexOf('<', marker), html.indexOf('>', marker) + 1)
}
const anchorShown = (html: string, name: string): boolean => !/display:\s*none/.test(tagOf(html, name))
const inside = (rect: Rect, x: number, y: number): boolean => x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height
const overlaps = (a: Rect, b: Rect): boolean => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height
const rect = (name: string): Rect => {
  const value = FILM2_HEAL_ANCHORS[name]
  if (!value) throw new Error(`missing anchor ${name}`)
  return value
}

describe('f2-n9-heal timeline and anchors', () => {
  test('validates and matches the authored timeline and storyboard entries', () => {
    expect(validateTimeline(timeline)).toEqual([])
    expect(readFileSync(FILE, 'utf8')).toBe(formatTimeline(authorClip(spec)))
    expect(timeline.durationFrames).toBe(660)
    expect(timeline.filmStartFrame).toBe(5280)
    expect(timeline.scene).toBe('N9')
    expect([0, 90, 210, 300, 390, 540, 600].map((frame) => spec.entryAt(frame))).toEqual(['S-901', 'S-902', 'S-903', 'S-904', 'S-905', 'S-906', 'S-907'])
  })

  test('declares bounded, non-overlapping anchor geometry', () => {
    expect(Object.keys(timeline.anchors).sort()).toEqual([...NAMES].sort())
    expect(Object.keys(HEAL_ANCHOR_WINDOWS).sort()).toEqual([...NAMES].sort())
    for (const name of NAMES) {
      expect(name).toMatch(/^[a-z]+(-[a-z0-9]+)*$/)
      const r = rect(name)
      expect(timeline.anchors[name]?.rect).toEqual(r)
      expect(r.x).toBeGreaterThanOrEqual(0)
      expect(r.y).toBeGreaterThanOrEqual(0)
      expect(r.width).toBeGreaterThan(0)
      expect(r.height).toBeGreaterThan(0)
      expect(r.x + r.width).toBeLessThanOrEqual(1280)
      expect(r.y + r.height).toBeLessThanOrEqual(600)
    }
    for (const [a, b] of [['affected-invoices', 'incident-id'], ['repair-diff', 'regression-results'], ['repair-diff', 'marcus-approval'], ['regression-results', 'marcus-approval']]) {
      expect(overlaps(rect(a as string), rect(b as string))).toBe(false)
    }
    const correction = rect('correction-field')
    expect(inside(HEAL_CORRECTION_CARD, correction.x, correction.y)).toBe(true)
    expect(inside(HEAL_CORRECTION_CARD, correction.x + correction.width, correction.y + correction.height)).toBe(true)
  })

  test('every anchor occurs once and DOM, model and timeline agree on all frames', () => {
    for (const frame of FRAMES) {
      const html = screen(frame)
      const { overlays } = resolveFrame(timeline, frame).view
      for (const name of NAMES) {
        expect(html.split(`data-film-anchor="${name}"`).length - 1).toBe(1)
        const shown = healAnchorVisible(name, frame)
        expect(anchorShown(html, name)).toBe(shown)
        expect(overlays[`anchor:${name}`] !== false).toBe(shown)
      }
    }
  })

  test('minimum storyboard anchor windows are visible', () => {
    const windows: Readonly<Record<string, readonly [number, number][]>> = {
      'reference-no-old': [[0, 149]], 'primary-information-tab': [[0, 74]], 'agent-stop-message': [[150, 209], [600, 659]],
      'incident-id': [[210, 299]], 'affected-invoices': [[210, 299]], 'correction-field': [[300, 389]],
      'repair-diff': [[390, 599]], 'regression-results': [[435, 599]], 'marcus-approval': [[540, 599]],
      'agent-resume': [[600, 659]], 'supplier-invoice-field': [[600, 659]],
    }
    for (const [name, spans] of Object.entries(windows)) for (const [start, end] of spans) {
      for (let frame = start; frame <= end; frame += 1) expect(anchorShown(screen(frame), name)).toBe(true)
    }
    for (let frame = 0; frame < 150; frame += 1) expect(anchorShown(screen(frame), 'agent-stop-message')).toBe(false)
  })
})

describe('pointer, cyan and identities', () => {
  test('pointer visibility, cyan and labels match each frame', () => {
    for (const frame of FRAMES) {
      const visible = frame < 210 || (frame >= 300 && frame < 390) || frame >= 540
      const executing = frame < 150 || frame >= 600
      const stopped = frame >= 150 && frame < 210
      const html = overlay(frame)
      expect(resolveFrame(timeline, frame).view.cursor.visible).toBe(visible)
      expect(html.includes('data-film-cursor=')).toBe(visible)
      expect(html.includes('data-agent-cursor="executing"')).toBe(executing)
      expect(html.includes('data-agent-cursor="stopped"')).toBe(stopped)
      expect(/2fd8ff|--arc|arc-mark/i.test(html)).toBe(executing)
      expect(html.includes(`data-film-cursor-label="${HEAL_TEXT.priya.first}"`)).toBe(frame >= 300 && frame < 390)
      expect(html.includes(`data-film-cursor-label="${HEAL_TEXT.marcus.first}"`)).toBe(frame >= 540 && frame < 600)
      expect(html.includes(HEAL_TEXT.agentLabelV10)).toBe(frame < 210)
      expect(html.includes(HEAL_TEXT.agentLabelV11)).toBe(frame >= 600)
    }
  })

  test('pointer tip stays inside its storyboard target', () => {
    const spans: readonly [string, number, number][] = [
      ['reference-no-old', 0, 65], ['reference-no-old', 146, 209], ['correction-field', 300, 389],
      ['marcus-approval', 540, 599], ['agent-resume', 600, 600], ['supplier-invoice-field', 615, 659],
    ]
    for (const [name, start, end] of spans) for (let frame = start; frame <= end; frame += 1) {
      const cursor = resolveFrame(timeline, frame).view.cursor
      expect(cursor.x).not.toBeNull()
      expect(cursor.y).not.toBeNull()
      expect(inside(rect(name), cursor.x as number, cursor.y as number)).toBe(true)
    }
  })

  test('only Priya and Marcus click, inertly, with five-frame dwells', () => {
    const moves = timeline.events.filter((event) => event.type === 'cursor')
    for (const move of moves) expect(move.target).toBeUndefined()
    const clicks = moves.filter((move) => move.click)
    expect(clicks.map((move) => move.frame + move.duration)).toEqual([330, 570])
    for (const click of clicks) {
      expect(click.inert).toBe(true)
      const landing = click.frame + click.duration
      expect(resolveFrame(timeline, landing).view.cursor.pressScale).toBe(0.97)
      for (let frame = landing; frame < landing + 5; frame += 1) {
        const cursor = resolveFrame(timeline, frame).view.cursor
        expect([cursor.x, cursor.y]).toEqual([...click.to])
      }
    }
  })

  test('surface cyan belongs only to the executing regression ring', () => {
    for (const frame of FRAMES) {
      const html = screen(frame)
      const running = frame >= 435 && frame < 525
      const ringStart = html.indexOf('data-regression-ring=')
      expect(/2fd8ff|--arc|arc-mark/i.test(html)).toBe(running)
      if (ringStart !== -1) {
        expect(html).toContain(`data-regression-ring="${running ? 'cyan' : 'dark'}"`)
        const ringEnd = html.indexOf('</div>', ringStart)
        const withoutRing = html.slice(0, ringStart) + html.slice(ringEnd + 6)
        expect(withoutRing).not.toMatch(/2fd8ff|--arc|arc-mark/i)
      } else expect(running).toBe(false)
    }
  })
})

describe('deterministic, unscaled frames', () => {
  test('forward, reverse and seeded shuffled seeks give identical surface markup and views', () => {
    const views = new Map(FRAMES.map((frame) => [frame, JSON.stringify(resolveFrame(timeline, frame).view)]))
    for (const frame of FRAMES) screen(frame)
    const shuffled = [...FRAMES]
    let seed = 20261206
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      seed ^= seed << 13
      seed ^= seed >>> 17
      seed ^= seed << 5
      const j = (seed >>> 0) % (i + 1)
      ;[shuffled[i], shuffled[j]] = [shuffled[j] as number, shuffled[i] as number]
    }
    for (const frame of [...FRAMES].reverse().concat(shuffled)) {
      expect(render(frame)).toBe(screen(frame))
      expect(JSON.stringify(resolveFrame(timeline, frame).view)).toBe(views.get(frame) as string)
    }
  })

  test('sampled geometry agrees with resolved views and the camera remains at identity', () => {
    expect(timeline.events.filter((event) => event.type === 'camera')).toEqual([])
    for (const frame of FRAMES) {
      const view = resolveFrame(timeline, frame).view
      expect(view.camera).toEqual({ x: 640, y: 360, zoom: 1 })
      expect(screen(frame)).not.toMatch(/transform|scale\(/i)
      if (frame % 10 === 0) {
        const geometry = sampleGeometry(timeline, frame)
        expect(geometry.anchors).toEqual(view.anchors)
        expect(geometry.cursor).toEqual(view.cursor)
        expect(geometry.camera).toEqual(view.camera)
      }
    }
  })
})
