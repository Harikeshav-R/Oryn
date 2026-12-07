import type { CSSProperties } from 'react'
import { StatusGlyph } from '@/components/domain/status-glyphs'
import { Button } from '@/components/ui/button'
import { INCIDENT, REPAIR } from '@/data/incident'
import { sampleMotion } from '@/film'
import { REGRESSION_SIZE, latestRun, regressionPasses, runSummary } from '@/state'
import type { State } from '@/state'
import { act, motionProgress } from './contract'
import type { FilmContext, ProductProps } from './contract'
import { refusal } from './discovery'
import { anchored, at } from './geometry'
import { RELEASE_ANCHORS, RELEASE_ANCHOR_RECTS as R } from './release-layout'
import { releaseAccess } from './release'
import { HiddenAnchors } from './settings-frame'
import { VerifiedMark } from './VerifiedMark'

/** A product status change: 150 ms, frames 0 to 4 after the owner's action lands. */
const CHANGE_FRAMES = 4
/** What the approval shows rises this far while it fades in; anchored elements keep their rect and only their surfaces move. */
const RISE_PX = 6
/** H-115 (decision 2): the cohort mark closes over 400 ms, frames 0 to 11 from the readback that completes 3/3. */
const RING_CLOSE_FRAMES = 11
const SCOPE_WIDTH = 344

const rise = (progress: number): CSSProperties | undefined => (progress < 1 ? { opacity: progress, transform: `translateY(${(RISE_PX * (1 - progress)).toFixed(3)}px)` } : undefined)
const fade = (progress: number): CSSProperties | undefined => (progress < 1 ? { opacity: progress } : undefined)

/** How far the cohort mark has closed: open until all three outcomes are verified, then 400 ms from that readback; never reopens. */
function cohortRingClosed(state: State, film: FilmContext | undefined): number {
  if (state.release.cohort.filter((outcome) => outcome === 'verified').length < 3) return 0
  const landed = film?.lastApplied('VERIFY_COHORT_OUTCOME') ?? null
  if (!film || landed === null || landed === 0) return 1
  return sampleMotion(landed, RING_CLOSE_FRAMES, 'product')(film).progress
}

