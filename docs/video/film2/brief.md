# Oryn demo video: brief (Film 2)

Source of truth for every stage. Intake answers (S00) fill the top sections.
Each stage's grill answers are appended under `## Stage answers` in its own `### Sxx` subsection.
Facts are never asked of the user; subagents look them up and record them with their source.

Film 2 replaces the video link on the published IBM AI Builders Challenge entry. The first film (`demo/video/hackathon/`, 3:02) stays untouched. Everything here is **owner decision** unless it cites a path (**discovered fact**).

## Product

- Name: Oryn. Category: "Self-learning, self-testing, self-maintaining enterprise workflow and agent platform" (`PRODUCT.md:5`).
- One-sentence definition used in the film (plain English, derived from `PRODUCT.md:57`): "Oryn watches how your team really works, turns it into AI agents, checks their work, and keeps them working."
- Source for all product visuals: `demo/oryn-prototype` (deterministic, scrubbable film runtime; capture pipeline `scripts/capture.ts`). The prototype is an independently built mock of third-party apps (Gmail, NetSuite); no production use, customers or traction is claimed.
- Glossary terms (appear only in UI text, never spoken; `GLOSSARY.md`): Demonstration, Workflow Candidate, Agent Candidate, Job, Case, Observed Complete (`GLOSSARY.md:119`), Outcome Verified (`GLOSSARY.md:123`), Correction, Repair Proposal, HUD, Guidance Session (`GLOSSARY.md:135`).
- Story world: Calder & Vance Supply Co., team AP East, one workflow: accounts payable, matching a supplier invoice (Gmail) to a purchase order (NetSuite) and posting the bill.
- Cast (fixtures, `demo/oryn-prototype/src/data/people.ts:20-22`): Priya Nair (AP Specialist), Jamal Carter (AP Specialist), Marcus Webb (AP Manager, Workflow Owner). New fixture: **Sofia Marin, AP Associate, new hire (week 1)** (`F2-DAT-01`). Suppliers from `people.ts:34-45`.

## Audience & venue

- Venue: IBM AI Builders Challenge, North America, track AI for Business. The owner confirmed the published entry's video link can be replaced.
- Deadline: **Thu 2026-12-10 17:00 ET**. Upload and link replacement by **12:00 ET Dec 10** (owner decision: 5 h buffer).
- Why a new film: the first cut did not make technical or non-technical viewers understand what Oryn does.
- Audience: hackathon judges, mixed technical and non-technical, no prior product knowledge. Success test: a viewer can say in one sentence what Oryn does. No separate animatic comprehension test.
- Rules fact (old `docs/video/ROADMAP.md:23`): Official Rules state a 3-minute video maximum. **Owner accepted the risk** of a 3:44 cut (hard cap 225 s). The first film was 3:02 and was already accepted at 2 s over. **A8 (2026-12-07, owner-authorized):** the film is now 232 s (3:52), 7 s over that hard cap, so the message "Oryn works for any workflow" is obvious; trim candidates in `demo/video/film2/work/A8-notes.md`.
- Contest facts carried from the first film: Harikeshav Rameshkumar, solo team, The Ohio State University; project page needs problem, AI/technical approach, actual Bob use, video with spoken narration, slides.

## Deliverables & opt-outs

- One cut `main`: 16:9, 1920×1080, 30 fps, **232.0 s = 6,960 frames** (3:52; was 224 s / 6,720 frames until A8). Former hard cap 225 s exceeded by 7 s by owner authorization.
- Two narration versions of the same picture: AI voice (Kokoro, same voice as `demo/video/hackathon-ai-voice`; fallback `am_michael`), built first and used to time picture; owner voice recorded after picture lock. The owner picks which to submit after watching both.
- Captions: burned in, at least 40 px tall at 1080p delivery (27 px authored), at most 2 lines; plus `.srt` per version.
- Submission assets: new thumbnail; updated slides; updated project-page copy.
- Opt-outs: launch cut skipped (no LK steps); no on-camera presenter and no shoot; no extra animatic gate.
- Output paths: docs `docs/video/film2/`; project `demo/video/film2/`; clips `demo/video/clips/film2/`; renders `demo/video/renders/film2-*.mp4`.

## Look & feel

