import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { authorClip, formatTimeline } from '../../scripts/author-product-clips'
import { CLIPS, startFrameOf } from '../../scripts/clips'
import { parseTimeline, resolveFrame, validateTimeline } from '@/film'
import type { Timeline } from '@/film'
import { jobCounts } from '@/state'
import type { Action, State, StateId } from '@/state'
import { HK_H4H, LK_L11 } from './clip-specs-breadth'
import { LK_L10 } from './clip-specs-heal'
import { ProductFilmSurface } from './FilmProduct'

const load = (spec: { readonly cut: string; readonly clipId: string }): Timeline =>
  parseTimeline(JSON.parse(readFileSync(path.resolve(import.meta.dir, '../../film', spec.cut, `${spec.clipId}.timeline.json`), 'utf8')))
const markup = (timeline: Timeline, frame: number): string => renderToStaticMarkup(createElement(ProductFilmSurface, { resolved: resolveFrame(timeline, frame) })).replaceAll('<!-- -->', '').replaceAll('&#x27;', "'").replaceAll('&amp;', '&')
const visible = (html: string, anchor: string): boolean => {
  const tag = new RegExp(`<[^>]*data-film-anchor="${anchor}"[^>]*>`).exec(html)
  if (!tag) throw new Error(`No element for anchor ${anchor}`)
  return !/display:\s*none/.test(tag[0])
}
const counts = (state: State): string => {
  const c = jobCounts(state)
  return `${c.verified}/${c.escalated}/${c.approval}/${c.unknown}`
}

interface Beat {
  readonly frame: number
  readonly phase: StateId
  readonly route: State['route']
  readonly text: readonly string[]
  /** Anchors that must be visible at that frame. */
  readonly shown: readonly string[]
}

