# KIT-03 deviation register (2026-11-22)

For agents building HK-xx and LK-xx scenes on the type kit (`snippets/type.html`) and for the shoot (SHOOT-02) and transcription (VO-03 / VO-04) steps. Everything here differs from the inventory (STG-04, STG-05, STG-16, FRT-06, GAP-STG-*, GAP-CMP-*-font), the storyboards or the KIT-03 prompt. Owner decisions (2026-11-22, the agent's recommendations accepted) are marked **owner**; they are summarised in D19.

## D1. Missing inputs: no presenter footage, no narration
No presenter take exists (SHOOT-02 records it, SHOOT-04 ingests it) and no recorded narration or transcript exists (VO-01 / VO-02 record, VO-03 / VO-04 transcribe). The harness shows an empty, labelled slot at the STG-16 framing rectangle (harness only; the snippet has no label) and captions the storyboard VO lines verbatim. Nothing generates, draws or stands in a person or a voice. Every Done-when clause that needs real footage or audio is PENDING (notes, "PENDING").

## D2. Storyboard type-on durations are slower than 28-34 chars/s
H-001 `What if` in 420 ms (16.7 chars/s), L-001 `What if` in 600 ms (11.7), L-002 `your workflows` in 850 ms (16.5), L-003 `could learn` in 650 ms (16.9), L-167 `workflows that learn` in 900 ms (22.2). H-145 (30.0) and H-147 (28.9) are in range. `kitTypeTypewriter` enforces 28-34 chars/s when called with `cps`; with `duration` it types the set in the storyboard window and does not check the rate (SO-O10: the storyboard wins). Open question for the owner.

## D3. Weight swap steps through real faces
`kitTypeWeight` goes 400 -> 500 -> 600 -> 700 at +50/+100/+150 ms instead of one jump at 150 ms. Every intermediate weight is a bundled face (no synthesis); Plex Mono keeps a 0.6 em advance in all weights, so nothing reflows. `font-synthesis-weight: none` is set on every type element.

## D4. Footage lines are broken to fit the clear area
Hook and close type over footage must stay inside STG-16's clear area `[80,110,520,360]` (the helpers throw otherwise), which keeps it at least 100 px left of the face rectangle. At 48 px with the 12 px backing pad these lines are too wide and were broken: `prove their` / `results,` (L-005), `workflows` / `that learn` (L-167), `operations` / `that recover` (L-169). `RECOVER` / `WHEN REALITY` / `CHANGES?` (H-003, 44 px) and `OPERATIONAL` / `KNOWLEDGE` (H-145, 44 px) follow the storyboard's own line counts.

## D5. Storyboard type sits outside the 80% title-safe box
SO-O5 wants key text inside title-safe (x >= 128). The storyboards place hook type at x80 / x85, statements at x100 and the lower-thirds at x64 / x84. Followed the storyboards (SO-O10); everything stays inside action-safe (x >= 64).

## D6. FRT-06 strip: one line, fixed, white, sized by character count
- Section 4 decision 4 (one line) overrides FRT-06's "max two lines", "two lines" state and "shot-specific safe reposition"; GAP-STG-L-01 says the strip never moves. Scenes reframe content instead.
- Text is white `#FFFFFF` (prompt, inventory conventions, SO-O4); FRT-06 and GAP-STG-L-01 say bone text, and the KIT-02 harness used bone.
- `kitSubtitleFit` keeps 15 px and steps to 14 / 13 px only for cues longer than 111 / 119 characters; past 128 it throws. The sidecar limit of about 42 characters per line (FRT-06) is a VO-03 / VO-04 rule; H-012 (45) and H-013 (44) exceed it.
- Launch-script conflict: the inventory records `launch-video-script.md:45` as a larger, lower strip (x120-1160, y658-705, 20 px bold; contradiction 4). The current line 45 already reads x128-1152, y630-688, one line, 13-15 px, so it now agrees with section 4, which was followed. The same line still says the black strip stays present with no glyphs during silence; owner decision KIT-02 D10 (draw nothing, host stays mounted and empty) was followed.

## D7. Harness cue timing is the entry boundary
Harness cues span whole storyboard entries, including a cue at 0.0 s (the captions reference suggests starting 0.1-0.3 s in). Final cue windows come from the approved word timings (VO-03 / VO-04).

## D8. Hackathon credit line is a variant, off by default
The prompt asks for a hackathon credit on the presenter lower-third; storyboard H-004 / H-005 shows name and school only and the inventory forbids invented credits. The hackathon card has a third line bound to `presenter-credit` with the exact H-153 string `IBM AI Builders Challenge, North America · AI for Business` (Plex Mono 400 11/16), shown only with `data-credit="on"`. Open question: show it in the film or not.

## D9. Lower-third is a stage card
The card reuses stage.html's `.kit-card` (2 px ink, 6 px hard shadow, 8 px radius), keeping KIT-01's rule that only stage cards carry the hard shadow. A scene using the lower-third needs the stage.html style block. Hackathon name Space Grotesk 700 22/26, launch name Plex Mono 700 18/24 (GAP-STG-L-02 overrides STG-04's single font), school Plex Mono 400 14/20.

## D10. Choreography read from conflicting entry lines (harness only; film scenes own timing)
- H-002 keeps `What if` (400) above `LEARN` / `PROVE` (700): SCREEN mentions "regular-weight connective space".
- H-147 `HUMAN CONTROL` stays 400; only `CAN IMPROVE` is named 700.
- L-168 SCREEN says the second line replaces the first; MOTION says the first shifts up. Followed MOTION. The first harness pass overlapped the lines (snapshot 166.03-166.25 s); now the shift takes 400 ms and `agents that prove` enters at +300 ms for 700 ms.
- L-169: prior lines fade 150 ms, then `operations` / `that recover` enter (no crossfade), with a 700 ms swap on `recover`.
- L-002: the `workflows` swap starts at 1.70 s, overlapping the end of typing, so 700 shows before the 2.0 s cut.
- L-005 closer crop is an instant world scale 1.06 (`kitCameraToAnchor` reduced); H-003 pushes 1 -> 1.06 over 0.9 s with camera.js's fixed `power2.inOut` (storyboard stage ease is cubic-bezier(.16,1,.3,1)).

## D11. Steps at scene time 0 land 1 ms late
GSAP does not re-render a zero-duration tween sitting on the timeline origin when the playhead leaves 0 after a reverse seek (found by the reverse-seek QA). `kitTypeStep` clamps to 0.001 s, so H-001 / L-001 show their first character on frame 1, not frame 0.

## D12. Scramble design
Glyphs `#%&+=<>/|` only (no letters or digits, so no value can be spelled); three seeded noise rows cycle per step; characters lock left to right at 28-34 chars/s; `data-kit-from` holds a same-length label until `at`. The mask test (`BANK ACCT` -> `*********`, `TAX ID` -> `******`, `CARD` -> `****`) is P1 and runs only in the QA scene: storyboard L-040 keeps the labels readable above separate masking bars.

## D13. Variables
Helpers read a bound line's text through `window.__hyperframes.getVariables()`, so the typed length never depends on when bindings apply (verified with a host `data-variable-values` override). Several lines in one scene suffix the key: `kinetic-text-2`, `subtitle-text-3`. The presenter `<video>` has no `data-var-src` variable (the video variable type is unverified); replace `TAKE` in its path.

## D14. Registry searched, nothing installed in the kit
`catalog --tag caption-style`, `--query "lower third"`, `--query "typewriter scramble text"`. `typewriter` and `scramble-reveal` were added to a throwaway project and read: the first animates `max-width` (layout) in plain steps without jitter; the second writes `textContent` with `tl.set`, which did not revert on reverse seek in a GSAP 3.15 test here, and owns its own composition and timeline. The `lt-*` / `yt-lower-third` blocks are third-party lower-third art, which STG-04 forbids.

## D15. Harness-only choices
QA-only placements: `qa-credit` at 30 s (hackathon) and `qa-variants` at 60 s (launch), outside any storyboard beat. The preview server mounts scenes lazily around the playhead, so `qa-type.js` reaches each scene with `__player.renderSeek` first. `window.__kitTypeHarness` and the `.kq-` slot styles are harness-only; film scenes must not copy them.

## D16. Check warnings weighed and left (both harnesses: 0 errors)
`film_silent` / `audio_none` (no audio exists), `text_below_floor` (subtitle 15 px = 22.5 px, school 14 px = 21 px and credit 11 px = 16.5 px delivered are spec sizes), `dead_stretch` (gaps between storyboard-timed harness scenes), `line_unread` (storyboard-limited windows, see notes), lint `composition_file_too_large` / `timeline_track_too_dense` (harness scenes inline whole snippets).

## D17. STG-16 shoot graphics live in the harness
`harness/shoot-guide.html` (framing overlay, take check over a recorded file, slate with the verbatim line per take, checklist) is a standalone page, not a composition; sync never copies `harness/`, so the slate cannot reach the film. The inventory's "10 s empty room and 30 s room tone" is used; the launch shoot list says 10 s of room tone.

## D18. Process
`history begin/end --who opus` ran in both harness projects and reported "Nothing changed in this turn" (generated by script). `work/harness-type-*` and the snapshots were deleted after QA; rebuild with `work/KIT-03-notes.md`.

## D19. Owner decisions (2026-11-22: the agent's recommendations accepted)
- **owner: storyboard typing windows stand.** Where a storyboard entry gives a type-on duration (H-001, L-001, L-002, L-003, L-167 and the others in D2), pass `duration` and type the phrase in that window even below 28 chars/s. Use `cps` (28-34, enforced) only where the storyboard gives no duration. Do not "fix" the slow windows by changing cps or the storyboard.
- **owner: hackathon credit line stays off.** The film lower-third shows name and school only (`data-credit="off"`, the snippet default), exactly as H-004 / H-005. The `presenter-credit` line remains a variant; the exact credit appears on the end card (H-153), never invented elsewhere.
- **owner: short reading windows stand.** L-004 `from your people,`, L-099 `STOPPING CAN BE CORRECT`, L-121 `UNKNOWN ≠ COMPLETE` and H-147 `HUMAN CONTROL` keep their storyboard windows; the subtitle strip carries the spoken words. HK / LK scenes must not extend these lines into the next entry's window unless that entry says the shot or phrase continues, and must not shorten the window further. The `line_unread` check warnings on them are expected; record them in the scene's notes, not as defects.

## D20. Notes for future agents
- Mount order: copy `fonts.css`, the stage.html `style` block, the type.html `style` block, then markup; scripts: stage `script`, `camera.js` (if a camera or crop is used), type `script`, then your tweens. The lower-third depends on `.kit-card` from stage.html.
- All type, lower-thirds and captions are siblings of `#SCENE-world` inside `.kit-stage`; never put them in the world.
- Every helper writes a hold at scene time 0 for the property it animates, so call each helper once per element and property; two helpers animating the same property of one element (for example two `kitTypeWeight` calls) conflict. Chain states with `from` / `to` instead.
- Use `kitTypeStep`-style explicit fromTo for any instant change you add yourself; plain `tl.set` of text or transform did not reverse cleanly in QA (D11, D14).
- Footage-tone lines throw if they leave `[80,110,520,360]`; break lines rather than shrinking type below 44 px.
- Captions: one cue element per voiced entry with that entry's window until VO-03 / VO-04 deliver word timings; silent entries get no element. Run `kitSubtitleFit("#SCENE-captions")` once after the markup exists.
- Presenter footage: replace `TAKE` in the `presenter` group path once SHOOT-04 has ingested the take; trim the slate with `data-media-start`; grades go through `npx hyperframes media-treatment`, never CSS filters.
- QA: rebuild the harness and run `qa-type.js` after any change to `type.html` (commands in `work/KIT-03-notes.md`); the preview mounts scenes lazily, so seek with `__player.renderSeek` before inspecting a scene.
