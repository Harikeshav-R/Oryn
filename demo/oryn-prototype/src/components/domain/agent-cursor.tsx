import { Bot } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { CursorPhase } from '@/film/types'
import {
  AGENT_CURSOR_ARC,
  AGENT_CURSOR_LABEL,
  AGENT_CURSOR_LABEL_DROP,
  AGENT_CURSOR_LABEL_HEIGHT,
  AGENT_CURSOR_LABEL_OFFSET,
  AGENT_CURSOR_LABEL_WIDTH,
  agentLabelSide,
  type AgentLabelSide,
} from '@/lib/agent-cursor-geometry'

/**
 * F2-CMP-01 agent cursor: an arrow with a bot-glyph pill label. The arrow tip is the hot spot and
 * sits at `(x, y)` of the containing layer. Cyan (`--arc`, #2FD8FF) is the execution colour: the
 * arrow and the pill are cyan only while `executing`; a stopped or idle agent is ink and white, so
 * the pointer is never a status colour. A human pointer stays the ink arrow in `FilmOverlays`.
 *
 * A pure function of its props: the film overlay feeds it the sampled pointer, a wall tile feeds
 * it the same props with `scale` below 1 and `filmCursor={false}` (only one pointer per canvas
 * carries `data-film-cursor`, the element the capture compares with the sidecar).
 */
const INK = '#0A0A0A'
const PAPER = '#FFFFFF'

export interface AgentCursorProps {
  /** Tip of the arrow in the layer's CSS pixels. */
  readonly x: number
  readonly y: number
  /** True only while the agent executes. */
  readonly executing: boolean
  readonly phase?: CursorPhase
  readonly alpha?: number
  readonly pressScale?: number
  /** Uniform scale about the tip, for a wall tile. */
  readonly scale?: number
  readonly label?: string
  /** Defaults to `agentLabelSide(x)`. */
  readonly side?: AgentLabelSide
  /** Mark the arrow as the canvas pointer the capture reads (`data-film-cursor`). */
  readonly filmCursor?: boolean
}

export function AgentCursor({ x, y, executing, phase = 'rest', alpha = 1, pressScale = 1, scale = 1, label = AGENT_CURSOR_LABEL, side, filmCursor = true }: AgentCursorProps) {
  const labelSide = side ?? agentLabelSide(x)
  const fill = executing ? AGENT_CURSOR_ARC : INK
  const outline = executing ? INK : PAPER
  const pill: CSSProperties = {
    position: 'absolute',
    top: AGENT_CURSOR_LABEL_DROP,
    ...(labelSide === 'right' ? { left: AGENT_CURSOR_LABEL_OFFSET } : { left: AGENT_CURSOR_LABEL_OFFSET - AGENT_CURSOR_LABEL_WIDTH }),
    width: AGENT_CURSOR_LABEL_WIDTH,
    height: AGENT_CURSOR_LABEL_HEIGHT,
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '0 8px',
    borderRadius: 11,
    border: `1px solid ${executing ? INK : PAPER}`,
    background: executing ? AGENT_CURSOR_ARC : INK,
    color: executing ? INK : PAPER,
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    fontWeight: 500,
    lineHeight: '20px',
    letterSpacing: 0,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
  }
  return (
    <div
      data-agent-cursor={executing ? 'executing' : 'stopped'}
      aria-hidden="true"
      style={{ position: 'absolute', left: x, top: y, width: 0, height: 0, zIndex: 70, opacity: alpha, transformOrigin: '0 0', ...(scale === 1 ? {} : { transform: `scale(${scale})` }), pointerEvents: 'none' }}
    >
      <svg
        {...(filmCursor ? { 'data-film-cursor': phase } : {})}
        width={20}
        height={24}
        viewBox="0 0 20 24"
        style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', transform: `scale(${pressScale})`, transformOrigin: '0 0' }}
      >
        <path d="M0 0 V17.5 L4.4 13.6 L7.4 20.6 L10.4 19.3 L7.5 12.4 L13.6 12.4 Z" fill={fill} stroke={outline} strokeWidth={2} strokeLinejoin="round" paintOrder="stroke" />
      </svg>
      <div data-agent-cursor-label="" style={pill}>
        <Bot size={14} strokeWidth={2} aria-hidden="true" style={{ flex: 'none' }} />
        <span style={{ overflow: 'hidden', textOverflow: 'clip' }}>{label}</span>
      </div>
    </div>
  )
}
