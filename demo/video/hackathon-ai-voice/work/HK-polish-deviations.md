# HK-polish deviation register (2026-11-30)

For HK-assemble readers, VO-03 / VO-05, AUD-01, QA-01 and anyone re-running `work/build-hk01/02/04/14.mjs`. Owner decisions already taken (H-141 dark capture, H-139 no hover or outline, pill 620 px, H3 narration as scripted, nothing beyond `bob-review-notes.md` about Bob, `.example` hosts never back) were not reopened. Read with `HK-polish-notes.md`, `HK-polish-reading.md` and `HK-polish-transitions.json`.

## D1. Single empty-bone first frames: present at all three (owner item 1)
- **10.0 (hk-h1-intro)** hard cut from the dark presenter to the bone stage. Fixed: ring assembly starts one frame early (299/30) inside the hidden layer, so the cut frame carries ring 1 at about .28 opacity and the node and other rings follow on the 60 ms stagger. Every ring and the node settle one frame sooner (ring 3 at 10.787, was 10.82); nothing after 11 s changes.
- **62.0 (hk-h3b-ai)** cut from the lifecycle line art. Fixed: device card at .35 opacity on the cut frame (scene copy of the kit script: `kitAiValues` device line, guarded). Fade to 1 over 200 ms and scale .94 -> 1 over 500 ms unchanged.
- **159.0 (hk-h5-close)** cut from the white Command Center. Fixed: H-133 card at .35 opacity on the cut frame (scene copy of `kitImpactSetup` hold and `kitImpactRise` start, both guarded). Rise 10 px, 500 ms expo.out unchanged.
Reason for all three: every frame postable; an empty bone frame between two busy frames reads as a flash. The kit snippets are not edited; the patches live in the builders.

## D2. Challenge credit starts at 179.2 (was 180.0) and is larger
Storyboard H-153 starts the 400 ms fade at 03:00.00. The address is complete at 179.125, so the 0.875 s after it were dead and the film's last line held only 1.6 s. The fade now starts at 179.2 (scene-local 20.2), settles 179.6, holds 2.4 s to the last frame (motion.md: the last line at least 2 s; 0.3 s per word asks 2.7 s). Credit size 13 -> 16 px authored (24 px delivered; the URL is 27 px, so the credit stays subordinate; 557 of the 620 px pill width). Text and the 181.967 last frame (complete URL, credit, no caret) are unchanged. Deviation from H-153's start time: please accept or veto.

## D3. Legal source and caption lines raised to the reading floor
`Ardent Partners · Payables Place · 2026` 18 -> 28.5 px delivered on the H-018-H-020 card and on the H-138 card; `Average processing cost and time per invoice` 21 -> 28.5 px. They sit 10 px higher so the card keeps the same bottom padding. Storyboard sizes (11 px source) are authoring specs; the owner KIT-05a 12 px stands for the kit, this is a delivery-scale override in two scenes. Not raised: the McKinsey line (H-025, 16 words, already 1311 of 1920 px wide at 18 px; 28 px would need two lines and the owner decision KIT-05a D22 on its window stands).

## D4. `data-hold` on the H-020 stat card
The 3.04 s `dead_stretch` (36.77-39.80 s) is the storyboard's H-020 ("MOTION: static; no number change"). Marked deliberate in the builder; the craft warning is gone and nothing moves.

