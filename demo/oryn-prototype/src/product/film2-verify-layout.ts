import type { Rect } from '@/film'

/**
 * F2-SC-03 geometry: the Film 2 verification view (N7, 144 to 162 s), authored at 1280x720 (absolute canvas
 * coordinates, the space a timeline anchor is declared in). A case list sits on the left; the open case, its
 * Oryn readback evidence, its status, the notification row and the batch tally stack on the right. Essential
 * content ends at y 582, above the caption strip (y 600). Nothing here depends on the frame: a state shows or
 * hides an element, it never moves one, and nothing is scaled.
 */
const r = (x: number, y: number, width: number, height: number): Rect => ({ x, y, width, height })

/** Above the grid, clear of the progress rail (y 16 to 44). */
export const VERIFY_HEADER = r(48, 60, 1184, 56)

/** The case list: a title row, then one 56 px row per case. */
export const VERIFY_LIST = r(48, 128, 300, 440)
export const VERIFY_LIST_TITLE_HEIGHT = 40
export const VERIFY_LIST_ROW_HEIGHT = 56
export const VERIFY_LIST_ROWS = 7

/** The open case: the `verification-case` anchor. Its header carries the invoice facts and Oryn's readback ring. */
export const VERIFY_CASE = r(372, 128, 860, 268)
export const VERIFY_CASE_HEADER_HEIGHT = 68
/** Oryn's ring sits at the right end of the case header; the label ends 8 px before it. */
export const VERIFY_RING = r(1176, 148, 28, 28)

export const VERIFY_BILL = r(388, 208, 828, 48)
export const VERIFY_SCHEDULE = r(388, 264, 828, 48)
/** Inside an evidence row: the label column, then the value column, then the right-aligned note. */
export const VERIFY_ROW_LABEL_WIDTH = 216
export const VERIFY_ROW_VALUE_X = 232

/** The status row of the case card (`Status` label at the left, the status cell from x 612). */
export const VERIFY_STATUS_LABEL = r(388, 336, 200, 40)
/** All three status cells share the same origin: only one is on screen at a time. */
export const VERIFY_OUTCOME_VERIFIED = r(612, 336, 236, 40)
export const VERIFY_NOT_VERIFIED = r(612, 336, 420, 40)
export const VERIFY_HOLD_ACTION = r(612, 336, 120, 40)
/** The note that follows `Held`: the invoice stays Observed Complete — Not Verified; the hold is operational. */
export const VERIFY_HOLD_NOTE = r(744, 336, 468, 40)
export const VERIFY_PENDING_STATUS = r(612, 336, 420, 40)

export const VERIFY_NOTIFICATION = r(372, 408, 860, 52)

export const VERIFY_TALLY = r(372, 472, 860, 110)
export const VERIFY_TALLY_TITLE = r(16, 8, 828, 24)
/** Four equal cells (195 wide, 16 apart) under the title, tile-local to the tally. */
export const VERIFY_TALLY_CELL_Y = 34
export const VERIFY_TALLY_CELL_WIDTH = 195
export const VERIFY_TALLY_CELL_HEIGHT = 70
export const VERIFY_TALLY_CELL_X = [16, 227, 438, 649] as const

export const FILM2_VERIFY_ANCHORS: Readonly<Record<string, Rect>> = {
  'verification-case': VERIFY_CASE,
  'bill-record-evidence': VERIFY_BILL,
  'payment-schedule-evidence': VERIFY_SCHEDULE,
  'outcome-verified': VERIFY_OUTCOME_VERIFIED,
  'not-verified': VERIFY_NOT_VERIFIED,
  'hold-action': VERIFY_HOLD_ACTION,
  'priya-notification': VERIFY_NOTIFICATION,
  'batch-tally': VERIFY_TALLY,
}
