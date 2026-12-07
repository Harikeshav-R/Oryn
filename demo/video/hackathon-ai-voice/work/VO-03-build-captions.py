#!/usr/bin/env python3
"""VO-03: caption groups from assets/transcripts/hackathon.json -> compositions/hk-captions.html
(+ work/VO-03-groups.json, work/VO-03-timing-report.md). Deterministic; rebuild: python3 work/VO-03-build-captions.py
(after python3 work/VO-03-build-words.py).

Rules: one line, IBM Plex Mono 600, authored 15 px x 1.5 = 22.5 px, white on #0A0A0A, strip authored
[128,630,1024,58] x 1.5 = [192,945,1536,87]. One group at a time. A group opens at or before its first word and
closes at or after its last word (frame-snapped outward); silence draws nothing; adjacent groups that touch swap
instantly, a group preceded or followed by silence fades its strip over 3 frames."""
import json, math, re
import numpy as np

FPS = 30
F = 1 / FPS
W = json.load(open("assets/transcripts/hackathon.json"))
DB = np.load("work/VO-03-energy-db.npy")  # vo-only energy, 10 ms hops (narration stem)
DBR = np.load("work/VO-03-energy-ref-db.npy")  # speech reference energy: the take windows are digital silence in the stem

def energy(t):
    return DBR if (t < 9.93 or 170.0 <= t < 175.3) else DB

MAXW, MAXC = 8, 60
HARD_PAUSE = 0.30      # a pause this long always ends a group: no caption through it
SOFT_PAUSE = 0.15
READ_S = 0.30          # seconds per word the viewer needs
LEAD = 2 * F           # open this far ahead of a first word that follows silence
TAIL_MAX = 0.50        # hold into the following silence, at most
FADE = 3 * F

END_P = re.compile(r"[.?!]$")
CL_P = re.compile(r"[,;:]$")
WEAK = {"a", "an", "the", "of", "to", "and", "or", "for", "with", "in", "on", "that", "can", "be", "its", "their", "by", "is", "are", "as", "at", "from", "into", "than", "not"}

def gap(i):
    return W[i + 1]["start"] - W[i]["end"]

# ---- 1. hard spans (sentence end, or a pause of 0.30 s+)
spans, cur = [], []
for i, w in enumerate(W):
    cur.append(i)
    last = i == len(W) - 1
    if last or END_P.search(w["text"]) or gap(i) >= HARD_PAUSE:
        spans.append(cur)
        cur = []

def chars(ix):
    return len(" ".join(W[i]["text"] for i in ix))

def split(ix):
    """Split a span to groups of <= MAXW words / MAXC chars; prefer clause punctuation / short pauses, never end on a weak word."""
    if len(ix) <= MAXW and chars(ix) <= MAXC:
        return [ix]
    n = len(ix)
    k = max(math.ceil(n / MAXW), math.ceil(chars(ix) / MAXC))
    out, start = [], 0
    for part in range(1, k):
        ideal = round(n * part / k)
        best, bscore = None, None
        for cut in range(max(start + 2, ideal - 2), min(n - 1, ideal + 2) + 1):  # group ix[start:cut]
            if cut - start > MAXW or chars(ix[start:cut]) > MAXC:
                continue
            w = W[ix[cut - 1]]
            sc = abs(cut - ideal)
            if CL_P.search(w["text"]):
                sc -= 2
            if gap(ix[cut - 1]) >= SOFT_PAUSE:
                sc -= 1.5
            if w["text"].lower().strip(".,;:?!") in WEAK:
                sc += 3
            if bscore is None or sc < bscore:
                best, bscore = cut, sc
        if best is None:
            best = min(start + MAXW, n - 1)
        out.append(ix[start:best])
        start = best
    out.append(ix[start:])
    return out

def gcost(ix):
    n = len(ix)
    dur = W[ix[-1]]["end"] - W[ix[0]]["start"]
    c = 0.25 * abs(n - 5)
    if n < 3:
        c += 3 if n == 2 else 6
    c += 2.0 * max(0.0, READ_S * n - dur)
    return c

def bcost(k):
    """cost of ending a group after word index k (k is not the last word of its span)."""
    w = W[k]
    c = 1.0
    if W[k]["entry"] != W[k + 1]["entry"]:
        c -= 0.6
    if CL_P.search(w["text"]):
        c -= 1.0
    if gap(k) >= SOFT_PAUSE:
        c -= 0.8
    if w["text"].lower().strip(".,;:?!") in WEAK:
        c += 3.0
    return c

