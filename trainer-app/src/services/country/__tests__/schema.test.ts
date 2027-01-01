import { describe, expect, it } from 'vitest';
import { france } from '../../../data/france';
import { germany } from '../../../data/germany';
import { peru } from '../../../data/peru';
import { poland } from '../../../data/poland';
import { world } from '../../../data/world/index';
import type { Country, LandExample, LandZone, MetaItem } from '../../../types/geo';
import { LANGS, SOURCE_LANG } from '../../../types/i18n';
import { RiverSchema, validateCountry } from '../schema';

const clone = (): Country => structuredClone(france);

describe('validateCountry(france)', () => {
  it('has no errors', () => {
    expect(validateCountry(france).errors).toEqual([]);
  });
});

describe('validateCountry(peru)', () => {
  it('has no errors', () => {
    expect(validateCountry(peru).errors).toEqual([]);
  });
});

describe('validateCountry(germany)', () => {
  it('has no errors or warnings', () => {
    const { errors, warnings } = validateCountry(germany);
    expect(errors).toEqual([]);
    expect(warnings).toEqual([]);
  });
});

describe('country attribution', () => {
  it.each(['en', 'be'] as const)('keeps required attribution in %s', (lang) => {
    expect(france.copy[lang].credits).toContain('Victor Cazanave');
    expect(france.copy[lang].credits).toContain('https://creativecommons.org/licenses/by/4.0/');
    expect(france.copy[lang].credits).toContain('https://www.arcep.fr/');
    expect(peru.copy[lang].credits).toContain('https://www.naturalearthdata.com/');
    expect(germany.copy[lang].credits).toContain('https://www.naturalearthdata.com/');
    expect(germany.copy[lang].credits).toContain('https://www.geonames.org/');
    expect(germany.copy[lang].credits).toContain('https://creativecommons.org/licenses/by/4.0/');
    expect(poland.copy[lang].credits).toContain('https://www.naturalearthdata.com/');
    expect(poland.copy[lang].credits).toContain('https://www.geonames.org/');
    expect(poland.copy[lang].credits).toContain('https://creativecommons.org/licenses/by/4.0/');
  });
});

