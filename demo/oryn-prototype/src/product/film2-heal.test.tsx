import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { FILM2_INCIDENT, FILM2_NEXT_RUN, FILM2_REPAIR } from '@/data/film2'
import { formatCents } from '@/data/invoices'
import { JOB_0118_CASES } from '@/data/job-0118'
import { SUPPLIERS } from '@/data/people'
import { parseTimeline, resolveFrame } from '@/film'
import { Film2Heal } from './Film2Heal'
import { HEAL_TEXT } from './film2-heal-model'

const timeline = parseTimeline(JSON.parse(readFileSync(new URL('../../film/film2/f2-n9-heal.timeline.json', import.meta.url), 'utf8')))
const frames = Array.from({ length: 660 }, (_, frame) => frame)
const cache = new Map<number, string>()
const screen = (frame: number): string => {
  let html = cache.get(frame)
  if (html === undefined) {
    const typed = resolveFrame(timeline, frame).view.texts['supplier-invoice-field']
    html = renderToStaticMarkup(createElement(Film2Heal, { frame, typed }))
    cache.set(frame, html)
  }
  return html
}
const text = (html: string): string => html.replace(/<[^>]*>/g, '').replaceAll('&#x27;', "'").replaceAll('&amp;', '&')

function element(html: string, attribute: string, value: string): string {
  const marker = `${attribute}="${value}"`
  const markerIndex = html.indexOf(marker)
  if (markerIndex < 0) throw new Error(`Missing ${marker}`)
  const start = html.lastIndexOf('<', markerIndex)
  const tag = /^<(\w+)/.exec(html.slice(start))?.[1]
  if (!tag) throw new Error(`Invalid ${marker}`)
  const pattern = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'g')
  pattern.lastIndex = start
  let depth = 0
  for (let match = pattern.exec(html); match; match = pattern.exec(html)) {
    depth += match[1] ? -1 : match[0].endsWith('/>') ? 0 : 1
    if (depth === 0) return html.slice(start, pattern.lastIndex)
  }
  throw new Error(`Unclosed ${marker}`)
}

const STRINGS = {
  oldField: 'Reference No.',
  newField: 'Supplier Invoice #',
  newTab: 'Primary Information',
  stopMessage: "Field 'Reference No.' not found — stopped, nothing posted",
  incidentId: 'INC-0051',
  invoices: ['INV-49301', 'INV-49302', 'INV-49303'],
  repairId: 'REP-0051-1',
  version: 'Supplier Invoice Reconciler v1.0 → v1.1',
  suiteId: 'SIM-AP-RECON-34',
  resultLine: '28 passed · 6 expected safe escalations · 0 failed',
  marcus: 'Marcus Webb',
  approve: 'Approve',
  resume: 'Resume',
  priya: 'Priya Nair',
} as const

describe('exact strings and fixtures', () => {
  test('storyboard strings match the fixture-derived screen strings', () => {
    expect({
      oldField: HEAL_TEXT.oldField, newField: HEAL_TEXT.newField, newTab: HEAL_TEXT.newTab,
      stopMessage: HEAL_TEXT.stopMessage, incidentId: HEAL_TEXT.incidentId,
      invoices: HEAL_TEXT.invoices.map((item) => item.invoice), repairId: HEAL_TEXT.repairId,
      version: HEAL_TEXT.version, suiteId: HEAL_TEXT.suiteId, resultLine: HEAL_TEXT.resultLine,
      marcus: HEAL_TEXT.marcus.name, approve: HEAL_TEXT.approve, resume: HEAL_TEXT.resume, priya: HEAL_TEXT.priya.name,
    }).toEqual({ ...STRINGS, invoices: [...STRINGS.invoices] })
    const appearances: readonly (readonly [number, readonly string[]])[] = [
      [0, [HEAL_TEXT.oldField, HEAL_TEXT.newField, HEAL_TEXT.newTab]],
      [150, [HEAL_TEXT.stopMessage]],
      [210, [HEAL_TEXT.incidentId, ...HEAL_TEXT.invoices.flatMap((item) => [item.invoice, item.supplier, item.po, item.amount])]],
      [330, [HEAL_TEXT.priya.name, HEAL_TEXT.newField, HEAL_TEXT.newTab]],
      [390, [HEAL_TEXT.repairId, HEAL_TEXT.version, HEAL_TEXT.suiteId]],
      [525, [HEAL_TEXT.resultLine]],
      [540, [HEAL_TEXT.marcus.name, HEAL_TEXT.approve]],
      [570, [HEAL_TEXT.resume]],
    ]
    for (const [frame, strings] of appearances) {
      for (const value of strings) expect(text(screen(frame)), `frame ${frame}: ${value}`).toContain(value)
    }
    expect(HEAL_TEXT.invoices).toEqual(FILM2_NEXT_RUN.map((item) => ({ ...item, amount: formatCents(item.amountCents) })).map(({ invoice, supplier, po, amount }) => ({ invoice, supplier, po, amount })))
    expect(HEAL_TEXT.invoices.map((item) => item.invoice)).toEqual([...FILM2_INCIDENT.stoppedCases])
  })

  test('repair counts and lifecycle agree with the intended suite', () => {
    const suite = FILM2_REPAIR.regression
    expect(suite.passed + suite.expectedSafeEscalations + suite.failed).toBe(suite.intendedOutcomes)
    expect(suite.intendedOutcomes).toBe(34)
    expect(FILM2_REPAIR.lifecycle).toEqual(['stop', 'contain', 'correction', 'proposal', 'test', 'approval', 'resume'])
  })

  test('next-run invoices and suppliers do not belong to the prior job', () => {
    const jobIds = new Set(JOB_0118_CASES.map((item) => item.invoice))
    for (const item of FILM2_NEXT_RUN) {
      expect(jobIds.has(item.invoice)).toBe(false)
      expect(SUPPLIERS.some((supplier) => supplier.name === item.supplier)).toBe(true)
      expect(item.supplier).not.toMatch(/kestrel/i)
    }
  })
})

