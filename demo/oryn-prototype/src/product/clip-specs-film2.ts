import { OPEN, cut, go, place } from './clip-spec-kit'
import type { ClipSpec } from './clip-specs'
import { FILM2_DETAIL_ANCHORS, FILM2_DETAIL_FRAMES as F, FILM2_DETAIL_POINTS as P } from './film2-detail-layout'
import { FILM2_GUIDE_ANCHORS, GUIDE_POINTS } from './film2-guide-layout'
import { FILM2_HEAL_ANCHORS, HEAL_POINTS } from './film2-heal-layout'
import { HEAL_FRAMES, HEAL_TEXT } from './film2-heal-model'
import { FILM2_LEARN_ANCHORS, LEARN_POINTS } from './film2-learn-layout'
import { LEARN_FRAMES, LEARN_TEXT } from './film2-learn-model'
import { FILM2_OBSERVE_ANCHORS, OBSERVE_POINTS } from './film2-observe-layout'
import { OBSERVE_FRAMES, OBSERVE_TEXT } from './film2-observe-model'
import { FILM2_VALUE_ANCHORS } from './film2-value-layout'
import { FILM2_VERIFY_ANCHORS } from './film2-verify-layout'
import { FILM2_WALL_ANCHORS } from './film2-wall-layout'
import { FILM2_WORK_ANCHORS, WORK_POINTS } from './film2-work-layout'
import { WORK_FRAMES, WORK_TEXT } from './film2-work-model'

/**
 * F2-SC-01, f2-n6-agent-detail (S-601 to S-608). The agent cursor opens the invoice email, reads the
 * invoice, finds PO-1031, compares the totals, rests by the recorded authorization, types the reference
 * and the amount at about 18 characters a second and presses Submit. Frames are clip-local; the
 * `agent:cursor` and `agent:running` overlays switch the Film 2 cursor on and make it cyan only while the run executes.
 * A type event's `charsPerSecond` must sit in the 28 to 34 validator window; `durationFrames: 14` sets the
 * real pace of the nine characters (8 gaps over 13 frames, 18.5 characters a second).
 */
const DETAIL: Pick<ClipSpec, 'startAt' | 'start' | 'anchors' | 'moves' | 'actions' | 'types' | 'overlays' | 'pointer'> = {
  startAt: 'ST09',
  start: P.start,
  anchors: FILM2_DETAIL_ANCHORS,
  moves: [
    go(0, 22, P.email, 'invoice-email'),
    go(45, 20, P.invoice, 'invoice-number'),
    go(92, 22, P.poNumber, 'po-number'),
    go(F.match, 18, P.poTotal, 'po-total'),
    go(246, 22, P.authorization),
    go(F.reference - 18, 18, P.reference, 'bill-reference'),
    go(F.amount - 18, 18, P.amount, 'bill-amount'),
    go(F.submit - 18, 18, P.submit, 'submit-bill', [{ type: 'AGENT_SUBMIT' }]),
  ],
  actions: [
    cut(0, OPEN('SC05'), { type: 'OPEN_MESSAGE', record: 'INV-48210' }, { type: 'AGENT_RUN_BEGIN' }),
    cut(84, { type: 'AGENT_RUN_STEP', step: 1 }),
    cut(F.poOpen, { type: 'OPEN_AGENT_PO' }),
    cut(F.match, { type: 'MATCH_PO' }),
    cut(F.match + 6, { type: 'AGENT_RUN_STEP', step: 2 }),
    cut(F.amount + 16, { type: 'AGENT_RUN_STEP', step: 3 }),
    cut(F.submit + 6, { type: 'AGENT_RUN_STEP', step: 4 }),
    cut(F.runEnd, { type: 'AGENT_RUN_END' }),
  ],
  types: [
    { frame: F.reference, target: 'bill-reference', text: F.referenceText, charsPerSecond: 28, seed: 1, durationFrames: 14 },
    { frame: F.amount, target: 'bill-amount', text: F.amountText, charsPerSecond: 28, seed: 2, durationFrames: 14 },
  ],
  overlays: [
    { frame: 0, id: 'agent:cursor', visible: true },
    { frame: 0, id: 'agent:running', visible: true },
    { frame: F.runEnd, id: 'agent:running', visible: false },
    { frame: F.reference + 14, id: 'caret:bill-reference', visible: false },
    { frame: F.amount + 14, id: 'caret:bill-amount', visible: false },
  ],
  pointer: [],
}

