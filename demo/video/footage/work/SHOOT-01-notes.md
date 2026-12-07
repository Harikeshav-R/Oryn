# SHOOT-01 shoot plan: minimal hackathon shoot (PLAN ONLY: nothing is filmed; no take, file or setting below is claimed as captured)
Two clips only: the hackathon hook (H-001–H-005, 00:00–00:10) and the hackathon close (H-144–H-147, 02:50–02:55). The launch hook and close (L-001–L-008, L-167–L-170) are shot later in the same setup, after submission. Narration is recorded separately by the VO steps after picture lock. Simplified 2026-11-30.
## Gear and room
- iPhone 18 Pro on a tripod, one camera. Closed room, plain white wall behind, desk in front. One soft key lamp (diffused, or a ring/panel light) about 45 degrees front-left, 1–1.5 m away, nothing aimed at the wall; turn other room lights off so colour temperature does not mix. A timer (second phone or watch) and the two lines to read, just below the phone lens or beside it, out of frame.
- Subject at least 1.2 m in front of the wall. Plain solid shirt: not white (it must separate from the wall), no logo or pattern. Nothing private in frame; an optional closed laptop with no stickers is fine.
## iPhone settings
- Settings > Camera > Record Video: 4K at 30 fps; Auto FPS off; HDR Video off (SDR). Action mode, Cinematic mode and Night mode off. Do Not Disturb on.
- Rear camera, landscape 16:9, main 1x (or 2x if the phone can sit at least 1.6 m back); do not switch lenses between takes. Lens at seated eye height, about 1.6–2.2 m from you.
- Lock focus on your eyes and lock exposure and white balance: a manual video app (for example Blackmagic Camera, free) can fix 1/60 shutter, ISO and white balance; with the native Camera app tap and hold to lock AE/AF and lower exposure compensation until the wall is dark enough (see below).
## Frame
- Seated centre-right, waist-up. Eyes at about x900, y235 of the 1280x720 frame (face x700–1100), with headroom so a 1.5x same-take crop keeps the eyeline. Hands rest on the desk in the same spot.
- Keep the area under y630 free (caption strip x128–1152, y630–688); the hackathon lower-third occupies x64–570, y506–590.
- Legibility: the upper-left quarter (x0–640, y0–360) should be at or under about 45 percent luminance so white type reads. Test on a 5 s clip: `ffmpeg -i test.mov -vf "crop=iw/2:ih/2:0:0,signalstats,metadata=print:key=lavfi.signalstats.YAVG" -f null -` and keep the mean YAVG at or under about 115 (of 255). If brighter: (1) keep light off the wall and move farther from it, exposing for your face; (2) hang a mid-grey cloth on the left half of the wall; (3) otherwise the edit adds a restrained dark translucent backing behind the type (the hackathon hook already has one).
## What to record
- Hook (00:00–00:10, 22 words, about 2.2 words per second): "What if your workflows could learn, prove their work, and recover when reality changes? I'm Harikeshav Rameshkumar, from The Ohio State University." Phrase marks for rehearsal: 0–2 "What if your workflows" | 2–4 "could learn, prove their work," | 4–6 "and recover when reality changes?" | 6–8 "I'm Harikeshav Rameshkumar," | 8–10 "from The Ohio State University." Finish by about 9.8 s.
- Close (02:50–02:55, 5.0 s, 12 words, about 2.4 words per second): "I'm building Oryn so operational knowledge can improve without surrendering human control." Marks: 0–1 "I'm building Oryn" | 1–2 "so operational knowledge" | 2–3 "can improve without" | 3–5 "surrendering human control."
- For each clip: stay still and neutral about 2 s, say the line once through at a natural pace, then hold your look into the lens about 2 s. Wide framing only; the tighter hook framing is a crop of the same 4K take. Rehearse against the timer; if a natural read overruns its window, record it natural and tell me, never speed up or drop words.
- 2–3 takes of each (one is enough if it is good). No slate, clap or b-roll. Clap once on camera only if the audio is recorded on a second device. After the last take stay silent for 10 s (optional room-tone sample).
## Audio
- Best: a clip-on or close mic into the phone, or a second phone on Voice Memos clipped near your chest (then clap once on camera to sync). Otherwise the phone's own audio is acceptable. Turn off fans, air handling and notifications.
## Files and storage
- iPhone 4K30 is roughly 0.4–0.9 GB per minute; a few takes need only a few GB. Transfer the original files untouched (AirDrop with All Photos Data, or USB-C to Image Capture; not an iCloud or Messages copy, which recompresses) to a folder outside the repo, for example `~/Movies/oryn-shoot-2026-11-30/`, keep the iPhone names, make a second copy, and note which file is which take. The SHOOT-04 step copies them into `demo/video/footage/originals/` (git-ignored) and makes `hk-hook.mov` (4K proxy) and `hk-close.mov` (1080p proxy).
## Decisions
- Hackathon close is widened to 5.0 s (H-147 holds two seconds) so the natural read fits; the film is 03:02.
- Tight and closer framings are same-take crops of the 4K hook; no second camera, no separate tight takes.
- Launch clips deferred until after submission; the same setup applies.
