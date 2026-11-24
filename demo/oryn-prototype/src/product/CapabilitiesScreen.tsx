import { Check } from 'lucide-react'
import gmail from '@/assets/marks/gmail.svg'
import netsuite from '@/assets/marks/netsuite-favicon.png'
import sheets from '@/assets/marks/google-sheets.svg'
import slack from '@/assets/marks/slack.svg'
import zoom from '@/assets/marks/zoom.svg'
import hubspot from '@/assets/marks/hubspot.svg'
import chrome from '@/assets/marks/chrome.svg'
import salesforce from '@/assets/marks/salesforce.svg'
import outlook from '@/assets/marks/outlook.svg'
import excel from '@/assets/marks/excel.svg'
import teams from '@/assets/marks/teams.svg'
import meet from '@/assets/marks/meet.svg'
import edge from '@/assets/marks/edge.svg'
import { CAPABILITY_COLUMNS, CAPABILITY_MATRIX, OTHER_APPLICATIONS } from '@/data/capabilities'
import type { CapabilityApplication, CapabilityRow } from '@/data/capabilities'
import type { Rect } from '@/film'
import type { CapabilityCell } from '@/state'
import { act, motionProgress, progressSince } from './contract'
import type { FilmContext, ProductProps } from './contract'
import { capabilityAccess, capabilityAvailability } from './capabilities'
import { CAPABILITY_ANCHORS, CAPABILITY_ANCHOR_RECTS as R } from './capabilities-layout'
import type { CapabilityAnchor } from './capabilities-layout'
import { anchored, at, within } from './geometry'
import { HiddenAnchors } from './settings-frame'

const marks: Readonly<Record<string, string>> = { Gmail: gmail, NetSuite: netsuite, 'Google Sheets': sheets, Slack: slack, Zoom: zoom, HubSpot: hubspot, Chrome: chrome, Salesforce: salesforce, Outlook: outlook, Excel: excel, Teams: teams, Meet: meet, Edge: edge }
const rowNames: Readonly<Record<CapabilityApplication, CapabilityAnchor>> = { Gmail: 'cap-row-gmail', NetSuite: 'cap-row-netsuite', 'Google Sheets': 'cap-row-google-sheets', Slack: 'cap-row-slack', Zoom: 'cap-row-zoom', HubSpot: 'cap-row-hubspot', Chrome: 'cap-row-chrome' }

/** H-129: the rows assemble top to bottom, 70 ms (2 frames) apart, each over 150 ms (5 frames); the marks strip follows. */
const ROW_STAGGER_FRAMES = 2
const ROW_FRAMES = 5
const ROW_RISE = 8
const EXTRAS_DELAY_FRAMES = 14
/** H-131: the rows scroll up 80 px over 600 ms (18 frames) inside the panel; the column headers stay. */
const SCROLL_FRAMES = 18
const SCROLL_DISTANCE = 80
/** Scrolled, the top 26 px of the viewport (the row cut by the headers) are clear and the rows fade back in by 30 px. */
const EDGE_CLEAR = 26
const EDGE_FADE = 30
const VIEWPORT: Rect = { x: 280, y: 198, width: 920, height: 398 }
const ROW_ANCHORS: readonly CapabilityAnchor[] = [...Object.values(rowNames), 'cap-cell-gmail-observe']

/** The clip frame the matrix first showed: the screen opened on it, or it was switched to from the tiles. */
function matrixShownAt(film: FilmContext | undefined): number | null {
  if (!film) return null
  const opened = film.lastApplied('OPEN_SCREEN')
  const switched = film.firstApplied?.((action) => action.type === 'SET_CAPABILITY_VIEW' && action.view === 'matrix') ?? null
  return opened === null ? switched : switched === null ? opened : Math.max(opened, switched)
}

interface RowProps {
  readonly props: ProductProps
  readonly row: CapabilityRow
  readonly rowIndex: number
  readonly selected: CapabilityCell | null
  /** Rest view: the anchored elements at their authored boxes. Scrolled view: unanchored copies placed inside the viewport. */
  readonly origin: Rect | null
  readonly shown: boolean
  readonly entry: number
}

