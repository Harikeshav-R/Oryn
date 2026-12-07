import type { Rect, Vec2 } from '@/film'
import { agentLogRowRect } from '@/lib/agent-log-layout'
import { HEAL_LOG_ENTRIES, HEAL_LOG_STOP_ROW } from './film2-heal-model'

/**
 * F2-SC-05 geometry: the Film 2 N9 view (176 to 198 s), authored at 1280x720 (absolute canvas coordinates, the
 * space a timeline anchor is declared in). Five screens share the canvas, one on at a time: the v2 Vendor Bill with
 * the Agent log (the v1.0 agent, then the v1.1 agent), the incident, Priya's correction, and the repair with
 * the approval band. Essential content ends at y 584, above the caption strip (y 600) and below the progress rail
 * (y 16 to 44). Nothing here depends on the frame: a state shows or hides an element, it never moves one, and
 * nothing is scaled.
 */
const r = (x: number, y: number, width: number, height: number): Rect => ({ x, y, width, height })

/** --- The v2 Vendor Bill (f0 to f209, f600 to f659) -------------------------------------------------------- */
export const HEAL_NS_PANE = r(32, 64, 904, 520)
export const HEAL_NS_HEADER_HEIGHT = 40
/** Title block under the pane header: `Vendor Bill`, then `INV-49301 · supplier · PO`. */
export const HEAL_BILL_TITLE = r(56, 112, 600, 56)
/** Right-docked Agent log, 320 authored px wide, as in the detail window. */
export const HEAL_LOG = r(960, 56, 320, 664)

/** The main form: Supplier and Purchase order, then the Amount. Labels sit 20 px above their fields (field y - 20, 16 high). */
export const HEAL_SUPPLIER_FIELD = r(56, 196, 400, 48)
export const HEAL_PO_FIELD = r(488, 196, 400, 48)
export const HEAL_AMOUNT_FIELD = r(488, 276, 400, 48)
/** The vacated place where `Reference No.` used to be (label zone and field): drawn dashed and empty, never as a field. */
export const HEAL_REFERENCE_OLD = r(56, 256, 400, 68)

/** The tab strip under the main form; Primary Information is the selected tab and holds `Supplier Invoice #`. */
export const HEAL_TABS = r(56, 352, 832, 40)
export const HEAL_PRIMARY_TAB = r(56, 352, 188, 40)
/** The other tabs, drawn after Primary Information (label text is theirs to choose). */
export const HEAL_OTHER_TABS: readonly Rect[] = [r(252, 352, 96, 40), r(356, 352, 96, 40)]
export const HEAL_TAB_PANEL = r(56, 392, 832, 152)
/** Label sits 20 px above (y 420, 16 high), inside the tab panel. */
export const HEAL_SUPPLIER_INVOICE_FIELD = r(80, 440, 400, 48)
/** One slot, two occupants: the rename callout (f0 to f209) and the `agent-resume` card (f600 to f659). The v1.1 cursor starts at the card's bottom left and its pill (y 518 to 540) lies below the card. */
export const HEAL_CALLOUT = r(520, 412, 344, 108)
export const HEAL_AGENT_RESUME = HEAL_CALLOUT

/** The stop row of the Agent log (row 2): `agent-stop-message`. Valid from f150 to f209 and from f600; hidden otherwise. */
export const HEAL_STOP_ROW = agentLogRowRect(HEAL_LOG, HEAL_LOG_ENTRIES, {}, HEAL_LOG_STOP_ROW)

/** --- The incident (f210 to f299) -------------------------------------------------------------------------- */
/** `INC-0051`, its status `Contained` and the stop message. */
export const HEAL_INCIDENT_ID = r(48, 96, 720, 100)
/** `Postings`: the count read from the incident (0), beside the incident. */
export const HEAL_INCIDENT_POSTINGS = r(792, 96, 440, 100)
/** The three stopped invoices: a title row, then one 64 px row each, every row `INV-4930x`, supplier, PO, amount and `Held`. */
export const HEAL_AFFECTED = r(48, 220, 1184, 296)
export const HEAL_AFFECTED_TITLE = r(64, 232, 1152, 32)
export const HEAL_AFFECTED_ROWS: readonly Rect[] = [r(64, 276, 1152, 64), r(64, 352, 1152, 64), r(64, 428, 1152, 64)]

