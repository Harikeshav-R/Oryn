# HK-13 notes (2026-11-24): H4 breadth montage and command center, H-117-H-132

Tempo: 30 fps. Scene-local 0-16 s (480 frames) = film 142.0-158.0. Host `hk-h4h-breadth` 142/16 (index.html untouched; root defaults `clip-h4h-breadth`, `memory-1`, `memory-2` = scene defaults). No audio, no captions (HK-00 D2).
Generated: `node work/build-hk13.mjs` writes `compositions/hk-h4h-breadth.html` from `assets/kit/snippets/` (stage style/script, camera.js, montage style + memory-slot-1/2 textures, evidence style/script + memory-collage). Edit the builder, not the output.
Media: CAP-09 audit re-capture `assets/clips/hackathon/hk-h4h-breadth.{mp4,json}`, byte-identical to `../clips/hackathon/` (sha256 784285f3… / 7402e916…; 480 frames, 2560x1440, 30/1, no audio). `#hk-h4h-breadth-clip`: data-start 0, duration 16, media-start 0, full frame, muted playsinline.

| Film | Entry | Clip frames (recorded UI) | Camera / stage |
|---|---|---|---|
| 142.0-143.0 | H-117 | Operations Map; select press `map-agent` f14, edges darken f14-18 | wide (hard cut in) |
| 143.0-144.0 | H-118 | selected Reconciler, neutral edges | pan 90 px at 1.0 f30-48, hold |
| 144.0-145.0 | H-119 | `map-detail` slides f66-70 (AP-RULE-009 / INC-0042, Evidence links); pointer travels the edge f61-75 | return to wide f72-90 |
| 145.0-146.0 | H-120 | f90 cut SC31; change card enters f90-101 (`2.00%` → `1.50%`, `effective Dec 1`) | wide |
| 146.0-147.0 | H-121 | triangles + `Needs Revalidation` f120-124; boundary tests card f120-124; hover agent row f136 | wide |
| 147.0-148.0 | H-122 | f150 NetSuite; HUD f151-155 `Known fix from AP East: Vendor tax ID format`; Guide Me press f165 | wide |
| 148.0-149.0 | H-123 | f180 HubSpot 12% draft; stop/shield glyph f180-184; hover blocked panel f195; no press | wide |
| 149.0-150.0 | H-124 | f210 versions; compare press f224, diff f224-228 | wide |
| 150.0-151.0 | H-125 | f240 command center; panels settle f240-251; hover exceptions f256 | wide |
| 151.0-152.0 | H-126 | f270 audit; export press f285, drawer f285-289; nothing exported | wide |
| 152.0-153.0 | H-127 | f300 notifications; one toast f306-329; bell press f313 | wide |
| 153.0-154.0 | H-128 | (capture: notifications, no pointer) | stage memory collage f330-359, kitMemDrift f333-351 |
| 154.0-155.0 | H-129 | f360 matrix; rows assemble f360-377 (2 f stagger) | wide |
| 155.0-156.0 | H-130 | NetSuite row hover/outline f406-419 | wide |
| 156.0-157.0 | H-131 | rows scroll up 80 px f420-438; Zoom / HubSpot / Chrome | wide |
| 157.0-158.0 | H-132 | f450 cut: JOB-0117 · Partially Complete, 8/2/0/1, settled | cut to 1.05 on cc-verified+cc-exceptions, settle to 1 f450-471 expo.out; hard cut out |

Quantization (HK-03 D8): 600 ms → 18 f (pan, return, drift, scroll); 700 ms → 21 f (settle); product 150 ms = 5 f, 400 ms = 12 f, 70 ms = 2 f.
Anchors inlined: map-agent, cc-verified, cc-exceptions. MEASURED ink boxes: SC16 detail text, scrolled SC36 rows, SC33 lower-panel text.
Checks after audit re-capture: lint 0 errors / 22 warnings; HK-13 has its existing composition_file_too_large warning.
Earlier prototype capture checks and historical full sampling are recorded in the deviation register; they do not describe the new bytes.
QA `work/qa-hk13.js`: 480 frames forward, reverse, 300 seeded seeks, 0 mismatches; 84/84 media seeks pass, pan and settle pass, 0 non-wide frames, 0 pointer-like elements, CSS cursors, cyan or filters.
Decoded audit re-capture stills at f18, 155, 195, 225, 284, 285, 325, 394, 416 reviewed: edge label knockouts, light host apps, relocated restore control, inline export icon and inset pointer are visible. Historical stills in `work/hk13-snaps/` predate this re-capture.
The existing cyan interval annotations derive from the previous capture; no new full-frame cyan scan was run.
Owner decisions 2026-11-24: during the step, re-capture CAP-09 with the product drawing every beat (D1/D2), the stand-in H-128 collage (D3), the H-118 pan/return (D4), the H-132 cut + expo.out settle (D5) and the two-panel summary (D6); afterwards, the agent's recommendations accepted for D7, D9, D10, D11 and D13. Nothing open. Register: `work/HK-13-deviations.md`.
