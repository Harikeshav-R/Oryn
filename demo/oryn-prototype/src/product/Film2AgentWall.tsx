import type { CSSProperties, ReactNode } from 'react'
import type { FilmSurface } from '@/app/FilmSurfaces'
import { AgentCursor } from '@/components/domain/agent-cursor'
import { AgentLogPanel } from '@/components/domain/agent-log-panel'
import { FILM2_INCIDENT } from '@/data/film2'
import { formatCents, JOB_NAME } from '@/data/invoices'
import { FILM2_STATUS, JOB_0118_CASES, JOB_0118_ID } from '@/data/job-0118'
import type { Rect } from '@/film'
import { filmAnchor } from './contract'
import { appTabMeta } from './desktop-data'
import { FILM2_DETAIL_ANCHORS } from './film2-detail-layout'
import { FILM2_DETAIL_SEAM, FILM2_DETAIL_SEAM_CURSOR } from './film2-detail-model'
import { Film2AgentDetailWindow } from './Film2AgentDetail'
import {
  WALL_COUNTERS,
  WALL_CURSOR_SCALE,
  WALL_GRID,
  WALL_HEADER,
  WALL_HELD_TILE,
  WALL_SEAM_STAMP,
  WALL_TILE_CALLOUT,
  WALL_TILE_FIELD,
  WALL_TILE_HEIGHT,
  WALL_TILE_LABEL_WIDTH,
  WALL_TILE_LOG,
  WALL_TILE_ROWS,
  WALL_TILE_SEAM_SCALE,
  WALL_TILE_STATUS,
  WALL_TILE_SUBMIT,
  WALL_TILE_TITLE_HEIGHT,
  WALL_TILE_WIDTH,
  wallCursorSide,
  wallTileAnchor,
  wallTileRect,
} from './film2-wall-layout'
import {
  WALL_SEAM_VERIFIED_FRAME,
  WALL_TILE_PLANS,
  wallCountersAt,
  wallTileViewAt,
  type WallCounters,
  type WallTilePlan,
} from './film2-wall-model'

/**
 * F2-SC-02 the Film 2 agent wall: a 4x3 grid of agent windows under the `JOB-0118 · 214 invoices`
 * header and its four counters. A pure function of the wall clip's local frame; nothing here moves
 * a tile, it only shows or hides content, so every anchor rectangle is constant. Tile 1 is the
 * detail window itself, scaled; tiles 2 to 12 are miniature Gmail and NetSuite windows with their own
 * cursor and three-line Agent log. Cyan appears only on a cursor whose agent is executing.
 */
const MONO = 'var(--font-mono)'
const SUBMITTED = 'Submitted \u00b7 Not yet verified'

const place = (rect: Rect): CSSProperties => ({ position: 'absolute', left: rect.x, top: rect.y, width: rect.width, height: rect.height })
const text9: CSSProperties = { fontFamily: MONO, fontSize: 9, lineHeight: '14px', fontWeight: 500, whiteSpace: 'nowrap' }
const stamp = (kind: keyof typeof FILM2_STATUS): string => `${FILM2_STATUS[kind].glyph} ${FILM2_STATUS[kind].label}`

/** Tile `tile` inside the grid container: the container sits at the grid's origin, so tile rectangles stay the absolute canvas ones. */
function tileStyle(tile: number): CSSProperties {
  const rect = wallTileRect(tile)
  return {
    position: 'absolute', left: rect.x - WALL_GRID.x, top: rect.y - WALL_GRID.y, width: rect.width, height: rect.height,
    overflow: 'hidden', outline: '1px solid var(--border)', background: 'var(--background)',
  }
}

// The hover outline the film overlay draws on `submit-bill` at detail frame 719: 2 px neutral ink, 4 px radius, drawn outside the target.
const SEAM_OUTLINE = { width: 2, radius: 4 } as const

