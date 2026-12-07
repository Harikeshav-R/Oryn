# Oryn stage kit (KIT-01, KIT-02, KIT-03, KIT-04, KIT-05a, KIT-05b, KIT-05c, KIT-05d, KIT-05e, KIT-05f)

Reusable **source snippets**, not nested compositions. They own no timeline and register nothing. A scene copies the markup,
style and helper functions it needs into its own `<template>`, replaces the `SCENE-` id prefix with the scene id, and appends
the helper calls to the scene's single paused GSAP timeline. Authored space is 1280x720, scaled by `--kit-scale` (1.5) to 1920x1080.

| File | Owns | Component ids (after the `SCENE-` prefix) |
|---|---|---|
| `snippets/stage.html` | STG-01 stage canvas, stage card, registration marks | `stage`, `world`, `card`, `c1`-`c3`, `marks` |
| `snippets/montage.html` | STG-12 crops, STG-13 textures | `cal`, `cal-event`, `tb`, `dlg`, `tkt`, `memory-1`/`-2`/`-3`, `memory-N-img`, `memory-fg` |
| `snippets/fonts.css` | ten `@font-face` faces (paths `assets/kit/fonts/...`) | - |
| `assets/fonts/` | ten WOFF2 faces, `PROVENANCE.md`, `licenses/` (OFL notices) | - |
| `assets/textures/` | three texture files and `slots.json` (slot ledger) | - |

Each snippet is split by `<!-- kit:begin NAME --> ... <!-- kit:end NAME -->` blocks (`style`, one block per state or crop, `script`).
The header comment of each file lists the exact copy, `data-var-text` / `data-var-src` keys, the scene variable declaration and
the example finite tween positions.

## stage.html

CSS variables on `.kit-stage`: `--kit-bone` `#F6F6F3`, `--kit-ink` `#0A0A0A`, `--kit-grid-step` 24px, `--kit-card-offset` 6px
(also `--kit-dot-alpha` .12, `--kit-card-border` 2px, `--kit-mark-arm` 12px, `--kit-mark-gap` 8px, `--kit-world-bleed` 1296px).

| State block | Example finite tweens (scene-local s) |
|---|---|
| `empty` | none |
| `card` | `kitStageEnter(tl, ["#SCENE-card"], { at: 0.5 })` -> 0.5..1.2 |
| `collage` | `kitStageEnter(tl, ["#SCENE-c1","#SCENE-c2","#SCENE-c3","#SCENE-marks"], { at: 0.5 })` -> starts 0.5/0.56/0.62/0.68, 0.7 each |

Rules: the dot grid is a child of `.kit-world`, so camera moves carry it (world space, never viewport-attached);
it extends 1296px (54 steps) past the frame, so pans up to that distance expose no edge (`kitStageAssertPan(dx, dy)`).
Only `.kit-card` carries the 6px hard shadow; product interiors in `.kit-card-body` stay flat. Crop-mark arms are 12px, 1px, 8px outside the card's outer border edge.

## montage.html

| Crop | Complete copy | Example finite tween |
|---|---|---|
| calendar `[220,120,840,440]`, event `[500,250,320,70]` | `Kestrel review` (no dates) | `kitMontageCalendarPush(tl, "#SCENE-cal", { at })` 0.5s, scale 1 -> 1.1 |
| toolbar `[300,450,680,56]` | `#ap-escalations`, `Message #ap-escalations` | `kitMontageEdgeIn(tl, "#SCENE-tb", { at })` 0.3s, 40px from right |
| dialog `[780,140,360,150]` | `Submission timed out`, `Outcome Unknown`, `Held` | `kitMontageToastIn(tl, "#SCENE-dlg", { at })` 0.15s, y -12 -> 0 |
| ticket (optional) `[180,170,420,270]` | `Exception`, `Missing Purchase Order`, `INV-48215`, `AP East` | `kitMontageSlipIn(tl, "#SCENE-tkt", { at })` 0.5s |
| texture slot N (STG-13) background `[48,40,1184,570]`, foreground `[310,130,650,390]` `Permitted work` | none (slot labels are attributes, never rendered) | `kitTextureDrift(tl, "#SCENE-memory-1-img", { at })` 0.9s, 40px left |

All helpers accept `{ reduced: true }` for a fixed end pose. Crops are flat (no stage shadow).

## STG-13 status: owner-accepted stand-ins (final)

