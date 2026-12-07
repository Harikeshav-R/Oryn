# KIT-04 notes (identity and lifecycle, 2026-11-22)

Kit files: `snippets/identity.html` (STG-02 orbit, wordmark, credit, chips; STG-03 lifecycle, overlay, microcards; FX-05 `kitVerifiedRingClose`), `harness/build-identity-harness.mjs`, `harness/qa-identity.js`. Deviations: `work/KIT-04-deviations.md`.
Tempo: 30 fps, 180 s films (frames 0-5399), storyboard entry times; close 0.4 s + hold 0.4 s + reopen 0.3 s.

## Harness (disposable, not film scenes; absolute start + duration)
| Cut | Scenes |
|---|---|
| hackathon | `hk-orbit` 10+2 (H-006), `hk-wordmark` 12+4 (H-007-H-008), `hk-chips` 16+4 (H-009-H-010), `qa-identity` 30+6 (QA: submitted vs verified vs reduced, API refusals, static closed variant), `hk-lifecycle` 52+10 (H-027-H-036, pairs -> singles), `hk-verified` 119+2 (H-094-H-095, readback marker) |
| launch | `lk-reveal` 21+10 (L-024-L-033), `qa-lifecycle` 40+8 (QA: 14 steps, executing flag), `qa-reduced` 50+4 (QA), `lk-l059`..`lk-l072` 56..69 +1 each (overlay, `lifecycle-label` host override), `lk-verified` 139+2 (L-142-L-143, 3/3 marker), `lk-one-system` 162+1 (L-165) |

## Rebuild and QA
```
cd /tmp && npm pack gsap@3.15.0 && tar xzf gsap-3.15.0.tgz          # local GSAP, never a CDN
node demo/video/stage-kit/harness/build-identity-harness.mjs --gsap /tmp/package/dist/gsap.min.js
cd demo/video/stage-kit/work/harness-identity-<cut> && npx hyperframes lint && npx hyperframes check --json
npx hyperframes preview --no-open --port 3414   # launch: 3415
```
- Evaluate `harness/qa-identity.js` in `http://localhost:<port>/api/projects/harness-identity-<cut>/preview` at a 1920x1080 viewport (2026-11-22: hackathon 71/71, launch 219/219).
- Per frame it asserts: ring gaps open outside the verified close window, node never in the gap, at most one cyan element and only the executing node inside its window, at most one current node, chip labels gone before outlines overlap, no identity text in the subtitle band [128,630,1024,58]; then forward, reverse and 300 seeded random seeks.
- Frame-exact preview: copy `harness/editor.html` into the harness project (KIT-02 D1).

## PENDING (not passed)
- FX-05 "call only at a visibly verified readback": the H-094 SC22 readback and the L-142 SC29 3/3 cohort records come from the product clips (BOB-09 / BOB-10 capture, BOB-03d sidecars); verified in HK-xx / LK-xx scenes that mount them. The harness proves the gate and timing against labelled markers only.
- STG-03 "Part B state remains authoritative": per-scene steps must be read from the scene's product clip and its sidecar (HK/LK).
- GAP-STG-L-09 micro-compositions and H-028-H-035 artifacts: HK-02 / LK-04 scenes (D18).

## Risks
- A scene that skips `kitLifecycleSetup` or calls helpers out of time order throws at build: intended.
- Camera at 1.2 crops far lifecycle labels and cards; frame each HK-02 entry from its own snapshots.
- Harness output (`work/harness-identity-*`) is deleted after QA; never commit it.
