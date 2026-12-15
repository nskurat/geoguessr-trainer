import type { CountryIndex } from '../country/countryIndex';
import type { Settings } from '../practice/settings';
import type { PracticeRound } from './round';
import { isCueSet } from './items';

/** What the map's look depends on. */
export interface MapState {
  ix: CountryIndex;
  settings: Settings;
  round: PracticeRound | null;
  /** The learn-mode selection (see `learnSelection`). */
  selected: string | null;
  /** Screen pixels per map unit. */
  z: number;
}

/**
 * The item the learn panel shows: the one picked, else the river of the River filter, else
 * (place names) the first pattern, (visual cues) the first cue.
 */
export function learnSelection(ix: CountryIndex, settings: Settings, selected: string | null): string | null {
  if (selected || settings.mode !== 'learn') return selected;
  if (settings.set === 'riv' && settings.river !== 'all') return settings.river;
  if (settings.set === 'nom') return ix.namePatterns[0]?.id ?? null;
  if (settings.set === 'meta' && settings.cat !== 'all')
    return ix.cues.find((c) => c.category === settings.cat)?.id ?? ix.cues[0]?.id ?? null;
  if (isCueSet(settings.set)) return ix.cues[0]?.id ?? null;
  return null;
}
