# F2-CAP-04 — Agent detail capture

## Defects

None found under the integrator's clarification of the execution-state indicator. The prior PRT-08 provenance issue was fixed in PRT-08; the loopback favicon 404 is accepted.

## Outputs and probe

- `demo/video/clips/film2/f2-n6-agent-detail.mp4`: SHA-256 `f42b7b8b7315b4feda2ea3bfdeb78cc8977ebb610490b89fd881f189c86dec53`
- `demo/video/clips/film2/f2-n6-agent-detail.json`: SHA-256 `a43221a0012a540a54aab55f59a1b18efc0562d0cb7b144021abcdc553d7e32b`
- Retained lossless decoded seam frame `/tmp/f2cap-f2-n6-agent-detail/f719.png`, 2560×1440: SHA-256 `dd3d1c341ad8159abbecda2a29bf83c59ebaf86593250b064b48e8db8845a3eb`.
- `ffprobe`: width 2560; height 1440; r_frame_rate 30/1; nb_read_frames 720; codec h264, pixel format yuv420p; duration 24.000000 s; video stream only, no audio.

## Sidecar and anchors

`formatSidecar(buildSidecar(timeline))` is byte-identical to the delivered JSON. `checkSidecar` passed. Identity: cut `film2`, clipId `f2-n6-agent-detail`, fps 30, 2560×1440, `authored-css-1280x720`, 720 frames, durationSeconds 24. Cursor and each anchor have 720 frame samples. Capture compared DOM geometry and cursor to sidecar on every frame; reverse seeks matched at f719, f540, f359 and f0.

| Anchor | Visible frames | Example authored CSS rect x,y,w,h |
|---|---|---|
| detail-window | 0–719 | 0,0,1280,720 |
| agent-cursor | 540–719 | 909,525,318,40 |
| invoice-email | 0–719 | 16,112,400,328 |
| invoice-number | 0–719 | 32,300,368,32 |
| po-number | 90–719 | 464,152,464,28 |
| po-total | 90–719 | 464,204,464,28 |
| bill-reference | 90–719 | 464,336,464,40 |
| bill-amount | 90–719 | 464,404,464,40 |
| submit-bill | 90–719 | 792,496,136,40 |
| agent-log | 0–719 | 960,56,320,664 |
| authorization-line | 270–719 | 968,216,304,66 |

The PRT-02 deviation's old agent-cursor y=517 is superseded by the committed timeline and sidecar y=525. Pointer lands at (909,525) on f540 and remains there through f719.

## Decoded frames viewed

Full-resolution frames f0, f210, f303, f540 and f719 were viewed, plus 1280×720-per-frame contact sheets for all frames listed below. No clipped essential text, disclosure tag, banned word, or essential content below output y=1200 was observed in these views.

| Frame(s) | Evidence and verdict |
|---|---|
| 0, 89 | Gmail shows Brightwater Industrial, INV-48210, PO-1031, $6,240.00; first log types then completes; pointer reaches invoice. Pass. |
| 90, 179 | PO opens at f90; PO-1031 and second log complete by f179. Pass. |
| 180, 210, 269 | Invoice and PO both $6,240.00; match glyph and third log visible; cursor at PO total at f210 ping. Pass. |
| 270, 300, 302 | Authorization row begins typing at f270; at f300 and f302 line remains incomplete, form still awaiting authorization and Submit disabled. Pass. |
| 303, 359 | Complete `Posting authorized for INV-48210` and `Recorded approval · Marcus Webb · Tier 3`; form shows Posting authorized and Submit enabled. Pass. |
| 360, 373, 449 | Reference begins typing f360, reads INV-48210 by f373, remains before amount. Pass. |
| 450, 463, 539 | Amount starts f450, reads $6,240.00 by f463; cursor reaches Submit by f539. Pass. |
| 540, 569 | Submit action lands f540, `Submitted · Not yet verified` appears, final log types and completes. f569 running indicator and cursor still cyan. Pass. |
| 570, 629, 630, 719 | Idle, neutral dot and cursor; complete log, reference, amount, authorization, submitted status and neutral Submit outline held. Pass; f719 retained for seam gate. |

**Execution-state cyan clarification:** `src/product/AgentRunBar.tsx:40–42` uses `bg-arc` (`#2FD8FF`) for the Running indicator. Integrator confirmed this is permitted while execution is active. A 30×30 output-pixel crop at x2390–2419, y40–69 was scanned in all 720 decoded frames: cyan occurred in exactly f0–569; f570–719 had no cyan there. At f303 the encoded center pixels include RGB (46,216,254), reflecting H.264 conversion. No non-executing frame showed the cyan indicator.

## Determinism and commands

- First capture: `bun run scripts/capture.ts --cut film2 --clip f2-n6-agent-detail` — exit 0; 720 frame DOM/sidecar comparisons and reverse seek checks passed.
- Second capture: `capture({ cut: 'film2', clip: 'f2-n6-agent-detail', outDir: '/tmp/f2cap-f2-n6-agent-detail/second' })` — exit 0, same reverse seeks passed.
- `cmp` of sidecars: identical. `ffmpeg -f framemd5` of both captures and `diff -u`: all 720 decoded frames identical. Independently decoded f719 PNGs compare byte-identical and share the seam SHA-256 above.
- `ffprobe` counted decoded frames and inspected all stream codec types and format duration. `ffmpeg select` extracted boundary, SFX and representative action frames. A Python pixel scan checked the running indicator over all frames.

## Open questions

None. The downstream wall seam pixel gate remains the integrator's task.
