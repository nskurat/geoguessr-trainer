import { france } from '../../../data/france';
import { germany } from '../../../data/germany';
import { poland } from '../../../data/poland';
import { indexCountry, type CountryIndex } from '../../country/countryIndex';
import { DEFAULT_SETTINGS, type Settings } from '../../practice/settings';
import type { Box } from '../geometry';
import type { MapState } from '../mapState';

export const fr = indexCountry(france, 'en');
export const pl = indexCountry(poland, 'en');
export const de = indexCountry(germany, 'en');

/** Fake department boxes: a 10×10 square around each department's seat, in degrees ×10. */
export function fakeBoxes(ix: CountryIndex): Record<string, Box> {
  const boxes: Record<string, Box> = {};
  for (const d of ix.departments) {
    const cx = d.lon * 10;
    const cy = -d.lat * 10;
    boxes[d.code] = { x: cx - 5, y: cy - 5, w: 10, h: 10, cx, cy };
  }
  return boxes;
}

export const settingsOf = (patch: Partial<Settings>): Settings => ({ ...DEFAULT_SETTINGS, ...patch });

export const stateOf = (
  ix: CountryIndex,
  patch: Partial<Omit<MapState, 'settings'>> & { settings?: Partial<Settings> } = {},
): MapState => ({
  ix,
  round: null,
  selected: null,
  z: 1,
  ...patch,
  settings: settingsOf(patch.settings ?? {}),
});
