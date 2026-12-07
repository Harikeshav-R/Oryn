# Group a audit: N2, N3, N5

## Table rows

| # | invariant | source | clip and frames | evidence | result | fix or owner step |
|---|---|---|---|---|---|---|
| 1 | Storyboard boundaries and SFX | storyboard S-201–204, S-301–304, S-501–506; models and PRT-07 deviation 14 | N2 f0–479, N3 f0–539, N5 f0–839 | See event-boundary table. Entry and SFX frames match model events; stage-owned cues have no product event. | pass | N5 S-506 highlight timing discrepancy is tracked separately under 16. |
| 2 | Drawn figures derive from source; exact statuses | `Film2LearnCards.tsx:57`, `demonstrations.ts:12–15`, `film2-learn-model.ts:74–76,89`; `Film2Work.tsx:105`, `film2-work-model.ts:43–48,51–72`; `film2-observe-model.ts:33,48–68` | N5 f180–239; N2 f240–479; N3 f0–539 | Candidate repeats literal `D1 · D2 · D3` rather than fixture IDs. N2 also hard-codes spreadsheet cell address `E3`. Other checked monetary values and IDs flow from work record, tracker, demonstrations and simulation fixtures. N5 f300 renders exact `Approved for Guidance` from `STATUS_META.approved`; `Outcome Verified` is not drawn in these clips. | defect | Derive candidate IDs from `LEARN_TEXT.demonstrations`; derive cell address from tracker layout/row and column or make it fixture data. |
| 3 | INV-48210, PO-1031, Brightwater, $6,240.00 | `invoices.ts:28`, `work-records.ts:38,61`, `film2-work-model.ts:43,52–56`, `film2-observe-model.ts:33,62–65` | N2 f120–479; N3 f0–539 | Source has 624000 cents for invoice and PO. Rendered N2 f150/f210 contains three `$6,240.00` occurrences: email plus two card totals; f300 contains the two card totals. N3 f0/f240 contains one occurrence. | pass | None. |
| 4 | Exactly three allowed apps | `agent-draft.ts:64`; `film2-learn-model.ts:73,94`; `Film2LearnCards.tsx:78–84`; `Film2LearnRun.tsx:63–65` | N5 draft f360–479, release f660–839 | Fixture `Gmail`, `NetSuite`, `Google Sheets`; draft chips stagger f390/420/450; all three rendered f450 and release f660/f720. | pass | None. |
| 8 | N5 simulation 22/6/0 of 28, not repair suite | `simulation.ts:8–9`; `film2-learn-model.ts:62–64,97–99,124–127`; `Film2LearnRun.tsx:25–52` | N5 f480–659 | SIM-AP-RECON uses v0.2 fixture totals and 28 fixture scenarios; f570 renders `22 passed · 6 expected safe escalations · 0 failed`. All 840 rendered frames scanned for `SIM-AP-RECON-34`, `28 passed`, and text token `34`: none. | pass | None. |
| 10 | Separate posting authorization and named release | `film2-learn-model.ts:59–60,94,104–105`; `agent-draft.ts:28,33`; `Film2LearnRun.tsx:56–75` | N5 release f660–839 | Exact `Posting needs its own separate authorization (Tier 3 - Consequential).` present f660; `Approved by Marcus Webb` present f720 after approval. | pass | None. |
| 11 | Mask and exclusions; banned words | `Film2Observe.tsx:42–58,78–84`; `film2-observe-model.ts:37–45`; `ROADMAP.md:215–216` | N2 480, N3 540, N5 840 frames | All 1,860 static DOM renders scanned, `src` stripped: zero `prototype`, `mock`, `fixture`. N3 f240–539: hatch element is empty `<div role="img" aria-label="BANK ACCT: masked" …></div>`; enclosing anchor intentionally contains labels `BANK ACCT` and `Masked on device`. Invoice rows contain only invoice/supplier/PO/total. Exclusion list contains six class names, not app values. | pass | Mask element has no characters; its enclosing labeled anchor necessarily has label text. |
| 13 | Cyan only executing ring | `Film2LearnRun.tsx:33–35`; `film2-learn-model.ts:31–33` | N2 f0–479; N3 f0–539; N5 f0–839 | All rendered frames scanned for `2fd8ff`, `--arc`, `arc-mark`, `--agent`, `cyan`: hits exactly N5 f480–569. Ring uses `text-arc-mark` only when running. | pass | Surface scan only; pointer overlays are separate and are ink, per PRT-07 deviation 13. |
| 14 | Locked camera, no surface transform | storyboard A4; `Film2LearnCards.tsx:49–50`; layout files | All three clips | Searched assigned surface, model and layout files for `transform`, `scale(`, `translate`, `zoom`, `perspective`; no executable matches. Merge changes `left`, not transform. | pass | Stage applies highlights, not storyboard's obsolete scale/pan. |
| 16 | Motion anchors present and visible for stated windows | `clip-specs-film2.ts:154,177,199`; `film2-*-model.ts` anchor windows; storyboard | Per event-boundary table | Every named anchor exists in spec and is visible in rendered DOM on tested motion windows. S-506 starts 90.5 s = f675, while PRT-07 deviation 14 says f690 (91.0 s): 15-frame discrepancy, despite anchor being visible throughout. | defect | Correct PRT-07 stage handoff to f675, or obtain storyboard amendment before using f690. |

