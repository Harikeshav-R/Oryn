import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { FILM_SURFACES } from '@/app/film-surfaces'
import { SUITE_SIZE, suiteTotals } from '@/data/simulation'
import { parseTimeline, resolveFrame } from '@/film'
import { Film2LearnSurface } from './Film2Learn'
import { LEARN_TEXT } from './film2-learn-model'

const timeline = parseTimeline(JSON.parse(readFileSync(new URL('../../film/film2/f2-n5-learn.timeline.json', import.meta.url), 'utf8')))
const frames = Array.from({ length: 840 }, (_, frame) => frame)
const cache = new Map<number, string>()
const screen = (frame: number): string => {
  let html = cache.get(frame)
  if (html === undefined) {
    html = renderToStaticMarkup(createElement(Film2LearnSurface, { resolved: resolveFrame(timeline, frame) }))
    cache.set(frame, html)
  }
  return html
}
const text = (html: string): string => html.replace(/<[^>]*>/g, '').replaceAll('&#x27;', "'").replaceAll('&amp;', '&')
const oracle = {
  demos: ['D1 · Priya Nair · INV-48203', 'D2 · Priya Nair · INV-48204', 'D3 · Jamal Carter · INV-48207'],
  candidate: 'Workflow Candidate', guidance: 'Approved for Guidance', draft: 'Agent draft',
  apps: ['Gmail', 'NetSuite', 'Google Sheets'], stop: 'Never guess an amount',
  suite: 'SIM-AP-RECON', result: '22 passed · 6 expected safe escalations · 0 failed',
  agent: 'Supplier Invoice Reconciler v1.0', stage: 'Supervised Assist',
} as const

const first = (value: string): number => {
  const found = frames.find((frame) => text(screen(frame)).includes(value))
  if (found === undefined) throw new Error(`${value} never appears.`)
  return found
}

describe('f2-n5-learn storyboard strings', () => {
  test('fixture-derived copy matches the storyboard and suite arithmetic', () => {
    expect(FILM_SURFACES['film2/f2-n5-learn']).toBe(Film2LearnSurface)
    expect(LEARN_TEXT.demonstrations.map((demo) => demo.title)).toEqual([...oracle.demos])
    expect(LEARN_TEXT.demonstrationIds).toBe('D1 · D2 · D3')
    for (const frame of [180, 239]) expect(text(screen(frame))).toContain(LEARN_TEXT.demonstrationIds)
    expect([LEARN_TEXT.candidateTitle, LEARN_TEXT.approved, LEARN_TEXT.stopRule, LEARN_TEXT.suiteId, LEARN_TEXT.resultLine, LEARN_TEXT.agent, LEARN_TEXT.stage]).toEqual([oracle.candidate, oracle.guidance, oracle.stop, oracle.suite, oracle.result, oracle.agent, oracle.stage])
    expect(LEARN_TEXT.scope).toEqual([...oracle.apps])
    const totals = suiteTotals('v0.2')
    expect([totals.passed, totals.safeEscalation, totals.failed, SUITE_SIZE]).toEqual([22, 6, 0, 28])
    expect(totals.passed + totals.safeEscalation + totals.failed).toBe(SUITE_SIZE)
  })
  test('cards, approvals, draft, three apps and results appear in storyboard order', () => {
    expect([...oracle.demos, oracle.candidate, oracle.guidance, oracle.draft, ...oracle.apps, oracle.suite, oracle.result, oracle.agent].map(first)).toEqual([30, 60, 90, 180, 300, 360, 390, 420, 450, 480, 570, 660])
    for (const frame of frames) {
      const content = text(screen(frame))
      expect(content.includes(oracle.guidance)).toBe(frame >= 300 && frame < 360)
      expect(content.includes(oracle.result)).toBe(frame >= 570 && frame < 660)
      expect(/>Approved<\/span>/.test(screen(frame))).toBe(frame >= 720)
      if (frame >= 660) {
        for (const app of oracle.apps) expect(content).toContain(app)
        expect(content).toContain(oracle.stop)
        expect(content).toContain(oracle.stage)
        expect(content).toMatch(/Posting needs its own separate authorization \(Tier 3\b/)
      }
    }
  })

  test('no forbidden material, old simulation or surface pointer leaks into any frame', () => {
    for (const frame of frames) {
      const html = screen(frame).replace(/\ssrc="[^"]*"/g, '')
      expect(html).not.toMatch(/INC-0042|INC-0051|INV-48231|INV-4930x|Kestrel|Elena|AP-RULE-009|AP-RULE-017|handling|manually completed|JOB-0118|prototype|mock|fixture|SIM-AP-RECON-34|21 passed|21\/6\/1|data-film-cursor|data-agent-cursor/i)
      expect(html).not.toMatch(/\b(?:214|196|15|2|1)\s+(?:bills|invoices|posted|exceptions|scenarios)\b/i)
      expect(html).not.toMatch(/\b(?:[1-9]\d*\s+failed|failed\s*[:·]\s*\d+)/i)
      expect(html).not.toMatch(/transform|scale\(|zoom\s*:/i)
    }
  })
})
