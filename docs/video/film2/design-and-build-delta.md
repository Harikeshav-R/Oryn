# Film 2 — design and build delta

This document changes only the Film 2 rules below. `docs/video/oryn-demo-design-and-build.md` remains authoritative for all other design and build decisions; `tokens/tokens.json` is the Film 2 token contract. The claims ledger and `work/F2-SB-01-deviations.md` govern story facts and resolve fixture conflicts. All coordinates are authored CSS pixels, with origin at the upper left. Stage-kit changes are additive; do not alter the appearance or behaviour of existing cuts.

## Clock, frame and safe areas

Author at 1280×720 CSS px. Capture the product at DPR 2, 2560×1440; deliver 1920×1080 at 30 fps. Film duration is 232.0 s (A8; was 224.0 s), exactly 6,960 frames. Use half-open time intervals; the final frame is 6959. At 120 BPM, one beat is 0.5 s or 15 frames, starting at frame 0. Scene hard cuts and cue positions follow that grid; animation may finish between beats.

Keep essential product controls, values and state labels above authored y600, including after camera framing and during transitions. Captions and the progress rail stay viewport-fixed siblings of the camera world; do not place either inside the moving product layer. Keep product actions clear of the rail when it is visible.

## Captions

Film 2 replaces the old SO-O4 13–15 px one-line subtitle rule and the old fixed-height subtitle host. Use IBM Plex Mono 600, 27 px authored / 40.5 px at delivery, line-height 1.25 (33.75 px authored), white `#FFFFFF` on ink `#0A0A0A`, maximum two lines. The strip spans x128–1152, width 1024, with bottom edge y688. Use 10 px vertical padding, `box-sizing: border-box`, and content-driven height:

| Cue | Line box height | Strip height | Exact strip y-range, half-open |
|---|---:|---:|---|
| One line | 33.75 | 53.75 | [634.25, 688) |
| Two lines | 67.5 | 87.5 | [600.5, 688) |

Give the text 24 px horizontal inset; wrap at word boundaries and preserve the full approved transcription. Never shrink below 27 px or clip a third line: split a cue at a natural phrase, respecting its actual word timings. Use separate burned-in caption compositions and `.srt` files for AI and owner voices. Silence has no visible strip. At 360 px playback width, inspect rendered frames on a phone-sized view and confirm both lines are legible without covering essential UI; revise cue breaks or picture framing, not font size.

## Progress rail

The viewport-fixed band is y16–44, height 28. Use six 28 px high pills in this order: Watch · Learn · Run · Check · Guide · Fix. Typography is IBM Plex Mono 500, 13 px. Explicit pill widths and positions, including 8 px gaps, are:

| Pill | x | width | right edge |
|---|---:|---:|---:|
| Watch | 332 | 100 | 432 |
| Learn | 440 | 100 | 540 |
| Run | 548 | 72 | 620 |
| Check | 628 | 100 | 728 |
| Guide | 736 | 100 | 836 |
| Fix | 844 | 104 | 948 |

Total width is 616 px: `(1280 − 616) / 2 = 332`. Center each pill's label and reserve space for a 12 px state glyph without shifting the label between states. Use a 4 px corner radius. Active is ink fill with white text; done has no fill, ink text and a check glyph; future has a 1 px `#DFDFD8` outline and ink text. Glyphs and labels, not colour alone, carry state.

Show only in N3 [32,50) and N5–N9 [68,198). N3 activates Watch; N5 Learn; N6 Run; N7 Check; N8 Guide; N9 Fix. Earlier stages are done and later stages future. N4 and N1, N2, N10, N11 have no rail. Enter during 32.0–32.5 and 68.0–68.5 with 8 px downward travel and opacity 0→1; exit during 49.5–50.0 and 197.5–198.0 with 8 px upward travel and opacity 1→0. Use `power2.out` for entrance and `power2.in` for exit. At internal N5–N9 cuts retain the host and switch state on the cut without sliding the rail. Reduced motion sets the same end states immediately.

## Agent presence, typing and state

While the agent is executing, use a `#2FD8FF` arrow with a bot glyph and pill label `Agent · Supplier Invoice Reconciler v1.0`; keep the arrow hotspot at its tip. Agent cursor is distinct from the ink arrow of a human, labelled with that person's first name. Agent cursor and labels must not obscure the action target. On stop, immediately replace cyan with neutral ink/dark styling; a stopped cursor is not an executing indicator. Resume cyan only on an actual resumed execution. Human observation and other passive states never use cyan.

