import type { Rect } from '@/film'
import {
  DRAFT_CHIPS, DRAFT_SCOPE, DRAFT_SECTIONS, DRAFT_SECTION_ROWS, DRAFT_STOP_RULE,
  LEARN_CANDIDATE, LEARN_CANDIDATE_ROWS, LEARN_DEMO_CARD, LEARN_DEMO_CARDS, LEARN_HEADER,
  PLAYBOOK_APPROVAL, PLAYBOOK_APPROVE_BUTTON, PLAYBOOK_STATUS, PLAYBOOK_STEPS,
} from './film2-learn-layout'
import { LEARN_TEXT, learnAnchorVisible, type LearnView } from './film2-learn-model'
import { anchored, at, within } from './geometry'

const card = 'rounded-lg bg-surface shadow-[inset_0_0_0_1px_var(--border)]'

function Demonstration({ index, rect, opacity }: { index: number; rect: Rect; opacity: number }) {
  const demo = LEARN_TEXT.demonstrations[index]!
  return (
    <div className={`${card} px-5 py-4`} style={{ ...at(rect), opacity }}>
      <div className="type-card">{demo.title}</div>
      <div className="type-data mt-2 text-muted-foreground">{demo.time} · {demo.supplier}</div>
      <div aria-hidden="true" className="mt-7 space-y-3">
        {[72, 88, 64, 80].map((width) => <div key={width} className="h-2 rounded-full bg-surface-2" style={{ width: `${width}%` }} />)}
      </div>
    </div>
  )
}

/** Frame-addressed Learn, Playbook and Agent draft cards. */
export function Film2LearnCards({ frame, view }: { frame: number; view: LearnView }) {
  const demos = learnAnchorVisible('demonstration-cards', frame)
  const candidate = learnAnchorVisible('workflow-candidate', frame)
  const approval = learnAnchorVisible('playbook-approval', frame)
  const scope = learnAnchorVisible('agent-scope', frame)
  const heading = view.screen === 'learn' ? 'Learn' : view.screen === 'playbook' ? 'Playbook' : 'Agent draft'
  const subtitle = view.screen === 'learn' ? 'From demonstrations to a shared workflow' : view.screen === 'playbook' ? 'Review the workflow guidance' : 'Generated from the approved playbook'

  return (
    <>
      {view.screen !== 'simulator' && view.screen !== 'release' && (
        <div style={at(LEARN_HEADER)}>
          <div className="type-title">{heading}</div>
          <div className="type-data text-muted-foreground">{subtitle}</div>
        </div>
      )}
      <div {...anchored('demonstration-cards', LEARN_DEMO_CARDS, demos)} className={`${card} bg-surface-2`}>
        {demos && LEARN_DEMO_CARD.map((rect, index) => view.demoOpacities[index]! > 0 && (
          <Demonstration key={rect.x} index={index} rect={within(LEARN_DEMO_CARDS, rect)} opacity={view.demoOpacities[index]!} />
        ))}
      </div>
      <div {...anchored('workflow-candidate', LEARN_CANDIDATE, candidate)} className={card}>
        {candidate && <>
          {view.slide < 1 && LEARN_DEMO_CARD.map((rect, index) => (
            <Demonstration key={rect.x} index={index} opacity={1} rect={{ ...within(LEARN_CANDIDATE, rect), x: rect.x - LEARN_CANDIDATE.x + (404 - (rect.x - LEARN_CANDIDATE.x)) * view.slide }} />
          ))}
          {view.candidateOpacity > 0 && <div style={{ opacity: view.candidateOpacity }}>
            <div className="absolute type-card" style={{ left: 24, top: 20 }}>{LEARN_TEXT.candidateTitle}</div>
            <div className="absolute type-data text-muted-foreground" style={{ left: 24, top: 48 }}>{LEARN_TEXT.candidateSubtitle}</div>
            <span className="absolute rounded-full bg-surface-2 px-3 py-1 type-micro" style={{ right: 24, top: 22 }}>Draft</span>
            {LEARN_CANDIDATE_ROWS.map((rect, index) => <div key={rect.y} className="flex items-center justify-between rounded-md bg-surface-2 px-4 type-data" style={at(within(LEARN_CANDIDATE, rect))}>
              <span>{LEARN_TEXT.steps[index]}</span><span className="text-muted-foreground">{LEARN_TEXT.demonstrationIds}</span>
            </div>)}
          </div>}
        </>}
      </div>
      {view.screen === 'playbook' && <div className={`${card} p-6`} style={at(PLAYBOOK_STEPS)}>
        <div className="type-card">{LEARN_TEXT.playbookTitle}</div>
        <div className="mt-5 space-y-2">{LEARN_TEXT.playbookSteps.map((step) => <div key={step} className="flex h-12 items-center rounded-md bg-surface-2 px-4 type-data">{step}</div>)}</div>
      </div>}
      <div {...anchored('playbook-approval', PLAYBOOK_APPROVAL, approval)} className={card}>
        {approval && <>
          <div className="absolute type-card" style={{ left: 16, top: 20 }}>{LEARN_TEXT.reviewer.name}</div>
          <div className="absolute type-data text-muted-foreground" style={{ left: 16, top: 48 }}>{LEARN_TEXT.reviewer.title}</div>
          {view.playbook.approved && <div className="flex items-center" style={{ ...at(within(PLAYBOOK_APPROVAL, PLAYBOOK_STATUS)), opacity: view.playbook.approvedOpacity }}><span className="rounded-full bg-surface-2 px-3 py-1 type-data">{LEARN_TEXT.approved}</span></div>}
          <div className="flex items-center justify-center rounded-md bg-foreground type-card text-background" style={at(within(PLAYBOOK_APPROVAL, PLAYBOOK_APPROVE_BUTTON))}>{LEARN_TEXT.approve}</div>
        </>}
      </div>
      {view.screen === 'draft' && <div className={card} style={at(DRAFT_SECTIONS)}>
        <div className="absolute type-card" style={{ left: 24, top: 20 }}>Sections</div>
        {DRAFT_SECTION_ROWS.map((rect, index) => <div key={rect.y} className="flex items-center rounded-md bg-surface-2 px-4 type-data" style={at(within(DRAFT_SECTIONS, rect))}>{LEARN_TEXT.sections[index]}</div>)}
      </div>}
      <div {...anchored('agent-scope', DRAFT_SCOPE, scope)} className={card}>
        {scope && <>
          <div className="absolute type-card" style={{ left: 16, top: 20 }}>Scope</div>
          {DRAFT_CHIPS.map((rect, index) => view.chipOpacities[index]! > 0 && <div key={rect.x} className="flex items-center justify-center rounded-md bg-surface-2 type-data" style={{ ...at(within(DRAFT_SCOPE, rect)), opacity: view.chipOpacities[index] }}>{LEARN_TEXT.scope[index]}</div>)}
          <div className="rounded-md bg-surface-2 px-4 py-3" style={at(within(DRAFT_SCOPE, DRAFT_STOP_RULE))}>
            <div className="type-card">{LEARN_TEXT.stopRuleLabel}</div>
            <div className="type-data mt-1">{LEARN_TEXT.stopRule}</div>
          </div>
        </>}
      </div>
    </>
  )
}
