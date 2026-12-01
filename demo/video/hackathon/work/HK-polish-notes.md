# HK-polish notes (2026-11-30)

Tempo unchanged: 30 fps, 182 s = 5460 frames, 15 hosts on graphics lane 1 (0/26, 26/26, 52/10, 62/11, 73/9, 82/6, 88/7, 95/7, 102/7, 109/8, 117/5, 122/11, 133/14, 147/12, 159/23), captions host lane 2, root timeline empty. `index.html`, every capture, still, take, sidecar and the kit snippets are untouched. `timeline --json` rows (ids, absStart, absEnd) are identical before and after.

## What changed (only generated scenes, through their builders)
| Scene / builder | Change |
|---|---|
| hk-h1-intro / build-hk01 | `kitOrbitAssemble` starts at 299/30 (one frame early, inside the hidden layer): 10.0 carries the first ring instead of an empty bone frame |
| hk-h3b-ai / build-hk04 | scene copy of the kit script starts the device card at opacity .35 (was 0): 62.0 carries the card; fade to 1 over 200 ms unchanged |
| hk-h5-close / build-hk14 | scene copy of the end-card script starts the H-133 card at opacity .35 (setup hold and rise together): 159.0 carries the card |
| hk-h5-close / build-hk14 | challenge credit fade-in 21.0 -> 20.2 s local (film 180.0 -> 179.2); credit 13 -> 16 px authored (19.5 -> 24 px); credit line-height 22 px |
| hk-h5-close / build-hk14 | Ardent source line 12 -> 19 px authored (18 -> 28.5 px delivered), 10 px higher (top 278) |
| hk-h2-problem / build-hk02 | Ardent caption 14 -> 19 px and source 12 -> 19 px authored (21/18 -> 28.5 px), 10 px higher; `data-hold` on the stat card (H-020 is static by the storyboard) |

## Checks after the last edit
`npx hyperframes lint`: 0 errors / 31 warnings (unchanged). `check --json` (`work/HK-polish-check.json`): ok, runtime 0, layout 0, motion 0, contrast 0 (3/3 samples), audio 0, craft 0 errors / 21 warnings. Scene QA (`work/qa-hk01.js`, `-02`, `-04`, `-14` in the preview page): 0 seek mismatches on 54 / 81 / 38 / 86 animated elements, 0 cyan, 0 caption-strip hits. Preview `http://127.0.0.1:3002/api/projects/hackathon/preview` answers 200.

## New measurements (work only, never mounted)
`work/qa-polish-reading.js` (every frame of every slot; raw `work/HK-polish-reading-raw.json`; report `work/HK-polish-reading.md`), `work/HK-polish-transitions.json` (scene schedules in film time), DOM text contrast (161 samples, minimum 10.55:1 on solid grounds; the H-001-H-005 type over footage stays at the HK-01 6.09:1 worst case), font faces (10 of 10 loaded, no unloaded weight in any scene), cyan scan of 183 frames at every x.5 s (cyan only at 117.5-120.5 agent run and 142.5 regression ring, plus the recorded 40-px Slack tab logo).

## Risks / open items
Hold conflicts that need a human decision are in `HK-polish-deviations.md` (H-133, H-138, H-143, H-064, H-025 stands). Rebuild with `node work/build-hkNN.mjs`; the three first-frame patches and the credit patch throw if a kit line moves.
