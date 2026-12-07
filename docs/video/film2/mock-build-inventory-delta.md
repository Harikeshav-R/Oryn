# Film 2: mock screen and component build inventory delta

This document extends `docs/video/mock-build-inventory.md`; its Parts A–C and conventions remain authoritative except where this delta overrides them. Film 2 uses `docs/video/film2/facts/claims.md`, `tokens/tokens.json`, the approved storyboard and `work/F2-SB-01-deviations.md`. Fixture resolutions in the deviations register take precedence over the original plan. Build only the states visible to the camera. All new identifiers use the `F2-` prefix; existing SC, CMP, DAT, RT, APP, STG, FX and FRT identifiers retain their original meanings.

Author at 1280×720 CSS px, capture at 2560×1440 (DPR 2), deliver 1920×1080 at 30 fps. Keep essential UI above authored y=600. Stage captions are viewport-fixed; product anchors name authored rectangles in kebab-case. Film state, cursor paths, typing, counters and animations are deterministic functions of fixtures and clip-local frame, with no network, wall clock, randomness or timers. Cyan `#2FD8FF` appears only during execution; stopped and passive states are neutral. Preserve all existing cuts, fixtures and timelines. All people and business figures are fictional; no on-screen disclosure tags.

## Part A — Product screens

### F2-SC-01 — Agent detail run
- **Description:** N6, 96–120 s. Extend `demo/oryn-prototype/src/product/apps/AgentBill.tsx:8` and `demo/oryn-prototype/src/product/AgentRunBar.tsx:5` with a Film 2 variant: Gmail invoice, NetSuite PO, bill form and right-docked agent log. Use F2-CMP-01 and F2-CMP-02.
- **Exact strings:** `Agent · Supplier Invoice Reconciler v1.0`, `INV-48210`, `Brightwater Industrial`, `PO-1031`, `$6,240.00`, `Submit`; include the F2-DAT-05 per-action authorization line. Show the explicit Tier 3 authorization for this posting; release approval alone is not posting authorization.
- **Fixtures:** F2-DAT-02, F2-DAT-05; `demo/oryn-prototype/src/data/invoices.ts:28`, `demo/oryn-prototype/src/data/agent-draft.ts`.
- **Anchors:** `agent-cursor`, `invoice-email`, `invoice-number`, `po-number`, `po-total`, `bill-reference`, `bill-amount`, `submit-bill`, `agent-log`, `authorization-line`, `detail-window`.
- **Build notes:** Cursor opens email, reads invoice, opens PO, compares, types reference and amount at 18 characters/s, then submits only after the specific authorization is visible. Use local frames 0–719; preserve the frame-719 rendered window for the wall handoff. Keep log and targets above caption-safe boundary.
- **Done when:** Named values and authorization are visible, pointer and typing scrub identically, and frame 719 is the exact source state for F2-SC-02 tile 1 frame 0.
- **Producing step:** F2-PRT-02.

### F2-SC-02 — Twelve-agent wall
- **Description:** N6, 120–144 s. Add a Film 2 product surface with a 4×3 grid of distinct Gmail/NetSuite mini-windows, each with its own F2-CMP-01 cursor and three-line F2-CMP-02 log. Header and counter overlay remain readable.
- **Exact strings:** `JOB-0118 · 214 invoices`; `Processed`, `Outcome Verified`, `Held`, `Escalated`; `Held — amount differs from PO` for INV-48219. Counter values are snapshots of the 214-case data, not sums of only the twelve visible tiles.
- **Fixtures:** F2-DAT-02, F2-DAT-03, F2-DAT-05.
- **Anchors:** `agent-wall`, `wall-tile-01` through `wall-tile-12`, `wall-tile-10-held`, `job-header`, `counter-processed`, `counter-verified`, `counter-held`, `counter-escalated`.
- **Build notes:** Tile order is specified by F2-DAT-02. Tile 1 local frame 0 must reproduce detail frame 719, including its cursor, log, form, timing and render state; stage scales that same window into the tile. Stagger remaining tile phases deterministically. Counters climb without claiming unverified as verified; at 214 processed show 196 verified, 15 Held and 2 Escalated, with the remaining one not verified and held operationally, but not counted twice in the mutually exclusive tally.
- **Done when:** Twelve distinct tiles and independent paths are visible, INV-48219 is held, counters reach the stated final values, and tile 1 matches the detail frame before scaling.
- **Producing step:** F2-PRT-03.

### F2-SC-03 — Verification and batch summary
- **Description:** N7, 144–162 s. Extend `demo/oryn-prototype/src/product/JobScreen.tsx:213` and `demo/oryn-prototype/src/product/JobSummaryScreen.tsx:80` with Film 2 readback and summary states.
- **Exact strings:** `NetSuite bill record`, `Payment schedule`, `PAY-1207`, `Outcome Verified`, `Observed Complete — Not Verified`, `Held`, `Priya notified`; final mutually exclusive tally `196 / 15 / 2 / 1` with corresponding labels `Outcome Verified / Held / Escalated / Observed Complete — Not Verified`.
- **Fixtures:** F2-DAT-02 and F2-DAT-03, especially INV-48213 without a bill record.
- **Anchors:** `verification-case`, `bill-record-evidence`, `payment-schedule-evidence`, `outcome-verified`, `not-verified`, `hold-action`, `priya-notification`, `batch-tally`.
- **Build notes:** Show independent readback before check glyph. INV-48213 is operationally held and Priya notified, but belongs only to the fourth tally bucket; never turn absence of a bill record into a verified outcome. Use a hollow circle for not verified and distinct pause glyph for Held.
- **Done when:** Evidence appears before verification, INV-48213 shows absent bill evidence and notification, and category counts total 214 without double counting.
- **Producing step:** F2-PRT-04.

