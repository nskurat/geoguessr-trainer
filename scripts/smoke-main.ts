/*
 * The all-countries regression of a branch in one command (ai-sdlc QA):
 *
 *   npm run smoke:main -- [country…] [--shots <country>]
 *
 * 1. Baseline: the Learn snapshot of the commit this branch left `origin/main` at (the merge base, so
 *    newer work on main is not reported as this branch's). Built once in a throwaway worktree with this
 *    branch's smoke.ts, then cached in the root checkout's .cache/smoke-main/ for every worktree.
 * 2. Builds this checkout (always: a stale dist/ once failed a good branch) and runs the full smoke
 *    test, one job per country and language, as many at a time as the machine has room for.
 * 3. Compares every Learn snapshot with the baseline and prints only the lines that differ.
 *
 * Fails on a smoke problem or on a changed or removed set; an intended difference has to be explained,
 * not silenced. New sets are listed. `--shots <country>` also saves that country's screenshots.
 * About two minutes for all countries (48 jobs of real browser work); name countries for a quick loop.
 * It cannot see styling, overlaps or touch: look at screenshots, and run `npm run smoke:tap`.
 */
import { execFileSync, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { availableParallelism, tmpdir, totalmem } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { COUNTRIES } from '../trainer-app/src/data/countries';
import { LANGS } from '../trainer-app/src/types/i18n';

/** Jobs at once: each is a browser that mostly waits, but a loaded machine makes its timings flaky. */
const JOBS = Math.max(3, Math.min(10, availableParallelism() - 1, Math.floor(totalmem() / 2 ** 30 / 1.5)));
const HERE = resolve('.');
type Snapshot = Record<string, unknown>;

const args = process.argv.slice(2);
const at = args.indexOf('--shots');
const shots = at >= 0 ? args.splice(at, 2)[1] : undefined;
const known = COUNTRIES.map((c) => c.id);
const bad = [...args, ...(at >= 0 ? [shots ?? '--shots without a country'] : [])].filter((id) => !known.includes(id));
if (bad.length) {
  console.error(`unknown: ${bad.join(', ')}\nusage: npm run smoke:main -- [country…] [--shots <country>]`);
  process.exit(1);
}
const ids = args.length ? args : known;

const git = (...a: string[]) => execFileSync('git', a, { encoding: 'utf8' }).trim();

/** Runs a command; resolves with its exit code and output. */
function run(cmd: string, a: string[], cwd: string): Promise<{ code: number; out: string }> {
  return new Promise((ok, fail) => {
    const child = spawn(cmd, a, { cwd });
    let out = '';
    child.stdout.on('data', (d) => (out += d));
    child.stderr.on('data', (d) => (out += d));
    child.on('error', fail);
    child.on('close', (code) => ok({ code: code ?? 1, out }));
  });
}
async function must(cmd: string, a: string[], cwd: string): Promise<void> {
  const r = await run(cmd, a, cwd);
  if (r.code) throw new Error(`${cmd} ${a.join(' ')} failed in ${cwd}\n${r.out}`);
}

/** Smoke-tests the countries in `cwd`, a job per country and language, JOBS at a time; merges their snapshots. */
async function smoke(cwd: string, list: string[], options: (id: string, first: boolean) => string[], tmp: string) {
  const queue = list.flatMap((id, i) => LANGS.map((lang, j) => ({ id, lang, first: i + j === 0 })));
  const snapshot: Snapshot = {};
  const failures: string[] = [];
  const work = async () => {
    for (let job = queue.shift(); job; job = queue.shift()) {
      const file = join(tmp, `${job.id}-${job.lang}.json`);
      rmSync(file, { force: true });
      const r = await run(join('node_modules', '.bin', 'tsx'), ['scripts/smoke.ts', job.id, '--lang', job.lang, '--snapshot', file, ...options(job.id, job.first)], cwd);
      if (existsSync(file)) Object.assign(snapshot, JSON.parse(readFileSync(file, 'utf8')));
      if (r.code) failures.push(`${job.id} (${job.lang}):\n${r.out.split('\n').filter((l) => !/ checked$/.test(l)).join('\n').trim()}`);
    }
  };
  await Promise.all(Array.from({ length: JOBS }, work));
  return { snapshot, failures };
}

/** The baseline snapshot of `sha`, from the cache or built now. */
async function baseline(sha: string, tmp: string): Promise<Snapshot> {
  const script = readFileSync('scripts/smoke.ts');
  const cacheDir = join(git('rev-parse', '--path-format=absolute', '--git-common-dir'), '..', '.cache', 'smoke-main');
  const cached = join(cacheDir, `${sha.slice(0, 12)}-${createHash('sha1').update(script).digest('hex').slice(0, 8)}.json`);
  if (existsSync(cached)) {
    console.log(`baseline ${sha.slice(0, 7)}: cached`);
    return JSON.parse(readFileSync(cached, 'utf8')) as Snapshot;
  }
  const wt = join(tmp, 'base');
  git('worktree', 'add', '-q', '--detach', wt, sha);
  try {
    const sameLock = readFileSync('package-lock.json', 'utf8') === readFileSync(join(wt, 'package-lock.json'), 'utf8');
    if (sameLock && existsSync('node_modules')) symlinkSync(join(HERE, 'node_modules'), join(wt, 'node_modules'));
    else await must('npm', ['ci', '--prefer-offline'], wt);
    await must('npm', ['run', 'build'], wt);
    const registry = (await import(pathToFileURL(join(wt, 'trainer-app/src/data/countries.ts')).href)) as { COUNTRIES: { id: string }[] };
    const all = registry.COUNTRIES.map((c) => c.id);
    copyFileSync('scripts/smoke.ts', join(wt, 'scripts/smoke.ts'));
    let result = await smoke(wt, all, () => ['--snapshot-only'], tmp);
    if (result.failures.length) {
      // This branch's smoke.ts may need code the base lacks: read the base with its own copy, as CI does.
      git('-C', wt, 'checkout', '-q', '--', 'scripts/smoke.ts');
      result = await smoke(wt, all, () => ['--snapshot-only'], tmp);
    }
    if (result.failures.length) throw new Error(`baseline failed\n${result.failures.join('\n')}`);
    mkdirSync(cacheDir, { recursive: true });
    const part = `${cached}.${process.pid}`;
    writeFileSync(part, JSON.stringify(result.snapshot));
    renameSync(part, cached);
    console.log(`baseline ${sha.slice(0, 7)}: built (${all.length} countries)`);
    return result.snapshot;
  } finally {
    git('worktree', 'remove', '--force', wt);
  }
}

/** The lines that differ between two values, removed ones first. */
function changes(before: unknown, after: unknown): string[] {
  const lines = (v: unknown) => JSON.stringify(v, null, 1).split('\n').map((l) => l.trim().replace(/,$/, ''));
  const minus = (a: string[], b: string[]) => {
    const left = [...b];
    return a.filter((l) => {
      const i = left.indexOf(l);
      if (i >= 0) left.splice(i, 1);
      return i < 0;
    });
  };
  const [a, b] = [lines(before), lines(after)];
  const out = [...minus(a, b).map((l) => `- ${l}`), ...minus(b, a).map((l) => `+ ${l}`)].map((l) => l.slice(0, 200));
  if (!out.length) return ['same lines in another order'];
  return out.length > 12 ? [...out.slice(0, 12), `… ${out.length - 12} more`] : out;
}

const started = Date.now();
const tmp = mkdtempSync(join(tmpdir(), 'smoke-main-'));
try {
  const sha = git('merge-base', 'HEAD', 'origin/main');
  const before = await baseline(sha, tmp);
  await must('npm', ['run', 'build'], HERE);
  const { snapshot: after, failures } = await smoke(
    HERE,
    ids,
    (id, first) => [...(first ? [] : ['--skip-home']), ...(id === shots ? ['--shots'] : [])],
    tmp,
  );
  const inScope = (key: string) => ids.includes(key.split('/')[0]);
  const keys = Object.keys(before).filter(inScope);
  const removed = keys.filter((k) => !(k in after));
  const changed = keys.filter((k) => k in after && JSON.stringify(before[k]) !== JSON.stringify(after[k]));
  const added = Object.keys(after).filter((k) => !(k in before));

  for (const f of failures) console.log(`\nFAILED ${f}`);
  for (const k of changed) console.log(`\nchanged ${k}\n  ${changes(before[k], after[k]).join('\n  ')}`);
  if (removed.length) console.log(`\nremoved: ${removed.join(', ')}`);
  if (added.length) console.log(`\nnew: ${added.join(', ')}`);
  console.log(
    `\nsmoke:main: ${ids.length} countries, ${failures.length} failed; Learn: ${keys.length - removed.length - changed.length} sets same, ` +
      `${changed.length} changed, ${removed.length} removed, ${added.length} new (${Math.round((Date.now() - started) / 1000)} s)`,
  );
  if (failures.length || changed.length || removed.length) process.exitCode = 1;
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
