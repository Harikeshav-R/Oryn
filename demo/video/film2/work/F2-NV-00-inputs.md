# F2-NV-00 scene inputs ledger

Sources: `docs/video/film2/script/storyboard.md` (S-IDs, entry timings, content, rails and film SFX), `script/amendments.md` A1–A5, `docs/video/film2/ROADMAP.md` §0.9 and F2-NV-01–11, `demo/oryn-prototype/work/F2-PRT-02-deviations.md` through `F2-PRT-07-deviations.md`, `F2-CAP-deviations.md`, `demo/video/stage-kit/work/F2-KIT-01-notes.md` through `F2-KIT-05-notes.md`, `demo/video/film2/work/F2-FTG-01-deviations.md` and `F2-VO-01-timing-report.md`. Frame numbers are clip-local, inclusive, unless noted; film intervals are half-open. Scene-local times below are derived by subtracting the slot start from the storyboard's absolute entry start. SFX frame conversions use the storyboard's 30 fps. Hashes are SHA-256 measured from the listed files; footage dimensions and `nb_read_frames` are from `ffprobe -count_frames`.

| Scene | Host | Start / duration (s) | Producer |
|---|---|---:|---|
| N1 | `n01-hook` | 0 / 16 | F2-NV-01 |
| N2 | `n02-work` | 16 / 16 | F2-NV-02 |
| N3 | `n03-watch` | 32 / 18 | F2-NV-03 |
| N4 | `n04-how` | 50 / 18 | F2-NV-04 |
| N5 | `n05-learn` | 68 / 28 | F2-NV-05 |
| N6 | `n06-run` | 96 / 48 | F2-NV-06 |
| N7 | `n07-check` | 144 / 18 | F2-NV-07 |
| N8 | `n08-guide` | 162 / 14 | F2-NV-08 |
| N9 | `n09-fix` | 176 / 22 | F2-NV-09 |
| N10 | `n10-bob` | 198 / 14 | F2-NV-10 |
| N11 | `n11-close` | 212 / 12 | F2-NV-11 |

## Cross-scene concerns

- A4 locks all product-screen camera movement at 1.00: replace storyboard frame, scale, push, pan and pull-back moves with highlights on the named sidecar anchors, over the same windows. A5 replaces the 120–121 s detail-to-wall scale with `kitFilm2DetailToWallFade`, holding detail f719 while wall f0 starts; preserve tile 1's ink cursor. CAP seam comparison was 2.435/255 mean absolute difference; NV-06 must inspect the real join (`F2-CAP-deviations.md`, `F2-KIT-04-notes.md`).
- N1 flashes use detail f450–479, wall f360–389, verify f150–179; fade the real extracted verify f179 still at 8.5–9.0 s. Source captures and still are present (`storyboard.md` S-102; `F2-CAP-deviations.md`).
- N10: adapt `kitBobFrameBuild` additively for the three Film 2 excerpts; do not weaken its original five-clip truth guards. Preserve tracked redactions, fixed review crop and exterior labels; delivery-resolution privacy and legibility review remains owed (`ROADMAP.md` §0.9; `F2-FTG-01-deviations.md`).
- Caption host is viewport-fixed outside the world, with one cue per voiced entry and none during silence. The project switches between human and AI caption/audio lanes; use only the selected lane, never both. AI scratch narration requires owner listening before use beyond timing. Phone-size visual review remains owed (`F2-KIT-01-notes.md`; `ROADMAP.md` §0.9).
- Closest AI voice fits: S-204 3.904/4.000 s (0.096 s spare), S-402 3.947/4.000 s (0.053 s), S-705 3.947/4.000 s (0.053 s). Preserve windows; do not add padding that spills (`F2-VO-01-timing-report.md`).
- No on-screen or spoken “prototype”, “mock” or “fixture”; no duplicated product cursor; cyan only during execution. Keep essential UI above authored y600 (`ROADMAP.md` §0.9; `storyboard.md` header).

