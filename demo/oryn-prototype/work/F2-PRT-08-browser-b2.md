# Browser b2 audit

## Per-clip results

| Clip | Frames checked | DOM/sidecar mismatches | Seek digest and PNG hash results | Theme passes and frames viewed | Result |
|---|---:|---:|---|---|---|
| f2-n5-learn | 840 light; 294 dark samples | 0 | All 840 forward, reverse and seeded LCG shuffled DOM digests equal. 42 PNG frames matched in three seek orders, including 37 main boundary/evenly spaced picks and f1–f5 supplemental. | Light and wrapper-forced dark viewed at f0, 180, 300, 450, 569, 720; no sustained contrast or overflow defect observed. | defect: favicon console error below |
| f2-n6-agent-detail | 720 light; 253 dark samples | 0 | All 720 forward, reverse and seeded LCG shuffled DOM digests equal. 42 PNG frames matched in three seek orders, including 36 main picks and f1, 2, 3, 210, 300, 630 supplemental. | Light and wrapper-forced dark viewed at f0, 90, 303, 360, 450, 719; no sustained contrast or overflow defect observed. | defect: favicon console error below |

## Table rows

| # | invariant | source | clip and frames | evidence | result | fix or owner step |
|---|---|---|---|---|---|---|
| 8 | Simulation timing | `Film2LearnRun.tsx:33-34,52`; PRT-07 | N5 f0–839 | Ring state is cyan exactly f480–569; result line absent before f570. | pass | — |
| 10 | Recorded posting authority | `Film2AgentDetail.tsx`; PRT-02 | N6 detail f303, f719 | Log displays `Posting authorized for INV-48210` and `Recorded approval · Marcus Webb · Tier 3`; viewed f303 and f719. | pass | — |
| 11 | Banned visible words | PRT-08 context | Both clips, every light frame; dark samples | No visible text, aria-label, title or alt matched prototype/mock/fixture. | pass | — |
| 12 | Seam source frame | PRT-02 | N6 detail f719 | Viewed idle ink cursor and neutral submit hover outline. PNG `/tmp/f2prt08-b2/f2-n6-agent-detail-light-719.png`, SHA-256 `7b03a3804f83f62f77d368644f80f6882c5925c19ee8280a9b639bd468cbebc5`. | pass | Wall comparison belongs to wall auditor. |
| 13 | Cyan windows | PRT-08 context | Both clips, every light frame | No computed `rgb(47, 216, 255)` outside allowed N5 f480–569 or detail running f0–569. | pass | — |
| 14 | Product layer transform | PRT-08 context | Both clips, every light frame | Computed transform and scale on surface wrapper and product screen were `none`. | pass | — |
| 15 | Sidecar and determinism | `scripts/capture-core.ts:326-362` | Both clips, every light frame | `compareFrame`: zero errors, including anchor geometry, hidden states, pointer and decoded assets. All digest orders matched. | pass | — |

## Defects

- **Capture page console error, both clips, page load before f0:** browser requests `http://localhost:5212/favicon.ico`; Vite returns HTTP 404 and Chrome logs `Failed to load resource: the server responded with a status of 404 (Not Found)`. Owner: capture page HTML/favicon configuration. Provide a valid favicon or an explicit suitable icon declaration. No page errors or blocked requests occurred.

## Commands run and results

- `bunx vite --port 5212 --strictPort` as service `vite-b2`: ready.
- `bun run --tsconfig-override tsconfig.json /tmp/f2prt08-b2/audit.ts`: both clip checks completed; counts above. First attempt against `127.0.0.1` failed because Vite listened on localhost; rerun used localhost.
- `bun run --tsconfig-override tsconfig.json /tmp/f2prt08-b2/extra.ts`: favicon 404 identified; supplemental PNG hashes had zero mismatches. An initial scratch-script syntax error was corrected before this run.
- `shasum -a 256 /tmp/f2prt08-b2/f2-n6-agent-detail-light-719.png`: hash above.
- Screenshots are DPR 2 (2560×1440); dark theme applied to the product surface wrapper after each seek. Frame 180 N5 and frame 720 release are intentional fade-in starts, not persistent legibility defects.
