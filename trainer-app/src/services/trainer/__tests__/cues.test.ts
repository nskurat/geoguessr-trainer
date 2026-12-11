import { describe, expect, it } from 'vitest';
import { indonesia } from '../../../data/indonesia';
import { indexCountry } from '../../country/countryIndex';
import { pickCueChoices } from '../../practice/distractors';
import { cuesIn, drilledCues, nameOf, pool, tipText, zoneOf } from '../items';
import { learnSelection } from '../mapState';
import { ALSO_HATCH, ALSO_HATCH_MUTED, anchorShown, departmentStyle, mix } from '../mapStyle';
import { cueFocus } from '../practice';
import { roundOf, settingsOf, stateOf } from './fixtures';

const id = indexCountry(indonesia, 'en');
const placed = new Set(id.departments.map((d) => d.code));

describe('visual cues: items', () => {
  it('lists a province’s cues, typical ones first', () => {
    const sn = cuesIn(id, 'SN');
    expect(sn.map((c) => c.role)).toEqual(['core', 'core', 'also', 'also']);
    expect(sn.slice(0, 2).map((c) => c.cue.id)).toEqual(['toraja-tongkonan', 'bugis-stilt-house']);
    expect(cuesIn(id, 'MA')).toEqual([]);
  });

  it('learns every cue, drills only high-confidence ones, and needs a photo for “Map → photo”', () => {
    expect(pool(id, settingsOf({ set: 'vis', mode: 'learn' }), placed)).toHaveLength(id.cues.length);
    const find = pool(id, settingsOf({ set: 'vis', mode: 'practice', kind: 'find' }), placed);
    expect(find).toEqual(drilledCues(id).map((c) => c.id));
    expect(find).toContain('gorontalo-corn-hills');
    expect(find).not.toContain('teak-forest');
    const name = pool(id, settingsOf({ set: 'vis', mode: 'practice', kind: 'name' }), placed);
    expect(name).toContain('gorontalo-corn-hills');
    expect(id.cues.every((c) => c.photos.length > 0)).toBe(true);
    expect(name.length).toBeGreaterThanOrEqual(4);
  });

  it('names cues and answers with their core provinces', () => {
    expect(nameOf(id, 'oil-palm')).toBe('Oil palm plantations');
    expect(zoneOf(id, 'toraja-tongkonan')).toEqual(['SN']);
    expect(tipText(id, 'vis', 'MA')).toBe('Maluku');
    expect(tipText(id, 'vis', 'SB')).toContain('Horned gonjong roofs');
  });

  it('is translated, with the anchor’s exonym', () => {
    const be = indexCountry(indonesia, 'be');
    expect(be.cueById['batak-toba-roof'].anchor?.name).toBe('возера Toba');
    expect(be.cueById['toraja-tongkonan'].anchor?.name).toBe('Rantepao');
    expect(be.cueById['oil-palm'].photos).toEqual(id.cueById['oil-palm'].photos);
  });
});

describe('visual cues: map', () => {
  it('fills typical provinces, hatches “seen too”, lightens an anchored cue', () => {
    const s = stateOf(id, { settings: { set: 'vis' }, selected: 'nusa-dry' });
    expect(departmentStyle(s, 'NT').fill).toBe(mix('var(--hl)', 60));
    expect(departmentStyle(s, 'JI').fill).toBe(ALSO_HATCH);
    expect(departmentStyle(s, 'SN').fill).toBe('var(--land)');
    const t = stateOf(id, { settings: { set: 'vis' }, selected: 'toraja-tongkonan' });
    expect(departmentStyle(t, 'SN').fill).toBe(mix('var(--hl)', 35));
    expect(anchorShown(t)?.name).toBe('Rantepao');
  });

  it('shows the first cue when nothing is picked', () => {
    expect(learnSelection(id, settingsOf({ set: 'vis' }), null)).toBe(id.cues[0].id);
  });

  it('reveals the answer after a “Photo → map” question and keeps the map blank before', () => {
    const settings = { set: 'vis' as const, mode: 'practice' as const, kind: 'find' as const };
    const asked = stateOf(id, { settings, round: roundOf(['toraja-tongkonan'], { current: 'toraja-tongkonan' }) });
    expect(departmentStyle(asked, 'SN').fill).toBe('var(--land)');
    expect(anchorShown(asked)).toBeNull();
    const done = stateOf(id, {
      settings,
      round: roundOf(['toraja-tongkonan'], { current: 'toraja-tongkonan', waiting: true, outcome: 0 }),
    });
    expect(departmentStyle(done, 'SN').fill).toBe(mix('var(--ok)', 75));
    expect(departmentStyle(done, 'SR').fill).toBe(ALSO_HATCH_MUTED);
    expect(anchorShown(done)?.name).toBe('Rantepao');
  });

  it('shows the asked province in blue for “Map → photo”', () => {
    const s = stateOf(id, {
      settings: { set: 'vis', mode: 'practice', kind: 'name' },
      round: roundOf(['oil-palm'], { current: 'oil-palm', focus: 'JA' }),
    });
    expect(departmentStyle(s, 'JA').fill).toBe('var(--blue)');
    expect(departmentStyle(s, 'RI').fill).toBe('var(--land)');
  });
});

describe('visual cues: practice', () => {
  it('asks one of the cue’s typical provinces', () => {
    expect(cueFocus(id, 'oil-palm', () => 0)).toBe('RI');
    expect(id.cueById['oil-palm'].core).toContain(cueFocus(id, 'oil-palm', () => 0.99));
  });

  it('offers only photos that cannot also be right there, same category first', () => {
    const cues = id.cues.filter((c) => c.photos.length);
    for (let i = 0; i < 20; i++) {
      const rng = () => ((i * 7919 + 13) % 97) / 97;
      const options = pickCueChoices('toraja-tongkonan', 'SN', cues, rng);
      expect(options).toHaveLength(4);
      expect(new Set(options).size).toBe(4);
      expect(options).toContain('toraja-tongkonan');
      for (const o of options.filter((o) => o !== 'toraja-tongkonan')) {
        const c = id.cueById[o];
        expect(c.core.includes('SN') || c.also.includes('SN')).toBe(false);
        expect(c.category).toBe('houses');
      }
    }
  });
});
