# KIT-05e notes (STG-14, STG-15, GAP-STG-H-impact / -url / -credit, GAP-STG-L-14)

Tempo: 30 fps, 120 BPM grid; scenes start on whole seconds. Kit owns no sound (tick-key, tick-click, pop-card, whoosh-short, slide-snap are HK / LK).

| Harness scene | Start / dur | Content |
|---|---|---|
| hk-impact | 158 / 3 | H-133 card rise 0-0.5; H-134 swap 1.0, links 1.0-1.5; H-135 swap 2.0, labels 2.0-2.3 |
| hk-end | 173 / 7 | H-148 wordmark .9 -> 1 (0-0.7); H-149 pill 180 -> 680 (1.0-1.5), caret 1.4; URL 19/13/4 at 2/3/4 s, 32 cps; credit 5.0-5.4; caret off 6.0; ends 180 |
| lk-intent | 72 / 5 | L-075 pill 320 -> 820 (0-0.7), focus 0.467; L-076 type 30 cps from 1.0 (84th at 3.767); send 3.8; L-079 card 4.0-4.7, rows 4.2 + 80 ms; camera 1 -> 1.05 (1.0-1.9) |
| lk-end | 172 / 8 | L-171 mark + letters (0-0.5); L-172 credit 1.0-1.5; L-173 pill 240 -> 620 (2.0-2.5), caret 2.0, one char per frame to 3.2; hold to 180 |
| qa-* | 20-60 / 100-117 | six state stills, reduced intent / end (both cuts), impact inventory form, next steps, closed launch mark, 34 guards |

Rebuild and QA:
1. `mkdir -p /tmp/kit05e && cd /tmp/kit05e && npm pack gsap@3.15.0 && tar xzf gsap-3.15.0.tgz`
2. `node demo/video/stage-kit/harness/build-endcard-harness.mjs --gsap /tmp/kit05e/package/dist/gsap.min.js`
3. In each `work/harness-endcard-{hackathon,launch}/`: `npx hyperframes history begin --who opus --label KIT-05e`, `lint`, `check --json` (0 errors), `preview --no-open --port 4795|4796 --foreground`.
4. Evaluate `harness/qa-endcard.js` in `http://localhost:<port>/api/projects/harness-endcard-<cut>/preview` at 1920x1080: hackathon 236/236, launch 101/101. A scene that fails to mount: read `window.__kitEndErrors`.
5. No earlier snippet touched (identity.html consumed unchanged); earlier QA not needed.
6. `node --test demo/video/stage-kit/sync.test.mjs` (10), `KIT_GSAP=... node --test demo/video/stage-kit/camera.test.mjs` (9).
7. Snapshots from the QA `stills` list; `--zoom "#hke-url-shell"`, `"#hke-credit-full"` at 179.967, `"#lki-intent-shell"` at 75.8, `"#lki-cand"` at 76.967, `"#lke-url-shell"` at 179.967.
8. `history end`, delete `work/harness-endcard-*` and snapshots, stop previews, close tabs.

Snapshot verdicts (2026-11-23): H-133 grid at 158.0, card rising 158.25, settled 158.5; H-134 cards at 159.0, links mid 159.25, drawn 159.5;
H-135 arrow drawing (head hidden until the line arrives) 160.15, settled 160.3; H-148 wordmark 173.0-173.967; pill 180 at 174.0, grown 174.5,
caret 174.4; empty at 175.0, prefixes 175.6 / 176.467 / 177.133 exact; credit fade 178.2, settled 178.4; final 179.967 no caret, URL and
credit legible at zoom. L-075 pill 72.0-72.7, caret 72.467; `R` at 73.0; `...invoices aga` 74.0; `...and stage` 75.0; two lines 75.767;
send filled 75.8; candidate 76.0-76.35; seven rows with question circle 76.83; launch final 179.967 open mark, credit, URL with stopped caret.

PENDING (other steps): LK-07 checks `clips/launch/lk-l7-create.mp4` (exists, anchor `intent`) against L-075-L-079 before mounting the pill (D1); H-077-H-079 product field from `hk-h4d-agent.mp4` (HK-09); SFX (HK / LK);
approved word timings (VO-03 / VO-04). The end-card mark stays open on both cuts (owner D11), so no L-142 records are needed here.
Owner-accepted risks (2026-11-23): H-133 headline 0.7 s of 1.5 s; H-153 credit 1.6 s of 3.0 s; L-079 last two rows 0.2-0.27 s (D18);
launch lockup 44 px left of the centred stack (D12).