describe('sequence and the stop message', () => {
  test('stop message persists from stop through resume', () => {
    for (const frame of frames) {
      expect(text(screen(frame)).includes(HEAL_TEXT.stopMessage), `frame ${frame}`).toBe(frame >= 150)
    }
  })

  test('only contained invoices are held, and no posting is claimed', () => {
    expect(FILM2_INCIDENT.postings).toBe(0)
    for (const frame of frames) {
      const visible = text(screen(frame))
      expect(/\bHeld\b/.test(visible), `frame ${frame}`).toBe(frame >= 210 && frame < 300)
      const remainder = visible.replaceAll(HEAL_TEXT.stopMessage, '').replaceAll('Nothing posted', '')
      expect(remainder, `frame ${frame}`).not.toMatch(/\b(?:posted|submitted)\b/i)
      if (frame >= 210 && frame < 300) {
        for (const invoice of FILM2_INCIDENT.stoppedCases) {
          expect(text(element(screen(frame), 'data-invoice', invoice)), `frame ${frame}: ${invoice}`).toContain(HEAL_TEXT.held)
        }
        expect(visible).toContain(`Nothing posted${FILM2_INCIDENT.postings}`)
      }
    }
  })

  test('regression result is not revealed before the run ends', () => {
    for (const frame of frames) {
      const visible = text(screen(frame))
      expect(visible.includes(HEAL_TEXT.resultLine), `frame ${frame}`).toBe(frame >= 525 && frame < 600)
      if (frame < 525) expect(visible, `frame ${frame}`).not.toMatch(/\bpassed\b/i)
    }
  })

  test('approval precedes resume and typing', () => {
    for (const frame of frames) {
      const visible = text(screen(frame))
      expect(screen(frame).includes('data-control="resume"'), `frame ${frame}`).toBe(frame >= 570 && frame < 600)
      expect(visible.includes('Approved'), `frame ${frame}`).toBe(frame >= 570 && frame < 600)
      const typed = resolveFrame(timeline, frame).view.texts['supplier-invoice-field']?.text ?? ''
      if (frame < 615) expect(typed, `frame ${frame}`).toBe('')
      if (frame === 615) expect(typed.length).toBeGreaterThan(0)
      if (frame === 629) expect(typed).toBe(FILM2_NEXT_RUN[0].invoice)
    }
  })

  test('updated form keeps the old slot empty and the new field inside the selected tab panel', () => {
    for (const frame of [...frames.slice(0, 210), ...frames.slice(600)]) {
      const html = screen(frame)
      expect(text(element(html, 'data-slot', 'reference-old')), `frame ${frame}`).toBe('')
      expect(html, `frame ${frame}`).not.toMatch(/<input\b[^>]*(?:value|aria-label|placeholder)="Reference No\."|<label\b[^>]*>\s*Reference No\./)
      for (const match of html.matchAll(/<[^>]+data-field="([^"]+)"[^>]*>/g)) {
        expect(text(element(html, 'data-field', match[1]!)), `frame ${frame}`).not.toBe(HEAL_TEXT.oldField)
      }
      const tab = element(html, 'data-tab', 'primary-information')
      expect(tab, `frame ${frame}`).toContain('aria-selected="true"')
      expect(text(tab), `frame ${frame}`).toBe(HEAL_TEXT.newTab)
      const panel = element(html, 'data-tab-panel', 'primary-information')
      expect(text(panel), `frame ${frame}`).toContain(HEAL_TEXT.newField)
      expect(panel, `frame ${frame}`).toContain('data-field="supplier-invoice"')
    }
  })
})

describe('banned content', () => {
  test('no prior-incident, prior-job, or production-placeholder content appears in any markup', () => {
    const banned = /INC-0042|INV-48231|Kestrel|Elena|manually completed|AP-RULE-009|AP-RULE-017|handling|JOB-0118|\b(?:prototype|mock|fixture)\b|SIM-AP-RECON(?!-34)|22\s+passed/i
    // An image `src` is a file path (the repository folder name), not text the viewer reads; every other attribute is scanned.
    for (const frame of frames) {
      expect(screen(frame).replace(/\ssrc="[^"]*"/g, ''), `frame ${frame}`).not.toMatch(banned)
    }
  })

  test('prior-job totals never appear in screen text', () => {
    for (const frame of frames) expect(text(screen(frame)), `frame ${frame}`).not.toMatch(/\b(?:214|196)\b/)
  })

  test('surface sources contain no literal currency, nondeterminism, or component transforms', () => {
    const sources = ['film2-heal-layout.ts', 'film2-heal-model.ts', 'Film2HealForm.tsx', 'Film2HealIncident.tsx', 'Film2HealRepair.tsx']
    for (const file of sources) {
      const source = readFileSync(new URL(`./${file}`, import.meta.url), 'utf8')
      const code = source.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, '')
      expect(code, file).not.toMatch(/\$\d|\b(?:Date\.now|Math\.random|setTimeout|setInterval)\b/)
      if (file.endsWith('.tsx')) expect(code, file).not.toMatch(/\btransform\s*:|\bscale\s*\(/)
    }
  })
})
