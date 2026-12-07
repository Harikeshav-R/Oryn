#!/usr/bin/env python3
"""Reconcile per-clip Whisper output and generate film-clock captions."""
import difflib
import html
import json
import math
from pathlib import Path
import re
import subprocess
import sys

import numpy as np

root = Path(sys.argv[1]).resolve()
scratch = Path('/tmp/f2vo03-AICaptions')
ledger = json.loads((root / 'audio/ai/vo-ai-ledger.json').read_text())['clips']
story = (root / '../../../docs/video/film2/script/storyboard.md').resolve().read_text()
entries = {}
for match in re.finditer(r'^### (S-\d+)\n(.*?)(?=^### |^## |\Z)', story, re.M | re.S):
    fields = dict(re.findall(r'^- (start|end|vo): (.*)$', match.group(2), re.M))
    if len(fields) == 3:
        entries[match.group(1)] = {'start': float(fields['start']), 'end': float(fields['end']), 'vo': fields['vo']}

aliases = {'420': 'four hundred twenty', '214': 'two hundred fourteen', '196': 'one hundred ninety six', '63': 'sixty three', 'sixtythree': 'sixty three', '28': 'twenty eight', 'twentyeight': 'twenty eight', '38': 'thirty eight', 'thirtyeight': 'thirty eight', '32': 'thirty two', 'thirtytwo': 'thirty two', '34': 'thirty four', 'thirtyfour': 'thirty four', '15': 'fifteen', 'ninetysix': 'ninety six', 'oryn': 'orin', 'oren': 'orin', 'oryns': 'orins', 'orens': 'orins', 'netsuite': 'net suite', 'brightwater': 'bright water', 'sophia': 'sofia'}
def normalize(word: str) -> str:
    return re.sub(r'[^a-z0-9]', '', word.lower().replace('’', "'"))
def expand(word: str) -> list[str]:
    s = normalize(word)
    return aliases.get(s, s).split()
def energy_runs(wav: Path) -> list[tuple[float, float]]:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(wav), '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], check=True, capture_output=True).stdout
    a = np.frombuffer(raw, dtype='<f4'); n = len(a) // 160
    db = 20 * np.log10(np.sqrt((a[:n * 160].reshape(n, 160) ** 2).mean(axis=1) + 1e-20))
    active = db > -42; runs = []; i = 0
    while i < n:
        if not active[i]: i += 1; continue
        j = i + 1
        while j < n and active[j]: j += 1
        if runs and i / 100 - runs[-1][1] < .15: runs[-1] = (runs[-1][0], j / 100)
        else: runs.append((i / 100, j / 100))
        i = j
    return runs