/**
 * F2-SC-02, f2-n6-agent-wall (S-609 to S-614). The wall's twelve cursors, logs and counters are drawn by the
 * surface as a pure function of the clip-local frame, so the spec declares only the anchors: there is no
 * timeline pointer, action or typing (the sidecar pointer is hidden on every frame, as is the DOM's `data-film-cursor`).
 * `wall-tile-10-held` is hidden until tile 10's agent stops at frame 345.
 */
const WALL: Pick<ClipSpec, 'anchors'> = { anchors: FILM2_WALL_ANCHORS }

/**
 * F2-SC-03, f2-n7-verify (S-701 to S-705). The readback, the statuses, the notification and the tally are drawn by the
 * surface as a pure function of the clip-local frame (`verifyViewAt`), so the spec declares only the anchors: there is
 * no timeline pointer, action or typing (no cursor in N7). Anchors that are not on screen report hidden: `outcome-verified`
 * outside frames 180 to 239, `not-verified` outside 240 to 359, `hold-action` before 360, `priya-notification` before 390 and
 * `batch-tally` before 420.
 */
const VERIFY: Pick<ClipSpec, 'anchors'> = { anchors: FILM2_VERIFY_ANCHORS }

/**
 * F2-SC-04, f2-n8-guide (S-801 to S-803). Sofia Marin's pointer is the human ink arrow labelled `Sofia` (the
 * `human:label:Sofia` overlay); the rest is drawn by the surface as a pure function of the clip-local frame
 * (`guideViewAt`). Sofia rests in the invoice, clicks its Total row at f60 (164.0 s, a conditional click), travels to the
 * bill's Total field and pauses there while the warning arrives at f150, travels to the handling fee line from f285
 * (the highlight handoff), types the fee from f300 (the `key-press` at 172.0 s) and clicks Add at f360 (174.0 s). The
 * moves carry no `target`: the stage highlights the anchors (A4), so the clip adds no hover outline of its own; the
 * tests check that the tip stays inside the anchor it names. `handling-fee-warning` is hidden before frame 150.
 */
const GUIDE: Pick<ClipSpec, 'start' | 'anchors' | 'moves' | 'overlays' | 'pointer'> = {
  start: GUIDE_POINTS.start,
  anchors: FILM2_GUIDE_ANCHORS,
  moves: [
    place(0, GUIDE_POINTS.start),
    go(42, 18, GUIDE_POINTS.invoice, undefined, []),
    go(105, 24, GUIDE_POINTS.total),
    go(285, 15, GUIDE_POINTS.fee),
    go(338, 22, GUIDE_POINTS.add, undefined, []),
  ],
  overlays: [{ frame: 0, id: 'human:label:Sofia', visible: true }],
  pointer: [],
}

/**
 * F2-SC-05, f2-n9-heal (S-901 to S-907). The stopped agent, Priya, Marcus and the resumed agent share one
 * pointer. It is visible at f0–209, f300–389 and f540–659, and hidden during the intervening screens.
 * Moves have no target: the stage highlights anchors, so this clip adds no hover outline. Overlays: at most ten before the caret
 * switch-off, because overlay seq numbers 90-99 stay clear of the visibility events (seq 100 and up).
 */
const HEAL: Pick<ClipSpec, 'start' | 'anchors' | 'moves' | 'types' | 'overlays' | 'pointer'> = {
  start: HEAL_POINTS.referenceOld,
  anchors: FILM2_HEAL_ANCHORS,
  moves: [
    place(0, HEAL_POINTS.referenceOld),
    go(66, 18, HEAL_POINTS.searchSupplier),
    go(96, 20, HEAL_POINTS.searchAmount),
    go(122, 24, HEAL_POINTS.referenceOld),
    place(HEAL_FRAMES.correction, HEAL_POINTS.priyaStart),
    go(HEAL_FRAMES.correctionClick - 18, 18, HEAL_POINTS.priyaClick, undefined, []),
    place(HEAL_FRAMES.approval, HEAL_POINTS.marcusStart),
    go(HEAL_FRAMES.approve - 22, 22, HEAL_POINTS.marcusApprove, undefined, []),
    place(HEAL_FRAMES.resume, HEAL_POINTS.resumeStart),
    go(HEAL_FRAMES.typeStart - 14, 14, HEAL_POINTS.supplierInvoice),
  ],
  types: [{ frame: HEAL_FRAMES.typeStart, target: 'supplier-invoice-field', text: HEAL_TEXT.typed, charsPerSecond: 28, seed: 3, durationFrames: HEAL_FRAMES.typeFrames }],
  overlays: [
    { frame: 0, id: 'agent:cursor', visible: true },
    { frame: 0, id: 'agent:running', visible: true },
    { frame: HEAL_FRAMES.stop, id: 'agent:running', visible: false },
    { frame: HEAL_FRAMES.contain, id: 'agent:cursor', visible: false },
    { frame: HEAL_FRAMES.correction, id: `human:label:${HEAL_TEXT.priya.first}`, visible: true },
    { frame: HEAL_FRAMES.repair, id: `human:label:${HEAL_TEXT.priya.first}`, visible: false },
    { frame: HEAL_FRAMES.approval, id: `human:label:${HEAL_TEXT.marcus.first}`, visible: true },
    // Marcus's label needs no switch-off at the resume: `agent:cursor` outranks `human:label:*` in the overlay layer, and one more
    // overlay before the caret would give the caret seq 101 and the one at f600 seq 100, which the authoring tool's visibility events use.
    { frame: HEAL_FRAMES.resume, id: 'agent:cursor', visible: true },
    { frame: HEAL_FRAMES.resume, id: 'agent:running', visible: true },
    { frame: HEAL_FRAMES.resume, id: `agent:label:${HEAL_TEXT.agentLabelV11}`, visible: true },
    { frame: HEAL_FRAMES.typeStart + HEAL_FRAMES.typeFrames, id: 'caret:supplier-invoice-field', visible: false },
  ],
  pointer: [
    { frame: HEAL_FRAMES.contain, visible: false },
    { frame: HEAL_FRAMES.correction, visible: true },
    { frame: HEAL_FRAMES.repair, visible: false },
    { frame: HEAL_FRAMES.approval, visible: true },
  ],
}

