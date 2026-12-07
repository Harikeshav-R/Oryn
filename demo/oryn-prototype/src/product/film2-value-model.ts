import { FILM2_VALUE } from '@/data/film2'

/**
 * F2-SC-07 what the Film 2 N11 view draws (212 to 218 s): a pure function of the clip-local frame and `FILM2_VALUE`. Weekly
 * figures only (420 invoices, 9 minutes each, 63 hours by hand, about 6 hours of review): illustrative estimates, shown with the
 * tilde and no disclosure tag (S-1101 says no tags). No batch counters, no traction numbers, no customers.
 */

/** Clip-local frames (30 fps); the clip starts at 212.0 s. One entry: S-1101 f0. */
export const VALUE_FRAMES = {
  /** The review figure, the arrow and the exact headline land (214.0 s, `pop`). */
  review: 60,
  /** `Every posted bill checked` lands (216.0 s, `chime`); the slot is empty before. */
  check: 120,
  /** Frames a state change takes to fade in. */
  fade: 8,
} as const

export const ramp = (frame: number, at: number, frames: number = VALUE_FRAMES.fade): number => Math.min(1, Math.max(0, Math.round(((frame - at + 1) / frames) * 1000) / 1000))

if (FILM2_VALUE.invoicesPerWeek * FILM2_VALUE.minutesPerInvoice !== FILM2_VALUE.manualHoursPerWeek * 60) throw new Error('420 x 9 min must equal 63 hours.')

/** Exact strings of F2-SC-07, built from `FILM2_VALUE`; a surface never types one twice. */
export const VALUE_TEXT = {
  title: 'Weekly value',
  manual: String(FILM2_VALUE.manualHoursPerWeek),
  manualCaption: 'hours a week of matching',
  review: `~${FILM2_VALUE.reviewHoursPerWeekApprox}`,
  reviewCaption: 'hours of review',
  /** The exact S-1101 line: `63 hours a week of matching → ~6 hours of review`. */
  headline: `${FILM2_VALUE.manualHoursPerWeek} hours a week of matching \u2192 ~${FILM2_VALUE.reviewHoursPerWeekApprox} hours of review`,
  check: 'Every posted bill checked',
  volume: `${FILM2_VALUE.invoicesPerWeek} invoices a week`,
  minutes: `${FILM2_VALUE.minutesPerInvoice} min each`,
  context: 'Matched by hand',
} as const

/** The frames on which each anchor is on screen (inclusive ranges); every one is valid f0 to f179 (the slots may be empty early). */
export const VALUE_ANCHOR_WINDOWS: Readonly<Record<string, readonly (readonly [number, number])[]>> = {
  'value-view': [[0, 179]],
  'manual-hours': [[0, 179]],
  'review-hours': [[0, 179]],
  'posted-bills-check': [[0, 179]],
}

export function valueAnchorVisible(name: string, frame: number): boolean {
  const windows = VALUE_ANCHOR_WINDOWS[name]
  if (!windows) throw new Error(`No visibility window for anchor ${name}.`)
  return windows.some(([from, to]) => frame >= from && frame <= to)
}

export interface ValueView {
  readonly frame: number
  /** Opacity of the review figure, the arrow and the headline (0 before f60, 1 once the 8-frame fade ends). */
  readonly reviewOpacity: number
  /** Opacity of `Every posted bill checked` (0 before f120). */
  readonly checkOpacity: number
}

export function valueViewAt(frame: number): ValueView {
  return {
    frame,
    reviewOpacity: frame >= VALUE_FRAMES.review ? ramp(frame, VALUE_FRAMES.review) : 0,
    checkOpacity: frame >= VALUE_FRAMES.check ? ramp(frame, VALUE_FRAMES.check) : 0,
  }
}
