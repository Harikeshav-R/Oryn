# Oryn Film 2 production roadmap

## 0.1 How to use this roadmap

Work in `/Users/hari/Developer/Oryn-demo`, branch `demo/new-video`; never write to the main Oryn checkout. Claude/omp agents execute every production step; the owner performs the named human gates. Preserve the first film, its captures and its documentation.

- [ ] Treat every unchecked box as an unmet gate. Tick only after inspecting the named output, evidence and applicable human approval; a completed prompt is not acceptance.
- [ ] Finish the prerequisites in **Why / depends on**. If an input is missing, return to its producer; never invent or substitute a take.
- [ ] Paste each complete prompt, including its first standing-order line. Read its named storyboard entries and inventory items; retain the REPORT, checks and decisions. Record deviations in `demo/video/film2/work/<STEP-ID>-deviations.md`; kit-owned work may also retain its harness evidence under `demo/video/stage-kit/work/`.
- [ ] At the first step of each pipeline stage, read that stage's `## Stage grill` in `~/.agents/skills/demo-video-pipeline/references/stage-*.md`. Use the question tool with the recommended answer first for unanswered decisions; do not re-ask decisions already answered in `brief.md`. Append answers to the corresponding `### S0x` section of `docs/video/film2/brief.md`. Facts come from evidence, not owner guesses.
- [ ] At stage start run `node ~/.agents/skills/demo-video-pipeline/assets/scripts/pipeline-state.mjs set --root docs/video/film2 Sxx in-progress`; after all mapped steps and gates pass, run the same command with `done --outputs <comma-separated-paths>`. A repeated `done` marks completed downstream stages stale. Inspect `status` and resolve stale work. Parallel early drafts of S13 do not mark S13 done before S12 and all S13 gates.
- [ ] Review previews personally. Listen to audio; measurement is not listening. Keep originals, editable files, sidecars, receipts and signed-off outputs. Never publish private footage or unresolved placeholders.

The existing `oryn-hk-scene-step` and `oryn-stage-kit-step` skills hardcode first-film paths. **Paths in this prompt override the skill's.** Never modify those skills to use Film 2.

## 0.2 Decisions and environment

| Decision | Binding choice |
|---|---|
| Venue | IBM AI Builders Challenge, North America, AI for Business. Owner confirms the published entry's video link can be replaced. Deadline Thu 2026-12-10 17:00 ET; upload and link replacement by 12:00 ET. |
| Runtime and risk | One 16:9 main cut, 1920×1080, 30 fps, 232.0 s / 6,960 frames after A8 (the former hard cap was 225 s; the owner authorized the 7 s excess). Official Rules state a three-minute maximum; owner accepts the 3:52 risk. |
| Story | Calder & Vance Supply Co.; one AP workflow from supplier invoice in Gmail to PO and bill in NetSuite; one continuous story. |
| Presenter | None on camera; no shoot. |
| Voice | AI Kokoro first, same voice as `demo/video/hackathon-ai-voice` if identifiable, else `am_michael`; owner voice after picture lock; owner chooses version. |
| Music | Reuse `demo/video/audio/music/guitar-a-minor-120bpm.mp3` and old SFX library. |
| Reuse | Additively extend `demo/oryn-prototype`, fixtures, deterministic runtime and capture pipeline, and `demo/video/stage-kit`; old cuts keep working. |
| Cast | Priya Nair, Jamal Carter, Marcus Webb and existing fictional suppliers; add Sofia Marin, AP Associate, week 1. |
| Showcase | 48 s of agent action, labelled cursor, actual fixture values and Agent log; pull back to 12 agent windows with rising counters. |
| Verification | Read back NetSuite bill and payment schedule; one unverified outcome is held and Priya notified. |
| Guidance | Sofia receives step-by-step HUD guidance and a warning before a common mistake; use AP-RULE-017 and the approved fee treatment in deviation 1. |
| Repair | NetSuite field changes; agent stops safely, Priya corrects, Oryn proposes and tests repair, Marcus approves and agent resumes. |
| Claims | Business numbers are illustrative in the ledger only, with no on-screen disclosure tags. No production or traction claim. |
| Bob | 14 s of reused Bob footage; C-19 and deviation 6 govern wording and speed disclosure. Film 2 additions are never attributed to Bob. |
| Architecture and privacy | Separate 18 s architecture section; one explicit privacy beat in Watch. |
| Comprehension | Six-step rail Watch · Learn · Run · Check · Guide · Fix; plain-English narration; glossary terms only in UI. Hook: problem, question, definition by 16 s. No animatic gate. |
| Captions | Burned in, at least 40 px delivered, at most two lines, plus `.srt` per voice. |
| Other outputs | New thumbnail, updated slides and project-page copy. No launch cut. |
| Human gates | Storyboard and picture approvals, voice recording, version choice, upload and link replacement. |
| State | Roadmap plus `brief.md`, claims, tokens and `pipeline.json`; S04 is Bob-footage ingest, not skipped. |

Editorial order: picture timed to storyboard and AI scratch voice → owner picture lock → score and recording guide → owner recording → transcripts and captions → conform using holds only, never time-stretch speech → two mixes → QA and delivery. Owner-approved changes to the locked storyboard require an amendment and downstream invalidation.

## 0.3 Paths, naming, captures and clock

```text
docs/video/film2/                        brief.md, pipeline.json, facts/, tokens/, script/, work/
demo/oryn-prototype/                     deterministic product, timelines and capture scripts
demo/video/clips/film2/<id>.mp4|json     silent product capture and matching sidecar
demo/video/stage-kit/                    reusable canonical kit and sync.mjs
demo/video/film2/                        HyperFrames project
  index.html                             data-duration="232"; absolute section hosts
  compositions/n01-hook.html … n11-close.html
  compositions/n-captions-ai.html       AI captions
  compositions/n-captions-owner.html    owner captions
  assets/  work/  audio/  submission/
  script -> ../../../docs/video/film2/script
demo/video/renders/film2-draft-*.mp4     review drafts
demo/video/renders/film2-ai-voice.mp4    AI delivery
demo/video/renders/film2-owner-voice.mp4 owner delivery
```

Author at 1280×720 CSS px, capture DPR 2 at 2560×1440, deliver 1920×1080 at 30 fps. Scene-local time is film time minus host start. Use project-relative media paths. Run the existing kit sync with `node demo/video/stage-kit/sync.mjs --target demo/video/film2 --dry-run`, inspect collisions, then repeat without `--dry-run`.

| Clip ID | Section | Film interval seconds | Frames |
|---|---|---:|---:|
| f2-n2-work | N2 | 16–32 | 480 |
| f2-n3-observe | N3 | 32–50 | 540 |
| f2-n5-learn | N5 | 68–96 | 840 |
| f2-n6-agent-detail | N6 | 96–120 | 720 |
| f2-n6-agent-wall | N6 | 120–144 | 720 |
| f2-n7-verify | N7 | 144–162 | 540 |
| f2-n8-guide | N8 | 162–176 | 420 |
| f2-n9-heal | N9 | 176–198 | 660 |
| f2-n11-value | N11 | 212–218 | 180 |

N1 reuses offsets from the detail, wall and verification clips. N4 is a stage diagram, N10 is Bob footage, and N11 ends with a six-second stage generality screen 218–226 (A8) and end card 226–232. At 120 s the detail clip's last frame and tile 1 of wall frame 0 must show the same INV-48210 state.

**Implemented contract.** `demo/oryn-prototype/scripts/contract.ts` checks timeline `cut`, `clipId`, `durationFrames`, `scene`, `filmStartFrame`, every event's `entry`, and safe relative `assets`. `scripts/capture-core.ts` implements sidecar keys `cut`, `clipId`, `fps`, `width`, `height`, `coordinateSpace`, `frameCount`, `durationSeconds`, `cursor` and `anchors`; cursor and each named anchor have one frame-indexed sample per frame, including visibility and nullable geometry when absent. Coordinates use authored CSS space. Read the implementation, not an illustrative schema, for exact nested types; never fabricate an anchor or cursor. Last index is `frameCount - 1`.

| Grid | Time | Frame |
|---|---:|---:|
| Bar 1 beats 1, 2, 3, 4 | 0, 0.5, 1, 1.5 | 0, 15, 30, 45 |
| Bar 2 beat 1 | 2 | 60 |
| Showcase lift | 96 | 2880 |
| Last half-second / exclusive end | 231.5 / 232.0 | 6945 / 6960 |

120 BPM, 4/4, A minor from frame 0: one beat is 0.5 s / 15 frames, one bar 2 s / 60 frames. Compute from beat index, not accumulated rounding. Every start and duration is on a 30 fps frame; hard cuts and SFX land on the 0.5 s grid.

## 0.4 Standing orders for every stage and scene prompt (SO-O)

Each such prompt begins exactly: `Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.`

- **SO-O1 Skills.** Invoke `hyperframes`, `hyperframes-cli`, `brag-slim`, `media-use`, `hyperframes-registry`, `better-typography`; read HyperFrames launch, format, motion and runtimes references, plus captions and sound when relevant. Run `npx hyperframes events --skill=hyperframes` once as instructed. Also use the stage-specific skills named in the prompt.
- **SO-O2 Scope of brag-slim.** Storyboard is the plan. Skip ideation, 15–25 s limit, poster and share copy; keep `work/<STEP-ID>-notes.md` at most 40 lines. Apply readable holds of at least 0.3 s per word after settling, specific truthful visuals, beat-grid sound, pre-render stills including overlap midpoints, and frame-count checks.
- **SO-O3 Truth.** Use names, numbers and labels only from `facts/claims.md` and Film 2 inventory Part B. Fictional Priya, Jamal, Marcus, Sofia, suppliers and company only. Never say “live”, “in production” or “real data”; invent no customers, traction, secrets or Bob findings. No disclosure tags on screen. Owner rule (F2-SB-02): the words “prototype”, “mock” and “fixture” never appear in the video, spoken or on screen; Oryn is “the product” and everything looks real and functional. Film 2 additions are not IBM Bob work. Glossary terms appear only in UI, never narration. Honor deviation 6 and C-19.
- **SO-O4 Design.** Product: bone `#F6F6F3`, white, ink `#0A0A0A`, hairline `#DFDFD8`, radii 8/6/4; IBM Plex Mono, Space Grotesk, Crimson Text. Stage: 24 px dot grid at .12, 2 px outlines, 6 px hard shadows on stage cards only, crop marks. Cyan `#2FD8FF` only during execution; status uses text plus distinct glyph. Captions: IBM Plex Mono 600, 27 px authored / 40.5 px delivered, 1.25 line height, white on ink, maximum two lines, x128–1152, bottom y688; essential UI above y600. Rail y16–44: six 13 px mono pills, active ink/white, done check glyph, future hairline; visible only N3 and N5–N9. Executing agent cursor is cyan arrow, bot glyph and `Agent · Supplier Invoice Reconciler v1.0` label; human cursors are ink and labelled by first name. Fonts are local; `tokens/tokens.json` and `design-and-build-delta.md` are authoritative.
- **SO-O5 HyperFrames.** Timed elements are `.clip` with seconds in `data-start` and `data-duration`. One paused GSAP timeline per composition, registered under its matching ID. No clock, network, timers, unseeded randomness or infinite repeats; no display/visibility/autoAlpha tween on clips, no CSS transform on a GSAP target, no video seek/play/pause, no filters on footage. Audio has IDs; video is muted unless explicitly carrying authorized audio. Scene markup, style and script live in its template; assets use project-relative paths.
- **SO-O6 Timing.** Absolute storyboard times become local by subtracting host start; 232 s / 6,960 frames (A8), 30 fps, 120 BPM, 4/4, A minor. Align hard cuts and SFX to half seconds. Product clips are silent 2560×1440; use real sidecar anchors to place highlights and preserve the captured cursor. **No screen zooms (owner rule, amendment A4):** the product layer is never scaled, pushed, panned or pulled back; its camera stays at 1.00. Direct attention with a highlight on the sidecar anchor instead (see `design-and-build-delta.md`, "Highlights, not zooms").
- **SO-O7 History.** For HyperFrames project edits, run `npx hyperframes history begin --who opus --label "<STEP-ID>"`, then `history --since mine --who opus`; inspect user work, and end history. Undo failed or worse changes through history, never blindly hand-revert.
- **SO-O8 Quality.** For applicable HyperFrames projects run lint and `check --json`, fix errors, evaluate warnings, and inspect first/last frames, scene midpoints, frames before/after transition boundaries, and timeline-derived overlap midpoints. Fix collisions, unreadable holds, contrast, overflow and idle cyan; avoid muddy busy-layout crossfades.
- **SO-O9 Report.** Save only named outputs. Do not commit stage/scene work unless the relevant owner-approved step explicitly requires it. Do not render a final delivery unless requested. Report paths, IDs and timing, checks, snapshot verdicts, deviations and open questions; for renders probe duration and frame count and decode a known frame. Preview must answer HTTP 200.
- **SO-O10 Scope.** Touch only named compositions and assets. Source of truth is `docs/video/film2/script/storyboard.md` and approved amendments; report conflicts. Stop on missing inputs and identify their producing step.

## 0.5 Standing orders for prototype prompts (SO-P)

Every prototype prompt begins exactly: `Obey docs/video/film2/ROADMAP.md section 0.5 (SO-P1 to SO-P7) before anything else.`

- **SO-P1 Source.** Read every assigned item in `docs/video/film2/mock-build-inventory-delta.md`, its Done when and Build notes, base `docs/video/mock-build-inventory.md`, claims, deviations and design delta. Apply relevant Part D coverage gaps.
- **SO-P2 Stack and constraints.** `demo/oryn-prototype/`: Vite + React 18 + TypeScript + Tailwind 3.4 + upstream shadcn/ui (Radix) + Lucide + class-variance-authority + `@xyflow/react`. Use `bun`, never npm or pnpm. No backend, no network calls, no timers or randomness in anything the film captures; everything is a pure function of the fixtures and the film time. The prototype is also a clickable static build.
- **SO-P3 Additive.** Preserve old hackathon and launch clip specs, fixtures and timelines. `bun test` and `bun run typecheck` stay green. Never copy Oryn code or private data.
- **SO-P4 Determinism.** Each captured state is a pure function of fixture and film frame; reverse and random-order seeks reproduce it.
- **SO-P5 Review.** Self-review each diff against every named Done when; correct root causes and report conflicts.
- **SO-P6 Verify.** Inspect at 1280×720 and DPR 2 through `/?view=film-runtime`; verify exact strings, anchors, privacy, numerical consistency and no idle cyan.
- **SO-P7 Report and commit.** Report item IDs, files, commands/results, deviations and questions. After acceptance use the eval `commit` namespace, one item group per commit; never stage unrelated changes.

## 0.6 Pipeline mapping

| Stage | Roadmap steps |
|---|---|
| S00 intake | brief |
| S01 foundations | claims and tokens |
| S02 storyboard | F2-SB-01, F2-SB-02 |
| S03 product surface | F2-PRT-01…08, F2-CAP-01…09 |
| S04 human footage | F2-FTG-01 (Bob ingest; no presenter shoot) |
| S05 scaffold | F2-KIT-01…05, F2-NV-00 |
| S06 scenes | F2-NV-01…11 |
| S07 assembly | F2-NV-assemble, F2-NV-polish |
| S08 score | F2-AUD-01 |
| S09 narration | F2-VO-01, F2-VO-02 |
| S10 captions and conform | F2-VO-03, F2-VO-04 |
| S11 mix | F2-AUD-02 |
| S12 QA and render | F2-QA-01…03 |
| S13 submission assets | F2-SUB-01…03 |
| S14 upload | F2-SUB-04 |

F2-VO-01 is produced early as scratch audio despite S09's later formal dependency; record its output without marking S09 done before S07/S08 and owner recording. Likewise early S13 drafts are not S13 completion.

## 0.7 Calendar and cut order (ET)

| Date | Work |
|---|---|
| Sun Dec 6 | Doc set; F2-SB-02 storyboard approval. |
| Mon Dec 7 | F2-PRT-01…08, F2-KIT-01…05, F2-FTG-01, F2-VO-01. |
| Tue Dec 8 | F2-CAP-01…09, F2-NV-00…11, F2-NV-assemble. |
| Wed Dec 9 | F2-NV-polish and owner picture approval by 12:00; F2-AUD-01; F2-VO-02 owner recording afternoon; F2-VO-03/04, F2-AUD-02, F2-QA-01, F2-SUB-01…03 drafts. |
| Thu Dec 10 | F2-QA-02 renders by 08:00; F2-QA-03 owner choice by 09:00; F2-SUB-04 upload and link replacement by 12:00; logged-out check. |

If behind, seek owner approval and amend in this order: (1) keep old slides/project page; (2) wall 12 → 6 tiles; (3) simplify stage decoration/transition variety; (4) drop owner-voice version and ship AI voice. Never extend the owner-authorized 232 s runtime without approval; never cut, caption legibility, truthful claims, 12:00 buffer or logged-out check.

## 0.8 Master step index

S-ID ranges mean all actual storyboard IDs in that section, not a claim that a particular final index exists. Read the locked storyboard for exact boundaries.

