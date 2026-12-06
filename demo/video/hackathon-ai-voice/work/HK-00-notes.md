# HK-00 notes (2026-11-23): hackathon scaffold

Tempo: 30 fps, 180 s (5,400 frames), 120 BPM grid from frame 0. Authored 1280x720, delivered 1920x1080 (scenes scale 1.5 via `.kit-stage`).
Root `main` 0/180, empty paused timeline; scene timelines are never added to it (the runtime nests mounted scenes itself).

| Host = scene root = timeline key | Start | Dur | Entries | Owner step | Clip frames (ffprobe = sidecar = slot) |
|---|---:|---:|---|---|---|
| hk-h1-intro | 0 | 26 | H-001-H-013 | HK-01 | presenter (missing) |
| hk-h2-problem | 26 | 26 | H-014-H-026 | HK-02 | 780 |
| hk-h3a-lifecycle | 52 | 10 | H-027-H-036 | HK-03 | stage |
| hk-h3b-ai | 62 | 11 | H-037-H-047 | HK-04 | stage |
| hk-h3c-bob | 73 | 9 | H-048-H-056 | HK-05 | BOB-14 recordings |
| hk-h4a-enroll | 82 | 6 | H-057-H-062 | HK-06 | 180 |
| hk-h4b-observe | 88 | 7 | H-063-H-069 | HK-07 | 210 |
| hk-h4c-playbook | 95 | 7 | H-070-H-076 | HK-08 | 210 |
| hk-h4d-agent | 102 | 7 | H-077-H-083 | HK-09 | 210 |
| hk-h4e-simulate | 109 | 8 | H-084-H-091 | HK-10 | 240 |
| hk-h4f-job | 117 | 11 | H-092-H-102 | HK-11 | 330 |
| hk-h4g-heal | 128 | 14 | H-103-H-116 | HK-12 | 420 |
| hk-h4h-breadth | 142 | 16 | H-117-H-132 | HK-13 | 480 |
| hk-h5-close | 158 | 22 | H-133-H-154 | HK-14 | presenter (missing) |

Hosts are contiguous; crossing transitions live in the outgoing scene (KIT-05f D8). Every slot equals its clip length; nothing is retimed.

Decisions
- Fonts: KIT-01 D2 (owner) wins over HK-00 step 2: faces declared from `assets/kit/fonts/` (root @font-face + each scene's copy of `assets/kit/snippets/fonts.css`); no `assets/fonts/` duplicate. OFL notices in `assets/kit/fonts/licenses/`.
- Captions: one empty root `captions` host `#hk-captions` on the reserved strip [192,945,1536,87] (= authored [128,630,1024,58]), z 80, transparent. VO-03 picks ONE location (this host or the scene `.kit-sub` hosts of KIT-03 D6/D20), never both.
- Audio: empty untimed `#hk-audio`. Presenter takes keep sound later with `data-has-audio="true"`; product clips muted.
- GSAP 3.15.0 vendored at `assets/vendor/gsap.min.js` (sha256 92bb9a96…0fbb); the scaffold's CDN tag was removed.
- Variables (root): wordmark, presenter name/school, project URL, hackathon credit, six colours, nine clip paths, Bob recordings, enroll frame, textures, presenter takes. Root variables do not cascade into scenes: each HK scene declares its own keys (or the host passes `data-variable-values`).
- Presenter defaults follow the HK-01 / HK-14 prompts: `assets/footage/hk-hook.mov`, `assets/footage/hk-close.mov` (owner D4 in `work/HK-00-deviations.md`).
- Media are NOT copied yet: each HK scene copies what it mounts (`assets/clips/hackathon/`, `assets/footage/`).
- `editor.html` copied from the kit harness (KIT-02 D1): `http://localhost:<port>/api/projects/hackathon/preview/editor.html?hackathon=<api url>`.

Expected check warnings on the empty scaffold (intentional, not defects): `sweep_static`, `first_frame_empty`, `film_silent`, `audio_none`.
Risks: placeholders are bone-empty; HK-01..HK-14 replace whole files. Never mount `compositions/kit/*` or `assets/kit/snippets/*`.
Deviations and owner decisions: `work/HK-00-deviations.md`.
