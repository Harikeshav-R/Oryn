#!/usr/bin/env python3
"""AI-voice variant: word times for the captions. Script words (owner transcript text, entries kept) are aligned to
whisper's words (transcript.json of assets/audio/hackathon-vo-ai.wav) inside each placed sentence; unmatched words are
spread by character count between matched neighbours. Presenter-take words (0-10 s, 170-175 s) keep their original times.
Writes assets/transcripts/hackathon.json (same shape the caption builder reads) + work/AIVO-energy-db.npy.
Run: /tmp/kvenv/bin/python work/AIVO-build-words.py   (from the project dir; needs work/orig-transcript.json)"""
import json, re, difflib, subprocess
import numpy as np
import soundfile as sf

O = json.load(open("work/orig-transcript.json"))
A = json.load(open("transcript.json"))
A = A["words"] if isinstance(A, dict) else A
S = json.load(open("work/AIVO-plan.json"))
PL = {p["id"]: p for p in json.load(open("work/AIVO-placement.json"))}
P = json.load(open("../audio/hackathon-vo-pieces.json"))
ent = {x["n"]: x["entry"] for x in P}


def norm(t):
    t = t.lower().replace("\u2019", "'")
    return re.sub(r"[^a-z0-9']", "", t)


NUM = {"nine": ["9", "90"], "11": ["eleven"], "2": ["two"], "three": ["3"], "one": ["1"], "seven": ["7"], "two": ["2"]}
vo = [w for w in O if w["src"] != "take"]
out = [dict(w) for w in O if w["src"] == "take"]
MINW = 0.06
for si, s in enumerate(S):
    e0, e1 = ent[s["pieces"][0]], ent[s["pieces"][-1]]
    sw = [w for w in vo if e0 <= w["entry"] <= e1]
    pl = PL[s["id"]]
    t0, t1 = pl["start"], pl["end"]
    aw = [a for a in A if a["end"] > t0 - 0.15 and a["start"] < t1 + 0.15]
    a_n = [norm(w["text"]) for w in sw]
    b_n = [norm(a["text"]) for a in aw]
    sm = difflib.SequenceMatcher(None, a_n, b_n, autojunk=False)
    st = [None] * len(sw)
    for blk in sm.get_matching_blocks():
        for k in range(blk.size):
            st[blk.a + k] = (aw[blk.b + k]["start"], aw[blk.b + k]["end"])
    # speech span of the clip itself is [t0, t1]; clamp and interpolate unmatched by characters
    t = [None] * len(sw)
    for i, x in enumerate(st):
        if x:
            t[i] = [max(t0, min(x[0], t1)), max(t0, min(x[1], t1))]
    i = 0
    while i < len(sw):
        if t[i] is None:
            j = i
            while j < len(sw) and t[j] is None:
                j += 1
            lo = t[i - 1][1] if i > 0 else t0
            hi = t[j][0] if j < len(sw) else t1
            hi = max(hi, lo + MINW * (j - i))
            ch = [max(len(norm(sw[k]["text"])), 1) for k in range(i, j)]
            tot = sum(ch)
            cur = lo
            for k, c in zip(range(i, j), ch):
                d = (hi - lo) * c / tot
                t[k] = [cur, cur + d]
                cur += d
            i = j
        else:
            i += 1
    # monotonic, no overlap, min width
    prev = t0
    for k in range(len(sw)):
        a0 = max(t[k][0], prev)
        a1 = max(t[k][1], a0 + MINW)
        t[k] = [a0, a1]
        prev = a1
    # last word never past the clip end by more than rounding: scale if it does
    if t[-1][1] > t1 + 0.05:
        f = (t1 - t0) / (t[-1][1] - t0)
        t = [[t0 + (a - t0) * f, t0 + (b - t0) * f] for a, b in t]
    for w, (a0, a1) in zip(sw, t):
        e = dict(w)
        e["start"], e["end"], e["seg"] = round(a0, 3), round(a1, 3), s["id"]
        out.append(e)
out.sort(key=lambda w: w["start"])
for i, w in enumerate(out):
    w["id"] = f"w{i}"
json.dump(out, open("assets/transcripts/hackathon.json", "w"), indent=1, ensure_ascii=False)
print("words", len(out), "vo", len([w for w in out if w["src"] != "take"]))

# energy of the AI stem, 10 ms hops (same grid as VO-03-energy-db.npy)
x, sr = sf.read("assets/audio/hackathon-vo-ai.wav", dtype="float32")
hop = sr // 100
n = len(x) // hop
rms = np.sqrt(np.mean(x[: n * hop].reshape(n, hop) ** 2, axis=1) + 1e-12)
np.save("work/AIVO-energy-db.npy", 20 * np.log10(rms + 1e-9))