`assets/textures/slots.json` is the slot ledger. All three files are online blurred stand-ins, not user-supplied screenshots, with no per-image
authorization. The owner accepted them as the final textures on 2026-11-22 (`status: "accepted-standin-final"`), so no shot waits on a replacement.
Never present them as source evidence, keep them dimmed to 15-25%, never render the slot labels. To swap in real screenshots later, replace the
file in place (original aspect), update `slots.json` and re-run sync.

All deviations from the inventory and prompt are in `work/KIT-01-deviations.md`; read it before building on the kit.

## Sync

```
node demo/video/stage-kit/sync.mjs [--project hackathon|launch|all] [--target <dir>] [--source <dir>] [--dry-run]
node --test demo/video/stage-kit/sync.test.mjs
```

For each project that exists (`demo/video/<name>/index.html`): `snippets/**` -> `assets/kit/snippets/**` and `compositions/kit/**`,
`assets/fonts/**` -> `assets/kit/fonts/**` (OFL notices included), `assets/textures/**` -> `assets/kit/textures/**`.
Nothing else is written, no directory is created for a missing project. Any conflict (existing differing file the kit did not write,
symlink, directory in the way) aborts the whole run with exit 1 and writes nothing. `assets/kit/.kit-sync.json` records the hashes of
copied files, so a later kit update may refresh only files the user has not edited. Unmounted files in `compositions/` are ignored by `hyperframes lint`/`check`.

## QA harness

`harness/build-harness.mjs --gsap <local gsap.min.js>` builds a disposable one-scene project under `work/harness-project/` (local time 0, 18s),
syncs the kit into it with the real `sync.mjs`, and `harness/qa-dom.js` is evaluated in its preview page for the DOM assertions.
Delete `work/harness-project/` after QA; it is never synced to a film project.

## camera.js (KIT-02, FRT-04)

`snippets/camera.js` is a script snippet: copy the whole file into the scene's `<script>` (inside `<template>`) next to the stage
`script` block. It moves only the untimed `#SCENE-world` (`.kit-world`) with GSAP `x`/`y`/`scale`, origin 0 0, `power2.inOut`.

| Helper | Inputs | Notes |
|---|---|---|
| `kitCameraFrameAt(sidecar, sceneTime, clipStart)` | scene-local s, the `<video>`'s scene-local `data-start` | clip frame shown at that time |
| `kitCameraAnchorRect(sidecar, name, frame, placement?)` | sidecar (`authored-css-1280x720`), anchor name, integer frame, clip box in the world (16:9, default full frame) | throws on a missing name, out-of-range frame or null rect |
| `kitCameraToAnchor(tl, wrapper, rect, {at, duration, scale, viewportWidth, viewportHeight, reduced})` | scene-local `at`, 0.6-1.1 s, scale 1.0-1.8, viewport default 1280x720 | rect centre lands at viewport centre; first call sets the wide pose at 0; moves must not overlap |
| `kitCameraPose(rect, {scale, viewportWidth, viewportHeight})` | same | pure pose; throws if the view passes the 1296 px grid bleed |

Read the rectangle at the landing frame: `kitCameraFrameAt(SIDECAR, at + duration, clipStart)`. Inline only the anchors a scene uses
(sidecar-shaped, full per-frame arrays); a composition may not fetch. Keep captions outside the world (sibling inside `.kit-stage`, z 80)
so they stay viewport-fixed. The camera never clamps to the clip: framing near a clip edge shows the dot grid (owner decision).
Tests: `KIT_GSAP=<local gsap.min.js> node --test demo/video/stage-kit/camera.test.mjs`.

## Camera harness and preview editor (KIT-02, FRT-05)

`harness/build-camera-harness.mjs --gsap <local gsap.min.js>` builds `work/harness-camera-{hackathon,launch}/`: 180 s roots with one
QA scene framing a real clip (`hk-h4a-enroll` at 82 s, `lk-l4-privacy` at 32 s) from its sidecar, plus a copy of `harness/editor.html`.
Evaluate `harness/qa-camera.js` in each composition preview. The editor (`Hackathon`, `Launch`, `Play`, `Pause`, `Frame`, readout,
`Safe areas`, `Capture frame`; frames 0-5399; arrows ±1, Shift+arrows ±30, Home/End) must be served by the same preview server as its
composition: `http://localhost:<port>/api/projects/<id>/preview/editor.html?hackathon=<api url>&launch=<api url>`. Guides exist only in
the editor; `Capture frame` opens the server's own clean frame render. Evaluate `harness/qa-editor.js` there at frame 0.
Delete `work/harness-camera-*` after QA. Deviations: `work/KIT-02-deviations.md`; rebuild and QA steps: `work/KIT-02-notes.md`.

