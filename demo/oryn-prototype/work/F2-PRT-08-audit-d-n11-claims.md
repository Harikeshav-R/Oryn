# Group d audit

## Table rows

| # | invariant | source | clip and frames | evidence | result | fix or owner step |
|---|---|---|---|---|---|---|
| 1 | N11 storyboard and SFX boundaries | `storyboard.md:963-975`; `film2-value-model.ts:9-16,60-65` | N11 f0–179 | S-1101 is 212–218 s. `(212−212)×30=0`, `(214−212)×30=60`, `(216−212)×30=120`: whoosh-short f0, pop/review f60, chime/check f120. Review and check fade in over eight frames; the SFX are stage cues, not clip audio. | pass | — |
| 5 | Batch counts and weekly value | `src/data/film2.ts:48-52`; `job-0118.ts:45-77`; claims C-04, C-05, C-09, C-10 | N11 f0–179; wall / N7 batch | Fixture: 214 = 196 + 15 + 2 + 1; 15 Held excludes the separate not-verified case, which is operationally held. N11 draws no batch counts. `420 × 9 / 60 = 63`; `214 × 9 / 60 = 32.1`, rounded to ~32; `(15+2+1)/214 × 420 = 35.33`, and `35.33 × 10 / 60 = 5.89`, rounded to ~6. | pass | — |
| 6 | Generated cases | `job-0118.ts:45-77`; claims C-04–05 | Batch fixture; N11 f0–179 | 203 generated (indices 0–202), 189 verified and 14 held; existing 11 add 7 verified, 1 held, 2 escalated, 1 not verified. The generated figures are not drawn on N11. | pass | — |
| 14 | No N11 surface transform or scale | `Film2Value.tsx:11-47`; `film2-value-model.ts:1-65`; `film2-value-layout.ts:10-32`; A4 | N11 f0–179 | Surface uses absolute boxes and opacity only. Scoped test renders all 180 frames and rejects `transform`, `scale(` and `zoom`; timeline rejects camera events. Storyboard scale is interpreted as anchor highlight under A4. | pass | — |
| 16 | N11 anchors | `film2-value-model.ts:38-49`; `film2-value-layout.ts:12-32`; `Film2Value.tsx:17,28-39` | N11 f0–179 | `value-view`, `manual-hours`, `review-hours`, `posted-bills-check` exist and have positive in-bounds rectangles on every frame. Review and check slots are empty until f60 and f120 respectively. Test compares rendered geometry to timeline for every frame. | pass | — |

## Claims cross-check

The table lists claim-bearing strings actually present on the nine product surfaces; stage-only copy is identified separately. Clip-local progress values and intermediate typed prefixes are transient render states, not settled business claims. Screen names use N2/N3/N5/N6 detail/N6 wall/N7/N8/N9/N11. Primary citations below are relative to `demo/oryn-prototype/` unless prefixed `docs/`.

