import { FILM2_INCIDENT, FILM2_NEXT_RUN, FILM2_REPAIR } from '@/data/film2'
import { FILM2_STATUS } from '@/data/job-0118'
import { formatCents } from '@/data/invoices'
import { PEOPLE } from '@/data/people'
import { AGENT_CURSOR_LABEL } from '@/lib/agent-cursor-geometry'
import type { AgentLogEntry } from '@/lib/agent-log-layout'

/**
 * F2-SC-05 what the Film 2 N9 view draws: a pure function of the clip-local frame and the INC-0051 / REP-0051-1
 * fixtures (SO-P4). Sequence, never earlier: the agent stops (f150, nothing posted) -> Oryn contains the incident
 * (f210, three invoices Held) -> Priya's correction (f300, filled at the click f330) -> the repair proposal
 * (f390) -> the SIM-AP-RECON-34 test (f435 to f525) -> Marcus Webb approves (f570) -> the v1.1 agent resumes and
 * types into Supplier Invoice # (f600). No timer, clock or randomness; nothing is scaled, panned or zoomed (A4).
 */

/** Clip-local frames (30 fps); the clip starts at 176.0 s. Storyboard S-901 f0, S-902 f90, S-903 f210, S-904 f300, S-905 f390, S-906 f540, S-907 f600. */
export const HEAL_FRAMES = {
  /** S-901 highlight handoff `reference-no-old` -> `primary-information-tab` (177.5 s). */
  handoff: 45,
  /** S-902: the agent stops (181.0 s, `error` SFX): its cursor turns ink and the Agent log prints the stop message. */
  stop: 150,
  /** S-903: Oryn has contained the incident: INC-0051 Contained, three invoices Held (`click-soft` 184.0 s at f240). */
  contain: 210,
  /** S-904: Priya's correction form opens; the conditional click at 187.0 s fills in the new field and tab. */
  correction: 300,
  correctionClick: 330,
  /** S-905: the repair proposal REP-0051-1 (the diff, and the regression suite not yet run). */
  repair: 390,
  /** The regression run: 190.5 s to 193.5 s (`typing` SFX at the start, `ping` at the end); the ring is cyan while it runs. */
  testStart: 435,
  testEnd: 525,
  /** S-906: Marcus Webb's approval card is on screen; the conditional click at 195.0 s selects Approve. */
  approval: 540,
  approve: 570,
  /** S-907: the v1.1 agent resumes (196.0 s, `typing` SFX); the first character of Supplier Invoice # lands at `typeStart`. */
  resume: 600,
  typeStart: 615,
  typeFrames: 14,
  /** Frames a state change takes to fade in. */
  fade: 5,
} as const

/** Which screen is on at a clip-local frame. `agent` is the v2 Vendor Bill with the v1.0 agent; `resume` the same form with the v1.1 agent. */
export type HealScreen = 'agent' | 'incident' | 'correction' | 'repair' | 'resume'

export function healScreenAt(frame: number): HealScreen {
  if (frame < HEAL_FRAMES.contain) return 'agent'
  if (frame < HEAL_FRAMES.correction) return 'incident'
  if (frame < HEAL_FRAMES.repair) return 'correction'
  if (frame < HEAL_FRAMES.resume) return 'repair'
  return 'resume'
}

const [fromVersion, toVersion] = FILM2_REPAIR.version.split(' \u2192 ')
if (!fromVersion || !toVersion) throw new Error('FILM2_REPAIR.version must read "<name> vA \u2192 vB".')
const agentName = fromVersion.replace(/ v[\d.]+$/, '')
const suite = FILM2_REPAIR.regression
if (suite.passed + suite.expectedSafeEscalations + suite.failed !== suite.intendedOutcomes) throw new Error('SIM-AP-RECON-34: passed + expected safe escalations + failed must equal the intended outcomes.')
if (AGENT_CURSOR_LABEL !== `Agent \u00b7 ${fromVersion}`) throw new Error('The v1.0 agent cursor label must name the repair\u2019s from-version.')
const personNamed = (name: string) => {
  const person = PEOPLE.find((candidate) => candidate.name === name)
  if (!person) throw new Error(`${name} is not in PEOPLE.`)
  return person
}
const priya = personNamed(FILM2_INCIDENT.correction.actor)
const marcus = personNamed(FILM2_REPAIR.approver)