describe('validateCountry on broken data', () => {
  const errorsOf = (mutate: (c: Country) => void) => {
    const c = clone();
    mutate(c);
    return validateCountry(c).errors;
  };

  it('flags a duplicate department code', () => {
    const errors = errorsOf((c) => c.departments.push({ ...c.departments[0] }));
    expect(errors).toContain(`duplicate department code "${france.departments[0].code}"`);
  });

  it('flags a bad, repeated, missing or surplus training map', () => {
    const map = { id: 'a'.repeat(24), name: 'A map', size: '100K+', group: 'topic', about: 'poles' } as const;
    expect(errorsOf((c) => c.maps.push({ ...map, id: 'https://x' }))[0]).toMatch(/^maps\[\d+\]\.id/);
    expect(errorsOf((c) => (c.maps = [c.maps[0], map, map]))).toEqual([`duplicate map "${map.id}"`]);
    expect(errorsOf((c) => (c.maps = [map]))).toEqual(['maps: the official map is missing']);
    const ten = Array.from({ length: 9 }, (_, i) => ({ ...map, id: String(i).repeat(24) }));
    expect(errorsOf((c) => (c.maps = [c.maps[0], ...ten]))).toEqual(['maps: 10, at most 9']);
  });

  it('flags a department in two regions', () => {
    const code = france.regions![0].codes[0];
    const errors = errorsOf((c) => c.regions![1].codes.push(code));
    expect(errors.some((e) => e.includes(`department ${code}`) && e.includes('several regions'))).toBe(true);
  });

  it('flags a department in no region', () => {
    const code = france.regions![0].codes[0];
    const errors = errorsOf((c) => (c.regions![0].codes = c.regions![0].codes.slice(1)));
    expect(errors.some((e) => e.includes(`department ${code}`) && e.includes('no region'))).toBe(true);
  });

  it('flags a region listing an unknown department', () => {
    expect(errorsOf((c) => c.regions![0].codes.push('ZZ'))).toContain(
      `region ${france.regions![0].key} lists unknown department ZZ`,
    );
  });

  it('accepts a country without regions, without the partition check', () => {
    const c = clone();
    delete c.regions;
    delete c.regionLabelOffsets;
    c.sets = c.sets.filter((s) => s !== 'reg');
    for (const copy of Object.values(c.copy)) delete copy.regionTerm;
    expect(validateCountry(c).errors).toEqual([]);
  });

  it('flags the reg set offered without regions', () => {
    const c = clone();
    delete c.regions;
    delete c.regionLabelOffsets;
    for (const copy of Object.values(c.copy)) delete copy.regionTerm;
    expect(validateCountry(c).errors).toContain('set reg is offered but has no data');
  });

  it('flags an empty regions list, and region text or nudges without regions', () => {
    const c = clone();
    c.regions = [];
    c.sets = c.sets.filter((s) => s !== 'reg');
    const errors = validateCountry(c).errors;
    expect(errors).toContain('regions is empty: omit it when the country has no regions');
    expect(errors).toContain('copy.en.regionTerm is set but the country has no regions');
    expect(errors.some((e) => e.startsWith('regionLabelOffsets names unknown region'))).toBe(true);
  });

  it('requires a region term when the country has regions', () => {
    expect(errorsOf((c) => delete c.copy.be.regionTerm)).toContain(
      'copy.be.regionTerm is required when the country has regions',
    );
  });

  it('accepts regions kept only as an Area filter (no reg set)', () => {
    const c = clone();
    c.sets = c.sets.filter((s) => s !== 'reg');
    expect(validateCountry(c).errors).toEqual([]);
  });

  it('flags a department without a phone zone', () => {
    const code = france.departments[0].code;
    const errors = errorsOf((c) => delete c.phone.zoneByDepartement[code]);
    expect(errors.some((e) => e.includes(`department ${code}`) && e.includes('no phone zone'))).toBe(true);
  });

  it('needs no phone zones when the phone set is not offered', () => {
    const code = france.departments[0].code;
    const errors = errorsOf((c) => {
      c.sets = c.sets.filter((s) => s !== 'tel');
      delete c.phone.zoneByDepartement[code];
    });
    expect(errors.some((e) => e.includes('no phone zone'))).toBe(false);
  });

  it('flags a phone zone that does not exist', () => {
    const code = france.departments[0].code;
    const errors = errorsOf((c) => (c.phone.zoneByDepartement[code] = '99'));
    expect(errors).toContain(`department ${code} has unknown phone zone 99`);
  });

  it('flags an unknown border department', () => {
    expect(errorsOf((c) => c.phone.borderDepartements.push('ZZ'))).toContain(
      'border department ZZ does not exist',
    );
  });

  it('flags a city in an unknown department', () => {
    const errors = errorsOf((c) =>
      c.cities.push({ id: 'zz', name: 'Nowhere', code: 'ZZ', lat: 0, lon: 0, tier: 1 }),
    );
    expect(errors).toContain('city Nowhere has unknown department ZZ');
  });

  it('flags a pattern in an unknown department', () => {
    const errors = errorsOf((c) => c.namePatterns[0].codes.push('ZZ'));
    expect(errors).toContain(`pattern ${france.namePatterns[0].label} has unknown department ZZ`);
  });

  it('flags a river referencing an unknown town', () => {
    const errors = errorsOf((c) => c.rivers.rivers[0].towns.push('ghost'));
    expect(errors).toContain(`river ${france.rivers.rivers[0].name} has unknown town ghost`);
  });

  it('flags out-of-range coordinates', () => {
    const errors = errorsOf((c) => {
      c.cities[0].lat = 91;
      c.departments[0].lon = -181;
    });
    expect(errors.some((e) => e.startsWith('cities[0].lat'))).toBe(true);
    expect(errors.some((e) => e.startsWith('departments[0].lon'))).toBe(true);
  });

  it('flags an invalid city tier', () => {
    const errors = errorsOf((c) => ((c.cities[0] as { tier: number }).tier = 3));
    expect(errors.some((e) => e.startsWith('cities[0].tier'))).toBe(true);
  });

  it('flags a river course with fewer than two points', () => {
    const errors = errorsOf((c) => (c.rivers.rivers[0].course = [[48, 2]]));
    expect(errors.some((e) => e.startsWith('rivers[0].course'))).toBe(true);
  });
});