| Claim | Product screen number, ID or status; fixture and equality | Result |
|---|---|---|
| C-01 | N11 `420 invoices a week` from `src/data/film2.ts:48-50`, `film2-value-model.ts:33`; S-101/S-204 stage text says 420 a week. | pass |
| C-02 | N11 `9 min each` from the same fixture and model line 34; S-204 has `9 min`. | pass |
| C-03 | N11 `63`, `63 hours a week of matching` from fixture line 49 and model lines 26–31; S-204 `9 min × 420 / week = 63 hours`. | pass |
| C-04 | N6 wall/N7 `JOB-0118`, `214`; wall tiles include INV-48210–INV-48220 and INV-49001; `job-0118.ts:45-77`, wall `Film2AgentWall.tsx:117-127,167-174`. Other generated cases are not individually drawn. | pass |
| C-05 | N6 wall final `214 / 196 / 15 / 2` and N7 `196 / 15 / 2 / 1`, `Outcome Verified`, `Held`, `Escalated`, `Observed Complete — Not Verified`; labels and cases `job-0118.ts:26-30,45-77`; tally is mutually exclusive. | pass |
| C-06 | N6 wall tile 10 INV-48219, `Held — amount differs from PO`, `$18,420.00`, `PO-1042 $17,980.00`; `invoices.ts:55-64`, `job-0118.ts:45-54`, `Film2AgentWall.tsx:151-154`. | pass |
| C-07 | N2 tracker/N6 wall/N7 case list: INV-48215 and INV-48218, Ironbark/Sable, `$2,260.00`/`$4,415.00` where amounts are drawn; `Escalated` and `Missing Purchase Order` where outcome is drawn; `invoices.ts:33-54`, `job-0118.ts:45-54`, `tracker-rows.ts:45-54`. | pass |
| C-08 | N6 wall/N7 INV-48213, Orchard Lane Foods, `$12,480.00`, PO-1036 where rendered; N7 `No bill record found`, `Observed Complete — Not Verified`, operational `Held`, `Priya notified`; `invoices.ts:31`, `job-0118.ts:26-33,45-56`. | pass |
| C-09 | Batch 214 from `job-0118.ts`; `38 min` and `~32 hours by hand` are storyboard stage text S-613/S-614, not N11 product text. Metrics fixture `film2.ts:49-50` equals C-09. | pass |
| C-10 | N11 `~6 hours of review`, exact headline `63 hours a week of matching → ~6 hours of review` from `film2.ts:48-51`, `film2-value-model.ts:24-34`; tilde preserves estimate. | pass |
| C-11 | N5 `D1 · Priya Nair · INV-48203` Mon 09:14 Brightwater, `D2 · Priya Nair · INV-48204` Mon 10:02 Copperline, `D3 · Jamal Carter · INV-48207` Tue 13:40 Harlow; `demonstrations.ts`, `film2-learn-model.ts:74-81`, `Film2LearnCards.tsx:15-17`. N2 tracker also lists INV-48203. | pass |
| C-12 | N5 `SIM-AP-RECON`, 28 scenarios, SCN-001…SCN-028, progress 0…28 and settled `22 passed · 6 expected safe escalations · 0 failed`; `simulation.ts:8-9,23-60,125-128`, `film2-learn-model.ts:62-64,97-99,126-127`, `Film2LearnRun.tsx:28-52`. Approved v0.2, not failing v0.1. | pass |
| C-13 | N2/N3/N6 detail/N6 wall/N7 INV-48210, Brightwater Industrial, PO-1031, `$6,240.00`; `invoices.ts:28`, `work-records.ts:37-38,60-61`. Wall seam reference is separately hardcoded, rather than sourced from the fixture. | defect |
| C-14 | N8 INV-48231, PO-1051, `$4,175.00 + $38.50 = $4,213.50`, AP-RULE-017; `work-records.ts:44-56`, `film2-guide-model.ts:35-42,44-61`, `film2.ts:4-6`. Total is not prematurely `$4,175.00`. | pass |
| C-15 | N9 INC-0051, `Contained`, INV-49301/302/303 `Held`, `Postings 0`, renamed field and stop message; `film2.ts:7-13,26-30`, `film2-heal-model.ts:68-81`. These are next-run invoices, not JOB-0118. | pass |
| C-16 | N9 REP-0051-1, v1.0 → v1.1, SIM-AP-RECON-34, 34 intended, `28 passed · 6 expected safe escalations · 0 failed`, Marcus approval; `film2.ts:14-19`, `film2-heal-model.ts:53-58,84-97`. Running progress is not a final verdict. | pass |
| C-17 | No claim-specific number/ID/status in product screens; architecture copy is stage-only S-401–S-404. | note |
| C-18 | N3 `Observation active`, `Pause observation`, `Personal apps excluded`, `BANK ACCT`, `Masked on device`; privacy beat has no numeric assertion. `Film2Observe.tsx`; `film2-observe-model.ts`. | pass |
| C-19 | No Bob number/ID/status in the nine product clips. Stage/footage text S-1001 `16×`, S-1003 `PR 2 review` / `No findings` matches C-19; approved footage handling is outside this product audit. | note |
| C-20 | No product-screen URL; S-1102 stage URL matches ledger. | note |
| C-21 | N8 `Sofia Marin · AP Associate · Week 1` from `film2.ts:4` and `film2-guide-model.ts:35-36,46`; other listed fictional people come from `people.ts`. | pass |
| C-22 | N5 v1.0 `Supervised Assist`, three named apps, `Never guess an amount`, Tier 3 separate posting authorization; N6 Tier 3 recorded authorization. `film2-learn-model.ts:65-73,94-104`, `film2.ts:40,59`. | pass |
| C-23 | N6 wall 12 tiles, `JOB-0118 · 214 invoices`, counters `Processed / Outcome Verified / Held / Escalated`; `job-0118.ts:76-78`, `Film2AgentWall.tsx:161-201`. | pass |
| C-24 | N7 `NetSuite bill record`, `Payment schedule`, BILL-48210, PAY-1207; `job-0118.ts:32-41`; BILL ID derives from invoice suffix. | pass |
| C-25 | No claim-specific number/ID/status in product screens; definition and closing text are stage-only. | note |
| C-26 | N11 `Every posted bill checked` from `film2-value-model.ts:32`; N7 evidence labels from `job-0118.ts:32-41`. | pass |
| C-27 | N11 weekly volume 420 from `film2.ts:49`; S-101 says `Priya and her team`, not Priya alone. | pass |

