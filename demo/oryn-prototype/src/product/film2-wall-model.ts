import { film2WallLog } from '@/data/film2'
import { formatCents } from '@/data/invoices'
import { JOB_0118_CASES, JOB_0118_WALL_CASES, type Film2Case, type Film2Outcome } from '@/data/job-0118'
import type { Vec2 } from '@/film'
import type { AgentLogEntry } from '@/lib/agent-log-layout'
import { FPS } from '@/lib/frame'
import { WALL_HELD_TILE, WALL_TILE_POINTS } from './film2-wall-layout'

/**
 * F2-SC-02 what the Film 2 agent wall draws: a pure function of the wall clip's local frame and the
 * JOB-0118 cases. Tile 1 is the detail window itself (see `Film2AgentWall`); tiles 2 to 12 follow the
 * plans below. Each plan stages one case's real fields: open the invoice email, find the purchase
 * order, fill the Vendor Bill, then the outcome. Counters are snapshots of all 214 cases, not sums of
 * the twelve visible tiles. No timer, clock or randomness: a seek rebuilds the same state.
 */

/** Frames between a submitted bill and Oryn's readback stamping it Outcome Verified. */
export const WALL_READBACK_FRAMES = 20
/** Tile 1 shows the detail window's submitted bill; Oryn's readback stamps it verified on this frame (after the handoff at frame 30). */
export const WALL_SEAM_VERIFIED_FRAME = 60
/** Offsets from `billAt` at which the Vendor Bill fields start typing (18 characters a second). */
export const WALL_FIELD_OFFSET = { reference: 14, amount: 47 } as const
const FIELD_CHARS_PER_SECOND = 18

export type WallTileKind = 'verified' | 'not-verified' | 'held' | 'escalated'
export type WallTilePane = 'email' | 'po' | 'bill'

interface Leg {
  readonly from: number
  readonly to: number
  readonly point: Vec2
}

export interface WallTilePlan {
  /** 2 to 12; tile 1 is the seam window. */
  readonly tile: number
  readonly item: Film2Case
  readonly kind: WallTileKind
  /** The agent starts: log row 1 begins and the cursor appears. */
  readonly start: number
  /** The purchase order is found (or found missing): log row 2 begins and the NetSuite PO opens. */
  readonly poFound: number
  /** The Vendor Bill opens; `null` for a missing purchase order. */
  readonly billAt: number | null
  /** The Submit press landing; `null` when the agent never submits. */
  readonly submit: number | null
  /** Log row 3 begins: the outcome. */
  readonly outcome: number
  /** The agent stops executing: its cursor turns from cyan to ink. */
  readonly endExec: number
  readonly log: readonly AgentLogEntry[]
  readonly legs: readonly Leg[]
}

/**
 * [tile, start, outcome, percent of start..outcome at which the PO is found, percent at which the Vendor Bill opens (0: no bill)].
 * Tile 10 is held mid-fill at frame 345 (storyboard S-612); the early shares put tiles on different steps at frame 90 (S-610).
 */
const SCHEDULE = [
  [2, 12, 330, 30, 58], [3, 26, 410, 30, 58], [4, 40, 372, 30, 58], [5, 18, 300, 22, 38], [6, 34, 285, 30, 0], [7, 48, 424, 24, 55],
  [8, 8, 318, 14, 28], [9, 56, 396, 30, 0], [10, 24, 345, 30, 72], [11, 62, 440, 30, 58], [12, 30, 388, 26, 50],
] as const

/** The cursor reads a row for `SCAN_DWELL` frames after each `SCAN_TRAVEL`-frame move, so an agent never sits still while it works. */
const SCAN_TRAVEL = 18
const SCAN_DWELL = 14

/** Row 3 of a tile's log. The wall never shows an invoice as Observed Complete, Not Verified: the readback that fails is N7's beat. */
function outcomeRow(item: Film2Case): string {
  const rows = film2WallLog(item)
  return item.outcome === 'not-verified' ? '09:00:06  \u203a Submitted bill' : (rows[2] as string)
}

