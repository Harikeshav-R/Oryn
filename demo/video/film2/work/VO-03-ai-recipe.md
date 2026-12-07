# Film 2 AI caption recipe

Run from `demo/video/film2`. Requires `ffmpeg`, `whisper-cli`, Python 3 with NumPy, and `~/.cache/hyperframes/whisper/models/ggml-medium.en.bin`.

```sh
python3 work/VO-03-ai-asr.py .
python3 work/VO-03-ai-captions.py . --install
```

The first command writes per-entry ASR and temporary converted audio to `/tmp/f2vo03-AICaptions`. The second regenerates the word ledger, caption groups, SRT and host cues. It retains approved storyboard wording and does not imply human listening.

Owner listening check, script → ASR (`∅` means unheard): S-301 Oryn→∅, her→or; S-502 Oryn→or, merges→emerges; S-504 Oryn→∅; S-505 Oryn→or; S-705 A→196; S-903 Oryn→∅; S-905 Oryn→or, drafts→in, a→drafter, tests→test; S-1103 Oryn→∅; S-1104 Oryn→∅.

Cues below 0.30 s/word because the next cue or entry boundary limits the hold: cap-ai-003, 009, 011, 018, 020, 021, 028, 029, 038, 055, 056, 062, 069, 071, 073, 077, 087, 089, 096.
