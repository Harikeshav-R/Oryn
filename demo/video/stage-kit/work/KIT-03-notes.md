# KIT-03 notes (captions, lower-thirds and type, 2026-11-22)

Kit files: `snippets/type.html` (STG-04, STG-05, STG-16 presenter block, FRT-06 host), `harness/build-type-harness.mjs`, `harness/qa-type.js`, `harness/shoot-guide.html` (STG-16 framing and slate). Deviations: `work/KIT-03-deviations.md`.
Tempo: 30 fps, 180 s films (frames 0-5399), storyboard entry times; type-on 28-34 chars/s or the storyboard window (D2).

## Harness (disposable, not film scenes; absolute start + duration)
| Cut | Scenes |
|---|---|
| hackathon | `hk-hook` 0+10 (H-001-H-005, slots H1-A / H1-B, camera 1 -> 1.06 at 4 s), `hk-intro` 10+12 (H-006-H-011 captions), `hk-stage` 22+4 (H-012-H-013), `qa-credit` 30+4 (credit + reduced lower-third, QA only), `hk-close` 169+11 (H-144-H-154, slot H5-A) |
| launch | `lk-hook` 0+10.5 (L-001-L-009, slots L1-A / L1-B), `qa-variants` 60+10 (scramble, mask test, reduced motion, variable override; QA only), `lk-stop` 96+1 (L-099), `lk-unknown` 118+1 (L-121), `lk-close` 164+16 (L-167-L-176, slot L12-A) |

## Rebuild and QA
```
cd /tmp && npm pack gsap@3.15.0 && tar xzf gsap-3.15.0.tgz          # local GSAP, never a CDN
node demo/video/stage-kit/harness/build-type-harness.mjs --gsap /tmp/package/dist/gsap.min.js
cd demo/video/stage-kit/work/harness-type-<cut> && npx hyperframes lint && npx hyperframes check --json
npx hyperframes preview --no-open --port 3412   # launch: 3413
```
- Evaluate `harness/qa-type.js` in `http://localhost:<port>/api/projects/harness-type-<cut>/preview` (hackathon 48/48, launch 52/52 on 2026-11-22).
- Frame-exact preview: `editor.html` is copied into each harness project (KIT-02 D1).
- Shoot guide: open `harness/shoot-guide.html?mode=guide&cut=<cut>`, `?mode=slate&take=H1-A&n=1`, `?mode=check&src=<take file>`.

## Readability limited by storyboard windows (check `line_unread`; owner: windows stand, D19)
L-004 `from your people,` 0.92 s on screen (needs about 1.4 s); L-099 `STOPPING CAN BE CORRECT` 1.0 s (about 1.7 s); L-121 `UNKNOWN ≠ COMPLETE` 1.0 s; H-147 `HUMAN CONTROL` 1.0 s before the H-148 cut. H-146 / L-169 "last line" findings are harness artefacts (the end card is another step).

## PENDING (not passed)
- STG-04 "footage and VO are the presenter's own", "face unobscured" on real footage: SHOOT-02 records, SHOOT-04 ingests; VO-01 / VO-02 record the voice.
- STG-16 "face and left overlay space clear", "matching hook/close light", "audio intelligible": SHOOT-02 / SHOOT-04. "Slate never in final cut": structurally enforced (slate only in the harness page); confirm at final assembly.
- FRT-06 "all spoken words match audio", "UTF-8 SRT/VTT align to final cut": VO-03 / VO-04 transcription and the final edit. "No subtitle covers important evidence": each HK / LK scene (strip is fixed; scenes reframe).

## Risks
- Snippet scenes must copy fonts.css, the stage.html style block (lower-third uses `.kit-card`) and this style block.
- Harness output (`work/harness-type-*`) is deleted after QA; never commit it.
