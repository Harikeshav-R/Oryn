import { BookOpen, Check, Circle, ListChecks, TriangleAlert } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { FilmSurface } from '@/app/FilmSurfaces'
import { FilmTypedText } from '@/film'
import type { Rect, TypedView } from '@/film'
import { appTabMeta } from './desktop-data'
import { anchored, at, within } from './geometry'
import {
  GUIDE_ADD,
  GUIDE_AMOUNT_RIGHT,
  GUIDE_BILL,
  GUIDE_BILL_HEADER_HEIGHT,
  GUIDE_FEE_LINE,
  GUIDE_HEADER,
  GUIDE_HUD,
  GUIDE_HUD_HEADER_HEIGHT,
  GUIDE_IDENTITY,
  GUIDE_INVOICE,
  GUIDE_INVOICE_ROWS,
  GUIDE_PO,
  GUIDE_PO_ROW,
  GUIDE_STEP,
  GUIDE_SUBTOTAL,
  GUIDE_TOTAL,
  GUIDE_WARNING,
} from './film2-guide-layout'
import { GUIDE_FRAMES, GUIDE_TEXT, guideViewAt, ramp, type GuideView } from './film2-guide-model'

/**
 * F2-SC-04 the Film 2 guidance view. Sofia Marin (Employee viewpoint, week 1) keys INV-48231 against PO-1051 in
 * NetSuite while the HUD guides her. The HUD lists one next step; before the common mistake it raises a warning:
 * the handling fee is covered by approved terms (AP-RULE-017), so it goes on its own line, never flagged as a
 * mismatch. Nothing executes here and no agent is present, so there is no cyan. Everything is a pure function of the
 * clip-local frame (`guideViewAt`) and the Kestrel document; nothing is scaled, zoomed or panned.
 */
const MONO = 'var(--font-mono)'
/** A card outline is an inset shadow, not a border: a border would shift absolutely placed children by 1 px from the authored anchor rectangles. */
const CARD = 'rounded-lg bg-surface shadow-[inset_0_0_0_1px_var(--border)]'
const abs = (x: number, y: number): CSSProperties => ({ position: 'absolute', left: x, top: y })
const faded = (style: CSSProperties, opacity: number): CSSProperties => (opacity < 1 ? { ...style, opacity } : style)

function Divider({ x, y, width }: { x: number; y: number; width: number }) {
  return <div aria-hidden="true" className="bg-border" style={{ ...abs(x, y), width, height: 1 }} />
}

/** A label at the left and an amount at the right edge of its row. */
function Line({ rect, label, value, strong = false }: { rect: Rect; label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between" style={at(rect)}>
      <span className={strong ? 'type-card' : 'type-body text-muted-foreground'}>{label}</span>
      <span className="type-card" style={{ fontFamily: MONO, fontWeight: strong ? 700 : undefined }}>{value}</span>
    </div>
  )
}

function Header() {
  return (
    <header style={at(GUIDE_HEADER)}>
      <div {...anchored('sofia-identity', within(GUIDE_HEADER, GUIDE_IDENTITY))}>
        <span aria-hidden="true" className="type-data flex items-center justify-center rounded-full bg-surface-2 font-semibold shadow-[inset_0_0_0_1px_var(--border)]" style={{ ...abs(0, 8), width: 40, height: 40 }}>{GUIDE_TEXT.initials}</span>
        <h2 className="type-section" style={{ ...abs(52, 4), margin: 0, whiteSpace: 'nowrap' }}>{GUIDE_TEXT.identity}</h2>
        <p className="type-data" style={{ ...abs(52, 34), margin: 0, color: 'var(--muted-foreground)', whiteSpace: 'nowrap' }}>{GUIDE_TEXT.viewpoint}</p>
      </div>
    </header>
  )
}

function Invoice() {
  const rows = GUIDE_INVOICE_ROWS
  return (
    <article {...anchored('guided-invoice', GUIDE_INVOICE)} aria-label="Supplier invoice" data-document="invoice" className={CARD}>
      <h2 className="type-section" style={{ ...abs(16, 16), margin: 0, whiteSpace: 'nowrap' }}>{GUIDE_TEXT.supplier}</h2>
      <p className="type-body text-muted-foreground" style={{ ...abs(16, 46), margin: 0, whiteSpace: 'nowrap' }}>{`Invoice ${GUIDE_TEXT.invoice} \u00b7 Purchase order ${GUIDE_TEXT.po}`}</p>
      <Divider x={16} y={80} width={368} />
      <Line rect={rows.subtotal} label="Subtotal" value={GUIDE_TEXT.subtotal} />
      <Line rect={rows.fee} label="Handling fee" value={GUIDE_TEXT.fee} />
      <Divider x={rows.rule.x} y={rows.rule.y} width={rows.rule.width} />
      <Line rect={rows.total} label="Total" value={GUIDE_TEXT.total} strong />
    </article>
  )
}

