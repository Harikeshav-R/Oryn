# VO-05 notes (2026-12-01): conform picture to narration

Tempo unchanged: 30 fps, 182 s = 5460 frames, 15 scene hosts 0/26 ... 159/23 on lane 1, `hk-captions` lane 2, `hk-vo` lane 6, `hk-music` and `hk-sfx` untouched. Full table of deltas: `VO-05-hackathon-conform.txt` (regenerate: `python3 work/VO-05-measure.py && python3 work/VO-05-conform-report.py`; the host rows before and after are saved in `VO-05-host-rows-before.json` and `-after.json`, extracted from `npx hyperframes timeline --json`). Per-entry speech vs slot: `VO-05-entry-deltas.json`.

## What changed
Only `compositions/hk-h1-intro.html`, through `work/build-hk01.mjs` (edit the builder, never the output): H-007 starts 1.0 s earlier (morph 11.0-11.6, wordmark letters 11.2, credit 11.6-12.0). Owner approved this after the first VO-05 report. Notes table row in `HK-01-notes.md` updated. No host `data-start` / `data-duration` changed, so no `timeline` receipt exists; six `--plan` receipts of the rejected host edits are in `VO-05-hackathon-receipts/`.

## Why no host moved
Five cuts carry a handoff inside the outgoing slot (26, 52, 82, 102, 133); every clip scene is a fixed-length capture that fills its slot; a block shift pushes the lead onto the next cut to the end of the film; hk-sfx and hk-music are separate stems timed to the picture. Details in section 4 of the conform file.

## Checks after the last edit
`lint` 0 errors / 32 warnings (unchanged). `check --json` ok (`VO-05-check.json`), 0 errors in runtime, layout, contrast, audio, craft (21 craft warnings, unchanged). `qa-hk01.js` (`VO-05-h1-qa.json`, run in the preview page): 0 seek mismatches on 54 animated elements, 0 cyan, 0 head-box hits, 0 strip hits, wordmark 181.47 px, O centre (579.66, 329.98). Snapshots 9.967-18.5 s (`work/vo05snap/`, git-ignored): no empty frame at 10.0, orbit holds to 11.0, morph 11.0-11.6, wordmark and credit settled 11.9. Audio stems and cue ledger: sha256 identical to before (music 58a0a609, sfx 9e0ab55c, guide fa32e95f).

## Risks
Narration still leads the picture by 0.2-0.7 s at 9 cuts and by up to 1.3 s late inside scenes (see pickups). Reading floor of `Governed agent` is 0.63 s in the WebKit QA run (0.87 s in the earlier Chrome run, floor 0.6 s).
