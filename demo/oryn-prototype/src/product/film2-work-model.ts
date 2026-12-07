import { FILM2_TRACKER_STATUS } from '@/data/film2'
import { PEOPLE } from '@/data/people'
import { TRACKER_HEADERS, TRACKER_ROWS, trackerCellText } from '@/data/tracker-rows'
import { centsOrDash, workRecord } from '@/data/work-records'

/**
 * F2-SC-06 what the Film 2 N2 view draws (16 to 32 s): a pure function of the clip-local frame and the INV-48210 work record.
 * Priya reads the supplier email, compares it with PO-1031 in NetSuite, posts the bill and types the status into the AP
 * Exceptions Tracker: all her own actions (no agent, no cyan, no authorization HUD). The surface owns nothing the stage owns
 * (the invoice chip, the `9 min x 420 / week = 63 hours` counter and the dim are stage overlays).
 */

/** Clip-local frames (30 fps); the clip starts at 16.0 s. Entries: S-201 f0, S-202 f120, S-203 f240, S-204 f360. */
export const WORK_FRAMES = {
  /** The click on inbox row 1 (17.0 s): the message opens in the left pane. */
  open: 30,
  /** S-202: NetSuite opens beside the email (Gmail narrows to the left pane). */
  netsuite: 120,
  /** The click on the PO card (21.0 s). */
  poClick: 150,
  /** The click on the invoice card (23.0 s): the comparison reads `Totals match`. */
  compared: 210,
  /** S-203: Google Sheets replaces Gmail in the left pane. */
  tracker: 240,
  /** The click on `Post bill` (25.0 s): the bill reads Posted. */
  post: 270,
  /** The click in the tracker State cell (27.0 s); Priya types from `typeStart`. */
  trackerClick: 330,
  typeStart: 336,
  /** 6 characters at about 18 characters a second: 5 gaps over 8 frames. */
  typeFrames: 9,
  /** S-204: no pointer from here; nothing new happens on screen. */
  pointerOff: 360,
  /** Frames a state change takes to fade in. */
  fade: 8,
} as const

export type WorkLeftPane = 'gmail' | 'tracker'

/** Opacity 0 to 1 of an element that appears on frame `at` and is fully in `frames` frames later. A pure function of the frame. */
export const ramp = (frame: number, at: number, frames: number = WORK_FRAMES.fade): number => Math.min(1, Math.max(0, Math.round(((frame - at + 1) / frames) * 1000) / 1000))

const record = workRecord('INV-48210')
if (record.po === null || record.totalCents === null || record.poTotalCents === null || record.totalCents !== record.poTotalCents) throw new Error('INV-48210 must carry a PO and equal invoice and PO totals.')
const priya = PEOPLE.find((person) => person.id === 'priya')
if (!priya) throw new Error('Priya is not in PEOPLE.')
const trackerRowIndex = TRACKER_ROWS.findIndex((row) => row.invoice === record.id)
if (trackerRowIndex !== 1) throw new Error('The INV-48210 tracker row must be row 1 (the authored State cell sits at y 220).')
const trackerHeaders = [TRACKER_HEADERS.invoice, TRACKER_HEADERS.supplier, TRACKER_HEADERS.issue, TRACKER_HEADERS.owner, TRACKER_HEADERS.state] as const
const trackerStateColumnIndex = trackerHeaders.indexOf(TRACKER_HEADERS.state)

