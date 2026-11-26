# HK-09 deviation register (2026-11-23)

For HK-10 (H-084 incoming), VO-03 / VO-04, AUD-01, HK-assemble and anyone re-running `work/build-hk09.mjs`. Everything here differs from the HK-09 prompt, the storyboard (H-077-H-083) or the inventory (SC17-SC18, CMP-21-CMP-23, STG-14, GAP-STG-H-intent, decisions 5, 9, 18). Earlier owner decisions applied are cited, not re-asked. Owner decisions taken on this register (2026-11-23: D1 and D2 during the step; D3-D6 afterwards, the agent's recommendations accepted) are marked **owner** and summarised in "Owner decisions" at the end.

## D1. The first CAP-05 capture lacked H-079; stopped and re-captured **owner**
The stop rule fired on the decoded capture (`work/hk09-snaps/cap05-evidence.png`): typing ended f86, the six rows and `Unverified branch` existed only f87-89 (fading in) before the f90 cut to SC18, so `Stopping points` and `Unverified branch` were never legible. That 3-frame window was itself the accepted BOB-07 outcome (prototype README). Owner chose to stop and re-capture rather than build on it.

## D2. CAP-05 re-sequence: SC18 cut f90 -> f120 **owner**
Constraints: the 84-character intent needs 75 frames at 34 chars/s (fastest SC17 rate), so it completes f87; the slot is fixed at 210 frames (HK-00 D7); a capture holding a frame or a rebuilt UI is forbidden. Owner accepted the recommendation to move the cut. Changed `demo/oryn-prototype/src/product/clip-specs-agent.ts` (`HK_H4D`: cut f120, pointer back at f90 and onto the branch f91-106, scope f121, Stage 3 f143 + outline f143-164, no pointer f165-181, 5/5 travel f183-194 with the drawer, entries H-077 f0 / H-078 f12 / H-079 f87 / H-080 f120 / H-081 f143 / H-082 f165 / H-083 f182), regenerated `film/hackathon/hk-h4d-agent.timeline.json`, updated `agent-timelines.test.tsx` (the 3-frame test now asserts rows f87-119, the labels and the branch hover; outline and drawer frames moved) and the README; re-ran `bun run scripts/capture.ts --cut hackathon --clip hk-h4d-agent`. Verified: ffprobe 2560x1440 30/1 210 frames, no audio; sidecar matches; BOB-13 audit 17/17; `bun test`, typecheck, lint pass. ROADMAP CAP-05 line annotated.
Consequence: H-079 runs 104.9-106.0 instead of 104-105, and H-080-H-083 are 0.57-0.93 s each instead of 1 s. The SC18 page stays fully on screen 106.0-108.467, so every tier, ladder and gate line reads for 2.47 s.

## D3. Storyboard conflicts reported (SO-O10)
- H-077 "zoom through playbook" and ROADMAP "zoom-through begins at 102": HK-08 D5 / KIT-05f D8 put it in HK-08 (101.4-102.0); HK-09 starts wide on frame 0 and adds no incoming transition.
- GAP-STG-H-intent says 32 chars/s for about 2.6 s; the product types 34 chars/s (BOB-07 owner) for 2.5 s after a genuinely empty field (f0-11). H-078 "two lines of 15px", "field grows": the field is fixed-height (GAP wins) and the intent fits one line.
- Entry times differ from the storyboard by D2 (VO-03 must cue H-079-H-083 lines on the new entry frames, see D7).
**owner** Recommendation accepted: accept all three; the storyboard timestamps for H-079-H-083 are superseded by the D7 entry frames for this cut.

## D4. Product wording and glyphs (capture is evidence; nothing painted)
- Gate rows read `5/5 verified human examples`, `28/25 representative scenarios`, `6/5 edge/negative`, `Owner approval` (SC18 / CMP-23 inventory form; the storyboard and prompt say `5/5 verified examples`, `28 representative scenarios`, `6 edge/negative`). Only 5/5 is checked (`Satisfied`); the other three are hollow and `Pending` on every frame (decision 5). `Approve release` and `Deploy` are visible but disabled and are never pressed.
- Risk: `Tier 3 - Consequential`; `read · Tier 0`, `tag/stage · Tier 1/2`, `post/approve variance · Tier 3` (storyboard "post or variance approval"), `Tier 4 Restricted · unavailable to agents`, outlined eye / tag / shield / shield-cross glyphs.
- Ladder: `0 Observe` … `5 Self-Maintaining Autopilot`; Stage 3 neutral ink rail plus `Gate pending`; 4-5 `Locked` with a lock. The hover outline (f143-164) has a small dark square at its right end (product focus style).
- `Unverified branch` carries an amber outlined warning triangle (storyboard H-079 asks for it; decision 9 reserves the triangle for Needs Revalidation). Same situation as HK-08 D7: product capture, shown as recorded. **owner** Recommendation accepted: keep it in the film; any product change belongs to a BOB step, not a stage overlay.
- Drawer title `Verified human examples` and `5/5 verified · release gate` are product strings (the scene's own "Verified" guard covers only scene-drawn text).
- Cyan: the earlier capture had 0 cyan pixels on all 210 frames; the scene paints none.

## D5. Camera: full frame throughout; no kit helpers mounted **owner**
The storyboard specifies no camera for H-077-H-083 (HK-08 D3), and the full frame keeps the whole SC17 card and the whole SC18 page readable together; every press and hover is above the strip. So no `kitCameraToAnchor` call, no transition (H-084 enters by hard cut at 109.0; the H-077 crossing is HK-08's) and no STG-14 pill (KIT-05e D2). camera.js, transitions.js and end-card.html are therefore not copied (no dead helpers); the timeline is registered empty. Recommendation accepted.

## D6. Caption strip [128,630,1024,58]
No caption host or cue (HK-00 D2). At the full frame the SC18 footnote `Stages 4 and 5 are locked: their gates are not established here. A job does not approve Tier 3 actions.` (y648-673) and the drawer's `Close` button sit in the strip; neither is a storyboard string. The Stage 5 row rectangle ends y638 but its label ends y629 (measured, guarded). If VO-03 mounts a subtitle on H-080-H-083, it will cover the footnote. **owner** Recommendation accepted: the subtitle may cover the footnote; no push to lift it.

## D7. Timing and quantization (HK-03 D8)
Scene-local = absolute - 102. Product timings are the capture's: 150 ms focus/fade, rows f87-100, drawer f194-197. Cuts: f120 (106.0, on the 0.5 s grid) and the scene end 109.0. Entries now: H-077 102.0, H-078 102.4, H-079 104.9, H-080 106.0, H-081 106.767, H-082 107.5, H-083 108.067. AUD-01 candidates on recorded frames: tick-click f11 (102.367), tick-key from f12, pop-card f87 (104.9), tick-click on the cut f120 (106.0), pop-card on the drawer f194 (108.467); 102.367, 104.9 and 108.467 are off the 0.5 s grid.

## D8. Recorded pointer vs storyboard cursor (HK-05 D10, HK-08 D8)
No pointer drawn (QA: 0). H-077 storyboard (600,350) click field -> recorded (744,196) press f11; H-078 caret only (pointer hidden); H-079 -> unverified branch hover (744,532) f106; H-080 storyboard (800,480) -> scope tab click -> recorded travel to the scope panel, hover (504,258) f136, no click (no scope tab exists; scope pane is part of the cut); H-081 hover Stage 3 (504,558) f158; H-082 none; H-083 hover 5/5 -> recorded press (1000,346) f194 that opens the drawer.

## D9. Not built here
No VO captions, SFX, music or render. Optional storyboard motion the capture does not show: H-082 "check and three hollow circles enter 80 ms apart" (rows are static from the f120 cut). Logged, not stood in.

## D10. Audit re-capture (2026-11-25)
The audit re-capture keeps the SC18 cut at f120 and the 5/5 press and drawer opening at f194. Pointer visibility flags retain f30/f90 and f165/f182 boundaries; pixels now fade over six frames at each transition. The f194 press remains at (1000,346), with the cursor resting f197-209 rather than reporting hover.

Risk, gate, release and simulator anchors are now hidden f194-209 under the drawer. The press guard checks the visible f193 gate rectangle and requires its occlusion from f194, rather than treating a covered anchor as visible. Scope hotspot, gate rows and Stage 5 measured label remain in place. Frame 0 differs slightly from the earlier decoded capture (mean absolute RGB difference 0.034, 0.061% of channels changed); HK-08 owns the incoming still and seam.

## Owner decisions
- **owner (2026-11-23, during HK-09): stop and re-capture (D1).**
- **owner (2026-11-23, recommendation accepted): CAP-05 re-sequence with the SC18 cut at f120 (D2).**
- **owner (2026-11-23, recommendations accepted): D3** the zoom-through stays HK-08's, 34 chars/s on one fixed-height line, and the D7 entry frames replace the storyboard timestamps for H-079-H-083. **D4** the product's triangle beside `Unverified branch` and the `28/25` / `6/5` gate wording stay as captured. **D5** full frame throughout with no camera, transition, pill or kit helper. **D6** a future subtitle may cover the SC18 footnote.
- **Still open (not a blocker):** the H-082 80 ms gate-row stagger (D9) would need another CAP-05 re-capture; not requested.
- **Applied without re-asking:** HK-08 D5 / KIT-05f D8 (no incoming transition), KIT-05e D2 (SC17 product field, no STG-14 pill), HK-05 D10 / KIT-05c D10 (recorded pointer only), HK-08 D3 (wide where unspecified), KIT-04 D24 / decision 3 (no cyan), decision 5 (pending rows), HK-00 D2 / D5 / D7, HK-02 D11.

## Notes for future agents
- Rebuild: `node work/build-hk09.mjs` from `demo/video/hackathon/`, then lint / check and evaluate `work/qa-hk09.js` in the preview page (expect 0 mismatches, inventory world / grid / clip, notWide 0, media ok). Never hand-edit `compositions/hk-h4d-agent.html`.
- The builder pins the CAP-05 sha256 values; a new capture fails it on purpose. Re-run the frame analysis, the BEATS and the `MEASURED` Stage 5 box, then update the pins.
- If a future capture changes hk-h4d-agent frame 0, re-extract `assets/clips/hackathon/hk-h4d-agent-f0.png` and re-run `work/build-hk08.mjs`.
- HK-10 (H-084) starts at 109.0 by hard cut on hk-h4e-simulate frame 0; HK-09 ends on the open `Verified human examples` drawer at the full frame.
- VO-03 / VO-04: H-077-H-083 are voiced ("I create" / "a scoped agent" / "with explicit stopping points." / "Stage three requires" / "verified examples," / "representative tests," / "and owner approval."); cue on the D7 entry frames. Never caption the gate as satisfied or the agent as released.
- Accepted deviations a future change must keep (owner, 2026-11-23): CAP-05 re-sequence with the SC18 cut at f120 (D2; supersedes the BOB-07 "3-frame rows" decision), shifted entry frames (D3/D7), captured triangle and `28/25` / `6/5` wording (D4), full frame with no camera/transition/pill (D5), footnote under a future subtitle (D6). Changing any reopens it with the owner.
- The re-sequence lives in the prototype: `demo/oryn-prototype/src/product/clip-specs-agent.ts` (`H4D_ENTRIES`, `HK_H4D`) and `agent-timelines.test.tsx`. The audit re-capture supersedes the earlier capture bytes.
- The scene draws nothing over the capture. A missing product beat is a CAP-05 item, never a stage stand-in.
- AUD-01: cue on recorded frames only (D7); 102.367, 104.9 and 108.467 are off the 0.5 s grid, the f120 cut (106.0) is on it.
