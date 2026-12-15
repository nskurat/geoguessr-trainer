import type { CountryCopy } from '../../types/geo';

/*
 * The world page's interface text in Russian. Country names are exonyms and are translated
 * here; item text is translated in `data.meta`. Terms: src/i18n/README.md.
 */
export const copyRu: CountryCopy = {
  countryName: 'Мета стран',
  subtitle:
    'Столбики, столбы, знаки, разметка и ограждения: придорожные детали, по которым страну узнают с одного кадра. Изучите их на карте, а потом тренируйтесь, пока не запомните.',
  setLabels: { meta: 'Мета стран' },
  departmentTerm: {
    one: 'Страна',
    many: 'Страны',
    counted: { one: 'страна', few: 'страны', many: 'стран', other: 'страны' },
  },
  seatLabel: 'Столица',
  allAreas: 'Весь мир',
  tips: {
    meta: 'Каждая деталь здесь — стандарт на дорогах одной страны, иногда двух, поэтому одного взгляда на обочину хватает, чтобы понять, где вы, даже в NMPZ. Выберите категорию, потом фото: на карте заливаются страны, где это стандарт, и штрихуются те, где оно встречается тоже. Наведите на страну или нажмите на неё, чтобы увидеть всё, что для неё есть. Здесь только долговечные придорожные вещи, никогда не машина Google и не камера: они меняются со следующими панорамами.',
  },
  phoneHint: '',
  credits:
    'Контуры стран: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние). Фото: Wikimedia Commons, с авторством рядом с каждым фото.',
  data: {
    departments: {
      FRA: 'Франция',
      DEU: 'Германия',
      POL: 'Польша',
      PER: 'Перу',
      ECU: 'Эквадор',
      GTM: 'Гватемала',
      THA: 'Таиланд',
      VNM: 'Вьетнам',
      IDN: 'Индонезия',
      AUS: 'Австралия',
      IND: 'Индия',
    },
    meta: {},
  },
};
