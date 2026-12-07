# Group c: N7, N8 and N9 audit

## Table rows

| # | invariant | source | clip and frames | evidence | result | fix or owner step |
|---|---|---|---|---|---|---|
| 1 | Storyboard events and SFX | `storyboard.md:649-905`; model event table below | N7 f0–539; N8 f0–419; N9 f0–659 | Entry boundaries and SFX conversions match. N8 warning is not settled at its specified time: f150 progress 0.083, f161 progress 1. | defect | `film2-guide-model.ts:17-20,86-87`; see defect below. |
| 2 | Fixture-derived strings and statuses | `job-0118.ts:26-33,45-56`; `film2-verify-model.ts:86-122`; `film2-guide-model.ts:44-60`; `film2-heal-model.ts:67-100` | N7 f180, f240, f360; N8 f150–419; N9 f210–299 | Exact labels `Outcome Verified`, `Observed Complete — Not Verified` and `Held` come from Film 2 status data on N7; INV-48213 switches at f240 and Held at f360, retaining operational/not-verified distinction. Guide amounts and repair data derive from fixtures. N9 model spells `Held` independently at `film2-heal-model.ts:80`, matching `FILM2_STATUS.held.label`; no numeric retyping found in these displays. | note | Consider deriving N9 Held from `FILM2_STATUS.held.label` to prevent drift; current displayed string is exact. |
| 3 | INV-48210 identity and amount | `job-0118.ts:45-56`; `work-records.ts:37-38,61`; verify model lines 38,86–88 | N7 f0–239 | Existing fixture supplies INV-48210, Brightwater Industrial, PO-1031, $6,240.00; verified-case screen test passes. | pass | — |
| 5 | Four disjoint tally buckets | `film2-verify-model.ts:126-138`; `film2-verify.test.tsx:256-299` | N7 f420–539; tally lands f435 | Probe: 196 verified + 15 held + 2 escalated + 1 not verified = 214. INV-48213 is the sole not-verified case, in no other outcome bucket; 16 operational holds include it plus 15 held. f420–434 show dashes; f435 shows `196 + 15 + 2 + 1 = 214 invoices`. | pass | — |
| 6 | Existing/generated reconciliation | `job-0118.ts:45-77`; `mock-build-inventory-delta.md:100-106`; claims C-04 `claims.md:12` | JOB-0118 | Probe: generated 203 = 189 verified + 14 held; existing 11 = 7 verified + 1 held + 2 escalated + 1 not verified. Thus 189+7=196, 14+1=15, and 203+11=214. | pass | — |
| 7 | Kestrel fee and bill total | `work-records.ts:44-56`; `film2-guide-model.ts:35-42,44-60,86-99`; `film2-guide.test.tsx:118-143,220-231` | N8 f0–419 | `PO subtotal $4,175.00 + fee $38.50 = total $4,213.50`; `AP-RULE-017 · Supplier handling fees`. All 420 rendered bill totals are `—` before f360 and `$4,213.50` thereafter, never `$4,175.00`. | pass | — |
| 8 | Distinct learning and repair suites | `film2.ts:14-19`; `film2-heal-model.ts:53-57,90-92`; `film2-heal.test.tsx` | N9 f390–599 | Repair is `SIM-AP-RECON-34`, 28 passed + 6 expected safe escalations + 0 failed = 34; not 22/6/0 of 28. | pass | — |
| 9 | Next-run isolation and repair | `film2.ts:7-29`; `film2-heal-model.ts:67-100`; `claims.md:23` | N9 f0–659 | `INC-0051` contains INV-49301/49302/49303, postings 0. Probe finds zero overlap with JOB-0118. N9 uses `Supplier Invoice Reconciler v1.0 → v1.1`, with resume after approval. | pass | — |
| 11 | Banned visible words | shared context lines 11,43; scratch probe | All 1,620 frames, surface plus overlay | After stripping `src` attributes, 540/540 N7, 420/420 N8, 660/660 N9 rendered markup frames contain zero `prototype`, `mock`, or `fixture` matches. | pass | — |
| 13 | Cyan restricted to executing states | `film2-verify.test.tsx:312-327`; `film2-heal-sequence.test.tsx:103-119,151-163` | N7 f0–179; N8 none; N9 ring f435–524, cursor f0–149 and f600–659 | Frame-by-frame surface and overlay markup: N7 180 cyan frames; N8 0; N9 300 (90 ring + 210 cursor), with separate tests locating cyan only on ring or executing cursor and exact windows. | pass | — |
| 14 | No product camera transform | scratch probe; `film2-heal-sequence.test.tsx:186-191` | All 1,620 frames | Rendered surface scan found 0 frames containing `transform` or `scale(`. This is markup evidence, not computed CSS or a browser capture. | pass | Capture-stage browser verification remains separate. |

