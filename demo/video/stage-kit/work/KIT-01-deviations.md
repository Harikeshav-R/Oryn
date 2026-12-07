# KIT-01 deviation register (2026-11-22)

For agents building KIT-02 onward, HK-xx and LK-xx. Everything here differs from the inventory, storyboard or KIT-01 prompt. Owner decisions are marked **owner**.

## D1. STG-13 textures are online stand-ins, accepted as final (owner)
- The three files in `assets/textures/` are blurred online stand-ins, not owner-supplied screenshots. They carry no per-image authorization or consent ledger.
- The owner confirmed on 2026-11-22 that they are what the final video uses. Do not block a shot, ask for replacements or add "missing asset" warnings because of this. This closes the "slot 1 is truly user supplied" and GAP-STG-H-memory "two authorized textures" clauses by owner waiver, not by satisfaction.
- Still binding: never present them as source evidence, customer data or an external session. Keep them dimmed (15-25% opacity, kit default .2), `alt=""`, `role="presentation"`, and never render the `[USER SCREENSHOT n: ...]` slot labels.
- If the owner later supplies real screenshots, replace the file in place (keep 2400x1155 or the original aspect), update `assets/textures/slots.json` and re-run sync (ledger-owned files update cleanly).
- Rights risk already recorded in ROADMAP line 317 (rules sections 10 and 13, third-party IP). Owner accepted it.

## D2. Fonts sync to `assets/kit/fonts/`, not `assets/fonts/` (owner, 2026-11-22: keep)
SO-O4 says fonts load from `assets/fonts/`. KIT-01 step 4 says sync into `assets/kit/`. Followed the prompt: `snippets/fonts.css` references `assets/kit/fonts/<face>.woff2`. A scene that copies `fonts.css` is correct as is. Do not also copy fonts to `assets/fonts/`; that would duplicate ten files and the OFL notices. The OFL notices travel in `assets/kit/fonts/licenses/`.

## D3. Snippets sync to two places
`snippets/**` lands in both `assets/kit/snippets/` (what the roadmap integration table names) and `compositions/kit/` (what the KIT prompt names). `hyperframes lint` and `check` skip unmounted files in `compositions/`, so `compositions/kit/*.html` do not trip the audits (verified on 0.9.83: "1 file in compositions/ is not mounted from index.html, so not checked"). Never mount them from `index.html`; they are not compositions.

## D4. STG-10 near-black collage not built (owner: leave for the owning step)
STG-01 lists "near-black collage (STG-10)" as a state. KIT-01 scoped empty, card and collage only. STG-10 belongs to KIT-05d. Its CSS variables (`--kit-bone`, `--kit-ink`) are on `.kit-stage`, so a dark scene can override them there.

## D5. Stagger is exactly 60 ms
Inventory: stagger 60 ms capped at 360 ms. `kitStageEnter` uses 0.06 s per target, not rounded to 1/30 s (0.0667). GSAP interpolates per rendered frame, so the render is deterministic. SO-O6 frame alignment applies to `data-start`/`data-duration`, not to tween offsets. Do not "fix" it.

## D6. Extra glyphs in the dialog crop
STG-12 lists CalendarDays, Paperclip, MessageSquare and TriangleAlert. SO-O4 requires status to have text plus a distinct glyph, so `Outcome Unknown` carries Lucide `circle-question-mark` and `Held` carries `pause` (ISC licence, inline SVG, no package dependency). No other glyph or text was added; the copy is exactly the listed labels.

## D7. Crop copy is complete; nothing may be added
Calendar: `Kestrel review` only (no dates, times, weekdays, month names or digits). Toolbar: `#ap-escalations`, `Message #ap-escalations`. Dialog: `Submission timed out`, `Outcome Unknown`, `Held`. Ticket (optional graphic, not evidence of an external ticketing product): `Exception`, `Missing Purchase Order`, `INV-48215`, `AP East`. No ticket ID, assignee or timestamp. Swap copy only through the declared `data-var-text` keys.

## D8. World pan limit
The dot grid extends 1296 px (54 steps of 24) past the 1280x720 frame on every side and is a child of `.kit-world`. Pans larger than 1296 px expose the grid edge. Use `kitStageAssertPan(dx, dy)` when authoring a pan. KIT-02's camera must transform `.kit-world` (not `.kit-stage`, which carries the 1.5 scale, and not the grid).

## D9. Texture drift limit
Texture images are 40 px wider than their clipping slot so the 40 px drift (L-044) exposes no edge; `kitTextureDrift` throws above 40 px. GAP-STG-H-memory asks for 20 px over 600 ms: pass `{ distance: 20, duration: 0.6 }`.

## D10. Optional-slot requirement conflict
STG-13 marks slot 2 optional, but GAP-STG-H-memory (H-128) overrides: both slots are required for that shot. Both files exist as stand-ins (D1). Slot 3 stays optional and unused unless a storyboard entry places it.

## D11. Harness-only choices (not kit API)
- GSAP in the harness is vendored from a local file (`--gsap`); the scaffold's CDN script tag is not used. A real HK/LK project must supply its own local copy per SO-O5 (no network fetches).
- The harness wraps each montage fragment in a `.qa-layer` so it can show/hide fragments without touching the fragment's own opacity. That wrapper is not part of the kit.
- `work/harness-project/` is disposable and was deleted after QA. Rebuild with `node demo/video/stage-kit/harness/build-harness.mjs --gsap <local gsap.min.js>`; evaluate `harness/qa-dom.js` in its preview page.

## D12. Harness craft warnings weighed and left
`first_frame_empty` (empty field is a required state), `film_silent` (kit has no audio), `text_below_floor` (crops use the inventory's authored 12-14 px; at 1.5x that is 18-21 px), `line_unread` x3 (harness holds are 1.0 s; the storyboard beats are 0.5 s glimpses). Do not raise crop text size to silence them; it would break the inventory layout.

## D13. Known font gap
U+2318 (command key) is absent from all ten faces. Draw it as inline SVG or write `Cmd K`.

## D14. Sync behaviour beyond the prompt
- Ledger `assets/kit/.kit-sync.json` records the hash of every kit file written. A later kit update refreshes only files still matching the ledger; a user-edited kit file is a conflict (exit 1, nothing written).
- Sync never deletes. A file removed from the kit stays in projects.
- A project exists only when `index.html` is a regular file. Run sync after HK-00 / LK-00 create it.
- The CLI entry guard compares real paths, because macOS `/var` is a symlink to `/private/var`.
- Not copied: `work/`, `harness/`, `assets/marks/`, README, `sync*.mjs`, dotfiles.

## D15. Process
`hyperframes history begin --who opus` ran but `history end` reported "Nothing changed in this turn": the history tracks the harness project, which was rebuilt by script and deleted. There is no history receipt for KIT-01.
