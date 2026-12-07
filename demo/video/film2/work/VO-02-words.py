#!/usr/bin/env python3
"""Compare numbered narration takes against approved words using local ASR."""
import argparse
import difflib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import time

ONES = dict(zip('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(), range(20)))
TENS = dict(zip('twenty thirty forty fifty sixty seventy eighty ninety'.split(), range(20, 100, 10)))
NUMBERS = ONES | TENS
ALIASES = {'orin': 'oryn', 'oren': 'oryn', 'orrin': 'oryn', 'pria': 'priya', 'preeya': 'priya', 'sophia': 'sofia', 'min': 'minutes', 'minute': 'minutes'}
FILLERS = {'uh', 'um', 'so', 'and'}


def normalize(text: str) -> list[str]:
    text = text.lower().replace('’', "'").replace('‘', "'")
    words = re.findall(r"[a-z]+(?:'[a-z]+)?|\d+", text)
    words = [ALIASES.get(w, w) for w in words]
    result: list[str] = []
    i = 0
    while i < len(words):
        word = words[i]
        if word == 'net' and i + 1 < len(words) and words[i + 1] == 'suite':
            result.append('netsuite')
            i += 2
            continue
        if word == 'or' and i + 1 < len(words) and words[i + 1] == 'in':
            result.append('oryn')
            i += 2
            continue
        if word.isdigit():
            result.append(str(int(word)))
            i += 1
            continue
        if word in NUMBERS or (word in ('a', 'one') and i + 1 < len(words) and words[i + 1] == 'hundred'):
            value = 0
            if i + 1 < len(words) and words[i + 1] == 'hundred' and (word == 'a' or word in ONES):
                value = (1 if word == 'a' else ONES[word]) * 100
                i += 2
                if i + 1 < len(words) and words[i] == 'and' and words[i + 1] in NUMBERS:
                    i += 1
            if i < len(words) and words[i] in TENS:
                value += TENS[words[i]]
                i += 1
                if i < len(words) and words[i] in ONES and ONES[words[i]] < 10:
                    value += ONES[words[i]]
                    i += 1
            elif i < len(words) and words[i] in ONES:
                value += ONES[words[i]]
                i += 1
            result.append(str(value))
            continue
        result.append(word)
        i += 1
    return result


def close_word(a: str, b: str) -> bool:
    if a.isdigit() or b.isdigit() or a in {'not', 'no', 'never'} or b in {'not', 'no', 'never'}:
        return False
    def soundex(word: str) -> str:
        codes = {c: str(i) for i, group in enumerate(('', 'bfpv', 'cgjkqsxz', 'dt', 'l', 'mn', 'r')) for c in group}
        out = word[0]
        last = codes.get(word[0], '')
        for c in word[1:]:
            code = codes.get(c, '')
            if code and code != last:
                out += code
            last = code
        return (out + '000')[:4]
    return len(a) >= 4 and len(b) >= 4 and soundex(a) == soundex(b) and difflib.SequenceMatcher(None, a, b).ratio() >= .7


def compare(approved: str, transcript: str) -> tuple[str, list[dict]]:
    expected, actual = normalize(approved), normalize(transcript)
    if not actual:
        return 'no-speech', []
    changes: list[dict] = []
    for op, a, b, c, d in difflib.SequenceMatcher(None, expected, actual, autojunk=False).get_opcodes():
        if op != 'equal':
            changes.append({'type': {'delete': 'missing', 'insert': 'extra', 'replace': 'changed'}[op], 'expected': expected[a:b], 'actual': actual[c:d]})
    if not changes:
        return 'match', changes
    substantive = False
    substitutions = 0
    for change in changes:
        missing = [x for x in change['expected'] if x not in FILLERS]
        extra = [x for x in change['actual'] if x not in FILLERS]
        if not missing and not extra:
            continue
        if len(missing) == len(extra) == 1 and close_word(missing[0], extra[0]):
            substitutions += 1
        else:
            substantive = True
    return ('minor' if not substantive and substitutions <= 1 else 'substantive'), changes


def active_seconds(wav: Path) -> float:
    duration = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', str(wav)], check=True, capture_output=True, text=True).stdout)
    proc = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(wav), '-af', 'silencedetect=noise=-35dB:d=0.15', '-f', 'null', '-'], check=True, capture_output=True, text=True)
    silence = sum(float(x) for x in re.findall(r'silence_duration: ([\d.]+)', proc.stderr))
    return max(0.0, duration - silence)