function PurchaseOrder() {
  return (
    <article {...anchored('guided-po', GUIDE_PO)} aria-label="Purchase order" data-document="purchase-order" className={CARD}>
      <h2 className="type-section" style={{ ...abs(16, 16), margin: 0, whiteSpace: 'nowrap' }}>{`Purchase order ${GUIDE_TEXT.po}`}</h2>
      <p className="type-body text-muted-foreground" style={{ ...abs(16, 46), margin: 0, whiteSpace: 'nowrap' }}>{GUIDE_TEXT.supplier}</p>
      <Divider x={16} y={80} width={368} />
      <Line rect={GUIDE_PO_ROW} label="PO subtotal" value={GUIDE_TEXT.poSubtotal} />
    </article>
  )
}

/** The fee as Sofia types it: the same ink caret the film uses for every typed field. */
const typedFee = (view: GuideView): TypedView => ({ target: 'handling-fee-line', text: view.fee.text, full: GUIDE_TEXT.fee, count: view.fee.text.length, selected: false, complete: view.fee.complete, caret: view.fee.caret })

function FeeLine({ view }: { view: GuideView }) {
  const state = view.feeAdded ? 'added' : view.fee.complete ? 'typed' : view.fee.text === '' ? 'empty' : 'typing'
  const placed = anchored('handling-fee-line', within(GUIDE_BILL, GUIDE_FEE_LINE))
  const lineHeight = `${GUIDE_FEE_LINE.height - 2}px`
  return (
    <div {...placed} data-line="handling-fee" data-line-state={state} className={view.feeAdded ? 'rounded-lg border bg-surface' : 'rounded-lg border border-dashed bg-background'}>
      <span className="type-card" style={{ ...abs(16, 0), lineHeight }}>Handling fee</span>
      <span className="type-card" style={{ position: 'absolute', right: GUIDE_AMOUNT_RIGHT, top: 0, lineHeight, fontFamily: MONO, whiteSpace: 'nowrap' }}>
        {view.fee.text === '' ? null : <FilmTypedText typed={typedFee(view)} />}
      </span>
      <button
        type="button"
        tabIndex={-1}
        aria-disabled={!view.addEnabled || view.feeAdded}
        data-control="add-line"
        className={`box-border inline-flex items-center justify-center whitespace-nowrap rounded-md border type-data ${view.addEnabled && !view.feeAdded ? 'border-foreground bg-surface text-foreground' : 'border-border bg-surface-2 text-muted-foreground'}`}
        style={{ ...at({ x: GUIDE_ADD.x, y: GUIDE_ADD.y - 1, width: GUIDE_ADD.width, height: GUIDE_ADD.height }) }}
      >
        {view.feeAdded ? 'Added' : 'Add'}
      </button>
    </div>
  )
}

function Total({ view, frame }: { view: GuideView; frame: number }) {
  const placed = anchored('guided-total', within(GUIDE_BILL, GUIDE_TOTAL))
  const lineHeight = `${GUIDE_TOTAL.height - 2}px`
  return (
    <div {...placed} data-total={view.total ?? 'pending'} className="rounded-lg border bg-surface">
      <span className="type-card" style={{ ...abs(16, 0), lineHeight }}>Total</span>
      {view.total === null ? (
        <span className="type-title text-muted-foreground" style={{ position: 'absolute', right: GUIDE_AMOUNT_RIGHT, top: 0, lineHeight, fontFamily: MONO }}>{'\u2014'}</span>
      ) : (
        <span className="type-title" style={faded({ position: 'absolute', right: GUIDE_AMOUNT_RIGHT, top: 0, lineHeight, fontFamily: MONO, fontWeight: 700 }, ramp(frame, GUIDE_FRAMES.add))}>{view.total}</span>
      )}
    </div>
  )
}

function Bill({ view, frame }: { view: GuideView; frame: number }) {
  const netsuite = appTabMeta('netsuite')
  return (
    <section aria-label="Vendor bill" data-document="vendor-bill" className={`overflow-hidden ${CARD}`} style={at(GUIDE_BILL)}>
      <div className="rounded-t-[7px] border-b bg-surface" style={{ ...abs(1, 1), width: GUIDE_BILL.width - 2, height: GUIDE_BILL_HEADER_HEIGHT - 1 }}>
        <img src={netsuite.mark} alt="" width={20} height={20} className="absolute h-5 w-5" style={{ left: 16, top: 10 }} />
        <span className="type-card absolute" style={{ left: 44, top: 9 }}>NetSuite</span>
        <span className="type-data absolute text-muted-foreground" style={{ right: 16, top: 11 }}>Vendor bill</span>
      </div>
      <h2 className="type-section" style={{ ...abs(16, 56), margin: 0, whiteSpace: 'nowrap' }}>{GUIDE_TEXT.invoice}</h2>
      <p className="type-body text-muted-foreground" style={{ ...abs(16, 86), margin: 0, whiteSpace: 'nowrap' }}>{`${GUIDE_TEXT.supplier} \u00b7 ${GUIDE_TEXT.po}`}</p>
      <Divider x={16} y={122} width={GUIDE_BILL.width - 32} />
      <div data-line="subtotal" className="rounded-lg border bg-surface" style={at(within(GUIDE_BILL, GUIDE_SUBTOTAL))}>
        <span className="type-card" style={{ ...abs(16, 0), lineHeight: `${GUIDE_SUBTOTAL.height - 2}px` }}>Subtotal</span>
        <span className="type-card" style={{ position: 'absolute', right: GUIDE_AMOUNT_RIGHT, top: 0, lineHeight: `${GUIDE_SUBTOTAL.height - 2}px`, fontFamily: MONO }}>{GUIDE_TEXT.subtotal}</span>
      </div>
      <FeeLine view={view} />
      <Total view={view} frame={frame} />
    </section>
  )
}