## Shared copied kit and prerequisites

Kit paths below are relative to `demo/video/film2/assets/kit/snippets/`; line ranges are inclusive in those files. Copy only needed blocks, replace `SCENE-`, and add helpers to the scene's single paused timeline (`demo/video/stage-kit/README.md`). Shared stage: `fonts.css` 1–15; `stage.html` `style` 39–127 and `script` 165–199. Rail: `stage.html` `film2-rail-style` 201–220, `film2-rail` 222–225, `film2-rail-script` 227–293. Caption lane: `type.html` `film2-style` 490–505, `film2-subtitle` 507–512, `film2-script` 531–585. These copied snippets are present (F2-KIT-01–05, synced by F2-NV-00).

Shared prerequisite: `assets/voice-ai/manifest.json` and all 52 referenced `assets/voice-ai/S-ID.wav` files are present (F2-VO-01); the three silent entries have no voice cue. `index.html` is present (F2-NV-00); F2-NV-00 completion and owner listening remain gates, not implied by file existence. Each scene table below lists additional inputs; presence is not approval or finished scene integration.

Clip paths in the tables are relative to `demo/video/clips/film2/`. `frames` comes from each `.json` sidecar's `frameCount`; both files in each pair are present. The hash columns identify the exact delivered files, not decoded frame hashes.

## N1 · `n01-hook` · 0 / 16 s

| Entry | Absolute / local start (s) | Content, motion and highlight |
|---|---:|---|
| S-101 | 0 / 0 | Ink dot-grid stage; problem line types, 420 heaviest, settled at 0.7; open on forming text, no fade. |
| S-102 | 4.5 / 4.5 | Question above three genuine flashes: detail f450–479 at 5.5, wall f360–389 at 6.5, verify f150–179 at 7.5; still fades 8.5–9. No sidecar anchor specified for these wide flashes; A4 removes flash scale. |
| S-103 | 9 / 9 | Open neutral Oryn mark draws from 9.5; definition settles 10.2 and holds to cut. |

Rail hidden. SFX (storyboard film seconds): impact-bass-1 0; whoosh-short 5.5, 6.5, 7.5; riser 8; sparkle 9.5. N1's remount offsets are detail 15 s, wall 12 s, verify 5 s (`F2-KIT-05-notes.md`).

| Pair | Frames | MP4 SHA-256 | JSON SHA-256 |
|---|---:|---|---|
| `f2-n6-agent-detail` | 720 | `f42b7b8b7315b4feda2ea3bfdeb78cc8977ebb610490b89fd881f189c86dec53` | `a43221a0012a540a54aab55f59a1b18efc0562d0cb7b144021abcdc553d7e32b` |
| `f2-n6-agent-wall` | 720 | `91678a5fe809ea3347400bb9060b2f7a6dc42a608c9b54936c0221dddaaad4e4` | `c0b2f55fbb9abdd83d572f3a7c34c1215cc1a47ac648cb7a094027c129a93505` |
| `f2-n7-verify` | 540 | `1a06207950f35d3e3c8e9904abdd9615141f4ef0319a0b9954fcea57c1e7fb51` | `4fa303b35a115fee538b7e15241c22c0019263dba00fab5213e76892f358d4b2` |

Still: `demo/video/film2/assets/clips/f2-n7-verify-f179.png` present, 221572 bytes, 2560×1440 per `F2-CAP-deviations.md`, SHA-256 `416d2934b34be6fa97e7f6271f6ca063deadb34da2e5d09165878109fa138df8`.

Kit: `type.html` `film2-style` 490–505, `film2-kinetic` 514–521, `film2-script` 531–585; `montage.html` `film2-style` 230–236, `film2-flash` 238–247, `film2-script` 249–267; `identity.html` `style` 100–250, `wordmark` 265–271, `script` 370–883. Use the open mark; retain ≥0.3 s per settled word. Team, not Priya alone, matches 420 weekly; no fabricated status or second cursor (`ROADMAP.md` F2-NV-01).