def parse_selection(spec: str, available: set[int]) -> list[int]:
    selected: set[int] = set()
    for item in spec.split(','):
        if re.fullmatch(r'\d+', item):
            selected.add(int(item))
        elif re.fullmatch(r'\d+-\d+', item):
            start, end = map(int, item.split('-'))
            if start > end:
                raise ValueError(f'invalid range: {item}')
            selected.update(range(start, end + 1))
        else:
            raise ValueError(f'invalid piece selection: {item}')
    if not selected <= available:
        raise ValueError(f'unknown pieces: {sorted(selected - available)}')
    return sorted(selected)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('root', nargs='?', default='.', type=Path)
    parser.add_argument('--pieces')
    parser.add_argument('--dir', type=Path)
    parser.add_argument('--model', choices=['small', 'medium'], default='small')
    parser.add_argument('--json', type=Path)
    parser.add_argument('--text-override', action='append', default=[], metavar='N=TEXT')
    args = parser.parse_args()
    pieces = json.loads((args.root / 'audio/vo-pieces.json').read_text())
    by_number = {p['number']: p for p in pieces}
    selected = parse_selection(args.pieces, set(by_number)) if args.pieces else sorted(by_number)
    overrides = {}
    for override in args.text_override:
        number, separator, text = override.partition('=')
        if not separator or not number.isdigit() or int(number) not in by_number or not text.strip():
            raise ValueError(f'invalid text override: {override}')
        overrides[int(number)] = text
    source = args.dir if args.dir is not None else args.root / 'audio/vo-source'
    model = Path.home() / '.cache/hyperframes/whisper/models' / f'ggml-{args.model}.en.bin'
    available = not os.environ.get('VO02_NO_ASR') and shutil.which('whisper-cli') and model.is_file()
    if not available:
        print(f'WARNING: ASR unavailable or disabled (whisper-cli / {model}); duration plausibility only; listening required.', file=sys.stderr)
    results = []
    with tempfile.TemporaryDirectory(prefix='vo02-words-') as tmp:
        for n in selected:
            start = time.monotonic()
            piece = by_number[n]
            wav = source / f'{n}.wav'
            if not wav.is_file():
                raise FileNotFoundError(f'piece {n}: missing {wav}')
            approved = overrides.get(n, piece['text'])
            active = active_seconds(wav)
            result = {'number': n, 'entry': piece['entry'], 'approved': approved, 'active_seconds': round(active, 3)}
            if available:
                converted = Path(tmp) / 'input.wav'
                out = Path(tmp) / 'output'
                subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(wav), '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', str(converted)], check=True)
                subprocess.run(['whisper-cli', '-m', str(model), '-f', str(converted), '-ojf', '-of', str(out), '-nth', '0.6', '-np', '-t', '4'], check=True, capture_output=True)
                data = json.loads(out.with_suffix('.json').read_text())
                transcript = ' '.join(segment['text'].strip() for segment in data['transcription']).strip()
                verdict, diff = compare(approved, transcript)
                result.update(transcript=transcript, diff=diff, verdict=verdict)
            else:
                count = len(re.findall(r"[\w]+(?:['’-][\w]+)*", approved))
                rate = count / active if active else None
                result.update(transcript=None, diff=None, words_per_second=round(rate, 2) if rate is not None else None, rate_flag=rate is None or rate < 1.6 or rate > 4.0, verdict='needs-listening')
            result['elapsed_seconds'] = round(time.monotonic() - start, 3)
            results.append(result)
            details = f"; {result['diff']}" if available and result['diff'] else (f"; {result['words_per_second']} words/s{' FLAG' if result['rate_flag'] else ''}" if not available else '')
            print(f"{n} {piece['entry']}: {result['verdict']}{details} ({result['elapsed_seconds']:.2f}s)")
    counts = {v: sum(r['verdict'] == v for r in results) for v in sorted({r['verdict'] for r in results})}
    print('Summary: ' + ', '.join(f'{k}={v}' for k, v in counts.items()))
    if args.json:
        args.json.write_text(json.dumps({'asr_available': bool(available), 'model': args.model if available else None, 'results': results, 'summary': counts}, indent=2, ensure_ascii=False) + '\n')
    return 0


if __name__ == '__main__':
    try:
        sys.exit(main())
    except (OSError, ValueError, subprocess.CalledProcessError, json.JSONDecodeError) as error:
        print(f'ERROR: {error}', file=sys.stderr)
        sys.exit(1)
