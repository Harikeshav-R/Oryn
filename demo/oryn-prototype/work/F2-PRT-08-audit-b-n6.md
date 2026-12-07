# Group b: N6 audit

## Table rows

| # | invariant | source | clip and frames | evidence | result | fix or owner step |
|---|---|---|---|---|---|---|
| 1 | Storyboard event and SFX boundaries | `storyboard.md:409-645`; `clip-specs-film2.ts:25-60,226-227`; `film2-detail-layout.ts:46-56`; `film2-wall-model.ts:59-61,216-233` | Detail f0–719; wall f0–719 | See event table below. Entry starts match all 14 clip ranges; wall tile 10 stops at f345, counters settle f476. Cross-fade holds detail f719 while wall advances f0–30. Stage owns SFX and dissolve. | pass | F2-NV-06 must implement SFX and cross-fade; F2-CAP-05 must check captured seam. |
| 2 | Drawn strings follow fixtures; exact labels | `film2.ts:31-45`; `clip-specs-film2.ts:49-51`; `job-0118.ts:26-30,45-55`; `Film2AgentWall.tsx:53-57,117-154` | Detail f0–719; wall f0–719 | Wall labels derive from `FILM2_STATUS`; every wall frame tested: tile 4 never says `Observed Complete`, `Outcome Verified`, or `Held`; wall log ends `Submitted bill`. However detail log retypes `$6,240.00`, INV-48210 and PO-1031, and bill typing event retypes `$6,240.00` and INV-48210 rather than deriving them from invoice fixture. | defect | `src/data/film2.ts:31-37`, `src/product/clip-specs-film2.ts:49-51`: derive strings from shared invoice/work record and currency formatter. |
| 3 | INV-48210, Brightwater, PO-1031, equal $6,240.00 totals | `invoices.ts:28`; `work-records.ts:38,61`; `Film2AgentDetail.tsx:27,59-71`; `film2.ts:34` | Detail f180 onward; bill typing f450 | Fixture amount and PO amount both 624000 cents; detail invoice uses work record and formats total. Log and bill typing currently duplicate literal amount (row 2 defect). | defect | Same as row 2. |
| 4 | Exactly three allowed applications in any scope | `agent-draft.ts:60-66`; `Film2AgentDetail.tsx:57,90`; `Film2AgentWall.tsx:161-174` | N6 detail and wall, all frames | Scope fixture is `Gmail`, `NetSuite`, `Google Sheets`. N6 shows Gmail and NetSuite working panes; no agent scope listing claims a smaller set. | pass | None. |
| 5 | 214 and mutually exclusive outcomes; monotonic counters | `job-0118.ts:45-78`; `film2-wall-model.ts:187-229`; `Film2AgentWall.tsx:186-221` | Wall f0–719, rendered every frame | Fixture counts: 196 verified + 15 held + 2 escalated + 1 not-verified = 214; operational holds 16 include INV-48213, counted only in not-verified. All 720 rendered counter values match model and never decrease. f475: 214/195/15/2/1; f476 and f719: 214/196/15/2/1. Four displayed counters omit not-verified by design. Before settlement, processed equals settled buckets plus in-flight readbacks, not the buckets alone; maximum in-flight difference measured 15. | pass | None. |
| 10 | Recorded person authorizes posting | `agent-draft.ts:24-29,36-40`; `film2.ts:31-45`; `film2-detail-layout.ts:46-63`; `Film2AgentDetail.tsx:81-99` | Detail authorization f270–303, submit f540; wall tile 1 | Log types `Posting authorized for INV-48210` from f270; its note is `Recorded approval · Marcus Webb · Tier 3`, from `FILM2_POSTING_AUTHORIZATION`. Form authorization becomes enabled only after log completes f303, before submit f540. Wall tile 1 retains detail log; other tiles' compact logs are case progress, not a claim of authorization. | pass | None. |
| 12 | Detail-to-wall seam | `Film2AgentWall.tsx:76-94`; `storyboard.md:545-556`; `amendments.md:11` | Detail f719; wall f0; dissolve 120–121 s | Independent static render: actual detail f719 window markup, overlay hover outline and stopped cursor each occur in wall f0 tile 1. Tile miniature is `scale(0.221875)` = 284/1280, clipped to 284×142; this is a drawn tile, not transition camera movement. A5 specifies opacity-only cross-fade; actual stage and pixel gate remain downstream. | pass | F2-NV-06/F2-CAP-05. |
| 13 | Cyan executing cursors only; no wall sidecar pointer | `film2-wall-model.ts:59-61,135-163`; `Film2AgentWall.tsx:76-88,161-177`; `clip-specs-film2.ts:63-69` | Wall every frame | All 720 rendered frames: cyan presence matches executing count; pointer hidden in committed timeline and no `data-film-cursor` in DOM. Tile 1 is neutral throughout. Executing cursor counts f0=0, f30=6, f62=11, f90=11, f210=11, f330=7, f345=6, f480=0; others also go neutral after stopping, so 'only non-cyan' applies while eleven execute, not whole clip. | pass | None. |
| 14 | No camera zoom; miniature exception | `Film2AgentWall.tsx:82`; `amendments.md:10-11` | N6 seam | Tile 1's constant 284/1280 miniature transform is documented exception; A5 requires no transition scale. Full stage compliance is downstream, not proven by these surface renders. | note | F2-NV-06 checks stage. |

