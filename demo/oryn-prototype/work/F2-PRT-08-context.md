# F2-PRT-08 shared context (read first; all auditors)

Step: F2-PRT-08 numeric and continuity audit of the nine Film 2 product clips. Working directory: `/Users/hari/Developer/Oryn-demo/demo/oryn-prototype` (branch `demo/new-video`, never switch). Repo root: `/Users/hari/Developer/Oryn-demo`.

## Rules for every agent
- Subagents never run git (no add, commit, stash, checkout, reset). The integrator commits.
- Run only scoped checks (`bun test <your files>` in seconds). Never run the whole `bun test`, `bun run typecheck` or `bun run lint`; the integrator does.
- Never run the capture (`scripts/capture.ts`, F2-CAP-*). Never edit a fixture in `src/data/*` to force agreement; fix the producing surface, model or spec. Never edit old hackathon/launch/sample specs, timelines or fixtures (they stay byte-identical). Never edit another auditor's files.
- Read-only by default. You may edit a file ONLY if the integrator assigned a defect to you in a follow-up. Otherwise report defects (file, line, frames, evidence, proposed fix) and stop.
- Write your section to the file named in your task. Use scratch files only under `/tmp/f2prt08-<your-group>/`. No scratch files in the repo other than your section file.
- The words `prototype`, `mock`, `fixture` (case-insensitive) must appear in no UI string, aria-label, title or alt on any frame of any clip. Code, comments, docs and file names may contain them. `src` attributes (file paths) are exempt; scan with them stripped.
- Reports are evidence-first: quote what you measured (file:line, frame numbers, strings, counts), never "looks fine".
- Result column vocabulary: `pass`, `fixed`, `defect` (needs fix, say owner file), `note` (accepted, explain). No `open`.

## Clips, files, clip starts (clip-local frame = (film seconds - clip start) * 30, 30 fps)
| clip id | frames | film start (s) | storyboard entries | surface | model / layout |
|---|---|---|---|---|---|
| f2-n2-work | 480 | 16.0 | S-201..S-204 | Film2Work.tsx | film2-work-model.ts / -layout.ts |
| f2-n3-observe | 540 | 32.0 | S-301..S-304 | Film2Observe.tsx | film2-observe-* |
| f2-n5-learn | 840 | 68.0 | S-501..S-506 | Film2Learn.tsx, Film2LearnCards.tsx, Film2LearnRun.tsx | film2-learn-* |
| f2-n6-agent-detail | 720 | 96.0 | S-601..S-608 | Film2AgentDetail.tsx | film2-detail-* |
| f2-n6-agent-wall | 720 | 120.0 | S-609..S-614 | Film2AgentWall.tsx | film2-wall-* |
| f2-n7-verify | 540 | 144.0 | S-701..S-705 | Film2Verify.tsx | film2-verify-* |
| f2-n8-guide | 420 | 162.0 | S-801..S-803 | Film2Guide.tsx | film2-guide-* |
| f2-n9-heal | 660 | 176.0 | S-901..S-907 | Film2Heal.tsx, Film2HealForm/Incident/Repair.tsx | film2-heal-* |
| f2-n11-value | 180 | 212.0 | S-1101 | Film2Value.tsx | film2-value-* |

Total 5,100 frames (480+540+840+720+720+540+420+660+180). All under `src/product/`. Specs `src/product/clip-specs-film2.ts`; registrations `src/app/film-surfaces.ts`; timelines `film/film2/<clip>.timeline.json`; regenerate with `bun scripts/author-product-clips.ts` (writes all cuts; check `git status` afterwards, never leave old-cut diffs).
Data: `src/data/film2.ts`, `job-0118.ts`, `work-records.ts`, `tracker-rows.ts`, `simulation.ts`, `agent-draft.ts`, `playbook.ts`, `demonstrations.ts`, `consent.ts`, `invoices.ts`, `incident.ts`, `status.ts`.
Sources: `docs/video/film2/script/storyboard.md` (LOCKED v1.0 + A1-A5), `docs/video/film2/script/amendments.md`, `docs/video/film2/facts/claims.md`, `docs/video/film2/mock-build-inventory-delta.md` (items F2-RT-01, F2-DAT-01..06, F2-CMP-01/02, F2-SC-01..07 with Done when lines), `docs/video/film2/ROADMAP.md` section 0.9, `docs/video/film2/work/F2-SB-01-deviations.md`, `demo/oryn-prototype/work/F2-PRT-01..07-deviations.md`.