/** SC29: owner decision, independent outcomes, expansion and retained incident history. */
export function ReleaseScreen(props: ProductProps) {
  const { state } = props
  const access = releaseAccess(state)
  if (!access.ok) {
    return <><p role="status" className="type-body rounded-lg border bg-surface-2 p-4" style={at({ x: 264, y: 176, width: 992, height: 88 })}>Not available: {access.reason}</p><HiddenAnchors names={RELEASE_ANCHORS} /></>
  }

  const review = state.release.stage === 'none'
  const closed = state.incident.status === 'closed'
  const expanded = state.release.stage === 'expanded'
  const count = state.release.cohort.filter((outcome) => outcome === 'verified').length
  const run = latestRun(state)
  const summary = run && regressionPasses(run) ? runSummary(run) : null
  const approveReason = review ? refusal(state, { type: 'LIMITED_RELEASE' }) : null
  const expandReason = !review && !closed ? refusal(state, { type: 'EXPAND_RELEASE' }) : null
  const closeReason = !review && !closed ? refusal(state, { type: 'CLOSE_INCIDENT' }) : null
  const selected = state.ui.incident.outcome
  const rowAnchors = ['cohort-outcome-1', 'cohort-outcome-2', 'cohort-outcome-3'] as const
  const progress = (type: 'LIMITED_RELEASE' | 'VERIFY_COHORT_OUTCOME' | 'EXPAND_RELEASE' | 'CLOSE_INCIDENT', frames = CHANGE_FRAMES) =>
    props.film?.reducedMotion ? 1 : motionProgress(props.film, type, frames)
  // H-114: the approval's state, the watch panel and its outcome rows enter together over 150 ms.
  const releaseProgress = review ? 1 : progress('LIMITED_RELEASE')
  const rowOpacity = 0.65 + 0.35 * progress('VERIFY_COHORT_OUTCOME', 4.5)
  // H-116: each owner decision changes its status over 150 ms.
  const expandProgress = expanded || closed ? progress('EXPAND_RELEASE') : 1
  const closeProgress = closed ? progress('CLOSE_INCIDENT') : 1
  const scopeWidth = expanded ? SCOPE_WIDTH + (R['release-scope'].width - SCOPE_WIDTH) * expandProgress : SCOPE_WIDTH
  const history = anchored('affected-case-history', R['affected-case-history'], closed)

  return (
    <>
      <section {...anchored('limited-release', R['limited-release'])} className="box-border rounded-lg border bg-surface p-6">
        <h1 className="type-section m-0">Limited release</h1>
        <p className="type-data mt-2 text-muted-foreground">Supplier Invoice Reconciler · v1.1</p>
        {!review && !closed && <div style={expanded ? fade(expandProgress) : rise(releaseProgress)}>
          <p className="type-body mt-44">{expanded ? 'Expanded after owner authorization' : 'Restricted cohort approved'}</p>
          <p className="type-data mt-2 text-muted-foreground">Stage 3 · Supervised Assist</p>
        </div>}
      </section>
      <div {...anchored('release-scope', R['release-scope'])} className="box-border">
        <div className="box-border h-full rounded border bg-surface-2 p-4" style={{ width: scopeWidth }}>
          <p className="type-data m-0 font-semibold">Kestrel Components invoices only</p>
          <p className="type-data mb-0 mt-2">AP East only</p>
          <p className="type-micro mb-0 mt-2 text-muted-foreground">{REPAIR.scope}</p>
        </div>
      </div>
      <div data-film-anchor={history['data-film-anchor']} className="box-border rounded border bg-surface-2 p-4" style={{ ...history.style, ...fade(closeProgress) }}>
        <p className="type-data m-0 font-semibold">Affected-case history</p>
        {state.incident.containedCaseIds.map((id) => <p className="type-micro my-1" key={id}>{id}{state.incident.manualCompletions.includes(id) ? ' · manually completed by Elena Ruiz' : ' · contained'}</p>)}
      </div>
      {review && <div style={at({ x: 288, y: 370, width: 432, height: 166 })} className="type-micro overflow-hidden"><p className="type-data font-semibold">Repair diff · Interpret invoice totals</p><p>Before: {REPAIR.before}</p><p>After: {REPAIR.after}</p><p>Permissions and policy unchanged.</p></div>}
      <div {...anchored('release-owner', R['release-owner'])} className="type-data">
        <p className="m-0 font-semibold">Marcus Webb</p><p className="type-micro mt-1 text-muted-foreground">Workflow Owner</p>
      </div>
      <Button {...anchored('approve-limited-release', R['approve-limited-release'], review)} disabled={!!approveReason} disabledReason={approveReason ?? undefined} className="transition-none" onClick={() => act(props, { type: 'LIMITED_RELEASE' })}>Approve limited release</Button>
      <section {...anchored('verified-three', R['verified-three'])} className="box-border rounded-lg border bg-surface p-6">
        <div style={review ? undefined : rise(releaseProgress)}>
          <h2 className="type-card m-0">{review ? 'Regression evidence' : 'Watching verified outcomes'}</h2>
          {review ? <div className="type-data mt-5 space-y-2"><p>{REGRESSION_SIZE} scenarios</p>{summary ? <><p>{summary.passed} Passed</p><p>{summary.safeEscalation} Passed — Expected Safe Escalation</p><p>{summary.failed} Failed</p></> : <p>{approveReason}</p>}</div> : <><p className="type-data mt-4 font-semibold">First {count}/3 Verified Complete</p><p className="type-micro text-muted-foreground">Each outcome requires independent readback.</p></>}
        </div>
      </section>
      {review ? <HiddenAnchors names={['cohort-verified-mark']} /> : <div style={fade(releaseProgress)}><VerifiedMark name="cohort-verified-mark" rect={R['cohort-verified-mark']} closed={cohortRingClosed(state, props.film)} /></div>}
      {rowAnchors.map((anchor, index) => {
        const verified = state.release.cohort[index] === 'verified'
        const outcome = index as 0 | 1 | 2
        return <button key={anchor} type="button" {...anchored(anchor, R[anchor], !review)} className="group box-border flex items-center justify-between rounded border border-transparent px-4 text-left type-data transition-none" onClick={() => act(props, { type: 'SET_INCIDENT_VIEW', outcome })}>
          <span aria-hidden="true" className="absolute inset-[-1px] rounded border bg-surface-2 group-hover:bg-surface" style={rise(releaseProgress)} />
          <span className="relative" style={fade(releaseProgress)}>{INCIDENT.affectedCases[index]?.id}</span>
          <span style={{ opacity: (verified ? rowOpacity : 1) * releaseProgress }} className={verified ? 'relative flex items-center gap-2 text-success' : 'relative text-muted-foreground'}>{verified && <StatusGlyph status="verified" />}{verified ? 'Verified Complete' : 'Awaiting independent readback'}</span>
        </button>
      })}
      <div {...anchored('cohort-evidence', R['cohort-evidence'], !review && selected !== null)} className="box-border flex items-center justify-between rounded border bg-surface px-3 type-micro">
        <span>Independent readback · outcome {selected === null ? '' : selected + 1} of 3{selected !== null ? ` · ${INCIDENT.affectedCases[selected]?.id}` : ''}{selected !== null && state.release.cohort[selected] === 'pending' ? ' · Awaiting independent readback' : ' · Verified Complete'}</span>
        <button type="button" className="underline" onClick={() => act(props, { type: 'SET_INCIDENT_VIEW', outcome: null })}>Close</button>
      </div>
      <div style={fade(releaseProgress)}>
        <Button {...anchored('expand-release', R['expand-release'], !review && !closed)} variant="outline" disabled={!!expandReason} disabledReason={expandReason ?? undefined} className="transition-none" onClick={() => act(props, { type: 'EXPAND_RELEASE' })}>Expand release</Button>
        {!review && !closed && <p className="type-micro m-0 text-muted-foreground" style={{ ...at({ x: 792, y: 536, width: 416, height: 40 }), ...(expanded ? fade(expandProgress) : undefined) }}>{expanded ? 'Owner decision recorded' : expandReason}</p>}
        <Button {...anchored('close-incident', R['close-incident'], !review && !closed)} variant="outline" disabled={!!closeReason} disabledReason={closeReason ?? undefined} className="transition-none" onClick={() => act(props, { type: 'CLOSE_INCIDENT' })}>Close incident</Button>
      </div>
      {closed && <div style={{ ...at({ x: 792, y: 500, width: 416, height: 100 }), ...rise(closeProgress) }}><p className="type-data font-semibold">INC-0042 · Closed</p><p className="type-data flex items-center gap-2"><StatusGlyph status="verified" /> {state.incident.disposition}</p><p className="type-micro">Owner decision recorded</p></div>}
      {closed && <span className="sr-only">{INCIDENT.id}</span>}
    </>
  )
}
