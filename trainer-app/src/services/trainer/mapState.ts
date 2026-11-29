import type { CountryIndex } from '../country/countryIndex';
import type { Settings } from '../practice/settings';
import type { PracticeRound } from './round';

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
 * The item the learn panel shows: the one picked, else the river of the River filter or the
 * road of the Road picker, else (place names) the first pattern.
 */
export function learnSelection(ix: CountryIndex, settings: Settings, selected: string | null): string | null {
  if (selected || settings.mode !== 'learn') return selected;
  if (settings.set === 'riv' && settings.river !== 'all') return settings.river;
  if (settings.set === 'road' && settings.road !== 'all') return settings.road;
  if (settings.set === 'nom') return ix.namePatterns[0]?.id ?? null;
  return null;
}
