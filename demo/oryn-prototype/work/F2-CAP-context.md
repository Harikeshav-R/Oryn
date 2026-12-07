# F2-CAP shared context (read first; all capture agents)

Step: F2-CAP-01…09, the Film 2 capture wave. Working directory `/Users/hari/Developer/Oryn-demo/demo/oryn-prototype` (branch `demo/new-video`, never switch). Repo root `/Users/hari/Developer/Oryn-demo`. Outputs: `../video/clips/film2/<clip>.mp4` and `.json` (2560×1440, 30 fps, silent H.264).

## Rules for every agent
- Never run git (no add, commit, stash, checkout, reset). The integrator commits.
- Run only scoped checks (`bun test <your files>`, seconds). Never run the whole `bun test`, `bun run typecheck` or `bun run lint`.
- Capture only your own clip. Never capture any other clip, never touch another agent's output or scratch dir. Never leave a dev server or Chrome of yours running (capture cleans up after itself; verify with `pgrep` only for your own pids).
- Own files: `../video/clips/film2/<clip>.mp4`, `../video/clips/film2/<clip>.json`, `work/F2-CAP-<id>-report.md`, scratch `/tmp/f2cap-<clip>/`. Nothing else.
- Never edit a fixture/data file to force agreement; never fabricate output, amounts, tags or disclosure marks. Never zoom, scale, push or pan (A4/A5). Never change old hackathon/launch/sample specs, timelines, fixtures or clips.
- A defect at a producing file (surface, model, layout, spec, timeline): do NOT fix it. Report file, line, frames, evidence and a proposed fix, and stop; the integrator fixes and recaptures. Exception: none.
- Words `prototype`, `mock`, `fixture` (case-insensitive) never appear in any frame (visible text, aria, alt, title). Code, docs, file names may.
- `/favicon.ico` 404 on the loopback origin is accepted (not a defect). Light theme only.
- Reports are evidence-first: quote what you measured (frame numbers, strings, rectangles, hashes). Never "looks fine".
- Cyan `#2FD8FF` only on executing agent cursors and the three rings (N7 f0–179, N9 f435–524, N5 f480–569). In the light theme the ring resolves to the product token `--arc-mark` `#0b7d8e` by design.

## Clips (clip id, frames, seconds, clip start in film seconds; clip-local frame = (film seconds − clip start) × 30)
| clip id | frames | s | start | entries | surface |
|---|---:|---:|---:|---|---|
| f2-n2-work | 480 | 16 | 16.0 | S-201…S-204 | `Film2Work.tsx` |
| f2-n3-observe | 540 | 18 | 32.0 | S-301…S-304 | `Film2Observe.tsx` |
| f2-n5-learn | 840 | 28 | 68.0 | S-501…S-506 | `Film2Learn.tsx`, `Film2LearnCards.tsx`, `Film2LearnRun.tsx` |
| f2-n6-agent-detail | 720 | 24 | 96.0 | S-601…S-608 | `Film2AgentDetail.tsx` |
| f2-n6-agent-wall | 720 | 24 | 120.0 | S-609…S-614 | `Film2AgentWall.tsx` |
| f2-n7-verify | 540 | 18 | 144.0 | S-701…S-705 | `Film2Verify.tsx` |
| f2-n8-guide | 420 | 14 | 162.0 | S-801…S-803 | `Film2Guide.tsx` |
| f2-n9-heal | 660 | 22 | 176.0 | S-901…S-907 | `Film2Heal.tsx`, `Film2HealForm/Incident/Repair.tsx` |
| f2-n11-value | 180 | 6 | 212.0 | S-1101 | `Film2Value.tsx` |

All surfaces under `src/product/`; models `film2-<x>-model.ts`, layouts `film2-<x>-layout.ts`; specs `src/product/clip-specs-film2.ts`; timelines `film/film2/<clip>.timeline.json`; storyboard `docs/video/film2/script/storyboard.md` (LOCKED v1.0 + A1–A5); inventory `docs/video/film2/mock-build-inventory-delta.md`; claims `docs/video/film2/facts/claims.md`. Your clip's `work/F2-PRT-0x-deviations.md` lists entry frames, SFX frames, highlight windows and pointer windows; `work/F2-PRT-08-audit*.md` and `-browser-b*.md` carry the pre-capture evidence for your clip.