/**
 * Tile 1 at wall frame 0 is detail frame 719: the same `Film2AgentDetailWindow` from `FILM2_DETAIL_SEAM`,
 * plus what the film overlay layer draws over it (the neutral hover outline on Submit and the idle ink agent
 * cursor), scaled uniformly into the tile and clipped to it, exactly as the stage scales the detail wrapper.
 */
function Film2WallSeamTile({ frame }: { frame: number }) {
  const target = FILM2_DETAIL_ANCHORS['submit-bill'] as Rect
  const { width, radius } = SEAM_OUTLINE
  const cursor = FILM2_DETAIL_SEAM_CURSOR
  return (
    <div data-wall-tile="01" {...filmAnchor(wallTileAnchor(1))} style={tileStyle(1)}>
      <div data-wall-seam="" style={{ position: 'absolute', left: 0, top: 0, width: 1280, height: 720, transform: `scale(${WALL_TILE_SEAM_SCALE})`, transformOrigin: '0 0' }}>
        <Film2AgentDetailWindow model={FILM2_DETAIL_SEAM} />
        <div aria-hidden="true" data-wall-seam-overlay="" style={{ position: 'absolute', left: 0, top: 0, width: 1280, height: 720, overflow: 'hidden', pointerEvents: 'none' }}>
          <div data-wall-seam-outline="hover" style={{ position: 'absolute', inset: 0, opacity: 1, zIndex: 20 }}>
            <div style={{ position: 'absolute', left: target.x - width, top: target.y - width, width: target.width + width * 2, height: target.height + width * 2, boxSizing: 'border-box', border: `${width}px solid var(--signal)`, borderRadius: radius + width }} />
          </div>
          <AgentCursor x={cursor.x} y={cursor.y} executing={cursor.executing} phase={cursor.phase} alpha={cursor.alpha} pressScale={cursor.pressScale} filmCursor={false} />
        </div>
      </div>
      {frame >= WALL_SEAM_VERIFIED_FRAME && (
        <div data-wall-stamp="verified" style={{ ...place(WALL_SEAM_STAMP), ...text9, boxSizing: 'border-box', padding: '0 4px', border: '1px solid var(--border)', borderRadius: 3, background: 'var(--background)' }}>
          {stamp('verified')}
        </div>
      )}
    </div>
  )
}

function Row({ y, label, value, bold = false }: { y: number; label: string; value: string; bold?: boolean }) {
  return (
    <div style={{ position: 'absolute', left: 8, top: y, width: WALL_TILE_WIDTH - 16, height: 14, display: 'flex', alignItems: 'center', ...text9 }}>
      <span style={{ width: WALL_TILE_LABEL_WIDTH, color: 'var(--muted-foreground)' }}>{label}</span>
      <span style={{ fontWeight: bold ? 700 : 500, overflow: 'hidden', textOverflow: 'ellipsis' }}>{value}</span>
    </div>
  )
}