| Prerequisite | Status / producer |
|---|---|
| Detail, wall, verify pairs | PRESENT / F2-CAP-04, 05, 06 |
| Verify f179 still | PRESENT / F2-CAP-06 |
| Hook/flash/identity kit | PRESENT / F2-KIT-05 and stage kit |

## N2 · `n02-work` · 16 / 16 s

| Entry | Absolute / local start | Content and highlight |
|---|---:|---|
| S-201 | 16 / 0 | Priya opens Brightwater INV-48210, $6,240, PO-1031; highlight `work-email` from f15. |
| S-202 | 20 / 4 | PO comparison, both totals $6,240; highlight `work-email` → `work-po`, then `work-invoice` f210. |
| S-203 | 24 / 8 | Posts bill and updates AP Exceptions Tracker; highlight `work-po` → `work-tracker` from f255; typing target `work-tracker-status`. |
| S-204 | 28 / 12 | Dim product to 35%; build 9 min × 420/week = 63 hours; locked. |

Rail hidden. PRT-07 SFX: whoosh f0 (16); clicks f30/150/210/270/330 (17/21/23/25/27); pops f360/375/390 (28/28.5/29); impact-bass-2 f390 (29). Conditional clicks match visible presses. No invented line items: captured invoice/PO use skeleton bars (`F2-PRT-07-deviations.md`).

| Pair | Frames | MP4 SHA-256 | JSON SHA-256 |
|---|---:|---|---|
| `f2-n2-work` | 480 | `6e161258ac892a88132d456129cac808a9d0a080cb18e29db6dd0267e01fabc3` | `f158c3e195d444ad905fb521208f1c228c1595a435b2f63671b965cf30b84b01` |

Kit: `type.html` `film2-style` 490–505, `film2-chip` 523–525, `film2-equation` 527–529, `film2-script` 531–585. No duplicate cursor.

| Prerequisite | Status / producer |
|---|---|
| Work pair | PRESENT / F2-CAP-01 |
| Chip and equation kit | PRESENT / F2-KIT-05 |

## N3 · `n03-watch` · 32 / 18 s
| Entry | Absolute / local start | Content and highlight |
|---|---:|---|
| S-301 | 32 / 0 | Priya opts in; active and pause controls visible; highlight `observation-toggle` from f15; rail enters. |
| S-302 | 36 / 4 | Personal apps excluded before capture; highlight `observation-toggle` → `excluded-apps`. |
| S-303 | 40 / 8 | Bank account is irrecoverably masked on device from first entry frame; highlight `masked-bank-account`. |
| S-304 | 44 / 12 | Five observed steps appear in order; highlight `observed-steps`; rail exits 49.5–50. |

Rail: Watch active, none done, Learn through Fix future. PRT-07 SFX: whoosh f0 (32), click f30 (33), click-soft f270 (41), pops f375/405/435/465/495 (44.5/45.5/46.5/47.5/48.5). No recoverable sensitive value or implied cloud capture (`ROADMAP.md` F2-NV-03).

| Pair | Frames | MP4 SHA-256 | JSON SHA-256 |
|---|---:|---|---|
| `f2-n3-observe` | 540 | `31435a6b7f045d1f2c708550a171eeeebdb08d938757351c5cdf6b33762d2931` | `aa4de0a13e2ca61500754c193d209b171935cf1a9a854784a443aba94478b95b` |

Kit: shared rail blocks.

| Prerequisite | Status / producer |
|---|---|
| Observe pair | PRESENT / F2-CAP-02 |
| Rail kit | PRESENT / F2-KIT-02 |

## N4 · `n04-how` · 50 / 18 s

