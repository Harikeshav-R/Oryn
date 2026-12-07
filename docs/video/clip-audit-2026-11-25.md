# Clip audit and fix pass, 2026-11-25

Scope: all 18 product clips (CAP-01 to CAP-18), then every hackathon scene that mounts one. Read this before touching a clip, a clip spec, the film runtime or an HK-xx builder. Owner decisions are from the 2026-11-25 session; "recommendation" means the owner said to go with it.

## What was audited and how

ffprobe (all 18 clean: 2560x1440, 30 fps, no audio, frame counts equal `scripts/clips.ts` and the sidecars), frame-difference metrics (freeze, flicker, hard cuts), the sidecar cursor path against the screen change, the timeline click events against the sidecar `press` phase, sidecar anchors drawn over decoded frames, 1 fps tiles of every clip, and crops of each finding. Parallel visual auditors reported mostly "clean" and four of their claims were wrong (a "paused never shown" in lk-l4, a missing "Approved for Guidance" badge, one-second screen lag in lk-l2, a simulator lag in lk-l7): do not trust 1 fps tiles for timing.

## Fixed

| # | Defect | Fix | Where |
|---|---|---|---|
| A1 | `click:true` moves chained with no dwell; 15 clicks (hk-h4a 6, lk-l4 8, lk-l5 1) had no press phase and no visible ring | New validator rule: the next cursor event starts at least `DWELL_FRAMES` (5 = `PRESS_FRAMES` + 2) after a click lands. hk-h4a, lk-l4, lk-l5, the heal clips and `sample/shell-tour` were re-timed. Durations unchanged. | `src/film/cursor.ts`, `src/film/timeline.ts`, `src/product/clip-specs*.ts` |
| A2 | Pointer popped in and out mid-screen; hk-h2 teleported 501 px on a static page | `CursorView.alpha`: 6-frame fade in after each hidden to visible change and 6-frame fade out before each visible to hidden change. Sidecar `visible` flags and schema are unchanged. hk-h2 f120 is now a 27-frame glide. | `src/film/cursor.ts`, `overlays.tsx` |
| A3 | hk-h4f job summary cards dipped to half opacity for 2 frames (f254-255) | Snapshot swap is instant at full opacity. | `JobSummaryScreen.tsx` |
| A4 | hk-h4g flipped dark to light in one frame at f330; lk-l10 stays dark | hk-h4g stays dark; `SET_THEME dark` lands with the limited-release press, as in lk-l10. | `clip-specs-heal.ts` |
| A5 | Host-app pages (Gmail, NetSuite, Sheets, Slack, Zoom, HubSpot) went dark under `data-theme=dark` | Host app content always renders light; browser chrome is untouched. | `AppViews.tsx` |
| A6 | Sidecar anchors under an open modal drawer stayed `visible:true` | Anchors at least 50% covered by an open drawer or dialog and not part of it report hidden; the DOM seek measurement in capture was changed to match. | `scripts/author-product-clips.ts`, `src/app/FilmCapture.tsx`, `src/film/capture-api.ts` |
| B1-B5, B7 | Export audit pack icon stacked; Request release straddled the repair card border; Restore previous approved version wrapped; closed-incident glyph on its own line; map edge labels struck through; regression summary broke mid-group | Layout fixes. Anchors moved: `run-regression` [784,576,160,40], `request-release` [1016,576,200,40], `restore-previous` [280,344,300,36], `version-restore-hint` [280,396,336,72]. | `AuditScreen`, `RepairScreen`, `VersionsScreen`, `ReleaseScreen`, `MapScreen`, `repair-layout.ts`, `versions-layout.ts` |
| B8 | Pointer rested on the label text of long hovers | `inset()` helper; used only for the flagged landings (Export audit pack, Restore, Teach Oryn What Changed / Link rule / Correction saved, Compare versions, Release approved, the wizard Continue, hk-h2 NetSuite rest). | `clip-spec-kit.ts` and the specs |

## Deliberate deviations (future agents: do not "fix" these back)

