import { Check } from 'lucide-react'
import { OrbitNode } from '@/components/domain/orbit'
import { anchored, at, within } from './geometry'
import {
  HEAL_APPROVAL,
  HEAL_APPROVE_BUTTON,
  HEAL_REGRESSION,
  HEAL_REGRESSION_RING,
  HEAL_REPAIR_DIFF,
  HEAL_REPAIR_HEADER,
  HEAL_RESUME_BUTTON,
} from './film2-heal-layout'
import { HEAL_FRAMES, HEAL_TEXT, healAnchorVisible, type HealView } from './film2-heal-model'

const CARD = 'rounded-lg bg-surface shadow-[inset_0_0_0_1px_var(--border)]'

export function Film2HealRepair({ frame, view }: { frame: number; view: HealView }) {
  const repairVisible = healAnchorVisible('repair-diff', frame)
  const regressionVisible = healAnchorVisible('regression-results', frame)
  const approvalVisible = healAnchorVisible('marcus-approval', frame)
  const ring = within(HEAL_REGRESSION, HEAL_REGRESSION_RING)
  const initials = HEAL_TEXT.marcus.name.split(' ').map((part) => part[0]).join('')
  const phaseLabel = { ready: 'Ready', running: 'Running', complete: 'Completed' }[view.regression.phase]

  return (
    <div data-heal="repair">
      {view.screen === 'repair' && (
        <div style={at(HEAL_REPAIR_HEADER)}>
          <div className="flex items-baseline gap-4">
            <h1 className="type-title font-semibold">{HEAL_TEXT.repairId}</h1>
            <span className="type-body text-muted-foreground">{HEAL_TEXT.version}</span>
          </div>
          <div data-stop-message className="type-body mt-2 text-muted-foreground">Trigger: {HEAL_TEXT.stopMessage}</div>
        </div>
      )}
      <div {...anchored('repair-diff', HEAL_REPAIR_DIFF, repairVisible)} className={CARD}>
        {repairVisible && (
          <div className="p-6">
            <h2 className="type-section font-semibold">Proposed change</h2>
            <div className="mt-6 space-y-2 font-mono type-body">
              <div className="rounded-md bg-surface-2 px-4 py-3">− {HEAL_TEXT.before}</div>
              <div className="rounded-md bg-surface-2 px-4 py-3">+ {HEAL_TEXT.after}</div>
            </div>
            <p className="type-body mt-6 text-muted-foreground">Input: correction by {HEAL_TEXT.priya.name}</p>
          </div>
        )}
      </div>
      <div {...anchored('regression-results', HEAL_REGRESSION, regressionVisible)} className={CARD} data-regression={regressionVisible ? view.regression.phase : undefined} data-executed={regressionVisible ? view.regression.executed : undefined}>
        {regressionVisible && (
          <>
            <div className="p-6">
              <h2 className="type-section font-semibold">{HEAL_TEXT.suiteId}</h2>
              <p className="type-body mt-1 text-muted-foreground">{HEAL_TEXT.intended} intended outcomes</p>
              <div className="type-body mt-9 flex justify-between">
                <span>Regression progress</span>
                <span className="font-mono">{view.regression.executed} of {HEAL_TEXT.intended} cases run</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-2">
                <div className="h-full rounded-full bg-foreground" style={{ width: `${view.regression.executed / HEAL_TEXT.intended * 100}%` }} />
              </div>
              {view.regression.phase === 'complete' && (
                <p data-result className="type-body mt-8 font-medium" style={{ opacity: view.regression.resultOpacity }}>{HEAL_TEXT.resultLine}</p>
              )}
            </div>
            <span className="type-body text-muted-foreground" style={{ position: 'absolute', right: HEAL_REGRESSION.width - ring.x + 10, top: ring.y, height: ring.height, lineHeight: `${ring.height}px` }}>{phaseLabel}</span>
            <div data-regression-ring={view.regression.ringCyan ? 'cyan' : 'dark'} style={at(ring)}>
              <OrbitNode frame={Math.min(frame, HEAL_FRAMES.testEnd)} running={view.regression.ringCyan} size={ring.width} decorative className={view.regression.ringCyan ? 'text-arc-mark' : 'text-foreground'} />
            </div>
          </>
        )}
      </div>
      <div {...anchored('marcus-approval', HEAL_APPROVAL, approvalVisible)} className={CARD} data-approval={approvalVisible ? (view.approval.approved ? 'approved' : 'pending') : undefined}>
        {approvalVisible && (
          <div style={{ opacity: view.approval.entryOpacity }}>
            <div className="absolute left-6 top-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-2 type-body font-semibold">{initials}</div>
              <div>
                <div className="type-body font-semibold">{HEAL_TEXT.marcus.name} <span className="font-normal text-muted-foreground">· {HEAL_TEXT.marcus.title}</span></div>
                {view.approval.approved ? (
                  <div className="type-body text-muted-foreground" style={{ opacity: view.approval.approvedOpacity }}>Approved by {HEAL_TEXT.marcus.name} · {HEAL_TEXT.toVersion} released</div>
                ) : (
                  <div className="type-body text-muted-foreground">Release {HEAL_TEXT.fromVersion.replace(/ v[\d.]+$/, '')} {HEAL_TEXT.toVersion}</div>
                )}
              </div>
            </div>
            {view.approval.resumeOffered && (
              <button type="button" data-control="resume" className="rounded-md bg-surface-2 type-body font-semibold text-foreground" style={at(within(HEAL_APPROVAL, HEAL_RESUME_BUTTON))}>{HEAL_TEXT.resume}</button>
            )}
            <button type="button" data-control="approve" disabled={view.approval.approved} className={view.approval.approved ? 'rounded-md bg-surface-2 type-body font-semibold text-foreground' : 'rounded-md bg-foreground type-body font-semibold text-background'} style={at(within(HEAL_APPROVAL, HEAL_APPROVE_BUTTON))}>
              {view.approval.approved ? <span className="inline-flex items-center gap-2" style={{ opacity: view.approval.approvedOpacity }}><Check size={16} aria-hidden="true" />Approved</span> : HEAL_TEXT.approve}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