| Entry | Absolute / local start | Content and motion |
|---|---:|---|
| S-401 | 50 / 0 | Laptop card enters; local capture, exclusions and opaque masking. |
| S-402 | 54 / 4 | Laptop→Oryn connector; cloud AI through Oryn's gateway drafts playbooks and agents. |
| S-403 | 58 / 8 | Oryn→People connector; visible human approval gate. |
| S-404 | 62 / 12 | People→Your apps connector; agent works, results checked against system of record; full diagram holds. |

No product clip or anchor; rail hidden. Storyboard SFX: whoosh 50, pop 54, click-soft 58, ping 62. Diagram card growth is stage motion, not a screen zoom. Kit: `diagrams.html` `style` 198–457, `film2-how-it-works` 773–800, `script` 802–1511; shared stage. Model suggestions have no authority or check; do not imply cloud inference is local or deployed (`F2-KIT-03-notes.md`).

| Prerequisite | Status / producer |
|---|---|
| Diagram kit | PRESENT / F2-KIT-03 |
| Product clip | NOT APPLICABLE / stage-only storyboard |
| Architecture source `docs/architecture/cloud-inference.md` | PRESENT / architecture documentation |

## N5 · `n05-learn` · 68 / 28 s

| Entry | Absolute / local start | Content and highlight |
|---|---:|---|
| S-501 | 68 / 0 | Three Priya/Jamal demonstration cards enter; `demonstration-cards` from f30. |
| S-502 | 73 / 5 | Cards merge into workflow candidate; `workflow-candidate` f150–239. |
| S-503 | 76 / 8 | Marcus approves guidance playbook; `playbook-approval` from f255. |
| S-504 | 80 / 12 | Draft agent, Gmail/NetSuite/Google Sheets and never-guess rule; `agent-scope` f360–479. |
| S-505 | 84 / 16 | 28-case simulator: 22 passed, 6 expected safe escalations, 0 failed; `simulation-results` f480–659. |
| S-506 | 90 / 22 | Marcus approves v1.0 Supervised Assist; `agent-approval` from f675; separate posting authorization still needed. |

Rail: Learn active, Watch done. PRT-07 SFX: whoosh f0/f150 (68/73), pop f30/60/90 (69/70/71), click f300 (78), pop f390/420/450 (81/82/83), typing f480 (84), ping f570 (87), click f720 (92), riser f780 (94). Simulator cyan only while running; approval is not verification.

| Pair | Frames | MP4 SHA-256 | JSON SHA-256 |
|---|---:|---|---|
| `f2-n5-learn` | 840 | `ad911727d8b8cef578acaa9fa1802edcc6704a19102e38031d294f4209c8d61b` | `dce8f278bc72a9fe2e40a57d0600edd970dc3d7638e1f30f17ad2ff123f0a2c3` |

| Prerequisite | Status / producer |
|---|---|
| Learn pair | PRESENT / F2-CAP-03 |
| Shared rail kit | PRESENT / F2-KIT-02 |

## N6 · `n06-run` · 96 / 48 s

| Entry | Absolute / local start | Content and highlight |
|---|---:|---|
| S-601 | 96 / 0 | Detail invoice and log; `detail-window`, then `invoice-email`. |
| S-602 | 99 / 3 | Open PO-1031; `invoice-email` → `po-number`. |
| S-603 | 102 / 6 | Match $6,240 totals; `po-total`. |
| S-604 | 105 / 9 | Recorded posting authorization; `authorization-line`. |
| S-605 | 108 / 12 | Type INV-48210; `bill-reference`. |
| S-606 | 111 / 15 | Type amount; `bill-reference` → `bill-amount`. |
| S-607 | 114 / 18 | Submit after authorization; `submit-bill`. |
| S-608 | 117 / 21 | Completed log and held detail f719; locked. |
| S-609 | 120 / 24 | Cross-fade held detail to complete wall, 120–121; no scale. |
| S-610 | 123 / 27 | Twelve windows work; highlight `agent-wall`. |
| S-611 | 127 / 31 | Counters climb; highlight `job-header` → `agent-wall`. |
| S-612 | 131 / 35 | INV-48219 mismatch held; `wall-tile-10-held`, then `agent-wall`. |
| S-613 | 136 / 40 | Wall settles 214/196/15/2; `job-header`, stage 38 min badge. |
| S-614 | 141 / 45 | Compare 38 min to ~32 hours by hand; dim wall to 60%. |

