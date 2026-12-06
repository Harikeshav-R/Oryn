import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { authorClip, formatTimeline } from '../../scripts/author-product-clips'
import { FILM_SURFACES } from '@/app/film-surfaces'
import { FILM2_VALUE } from '@/data/film2'
import { EVIDENCE_LABELS, FILM2_STATUS, JOB_0118_CASES, PAYMENT_RUN_ID } from '@/data/job-0118'
import { parseTimeline, resolveFrame, sampleGeometry, validateTimeline } from '@/film'
import type { Rect } from '@/film'
import { CLIP_SPECS } from './clip-specs'
import { Film2Verify, Film2VerifySurface } from './Film2Verify'
import {
  FILM2_VERIFY_ANCHORS,
  VERIFY_BILL,
  VERIFY_CASE,
  VERIFY_HEADER,
  VERIFY_LIST,
  VERIFY_NOTIFICATION,
  VERIFY_SCHEDULE,
  VERIFY_TALLY,
} from './film2-verify-layout'
import { batchTally, VERIFY_FRAMES, VERIFY_READBACK_END, verifyViewAt } from './film2-verify-model'

const FILE = new URL('../../film/film2/f2-n7-verify.timeline.json', import.meta.url)
const spec = CLIP_SPECS.find((candidate) => candidate.clipId === 'f2-n7-verify')
if (!spec) throw new Error('f2-n7-verify has no clip spec')
const timeline = parseTimeline(JSON.parse(readFileSync(FILE, 'utf8')))
const FRAMES = Array.from({ length: 540 }, (_, i) => i)

const cache = new Map<number, string>()
const screen = (frame: number): string => {
  let html = cache.get(frame)
  if (html === undefined) {
    html = renderToStaticMarkup(createElement(Film2VerifySurface, { resolved: resolveFrame(timeline, frame) }))
    cache.set(frame, html)
  }
  return html
}
const text = (html: string): string => html.replace(/<[^>]*>/g, '').replaceAll('&#x27;', "'").replaceAll('&amp;', '&')
const tagsOf = (html: string, attribute: string): string[] => html.match(new RegExp(`<[^>]*${attribute}[^>]*>`, 'g')) ?? []
/** The status cells on screen (not `display: none`) at a frame, by their `data-status` value. */
const visibleStatuses = (html: string): string[] =>
  tagsOf(html, 'data-status="[\\w-]+"').filter((tag) => !/display:\s*none/.test(tag)).map((tag) => /data-status="([\w-]+)"/.exec(tag)?.[1] as string)
const anchorShown = (html: string, name: string): boolean => {
  const tag = tagsOf(html, `data-film-anchor="${name}"`)[0]
  if (!tag) throw new Error(`no element for anchor ${name}`)
  return !/display:\s*none/.test(tag)
}
/** The text of one tally cell: from its marker to the next cell (or the end of the tally list). */
const countCell = (html: string, key: string): string => {
  const from = html.indexOf(`data-count="${key}"`)
  const next = html.indexOf('data-count=', from + 1)
  return text(html.slice(html.indexOf('>', from) + 1, next === -1 ? html.indexOf('</dl>', from) : next))
}
const evidenceOf = (html: string, name: string): string => /data-evidence="(\w+)"/.exec(tagsOf(html, `data-film-anchor="${name}"`)[0] as string)?.[1] as string
/** The anchors the storyboard targets, with the frames each is on screen. */
const ON_SCREEN: Readonly<Record<string, (frame: number) => boolean>> = {
  'verification-case': () => true,
  'bill-record-evidence': () => true,
  'payment-schedule-evidence': () => true,
  'outcome-verified': (frame) => frame >= 180 && frame < 240,
  'not-verified': (frame) => frame >= 240 && frame < 360,
  'hold-action': (frame) => frame >= 360,
  'priya-notification': (frame) => frame >= 390,
  'batch-tally': (frame) => frame >= 420,
}

