import { describe, expect, it } from 'vitest';
import {
  areaFilterShown,
  isLandSet,
  isDistanceQuestion,
  localCode,
  nameOf,
  pool,
  progressKeyOf,
  regionOf,
  scopeCodes,
  tipText,
  unitFromHit,
  zoneOf,
  zoneOfChoice,
  zoneOfQuestion,
  zoneQuestionCopies,
} from '../items';
import { fr, landIx, pl, settingsOf } from './fixtures';

const placedFr = new Set(fr.departments.map((d) => d.code));
const placedPl = new Set(pl.departments.map((d) => d.code));

describe('item ids and names', () => {
  it('names departments by code, name or both where codes are shown', () => {
    expect(nameOf(fr, '29')).toBe('29 · Finistère');
    expect(nameOf(fr, '29', 'num')).toBe('29');
    expect(nameOf(fr, '29', 'name')).toBe('Finistère');
    const code = pl.departments[0].code;
    expect(nameOf(pl, code, 'num')).toBe(pl.departments[0].name);
  });

  it('reads phone-zone question and choice ids', () => {
    const zone = fr.phoneZones[0].zone;
    expect(zoneOfQuestion(fr, `Z${zone}_2`)).toBe(zone);
    expect(zoneOfQuestion(fr, 'Z99_0')).toBeUndefined();
    expect(zoneOfChoice(fr, 'z' + zone)).toBe(zone);
    expect(nameOf(fr, 'z' + zone, 'full')).toBe(`${zone} · ${fr.phoneZones[0].name}`);
    expect(zoneOf(fr, `Z${zone}_0`)).toEqual(fr.departmentsInZone[zone]);
    // The three copies of a zone question share one progress record.
    expect(progressKeyOf(fr, 'tel', `Z${zone}_1`)).toBe(`tel|Z${zone}`);
    expect(progressKeyOf(fr, 'dep', '29')).toBe('dep|29');
    expect(zoneQuestionCopies(fr)).toEqual([0, 1, 2]);
  });

  it('finds the region of departments and cities', () => {
    expect(regionOf(fr, '29')).toBe('BRE');
    expect(regionOf(fr, 'BRE')).toBe('BRE');
    expect(regionOf(pl, pl.departments[0].code)).toBe(pl.departments[0].code);
  });

  it('writes phone tooltips with the zone', () => {
    expect(tipText(fr, 'tel', '29')).toMatch(/^29 · Finistère → 02/);
    expect(tipText(fr, 'dep', '29')).toBe('29 · Finistère');
  });

  it('prints a zone with a local prefix, joined by a space unless the country says otherwise', () => {
    expect(localCode(fr, '01', '40')).toBe('01 40');
    const vn = {
      ...fr,
      country: {
        ...fr.country,
        phone: { ...fr.country.phone, localPrefixJoin: '' },
      },
    };
    expect(localCode(vn, '021', '4')).toBe('0214');
  });

  it('writes the local prefixes in phone tooltips with the join', () => {
    const code = Object.keys(fr.country.phone.localPrefixes ?? {})[0];
    const zone = fr.zoneOfDepartment[code];
    const prefixes = fr.country.phone.localPrefixes![code].join('/');
    expect(tipText(fr, 'tel', code)).toMatch(new RegExp(' → ' + zone + ' ' + prefixes + '$'));
    const vn = {
      ...fr,
      country: {
        ...fr.country,
        phone: { ...fr.country.phone, localPrefixJoin: '' },
      },
    };
    expect(tipText(vn, 'tel', code)).toMatch(new RegExp(' → ' + zone + prefixes + '$'));
  });

  it('knows the distance questions', () => {
    expect(isDistanceQuestion({ set: 'city', kind: 'find' })).toBe(true);
    expect(isDistanceQuestion({ set: 'riv', kind: 'town' })).toBe(true);
    expect(isDistanceQuestion({ set: 'city', kind: 'dot' })).toBe(false);
  });
});

