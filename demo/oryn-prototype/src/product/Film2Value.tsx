import type { FilmSurface } from '@/app/FilmSurfaces'
import { ArrowRight, Check } from 'lucide-react'
import { anchored, at } from './geometry'
import {
  VALUE_ARROW, VALUE_CHECK, VALUE_CONTEXT, VALUE_HEADLINE, VALUE_MANUAL,
  VALUE_REVIEW, VALUE_TITLE, VALUE_VIEW,
} from './film2-value-layout'
import { VALUE_FRAMES, VALUE_TEXT, valueAnchorVisible, valueViewAt } from './film2-value-model'

/** F2-SC-07: weekly matching and review value, drawn deterministically at the clip-local frame. */
export function Film2Value({ frame }: { frame: number }) {
  const view = valueViewAt(frame)
  const visible = valueAnchorVisible('value-view', frame)

  return (
    <section aria-label="Weekly value" data-screen="film2-value" className="overflow-hidden bg-background text-foreground" style={{ position: 'absolute', left: 0, top: 0, width: 1280, height: 720 }}>
      <div {...anchored('value-view', VALUE_VIEW, visible)} className="rounded-lg bg-surface-2 shadow-[inset_0_0_0_1px_var(--border)]" />
      {visible && <>
        <h1 className="type-title m-0 flex items-center" style={at(VALUE_TITLE)}>{VALUE_TEXT.title}</h1>
        <div className="grid grid-cols-3 items-center rounded-lg bg-surface text-muted-foreground shadow-[inset_0_0_0_1px_var(--border)]" style={at(VALUE_CONTEXT)}>
          <div className="type-card px-6">{VALUE_TEXT.volume}</div>
          <div className="type-card px-6">{VALUE_TEXT.minutes}</div>
          <div className="type-card px-6">{VALUE_TEXT.context}</div>
        </div>
        {frame >= VALUE_FRAMES.review && <div className="type-section flex items-center" style={{ ...at(VALUE_HEADLINE), opacity: view.reviewOpacity }}>{VALUE_TEXT.headline}</div>}
        <div className="flex items-center justify-center text-muted-foreground" style={{ ...at(VALUE_ARROW), opacity: view.reviewOpacity }}><ArrowRight aria-hidden="true" size={24} /></div>
      </>}
      <div {...anchored('manual-hours', VALUE_MANUAL, valueAnchorVisible('manual-hours', frame))} className="rounded-lg bg-surface shadow-[inset_0_0_0_1px_var(--border)]">
        {valueAnchorVisible('manual-hours', frame) && <div className="flex h-full flex-col justify-center px-6"><span className="type-title font-semibold tabular-nums" style={{ fontSize: 56, lineHeight: 1 }}>{VALUE_TEXT.manual}</span><span className="type-data mt-3 text-muted-foreground">{VALUE_TEXT.manualCaption}</span></div>}
      </div>
      <div {...anchored('review-hours', VALUE_REVIEW, valueAnchorVisible('review-hours', frame))} className="rounded-lg bg-surface">
        {valueAnchorVisible('review-hours', frame) && (frame < VALUE_FRAMES.review
          ? <div className="h-full rounded-lg border border-dashed border-border" />
          : <div className="flex h-full flex-col justify-center rounded-lg px-6 shadow-[inset_0_0_0_1px_var(--border)]" style={{ opacity: view.reviewOpacity }}><span className="type-title font-semibold tabular-nums" style={{ fontSize: 56, lineHeight: 1 }}>{VALUE_TEXT.review}</span><span className="type-data mt-3 text-muted-foreground">{VALUE_TEXT.reviewCaption}</span></div>)}
      </div>
      <div {...anchored('posted-bills-check', VALUE_CHECK, valueAnchorVisible('posted-bills-check', frame))}>
        {valueAnchorVisible('posted-bills-check', frame) && (frame < VALUE_FRAMES.check
          ? <div className="h-full rounded-lg border border-dashed border-border" />
          : <div className="type-card flex h-full items-center gap-3 rounded-lg bg-surface px-6 shadow-[inset_0_0_0_1px_var(--border)]" style={{ opacity: view.checkOpacity }}><Check aria-hidden="true" size={20} />{VALUE_TEXT.check}</div>)}
      </div>
    </section>
  )
}

export const Film2ValueSurface: FilmSurface = ({ resolved }) => (
  <div data-theme={resolved.state.theme} style={{ position: 'absolute', inset: 0 }}>
    <Film2Value frame={resolved.frame} />
  </div>
)
