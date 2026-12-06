import { Check, Circle } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { FilmTypedText } from '@/film'
import type { Rect, TypedView } from '@/film'
import { FILM2_INCIDENT } from '@/data/film2'
import { workRecord, centsOrDash } from '@/data/work-records'
import { act, filmAnchor, motionProgress, type ProductProps } from '../contract'
import { DETAIL_BILL, DETAIL_BILL_FIELDS, DETAIL_PO, DETAIL_PO_ROWS } from '../film2-detail-layout'
import { HiddenAnchors } from '../settings-frame'
import { AGENT_ERP_RECTS } from './erp-layout'
import { appAnchored } from './frame'


export function AgentBill(props: ProductProps) {
  const { state, film } = props
  const run = state.ui.app.agentRun
  const invoice = film?.texts?.['erp-invoice-field']
  const total = film?.texts?.['erp-total-field']
  return (
    <>
      <section {...appAnchored('erp-bill', AGENT_ERP_RECTS['erp-bill'], true)} className="border bg-surface p-4">
        <h2 className="type-card">Vendor Bill</h2>
        <div {...filmAnchor('erp-invoice-field')} className="absolute border bg-background px-2 type-data" style={{ left: 16, top: 68, width: 432, height: 40 }}>Invoice<br />{invoice && <FilmTypedText typed={invoice} />}</div>
        <div {...filmAnchor('erp-total-field')} className="absolute border bg-background px-2 type-data" style={{ left: 16, top: 124, width: 432, height: 40 }}>Invoice total<br />{total && <FilmTypedText typed={total} />}</div>
        <div className="absolute type-data" style={{ left: 16, top: 200 }}>Supplier · Brightwater Industrial</div>
        <div {...filmAnchor('erp-status')} className="absolute flex items-center gap-2 border bg-background px-2 type-data" style={{ left: 16, top: 298, width: 432, height: 52, display: run.status === 'submitted' ? 'flex' : 'none' }}>
          <svg data-ring="open" width="18" height="18" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="10" pathLength="360" strokeDasharray="328 32" strokeDashoffset="44" /></svg>
          Submitted · Not yet verified
        </div>
      </section>
      <section {...appAnchored('erp-po', AGENT_ERP_RECTS['erp-po'], run.poOpen)} className="border bg-surface p-4 type-data">
        <div style={{ opacity: motionProgress(film, 'OPEN_AGENT_PO', 5) }}><h2 className="type-card">Purchase order</h2><p>PO-1031 · $6,240.00</p><p>{run.status !== 'draft' ? 'Matched' : 'Matching'}</p></div>
      </section>
      <button {...appAnchored('erp-match-action', AGENT_ERP_RECTS['erp-match-action'], true)} onClick={() => act(props, { type: run.poOpen ? 'MATCH_PO' : 'OPEN_AGENT_PO' })} className="rounded border bg-surface type-data" type="button">Match purchase order</button>
      <button {...appAnchored('erp-submit', AGENT_ERP_RECTS['erp-submit'], true)} onClick={() => act(props, { type: 'AGENT_SUBMIT' })} className="rounded border bg-foreground text-background type-data" type="button">Submit bill</button>
      <HiddenAnchors names={['erp-invoice-total', 'po-total', 'erp-variance', 'erp-stage']} />
    </>
  )
}

/**
 * F2-SC-01 Film 2 variant: the PO and the Vendor Bill form the agent works in, inside the detail window.
 * Additive: `AgentBill` above is unchanged and still draws the first film's run. Every anchored element
 * carries its own `display: none` when hidden. Nothing here claims an outcome: a submitted bill reads
 * "Submitted · Not yet verified" (readback is a later beat), and Submit is enabled only once the recorded
 * posting authorization is on screen.
 */
const place = (rect: Rect): CSSProperties => ({ position: 'absolute', left: rect.x, top: rect.y, width: rect.width, height: rect.height })
const shown = (visible: boolean): CSSProperties => (visible ? {} : { display: 'none' })
const within = (parent: Rect, rect: Rect): CSSProperties => place({ x: rect.x - parent.x, y: rect.y - parent.y, width: rect.width, height: rect.height })
const VALUE_X = 140
const PO_RECORD = workRecord('INV-48210')
const FILM2_PO = { number: PO_RECORD.po ?? '\u2014', supplier: PO_RECORD.supplier, total: centsOrDash(PO_RECORD.poTotalCents) } as const

function DetailRow({ rect, label, anchor, visible, children }: { rect: Rect; label: string; anchor: string; visible: boolean; children: ReactNode }) {
  return (
    <div {...filmAnchor(anchor)} className="type-data flex items-center" style={{ ...place(rect), paddingLeft: 8, ...shown(visible) }}>
      <span className="text-muted-foreground" style={{ width: VALUE_X }}>{label}</span>
      {children}
    </div>
  )
}