## type.html (KIT-03: STG-04, STG-05, STG-16, FRT-06)

`snippets/type.html` is a source snippet like stage.html: copy fonts.css, the stage.html `style` block and its own `style` block,
the groups you need, and its `script` block (after the stage `script` block) into the scene template; replace `SCENE-`; append the
helper calls to the scene's one paused timeline. All type is a sibling of `#SCENE-world` inside `.kit-stage` (kinetic z 60,
lower-third z 70, captions z 80), so the camera and the footage crop never move it.

| Group | Owns | Variables (`data-var-text`) | Helpers (scene-local s) |
|---|---|---|---|
| `presenter` | timed presenter `<video>` (take `TAKE`), full frame inside the world, subject `[700,80,400,500]` | - | crop: `kitCameraToAnchor(..., KIT_CAMERA_FULL, { scale: 1.06 })` |
| `kinetic-footage`, `kinetic-stage`, `kinetic-scramble` | hook / statement lines (Plex Mono 44-48/52, -0.025em; white on ink .6 over footage, ink on bone) | `kinetic-text`(`-N`) | `kitTypeTypewriter`, `kitTypeLines`, `kitTypeWeight`, `kitTypePulse`, `kitTypeScramble`, `kitTypeShift`, `kitTypeOut` |
| `lower-third-hackathon`, `lower-third-launch` | stage card `[64,506,506,84]` / `[84,516,506,84]`, shadow ends y596 / y606 | `presenter-name`, `presenter-school`, `presenter-credit` (hackathon, `data-credit="on"`) | `kitTypeLowerThirdIn` (slide 20 px / 500 ms, school 300 ms), `kitTypeLowerThirdOut` |
| `subtitle` | FRT-06 host `[128,630,1024,58]`, one cue per voiced entry, white Plex Mono 600 15 px on ink, one line | `subtitle-text`(`-N`) | `kitSubtitleFit` (once, at build) |

Timing positions, exact copy and the variable declaration are in the file header. Every helper takes `{ at, reduced }`; footage lines
must fit the clear area `[80,110,520,360]` (helpers throw). Silence: no cue, nothing drawn (KIT-02 D10). Captions are approved
narration only; cue windows follow the transcription (VO-03 / VO-04).

QA harness: `harness/build-type-harness.mjs --gsap <local gsap.min.js>` builds `work/harness-type-{hackathon,launch}/` (180 s roots,
scenes at storyboard times, empty labelled presenter slots because no footage exists yet); evaluate `harness/qa-type.js` in each
composition preview. STG-16 shoot graphics (framing overlay, take check, slate): `harness/shoot-guide.html`, never a composition.
Delete `work/harness-type-*` after QA. Deviations: `work/KIT-03-deviations.md`; rebuild, QA and PENDING clauses: `work/KIT-03-notes.md`.

## identity.html (KIT-04: STG-02, STG-03, FX-05 ring-close)

`snippets/identity.html` is a source snippet like stage.html: copy fonts.css, the stage.html `style` block and its own `style` block,
the groups you need INSIDE `#SCENE-world` (identity is world content, so camera.js moves it), the stage `script` block, camera.js if
used and its own `script` block; replace `SCENE-`; append the helper calls to the scene's one paused timeline. KIT-05f owns the
morphs (orbit -> O, chips -> `Governed agent`) and the glitch; KIT-05e the end card; HK/LK scenes the lifecycle micro-artifacts.

