import { useState, type CSSProperties, type ReactNode } from 'react'
import sampleJson from '../../film/sample/runtime-check.timeline.json'
import { OrbitNode } from '@/components/domain/orbit'
import { FilmClockProvider, FilmOverlays, FilmTypedText, parseTimeline, resolveFrame, validateTimeline } from '@/film'
import type { Rect, ResolvedFrame, TypedView } from '@/film'
import { frameToSeconds } from '@/lib/frame'
import type { Theme } from './params'
import { buttonClass } from './specimen'

/**
 * Development view of the film runtime (BOB-03c): `film/sample/runtime-check.timeline.json`
 * resolved at one frame. Every element is placed from the resolved anchor rectangles, so the
 * overlay layer and the mock surface share one geometry. State comes from `resolveFrame` only.
 */
const TIMELINE = parseTimeline(sampleJson)
const PROBLEMS = validateTimeline(TIMELINE)

const place = (rect: Rect | null | undefined): CSSProperties =>
  rect ? { position: 'absolute', left: rect.x, top: rect.y, width: rect.width, height: rect.height } : { display: 'none' }

const field: CSSProperties = { display: 'flex', alignItems: 'center', padding: '0 12px', border: '1px solid var(--border)', borderRadius: 4, background: 'var(--surface)', whiteSpace: 'nowrap', overflow: 'hidden' }

function TypedField({ typed, fallback }: { typed: TypedView | undefined; fallback: ReactNode }) {
  return typed ? <FilmTypedText typed={typed} /> : <>{fallback}</>
}

function Surface({ resolved }: { resolved: ResolvedFrame }) {
  const { view, state } = resolved
  const anchors = view.anchors
  const text: CSSProperties = { fontSize: 14 * view.camera.zoom, lineHeight: 1.4, fontFamily: 'var(--font-mono)' }
  const pressed = view.cursor.target === 'confirm-button' ? view.cursor.pressScale : 1
  return (
    <>
      <div style={{ ...place(anchors['invoice-number']?.rect), ...text }}>INV-48219</div>
      <div style={{ ...place(anchors['invoice-amount']?.rect), ...text }}>$18,420.00</div>
      <div style={{ ...place(anchors['deadline-field']?.rect), ...field, ...text }}>
        <TypedField typed={view.texts['deadline-field']} fallback={state.commitment.due} />
      </div>
      <button
        type="button"
        tabIndex={-1}
        style={{ ...place(anchors['confirm-button']?.rect), ...text, border: '1px solid var(--foreground)', borderRadius: 4, background: 'var(--foreground)', color: 'var(--background)', transform: `scale(${pressed})` }}
      >
        Confirm
      </button>
      <div style={{ ...place(anchors['intent-field']?.rect), ...field, ...text }}>
        <TypedField typed={view.texts['intent-field']} fallback={null} />
      </div>
      <div style={{ ...place(anchors['url-pill']?.rect), ...field, ...text, borderRadius: 20 }}>
        <TypedField typed={view.texts['url-pill']} fallback={null} />
      </div>
    </>
  )
}

export function FilmRuntime({ theme, onThemeChange, initialFrame, reducedMotion, chrome }: {
  theme: Theme
  onThemeChange: (theme: Theme) => void
  initialFrame: number
  reducedMotion: boolean
  /** Controls and readout outside the 1280x720 canvas; off in film mode. */
  chrome: boolean
}) {
  const last = TIMELINE.durationFrames - 1
  const [frame, setFrame] = useState(Math.min(initialFrame, last))
  const [reduced, setReduced] = useState(reducedMotion)
  const resolved = resolveFrame(TIMELINE, frame, { reducedMotion: reduced })

  return (
    <main>
      {chrome && (
        <header className="flex flex-wrap items-center gap-6 border-b px-6 py-3 type-data">
          <h1 className="type-card">Film runtime</h1>
          <label className="flex items-center gap-3">
            Frame
            <input type="range" min={0} max={last} value={frame} onChange={(event) => setFrame(Number(event.target.value))} className="w-72 accent-foreground" />
            <span data-frame-readout="" className="inline-block w-[14ch]">
              {frame} · {frameToSeconds(frame).toFixed(2)} s
            </span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={reduced} onChange={(event) => setReduced(event.target.checked)} />
            Reduced motion
          </label>
          <div role="group" aria-label="Theme" className="flex gap-2">
            {(['light', 'dark'] as const).map((value) => (
              <button key={value} type="button" aria-pressed={theme === value} onClick={() => onThemeChange(value)} className={buttonClass}>
                {value === 'light' ? 'Light' : 'Dark'}
              </button>
            ))}
          </div>
          {PROBLEMS.length > 0 && <span role="alert">{PROBLEMS.length} timeline problems</span>}
        </header>
      )}
      <FilmClockProvider frame={frame} reducedMotion={reduced}>
        <div data-film-canvas="" style={{ position: 'relative', width: 1280, height: 720, overflow: 'hidden', background: 'var(--background)', color: 'var(--foreground)' }}>
          <Surface resolved={resolved} />
          <div style={{ position: 'absolute', right: 24, top: 24 }} data-orbit-frame={resolved.view.orbit.frame}>
            <OrbitNode frame={resolved.view.orbit.frame} running={resolved.view.orbit.running} size={24} decorative />
          </div>
          <FilmOverlays view={resolved.view} />
        </div>
      </FilmClockProvider>
      {chrome && (
        <dl className="grid grid-cols-[max-content_1fr] gap-x-6 gap-y-1 px-6 py-4 type-data" data-film-readout="">
          <dt>Phase</dt>
          <dd>{resolved.state.phase} · step {resolved.state.step}</dd>
          <dt>Deadline</dt>
          <dd>{resolved.state.commitment.due ?? 'none'} (confirmed {resolved.state.commitment.confirmedDue ?? 'none'})</dd>
          <dt>Selected case</dt>
          <dd>{resolved.state.selectedCase ?? 'none'}</dd>
          <dt>Pointer</dt>
          <dd>{resolved.view.cursor.phase}{resolved.view.cursor.x === null ? '' : ` at ${resolved.view.cursor.x.toFixed(1)}, ${(resolved.view.cursor.y ?? 0).toFixed(1)}`}</dd>
          <dt>Outlines</dt>
          <dd>{resolved.view.outlines.map((o) => `${o.kind}:${o.anchor}`).join(', ') || 'none'}</dd>
          <dt>Orbit</dt>
          <dd>{resolved.view.orbit.running ? 'running' : 'stopped'}</dd>
        </dl>
      )}
    </main>
  )
}