Dock the Agent log panel to the right, 320 px authored wide. Use monospaced lines in the exact shape `HH:MM:SS  <glyph> <plain-English action — real values>`; newest line appears at the bottom. Type log text deterministically at 40 characters/s and field text at 18 characters/s, driven by film frame rather than wall clock. The detail shows INV-48210, PO-1031 and $6,240.00, and the authorization for submitting; never imply that posting authority comes from AI output. Keep fields and the active log line above y600. Preserve the base cursor travel and click conventions except for the agent's execution colour and label.

## Agent wall and detail-to-wall transition

Use a 4-column × 3-row grid of 12 miniature Gmail/NetSuite windows. The wall content area is x48–1232 and y128–582. Tiles are 284×142 px with 16 px horizontal and 14 px vertical gaps. Tile x positions are 48, 348, 648, 948; y positions are 128, 284, 440. Thus the grid ends at x1232 and y582, leaving all essential content above y600. Tile 1 is [48,128,284,142]. Each tile has its own agent cursor and three-line log, with deterministic, frame-derived staggered phases. Cursor cyan appears only for that tile's executing interval. Use fixture values, not invented screen text.

Place `JOB-0118 · 214 invoices` in a header above the grid, with counters `Processed`, `Outcome Verified`, `Held`, `Escalated`. Counters climb from the deterministic JOB-0118 case sequence; 214 processed is the terminal count, not a claim that all were verified. INV-48219 shows `Held — amount differs from PO`; the agent does not guess. Final outcomes are 196 verified, 15 held, 2 escalated and 1 observed complete but not verified. The last case is held operationally but remains a separate tally category, not a sixteenth entry in the 15 held count.

At film 120.0 s, mount the wall clip at local frame 0 over the held last detail frame. Wall tile 1 frame 0 must match the detail clip's last frame: INV-48210 in the same visible state. From 120.0 to 121.0 s (30 frames, two beats) cross-fade: the detail layer's opacity goes 1→0 and the wall layer's 0→1, both on `power2.inOut` (the two always sum to 1). Nothing is scaled, translated or clipped (owner rule A4, no zooms). Tile 1 holds the same window throughout, so the dissolve lands on the matched state. Do not animate the media elements themselves or move captions and rail. The wall clip draws its own header and counters; the stage adds only the `38 min` badge (slot x372–512, y72–104, beside the title) and the comparison card. The wall video continues to the section end at 144.0 s.

## Verification

Use distinct glyphs and exact labels: check + `Outcome Verified`; hollow circle + `Observed Complete — Not Verified`; pause bars + `Held`. Glyphs may carry status hue; label text stays foreground and never depends on colour alone. Evidence rows read `NetSuite bill record` and `Payment schedule`; show `PAY-1207` where the schedule is present. A verified stamp appears only after both readbacks. INV-48213 has no bill record: show the not-verified state, then Held and Priya's notification; never show a verified check for it. The film-only labels do not replace first-film labels.

## How it works: N4, 50.0–68.0 s

Derive a new, simpler four-node group from the existing `diagrams.html` AI-boundary visual language: flat evidence interiors, 2 px ink stage-card outlines, 6 px hard shadows on stage cards only, and neutral 1.5 px connectors. Place it inside the moving world; captions remain outside it. Hide the progress rail. Four equal 260×224 cards sit at y180, with x positions 64, 360, 656, 952; adjacent gaps are 36 px. Their connector centreline is y292; connector segments run x324–360, 620–656 and 916–952, ending at the next card edge. Keep all copy inside its card and above y404.

| Node | Heading | Interior copy |
|---|---|---|
| 1 | Laptop | `Capture · exclusions · masking stay here` |
| 2 | Oryn | `Cloud AI through Oryn's gateway builds playbooks and agents` |
| 3 | People | `Approve before anything runs` |
| 4 | Your apps | `Agent works; results checked against the system of record` |

Show local capture, exclusion and masking on the laptop, and only an authorized request through the Oryn gateway. Model output is advisory, not authority; the People node is the approval gate before action. Connector 3→4 denotes authorized execution and independent result readback, not approval by the model. No cyan or success seal on model output.

| Absolute time | Event |
|---|---|
| 50.0–50.5 | Laptop enters; protected fields are already opaque. |
| 53.5–54.5 | Draw Laptop→Oryn (53.5–54.0), then reveal Oryn (54.0–54.5). |
| 57.5–58.5 | Draw Oryn→People (57.5–58.0), then reveal People (58.0–58.5). |
| 61.5–62.5 | Draw People→Your apps (61.5–62.0), then reveal Your apps (62.0–62.5). |
| 62.5–68.0 | Hold complete diagram; preserve reading time and caption clearance. |

