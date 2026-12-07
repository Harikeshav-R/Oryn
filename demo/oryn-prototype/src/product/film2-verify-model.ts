import { JOB_0118_CASES, type Film2Case, type Film2Outcome } from '@/data/job-0118'

/**
 * F2-SC-03 what the Film 2 verification view draws: a pure function of the clip-local frame and the JOB-0118
 * cases (SO-P4). Two cases are shown. INV-48210 is read back by Oryn, row by row, and is stamped Outcome
 * Verified only after both its NetSuite bill record and its Payment schedule have been read back. INV-48213
 * has no bill record: its readback finds nothing, so it is Observed Complete — Not Verified, never verified;
 * it is then operationally Held and Priya is notified. The batch tally is derived from every case, in four
 * mutually exclusive buckets. No timer, clock or randomness.
 */

/** Clip-local frames (30 fps) of every state change; storyboard S-701 f0, S-702 f120, S-703 f240, S-704 f360, S-705 f420 (amendment A2). */
export const VERIFY_FRAMES = {
  /** S-702: Oryn reads the NetSuite bill record back (BILL-48210), then the payment schedule one second later (PAY-1207). */
  billFound: 122,
  scheduleFound: 152,
  /** The check glyph and Outcome Verified land only after both readbacks; the ring goes dark on this frame (chime at 150.0 s). */
  verified: 180,
  /** S-703: the list moves to INV-48213, whose readback has already found no bill record. */
  switchCase: 240,
  /** S-704: the status moves to Held (hold-action); the Priya notified row follows 1.0 s later (notification at 157.0 s). */
  held: 360,
  notified: 390,
  /** S-705: the tally panel opens, and its four counts land on the 158.5 s beat (frame 435, `pop`). */
  tallyOpen: 420,
  tallyLands: 435,
} as const

/** The frame from which the ring is dark (Oryn is no longer reading back): the verified stamp lands. */
export const VERIFY_READBACK_END = VERIFY_FRAMES.verified

const caseOf = (invoice: string): Film2Case => {
  const found = JOB_0118_CASES.find((item) => item.invoice === invoice)
  if (!found) throw new Error(`JOB-0118 has no case ${invoice}.`)
  return found
}

export const VERIFY_VERIFIED_CASE = caseOf('INV-48210')
export const VERIFY_MISSING_CASE = caseOf('INV-48213')
/** The case list shows the first seven cases of the batch, in batch order. */
export const VERIFY_LIST_CASES: readonly Film2Case[] = JOB_0118_CASES.slice(0, 7)

export type EvidenceView =
  | { readonly state: 'empty' }
  | { readonly state: 'found'; readonly id: string; readonly since: number }
  | { readonly state: 'missing' }

export type VerifyStatus = 'pending' | 'verified' | 'not-verified' | 'held'
export type TallyPhase = 'hidden' | 'open' | 'landed'

export interface VerifyView {
  readonly item: Film2Case
  /** Oryn is reading back: the only interval in which the screen draws cyan. */
  readonly readingBack: boolean
  readonly bill: EvidenceView
  readonly schedule: EvidenceView
  readonly status: VerifyStatus
  /** The frame the current status fades in on, or null when it is already on screen (pending, or Observed Complete — Not Verified at the cut to INV-48213, whose readback has already run). */
  readonly statusSince: number | null
  /** Frame the Priya notified row appeared, or null. */
  readonly notifiedSince: number | null
  readonly tally: TallyPhase
}

interface Plan {
  readonly item: Film2Case
  readonly from: number
  readonly billAt: number
  readonly scheduleAt: number | null
  readonly stampAt: number | null
  readonly notVerifiedAt: number | null
  readonly heldAt: number | null
  readonly notifiedAt: number | null
}

const VERIFIED_PLAN: Plan = {
  item: VERIFY_VERIFIED_CASE, from: 0, billAt: VERIFY_FRAMES.billFound, scheduleAt: VERIFY_FRAMES.scheduleFound,
  stampAt: VERIFY_FRAMES.verified, notVerifiedAt: null, heldAt: null, notifiedAt: null,
}
/** Its readback has already run when the list moves to it, so the missing bill record and the not-verified status are both on screen from the first frame. */
const MISSING_PLAN: Plan = {
  item: VERIFY_MISSING_CASE, from: VERIFY_FRAMES.switchCase, billAt: VERIFY_FRAMES.switchCase, scheduleAt: null,
  stampAt: null, notVerifiedAt: VERIFY_FRAMES.switchCase, heldAt: VERIFY_FRAMES.held, notifiedAt: VERIFY_FRAMES.notified,
}

export function verifyViewAt(frame: number): VerifyView {
  const plan = frame >= MISSING_PLAN.from ? MISSING_PLAN : VERIFIED_PLAN
  const { item } = plan
  const { evidence } = item

  const billRead = frame >= plan.billAt
  const bill: EvidenceView = !billRead ? { state: 'empty' }
    : evidence.billRecordReadback && evidence.billRecordId ? { state: 'found', id: evidence.billRecordId, since: plan.billAt }
      : { state: 'missing' }
  const scheduleRead = plan.scheduleAt !== null && frame >= plan.scheduleAt
  const schedule: EvidenceView = scheduleRead && evidence.paymentScheduleReadback && evidence.paymentRunId
    ? { state: 'found', id: evidence.paymentRunId, since: plan.scheduleAt as number }
    : { state: 'empty' }

  // Verified needs both readbacks found: a bill record that was not read back is never a verified outcome.
  const bothRead = bill.state === 'found' && schedule.state === 'found'
  let status: VerifyStatus = 'pending'
  let statusSince: number | null = null
  if (item.operationalHold && plan.heldAt !== null && frame >= plan.heldAt) {
    status = 'held'
    statusSince = plan.heldAt
  } else if (bothRead && item.outcome === 'verified' && plan.stampAt !== null && frame >= plan.stampAt) {
    status = 'verified'
    statusSince = plan.stampAt
  } else if (bill.state === 'missing' && item.outcome === 'not-verified' && plan.notVerifiedAt !== null && frame >= plan.notVerifiedAt) {
    status = 'not-verified'
  }

  return {
    item,
    readingBack: plan === VERIFIED_PLAN && frame < VERIFY_READBACK_END,
    bill,
    schedule,
    status,
    statusSince,
    notifiedSince: item.notification !== null && plan.notifiedAt !== null && frame >= plan.notifiedAt ? plan.notifiedAt : null,
    tally: frame < VERIFY_FRAMES.tallyOpen ? 'hidden' : frame < VERIFY_FRAMES.tallyLands ? 'open' : 'landed',
  }
}

/** The four mutually exclusive final buckets. A case lands in exactly one, by its outcome: an operational hold is never a bucket. */
export interface BatchTally {
  readonly verified: number
  readonly held: number
  readonly escalated: number
  readonly notVerified: number
  readonly total: number
}

export function batchTally(cases: readonly Film2Case[] = JOB_0118_CASES): BatchTally {
  const counts: Record<Film2Outcome, number> = { verified: 0, held: 0, escalated: 0, 'not-verified': 0 }
  for (const item of cases) counts[item.outcome] += 1
  return { verified: counts.verified, held: counts.held, escalated: counts.escalated, notVerified: counts['not-verified'], total: cases.length }
}

/** Opacity 0 to 1 of an element that appears on frame `at` and is fully in `frames` frames later. A pure function of the frame. */
export const fadeIn = (frame: number, at: number, frames = 5): number => Math.min(1, Math.max(0, Math.round(((frame - at + 1) / frames) * 1000) / 1000))
