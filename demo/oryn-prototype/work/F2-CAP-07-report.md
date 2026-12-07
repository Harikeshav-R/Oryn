# F2-CAP-07 — f2-n8-guide

## Defects

None found against the light-theme capture contract. At f360 the newly committed total is visibly pale during its fade; the amount is readable in the inspected light frame and fully dark by f419. PRT-08 records and accepts first-frame faintness in dark theme; this capture uses light theme only.

## Outputs and probe

- `demo/video/clips/film2/f2-n8-guide.mp4` — SHA-256 `50fe715bc0aba1451c4095a3f0768bee8c901bdd71415a409c29248026f69e40`
- `demo/video/clips/film2/f2-n8-guide.json` — SHA-256 `4be142ab57e17e01c5498ad9469745adc5b4d0f9d04fc53a445fe0f5ada2858c`
- ffprobe: `width=2560`, `height=1440`, `r_frame_rate=30/1`, `nb_read_frames=420`, `codec_name=h264`, `codec_type=video`, `pix_fmt=yuv420p`, `duration=14.000000`. Only one stream appeared; no audio.
- Capture completed successfully. DOM-versus-sidecar comparison passed all 420 frames; reverse seeks matched at f419, f209, f60 and f0.

## Sidecar and anchors

Sidecar equals `formatSidecar(buildSidecar(timeline))` byte for byte. It reports `film2`, `f2-n8-guide`, 30 fps, 2560×1440, `authored-css-1280x720`, 420 frames and 14 seconds. Cursor and each of seven anchor arrays have 420 samples indexed f0–419. Rectangles below are authored CSS pixels; warning rect is its first visible sample.

| Anchor | Visible frames | Rect x, y, width, height |
|---|---|---|
| sofia-identity | 0–419 | 48, 60, 520, 56 |
| guided-invoice | 0–419 | 48, 128, 400, 252 |
| guided-po | 0–419 | 48, 396, 400, 164 |
| guidance-hud | 0–419 | 904, 128, 328, 432 |
| handling-fee-warning | 150–419 | 920, 296, 296, 248 |
| handling-fee-line | 0–419 | 488, 350, 376, 48 |
| guided-total | 0–419 | 488, 422, 376, 72 |

Warning sample f149 is hidden with null rect; f150 is visible. Cursor is visible in sidecar throughout: f0 `(290,238)`, f60 press `(250,334)`, f129–284 `(580,430)`, f300–315 `(640,364)`, f360 press and f419 `(806,380)`. These agree with documented invoice, total and fee-line pointer windows. Film overlay intentionally fades cursor in from alpha zero at f0.

## Decoded frames viewed

Extracted and viewed full-resolution frames f0, f60, f119, f120, f149, f150, f269, f270, f285, f300, f324, f359, f360 and f419. These cover first/last, entry boundaries, all SFX frames and representative actions.

| Frames | Evidence and verdict |
|---|---|
| 0 | Sofia Marin · AP Associate · Week 1, Kestrel, INV-48231, PO-1051, HUD next step, empty bill total `—`; warning absent. Pass. |
| 60, 119, 120 | Ink cursor labelled Sofia; invoice click, then movement toward bill total; total remains `—`. Pass. |
| 149, 150 | Warning absent at f149 and whole at f150. Warning cites `AP-RULE-017 · Supplier handling fees`, approved $38.50 terms and `PO subtotal $4,175.00 + fee $38.50 = total $4,213.50`. Pass. |
| 269, 270, 285 | Warning stays readable; total remains `—`; cursor moves toward fee line. Pass. |
| 300, 324, 359 | Fee typing begins f300, `$38.50` and enabled Add appear at f324; total remains `—` through f359. Pass. |
| 360 | Add changes to Added, HUD check appears, and bill total changes to `$4,213.50` with light first-frame fade. Pass with faintness noted above. |
| 419 | Full-contrast `$4,213.50`, separate `$38.50` fee, completed HUD and warning remain visible. Pass. |

No AP-RULE-009, hold, disclosure tag, banned word, obvious text clipping, cyan cursor, or essential content below y=1200 was seen in inspected frames. PRT-08 browser audit additionally scanned all 420 light frames for banned visible/accessible words and cyan, and checked total text across f0–419. It found none of those violations; no unobserved frames are claimed as visually inspected here.

## Determinism and checks

A second independent capture to `/tmp/f2cap-f2-n8-guide/second/film2/` completed; its sidecar matches via `cmp` and all 420 decoded frame hashes match via `ffmpeg -f framemd5` and `diff`. Both captures passed reverse seeks. No producer file changed.

Commands: `bun run scripts/capture.ts --cut film2 --clip f2-n8-guide`; `ffprobe` for frame count, stream and duration; `bun` import of `loadTimeline`, `buildSidecar`, `formatSidecar` plus sample checks; `ffmpeg` select extraction; second `capture({ cut: 'film2', clip: 'f2-n8-guide', outDir: '/tmp/f2cap-f2-n8-guide/second' })`; `cmp`, `ffmpeg -f framemd5`, `diff`, and `shasum -a 256`. Initial extraction attempted unsupported `-vsync`; rerun with `-fps_mode passthrough` succeeded.

## Deviations and open questions

PRT-08 supersedes the earlier warning animation: f149 hidden, f150 fully settled. No open questions.
