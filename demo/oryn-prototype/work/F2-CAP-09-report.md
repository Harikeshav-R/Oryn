# F2-CAP-09 — value capture

## Defects

None found. The PRT-08 browser audit's empty-band finding is superseded by the assigned contract: context labels intentionally sit behind the stage card. The loopback favicon 404 is accepted by the capture protocol.

## Outputs and probe

- `demo/video/clips/film2/f2-n11-value.mp4`: SHA-256 `b6806dc550488e6d8a65b622c4f4cb66ee3a814f83ec81ccd25f818d532d6df3`.
- `demo/video/clips/film2/f2-n11-value.json`: SHA-256 `ff4fbfb52fcab711f1ed0102bb2368442d83492afca32df746923f71369dc227`.
- `ffprobe`: H.264 video, yuv420p, 2560×1440, `30/1`, 180 decoded frames, duration `6.000000`; no audio stream.
- Capture exited 0. DOM/sidecar geometry was checked per frame; reverse seeks matched at f179, f89 and f0.

## Sidecar and anchors

Identity: `film2`, `f2-n11-value`, 30 fps, 2560×1440, `authored-css-1280x720`, 180 frames, 6 seconds. The sidecar equals `formatSidecar(buildSidecar(parseTimeline(timeline)))` byte for byte. Its 180 cursor samples are ordered f0–179 and all hidden with null coordinates. Each named anchor has 180 ordered visible samples. Rectangles below are authored CSS pixels; the timeline-generated sidecar comparison covers every frame.

| Anchor | Visible | Example rectangle x, y, width, height |
|---|---|---|
| value-view | f0–179 | 48, 60, 1184, 520 |
| manual-hours | f0–179 | 72, 392, 540, 120 |
| review-hours | f0–179 | 668, 392, 540, 120 |
| posted-bills-check | f0–179 | 72, 524, 1136, 48 |

The review and check anchors exist before their content appears. Context occupies y132–252, intentionally behind the separate stage card band y170–330. Headline y336, figure boxes y392 and readback y524 clear that band; essential content ends at y572, above the y600 caption region.

## Decoded frames viewed

| Frame | Evidence | Verdict |
|---|---|---|
| 0, 59 | `420 invoices a week`, `9 min each`, `Matched by hand`, `63` and its caption; review and check slots empty. | Pass; S-1101 start and pre-pop. |
| 60 | Headline, arrow and `~6` begin fading in; check slot empty. | Pass; pop boundary. |
| 67, 119 | Exact headline `63 hours a week of matching → ~6 hours of review` and `~6` fully visible; check slot empty. | Pass; review settled and pre-chime. |
| 120 | `Every posted bill checked` begins fading in. | Pass; chime boundary. |
| 127, 179 | Readback and both figures fully visible and readable. | Pass; settled and last frame. |

Viewed frames show no disclosure tag, traction claim, private data, cyan, banned wording, clipped text or essential content below encoded y1200. SFX are stage cues; the product clip is silent. No frame before f0 belongs to this clip.

## Claims and determinism

`FILM2_VALUE` supplies 420 invoices/week, 9 minutes/invoice, 63 manual hours/week and approximately 6 review hours; `420 × 9 / 60 = 63`. The `~` preserves the illustrative estimate (C-10), not a measured saving. Batch values 214/196/15/2 exist in the fixture but are not drawn in N11. Readback wording matches C-26. No invented measured savings or disclosure tag was observed.

A second independent capture wrote only to `/tmp/f2cap-f2-n11-value/second/film2/`. `cmp` found sidecars byte-identical. `ffmpeg -f framemd5` plus `diff -u` found all 180 decoded frame hashes identical. Both captures reported reverse-seek matches at f179/f89/f0.

## Commands and open questions

- `bun run scripts/capture.ts --cut film2 --clip f2-n11-value` — pass.
- `bun -e` invoking `capture({cut:'film2', clip:'f2-n11-value', outDir:'/tmp/f2cap-f2-n11-value/second'})` — pass.
- Two `ffprobe` stream/frame and duration queries — pass.
- `bun -e` sidecar reconstruction and sample/anchor inspection — pass. The first inspection attempt imported `buildSidecar` from the wrong module; the corrected import from `src/film` succeeded. A separate formatting typo in that attempt was corrected in the sample inspection.
- `ffmpeg` selected-frame extraction — pass using `-fps_mode passthrough`; installed ffmpeg rejected the first attempt's `-vsync` option.
- `cmp`, decoded `framemd5` and `diff -u`, `shasum -a 256` — pass.

Open questions: none.
