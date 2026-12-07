# F2-NV-polish deviations and owner decisions (2026-12-07)

## Owner answers (form 1 and form 2, recorded verbatim in substance)

| # | Item | Owner answer | Action |
|---|---|---|---|
| 1 | N6 120.5 midpoint | Adopt the wall-fades-in-over-opaque-detail variant | Done (amendment A7): generator `build-nv06.mjs` patches the kit helper after extraction; kit source untouched; 119.9667/120.0/120.001/121.0/121.001 pixel-identical to before; 120.5 re-viewed |
| 2 | N8/N9 f0 dim | Keep | None |
| 3 | N2 card over INV-48210 row; N2 chip over Gmail tabs at 16.5 s | Keep | None |
| 4 | In-clip reading holds | Form 1: "amendment plus recapture", no clips named; form 2: **accept as recorded exceptions, no recapture** | Recorded below; no clip changed |
| 5 | N10 review strip | Keep | None |
| 6 | S-1001 `/Users/hari/Developer/Oryn-demo` paths | Keep | None |
| 7 | Voice | `am_michael` rejected; new scratch voice **`am_adam` at 1.15×** | 55 clips regenerated (A6 text), mounts spliced |
| 8 | Picture | "Approve but I dont like the voice, and there's some silences where nothing is being said, so try adding some words to describe what's going on during the silences. Everything else is fine." | Approved with exceptions (below); silences filled by A6 |
| 9 | Silences | Seven lines approved as written; "also fill more silences" (none named) | Integrator added S-201 and S-607 (A6); S-506 and S-613 skipped as filler |
| 10 | Lock | "Lock the picture as approved, with the N6 variant, once applied and checked" | N6 variant applied and checked; **picture locked 2026-12-07** |

Picture approval date: **2026-12-07** (before the 12:00 ET December 9 deadline). The approval came from the owner's own form answers; the model has not listened to any audio. The owner has NOT yet listened to the `am_adam` scratch voice or the nine A6 lines: that listening happens at F2-VO-03/recording; if rejected, regenerate with F2-VO-01 before F2-VO-03. The listening mix is `work/nvpolish-snaps/film2-scratch-voice-am_adam.m4a` (gitignored, voice only, 224 s) and the studio preview.

## Remaining issues (accepted exceptions, none blocks lock)
- **E1 In-clip reading holds** (need 0.3 s/word; P1, pixel-corrected): N9 S-902 stop message 2.0 s vs 2.7 s; N5 scope chips 0.87 s vs 1.2 s; N8 warning card 9.0 s vs 9.9 s; N5 D3 card 1.87 s vs 2.4 s; N9 regression result 2.37 s vs 2.4 s; N5 workflow description 1.5 s vs 3.3 s; N5 playbook list 4.0 s vs 8.7 s; N7 tally 3.4 s vs 3.6 s; N9 incident explanation 3.0 s vs 3.3 s; N9 invoice rows 2.9 s vs 5.4 s. A fix needs recapture; the voice narrates each point. Scan was OCR at 1 fps, not exhaustive.
- **E2 Captured cursor label** reaches authored y607 at 49.97 s (S-304 end, P2-1); captured raster, not recaptured.
- **E3 N6 detail-window and agent-log containers** extend below y600 and under the caption strip; sampled log text stays above y600 (P2).
- **E4 Narration versus picture** (P3b, new voice, scratch timing only): S-501 "Three" 2.95 s before the third example; S-304 "comparison" about 0.8 s before the Compared row; S-803 "The step completes" about 0.7 s before the HUD check; S-1102 "watches" about 0.8 s before the tagline; S-505 "28", S-506 "authorization", S-703 "no", S-1101 "six" trail already-visible text by 1.7–3.1 s. Minor; the owner judges by listening; any fix is wording or hold-only at F2-VO-03.
- **E5 Scratch levels**: 34 clips peak above -1 dBTP (max -0.1); scratch only, the final mix normalises.
- **E6 N6 120.5 midpoint** shows the detail cursor and tile 1's smaller idle cursor together while the wall fades in (the recorded A5 tile-1 match); not a second captured cursor.
- **E7 N7/N4/N11 phone-size (360 px wide)**: N4 diagram copy and the N11 repository URL are small at phone size; both meet the ≥19 authored px rule at 1920×1080; the URL is required by the design delta (not an external asset URL). No change.
- **E8 P6/P7/P8 coverage limits**: cursor uniqueness in rendered frames not fully scanned (template scan found no extra ink arrow); OCR is probabilistic; the draft render is lossy H.264, so D3/D6 seek differences cannot be separated from encoding (QA-02 re-confirms on the delivery render).
- **E9 Stale draft**: `demo/video/renders/film2-draft-polish-1.mp4` was rendered before the voice and N6 changes (old am_michael voice, old 120.5 blend). It is untracked and superseded; one render only was allowed in this step. Delete it or re-render a new draft in a later step.

