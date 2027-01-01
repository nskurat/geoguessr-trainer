/* Pure parts of the practice flow. */
import type { Rng } from '../../utils/random';
import type { CountryIndex } from '../country/countryIndex';
import { pickChoices, pickCodeChoices, pickCueChoices, pickMetaChoices, pickNearCodes, pickPatternChoices, pickSignChoices } from '../practice/distractors';
import type { Settings } from '../practice/settings';
import { alsoCodesOf, askedForCode, codesOnly, drilledCues, hasMedia, isCueSet, isDistanceQuestion, isGroupSet, isLandSet, isZoneSet, placedDepartments, regionOf, signQuiz } from './items';
import { exampleIdOf } from './landscape';
import type { PracticeRound } from './round';

/**
 * The right answer to the question on screen: the item, or its zone ("z<zone>") when naming a zone,
 * or one of the department's codes ("k:<code>", picked by the question's `sample`) when naming its code.
 */
export function rightChoice(ix: CountryIndex, s: Settings, current: string, sample = 0): string {
  const asked = askedForCode(current);
  if (asked) {
    const codes = ix.codesOfDepartment[asked];
    return 'k:' + codes[sample % codes.length];
  }
  if (isLandSet(s.set) && s.kind === 'name') {
    const example = exampleIdOf(current);
    return example ? 'g:' + ix.landExampleById[example].zone : current;
  }
  return s.set === 'tel' && s.kind === 'name' ? 'z' + ix.zoneOfDepartment[current] : current;
}

/** The answer options of a name-it question. */
export function choicesFor(
  ix: CountryIndex,
  s: Settings,
  answer: string,
  roundItems: string[],
  placed: ReadonlySet<string>,
  rng: Rng,
  /** Visual cues: the department shown (`cueFocus`). */
  focus?: string,
  /** The question's `sample`: which of a department's codes is the answer. */
  sample = 0,
): string[] {
  const { set } = s;
  const asked = askedForCode(answer);
  if (asked && codesOnly(ix)) {
    const right = rightChoice(ix, s, answer, sample).slice(2);
    const own = [...ix.codesOfDepartment[asked], ...alsoCodesOf(ix, asked)];
    return pickNearCodes(right, own, Object.keys(ix.departmentsOfCode), rng).map((c) => 'k:' + c);
  }
  if (asked) {
    const codes = Object.entries(ix.departmentsOfCode).map(([code, ds]) => ({ code, zone: ix.zoneOfDepartment[ds[0]] }));
    const right = rightChoice(ix, s, answer, sample).slice(2);
    const zones = ix.phoneZones.map((z) => z.zone);
    return pickCodeChoices(right, ix.codesOfDepartment[asked], codes, zones, rng).map((c) => 'k:' + c);
  }
  if (isLandSet(set)) return ix.landZones.map((z) => 'g:' + z.id);
  if (set === 'tel') {
    const zones = ix.phoneZones.map((z) => 'z' + z.zone);
    if (zones.length <= 5) return zones;
    // Many zones: four options, preferring codes with the same first digit.
    return pickChoices({
      answer: rightChoice(ix, s, answer),
      roundItems: zones,
      allItems: zones,
      // First significant digit: "z044" and "z043" are both northern codes.
      groupOf: (u) => u.slice(1).replace(/^0+/, '').charAt(0),
      rng,
    });
  }
  if (set === 'nom') return pickPatternChoices(answer, ix.namePatterns, rng);
  if (set === 'meta') return pickMetaChoices(answer, focus ?? ix.cueById[answer].core[0], drilledCues(ix, 'name'), rng);
  if (isCueSet(set)) {
    // Scripts: distractors only from the drilled items, so a Hindi state never shows a Marathi tile
    // (the same letters) or an unlearned Urdu one.
    const from = set === 'scr' ? drilledCues(ix, 'name') : ix.cues.filter(hasMedia);
    return pickCueChoices(answer, focus ?? ix.cueById[answer].core[0], from, rng);
  }
  if (signQuiz(ix, s)) return pickSignChoices(answer, Object.fromEntries(placedDepartments(ix, placed).map((d) => [d.code, d.signName!])), rng);
  const allItems =
    set === 'riv'
      ? ix.rivers.map((r) => r.id)
      : isGroupSet(set)
        ? ix.regions.map((r) => r.key)
        : set === 'dep'
          ? ix.departments.filter((d) => placed.has(d.code)).map((d) => d.code)
          : ix.cities.map((c) => c.id);
  return pickChoices({ answer, roundItems, allItems, groupOf: (u) => regionOf(ix, u), rng });
}

/** "Map → photo": the department shown for a cue, one of its core ones at random. */
export const cueFocus = (ix: CountryIndex, cue: string, rng: Rng) => {
  const core = ix.cueById[cue].core;
  return core[Math.floor(rng() * core.length)];
};

/** Answered and waiting for the user to press Next (rather than moving on by itself). */
export const needsNextButton = (s: Settings, r: PracticeRound) =>
  r.waiting &&
  (isDistanceQuestion(s) || (isZoneSet(s.set) && s.kind !== 'name') ||
    isLandSet(s.set) || (s.kind === 'name' && r.tries >= 2));
