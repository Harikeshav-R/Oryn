# Group e numeric audit

## Table rows

| # | invariant | source | clip and frames | evidence | result | fix or owner step |
|---|---|---|---|---|---|---|
| 2 | Fixture-derived numbers and exact labels | `src/data/job-0118.ts:26-30`, `src/data/playbook.ts:16`, `src/data/invoices.ts:27-28`, `src/data/work-records.ts:37-38,44-56,59-63` | All nine surfaces; every frame scanned for text; literal grep of Film 2 models and surfaces | `Outcome Verified`, `Held`, `Observed Complete — Not Verified` and `Approved for Guidance` originate in data. INV-48210 is 624000 cents in both invoice and work record; Kestrel subtotal 417500 + 3850 = 421350 cents. Literal grep classification follows below. | pass | None |
| 5 | Batch buckets and operational holds | `src/data/job-0118.ts:45-77`, `src/data/film2.ts:48-52`, `src/product/film2-wall-model.ts:214-229`, `src/product/film2-verify-model.ts:126-138` | N6 wall f476–719; N7 tally f435–539; N11 f0–179 | Fixture, settled wall and N7 tally agree: 214 = 196 + 15 + 2 + 1; value data agrees. 16 operational holds include INV-48213, which occupies the separate not-verified bucket, not the 15 held bucket. | pass | None |
| 6 | Generated batch and value arithmetic | `src/data/job-0118.ts:60-77`, `src/data/film2.ts:48-52`, `docs/video/film2/facts/claims.md:11-18` | N6 wall f476–719; N7 f435–539; N11 f0–179 | Existing 11 INV-48210..48220 + 203 generated = 214; generated outcomes 189 verified + 14 held. 420 × 9 = 3,780 min = 63 h; 214 × 9 = 1,926 min = 32.1 h. 18/214 = 8.411%; × 420 = 35.327 invoices; rounding to 35 then × 10 / 60 = 5.833 h ≈ 6 h. Using the unrounded 35.327 yields 5.888 h, or 5.9 h to one decimal. | pass | None; approximation follows claims ledger |
| 8 | Distinct simulation suites | `src/data/simulation.ts:8-9,113-129`, `src/data/film2.ts:14-19`, `src/product/film2-learn-model.ts:62-64`, `src/product/film2-heal-model.ts:57,144-147` | N5 f0–839; N9 f0–659 | SIM-AP-RECON v0.2 = 22 + 6 + 0 = 28. SIM-AP-RECON-34 = 28 + 6 + 0 = 34. Every rendered N5 frame has no standalone `34` or repair suite ID; every rendered N9 frame has no `22 passed` or `of 28`. Grep finds repair ID in N5 model comment only, not a drawn string. | pass | None |
| 9 | Incidents and next-run separation | `src/data/film2.ts:7-29`, `src/data/incident.ts:3`, `src/data/job-0118.ts:60-77` | N9 f0–659; wall N6 f0–719; N7 f0–539 | INC-0051 is Film 2; INC-0042 is first-film incident. All N9 rendered frames contain no INC-0042. INV-49301/2/3 and PO-31401/2/3 are disjoint from every JOB-0118 case and PO; batch tally and wall events are computed only from JOB-0118 cases. | pass | None |
| 11 | Banned words | `src/app/film-surfaces.ts:39-47`, `scripts/author-product-clips.ts:159-165` | All 5,100 frames across nine surfaces | Static render scans every frame, including all anchor boundaries and SFX frames, for case-insensitive `prototype`, `mock`, `fixture` substrings in text and aria-label/title/alt/placeholder; strips src. Zero matches. Scan conservatively includes hidden markup text. It scans product surfaces, not independently mounted stage overlays or spoken audio. | pass | Stage/audio audit remains outside this surface scan |

### Literal grep classification