## Notes for future agents
1. Voice: `assets/voice-ai/` now holds 55 `am_adam` clips (A6); mounts on track 6 are spliced from `work/audio-ai-scratch.fragment.html` (`index.html` is the only mount file). Old clips are not kept in the repo.
2. N6: never re-extract `kitFilm2DetailToWallFade` from the kit without the generator patch (it asserts the original line).
3. The studio preview iframe is sandboxed; drive `__player.renderSeek` from `http://localhost:<p>/api/projects/film2/preview/<token>?hf-doc` with a 1920×1080 viewport (the studio page itself exposes no `__player`).
4. Highlight fades (N3 etc.) ease in and out by design; measure outline geometry only at full opacity.

## Follow-up decisions (2026-12-07, owner: "go with your recommendations")
| Open item | Decision | Who acts |
|---|---|---|
| Stale draft `demo/video/renders/film2-draft-polish-1.mp4` (old voice, old N6 blend, untracked) | Deleted; superseded. No review render now (this step's render allowance is spent); QA-01/QA-02 render drafts and both deliveries | closed |
| Owner listening to `am_adam` and the nine A6 lines | Stays the owner's: listen to `work/nvpolish-snaps/film2-scratch-voice-am_adam.m4a` (gitignored; rebuild with the ffmpeg adelay mix of `assets/voice-ai/manifest.json` if missing) or the studio preview; regenerate with F2-VO-01 before F2-VO-03 only if rejected. Never claim it done | owner, before F2-VO-02 |
| E1–E9 above | Accepted as recorded exceptions; fix only through an amendment with owner approval | QA-01 re-lists them, never "re-finds" them |
| Pipeline state | S03, S05, S06 and S07 marked done in `docs/video/film2/pipeline.json` (they were stale) | closed |

## Notes for F2-AUD-01 and later agents
1. **Cue timing comes from the picture, never from the scratch voice.** The owner re-records the narration (F2-VO-02) and conform uses holds only, so speech onsets will move. Time every SFX and music change from storyboard times and sidecar events; do not use `assets/voice-ai` onsets or durations for placement. Leave speech ducking to F2-AUD-02, which derives it from the final speech stem; AUD-01 may tuck the music by entry state only.
2. **Narration now covers old silences (A6):** S-201, S-304, S-505, S-605, S-606, S-607, S-611, S-802, S-803. Their `- music:`/`- sfx:` fields are unchanged; check that SFX there (typing at 108 and 111, the ping at 132) do not mask the new lines.
3. **N6 120.0 whoosh** sits on the A7 fade (wall fades in over an opaque detail, detail removed at 121.0), not the A5 cross-fade.
4. **Recorded exceptions are not defects** (E1–E9). N2 and N3 highlight outlines ease in and out by design.
5. **Voice mounts:** 55 `f2-vo-ai-<S-ID>` clips on track 6 (durations are true WAV lengths, off the 1/30 s grid by design); owner lane is track 7 (empty). Music is track 4 and SFX track 5; `work/audio-check.mjs` reads `work/audio-ai-scratch.fragment.html`, not `index.html`.
6. **Tooling:** drive `__player.renderSeek` in the preview iframe document (`/api/projects/film2/preview/<token>?hf-doc`, 1920×1080 viewport); the studio page itself has no `__player`. Browser screenshots of video can differ by 1/255; the CLI snapshot is the reference. The default task agents ran every audit without a rate limit; the `cavecrew-builder` fallback was not needed.
