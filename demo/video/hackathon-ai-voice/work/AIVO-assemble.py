#!/usr/bin/env python3
"""AI-voice variant: place the Kokoro sentence clips on the film clock -> assets/audio/hackathon-vo-ai.wav
(48 kHz mono 24-bit, 182 s, digital silence outside the sentences, like the owner's hackathon-vo.wav).
Anchors = first-word times of the owner's recording (assets/transcripts/hackathon.json). Run with the kokoro venv python:
  /tmp/kvenv/bin/python work/AIVO-assemble.py
Writes work/AIVO-placement.json (start/end/tempo per sentence)."""
import json, subprocess, os
import numpy as np
import soundfile as sf
SR = 48000

LEAD = 0.45     # a sentence may start this early to borrow slack
GAP = 0.06       # min gap between sentences
MAX_TEMPO = 1.25
DEAD_END = 0.06  # end this long before the next sentence's anchor
HARD_START = {"s00": 9.95, "s38": 175.36}   # presenter takes own sound 0-9.93 s and 170.3-175.0 s: narration returns where the owner's did
HARD_END = {"s37": 170.15}
TMP = "work/aivo-tmp"
os.makedirs(TMP, exist_ok=True)
S = json.load(open("work/AIVO-plan.json"))


def prep(sid, tempo):
    src = f"assets/voice-ai/{sid}.wav"
    out = f"{TMP}/{sid}.wav"
    trim = "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.03:detection=peak"
    af = f"{trim},areverse,{trim},areverse"
    if tempo > 1.001:
        af += f",atempo={tempo:.4f}"
    af += ",afade=t=in:d=0.02,areverse,afade=t=in:d=0.04,areverse"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-af", af, "-ar", str(SR), "-ac", "1", out], check=True)
    x, _ = sf.read(out, dtype="float32")
    return x


# natural (tempo 1) trimmed lengths first
nat = [len(prep(s["id"], 1.0)) / SR for s in S]
mix = np.zeros(182 * SR, dtype=np.float32)
prev_end = 0.0
report = []
for i, s in enumerate(S):
    start = max(s["a"] - LEAD, prev_end + GAP, HARD_START.get(s["id"], 0.0))
    deadline = min((S[i + 1]["a"] - DEAD_END) if i + 1 < len(S) else 181.0, HARD_END.get(s["id"], 999.0))
    room = deadline - start
    tempo = min(MAX_TEMPO, max(1.0, nat[i] / room))
    x = prep(s["id"], tempo)
    n0 = int(round(start * SR))
    mix[n0:n0 + len(x)] += x
    end = start + len(x) / SR
    prev_end = end
    report.append({"id": s["id"], "anchor": round(s["a"], 2), "start": round(start, 2), "end": round(end, 2),
                   "tempo": round(tempo, 3), "late_by": round(max(0.0, end - deadline), 2),
                   "lead": round(s["a"] - start, 2)})
sf.write("assets/audio/hackathon-vo-ai-raw.wav", mix, SR, subtype="PCM_24")
json.dump(report, open("work/AIVO-placement.json", "w"), indent=1)
for r in report:
    print(r)
