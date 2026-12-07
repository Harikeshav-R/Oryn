# HK-10 deviation register (2026-11-23)

For HK-11 (H-092 incoming), VO-03 / VO-04, AUD-01, HK-assemble and anyone re-running `work/build-hk10.mjs`. This register lists everything that differs from the HK-10 prompt, the storyboard (H-084-H-091) or the inventory (SC18-SC20, DAT-05 / DAT-06, decisions 3, 5, 9 and 13). Earlier owner decisions are cited, not asked again. Owner decisions taken on this register (2026-11-23: D1 and D2 during the step; D3-D5 afterwards, the agent's recommendations accepted) are marked **owner** and summarised in "Owner decisions" at the end.

## D1. The first CAP-06 capture lacked the H-091 Deploy click and four storyboard motions; stopped and re-captured **owner**
The stop rule fired on the decoded capture (`work/hk10-snaps/cap06-evidence.png`, `cap06-rule-drawer.png`). The pointer pressed `Approve release` at f222 and `Confirm scope` at f234. `Deploy` was enabled on f234-239 but never pressed. The prompt says "Preserve the cut and Deploy click from the capture"; there was no such click. The capture also lacked:
- the H-085 / H-090 150 ms result settle (totals static from the cut);
- the H-087 400 ms comparison underline;
- the H-084 / H-089 bar filling to 100% (it reached 26 of 28, then cut).

The owner chose to re-capture both the Deploy click and the motion. This supersedes the BOB-09 owner decision (2) in ROADMAP, "`hk-h4e-simulate` is not changed and gets no Deploy press".

## D2. CAP-06 re-capture: what changed in the prototype **owner**
The owner picked the recommended option for two choices:
- **H-091 order:** the scope is confirmed off screen at the f210 cut. Three presses (confirm, approve, Deploy) cannot fit in 30 frames, because each travel takes at least 11 frames.
- **Deploy landing:** the Deploy press lands on the last frame, f239.

Files changed in `demo/oryn-prototype/`:
- `src/product/clip-specs-simulate.ts` (`HK_H4E`):
  - `runFrames` 15 -> 14, so the bar is full on f29 and f179, the last running frames;
  - `cut(210, OPEN SC18, CONFIRM_SCOPE)`;
  - `Approve release` travels f211-221 and presses at f222;
  - the `Deploy` press travels f228-238 and lands f239 with `OPEN_SCREEN SC21`. The click has no target because the gate is replaced on its landing frame, as the rule link's is at f105.
- `ResultsScreen.tsx`: in film mode, the three totals and `N/28 intended outcomes correct` rise 6 px and fade in over 150 ms after `COMPLETE_SIMULATION` (`motionProgress`).
- `EvidenceDrawer.tsx`: when AP-RULE-009 is read from a replay, a 2 px ink underline draws under `at or below 2.00% auto-accept` over 400 ms (12 frames) from `OPEN_DRAWER`.
- `contract.ts`: `motionProgress(film, type, durationFrames = 4.5)`.
- `simulate-timelines.test.tsx` (H-084 / H-085 / H-087 / H-090 / H-091) and the README clip table.

Verification:
- `author-product-clips.ts` reports no problems. `bun test src/product` had 930 passing before the test update, and `simulate-timelines` passes 37/37 after it. Typecheck and eslint pass.
- `capture.ts` is deterministic, with reverse seeks matching. New sha256: mp4 `0ff14811…`, sidecar `80d0913d…`. ffprobe: 2560x1440, 30/1, 240 frames, no audio.
- BOB-13 audit: 17/17 PASS. Frame 0 is unchanged.
- `lk-l8-simulate` was not re-captured. Its timeline JSON is unchanged; only its rendering of the settle and underline would differ on a future capture.

## D3. H-091 differs from the storyboard **owner**
- The storyboard SCREEN shows all four rows already checked at entry. The capture shows 5/5, 28/25 and 6/5 checked from f210, with Owner approval Pending until Marcus's press at f222 (decision 5: checks appear only on the real event). The prompt allows this ("only now can previously pending checks appear").
- The storyboard says "Marcus's recorded owner approval". The row reads `Owner approval · Satisfied · Release approved`. Marcus is named only in the shell header (`Marcus Webb · Workflow Owner`), who presses it.
- The storyboard MOTION reads "status changes to v1.0, Stage 3 Supervised Assist". The product shows `Release target: v1.0 · Stage 3 Supervised Assist` from f210 as the target. After approval, the ladder's Stage 3 reads `Gate satisfied` and the gate header `Satisfied`. No "released" status appears before the Deploy press, and the press itself only opens the queue (BOB-09 owner (1): Deploy starts nothing). So nothing implies that publication or Deploy granted execution.
- The gate wording stays `5/5 verified human examples`, `28/25 representative scenarios`, `6/5 edge/negative` (HK-09 D4 owner), not `5/5 examples`, `28 passing scenarios`, `6 edge/negative`.
- The scope reads `Scope confirmed` from f210 without an on-screen press (D2).

**owner** Recommendation accepted: keep the product's gate wording, `Release approved` row and `Release target:` line as captured.

## D4. Seam at 117.0: one queue frame, and a selection state that differs from HK-11's frame 0 **owner**
The Deploy press lands on f239 (116.967). That frame shows SC21 with the recorded pointer at (1190,606). HK-11's `hk-h4f-job` frame 0 starts on SC21 with its pointer at the same point (`start: centre(deploy)`), so the click match-cuts into H-092. The two queue states differ:
- f239 shows `Proposed selection` with `Proposed` rows and a disabled `Confirm job scope`;
- hk-h4f-job f0 replays `CONFIRM_SELECTION` as an f0 cut, so it shows `Selection fixed · 11 invoices` with `Fixed` rows and an enabled `Confirm job scope`.

Measured mean |diff| between f239 and hk-h4f-job f0: 2.6 levels over the frame.

**owner** Recommendation accepted for HK-10: the one-frame `Proposed` queue on f239 stays. If the owner later wants the two frames identical, that is an HK-11 / CAP-07 change: drop `CONFIRM_SELECTION` from hk-h4f-job's f0 cut and show the confirmation in-clip. HK-10 must not draw over it.

## D5. Camera: full frame throughout; camera.js not copied **owner**
The prompt's KIT INPUTS step asks to copy `camera.js` and call `kitCameraToAnchor` with sidecar rectangles. The storyboard specifies no camera for H-084-H-091: every MOTION line is product motion, and "Unless specified, the camera is 1.0 scale". The storyboard wins (SO-O10), as in HK-08 D3 and HK-09 D5 (owner): there is no move, so there is no helper (no dead helpers).

At the full frame:
- every recorded press and hover (f15, 45, 71, 105, 135, 165, 222, 239) is above the strip;
- every storyboard string is legible in the 1080p zoom crops.

The sidecar anchors serve the guards, the QA and the crops. Because there are no moves, the prompt's landing check (within 1 px) has nothing to test. The registered timeline is empty.

**owner** Recommendation accepted: full frame f0-239, no `kitCameraToAnchor`, no `camera.js` copy; the prompt's KIT INPUTS step 0 is overridden by the storyboard.

## D6. Product wording and glyphs (the capture is the evidence; the scene paints nothing)
- Status glyphs are distinct: Passed is a green check, `Passed — Expected Safe Escalation` a green bent arrow in a circle, Failed a red X-diamond (muted at 0 Failed). Replay: `Expected: accept` with a check in a circle, `Actual: escalate` with an X in a circle. While a run executes, tiles and safe-case rows show neutral dots (`Executed`) and a running glyph, with no verdict (DAT-05).
- No triangle anywhere in the capture (decision 9).
- Strings beyond the storyboard: `Not Run · 0 of 28`, `Normal 22 · Edge 2 · Negative 4`, `27/28 intended outcomes correct` (v0.1), the replay's `SCN-022 · v0.1 · Failed`, the rule drawer's `Variance threshold · Owner: Daniel Okafor`, `Exactly 2.00% auto-accepts. Only a variance above 2.00% requires Tier 3 approval.` and `… Opening this does not approve, publish or verify anything.`
- In the compare, v0.1's row reads `≥ 2.00% requires approval` against v0.2's `> 2.00% requires approval`, with `v0.1 · Failed evaluation` / `v0.2 · Proposed correction` and `Both evaluations are immutable …`. The storyboard asks for "v0.1 → v0.2"; the product shows the two column headings.
- The rerun list reads `Missing Purchase Order` (twice), `Duplicate invoice`, `Over-threshold variance`, `ERP timeout`, `Unreadable PDF` (SC19 exact).

## D7. Cyan (decision 3, KIT-04 D24)
The scene paints none (builder guard; QA: 0 CSS cyan). Capture pixels (r<140, g>150, b>190) at the identity pose:
- **f15-29 (109.5-110.0):** the first frame has 5 px at the press. The bar fills to the last running frame.
- **f165-179 (114.5-115.0):** the second run, the same way; f165 has 5 px.
- **Every other frame:** 0 px at the scanned 1280×720 scale, including completion frames f30 / f180 and all SC20 / SC18 frames.

Each interval equals the sidecar's running state, from the press landing to the last frame before `COMPLETE_SIMULATION`. The bar is full on f29 / f179. The storyboard's "cyan switches off at completion" is the hard cut to results.

## D8. Recorded pointer against the storyboard cursor (HK-05 D10, KIT-05c D10)
No pointer is drawn (QA: 0 pointer-like elements, 0 CSS cursors). Per entry:

| Entry | Storyboard cursor | Recorded pointer |
|---|---|---|
| H-084 | (1020,600) -> Run suite | from (1000,346) to (1100,160), press f15 |
| H-085 | to the Failed row | hover (448,528) f45-59 |
| H-086 | click the Failed row | press (442,532) f71 |
| H-087 | (840,350) -> rule link | from (442,532), press (1040,332) f105 |
| H-088 | Compare versions | press (928,599) f135 |
| H-089 | Run suite | press (1100,160) f165 |
| H-090 | none | hidden f180-209 |
| H-091 | (1000,590) -> Deploy | rest (900,470) f210, press Approve release (1203,473) f222, press Deploy (1190,606) f239 |

## D9. Timing and quantization (HK-03 D8)
Scene-local time = absolute − 109.
- Product timings are the capture's: 500 ms Run travel = 15 f; a run = 14 f of execution; 150 ms settle / drawer = 4.5 f (product ease); 400 ms underline = 12 f.
- Capture cuts:
  - f30 (110.0), f120 (113.0), f150 (114.0), f180 (115.0) and f210 (116.0) are on the 0.5 s grid;
  - f71 (111.367) and f239 (116.967) are presses that change the screen, off the grid; AUD-01 must not snap them;
  - f105 (112.5) and f135 (113.5) are presses on the grid.
- AUD-01 candidates on recorded frames: tick-click f15 (109.5), arc-hum f15-29, glitch-short on the f30 result, tick-click f71 / f105 / f135, arc-hum f165-179, stamp-verify near f180, tick-click f222 (116.4) and f239 (116.967).

## D10. Reading holds (storyboard-limited windows; capture text is the evidence)
| Text | On screen | Settled from | Hold |
|---|---|---|---|
| `SIM-AP-RECON · 28 scenarios` + v0.1 | 109.0-110.0 | — | 1.0 s |
| 21 / 6 / 1 | 110.0-111.367 | 110.15 | 1.2 s, then under the replay overlay and drawer to 113.5 |
| `variance_exactly_2.00pct` / `Expected: accept` / `Actual: escalate` | 111.4-112.5 | — | 1.1 s, and again in the rule drawer to 113.0 |
| AP-RULE-009 sentence | 112.5-113.0 | 112.65 | 0.5 s; underline complete 112.9 |
| v0.1 / v0.2 compare | 113.5-114.0 | — | 0.5 s |
| six safe cases (rerun list) | 114.0-115.0 | — | 1.0 s |
| 22 / 6 / 0 and `28/28 intended outcomes correct` | 115.0-116.0 | 115.15 | 0.85 s |
| `Release target: v1.0 · Stage 3 Supervised Assist` | 116.0-116.967 | — | 0.97 s |
| four checked rows | 116.4-116.967 | 116.55 | 0.42 s |

All are below the 0.3 s-a-word rule; the 1 s storyboard entries set the limit. VO / captions should not restate them.

## D11. Caption strip [128,630,1024,58]
There is no caption host or cue (HK-00 D2). The guards keep these clear of the strip on every hold frame:
- the relied anchors;
- the measured text boxes: SC19 scenario labels (end y614), replay text (y398), AP-RULE-009 text (y383), Stage 5 label (y630).

Content that does sit in the strip:
- **SC18 footnote** `Stages 4 and 5 are locked …` (y648-674) on f210-238. HK-09 D6 owner ruled that a subtitle may cover it.
- **SC19 grid host:** its bottom hairline (to y636) on f0-29 / f150-179.

## D12. Not built here
No VO captions, SFX, music or render. The storyboard's "Scenario labels remain ink mono" holds in the capture. The SC19 Cancel state (P1) is not shown.

## D13. Process
- `history begin --who opus --label "HK-10"` ran first (only HK-09 docs had changed outside the app). SO-O1 skills were read and `events` sent.
- Registers: HK-07-HK-09 were read in full; HK-00, HK-02-HK-06, the KIT registers and the stage-kit README via two read-only digests.
- The registry was not searched, because there is no new named visual.
- Frames were extracted with ffmpeg to /tmp for measurement and deleted afterwards. The preview answered 200.

## Owner decisions
- **owner (2026-11-23, during HK-10): stop and re-capture (D1)** for the Deploy click and the four motion beats.
- **owner (2026-11-23, during HK-10): CAP-06 re-sequence (D2).** The scope is confirmed at the f210 cut, approval comes at f222, and the Deploy press lands on f239, opening SC21.
- **owner (2026-11-23, recommendations accepted): D3** the H-091 product wording (`28/25`, `6/5`, `Release approved`, `Release target: v1.0 · Stage 3 Supervised Assist`) stays as captured. **D4** the f239 queue frame with its `Proposed` selection stays; any match with hk-h4f-job f0 is an HK-11 / CAP-07 change. **D5** full frame throughout with no camera move, transition or `camera.js`.
- **Still open (not a blocker):** none for HK-10. The SC19 Cancel state (P1) is not filmed (D12).
- **Applied without re-asking:** HK-09 D5 (hard cut in at 109.0, no incoming transition), KIT-05f D8, HK-05 D10 / KIT-05c D10 (recorded pointer only), HK-08 D3 / HK-09 D5 (wide where the storyboard specifies no camera), HK-09 D4 (gate wording), HK-09 D6 (footnote under a future subtitle), KIT-04 D24 / decision 3 (cyan only in the capture's runs), decision 5, HK-00 D2 / D5 / D7, HK-03 D8.

## Notes for future agents
- Rebuild by running `node work/build-hk10.mjs` from `demo/video/hackathon/`. Then run lint and check, and evaluate `work/qa-hk10.js` in the preview page. Expect 0 mismatches, inventory world / grid / clip, notWide 0, and 30/30 media seeks ok. Never hand-edit `compositions/hk-h4e-simulate.html`.
- The builder pins the CAP-06 sha256 values, so a new capture fails it on purpose. In that case, re-run the frame analysis, the BEATS, the `MEASURED` boxes and the cyan scan, then update the pins.
- The 2026-11-25 audit re-capture has mp4 sha256 `f88105641ea43ef47b39585e36454b4892e49d72b4a1384b7a7fc6985b446bdd`, sidecar `02050456b8e654b8ce8eda5845d50acd941d9f4eafb2dca660d0c59d4b22ab8a`. Compare press f135 moved (867,590) → (928,599); approval press f222 moved (1150,466) → (1203,473). Cuts and press frames remain unchanged. Results, result-detail, safe-results, six safe-result anchors, compare-versions and rerun are sidecar-hidden behind the drawers f71-119; failed-scenario stays visible. Pointer fades out during f174-179 before hidden f180-209 and fades in from f210; visibility flags and five-frame dwell remain intact.
- The re-sequence lives in the prototype (`clip-specs-simulate.ts` `HK_H4E`, `simulate-timelines.test.tsx`). Re-running `author-product-clips.ts` and `capture.ts --cut hackathon --clip hk-h4e-simulate` reproduces the same bytes. The BOB-13 audit must stay 17/17.
- HK-11 (H-092) starts at 117.0 on hk-h4f-job frame 0. Its pointer starts on the Deploy point where HK-10's last frame presses, so add no incoming transition (D4).
- The scene draws nothing over the capture. A missing product beat is a CAP-06 item, never a stage stand-in.
- VO-03 / VO-04: H-084-H-088 are voiced ("The simulator catches" / "a boundary error:" / "exactly two percent" / "should be accepted." / "I correct it"), H-089 is voiced ("and rerun the suite."), and H-090 / H-091 are silent. Never caption the release as execution or the agent as running; Deploy only opens the queue.
- Accepted deviations a future change must keep (owner, 2026-11-23): the CAP-06 re-sequence (D2), including the 14-frame runs, the settle and underline motion, the off-screen scope confirmation and the f239 Deploy press; the H-091 product wording (D3); the f239 queue frame (D4); full frame with no camera (D5). Changing any reopens it with the owner.
- HK-11 must expect, not fix in HK-10: its prompt says the queue appears at 117; HK-10's last frame (116.967) already shows SC21 with the recorded pointer at (1190,606), and hk-h4f-job f0 shows the same pointer point with `Selection fixed · 11 invoices`. Start HK-11 wide on its own frame 0 with no incoming transition and measure 116.967 vs 117.0 (expect a small mean |diff|, the selection rows changing from `Proposed` to `Fixed`).
- The CAP-06 product changes reach other clips only through SC20: the result settle renders after any `COMPLETE_SIMULATION` on the results screen, and the underline only when AP-RULE-009 is opened from the SC20 replay (the SC14 / SC15 / SC17 rule drawers are unchanged). Of the existing clips that is `lk-l8-simulate` alone; it was not re-captured, so its mp4 still lacks both. A future `lk-l8-simulate` re-capture (LK steps) will show them; `simulate-timelines.test.tsx` passed for both clips after the change, and the BOB-13 audit must be re-run after that capture.
- Prompt-vs-storyboard pattern to expect in later HK prompts: KIT INPUTS that name `camera.js` where the storyboard specifies no camera. HK-08 D3, HK-09 D5 and HK-10 D5 all resolved it for the storyboard (no move, no helper).