describe('validateCountry warnings', () => {
  const warningsOf = (mutate: (c: Country) => void) => {
    const c = clone();
    mutate(c);
    return validateCountry(c).warnings;
  };

  it('has none for France', () => {
    expect(validateCountry(france).warnings).toEqual([]);
  });

  it('warns about a river town on no river', () => {
    const warnings = warningsOf((c) =>
      c.rivers.towns.push({ id: 'lonely', name: 'Lonely', lat: 45, lon: 2 }),
    );
    expect(warnings).toContain('river town Lonely (lonely) is on no river');
  });

  it('warns about a pattern with no towns', () => {
    const warnings = warningsOf((c) => (c.namePatterns[0].towns = []));
    expect(warnings).toContain(`pattern ${france.namePatterns[0].label} has no towns`);
  });

  it('warns about outline and data mismatches in both directions, ignoring case', () => {
    const warnings = warningsOf((c) => {
      c.outline.locations.push({ id: 'zz', name: 'Extra', path: 'M0 0h1v1z' });
      c.outline.locations = c.outline.locations.filter(
        (l) => l.id.toUpperCase() !== c.departments[0].code.toUpperCase(),
      );
    });
    expect(warnings).toContain('outline area ZZ has no department data');
    expect(
      warnings.some(
        (w) => w.startsWith(`department ${france.departments[0].code} `) && w.includes('not in the outline'),
      ),
    ).toBe(true);
  });
});

describe('validateCountry on missing translations', () => {
  const errorsOf = (mutate: (c: Country) => void) => {
    const c = structuredClone(france);
    mutate(c);
    return validateCountry(c).errors;
  };

  it('flags a country without copy for a supported language', () => {
    const errors = errorsOf((c) => delete (c.copy as Partial<Country['copy']>).be);
    expect(errors.some((e) => e.startsWith('country[0].copy.be'))).toBe(true);
  });

  it('flags a set without a label or tip in one language', () => {
    const errors = errorsOf((c) => {
      delete c.copy.be.setLabels.riv;
      delete c.copy.be.tips.riv;
    });
    expect(errors).toContain('set riv has no label in copy.be.setLabels');
    expect(errors).toContain('set riv has no tip in copy.be.tips');
  });

  it('flags data text missing in a non-source language', () => {
    const errors = errorsOf((c) => {
      delete c.copy.be.data!.phoneZones!['04'];
      delete c.copy.be.data!.namePatterns!.p3;
      delete c.copy.be.data!.rivers!.r7;
    });
    expect(errors).toContain('phone zone 04 has no be text in copy.be.data.phoneZones');
    expect(errors).toContain('name pattern p3 has no be text in copy.be.data.namePatterns');
    expect(errors).toContain('river r7 has no be text in copy.be.data.rivers');
  });

  it('flags translations of ids that do not exist', () => {
    const errors = errorsOf((c) => (c.copy.be.data!.rivers!.r99 = { flowsInto: 'мора' }));
    expect(errors).toContain('copy.be.data.rivers translates unknown river r99');
  });

  it('flags a plate label present in one language only', () => {
    const errors = errorsOf((c) => delete c.copy.be.plateLabel);
    expect(errors).toContain('copy.be.plateLabel must be set exactly when copy.en.plateLabel is');
  });

  it('flags a locator without an area in one language, or an area that differs from the locator’s', () => {
    expect(errorsOf((c) => delete c.copy.be.area)).toContain('copy.be.area is required when the country has a locator');
    expect(errorsOf((c) => (c.copy.en.area = 'Asia'))).toContain(
      'copy.en.area "Asia" differs from locator.json area "Europe"',
    );
    expect(errorsOf((c) => delete c.locator)).toContain('copy.en.area is set but the country has no locator');
    expect(errorsOf((c) => (c.locator!.viewBox = '640 480')).some((e) => e.startsWith('locator[0].viewBox'))).toBe(true);
  });

  /** France with one successor unit made of all its departments, labelled in every language. */
  const withSuccessors = (c = clone()) => {
    c.successors = [{ key: 's-all', name: 'Lâm Đồng', capital: 'Đà Lạt', hue: 0, codes: c.departments.map((d) => d.code) }];
    for (const lang of ['en', 'be', 'ru'] as const) {
      c.copy[lang].successorLabel = 'Since 2025, part of';
      c.copy[lang].successorTerm = { one: 'Province (since 2025)', many: 'Provinces (since 2025)' };
    }
    return c;
  };

  it('accepts successors with their label and term in every language', () => {
    const { errors, warnings } = validateCountry(withSuccessors());
    expect(errors).toEqual([]);
    expect(warnings.filter((w) => w.includes('successor'))).toEqual([]);
  });

  it('flags a successor label or term without successors, or missing in one language', () => {
    const c = clone();
    c.copy.en.successorLabel = 'Since 2025, part of';
    expect(validateCountry(c).errors).toContain('copy.en.successorLabel is set but the country has no successors');
    const d = withSuccessors();
    delete d.copy.be.successorTerm;
    expect(validateCountry(d).errors).toContain('copy.be.successorTerm is required when the country has successors');
  });

  it('flags successors that do not partition the departments', () => {
    const c = withSuccessors();
    const [first, ...rest] = c.departments.map((d) => d.code);
    c.successors = [
      { key: 's-a', name: 'A', capital: 'A', hue: 0, codes: rest },
      { key: 's-b', name: 'B', capital: 'B', hue: 90, codes: [rest[0], 'XX'] },
    ];
    const { errors } = validateCountry(c);
    expect(errors).toContain(`department ${first} (${c.departments[0].name}) is in no successor`);
    expect(errors).toContain('successor s-b lists unknown department XX');
    expect(errors.some((e) => e.includes('is in several successors: s-a, s-b'))).toBe(true);
  });

  it('flags a successor key that is a department code or a region key', () => {
    const c = withSuccessors();
    c.successors![0].key = c.departments[0].code;
    expect(validateCountry(c).errors).toContain(`successor key ${c.departments[0].code} is also a department code`);
    const d = withSuccessors();
    d.successors![0].key = d.regions![0].key;
    expect(validateCountry(d).errors).toContain(`successor key ${d.regions![0].key} is also a region key`);
  });

  it('flags the successors set offered without successors', () => {
    const c = clone();
    c.sets = [...c.sets, 'suc'];
    for (const lang of ['en', 'be', 'ru'] as const) {
      c.copy[lang].setLabels.suc = 'Since 2025';
      c.copy[lang].tips.suc = 'Tip.';
    }
    expect(validateCountry(c).errors).toContain('set suc is offered but has no data');
  });

  it('flags a relief layer baked at another latitude, or one that does not cover the map', () => {
    expect(errorsOf((c) => (c.relief!.refLat = 40))).toContain(
      'relief.refLat 40 differs from projectionRefLat 46.5 (rebuild: npm run build:relief)',
    );
    expect(errorsOf((c) => (c.relief!.bounds = [0, -60, 1, -59]))).toContain(
      'relief.bounds do not cover the map (rebuild: npm run build:relief)',
    );
    expect(errorsOf((c) => (c.relief!.bounds = [1, 0, 0, 1])).some((e) => e.startsWith('relief[0].bounds'))).toBe(true);
    expect(errorsOf((c) => delete c.relief)).toEqual([]);
  });
});

