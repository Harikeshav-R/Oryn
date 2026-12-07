# KIT-02 deviation register (2026-11-22)

For agents building HK-xx and LK-xx scenes on the camera, KIT-03 (FRT-06 subtitle strip) and anyone using the preview editor. Everything here differs from the inventory (FRT-04, FRT-05), the KIT-02 prompt or the HyperFrames skill. Owner decisions (2026-11-22, the agent's recommendations accepted) are marked **owner**.

## D1. The editor is served by the project's own preview server
FRT-05 describes one editor that switches cuts in place. The HyperFrames preview server sandboxes a composition framed by another origin (`Content-Security-Policy: sandbox allow-scripts`), and its `<video>` then fails with `MEDIA_ERR_SRC_NOT_SUPPORTED` (observed on 0.9.83). So `harness/editor.html` is copied to `<project>/editor.html` and opened at `http://localhost:<port>/api/projects/<id>/preview/editor.html`; it frames only its own project. Each cut is its own project on its own port, so `Hackathon` / `Launch` open the other project's editor with the same `frame` (the explicit frame is retained). A cut with no URL is disabled. A film project (HK-00 / LK-00) gets the editor by copying the file; sync does not copy `harness/`.

## D2. "Capture frame" is the preview server's own frame render
The button opens `<project api url>/thumbnail/index.html?t=<frame/30>&format=png&w=1920&h=1080`: a 1920x1080 PNG rendered server-side from the composition alone, so it cannot contain editor chrome or guides. The editor does not rasterize anything itself.

## D3. 30 fps, 5400 frames, readout in hundredths
Inventory FRT-05 says 60 fps and 0-10799. Per the prompt the range is 0-5399. The readout is `mm:ss.cc`, so the last frame reads `02:59.96 / 03:00.00`. Shift+arrows jump 30 frames (one second, as the inventory intends). PageUp/PageDown keep the browser's native range behaviour.

## D4. Guides exist only in the editor
The HyperFrames skill says Studio draws safe guides and a composition must never add them. FRT-04 asks for preview-only guides. They are drawn in `editor.html` over the iframe, never in a scene or snippet; `qa-camera.js` asserts that no composition contains `ACTION SAFE` / `TITLE SAFE`. Guides are 1px dashed `#8A8A83`, labels IBM Plex Mono 11/16 `#55554F`.

## D5. Editor copy
Visible labels are exactly `Hackathon`, `Launch`, `Play`, `Pause`, `Frame`, the readout, `Safe areas`, `Capture frame`, `ACTION SAFE`, `TITLE SAFE`. The optional `1280 × 720` / `60 fps` labels are omitted (60 fps is obsolete). SkipBack / SkipForward are icon-only with accessible names `First frame` / `Last frame`. A screen-reader-only status says `Captured frame N`.

## D6. Camera API beyond the named helper
`kitCameraToAnchor(tl, wrapper, rect, {at, duration, scale, viewportWidth, viewportHeight})` is as specified, plus `reduced: true` (jump to the pose at `at`, as every KIT-01 helper offers). Companions in the same file: `kitCameraAnchorRect(sidecar, name, frame, placement)`, `kitCameraFrameAt(sidecar, sceneTime, clipStart)`, `kitCameraPose(rect, opts)` and the constants `KIT_CAMERA_FULL`, `KIT_CAMERA_ACTION_SAFE`, `KIT_CAMERA_TITLE_SAFE`. The ease is fixed at `power2.inOut` (a camera move eases both ways); there is no ease option. Defaults: duration 0.8 s, scale 1. The first move on a wrapper also adds `tl.set` to the wide pose (x 0, y 0, scale 1, origin 0 0) at scene time 0, so frame 0 and every reverse seek start wide. Moves on one wrapper must be appended in time order and must not overlap (throws). The wrapper may be a selector or an element; `<video>`, `<audio>` and `.clip` elements are refused.

## D7. Which frame's rectangle
The rectangle is read from the clip frame on which the camera lands (`kitCameraFrameAt(SIDECAR, at + duration, clipStart)`), so the anchor must be on screen at the landing frame. The helper never re-reads the sidecar during the move. If the UI moves after landing, the camera holds; author another move.

## D8. Edge rule uses the scaled pose; the grid may show
`kitStageAssertPan(dx, dy)` ignores scale. `kitCameraPose` computes the visible world box (`-x/s .. (vw-x)/s`) and throws when it passes the 1296 px grid bleed. Each edge is monotonic during a move, so checking both ends covers every frame (QA confirms on every frame of both harnesses). Framing an anchor near the clip edge at high scale shows the dot grid beyond the clip (rendered stage, not an unrendered edge).
**owner: no clamp.** The helper keeps its contract (the anchor centre lands on the viewport centre) and never clamps to the clip bounds. A scene that wants product-only framing chooses anchor and scale so the visible world box stays inside the clip's placement: check `kitCameraPose(rect, {scale})` (`-x/s`, `-y/s`, `(1280-x)/s`, `(720-y)/s` against the placement) while authoring, and look at the landing snapshot. Do not add a clamp option to `camera.js`.

## D9. Sidecars are inlined, trimmed
A composition may not fetch, and sidecars are 0.2-3 MB. A scene inlines only the anchors it uses, sidecar-shaped with full per-frame arrays, so `kitCameraAnchorRect` fails on a missing name, an out-of-range frame or a null rect exactly as it does against the full file. The harness builder also resolves every move against the full sidecar before writing.

## D10. Harness content is a demonstration
The camera moves in the two harness projects are QA choreography, not storyboard motion. The scene is mounted at the storyboard time of its clip (hackathon 82 s, H-057; launch 32 s, L-035) in a 180 s root. Caption cues are the storyboard VO verbatim for the entries the clip covers (H-057-H-060; L-035-L-043), one cue element per entry.
**owner: silence draws nothing.** FRT-06's "blank strip" / "silence is empty" means no visible ink bar during a silent entry (storyboard entries say "no subtitle"): the caption host stays mounted and empty, no cue is shown, and no `—` is written. KIT-03 builds the FRT-06 empty state this way.

## D11. QA handle in the harness scene
Scene scripts run in their own scope, so the harness scene sets `window.__kitCameraHarness` (moves, expected poses, the inlined sidecar and the scene's own helpers) for `qa-camera.js`. This is harness-only; film scenes must not copy it.

## D12. Check warnings weighed and left (both harnesses: 0 errors)
`film_silent` / `audio_none` (kit has no audio), `first_frame_empty` (film frame 0 is before the scene), `sweep_static` (the check samples a 180 s film; the 6 s / 12 s scene is rarely sampled; snapshots and per-frame DOM QA show the motion), `text_below_floor` (SO-O4 subtitle 15 px authored = 22.5 px delivered, below the generic 28 px floor), `timeline_track_too_dense` (one video plus 4 / 8 caption cues).

## D13. Builder rebuilds in place; history has no receipt
`build-camera-harness.mjs` overwrites generated files and keeps `.hyperframes/`, so project history survives a rebuild (KIT-01's builder deletes the directory). `history begin/end --who opus` ran in both projects and reported "No changes recorded": the projects are generated by script, not edited through the CLI.

## D14. Registry searched, nothing installed
`catalog --tag camera` lists `ui-focus-zoom`, `cursor-zoom-follow`, `yt-camera-move`. Not used: the prompt fixes the helper signature and the sidecar anchor contract, the camera must move `.kit-world` only, and `add` needs the network.

## D15. Editor clock
Play uses `requestAnimationFrame` in the editor page only, converts elapsed time to an integer frame and sends a seek per frame. The composition itself has no timer, clock or media call (static check on both generated scenes).

## D16. README section added (owner)
The owner allowed a KIT-02 section in the KIT-01 `README.md` (camera, harness, editor). Sync already copies `snippets/camera.js` to `assets/kit/snippets/` and `compositions/kit/` (unmounted; lint skips it).

## D17. Throwaway output removed
`work/harness-camera-*` and `work/kit02-snaps/` were deleted after QA (they held clip copies and artifacts). Rebuild with the commands in `work/KIT-02-notes.md`; never commit them.

## D18. Notes for future agents
- Subtitles in a camera scene are siblings of `#SCENE-world` inside `.kit-stage` (z 80), never inside the world, or the camera moves them.
- Never put a CSS `transform` on `.kit-world`; GSAP owns it. The scene's first `kitCameraToAnchor` call sets the wide pose at local time 0.
- Read the anchor at the landing frame: `kitCameraFrameAt(SIDECAR, at + duration, clipStart)`, where `clipStart` is the `<video>`'s scene-local `data-start`. Anchors are null outside their visible runs (e.g. `lk-l4-privacy` `exclusions` is null on frames 90-144); the helper throws there by design.
- To preview a film project with the editor, copy `harness/editor.html` to `<project>/editor.html` and open it through that project's own preview server (D1).
- `harness/qa-camera.js` relies on the harness-only `window.__kitCameraHarness` handle (D11) and `#cq-` ids; adapt both before reusing it on a film scene.
