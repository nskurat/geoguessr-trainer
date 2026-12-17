import { describe, expect, it } from 'vitest';
import { DEFAULT_SETTINGS, fitKindToSet, normalizeSettings } from '../settings';

const valid = { regionKeys: ['BRE', 'IDF'], riverIds: ['r0', 'r1'] };
// Without a relief layer `landRelief` is off whatever the default says.
const DEFAULTS = { ...DEFAULT_SETTINGS, landRelief: false };

describe('meta settings', () => {
  it('normalizes cat', () => {
    expect(normalizeSettings({ cat: 'poles' }, valid).cat).toBe('poles');
    expect(normalizeSettings({ cat: 'nope' }, valid).cat).toBe('all');
  });

  it('lets meta ask find and name only', () => {
    const s = { ...DEFAULTS, set: 'meta' as const };
    expect(fitKindToSet({ ...s, kind: 'name' }).kind).toBe('name');
    expect(fitKindToSet({ ...s, kind: 'dot' }).kind).toBe('find');
    expect(fitKindToSet({ ...s, kind: 'town' }).kind).toBe('find');
  });
});

describe('normalizeSettings', () => {
  it('returns the defaults for garbage, null and non-objects', () => {
    for (const raw of [null, undefined, 'x', 42, true, [], {}]) {
      expect(normalizeSettings(raw, valid)).toEqual(DEFAULTS);
    }
  });

  it('returns a new object, not the shared defaults', () => {
    expect(normalizeSettings(null, valid)).not.toBe(DEFAULT_SETTINGS);
  });

  it('keeps valid values', () => {
    const raw = {
      set: 'riv',
      mode: 'practice',
      kind: 'town',
      scope: 'BRE',
      ask: 'mix',
      labels: 'off',
      river: 'r1',
      size: 'all',
      phoneFilter: 'all',
      exact: true,
      cat: 'poles',
      relief: false,
      landRelief: false,
    };
    expect(normalizeSettings(raw, valid)).toEqual(raw);
  });

  it('keeps relief on only when the country has a relief layer', () => {
    expect(normalizeSettings({ relief: true }, { ...valid, relief: true }).relief).toBe(true);
    expect(normalizeSettings({ relief: true }, valid).relief).toBe(false);
    expect(normalizeSettings({ relief: 'yes' }, { ...valid, relief: true }).relief).toBe(false);
  });

  it('defaults landRelief to on, keeps an explicit off, and needs the relief layer', () => {
    const withRelief = { ...valid, relief: true };
    expect(normalizeSettings({}, withRelief).landRelief).toBe(true);
    expect(normalizeSettings({ landRelief: false }, withRelief).landRelief).toBe(false);
    expect(normalizeSettings({ landRelief: true }, valid).landRelief).toBe(false);
    expect(DEFAULT_SETTINGS.landRelief).toBe(true);
  });

  it('keeps valid fields while replacing invalid ones', () => {
    const result = normalizeSettings({ set: 'dep', mode: 'bogus', size: '40' }, valid);
    expect(result).toEqual({ ...DEFAULTS, set: 'dep', size: '40' });
  });

  it('rejects unknown region keys and river ids', () => {
    const result = normalizeSettings({ scope: 'XXX', river: 'r99' }, valid);
    expect(result.scope).toBe('all');
    expect(result.river).toBe('all');
  });

  it('accepts all as scope and river', () => {
    expect(normalizeSettings({ scope: 'all', river: 'all' }, valid)).toMatchObject({
      scope: 'all',
      river: 'all',
    });
  });

  it('normalises a saved area to all when the country has no regions, keeping the rest', () => {
    const noRegions = { regionKeys: [], riverIds: ['r0'], sets: ['dep', 'city', 'riv', 'nom'] as const };
    const result = normalizeSettings({ set: 'city', scope: 'CEN', river: 'r0', size: '40' }, noRegions);
    expect(result).toMatchObject({ set: 'city', scope: 'all', river: 'r0', size: '40' });
  });

  it('falls back to the first offered set when the saved reg set is no longer offered', () => {
    const result = normalizeSettings({ set: 'reg', scope: 'all' }, { ...valid, sets: ['dep', 'city'] });
    expect(result.set).toBe('dep');
  });

  it('keeps a saved area when the regions are an Area filter only (no reg set)', () => {
    const result = normalizeSettings({ set: 'dep', scope: 'BRE' }, { ...valid, sets: ['dep', 'city'] });
    expect(result).toMatchObject({ set: 'dep', scope: 'BRE' });
  });

  it('rejects unknown enum values and wrong types', () => {
    const result = normalizeSettings(
      { set: 'zzz', mode: 1, kind: null, ask: 'x', labels: {}, size: 20, phoneFilter: 'none' },
      valid,
    );
    expect(result).toEqual(DEFAULTS);
  });
});

describe('fitKindToSet', () => {
  const base = { ...DEFAULT_SETTINGS };

  it('keeps kinds the set offers, returning the same object', () => {
    for (const [set, kind] of [
      ['riv', 'town'],
      ['nom', 'town'],
      ['city', 'dot'],
      ['dep', 'name'],
      ['reg', 'find'],
    ] as const) {
      const s = { ...base, set, kind };
      expect(fitKindToSet(s)).toBe(s);
    }
  });

  it('falls back to find for towns outside rivers and place names, and dots outside cities', () => {
    expect(fitKindToSet({ ...base, set: 'dep', kind: 'town' }).kind).toBe('find');
    expect(fitKindToSet({ ...base, set: 'city', kind: 'town' }).kind).toBe('find');
    expect(fitKindToSet({ ...base, set: 'riv', kind: 'dot' }).kind).toBe('find');
    expect(fitKindToSet({ ...base, set: 'tel', kind: 'dot' }).kind).toBe('find');
  });
});
