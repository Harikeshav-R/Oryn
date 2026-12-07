import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { authorClip, formatTimeline } from '../../scripts/author-product-clips'
import { FILM_SURFACES } from '@/app/film-surfaces'
import { film2WallLog } from '@/data/film2'
import { JOB_0118_CASES, JOB_0118_WALL_CASES } from '@/data/job-0118'
import { FilmOverlays, parseTimeline, resolveFrame, sampleGeometry, validateTimeline } from '@/film'
import type { Rect } from '@/film'
import { CLIP_SPECS } from './clip-specs'
import { Film2AgentDetailWindow } from './Film2AgentDetail'
import { Film2AgentWall, Film2AgentWallSurface } from './Film2AgentWall'
import { FILM2_DETAIL_ANCHORS } from './film2-detail-layout'
import { FILM2_DETAIL_SEAM } from './film2-detail-model'
import {
  FILM2_WALL_ANCHORS,
  WALL_CURSOR_SCALE,
  WALL_GRID,
  WALL_BADGE_SLOT,
  WALL_HEADER,
  WALL_TILE_HEIGHT,
  WALL_TILE_POINTS,
  WALL_TILE_SEAM_SCALE,
  WALL_TILE_WIDTH,
  wallCursorSide,
  wallTileRect,
} from './film2-wall-layout'
import {
  WALL_CASE_EVENTS,
  WALL_COUNTERS_SETTLED_FRAME,
  WALL_HELD_FRAME,
  WALL_SEAM_VERIFIED_FRAME,
  WALL_TILE_PLANS,
  wallCountersAt,
  wallTileViewAt,
} from './film2-wall-model'

const FILE = new URL('../../film/film2/f2-n6-agent-wall.timeline.json', import.meta.url)
const DETAIL_FILE = new URL('../../film/film2/f2-n6-agent-detail.timeline.json', import.meta.url)
const spec = CLIP_SPECS.find((candidate) => candidate.clipId === 'f2-n6-agent-wall')
if (!spec) throw new Error('f2-n6-agent-wall has no clip spec')
const timeline = parseTimeline(JSON.parse(readFileSync(FILE, 'utf8')))
const detail = parseTimeline(JSON.parse(readFileSync(DETAIL_FILE, 'utf8')))

const cache = new Map<number, string>()
const wall = (frame: number): string => {
  let html = cache.get(frame)
  if (html === undefined) {
    html = renderToStaticMarkup(createElement(Film2AgentWallSurface, { resolved: resolveFrame(timeline, frame) }))
    cache.set(frame, html)
  }
  return html
}
const text = (html: string): string => html.replace(/<[^>]*>/g, '').replaceAll('&#x27;', "'").replaceAll('&amp;', '&')
/** The markup of one tile: from its opening tag to the next tile's (or the end). */
const tileHtml = (html: string, tile: number): string => {
  const mark = (n: number): string => `<div data-wall-tile="${String(n).padStart(2, '0')}"`
  const from = html.indexOf(mark(tile))
  const to = tile === 12 ? html.length : html.indexOf(mark(tile + 1))
  return html.slice(from, to)
}
const counter = (html: string, key: string): number => Number(new RegExp(`data-counter="${key}"[\\s\\S]*?<dd[^>]*>(\\d+)</dd>`).exec(html)?.[1])
const executingCursors = (html: string): number => html.split('data-agent-cursor="executing"').length - 1

