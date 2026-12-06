import { Paperclip } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { FilmSurface } from '@/app/FilmSurfaces'
import { AgentLogPanel } from '@/components/domain/agent-log-panel'
import { FILM2_DETAIL_LOG } from '@/data/film2'
import { ORGANIZATION } from '@/data/people'
import { centsOrDash, workRecord } from '@/data/work-records'
import type { Rect } from '@/film'
import { Film2PurchaseOrder, Film2VendorBill } from './apps/AgentBill'
import { Film2AgentRunBar } from './AgentRunBar'
import { filmAnchor } from './contract'
import { appTabMeta } from './desktop-data'
import { film2DetailModelAt, type Film2DetailModel } from './film2-detail-model'
import {
  DETAIL_EMAIL,
  DETAIL_EMAIL_ROWS,
  DETAIL_GMAIL,
  DETAIL_LOG,
  DETAIL_NETSUITE,
  DETAIL_WINDOW,
  FILM2_DETAIL_AUTHORIZATION_ROW,
  FILM2_DETAIL_CURSOR_REST,
  FILM2_DETAIL_FRAMES,
  FILM2_DETAIL_NOTES,
} from './film2-detail-layout'

const INVOICE = workRecord('INV-48210')

const place = (rect: Rect): CSSProperties => ({ position: 'absolute', left: rect.x, top: rect.y, width: rect.width, height: rect.height })

function PaneHeader({ pane, mark, title, trailing }: { pane: Rect; mark: string; title: string; trailing?: string }) {
  return (
    <div className="border-b bg-surface" style={{ ...place({ x: pane.x, y: pane.y, width: pane.width, height: 40 }) }}>
      <img src={mark} alt="" width={20} height={20} className="absolute h-5 w-5" style={{ left: 16, top: 10 }} />
      <span className="type-card absolute" style={{ left: 44, top: 9 }}>{title}</span>
      {trailing && <span className="type-data absolute text-muted-foreground" style={{ right: 16, top: 11 }}>{trailing}</span>}
    </div>
  )
}

function EmailRow({ rect, label, anchor, children }: { rect: Rect; label: string; anchor?: string; children: string }) {
  return (
    <div {...(anchor ? filmAnchor(anchor) : {})} className="type-data flex items-center" style={{ ...place(rect), paddingLeft: 8 }}>
      <span className="text-muted-foreground" style={{ width: 140 }}>{label}</span>
      <span>{children}</span>
    </div>
  )
}

function GmailPane({ compared }: { compared: boolean }) {
  const rows = DETAIL_EMAIL_ROWS
  const gmail = appTabMeta('gmail')
  const abs = (x: number, y: number): CSSProperties => ({ position: 'absolute', left: x, top: y })
  return (
    <>
      <div aria-hidden="true" className="bg-background shadow-[inset_-1px_0_0_var(--border)]" style={place(DETAIL_GMAIL)} />
      <PaneHeader pane={DETAIL_GMAIL} mark={gmail.mark} title="Gmail" trailing="Inbox" />
      <article aria-label="Message" {...filmAnchor('invoice-email')} className="rounded-lg border bg-surface" style={place(DETAIL_EMAIL)}>
        <h2 className="type-card truncate" style={{ ...abs(16, 16), margin: 0 }}>{`Invoice ${INVOICE.id}`}</h2>
        <p className="type-body font-medium" style={{ ...abs(16, 46), margin: 0 }}>{INVOICE.supplier}</p>
        <p className="type-body text-muted-foreground" style={{ ...abs(16, 68), margin: 0 }}>{`to ${ORGANIZATION}`}</p>
        <div aria-hidden="true" className="bg-border" style={{ ...abs(16, 100), width: 368, height: 1 }} />
        <p className="type-prose" style={{ ...abs(16, 112), margin: 0, whiteSpace: 'nowrap' }}>Please find the attached invoice for</p>
        <p className="type-prose" style={{ ...abs(16, 136), margin: 0, whiteSpace: 'nowrap' }}>{`purchase order ${INVOICE.po}.`}</p>
        <div aria-hidden="true" className="bg-border" style={{ ...abs(16, 168), width: 368, height: 1 }} />
      </article>
      <EmailRow rect={rows.invoice} label="Invoice" anchor="invoice-number">{INVOICE.id}</EmailRow>
      <EmailRow rect={rows.po} label="Purchase order">{INVOICE.po ?? '\u2014'}</EmailRow>
      <div className="type-data flex items-center" style={{ ...place(rows.total), paddingLeft: 8, ...(compared ? { outline: '1px solid var(--foreground)', outlineOffset: -1, borderRadius: 4 } : {}) }} data-compared={compared ? 'true' : 'false'}>
        <span className="text-muted-foreground" style={{ width: 140 }}>Invoice total</span>
        <span className="font-bold">{centsOrDash(INVOICE.totalCents)}</span>
      </div>
      <div className="type-data flex items-center gap-2 rounded border bg-background px-3" style={place(rows.attachment)}>
        <Paperclip size={14} aria-hidden="true" />
        {`${INVOICE.id}.pdf`}
      </div>
    </>
  )
}

export function Film2AgentDetailWindow({ model }: { model: Film2DetailModel }) {
  const { frame, run } = model
  const authorized = frame >= FILM2_DETAIL_FRAMES.authorization
  const netsuite = appTabMeta('netsuite')
  return (
    <section aria-label="Agent detail" data-screen="film2-agent-detail" {...filmAnchor('detail-window')} className="overflow-hidden bg-background text-foreground" style={place(DETAIL_WINDOW)}>
      <Film2AgentRunBar run={run} />
      <GmailPane compared={run.status !== 'draft'} />
      <div aria-hidden="true" className="bg-background shadow-[inset_-1px_0_0_var(--border)]" style={place(DETAIL_NETSUITE)} />
      <PaneHeader pane={DETAIL_NETSUITE} mark={netsuite.mark} title="NetSuite" trailing="Accounts Payable" />
      <Film2PurchaseOrder open={run.poOpen} matched={run.status !== 'draft'} />
      <Film2VendorBill open={run.poOpen} run={run} authorized={authorized} reference={model.reference} amount={model.amount} />
      <AgentLogPanel
        entries={FILM2_DETAIL_LOG}
        frame={frame}
        rect={DETAIL_LOG}
        notes={FILM2_DETAIL_NOTES}
        highlightRow={FILM2_DETAIL_AUTHORIZATION_ROW}
        anchored
      />
      {/* The sidecar rectangle of the cursor where it rests on Submit; a static box cannot follow the moving pointer, whose per-frame tip the sidecar records. */}
      <div {...filmAnchor('agent-cursor')} aria-hidden="true" style={{ ...place(FILM2_DETAIL_CURSOR_REST), pointerEvents: 'none', ...(frame >= FILM2_DETAIL_FRAMES.submit ? {} : { display: 'none' }) }} />
    </section>
  )
}

export const Film2AgentDetailSurface: FilmSurface = ({ resolved }) => (
  <div data-theme={resolved.state.theme} style={{ position: 'absolute', inset: 0 }}>
    <Film2AgentDetailWindow model={film2DetailModelAt(resolved)} />
  </div>
)

