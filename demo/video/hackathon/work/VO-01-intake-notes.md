# VO-01 intake notes (2026-11-30): owner's narration file

Source: `/Users/hari/Downloads/vo.m4a` copied untouched to `demo/video/audio/vo-source/vo-original.m4a` (read-only, sha256 `ca871e57...2dd1`). Rebuild everything with `node work/VO-01-assemble.mjs` (byte-identical on re-run, checked twice). Not heard by the agent: every statement is measured or ASR-derived.

## File
AAC mono 48 kHz, 182.741 s (film 182.000 s; the 0.74 s tail is silence). Film-aligned: silent 0-9.44 s, speech ends 176.68 s. Noise floor -65 dB rms. Integrated -15.9 LUFS, LRA 4.0. Decoded peak +3.95 dBFS.

## Findings and owner decisions (2026-11-30, do not re-ask)
1. **Clipping: try fixing.** Only 6 plateaus at full scale (4-6 samples each, at 12.98, 103.87, 105.45, 105.96, 159.46, 175.85 s) are real hard clipping; they were re-drawn with a cubic Hermite (new peaks 0.999-1.049). The other 264 over-full-scale samples are smooth peaks that the AAC encoder overshot (max 1.58 at 116.99 s): one fixed gain of -6.95 dB cures them. Result: `hackathon-vo.wav` true peak -3.0 dBTP, -22.8 LUFS integrated. Audibility of the repairs not judged.
2. **Sentence 1 overlapped the hook take** ("...University" ends about 9.78 s; VO "I built" started 9.39 s). Recommendation was to trim to 10.0 s; measured, that would have removed "I built" and clipped the start of "Oryn" (VO "Oryn" starts 9.95 s), so it was shifted instead: sentence 1 moves 0.45 s later (first sound 9.89 s), the pause after it shrinks 0.36 -> 0.21 s and the first pause in sentence 2 shrinks 0.48 -> 0.18 s. Three joins, each inside a measured pause (-50 to -66 dB), cross-faded 20 ms. No word is cut or stretched. Re-transcribed 9.6-22.2 s: sentences 1 and 2 intact. VO is muted 0-9.70 and 170.25-175.25 (50 ms ramps) so only the takes sound there. The hook take's last 0.1-0.2 s of mouth/room tone (-22 to -29 dB) still runs under the first "I".
3. **"So" and "still" kept.** Script updated: H-022 `and still post the wrong result.`, H-027 `So I built`, clean transcript, cumulative VO index, rehearsal totals and the word table (H2 66, H3 71, total 439, 144.7 wpm); `vo-source/hackathon-vo-pieces.md` and the teleprompter regenerated. Captions (VO-03) must carry both words.
4. **"fills" confirmed by the owner** (Whisper heard "fails"). No action.

## Files (demo/video/audio/)
`hackathon-vo.wav` mono 48 kHz 24-bit 182.000 s narration only. `hackathon-speech-reference.wav` same format: narration + both takes unchanged at 0 and 170 s, one common -5.64 dB gain (peak -3.0 dBTP, -26.9 LUFS, LRA 9.0): transcription only, not a delivery mix. `hackathon-vo-ledger.json`: every edit, hashes. Neither WAV is mounted; AUD-03 places and balances them (narration is currently about 7 dB under the takes: -28.3 vs -20.8 dB rms).

## Still open
Word timing: Whisper word times were wrong in places (VO-03 needs another alignment method or segment-wise runs). Speech starts 0.2-0.7 s ahead of most picture slots; VO-05 conforms the picture. Names (Oryn, Ardent Partners, Elena) and figures cannot be verified by ASR: human listening.
