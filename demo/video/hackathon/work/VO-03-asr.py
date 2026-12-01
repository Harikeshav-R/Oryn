#!/usr/bin/env python3
"""VO-03: per-segment whisper.cpp (medium.en, DTW token timestamps) on the film clock.
Narration segments (energy, VO-03-segments.py) run on hackathon-vo.wav; the two on-camera takes
(0-9.9 s, 170.0-175.3 s) run on hackathon-speech-reference.wav. Each run is offset-aware: whisper
reports absolute times. Output: work/VO-03-asr-segments.json (raw ASR words, no cleaning)."""
import json, os, subprocess, sys
import numpy as np

MODEL = os.path.expanduser("~/.cache/hyperframes/whisper/models/ggml-medium.en.bin")
HERE = "work/vo03"
os.makedirs(HERE, exist_ok=True)

def to16(src, dst):
    if not os.path.exists(dst):
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-ar", "16000", "-ac", "1", "-c:a", "pcm_s16le", dst], check=True)

to16("../audio/hackathon-vo.wav", f"{HERE}/vo16.wav")
to16("../audio/hackathon-speech-reference.wav", f"{HERE}/ref16.wav")

def run(wav, start, end, tag, pad=0.12):
    off = max(0, int(round((start - pad) * 1000)))
    dur = int(round((end - start + 2 * pad) * 1000))
    of = f"{HERE}/{tag}"
    subprocess.run(["whisper-cli", "-m", MODEL, "-f", wav, "-ot", str(off), "-d", str(dur), "-dtw", "medium.en",
                    "-ml", "1", "-sow", "-ojf", "-of", of, "-nth", "0.6", "-np"], check=True, capture_output=True)
    j = json.load(open(of + ".json"))
    words = []
    for t in j["transcription"]:
        txt = t["text"].strip()
        if not txt:
            continue
        words.append({"text": txt, "start": t["offsets"]["from"] / 1000, "end": t["offsets"]["to"] / 1000})
    return words

segs = json.load(open("work/VO-03-segments.json"))["segments"]
out = []
# take windows from the reference: energy runs there
ref = subprocess.run(["ffmpeg", "-v", "error", "-i", "../audio/hackathon-speech-reference.wav", "-f", "f32le", "-ac", "1", "-ar", "48000", "-"], capture_output=True, check=True).stdout
x = np.frombuffer(ref, dtype="<f4")
hop = 480
n = len(x) // hop
db = 20 * np.log10(np.sqrt((x[: n * hop].reshape(n, hop) ** 2).mean(axis=1) + 1e-20))
def runs_in(a, b, thr=-42.0):
    act = db > thr
    r = []
    i = int(a * 100)
    while i < int(b * 100):
        if act[i]:
            j = i
            while j < int(b * 100) and act[j]:
                j += 1
            r.append([i / 100, j / 100])
            i = j
        else:
            i += 1
    m = []
    for s, e in r:
        if m and s - m[-1][1] < 0.15:
            m[-1][1] = e
        else:
            m.append([s, e])
    return m

for wav, label, ranges in (("ref16.wav", "take-hook", runs_in(0.0, 9.9)), ("ref16.wav", "take-close", runs_in(170.0, 175.3))):
    for k, (s, e) in enumerate(ranges):
        w = run(f"{HERE}/{wav}", s, e, f"{label}-{k}")
        out.append({"kind": label, "src": "speech-reference", "start": s, "end": e, "words": w})
for k, s in enumerate(segs):
    w = run(f"{HERE}/vo16.wav", s["start"], s["end"], f"seg-{k:02d}")
    out.append({"kind": "narration", "src": "vo", "start": s["start"], "end": s["end"], "words": w})
out.sort(key=lambda o: o["start"])
json.dump(out, open("work/VO-03-asr-segments.json", "w"), indent=1)
for o in out:
    print(f'{o["start"]:7.2f}-{o["end"]:7.2f} {o["kind"][:4]} ', " ".join(w["text"] for w in o["words"]))