| Group | Owns | Variables (`data-var-text`) | Helpers (scene-local s) |
|---|---|---|---|
| `orbit` | three open rings r 18/31/44 units (2 px at the 133.333 px default), 32 deg gap at one o'clock, node on the middle ring, hidden centre node | - | `kitOrbitAssemble` (H-006), `kitOrbitTrace` (L-024/L-025), `kitOrbitNodeTravel` (L-030), `kitIdFade` |
| `wordmark` | `Oryn`, Space Grotesk 700 80 px, drawn open-ring O | `wordmark` | `kitWordmarkBuild`, `kitWordmarkIn` (H-007 inward 12 px, L-031 per letter) |
| `credit` | H-007 / H-008 credit lines | `identity-credit`, `identity-track` | `kitIdFade` |
| `chips` | five stage chips around the mark | `agent-chip-1`..`agent-chip-5` | `kitChipsIn`, `kitChipsConverge` |
| `lifecycle` | r 230 ring, 14 nodes at 360/14 (Publish at twelve), single and pair labels, `CLOSED LIFECYCLE`, release -> observe chevron | `lifecycle-heading` | `kitLifecycleSetup` (once, first), `kitLifecycleDraw`, `kitLifecycleReveal`, `kitLifecycleLabels`, `kitLifecycleLinkIn`, `kitLifecycleProgress` |
| `lifecycle-overlay` | [930,100,260,260] stage card, small ring, current label | `lifecycle-label` | `kitLifecycleSetup`, `kitLifecycleProgress` |
| `microcards` | six label-only stage cards outside the ring | - | `kitLifecycleCardsIn` |

FX-05: `kitVerifiedRingClose(tl, rings, at, { event: "independent-readback" | "cohort-3-of-3", visibleAt, readbacks, verified }, { reopen, reduced })`
closes 0.4 s, holds 0.4 s, reopens 0.3 s on the caller's timeline, only at a visible readback (H-094) or the 3/3 cohort readback
(L-142); it throws for a submission, an approval or a missing event. `{ reopen: false }` + `kitVerifiedRingReopen` split it across
a cut. `data-kit-closed="verified-release"` is the static closed end-card variant (launch end card only). Cyan: `kitLifecycleProgress`
steps `{ at, current, executing, until }`; only a simulator, job or regression run is `executing`; at most one node is cyan.

QA harness: `harness/build-identity-harness.mjs --gsap <local gsap.min.js>` builds `work/harness-identity-{hackathon,launch}/`
(180 s roots, scenes at storyboard times, labelled harness-only verification markers); evaluate `harness/qa-identity.js` in each
composition preview. Delete `work/harness-identity-*` after QA. Deviations: `work/KIT-04-deviations.md`; rebuild, QA and PENDING:
`work/KIT-04-notes.md`.

## diagrams.html (KIT-05a: STG-06, STG-07, GAP-STG-H-mismatch / -stat / -sources)

`snippets/diagrams.html` is a source snippet like stage.html: copy fonts.css, the stage.html `style` block and its own `style`
block, the groups you need INSIDE `#SCENE-world` (world content: camera.js moves them, H-022 1 -> 1.1), the stage `script` block,
camera.js if used and its own `script` block; replace `SCENE-`; append the helper calls to the scene's one paused timeline.
Every group root is an untimed full-frame `.kit-dg`. KIT-05f owns the paper wipe and zoom-throughs, KIT-05d the hatch sweep,
type.html the H-012/H-013 kinetic lines, HK/LK scenes the product crops and the APP-02 Kestrel values.

| Group | Owns | Variables (`data-var-text`) | Helpers (scene-local s) |
|---|---|---|---|
| `roles` | role cards [180,220,300,160] / [810,220,300,160], three abstract exception slips | `role-1-name`, `role-1-title`, `role-2-name`, `role-2-title` | `kitDgRise` (H-017) |
| `stat` | cost/time card [280,180,720,330], two columns, source inset 24 | `stat-cost`, `stat-duration`, `stat-caption`, `stat-source` | `kitStatIn` (H-018), `kitStatBroaden` (H-019) |
| `stat-exception` | 32 px headline card (H-138) | `stat-exception`, `stat-source-2` | `kitStatXIn` |
| `why` | `Why?` card, McKinsey line; Gartner line hidden until primary-source verified | `why`, `why-source-1`, `why-source-2` | `kitWhySources` (once), `kitDgDrift` for the scene's crops |
| `investigation` | Priya card + `Investigation required` (H-026) | `role-1-*`, `investigation` | `kitDgFade` |
| `failure-click` | click panel (checks) vs business-result panel; variants `data-kit-click`, `-label`, `-result` | `failure-tag`, `failure-label`, `-2`, `-3`, `-6` | `kitFailChecks`, `kitDgRise` (L-018) |
| `failure-mismatch` | abstract differing fields, broken neutral connector [570,300,140,4]; `data-kit-labels` | `failure-tag`, `failure-label`, `-4`, `-5` | `kitFailConnector` |
| `failure-path` | idle dashed path, `Result not verified` (H-024) | `failure-label` | `kitFailPath`, `kitDgRecede` (document) |
| `failure-doc` | abstract Kestrel v1/v2 sheets, fee row after the subtotal | `failure-label-8`, `-9` | `kitDocFee` |
| `failure-status` | `Unverified` with the hatch beside it (L-022) | `failure-label-7` | - |

