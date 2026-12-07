import { AgentCursor } from '@/components/domain/agent-cursor'
import type { CSSProperties } from 'react'
import { ringInk } from './cursor'
import { FILM_VIEWPORT } from './motion'
import type { CursorView, FrameView, OutlineView, Rect, TypedView } from './types'

/**
 * FRT-01 / FRT-02 / FRT-03 renderers. Each is a pure function of a resolved frame: no state,
 * timer, transition or animation. Everything uses neutral ink (`--signal`, `--foreground`); the
 * execution cyan never appears here. Outlines sit at z20-30 under the pointer at z70, and the
 * layer never takes a click.
 */

const boxStyle = (rect: Rect): CSSProperties => ({ position: 'absolute', left: rect.x, top: rect.y, width: rect.width, height: rect.height, boxSizing: 'border-box' })

function Outline({ outline }: { outline: OutlineView }) {
  const stroke = `${outline.width}px solid var(--signal)`
  return (
    <div data-film-outline={outline.kind} data-anchor={outline.anchor} style={{ position: 'absolute', inset: 0, opacity: outline.alpha, zIndex: outline.kind === 'hover' ? 20 : 30 }}>
      <div style={{ ...boxStyle(outline.box), border: stroke, borderRadius: outline.radius + outline.width }} />
      {outline.ring && <div style={{ ...boxStyle(outline.ring), border: stroke, borderRadius: outline.radius + outline.width * 3 }} />}
      {outline.handle && <div style={{ ...boxStyle(outline.handle), background: 'var(--signal)' }} />}
    </div>
  )
}

/** 20x24 black arrow with a 1 px white outline; the hot spot is the upper-left tip at the element origin. */
function Arrow({ cursor }: { cursor: CursorView }) {
  return (
    <svg
      data-film-cursor={cursor.phase}
      width={20}
      height={24}
      viewBox="0 0 20 24"
      style={{ position: 'absolute', left: cursor.x ?? 0, top: cursor.y ?? 0, overflow: 'visible', zIndex: 70, opacity: cursor.alpha, transform: `scale(${cursor.pressScale})`, transformOrigin: '0 0' }}
    >
      <path d="M0 0 V17.5 L4.4 13.6 L7.4 20.6 L10.4 19.3 L7.5 12.4 L13.6 12.4 Z" fill="#000" stroke="#fff" strokeWidth={2} strokeLinejoin="round" paintOrder="stroke" />
    </svg>
  )
}

function AgentPointer({ cursor, running }: { cursor: CursorView; running: boolean }) {
  const color = running ? '#2FD8FF' : '#0A0A0A'
  return (
    <svg data-film-cursor={cursor.phase} data-pointer-style="agent" width={20} height={24} viewBox="0 0 20 24" style={{ position: 'absolute', left: cursor.x ?? 0, top: cursor.y ?? 0, overflow: 'visible', zIndex: 70, opacity: running ? 1 : cursor.alpha }}>
      <circle cx={7} cy={7} r={cursor.phase === 'press' ? 4.5 : 6} fill="#F6F6F3" stroke={color} strokeWidth={1.5} />
      <rect x={15} y={52} width={66} height={18} rx={4} fill="#F6F6F3" stroke={color} strokeWidth={1} />
      <text x={19} y={64} fontFamily="IBM Plex Mono" fontSize={8} fill="#0A0A0A">Oryn agent</text>
    </svg>
  )
}

/** A film overlay `human:label:<Name>` switches the pointer's first-name pill on (`visible: false` switches it off). */
const HUMAN_LABEL_PREFIX = 'human:label:'
function humanLabelOf(overlays: FrameView['overlays']): string | null {
  for (const [id, visible] of Object.entries(overlays)) if (visible && id.startsWith(HUMAN_LABEL_PREFIX)) return id.slice(HUMAN_LABEL_PREFIX.length)
  return null
}

/** A visible `agent:label:<text>` overrides the agent cursor's default pill. */
const AGENT_LABEL_PREFIX = 'agent:label:'
function agentLabelOf(overlays: FrameView['overlays']): string | undefined {
  for (const [id, visible] of Object.entries(overlays)) if (visible && id.startsWith(AGENT_LABEL_PREFIX)) return id.slice(AGENT_LABEL_PREFIX.length)
  return undefined
}

