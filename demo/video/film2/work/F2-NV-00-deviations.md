# F2-NV-00 deviations

**D1 · Host id `n04-how`.** One scout digest wrote `n04-how-it-works`; the prompt, ROADMAP 0.3/F2-NV-00 and `index.html` use `n04-how`. Decision: `n04-how` everywhere. Note: use that id for the file, host, `#root` and timeline key.

**D2 · Guidance files copied unchanged.** `AGENTS.md` and `CLAUDE.md` in `demo/video/hackathon/` are identical and generic (no project name), so both were copied verbatim. Note: they carry no Film 2 rules; the binding ones are in ROADMAP 0.4/0.9.

**D3 · `hyperframes.json` copied verbatim.** Its `$schema` and `registry` URLs are project config, never rendered; the no-external-URL rule applies to `index.html`, `compositions/` and assets. Note: `hyperframes registry` calls reach the network by design; do not use them in this project without the owner's say.

**D4 · CLI version drift.** `package.json` scripts pin `hyperframes@0.9.85` (as the hackathon project does); the `npx hyperframes` on PATH is 0.10.17. Lint was run under both (0 errors, 0 warnings). Note: run the final delivery check with the pinned version too.

**D5 · Slate extras.** The shells carry a slot-clock rule (a 2 px rule tweened with `scaleX` over the host) beside the labelled slate. It gives the timeline a tween (no static-sweep warning) and shows scene-local time in every snapshot. Slate text is ≥28 px because `check` raised `text_below_floor` at 16–24 px. Note: replace the whole file when you build the scene; nothing in the slate survives.

**D6 · Root variables.** `index.html` declares only the six colour tokens. Clip, still and footage variables are not declared, since the files are not copied here. Note: each NV step adds its own `data-composition-variables` on its scene root.

**D7 · Root timeline init.** The root script adds `window.__timelines = window.__timelines || {}` before registering `main` (the hackathon root omits it). No behaviour change.

**D8 · Caption hosts and the voice switch.** Both caption hosts are structurally identical and empty (no cue elements; the strip is a transparent `.kit-f2-sub`). The AI host is mounted without `class="clip"`, as the hackathon captions host is. The owner voice is rendered from a copy `index-owner.html` with `--composition` (flag exists in the CLI; the recipe is in `work/captions-switch.md`); the owner host needs `#n-captions-owner { z-index: 80; pointer-events: none; }`. Note: `--variables` cannot swap hosts. F2-VO-03 and F2-QA-02 must follow the recipe and verify exactly one caption host and one narration lane per render.

**D9 · Scratch narration mounted as timing only.** 52 clips on track 6 at manifest entry starts; silent S-605, S-606, S-611 get nothing. The owner has not listened. Do not render or share a draft with this voice as a final mix.

**D10 · Measured vs manifest durations.** `ffprobe` output differs from the manifest by ±0.000000333 s (six-decimal rounding); the fragment uses the 3-decimal ffprobe value. Entries within 0.15 s of their window end: S-204 (0.096 s), S-402 (0.053 s), S-705 (0.053 s). Note: do not add padding or latency before these cues; a conform step may only shorten, never stretch speech.

**D11 · Tracks 4 and 5 not mounted.** Music and SFX are declared in a comment only; F2-AUD-01 mounts them. The root has no `data-fx-chain` yet (the hackathon one is a true-peak limiter on the master bus); F2-AUD-02 decides it.

**D12 · Ledger built by a write-capable task agent.** The first scout could not write; a second agent wrote `work/F2-NV-00-inputs.md`. The integrator re-verified all 22 sha256 values and the nine frame counts against the files. SFX frame lists and traps in it are quoted from the PRT/CAP files and the storyboard; re-read the source before relying on a single frame.

**D13 · Empty `audio/` directory.** Kept with `audio/.gitkeep`. Nothing mounts from it yet.

**D14 · Reading-text floor is in delivered px.** `check` raised `text_below_floor` on 16 px authored slate text (reported as 24 px), so the 28 px floor is measured at 1920×1080: new reading text needs at least 18.7 authored px (use 19+). [INFERENCE from the warning text; the slate itself uses 28 authored px.] Captured product text is raster inside the video and is not measured. Note: the caption strip's 27 px authored (40.5 delivered) already clears it.

**D15 · One commit instead of three.** The `commit` draft preselected the whole change set and `git reset` is forbidden, so project scaffold, work notes/ledger and the ROADMAP edit landed in `fa83000` together. Content is unaffected; later steps may split with `d.only(...)` before the first `take`.

**D16 · Shared clip copies belong to the integrator.** NV-00 said each scene copies its own clip pair. N1 reuses the detail, wall and verify pairs that N6 and N7 also mount, so parallel scene agents would race on the same files. Decision for the NV wave: the integrator copies all nine pairs into `assets/clips/` once (verified against the ledger hashes) before any scene starts; scenes only reference them (see `docs/video/film2/work/F2-NV-wave-prompt.md`).

**Owner decisions (2026-12-06, "go with recommendations"):**
1. AI scratch voice stays timing-only. The owner's listening check happens at the F2-NV-polish picture review (the first time picture and voice play together), not before the scenes are built. If the owner rejects `am_michael`, regenerate with F2-VO-01 before F2-VO-03; no scene is affected because scenes carry no audio.
2. The delivery root declares a master true-peak limiter in F2-AUD-02 (ceiling -1.5 dBTP, lookahead 3, release 120, as in `demo/video/hackathon/index.html`; matches the design delta's -1.5 dBTP target). Not mounted now.

**Open questions:** none.
