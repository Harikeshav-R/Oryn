# F2-PRT-08 browser audit: N8 and N9

## Per-clip results

| Clip | Light frames / sidecar mismatches | Seek order and PNG hashes | Dark pass and screenshots viewed | Verdict |
|---|---|---|---|---|
| f2-n8-guide | 420 / 0 | All 420 DOM digests identical forward, reverse and seeded shuffle. PNG hashes matched across all three orders on 64 selected event, highlight, SFX and evenly spaced frames. | 176 dark seeks; viewed light and dark f0, 149, 150, 151, 161, 300, 360, 419. | defect: first total frame has low contrast; favicon 404. |
| f2-n9-heal | 660 / 0 | All 660 DOM digests identical forward, reverse and seeded shuffle. PNG hashes matched across all three orders on 90 selected event, highlight, SFX and evenly spaced frames. | 273 dark seeks; viewed light and dark f0, 150, 210, 300, 330, 435, 525, 540, 570, 600, 630, 659. | defect: first result frame has low contrast; literal `Reference No.` restriction differs from implemented incident/correction/repair screens; favicon 404. |

Screenshots were 2560×1440 pixels, from a 1280×720 CSS viewport at DPR 2. Dark was applied to the product wrapper after each seek. Screenshot review found no obvious clipping. Dark seeks were not a full per-frame contrast measurement.

## Invariant evidence

| # | Invariant | Source | Clip and frames | Evidence | Result | Fix or owner step |
|---|---|---|---|---|---|---|
| 1, 7 | Warning entry and bill arithmetic | `Film2Guide.tsx:121-134,170-190`; PRT-05 | N8 f0–419 | Warning f149 `display:none`; f150, f151, f161 `display:block`, inner opacity `1`, top `0px`; all four light PNGs inspected. Total DOM `—` f0–359 and `$4,213.50` f360–419; never `$4,175.00` in total. | defect | See first-frame contrast below. |
| 8 | Repair result | `Film2HealRepair.tsx:61-63` | N9 f0–659 | Exact `28 passed · 6 expected safe escalations · 0 failed` absent before f525, present f525–599; repair screen exits at f600. | defect | See first-frame contrast below. |
| 11 | Banned UI words and old field | `Film2HealForm.tsx:59-70` | N8 f0–419; N9 f0–659 | No visible text or visible element aria-label/title/alt contained prototype, mock or fixture. On form screens, `Reference No.` appears in rename callout and stop row, not old slot. Other screens also draw it; see defects. | defect | Resolve requested global restriction against PRT-06's form-only restriction. |
| 13 | Cyan | `agent-cursor.tsx:46-93`; `Film2HealRepair.tsx:65-68` | N8 f0–419; N9 f0–659 | N8 had no computed #2FD8FF. N9 cyan appeared only on executing agent arrow/pill f1–149 and f600–659 and regression ring f435–524. f0 cursor opacity is zero by documented fade. Initial scanner flagged the pill because it is a sibling of the arrow, but both belong to `[data-agent-cursor]`. | pass | None. |
| 14 | Product layer transform | `Film2Guide.tsx:218-221` | N8 f0–419; N9 f0–659 | Computed product-wrapper `transform` and `scale` were `none` on every light frame. Descendant transforms were not exhaustively checked. | note | Wrapper-only check; inspect descendants separately if required. |
| 15 | Sidecar, deterministic seeks and pointer identities | `scripts/capture-core.ts:326-362`; PRT-06 | N8 f0–419; N9 f0–659 | `compareFrame` passed every light frame. N9 pointer labels checked every frame: v1.0 agent f0–209, Priya f300–389, Marcus f540–599, v1.1 agent f600–659; no label outside windows. | pass | None. |

## Defects

1. **First-frame total contrast:** `src/product/Film2Guide.tsx:130` fades in the newly committed total. On dark f360, the viewed PNG shows `$4,213.50` barely legible against the bill card. The value is in DOM, but is not readily readable on the click frame. Make the value legible at f360 if the requirement is visible, rather than merely DOM-present, on the click.
2. **First-frame regression contrast:** `src/product/Film2HealRepair.tsx:62` applies `resultOpacity`; the viewed dark f525 PNG shows the exact result line very faint. Make the result legible on the ping frame if it must be readable then. PRT-06 records a first-frame fade, so this is a legibility finding against that existing decision, not a sidecar mismatch.
3. **Literal old-field restriction:** `src/product/Film2HealIncident.tsx:21,53` and `src/product/Film2HealRepair.tsx:41` display `Reference No.` in the incident explanation, correction old-field cell, and repair diff, respectively. The requested wording says it appears only in the callout and stop row; PRT-06 limits that rule to the form screen. Resolve the scope conflict before changing these screens; the correction and diff are intentional context in the existing design.
4. **Console error:** Chrome requested `http://localhost:5214/favicon.ico` and received HTTP 404, producing `Failed to load resource: the server responded with a status of 404 (Not Found)`. Add a valid favicon or explicit appropriate icon declaration if this capture-page console error must be eliminated. No page errors or blocked external requests were recorded.

## Commands run and results

- `bunx vite --port 5214 --strictPort` in named service `vite-b4`: ready. IPv4 `127.0.0.1` initially refused connection; the server accepted `localhost`.
- `bun run --tsconfig-override tsconfig.json /tmp/f2prt08-b4/audit.ts`: complete; measurements above. Uses `openPage`, `waitForFontsAndApi`, `loadInPage`, `seekInPage`, `compareFrame`, and `buildSidecar`.
- `bun run --tsconfig-override tsconfig.json /tmp/f2prt08-b4/target.ts`: checked N9 pointer labels and form references on every frame; identified favicon 404; no pointer or form-reference mismatches.
- Pillow generated scratch contact sheets in `/tmp/f2prt08-b4`; viewed both sheets and full-resolution light f149, f150, f151, f161 and dark N8 f360 / N9 f525.
- `o2ctl services stop vite-b4`: service stopped.