words = []
for clip in ledger:
    entry = clip['entry']; source = entries[entry]; offset = clip['start']
    tokens = source['vo'].split()
    raw = json.loads((scratch / (entry + '.json')).read_text())['transcription']
    heard = [{'text': x['text'].strip(), 'start': x['offsets']['from'] / 1000, 'end': x['offsets']['to'] / 1000} for x in raw if normalize(x['text']) and not x['text'].strip().startswith('[')]
    sruns = energy_runs(root / clip['file'])
    if not sruns: raise ValueError(f'No energy: {entry}')
    sflat = [(part, i) for i, token in enumerate(tokens) for part in expand(token)]
    aflat = [(part, i) for i, token in enumerate(heard) for part in expand(token['text'])]
    ops = difflib.SequenceMatcher(None, [x[0] for x in sflat], [x[0] for x in aflat], autojunk=False).get_opcodes()
    links = [set() for _ in tokens]; matches = [0] * len(tokens)
    for tag, i, j, a, b in ops:
        if tag == 'equal':
            for x, y in zip(sflat[i:j], aflat[a:b]): links[x[1]].add(y[1]); matches[x[1]] += 1
        elif tag == 'replace':
            si = list(dict.fromkeys(x[1] for x in sflat[i:j])); ai = list(dict.fromkeys(x[1] for x in aflat[a:b]))
            if len(si) == len(ai):
                for x, y in zip(si, ai): links[x].add(y)
    local = []
    for i, token in enumerate(tokens):
        indexes = sorted(links[i]); full = matches[i] == len(expand(token)) and bool(indexes)
        selected = [heard[j] for j in indexes]
        local.append({'text': token, 'entry': entry, 'piece': entry, 'start': min((x['start'] for x in selected), default=None), 'end': max((x['end'] for x in selected), default=None), 'asr': ' '.join(x['text'] for x in selected) if selected else None, 'flag': 'match' if full else ('heard-different' if selected else 'unheard'), 'verified': full, 'src': 'ai'})
    # Fill missing words from neighbouring timestamps, weighted within available speech.
    i = 0
    while i < len(local):
        if local[i]['start'] is not None: i += 1; continue
        j = i + 1
        while j < len(local) and local[j]['start'] is None: j += 1
        a = local[i-1]['end'] if i else sruns[0][0]
        b = local[j]['start'] if j < len(local) else sruns[-1][1]
        if b <= a: a, b = max(sruns[0][0], a - .05 * (j-i)), min(sruns[-1][1], a + .05 * (j-i))
        weight = sum(len(normalize(w['text'])) or 1 for w in local[i:j]); cursor = a
        for w in local[i:j]:
            end = cursor + (b-a) * (len(normalize(w['text'])) or 1) / weight
            w['start'], w['end'] = cursor, end; cursor = end
        i = j
    for w in local:
        middle = (w['start'] + w['end']) / 2
        overlaps = [r for r in sruns if w['start'] < r[1] and w['end'] > r[0]]
        run = max(overlaps, key=lambda r: min(w['end'], r[1]) - max(w['start'], r[0])) if overlaps else min(sruns, key=lambda r: max(r[0] - middle, 0, middle - r[1]))
        if not overlaps:
            before = [r for r in sruns if r[1] <= w['start']]
            after = [r for r in sruns if r[0] >= w['end']]
            if before and after:
                run = before[-1] if w['end'] < after[0][0] - .001 else after[0]
        if w['start'] < run[0] - .03 and w['end'] <= run[0] + .03:
            preceding = [r for r in sruns if r[1] <= w['start']]
            if preceding: run = preceding[-1]
        start = max(run[0], min(w['start'], run[1] - .01))
        end = max(start + .01, min(w['end'], run[1]))
        w['start'], w['end'] = round(offset + start, 3), round(offset + end, 3)
        w['id'] = f'w-ai-{len(words)+1:04d}'; words.append(w)

spans = []; current = []
for w in words:
    if current and (w['entry'] != current[-1]['entry'] or w['start'] - current[-1]['end'] >= .30 or re.search(r'[.!?][”\"\']?$', current[-1]['text'])):
        spans.append(current); current = []
    current.append(w)
if current: spans.append(current)
weak = set('a an the of to and or for with in on that can be its their by is are as at from into than not'.split())
parts = []
for span in spans:
    cost = [float('inf')] * (len(span)+1); previous = [-1] * (len(span)+1); cost[0] = 0
    for end in range(1, len(span)+1):
        for start in range(max(0, end-8), end):
            group = span[start:end]; text = ' '.join(w['text'] for w in group)
            if len(text) > 60: continue
            n = len(group); duration = group[-1]['end'] - group[0]['start']
            c = cost[start] + .25 * abs(n-5) + (3 if n == 2 else 6 if n == 1 else 0) + 2 * max(0, .3*n-duration)
            if end < len(span):
                c += 1
                if re.search(r'[,;:]$', group[-1]['text']): c -= 1
                if span[end]['start'] - group[-1]['end'] >= .15: c -= .8
                if normalize(group[-1]['text']) in weak: c += 3
            if c < cost[end]: cost[end] = c; previous[end] = start
    if previous[-1] < 0: raise ValueError('Uncaptionable span')
    out = []; end = len(span)
    while end:
        start = previous[end]; out.append(span[start:end]); end = start
    parts.extend(reversed(out))

# Each timestamp is represented by integer frames; decimal seconds are floored to microseconds.
groups = []
for i, part in enumerate(parts):
    start = math.floor(part[0]['start'] * 30 + 1e-8)
    end = math.ceil(part[-1]['end'] * 30 - 1e-8)
    groups.append({'id': f'cap-ai-{i+1:03d}', 'start_frame': start, 'end_frame': max(end, start+1), 'text': ' '.join(w['text'] for w in part), 'entry': part[0]['entry'], 'from': part[0]['id'], 'to': part[-1]['id'], 'word_count': len(part)})