groups = []
for sp in spans:
    n = len(sp)
    best = [0.0] + [1e9] * n
    back = [0] * (n + 1)
    for j in range(1, n + 1):
        for i in range(max(0, j - MAXW), j):
            ix = sp[i:j]
            if chars(ix) > MAXC:
                continue
            c = best[i] + gcost(ix) + (bcost(sp[j - 1]) if j < n else 0.0)
            if c < best[j]:
                best[j], back[j] = c, i
    j, out = n, []
    while j > 0:
        out.append(sp[back[j]:j])
        j = back[j]
    groups.extend(reversed(out))

assert sum(len(g) for g in groups) == len(W)
assert [i for g in groups for i in g] == list(range(len(W)))

# ---- 2. snap group boundaries between words of the same energy run to the energy valley (+-0.10 s)
def valley(t):
    a, b = int(round((t - 0.10) * 100)), int(round((t + 0.10) * 100))
    sm = np.convolve(energy(t)[max(a, 0):b + 1], np.ones(3) / 3, mode="same")
    return (max(a, 0) + int(np.argmin(sm))) / 100

# ---- 3. window per group
G = []
for g in groups:
    first, last = W[g[0]], W[g[-1]]
    G.append({"words": g, "ws": first["start"], "we": last["end"], "text": " ".join(W[i]["text"] for i in g)})
for k in range(len(G) - 1):
    a, b = G[k], G[k + 1]
    if W[a["words"][-1]]["seg"] == W[b["words"][0]]["seg"]:  # same energy run: a real boundary inside speech
        t = valley((a["we"] + b["ws"]) / 2)
        t = min(max(t, a["ws"] + 0.1), b["we"] - 0.1)
        a["we"] = b["ws"] = round(t, 3)

def fl(t):
    return math.floor(t * FPS + 1e-6) / FPS

def ce(t):
    return math.ceil(t * FPS - 1e-6) / FPS

for k, g in enumerate(G):
    prev_end = G[k - 1]["we"] if k else -1
    nxt_start = G[k + 1]["ws"] if k + 1 < len(G) else 1e9
    g["from_silence"] = g["ws"] - prev_end >= 0.05
    g["to_silence"] = nxt_start - g["we"] >= 0.05
    open_ = fl(g["ws"] - (LEAD if g["from_silence"] else 0))
    close = ce(g["we"])
    need = READ_S * len(g["words"]) - (close - open_)
    if g["to_silence"] and need > 0:
        close = ce(g["we"] + min(need, TAIL_MAX, max(nxt_start - g["we"] - 2 * F, 0)))
    g["open"], g["close"] = open_, close
# one group at a time: touching/overlapping neighbours meet on one frame between the words
for k in range(len(G) - 1):
    a, b = G[k], G[k + 1]
    if a["close"] > b["open"] - 1e-9:
        m = round(((a["we"] + b["ws"]) / 2) * FPS) / FPS
        m = min(max(m, fl(a["ws"]) + F), ce(b["we"]) - F)
        a["close"] = b["open"] = m
        a["to_silence"] = b["from_silence"] = False
for k in range(len(G) - 1):
    a, b = G[k], G[k + 1]
    # a group that ends exactly where the next begins is a swap, never a fade
    if abs(a["close"] - b["open"]) < 1e-6:
        a["to_silence"] = b["from_silence"] = False
    else:
        a["to_silence"] = b["from_silence"] = True
G[0]["from_silence"] = True
G[-1]["to_silence"] = True

# ---- 4. HTML
def fmt(t):
    return f"{t:.6f}".rstrip("0").rstrip(".")

def fmt_f(frames):
    """frames/30 s, floored to a microsecond: end (start + duration) never passes the next clip's start."""
    us = (int(frames) * 1000000) // FPS
    return f"{us // 1000000}.{us % 1000000:06d}".rstrip("0").rstrip(".")

def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

rows, tw = [], []
for k, g in enumerate(G, 1):
    gid = f"hk-cap-{k:03d}"
    g["id"] = gid
    dur = g["close"] - g["open"]
    g["dur"] = dur
    rows.append(f'    <div id="{gid}" class="clip cap-clip" data-start="{fmt_f(round(g["open"] * FPS))}" data-duration="{fmt_f(round(dur * FPS))}" data-track-index="1" '
                f'data-entry="{W[g["words"][0]]["entry"]}" data-words="{W[g["words"][0]]["id"]}-{W[g["words"][-1]]["id"]}">'
                f'<p id="{gid}-t" class="cap">{esc(g["text"])}</p></div>')
    if g["from_silence"]:
        tw.append(f'    tl.fromTo("#{gid}-t", {{ opacity: 0 }}, {{ opacity: 1, duration: {fmt(FADE)}, ease: "power2.out", immediateRender: false }}, {fmt(g["open"])});')
    if g["to_silence"]:
        tw.append(f'    tl.fromTo("#{gid}-t", {{ opacity: 1 }}, {{ opacity: 0, duration: {fmt(FADE)}, ease: "power2.in", immediateRender: false }}, {fmt(g["close"] - FADE)});')

