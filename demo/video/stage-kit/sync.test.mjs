import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, test } from 'node:test';

import { applySync, planSync } from './sync.mjs';

const SYNC = join(dirname(fileURLToPath(import.meta.url)), 'sync.mjs');
const temps = [];

afterEach(() => {
  while (temps.length) rmSync(temps.pop(), { recursive: true, force: true });
});

function tmp(prefix = 'kit-sync-') {
  const dir = mkdtempSync(join(tmpdir(), prefix));
  temps.push(dir);
  return dir;
}

function put(root, rel, content) {
  const path = join(root, ...rel.split('/'));
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  return path;
}

// Fixture kit: kit-owned files plus things that must never be copied.
function makeKit() {
  const kit = tmp('kit-src-');
  put(kit, 'snippets/stage.html', '<div class="stage"></div>\n');
  put(kit, 'snippets/fonts.css', '@font-face { font-family: X; }\n');
  put(kit, 'snippets/parts/caption.html', '<p>caption</p>\n');
  put(kit, 'snippets/.DS_Store', 'junk');
  put(kit, 'assets/fonts/X-Regular.woff2', Buffer.from([0x77, 0x4f, 0x46, 0x32, 0, 1, 2, 255]));
  put(kit, 'assets/fonts/licenses/OFL-X.txt', 'SIL Open Font License 1.1\n');
  put(kit, 'assets/fonts/PROVENANCE.md', '# provenance\n');
  put(kit, 'assets/fonts/.DS_Store', 'junk');
  put(kit, 'assets/textures/t1.png', Buffer.from([0x89, 0x50, 0x4e, 0x47, 9, 9]));
  put(kit, 'assets/marks/slack.svg', '<svg/>');
  put(kit, 'work/notes.md', 'private');
  put(kit, 'harness/build-harness.mjs', '//');
  put(kit, 'README.md', '# kit');
  return kit;
}

function makeProject() {
  const root = tmp('kit-proj-');
  put(root, 'index.html', '<html></html>\n');
  return root;
}

const EXPECTED = {
  'assets/kit/snippets/stage.html': 'snippets/stage.html',
  'assets/kit/snippets/fonts.css': 'snippets/fonts.css',
  'assets/kit/snippets/parts/caption.html': 'snippets/parts/caption.html',
  'compositions/kit/stage.html': 'snippets/stage.html',
  'compositions/kit/fonts.css': 'snippets/fonts.css',
  'compositions/kit/parts/caption.html': 'snippets/parts/caption.html',
  'assets/kit/fonts/X-Regular.woff2': 'assets/fonts/X-Regular.woff2',
  'assets/kit/fonts/licenses/OFL-X.txt': 'assets/fonts/licenses/OFL-X.txt',
  'assets/kit/fonts/PROVENANCE.md': 'assets/fonts/PROVENANCE.md',
  'assets/kit/textures/t1.png': 'assets/textures/t1.png',
};

function run(args) {
  return spawnSync(process.execPath, [SYNC, ...args], { encoding: 'utf8' });
}