/** One matrix row: the application label and its five cells. The drawn surface sits inside its box, so the box (the anchor) never moves. */
function MatrixRow({ props, row, rowIndex, selected, origin, shown, entry }: RowProps) {
  const place = (rect: Rect) => at(origin ? within(origin, rect) : rect)
  const motion = entry < 1 ? { opacity: entry, transform: `translateY(${(ROW_RISE * (1 - entry)).toFixed(3)}px)` } : undefined
  const label = origin ? { style: place(R[rowNames[row.application]]) } : anchored(rowNames[row.application], R[rowNames[row.application]], shown)
  return <div>
    <div {...label}><div className="absolute inset-0 box-border flex items-center gap-2 border bg-surface-2 px-2 type-micro" style={motion}><img src={marks[row.application]} alt="" width={16} height={16} />{row.application}</div></div>
    {CAPABILITY_COLUMNS.map((column, columnIndex) => {
      const value = row.capabilities[column]
      const rect = { x: 400 + columnIndex * 160, y: 198 + rowIndex * 54, width: 160, height: 54 }
      const first = origin === null && rowIndex === 0 && columnIndex === 0
      const chosen = selected?.application === row.application && selected.capability === column
      return <button key={column} type="button" {...(first ? anchored('cap-cell-gmail-observe', R['cap-cell-gmail-observe'], shown) : { style: { ...place(rect), ...(shown ? {} : { display: 'none' }) } })} data-capability-cell={`${row.application}:${column}`} aria-label={`${row.application} ${column}: ${value === 'unavailable' ? 'Unavailable' : value === 'per-meeting-opt-in' ? 'Observe by per-meeting opt-in' : 'Available'}`} aria-pressed={chosen} className={`box-border text-left type-micro transition-none focus-visible:outline focus-visible:outline-2 ${chosen ? 'outline outline-2 outline-foreground' : ''}`} onClick={() => act(props, { type: 'SET_CAPABILITY_VIEW', selected: { application: row.application, capability: column } })} onKeyDown={(event) => { if (event.key === 'Escape') act(props, { type: 'SET_CAPABILITY_VIEW', selected: null }) }}>
        <span className="absolute inset-0 box-border flex items-center gap-1 border bg-surface px-2" style={motion}>{value === 'unavailable' ? '— Unavailable' : value === 'per-meeting-opt-in' ? 'Observe by per-meeting opt-in' : <><Check size={16} aria-hidden="true" />Available</>}</span>
      </button>
    })}
  </div>
}

