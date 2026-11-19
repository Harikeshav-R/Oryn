import type { StatusId } from './status'

/**
 * DAT-02: the eleven JOB-0117 invoice cases (Supplier Invoice Reconciler v1.0, AP East).
 * Amounts are integer cents. A missing PO is `null` and renders as an em dash; absent PO
 * amounts are never inferred. `outcome` is the initial outcome only: selecting a row
 * never changes it.
 */
export interface InvoiceCase {
  invoice: string
  supplier: string
  amountCents: number
  po: string | null
  outcome: StatusId
  /** Exact qualifier text from the fixture, shown beside the badge. */
  qualifier?: string
}

export const JOB_ID = 'JOB-0117'

export const INVOICE_CASES: readonly InvoiceCase[] = [
  { invoice: 'INV-48210', supplier: 'Brightwater Industrial', amountCents: 624000, po: 'PO-1031', outcome: 'verified' },
  { invoice: 'INV-48211', supplier: 'Copperline Cables', amountCents: 311840, po: 'PO-1032', outcome: 'verified' },
  { invoice: 'INV-48212', supplier: 'Northgate Pallets', amountCents: 190500, po: 'PO-1034', outcome: 'verified' },
  { invoice: 'INV-48213', supplier: 'Orchard Lane Foods', amountCents: 1248000, po: 'PO-1036', outcome: 'verified' },
  { invoice: 'INV-48214', supplier: 'Harlow Tooling', amountCents: 84725, po: 'PO-1037', outcome: 'verified' },
  {
    invoice: 'INV-48215',
    supplier: 'Ironbark Fasteners',
    amountCents: 226000,
    po: null,
    outcome: 'escalated',
    qualifier: 'Missing Purchase Order',
  },
  { invoice: 'INV-48216', supplier: 'Vantage Print', amountCents: 52990, po: 'PO-1039', outcome: 'verified' },
  { invoice: 'INV-48217', supplier: 'Meadowbrook Office', amountCents: 137612, po: 'PO-1040', outcome: 'verified' },
  {
    invoice: 'INV-48218',
    supplier: 'Sable & Co. Logistics',
    amountCents: 441500,
    po: null,
    outcome: 'escalated',
    qualifier: 'Missing Purchase Order',
  },
  {
    invoice: 'INV-48219',
    supplier: 'Brightwater Industrial',
    amountCents: 1842000,
    po: 'PO-1042',
    outcome: 'approval',
    qualifier: 'Tier 3',
  },
  { invoice: 'INV-48220', supplier: 'Northgate Pallets', amountCents: 273250, po: 'PO-1044', outcome: 'unknown' },
]

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

/** Integer cents to a display amount. Locale is fixed to en-US. */
export function formatCents(cents: number): string {
  return usd.format(cents / 100)
}
