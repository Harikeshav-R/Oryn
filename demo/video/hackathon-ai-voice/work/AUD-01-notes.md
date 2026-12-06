# AUD-01 notes (2026-11-30): hackathon music, effects, guide

Tempo 120 BPM, 4/4, A minor, 182 s. Picture, scene files and takes untouched; `index.html` gained only `<audio id="hk-music">` and `<audio id="hk-sfx">` (the empty `hk-audio` div is gone). Rebuild: `node work/AUD-01-assemble.mjs` (2 s, byte-identical on re-run: checked sha256 twice).

## Files
- `../audio/hackathon-music.wav` (182.000 s stereo), `hackathon-sfx.wav` (182.000 s stereo), `hackathon-guide.wav` (185.000 s mono: 3 s pre-roll + 182 s, never mounted). Music + SFX copies in `assets/audio/` (mounted).
- `../audio/hackathon-cue-ledger.json` (192 entries: script/picture/placed time, reason, sources, gain, rate), `hackathon-sources.json` (rights, sha256), `music/guitar-a-minor-120bpm.mp3` (owner's file, copied from Downloads), `work/AUD-01-cue-sheet.md` (audio-free, per entry), `work/AUD-01-check.json`, `work/AUD-01-beats.json`.

## Mount (root, 0-182 s)
`hk-music` data-volume 0.4, `hk-sfx` data-volume 0.25 (working levels, AUD-03 rebalances). Take sound stays on the two timed videos, once, no gain change.

## Music
Owner's guitar loop, G-Am-F-C, measured 120.00 BPM. Window = file 14-196 s (whole bars; film bar 0 = C, film bar 90 = Am, fade to silence 180-182). Only gain and low-pass move (no other material exists): problem 26-52 and containment 133-145 dark (3.0 / 2.2 kHz), lifecycle 52-73, demo 82-109 and release 147-159 open (16 kHz); tucked 4-5 dB under the real speaker 0-10, 170-175 and the non-camera line 175-177. Moods arrive on bar lines.

## Measured (ffmpeg ebur128, stems before mount volume)
Music -24.6 LUFS, LRA 4.3, peak -8.3 dBFS. SFX -23.5 LUFS, peak -4.8 dBFS (hit-hard 25.65). Guide peak -12.0 dBFS. Beat phase of the music stem 2-4 ms off the 0.5 s grid (flux comb, 12-178 s); `hyperframes beats` reads 120 BPM, 364 beats, constant +55 ms (tracker window latency or strum lag: not separable).

## Deviations (all in the ledger with the reason)
Riser: measured crest 3.98 s then silence, so it is placed to crest on the 4.5 camera step (script 0.25 s start). Typed-line ticks follow measured onsets (LEARN 1.967, PROVE 2.80, RECOVER 4.733, WHEN 5.133, CHANGES 5.70, operational 171.40, can 172.70, surrendering 173.733). Whoosh H-003 4.0 -> 4.5; slide-snap 6.12 -> 6.333. Hums only while cyan: 114.1 -> 114.5, 122.6 -> 122.9, 142.3 -> 142.367. Per-entry clicks snap to recorded presses; 3 with no press dropped (97.5, 105.5, 106.3); 17 further recorded presses scored at -4 dB (`SCORE_ALL_PRESSES`). URL: one soft tick per character (36 at 32/s, last 179.125) replaces H-149/150/151/152; the 176.2 tick has no character. Bob entries: no sound (recording silent). Credit 179.2: no cue. No ring-close at 10.16; ring-close 124.0 checked on frames 123.67 (ring open), 124.0 (closing), 124.4 (closed) after the readback line.

## Risks
Mood is filter and level only: one guitar loop cannot change harmony. SFX are stock Pixabay files (directory-level licence only); room-tone cues are the takes' own sound. No file was heard by the agent. Guide ticks sit at entry starts; word onsets exist only after VO-01.

## Owner decisions (2026-11-30; do not re-ask)
- The filter-and-level arc on the single guitar loop is enough; the owner listened and likes it. No extra guitar variants.
- All recommendations accepted: riser crest on the 4.5 camera step, typed-line ticks on measured onsets, clicks with no recorded press dropped (97.5, 105.5, 106.3), the 17 added press clicks kept (SCORE_ALL_PRESSES true), per-character URL ticks, no Bob sound, the takes carry the room-tone cues, mount volumes 0.4 / 0.25 until AUD-03.
- Next: VO-01 (owner records with hackathon-guide.wav), then VO-03, VO-05, AUD-03.
