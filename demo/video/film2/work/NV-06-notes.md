# NV-06 notes: n06-run (film 96-144, S-601 to S-614)

Built by `node work/build-nv06.mjs` -> `compositions/n06-run.html` (GENERATED; edit the generator). Kit text is copied by marker/line range, with the owner-approved scene-local fade patch below.

## Layers (authored 1280x720, stage x1.5, camera 1.00, nothing scaled/translated/clipped)
- `#n06-run-detail` (z1): `<video>` f2-n6-agent-detail f0-f719 at scene 0-24 (`data-media-start=0`), `<img>` assets/clips/f2-n6-agent-detail-f719.png at 24-25 (held f719 under the fade), highlight wrappers a/b, rail plate (D2).
- `#n06-run-wall` (z2): `<video>` f2-n6-agent-wall f0-f719 at scene 24-48, highlight wrappers a/b.
- Above: `#n06-run-badge` (x372-512, y72-104), `#n06-run-compare`; rail `#n06-run-rail` (Run active, in place at 0, never slides).
- Still extract (2560x1440, rgb24): `ffmpeg -v error -y -i assets/clips/f2-n6-agent-detail.mp4 -vf "select=eq(n\,719)" -fps_mode passthrough -frames:v 1 assets/clips/f2-n6-agent-detail-f719.png`

## Timeline (scene-local s; film = +96)
- 0 rail Run. 24.0-25.0 `kitFilm2DetailToWallFade` (wall 0->1, power2.inOut; detail held at 1 then hidden at 25.0). Reduced motion switches both layers at 24.0. Owner choice 2026-12-07 avoids background bleed; A5's literal "detail opacity 1->0" is realised by holding detail opaque until the wall is complete, then removing it. 40.0 `kitFilm2TimeBadgeIn` (0.5 s). 45.0 `kitFilm2CompareIn` (wall 1->0.6, card 0->1, 0.5 s). `kitTrCheck` at the end.
- No kit counter rows (the wall draws 214/196/15/2). No second cursor. No audio (music lift at 96 and SFX are F2-AUD-01).

## Highlights (A4; `f2Hl`, on at the old move start, off after its end; 2 px ink, 4 px offset)
| S | anchor | scene s (film) | clip frames |
|---|---|---|---|
| 601 | invoice-email | 0.5-1.5 (96.5-97.5) | f15-45 |
| 602 | invoice-email -> po-number | 3-4 (99-100) | f90-120 |
| 603 | po-total | 6-7 | f180-210 |
| 604 | authorization-line | 9-10 | f270-300 |
| 605 | bill-reference | 12-13 | f360-390 |
| 606 | bill-reference -> bill-amount | 15-15.5 | f450-465 |
| 607 | submit-bill | 18-19 | f540-570 |
| 610 | agent-wall | 27-31 (123-127) | wall f90-209 |
| 611 | job-header; job-header -> agent-wall | 31-33; 33-35 | wall f210-329 |
| 612 | wall-tile-10-held (dim 0.55) then -> agent-wall (dim 0.55) | 35.5-39; 39-40 | wall f345-479 |
| 613 | job-header | 40-41 | wall f480-509 |
S-608/S-609 draw no highlight. S-601 `detail-window` skipped (D1).

## Counters seen in stills (the wall's own): 121.0 4/0/0/0 ... 130.0 126/104/7/1 ... 135.5 214/190/15/2 ... 136.0 214/196/15/2 (settled). Tile 10 reads Held at film 131.5 (f345).

## For F2-NV-assemble / owner
Rail plate D2 hides the detail run bar's title tail and step pills. The owner chose the no-background-bleed fade variant on 2026-12-07 (D6). Lint: 2 warnings on this file (D8).
