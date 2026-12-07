import { OrbitNode } from '@/components/domain/orbit'
import {
  LEARN_HEADER, RELEASE_APPROVE_BUTTON, RELEASE_CARD, RELEASE_CHIPS, RELEASE_POSTING_LINE,
  RELEASE_STOP_RULE, SIM_PROGRESS, SIM_RESULT_LINE, SIM_RESULTS, SIM_RING, SIM_TILES,
} from './film2-learn-layout'
import { LEARN_FRAMES, LEARN_SCENARIOS, LEARN_TEXT, learnAnchorVisible, type LearnView } from './film2-learn-model'
import { anchored, at, within } from './geometry'

const CARD = 'rounded-lg bg-surface shadow-[inset_0_0_0_1px_var(--border)]'

/** The simulator and human release review, sampled entirely from the clip-local frame. */
export function Film2LearnRun({ frame, view }: { frame: number; view: LearnView }) {
  const simulationVisible = learnAnchorVisible('simulation-results', frame)
  const releaseVisible = learnAnchorVisible('agent-approval', frame)
  const phase = view.sim.ringCyan ? 'Running' : view.sim.phase === 'complete' ? 'Completed' : 'Ready'
  const ring = within(SIM_RESULTS, SIM_RING)

  return (
    <>
      {(view.screen === 'simulator' || view.screen === 'release') && (
        <div style={at(LEARN_HEADER)} className="flex items-center">
          <h1 className="type-title font-semibold">{view.screen === 'simulator' ? 'Simulator' : 'Release'}</h1>
        </div>
      )}
      <div {...anchored('simulation-results', SIM_RESULTS, simulationVisible)} className={CARD}>
        {simulationVisible && (
          <>
            <div className="absolute left-6 top-1 flex items-baseline gap-4">
              <h2 className="type-section font-semibold">{LEARN_TEXT.suiteId}</h2>
              <span className="type-data text-muted-foreground">{LEARN_TEXT.suiteSize} past-invoice scenarios</span>
            </div>
            <span className="absolute type-body text-muted-foreground" style={{ right: SIM_RESULTS.width - ring.x + 10, top: ring.y, lineHeight: `${ring.height}px` }}>{phase}</span>
            <div data-simulation-ring={view.sim.ringCyan ? 'cyan' : 'dark'} style={at(ring)}>
              <OrbitNode frame={Math.min(frame, LEARN_FRAMES.simEnd)} running={view.sim.ringCyan} size={ring.width} decorative className={view.sim.ringCyan ? 'text-arc-mark' : 'text-foreground'} />
            </div>
            <div style={at(within(SIM_RESULTS, SIM_PROGRESS))}>
              <div className="type-data text-muted-foreground">{view.sim.executed} of {LEARN_TEXT.suiteSize} scenarios run</div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-2">
                <div className="h-full rounded-full bg-foreground" style={{ width: `${view.sim.executed / LEARN_TEXT.suiteSize * 100}%` }} />
              </div>
            </div>
            {LEARN_SCENARIOS.map((scenario, index) => {
              const done = index < view.sim.executed
              const label = scenario.id
              return (
                <div key={scenario.id} aria-label={`${label} ${done ? 'run' : 'not run'}`} className={`rounded-md shadow-[inset_0_0_0_1px_var(--border)] flex flex-col items-center justify-center gap-1 type-micro ${done ? 'bg-surface-2 text-foreground' : 'text-muted-foreground'}`} style={at(within(SIM_RESULTS, SIM_TILES[index]!))}>
                  <span>{label}</span>
                  {done && <span aria-hidden="true">{scenario.verdict === 'passed' ? '✓' : '↗'}</span>}
                </div>
              )
            })}
            {view.sim.resultOpacity > 0 && <div className="type-body flex items-center font-medium" style={{ ...at(within(SIM_RESULTS, SIM_RESULT_LINE)), opacity: view.sim.resultOpacity }}>{LEARN_TEXT.resultLine}</div>}
          </>
        )}
      </div>
      <div {...anchored('agent-approval', RELEASE_CARD, releaseVisible)} className={CARD}>
        {releaseVisible && (
          <>
            <div className="absolute left-6 top-5">
              <h2 className="type-section font-semibold">{LEARN_TEXT.agent}</h2>
              <p className="type-body mt-2 text-muted-foreground">{LEARN_TEXT.stage}</p>
            </div>
            {LEARN_TEXT.scope.map((app, index) => (
              <div key={app} className="type-data flex items-center justify-center rounded-md bg-surface-2 font-medium" style={at(within(RELEASE_CARD, RELEASE_CHIPS[index]!))}>{app}</div>
            ))}
            <div className="type-body flex items-center gap-3" style={at(within(RELEASE_CARD, RELEASE_STOP_RULE))}>
              <span className="font-semibold">{LEARN_TEXT.stopRuleLabel}</span><span>{LEARN_TEXT.stopRule}</span>
            </div>
            <p className="type-body flex items-center text-muted-foreground" style={at(within(RELEASE_CARD, RELEASE_POSTING_LINE))}>{LEARN_TEXT.postingLine}</p>
            <div className="absolute left-6 bottom-11 type-body">
              <div className="font-semibold">{LEARN_TEXT.reviewer.name} <span className="font-normal text-muted-foreground">· {LEARN_TEXT.reviewer.title}</span></div>
              {view.release.approved && <div className="text-muted-foreground" style={{ opacity: view.release.approvedOpacity }}>{LEARN_TEXT.approvedBy}</div>}
            </div>
            <button type="button" disabled={view.release.approved} className={view.release.approved ? 'rounded-md bg-surface-2 type-body font-semibold text-foreground' : 'rounded-md bg-foreground type-body font-semibold text-background'} style={at(within(RELEASE_CARD, RELEASE_APPROVE_BUTTON))}>
              {view.release.approved ? <span style={{ opacity: view.release.approvedOpacity }}>Approved</span> : LEARN_TEXT.approve}
            </button>
          </>
        )}
      </div>
    </>
  )
}