## Protocol per clip
1. Run, as an async bash job with `timeout: 1500`: `bun run scripts/capture.ts --cut film2 --clip <clip>` (builds into a temp dir, ephemeral port, verifies DOM vs sidecar per frame, reverse seeks, probe). Exit 0 required. Capture now also waits for `document.fonts.ready` plus two animation frames before each screenshot (`src/app/FilmCapture.tsx`).
2. (a) `ffprobe -v error -select_streams v:0 -count_frames -show_entries stream=width,height,r_frame_rate,nb_read_frames -of default=noprint_wrappers=1 ../video/clips/film2/<clip>.mp4` = 2560, 1440, 30/1, exact frame count. `ffprobe -v error -show_entries stream=codec_type,codec_name,pix_fmt -show_entries format=duration -of default=noprint_wrappers=1` shows no audio stream; duration exactly frames/30.
3. (b) Load the `.json` sidecar and check: `cut` = `film2`, `clipId`, `fps` 30, `width` 2560, `height` 1440, `coordinateSpace` `authored-css-1280x720`, `frameCount`, `durationSeconds`, one cursor sample per frame (indices 0…n−1), one sample per frame for every declared anchor. Compare cursor and every named anchor rectangle to the committed timeline `film/film2/<clip>.timeline.json` (anchors) via `scripts/capture-core.ts` `buildSidecar` (import it and diff against the file: must be byte-identical to `formatSidecar(buildSidecar(timeline))`). Spot-check anchor windows (visible/hidden frames) and pointer windows against the PRT deviation file.
4. (c) Decode frames with ffmpeg (`ffmpeg -v error -i <mp4> -vf "select=eq(n\,<N>)" -vframes 1 /tmp/f2cap-<clip>/f<N>.png`) and VIEW them (the `read` tool decodes PNG images inline; for a faithful view of a 2560×1440 frame read the full PNG, for boundary scans a 1280×720 downscale is fine). View: first frame, last frame, every storyboard-entry boundary (first frame of each entry and the frame before), every SFX frame, representative action frames. Check exact strings, geometry, privacy, cyan only where allowed, no banned word, no disclosure tag, no clipped or overflowing text, nothing essential below y 1200 (of 1440) unless the PRT note says otherwise. Use ffmpeg `-vf "select=eq(n\,A)+eq(n\,B)…"` to extract several frames in one pass.
5. (d) Determinism: run a second capture into a scratch dir with a one-off script: `bun -e "import { capture } from './scripts/capture-core'; const r = await capture({ cut: 'film2', clip: '<clip>', outDir: '/tmp/f2cap-<clip>/second' }); console.log(r.mp4)"` (writes `/tmp/f2cap-<clip>/second/film2/<clip>.mp4|json`, never the repo clips). Compare the two sidecars byte-for-byte (`cmp`), and compare per-frame hashes of the two decoded streams (`ffmpeg -v error -i <mp4> -f framemd5 -` for both, diff; or `-f hash -hash sha256` per file as a quick check first). Report any difference with the first differing frame. For `f2-n2-work` also compare frame 82 across the two captures (the PRT-07 PNG flake that PRT-08 could not reproduce) and report.
6. (e) Write `work/F2-CAP-<id>-report.md`: probe output, sidecar checks, frames viewed with verdicts (frame, what was seen, verdict), anchor table (name, visible window, example rect), determinism result, deviations. Return DEFECTS FIRST in the final message (file:line, frames, evidence, proposed fix), then the summary with paths and the sha256 of the mp4 and json.

## Clip-specific TRAPS (check each explicitly)
- N2: no fabricated amounts or tags; skeleton line bars are intended; `$6,240.00` only as in the email and card totals.
- N3: consent precedes observation; mask has no characters and no value behind it; six excluded classes only.
- N5: 22/6/0 of 28 only, never the 34-case result; three apps (Gmail, NetSuite, Google Sheets); `Approved for Guidance` (f300) and the release `Approved` never share a screen.
- N6 detail: submit needs the prior Tier 3 authorization line (`Posting authorized for INV-48210`, `Recorded approval · Marcus Webb · Tier 3`); frame 719 is the exact seam state: retain its decoded PNG at `/tmp/f2cap-f2-n6-agent-detail/f719.png` and report its sha256.
- N6 wall: counters never double-count INV-48213; INV-48213's tile never shows `Observed Complete — Not Verified`; sidecar pointer hidden on every frame; tile 1 is the only non-cyan cursor (11 cyan, 1 ink); INV-48219 holds from f345; counters settle at f476 as 214 / 196 / 15 / 2; badge slot x372–512 y72–104 is empty (stage fills it later).
- N7: ring cyan f0–179 only; tally `196 + 15 + 2 + 1 = 214 invoices` from f435; operational hold adds no fifth bucket; also extract frame 179 to `/tmp/f2cap-f2-n7-verify/f179.png` (needed later by F2-NV-01 as `assets/clips/f2-n7-verify-f179.png`) and report its sha256.
- N8: INV-48231 total `$4,213.50`, never `$4,175.00` as a total; warning card whole on f150 (hidden f149); AP-RULE-017 not AP-RULE-009; no hold shown.
- N9: next-run INV-49301–49303 never counted in JOB-0118's 214; INC-0051; ring cyan f435–524 only; result line (28/6/0 of 34) only from f525; the stop message on every frame f150–f659; no `22 passed`/`of 28`.
- N11: no invented measured savings; `63` and `~6` only as in the model; stage card band y 170–330 (context labels sit behind it by design); no disclosure tag.

## Report format
Defects first, then: paths, probe output, sidecar identity/anchor evidence, frames viewed with verdicts, determinism result, checks and commands run, open questions.
