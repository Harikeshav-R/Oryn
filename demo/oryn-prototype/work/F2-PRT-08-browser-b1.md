# F2-PRT-08 browser audit: N2 and N3

## Table rows

| Clip | Frames checked | DOM/sidecar and digest mismatches | PNG hashes across seek orders | Theme and visual review | Result |
|---|---:|---|---|---|---|
| f2-n2-work | 480 forward, 480 reverse, 480 seeded shuffle | 0 sidecar mismatches; 0 digest mismatches | 51 boundary/spacing frames, 3 orders; 0 mismatches | Light all 480; dark seeks 186. Viewed light and dark f0, 120, 239, 240, 360, 479. No observed overflow or persistent contrast defect. | defect: favicon console error |
| f2-n3-observe | 540 forward, 540 reverse, 540 seeded shuffle | 0 sidecar mismatches; 0 digest mismatches | 50 boundary/spacing frames, 3 orders; 0 mismatches | Light all 540; dark seeks 208. Viewed light and dark f0, 120, 240, 360, 539. No observed overflow or persistent contrast defect. | defect: favicon console error |

DOM/sidecar comparison uses `compareFrame` on every forward frame. Digests compare all three seek orders. PNG comparisons wait for `document.fonts.ready` and two animation frames. The shuffle uses an LCG seeded 20261206. Boundary samples include timeline event frames and adjacent frames, cursor end frames, storyboard/SFX/highlight boundaries and 12 evenly spaced frames. Visible text, aria-label, title and alt scans found no banned words on either clip; computed-color scans found no cyan on any light frame. The product wrapper computed transform and scale were `none` on all light frames. Dark mode was set on the surface wrapper after each seek; visual findings are limited to the viewed screenshots, not an automated contrast audit. Transitional fades at f120 and f240 are intentionally faint.

## Defects

- Capture page, both clips: Chrome console reports `Failed to load resource: the server responded with a status of 404 (Not Found)`. A separate response listener identified `http://localhost:5211/favicon.ico` as the failed request. Owner: application HTML/static asset configuration. This occurs at page load, before clip-specific frames. Supply a favicon or explicitly declare an available icon. No blocked requests or page errors were observed.

## N2 f82 flake re-measure

Two independent Chrome launches, ten captures per variant per launch. Before each capture seek f0 then f82. Settled captures wait for `document.fonts.ready` and two animation frames; unsettled captures have no additional settle wait after `seek` (the capture API itself waits for fonts). Each page called `waitForFontsAndApi` before loading the timeline.

| Page | Variant | SHA-256 histogram |
|---|---|---|
| 1 | settled | `0acf6f5b82428edb40a25b3689152d256e795455aeac136d92d7032971c40eb4`: 10 |
| 1 | unsettled | `0acf6f5b82428edb40a25b3689152d256e795455aeac136d92d7032971c40eb4`: 10 |
| 2 | settled | `0acf6f5b82428edb40a25b3689152d256e795455aeac136d92d7032971c40eb4`: 10 |
| 2 | unsettled | `0acf6f5b82428edb40a25b3689152d256e795455aeac136d92d7032971c40eb4`: 10 |

No differing hashes, so no pixel-diff bounding box or cause could be established. This does not disprove the previously observed flake. Retain the existing F2-CAP-01 settled-paint and repeat-capture requirement.

## Commands run and results

- `bunx vite --port 5211 --strictPort` as isolated service `vite-b1`; stopped after audit and diagnostic.
- `bun run --tsconfig-override tsconfig.json /tmp/f2prt08-b1/audit.ts`: all seek and screenshot passes completed; raw results and PNGs under `/tmp/f2prt08-b1/`.
- Pillow contact sheets viewed for both clips and themes; screenshot frames listed above.
- `bun run --tsconfig-override tsconfig.json /tmp/f2prt08-b1/error.ts`: identified 404 `/favicon.ico`.
