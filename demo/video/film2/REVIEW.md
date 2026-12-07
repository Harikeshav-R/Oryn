# Film 2 review: F2-QA-01, AI-voice version (2026-12-07)

Scope: the AI-voice version only (Kokoro `am_adam` 1.15x, 99 AI captions, premix `f2-mix-ai`). The owner narration is not recorded: the owner version was NOT reviewed, mounted or built, and is not called reviewed anywhere. No agent listened. Everything below is a measurement or a visual finding; the only listening verdict is the owner's (section 5).

Reviewed file: `demo/video/renders/film2-draft-qa01.mp4` (untracked; rendered from the committed root at HEAD 840ec91): H.264 1920x1080, 30/1 fps, 6,960 decoded frames, 232.000 s, AAC stereo 48 kHz. Measured on the file: -16.0 LUFS integrated, LRA 3.7 LU, -1.6 dBTP true peak, -1.632 dBFS sample peak, -14.7 LUFS max short-term, zero full-scale samples.

## 1. Result

| Severity | Open | Notes |
|---|---:|---|
| P0 | 0 | One audit item filed as P0 was a false positive (see "Dispositions"). |
| P1 | 3 | All three closed by the owner's decisions of 2026-12-07 (section 5); risks stay recorded. |
| P2 | 4 | Not fixed: polish or amendment-only. |

## 2. Findings

Evidence paths are under `demo/video/film2/work/qa01-snaps/` (gitignored, local only).

| ID | Sev | Time | Finding | Evidence | Disposition |
|---|---|---|---|---|---|
| QA01-1 | P1 | 0:09-3:46 | Independent per-clip whisper `small.en` and `medium.en` re-hear the TTS "Oryn" as "or in" / "or" / nothing in 13 of 57 clips under each model (S-103, 301, 402, 404, 502, 504, 505, 702, 801, 903, 905, 1103, 1104), more than the 14 words flagged earlier. Other machine differences: small.en S-704 "and" as "in", S-901 "a NetSuite" as "annettes suite", "a field" as "afield", S-905 "tests it" as "tested"; medium.en S-801 "Sofia" as "Sophia", S-905 "tests" as "test"; the earlier S-705 "A hundred ninety-six" as 196. A machine mismatch is evidence only; nobody here can say whether the voice says "Oryn" correctly. | `r3/asr-comparison.json` | Owner listened and approved the voice (form 2026-12-07). Fix path if a retake is ever wanted: respell in the TTS input only, rerun `VO-03-ai-stem`, ASR, captions, mix. |
| QA01-2 | P1 | 4.533-221.933 | 19 cues are under 0.30 s per word (min 0.19). Every one abuts the next cue, so none can be extended without a timing change. | `r3/short.json` | Owner kept the captions as built. Only a slower voice or an amendment changes it. |
| QA01-3 | P1 | whole film | Phone legibility: caption cap height is 5.30 px at 360 px width (hard to read); 40.5 px delivered meets the 40 px token. Option put to the owner: 56 px delivered gives about 7.33 px, three cues would need two lines. | `r3/phone-full.png`, `r3/contact.png` | Owner decision: keep 40.5 px. The finding is not weakened: it stays open as accepted risk. |
| QA01-4 | P2 | 50.000 | The first frame of N4 is an empty bone ground; the Laptop card fades in from 50.033 (one frame). | `r1/seam-50.jpg` | Not fixed: picture change needs an amendment; one frame, no black. |
| QA01-5 | P2 | 5.867-224.033 | Ten cues end 0.36-0.73 s after their last spoken word (limit 0.35 s). | `r3/measurements.json` | Not fixed: the captions are owner-kept; trim in `work/VO-03-ai-captions.py` if captions are ever rebuilt. |
| QA01-6 | P2 | 12, 55-60, 67-68, 84 | Content sits near or below delivered y 880 at these cue midpoints; the opaque strip hides what is beneath. Four sample frames were viewed: no collision seen (N4 cards, N5 simulator end above the strip). | `int/cap4.png`, `r1/` | Accepted: N6 overlap is E3. |
| QA01-7 | P2 | 198-203 | `/Users/hari/Developer/Oryn-demo` visible in S-1001 frames (accepted earlier, F2-NV-polish); recording review strip text is 7-9 px high at delivery size (N10 strip, kept at F2-NV-polish). | `r5/report.json` | Accepted earlier by the owner. |

