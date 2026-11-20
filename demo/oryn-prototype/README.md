# Oryn prototype

Vite + React 18 + TypeScript + Tailwind 3.4 + shadcn/ui (Radix) + Lucide + class-variance-authority + `@xyflow/react`, managed with `bun`.
No backend, no network calls. Film state is a pure function of fixtures and an integer frame at **30 fps**.

```sh
bun install
bun run dev         # http://localhost:5173
bun run typecheck   # tsc for src/ and for the config files
bun run lint        # eslint; also bans timers, rAF, Math.random and Date.now
bun run build       # typecheck, then a relative-base static build in dist/
```

Render state is selected by query string: `?theme=light|dark`, `?mode=app|film`, `?frame=<int>`, `?running=1`, `?reduced=1`, `?view=foundation|controls|overlays|composites|film-runtime`, `?open=role` (controls view: role menu starts open).
`mode=film` is the 1280x720 authored canvas; `mode=app` is fluid. Unsupported values fall back to the default.

## Anchors for timelines and capture

- `#product-root` (also `[data-product-root]`): carries `data-theme`, `data-mode` and `data-fonts`.
- `window.__ORYN_FONTS__` and `<html data-fonts>`: `loading` | `loaded` | `unavailable`. A capture must wait for `loaded`.
  In `mode=film` the content stays `visibility: hidden` while loading, and an `unavailable` face replaces the content with a diagnostic (`[data-fonts-diagnostic]`, `role="alert"`).

## Fonts (CMP-02)

Ten self-hosted WOFF2 faces, one real upstream file per weight, no variable fonts, no `local()` sources, no remote font URLs.
All three families are SIL OFL 1.1.

| Family | Weight | File |
|---|---:|---|
| IBM Plex Mono | 400 | `public/fonts/IBMPlexMono-Regular.woff2` |
| IBM Plex Mono | 500 | `public/fonts/IBMPlexMono-Medium.woff2` |
| IBM Plex Mono | 600 | `public/fonts/IBMPlexMono-SemiBold.woff2` |
| IBM Plex Mono | 700 | `public/fonts/IBMPlexMono-Bold.woff2` |
| Space Grotesk | 400 | `public/fonts/SpaceGrotesk-Regular.woff2` |
| Space Grotesk | 500 | `public/fonts/SpaceGrotesk-Medium.woff2` |
| Space Grotesk | 700 | `public/fonts/SpaceGrotesk-Bold.woff2` |
| Crimson Text | 400 | `public/fonts/CrimsonText-Regular.woff2` |
| Crimson Text | 600 | `public/fonts/CrimsonText-SemiBold.woff2` |
| Crimson Text | 700 | `public/fonts/CrimsonText-Bold.woff2` |

- Licences and attribution: `public/fonts/licenses/` (`OFL-IBM-Plex.txt`, `OFL-Space-Grotesk.txt`, `AUTHORS-Space-Grotesk.txt`, `CONTRIBUTORS-Space-Grotesk.txt`, `OFL-Crimson-Text.txt`).
- Provenance and sha256 checksums: `public/fonts/PROVENANCE.md`. The files are a verbatim copy of `demo/video/stage-kit/assets/fonts/` (PRE-02).
- `@font-face` declarations: `src/styles/fonts.css`. Face manifest and loader: `src/fonts/faces.ts`. Keep the two identical; a drift shows up as an unavailable face.
- `font-synthesis: none` is set globally, so a missing weight is never faked.
- `U+2318` (command key) is missing from all ten faces. Draw it as inline SVG or write `Ctrl K`/`Cmd K`; never let the browser fall back to a system font.
- Crimson Text has no `tnum` feature. Put numbers in IBM Plex Mono (monospaced) or Space Grotesk (`tnum`).

## Tokens and type (CMP-01, CMP-02)

