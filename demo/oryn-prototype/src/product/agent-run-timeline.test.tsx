import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { FilmOverlays, parseTimeline, resolveFrame } from '@/film'
import { jobCounts } from '@/state'
import { ProductFilmSurface } from './FilmProduct'

const timeline = parseTimeline(JSON.parse(readFileSync(new URL('../../film/hackathon/hk-h4f0-agent-run.timeline.json', import.meta.url), 'utf8')))
const at = (frame: number) => resolveFrame(timeline, frame)
const html = (frame: number) => renderToStaticMarkup(createElement(ProductFilmSurface, { resolved: at(frame) }))

describe('supervised agent run', () => {
  test('uses cyan only during execution and never draws the human pointer', () => {
    for (let frame = 0; frame < 150; frame++) {
      const view = at(frame).view
      const pointer = renderToStaticMarkup(createElement(FilmOverlays, { view }))
      expect(pointer.includes('data-pointer-style="agent"')).toBe(frame < 105)
      expect(pointer.includes('#2FD8FF')).toBe(frame < 99)
      expect(html(frame).includes('bg-arc')).toBe(frame < 99)
    }
  })
  test('the pointer fades after execution and is absent throughout the final hold', () => {
    expect(at(99).view.cursor.alpha).toBe(1)
    expect(at(100).view.cursor.alpha).toBeCloseTo(0.8)
    expect(at(104).view.cursor.alpha).toBe(0)
    for (let frame = 105; frame < 150; frame++) expect(at(frame).view.cursor.visible).toBe(false)
  })
  test('submission stays distinct from independent readback', () => {
    expect(html(96)).toContain('Submitted · Not yet verified')
    expect(html(149)).toContain('data-ring="open"')
    expect(jobCounts(at(149).state)).toEqual(jobCounts(at(0).state))
    expect(at(149).state.job.outcomes).toEqual(at(0).state.job.outcomes)
    expect(at(149).state.readback).toEqual(at(0).state.readback)
  })
  test('types the invoice and amount in order', () => {
    expect(at(32).view.texts['erp-invoice-field']).toBeUndefined()
    expect(at(33).view.texts['erp-invoice-field']?.text).toBe('I')
    expect(at(43).view.texts['erp-invoice-field']?.complete).toBe(false)
    expect(at(44).view.texts['erp-invoice-field']?.text).toBe('INV-48210')
    expect(at(45).view.texts['erp-total-field']?.text).toBe('$')
    expect(at(56).view.texts['erp-total-field']?.complete).toBe(false)
    expect(at(57).view.texts['erp-total-field']?.text).toBe('$6,240.00')
  })
})