Node and connector reveals use finite 0.5 s motion; no connector passes through text. Reveal times follow the storyboard (S-401–S-404, one node per narrated sentence) and each node's copy is on screen at least 0.3 s per word after it settles.

## Hook, value and close

N1 [0,16) uses a dark ink stage, high-contrast white kinetic type and three short product flashes: agent cursor in NetSuite from `f2-n6-agent-detail`, 12-window wall from `f2-n6-agent-wall`, then the verified stamp from `f2-n7-verify`. Mount the same source videos again with explicit media offsets; never synthesize a different product state. Cuts land on the 0.5 s beat grid. Keep caption strip unobstructed and avoid placing flash content behind essential type. Order the story as the team problem, question, then the one-sentence Oryn definition with the Oryn mark by 16.0 s. Priya and her team, not Priya alone, match 420 invoices weekly. Text remains legible for at least 0.3 s per word after settling; flashes are visual accents, not the sole carrier of essential facts.

N11 [212,218) uses the value view and a stage card: `63 hours a week of matching → ~6 hours of review. Every posted bill checked.` These are illustrative story metrics, not measured production results; do not show a disclosure tag. At 218.0 s cut to the A8 generality screen ("That was one example", then "Any workflow, in any business that can be observed on a screen" with eight generic workflow cards, the last a dashed "Your workflow"); at 226.0 s cut to the end card and hold it through 232.0 s, a full 6 s. Show the Oryn mark, approved tagline and `https://github.com/Harikeshav-R/Oryn`; preserve identity and URL kit conventions. Do not add customer, traction or certification claims.

## Bob frame

N10 [198,212) reuses the KIT-05c Bob frame from `evidence.html` with selected excerpts from `demo/video/footage/bob-code.mov` and `bob-review.mov`. Preserve source aspect, mute recording audio, play selected source media at normal playback rate and retain existing redactions. The footage itself contains sped-up middle sections; a persistent caption outside the recording must say `Middle section sped up`. Do not overlay text, pointers or marks on the recording. Exclude the incorrect `28, not 34` remark. Narration and copy must follow C-19: the owner says Bob helped build the prototype, while the footage shows a build check and review; never attribute Film 2 additions to Bob.

## Film 2 colour use

| Token | Value | Film 2 use |
|---|---|---|
| Bone | `#F6F6F3` | Light stage and source material. |
| White | `#FFFFFF` | Caption and active rail text. |
| Ink | `#0A0A0A` | Dark stage, caption strip, text and active rail fill. |
| Hairline | `#DFDFD8` | Future rail outline and quiet boundaries; not status text. |
| Arc cyan | `#2FD8FF` | Agent cursor, simulator, job or regression only while actually executing; immediately dark/neutral on stop. Never success, passive observation or decoration. |

## Stage-kit additive extension map

Snippets are source blocks, not compositions or ES modules. The names below are proposed globals/CSS custom properties added to the copied snippet blocks, not existing exports. Follow each file's `kit:begin`/`kit:end`, `SCENE-` prefix, `data-var-text`/`data-var-src`, scene-local `{ at, reduced }` and single paused GSAP timeline conventions. Keep prior groups, helpers and truth guards unchanged. A scene copies only needed blocks; the film project syncs them with `sync.mjs --target`.

| Film 2 need | File under `demo/video/stage-kit/snippets/` | Additive names and role |
|---|---|---|
| Caption strip | `type.html` | `film2-subtitle` group, `--kit-f2-caption-size`, `--kit-f2-caption-line-height`, `kitFilm2SubtitleFit` for two-line fit without font shrinking. |
| Rail | `stage.html` | `film2-rail` group, `--kit-f2-rail-y`, `kitFilm2RailSetup`, `kitFilm2RailIn`, `kitFilm2RailOut`; viewport sibling of world. |
| Four-node diagram | `diagrams.html` | `film2-how-it-works` group, `kitFilm2HowSetup`, `kitFilm2HowNode`, `kitFilm2HowConnector`; preserve boundary and human-authority guards. |
| Detail-to-wall | `transitions.js` | `kitFilm2DetailToWallFade` (Film 2 uses this; no zoom, A4): separate sibling detail and wall layers, `{ at, duration, reduced }`; retain `kitTrCheck` compatibility. The original `kitFilm2DetailToWall` scale-into-tile helper is kept but unused. |
| Hook and flashes | `type.html`, `montage.html` | `film2-kinetic` / `film2-flash` groups; `kitFilm2TypeIn`, `kitFilm2FlashIn`; media offsets remain scene-owned. |
| Value and end card | `end-card.html` | `film2-value` and `film2-end` groups; `kitFilm2ValueIn`, `kitFilm2EndLockup`; reuse identity and URL helpers. |
| Bob frame | `evidence.html` | `film2-bob-caption` group and `kitFilm2BobCaption`; reuse `kitBobFrameBuild` and its recording guards, with caption outside recording. |

