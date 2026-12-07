import { FilmTypedText } from '@/film'
import { act, filmAnchor, motionProgress, type ProductProps } from '../contract'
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
