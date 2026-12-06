# AUD-01 deviation register (2026-11-30)

For VO-03, VO-05, AUD-03, QA-01 and anyone re-running `work/AUD-01-assemble.mjs` or `work/AUD-01-teleprompter.mjs`. Read with `AUD-01-notes.md` and `../../audio/hackathon-cue-ledger.json` (192 entries: script time, picture time, placed time, reason, source files). Owner decisions below were taken after the owner listened to the stems; do not re-ask.

## D1. Music is the owner's own guitar loop, not a library track
`demo/video/audio/music/guitar-a-minor-120bpm.mp3` (owner's recording, sha256 in `hackathon-sources.json`; 120.00 BPM, G-Am-F-C, rights: owner's performance, Content ID not checked). File 14-196 s = film 0-182 s (film bar 0 = C, film bar 90 = Am). The Tunetank track (measured 117 BPM, D#/G# centre) and the 180 s placeholder bed are rejected and unused. Mood is gain and low-pass automation only (problem 26-52 and containment 133-145 dark, lifecycle, demo and release open, tucked under the takes and the 175-177 s line). Owner: the filter arc is enough, no extra guitar variants.

## D2. Cue times that differ from the cue sheet (all in the ledger with the reason)
- `riser.mp3` builds for about 4 s and crests at 3.98 s, then is silent (its 10 s manifest length is mostly silence): placed to crest on the 4.5 s hard camera step (sheet: start 0.25 s).
- Typed-line ticks follow measured speech onsets (LEARN 1.967, PROVE 2.80, RECOVER 4.733, WHEN 5.133, CHANGES 5.70; operational 171.40, can 172.70, surrendering 173.733), one frame after the picture. H-003 whoosh 4.0 -> 4.5; H-004 slide-snap 6.12 -> 6.333.
- Arc hum only while cyan runs: 114.1 -> 114.5, 122.6 -> 122.9, 142.3 -> 142.367 (the presses). No hum in the lifecycle or at idle.
- Clicks snap to recorded presses in the clip sidecars. Three script clicks with no recorded press (97.5, 105.5, 106.3) are dropped; 17 recorded presses the script does not list are added at -4 dB (`SCORE_ALL_PRESSES`, owner accepted).
- URL end card: one soft tick per typed character (36 at 32/s, 177.0 / 178.0 / 179.0 segments, last 179.125) replaces the H-149-H-152 ticks; the H-149 tick (176.2) has no character. The challenge credit (179.2) has no cue.
- Bob entries H-049/H-050/H-053 "only if recorded": the recordings are silent, no sound added. Room-tone cues are the takes' own sound; no room-tone layer exists. Ring-close only at 124.0 after the readback line (verified on frames 123.67 / 124.0 / 124.4); none at the 10.16 reveal.

## D3. Facts for the next agents
- Mount: `hk-music` (data-volume 0.4) and `hk-sfx` (0.25) on the root, 0-182 s, both from `assets/audio/` (byte copies of the `demo/video/audio/` stems). Working levels only; AUD-03 rebalances. Stems before mount volume: music -24.6 LUFS / -8.3 dBFS, SFX -23.5 LUFS / -4.8 dBFS.
- `hackathon-guide.wav` (185 s = 3 s pre-roll + 182 s, never mounted) and `hackathon-teleprompter.html` (rehearsal only) are not part of any mix. `hyperframes beats` reads 120 BPM with a constant +55 ms offset; the stem itself is 2-4 ms off the 0.5 s grid (flux comb).
- SFX are stock Pixabay files (licence recorded for the directory only); never call them original sound design.
- Generated and git-ignored: `.waveform-cache/`, `beats/` (Studio caches). Snapshots for this step were cue-critical times only; the picture is untouched since HK-polish, so its snapshot set stands.
