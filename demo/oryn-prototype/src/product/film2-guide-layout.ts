import type { Rect, Vec2 } from '@/film'

/**
 * F2-SC-04 geometry: the Film 2 guidance view (N8, 162 to 176 s), authored at 1280x720 (absolute canvas
 * coordinates, the space a timeline anchor is declared in). Sofia's NetSuite bill sits in the middle, the
 * supplier invoice and its purchase order on the left and the HUD on the right. Essential content ends at
 * y 560, above the caption strip (y 600). Nothing here depends on the frame: a state shows or hides an
 * element, it never moves one, and nothing is scaled.
 */
const r = (x: number, y: number, width: number, height: number): Rect => ({ x, y, width, height })

/** Below the progress rail (y 16 to 44). */
export const GUIDE_HEADER = r(48, 60, 1184, 56)
export const GUIDE_IDENTITY = r(48, 60, 520, 56)

/** Left column: the supplier invoice, then the purchase order it is matched to. */
export const GUIDE_INVOICE = r(48, 128, 400, 252)
export const GUIDE_PO = r(48, 396, 400, 164)
/** Rows inside the invoice card (card-local): Subtotal, Handling fee, a rule, then the total. */
export const GUIDE_INVOICE_ROWS = { subtotal: r(16, 92, 368, 36), fee: r(16, 128, 368, 36), rule: r(16, 172, 368, 1), total: r(16, 184, 368, 44) } as const
export const GUIDE_PO_ROW = r(16, 96, 368, 36)

/** Middle column: the Vendor bill Sofia is keying. */
export const GUIDE_BILL = r(472, 128, 408, 432)
export const GUIDE_BILL_HEADER_HEIGHT = 40
export const GUIDE_SUBTOTAL = r(488, 278, 376, 48)
/** The empty line slot for the handling fee, with its own Add control at the right. */
export const GUIDE_FEE_LINE = r(488, 350, 376, 48)
export const GUIDE_TOTAL = r(488, 422, 376, 72)
/** Amounts share one right edge (x 776); the 88 px to its right is the action column, used only by the fee line. */
export const GUIDE_AMOUNT_RIGHT = 88
export const GUIDE_ADD = r(304, 8, 60, 32)

/** Right column: the HUD, with its next step, then the warning card the HUD raises. */
export const GUIDE_HUD = r(904, 128, 328, 432)
export const GUIDE_HUD_HEADER_HEIGHT = 48
export const GUIDE_STEP = r(16, 64, 296, 88)
export const GUIDE_WARNING = r(920, 296, 296, 248)

/** Pointer hot spots (the arrow tip), each inside the anchor it moves to and clear of the amounts. */
export const GUIDE_POINTS = {
  /** In the invoice card, between the Subtotal label and its amount. */
  start: [290, 238] as Vec2,
  /** On the invoice's Total row (the click at 164.0 s). */
  invoice: [250, 334] as Vec2,
  /** On the bill's Total field, left of its amount so the pill never covers it. */
  total: [580, 430] as Vec2,
  /** On the handling fee line, left of the typed amount. */
  fee: [640, 364] as Vec2,
  /** On the fee line's Add control (the click at 174.0 s). */
  add: [806, 380] as Vec2,
} as const

export const FILM2_GUIDE_ANCHORS: Readonly<Record<string, Rect>> = {
  'sofia-identity': GUIDE_IDENTITY,
  'guided-invoice': GUIDE_INVOICE,
  'guided-po': GUIDE_PO,
  'guidance-hud': GUIDE_HUD,
  'handling-fee-warning': GUIDE_WARNING,
  'handling-fee-line': GUIDE_FEE_LINE,
  'guided-total': GUIDE_TOTAL,
}