/** Exact strings of F2-SC-06 for N2, built from the fixtures; a surface never types one twice. */
export const WORK_TEXT = {
  invoice: record.id,
  supplier: record.supplier,
  po: record.po,
  invoiceTotal: centsOrDash(record.totalCents),
  poTotal: centsOrDash(record.poTotalCents),
  /** The stage chip's line (`INV-48210 · Brightwater Industrial · $6,240.00`) is the stage's; the product shows the pieces. */
  subject: `Invoice ${record.id}`,
  attachment: `${record.id}.pdf`,
  searchQuery: record.po,
  poTitle: `Purchase order ${record.po}`,
  invoiceTitle: `Supplier invoice ${record.id}`,
  match: 'Totals match',
  postButton: 'Post bill',
  posted: 'Posted',
  trackerTitle: 'AP Exceptions Tracker',
  trackerApp: 'Google Sheets',
  trackerStatus: FILM2_TRACKER_STATUS,
  trackerCellAddress: `${String.fromCharCode('A'.charCodeAt(0) + trackerStateColumnIndex)}${trackerRowIndex + 2}`,
  /** Header cells and the six rows of the tracker as the sheet shows them; INV-48210's State cell is empty (an em dash) until Priya types. */
  trackerHeaders,
  trackerRows: TRACKER_ROWS.map((row) => ({ invoice: row.invoice, cells: [trackerCellText(row, 'invoice'), trackerCellText(row, 'supplier'), trackerCellText(row, 'issue'), trackerCellText(row, 'owner'), trackerCellText(row, 'state')] as const })),
  person: { name: priya.name, title: priya.title, first: priya.name.split(' ')[0] as string },
} as const

/** The frames on which each anchor is on screen (inclusive ranges); on every other frame it reports hidden (`display: none`). */
export const WORK_ANCHOR_WINDOWS: Readonly<Record<string, readonly (readonly [number, number])[]>> = {
  'work-email': [[0, WORK_FRAMES.tracker - 1]],
  'work-po': [[WORK_FRAMES.netsuite, 479]],
  'work-invoice': [[WORK_FRAMES.netsuite, 479]],
  'work-tracker': [[WORK_FRAMES.tracker, 479]],
  'work-tracker-status': [[WORK_FRAMES.tracker, 479]],
}

export function workAnchorVisible(name: string, frame: number): boolean {
  const windows = WORK_ANCHOR_WINDOWS[name]
  if (!windows) throw new Error(`No visibility window for anchor ${name}.`)
  return windows.some(([from, to]) => frame >= from && frame <= to)
}

export interface WorkView {
  readonly frame: number
  /** Gmail until f239, then Google Sheets. */
  readonly leftPane: WorkLeftPane
  /** The Gmail window spans the frame (f0 to f119); narrow from f120. */
  readonly gmailWide: boolean
  /** The supplier message is open in the left pane (from f30) instead of the inbox list. */
  readonly messageOpen: boolean
  readonly messageOpacity: number
  /** NetSuite is beside the email (from f120), faded in over `fade` frames. */
  readonly netsuite: { readonly open: boolean; readonly opacity: number }
  /** The `Totals match` line (from f210) and the bill's Posted state (from f270). */
  readonly matched: { readonly shown: boolean; readonly opacity: number }
  readonly posted: { readonly done: boolean; readonly opacity: number }
  /** Google Sheets (from f240). INV-48210's State cell holds the typed status; its text is the film's typed view, not this model's. */
  readonly tracker: { readonly open: boolean; readonly opacity: number; readonly cellSelected: boolean }
}

export function workViewAt(frame: number): WorkView {
  const tracker = frame >= WORK_FRAMES.tracker
  return {
    frame,
    leftPane: tracker ? 'tracker' : 'gmail',
    gmailWide: frame < WORK_FRAMES.netsuite,
    messageOpen: frame >= WORK_FRAMES.open,
    messageOpacity: ramp(frame, WORK_FRAMES.open),
    netsuite: { open: frame >= WORK_FRAMES.netsuite, opacity: ramp(frame, WORK_FRAMES.netsuite) },
    matched: { shown: frame >= WORK_FRAMES.compared, opacity: ramp(frame, WORK_FRAMES.compared) },
    posted: { done: frame >= WORK_FRAMES.post, opacity: ramp(frame, WORK_FRAMES.post) },
    tracker: { open: tracker, opacity: ramp(frame, WORK_FRAMES.tracker), cellSelected: frame >= WORK_FRAMES.trackerClick },
  }
}