### F2-SC-04 — Sofia guidance
- **Description:** N8, 162–176 s. Extend `demo/oryn-prototype/src/product/apps/Hud.tsx:152` and its NetSuite context for Sofia Marin, AP Associate, week 1.
- **Exact strings:** `Sofia Marin · AP Associate · Week 1`; `INV-48231`, `Kestrel Components`, `PO-1051`, `$4,175.00`, `$38.50`, `$4,213.50`, `AP-RULE-017 · Supplier handling fees`; HUD warning: `The $38.50 handling fee is covered by approved terms. Enter it on its own line; do not flag a mismatch.` Next-step text: `Enter the handling fee on its own line`.
- **Fixtures:** F2-DAT-01; `demo/oryn-prototype/src/data/work-records.ts:44-57`; claims C-14 and deviation 1.
- **Anchors:** `sofia-identity`, `guided-invoice`, `guided-po`, `guidance-hud`, `handling-fee-warning`, `handling-fee-line`, `guided-total`.
- **Build notes:** Show the warning before the mistake, then Sofia enters the fee as a separate line. The $4,175.00 PO subtotal plus $38.50 fee equals $4,213.50. Do not show INC-0042, a hold, or AP-RULE-009 for this beat.
- **Done when:** Sofia's human-labelled cursor performs the step, rule and amounts are legible, and the film never falsely treats the approved fee as a mismatch.
- **Producing step:** F2-PRT-05.

### F2-SC-05 — NetSuite layout change and repair
- **Description:** N9, 176–198 s. Add a Film 2 v2 variant to `demo/oryn-prototype/src/product/apps/NetSuiteView.tsx:336`; use Film 2 states of `demo/oryn-prototype/src/product/IncidentScreen.tsx:35`, `TeachScreen.tsx:30`, `RepairScreen.tsx:22` and `ReleaseScreen.tsx:37` in the same directory.
- **Exact strings:** `Reference No.`, `Supplier Invoice #`, `Primary Information`, `Field 'Reference No.' not found — stopped, nothing posted`, `INC-0051`, `INV-49301`, `INV-49302`, `INV-49303`, `REP-0051-1`, `Supplier Invoice Reconciler v1.0 → v1.1`, `SIM-AP-RECON-34`, `28 passed · 6 expected safe escalations · 0 failed`, `Marcus Webb`, `Approve`, `Resume`.
- **Fixtures:** F2-DAT-04 and F2-DAT-05; claims C-15 and C-16.
- **Anchors:** `reference-no-old`, `primary-information-tab`, `supplier-invoice-field`, `agent-stop-message`, `incident-id`, `affected-invoices`, `correction-field`, `repair-diff`, `regression-results`, `marcus-approval`, `agent-resume`.
- **Build notes:** Old layout places `Reference No.` outside the Primary Information tab; v2 removes it there and exposes renamed `Supplier Invoice #` under that tab. Search fails and execution stops before posting any of the three next-run invoices. Show containment, Priya's correction, proposed diff, regression and Marcus's approval in order; cyan only during regression or resumed execution. Never add these cases to JOB-0118.
- **Done when:** All three cases stop with nothing posted, the correction matches the visible new layout, the 34-case result is 28/6/0, and resume follows approval.
- **Producing step:** F2-PRT-06.

### F2-SC-06 — Work, observation and learning continuity
- **Description:** N2, N3 and N5, 16–50 and 68–96 s. Extend existing work and observation product surfaces and Film 2 clip specs; use `demo/oryn-prototype/src/data/demonstrations.ts` and `demo/oryn-prototype/src/data/simulation.ts` for learning.
- **Exact strings:** `Observation active`, `Pause observation`, `Personal apps excluded`, `BANK ACCT`, `Masked on device`, `Observed steps`; list `Opened email`, `Read invoice`, `Found PO`, `Compared`, `Posted`. N5: `D1 · Priya Nair · INV-48203`, `D2 · Priya Nair · INV-48204`, `D3 · Jamal Carter · INV-48207`, `Workflow Candidate`, `Gmail`, `NetSuite`, `Google Sheets`, `Never guess an amount`, `SIM-AP-RECON`, `22 passed · 6 expected safe escalations · 0 failed`, `Supplier Invoice Reconciler v1.0`.
- **Fixtures:** F2-DAT-02, F2-DAT-06; existing demonstrations, simulation and agent-draft fixtures; claims C-11, C-12, C-18 and C-22.
- **Anchors:** `work-email`, `work-invoice`, `work-po`, `work-tracker`, `observation-toggle`, `excluded-apps`, `masked-bank-account`, `pause-observation`, `observed-steps`, `demonstration-cards`, `workflow-candidate`, `playbook-approval`, `agent-scope`, `simulation-results`, `agent-approval`.
- **Build notes:** N2 shows Priya reading, comparing, posting and updating the tracker. N3 builds the five steps in order; protected data is masked from the first frame, and excluded app contents never enter the capture. N5 shows Marcus approving playbook and then agent, separately; the 28-case passing simulation precedes agent approval. Include all three allowed apps. Posting needs its own Tier 3 authorization.
- **Done when:** Work and observation follow the same workflow, privacy controls and list are visible, learning shows 22/6/0 and both approvals in order.
- **Producing step:** F2-PRT-07.

### F2-SC-07 — Value view
- **Description:** N11, 212–218 s. Adapt `demo/oryn-prototype/src/product/CommandScreen.tsx:20` as a Film 2 value view.
- **Exact strings:** `63 hours a week of matching → ~6 hours of review`, `Every posted bill checked`.
- **Fixtures:** F2-DAT-06; claims C-03, C-10 and C-26.
- **Anchors:** `value-view`, `manual-hours`, `review-hours`, `posted-bills-check`.
- **Build notes:** Present weekly review time as an illustrative estimate, not a measured deployment outcome. Render the six-second product view; F2-STG-06 owns the subsequent end card.
- **Done when:** Both values and the readback claim are readable above the caption region and no invented traction is shown.
- **Producing step:** F2-PRT-07.

