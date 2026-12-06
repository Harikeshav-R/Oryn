import { describe, expect, test } from 'bun:test'
import { INVOICE_CASES } from './invoices'
import { SUPPLIERS } from './people'
import { generateJob0118Cases, JOB_0118_CASES } from './job-0118'

describe('JOB-0118', () => {
  test('preserves eleven existing cases and generates 203 deterministic cases', () => {
    const generated = generateJob0118Cases()
    expect(generated).toEqual(generateJob0118Cases())
    expect(JOB_0118_CASES).toHaveLength(214)
    expect(INVOICE_CASES).toHaveLength(11)
    expect(generated).toHaveLength(203)
    expect(new Set(JOB_0118_CASES.map((item) => item.invoice)).size).toBe(214)
    expect(generated.map((item) => item.outcome).filter((outcome) => outcome === 'verified')).toHaveLength(189)
    expect(generated.map((item) => item.outcome).filter((outcome) => outcome === 'held')).toHaveLength(14)
    for (const [index, item] of generated.entries()) {
      const po = 100000 + 1250 * index
      expect(item.invoice).toBe(`INV-${49001 + index}`)
      expect(item.supplier).toBe(SUPPLIERS[index % SUPPLIERS.length]!.name)
      expect(item.po).toBe(`PO-${20001 + index}`)
      expect(item.poAmountCents).toBe(po)
      expect(item.amountCents).toBe(index < 189 ? po : index < 196 ? po + 1000 : po * 2)
    }
  })
  test('counts mutually exclusive outcomes and keeps unverified evidence absent', () => {
    expect(JOB_0118_CASES.filter((item) => item.outcome === 'verified')).toHaveLength(196)
    expect(JOB_0118_CASES.filter((item) => item.outcome === 'held')).toHaveLength(15)
    expect(JOB_0118_CASES.filter((item) => item.outcome === 'escalated')).toHaveLength(2)
    expect(JOB_0118_CASES.filter((item) => item.outcome === 'not-verified')).toHaveLength(1)
    const unverified = JOB_0118_CASES.find((item) => item.invoice === 'INV-48213')!
    expect(unverified.evidence.billRecordId).toBeNull()
    expect(unverified.evidence.paymentRunId).toBeNull()
    expect(unverified.operationalHold).toBe(true)
    expect(unverified.notification).toBe('Priya notified')
  })
})
