# HK-assemble deviation register (2026-11-30)

For HK-polish, VO-03 / VO-05, AUD-01, QA-01 and anyone re-running a `work/build-hk*.mjs` builder. Read with `HK-assemble-notes.md`.

## D1. Browser address bars show real-looking service addresses (owner decision; recaptured)
The six APP-11 tabs showed fictional `.example` hosts. They now show Chrome-style address text (no scheme) on the real service hosts with invented identifiers. Source of truth: `demo/oryn-prototype/src/product/desktop-data.ts` (`address` for the bar, `host` for in-page headers such as HubSpot's and Zoom's), pinned by `desktop.test.tsx`.

| Tab | Address bar |
|---|---|
| Gmail | `mail.google.com/mail/u/0/#inbox` |
| NetSuite | `tstdrv2318604.app.netsuite.com/app/center/card.nl` |
| AP Exceptions Tracker | `docs.google.com/spreadsheets/d/1k3PvQe7ZtB9aXn0YwLrJ4uMcD8hGsF2oIiNqT5yRbVxA/edit` |
| Slack | `calder-vance.slack.com/archives/C05AP3SCL8` |
| Zoom | `calder-vance.zoom.us/j/84217305596` |
| HubSpot | `app.hubspot.com/contacts/24816035/deal/3190472615` |

The identifiers are invented (NetSuite's `tstdrv` is its test-drive account form). Nothing is fetched. Never show a real account address. The longest address (Sheets) fits the 700 px field without truncation (checked on frames).

## D2. What was recaptured, what was not
`bun run scripts/capture.ts` re-ran for all 18 clips (reverse-seek checks passed). Sidecars are byte-identical for all 18 (anchors and pointer paths did not move). A clip was kept only if its decoded frames changed:
- Hackathon, changed and copied into `assets/clips/hackathon/`: `hk-h2-problem`, `hk-h4a-enroll`, `hk-h4b-observe`, `hk-h4f0-agent-run`, `hk-h4f-job`, `hk-h4g-heal`, `hk-h4h-breadth`. Unchanged and restored from git: `hk-h4c-playbook`, `hk-h4d-agent`, `hk-h4e-simulate`.
- Launch (not built yet), changed: `lk-l2-chaos`, `lk-l4-privacy`, `lk-l5-observe`, `lk-l9-run`, `lk-l10-heal`, `lk-l11-breadth` in `demo/video/clips/launch/`. Unchanged and restored: `lk-l6-discover`, `lk-l7-create`, `lk-l8-simulate`. LK-00 must copy the launch clips from there and re-pin them.
- New MP4 sha256 (first 16): h2-problem `23c863bf095ff1f4`, h4a-enroll `1b52a675ee2ecf69`, h4b-observe `ad52c28d966ee5b7`, h4f0-agent-run `403be3e9558b5f0a`, h4f-job `fa280427eb08a0a6`, h4g-heal `08d7316d844676df`, h4h-breadth `a0a617c3280a0b11`; launch l2 `393976b7591e2c44`, l4 `e8128536dafca790`, l5 `3922cb3897a8201a`, l9 `c5df03a1eeaa7420`, l10 `ed416276a7e04a35`, l11 `fa6fc1e1ee97e2f4`. Full hashes are in `build-hk06/11/11a/12/13.mjs` and `hk14-pins.json`.
- x264 allocates bits across the whole clip, so a changed address bar also shifts compression noise in other frames (for example `hk-h4f-job` f299 is visually identical but not byte-identical). Stills were handled as follows: `hk-h2-problem-f0.png` and `-f149.png` (they show the address bar) were re-extracted and replaced; `hk-h4f-job-f299.png` was re-extracted and replaced (`hk14-pins.json` updated); `hk-h4f-job-f266.png`, `hk-h4h-breadth-f390.png`, `hk-h4g-heal-f350.png`, `hk-h4a-enroll-f0.png` and `hk-h4d-agent-f0.png` decode byte-identical and were kept.
- Scene files did not change in content: builders `build-hk06`, `11`, `11a`, `12`, `13`, `14` were re-run after updating their sha pins and reproduced the committed compositions byte for byte (apart from D4). `hk-h2-problem` and `hk-h4b-observe` have no pin; their media was replaced in place.

## D3. `.example` left in architecture documents
`docs/components/browser-extension.md` (`finance.corp.example.com`) and `docs/architecture/contracts/identity-policy-v1.fixtures.json` (`bank.example.com`) keep the reserved documentation domain: they are specification text and a contract fixture, never on screen. `scripts/capture.test.ts` keeps `https://example.com/a.png` as a deliberately remote asset that must be rejected. Do not change them for the film.

## D4. Stale scene headers fixed
`hk-h4f-job.html` said `film 01:57-02:08, host 117/11` and `hk-h4g-heal.html` said `film 02:08-02:22, host 128/14` (pre re-cut). The builders now say `02:02-02:13 host 122/11` and `02:13-02:27 host 133/14`; only the comment changed.

## D5. Open questions from the first HK-assemble report: decisions taken (recommendations adopted)
1. Single empty bone frames at 10.0 (inside hk-h1-intro), 62.0 (hk-h3b-ai) and 159.0 (hk-h5-close): kept, handed to HK-polish. They are the first frame of a scene-owned fade-up from opacity 0 and, at 62.0 and 159.0, a hard cut from a populated scene to a bone frame. HK-polish decides per frame whether the first frame should already carry its first element; any change belongs in the scene's builder, never in index.html.
2. Storyboard-limited reading holds and sub-28 px product text (the 21 craft warnings in `HK-assemble-check.json`: 14 `line_unread`, 6 `text_below_floor`, 1 `dead_stretch` at 36.77-39.80 s): not touched here (they are owner-step decisions and product text is authentic UI). HK-polish must report each one with a keep/fix/human-decision verdict.
3. Handoffs: no root-level transition is needed (every handoff lives in the outgoing scene's own slot) and no `kitTransition` copy was added to index.html.

## Checks that stand after the address change
Prototype: `bun run typecheck`, `bun run lint`, `bun test` (1311 pass, 0 fail). Project: `npx hyperframes lint` 0 errors / 31 warnings (unchanged), `check --json` ok with runtime, layout, contrast, motion and audio at 0 errors, preview answers 200. Snapshots of every browser scene (26.0, 91.5, 117.2-122, 132.5-133.5, 153) show the new address bars with no truncation.
