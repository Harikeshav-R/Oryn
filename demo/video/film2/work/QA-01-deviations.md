# F2-QA-01 (AI version): owner answers, remaining issues, notes for later steps (2026-12-07)

## Owner answers (QA-01 form, 2026-12-07)
| # | Question | Answer | Status |
|---|---|---|---|
| 1 | AI voice `am_adam` 1.15x, headphones and phone speaker | Approve as is | Recorded as the owner's verdict. No retake list was given; the 13 "Oryn" clips and the other machine mismatches in REVIEW QA01-1 stay as evidence. |
| 2 | A8 screen (219.5-226 s) and 3:52 runtime | Keep both | Recorded. The 52 s excess over the official 3-minute rule stays an owner-accepted risk. |
| 3 | Caption size on a phone | Keep 40.5 px | Recorded. Finding QA01-3 (5.30 px cap height at 360 px) is not weakened; accepted risk. |
| 4 | SFX dips, S-613 11.33 dB and S-601 11.77 dB voice-to-bed | Accept | Recorded. |
| 5 | 66.8 MB `assets/audio/mix-ai.wav` | Keep in git | Recorded: tracked WAVs total about 267 MB (mix 66.8, music and sfx 44.5 each in two copies, guide 22.6). |
| 6 | Owner narration | Ship the AI version only | Recorded: F2-VO-02 stays deferred; the owner version is not built, not reviewed. |

The model did not listen to anything; every verdict above is the owner's answer on the form. Owner gate: closed for the AI version on these answers. Open for anything the form did not ask: the 19 short cues (QA01-2) were listed in the form intro and the captions were kept; the owner full-length playback of the delivery file is F2-QA-02/QA-03.

## Remaining issues (none is a P0)
- QA01-1 P1: the TTS "Oryn" is machine-heard as "or in" / "or" in 13 of 57 clips under each whisper model; other machine differences S-704, S-901, S-905, S-801 (REVIEW). Owner approved the voice; if a retake is wanted later, respell in the TTS input only and rerun stem, ASR, captions, mix, audio-check.
- QA01-2 P1: 19 cues under 0.30 s/word (min 0.19), all abutting the next cue.
- QA01-3 P1: phone legibility, accepted by the owner at 40.5 px. Option on record: 56 px delivered, about 7.33 px cap height, three cues need two lines.
- QA01-4 P2: one empty bone frame at 50.000 (N4 first frame, `work/build-nv04.mjs`); needs an amendment to change.
- QA01-5 P2: ten cue tails 0.36-0.73 s past the last word (`work/VO-03-ai-captions.py`).
- QA01-6, QA01-7 P2: see REVIEW.
- Not re-proved: A7 identity "to before" (no pre-A7 render); picture-to-sound causality of all 79 cues; every raster number.
- Draft renders `film2-draft-ai-mix.mp4` and `film2-draft-qa01.mp4` are untracked review drafts; neither is a delivery.

## Notes for later steps
- **F2-QA-02:** AI-only. Render the delivery to `demo/video/renders/film2-ai-voice.mp4` (default AI root, `npx hyperframes render . -o ../renders/film2-ai-voice.mp4`), `ffprobe -count_frames` = 6,960 frames, 1920x1080, 30/1, 232.000 s, AAC present; `ebur128=peak=true` on the file (draft numbers: -16.0 LUFS, -1.6 dBTP); decode first, 120 s seam, verification, Bob and last frames (end card URL); blackdetect and freezedetect (draft dispositions in `qa01-snaps/r6/report.json`); the owner plays the full file with sound. Do not render the owner delivery.
- **F2-SUB-01:** thumbnail from a settled delivery frame after QA-02; keep it truthful (no traction, no production claim).
- **F2-SUB-02, F2-SUB-03 (done in this session, unreviewed by the owner):** deck `submission/slides/` + `submission/oryn-film2-slides.pdf` (9 slides, `REVIEW-SUB-02.md`), page copy `submission/project-page.md`. Pending inputs: the uploaded video URL, the exported slide path as the portal sees it, the portal's field limits. Final S13 acceptance after QA-02.
- **F2-QA-03:** the owner picks the exact file by 09:00 ET Thu 2026-12-10; the form answer "ship the AI version only" makes that the AI delivery, still to be confirmed against the inspected file.
- **F2-SUB-04:** upload unlisted and replace the link by 12:00 ET Thu 2026-12-10; the owner presses any final submit; the model never claims logged-out playback or audio it did not observe.
- **Owner-voice path (if ever resumed):** `VO-02-notes.md`, `VO-02-recording-guide.md`; build `index-owner.html` per `captions-switch.md`; the review of that version is a separate QA-01 pass.
