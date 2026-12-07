# F: Timeline audit

## Table rows

| # | invariant | source | clip and frames | evidence | result | fix or owner step |
|---|---|---|---|---|---|---|
| 1 | Event boundary support | `src/product/clip-specs-film2.ts:221-254`, PRT-02–07 deviations | All nine clips | Parsed durations: 480, 540, 840, 720, 720, 540, 420, 660, 180; total 5,100. Pointer and click boundaries below match the recorded deviations. | pass | Full storyboard and SFX audit belongs to clip auditors. |
| 13 | Pointer visibility support | `clip-specs-film2.ts:25-61,89-101,109-146,152-213`; PRT-03:9, PRT-05:9, PRT-06:11, PRT-07:13 | All 5,100 frames | Resolved pointer visibility windows below; wall sidecar pointer hidden f0–719. Cursor tint and surface-drawn rings are outside this check. | pass | Cyan semantics belong to clip auditors. |
| 14 | Locked camera | `src/film/timeline.ts:153-200`; ROADMAP 0.9 | All 5,100 frames | Every `resolveFrame` camera is x640, y360, zoom 1; zero exceptions. | pass | This does not independently inspect CSS transforms. |
| 15 | Timeline contract | `src/film/timeline.ts:214-316,396-435`; `scripts/author-product-clips.ts:117-179`; `src/film/cursor.ts:62` | All 5,100 frames | All nine parsed; each `validateTimeline` returned `[]`; anchor mismatches 0, reverse digest mismatches 0, seeded shuffled digest mismatches 0. All named click targets land inside their rect. `diff -r` after regeneration empty; all old and Film 2 timelines byte-identical to pre-run snapshot. N9 declares 11 spec overlay events, exceeding the specified limit of 10. | defect | N9 owner: reduce overlay declarations to at most 10 without changing the visible sequence, or seek explicit owner approval to amend the limit. |
| 16 | Anchor visibility support | `scripts/author-product-clips.ts:117-174`; PRT-02–07 deviations | All anchors, all 5,100 frames | Per-frame rendered `anchorHidden` plus modal occlusion compared with `resolveFrame` anchor visibility: 0 mismatches. Anchor counts by clip: 5, 5, 6, 11, 19, 8, 7, 11, 4. | pass | Storyboard-specific highlight windows belong to clip auditors. |

### Pointer windows

| Clip | Visible local frames | Result |
|---|---|---|
| N2 work | 0–359 | pass |
| N3 observe | 0–539 | pass |
| N5 learn | 240–359, 660–839 | pass |
| N6 agent detail | 0–719 | pass |
| N6 agent wall | none | pass |
| N7 verify | none | pass |
| N8 guide | 0–419 | pass |
| N9 heal | 0–209, 300–389, 540–659 | pass |
| N11 value | none | pass |

These are sidecar visibility windows. The first visible frame can have pointer alpha 0, as explicitly accepted in the shared context.

### Click landings

`landingFrame` computes each listed frame. The containing anchor is checked against its visible sidecar rectangle with `containsPoint`; the single explicit `target` is also checked by `validateTimeline`. Inert clicks have no explicit `target`, so their containing rectangles are reported rather than represented as named targets.

| Clip | Landing frames → containing anchor(s) | Explicit targets / result |
|---|---|---|
| N2 | 30 → `work-email`; 150 → `work-po`; 210 and 270 → `work-invoice`; 330 → `work-tracker`, `work-tracker-status` | All five inert; no targets; pass |
| N3 | 30 → `observation-toggle`; 270 → `masked-bank-account` | Both inert; no targets; pass |
| N5 | 300 → `playbook-approval`; 720 → `agent-approval` | Both inert; no targets; pass |
| N6 detail | 540 → `submit-bill` (also `detail-window`, `agent-cursor`) | Explicit target `submit-bill`; non-inert `AGENT_SUBMIT`; pass |
| N6 wall / N7 / N11 | No clicks | pass |
| N8 | 60 → `guided-invoice`; 360 → `handling-fee-line` | Both inert; no targets; pass |
| N9 | 330 → `correction-field`; 570 → `marcus-approval` | Both inert; no targets; pass |

### Spec overlay event counts

N2 2; N3 1; N5 1; N6 detail 5; N6 wall 0; N7 0; N8 1; **N9 11**; N11 0. These count `spec.overlays` declarations, not automatically generated `anchor:` events or pointer events.

## Defects

- `src/product/clip-specs-film2.ts:125-138`, N9 f0–629: `HEAL.overlays` contains 11 authored overlay events, exceeding invariant 15's maximum of 10 per spec. The final caret-off event is `film/film2/f2-n9-heal.timeline.json:78`, f629, seq 100. It does not currently collide with another event at that frame. Reduce declarations without changing cursor identities, visibility, or caret timing; alternatively obtain explicit approval to change the limit. No source changes made.

## Commands run and results

- From the prototype directory, copied `film/` to `/tmp/f2prt08-f/film-committed`, ran `bun scripts/author-product-clips.ts`, then `diff -r /tmp/f2prt08-f/film-committed film`: exit 0, empty output. No restoration was needed. `git status --short film/` and `git diff --stat HEAD -- film/hackathon film/launch film/sample src/product/clip-specs.ts` both produced empty output.
- `bun run /tmp/f2prt08-f/audit.ts`: all nine parsed and validated; measured all local frames using registered surfaces, `resolveFrame`, static markup, `anchorHidden`, and `occludedAnchors` (which uses `mostlyCovered`). Forward, reverse, and Fisher–Yates shuffled renders used SHA-256 markup digests and an LCG seeded `0x12345678`; all 5,100 digests agreed in both other orders. This measures static markup, not browser screenshots or paint timing.
- `bun test src/product/timelines.test.tsx scripts/capture.test.ts scripts/film2-compat.test.ts`: 131 pass, 0 fail, 904,828 assertions; 71.07 s.