// Every file under root as posix relative paths.
function tree(root, prefix = '') {
  const out = [];
  for (const ent of readdirSync(join(root, prefix), { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${ent.name}` : ent.name;
    if (ent.isDirectory()) out.push(...tree(root, rel));
    else out.push(rel);
  }
  return out.sort();
}

function snapshot(root) {
  return Object.fromEntries(
    tree(root).map((rel) => {
      const p = join(root, ...rel.split('/'));
      return [rel, { bytes: readFileSync(p).toString('hex'), mtimeMs: statSync(p).mtimeMs }];
    }),
  );
}

const ledger = (root) => JSON.parse(readFileSync(join(root, 'assets/kit/.kit-sync.json'), 'utf8'));

test('missing projects are skipped without creating directories (planSync/applySync)', () => {
  const kit = makeKit();
  const parent = tmp();
  const absent = join(parent, 'hackathon');
  const noIndex = join(parent, 'launch');
  mkdirSync(noIndex);
  const plan = planSync({ sourceDir: kit, roots: [{ name: 'hackathon', root: absent }, { name: 'launch', root: noIndex }] });
  assert.equal(plan.conflicts.length, 0);
  assert.ok(plan.projects.every((p) => p.skipped && p.reason === 'no index.html'));
  const results = applySync(plan);
  assert.ok(results.every((r) => r.skipped));
  assert.equal(existsSync(absent), false);
  assert.deepEqual(readdirSync(noIndex), []);
});

test('default project paths skip absent projects via the CLI', () => {
  // A copied sync.mjs resolves demo/video/<name> relative to its own directory.
  const videoDir = tmp('kit-video-');
  const kit = join(videoDir, 'stage-kit');
  mkdirSync(kit);
  copyFileSync(SYNC, join(kit, 'sync.mjs'));
  put(kit, 'snippets/stage.html', 'x');
  const r = spawnSync(process.execPath, [join(kit, 'sync.mjs')], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /skipped hackathon: no index\.html/);
  assert.match(r.stdout, /skipped launch: no index\.html/);
  assert.deepEqual(readdirSync(videoDir), ['stage-kit']);
});

test('fresh sync copies every kit file byte-identical and writes the ledger', () => {
  const kit = makeKit();
  const proj = makeProject();
  const r = run(['--source', kit, '--target', proj]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /created 10, updated 0, unchanged 0/);
  for (const [dest, src] of Object.entries(EXPECTED)) {
    assert.deepEqual(readFileSync(join(proj, dest)), readFileSync(join(kit, src)), dest);
  }
  assert.deepEqual(tree(proj), [...Object.keys(EXPECTED), 'assets/kit/.kit-sync.json', 'index.html'].sort());
  const l = ledger(proj);
  assert.equal(l.version, 1);
  assert.deepEqual(Object.keys(l.files), Object.keys(EXPECTED).sort());
  const text = readFileSync(join(proj, 'assets/kit/.kit-sync.json'), 'utf8');
  assert.ok(text.endsWith('}\n') && text.includes('\n  "files": {\n    "'));
});

test('second run is idempotent and rewrites nothing', () => {
  const kit = makeKit();
  const proj = makeProject();
  assert.equal(run(['--source', kit, '--target', proj]).status, 0);
  const before = snapshot(proj);
  const r = run(['--source', kit, '--target', proj]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /created 0, updated 0, unchanged 10/);
  assert.deepEqual(snapshot(proj), before);
});

test('user-owned conflicting file aborts everything and is preserved', () => {
  const kit = makeKit();
  const proj = makeProject();
  const userFile = put(proj, 'compositions/kit/stage.html', 'user edit\n');
  const before = snapshot(proj);
  const r = run(['--source', kit, '--target', proj]);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /CONFLICT .*compositions\/kit\/stage\.html - existing file not owned by the kit/);
  assert.deepEqual(snapshot(proj), before);
  assert.equal(readFileSync(userFile, 'utf8'), 'user edit\n');
  assert.equal(existsSync(join(proj, 'assets')), false);
});

test('conflict in one project means no project receives anything', () => {
  const kit = makeKit();
  const a = makeProject();
  const b = makeProject();
  put(b, 'assets/kit/textures/t1.png', 'not the kit texture');
  const beforeA = snapshot(a);
  const beforeB = snapshot(b);
  const plan = planSync({ sourceDir: kit, roots: [{ name: 'a', root: a }, { name: 'b', root: b }] });
  assert.deepEqual(plan.conflicts.map((c) => [c.project, c.rel]), [['b', 'assets/kit/textures/t1.png']]);
  assert.throws(() => applySync(plan), /conflict/);
  assert.deepEqual(snapshot(a), beforeA);
  assert.deepEqual(snapshot(b), beforeB);
});

test('ledger-owned unmodified files update; user-edited ones conflict', () => {
  const kit = makeKit();
  const proj = makeProject();
  assert.equal(run(['--source', kit, '--target', proj]).status, 0);

  put(kit, 'snippets/stage.html', '<div class="stage v2"></div>\n');
  const r = run(['--source', kit, '--target', proj]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /created 0, updated 2, unchanged 8/);
  assert.equal(readFileSync(join(proj, 'compositions/kit/stage.html'), 'utf8'), '<div class="stage v2"></div>\n');
  assert.equal(readFileSync(join(proj, 'assets/kit/snippets/stage.html'), 'utf8'), '<div class="stage v2"></div>\n');

  put(proj, 'compositions/kit/stage.html', 'user tweak\n');
  put(kit, 'snippets/stage.html', '<div class="stage v3"></div>\n');
  const before = snapshot(proj);
  const r2 = run(['--source', kit, '--target', proj]);
  assert.equal(r2.status, 1);
  assert.match(r2.stderr, /compositions\/kit\/stage\.html - modified since last sync/);
  assert.deepEqual(snapshot(proj), before);
  assert.equal(readFileSync(join(proj, 'compositions/kit/stage.html'), 'utf8'), 'user tweak\n');
});

test('dry-run prints the plan and writes nothing', () => {
  const kit = makeKit();
  const proj = makeProject();
  const before = snapshot(proj);
  const r = run(['--source', kit, '--target', proj, '--dry-run']);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /create +compositions\/kit\/stage\.html/);
  assert.match(r.stdout, /create 10, update 0, unchanged 0, conflict 0/);
  assert.deepEqual(snapshot(proj), before);

  put(proj, 'compositions/kit/stage.html', 'mine');
  const conflicted = snapshot(proj);
  const r2 = run(['--source', kit, '--target', proj, '--dry-run']);
  assert.equal(r2.status, 1);
  assert.deepEqual(snapshot(proj), conflicted);
});

test('symlinked destination directory is a conflict', () => {
  const kit = makeKit();
  const proj = makeProject();
  const elsewhere = tmp('kit-elsewhere-');
  mkdirSync(join(proj, 'compositions'));
  symlinkSync(elsewhere, join(proj, 'compositions/kit'), 'dir');
  const r = run(['--source', kit, '--target', proj]);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /parent is a symlink: compositions\/kit/);
  assert.deepEqual(readdirSync(elsewhere), []);
  assert.equal(existsSync(join(proj, 'assets')), false);
});

test('bad arguments exit 2 with usage', () => {
  for (const args of [
    ['--project', 'nope'],
    ['--bogus'],
    ['--target'],
    ['--project', 'launch', '--target', tmp()],
  ]) {
    const r = run(args);
    assert.equal(r.status, 2, args.join(' '));
    assert.match(r.stderr, /usage: node sync\.mjs/);
  }
});
