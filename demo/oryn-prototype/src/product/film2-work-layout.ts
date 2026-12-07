import type { Rect, Vec2 } from '@/film'

/**
 * F2-SC-06 geometry: the Film 2 N2 work view (16 to 32 s), authored at 1280x720 (absolute canvas coordinates, the space
 * a timeline anchor is declared in). Priya's own tools, never an agent's: Gmail on the left, NetSuite on the right, and
 * from frame 240 Google Sheets (the AP Exceptions Tracker) replaces Gmail in the left pane. Essential content ends at
 * y 584, above the caption strip (y 600), and starts below the progress rail band (y 60). Nothing here depends on the
 * frame: a state shows or hides an element, it never moves one, and nothing is scaled.
 */
const r = (x: number, y: number, width: number, height: number): Rect => ({ x, y, width, height })

/** The left pane (Gmail narrow, then Sheets) and its 40 px window header. Gmail is the wide window below f120. */
export const WORK_LEFT_PANE = r(32, 64, 600, 520)
export const WORK_GMAIL_WIDE = r(32, 64, 1216, 520)
export const WORK_PANE_HEADER_HEIGHT = 40
/** `work-email`: the body of the Gmail window left of x 632: its inbox list, then the opened message. Same rectangle as the tracker body. */
export const WORK_EMAIL = r(32, 104, 600, 480)
/** The Gmail toolbar (y 104 to 144) and the inbox rows below it; the INV-48210 supplier message is row 1. */
export const WORK_INBOX_ROWS: readonly Rect[] = [0, 1, 2, 3, 4, 5].map((i) => r(32, 152 + 56 * i, 600, 56))
export const WORK_INBOX_TARGET_ROW = 1
/** Right half of the wide Gmail window (f0 to f119): a quiet labels column. NetSuite takes this space from f120. */
export const WORK_GMAIL_SIDE = r(648, 104, 600, 480)

/** The NetSuite window beside the email (from f120): header, search, the purchase order card and the invoice (bill) card. */
export const WORK_NS_PANE = r(648, 64, 600, 520)
export const WORK_NS_SEARCH = r(664, 112, 568, 36)
/** `work-po`: PO-1031, its lines (plain skeleton bars, no fabricated amounts) and its total. */
export const WORK_PO = r(664, 160, 568, 200)
/** `work-invoice`: the supplier invoice being compared and then posted: lines, total, the match line from f210 and `Post bill`. */
export const WORK_INVOICE = r(664, 376, 568, 196)
export const WORK_POST_BUTTON = r(1096, 524, 120, 36)

/** `work-tracker`: Google Sheets (from f240), the same rectangle as `work-email`. Formula bar, header row, six 40 px rows from y 180, tab strip. */
export const WORK_TRACKER = r(32, 104, 600, 480)
export const WORK_SHEET_FORMULA = r(32, 104, 600, 40)
export const WORK_SHEET_HEADER = r(32, 144, 600, 36)
export const WORK_SHEET_ROW_HEIGHT = 40
export const WORK_SHEET_FIRST_ROW_Y = 180
/** Column widths in order Invoice, Supplier, Issue, Owner, State (sum 600). */
export const WORK_SHEET_COLUMNS = [96, 150, 132, 82, 140] as const
/** The INV-48210 row is row 1 (y 220). `work-tracker-status` (extra anchor, the typing target): its State cell. */
export const WORK_TRACKER_STATUS = r(492, 220, 140, 40)
export const WORK_SHEET_TABS = r(32, 540, 600, 44)

/** Pointer hot spots (the arrow tip), each inside the anchor it moves to and clear of text. */
export const WORK_POINTS = {
  start: [180, 176] as Vec2,
  /** Inside inbox row 1 (the click at f30); it stays inside `work-email` while the message is open. */
  row: [440, 236] as Vec2,
  /** PO card header, right side (the click at f150). */
  po: [1160, 178] as Vec2,
  /** Invoice card header, right side (the click at f210). */
  invoice: [1160, 394] as Vec2,
  /** Inside the `Post bill` button (the click at f270). */
  post: [1156, 542] as Vec2,
  /** Inside the tracker's State cell of INV-48210, right of the typed text (the click at f330). */
  tracker: [588, 240] as Vec2,
} as const

export const FILM2_WORK_ANCHORS: Readonly<Record<string, Rect>> = {
  'work-email': WORK_EMAIL,
  'work-invoice': WORK_INVOICE,
  'work-po': WORK_PO,
  'work-tracker': WORK_TRACKER,
  'work-tracker-status': WORK_TRACKER_STATUS,
}
