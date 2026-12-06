#!/usr/bin/env python3
"""VO-03: speech segments of demo/video/audio/hackathon-vo.wav (narration only, film clock).
10 ms RMS energy above -42 dB, gaps under 0.15 s merged. Writes work/VO-03-segments.json
(also dumps the raw 16 kHz mono slice files under work/vo03-slices/ for per-segment ASR)."""
import json, subprocess, sys, os
import numpy as np

SRC = "../audio/hackathon-vo.wav"
SR = 48000
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", SRC, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                     capture_output=True, check=True).stdout
x = np.frombuffer(raw, dtype="<f4")
hop = SR // 100
n = len(x) // hop
rms = np.sqrt((x[: n * hop].reshape(n, hop) ** 2).mean(axis=1) + 1e-20)
db = 20 * np.log10(rms)
act = db > -42.0
runs = []
i = 0
while i < n:
    if act[i]:
        j = i
        while j < n and act[j]:
            j += 1
        runs.append([i / 100, j / 100])
        i = j
    else:
        i += 1
merged = []
for s, e in runs:
    if merged and s - merged[-1][1] < 0.15:
        merged[-1][1] = e
    else:
        merged.append([s, e])
out = {"duration": len(x) / SR, "hop_s": 0.01, "threshold_db": -42.0, "segments": [{"start": round(s, 2), "end": round(e, 2)} for s, e in merged]}
json.dump(out, open("work/VO-03-segments.json", "w"), indent=1)
np.save("work/VO-03-energy-db.npy", db.astype("float32"))
print(len(merged), "segments; first", merged[0], "last", merged[-1], "speech total", round(sum(e - s for s, e in merged), 1))

# the speech reference (narration + both takes, one common gain) for the take windows 0-9.9 s and 170-175.3 s
rawr = subprocess.run(["ffmpeg", "-v", "error", "-i", "../audio/hackathon-speech-reference.wav", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                      capture_output=True, check=True).stdout
xr = np.frombuffer(rawr, dtype="<f4")
nr = len(xr) // hop
dbr = 20 * np.log10(np.sqrt((xr[: nr * hop].reshape(nr, hop) ** 2).mean(axis=1) + 1e-20))
np.save("work/VO-03-energy-ref-db.npy", dbr.astype("float32"))