| Done | Step | Title (S-IDs, film time) | Why / depends on |
|---|---|---|---|
| [x] | F2-SB-01 | Draft storyboard (S-101…S-1101…, 0–224) | Draft v0.1 and amendments written; owner approval pending. |
| [x] | F2-SB-02 | Approve storyboard (all, 0–224) | SB-01; owner approved N1–N11 and locked v1.0 on 2026-12-06. |
| [x] | F2-PRT-01 | Cut plumbing and data (all product sections) | SB-02; F2-RT-01, F2-DAT-01…06. |
| [x] | F2-PRT-02 | Agent detail (N6 S-601…, 96–120) | PRT-01. |
| [x] | F2-PRT-03 | Agent wall (N6 S-601…, 120–144) | PRT-02. |
| [x] | F2-PRT-04 | Verification (N7 S-701…, 144–162) | PRT-01. |
| [x] | F2-PRT-05 | Guidance (N8 S-801…, 162–176) | PRT-01. |
| [x] | F2-PRT-06 | Repair (N9 S-901…, 176–198) | PRT-02. |
| [x] | F2-PRT-07 | Work, observe, learn and value (N2, N3, N5, N11) | PRT-01. |
| [x] | F2-PRT-08 | Numerical and continuity audit (all product sections) | PRT-02…07. |
| [x] | F2-CAP-01 | Work (N2 S-201…, 16–32) | PRT-08. |
| [x] | F2-CAP-02 | Observe (N3 S-301…, 32–50) | PRT-08. |
| [x] | F2-CAP-03 | Learn (N5 S-501…, 68–96) | PRT-08. |
| [x] | F2-CAP-04 | Agent detail (N6 S-601…, 96–120) | PRT-08. |
| [x] | F2-CAP-05 | Agent wall (N6 S-601…, 120–144) | PRT-08; compare CAP-04 seam. |
| [x] | F2-CAP-06 | Verify (N7 S-701…, 144–162) | PRT-08. |
| [x] | F2-CAP-07 | Guide (N8 S-801…, 162–176) | PRT-08. |
| [x] | F2-CAP-08 | Heal (N9 S-901…, 176–198) | PRT-08. |
| [x] | F2-CAP-09 | Value (N11 S-1101…, 212–218) | PRT-08. |
| [x] | F2-FTG-01 | Bob footage (N10 S-1001…, 198–212) | SB-02. |
| [x] | F2-KIT-01 | Large captions (all, 0–224) | SB-02; F2-STG-02. |
| [x] | F2-KIT-02 | Progress rail (N3, N5–N9) | SB-02; F2-STG-01. |
| [x] | F2-KIT-03 | Architecture diagram (N4 S-401…, 50–68) | SB-02; F2-STG-03. |
| [x] | F2-KIT-04 | Detail-to-wall transition (N6, 120) | SB-02; F2-STG-04. |
| [x] | F2-KIT-05 | Hook, value and close (N1, N11) | SB-02; F2-STG-05/06. |
| [x] | F2-VO-01 | AI scratch voice (all, 0–224) | SB-02. |
| [x] | F2-NV-00 | Film scaffold (all, 0–224) | KIT-01…05. |
| [x] | F2-NV-01 | Hook (S-101…, 0–16) | NV-00, CAP-04…06. |
| [x] | F2-NV-02 | Priya's work (S-201…, 16–32) | NV-00, CAP-01. |
| [x] | F2-NV-03 | Watch (S-301…, 32–50) | NV-00, CAP-02. |
| [x] | F2-NV-04 | How it works (S-401…, 50–68) | NV-00, KIT-03. |
| [x] | F2-NV-05 | Learn (S-501…, 68–96) | NV-00, CAP-03. |
| [x] | F2-NV-06 | Run (S-601…, 96–144) | NV-00, CAP-04/05, KIT-04. |
| [x] | F2-NV-07 | Check (S-701…, 144–162) | NV-00, CAP-06. |
| [x] | F2-NV-08 | Guide (S-801…, 162–176) | NV-00, CAP-07. |
| [x] | F2-NV-09 | Fix (S-901…, 176–198) | NV-00, CAP-08. |
| [x] | F2-NV-10 | Built with IBM Bob (S-1001…, 198–212) | NV-00, FTG-01, F2-STG-07. |
| [x] | F2-NV-11 | Value + close (S-1101…, 212–224) | NV-00, CAP-09, KIT-05. |
| [x] | F2-NV-assemble | Assemble all scenes (0–224) | NV-01…11. |
| [x] | F2-NV-polish | Polish and owner picture lock (0–224) | NV-assemble; owner approved the picture with exceptions 2026-12-07 (`demo/video/film2/work/F2-NV-polish-deviations.md`). |
| [x] | F2-AUD-01 | Score, cues and recording guide (0–232) | NV-polish; owner approved the score 2026-12-07 (music -3 dB applied after; `demo/video/film2/work/AUD-01-deviations.md`). The owner's "works for any workflow" request was applied as amendment A8 (film now 232 s; see `demo/video/film2/work/A8-notes.md`); the score was rebuilt for 232 s and still needs the owner's listening of the new section. |
| [ ] | F2-VO-02 | Owner records narration (0–232) | AUD-01; human gate. **Pending owner recording**: prep kit done 2026-12-07 (`demo/video/film2/work/VO-02-*`), owner deferred the recording; gate open. |
| [ ] | F2-VO-03 | Both transcripts, captions and SRT (0–232) | VO-01, VO-02. **AI version done 2026-12-07** (99 captions, SRT, word ledger; `work/AI-VERSION-notes.md`); owner version pending VO-02. |
| [ ] | F2-VO-04 | Conform both voices (0–232) | VO-03; holds only. **AI version done 2026-12-07** (no hold needed); owner version pending. |
| [ ] | F2-AUD-02 | Both final mixes (0–232) | VO-04, AUD-01. **AI mix done 2026-12-07** (premix, -16.0 LUFS / -1.6 dBTP on the draft render; owner listening open); owner mix pending. |
| [x] | F2-QA-01 | Review both versions (0–232) | AI version reviewed 2026-12-07 (`demo/video/film2/REVIEW.md`, no P0; owner answered the form: approve, keep, ship the AI version only). The owner version is not reviewed (VO-02 deferred). |
| [x] | F2-QA-02 | Render and inspect both (0–232) | QA-01; AI delivery only (owner decision 2026-12-07). Delivery `demo/video/renders/film2-ai-voice.mp4` rendered and inspected 2026-12-07 (`demo/video/film2/REVIEW.md` section 7, `work/QA-02-*.md`); owner answered the form: playback "Approve as is". The owner delivery is not rendered. |
| [x] | F2-QA-03 | Owner selects version (0–232) | QA-02; the owner chose the AI delivery as the exact upload file on the F2-QA-02 form, 2026-12-07 (`demo/video/film2/work/F2-QA-03-deviations.md`; the owner voice was never rendered). |
| [x] | F2-SUB-01 | Thumbnail | QA-02; version 2 (launch/landing-page style, delivery frame 4200) approved by the owner 2026-12-07 (`demo/video/film2/submission/thumbnail.png`, `thumbnail-review.md`). |
| [x] | F2-SUB-02 | Slide deck from Appendix A | SB-02; drafted 2026-12-07 (`demo/video/film2/submission/slides/`, PDF `submission/oryn-film2-slides.pdf`, 9 slides); final S13 gate follows QA-02. |
| [x] | F2-SUB-03 | Project page from Appendix B | SB-02; drafted 2026-12-07 (`demo/video/film2/submission/project-page.md`; video URL and slide path pending); final S13 gate follows QA-02. |
| [x] | F2-SUB-04 | Upload, replace link and logged-out check | QA-03, SUB-01…03; **done 2026-12-07** (owner-authorized relay upload `https://www.youtube.com/watch?v=R_G1uy-wW08`, unlisted; portal fields, slides and link saved; owner approved the uploaded URL's sound; evidence `demo/video/film2/submission/F2-SUB-04-evidence.md`; open: custom thumbnail, SRT track, final-receipt unconfirmed). |

## 0.9 Carry-forward decisions and deviations (read before any step)

Recorded 2026-12-06 after F2-SB-02 and the first parallel wave. Every agent reads this section, `script/amendments.md` and `work/F2-SB-01-deviations.md` before starting a step. Step-level deviation files: `demo/oryn-prototype/work/F2-PRT-01-deviations.md`, `demo/video/film2/work/F2-FTG-01-deviations.md`, `…/F2-VO-01-deviations.md`, `demo/video/stage-kit/work/F2-KIT-0x-notes.md`.

**Binding decisions**
- Storyboard `script/storyboard.md` is LOCKED v1.0 plus amendments A1–A5 (`script/amendments.md`): N1 retimed (S-101 0–4.5, S-102 4.5–9.0 with flashes cut 5.5/6.5/7.5, S-103 9.0–16.0, mark 9.5); S-704 156–158 "Held, and Priya is notified.", S-705 158–162 (tally lands 158.5); S-1003 uses a fixed crop; no screen zooms (A4); S-609 cross-fades into the wall (A5). The storyboard file already contains them; never work from an older copy. Any further change goes through `amendments.md` with owner approval.
- **No zooms (owner rule, 2026-12-06, amendments A4 and A5).** Product screens are never zoomed, pushed, panned or pulled back: they look clunky and unnatural. The camera stays at 1.00. To draw the eye to part of a screen use a highlight on the sidecar anchor (ink outline, dim of the rest, or a callout label), never cyan unless something is executing. Every storyboard `- motion:` field that reads `frame <anchor>`, `scale a→b`, `push`, `pan` or `pull back` means "highlight `<anchor>` over the same time window, camera locked at 1.00". The detail-to-wall handoff at 120.0–121.0 (S-609) is a cross-fade, not a scale-into-tile (A5, `kitFilm2DetailToWallFade`). The prototype never zooms; sidecar anchors are exactly what highlights need.
- Owner rule: the words "prototype", "mock" and "fixture" never appear in the video, spoken or on screen. Oryn is "the product". Code, docs and file names may use them.
- N10 narration is "IBM Bob helped build this product."; end-card tagline is "Watch · Learn · Run · Check · Guide · Fix".
- Parser contract: every storyboard entry ends with `- vo:` (an empty `vo` is only parseable as the last field).

**Product prototype (S03)**
- F2-PRT-01 registered the `film2` cut with nine clip specs and timelines. The surfaces are pending placeholders (`Film2PendingSurface.tsx`): no fabricated UI, cursor or anchors exist yet. Steps PRT-02…07 replace them; each owns the anchors named in its inventory item and must remove its placeholder.
- Sofia is deliberately absent from the role menu (keeps old-cut output unchanged); F2-PRT-05 owns her guidance presentation.
- INV-48213 is operationally held but stays in the separate not-verified tally (196/15/2/1). F2-PRT-03 must show its "Observed Complete — Not Verified" status only after the readback failure (never in the wall's Held count). INV-49301–49303 belong to the next run, not JOB-0118.
- The posting authorization in the detail run is a recorded approval line (Tier 3), never implied by AI output (deviation 7).
- `bun run typecheck` and `bun test` (1,341 tests at 2026-12-06) must stay green; old hackathon/launch specs and timelines stay byte-identical.
- F2-PRT-02 (accepted 2026-12-06, commit 8e2d9df + follow-up): `f2-n6-agent-detail` is built. Reuse, never rebuild: `AgentCursor` (`src/components/domain/agent-cursor.tsx`, geometry in `src/lib/agent-cursor-geometry.ts`), `AgentLogPanel` (`variant="compact"` is the three-line tile log; maths in `src/lib/agent-log-layout.ts`), `Film2AgentDetailWindow` + `FILM2_DETAIL_SEAM` + `FILM2_DETAIL_SEAM_CURSOR` (`src/product/Film2AgentDetail.tsx`, `film2-detail-model.ts`). Frame 719 = window + film overlay layer (neutral hover outline on `submit-bill`, idle ink cursor on Submit); tile 1 must reproduce all of it. Film 2 surfaces render through `FILM_SURFACES` (the authoring tool and the sidecar test already look the surface up there). Details: `demo/oryn-prototype/work/F2-PRT-02-deviations.md`.
- F2-PRT-03 (accepted 2026-12-06): `f2-n6-agent-wall` is built (`src/product/Film2AgentWall.tsx`, `film2-wall-layout.ts`, `film2-wall-model.ts`; all 19 F2-SC-02 anchors declared). Tile 1 is the `Film2AgentDetailWindow` of `FILM2_DETAIL_SEAM` plus the overlay outline and idle ink cursor, scaled by 284/1280 and clipped to 284×142, byte-identical until wall frame 60 (a `✓ Outcome Verified` chip appears then). Tiles 2–12 are surface-drawn windows; the sidecar pointer is hidden on every frame. Tile 10 (INV-48219) holds at frame 345; counters settle by frame 476 at 214 / 196 / 15 / 2 (not-verified 1 is not shown). INV-48213's wall tile never shows "Observed Complete — Not Verified" (it ends on "Submitted bill"; N7 reveals the failure). Tile 1 is the only non-cyan cursor, so S-609/S-610's "twelve cyan cursors" reads as eleven plus one neutral. Details: `demo/oryn-prototype/work/F2-PRT-03-deviations.md`.
- F2-PRT-03 follow-up (2026-12-06, A5): the wall header's counters are 168 px wide at x524/704/884/1064 (y60, h56), leaving a badge slot x372–512, y72–104 (`WALL_BADGE_SLOT`) for the stage's `38 min` badge. The wall clip draws its own header and counters (214 / 196 / 15 / 2): the scene must not mount the kit's `kitFilm2Counters` rows over it (they hold KIT-era stand-in numbers and would double the header). Tile 1 holds the idle ink cursor, so the wall shows eleven cyan cursors (tiles 2–12) plus one neutral. Only the cross-fade needs the tile-1 match now; the pixel check at CAP-05 stays, since the dissolve lands on the held window.
- F2-PRT-04 (accepted 2026-12-06): `f2-n7-verify` is built (`src/product/Film2Verify.tsx`, `film2-verify-layout.ts`, `film2-verify-model.ts`; all eight F2-SC-03 anchors declared; every frame a pure function of the clip-local frame and `JOB_0118_CASES`). Anchors report hidden when off screen: `outcome-verified` shows on frames 180–239, `not-verified` on 240–359, `hold-action` from 360, `priya-notification` from 390, `batch-tally` from 420 (panel open with em-dash counts; counts and `196 + 15 + 2 + 1 = 214 invoices` land at frame 435, the 158.5 s `pop`). Entries are S-704 f360 and S-705 f420 (the pre-A2 435 start is fixed). INV-48210: evidence rows empty until BILL-48210 (f122) and PAY-1207 (f152), stamp `✓ Outcome Verified` at f180 (chime 150.0 s), cyan ring only f0–179, dark with `Readback complete` after. INV-48213 appears at f240 with its readback already done (`No bill record found`, empty schedule, `○ Observed Complete — Not Verified`, no ring), moves to `‖ Held` at f360 with `Operational hold · Observed Complete — Not Verified`, and `Priya notified` at f390; it stays in the fourth tally bucket only (16 operational holds, Held bucket 15). No cursor, no zoom, no camera: stage highlights use the anchors (S-701 `verification-case`, S-702 the three evidence anchors in order, S-703 `not-verified`, S-704 `hold-action` then `priya-notification`, S-705 `batch-tally`). The scene must not draw its own counters over this screen. Details: `demo/oryn-prototype/work/F2-PRT-04-deviations.md`.
- F2-PRT-05 (accepted 2026-12-06): `f2-n8-guide` is built (`src/product/Film2Guide.tsx`, `film2-guide-layout.ts`, `film2-guide-model.ts`; all seven F2-SC-04 anchors declared; every frame a pure function of the clip-local frame and `KESTREL_DOCUMENT`). Sofia Marin (Employee viewpoint, `Week 1` from `FILM2_GUIDANCE`; still not in the role menu) keys INV-48231 against PO-1051 in a NetSuite Vendor bill beside the supplier invoice and the PO, with a Film 2 guidance HUD (the first film's `HudCard` says "confirm … in writing" and is not used). The HUD lists `Enter the handling fee on its own line` from f0; the warning card (`handling-fee-warning`) is hidden before f150 and drawn, with `AP-RULE-017 · Supplier handling fees` and `PO subtotal $4,175.00 + fee $38.50 = total $4,213.50`, from f150 to the end (whole on f150, the storyboard's settled 167.0 s). `handling-fee-line` is an empty dashed slot from f0; Sofia types `$38.50` f300–f324 and clicks `Add` at f360, when the bill total goes from `—` to `$4,213.50` (never $4,175.00) and the HUD step reads Done. Her pointer is the ink arrow with a `Sofia` pill: the additive film overlay `human:label:<Name>` in `src/film/overlays.tsx`; the moves carry no `target`, so the clip draws no hover outline and the stage's highlights (S-801 `sofia-identity` f0–30 then `guided-invoice` f30–60; S-802 `handling-fee-warning` f150–180; S-803 `guided-total` → `handling-fee-line` f285–315) are the only attention cues. SFX frames (clip-local): click f60, notification f150, key-press f300, click f360. No cyan, no zoom. Details: `demo/oryn-prototype/work/F2-PRT-05-deviations.md`.
- F2-PRT-06 (accepted 2026-12-06): `f2-n9-heal` is built (`src/product/Film2Heal.tsx` composing `Film2HealForm.tsx`, `Film2HealIncident.tsx`, `Film2HealRepair.tsx`; `film2-heal-model.ts`, `film2-heal-layout.ts`; all eleven F2-SC-05 anchors declared; every frame a pure function of the clip-local frame and `FILM2_INCIDENT` / `FILM2_REPAIR` / the new `FILM2_NEXT_RUN`). Five screens, one at a time: the v2 Vendor Bill with the Agent log (f0–209, `Reference No.` is a vacated dashed slot, `Supplier Invoice #` sits in the Primary Information tab panel, a rename callout), the incident (f210–299: INC-0051 Contained, INV-49301/2/3 Held, Postings 0), Priya's correction (f300–389, filled at the click f330), the repair (f390–599: REP-0051-1 diff, `Supplier Invoice Reconciler v1.0 → v1.1`, SIM-AP-RECON-34 run f435–f524 with a cyan ring, result line `28 passed · 6 expected safe escalations · 0 failed` only from f525, Marcus Webb's card from f540, `Approved` / `v1.1 released` / `Resume` from f570) and the same form with the v1.1 agent (f600–659, typing `INV-49301` into `Supplier Invoice #` f615–f628). The stop row is drawn whole at f150 (an alert, not typed); the stop message is on screen on every frame f150–f659. Anchor windows: `reference-no-old`, `primary-information-tab`, `supplier-invoice-field` f0–209 and f600–659; `agent-stop-message` f150–209 and f600–659; `incident-id`, `affected-invoices` f210–299; `correction-field` f300–389; `repair-diff`, `regression-results` f390–599; `marcus-approval` f540–599; `agent-resume` f600–659. One timeline pointer carries four identities (v1.0 agent f0–209, Priya f300–389, Marcus f540–599, v1.1 agent f600–659; hidden f210–299 and f390–539; no hover targets). Additive overlay `agent:label:<text>` (the v1.1 pill) in `src/film/overlays.tsx`; additive `settledRows` prop on `AgentLogPanel`. SFX frames (clip-local): whoosh-short f0, glitch-1 f30, error f150, click-soft f240, click f330, typing f435, ping f525, click f570, typing f600. Highlight windows: S-901 `reference-no-old` f0–45 then `primary-information-tab` f45–75; S-902 `agent-stop-message` f150–180; S-903 `affected-invoices` f210–240; S-904 `correction-field` f300–330; S-905 `repair-diff` f390–435 then `regression-results` f435–540; S-906 `marcus-approval` f540–570; S-907 `agent-resume` → `supplier-invoice-field` f600–630. No cyan except the executing agent cursor (f0–149, f600–659) and the ring (f435–524); no zoom. Details: `demo/oryn-prototype/work/F2-PRT-06-deviations.md`.
- F2-PRT-07 (accepted 2026-12-06): `f2-n2-work`, `f2-n3-observe`, `f2-n5-learn` and `f2-n11-value` are built (`Film2Work.tsx`, `Film2Observe.tsx`, `Film2Learn.tsx` composing `Film2LearnCards.tsx` and `Film2LearnRun.tsx`, `Film2Value.tsx`, each with `film2-<work|observe|learn|value>-model.ts` and `-layout.ts`; every frame a pure function of the clip-local frame; `Film2PendingSurface.tsx` is deleted). Anchors: N2 `work-email` f0–239, `work-po` and `work-invoice` f120–479, `work-tracker` f240–479 plus the extra typing target `work-tracker-status`; N3 `observation-toggle` and `pause-observation` f0–539, `excluded-apps` from f120, `masked-bank-account` from f240, `observed-steps` from f360; N5 `demonstration-cards` f0–149, `workflow-candidate` f150–239, `playbook-approval` f240–359, `agent-scope` f360–479, `simulation-results` f480–659, `agent-approval` f660–839; N11 `value-view`, `manual-hours`, `review-hours`, `posted-bills-check` f0–179 (review content from f60, readback line from f120). Additive fixtures in `src/data/film2.ts`: `FILM2_STOP_RULE`, `FILM2_OBSERVED_STEPS`, `FILM2_TRACKER_STATUS`. SFX frames (clip-local, 30 fps): N2 (16.0 s) whoosh-short f0, click f30/f150/f210/f270/f330, pop f360/f375/f390, impact-bass-2 f390; N3 (32.0 s) whoosh-short f0, click f30, click-soft f270, pop f375/f405/f435/f465/f495; N5 (68.0 s) whoosh-short f0 and f150, pop f30/f60/f90, click f300, pop f390/f420/f450, typing f480, ping f570, click f720, riser f780; N11 (212.0 s) whoosh-short f0, pop f60, chime f120. Highlight windows (stage, camera locked at 1.00): N2 `work-email` from f15, `work-email` → `work-po` from f120, `work-invoice` at f210, `work-po` → `work-tracker` from f255; N3 `observation-toggle` from f15, → `excluded-apps` from f120, `masked-bank-account` from f240, `observed-steps` from f360; N5 `demonstration-cards` from f30, `workflow-candidate` f150–239, `playbook-approval` from f255, `agent-scope` f360–479, `simulation-results` f480–659, `agent-approval` from f675; N11 `value-view` f0–179 (the stage card covers y 170–330; the product's headline is at y 336, figures at y 392, readback at y 524). No cyan except the N5 simulator ring f480–f569; the N2/N3 pointer is Priya's ink arrow (N2 f0–359, N3 f0–539), N5's is Marcus's (f240–359, f660–839). Priya's tracker status is typed f336–f344 into `work-tracker-status`. `SCN-022` is an ordinary tile in the approved run. The N2 invoice and PO cards show skeleton line bars (no fixture states line items) and the two `$6,240.00` totals. Decided (record, do not fix): one PNG hash of N2 f82 differed in 1 of 6 repeat captures while the DOM digest matched (pixel diff in the invoice paragraph, x445–451, y345–354); F2-PRT-08 re-measures it and F2-CAP-01 must wait for fonts and a settled paint before each screenshot and compare repeat captures of f82. Also decided: skeleton line bars stay in N2, `Workflow Candidate` text appears at f180, dark is verified by a wrapper override. Details: `demo/oryn-prototype/work/F2-PRT-07-deviations.md`.
- F2-PRT-08 (accepted 2026-12-06): audit table `demo/oryn-prototype/work/F2-PRT-08-audit.md` (16 rows, none open; sections `-audit-a…f`, `-browser-b1…b5`, `-review`; deviations `F2-PRT-08-deviations.md`). Capture gate: open for F2-CAP-01…09 (all 5,100 frames pass DOM-versus-sidecar, forward/reverse/shuffled digests and PNG hashes in Chrome, light and dark; static scans find no banned word, stray cyan, transform or cross-suite number). Fixes at producing files, text unchanged except one timing: N8 `handling-fee-warning` card is whole on f150 (was a 12-frame settle to f161; storyboard S-802 "settled"), and provenance literals (`D1 · D2 · D3`, tracker `E3`, the detail log/typed bill/seam `INV-48210`, `PO-1031`, `$6,240.00`, N9 `Held`) are now derived from fixtures. Stage hand-off for N5 `agent-approval` is f675 (not f690). No timeline JSON, fixture value or old-cut file changed; no recapture is owed. Carry-forward for the capture steps: wait for fonts, `document.fonts.ready` and two animation frames before each screenshot and compare repeat captures of N2 f82 (40 repeats were identical in PRT-08); ignore the loopback `/favicon.ico` 404 (not blocked by `guard()`); the detail f719 versus wall f0 tile 1 pixel gate stays at F2-CAP-05 (pre-capture mean abs diff 2.569/255 after downscaling); light-theme rings use the product token `--arc-mark` `#0b7d8e`, not stage cyan. No remaining blockers for the capture steps.
- F2-CAP-01…09 (accepted 2026-12-06, one wave): all nine clips captured to `demo/video/clips/film2/<clip>.mp4|json`, silent H.264 2560×1440 30/1, 5,100 frames in total (480 / 540 / 840 / 720 / 720 / 540 / 420 / 660 / 180; durations 16 / 18 / 28 / 24 / 24 / 18 / 14 / 22 / 6 s), probed by the capture agent, by an independent reviewer and by the integrator (nb_read_frames exact, one video stream, no audio; sidecar identity, cursor and every anchor have one sample per frame; the sidecar is byte-identical to `formatSidecar(buildSidecar(timeline))`). Determinism: a second capture of every clip gives a byte-identical sidecar and identical decoded per-frame hashes (N2 f82 identical, flake not reproduced). Seam gate passed: detail f719 versus wall f0 tile 1 (x48 y128 284×142 CSS), mean abs diff 2.435/255 after Lanczos resampling, same INV-48210 state, outline and ink cursor (`demo/oryn-prototype/work/F2-CAP-deviations.md`). No producer fix, no timeline change; the only code change is the additive capture settle rule (`FilmCapture.tsx` waits for `document.fonts.ready` plus two animation frames per seek). NV steps must know: the N6 detail run bar's `Running` dot is cyan f0–569 (execution state, by design); N8 f360 total and N9 f525 result are faint on their first fade frame; wall tile 1 is neutral, tiles 2–12 cyan only while executing; `demo/video/film2/assets/clips/f2-n7-verify-f179.png` (F2-NV-01 flash still, extracted from f2-n7-verify frame 179) is in place; there is no `--out` flag on `capture.ts` (use `capture({ outDir })`), and the installed ffmpeg needs `-fps_mode passthrough`, not `-vsync`. Reports `demo/oryn-prototype/work/F2-CAP-01…09-report.md`, context `F2-CAP-context.md`, deviations `F2-CAP-deviations.md`.

**Stage kit (S05)**
- The harnesses (`demo/video/stage-kit/harness/*film2*`) are standalone stand-ins, not HyperFrames projects: HyperFrames lint/check, snapshots, phone-size (360 px) caption legibility and end-card integration are still owed by F2-NV-00 and the NV scene steps (SO-O8).
- F2-NV-01: the flash fade at 8.5–9.0 needs a real still of `f2-n7-verify` clip frame 179 extracted after F2-CAP-06 to `assets/clips/f2-n7-verify-f179.png`.
- F2-NV-06 / F2-CAP-05: the detail f719 versus wall f0 tile 1 pixel match stays a gate (the cross-fade dissolves onto tile 1's held window). Use `kitFilm2DetailToWallFade`, never `kitFilm2DetailToWall` (scale), per A5; the KIT-04 harnesses prove the dissolve maths only.
- F2-NV-10: `kitBobFrameBuild` truth guards still expect the five original BOB-14 clips. Adapt additively (do not weaken the old guards) for the three Film 2 excerpts, and keep the caption/labels outside the recording.
- KIT-03 copy uses "through" (storyboard and design delta win over the older "via" in the inventory; inventory now corrected) with a straight apostrophe.

**Footage (S04)**
- Excerpts in `demo/video/film2/assets/footage/`: `s-1001-bob-code.mp4` (150 f; 0–3.5 s real time, 3.5–5.0 s is the source's 16× time-lapse), `s-1002-bob-code.mp4` (150 f; real-time end then a held frame, last frame extended 0.1 s), `s-1003-bob-review.mp4` (120 f, fixed crop 1480×120 of the source at x270,y860; Summary and Done lines). Show `16×` only over S-1001 local 3.5–5.0; no `10×` label is needed; keep `Middle section sped up` outside the recording.
- Banned words in the recordings are masked by tracked opaque black boxes (owner-approved redaction; frames re-inspected 2026-12-06). The macOS short user name `hari` is still visible in some paths (accepted in `bob-review-notes.md`). F2-NV-10 must re-check privacy and legibility at delivery resolution (1920×1080).
- Never reveal the uncropped S-1003 source (it contains Bob's wrong "28, not 34" remark). Never animate the crop.

**Narration (S09)**
- AI scratch voice (updated 2026-12-07, F2-NV-polish): Kokoro **`am_adam` at 1.15×** (owner rejected `am_michael`), 55 clips (52 + S-605, S-606, S-611 newly voiced by amendment A6) in `assets/voice-ai/<S-ID>.wav` with `manifest.json`, mounted on track 6 in `index.html`; every clip fits its window (minimum slack S-704 0.379 s). Timing scratch only. The owner has not yet listened to `am_adam` or the nine A6 lines; the listening check comes with F2-VO-03/recording, and if rejected regenerate with F2-VO-01 before F2-VO-03. Listening mix (voice only, gitignored): `demo/video/film2/work/nvpolish-snaps/film2-scratch-voice-am_adam.m4a`.

**Film scaffold (S05)**
- F2-NV-00 (2026-12-06, commit fa83000): `demo/video/film2/` scaffolded and lint/check clean (0 errors, 0 warnings; preview HTTP 200; 10/10 local fonts; no network). Files: `index.html` (root `main`, 224 s, 30 fps, 1920×1080), `package.json`/`hyperframes.json`/`.gitignore`/`AGENTS.md`/`CLAUDE.md` (copied from the hackathon project), `assets/vendor/gsap.min.js` (3.15.0), `assets/kit/` + `compositions/kit/` (kit synced, 42 files, manifest `assets/kit/.kit-sync.json`; re-run `node demo/video/stage-kit/sync.mjs --target demo/video/film2` after a kit change), `script` → `docs/video/film2/script`, `work/`. Eleven absolute hosts on graphics track 1, host id = `data-composition-id` = `#root` id = timeline key = `compositions/<id>.html`: `n01-hook` 0/16, `n02-work` 16/16, `n03-watch` 32/18, `n04-how` 50/18, `n05-learn` 68/28, `n06-run` 96/48, `n07-check` 144/18, `n08-guide` 162/14, `n09-fix` 176/22, `n10-bob` 198/14, `n11-close` 212/12. Each scene file is a generated slot shell (`work/build-scaffold.mjs`; marker `(F2-NV-00 slot shell)`): the NV step replaces its whole file (template, `#root`, fonts, one paused timeline), keeps the id and adds its own `data-composition-variables`; the slate and slot-clock rule must not survive. The integrator copies the nine clip pairs into `assets/clips/` once before the NV wave (D16); scenes only reference them. Track map: 1 scenes · 2 captions · 4 music and 5 sfx (F2-AUD-01, comment only) · 6 AI scratch narration (52 `f2-vo-ai-<S-ID>` clips at the manifest entry starts) · 7 owner narration (reserved). The scratch voice is timing only; the owner's listening check happens at F2-NV-polish and the master true-peak limiter (-1.5 dBTP) is declared in F2-AUD-02 (owner decisions in `…-deviations.md`). Tight fits S-204 0.096 s, S-402 0.053 s, S-705 0.053 s; `work/audio-check.mjs` re-verifies. Captions: `n-captions-ai` mounted (z 80, empty), `n-captions-owner` reserved; one host and one narration lane per render, recipe in `work/captions-switch.md` (`index-owner.html` + `--composition`). Scenes do not draw captions or the root rail: the rail is a scene-local viewport sibling in each of N3 and N5–N9 (kit `film2-rail`). Ledger of every NV input (clip pairs with sha256, frame counts, SFX frames, kit line ranges, traps, missing items): `demo/video/film2/work/F2-NV-00-inputs.md`. Notes and deviations (D1…D16): `demo/video/film2/work/F2-NV-00-notes.md`, `…-deviations.md`. New reading text must be ≥28 px delivered, about 19 authored px (`check` raises `text_below_floor`, D14). Pinned CLI is 0.9.85 in `package.json`, PATH CLI is 0.10.17; both pass.
- F2-NV-01…11 (2026-12-06, one wave, built; no finished picture, final mix or owner approval claimed): eleven scenes replace the shells at unchanged host starts/durations; every scene is one `<template>` with one paused timeline under its id, camera 1.00, no audio, captured cursor only. Notes `demo/video/film2/work/F2-NV-wave-notes.md`, consolidated deviations `F2-NV-wave-deviations.md` (D1…D12), per-scene `NV-NN-notes.md` / `NV-NN-deviations.md`. Per scene (host; source and offsets; highlights; generator; rail): **N1** n01-hook, detail f450–479 @15 s, wall f360–389 @12 s, verify f150–179 @5 s flashes cut 5.5/6.5/7.5, f179 still fades 8.5–9.0, no highlights (wide flashes), hand-written, no rail. **N2** n02-work, f2-n2-work offset 0, `work-email` 0.5–1.5 → `work-po` 4–5, `work-invoice` 7–8, `work-po` → `work-tracker` 8.5–9.5, S-204 dim 35% + 9 min × 420 / week = 63 hours, hand-written, no rail. **N3** n03-watch, f2-n3-observe offset 0, `observation-toggle`, `pause-observation` (added), `excluded-apps`, `masked-bank-account`, `observed-steps`, build-nv03.mjs, rail Watch active in 0–0.5 / out 17.5–18.0. **N4** n04-how, no clip, kit film2-how-it-works (copy 20 px), build-nv04.mjs, no rail. **N5** n05-learn, f2-n5-learn offset 0, six anchors held over each entry, cyan only on `simulation-results` 84.0–87.0, build-nv05.mjs, rail Learn active in 0–0.5, no exit. **N6** n06-run, detail f0–719 (0–24 s), f719 still `assets/clips/f2-n6-agent-detail-f719.png` held 24–25, wall f0–719 (24–48 s), `kitFilm2DetailToWallFade` at 24.0–25.0, highlights S-601…S-613 (no `detail-window`), `38 min` badge from 136.0, card dims wall to 60% at 141.0, build-nv06.mjs, rail Run active, white plate under the rail on the detail half. **N7** n07-check, f2-n7-verify offset 0, anchors only on sidecar-visible frames, build-nv07.mjs, rail Check active. **N8** n08-guide, f2-n8-guide offset 0, `sofia-identity`, `guided-invoice`, `handling-fee-warning`, `guided-total` → `handling-fee-line`, build-nv08.mjs, rail Guide active. **N9** n09-fix, f2-n9-heal offset 0, S-901…S-907 anchors, cyan on `regression-results` f435–524 and the resume hand-off, build-nv09.mjs, rail Fix active, out 21.5–22.0. **N10** n10-bob, s-1001 0–5 s, s-1002 5–10 s, s-1003 10–14 s fixed crop, `16×` only over 3.5–5.0, `Middle section sped up` outside the recording, build-nv10.mjs (kitBobFrameBuild adapted additively), no rail; legibility of the review strip and delivery-resolution privacy still need the owner picture review. **N11** n11-close, f2-n11-value offset 0 at 0–6 s with `value-view`, `manual-hours`, `review-hours`, `posted-bills-check`, hard cut at 6.0 to the end card, settled 219.8, hold 4.2 s through frame 6719, build-nv11.mjs, no rail. Highlight helper: `work/film2-highlight.js` + `sidecar-slice.mjs` + `highlight-pattern.md` (tests `work/film2-highlight.test.mjs`); known tie defect on back-to-back windows, worked around per scene, to fix with a `chain` option before the render. Unresolved for NV-assemble and the owner picture review: rail `✓` glyph font fallback and rail label below the 28 px check floor (kit), rail 1/255 compositing diffs after seeks, N4/N5/N11 opening frames, N6 midpoint blend and card position, N2 card over the INV-48210 row, N9/N5/N8 short reading holds inside captured clips, N10 review legibility, independent V3/V4 runs lost to provider limits (NV-assemble repeats the hold/offset audit).
- F2-NV-01…11 resolutions (2026-12-06, owner: "go with your recommendations"): the highlight tie is fixed in `work/film2-highlight.js` (hide 1e-4 s before the next frame, 8 tests green; scenes keep their inline workarounds, no regeneration); every other open item is decided in `work/F2-NV-wave-deviations.md` ("Owner decisions"), mostly keep-and-review at NV-polish. NV-assemble must independently repeat the truth, hold and offset audits (the first V3/V4 runs were lost to provider limits). Session prompt for the next step: `docs/video/film2/work/F2-NV-assemble-prompt.md`.
- F2-NV-assemble (2026-12-07, one parallel wave; no finished picture, final mix or owner approval claimed): the eleven hosts are mounted exactly once at n01-hook 0/16, n02-work 16/16, n03-watch 32/18, n04-how 50/18, n05-learn 68/28, n06-run 96/48, n07-check 144/18, n08-guide 162/14, n09-fix 176/22, n10-bob 198/14, n11-close 212/12 (no mount change needed; manifest `demo/video/film2/work/F2-NV-assemble-manifest.json`: 224 s = 6,720 frames, 1 captions host, 52 scratch clips on track 6). Eight independent audits ran (gates, seams, holds, offsets, truth, seek, N10 privacy, story). Seams: ten cuts, five rail joins and the 120 s fade inspected with stills; 119.967/120.0/120.001 are pixel-identical in the CLI render; N8 and N9 open dimmed (first highlight on f0), logged. Defects fixed: two seek-order ties (N7 at 150.0 and 157.0, N3 at 37+1/30) by regenerating with the current `film2-highlight.js` (use exact k/30 frame times; 37.0333 sits in the 1e-4 s gap by design). Logged, not fixed: audio durations off the frame grid (true WAV lengths), N8/N9 f0 dim, `/Users/hari/...` paths visible in S-1001 (accepted short-name record; owner may want boxes), N10/N11 frame-exact offset proof inconclusive, residual browser-screenshot seek differences (confirm on the real render in QA-02). Lint 0 errors / 9 accepted warnings and `check` ok under 0.10.17 and 0.9.85. Notes `work/F2-NV-assemble-notes.md`, deviations `work/F2-NV-assemble-deviations.md` (D1…D9 plus the polish list). F2-NV-polish owns the owner picture review and the scratch-voice listening check; every kept item in `F2-NV-wave-deviations.md` stands.
- F2-NV-assemble resolutions (2026-12-07, owner: "go with your recommendations"; commits ee4f13b, d7d9d40, then the assemble docs): every open question takes the recommendation in `demo/video/film2/work/F2-NV-assemble-deviations.md` ("Owner decisions"): scratch-audio durations stay the true WAV lengths; the N8/N9 f0 dim, the S-1001 `/Users/hari/Developer/Oryn-demo` paths, the N6 midpoint, the N2 card, the in-clip short holds and the N10 strip are kept and put to the owner once at F2-NV-polish; N10/N11 frame-exact offsets, a full N10 frame scan and a sequential draft-render check (seek-history and rail 1/255 diffs) move into F2-NV-polish; QA-02 re-confirms on the delivery render. Seek tests use exact k/30 times (37.0333 sits in the 1e-4 s highlight gap by design). Session prompt for the next step: `docs/video/film2/work/F2-NV-polish-prompt.md`. The picture was NOT approved at that point; superseded by the F2-NV-polish block below (owner approved with exceptions 2026-12-07).

- F2-NV-polish (2026-12-07; owner approved the picture with exceptions; commits per scene, then mount/audio, then docs): eight independent audits P1–P8 (reading, UI safety, story, transitions, N10 privacy, offsets, sweep, draft render) found no mount-level or blocker defect. **Owner decisions** (`work/F2-NV-polish-deviations.md`): N6 120.0–121.0 is now the wall fading in over an opaque detail (amendment A7; `build-nv06.mjs` patches the kit helper after extraction, kit source untouched; 119.967/120.0/121.0 pixel-identical); N8/N9 f0 dim, N2 card and chip, N10 strip, S-1001 `/Users/hari/Developer/Oryn-demo` paths kept; the in-clip reading shortfalls (N9 S-902 2.0 vs 2.7 s; N5 chips 0.87 vs 1.2 s; N8 warning card 9.0 vs 9.9 s; N5 D3 card, workflow description and playbook list; N9 regression result, incident explanation and invoice rows; N7 tally) are accepted, no recapture. **Narration (amendment A6):** words added for silences in S-201, S-304, S-505, S-605, S-606, S-607, S-611, S-802, S-803 (N2 34, N3 36, N5 59, N6 95, N8 35 with the cap raised to 35; total 469 of 491); the storyboard `- vo:` lines and counts are updated; 52 → 55 clips; voice `am_adam` 1.15×. **Exceptions** E1–E9 in the deviations file (captured cursor label at y607 at 49.97 s, minor lead/trail of "Three" in S-501, "comparison" in S-304, "The step completes" in S-803, "watches" in S-1102; peaks to -0.1 dBTP in scratch clips; the draft render `demo/video/renders/film2-draft-polish-1.mp4` is stale: old voice, old N6 blend; untracked). Manifest `work/F2-NV-polish-manifest.json` (224 s, 6,720 frames, 11 hosts, 1 captions host, 55 clips). **For F2-AUD-01:** the picture is locked; change no host start or duration; mount music and SFX only on tracks 4 and 5; the 120.0 whoosh now sits on the wall-fades-in-over-opaque-detail dissolve (detail removed at 121.0); narration now covers 107.05–114 (S-605/S-606), 127–131 (S-611), 44–50 (S-304), 84–90 (S-505), 166–176 (S-802/S-803) and 114–117 (S-607), so duck the music under those lines; 200.4–203, 205.65–208 and 221.5–224 stay quiet; the recording guide must use the amended `- vo:` text (55 lines, no silent entries) and say that the owner has not yet approved `am_adam` or the A6 wording; every clip has at least 0.379 s of window slack (S-704) in `assets/voice-ai/manifest.json`; the recorded exceptions are not defects.

- F2-NV-polish follow-up (2026-12-07, owner: "go with your recommendations"): the stale draft render was deleted (no review render exists; QA-01/QA-02 render drafts and both deliveries); the owner's listening check of `am_adam` and the nine A6 lines stays open and is the owner's; exceptions E1–E9 stay accepted; `docs/video/film2/pipeline.json` now has S03, S05, S06 and S07 done (stale before). Notes for later agents: `demo/video/film2/work/F2-NV-polish-deviations.md`. Session prompt for the next step: `docs/video/film2/work/F2-AUD-01-prompt.md`.

- F2-AUD-01 (2026-12-07; five parallel analyses, one build, five independent audits; owner approved the score, "make the music a little quieter"): `demo/video/film2/audio/` holds `music.wav` and `sfx.wav` (224.000 s each, 48 kHz stereo 16-bit; music -28.4 LUFS, peak -11.8 dBFS; sfx -23.8 LUFS, peak -9.4 dBFS), `guide.wav` (227 s, rehearsal-only), `teleprompter.html`, `sources.json`, `beat-grid.json`, `beat-analysis.json`, `cue-ledger.json`, `cue-sheet.md`, `vo-pieces.*`; the stems are mounted as `f2-music` (track 4) and `f2-sfx` (track 5) from `assets/audio/`. Rebuild: `cd demo/video/film2 && node work/AUD-01-assemble.mjs .` (inputs `audio/sources.json`, `audio/beat-grid.json`, `work/AUD-01-cues.json`); two runs are byte-identical. Music = the owner's guitar file at source offset 8.000 s (one loop), bar-line gain and low-pass keyframes, lift ramp 95.0→96.0 (a level/brightness step: the source is a static loop), last bar C faded 222–224. Cues: 78 storyboard cues, 76 placed, 2 dropped (S-505 typing 84.0, S-905 typing 190.5: nothing types); 14 conditional clicks matched sidecar presses; cues follow the pictured action (several sit earlier than the storyboard time; list in `work/AUD-01-notes.md`); N10 carries no footage sound (S-1001 whoosh and S-1003 ping stay as the storyboard says; the S-1101 whoosh starts at the 212.0 cut). Cues over the nine A6 lines are -6 dB. The owner has NOT listened to the am_adam voice or the A6 lines. **Open:** the owner asked for a section stating that Oryn works for any workflow in any business that can be observed on the screen (the invoice reconciler is only an example), with a new screen allowed and authorization to modify the locked video; it is a storyboard amendment (propose A8) plus new narration and picture, done before F2-VO-02; rerun the assembler after any timing change. Guide and teleprompter: `audio/guide.wav` (3 s pre-roll, file time = film time + 3 s), `audio/teleprompter.html`; at 2.6 words/s 13 entries leave under 0.3 s slack (pickups, not stretching). F2-AUD-02 derives ducking from the final speech stem. Notes: `demo/video/film2/work/AUD-01-notes.md`, `AUD-01-deviations.md`, `AUD-01-manifest.json`. Session prompt for the next step: ask for A8 first, then F2-VO-02.

- A8 (2026-12-07, owner request at the F2-AUD-01 form, then "go with your recommendations"; supersedes the **Open** item and the 224 s figures above): amendment A8 inserted a "works for any workflow" screen into N11. Order: S-1101 value view 212–218 (pixels unchanged), **S-1102 218–219.5 "That was one example."**, **S-1103 219.5–226 "Oryn works for any workflow, in any business, that can be observed on a screen."** (headline plus eight generic workflow cards, the first marked "This film", the last a dashed "Your workflow", each with the six-stage dot row; claim C-28), **S-1104 226–232 the end card** (the old S-1102, shifted +8 s, pixels identical). The film is now **232.000 s = 6,960 frames (3:52)**: 7 s over the brief's old 225 s hard cap (owner-authorized; trim options in `demo/video/film2/work/A8-notes.md`, none applied). n11-close is host 212/20, regenerated by `work/build-nv11.mjs` (one OFFSET constant); the captions host and tracks 4/5 run 0–232; track 6 has 57 scratch clips (new S-1102 and S-1103, the old S-1102 wav renamed S-1104, `am_adam` 1.15×, all fit, minimum slack 0.39 s on S-1102); music window is file 8–240 s; the score was rebuilt (81 cues: 79 placed, 2 dropped; stems 232.000 s; guide 235 s; 66 recording pieces; byte-identical rebuild; lift still at 96.0). Gates: lint 0 errors / 9 warnings, `check` ok under 0.10.17 and 0.9.85 with 9 lint + 9 craft warnings (the new card hold carries `data-hold`), audio-check and build-scaffold --check pass, `work/A8-manifest.json` (232 s, 94 rows). Three independent audits (picture, audio, docs) ran; stale 224 s/55-clip references in the brief, design delta, inventory delta, claims, tokens and storyboard header were corrected; completed-step records above are history and keep their old numbers. The owner has not seen or heard the new section. Tight read: S-1102 (4 words in 1.5 s). Next step prompt: `docs/video/film2/work/F2-VO-02-prompt.md`.
- AI voice version (2026-12-07, owner: skip the owner recording for now, finish the AI captions and mix; then "go with your recommendations"; commits follow this record): F2-VO-03/VO-04/AUD-02 are done for the AI voice only. `audio/ai/vo-ai.wav` (gitignored; `node work/VO-03-ai-stem.mjs .`) is the 57 `am_adam` clips at their entry starts; `compositions/n-captions-ai.html` holds 99 cues (`audio/captions-ai.srt`, `audio/ai/words-ai.json`, `audio/ai/caption-groups-ai.json`; rebuild `work/VO-03-ai-recipe.md`; 14 machine-nonmatch words, mostly the TTS "Oryn" heard as "or in": the owner must listen; 19 cues under 0.30 s/word); the audio is ONE premixed lane `f2-mix-ai` on track 4 (`assets/audio/mix-ai.wav`, rebuilt by `work/AUD-02-mix.mjs`; `index.html` no longer mounts `f2-music`, `f2-sfx` or the 57 `f2-vo-ai-*` clips: the stems and `work/audio-ai-scratch.fragment.html` remain); measured on the draft render `demo/video/renders/film2-draft-ai-mix.mp4` (untracked): 232.000 s, 6,960 frames, -16.0 LUFS, -1.6 dBTP; lint 0 errors/10 warnings. The owner has NOT listened to the voice, the A6/A8 lines, the captions or the mix. The owner version (VO-02 recording, VO-03/04, AUD-02 owner premix on track 7 of `index-owner.html`) is pending; the VO-02 prep kit is done (`work/VO-02-*`). Records: `demo/video/film2/work/AI-VERSION-notes.md`, `AI-VERSION-deviations.md`, `VO-02-notes.md`, `VO-02-deviations.md`. Next step prompt: `docs/video/film2/work/F2-QA-01-prompt.md`.

- F2-QA-01, AI version only (2026-12-07; one parallel wave of six review tasks plus the slides and project-page drafts; HEAD 840ec91; owner answers on the QA-01 form the same day): `demo/video/film2/REVIEW.md` (findings QA01-1…7, P0 0, P1 3, P2 4), `work/QA-01-notes.md`, `work/QA-01-deviations.md`, `work/QA-01-owner-listening-checklist.md`, `work/QA-01-manifest.json` (identical to `AI-VERSION-manifest.json`; the picture, captions and mix are unchanged, so no fix and no second batch). Draft `demo/video/renders/film2-draft-qa01.mp4` (untracked, 1,920×1,080, 6,960 frames, 232.000 s, -16.0 LUFS, -1.6 dBTP). Owner answers: approve the AI voice, keep the A8 screen and 3:52, keep 40.5 px captions (phone cap height 5.30 px stays an accepted risk), accept the SFX balance, keep the 66.8 MB premix in git, **ship the AI version only** (the owner version stays deferred and unreviewed; F2-VO-02 gate open). The model did not listen. Open for later steps: F2-QA-02 (AI delivery `demo/video/renders/film2-ai-voice.mp4`, prompt `docs/video/film2/work/F2-QA-02-prompt.md`), F2-SUB-01 thumbnail, F2-QA-03 owner confirms the exact file, F2-SUB-04 upload by 12:00 ET Thu 2026-12-10. F2-SUB-02/03 drafts exist in `demo/video/film2/submission/` and wait for the S13 gate after QA-02.

- F2-QA-02, AI delivery only (2026-12-07; one wave of eight read-only inspection tasks D1-D7 incl. D2B, then integrator checks; HEAD 169e610; no fix and no re-render needed): `demo/video/renders/film2-ai-voice.mp4` (untracked; 21,989,841 bytes; sha256 0e134cc8...b213) is 1,920×1,080, 30/1, 6,960 decoded frames, 232.000 s, one AAC stereo 48 kHz stream, -16.0 LUFS, -1.6 dBTP, decoded audio identical to the QA-01 draft; 45 known and boundary frames opened (end card shows `https://github.com/Harikeshav-R/Oryn`); black (3) and freeze (67) intervals equal the QA-01 list; 99 cues = SRT; N10 privacy, no banned word, no secret; gates as QA-01 (lint 0/10, check on both CLIs, timeline = `work/QA-01-manifest.json`). 120 s seam: only lossless snapshots prove identity (119.967 = 120.0 at 0 differing pixels); do not test the lossy delivery adjacent frames or 120.967 vs 121.0 (the wall animates). Records: `demo/video/film2/REVIEW.md` section 7, `work/QA-02-notes.md`, `work/QA-02-deviations.md`. Owner answers (form 2026-12-07): full playback "Approve as is" (the model did not hear the file), upload the AI delivery, thumbnail version 1 rejected in favour of a launch/landing-page style; version 2 is `demo/video/film2/submission/thumbnail.png` (source `thumbnail-src/`, `thumbnail-review.md`) and awaits the owner (F2-SUB-01 open). Next: F2-QA-03 (owner confirms the exact file by 09:00 ET Thu 2026-12-10), F2-SUB-04 (upload and link replacement by 12:00 ET, logged-out playback). If the delivery is re-rendered, re-run the D1-D4 checks.

- F2-QA-03 and F2-SUB-01 (2026-12-07; the owner answered "Thumbnail is fine" and "go with your recommendations"): F2-QA-03 is ticked on the owner's form answer that the AI delivery `demo/video/renders/film2-ai-voice.mp4` (sha256 0e134cc8...b213, untracked) is the exact upload file; the selection is void if the file is re-rendered (re-run the QA-02 checks and ask again). F2-SUB-01 ticked: thumbnail version 2 (`demo/video/film2/submission/thumbnail.png`, source `thumbnail-src/`, frame 4200 = 140.000 s). S13 is done in `pipeline.json`, with the slide PDF and the project-page text still unreviewed by the owner (SUB-04 shows them first; the page's video link stays pending until the real upload exists). Decisions and notes for later agents: `demo/video/film2/work/F2-QA-03-deviations.md`. Browser relay is on by default: every logged-out check must use `browser.open({ app: "auto" })`; the first film's portal entry was published 2026-12-02 and its project pages are denied to logged-out users (`demo/video/submission/SUB-03-evidence.md`). Only F2-SUB-04 remains (upload and link replacement by 12:00 ET Thu 2026-12-10). Session prompt for the next step: `docs/video/film2/work/F2-SUB-04-prompt.md`.

- F2-SUB-04 (2026-12-07 ET; wave 0 inline, wave 1 six tasks U1–U6, wave 3 five tasks L1–L4b; owner forms at ~15:51, ~16:00, ~16:10; no re-render, delivery sha256 0e134cc8…b213 unchanged): the owner chose YouTube unlisted with the model driving a relay tab (not the wizard). The owner created the channel "Harikeshav R" when Studio had none. Upload `https://www.youtube.com/watch?v=R_G1uy-wW08` saved 15:55 ET (title and description exact, unlisted, not made for kids, Science & Technology, Studio copyright check no issues). **Not done:** custom thumbnail (YouTube phone verification, owner skipped; automatic frame shown), English SRT (no add control while automatic captions process), "AI use" and "paid promotion" declarations left blank. Portal (existing entry): Issue, Our magic solution, How it works (3 steps; limits seen title 45, description 200), Presentation (new 9-page PDF, viewer 1/9) and the 3-Minute Video link saved by the model with the owner's authorization, read back after reload and by an independent read-only agent; certificate untouched; the model never pressed Publish/Submit; the entry shows "Unpublish project"; owner reports no further control and "looks right" (no receipt, ID or time: unconfirmed by receipt). Logged out: the URL plays (232.021 s, 1080p listed, 8 frame samples match, SSIM 0.92–0.99); portal pages redirect to `#/forbidden` "Access denied" (a recorded limit, not a judge-access verdict). The owner approved the uploaded URL's sound (report; no model listening). Rules: 3:52 vs "3-minute max" and the portal note "Video should be 3 minutes MAX" (owner-accepted, A8); five deadline texts disagree, the banner now reads "Deadline: 11th December, 03:00 PM". Files: `submission/upload-sheet.md`, `submission/portal-fields/`, `submission/F2-SUB-04-owner-wizard.sh` (not run), `submission/F2-SUB-04-evidence.md`, `work/S14-notes.md`, `work/F2-SUB-04-deviations.md`; `project-page.md` now holds the real URL. If the delivery is ever re-rendered, redo QA-02 and upload again.

## 0.1b First-step reading list
Before any step: read section 0.9, `script/amendments.md`, `work/F2-SB-01-deviations.md` and the step's own `### <STEP-ID>` section.

# Part 1 · Storyboard, prototype, capture and stage kit

### F2-SB-01 · Storyboard draft
**Why / depends on:** S01 foundations; draft is already written by the planning job.
**Checklist**
- [x] Draft and empty amendment log written; S02 remains in progress.
- [x] Owner approval is F2-SB-02, not this draft gate.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-SB-01. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo.
SKILLS: demo-video-pipeline, grilling. SOURCE OF TRUTH: brief.md, facts/claims.md, tokens/tokens.json, work/F2-SB-01-deviations.md and the audio STORYBOARD-FIELDS.md contract under the pipeline skill.
INPUTS: S01 foundations. BUILD:
1. Draft every section N1–N11, S-101…S-1101…, contiguous over 0–224 s, with all parser fields, frame-exact timing, claim IDs, clip table, slide and project-page appendices.
2. Create script/amendments.md; document fixture conflicts. Do not lock without F2-SB-02.
TRAPS: No unsupported claims, old story or on-screen disclosure tags. MOUNT: docs/video/film2/script/ only.
ACCEPTANCE: Draft parses, sections and VO caps reconcile, every claim resolves, and all fixture deviations are recorded. REPORT: files, counts, conflicts and open decisions.
```

### F2-SB-02 · Owner storyboard approval
**Why / depends on:** F2-SB-01; owner approval is a human gate.
**Checklist**
- [x] Ask owner to approve N1 through N11 in order; revise and re-present each changed section.
- [x] Confirm deviation 6 N10 Bob wording and deviation 12 end-card tagline explicitly; record all approvals and lock v1.0.
- [x] Update S02 state only after every approval and check.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-SB-02. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo.
SKILLS: demo-video-pipeline, grilling. SOURCE OF TRUTH: docs/video/film2/brief.md, script/storyboard.md, script/amendments.md, facts/claims.md and work/F2-SB-01-deviations.md.
INPUTS: F2-SB-01 draft and owner. BUILD:
1. Apply the S02 stage grill; do not re-ask settled brief decisions. Use the question tool with a recommended answer first; present N1, then N2 through N11, one section at a time, with action, narration and timing. Revise as requested and obtain explicit approval before advancing.
2. Explicitly confirm deviation 6's N10 wording against C-19 and actual Bob evidence; never attribute Film 2 additions to Bob. Record each approval, wording decision, date and any remaining question under brief.md ### S02.
3. Reconcile all entry fields, claims, 30 fps timings, 0–224 contiguous coverage and per-section word caps. Lock storyboard v1.0 only after all approvals; record approved changes in amendments.md and downstream invalidation if applicable. Set S02 done with its outputs.
TRAPS: Silence is not approval; do not invent an owner decision. MOUNT: storyboard, amendments, brief, pipeline state and deviation record only.
ACCEPTANCE: Eleven explicit approvals, resolved N10 wording, v1.0 lock and reconciled timings. REPORT: approvals, changes, checks and blockers.
```

### F2-PRT-01 · Film cut and fixtures
**Why / depends on:** F2-SB-02; establishes F2-RT-01 and F2-DAT-01…06.
**Checklist**
- [x] Build and inspect additive cut plumbing and all six fixture groups.
- [x] Check deterministic distributions, old-cut preservation and SO-P6; complete SO-P7.
- Accepted 2026-12-06: typecheck and `bun test` (1,341) green; 214 = 11 + 203, 196/15/2/1; film2 surfaces are pending placeholders by design (see section 0.9).
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.5 (SO-P1 to SO-P7) before anything else.
STEP: F2-PRT-01. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/oryn-prototype.
SKILLS: demo-video-pipeline product surface, relevant React and test skills. SOURCE OF TRUTH: Film 2 storyboard all product sections, F2-RT-01, F2-DAT-01…06, claims C-01…C-27 and deviations.
INPUTS: F2-SB-02. BUILD:
1. Apply S03 grill using settled brief answers. Add film2 to scripts/clips.ts CutName and PRODUCT_CUTS, src/product/clip-specs.ts ClipSpec.cut and CLIP_SPECS; register new film2 spec modules and surfaces in src/app/film-surfaces.ts without altering existing cuts.
2. Add Sofia; JOB-0118 existing INV-48210…48220 plus deterministic 203 generated INV-49001…49203, integer cents and existing supplier cycle. Existing eleven: seven verified 48210/11/12/14/16/17/20, 48213 unverified, 48219 held, 48215/18 escalated; generated: 189 verified, 14 held. Totals 196/15/2/1, 214 overall.
3. Add film-only status labels and bill/payment evidence PAY-1207; INC-0051/REP-0051-1 and next-run INV-49301…49303; detail and wall log scripts; value metrics. Keep old fixtures unchanged. Implement required anchors and frame-driven inputs for downstream items.
TRAPS: 48213's later hold is not a sixteenth item in the 15 Held tally; next-run incident invoices are outside JOB-0118. No random fixture generation. MOUNT: prototype Film 2 plumbing and fixtures only.
ACCEPTANCE: Every item Done when, exact totals and names, deterministic seeks, existing cuts preserved; SO-P3/6 checks. REPORT: files, item IDs, counts, checks, deviations and questions.
```

### F2-PRT-02 · Agent detail
**Why / depends on:** F2-PRT-01; F2-CMP-01/02 and F2-SC-01.
**Checklist**
- [x] Build and inspect detail run, cursor and log.
- [x] Verify authorization, fields, anchors and deterministic final state.
- Accepted 2026-12-06: typecheck, eslint and `bun test` (1,379) green; browser seeks at 1280×720 DPR 2 matched sidecar anchors and pointer on all 720 frames; forward, reverse and shuffled digests identical; frame 719 is the seam (`FILM2_DETAIL_SEAM`, `film2-detail-model.ts`). Deviations: `demo/oryn-prototype/work/F2-PRT-02-deviations.md`.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.5 (SO-P1 to SO-P7) before anything else.
FIRST READ, in this order: docs/video/film2/ROADMAP.md section 0.9 (carry-forward decisions); docs/video/film2/script/amendments.md; docs/video/film2/work/F2-SB-01-deviations.md; demo/oryn-prototype/work/F2-PRT-01-deviations.md; docs/video/film2/brief.md; docs/video/film2/facts/claims.md.
STEP: F2-PRT-02. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/oryn-prototype. Branch demo/new-video (already checked out; do not switch).
SKILLS: demo-video-pipeline product surface, React. SOURCE OF TRUTH: all storyboard entries with `- section: N6 Run` for 96–120 s (S-601…S-608 in docs/video/film2/script/storyboard.md); docs/video/film2/mock-build-inventory-delta.md items F2-CMP-01, F2-CMP-02, F2-SC-01, F2-DAT-05; docs/video/film2/design-and-build-delta.md sections "Agent presence, typing and state" and "Agent wall and detail-to-wall transition"; claims C-13, C-22; deviation 7.
INPUTS: F2-PRT-01 (committed). Already in the repo: cut `film2` registered in scripts/clips.ts and src/product/clip-specs.ts; src/product/clip-specs-film2.ts holds the nine clip specs, currently EMPTY placeholders (anchors {}, moves [], actions [], pointer []); film/film2/f2-n6-agent-detail.timeline.json (720 frames, filmStartFrame 2880; entries S-601 f0, S-602 f90, S-603 f180, S-604 f270, S-605 f360, S-606 f450, S-607 f540, S-608 f630); src/data/film2.ts (FILM2_DETAIL_LOG = the seven Agent log lines at frames 0/90/180/270/360/450/540, FILM2_POSTING_AUTHORIZATION, FILM2_WALL_LOGS); src/data/job-0118.ts; src/product/Film2PendingSurface.tsx (the placeholder you replace for this clip only).
BUILD:
1. Components (F2-CMP-01, F2-CMP-02): AgentCursor (cyan #2FD8FF arrow + bot glyph + pill label "Agent · Supplier Invoice Reconciler v1.0"; cyan only while executing, ink/neutral when stopped; human cursors stay ink arrows labelled with the first name) and AgentLogPanel (right-docked 320 px authored panel; lines `HH:MM:SS  <glyph> <text>`, newest at bottom, typed at 40 characters per second from the frame each line starts; compact 3-line variant for wall tiles with the same props, because F2-PRT-03 reuses both components). Both are pure functions of the film frame; no timers, randomness or network.
2. Screen (F2-SC-01): extend src/product/apps/AgentBill.tsx and src/product/AgentRunBar.tsx ADDITIVELY (the first film's agent-run clip `hk-h4f0-agent-run` and its tests must stay byte-identical in output). Render for f2-n6-agent-detail: Gmail on the left showing INV-48210 from Brightwater Industrial, NetSuite PO-1031 opened in the same detail window, invoice total and PO total $6,240.00 compared, the Vendor Bill form where the agent types the reference `INV-48210` then the amount `$6,240.00` at 18 characters per second, then clicks Submit; Agent log lines exactly as FILM2_DETAIL_LOG (7 lines at 0/3/6/9/12/15/18 s), including the recorded Tier 3 posting authorization line before posting (authority comes from the recorded approval by Marcus Webb, never from AI output); the bill stays unverified (no Outcome Verified, no success claim: readback is N7).
3. Clip spec: fill the `f2-n6-agent-detail` entry in src/product/clip-specs-film2.ts (cursor path per storyboard `- cursor:` fields for S-601…S-608, clicks, typing, outlines) following the structure of the existing clip specs (e.g. src/product/clip-specs-agent-run.ts and clip-spec-kit.ts). Declare ALL sidecar anchors named in F2-SC-01: detail-window, agent-cursor, invoice-email, invoice-number, po-number, po-total, bill-reference, bill-amount, submit-bill, agent-log, authorization-line (kebab-case, authored 1280×720 CSS coordinates, rectangles valid on every frame where the storyboard motion targets them, essential content above authored y600).
4. Seam: local frame 719 must be an unambiguous, fully-rendered state (whole detail window, complete log, submitted bill, cursor idle at submit-bill) that F2-PRT-03 will reproduce as wall tile 1 frame 0. Make that state a single exported renderer/props function so the wall can reuse it.
TRAPS: no unauthorized posting, no success inferred from clicks, no cyan once stopped or idle outside execution, no wall-clock/random; the words "prototype", "mock" and "fixture" must not appear in any UI string; do not edit wall, verification, guide, heal, work, observe, learn or value surfaces (other steps own them); do not edit existing hackathon/launch specs, timelines or fixtures.
MOUNT: only src/product/apps/AgentBill.tsx, src/product/AgentRunBar.tsx, new Film 2 components (AgentCursor, AgentLogPanel), src/product/clip-specs-film2.ts (the f2-n6-agent-detail entry only), film/film2/f2-n6-agent-detail.timeline.json (events if needed), src/app/film-surfaces.ts registration for this clip, and tests for your own components.
ACCEPTANCE: F2-CMP-01/02 and F2-SC-01 "Done when"; `bun run typecheck` and `bun test` green; view the clip at 1280×720 and DPR 2 through /?view=film-runtime and seek frames 0, 89, 90, 270, 360, 450, 540, 719 plus a random-order and reverse seek check (identical output); read the rendered frames and confirm exact strings, typing progress, cursor positions and that frame 719 is the specified seam state. Do NOT run the capture (F2-CAP-04 does, after PRT-08). SO-P7: commit with the eval `commit` namespace (one item group per commit), tick F2-PRT-02 in the ROADMAP section 0.8 index and its checklist, append any deviations to demo/oryn-prototype/work/F2-PRT-02-deviations.md.
REPORT: item IDs, files created/changed, anchor names declared, checks run with results, how frame 719 can be reused by F2-PRT-03, deviations, open questions; then stop.
```

### F2-PRT-03 · Agent wall
**Why / depends on:** F2-PRT-02; F2-SC-02.
**Checklist**
- [x] Build twelve deterministic agent windows and counters.
- [x] Match tile 1 frame 0 to detail last frame.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.5 (SO-P1 to SO-P7) before anything else.
FIRST READ, in this order: docs/video/film2/ROADMAP.md section 0.9 (carry-forward decisions, incl. the F2-PRT-02 bullet); docs/video/film2/script/amendments.md; docs/video/film2/work/F2-SB-01-deviations.md; demo/oryn-prototype/work/F2-PRT-01-deviations.md; demo/oryn-prototype/work/F2-PRT-02-deviations.md; docs/video/film2/brief.md; docs/video/film2/facts/claims.md.
STEP: F2-PRT-03. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/oryn-prototype. Branch demo/new-video (already checked out; do not switch).
SKILLS: demo-video-pipeline product surface, React. SOURCE OF TRUTH: all storyboard entries with `- section: N6 Run` for 120–144 s (S-609…S-614 in docs/video/film2/script/storyboard.md; read each entry's `- cursor:`, `- text:`, `- motion:` and `- screen:` fields); docs/video/film2/mock-build-inventory-delta.md items F2-SC-02, F2-CMP-01, F2-CMP-02, F2-DAT-02, F2-DAT-03, F2-DAT-05; docs/video/film2/design-and-build-delta.md sections "Agent wall and detail-to-wall transition" and "Agent presence, typing and state"; claims C-04…C-08, C-23.
INPUTS: F2-PRT-02 (committed). Already in the repo: clip `f2-n6-agent-wall` registered in scripts/clips.ts, src/product/clip-specs.ts and src/product/clip-specs-film2.ts (an EMPTY placeholder spec: anchors {}, moves [], actions [], pointer []; 720 frames, filmStartFrame 3600; entries S-609 f0, S-610 f90, S-611 f210, S-612 f330, S-613 f480, S-614 f630); film/film2/f2-n6-agent-wall.timeline.json (empty events); src/data/job-0118.ts (JOB_0118_CASES, FILM2_STATUS, tile order = first 12 cases); src/data/film2.ts (FILM2_WALL_LOGS, film2WallLog, FILM2_VALUE); src/product/Film2PendingSurface.tsx (the placeholder you replace for this clip only, registered in src/app/film-surfaces.ts). Reuse from F2-PRT-02, never rebuild: AgentCursor, AgentLogPanel variant="compact", Film2AgentDetailWindow, FILM2_DETAIL_SEAM, FILM2_DETAIL_SEAM_CURSOR, film2-detail-model.ts and the overlay branch `agent:cursor` in src/film/overlays.tsx.
BUILD:
1. Build 4×3 windows with independent cursors, three-line logs and deterministic staggered phases. Header JOB-0118 · 214 invoices; counters Processed / Outcome Verified / Held / Escalated rise consistently to 214 processed.
2. Show INV-48219 Held because $18,420.00 differs from PO-1042 $17,980.00; never guess. Derive all counter states from the fixed dataset.
3. Make tile 1 at wall frame 0 visually identical in INV-48210 state to detail frame 719, including cursor and outline; expose transition and camera anchors. Declare in the spec every anchor named in F2-SC-02: agent-wall, wall-tile-01 … wall-tile-12, wall-tile-10-held, job-header, counter-processed, counter-verified, counter-held, counter-escalated (kebab-case, authored 1280×720 coordinates, rectangles valid on every frame the storyboard motion targets them).
SEAM (binding): wall tile 1 at local frame 0 must be state-identical to detail frame 719 (INV-48210): same window from FILM2_DETAIL_SEAM, same complete 7-line log, same idle ink cursor on Submit, the neutral hover outline on submit-bill and the ink outline on the invoice total (see demo/oryn-prototype/work/F2-PRT-02-deviations.md, "Seam overlays"). Stage scales the untimed 1280×720 detail wrapper into tile 1 from 120.0 to 121.0 s and switches to the wall at 121.0 s, so the wall's tile 1 must show that same window scaled into [48,128,284,142] with no visible jump and stay matched through the handoff. Tile geometry is fixed: x 48/348/648/948, y 128/284/440, 284×142, gaps 16/14; essential content above y600.
TRAPS: Preserve the four mutually exclusive final tally buckets; do not imply 214 verified. INV-48213 shows "Observed Complete — Not Verified" only after its readback failure and never in the Held count. No cyan outside a tile's own executing interval; the words "prototype", "mock" and "fixture" must not appear in any UI string; no wall-clock, randomness or network. Do not edit the detail surface, verification, guide, heal, work, observe, learn or value surfaces, or existing hackathon/launch specs, timelines and fixtures. MOUNT: Film 2 wall surface/spec only (the f2-n6-agent-wall entry in src/product/clip-specs-film2.ts, a new wall surface and components, its registration in src/app/film-surfaces.ts, its timeline JSON, tests for your own code).
ACCEPTANCE: Item Done when, `bun run typecheck`, eslint and `bun test` green. Add (a) a test that renders the wall at frame 0 and asserts tile 1's window markup equals Film2AgentDetailWindow with FILM2_DETAIL_SEAM, (b) a deterministic counter-trajectory test (monotone, ends at 214 processed with 196 / 15 / 2 / 1). View the clip at 1280×720 and DPR 2 through /?view=film-capture&mode=film (load the timeline via window.__filmCapture.load, as in F2-PRT-02) and seek frames 0, 89, 90, 209, 330, 480, 630, 719 plus a random-order and reverse seek (identical digests); compare every sidecar anchor rectangle and the pointer with the DOM on all 720 frames. Do NOT run the capture (F2-CAP-05 does, after PRT-08). SO-P7: commit with the eval `commit` namespace (one item group per commit), tick F2-PRT-03 in the ROADMAP section 0.8 index and its checklist, append deviations to demo/oryn-prototype/work/F2-PRT-03-deviations.md.
REPORT: item IDs, files created/changed, anchor names declared, checks run with results, frame evidence, how the seam is matched, deviations, open questions; then stop.
```

### F2-PRT-04 · Verification view
**Why / depends on:** F2-PRT-01; F2-SC-03.
**Checklist**
- [x] Build evidence readback and final tally.
- [x] Verify unverified case, notification and status semantics.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.5 (SO-P1 to SO-P7) before anything else.
FIRST READ, in this order: docs/video/film2/ROADMAP.md section 0.9 (carry-forward decisions, incl. the No-zooms bullet and the F2-PRT-02 and F2-PRT-03 bullets); docs/video/film2/script/amendments.md (A1–A5); docs/video/film2/work/F2-SB-01-deviations.md; demo/oryn-prototype/work/F2-PRT-01-deviations.md, F2-PRT-02-deviations.md and F2-PRT-03-deviations.md; docs/video/film2/brief.md; docs/video/film2/facts/claims.md.
STEP: F2-PRT-04. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/oryn-prototype. Branch demo/new-video (already checked out; do not switch).
SKILLS: demo-video-pipeline product surface, React. SOURCE OF TRUTH: all storyboard entries with `- section: N7 Check` (S-701…S-705 in docs/video/film2/script/storyboard.md, 144–162 s; read each entry's `- screen:`, `- cursor:`, `- text:`, `- motion:` and `- clip:` fields; `motion` fields that read frame/scale/push/pan/pull back are now highlights on the named anchor, camera at 1.00, per amendment A4); docs/video/film2/mock-build-inventory-delta.md items F2-SC-03, F2-DAT-02, F2-DAT-03 and the S-701…S-705 rows of Part D; docs/video/film2/design-and-build-delta.md section "Verification"; claims C-05, C-07, C-08, C-24, C-26.
INPUTS: F2-PRT-01 (committed), F2-PRT-03 (committed). Already in the repo: clip `f2-n7-verify` registered in scripts/clips.ts, src/product/clip-specs.ts and src/product/clip-specs-film2.ts (an EMPTY placeholder spec: anchors {}, moves [], actions [], pointer []; 540 frames, filmStartFrame 4320); film/film2/f2-n7-verify.timeline.json (empty events); src/data/job-0118.ts (JOB_0118_CASES, FILM2_STATUS glyph and label per outcome, EVIDENCE_LABELS, PAYMENT_RUN_ID, per-case `evidence` with billRecordId/readback flags, `operationalHold`, `notification`); src/data/film2.ts; src/product/Film2PendingSurface.tsx (the placeholder you replace for this clip only, registered in src/app/film-surfaces.ts). Reuse, never rebuild: AgentCursor is not needed here (no cursor in N7); the wall's tally logic in src/product/film2-wall-model.ts (`wallCountersAt`, final 214 / 196 / 15 / 2 / 1) is the source of the final tally numbers, but derive the batch tally on this screen from JOB_0118_CASES, not from the wall model. Read src/product/JobScreen.tsx (~line 213), JobSummaryScreen.tsx (~line 80), VerifiedMark.tsx and the existing readback state in src/state for conventions; extend additively, never change the first film's output.
STORYBOARD FACTS TO MATCH: S-701 (f0–f119, 144–148): verification view for JOB-0118 with INV-48210 selected, rows NetSuite bill record and Payment schedule still empty, ring cyan while Oryn reads back, no stamp. S-702 (f120–f239): BILL-48210 found, PAY-1207 found; only after BOTH readbacks does the check glyph and Outcome Verified land and the ring go dark; highlight order bill-record-evidence, payment-schedule-evidence, outcome-verified. S-703 (f240–f359): INV-48213 (Orchard Lane Foods, $12,480.00, PO-1036): `No bill record found`, payment row empty, hollow circle + `Observed Complete — Not Verified`, no verified check ever. S-704 (f360–f419, 156–158): status moves to Held (pause-bar glyph) and a `Priya notified` row appears (hold-action then priya-notification). S-705 (f420–f539, 158–162): batch tally lands at 158.5 (local frame 435): 196 Outcome Verified · 15 Held · 2 Escalated · 1 Observed Complete — Not Verified = 214, as four mutually exclusive buckets (INV-48213's operational hold and Priya notification never add to the 15).
KNOWN SPEC DEFECT TO FIX: clip-specs-film2.ts entryAt still lists S-705 at frame 435 (the pre-A2 timing, tally at 159.0). After amendment A2 the entries are S-704 f360–f419 and S-705 f420–f539 with the tally landing at 158.5 (frame 435). Set the S-705 entry start to 420 and land the tally at 435 (confirm against the storyboard), and record the change in your deviations file.
BUILD:
1. Build the Film 2 verification screen as a new surface (do not rewrite the first film's JobScreen output): independent readback of the NetSuite bill record and the Payment schedule (PAY-1207) per invoice, with the film-only labels from FILM2_STATUS (check + Outcome Verified; hollow circle + Observed Complete — Not Verified; pause bars + Held; arrow + Escalated). A verified stamp appears only after both readbacks; evidence appears before the stamp, a click or banner is never proof (C-26).
2. Build the INV-48213 beat: no bill record, hollow-circle not-verified state, then operational Held and a `Priya notified` notification row; distinguish the operational hold from the 15 Held tally bucket. Build the final tally of four mutually exclusive buckets 196 / 15 / 2 / 1 with a total of 214 and labels; do not imply 214 verified.
3. Declare in the clip spec every anchor named in F2-SC-03: verification-case, bill-record-evidence, payment-schedule-evidence, outcome-verified, not-verified, hold-action, priya-notification, batch-tally (kebab-case, authored 1280×720 coordinates, rectangles valid on every frame the storyboard targets them as highlights; essential content above y600; anchors that are not on screen must report hidden, as the wall does for `wall-tile-10-held`). Drive the states from timeline actions or clip-local frame so every frame is a pure function of the fixture and the frame (SO-P4); no wall clock, timers or randomness.
TRAPS: No zoom or camera scale anywhere in the screen (A4); highlights are drawn by the stage, so only expose clean anchors. Cyan only while Oryn is reading back (the ring in S-701/S-702), never on a stamp, success, Held or tally; the ring goes dark when readback ends. Never call a submitted bill verified before both readbacks; never show a verified check for INV-48213; do not change first-film status.ts labels or the first film's verification screens; the words "prototype", "mock" and "fixture" must not appear in any UI string; INV-49301–49303 and INC-0051 belong to a later run and must not appear. Do not edit the agent detail or wall surfaces, the guide, heal, work, observe, learn or value surfaces, or existing hackathon/launch specs, timelines and fixtures; if the generic "no cyan unless running" check in src/product/timelines.test.tsx needs an exemption for your clip, add it additively as PRT-03 did and record it. MOUNT: Film 2 verification surface/spec only (the f2-n7-verify entry in src/product/clip-specs-film2.ts, a new verification surface and components, its registration in src/app/film-surfaces.ts, its timeline JSON, tests for your own code).
ACCEPTANCE: Item Done when, `bun run typecheck`, `bun run lint` and `bun test` green. Add tests: exact status strings and glyphs; evidence rows present before the verified stamp and the stamp absent until both readbacks; INV-48213 never verified, Held with `Priya notified` after not-verified; the tally derived from JOB_0118_CASES equals 196 / 15 / 2 / 1 = 214 with the not-verified case in no other bucket; every F2-SC-03 anchor declared with kebab-case names; determinism (forward, reverse and shuffled frames identical); no banned words on any frame. View the clip at 1280×720 and DPR 2 through /?view=film-capture&mode=film (load the timeline via window.__filmCapture.load, as in F2-PRT-02/03) and seek frames 0, 119, 120, 239, 240, 359, 360, 419, 420, 435, 539 plus a random-order and reverse seek (identical digests); compare every sidecar anchor rectangle and the pointer with the DOM on all 540 frames. Do NOT run the capture (F2-CAP-06 does, after PRT-08). SO-P7: commit with the eval `commit` namespace (one item group per commit), tick F2-PRT-04 in the ROADMAP section 0.8 index and its checklist, append a carry-forward bullet for PRT-04 to section 0.9, and write deviations to demo/oryn-prototype/work/F2-PRT-04-deviations.md.
REPORT: item IDs, files created/changed, anchor names declared, checks run with results, frame evidence, deviations, open questions; then stop.
```

### F2-PRT-05 · Sofia guidance
**Why / depends on:** F2-PRT-01; F2-SC-04.
**Checklist**
- [x] Build Sofia's HUD and fee warning from corrected fixture.
- [x] Inspect action and exact values at frame boundaries.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.5 (SO-P1 to SO-P7) before anything else.
FIRST READ, in this order: docs/video/film2/ROADMAP.md section 0.9 (carry-forward decisions, incl. the No-zooms bullet and the F2-PRT-02, F2-PRT-03 and F2-PRT-04 bullets); docs/video/film2/script/amendments.md (A1–A5); docs/video/film2/work/F2-SB-01-deviations.md (deviations 1, 9 and 23 govern this step); demo/oryn-prototype/work/F2-PRT-01-deviations.md, F2-PRT-02-deviations.md, F2-PRT-03-deviations.md and F2-PRT-04-deviations.md; docs/video/film2/brief.md; docs/video/film2/facts/claims.md.
STEP: F2-PRT-05. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/oryn-prototype. Branch demo/new-video (already checked out; do not switch).
SKILLS: demo-video-pipeline product surface, React. SOURCE OF TRUTH: all storyboard entries with `- section: N8 Guide` (S-801…S-803 in docs/video/film2/script/storyboard.md, 162–176 s; read each entry's `- screen:`, `- cursor:`, `- text:`, `- motion:`, `- sfx:` and `- clip:` fields; `motion` fields that read frame/scale/pan are now highlights on the named anchor, camera at 1.00, per amendment A4); docs/video/film2/mock-build-inventory-delta.md items F2-SC-04, F2-DAT-01 and the S-801…S-803 rows of Part D; docs/video/film2/design-and-build-delta.md (the f2-n8-guide anchor row and any guidance or HUD text); claim C-14 (and C-21 for S-801).
INPUTS: F2-PRT-01 (committed). Already in the repo: clip `f2-n8-guide` registered in scripts/clips.ts, src/product/clip-specs.ts and src/product/clip-specs-film2.ts (an EMPTY placeholder spec: anchors {}, moves [], actions [], pointer []; 420 frames, filmStartFrame 4860; entries S-801 f0, S-802 f120, S-803 f270); film/film2/f2-n8-guide.timeline.json (empty events); Sofia in src/data/people.ts (`{ id: 'sofia', name: 'Sofia Marin', title: 'AP Associate', role: 'Employee' }`, excluded from the role menu on purpose: do not add her to it) and `FILM2_GUIDANCE` in src/data/film2.ts (`personId: 'sofia', tenure: 'Week 1'`); `KESTREL_DOCUMENT` in src/data/work-records.ts:44-57 (supplier Kestrel Components, INV-48231, PO-1051, subtotalCents 417_500, handlingFeeCents 3_850, totalCents 421_350, poTotalCents 417_500) and `workRecord('INV-48231')`; AP-RULE-017 "Supplier handling fees" in src/data/operations-graph.ts:23 and playbook.ts:37, with `E-0042-04` "Approved terms cover handling fee" in src/data/incident.ts:17 as the rule's evidence (cite the rule only; never the incident); src/product/apps/Hud.tsx (~line 152), NetSuiteView.tsx, erp-layout.ts (`HUD_RECTS`, `hudAnchorRects`, `HudAnchor`), src/components/domain/hud-card.tsx (variants peerFix / commitment / guide), src/state (`HudKind`, `HudPlacement`, `hud` state, `PLACE_HUD`); src/product/Film2PendingSurface.tsx (the placeholder you replace for this clip only, registered in src/app/film-surfaces.ts). Reuse the first film's NetSuite bill/PO panes (erp-layout.ts, apps/NetSuiteView.tsx) and HUD components; extend additively, so every existing hackathon/launch clip, timeline, spec and test output stays byte-identical (SO-P3). Read the F2-PRT-04 and F2-PRT-03 surfaces (Film2Verify.tsx, film2-verify-model.ts, Film2AgentWall.tsx) for the Film 2 conventions: a pure function of the clip-local frame, absolute authored coordinates, anchors that are off screen report `display: none`, inset-shadow outlines so anchors match the authored rectangles.
STORYBOARD FACTS TO MATCH: S-801 (f0–f119, 162–166): NetSuite open for Sofia Marin · AP Associate · Week 1 on INV-48231 (Kestrel Components) next to PO-1051; the HUD lists the next step `Enter the handling fee on its own line`; cursor is human (ink arrow labelled Sofia) on `guided-invoice`; highlights `sofia-identity` then `guided-invoice`, 1.0 s each (no scale); conditional click SFX at 164.0 (f60). S-802 (f120–f269, 166–171): as Sofia's cursor reaches the total field it pauses at `guided-total`; the HUD raises the warning card at 167.0 (f150, `notification` SFX; settled by about f180, held to the end of the clip): `The $38.50 handling fee is covered by approved terms. Enter it on its own line; do not flag a mismatch.` and `AP-RULE-017 · Supplier handling fees`, with `PO subtotal $4,175.00 + fee $38.50 = total $4,213.50` beneath it; highlight `handling-fee-warning` from 167.0 over 1.0 s. S-803 (f270–f419, 171–176): highlight hands `guided-total` → `handling-fee-line` over 1.0 s from 171.5 (f285); `key-press` SFX 172.0 (f300), conditional click 174.0 (f360); Sofia enters `$38.50` as its own line, the total reads `$4,213.50`, the HUD marks the step done, and the warning stays readable on screen until the end of the clip (cut at 176.0).
BUILD:
1. Extend the HUD and its NetSuite context additively for Sofia Marin's week-one guidance on INV-48231 / PO-1051. Show the invoice (Kestrel Components), the PO, the $4,175.00 subtotal, the $38.50 handling fee and the $4,213.50 total with exact strings from F2-SC-04: `Sofia Marin · AP Associate · Week 1`, `INV-48231`, `Kestrel Components`, `PO-1051`, `$4,175.00`, `$38.50`, `$4,213.50`, `AP-RULE-017 · Supplier handling fees`, the warning text above and the next-step text `Enter the handling fee on its own line`. Sofia's viewpoint is Employee; week-one context lives in Film 2 guidance data (src/data/film2.ts), not in a global role.
2. Warn before the mistake: the warning warns against keying the PO amount ($4,175.00) as the total or flagging the covered fee as a mismatch. AP-RULE-017 approved terms cover the fee, so Sofia enters it on its own line, after which the total reads $4,213.50 and the HUD marks the step done. The film must never treat the approved fee as a mismatch.
3. Give Sofia a human cursor: a timeline pointer (moves/click actions in the spec, `go()`/`place()` from clip-spec-kit) drawn by the film overlay as an INK arrow labelled `Sofia` (the existing overlay Arrow has no label: add the label additively, for example a `human:label` overlay or a labelled variant beside the `agent:cursor` branch in src/film/overlays.tsx, with the first film's pointer output unchanged and the existing overlay tests green). Never cyan: nothing executes in N8 and no agent is present.
4. Declare in the clip spec every anchor named in F2-SC-04: sofia-identity, guided-invoice, guided-po, guidance-hud, handling-fee-warning, handling-fee-line, guided-total (kebab-case, authored 1280×720 coordinates, rectangles valid on every frame the storyboard targets them as highlights; essential content above y600; an anchor that is not on screen must report hidden, as `wall-tile-10-held` and the N7 anchors do). `handling-fee-warning` must be hidden before f150 and valid from then to the end; `handling-fee-line` must be valid from f285 (the highlight handoff), so draw it as an empty line slot until the fee is entered at about f300–f330. Drive every state from timeline actions or the clip-local frame so every frame is a pure function of the fixtures and the frame (SO-P4); no wall clock, timers or randomness. The HUD entry motion must be deterministic and settle within about 0.5 s of f150.
TRAPS: No zoom or camera scale anywhere in the screen (A4); highlights are drawn by the stage, so only expose clean anchors. AP-RULE-009 ("Variance threshold") is NOT the handling-fee rule: never show or cite it; the rule is AP-RULE-017 (deviation 1). Never show INC-0042, an incident card, a hold, `hold and confirm`, `confirm in writing`, Elena or `manually completed` (deviation 9: INV-48231 is used only for its work-records context); INV-49301–49303 and INC-0051 belong to the Fix scene and must not appear. The words "prototype", "mock" and "fixture" must not appear in any UI string. Do not edit the agent detail, wall or verification surfaces (Film2AgentDetail, Film2AgentWall, Film2Verify), the heal, work, observe, learn or value surfaces, the role menu, `status.ts`, or existing hackathon/launch specs, timelines and fixtures. If the generic "no cyan unless running" check in src/product/timelines.test.tsx needs an exemption for your clip, add it additively as PRT-03 and PRT-04 did and record it. MOUNT: Film 2 HUD/guidance surface and spec only (the f2-n8-guide entry in src/product/clip-specs-film2.ts, a new guidance surface and components or an additive Hud extension, its registration in src/app/film-surfaces.ts, its timeline JSON, additive overlay changes if needed, tests for your own code).
ACCEPTANCE: Item Done when, `bun run typecheck`, `bun run lint` and `bun test` green. Add tests: exact strings and amounts (subtotal $4,175.00 + fee $38.50 = total $4,213.50 from `KESTREL_DOCUMENT`, never hard-coded twice); the warning is absent before f150 and present on every frame from f150 to f419; the fee is never flagged as a mismatch and the total never reads $4,175.00 as the total after the fee is entered; AP-RULE-017 is cited and AP-RULE-009, INC-0042, hold wording and INC-0051 appear on no frame; the cursor is the ink arrow labelled Sofia on every frame it is visible and never cyan; every F2-SC-04 anchor declared with kebab-case names; determinism (forward, reverse and shuffled frames identical on all 420 frames); no banned words on any frame; the first film's overlay and HUD outputs unchanged (the existing suites). View the clip at 1280×720 and DPR 2 through /?view=film-capture&mode=film (load the timeline via window.__filmCapture.load, as in F2-PRT-02/03/04) and seek frames 0, 59, 60, 119, 120, 149, 150, 180, 269, 270, 285, 299, 300, 359, 360, 419 plus a random-order and reverse seek (identical digests); compare every sidecar anchor rectangle and the pointer with the DOM on all 420 frames (the pointer is visible here, so its tip must match within tolerance); view the light theme and the dark theme. Do NOT run the capture (F2-CAP-07 does, after PRT-08). SO-P7: commit with the eval `commit` namespace (one item group per commit), tick F2-PRT-05 in the ROADMAP section 0.8 index and its checklist, append a carry-forward bullet for PRT-05 to section 0.9, and write deviations to demo/oryn-prototype/work/F2-PRT-05-deviations.md.
REPORT: item IDs, files created/changed, anchor names declared, checks run with results, frame evidence, deviations, open questions; then stop.
```

### F2-PRT-06 · NetSuite change and repair
**Why / depends on:** F2-PRT-02; F2-SC-05.
**Checklist**
- [x] Build changed layout, containment, correction, test and approval.
- [x] Verify no posting and next-run invoice continuity.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.5 (SO-P1 to SO-P7) before anything else.
FIRST READ, in this order: docs/video/film2/ROADMAP.md section 0.9 (carry-forward decisions, incl. the No-zooms bullet and the F2-PRT-02, F2-PRT-03, F2-PRT-04 and F2-PRT-05 bullets); docs/video/film2/script/amendments.md (A1–A5); docs/video/film2/work/F2-SB-01-deviations.md (deviations 7 and 9 govern this step); demo/oryn-prototype/work/F2-PRT-01-deviations.md through F2-PRT-05-deviations.md; docs/video/film2/brief.md; docs/video/film2/facts/claims.md.
STEP: F2-PRT-06. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/oryn-prototype. Branch demo/new-video (already checked out; do not switch).
SKILLS: demo-video-pipeline product surface, React. SOURCE OF TRUTH: all storyboard entries with `- section: N9 Fix` (S-901…S-907 in docs/video/film2/script/storyboard.md, 176–198 s; read each entry's `- screen:`, `- cursor:`, `- text:`, `- motion:`, `- sfx:` and `- clip:` fields; `motion` fields that read frame/scale/pan are now highlights on the named anchor, camera at 1.00, per amendment A4); docs/video/film2/mock-build-inventory-delta.md items F2-SC-05, F2-DAT-04, F2-DAT-05 (the incident stop line only), F2-CMP-01 and the S-901…S-907 rows of Part D; docs/video/film2/design-and-build-delta.md (the f2-n9-heal anchor row, "Agent presence, typing and state", "Highlights, not zooms"); claims C-15 and C-16.
INPUTS: F2-PRT-01 and F2-PRT-02 (committed); F2-PRT-03, -04 and -05 (committed, conventions). Already in the repo: clip `f2-n9-heal` registered in scripts/clips.ts, src/product/clip-specs.ts and src/product/clip-specs-film2.ts (an EMPTY placeholder spec: anchors {}, moves [], actions [], pointer []; 660 frames, filmStartFrame 5280; entries S-901 f0, S-902 f90, S-903 f210, S-904 f300, S-905 f390, S-906 f540, S-907 f600); film/film2/f2-n9-heal.timeline.json (empty events); `FILM2_INCIDENT` and `FILM2_REPAIR` in src/data/film2.ts (INC-0051 Contained, stoppedCases INV-49301…49303, postings 0, oldField `Reference No.`, newField `Supplier Invoice #`, newTab `Primary Information`, stopMessage, Priya Nair's correction, REP-0051-1, `Supplier Invoice Reconciler v1.0 → v1.1`, SIM-AP-RECON-34 passed 28 / expectedSafeEscalations 6 / failed 0 / intendedOutcomes 34, approver Marcus Webb, lifecycle stop → contain → correction → proposal → test → approval → resume); the structure precedent `REPAIR` in src/data/incident.ts (read only; it belongs to INC-0042 and the first film); src/product/apps/NetSuiteView.tsx, apps/AgentBill.tsx (`Film2VendorBill`, which labels `Reference No.` above the reference field: the N6 form is the old layout) and film2-detail-layout.ts; src/product/IncidentScreen.tsx, TeachScreen.tsx, RepairScreen.tsx, ReleaseScreen.tsx (first-film screens; read them for structure); `AgentCursor` (src/components/domain/agent-cursor.tsx, `label` and `executing` props), `AgentLogPanel`, `OrbitNode` and `FilmTypedText`; src/film/overlays.tsx (`agent:cursor`, `agent:running` and, since PRT-05, `human:label:<Name>`); src/product/Film2PendingSurface.tsx (the placeholder you replace for this clip only, registered in src/app/film-surfaces.ts). Read Film2Guide.tsx, film2-guide-model.ts and film2-guide.test.tsx (PRT-05) and Film2Verify.tsx (PRT-04) for the Film 2 conventions: a pure function of the clip-local frame, absolute authored coordinates, anchors that are off screen report `display: none`, inset-shadow outlines so anchors match the authored rectangles, amounts and strings derived from fixtures, never typed twice.
STORYBOARD FACTS TO MATCH (clip-local frames at 30 fps, clip starts at 176.0 s). S-901 (f0–f89, 176–179): NetSuite v2 Vendor Bill; `Reference No.` is gone from the main form and the `Primary Information` tab now holds `Supplier Invoice #`; a callout marks the rename and the move; agent cursor (cyan arrow, bot glyph, `Agent · Supplier Invoice Reconciler v1.0`) hovers at `reference-no-old`; highlight `reference-no-old` then `primary-information-tab`, the handoff 1.0 s from 177.5 (f45); SFX whoosh-short f0, glitch-1 f30. S-902 (f90–f209, 179–183): the agent searches the form, then stops at 181.0 (f150): its cursor turns from cyan to ink (`agent:running` false) and the Agent log prints `Field 'Reference No.' not found — stopped, nothing posted`; highlight `agent-stop-message` f150–f180; `error` SFX f150. S-903 (f210–f299, 183–186): Incident view: `INC-0051` Contained, `INV-49301`, `INV-49302`, `INV-49303` each `Held`; no cursor; highlight `affected-invoices` f210–f240; click-soft f240. S-904 (f300–f389, 186–189): correction form: Priya's human cursor (ink arrow labelled Priya) points to the moved field and the form fills in `Supplier Invoice #` on `Primary Information` (Priya Nair is the correcting actor); highlight `correction-field` f300–f330; conditional click f330 (187.0). S-905 (f390–f539, 189–194): Repair view: `REP-0051-1` shows the diff `Reference No.` → `Supplier Invoice #` (`Primary Information`) and `Supplier Invoice Reconciler v1.0 → v1.1`; regression `SIM-AP-RECON-34` runs 190.5–193.5 (f435–f525; ring cyan while running, dark after) and then reads `28 passed · 6 expected safe escalations · 0 failed`; highlights `repair-diff` f390–f435, then `regression-results` f435–f540; typing SFX f435, ping f525. S-906 (f540–f599, 194–196): Marcus Webb selects `Approve`; v1.1 is released; Marcus's human cursor (ink arrow labelled Marcus) on `marcus-approval`; highlight f540–f570; conditional click f570 (195.0). S-907 (f600–f659, 196–198): the agent cursor is cyan again, label `Agent · Supplier Invoice Reconciler v1.1`, typing into `Supplier Invoice #` on INV-49301; highlight pan `agent-resume` → `supplier-invoice-field` over 1.0 s from f600; typing SFX f600; the stage cuts at f659/198.0.
PARALLELIZE (mandatory: run everything that can run concurrently with the `task` tool, one `tasks[]` batch per wave, and do not serialize independent work; you are the single integration owner and the only agent that runs the whole `bun run typecheck`, `bun run lint`, `bun test` and the final commit). Subagents start blank: give each the exact objective, the files it owns (no two agents edit the same file), the contract below, the frame/anchor windows it needs, the traps and banned strings, and the deliverable; they run only checks scoped to their own files (a single test file or `tsc` on nothing else, seconds), never the full suite, never the capture, never git commit. WAVE 0 (you, inline, before spawning; this is the shared contract, keep it small): read the inputs; fix the frame constants and authored geometry in film2-heal-layout.ts (one exported rect per anchor, the pane and card rectangles, all above y600, no overlaps) and film2-heal-model.ts (`GUIDE_FRAMES`-style constants for f150, f210, f300, f330, f390, f435, f525, f540, f570, f600 and the pure `healViewAt(frame)` signature and view type), the additive fixtures in src/data/film2.ts (next-run INV-49301…49303), and the string table derived from FILM2_INCIDENT and FILM2_REPAIR. WAVE 1 (parallel, disjoint files): (a) the v2 Vendor Bill pane with the vacated `reference-no-old` slot, the `Primary Information` tab, `supplier-invoice-field`, the rename callout, the Agent log with the stop message and the typing into `Supplier Invoice #` (anchors reference-no-old, primary-information-tab, supplier-invoice-field, agent-stop-message, agent-resume; S-901, S-902, S-907); (b) the Incident card and the three Held invoices plus the correction form (incident-id, affected-invoices, correction-field; S-903, S-904); (c) the Repair diff, the SIM-AP-RECON-34 run with its cyan ring and result line, and the Marcus approval / release / Resume card (repair-diff, regression-results, marcus-approval; S-905, S-906); (d) the additive `agent:label:<text>` overlay in src/film/overlays.tsx with its overlay tests, and the additive exemption in timelines.test.tsx; (e) the clip spec (`HEAL` in clip-specs-film2.ts: moves, pointer events, overlays, types, anchors) and the authored timeline JSON, written against the Wave 0 rectangles, with the validator passing. Each of (a)–(c) is a React component taking `{ frame, view }` and exporting nothing but its component. WAVE 2 (you): compose Film2Heal.tsx and the surface, register it in film-surfaces.ts, run `bun scripts/author-product-clips.ts`, fix integration defects at their producing file. WAVE 3 (parallel, read-mostly): (f) the test file film2-heal.test.tsx, written from the ACCEPTANCE list and split by describe block if large (strings and fixtures; sequence and anchors; cyan, cursors and banned content; determinism); (g) the browser verification: DOM-versus-sidecar compare on all 660 frames, the named seek frames, reverse and shuffled digest and PNG-hash checks, light and dark views (one agent; give it the dev-server port and the scratch-file rule: it deletes its scratch files); (h) an independent reviewer pass over the diff against F2-SC-05, the TRAPS and amendments A4/A5 that reports defects only. Feed every defect back to the producing file's owner (or fix it yourself) and re-run the affected checks. WAVE 4 (you): full typecheck, lint and `bun test`, deviations file, ROADMAP ticks and carry-forward bullet, commit.
BUILD:
1. Build the Film 2 N9 screen as a new surface (do not rewrite or re-skin the first film's IncidentScreen, TeachScreen, RepairScreen or ReleaseScreen output; compose a Film 2 surface, for example Film2Heal.tsx with film2-heal-layout.ts and film2-heal-model.ts, from the same components and visual language, and extend shared components only additively). The NetSuite v2 Vendor Bill is the N6 form after the update: `Reference No.` is no longer on the main form (its old slot is the `reference-no-old` anchor, drawn as the vacated place, not as a field) and `Supplier Invoice #` now sits under the `Primary Information` tab (`primary-information-tab`, `supplier-invoice-field`). Keep the N6 bill's invoice, supplier and amount conventions; the three stopped invoices are INV-49301, INV-49302, INV-49303, which belong to the NEXT queue run (never JOB-0118's 214): add their supplier, PO and amount as a film-only next-run fixture in src/data/film2.ts (additive; suppliers from SUPPLIERS, none of the JOB-0118 or Kestrel INV-48231 data) and record them in your deviations file.
2. Sequence, in this order and never earlier: stop (f150, nothing posted: `postings` 0 is read from FILM2_INCIDENT, no bill is ever submitted) → contain (INC-0051 Contained, three invoices `Held`, f210) → Priya's correction (f300–f389; the field is now `Supplier Invoice #` on `Primary Information`, matching the visible layout) → proposal (REP-0051-1 diff, v1.0 → v1.1, f390) → test (SIM-AP-RECON-34 f435–f525: ring cyan while running, dark after; counts progress deterministically and the result line `28 passed · 6 expected safe escalations · 0 failed` appears only at f525, with 28 + 6 + 0 = 34 intended outcomes read from FILM2_REPAIR) → Marcus Webb's explicit Approve (f570; `Resume` is offered only after approval and v1.1 shows as released) → the v1.1 agent resumes and types into `Supplier Invoice #` on INV-49301 (f600). Cyan appears only on the executing agent cursor (f0–f149 and f600–f659) and the regression ring (f435–f524); the stopped cursor is ink from f150; human cursors are never cyan; Held, Contained, approval and release marks are never cyan.
3. Give the clip four pointer identities on one timeline pointer: agent v1.0 f0–f209 (overlay `agent:cursor`, `agent:running` true until f150), none f210–f299, Priya f300–f389 (`human:label:Priya`), none f390–f539, Marcus f540–f599 (`human:label:Marcus`), agent v1.1 f600–f659 (`agent:cursor` again, `agent:running` true). Use the spec `pointer` events to hide and show the pointer and `overlays` to switch the identities (the overlay layer checks `agent:pointer`, then `agent:cursor`, then `human:label:*`, so switch `agent:cursor` off before a human label turns on). The v1.1 pill needs a label other than the default: add it additively to the overlay layer (for example an `agent:label:<text>` overlay read the way `human:label:` is, leaving the default `AGENT_CURSOR_LABEL` output unchanged and the existing overlay tests green). Moves use `go()`/`place()` from clip-spec-kit and satisfy the timeline validator (travel 0 or 11–27 frames, each move starts where the last ended, a click needs a reducer action at its landing or `[]` for an inert click, 5-frame click dwell). Typing into `Supplier Invoice #` uses a `types` event with `FilmTypedText` as PRT-02 does (18 characters/s via `durationFrames`; `charsPerSecond` 28 is a validator placeholder, see F2-PRT-02-deviations).
4. Declare in the clip spec every anchor named in F2-SC-05: reference-no-old, primary-information-tab, supplier-invoice-field, agent-stop-message, incident-id, affected-invoices, correction-field, repair-diff, regression-results, marcus-approval, agent-resume (kebab-case, authored 1280×720 coordinates, rectangles valid on every frame the storyboard targets them as highlights; essential content above y600; an anchor that is not on screen must report hidden, as `handling-fee-warning` and the N7 anchors do). Minimum windows: reference-no-old f0–f149 (the pointer hovers and searches there until the stop), primary-information-tab from f0 to at least f74, agent-stop-message from f150 (hidden before), affected-invoices and incident-id from f210, correction-field from f300, repair-diff from f390, regression-results from f435, marcus-approval from f540, agent-resume and supplier-invoice-field from f600 (supplier-invoice-field may be on screen earlier, wherever the v2 form shows it). Where the pointer targets an anchor, its tip must lie inside that rectangle on the frames it is there (the validator and the pointer comparison check this). Drive every state from timeline actions or the clip-local frame so every frame is a pure function of the fixtures and the frame (SO-P4); no wall clock, timers or randomness. Every entry or reveal motion is deterministic, settles within about 0.5 s and moves no anchor rectangle (outer anchored box fixed, inner layer animates opacity and a few px, as the PRT-05 warning does).
TRAPS: No zoom or camera scale anywhere in the screen (A4); highlights are drawn by the stage, so only expose clean anchors. The three incident invoices are the next queue run: never add them to JOB-0118, never count them in 214, 196/15/2/1 or any tally. SIM-AP-RECON-34 is the 34-case repair suite (28 passed + 6 expected safe escalations + 0 failed); do NOT confuse it with the Learn scene's 28-case simulation (22 passed + 6 + 0, SIM-AP-RECON). Never show INC-0042, INV-48231, Kestrel, Elena, `manually completed`, AP-RULE-009, AP-RULE-017 or the Kestrel handling-fee wording (the first film's repair data and screens carry them; do not render them). Never imply the agent posted anything: nothing is posted before or after the stop, and the resumed agent only types into the field. Authority is a person's recorded approval (Priya's correction, Marcus's Approve), never AI output (deviation 7). The words "prototype", "mock" and "fixture" must not appear in any UI string. Do not edit the agent detail, wall, verification or guidance surfaces (Film2AgentDetail, Film2AgentWall, Film2Verify, Film2Guide), the work, observe, learn or value surfaces, the role menu, `status.ts`, the first film's IncidentScreen, TeachScreen, RepairScreen, ReleaseScreen, Hud or NetSuiteView output, or existing hackathon/launch specs, timelines and fixtures; `Film2VendorBill` (N6) stays as it is. If the generic "no cyan unless running" check in src/product/timelines.test.tsx needs an exemption for your clip (the regression ring is drawn by the surface), add it additively as PRT-03, PRT-04 and PRT-05 did and record it. MOUNT: Film 2 N9 surface, spec and fixture additions only (the f2-n9-heal entry in src/product/clip-specs-film2.ts, a new surface with its layout and model files, additive fixtures in src/data/film2.ts, its registration in src/app/film-surfaces.ts, its timeline JSON, the additive overlay change for the v1.1 label, tests for your own code).
ACCEPTANCE: F2-SC-05 Done when (all three cases stop with nothing posted, the correction matches the visible new layout, the 34-case result is 28/6/0, resume follows approval), `bun run typecheck`, `bun run lint` and `bun test` green. Add tests: exact strings (every F2-SC-05 string, with figures derived from FILM2_INCIDENT and FILM2_REPAIR, never hard-coded twice); the stop message is absent before f150 and present from f150 to the end; the three invoices read Held only from f210 and are never posted, counted in JOB-0118 or in 214; the result line is absent before f525 and 28 + 6 + 0 = 34 after it; Approve precedes Resume and the agent never types before approval (f570 < f600); the old field `Reference No.` is not a form field after the update and `Supplier Invoice #` is under Primary Information; cyan on exactly the allowed frames and elements (executing cursor f0–f149 and f600–f659, regression ring f435–f524), the stopped cursor ink from f150, human cursors ink and labelled Priya / Marcus, the agent label v1.0 then v1.1; INC-0042, Kestrel, Elena, AP-RULE-009 and AP-RULE-017 on no frame; every F2-SC-05 anchor declared with kebab-case names and valid or hidden exactly as stated; determinism (forward, reverse and shuffled frames identical on all 660 frames); no banned words on any frame; no scale, zoom or transform; the first film's overlay, agent-cursor and Hud outputs unchanged (the existing suites). View the clip at 1280×720 and DPR 2 through /?view=film-capture&mode=film (load the timeline via window.__filmCapture.load, as in F2-PRT-02/03/04/05) and seek frames 0, 44, 45, 89, 90, 149, 150, 180, 209, 210, 240, 299, 300, 329, 330, 389, 390, 435, 480, 524, 525, 539, 540, 569, 570, 599, 600, 630, 659 plus a random-order and reverse seek (identical digests and PNG hashes); compare every sidecar anchor rectangle and the pointer with the DOM on all 660 frames (the pointer is visible on f0–f209 and f300–f389 and f540–f659 here, so its tip must match within tolerance, and is hidden, with no `data-film-cursor` element, on the others); view the light theme and the dark theme. Do NOT run the capture (F2-CAP-08 does, after PRT-08). SO-P7: commit with the eval `commit` namespace (one item group per commit), tick F2-PRT-06 in the ROADMAP section 0.8 index and its checklist, append a carry-forward bullet for PRT-06 to section 0.9 (include the SFX frames and highlight windows for F2-NV-09), and write deviations to demo/oryn-prototype/work/F2-PRT-06-deviations.md.
REPORT: item IDs, files created/changed, anchor names declared, checks run with results, frame evidence, deviations, open questions; then stop.
```

### F2-PRT-07 · Work, watch, learn and value
**Why / depends on:** F2-PRT-01; F2-SC-06/07 and required clip specs.
**Checklist**
- [x] Build continuity and observed steps, Learn sequence, value view.
- [x] Verify fixture-specific privacy, simulation and scope.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.5 (SO-P1 to SO-P7) before anything else.
FIRST READ, in this order: docs/video/film2/ROADMAP.md section 0.9 (carry-forward decisions, incl. the No-zooms bullet and the F2-PRT-02 … F2-PRT-06 bullets); docs/video/film2/script/amendments.md (A1–A5); docs/video/film2/work/F2-SB-01-deviations.md (deviations 7, 8, 9, 15, 16, 19, 23 govern this step); demo/oryn-prototype/work/F2-PRT-01-deviations.md through F2-PRT-06-deviations.md; docs/video/film2/brief.md; docs/video/film2/facts/claims.md.
STEP: F2-PRT-07. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/oryn-prototype. Branch demo/new-video (already checked out; do not switch).
SKILLS: demo-video-pipeline product surface, React. SOURCE OF TRUTH: all storyboard entries in `- section: N2 Priya's work` (S-201…S-204, 16–32 s), `N3 Watch` (S-301…S-304, 32–50 s), `N5 Learn` (S-501…S-506, 68–96 s) and `N11 Value + close` (S-1101 only, 212–218 s; S-1102 is the stage's end card) in docs/video/film2/script/storyboard.md (read each entry's `- screen:`, `- cursor:`, `- text:`, `- motion:`, `- sfx:` and `- clip:` fields; `motion` fields that read frame/scale/pan are highlights on the named anchor with the camera at 1.00, per amendment A4); docs/video/film2/mock-build-inventory-delta.md items F2-SC-06, F2-SC-07, F2-DAT-06, F2-CMP-01 and the S-201…S-204, S-301…S-304, S-501…S-506 and S-1101 rows of Part D; docs/video/film2/design-and-build-delta.md ("Agent presence, typing and state", "Highlights, not zooms", the f2-n2/n3/n5/n11 anchor rows, the privacy and verification notes); claims C-01, C-02, C-03, C-10, C-11, C-12, C-13, C-18, C-21, C-22, C-26.
INPUTS: F2-PRT-01 (committed: the film2 cut, nine clip specs, FILM2_VALUE) and F2-PRT-02…06 (committed: the conventions). Already in the repo: clips `f2-n2-work` (480 frames, filmStartFrame 480, entries S-201 f0, S-202 f120, S-203 f240, S-204 f360), `f2-n3-observe` (540, 960; S-301 f0, S-302 f120, S-303 f240, S-304 f360), `f2-n5-learn` (840, 2040; S-501 f0, S-502 f150, S-503 f240, S-504 f360, S-505 f480, S-506 f660) and `f2-n11-value` (180, 6360; S-1101 f0) registered in scripts/clips.ts, src/product/clip-specs.ts and src/product/clip-specs-film2.ts (EMPTY placeholder specs from the `definitions` table: anchors {}, moves [], actions [], pointer []) and in src/app/film-surfaces.ts as `Film2PendingSurface` (which renders null; you replace those four registrations); film/film2/f2-n2-work, f2-n3-observe, f2-n5-learn and f2-n11-value `.timeline.json` (empty events). Data you reuse (read-only unless stated): src/data/work-records.ts (`workRecord('INV-48210')`: Brightwater Industrial, PO-1031, $6,240.00 invoice and PO totals; `centsOrDash`), src/data/tracker-rows.ts (AP Exceptions Tracker rows; INV-48210 is a context row with null issue/owner/status), src/data/consent.ts (mandatory exclusions, protected fields `BANK ACCT`, `TAX ID`, `CARD`), src/data/demonstrations.ts (D1 Priya INV-48203 Mon 09:14 Brightwater; D2 Priya INV-48204 Mon 10:02 Copperline; D3 Jamal INV-48207 Tue 13:40 Harlow), src/data/simulation.ts (`SUITE_ID` SIM-AP-RECON, `SUITE_SIZE` 28, `suiteTotals()`: the APPROVED version v0.2 is 22 passed / 6 expected safe escalations / 0 failed; v0.1 fails SCN-022 and is never shown), src/data/agent-draft.ts (sections Purpose, Inputs, Actions, Rules, Outputs, Stopping points; scope Gmail, NetSuite, Google Sheets; Tier 3 boundaries; Stage 3 Supervised Assist), src/data/people.ts (Priya Nair, Jamal Carter, Marcus Webb; `PEOPLE`), src/data/film2.ts (`FILM2_VALUE`: 420 / 9 min / 63 h, 214 / 38 min / ~32 h / ~6 h review, 196/15/2/1). First-film surfaces to read for structure and visual language (do not edit their output): product/apps/GmailView.tsx + gmail-layout.ts, apps/NetSuiteView.tsx + erp-layout.ts, apps/TrackerView.tsx + tracker-layout.ts, apps/InvoiceDocument.tsx, DesktopScreen.tsx (companion, Pause observation, exclusion cues), PrivacyScreen.tsx:177-186 (mask hatch bars), DiscoveryScreen.tsx + discovery-layout.ts (demonstration cards, Workflow Candidate), PlaybookScreen.tsx, FactoryScreen.tsx, ScopeScreen.tsx, SimulatorScreen.tsx + SimTiles.tsx, ReleaseScreen.tsx, CommandScreen.tsx + command-layout.ts. Conventions to copy exactly (read these, they are the template): src/product/Film2Heal.tsx + Film2HealForm/Incident/Repair.tsx + film2-heal-model.ts/-layout.ts + film2-heal.test.tsx + film2-heal-sequence.test.tsx (PRT-06, newest), Film2Guide.tsx + film2-guide-*.ts + film2-guide.test.tsx (PRT-05), Film2Verify.tsx (PRT-04; its `Readback` uses `OrbitNode`, cyan only while running), src/product/geometry.ts (`anchored(name, rect, visible)`, `at`, `within`), src/product/clip-spec-kit.ts (`go`, `place`, `inset`), src/film/overlays.tsx (`human:label:<Name>`, `agent:cursor`, `caret:<target>`), scripts/author-product-clips.ts. A Film 2 clip surface = a pure function of the clip-local frame: `film2-<x>-layout.ts` (absolute 1280×720 anchor rectangles, essential content above y 600), `film2-<x>-model.ts` (frame constants and every string derived from fixtures), `Film2<X>.tsx` surface, registered in src/app/film-surfaces.ts, spec in clip-specs-film2.ts (`Pick<ClipSpec,...>`), timeline JSON regenerated with `bun scripts/author-product-clips.ts`. Absolute authored coordinates; inset-shadow card outlines (never a CSS border on a card with absolutely placed children); hidden anchors report `display: none` on the anchored element itself with no content drawn; entry motion = outer anchored box fixed, inner layer animates opacity (and at most a few px via `top`, never `transform`) over at most 5 to 15 frames; no scale, zoom, transform or camera anywhere.
STORYBOARD FACTS TO MATCH. Frame = (film seconds − clip start) × 30; clip starts: N2 16.0 s, N3 32.0 s, N5 68.0 s, N11 212.0 s. N2 f2-n2-work (human cursor, ink arrow labelled Priya, f0–f359; no pointer f360–f479): S-201 f0–f119 Gmail fills the frame, Priya opens the supplier message INV-48210 · Brightwater Industrial · $6,240.00, PO-1031 quoted, anchor `work-email` (cursor from the inbox row to the message, click f30 = 17.0 s, highlight from f15); S-202 f120–f239 NetSuite opens beside the email, Priya searches PO-1031 and compares the lines, both totals read $6,240.00, anchors `work-po` then `work-invoice` (clicks f150 and f210; highlight pan work-email → work-po from f120); S-203 f240–f359 Priya posts the bill in NetSuite (a person's action, click f270) and types the status into the Google Sheets AP Exceptions Tracker row for INV-48210 (click f330), anchor `work-tracker` (highlight pan work-po → work-tracker from f255); S-204 f360–f479 no cursor, nothing new happens on screen (the stage dims the product layer to 35% at 28.0 s and builds the `9 min × 420 / week = 63 hours` counter; do NOT draw the equation or counter in the product). SFX frames: whoosh-short f0, click f30, f150, f210, f270, f330 (conditional clicks), pop f360 / f375 / f390, impact-bass-2 f390. N3 f2-n3-observe (Priya's ink pointer, f0–f539, never hidden): S-301 f0–f119 the employee desktop companion, Priya clicks `observation-toggle` at f30 (33.0 s) and the indicator reads `Observation active` from f30 (absent before; opt-in is explicit), the `Pause observation` control (`pause-observation`) is visible on EVERY frame f0–f539; S-302 f120–f239 the exclusions list opens beside the work window, `Personal apps excluded` (anchor `excluded-apps`; highlight pan observation-toggle → excluded-apps from f120; names of classes only, never contents of an excluded app); S-303 f240–f359 the invoice view's `BANK ACCT` field is hatch bars from the first frame it is on screen (f240 at the latest) with the label `Masked on device`, anchor `masked-bank-account` (click-soft f270); S-304 f360–f539 the `Observed steps` list builds beside the work window, one line per second: `Opened email` f375, `Read invoice` f405, `Found PO` f435, `Compared` f465, `Posted` f495 (pops at those frames), all five held to the end, anchor `observed-steps` valid from f360, Priya's pointer moves through the five steps; whoosh-short f0, click f30, click-soft f270; the stage draws the progress rail (Watch active), not the product. N5 f2-n5-learn (Marcus's ink pointer f240–f359 and f660–f839, hidden elsewhere): S-501 f0–f149 Learn view, three demonstration cards stagger in at f30, f60, f90 (69.0, 70.0, 71.0 s): `D1 · Priya Nair · INV-48203` (Mon 09:14), `D2 · Priya Nair · INV-48204` (Mon 10:02), `D3 · Jamal Carter · INV-48207` (Tue 13:40), anchor `demonstration-cards` (the container, valid from f0, cards land inside it); S-502 f150–f239 the cards slide together and merge into one `Workflow Candidate` card, steps align, anchor `workflow-candidate` valid from f150; S-503 f240–f359 Playbook view, Marcus selects Approve (cursor from f240, click f300 = 78.0 s) and the card gains the neutral status `Approved for Guidance` ON the click, anchor `playbook-approval` (highlight from f255); S-504 f360–f479 the agent draft assembled from the playbook with sections Purpose, Inputs, Actions, Rules, Outputs, Stopping points; scope chips `Gmail` f390, `NetSuite` f420, `Google Sheets` f450 (81.0, 82.0, 83.0 s: THREE apps, never two) and the stop rule `Never guess an amount`, anchor `agent-scope` (pops f390 / f420 / f450); S-505 f480–f659 Simulator `SIM-AP-RECON` runs 28 past-invoice scenarios f480–f569 (84.0–87.0 s: the ring is cyan while running and dark after; counters progress deterministically from 0 to 28), the result row `22 passed · 6 expected safe escalations · 0 failed` appears only at f570 (87.0 s, ping), anchor `simulation-results` (typing SFX f480); S-506 f660–f839 Release view, Marcus approves Supplier Invoice Reconciler v1.0 at Supervised Assist (click f720 = 92.0 s; riser f780 = 94.0 s), the card keeps the scope (three apps) and the stop rule visible and says posting still needs its own separate Tier 3 authorization, anchor `agent-approval`; whoosh-short f0 / f150, pop f30 / f60 / f90. N11 f2-n11-value (no cursor): S-1101 f0–f179 a Value view (adapt the CommandScreen visual language, as a NEW Film 2 surface), anchors `value-view` (the view), `manual-hours` (`63` hours a week of matching, from FILM2_VALUE), `review-hours` (about `~6` hours of review) and `posted-bills-check` (`Every posted bill checked`, the readback claim, C-26); exact strings `63 hours a week of matching → ~6 hours of review` and `Every posted bill checked`, the second line landing at f120 (216.0 s, chime); whoosh-short f0, pop f60; all values readable above y 600.
PARALLELIZE (mandatory: run everything that can run concurrently with the `task` tool, one `tasks[]` batch per wave, never serialize independent work; you are the single integration owner and the only agent that runs the whole `bun run typecheck`, `bun run lint`, `bun test` and the final commit). Subagents start blank: give each the exact objective, the files it owns (no two agents edit the same file), the contract below, the frame/anchor windows it needs, the traps and banned strings, and the deliverable; they run only checks scoped to their own files (one test file or eslint on their files, seconds), never the full suite, never the capture, never any git write. WAVE 0 (you, inline, small, the shared contract): read the inputs; per clip fix the frame-constant tables (all the frames listed above), the authored rectangles (one exported rect per anchor, plus pane/card rectangles, all above y 600, no overlaps) in film2-work-layout.ts, film2-observe-layout.ts, film2-learn-layout.ts, film2-value-layout.ts and the pure model signatures and view types (`workViewAt`, `observeViewAt`, `learnViewAt`, `valueViewAt`) with the string tables derived from the fixtures in the four film2-*-model.ts files; the additive film-only fixtures in src/data/film2.ts (see TRAPS); the window table for every anchor (`healAnchorVisible` pattern). WAVE 1 (parallel, disjoint files, one agent each): (a) N2 Film2Work.tsx (Gmail message, NetSuite PO/bill, Google Sheets tracker; S-201…S-204); (b) N3 Film2Observe.tsx (companion, toggle, Pause observation, exclusions, masked invoice, Observed steps; S-301…S-304); (c) N5 Film2LearnCards.tsx (S-501…S-504: demonstration cards, Workflow Candidate, Playbook approval, agent draft and scope); (d) N5 Film2LearnRun.tsx (S-505 simulator with the cyan ring and counters, S-506 release card); (e) N11 Film2Value.tsx; (f) the four clip specs (WORK, OBSERVE, LEARN, VALUE in clip-specs-film2.ts: moves with `go()`/`place()`, pointer events, overlays, types, anchors; Priya f0–f359 and Priya f0–f539, Marcus f240–f359 and f660–f839) and the additive `timelines.test.tsx` exemption for f2-n5-learn (the simulator ring is drawn by the surface). Each of (a)–(e) is a React component taking `{ frame, view }` (plus `typed` where the clip types) and exporting nothing but its component. WAVE 2 (you): compose Film2Work/Observe/Learn/Value surfaces (`Film2<X>Surface`), register all four in film-surfaces.ts (removing their Film2PendingSurface lines; keep `Film2PendingSurface.tsx` only if still referenced, else delete it and its import), run `bun scripts/author-product-clips.ts`, fix integration defects at their producing file. WAVE 3 (parallel, read-mostly): per clip (four agents): a test file `film2-<work|observe|learn|value>.test.tsx` from the ACCEPTANCE list; one browser-verification agent per clip (or two clips each): DOM-versus-sidecar compare on every frame, named seek frames, reverse and shuffled digests and PNG hashes, light and dark theme views (give each the dev-server port you start, the scratch-file rule: it deletes its scratch files; use `bunx vite --port <p> --strictPort` as a named service and stop it at the end); one independent reviewer pass over the whole diff against F2-SC-06/07, the TRAPS and A4, defects only. Feed every defect back to the producing file's owner (or fix it yourself) and re-run the affected checks; judge visuals yourself from at least two screenshots per clip (do not rely only on the agents). WAVE 4 (you): full `bun run typecheck`, `bun run lint`, `bun test`, deviations file, ROADMAP ticks and carry-forward bullet, commit with the eval `commit` namespace.
BUILD:
1. N2 (f2-n2-work): one Film 2 work surface, a pure function of the clip-local frame, that shows Priya's real manual workflow: Gmail message → NetSuite PO comparison → bill posted → tracker updated, using the same invoice, supplier, PO and amounts as the agent runs later (INV-48210, Brightwater Industrial, PO-1031, $6,240.00, from `workRecord`; never retyped). The post and the tracker status are Priya's actions (no agent, no cyan, no authorization HUD). Declare `work-email`, `work-invoice`, `work-po`, `work-tracker`.
2. N3 (f2-n3-observe): the same work context as N2 with the companion beside it. Privacy is shown, never faked: the observation toggle turns observation on at f30; `Pause observation` is visible and valid on every frame; the exclusions list names classes only (from src/data/consent.ts: password managers, messaging apps, private windows, lock screens, banking and health sites, etc.); BANK ACCT is masked from the first frame it appears (hatch bars, no characters at all in the DOM, aria-label or title: no digits, no bank name, no placeholder number); the Observed steps list builds line by line in order with the exact strings. Declare `observation-toggle`, `excluded-apps`, `masked-bank-account`, `pause-observation`, `observed-steps`. Passive observation is never cyan (design delta).
3. N5 (f2-n5-learn): the Learn sequence in this order and never earlier: three Demonstrations (D1, D2 from Priya; D3 from Jamal) → one Workflow Candidate → Marcus's playbook approval (`Approved for Guidance`, a neutral label) → the agent draft limited to Gmail, NetSuite and Google Sheets with the stop rule → the approved 28-scenario SIM-AP-RECON run (22 passed + 6 expected safe escalations + 0 failed; the ring is cyan only f480–f569) → Marcus approves Supplier Invoice Reconciler v1.0 at Supervised Assist, separately from the playbook approval, with the scope and stop rule still visible and the line that posting needs its own separate authorization (Tier 3; authority is a person's recorded approval, never AI output, deviation 7). Declare `demonstration-cards`, `workflow-candidate`, `playbook-approval`, `agent-scope`, `simulation-results`, `agent-approval`. Compose Film 2 surfaces from the first film's visual language; do not re-skin or edit DiscoveryScreen, PlaybookScreen, FactoryScreen, ScopeScreen, SimulatorScreen or ReleaseScreen output.
4. N11 (f2-n11-value): a Film 2 value view (a new surface adapted from CommandScreen's visual language; do not edit CommandScreen): the manual-hours figure (63) and the review-hours figure (~6) from FILM2_VALUE, and `Every posted bill checked`; no traction numbers, no customers, no disclosure tag. Declare `value-view`, `manual-hours`, `review-hours`, `posted-bills-check`.
5. Pointers: each pointer is the film overlay layer's (one timeline pointer per clip). N2: `human:label:Priya` from f0, pointer visible f0–f359 and hidden from f360 (spec `pointer` event). N3: `human:label:Priya`, visible throughout. N5: `human:label:Marcus` f240–f359 and f660–f839, hidden between (pointer events). N11: no pointer events, no cursor. Moves obey the validator (travel 0 or 11–27 frames, each travelling move starts where the last ended, `place()` for hard jumps, a click needs a reducer action at its landing or `[]` for an inert click, a 5-frame click dwell, at least 7 frames before the next move) and carry NO `target` (the stage draws highlights; the film must not add hover outlines); the tests check each tip lies inside the anchor it names on the frames it is there. Typing (Priya's tracker status in S-203) uses a `types` event with `FilmTypedText`, 18 characters/s via `durationFrames` (`charsPerSecond` 28 is only the validator placeholder, F2-PRT-02-deviations). A clip spec may declare at most 10 `overlays` entries: overlay seq is 90 + index and the authoring tool's anchor-visibility events start at seq 100, so an eleventh entry collides on the same frame (PRT-06 hit this; see F2-PRT-06-deviations).
6. Every anchor named in F2-SC-06 and F2-SC-07 is declared (kebab-case, authored 1280×720 coordinates, valid on every frame the storyboard targets it as a highlight, essential content above y 600; an anchor that is off screen reports hidden). Minimum windows: work-email f0–f149, work-po and work-invoice f120–f269, work-tracker f240–f359 (the tracker may be on screen earlier), observation-toggle f0–f239, pause-observation f0–f539, excluded-apps from f120, masked-bank-account from f240, observed-steps from f360, demonstration-cards f0–f149, workflow-candidate f150–f239, playbook-approval f240–f359, agent-scope f360–f479, simulation-results f480–f659, agent-approval f660–f839, value-view and all three value anchors f0–f179 (posted-bills-check may be an empty slot until f120). Where a pointer targets an anchor its tip lies inside that rectangle on those frames.
TRAPS: Fixture wins: THREE allowed apps (Gmail, NetSuite, Google Sheets), not two. SIM-AP-RECON is the 28-scenario Learn suite (22 passed + 6 expected safe escalations + 0 failed); NEVER show SIM-AP-RECON-34 (the 34-case repair suite of N9, 28 + 6 + 0), the failing v0.1 run (21/6/1, SCN-022) or the first film's 28-case run narration; derive 22/6/0 and 28 from `suiteTotals()`/`SUITE_SIZE`, never retype. The stop rule string `Never guess an amount` is NOT in src/data/agent-draft.ts: add it as an additive film-only fixture in src/data/film2.ts (a new exported const), never edit agent-draft.ts, and record it in your deviations file. S-1101 says "no disclosure tags" while F2-SC-07 says present the review time as an illustrative estimate: resolve by showing `~6` (the tilde is the estimate marker) and no tag, and record it. Do NOT draw the N2 equation/counter, the N2 invoice chip, the N5 or N3 progress rail, the N6 `38 min` badge or the N11 stage value card in the product (the stage owns them: demo/video/stage-kit snippets type.html and end-card.html); read the stage snippets for the N11 value card (end-card.html around lines 1089-1103) and make sure your value view and the stage card do not repeat identical text in the same place: default decision (taken): the product value view carries both exact strings itself (it is the Done-when and is capture-verifiable) and the stage card is a separate overlay at KIT-05's position; record it. Never show or mention INC-0042, INC-0051, INV-48231, INV-49301–49303, Kestrel, Elena, AP-RULE-009, AP-RULE-017, handling-fee wording, `manually completed`, JOB-0118 or its 214/196/15/2/1 totals in these four clips (the value view reads the weekly 420/9 min/63 h and about 6 h only; no batch counters). Never imply an agent posted anything in N2 or N3 (Priya posts); the agent exists from N5's draft on and is never shown running in these clips except the simulator. Privacy: no value ever sits behind the mask; excluded app contents never appear; the mask is hatch bars with no characters in the DOM. The words "prototype", "mock" and "fixture" (any case, any string, aria-label, title or data attribute; image `src` paths are exempt because the folder is named oryn-prototype) must not appear in any UI. Cyan only on the N5 simulator ring f480–f569 (dark before f480 and after f569, with a text label `Running`/`Completed`, so colour is never the only cue); human cursors are ink; Approved/Approved for Guidance/Held-like marks are never cyan or a status hue; no cyan in N2, N3 or N11. No zoom, scale, transform or camera anywhere (A4). Do not edit Film2AgentDetail, Film2AgentWall, Film2Verify, Film2Guide, Film2Heal*, the agent-log panel, status.ts, `Film2VendorBill`, or the first film's Hud, NetSuiteView, DesktopScreen, PrivacyScreen, EnrollmentScreen, DiscoveryScreen, PlaybookScreen, FactoryScreen, ScopeScreen, SimulatorScreen, ReleaseScreen, CommandScreen or existing hackathon/launch specs, timelines and fixtures (byte-identical outputs; their existing suites must stay green). The first frame of an entry fade is faint by construction; keep fades 5–12 frames and settle within about 0.5 s. MOUNT: Film 2 N2/N3/N5/N11 surfaces, specs and fixture additions only (the four f2-n2/n3/n5/n11 entries in clip-specs-film2.ts, new surfaces with layout and model files, additive fixtures in src/data/film2.ts, registrations in src/app/film-surfaces.ts, the four timeline JSON files, the additive timelines.test.tsx exemption, tests for your own code).
ACCEPTANCE: F2-SC-06 Done when (work and observation follow the same workflow, privacy controls and list are visible, learning shows 22/6/0 and both approvals in order) and F2-SC-07 Done when (both values and the readback claim are readable above the caption region, no invented traction), `bun run typecheck`, `bun run lint` and `bun test` green. Add tests (one file per clip): every F2-SC-06/07 string exact with figures derived from fixtures (never hard-coded twice; the storyboard literals may appear once in an oracle table); N2 sequence (email before PO before post before tracker; totals both $6,240.00; nothing about an agent); N3 `Observation active` absent before f30 and present after, `Pause observation` on every frame, BANK ACCT masked on every frame it exists with no digit or character in its DOM, exclusions are class names only, the five steps appear at f375/f405/f435/f465/f495 in that order and stay; N5 order demonstrations → candidate → playbook approval (`Approved for Guidance` only from f300) → draft (chips at f390/f420/f450, all three apps, the stop rule) → simulation (28 scenarios; result line absent before f570, present from f570, 22 + 6 + 0 = 28 derived) → agent approval (only from f720, after the playbook approval and the simulation), never SIM-AP-RECON-34 or 21/6/1, ring cyan on exactly f480–f569; N11 both strings present, values from FILM2_VALUE, `posted-bills-check` text from f120, no traction or disclosure text; every anchor declared with kebab-case names and valid or hidden exactly as stated; pointer visible exactly on the stated windows with the right label (Priya / Marcus), ink, never cyan; banned content (INC-0042, INC-0051, INV-48231, INV-4930x, Kestrel, Elena, AP-RULE-009, AP-RULE-017, handling, JOB-0118, prototype/mock/fixture outside image src) on no frame of any of the four clips; determinism (forward, reverse and shuffled frames identical on every frame); no scale, zoom or transform; the first film's overlay, agent-cursor, desktop, privacy, discovery, simulator, release and command outputs unchanged (the existing suites). View each clip at 1280×720 and DPR 2 through /?view=film-capture&mode=film (load the timeline via window.__filmCapture.load, as in F2-PRT-02…06) and seek: N2 frames 0, 14, 15, 29, 30, 119, 120, 149, 150, 209, 210, 239, 240, 269, 270, 329, 330, 359, 360, 375, 390, 479; N3 0, 29, 30, 119, 120, 239, 240, 269, 270, 359, 360, 374, 375, 405, 435, 465, 495, 539; N5 0, 29, 30, 59, 60, 89, 90, 149, 150, 179, 239, 240, 299, 300, 359, 360, 389, 390, 419, 420, 449, 450, 479, 480, 569, 570, 659, 660, 719, 720, 779, 780, 839; N11 0, 59, 60, 119, 120, 179; plus a random-order and reverse seek (identical digests and PNG hashes); compare every sidecar anchor rectangle and the pointer with the DOM on all frames (2040 in total; the pointer is visible only in the stated windows, so its tip must match within tolerance there and the DOM must have no `data-film-cursor` element elsewhere); view the light theme and the dark theme. Do NOT run the capture (F2-CAP-01, -02, -03 and -09 do, after PRT-08). SO-P7: commit with the eval `commit` namespace (one item group per commit), tick F2-PRT-07 in the ROADMAP section 0.8 index and its checklist, append a carry-forward bullet for PRT-07 to section 0.9 (include the SFX frames and highlight windows for F2-NV-02, F2-NV-03, F2-NV-05 and F2-NV-11), write deviations to demo/oryn-prototype/work/F2-PRT-07-deviations.md, and rewrite the F2-PRT-08 prompt in this section in the same long, repo-grounded style (INPUTS with file refs, the audit table to produce, TRAPS, ACCEPTANCE, a mandatory PARALLELIZE wave plan: e.g. one auditor agent per section group N2/N3/N5, N6, N7/N8/N9, N11 and one numeric-continuity agent) as the hand-off. REPORT: item IDs, files created/changed, anchor names declared, checks run with results, frame evidence, deviations, open questions; then stop.
```

### F2-PRT-08 · Numeric and continuity audit
**Why / depends on:** F2-PRT-02…07; capture gate.
**Checklist**
- [x] Audit every Film 2 spec against claims, storyboard and fixture distributions.
- [x] Resolve defects at producing step and record evidence before capture.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.5 (SO-P1 to SO-P7) before anything else.
FIRST READ, in this order: docs/video/film2/ROADMAP.md section 0.9 (carry-forward decisions, incl. the No-zooms bullet and every F2-PRT-02 … F2-PRT-07 bullet); docs/video/film2/script/amendments.md (A1–A5); docs/video/film2/work/F2-SB-01-deviations.md; demo/oryn-prototype/work/F2-PRT-01-deviations.md through F2-PRT-07-deviations.md; docs/video/film2/brief.md; docs/video/film2/facts/claims.md.
STEP: F2-PRT-08. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/oryn-prototype. Branch demo/new-video (already checked out; do not switch).
SKILLS: demo-video-pipeline product surface. SOURCE OF TRUTH: every storyboard entry with a product clip in docs/video/film2/script/storyboard.md (N2 S-201…S-204, N3 S-301…S-304, N5 S-501…S-506, N6 S-601…S-614, N7 S-701…S-705, N8 S-801…S-803, N9 S-901…S-907, N11 S-1101); docs/video/film2/mock-build-inventory-delta.md items F2-RT-01, F2-DAT-01…06, F2-CMP-01/02 and F2-SC-01…07 with their Done when lines; docs/video/film2/facts/claims.md; the deviation files above.
INPUTS: F2-PRT-02…07 (committed). The nine Film 2 clips and their files: f2-n2-work (film2-work-model.ts/-layout.ts, Film2Work.tsx), f2-n3-observe (film2-observe-*, Film2Observe.tsx), f2-n5-learn (film2-learn-*, Film2Learn.tsx, Film2LearnCards.tsx, Film2LearnRun.tsx), f2-n6-agent-detail (film2-detail-*, Film2AgentDetail.tsx), f2-n6-agent-wall (film2-wall-*, Film2AgentWall.tsx), f2-n7-verify (film2-verify-*, Film2Verify.tsx), f2-n8-guide (film2-guide-*, Film2Guide.tsx), f2-n9-heal (film2-heal-*, Film2Heal*.tsx), f2-n11-value (film2-value-*, Film2Value.tsx), all under src/product/; specs in src/product/clip-specs-film2.ts; registrations in src/app/film-surfaces.ts; timelines film/film2/<clip>.timeline.json (regenerate with `bun scripts/author-product-clips.ts`); data src/data/film2.ts, job-0118.ts, work-records.ts, tracker-rows.ts, simulation.ts, agent-draft.ts, playbook.ts, demonstrations.ts, consent.ts; existing tests film2-*.test.tsx, film2-heal-sequence.test.tsx, timelines.test.tsx; scripts/capture-core.ts and scripts/capture.ts (the sidecar contract the capture will check); `?view=film-capture&mode=film` with `window.__filmCapture.load/seek` for browser audits.
AUDIT TABLE TO PRODUCE (write it to demo/oryn-prototype/work/F2-PRT-08-audit.md): one row per claim or invariant with columns `# | invariant | source (file:line or claim id) | clip and frames | evidence (test, DOM digest or screenshot) | result | fix or owner step`. Rows must cover at least: (1) frame-by-frame event boundaries of all nine clips against their storyboard entries and SFX frames (clip-local = (film seconds − clip start) × 30; clip starts N2 16.0, N3 32.0, N5 68.0, N6 detail 96.0, N6 wall 120.0, N7 144.0, N8 162.0, N9 176.0, N11 212.0); (2) source fixtures versus drawn strings (no retyped figure, exact status labels `Outcome Verified`, `Observed Complete — Not Verified`, `Approved for Guidance`, `Held`); (3) invoice amounts: INV-48210 $6,240.00 on N2, N3, N6 detail and N7; (4) allowed apps: three (Gmail, NetSuite, Google Sheets) everywhere; (5) 214 = 196 + 15 + 2 + 1 across the wall header, N7 tally and `FILM2_VALUE`, with INV-48213's operational hold not double counted (Held bucket 15, 16 operational holds including the not-verified one); (6) 203 generated = 189 verified + 14 held (claims ledger); (7) AP-RULE-017 fee arithmetic $4,175.00 + $38.50 = $4,213.50 on N8; (8) Learn 22/6/0 of 28 (`SIM-AP-RECON`) versus repair 28/6/0 of 34 (`SIM-AP-RECON-34`): neither mixed into the other clip; (9) JOB-0118 (INV-48210…) versus the next run (INV-49301–49303, `FILM2_NEXT_RUN`) and INC-0051; (10) agent authorization: the recorded posting authorization line (Marcus Webb, Tier 3) in N6 and the separate Tier 3 line on the N5 release card; (11) privacy: N3 mask has no characters, excluded classes only, no value behind a mask, banned words (`prototype`, `mock`, `fixture`) on no frame of any clip; (12) the detail-to-wall seam (detail f719 versus wall f0 tile 1; cross-fade only, no scale); (13) cyan: only executing agent cursors, the N7 ring f0–179, the N9 ring f435–524 and the N5 ring f480–569; (14) no zoom/scale/transform anywhere (A4/A5); (15) timeline contract: validator clean, click landings inside named rects, pointer windows, anchors hidden exactly when off screen, reverse and shuffled seeks identical on all 5,100 frames (480+540+840+720+720+540+420+660+180); (16) required camera/highlight anchors named in every storyboard `- motion:` field exist and are valid on the stated windows.
PARALLELIZE (mandatory: use the `task` tool, one `tasks[]` batch per wave, never serialize independent work; you are the single integration owner and the only agent that runs the whole `bun run typecheck`, `bun run lint`, `bun test` and the final commit; subagents start blank, own disjoint files, run only scoped checks and never write git). WAVE 0 (you, inline): read the inputs, build the empty audit-table skeleton with the 16 rows above, and write the shared context (banned strings, clip start table, invariants, scoped-check rules). WAVE 1 (parallel auditors, read-only unless a defect is assigned to them; each writes its section to work/F2-PRT-08-audit-<group>.md and returns defects with file, line, frames and proposed fix): (a) N2/N3/N5 auditor (rows 1–4, 8, 10, 11, 13, 14, 16); (b) N6 detail + wall auditor (rows 1–4, 5, 10, 12, 13); (c) N7/N8/N9 auditor (rows 1–3, 5–7, 9, 13); (d) N11 auditor plus the claims/figures cross-check of every number on screen against facts/claims.md (rows 1, 5, 6, 14, 16); (e) numeric-continuity auditor: scripts the arithmetic and string checks over src/data and the clip models (214 = 196 + 15 + 2 + 1, 203 = 189 + 14, 420 × 9 min = 63 h, 28 = 22 + 6, 34 = 28 + 6, 63 → ~6) and greps every surface for banned words and retyped literals (rows 2, 5, 6, 8, 9, 11); (f) timeline-contract auditor: authors the timelines, validates all nine with `validateTimeline`, confirms pointer windows, click landings, overlay counts (at most 10 per spec) and that regenerated JSON is byte-identical to the committed files (row 15). WAVE 2 (you): merge the sections into the audit table, triage defects, and feed each to its producing file (fix at the producing step's files, never by editing a fixture to force agreement); where a defect needs a recapture note it in the audit table's `fix or owner step` column. If defects touch different files, run the fixes as one parallel batch with disjoint file ownership. WAVE 3 (parallel, read-mostly): a browser-verification agent per two clips (use `bunx vite --port <p> --strictPort` as a named service, a distinct port each, stop it at the end; DOM-versus-sidecar compare on every frame, forward/reverse/shuffled digests and PNG hashes, light and dark views; repeat-capture N2 f82 ten times in each of two fresh pages to re-measure the PNG hash flake recorded in section 0.9 and F2-PRT-07-deviations.md: the decision is to record it and hand F2-CAP-01 a settle-before-screenshot rule, so fix its cause here only if one is found within a few minutes; split the browser agents so every clip has a light and a dark pass and no two agents share a port or a scratch file; run the audit agents of WAVE 1 and the reviewer prompt drafts concurrently with the WAVE 0 skeleton where their inputs do not depend on it) and one independent reviewer over the whole diff. WAVE 4 (you): full `bun run typecheck`, `bun run lint`, `bun test`, update the audit table verdicts, tick F2-PRT-08 in the ROADMAP index and checklist, append a section 0.9 carry-forward bullet (capture gate status, documented recaptures, remaining blockers), write demo/oryn-prototype/work/F2-PRT-08-deviations.md, and commit with the eval `commit` namespace (one item group per commit).
TRAPS: Never change established fixtures to force agreement; fix the producing surface, model or spec. Never run the capture (F2-CAP-01…09 do, after this step). Do not edit finished Film 2 surfaces except to fix an audited defect at its producing file, and then re-run that clip's tests and browser digest. Old hackathon and launch specs, timelines and fixtures stay byte-identical. Wall tile 1 is the only non-cyan cursor; the sidecar pointer is hidden on every wall frame. INV-48213's wall tile must never show `Observed Complete — Not Verified`. The words `prototype`, `mock`, `fixture` never appear in any UI string, aria-label or title. Decided in F2-PRT-07 (do not reopen): N2 invoice and PO cards use skeleton line bars because no fixture states INV-48210 line items; `Workflow Candidate` text first appears at f180 although its anchor is valid from f150; the pointer is alpha 0 on the first frame of each visible window (the sidecar reports it visible); dark theme is verified by a wrapper `data-theme` override because the timelines resolve to light; `SCN-022` is an ordinary tile in the approved v0.2 run.
MOUNT: Film 2 corrections and audit evidence only (src/product/film2-*, Film2*.tsx, clip-specs-film2.ts, src/data/film2.ts additions, film/film2 timelines, tests for corrected code, demo/oryn-prototype/work/F2-PRT-08-*.md).
ACCEPTANCE: every named item Done when (F2-SC-01…07, F2-DAT-01…06, F2-CMP-01/02, F2-RT-01) and the relevant SO-P checks pass; the audit table has no `open` row; `bun run typecheck`, `bun run lint` and `bun test` green; no unresolved data or continuity defects. REPORT: the audit table (condensed), fixes by file, checks run with results, frame evidence, recapture list, remaining blockers; then stop.
```

## Capture protocol

Each capture prompt below uses `demo/oryn-prototype` as working directory and inherits this protocol. Run its exact command. Then run `ffprobe -v error -select_streams v:0 -count_frames -show_entries stream=width,height,r_frame_rate,nb_read_frames -of default=noprint_wrappers=1 ../video/clips/film2/<id>.mp4` and probe streams to confirm no audio. Require 2560×1440, 30 fps, exact listed frame count and duration; compare sidecar identity, `frameCount`, `durationSeconds`, per-frame cursor and named anchor rectangles to `scripts/capture-core.ts`. Inspect first, last, event boundaries and representative actions; required anchors are the exact targets in the locked entries, not invented names. Record geometry, privacy, cyan and text checks. Fix the producer and recapture on any failure. Outputs are `demo/video/clips/film2/<id>.mp4` and `.json`.

**Wave prompt.** F2-CAP-01…09 may run as one parallel wave from a single session: use `docs/video/film2/work/F2-CAP-wave-prompt.md` (it inherits this protocol and each step's TRAPS and ACCEPTANCE below; the per-step prompts stay valid for running a single clip).

### F2-CAP-01 · Priya's work capture
**Why / depends on:** F2-PRT-08.
**Checklist**
- [x] Capture and verify 480 frames, sidecar and work anchors.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-CAP-01. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/oryn-prototype.
SKILLS: demo-video-pipeline capture contract. SOURCE OF TRUTH: section N2 Priya's work S-201…, 16–32; F2-SC-06, F2-RT-01 and capture protocol above.
INPUTS: F2-PRT-08. BUILD:
1. Run `bun run scripts/capture.ts --cut film2 --clip f2-n2-work`.
2. Run the capture protocol ffprobe and frame/sidecar checks, including email, invoice, PO and tracker target anchors; expect 480 frames / 16 s.
TRAPS: Do not fabricate amounts or capture disclosure tags. MOUNT: clip pair in demo/video/clips/film2/.
ACCEPTANCE: Silent 2560×1440 30 fps pair, exact frame count and target anchors, matching storyboard. REPORT: paths, probe, frame checks and deviations.
```

### F2-CAP-02 · Observation capture
**Why / depends on:** F2-PRT-08.
**Checklist**
- [x] Capture and verify 540 frames, privacy and observed-step anchors.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-CAP-02. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/oryn-prototype.
SKILLS: demo-video-pipeline capture contract. SOURCE OF TRUTH: section N3 Watch S-301…, 32–50; F2-SC-06, F2-RT-01 and capture protocol above.
INPUTS: F2-PRT-08. BUILD:
1. Run `bun run scripts/capture.ts --cut film2 --clip f2-n3-observe`.
2. Run ffprobe and capture protocol checks; expect 540 frames / 18 s. Inspect opt-in, exclusion, mask, pause and observed-step target anchors, with no private value behind the mask.
TRAPS: Consent precedes observation. MOUNT: clip pair in demo/video/clips/film2/.
ACCEPTANCE: Silent 2560×1440 30 fps pair, exact count, anchored actions and privacy. REPORT: paths, probe, checks and deviations.
```

### F2-CAP-03 · Learn capture
**Why / depends on:** F2-PRT-08.
**Checklist**
- [x] Capture and verify 840 frames, approval and simulation anchors.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-CAP-03. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/oryn-prototype.
SKILLS: demo-video-pipeline capture contract. SOURCE OF TRUTH: section N5 Learn S-501…, 68–96; F2-RT-01, F2-DAT-02 and capture protocol.
INPUTS: F2-PRT-08. BUILD:
1. Run `bun run scripts/capture.ts --cut film2 --clip f2-n5-learn`.
2. Run ffprobe and protocol checks; expect 840 frames / 28 s. Inspect three demonstrations, playbook, approval, Gmail/NetSuite/Google Sheets scope and 22/6/0 simulation target anchors.
TRAPS: No 34-case repair result in Learn. MOUNT: clip pair in demo/video/clips/film2/.
ACCEPTANCE: Silent 2560×1440 30 fps pair and exact count, strings and anchors. REPORT: paths, probe, checks and deviations.
```

### F2-CAP-04 · Agent detail capture
**Why / depends on:** F2-PRT-08.
**Checklist**
- [x] Capture and verify 720 frames, agent action and final seam state.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-CAP-04. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/oryn-prototype.
SKILLS: demo-video-pipeline capture contract. SOURCE OF TRUTH: section N6 Run S-601…, 96–120; F2-SC-01, F2-CMP-01/02 and capture protocol.
INPUTS: F2-PRT-08. BUILD:
1. Run `bun run scripts/capture.ts --cut film2 --clip f2-n6-agent-detail`.
2. Run ffprobe and protocol checks; expect 720 frames / 24 s. Inspect INV-48210, PO-1031, $6,240.00, authorization, agent cursor and log anchors; retain frame 719 for CAP-05 seam comparison.
TRAPS: Submit needs prior authorization; completion is not verification. MOUNT: clip pair in demo/video/clips/film2/.
ACCEPTANCE: Silent 2560×1440 30 fps pair, exact count and anchors, reproducible final state. REPORT: paths, probe, checks and deviations.
```

### F2-CAP-05 · Agent wall capture
**Why / depends on:** F2-PRT-08; seam comparison uses F2-CAP-04.
**Checklist**
- [x] Capture and verify 720 frames, counters and detail-to-wall seam.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-CAP-05. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/oryn-prototype.
SKILLS: demo-video-pipeline capture contract. SOURCE OF TRUTH: section N6 Run S-601…, 120–144; F2-SC-02, F2-STG-04 and capture protocol.
INPUTS: F2-PRT-08, F2-CAP-04. BUILD:
1. Run `bun run scripts/capture.ts --cut film2 --clip f2-n6-agent-wall`.
2. Run ffprobe and protocol checks; expect 720 frames / 24 s. Inspect 12 windows, INV-48219 hold, header/counter/tile target anchors and final 214 processed.
3. Compare tile 1 frame 0 with detail frame 719 for identical INV-48210, cursor and outline state; fix producer and recapture both if needed.
TRAPS: Counter categories must not double-count INV-48213. MOUNT: clip pair in demo/video/clips/film2/.
ACCEPTANCE: Silent 2560×1440 30 fps pair, exact count, anchors and documented seam. REPORT: paths, probe, seam evidence and deviations.
```

### F2-CAP-06 · Verification capture
**Why / depends on:** F2-PRT-08.
**Checklist**
- [x] Capture and verify 540 frames, readback and tally.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-CAP-06. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/oryn-prototype.
SKILLS: demo-video-pipeline capture contract. SOURCE OF TRUTH: section N7 Check S-701…, 144–162; F2-SC-03, F2-DAT-03 and capture protocol.
INPUTS: F2-PRT-08. BUILD:
1. Run `bun run scripts/capture.ts --cut film2 --clip f2-n7-verify`.
2. Run ffprobe and protocol checks; expect 540 frames / 18 s. Inspect bill and payment schedule PAY-1207, INV-48213 no bill, notification, status and 196/15/2/1 tally anchors.
TRAPS: Operational hold does not add a fifth tally bucket. MOUNT: clip pair in demo/video/clips/film2/.
ACCEPTANCE: Silent 2560×1440 30 fps pair, exact count, statuses and evidence anchors. REPORT: paths, probe, checks and deviations.
```

### F2-CAP-07 · Guidance capture
**Why / depends on:** F2-PRT-08.
**Checklist**
- [x] Capture and verify 420 frames, fee guidance and HUD anchors.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-CAP-07. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/oryn-prototype.
SKILLS: demo-video-pipeline capture contract. SOURCE OF TRUTH: section N8 Guide S-801…, 162–176; F2-SC-04, C-14, deviations 1/9 and capture protocol.
INPUTS: F2-PRT-08. BUILD:
1. Run `bun run scripts/capture.ts --cut film2 --clip f2-n8-guide`.
2. Run ffprobe and protocol checks; expect 420 frames / 14 s. Inspect Sofia, INV-48231, AP-RULE-017, approved $38.50 handling fee and HUD/fee anchors.
TRAPS: Do not show a hold or AP-RULE-009 for this case. MOUNT: clip pair in demo/video/clips/film2/.
ACCEPTANCE: Silent 2560×1440 30 fps pair with exact count and correct guidance. REPORT: paths, probe, checks and deviations.
```

### F2-CAP-08 · Repair capture
**Why / depends on:** F2-PRT-08.
**Checklist**
- [x] Capture and verify 660 frames, stopped state and repair sequence.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-CAP-08. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/oryn-prototype.
SKILLS: demo-video-pipeline capture contract. SOURCE OF TRUTH: section N9 Fix S-901…, 176–198; F2-SC-05, F2-DAT-04 and capture protocol.
INPUTS: F2-PRT-08. BUILD:
1. Run `bun run scripts/capture.ts --cut film2 --clip f2-n9-heal`.
2. Run ffprobe and protocol checks; expect 660 frames / 22 s. Inspect next-run INV-49301–49303, field change, stop/no post, INC-0051, REP-0051-1, 28/6/0 regression, Marcus approval and target anchors.
TRAPS: Do not assign incident invoices to JOB-0118. MOUNT: clip pair in demo/video/clips/film2/.
ACCEPTANCE: Silent 2560×1440 30 fps pair, exact count, states and anchors. REPORT: paths, probe, checks and deviations.
```

### F2-CAP-09 · Value capture
**Why / depends on:** F2-PRT-08.
**Checklist**
- [x] Capture and verify 180 frames and value anchors.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-CAP-09. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/oryn-prototype.
SKILLS: demo-video-pipeline capture contract. SOURCE OF TRUTH: section N11 Value + close S-1101…, 212–218; F2-SC-07, F2-DAT-06 and capture protocol.
INPUTS: F2-PRT-08. BUILD:
1. Run `bun run scripts/capture.ts --cut film2 --clip f2-n11-value`.
2. Run ffprobe and protocol checks; expect 180 frames / 6 s. Inspect value metrics and named target anchors; end card from 218–224 belongs to stage, not this clip.
TRAPS: No invented measured savings or disclosure tag. MOUNT: clip pair in demo/video/clips/film2/.
ACCEPTANCE: Silent 2560×1440 30 fps pair with exact count and claims. REPORT: paths, probe, checks and deviations.
```

### F2-FTG-01 · Bob footage ingest
**Why / depends on:** F2-SB-02; S04 is not skipped.
**Checklist**
- [x] Select authentic excerpts and retain approved redactions; log in-points and speed.
- [x] Verify footage, rights and absence of excluded remark.
- Accepted 2026-12-06 with owner-approved redaction of banned words (opaque tracked boxes); frames reviewed at source resolution; see section 0.9 for the fixed S-1003 crop and the NV-10 delivery-resolution check.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-FTG-01. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo.
SKILLS: demo-video-pipeline S04, media-use. SOURCE OF TRUTH: section N10 Built with IBM Bob S-1001…, 198–212; C-19, deviation 6, demo/video/footage/bob-review-notes.md, F2-STG-07.
INPUTS: F2-SB-02, demo/video/footage/bob-code.mov and bob-review.mov. BUILD:
1. Apply unanswered S04 grill questions; no presenter shoot. Inspect the authorized sources and their notes. Select authentic real-time source excerpts fitting the locked scene; retain original recordings unchanged.
2. Copy selected excerpts into demo/video/film2/assets/footage/; log source names, exact in/out points, duration, hashes, speed treatment and redactions in work/F2-FTG-01-deviations.md. If footage is sped up in the middle at 16× or 10×, explicitly label that treatment in the Bob frame as C-19 requires.
3. Exclude the incorrect “28, not 34” remark span and preserve every redaction and privacy limitation in bob-review-notes.md; inspect start/middle/end of each selected excerpt and probe the result.
TRAPS: Bob's build clip shows checking a finished build, not a code change; never claim film2 additions as Bob's work. MOUNT: film2/assets/footage/ and work records only.
ACCEPTANCE: Real selected footage, manifest, exact exclusion and redaction evidence, no unauthorized content. REPORT: selections, source times, speed, probes, privacy checks and questions.
```

## Stage-kit protocol

All kit steps are additive in `demo/video/stage-kit/` and use `oryn-stage-kit-step`; **paths in this prompt override the skill's** old roadmap and film project paths. Read the kit README and applicable existing deviation registers. Search the HyperFrames registry before hand-building effects. Author reusable snippet blocks and helpers, not nested timelines; consumer appends helpers to its one paused timeline. Build a disposable kit-owned harness using `harness/build-harness.mjs --gsap <local gsap.min.js>` or the relevant specialized existing builder. Use real `sync.mjs` in the harness, inspect forward/reverse/random seeks and first/middle/last plus transition midpoint snapshots, run lint and `check --json`, and test sync with `node --test demo/video/stage-kit/sync.test.mjs`. Dry-run `node demo/video/stage-kit/sync.mjs --target demo/video/film2 --dry-run` only when the project exists; never overwrite collisions. Retain notes/deviations, remove disposable harness only after evidence is retained. Do not alter old kit behavior.

### F2-KIT-01 · Large captions
**Why / depends on:** F2-SB-02; F2-STG-02.
**Checklist**
- [x] Build additive caption style and harness.
- [x] Check two-line legibility, safe area and phone-size preview.
- Accepted 2026-12-06 on the standalone harness (caption fit, holds); phone-size preview and HyperFrames lint/check happen in F2-NV-00/F2-QA-01 (section 0.9).
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-KIT-01. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo.
SKILLS: oryn-stage-kit-step, hyperframes captions, registry; paths in this prompt override the skill's. SOURCE OF TRUTH: all sections 0–224, F2-STG-02, tokens/tokens.json and design-and-build-delta.md.
INPUTS: F2-SB-02 and existing stage kit. BUILD:
1. Apply S05 grill only where brief is unanswered. Add Film 2 caption style: IBM Plex Mono 600, 27 px authored, 1.25 line height, max two lines, white on ink, x128–1152, bottom y688; keep essential content above y600.
2. Follow stage-kit protocol, including disposable harness, sync, seek QA, snapshots and a 360 px-wide phone readability check. Preserve silence behavior and old caption style.
TRAPS: Do not rely on remote fonts or scale captions below 40 px delivery. MOUNT: additive stage-kit snippet and harness only.
ACCEPTANCE: F2-STG-02 Done when, legible two-line and phone checks, no overlap, protocol checks pass. REPORT: source, sync/check results, snapshots, deviations and questions.
```

### F2-KIT-02 · Progress rail
**Why / depends on:** F2-SB-02; F2-STG-01.
**Checklist**
- [x] Build six-step rail and state harness.
- [x] Check N3 and N5–N9 visibility and semantic states.
- Accepted 2026-12-06: rail geometry, states and enter/exit pass in Chromium; scene integration checks in F2-NV steps.
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-KIT-02. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo.
SKILLS: oryn-stage-kit-step, hyperframes, registry; paths in this prompt override the skill's. SOURCE OF TRUTH: sections N3, N5–N9; F2-STG-01, tokens/tokens.json and design-and-build-delta.md.
INPUTS: F2-SB-02 and existing stage kit. BUILD:
1. Add centered rail y16–44 with Watch · Learn · Run · Check · Guide · Fix, IBM Plex Mono 500 13 px; active ink/white, done check, future hairline. Show only N3 and N5–N9.
2. Follow stage-kit protocol and verify every active/done/future state, seeks, collisions and caption clearance.
TRAPS: No rail in N1, N2, N4, N10 or N11. MOUNT: additive kit snippet and harness only.
ACCEPTANCE: F2-STG-01 Done when and protocol checks pass. REPORT: source, sync/check results, snapshots and deviations.
```

### F2-KIT-03 · Architecture diagram
**Why / depends on:** F2-SB-02; F2-STG-03.
**Checklist**
- [x] Build four-node diagram from supported architecture.
- [x] Check all labels, reading holds and seek states.
- Accepted 2026-12-06: seek states 50/54/58/62/67.9 pass; settled and intermediate stills inspected (copy uses "through", straight apostrophe).
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-KIT-03. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo.
SKILLS: oryn-stage-kit-step, hyperframes, registry; paths in this prompt override the skill's. SOURCE OF TRUTH: section N4 How it works S-401…, 50–68; F2-STG-03, C-17, docs/architecture/cloud-inference.md and existing demo/video/stage-kit/snippets/diagrams.html.
INPUTS: F2-SB-02 and existing stage kit. BUILD:
1. Add four nodes Laptop → Oryn → People → Your apps; capture, exclusions and masking remain on device; cloud AI via Oryn gateway; humans approve; system-of-record checks establish result.
2. Follow stage-kit protocol; inspect timing, exact truth boundaries and no text collision at all intermediate states.
TRAPS: Product design is not a claim of deployed cloud service; AI output has no authority. MOUNT: additive diagram snippet and harness only.
ACCEPTANCE: F2-STG-03 Done when, supported labels, reading holds and protocol checks. REPORT: source, sync/check results, snapshots and questions.
```

### F2-KIT-04 · Detail-to-wall transition
**Why / depends on:** F2-SB-02; F2-STG-04.
**Checklist**
- [x] Build transition and counter overlay primitives.
- [x] Inspect seekable midpoint, seam and counter states in harness.
- Accepted 2026-12-06 on stand-in geometry. Amended 2026-12-06 (A5): no zoom, so the detail-to-wall handoff is a cross-fade; `kitFilm2DetailToWallFade` and `harness/film2-kit04-fade-harness.html` were added additively (the scale helper `kitFilm2DetailToWall` is kept but unused). The real detail f719 vs wall f0 tile-1 pixel match is still a mandatory F2-CAP-05/F2-NV-06 gate (section 0.9).
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-KIT-04. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo.
SKILLS: oryn-stage-kit-step, hyperframes, registry; paths in this prompt override the skill's. SOURCE OF TRUTH: section N6 Run S-601…, 96–144; F2-STG-04, F2-SC-01/02 and C-23.
INPUTS: F2-SB-02; actual CAP-04/05 clips may arrive later. BUILD:
1. Add seek-safe helper scaling the outgoing detail window into tile 1 at 120 s and an editable JOB-0118 processed/verified/held/escalated counter overlay. Preserve outgoing-scene transition ownership and do not animate the world wrapper itself.
2. Test in a disposable harness using deterministic representative surfaces; later integration must verify actual detail frame 719 against wall tile 1 frame 0. Follow stage-kit protocol, inspect overlap midpoint, no blank frame, caption and rail clearance.
TRAPS: Never invent final counts or hide an unmatched actual seam. MOUNT: additive transition/helper snippet and harness only.
ACCEPTANCE: F2-STG-04 Done when, seek-safe transition and protocol checks; actual capture seam is a CAP-05/NV-06 gate. REPORT: helper API, snapshots, checks and questions.
```

### F2-KIT-05 · Hook, value and end card
**Why / depends on:** F2-SB-02; F2-STG-05/06.
**Checklist**
- [x] Build kinetic hook, value card and end card variants.
- [x] Verify claims, typography and six-second close hold.
- Accepted 2026-12-06 on the harness with the A1-amended N1 timings; end-card integration and Bob-frame compatibility are F2-NV-11/F2-NV-10 gates (section 0.9).
**Prompt**
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-KIT-05. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo.
SKILLS: oryn-stage-kit-step, hyperframes, registry; paths in this prompt override the skill's. SOURCE OF TRUTH: section N1 Hook S-101…, 0–16 and N11 Value + close S-1101…, 212–224; F2-STG-05/06, C-01/03/10/20/25/27 and deviations.
INPUTS: F2-SB-02 and existing kit. BUILD:
1. Add hook kinetic type and montage slots for three actual N6/N7 clip offsets; problem refers to Priya and her team, definition resolves by 16 s.
2. Add value card showing 63 hours of matching versus approximately 6 hours of review, plus editable Oryn mark, tagline and https://github.com/Harikeshav-R/Oryn end card held 218–224.
3. Follow stage-kit protocol; inspect text settling and at least 0.3 s per word, montage transitions, caption clearance and final hold. Preserve existing kit behavior.
TRAPS: Never claim Priya alone handles all 420 invoices or use fabricated footage. MOUNT: additive kit snippets and harness only.
ACCEPTANCE: F2-STG-05/06 Done when and protocol checks; real flash offsets are verified at NV-01. REPORT: sources, checks, snapshots, deviations and questions.
```

# Part 2 · Scenes, sound, narration, QA and submission

### F2-VO-01 · Generate AI scratch narration
**Why / depends on:** F2-SB-02 locks the words before scratch voice times the picture.
**Checklist**
- [x] Generate and measure each voiced entry; report overlong sentences before scenes.
- [x] Preserve the approved voice choice, source clips and timing report.
- Accepted 2026-12-06: 52 clips, no fit conflicts after A1/A2; human listening approval is still owed by the owner (section 0.9).
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-VO-01. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo. SKILLS: SO-O1, demo-video-pipeline and hyperframes-ai-voice-variant. SOURCE OF TRUTH: docs/video/film2/script/storyboard.md, brief.md and facts/claims.md. INPUTS: F2-SB-02 locked storyboard and demo/video/hackathon-ai-voice/ assets and metadata.
BUILD:
1. Search the existing AI-voice project's assets and metadata for its Kokoro voice ID; if not recorded use the approved fallback am_michael. Record the evidence and choice. Use local Kokoro; preserve exact approved words and punctuation.
2. Generate sentence clips for each voiced S-ID under demo/video/film2/assets/voice-ai/<S-ID>.wav. Keep a manifest of sentence text, entry time, voice, sample format and measured duration. Silent entries get no fabricated speech.
3. Compare each clip's measured duration against its entry; report every sentence that cannot fit at speed no greater than 1.15× as an amendment candidate before scene production. Do not silently alter words or boundaries; route amendments through script/amendments.md and owner approval.
TRAPS: no invented voice ID, glossary terms in narration, or unsupported claims. Scratch speed is not permission to stretch owner speech.
MOUNT: retain entry-aligned scratch assets for F2-NV-00; no final mix.
ACCEPTANCE: every voiced entry has an intelligible clip and duration record, and all fit conflicts are surfaced.
Done when: clips, manifest, timing report and deviations exist; any amendment requiring approval is unresolved visibly, not hidden.
REPORT: chosen voice and evidence, paths, measurements, conflicts and next gate; stop.
```

### F2-NV-00 · Scaffold Film 2
**Why / depends on:** F2-KIT-01–05 supply the stage kit; F2-VO-01 supplies timing scratch.
**Checklist**
- [x] Create the 224-second project, kit sync, script link and scratch voice mounts.
- [x] Verify eleven absolute scene slots and local assets.
- Accepted 2026-12-06: scaffold, lint/check, preview, snapshots and static audit pass; no finished picture claimed. Register: `demo/video/film2/work/F2-NV-00-deviations.md`.

**Wave prompt.** For the parallelized session use `docs/video/film2/work/F2-NV-00-prompt.md` (it inherits the prompt below, adds the wave plan, traps and verification; the prompt below stays valid for a single-agent run).
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-NV-00. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo. SKILLS: SO-O1 and oryn-hk-scene-step; paths in this prompt override the skill's. SOURCE OF TRUTH: docs/video/film2/ROADMAP.md sections 0.3–0.4, script/storyboard.md, design-and-build-delta.md. INPUTS: F2-KIT-01–05, F2-VO-01, demo/video/stage-kit/README.md and demo/video/hackathon/package.json.
BUILD:
1. Scaffold demo/video/film2/ without modifying the old project. Copy the HyperFrames 0.9.85 scripts from demo/video/hackathon/package.json; create assets/, compositions/, audio/ and work/. Create script symlink → ../../../docs/video/film2/script. Sync the kit with node demo/video/stage-kit/sync.mjs --target demo/video/film2; stop on collisions.
2. Set root index.html to 1920×1080, 30 fps, data-duration="224"; author at 1280×720. Create non-obscuring hosts for n01-hook 0/16, n02-work 16/16, n03-watch 32/18, n04-how 50/18, n05-learn 68/28, n06-run 96/48, n07-check 144/18, n08-guide 162/14, n09-fix 176/22, n10-bob 198/14 and n11-close 212/12. Match host, composition root and registered timeline IDs; one paused timeline per scene, no nested scene timelines.
3. Mount F2-VO-01 clips at their approved entry starts on scratch-only audio lanes for timing; leave distinct switchable caption and final audio lanes. Keep assets local and reserve the Film 2 caption strip. Do not claim a finished picture.
TRAPS: preserve old cuts; no external asset URLs, invented media or duplicate narration.
MOUNT: demo/video/film2/index.html; absolute slots above, root 0–224.
ACCEPTANCE: kit and licensed fonts load; script link resolves; scratch narration and all slots are inspectable without covering completed scenes.
Done when: scaffold, symlink, sync manifest, slots and notes exist; missing prerequisites are identified.
REPORT: paths, host IDs, timing, scratch and sync details, checks and deviations; stop.
```

### F2-NV-01 · Hook
**Why / depends on:** F2-NV-00 and F2-CAP-04, F2-CAP-05, F2-CAP-06 supply the reused flash sources.
**Checklist**
- [x] Build and inspect N1 and its incoming/outgoing transitions.
- [x] Confirm source offsets, text holds and caption-safe framing.

**Wave prompt.** Run F2-NV-01…11 as one parallel wave with `docs/video/film2/work/F2-NV-wave-prompt.md` (it inherits the per-step prompts below, adds the shared Wave 0 prerequisites, the one-batch scene fan-out, isolation, verification and the commit plan). The per-step prompts stay valid for a single-scene run.
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-NV-01. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1 and oryn-hk-scene-step; paths in this prompt override the skill's. SOURCE OF TRUTH: all entries with - section: N1 Hook (S-101 onward), claims ledger, tokens and F2-STG-05. INPUTS: F2-NV-00, f2-n6-agent-detail, f2-n6-agent-wall and f2-n7-verify MP4/JSON pairs.
BUILD:
1. Copy required source pairs into project-local assets; use the storyboard's clip-local frames and sidecar anchors to mount each source again at the specified media offset. Build the dark kinetic hook and its three genuine agent, wall and verification flashes; do not fabricate state.
2. Use F2-STG-05, approved mark, entry timing and incoming transition; implement the outgoing transition into N2 as specified. Keep necessary UI above authored y600 and caption overlay fixed outside the camera world. Retain ≥0.3 s per settled on-screen word where specified.
TRAPS: 420 is the team's volume, not Priya's alone; no implied production usage, invented status or second product cursor.
MOUNT: compositions/n01-hook.html, id n01-hook, root slot 0–16; clips silent.
ACCEPTANCE: all N1 entries, offsets and seam frames match storyboard; first frame and definition are legible.
Done when: seek-safe scene, transition and deviation notes exist; inspect first/last and transition midpoint.
REPORT: source offsets, anchors, checks and deviations; stop.
```

### F2-NV-02 · Priya's work
**Why / depends on:** F2-NV-00 and F2-CAP-01.
**Checklist**
- [x] Build N2 from the captured work clip and verify counter and seams.
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-NV-02. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1 and oryn-hk-scene-step; paths in this prompt override the skill's. SOURCE OF TRUTH: all entries with - section: N2 Priya's work (S-201 onward), C-01–C-03 and F2-DAT-06. INPUTS: F2-NV-00, f2-n2-work MP4/JSON and F2-CAP-01.
BUILD:
1. Mount the silent capture using each entry's clip-local frames, named sidecar anchors, cursor and camera moves; retain the documented email, purchase order comparison and tracker continuity.
2. Add the storyboard counter and transitions, with the outgoing handoff to N3; keep essential UI above authored y600, captions viewport-fixed and rail hidden.
TRAPS: no invented action, values or duplicated cursor; retain reading holds.
MOUNT: compositions/n02-work.html, id n02-work, 16–32.
ACCEPTANCE: exact storyboard entries, source frames, counter and transition are legible and seek-safe.
Done when: scene and deviations exist; inspect first/last, action beats and transition midpoint.
REPORT: offsets, anchors, checks and deviations; stop.
```

### F2-NV-03 · Watch
**Why / depends on:** F2-NV-00 and F2-CAP-02.
**Checklist**
- [x] Build N3 with consent, privacy and observed-step continuity.
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-NV-03. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1 and oryn-hk-scene-step; paths in this prompt override the skill's. SOURCE OF TRUTH: all entries with - section: N3 Watch (S-301 onward), C-18, F2-SC-06 and F2-STG-01. INPUTS: F2-NV-00 and f2-n3-observe MP4/JSON from F2-CAP-02.
BUILD:
1. Use storyboard clip-local frames and sidecar anchors to frame opt-in observation, exclusions, on-device masking, pause and the growing observed-steps list in order.
2. Mount the Watch-active rail with correct future states; preserve caption-safe framing and storyboard in/out transitions to N4.
TRAPS: no recoverable sensitive values under a mask, implied cloud capture of protected fields or invented product motion.
MOUNT: compositions/n03-watch.html, id n03-watch, 32–50.
ACCEPTANCE: every beat is visible and legible; rail and sidecar frames are correct.
Done when: scene, seam inspection and deviations are recorded.
REPORT: anchors, offsets, checks and privacy findings; stop.
```

### F2-NV-04 · How it works
**Why / depends on:** F2-NV-00 and F2-KIT-03.
**Checklist**
- [x] Build the four-node architecture diagram and truth-check its labels.
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-NV-04. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1 and oryn-hk-scene-step; paths in this prompt override the skill's. SOURCE OF TRUTH: all entries with - section: N4 How it works (S-401 onward), C-17 and F2-STG-03. INPUTS: F2-NV-00, F2-KIT-03 and docs/architecture/cloud-inference.md.
BUILD:
1. Copy the relevant diagram kit primitives into the scene's single paused timeline. Build the storyboard's Laptop → Oryn → People → Your apps progression with local exclusions/masking, governed cloud inference, human approval and independent readback.
2. Use storyboard transitions in and out; hide rail and keep labels above caption-safe y600. Inspect settled holds and all connector states.
TRAPS: model suggestions hold no authority; never imply a deployed service or that cloud inference stays on device.
MOUNT: compositions/n04-how.html, id n04-how, 50–68.
ACCEPTANCE: labels and sequence match C-17; no gaps, cropped text or misleading connections.
Done when: scene and diagram state/seam inspection are documented.
REPORT: diagram states, sources, checks and deviations; stop.
```

### F2-NV-05 · Learn
**Why / depends on:** F2-NV-00 and F2-CAP-03.
**Checklist**
- [x] Build N5 and verify demonstrations, simulation and approval sequence.
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-NV-05. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1 and oryn-hk-scene-step; paths in this prompt override the skill's. SOURCE OF TRUTH: all entries with - section: N5 Learn (S-501 onward), C-11, C-12, C-22 and F2-STG-01. INPUTS: F2-NV-00 and f2-n5-learn MP4/JSON from F2-CAP-03.
BUILD:
1. Mount storyboard clip-local frames with named sidecar anchors, showing the three demonstrations, candidate, playbook, agent scope, simulation and human approvals in order.
2. Display Learn-active rail with Watch done. Keep transitions, reading holds and caption-safe framing per storyboard; connect outward to N6.
TRAPS: allowed applications include Gmail, NetSuite and Google Sheets; passing 28-scenario results are 22 passed, 6 expected safe escalations, 0 failed. Approval is not independent outcome verification.
MOUNT: compositions/n05-learn.html, id n05-learn, 68–96.
ACCEPTANCE: precise source frames and approval/simulation states survive all cuts.
Done when: scene, frame inspections and deviations exist.
REPORT: source offsets, anchors, checks and deviations; stop.
```

### F2-NV-06 · Run
**Why / depends on:** F2-NV-00, F2-CAP-04, F2-CAP-05 and F2-KIT-04.
**Checklist**
- [x] Build the detailed agent run and 12-window wall.
- [x] Inspect the frame-exact 120 s detail-to-wall join and counter states.
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-NV-06. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1 and oryn-hk-scene-step; paths in this prompt override the skill's. SOURCE OF TRUTH: all entries with - section: N6 Run (S-601 onward), C-04–C-06, C-13, C-22–C-23; F2-SC-01, F2-SC-02, F2-CMP-01, F2-CMP-02, F2-STG-01, F2-STG-04. INPUTS: F2-NV-00, f2-n6-agent-detail and f2-n6-agent-wall MP4/JSON pairs, F2-KIT-04.
BUILD:
1. Mount detail frames f0–f719 over 96–120 and wall frames f0–f719 over 120–144. Respect entry-level clip-local offsets, sidecar anchors and cursor; show actual field typing, log and Marcus's authorization before Tier 3 posting.
2. Use F2-STG-04's `kitFilm2DetailToWallFade` (cross-fade, no scale; A5) at film 120.0–121.0 over the held detail f719; compare detail f719 and wall f0 for identical INV-48210 state, pointer and layout at tile 1. Use the real wall's 12 windows and its own counters through 214 processed (do not mount the kit counter rows over it); show INV-48219 held without guessing. Direct attention only with highlights on sidecar anchors, never zooms (A4); place the `38 min` badge in the wall's badge slot x372–512, y72–104.
3. Mount Run-active rail with Watch and Learn done; preserve entry and outgoing transition to N7, captions safe and a music lift cue at 96 for the later score.
TRAPS: do not invent processing outcomes, double the cursor, use wall footage as a still, or treat submit as verified.
MOUNT: compositions/n06-run.html, id n06-run, 96–144; media silent.
ACCEPTANCE: both frame ranges and the seam match exactly; counters and labels match C-04–C-06 and C-23.
Done when: first/last, 119.967/120.0/120.033 and transition midpoint stills are inspected; deviations recorded.
REPORT: seam evidence, offsets, anchors, counter states and checks; stop.
```

### F2-NV-07 · Check
**Why / depends on:** F2-NV-00 and F2-CAP-06.
**Checklist**
- [x] Build verification readback and distinguish the unverified case.
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-NV-07. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1 and oryn-hk-scene-step; paths in this prompt override the skill's. SOURCE OF TRUTH: all entries with - section: N7 Check (S-701 onward), C-05, C-07, C-08, C-24, F2-SC-03 and F2-STG-01. INPUTS: F2-NV-00 and f2-n7-verify MP4/JSON from F2-CAP-06.
BUILD:
1. Follow storyboard clip-local frames and sidecar anchors through bill-record and payment-schedule readback, verified status, INV-48213 missing record, hold and Priya notification.
2. Show the 196 / 15 / 2 / 1 tally as four mutually exclusive batch categories; INV-48213 is held operationally but remains the separate not-verified category. Mount Check-active rail and storyboard transitions to N8.
TRAPS: a success click is not proof; do not count INV-48213 twice or replace the exact status strings.
MOUNT: compositions/n07-check.html, id n07-check, 144–162.
ACCEPTANCE: evidence and status glyphs are visible above the caption strip; tally and transitions match.
Done when: key readback, status and seam frames are inspected and deviations recorded.
REPORT: offsets, anchors, tally, checks and deviations; stop.
```

### F2-NV-08 · Guide
**Why / depends on:** F2-NV-00 and F2-CAP-07.
**Checklist**
- [x] Build Sofia's guidance using the resolved handling-fee fixture.
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-NV-08. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1 and oryn-hk-scene-step; paths in this prompt override the skill's. SOURCE OF TRUTH: all entries with - section: N8 Guide (S-801 onward), C-14, F2-SC-04, F2-STG-01 and F2-SB-01-deviations.md rows 1 and 9. INPUTS: F2-NV-00 and f2-n8-guide MP4/JSON from F2-CAP-07.
BUILD:
1. Follow entry clip-local frames and sidecar anchors for Sofia, INV-48231 and HUD guidance. Show that the $38.50 handling fee is covered under AP-RULE-017 and belongs on its own line; Sofia enters it rather than holding.
2. Mount Guide-active rail and preserve caption-safe framing, reading holds and storyboard transitions to N9.
TRAPS: do not show INC-0042, AP-RULE-009 as the fee rule, or a contradictory hold-and-confirm instruction.
MOUNT: compositions/n08-guide.html, id n08-guide, 162–176.
ACCEPTANCE: correct fee, rule and action are visible; transitions and source offsets agree.
Done when: key HUD, entry and seam frames are inspected and deviations recorded.
REPORT: offsets, anchors, fixture resolution and checks; stop.
```

### F2-NV-09 · Fix
**Why / depends on:** F2-NV-00 and F2-CAP-08.
**Checklist**
- [x] Build the stop, correction, regression, approval and resume sequence.
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-NV-09. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1 and oryn-hk-scene-step; paths in this prompt override the skill's. SOURCE OF TRUTH: all entries with - section: N9 Fix (S-901 onward), C-15–C-16, F2-SC-05 and F2-STG-01. INPUTS: F2-NV-00 and f2-n9-heal MP4/JSON from F2-CAP-08.
BUILD:
1. Mount storyboard clip-local frames and sidecar anchors showing the renamed/moved field, safe stop and INC-0051, Priya's correction, REP-0051-1, regression, Marcus's approval and resumption.
2. Show the 34 intended outcomes as 28 passed, 6 expected safe escalations, 0 failed. Mount Fix-active rail; cyan only during actual execution; preserve caption-safe framing and in/out transitions.
TRAPS: INV-49301–49303 belong to the next queue, not JOB-0118; nothing is posted during the stop. Approval is not verification.
MOUNT: compositions/n09-fix.html, id n09-fix, 176–198.
ACCEPTANCE: full causal order, exact statuses, rule and frame-local offsets match the ledger.
Done when: incident, regression, approval and seam frames are inspected and deviations recorded.
REPORT: offsets, anchors, checks and deviations; stop.
```

### F2-NV-10 · Built with IBM Bob
**Why / depends on:** F2-NV-00 and F2-FTG-01.
**Checklist**
- [x] Build the Bob frame with approved footage excerpts and speed disclosure.
- [x] Check factual scope and exclude the incorrect remark.
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-NV-10. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1 and oryn-hk-scene-step; paths in this prompt override the skill's. SOURCE OF TRUTH: all entries with - section: N10 Built with IBM Bob (S-1001 onward), C-19, F2-STG-07, F2-SB-01-deviations.md row 6 and demo/video/footage/bob-review-notes.md. INPUTS: F2-FTG-01 selected bob-code.mov and bob-review.mov excerpts, in-point log and F2-NV-00.
BUILD:
1. Reuse the KIT-05c Bob frame and actual footage excerpts at the logged source in-points and storyboard local times. Add the required sped-up note on the frame outside the recording; preserve genuine recording pixels, source timing and redactions. Do not add a cursor, highlight or claim over the recording.
2. Use only the owner-approved Bob wording and evidence: footage shows build checking and PR review, not a demonstrated code edit. Exclude the incorrect 28-not-34 remark; show neither Film 2 additions as Bob work nor a fabricated review finding. Rail hidden; keep caption strip clear and transitions into/out of N10 per storyboard.
TRAPS: footage contains sped-up middle spans; note that fact without changing playback again. No fake evidence or private data.
MOUNT: compositions/n10-bob.html, id n10-bob, 198–212; footage muted.
ACCEPTANCE: every chosen source interval is documented and safe; disclosure, framing and factual narration agree with C-19.
Done when: source in/out points, note, first/last and transition frames inspected; deviations recorded.
REPORT: footage intervals, source proof, checks, wording and open issues; stop.
```

### F2-NV-11 · Value and close
**Why / depends on:** F2-NV-00, F2-CAP-09 and F2-KIT-05.
**Checklist**
- [x] Build value card and final end card; hold end card at least four seconds.
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-NV-11. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1 and oryn-hk-scene-step; paths in this prompt override the skill's. SOURCE OF TRUTH: all entries with - section: N11 Value + close (S-1101 onward), C-03, C-10, C-20, C-26 and F2-STG-06. INPUTS: F2-NV-00, F2-KIT-05 and f2-n11-value MP4/JSON from F2-CAP-09.
BUILD:
1. Mount storyboard frames of f2-n11-value at 212–218 and use F2-STG-06 for value and end card. Keep claimed savings illustrative in the ledger only, not presented as measured results.
2. Show the end card at 218–224 with Oryn mark, approved tagline and full repository URL. Hold the settled card at least four seconds, including the final frame; rail hidden. Follow incoming transition and finish without a blank frame.
TRAPS: every posted bill is checked, not automatically proven; no invented customer result or disclosure tag.
MOUNT: compositions/n11-close.html, id n11-close, 212–224.
ACCEPTANCE: source offsets, card copy, end hold and final URL are legible and correct.
Done when: value, 218 s cut and final frame are inspected; deviations recorded.
REPORT: offsets, hold duration, checks and deviations; stop.
```

### F2-NV-assemble · Assemble and inspect continuity
**Why / depends on:** F2-NV-01–11 must all be complete before picture assembly.

**Wave prompt.** For the parallelized session use `docs/video/film2/work/F2-NV-assemble-prompt.md` (it inherits the prompt below, adds the parallel audit waves, defect routing and commit plan); the prompt below stays valid for a single-agent run.
**Checklist**
- [x] Mount each scene once and inspect all joins and overlap midpoints.
- [x] Preserve the 224 s clock and scratch-only voice.
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-NV-assemble. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1 and oryn-hk-scene-step; paths in this prompt override the skill's. SOURCE OF TRUTH: all storyboard entries N1–N11, section 0.3 slots and scene deviation registers. INPUTS: F2-NV-01–11 compositions, captures, kit and F2-VO-01 scratch.
BUILD:
1. Read actual timeline and history; mount each n01-hook through n11-close once at the section's fixed absolute start and duration. Keep scene root, host and timeline IDs identical; no nested timeline registration.
2. Inspect first and last frame, each seam at 16, 32, 50, 68, 96, 144, 162, 176, 198 and 212, plus the 120 s detail/wall transition. Inspect one frame before and after each and every actual transition overlap midpoint. Match clip media offsets and outgoing-scene ownership.
3. Record unresolved missing beats, unsafe text or mismatched states. Fix only mount-level issues; return scene-specific defects to their owning step with history. Preserve scratch and caption/audio lanes.
TRAPS: no blank frames, duplicated cursor, unscheduled crossfade, reordered approval or fabricated footage.
MOUNT: index.html, 11 absolute hosts, 0–224.
ACCEPTANCE: continuous picture, 6720 frames on the timeline, no unexplained seam or missing clip.
Done when: timeline manifest, inspected seam/midpoint stills and deviations exist.
REPORT: hosts, offsets, seam verdicts, checks and unresolved issues; stop.
```

### F2-NV-polish · Picture review and owner lock
**Why / depends on:** F2-NV-assemble and all F2-NV-01–11 scenes.

**Wave prompt.** For the parallelized session use `docs/video/film2/work/F2-NV-polish-prompt.md` (it inherits the prompt below, adds the parallel audit waves P1–P8, the owner form, the one draft render and the commit plan); the prompt below stays valid for a single-agent run.
**Checklist**
- [x] Audit reading holds, UI safety, story and transition frames (P1–P8, 2026-12-07; `work/F2-NV-polish-notes.md`).
- [x] Owner approves picture by 12:00 ET December 9; record approval before score (approved with exceptions 2026-12-07; `work/F2-NV-polish-deviations.md`).
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-NV-polish. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1 and oryn-hk-scene-step; paths in this prompt override the skill's. SOURCE OF TRUTH: locked storyboard, claims, Film 2 design delta, tokens, assembly and scene deviations. INPUTS: F2-NV-assemble project, sidecars and AI scratch voice.
BUILD:
1. Inspect story in order, every settled text hold at ≥0.3 s/word, key sidecar anchors, caption strip x128–1152 bottom y688, no essential UI below y600 and rail visibility. Inspect all seam and actual overlap midpoint frames.
2. Fix specific picture defects without changing approved meaning, section clock or source footage; preserve generators when scenes are generated. Log unresolved conflicts and amendments, never remove mandatory beats to hide them.
3. Show the owner the full picture with scratch voice. Obtain explicit picture approval by 12:00 ET December 9 and record date, decisions and remaining issues in work/F2-NV-polish-deviations.md. No approval means the lock gate is open, not passed.
TRAPS: no score or final caption build yet; never imply the model listened or owner approved without evidence.
MOUNT: existing 0–224 hosts and scratch voice; no delivery render.
ACCEPTANCE: owner-approved legible picture, coherent transitions and recorded exceptions.
Done when: reading and seam reports, preview and actual owner approval are recorded.
REPORT: changed scenes, findings, checks, approval status and blockers; stop.
```

### F2-AUD-01 · Score, cue sheet and recording guide
**Why / depends on:** F2-NV-polish locks picture before the score and owner recording.

**Wave prompt.** For the parallelized session use `docs/video/film2/work/F2-AUD-01-prompt.md` (it inherits the prompt below and adds the parallel analysis, build and audit waves, the owner listening form and the commit plan); the prompt below stays valid for a single-agent run. Owner decisions already taken: music source and character (ROADMAP 0.2); cue timing comes from the picture, never from the scratch voice; speech ducking belongs to F2-AUD-02. See `demo/video/film2/work/F2-NV-polish-deviations.md` "Notes for F2-AUD-01".
**Checklist**
- [x] Edit authorized music to 224 s, with lift at 96.0 s; build causal SFX ledger. (Done and owner-approved 2026-12-07; the lift is a gain and low-pass step on a static loop.)
- [x] Generate guide and teleprompter; keep guide out of the mix.
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-AUD-01. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1, media-use and score-locked-hyperframes-film. SOURCE OF TRUTH: locked picture, all storyboard SFX/music fields, claims and F2-NV-polish approval. INPUTS: demo/video/audio/music/guitar-a-minor-120bpm.mp3, authorized old SFX library, storyboard via script symlink and the skill audio scripts.
BUILD:
1. Edit the authorized 120 BPM A minor guitar bed to exactly 224 seconds; use the 0.5 s beat grid from frame 0 and a musical lift at 96.0. Retain source provenance and deterministic assembly. Build SFX cue ledger from storyboard entry IDs and actual pictured actions; conditional clicks only when the press occurs, execution hum only during execution.
2. Create audio/sources.json and audio/beat-grid.json with source rights, clip offsets, beat positions and decisions. Save separate music and SFX stems and a rebuild recipe. Run the demo-video-pipeline assets/scripts/audio tools with root demo/video/film2: inspect their usage and inputs first; common.mjs reads <root>/script/storyboard.md and <root>/audio. Generate the rehearsal guide and teleprompter with those scripts, matching actual entry starts and preserving any pre-roll outside film time.
3. Record cues with entry, requested and actual times, source and reason; mount music/SFX as unique root audio clips without adding guide beeps to delivery. Ask a human to listen; report measurements separately from listening.
TRAPS: never infer audio in silent Bob/product footage, shift speech to the beat or claim subjective listening.
MOUNT: 224 s music/SFX only; guide and teleprompter are rehearsal-only.
ACCEPTANCE: source ledger, exact stem lengths, lift, causal cues and usable guide exist.
Done when: stems, rebuild, source/beat ledgers, cue sheet, guide and teleprompter are recorded.
REPORT: sources, timings, paths, checks and human-listening status; stop.
```

### F2-VO-02 · Record owner narration
**Why / depends on:** F2-AUD-01 provides the locked picture, guide and teleprompter.
**Wave prompt.** For the parallelized session use `docs/video/film2/work/F2-VO-02-prompt.md` (prep, owner recording loop with parallel QC, assembly, independent audits, owner form, commits). The film is 232 s after A8: read it as 232 wherever the prompt below says 224.
**Checklist**
- [ ] Owner records the approved narration against the picture on December 9 afternoon. (Pending: the owner deferred the recording on 2026-12-07; prep kit, checker, words check and fit table are done in `demo/video/film2/work/VO-02-*`.)
- [ ] Preserve originals and a film-aligned speech stem; obtain pickups when needed. (Pending the recording.)
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-VO-02. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1, media-use and demo-video-pipeline stage-09. SOURCE OF TRUTH: locked storyboard VO and F2-NV-polish approval. INPUTS: F2-AUD-01 guide, teleprompter, locked picture and owner's microphone and headphones.
BUILD:
1. Guide the owner through a quiet-room recording, stable microphone and gain, headphones, clean complete sentences, room tone and pickups where needed. The owner performs the recording; do not synthesize a substitute.
2. Preserve untouched original takes and create a 232-second film-aligned owner speech stem with an entry/take placement ledger using the skill audio scripts. Check clipping, missing words and timing; flag sentences requiring a pickup rather than time-stretching speech.
3. Compare actual words with the approved script; seek owner decision and record amendments for any substantive change. Keep guide beeps off final stems.
TRAPS: do not claim a recording or subjective audio approval before the owner supplies and hears it.
MOUNT: owner speech as a separate selectable version, never simultaneously with AI speech.
ACCEPTANCE: complete, intelligible owner speech and placements align with the approved picture.
Done when: original takes, stem, ledger and owner recording/pickup decision exist.
REPORT: paths, durations, clipping checks, discrepancies and outstanding owner actions; stop.
```

### F2-VO-03 · Transcribe and caption both voices
**Why / depends on:** F2-VO-01 and F2-VO-02 provide both actual voice tracks.
**Checklist**
- [x] AI voice: word-timed transcript, caption composition and SRT (2026-12-07). [ ] Owner voice: same (pending VO-02).
- [x] AI voice: Film 2 font, safe area and spoken words checked (audits; owner listening list in `work/AI-VERSION-deviations.md`). [ ] Owner voice: same.
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-VO-03. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1, hyperframes-caption-from-speech and demo-video-pipeline stage-10. SOURCE OF TRUTH: both actual speech stems, locked storyboard and Film 2 tokens/design delta. INPUTS: F2-VO-01, F2-VO-02, F2-AUD-01 and local fonts.
BUILD:
1. Transcribe each speech stem independently and preserve separate word-timed transcripts. Check audio-energy segments and seek human listening for uncertain words; remove ASR hallucinations and silence tails. Do not force text to match a different recording.
2. Build compositions/n-captions-ai.html and compositions/n-captions-owner.html plus one .srt per voice. Use one active caption host per render; IBM Plex Mono 600, 27 authored px (40.5 delivered), line-height 1.25, white on #0A0A0A, x128–1152, bottom y688, maximum two lines. Time cues to actual speech and keep essential UI above y600.
3. Inspect cue boundaries, overlaps, silent gaps, accurate punctuation and phone readability; record any impossible 0.3 s/word hold rather than cutting speech or inventing words.
TRAPS: never overlay both caption tracks; silence produces no invented words; no attribution of unverified listening to the model.
MOUNT: two mutually exclusive root caption hosts, each 0–232 on its own version.
ACCEPTANCE: both transcripts, SRTs and captions reflect their corresponding actual voice.
Done when: caption timing, layouts, uncertainties and human review are documented.
REPORT: paths, counts, timing conflicts, checks and human listening status; stop.
```

### F2-VO-04 · Conform both voices to shared picture
**Why / depends on:** F2-VO-03 supplies transcripts and captions for both voices.
**Checklist**
- [x] AI voice: conformed with no hold (all 57 clips fit their windows). [ ] Owner voice: conform with holds only; do not stretch speech.
- [x] No shared-picture amendment was needed for the AI voice. [ ] Owner voice: record and obtain approval for any shared-picture amendment.
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-VO-04. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1, hyperframes-cli and demo-video-pipeline stage-10. SOURCE OF TRUTH: locked storyboard, actual word-timed transcripts and both caption tracks. INPUTS: F2-VO-03 outputs, F2-NV-polish lock, project timeline and F2-AUD-01 cue ledger.
BUILD:
1. Compare each voice's cue words against the same picture by S-ID and frame; record deltas and inspect timeline JSON. Move caption cues to actual speech as needed, never the opposite.
2. Use only minimal picture holds consuming available slack; never time-stretch speech or remove a mandatory state. Plan and save timeline receipts before editing. If no shared hold fits both voices while retaining 232 s and section boundaries, request an owner pickup or approved storyboard amendment.
3. Any picture change requires an entry in docs/video/film2/script/amendments.md with before/after, affected IDs, approval and stale steps; apply the same picture change to both versions and recheck music/SFX alignment and both caption tracks.
TRAPS: do not produce divergent pictures, silently extend runtime or disguise an unapproved change as a hold.
MOUNT: shared picture, mutually exclusive voice/caption tracks; fixed root 0–232.
ACCEPTANCE: both voice versions align without cut syllables and every changed seam is inspected.
Done when: before/after timings, receipts, amendment approvals and remaining pickups are documented.
REPORT: frame deltas, receipts, checks, approvals and blockers; stop.
```

### F2-AUD-02 · Mix both deliveries
**Why / depends on:** F2-VO-04 and F2-AUD-01 provide conformed voices, score and effects.
**Checklist**
- [x] AI mix: -16.0 LUFS integrated, -1.6 dBTP on the measured draft render (premix and measurement in `work/AUD-02-ai-*`). [ ] Owner mix: same (pending).
- [ ] Retain measurements and owner headphone/phone listening verdicts (AI: measurements kept, listening open; owner: pending).
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-AUD-02. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1, media-use mixing and demo-video-pipeline stage-11. SOURCE OF TRUTH: conformed picture and speech, F2-AUD-01 cue ledger and Film 2 brief. INPUTS: F2-VO-04 tracks, music/SFX stems and source ledger.
BUILD:
1. Assemble AI and owner mixes separately using shared music/SFX; keep voice intelligible, effects causal and guide beeps excluded. Preserve all original stems and select exactly one voice and caption set per version.
2. Render measurement drafts under demo/video/renders/film2-draft-*.mp4; measure integrated loudness and true peak with ffmpeg ebur128 or loudnorm. Target −16 LUFS integrated and ceiling −1.5 dBTP for each; correct mix and remeasure rather than hiding clipping. Save commands, readings and gain decisions.
3. Ask the owner to listen to both full versions on headphones and phone; record actual verdicts and address problems.
TRAPS: never claim subjective listening by the model or change locked picture without the amendment process.
MOUNT: version-specific root audio selection over shared picture, no rehearsal guide.
ACCEPTANCE: both measured mixes meet target and owner listening is recorded.
Done when: independent mix manifests, measurements, stems and listening verdicts exist.
REPORT: files, actual LUFS/dBTP, clipping, checks and outstanding listening; stop.
```

### F2-QA-01 · Review both versions
**Why / depends on:** F2-AUD-02 supplies the two final mixes and conformed captions.
**Wave prompt.** For the parallelized session (AI version first) use `docs/video/film2/work/F2-QA-01-prompt.md`.
**Checklist**
- [x] Inspect review sheets, 360 px phone views and every seam/midpoint for both versions. (AI version only, 2026-12-07; the owner version is pending VO-02.)
- [x] Fix P0 defects and document remaining decisions and human audio review. (AI version, 2026-12-07: no P0; P1/P2 decisions and the owner's answers are in REVIEW.md and `work/QA-01-deviations.md`. The owner version is not reviewed: VO-02 is deferred, the owner chose to ship the AI version only.)
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-QA-01. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1, hyperframes review/captions/sound and demo-video-pipeline stage-12. SOURCE OF TRUTH: storyboard, claims, tokens, deviations, actual speech and footage evidence. INPUTS: F2-AUD-02 versions, F2-VO-04 conform and F2-NV-polish approval.
BUILD:
1. Generate and open beat, cut and phone-size review sheets for each version at 360 px width; inspect every scene boundary and timeline-derived transition midpoint, especially 120 s, plus first and final frames. Record timestamped P0/P1/P2 findings in REVIEW.md.
2. Audit numbers, statuses, readback, consent/masking, Sofia's approved fee, authorization, next-queue incident, cyan execution-only, safe captions and Bob speed note against claims and deviations. Check every caption against actual speech and user-reviewed uncertain words.
3. Fix P0 defects, rerun affected checks and record changes; use the amendment process for picture changes. Ask the owner to review and listen to both complete versions; do not report a human verdict without one.
TRAPS: no invented production claims, private content or claimed listening by the model.
MOUNT: existing picture and one voice/caption/mix at a time.
ACCEPTANCE: no unresolved P0, both versions reviewed at full and phone size, findings and actual human verdicts recorded.
Done when: REVIEW.md, review sheets, seam stills and checks exist.
REPORT: findings, fixes, evidence paths and open gates; stop.
```

### F2-QA-02 · Render and inspect deliveries
**Why / depends on:** F2-QA-01 review and human audio/picture checks. **Scope (owner, 2026-12-07): the AI delivery only**; the owner delivery is not rendered unless VO-02 resumes. For the parallelized session use `docs/video/film2/work/F2-QA-02-prompt.md`.
**Checklist**
- [x] Render and inspect drafts, then the AI delivery MP4 (owner delivery out of scope; 2026-12-07).
- [x] Confirm exactly 6,960 frames, 232.0 s, 30 fps and audio for the AI delivery (2026-12-07).
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-QA-02. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1, hyperframes-cli and demo-video-pipeline stage-12. SOURCE OF TRUTH: approved F2-QA-01 review, storyboard, caption and mix manifests. INPUTS: both complete selectable versions, REVIEW.md and owner listening notes.
BUILD:
1. Render version-specific drafts to demo/video/renders/film2-draft-*.mp4; inspect actual frames and audio streams, fix issues through owning steps and re-review. Render deliveries to demo/video/renders/film2-ai-voice.mp4 and demo/video/renders/film2-owner-voice.mp4 with only the matching speech and captions enabled.
2. Use ffprobe -count_frames for each: 1920×1080, 30/1 fps, exactly 6,960 decoded frames, 232.0 seconds and present audio. Record the owner-authorized 7 s excess over the former 225 s hard cap and the official 3-minute limit (A8). Decode and visually inspect known first, 120 s transition, verification, Bob and last frames; verify last frame contains end-card URL.
3. Measure each delivered file's integrated LUFS and true peak, retaining command output. Require full human playback and listening; record any mismatch, clipping or inaccessible caption, not just renderer exit code.
TRAPS: do not substitute the wrong caption/speech set, fake a known-frame inspection or call measured audio heard.
MOUNT: render selections only; preserve shared source picture.
ACCEPTANCE: both exact delivery files meet clock, picture, caption and measured audio requirements.
Done when: ffprobe, frame, audio and human playback evidence for each version is retained.
REPORT: paths, actual durations/frame counts, checks, measurements and outstanding owner review; stop.
```

### F2-QA-03 · Owner chooses narration
**Why / depends on:** F2-QA-02 produces both inspected delivery versions.
**Checklist**
- [x] Owner watches the full delivery and chooses the submission file (AI only; owner decision 2026-12-07, before the 09:00 ET December 10 deadline).
- [x] Record actual choice and the exact file to upload (`work/F2-QA-03-deviations.md`).
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-QA-03. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo/demo/video/film2. SKILLS: SO-O1 and demo-video-pipeline stage-12. SOURCE OF TRUTH: owner choice, F2-QA-02 evidence and brief. INPUTS: demo/video/renders/film2-ai-voice.mp4 and film2-owner-voice.mp4, QA reports.
BUILD:
1. Give the owner both actual delivery files and QA findings. Ask them to watch and listen to each in full, then choose the submission version by 09:00 ET December 10.
2. Record explicit choice, timestamp, selected exact file and any changes requested. If changes are requested, return to the appropriate owning step and re-render/re-review affected versions; do not infer approval.
TRAPS: a model preference, a started playback or a preview is not the owner's decision.
MOUNT: none; do not modify delivery files merely to record the choice.
ACCEPTANCE: the owner selected one inspected file and open defects are resolved or explicitly decided.
Done when: work/F2-QA-03-deviations.md records actual owner decision and the submission file.
REPORT: selected path, decision time and outstanding issues; stop.
```

### F2-SUB-01 · Create thumbnail
**Why / depends on:** F2-QA-02 supplies inspected delivery frames.
**Checklist**
- [x] Create and inspect a legible, truthful Film 2 thumbnail (owner approved version 2, 2026-12-07).
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-SUB-01. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo. SKILLS: SO-O1 and demo-video-pipeline stage-13. SOURCE OF TRUTH: Film 2 storyboard, claims, tokens and approved delivery frames. INPUTS: F2-QA-02 delivery files.
BUILD:
1. Select a settled Film 2 frame that conveys Oryn and the workflow; create demo/video/film2/submission/thumbnail.png at a platform-appropriate 16:9 resolution. Use authorized assets and inspect at small and full size.
2. Confirm correct story, no private content or unsupported claim, and preserve the delivery frame and source film unchanged.
TRAPS: do not invent traction or fake a product state.
MOUNT: separate thumbnail asset, not the video.
ACCEPTANCE: thumbnail is readable, truthful and ready for the owner's upload.
Done when: image, source frame/time and review notes exist.
REPORT: path, dimensions, source frame and checks; stop.
```

### F2-SUB-02 · Update contest slides
**Why / depends on:** F2-SB-02 locks storyboard Appendix A and its slide copy.
**Checklist**
- [x] Copy the existing editable deck and implement every Appendix A slide and notes (A8/C-28 added to slide 9).
- [x] Export and inspect the new PDF without changing the old deck (`demo/video/film2/submission/oryn-film2-slides.pdf`; owner review still pending).
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-SUB-02. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo. SKILLS: SO-O1, slideshow and better-typography. SOURCE OF TRUTH: docs/video/film2/script/storyboard.md Appendix A, claims, tokens and deviations. INPUTS: F2-SB-02 and demo/video/submission/oryn-contest-slides/.
BUILD:
1. Copy the editable deck to demo/video/film2/submission/slides/; update each slide's on-slide copy, visual spec and speaker notes from Appendix A, in order. Preserve old submission files untouched and use only authorized visuals.
2. Export a PDF under demo/video/film2/submission/; open and inspect every slide, its text fit, order, numbers and Bob wording. Confirm editable source retains speaker notes and no private content or unresolved slots appear.
TRAPS: no invented deployment, customer results or attribution of Film 2 additions to Bob.
MOUNT: separate deck and PDF, not a video composition.
ACCEPTANCE: all Appendix A slides and notes exist; PDF opens and matches source.
Done when: editable copy, PDF and slide-by-slide review exist.
REPORT: paths, slide count, sources, checks and unresolved questions; stop.
```

### F2-SUB-03 · Prepare project-page copy
**Why / depends on:** F2-SB-02 locks storyboard Appendix B.
**Checklist**
- [x] Prepare paste-ready page fields from Appendix B with factual Bob scope (`demo/video/film2/submission/project-page.md`; owner review still pending).
- [x] Mark not-yet-created links as pending, never fabricated (video URL pending the SUB-04 upload).
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-SUB-03. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo. SKILLS: SO-O1 and better-typography. SOURCE OF TRUTH: docs/video/film2/script/storyboard.md Appendix B, claims ledger, brief and Bob review notes. INPUTS: F2-SB-02 and actual contest field names where available.
BUILD:
1. Write demo/video/film2/submission/project-page.md with Appendix B's problem, approach, AI boundary, Bob use, impact, next steps and team details, mapped to actual portal fields. Keep illustrated metrics contextual and Bob claims within C-19.
2. Check exact names, statuses and numerical values against claims and deviations. Use the real repository URL; record the selected video link only after actual upload and the slide path only after export. Mark missing inputs pending rather than fabricating a URL.
TRAPS: no invented production, traction, customer, certificate, Bob finding or Film 2 Bob authorship.
MOUNT: none; prepare copy only, do not publish.
ACCEPTANCE: page text matches Appendix B, field limits and verified evidence; pending links are explicit.
Done when: copy, field mapping and factual checks are recorded.
REPORT: path, sections, missing inputs and checks; stop.
```

### F2-SUB-04 · Owner upload and portal link replacement
**Why / depends on:** F2-QA-03 owner choice and F2-SUB-01–03 submission assets.
**Checklist**
- [x] Owner uploads the chosen video unlisted and replaces the portal link by 12:00 ET December 10. (Done 2026-12-07 15:55–16:00 ET: the owner authorized the model to drive relay tabs; observed in Studio and the portal.)
- [x] Owner handles final portal publish/submit; verify changed page, slides and logged-out playback where accessible. (Owner reports no further control and the saved page "looks right"; changed page and slides read signed in; logged-out playback verified; portal pages denied logged out; no receipt.)
- [x] Record observed and owner-reported evidence separately; never fabricate a receipt. (`submission/F2-SUB-04-evidence.md`.)
```text
Obey docs/video/film2/ROADMAP.md section 0.4 (SO-O1 to SO-O10) before anything else.
STEP: F2-SUB-04. WORKING DIRECTORY: /Users/hari/Developer/Oryn-demo. SKILLS: SO-O1 and demo-video-pipeline stage-14. SOURCE OF TRUTH: owner-selected F2-QA-03 delivery, F2-SUB-01–03 assets, actual portal and demo/video/submission/SUB-03-evidence.md evidence format. INPUTS: selected video, thumbnail, actual updated slide PDF and project-page copy; owner access to YouTube and the existing challenge entry.
BUILD:
1. Present the selected exact file and thumbnail to the owner. The owner uploads it to YouTube as unlisted and supplies or shows the actual resulting URL. Confirm platform processing, duration and visibility; never infer an upload from a filename.
2. With owner authorization, enter verified page text, the actual video URL and updated slides in the existing challenge portal; preserve real certificate and team details. Confirm saved field values and attachment display. The owner alone presses any final Publish or Submit control. Complete upload and link replacement by 12:00 ET December 10.
3. Open the actual video URL logged out and check beginning, middle, end, captions, availability and duration; have a person listen. Attempt the project page and slides logged out; if the portal requires login, record access denial and separately record what was observed signed in. Never call judge access proven from an authenticated view.
4. Write private demo/video/film2/submission/F2-SUB-04-evidence.md in the old evidence format: time zone and timestamps; submission status; portal field/value/confirmation table; logged-out verdicts; not verified. Distinguish direct observations from owner reports, cite screenshots/actual confirmation when available, and retain the real URL and selected delivery identity. Do not invent a receipt, confirmation, ID or accessibility verdict.
TRAPS: the owner accepted the 3:52 (A8; was 3:44) versus official 3-minute rule risk; do not claim rules compliance. Do not press final submit, expose secrets or assert audio was heard by the model.
MOUNT: none; actual platform actions only.
ACCEPTANCE: owner completed the upload/link replacement, actual saved fields and logged-out checks are evidenced, with any access limitations explicit.
Done when: owner action and timestamp, selected URL, portal fields, slides verdict, playback verdict and remaining unverified items are recorded.
REPORT: actual URL, owner actions, field and logged-out verdicts, timestamp, evidence path and blockers; stop.
```

