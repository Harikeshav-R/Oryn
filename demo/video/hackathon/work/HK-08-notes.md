# HK-08 notes (2026-11-23; CAP-04 rebuild 2026-11-24): H4 candidate and playbook, H-070-H-076 (+ H-077 zoom-through)

Tempo: 30 fps, scene-local 0-7 s (210 frames) = film 95.0-102.0, host `hk-h4c-playbook` 95/7 (index.html untouched). No audio, no captions (HK-00 D2).
Generated: `node work/build-hk08.mjs` writes `compositions/hk-h4c-playbook.html` from `assets/kit/snippets/` (stage style + script, camera.js, transitions.js). Edit the builder, not the output.
Media: `assets/clips/hackathon/hk-h4c-playbook.{mp4,json}` (byte-identical CAP-04 re-capture of 2026-11-24, sha256 4374595a… / ecac75e7…, pinned; 210 frames, 2560x1440, 30 fps, 7.000 s, no audio stream) in `#hk-h4c-playbook-clip`, data-start 0 / duration 7 / media-start 0, full frame, muted playsinline, `clip-h4c-playbook` (= root default). `hk-h4d-agent.{mp4,json}` copied unchanged (d1aef8f2… / ff2ba434…); `hk-h4d-agent-f0.png` = its frame 0 (ffmpeg `select=eq(n\,0)`, passthrough, 6f8f62b8…; the builder re-extracts and compares), `#hk-h4c-playbook-agent-f0` 6.4/0.6 in the incoming layer, variable `agent-frame`.

| Film | Entry | Clip frames (recorded UI) | Camera / transition |
|---|---|---|---|
| 95-96 | H-070 | f0 inbox shell; D1-D3 rows rise in f1-11, 100 ms apart; pointer (280,240) -> candidate row, hover f18 | wide (hard cut from HK-07) |
| 96-97 | H-071 | press f34; candidate review slides in f34-38 (title, `Suggested`, `Confidence: Medium`, D1-D3 cards) | wide |
| 97-98 | H-072 | `Variance exception rule: unverified until SME review` (product amber triangle); hover evidence link D1 f75 | wide |
| 98-99 | H-073 | selector press f104, menu f104-115, `Marcus Webb` press f116 -> `Marcus Webb · Workflow Owner`; menu fades f116-120 | wide |
| 99-100 | H-074 | rule-link press f135, AP-RULE-009 drawer slides f135-139, sentence settled f139 | wide |
| 100-101 | H-075 | hard cut f150 playbook `… · v1.0`, `Draft · Review requested`; Publish press f166; `Approved for Guidance` f166-169 | 100.0-100.6 1.0 move onto `playbook` f168 [264,112,992,560], pose (-120,-32) |
| 101-102 | H-076 | left column scrolls 40 px f180-193 (Steps / Decisions / Exceptions / Evidence; owner line and badge scroll off, D16); hover Evidence f195 | 100.8-101.4 push 1 -> 1.08 on `playbook` f192, pose (-180.8,-63.36); 101.4-102.0 back to full frame |
| 101.4-102 | H-077 crossing | zoom-through 1 -> 1.8 through `agent-factory` [1072,638,168,32], origin (1156,654), radius 6, incoming 1.2 -> 1 | first 101.4, mid 101.7, last 101.967, cut 102.0 |

Anchors inlined: playbook, agent-factory (full per-frame arrays). Quantization (HK-03 D8): 600 ms -> 18 f for all three moves (f150, 174, 192) and the zoom (f192-210). Clip cuts f34 (96.133, off the 0.5 s grid: capture's own) and f150 (100.0).
Dot grid beyond the clip (no clamp): 1.0 move right 120 / bottom 32 authored px (180 / 48 delivered); 1.08 right 78.4 / bottom 5.8 (117.6 / 8.6 delivered).

Checks: lint 0 errors; `check --json` ok, 0 errors. In-range warnings: `composition_file_too_large` (inlined kit), `dead_stretch` from 102.17 (HK-09+ placeholders); the rest are earlier scenes'.
Builder guards: eight BEATS (stop rule), H-070-H-074 camera-free, the push exactly 1 -> 1.08 on one anchor, last move = full frame at 7.0, zoom 0.3-0.9 s ending at 7.0 with a static aperture anchor, relied anchors + measured drawer / Exceptions lines on screen and clear of the strip f0-191 (action-safe on pushed poses), all 8 presses / hovers on screen and outside the strip (Publish f166 at view (869,622)), one pointer per zoom frame (outgoing f192-199, incoming f200-209), frame-0 still = re-extracted frame 0.
QA `work/qa-hk08.js` (result `work/hk08-snaps/qa-hk08.json`, re-run 2026-11-24): 210 frames forward, reverse, 300 mulberry32 seeks, 0 mismatches (animated: world, tr-out, tr-in); 0 text nodes, pointer/mask/caption elements, CSS cursors, CSS cyan, filters, shadows; frame 0 wide; 3/3 landings centred; 0 zoom gaps; `last.ok`; currentTime = elapsed at 21 frames incl. f7, f38, f120-121, f180-181.
Seams: 94.967 -> 95.0 hard cut (mean 11.8, HK-07 Gmail -> inbox shell). Last frame 101.967 vs 102.0: mean 0.41 (D6 sliver).
Capture cyan: 0 pixels on all 210 frames through the camera pose and in the incoming still. Product status colour: the amber outlined triangle (`Needs Review`, uncertainty line, drawer) only.
Snapshots: first build `work/hk08-snaps/` (51 stills); CAP-04 rebuild `work/hk08-snaps/recap/` (29 stills + `sheet-recap.png`): every still in 95.0-101.4 matches its posed clip frame or f-1 on a change instant (mean 1.9-2.7; mid-move 3.4-3.9).

Reading (storyboard-limited; capture text is evidence): rows 95.067-96.133 (then as cards to 100.0); `Suggested` / confidence / uncertainty 96.267-100.0; `Marcus Webb · Workflow Owner` 98.867-100.0; drawer sentence settled 99.633-100.0; `· v1.0` 100.0-101.5; `Approved for Guidance` 100.633-101.0 (scrolls off, D16); four headings 100.0-101.4.
Owner decisions 2026-11-23/24: zoom-through here through `Agent Factory` (D5); D2, D3, D4, D6, D12 recommendations accepted; 2026-11-24 the CAP-04 re-capture closes D1 (D15), and D16 / D17 are accepted. Nothing open. Register: `work/HK-08-deviations.md`.