## Part B — Components, fixtures and runtime

### F2-CMP-01 — Agent cursor
- **Description:** A film-runtime pointer with cyan arrow, bot glyph and label; human pointers remain ink arrows labelled with the person's first name.
- **Exact strings:** `Agent · Supplier Invoice Reconciler v1.0`; repair variant `Agent · Supplier Invoice Reconciler v1.1` only after approval.
- **Fixtures:** F2-DAT-05 and per-clip cursor path.
- **Anchors:** `agent-cursor`, `agent-cursor-label` and screen-specific named targets.
- **Build notes:** Derive position and label from clip-local frame. Use cyan only while the agent executes; remove cyan when stopped. Scale legibly within wall tiles without changing the frame-0 handoff.
- **Done when:** Each moving agent is visibly distinct from humans, all paths scrub deterministically and stopped state has no cyan.
- **Producing step:** F2-PRT-02.

### F2-CMP-02 — Agent log panel
- **Description:** Right-docked 320 authored-px panel for full detail and a three-line compact tile variant.
- **Exact strings:** `Agent log`; rows use `HH:MM:SS  <glyph> <action>` and the F2-DAT-05 scripts.
- **Fixtures:** F2-DAT-05.
- **Anchors:** `agent-log`, `agent-log-line-1`, `agent-log-line-2`, `agent-log-line-3`, `authorization-line`.
- **Build notes:** Reveal characters at 40 characters/s, newest at bottom. Wrap long rows at word boundaries within the panel without clipping; retain timestamp and glyph. Wall tiles show the latest three complete/typing lines. Use deterministic frame-derived reveals.
- **Done when:** Text fits its panel, values and timestamps match the scripts, and frame-by-frame scrubbing produces the same visible characters.
- **Producing step:** F2-PRT-02.

### F2-DAT-01 — Sofia fixture
- **Description:** Add Sofia to `demo/oryn-prototype/src/data/people.ts:8-26`.
- **Exact strings:** `sofia`, `Sofia Marin`, `AP Associate`, `Employee`, `Week 1`.
- **Fixtures:** Existing `PEOPLE`, `PersonId` and `Person`; F2-SC-04.
- **Build notes:** Extend `PersonId` with `sofia`; append `{ id: 'sofia', name: 'Sofia Marin', title: 'AP Associate', role: 'Employee' }`. `Role` already includes `Employee` (`demo/oryn-prototype/src/data/labels.ts:3-4`), so do not widen Role or change role semantics. Store week-one context in Film 2 guidance data, not a global authorization role.
- **Done when:** Sofia resolves by ID with the exact title and employee viewpoint, and existing people and roles remain unchanged.
- **Producing step:** F2-PRT-01.

### F2-DAT-02 — JOB-0118 deterministic batch
- **Description:** Add `demo/oryn-prototype/src/data/job-0118.ts` with the eleven existing invoice records plus 203 generated records; keep `INVOICE_CASES` unchanged (`demo/oryn-prototype/src/data/invoices.ts:27-65`).
- **Exact strings:** `JOB-0118`, `Outcome Verified`, `Held`, `Escalated`, `Observed Complete — Not Verified`, `Missing Purchase Order`, `amount differs from PO`, `quantity differs from PO`.
- **Fixtures:** Existing `INVOICE_CASES`; supplier order `demo/oryn-prototype/src/data/people.ts:33-45`.
- **Build notes:** Use 0-based generated index `i=0..202`: invoice `INV-${49001+i}`; supplier `SUPPLIERS[i % SUPPLIERS.length]`; PO `PO-${20001+i}`; base PO cents `100000 + 1250*i`. Indices 0–188 are verified with invoice cents equal to PO cents. Indices 189–195 are held for amount difference: invoice cents = PO cents + 1000, quantity 1 on both. Indices 196–202 are held for quantity difference: unit price equals base PO cents, PO quantity 1, invoice quantity 2, invoice total = 2 × PO cents. This produces 189 verified and 14 held generated cases, split 7/7 by reason. Integer cents only; values derive solely from index, with no random or time input.

  For the existing 11, derive separate Film 2 outcome records without mutating the originals: verified INV-48210, INV-48211, INV-48212, INV-48214, INV-48216, INV-48217, INV-48220; unverified INV-48213; held for amount INV-48219; escalated INV-48215 and INV-48218. INV-48219 remains $18,420.00 vs PO-1042 $17,980.00. Thus 7+189=196 verified, 1+14=15 held, 2 escalated, 1 not verified: 214 total. INV-48213 has an operational hold but is not added to the 15 tally bucket.

  Wall tile IDs in row-major order: 01 INV-48210, 02 INV-48211, 03 INV-48212, 04 INV-48213, 05 INV-48214, 06 INV-48215, 07 INV-48216, 08 INV-48217, 09 INV-48218, 10 INV-48219, 11 INV-48220, 12 INV-49001. Keep each case's actual outcome; a tile need not resolve while the wall is shown.
- **Done when:** Repeated generation returns identical cases, all IDs are unique, all arithmetic and outcome counts match, and the named tile order and hold reasons are exact.
- **Producing step:** F2-PRT-01.

