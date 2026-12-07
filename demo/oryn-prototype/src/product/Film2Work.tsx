import type { FilmSurface } from '@/app/FilmSurfaces'
import { FilmTypedText, type Rect, type TypedView } from '@/film'
import { appTabMeta } from './desktop-data'
import {
  WORK_EMAIL, WORK_GMAIL_SIDE, WORK_GMAIL_WIDE, WORK_INBOX_ROWS, WORK_INBOX_TARGET_ROW,
  WORK_INVOICE, WORK_LEFT_PANE, WORK_NS_PANE, WORK_NS_SEARCH, WORK_PANE_HEADER_HEIGHT,
  WORK_PO, WORK_POST_BUTTON, WORK_SHEET_COLUMNS, WORK_SHEET_FIRST_ROW_Y, WORK_SHEET_FORMULA,
  WORK_SHEET_HEADER, WORK_SHEET_ROW_HEIGHT, WORK_SHEET_TABS, WORK_TRACKER, WORK_TRACKER_STATUS,
} from './film2-work-layout'
import { WORK_TEXT, workAnchorVisible, workViewAt } from './film2-work-model'
import { anchored, at, within } from './geometry'

const inbox = [
  ['Northwind Supply', 'Monthly statement'],
  [WORK_TEXT.supplier, WORK_TEXT.subject],
  ['Oakridge Services', 'Invoice available'],
  ['Harbor Materials', 'Purchase order update'],
  ['Pinecrest Office', 'Payment inquiry'],
  ['Westfield Partners', 'Billing statement'],
] as const

function Header({ rect, app, title, detail }: { rect: Rect; app: 'gmail' | 'netsuite' | 'tracker'; title: string; detail?: string }) {
  return (
    <div className="bg-surface shadow-[inset_0_-1px_0_0_var(--border)]" style={at({ ...rect, height: WORK_PANE_HEADER_HEIGHT })}>
      <img src={appTabMeta(app).mark} alt="" width={20} height={20} className="absolute h-5 w-5" style={{ left: 16, top: 10 }} />
      <span className="type-card absolute" style={{ left: 44, top: 9 }}>{title}</span>
      {detail && <span className="type-data absolute text-muted-foreground" style={{ right: 16, top: 11 }}>{detail}</span>}
    </div>
  )
}

function Lines() {
  return (
    <div aria-hidden="true" className="space-y-3">
      <div className="h-2 w-3/4 rounded bg-surface-2" />
      <div className="h-2 w-1/2 rounded bg-surface-2" />
    </div>
  )
}

