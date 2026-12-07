import { AGENT_SECTIONS, AUTONOMY_STAGES, SCOPE, SELECTED_STAGE, tierLabel } from '@/data/agent-draft'
import { DEMONSTRATIONS } from '@/data/demonstrations'
import { FILM2_OBSERVED_STEPS, FILM2_REPAIR, FILM2_STOP_RULE } from '@/data/film2'
import { PEOPLE, supplierName } from '@/data/people'
import { CANDIDATE, PLAYBOOK, PLAYBOOK_STEPS } from '@/data/playbook'
import { SCENARIOS, SUITE_ID, SUITE_SIZE, sampleRun, suiteTotals, verdictOf, type RunEvent, type RunPhase, type Verdict } from '@/data/simulation'
import { STATUS_META } from '@/data/status'

/**
 * F2-SC-06 what the Film 2 N5 view draws (68 to 96 s): a pure function of the clip-local frame and the Learn fixtures. The sequence
 * never runs early: three Demonstrations -> one Workflow Candidate -> Marcus's playbook approval (`Approved for Guidance`, a
 * neutral label) -> the agent draft (three apps and the stop rule) -> the approved SIM-AP-RECON run (28 scenarios) -> Marcus approves
 * the agent at Supervised Assist, separately from the playbook, with the scope and stop rule still visible and posting still needing
 * its own separate Tier 3 authorization (authority is a person's recorded approval, never AI output). The progress rail is the stage's.
 */

/** Clip-local frames (30 fps); the clip starts at 68.0 s. Entries: S-501 f0, S-502 f150, S-503 f240, S-504 f360, S-505 f480, S-506 f660. */
export const LEARN_FRAMES = {
  /** The three demonstration cards stagger in (69.0, 70.0, 71.0 s, `pop`). */
  cards: [30, 60, 90] as const,
  /** S-502: the cards slide together (f150 to f180) and merge into the Workflow Candidate (whole by f195). */
  merge: 150,
  slide: 30,
  mergeDone: 195,
  /** S-503: Playbook view; Marcus's click on Approve lands at f300 (78.0 s) and the chip appears ON that frame. */
  playbook: 240,
  playbookApprove: 300,
  /** S-504: the agent draft; the scope chips pop at 81.0, 82.0 and 83.0 s. */
  draft: 360,
  chips: [390, 420, 450] as const,
  /** S-505: SIM-AP-RECON starts at 84.0 s (`typing`), the ring is cyan f480 to f569, the result line lands at 87.0 s (`ping`). */
  simulator: 480,
  simEnd: 570,
  /** S-506: Release view; Marcus's click lands at f720 (92.0 s); the riser is at f780 (94.0 s). */
  release: 660,
  releaseApprove: 720,
  /** Frames a state change takes to fade in; a card or chip pops over 5. */
  fade: 8,
  pop: 5,
} as const

export type LearnScreen = 'learn' | 'playbook' | 'draft' | 'simulator' | 'release'

export function learnScreenAt(frame: number): LearnScreen {
  if (frame >= LEARN_FRAMES.release) return 'release'
  if (frame >= LEARN_FRAMES.simulator) return 'simulator'
  if (frame >= LEARN_FRAMES.draft) return 'draft'
  if (frame >= LEARN_FRAMES.playbook) return 'playbook'
  return 'learn'
}

export const ramp = (frame: number, at: number, frames: number = LEARN_FRAMES.fade): number => Math.min(1, Math.max(0, Math.round(((frame - at + 1) / frames) * 1000) / 1000))

const personNamed = (id: string) => {
  const person = PEOPLE.find((candidate) => candidate.id === id)
  if (!person) throw new Error(`${id} is not in PEOPLE.`)
  return person
}
const marcus = personNamed('marcus')
if (PLAYBOOK.ownerId !== marcus.id) throw new Error('Marcus Webb must own the playbook.')

/** The approved suite: v0.2 (22 passed, 6 expected safe escalations, 0 failed). v0.1 (21/6/1, SCN-022) and SIM-AP-RECON-34 are never shown in N5. */
const totals = suiteTotals('v0.2')
if (totals.passed + totals.safeEscalation + totals.failed !== SUITE_SIZE || totals.failed !== 0) throw new Error('SIM-AP-RECON v0.2 must be 28 scenarios with 0 failed.')
const [agentName, agentVersion] = (() => {
  const [from] = FILM2_REPAIR.version.split(' \u2192 ')
  const match = /^(.*) (v[\d.]+)$/.exec(from ?? '')
  if (!match) throw new Error('FILM2_REPAIR.version must read "<name> vA \u2192 vB".')
  return [match[1] as string, match[2] as string]
})()
const stage = AUTONOMY_STAGES[SELECTED_STAGE]
if (stage.label !== 'Supervised Assist') throw new Error('The selected autonomy stage must be Supervised Assist.')
if (SCOPE.applications.length !== 3) throw new Error('The agent scope names three applications.')
const demonstrations = DEMONSTRATIONS.map((demo) => {
  const contributor = personNamed(demo.contributorId)
  return { id: demo.id, contributor: contributor.name, invoice: demo.invoice, time: demo.time, supplier: supplierName(demo.supplierId), title: `${demo.id} \u00b7 ${contributor.name} \u00b7 ${demo.invoice}` }
})