### F2-DAT-03 — Film-only verification evidence and labels
- **Description:** Add Film 2 evidence per JOB-0118 case without changing old global labels in `demo/oryn-prototype/src/data/status.ts`.
- **Exact strings:** `Outcome Verified`, `Observed Complete — Not Verified`, `Held`, `Escalated`, `NetSuite bill record`, `Payment schedule`, `PAY-1207`, `No bill record found`, `Priya notified`.
- **Fixtures:** F2-DAT-02; claims C-08 and C-24.
- **Build notes:** For each verified invoice, use bill record ID `BILL-<invoice numeric suffix>` (for example `BILL-48210`) and payment run `PAY-1207`; record independent bill and schedule readbacks. For INV-48213, both bill-record ID and bill-record readback are absent; no payment schedule entry may be invented for a nonexistent bill. Store the not-verified outcome, operational Held flag and notification separately from the mutually exclusive final tally. Held mismatches and missing-PO escalations have no fabricated bill or payment evidence. Use check, hollow circle, pause and person/arrow glyphs respectively.
- **Done when:** Only independently read-back bills show `Outcome Verified`, INV-48213 remains unverified and held with a Priya notification, and old status labels remain untouched.
- **Producing step:** F2-PRT-01.

### F2-DAT-04 — Incident and repair fixtures
- **Description:** Film-only incident, next-run cases, correction, repair and regression data, separate from INC-0042 and JOB-0117.
- **Exact strings:** `INC-0051`; `INV-49301`, `INV-49302`, `INV-49303`; `Reference No.`; `Supplier Invoice #`; `Primary Information`; `Field 'Reference No.' not found — stopped, nothing posted`; `REP-0051-1`; `Supplier Invoice Reconciler v1.0 → v1.1`; `SIM-AP-RECON-34`; `28 passed · 6 expected safe escalations · 0 failed`; `Priya Nair`; `Marcus Webb`.
- **Fixtures:** Claims C-15 and C-16; repair structure precedent `demo/oryn-prototype/src/data/incident.ts:29-50`.
- **Build notes:** Model field rename and move, three stopped cases with zero postings, Priya's correction as input, proposed selector diff, 34 intended outcomes and Marcus's explicit approval before resume. The three cases are in the next queue run, never the 214-case batch.
- **Done when:** Fixture ordering and exact labels support the complete stop → contain → correction → proposal → test → approval → resume sequence.
- **Producing step:** F2-PRT-01.

### F2-DAT-05 — Agent action scripts
- **Description:** Frame-addressed log scripts for the detail run, wall tiles and incident stop.
- **Exact strings:** Detail rows, each revealed sequentially at 40 characters/s, with the timestamp as fixture text rather than wall-clock time:

  ```text
  09:00:00  › Opened INV-48210 email
  09:00:03  › Found PO-1031
  09:00:06  ✓ Invoice and PO: $6,240.00
  09:00:09  ✓ Posting authorized for INV-48210
  09:00:12  › Entered INV-48210
  09:00:15  › Entered $6,240.00
  09:00:18  › Submitted bill
  ```

  Tile rows use actual case fields: `09:00:00  › Opened <invoice>`, `09:00:03  › Checked <PO or no PO>`, `09:00:06  <glyph> <outcome or current action>`. For INV-48219 the final line is `09:00:06  ‖ Held — amount differs from PO`. For a missing PO use `↗ Escalated — Missing Purchase Order`; for INV-48213 use `○ Observed Complete — Not Verified` only after the readback failure. The incident line is `Field 'Reference No.' not found — stopped, nothing posted`.
- **Fixtures:** F2-DAT-02 through F2-DAT-04; existing agent authorization boundaries in `demo/oryn-prototype/src/data/agent-draft.ts`.
- **Build notes:** Wrap rows inside the 320 px panel, never truncate essential values. Start detail lines at seconds 0, 3, 6, 9, 12, 15 and 18; each finishes before the next and before 24 s at 40 characters/s. The authorization is a distinct recorded approval for this posting; do not imply Marcus's release approval alone authorizes the bill. Wall times are deterministic local display labels, not a claim of real execution.
- **Done when:** Exact values, sequence and authorization are visible; each line completes within its allotted interval and repeated scrubs match.
- **Producing step:** F2-PRT-01.

### F2-DAT-06 — Value metrics
- **Description:** Central Film 2 value and throughput fixture, sourced exclusively from C-01–C-10.
- **Exact strings:** `420 invoices / week`, `9 min / invoice`, `63 hours / week`, `214 invoices`, `38 minutes`, `~32 hours by hand`, `~6 hours / week of review`, `196 Outcome Verified`, `15 Held`, `2 Escalated`, `1 Observed Complete — Not Verified`.
- **Fixtures:** `docs/video/film2/facts/claims.md:9-18`, F2-DAT-02 and F2-DAT-03.
- **Build notes:** 420×9=3,780 minutes=63 hours; 214×9=1,926 minutes≈32.1 hours. Eighteen cases require a person: 15 held + 2 escalated + 1 not verified. The approximate six hours extrapolates 18/214 to 420 weekly invoices and about 10 minutes each. All figures are illustrative, not measured traction.
- **Done when:** Every view reads the same values and mutually exclusive outcome totals sum to 214.
- **Producing step:** F2-PRT-01.

