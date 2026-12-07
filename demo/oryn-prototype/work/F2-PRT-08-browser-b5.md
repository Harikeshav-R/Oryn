# F2-PRT-08 browser b5 audit

## Clip results

| Clip | Frames checked | Sidecar mismatches | Order and PNG hashes | Theme passes and frames viewed | Verdict |
|---|---|---|---|---|---|
| f2-n11-value | Light f0–179 in forward, reverse and seeded-LCG shuffled order; dark f0–179 every third frame plus boundary/sample frames (87 frames) | 0 across all three light orders | 180/180 DOM digests identical across orders; 42/42 sampled frame PNG SHA-256 hashes identical across all three orders, including f0, f59–60, f119–120 and f179 | Viewed light and dark f0, 59, 60, 90, 119, 120, 150 and 179; no visible overflow or persistent contrast defect. Transitions at f60 and f120 intentionally begin at 0.125 opacity. | defect: stage-band content and favicon 404 below |

## Table rows

| # | invariant | source | clip and frames | evidence | result | fix or owner step |
|---|---|---|---|---|---|---|
| 1, 16 | Entry, SFX and anchor boundaries | storyboard S-1101; `src/product/film2-value-model.ts:9–16` | N11 f0, 59–60, 119–120, 179 | `63` present from f0; exact headline and `~6` appear f60; `Every posted bill checked` appears f120; anchors match sidecar throughout. | pass | — |
| 11 | Banned visible words | shared context | N11 light f0–179 | No `prototype`, `mock` or `fixture` in visible DOM text, aria-label, title or alt. | pass | — |
| 13, 14 | Cyan and camera transforms | shared context | N11 light f0–179 | No computed cyan in scanned visible element text/background/borders/fill/stroke; product section and wrapper computed transform and scale are `none`. | pass | — |
| 15 | Sidecar and seek determinism | `scripts/capture-core.ts:326–362` | N11 light f0–179 | `compareFrame` returned no mismatches in all three orders; no digest differences; 42 boundary/evenly spaced PNG comparisons matched. | pass | — |
| — | N11 layout and stage band | `src/product/film2-value-layout.ts:15–25`; PRT-07 deviation 12 | N11 light and dark f0–179 | Headline element top 336; manual/review anchor boxes top 392; figure spans top 409 and computed size 56px; readback box top 524. Context labels lie at top 181 within requested empty y170–330 band. | defect | `src/product/film2-value-layout.ts:16`, `src/product/Film2Value.tsx:20–23` |
| — | Browser diagnostics | Capture page | N11 startup | One console error: HTTP 404 for `/favicon.ico`. No page errors or blocked requests. | defect | Capture app document/favicon owner |

## Defects

1. `src/product/film2-value-layout.ts:16` and `src/product/Film2Value.tsx:20–23`, f0–179: `420 invoices a week`, `9 min each`, and `Matched by hand` have DOM top y181, inside the requested product-content-free stage-card band y170–330. PRT-07 describes this context as lying *under* the stage card, so the current layout is intentional there but does not satisfy this audit's explicit empty-band criterion. Reconcile the requirement or relocate/remove the underlying product content without affecting required anchors.
2. Capture page startup: Chrome logs `Failed to load resource: the server responded with a status of 404 (Not Found)` for `http://localhost:5215/favicon.ico`. Supply an existing favicon or an explicit appropriate icon declaration in the app document. No other console errors, page errors or blocked requests observed.

## Commands run and results

- `bunx vite --port 5215 --strictPort` — isolated `vite-b5` server ready.
- `bun run --tsconfig-override tsconfig.json /tmp/f2prt08-b5/audit.ts` — N11 browser audit; results in `/tmp/f2prt08-b5/results.json`; 16 screenshots and contact sheet under `/tmp/f2prt08-b5/`.
- `bun run --tsconfig-override tsconfig.json /tmp/f2prt08-b5/network.ts` — identified console 404 as `/favicon.ico`.
- Screenshot contact sheet and full-resolution f179 light/dark PNGs viewed. Theme overrides applied directly to the surface wrapper after each seek; capture timeline itself resolves to light.
- Optional cross-clip sweep not performed; each clip has its own assigned browser auditor.
