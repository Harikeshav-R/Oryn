# HK-04 notes (2026-11-23): H3 local and cloud AI boundary, H-037-H-047

Tempo: 30 fps, scene-local 0-11 s (330 frames) = film 62.0-73.0, host `hk-h3b-ai` 62/11 (index.html untouched). No audio, no captions (HK-00 D2).
Generated: `node work/build-hk04.mjs` writes `compositions/hk-h3b-ai.html` from `assets/kit/snippets/` (stage, camera.js, diagrams `ai-boundary`, KIT-05b). Edit the builder, not the output. No media, no wordmark.

| Local | Film | Entry | On screen | Motion (scene-local s; KIT-05b helpers, setup first) |
|---|---|---|---|---|
| 0-1 | 62-63 | H-037 | hard cut; device card, lock, `LOCAL: private evidence · exclusions · masking` | kitAiDevice 0-0.5 (.94 -> 1, opacity 0.2) |
| 1-2 | 63-64 | H-038 | rows `capture` / `deterministic validation` / `encrypted storage`, hatch fields | kitAiMask rows 1.0-1.2; covers sweep 1.0-1.467 (14 f, 2 f apart) |
| 2-3 | 64-65 | H-039 | `Purpose authorization` (closed), arrow, grey branch to stop octagon | kitAiRoute blocked 2.0-2.6 |
| 3-4 | 65-66 | H-040 | gate opens; `Oryn-managed LiteLLM gateway`, `Approved cloud model` | kitAiRoute allowed 3.0-3.5 |
| 4-5 | 66-67 | H-041 | route footnote (wide, scale 1.0) | kitAiFootnote 4.0-4.333 (10 f) |
| 5-6 | 67-68 | H-042 | five cards fan, `Workflow discovery` foremost | kitAiFan 5.0-5.767 (0.5 s, 2 f stagger) |
| 6-7 | 68-69 | H-043 | `Agent-definition generation`, dashed connector + `Suggested` | kitAiForward 2 + kitAiSuggested 6.0-6.4 |
| 7-8 | 69-70 | H-044 | `Scenario generation` + unlabelled test oracle | kitAiForward 3 7.0-7.4; oracle 7.0-7.333 (10 f) |
| 8-9 | 70-71 | H-045 | `Verification assistance` -> dotted -> `Independent evidence` | kitAiForward 4 8.0-8.4; evidence 8.0-8.467 (14 f) |
| 9-10 | 71-72 | H-046 | `Repair proposals` + `Suggested` tag; human gate; dashed review connector | kitAiForward 5 9.0-9.4; kitAiHumanGate 9.4-9.9 |
| 10-11 | 72-73 | H-047 | `Human review and authority` weight; camera to the right third | kitAiAuthority 10.0-10.2; camera 1 -> 1.4 at (821,410) 10.0-10.6, held |

Camera: wide (camera.js frame-0 pose) until H-047; one 0.6 s power2.inOut move. End pose: gate (shadow + weight) viewport x871-1179 (right third), label inside title-safe, `Repair proposals` + tag whole; device and evidence box cropped at the left edge (deviations D5).

Checks: lint 0 errors; `check --json` ok, 0 errors. QA `work/qa-hk04.js` (preview page): 330 frames forward, reverse and 300 mulberry32 seeks reproduce on all 38 animated elements (0 mismatches); 0 cyan frames; gate leaves scaleX 1 on every frame before 65.0; only `ai-link-review` ends on the human gate (0 other visible connectors); `Suggested` first 67.433 (tag, recessed) / 68.233 (connector label), 0 gaps to 73.0; 0 strip intersections (labels, cards, flat boxes, connectors) on any frame; 0 check glyphs. Last frame: leaves 0.2 (open), weight 1, five cards 1.
Seam: H-037 is a hard cut (61.967 = HK-03's settled ring, 62.0 = bone stage, device starts 62.033). H-048 hard cut: 72.967 is the held H-047 pose, 73.0 is HK-05's frame (placeholder now). No transition layer either side.
Snapshots: `work/hk04-snaps/` (62 stills + 7 contact sheets): seam, every entry midpoint, every boundary -1/0/+1 f, settled labels, gate 64.967/65.0/65.033/65.2, fan over the footnote 67.033-67.3, camera 72.0/72.3/72.6, last frame 72.967, 73.0.

Reading (first fully shown in frame -> last in frame; 0.3 s/word): device heading 62.2-72.3 (10.1/1.5), rows 63.2-72.267, `Purpose authorization` 64.2-73.0, gateway 65.3, cloud 65.333, footnote 66.333 (6.67/2.7), cards 67.5 / 68.367 / 69.367 / 70.367 / 71.367, `Suggested` 68.4 and 71.367, `Independent evidence` 70.167, `Human review and authority` 71.7-73.0 (1.3/1.2). All pass.
Warnings weighed and left: `line_unread` closing-line x9 (film-end artefact: HK-05+ are placeholders; also counts the H-047 camera as change), `line_unread` `deterministic validation` 0.17 s (the H-047 camera crops it out at the left edge, 72.27-72.43; it read 9 s before), `text_below_floor` (12-14 px spec sizes, KIT-05b D8), `composition_file_too_large` (inlined kit), `first_frame_empty` / `dead_stretch` / `film_silent` (other scenes are placeholders, no audio); HK-02 warnings unchanged.

Risks: none open. Owner decisions 2026-11-23: H-047 camera 1.4 at (821,410) (D5), kit-internal offsets unquantized (D3), clean hard cut to H-048 (D10). Register: `work/HK-04-deviations.md`.
