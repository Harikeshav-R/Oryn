import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { authorClip, formatTimeline } from '../../scripts/author-product-clips'
import { FILM_SURFACES } from '@/app/film-surfaces'
import { CONSENT_COPY, PROTECTED_FIELD_LABELS } from '@/data/consent'
import { FilmOverlays, parseTimeline, resolveFrame, sampleGeometry, validateTimeline } from '@/film'
import type { Rect } from '@/film'
import { CLIP_SPECS } from './clip-specs'
import { Film2ObserveSurface } from './Film2Observe'
import { FILM2_OBSERVE_ANCHORS, OBSERVE_STEP_ROWS } from './film2-observe-layout'
import { OBSERVE_EXCLUDED_CLASSES, OBSERVE_TEXT, observeAnchorVisible } from './film2-observe-model'

const FILE = new URL('../../film/film2/f2-n3-observe.timeline.json', import.meta.url)
const spec = CLIP_SPECS.find((candidate) => candidate.clipId === 'f2-n3-observe')
if (!spec) throw new Error('f2-n3-observe has no clip spec')
const timeline = parseTimeline(JSON.parse(readFileSync(FILE, 'utf8')))
const FRAMES = Array.from({ length: 540 }, (_, frame) => frame)
const ORACLE = {
  active: 'Observation active', pause: 'Pause observation', excluded: 'Personal apps excluded',
  bank: 'BANK ACCT', masked: 'Masked on device', stepsTitle: 'Observed steps',
  steps: ['Opened email', 'Read invoice', 'Found PO', 'Compared', 'Posted'],
  classes: ['Password managers', 'Messaging apps', 'Private windows', 'Lock screens', 'Banking sites', 'Health portals'],
} as const
const NAMES = ['observation-toggle', 'pause-observation', 'excluded-apps', 'masked-bank-account', 'observed-steps']
const cache = new Map<number, string>()
const render = (frame: number): string => renderToStaticMarkup(createElement(Film2ObserveSurface, { resolved: resolveFrame(timeline, frame) }))
const screen = (frame: number): string => {
  let html = cache.get(frame)
  if (html === undefined) {
    html = render(frame)
    cache.set(frame, html)
  }
  return html
}
const overlay = (frame: number): string => renderToStaticMarkup(createElement(FilmOverlays, { view: resolveFrame(timeline, frame).view }))
const text = (html: string): string => html.replace(/<[^>]*>/g, '').replaceAll('&#x27;', "'").replaceAll('&amp;', '&')
const tagOf = (html: string, name: string): string => {
  const marker = html.indexOf(`data-film-anchor="${name}"`)
  if (marker === -1) throw new Error(`no element for anchor ${name}`)
  return html.slice(html.lastIndexOf('<', marker), html.indexOf('>', marker) + 1)
}
const anchorShown = (html: string, name: string): boolean => !/display:\s*none/.test(tagOf(html, name))
function elementOf(html: string, name: string): string {
  const open = tagOf(html, name)
  const start = html.indexOf(open)
  const tag = /^<(\w+)/.exec(open)?.[1] as string
  const pattern = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'g')
  pattern.lastIndex = start
  let depth = 0
  for (let match = pattern.exec(html); match; match = pattern.exec(html)) {
    depth += match[1] ? -1 : match[0].endsWith('/>') ? 0 : 1
    if (depth === 0) return html.slice(start, pattern.lastIndex)
  }
  throw new Error(`element ${name} is not closed`)
}
const inside = (rect: Rect, x: number, y: number): boolean => x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height
const rect = (name: string): Rect => {
  const value = FILM2_OBSERVE_ANCHORS[name]
  if (!value) throw new Error(`missing anchor ${name}`)
  return value
}

describe('f2-n3-observe content', () => {
  test('uses the exact storyboard and consent copy', () => {
    expect([OBSERVE_TEXT.active, OBSERVE_TEXT.pause, OBSERVE_TEXT.excludedTitle, OBSERVE_TEXT.bankLabel, OBSERVE_TEXT.masked, OBSERVE_TEXT.stepsTitle]).toEqual([ORACLE.active, ORACLE.pause, ORACLE.excluded, ORACLE.bank, ORACLE.masked, ORACLE.stepsTitle])
    expect(OBSERVE_TEXT.steps).toEqual(ORACLE.steps)
    expect(OBSERVE_EXCLUDED_CLASSES).toEqual(ORACLE.classes)
    expect(OBSERVE_TEXT.pause).toBe(CONSENT_COPY.pause)
    expect(OBSERVE_TEXT.bankLabel).toBe(PROTECTED_FIELD_LABELS[0])
  })

  test('observation activates at frame 30 and pause remains available', () => {
    for (const frame of FRAMES) {
      const html = screen(frame)
      expect(html.includes(OBSERVE_TEXT.active)).toBe(frame >= 30)
      expect(text(html)).toContain(OBSERVE_TEXT.pause)
      expect(anchorShown(html, 'pause-observation')).toBe(true)
    }
  })

  test('exclusions contain exactly six generic classes and no app contents', () => {
    for (const frame of FRAMES) {
      const card = elementOf(screen(frame), 'excluded-apps')
      const expected = frame >= 120 ? OBSERVE_TEXT.excludedTitle + OBSERVE_TEXT.excludedReason + OBSERVE_EXCLUDED_CLASSES.join('') : ''
      expect(text(card)).toBe(expected)
    }
  })

  test('bank account is masked from its first frame without a value or accessible leak', () => {
    for (const frame of FRAMES) {
      const row = elementOf(screen(frame), 'masked-bank-account')
      expect(text(row)).toBe(frame >= 240 ? OBSERVE_TEXT.bankLabel + OBSERVE_TEXT.masked : '')
      for (const attr of row.matchAll(/(?:aria-label|title)="([^"]*)"/g)) expect(attr[1]).not.toMatch(/[\d$]/)
      expect(row).not.toMatch(/\b(?:chase|wells fargo|bank of america|citibank)\b/i)
    }
  })

  test('observed steps arrive in order and remain visible', () => {
    const starts = [375, 405, 435, 465, 495]
    for (const frame of FRAMES) {
      const content = text(elementOf(screen(frame), 'observed-steps'))
      const shown = OBSERVE_TEXT.steps.filter((_, index) => frame >= (starts[index] as number))
      expect(content).toBe(frame >= 360 ? OBSERVE_TEXT.stepsTitle + shown.join('') : '')
    }
  })
})

