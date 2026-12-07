#!/usr/bin/env node
// Collision-safe sync of kit-owned stage-kit files into HyperFrames projects.
// Plans every copy first; writes nothing at all if any project has a conflict.

import { createHash, randomBytes } from 'node:crypto';
import {
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const KIT_DIR = dirname(fileURLToPath(import.meta.url));
export const PROJECT_NAMES = ['hackathon', 'launch'];
export const LEDGER_REL = 'assets/kit/.kit-sync.json';

// Source subtree (relative to the kit dir) -> destination prefixes (relative to a project root).
const MAPPINGS = [
  { from: 'snippets', to: ['assets/kit/snippets', 'compositions/kit'] },
  { from: 'assets/fonts', to: ['assets/kit/fonts'] },
  { from: 'assets/textures', to: ['assets/kit/textures'] },
];
const ALLOWED_PREFIXES = ['assets/kit/', 'compositions/kit/'];

export const USAGE = `usage: node sync.mjs [--project hackathon|launch|all] [--target <dir>] [--source <dir>] [--dry-run]
  --project  sync into demo/video/<name> (default: all); a project without index.html is skipped
  --target   sync into this directory as the single project root (excludes --project)
  --source   kit directory to copy from (default: the directory containing sync.mjs)
  --dry-run  print the plan and write nothing`;

const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');

function lstatOrNull(path) {
  try {
    return lstatSync(path);
  } catch (err) {
    if (err.code === 'ENOENT') return null;
    throw err;
  }
}

// Recursively list regular files under dir as posix paths relative to dir; dotfiles and dot-dirs are skipped.
function listFiles(dir, prefix = '') {
  const st = lstatOrNull(dir);
  if (!st) return [];
  if (!st.isDirectory()) throw new Error(`kit source is not a directory: ${dir}`);
  const out = [];
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    if (ent.name.startsWith('.')) continue;
    const rel = prefix ? `${prefix}/${ent.name}` : ent.name;
    const abs = join(dir, ent.name);
    if (ent.isDirectory()) out.push(...listFiles(abs, rel));
    else if (ent.isFile()) out.push(rel);
    else throw new Error(`kit source is not a regular file or directory: ${abs}`);
  }
  return out.sort();
}

/** Collect kit-owned files: [{ src, rel, bytes, hash }] where rel is the project-relative destination. */
export function collectKitFiles(sourceDir) {
  const files = [];
  for (const { from, to } of MAPPINGS) {
    const base = join(sourceDir, ...from.split('/'));
    for (const rel of listFiles(base)) {
      const src = join(base, ...rel.split('/'));
      const bytes = readFileSync(src);
      const hash = sha256(bytes);
      for (const prefix of to) files.push({ src, rel: `${prefix}/${rel}`, bytes, hash });
    }
  }
  return files;
}

// Inspect the destination path component by component. Returns { state, reason?, hash? }.
function inspectDest(root, rel) {
  if (!ALLOWED_PREFIXES.some((p) => rel.startsWith(p))) return { state: 'conflict', reason: 'outside kit-owned directories' };
  const dest = resolve(root, ...rel.split('/'));
  if (relative(root, dest).startsWith('..') || !dest.startsWith(root + sep)) {
    return { state: 'conflict', reason: 'escapes project root' };
  }
  const parts = rel.split('/');
  let cur = root;
  for (let i = 0; i < parts.length - 1; i++) {
    cur = join(cur, parts[i]);
    const st = lstatOrNull(cur);
    if (!st) return { state: 'absent' };
    if (st.isSymbolicLink()) return { state: 'conflict', reason: `parent is a symlink: ${parts.slice(0, i + 1).join('/')}` };
    if (!st.isDirectory()) return { state: 'conflict', reason: `parent is not a directory: ${parts.slice(0, i + 1).join('/')}` };
  }
  const st = lstatOrNull(dest);
  if (!st) return { state: 'absent' };
  if (st.isSymbolicLink()) return { state: 'conflict', reason: 'destination is a symlink' };
  if (st.isDirectory()) return { state: 'conflict', reason: 'destination is a directory' };
  if (!st.isFile()) return { state: 'conflict', reason: 'destination is not a regular file' };
  return { state: 'file', hash: sha256(readFileSync(dest)) };
}