## Invariants (the audit table rows; the same numbering is used everywhere)
1. Frame-by-frame event boundaries of each clip against its storyboard entries and SFX frames (clip-local = (film s - clip start) * 30). The PRT deviation files list the SFX frames and highlight windows per clip; verify them against the storyboard times and the model/DOM.
2. Source fixtures versus drawn strings: no retyped figure (a number drawn on screen comes from the fixture/model, not a retyped literal); exact status labels `Outcome Verified`, `Observed Complete — Not Verified` (em dash U+2014), `Approved for Guidance`, `Held`.
3. INV-48210 $6,240.00 (PO-1031, Brightwater Industrial) on N2, N3, N6 detail and N7.
4. Allowed apps: exactly three (Gmail, NetSuite, Google Sheets) everywhere an agent scope appears.
5. 214 = 196 + 15 + 2 + 1 across the wall header, N7 tally and `FILM2_VALUE`; INV-48213's operational hold is not double counted (Held bucket 15; 16 operational holds including the not-verified one).
6. 203 generated = 189 verified + 14 held (claims ledger; 11 existing INV-48210..48220 + 203 = 214).
7. AP-RULE-017 fee arithmetic `$4,175.00 + $38.50 = $4,213.50` on N8 (never $4,175.00 as the bill total).
8. Learn 22/6/0 of 28 (`SIM-AP-RECON`) versus repair 28/6/0 of 34 (`SIM-AP-RECON-34`): neither mixed into the other clip.
9. JOB-0118 (INV-48210...) versus the next run (INV-49301-49303, `FILM2_NEXT_RUN`) and INC-0051; next-run invoices never counted in 214/196/15/2/1.
10. Agent authorization: the recorded posting authorization line (Marcus Webb, Tier 3) in N6, plus the separate Tier 3 line on the N5 release card; posting authority is a person's recorded approval, never implied by AI output.
11. Privacy: N3 mask has no characters, excluded classes only, no value behind a mask; banned words (`prototype`, `mock`, `fixture`) on no frame of any clip.
12. Detail-to-wall seam: detail f719 versus wall f0 tile 1; cross-fade only, no scale.
13. Cyan (`#2FD8FF`) only on executing agent cursors, the N7 ring f0-179, the N9 ring f435-524 and the N5 ring f480-569. Wall tile 1 is the only non-cyan cursor; sidecar pointer hidden on every wall frame.
14. No zoom/scale/transform anywhere (A4/A5): product layer camera locked at 1.00; no CSS transform/scale on the product surface or GSAP target. (Documented exceptions must be justified: wall tile 1 is scaled 284/1280 inside the tile by the surface, which is a drawn miniature not a camera move.)
15. Timeline contract: `validateTimeline` clean, click landings inside named rects, pointer windows, anchors hidden exactly when off screen, reverse and shuffled seeks identical on all 5,100 frames, regenerated JSON byte-identical to committed files, overlay counts at most 10 per spec.
16. Required camera/highlight anchors named in every storyboard `- motion:` field exist and are valid on the stated windows (read `frame <anchor>` as "highlight this anchor", camera 1.00).

## Decided (do not reopen)
N2 invoice and PO cards use skeleton line bars (no fixture states INV-48210 line items); `Workflow Candidate` text first appears at f180 though its anchor is valid from f150; the pointer is alpha 0 on the first frame of each visible window (sidecar reports visible); dark theme is verified by a wrapper `data-theme="dark"` override because Film 2 timelines resolve to light; `SCN-022` is an ordinary tile in the approved v0.2 run; INV-48213's wall tile must never show `Observed Complete — Not Verified` (ends on "Submitted bill"); the N11 `~6` carries the tilde as the estimate marker, no on-screen disclosure tag.

## Output format for your section file
```
# <group> audit
## Table rows (one per invariant you cover)
| # | invariant | source | clip and frames | evidence | result | fix or owner step |
## Defects (file:line, frames, evidence, proposed fix; or "none")
## Commands run and results
```
Also return a short summary (defects first) as your final message.