Dispositions of items audited and cleared:
- R2 filed "Customer onboarding" (219.5-226 s) as P0 under a banned-word list that included "customer". Not a defect: it is one of the seven generic workflow labels claim C-28 and amendment A8 authorize, and the owner's banned words are "prototype", "mock", "fixture" (plus "live", "real data", "in production"). No visible or audible hit for those was found; C-28 says the labels "are generic labels, not customers, integrations or measured results".
- Cyan outside the N6 ranges at 5.5-7.0 s sits in the running-agent hook clips (S-102 flashes): executing agents, so allowed.

## 3. Checks (measured)

| Area | Result |
|---|---|
| Gates | lint 0 errors / 10 warnings (9 baseline + `timeline_track_too_dense` for 99 cues); `check --json` ok under PATH 0.10.21 and pinned 0.9.85 (`browserSkipped` false, 6 `text_below_floor`, contrast 50/50, no layout or audio warnings); `timeline --json` byte-identical to `work/AI-VERSION-manifest.json` (saved as `work/QA-01-manifest.json`); `audio-check.mjs` no hard failure (min slack S-704 0.379 s); `build-scaffold.mjs --check` 11 scenes, 232 s; stem and mix rebuilt twice byte-identical (vo-ai.wav sha256 5a1e2c36..., mix 84844e92... equal to the mounted `assets/audio/mix-ai.wav`); preview HTTP 200 (root and `hf-doc`). |
| Root | one `f2-mix-ai` lane, one caption host `n-captions-ai`, no owner mount, no `index-owner.html`, `data-duration` 232. |
| Seams | Review sheets (22 beats, 10 cuts, 360 px phone) opened; all ten boundaries viewed at -1, 0, +1, +15 frames full and 360 px; eight overlap midpoints viewed; frame 0 ("Priya" on black) and frame 6959 (Oryn mark, tagline, URL `https://github.com/Harikeshav-R/Oryn`). |
| 120 s fade (A7) | decoded frames 119.9667 vs 120.0 and 120.9667 vs 121.0: 0 differing pixels; 120.5 is a wall fading in over an opaque detail (viewed, `int/mid120.png`). A pre-A7 render was not available, so identity "to before" is not re-proved. |
| Black / freeze | blackdetect: 0-0.433, 4.5-5.5, 9-9.6 s (opening titles on black, intended). freezedetect: 67 intervals, all held titles, UI, footage or the end card (listed in `r6/report.json`). |
| Truth | storyboard, 57 voice lines and 99 cues match; numbers 196/15/2/1 = 214, 420 x 9 min = 63 h, 38 min, 6 h, fee $38.50 / AP-RULE-017, authorization line, next-queue INV-49301-49303, Bob wording and C-19, A8 and C-28, end card tagline: no conflict found. Samples of raster text and cyan are sampled, not exhaustive. E1-E9 re-listed as accepted. |
| Captions | 99 cue texts equal script and SRT 1:1 (frame-aligned, no overlap, ends <= 232 s, valid SRT); no strip in six silent gaps. |
| Audio (measured) | AAC vs `mix-ai.wav`: offset 0 samples, residual -54.1 dBFS, SNR 33.97 dB, peak overshoot 0.039 dB; no silence run over 0.5 s; no guide leakage (correlation 0.000115); 124 cut and voice boundaries show no click; limiter events over 1 dB at 125.06 (1.07 dB), 176.04 (1.47), 208.05 (1.32); voice-to-bed under 12 dB only S-613 11.33 and S-601 11.77, none under 10. 62 cues with an explicit `pictureTime` land within one frame; picture-to-sound causality of all 79 placed cues was not checked independently. |
| N10 and privacy | 40 draft frames at 0.5 s plus +/-3 frames at 203 and 208, 84 source frames at 5-frame steps: masks complete, `16x` only at 201.5-203.0, S-1003 fixed 1480x120 crop, no "28, not 34". Text secrets scan clean (font-license and vendor emails only). |

