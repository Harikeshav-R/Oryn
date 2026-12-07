# F2-CAP-03 — f2-n5-learn

## Defects

None observed. The loopback favicon 404 is accepted by the capture protocol. PRT-08 corrected the S-506 highlight handoff to f675; the anchor itself is visible from f660.

## Outputs and probe

- `demo/video/clips/film2/f2-n5-learn.mp4` SHA-256 `ad911727d8b8cef578acaa9fa1802edcc6704a19102e38031d294f4209c8d61b`
- `demo/video/clips/film2/f2-n5-learn.json` SHA-256 `dce8f278bc72a9fe2e40a57d0600edd970dc3d7638e1f30f17ad2ff123f0a2c3`
- `ffprobe`: width 2560, height 1440, r_frame_rate 30/1, nb_read_frames 840, codec h264, pixel format yuv420p, duration 28.000000 seconds; one video stream and no audio stream.
- Capture exited 0; its per-frame DOM/sidecar validation passed and reverse seeks matched f839, f419, f300 and f0.

## Sidecar

`formatSidecar(buildSidecar(timeline))` matched the output byte-for-byte. Identity: `film2`, `f2-n5-learn`, 30 fps, 2560×1440, `authored-css-1280x720`, 840 frames, 28 seconds. Cursor and each anchor have 840 samples with sequential indices 0–839. Cursor visibility: hidden f0–239, visible f240–359, hidden f360–659, visible f660–839. First-frame cursor opacity can be zero even when sidecar visibility is true, per PRT-07.

| Anchor | Visible frames | Rect (x, y, width, height; authored CSS pixels) |
|---|---|---|
| demonstration-cards | 0–149 | 48, 128, 1184, 264 |
| workflow-candidate | 150–239 | 48, 128, 1184, 400 |
| playbook-approval | 240–359 | 840, 128, 392, 264 |
| agent-scope | 360–479 | 776, 128, 456, 240 |
| simulation-results | 480–659 | 48, 128, 1184, 360 |
| agent-approval | 660–839 | 48, 128, 1184, 400 |

## Decoded frames viewed

Endpoints were viewed at full 2560×1440; all listed frames were also viewed on 1280×720 boundary sheets. No clipping, overflow, banned word, disclosure tag, or essential content below y=1200 observed in these frames. PASS for each row.

| Frames | Evidence |
|---|---|
| 0, 30, 60, 90 | Learn empty at f0; D1, D2, D3 stagger from their cue frames. Cue frames begin fades. |
| 149, 150, 180, 239 | Three named demonstration cards; merge boundary; faint candidate fade begins f180; complete `Workflow Candidate` and aligned steps by f239. |
| 240, 300, 359, 360 | Playbook and Marcus; `Approved for Guidance` fades in at f300 and is legible at f359; separate agent draft begins f360. |
| 390, 420, 450, 479 | Gmail, NetSuite, Google Sheets enter successively; all three present at f479, with `Never guess an amount`. |
| 480, 569, 570, 659 | SIM-AP-RECON shows 0, 27, 28, 28 of 28. Running ring colored at f480/f569 and dark at f570/f659. Result starts fading at f570; f659 reads `22 passed · 6 expected safe escalations · 0 failed`. No 34-case result seen. |
| 660, 720, 780, 839 | Release shows `Supplier Invoice Reconciler v1.0`, `Supervised Assist`, all three apps, stop rule and `Posting needs its own separate authorization (Tier 3 - Consequential).`; Marcus's `Approved` fades in at f720 and is legible at f780/f839. No guidance approval on release. |

PRT-08 browser-b2 additionally scanned all 840 light frames for banned visible/accessible words and computed cyan outside the allowed ring window, and checked the running ring f480–569. Its numeric audit scanned all 840 rendered frames for the 34-case result. These are prior audit results, not a new per-frame text or color scan of this capture.

## Determinism

A second independent capture to `/tmp/f2cap-f2-n5-learn/second/film2/` exited 0. `cmp` reports sidecars identical. Decoding each complete video to `ffmpeg -f hash -hash sha256 -` gave identical SHA-256 `8d6d5e41da1662f5ea90458f44d713839a443893ae29dfcfb27da7d8affa2521`; therefore no decoded-frame difference was detected.

## Commands and notes

Ran both prescribed `capture` commands; `ffprobe` stream/frame and format probes; Bun timeline/sidecar rebuild and sample-transition checks; `ffmpeg` selected-frame extraction and full decoded-stream hashes; `cmp` and `shasum -a 256`. One initial extraction used unsupported `-vsync` and was rerun successfully with `-fps_mode passthrough`. Initial sidecar check imported `buildSidecar` from the wrong module; rerun imported it from `src/film` and passed. Open questions: none.