function planFor([tile, start, outcome, poShare, billShare]: (typeof SCHEDULE)[number]): WallTilePlan {
  const item = JOB_0118_WALL_CASES[tile - 1] as Film2Case
  const kind: WallTileKind = item.outcome
  const span = outcome - start
  const poFound = start + Math.round((span * poShare) / 100)
  const billAt = billShare === 0 ? null : start + Math.round((span * billShare) / 100)
  const submit = kind === 'verified' ? outcome - WALL_READBACK_FRAMES : kind === 'not-verified' ? outcome : null
  const rows = film2WallLog(item)
  const legs: Leg[] = []
  const scan = (points: readonly Vec2[], from: number, until: number): void => {
    for (let t = from, i = 0; t + SCAN_TRAVEL <= until; t += SCAN_TRAVEL + SCAN_DWELL, i += 1) {
      legs.push({ from: t, to: t + SCAN_TRAVEL, point: points[i % points.length] as Vec2 })
    }
  }
  scan(WALL_TILE_POINTS.scan, start + 4, poFound)
  scan(WALL_TILE_POINTS.scan, poFound + 2, billAt === null ? outcome - 26 : billAt)
  // An agent that finds no purchase order parks its cursor clear of the text it just read.
  if (billAt === null) legs.push({ from: outcome - 22, to: outcome - 6, point: WALL_TILE_POINTS.rest })
  if (billAt !== null) {
    legs.push({ from: billAt + 2, to: billAt + 14, point: WALL_TILE_POINTS.reference }, { from: billAt + 33, to: billAt + 45, point: WALL_TILE_POINTS.amount })
    // Reviewing the two fields until the bill is submitted; a held agent waits on the empty Amount field until it stops.
    if (submit !== null) scan([WALL_TILE_POINTS.reference, WALL_TILE_POINTS.amount], billAt + 67, submit - 26)
  }
  if (submit !== null) legs.push({ from: submit - 22, to: submit - 6, point: WALL_TILE_POINTS.submit })
  return {
    tile, item, kind, start, poFound, billAt, submit, outcome, endExec: submit ?? outcome,
    log: [{ frame: start, text: rows[0] as string }, { frame: poFound, text: rows[1] as string }, { frame: outcome, text: outcomeRow(item) }],
    legs,
  }
}

/** Plans for tiles 2 to 12, in tile order. */
export const WALL_TILE_PLANS: readonly WallTilePlan[] = SCHEDULE.map(planFor)

export interface WallTileCursor {
  readonly x: number
  readonly y: number
  readonly executing: boolean
  readonly alpha: number
  readonly pressScale: number
}

export interface WallTileView {
  readonly pane: WallTilePane
  readonly reference: string
  readonly amount: string
  /** The Submit press has landed (the bill is submitted, not yet verified). */
  readonly submitted: boolean
  /** The outcome row has started: Outcome Verified, Held, Escalated or the not-verified submission. */
  readonly settled: boolean
  readonly cursor: WallTileCursor | null
}

const ease = (t: number): number => t * t * (3 - 2 * t)
const round2 = (value: number): number => Math.round(value * 100) / 100

function typedText(text: string, frame: number, from: number): string {
  if (frame < from) return ''
  return text.slice(0, Math.min(text.length, Math.floor(((frame - from) * FIELD_CHARS_PER_SECOND) / FPS) + 1))
}

function cursorAt(plan: WallTilePlan, frame: number): WallTileCursor | null {
  if (frame < plan.start) return null
  let at: Vec2 = WALL_TILE_POINTS.start
  for (const leg of plan.legs) {
    if (frame >= leg.to) {
      at = leg.point
      continue
    }
    if (frame > leg.from) {
      const t = ease((frame - leg.from) / (leg.to - leg.from))
      at = [at[0] + (leg.point[0] - at[0]) * t, at[1] + (leg.point[1] - at[1]) * t]
    }
    break
  }
  const pressing = plan.submit !== null && frame >= plan.submit - 4 && frame < plan.submit
  return { x: round2(at[0]), y: round2(at[1]), executing: frame < plan.endExec, alpha: Math.min(1, (frame - plan.start + 1) / 6), pressScale: pressing ? 0.85 : 1 }
}

