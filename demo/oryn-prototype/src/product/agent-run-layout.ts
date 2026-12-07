import type { Rect } from '@/film'

export const AGENT_BAR_RECTS: Readonly<Record<string, Rect>> = {
  'agent-bar': { x: 0, y: 76, width: 1280, height: 48 },
  'agent-chip-1': { x: 666, y: 84, width: 104, height: 32 },
  'agent-chip-2': { x: 778, y: 84, width: 104, height: 32 },
  'agent-chip-3': { x: 890, y: 84, width: 104, height: 32 },
  'agent-chip-4': { x: 1002, y: 84, width: 104, height: 32 },
}
export const AGENT_BAR_ANCHORS = Object.keys(AGENT_BAR_RECTS)
