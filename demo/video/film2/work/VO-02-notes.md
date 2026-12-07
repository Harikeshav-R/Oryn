# F2-VO-02 notes: owner narration (prepared, gate OPEN, 2026-12-07)

Status: preparation done; **no owner take exists and none was synthesized**. On 2026-12-07 the owner chose to skip the recording for now and finish the AI-voice version first (`AI-VERSION-notes.md`). S09 is `blocked` in `pipeline.json`. Nothing here claims listening or approval.

**Decided stage answers** (`docs/video/film2/brief.md`, S09): Q1 the owner records every sentence; no TTS substitute and no cloning for the owner version. Q2 quiet room, one mic position, headphones on `audio/guide.wav`.
**Kit** (all new, scoped tests only):
- `work/VO-02-recording-guide.md`: one-page plain-English guide (setup, 4-file test, teleprompter, `<n>.wav` naming, margins, pace, tight pieces, pickups, batches, room tone).
- `work/VO-02-check.mjs`: per-take format, duration vs window (raw and silence-trimmed), peak, clipping, declip plateaus, noise edges, silence, DC, LUFS, room tone; `--emit-trim-plan`. Proven on synthetic fixtures (clean, clipped, silent, noisy, wrong rate, 3-channel, missing; exit codes 0/1/2).
- `work/VO-02-words.py`: local whisper (`small.en` default, `medium.en` option) transcript vs `vo-pieces.json`, numerals and name aliases, verdicts match/minor/substantive/no-speech; fallback `VO02_NO_ASR=1`. Proven on nine scratch clips (all match) and two mutations (substantive).
- `work/VO-02-fit.md`: per piece and entry speaking time at 2.4/2.6/2.8 words/s versus window; 23 tight pieces (first, 1-3, 7, 15, 17, 20, 23, 26, 35, 37, 38, 44, 46-51, 53, 54, 63, 64); piece 40 near-tight; remedy ladder pickup, conform hold, amendment (no stretching); picture slack "not established".
- `audio/vo-source/` and `audio/vo-source-original/` exist (empty, `.gitkeep`).
**Important constraint:** the assembler fails a file whose full length (margins included) exceeds its window + 0.001 s; at natural pace pieces 1, 2, 3, 26, 35, 46, 47, 53, 54, 63, 64 may overflow (estimate). Silence trimming of working copies (not speech) is the planned remedy, then pickups, then a conform hold or an amendment.
**Resume:** receive batches (originals + sha256 manifest first), run the checker and words check per group, ask for retakes, then `node ~/.agents/skills/demo-video-pipeline/assets/scripts/audio/vo-assemble.mjs demo/video/film2` twice (byte-identical), build `index-owner.html` and a listening preview (`work/captions-switch.md`), audit, owner form.
**Deadline:** upload and link replacement by 12:00 ET Thursday 2026-12-10; the owner recording was planned for Wednesday 2026-12-09 afternoon.