/** Exact strings of F2-SC-05, built from the fixtures; a surface never types one twice. */
export const HEAL_TEXT = {
  oldField: FILM2_INCIDENT.oldField,
  newField: FILM2_INCIDENT.newField,
  newTab: FILM2_INCIDENT.newTab,
  stopMessage: FILM2_INCIDENT.stopMessage,
  incidentId: FILM2_INCIDENT.id,
  incidentStatus: FILM2_INCIDENT.status,
  /** The callout of S-901: the rename and the move. */
  renameCallout: `${FILM2_INCIDENT.oldField} \u2192 ${FILM2_INCIDENT.newField}`,
  moveCallout: `Moved to ${FILM2_INCIDENT.newTab}`,
  /** Postings are read from the incident, never typed. */
  postings: FILM2_INCIDENT.postings,
  held: FILM2_STATUS.held.label,
  invoices: FILM2_NEXT_RUN.map((item) => ({ invoice: item.invoice, supplier: item.supplier, po: item.po, amount: formatCents(item.amountCents) })),
  priya: { name: priya.name, title: priya.title, first: priya.name.split(' ')[0] as string },
  marcus: { name: marcus.name, title: marcus.title, first: marcus.name.split(' ')[0] as string },
  repairId: FILM2_REPAIR.id,
  version: FILM2_REPAIR.version,
  fromVersion,
  toVersion,
  before: FILM2_REPAIR.before,
  after: FILM2_REPAIR.after,
  suiteId: suite.id,
  intended: suite.intendedOutcomes,
  resultLine: `${suite.passed} passed \u00b7 ${suite.expectedSafeEscalations} expected safe escalations \u00b7 ${suite.failed} failed`,
  approve: 'Approve',
  resume: 'Resume',
  /** The pill of the v1.0 agent is the default `AGENT_CURSOR_LABEL`; the v1.1 pill is set by the `agent:label:<text>` overlay. */
  agentLabelV10: AGENT_CURSOR_LABEL,
  agentLabelV11: `Agent \u00b7 ${agentName} ${toVersion}`,
  /** The text the resumed agent types into Supplier Invoice # on the first stopped invoice. */
  typed: FILM2_NEXT_RUN[0].invoice,
  firstInvoice: FILM2_NEXT_RUN[0],
} as const

/**
 * The Agent log: rows read `HH:MM:SS  <glyph> <action>` (the clock follows the clip frame, one second per 30 frames; display
 * labels, not a claim of real execution). The stop row (index 2) is an alert, drawn whole from `HEAL_FRAMES.stop`; the others type at
 * 40 characters per second. The v1.1 rows follow after the repair.
 */
export const HEAL_LOG_STOP_ROW = 2
export const HEAL_LOG_ENTRIES: readonly AgentLogEntry[] = [
  { frame: 0, text: `09:00:00  \u203a Opened ${FILM2_NEXT_RUN[0].invoice}` },
  { frame: 60, text: '09:00:02  \u203a Searching the form' },
  { frame: HEAL_FRAMES.stop, text: `09:00:05  \u2016 ${FILM2_INCIDENT.stopMessage}` },
  { frame: HEAL_FRAMES.resume, text: `09:00:20  \u203a Resumed ${FILM2_NEXT_RUN[0].invoice}` },
  { frame: HEAL_FRAMES.typeStart, text: `09:00:20  \u203a Entering ${FILM2_INCIDENT.newField}` },
]
export const HEAL_LOG_SETTLED_ROWS: readonly number[] = [HEAL_LOG_STOP_ROW]

/** The frames on which each anchor of F2-SC-05 is on screen (inclusive ranges); on every other frame it reports hidden (`display: none`). */
export const HEAL_ANCHOR_WINDOWS: Readonly<Record<string, readonly (readonly [number, number])[]>> = {
  'reference-no-old': [[0, 209], [600, 659]],
  'primary-information-tab': [[0, 209], [600, 659]],
  'supplier-invoice-field': [[0, 209], [600, 659]],
  'agent-stop-message': [[HEAL_FRAMES.stop, 209], [600, 659]],
  'incident-id': [[HEAL_FRAMES.contain, 299]],
  'affected-invoices': [[HEAL_FRAMES.contain, 299]],
  'correction-field': [[HEAL_FRAMES.correction, 389]],
  'repair-diff': [[HEAL_FRAMES.repair, 599]],
  'regression-results': [[HEAL_FRAMES.repair, 599]],
  'marcus-approval': [[HEAL_FRAMES.approval, 599]],
  'agent-resume': [[HEAL_FRAMES.resume, 659]],
}

