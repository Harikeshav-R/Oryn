import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { authorClip, formatTimeline } from '../../scripts/author-product-clips'
import { FILM_SURFACES } from '@/app/film-surfaces'
import { FILM2_GUIDANCE, FILM2_GUIDANCE_STEP } from '@/data/film2'
import { formatCents } from '@/data/invoices'
import { PEOPLE } from '@/data/people'
import { KESTREL_DOCUMENT, workRecord } from '@/data/work-records'
import { FilmOverlays, parseTimeline, resolveFrame, sampleGeometry, validateTimeline } from '@/film'
import type { Rect } from '@/film'
import { CLIP_SPECS } from './clip-specs'
import { Film2Guide, Film2GuideSurface } from './Film2Guide'
import { FILM2_GUIDE_ANCHORS, GUIDE_HEADER, GUIDE_POINTS, GUIDE_WARNING } from './film2-guide-layout'
import { GUIDE_FRAMES, GUIDE_TEXT, guideViewAt } from './film2-guide-model'

const FILE = new URL('../../film/film2/f2-n8-guide.timeline.json', import.meta.url)
const spec = CLIP_SPECS.find((candidate) => candidate.clipId === 'f2-n8-guide')
if (!spec) throw new Error('f2-n8-guide has no clip spec')
const timeline = parseTimeline(JSON.parse(readFileSync(FILE, 'utf8')))
const FRAMES = Array.from({ length: 420 }, (_, i) => i)