describe('pool', () => {
  it('filters departments and cities by area', () => {
    expect(pool(fr, settingsOf({ set: 'dep', scope: 'BRE' }), placedFr).sort()).toEqual(['22', '29', '35', '56']);
    expect(pool(fr, settingsOf({ set: 'dep' }), placedFr).length).toBe(fr.departments.length);
    expect(pool(fr, settingsOf({ set: 'dep' }), new Set(['29']))).toEqual(['29']);
    expect(pool(fr, settingsOf({ set: 'city', scope: 'BRE' }), placedFr).every((c) => fr.cityById[c].region === 'BRE')).toBe(true);
  });

  it('asks each zone three times, border departments when naming zones', () => {
    const find = pool(fr, settingsOf({ set: 'tel', mode: 'practice', kind: 'find' }), placedFr);
    expect(find.length).toBe(fr.phoneZones.length * 3);
    const name = pool(fr, settingsOf({ set: 'tel', mode: 'practice', kind: 'name' }), placedFr);
    expect(name.sort()).toEqual([...fr.borderDepartments].sort());
    expect(pool(fr, settingsOf({ set: 'tel', mode: 'learn' }), placedFr).length).toBe(fr.phoneZones.length);
  });

  it('places river towns of the chosen river, name towns in practice', () => {
    const r = fr.rivers[0];
    expect(pool(fr, settingsOf({ set: 'riv', mode: 'practice', kind: 'town', river: r.id }), placedFr)).toEqual(r.towns);
    expect(pool(fr, settingsOf({ set: 'riv', mode: 'learn', kind: 'town' }), placedFr).length).toBe(fr.rivers.length);
    expect(pool(pl, settingsOf({ set: 'nom', mode: 'practice', kind: 'town' }), placedPl).length).toBe(pl.nameTowns.length);
  });
});

describe('area filter', () => {
  it('applies to departments and cities of a country with regions only', () => {
    expect(areaFilterShown(fr, 'dep')).toBe(true);
    expect(areaFilterShown(fr, 'city')).toBe(true);
    expect(areaFilterShown(fr, 'reg')).toBe(false);
    expect(areaFilterShown(fr, 'tel')).toBe(false);
    expect(areaFilterShown(pl, 'dep')).toBe(false);
    expect(scopeCodes(fr, settingsOf({ set: 'dep', scope: 'BRE' }))).toEqual(fr.regionByKey.BRE.codes);
    expect(scopeCodes(fr, settingsOf({ set: 'riv', scope: 'BRE' }))).toBeNull();
  });
});

describe('unitFromHit', () => {
  it('maps what is under the pointer to the set’s item', () => {
    const hit = { department: '29', river: 'r0', city: 'c1' };
    expect(unitFromHit(fr, settingsOf({ set: 'reg' }), hit)).toBe('BRE');
    expect(unitFromHit(fr, settingsOf({ set: 'dep' }), hit)).toBe('29');
    expect(unitFromHit(fr, settingsOf({ set: 'dep', scope: 'IDF' }), hit)).toBeNull();
    expect(unitFromHit(fr, settingsOf({ set: 'tel' }), hit)).toBe('29');
    expect(unitFromHit(fr, settingsOf({ set: 'riv' }), hit)).toBe('r0');
    expect(unitFromHit(fr, settingsOf({ set: 'city' }), hit)).toBe('c1');
    expect(unitFromHit(fr, settingsOf({ set: 'city' }), { department: '29' })).toBeNull();
    expect(unitFromHit(fr, settingsOf({ set: 'dep' }), {})).toBeNull();
  });
});


describe('land set', () => {
  const placed = new Set<string>();
  it('pools 3 zones in Learn, 4 examples for name, 9 questions for find', () => {
    expect(pool(landIx, settingsOf({ set: 'land', mode: 'learn' }), placed)).toEqual(['g:a', 'g:b', 'g:c']);
    expect(pool(landIx, settingsOf({ set: 'land', mode: 'practice', kind: 'name' }), placed)).toEqual(['x:e1', 'x:e2', 'x:e3', 'x:e4']);
    const find = pool(landIx, settingsOf({ set: 'land', mode: 'practice', kind: 'find' }), placed);
    expect(find).toHaveLength(9);
    expect(find).toContain('g:b#2');
  });

  it('shares one progress key between the copies of a zone', () => {
    expect(progressKeyOf(landIx, 'land', 'g:a#2')).toBe('land|g:a');
    expect(progressKeyOf(landIx, 'land', 'g:a')).toBe('land|g:a');
    expect(progressKeyOf(landIx, 'land', 'x:e1')).toBe('land|x:e1');
  });

  it('names zones (with or without a copy number) and examples first', () => {
    expect(nameOf(landIx, 'g:b')).toBe('Zone b');
    expect(nameOf(landIx, 'g:b#1')).toBe('Zone b');
    expect(nameOf(landIx, 'x:e3')).toBe('Place e3');
    expect(tipText(landIx, 'land', 'g:c')).toBe('Zone c');
    expect(isLandSet('land')).toBe(true);
    expect(isLandSet('tel')).toBe(false);
  });

  it('hides the area filter', () => {
    expect(areaFilterShown(landIx, 'land')).toBe(false);
    expect(scopeCodes(landIx, settingsOf({ set: 'land', scope: 'BRE' }))).toBeNull();
  });
});