- Product look unchanged from the first film (SO-O4 tokens, `tokens/tokens.json`): bone `#F6F6F3`, ink `#0A0A0A`, hairline `#DFDFD8`, arc cyan `#2FD8FF` only while something executes; IBM Plex Mono / Space Grotesk / Crimson Text. The owner likes the prototype's look; reuse and extend it additively.
- New for Film 2 (see `design-and-build-delta.md`): large caption strip, persistent six-step progress rail (Watch · Learn · Run · Check · Guide · Fix), labelled agent cursor in arc cyan, plain-English Agent log panel, agent wall.
- Music: owner's guitar bed `demo/video/audio/music/guitar-a-minor-120bpm.mp3` (561.087 s, 120 BPM, A minor) plus the old SFX library.
- No zooms (owner rule, 2026-12-06): product screens are never zoomed, pushed, panned or pulled back; the camera stays at 1.00. Highlights (outline on a sidecar anchor, dimming the rest, a callout) direct attention instead. See `script/amendments.md` A4.

## Video design

Section table (film time absolute; VO word caps total 508):

| Section | Film time | s | VO cap | Content |
|---|---|---:|---:|---|
| N1 Hook | 0:00–0:16 | 16 | 42 | Problem line, question, one-sentence definition by 16.0 s over three fast product flashes |
| N2 Priya's work | 0:16–0:32 | 16 | 34 | Priya matches one invoice by hand; "9 min × 420 / week = 63 hours" |
| N3 Watch | 0:32–0:50 | 18 | 40 | Observation on, exclusions, masking, pause; observed-steps list builds |
| N4 How it works | 0:50–1:08 | 18 | 40 | Laptop → Oryn → People → Your apps diagram |
| N5 Learn | 1:08–1:36 | 28 | 62 | D1–D3 → Workflow Candidate → playbook → agent → simulation → approval |
| N6 Run | 1:36–2:24 | 48 | 96 | Agent works in Gmail + NetSuite with real values; pull back to a 12-window wall (JOB-0118, 214 invoices) |
| N7 Check | 2:24–2:42 | 18 | 40 | Readback of bill record + payment schedule; 196 / 15 / 2 / 1 |
| N8 Guide | 2:42–2:56 | 14 | 35 | Sofia (week 1) guided by the HUD; warning before a common mistake |
| N9 Fix | 2:56–3:18 | 22 | 46 | NetSuite field moves; agent stops safely; correction, repair, regression, approval, resume |
| N10 Built with IBM Bob | 3:18–3:32 | 14 | 30 | Reused real Bob footage |
| N11 Value + close | 3:32–3:52 | 20 | 43 | Value card, "That was one example" + any-workflow screen (A8), then end card |

- Hook: problem line ("Priya matches 420 invoices a week by hand."), then question, then the plain one-sentence definition by 0:16.
- Rail: appears in N3, N5–N9 only; six pills Watch · Learn · Run · Check · Guide · Fix.
- Showcase (N6, 48 s) must be unmistakably the agent: labelled agent cursor, fields typing real values, plain-English Agent log; then the camera pulls back to a wall of 12 agent windows with climbing counters.
- Verification beat: Oryn reads back the NetSuite bill record and payment schedule per invoice and stamps "Outcome Verified"; one invoice that looked done but has no bill record is "Observed Complete — Not Verified", then held, and Priya is notified.
- Privacy: one clear beat inside N3. Architecture: separate 18 s N4 for technical viewers.
- Tone: clear, confident, plain English; varied pace with a lift at the showcase. Plain-English narration; glossary terms appear only in UI, never spoken.
- Numbers: concrete illustrative business numbers inside the story; labelled `illustrative` in the claims ledger only (no on-screen disclosure tags, as in the first film).
- Bob: full 14 s scene from reused footage (`demo/video/footage/bob-code.mov`, `bob-review.mov`).

## Facts & claims

All claims, labels (sourced / illustrative / aspirational) and sources: `docs/video/film2/facts/claims.md`. Fixture values win over plan text; deviations are logged in `work/F2-SB-01-deviations.md`.

## Human availability

Owner available any time Dec 6–10, 2026. Human gates: F2-SB-02 storyboard approval; F2-NV-polish picture approval (by 12:00 Dec 9); F2-VO-02 owner recording (Dec 9 afternoon); F2-QA-03 choice of version; F2-SUB-04 upload and link replacement. Executor for every other step: Claude/omp agents, including prototype changes (no IBM Bob runs this time).

## Stage answers

### S00 intake

Settled in the intake grill; owner decisions are final, do not re-ask.

