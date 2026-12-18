/**
 * The pre-PR gates in one command: typecheck, lint, test, validate:data, build — the same steps
 * `.github/workflows/ci.yml` runs. Prints one line per passing step, and on the first failure that
 * step's output and a non-zero exit. Usage: npm run check
 */
import { spawnSync } from 'node:child_process';

const STEPS = ['typecheck', 'lint', 'test', 'validate:data', 'build'] as const;

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const started = Date.now();
for (const step of STEPS) {
  const t = Date.now();
  const run = spawnSync(npm, ['run', '--silent', step], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  if (run.status !== 0) {
    process.stdout.write(run.stdout ?? '');
    process.stderr.write(run.stderr ?? '');
    if (run.error) console.error(run.error.message);
    console.error(`\ncheck: ${step} FAILED`);
    process.exit(run.status ?? 1);
  }
  console.log(`ok  ${step} (${((Date.now() - t) / 1000).toFixed(1)} s)`);
}
console.log(`check: all passed in ${((Date.now() - started) / 1000).toFixed(0)} s`);