export function CapabilitiesScreen(props: ProductProps) {
  const { state } = props
  const access = capabilityAccess(state)
  if (!access.ok) return <><p role="status" className="type-body rounded-lg border bg-surface-2 p-4" style={at({ x: 264, y: 176, width: 992, height: 88 })}>Not available: {access.reason}</p><HiddenAnchors names={CAPABILITY_ANCHORS} /></>
  const { view, selected, scrolled } = state.ui.breadth.capability
  const matrix = view === 'matrix'
  const availability = selected ? capabilityAvailability(selected) : null
  const progress = props.film?.reducedMotion ? 1 : motionProgress(props.film, 'SET_CAPABILITY_VIEW')
  const film = props.film
  const start = matrix ? matrixShownAt(film) : null
  const begun = (delay: number): boolean => !film || start === null || start === 0 || film.frame >= start + delay
  const entryOf = (delay: number, frames: number): number => progressSince(film, start === null || start === 0 ? null : start + delay, frames)
  const scroll = scrolled ? motionProgress(film, 'SCROLL_CAPABILITY_MATRIX', SCROLL_FRAMES) : 0
  // The row cut by the fixed headers clears at the viewport's top edge as the rows scroll; at rest nothing is masked.
  const edge = `linear-gradient(to bottom, transparent 0, transparent ${(EDGE_CLEAR * scroll).toFixed(3)}px, #000 ${(EDGE_FADE * scroll).toFixed(3)}px)`
  const extras = entryOf(EXTRAS_DELAY_FRAMES, ROW_FRAMES)
  return <>
    <section {...anchored('capability-matrix', R['capability-matrix'], matrix)} className="box-border rounded-lg border bg-surface" />
    <h1 style={at({ x: 280, y: 120, width: 600, height: 32 })} className="type-section m-0">Supported application validation</h1>
    <div style={at({ x: 1024, y: 120, width: 192, height: 32 })} className="flex gap-2">
      <button type="button" aria-pressed={matrix} className="rounded border bg-surface-2 px-3 type-micro" onClick={() => act(props, { type: 'SET_CAPABILITY_VIEW', view: 'matrix' })}>Matrix</button>
      <button type="button" aria-pressed={!matrix} className="rounded border bg-surface-2 px-3 type-micro" onClick={() => act(props, { type: 'SET_CAPABILITY_VIEW', view: 'tiles' })}>Tiles</button>
    </div>
    <div {...anchored('cap-headers', R['cap-headers'], matrix)} className="grid grid-cols-5 items-center type-micro font-semibold">{CAPABILITY_COLUMNS.map((column) => <span key={column} className="px-2">{column}</span>)}</div>
    {scrolled
      ? <>
        <div aria-label="Capability matrix rows" className="overflow-hidden" style={{ ...at(VIEWPORT), maskImage: edge, WebkitMaskImage: edge }}>
          <div className="absolute inset-0" style={{ transform: `translateY(${(-SCROLL_DISTANCE * scroll).toFixed(3)}px)` }}>
            {CAPABILITY_MATRIX.map((row, rowIndex) => <MatrixRow key={row.application} props={props} row={row} rowIndex={rowIndex} selected={selected} origin={VIEWPORT} shown entry={1} />)}
          </div>
        </div>
        <HiddenAnchors names={ROW_ANCHORS} />
      </>
      : CAPABILITY_MATRIX.map((row, rowIndex) => <MatrixRow key={row.application} props={props} row={row} rowIndex={rowIndex} selected={selected} origin={null} shown={matrix && begun(rowIndex * ROW_STAGGER_FRAMES)} entry={entryOf(rowIndex * ROW_STAGGER_FRAMES, ROW_FRAMES)} />)}
    <div {...anchored('cap-extras', R['cap-extras'], matrix && begun(EXTRAS_DELAY_FRAMES))}><div className="absolute inset-0 box-border flex items-center gap-4 border-t type-micro text-muted-foreground" style={extras < 1 ? { opacity: extras } : undefined}><span>Other application marks · no capability asserted</span>{OTHER_APPLICATIONS.map((app) => <span key={app} className="flex items-center gap-1"><img src={marks[app]} alt="" width={16} height={16} className="grayscale" />{app}</span>)}</div></div>
    <div {...anchored('adapter-tiles', R['adapter-tiles'], !matrix)} className="grid grid-cols-7 gap-3">
      {[...CAPABILITY_MATRIX.map((row) => row.application), ...OTHER_APPLICATIONS].map((app, index) => <div key={app} data-extra-mark={index >= 7 ? 'true' : undefined} className={`box-border flex h-[72px] items-center gap-2 rounded border bg-surface-2 px-3 type-micro ${index >= 7 ? 'text-muted-foreground grayscale' : ''}`}><img src={marks[app]} alt="" width={24} height={24} /><span>{app}</span></div>)}
    </div>
    {!matrix && <p style={at({ x: 280, y: 370, width: 800, height: 48 })} className="type-micro">Zoom: per-meeting opt-in. Unavailable intersections are listed in the matrix.</p>}
    <aside {...anchored('cap-detail', R['cap-detail'], matrix && selected !== null)} role="dialog" aria-label="Capability detail" className="box-border rounded border bg-surface p-4 shadow-md" style={{ ...anchored('cap-detail', R['cap-detail'], matrix && selected !== null).style, opacity: 0.65 + 0.35 * progress }} onKeyDown={(event) => { if (event.key === 'Escape') act(props, { type: 'SET_CAPABILITY_VIEW', selected: null }) }}>
      <p className="type-card m-0">{selected?.application} · {selected?.capability}</p>
      <p className="type-micro">{availability === 'unavailable' ? 'Unavailable. No action is available for this intersection.' : availability === 'per-meeting-opt-in' ? 'Opt-in is required for each meeting. Capture consent never implies meeting consent.' : `${selected?.capability} is available for this application.`}</p>
      {availability !== 'unavailable' && <p className="type-micro">Capability is not authorization.</p>}
      <button type="button" className="type-micro underline" onClick={() => act(props, { type: 'SET_CAPABILITY_VIEW', selected: null })}>Close</button>
    </aside>
  </>
}
