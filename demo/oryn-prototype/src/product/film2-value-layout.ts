import type { Rect } from '@/film'

/**
 * F2-SC-07 geometry: the Film 2 N11 value view (212 to 218 s), authored at 1280x720 (absolute canvas coordinates, the space
 * a timeline anchor is declared in). The stage's value card (end-card.html, `.kit-f2-value`: left 128, top 170, width 1024, about
 * 160 high) lies over y 170 to 330, so the product's own exact strings sit below it (headline y 336, figures y 392, readback y 524)
 * and a calm context band (the weekly volume and minutes) lies under the stage card. Essential content ends at y 572, above the
 * caption strip (y 600). Nothing here depends on the frame: a state shows or hides an element, it never moves one, no scale.
 */
const r = (x: number, y: number, width: number, height: number): Rect => ({ x, y, width, height })

/** `value-view`: the whole view, valid f0 to f179. */
export const VALUE_VIEW = r(48, 60, 1184, 520)
export const VALUE_TITLE = r(72, 76, 1136, 44)
/** Weekly volume and minutes per invoice (`420 invoices a week`, `9 min each`): context under the stage card. */
export const VALUE_CONTEXT = r(72, 132, 1136, 120)
/** The exact line `63 hours a week of matching → ~6 hours of review` (from f60, with the review figure). */
export const VALUE_HEADLINE = r(72, 336, 1136, 44)
/** `manual-hours`: big `63` and `hours a week of matching` (from f0). */
export const VALUE_MANUAL = r(72, 392, 540, 120)
export const VALUE_ARROW = r(612, 392, 56, 120)
/** `review-hours`: big `~6` and `hours of review`. The slot exists from f0; its content lands at f60 (`pop`). */
export const VALUE_REVIEW = r(668, 392, 540, 120)
/** `posted-bills-check`: `Every posted bill checked`. The slot exists from f0 and is empty; the line lands at f120 (`chime`). */
export const VALUE_CHECK = r(72, 524, 1136, 48)

export const FILM2_VALUE_ANCHORS: Readonly<Record<string, Rect>> = {
  'value-view': VALUE_VIEW,
  'manual-hours': VALUE_MANUAL,
  'review-hours': VALUE_REVIEW,
  'posted-bills-check': VALUE_CHECK,
}