const cases = [
  {
    spec: HK_H4H,
    duration: 480,
    start: 4260,
    seconds: 142,
    beats: [
      { frame: 20, phase: 'ST17', route: 'SC16', text: ['Operations Map', 'AP-RULE-009 Variance threshold', 'AP-RULE-017 Supplier handling fees', 'Supplier Invoice Reconciler', 'INC-0042', 'Workflow', 'Rule', 'Agent', 'Incident'], shown: ['map-agent'] },
      { frame: 80, phase: 'ST17', route: 'SC16', text: ['AP-RULE-009 Variance threshold', 'INC-0042', 'Evidence'], shown: ['map-agent', 'map-detail'] },
      { frame: 100, phase: 'ST19', route: 'SC31', text: ['Invoice approval threshold', '2.00%', '1.50%', 'effective Dec 1', '1 playbook', '1 agent', '34 tests'], shown: ['policy-impact', 'policy-diff'] },
      { frame: 125, phase: 'ST19', route: 'SC31', text: ['Needs Revalidation', 'Proposed boundary tests'], shown: ['policy-impact', 'boundary-tests'] },
      { frame: 158, phase: 'ST19', route: 'SC04', text: ['Known fix from AP East: Vendor tax ID format', 'Guide Me'], shown: ['hud-peer-fix', 'guide-me'] },
      { frame: 200, phase: 'ST20', route: 'SC10', text: ['12% discount', 'Requires Tier 3 approval - Daniel Okafor', 'Request approval'], shown: ['discount-draft', 'blocked-action', 'blocked-submit', 'request-approval'] },
      { frame: 235, phase: 'ST21', route: 'SC30', text: ['Version history', 'Playbook v1.0 · Approved for Guidance', 'Agent v0.1 · Candidate', 'Agent v0.2 · Candidate', 'Agent v1.0 · Released · Stage 3', 'Agent v1.1 · Repair'], shown: ['version-row', 'version-comparison'] },
      { frame: 170, phase: 'ST19', route: 'SC04', text: ['Check the vendor tax ID format'], shown: ['hud-peer-fix'] },
      { frame: 260, phase: 'ST22', route: 'SC33', text: ['Command Center', 'Verified outcomes', 'Exceptions', 'Incidents', 'Release state', 'JOB-0117', 'INC-0042 · Closed'], shown: ['command-center', 'cc-verified'] },
      { frame: 290, phase: 'ST23', route: 'SC34', text: ['Immutable change history', 'Export audit pack', 'Raw private media is not included.'], shown: ['audit-export', 'audit-drawer'] },
      { frame: 320, phase: 'ST24', route: 'SC35', text: ['Notifications', 'Approval Required', 'INC-0042 Contained', 'Confirm Kestrel handling-fee terms in writing'], shown: ['notifications', 'notification-toast'] },
      { frame: 375, phase: 'ST24', route: 'SC36', text: ['Observe', 'Guide', 'Assist', 'Run Supervised', 'Run Autonomously', '— Unavailable', 'Observe by per-meeting opt-in'], shown: ['capability-matrix', 'cap-row-netsuite'] },
      { frame: 440, phase: 'ST24', route: 'SC36', text: ['Zoom', 'HubSpot', 'Chrome', 'Observe by per-meeting opt-in', '— Unavailable'], shown: ['capability-matrix', 'cap-headers'] },
      { frame: 470, phase: 'ST24', route: 'SC33', text: ['8 Verified Complete', '2 Escalated', '0 Approval Required', '1 Outcome Unknown', 'Partially Complete'], shown: ['cc-verified'] },
    ] satisfies readonly Beat[],
  },
  {
    spec: LK_L11,
    duration: 600,
    start: 4320,
    seconds: 144,
    beats: [
      { frame: 50, phase: 'ST17', route: 'SC16', text: ['Operations Map', 'Supplier Invoice Reconciler', 'INC-0042'], shown: ['map-agent', 'map-detail'] },
      { frame: 100, phase: 'ST19', route: 'SC31', text: ['2.00%', '1.50%', 'effective Dec 1', '1 playbook', '1 agent', '34 tests', 'Needs Revalidation', 'Proposed boundary tests'], shown: ['policy-impact', 'boundary-tests'] },
      { frame: 140, phase: 'ST19', route: 'SC04', text: ['Known fix from AP East: Vendor tax ID format', 'Guide Me'], shown: ['hud-peer-fix', 'guide-me'] },
      { frame: 170, phase: 'ST19', route: 'SC04', text: ['Check the vendor tax ID format'], shown: ['hud-peer-fix'] },
      { frame: 200, phase: 'ST20', route: 'SC10', text: ['12% discount', 'Requires Tier 3 approval - Daniel Okafor', 'Request approval'], shown: ['blocked-action', 'blocked-submit'] },
      { frame: 250, phase: 'ST22', route: 'SC33', text: ['8 Verified Complete', '2 Escalated', '1 Outcome Unknown', 'INC-0042 · Closed', 'v1.1 · Expanded'], shown: ['command-center'] },
      { frame: 290, phase: 'ST22', route: 'SC33', text: ['14-Day X-Ray', 'Scope', 'Evidence quality', 'Privacy'], shown: ['cc-xray'] },
      { frame: 320, phase: 'ST23', route: 'SC34', text: ['Immutable change history', 'Export audit pack', 'Raw private media is not included.'], shown: ['audit-export', 'audit-drawer'] },
      { frame: 350, phase: 'ST24', route: 'SC35', text: ['Notifications', 'Approval Required', 'INC-0042 Contained', 'Confirm Kestrel handling-fee terms in writing'], shown: ['notifications', 'notice-expanded'] },
      { frame: 375, phase: 'ST24', route: 'SC36', text: ['Salesforce', 'Outlook', 'Excel', 'Teams', 'Meet', 'Edge', 'Gmail', 'NetSuite', 'Google Sheets', 'Slack', 'Zoom', 'HubSpot', 'Chrome'], shown: ['adapter-tiles'] },
      { frame: 400, phase: 'ST24', route: 'SC36', text: ['Observe', 'Guide', 'Assist', 'Run Supervised', 'Run Autonomously', '— Unavailable'], shown: ['capability-matrix', 'cap-headers'] },
      { frame: 495, phase: 'ST24', route: 'SC36', text: ['Observe by per-meeting opt-in'], shown: ['cap-row-zoom'] },
    ] satisfies readonly Beat[],
  },
] as const

