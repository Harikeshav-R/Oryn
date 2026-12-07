# F2-AUD-01 owner answers, open items and notes for later steps (2026-12-07)

## Owner answers (form, 2026-12-07)
| # | Item | Owner answer | Action |
|---|---|---|---|
| 1 | Score verdict | **Approve** (comment: "Everything looks good, make the music little quieter") | Score gate closed. Music bed gain -8 -> -11 dB, rebuilt twice byte-identical (music -28.4 LUFS, peak -11.8 dBFS). The owner has not heard the -3 dB version; the model has not listened to anything. |
| 2 | Music level under speech | Quieter | Applied as -3 dB (above) |
| 3 | Cues dropped or added | None named | The two dropped typing cues stay dropped; the moved cues stay (see notes) |
| 4 | am_adam and the nine A6 lines | The answer field carried a **new request** instead (below); no listening verdict was given | The voice listening check stays OPEN and is the owner's |
| 5 | Recording logistics (F2-VO-02, Dec 9 afternoon) | Quiet room, microphone, headphones ready; knows the guide and teleprompter | Recorded |

## RESOLVED by A8 (2026-12-07): new picture and narration request
Owner, verbatim in substance (F2-AUD-01 form): add a section saying that Oryn works for literally any workflow in any business that can be observed on the screen, and that the invoice reconciler was just an example; the owner does not want people to think this is for one use case. A new screen is allowed, and the owner authorizes modifying the locked video if needed. It must be obvious and apparent that this is possible. The owner then said "go with your recommendations".
- F2-AUD-01 itself did not touch the picture. The request was applied afterwards as amendment A8 (`script/amendments.md`; claim C-28; notes and deviations in `work/A8-notes.md`): the generality screen sits in N11 between the value view and the end card; the film is now 232 s; the score, guide, teleprompter and ledgers were rebuilt for 232 s (`audio/*`, `work/AUD-01-cues.json`). The numbers in this file's other sections (224 s, 55 entries, 78 cues, 227 s guide) are the pre-A8 record.
- The owner has not seen or heard the new section, and the two new scratch lines (S-1102, S-1103) are unrated.

## Remaining issues
- The owner's listening to the am_adam voice and nine A6 lines is open (they are scratch timing only).
- Music is a single static loop: no musical change at 96.0, only level/brightness. Last bar is C, faded 222-224.
- Several cues sit earlier than the storyboard time (S-401 49.5, S-604 105, S-612 131.5, S-613 136, S-703 152, S-704 156, S-903 183, S-901 176) because the picture shows the action earlier; the S-1003 ping at 210.0 and the S-902 error accent are storyboard-named and have no new picture event.
- Per-file SFX author and source page are not recorded (directory-level Pixabay licence only); music Content ID / distributor registration not checked.
- Spoken-length fit (pace information, not a defect): at 2.6 words/s 13 entries have < 0.3 s slack (S-101, S-102, S-103, S-204, S-404, S-503, S-601, S-610, S-614, S-704, S-801, S-902, S-1101).
- HyperFrames studio sends posthog telemetry and logs a sandbox SecurityError at /api/runtime.js:43 in the preview; both are tool behaviour.

## Notes for later steps
- **F2-VO-02:** record against `audio/guide.wav` (3 s pre-roll; file time = film time + 3 s) and `audio/teleprompter.html`; the guide is rehearsal-only. Do the picture/narration amendment above first; pickups rather than speeding or stretching speech.
- **F2-VO-03:** captions are timed to the real speech; narration text changes go through amendments.md.
- **F2-AUD-02:** tracks 4 and 5 are mounted; derive ducking from the final speech stem (the music is only gain/filter-shaped by state here); mix to -16 LUFS integrated, -1.5 dBTP; SFX stem has stacked cues up to -9.4 dBFS; click/click-soft and whoosh/whoosh-short share bytes.
- **F2-QA-01:** `audio/cue-ledger.json` has requested/picture/placed times and reasons per cue; typing `placed` = burst onset. Re-list, never re-find, E1-E9.