export function healAnchorVisible(name: string, frame: number): boolean {
  const windows = HEAL_ANCHOR_WINDOWS[name]
  if (!windows) throw new Error(`No visibility window for anchor ${name}.`)
  return windows.some(([from, to]) => frame >= from && frame <= to)
}

/** Opacity 0 to 1 of an element that appears on frame `at` and is fully in `frames` frames later. A pure function of the frame. */
export const ramp = (frame: number, at: number, frames: number = HEAL_FRAMES.fade): number => Math.min(1, Math.max(0, Math.round(((frame - at + 1) / frames) * 1000) / 1000))

export type RegressionPhase = 'ready' | 'running' | 'complete'

/** The case verdicts of SIM-AP-RECON-34, in run order: every fifth case is an expected safe escalation (6 of 34); the rest pass (28). */
export const HEAL_CASE_VERDICTS: readonly ('passed' | 'safeEscalation')[] = Array.from({ length: suite.intendedOutcomes }, (_, i) => (i % 5 === 4 ? 'safeEscalation' : 'passed'))
if (HEAL_CASE_VERDICTS.filter((verdict) => verdict === 'passed').length !== suite.passed || HEAL_CASE_VERDICTS.filter((verdict) => verdict === 'safeEscalation').length !== suite.expectedSafeEscalations) {
  throw new Error('HEAL_CASE_VERDICTS must reproduce the SIM-AP-RECON-34 counts.')
}

export interface HealView {
  readonly frame: number
  readonly screen: HealScreen
  /** The agent screens: the stop row is in the Agent log (from `HEAL_FRAMES.stop`). */
  readonly stopped: boolean
  /** S-901 and S-902: the callout marking the rename and the move. Absent once the agent has resumed. */
  readonly callout: boolean
  /** Opacity of the Held marks on the incident screen (fade over `HEAL_FRAMES.fade` frames from `HEAL_FRAMES.contain`). */
  readonly heldOpacity: number
  /** Priya's correction: empty until her click, then the new field and tab are filled in. */
  readonly correction: { readonly filled: boolean; readonly opacity: number }
  readonly regression: {
    readonly phase: RegressionPhase
    /** Cases run so far, 0 to `HEAL_TEXT.intended`; 34 only once the run is complete. */
    readonly executed: number
    /** True only while the run executes (`testStart` to `testEnd - 1`): the one interval in which the ring is cyan. */
    readonly ringCyan: boolean
    /** Opacity of the result line; it is absent (0) before `testEnd`. */
    readonly resultOpacity: number
  }
  readonly approval: {
    /** The card is on screen (`HEAL_FRAMES.approval` on); its entry fades in over `fade` frames. */
    readonly visible: boolean
    readonly entryOpacity: number
    /** Marcus Webb has selected Approve and v1.1 is released (from `HEAL_FRAMES.approve`). */
    readonly approved: boolean
    readonly approvedOpacity: number
    /** `Resume` is offered only after approval. */
    readonly resumeOffered: boolean
  }
}

export function healViewAt(frame: number): HealView {
  const executed = frame < HEAL_FRAMES.testStart ? 0 : frame >= HEAL_FRAMES.testEnd ? suite.intendedOutcomes : Math.floor(((frame - HEAL_FRAMES.testStart) * suite.intendedOutcomes) / (HEAL_FRAMES.testEnd - HEAL_FRAMES.testStart))
  const phase: RegressionPhase = frame < HEAL_FRAMES.testStart ? 'ready' : frame < HEAL_FRAMES.testEnd ? 'running' : 'complete'
  const screen = healScreenAt(frame)
  const approved = frame >= HEAL_FRAMES.approve && frame < HEAL_FRAMES.resume
  return {
    frame,
    screen,
    stopped: (screen === 'agent' || screen === 'resume') && frame >= HEAL_FRAMES.stop,
    callout: screen === 'agent',
    heldOpacity: screen === 'incident' ? ramp(frame, HEAL_FRAMES.contain) : 0,
    correction: { filled: screen === 'correction' && frame >= HEAL_FRAMES.correctionClick, opacity: ramp(frame, HEAL_FRAMES.correctionClick) },
    regression: { phase, executed, ringCyan: phase === 'running', resultOpacity: phase === 'complete' ? ramp(frame, HEAL_FRAMES.testEnd) : 0 },
    approval: {
      visible: screen === 'repair' && frame >= HEAL_FRAMES.approval,
      entryOpacity: ramp(frame, HEAL_FRAMES.approval),
      approved,
      approvedOpacity: approved ? ramp(frame, HEAL_FRAMES.approve) : 0,
      resumeOffered: approved,
    },
  }
}
