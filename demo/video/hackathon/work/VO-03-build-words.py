#!/usr/bin/env python3
"""VO-03: reconcile the script words (docs/video/hackathon-video-script.md VO lines, 439 words) with the
per-segment ASR (work/VO-03-asr-segments.json) and write assets/transcripts/hackathon.json
(one word per entry: id, text, start, end + evidence fields) and work/VO-03-words-report.txt.

Rules (owner, VO-01/VO-03): never force the clean transcript onto different audio. Every script word is kept
as the caption text; wherever the ASR heard something else the entry carries `asr` (what was heard) and
`flag`, and the report lists it for the human listening check. Times: ASR where a word aligned, else an even
spread over the gap by character count; every word is then clamped into the energy segment (VO-03-segments)
of its position so no word sits in silence."""
import json, re, difflib, sys

ENT = json.load(open("work/VO-03-script-entries.json"))
ASR = json.load(open("work/VO-03-asr-segments.json"))
SEG = json.load(open("work/VO-03-segments.json"))["segments"]

# ---------- script words
sw = []
for e in ENT:
    vo = e["vo"].strip("“”").strip()
    if not vo or vo == "—":
        continue
    for tok in vo.split():
        sw.append({"text": tok, "entry": e["id"]})
for i, w in enumerate(sw):
    w["i"] = i
print("script words", len(sw))

def norm(t):
    t = t.lower().replace("’", "'")
    return re.sub(r"[^a-z0-9']", "", t)

NAMEMAP = {"oren": "oryn", "orin": "oryn", "arden": "ardent", "partridge": "partners", "alina": "elena"}
NUM = {"1": ["one"], "2": ["two"], "3": ["three"], "7": ["seven"], "11": ["eleven"], "9.90": ["nine", "dollars", "and", "ninety", "cents"],
       "11.6": ["eleven", "point", "six"], "2%": ["two", "percent"], "$9.90": ["nine", "dollars", "and", "ninety", "cents"]}

def expand(text):
    raw = text.strip().lower().rstrip(".,;:?!")
    if raw in NUM:
        return NUM[raw]
    n = norm(text)
    return [NAMEMAP.get(n, n)]

# ---------- ASR words per segment (start inside the energy run, 150 ms early allowed)
aw = []
for s in ASR:
    for x in s["words"]:
        # token times are contiguous (a word's end is the next word's start), so test the START inside the run
        if s["start"] - 0.15 <= x["start"] < s["end"]:
            parts = expand(x["text"])
            tot = sum(len(p) for p in parts)
            t = x["start"]
            for p in parts:
                d = (x["end"] - x["start"]) * len(p) / tot
                aw.append({"n": p, "raw": x["text"], "start": t, "end": t + d, "seg": s["start"], "kind": s["kind"]})
                t += d

# ---------- global alignment
a = [norm(w["text"]) for w in sw]
b = [w["n"] for w in aw]
sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
ops = sm.get_opcodes()
res = [None] * len(sw)  # (start, end, asr_text, flag)
prev_end = 0.0
def span_times(i1, i2, j1, j2):
    """script words i1..i2 vs ASR words j1..j2: spread by chars over the ASR span (replace) or the neighbours' gap."""
    return None

for tag, i1, i2, j1, j2 in ops:
    if tag == "equal":
        for k in range(i2 - i1):
            x = aw[j1 + k]
            res[i1 + k] = {"start": x["start"], "end": x["end"], "asr": x["raw"], "flag": None, "seg": x["seg"]}
    elif tag == "replace":
        s0, e0 = aw[j1]["start"], aw[j2 - 1]["end"]
        heard = " ".join(x["raw"] for x in aw[j1:j2])
        L = [len(norm(sw[i]["text"])) or 1 for i in range(i1, i2)]
        tot = sum(L)
        t = s0
        for k, i in enumerate(range(i1, i2)):
            d = (e0 - s0) * L[k] / tot
            res[i] = {"start": t, "end": t + d, "asr": heard, "flag": "replace", "seg": aw[j1]["seg"]}
            t += d
    elif tag == "delete":
        for i in range(i1, i2):
            res[i] = {"start": None, "end": None, "asr": None, "flag": "unheard", "seg": None}
    # insert: ASR-only words are dropped (reported)
rep = []
for tag, i1, i2, j1, j2 in ops:
    if tag != "equal":
        rep.append((tag, " ".join(w["text"] for w in sw[i1:i2]), " ".join(x["raw"] for x in aw[j1:j2]),
                    aw[j1]["start"] if j1 < len(aw) else None, sw[i1]["entry"] if i1 < len(sw) else None))
open("work/VO-03-words-report.txt", "w").write("\n".join(f"{t:8s} script=[{s}] asr=[{h}] @{(f'{ts:.2f}' if ts is not None else '-')} {en}" for t, s, h, ts, en in rep) + "\n")
print(len(rep), "non-equal ops (work/VO-03-words-report.txt)")
json.dump({"sw": sw, "res": res, "aw": aw}, open("work/VO-03-words-stage1.json", "w"), indent=1)


