# AI-voice version: decisions, deviations and notes for later steps (2026-12-07)

## Owner direction and decisions taken ("go with your recommendations")
| # | Item | Decision |
|---|---|---|
| 1 | Order of work | Owner (2026-12-07): skip the owner recording for now; finish the AI voice captions and mix. F2-VO-02 stays a human gate (prep kit done, gate open), S09 is `blocked`. |
| 2 | Owner-take silence trimming | Deferred with the owner version. Recommendation kept: when owner takes arrive, trim ONLY leading/trailing silence on working copies (keep 0.12 s lead / 0.10 s tail), originals untouched with a sha256 manifest, every trim listed; `VO-02-check.mjs --emit-trim-plan`. The owner approves it at the VO-02 form. |
| 3 | Mix architecture | One premixed lane per version (not separate music/SFX/voice lanes with automation): deterministic, measurable without a render, ducking and dips from the speech stem. Stems and scratch clips are kept unchanged. |
| 4 | am_adam voice | Kept for the AI version (owner has not listened): regenerate only if the owner rejects it. |
| 5 | Deeper SFX dips | Allowed up to -12 dB on five entries so no entry is under 10 dB voice-to-bed. |

## Deviations
1. **Lane design changed** (index.html: 59 audio mounts -> one `f2-mix-ai`). `work/audio-check.mjs` still checks the preserved fragment `work/audio-ai-scratch.fragment.html` (track 6 wording there is historical). The ROADMAP 0.9 lines that describe 52/55/57 clips on track 6 and stems on tracks 4/5 are history. The owner version mounts `f2-mix-owner` on track 7 of `index-owner.html` (`work/captions-switch.md`).
2. **Two WAVs are gitignored** (`audio/ai/vo-ai.wav` 33 MB, `audio/mix-ai.wav` 66.8 MB); only `assets/audio/mix-ai.wav` (66.8 MB, same bytes) is committed so a clean checkout renders. A repo-size decision for the owner: 66.8 MB in git (precedent: `assets/audio/music.wav`, `sfx.wav` 44.5 MB each, duplicated in `audio/`).
3. **19 captions under 0.30 s per word** (min 0.19, `work/VO-03-ai-recipe.md`): the TTS speaks about 3.3 words/s and the next cue or entry boundary caps the hold. Not cut, not invented. Only a slower voice or an amendment changes this.
4. **Phone legibility:** the caption token is 40.5 px at 1920 wide (ROADMAP 0.2: at least 40 px). At 360 px playback width the cap height is 5.30 px: hard to read. QA-01/02 must judge it on a real phone; any change (larger type, two lines) needs an owner decision because captions are max 60 chars per cue.
5. **"Oryn" pronunciation:** both whisper models hear the TTS "Oryn" as "or in" or "or" (S-301, 502, 504, 505, 903, 905, 1103, 1104). The owner must listen. If it is wrong, regenerate those clips with a phonetic respelling in the TTS input only (captions keep "Oryn"), re-run the stem, ASR, captions and mix (recipes above), and re-check fit (`audio-check.mjs`).
6. **Mix intelligibility:** S-613 (136 s impact) 11.33 dB and S-601 11.77 dB voice-to-bed, under the 12 dB stretch target, above the 10 dB floor; SFX dips are measured, not heard. Limiter events over 1 dB (10 ms RMS): 125.06 s, 176.04 s, 208.05 s.
7. **Lint warnings 10** (was 9): one `timeline_track_too_dense` for 99 cues on the single caption lane (same warning class exists in n01-hook); splitting lanes would not remove the element count.
8. **Runtime 232 s** (A8) remains 52 s over the official 3-minute limit (owner-accepted risk, E-register in `A8-notes.md`).
9. The AI clips (including the nine A6 lines and the two A8 lines) remain scratch-quality TTS: the owner's listening verdict on the AI version is still open and is the owner's.

## Notes for later steps
- **QA-01 (AI):** review `demo/video/renders/film2-draft-ai-mix.mp4` (untracked) or re-render; check every caption against the speech and the 14 flagged words; ask the owner to listen on headphones and a phone speaker.
- **VO-02 (owner), VO-03/04 (owner), AUD-02 (owner):** resume from `VO-02-notes.md`; build `index-owner.html` (`work/captions-switch.md`) with `f2-mix-owner`; reuse `work/AUD-02-mix.mjs` with the owner stem; captions recipe `work/VO-03-ai-captions.py` is AI-specific (per-clip placement), the owner version uses the skill scripts on `audio/vo.wav`.
- **QA-02:** deliver `film2-ai-voice.mp4` with `ffprobe -count_frames` (6,960 frames) and the loudness gate on the delivered file.