- Colour tokens: `src/styles/tokens.css` (light and dark), mapped to Tailwind names in `tailwind.config.ts`. Arc cyan (`arc`) is execution-only.
- Type scale: `src/lib/type-scale.ts` is the single source. Use the `type-title|section|card|body|prose|data|micro` classes. The smallest size is 11px.
- Radii 0/4/6/8, 1px hairlines, floating shadows `sm|md|lg` only. There is no stage hard shadow in the product layer.
- Neutral unknown hatch: `src/components/ui/hatch.tsx` (`theme`, `light`, `dark`, `neutral`). It has no children, so it can never sit behind text.
- Execution orbit: `src/components/domain/orbit.tsx`. The node angle is a pure function of the frame (54 frames per orbit at 30 fps).

The page at `/` is the Foundation specimen for these items.

## Basic controls (CMP-03 to CMP-08)

Specimen: `/?view=controls` (one frame scrubber drives orbit, typing and the film press).

| Item | Files | Film anchor (`data-anchor`) |
|---|---|---|
| CMP-03 Button | `src/components/ui/button.tsx` | `action-button` |
| CMP-04 Input, textarea, Field | `src/components/ui/field.tsx`, `src/lib/typing.ts` | `intent-field`, `deadline-field` (set by the caller) |
| CMP-05 Select, tabs | `src/components/ui/select.tsx`, `tabs.tsx` | `role-select` |
| CMP-06 Badge, status badge | `src/components/ui/badge.tsx`, `src/components/domain/status-badge.tsx`, `status-glyphs.tsx`, `src/data/status.ts` | `status-badge` |
| CMP-07 Dense table | `src/components/ui/table.tsx`, `table-row.ts`, `src/components/domain/case-table.tsx`, `audit-table.tsx`, `src/data/invoices.ts`, `audit.ts` | `case-table`, `audit-table` |
| CMP-08 Lifecycle stepper | `src/components/domain/lifecycle-stepper.tsx`, `orbit.tsx` (`OrbitNode`) | `lifecycle-stepper` |

- Anchors repeat when a component repeats; a timeline picks an instance by its own selector.
- Film press: `Button pressFrame` (frames since the click began) scales to .97 over 90 ms and holds; `null` is not pressed. Reduced motion: no transform.
- Disabled buttons use `aria-disabled`, so they stay focusable and `disabledReason` is read by assistive tech. `onClick` is not called while disabled or loading.
- Cyan (`arc`) appears only where `running`/`executing` is true: `OrbitNode`, `Orbit`, `StatusBadge status="running"`, `LifecycleStepper running`. A stopped running badge reads `Stopped` in neutral.
- `Orbit` (three rings) is for 32px and up. At 24px or less use `OrbitNode`, whose 1.5px ring stays visible.
- Case table selection is presentation only (`selectedId`); it never reads or writes an outcome.
- Audit rows are `{id, order, actor, action, object, scope, outcome}`; fields the source does not state are `null` and render as an em dash. No timestamps.
- Case table headers Invoice, Supplier, Amount and PO sort (none, ascending, descending) with `aria-sort`; default is fixture order so filmed rows stay pinned. The audit table is an ordered history and does not sort.
- Row `Open` only selects the row until the drawer (CMP-09) exists; it grants nothing.

## Approval, release and contextual cards (CMP-31 to CMP-37)

The `/?view=composites` specimen includes approval authority, regression results, limited rollout, version comparison, notifications, contextual guidance, and role selection.
Approval and independent readback are distinct events. A role selection is not a financial delegation.
The regression suite retains the original 28 scenarios and adds six cases; its completed result is 28 passed, six expected safe escalations, and zero failed.
The three watched rollout outcomes form a separate cohort from JOB-0117. Expansion requires independent evidence and owner authority.
Restoring an approved agent version applies to future jobs only; notification and HUD dismissal never resolve their underlying work.

## Shell, graph and privacy (CMP-38 to CMP-44)

The `/?view=composites` specimen includes a fixed shell, application capabilities, job metrics, an operations graph, meeting commitment, masked fields, and source attribution.
Navigation, search, notifications, transcript access, and identity selection use explicit grants; capability labels do not grant authority.
The meeting requires per-meeting opt-in. A deadline edit remains separate from confirmation, and unavailable quotation timestamps remain unknown.
The three protected fields accept no raw values and remain masked in light, dark, and reduced-motion views.

