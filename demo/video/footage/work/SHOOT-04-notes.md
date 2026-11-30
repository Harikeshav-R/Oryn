# SHOOT-04 notes (2026-11-30): hackathon hook and close ingest

Owner shot two clips and trimmed them to the speech in Final Cut Pro; the exports are `Intro.mov` (hook) and `Outro.mov` (close). The launch hook and close are not shot yet.

## Originals and manifest
Source folder: `/Users/hari/Movies/oryn-shoot-2026-11-30:/` (the colon is part of the folder name). Copies in `demo/video/footage/originals/` (git-ignored), byte-identical (sha256 verified against the source). A second copy on another disk is still the owner's to make.

| Name | Source | sha256 | Size | Duration | Video | Audio |
|---|---|---|---|---|---|---|
| hk-hook.mov | Intro.mov | 44b4c8306fab5f0183a78e9525df4add500916767f2911c81ed6dcc1dcdb91c1 | 547 MB | 10.000 s | ProRes 422 Standard, 3840x2160, 30/1, yuv422p10le, bt709 SDR | PCM 24-bit 48 kHz stereo |
| hk-close.mov | Outro.mov | 5e57873edfe2b1aa04b618083efa558d304e3f479c41669e4b65a83552721641 | 286 MB | 5.167 s (155 frames) | same | same |

SDR confirmed (bt709 primaries/transfer/matrix): HDR Video was off. No rotation metadata. A timecode data stream is present and ignored by the proxy map.

## Proxies (ROADMAP SHOOT-04 recipe, unchanged)
| File | Result |
|---|---|
| demo/video/footage/hk-hook.mov | h264 High, 3840x2160, 30/1, yuv420p, bt709, 300 frames, 10.000 s, aac 48 kHz stereo, 32 MB |
| demo/video/footage/hk-close.mov | h264 High, 1920x1080, 30/1, yuv420p, bt709, 155 frames, 5.167 s, aac 48 kHz stereo, 4.3 MB |

Keyframes every 30 frames at most (scenecut keyframes add a few more).

## Speech timing (measured on the original audio)
- Hook: noise floor about -62 dBFS, speech from 0.50 s to the end of the file (10.0 s); pauses at 2.4–2.8 s, 4.5–4.6 s, 5.96–6.35 s. Last frame shows the mouth closed, so the final word is complete. Phrase windows heard: 0.50–2.42 "What if your workflows could learn," | 2.81–4.51 "prove their work," | 4.63–5.96 "and recover when reality changes?" | 6.16–10.0 "I'm Harikeshav Rameshkumar, from The Ohio State University." The script's phrase marks (4 s, 6 s) are met within about 0.6 s. The film's 10.0 s hard cut falls on the last word, so keep the full file length and do not trim the start: first word lands at 0.5 s. Time on-screen words to the actual speech, not to the script marks; cut wide to tight at the 4.5 s pause.
- Close: speech from 0.35 s to 4.70 s (4.35 s), then a clean silent tail to 5.17 s. It fits the 5.0 s window (02:50–02:55) with 0.3 s to spare.
- Levels: hook integrated -18.4 LUFS, peak -0.4 dBFS; close -17.7 LUFS, peak -1.2 dBFS; 0 clipped samples in either. Hot but not clipped; normalise in AUD-03.

## Transcript against the exact script lines (medium.en)
- Hook: every word present in order: "What if your workflows could learn, prove their work, and recover when reality changes? I'm Hari Keshav Ramesh Kumar from The Ohio State University." Only the name was split by the recognizer. 22 script words all present.
- Close: "I'm building Oren so operational knowledge can improve without surrendering human control." All 12 words present; "Oryn" heard as "Oren".
- Whisper word timestamps were evenly spaced and are not reliable; use a proper alignment at VO-03.

## Framing and picture
- Plain whiteboard wall, no private content; AirPods visible in both ears; ceiling-light reflections on the whiteboard; outlet at lower right. Shirt is a dark jacket on a mid-grey wall.
- Presenter is centred (face about x510–750 of 1280, eyes about y255), not centre-right. A 1.5x crop of the 4K take that places the face at about x865 is sharp (checked at 4.5 s, full 1080p). Do the hook at 1.5x with the crop window at 4K x=160, y=412, 2560x1440 (authored x≈53, y≈137, 853x480), and tighter crops up to 2.0x. Window right edge x≈893 excludes the outlet; the marker and eraser at lower-left fall under the lower-third.
- Legibility: upper-left quarter luminance is about 64 percent (mean 10-bit luma 660/1023), over the 45 percent target, and the whiteboard carries light streaks exactly in the type zone. Fallback 3 applies: use the restrained dark translucent backing behind the white type (HK-01), or darken the left side with media-treatment. No reshoot needed for this.

## Bob recording (SHOOT-03)
`bob-review.mov` exists (1784x1114, 30 fps, 16.6 s), real Bob Shell review of PR 2. See `bob-review-notes.md` for slots, redactions and caveats. Re-sampled nine frames this session; no account email or ssh host seen; the short user name `hari` and path `/Users/hari/Developer/Oryn-demo` remain visible (accepted earlier). Important, unchanged: the build clip shows verification, not Bob building; Bob's review text has a wrong figure (28 vs 34) and invented line numbers; narration over H-048–H-050 must not claim Bob built the prototype.

## Verdict
SHOOT-01, 02, 03, 04 done for the hackathon. No retake required. Optional improvement if time allows: none blocking.
