# F2-PRT-08 browser audit: wall and verification

## Per-clip results

| Clip | Frames checked | DOM/sidecar mismatches | Seek digest and PNG hashes | Theme passes and frames viewed | Verdict |
|---|---:|---:|---|---|---|
| `f2-n6-agent-wall` | 720 light; 242 dark | 0 light; dark screenshot/geometry sampling found no mismatch | 720 forward, reverse and seeded-LCG shuffled digests agree; 47 boundary and distributed PNGs agree across all three orders | Light and dark screenshots viewed at 0, 60, 180, 345, 476, 719; no observed overflow or contrast defect | defect: shared favicon 404 |
| `f2-n7-verify` | 540 light; 188 dark | 0 light; dark screenshot/geometry sampling found no mismatch | 540 forward, reverse and seeded-LCG shuffled digests agree; 56 boundary and distributed PNGs agree across all three orders | Light and dark screenshots viewed at 0, 180, 240, 360, 420, 435; no observed overflow or contrast defect | defect: light ring color and shared favicon 404 |

`compareFrame` used its 1 px anchor and 0.1 px pointer tolerances. Dark wrapper was set after seeking; geometry comparison used the seek report before the override, so dark geometry itself was not independently remeasured. Dark screenshots were examined for legibility. Screenshots were 1280×720 CSS pixels at DPR 2; screenshot sheets and original PNGs are in `/tmp/f2prt08-b3/`.

## Table rows

| # | Invariant | Source | Clip and frames | Evidence | Result | Fix or owner step |
|---|---|---|---|---|---|---|
| 1, 2, 5 | Wall counters and status | PRT-03 deviations 5–6 | wall 0–719 | Tile 4 never contains `Observed Complete`; at 476 header reads Processed 214, Outcome Verified 196, Held 15, Escalated 2. | pass | — |
| 1, 2, 5 | Verification timing | PRT-04 deviations 4–7 | N7 239–435 | 239 shows INV-48210 verified; 240 shows INV-48213, no bill record, `Observed Complete — Not Verified`; 360 shows `Held`; 434 has em dashes, 435 has `196 + 15 + 2 + 1 = 214 invoices`. Text fades at entry frames. | pass | — |
| 11 | Banned words | context 11 | wall 0–719; N7 0–539 | Visible DOM text and aria-label/title/alt scan found no `prototype`, `mock`, or `fixture`. | pass | — |
| 12 | Detail-to-wall seam | PRT-03 deviation 12 | detail 719; wall 0 | Anchor rect `{x:48,y:128,width:284,height:142}`. DPR-2 tile crop compared with 1280×720 detail screenshot scaled uniformly by 284/1280 then cropped to 284×142: mean absolute RGB difference 2.569/255. Two PNG crops were viewed. | note | Pre-capture estimate only; F2-CAP-05 owns pixel-continuity gate. |
| 13 | Wall cursors | PRT-03 deviations 3, 9 | wall 0–719 | Sidecar pointer hidden and no `data-film-cursor` element on all 720 frames. Tile 1 has stopped non-cyan cursor on 720; tiles 2–12 each execute in cyan for 251–364 frames and turn non-cyan after stopping. No cyan outside cursor descendants, no stopped cyan, no executing cursor missing cyan. | pass | Tile 1 is only idle cursor in seam, not the only non-cyan cursor after other agents finish. |
| 13 | N7 ring | PRT-04 deviation 9; `src/styles/tokens.css:25-27,57-59` | N7 0–539 | Light ring computed RGB(11,125,142) on 0–179 and RGB(10,10,10) on 180–539. Dark ring computed RGB(47,216,255) on 0–179 and RGB(245,245,245) on 180–539. | defect | Light ring uses `--arc-mark`, not requested exact #2FD8FF. |
| 14 | Camera transforms | context 14 | wall 0–719; N7 0–539 | No N7 transforms. Wall has seam wrapper scale 0.221875 and local agent cursor SVG scales, including scale(1) and 0.42; no camera/product-layer scaling. | pass | Cursor SVG scales are local drawings, not camera transforms. |
| 15 | Browser errors | browser console and response events | both clips | No page errors or blocked requests; browser console reported missing `/favicon.ico` (HTTP 404). | defect | Provide favicon or suppress the browser's favicon request through the page. |

## Defects

1. `src/product/Film2Verify.tsx:92`, `src/styles/tokens.css:25-27`: light N7 ring is `#0B7D8E` on every frame 0–179, not the requested `#2FD8FF`. Dark ring is exact `#2FD8FF`. Resolve with owner because the darker light-theme token may be intentional for contrast.
2. Capture page requests `http://localhost:5213/favicon.ico`, which returns 404 and emits `Failed to load resource: the server responded with a status of 404 (Not Found)` in the browser console. Affects both clips on page load. Identify the app HTML/favicon owner and provide a valid icon or explicit data URL.

## Commands run and results

- `bunx vite --port 5213 --strictPort` as service `vite-b3`; stopped using `o2ctl services stop vite-b3` after each inspection.
- `bun run --tsconfig-override tsconfig.json /tmp/f2prt08-b3/audit.ts`: full light comparisons, three seek orders, sampled PNG hashes, DOM scans, dark screenshots, wall/detail PNGs.
- `bun run --tsconfig-override tsconfig.json /tmp/f2prt08-b3/cursors.ts`: all-frame wall cursor and cyan inspection.
- `bun run --tsconfig-override tsconfig.json /tmp/f2prt08-b3/ring.ts`: all-frame N7 exact cyan and browser response inspection; identified favicon 404.
- `bun run --tsconfig-override tsconfig.json /tmp/f2prt08-b3/colors.ts`: all-frame computed N7 ring colors in light and dark.
- `python3 /tmp/f2prt08-b3/images.py`: screenshot contact sheets and uniform-scale seam mean absolute difference.
- Initial `127.0.0.1` navigation failed because Vite bound `localhost`; subsequent runs used `localhost`. No capture script or product edits were run.