/** Exact strings of F2-SC-06 for N5, built from the fixtures; a surface never types one twice. */
export const LEARN_TEXT = {
  demonstrations,
  demonstrationIds: demonstrations.map((demo) => demo.id).join(' · '),
  candidateTitle: 'Workflow Candidate',
  candidateSubtitle: CANDIDATE.title,
  /** The five steps the three demonstrations share (the same labels N3 lists), aligned in the candidate. */
  steps: FILM2_OBSERVED_STEPS,
  playbookTitle: PLAYBOOK.title,
  /** Playbook steps (`PLAYBOOK_STEPS` titles). */
  playbookSteps: PLAYBOOK_STEPS.map((step) => step.title),
  approved: STATUS_META.approved.label,
  approve: 'Approve',
  reviewer: { name: marcus.name, title: marcus.title },
  /** Draft sections: titles only (the Rules detail names a supplier fee rule that no N5 frame may show). */
  sections: AGENT_SECTIONS.map((section) => section.title),
  scope: SCOPE.applications,
  stopRuleLabel: 'Stop rule',
  stopRule: FILM2_STOP_RULE,
  suiteId: SUITE_ID,
  suiteSize: SUITE_SIZE,
  resultLine: `${totals.passed} passed \u00b7 ${totals.safeEscalation} expected safe escalations \u00b7 ${totals.failed} failed`,
  agentName,
  agentVersion,
  agent: `${agentName} ${agentVersion}`,
  stage: stage.label,
  postingLine: `Posting needs its own separate authorization (${tierLabel(3)}).`,
  approvedBy: `Approved by ${marcus.name}`,
} as const

/** The frames on which each anchor is on screen (inclusive ranges); on every other frame it reports hidden (`display: none`). */
export const LEARN_ANCHOR_WINDOWS: Readonly<Record<string, readonly (readonly [number, number])[]>> = {
  'demonstration-cards': [[0, LEARN_FRAMES.merge - 1]],
  'workflow-candidate': [[LEARN_FRAMES.merge, LEARN_FRAMES.playbook - 1]],
  'playbook-approval': [[LEARN_FRAMES.playbook, LEARN_FRAMES.draft - 1]],
  'agent-scope': [[LEARN_FRAMES.draft, LEARN_FRAMES.simulator - 1]],
  'simulation-results': [[LEARN_FRAMES.simulator, LEARN_FRAMES.release - 1]],
  'agent-approval': [[LEARN_FRAMES.release, 839]],
}

export function learnAnchorVisible(name: string, frame: number): boolean {
  const windows = LEARN_ANCHOR_WINDOWS[name]
  if (!windows) throw new Error(`No visibility window for anchor ${name}.`)
  return windows.some(([from, to]) => frame >= from && frame <= to)
}

const RUN: readonly RunEvent[] = [{ frame: LEARN_FRAMES.simulator, type: 'start' }, { frame: LEARN_FRAMES.simEnd, type: 'complete' }]

/** One scenario of the approved run: its id and the verdict of v0.2 (`passed` or `safeEscalation`), in scenario order. */
export const LEARN_SCENARIOS: readonly { readonly id: string; readonly verdict: Verdict }[] = SCENARIOS.map((scenario) => ({ id: scenario.id, verdict: verdictOf(scenario, 'v0.2') }))

export interface LearnView {
  readonly frame: number
  readonly screen: LearnScreen
  /** Opacity of each demonstration card (0 until its frame), D1 D2 D3. Cards stay in place until the merge. */
  readonly demoOpacities: readonly number[]
  /** S-502: 0 before f150, 0 to 1 over f150 to f180 (the cards slide together by `left`), 1 after. */
  readonly slide: number
  /** Opacity of the merged candidate card (0 before the slide ends, 1 from f195). */
  readonly candidateOpacity: number
  readonly playbook: { readonly approved: boolean; readonly approvedOpacity: number }
  /** Opacity of each scope chip (0 until its frame), Gmail NetSuite Google Sheets. */
  readonly chipOpacities: readonly number[]
  readonly sim: {
    readonly phase: RunPhase
    /** Scenarios executed so far, 0 to 28; 28 only once the run is complete. */
    readonly executed: number
    /** True only while the run executes (f480 to f569): the one interval in which the ring is cyan on this clip. */
    readonly ringCyan: boolean
    /** Opacity of the result line; it is absent (0) before f570. */
    readonly resultOpacity: number
  }
  readonly release: { readonly approved: boolean; readonly approvedOpacity: number }
}

export function learnViewAt(frame: number): LearnView {
  const run = sampleRun(RUN, frame)
  return {
    frame,
    screen: learnScreenAt(frame),
    demoOpacities: LEARN_FRAMES.cards.map((at) => (frame >= at ? ramp(frame, at, LEARN_FRAMES.pop) : 0)),
    slide: Math.min(1, Math.max(0, (frame - LEARN_FRAMES.merge) / LEARN_FRAMES.slide)),
    candidateOpacity: frame >= LEARN_FRAMES.merge + LEARN_FRAMES.slide ? ramp(frame, LEARN_FRAMES.merge + LEARN_FRAMES.slide, LEARN_FRAMES.mergeDone - (LEARN_FRAMES.merge + LEARN_FRAMES.slide)) : 0,
    playbook: { approved: frame >= LEARN_FRAMES.playbookApprove && frame < LEARN_FRAMES.draft, approvedOpacity: frame >= LEARN_FRAMES.playbookApprove ? ramp(frame, LEARN_FRAMES.playbookApprove, LEARN_FRAMES.pop) : 0 },
    chipOpacities: LEARN_FRAMES.chips.map((at) => (frame >= at ? ramp(frame, at, LEARN_FRAMES.pop) : 0)),
    sim: {
      phase: run.phase,
      executed: run.executed,
      ringCyan: run.running,
      resultOpacity: run.phase === 'complete' ? ramp(frame, LEARN_FRAMES.simEnd) : 0,
    },
    release: { approved: frame >= LEARN_FRAMES.releaseApprove, approvedOpacity: frame >= LEARN_FRAMES.releaseApprove ? ramp(frame, LEARN_FRAMES.releaseApprove, LEARN_FRAMES.pop) : 0 },
  }
}
