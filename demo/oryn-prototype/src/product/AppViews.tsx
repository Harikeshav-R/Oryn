import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/utils'
import type { AppTabId } from '@/state'
import { appTabMeta } from './desktop-data'

/**
 * APP-11 per-tab views. APP-01..09 (the real application content) arrive in a later step: these are
 * ORIGINAL SKINS. Each draws a per-app header (mark, name, fictional host) and neutral structural
 * regions out of plain surface-2 bars, with a layout distinct per app. No text content, no invoice
 * numbers, amounts or names, no live site DOM and no hatch (hatch means unknown).
 *
 * The content area is y76..720 on the 1280x720 canvas. Everything ends by y636 so the Dock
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

function GmailLayout() {
  return (
    <div className="flex h-full gap-4">
      <Panel className="flex w-[200px] flex-col gap-4 p-4">
        <Bar w={96} h={32} className="rounded" />
        {[0, 1, 2, 3, 4, 5, 6].map((row) => (
          <div key={row} className="flex items-center gap-3">
            <Dot size={14} square />
            <Bar w={widthAt(row, 56, 60)} />
          </div>
        ))}
      </Panel>
      <Panel className="w-[440px]">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((row) => (
          <div key={row} className="flex h-[52px] items-center gap-3 border-b px-4">
            <Dot size={24} />
            <div className="flex flex-1 flex-col gap-2">
              <Bar w={widthAt(row, 90, 110)} />
              <Bar w={widthAt(row + 3, 160, 180)} />
            </div>
            <Bar w={36} />
          </div>
        ))}
      </Panel>
      <Panel className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center gap-3">
          <Dot size={32} />
          <div className="flex flex-col gap-2">
            <Bar w={160} />
            <Bar w={110} />
          </div>
        </div>
        <div className="my-3 h-px w-full bg-border" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((row) => (
          <Bar key={row} w={row % 4 === 3 ? '46%' : `${88 - ((row * 7) % 22)}%`} />
        ))}
      </Panel>
    </div>
  )
}

function NetSuiteLayout() {
  return (
    <div className="flex h-full flex-col gap-4">
      <Panel className="flex h-12 items-center gap-3 px-4">
        <Bar w={120} h={20} />
        <div className="flex-1" />
        <Bar w={72} h={28} className="rounded" />
        <Bar w={72} h={28} className="rounded" />
        <Bar w={72} h={28} className="rounded" />
      </Panel>
      <Panel className="grid grid-cols-2 gap-x-10 gap-y-4 p-4">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((field) => (
          <div key={field} className="flex items-center gap-4">
            <Bar w={widthAt(field, 70, 40)} h={6} />
            <div className="h-7 flex-1 rounded border bg-background" />
          </div>
        ))}
      </Panel>
      <Panel>
        <div className="flex h-9 items-end gap-6 border-b px-4 pb-2">
          {[0, 1, 2, 3].map((tab) => (
            <Bar key={tab} w={72} h={tab === 0 ? 10 : 6} />
          ))}
        </div>
        <div className="grid grid-cols-6 border-b bg-background">
          {[0, 1, 2, 3, 4, 5].map((col) => (
            <div key={col} className="flex h-7 items-center border-r px-3 last:border-r-0">
              <Bar w={widthAt(col, 40, 30)} h={6} />
            </div>
          ))}
        </div>
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className="grid grid-cols-6 border-b last:border-b-0">
            {[0, 1, 2, 3, 4, 5].map((col) => (
              <div key={col} className="flex h-7 items-center border-r px-3 last:border-r-0">
                <Bar w={widthAt(row * 6 + col, 30, 50)} h={6} />
              </div>
            ))}
          </div>
        ))}
      </Panel>
    </div>
  )
}

function TrackerLayout() {
  const columns = 8
  const rows = 13
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex h-9 items-center gap-4 px-1">
        {[0, 1, 2, 3, 4, 5].map((tool) => (
          <Bar key={tool} w={widthAt(tool, 28, 20)} h={14} />
        ))}
      </div>
      <div className="flex h-7 items-center gap-3">
        <div className="h-7 w-24 rounded border bg-surface" />
        <div className="h-7 flex-1 rounded border bg-surface" />
      </div>
      <Panel className="rounded">
        <div className="grid border-b bg-surface-2" style={{ gridTemplateColumns: `40px repeat(${columns}, 1fr)` }}>
          {Array.from({ length: columns + 1 }, (_, col) => (
            <div key={col} className="h-7 border-r last:border-r-0" />
          ))}
        </div>
        {Array.from({ length: rows }, (_, row) => (
          <div key={row} className="grid border-b last:border-b-0" style={{ gridTemplateColumns: `40px repeat(${columns}, 1fr)` }}>
            <div className="h-7 border-r bg-surface-2" />
            {Array.from({ length: columns }, (_, col) => (
              <div key={col} className="flex h-7 items-center border-r px-3 last:border-r-0">
                {row < 8 && (row + col) % 3 !== 2 ? <Bar w={widthAt(row * columns + col, 24, 70)} h={6} /> : null}
              </div>
            ))}
          </div>
        ))}
      </Panel>
    </div>
  )
}

function SlackLayout() {
  return (
    <div className="flex h-full gap-4">
      <Panel className="flex w-[260px] flex-col gap-4 p-4">
        <Bar w={120} h={14} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((row) => (
          <div key={row} className="flex items-center gap-3">
            <Dot size={12} square />
            <Bar w={widthAt(row, 70, 90)} />
          </div>
        ))}
      </Panel>
      <Panel className="flex flex-1 flex-col">
        <div className="flex h-10 items-center gap-3 border-b px-4">
          <Bar w={96} h={12} />
        </div>
        <div className="flex flex-1 flex-col gap-5 p-4">
          {[0, 1, 2, 3, 4].map((row) => (
            <div key={row} className="flex gap-3">
              <Dot size={32} square className="rounded" />
              <div className="flex flex-1 flex-col gap-2 pt-1">
                <Bar w={widthAt(row, 90, 60)} />
                <Bar w={`${78 - ((row * 9) % 30)}%`} />
              </div>
            </div>
          ))}
        </div>
        <div className="m-4 h-14 rounded-lg border" />
      </Panel>
    </div>
  )
}

function ZoomLayout() {
  return (
    <div className="flex h-full flex-col items-center gap-4">
      <div className="grid w-full flex-1 grid-cols-3 grid-rows-2 gap-3">
        {[0, 1, 2, 3, 4, 5].map((tile) => (
          <div key={tile} className="relative flex items-center justify-center rounded-lg border bg-surface-2">
            <Dot size={56} className="bg-border" />
            <Bar w={64} h={8} className="absolute bottom-3 left-3 bg-border" />
          </div>
        ))}
      </div>
      <div className="flex h-14 items-center gap-4">
        {[0, 1, 2, 3, 4, 5].map((control) => (
          <Dot key={control} size={40} className="border bg-surface" />
        ))}
      </div>
    </div>
  )
}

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

const LAYOUTS: Readonly<Record<AppTabId, () => ReactNode>> = {
  gmail: GmailLayout,
  netsuite: NetSuiteLayout,
  tracker: TrackerLayout,
  slack: SlackLayout,
  zoom: ZoomLayout,
  hubspot: HubSpotLayout,
}

/**
 * The content area (y76..720) of the active tab. One owner of app selection: `state.ui.activeTab`,
 * passed in by the caller. Switching tabs never touches invoice or business data.
 */
export function AppView({ tab }: { tab: AppTabId }) {
  const meta = appTabMeta(tab)
  const Layout = LAYOUTS[tab]
  return (
    <div
      id={`app-view-${tab}`}
      role="tabpanel"
      data-app-view={tab}
      aria-label={`${meta.title} view`}
      className="relative w-[1280px] overflow-hidden bg-background"
      style={{ height: APP_VIEW_HEIGHT }}
    >
      <div className="flex items-center gap-3 border-b bg-surface px-4" style={{ height: HEADER_HEIGHT }}>
        <img src={meta.mark} alt="" width={16} height={16} className="h-4 w-4 shrink-0" />
        <span className="font-sans text-[14px] font-medium leading-5">{meta.title}</span>
        <span className="type-micro text-muted-foreground">{meta.host}</span>
      </div>
      <div className="box-border" style={{ height: APP_VIEW_HEIGHT - HEADER_HEIGHT, padding: '16px 16px 84px' }}>
        <Layout />
      </div>
    </div>
  )
}