## Event-boundary table

Times are film seconds; local frames use `(seconds − clip start) × 30`. Model references below are `src/product/film2-<name>-model.ts`. SFX are stage cues, not sounds emitted by product. `text` is the storyboard cue; stage text is not required in product markup.

| Entry | Film seconds / local frames | Storyboard text / motion anchor and window | Boundary model event and line | SFX (local frames) |
|---|---|---|---|---|
| S-201 | 16–20 / 0–119 | INV-48210 · Brightwater Industrial · $6,240.00; `work-email` f15–44 | work:13–16 start; message opens f30 | whoosh f0; click f30 |
| S-202 | 20–24 / 120–239 | PO-1031; `work-email` → `work-po` f120–149 | work:17–22 NetSuite f120, PO click f150, match f210 | clicks f150, f210 |
| S-203 | 24–28 / 240–359 | AP Exceptions Tracker; `work-po` → `work-tracker` f255–284 | work:23–31 tracker f240, post f270, tracker click f330, typing f336 | clicks f270, f330 |
| S-204 | 28–32 / 360–479 | 9 min × 420 / week = 63 hours; locked off, stage dim | work:32–33 pointer off f360; counter stage-owned | pops f360, f375, f390; impact f390 |
| S-301 | 32–36 / 0–119 | Observation active · Pause observation; `observation-toggle` f15–44 | observe:14–17 toggle f30 | whoosh f0; click f30 |
| S-302 | 36–40 / 120–239 | Personal apps excluded; `observation-toggle` → `excluded-apps` f120–149 | observe:18–19 exclusions f120 | none |
| S-303 | 40–44 / 240–359 | BANK ACCT · Masked on device; `masked-bank-account` f240–269 | observe:20–22 invoice and mask f240 | click-soft f270 |
| S-304 | 44–50 / 360–539 | Observed steps and five names; `observed-steps` f360–419 | observe:23–25 steps card f360; rows f375/405/435/465/495 | pops f375/405/435/465/495 |
| S-501 | 68–73 / 0–149 | D1/D2/D3 cards; `demonstration-cards` f30–59 | learn:19–20 cards f30/60/90 | whoosh f0; pops f30/60/90 |
| S-502 | 73–76 / 150–239 | Workflow Candidate; `workflow-candidate` f150–179 | learn:21–24 merge f150; title begins f180 (accepted decision) | whoosh f150 |
| S-503 | 76–80 / 240–359 | Approved for Guidance; `playbook-approval` f255–284 | learn:25–27 playbook f240, approval f300 | click f300 |
| S-504 | 80–84 / 360–479 | Gmail · NetSuite · Google Sheets · Never guess an amount; `agent-scope` f360–389 | learn:28–30 draft f360, chips f390/420/450 | pops f390/420/450 |
| S-505 | 84–90 / 480–659 | SIM-AP-RECON · 22 passed · 6 expected safe escalations · 0 failed; `simulation-results` f480–524 | learn:31–33 run f480, result f570 | typing f480; ping f570 |
| S-506 | 90–96 / 660–839 | Supplier Invoice Reconciler v1.0 · Supervised Assist; `agent-approval` f675–704 | learn:34–36 release f660, approval f720; riser stage-owned f780 | click f720; riser f780 |

## Defects

1. `src/product/Film2LearnCards.tsx:57`, N5 f180–239: `D1 · D2 · D3` is retyped instead of derived from `DEMONSTRATIONS` (`src/data/demonstrations.ts:12–15`), despite existing `LEARN_TEXT.demonstrations` IDs (`film2-learn-model.ts:74–76`). Build the joined label from these IDs. `Film2Work.tsx:105`, N2 f240–479, also hard-codes `E3`; derive the cell reference from the selected tracker row/column instead.
2. `work/F2-PRT-07-deviations.md:14`, N5 S-506: handoff says highlight starts f690, but `storyboard.md:400` says 90.5 s, which converts to f675. Move handoff to f675; anchor is valid f660–839 (`film2-learn-model.ts:115`).

## Commands run and results

- `NODE_PATH="$PWD/node_modules" bun run /tmp/f2prt08-a/audit.ts` from prototype: 480 + 540 + 840 renders; no banned words, cyan, tested-anchor or hatch failures; no N5 repair-text failures. Samples and exact result values listed above. Scratch uses absolute imports because Bun did not resolve `@/` from `/tmp`.
- Source searches for fixture strings, numeral literals, transforms, cyan tokens, anchors, and storyboard fields; exact evidence cited in rows.
- No capture, browser pixel test, whole-suite run, or repo source edits.