Rail: Run active, Watch/Learn done. Storyboard SFX with local clip frame: impact-bass-1 detail f0 (96), ping f210 (103), click-soft f300 (106), typing f360/f450 (108/111), click f540 (114); wall whoosh-cinematic f0 (120), ping f360 (132), pop f480 (136), impact-bass-2 f540 (138). `F2-PRT-02/03-deviations.md`: authorization completes f303 before submit; tile 10 holds f345; eleven cyan cursors plus tile 1's neutral cursor; never overlay stand-in counters. Badge slot x372–512, y72–104; running dot cyan detail f0–569 (`F2-CAP-deviations.md`).

| Pair | Frames | MP4 SHA-256 | JSON SHA-256 |
|---|---:|---|---|
| `f2-n6-agent-detail` | 720 | `f42b7b8b7315b4feda2ea3bfdeb78cc8977ebb610490b89fd881f189c86dec53` | `a43221a0012a540a54aab55f59a1b18efc0562d0cb7b144021abcdc553d7e32b` |
| `f2-n6-agent-wall` | 720 | `91678a5fe809ea3347400bb9060b2f7a6dc42a608c9b54936c0221dddaaad4e4` | `c0b2f55fbb9abdd83d572f3a7c34c1215cc1a47ac648cb7a094027c129a93505` |

Kit: `film2-wall.html` `style` 10–20, `time-badge` 30–32, `comparison` 33–35; `transitions.js` 1–692, including fade 654–669, badge 682–686, comparison 687–692; shared rail. Do not use scale helper or `counters` block.

| Prerequisite | Status / producer |
|---|---|
| Detail and wall pairs | PRESENT / F2-CAP-04, F2-CAP-05 |
| Fade, badge, comparison kit | PRESENT / F2-KIT-04 |
| CAP seam gate | PRESENT / F2-CAP-05; NV-06 inspection still required |

## N7 · `n07-check` · 144 / 18 s

| Entry | Absolute / local start | Content and highlight |
|---|---:|---|
| S-701 | 144 / 0 | INV-48210 evidence rows empty during readback; `verification-case`. |
| S-702 | 148 / 4 | BILL-48210, PAY-1207, then verified; `bill-record-evidence` → `payment-schedule-evidence` → `outcome-verified`. |
| S-703 | 152 / 8 | INV-48213 has no bill record; `not-verified`. |
| S-704 | 156 / 12 | Held and Priya notified; `hold-action` → `priya-notification`. |
| S-705 | 158 / 14 | Four-bucket tally lands 158.5; `batch-tally`. |

Rail: Check active; Watch/Learn/Run done. PRT-04 SFX: chime f180 (150), ping f270 (153), click-soft f375 (156.5), notification f390 (157), pop f435 (158.5); storyboard also whoosh f0 (144). INV-48213 is operationally held but remains in the separate not-verified bucket, not the 15 held; no second tally or cursor. `outcome-verified` begins f180, not in N1's f179 still.

| Pair | Frames | MP4 SHA-256 | JSON SHA-256 |
|---|---:|---|---|
| `f2-n7-verify` | 540 | `1a06207950f35d3e3c8e9904abdd9615141f4ef0319a0b9954fcea57c1e7fb51` | `4fa303b35a115fee538b7e15241c22c0019263dba00fab5213e76892f358d4b2` |