describe('f2-n7-verify clip', () => {
  test('the registered surface is the Film 2 verification view and the committed timeline is the authored one', () => {
    expect(FILM_SURFACES['film2/f2-n7-verify']).toBe(Film2VerifySurface)
    expect(validateTimeline(timeline)).toEqual([])
    expect(readFileSync(FILE, 'utf8')).toBe(formatTimeline(authorClip(spec)))
    expect(timeline.durationFrames).toBe(540)
    expect(timeline.filmStartFrame).toBe(4320)
  })

  test('declares every F2-SC-03 anchor in kebab case at the authored coordinates', () => {
    expect(Object.keys(timeline.anchors).sort()).toEqual([
      'bill-record-evidence', 'batch-tally', 'hold-action', 'not-verified', 'outcome-verified', 'payment-schedule-evidence', 'priya-notification', 'verification-case',
    ].sort())
    for (const name of Object.keys(timeline.anchors)) expect(name).toMatch(/^[a-z]+(-[a-z0-9]+)*$/)
    for (const [name, rect] of Object.entries(FILM2_VERIFY_ANCHORS)) expect(timeline.anchors[name]?.rect).toEqual(rect)
  })

  test('essential content stays above y600 on the 1280x720 canvas and the evidence rows sit inside the case card', () => {
    for (const rect of [...Object.values(FILM2_VERIFY_ANCHORS), VERIFY_HEADER, VERIFY_LIST]) {
      expect(rect.x).toBeGreaterThanOrEqual(0)
      expect(rect.x + rect.width).toBeLessThanOrEqual(1280)
      expect(rect.y).toBeGreaterThanOrEqual(44)
      expect(rect.y + rect.height).toBeLessThanOrEqual(600)
    }
    for (const row of [VERIFY_BILL, VERIFY_SCHEDULE, FILM2_VERIFY_ANCHORS['outcome-verified'], FILM2_VERIFY_ANCHORS['not-verified'], FILM2_VERIFY_ANCHORS['hold-action']] as Rect[]) {
      expect(row.x).toBeGreaterThanOrEqual(VERIFY_CASE.x)
      expect(row.x + row.width).toBeLessThanOrEqual(VERIFY_CASE.x + VERIFY_CASE.width)
      expect(row.y).toBeGreaterThanOrEqual(VERIFY_CASE.y)
      expect(row.y + row.height).toBeLessThanOrEqual(VERIFY_CASE.y + VERIFY_CASE.height)
    }
    // The stacked panels never overlap: case, notification, tally.
    expect(VERIFY_CASE.y + VERIFY_CASE.height).toBeLessThanOrEqual(VERIFY_NOTIFICATION.y)
    expect(VERIFY_NOTIFICATION.y + VERIFY_NOTIFICATION.height).toBeLessThanOrEqual(VERIFY_TALLY.y)
    expect(VERIFY_LIST.x + VERIFY_LIST.width).toBeLessThanOrEqual(VERIFY_CASE.x)
  })

  test('every anchor rectangle is valid on the frames it is on screen and reports hidden on the others; the sidecar agrees with the DOM; no pointer', () => {
    for (const frame of FRAMES) {
      const geometry = sampleGeometry(timeline, frame)
      for (const [name, rect] of Object.entries(FILM2_VERIFY_ANCHORS)) {
        const shown = (ON_SCREEN[name] as (frame: number) => boolean)(frame)
        expect(anchorShown(screen(frame), name)).toBe(shown)
        expect(geometry.anchors[name]?.rect ?? null).toEqual(shown ? rect : null)
      }
      expect(geometry.cursor.visible).toBe(false)
      expect(screen(frame).includes('data-film-cursor')).toBe(false)
    }
  })

  test('the storyboard entries cover the clip at their frames (amendment A2: S-704 f360, S-705 f420)', () => {
    const at = (frame: number): string => spec.entryAt(frame)
    expect([0, 119].map(at)).toEqual(['S-701', 'S-701'])
    expect([120, 239].map(at)).toEqual(['S-702', 'S-702'])
    expect([240, 359].map(at)).toEqual(['S-703', 'S-703'])
    expect([360, 419].map(at)).toEqual(['S-704', 'S-704'])
    expect([420, 435, 539].map(at)).toEqual(['S-705', 'S-705', 'S-705'])
    expect(VERIFY_FRAMES.tallyOpen).toBe(420)
    expect(VERIFY_FRAMES.tallyLands).toBe(435)
  })
})

