import { Bell } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import type { FilmSurface } from '@/app/FilmSurfaces'
import { OrbitNode } from '@/components/domain/orbit'
import { formatCents, JOB_NAME } from '@/data/invoices'
import { EVIDENCE_LABELS, FILM2_STATUS, JOB_0118_ID, type Film2Case } from '@/data/job-0118'
import type { Rect } from '@/film'
import { anchored, at, within } from './geometry'
import {
  VERIFY_BILL,
  VERIFY_CASE,
  VERIFY_CASE_HEADER_HEIGHT,
  VERIFY_HEADER,
  VERIFY_HOLD_ACTION,
  VERIFY_HOLD_NOTE,
  VERIFY_LIST,
  VERIFY_LIST_ROW_HEIGHT,
  VERIFY_LIST_TITLE_HEIGHT,
  VERIFY_NOT_VERIFIED,
  VERIFY_NOTIFICATION,
  VERIFY_OUTCOME_VERIFIED,
  VERIFY_PENDING_STATUS,
  VERIFY_RING,
  VERIFY_ROW_LABEL_WIDTH,
  VERIFY_ROW_VALUE_X,
  VERIFY_SCHEDULE,
  VERIFY_STATUS_LABEL,
  VERIFY_TALLY,
  VERIFY_TALLY_CELL_HEIGHT,
  VERIFY_TALLY_CELL_WIDTH,
  VERIFY_TALLY_CELL_X,
  VERIFY_TALLY_CELL_Y,
  VERIFY_TALLY_TITLE,
} from './film2-verify-layout'
import { batchTally, fadeIn, VERIFY_FRAMES, VERIFY_LIST_CASES, VERIFY_READBACK_END, verifyViewAt, type EvidenceView, type VerifyView } from './film2-verify-model'

/**
 * F2-SC-03 the Film 2 verification view. Oryn reads the NetSuite bill record and the Payment schedule back
 * for each invoice; the status is stamped from that evidence and never before it (C-26: a click or a banner
 * is not proof). Cyan marks only the ring while Oryn is reading back. Everything is a pure function of the
 * clip-local frame (`verifyViewAt`) and the JOB-0118 cases; nothing is scaled, zoomed or panned.
 */
const MONO = 'var(--font-mono)'
/** The card outline is an inset shadow, not a border: a border would shift its absolutely placed children by 1 px from the authored anchor rectangles. */
const INSET_CARD = 'rounded-lg bg-surface shadow-[inset_0_0_0_1px_var(--border)]'
const NOT_YET_VERIFIED = 'Submitted \u00b7 Not yet verified'

const glyph = (kind: keyof typeof FILM2_STATUS): ReactNode => (
  <span aria-hidden="true" data-glyph={kind} className="inline-block text-center" style={{ width: 22 }}>{FILM2_STATUS[kind].glyph}</span>
)
const faded = (style: CSSProperties, opacity: number): CSSProperties => (opacity < 1 ? { ...style, opacity } : style)

function Header() {
  return (
    <header style={at(VERIFY_HEADER)}>
      <h2 className="type-section" style={{ position: 'absolute', left: 0, top: 4, margin: 0 }}>{`${JOB_0118_ID} \u00b7 Verification`}</h2>
      <p className="type-data" style={{ position: 'absolute', left: 0, top: 34, margin: 0, color: 'var(--muted-foreground)' }}>{JOB_NAME}</p>
    </header>
  )
}