/** Priya's frame-addressed email, purchase order, bill and tracker workflow. */
export function Film2Work({ frame, typed }: { frame: number; typed: TypedView | undefined }) {
  const view = workViewAt(frame)
  const emailVisible = workAnchorVisible('work-email', frame)
  const poVisible = workAnchorVisible('work-po', frame)
  const invoiceVisible = workAnchorVisible('work-invoice', frame)
  const trackerVisible = workAnchorVisible('work-tracker', frame)
  const statusVisible = workAnchorVisible('work-tracker-status', frame)
  const gmailSideOpacity = view.gmailWide ? 1 : 0
  return (
    <section aria-label="Priya's work" data-screen="film2-work" className="overflow-hidden bg-background text-foreground" style={{ position: 'absolute', left: 0, top: 0, width: 1280, height: 720 }}>
      {view.leftPane === 'gmail' && <>
        <div className="rounded-lg bg-surface shadow-[inset_0_0_0_1px_var(--border)]" style={at(view.gmailWide ? WORK_GMAIL_WIDE : WORK_LEFT_PANE)} />
        <Header rect={view.gmailWide ? WORK_GMAIL_WIDE : WORK_LEFT_PANE} app="gmail" title="Gmail" />
      </>}
      {gmailSideOpacity > 0 && <div className="bg-surface" style={{ ...at(WORK_GMAIL_SIDE), opacity: gmailSideOpacity }}>
        <div className="type-micro px-6 pt-6 text-muted-foreground">Labels</div>
        {['Inbox', 'Starred', 'Sent', 'Drafts', 'AP invoices'].map((label) => <div key={label} className="type-data px-6 py-3">{label}</div>)}
      </div>}
      <div {...anchored('work-email', WORK_EMAIL, emailVisible)} className="overflow-hidden bg-surface">
        {emailVisible && <>
          <div className="type-data flex h-10 items-center gap-6 px-5 text-muted-foreground shadow-[inset_0_-1px_0_0_var(--border)]"><span>Inbox</span><span>Mail</span></div>
          {!view.messageOpen ? WORK_INBOX_ROWS.map((rect, index) => <div key={rect.y} className="flex items-center gap-4 px-5 shadow-[inset_0_-1px_0_0_var(--border)]" style={at(within(WORK_EMAIL, rect))}>
            <span className={index === WORK_INBOX_TARGET_ROW ? 'type-card w-44 truncate' : 'type-data w-44 truncate'}>{inbox[index]?.[0]}</span>
            <span className="type-data min-w-0 truncate">{inbox[index]?.[1]}</span>
          </div>) : <div className="px-6 py-6" style={{ opacity: view.messageOpacity }}>
            <div className="type-title">{WORK_TEXT.subject}</div>
            <div className="type-card mt-5">{WORK_TEXT.supplier}</div>
            <div className="type-data mt-1 text-muted-foreground">To: {WORK_TEXT.person.name}</div>
            <p className="type-data mt-8 leading-6">Hello {WORK_TEXT.person.first},</p>
            <p className="type-data mt-4 leading-6">Please find invoice {WORK_TEXT.invoice} for purchase order {WORK_TEXT.po}. The total is {WORK_TEXT.invoiceTotal}.</p>
            <p className="type-data mt-4">Thank you.</p>
            <div className="type-data mt-8 inline-flex rounded-md bg-surface-2 px-4 py-2 shadow-[inset_0_0_0_1px_var(--border)]">{WORK_TEXT.attachment}</div>
          </div>}
        </>}
      </div>
      {view.netsuite.open && <div style={{ position: 'absolute', inset: 0, opacity: view.netsuite.opacity }}>
        <div className="rounded-lg bg-surface shadow-[inset_0_0_0_1px_var(--border)]" style={at(WORK_NS_PANE)} />
        <Header rect={WORK_NS_PANE} app="netsuite" title="NetSuite" />
        <div className="type-data flex items-center rounded-md bg-background px-3 text-muted-foreground shadow-[inset_0_0_0_1px_var(--border)]" style={at(WORK_NS_SEARCH)}>Search: {WORK_TEXT.searchQuery}</div>
      </div>}
      <div {...anchored('work-po', WORK_PO, poVisible)}>
        {poVisible && <div className="absolute inset-0 rounded-md bg-surface p-4 shadow-[inset_0_0_0_1px_var(--border)]" style={{ opacity: view.netsuite.opacity }}>
          <div className="type-card">{WORK_TEXT.poTitle}</div>
          <div className="mt-6"><Lines /></div>
          <div className="type-data mt-7 flex justify-between shadow-[inset_0_1px_0_0_var(--border)] pt-3"><span>PO total</span><span>{WORK_TEXT.poTotal}</span></div>
        </div>}
      </div>
      <div {...anchored('work-invoice', WORK_INVOICE, invoiceVisible)}>
        {invoiceVisible && <div className="absolute inset-0 rounded-md bg-surface p-4 shadow-[inset_0_0_0_1px_var(--border)]" style={{ opacity: view.netsuite.opacity }}>
          <div className="type-card">{WORK_TEXT.invoiceTitle}</div>
          <div className="mt-4"><Lines /></div>
          <div className="type-data mt-4 flex justify-between shadow-[inset_0_1px_0_0_var(--border)] pt-3"><span>Invoice total</span><span>{WORK_TEXT.invoiceTotal}</span></div>
          {view.matched.shown && <div className="type-data mt-3" style={{ opacity: view.matched.opacity }}>{WORK_TEXT.match}</div>}
          <div className="type-data flex items-center justify-center rounded-md bg-surface-2 shadow-[inset_0_0_0_1px_var(--border)]" style={at(within(WORK_INVOICE, WORK_POST_BUTTON))}>{view.posted.done ? WORK_TEXT.posted : WORK_TEXT.postButton}</div>
        </div>}
      </div>
      {view.tracker.open && <div style={{ position: 'absolute', inset: 0, opacity: view.tracker.opacity }}>
        <div className="rounded-lg bg-surface shadow-[inset_0_0_0_1px_var(--border)]" style={at(WORK_LEFT_PANE)} />
        <Header rect={WORK_LEFT_PANE} app="tracker" title={WORK_TEXT.trackerApp} detail={WORK_TEXT.trackerTitle} />
      </div>}
      <div {...anchored('work-tracker', WORK_TRACKER, trackerVisible)} className="overflow-hidden bg-surface">
        {trackerVisible && <div style={{ position: 'absolute', inset: 0, opacity: view.tracker.opacity }}>
          <div className="type-data flex items-center gap-4 px-4 shadow-[inset_0_-1px_0_0_var(--border)]" style={at(within(WORK_TRACKER, WORK_SHEET_FORMULA))}>
            <span className="text-muted-foreground">{WORK_TEXT.trackerCellAddress}</span><span className="text-muted-foreground">fx</span><span>{typed ? typed.text : WORK_TEXT.trackerRows[1]?.cells[4]}</span>
          </div>
          <div className="flex bg-surface-2 shadow-[inset_0_-1px_0_0_var(--border)]" style={at(within(WORK_TRACKER, WORK_SHEET_HEADER))}>
            {WORK_TEXT.trackerHeaders.map((header, index) => <div key={header} className="type-micro flex min-w-0 items-center truncate px-2 shadow-[inset_-1px_0_0_0_var(--border)]" style={{ width: WORK_SHEET_COLUMNS[index] }}>{header}</div>)}
          </div>
          {WORK_TEXT.trackerRows.map((row, rowIndex) => <div key={row.invoice} className="flex" style={at(within(WORK_TRACKER, { x: WORK_TRACKER.x, y: WORK_SHEET_FIRST_ROW_Y + rowIndex * WORK_SHEET_ROW_HEIGHT, width: WORK_TRACKER.width, height: WORK_SHEET_ROW_HEIGHT }))}>
            {row.cells.map((cell, columnIndex) => <div key={columnIndex} className="type-data flex min-w-0 items-center overflow-hidden px-2 shadow-[inset_-1px_-1px_0_0_var(--border)]" style={{ width: WORK_SHEET_COLUMNS[columnIndex] }}><span className="truncate">{rowIndex === 1 && columnIndex === 4 ? null : cell}</span></div>)}
          </div>)}
          <div className="type-data flex items-center px-4 text-muted-foreground shadow-[inset_0_1px_0_0_var(--border)]" style={at(within(WORK_TRACKER, WORK_SHEET_TABS))}>AP Exceptions</div>
        </div>}
        <div {...anchored('work-tracker-status', within(WORK_TRACKER, WORK_TRACKER_STATUS), statusVisible)} className={`type-data flex items-center overflow-hidden px-2 ${view.tracker.cellSelected ? 'shadow-[inset_0_0_0_2px_var(--foreground)]' : ''}`}>
          {statusVisible && <span className={typed ? 'truncate' : 'truncate text-muted-foreground'}>{typed ? <FilmTypedText typed={typed} /> : WORK_TEXT.trackerRows[1]?.cells[4]}</span>}
        </div>
      </div>
    </section>
  )
}

export const Film2WorkSurface: FilmSurface = ({ resolved }) => (
  <div data-theme={resolved.state.theme} style={{ position: 'absolute', inset: 0 }}>
    <Film2Work frame={resolved.frame} typed={resolved.view.texts['work-tracker-status']} />
  </div>
)
