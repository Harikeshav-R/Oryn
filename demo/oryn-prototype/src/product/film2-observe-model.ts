import { CONSENT_COPY, PROTECTED_FIELD_LABELS } from '@/data/consent'
import { FILM2_OBSERVED_STEPS } from '@/data/film2'
import { PEOPLE } from '@/data/people'
import { centsOrDash, workRecord } from '@/data/work-records'

/**
 * F2-SC-06 what the Film 2 N3 view draws (32 to 50 s): a pure function of the clip-local frame and the INV-48210 work record.
 * Priya's work window and Oryn's companion. Privacy is shown, never faked: observation is switched on by Priya (f30),
 * `Pause observation` is on screen on every frame, the exclusions name classes only, and BANK ACCT is hatch bars from the first
 * frame it is on screen (f240): no value, digit, bank name or placeholder exists anywhere in the DOM. Passive observation is
 * never cyan. The progress rail (Watch active) is the stage's.
 */

/** Clip-local frames (30 fps); the clip starts at 32.0 s. Entries: S-301 f0, S-302 f120, S-303 f240, S-304 f360. */
export const OBSERVE_FRAMES = {
  /** The click on the toggle (33.0 s, `click`): `Observation active` appears on this frame. */
  toggle: 30,
  /** S-302: the exclusions card opens beside the work window. */
  excluded: 120,
  /** S-303: the work window shows the supplier invoice; BANK ACCT is masked from this first frame. The soft click is at f270 (41.0 s). */
  invoice: 240,
  maskClick: 270,
  /** S-304: the Observed steps card opens (empty), then one line per second from 44.5 s (`pop` at each). */
  steps: 360,
  stepFrames: [375, 405, 435, 465, 495] as const,
  /** Frames a state change takes to fade in; each step line pops over 5. */
  fade: 8,
  pop: 5,
} as const

export const ramp = (frame: number, at: number, frames: number = OBSERVE_FRAMES.fade): number => Math.min(1, Math.max(0, Math.round(((frame - at + 1) / frames) * 1000) / 1000))

const record = workRecord('INV-48210')
if (record.po === null || record.totalCents === null) throw new Error('INV-48210 must carry a PO and a total.')
const priya = PEOPLE.find((person) => person.id === 'priya')
if (!priya) throw new Error('Priya is not in PEOPLE.')
const bank = PROTECTED_FIELD_LABELS[0]
if (bank !== 'BANK ACCT') throw new Error('The first protected field label must be BANK ACCT.')
if (FILM2_OBSERVED_STEPS.length !== OBSERVE_FRAMES.stepFrames.length) throw new Error('One step frame per observed step.')

/**
 * The excluded classes the companion names: classes only, never an app's contents. The same six generic entries My Privacy
 * lists (`PrivacyScreen.tsx` keeps them private to that screen, which this step may not edit).
 */
export const OBSERVE_EXCLUDED_CLASSES = ['Password managers', 'Messaging apps', 'Private windows', 'Lock screens', 'Banking sites', 'Health portals'] as const

/** Exact strings of F2-SC-06 for N3, built from the fixtures and `consent.ts`; a surface never types one twice. */
export const OBSERVE_TEXT = {
  active: 'Observation active',
  off: 'Observation off',
  toggleLabel: 'Observation',
  toggleCategory: CONSENT_COPY.workApplications,
  pause: CONSENT_COPY.pause,
  excludedTitle: 'Personal apps excluded',
  excludedReason: CONSENT_COPY.mandatoryReason,
  excludedClasses: OBSERVE_EXCLUDED_CLASSES,
  bankLabel: bank,
  masked: 'Masked on device',
  stepsTitle: 'Observed steps',
  steps: FILM2_OBSERVED_STEPS,
  companionTitle: 'Oryn',
  invoice: record.id,
  supplier: record.supplier,
  po: record.po,
  total: centsOrDash(record.totalCents),
  subject: `Invoice ${record.id}`,
  attachment: `${record.id}.pdf`,
  person: { name: priya.name, title: priya.title, first: priya.name.split(' ')[0] as string },
} as const

/** The frames on which each anchor is on screen (inclusive ranges); on every other frame it reports hidden (`display: none`). */
export const OBSERVE_ANCHOR_WINDOWS: Readonly<Record<string, readonly (readonly [number, number])[]>> = {
  'observation-toggle': [[0, 539]],
  'pause-observation': [[0, 539]],
  'excluded-apps': [[OBSERVE_FRAMES.excluded, 539]],
  'masked-bank-account': [[OBSERVE_FRAMES.invoice, 539]],
  'observed-steps': [[OBSERVE_FRAMES.steps, 539]],
}

export function observeAnchorVisible(name: string, frame: number): boolean {
  const windows = OBSERVE_ANCHOR_WINDOWS[name]
  if (!windows) throw new Error(`No visibility window for anchor ${name}.`)
  return windows.some(([from, to]) => frame >= from && frame <= to)
}

export interface ObserveView {
  readonly frame: number
  /** `email` until f239 (the same message as N2), then `invoice`. */
  readonly workView: 'email' | 'invoice'
  /** Observation is on (from f30): the switch is on and the indicator reads `Observation active`; before f30 it reads `Observation off`. */
  readonly observing: boolean
  readonly observingOpacity: number
  readonly excluded: { readonly open: boolean; readonly opacity: number }
  readonly invoice: { readonly open: boolean; readonly opacity: number }
  readonly steps: {
    readonly open: boolean
    readonly opacity: number
    /** Lines on screen so far (0 to 5), in order; each stays to the end. */
    readonly count: number
    /** Opacity of each of the five lines (0 until its frame, 1 after the 5-frame pop). */
    readonly opacities: readonly number[]
  }
}

export function observeViewAt(frame: number): ObserveView {
  const opacities = OBSERVE_FRAMES.stepFrames.map((at) => (frame >= at ? ramp(frame, at, OBSERVE_FRAMES.pop) : 0))
  return {
    frame,
    workView: frame >= OBSERVE_FRAMES.invoice ? 'invoice' : 'email',
    observing: frame >= OBSERVE_FRAMES.toggle,
    observingOpacity: ramp(frame, OBSERVE_FRAMES.toggle),
    excluded: { open: frame >= OBSERVE_FRAMES.excluded, opacity: ramp(frame, OBSERVE_FRAMES.excluded) },
    invoice: { open: frame >= OBSERVE_FRAMES.invoice, opacity: ramp(frame, OBSERVE_FRAMES.invoice) },
    steps: {
      open: frame >= OBSERVE_FRAMES.steps,
      opacity: ramp(frame, OBSERVE_FRAMES.steps),
      count: OBSERVE_FRAMES.stepFrames.filter((at) => frame >= at).length,
      opacities,
    },
  }
}
