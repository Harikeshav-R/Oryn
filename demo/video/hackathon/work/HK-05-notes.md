# HK-05 notes (2026-11-23): H3 IBM Bob review, H-048-H-056

Tempo: 30 fps, scene-local 0-9 s (270 frames) = film 73.0-82.0, host `hk-h3c-bob` 73/9 (index.html untouched). No audio, no captions (HK-00 D2).
Generated: `node work/build-hk05.mjs` writes `compositions/hk-h3c-bob.html` from `assets/kit/snippets/` (stage, camera.js, identity `wordmark`, evidence `bob-handoff` + `bob-frame` KIT-05c, transitions.js KIT-05f). Edit the builder, not the output.
Media: `assets/footage/bob-{enter,code,review}.mov` (byte-identical BOB-14 exports, sha256 8faa70ce… / 8787e105… / 253fd2cf…); `assets/clips/hackathon/hk-h4a-enroll-f0.png` (hk-h4a-enroll frame 0, ffmpeg `select=eq(n\,0)`, sha256 76a3fe34…).

| Local | Film | Entry | Slot = clip (source frames, data-media-start) | Motion (scene-local s) |
|---|---|---|---|---|
| 0-1 | 73-74 | H-048 | BOB_CAPTURE `bob-v1` bob-enter.mov f15-44, 0.5 | hard cut; camera 1 -> 1.05 `bob-panel` 0-0.7 |
| 1-2 | 74-75 | H-049 | BOB_BUILD `bob-v2` bob-code.mov f0-29, 0 (verification session, D2) | pan 1.0-1.6 to `prompt` (1.05) |
| 2-3 | 75-76 | H-050 | BOB_REVIEW_REQUEST `bob-v3` bob-review.mov f0-29, 0 | 1.05 -> 1.18 `request` 2.0-2.7 |
| 3-5 | 76-78 | H-051-H-052 | BOB_REVIEW_RESULT `bob-v4` bob-review.mov f362-421, 12.066667 | `response` 1.18 3.0-3.6; `summary-done` 1.22 4.0-4.7 |
| 5-8 | 78-81 | H-053-H-055 | BOB_OUTCOME `bob-v5` bob-review.mov f407-496 (held final frame), 13.566667 | `outcome` on (640,300) 5.0-5.6; locked to 7.0 |
| 7-8 | 80-81 | H-055 | SC02 frame 0 in the flat window [279,157,802,452] (`bobh-img` 7.0-8.6) | card 1 -> .65 7.0-7.7 + camera 1.22 -> 1; `Oryn` 7.2-7.6 |
| 8-9 | 81-82 | H-056 | SC02 frame 0 full frame (`sc02` 8.0-9.0) | `Oryn` out 8.0-8.2; zoom-through 8.0-8.6 (1.6, inFrom 1.05 -> 1) |

Zoom-through schedule (returned): at 8.0, mid 8.3, last 8.567, cut 8.6; overlap 8.0-8.6; origin (936.116,424.75); aperture = frame interior at the H-055 end pose [641.532,240.8,589.168,367.9], radius 3.9. H-055 end box [640.232,239.5,591.768,370.5].
Quantization (HK-03 D8): 700 ms -> 21 f, 600 ms -> 18 f, 400 ms -> 12 f, 200 ms -> 6 f, all exact; H-051's 500 ms is camera.js's 0.6 s floor (KIT-05c D9).

Checks: lint 0 errors; `check --json` ok, 0 errors. QA `work/qa-hk05.js` (preview page, 1920x1080): 270 frames forward, reverse and 300 mulberry32 seeks reproduce on all 9 animated elements (0 mismatches); 0 cyan frames; nothing inside `.kit-bob-card` but the five recordings; images = `bobh-img`, `sc02` only, SVG = the wordmark O only, 0 pointer-like elements, 0 CSS cursors; 0 zoom frames without content; H-055 end pose and window box exact; SC02 window covered until the shrink; last frame: camera wide, incoming scale 1, clip inset 0, outgoing cut, `Oryn` 0, src = window src. In-points after real runtime seeks: 15/15 (each clip at start+2 f, middle, end-2 f) currentTime = data-media-start + elapsed, readyState 4, only that clip shown.
Last frame vs hk-h4a-enroll f0 (scaled to 1920x1080): mean |diff| 0.21-0.36 levels, max 49-82 on glyph edges only (resampling); after a 2 px blur max 8-10 levels. Recorded pointer tip at delivered (1425,883) = authored (950,588.7).
Strip [128,630,1024,58] contacts: Bob card (camera-pushed recording, KIT-05c D9) 73.233-76.333; H-056 transition layers 81.0-81.967 (product full frame; scaled frame/window 81.233-81.567). `Oryn` and the H-055 window never.
Snapshots: `work/hk05-snaps/` (55 stills + 7 contact sheets): seam 72.967/73.0/73.033, every boundary -1/0/+1 f, every camera move start/mid/end, settled segments 73.7/74.6/75.7/76.6/77.7/78.6/79.5, shrink 80.0-80.967, zoom 81.0/81.033/81.3/81.5/81.567/81.6/81.633, last 81.967; `--zoom` crops of the observation line and `Summary` / `Done` at 77.7 and 79.5 (all legible).

Reading: `Oryn` settled 80.533-81.033 (0.5 s / 0.3 s). `Calder & Vance · Employee` is the recording's own header: whole and settled 81.6-82.0 (0.4 s), continuing into HK-06's frame 0 (storyboard-limited). Recording text is evidence, not a reading line (KIT-05c D11).
Warnings weighed and left: `nested_media_start_basis_ambiguous` x4 here (scene-local by design), `composition_file_too_large` (inlined kit), `line_unread` `Oryn` letters (film-end artefact: HK-06+ are placeholders), HK-04 `line_unread` x3 at 72.271 (HK-04's own H-047 camera crop, HK-04 D5), `first_frame_empty` / `dead_stretch` / `film_silent` (placeholders, no audio), HK-02 / HK-03 warnings unchanged.

Slots for the project page (not on screen): BOB_REVIEWED = PR 2 of Harikeshav-R/Oryn (URL on screen in the request; name `BOB-13: numeric and continuity audit fixes` from bob-review-notes.md); BOB_FINDING = none (Bob's words: "no findings across all five areas"; its non-defect observation is wrong); BOB_ACTION = a no-findings decision, no edit, no test change, no commit; BOB_TASK, BOB_SESSION_DATE unresolved.
Risks: none open. Owner decisions 2026-11-23: handoff mechanics (D8), `Oryn` fade (D9), recorded pointer only (D10), root `enroll-frame` default updated in index.html (D12), no sidecar framing (D13); VO-01 must not say "build" (D2). Register: `work/HK-05-deviations.md`.