### F2-RT-01 — Film 2 cut, timelines and capture plumbing
- **Description:** Add the `film2` cut and its nine deterministic product clips without altering old specs or timelines.
- **Exact strings:** `film2`, `S-<section number><two-digit index>`, `demo/video/clips/film2/<clip-id>.mp4`, `demo/video/clips/film2/<clip-id>.json`.
- **Fixtures:** F2-DAT-01–06 and the approved storyboard; `demo/oryn-prototype/scripts/contract.ts:10-33` is the actual timeline validation contract.
- **Build notes:** Extend `CutName` and `PRODUCT_CUTS` at `demo/oryn-prototype/scripts/clips.ts:9,52`, add nine clip rows and an entry regex accepting the storyboard's `S-` digit IDs. Extend `ClipSpec.cut` at `demo/oryn-prototype/src/product/clip-specs.ts:67-68` and append Film 2 specs to `CLIP_SPECS` at line 285 via new `src/product/clip-specs-film2-*.ts`. Register surfaces in `demo/oryn-prototype/src/app/film-surfaces.ts:9-30`. Add `demo/oryn-prototype/film/film2/<clip-id>.timeline.json` for each clip, with scene, film start frame, exact duration and storyboard entry on every event. Sidecar anchor rectangles and per-frame arrays must follow the implemented capture contract, not an invented schema. PRT-01 establishes plumbing; subsequent PRT steps fill their owned surfaces and specs; PRT-07 owns the work, observe and learn specs.

  | Clip | Section | Film seconds | Start frame | Local frames |
  |---|---|---:|---:|---:|
  | `f2-n2-work` | N2 | 16–32 | 480 | 480 |
  | `f2-n3-observe` | N3 | 32–50 | 960 | 540 |
  | `f2-n5-learn` | N5 | 68–96 | 2040 | 840 |
  | `f2-n6-agent-detail` | N6 | 96–120 | 2880 | 720 |
  | `f2-n6-agent-wall` | N6 | 120–144 | 3600 | 720 |
  | `f2-n7-verify` | N7 | 144–162 | 4320 | 540 |
  | `f2-n8-guide` | N8 | 162–176 | 4860 | 420 |
  | `f2-n9-heal` | N9 | 176–198 | 5280 | 660 |
  | `f2-n11-value` | N11 | 212–218 | 6360 | 180 |

  Capture each from `demo/oryn-prototype` with `bun run scripts/capture.ts --cut film2 --clip <id>`. Frame 0 of wall tile 1 must equal detail local frame 719 before scaling; N1 reuses detail, wall and verify media at selected offsets. N4, N10 and N11 218–232 are not product clips.
- **Done when:** All nine entries, surfaces, timeline files and named anchors resolve; capture outputs have the specified frame counts and detail-to-wall continuity.
- **Producing step:** F2-PRT-01; F2-PRT-02–07 complete their assigned surfaces and specs.

### F2-RT-02 — Additive compatibility and audit
- **Description:** Guard old cuts while auditing Film 2 data, anchors and continuity.
- **Exact strings:** `hackathon`, `launch`, `film2`; `bun test`; `bun run typecheck`.
- **Fixtures:** Existing cut specs, timelines, fixtures and Film 2 F2-DAT-01–06.
- **Build notes:** Old hackathon and launch spec files and timeline files remain byte-identical; additive Film 2 registries and any minimal shared union extension must not change their output. Run the prototype's `bun test` and `bun run typecheck`; audit the nine clips, their entry IDs, counts, evidence, authorization, caption-safe anchors and the detail/wall seam against claims and storyboard.
- **Done when:** Both checks pass, old specs and timelines are byte-identical, and every Film 2 numerical and continuity assertion is reconciled.
- **Producing step:** F2-PRT-08.

## Part C — Stage graphics

Kit source snippets own no timeline; copy needed blocks into the scene template, replace `SCENE-` prefixes and append calls to its single paused timeline (`demo/video/stage-kit/README.md:3-5,15-17`). Add Film 2 variants without changing old behavior; run the relevant disposable harness and sync only to the Film 2 target. Stage cards use 2 px ink outlines and 6 px hard shadows; product interiors stay flat.

### F2-STG-01 — Progress rail
- **Description:** Six-pill rail, visible only in N3 and N5–N9; viewport-fixed above the product.
- **Exact strings:** `Watch`, `Learn`, `Run`, `Check`, `Guide`, `Fix`.
- **Fixtures:** `docs/video/film2/tokens/tokens.json:41-50`.
- **Build notes:** Add a Film 2 snippet under `demo/video/stage-kit/snippets/`. Center in y=16–44; IBM Plex Mono 500, 13 px. Active pill ink/white; done has check glyph; future has hairline outline. Choose state from section, not elapsed wall time.
- **Done when:** Each permitted section has the correct active and completed pills; N1, N2, N4, N10 and N11 show no rail.
- **Producing step:** F2-KIT-02.

### F2-STG-02 — Large caption style
- **Description:** Film 2-only two-line caption host, replacing the old one-line subtitle rule.
- **Exact strings:** Caption text comes only from the approved voice transcript; silence draws no caption.
- **Fixtures:** `docs/video/film2/tokens/tokens.json:28-39`; `demo/video/stage-kit/README.md:101-117`.
- **Build notes:** Extend the type snippet additively: x=128, width=1024, bottom=688; IBM Plex Mono 600, 27 px authored, 1.25 line height, white on `#0A0A0A`, maximum two lines. Keep viewport-fixed above camera content and size height for two lines. At delivery font size is 40.5 px; check at 360 px viewing width.
- **Done when:** Two lines fit without clipping, captions stay fixed through camera moves, and the delivered and phone checks meet the film's legibility rule.
- **Producing step:** F2-KIT-01.

### F2-STG-03 — How-it-works diagram
- **Description:** N4 four-node stage diagram derived from the existing AI boundary group in `demo/video/stage-kit/README.md:181-200` and `demo/video/stage-kit/snippets/diagrams.html:1-12`.
- **Exact strings:** `Laptop`, `Capture · exclusions · masking stay here`, `Oryn`, `Cloud AI through Oryn's gateway builds playbooks and agents`, `People`, `Approve before anything runs`, `Your apps`, `Agent works; results checked against the system of record`.
- **Fixtures:** Claim C-17 and `docs/architecture/cloud-inference.md`.
- **Build notes:** Four nodes left to right with directional connectors and a visible human approval gate; authorized cloud inference supplies suggestions, never authority. Keep all text above caption safe area; no cyan while idle. Extend snippets additively and use one paused scene timeline.
- **Done when:** Local privacy boundary, cloud gateway, human approval and independent readback are distinct and correctly ordered.
- **Producing step:** F2-KIT-03.