describe('timeline geometry and pointer', () => {
  test('uses the registered surface and authored timeline', () => {
    expect(FILM_SURFACES['film2/f2-n3-observe']).toBe(Film2ObserveSurface)
    expect(validateTimeline(timeline)).toEqual([])
    expect(readFileSync(FILE, 'utf8')).toBe(formatTimeline(authorClip(spec)))
    expect(timeline.durationFrames).toBe(540)
    expect(timeline.events.some((event) => event.type === 'overlay' && event.id === 'human:label:Priya')).toBe(true)
  })

  test('anchor declarations, DOM geometry, visibility and sidecar agree on every frame', () => {
    expect(Object.keys(timeline.anchors).sort()).toEqual([...NAMES].sort())
    for (const name of NAMES) {
      expect(name).toMatch(/^[a-z]+(-[a-z0-9]+)*$/)
      expect(timeline.anchors[name]?.rect).toEqual(rect(name))
    }
    for (const frame of FRAMES) {
      const html = screen(frame)
      const geometry = sampleGeometry(timeline, frame)
      for (const name of NAMES) {
        expect(html.split(`data-film-anchor="${name}"`).length - 1).toBe(1)
        const tag = tagOf(html, name)
        const r = rect(name)
        for (const [property, value] of Object.entries({ left: r.x, top: r.y, width: r.width, height: r.height })) expect(tag).toContain(`${property}:${value}px`)
        const shown = observeAnchorVisible(name, frame)
        expect(anchorShown(html, name)).toBe(shown)
        expect(geometry.anchors[name]?.rect ?? null).toEqual(shown ? r : null)
      }
    }
  })

  test('Priya uses an ink pointer throughout and lands on each target', () => {
    for (const frame of FRAMES) {
      const view = resolveFrame(timeline, frame).view
      const html = overlay(frame)
      expect(view.cursor.visible).toBe(true)
      expect(html).toContain('data-film-cursor=')
      expect(html).toContain('data-film-cursor-label="Priya"')
      expect(html).toContain('fill="#000"')
      expect(html).not.toMatch(/2fd8ff|--arc|arc-mark|data-agent-cursor/i)
      expect(screen(frame)).not.toContain('data-film-cursor=')
    }
    for (let frame = 144; frame <= 246; frame += 1) {
      const cursor = sampleGeometry(timeline, frame).cursor
      expect(inside(rect('excluded-apps'), cursor.x as number, cursor.y as number)).toBe(true)
    }
    const targets: readonly [number, Rect][] = [[30, rect('observation-toggle')], [144, rect('excluded-apps')], [270, rect('masked-bank-account')], ...[375, 405, 435, 465, 495].map((frame, index): [number, Rect] => [frame, OBSERVE_STEP_ROWS[index] as Rect])]
    for (const [frame, target] of targets) {
      const cursor = sampleGeometry(timeline, frame).cursor
      expect(inside(target, cursor.x as number, cursor.y as number)).toBe(true)
    }
  })
})

describe('privacy and determinism', () => {
  test('every frame excludes banned content, agent wording, cyan and transforms', () => {
    for (const frame of FRAMES) {
      const html = screen(frame).replace(/\ssrc="[^"]*"/g, '')
      expect(html).not.toMatch(/INC-0042|INC-0051|INV-48231|INV-4930\w|Kestrel|Elena|AP-RULE-009|AP-RULE-017|handling|manually completed|JOB-0118|prototype|mock|fixture|\bagents?\b/i)
      expect(html).not.toMatch(/\b(?:214|196|15|2|1)\s+(?:bills|invoices|posted|processed|escalations|failed)\b/i)
      expect(html).not.toMatch(/2fd8ff|--arc|arc-mark|\bcyan\b|transform|scale\(|\bzoom\s*:/i)
    }
  })

  test('forward, reverse and shuffled seeks give identical markup and views', () => {
    const snapshot = (frame: number): string => `${JSON.stringify(resolveFrame(timeline, frame))}|${render(frame)}|${overlay(frame)}`
    const forward = new Map(FRAMES.map((frame) => [frame, snapshot(frame)]))
    const shuffled = [...FRAMES]
    let seed = 20261206
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      const j = seed % (i + 1)
      ;[shuffled[i], shuffled[j]] = [shuffled[j] as number, shuffled[i] as number]
    }
    for (const frame of [...FRAMES].reverse().concat(shuffled)) expect(snapshot(frame)).toBe(forward.get(frame) as string)
  })
})
