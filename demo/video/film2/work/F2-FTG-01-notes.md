# F2-FTG-01 footage in-point log

All times are half-open; source and output play at 30 fps, normal playback rate. Original exports are owner-authorized in `docs/video/film2/brief.md` S01; originals were not changed. Output is silent H.264; no new audio. The speed regimes below describe edits already present in the source, not a new speed change.

| Entry / output under `assets/footage/` | Source frame interval | Output frames / duration | Source speed regime in output-local time |
|---|---|---|---|
| S-1001 `s-1001-bob-code.mp4` | `bob-code.mov` [0,150), 0–5 s | 150 / 5.0 s | 0–3.5 s real time; 3.5–5.0 s source 16× time-lapse. |
| S-1002 `s-1002-bob-code.mp4` | `bob-code.mov` [438,585), 14.6–19.5 s | 150 / 5.0 s | 0–approximately 1.4 s real-time closing segment, then source held frame through 4.9 s; output frames 147–149 extend its last frame by 0.1 s. The source notes give rounded original-edit boundaries. |
| S-1003 `s-1003-bob-review.mp4` | `bob-review.mov` [360,480), 12–16 s | 120 / 4.0 s | 0–approximately 1.6 s real-time end; approximately 1.6–4.0 s source held frame. No 10× span is included. The source notes give rounded original-edit boundaries. |

S-1003 is cropped in source pixels to `x=270,y=860,width=1480,height=120`: the incorrect observation remains outside the frame. The opening frame briefly shows preceding authorization text, not the final summary; the summary and Done lines appear by local 0.1 s. The fixed crop is required throughout: never animate from the uncropped source. Stage labels `Built with IBM Bob`, `16×`, `Middle section sped up`, `Build check`, `PR 2 review`, `No findings` remain outside recording. Show `16×` only during S-1001 local 3.5–5.0; no `10×` label in these selections.

## Redactions and inspection

Black opaque masks remove forbidden words, with no added text. On the 1784×1114 code source, S-1001 frames 106–149 have tracked small boxes inside union x=571–805, y=151–950, plus x=680–785, y=850–880 on frames 137–139. S-1002 frames 0–149 have individual small boxes within x=531–972, y=117–304. On the cropped S-1003, frame 0 has one box x=557–642, y=65–88. Bounds are union extents, not solid rectangles; boxes move separately with each detected word. Frames are zero-based, inclusive. These are new redactions approved by the parent to enforce the owner’s prohibition, not source redactions.

Extracted all 420 frames to temporary PNGs and ran Apple Vision OCR on every frame after masking: no recognized `prototype`, `mock`, or `fixture`. OCR is not a proof against recognition errors. Visually inspected original code start, 4.9, 14.6, 16, 19.466 s and review 12, 13, 14, 15 s; inspected cropped review output frames 0, 60, 119 and masked code frame 137. No account line, ssh target, IP address or resume ID was seen in those inspections; prior source audit was 6 fps (`bob-review-notes.md:17–23`). The prior account-box applies to `bob-enter.mov`, not these selections; excluded source openings and tails remain excluded. Source-note limitations still apply, including the visible macOS short username in some source paths.

For S-1003, the crop's entire y-range was inspected across every extracted third frame using OCR and representative PNGs; the incorrect remark appears higher in the uncropped source and outside this crop. Do not reveal the uncropped source during a transition.

## SHA-256 and probes

- Source `bob-code.mov`: `8787e1051f75bbe758824337705262ad57494b10e5a0a5ec5d48597bed116e18`.
- Source `bob-review.mov`: `253fd2cf35cc1f67e725139dba694241872a929b9e6c8284fd390ec0b12fc8bb`.
- S-1001: `67d64cd9253a5bff8563ebdb28a6abc15ca456b84a787f0d8adaab3a8965eec8`; ffprobe 1784×1114, 30/1 fps, 150 frames, 5.000000 s, video only.
- S-1002: `4ca95d2d7940d66b4fe9a62694d9b5f9e1c4b4090942d84d65a5d8e6be945c24`; ffprobe 1784×1114, 30/1 fps, 150 frames, 5.000000 s, video only.
- S-1003: `e2fb6161b129223c6cda64c930cc10589ae5602a3879f4083dd3a2310526cf9b`; ffprobe 1480×120, 30/1 fps, 120 frames, 4.000000 s, video only.
