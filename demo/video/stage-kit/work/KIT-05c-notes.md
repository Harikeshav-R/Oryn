# KIT-05c notes (STG-09 Bob frame, GAP-STG-H-handoff; H-048-H-056)

Tempo: 30 fps, 120 BPM grid; all clip edges on whole seconds. Kit owns no sound (HK-05: whoosh-short 0 ms H-048/H-055).

| Harness scene | Start / dur | Content |
|---|---|---|
| hk-bob | 73 / 8 | H-048-H-055: five real clips in the stage card, six camera moves, handoff, `Oryn` |
| hk-enroll | 81 / 1 | H-056: real SC02 frame 0 (KIT-05f zoom-through, FRT-01 cursor not built) |
| qa-reduced | 90 / 8 | reduced motion: cuts only, H-048 holds wide |
| qa-guards | 100 / 1 | 22 API refusals |

Rebuild and QA:
1. `mkdir -p /tmp/kit05c && cd /tmp/kit05c && npm pack gsap@3.15.0 && tar xzf gsap-3.15.0.tgz`
2. `node demo/video/stage-kit/harness/build-evidence-harness.mjs --gsap /tmp/kit05c/package/dist/gsap.min.js`
3. In `work/harness-evidence-hackathon/`: `npx hyperframes lint`, `check --json` (0 errors), `preview --no-open --port 4785 --foreground`.
4. Evaluate `harness/qa-evidence.js` in `http://localhost:4785/api/projects/harness-evidence-hackathon/preview` at 1920x1080: 62/62.
5. `npx hyperframes snapshot --no-end -o /tmp/... --at 73,...,81.967`; `--zoom "#hkb-bob-body"` at 77.7, 79.5.
6. Delete `work/harness-evidence-hackathon/` and the snapshots.

Private production slots (verbatim, demo/video/footage/bob-review-notes.md):
- BOB_CAPTURE `bob-enter.mov` (Bob Shell 2.1.0 welcome); BOB_BUILD `bob-code.mov` (BOB-09 prompt; verification only, no edit, no commit)
- BOB_REVIEW_REQUEST `bob-review.mov` 0-3 s; BOB_REVIEW_RESULT last 4.5 s; BOB_FINDING none
- BOB_OUTCOME no-findings decision, `Done · 2m 35s`; no edit, no commit
- BOB_PR_NAME `BOB-13: numeric and continuity audit fixes`; BOB_PR_URL https://github.com/Harikeshav-R/Oryn/pull/2
- BOB_REVIEW_SCOPE deterministic seeking and replay, separate consent, held Outcome Unknown, numeric consistency, authorization gates
- BOB_SESSION_DATE, BOB_TASK, BOB_ACTION: not recorded in the notes (unresolved)

Snapshot times (absolute): first readable PR frame 75.7; response 76.6; Summary/Done crop 77.7; outcome hold 79.5;
handoff 79.967 / 80.033 / 80.35 / 80.7 / 80.967; enrollment 81.033 / 81.967.

Owner decisions (2026-11-23, binding; deviations "Owner decisions"): height fit (D1), "review" VO at H-049 (D3), no on-screen
time-lapse tag (D4), Bob's error stays visible, never called verified (D5), facts off screen (D6), privacy strings accepted (D8), SC02 cursor kept (D10).
PENDING (other steps): H-056 zoom-through KIT-05f; cursor FRT-01 / HK-05; SFX HK-05; approved word timings VO-03.

Risks: terminal text is about 13 px per line at 1080p (D12); the H-053 aim leaves the left third bone (D9);
Bob's wrong "28" observation is on screen in H-051-H-054 (D5).