export function wallTileViewAt(plan: WallTilePlan, frame: number): WallTileView {
  const bill = plan.billAt !== null && frame >= plan.billAt
  return {
    pane: bill ? 'bill' : frame >= plan.poFound ? 'po' : 'email',
    reference: plan.billAt === null ? '' : typedText(plan.item.invoice, frame, plan.billAt + WALL_FIELD_OFFSET.reference),
    amount: plan.billAt === null || plan.kind === 'held' ? '' : typedText(formatCents(plan.item.amountCents), frame, plan.billAt + WALL_FIELD_OFFSET.amount),
    submitted: plan.submit !== null && frame >= plan.submit,
    settled: frame >= plan.outcome,
    cursor: cursorAt(plan, frame),
  }
}

// ---------------------------------------------------------------------------
// Counters
// ---------------------------------------------------------------------------

/** The four mutually exclusive final buckets plus the in-flight difference: `processed` leads them by the readback. */
export interface WallCounters {
  readonly processed: number
  readonly verified: number
  readonly held: number
  readonly escalated: number
  /** Not shown on the wall (the header has four counters); N7 reveals it. Never counted as verified or held. */
  readonly notVerified: number
}

interface CaseEvent {
  /** The agent has finished with the case: it counts as Processed. */
  readonly processed: number
  /** The case lands in its outcome bucket (after Oryn's readback for a verified bill). */
  readonly settled: number
  readonly outcome: Film2Outcome
}

/** Cumulative count of the 202 cases outside the wall against the wall frame: [frame, cases processed]. Slow at first, fastest around S-611. */
export const WALL_RAMP: readonly (readonly [number, number])[] = [[10, 0], [90, 12], [210, 64], [330, 142], [456, 202]]

/** Frame on which the `count`-th (1 to 202) case outside the wall is processed: the inverse of the ramp, in integers. */
function rampFrame(count: number): number {
  for (let i = 1; i < WALL_RAMP.length; i += 1) {
    const [frameB, countB] = WALL_RAMP[i] as readonly [number, number]
    const [frameA, countA] = WALL_RAMP[i - 1] as readonly [number, number]
    if (count <= countB) return frameA + Math.ceil(((count - countA) * (frameB - frameA)) / (countB - countA))
  }
  return (WALL_RAMP[WALL_RAMP.length - 1] as readonly [number, number])[0]
}

const OUTSIDE = JOB_0118_CASES.length - JOB_0118_WALL_CASES.length

function caseEvent(item: Film2Case, index: number): CaseEvent {
  if (index === 0) return { processed: 0, settled: WALL_SEAM_VERIFIED_FRAME, outcome: item.outcome }
  if (index < JOB_0118_WALL_CASES.length) {
    const plan = WALL_TILE_PLANS[index - 1] as WallTilePlan
    return { processed: plan.submit ?? plan.outcome, settled: plan.outcome, outcome: item.outcome }
  }
  // A fixed permutation of the remaining cases (97 is coprime with 202) interleaves their outcomes.
  const rank = (((index - JOB_0118_WALL_CASES.length) * 97) + 31) % OUTSIDE
  const processed = rampFrame(rank + 1)
  return { processed, settled: item.outcome === 'verified' ? processed + WALL_READBACK_FRAMES : processed, outcome: item.outcome }
}

export const WALL_CASE_EVENTS: readonly CaseEvent[] = JOB_0118_CASES.map(caseEvent)

/** First frame from which every counter holds its final value. */
export const WALL_COUNTERS_SETTLED_FRAME = Math.max(...WALL_CASE_EVENTS.map((event) => event.settled))

export function wallCountersAt(frame: number): WallCounters {
  let processed = 0, verified = 0, held = 0, escalated = 0, notVerified = 0
  for (const event of WALL_CASE_EVENTS) {
    if (frame >= event.processed) processed += 1
    if (frame < event.settled) continue
    if (event.outcome === 'verified') verified += 1
    else if (event.outcome === 'held') held += 1
    else if (event.outcome === 'escalated') escalated += 1
    else notVerified += 1
  }
  return { processed, verified, held, escalated, notVerified }
}

/** The frame on which tile 10's agent stops: its cursor turns ink and the tile reads Held. */
export const WALL_HELD_FRAME = (WALL_TILE_PLANS[WALL_HELD_TILE - 2] as WallTilePlan).outcome