## Event table

Times are film seconds; frame ranges are clip-local at 30 fps. Detail model event lines are `film2-detail-layout.ts:47-56`, `film2.ts:31-38`, and `clip-specs-film2.ts:29-57`; wall schedule and counter events are `film2-wall-model.ts:59-61,187-229`. SFX are storyboard instructions, not claimed as already rendered.

| Entry | Film time | Frames | Model or spec event | SFX frame |
|---|---|---|---|---|
| S-601 | 96–99 | detail 0–89 | email and first log f0; run step f84 | impact-bass-1 f0 |
| S-602 | 99–102 | detail 90–179 | PO opens and second log f90 | none |
| S-603 | 102–105 | detail 180–269 | match and third log f180 | ping f210 |
| S-604 | 105–108 | detail 270–359 | authorization log f270, complete and form enabled f303 | click-soft f300 |
| S-605 | 108–111 | detail 360–449 | reference typed from f360 | typing f360 |
| S-606 | 111–114 | detail 450–539 | amount typed from f450 | typing f450 |
| S-607 | 114–117 | detail 540–629 | submit and final log f540; run ends f570 | conditional click f540 |
| S-608 | 117–120 | detail 630–719 | held submitted seam f719 | none |
| S-609 | 120–123 | wall 0–89 | wall starts f0; detail f719 held for opacity-only cross-fade 120–121, wall f0–30; tile 1 verified stamp f60 | whoosh-cinematic f0 |
| S-610 | 123–127 | wall 90–209 | staggered independent tile work; counters climb | none |
| S-611 | 127–131 | wall 210–329 | counters climb; settled agents stop | none |
| S-612 | 131–136 | wall 330–479 | INV-48219 tile 10 holds f345 (131.5 s); counters settle f476 | ping f360 |
| S-613 | 136–141 | wall 480–629 | counters held 214/196/15/2; badge belongs to stage | pop f480; impact-bass-2 f540 |
| S-614 | 141–144 | wall 630–719 | held wall; comparison card and dim belong to stage | none |

## Defects

1. `src/data/film2.ts:31-37` and `src/product/clip-specs-film2.ts:49-51`, detail f0–719: invoice, PO and amount are duplicated as hard-coded log/type strings despite invariant 2 requiring drawn figures from fixture. Current values match `src/data/invoices.ts:28`, so no present numeric mismatch, but changing the fixture leaves the log and typed bill stale. Construct these strings from the shared INV-48210 work record and format its total, preserving timing and text.

## Commands run and results

- `bun test src/product/film2-agent-wall.test.tsx`: 24 pass, 0 fail; 70,109 assertions.
- `bun run /tmp/f2prt08-b/audit.tsx`: 720 rendered wall frames; 0 counter/model mismatches, 0 cursor mismatches, 0 visible sidecar pointers, 0 forbidden tile-4 status frames; independent seam window, overlay and cursor checks all true. First invocation used a second React installation from `/tmp` and failed; corrected scratch imports to project React and reran successfully.
- No capture, stage render, or source edits. Pixel continuity remains a capture gate.
