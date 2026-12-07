import { FILM2_DETAIL_AMOUNT, FILM2_DETAIL_INVOICE, FILM2_DETAIL_LOG, FILM2_POSTING_AUTHORIZATION } from '@/data/film2'
import type { Rect, Vec2 } from '@/film'
import { agentCursorBox, agentLabelSide } from '@/lib/agent-cursor-geometry'
import { agentLogCompleteFrame, agentLogRowRect } from '@/lib/agent-log-layout'
import { inset } from './clip-spec-kit'

/**
 * F2-SC-01 geometry: the Film 2 agent detail window, authored at 1280x720 (absolute canvas
 * coordinates, the space a timeline anchor is declared in). Essential content stays above y 600,
 * the caption strip's top edge; the panes continue below it as plain surface. Nothing here depends
 * on interaction state: the window shows or hides an element, it never moves one.
 */
const r = (x: number, y: number, width: number, height: number): Rect => ({ x, y, width, height })

export const DETAIL_WINDOW = r(0, 0, 1280, 720)
export const DETAIL_BAR = r(0, 0, 1280, 56)
export const DETAIL_GMAIL = r(0, 56, 432, 664)
export const DETAIL_NETSUITE = r(432, 56, 528, 664)
/** The right-docked Agent log, 320 authored px wide. */
export const DETAIL_LOG = r(960, 56, 320, 664)

export const DETAIL_EMAIL = r(16, 112, 400, 328)
export const DETAIL_EMAIL_ROWS = {
  invoice: r(32, 300, 368, 32),
  po: r(32, 332, 368, 32),
  total: r(32, 364, 368, 32),
  attachment: r(32, 396, 200, 32),
} as const

export const DETAIL_PO = r(448, 112, 496, 128)
export const DETAIL_PO_ROWS = {
  number: r(464, 152, 464, 28),
  supplier: r(464, 180, 464, 24),
  total: r(464, 204, 464, 28),
} as const

export const DETAIL_BILL = r(448, 256, 496, 296)
export const DETAIL_BILL_FIELDS = {
  reference: r(464, 336, 464, 40),
  amount: r(464, 404, 464, 40),
  authorization: r(464, 456, 464, 28),
  status: r(464, 496, 320, 40),
  submit: r(792, 496, 136, 40),
} as const

/** Frame (clip-local) on which each visible step of the run lands; the clip spec and the window both read these. */
export const FILM2_DETAIL_FRAMES = {
  poOpen: 90,
  match: 180,
  /** First frame on which the recorded authorization row is fully typed; the form shows it and enables Submit from here, never earlier. */
  authorization: agentLogCompleteFrame(FILM2_DETAIL_LOG[3].frame, FILM2_DETAIL_LOG[3].text.length),
  reference: 360,
  referenceText: FILM2_DETAIL_INVOICE.id,
  amountText: FILM2_DETAIL_AMOUNT,
  amount: 450,
  submit: 540,
  runEnd: 570,
  seam: 719,
} as const

/** The recorded approval under the authorization row, from the fixture: authority is a person's recorded approval, never AI output. */
export const FILM2_DETAIL_NOTES: Readonly<Record<number, string>> = {
  3: `Recorded approval \u00b7 ${FILM2_POSTING_AUTHORIZATION.actor} \u00b7 Tier ${FILM2_POSTING_AUTHORIZATION.tier}`,
}
export const FILM2_DETAIL_AUTHORIZATION_ROW = 3

const authorizationLine = agentLogRowRect(DETAIL_LOG, FILM2_DETAIL_LOG, FILM2_DETAIL_NOTES, FILM2_DETAIL_AUTHORIZATION_ROW)

/** Pointer hot spots (the arrow tip), each inside the anchor it targets. */
export const FILM2_DETAIL_POINTS = {
  start: [560, 140] as Vec2,
  email: [392, 236] as Vec2,
  invoice: inset(DETAIL_EMAIL_ROWS.invoice),
  poNumber: inset(DETAIL_PO_ROWS.number),
  poTotal: inset(DETAIL_PO_ROWS.total),
  /** Beside the authorization row, in the NetSuite pane's margin: the log row stays unobscured. */
  authorization: [944, authorizationLine.y + 20] as Vec2,
  reference: inset(DETAIL_BILL_FIELDS.reference),
  amount: inset(DETAIL_BILL_FIELDS.amount),
  submit: inset(DETAIL_BILL_FIELDS.submit),
} as const

/** The cursor's box where it rests on Submit (arrow plus pill): the rectangle `agent-cursor` is declared at. */
export const FILM2_DETAIL_CURSOR_REST = agentCursorBox(FILM2_DETAIL_POINTS.submit[0], FILM2_DETAIL_POINTS.submit[1], agentLabelSide(FILM2_DETAIL_POINTS.submit[0]))

export const FILM2_DETAIL_ANCHORS: Readonly<Record<string, Rect>> = {
  'detail-window': DETAIL_WINDOW,
  'agent-cursor': FILM2_DETAIL_CURSOR_REST,
  'invoice-email': DETAIL_EMAIL,
  'invoice-number': DETAIL_EMAIL_ROWS.invoice,
  'po-number': DETAIL_PO_ROWS.number,
  'po-total': DETAIL_PO_ROWS.total,
  'bill-reference': DETAIL_BILL_FIELDS.reference,
  'bill-amount': DETAIL_BILL_FIELDS.amount,
  'submit-bill': DETAIL_BILL_FIELDS.submit,
  'agent-log': DETAIL_LOG,
  'authorization-line': authorizationLine,
}