Agent cursor, log, wall, evidence and product anchors belong to the prototype Film 2 surfaces, not the stage kit. Existing snippet helper guards may reject new Film 2 content; add independent Film 2 groups/helpers rather than weakening old guards.

## Highlights, not zooms

Owner rule (A4): product screens are never zoomed, pushed, panned or pulled back; the camera stays at 1.00 and `kitCameraFrameAt` is not used on product clips. Direct attention with a highlight on the sidecar anchor named in the storyboard `motion` field: a 2 px ink outline offset 4 px (4 px radius), optionally dimming the rest of the product layer to 0.55, or a small callout label. Use the same anchor, start, end and easing as the old camera move; a pan hands the highlight from one anchor to the next. Highlights are stage-layer wrappers outside the captured clip (sibling of the video, never inside it), and keep captions and the rail untouched. Cyan only when the highlighted thing is executing. Every highlighted rectangle must sit above y600. The anchors table below stays the contract; it now lists highlight targets instead of camera targets.

## Anchors the stage camera may target

Each name is a kebab-case sidecar anchor in authored CSS coordinates, with a valid per-frame rectangle wherever targeted. Product capture supplies the rectangles; scenes use `kitCameraFrameAt` and `kitCameraAnchorRect` at the landing frame. Anchors must remain visible and essential content above y600 after framing. The names below are the ones declared per screen in `mock-build-inventory-delta.md` (F2-SC-01…07), which is authoritative; the exact storyboard-selected subset is what scenes target. Do not invent a rectangle for an absent anchor.

| Clip | Anchor names (inventory item) |
|---|---|
| `f2-n2-work` | `work-email`, `work-invoice`, `work-po`, `work-tracker` (F2-SC-06) |
| `f2-n3-observe` | `observation-toggle`, `excluded-apps`, `masked-bank-account`, `pause-observation`, `observed-steps` (F2-SC-06) |
| `f2-n5-learn` | `demonstration-cards`, `workflow-candidate`, `playbook-approval`, `agent-scope`, `simulation-results`, `agent-approval` (F2-SC-06) |
| `f2-n6-agent-detail` | `detail-window`, `agent-cursor`, `invoice-email`, `invoice-number`, `po-number`, `po-total`, `bill-reference`, `bill-amount`, `submit-bill`, `agent-log`, `authorization-line` (F2-SC-01) |
| `f2-n6-agent-wall` | `agent-wall`, `wall-tile-01`…`wall-tile-12`, `wall-tile-10-held`, `job-header`, `counter-processed`, `counter-verified`, `counter-held`, `counter-escalated` (F2-SC-02) |
| `f2-n7-verify` | `verification-case`, `bill-record-evidence`, `payment-schedule-evidence`, `outcome-verified`, `not-verified`, `hold-action`, `priya-notification`, `batch-tally` (F2-SC-03) |
| `f2-n8-guide` | `sofia-identity`, `guided-invoice`, `guided-po`, `guidance-hud`, `handling-fee-warning`, `handling-fee-line`, `guided-total` (F2-SC-04) |
| `f2-n9-heal` | `reference-no-old`, `primary-information-tab`, `supplier-invoice-field`, `agent-stop-message`, `incident-id`, `affected-invoices`, `correction-field`, `repair-diff`, `regression-results`, `marcus-approval`, `agent-resume` (F2-SC-05) |
| `f2-n11-value` | `value-view`, `manual-hours`, `review-hours`, `posted-bills-check` (F2-SC-07) |

## Audio

Reuse the owner's `demo/video/audio/music/guitar-a-minor-120bpm.mp3` and the existing SFX library. Make a new 232 s music edit (A8) on the 120 BPM A minor grid, with a lift at 96.0 s as the agent showcase begins. Keep narration intelligible and time SFX to visible actions; do not imply a verified outcome with a submit sound. Mix each narration version to −16 LUFS integrated and −1.5 dBTP, matching the previous delivery target.
