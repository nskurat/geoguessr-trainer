/* Pure parts of the practice flow. */
import type { Rng } from '../../utils/random';
import type { CountryIndex } from '../country/countryIndex';
import { pickChoices, pickPatternChoices } from '../practice/distractors';
import { refMatchesRoad } from '../country/roads';
import { pickRoadChoices } from '../roads/decoys';
import type { Settings } from '../practice/settings';
import { isDistanceQuestion, isGroupSet, isZoneSet, regionOf } from './items';
import type { PracticeRound } from './round';

/** The right answer to the question on screen: the item, or its zone ("z<zone>") when naming a zone. */
export const rightChoice = (ix: CountryIndex, s: Settings, current: string) =>
  s.set === 'tel' && s.kind === 'name' ? 'z' + ix.zoneOfDepartment[current] : current;

/**
 * Whether `choice` answers the question about `current` right: the right choice, and for
 * roads any number of the road itself (an E-route or a shared number, `refMatchesRoad`).
 */
export function isRightChoice(ix: CountryIndex, s: Settings, current: string, choice: string): boolean {
  if (choice === rightChoice(ix, s, current)) return true;
  const road = ix.roadById[current];
  const other = ix.roadById[choice];
  return s.set === 'road' && !!road && !!other && refMatchesRoad(other.ref, road);
}

/** The answer options of a name-it question. */
export function choicesFor(
  ix: CountryIndex,
  s: Settings,
  answer: string,
  roundItems: string[],
  placed: ReadonlySet<string>,
  rng: Rng,
): string[] {
  const { set } = s;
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
  // Four or five options: the road's number and its lookalikes.
  if (set === 'road') return pickRoadChoices(ix.roadById[answer], ix.roads, rng, 4 + Math.floor(rng() * 2));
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

/**
 * Answered and waiting for the user to press Next (rather than moving on by itself); also a
 * road revealed after three misses, which can be tapped or continued with Next / Enter.
 */
export const needsNextButton = (s: Settings, r: PracticeRound) =>
  (r.waiting &&
    (isDistanceQuestion(s) || (isZoneSet(s.set) && s.kind !== 'name') || (s.kind === 'name' && r.tries >= 2))) ||
  (s.set === 'road' && s.kind === 'find' && r.locked && r.current !== null);