describe('f2-n6-agent-wall clip', () => {
  test('the registered surface is the Film 2 wall and the committed timeline is the authored one', () => {
    expect(FILM_SURFACES['film2/f2-n6-agent-wall']).toBe(Film2AgentWallSurface)
    expect(validateTimeline(timeline)).toEqual([])
    expect(readFileSync(FILE, 'utf8')).toBe(formatTimeline(authorClip(spec)))
    expect(timeline.durationFrames).toBe(720)
    expect(timeline.filmStartFrame).toBe(3600)
  })

  test('declares every F2-SC-02 anchor in kebab case at the authored coordinates', () => {
    const tiles = Array.from({ length: 12 }, (_, i) => `wall-tile-${String(i + 1).padStart(2, '0')}`)
    expect(Object.keys(timeline.anchors).sort()).toEqual([
      'agent-wall', 'counter-escalated', 'counter-held', 'counter-processed', 'counter-verified', 'job-header', ...tiles, 'wall-tile-10-held',
    ].sort())
    for (const name of Object.keys(timeline.anchors)) expect(name).toMatch(/^[a-z]+(-[a-z0-9]+)*$/)
    for (const [name, rect] of Object.entries(FILM2_WALL_ANCHORS)) expect(timeline.anchors[name]?.rect).toEqual(rect)
  })

  test('tiles are 284x142 on the 16/14 px grid, the grid ends above the caption strip and the header sits above the grid', () => {
    const xs = [48, 348, 648, 948]
    const ys = [128, 284, 440]
    for (let tile = 1; tile <= 12; tile += 1) {
      expect(wallTileRect(tile)).toEqual({ x: xs[(tile - 1) % 4] as number, y: ys[Math.floor((tile - 1) / 4)] as number, width: 284, height: 142 })
    }
    expect(wallTileRect(1)).toEqual({ x: 48, y: 128, width: 284, height: 142 })
    expect(WALL_GRID).toEqual({ x: 48, y: 128, width: 1232 - 48, height: 582 - 128 })
    expect(WALL_GRID.y + WALL_GRID.height).toBeLessThanOrEqual(600)
    expect(WALL_HEADER.y + WALL_HEADER.height).toBeLessThanOrEqual(WALL_GRID.y)
    expect(WALL_HEADER.y).toBeGreaterThanOrEqual(44)
    for (const [name, rect] of Object.entries(FILM2_WALL_ANCHORS)) {
      expect(rect.y + rect.height).toBeLessThanOrEqual(600)
      if (name.startsWith('counter-')) {
        expect(rect.x).toBeGreaterThanOrEqual(WALL_HEADER.x)
        expect(rect.x + rect.width).toBeLessThanOrEqual(WALL_HEADER.x + WALL_HEADER.width)
      }
    }
  })

  test('the header leaves a clear slot for the stage badge between the title block and the counters, inside the header and above y600', () => {
    const slot = WALL_BADGE_SLOT
    expect(slot.x).toBeGreaterThanOrEqual(360)
    expect(slot.x + slot.width).toBeLessThanOrEqual(FILM2_WALL_ANCHORS['counter-processed']?.x as number)
    expect(slot.y).toBeGreaterThanOrEqual(WALL_HEADER.y)
    expect(slot.y + slot.height).toBeLessThanOrEqual(WALL_HEADER.y + WALL_HEADER.height)
    // The counters do not overlap one another.
    const cells = ['counter-processed', 'counter-verified', 'counter-held', 'counter-escalated'].map((name) => FILM2_WALL_ANCHORS[name] as Rect)
    cells.slice(1).forEach((cell, i) => expect(cell.x).toBeGreaterThanOrEqual((cells[i] as Rect).x + (cells[i] as Rect).width))
  })

  test('every anchor rectangle is valid on every frame, except wall-tile-10-held before the agent stops', () => {
    for (let frame = 0; frame < 720; frame += 1) {
      const anchors = sampleGeometry(timeline, frame).anchors
      for (const [name, rect] of Object.entries(FILM2_WALL_ANCHORS)) {
        const sampled = anchors[name]?.rect ?? null
        if (name === 'wall-tile-10-held' && frame < WALL_HELD_FRAME) expect(sampled).toBeNull()
        else expect(sampled).toEqual(rect)
      }
      expect(wall(frame).includes('data-film-anchor="wall-tile-10-held"')).toBe(true)
      expect(/data-film-anchor="wall-tile-10-held"[^>]*display:none/.test(wall(frame))).toBe(frame < WALL_HELD_FRAME)
      const pointer = sampleGeometry(timeline, frame).cursor
      expect(pointer.visible).toBe(false)
    }
    expect(WALL_HELD_FRAME).toBe(345)
  })

  test('the storyboard entries cover the clip at their frames', () => {
    const at = (frame: number): string => spec.entryAt(frame)
    expect([0, 89].map(at)).toEqual(['S-609', 'S-609'])
    expect([90, 209].map(at)).toEqual(['S-610', 'S-610'])
    expect([210, 329].map(at)).toEqual(['S-611', 'S-611'])
    expect([330, 479].map(at)).toEqual(['S-612', 'S-612'])
    expect([480, 629].map(at)).toEqual(['S-613', 'S-613'])
    expect([630, 719].map(at)).toEqual(['S-614', 'S-614'])
  })
})

