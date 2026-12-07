# VO-03 notes (2026-12-01): transcript and captions

Tempo unchanged: 30 fps, 182 s = 5460 frames, picture, hk-music, hk-sfx and every scene composition untouched (picture lock kept). Rebuild: `python3 work/VO-03-segments.py && python3 work/VO-03-asr.py && python3 work/VO-03-build-words.py && python3 work/VO-03-build-captions.py` (needs work/VO-03-script-entries.json, parsed from the script).

## Mounted
| Id | Kind | Start / duration | Source |
|---|---|---|---|
| hk-captions | root host, `data-track-kind="captions"`, lane 2, z 80 | 0 / 182 | compositions/hk-captions.html, timeline key `hk-captions`, 86 timed groups `hk-cap-001`-`086` |
| hk-vo | `<audio>`, lane 6, `data-volume="1"` | 0 / 182 | assets/audio/hackathon-vo.wav (byte-identical copy of demo/video/audio/hackathon-vo.wav; narration only, silent over the takes) |

## Transcript
- `assets/transcripts/hackathon.json`: 439 words, one per entry (`id`, `text`, `start`, `end`, plus `entry`, `src`, `seg`; `asr` and `flag` where the per-segment ASR heard something else). Raw whole-file medium.en run kept in `work/VO-03-asr-whole-raw.json` (432 words; 46 of them stamped inside silence, "project on GitHub" at 177.9-179.7 s after the speech ended at 176.66 s).
- Times come from 60 energy segments (10 ms RMS, -42 dB, gaps under 0.15 s merged; `work/VO-03-segments.json`) plus whisper.cpp medium.en DTW run once per segment (`work/VO-03-asr.py`). Words outside a run are clamped into it; no word sits in silence. Take words (0-9.9 s, 170.0-175.3 s) use the speech reference with its own energy.
- Caption text is the script word for every position; every disagreement with the ASR is listed in `VO-03-deviations.md` (D3-D4) for listening.

## Captions
86 groups, 3-8 words, one line, IBM Plex Mono 600 22.5 px (15 px authored x 1.5) white on #0A0A0A in the strip [192,945,1536,87]. Phrases follow the script's own entry breaks, clause punctuation and real pauses (dynamic programme in `work/VO-03-build-captions.py`). A group touching its neighbour swaps instantly; a group next to silence fades its strip over 3 frames; silence draws nothing. All starts and durations are frame multiples floored to a microsecond, so no clip overlaps another. Timing table: `work/VO-03-timing-report.md`.

## Risks
15 groups run under 0.30 s per word because the speech itself does (4.0-4.4 words/s at H-012/H-013); nothing trimmed (D5). The strip covers raster text or controls in the product captures at several times (D6). Word-level names and numerals are not confirmed by ear (D3, D4).
