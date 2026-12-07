# Oryn Film 2 — YouTube upload sheet

**Status: prepared locally; not uploaded.** The owner reviews and confirms this exact run, signs in, uploads, and handles publication and submission. Do not share credentials.

## Upload settings

- Destination: YouTube. Visibility: **Unlisted**.
- Audience: **No, it's not made for kids**. Category: **Science & Technology** (recommended).
- Title, **88 characters** of 100 allowed:

```text
Oryn: watch, learn, run, check, guide and fix (IBM AI Builders Challenge, North America)
```

- Description, **438 characters** including two newline characters, of 5,000 allowed:

```text
Oryn watches permitted work, turns it into AI agents, checks their work, and helps keep them working. In the fictional Calder & Vance Supply Co. story, people approve before anything runs and results are checked against the system of record. Capture, exclusions and masking stay on the employee’s device; cloud AI is used through Oryn’s managed gateway. IBM Bob helped build this product.

Repository: https://github.com/Harikeshav-R/Oryn
```

The description follows claims C-17, C-19, C-20, C-21 and C-25. The IBM Bob statement is the owner's account; Film 2 additions are not attributed to Bob.

## Files and local dry run

Paths are relative to the repository root. These are the **only** files to upload to YouTube; do not upload sources, editable projects or the slide PDF there.

| Upload | Path | Local result | SHA-256 |
|---|---|---|---|
| Required video | `demo/video/renders/film2-ai-voice.mp4` | Exists; 21,989,841 bytes; 1920 × 1080, H.264, 30 fps, 6,960 frames, 232.000 s (3:52); one AAC stereo 48 kHz stream. | `0e134cc890bc51311fc582e9bb9e83169c100b1d73ea32ef43fb8c4f4619b213` |
| Thumbnail | `demo/video/film2/submission/thumbnail.png` | Exists; 532,677 bytes; PNG, 1920 × 1080; below 2 MB. Owner approved. | `b3b425d96d5af6340b601620fd52e18e3d843ed63b5c2e300d390b4873ec0989` |
| Optional English caption track | `demo/video/film2/audio/captions-ai.srt` | Exists; 6,271 bytes; 99 parsed, sequential cues; positive durations, monotonic and non-overlapping; last cue ends at 3:48.800. | `8764404692025010e3fff45e3f492358f20d7216e4850147e7bd50106c7be677` |

`shasum -a 256`, file sizes, `ffprobe -count_frames`, PNG dimensions and a local SRT parser supplied these measurements. The video hash matches the locked delivery contract. The initial contract listed the SRT as 6,285 bytes; the owner coordinator confirmed that was a typo, and 6,271 is the observed size.

Captions are already burned into the picture. Recommend uploading the SRT separately as an English track for accessibility; leave CC off by default where the platform permits. Viewer preferences and player behavior may differ; verify the actual player rather than assuming a setting exists.

A case-insensitive script checked the proposed title and description against all six restricted terms: **zero matches**. It also found no angle brackets in the description. Character counts above include spaces and punctuation.

## Rights and restrictions

- The music bed is the owner's own guitar performance, according to the owner; the Film 2 ledger records owner approval and no known third-party samples. Content ID and distributor registration have not been checked, so a claim remains possible.
- Effects are listed as Pixabay Content License assets in `demo/video/audio/sfx/CREDITS.md` and `demo/video/audio/hackathon-sources.json`. The ledger does not record individual source-page URLs or authors; retain that provenance gap as a rights risk. Film 2's used effects are listed in `demo/video/film2/audio/sources.json`.
- Font provenance in `demo/video/film2/assets/kit/fonts/PROVENANCE.md` identifies IBM Plex Mono, Space Grotesk and Crimson Text under SIL Open Font License 1.1; license texts are alongside the fonts.
- Owner: review and resolve any YouTube copyright claim or restriction notice; report its exact wording and sharing impact. A local provenance review cannot predict platform checks.

## Owner actions and gates

1. Review this sheet, the exact video, metadata, destination and visibility. Confirm this specific upload run, then sign in to YouTube yourself; never disclose credentials.
2. Upload the MP4 and thumbnail, and optionally the English SRT as a separate track. Set the title, description, audience, category and Unlisted visibility above.
3. Wait for processing, including **HD readiness**, before playback and access checks. Report any copyright, restriction or sharing notices and the confirmed share URL. The expected form is `https://www.youtube.com/watch?v=` followed by an 11-character video ID, or a `https://youtu.be/` share URL. No Film 2 URL exists in this sheet yet.
4. Check the exact URL in a separate logged-out session, including beginning, middle and end, resolution, visibility and captions. Owner must listen to the exact URL and confirm audible, correct audio. Do not infer judge access from a failed logged-out check.
5. In the existing challenge entry, replace the video link only with the confirmed Film 2 URL. Review the portal fields and attachments separately. The owner alone signs in and presses Publish/Submit; upload consent is not final submission approval. Record the actual confirmation and any ID and time.

A changed file, destination, visibility or metadata needs fresh owner confirmation before upload. If the delivered file or settings change, repeat the exact-URL playback and access checks.

## Known conflicts

- The film is **3:52**, while the Official Rules specify a **3-minute** video. The owner accepted the overlength risk under amendment A8. No compliance or eligibility claim is made.
- Complete upload and portal link replacement by **12:00 ET Thursday, December 10**. The portal banner says “Deadline: 10th December, 05:00 PM”; the older Official Rules say December 2 at 5:00 PM ET. These conflict; do not assume which governs. The owner accepted the deadline risk.
- YouTube upload, processing, actual notices, logged-out playback, audio listening and portal submission are not yet verified.
