import type { Rect, Vec2 } from '@/film'

/**
 * F2-SC-06 geometry: the Film 2 N3 observation view (32 to 50 s), authored at 1280x720 (absolute canvas coordinates, the
 * space a timeline anchor is declared in). Priya's work window sits on the left (the same email as N2 until f240, then the
 * supplier invoice) and Oryn's employee companion on the right, top to bottom: the observation toggle and its indicator,
 * `Pause observation`, the exclusions card and the Observed steps card. Essential content ends at y 584, above the caption
 * strip (y 600), and starts below the progress rail band (y 60). Nothing here depends on the frame: a state shows or hides an
 * element, it never moves one, and nothing is scaled.
 */
const r = (x: number, y: number, width: number, height: number): Rect => ({ x, y, width, height })

/** Priya's work window: the INV-48210 message (f0 to f239), then the supplier invoice view (from f240). 40 px header. */
export const OBSERVE_WORK_WINDOW = r(32, 64, 648, 520)
export const OBSERVE_WORK_HEADER_HEIGHT = 40
/** The message body inside the work window while the email is shown (f0 to f239). */
export const OBSERVE_EMAIL_BODY = r(32, 104, 648, 480)
/** The invoice view's field rows, 40 px each from y 136: Invoice, Supplier, Purchase order, Total. */
export const OBSERVE_INVOICE_ROWS: readonly Rect[] = [0, 1, 2, 3].map((i) => r(56, 136 + 48 * i, 600, 40))
/** `masked-bank-account`: the BANK ACCT row: label left, hatch bars, and under them the label `Masked on device`. Valid from f240. */
export const OBSERVE_MASKED = r(56, 344, 600, 96)

/** The companion (Oryn's employee window) on the right: header, toggle, indicator, Pause, exclusions, Observed steps. */
export const OBSERVE_COMPANION = r(704, 64, 544, 520)
export const OBSERVE_COMPANION_HEADER = r(704, 64, 544, 40)
/** `observation-toggle`: the row with the switch at its right end. Valid f0 to f239. */
export const OBSERVE_TOGGLE = r(704, 112, 544, 56)
/** The indicator line under the toggle: `Observation off` until f30, `Observation active` from f30. */
export const OBSERVE_STATUS = r(704, 176, 544, 32)
/** `pause-observation`: a button, visible and valid on every frame f0 to f539. */
export const OBSERVE_PAUSE = r(704, 216, 544, 44)
/** `excluded-apps`: from f120. Title `Personal apps excluded`, the mandatory reason, then the six class names (two columns of three). */
export const OBSERVE_EXCLUDED = r(704, 272, 544, 150)
/** `observed-steps`: from f360. A 36 px title row, then five 22 px rows. */
export const OBSERVE_STEPS = r(704, 434, 544, 150)
export const OBSERVE_STEP_ROWS: readonly Rect[] = [0, 1, 2, 3, 4].map((i) => r(720, 470 + 22 * i, 512, 22))

/** Pointer hot spots (the arrow tip), each inside the anchor it moves to and clear of text. */
export const OBSERVE_POINTS = {
  /** In the work window, left of the companion. */
  start: [640, 300] as Vec2,
  /** On the switch at the right end of the toggle (the click at f30). */
  toggle: [1196, 140] as Vec2,
  /** In the exclusions card's title row, right side. */
  excluded: [1190, 296] as Vec2,
  /** Inside the masked field's top right (the soft click at f270). */
  masked: [630, 360] as Vec2,
  /** Right side of each Observed steps row, in step order. */
  steps: [0, 1, 2, 3, 4].map((i): Vec2 => [1160, 481 + 22 * i]),
} as const

export const FILM2_OBSERVE_ANCHORS: Readonly<Record<string, Rect>> = {
  'observation-toggle': OBSERVE_TOGGLE,
  'excluded-apps': OBSERVE_EXCLUDED,
  'masked-bank-account': OBSERVE_MASKED,
  'pause-observation': OBSERVE_PAUSE,
  'observed-steps': OBSERVE_STEPS,
}
