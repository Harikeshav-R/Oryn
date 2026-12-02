# QA-04 notes (2026-12-02, hackathon only; launch not touched)

No change to index.html, compositions/, assets/ or any level. Delivery not re-rendered or edited. Nothing submitted to the portal. The owner uploaded; the agent never signed in.

## Destination and rule
- YouTube, **Unlisted**. Official Rules §5 (both PDFs) require "a 3-minute max video" on the project page, in English. They name no platform, visibility, size or caption rule. Unlisted opens without login, which judges need. Portal field type (link or file) not read: the platform needs a login.
- Rules conflict: the PDF linked from the event page body says contest ends and entries are due **Dec 2, 5:00 PM ET** (§§4-5); the footer/platform PDF says Dec 10. Dec 2 treated as binding.
- **Length risk:** delivery is 182.000 s (3:02) against "3-minute max". Last 2 s are the silent held end card. Not edited (owner approved the file). Owner decides before SUB-03.

## Upload
- URL: https://www.youtube.com/watch?v=OgdZj3pdXt4 (video ID `OgdZj3pdXt4`), page title and description as in `QA-04-upload-sheet.md`.
- Delivery SHA-256 `d0a47182f7c542f0ffecf5b8cf93ad0baee212bee8a447bdb4295f381e59d1b0`, 75,944,534 bytes (`QA-04-delivery.sha256`).
- Thumbnail `../renders/hackathon-thumbnail.png`: 1280x720 PNG, 45,829 bytes, scaled from the 181.9 s frame with ffmpeg, no text. Reason: settled, no caption bar, cursor or private material; wordmark, URL and challenge name legible. Rejected 130.5 s (caption bar), 110.5 s (dense, cursor), 60 s (mid-animation). The page showed it as the poster before play (`yt-load-poster.png`).

## Logged-out check (throwaway managed Chromium, no sign-in, 2026-12-02 16:29 EST, YouTube page showed "Sign in" and "Unlisted")
| Point | Result |
|---|---|
| Load | Page loads, no login wall, "0:00 / 3:02", "Unlisted", 0 comments, no error element |
| 0:00 | First frame is the presenter, no caption (`yt-0000-first-frame.png`) |
| 0:10 | Caption "I built Oryn", spinner on bone ground (`yt-0010.png`) |
| 1:30 | Zoom scene, caption "Oryn proposes a commitment;" (`yt-0130.png`) |
| 3:00 | End card: wordmark, `https://github.com/Harikeshav-R/Oryn`, challenge line (`yt-0300.png`) |
- Playback: player played from 0, `currentTime` advanced at each point (+1.5 s per 1.5 s), reached 182.04 s and ended. Duration 3:02. `video.muted` false, volume 1. Decoded size 1920x1080. Quality menu: 1080p HD, 720p ... 144p, Auto; Auto = "1080p HD" (`yt-quality-menu.png`).
- Page text: no copyright, claim, restriction, processing or age notice. Only the title, description, thumbnail, channel "Harikeshav R" (17 subscribers) and YouTube's own sidebar.
- Claim/processing: none seen logged out. The Studio "Checks" panel is owner-only: not seen.

## Private-content check
Public page shows no project folder, source clips, local paths or extra personal data beyond the film's accepted items (REVIEW.md section 4, QA-01-deviations D8) and the owner's own channel name.

## Not verified
- **Audio not heard.** Only confirmed: track present, not muted, time advancing.
- Seeks to 0:10, 1:30 and 3:00 used the player's `currentTime` (paused, then screenshot); the first play ran from 0 normally. Playback was not continuous 0-182 s.
- Owner's confirmation of final sharing settings, and the owner-side Studio confirmation text: pending. If settings change, repeat the logged-out check once.
- Portal video field type and the Dec 2 vs Dec 10 deadline: not confirmed by the portal.

## Owner decisions (2026-12-02, final; do not re-ask)
- Sharing settings are final (Unlisted). No repeat of the logged-out check is needed.
- Delivery stays 3:02; owner accepts the 2 s over "3-minute max".
- The portal needs a link (not a file upload): use the watch URL above.
