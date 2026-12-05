import { describe, expect, it } from 'vitest';
import { successorView } from '../../country/countryIndex';
import { fitKindToSet } from '../../practice/settings';
import { landGroups } from '../geometry';
import { areaFilterShown, groupAnswers, nameOf, oldOnNew, pool, scopeCodes, unitFromHit } from '../items';
import { regionLabelShown } from '../mapLabels';
import { departmentStyle, hueFill } from '../mapStyle';
import { roundOf, settingsOf, stateOf, vn } from './fixtures';

/* The `suc` set: the 34 Vietnamese provinces since 2025 over the 63 old ones (docs/specs/successors.md). */
const view = successorView(vn);
const placed = new Set(vn.departments.map((d) => d.code));
// Tiền Giang (46) and Đồng Tháp (45) became the new Đồng Tháp.
const DT = 'vn-dong-thap';

describe('successorView', () => {
  it('groups the departments and cities by their unit after the reform', () => {
    expect(view.regions).toHaveLength(34);
    expect(view.departmentByCode['46'].region).toBe(DT);
    expect(view.regionByKey[DT].codes.sort()).toEqual(['45', '46']);
    const city = view.cities.find((c) => c.code === '46')!;
    expect(view.cityById[city.id].region).toBe(DT);
    expect(view.copy.regionTerm?.one).toBe('Province (since 2025)');
    expect(view.copy.successorLabel).toBeUndefined();
  });

  it('keeps the real index for everything else and is memoized', () => {
    expect(vn.departmentByCode['46'].region).not.toBe(DT);
    expect(vn.successorOf['46']).toBe(DT);
    expect(successorView(vn)).toBe(view);
    expect(nameOf(view, DT)).toBe('Đồng Tháp');
  });

  it('draws the land in groups of successors when asked', () => {
    const groups = landGroups(vn.country, vn.country.successors);
    expect(groups).toHaveLength(34);
    expect(groups.find((g) => g.region === DT)!.departments.map((d) => d.code).sort()).toEqual(['45', '46']);
  });
});

describe('the suc set', () => {
  const find = settingsOf({ set: 'suc', mode: 'practice', kind: 'find' });
  const old = settingsOf({ set: 'suc', mode: 'practice', kind: 'town' });

  it('asks the new units, or the old ones for "Old on new map"', () => {
    expect(pool(view, find, placed)).toHaveLength(34);
    expect(pool(view, settingsOf({ set: 'suc', mode: 'learn' }), placed)).toHaveLength(34);
    expect(pool(view, old, placed)).toHaveLength(63);
    expect(oldOnNew(old) && !oldOnNew(find) && !oldOnNew({ ...old, mode: 'learn' })).toBe(true);
    expect(groupAnswers(find) && !groupAnswers(old)).toBe(true);
  });

  it('answers a tap with the new unit, or the old department for "Old on new map"', () => {
    expect(unitFromHit(view, find, { department: '46' })).toBe(DT);
    expect(unitFromHit(view, old, { department: '46' })).toBe('46');
  });

  it('ignores the Area filter', () => {
    expect(areaFilterShown(vn, 'suc')).toBe(false);
    expect(scopeCodes(vn, settingsOf({ set: 'suc', scope: vn.regions[0].key }))).toBeNull();
  });

  it('keeps "Old on new map" as a kind of its own', () => {
    expect(fitKindToSet(old).kind).toBe('town');
    expect(fitKindToSet({ ...old, set: 'dep' }).kind).toBe('find');
  });

  it('colours Learn by new unit with the old borders thin, Practice with the new borders only', () => {
    const learn = departmentStyle(stateOf(view, { settings: { set: 'suc' } }), '46');
    expect(learn).toMatchObject({ fill: hueFill(view.regionByKey[DT].hue), stroke: 'var(--dline)', out: false });
    const practice = departmentStyle(stateOf(view, { settings: { set: 'suc', mode: 'practice', kind: 'find' } }), '46');
    expect(practice.stroke).toBe(practice.fill);
  });

  it('marks the old department, not its new unit, in "Old on new map"', () => {
    const round = roundOf(['46', '45'], { current: '46', locked: true });
    const state = stateOf(view, { settings: { set: 'suc', mode: 'practice', kind: 'town' }, round });
    expect(departmentStyle(state, '46')).toMatchObject({ fill: 'var(--blue)', pulse: true });
    expect(departmentStyle(state, '45').pulse).toBe(false);
  });

  it('labels the new units in Learn and in "Old on new map", not in Find', () => {
    expect(regionLabelShown(stateOf(view, { settings: { set: 'suc' } }), DT)).toBe(true);
    expect(regionLabelShown(stateOf(view, { settings: { set: 'suc', mode: 'practice', kind: 'town' }, round: roundOf(['46']) }), DT)).toBe(true);
    expect(regionLabelShown(stateOf(view, { settings: { set: 'suc', mode: 'practice', kind: 'find' }, round: roundOf([DT]) }), DT)).toBe(false);
  });
});