### Other screen numbers and provenance

- N2 tracker INV-48220, INV-48203, INV-48215/18/19 and `Variance above 2.00%` are sourced by `tracker-rows.ts:29,48-54`; its tracker states describe prior handoff context, not JOB-0118 outcomes. Other original invoice IDs, PO IDs and amounts visible in N6 wall/N7 list trace to `invoices.ts:27-65`; generated tile INV-49001/PO-20001/$1,000.00 traces to `job-0118.ts:60-69`. N9 next-run PO-31401/$3,185.00, PO-31402/$924.00 and PO-31403/$1,472.50 trace to `film2.ts:26-30`.
- N5 scenario IDs SCN-001–028 are fixture-backed by `simulation.ts:23-60`; N5 and N9 progress counts are derived from their fixture suite totals, not ledger final-result claims. Detail and wall clock strings `09:00:00`, `09:00:03`, `09:00:06`, `09:00:09`, `09:00:12`, `09:00:15`, `09:00:18` are display-label fixtures in `film2.ts:31-45` and inventory F2-DAT-05, not measured run times.
- **Unledgered, no fixture source:** N2 f240–479 draws sheet cell address `E3` as a literal at `Film2Work.tsx:105`. It is a UI coordinate, not an unsupported business metric, but fails the requested no-ledger/no-fixture provenance criterion. N9 draws literal clock labels `09:00:00`, `09:00:02`, `09:00:05`, `09:00:20` in `film2-heal-model.ts:109-114`; PRT-06 deviation line 7 explicitly accepts these as display labels, not real execution claims, but they have no ledger claim or data-fixture source. Classify as provenance notes rather than invented traction; source them from a Film 2 log fixture if strict fixture-only provenance applies.

### Storyboard text field check

Numeric/ID/status-bearing `- text:` entries are S-101 (420, C-01/C-27); S-201–202 (INV-48210/$6,240.00/PO-1031, C-13); S-204 (9 × 420 = 63, C-01–03); S-501 (D1–3 and invoice IDs, C-11); S-503 (Approved for Guidance); S-505 (SIM-AP-RECON 22/6/0, C-12); S-506 (v1.0, C-22); S-601–607 (scripted time labels and C-13 invoice/PO/amount); S-609–614 (JOB-0118, 214/196/15/2, INV-48219, $18,420/$17,980, 38 min/~32 h, C-04–06/C-09); S-702–705 (BILL-48210/PAY-1207, INV-48213, all four statuses, C-05/C-08/C-24); S-801–803 (Week 1, INV-48231, AP-RULE-017, $38.50/$4,213.50, C-14/C-21); S-903–907 (INC-0051, next-run invoices, REP-0051-1, v1.0→v1.1, SIM-AP-RECON-34, 28/6/0, C-15–16); S-1001/1003 (16×, PR 2, C-19); S-1101 (63/~6, C-03/C-10). No numeric contradiction found in those text fields. The HH:MM:SS scripted labels are sourced to F2-DAT-05 rather than separately enumerated in the claims ledger.

## Defects

1. `src/product/film2-detail-model.ts:38`, N6 wall f0–719 seam tile: `reference: typed('bill-reference', 'INV-48210')` retypes a fixture ID. It currently equals `invoices.ts:28` but does not trace to that fixture, so a future fixture change can make the wall seam disagree with N2/N3/N6 detail. Replace the literal with the same `workRecord('INV-48210').id` source used for the invoice record, ideally reuse the record already needed for amount. This is a provenance defect, not a presently observed wrong ID.

## Commands run and results

- `cd /Users/hari/Developer/Oryn-demo/demo/oryn-prototype && bun test src/product/film2-value.test.tsx` — 6 pass, 0 fail, 8,345 assertions; 150 ms. Its tests render all 180 N11 frames, inspect boundary content, anchors and no-transform/no-camera, and verify timeline authoring.
- Read storyboard text and the claims ledger; inspected the cited model, component and data fixture sources. The cross-clip table is source inspection, not an independent rendered-frame sweep. Other auditors own their clip-specific render checks.