## 4. Not checked
Listening of any kind; a real phone; perceptual masking, clicks or pronunciation; every frame of N10 and the 198/212 boundaries; every raster number; picture-to-sound causality of all cues; a pre-A7 render comparison; the owner version.

## 5. Owner verdicts (form, 2026-12-07)

| Question | Answer |
|---|---|
| AI voice, headphones and phone speaker | Approve as is |
| A8 screen and the 3:52 runtime | Keep both |
| Caption size on a phone | Keep 40.5 px |
| SFX dips and S-613 / S-601 balance | Accept |
| Repo size (66.8 MB `assets/audio/mix-ai.wav`) | Keep in git |
| Owner narration | Ship the AI version only |

These are the owner's answers on the form; the model did not hear the file.

## 6. Weakest point and what stays open
The weakest point is phone caption size (QA01-3): kept by the owner, so a phone viewer may not read the strip. Still open for later steps: delivery render and full-length owner playback (F2-QA-02), thumbnail (F2-SUB-01), choice and exact file (F2-QA-03), upload and link replacement by 12:00 ET Thu Dec 10 (F2-SUB-04). Runtime 3:52 is over the official 3-minute rule (owner-accepted risk).

## 7. F2-QA-02 delivery, AI voice (2026-12-07)

File: `demo/video/renders/film2-ai-voice.mp4` (untracked; 21,989,841 bytes; sha256 0e134cc890bc51311fc582e9bb9e83169c100b1d73ea32ef43fb8c4f4619b213), rendered from the committed root at HEAD 169e610 (`npx hyperframes render --fps 30 --quality delivery`). No agent listened; the owner owns the listening verdict. Receipts: `work/QA-02-notes.md`, `work/QA-02-deviations.md`; raw output under `work/qa02-snaps/` (gitignored).

| Check | Measured on the delivery | Result |
|---|---|---|
| Video | H.264 yuv420p BT.709, 1920x1080, 30/1, 6,960 decoded frames, 232.000 s | pass |
| Audio | one AAC-LC stereo 48 kHz stream, 232.000 s, -16.0 LUFS, LRA 3.7 LU, -1.6 dBTP, 0 full-scale samples; decoded samples identical to the QA-01 draft; premix offset 0, residual -54.1 dBFS | pass |
| Known frames | 45 frames opened (first, 120 s seam, verification, Bob, last with the repository URL and tagline, ten boundaries at -1/0/+1); max mean diff to the QA-01 draft 0.485/255 | pass |
| 120 s seam | lossless snapshots 119.967 = 120.0 (0 differing pixels); delivery frames differ by codec noise; 120.967 vs 121.0 differs because the wall animates | pass (see deviations) |
| Black / freeze | 3 black and 67 freeze intervals, all equal to QA-01 and intended | pass |
| Captions / audio | 99 cues = SRT, strip at 23 midpoints, absent in 6 gaps, 0 clipped samples, no hole over 0.5 s, no guide leakage | pass |
| Privacy / truth | N10 masks, crop and `16x` window, no banned word, no secret | pass |
| Gates | lint 0 errors / 10 warnings; check ok on both CLIs; timeline equals the QA-01 manifest; audio-check, scaffold, one audio lane, one caption host | pass |

No new defect (P0 0, P1 0, P2 0); QA01-1..7 are unchanged. Owner answers on the delivery forms (2026-12-07): playback "Approve as is" (the owner's verdict; the model did not hear the file); upload file the AI delivery (recorded as the F2-QA-03 selection); thumbnail version 1 replaced by a launch-style version 2, approved ("Thumbnail is fine"). Not checked: listening of any kind, a real phone, logged-out playback (F2-SUB-04). Remaining: F2-SUB-04 only.
