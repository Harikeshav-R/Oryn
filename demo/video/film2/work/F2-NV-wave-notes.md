# F2-NV-01…11 wave notes (2026-12-06)

Eleven scene compositions replace the NV-00 shells at the unchanged host starts/durations. No audio in scenes, camera 1.00 everywhere (A4/A5), no finished delivery or final mix claimed. Scratch voice stays timing-only on track 6.

| Scene | Host | Source | Generator | Rail |
|---|---|---|---|---|
| N1 | n01-hook 0/16 | detail f450–479 @15 s, wall f360–389 @12 s, verify f150–179 @5 s, f179 still fade 8.5–9.0 | hand-written | none |
| N2 | n02-work 16/16 | f2-n2-work 0–479, offset 0 | hand-written | none |
| N3 | n03-watch 32/18 | f2-n3-observe 0–539 | build-nv03.mjs | Watch active, in 0–0.5, out 17.5–18.0 |
| N4 | n04-how 50/18 | no clip, kit film2-how-it-works | build-nv04.mjs | none |
| N5 | n05-learn 68/28 | f2-n5-learn 0–839 | build-nv05.mjs | Learn active, in 0–0.5, no exit |
| N6 | n06-run 96/48 | detail f0–719 (0–24 s), f719 still held 24–25, wall f0–719 (24–48 s) | build-nv06.mjs | Run active |
| N7 | n07-check 144/18 | f2-n7-verify 0–539 | build-nv07.mjs | Check active |
| N8 | n08-guide 162/14 | f2-n8-guide 0–419 | build-nv08.mjs | Guide active |
| N9 | n09-fix 176/22 | f2-n9-heal 0–659 | build-nv09.mjs | Fix active, out 21.5–22.0 |
| N10 | n10-bob 198/14 | s-1001 0–5 s, s-1002 5–10 s, s-1003 10–14 s (fixed crop) | build-nv10.mjs | none |
| N11 | n11-close 212/12 | f2-n11-value 0–179 @0–6 s, end card 6–12 s | build-nv11.mjs | none |

Highlight helper: `work/film2-highlight.js` (`f2HlBuild`, `f2Hl`, `f2HlRect`, `f2HlGuard`), `work/sidecar-slice.mjs`, `work/highlight-pattern.md`, 7 node tests green. Known defect (reported by N5, N6, N8, N9, N11): a window that starts on the frame where the previous window's end-hide lands shares one timeline time with it, so reverse/shuffled seeks drop the outline. Every affected scene works around it locally (f2HlChain in N5, alternating wrappers in N6/N9/N11, dropped hide in N8). Fix belongs in `film2-highlight.js` (a `chain` option) and a regenerate of the generated scenes.

Gates (integrator): lint 0 errors / 9 warnings under 0.10.17 and 0.9.85 (6 nested_media_start_basis_ambiguous, 2 composition_file_too_large, 1 timeline_track_too_dense; all benign); `check --json` ok under both CLIs (18 warnings: 3 dead_stretch in N1/N4 holds, 6 text_below_floor on the kit rail label, rest benign); timeline lists 11 hosts, 1 captions host, 52 audio clips; build-scaffold --check 11/11 built; audio-check exit 0; protected paths `git diff` empty. Browser: 224 s, no off-origin request, 10/10 faces, one scene visible at all 33 sample times, rail windows exact, 15 muted videos, only `#nNN-stage` scale 1.5. Seams: ten hard cuts and the 120 s fade viewed; rail pill positions identical across joins; 119.967 and 120.0 pixel-identical.

Verification gap: the independent V3 (truth) and V4 (holds/offsets) reviewers were lost to a provider rate limit. Integrator re-did V3 statically (banned words, external URLs, forbidden APIs, cyan-only-when-executing, rendered-text-to-storyboard trace for every authored string) and a third N1 offset sample (detail f465, wall f375, verify f165: mean diff 2.4, 3.9, 1.2 /255 inside the flash box). Per-scene holds and offsets rest on each builder's own tables (see NV-NN-notes). NV-assemble should repeat a hold/offset audit.
