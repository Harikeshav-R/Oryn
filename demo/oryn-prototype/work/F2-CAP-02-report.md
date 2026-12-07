# F2-CAP-02 — f2-n3-observe

## Defects

None found. The previously recorded loopback `/favicon.ico` 404 is accepted by the capture contract.

## Outputs and probe

- `demo/video/clips/film2/f2-n3-observe.mp4`: SHA-256 `31435a6b7f045d1f2c708550a171eeeebdb08d938757351c5cdf6b33762d2931`.
- `demo/video/clips/film2/f2-n3-observe.json`: SHA-256 `aa4de0a13e2ca61500754c193d209b171935cf1a9a854784a443aba94478b95b`.
- ffprobe: H.264, yuv420p, 2560×1440, 30/1 fps, 540 decoded frames, 18.000000 seconds; one video stream and no audio stream.
- Capture exited 0. It checked DOM against the sidecar per frame and reverse seeks at f539, f269, f30 and f0 matched the linear pass.

## Sidecar and anchors

`formatSidecar(buildSidecar(parseTimeline(timeline)))` exactly equals the saved sidecar. Metadata: cut `film2`, clip `f2-n3-observe`, fps 30, width 2560, height 1440, coordinate space `authored-css-1280x720`, 540 frames and 18 seconds. Cursor has 540 indexed samples, visible f0–539; f0 is (640,300), f539 is (1160,569). Each anchor has 540 indexed samples. Every visibility window below was checked across all 540 samples; hidden samples have null rectangles. Rectangles are authored CSS pixels.

| Anchor | Visible frames | Rectangle x, y, width, height |
|---|---|---|
| observation-toggle | 0–539 | 704, 112, 544, 56 |
| pause-observation | 0–539 | 704, 216, 544, 44 |
| excluded-apps | 120–539 | 704, 272, 544, 150 |
| masked-bank-account | 240–539 | 56, 344, 600, 96 |
| observed-steps | 360–539 | 704, 434, 544, 150 |

## Decoded frame review

Extracted f0, 29, 30, 119, 120, 239, 240, 270, 359, 360, 375, 405, 435, 465, 495, 539 with ffmpeg and viewed a contact sheet. Additionally viewed f240, 270, 359, 360 and 539 as full 2560×1440 PNGs.

| Frames | Evidence and verdict |
|---|---|
| 0, 29, 30 | Observation is off before Priya's toggle and active at f30; pause remains visible. Consent action precedes observation. Pass. |
| 119, 120, 239 | Exclusions enter at f120; at f239 six classes are visible: Password managers, Messaging apps, Private windows, Lock screens, Banking sites, Health portals. No app contents. Pass. |
| 240, 270, 359 | Invoice replaces email at f240; mask hatch starts on that first frame and is fully visible at f270 and f359. `BANK ACCT` and `Masked on device` label it; no characters appear in hatch. f240 is the first frame of an eight-frame fade. Pass. |
| 360, 375, 405, 435, 465, 495, 539 | Observed steps card enters at f360; rows build in order at five pop frames, ending with Opened email, Read invoice, Found PO, Compared, Posted. Mask and pause persist. Pass. |

Full-resolution mask views show stripes, not characters. Source `src/product/Film2Observe.tsx:42–56` renders only invoice, supplier, purchase order and total rows, and an empty hatch element; there is no bank value behind it. Prior PRT-08 static audit scanned all 540 N3 DOM renders for banned words and mask contents; browser audit scanned all 540 light frames for banned attributes and cyan. No banned words, disclosure tags, cyan, clipped text or essential content below y=1200 were observed in reviewed frames. The rail and stage cues belong to the later assembly, not this silent product capture.

## Determinism

A second independent capture to `/tmp/f2cap-f2-n3-observe/second/film2/` exited 0 and passed its reverse seeks. `cmp` reports identical sidecars. ffmpeg SHA-256 hashes of the complete decoded video streams both equal `5ecece2ef3e0e767fdb97eecdebf8f5d6590a4d2a90faeb106f246551c291f68`; thus the decoded streams match.

## Checks and deviations

Commands: `bun run scripts/capture.ts --cut film2 --clip f2-n3-observe`; `ffprobe` for stream metadata, decoded frame count and duration; `bun` sidecar reconstruction and per-frame window assertions; `ffmpeg` frame extraction and decoded-stream SHA-256; `bun -e` second `capture` with scratch outDir; `cmp`; `shasum -a 256`. No producer code changed. PRT-07's f0 cursor visibility has alpha zero on its first frame; sidecar visibility is intentionally true. No open questions.
