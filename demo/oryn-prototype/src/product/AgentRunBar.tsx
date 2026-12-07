import { Bot, Check } from 'lucide-react'
import { filmAnchor, type ProductProps } from './contract'


export function AgentRunBar({ state }: ProductProps) {
  const { active, running, step } = state.ui.app.agentRun
  const names = ['Read', 'Fill', 'Match', 'Submit']
  return (
    <div {...filmAnchor('agent-bar')} data-running={running} style={{ position: 'absolute', left: 0, top: 76, width: 1280, height: 48, display: active ? 'block' : 'none', zIndex: 20 }} className="border-b bg-surface text-foreground">
      <span className="type-data absolute left-4 top-4">Supplier Invoice Reconciler v1.0 · Stage 3 Supervised Assist</span>
      {names.map((name, index) => (
        <span key={name} {...filmAnchor(`agent-chip-${index + 1}`)} className="type-data absolute flex items-center justify-center gap-1 rounded border bg-background" style={{ left: 666 + index * 112, top: 8, width: 104, height: 32 }}>
          {index + 1} {name} {step > index && <Check size={12} aria-label="Complete" />}
        </span>
      ))}
      <span className="type-data absolute right-4 top-4 flex items-center gap-2"><span className={running ? 'bg-arc size-2 rounded-full' : 'bg-foreground size-2 rounded-full'} />{running ? 'Running' : 'Stopped'}</span>
    </div>
  )
}

/**
 * F2-SC-01 Film 2 variant: the same run bar as the top row of the detail window. The steps follow the
 * Film 2 order (the agent matches before it fills) and the dot is arc cyan only while the agent
 * executes; once the run ends the dot is ink and the state reads Idle. Additive: `AgentRunBar` is unchanged.
 */
const FILM2_RUN_STEPS = ['Read', 'Match', 'Fill', 'Submit'] as const

export function Film2AgentRunBar({ run }: { run: ProductProps['state']['ui']['app']['agentRun'] }) {
  return (
    <div data-film2-run-bar="" data-running={run.running} style={{ position: 'absolute', left: 0, top: 0, width: 1280, height: 56, zIndex: 20 }} className="border-b bg-surface text-foreground">
      <span className="type-data absolute flex items-center gap-2" style={{ left: 16, top: 18 }}>
        <Bot size={16} aria-hidden="true" />
        Supplier Invoice Reconciler v1.0 · Stage 3 Supervised Assist
      </span>
      {FILM2_RUN_STEPS.map((name, index) => (
        <span key={name} className="type-data absolute flex items-center justify-center gap-1 rounded border bg-background" style={{ left: 588 + index * 112, top: 12, width: 104, height: 32 }}>
          {index + 1} {name} {run.step > index && <Check size={12} aria-label="Complete" />}
        </span>
      ))}
      <span className="type-data absolute flex items-center gap-2" style={{ right: 16, top: 18 }}>
        <span className={run.running ? 'bg-arc size-2 rounded-full' : 'bg-foreground size-2 rounded-full'} />
        {run.running ? 'Running' : 'Idle'}
      </span>
    </div>
  )
}
