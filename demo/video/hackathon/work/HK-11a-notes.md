# HK-11a notes (2026-11-30): H4 agent run on INV-48210, H-091A-H-091D

Tempo: 30 fps. Scene-local 0-5 s (150 frames) = film 117.0-122.0. Host `hk-h4f0-agent-run` 117/5 (root clip var `clip-h4f0-agent-run`). No audio, no captions (HK-00 D2).
Generated: `node work/build-hk11a.mjs` writes `compositions/hk-h4f0-agent-run.html` from `assets/kit/snippets/` (stage style and script only). Edit the builder, not the output.
Media: capture `assets/clips/hackathon/hk-h4f0-agent-run.{mp4,json}`, byte-identical to `../clips/hackathon/` (sha256 cf95dfdd… / 2fc4e201…; 150 frames, 2560x1440, 30/1, no audio). `#hk-h4f0-agent-run-clip`: data-start 0, duration 5, media-start 0, full frame, muted playsinline.
Owner decisions 2026-11-30: show the agent doing the Gmail -> NetSuite work on one invoice before the eleven-invoice job; VO "The agent reads, fills, matches, and submits." (one verb per entry); PO-1031 total $6,240.00 added to fixtures; film runs 3:01 (+1 s); H-126/127/128/131 cut.

| Film | Entry | Clip frames (recorded UI) | Camera |
|---|---|---|---|
| 117.0-118.0 | H-091A Read | f0 Gmail INV-48210, agent bar `Running` + chips; agent pointer (220,250) to attachment, press f12; document f15-19; total outline f22; chip 1 f27 | wide (hard cut in from H-091) |
| 118.0-119.0 | H-091B Fill | f30 hard cut to NetSuite Vendor Bill; `INV-48210` typed f33-44, `$6,240.00` f45-57; chip 2 f57 | wide |
| 119.0-120.0 | H-091C Match | Match purchase order press f66; PO-1031 panel f69-74, `Matched` f75; chip 3 f78; pointer to Submit bill f78-92 | wide |
| 120.0-122.0 | H-091D Submit | Submit bill press f93; `Submitted · Not yet verified` (open ring, neutral) f96; chip 4 and bar `Stopped` f99; pointer fades f99-104, hidden f105-149 | wide; H-092 continues at 122.0 |

Capture cyan: f0-98 (running dot, agent pointer ring); 0 px from f99. The scene paints none.
Builder guards: 7 BEATS (presses f12/f66/f93, anchors, no pointer f105-149), relied anchors clear of the caption strip, 3 presses outside the strip.
Checks: `npx hyperframes lint` 0 errors, 23 warnings elsewhere (none for HK-11a); `check --json` ok, 0 errors. QA `work/qa-hk11a.js` (preview): 150 frames forward, reverse and 300 seeded seeks, 0 mismatches, 0 animated, full-frame pose throughout, no scene-painted text, pointer, cyan, filter or shadow. Media readyState could not be verified (same preview-iframe limit as HK-11); currentTime = scene time at every sampled seek.
Snapshots (WebKit, 117.0, 117.4, 117.967, 118.033, 119.2, 120.5, 120.9, 121.967): hard cut at 118.0 clean, bar and chips legible, status text clear of the strip, no cyan after f98.
