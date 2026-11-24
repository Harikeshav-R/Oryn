# HK-06 notes (2026-11-23; CAP-02 re-capture rebuilt 2026-11-24): H4 enrollment and privacy, H-057-H-062

Tempo: 30 fps, scene-local 0-6 s (180 frames) = film 82.0-88.0, host `hk-h4a-enroll` 82/6 (index.html untouched). No audio, no captions (HK-00 D2).
Generated: `node work/build-hk06.mjs` writes `compositions/hk-h4a-enroll.html` from `assets/kit/snippets/` (stage style + script, camera.js). Edit the builder, not the output.
Media: `assets/clips/hackathon/hk-h4a-enroll.{mp4,json}` (byte-identical CAP-02 re-capture copies, pinned in the builder: sha256 06006ab1… / eb1d20e9…; 180 frames, 2560x1440, 30 fps, no audio stream). One `<video>` `#hk-h4a-enroll-clip`, data-start 0 / duration 6 / media-start 0, full frame [0,0,1280,720] in the world, object-fit contain, muted playsinline, `clip-h4a-enroll` (= root default). HK-05's `hk-h4a-enroll-f0.png` stays HK-05's.

| Film | Entry | Clip frames (recorded UI) | Camera (camera.js, power2.inOut) |
|---|---|---|---|
| 82-83 | H-057 | f0 = HK-05 last frame; pointer to Review notice, press f13-15, notice expands f14-16 | 82.0-82.6 wide -> `notice` f18 [344,220,592,216] 1.15, pose (-96,-17.2) |
| 83-84 | H-058 | I understand f46; Accept and continue f56-57 -> Capture and sharing f57-60 | 83.0-83.6 -> full frame f48 |
| 84-85 | H-059 | Work applications click f68; Continue f78; Work scope slide f79-82 | 83.9-84.6 (21 f) -> `sharing-consent` f78 [344,384,592,128] 1.35, (-224,-244.8); 84.7-85.3 -> full frame (cut f90 = 85.0 = midpoint) |
| 85-86 | H-060 | hard cut f90 Home; My Privacy press f105-107; content slides in 16 px with fade f105-109 (f105 opacity 0), static from f110 | wide |
| 86-87 | H-061 | masks opaque f105-120; hatch sweep L->R BANK ACCT f121-130, TAX ID f123-132, CARD f125-134 (settled f135); pointer hidden f120-149 | 86.0-86.6 -> `masked-fields` f138 [888,160,368,208] 1.8, (-1289.6,-115.2); sweep plays in the push (scale 1.00 at f121 -> 1.785 at f135); 86.7-87.3 -> full frame (cut f150 = 87.0 = midpoint) |
| 87-88 | H-062 | hard cut f150 desktop; tray f162; popover opens f163-166; hover Pause f176-179, no click | 87.3-87.9 -> `pause-observation` f177 [962,96,286,32] 1.8, (-1349,158.4); held to 87.967 |

Anchors inlined: notice, sharing-consent, masked-fields, pause-observation (full per-frame arrays). Quantization (HK-03 D8): 600 ms -> 18 f, 700 ms -> 21 f; every time on the frame grid.
Dot grid beyond the clip (KIT-02 D8 no clamp): H-061 landed right 266 px; H-062 landed top 158 px, right 325 px (delivered x1.5). Elsewhere none.

Checks (2026-11-24): lint 0 errors, no HK-06 warning; `check --json` ok, 0 errors, no warning in 82-88. Builder guards: SHA pins; `BEATS` (My Privacy anchors at rest f105-149, presses only f13-15 / f105-107, pointer hidden f120-149); landing anchors visible; relied anchors inside action-safe (pushed poses) and clear of the strip on every hold frame; every recorded click / hover (f13, 46, 56, 68, 78, 105, 162, 176) on screen and outside the strip; mask rows [1079,212,162,107] whole on screen and out of the strip on every sweep frame f121-135; H-061 lands (f138) after CARD settles (f135).
QA `work/qa-hk06.js` (preview :3002, result `work/hk06-snaps/qa-hk06.json`): 0 mismatches (180 forward, reverse, 300 random seeks; only the world animates); stage = grid + video, 0 text / pointer / CSS cursor / cyan / filter; frame 0 wide at [0,0,1280,720]; 7/7 landings at (640,360) on visible frames; currentTime = elapsed at f0, 2, 89, 90, 91, 149, 150, 151, 178 (readyState 4).
Seams: 81.967 vs 82.0 mean |diff| 0.242, 2 px-blur max 11 levels on 36 px (unchanged: new f0 = old f0, max diff 0); 87.967 vs 88.0 hard cut (mean 8.51). Recorded pointer the only pointer.
Capture cyan (identity pose, unchanged frame set): Slack logo in the Work scope list f81-89 (84.70-84.97) and browser chrome f150-179 (through the pose visible 87.03-87.60). Product capture, reported, not painted (HK-02 D11).
Snapshots `work/hk06-snaps/recap/` (45 stills): seam 81.967/82.0/82.033, entry boundaries -1/0/+1 f, midpoints, H-060 entrance 85.467-85.667, sweep 86.0-86.7 (every 1-2 f), cuts 85.0 / 87.0, 87.967 / 88.0; sheets `sheet-h060-entrance`, `sheet-h061-sweep`, `sheet-seams-cuts`; `zoom-86.6-protected-fields.png` (labels legible, hatch complete, no value); `compare-hk06.json` (stills = posed clip frame or f-1 at change instants). First-capture stills remain in `work/hk06-snaps/`.

Reading (storyboard-limited windows; the capture's own text is evidence, not a reading line): `Organization notice` / `Review notice` 82.0-84.0 (Review notice whole throughout), `I understand` 82.0-83.9, `Permitted work observation` 83.9-84.6, `My Privacy` / `Pause observation` wide 85.53-86.0, BANK ACCT / TAX ID / CARD on screen 85.53-87.0 (sweep 86.033-86.5 during the push, settled at 1.8 86.6-86.7), `Capture active` / `Pause` 87.53-88.0 (settled 87.9-88.0).
AUD-01: hatch-sweep cue at f121 = 86.033 (rows f121 / f123 / f125, settled f135 = 86.5); clicks f13, f46/f56, f68, f105, popover f163.
Owner decisions 2026-11-23: H-059 `sharing-consent` (D4), H-058 wide (D5), pull-backs across both cuts (D6), grid beside the 1.8 framings (D7), capture cyan (D8). 2026-11-24: CAP-02 re-captured (D1/D2/D14; sweep accepted inside the H-061 push). Still open: none. Register: `work/HK-06-deviations.md`.
