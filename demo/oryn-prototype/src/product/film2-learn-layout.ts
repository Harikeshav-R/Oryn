import type { Rect, Vec2 } from '@/film'

/**
 * F2-SC-06 geometry: the Film 2 N5 Learn sequence (68 to 96 s), authored at 1280x720 (absolute canvas coordinates, the space
 * a timeline anchor is declared in). Five screens, one on at a time: Learn (f0 to f239: three demonstration cards, then the
 * Workflow Candidate), Playbook (f240 to f359), Agent draft (f360 to f479), Simulator (f480 to f659) and Release (f660 to f839).
 * Essential content ends at y 584, above the caption strip (y 600), and starts below the progress rail band (y 60). Nothing
 * here depends on the frame: a state shows or hides an element, it never moves one (the merge in S-502 slides inner cards by
 * `left`, never by transform), and nothing is scaled.
 */
const r = (x: number, y: number, width: number, height: number): Rect => ({ x, y, width, height })

/** Screen title row, every screen. */
export const LEARN_HEADER = r(48, 60, 1184, 52)

/** --- Learn (f0 to f239) ---------------------------------------------------------------------------------- */
/** `demonstration-cards`: the container, valid f0 to f149; the cards land inside it at f30, f60 and f90. */
export const LEARN_DEMO_CARDS = r(48, 128, 1184, 264)
/** The three demonstration cards, left to right: D1, D2, D3 (376 x 232, 28 px apart). */
export const LEARN_DEMO_CARD: readonly Rect[] = [0, 1, 2].map((i) => r(48 + 404 * i, 144, 376, 232))
/** `workflow-candidate`: valid f150 to f239. The merge starts at f150 (the cards slide together over 30 frames), the card is whole by f195. */
export const LEARN_CANDIDATE = r(48, 128, 1184, 400)
/** The five aligned step rows inside the candidate (the step labels, with a D1 D2 D3 mark each). */
export const LEARN_CANDIDATE_ROWS: readonly Rect[] = [0, 1, 2, 3, 4].map((i) => r(72, 224 + 52 * i, 1136, 44))

/** --- Playbook (f240 to f359) ----------------------------------------------------------------------------- */
export const PLAYBOOK_STEPS = r(48, 128, 768, 400)
/** `playbook-approval`: Marcus Webb's review card. The neutral `Approved for Guidance` chip appears in it on the click (f300). */
export const PLAYBOOK_APPROVAL = r(840, 128, 392, 264)
export const PLAYBOOK_STATUS = r(856, 256, 360, 40)
export const PLAYBOOK_APPROVE_BUTTON = r(1056, 328, 160, 44)

/** --- Agent draft (f360 to f479) -------------------------------------------------------------------------- */
/** The six generated sections, titles only. */
export const DRAFT_SECTIONS = r(48, 128, 704, 420)
export const DRAFT_SECTION_ROWS: readonly Rect[] = [0, 1, 2, 3, 4, 5].map((i) => r(72, 188 + 56 * i, 656, 48))
/** `agent-scope`: scope chips (pop at f390, f420, f450) and the stop rule (on screen from f360). */
export const DRAFT_SCOPE = r(776, 128, 456, 240)
export const DRAFT_CHIPS: readonly Rect[] = [r(792, 184, 96, 36), r(900, 184, 112, 36), r(1024, 184, 160, 36)]
export const DRAFT_STOP_RULE = r(792, 248, 424, 96)

/** --- Simulator (f480 to f659) ---------------------------------------------------------------------------- */
/** `simulation-results`: the suite card: id, ring, progress, 28 tiles and, from f570, the result line. */
export const SIM_RESULTS = r(48, 128, 1184, 360)
export const SIM_RING = r(1176, 144, 32, 32)
export const SIM_PROGRESS = r(72, 160, 700, 40)
/** 28 tiles, 14 columns by 2 rows (72 x 56, 9 px apart), in scenario order. */
export const SIM_TILES: readonly Rect[] = Array.from({ length: 28 }, (_, i) => r(72 + 81 * (i % 14), 224 + 64 * Math.floor(i / 14), 72, 56))
export const SIM_RESULT_LINE = r(72, 380, 1136, 72)

/** --- Release (f660 to f839) ------------------------------------------------------------------------------ */
/** `agent-approval`: the release card. Scope and stop rule stay visible; the separate Tier 3 posting line sits in it. */
export const RELEASE_CARD = r(48, 128, 1184, 400)
export const RELEASE_CHIPS: readonly Rect[] = [r(72, 248, 96, 36), r(180, 248, 112, 36), r(304, 248, 160, 36)]
export const RELEASE_STOP_RULE = r(72, 304, 520, 40)
export const RELEASE_POSTING_LINE = r(72, 360, 760, 40)
export const RELEASE_APPROVE_BUTTON = r(1040, 440, 168, 44)

/** Pointer hot spots (the arrow tip), each inside the anchor it moves to and clear of text. */
export const LEARN_POINTS = {
  /** Marcus starts inside the playbook approval card, left of the status chip. */
  playbookStart: [900, 220] as Vec2,
  /** Inside Approve (the click at f300). */
  playbookApprove: [1136, 350] as Vec2,
  /** Marcus starts inside the release card, left of the Approve button. */
  releaseStart: [900, 460] as Vec2,
  /** Inside Approve (the click at f720). */
  releaseApprove: [1124, 462] as Vec2,
} as const

export const FILM2_LEARN_ANCHORS: Readonly<Record<string, Rect>> = {
  'demonstration-cards': LEARN_DEMO_CARDS,
  'workflow-candidate': LEARN_CANDIDATE,
  'playbook-approval': PLAYBOOK_APPROVAL,
  'agent-scope': DRAFT_SCOPE,
  'simulation-results': SIM_RESULTS,
  'agent-approval': RELEASE_CARD,
}