function Field({ rect, children }: { rect: Rect; children: string }) {
  return (
    <div style={{ ...place(rect), boxSizing: 'border-box', padding: '0 4px', display: 'flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: 3, background: 'var(--surface)', ...text9, fontWeight: 600 }}>
      {children}
    </div>
  )
}

function TileBody({ plan, frame }: { plan: WallTilePlan; frame: number }) {
  const view = wallTileViewAt(plan, frame)
  const { item } = plan
  const rows = WALL_TILE_ROWS
  if (view.pane === 'email') {
    return (
      <>
        <Row y={rows[0]} label="Invoice" value={item.invoice} bold />
        <Row y={rows[1]} label="From" value={item.supplier} />
        <Row y={rows[2]} label="Total" value={formatCents(item.amountCents)} bold />
        <Row y={rows[3]} label="PO" value={item.po ?? '\u2014'} />
      </>
    )
  }
  if (view.pane === 'po') {
    return (
      <>
        <Row y={rows[0]} label="PO" value={item.po ?? '\u2014'} bold />
        {item.po === null ? <Row y={rows[1]} label="Status" value="Missing Purchase Order" /> : <Row y={rows[1]} label="Supplier" value={item.supplier} />}
        {item.poAmountCents != null && <Row y={rows[2]} label="PO total" value={formatCents(item.poAmountCents)} bold />}
        {plan.kind === 'escalated' && view.settled && <div style={{ ...place(WALL_TILE_STATUS), ...text9, fontWeight: 700 }}>{stamp('escalated')}</div>}
      </>
    )
  }
  const held = plan.kind === 'held' && view.settled
  const status = view.settled && plan.kind === 'verified' ? stamp('verified') : view.submitted ? SUBMITTED : ''
  return (
    <>
      <span style={{ position: 'absolute', left: 8, top: WALL_TILE_FIELD.reference.y, ...text9, color: 'var(--muted-foreground)' }}>{FILM2_INCIDENT.oldField}</span>
      <Field rect={WALL_TILE_FIELD.reference}>{view.reference}</Field>
      <span style={{ position: 'absolute', left: 8, top: WALL_TILE_FIELD.amount.y, ...text9, color: 'var(--muted-foreground)' }}>Amount</span>
      <Field rect={WALL_TILE_FIELD.amount}>{view.amount}</Field>
      {!held && <div style={{ ...place(WALL_TILE_STATUS), ...text9, fontWeight: 700 }}>{status}</div>}
      {!held && <div style={{ ...place(WALL_TILE_SUBMIT), boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--foreground)', borderRadius: 3, ...text9, ...(view.submitted ? { background: 'var(--foreground)', color: 'var(--background)' } : { background: 'var(--surface-2)', color: 'var(--muted-foreground)' }) }}>Submit</div>}
      {held && (
        <div data-wall-callout="amount" style={{ ...place(WALL_TILE_CALLOUT), boxSizing: 'border-box', padding: '1px 8px', border: '1px solid var(--foreground)', borderRadius: 4, background: 'var(--surface)', ...text9, fontSize: 10, lineHeight: '12px', fontWeight: 700 }}>
          <div>{`Invoice  ${formatCents(item.amountCents)}`}</div>
          <div>{`${item.po}  ${formatCents(item.poAmountCents ?? 0)}`}</div>
        </div>
      )}
    </>
  )
}

function Film2WallTile({ plan, frame }: { plan: WallTilePlan; frame: number }) {
  const view = wallTileViewAt(plan, frame)
  const app = appTabMeta(view.pane === 'email' ? 'gmail' : 'netsuite')
  const cursor = view.cursor
  const held = plan.tile === WALL_HELD_TILE && view.settled
  return (
    <div data-wall-tile={String(plan.tile).padStart(2, '0')} {...filmAnchor(wallTileAnchor(plan.tile))} style={tileStyle(plan.tile)}>
      <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, width: WALL_TILE_WIDTH, height: WALL_TILE_TITLE_HEIGHT, boxSizing: 'border-box', borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
        <img src={app.mark} alt="" width={11} height={11} style={{ position: 'absolute', left: 6, top: 3 }} />
        <span style={{ position: 'absolute', left: 22, top: 0, ...text9, lineHeight: '17px', fontWeight: 600 }}>{app.title}</span>
        <span style={{ position: 'absolute', right: 6, top: 0, ...text9, lineHeight: '17px', color: 'var(--muted-foreground)' }}>{plan.item.invoice}</span>
      </div>
      <TileBody plan={plan} frame={frame} />
      <AgentLogPanel entries={plan.log} frame={frame} variant="compact" rect={WALL_TILE_LOG} />
      <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: WALL_TILE_LOG.y, width: WALL_TILE_WIDTH, height: 1, background: 'var(--border)' }} />
      {cursor && (
        <AgentCursor x={cursor.x} y={cursor.y} executing={cursor.executing} phase="hover" alpha={cursor.alpha} pressScale={cursor.pressScale} scale={WALL_CURSOR_SCALE} side={wallCursorSide(cursor.x)} filmCursor={false} />
      )}
      {plan.tile === WALL_HELD_TILE && (
        <div {...filmAnchor('wall-tile-10-held')} aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, width: WALL_TILE_WIDTH, height: WALL_TILE_HEIGHT, pointerEvents: 'none', boxShadow: 'inset 0 0 0 1px var(--foreground)', zIndex: 80, ...(held ? {} : { display: 'none' }) }} />
      )}
    </div>
  )
}