## Fixture data (DAT-01 to DAT-13)

Canonical local records live in `src/data/`. Money uses integer cents; unknown amounts are `null`.
Job approval and readback are separate, and incident rollout cases are not part of JOB-0117.
Scenario verdicts belong to their evaluated version. Notification and audit visibility require explicit lifecycle evidence.
These records describe fixture identities and a deterministic demonstration, not customers or live operation.

## Film runtime (RT-03, FRT-01 to FRT-03)

`src/film/` turns `film/<cut>/<clip-id>.timeline.json` into a frame view. `resolveFrame(timeline, frame, { reducedMotion })` sorts events by `(frame, seq)`, replays the reducer from the immutable initial state (`startAt` replays the canonical prerequisites of a phase), and derives camera, pointer, named anchors, outlines, typed text and the execution orbit from the frame alone. Nothing carries over between frames, so any seek order gives the same result.
`validateTimeline` is the authoring gate: sorted unique `(frame, seq)`, pointer travel 350-900 ms (11-27 frames), tip inside its named target through landing and hover, a click either matches a reducer action at its landing frame or is `inert`, scripted rejections must be rejected, typing 28-34 chars/s, and no pointer or typing on `liveFootage`.
`buildSidecar(timeline)` returns the `demo/video/clips/<cut>/<clip-id>.json` document: one pointer entry and one entry per anchor for every frame in 1280x720 authored CSS pixels after the camera; a hidden pointer or anchor is explicit with null coordinates.
Camera is `[x, y, zoom]`: the world point at the viewport centre and the scale; identity is `[640, 360, 1]`.
`useFilmClock()`, `FilmClockProvider`, `sampleMotion(start, frames, easing)(clock)` and `useSampledMotion` give components film time; `FilmOverlays` and `FilmTypedText` draw the pointer, click ring, outlines and caret in neutral ink, never the execution cyan.
Specimen: `/?view=film-runtime` (frame scrubber, reduced-motion toggle) plays `film/sample/runtime-check.timeline.json`.

## Capture (BOB-03d)

```text
bun run scripts/capture.ts --cut <hackathon|launch> --clip <clip-id>
bun run scripts/capture.ts --help
```

Reads `film/<cut>/<clip-id>.timeline.json`, builds the app, serves it on loopback and drives headless Chrome at 1280x720 CSS, DPR 2, locale `en-US`, timezone `America/New_York`, through `?view=film-capture&mode=film`. Frames 0 to `durationFrames - 1` each come from `resolveFrame(timeline, frame)` (fixture baseline plus every prior ordered event), so a reverse or out-of-order seek equals a linear capture. PNG frames pipe to ffmpeg and produce `demo/video/clips/<cut>/<clip-id>.mp4` (silent, 2560x1440, 30 fps, exactly `durationFrames` frames) and the same-name `.json` sidecar. Needs Chrome (`ORYN_CHROME`), ffmpeg (`ORYN_FFMPEG`) and ffprobe (`ORYN_FFPROBE`) on the machine. Output is written as `.partial` files and replaces accepted files only after every check passes; a failure prints `capture failed [code]: ...` and exits 1, usage errors exit 2.

Timeline fields the capture requires in addition to `validateTimeline`: `scene`, `filmStartFrame` (absolute film frame of local frame 0; local frames always start at 0) and an `entry` (`H-nnn` for hackathon, `L-nnn` for launch; `RT-nn`/`FRT-nn` for the `sample` cut) on every event. `durationFrames` must equal the roadmap length for the clip (`scripts/clips.ts`; the launch run is 525 frames and heal 615). Optional `assets` lists images under `public/` that must exist and decode before frame 0. A clip captures only if its screen is registered in `src/app/film-surfaces.ts`; each anchored element carries `data-film-anchor="<name>"`.
Optional `theme` (`light` default, or `dark`) sets the product theme for the whole clip; a mid-clip light-to-dark wipe (FX-01) is not captured by this script. The sidecar keeps the section 0.3 keys only: `scene`, `filmStartFrame` and `entry` stay in the timeline.