for i in range(len(groups)-1):
    if groups[i]['end_frame'] > groups[i+1]['start_frame']:
        groups[i]['end_frame'] = groups[i+1]['start_frame']
        boundary = math.floor(groups[i]['end_frame'] * 1000 / 30) / 1000
        if parts[i][-1]['start'] >= boundary:
            raise ValueError(f"Cannot resolve word boundary for {groups[i]['id']}")
        parts[i][-1]['end'] = min(parts[i][-1]['end'], boundary)
for i, group in enumerate(groups):
    limit = math.floor(entries[group['entry']]['end'] * 30 + 1e-8)
    if i+1 < len(groups): limit = min(limit, groups[i+1]['start_frame'])
    desired = group['start_frame'] + math.ceil(.3 * group['word_count'] * 30 - 1e-8)
    group['end_frame'] = min(limit, max(group['end_frame'], desired))
    group['fade_in'] = i == 0 or groups[i-1]['end_frame'] < group['start_frame']
for i, group in enumerate(groups):
    group['fade_out'] = i == len(groups)-1 or group['end_frame'] < groups[i+1]['start_frame']
    if group['end_frame'] <= group['start_frame']: raise ValueError(f'Zero-length cue {group}')

def micros(frame: int) -> int: return frame * 1000000 // 30
def seconds(us: int) -> str: return f'{us / 1000000:.6f}'
def stamp(frame: int) -> str:
    ms = round(frame * 1000 / 30); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02}:{m:02}:{s:02},{ms:03}'
rows = []; tweens = []; srt = []
for n, g in enumerate(groups, 1):
    start = micros(g['start_frame']); end = micros(g['end_frame']); duration = end - start
    rows.append(f'        <p class="clip kit-f2-cue" id="{g["id"]}" data-start="{seconds(start)}" data-duration="{seconds(duration)}" data-track-index="1">{html.escape(g["text"], quote=False)}</p>')
    if g['fade_in']: tweens.append(f'    tl.fromTo("#{g["id"]}", {{ opacity: 0 }}, {{ opacity: 1, duration: 0.1, immediateRender: false }}, {seconds(start)});')
    if g['fade_out']: tweens.append(f'    tl.fromTo("#{g["id"]}", {{ opacity: 1 }}, {{ opacity: 0, duration: 0.1, immediateRender: false }}, {seconds(end - 100000)});')
    srt.append(f'{n}\n{stamp(g["start_frame"])} --> {stamp(g["end_frame"])}\n{g["text"]}\n')
    g['open'] = start / 1000000; g['close'] = end / 1000000
for path, obj in [('audio/ai/words-ai.json', words), ('audio/ai/caption-groups-ai.json', groups)]:
    (root / path).write_text(json.dumps(obj, ensure_ascii=False, indent=2) + '\n')
(root / 'audio/captions-ai.srt').write_text('\n'.join(srt))
(scratch / 'cues.txt').write_text('\n'.join(rows))
(scratch / 'tweens.txt').write_text('\n'.join(tweens))
if '--install' in sys.argv:
    host = root / 'compositions/n-captions-ai.html'
    source = host.read_text()
    source, n = re.subn(r'(?<=<div id="n-captions-ai-f2-captions" class="kit-f2-sub" data-layout-allow-caption-zone>\n).*?(?=\n      </div>)', '\n'.join(rows), source, count=1, flags=re.S)
    if n != 1: raise ValueError('Caption host not found')
    source, n = re.subn(r'(?<=    var tl = gsap.timeline\(\{ paused: true \}\);\n).*?(?=    window.__timelines\["n-captions-ai"\] = tl;)', '\n'.join(tweens) + '\n', source, count=1, flags=re.S)
    if n != 1: raise ValueError('Caption timeline not found')
    host.write_text(source)
nonmatch = [w for w in words if not w['verified']]
impossible = [g for g in groups if g['end_frame'] - g['start_frame'] < 9 * g['word_count']]
(scratch / 'summary.json').write_text(json.dumps({'words': len(words), 'nonmatch': nonmatch, 'groups': len(groups), 'impossible': impossible, 'shortest': min((g['end_frame']-g['start_frame'])/30 for g in groups), 'longest': max((g['end_frame']-g['start_frame'])/30 for g in groups), 'min_per_word': min((g['end_frame']-g['start_frame'])/30/g['word_count'] for g in groups)}, indent=2, ensure_ascii=False)+'\n')
print(f'{len(words)} words, {len(nonmatch)} unmatched, {len(groups)} cues, {len(impossible)} short holds')
