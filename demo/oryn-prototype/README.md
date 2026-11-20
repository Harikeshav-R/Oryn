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
