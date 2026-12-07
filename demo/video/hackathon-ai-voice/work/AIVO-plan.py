#!/usr/bin/env python3
"""AI-voice variant: per-sentence anchors from the owner's recording vs the Kokoro sentence clips.
Run from the project dir: python3 work/AIVO-plan.py  -> work/AIVO-plan.json"""
import json, subprocess

S = json.load(open("work/AIVO-sentences.json"))
W = [w for w in json.load(open("assets/transcripts/hackathon.json")) if w["src"] != "take"]
P = json.load(open("../audio/hackathon-vo-pieces.json"))
ent = {x["n"]: x["entry"] for x in P}


def dur(p):
    return float(subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]))


for s in S:
    e0, e1 = ent[s["pieces"][0]], ent[s["pieces"][-1]]
    ws = [w for w in W if e0 <= w["entry"] <= e1]
    s["a"], s["b"] = ws[0]["start"], ws[-1]["end"]
for i, s in enumerate(S):
    s["next"] = S[i + 1]["a"] if i + 1 < len(S) else 182.0
    s["ai"] = dur(f"assets/voice-ai/{s['id']}.wav")
    room = s["next"] - s["a"] - 0.12
    s["ratio"] = s["ai"] / room
    print(s["id"], f"anchor {s['a']:.2f} orig {s['b']-s['a']:.2f} ai {s['ai']:.2f} room {room:.2f} ratio {s['ratio']:.2f}")
json.dump(S, open("work/AIVO-plan.json", "w"), indent=1)