## D5. The 21 craft warnings of HK-assemble, verdicts (after the edits the check still reports 21: 15 `line_unread`, 6 `text_below_floor`; three original ones were fixed and two new ones surfaced)
| # | Warning (time) | Verdict | Evidence |
|---|---|---|---|
| 1 | text_below_floor, five H-009 chips, 20 px (16.1) | keep | storyboard 13 px authored; re-laying out the STG-02 chips around the wordmark would move the zoom-through hole; each name settles 1.17-1.40 s (needs 0.6-0.9) |
| 2-6 | line_unread, the same five chips, 0.23 s (17.775) | keep | the tool sees the zoom-through duplicate layer (17.6-18.0); first copies settle 1.20-1.43 s |
| 7 | dead_stretch 36.77-39.80 | **fix** | `data-hold` (D4); gone |
| 8 | text_below_floor, H2 stat source 18 px (34.03) | **fix** | 28.5 px (D3); gone |
| 9 | line_unread H2 `AP Specialist` 0.13 s (51.881) | keep | zoom-through duplicate 51.7-52.0; real copy settled 1.77 s (24.2-25.97) |
| 10 | text_below_floor H3a mini-card labels `Suggested` ... 20 px (55.3) | keep | STG-03 geometry at 13 px authored; 27 labels sit on 14 pinned nodes; labels settle 0.5-0.6 s each (0.7-0.97 s counting the slow camera drift) |
| 11 | text_below_floor H3b `Suggested` tag 17 px (71.1) | keep | STG-08 tag (11 px authored) inside a card; legible beside the proposal for 3.7 s |
| 12-15 | line_unread H3b rows 2, 3, `Approved cloud model`, `Agent-definition generation` (72.276) | keep | false positives from the H-047 push crop (the camera moves the diagram off the left edge from 72.1); each line settled 3.9-9.9 s before |
| 16 | text_below_floor H4b `Demonstration D1 · Priya · Mon 09:14` 18 px (89.0) | keep + decision | world-space label in a 24 px band above the NetSuite cards; cannot grow without covering product text; see D6 |
| 17 | line_unread H5 `Knowledge stays attached to evidence` (159.04) | **human decision** | D6 |
| 18 | line_unread H5 `Fewer repeated investigations` 1.01 s (160.01) | keep | 3 words at 0.3 s = 0.9 s; the tool's own floor adds 0.5 s |
| 19 | line_unread H5 `19.9% of invoices require manual exception handling` (164.02) | **human decision** | D6 |
| 20 | line_unread H5 Ardent source (164.02; was text_below_floor, fixed) | **human decision** | D6 |
| 21 | line_unread H5 `Cohort · Approval · Monitor` 0.99 s (167.02) | keep | 0.9 s needed |
| new | text_below_floor H5 `LOCAL: private evidence · exclusions · masking` 21 px (168.02) | keep | STG-08 diagram at its returning 14 px authored scale; settled 2.0 s |
| new | text_below_floor H2 `Illustrative comparison` tags 18 px (40.1) | keep + question | see Q2 |

## D6. Reading-hold conflicts that cannot be solved inside the slot (listed, none silently dropped)
Measured against 0.3 s per word from when the whole line has settled (`HK-polish-reading.md` has every line).
| Entry | Line | Words | Need | Have | Why it cannot be solved inside the slot |
|---|---|---:|---:|---:|---|
| H-133 (159-160) | `Knowledge stays attached to evidence` | 5 | 1.5 s | 0.8 s | the entry is 1.0 s; settle is already as early as the 10 px / 500 ms rise allows |
| H-138 (164-165) | headline | 7 | 2.1 s | 0.93 s | entry 1.0 s; the card is on screen from the cut (it scales .96 -> 1) |
| H-138 | `Ardent Partners · Payables Place · 2026` | 5 | 1.5 s | 0.93 s | same |
| H-143 (169-170) | `v1.0: cloud inference via LiteLLM` | 5 | 1.5 s | 0.83 s | fades in over 200 ms at 169.0; entry 1.0 s |
| H-064 (89-90) | `Demonstration D1 · Priya · Mon 09:14` | 5 | 1.5 s | 1.0 s in view, 0.17 s still | label is world-space and pans with the H-064 camera (89.0-89.6); the capture cuts to Zoom at 90.0 |
| H-025 (48-50) | McKinsey source | 16 | 4.8 s | 1.47 s still, 2.0 s in view | owner KIT-05a D22: stands |
| H-153 (179.2-182) | credit | 9 | 2.7 s | 2.47 s | the film ends; the last line holds more than 2 s: keep |
| H-036 (61-62) | 14 lifecycle labels | 14 | 4.2 s | 1.0 s | storyboard entry; the pair labels settled earlier (0.5-0.97 s each) carry it: keep |
Everything else passes: H1 type 1.5-4 s, lower-third 1.67-3.43 s, wordmark and credits 1.4-5 s, H2 roles 1.7 s, stat 3.4-6 s, failure panels 1.2-2 s, H3b rows 8.9 s, close type 2.0-3.6 s, URL 7 s. Slack of the voiced take (170-175) is 0.38 s at the end of H-147, not enough to help.

