# KIT-05a notes (statistics and failure visuals, 2026-11-22)

Kit files: `snippets/diagrams.html` (STG-06 roles, stat, stat-exception, why, investigation; STG-07 failure-click, failure-mismatch, failure-path, failure-doc, failure-status), `harness/build-diagrams-harness.mjs`, `harness/qa-diagrams.js`. Deviations: `work/KIT-05a-deviations.md` (owner decisions D22: no H-021 click, `Result not verified` labels, no triangle, Gartner omitted, storyboard reading windows, 12 px sources).
Tempo: 30 fps, 180 s hackathon film (frames 0-5399), storyboard entry times, 2 s entries.

## Harness (disposable, not film scenes; absolute start + duration)
| Scene | Start+dur | Entries |
|---|---|---|
| `hk-roles` | 32+2 | H-017 roles rise 10 px / 0.5 s / 80 ms, slips |
| `hk-stat` | 34+6 | H-018 cost alone, H-019 broaden (2.0-2.7), H-020 hold |
| `hk-failure` | 40+4 | H-021 checks 0.1-0.5 (result side static), H-022 cut at 2.0, connector 2.0-2.5, camera 1 -> 1.1 2.0-3.1 |
| `hk-doc` | 44+4 | H-023 v1, wipe slot 0-0.6 (KIT-05f), v2, fee 0.6-0.9; H-024 recede + path 2.0-2.6, label 2.6-2.8 |
| `hk-why` | 48+4 | H-025 Why? + McKinsey, crop slots drift 30 px / 0.7 s; H-026 cut at 2.0, crops 1 -> .15 / 0.6 s |
| `qa-variants` | 60+6 | QA: H-012, L-017, L-018, L-022, labelled mismatch |
| `qa-reduced` | 70+3 | QA: reduced motion |
| `qa-guards` | 75+1 | QA: ten API refusals |
| `hk-exception` | 163+1 | H-138 card .96 -> 1 / 0.5 s |

## Rebuild and QA
```
mkdir -p /tmp/kit05a && cd /tmp/kit05a && npm pack gsap@3.15.0 && tar xzf gsap-3.15.0.tgz   # local GSAP, never a CDN
node demo/video/stage-kit/harness/build-diagrams-harness.mjs --gsap /tmp/kit05a/package/dist/gsap.min.js
cd demo/video/stage-kit/work/harness-diagrams-hackathon && npx hyperframes lint && npx hyperframes check --json
npx hyperframes preview --no-open --port 3416
```
- Evaluate `harness/qa-diagrams.js` in `http://localhost:3416/api/projects/harness-diagrams-hackathon/preview` at 1920x1080 (2026-11-22: 84/84; `reading` lists every settled line's hold).
- Per frame: no cyan, no diagram text in the subtitle band [128,630,1024,58], reading holds; then reverse + 300 seeded random seeks reproduce. Static: exact copy, geometry boxes, fonts, shadows only on stage cards, result side untouched by the check tweens.
- Snapshots read 2026-11-22: entries' first/last frames, ±1 frame at every cut, mid-transitions 36.25 / 42.25 / 44.75 / 46.15 / 50.3, zooms of the stat card and the McKinsey line.

## PENDING (not passed)
- GAP-STG-H-sources "every displayed source is verified": Gartner wording needs a primary-source check (then `data-kit-gartner="verified"` + source URL); GAP-STG-H-stat / STG-06 Ardent wording to be checked against the cited article before publication.
- H-025/H-026 crops: APP-01 / APP-03 / APP-07 product crops (BOB-05 captures) mounted by HK-02.
- H-023 paper wipe: FX-02 (KIT-05f); Kestrel values: APP-02 fixture in the HK-02 scene.
- L-022 hatch sweep: FX-04 (KIT-05d). H-138 mount: HK-14.

## Risks
- Helpers called out of time order or twice on one element/property throw at build: intended.
- `kitStatBuild` splits `stat-cost` on " / "; another value without it renders whole in the 358 px column (QA checks fit).
- Harness output (`work/harness-diagrams-*`) is deleted after QA; never commit it.