Sidecar (`coordinateSpace: "authored-css-1280x720"`, one sample per frame, final index `frameCount - 1`, `durationSeconds = frameCount / 30`):

```json
{
  "cut": "launch", "clipId": "lk-l9-run", "fps": 30, "width": 2560, "height": 1440,
  "coordinateSpace": "authored-css-1280x720", "frameCount": 525, "durationSeconds": 17.5,
  "cursor": [{"frame": 0, "x": null, "y": null, "visible": false, "phase": "hidden"}],
  "anchors": {"<anchor-name>": [{"frame": 0, "rect": {"x": 0, "y": 0, "width": 1, "height": 1}, "visible": true}]}
}
```

`cursor.x/y` are null while hidden; `phase` is `hidden|travel|press|hover|rest`; an anchor's `rect` is null with `visible: false` when hidden. Rectangles are after the camera. During the run each anchor's DOM `getBoundingClientRect` is compared with the sidecar at every frame (limit 1 CSS px) and the pointer tip within 0.1 px; after the pass the start, first-click, middle and final frames are re-seeked in reverse and must match their linear DOM digest and PNG hash. The encode is probed with ffprobe (no audio, `r_frame_rate=30/1`, 2560x1440, `nb_read_frames` equal to both the timeline and the sidecar).

`--cut sample --clip runtime-check` captures the fixture-backed runtime check (the `startAt: ST03` commitment with six anchors); it exists to prove the interface and is not a product frame. Its output stays out of git (`demo/video/clips/.gitignore`).

The capture digest compares a canonical serialisation of the canvas (attributes and `style` declarations sorted, an empty `style=""` dropped, React `useId` counters masked), not `outerHTML`: React lists attributes in the order it first set them and leaves an empty `style` after clearing a declaration, so the same frame reached by a jump would otherwise differ from the linear pass without drawing anything differently.

## Shell, consent and desktop (BOB-04)

`/?view=product` is the clickable product (`ProductApp`): one reducer, every screen a pure function of `state`. `?screen=SC12&state=ST02&actor=marcus&theme=dark` deep-links through the reducer's own guards; add `&mode=film` for the fixed 1280x720 canvas. `FilmProduct` renders the same `ProductScreen` from a resolved film frame, with no `dispatch`.

| Item | Files | Film anchors |
|---|---|---|
| SC12-FRAME shell | `src/product/Shell.tsx`, `destinations.ts` | `role-selector`, `role-option-<person>`, `search`, `command-palette`, `bell`, `navigation`, `nav-<destination>`, `breadcrumbs` |
| SC12 Home | `HomeScreen.tsx`, `destinations.ts` | `home-cards`, `card-approvals`, `card-incidents`, `card-verified-outcomes`, `card-recent-changes` |
| SC02 enrollment | `EnrollmentScreen.tsx`, `enrollment-layout.ts` | `notice`, `review-notice`, `understand`, `capture-consent`, `work-applications`, `visual-observation`, `sharing-consent`, `contribution`, `continue`, `back`, `decline` |
| SC03 My Privacy | `PrivacyScreen.tsx`, `privacy-layout.ts` | `exclusions`, `retention`, `masked-fields`, `privacy-pause`, `delete-local-history`, `delete-dialog`, `delete-confirm`, `delete-cancel` |
| SC01 + APP-12 desktop | `DesktopScreen.tsx`, `desktop-data.ts` | `tray-icon`, `companion-menu`, `pause-observation`, `my-privacy-link`, `excluded-window`, `excluded-cue`, `dock` |
| APP-11 browser | `BrowserFrame.tsx`, `AppViews.tsx` | `browser-tabs`, `tab-gmail`, `tab-netsuite`, `tab-tracker`, `tab-slack`, `tab-zoom`, `tab-hubspot` |

