# F2-CAP-05 — Agent wall capture

## Defects

None found in the captured clip. The detail-to-wall decoded pixel seam is an integrator gate, not checked here.

## Outputs and probe

- `demo/video/clips/film2/f2-n6-agent-wall.mp4`: SHA-256 `91678a5fe809ea3347400bb9060b2f7a6dc42a608c9b54936c0221dddaaad4e4`
- `demo/video/clips/film2/f2-n6-agent-wall.json`: SHA-256 `c0b2f55fbb9abdd83d572f3a7c34c1215cc1a47ac648cb7a094027c129a93505`
- Retained full-resolution decoded seam frame `/tmp/f2cap-f2-n6-agent-wall/f0.png`: SHA-256 `b841e3a7da0798f1c2663f6f7e0b0c5750d276590f89f293a00c0c4f7d06bf23`. Tile 1 sidecar anchor is `{x:48,y:128,width:284,height:142}` in authored CSS pixels.
- `ffprobe -count_frames`: `width=2560`, `height=1440`, `r_frame_rate=30/1`, `nb_read_frames=720`; stream probe `codec_name=h264`, `codec_type=video`, `pix_fmt=yuv420p`; `duration=24.000000`; no audio stream.
- Capture exited 0; DOM/sidecar comparison passed on every frame, and reverse seeks matched at 719, 359, 0.

## Sidecar and anchors

The sidecar is byte-identical to `formatSidecar(buildSidecar(timeline))`. Identity: `film2`, `f2-n6-agent-wall`, 30 fps, 2560×1440, `authored-css-1280x720`, 720 frames, 24 seconds. All 19 anchors and cursor have exactly 720 ordered samples. The sidecar cursor is hidden with null coordinates at all frames. All rectangles below are authored CSS pixels; visible windows are inclusive.

| Anchor | Visible frames | Example rectangle x,y,w,h |
|---|---|---|
| agent-wall | 0–719 | 48,128,1184,454 |
| wall-tile-01 | 0–719 | 48,128,284,142 |
| wall-tile-02 | 0–719 | 348,128,284,142 |
| wall-tile-03 | 0–719 | 648,128,284,142 |
| wall-tile-04 | 0–719 | 948,128,284,142 |
| wall-tile-05 | 0–719 | 48,284,284,142 |
| wall-tile-06 | 0–719 | 348,284,284,142 |
| wall-tile-07 | 0–719 | 648,284,284,142 |
| wall-tile-08 | 0–719 | 948,284,284,142 |
| wall-tile-09 | 0–719 | 48,440,284,142 |
| wall-tile-10 | 0–719 | 348,440,284,142 |
| wall-tile-11 | 0–719 | 648,440,284,142 |
| wall-tile-12 | 0–719 | 948,440,284,142 |
| wall-tile-10-held | 345–719 | 348,440,284,142 |
| job-header | 0–719 | 48,60,1184,56 |
| counter-processed | 0–719 | 524,60,168,56 |
| counter-verified | 0–719 | 704,60,168,56 |
| counter-held | 0–719 | 884,60,168,56 |
| counter-escalated | 0–719 | 1064,60,168,56 |

## Decoded frame review

Reviewed full-resolution f0, f345 and f476, and downscaled contact sheets of all frames listed below. All verdicts pass; no visible disclosure mark, banned word, essential content below delivery y=1200, or apparent clipping/overflow observed. Empty stage badge slot x372–512 y72–104 remains clear in reviewed frames. Stage owns badge, SFX, fade, highlights and dim.

| Frames | Observed |
|---|---|
| 0 | Twelve windows, JOB-0118 and header; tile 1 idle ink cursor; counts 1/0/0/0. |
| 59, 60 | Tile 1 verified chip absent at 59, present at 60. |
| 89, 90 | S-610 boundary; independent tile work and counters 12/9/0/0 then 13/10/0/0. |
| 209, 210 | S-611 boundary; counts 64/53/3/0 then 65/54/4/0. |
| 329, 330 | S-612 boundary; counters continue upward. |
| 344, 345 | INV-48219 transitions to held outline, stopped ink cursor and callout `Invoice $18,420.00` / `PO-1042 $17,980.00`. |
| 360 | Ping boundary; held callout remains. |
| 475, 476 | Counts 214/195/15/2 then 214/196/15/2. |
| 479, 480, 540 | S-613 start/pop and impact boundary; settled counts persist; no stage badge in product capture. |
| 629, 630, 719 | S-614 boundary and final frame; counters and held tile persist, no stage dim or comparison card in source clip. |

All-frame independent React render audit against model: zero counter mismatches or decreases, zero cursor/model mismatches, zero sidecar-pointer/overlay mismatches, zero forbidden tile-4 status occurrences. Fixture buckets are 196 verified, 15 held, 2 escalated, one not-verified; 16 operational holds include that one, without adding it twice. At f475 the not-verified bucket is 1 and at f476 it remains 1. INV-48213 never shows `Observed Complete — Not Verified` on its tile. The verified chip is gated from f60 by the surface; f59/f60 decoded inspection confirms boundary.

Cyan count means currently executing tiles, not a constant 11: all-frame static DOM audit found zero discrepancies with the model, and tile 1 remains idle ink. Model counts by frame: f0=0, f30=6, f62=11, f90=11, f210=11, f330=7, f345=6, f480=0, f719=0. Earlier PRT-08 browser audit independently checked computed colors per frame, including no cyan outside cursor descendants. The integrator clarified that the original constant-11 wording was not the contract.

## Determinism

A second independent capture to `/tmp/f2cap-f2-n6-agent-wall/second/film2/` completed successfully; `cmp` found byte-identical sidecars. FFmpeg decoded-stream SHA-256 for both videos: `920660afe4b3016624e43efcef7b2c877c7a8041247c2bb982f8ebb0d4f15eee`. Thus the complete decoded streams match. Both captures passed reverse-seek checks.

## Commands and open questions

- `bun run scripts/capture.ts --cut film2 --clip f2-n6-agent-wall`
- `bun -e` calling `capture({cut:'film2',clip:'f2-n6-agent-wall',outDir:'/tmp/f2cap-f2-n6-agent-wall/second'})`
- `ffprobe` stream/frame and format probes; `ffmpeg` frame extraction and decoded `-f hash -hash sha256`; `cmp` sidecars; `shasum -a 256` outputs and f0.
- `bun -e` comparing canonical sidecar and checking all sample indices, visibility and rectangles.
- `bun run --tsconfig-override tsconfig.json /tmp/f2prt08-b/audit.tsx`, all 720 static-rendered frames; independent model monotonicity and count histogram check.
- Open: integrator must compare retained wall f0 with detail f719 for the seam gate. Prior audit's fixture-literal maintenance finding concerns detail producer source and is not a new wall capture defect.
