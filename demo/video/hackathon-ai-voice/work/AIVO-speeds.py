#!/usr/bin/env python3
"""Pick a Kokoro speed per sentence so the clip fits its picture window with natural prosody (not just atempo).
Needs assets/voice-ai/<id>.wav generated at BASE speed. Writes work/AIVO-speeds.json {id: speed}.
Run: /tmp/kvenv/bin/python work/AIVO-speeds.py"""
import json, subprocess
import soundfile as sf

BASE, LEAD, DEAD, MAXS = 1.15, 0.45, 0.06, 1.5
S = json.load(open("work/AIVO-plan.json"))
trim = "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.03:detection=peak"
out = {}
for i, s in enumerate(S):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"assets/voice-ai/{s['id']}.wav",
                    "-af", f"{trim},areverse,{trim},areverse", "work/aivo-tmp/_n.wav"], check=True)
    x, sr = sf.read("work/aivo-tmp/_n.wav")
    nat = len(x) / sr
    room = (S[i + 1]["a"] if i + 1 < len(S) else 181.0) - DEAD - (s["a"] - LEAD) - 0.1
    need = nat / room
    out[s["id"]] = round(min(MAXS, max(BASE, BASE * need * 1.04)), 3)
    print(s["id"], f"nat {nat:.2f} room {room:.2f} need {need:.2f} -> speed {out[s['id']]}")
json.dump(out, open("work/AIVO-speeds.json", "w"), indent=1)
