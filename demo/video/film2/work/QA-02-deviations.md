# F2-QA-02 (AI delivery): receipts, owner answers, notes for later steps (2026-12-07)

Raw command output lives in `demo/video/film2/work/qa02-snaps/` (gitignored, local only): `w0/` (render log, check JSON for both CLIs, timeline, audio-check, scaffold, sha256, seam snapshots), `d1/` probe and loudness, `d2/` frames, `d2b/` black/freeze, `d3/` captions and audio, `d4/` privacy, `d5/` gates, `d6/` thumbnail, `d7/` cold read. No agent listened to anything.

## Wave 0 (integrator, HEAD 169e610, tree clean except two untracked drafts)
| Check | Result |
|---|---|
| `npx hyperframes history begin --who opus --label "F2-QA-02"` | begun (`030a97b8`); ended after the commits |
| lint | 0 errors / 10 warnings (same as QA-01) |
| `check --json` 0.10.21 and `npx --yes hyperframes@0.9.85` | both `ok` true, `browserSkipped` false |
| `timeline --json` vs `work/QA-01-manifest.json` | `cmp` identical |
| `audio-check.mjs`, `build-scaffold.mjs --check` | no hard failure; 11 scenes, 232 s |
| `VO-03-ai-stem.mjs` + `AUD-02-mix.mjs` | vo-ai.wav 5a1e2c36..., mix-ai.wav 84844e92... equal to `assets/audio/mix-ai.wav` |
| Render | `npx hyperframes render --fps 30 --quality delivery -o ../renders/film2-ai-voice.mp4`, exit 0, 110 s, 21,989,841 bytes, sha256 0e134cc890bc51311fc582e9bb9e83169c100b1d73ea32ef43fb8c4f4619b213 |

## Wave 1 (eight read-only tasks: D1, D2, D2B, D3, D4, D5, D6, D7)
| Area | Receipt |
|---|---|
| D1 probe | `ffprobe -count_frames`: 1920x1080, r_frame_rate 30/1, nb_read_frames 6960, duration 232.000; one video + one AAC-LC stereo 48 kHz stream, 192,024 b/s, audio 232.000 s; yuv420p, TV range, BT.709 |
| D1 loudness | `ebur128=peak=true`: -16.0 LUFS, LRA 3.7 LU, -1.6 dBTP; sample peak -1.631641 dBFS; 0 full-scale samples; identical to the draft (decoded samples equal, residual -inf) |
| D1 vs premix | offset 0 samples, residual RMS -54.102 dBFS, SNR 33.971 dB, peak overshoot 0.0391 dB |
| D2 frames | 45 frames opened; same-index delivery vs QA-01 draft max mean abs diff 0.485/255, max 0.0061 % pixels over 24; ten boundaries x3 clean; end card shows the URL and tagline |
| D2B | blackdetect (d=0.04, pix_th=0.10): 3 intervals; freezedetect (-60 dB, 1 s): 67 intervals; every interval equals the QA-01 list (`qa01-snaps/r6/report.json`); no new or moved hit |
| D3 | 99 cues, HTML = SRT 1:1 in text and ms; strip at 23 midpoints, none in 6 gaps; cap height 28 px delivered (5.25 px at 360 px, accepted QA01-3); AAC peak 0.8287, 0 clipped, longest near-silence 0.050 s, guide correlation 0.000048 |
| D4 | N10 masks, crop, `16x` window, no banned word (SRT, storyboard, 39 frames), Bob line and C-19/C-28, secret scan clean |
| D5 | gates as wave 0 plus root has one `f2-mix-ai`, zero root video, one `n-captions-ai`, no owner mount; `git status` allowed paths only; preview 200 |
| D7 | cold read: no defect, no contradiction |

## Dispositions
1. **120 s seam (not a defect).** The contract expected 119.967 = 120.0 and 120.967 = 121.0 pixel-identical on the delivery. D2 measured 53,110 and 411,082 differing pixels on the H.264 frames. Lossless check (`npx hyperframes snapshot --at 119.966667,120,120.966667,121`, `work/qa02-snaps/w0/seam-lossless.json`): 119.967 vs 120.0 = 0 differing pixels (A7 holds at the source); 120.967 vs 121.0 = 59,415 differing pixels because the wall animates between those frames (counter 3 to 4), so adjacent-frame identity is not a valid test for 121.0. The delivery pair at 3599/3600 differs by edge noise only (max 76/255 on 373 text-edge pixels). QA-01's "0 differing pixels" wording for 121.0 should be read as "detail layer removed with no visible step"; frames 120.967 and 121.0 were viewed in D2 with no flash.
2. **S-1003 first frames (information).** Frames 6240-6242 (208.000-208.067) show the earlier Processing line of the review recording (path partly masked) before the Summary line lands at 208.1; no banned word and no "28, not 34" remark. Fixed crop is unchanged (A3).
3. D6 version 1 thumbnail replaced after the owner's change request (see below).

## Owner answers (form, 2026-12-07)
| # | Question | Answer | Status |
|---|---|---|---|
| 1 | Full playback of `film2-ai-voice.mp4` | Approve as is | Recorded as the owner's verdict; the model did not hear the file |
| 2 | Thumbnail | Change: "generate a thumbnail that could be used for a launch product as well (something like a landing page)" | Version 2 built, then approved by the owner ("Thumbnail is fine", 2026-12-07); F2-SUB-01 ticked |
| 3 | Exact file to upload | The AI delivery `film2-ai-voice.mp4` | Recorded as the F2-QA-03 selection (`F2-QA-03-deviations.md`) |

## Notes for later steps
- **F2-SUB-01:** done; the owner approved `submission/thumbnail.png` (v2). Rebuild: edit `thumbnail-src/index.html`, run `chrome-headless-shell --screenshot`, see `submission/thumbnail-review.md`.
- **F2-QA-03:** done on the owner's form answer (`F2-QA-03-deviations.md`); the file `demo/video/renders/film2-ai-voice.mp4` is untracked and its selection is void if it is re-rendered (re-run D1-D4 and ask again).
- **F2-SUB-04:** upload unlisted and replace the portal link by 12:00 ET Thu 2026-12-10; logged-out playback with sound is the owner's or a later observed check, never claimed here. Slides and project page still need the video URL.
- Open accepted risks unchanged: runtime 3:52 over the official 3-minute rule, phone caption cap height about 5.3 px, 19 short cues, empty bone frame at 50.000 (QA01-4).