// Read the project ledger. Returns { files } or { conflict: reason }.
function readLedger(root) {
  const info = inspectDest(root, LEDGER_REL);
  if (info.state === 'conflict') return { conflict: `ledger ${info.reason}` };
  if (info.state === 'absent') return { files: {} };
  try {
    const data = JSON.parse(readFileSync(join(root, ...LEDGER_REL.split('/')), 'utf8'));
    if (data?.version !== 1 || typeof data.files !== 'object' || data.files === null || Array.isArray(data.files)) {
      return { conflict: 'ledger has an unrecognised format' };
    }
    return { files: data.files };
  } catch (err) {
    return { conflict: `ledger is unreadable: ${err.message}` };
  }
}

/**
 * Plan a sync without writing anything.
 * @param {{ sourceDir: string, roots: { name: string, root: string }[] }} opts
 * @returns {{ projects: object[], conflicts: { project: string, rel: string, reason: string }[] }}
 */
export function planSync({ sourceDir, roots }) {
  const kitFiles = collectKitFiles(resolve(sourceDir));
  const projects = [];
  const conflicts = [];
  for (const { name, root: rawRoot } of roots) {
    const root = resolve(rawRoot);
    let index = null;
    try {
      index = statSync(join(root, 'index.html'));
    } catch {
      index = null;
    }
    if (!index?.isFile()) {
      projects.push({ name, root, skipped: true, reason: 'no index.html', entries: [] });
      continue;
    }
    const ledger = readLedger(root);
    if (ledger.conflict) conflicts.push({ project: name, rel: LEDGER_REL, reason: ledger.conflict });
    const ledgerFiles = ledger.files ?? {};
    const entries = kitFiles.map((f) => {
      const info = inspectDest(root, f.rel);
      const entry = { ...f, dest: join(root, ...f.rel.split('/')), expectedHash: info.hash ?? null };
      if (info.state === 'conflict') return { ...entry, action: 'conflict', reason: info.reason };
      if (info.state === 'absent') return { ...entry, action: 'create' };
      if (info.hash === f.hash) return { ...entry, action: 'unchanged' };
      if (ledger.files && ledgerFiles[f.rel] === info.hash) return { ...entry, action: 'update' };
      const reason = ledgerFiles[f.rel] ? 'modified since last sync' : 'existing file not owned by the kit';
      return { ...entry, action: 'conflict', reason };
    });
    for (const e of entries) if (e.action === 'conflict') conflicts.push({ project: name, rel: e.rel, reason: e.reason });
    projects.push({ name, root, skipped: false, entries, ledgerFiles });
  }
  return { projects, conflicts };
}

function atomicWrite(dest, bytes) {
  const tmp = join(dirname(dest), `.${randomBytes(6).toString('hex')}.kit-sync.tmp`);
  try {
    writeFileSync(tmp, bytes, { flag: 'wx' });
    renameSync(tmp, dest);
  } catch (err) {
    rmSync(tmp, { force: true });
    throw err;
  }
}

function ledgerText(files) {
  const sorted = Object.fromEntries(Object.keys(files).sort().map((k) => [k, files[k]]));
  return `${JSON.stringify({ version: 1, files: sorted }, null, 2)}\n`;
}

/**
 * Apply a conflict-free plan. Throws (writing nothing) if the plan has conflicts
 * or any destination changed since planning.
 * @returns {{ name: string, skipped: boolean, created: number, updated: number, unchanged: number }[]}
 */
export function applySync(plan) {
  if (plan.conflicts.length > 0) throw new Error(`refusing to apply a plan with ${plan.conflicts.length} conflict(s)`);
  // Re-verify every destination before the first write so nothing is written on a late change.
  for (const p of plan.projects) {
    for (const e of p.entries) {
      const info = inspectDest(p.root, e.rel);
      const now = info.state === 'file' ? info.hash : info.state;
      const then = e.expectedHash ?? 'absent';
      if (now !== then) throw new Error(`${p.name}: ${e.rel} changed since planning; nothing written`);
    }
  }
  const results = [];
  for (const p of plan.projects) {
    const counts = { name: p.name, skipped: p.skipped, created: 0, updated: 0, unchanged: 0 };
    results.push(counts);
    if (p.skipped) continue;
    for (const e of p.entries) {
      if (e.action === 'unchanged') {
        counts.unchanged++;
        continue;
      }
      mkdirSync(dirname(e.dest), { recursive: true });
      atomicWrite(e.dest, e.bytes);
      counts[e.action === 'create' ? 'created' : 'updated']++;
    }
    // Keep prior entries only while their file still holds the recorded bytes; record every kit file.
    const files = {};
    for (const [rel, hash] of Object.entries(p.ledgerFiles)) {
      const info = inspectDest(p.root, rel);
      if (info.state === 'file' && info.hash === hash) files[rel] = hash;
    }
    for (const e of p.entries) files[e.rel] = e.hash;
    const text = ledgerText(files);
    const ledgerPath = join(p.root, ...LEDGER_REL.split('/'));
    const current = lstatOrNull(ledgerPath) ? readFileSync(ledgerPath, 'utf8') : null;
    if (current !== text) {
      mkdirSync(dirname(ledgerPath), { recursive: true });
      atomicWrite(ledgerPath, text);
    }
  }
  return results;
}

