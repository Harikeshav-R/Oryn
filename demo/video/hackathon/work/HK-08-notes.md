# HK-08 notes (2026-11-23): H4 candidate and playbook, H-070-H-076 (+ H-077 zoom-through)

Tempo: 30 fps, scene-local 0-7 s (210 frames) = film 95.0-102.0, host `hk-h4c-playbook` 95/7 (index.html untouched). No audio, no captions (HK-00 D2).
Generated: `node work/build-hk08.mjs` writes `compositions/hk-h4c-playbook.html` from `assets/kit/snippets/` (stage style + script, camera.js, transitions.js). Edit the builder, not the output.
Media: `assets/clips/hackathon/hk-h4c-playbook.{mp4,json}` (byte-identical CAP-04 copies, sha256 a996677b… / 003210db…; 210 frames, 2560x1440, 30 fps, 7.000 s, no audio stream) in `#hk-h4c-playbook-clip`, data-start 0 / duration 7 / media-start 0, full frame, muted playsinline, `clip-h4c-playbook` (= root default). `hk-h4d-agent.{mp4,json}` copied unchanged (d1aef8f2… / ff2ba434…); `hk-h4d-agent-f0.png` = its frame 0 (ffmpeg `select=eq(n\,0)`, passthrough, 6f8f62b8…; the builder re-extracts and compares), `#hk-h4c-playbook-agent-f0` 6.4/0.6 in the incoming layer, variable `agent-frame`.

| Film | Entry | Clip frames (recorded UI) | Camera / transition |
|---|---|---|---|
| 95-96 | H-070 | f0 Workflow Discovery, D1-D3 rows already aligned; pointer (280,240) -> candidate row, hover f18 | wide (hard cut from HK-07) |
| 96-97 | H-071 | press f34 = hard cut to the candidate: title, `Suggested`, `Confidence: Medium`, D1-D3 cards | wide |
| 97-98 | H-072 | `Variance exception rule: unverified until SME review` (product amber triangle); hover evidence link D1 f75 | wide |
| 98-99 | H-073 | selector press f104, menu f104-115, `Marcus Webb` press f116 -> `Marcus Webb · Workflow Owner` (1-frame close) | wide |
| 99-100 | H-074 | rule-link press f135, AP-RULE-009 drawer slides f135-139, sentence settled f139 | wide |
| 100-101 | H-075 | hard cut f150 playbook `… · v1.0`, `Draft · Review requested`; Publish press f166; `Approved for Guidance` f166-169 | 100.0-100.6 1.0 move onto `playbook` f168 [264,112,992,560], pose (-120,-32) |
| 101-102 | H-076 | Steps / Decisions / Exceptions / Evidence; hover Evidence f195 | 100.8-101.4 push 1 -> 1.08 on `playbook` f192, pose (-180.8,-63.36); 101.4-102.0 back to full frame |
| 101.4-102 | H-077 crossing | zoom-through 1 -> 1.8 through `agent-factory` [1072,638,168,32], origin (1156,654), radius 6, incoming 1.2 -> 1 | first 101.4, mid 101.7, last 101.967, cut 102.0 |

Anchors inlined: playbook, agent-factory (full per-frame arrays). Quantization (HK-03 D8): 600 ms -> 18 f for all three moves (f150, 174, 192) and the zoom (f192-210). Clip cuts f34 (96.133, off the 0.5 s grid: capture's own) and f150 (100.0).
Dot grid beyond the clip (no clamp): 1.0 move right 120 / bottom 32 authored px (180 / 48 delivered); 1.08 right 78.4 / bottom 5.8 (117.6 / 8.6 delivered).

Checks: lint 0 errors; `check --json` ok, 0 errors. In-range warnings: `composition_file_too_large` (inlined kit), `dead_stretch` from 102.17 (HK-09+ placeholders); the rest are earlier scenes'.
Builder guards: eight BEATS (stop rule), H-070-H-074 camera-free, the push exactly 1 -> 1.08 on one anchor, last move = full frame at 7.0, zoom 0.3-0.9 s ending at 7.0 with a static aperture anchor, relied anchors + measured drawer / Exceptions lines on screen and clear of the strip f0-191 (action-safe on pushed poses), all 8 presses / hovers on screen and outside the strip (Publish f166 at view (869,622)), one pointer per zoom frame (outgoing f192-199, incoming f200-209), frame-0 still = re-extracted frame 0.
QA `work/qa-hk08.js` (result `work/hk08-snaps/qa-hk08.json`): 210 frames forward, reverse, 300 mulberry32 seeks, 0 mismatches (animated: world, tr-out, tr-in); stage = 3 grids + video + still, 0 text nodes, 0 pointer/mask/caption elements, 0 CSS cursors, 0 CSS cyan, 0 filters, 0 shadows; frame 0 wide, clip [0,0,1280,720], incoming hidden; 3/3 landings centred within 1 px (7.0 read at f209: (639.94,359.99)); 0 zoom frames without content; last frame camera (-0.12,-0.04,1), incoming scale 1.000, still box [-0.24,-0.11,1280.26,720.14]; currentTime = elapsed at f0, 2, 33-35, 115-117, 149-151, 191, 192, 208, 209 (readyState 4).
Seam 95.0 vs clip frame 0: mean |diff| 0.28 levels, 2 px-blur max 9. Last frame 101.967 vs hk-h4d-agent f0: mean 0.51 levels; 2 px-blur max 15 inside, 65 on the 1-px top row / left column where the aperture is 0.44 / 0.74 authored px short of open (D6).
Capture cyan: 0 pixels on all 210 frames through the camera pose and in the incoming still. Product status colour: the amber outlined triangle (`Needs Review`, uncertainty line, drawer) only.
Snapshots `work/hk08-snaps/` (51 stills, 6 contact sheets, 7 zoom crops): seam 94.967/95.0/95.033, every entry boundary -1/0/+1 f, every midpoint, cuts f34 / f116 ±1 f, moves start/mid/end, settled 100.7, Publish 100.533/100.633, zoom 101.4/101.433/101.7/101.9/101.933/101.967, 102.0 (HK-09 placeholder). All storyboard strings legible in the crops.

Reading (storyboard-limited; capture text is evidence): rows 95.0-96.133 (then as cards to 100.0); `Suggested` / confidence / uncertainty 96.133-100.0; `Marcus Webb · Workflow Owner` 98.867-100.0; drawer sentence settled 99.633-100.0 (0.37 s; same sentence in the evidence rail 96.133-99.5); `· v1.0` 100.0-101.5; `Approved for Guidance` 100.633-101.5; four headings 100.0-101.4.
Owner decisions 2026-11-23: during the step, build on the capture as recorded, missing motion beats are CAP-04 items (D1), and the zoom-through lives here through `Agent Factory` (D5); afterwards, the agent's recommendations accepted for D2 (instant role switch), D3 (wide H-070-H-074), D4 (`playbook` framing), D6 (last-frame sliver) and D12 (HK-assemble adds `agent-frame` to the root). Open, not blocking: CAP-04 re-capture of the four D1 beats. Register: `work/HK-08-deviations.md`.