- Presentation state (`state.ui`: wizard step, notice disclosure, one open overlay, search query, delete dialog, browser tab and history, desktop foreground) lives in the reducer so the film replays it. It carries no business authority. `src/state/ui.test.ts` covers the guards: Accept and continue needs the acknowledged notice, Continue needs a capture category, sharing never substitutes for capture, declining never starts observation, deletion needs a confirm and removes local history only.
- A role selection is a viewpoint change. Navigation rows and Home cards follow the viewpoint (`destinations.ts`); a card the viewpoint may not read shows its reason, never figures. A destination the lifecycle has not reached is refused by the reducer (`OPEN_SCREEN`), and the refusal is shown.
- Anchors are rendered on every frame; one the current screen does not show is `display: none`, and the timeline mirrors that with an `anchor:<name>` overlay event. `scripts/author-product-clips.ts` derives those events from the rendered markup for every frame, so edit `src/product/clip-specs.ts` and run `bun run scripts/author-product-clips.ts` rather than the JSON; a test fails when the JSON drifts from its spec.
- Film timelines: `film/hackathon/hk-h4a-enroll.timeline.json` (H-057 to H-062, 180 frames, film frame 2460) and `film/launch/lk-l4-privacy.timeline.json` (L-035 to L-046, 360 frames, film frame 960). The launch clip's frames 270-359 (L-044 to L-046) are stage montage in the storyboard, so the product holds the My Privacy view with the pointer on `Delete local history`, never clicked. `film/sample/shell-tour.timeline.json` (270 frames) is a fixture-backed tour (role change, search, a refused Home card, all six browser tabs, and the SC01 excluded-window moment at frames 210-254: a blank window with `Excluded window — not captured` below it); it is not a storyboard clip, and the excluded-window state is in no storyboard clip because neither script entry shows it. No camera event, caption or stage typography is baked into any of them.
- The pointer is hidden during H-061 and L-040 to L-042, as the storyboard says; it keeps travelling while hidden so the next clip frame starts where the previous one ended.
- No idle cyan: passive observation uses neutral ink only. No network: the six app marks are bundled assets and every address is a fictional `.example` host.

## Work surfaces and meeting (BOB-05)

Original mock work applications (no real DOM, assets or copy; bundled marks only; fictional `.example` hosts) and two Oryn screens. Every view is a pure function of `state` and the film frame; `/?view=product&screen=SC05&actions=[{"type":"OPEN_MESSAGE","record":"INV-48231"}]` replays ordered reducer actions (guards included) after the deep link.

| Item | Files | Film anchors |
|---|---|---|
| APP-01 Gmail, APP-02 invoice documents | `src/product/apps/GmailView.tsx`, `InvoiceDocument.tsx`, `gmail-layout.ts`, `src/data/inbox.ts` | `inbox-list`, `inbox-row-inv-48219/-48231/-48210/-48203`, `message-pane`, `attachment`, `document-viewer`, `document-page`, `invoice-id`, `po-number`, `invoice-total`, `handling-fee`, `invoice-v1`, `gmail-back`, `gmail-compare-toggle`, `gmail-close-document` |
| APP-03 NetSuite bill and PO, APP-04 vendor record | `apps/NetSuiteView.tsx`, `erp-layout.ts` | `erp-bill`, `erp-po`, `erp-invoice-total`, `po-total`, `erp-variance`, `erp-status`, `erp-match-action`, `erp-stage`, `vendor-list`, `vendor-row-kestrel`, `vendor-row-brightwater`, `vendor-record`, `vendor-name` |
| SC04 HUD (reminder, peer fix, Guide Me) | `apps/Hud.tsx`, `erp-layout.ts` (`hudAnchorRects(placement)`) | `hud-reminder`, `hud-peer-fix`, `guide-me`, `guide-next`, `guide-back`, `guide-done`, `hud-dismiss` |
| APP-06 AP Exceptions Tracker | `apps/TrackerView.tsx`, `tracker-layout.ts` | `tracker-title`, `tracker-formula`, `tracker-grid`, `tracker-row-inv-<n>` and `tracker-cell-inv-<n>` for the six rows |
| APP-07 Slack `#ap-escalations` | `apps/SlackView.tsx`, `slack-layout.ts`, `src/data/slack-channel.ts` | `slack-channel`, `slack-message-inv-<n>`, `slack-link-inv-<n>`, `slack-case`, `slack-composer` |
| APP-08 Zoom meeting and per-meeting consent | `apps/ZoomView.tsx`, `zoom-layout.ts` | `meeting-consent`, `consent-action`, `consent-decline`, `recording-indicator`, `meeting-ended`, `tile-dana`, `tile-priya`, `meeting-quote`, `quote-dana`, `quote-priya`, `end-meeting` |
| SC11 meeting review | `src/product/MeetingReviewScreen.tsx`, `meeting-review-layout.ts` | `transcript`, `commitment-card`, `deadline`, `confirm-commitment`, `meeting-source`, `commitment-status`, `commitment-caveat` |