describe('status strings and glyphs', () => {
  test('the film-only labels and glyphs are exactly check, hollow circle, pause bars and arrow', () => {
    expect(FILM2_STATUS).toEqual({
      verified: { label: 'Outcome Verified', glyph: '✓' },
      held: { label: 'Held', glyph: '‖' },
      escalated: { label: 'Escalated', glyph: '↗' },
      'not-verified': { label: 'Observed Complete — Not Verified', glyph: '○' },
    })
    expect(EVIDENCE_LABELS).toEqual({ bill: 'NetSuite bill record', schedule: 'Payment schedule', missing: 'No bill record found' })
    expect(PAYMENT_RUN_ID).toBe('PAY-1207')
  })

  test('each status is drawn as its glyph plus its label, and the label text carries the state without colour', () => {
    const cell = (html: string, status: string): string => {
      const from = html.indexOf(`data-status="${status}"`)
      return text(html.slice(html.indexOf('>', from) + 1, html.indexOf('</div>', from)))
    }
    expect(cell(screen(200), 'verified')).toBe('✓Outcome Verified')
    expect(cell(screen(300), 'not-verified')).toBe('○Observed Complete — Not Verified')
    expect(cell(screen(400), 'held')).toBe('‖Held')
    expect(screen(300)).toContain('data-glyph="not-verified"')
    expect(screen(400)).toContain('data-glyph="held"')
    expect(screen(200)).toContain('data-glyph="verified"')
  })

  test('the first film keeps its own labels', () => {
    const source = readFileSync(new URL('../data/status.ts', import.meta.url), 'utf8')
    expect(source).not.toContain('Outcome Verified')
    expect(source).not.toContain('Observed Complete')
  })
})

describe('INV-48210: evidence first, then the stamp', () => {
  test('both evidence rows are empty and the status is still pending until Oryn reads each one back', () => {
    for (const frame of [0, 60, VERIFY_FRAMES.billFound - 1]) {
      const html = screen(frame)
      expect(evidenceOf(html, 'bill-record-evidence')).toBe('empty')
      expect(evidenceOf(html, 'payment-schedule-evidence')).toBe('empty')
      expect(html).not.toContain('BILL-48210')
      expect(html).not.toContain('PAY-1207')
      expect(visibleStatuses(html)).toEqual(['pending'])
      expect(text(html)).toContain('Submitted · Not yet verified')
    }
  })

  test('BILL-48210 lands first, PAY-1207 a second later, and the stamp only after both', () => {
    expect(evidenceOf(screen(VERIFY_FRAMES.billFound), 'bill-record-evidence')).toBe('found')
    expect(text(screen(VERIFY_FRAMES.billFound))).toContain('BILL-48210')
    expect(evidenceOf(screen(VERIFY_FRAMES.billFound), 'payment-schedule-evidence')).toBe('empty')
    expect(screen(VERIFY_FRAMES.scheduleFound - 1)).not.toContain('PAY-1207')
    expect(text(screen(VERIFY_FRAMES.scheduleFound))).toContain('PAY-1207')
    expect(VERIFY_FRAMES.billFound).toBeLessThan(VERIFY_FRAMES.scheduleFound)
    expect(VERIFY_FRAMES.scheduleFound).toBeLessThan(VERIFY_FRAMES.verified)
  })

  test('the verified stamp is on no frame before frame 180, and on every frame it shows both readbacks are on screen', () => {
    for (const frame of FRAMES) {
      const html = screen(frame)
      const verified = visibleStatuses(html).includes('verified')
      expect(verified).toBe(frame >= VERIFY_FRAMES.verified && frame < VERIFY_FRAMES.switchCase)
      if (verified) {
        expect(text(html)).toContain('BILL-48210')
        expect(text(html)).toContain('PAY-1207')
        expect(evidenceOf(html, 'bill-record-evidence')).toBe('found')
        expect(evidenceOf(html, 'payment-schedule-evidence')).toBe('found')
      }
      // Exactly one status is on screen at a time.
      expect(visibleStatuses(html)).toHaveLength(1)
    }
  })

  test('a case without both readbacks never reaches Outcome Verified', () => {
    for (const frame of FRAMES) {
      const view = verifyViewAt(frame)
      if (view.status === 'verified') {
        expect(view.bill.state).toBe('found')
        expect(view.schedule.state).toBe('found')
        expect(view.item.outcome).toBe('verified')
      }
    }
  })
})