## D7. Transitions (timeline-derived) and the H-104 wipe
Every host join is a hard cut with no overlap (`timeline` rows touch exactly). In-scene overlaps, film seconds, from the scene schedules: morph 12.0-12.6 (overlap 12.4-12.6), zoom-through 17.6-18.0, morph 18.0-19.0 (overlap 18.5-18.7), zoom-through 25.4-26.0, match cut 28.0, glitch 42.1-42.2, paper wipe 44.0-44.6, glitch 46.5-46.6, zoom-through 51.7-52.0, Bob zoom-through 81.0-81.6, playbook zoom-through 101.4-102.0, match cut 163.0-163.6, connector wipe 166.2-166.7. The H-104 light-to-dark wipe is clip frames 30-41 of `hk-h4g-heal` = 134.0-134.4: 133.967 light, 134.0 wipe start, 134.2 mid, 134.367/134.4 dark; no other wipe overlaps it. The 181.967 last frame holds the complete URL, the credit and no caret. No busy-on-busy crossfade exists: every transition is a cut, a zoom-through, a match cut or a morph on bone; the H1 morph at 18.5 passes through a near-empty frame (a 40-px speck, std 4) for about 0.15 s: kept, it is the converge apex of H-010.

## D8. Safe areas, strip, legibility
Caption strip x128-1152, y630-688: 0 DOM-text frames touch it in any scene (`strip` = 0). Settled text (still, fully opaque) outside the 90 % action-safe box (settled-out90 in the raw file): only older H3a labels left at the frame edge while the camera travels the ring (the label of the current entry is always inside; `Compile · Simulate` leaves the top at 59.25-60.5 while later nodes are read), `Independent evidence` for 13 frames at the left edge of the H-047 push, and the hidden URL source copy. Settled text outside the 80 % title-safe box but inside 90 %: the H-001-H-005 and H-145-H-147 type and the lower-third (storyboard x80 authored = 120 px: H-001 "At x80 y150"), the H-021 / H-022 `Illustrative comparison` tag, the H3b diagram's `Scenario generation` card at the right edge, the H-055 `Oryn` mark at the top left (storyboard placement) and H3a ring labels at rest; no key line is covered by a face or a control. Fonts: 10 of 10 `@font-face` loaded; no weight 100-300 / 800 / 900 or `bold` anywhere. DOM text contrast on solid grounds: minimum 10.55:1 (161 samples across H1, H2, H3a, H3b, H5). Hatch sits beside solid text only (H3b rows, H-136/H-137 stills); `Passed — Expected Safe Escalation` and `Failed` read as separate rows and glyphs in the H4e capture (113 s). Cyan appears only at 117.5-120.5 (agent acting) and 142.5 (regression), plus the recorded Slack tab logo; the open ring at 10-18 stays open and the verified ring closes only at 145.4-145.77 after the readback.

## D9. Not changed, on purpose
Product captures, stills, takes, pointer paths, sidecars, camera moves (`kitCameraToAnchor` calls), `kitTransition` calls, `data-var-text` / `data-var-src` bindings, sub-28 px product UI text. No music, SFX, narration, captions or render.