/**
 * F2-SC-06, f2-n2-work (S-201 to S-204). Priya's ink pointer opens the email, compares the records, posts the bill
 * and types the tracker status. Moves have no target because the stage supplies highlights.
 */
const WORK: Pick<ClipSpec, 'start' | 'anchors' | 'moves' | 'types' | 'overlays' | 'pointer'> = {
  start: WORK_POINTS.start,
  anchors: FILM2_WORK_ANCHORS,
  moves: [
    place(0, WORK_POINTS.start),
    go(12, 18, WORK_POINTS.row, undefined, []),
    go(126, 24, WORK_POINTS.po, undefined, []),
    go(186, 24, WORK_POINTS.invoice, undefined, []),
    go(246, 24, WORK_POINTS.post, undefined, []),
    go(306, 24, WORK_POINTS.tracker, undefined, []),
  ],
  types: [{ frame: WORK_FRAMES.typeStart, target: 'work-tracker-status', text: WORK_TEXT.trackerStatus, charsPerSecond: 28, seed: 4, durationFrames: WORK_FRAMES.typeFrames }],
  overlays: [
    { frame: 0, id: `human:label:${WORK_TEXT.person.first}`, visible: true },
    { frame: WORK_FRAMES.typeStart + WORK_FRAMES.typeFrames, id: 'caret:work-tracker-status', visible: false },
  ],
  pointer: [{ frame: WORK_FRAMES.pointerOff, visible: false }],
}

/**
 * F2-SC-06, f2-n3-observe (S-301 to S-304). Priya enables observation, visits the exclusions and masked field,
 * then follows the observed steps. Moves have no target; the stage supplies highlights.
 */
const OBSERVE: Pick<ClipSpec, 'start' | 'anchors' | 'moves' | 'overlays' | 'pointer'> = {
  start: OBSERVE_POINTS.start,
  anchors: FILM2_OBSERVE_ANCHORS,
  moves: [
    place(0, OBSERVE_POINTS.start),
    go(12, 18, OBSERVE_POINTS.toggle, undefined, []),
    go(120, 24, OBSERVE_POINTS.excluded),
    go(246, 24, OBSERVE_POINTS.masked, undefined, []),
    go(OBSERVE_FRAMES.stepFrames[0] - 24, 24, OBSERVE_POINTS.steps[0]!),
    go(OBSERVE_FRAMES.stepFrames[1] - 23, 23, OBSERVE_POINTS.steps[1]!),
    go(OBSERVE_FRAMES.stepFrames[2] - 23, 23, OBSERVE_POINTS.steps[2]!),
    go(OBSERVE_FRAMES.stepFrames[3] - 23, 23, OBSERVE_POINTS.steps[3]!),
    go(OBSERVE_FRAMES.stepFrames[4] - 23, 23, OBSERVE_POINTS.steps[4]!),
  ],
  overlays: [{ frame: 0, id: `human:label:${OBSERVE_TEXT.person.first}`, visible: true }],
  pointer: [],
}

/**
 * F2-SC-06, f2-n5-learn (S-501 to S-506). Marcus's ink pointer appears only for playbook and release approvals.
 * Moves have no target because the stage supplies highlights; the surface draws the simulator's running ring.
 */