describe('tile 1 is the detail window at its last frame', () => {
  const seamWindow = renderToStaticMarkup(createElement(Film2AgentDetailWindow, { model: FILM2_DETAIL_SEAM }))
  const detailOverlay = renderToStaticMarkup(createElement(FilmOverlays, { view: resolveFrame(detail, 719).view }))

  test('wall frame 0 draws exactly the Film2AgentDetailWindow of FILM2_DETAIL_SEAM inside tile 1', () => {
    const tile = tileHtml(wall(0), 1)
    expect(tile).toContain(seamWindow)
    expect(tile.split(seamWindow)).toHaveLength(2)
    expect(text(tile)).toContain('09:00:18  \u203a Submitted bill')
    expect(text(tile)).toContain('Submitted \u00b7 Not yet verified')
    expect(text(seamWindow)).not.toContain('Verified')
  })

  test('the window is scaled uniformly into the tile and clipped to it, as the stage scales the detail wrapper', () => {
    expect(WALL_TILE_SEAM_SCALE).toBe(284 / 1280)
    const tile = tileHtml(wall(0), 1)
    expect(tile).toContain(`transform:scale(${284 / 1280})`)
    expect(tile).toContain('transform-origin:0 0')
    expect(tile).toContain('width:1280px;height:720px')
    expect(/data-wall-tile="01"[^>]*overflow:hidden/.test(tile)).toBe(true)
    expect(wallTileRect(1)).toEqual({ x: 48, y: 128, width: WALL_TILE_WIDTH, height: WALL_TILE_HEIGHT })
    // Uniform scale: the scaled window is 284 x 159.75, the tile keeps its top 142 px of it.
    expect(720 * WALL_TILE_SEAM_SCALE).toBeGreaterThan(WALL_TILE_HEIGHT)
  })

  test('the neutral hover outline on submit-bill and the idle ink agent cursor match what the film overlay draws at detail frame 719', () => {
    const outline = resolveFrame(detail, 719).view.outlines[0]
    expect(outline).toMatchObject({ anchor: 'submit-bill', kind: 'hover', width: 2, radius: 4, alpha: 1, ring: null, handle: null })
    expect(outline?.box).toEqual({ x: 790, y: 494, width: 140, height: 44 })
    expect(outline?.target).toEqual(FILM2_DETAIL_ANCHORS['submit-bill'] as Rect)
    const box = /<div style="[^"]*border:2px solid var\(--signal\)[^"]*"><\/div>/.exec(detailOverlay)?.[0] as string
    expect(box).toBeDefined()
    const tile = tileHtml(wall(0), 1)
    expect(tile).toContain(box)
    const cursorStart = detailOverlay.indexOf('<div data-agent-cursor')
    const cursor = detailOverlay.slice(cursorStart, detailOverlay.length - '</div>'.length).replace(' data-film-cursor="hover"', '')
    expect(cursor).toContain('data-agent-cursor="stopped"')
    expect(tile).toContain(cursor)
    expect(tile.includes('#2FD8FF')).toBe(false)
    expect(tile.toUpperCase().includes('#2FD8FF')).toBe(false)
  })

  test('tile 1 is byte-identical on every frame through the handoff and beyond, until Oryn stamps the readback', () => {
    const seam = tileHtml(wall(0), 1)
    for (let frame = 0; frame < WALL_SEAM_VERIFIED_FRAME; frame += 1) expect(tileHtml(wall(frame), 1)).toBe(seam)
    const stamped = tileHtml(wall(WALL_SEAM_VERIFIED_FRAME), 1)
    expect(stamped).not.toBe(seam)
    expect(stamped).toContain('\u2713 Outcome Verified')
    expect(stamped.replace(/<div data-wall-stamp[\s\S]*$/, '')).toBe(seam.replace(/<\/div>$/, ''))
    expect(WALL_SEAM_VERIFIED_FRAME).toBeGreaterThan(30)
  })
})