| # | Decision |
|---|---|
| Venue | IBM AI Builders Challenge (North America, AI for Business). Published entry's video link can be replaced. Deadline Thu 2026-12-10 17:00 ET; upload and link replacement by 12:00 ET Dec 10. |
| Runtime | One 16:9 cut, 1920×1080, 30 fps, 232.0 s = 6,960 frames (3:52) after A8; the old hard cap was 225 s. Owner accepted the 3-minute Official Rules risk. |
| Frame | One company (Calder & Vance Supply Co.), one workflow (AP: supplier invoice in Gmail vs purchase order in NetSuite), one continuous story containing every capability. |
| Presenter | None on camera. No shoot. |
| Narration | Two deliverables: AI voice (Kokoro, same as `demo/video/hackathon-ai-voice`; fallback `am_michael`) built first and used to time picture; owner voice recorded after picture lock. Owner picks which to submit. |
| Music | Reuse the owner's guitar bed and the old SFX library. |
| Reuse | Reuse and extend `demo/oryn-prototype`, its fixtures, film runtime, capture pipeline, and `demo/video/stage-kit`. Additive changes only; old cuts keep working. |
| Cast | Priya Nair, Jamal Carter, Marcus Webb, suppliers from `people.ts`; new: Sofia Marin, AP Associate, new hire (week 1). |
| Agent showcase | 48 s. Agent works in the same apps Priya used; labelled agent cursor, fields typing real values, plain-English Agent log panel; then a wall of 12 agent windows with climbing counters. |
| Verification | Readback of NetSuite bill record + payment schedule per invoice; "Outcome Verified"; one invoice "Observed Complete — Not Verified" → held, Priya notified. |
| Guidance | Sofia does the same task; HUD guides step by step and warns before a common mistake. |
| Self-maintenance | NetSuite UI update moves/renames a field; agent stops safely; Oryn contains, uses Priya's correction to propose a repair, re-tests, Marcus approves, agent resumes. |
| Numbers | Illustrative business numbers inside the story, labelled `illustrative` in the claims ledger only. |
| Bob | Full IBM Bob scene (14 s) from reused old footage. |
| How it works | Separate architecture section, budgeted 18 s. |
| Privacy | One clear beat inside "Watch". |
| Comprehension devices | Persistent 6-step progress rail; plain-English narration; glossary terms only in UI. |
| Hook | Problem line, then question, then plain one-sentence definition by 0:16. |
| Captions | Burned in, ≥40 px at 1080p (27 px authored), ≤2 lines; plus `.srt`. |
| Comprehension test | No extra animatic gate. |
| Launch cut | Skipped. |
| Submission assets | New thumbnail; update slides and project-page copy. |
| Executor | Claude/omp agents run every step. Owner handles approvals, voice recording, version choice, upload. |
| Layout | Docs in `docs/video/film2/`; assets in `demo/video/film2/`, `demo/video/clips/film2/`; renders `demo/video/renders/film2-*.mp4`. Old film untouched. |
| State | `ROADMAP.md` step prompts as last time plus this `brief.md` and `pipeline.json` (S00–S14 mapped to step IDs). |

### S01 foundations

Done by the planning job: `facts/claims.md`, `tokens/tokens.json`. Asset authorization: brand marks and Bob footage reused from the first film's authorized set (`demo/video/stage-kit/assets`, `demo/video/footage/`); Bob footage keeps the redactions and limits in `demo/video/footage/bob-review-notes.md`.

### S02 storyboard

Storyboard `script/storyboard.md` **v1.0 LOCKED, 2026-12-06**. Owner approved N1–N11 in order at F2-SB-02, each by explicit answer. Stage Q1 (story priority) and Q2 (voice) were already settled by this brief.

| Section | Decision |
|---|---|
| N1 Hook | Approved as written. |
| N2 Priya's work | Approved as written. |
| N3 Watch | Approved as written. |
| N4 How it works | Approved as written (no US-processing footnote). |
| N5 Learn | Approved as written. |
| N6 Run | Approved as written. |
| N7 Check | Approved. Revised during review: S-705 narration "A hundred ninety-six verified, fifteen held, two escalated." Later amendment A2 (owner-approved): S-704 156–158 "Held, and Priya is notified.", S-705 158–162. A1 retimed N1 (S-101 0–4.5, S-102 4.5–9, S-103 9–16); see `script/amendments.md`. |
| N8 Guide | Approved as written (AP-RULE-017; Sofia enters the fee on its own line). |
| N9 Fix | Approved as written. |
| N10 Built with IBM Bob | Revised: VO is "IBM Bob helped build this product." (deviation 6 resolved). |
| N11 Value + close | Approved as written; new tagline "Watch · Learn · Run · Check · Guide · Fix" accepted (deviation 12 resolved). |

**Owner rule (new, binding on every step):** nowhere in the video, spoken or on screen, may the words "prototype", "mock" or "fixture" appear. Oryn is called a product and everything looks real and functional, as in the first film. Internal docs, code and the project-page notes may still use those words.

