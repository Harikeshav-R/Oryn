# HK-06 notes (2026-11-23; audit re-capture rebuilt 2026-11-25): H4 enrollment and privacy, H-057-H-062

Tempo: 30 fps, scene-local 0-6 s (180 frames) = film 82.0-88.0, host `hk-h4a-enroll` 82/6 (index.html untouched). No audio, no captions (HK-00 D2).
Generated: `node work/build-hk06.mjs` writes `compositions/hk-h4a-enroll.html` from `assets/kit/snippets/` (stage style + script, camera.js). Edit the builder, not the output.
Media: `assets/clips/hackathon/hk-h4a-enroll.{mp4,json}` (audit re-capture copies, pinned in the builder: sha256 f198a0c9… / d17b4e06…; 180 frames, 2560x1440, 30 fps, no audio stream). One `<video>` `#hk-h4a-enroll-clip`, data-start 0 / duration 6 / media-start 0, full frame [0,0,1280,720] in the world, object-fit contain, muted playsinline, `clip-h4a-enroll` (= root default). HK-05's `hk-h4a-enroll-f0.png` stays HK-05's.

| Film | Entry | Clip frames (recorded UI) | Camera (camera.js, power2.inOut) |
|---|---|---|---|
| 82-83 | H-057 | f0 = HK-05 last frame; Review notice press f11-13 | 82.367-82.967 wide -> `notice` f29 [344,220,592,216] 1.15, pose (-96,-17.2) |
| 83-84 | H-058 | I understand press f27-29; Accept and continue press f43-45 | 82.967-83.567 -> full frame f47 |
| 84-85 | H-059 | Work applications press f59-61; Continue press f75-77; next Continue f91-93 | 83.567-84.267 -> `sharing-consent` f68 [344,384,592,128] 1.35, (-224,-244.8); 84.733-85.333 -> full frame (cut f91 = 85.033 = midpoint) |
| 85-86 | H-060 | hard cut f91 Home; My Privacy press f107-109; content slides in with fade f107-111, static f112 | wide |
| 86-87 | H-061 | masks opaque through f120; hatch sweep L->R BANK ACCT f121-130, TAX ID f123-132, CARD f125-134 (settled f135); pointer hidden f121-149, fades before hiding | 86.033-86.633 -> `masked-fields` f139 [888,160,368,208] 1.8; 86.7-87.3 -> full frame (cut f150 = midpoint) |
| 87-88 | H-062 | hard cut f150 desktop; tray press f162-164; hover Pause f179, no click | 87.3-87.9 -> `pause-observation` f177 [962,96,286,32] 1.8, (-1349,158.4); held to 87.967 |

Anchors inlined: notice, sharing-consent, masked-fields, pause-observation (full per-frame arrays). Quantization (HK-03 D8): 600 ms -> 18 f, 700 ms -> 21 f; every time on the frame grid.
Dot grid beyond the clip (KIT-02 D8 no clamp): H-061 landed right 266 px; H-062 landed top 158 px, right 325 px (delivered x1.5). Elsewhere none.

Checks (2026-11-25): lint 0 errors, 22 warnings elsewhere, none for HK-06. Builder guards cover SHA pins, all eight three-frame presses, privacy visibility, pointer hiding, landing anchors, action-safe and caption-strip clearance, recorded clicks and mask sweep.
QA `work/qa-hk06.js` (preview :3002): 0 mismatches across 180 forward, reverse and 300 random seeks; stage = grid + video, 0 text / pointer / CSS cursor / cyan / filter; frame 0 wide; 7/7 landings centred and visible; 9/9 media seeks pass.
Decoded-frame contact sheet inspected at f105, 107, 109, 111, 112, 120, 121, 123, 125, 131 and 135. Privacy content enters after f107; masked values remain covered throughout the sweep.
Capture cyan remains product footage, not scene paint (HK-02 D11).
AUD-01: hatch-sweep cue at f121 = 86.033 (rows f121 / f123 / f125, settled f135 = 86.5); clicks f11, f27, f43, f59, f75, f91, f107, tray f162.
Owner decisions 2026-11-23: H-059 `sharing-consent` (D4), H-058 wide (D5), pull-backs across both cuts (D6), grid beside the 1.8 framings (D7), capture cyan (D8). 2026-11-24: CAP-02 re-captured (D1/D2/D14; sweep accepted inside the H-061 push). Still open: none. Register: `work/HK-06-deviations.md`.