## D10. Snapshot verdicts (`npx hyperframes snapshot`, read as PNG and contact sheets, all after the last edit unless noted)
| Film time (s) | Why | Verdict |
|---|---|---|
| 0, 181.967 | first / last frame of the film | 0: presenter, no type (type starts 0.5 s, H-001). 181.967: wordmark, complete URL, 24 px credit, no caret, marks: clean |
| 9.967, 10.0, 10.033 | cut, first-frame fix | lower-third on the take; 10.0 carries ring 1; 10.033 ring grown: no empty frame |
| 12.0 / 12.3 / 12.567, 13 | morph orbit -> open O (overlap 12.4-12.6) | rings dissolve into the O on bone; O stays open; clean |
| 17.6 / 17.8 / 17.967 / 18.0 | zoom-through the O hole (17.6-18.0) | chips scale through the hole, 17.967 equals 18.0: clean |
| 18.5, 18.967 | H-010 converge | 18.5 is the converge apex (40-px speck, about 0.15 s); 18.967 card and grid: kept |
| 25.4 / 25.7 / 25.967 / 26.0, 27.967 / 28.0 | H-013 -> H-014 zoom, H-015 match cut | card opens onto the invoice; 25.967 and 26.0 are the same frame; INV-48210 lands on itself: clean |
| 39 | H-020 stat card (changed) | caption and source 28.5 px, 24 px bottom padding, card unchanged otherwise: pass |
| 42.1 / 42.167, 44.0 / 44.3 / 44.567, 46.5 / 46.567 | glitch, paper wipe, glitch | one-element glitches; the wipe slides one sheet over the other on bone; no cyan, no busy crossfade: clean |
| 51.7 / 51.833 / 51.967 / 52.0 | H-026 -> H-027 zoom | Priya card opens onto the lifecycle mark, 51.967 equals 52.0: clean |
| 57, 61.967 | H3a midpoint and whole loop | camera travels the ring (labels at edges by design); 61.967 shows all 14 nodes and the six pair labels inside frame: pass |
| 62.0, 62.033, 67.5, 72.967 | H3b first frame, midpoint, last | 62.0 carries the .35 card; 67.5 diagram complete with `Suggested` and hatch beside text; 72.967 push to `Human review and authority`: pass |
| 73, 77.5 | Bob cut, review text | recording whole in its frame, unmodified: pass |
| 81.0 / 81.3 / 81.567 / 81.6 / 81.967 / 82.0 | Bob -> enrollment zoom (81.0-81.6) | `Oryn` fades by 81.2, the window opens onto the notice page; 81.967 equals 82.0: clean (81.1 shows partial page text inside the opening aperture, 2 frames) |
| 85, 87.967 / 88, 91.5, 94.967 / 95, 98.5 | H4a / H4b / H4c midpoints and cuts | product frames full, pointer visible, D1 label inside the NetSuite band: pass |
| 101.4 / 101.7 / 101.967 / 102.0 | playbook zoom (101.4-102.0) | sheet opens onto the empty Create Agent frame, 101.967 equals 102.0: clean |
| 105.5, 108.967 / 109, 113, 116.967 / 117, 119.5, 121.967 / 122 | agent, simulator, agent run, job cuts | `Passed — Expected Safe Escalation` rows and the single `Failed` are distinct (113); cyan only on the agent acting (119.5): pass |
| 127.5, 132.967 / 133 | job midpoint, cut into heal | outcome-unknown panel legible; cut frames identical in layout: pass |
| 133.967 / 134.0 / 134.2 / 134.367 / 134.4, 140 | H-104 wipe inside the heal clip | light 133.967, wipe 134.0-134.367, dark 134.4; no second wipe: pass |
| 145.4 / 145.6 / 145.77, 146.967 / 147, 153 | ring close, breadth cut, midpoint | ring closes after three Verified Complete rows only; map and HubSpot frames full: pass |
| 158.967, 159.0, 159.033, 159.5 | H5 cut and first frame (changed) | 159.0 carries the card at .35; 159.5 settled: pass |
| 163.0 / 163.3 / 163.567, 164.5, 166.2 / 166.45 / 166.7, 170.5 | match cut, stat card, connector wipe, take | card lands on the held tile; stat source 28.5 px; the connector reveal is one wipe; take at 170.5 has no type yet and the head is clear: pass |
| 175.5, 179.4 / 179.6 / 180.2 / 180.6 / 181.75 | end card, credit (changed) | wordmark grown; URL complete at 179.4 with caret; credit fades 179.2-179.6 and holds: pass |


