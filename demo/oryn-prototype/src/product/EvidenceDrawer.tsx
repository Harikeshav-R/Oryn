import { TriangleAlert } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { KeyboardEvent } from 'react'
import { Button } from '@/components/ui/button'
import { DEMONSTRATIONS } from '@/data/demonstrations'
import { GATE, GATE_PROVENANCE } from '@/data/gate'
import { supplierName } from '@/data/people'
import { PLAYBOOK_RULES } from '@/data/playbook'
import { AGENT_DEFINITION } from '@/data/versions'
import { exampleCount, person } from '@/state'
import type { DrawerKind } from '@/state'
import { CANVAS, act, motionProgress } from './contract'
import type { ProductProps } from './contract'
import { DRAWER, DRAWER_PARTS } from './candidate-layout'
import { contributorName, isApproved } from './discovery'
import { trapTab } from './focus-trap'
import { anchored, at } from './geometry'
import { Frame } from './settings-frame'

/**
 * The evidence, rule and examples drawer of SC14, SC15, SC17 and SC18: `[800,0,480,720]` over a scrim, a 64 px sticky
 * footer. Read-only: opening it approves, publishes and verifies nothing. In the clickable app it
 * is modal: focus moves to Close when it opens, Tab cycles inside it, Escape and the scrim close
 * it, and focus returns to the control that opened it. In a film there is no focus handling and
 * the 150 ms entry is an opacity ramp, so the anchored rectangle never moves.
 */

const SENTENCE = 'variance above 2.00% requires Tier 3 approval; at or below 2.00% auto-accept'
const UNVERIFIED = 'Variance exception rule: unverified until SME review'
const READ_ONLY = 'Opening this does not approve, publish or verify anything.'

type RuleId = 'AP-RULE-009' | 'AP-RULE-017'
const rule = (id: RuleId) => PLAYBOOK_RULES.find((item) => item.id === id) as (typeof PLAYBOOK_RULES)[number]

function Field({ label, children }: { readonly label: string; readonly children: string }) {
  return (
    <div className="border-b py-2">
      <dt className="type-data text-muted-foreground">{label}</dt>
      <dd className="type-body m-0">{children}</dd>
    </div>
  )
}

function EvidenceBody(props: ProductProps) {
  const { state } = props
  const demo = DEMONSTRATIONS.find((item) => item.id === state.ui.discovery.demonstration)
  if (!demo) return null
  const approved = isApproved(state, demo.id)
  return (
    <>
      <dl className="m-0">
        <Field label="Contributor">{contributorName(demo)}</Field>
        <Field label="Time">{demo.time}</Field>
        <Field label="Invoice">{demo.invoice}</Field>
        <Field label="Supplier">{supplierName(demo.supplierId)}</Field>
        <Field label="Contribution">{approved ? `Approved by ${contributorName(demo)}` : `Awaiting approval by ${contributorName(demo)}`}</Field>
      </dl>
      <p className="type-body mt-4 text-muted-foreground">
        This is the authorized sanitized derivative of the contribution. The contributor&apos;s raw local evidence is not shown. {READ_ONLY}
      </p>
    </>
  )
}

function ExamplesBody({ state }: ProductProps) {
  return (
    <>
      <p className="m-0 font-mono text-[14px] font-medium leading-5">{GATE_PROVENANCE}</p>
      <dl className="m-0 mt-3">
        {DEMONSTRATIONS.map((demo) => (
          <Field key={demo.id} label={`${demo.id} · observed this week`}>
            {`${contributorName(demo)} · ${demo.time} · ${demo.invoice} · ${supplierName(demo.supplierId)} · ${isApproved(state, demo.id) ? `approved by ${contributorName(demo)}` : 'awaiting approval'}`}
          </Field>
        ))}
        <Field label="Archived">2 SME-verified archived cases. No archived case identities are shown.</Field>
      </dl>
      <p className="type-body mt-4 text-muted-foreground">
        Three demonstrations are observations; the gate counts each only once its contributor approves, and adds the two archived cases. {READ_ONLY}
      </p>
    </>
  )
}

