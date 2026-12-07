import { BookOpen } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Button } from '@/components/ui/button'
import { INCIDENT, REPAIR } from '@/data/incident'
import { sampleMotion } from '@/film'
import { act, motionProgress } from './contract'
import type { FilmContext, ProductProps } from './contract'
import { refusal } from './discovery'
import { anchored, at } from './geometry'
import { HiddenAnchors } from './settings-frame'
import { teachAccess } from './teach'
import { TEACH_ANCHORS, TEACH_ANCHOR_RECTS as R } from './teach-layout'

/** H-107: the correction drawer enters over 150 ms (frames 0 to 4 of the screen opening): its surface slides 24 px in from the right. */
const DRAWER_FRAMES = 4
const DRAWER_SLIDE_PX = 24
/** H-108: the question and its answer control reveal left to right over 300 ms (frames 0 to 8), 500 ms after the drawer opens. */
const QUESTION_DELAY_FRAMES = 15
const QUESTION_FRAMES = 8
/** H-109: the evidence chip appears over 150 ms when the rule is linked. */
const CHIP_FRAMES = 4

/** Question reveal progress (0 hidden, 1 shown); shown outside a film and when the drawer opened before the clip. */
function questionProgress(film: FilmContext | undefined): number {
  const opened = film?.lastApplied('OPEN_SCREEN') ?? null
  if (!film || opened === null || opened === 0) return 1
  return sampleMotion(opened + QUESTION_DELAY_FRAMES, QUESTION_FRAMES, 'product')(film).progress
}

export function TeachScreen(props: ProductProps) {
  const { state } = props
  const access = teachAccess(state)
  if (!access.ok) return <><p role="status" style={at({ x: 264, y: 176, width: 700, height: 80 })}>Not available: {access.reason}</p><HiddenAnchors names={TEACH_ANCHORS} /></>
  const saved = state.incident.correctionRecorded
  const yes = saved || state.ui.incident.answer === 'yes'
  const linked = saved || state.ui.incident.ruleLinked
  const saveBlock = saved ? 'The correction is already saved.' : refusal(state, { type: 'TEACH' })
  const linkBlock = saved ? 'The correction is already saved.' : refusal(state, { type: 'LINK_TEACH_RULE', linked: !linked })
  const reviewBlock = state.actorId !== 'marcus' ? 'The Workflow Owner, Marcus Webb, reviews the repair.' : refusal(state, { type: 'OPEN_SCREEN', screen: 'SC28' })
  const drawer = motionProgress(props.film, 'OPEN_SCREEN', DRAWER_FRAMES)
  const question = questionProgress(props.film)
  // The mask leaves the question and `Yes` at their rest rectangles; only the visible part grows.
  const reveal: CSSProperties | undefined = question < 1 ? { clipPath: `inset(0 ${(100 * (1 - question)).toFixed(3)}% 0 0)` } : undefined
  const chip = linked ? motionProgress(props.film, 'LINK_TEACH_RULE', CHIP_FRAMES) : 1
  const chipAnchor = anchored('rule-evidence-chip', R['rule-evidence-chip'], linked)
  const questionAnchor = anchored('teach-question', R['teach-question'])
  const yesAnchor = anchored('teach-yes', R['teach-yes'])
  return <>
    <div style={{ ...at({ x: 256, y: 160, width: 768, height: 488 }), ...(drawer < 1 ? { opacity: drawer, transform: `translateX(${(DRAWER_SLIDE_PX * (1 - drawer)).toFixed(3)}px)` } : {}) }} className="box-border rounded-lg border bg-surface" />
    <div style={drawer < 1 ? { opacity: drawer } : undefined}>
      <header style={at({ x: 280, y: 180, width: 700, height: 48 })}>
        <h1 className="type-section m-0">Teach Oryn What Changed</h1>
        <p className="type-data m-0 text-muted-foreground">Elena Ruiz · INV-48231 · Manually completed</p>
      </header>
      <p {...questionAnchor} className="m-0 text-[18px] leading-6" style={{ ...questionAnchor.style, ...reveal }}>{INCIDENT.correction.question}</p>
      <Button variant={yes ? 'primary' : 'outline'} {...yesAnchor} style={{ ...yesAnchor.style, ...reveal }} aria-pressed={yes} disabled={saved} disabledReason={saved ? 'The correction is already saved.' : undefined} className="transition-none" onClick={() => act(props, { type: 'SET_TEACH_ANSWER', answer: yes ? 'none' : 'yes' })}>Yes</Button>
      {yes && <p style={{ ...at({ x: 396, y: 302, width: 590, height: 32 }), opacity: 0.65 + 0.35 * motionProgress(props.film, 'SET_TEACH_ANSWER') }} className="type-data m-0">Billed on top of subtotal; within approved terms</p>}
      <div data-film-anchor={chipAnchor['data-film-anchor']} aria-hidden="true" className="box-border rounded-[8px] border bg-surface-2" style={{ ...chipAnchor.style, ...(chip < 1 ? { opacity: chip } : {}) }} />
      <div {...anchored('correction-source', R['correction-source'])} className="flex items-center gap-2 font-mono text-sm"><BookOpen size={16} aria-hidden="true" /> <span>AP-RULE-017 Supplier handling fees</span></div>
      <Button variant="outline" {...anchored('link-rule', R['link-rule'])} aria-pressed={linked} disabled={!!linkBlock} disabledReason={linkBlock ?? undefined} className="transition-none" onClick={() => act(props, { type: 'LINK_TEACH_RULE', linked: !linked })}>{linked ? 'Rule linked' : 'Link rule'}</Button>
      <Button {...anchored('save-correction', R['save-correction'])} disabled={!!saveBlock} disabledReason={saveBlock ?? undefined} className="transition-none" onClick={() => act(props, { type: 'TEACH' })}><span style={{ opacity: saved ? 0.65 + 0.35 * motionProgress(props.film, 'TEACH') : 1 }}>{saved ? 'Correction saved' : 'Save correction'}</span></Button>
      {saveBlock && !saved && <p style={at({ x: 280, y: 420, width: 460, height: 48 })} className="type-micro m-0 text-muted-foreground">{saveBlock}</p>}
      <p {...anchored('teach-scope', R['teach-scope'])} className="type-data m-0">Marcus Webb · Bounded scope: {REPAIR.scope}</p>
      <p {...anchored('teach-notice', R['teach-notice'])} className="type-data m-0">Correction is evidence, not new policy<br />Policy remains owned by Daniel Okafor.</p>
      <Button variant="outline" {...anchored('teach-back', R['teach-back'])} className="transition-none" onClick={() => act(props, { type: 'OPEN_SCREEN', screen: 'SC26' })}>Back</Button>
      <Button {...anchored('review-repair', R['review-repair'], saved)} disabled={!!reviewBlock} disabledReason={reviewBlock ?? undefined} className="transition-none" onClick={() => act(props, { type: 'OPEN_SCREEN', screen: 'SC28' })}>Review repair</Button>
    </div>
  </>
}