- One current record (`state.ui.app.record`) drives the Gmail message, its document, the NetSuite bill and the tracker/Slack references, so an identity and its evidence are never selected apart. The four contexts and their exact fixtures are in `src/data/work-records.ts` (INV-48219, INV-48210, D1 INV-48203, Kestrel INV-48231); an amount the source does not state is `null` and renders as an em dash, never inferred.
- `OPEN_SCREEN` for SC04 to SC09 brings that application's tab forward, and SC05 to SC09 are free from ST01: the work applications exist before Oryn observes anything (the problem montage shows the tray as `Observation off`). SC04 still needs the confirmed commitment (ST04).
- NetSuite status for INV-48219: `Variance Hold` until an authorized approval; `Awaiting verification` after it; `Matched - Variance Approved` only after an independent `VERIFY_READBACK` (`verified`). Approval alone never shows the verified text.
- Meeting: the recording indicator needs `recordingActive(state, 'priya')` (observation on AND this meeting consented) and the meeting not ended; quotations need the same, Dana first, then Priya. Declining, a generic Resume or an ended meeting leave capture off. SC11 keeps `Fri 17:00` (proposal, struck once edited) and the corrected `Fri 12:00` (editable `Due`) visible together; Confirm saves any draft first and enters ST04, whose route is SC13 (BOB-06), so the clickable app moves to Workflow Discovery. The film holds the confirmed review for its storyboard beat (H-068, L-055) with an explicit `OPEN_SCREEN SC11` cut in the clip spec. `confirm-commitment` stays visible as a disabled `Confirmed` control so the pointer's target survives the click.
- SC04: `hudKind(state)` picks the single card. The reminder needs the confirmed commitment AND the Kestrel vendor record open in NetSuite and reads `commitment.confirmedDue`; the peer fix belongs to route SC04. Dismissing hides that card only; opening the Kestrel record again shows it once more. Guide Me advances only by explicit Next/Back/Done and resolves nothing. `ui.app.hud` also holds `placement` (`upper` `[900,148,320,144]` or `lower` `[900,430,320,144]`) and `motion` (`short` 150 ms / 10 px vertical for the hackathon cut, `long` 500 ms / 20 px horizontal for the launch cut).
- Pointer targets: a `target` anchor must stay visible, with the pointer visible, until the next pointer event. A placed pointer (`duration: 0`, a hard cut) is exempt from the continuity rule; a click on a control that disappears after the click (an inbox row, a vendor row) names no target.

### Clips

Specs live in `src/product/clip-specs-work.ts`; regenerate with `bun run scripts/author-product-clips.ts`. Entries with no product action carry an explicit `cursor` hidden event so every storyboard entry appears in the timeline.