Glyphs: check only beside the click; question circle = not verified / unverified / investigation; not-equal square = mismatch;
hatch swatch = unknown. No warning triangle (decision 9), no cyan, no amounts (decision 14); the helpers throw on untruthful input.
Timing positions, exact copy and the variable declaration are in the file header.

QA harness: `harness/build-diagrams-harness.mjs --gsap <local gsap.min.js>` builds `work/harness-diagrams-hackathon/` (180 s root,
scenes at storyboard times, harness-only crop slots and wipe slot); evaluate `harness/qa-diagrams.js` in its composition preview.
Delete `work/harness-diagrams-*` after QA. Deviations: `work/KIT-05a-deviations.md`; rebuild, QA and PENDING: `work/KIT-05a-notes.md`.

## diagrams.html AI boundary (KIT-05b: STG-08, GAP-STG-H-ai-detail / -future, L-042, L-045)

Same mount as the KIT-05a groups (world content inside `#SCENE-world`, `.kit-card` from stage.html, diagrams `style` and
`script` blocks). Wording follows `docs/architecture/cloud-inference.md`: local deterministic capture, masking and encrypted
private evidence stay on the device; only a purpose-authorized request passes the gate to the Oryn-managed LiteLLM gateway
and an approved cloud model; model assistance is `Suggested`; the oracle and the evidence box are independent of it; people
hold review authority; on-device inference is a later, optional direction, never a current route.

| Group | Owns | Variables (`data-var-text`) | Helpers (scene-local s) |
|---|---|---|---|
| `ai-boundary` | device [120,180,370,300] with three masked rows, purpose gate [510,270,180,100], gateway [710,190,220,100], cloud [960,190,200,100], route footnote, five assistance cards, oracle, evidence box, human review [990,430,210,100], connectors, unauthorized branch + stop octagon | `ai-boundary-label` (device heading), `-2`..`-13`, `-17` | `kitAiSetup` (first; states `empty` / `local` / `blocked` / `route` / `full`, `branch`), `kitAiDevice` (H-037), `kitAiMask` (H-038), `kitAiRoute` `blocked` (H-039) / `allowed` (H-040), `kitAiFootnote` (H-041), `kitAiFan` (H-042), `kitAiForward` + `kitAiSuggested` / `kitAiOracle` / `kitAiEvidence` (H-043-H-045), `kitAiHumanGate` (H-046), `kitAiAuthority` (H-047) |
| `ai-future` | v1.0 route label, detached dashed future card [620,500,330,52]; `data-kit-future-label` later / name | `-18`, `-19`, `-20` | `kitAiFuture` (H-142, label H-143); mount with `ai-boundary` `{ state: "route", branch: false }` |
| `ai-custody` | L-042 device, transient cloud inference, reviewed contribution branch, organization glyph | `-14`, `-15`, `-16` | `kitAiCustody` (lines 0.7 s) |
| `ai-private-shared` | L-045 private card and reviewed contribution either side of a static rule | `-21`, `-16` | `kitAiSplit` (0.5 s apart) |

Truth rules live in the API (`kitAiBuild`, `kitAiFutureBuild`, `kitAiCustodyBuild` and the helpers throw): no check, seal or
approval wording on model output; no route bypasses the gate; the unauthorized branch stops outside the gate and short of
the gateway; the gate opens only after the authorized arrow reached it; the human gate follows the proposal and is reached
only from it; nothing leaves it; the future card is dashed, detached and never connected. No cyan, no sound, no network.
Exact copy, geometry and timing positions are in the file header.

QA harness: `harness/build-boundary-harness.mjs --gsap <local gsap.min.js>` builds `work/harness-boundary-{hackathon,launch}/`
(180 s roots, scenes at storyboard times, QA-only state / reduced / guards / crop scenes); evaluate `harness/qa-boundary.js` in
each composition preview, and re-run `qa-diagrams.js` for KIT-05a. Delete `work/harness-boundary-*` after QA. Deviations:
`work/KIT-05b-deviations.md`; rebuild, QA and PENDING: `work/KIT-05b-notes.md`.

