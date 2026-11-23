# HK-03 notes (2026-11-23): H3 closed lifecycle, H-027-H-036

Tempo: 30 fps, scene-local 0-10 s (300 frames) = film 52.0-62.0, host `hk-h3a-lifecycle` 52/10 (index.html untouched). No audio, no captions (HK-00 D2).
Generated: `node work/build-hk03.mjs` writes `compositions/hk-h3a-lifecycle.html` from `assets/kit/snippets/` (stage, camera.js, identity: lifecycle, orbit, microcards) plus the scene artifacts (KIT-04 D18). Edit the builder, not the output. No media.

| Local | Film | Entry | On screen | Motion (scene-local s) |
|---|---|---|---|---|
| 0-1 | 52-53 | H-027 | HK-02's last frame: wide, `CLOSED LIFECYCLE`, open orbit, node at 324 deg | ring draws 0-0.7 (expo.out); node 324->364 deg 0-0.7 |
| 1-2 | 53-54 | H-028 | `Observe`, desktop card + consent toggle | camera 1.0-1.6; label 1.1-1.3; card 1.1-1.5; node 364->404 1.0-1.5 |
| 2-3 | 54-55 | H-029 | `Understand`, source card (x376) + evidence card (x530), line | cards 2.0 (+2 f); line 2.2-2.7 |
| 3-4 | 55-56 | H-030 | `Review · Publish`, `Suggested` reviewer card upper-left | nodes 3.0 / +5 f; card 3.0-3.4 |
| 4-5 | 56-57 | H-031 | `Compile · Simulate`, definition sheet + test grid | nodes 4.0 / +5 f; cards 4.0 (+2 f) |
| 5-6 | 57-58 | H-032 | `Authorize · Execute`, approval gate, execution card, `Owner approval` | gate 5.0-5.333; owner 5.0; exec 5.2-5.6 |
| 6-7 | 58-59 | H-033 | `Verify · Diagnose`, incident frame (question circle), `Independent readback` | frames 6.0-6.5 (+2 f) |
| 7-8 | 59-60 | H-034 | `Correct · Repair`, `Human correction` + `Bounded change`, joining line | cards slide 8 px 7.0-7.5; line 7.2-7.7 |
| 8-9 | 60-61 | H-035 | `Re-evaluate · Release`, test grid, release gate, `Regression suite` | cards 8.0; gate 8.2-8.533 |
| 9-10 | 61-62 | H-036 | fourteen singles, release -> observe chevron, every card | camera 1.2->1 9.0-9.7; pairs out 9.0-9.167, singles in 9.167-9.367; link 9.2-9.5 |

Node (KIT-04 D10, owner D1): +30 deg per entry at each entry start, 0.5 s power2.inOut (H-029 404->434 ... H-035 584->614 = 254 deg), held in H-036. HK-02 holds the incoming node at 324 deg (its builder, owner D1).

Camera: one 0.6 s camera.js move per entry at its start to scale 1.2 (H-028-H-035), centred halfway between the ring centre and the entry's new content; the builder shifts the pose only as needed so every new label and card sits in the action-safe frame and nothing but the ring stroke ever crosses the reserved strip y630-688 (checked on 31 samples of every move, incl. the pull-back). Poses (world centre): H-028 (475,302.5) H-029 (549,242.5) H-030 (530,215.6) H-031 (766,250.4) H-032 (821.8,320.5) H-033 (802.2,406.6) H-034 (648.5,453.3) H-035 (482,401).

Checks (after the owner decisions, HK-02 rebuilt too): lint 0 errors; `check --json` ok, 0 errors. QA `work/qa-hk03.js` (preview page): 300 frames forward, reverse and 300 mulberry32 seeks reproduce on all 56 animated elements (0 mismatches); 0 frames with visible cyan, 0 executing nodes; orbit rings `328 32` on every frame (never closed); node never in the gap; heading on every frame; last frame: 14 singles, 14 cards, 4 strokes drawn, link 1, ring `360 0`, nodes in exact order. `work/qa-hk02.js`: 81 elements, 0 mismatches, 0 cyan, 0 source gaps, 0 Gartner frames.
Seam: film 51.967 vs 52.000 differ only by dot-grid anti-aliasing (186 px > 8 levels, max 34/255, no cluster > 20 px); 51.933 vs 51.967 inside HK-02 shows the same noise (351 px, max 37). 52.033 is the first frame of the ring draw.
Snapshots: `work/hk03-snaps/` (seam 51.5 / 51.967 / 52.0 / 52.033, ring draw 52.5, every entry midpoint, pull-back 61.35, last frame 61.967; the first pass also covered every boundary -1 f / +0 f and label settled frames); orbit zoom at 52.0 / 56.5 / 61.967 confirms the node at 324 / 464 / 614 deg.

Reading (first fully shown -> scene end): Observe 53.3 (8.7 s), Understand 54.2 (7.8 s), pairs 55.2 / 56.2 / 57.2 / 58.2 / 59.2 / 60.2 until 61.167 (6.0 / 5.0 / 4.0 / 3.0 / 2.0 / 1.0 s), twelve singles 61.367-62.0 (0.63 s each).
Warnings weighed and left: `line_unread` x12 on H-036 singles (storyboard-limited, KIT-04 D9 / prompt: not extended into H-037), `text_below_floor` (13-14 px spec labels, KIT-04 D23), `composition_file_too_large` (inlined kit), `dead_stretch` / `first_frame_empty` / `film_silent` / `audio_none` (other scenes are placeholders, no audio). HK-02's `line_unread` on `AP Specialist` (0.13 s) remains: it is HK-02's crossing zoom, not a film-end artefact.

Risks: none open. H-036 singles 0.63 s (storyboard-limited). Deviations and owner decisions: `work/HK-03-deviations.md`.
