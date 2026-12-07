# HK-05 deviation register (2026-11-23)

For HK-06 (H-057 incoming frame), VO-01 / VO-03 / VO-04, AUD-01, HK-assemble, the project page / slide 7 (BOB_* metadata slots) and anyone re-running `work/build-hk05.mjs`. Everything here differs from the HK-05 prompt, the storyboard (H-048-H-056) or the inventory (STG-09, GAP-STG-H-handoff, SC02). Earlier owner decisions applied are cited, not re-asked. Owner decisions taken on this register (2026-11-23, the agent's recommendations accepted) are marked **owner** and summarised in "Owner decisions" at the end.

## D1. Slots, source offsets and how they are editable (KIT-05c D2 owner)
Every slot resolves to real BOB-14 footage at the KIT-05c D2 in-points; the builder refuses any other in-point. BOB_CAPTURE = `bob-v1` bob-enter.mov 0-1 s, media-start 0.5 (f15-44, Bob Shell 2.1.0 welcome, account line under BOB-14's opaque box); BOB_BUILD = `bob-v2` bob-code.mov 1-2 s, 0 (f0-29, the BOB-09 prompt, see D2); BOB_REVIEW_REQUEST = `bob-v3` bob-review.mov 2-3 s, 0 (f0-29, the typed PR 2 request and the first `gh pr diff` command); BOB_REVIEW_RESULT = `bob-v4` bob-review.mov 3-5 s, 12.066667 (f362-421, the final response); BOB_OUTCOME = `bob-v5` bob-review.mov 5-8 s, 13.566667 (f407-496, the held final frame with `Summary: no findings ...` and `Done · 2m 35s`). The prompt asks for "editable source/offset variables": HyperFrames binds variables to text, media src and CSS only, and timed elements must be written in the HTML (not by script), so sources are the `bob-footage` / `-2` / `-3` variables and offsets are the clips' own `data-media-start` (a Studio trim). Each clip carries `data-bob-slot="<slot>"` (never drawn). QA: 15/15 runtime seeks show currentTime = media-start + elapsed. No slot is missing.

## D2. H-049 "build": storyboard and prompt versus the footage (KIT-05c D3 owner)
H-049 TITLE "Real build session", VO / TEXT "Bob to build", the prompt's "pan 600ms to the real build prompt" and ROADMAP's "IBM Bob build and review" conflict with bob-code.mov: Bob was given the BOB-09 build prompt, verified existing code and made no edit or commit (bob-review-notes.md). The scene draws no text at all (HK-00 D2: no captions), so nothing on screen says "build"; the BOB_BUILD slot is the review-wording beat over bob-code.mov. Conflict reported, not drawn. VO-01 / VO-03 must use review wording ("I used IBM Bob to review the prototype"), per KIT-05c owner D3.

## D3. No time-lapse frames and no tag (KIT-05c D4 owner)
All five windows are real-time frames or the held final frame (bob-review f362-406 real time, f407-496 the 3 s hold; bob-code f0-29 and bob-review f0-29 real time; bob-enter f15-44 real time). No 10x / 16x frame is mounted; no disclosure tag is drawn. The production notes and submission description carry "sped-up middle not shown; final frame held 3 s".

## D4. Bob's wrong observation stays visible; nothing calls the review correct (KIT-05c D5 owner)
`REGRESSION_PASS_RESULTS.length is 28 (the new regression suite), not 34` and the approximate line numbers are visible and legible in the H-051-H-054 crops (`--zoom` at 77.7 and 79.5). Nothing crops, masks or paints over them; no check, highlight or success word exists in the scene (builder guard on text and attributes). `bob-review-result` / `bob-outcome` stay hidden `.kit-ev-src` metadata (KIT-05c D6 owner).

## D5. BOB_TASK / BOB_REVIEWED / BOB_FINDING / BOB_ACTION are not scene variables
They are project-page / slide-7 slots (storyboard Part C), never on-screen claims here, so the scene declares no key for them (a key with no element is a dead Studio control, HK-03 D3). Verified values for that later work: BOB_REVIEWED = PR 2 of Harikeshav-R/Oryn (URL visible in the request; name `BOB-13: numeric and continuity audit fixes` from bob-review-notes.md, not visible on screen); BOB_FINDING = none, in Bob's words "no findings across all five areas" (its "one small observation, not a defect" is factually wrong, D4); BOB_ACTION = a recorded no-findings decision: no edit, no test change, no commit. Unresolved (not recorded anywhere): BOB_TASK (the user's own words for the development task), BOB_SESSION_DATE. Never fill them by inference.

## D6. Privacy and safety of the frames used (KIT-05c D8 owner)
In-points are unchanged, so the KIT-05c OCR scan stands and was not re-run. Visible and owner-accepted: `/Users/hari/Developer/Oryn-demo` (H-049, H-050), `Harikeshav-R/Oryn` and the PR URL (H-050). No secret, token, email, IP or internal hostname in the windows used. The SC02 frame shows only fictional fixtures (`Priya Nair`, `Calder & Vance`). Nothing is painted over any recording.

## D7. Timing and quantization (HK-03 D8 owner)
Scene-local = absolute - 73. 700 ms -> 21 f, 600 ms -> 18 f, 400 ms -> 12 f, 200 ms -> 6 f (all exact). H-051 "settles at 1.18, 500 ms" is a 0.6 s move (camera.js floor; KIT-05c D9). H-055 returns the camera 1.22 -> 1 with the shrink (KIT-05c D9). H-054 is locked (no call). Bob camera never above 1.22 (builder guard).

## D8. H-055 -> H-056 handoff mechanics **owner**
- The kit times the SC02 window still 7.0-8.0; the builder extends it to 7.0-8.6 so the outgoing layer keeps the real window through the zoom (otherwise the window would go blank under the pushing frame at 81.0). Bob's last clip still ends at 8.0: from 8.0 the aperture covers the frame interior exactly, so the card's empty interior is never shown.
- Aperture and origin are computed from `kitBobHandoff`'s end box (interior [641.532,240.8,589.168,367.9], radius 3.9, origin (936.116,424.75)) instead of the harness's rounded [642,241,589,368] r 4.
- By design (KIT-05f D6) the frame interior switches from Bob's held outcome to SC02 on 81.0 (the zoom's first frame); during 81.233-81.567 the scaled frame's ink border and the window's hairline pass through the frame edges; no frame lacks content (QA 0 gaps).
Recommendation: accept.

