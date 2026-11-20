import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/utils'
import type { AppTabId } from '@/state'
import { GmailView } from './apps/GmailView'
import { NetSuiteView } from './apps/NetSuiteView'
import { SlackView } from './apps/SlackView'
import { TrackerView } from './apps/TrackerView'
import { ZoomView } from './apps/ZoomView'
import type { ProductProps } from './contract'
import { appTabMeta } from './desktop-data'

/**
 * APP-11 per-tab views. Gmail, NetSuite, the AP Exceptions Tracker, Slack and Zoom (APP-01 to
 * APP-08) draw their own original content from `state.ui.app` (see `apps/`); each fills the
 * content area below the browser bar, header included. HubSpot (APP-09) is still an ORIGINAL SKIN:
 * a header (mark, name, fictional host) and neutral structural regions out of plain surface-2
 * bars, with no text content, no invoice numbers, amounts or names, no live site DOM and no
 * hatch (hatch means unknown).
 *
 * The content area is y76..720 on the 1280x720 canvas. Everything ends by y646 so the Dock
 * (y646) never covers a region.
 */

/** Height of the content area below the 48px browser bar. */
const APP_VIEW_HEIGHT = 644
const HEADER_HEIGHT = 44

// -- skeleton primitives: plain surface-2 shapes, never text -------------------------------

function Bar({ w, h = 8, className }: { w: number | string; h?: number; className?: string }) {
  return <div className={cn('shrink-0 rounded-sm bg-surface-2', className)} style={{ width: w, height: h }} />
}

function Dot({ size, square = false, className }: { size: number; square?: boolean; className?: string }) {
  return <div className={cn('shrink-0 bg-surface-2', square ? 'rounded-sm' : 'rounded-full', className)} style={{ width: size, height: size }} />
}

function Panel({ children, className, style }: { children?: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={cn('overflow-hidden rounded-lg border bg-surface', className)} style={style}>
      {children}
    </div>
  )
}

/** Deterministic bar widths: the same index always gives the same width. */
const widthAt = (index: number, min: number, span: number): number => min + ((index * 37) % span)

// -- per-app layouts ------------------------------------------------------------------------

function HubSpotLayout() {
  return (
    <div className="flex h-full gap-4">
      <Panel className="flex w-[300px] flex-col gap-4 p-5">
        <Dot size={56} />
        <Bar w={140} h={12} />
        <Bar w={96} />
        <div className="my-1 h-px w-full bg-border" />
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className="flex flex-col gap-2">
            <Bar w={56} h={6} />
            <Bar w={widthAt(row, 110, 70)} />
          </div>
        ))}
      </Panel>
      <div className="flex flex-1 flex-col gap-4">
        {[0, 1, 2].map((card) => (
          <Panel key={card} className="flex h-[112px] gap-4 p-4">
            <Dot size={32} />
            <div className="flex flex-1 flex-col gap-3 pt-1">
              <Bar w={widthAt(card, 140, 80)} h={10} />
              <Bar w="82%" />
              <Bar w={`${56 - card * 8}%`} />
            </div>
          </Panel>
        ))}
      </div>
      <div className="flex w-[320px] flex-col gap-4">
        {[0, 1, 2].map((card) => (
          <Panel key={card} className="flex h-[112px] flex-col gap-3 p-4">
            <Bar w={110} h={10} />
            <div className="flex items-center gap-3">
              <Dot size={24} square />
              <Bar w={widthAt(card, 100, 60)} />
            </div>
            <Bar w={`${70 - card * 10}%`} h={6} />
          </Panel>
        ))}
      </div>
    </div>
  )
}

/** Tabs with a real application view (APP-01 to APP-08). HubSpot keeps its skin until APP-09. */
const REAL_VIEWS: Readonly<Partial<Record<AppTabId, (props: ProductProps) => ReactNode>>> = {
  gmail: GmailView,
  netsuite: NetSuiteView,
  tracker: TrackerView,
  slack: SlackView,
  zoom: ZoomView,
}

/**
 * The content area (y76..720) of the active tab. One owner of app selection: `state.ui.activeTab`.
 * Switching tabs never touches invoice or business data; each real view reads `state.ui.app`.
 */
export function AppView(props: ProductProps) {
  const tab = props.state.ui.activeTab
  const meta = appTabMeta(tab)
  const Real = REAL_VIEWS[tab]
  return (
    <div
      id={`app-view-${tab}`}
      role="tabpanel"
      data-app-view={tab}
      aria-label={`${meta.title} view`}
      className="relative w-[1280px] overflow-hidden bg-background"
      style={{ height: APP_VIEW_HEIGHT }}
    >
      {Real ? (
        <Real {...props} />
      ) : (
        <>
          <div className="flex items-center gap-3 border-b bg-surface px-4" style={{ height: HEADER_HEIGHT }}>
            <img src={meta.mark} alt="" width={16} height={16} className="h-4 w-4 shrink-0" />
            <span className="font-sans text-[14px] font-medium leading-5">{meta.title}</span>
            <span className="type-micro text-muted-foreground">{meta.host}</span>
          </div>
          <div className="box-border" style={{ height: APP_VIEW_HEIGHT - HEADER_HEIGHT, padding: '16px 16px 84px' }}>
            <HubSpotLayout />
          </div>
        </>
      )}
    </div>
  )
}
