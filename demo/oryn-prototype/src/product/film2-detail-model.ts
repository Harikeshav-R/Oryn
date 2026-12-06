import { centsOrDash, workRecord } from '@/data/work-records'
import type { CursorPhase, ResolvedFrame, TypedView } from '@/film'
import type { State } from '@/state'
import { FILM2_DETAIL_FRAMES, FILM2_DETAIL_POINTS } from './film2-detail-layout'

/**
 * F2-SC-01 what the Film 2 agent detail window draws: a clip-local frame, the run state and the two
 * typed fields. `Film2AgentDetailWindow` is a pure function of this model, so the clip surface and
 * the agent wall (F2-SC-02, tile 1) draw the same window from the same props. `FILM2_DETAIL_SEAM` is
 * the model at the clip's last frame, the state the wall reproduces at its frame 0.
 */
type AgentRun = State['ui']['app']['agentRun']

export interface Film2DetailModel {
  /** Clip-local frame: drives the log reveal and the authorization gate. */
  readonly frame: number
  readonly run: AgentRun
  readonly reference: TypedView | undefined
  readonly amount: TypedView | undefined
}

/** The agent cursor the window pairs with, in the window's own 1280x720 pixels; the wall scales it into its tile. */
export interface Film2DetailCursor {
  readonly x: number
  readonly y: number
  readonly executing: boolean
  readonly phase: CursorPhase
  readonly alpha: number
  readonly pressScale: number
}

const typed = (target: string, text: string): TypedView => ({ target, text, full: text, count: text.length, selected: false, complete: true, caret: false })

/** The window at the clip's last frame: submitted, run ended, both fields typed, cursor resting idle on Submit. */
export const FILM2_DETAIL_SEAM: Film2DetailModel = {
  frame: FILM2_DETAIL_FRAMES.seam,
  run: { active: true, running: false, poOpen: true, status: 'submitted', step: 4 },
  reference: typed('bill-reference', 'INV-48210'),
  amount: typed('bill-amount', centsOrDash(workRecord('INV-48210').totalCents)),
}

export const FILM2_DETAIL_SEAM_CURSOR: Film2DetailCursor = {
  x: FILM2_DETAIL_POINTS.submit[0], y: FILM2_DETAIL_POINTS.submit[1], executing: false, phase: 'hover', alpha: 1, pressScale: 1,
}

export function film2DetailModelAt(resolved: ResolvedFrame): Film2DetailModel {
  return { frame: resolved.frame, run: resolved.state.ui.app.agentRun, reference: resolved.view.texts['bill-reference'], amount: resolved.view.texts['bill-amount'] }
}