| Prerequisite | Status / producer |
|---|---|
| Verify pair | PRESENT / F2-CAP-06 |
| Shared rail kit | PRESENT / F2-KIT-02 |

## N8 · `n08-guide` · 162 / 14 s

| Entry | Absolute / local start | Content and highlight |
|---|---:|---|
| S-801 | 162 / 0 | Sofia, INV-48231 and guidance; `sofia-identity` f0–30, `guided-invoice` f30–60. |
| S-802 | 166 / 4 | Covered $38.50 fee and AP-RULE-017; `handling-fee-warning` f150–180. |
| S-803 | 171 / 9 | Sofia adds fee separately; $4,213.50 total; `guided-total` → `handling-fee-line` f285–315. |

Rail: Guide active; Watch through Check done. PRT-05 SFX: whoosh f0 (162), click f60 (164), notification f150 (167), key-press f300 (172), click f360 (174). Warning is whole f150; total is faint on its first fade frame f360 (`F2-CAP-deviations.md`). Never use INC-0042 or AP-RULE-009 for this fee; no extra HUD or cursor.

| Pair | Frames | MP4 SHA-256 | JSON SHA-256 |
|---|---:|---|---|
| `f2-n8-guide` | 420 | `50fe715bc0aba1451c4095a3f0768bee8c901bdd71415a409c29248026f69e40` | `4be142ab57e17e01c5498ad9469745adc5b4d0f9d04fc53a445fe0f5ada2858c` |

| Prerequisite | Status / producer |
|---|---|
| Guide pair | PRESENT / F2-CAP-07 |
| Shared rail kit | PRESENT / F2-KIT-02 |

## N9 · `n09-fix` · 176 / 22 s

| Entry | Absolute / local start | Content and highlight |
|---|---:|---|
| S-901 | 176 / 0 | Reference No. moved to Primary Information; `reference-no-old` f0–45, `primary-information-tab` f45–75. |
| S-902 | 179 / 3 | Agent stops; nothing posted; `agent-stop-message` f150–180. |
| S-903 | 183 / 7 | INC-0051, three invoices held; `affected-invoices` f210–240. |
| S-904 | 186 / 10 | Priya corrects field mapping; `correction-field` f300–330. |
| S-905 | 189 / 13 | REP-0051-1 and 34-case regression; `repair-diff` f390–435, `regression-results` f435–540. |
| S-906 | 194 / 18 | Marcus approves v1.1; `marcus-approval` f540–570. |
| S-907 | 196 / 20 | Agent resumes on next-run INV-49301; `agent-resume` → `supplier-invoice-field` f600–630; rail exits. |

Rail: Fix active; all preceding stages done. PRT-06 SFX: whoosh f0 (176), glitch f30 (177), error f150 (181), click-soft f240 (184), click f330 (187), typing f435 (190.5), ping f525 (193.5), click f570 (195), typing f600 (196). Regression is 28 passed / 6 expected safe escalations / 0 failed; f525 result initially faint. Next-queue invoices are not JOB-0118; no posting during stop.

| Pair | Frames | MP4 SHA-256 | JSON SHA-256 |
|---|---:|---|---|
| `f2-n9-heal` | 660 | `5094670c9eb2a662647cc8e067f405f9c31cc549ca3a63fb08e223e619e00288` | `6359a26af309961a36326ae679fbecee8a0dbc6442e86403b308fe8e49c569d1` |

| Prerequisite | Status / producer |
|---|---|
| Heal pair | PRESENT / F2-CAP-08 |
| Shared rail kit | PRESENT / F2-KIT-02 |

## N10 · `n10-bob` · 198 / 14 s

| Entry | Absolute / local start | Content and motion |
|---|---:|---|
| S-1001 | 198 / 0 | Actual Bob code excerpt; prompt real-time local 0–3.5, then 16× to 5; label outside recording. A4: no camera zoom. |
| S-1002 | 203 / 5 | Actual build check, real-time ending and held frame; label outside recording; locked camera. |
| S-1003 | 208 / 10 | Actual PR 2 review, Summary and Done only; fixed crop throughout, no animated reveal. |