### Entry and SFX conversion table

Frame = (film time − clip start) × 30. Events listed at start frame, with later state transitions where relevant. SFX are storyboard schedule, not claims that audio is already mounted in clips.

| Entry | Film seconds | Clip-local frames | Model event and source line | Storyboard SFX (film seconds → local frame) |
|---|---:|---:|---|---|
| S-701 | 144–148 | 0–119 | Readback active, evidence empty; `film2-verify-model.ts:86-98,114-122` | whoosh-short 144 → f0 |
| S-702 | 148–152 | 120–239 | bill f122, schedule f152, verified f180; `film2-verify-model.ts:14-18` | chime 150 → f180 |
| S-703 | 152–156 | 240–359 | INV-48213 / not-verified f240; `film2-verify-model.ts:19-20,104-111` | ping 153 → f270 |
| S-704 | 156–158 | 360–419 | Held f360, notification f390; `film2-verify-model.ts:21-23` | click-soft 156.5 → f375; notification 157 → f390 |
| S-705 | 158–162 | 420–539 | tally open f420, counts f435; `film2-verify-model.ts:24-26` | pop 158.5 → f435 |
| S-801 | 162–166 | 0–119 | Sofia / invoice shown; `film2-guide-model.ts:44-60` | whoosh-short 162 → f0; click 164 → f60 |
| S-802 | 166–171 | 120–269 | warning begins f150, settles f161; `film2-guide-model.ts:17-20,86-94` | notification 167 → f150 |
| S-803 | 171–176 | 270–419 | fee starts f300, add/total f360; `film2-guide-model.ts:21-30,86-99` | key-press 172 → f300; click 174 → f360 |
| S-901 | 176–179 | 0–89 | old/new field handoff f45; `film2-heal-model.ts:17-18` | whoosh-short 176 → f0; glitch-1 177 → f30 |
| S-902 | 179–183 | 90–209 | stop f150; `film2-heal-model.ts:19-20` | error 181 → f150 |
| S-903 | 183–186 | 210–299 | containment f210; `film2-heal-model.ts:21-22` | click-soft 184 → f240 |
| S-904 | 186–189 | 300–389 | correction f300, fills f330; `film2-heal-model.ts:23-25` | click 187 → f330 |
| S-905 | 189–194 | 390–539 | proposal f390, regression f435–524, result f525; `film2-heal-model.ts:26-30,182-194` | typing 190.5 → f435; ping 193.5 → f525 |
| S-906 | 194–196 | 540–599 | approval card f540, approve f570; `film2-heal-model.ts:31-33` | click 195 → f570 |
| S-907 | 196–198 | 600–659 | resume f600, first typed character f615; `film2-heal-model.ts:34-37` | typing 196 → f600 |

N7 correction: the suggested chime f150 is off by 30 frames; storyboard chime 150.0 s corresponds to f180, not f150. Pop f435 is exactly 158.5 s. N9 typing sound starts 15 frames before the first character; that difference is documented in PRT-06 and is not an event-boundary mismatch.

## Defects

1. **N8 warning settles 11 frames late.** `docs/video/film2/script/storyboard.md:760` explicitly says the warning is settled at 167.0 s (f150), while `src/product/film2-guide-model.ts:17-20,86-87` starts a 12-frame entry at f150. `src/product/Film2Guide.tsx:170-178` applies the progress to opacity and vertical position; the test at `film2-guide.test.tsx:182-188` confirms an entering state on f150. It reaches full progress at f161 (167.367 s), 11 frames after the locked settled frame. PRT-05 deviation line 8 documents the later settle, and ROADMAP accepts the step, but no storyboard amendment changes this explicit timing. Proposed fix: begin the warning entry early enough to settle at f150, or obtain an owner-approved storyboard amendment reconciling the accepted deviation; update the focused warning test accordingly.

## Commands run and results

- `bun test src/product/film2-verify.test.tsx src/product/film2-guide.test.tsx src/product/film2-heal-sequence.test.tsx`: 58 pass, 0 fail, 72,523 assertions.
- `bun test src/product/film2-heal.test.tsx`: 11 pass, 0 fail, 8,723 assertions.
- `bun run --tsconfig-override ./tsconfig.json /tmp/f2prt08-c/audit.tsx`: 1,620 surface-plus-overlay frames scanned; banned matches 0; cyan frames 180/0/300; surface transform matches 0; fixture counts and next-run disjointness as above. Initial scratch invocation lacked alias resolution; another invocation resolved a different React copy; corrected with tsconfig override and project React imports.
- No capture, full suite, typecheck, lint, or source edits were run.
