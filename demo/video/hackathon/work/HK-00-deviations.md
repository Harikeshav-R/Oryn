# HK-00 deviation register (2026-11-23)

For agents building HK-01..HK-14, VO-03 / VO-04, AUD-01 and HK-assemble in `demo/video/hackathon/`. Everything here differs from the HK-00 prompt, ROADMAP 0.3-0.4 or the inventory. Owner decisions (2026-11-23, the agent's recommendations accepted) are marked **owner**. The KIT-01..KIT-05f registers in `demo/video/stage-kit/work/` stay binding; this file adds to them.

## D1. Fonts live in `assets/kit/fonts/`, not `assets/fonts/` (owner, KIT-01 D2)
HK-00 step 2 and SO-O4 say copy the ten faces into `assets/fonts/`. KIT-01 D2 (owner) keeps one copy in `assets/kit/fonts/` (synced, OFL notices in `assets/kit/fonts/licenses/`). `index.html` declares the ten faces from there; scenes copy `assets/kit/snippets/fonts.css` (same paths) into their template. Never create `assets/fonts/`. Verified in the preview: all ten faces report `loaded`.

## D2. One empty root caption host; VO-03 chooses the location (owner)
HK-00 asks for a single root captions-track host; KIT-03 D6/D20 places a `.kit-sub` host inside each scene's `.kit-stage` (sibling of `#SCENE-world`, z 80). Built: `#hk-captions` (captions track, 0/180, [192,945,1536,87] = authored [128,630,1024,58], z 80, transparent, no children). Scenes HK-01..HK-14 add NO caption cues and may omit `.kit-sub`. VO-03 / VO-04 pick exactly one location (this root host, or the scene hosts) and remove the other, so captions never draw twice. Silence draws nothing (KIT-02 D10).

## D3. Placeholders are empty bone frames (owner)
The fourteen `compositions/hk-*.html` draw nothing and add no tweens; the preview is a plain `#F6F6F3` field for 180 s. No labelled section cards, dot grid or stand-ins were added (the prompt forbids fabricated placeholder content; the dot grid belongs to each scene's copy of `stage.html`). Each HK step replaces its whole file and keeps the root id, `data-composition-id` and timeline key equal to the host id.

## D4. Media paths follow the HK prompts (owner)
- Product clips: `assets/clips/hackathon/<clip-id>.mp4` + `.json` (every HK-02..HK-13 prompt says "copy under assets/clips/hackathon/"). Root variables `clip-*` default to these paths.
- Presenter takes: `assets/footage/hk-hook.mov` (`presenter-hook`) and `assets/footage/hk-close.mov` (`presenter-close`), the names ROADMAP 0.3 and the HK-01 / HK-14 prompts use. KIT-03 type.html's `assets/footage/TAKE.mp4` example is not used; replace `TAKE` with these files. No "tighter take" variable exists until SHOOT-04 delivers one.
- Bob recordings: `assets/footage/bob-*.mov` (KIT-05c). `enroll-frame` keeps the kit default `assets/clips/hk-h4a-enroll-f0.png`; HK-05 may move it to `assets/clips/hackathon/` and must update the variable with it.
- Nothing is copied yet: each scene copies only what it mounts (SO-O10). No path has a leading slash.

## D5. Variables are declared at the root but do not reach scenes
The root declares brand copy (`wordmark`, `presenter-name`, `presenter-school`, `project-url`, `end-credit-2`), six colours and every media source. HyperFrames does not cascade root variables into sub-compositions: each scene declares the keys it binds in its own root `data-composition-variables` (the kit snippet headers list them), or the host passes `data-variable-values`. Keep the root defaults and the scene defaults identical; change both together.

## D6. Root timeline stays empty; GSAP is local
`main` registers an empty paused timeline; never `add()` a scene timeline. GSAP 3.15.0 is `assets/vendor/gsap.min.js` (npm tarball, sha256 92bb9a96476f983d212a2bc4f54c889039c1696dd4461d40a736860938570fbb); the scaffold's jsdelivr tag was removed (KIT-01 D11). Scenes use the global `gsap`; never add a script tag for it.

## D7. Slots equal clip lengths; no host overlap
ffprobe and the sidecars agree with the CAP table and the slots: 780 / 180 / 210 / 210 / 210 / 240 / 330 / 420 / 480 frames, 2560x1440, 30 fps, silent. Hosts are contiguous. Crossing transitions (H-013 -> H-014, H-026 -> H-027) belong to the outgoing scene (KIT-05f D8); never overlap hosts or run a transition at the root.

## D8. Expected check warnings on the scaffold
`sweep_static`, `first_frame_empty`, `film_silent`, `audio_none`: the scaffold is empty and silent by design. They disappear as scenes and AUD-01 / VO steps land; do not silence them with `data-no-timeline` on the root.

## D9. Process
- `npx hyperframes init` produced `AGENTS.md` / `CLAUDE.md` (generic HyperFrames guidance) and `hyperframes.json` with `authoringSkill: "hyperframes"`; kept as generated.
- `.gitignore` excludes `.hyperframes/` (CLI history, check reports, snapshots: machine-local), `.thumbnails/` (Studio cache) and `work/*-snaps/`. Never delete `.hyperframes/` locally; it holds history.
- `history begin/end --who opus` ran; `end` reported "Nothing changed" because files were written directly, so there is no HK-00 receipt.
- `editor.html` is the KIT-02 harness editor: open `http://localhost:<port>/api/projects/hackathon/preview/editor.html?hackathon=<this url>`.
- Kit refresh: `node demo/video/stage-kit/sync.mjs --project hackathon` (non-destructive; currently 40 files unchanged). Never edit files under `assets/kit/` or `compositions/kit/`; a snippet change is a KIT step.

## Notes for future agents
- Read this file, `work/HK-00-notes.md` and the KIT deviation registers before building a scene.
- HK-01 is blocked until SHOOT-02 / SHOOT-04 deliver `demo/video/footage/hk-hook.mov`; HK-02..HK-13 have their inputs. Building out of order is fine: slots are fixed.
- A scene must start by mounting its incoming frame where the previous scene's crossing transition ends (KIT-05f D8): HK-02 starts on `hk-h2-problem` frame 0; HK-03 starts on the lifecycle's first frame.