## D9. `Oryn` fades with the transition (GAP-STG-H-handoff) **owner**
GAP-STG-H-handoff: "overlay fades with transition"; H-056 TEXT names only `Calder & Vance · Employee`. The KIT-05f harness cut `Oryn` instantly at H-056. Built: `kitIdFade` 1 -> 0 over 200 ms (8.0-8.2), gone before the opening aperture reaches its corner. `Oryn` settled 80.533-81.033 (0.5 s, needs 0.3 s). Recommendation: accept the fade.

## D10. H-056 cursor: only the recorded pointer **owner**
H-056 CURSOR "(1100,620) -> (940,590), 600ms" is not drawn: the prompt and KIT-05c owner D10 allow only the real captured pointer, and hk-h4a-enroll frame 0 already holds it at (950,588) (measured in the last frame: authored (950,588.7)). It rides the still (scaled 1.05 -> 1 inside the zoom) and is never duplicated: the window copy sits under the shrunken frame on every H-055 frame (card covers x >= 640, y <= 610; pointer at window scale (873.75,525.5)), and the full-frame copy replaces it at 81.0. H-055 "CURSOR: none" therefore holds. HK-06 continues the recorded pointer from frame 1 (sidecar cursor f1 (940.3,578.9)). Recommendation: accept; any cursor motion in H-056 is a captured-frame request to CAP, never a synthetic FRT-01 pointer.

## D11. `Calder & Vance · Employee` is the capture's own header
Frame 0's top row reads `Calder & Vance · Employee` (and `Priya Nair · Calder & Vance · Employee` under the heading), so nothing is typed over the product. At the incoming 1.05 start the header sits at the frame's top edge; it is whole and settled from 81.6 (0.4 s in HK-05) and continues on HK-06's frame 0 (storyboard-limited reading window, KIT-03 D19 rule).

## D12. `enroll-frame` path: scene and root both updated **owner**
HK-00 D4 lets HK-05 move the still to `assets/clips/hackathon/hk-h4a-enroll-f0.png` and update the variable. The scene declares that path. The HK-05 prompt forbids editing index.html, so the root default first stayed at `assets/clips/hk-h4a-enroll-f0.png`; the owner then approved the one-line change, and `index.html` now declares `enroll-frame` = `assets/clips/hackathon/hk-h4a-enroll-f0.png` (type `image`, label unchanged). Root and scene defaults match again (HK-00 D5). Nothing else in index.html changed.

## D13. `kitCameraToAnchor` for the enrollment framing; sidecar not copied **owner**
H-056's framing is the full frame (KIT_CAMERA_FULL, used for the H-055 return); the 1.05 -> 1 settle is the zoom-through's `inFrom` / `inTo` (KIT-05f D5), so no sidecar anchor is framed and no second camera move is added (two writers would fight). The sidecar was read only to confirm frame 0's SC02 state (`notice`, `review-notice`, `understand`, `continue` visible; cursor (950,588)). `hk-h4a-enroll.mp4` / `.json` are not copied (only the derived PNG is required; HK-06 copies the clip). Recommendation: accept.

