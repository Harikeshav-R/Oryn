import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { authorClip, formatTimeline } from '../../scripts/author-product-clips'
import { FilmOverlays, parseTimeline, resolveFrame, sampleGeometry, validateTimeline } from '@/film'
import type { Rect } from '@/film'
import { CLIP_SPECS } from './clip-specs'
import { Film2LearnSurface } from './Film2Learn'
import { FILM2_LEARN_ANCHORS, PLAYBOOK_APPROVE_BUTTON, RELEASE_APPROVE_BUTTON } from './film2-learn-layout'
import { learnAnchorVisible } from './film2-learn-model'

const FILE = new URL('../../film/film2/f2-n5-learn.timeline.json', import.meta.url)
const spec = CLIP_SPECS.find((candidate) => candidate.clipId === 'f2-n5-learn')
if (!spec) throw new Error('f2-n5-learn has no clip spec')
const timeline = parseTimeline(JSON.parse(readFileSync(FILE, 'utf8')))
const frames = Array.from({ length: 840 }, (_, frame) => frame)
const windows = {
  'demonstration-cards': [0, 149], 'workflow-candidate': [150, 239], 'playbook-approval': [240, 359],
  'agent-scope': [360, 479], 'simulation-results': [480, 659], 'agent-approval': [660, 839],
} as const
const cache = new Map<number, string>()
const render = (frame: number): string => renderToStaticMarkup(createElement(Film2LearnSurface, { resolved: resolveFrame(timeline, frame) }))
const screen = (frame: number): string => {
  let html = cache.get(frame)
  if (html === undefined) {
    html = render(frame)
    cache.set(frame, html)
  }
  return html
}
const tagOf = (html: string, name: string): string => {
  const marker = html.indexOf(`data-film-anchor="${name}"`)
  if (marker < 0) throw new Error(`Missing anchor ${name}`)
  return html.slice(html.lastIndexOf('<', marker), html.indexOf('>', marker) + 1)
}
const inside = (rect: Rect, x: number, y: number): boolean => x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height

describe('f2-n5-learn timeline', () => {
  test('authored sidecar and DOM anchors agree on geometry and visibility', () => {
    expect(validateTimeline(timeline)).toEqual([])
    expect(readFileSync(FILE, 'utf8')).toBe(formatTimeline(authorClip(spec)))
    expect(timeline.durationFrames).toBe(840)
    expect(Object.keys(timeline.anchors).sort()).toEqual(Object.keys(windows).sort())
    for (const [name, [start, end]] of Object.entries(windows)) {
      expect(name).toMatch(/^[a-z]+(-[a-z0-9]+)*$/)
      const rect = FILM2_LEARN_ANCHORS[name]
      if (!rect) throw new Error(`Missing rect ${name}`)
      expect(timeline.anchors[name]?.rect).toEqual(rect)
      for (const frame of frames) {
        const html = screen(frame)
        expect(html.split(`data-film-anchor="${name}"`).length - 1).toBe(1)
        const tag = tagOf(html, name)
        const visible = frame >= start && frame <= end
        expect(learnAnchorVisible(name, frame)).toBe(visible)
        expect(!/display:\s*none/.test(tag)).toBe(visible)
        expect(resolveFrame(timeline, frame).view.overlays[`anchor:${name}`] !== false).toBe(visible)
        for (const [key, value] of Object.entries({ left: rect.x, top: rect.y, width: rect.width, height: rect.height })) expect(tag).toContain(`${key}:${value}px`)
      }
    }
  })

  test('Marcus alone points at both separately approved buttons', () => {
    expect(timeline.events.filter((event) => event.type === 'cursor' && event.click).map((event) => event.type === 'cursor' && event.frame + event.duration)).toEqual([300, 720])
    for (const frame of frames) {
      const view = resolveFrame(timeline, frame).view
      const html = renderToStaticMarkup(createElement(FilmOverlays, { view }))
      const visible = (frame >= 240 && frame < 360) || frame >= 660
      expect(view.cursor.visible).toBe(visible)
      expect(html.includes('data-film-cursor=')).toBe(visible)
      expect(html.includes('data-film-cursor-label="Marcus"')).toBe(visible)
      expect(html).not.toMatch(/2fd8ff|--arc|arc-mark|data-agent-cursor/i)
      if (visible) expect(html).toContain('fill="#000"')
    }
    for (const [frame, rect] of [[300, PLAYBOOK_APPROVE_BUTTON], [720, RELEASE_APPROVE_BUTTON]] as const) {
      const cursor = sampleGeometry(timeline, frame).cursor
      expect(inside(rect, cursor.x as number, cursor.y as number)).toBe(true)
      expect(cursor.pressScale).toBe(0.97)
    }
  })

  test('only the simulation ring is cyan while scenarios run', () => {
    for (const frame of frames) {
      const html = screen(frame)
      const running = frame >= 480 && frame < 570
      expect(/2fd8ff|--arc|arc-mark/i.test(html)).toBe(running)
      const ringStart = html.indexOf('data-simulation-ring=')
      if (ringStart >= 0) {
        expect(html).toContain(`data-simulation-ring="${running ? 'cyan' : 'dark'}"`)
        const ringEnd = html.indexOf('</div>', ringStart)
        expect(html.slice(0, ringStart) + html.slice(ringEnd + 6)).not.toMatch(/2fd8ff|--arc|arc-mark/i)
      } else expect(running).toBe(false)
      expect(html.includes('>Running<')).toBe(running)
      expect(html.includes('>Completed<')).toBe(frame >= 570 && frame < 660)
      if (frame >= 480 && frame < 660) {
        const executed = frame < 570 ? Math.floor((frame - 480) * 28 / 90) : 28
        expect(html).toContain(`${executed} of 28 scenarios run`)
      }
    }
  })

  test('forward, reverse and shuffled seeks render identical frames', () => {
    const views = new Map(frames.map((frame) => [frame, JSON.stringify(resolveFrame(timeline, frame).view)]))
    for (const frame of frames) screen(frame)
    const shuffled = [...frames]
    let seed = 20261206
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      const j = seed % (i + 1)
      ;[shuffled[i], shuffled[j]] = [shuffled[j] as number, shuffled[i] as number]
    }
    for (const frame of [...frames].reverse().concat(shuffled)) {
      expect(render(frame)).toBe(screen(frame))
      expect(JSON.stringify(resolveFrame(timeline, frame).view)).toBe(views.get(frame) as string)
    }
  })
})