## Owner decisions (2026-11-30: the agent's recommendations accepted; do not re-ask)
- **owner: short holds stand (Q1).** H-133, H-138 (headline and source) and H-143 keep their 1.0 s entries (0.8-0.93 s settled). No footage slot, take or section boundary moves to widen them; the 182 s picture and every host slot are locked. Captions (VO-03) must not repeat these lines in a way that depends on a longer hold; the spoken line carries them.
- **owner: `Illustrative comparison` tags stay (Q2).** They are the inventory's own GAP-STG-H-mismatch label ("add `Illustrative comparison` to distinguish from case records") on the abstract H-021 / H-022 panels, a truth label that says the panel is not a case record, not a mock or sandbox disclosure. ROADMAP SO-O3 / 0.2 forbid disclosure tags of the "this is a mock" kind; no such tag exists anywhere in the film. If a reviewer reads them as a disclosure tag, hide the `kit-fail-tag` elements (`data-var-text="failure-tag"`, ids `hk-h2-problem-fc-tag` / `-fm-tag`) in `build-hk02.mjs` with no timing change.
- **owner: H-064 label stands (Q3).** `Demonstration D1 · Priya · Mon 09:14` stays (GAP-STG-H-d1overlay, owner-approved); 1.0 s in view, 18 px, world-space with the capture.
- **owner: credit at 179.2 (Q4).** The challenge credit fades in 179.2-179.6 (storyboard H-153 says 180.0) and is 16 px authored; the last frame 181.967 is unchanged. AUD-01: the credit has no cue; the last typed character is 179.125.

## Notes for future agents
- **No recapture was needed or done.** `demo/oryn-prototype/` and every clip, still, sidecar and pin are untouched; the four edits are scene-builder changes only. `index.html` is unchanged (HK-assemble's version stands).
- **Rebuild:** `node work/build-hk01.mjs`, `-02`, `-04`, `-14` from `demo/video/hackathon/`. The first-frame, credit-size and credit-timing patches throw if the kit line they replace moves; after a kit sync, re-check them. Never hand-edit a generated scene.
- **Measure:** evaluate `work/qa-polish-reading.js` as `((src))(sceneId, sceneStartSec, slotSec)` in the preview page (strip the leading block comment, call through `tab.evaluate` as a string `(${src})(id, t0, dur)`); about 5 s per scene. Raw results of the last run: `work/HK-polish-reading-raw.json`; readable table: `work/HK-polish-reading.md`.
- **AUD-01 / VO-03 / VO-05 facts that changed:** frames 10.0, 62.0 and 159.0 are no longer empty (pop-card at 10.16 and 159.1 are still right); the credit appears 179.2; the URL's last character is 179.125; the last frame holds URL and credit with no caret from 181.0. The three hard cuts that carry a faint first element (10.0, 62.0, 159.0) need no sound of their own beyond the storyboard's.
- **Caption strip:** no DOM text in any scene touches x128-1152 y630-688; the product captures carry raster text that does reach the strip in some frames (HK-05 D14, HK-06). VO-03 captions must check those frames, not assume empty.
- **Do not re-open:** H-141 dark capture, H-139 no hover / outline, 620 px pill, H3 narration as scripted, Bob facts limited to `demo/video/footage/bob-review-notes.md`, real-looking address bars (never `.example`).
