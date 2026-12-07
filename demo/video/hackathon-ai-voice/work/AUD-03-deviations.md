# AUD-03 deviation register (2026-12-02)

For QA-01, the delivery render and anyone touching the hackathon audio. Read with `AUD-03-hackathon-mix.txt` (levels, limiter events, joins, commands and output). Picture, captions, transcript, stems and cue ledger are unchanged. The owner listened on headphones and on a phone speaker on 2026-12-02 and reported no problems; no recapture and no retake is needed. The model did not listen.

## D1. `normalize-audio --lufs=-16 --write` cannot be run as written, and it does not give a -16 LUFS mix
`npx hyperframes normalize-audio --lufs=-16 --write` (v0.10.6) exits `Missing required argument: --target`. Run as `--target=hk-vo --lufs=-16 --write`, it normalises one element on its own and stops where that element's own true peak reaches the master ceiling: `hk-vo` 1 -> 1.1885 (+1.5 dB, -21.3 LUFS, limitedBy true-peak). Its dry-run reports for `hk-music` (+6.8 dB) and `hk-sfx` (+3.3 dB) would put each stem alone at -16 LUFS; neither was applied. The -16 LUFS target is met by the mixed render, so `hk-vo` was set by hand to 1.52 from the measured mix. Do not run `normalize-audio --write` on the other ids, and re-run it on `hk-vo` only knowing it will lower the gain back toward 1.19.

## D2. A master true-peak limiter was added on the root
`#root` gained `data-fx-chain` with one `truepeak` node `master-tp` (ceiling -1.5 dBTP, lookahead 3 ms, release 120 ms). A new attribute, not a new audio id. Reason: the narration at x1.52 peaks +0.7 dBTP and the hook take is -0.4 dBTP raw, so the sum reaches +0.7 dBTP without it. Gain reduction in the final render: 2.2 dB at 116.98-117.04 s (the AAC overshoot VO-01 found at 116.99 s), 1.4 dB at 0.54-0.58 s ("What", the hook take's first word), 1.0-1.1 dB at 87.66 and 178.58 s, every other event 0.8 dB or less. The render's own `audio_lowered` guard did not engage. If the master ceiling changes, the loudest narration peak changes with it (mix file section 5).

## D3. The hook take is limited at 0.54 s
The raw take peaks at -0.4 dBFS. The scene file and the take are not this step's to edit, so the limiter is the only treatment; the sample peak of the render is -1.50 dBFS with no sample at or above 0.99. The model could not hear whether the 1.4 dB is audible. The owner heard no problem.

## D4. Changed levels and one automation lane (all in `index.html`, root audio only)
| Id | Before | After |
|---|---|---|
| `hk-music` | `data-volume` 0.4 | 0.5, `data-fade-in` 0.25, `data-fade-out` 0.5 |
| `hk-sfx` | 0.25 | 0.25 plus one `volume` lane: -3 dB (-4 dB at 25.65) around 25.65, 51.4, 131.1, 135.2, 153.2 |
| `hk-vo` | 1 | 1.52 |
The five dipped hits were the only cues that peaked at or above the narration's rms (stem peaks -4.8 / -6.3 dBFS). The lane ramps start and end where the stem is silent or 8-11 dB under the hit; the 51.4 dip ends at 51.95, before the 52.0 cut whoosh crest. No GSAP volume anywhere; no lane on music or narration.

## D5. Narration stays slightly under the real speaker; music tuck is the stem's
Narration momentary median -16.4 LUFS against the takes at -16.1 (hook) and -15.3 (close): 0.3-1.1 LU under. Raising it further would push the master limiter harder on the 116.99 s peak. The 4-5 dB tuck of the music under the takes at 0-10, 170-175 and 175-177 s comes from the AUD-01 stem (baked gain), not from new automation; measured, it sits 17.5-18.1 LU under the takes. The cue ledger and the stems were not touched.

## D6. Containment section times
The prompt's 02:03-02:10 is the launch's containment time. In the hackathon cut the containment section is 133-147 s (02:13-02:27, `hk-h4g-heal`, music dark, low-pass 2.2 kHz). The thud at 135.2 s is dipped 3 dB (D4). The owner listened to this section.

## D7. No room-tone layer
The takes' own sound is the only room tone and no copy of it exists; none was added (AUD-01 D2). Joins, 50 ms rms in the final render (mix file section 5): hook -> narration has no hole deeper than 5 dB (the hook ends at 10.00 s with -33 dBFS of mouth sound under "I"); narration -> close take and close take -> narration keep a -31 to -37 dBFS floor from the music, never digital silence.

## D8. Facts for QA-01 and delivery
- Draft render: `../renders/hackathon-audio-draft.mp4` (48.7 MB, 1920x1080, 30 fps, 182.000 s, 5460 frames, AAC 48 kHz stereo, -16.0 LUFS integrated, LRA 3.7, true peak -1.5 dBTP, sample peak -1.497 dBFS). It is not committed; `../renders/` is untracked. QA-01 renders its own `hackathon-review-draft.mp4`.
- Stems and original are byte-identical: music `58a0a609`, sfx `9e0ab55c`, vo `6cb5e09c`, `vo-original.m4a` `ca871e57`.
- Provenance of the numbers: the arithmetic sum of the four decoded sources predicted the render's integrated loudness to within 0.05 LU, so a gain change can be estimated without a render, but the limiter adds up to 2.2 dB of reduction at single peaks and only a render measures the final true peak.
- Scratch files (decoded float stems, three draft renders' logs) were deleted. Saved: `AUD-03-hackathon-mix.txt`, `AUD-03-check.json` (check report), `AUD-03-timeline-before.json` (host rows are identical after, compared with jq).
- Owner action still open from SHOOT-04 (no agent can verify): a second copy of the originals on another disk (ROADMAP SHOOT-04 checklist). Not a blocker for QA-01.