Rail hidden. Storyboard SFX: whoosh 198, ping 210. Clip source is footage, not product sidecars. `F2-FTG-01-deviations.md`: S-1002 holds last frame 0.1 s; S-1003 source 12–16 s, not uncropped 12–16.6; 16× only S-1001 local 3.5–5; persistent “Middle section sped up” outside recording. Owner says Bob helped build product; footage proves build check and review, not a code change, Film 2 contribution or correctness.

| `assets/footage/` file | Frames (`nb_read_frames`) | Dimensions | Bytes | SHA-256 |
|---|---:|---:|---:|---|
| `s-1001-bob-code.mp4` | 150 | 1784×1114 | 1917934 | `67d64cd9253a5bff8563ebdb28a6abc15ca456b84a787f0d8adaab3a8965eec8` |
| `s-1002-bob-code.mp4` | 150 | 1784×1114 | 1128378 | `4ca95d2d7940d66b4fe9a62694d9b5f9e1c4b4090942d84d65a5d8e6be945c24` |
| `s-1003-bob-review.mp4` | 120 | 1480×120 | 88797 | `e2fb6161b129223c6cda64c930cc10589ae5602a3879f4083dd3a2310526cf9b` |

Kit: `evidence.html` `style` 175–316, `bob-frame` 328–344, `script` 492–1138, `film2-style` 1140–1145, `film2-bob-caption` 1147–1156, `film2-script` 1158–1169; shared stage and `identity.html` wordmark/style/script as N1. Adapt existing guards additively; approved black-box redactions are the only recording overlays.

| Prerequisite | Status / producer |
|---|---|
| Three footage excerpts | PRESENT / F2-FTG-01 |
| Bob frame and caption kit | PRESENT / KIT-05c, F2-KIT-05 |
| Film 2 excerpt guard adaptation | MISSING / F2-NV-10 |
| Delivery privacy/legibility inspection | MISSING / F2-NV-10 |

## N11 · `n11-close` · 212 / 12 s

| Entry | Absolute / local start | Content and highlight |
|---|---:|---|
| S-1101 | 212 / 0 | Value clip f0–179: 63 hours matching → ~6 hours review; every posted bill checked at 216; highlight `value-view`. Sidecar also provides `manual-hours`, `review-hours`, `posted-bills-check`. |
| S-1102 | 218 / 6 | Bone end card: open Oryn mark, “Watch · Learn · Run · Check · Guide · Fix”, full `https://github.com/Harikeshav-R/Oryn`; card holds through final frame. |

Rail hidden. PRT-07 SFX: whoosh f0 (212), pop f60 (214), chime f120 (216); storyboard end card whoosh 218 and sparkle 219. Savings are illustrative, not measured; checked does not mean automatically proven. Do not add traction marks or disclosure tags.

| Pair | Frames | MP4 SHA-256 | JSON SHA-256 |
|---|---:|---|---|
| `f2-n11-value` | 180 | `b6806dc550488e6d8a65b622c4f4cb66ee3a814f83ec81ccd25f818d532d6df3` | `ff4fbfb52fcab711f1ed0102bb2368442d83492afca32df746923f71369dc227` |

Kit: `end-card.html` `film2-style` 1087–1097, `film2-value` 1099–1104, `film2-end` 1106–1112, `film2-script` 1114–1142; `identity.html` `style` 100–250, `wordmark` 265–271, `script` 370–883; shared stage.

| Prerequisite | Status / producer |
|---|---|
| Value pair | PRESENT / F2-CAP-09 |
| Value/end-card/identity kit | PRESENT / F2-KIT-05 and stage kit |
| Integrated end-card hold and final-frame inspection | MISSING / F2-NV-11 |