### F2-STG-04 — Detail-to-wall transition and counters
- **Description:** At 120 s cross-fade the held detail screen into the wall (no scale, owner rule A4), with the wall's own JOB-0118 counters beneath. The wall clip draws its header and counters itself; do not mount the stage counter rows over it.
- **Exact strings:** `JOB-0118 · 214 invoices`, `Processed`, `Outcome Verified`, `Held`, `Escalated`, `38 min`, `~32 hours by hand` (F2-GAP-02).
- **Fixtures:** F2-SC-01, F2-SC-02, F2-DAT-02, F2-DAT-03.
- **Build notes:** Additive Film 2 helper `kitFilm2DetailToWallFade` in `demo/video/stage-kit/snippets/transitions.js` (the original `kitFilm2DetailToWall` scale-into-tile helper stays but is not used in Film 2): two separate untimed sibling layers, detail opacity 1→0 and wall opacity 0→1 over 120.0–121.0 on `power2.inOut`, nothing scaled or moved. Start from detail frame 719; wall frame 0 tile 1 holds the same window. Keep captions and rail fixed. Counter overlay rows (`kitFilm2Counters`) are stand-ins: the captured wall already draws 214 / 196 / 15 / 2 with the separately tracked not-verified case, so the scene uses the clip's counters. Per F2-GAP-02 also `kitFilm2TimeBadgeIn` (`38 min` badge at 136.0, placed in the wall's badge slot x372–512, y72–104) and `kitFilm2CompareIn` (comparison card `38 min` vs `~32 hours by hand`, settled by 141.5, wall dimmed to 60%).
- **Done when:** No cursor or content jump occurs at the seam and nothing is scaled; the dissolve opacities always sum to 1; counter categories remain consistent and do not count the unverified hold twice.
- **Producing step:** F2-KIT-04.

### F2-STG-05 — Hook type and product flashes
- **Description:** N1 dark stage with kinetic type and three brief product flashes: agent cursor, twelve-window wall and verified stamp.
- **Exact strings:** `Priya and her team match 420 invoices a week by hand.`, `What if her work could run itself, and check its own work?`, `Oryn watches how your team really works, turns it into AI agents, checks their work, and keeps them working.`, `Outcome Verified`, and the N2 overlays of F2-GAP-01: `INV-48210 · Brightwater Industrial · $6,240.00`, `9 min`, `× 420 / week`, `= 63 hours`.
- **Fixtures:** Claims C-25 and C-27; F2-SC-01–03 and their captured clips.
- **Build notes:** Extend `demo/video/stage-kit/snippets/type.html` and reuse `identity.html`; mount the same detail, wall and verify media at selected source offsets (S-102: detail f450–f479, wall f360–f389, verify f150–f179 in a 672×378 window at [304,208]). Finish the definition and show the Oryn mark by 16.0 s (mark draws at 9.0). Keep every settled text beat on screen at least 0.3 seconds per word, and keep type outside the caption strip. Per F2-GAP-01 also add `kitFilm2ChipIn` and `kitFilm2EquationIn` for the N2 stage chip and equation counter (tokens on the beat at 28.0, 28.5, 29.0; product layer dims to 35%).
- **Done when:** Three recognizable flashes and the full definition appear in order, with no implication Priya alone handles 420 weekly invoices.
- **Producing step:** F2-KIT-05.

### F2-STG-06 — Value card and end card
- **Description:** N11 value treatment 212–218 s, A8 generality screen 218–226 s and six-second end card 226–232 s.
- **Exact strings:** `63 hours a week of matching → ~6 hours of review`, `Every posted bill checked`, `Oryn`, `Watch · Learn · Run · Check · Guide · Fix` (tagline, storyboard S-1104), `https://github.com/Harikeshav-R/Oryn`.
- **Fixtures:** F2-DAT-06; claims C-20 and C-26; `demo/video/stage-kit/README.md:254-274`.
- **Build notes:** Add Film 2 value and end-card variants to the kit; reuse existing wordmark and orbit rather than redrawing them. Value uses F2-SC-07 and may be framed in a stage card. End card holds for the full six seconds; tagline comes from the approved storyboard. Do not alter the old end-card variants or imply the estimates are measured.
- **Done when:** Value remains readable, URL is exact, and the end card holds for six seconds without obscuring captions.
- **Producing step:** F2-KIT-05.

### F2-STG-07 — IBM Bob frame reuse
- **Description:** N10, 198–212 s, reuses the existing KIT-05c Bob frame and authorized footage.
- **Exact strings:** `Built with IBM Bob`; footage speed labels `16×` and `10×` when the corresponding sped-up source spans are shown.
- **Fixtures:** `demo/video/stage-kit/README.md:207-221`; `demo/video/footage/bob-code.mov`, `demo/video/footage/bob-review.mov`, `demo/video/footage/bob-review-notes.md`; F2-FTG-01 selected in-points; claim C-19.
- **Build notes:** Preserve source playback rate and in-points chosen by F2-FTG-01, show speed labels outside the recording, never overlay the recorded screen, and exclude the incorrect `28, not 34` span. Show only supported review/build-assistance claims; never attribute Film 2 additions to Bob. Existing footage already contains sped-up middle portions, so do not describe those portions as real-time.
- **Done when:** Frame mounts approved excerpts, speed labels are visible at the appropriate spans, no prohibited remark appears and attribution matches the evidence.
- **Producing step:** F2-KIT-05.

## Part D — Coverage audit

Every storyboard entry (`script/storyboard.md` v1.0 with amendments, 57 entries) mapped to the items that render it. Items outside this list (captions F2-STG-02, rail F2-STG-01, runtime F2-RT-01, compatibility F2-RT-02) apply to every entry of the sections named in their Part. Two needs had no item and became gaps.