describe('INV-48213: not verified, then held, then Priya notified', () => {
  test('from frame 240 the list is on INV-48213 (Orchard Lane Foods, $12,480.00, PO-1036) with no bill record and an empty schedule', () => {
    for (const frame of [240, 300, 359, 400, 539]) {
      const html = screen(frame)
      expect(html).toContain('data-case="INV-48213"')
      expect(html).toContain('aria-label="Verification of INV-48213"')
      expect(text(html)).toContain('Orchard Lane Foods · PO-1036 · $12,480.00')
      expect(evidenceOf(html, 'bill-record-evidence')).toBe('missing')
      expect(evidenceOf(html, 'payment-schedule-evidence')).toBe('empty')
      expect(text(html)).toContain('No bill record found')
      expect(html).not.toContain('BILL-48213')
      expect(html).toContain('<li data-case="INV-48213" aria-current="true"')
    }
    expect(screen(239)).toContain('<li data-case="INV-48210" aria-current="true"')
  })

  test('hollow circle plus Observed Complete — Not Verified on frames 240 to 359, never a verified check', () => {
    for (let frame = 240; frame < 360; frame += 1) {
      expect(visibleStatuses(screen(frame))).toEqual(['not-verified'])
    }
    for (let frame = 240; frame < 540; frame += 1) expect(visibleStatuses(screen(frame))).not.toContain('verified')
  })

  test('the status moves to Held at frame 360 and Priya notified appears at frame 390, after the not-verified state', () => {
    expect(visibleStatuses(screen(359))).toEqual(['not-verified'])
    expect(visibleStatuses(screen(360))).toEqual(['held'])
    expect(anchorShown(screen(389), 'priya-notification')).toBe(false)
    expect(anchorShown(screen(390), 'priya-notification')).toBe(true)
    expect(text(screen(390))).toContain('Priya notified')
    expect(VERIFY_FRAMES.switchCase).toBeLessThan(VERIFY_FRAMES.held)
    expect(VERIFY_FRAMES.held).toBeLessThan(VERIFY_FRAMES.notified)
    for (let frame = 360; frame < 540; frame += 1) expect(visibleStatuses(screen(frame))).toEqual(['held'])
    // The hold is operational: the held state says the invoice is still Observed Complete — Not Verified.
    expect(text(screen(400))).toContain('Operational hold · Observed Complete — Not Verified')
  })

  test('the fixture marks INV-48213 held and notified without adding it to the Held tally bucket', () => {
    const item = JOB_0118_CASES.find((candidate) => candidate.invoice === 'INV-48213')
    expect(item).toMatchObject({ outcome: 'not-verified', operationalHold: true, notification: 'Priya notified' })
    expect(item?.evidence).toEqual({ billRecordId: null, billRecordReadback: false, paymentRunId: null, paymentScheduleReadback: false })
  })
})

