# F2-CAP-06 — f2-n7-verify

## Defects

None found in the assigned clip. The light-theme ring uses `--arc-mark` #0b7d8e; the capture protocol explicitly accepts this token. The pre-capture browser audit reported it against a different color requirement and also reported a favicon 404; both are accepted by the capture protocol.

## Outputs and probe

- `demo/video/clips/film2/f2-n7-verify.mp4`: SHA-256 `1a06207950f35d3e3c8e9904abdd9615141f4ef0319a0b9954fcea57c1e7fb51`.
- `demo/video/clips/film2/f2-n7-verify.json`: SHA-256 `4fa303b35a115fee538b7e15241c22c0019263dba00fab5213e76892f358d4b2`.
- Full-resolution decoded frame 179: `/tmp/f2cap-f2-n7-verify/f179.png`, SHA-256 `416d2934b34be6fa97e7f6271f6ca063deadb34da2e5d09165878109fa138df8`; retain for F2-NV-01.
- `ffprobe -count_frames`: width 2560, height 1440, r_frame_rate 30/1, nb_read_frames 540. Stream probe: H.264 video, yuv420p, no audio stream, duration 18.000000 s.
- Capture exited 0, compared DOM and sidecar throughout, and reverse-seek hashes matched at frames 539, 269 and 0.

## Sidecar and anchors

Sidecar exactly equals `formatSidecar(buildSidecar(timeline))`. Identity: cut `film2`, clip `f2-n7-verify`, fps 30, 2560×1440, coordinate space `authored-css-1280x720`, 540 frames, 18 seconds. Cursor has 540 indexed samples, all hidden with null coordinates. Every anchor has 540 correctly indexed samples. Rectangles below are authored CSS pixels; windows are inclusive.

| Anchor | Visible frames | Example rect x, y, width, height |
|---|---:|---|
| verification-case | 0–539 | 372, 128, 860, 268 |
| bill-record-evidence | 0–539 | 388, 208, 828, 48 |
| payment-schedule-evidence | 0–539 | 388, 264, 828, 48 |
| outcome-verified | 180–239 | 612, 336, 236, 40 |
| not-verified | 240–359 | 612, 336, 420, 40 |
| hold-action | 360–539 | 612, 336, 120, 40 |
| priya-notification | 390–539 | 372, 408, 860, 52 |
| batch-tally | 420–539 | 372, 472, 860, 110 |

## Decoded frames viewed

The following were viewed in an extracted 1280×720-per-frame contact sheet; frames 179, 180, 240, 360, 435 and 539 were also viewed individually at full 2560×1440 resolution. All verdicts pass; first-frame fades are noted rather than treated as settled.

| Frames | Evidence |
|---|---|
| 0, 119, 120, 121 | INV-48210 selected; evidence slots empty, no stamp, active colored ring; 120 begins S-702. |
| 122, 151, 152, 179 | Bill record appears from 122; payment schedule from 152; 179 shows `BILL-48210`, `PAY-1207`, `Submitted · Not yet verified`, and active ring. |
| 180, 239 | Ring dark and `✓ Outcome Verified` enters at 180; both evidence rows already populated; 239 retains verified state. |
| 240, 270, 359 | INV-48213, Orchard Lane Foods, PO-1036, $12,480.00; `No bill record found`, blank schedule, `○ Observed Complete — Not Verified`. |
| 360, 375, 389 | Held enters at 360 with operational-hold/not-verified distinction; no fifth tally bucket. |
| 390, 419, 420, 434 | Priya notification enters at 390; batch panel opens at 420 with placeholder counts through 434. |
| 435, 539 | Four counts enter at 435 and settle by 539: 196 verified, 15 held, 2 escalated, 1 not verified; `196 + 15 + 2 + 1 = 214 invoices`. |

Inspected entry boundaries and preceding frames, all SFX frames 0, 180, 270, 375, 390 and 435, and action frames above. No observed disclosure mark, banned word, privacy issue, clipping, or essential content below encoded y=1200. Prior PRT-08 browser audit separately scanned visible text and aria/title/alt for banned words on all 540 frames, verified no product transforms, and measured light ring color #0b7d8e on frames 0–179 and ink on 180–539.

## Determinism and commands

A second `capture()` wrote only to `/tmp/f2cap-f2-n7-verify/second/film2/`. `cmp` found identical sidecars; `ffmpeg -f framemd5` plus `cmp` found all 540 decoded frame hashes identical. Separately decoded frame 179 PNGs were byte-identical, both with SHA-256 above.

Commands: `bun run scripts/capture.ts --cut film2 --clip f2-n7-verify`; `bun -e` invoking `capture({ cut: 'film2', clip: 'f2-n7-verify', outDir: '/tmp/f2cap-f2-n7-verify/second' })`; `ffprobe` frame and stream probes; a Bun `loadTimeline`/`buildSidecar`/`formatSidecar` identity and anchor-window check; `ffmpeg` frame extraction, contact sheet and decoded `framemd5`; `cmp` and `shasum -a 256`.

## Deviations and open questions

No new deviations or open questions. PRT-04 documents the tally panel opening at 420, counts fading in from 435, and the operational hold remaining in the not-verified bucket.
