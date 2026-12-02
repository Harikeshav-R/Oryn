# QA-03 notes (2026-12-02, hackathon only; launch not touched)

No change to index.html, compositions/, assets/ or any level (`history --since mine --who opus`: "No changes recorded", start and end).
Renders (untracked, `../renders/`): `hackathon-final-draft.mp4` 48.68 MB, `hackathon-delivery.mp4` 75.94 MB, `hackathon-check-60.png`.

## Commands run
1. `history begin --who opus --label "QA-03"`; `lint --json`; `check --json`; at the end lint + check once more (`QA-03-*-final.json`).
2. `render --fps 30 --quality draft -o ../renders/hackathon-final-draft.mp4`; ffprobe count; 7 decoded draft frames (0, 10.0, 60, 110.5, 130.5, 170.5, 181.9) read; then `render --fps 30 --quality delivery -o ../renders/hackathon-delivery.mp4`; ffprobe count; `ffmpeg -ss 60 ... hackathon-check-60.png`; `ebur128=peak=true`; `ffprobe -show_streams`; `hyperframes audio ... --json` -> `QA-03-audio.json`; ffmpeg psnr/ssim vs `hackathon-review-draft.mp4`; blackdetect + freezedetect.

## Measured (delivery file)
- lint 0 errors / 32 warnings; check ok, 0 errors in runtime/layout/motion/contrast/craft/audio, 21 craft warnings (same as QA-01).
- video h264 High yuv420p 1920x1080, r_frame_rate 30/1, duration 182.000000, nb_read_frames 5460 (draft identical). One video + one audio stream (`QA-03-streams.txt`).
- audio AAC LC 48 kHz stereo, 182.000 s, 192 kbps; container 3.34 Mb/s.
- ebur128: I -16.0 LUFS, LRA 3.7 LU, true peak -1.5 dBFS. `hyperframes audio`: lufsIntegrated -16, short-term max -14, sample peak -1.5, true peak -1.5, clipping 0, silence only 181.595-182.0 (music fade-out), warnings none.
- Video vs review draft (delivery has higher quality, so noise expected): PSNR avg 43.92 dB (Y 42.23, min frame 35.57 at 76.37 s); SSIM avg 0.9942 (min 0.9706 at 6.03 s); both at 480x270 area-scaled: PSNR avg 53.28, min 44.16 at 131.07 s. No frame differs structurally; dips fall on detailed or moving frames only.
- blackdetect (d 0.04, pix_th 0.10): 0 hits. freezedetect (n -60 dB, d 1 s): 23 hits, all explained (below).

## Decoded-frame verdicts (read at 1500 px)
- 0 s: presenter, no type, no caption. 10.0 s: bone ground, spinner, caption "I built Oryn" (H-007 morph, accepted). 62.0 s: LOCAL card entering, caption "Private evidence, exclusions, and masking stay local." 159.0 s: "Knowledge stays attached to evidence" card entering. Mean luma at 9.97/10.0/62.0/159.0 = 215/215/215/214: none black or empty.
- Draft 60, 110.5, 130.5, 170.5: lifecycle diagram; Evaluation results 21/6/1 and 27/28; Job summary 8/2/0/1 Partially Complete; presenter "I'm building Oryn so operational knowledge". Delivery 60 s (check-60) same as draft.
- 181.9 s and the last decoded frame (sseof -0.04): wordmark, `https://github.com/Harikeshav-R/Oryn`, credit, no caret.

## freezedetect hits (all explained)
Holds of 1.0-2.5 s: 11.6-13.0, 13.3-14.4, 20.5-21.5, 22.5-24.0, 28.5-29.6, 34.1-35.7, 36.5-42.0, 44.7-45.9, 46.5-48.0, 65.3-66.6, 78.6-80.0, 103.1-104.4, 115-116, 120.3-121.7, 134.4-136.3, 143-144, 147-148, 156.5-158, 168.3-170 and 176.8-end. Midpoint frames (sheet viewed before this note) show a held title card, stat card, product screen or diagram with only the caption or a small element changing; 176.8-179.2 is the URL typing (a few pixels, below -60 dB), 179.23-182 is the held end card. No frozen player or duplicated-frame stall.

## Not verified
Nobody listened to this file. Not re-reviewed frame by frame: privacy and content rely on QA-01's sweep of the identical picture (PSNR) plus accepted items in REVIEW.md section 4 and QA-01-deviations D8. Upload, thumbnail and logged-out playback are QA-04.
