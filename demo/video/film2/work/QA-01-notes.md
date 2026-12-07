# F2-QA-01 notes (AI-voice version only, 2026-12-07)

Measurements and visual review only. No agent listened. The owner version was not reviewed, mounted or built. Full findings: `demo/video/film2/REVIEW.md`.

**Reviewed file:** `demo/video/renders/film2-draft-qa01.mp4` (untracked, rendered from HEAD 840ec91 in 1m50s): 1920x1080, 30/1, 6,960 decoded frames, 232.000 s, AAC 48 kHz stereo; -16.0 LUFS, LRA 3.7 LU, -1.6 dBTP, sample peak -1.632 dBFS, no full-scale sample.
**Gates:** lint 0 errors / 10 warnings (same as the hand-off); `check --json` ok under 0.10.21 and pinned 0.9.85; `timeline --json` byte-identical to `AI-VERSION-manifest.json` (saved as `QA-01-manifest.json`); audio-check, build-scaffold --check pass; stem and mix rebuilt twice, byte-identical to the mounted `assets/audio/mix-ai.wav` (sha256 84844e92...); preview HTTP 200.
**Process:** wave 0 inline; one wave of six review tasks (R1 sheets and seams, R2 truth, R3 captions, R4 audio, R5 footage and privacy, R6 gates) plus S1 slides and S2 project page in parallel; no code changed, so no second review batch.
**Findings:** P0 0 (the audit's "Customer onboarding" P0 is a C-28-authorized generic label, not a defect); P1 3 (QA01-1 ASR re-hears more "Oryn" lines than the flagged 14, QA01-2 19 cues under 0.30 s/word, QA01-3 phone cap height 5.30 px); P2 4 (empty bone frame at 50.000, ten long cue tails, content near y880 at four cue midpoints, S-1001 path and N10 strip).
**Seams:** ten cuts at -1/0/+1/+15 frames, 22 beats, 360 px sheet, frame 0 and 6959 (URL `https://github.com/Harikeshav-R/Oryn`); 120 s: 119.9667 = 120.0 and 120.9667 = 121.0 pixel-identical, 120.5 viewed; a pre-A7 render does not exist, so "identical to before" is not re-proved.
**Audio (measured):** AAC vs premix residual -54.1 dBFS, offset 0; no hole over 0.5 s; no guide leakage; limiter over 1 dB at 125.06, 176.04, 208.05 s; voice-to-bed under 12 dB: S-613 11.33, S-601 11.77; none under 10.
**Owner answers (form 2026-12-07):** approve AI voice; keep A8 screen and 3:52; keep 40.5 px captions; accept SFX balance; keep 66.8 MB premix in git; ship the AI version only. The model did not hear the file; these are the owner's answers.
**Checklist for the owner:** `QA-01-owner-listening-checklist.md` (kept as reference; the owner already approved).
**Submission assets made in parallel (not film):** `demo/video/film2/submission/slides/` (editable deck, 9 slides, speaker notes, `REVIEW-SUB-02.md`) and `submission/oryn-film2-slides.pdf`; `submission/project-page.md` (pending: video URL, portal field limits).
**Not checked:** listening, a real phone, every raster number and frame, all 79 cues' picture-to-sound causality, the owner version.
**Next:** F2-QA-02 (AI-only delivery `demo/video/renders/film2-ai-voice.mp4`), F2-SUB-01 thumbnail after QA-02, F2-QA-03 owner confirms the exact file, F2-SUB-04 upload by 12:00 ET Thu 2026-12-10.