const HUMAN_LABEL_HEIGHT = 22
/** Ink pill with white text, to the lower right of the arrow tip; it flips to the left of the arrow before it would pass the right edge of the canvas. */
function HumanLabel({ cursor, label }: { cursor: CursorView; label: string }) {
  const x = cursor.x ?? 0
  const left = x + 14 + (16 + label.length * 7) + 24 > FILM_VIEWPORT.width
  return (
    <div aria-hidden="true" data-film-cursor-label={label} style={{ position: 'absolute', left: x, top: cursor.y ?? 0, width: 0, height: 0, zIndex: 70, opacity: cursor.alpha, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          top: 18,
          ...(left ? { right: -14 } : { left: 14 }),
          height: HUMAN_LABEL_HEIGHT,
          boxSizing: 'border-box',
          padding: '0 8px',
          borderRadius: 11,
          border: '1px solid #FFFFFF',
          background: '#0A0A0A',
          color: '#FFFFFF',
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          fontWeight: 500,
          lineHeight: '20px',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </div>
    </div>
  )
}

function Ring({ cursor }: { cursor: CursorView }) {
  if (!cursor.ring || cursor.x === null || cursor.y === null) return null
  const { radius, alpha, progress } = cursor.ring
  return (
    <div
      data-film-ring={progress.toFixed(3)}
      style={{
        position: 'absolute',
        left: cursor.x - radius,
        top: cursor.y - radius,
        width: radius * 2,
        height: radius * 2,
        boxSizing: 'border-box',
        borderRadius: '50%',
        border: `1.5px solid ${ringInk(alpha)}`,
        opacity: cursor.alpha,
        zIndex: 70,
      }}
    />
  )
}

/** The film overlay layer over the 1280x720 product canvas. */
export function FilmOverlays({ view }: { view: FrameView }) {
  const humanLabel = humanLabelOf(view.overlays)
  return (
    <div
      aria-hidden="true"
      data-film-overlay=""
      style={{ position: 'absolute', left: 0, top: 0, width: FILM_VIEWPORT.width, height: FILM_VIEWPORT.height, overflow: 'hidden', pointerEvents: 'none' }}
    >
      {view.outlines.map((outline) => (
        <Outline key={`${outline.kind}:${outline.anchor}`} outline={outline} />
      ))}
      {view.cursor.visible && (view.overlays['agent:pointer'] ? (
        <AgentPointer cursor={view.cursor} running={view.overlays['agent:running'] === true} />
      ) : view.overlays['agent:cursor'] ? (
        // Film 2 agent cursor (F2-CMP-01): arrow plus bot-glyph label, cyan only while `agent:running`.
        <>
          <Ring cursor={view.cursor} />
          <AgentCursor x={view.cursor.x ?? 0} y={view.cursor.y ?? 0} executing={view.overlays['agent:running'] === true} phase={view.cursor.phase} alpha={view.cursor.alpha} pressScale={view.cursor.pressScale} label={agentLabelOf(view.overlays)} />
        </>
      ) : humanLabel ? (
        // Film 2 human cursor (F2-SC-04): the same ink arrow with a first-name pill. Never cyan: a person is never an executing agent.
        <>
          <Ring cursor={view.cursor} />
          <Arrow cursor={view.cursor} />
          <HumanLabel cursor={view.cursor} label={humanLabel} />
        </>
      ) : (
        <>
          <Ring cursor={view.cursor} />
          <Arrow cursor={view.cursor} />
        </>
      ))}
    </div>
  )
}

/** Field text with a selection highlight or a 2 px ink caret. The caret follows the text advance inline. */
export function FilmTypedText({ typed }: { typed: TypedView }) {
  return (
    <span data-film-typed={typed.target} data-complete={typed.complete ? 'true' : 'false'}>
      <span style={typed.selected ? { background: 'color-mix(in srgb, var(--foreground) 18%, transparent)' } : undefined}>{typed.text}</span>
      {typed.caret && <span data-film-caret="" style={{ display: 'inline-block', width: 2, height: '1.15em', marginLeft: 1, verticalAlign: 'text-bottom', background: 'var(--foreground)' }} />}
    </span>
  )
}
