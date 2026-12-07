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

## Decisions on the remaining open questions ("go with your recommendations", 2026-12-07)
| # | Open item | Decision |
|---|---|---|
| 1 | QA01-4 empty bone frame at 50.000 | Leave as is: one frame, no black, picture is locked; an amendment would stale the render, captions timing check and the QA gates for no visible gain. |
| 2 | QA01-5 ten long cue tails, QA01-2 19 short cues | Leave as is: the owner kept the captions; trimming tails would change cue timing against the approved speech. |
| 3 | QA01-6, QA01-7 | Accepted (E3; N10 path and strip kept at F2-NV-polish). |
| 4 | R2 "Customer onboarding" as a banned word | Not a defect. The owner's banned words are "prototype", "mock", "fixture"; the generality screen labels are authorized by C-28 and A8. Future audits must not re-file it. |
| 5 | Second F2-QA-01 checklist line (fix P0 and document decisions) | Ticked for the AI version (no P0; decisions recorded). The owner version is not reviewed and not planned unless VO-02 resumes. |
| 6 | SUB-02/03 drafts made in this session | Kept; committed as drafts (`a1873c2`) pending the S13 gate after QA-02. Known limits from `slides/REVIEW-SUB-02.md`: slide 2 uses a workspace still instead of three connected windows, slide 5 a source-ID line instead of three cards, screenshot details are small, presenter navigation not tested; slide 9 follows A8/C-28 where Appendix A predates it; the project-page field limits other than the 100-character description are unrecorded. |
| 7 | Thumbnail F2-SUB-01 | Moves into the QA-02 wave as a parallel task (D6); kept only if the delivery passes D1 and D2. |

## Deviations from the QA-01 prompt (for future agents)
- No Wave 2 fix batch and no second review batch: no P0 and no cheap P1 existed, and the picture, captions and mix are unchanged (`QA-01-manifest.json` equals `AI-VERSION-manifest.json`).
- The 120 s A7 identity ("pixel-identical to before") could not be re-proved: no pre-A7 render exists. Instead the 119.9667/120.0 and 120.9667/121.0 frame pairs of the draft were shown identical and 120.5 was viewed.
- The owner form asked about "S-IDs retakes" in free text only; the owner gave none, so no clip is marked for regeneration.
- Scratch dirs and sheets lived in /tmp and `work/qa01-snaps/` (gitignored); /tmp was deleted, so a later agent re-derives numbers from the draft or the committed notes (`REVIEW.md`).
- R1's A7 diff compared different times (not pre/post-A7); ignore its "FAIL"-style numbers for 119.967-121.0.
- `index.html` mounts one premix lane (AI-VERSION deviation 1); QA-02 must probe the delivery for exactly one audio stream and no doubled captions.
