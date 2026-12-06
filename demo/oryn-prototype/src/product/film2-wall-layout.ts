import type { Rect, Vec2 } from '@/film'

/**
 * F2-SC-02 geometry: the Film 2 agent wall, authored at 1280x720 (absolute canvas coordinates, the
 * space a timeline anchor is declared in). The grid is 4 columns by 3 rows of 284x142 tiles with 16 px
 * horizontal and 14 px vertical gaps, so it ends at x 1232 and y 582 and every essential value stays
 * above the caption strip (y 600). Nothing here depends on the frame: a tile shows or hides content,
 * it never moves.
 */
const r = (x: number, y: number, width: number, height: number): Rect => ({ x, y, width, height })

export const WALL_TILE_COUNT = 12
export const WALL_TILE_WIDTH = 284
export const WALL_TILE_HEIGHT = 142
export const WALL_COLUMN_X = [48, 348, 648, 948] as const
export const WALL_ROW_Y = [128, 284, 440] as const

/** Rectangle of tile `tile` (1 to 12, row-major). */
export function wallTileRect(tile: number): Rect {
  const at = tile - 1
  return r(WALL_COLUMN_X[at % 4] as number, WALL_ROW_Y[Math.floor(at / 4)] as number, WALL_TILE_WIDTH, WALL_TILE_HEIGHT)
}

export const wallTileAnchor = (tile: number): string => `wall-tile-${String(tile).padStart(2, '0')}`

export const WALL_GRID = r(48, 128, 1184, 454)
/** Above the grid, clear of the progress rail (y 16 to 44). */
export const WALL_HEADER = r(48, 60, 1184, 56)
/** Four counter cells, 168 wide with 12 px gaps, right-aligned to the grid edge. The space between the title block and the counters is the stage's `38 min` badge slot. */
export const WALL_COUNTERS = {
  processed: r(524, 60, 168, 56),
  verified: r(704, 60, 168, 56),
  held: r(884, 60, 168, 56),
  escalated: r(1064, 60, 168, 56),
} as const

/** Free space beside the header title for the stage's `38 min` badge (S-613). Not an anchor: the stage places the badge, the product never draws it. Clear of the title (to x 360) and the counters (from x 524). */
export const WALL_BADGE_SLOT = r(372, 72, 140, 32)

/** The detail window scales into tile 1 uniformly by tile width over window width; the tile clips the rest (the bottom 80 authored px). */
export const WALL_TILE_SEAM_SCALE = WALL_TILE_WIDTH / 1280

/** The tile whose invoice is held for an amount difference (INV-48219). */
export const WALL_HELD_TILE = 10

/** Tile-local layout of a standard tile (tiles 2 to 12): title bar, body pane and the compact three-line Agent log. */
export const WALL_TILE_TITLE_HEIGHT = 18
export const WALL_TILE_LOG = r(0, 94, WALL_TILE_WIDTH, 48)
export const WALL_TILE_ROWS = [22, 36, 50, 64] as const
/** Wide enough for `Reference No.` at 9 px mono; values and fields start right of it. */
export const WALL_TILE_LABEL_WIDTH = 72
export const WALL_TILE_FIELD = { reference: r(80, 22, 196, 14), amount: r(80, 40, 196, 14) } as const
export const WALL_TILE_STATUS = r(8, 60, 200, 16)
export const WALL_TILE_SUBMIT = r(216, 60, 60, 16)
/** Below the two fields, so the agent's label (under its tip on a field) never covers the numbers. */
export const WALL_TILE_CALLOUT = r(6, 66, 272, 26)
/** The verified stamp tile 1 draws over the window's empty lower area once Oryn's readback confirms the bill. */
export const WALL_SEAM_STAMP = r(4, 124, 108, 14)

/**
 * Cursor hot spots in tile-local pixels. Rows are read at x 138, where the label still fits to the right of the arrow
 * and clears the values; the fields are pointed at from their right end so the label (flipped left) sits under the field, clear of what was typed.
 */
export const WALL_TILE_POINTS = {
  start: [232, 34] as Vec2,
  /** The rows of the email or the purchase order the agent reads, one after another. */
  scan: [[138, 29], [138, 43], [138, 57]] as readonly Vec2[],
  reference: [262, 29] as Vec2,
  amount: [262, 47] as Vec2,
  submit: [246, 68] as Vec2,
  /** Where an agent that stopped on a missing purchase order rests: empty space below the rows. */
  rest: [262, 70] as Vec2,
} as const
export const WALL_CURSOR_SCALE = 0.42

/** Arrow plus pill is 14 + 304 authored px wide at scale 1; the pill flips to the left when it would run past the tile's right edge. */
export function wallCursorSide(x: number): 'left' | 'right' {
  return x + (14 + 304) * WALL_CURSOR_SCALE + 4 > WALL_TILE_WIDTH ? 'left' : 'right'
}

export const FILM2_WALL_ANCHORS: Readonly<Record<string, Rect>> = {
  'agent-wall': WALL_GRID,
  ...Object.fromEntries(Array.from({ length: WALL_TILE_COUNT }, (_, i) => [wallTileAnchor(i + 1), wallTileRect(i + 1)] as const)),
  'wall-tile-10-held': wallTileRect(WALL_HELD_TILE),
  'job-header': WALL_HEADER,
  'counter-processed': WALL_COUNTERS.processed,
  'counter-verified': WALL_COUNTERS.verified,
  'counter-held': WALL_COUNTERS.held,
  'counter-escalated': WALL_COUNTERS.escalated,
}