describe('the batch tally', () => {
  test('derived from JOB_0118_CASES: 196 / 15 / 2 / 1 = 214, four mutually exclusive buckets', () => {
    const tally = batchTally()
    expect(tally).toEqual({ verified: 196, held: 15, escalated: 2, notVerified: 1, total: 214 })
    expect(tally.verified + tally.held + tally.escalated + tally.notVerified).toBe(tally.total)
    expect(tally.total).toBe(JOB_0118_CASES.length)
    expect(tally).toMatchObject({ verified: FILM2_VALUE.verified, held: FILM2_VALUE.held, escalated: FILM2_VALUE.escalated, notVerified: FILM2_VALUE.notVerified })
  })

  test('the not-verified case is in no other bucket; the operational hold is not the Held bucket', () => {
    const notVerified = JOB_0118_CASES.filter((item) => item.outcome === 'not-verified')
    expect(notVerified.map((item) => item.invoice)).toEqual(['INV-48213'])
    for (const outcome of ['verified', 'held', 'escalated'] as const) {
      expect(JOB_0118_CASES.filter((item) => item.outcome === outcome).some((item) => item.invoice === 'INV-48213')).toBe(false)
    }
    // 16 invoices are operationally held (15 Held plus INV-48213); the Held bucket stays 15.
    expect(JOB_0118_CASES.filter((item) => item.operationalHold)).toHaveLength(16)
    expect(batchTally().held).toBe(15)
    // The tally follows the cases it is given, not a constant.
    expect(batchTally(JOB_0118_CASES.slice(0, 11))).toEqual({ verified: 7, held: 1, escalated: 2, notVerified: 1, total: 11 })
  })

  test('hidden before frame 420; open with no counts until frame 435; landed with the four counts, labels and the sum from frame 435', () => {
    expect(anchorShown(screen(419), 'batch-tally')).toBe(false)
    expect(anchorShown(screen(420), 'batch-tally')).toBe(true)
    for (const frame of [420, 430, 434]) {
      const html = screen(frame)
      expect(text(html.slice(html.indexOf('aria-label="Batch result"')))).not.toMatch(/\b(196|15|214)\b/)
      expect(screen(frame)).toContain('data-tally="open"')
    }
    for (const frame of [435, 440, 480, 539]) {
      const html = screen(frame)
      expect(html).toContain('data-tally="landed"')
      const cells = ['verified', 'held', 'escalated', 'notVerified'].map((key) => countCell(html, key))
      expect(cells[0]).toContain('196')
      expect(cells[0]).toContain('Outcome Verified')
      expect(cells[1]).toContain('15')
      expect(cells[1]).toContain('Held')
      expect(cells[2]).toContain('2')
      expect(cells[2]).toContain('Escalated')
      expect(cells[3]).toContain('1')
      expect(cells[3]).toContain('Observed Complete — Not Verified')
      expect(text(html)).toContain('196 + 15 + 2 + 1 = 214 invoices')
    }
  })

  test('never implies 214 verified: 214 appears only as the total of the four buckets', () => {
    for (const frame of [435, 500, 539]) {
      const plain = text(screen(frame))
      expect(plain).not.toMatch(/214\s*(Outcome Verified|verified)/i)
      expect(plain.match(/\b214\b/g)).toHaveLength(1)
      expect(plain).toContain('= 214 invoices')
    }
  })
})

describe('cyan, zoom and wording', () => {
  test('cyan appears only on the ring while Oryn reads back (frames 0 to 179) and goes dark when the stamp lands', () => {
    for (const frame of FRAMES) {
      const html = screen(frame)
      const cyan = /--arc|2fd8ff|text-arc|data-running="true"/i.test(html)
      expect(cyan).toBe(frame < VERIFY_READBACK_END)
      expect(html.includes('data-readback="running"')).toBe(frame < VERIFY_READBACK_END)
      expect(html.includes('data-readback="complete"')).toBe(frame >= VERIFY_READBACK_END)
    }
    expect(VERIFY_READBACK_END).toBe(VERIFY_FRAMES.verified)
    // Cyan is on the ring itself, nowhere near a stamp, status, notification or tally.
    const running = screen(60)
    for (const cell of tagsOf(running, 'data-status="[\\w-]+"')) expect(cell).not.toMatch(/arc/i)
    expect(text(screen(60))).toContain('Oryn is reading back')
    expect(text(screen(180))).toContain('Readback complete')
  })

  test('nothing is zoomed, scaled or panned on any frame', () => {
    for (const frame of FRAMES) expect(screen(frame)).not.toMatch(/scale\(|zoom|translate/i)
  })

  test('the words prototype, mock and fixture never appear, and a later run (INV-49301 to INV-49303, INC-0051) does not', () => {
    for (const frame of FRAMES) {
      const html = screen(frame)
      expect(html).not.toMatch(/prototype|mock|fixture/i)
      expect(html).not.toMatch(/INV-4930[1-3]|INC-0051/)
    }
  })
})

describe('determinism', () => {
  test('forward, reverse and shuffled seeks give identical markup on all 540 frames, and the view is a pure function of the frame', () => {
    const render = (frame: number): string => `${JSON.stringify(resolveFrame(timeline, frame))}|${renderToStaticMarkup(createElement(Film2Verify, { frame }))}`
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
    for (const frame of [0, 150, 300, 435]) expect(verifyViewAt(frame)).toEqual(verifyViewAt(frame))
  })
})