| Entry | Film time | Clip or source | Rendered by | Notes |
|---|---|---|---|---|
| S-101 | 0–4.5 | none — stage | F2-STG-05, F2-STG-02 | Kinetic problem line (amended A1); caption strip owned by F2-STG-02. |
| S-102 | 4.5–9 | f2-n6-agent-detail f450–f479 | F2-STG-05, F2-SC-01, F2-SC-02, F2-SC-03, F2-CMP-01 | Three remounted flashes of the detail, wall and verify clips (no new capture), cut at 5.5/6.5/7.5. |
| S-103 | 9–16 | none — stage | F2-STG-05 | Oryn mark (9.5) from identity.html plus definition type. |
| S-201 | 16–20 | f2-n2-work f0–f119 | F2-SC-06, F2-GAP-01 | Priya in Gmail (INV-48210); stage invoice chip is F2-GAP-01. |
| S-202 | 20–24 | f2-n2-work f120–f239 | F2-SC-06 | NetSuite PO-1031 comparison. |
| S-203 | 24–28 | f2-n2-work f240–f359 | F2-SC-06 | Bill post and Google Sheets AP Exceptions Tracker row. |
| S-204 | 28–32 | f2-n2-work f360–f479 | F2-SC-06, F2-DAT-06, F2-GAP-01 | Stage equation counter (F2-GAP-01) with F2-DAT-06 numbers. |
| S-301 | 32–36 | f2-n3-observe f0–f119 | F2-SC-06, F2-STG-01 | Observation on, Pause observation, rail enters. |
| S-302 | 36–40 | f2-n3-observe f120–f239 | F2-SC-06, F2-STG-01 | Exclusions list. |
| S-303 | 40–44 | f2-n3-observe f240–f359 | F2-SC-06, F2-STG-01 | BANK ACCT masked on device. |
| S-304 | 44–50 | f2-n3-observe f360–f539 | F2-SC-06, F2-STG-01 | Observed steps list builds; rail exit at 49.5–50.0. |
| S-401 | 50–54 | none — stage (F2-STG-03) | F2-STG-03 | Laptop node. |
| S-402 | 54–58 | none — stage (F2-STG-03) | F2-STG-03 | Oryn node and connector. |
| S-403 | 58–62 | none — stage (F2-STG-03) | F2-STG-03 | People node and connector. |
| S-404 | 62–68 | none — stage (F2-STG-03) | F2-STG-03 | Your apps node and connector; full diagram hold. |
| S-501 | 68–73 | f2-n5-learn f0–f149 | F2-SC-06, F2-DAT-02, F2-STG-01 | D1–D3 cards from demonstrations.ts; rail enters. |
| S-502 | 73–76 | f2-n5-learn f150–f239 | F2-SC-06 | Workflow Candidate merge. |
| S-503 | 76–80 | f2-n5-learn f240–f359 | F2-SC-06 | Marcus approves the playbook. |
| S-504 | 80–84 | f2-n5-learn f360–f479 | F2-SC-06 | Agent scope Gmail, NetSuite, Google Sheets; stop rule. |
| S-505 | 84–90 | f2-n5-learn f480–f659 | F2-SC-06 | SIM-AP-RECON run 22/6/0 from simulation.ts. |
| S-506 | 90–96 | f2-n5-learn f660–f839 | F2-SC-06 | Marcus approves v1.0 Supervised Assist. |
| S-601 | 96–99 | f2-n6-agent-detail f0–f89 | F2-SC-01, F2-CMP-01, F2-CMP-02, F2-DAT-05 | Detail window; Agent log line 1. |
| S-602 | 99–102 | f2-n6-agent-detail f90–f179 | F2-SC-01, F2-CMP-01, F2-CMP-02, F2-DAT-05 | PO-1031; log line 2. |
| S-603 | 102–105 | f2-n6-agent-detail f180–f269 | F2-SC-01, F2-CMP-01, F2-CMP-02, F2-DAT-05 | Totals $6,240.00; log line 3. |
| S-604 | 105–108 | f2-n6-agent-detail f270–f359 | F2-SC-01, F2-CMP-02, F2-DAT-05 | Posting authorization line. |
| S-605 | 108–111 | f2-n6-agent-detail f360–f449 | F2-SC-01, F2-CMP-01, F2-DAT-05 | Reference typed at 18 chars/s. |
| S-606 | 111–114 | f2-n6-agent-detail f450–f539 | F2-SC-01, F2-CMP-01, F2-DAT-05 | Amount typed at 18 chars/s. |
| S-607 | 114–117 | f2-n6-agent-detail f540–f629 | F2-SC-01, F2-CMP-01, F2-DAT-05 | Submit press (conditional click). |
| S-608 | 117–120 | f2-n6-agent-detail f630–f719 | F2-SC-01, F2-CMP-02 | Final frame 719 is the wall seam frame. |
| S-609 | 120–123 | f2-n6-agent-wall f0–f89 | F2-SC-02, F2-STG-04, F2-DAT-02, F2-CMP-01 | Scale-into-tile 120.0–121.0, header counters; wall frame 0 tile 1 = detail frame 719. |
| S-610 | 123–127 | f2-n6-agent-wall f90–f209 | F2-SC-02, F2-DAT-02, F2-DAT-05 | Twelve tiles, own cursors and logs. |
| S-611 | 127–131 | f2-n6-agent-wall f210–f329 | F2-SC-02, F2-STG-04, F2-DAT-02 | Counters climb. |
| S-612 | 131–136 | f2-n6-agent-wall f330–f479 | F2-SC-02, F2-DAT-02 | Tile 10 INV-48219 Held — amount differs from PO. |
| S-613 | 136–141 | f2-n6-agent-wall f480–f629 | F2-SC-02, F2-STG-04, F2-DAT-06, F2-GAP-02 | Counters 214/196/15/2; 38 min badge is F2-GAP-02. |
| S-614 | 141–144 | f2-n6-agent-wall f630–f719 | F2-STG-04, F2-DAT-06, F2-GAP-02 | 38 min vs ~32 hours comparison card is F2-GAP-02. |
| S-701 | 144–148 | f2-n7-verify f0–f119 | F2-SC-03, F2-DAT-03 | Readback running, empty evidence rows. |
| S-702 | 148–152 | f2-n7-verify f120–f239 | F2-SC-03, F2-DAT-03 | BILL-48210, PAY-1207, Outcome Verified. |
| S-703 | 152–156 | f2-n7-verify f240–f359 | F2-SC-03, F2-DAT-03 | INV-48213 No bill record found; Observed Complete — Not Verified. |
| S-704 | 156–158 | f2-n7-verify f360–f419 | F2-SC-03, F2-DAT-03 | Held, Priya notified (amended A2). |
| S-705 | 158–162 | f2-n7-verify f420–f539 | F2-SC-03, F2-DAT-02, F2-DAT-03 | Batch tally 196 / 15 / 2 / 1, lands 158.5. |
| S-801 | 162–166 | f2-n8-guide f0–f119 | F2-SC-04, F2-DAT-01 | Sofia Marin · AP Associate · Week 1; INV-48231 / PO-1051. |
| S-802 | 166–171 | f2-n8-guide f120–f269 | F2-SC-04 | HUD warning with AP-RULE-017 text. |
| S-803 | 171–176 | f2-n8-guide f270–f419 | F2-SC-04 | Fee entered on its own line; total $4,213.50. |
| S-901 | 176–179 | f2-n9-heal f0–f89 | F2-SC-05, F2-DAT-04, F2-CMP-01 | NetSuite v2 layout; Reference No. → Supplier Invoice #. |
| S-902 | 179–183 | f2-n9-heal f90–f209 | F2-SC-05, F2-DAT-04, F2-DAT-05, F2-CMP-01 | Agent stop message; cyan→ink. |
| S-903 | 183–186 | f2-n9-heal f210–f299 | F2-SC-05, F2-DAT-04 | INC-0051; INV-49301–49303 Held. |
| S-904 | 186–189 | f2-n9-heal f300–f389 | F2-SC-05, F2-DAT-04 | Priya’s correction. |
| S-905 | 189–194 | f2-n9-heal f390–f539 | F2-SC-05, F2-DAT-04 | REP-0051-1 diff, v1.0 → v1.1, SIM-AP-RECON-34 run. |
| S-906 | 194–196 | f2-n9-heal f540–f599 | F2-SC-05, F2-DAT-04 | Marcus approves. |
| S-907 | 196–198 | f2-n9-heal f600–f659 | F2-SC-05, F2-CMP-01, F2-DAT-04 | Agent v1.1 resumes; rail exit at 197.5–198.0. |
| S-1001 | 198–203 | none — footage: bob-code.mov 0.0–5.0 s (muted) | F2-STG-07, F2-FTG-01 | bob-code.mov 0.0–5.0 s with 16× and Middle section sped up labels. |
| S-1002 | 203–208 | none — footage: bob-code.mov 14.6–19.5 s (muted) | F2-STG-07, F2-FTG-01 | bob-code.mov 14.6–19.5 s. |
| S-1003 | 208–212 | none — footage: bob-review.mov 12.0–16.6 s (muted, cropped) | F2-STG-07, F2-FTG-01 | bob-review.mov 12.0–16.6 s cropped; no 28-not-34 span. |
| S-1101 | 212–218 | f2-n11-value f0–f179 | F2-SC-07, F2-STG-06, F2-DAT-06 | Value view and value card. |
| S-1102 | 218–219.5 | none — stage (A8) | n11-close | That was one example. |
| S-1103 | 219.5–226 | none — stage (A8) | n11-close | Generality headline and eight workflow cards. |
| S-1104 | 226–232 | none — stage (F2-STG-06) | F2-STG-06 | End card, tagline Watch · Learn · Run · Check · Guide · Fix, URL; 6 s hold. |