const LEARN: Pick<ClipSpec, 'start' | 'anchors' | 'moves' | 'overlays' | 'pointer'> = {
  start: LEARN_POINTS.playbookStart,
  anchors: FILM2_LEARN_ANCHORS,
  moves: [
    place(LEARN_FRAMES.playbook, LEARN_POINTS.playbookStart),
    go(LEARN_FRAMES.playbookApprove - 24, 24, LEARN_POINTS.playbookApprove, undefined, []),
    place(LEARN_FRAMES.release, LEARN_POINTS.releaseStart),
    go(LEARN_FRAMES.releaseApprove - 22, 22, LEARN_POINTS.releaseApprove, undefined, []),
  ],
  overlays: [{ frame: LEARN_FRAMES.playbook, id: `human:label:${LEARN_TEXT.reviewer.name.split(' ')[0]}`, visible: true }],
  pointer: [
    { frame: 0, visible: false },
    { frame: LEARN_FRAMES.playbook, visible: true },
    { frame: LEARN_FRAMES.draft, visible: false },
    { frame: LEARN_FRAMES.release, visible: true },
  ],
}

/**
 * F2-SC-07, f2-n11-value (S-1101). The surface draws the figures as a pure function of frame;
 * the spec declares only anchors and has no pointer, actions or typing.
 */
const VALUE: Pick<ClipSpec, 'anchors'> = { anchors: FILM2_VALUE_ANCHORS }

// All nine clips have surfaces and anchors supplied by F2-PRT-02 through F2-PRT-07.
const definitions = [
  ['f2-n2-work', 'N2', 480, 480, [[0, 'S-201'], [120, 'S-202'], [240, 'S-203'], [360, 'S-204']]],
  ['f2-n3-observe', 'N3', 960, 540, [[0, 'S-301'], [120, 'S-302'], [240, 'S-303'], [360, 'S-304']]],
  ['f2-n5-learn', 'N5', 2040, 840, [[0, 'S-501'], [150, 'S-502'], [240, 'S-503'], [360, 'S-504'], [480, 'S-505'], [660, 'S-506']]],
  ['f2-n6-agent-detail', 'N6', 2880, 720, [[0, 'S-601'], [90, 'S-602'], [180, 'S-603'], [270, 'S-604'], [360, 'S-605'], [450, 'S-606'], [540, 'S-607'], [630, 'S-608']]],
  ['f2-n6-agent-wall', 'N6', 3600, 720, [[0, 'S-609'], [90, 'S-610'], [210, 'S-611'], [330, 'S-612'], [480, 'S-613'], [630, 'S-614']]],
  ['f2-n7-verify', 'N7', 4320, 540, [[0, 'S-701'], [120, 'S-702'], [240, 'S-703'], [360, 'S-704'], [420, 'S-705']]],
  ['f2-n8-guide', 'N8', 4860, 420, [[0, 'S-801'], [120, 'S-802'], [270, 'S-803']]],
  ['f2-n9-heal', 'N9', 5280, 660, [[0, 'S-901'], [90, 'S-902'], [210, 'S-903'], [300, 'S-904'], [390, 'S-905'], [540, 'S-906'], [600, 'S-907']]],
  ['f2-n11-value', 'N11', 6360, 180, [[0, 'S-1101']]],
] as const

export const FILM2_CLIP_SPECS: readonly ClipSpec[] = definitions.map(([clipId, scene, filmStartFrame, durationFrames, entries]) => ({
  cut: 'film2', clipId, scene, filmStartFrame, durationFrames, seed: 20261206,
  start: [0, 0], anchors: {}, moves: [], actions: [], pointer: [],
  ...(clipId === 'f2-n2-work' ? WORK : {}),
  ...(clipId === 'f2-n3-observe' ? OBSERVE : {}),
  ...(clipId === 'f2-n5-learn' ? LEARN : {}),
  ...(clipId === 'f2-n6-agent-detail' ? DETAIL : {}),
  ...(clipId === 'f2-n6-agent-wall' ? WALL : {}),
  ...(clipId === 'f2-n7-verify' ? VERIFY : {}),
  ...(clipId === 'f2-n8-guide' ? GUIDE : {}),
  ...(clipId === 'f2-n9-heal' ? HEAL : {}),
  ...(clipId === 'f2-n11-value' ? VALUE : {}),
  entryAt: (frame) => {
    let current: string = entries[0][1]
    for (const [start, entry] of entries) {
      if (frame < start) break
      current = entry
    }
    return current
  },
}))
