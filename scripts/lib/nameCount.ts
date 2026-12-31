/**
 * Pure helpers of `names-count.ts`: which names a pattern label covers, where a place lies on a
 * country's outline, and how well a pattern keeps to its area (docs/specs/name-patterns.md).
 */

/** Lower case, no diacritics: "Đắk Tô" → "dak to". Look-alikes (Bản, Bàn) become one. */
export const fold = (s: string): string =>
  s
    .replace(/[Đđ]/g, 'd')
    .replace(/[Łł]/g, 'l')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase();

/**
 * A test for the names a label covers. Its parts are separated by commas; a note in parentheses is
 * ignored. "Ci-": the name begins so, joined or not; "Long …": a separate first word; "-ice": an ending.
 */
export function labelMatcher(label: string): (name: string) => boolean {
  const tests = label
    .split(' (')[0]
    .split(',')
    .map((part) => fold(part.trim()))
    .filter(Boolean)
    .map((p): ((n: string) => boolean) => {
      if (p.startsWith('-')) return (n) => n.endsWith(p.slice(1));
      if (p.endsWith('…')) return (n) => n.startsWith(p.slice(0, -1).trim() + ' ');
      if (p.endsWith('-')) return (n) => n.startsWith(p.slice(0, -1));
      throw new Error(`"${p}": write "Ci-", "Long …" or "-ice"`);
    });
  return (name) => {
    const n = fold(name);
    return tests.some((t) => t(n));
  };
}

export type Ring = [number, number][];

/** The rings of an outline path made of M, L, H, V and Z, absolute or relative. */
export function pathRings(d: string): Ring[] {
  const tokens = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)/g) ?? [];
  const rings: Ring[] = [];
  let ring: Ring = [];
  let cmd = '';
  let [x, y, x0, y0] = [0, 0, 0, 0];
  let i = 0;
  const num = () => Number(tokens[i++]);
  const close = () => {
    if (ring.length > 2) rings.push(ring);
    ring = [];
  };
  while (i < tokens.length) {
    if (/[a-zA-Z]/.test(tokens[i])) {
      cmd = tokens[i++];
      if (cmd === 'z' || cmd === 'Z') {
        close();
        [x, y] = [x0, y0];
        continue;
      }
    }
    const rel = cmd === cmd.toLowerCase();
    const c = cmd.toUpperCase();
    if (c === 'M' || c === 'L') {
      const [nx, ny] = [num(), num()];
      [x, y] = rel ? [x + nx, y + ny] : [nx, ny];
      if (c === 'M') {
        close();
        [x0, y0] = [x, y];
        cmd = rel ? 'l' : 'L';
      }
    } else if (c === 'H') x = num() + (rel ? x : 0);
    else if (c === 'V') y = num() + (rel ? y : 0);
    else throw new Error(`path command ${cmd} is not supported`);
    ring.push([x, y]);
  }
  close();
  return rings;
}

export interface NameCount {
  /** Names the pattern covers, and how many of them lie in its area. */
  total: number;
  inside: number;
  /** Per 1,000 places, in the area and outside it. */
  rateIn: number;
  rateOut: number;
  /** The units outside the area with the most such names. */
  outside: { unit: string; count: number; rate: number }[];
}

export function countNames(
  places: { name: string; unit: string }[],
  matches: (name: string) => boolean,
  area: string[],
): NameCount {
  const all = new Map<string, number>();
  const hits = new Map<string, number>();
  for (const p of places) {
    all.set(p.unit, (all.get(p.unit) ?? 0) + 1);
    if (matches(p.name)) hits.set(p.unit, (hits.get(p.unit) ?? 0) + 1);
  }
  const sum = (m: Map<string, number>, units?: string[]) =>
    units ? units.reduce((s, u) => s + (m.get(u) ?? 0), 0) : [...m.values()].reduce((s, n) => s + n, 0);
  const rate = (n: number, of: number) => (of ? (1000 * n) / of : 0);
  const total = sum(hits);
  const inside = sum(hits, area);
  const placesIn = sum(all, area);
  return {
    total,
    inside,
    rateIn: rate(inside, placesIn),
    rateOut: rate(total - inside, places.length - placesIn),
    outside: [...hits]
      .filter(([u]) => !area.includes(u))
      .map(([unit, count]) => ({ unit, count, rate: rate(count, all.get(unit) ?? 0) }))
      .sort((a, b) => b.count - a.count),
  };
}
