# HK-07 notes (2026-11-23): H4 observation to commitment, H-063-H-069

Tempo: 30 fps, scene-local 0-7 s (210 frames) = film 88.0-95.0, host `hk-h4b-observe` 88/7 (index.html untouched). No audio, no captions (HK-00 D2).
Generated: `node work/build-hk07.mjs` writes `compositions/hk-h4b-observe.html` from `assets/kit/snippets/` (stage style + script, camera.js). Edit the builder, not the output.
Media: `assets/clips/hackathon/hk-h4b-observe.{mp4,json}` (byte-identical CAP-03 copies, sha256 `82d29e0431dc9de49d779cbede940be05fe8fa1a147f11e64640711ff6763517` / `cdca76f62e892d818ba841d4b42147231b7d54bbbe607fcf9226d7fb3017c58f`; 210 frames, 2560x1440, 30 fps, no audio stream). One `<video>` `#hk-h4b-observe-clip`, data-start 0 / duration 7 / media-start 0, full frame [0,0,1280,720] in the world, muted playsinline, `clip-h4b-observe` (= root default).
Stage element (GAP-STG-H-d1overlay, the only one): `#hk-h4b-observe-d1` `Demonstration D1 · Priya · Mon 09:14`, world [728,125,279,24], clip 1.0/1.0 (film 89.0-90.0), variable `d1-provenance`.

| Film | Entry | Clip frames (recorded UI) | Camera (camera.js, power2.inOut, 18 f each) |
|---|---|---|---|
| 88-89 | H-063 | Gmail INV-48203 + Priya Nair · Mon 09:14; pointer (550,250) -> attachment, press f15, PDF opens f15-17 | 88.167-88.767 wide -> pan start: `po-total`@f41 −100 px, 1.15, pose (-193.8,19.6) |
| 89-90 | H-064 | hard cut f30 NetSuite (bill INV-48203, PO `not stated`), hover PO f45; hard cut f48 AP Exceptions Tracker | 88.767-89.367 pan 100 px right -> `po-total` f41 [744,276,136,40], pose (-293.8,19.6); 89.367-89.967 -> full frame (cut f48 inside) |
| 90-91 | H-065 | hard cut f60 Zoom: `Meeting capture: consent required`; press `Start for this meeting` f77; `Recording` from f78 | wide |
| 91-92 | H-066 | Dana quote panel f90-119, pointer hidden | wide, locked |
| 92-93 | H-067 | hard cut f120 Meeting review; `Suggested`, owner, `Fri 17:00`, `Zoom 00:14:32`, `subject to company approval`; deadline press f147 | 92.4-93.0 -> `deadline` f150 [872,340,336,40] 1.8, pose (-1232,-288) |
| 93-94 | H-068 | `Fri 17:00` selected f150, typed to `Fri 12:00` by f163; Confirm press f173; `Confirmed Commitment` f176 | 93.433-94.033 -> full frame (Confirm press at (1012,621) view) |
| 94-95 | H-069 | hard cut f180 Kestrel vendor record; reminder card slides in f180-185; hover vendor name f196 | 94.033-94.633 -> `vendor-record` f199 1.1, pose (-130,-38.2); hard cut at 95 |

Anchor runs (sidecar): meeting-consent f60-119 (90.0-92.0), consent-action f60-76, recording-indicator f77-119 (pill placeholder f77, text from f78), quote-dana f90-119, deadline / confirm-commitment / commitment-status f120-179 (92.0-94.0), hud-reminder f180-209 (94.0-95.0), erp-po / po-total f30-47, tracker-row-inv-48203 f48-59. Inlined: po-total, deadline, vendor-record.
Quantization (HK-03 D8): 600 ms -> 18 f; moves at f5, 23, 41, 132, 163, 181. Clip cuts f30, f48 (89.6, off the 0.5 s grid: capture's own), f60, f120, f180.
Dot grid beyond the clip (no clamp): pan 20 px top / 2 -> 102 px right; deadline 1.8 208 px right; vendor 1.1 2 px right (delivered x1.5).
Recapture: sidecar is byte-identical, including all anchors, cursor phases and cut frames. Pointer pixels now fade over six frames at hidden/visible transitions; camera moves, beats and D1 geometry remain unchanged.

Checks: lint 0 errors; `check --json` ok, 0 errors. In-range warnings: `text_below_floor` on the D1 label (12 px storyboard size, 20.7 px delivered at 1.15) and `dead_stretch` from 95.05 (placeholders); others are earlier scenes'.
Builder guards: every recorded product beat present (stop rule), pan exactly 100 px at constant scale crossing f30, no move in H-066, landing anchors visible, relied anchors inside action-safe on pushed poses and clear of the strip on every hold frame, every press/hover (f15, 45, 77, 147, 173, 196) on screen and outside the strip, D1 label inside action-safe and clear of the strip on f30-59.
QA `work/qa-hk07.js` (result `work/hk07-snaps/qa-hk07.json`): 210 frames forward, reverse and 300 mulberry32 seeks, 0 mismatches (animated: world only); stage = grid + video + D1 label, 1 text node, 0 pointer/mask/caption elements, 0 CSS cursors, 0 CSS cyan, 0 filters, 0 shadows; frame 0 wide, clip [0,0,1280,720]; 6/6 landings centred within 1 px (pan start at (740,360)); pan dx 100 / dy 0; currentTime = elapsed at f0, 2, 29-31, 47-49, 59-61, 76, 77, 119-121, 179-181, 208, 209 (readyState 4); D1 shown exactly on f30-59 at its world box.
Seam: 88.0 snapshot vs clip frame 0: mean |diff| 0.14 levels, 2 px-blur max 9 levels. HK-06 87.967 -> 88.0 is the storyboard hard cut (popover at 1.8 -> Gmail wide).
Owner decisions 2026-11-23 (agent recommendations accepted): sequential NetSuite -> tracker (D1), `po-total` pan with offset start (D2), invoice-identity match across the f30 cut (D3), tracker glimpse (D4), D1 label as built (D5), deadline 1.8 then full frame (D7). Open, not blocking: CAP-03 re-capture if a side-by-side SC06/SC07 composite is ever wanted. Register: `work/HK-07-deviations.md`.
Snapshots `work/hk07-snaps/` (58 stills, 7 contact sheets, 10 zoom crops): seam, entry boundaries ±1 f, cut f48 ±1 f, midpoints, move start/mid/end, settled 89.4 / 92.3 / 93.2 / 94.8, consent 90.533-90.667, deadline 93.0 / 93.433, Confirm 93.767 / 93.867, last 94.967, 95.0 (HK-08 placeholder). All storyboard strings legible in the crops.

Reading (storyboard-limited windows; capture text is evidence): INV-48203 88.0-89.6; D1 label 89.0-90.0 (1.0 s, 6 words); consent line 90.0-90.6; Dana quote 91.0-92.0 (12 words, capture-limited); card rows 92.0-94.0; `Fri 12:00` 93.43-94.0; `Confirmed Commitment` 93.87-94.0 (capture-limited); reminder 94.17-95.0.
Risks / open: owner? items D1-D5, D7 in `work/HK-07-deviations.md` (side-by-side not recorded, pan anchor and match-cut reading, tracker glimpse, label placement, deadline/confirm framing).
