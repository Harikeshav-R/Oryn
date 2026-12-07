# F2-CAP-01 — f2-n2-work

## Defects

None. The capture agent flagged `src/product/Film2Work.tsx:105` as a hard-coded tracker address `E3`; that was stale: PRT-08 already derives it (`WORK_TEXT.trackerCellAddress` in `film2-work-model.ts:71` from the state column and row index; `film2-work.test.tsx:66-67`). Integrator verified 2026-12-06. Captured row and `E3` agree.

## Outputs and probe

- `demo/video/clips/film2/f2-n2-work.mp4`: SHA-256 `6e161258ac892a88132d456129cac808a9d0a080cb18e29db6dd0267e01fabc3`.
- `demo/video/clips/film2/f2-n2-work.json`: SHA-256 `f158c3e195d444ad905fb521208f1c228c1595a435b2f63671b965cf30b84b01`.
- `ffprobe`: width 2560, height 1440, r_frame_rate 30/1, nb_read_frames 480, codec h264, pixel format yuv420p, duration 16.000000 s, one video stream and no audio stream.
- Both captures exited 0. Capture checked DOM against sidecar on every frame; reverse seeks matched at f479, f239, f30 and f0.

## Sidecar and anchors

`formatSidecar(buildSidecar(timeline))` matched the captured sidecar byte-for-byte. Identity: cut `film2`, clipId `f2-n2-work`, fps 30, width 2560, height 1440, coordinateSpace `authored-css-1280x720`, frameCount 480, durationSeconds 16. Cursor and each anchor have 480 samples indexed f0–479. Cursor visibility is f0–359, hidden f360–479; the first visible frame has the documented zero-alpha fade.

Rectangles below are authored CSS pixels, from the first visible sample; windows were checked across all 480 samples.

| Anchor | Visible frames | Example rect x, y, width, height |
|---|---|---|
| work-email | 0–239 | 32, 104, 600, 480 |
| work-po | 120–479 | 664, 160, 568, 200 |
| work-invoice | 120–479 | 664, 376, 568, 196 |
| work-tracker | 240–479 | 32, 104, 600, 480 |
| work-tracker-status | 240–479 | 492, 220, 140, 40 |

## Decoded frame review

Viewed full-resolution decoded PNGs at every entry boundary and preceding frame, every SFX frame, plus action and flake samples. SFX, the stage invoice chip, and the S-204 dim/counter belong to the stage, not this silent product clip. Entry fades at f30, f120, f210 and f240 are intentional.

| Frame | Evidence and verdict |
|---|---|
| 0 | Gmail inbox, Brightwater invoice row; pass. |
| 30 | Priya clicks as INV-48210 email fades in; pass. |
| 82 | Brightwater Industrial, INV-48210, PO-1031 and $6,240.00 email; pass. |
| 119 | Complete email before transition; pass. |
| 120 | Email left, NetSuite beginning fade right; pass. |
| 150 | PO-1031, INV-48210, two $6,240.00 totals and intended skeleton bars; pass. |
| 210 | Invoice comparison and `Totals match` beginning fade; pass. |
| 239 | Both totals and `Totals match`; pass. |
| 240 | Tracker beginning fade, NetSuite retained; pass. |
| 270 | Tracker row and NetSuite `Posted` at click; pass. |
| 330 | Priya selects INV-48210 State cell; pass. |
| 336 | Typing `P` in selected cell; pass. |
| 344 | `Posted` in selected cell and formula bar; pass. |
| 359 | Posted tracker and bill, pointer faded by end of window; pass. |
| 360, 375, 390 | Product stays locked with pointer hidden; stage owns three pop cues and impact; pass. |
| 479 | Posted state held, no pointer; pass. |

Viewed frames contain no fabricated monetary values, disclosure tags, cyan cursor, banned words or clipped essential content below encoded y=1200. Tracker deliberately ellipsizes nonessential long cell values. `$6,240.00` occurs in the supplier email and PO/invoice totals only. The line bars are intentional; source fixture supplies no line amounts. Prior PRT-08 browser audit scanned all 480 DOM frames for banned words and cyan; this capture independently checked every frame against sidecar, while visual review covered the frames above.

## Determinism

Second capture: `/tmp/f2cap-f2-n2-work/second/film2/f2-n2-work.mp4` and `.json`. Sidecars compare identical with `cmp`. `ffmpeg -f framemd5` decoded-stream outputs compare identical for all 480 frames. Decoded f82 PNG SHA-256: first `82677646f8572eda53198ad7764f06cc3f171867dc0d97c7d670f7248f8d`; second `82677646f8572eda53198ad7764f06cc3f171867dc0d97c7d670f7248f8d`. These hashes are decoded MP4 PNGs, not the pre-encode screenshot hashes in PRT-08.

## Commands and deviations

Ran `bun run scripts/capture.ts --cut film2 --clip f2-n2-work`, second `capture({cut:'film2', clip:'f2-n2-work', outDir:'/tmp/f2cap-f2-n2-work/second'})`, `ffprobe`, a Bun sidecar rebuild and window check, `ffmpeg` PNG extraction and framemd5, `cmp`, and `shasum -a 256`. Initial extraction attempt used unsupported `-vsync`; repeated successfully with `-fps_mode passthrough`. Loopback favicon 404 is accepted by the capture protocol. No open questions.
