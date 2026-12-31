import { countNames, fold, labelMatcher, pathRings } from '../../../../../scripts/lib/nameCount';

describe('labelMatcher', () => {
  it('"Ci-" takes joined and separate names, "Long …" only a separate word, "-ice" an ending', () => {
    expect(labelMatcher('Blang-')('Blangpidie')).toBe(true);
    expect(labelMatcher('Blang-')('Blang Ara')).toBe(true);
    expect(labelMatcher('Banjar …')('Banjar Ubud')).toBe(true);
    expect(labelMatcher('Banjar …')('Banjarmasin')).toBe(false);
    expect(labelMatcher('-ice, -owice')('Katowice')).toBe(true);
    expect(labelMatcher('Ci-')('Bekasi')).toBe(false);
  });

  it('takes several parts, ignores a note and accents', () => {
    const m = labelMatcher('Plei-, Đắk … (Bahnar)');
    expect([m('Pleiku'), m('Đắk Tô'), m('Dak To'), m('Kon Tum')]).toEqual([true, true, true, false]);
    expect(fold('Łódź Đắk')).toBe('lodz dak');
  });

  it('refuses a label that does not say where the part stands', () => {
    expect(() => labelMatcher('Ci')).toThrow(/Ci-/i);
  });
});

describe('pathRings', () => {
  it('reads absolute and relative commands and several rings', () => {
    expect(pathRings('M0,0h10v10H0zm20,0l5,0 0,5z')).toEqual([
      [[0, 0], [10, 0], [10, 10], [0, 10]],
      [[20, 0], [25, 0], [25, 5]],
    ]);
  });
});

describe('countNames', () => {
  it('gives the share inside, both rates and the outliers', () => {
    const places = [
      { name: 'Cimahi', unit: 'JB' },
      { name: 'Bandung', unit: 'JB' },
      { name: 'Cilacap', unit: 'JT' },
      ...Array.from({ length: 9 }, (_, i) => ({ name: `Solo ${i}`, unit: 'JT' })),
    ];
    expect(countNames(places, labelMatcher('Ci-'), ['JB'])).toEqual({
      total: 2,
      inside: 1,
      rateIn: 500,
      rateOut: 100,
      outside: [{ unit: 'JT', count: 1, rate: 100 }],
    });
  });
});
