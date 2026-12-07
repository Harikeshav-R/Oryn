# PRE-02 notes (2026-11-18)

No HyperFrames project exists yet; no scene history or stage QA was run.

## Environment (observed today, this machine)
- Repo root `/Users/hari/Developer/Oryn-demo`, branch `demo/video`; main checkout `/Users/hari/Developer/Oryn` is a separate worktree and was not touched.
- ffmpeg 9.0.2 and ffprobe 9.0.2 (`/opt/homebrew/bin`); node v26.13.1; npx 11.20.0; bun 1.4.4; Google Chrome 157.0.8103.79.
- Disk: 54.5-55 GB free of 461 GB (89% used).
- `npx hyperframes doctor --json`: exit 0, `ok: false`, v0.9.69. Failing checks: whisper-cpp (optional), Kokoro TTS (optional), MusicGen (optional), Docker installed but not running. Passing: Node, FFmpeg, FFprobe, Chrome (system), disk, 18 GB RAM (4 GB available at check time), Apple M3 Pro 11 cores. Doctor says loudness numbers are only comparable on ffmpeg 8.0.1 (this machine has 9.0.2).

## Audio tool availability
- ffmpeg filters present: loudnorm, ebur128, astats, volumedetect, silencedetect, acompressor, sidechaincompress, alimiter, amix, adelay, sine, aevalsrc, anoisesrc. Encoders: pcm_s16/s24, flac, aac, libopus, libmp3lame. `lame` binary present.
- Missing: sox, rubberband, aubio, fluidsynth, whisper-cli, opusenc, flac CLI, yt-dlp.
- HyperFrames CLI has `beats`, `normalize-audio`, `transcribe` (whisper runtime would install on first use; Parakeet not installed), `media-treatment`.
- Music: HeyGen not signed in (no `HEYGEN_API_KEY`, `heygen` CLI absent): catalog music unavailable. MusicGen not installed; its weights are CC-BY-NC 4.0 (https://huggingface.co/facebook/musicgen-small), prompt-only control, no tempo or key guarantee: not usable as the contest music source without a licence decision. Lyria needs `GEMINI_API_KEY`: not set. No music track exists. A 120 BPM, 4/4, A minor bed must be an original synth render (ffmpeg or other DAW) or a licensed track with recorded rights.
- SFX: 19 bundled MP3s in the hyperframes package (`.../skills/media-use/audio/assets/sfx/`), documented as Pixabay Content License, no attribution required; I could not open the Pixabay licence page (HTTP 403 bot block), so the licence is as stated by the package, not independently verified. Openverse retrieval is CC0/CC BY only and needs credits for CC BY.
- Beat-grid facts: 120 BPM, 1 beat = 0.5 s = 15 frames at 30 fps, 1 bar = 2.0 s = 60 frames.

## Screenshots
- Three blurred textures are staged in `assets/textures/` (`texture-1-work-app.png`, `texture-2-grid.png`, `texture-3-comms.png`, 2400x1155, metadata stripped). They are online stand-ins that the owner accepted on 2026-11-19, NOT user-supplied screenshots; the owner plans to replace them with their own if needed. Slot 1 = texture 1, slot 2 = texture 2, optional slot 3 = texture 3.

## Audio staged (2026-11-19, owner decision: use the bundled defaults)
- `demo/video/audio/sfx/`: the 19 HyperFrames bundled SFX MP3s with their `CREDITS.md` and `manifest.json` (copied unmodified). Per the package's CREDITS.md they are under the Pixabay Content License; the owner confirmed on 2026-11-19 that this licence allows the use. I could not open Pixabay's own licence page (HTTP 403 bot block).
- Music: HyperFrames and brag-slim bundle no music. Candidate 1 ("The Paranormal Is Real (ft. Carrie)" by Leonell Cassio, Pixabay) was evaluated (168 s, 120 BPM but off-grid in breakdowns, A minor, possible vocals) and rejected; its files were deleted. Candidate 2 below was selected.
- Music candidate 2 (owner supplied 2026-11-19): `demo/video/audio/music/tunetank-dreamy-soft-house-348246.mp3` ("Dreamy Soft House" by Tunetank, https://pixabay.com/music/house-dreamy-soft-house-348246/, Pixabay Content License per the listing, published 2025-07-30). Measured: MP3 48 kHz stereo 256 kbps, 207.288 s (covers the 180 s film), -7.1 LUFS integrated, LRA 2.7 LU, sample peak +0.4 dBFS (clipped, so it needs a gain drop before mixing). `hyperframes beats`: 117.5 BPM (median beat interval 0.51 s, p10 0.48, p90 0.53), so it is NOT 120 BPM; a 2.13% pitch-preserving tempo change (`atempo=1.0213`) would bring it to 120. Key (librosa chroma): G# major / C# major (60-90 s unclear, D# minor), NOT A minor; no clean fix. Title has no featured vocalist; vocals not checked by ear. Beat data: `PRE-02-music2-beats.json`. No candidate is selected yet.
- Music SELECTED (owner, 2026-11-19): candidate 2. The beats tool was unreliable on it (irregular intervals), so tempo was re-measured on the sub-150 Hz onset envelope: kick tempo is 117.000 BPM (116.95-117.00 per segment), phase 0.024-0.030 s from the file start, stable over the whole track. Stem built with ffmpeg: `atrim=start=0.026, atempo=1.0256410256, atrim=end=180, afade=t=out:st=176:d=4:curve=qsin, volume=-9dB`, 48 kHz stereo 16-bit WAV, `demo/video/audio/music-bed-120bpm-180s.wav` (180.000 s, 8,640,000 samples). Measured on the stem: kick tempo 119.995 BPM, kick phase 0.006-0.012 s (under half a frame) from t=0, -16.2 LUFS integrated, LRA 2.6 LU, sample peak -8.4 dBFS. Not done: downbeat/bar position unknown, so beat 1 of the grid is a kick but not necessarily a bar start; key stays G#/C# major (not A minor); first kick sits at about 0.54 s because the source opens with about 0.3 s of silence; vocals not checked by ear. Candidate 1 is not used.

## Risks
- `⌘` (U+2318) is absent from all ten staged font faces; the command-palette keycap needs an SVG or text.
- Brand marks are staged without owner permission (owner decision); see `assets/marks/RIGHTS-LEDGER.md`. NetSuite is a 48 px favicon only.
