import type { FilmSurface } from '@/app/FilmSurfaces'
import { appTabMeta } from './desktop-data'
import {
  OBSERVE_COMPANION, OBSERVE_COMPANION_HEADER, OBSERVE_EMAIL_BODY, OBSERVE_EXCLUDED,
  OBSERVE_INVOICE_ROWS, OBSERVE_MASKED, OBSERVE_PAUSE, OBSERVE_STATUS, OBSERVE_STEP_ROWS,
  OBSERVE_STEPS, OBSERVE_TOGGLE, OBSERVE_WORK_HEADER_HEIGHT, OBSERVE_WORK_WINDOW,
} from './film2-observe-layout'
import { OBSERVE_TEXT, observeAnchorVisible, observeViewAt } from './film2-observe-model'
import { anchored, at, within } from './geometry'

/** Film 2 N3: Priya's work and the observation companion, determined solely by clip-local frame. */
export function Film2Observe({ frame }: { frame: number }) {
  const view = observeViewAt(frame)
  const visible = (name: string) => observeAnchorVisible(name, frame)
  const rows = [
    ['Invoice', OBSERVE_TEXT.invoice],
    ['Supplier', OBSERVE_TEXT.supplier],
    ['Purchase order', OBSERVE_TEXT.po],
    ['Total', OBSERVE_TEXT.total],
  ] as const

  return (
    <section aria-label="Observation" data-screen="film2-observe" className="overflow-hidden bg-background text-foreground" style={{ position: 'absolute', left: 0, top: 0, width: 1280, height: 720 }}>
      <div className="rounded-lg bg-surface shadow-[inset_0_0_0_1px_var(--border)]" style={at(OBSERVE_WORK_WINDOW)} />
      <div className="bg-surface shadow-[inset_0_-1px_0_0_var(--border)]" style={at({ ...OBSERVE_WORK_WINDOW, height: OBSERVE_WORK_HEADER_HEIGHT })}>
        <img src={appTabMeta('gmail').mark} alt="" width={20} height={20} className="absolute h-5 w-5" style={{ left: 16, top: 10 }} />
        <span className="type-card absolute" style={{ left: 44, top: 9 }}>Gmail</span>
      </div>
      {view.workView === 'email' ? (
        <div style={at(OBSERVE_EMAIL_BODY)}>
          <div className="type-title absolute" style={{ left: 24, top: 28 }}>{OBSERVE_TEXT.subject}</div>
          <div className="type-card absolute" style={{ left: 24, top: 78 }}>{OBSERVE_TEXT.supplier}</div>
          <div className="type-data absolute text-muted-foreground" style={{ left: 24, top: 102 }}>to {OBSERVE_TEXT.person.name}</div>
          <div className="type-body absolute leading-7" style={{ left: 24, top: 152, width: 560 }}>
            <p className="m-0">Hi {OBSERVE_TEXT.person.first},</p>
            <p className="mt-4">Please find invoice {OBSERVE_TEXT.invoice} attached for purchase order {OBSERVE_TEXT.po}, total {OBSERVE_TEXT.total}.</p>
            <p className="mt-4">Thank you,<br />{OBSERVE_TEXT.supplier}</p>
          </div>
          <div className="type-data absolute rounded-md bg-surface-2 px-4 py-3 shadow-[inset_0_0_0_1px_var(--border)]" style={{ left: 24, top: 344 }}>{OBSERVE_TEXT.attachment}</div>
        </div>
      ) : (
        <div style={{ opacity: view.invoice.opacity }}>
          {OBSERVE_INVOICE_ROWS.map((rect, index) => (
            <div key={rect.y} className="flex items-center justify-between px-4 shadow-[inset_0_-1px_0_0_var(--border)]" style={at(rect)}>
              <span className="type-data text-muted-foreground">{rows[index]![0]}</span>
              <span className="type-card">{rows[index]![1]}</span>
            </div>
          ))}
        </div>
      )}
      <div {...anchored('masked-bank-account', OBSERVE_MASKED, visible('masked-bank-account'))}>
        {visible('masked-bank-account') && (
          <div className="h-full rounded-md bg-surface-2 p-4 shadow-[inset_0_0_0_1px_var(--border)]" style={{ opacity: view.invoice.opacity }}>
            <div className="type-data text-muted-foreground">{OBSERVE_TEXT.bankLabel}</div>
            <div role="img" aria-label={`${OBSERVE_TEXT.bankLabel}: masked`} className="mt-2 h-5 w-40 rounded-sm bg-surface shadow-[inset_0_0_0_1px_var(--border)]" style={{ backgroundImage: 'repeating-linear-gradient(135deg, transparent 0, transparent 4px, var(--muted-foreground) 4px, var(--muted-foreground) 6px)' }} />
            <div className="type-micro mt-1 text-muted-foreground">{OBSERVE_TEXT.masked}</div>
          </div>
        )}
      </div>
      <div className="rounded-lg bg-surface shadow-[inset_0_0_0_1px_var(--border)]" style={at(OBSERVE_COMPANION)} />
      <div className="type-card flex items-center bg-surface px-4 shadow-[inset_0_-1px_0_0_var(--border)]" style={at(OBSERVE_COMPANION_HEADER)}>{OBSERVE_TEXT.companionTitle}</div>
      <div {...anchored('observation-toggle', OBSERVE_TOGGLE, visible('observation-toggle'))}>
        {visible('observation-toggle') && <>
          <div className="type-card absolute" style={{ left: 16, top: 8 }}>{OBSERVE_TEXT.toggleLabel}</div>
          <div className="type-micro absolute text-muted-foreground" style={{ left: 16, top: 31 }}>{OBSERVE_TEXT.toggleCategory}</div>
          <div role="switch" aria-checked={view.observing} aria-label={OBSERVE_TEXT.toggleLabel} className={`absolute rounded-full ${view.observing ? 'bg-foreground' : 'bg-surface-2 shadow-[inset_0_0_0_1px_var(--border)]'}`} style={{ right: 32, top: 16, width: 44, height: 24 }}>
            <div className={`absolute rounded-full ${view.observing ? 'bg-background' : 'bg-muted-foreground'}`} style={{ left: view.observing ? 23 : 3, top: 3, width: 18, height: 18 }} />
          </div>
        </>}
      </div>
      <div className="type-data flex items-center gap-2 px-4 text-muted-foreground" style={at(OBSERVE_STATUS)}>
        <span aria-hidden="true" className={`h-2 w-2 rounded-full ${view.observing ? 'bg-foreground' : 'bg-muted-foreground'}`} />
        {view.observing ? OBSERVE_TEXT.active : OBSERVE_TEXT.off}
      </div>
      <div {...anchored('pause-observation', OBSERVE_PAUSE, visible('pause-observation'))}>
        {visible('pause-observation') && <button type="button" className="type-data absolute rounded-md bg-surface px-4 shadow-[inset_0_0_0_1px_var(--border)]" style={{ left: 16, top: 2, height: 40 }}>{OBSERVE_TEXT.pause}</button>}
      </div>
      <div {...anchored('excluded-apps', OBSERVE_EXCLUDED, visible('excluded-apps'))}>
        {visible('excluded-apps') && <div className="h-full rounded-md bg-surface-2 px-4 py-3 shadow-[inset_0_0_0_1px_var(--border)]" style={{ opacity: view.excluded.opacity }}>
          <div className="type-card">{OBSERVE_TEXT.excludedTitle}</div>
          <div className="type-micro mt-1 text-muted-foreground">{OBSERVE_TEXT.excludedReason}</div>
          <div className="type-data mt-3 grid grid-flow-col grid-rows-3 gap-x-8 gap-y-1">
            {OBSERVE_TEXT.excludedClasses.map((name) => <div key={name}>{name}</div>)}
          </div>
        </div>}
      </div>
      <div {...anchored('observed-steps', OBSERVE_STEPS, visible('observed-steps'))}>
        {visible('observed-steps') && <div className="h-full rounded-md bg-surface-2 shadow-[inset_0_0_0_1px_var(--border)]" style={{ opacity: view.steps.opacity }}>
          <div className="type-card absolute" style={{ left: 16, top: 8 }}>{OBSERVE_TEXT.stepsTitle}</div>
          {OBSERVE_STEP_ROWS.map((rect, index) => view.steps.count > index && (
            <div key={rect.y} className="type-data flex items-center" style={{ ...at(within(OBSERVE_STEPS, rect)), opacity: view.steps.opacities[index] }}>{OBSERVE_TEXT.steps[index]}</div>
          ))}
        </div>}
      </div>
    </section>
  )
}

export const Film2ObserveSurface: FilmSurface = ({ resolved }) => (
  <div data-theme={resolved.state.theme} style={{ position: 'absolute', inset: 0 }}>
    <Film2Observe frame={resolved.frame} />
  </div>
)