Searched `src/product/film2-*.ts` and `src/product/Film2*.tsx` for currency, percentages and requested bare numbers. Matches in model documentation or exception messages are not drawn: `film2-guide-model.ts:10-12`, `film2-heal-model.ts:11,57,144-147,163`, `film2-learn-model.ts:12,62-64,143`, `film2-value-model.ts:5,21,30`, `film2-work-model.ts:10,57`, and `Film2AgentWall.tsx:46`. Layout comments similarly describe figures, not rendered text. Remaining matches are geometry, timing, color/size or CSS utility numbers, not figures drawn as strings: `film2-detail-layout.ts:32-41`, `film2-heal-layout.ts:24-94`, `film2-learn-layout.ts:35-48`, `film2-observe-layout.ts:36,49`, `film2-verify-layout.ts:25-48`, `film2-wall-layout.ts:49-78`, `film2-work-layout.ts:30`, `film2-learn-model.ts:30`, `film2-heal-model.ts:37`, `film2-verify-model.ts:25`, `film2-wall-model.ts:22,60-66,91-97`, and JSX numeric styling/icons in `Film2AgentDetail.tsx:74`, `Film2AgentWall.tsx:102,170,210`, `Film2Guide.tsx:62,163-197`, `Film2HealIncident.tsx:53-65`, `Film2LearnCards.tsx:55`, `Film2Observe.tsx:31`, `Film2Verify.tsx:49-198`. `film2-learn-layout.ts:48` reserves 28 tile rectangles, but `Film2LearnRun.tsx:42-49` draws scenario rows by mapping fixture-derived `LEARN_SCENARIOS`, not by printing that literal; the layout count is not a drawn numeric string. The Film 2 detail log includes amount strings in the data fixture (`src/data/film2.ts:31-38`), not retyped in a surface.

## Defects

None found within this numeric and surface-string scope.

## Commands run and results

From `demo/oryn-prototype`, scripts are reusable scratch files under `/tmp/f2prt08-e/`.

`bun run --tsconfig-override tsconfig.json /tmp/f2prt08-e/audit.ts` — exit 0:

```text
tally/wall/value {"verified":196,"held":15,"escalated":2,"notVerified":1,"total":214} {"processed":214,"verified":196,"held":15,"escalated":2,"notVerified":1} settled 476 operational holds 16
existing/generated/verified/held 11 203 189 14
weekly min/h 3780/63; batch min/h 1926/32.1; 18/214= 8.411214953271028 weekly= 35.32710280373831 hours= 5.887850467289719 rounded 35 * 10 / 60= 5.833333333333333
suite SIM-AP-RECON 28 {"passed":22,"safeEscalation":6,"failed":0} repair {"id":"SIM-AP-RECON-34","passed":28,"expectedSafeEscalations":6,"failed":0,"intendedOutcomes":34}
cents 417500 3850 421350 INV-48210 624000
next run [["INV-49301","PO-31401"],["INV-49302","PO-31402"],["INV-49303","PO-31403"]] disjoint from 214 cases
statuses {"verified":{"label":"Outcome Verified","glyph":"✓"},"held":{"label":"Held","glyph":"‖"},"escalated":{"label":"Escalated","glyph":"↗"},"not-verified":{"label":"Observed Complete — Not Verified","glyph":"○"}}
```

`bun run --tsconfig-override tsconfig.json /tmp/f2prt08-e/render.ts` — exit 0:

```text
f2-n11-value frames 180 matches 0
f2-n2-work frames 480 matches 0
f2-n3-observe frames 540 matches 0
f2-n5-learn frames 840 matches 0
f2-n6-agent-detail frames 720 matches 0
f2-n6-agent-wall frames 720 matches 0
f2-n7-verify frames 540 matches 0
f2-n8-guide frames 420 matches 0
f2-n9-heal frames 660 matches 0
TOTAL 5100 frames; findings 0
```

The first render attempt exited 1 because the scratch script resolved a second React installation; the final script imports the project's React and renderer and exited 0. Scoped literal and incident/suite grep results are classified above.