1. **B6 doc compare overlap is kept.** The overlapping Earlier/Current layout composition is required by mock-build-inventory APP-02 and script H-023. Do not de-overlap it.
2. **Static holds are kept** (hk-h2 6-14 s, 16-18 s, 18.7-26 s; lk-l6 4-14 s; lk-l2 6-12 s; lk-l4 8-12 s; lk-l7 8-11 s and 12-14 s; lk-l10 13.5-15.7 s; lk-l11 18-20 s). They are camera and overlay beds scheduled by the timelines. Owner chose to leave them (no added drift or caret life).
3. **`28/25 representative scenarios` and `6/5 edge/negative` stay** (owner-approved in the HK-10 accepted note). The Slack INV-48219 message has no lead text by spec (`lead: null`).
4. **Click dwell is 5 frames, not the 6 first proposed**, so hk-h4a's last click stays within 1 frame of its old landing. Click landings moved by 1-16 frames in hk-h4a, lk-l4, hk-h4g, lk-l10, lk-l8; see each `HK-NN-deviations.md` for old to new frames.
5. **lk-l5 `OPEN_SCREEN SC06` cut moved f30 to f32** so the pointer hard placement coincides with the screen cut. The attachment click lands f27 and needs the 5-frame dwell, so the cut is 2 frames (67 ms) after the L-048 second boundary. The LK scenes are not built yet; keep the cut with the placement.
6. **hk-h4g expand and close**: Expand lands f397 and Close incident f413 (original close frame). Moving Close to f417 made the 150 ms closure settle at f421, past the last frame f419, and broke the accepted settled hold; the spec keeps f413.
7. **Large single-frame pointer steps remain** at the peak of 11-frame travels over 500-700 px (for example hk-h4a f99, hk-h4c f128, lk-l8 f413). They are the FRT-01 easing, not teleports.
8. **hk-h4g and lk-l10 stay dark** through the limited release. The only theme change in a cut is the lk-l10 containment wipe (FX-01).
9. **New dark to light seam at 142.0 (hk-h4g to hk-h4h).** hk-h4g now ends dark, hk-h4h starts light: seam mean diff 221 (was 7.55 when h4g flipped to light at f330). The script specifies only the light-to-dark wipe at H-104 and shows SC16 on bone at H-117, so this is a scene-boundary hard cut. HK-assemble and HK-polish own it: dip through bone or stage it, do not recolour the clips. The launch seam lk-l10 to lk-l11 was already dark to light (218). Other seams are unchanged against the old captures (hk-h4d to h4e 127, lk-l8 to l9 156 are old cuts); hk-h4f to hk-h4g f0 stays 0.07.

## Verification limits

- **HK-10 and HK-11 preview media QA could not run.** The shared preview serves with `content-security-policy: sandbox allow-scripts`, so the page origin is opaque and video requests have no CORS headers; `hk-h4e-simulate` and `hk-h4f-job` give `MEDIA_ELEMENT_ERROR: Format error` and `readyState 0` for every seek, while 09, 12 and 13 pass (09 is flaky when 23 videos load; run each QA script in a fresh page). Seek determinism passed for both (0 mismatches). Media was verified instead with `npx --yes hyperframes@0.9.85 snapshot --at ...` (FFmpeg frames, real render path; 10 frames across 109-127.5 s read) and by decoding both clips standalone in Chromium and ffmpeg. The files are byte-identical to `demo/video/clips/hackathon/`.
- Plain `npx hyperframes` fails (the pinned 0.9.97 tarball 404s). Use `npx --yes hyperframes@0.9.85`, as `package.json` does. The shared ffmpeg has no `drawtext` filter.
- Not re-reviewed frame by frame after the fixes: occluded-anchor hiding (A6) and the moved hotspots (B8) were checked through tests and sidecar metrics, not by eye. The new captures were checked with: press-phase scan (0 clicks without a press), cursor jump scan (no teleport on a static screen), ink scan of the job summary cards, and contact sheets of hk-h4g, hk-h4h and lk-l10.
- Launch (LK) scenes are not built, so the launch clips were refreshed and not mounted anywhere.

## Pointers for the next agent

- Regenerate timelines with `bun run scripts/author-product-clips.ts`, then capture with `bun run scripts/capture.ts --cut <cut> --clip <id>` (13 s to 60 s per clip). Copy hackathon clips and sidecars byte-identically into `demo/video/hackathon/assets/clips/hackathon/`; builders pin sha256 and fail on a mismatch. Also regenerate the shared stills `hk-h4a-enroll-f0.png`, `hk-h4d-agent-f0.png` and `hk-h2-problem-f149.png` (`ffmpeg -i <clip> -vf "select=eq(n\,0)" -frames:v 1`) when their clip changes.
- Rebuilt scenes: HK-02, HK-06, HK-07, HK-08, HK-09, HK-10, HK-11, HK-12, HK-13. Their notes and deviation registers carry the new mp4/sidecar sha256 and frame tables.
- The scripts used for this audit were throwaway and lived in `/tmp`; the checks above are reproducible from the sidecars and `ffmpeg`.
