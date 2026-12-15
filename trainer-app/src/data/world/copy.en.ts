import type { CountryCopy } from '../../types/geo';

/*
 * The world page's interface text in English, the source language (docs/specs/country-meta.md).
 * Its "departments" are the trainer's countries, by ISO_A3 code; their names are exonyms, so the
 * other languages translate them in `data.departments`. Item text is in `meta.json`.
 */
export const copyEn: CountryCopy = {
  countryName: 'Country meta',
  subtitle:
    'Bollards, utility poles, signs, road lines and barriers: the roadside designs that tell each country apart from one still view. Learn them on the map, then drill until you know them.',
  setLabels: { meta: 'Country meta' },
  departmentTerm: { one: 'Country', many: 'Countries' },
  seatLabel: 'Capital',
  allAreas: 'The whole world',
  tips: {
    meta: 'Each design here is the standard along the roads of one country, sometimes two, so one look at the verge tells you where you are, even in NMPZ. Pick a category, then a photo: the map fills the countries where it is standard and hatches those where it is seen too. Point at or tap a country to see everything listed for it. Only lasting roadside furniture is here, never the Google car or the camera: they change with the next coverage.',
  },
  phoneHint: '',
  credits:
    'Country outlines: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (public domain). Photos: Wikimedia Commons, credited beside each photo.',
};