### F2-GAP-01 — N2 stage overlays (invoice chip and equation counter)
- **Need:** S-201 shows a stage chip naming the invoice (`INV-48210 · Brightwater Industrial · $6,240.00`); S-204 shows the equation counter (`9 min`, `× 420 / week`, `= 63 hours`) built on the beat at 28.0, 28.5 and 29.0 with the product layer dimmed to 35%.
- **Resolution:** extend F2-STG-05 (`type.html`, group `film2-kinetic`): add `kitFilm2ChipIn` and `kitFilm2EquationIn` (additive, scene-local `{ at, reduced }`, single paused timeline). Numbers from F2-DAT-06 only.
- **Done when:** the chip text and the three equation tokens match the exact strings; the equation is settled at 29.0 and held to 32.0; captions stay clear.
- **Producing step:** F2-KIT-05.

### F2-GAP-02 — N6 time badge and comparison card
- **Need:** S-613 shows a `38 min` stage badge beside the JOB-0118 header at 136.0; S-614 shows a comparison card `38 min` versus `~32 hours by hand` with the wall dimmed to 60%.
- **Resolution:** extend F2-STG-04 (the counter overlay helper in `transitions.js` or its separate snippet): add `kitFilm2TimeBadgeIn` and `kitFilm2CompareIn`. Values from F2-DAT-06 (C-09).
- **Done when:** both strings are exact, the badge lands on 136.0, the card settles by 141.5 and holds to 144.0, and no essential wall content falls below authored y600.
- **Producing step:** F2-KIT-04.