function CaseList({ selected }: { selected: string }) {
  return (
    <section aria-label="Invoices" className="rounded-lg border bg-surface" style={{ ...at(VERIFY_LIST), overflow: 'hidden' }}>
      <h3 className="type-micro border-b text-muted-foreground" style={{ position: 'absolute', left: 0, top: 0, width: VERIFY_LIST.width, height: VERIFY_LIST_TITLE_HEIGHT, boxSizing: 'border-box', margin: 0, padding: '12px 16px 0' }}>Invoices</h3>
      <ol style={{ position: 'absolute', left: 0, top: VERIFY_LIST_TITLE_HEIGHT, width: VERIFY_LIST.width, margin: 0, padding: 0, listStyle: 'none' }}>
        {VERIFY_LIST_CASES.map((item, index) => {
          const current = item.invoice === selected
          return (
            <li key={item.invoice} data-case={item.invoice} aria-current={current ? 'true' : undefined} className={current ? 'bg-surface-2' : undefined} style={{ position: 'absolute', left: 0, top: index * VERIFY_LIST_ROW_HEIGHT, width: VERIFY_LIST.width, height: VERIFY_LIST_ROW_HEIGHT, boxSizing: 'border-box' }}>
              {current && <span aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, width: 3, height: VERIFY_LIST_ROW_HEIGHT, background: 'var(--foreground)' }} />}
              <span className="type-card" style={{ position: 'absolute', left: 16, top: 7 }}>{item.invoice}</span>
              <span className="type-data" style={{ position: 'absolute', right: 16, top: 9 }}>{formatCents(item.amountCents)}</span>
              <span className="type-data truncate text-muted-foreground" style={{ position: 'absolute', left: 16, top: 30, width: VERIFY_LIST.width - 32 }}>{item.supplier}</span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

/** Oryn's ring: cyan while the readback runs, dark when it ends. The label names the state in words, so colour is never the only cue. */
function Readback({ frame, running }: { frame: number; running: boolean }) {
  const ring = within(VERIFY_CASE, VERIFY_RING)
  return (
    <div data-readback={running ? 'running' : 'complete'}>
      <span className="type-body" style={{ position: 'absolute', right: VERIFY_CASE.width - ring.x + 10, top: ring.y, height: ring.height, lineHeight: `${ring.height}px`, whiteSpace: 'nowrap' }}>
        {running ? 'Oryn is reading back' : 'Readback complete'}
      </span>
      <div style={at(ring)}>
        <OrbitNode frame={Math.min(frame, VERIFY_READBACK_END)} running={running} size={ring.width} decorative className={running ? 'text-arc-mark' : 'text-foreground'} />
      </div>
    </div>
  )
}

function EvidenceRow({ name, rect, label, view, frame }: { name: string; rect: Rect; label: string; view: EvidenceView; frame: number }) {
  const filled = view.state !== 'empty'
  const opacity = view.state === 'found' ? fadeIn(frame, view.since) : 1
  return (
    <div {...anchored(name, within(VERIFY_CASE, rect))} data-evidence={view.state} className={filled ? 'rounded-lg border bg-background' : 'rounded-lg border border-dashed bg-background'}>
      <span className="type-card" style={{ position: 'absolute', left: 16, top: 0, width: VERIFY_ROW_LABEL_WIDTH, lineHeight: `${rect.height - 2}px` }}>{label}</span>
      {view.state === 'found' && (
        <>
          <span className="type-card" style={faded({ position: 'absolute', left: VERIFY_ROW_VALUE_X, top: 0, lineHeight: `${rect.height - 2}px`, fontFamily: MONO }, opacity)}>{view.id}</span>
          <span className="type-data text-muted-foreground" style={faded({ position: 'absolute', right: 16, top: 0, lineHeight: `${rect.height - 2}px` }, opacity)}>Found</span>
        </>
      )}
      {view.state === 'missing' && (
        <span className="type-card" style={faded({ position: 'absolute', left: VERIFY_ROW_VALUE_X, top: 0, lineHeight: `${rect.height - 2}px` }, opacity)}>{EVIDENCE_LABELS.missing}</span>
      )}
    </div>
  )
}

/** One status cell: glyph plus label, on screen only in its own state. The anchored element is the cell itself, so a hidden state reports hidden. */
function StatusCell({ name, rect, kind, visible, opacity }: { name: string; rect: Rect; kind: keyof typeof FILM2_STATUS; visible: boolean; opacity: number }) {
  const placed = anchored(name, within(VERIFY_CASE, rect), visible)
  return (
    <div {...placed} style={faded(placed.style, opacity)} data-status={kind} className="type-section flex items-center whitespace-nowrap">
      {glyph(kind)}{FILM2_STATUS[kind].label}
    </div>
  )
}

function StatusCells({ view, frame }: { view: VerifyView; frame: number }) {
  const opacity = view.statusSince === null ? 1 : fadeIn(frame, view.statusSince)
  const hidden: CSSProperties = { display: 'none' }
  return (
    <>
      <span className="type-card text-muted-foreground" style={{ ...at(within(VERIFY_CASE, VERIFY_STATUS_LABEL)), lineHeight: `${VERIFY_STATUS_LABEL.height}px` }}>Status</span>
      <div data-status="pending" className="type-card flex items-center text-muted-foreground" style={{ ...at(within(VERIFY_CASE, VERIFY_PENDING_STATUS)), ...(view.status === 'pending' ? {} : hidden) }}>{NOT_YET_VERIFIED}</div>
      <StatusCell name="outcome-verified" rect={VERIFY_OUTCOME_VERIFIED} kind="verified" visible={view.status === 'verified'} opacity={opacity} />
      <StatusCell name="not-verified" rect={VERIFY_NOT_VERIFIED} kind="not-verified" visible={view.status === 'not-verified'} opacity={opacity} />
      <StatusCell name="hold-action" rect={VERIFY_HOLD_ACTION} kind="held" visible={view.status === 'held'} opacity={opacity} />
      <span data-hold-note="" className="type-body flex items-center whitespace-nowrap text-muted-foreground" style={faded({ ...at(within(VERIFY_CASE, VERIFY_HOLD_NOTE)), ...(view.status === 'held' ? {} : hidden) }, opacity)}>
        {`Operational hold \u00b7 ${FILM2_STATUS['not-verified'].label}`}
      </span>
    </>
  )
}

function CaseCard({ view, frame }: { view: VerifyView; frame: number }) {
  const { item } = view
  return (
    <article {...anchored('verification-case', VERIFY_CASE)} aria-label={`Verification of ${item.invoice}`} data-case={item.invoice} className={INSET_CARD}>
      <h3 className="type-section" style={{ position: 'absolute', left: 16, top: 12, margin: 0 }}>{item.invoice}</h3>
      <p className="type-body text-muted-foreground" style={{ position: 'absolute', left: 16, top: 40, margin: 0, whiteSpace: 'nowrap' }}>
        {`${item.supplier} \u00b7 ${item.po ?? 'No PO'} \u00b7 ${formatCents(item.amountCents)}`}
      </p>
      <Readback frame={frame} running={view.readingBack} />
      <div aria-hidden="true" className="bg-border" style={{ position: 'absolute', left: 0, top: VERIFY_CASE_HEADER_HEIGHT, width: VERIFY_CASE.width, height: 1 }} />
      <EvidenceRow name="bill-record-evidence" rect={VERIFY_BILL} label={EVIDENCE_LABELS.bill} view={view.bill} frame={frame} />
      <EvidenceRow name="payment-schedule-evidence" rect={VERIFY_SCHEDULE} label={EVIDENCE_LABELS.schedule} view={view.schedule} frame={frame} />
      <div aria-hidden="true" className="bg-border" style={{ position: 'absolute', left: 0, top: VERIFY_STATUS_LABEL.y - VERIFY_CASE.y - 12, width: VERIFY_CASE.width, height: 1 }} />
      <StatusCells view={view} frame={frame} />
    </article>
  )
}

function Notification({ item, since, frame }: { item: Film2Case; since: number | null; frame: number }) {
  const placed = anchored('priya-notification', VERIFY_NOTIFICATION, since !== null)
  return (
    <div {...placed} role="status" className="rounded-lg border bg-surface" style={faded(placed.style, since === null ? 1 : fadeIn(frame, since))}>
      <Bell aria-hidden="true" size={20} style={{ position: 'absolute', left: 16, top: 15 }} />
      <span className="type-card" style={{ position: 'absolute', left: 48, top: 0, lineHeight: `${VERIFY_NOTIFICATION.height - 2}px` }}>{item.notification ?? ''}</span>
      <span className="type-data text-muted-foreground" style={{ position: 'absolute', right: 16, top: 0, lineHeight: `${VERIFY_NOTIFICATION.height - 2}px` }}>{`${item.invoice} \u00b7 ${item.supplier}`}</span>
    </div>
  )
}

const TALLY_CELLS = [
  { key: 'verified', kind: 'verified' },
  { key: 'held', kind: 'held' },
  { key: 'escalated', kind: 'escalated' },
  { key: 'notVerified', kind: 'not-verified' },
] as const

function Tally({ view, frame }: { view: VerifyView; frame: number }) {
  const tally = batchTally()
  const shown = view.tally !== 'hidden'
  const landed = view.tally === 'landed'
  const placed = anchored('batch-tally', VERIFY_TALLY, shown)
  const counts = faded({}, landed ? fadeIn(frame, VERIFY_FRAMES.tallyLands) : 1)
  return (
    <section {...placed} aria-label="Batch result" data-tally={view.tally} className={INSET_CARD} style={faded(placed.style, shown ? fadeIn(frame, VERIFY_FRAMES.tallyOpen) : 1)}>
      <h3 className="type-card" style={{ ...at(VERIFY_TALLY_TITLE), margin: 0, lineHeight: '24px' }}>{`Batch result \u00b7 ${JOB_0118_ID}`}</h3>
      {landed && (
        <p className="type-data text-muted-foreground" style={{ position: 'absolute', right: 16, top: 8, margin: 0, lineHeight: '24px', ...counts }}>
          {`${tally.verified} + ${tally.held} + ${tally.escalated} + ${tally.notVerified} = ${tally.total} invoices`}
        </p>
      )}
      <dl style={{ margin: 0 }}>
        {TALLY_CELLS.map((cell, index) => (
          <div key={cell.key} data-count={cell.key} className="rounded border bg-background" style={{ position: 'absolute', left: VERIFY_TALLY_CELL_X[index], top: VERIFY_TALLY_CELL_Y, width: VERIFY_TALLY_CELL_WIDTH, height: VERIFY_TALLY_CELL_HEIGHT, boxSizing: 'border-box' }}>
            <dd className="type-title" style={{ position: 'absolute', left: 12, top: 0, margin: 0, lineHeight: '34px', fontFamily: MONO, ...(landed ? counts : { color: 'var(--muted-foreground)' }) }}>{landed ? tally[cell.key] : '\u2014'}</dd>
            <dt className="type-data" style={{ position: 'absolute', left: 12, top: 34, width: VERIFY_TALLY_CELL_WIDTH - 24, margin: 0, lineHeight: '16px' }}>
              {glyph(cell.kind)}{FILM2_STATUS[cell.kind].label}
            </dt>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function Film2Verify({ frame }: { frame: number }) {
  const view = verifyViewAt(frame)
  return (
    <section aria-label="Verification" data-screen="film2-verify" className="overflow-hidden bg-background text-foreground" style={{ position: 'absolute', left: 0, top: 0, width: 1280, height: 720 }}>
      <Header />
      <CaseList selected={view.item.invoice} />
      <CaseCard view={view} frame={frame} />
      <Notification item={view.item} since={view.notifiedSince} frame={frame} />
      <Tally view={view} frame={frame} />
    </section>
  )
}

export const Film2VerifySurface: FilmSurface = ({ resolved }) => (
  <div data-theme={resolved.state.theme} style={{ position: 'absolute', inset: 0 }}>
    <Film2Verify frame={resolved.frame} />
  </div>
)
