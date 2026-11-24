# HK-06 notes (2026-11-23): H4 enrollment and privacy, H-057-H-062

Tempo: 30 fps, scene-local 0-6 s (180 frames) = film 82.0-88.0, host `hk-h4a-enroll` 82/6 (index.html untouched). No audio, no captions (HK-00 D2).
Generated: `node work/build-hk06.mjs` writes `compositions/hk-h4a-enroll.html` from `assets/kit/snippets/` (stage style + script, camera.js). Edit the builder, not the output.
Media: `assets/clips/hackathon/hk-h4a-enroll.{mp4,json}` (byte-identical CAP-02 copies, sha256 e13639a2… / eb1d20e9…; 180 frames, 2560x1440, 30 fps, no audio stream). One `<video>` `#hk-h4a-enroll-clip`, data-start 0 / duration 6 / media-start 0, full frame [0,0,1280,720] in the world, object-fit contain, muted playsinline, `clip-h4a-enroll` (= root default). HK-05's `hk-h4a-enroll-f0.png` stays HK-05's.

| Film | Entry | Clip frames (recorded UI) | Camera (camera.js, power2.inOut) |
|---|---|---|---|
| 82-83 | H-057 | f0 = HK-05 last frame; pointer to Review notice, press f13-15, notice expands f14-16 | 82.0-82.6 wide -> `notice` f18 [344,220,592,216] 1.15, pose (-96,-17.2) |
| 83-84 | H-058 | I understand f46; Accept and continue f56-57 -> Capture and sharing f57-60 | 83.0-83.6 -> full frame f48 |
| 84-85 | H-059 | Work applications click f68; Continue f78; Work scope slide f79-82 | 83.9-84.6 (21 f) -> `sharing-consent` f78 [344,384,592,128] 1.35, (-224,-244.8); 84.7-85.3 -> full frame (cut f90 = 85.0 = midpoint) |
| 85-86 | H-060 | hard cut f90 Home; My Privacy press f105-107, page cut in f105 | wide |
| 86-87 | H-061 | rows pre-hatched from f105, static (no sweep recorded) | 86.0-86.6 -> `masked-fields` f138 [888,160,368,208] 1.8, (-1289.6,-115.2); 86.7-87.3 -> full frame (cut f150 = 87.0 = midpoint) |
| 87-88 | H-062 | hard cut f150 desktop; tray f162; popover opens f163-166; hover Pause f176-179, no click | 87.3-87.9 -> `pause-observation` f177 [962,96,286,32] 1.8, (-1349,158.4); held to 87.967 |

Anchors inlined: notice, sharing-consent, masked-fields, pause-observation (full per-frame arrays). Quantization (HK-03 D8): 600 ms -> 18 f, 700 ms -> 21 f; every time on the frame grid.
Dot grid beyond the clip (KIT-02 D8 no clamp): H-061 landed right 266 px; H-062 landed top 158 px, right 325 px (delivered x1.5). Elsewhere none.

Checks: lint 0 errors; `check --json` ok, 0 errors (only in-range warning: `dead_stretch` from 88.05, placeholders). Builder guards: landing anchors visible; relied anchors inside action-safe (pushed poses) and clear of the strip on every hold frame; every recorded click / hover (f13, 46, 56, 68, 78, 105, 162, 176) on screen and outside the strip under the eased pose.
QA `work/qa-hk06.js` (preview page, result `work/hk06-snaps/qa-hk06.json`): 180 frames forward, reverse and 300 mulberry32 seeks reproduce (only animated element: the world; 0 mismatches); stage = grid + video only, 0 text nodes, 0 pointer/mask/caption elements, 0 CSS cursors, 0 CSS cyan, 0 filters; frame 0 wide with the clip at [0,0,1280,720]; 7/7 landings put the anchor centre at (640,360) exactly on a frame where it is visible; currentTime = elapsed at f0, 2, 89, 90, 91, 149, 150, 151, 178 (readyState 4).
Seam 81.967 vs 82.0 (HK-05 PNG still vs live clip frame 0): mean |diff| 0.24 levels; after a 2 px blur max 11 levels on 36 px (glyph-edge decode/resample), as HK-05 measured. Recorded pointer the only pointer.
Capture cyan (pixel scan of every frame through the camera pose): the Slack logo in the Work scope list f81-89 (84.70-84.97) and in the browser tab bar f151-168 (87.03-87.60). Product capture, reported, not painted (HK-02 D11). The scene paints no cyan; the passive status glyph is the product's neutral ink circle-dot.
Snapshots `work/hk06-snaps/` (51 stills + `sheet-hk06-late.png`): seam 81.967/82.0/82.033, every entry boundary -1/0/+1 f, every midpoint, each move start/mid/end, settled 82.8 / 83.8 / 84.633 / 85.7 / 86.6 / 87.9-87.967, clicks 82.433 / 83.533 / 83.867 / 84.267 / 85.5, 88.0; zoom crops `zoom-86.6-protected-fields.png`, `zoom-87.967-popover.png` (all labels legible, no value anywhere).

Reading (storyboard-limited windows; the capture's own text is evidence, not a reading line): `Organization notice` / `Review notice` 82.0-84.0 (Review notice whole throughout), `I understand` 82.0-83.9, `Permitted work observation` 83.9-84.6, `My Privacy` / `Pause observation` wide 85.5-86.0 (0.5 s), BANK ACCT / TAX ID / CARD on screen 85.5-87.0 (settled at 1.8 86.6-86.7), `Capture active` / `Pause` 87.53-88.0 (settled 87.9-88.0).
Owner decisions 2026-11-23: build on the real capture without the H-061 sweep (D1), H-059 `sharing-consent` (D4), H-058 wide (D5), pull-backs across both cuts (D6), grid beside the 1.8 framings (D7), capture cyan (D8). Open, not blocking: CAP-02 re-capture of the H-061 sweep. Register: `work/HK-06-deviations.md`.