describe('the twelve agents', () => {
  test('tile order is the JOB-0118 order and each tile shows its own case', () => {
    expect(JOB_0118_WALL_CASES.map((item) => item.invoice)).toEqual([
      'INV-48210', 'INV-48211', 'INV-48212', 'INV-48213', 'INV-48214', 'INV-48215', 'INV-48216', 'INV-48217', 'INV-48218', 'INV-48219', 'INV-48220', 'INV-49001',
    ])
    expect(WALL_TILE_PLANS.map((plan) => plan.item.invoice)).toEqual(JOB_0118_WALL_CASES.slice(1).map((item) => item.invoice))
    const html = wall(719)
    for (const plan of WALL_TILE_PLANS) {
      const tile = tileHtml(html, plan.tile)
      expect(text(tile)).toContain(plan.item.invoice)
      expect(text(tile)).toContain(plan.log[0]?.text as string)
      expect(text(tile)).toContain(plan.log[1]?.text as string)
    }
  })

  test('tile logs are three lines from the F2-DAT-05 scripts, typed in order from staggered frames', () => {
    const starts = WALL_TILE_PLANS.map((plan) => plan.start)
    expect(new Set(starts).size).toBe(11)
    for (const plan of WALL_TILE_PLANS) {
      expect(plan.log).toHaveLength(3)
      expect(plan.log[0]?.frame).toBe(plan.start)
      expect(plan.log[1]?.frame).toBeGreaterThan(plan.start + 30)
      expect(plan.log[2]?.frame).toBeGreaterThan(plan.log[1]?.frame as number)
      const rows = film2WallLog(plan.item)
      expect(plan.log[0]?.text).toBe(rows[0] as string)
      expect(plan.log[1]?.text).toBe(rows[1] as string)
    }
    expect(starts.every((start) => start < 90)).toBe(true)
    const panes = (frame: number) => new Set(WALL_TILE_PLANS.map((plan) => wallTileViewAt(plan, frame).pane))
    expect(panes(90).size).toBeGreaterThanOrEqual(2)
    expect(panes(120).size).toBe(3)
    expect(panes(210).size).toBeGreaterThanOrEqual(2)
  })

  test('INV-48219 is held because $18,420.00 differs from PO-1042 $17,980.00, at frame 345, and the agent never guesses', () => {
    const plan = WALL_TILE_PLANS[8]
    expect(plan?.item.invoice).toBe('INV-48219')
    expect(plan?.kind).toBe('held')
    const before = tileHtml(wall(WALL_HELD_FRAME - 1), 10)
    const after = tileHtml(wall(WALL_HELD_FRAME + 40), 10)
    expect(before).toContain('data-agent-cursor="executing"')
    expect(before).not.toContain('data-wall-callout')
    expect(after).not.toContain('data-agent-cursor="executing"')
    expect(after).toContain('data-agent-cursor="stopped"')
    expect(after).toContain('data-wall-callout="amount"')
    expect(text(after)).toContain('$18,420.00')
    expect(text(after)).toContain('PO-1042  $17,980.00')
    expect(text(after)).toContain('09:00:06  \u2016 Held \u2014 amount differs from PO')
    expect(text(tileHtml(wall(WALL_HELD_FRAME - 1), 10))).not.toContain('Held')
    // Mid-fill: the reference is typed, the amount is never entered.
    const view = wallTileViewAt(plan as (typeof WALL_TILE_PLANS)[number], 719)
    expect(view.reference).toBe('INV-48219')
    expect(view.amount).toBe('')
    expect(text(tileHtml(wall(719), 10))).not.toContain('Submitted')
    expect(wallCountersAt(WALL_HELD_FRAME).held).toBe(wallCountersAt(WALL_HELD_FRAME - 1).held + 1)
  })

  test('the two missing purchase orders escalate and the rest keep their outcomes', () => {
    const final = (tile: number) => text(tileHtml(wall(719), tile))
    expect(final(6)).toContain('09:00:06  \u2197 Escalated \u2014 Missing Purchase Order')
    expect(final(9)).toContain('09:00:06  \u2197 Escalated \u2014 Missing Purchase Order')
    for (const tile of [2, 3, 5, 7, 8, 11, 12]) expect(final(tile)).toContain('09:00:06  \u2713 Outcome Verified')
  })

  test('INV-48213 is never shown as verified or as Observed Complete, Not Verified, and never counted as held', () => {
    const tile = WALL_TILE_PLANS[2]
    expect(tile?.item.invoice).toBe('INV-48213')
    expect(tile?.kind).toBe('not-verified')
    for (let frame = 0; frame < 720; frame += 4) {
      const html = wall(frame)
      expect(text(html)).not.toContain('Observed Complete')
      expect(text(tileHtml(html, 4))).not.toContain('Outcome Verified')
      expect(text(tileHtml(html, 4))).not.toContain('Held')
    }
    expect(text(tileHtml(wall(719), 4))).toContain('09:00:06  \u203a Submitted bill')
    expect(text(tileHtml(wall(719), 4))).toContain('Submitted \u00b7 Not yet verified')
    const index = JOB_0118_CASES.findIndex((item) => item.invoice === 'INV-48213')
    expect(WALL_CASE_EVENTS[index]?.outcome).toBe('not-verified')
  })

  test('cyan is drawn only on a cursor whose agent is executing, never on tile 1', () => {
    for (let frame = 0; frame < 720; frame += 1) {
      const html = wall(frame)
      const expected = WALL_TILE_PLANS.filter((plan) => frame >= plan.start && frame < plan.endExec).length
      expect(executingCursors(html)).toBe(expected)
      expect(html.toUpperCase().includes('#2FD8FF')).toBe(expected > 0)
      expect(html.includes('bg-arc')).toBe(false)
      expect(tileHtml(html, 1).toUpperCase().includes('#2FD8FF')).toBe(false)
    }
    const latest = Math.max(...WALL_TILE_PLANS.map((plan) => plan.endExec))
    expect(latest).toBeLessThan(480)
    expect(executingCursors(wall(latest))).toBe(0)
    expect(executingCursors(wall(10))).toBeGreaterThanOrEqual(1)
    expect(executingCursors(wall(100))).toBe(11)
    expect(executingCursors(wall(480))).toBe(0)
  })

  test('each cursor and its label stay inside its tile, and each cursor moves on its own path', () => {
    const half = ((14 + 304) * WALL_CURSOR_SCALE)
    // Rows are read with the label to the right (clear of the values); fields, Submit and the rest spot are pointed at from the right edge with the label flipped left, under them.
    for (const point of WALL_TILE_POINTS.scan) expect(wallCursorSide(point[0])).toBe('right')
    for (const point of [WALL_TILE_POINTS.reference, WALL_TILE_POINTS.amount, WALL_TILE_POINTS.submit, WALL_TILE_POINTS.rest]) expect(wallCursorSide(point[0])).toBe('left')
    for (const plan of WALL_TILE_PLANS) {
      for (let frame = 0; frame < 720; frame += 1) {
        const cursor = wallTileViewAt(plan, frame).cursor
        if (frame < plan.start) {
          expect(cursor).toBeNull()
          continue
        }
        expect(cursor).not.toBeNull()
        const { x, y } = cursor as NonNullable<typeof cursor>
        expect(x).toBeGreaterThan(0)
        expect(x).toBeLessThan(WALL_TILE_WIDTH)
        expect(y).toBeGreaterThan(18)
        expect(y).toBeLessThan(94)
        if (wallCursorSide(x) === 'right') expect(x + half).toBeLessThanOrEqual(WALL_TILE_WIDTH)
        else expect(x + 14 * WALL_CURSOR_SCALE - 304 * WALL_CURSOR_SCALE).toBeGreaterThanOrEqual(0)
      }
    }
    const path = (plan: (typeof WALL_TILE_PLANS)[number]) => JSON.stringify(Array.from({ length: 24 }, (_, i) => wallTileViewAt(plan, 60 + i * 15).cursor))
    expect(new Set(WALL_TILE_PLANS.map(path)).size).toBe(11)
  })

  test('the agent labels itself and the human arrow is never drawn on the wall', () => {
    const html = wall(150)
    expect(html).toContain('Agent \u00b7 Supplier Invoice Reconciler v1.0')
    expect(html).not.toContain('data-film-cursor')
    expect(html).not.toContain('fill="#000"')
    expect(renderToStaticMarkup(createElement(FilmOverlays, { view: resolveFrame(timeline, 150).view }))).not.toContain('<svg')
  })

  test('never says prototype, mock or fixture on any frame', () => {
    for (let frame = 0; frame < 720; frame += 6) expect(wall(frame).replace(/src="[^"]*"/g, '')).not.toMatch(/prototype|mock|fixture/i)
  })
})

describe('the counters', () => {
  test('climb monotonically from the JOB-0118 cases and end at 214 processed with 196 / 15 / 2 / 1', () => {
    let previous = wallCountersAt(0)
    expect(previous).toEqual({ processed: 1, verified: 0, held: 0, escalated: 0, notVerified: 0 })
    for (let frame = 1; frame < 720; frame += 1) {
      const now = wallCountersAt(frame)
      for (const key of ['processed', 'verified', 'held', 'escalated', 'notVerified'] as const) expect(now[key]).toBeGreaterThanOrEqual(previous[key])
      expect(now.processed).toBeGreaterThanOrEqual(now.verified + now.held + now.escalated + now.notVerified)
      previous = now
    }
    expect(wallCountersAt(719)).toEqual({ processed: 214, verified: 196, held: 15, escalated: 2, notVerified: 1 })
    expect(wallCountersAt(WALL_COUNTERS_SETTLED_FRAME)).toEqual(wallCountersAt(719))
    expect(wallCountersAt(WALL_COUNTERS_SETTLED_FRAME - 1)).not.toEqual(wallCountersAt(719))
    expect(WALL_COUNTERS_SETTLED_FRAME).toBeLessThanOrEqual(480)
    expect(WALL_CASE_EVENTS).toHaveLength(214)
  })

  test('the four buckets are mutually exclusive: the not-verified case is processed but in no shown bucket', () => {
    const final = wallCountersAt(719)
    expect(final.verified + final.held + final.escalated + final.notVerified).toBe(final.processed)
    expect(final.verified + final.held + final.escalated).toBe(213)
    const outcomes = JOB_0118_CASES.reduce<Record<string, number>>((tally, item) => ({ ...tally, [item.outcome]: (tally[item.outcome] ?? 0) + 1 }), {})
    expect(outcomes).toEqual({ verified: 196, held: 15, escalated: 2, 'not-verified': 1 })
  })

  test('start slowly, climb fastest in S-611 and are never ahead of an invoice the tiles still show as working', () => {
    const rate = (from: number, to: number) => wallCountersAt(to).processed - wallCountersAt(from).processed
    expect(rate(0, 89)).toBeLessThan(rate(210, 299))
    expect(rate(210, 329)).toBeGreaterThan(rate(90, 209) * 0.9)
    expect(rate(0, 89)).toBeGreaterThan(0)
    // Verified lags processed by the readback; held and escalated count the moment the agent stops.
    expect(wallCountersAt(100).verified).toBeLessThanOrEqual(wallCountersAt(100).processed)
    const held = WALL_TILE_PLANS[8]
    expect(wallCountersAt(WALL_HELD_FRAME - 1).processed).toBeLessThan(wallCountersAt(WALL_HELD_FRAME).processed)
    expect(held?.outcome).toBe(WALL_HELD_FRAME)
  })

  test('the header shows the batch title and the four exact counter labels, with the same numbers on screen', () => {
    for (const frame of [0, 89, 210, 345, 480, 719]) {
      const html = wall(frame)
      const counters = wallCountersAt(frame)
      expect(text(html)).toContain('JOB-0118 \u00b7 214 invoices')
      expect(counter(html, 'processed')).toBe(counters.processed)
      expect(counter(html, 'verified')).toBe(counters.verified)
      expect(counter(html, 'held')).toBe(counters.held)
      expect(counter(html, 'escalated')).toBe(counters.escalated)
    }
    const labels = text(wall(719))
    for (const label of ['Processed', 'Outcome Verified', 'Held', 'Escalated']) expect(labels).toContain(label)
    expect([counter(wall(719), 'processed'), counter(wall(719), 'verified'), counter(wall(719), 'held'), counter(wall(719), 'escalated')]).toEqual([214, 196, 15, 2])
  })
})

describe('determinism', () => {
  test('forward, reverse and shuffled seeks give identical markup, and the wall is a pure function of the frame', () => {
    const frames = Array.from({ length: 720 }, (_, i) => i).filter((frame) => frame % 5 === 0 || [89, 90, 209, 330, 479, 480, 630, 719].includes(frame))
    const render = (frame: number): string => `${JSON.stringify(resolveFrame(timeline, frame))}|${renderToStaticMarkup(createElement(Film2AgentWall, { frame }))}`
    const forward = new Map(frames.map((frame) => [frame, render(frame)]))
    let seed = 20261206
    const shuffled = [...frames]
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      const j = seed % (i + 1)
      ;[shuffled[i], shuffled[j]] = [shuffled[j] as number, shuffled[i] as number]
    }
    for (const frame of [...frames].reverse()) expect(render(frame)).toBe(forward.get(frame) as string)
    for (const frame of shuffled) expect(render(frame)).toBe(forward.get(frame) as string)
  })
})
