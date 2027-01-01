import { shuffle, type Rng } from '../../utils/random';

export interface DistractorOptions {
  answer: string;
  /** Items in the current round, preferred as wrong answers since they are being learnt together. */
  roundItems: string[];
  /** Every item of the set, used to fill up when the round is small. */
  allItems: string[];
  /** Grouping (e.g. region) used to pick nearby, harder wrong answers. */
  groupOf: (item: string) => string;
  rng: Rng;
}

/**
 * Four multiple-choice options, shuffled: the answer, up to two wrong answers
 * from the same group, then others from the round and finally the whole set.
 */
export function pickChoices({ answer, roundItems, allItems, groupOf, rng }: DistractorOptions): string[] {
  const others = shuffle(
    roundItems.filter((x) => x !== answer),
    rng,
  );
  const out = others.filter((x) => groupOf(x) === groupOf(answer)).slice(0, 2);
  for (const x of others.concat(shuffle(allItems.slice(), rng))) {
    if (out.length >= 3) break;
    if (x !== answer && !out.includes(x)) out.push(x);
  }
  return shuffle([answer, ...out], rng);
}

/** Letters with their vowel signs: what the eye compares. */
const letters = (text: string) => text.match(/\P{M}\p{M}*/gu) ?? [];

/** How alike two written names look: letters shared at the end and the beginning, less half the difference in length. */
export function signLikeness(a: string, b: string): number {
  const [x, y] = [letters(a), letters(b)];
  const most = Math.min(x.length, y.length);
  let end = 0;
  while (end < most && x[x.length - 1 - end] === y[y.length - 1 - end]) end++;
  let start = 0;
  while (start < most - end && x[start] === y[start]) start++;
  return end + start - Math.abs(x.length - y.length) / 2;
}

/**
 * Four options for "how do signs write it?": the answer, the name that looks most like it and two at
 * random of the next five (docs/specs/sign-names.md §4). `names`: written name by item.
 */
export function pickSignChoices(answer: string, names: Record<string, string>, rng: Rng): string[] {
  const near = shuffle(Object.keys(names).filter((u) => u !== answer), rng)
    .map((u) => ({ u, like: signLikeness(names[answer], names[u]) }))
    .sort((a, b) => b.like - a.like)
    .slice(0, 6)
    .map((x) => x.u);
  return shuffle([answer, ...near.slice(0, 1), ...shuffle(near.slice(1), rng).slice(0, 2)], rng);
}

/** Share of the smaller area that the two areas have in common (0–1). */
export function areaOverlap(a: string[], b: string[]): number {
  const shared = a.filter((x) => b.includes(x)).length;
  return shared / Math.min(a.length, b.length);
}

/**
 * Four options for "which pattern is typical here?": the answer plus three
 * patterns whose areas overlap it by less than half, so only one fits.
 */
export function pickPatternChoices(
  answer: string,
  patterns: { id: string; codes: string[] }[],
  rng: Rng,
): string[] {
  const area = patterns.find((p) => p.id === answer)?.codes ?? [];
  const others = shuffle(
    patterns.filter((p) => p.id !== answer && areaOverlap(p.codes, area) < 0.5).map((p) => p.id),
    rng,
  ).slice(0, 3);
  return shuffle([answer, ...others], rng);
}

/**
 * Four photo options for "which would you see here?" (visual cues): the answer plus three cues
 * seen neither typically nor "too" in the department `focus`, so only one fits; cues of the
 * answer's category first (roof against roof is the real skill).
 */
export function pickCueChoices(
  answer: string,
  focus: string,
  cues: { id: string; category: string; core: string[]; also: string[] }[],
  rng: Rng,
): string[] {
  const category = cues.find((c) => c.id === answer)?.category;
  const fits = cues.filter((c) => c.id !== answer && !c.core.includes(focus) && !c.also.includes(focus));
  const same = shuffle(fits.filter((c) => c.category === category).map((c) => c.id), rng);
  const other = shuffle(fits.filter((c) => c.category !== category).map((c) => c.id), rng);
  return shuffle([answer, ...[...same, ...other].slice(0, 3)], rng);
}

/**
 * Four photo options for Country meta: the answer plus up to three items of the answer's
 * category only (a bollard against a bollard) that list `focus` neither in `core` nor in `also`.
 */
export function pickMetaChoices(
  answer: string,
  focus: string,
  cues: { id: string; category: string; core: string[]; also: string[] }[],
  rng: Rng,
): string[] {
  const category = cues.find((c) => c.id === answer)?.category;
  const fits = cues.filter(
    (c) => c.id !== answer && c.category === category && !c.core.includes(focus) && !c.also.includes(focus),
  );
  return shuffle([answer, ...shuffle(fits.map((c) => c.id), rng).slice(0, 3)], rng);
}

/**
 * Four area-code options for "which code is used here?": the answer plus three codes that are not
 * the department's (`own`), from the answer's zone first, then the zones next to it in `zones`
 * order, then any (docs/specs/area-codes.md).
 */
/**
 * Options for a codes-only set: the answer and three codes sharing the longest beginning with it ("201": 20x first),
 * never one of `own` (the asked department's codes).
 */
export function pickNearCodes(answer: string, own: string[], codes: string[], rng: Rng): string[] {
  const shared = (c: string) => {
    let n = 0;
    while (n < c.length && c[n] === answer[n]) n++;
    return n;
  };
  const others = shuffle(codes.filter((c) => c !== answer && !own.includes(c)), rng);
  others.sort((a, b) => shared(b) - shared(a));
  return shuffle([answer, ...others.slice(0, 3)], rng);
}

export function pickCodeChoices(
  answer: string,
  own: string[],
  codes: { code: string; zone: string }[],
  zones: string[],
  rng: Rng,
): string[] {
  const zone = codes.find((c) => c.code === answer)?.zone ?? '';
  const at = zones.indexOf(zone);
  const fits = codes.filter((c) => !own.includes(c.code));
  const same = shuffle(fits.filter((c) => c.zone === zone).map((c) => c.code), rng);
  const near = shuffle(fits.filter((c) => Math.abs(zones.indexOf(c.zone) - at) === 1).map((c) => c.code), rng);
  const rest = shuffle(fits.filter((c) => c.zone !== zone && Math.abs(zones.indexOf(c.zone) - at) !== 1).map((c) => c.code), rng);
  return shuffle([answer, ...[...same, ...near, ...rest].slice(0, 3)], rng);
}
