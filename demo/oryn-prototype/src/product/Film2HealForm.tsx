import { AgentLogPanel } from '@/components/domain/agent-log-panel'
import { FilmTypedText, type Rect, type TypedView } from '@/film'
import { appTabMeta } from './desktop-data'
import {
  HEAL_AGENT_RESUME, HEAL_AMOUNT_FIELD, HEAL_BILL_TITLE, HEAL_CALLOUT, HEAL_LOG,
  HEAL_NS_HEADER_HEIGHT, HEAL_NS_PANE, HEAL_OTHER_TABS, HEAL_PO_FIELD, HEAL_PRIMARY_TAB,
  HEAL_REFERENCE_OLD, HEAL_STOP_ROW, HEAL_SUPPLIER_FIELD, HEAL_SUPPLIER_INVOICE_FIELD,
  HEAL_TAB_PANEL, HEAL_TABS,
} from './film2-heal-layout'
import { HEAL_LOG_ENTRIES, HEAL_LOG_SETTLED_ROWS, HEAL_TEXT, healAnchorVisible, type HealView } from './film2-heal-model'
import { anchored, at, within } from './geometry'

const fieldClass = 'rounded-md bg-background shadow-[inset_0_0_0_1px_var(--border)] type-body flex items-center px-3'

function Field({ rect, label, value }: { rect: Rect; label: string; value: string }) {
  return (
    <>
      <div className="type-micro text-muted-foreground" style={at({ x: rect.x, y: rect.y - 20, width: rect.width, height: 16 })}>{label}</div>
      <div className={fieldClass} style={at(rect)}>{value}</div>
    </>
  )
}

export function Film2HealForm({ frame, view, typed }: { frame: number; view: HealView; typed: TypedView | undefined }) {
  const active = view.screen === 'agent' || view.screen === 'resume'
  const oldVisible = healAnchorVisible('reference-no-old', frame)
  const tabVisible = healAnchorVisible('primary-information-tab', frame)
  const fieldVisible = healAnchorVisible('supplier-invoice-field', frame)
  const resumeVisible = healAnchorVisible('agent-resume', frame)
  const invoice = HEAL_TEXT.firstInvoice
  return (
    <>
      {active && (
        <div data-heal="form" style={{ position: 'absolute', inset: 0 }}>
          <div className="rounded-lg bg-surface shadow-[inset_0_0_0_1px_var(--border)]" style={at(HEAL_NS_PANE)} />
          <div className="bg-surface shadow-[inset_0_-1px_0_0_var(--border)]" style={at({ ...HEAL_NS_PANE, height: HEAL_NS_HEADER_HEIGHT })}>
            <img src={appTabMeta('netsuite').mark} alt="" width={20} height={20} className="absolute h-5 w-5" style={{ left: 16, top: 10 }} />
            <span className="type-card absolute" style={{ left: 44, top: 9 }}>NetSuite</span>
            <span className="type-data absolute text-muted-foreground" style={{ right: 16, top: 11 }}>Vendor bill</span>
          </div>
          <div style={at(HEAL_BILL_TITLE)}>
            <div className="type-title">Vendor Bill</div>
            <div className="type-data text-muted-foreground">{invoice.invoice} · {invoice.supplier} · {invoice.po}</div>
          </div>
          <Field rect={HEAL_SUPPLIER_FIELD} label="Supplier" value={invoice.supplier} />
          <Field rect={HEAL_PO_FIELD} label="Purchase order" value={invoice.po} />
          <Field rect={HEAL_AMOUNT_FIELD} label="Amount" value={HEAL_TEXT.invoices[0]!.amount} />
          <div aria-hidden="true" className="bg-border" style={{ ...at(HEAL_TABS), top: HEAL_TABS.y + HEAL_TABS.height - 1, height: 1 }} />
          {HEAL_OTHER_TABS.map((rect, index) => (
            <div key={rect.x} role="tab" aria-selected="false" className="type-data flex items-center justify-center text-muted-foreground" style={at(rect)}>{index === 0 ? 'Items' : 'Billing'}</div>
          ))}
          <AgentLogPanel entries={HEAL_LOG_ENTRIES} frame={frame} rect={HEAL_LOG} settledRows={HEAL_LOG_SETTLED_ROWS} />
        </div>
      )}
      <div data-tab-panel="primary-information" role="tabpanel" className="rounded-b-md bg-surface-2" style={{ ...at(HEAL_TAB_PANEL), ...(active ? {} : { display: 'none' }) }}>
        <div className="type-micro text-muted-foreground" style={at(within(HEAL_TAB_PANEL, { x: HEAL_SUPPLIER_INVOICE_FIELD.x, y: HEAL_SUPPLIER_INVOICE_FIELD.y - 20, width: HEAL_SUPPLIER_INVOICE_FIELD.width, height: 16 }))}>{HEAL_TEXT.newField}</div>
        <div {...anchored('supplier-invoice-field', within(HEAL_TAB_PANEL, HEAL_SUPPLIER_INVOICE_FIELD), fieldVisible)} data-field="supplier-invoice" className={fieldClass}>{fieldVisible && typed ? <FilmTypedText typed={typed} /> : null}</div>
      </div>
      {view.callout && (
        <div data-callout="rename" className="rounded-lg bg-surface shadow-[inset_0_0_0_1px_var(--foreground)]" style={at(HEAL_CALLOUT)}>
          <div className="absolute type-card" style={{ left: 16, top: 30 }}>{HEAL_TEXT.renameCallout}</div>
          <div className="absolute type-data text-muted-foreground" style={{ left: 16, top: 64 }}>{HEAL_TEXT.moveCallout}</div>
        </div>
      )}
      <div {...anchored('reference-no-old', HEAL_REFERENCE_OLD, oldVisible)} data-slot="reference-old" className="rounded-md border border-dashed border-border" />
      <div {...anchored('primary-information-tab', HEAL_PRIMARY_TAB, tabVisible)} data-tab="primary-information" role="tab" aria-selected="true" className="type-data flex items-center justify-center shadow-[inset_0_-2px_0_0_var(--foreground)]">{tabVisible ? HEAL_TEXT.newTab : null}</div>
      <div {...anchored('agent-resume', HEAL_AGENT_RESUME, resumeVisible)} data-resume-card="" className="rounded-lg bg-surface shadow-[inset_0_0_0_1px_var(--foreground)]">
        {resumeVisible && <><div className="absolute type-card" style={{ left: 16, top: 30 }}>Resumed after approval</div><div className="absolute type-data text-muted-foreground" style={{ left: 16, top: 64 }}>{HEAL_TEXT.toVersion}</div></>}
      </div>
      <div {...anchored('agent-stop-message', HEAL_STOP_ROW, healAnchorVisible('agent-stop-message', frame))} aria-hidden="true" className="pointer-events-none" />
    </>
  )
}
