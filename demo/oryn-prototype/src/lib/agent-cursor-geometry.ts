import type { Rect } from '@/film/types'

/**
 * F2-CMP-01 geometry: the label text, the execution cyan and the box of an agent cursor. Kept apart
 * from `AgentCursor` so a layout or a clip spec can place anchors with it without importing a component.
 */
export const AGENT_CURSOR_LABEL = 'Agent \u00b7 Supplier Invoice Reconciler v1.0'
/** Arc cyan: the execution colour, shown only while the agent runs. */
export const AGENT_CURSOR_ARC = '#2FD8FF'

/** The pill is a fixed box: 40 characters of 11 px mono (6.6 px) plus the glyph, gap, padding and border. */
export const AGENT_CURSOR_LABEL_WIDTH = 304
export const AGENT_CURSOR_LABEL_HEIGHT = 22
/** Offset of the pill below the tip and past the arrow's right edge. */
export const AGENT_CURSOR_LABEL_DROP = 18
export const AGENT_CURSOR_LABEL_OFFSET = 14

export type AgentLabelSide = 'right' | 'left'

/** The label flips to the left of the arrow when it would run past the right edge of the canvas. */
export function agentLabelSide(x: number, canvasWidth = 1280): AgentLabelSide {
  return x + AGENT_CURSOR_LABEL_OFFSET + AGENT_CURSOR_LABEL_WIDTH + 24 > canvasWidth ? 'left' : 'right'
}

/** Bounding box of the arrow and its pill for a tip at `(x, y)`, in the containing layer's pixels. */
export function agentCursorBox(x: number, y: number, side: AgentLabelSide): Rect {
  const height = AGENT_CURSOR_LABEL_DROP + AGENT_CURSOR_LABEL_HEIGHT
  return side === 'right'
    ? { x, y, width: AGENT_CURSOR_LABEL_OFFSET + AGENT_CURSOR_LABEL_WIDTH, height }
    : { x: x + AGENT_CURSOR_LABEL_OFFSET - AGENT_CURSOR_LABEL_WIDTH, y, width: AGENT_CURSOR_LABEL_WIDTH, height }
}