## D14. Caption strip [128,630,1024,58]
No caption host or cue (HK-00 D2). Contacts (QA, every frame): the camera-pushed Bob card 73.233-76.333 (its empty lower rows and the recording under the strip: KIT-05c D9 accepted the H-048 push; the H-049-H-051 1.05-1.18 views do the same); the H-056 layers 81.0-81.967 (SC02 full frame, as HK-06's clip will be) and the scaled frame/window 81.233-81.567. `Oryn` and the H-055 window never touch it. The H-050 request text sits in the central band.

## D15. Not built here
No VO captions, SFX or music. AUD-01 owns: H-048 whoosh-short 0 ms, H-055 whoosh-short 0 ms, H-056 slide-snap 500 ms; H-049 tick-key and H-050 / H-053 tick-click are "only if recorded" (decide from the frames used; the recordings are silent). No cyan (nothing executes). No render.

## D16. Process
`history begin --who opus --label "HK-05"` ran first (only HK-04 docs changed outside the app since). Skills per SO-O1 read and `events` sent. Registry searched (`catalog --query` "zoom through screen recording frame", "picture in picture shrink card reveal window"): `zoom-through-transition`, `cinematic-zoom`, `pull-back-reveal`, `panel-reveal` own timelines / world transforms, already rejected by KIT-05c D15 / KIT-05f D18; nothing installed. `work/qa-hk05.js` is the seek / cyan / truth / strip / handoff / in-point QA. Preview answered 200.

## Owner decisions (2026-11-23: the agent's recommendations accepted)
Binding for HK-06, VO-01 / VO-03 / VO-04, AUD-01, HK-assemble and anyone re-running `work/build-hk05.mjs`. Cite them; do not re-ask.
- **owner: handoff mechanics (D8).** The SC02 window still runs 7.0-8.6 (scene-local) so the outgoing layer keeps the real window through the zoom; Bob's last clip ends at 8.0. Aperture, radius and origin are computed from `kitBobHandoff`'s returned end box, not hand-rounded. The 81.0 switch of the frame interior from Bob's outcome to SC02 is the zoom-through's design (KIT-05f D6).
- **owner: `Oryn` fades with the transition (D9).** `kitIdFade` 1 -> 0 over 200 ms at H-056 +0 (8.0-8.2); never an instant cut, never held into H-056.
- **owner: recorded pointer only (D10).** H-056's storyboard cursor path is not drawn. hk-h4a-enroll frame 0's recorded pointer at (950,588) is the only pointer in H-055/H-056; HK-06 continues it from the clip's frame 1. Any cursor motion before H-057 needs a captured frame (CAP), never a synthetic FRT-01 pointer.
- **owner: `enroll-frame` default (D12).** Root and scene both point at `assets/clips/hackathon/hk-h4a-enroll-f0.png`; change both together if the still ever moves.
- **owner: no sidecar framing in HK-05 (D13).** H-056 is full frame; the 1.05 -> 1 settle is the zoom's `inFrom` / `inTo`. HK-05 copies only the PNG; HK-06 copies `hk-h4a-enroll.mp4` / `.json`.
- **Applied without re-asking:** KIT-05c D1-D10 (height fit, review wording, no tag, visible error, hidden facts, privacy, SC02 cursor, handoff layout), KIT-05f D2/D5/D7/D8 (zoom stays in HK-05, 0.6 s / 1.6 / 1.05 -> 1, 81.0-81.6), KIT-02 D6-D9 (camera), HK-00 D2/D4/D5, HK-03 D8, HK-04 D10 (hard cut at 73.0).

## Notes for future agents
- Rebuild: `node work/build-hk05.mjs` from `demo/video/hackathon/`, then lint / check and evaluate `work/qa-hk05.js` in the preview page (expect 0 mismatches, 0 cyan, empty `inCard`, 0 pointer elements, 0 zoom gaps, `h055.ok`, `last.ok`, 15/15 in-points). Never hand-edit `compositions/hk-h3c-bob.html`.
- HK-06 (H-057) starts on exactly this scene's last frame: `hk-h4a-enroll.mp4` from frame 0, full frame [0,0,1280,720] in the world, camera wide, no Oryn, the recorded pointer at (950,588). Mount the live clip with media-start 0; do not add a transition at 82.0.
- A new in-point needs a new measured anchor (KIT-05c notes) and a new OCR scan (KIT-05c D8); the builder refuses in-points that differ from KIT-05c D2.
- VO-01 / VO-03 / VO-04: H-049 is review wording; never call Bob's review correct, verified or passed; H-054 and H-055 / H-056 are silent (no strip).
- `.kit-bob-card` transforms belong to `kitBobHandoff`; the zoom moves `#hk-h3c-bob-tr-out`. Call `kitTrCheck(tl)` once, last.
- HK-06 also: H-057 is a hard cut in the storyboard sense only; frame 0 of HK-06 must be pixel-equivalent to HK-05's 81.967 (QA here: mean |diff| < 0.4 levels against the extracted PNG), so mount the clip at the same box [0,0,1280,720] with object-fit contain and keep camera.js's wide pose at 0. Copy `hk-h4a-enroll.mp4` / `.json` unchanged into `assets/clips/hackathon/`; the PNG already there is HK-05's and stays.
- HK-06's first cursor beat (H-057 "(950,588) -> Review notice, 500 ms; click") is the recorded pointer in the clip (sidecar `cursor` per frame); never add an FRT-01 pointer over it (owner D10 here, KIT-05c D10).
- Project page / slide 7: use D5's verified BOB_* values; BOB_TASK and BOB_SESSION_DATE stay unresolved until the owner supplies them in their own words.
- `enroll-frame` lives in both index.html and this scene (owner D12): change both together.
- If the HK-05 timing ever changes, rerun the builder: aperture / origin come from `kitBobHandoff`'s returned box at build time; never paste rounded numbers.
