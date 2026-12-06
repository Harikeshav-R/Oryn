# VO-01 deviation register (2026-11-30)

For VO-03, VO-05, AUD-03 and QA-01. Read with `VO-01-intake-notes.md`; every edit is in `../../audio/hackathon-vo-ledger.json`, rebuilt by `node work/VO-01-assemble.mjs` (byte-identical). Owner decisions below are final; do not re-ask.

## D1. One film-aligned file instead of three takes per section
The owner supplied `vo.m4a` (182.741 s, already placed on the film clock) rather than sentence files or three takes per section. Original kept untouched at `demo/video/audio/vo-source/vo-original.m4a` (read-only, sha256 `ca871e57...2dd1`). No pickups exist. Recording conditions (room, microphone distance) are the owner's statement, not measured here.

## D2. Script text changed: "So" and "still" (owner kept them)
H-022 now `and still post the wrong result.` (H2 66 words) and H-027 `So I built` (H3 71 words); film total 439 words, 144.7 wpm. Edited: `docs/video/hackathon-video-script.md` (clean transcript, both entries, cumulative index H-022-H-056, rehearsal totals, word table), `vo-source/hackathon-vo-pieces.md`, `hackathon-vo-pieces.json`; the teleprompter reads the script. VO-03 captions must carry both words; QA-01 compares audio to this text. The other 437 words match the script (Whisper medium.en, names and numerals not verifiable by ASR).

## D3. Sentence 1 shifted 0.45 s later; not trimmed
Trimming at 10.0 s would have cut "I built" and the start of "Oryn". Sentence 1 (first sound 9.39 -> 9.89 s) and the first phrase of sentence 2 (+0.30 s) move later through three joins inside measured pauses (-50 to -66 dB, 20 ms cross-fades); the pauses shrink 0.36 -> 0.21 s and 0.48 -> 0.18 s. No word cut, nothing stretched. The hook take's last 0.1-0.2 s of room tone (-22 to -29 dB) still runs under the first "I". Narration is digital silence 0-9.70 s and 170.25-175.25 s (take windows, 50 ms ramps).

## D4. Clipping repaired, level set by one fixed gain
Six hard-clipped plateaus (4-6 samples at 12.98, 103.87, 105.45, 105.96, 159.46, 175.85 s) re-drawn with a cubic Hermite (new peaks 0.999-1.049); the 264 other over-full-scale samples were AAC overshoot (max 1.58 at 116.99 s). Gain -6.95 dB: `hackathon-vo.wav` -3.0 dBTP, -22.8 LUFS. Audibility of the repairs not judged (not heard).

## D5. Facts for the next agents
- `hackathon-vo.wav`: narration only, mono 48 kHz 24-bit, 182.000 s. `hackathon-speech-reference.wav`: narration + both takes unchanged at 0 and 170 s, mono 24-bit, one common -5.64 dB gain (-3.0 dBTP, -26.9 LUFS, LRA 9.0): transcription only, not a mix. Neither is mounted; VO-03 mounts the narration, AUD-03 balances (narration is about 7 dB under the takes: -28.3 vs -20.8 dB rms in the reference).
- Whisper word times are unreliable on this audio (early words were stamped at 0.25-3.4 s inside 9 s of silence; "and submits" landed in noise-floor audio at 120.4-121 s; silence tails hallucinate "like and subscribe" and "see you next time"). Do not trust word timestamps without a second check (energy runs, per-segment runs).
- Speech starts 0.2-0.7 s ahead of most picture slots and ends inside them. Sentences 3-5, 7-8 and 13-16 run together (gaps under 0.15 s). Sentence 39 ends 170.12 s, the close take first speaks at 170.35 s.
- Bob wording (H-048/H-049, "I used IBM Bob to build and review the prototype") is the owner's decision 2026-11-30 even though the recording shows verification and review only (`demo/video/footage/bob-review-notes.md`). Do not reopen; do not add claims.