# =====================================================================================================
# Stage 2: segment ownership, timing, clamping, write assets/transcripts/hackathon.json
# =====================================================================================================
SEGS = [{"start": s["start"], "end": s["end"], "kind": s["kind"]} for s in ASR]
SEGS.sort(key=lambda s: s["start"])
def seg_of(start):
    return next(s for s in SEGS if abs(s["start"] - start) < 1e-6)

# Manual ownership fixes, each verified against the energy runs (work/VO-03-notes): the per-segment ASR stamps a
# word that is really the next run's first word inside the previous run, or drops it. (entry, text) -> segment start.
OWN = {
    ("H-025", "People"): 49.07, ("H-026", "are"): 49.7,
    ("H-053", "and"): 77.56, ("H-053", "outcome."): 77.56,
    ("H-093", "a"): 121.79,
    ("H-098", "Daniel"): 127.82,
    ("H-119", "agent,"): 148.72,
    ("H-149", "GitHub."): 175.36,
}
for w, r in zip(sw, res):
    key = (w["entry"], w["text"])
    if key in OWN:
        r["seg"] = OWN[key]
        r["start"] = r["end"] = None  # re-timed by spread below
        r["flag"] = r["flag"] or "retimed"
# a 'unheard' word without an owner takes the previous word's segment
for i, r in enumerate(res):
    if r["seg"] is None:
        r["seg"] = res[i - 1]["seg"]

# group by segment, in script order
order = []
for i, r in enumerate(res):
    if not order or order[-1][0] != r["seg"]:
        order.append([r["seg"], []])
    order[-1][1].append(i)
# segments must appear once and ascending
seen = [o[0] for o in order]
assert seen == sorted(seen) and len(set(seen)) == len(seen), seen

MINW = 0.06
final = [None] * len(sw)
for segstart, idx in order:
    sg = seg_of(segstart)
    lo, hi = sg["start"], sg["end"]
    # anchors: aligned words keep their ASR start; others are spread
    starts = [None] * len(idx)
    for k, i in enumerate(idx):
        r = res[i]
        if r["start"] is not None:
            starts[k] = min(max(r["start"], lo), hi - MINW)
    # monotone
    last = lo
    for k in range(len(idx)):
        if starts[k] is not None:
            starts[k] = max(starts[k], last)
            last = starts[k]
    # first word of an energy run starts with the run
    starts[0] = lo
    # spread unknown starts between known neighbours by character count
    k = 0
    while k < len(idx):
        if starts[k] is None:
            j = k
            while j < len(idx) and starts[j] is None:
                j += 1
            a0 = starts[k - 1] if k > 0 else lo
            # char-weighted position: previous word occupies up to its own share
            run = list(range(k - 1 if k > 0 else k, j))
            b0 = starts[j] if j < len(idx) else hi
            chars = [len(norm(sw[idx[x]]["text"])) or 1 for x in run]
            tot = sum(chars)
            t = a0
            for n_, x in enumerate(run):
                if x != k - 1:
                    starts[x] = t
                t += (b0 - a0) * chars[n_] / tot
            k = j
        else:
            k += 1
    # a segment whose last word was not heard, or that is mostly unheard, is spread over the whole energy run by
    # character weight: the ASR stamps the heard words late and contiguously there
    n = len(idx)
    unheard = [res[i]["start"] is None for i in idx]
    if unheard[-1] or sum(unheard) * 2 >= n:
        wts = [(len(norm(sw[i]["text"])) or 1) + 3 for i in idx]
        t = lo
        for k in range(n):
            starts[k] = t
            t += (hi - lo) * wts[k] / sum(wts)
    # strictly increasing with a floor of MINW per word, inside the run
    for k in range(1, n):
        starts[k] = max(starts[k], starts[k - 1] + MINW)
    for k in range(n - 1, -1, -1):
        starts[k] = min(starts[k], hi - MINW * (n - k))
    for k, i in enumerate(idx):
        st = starts[k]
        en = starts[k + 1] if k + 1 < len(idx) else hi
        final[i] = {"start": st, "end": max(en, st + MINW), "seg": segstart}

out = []
src_of = lambda t: "take" if (t < 9.93 or 170.0 <= t < 175.3) else "vo"
for i, w in enumerate(sw):
    f, r = final[i], res[i]
    e = {"id": f"w{i}", "text": w["text"], "start": round(f["start"], 3), "end": round(f["end"], 3), "entry": w["entry"],
         "src": src_of(f["start"]), "seg": f["seg"]}
    if r["asr"] and (r["flag"] == "replace" or norm(r["asr"]) != norm(w["text"])):
        e["asr"] = r["asr"]
    if r["flag"]:
        e["flag"] = r["flag"]
    out.append(e)
json.dump(out, open("assets/transcripts/hackathon.json", "w"), indent=1, ensure_ascii=False)
print("wrote assets/transcripts/hackathon.json", len(out), "words")
