import { describe, expect, it } from 'vitest';
import {
  areaFilterShown,
  isDistanceQuestion,
  localCode,
  nameOf,
  pool,
  progressKeyOf,
  regionOf,
  roadClassShown,
  roadEnds,
  roadsOf,
  scopeCodes,
  tipText,
  unitFromHit,
  zoneOf,
  zoneOfChoice,
  zoneOfQuestion,
  zoneQuestionCopies,
} from '../items';
import { de, fr, pl, settingsOf } from './fixtures';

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

describe('roads', () => {
  const placedDe = new Set(de.departments.map((d) => d.code));
  const a7 = de.roadById.a7;

  it('names a road by its ref, with its nickname when there is one', () => {
    expect(nameOf(de, 'a7')).toBe('A 7');
    expect(nameOf(de, 'a7', 'full')).toBe('A 7');
    const named = { ...de, roadById: { ...de.roadById, a7: { ...a7, name: 'Via X' } } };
    expect(nameOf(named, 'a7', 'full')).toBe('A 7 · Via X');
    expect(nameOf(named, 'a7', 'num')).toBe('A 7');
  });

  it('writes the tooltip as the ref and its two ends', () => {
    expect(roadEnds(de, a7)).toBe('Flensburg – Füssen');
    expect(tipText(de, 'road', 'a7')).toBe('A 7 · Flensburg – Füssen');
  });

  it('applies the Road class filter only in Practice', () => {
    const all = pool(de, settingsOf({ set: 'road', mode: 'practice' }), placedDe);
    expect(all).toHaveLength(de.roads.length);
    const one = pool(de, settingsOf({ set: 'road', mode: 'practice', roadClass: '1' }), placedDe);
    expect(one.length).toBeGreaterThan(0);
    expect(one.length).toBeLessThan(all.length);
    expect(one.every((id) => de.roadById[id].class === 1)).toBe(true);
    const region = de.regions[0];
    expect(pool(de, settingsOf({ set: 'road', mode: 'learn', scope: region.key }), placedDe)).toEqual(
      pool(de, settingsOf({ set: 'road', mode: 'learn' }), placedDe),
    );
    expect(pool(de, settingsOf({ set: 'road', mode: 'learn', roadClass: '1' }), placedDe)).toEqual(all);
  });

  it('pools the roads crossing the Area in Practice', () => {
    const region = de.regions.find((r) => r.codes.includes('BY'))!;
    const ids = pool(de, settingsOf({ set: 'road', mode: 'practice', scope: region.key }), placedDe);
    expect(ids).toContain('a7');
    expect(ids.length).toBeLessThan(de.roads.length);
    expect(ids.every((id) => de.roadById[id].codes.some((c) => region.codes.includes(c)))).toBe(true);
    expect(roadsOf(de, { mode: 'practice', scope: 'all', roadClass: '2' }).every((r) => r.class === 2)).toBe(true);
  });

  it('keeps the progress key road|<id> for both kinds', () => {
    expect(progressKeyOf(de, 'road', 'a7')).toBe('road|a7');
  });

  it('hides the Area filter in Learn and the Road class filter outside Practice', () => {
    expect(areaFilterShown(de, 'road', 'learn')).toBe(false);
    expect(areaFilterShown(de, 'road', 'practice')).toBe(true);
    expect(areaFilterShown(de, 'dep', 'learn')).toBe(true);
    expect(scopeCodes(de, settingsOf({ set: 'road', mode: 'learn', scope: de.regions[0].key }))).toBeNull();
    expect(scopeCodes(de, settingsOf({ set: 'road', mode: 'practice', scope: de.regions[0].key }))).toEqual(de.regions[0].codes);
    expect(roadClassShown(de, 'road', 'practice')).toBe(true);
    expect(roadClassShown(de, 'road', 'learn')).toBe(false);
    expect(roadClassShown(de, 'dep', 'practice')).toBe(false);
    expect(roadClassShown(fr, 'road', 'practice')).toBe(false);
  });
});