html = f'''<template>
  <style>
    /* VO-03: IBM Plex Mono 600 from the kit's own file (assets/kit/fonts, one real file per weight, never synthesized). */
    @font-face {{ font-family: "IBM Plex Mono"; font-style: normal; font-weight: 600; font-display: swap; src: url("assets/kit/fonts/IBMPlexMono-SemiBold.woff2") format("woff2"); }}
    #root {{ position: absolute; inset: 0; pointer-events: none; }}
    /* FRT-06 subtitle strip: authored [128,630,1024,58] in 1280x720, x1.5 = [192,945,1536,87]. A cue draws the strip, silence draws nothing. */
    .cap-clip {{ position: absolute; left: 192px; top: 945px; width: 1536px; height: 87px; }}
    .cap {{
      position: absolute; left: 0; top: 0; width: 1536px; height: 87px; margin: 0; box-sizing: border-box; padding: 12px 18px;
      display: flex; align-items: center; justify-content: center;
      background: #0A0A0A; color: #FFFFFF;
      font-family: "IBM Plex Mono", monospace; font-weight: 600; font-size: 22.5px; line-height: 30px; letter-spacing: 0;
      font-synthesis-weight: none; white-space: nowrap; text-align: center; overflow: visible;
    }}
  </style>
  <div id="root" data-composition-id="hk-captions" data-width="1920" data-height="1080">
{chr(10).join(rows)}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
{chr(10).join(tw)}
    window.__timelines["hk-captions"] = tl;
  </script>
</template>
'''
open("compositions/hk-captions.html", "w", encoding="utf-8").write(html)

# ---- 5. reports
json.dump([{"id": g["id"], "open": g["open"], "close": g["close"], "text": g["text"], "entry": W[g["words"][0]]["entry"],
            "from": W[g["words"][0]]["id"], "to": W[g["words"][-1]]["id"], "fade_in": g["from_silence"], "fade_out": g["to_silence"]} for g in G],
          open("work/VO-03-groups.json", "w"), indent=1, ensure_ascii=False)

lines = ["# VO-03 caption timing report (generated)\n", "| group | open | close | dur | words | s/word | text |", "|---|---|---|---|---|---|---|"]
viol = []
sil_total = 0.0
sil_runs = []
for g in G:
    n = len(g["words"])
    spw = g["dur"] / n
    lines.append(f'| {g["id"]} | {g["open"]:.3f} | {g["close"]:.3f} | {g["dur"]:.2f} | {n} | {spw:.2f} | {g["text"]} |')
    if spw < READ_S - 1e-9:
        viol.append((g["id"], g["text"], n, g["dur"], spw))
    # silent runs (>= 0.20 s under -42 dB) inside the group's own window, from the stem (or the reference in the take windows)
    e = energy(g["open"])
    x0, x1 = int(round(g["open"] * 100)), int(round(g["close"] * 100))
    sil_ = e[x0:x1] <= -42.0
    i = 0
    while i < len(sil_):
        if sil_[i]:
            j = i
            while j < len(sil_) and sil_[j]:
                j += 1
            if j - i >= 20:
                sil_runs.append((g["id"], (x0 + i) / 100, (j - i) / 100))
                sil_total += (j - i) / 100
            i = j
        else:
            i += 1
lines.append(f"\nGroups: {len(G)}; words {len(W)}; groups under {READ_S} s/word: {len(viol)}; silent runs of 0.20 s or more inside caption windows: {len(sil_runs)} ({sil_total:.2f} s)")
lines.append("\n## Groups under 0.30 s per word\n")
for v in viol:
    lines.append(f"- {v[0]} ({v[2]} words, {v[3]:.2f} s = {v[4]:.2f} s/word): {v[1]}")
lines.append("\n## Silent runs inside a caption window (0.20 s+, under -42 dB)\n")
for r in sil_runs:
    lines.append(f"- {r[0]} at {r[1]:.2f} s for {r[2]:.2f} s")
open("work/VO-03-timing-report.md", "w").write("\n".join(lines) + "\n")
print(len(G), "groups;", len(viol), "under 0.3 s/word;", f"silence under captions {sil_total:.2f} s")