## evidence.html Bob frame (KIT-05c: STG-09, GAP-STG-H-handoff, H-048-H-056)

`snippets/evidence.html` is a source snippet like stage.html: copy fonts.css, the stage.html, type.html (captions), identity.html
and evidence.html `style` blocks; put `bob-handoff` then `bob-frame` INSIDE `#SCENE-world`; copy identity.html's `wordmark` group
as a sibling of the world (`data-align="start" style="--kit-wm-x:96px; --kit-wm-cy:96px;"`); scripts: stage, camera.js, identity,
evidence, then the calls. The recordings are the real BOB-14 files, copied unchanged to the project's `assets/footage/`.

| Group | Owns | Variables | Helpers (scene-local s, H-048 = 0) |
|---|---|---|---|
| `bob-frame` | stage card fitted to the 16:10 recordings at the STG-09 box height, outer [184.779,40,910.442,570]; five timed muted clips directly in the scene (enter 0-1, code 1-2, review request 2-3, response 3-5, held outcome 5-8); two hidden fact spans | `data-var-src` `bob-footage` (review), `bob-footage-2` (enter), `bob-footage-3` (code); `data-var-text` `bob-review-result`, `bob-outcome` (metadata, never drawn) | `kitBobFrameBuild` (first), `kitBobCamera` (measured anchors `bob-panel`, `prompt`, `request`, `response`, `summary-done`, `outcome`), `kitBobAnchorRect`, `kitBobAim` |
| `bob-handoff` | flat SC02 window [279,157,802,452] behind the frame | `data-var-src` `enroll-frame` (real SC02 frame 0) | `kitBobHandoff` (H-055 1 -> .65 toward frame-right), `kitBobOryn` (identity wordmark `Oryn`) |

Truth rules live in the API: nothing is drawn over the recording (no cursor, highlight, check or text), only BOB-14 files,
muted, no playback control or rate, in-points inside the file, object-fit contain at the source aspect, facts verbatim from
BOB-14 and never a fix / pass / verification, the camera frames only measured anchors the recording shows. No cyan, no sound.
H-056's zoom-through is KIT-05f, its cursor FRT-01 / HK-05.

QA harness: `harness/build-evidence-harness.mjs --gsap <local gsap.min.js>` builds `work/harness-evidence-hackathon/` (180 s root,
H-048-H-055 at 73 s, H-056 at 81 s, QA-only reduced and guards scenes); evaluate `harness/qa-evidence.js` in its composition
preview. Delete `work/harness-evidence-*` after QA. Deviations: `work/KIT-05c-deviations.md`; rebuild, QA and PENDING:
`work/KIT-05c-notes.md`.

## evidence.html collage and privacy sweep (KIT-05d: STG-10, STG-11, FX-04, GAP-STG-H-memory)

Same mount as the Bob groups: copy fonts.css and the stage, type (captions), montage (memory-collage only) and evidence
`style` blocks; groups INSIDE `#SCENE-world`; scripts: stage, camera.js (if used), evidence, then the calls. A dark scene sets
`data-kit-tone="dark"` on `.kit-stage`. Never mount these groups inside `.kit-bob-card`.

| Group | Owns | Variables | Helpers (scene-local s) |
|---|---|---|---|
| `knowledge-ribbons` | L-057: `Evidence`, three abstract source cards [160,180/310/440,230,115], empty `Candidate workflow` outline [560,250,300,180], separate commitment card [880,460,250,100], three 1 px ribbons; D1-D3 captions via `data-kit-captions` off / short / full | `knowledge-label`, `-2`, `-3`, `knowledge-demo`(`-2`,`-3`), `knowledge-demo-full`(`-2`,`-3`) | `kitKcRibbons` (0.7 s), `kitKcCardsIn` (0.5 s, 0.1 s stagger) |
| `knowledge-collage` | L-147: four cards at the inventory boxes on the dark stage, depth by scale, 2-D drift; `data-kit-form` short / full | `knowledge-label-3`..`-8` | `kitKcDrift` (0.7 s, 0.1 s apart) |
| `memory-collage` | H-128: two stage frames [150,100,500,260] / [630,330,500,260] holding montage.html's `memory-1` / `memory-2` `.kit-texture` (dimmed .2), two `Reviewed evidence` cards beside them | `memory-label` (texture keys stay montage.html's) | `kitMemDrift` (20 px, 0.6 s) |
| `privacy-mask` | STG-11: panel [260,160,760,340], `BANK ACCT` / `TAX ID` / `CARD` beside opaque 380x38 fields, `Masked on device`, boundary x970 + lock, optional `REMOVED` (`data-kit-removed`) | `masked-field`(`-2`,`-3`), `masked-note`, `masked-removed` | `kitMaskSweep` (0.3-0.5 s, 70-120 ms), `kitMaskBoundary` (after the sweep) |
| `unknown-hatch` | FX-04 unknown: region [760,340,200,40], `Unverified` or `Outcome Unknown` + `Held` outside it; `data-kit-tone` light / dark | `unknown-status`(`-2`,`-3`) | `kitHatchSweep` (L-022 0.5 s) |

