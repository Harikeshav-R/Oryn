import { JOB_0118_CASES, FILM2_STATUS, type Film2Case } from './job-0118'
import { supplierName } from './people'
import { centsOrDash, workRecord } from './work-records'

export const FILM2_GUIDANCE = { personId: 'sofia', tenure: 'Week 1' } as const
/** F2-SC-04 N8 guidance: the one next step the HUD lists for Sofia's week-one bill, and the rule that covers the fee. Amounts come from `KESTREL_DOCUMENT`, never from here. */
export const FILM2_GUIDANCE_STEP = { invoice: 'INV-48231', text: 'Enter the handling fee on its own line', ruleId: 'AP-RULE-017' } as const
export const FILM2_INCIDENT = {
  id: 'INC-0051', status: 'Contained',
  stoppedCases: ['INV-49301', 'INV-49302', 'INV-49303'], postings: 0,
  oldField: 'Reference No.', newField: 'Supplier Invoice #', newTab: 'Primary Information',
  stopMessage: "Field 'Reference No.' not found — stopped, nothing posted",
  correction: { actor: 'Priya Nair', field: 'Supplier Invoice #', tab: 'Primary Information' },
} as const
export const FILM2_REPAIR = {
  id: 'REP-0051-1', incidentId: FILM2_INCIDENT.id,
  version: 'Supplier Invoice Reconciler v1.0 → v1.1',
  before: 'Reference No.', after: 'Primary Information · Supplier Invoice #',
  regression: { id: 'SIM-AP-RECON-34', passed: 28, expectedSafeEscalations: 6, failed: 0, intendedOutcomes: 34 },
  approver: 'Marcus Webb', lifecycle: ['stop', 'contain', 'correction', 'proposal', 'test', 'approval', 'resume'],
} as const
/**
 * F2-DAT-04 the three invoices INC-0051 stopped. They belong to the NEXT queue run, never to JOB-0118's 214 (their numbers
 * lie outside JOB-0118 and no tally counts them). Order and invoice ids match `FILM2_INCIDENT.stoppedCases`; suppliers come
 * from `SUPPLIERS`; nothing here is first-film (INC-0042, Kestrel) data.
 */
export const FILM2_NEXT_RUN = [
  { invoice: 'INV-49301', supplier: supplierName('harlow'), po: 'PO-31401', amountCents: 318500 },
  { invoice: 'INV-49302', supplier: supplierName('vantage'), po: 'PO-31402', amountCents: 92400 },
  { invoice: 'INV-49303', supplier: supplierName('meadowbrook'), po: 'PO-31403', amountCents: 147250 },
] as const
export const FILM2_DETAIL_INVOICE = workRecord('INV-48210')
export const FILM2_DETAIL_AMOUNT = centsOrDash(FILM2_DETAIL_INVOICE.totalCents)
export const FILM2_DETAIL_LOG = [
  { frame: 0, text: `09:00:00  › Opened ${FILM2_DETAIL_INVOICE.id} email` },
  { frame: 90, text: `09:00:03  › Found ${FILM2_DETAIL_INVOICE.po}` },
  { frame: 180, text: `09:00:06  ✓ Invoice and PO: ${FILM2_DETAIL_AMOUNT}` },
  { frame: 270, text: `09:00:09  ✓ Posting authorized for ${FILM2_DETAIL_INVOICE.id}` },
  { frame: 360, text: `09:00:12  › Entered ${FILM2_DETAIL_INVOICE.id}` },
  { frame: 450, text: `09:00:15  › Entered ${FILM2_DETAIL_AMOUNT}` },
  { frame: 540, text: '09:00:18  › Submitted bill' },
] as const
export const FILM2_POSTING_AUTHORIZATION = { actor: 'Marcus Webb', invoice: FILM2_DETAIL_INVOICE.id, action: 'post bill', tier: 3 } as const
export function film2WallLog(item: Film2Case): readonly string[] {
  const final = item.outcome === 'held' ? `‖ Held — ${item.reason}`
    : item.outcome === 'escalated' ? '↗ Escalated — Missing Purchase Order'
      : `${FILM2_STATUS[item.outcome].glyph} ${FILM2_STATUS[item.outcome].label}`
  return [`09:00:00  › Opened ${item.invoice}`, `09:00:03  › Checked ${item.po ?? 'no PO'}`, `09:00:06  ${final}`]
}
export const FILM2_WALL_LOGS = JOB_0118_CASES.slice(0, 12).map(film2WallLog)
export const FILM2_VALUE = {
  invoicesPerWeek: 420, minutesPerInvoice: 9, manualHoursPerWeek: 63,
  batchInvoices: 214, batchMinutes: 38, batchManualHoursApprox: 32, reviewHoursPerWeekApprox: 6,
  verified: 196, held: 15, escalated: 2, notVerified: 1,
} as const
/**
 * F2-PRT-07 film-only strings for N2, N3 and N5, additive (agent-draft.ts and the first film's fixtures are untouched).
 * `FILM2_STOP_RULE` is the agent draft's stop rule (S-504; it is not in agent-draft.ts). `FILM2_OBSERVED_STEPS` are the five steps
 * Oryn lists while Priya works (S-304) and that the Workflow Candidate aligns (S-502). `FILM2_TRACKER_STATUS` is what Priya
 * types into the AP Exceptions Tracker row of INV-48210 (S-203): her own words, not a STATUS_META label.
 */
export const FILM2_STOP_RULE = 'Never guess an amount'
export const FILM2_OBSERVED_STEPS = ['Opened email', 'Read invoice', 'Found PO', 'Compared', 'Posted'] as const
export const FILM2_TRACKER_STATUS = 'Posted'