function Step({ view, frame }: { view: GuideView; frame: number }) {
  const done = view.stepDoneSince !== null
  return (
    <div data-step={done ? 'done' : 'next'} style={at(GUIDE_STEP)}>
      <p className="type-data text-muted-foreground" style={{ ...abs(0, 0), margin: 0 }}>Next step</p>
      <span aria-hidden="true" style={{ ...abs(0, 28), width: 20, height: 20 }}>{done ? <Check size={20} strokeWidth={2.5} /> : <Circle size={20} />}</span>
      <p className="type-card" style={{ ...abs(28, 26), width: 268, margin: 0 }}>{GUIDE_TEXT.step}</p>
      {done && <p data-step-state="done" className="type-data text-muted-foreground" style={faded({ ...abs(28, 68), margin: 0 }, ramp(frame, GUIDE_FRAMES.add))}>Done</p>}
    </div>
  )
}

/** The warning card: the outer box is the fixed anchor rectangle; the inner layer carries the entry (opacity and a 10 px settle), so the sampled rectangle never moves. */
function Warning({ view }: { view: GuideView }) {
  const placed = anchored('handling-fee-warning', within(GUIDE_HUD, GUIDE_WARNING), view.warning !== 'hidden')
  const progress = view.warningProgress
  const layer: CSSProperties = { ...abs(0, progress < 1 ? Math.round((1 - progress) * 1000) / 100 : 0), width: GUIDE_WARNING.width, height: GUIDE_WARNING.height, ...(progress < 1 ? { opacity: progress } : {}) }
  if (view.warning === 'hidden') return <div {...placed} data-warning="hidden" />
  return (
    <div {...placed} role="status" data-warning={view.warning} className="rounded-lg bg-surface shadow-[inset_0_0_0_1px_var(--foreground)]">
      <div style={layer}>
        <TriangleAlert aria-hidden="true" size={18} style={abs(16, 16)} />
        <p className="type-body font-medium" style={{ ...abs(44, 14), width: 236, margin: 0 }}>{GUIDE_TEXT.warning}</p>
        <p className="type-body flex items-center gap-2 font-medium" style={{ ...abs(16, 124), margin: 0, whiteSpace: 'nowrap', fontSize: 13 }}>
          <BookOpen aria-hidden="true" size={16} style={{ flex: 'none' }} />
          <span data-rule="">{GUIDE_TEXT.rule}</span>
        </p>
        <Divider x={16} y={160} width={GUIDE_WARNING.width - 32} />
        <p className="type-body" style={{ ...abs(16, 172), width: GUIDE_WARNING.width - 32, margin: 0, textWrap: 'balance' }}>{GUIDE_TEXT.equation}</p>
      </div>
    </div>
  )
}

function Hud({ view, frame }: { view: GuideView; frame: number }) {
  return (
    <aside {...anchored('guidance-hud', GUIDE_HUD)} aria-label={`Guidance for ${GUIDE_TEXT.identity}`} className={CARD}>
      <ListChecks aria-hidden="true" size={20} style={abs(16, 14)} />
      <h2 className="type-card" style={{ ...abs(44, 13), margin: 0 }}>Guidance</h2>
      <span className="type-data text-muted-foreground" style={{ position: 'absolute', right: 16, top: 15 }}>{GUIDE_TEXT.tenure}</span>
      <Divider x={0} y={GUIDE_HUD_HEADER_HEIGHT} width={GUIDE_HUD.width} />
      <Step view={view} frame={frame} />
      <Warning view={view} />
    </aside>
  )
}

export function Film2Guide({ frame }: { frame: number }) {
  const view = guideViewAt(frame)
  return (
    <section aria-label="Guidance" data-screen="film2-guide" className="overflow-hidden bg-background text-foreground" style={{ position: 'absolute', left: 0, top: 0, width: 1280, height: 720 }}>
      <Header />
      <Invoice />
      <PurchaseOrder />
      <Bill view={view} frame={frame} />
      <Hud view={view} frame={frame} />
    </section>
  )
}

export const Film2GuideSurface: FilmSurface = ({ resolved }) => (
  <div data-theme={resolved.state.theme} style={{ position: 'absolute', inset: 0 }}>
    <Film2Guide frame={resolved.frame} />
  </div>
)