| Clip | Frames | Product content by local frame |
|---|---:|---|
| `hk-h2-problem` (ST01, no observation) | 780 | f0 Gmail INV-48210, pointer to the attachment, click opens the document (H-014); f60 NetSuite INV-48210 / PO-1031 / $6,240.00 (H-015); f90 tracker, f120 pointer hovers the INV-48210 row, f150 Slack (H-016); f180-419 hold, no pointer (H-017-H-020 stage cards); f420 NetSuite, inert click on `Match purchase order` at f439 (H-021); f480 hold (H-022); f540 Kestrel INV-48231 earlier and current layouts overlapping, fee outlined from f558 (H-023); f600-779 hold (H-024-H-026). H-025's three cropped windows reuse f40 (Gmail), f70 (NetSuite) and f160 (Slack). |
| `hk-h4b-observe` (enrollment replayed at f0: work apps only, sharing off) | 210 | f0 Gmail D1 INV-48203, click opens the document at f15 (H-063); f30 NetSuite D1 (no PO, no total), f48 tracker D1 cell focused for the Sheets crop (H-064); f60 Zoom, consent click f77, recording indicator after it (H-065); f90 Dana's quotation, no pointer (H-066); f120 SC11 proposal `Fri 17:00` (H-067); f150 typed `Fri 12:00`, saved at f162, Confirm click lands f173 (H-068); f180 Kestrel vendor record with the reminder `Fri 12:00` (H-069). |
| `lk-l2-chaos` (ST01) | 360 | f0 Gmail INV-48219, f15 document with a 150 ms outline on `$18,420.00` (L-009/L-010); f30 NetSuite bill, f45 tracker, f60 Slack, f90 Zoom pending consent, f105 NetSuite (L-011-L-016); f120 pointer, inert press at f132 (L-017); f150 hold, no pointer; f180-359 Gmail with the document open as the foreground invoice (L-018-L-024). Triptych and strips (L-019/L-020) reuse f20, f35, f45, f60. |
| `lk-l5-observe` (enrollment replayed at f0) | 360 | f0 Gmail inbox, row click f11, attachment f26 (L-047); f30 NetSuite D1 (L-048); f60 tracker, D1 cell focused f75 (L-049); f90 Zoom, consent f106 (L-050); f120 Dana, f150 Priya, no pointer (L-051/L-052); f180 SC11, deadline typed from f220 (L-053/L-054); Confirm lands f255 (L-055); f270 vendor list, click f282 opens the record, reminder at the lower edge entering over 500 ms (L-056); f300-329 hold (L-057 stage); f330-359 SC13 `Needs Review`, pointer enters from (1100, 420) (L-058, BOB-06). |

Camera moves, captions and every stage composition stay out of the clips. The Gmail, NetSuite, tracker, Slack and Zoom surfaces are the same components the clickable app renders.

## Discovery and playbook (BOB-06)

Three Oryn screens and one drawer, in the organizational shell. Every view is a pure function of `state` and the film frame; `/?view=product&screen=SC14&state=ST04&actions=[…]` replays ordered reducer actions (guards included) after the deep link.

| Item | Files | Film anchors |
|---|---|---|
| SC13 Workflow Discovery | `src/product/DiscoveryScreen.tsx`, `discovery-layout.ts` | `candidate-row`, `demonstrations`, `demo-row-d1`/`-d2`/`-d3`, `discovery-filters`, `filter-all`, `filter-needs-review`, `filter-published`, `empty-state`, `empty-action` |
| SC14 candidate review | `CandidateReviewScreen.tsx`, `candidate-layout.ts` | `candidate-evidence`, `request-review`, `approve-contribution`, `candidate-title`, `candidate-confidence`, `candidate-uncertainty`, `demonstration-cards`, `demo-card-d1`/`-d2`/`-d3`, `proposed-steps`, `evidence-link-d1`/`-d2`/`-d3`, `rule-link`, `owner-review-status` |
| Evidence and rule drawer (SC14 and SC15) | `EvidenceDrawer.tsx`, `focus-trap.ts` | `rule-drawer`, `drawer-close` |
| SC15 playbook | `PlaybookScreen.tsx`, `playbook-layout.ts` | `playbook`, `publish`, `agent-factory`, `playbook-title`, `playbook-owner`, `playbook-status`, `playbook-steps`, `playbook-decisions`, `playbook-exceptions`, `playbook-evidence`, `rule-009`, `rule-017`, `demo-link-d1`/`-d2`/`-d3` |

