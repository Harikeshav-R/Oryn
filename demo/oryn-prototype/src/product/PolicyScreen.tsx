import { StatusGlyph } from '@/components/domain/status-glyphs'
import { Button } from '@/components/ui/button'
import { POLICY_IMPACT } from '@/data/policy-impact'
import { policyImpact } from '@/state'
import type { ScreenId } from '@/state'
import { act, motionProgress, progressSince } from './contract'
import type { ProductProps } from './contract'
import { playbookAccess, refusal } from './discovery'
import { factoryAccess } from './factory'
import { simulatorAccess } from './simulator'
import { anchored, at } from './geometry'
import { policyAccess } from './policy'
import { POLICY_ANCHORS, POLICY_ANCHOR_RECTS as R } from './policy-layout'
import { HiddenAnchors } from './settings-frame'

/** H-120: the change card enters over 400 ms (12 frames) from the entry into ST19. */
const CARD_FRAMES = 12
const CARD_RISE = 14
/** H-121: one second after the change card, the impact statuses resolve over 150 ms; the boundary tests card enters over 150 ms. */
const STATUS_DELAY_FRAMES = 30
const CHANGE_FRAMES = 4

export function PolicyScreen(props: ProductProps) {
  const { state } = props
  const access = policyAccess(state)
  if (!access.ok) return <><p role="status" className="type-body rounded-lg border bg-surface-2 p-4" style={at({ x: 264, y: 176, width: 992, height: 88 })}>Not available: {access.reason}</p><HiddenAnchors names={POLICY_ANCHORS} /></>
  const impact = policyImpact(state)
  const film = props.film
  const entered = film?.lastApplied('NEXT') ?? null
  const card = progressSince(film, entered, CARD_FRAMES)
  const status = progressSince(film, entered === null || entered === 0 ? null : entered + STATUS_DELAY_FRAMES, CHANGE_FRAMES)
  const tests = state.ui.breadth.policy.tests ? motionProgress(film, 'SET_POLICY_VIEW', CHANGE_FRAMES) : 1
  const cardMotion = card < 1 ? { opacity: card, transform: `translateY(${(CARD_RISE * (1 - card)).toFixed(3)}px)` } : undefined
  const rows = [
    { anchor: 'impact-playbook', label: `${impact?.playbooks ?? 0} playbook`, screen: 'SC15' },
    { anchor: 'impact-agent', label: `${impact?.agents ?? 0} agent`, screen: 'SC17' },
    { anchor: 'impact-tests', label: `${impact?.tests ?? 0} tests`, screen: 'SC20' },
  ] as const satisfies readonly { anchor: 'impact-playbook' | 'impact-agent' | 'impact-tests'; label: string; screen: ScreenId }[]
  return <>
    <h1 className="type-title m-0" style={at({ x: 264, y: 112, width: 700, height: 40 })}>Policy change</h1>
    <section {...anchored('policy-diff', R['policy-diff'])}>
      <div className="absolute inset-0 box-border rounded-lg border bg-surface p-6" style={cardMotion}>
        <h2 className="type-section m-0">{POLICY_IMPACT.title}</h2>
        <div className="mt-3 flex items-center gap-8 type-data"><span>{POLICY_IMPACT.ruleId}</span><span><span className="text-muted-foreground">Before </span><span className="text-base">{POLICY_IMPACT.previousThreshold}</span></span><span aria-hidden="true">→</span><span><span className="text-muted-foreground">After </span><span className="text-base">{POLICY_IMPACT.newThreshold}</span></span><span className="sr-only">{POLICY_IMPACT.previousThreshold} → {POLICY_IMPACT.newThreshold}</span></div>
      </div>
    </section>
    <p {...anchored('policy-effective', R['policy-effective'])} className="type-data m-0"><span className="block" style={cardMotion}>effective {POLICY_IMPACT.effective}</span></p>
    <section {...anchored('policy-impact', R['policy-impact'])} className="box-border rounded-lg border bg-surface p-4"><h2 className="type-card m-0">{impact ? 'Affected dependencies' : 'Authorized change recorded'}</h2></section>
    {rows.map((row, index) => {
      const targetAccess = row.screen === 'SC15' ? playbookAccess(state) : row.screen === 'SC17' ? factoryAccess(state) : simulatorAccess(state)
      const reason = !targetAccess.ok ? targetAccess.reason : refusal(state, { type: 'OPEN_SCREEN', screen: row.screen })
      // The status is one unit: glyph and label resolve together and are absent together.
      const statusStyle = status < 1 ? { opacity: status } : undefined
      return <Button key={row.anchor} {...anchored(row.anchor, R[row.anchor], impact !== null)} variant="outline" className="justify-between transition-none" disabled={!!reason} disabledReason={reason ?? undefined} onClick={() => act(props, { type: 'OPEN_SCREEN', screen: row.screen })}><span className="flex items-center gap-2">{status > 0 ? <span style={statusStyle}><StatusGlyph status="revalidation" /></span> : <span className="inline-block size-3" aria-hidden="true" />} {row.label} · {POLICY_IMPACT.dependencies[index]?.id}</span>{status > 0 ? <span style={statusStyle}>{POLICY_IMPACT.status}</span> : null}</Button>
    })}
    {!playbookAccess(state).ok && !state.ui.breadth.policy.tests && <p className="type-micro text-muted-foreground" style={at({ x: 840, y: 320, width: 392, height: 72 })}>Affected asset details are available to the Workflow Owner.</p>}
    <section {...anchored('boundary-tests', R['boundary-tests'], state.ui.breadth.policy.tests)}>
      <div className="absolute inset-0 box-border rounded-lg border bg-surface p-4" style={tests < 1 ? { opacity: tests, transform: `translateY(${(8 * (1 - tests)).toFixed(3)}px)` } : undefined}><h2 className="type-card m-0">Proposed boundary tests</h2>{POLICY_IMPACT.boundaryTests.map((item) => <p className="type-data" key={item.position}>{item.position} {item.threshold} · {item.status}</p>)}</div>
    </section>
    <p className="type-data" style={at({ x: 280, y: 540, width: 660, height: 70 })}>Release blocked until {POLICY_IMPACT.releaseRequires.join(' and ')}.<br />Prior policy continues only with an explicit bounded grant.</p>
    <Button {...anchored('review-boundary-tests', R['review-boundary-tests'])} variant="outline" className="transition-none" onClick={() => act(props, { type: 'SET_POLICY_VIEW', tests: true })}>Review boundary tests</Button>
  </>
}