Truth rules live in the API (`kitMaskBuild`, `kitHatchBuild`, `kitKcBuild`, `kitMemBuild` and the helpers throw): masks and hatch
regions are empty and opaque from frame 0 (only the stroke layer is revealed), never behind a label, never faded; privacy is
paired with `Masked on device`, unknown with its own wording, never swapped; the boundary follows the sweep; demonstrations keep
person · time · ID verbatim and in order; the commitment is never connected; textures are dimmed context in their own frames,
never evidence, never in a card. No cyan, no triangle, no verification wording. The pause control is product (BOB-04 / SC03).

QA harness: `harness/build-collage-harness.mjs --gsap <local gsap.min.js>` builds `work/harness-collage-{hackathon,launch}/`
(180 s roots, scenes at storyboard times, QA-only hatch / reduced / variants / guards scenes); evaluate `harness/qa-collage.js`
in each composition preview, and re-run `qa-evidence.js` (shared snippet). Delete `work/harness-collage-*` after QA.
Deviations: `work/KIT-05d-deviations.md`; rebuild, QA and PENDING: `work/KIT-05d-notes.md`.

## end-card.html (KIT-05e: STG-14, STG-15, GAP-STG-H-impact / -url / -credit, GAP-STG-L-14)

`snippets/end-card.html` is a source snippet like stage.html: copy fonts.css and the stage, type (captions), identity (end-card
lockup) and end-card `style` blocks; groups INSIDE `#SCENE-world`; scripts: stage, camera.js (if used), identity (end card),
end-card, then the calls. The `Oryn` wordmark and orbit are identity.html's groups, consumed at the end-card positions, never redrawn.

| Group | Owns | Variables (`data-var-text`) | Helpers (scene-local s) |
|---|---|---|---|
| `intent` | L-075-L-079: `Create Agent`, fixed-height stage pill [230,310,820,72] (two 16/24 mono lines, caret, send glyph), candidate card [230,140,820,440] with seven rows ending `Unverified branch` + question circle | `agent-intent` | `kitIntentSetup` (first; empty / focused / partial / full / submitted / candidate), `kitIntentGrow`, `kitIntentFocus`, `kitIntentType` (30-32 cps), `kitIntentSubmit`, `kitIntentCandidate` |
| `url` | white URL pill, `data-kit-cut` hackathon [300,470,680,52] 18 px / launch [330,470,620,52] 15 px | `project-url` | `kitUrlSetup`, `kitUrlGrow`, `kitUrlCaret`, `kitUrlType` (28-34 cps, segments) |
| `credit` | one exact credit per cut: launch above the URL, hackathon full credit below it | `end-credit`, `end-credit-2` | `kitEndCreditIn` |
| `end-marks` | crop marks around the end card, per cut | - | - |
| `impact` | H-133-H-135: three compositions in sequence (headline card, three evidence cards -> reviewed procedure, `Evidence` -> `Decision` over an outlined person) | `impact-label`, `-2`..`-5` | `kitImpactSetup`, `kitImpactRise`, `kitImpactShow`, `kitImpactLinks`, `kitImpactLabels` |
| `next-steps` | STG-15 variant (no beat): three stage cards + dashed, detached future item | `next-step`, `-2`..`-4` | `kitEndNextIn` |

