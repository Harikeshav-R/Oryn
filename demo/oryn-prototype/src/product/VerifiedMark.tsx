import type { Rect } from '@/film'
import { anchored } from './geometry'

/** The Oryn wordmark's open ring (KIT-04 identity): r 42.361 in a 100-unit box, a 32 degree gap centred on one o'clock. */
const RING_RADIUS = 42.361
const RING_STROKE = 15.278
const RING_GAP = 32

/**
 * Decision 2: the Oryn open-ring mark in ink, never cyan, never green. `closed` is 0 (open) to 1 (closed); closing shrinks the
 * gap, as the identity's verified close does. The job screen (H-094) and the cohort watch (H-115) draw this same mark.
 */
export function VerifiedMark({ name, rect, closed }: { readonly name: string; readonly rect: Rect; readonly closed: number }) {
  const gap = RING_GAP * (1 - closed)
  return (
    <svg
      {...anchored(name, rect)}
      viewBox="0 0 100 100"
      aria-hidden="true"
      data-ring={closed >= 1 ? 'closed' : closed <= 0 ? 'open' : 'closing'}
      data-ring-closed={closed.toFixed(3)}
      className="text-foreground"
    >
      <circle cx={50} cy={50} r={RING_RADIUS} fill="none" stroke="currentColor" strokeWidth={RING_STROKE} pathLength={360} strokeDasharray={`${360 - gap} ${gap}`} strokeDashoffset={44} />
    </svg>
  )
}