/** Parse CLI arguments. Returns options or { error }. */
export function parseArgs(argv) {
  const opts = { project: null, target: null, source: null, dryRun: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--dry-run') {
      opts.dryRun = true;
      continue;
    }
    if (arg === '--project' || arg === '--target' || arg === '--source') {
      const value = argv[++i];
      if (value === undefined || value.startsWith('--')) return { error: `${arg} needs a value` };
      const key = arg.slice(2);
      if (opts[key] !== null) return { error: `${arg} given twice` };
      opts[key] = value;
      continue;
    }
    return { error: `unknown argument: ${arg}` };
  }
  if (opts.project !== null && opts.target !== null) return { error: '--project and --target are mutually exclusive' };
  if (opts.project !== null && !['all', ...PROJECT_NAMES].includes(opts.project)) {
    return { error: `unknown project: ${opts.project}` };
  }
  return opts;
}

function main(argv) {
  const opts = parseArgs(argv);
  if (opts.error) {
    console.error(`sync: ${opts.error}\n${USAGE}`);
    return 2;
  }
  const sourceDir = resolve(opts.source ?? KIT_DIR);
  let roots;
  if (opts.target !== null) {
    roots = [{ name: opts.target, root: resolve(opts.target) }];
  } else {
    const names = !opts.project || opts.project === 'all' ? PROJECT_NAMES : [opts.project];
    roots = names.map((name) => ({ name, root: resolve(KIT_DIR, '..', name) }));
  }

  const plan = planSync({ sourceDir, roots });
  for (const p of plan.projects) {
    if (p.skipped) {
      console.log(`skipped ${p.name}: ${p.reason}`);
      continue;
    }
    const verbose = opts.dryRun ? p.entries : p.entries.filter((e) => e.action === 'create' || e.action === 'update');
    for (const e of verbose) console.log(`  ${p.name}: ${e.action.padEnd(9)} ${e.rel}${e.reason ? ` (${e.reason})` : ''}`);
  }

  if (plan.conflicts.length > 0) {
    console.error(`sync: ${plan.conflicts.length} conflict(s); nothing written`);
    for (const c of plan.conflicts) console.error(`  CONFLICT ${c.project}: ${c.rel} - ${c.reason}`);
    return 1;
  }

  if (opts.dryRun) {
    for (const p of plan.projects) {
      if (p.skipped) continue;
      const n = (a) => p.entries.filter((e) => e.action === a).length;
      console.log(`dry-run ${p.name}: create ${n('create')}, update ${n('update')}, unchanged ${n('unchanged')}, conflict 0`);
    }
    console.log(`dry-run: skipped ${plan.projects.filter((p) => p.skipped).length} project(s); nothing written`);
    return 0;
  }

  for (const r of applySync(plan)) {
    if (!r.skipped) console.log(`synced ${r.name}: created ${r.created}, updated ${r.updated}, unchanged ${r.unchanged}`);
  }
  return 0;
}

// argv[1] may reach this file through a symlink (e.g. macOS /var -> /private/var); compare real paths.
let invokedPath = null;
try {
  invokedPath = process.argv[1] ? realpathSync(resolve(process.argv[1])) : null;
} catch (err) {
  if (err.code !== 'ENOENT') throw err;
}
if (invokedPath && import.meta.url === pathToFileURL(invokedPath).href) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (err) {
    console.error(`sync: ${err.message}`);
    process.exitCode = 1;
  }
}
