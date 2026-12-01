# HK-01 notes (2026-11-30): H1 Introduction, H-001-H-013

Tempo: 30 fps, scene-local 0-26 s (780 frames) = film 0-26 (host `hk-h1-intro` 0/26, index.html untouched). One take, its own sound once (`data-has-audio`, no gain change). No captions, music, SFX, VO.
Generated: `node work/build-hk01.mjs` writes `compositions/hk-h1-intro.html` from `assets/kit/snippets/` (stage, camera.js, type, identity, transitions.js). Edit the builder, not the output.
Media: `assets/footage/hk-hook.mov` (byte-identical copy of `../footage/hk-hook.mov`, sha256 `34a189aa...5b75`; 3840x2160 30 fps h264, 10.000 s, aac) and `assets/clips/hackathon/hk-h2-problem-f0.png` (real frame 0 of the H-014 clip, the incoming layer of the H-013 zoom-through).

Measured speech onsets (5 ms RMS envelope of the take; the ASR word times are uniform and were not used). Scene time = film time.
| Phrase / word | Onset | On screen (frame) |
|---|---|---|
| "What" (first word) | 0.50 | `What if` types 0.50-0.933 (f15, 13 f) |
| "learn" | 1.97 (dips 1.82 / 1.95) | `LEARN` 1.967 (f59) |
| "prove" | 2.80 (floor -64 dB at 2.77) | `PROVE` 2.8 (f84) |
| pause 4.51-4.62 | | hard camera step wide -> tight 4.5 (f135); type cleared |
| "recover" / "when" / "changes?" | 4.75 / 5.12 / 5.7 | `RECOVER` 4.733 (f142), `WHEN REALITY` 5.133 (f154), `CHANGES?` 5.7 (f171) |
| "I'm" | 6.35 (6.10-6.30 is a -47..-54 dB breath) | lower-third name 6.333-6.833 (f190, 500 ms) |
| "from" (gap 8.00-8.05) | 8.10 | school fade 8.1-8.4 (f243, 300 ms) |

| Scene s | Entry | On screen | Motion |
|---|---|---|---|
| 0-10 | H-001-H-005 | take full frame, camera wrapper | WIDE 1.5x (crop x53 y88) 0-4.5; TIGHT 1.8x about the eyes (900,250) 4.5; push x1.06 (1.908x) 4.5-6.333, held to the cut |
| 0.5-8.1 | H-001-H-003 | type left, white on 60% ink per-line backing | question holds 1.7 s after it settles (7.9-8.05 out) |
| 6.333-10 | H-004/5 | lower-third [64,506,506,84] + 6 px shadow (ends y596) | slide 20 px/500 ms; school fade 300 ms; hard cut at 10.0 |
| 10-12 | H-006 | bone grid, crop marks, orbit | rings .65 -> 1 from 10.033 (kitOrbitAssemble 10.0) |
| 11-14 | H-007 | open-ring `Oryn` + challenge credit | VO-05 (2026-12-01, was 12.0-12.6): morph orbit -> O 11.0-11.6, letters 11.2, credit 11.6-12.0 (narration says "the IBM AI Builders Challenge" from 11.07) |
| 14-16 | H-008 | + `AI for Business` | credit 14.0-14.5; camera 1 -> 1.04 14-15.1; credits out 15.8-16.0 |
| 16-18 | H-009 | five chips around the open O | chips 16.0 (+70 ms); zoom-through the O hole 17.6-18.0 |
| 18-20 | H-010 | `Governed agent`, test grid, idle node | chips converge 18.0-18.7; camera back to 1 19.0-19.6 |
| 20-22 | H-011 | `Test` `Supervise` `Improve` x190-1090 y280-430 | expand .6 -> 1, 500 ms, 90 ms stagger |
| 22-24 | H-012 | `Clicks complete` + ink check, `≠`, empty 1 px frame | hard cut 22.0; check 22.0-22.45; frame 22.3 |
| 24-26 | H-013 | `Business result?` card | card .9 -> 1 from 24.1; zoom-through into the invoice 25.4-26.0 |

Checks (final build): lint 0 errors / 25 warnings; `check --json` ok, 0 errors (runtime, layout, contrast, audio clean). QA `work/qa-hk01.js` (preview page): 780 frames forward, reverse and 300 seeded random seeks reproduce on 54 animated elements (0 mismatches); 0 cyan frames; 0 head-box hits by type or lower-third; 0 strip hits; O centre (579.66, 329.98) vs builder (579.68, 330). White type over backing: worst non-edge contrast 6.09:1, median 8.2:1 (wall 0.46 luminance).
Seam: 25.967 vs hk-h2-problem 26.0 PSNR 66.4 dB (max luma difference 10/255, still vs decode). Snapshots `work/hk01-snaps/` (git-ignored).
Warnings weighed and left: `composition_file_too_large` (inlined kit), `timeline_track_too_dense`, `text_below_floor` (kit chip text 13 px authored, KIT-04), `line_unread` x5 on the five chips (tool counts 0.23 s; measured settled 1.03-1.3 s, 0.3 s/word = 0.9 s, legible through the zoom to 18.0), other scenes' warnings unchanged.
Risks: none open. Owner decisions 2026-11-30: D1 crop y88, D8 ink check kept, D10 zoom lives here (all recommendations accepted). No recapture needed. Register: `work/HK-01-deviations.md`.