/** --- Priya's correction (f300 to f389) -------------------------------------------------------------------- */
export const HEAL_CORRECTION_CARD = r(48, 96, 720, 440)
export const HEAL_CORRECTION_HEADER = r(72, 112, 672, 64)
/** Read-only: the field the agent was told to find. */
export const HEAL_CORRECTION_OLD = r(72, 200, 672, 56)
/** `correction-field`: the moved field. Empty and dashed until Priya's click (f330), then `Supplier Invoice #`. */
export const HEAL_CORRECTION_FIELD = r(72, 280, 672, 56)
/** The tab it now lives on: empty until f330, then `Primary Information`. */
export const HEAL_CORRECTION_TAB = r(72, 352, 672, 56)
/** `Recorded correction · Priya Nair`: appears with the fill. */
export const HEAL_CORRECTION_RECORD = r(72, 436, 672, 72)
/** What the agent saw: the stop message and the postings count. */
export const HEAL_CORRECTION_CONTEXT = r(792, 96, 440, 224)

/** --- The repair (f390 to f599) ---------------------------------------------------------------------------- */
/** `REP-0051-1`, `Supplier Invoice Reconciler v1.0 → v1.1` and the trigger (the stop message). */
export const HEAL_REPAIR_HEADER = r(48, 80, 1184, 76)
/** `repair-diff`: `Reference No.` to `Primary Information · Supplier Invoice #`. */
export const HEAL_REPAIR_DIFF = r(48, 172, 560, 312)
/** `regression-results`: SIM-AP-RECON-34, its ring, its progress and, from f525, the result line. */
export const HEAL_REGRESSION = r(632, 172, 600, 312)
/** Oryn's ring at the card's top right (card-local origin is `HEAL_REGRESSION`). */
export const HEAL_REGRESSION_RING = r(1188, 188, 28, 28)
/** `marcus-approval`: Marcus Webb's card from f540. Approve at the right; once approved, `Approved` and, left of it, `Resume`. */
export const HEAL_APPROVAL = r(48, 504, 1184, 80)
export const HEAL_APPROVE_BUTTON = r(1064, 524, 144, 40)
export const HEAL_RESUME_BUTTON = r(904, 524, 144, 40)

/**
 * Pointer hot spots (the arrow tip), each inside the anchor it names and clear of text that must stay legible
 * (the agent pill is 304 px wide and sits 18 px below the tip).
 */
export const HEAL_POINTS = {
  /** v1.0 agent: hovers in the vacated slot (`reference-no-old`), searches the form, returns there and stops. */
  referenceOld: [88, 300] as Vec2,
  searchSupplier: [100, 232] as Vec2,
  searchAmount: [600, 300] as Vec2,
  /** Priya (S-904): starts and ends inside `correction-field`. */
  priyaStart: [560, 316] as Vec2,
  priyaClick: [420, 312] as Vec2,
  /** Marcus (S-906): starts inside `marcus-approval` and clicks Approve. */
  marcusStart: [800, 548] as Vec2,
  marcusApprove: [1130, 540] as Vec2,
  /** v1.1 agent (S-907): starts inside `agent-resume`, ends inside `supplier-invoice-field`, below the typed text. */
  resumeStart: [532, 500] as Vec2,
  supplierInvoice: [100, 484] as Vec2,
} as const

export const FILM2_HEAL_ANCHORS: Readonly<Record<string, Rect>> = {
  'reference-no-old': HEAL_REFERENCE_OLD,
  'primary-information-tab': HEAL_PRIMARY_TAB,
  'supplier-invoice-field': HEAL_SUPPLIER_INVOICE_FIELD,
  'agent-stop-message': HEAL_STOP_ROW,
  'incident-id': HEAL_INCIDENT_ID,
  'affected-invoices': HEAL_AFFECTED,
  'correction-field': HEAL_CORRECTION_FIELD,
  'repair-diff': HEAL_REPAIR_DIFF,
  'regression-results': HEAL_REGRESSION,
  'marcus-approval': HEAL_APPROVAL,
  'agent-resume': HEAL_AGENT_RESUME,
}
