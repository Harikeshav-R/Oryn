import { INVOICE_CASES } from './invoices'
import { SUPPLIERS } from './people'

export type Film2Outcome = 'verified' | 'held' | 'escalated' | 'not-verified'
export interface Film2Case {
  readonly invoice: string
  readonly supplier: string
  readonly amountCents: number
  readonly po: string | null
  readonly poAmountCents: number | null
  readonly poQuantity: number | null
  readonly invoiceQuantity: number | null
  readonly unitPriceCents: number | null
  readonly outcome: Film2Outcome
  readonly reason: string | null
  readonly operationalHold: boolean
  readonly notification: string | null
  readonly evidence: {
    readonly billRecordId: string | null
    readonly billRecordReadback: boolean
    readonly paymentRunId: string | null
    readonly paymentScheduleReadback: boolean
  }
}

export const FILM2_STATUS = {
  verified: { label: 'Outcome Verified', glyph: '✓' },
  held: { label: 'Held', glyph: '‖' },
  escalated: { label: 'Escalated', glyph: '↗' },
  'not-verified': { label: 'Observed Complete — Not Verified', glyph: '○' },
} as const
export const PAYMENT_RUN_ID = 'PAY-1207'
export const EVIDENCE_LABELS = { bill: 'NetSuite bill record', schedule: 'Payment schedule', missing: 'No bill record found' } as const

function evidence(invoice: string, outcome: Film2Outcome): Film2Case['evidence'] {
  const verified = outcome === 'verified'
  return {
    billRecordId: verified ? `BILL-${invoice.slice(4)}` : null,
    billRecordReadback: verified,
    paymentRunId: verified ? PAYMENT_RUN_ID : null,
    paymentScheduleReadback: verified,
  }
}

const existing = INVOICE_CASES.map((item): Film2Case => {
  const outcome: Film2Outcome = item.invoice === 'INV-48213' ? 'not-verified'
    : item.invoice === 'INV-48219' ? 'held'
      : item.po === null ? 'escalated' : 'verified'
  return {
    invoice: item.invoice, supplier: item.supplier, amountCents: item.amountCents,
    po: item.po, poAmountCents: item.poAmountCents ?? null,
    poQuantity: null, invoiceQuantity: null, unitPriceCents: null, outcome,
    reason: outcome === 'held' ? 'amount differs from PO' : outcome === 'escalated' ? 'Missing Purchase Order' : null,
    operationalHold: outcome === 'held' || outcome === 'not-verified',
    notification: outcome === 'not-verified' ? 'Priya notified' : null,
    evidence: evidence(item.invoice, outcome),
  }
})

export function generateJob0118Cases(): Film2Case[] {
  return Array.from({ length: 203 }, (_, i): Film2Case => {
    const invoice = `INV-${49001 + i}`
    const poAmountCents = 100000 + 1250 * i
    const outcome = i < 189 ? 'verified' : 'held'
    return {
      invoice, supplier: SUPPLIERS[i % SUPPLIERS.length]!.name,
      amountCents: i < 189 ? poAmountCents : i < 196 ? poAmountCents + 1000 : poAmountCents * 2,
      po: `PO-${20001 + i}`, poAmountCents, poQuantity: 1,
      invoiceQuantity: i < 196 ? 1 : 2, unitPriceCents: i < 196 ? (i < 189 ? poAmountCents : poAmountCents + 1000) : poAmountCents,
      outcome, reason: i < 189 ? null : i < 196 ? 'amount differs from PO' : 'quantity differs from PO',
      operationalHold: outcome === 'held', notification: null, evidence: evidence(invoice, outcome),
    }
  })
}

export const JOB_0118_ID = 'JOB-0118'
export const JOB_0118_CASES: readonly Film2Case[] = [...existing, ...generateJob0118Cases()]
export const JOB_0118_WALL_CASES = JOB_0118_CASES.slice(0, 12)