const COUNTER_CELLS = [
  { key: 'processed', anchor: 'counter-processed', label: 'Processed', glyph: '' },
  { key: 'verified', anchor: 'counter-verified', label: FILM2_STATUS.verified.label, glyph: FILM2_STATUS.verified.glyph },
  { key: 'held', anchor: 'counter-held', label: FILM2_STATUS.held.label, glyph: FILM2_STATUS.held.glyph },
  { key: 'escalated', anchor: 'counter-escalated', label: FILM2_STATUS.escalated.label, glyph: FILM2_STATUS.escalated.glyph },
] as const

function Counter({ cell, counters }: { cell: (typeof COUNTER_CELLS)[number]; counters: WallCounters }) {
  const rect = WALL_COUNTERS[cell.key]
  return (
    <div {...filmAnchor(cell.anchor)} data-counter={cell.key} style={{ position: 'absolute', left: rect.x - WALL_HEADER.x, top: 0, width: rect.width, height: rect.height, boxSizing: 'border-box', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface)' }}>
      <dt className="type-micro" style={{ position: 'absolute', left: 12, top: 6 }}>
        {cell.glyph && <span aria-hidden="true" style={{ marginRight: 6, color: 'var(--muted-foreground)' }}>{cell.glyph}</span>}
        {cell.label}
      </dt>
      <dd className="type-title" style={{ position: 'absolute', left: 12, top: 20, margin: 0, lineHeight: '30px', fontFamily: MONO, fontVariantNumeric: 'tabular-nums' }}>{counters[cell.key]}</dd>
    </div>
  )
}

function Header({ counters }: { counters: WallCounters }): ReactNode {
  return (
    <header {...filmAnchor('job-header')} style={place(WALL_HEADER)}>
      <h2 className="type-section" style={{ position: 'absolute', left: 0, top: 4, margin: 0 }}>{`${JOB_0118_ID} \u00b7 ${JOB_0118_CASES.length} invoices`}</h2>
      <p className="type-data" style={{ position: 'absolute', left: 0, top: 34, margin: 0, color: 'var(--muted-foreground)' }}>{JOB_NAME}</p>
      <dl style={{ margin: 0 }}>
        {COUNTER_CELLS.map((cell) => <Counter key={cell.key} cell={cell} counters={counters} />)}
      </dl>
    </header>
  )
}

export function Film2AgentWall({ frame }: { frame: number }) {
  return (
    <section aria-label="Agent wall" data-screen="film2-agent-wall" className="overflow-hidden bg-background text-foreground" style={{ position: 'absolute', left: 0, top: 0, width: 1280, height: 720 }}>
      <Header counters={wallCountersAt(frame)} />
      <div {...filmAnchor('agent-wall')} style={place(WALL_GRID)}>
        <Film2WallSeamTile frame={frame} />
        {WALL_TILE_PLANS.map((plan) => <Film2WallTile key={plan.tile} plan={plan} frame={frame} />)}
      </div>
    </section>
  )
}

export const Film2AgentWallSurface: FilmSurface = ({ resolved }) => (
  <div data-theme={resolved.state.theme} style={{ position: 'absolute', inset: 0 }}>
    <Film2AgentWall frame={resolved.frame} />
  </div>
)