function RuleBody({ id, draft }: { readonly id: RuleId; readonly draft: boolean }) {
  const item = rule(id)
  return (
    <>
      {draft && (
        <dl className="m-0 mb-4">
          <Field label="Draft">{`v0.1 · ${AGENT_DEFINITION.name}`}</Field>
          <Field label="Reviewer">{`${person('elena').name} · ${person('elena').title}`}</Field>
          <Field label="Branch">Unverified branch</Field>
        </dl>
      )}
      <p className="m-0 font-mono text-[14px] font-medium leading-5">{id === 'AP-RULE-009' ? SENTENCE : item.description}</p>
      {id === 'AP-RULE-009' && (
        <>
          <p className="type-body mt-3">Exactly 2.00% auto-accepts. Only a variance above 2.00% requires Tier 3 approval.</p>
          <p className="type-body mt-4 flex items-start gap-2">
            <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-warning" strokeWidth={1.75} />
            <span>{UNVERIFIED}</span>
          </p>
        </>
      )}
      <p className="type-body mt-4 text-muted-foreground">
        {draft ? 'Inspecting the source does not verify the branch, clear the simulator or grant authority. ' : 'The candidate does not change this rule. Reading it grants no approval authority. '}
        {READ_ONLY}
      </p>
    </>
  )
}

export function EvidenceDrawer(props: ProductProps) {
  const { state, film } = props
  const kind: DrawerKind | null = state.ui.discovery.drawer
  const open = kind !== null
  const interactive = film === undefined
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open || !interactive) return undefined
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    closeRef.current?.focus()
    return () => opener?.focus()
  }, [open, interactive])

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation()
      act(props, { type: 'CLOSE_DRAWER' })
    } else trapTab(event, event.currentTarget)
  }

  const demo = kind === 'evidence' ? DEMONSTRATIONS.find((item) => item.id === state.ui.discovery.demonstration) : undefined
  const ruleId: RuleId | null = kind === 'AP-RULE-009' || kind === 'AP-RULE-017' ? kind : null
  const title = kind === 'examples' ? 'Verified human examples' : (ruleId ?? (demo ? `${demo.id} evidence` : 'Evidence'))
  const subtitle =
    kind === 'examples'
      ? `${exampleCount(state)}/${GATE.required} verified · release gate`
      : ruleId
        ? `${rule(ruleId).title} · Owner: ${person(rule(ruleId).ownerId).name}`
        : demo
          ? `Sanitized source · ${contributorName(demo)}`
          : ''
  const fade = open ? motionProgress(film, 'OPEN_DRAWER') : 1

  return (
    <div data-layer="evidence-drawer" aria-hidden={open ? undefined : true} style={{ ...at({ x: 0, y: 0, width: CANVAS.width, height: CANVAS.height }), zIndex: 40, display: open ? undefined : 'none', opacity: fade }}>
      <div aria-hidden="true" className="bg-black/80" style={at({ x: 0, y: 0, width: DRAWER.x, height: CANVAS.height })} onClick={() => act(props, { type: 'CLOSE_DRAWER' })} />
      <Frame
        as="section"
        anchor="rule-drawer"
        visible={open}
        rect={DRAWER}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="rounded-none shadow-lg"
        style={{ zIndex: 50 }}
        onKeyDown={onKeyDown}
      >
        <h2 id="drawer-title" className="type-section m-0" style={at(DRAWER_PARTS.title)}>
          {title}
        </h2>
        <p className="type-data m-0 text-muted-foreground" style={at(DRAWER_PARTS.subtitle)}>
          {subtitle}
        </p>
        <div className="overflow-hidden" style={at(DRAWER_PARTS.body)}>
          {kind === 'evidence' ? <EvidenceBody {...props} /> : kind === 'examples' ? <ExamplesBody {...props} /> : ruleId ? <RuleBody id={ruleId} draft={state.route === 'SC17'} /> : null}
        </div>
        <div className="border-t bg-surface" style={at(DRAWER_PARTS.footer)}>
          <Button ref={closeRef} variant="outline" {...anchored('drawer-close', DRAWER_PARTS.close, open)} onClick={() => act(props, { type: 'CLOSE_DRAWER' })}>
            Close
          </Button>
        </div>
      </Frame>
    </div>
  )
}