Lockups: `kitEndLockup(tl, { cut, wordmark, orbit, at })` (H-148 centred wordmark .9 -> 1; L-171 orbit at (480,285) + `Oryn` at x590).
The mark stays open; `kitEndMarkClosed(..., { event: "cohort-3-of-3", readbacks: 3, verified: 3, entry: "L-142" }, { cut: "launch" })`
is the only way to the static closed variant. Pills grow by clip-path insets on three layers (shadow, outline, face), never by width.
Truth rules live in the API: exact intent / URL / credit strings, typing never faster than its range, caret after the last character
inside the visible pill, no model selector, link or control, submission never released / deployed, `Unverified branch` always after
submit, the future item never current, no numbers, traction, cyan, triangle, check or seal. Timing positions are in the file header.

QA harness: `harness/build-endcard-harness.mjs --gsap <local gsap.min.js>` builds `work/harness-endcard-{hackathon,launch}/`
(180 s roots, scenes at storyboard times, QA-only state / reduced / variant / closed / guards scenes); evaluate `harness/qa-endcard.js`
in each composition preview. Delete `work/harness-endcard-*` after QA. Deviations: `work/KIT-05e-deviations.md`; rebuild, QA and
PENDING: `work/KIT-05e-notes.md`.

## transitions.js (KIT-05f: FX-02, FX-03, FX-05 glitch, GAP-STG-H-paperwipe)

`snippets/transitions.js` is a script snippet like camera.js: copy the whole file into the scene's `<script>` AFTER the other kit
script blocks, append `kitTransition` calls to the scene's one paused timeline, then call `kitTrCheck(tl)` once, last. Both sides of
a transition are scene-local children of the same scene: full-frame untimed layers inside `#SCENE-world`, the incoming one after
the outgoing one and opaque (a `.kit-grid` child or full-frame media). It never transforms `.kit-world` (camera.js), a `.clip`,
media, a caption or an element another helper animates; captions stay above every layer.

| Kind | Targets | Options (scene-local s, 30 fps) | Storyboard beats |
|---|---|---|---|
| `zoom-through` | `{ out, in }` | `at`, `duration` 0.3-0.9, `scale` 1.0-1.8, `origin`, `aperture`, `radius`, `inFrom`, `inTo` | H-009, H-013, H-026/H-027, H-056, L-008, L-034, L-046, L-166 |
| `slice` | `{ out, strips: [3] }` | `at`, `duration` 0.4-0.6, `bands` (80-180 px, above y630), `dirs`, `distance` | L-020 |
| `paper-wipe` | `{ out: v1, in: v2, edge }` | `at`, `duration` 0.4-0.8, `outFrom`, `inFrom`, `slant` | H-023 (diagrams.html `failure-doc`, edge markup in the header) |
| `morph` | `{ from, labels, to, toLabel }` | `mode` converge / collapse / resolve / grow, `duration` 0.5-0.8, `stagger` 2-3 frames, `overshoot` <= 2 %, `arrive`, `reveal`, `fromRect` | H-007, H-010 (`Governed agent` markup in the header), L-023, L-165, L-053 (product) |
| `glitch` | `{ el }` | `at`, `seed`, `amplitude` 2-4 px: one 100 ms (3-frame) event | H-022, H-024 |
| `match-cut` | `{ out, in }` | `at`, `outRect`, `inRect`, `scale`, `settle` 0.6-1.1 | H-015, L-021 |

Every call returns its schedule (`first`, `mid`, `last`, `overlap`, `cut`); `{ reduced: true }` snaps each kind to its destination
at `at` (glitch adds nothing). Reuse instead of re-animating: KIT-04 `kitChipsConverge` (H-010, L-029), KIT-05c `kitBobHandoff`
(H-055), KIT-05e `kitIntentCandidate` (L-079), KIT-04 `kitVerifiedRingClose` (ring-close). Truth and safety rules live in the API
(36 refusals): no blank frame, labels out before outlines overlap, separate destination labels, uniform scale only, localized
seeded glitch, opaque incoming layers, bands above the subtitle strip, no cyan, filters or 3-D.

QA harness: `harness/build-transitions-harness.mjs --gsap <local gsap.min.js>` builds `work/harness-transitions-{hackathon,launch}/`
(180 s roots, one scene per beat at storyboard times with both sides as scene-local children, real clip copies and real-frame stills,
QA-only reduced / owned-source morph / guards scenes); evaluate `harness/qa-transitions.js` in each composition preview. Delete
`work/harness-transitions-*` after QA. Deviations: `work/KIT-05f-deviations.md`; rebuild, QA and PENDING: `work/KIT-05f-notes.md`.
