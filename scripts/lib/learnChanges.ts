/*
 * Learn-mode snapshots of two builds: what differs, and which differences a pull request names as
 * intended with a line in its description: `Learn changes: france/nom, india/vis` (ai-sdlc skill, QA).
 */

type Snapshot = Record<string, unknown>;

/** The `<country>/<set>` names on a description's `Learn changes:` lines; an entry of another shape is a problem. */
export function namedChanges(description: string): { sets: string[]; problems: string[] } {
  const entries = [...description.matchAll(/^Learn changes:(.*)$/gm)].flatMap((m) =>
    m[1]
      .replace(/`/g, '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
  );
  const good = (s: string) => /^[a-z]+\/[a-z]+$/.test(s);
  return {
    sets: [...new Set(entries.filter(good))],
    problems: entries.filter((s) => !good(s)).map((s) => `"Learn changes:" wants <country>/<set>, got "${s}"`),
  };
}

/** The lines that differ between two values, removed ones first. */
export function changedLines(before: unknown, after: unknown, maxLines = 12, maxLength = 200): string[] {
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
  const out = [...minus(a, b).map((l) => `- ${l}`), ...minus(b, a).map((l) => `+ ${l}`)].map((l) => l.slice(0, maxLength));
  if (!out.length) return ['same lines in another order'];
  return out.length > maxLines ? [...out.slice(0, maxLines), `… ${out.length - maxLines} more`] : out;
}

/**
 * Compares snapshots (keys `<country>/<lang>/<set>`). A difference is a problem unless its set is
 * named; a named set of a checked country that did not change is a problem too, so a name cannot
 * be added just in case. Keys missing from `after` are countries not checked this run.
 */
export function compareLearn(before: Snapshot, after: Snapshot, named: string[]): { problems: string[]; intended: string[] } {
  const problems: string[] = [];
  const intended: string[] = [];
  const seen = new Set<string>();
  for (const [key, value] of Object.entries(before)) {
    if (!(key in after) || JSON.stringify(value) === JSON.stringify(after[key])) continue;
    const [country, , set] = key.split('/');
    const name = `${country}/${set}`;
    if (named.includes(name)) {
      seen.add(name);
      intended.push(key);
    } else problems.push(`${key}: Learn differs from the base (if intended, the PR description names it: "Learn changes: ${name}")`);
  }
  // Without a base there is nothing a name could match.
  const checked = new Set(Object.keys(before).filter((k) => k in after).map((k) => k.split('/')[0]));
  for (const name of named) {
    if (checked.has(name.split('/')[0]) && !seen.has(name)) problems.push(`"Learn changes:" names ${name}, but its Learn did not change`);
  }
  return { problems, intended };
}