`src/product/discovery.ts` holds the view decisions (who may read each screen, the reducer's own refusal text for a disabled control). Access only decides what a viewpoint sees and grants nothing: the Workflow Owner and the two contributors read SC13 and SC14, only the Workflow Owner reads SC15, and anyone else sees `Not available` with the reason and none of the evidence.

- State: `state.ownerReviewRequestedBy` (business) and `state.ui.discovery` (`filter`, `candidateSelected`, `demonstration`, `drawer`; presentation). New actions: `REQUEST_OWNER_REVIEW` (ST04; a contributor, once every contribution is approved, once only) and the presentation actions `SELECT_CANDIDATE`, `SET_DISCOVERY_FILTER`, `SELECT_DEMONSTRATION`, `OPEN_DRAWER` (`evidence`, `AP-RULE-009`, `AP-RULE-017`; from SC14 or SC15 only) and `CLOSE_DRAWER`. `PUBLISH` now also needs a requested owner review (new guard `ownerReview`); the canonical script requests it as Jamal, the last contributor to approve. Leaving SC14 or SC15, and publishing, close the drawer. SC15 is reachable at ST04 (the preview before `Publish`) and SC17 at ST05 (the Agent Factory button), the same one-state-earlier rule as SC19, SC21, SC27 and SC28.
- Contributor approval, owner review and publication are three separate actions. `Approve contribution` approves the current person's own Demonstrations, `Request owner review` only asks, and `Publish` (SC15, Workflow Owner with the `publish-playbook` grant) is the only action that publishes. Publishing is human guidance only: `Agent Factory` stays unavailable until then and only opens the factory; no agent version exists afterwards.
- `Approved for Guidance` is the neutral `StatusBadge status="approved"` (outlined shield with a check, ink colour), shown only after publication and fading in over 150 ms from the `PUBLISH` frame. Before it SC15 reads `Draft · Review pending` or `Draft · Review requested`.
- Confidence is the category `Confidence: Medium`, never a number, and `Variance exception rule: unverified until SME review` stays beside it with a warning triangle. SC13 says the three demonstrations are observations, not verified examples, and set no policy.
- The drawer is modal in the clickable app (focus moves to Close, Tab cycles inside it, Escape and the scrim close it, focus returns to the opener). In a film it is an opacity ramp so its rectangle never moves; there is no focus handling.

### Clips

Specs live in `src/product/clip-specs-discovery.ts` (shared builders in `clip-spec-kit.ts`); regenerate with `bun run scripts/author-product-clips.ts`.

| Clip | Frames | Product content by local frame |
|---|---:|---|
| `hk-h4c-playbook` (`startAt` ST04) | 210 | f0 SC13, three rows, Priya's viewpoint, pointer travels to the candidate row (H-070); click lands f34 and opens SC14 (H-071); f60 pointer rests on `D1 · sanitized source` (H-072); f90 sidebar selector click lands f104, `Marcus Webb` chosen f116 (H-073); f120 AP-RULE-009 drawer opens f135 (H-074); f150 SC15 draft, `Publish` click lands f166 (H-075); f180 pointer on Evidence (H-076). |
| `lk-l6-discover` (`startAt` ST04, Marcus) | 480 | f0 SC14, D1 selected f15 (L-059); D2 selected f30, no pointer (L-060); D3 selected f74 (L-061); f90 SC15 draft, `Publish` lands f105 (L-062); f120-419 SC15 held, no pointer (L-063-L-072, stage ring); f420 SC14 `Confidence: Medium`, pointer on D1 (L-073); f450 SC15, pointer on AP-RULE-009 (L-074). |
| `lk-l5-observe` tail | 360 | f330 SC13 `Needs Review` (L-058): the pointer enters from (1100, 420) and reaches the candidate row at f352. Sharing is off in this cut, so the rows read `Observed`. |

At f0 both new clips replay the contributor decisions that precede the owner's review (Priya approves D1 and D2; Jamal turns his own sharing on, approves D3 and requests the owner's review). A contributor must share before approving and the earlier clips leave sharing off, so this is the one place a reconstructed prerequisite differs from the previous clip; the screens show each card's contribution decision.