describe('schemas', () => {
  it('requires course points to be [lat, lon] tuples', () => {
    const river = { id: 'r', name: 'R', lengthKm: 10, flowsInto: 'sea', towns: [] };
    expect(
      RiverSchema.safeParse({
        ...river,
        course: [
          [1, 2],
          [3, 4],
        ],
      }).success,
    ).toBe(true);
    expect(
      RiverSchema.safeParse({
        ...river,
        course: [
          [1, 2, 3],
          [3, 4],
        ],
      }).success,
    ).toBe(false);
  });
});

describe('validateCountry landscape', () => {
  const evidence = () => [
    { url: 'https://example.org/a', checked: '2026-12-11' },
    { url: 'https://example.org/b', checked: '2026-12-11' },
  ];
  const square = (lat0: number, lon0: number): [number, number][][][] => [
    [
      [
        [lat0, lon0],
        [lat0, lon0 + 10],
        [lat0 + 10, lon0 + 10],
        [lat0 + 10, lon0],
        [lat0, lon0],
      ],
    ],
  ];
  const zone = (id: string, lon0: number): LandZone => ({
    id,
    name: id,
    cues: 'cues',
    exceptions: 'exceptions',
    hue: 40,
    pattern: 'dots',
    polygons: square(0, lon0),
    labelAt: [5, lon0 + 5],
    alt: `alt ${id}`,
    photos: [
      {
        file: `${id}.jpg`,
        author: 'Ann',
        licence: 'CC BY-SA 4.0',
        licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      },
    ],
    confidence: 'high',
    evidence: evidence(),
  });
  const example = (id: string, zoneId: string, lon: number): LandExample => ({
    id,
    name: id,
    lat: 5,
    lon,
    zone: zoneId,
    why: 'why',
    evidence: evidence(),
  });

  const valid = (): Country => {
    const c = clone();
    c.sets.push('land');
    c.landscape = {
      zones: [zone('aa', 0), zone('bb', 10), zone('cc', 20)],
      examples: [example('ex-a', 'aa', 5), example('ex-b', 'bb', 15), example('ex-c', 'cc', 25)],
    };
    for (const lang of LANGS) {
      const copy = c.copy[lang];
      copy.setLabels.land = 'Landscape';
      copy.tips.land = 'Tip';
      if (lang === SOURCE_LANG) continue;
      copy.data = {
        ...copy.data,
        landZones: Object.fromEntries(['aa', 'bb', 'cc'].map((id) => [id, { name: id, cues: 'c', exceptions: 'e', alt: 'a' }])),
        landExamples: Object.fromEntries(['ex-a', 'ex-b', 'ex-c'].map((id) => [id, { why: 'w' }])),
      };
    }
    return c;
  };
  const errorsOf = (mutate: (c: Country) => void) => {
    const c = valid();
    mutate(c);
    return validateCountry(c).errors;
  };

  it('accepts a valid landscape', () => {
    expect(validateCountry(valid()).errors).toEqual([]);
  });

  it('flags an unclosed ring', () => {
    const errors = errorsOf((c) => c.landscape!.zones[0].polygons[0][0].pop());
    expect(errors.some((e) => e.includes('landscape.zones.0.polygons'))).toBe(true);
  });

  it('flags a duplicate zone id', () => {
    expect(errorsOf((c) => (c.landscape!.zones[1].id = 'aa'))).toContain('duplicate landscape zone id "aa"');
  });

  it('flags an example outside its zone', () => {
    expect(errorsOf((c) => (c.landscape!.examples[0].lon = 15))).toContain(
      'landscape example ex-a is outside its zone aa',
    );
  });

  it('flags an example inside two zones', () => {
    const errors = errorsOf((c) => c.landscape!.zones.push(zone('dd', 0)));
    expect(errors.some((e) => e.includes('landscape example ex-a is in several zones'))).toBe(true);
  });

  it('flags a zone without photos', () => {
    const errors = errorsOf((c) => (c.landscape!.zones[0].photos = []));
    expect(errors.some((e) => e.includes('landscape.zones.0.photos'))).toBe(true);
  });

  it('flags a zone photo with a bad licence', () => {
    const errors = errorsOf((c) => (c.landscape!.zones[0].photos[0].licence = 'All rights reserved'));
    expect(errors.some((e) => e.includes('landscape.zones.0.photos.0.licence'))).toBe(true);
  });

  it('flags a missing alt translation of a zone', () => {
    const errors = errorsOf((c) => delete (c.copy.be.data!.landZones!.aa as { alt?: string }).alt);
    expect(errors.some((e) => e.includes('landZones.aa.alt'))).toBe(true);
  });

  it('flags a zone with one evidence only', () => {
    const errors = errorsOf((c) => c.landscape!.zones[0].evidence.pop());
    expect(errors.some((e) => e.includes('landscape.zones.0.evidence'))).toBe(true);
  });

  it('flags land in sets without a landscape', () => {
    expect(errorsOf((c) => delete c.landscape)).toContain('set land is offered but the country has no landscape');
  });

  it('flags a landscape without the land set', () => {
    expect(errorsOf((c) => (c.sets = c.sets.filter((s) => s !== 'land')))).toContain(
      'landscape is set but sets does not include land',
    );
  });

  it('flags a missing be translation of a zone', () => {
    expect(errorsOf((c) => delete c.copy.be.data!.landZones!.aa)).toContain(
      'landscape zone aa has no be text in copy.be.data.landZones',
    );
  });

  it('flags a missing land tip', () => {
    expect(errorsOf((c) => delete c.copy.en.tips.land)).toContain('set land has no tip in copy.en.tips');
  });
});