export function Film2PurchaseOrder({ open, matched }: { open: boolean; matched: boolean }) {
  const rows = DETAIL_PO_ROWS
  return (
    <>
      {!open && <p className="type-data absolute text-muted-foreground" style={{ ...place(DETAIL_PO), padding: '16px 16px' }}>No record open</p>}
      <section aria-label="Purchase order" className="rounded-lg border bg-surface" style={{ ...place(DETAIL_PO), ...shown(open) }}>
        <h2 className="type-card absolute" style={{ left: 16, top: 12 }}>Purchase order</h2>
      </section>
      <DetailRow rect={rows.number} label="PO number" anchor="po-number" visible={open}>
        <span>{FILM2_PO.number}</span>
      </DetailRow>
      <div className="type-data flex items-center" style={{ ...place(rows.supplier), paddingLeft: 8, ...shown(open) }}>
        <span className="text-muted-foreground" style={{ width: VALUE_X }}>Supplier</span>
        <span>{FILM2_PO.supplier}</span>
      </div>
      <DetailRow rect={rows.total} label="PO total" anchor="po-total" visible={open}>
        <span className="font-bold" style={{ width: 120 }}>{FILM2_PO.total}</span>
        {matched && <span data-match="po" className="type-micro flex items-center gap-1 rounded border px-2" style={{ borderColor: 'var(--foreground)' }}><Check size={12} aria-hidden="true" />Matches invoice total</span>}
      </DetailRow>
    </>
  )
}

export interface Film2VendorBillProps {
  readonly open: boolean
  readonly run: ProductProps['state']['ui']['app']['agentRun']
  /** The recorded Tier 3 posting authorization is on screen. */
  readonly authorized: boolean
  readonly reference: TypedView | undefined
  readonly amount: TypedView | undefined
}

export function Film2VendorBill({ open, run, authorized, reference, amount }: Film2VendorBillProps) {
  const fields = DETAIL_BILL_FIELDS
  const submitted = run.status === 'submitted'
  const ready = authorized && run.status === 'matched'
  const field = (anchor: string, rect: Rect, typed: TypedView | undefined) => (
    <div {...filmAnchor(anchor)} className={`type-data flex items-center border px-3 ${submitted ? 'bg-surface-2' : 'bg-background'}`} style={{ ...place(rect), borderRadius: 4, ...shown(open) }}>
      {typed && <FilmTypedText typed={typed} />}
    </div>
  )
  return (
    <>
      <section aria-label="Vendor Bill" className="rounded-lg border bg-surface" style={{ ...place(DETAIL_BILL), ...shown(open) }}>
        <h2 className="type-card absolute" style={{ left: 16, top: 12 }}>Vendor Bill</h2>
        <p className="type-data absolute text-muted-foreground" style={{ left: 16, top: 36 }}>{`from ${FILM2_PO.number} \u00b7 ${FILM2_PO.supplier}`}</p>
        <span className="type-micro absolute text-muted-foreground" style={within(DETAIL_BILL, { ...fields.reference, y: fields.reference.y - 20, height: 16 })}>{FILM2_INCIDENT.oldField}</span>
        <span className="type-micro absolute text-muted-foreground" style={within(DETAIL_BILL, { ...fields.amount, y: fields.amount.y - 20, height: 16 })}>Amount</span>
      </section>
      {field('bill-reference', fields.reference, reference)}
      {field('bill-amount', fields.amount, amount)}
      <div data-authorization={authorized ? 'recorded' : 'pending'} className="type-data flex items-center gap-2" style={{ ...place(fields.authorization), ...shown(open) }}>
        {authorized ? <><Check size={14} aria-hidden="true" />Posting authorized</> : <><Circle size={14} aria-hidden="true" />Awaiting posting authorization</>}
      </div>
      <div className="type-data flex items-center gap-2" style={{ ...place(fields.status), ...shown(open && submitted) }}>
        <svg data-ring="open" width="18" height="18" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="10" pathLength="360" strokeDasharray="328 32" strokeDashoffset="44" /></svg>
        Submitted · Not yet verified
      </div>
      <button
        {...filmAnchor('submit-bill')}
        type="button"
        aria-disabled={!ready || undefined}
        className={`type-data rounded border ${ready ? 'bg-foreground text-background' : 'bg-surface-2 text-muted-foreground'}`}
        style={{ ...place(fields.submit), ...shown(open) }}
      >
        Submit
      </button>
    </>
  )
}
