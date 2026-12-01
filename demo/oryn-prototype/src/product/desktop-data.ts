import chrome from '@/assets/marks/chrome.svg'
import gmail from '@/assets/marks/gmail.svg'
import sheets from '@/assets/marks/google-sheets.svg'
import hubspot from '@/assets/marks/hubspot.svg'
import netsuite from '@/assets/marks/netsuite-favicon.png'
import slack from '@/assets/marks/slack.svg'
import zoom from '@/assets/marks/zoom.svg'
import type { AppTabId } from '@/state'

/** Fixed data of the desktop screen: the APP-11 tabs and the SC01 excluded-window geometry. */

export interface AppTabMeta {
  readonly id: AppTabId
  readonly title: string
  /** Host of the real service the tab imitates; the product's own header strips use it. */
  readonly host: string
  /** Address-bar text as Chrome shows it: no scheme, host plus path. Real service hosts with invented workspace,
   *  account and document identifiers; nothing is fetched and nothing here is a customer's address. */
  readonly address: string
  /** Bundled asset; no remote request is ever made for a mark. */
  readonly mark: string
}

/** Tab order is the APP-11 order; `APP_TAB_IDS` from the reducer lists the same ids. */
export const APP_TABS: readonly AppTabMeta[] = [
  { id: 'gmail', title: 'Gmail', host: 'mail.google.com', address: 'mail.google.com/mail/u/0/#inbox', mark: gmail },
  { id: 'netsuite', title: 'NetSuite', host: 'tstdrv2318604.app.netsuite.com', address: 'tstdrv2318604.app.netsuite.com/app/center/card.nl', mark: netsuite },
  { id: 'tracker', title: 'AP Exceptions Tracker', host: 'docs.google.com', address: 'docs.google.com/spreadsheets/d/1k3PvQe7ZtB9aXn0YwLrJ4uMcD8hGsF2oIiNqT5yRbVxA/edit', mark: sheets },
  { id: 'slack', title: 'Slack', host: 'calder-vance.slack.com', address: 'calder-vance.slack.com/archives/C05AP3SCL8', mark: slack },
  { id: 'zoom', title: 'Zoom', host: 'calder-vance.zoom.us', address: 'calder-vance.zoom.us/j/84217305596', mark: zoom },
  { id: 'hubspot', title: 'HubSpot', host: 'app.hubspot.com', address: 'app.hubspot.com/contacts/24816035/deal/3190472615', mark: hubspot },
]

export const CHROME_MARK = chrome

export function appTabMeta(id: AppTabId): AppTabMeta {
  const meta = APP_TABS.find((tab) => tab.id === id)
  if (!meta) throw new Error(`Unknown app tab ${id}`)
  return meta
}

/** Excluded window and its cue (SC01). The cue sits adjacent below the window, never over its body. */
export const EXCLUDED = Object.freeze({
  window: { x: 140, y: 150, width: 560, height: 340 },
  cue: { x: 140, y: 498, width: 256, height: 24 },
})