describe('validateCountry: visual cues', () => {
  const withCues = async () => {
    const { indonesia } = await import('../../../data/indonesia');
    return structuredClone(indonesia);
  };

  it('accepts Indonesia’s cues', async () => {
    expect(validateCountry(await withCues()).errors).toEqual([]);
  });

  it('rejects unknown provinces, overlap of core and also, and missing translations', async () => {
    const c = await withCues();
    const cue = c.cues![0];
    cue.core = [...cue.core, 'XX'];
    cue.also = [...cue.also, cue.core[0]];
    delete c.copy.be.data!.cues![cue.id];
    const { errors } = validateCountry(c);
    expect(errors).toContain(`cue ${cue.id} has unknown department XX`);
    expect(errors).toContain(`cue ${cue.id} lists ${cue.core[0]} in both core and also`);
    expect(errors).toContain(`cue ${cue.id} has no be text in copy.be.data.cues`);
  });

  it('requires at least one photo per cue', async () => {
    const c = await withCues();
    c.cues![2].photos = [];
    delete c.cues![2].streetView;
    expect(validateCountry(c).errors.some((e) => e.startsWith('cues[2].photos'))).toBe(true);
  });

  it('accepts a cue with a Street View spot instead of a photo, Learn-only', async () => {
    const c = await withCues();
    const cue = c.cues![2];
    cue.photos = [];
    cue.streetView = { pano: 'Y3OxnHtolcZEjYrVlg-RgA', lat: -16.7, lon: -49.27, heading: 1, pitch: 3, fov: 15 };
    cue.confidence = 'M';
    expect(validateCountry(c).errors).toEqual([]);
    cue.confidence = 'H';
    expect(validateCountry(c).errors.some((e) => e.startsWith('cues[2].confidence'))).toBe(true);
  });

  it('rejects a user’s photo sphere and a camera out of range', async () => {
    const c = await withCues();
    c.cues![0].streetView = { pano: 'CIHM0ogKEICAgICX74GNKw', lat: 0, lon: 110, heading: 360, pitch: 0, fov: 5 };
    const { errors } = validateCountry(c);
    for (const field of ['pano', 'heading', 'fov']) expect(errors.some((e) => e.startsWith(`cues[0].streetView.${field}`))).toBe(true);
  });

  it('rejects photo licences outside the policy and CC licences without a link', async () => {
    const c = await withCues();
    c.cues![0].photos = [
      { file: 'A.jpg', author: 'X', licence: 'CC BY-NC-ND 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0' },
      { file: 'B.jpg', author: 'X', licence: 'CC BY 4.0' },
    ];
    c.cues![1].photos = [{ file: 'File:C.jpg', author: 'X', licence: 'CC0' }];
    const { errors } = validateCountry(c);
    expect(errors.some((e) => e.startsWith('cues[0].photos.0.licence'))).toBe(true);
    expect(errors.some((e) => e.includes('a CC BY licence needs licenceUrl'))).toBe(true);
    expect(errors.some((e) => e.startsWith('cues[1].photos.0.file'))).toBe(true);
  });

  it('accepts ported CC licences with a jurisdiction suffix', async () => {
    const c = await withCues();
    c.cues![0].photos = [
      { file: 'A.jpg', author: 'X', licence: 'CC BY 3.0 au', licenceUrl: 'https://creativecommons.org/licenses/by/3.0/au/deed.en' },
      { file: 'B.jpg', author: 'X', licence: 'CC BY-SA 2.5 au', licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.5/au/deed.en' },
    ];
    c.cues![1].photos = [{ file: 'C.jpg', author: 'X', licence: 'CC BY 4.0 au', licenceUrl: 'https://creativecommons.org/licenses/by/4.0' }];
    const { errors } = validateCountry(c);
    expect(errors.some((e) => e.startsWith('cues[0].photos'))).toBe(false);
    expect(errors.some((e) => e.startsWith('cues[1].photos.0.licence'))).toBe(true);
  });
});

describe('validateCountry: scripts', () => {
  const withScripts = async () => {
    const { india } = await import('../../../data/india');
    return structuredClone(india);
  };

  it('accepts India’s scripts', async () => {
    expect(validateCountry(await withScripts()).errors).toEqual([]);
  });

  it('rejects a line in the wrong script, unknown states, overlap and mismatched meanings', async () => {
    const c = await withScripts();
    const [hindi, marathi] = c.scripts!;
    hindi.samples[0] = { ...hindi.samples[0], text: 'ਸਰਕਾਰੀ ਸਕੂਲ' };
    hindi.core = [...hindi.core, 'XX'];
    marathi.also = [...marathi.also, 'MH'];
    c.copy.ru.data!.scripts!.marathi.meanings.pop();
    const { errors } = validateCountry(c);
    expect(errors).toContain('script hindi sample 1 is not written in the script of hi');
    expect(errors).toContain('script hindi has unknown department XX');
    expect(errors).toContain('script marathi lists MH in both core and also');
    expect(errors).toContain('copy.ru.data.scripts.marathi has 2 meanings for 3 samples');
  });

  it('requires 2–3 samples and a known language', async () => {
    const c = await withScripts();
    c.scripts![0].samples = c.scripts![0].samples.slice(0, 1);
    c.scripts![1].samples[0] = { ...c.scripts![1].samples[0], lang: 'xx' };
    const { errors } = validateCountry(c);
    expect(errors.some((e) => e.startsWith('scripts[0].samples'))).toBe(true);
    expect(errors.some((e) => e.startsWith('scripts[1].samples.0.lang'))).toBe(true);
  });

  it('needs a translation per script in every language', async () => {
    const c = await withScripts();
    delete c.copy.be.data!.scripts!.tamil;
    expect(validateCountry(c).errors).toContain('script tamil has no be text in copy.be.data.scripts');
  });
});

describe('validateCountry meta', () => {
  const photo = { file: 'A.jpg', author: 'Me', licence: 'CC0' };
  const item = (id: string, over: Partial<MetaItem> = {}): MetaItem => ({
    id,
    category: 'bollards',
    name: `Item ${id}`,
    look: 'Look.',
    alt: 'Alt.',
    core: ['FRA'],
    also: [],
    confidence: 'H',
    photos: [photo],
    ...over,
  });
  const withMeta = (items: MetaItem[]): Country => {
    const c = structuredClone(world);
    c.meta = items;
    for (const lang of LANGS) {
      if (lang === SOURCE_LANG) continue;
      c.copy[lang].data!.meta = Object.fromEntries(items.map((m) => [m.id, { name: m.name, look: m.look, alt: m.alt }]));
    }
    return c;
  };

  it('accepts a valid item and warns about thin coverage', () => {
    const { errors, warnings } = validateCountry(withMeta([item('a')]));
    expect(errors).toEqual([]);
    expect(warnings).toContain('DEU: little listed yet');
    expect(warnings).toContain('set meta has fewer than 4 H items: Practice will have little to ask');
  });

  it('accepts an item with a Street View spot instead of a photo, Learn-only', () => {
    const streetView = { pano: 'zt2BTeL6CrKgwZfZS-eLWQ', lat: 18.95, lon: 105.48, heading: 62, pitch: -8, fov: 35 };
    expect(validateCountry(withMeta([item('a', { photos: [], confidence: 'M', streetView })])).errors).toEqual([]);
    const drilled = validateCountry(withMeta([item('a', { photos: [], streetView })])).errors;
    expect(drilled.some((e) => e.startsWith('meta[0].confidence'))).toBe(true);
    const nothing = validateCountry(withMeta([item('a', { photos: [], confidence: 'M' })])).errors;
    expect(nothing.some((e) => e.startsWith('meta[0].photos'))).toBe(true);
  });

  it('flags a bad category and core overlapping also', () => {
    const bad = withMeta([item('a', { category: 'cars' as MetaItem['category'] })]);
    expect(validateCountry(bad).errors.some((e) => e.startsWith('meta[0].category'))).toBe(true);
    const both = withMeta([item('a', { core: ['FRA'], also: ['FRA'] })]);
    expect(validateCountry(both).errors).toContain('meta item a lists FRA in both core and also');
  });

  it('flags an unknown department and a missing translation', () => {
    expect(validateCountry(withMeta([item('a', { core: ['XXX'] })])).errors).toContain('meta item a has unknown department XXX');
    const c = withMeta([item('a')]);
    delete c.copy.be.data!.meta!.a;
    expect(validateCountry(c).errors).toContain('meta item a has no be text in copy.be.data.meta');
  });

  it('needs data exactly when the set is offered', () => {
    expect(validateCountry(withMeta([])).errors).toContain('set meta is offered but has no data');
    const c = withMeta([item('a')]);
    c.sets = ['dep'];
    expect(validateCountry(c).errors).toContain('meta data is given but sets does not include meta');
  });
});