describe('breadth timelines', () => {
  for (const c of cases) {
    const timeline = load(c.spec)
    const source = readFileSync(path.resolve(import.meta.dir, '../../film', c.spec.cut, `${c.spec.clipId}.timeline.json`), 'utf8')
    const at = (frame: number) => resolveFrame(timeline, frame)
    const actionFrames = (type: Action['type']): number[] => timeline.events.flatMap((event) => (event.type === 'action' && event.action.type === type ? [event.frame] : []))

    describe(c.spec.clipId, () => {
      test('matches the authored spec, registry and timeline contract', () => {
        const clip = CLIPS.find((row) => row.clipId === c.spec.clipId)
        expect(source).toBe(formatTimeline(authorClip(c.spec)))
        expect(validateTimeline(timeline)).toEqual([])
        expect(timeline.durationFrames).toBe(c.duration)
        expect(timeline.filmStartFrame).toBe(c.start)
        expect(clip?.frames).toBe(c.duration)
        expect(clip?.startSeconds).toBe(c.seconds)
        expect(clip && startFrameOf(clip)).toBe(c.start)
        for (const event of timeline.events) expect(event.entry).toBe(c.spec.entryAt(event.frame))
      }, 120_000)

      test('shows each storyboard entry state with its exact labels and anchors', () => {
        for (const beat of c.beats) {
          const state = at(beat.frame).state
          expect({ frame: beat.frame, phase: state.phase, route: state.route }).toEqual({ frame: beat.frame, phase: beat.phase, route: beat.route })
          const html = markup(timeline, beat.frame)
          for (const label of beat.text) expect({ frame: beat.frame, label, found: html.includes(label) }).toEqual({ frame: beat.frame, label, found: true })
          for (const anchor of beat.shown) expect({ frame: beat.frame, anchor, visible: visible(html, anchor) }).toEqual({ frame: beat.frame, anchor, visible: true })
        }
      }, 60_000)

      test('keeps the job, hold, approval, restore and export boundaries on every frame', () => {
        for (let frame = 0; frame < c.duration; frame += 1) {
          const state = at(frame).state
          expect({ frame, counts: counts(state) }).toEqual({ frame, counts: '8/2/0/1' })
          expect({ frame, unknown: state.job.outcomes['INV-48220'] }).toEqual({ frame, unknown: 'unknown' })
          expect({ frame, request: state.unsafeRequest }).toEqual({ frame, request: 'blocked' })
          expect({ frame, restored: state.restoredVersion }).toEqual({ frame, restored: null })
          expect({ frame, exported: state.audit.includes('A15') }).toEqual({ frame, exported: false })
          expect({ frame, running: state.running }).toEqual({ frame, running: { simulation: false, job: false, regression: false } })
          expect({ frame, toast: state.ui.breadth.notifications.toast === null || state.route === 'SC35' }).toEqual({ frame, toast: true })
        }
      })

      test('lands the clicks as separate reducer events and never sends a request, approval or export', () => {
        for (const type of ['REQUEST_APPROVAL', 'DENY_UNSAFE_REQUEST', 'RESTORE_VERSION', 'EXPORT_AUDIT_PACK', 'APPROVE', 'RESET'] as const) expect(actionFrames(type)).toEqual([])
        expect(actionFrames('SURFACE_TOAST').length).toBeLessThanOrEqual(1)
        expect(actionFrames('SELECT_MAP_NODE')).toHaveLength(1)
        expect(actionFrames('OPEN_GUIDE')).toHaveLength(1)
      })

      test('shuffled direct seeks reproduce linear state and anchors', () => {
        const signature = (frame: number): string => {
          const resolved = at(frame)
          return JSON.stringify([resolved.state, resolved.view.anchors])
        }
        const linear = Array.from({ length: c.duration }, (_, frame) => signature(frame))
        const shuffled = Array.from({ length: c.duration }, (_, frame) => frame).sort((a, b) => ((a * 137) % c.duration) - ((b * 137) % c.duration))
        for (const frame of shuffled) expect(signature(frame)).toBe(linear[frame] as string)
      })
    })
  }

  test('audit displays the recorded completed v0.2 evaluation without inventing an actor', () => {
    const html = markup(load(LK_L11), 305)
    for (const value of ['Actor: not recorded', 'Evaluation', 'SIM-AP-RECON v0.2', '28 scenarios', '22 Passed · 6 Passed — Expected Safe Escalation · 0 Failed']) expect(html).toContain(value)
  })

  test('H-123 and L-153 keep the blocked action blocked and the notification toast singular', () => {
    const hk = load(HK_H4H)
    const lk = load(LK_L11)
    expect(markup(hk, 200)).not.toMatch(/Approved|Submitted/)
    expect(markup(lk, 215)).not.toMatch(/Approved|Submitted/)
    expect((markup(hk, 320).match(/data-film-anchor="notification-toast"/g) ?? []).length).toBe(1)
    expect(resolveFrame(hk, 305).state.ui.breadth.notifications.toast).toBeNull()
    expect(resolveFrame(hk, 306).state.ui.breadth.notifications.toast).toBe('N-02')
  })

  describe('CAP-09: the product draws the hk-h4h-breadth motion beats', () => {
    const hk = load(HK_H4H)
    const html = (frame: number) => markup(hk, frame)
    /** The inline style of the first drawn surface inside the element carrying `anchor`. */
    const surface = (frame: number, anchor: string): string => {
      const at = html(frame).indexOf(`data-film-anchor="${anchor}"`)
      if (at < 0) throw new Error(`No element for anchor ${anchor}`)
      const tag = /<(?:div|span)[^>]*class="absolute inset-0[^"]*"(?: style="([^"]*)")?/.exec(html(frame).slice(at))
      return tag?.[1] ?? ''
    }
    const settled = (style: string): boolean => !/opacity|transform/.test(style)

    test('H-117 selects without the detail card; H-119 slides it in f66 to f70', () => {
      expect(resolveFrame(hk, 14).state.ui.breadth.map).toEqual({ view: 'graph', selected: 'agent', detail: false })
      for (const frame of [14, 40, 65]) expect({ frame, shown: visible(html(frame), 'map-detail') }).toEqual({ frame, shown: false })
      expect(surface(66, 'map-detail')).toContain('opacity:0')
      expect(surface(68, 'map-detail')).toMatch(/translateX\((?!0\.000)/)
      expect(settled(surface(70, 'map-detail'))).toBe(true)
      expect(hk.events.some((event) => event.type === 'cursor' && event.frame === 60 && event.target !== undefined)).toBe(false)
    })

    test('H-120 change card enters f90 to f102; H-121 statuses and boundary tests resolve f120 to f124', () => {
      expect(surface(90, 'policy-diff')).toContain('opacity:0')
      expect(surface(96, 'policy-diff')).toMatch(/translateY/)
      expect(settled(surface(102, 'policy-diff'))).toBe(true)
      for (const frame of [102, 119, 120]) {
        expect({ frame, status: html(frame).includes('Needs Revalidation'), glyph: html(frame).includes('data-glyph="revalidation"') }).toEqual({ frame, status: false, glyph: false })
      }
      expect(html(121).match(/Needs Revalidation/g)).toHaveLength(3)
      expect(html(121).match(/data-glyph="revalidation"/g)).toHaveLength(3)
      expect(surface(122, 'boundary-tests')).toMatch(/opacity/)
      expect(settled(surface(124, 'boundary-tests'))).toBe(true)
    })

    test('decision 9: no triangle on the map incident node, the NetSuite tax banner or the approval notice', () => {
      expect(html(20)).toContain('lucide-octagon-alert')
      for (const frame of [20, 158, 200, 260, 320, 340, 400, 470]) expect({ frame, triangle: /lucide-(triangle-alert|alert-triangle)/.test(html(frame)) }).toEqual({ frame, triangle: false })
      expect(html(158)).toContain('Vendor tax ID format')
      expect(html(320)).toMatch(/data-glyph="approval"[^]*Approval Required/)
    })

    test('H-123 stop glyph enters f180 to f184 beside text present from f180', () => {
      const glyph = (frame: number) => /<svg[^>]*lucide-shield-alert[^>]*>/.exec(html(frame))?.[0] ?? ''
      expect(html(180)).toContain('Requires Tier 3 approval - Daniel Okafor')
      expect(glyph(180)).toContain('opacity:0')
      expect(glyph(182)).toMatch(/scale\(0\.[6-9]/)
      expect(glyph(184)).not.toMatch(/opacity|scale/)
    })

    test('H-125 panels settle f240 to f251; the f450 return is settled', () => {
      for (const anchor of ['cc-verified', 'cc-exceptions', 'cc-incidents', 'cc-release']) {
        expect(surface(240, anchor)).toContain('opacity:0')
        expect(surface(245, anchor)).toMatch(/translateY/)
        expect({ anchor, settled: /opacity:1(;|$)/.test(surface(251, anchor)) && !/transform/.test(surface(251, anchor)) }).toEqual({ anchor, settled: true })
        for (const frame of [450, 451, 479]) expect({ anchor, frame, style: surface(frame, anchor) }).toEqual({ anchor, frame, style: 'opacity:1' })
      }
    })

    test('H-129 rows assemble 2 frames apart from f360; H-131 scrolls 80 px f420 to f437', () => {
      const order = ['cap-row-gmail', 'cap-row-netsuite', 'cap-row-google-sheets', 'cap-row-slack', 'cap-row-zoom', 'cap-row-hubspot', 'cap-row-chrome']
      order.forEach((anchor, index) => {
        const start = 360 + 2 * index
        if (index > 0) expect({ anchor, before: visible(html(start - 1), anchor) }).toEqual({ anchor, before: false })
        expect({ anchor, start: visible(html(start), anchor) }).toEqual({ anchor, start: true })
        expect({ anchor, settled: settled(surface(start + 5, anchor)) }).toEqual({ anchor, settled: true })
      })
      expect(visible(html(360), 'cap-headers')).toBe(true)
      expect(visible(html(373), 'cap-extras')).toBe(false)
      expect(visible(html(374), 'cap-extras')).toBe(true)
      const shift = (frame: number) => Number(/translateY\((-?[\d.]+)px\)/.exec(html(frame).slice(html(frame).indexOf('Capability matrix rows')))?.[1])
      expect(Math.abs(shift(420))).toBe(0)
      expect(shift(428)).toBeLessThan(0)
      expect(shift(438)).toBe(-80)
      expect(shift(449)).toBe(-80)
      for (const frame of [420, 438]) for (const anchor of order) expect({ frame, anchor, shown: visible(html(frame), anchor) }).toEqual({ frame, anchor, shown: false })
      expect(html(440).match(/data-capability-cell=/g)).toHaveLength(35)
    })
  })

  test('the launch cut shows the version history at the end of the heal clip: SC30, dark, explanation after 02:23', () => {
    const timeline = load(LK_L10)
    expect(validateTimeline(timeline)).toEqual([])
    expect(resolveFrame(timeline, 554).state.route).toBe('SC29')
    for (const frame of [555, 570, 584]) {
      const state = resolveFrame(timeline, frame).state
      expect({ frame, phase: state.phase, route: state.route, theme: state.theme, hint: state.ui.breadth.versions.hint }).toEqual({ frame, phase: 'ST21', route: 'SC30', theme: 'dark', hint: false })
      expect({ frame, hint: visible(markup(timeline, frame), 'version-restore-hint') }).toEqual({ frame, hint: false })
    }
    for (const frame of [585, 614]) {
      const state = resolveFrame(timeline, frame).state
      expect({ frame, hint: state.ui.breadth.versions.hint, restored: state.restoredVersion, closed: state.incident.status }).toEqual({ frame, hint: true, restored: null, closed: 'closed' })
      expect({ frame, hint: visible(markup(timeline, frame), 'version-restore-hint') }).toEqual({ frame, hint: true })
      expect(markup(timeline, frame)).toContain('Restore affects future eligible work, not prior business effects')
    }
    const html = markup(timeline, 570)
    for (const label of ['Version history', 'Compare', 'Restore previous approved version', 'Agent v1.1 · Repair']) expect(html).toContain(label)
    expect(timeline.events.some((event) => event.type === 'action' && event.action.type === 'RESTORE_VERSION')).toBe(false)
  })
})