### S03 product surface
### S04 human footage

S04 is not skipped: it is the Bob-footage ingest (F2-FTG-01). No presenter footage.

### S05 scaffold
### S06 scenes
### S07 assemble & polish
### S08 score

- **Q1 Music source (decided, owner, ROADMAP 0.2):** the authorized owner-approved track `demo/video/audio/music/guitar-a-minor-120bpm.mp3` (120 BPM, A minor, 4/4). Source rights and credit exactly as recorded in `demo/video/audio/hackathon-sources.json` and CREDITS. `tunetank-dreamy-soft-house-348246.mp3` is never used.
- **Q2 Sound character (decided):** a restrained bed with sparse causal effects; the storyboard `- music:` states (restrained, build, lift, drive, resolve) shape gain and low-pass only. SFX come only from the existing library `demo/video/audio/sfx/` (manifest.json, CREDITS.md); no synthesized film sound; only the rehearsal guide uses generated beeps.
- Cue timing comes from the locked picture, never from the scratch voice; speech ducking is F2-AUD-02's job (AUD-01 tucks the music by entry state only).
- **Owner verdict (2026-12-07, F2-AUD-01 form):** score approved; music level "quieter" (applied as -3 dB). The am_adam voice and the nine A6 lines were not rated. Owner request, applied in amendment A8 (film now 232 s; `demo/video/film2/work/A8-notes.md`): a section saying Oryn works for any workflow in any business that can be observed on the screen, the invoice reconciler being only an example; a new screen is allowed and modifying the locked video is authorized. It needs an amendment before F2-VO-02. See `demo/video/film2/work/AUD-01-deviations.md`.
### S09 narration

- **Q1 Voice method (decided, owner, 2026-12-07):** the owner records every narration sentence in their own voice. No TTS substitute and no voice cloning for the owner version. The AI version stays the separate scratch/AI track (`am_adam` 1.15x, `assets/voice-ai/`).
- **Q2 Recording setup (decided, owner, 2026-12-07):** a quiet room, one microphone at a consistent position, and headphones playing `audio/guide.wav`; the guide must not bleed into the microphone. Recording: Wednesday 2026-12-09 afternoon; upload and link replacement by 12:00 ET Thursday 2026-12-10.
### S10 captions & conform
### S11 mix
### S12 QA & render

- **Q1 Review priorities (F2-QA-01, 2026-12-07):** full size and 360 px phone size, including captions and dense product views; the 360 px caption cap height of 5.30 px is a measured risk, owner kept 40.5 px.
- **Q2 Delivery approval (decided, owner, 2026-12-07):** ship the AI version only; the owner version is deferred and unreviewed. The owner answered the QA-01 form (approve the AI voice, keep the A8 screen and 3:52, keep captions, accept the SFX balance, keep the 66.8 MB premix in git). The owner plays the full delivery file before upload (F2-QA-02/QA-03); no model listened.
### S13 submission assets

- **S13 (2026-12-07, owner "go with your recommendations"):** thumbnail v2 approved (launch-style, delivery frame 4200); the slide PDF (`demo/video/film2/submission/oryn-film2-slides.pdf`) and the page copy (`submission/project-page.md`) are drafts the owner reviews at the start of F2-SUB-04; the page's video link stays pending until the real upload exists. Notes: `demo/video/film2/work/F2-QA-03-deviations.md`.
### S14 upload

- **S14 grill (recommended answers, to be confirmed in the F2-SUB-04 form):** destination YouTube, unlisted; the owner uploads themselves; the owner alone presses final submit; the first film's portal entry already exists and is edited. Prompt: `docs/video/film2/work/F2-SUB-04-prompt.md`.
- **S14 answers (owner, F2-SUB-04 forms, 2026-12-07 ET):** Q1 destination YouTube, visibility Unlisted; the owner authorized the model to drive a relay tab in the owner's signed-in Chrome for the upload and (form 2026-12-07 ~16:00) for the portal edit, never pressing Publish/Submit. Q2 the exact upload run (delivery sha256 `0e134cc8…b213`, title, description, SRT as a separate track) confirmed; custom thumbnail and SRT then did not happen (see `demo/video/film2/work/F2-SUB-04-deviations.md`). Q3 final submit: the owner reports no further control exists on the already-published entry; no receipt. Slide PDF and page text approved. Real URL `https://www.youtube.com/watch?v=R_G1uy-wW08`. Evidence `demo/video/film2/submission/F2-SUB-04-evidence.md`.