const cache = new Map<number, string>()
const screen = (frame: number): string => {
  let html = cache.get(frame)
  if (html === undefined) {
    html = renderToStaticMarkup(createElement(Film2GuideSurface, { resolved: resolveFrame(timeline, frame) }))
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
const anchorShown = (html: string, name: string): boolean => !/display:\s*none/.test(tagOf(html, name))
/** The markup of the element carrying an anchor, through its closing tag. */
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
const overlay = (frame: number, view = resolveFrame(timeline, frame).view): string => renderToStaticMarkup(createElement(FilmOverlays, { view }))
const WARNING_SENTENCE = 'The $38.50 handling fee is covered by approved terms. Enter it on its own line; do not flag a mismatch.'

describe('f2-n8-guide clip', () => {
  test('the registered surface is the Film 2 guidance view and the committed timeline is the authored one', () => {
    expect(FILM_SURFACES['film2/f2-n8-guide']).toBe(Film2GuideSurface)
    expect(validateTimeline(timeline)).toEqual([])
    expect(readFileSync(FILE, 'utf8')).toBe(formatTimeline(authorClip(spec)))
    expect(timeline.durationFrames).toBe(420)
    expect(timeline.filmStartFrame).toBe(4860)
  })

  test('the storyboard entries cover the clip at their frames (S-801 f0, S-802 f120, S-803 f270)', () => {
    const at = (frame: number): string => spec.entryAt(frame)
    expect([0, 119].map(at)).toEqual(['S-801', 'S-801'])
    expect([120, 269].map(at)).toEqual(['S-802', 'S-802'])
    expect([270, 419].map(at)).toEqual(['S-803', 'S-803'])
  })

  test('the model frames are the storyboard seconds at 30 fps from the 162.0 s cut', () => {
    const frame = (seconds: number): number => Math.round((seconds - 162) * 30)
    const frames: Readonly<Record<string, number>> = GUIDE_FRAMES
    expect(frames.warning).toBe(frame(167))
    expect(frames.handoff).toBe(frame(171.5))
    expect(frames.typeStart).toBe(frame(172))
    expect(frames.add).toBe(frame(174))
  })

  test('declares every F2-SC-04 anchor in kebab case at the authored coordinates', () => {
    expect(Object.keys(timeline.anchors).sort()).toEqual(['guidance-hud', 'guided-invoice', 'guided-po', 'guided-total', 'handling-fee-line', 'handling-fee-warning', 'sofia-identity'])
    for (const name of Object.keys(timeline.anchors)) expect(name).toMatch(/^[a-z]+(-[a-z0-9]+)*$/)
    for (const [name, rect] of Object.entries(FILM2_GUIDE_ANCHORS)) expect(timeline.anchors[name]?.rect).toEqual(rect)
  })

  test('essential content stays above y600 on the 1280x720 canvas, clear of the rail, and the columns do not overlap', () => {
    for (const rect of [...Object.values(FILM2_GUIDE_ANCHORS), GUIDE_HEADER]) {
      expect(rect.x).toBeGreaterThanOrEqual(0)
      expect(rect.x + rect.width).toBeLessThanOrEqual(1280)
      expect(rect.y).toBeGreaterThanOrEqual(44)
      expect(rect.y + rect.height).toBeLessThanOrEqual(600)
    }
    const a = FILM2_GUIDE_ANCHORS
    expect((a['guided-invoice'] as Rect).x + (a['guided-invoice'] as Rect).width).toBeLessThanOrEqual(472)
    expect((a['guided-invoice'] as Rect).y + (a['guided-invoice'] as Rect).height).toBeLessThanOrEqual((a['guided-po'] as Rect).y)
    expect((a['guidance-hud'] as Rect).x).toBeGreaterThanOrEqual(472 + 408)
    const warning = a['handling-fee-warning'] as Rect
    const hud = a['guidance-hud'] as Rect
    expect(warning.x).toBeGreaterThanOrEqual(hud.x)
    expect(warning.y + warning.height).toBeLessThanOrEqual(hud.y + hud.height)
  })

  test('every anchor is valid on every frame, except handling-fee-warning, which is hidden before frame 150; the sidecar agrees with the DOM', () => {
    for (const frame of FRAMES) {
      const geometry = sampleGeometry(timeline, frame)
      for (const [name, rect] of Object.entries(FILM2_GUIDE_ANCHORS)) {
        const shown = name === 'handling-fee-warning' ? frame >= 150 : true
        expect(anchorShown(screen(frame), name)).toBe(shown)
        expect(geometry.anchors[name]?.rect ?? null).toEqual(shown ? rect : null)
      }
    }
  })
})

describe('exact strings and amounts', () => {
  test('the F2-SC-04 strings are on screen, and the amounts come from KESTREL_DOCUMENT', () => {
    expect(GUIDE_TEXT.identity).toBe('Sofia Marin · AP Associate · Week 1')
    expect(GUIDE_TEXT).toMatchObject({ supplier: 'Kestrel Components', invoice: 'INV-48231', po: 'PO-1051', subtotal: '$4,175.00', poSubtotal: '$4,175.00', fee: '$38.50', total: '$4,213.50', step: 'Enter the handling fee on its own line', rule: 'AP-RULE-017 · Supplier handling fees' })
    expect(GUIDE_TEXT.warning).toBe(WARNING_SENTENCE)
    expect(GUIDE_TEXT.equation).toBe('PO subtotal $4,175.00 + fee $38.50 = total $4,213.50')
    // Derived, not typed twice.
    expect(GUIDE_TEXT.subtotal).toBe(formatCents(KESTREL_DOCUMENT.subtotalCents))
    expect(GUIDE_TEXT.poSubtotal).toBe(formatCents(KESTREL_DOCUMENT.poTotalCents))
    expect(GUIDE_TEXT.fee).toBe(formatCents(KESTREL_DOCUMENT.handlingFeeCents))
    expect(GUIDE_TEXT.total).toBe(formatCents(KESTREL_DOCUMENT.totalCents))
    expect(KESTREL_DOCUMENT.poTotalCents + KESTREL_DOCUMENT.handlingFeeCents).toBe(KESTREL_DOCUMENT.totalCents)
    expect(KESTREL_DOCUMENT.subtotalCents + KESTREL_DOCUMENT.handlingFeeCents).toBe(KESTREL_DOCUMENT.totalCents)
    const record = workRecord('INV-48231')
    expect(record).toMatchObject({ supplier: KESTREL_DOCUMENT.supplier, po: KESTREL_DOCUMENT.po, totalCents: KESTREL_DOCUMENT.totalCents, poTotalCents: KESTREL_DOCUMENT.poTotalCents })
    expect(FILM2_GUIDANCE_STEP.invoice).toBe(KESTREL_DOCUMENT.invoice)
    for (const string of [GUIDE_TEXT.identity, 'INV-48231', 'Kestrel Components', 'PO-1051', '$4,175.00', '$38.50', '$4,213.50', GUIDE_TEXT.rule, WARNING_SENTENCE, 'Enter the handling fee on its own line', GUIDE_TEXT.equation]) {
      expect(text(screen(400))).toContain(string)
    }
  })

  test('no amount is typed into the screen, the layout or the model: they come from the Kestrel document', () => {
    for (const name of ['Film2Guide.tsx', 'film2-guide-layout.ts', 'film2-guide-model.ts']) {
      const code = readFileSync(new URL(name, import.meta.url), 'utf8').split('\n').filter((line) => !/^\s*(\*|\/\*|\/\/)/.test(line)).join('\n')
      expect(code).not.toMatch(/\$\d/)
    }
  })

  test('Sofia is the Employee viewpoint of the existing fixture; her week-one context is Film 2 guidance data, not a role', () => {
    const sofia = PEOPLE.find((person) => person.id === 'sofia')
    expect(sofia).toEqual({ id: 'sofia', name: 'Sofia Marin', title: 'AP Associate', role: 'Employee' })
    expect(FILM2_GUIDANCE).toEqual({ personId: 'sofia', tenure: 'Week 1' })
    expect(text(screen(0))).toContain('Employee view')
    for (const frame of FRAMES) {
      expect(text(screen(frame))).toContain(GUIDE_TEXT.identity)
      expect(text(screen(frame))).toContain(GUIDE_TEXT.step)
    }
  })
})

describe('the warning comes before the mistake', () => {
  test('it is absent on every frame before 150 and present, with its rule and sum, on every frame from 150 to 419', () => {
    for (const frame of FRAMES) {
      const html = screen(frame)
      const plain = text(html)
      const present = frame >= 150
      expect(anchorShown(html, 'handling-fee-warning')).toBe(present)
      expect(guideViewAt(frame).warning !== 'hidden').toBe(present)
      const card = elementOf(html, 'handling-fee-warning')
      if (present) {
        const cardText = text(card)
        expect(cardText).toContain(WARNING_SENTENCE)
        expect(cardText).toContain('AP-RULE-017 · Supplier handling fees')
        expect(cardText).toContain('PO subtotal $4,175.00 + fee $38.50 = total $4,213.50')
        expect(plain).toContain('AP-RULE-017')
      } else {
        // Before 167.0 s the card is not drawn at all: no text, no rule, no sum, and its anchor reports hidden.
        expect(card).toContain('display:none')
        expect(text(card)).toBe('')
        expect(plain).not.toMatch(/AP-RULE-017|covered by approved terms|PO subtotal \$4,175\.00 \+/)
      }
    }
  })

  test('the HUD raises the card from frame 150 with a deterministic entry that settles inside 0.5 s', () => {
    expect(guideViewAt(149)).toMatchObject({ warning: 'hidden', warningProgress: 0 })
    expect(guideViewAt(150).warning).toBe('entering')
    expect(guideViewAt(150).warningProgress).toBeGreaterThan(0)
    expect(guideViewAt(150).warningProgress).toBeLessThan(1)
    const settled = FRAMES.find((frame) => guideViewAt(frame).warning === 'shown') as number
    expect(settled - GUIDE_FRAMES.warning).toBeLessThanOrEqual(15)
    // Opacity never falls, and the rectangle the sidecar samples never moves.
    let last = 0
    for (let frame = 150; frame < 420; frame += 1) {
      const progress = guideViewAt(frame).warningProgress
      expect(progress).toBeGreaterThanOrEqual(last)
      last = progress
      expect(sampleGeometry(timeline, frame).anchors['handling-fee-warning']?.rect).toEqual(GUIDE_WARNING)
    }
    expect(guideViewAt(419).warning).toBe('shown')
  })

  test('the next step is listed from the first frame and the HUD marks it done only when Sofia adds the line', () => {
    for (const frame of FRAMES) {
      const html = screen(frame)
      const hud = elementOf(html, 'guidance-hud')
      expect(text(hud)).toContain('Enter the handling fee on its own line')
      expect(hud.includes('data-step="done"')).toBe(frame >= 360)
      expect(text(hud).includes('Done')).toBe(frame >= 360)
    }
  })
})

describe('the fee is never flagged, and the total never reads the PO amount', () => {
  test('nothing is called a mismatch, a variance or a difference except the warning telling Sofia not to flag one', () => {
    for (const frame of FRAMES) {
      const plain = text(screen(frame)).replace(WARNING_SENTENCE, '')
      expect(plain).not.toMatch(/mismatch|variance|differs|discrepan|exception|error/i)
      expect(screen(frame)).not.toMatch(/data-status="(mismatch|held|escalated)"/)
    }
  })

  test('the bill total reads nothing until the fee line is added, then $4,213.50; it never reads $4,175.00 and never a PO total', () => {
    for (const frame of FRAMES) {
      const total = text(elementOf(screen(frame), 'guided-total'))
      expect(total).not.toContain('$4,175.00')
      if (frame < 360) {
        expect(total).toBe('Total\u2014')
        expect(guideViewAt(frame).total).toBeNull()
      } else {
        expect(total).toBe('Total$4,213.50')
        expect(guideViewAt(frame).total).toBe(GUIDE_TEXT.total)
      }
    }
  })

  test('Sofia enters $38.50 as its own line: empty slot, typed character by character, enabled Add, then added', () => {
    const lineOf = (frame: number): { state: string; plain: string } => {
      const html = elementOf(screen(frame), 'handling-fee-line')
      return { state: /data-line-state="(\w+)"/.exec(html)?.[1] as string, plain: text(html) }
    }
    for (const frame of [0, 150, 285, 299]) expect(lineOf(frame)).toEqual({ state: 'empty', plain: 'Handling feeAdd' })
    expect(lineOf(300)).toEqual({ state: 'typing', plain: 'Handling fee$Add' })
    expect(lineOf(323).plain).toBe('Handling fee$38.5Add')
    expect(lineOf(324)).toEqual({ state: 'typed', plain: 'Handling fee$38.50Add' })
    expect(lineOf(359).state).toBe('typed')
    expect(lineOf(360)).toEqual({ state: 'added', plain: 'Handling fee$38.50Added' })
    expect(lineOf(419).state).toBe('added')
    // The fee line is its own row: it never holds the subtotal, and the subtotal row never changes.
    for (const frame of FRAMES) {
      expect(lineOf(frame).plain).not.toContain('4,175')
      expect(text(elementOf(screen(frame), 'guided-invoice'))).toContain('Handling fee$38.50')
    }
    expect(guideViewAt(323).addEnabled).toBe(false)
    expect(guideViewAt(324).addEnabled).toBe(true)
    // The caret leaves the field when typing is over.
    expect(screen(324)).toContain('data-film-caret')
    expect(screen(330)).not.toContain('data-film-caret')
  })
})

describe('rules and records that must not appear', () => {
  test('AP-RULE-017 is cited; AP-RULE-009, the incident, any hold wording and the Fix scene never appear on any frame', () => {
    expect(text(screen(200))).toContain('AP-RULE-017')
    for (const frame of FRAMES) {
      const html = screen(frame)
      const plain = text(html)
      expect(html).not.toMatch(/AP-RULE-009|INC-0042|INC-0051|INV-4930[1-3]|REP-0051|Variance threshold/)
      expect(plain).not.toMatch(/\bhold(s|ing)?\b|\bheld\b|hold and confirm|confirm in writing|in writing|Elena|manually completed|incident/i)
    }
  })

  test('the words prototype, mock and fixture never appear on any frame', () => {
    // `src` is a bundled asset path (it carries the project directory name), not text a viewer reads.
    for (const frame of FRAMES) expect(`${screen(frame)}${overlay(frame)}`.replace(/src="[^"]*"/g, '')).not.toMatch(/prototype|mock|fixture/i)
  })

  test('no cyan on any frame: nothing executes in N8 and no agent is present', () => {
    for (const frame of FRAMES) {
      expect(screen(frame)).not.toMatch(/--arc|2fd8ff|text-arc|data-running|data-agent-cursor|data-readback/i)
      expect(screen(frame)).not.toMatch(/Agent|Oryn is/)
    }
  })

  test('nothing is zoomed, scaled, panned or transformed on any frame (A4)', () => {
    for (const frame of FRAMES) expect(screen(frame)).not.toMatch(/scale\(|zoom|translate|transform/i)
  })
})

describe('Sofia\u2019s cursor: the ink arrow labelled Sofia', () => {
  test('on every frame the pointer is visible it is the ink arrow with a Sofia pill, never cyan and never the bot label', () => {
    let visible = 0
    for (const frame of FRAMES) {
      const { view } = resolveFrame(timeline, frame)
      if (!view.cursor.visible) {
        expect(overlay(frame, view)).not.toContain('data-film-cursor=')
        continue
      }
      visible += 1
      const html = overlay(frame, view)
      expect(html).toContain('data-film-cursor=')
      expect(html).toContain('data-film-cursor-label="Sofia"')
      expect(html).toContain('>Sofia</div>')
      expect(html).toContain('fill="#000"')
      expect(html).toContain('background:#0A0A0A')
      expect(html).not.toMatch(/2fd8ff|--arc|data-agent-cursor|Agent/i)
    }
    expect(visible).toBe(420)
  })

  test('the first film\u2019s pointer output is unchanged: without the human:label overlay the arrow has no pill', () => {
    const plain = parseTimeline({ ...JSON.parse(readFileSync(FILE, 'utf8')), events: JSON.parse(readFileSync(FILE, 'utf8')).events.filter((event: { id?: string }) => event.id !== 'human:label:Sofia') })
    const html = renderToStaticMarkup(createElement(FilmOverlays, { view: resolveFrame(plain, 200).view }))
    expect(html).toContain('data-film-cursor=')
    expect(html).not.toContain('data-film-cursor-label')
  })

  test('the tip is in the invoice while Sofia rests there, in the bill total from frame 129 until the handoff, and on the fee line from frame 300', () => {
    const at = (frame: number) => sampleGeometry(timeline, frame)
    const tip = (frame: number): [number, number] => [at(frame).cursor.x as number, at(frame).cursor.y as number]
    for (const frame of [0, 30, 59, 60, 70, 104]) expect(inside(FILM2_GUIDE_ANCHORS['guided-invoice'] as Rect, ...tip(frame))).toBe(true)
    for (let frame = 129; frame < 285; frame += 1) {
      expect(tip(frame)).toEqual([...GUIDE_POINTS.total])
      expect(inside(FILM2_GUIDE_ANCHORS['guided-total'] as Rect, ...tip(frame))).toBe(true)
    }
    for (let frame = 300; frame < 338; frame += 1) {
      expect(tip(frame)).toEqual([...GUIDE_POINTS.fee])
      expect(inside(FILM2_GUIDE_ANCHORS['handling-fee-line'] as Rect, ...tip(frame))).toBe(true)
    }
    for (let frame = 360; frame < 420; frame += 1) expect(inside(FILM2_GUIDE_ANCHORS['handling-fee-line'] as Rect, ...tip(frame))).toBe(true)
    expect(tip(419)).toEqual([...GUIDE_POINTS.add])
  })

  test('the two conditional clicks land on frames 60 (164.0 s) and 360 (174.0 s) and nothing else clicks', () => {
    const presses = FRAMES.filter((frame) => resolveFrame(timeline, frame).view.cursor.phase === 'press')
    expect(presses).toContain(60)
    expect(presses).toContain(360)
    expect(Math.min(...presses.filter((frame) => frame > 100))).toBe(360)
    expect(Math.max(...presses.filter((frame) => frame < 100))).toBeLessThan(70)
    expect(timeline.events.filter((event) => event.type === 'cursor' && event.click).map((event) => event.type === 'cursor' && event.frame + event.duration)).toEqual([60, 360])
  })
})

describe('determinism', () => {
  test('forward, reverse and shuffled seeks give identical markup on all 420 frames, and the view is a pure function of the frame', () => {
    const render = (frame: number): string => `${JSON.stringify(resolveFrame(timeline, frame))}|${renderToStaticMarkup(createElement(Film2Guide, { frame }))}|${overlay(frame)}`
    const forward = new Map(FRAMES.map((frame) => [frame, render(frame)]))
    let seed = 20261206
    const shuffled = [...FRAMES]
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      const j = seed % (i + 1)
      ;[shuffled[i], shuffled[j]] = [shuffled[j] as number, shuffled[i] as number]
    }
    for (const frame of [...FRAMES].reverse()) expect(render(frame)).toBe(forward.get(frame) as string)
    for (const frame of shuffled) expect(render(frame)).toBe(forward.get(frame) as string)
    for (const frame of [0, 150, 300, 360]) expect(guideViewAt(frame)).toEqual(guideViewAt(frame))
  })
})
