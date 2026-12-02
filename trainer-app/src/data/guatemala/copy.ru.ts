import type { CountryCopy } from '../../types/geo';

/*
 * Guatemala's interface text in Russian. Place names stay in their official Spanish
 * form, as on the map and on signs; only the country name, seas and descriptive words
 * are translated.
 */

const caribbean = 'Карибское море';

export const copyRu: CountryCopy = {
  countryName: 'Гватемала',
  area: 'Центральная Америка',
  subtitle: 'Департаменты, города и реки: изучите их, а потом тренируйтесь, пока не запомните.',
  setLabels: {
    dep: 'Департаменты',
    city: 'Города',
    riv: 'Реки',
  },
  regionTerm: {
    one: 'Макрорегион',
    many: 'Макрорегионы',
    counted: { one: 'макрорегион', few: 'макрорегиона', many: 'макрорегионов', other: 'макрорегиона' },
  },
  departmentTerm: {
    one: 'Департамент',
    many: 'Департаменты',
    counted: { one: 'департамент', few: 'департамента', many: 'департаментов', other: 'департамента' },
  },
  seatLabel: 'Столица',
  allAreas: 'Вся Гватемала',
  phoneHint: '',
  tips: {
    dep: 'Изучайте по одному макрорегиону с фильтром «Территория», потом переключитесь на «Вся Гватемала». Шесть макрорегионов — учебная группировка по ландшафту, а не официальная: Altiplano occidental (западное нагорье), Altiplano central (столичная область, Antigua и Chimaltenango), Costa Sur (тихоокеанское побережье), Oriente (сухой восток), Verapaces e Izabal (облачный лес и карибское побережье) и Petén (северные джунгли). Привязывайте каждый департамент к его столице и ландшафту: вулканы и деревни майя в нагорье, сахарный тростник и масличная пальма на побережье, сухие холмы на востоке. Несколько подсказок по названиям: -tenango (Huehuetenango, Quetzaltenango, Chimaltenango) — окончание нагорья, названия на Xe- и Chi- тяготеют к нагорью, а названия на El, La и Los — к востоку и юго-востоку (Santa Rosa, Jutiapa, Jalapa, El Progreso).',
    city: 'Сначала изучайте города вдоль главных шоссе: CA-1 через западное нагорье, CA-2 вдоль Тихого океана, CA-9 вниз по долине Motagua к Карибскому морю и CA-13 дальше в Petén. С фильтром «Территория» изучайте города одного макрорегиона; названия меньших городов появляются при увеличении. Названия — официальные испанские: Quetzaltenango в обиходе называют «Xela», а город Fronteras на указателях называется Río Dulce.',
    riv: 'Изучайте каждую реку с фильтром «Река», который перечисляет её города от истока до устья, потом выберите «Разместить города». Долина Motagua — это дорога к Карибскому морю (CA-9), Polochic питает озеро Izabal, Río Dulce — это мост по дороге в Petén, а Usumacinta, нижний отрезок Chixoy и Paz — границы с Мексикой и Сальвадором.',
  },
  credits:
    'Контуры департаментов и русла рек: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние). Координаты населённых пунктов: <a href="https://www.geonames.org/">GeoNames</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Макрорегионы — наша собственная группировка по ландшафту. Города и реки собраны для учёбы (см. RESEARCH.md в репозитории); координаты и русла приблизительны, а не для геодезии.',
  data: {
    rivers: {
      r0: { flowsInto: `${caribbean} у границы с Гондурасом` },
      r1: { flowsInto: 'озеро Izabal' },
      r2: { flowsInto: `${caribbean} (Bahía de Amatique) у Livingston` },
      r3: { flowsInto: 'Usumacinta, которая образуется при слиянии с Pasión' },
      r4: { flowsInto: 'Usumacinta, которая образуется при слиянии с Chixoy' },
      r5: { flowsInto: 'Мексиканский залив (через Мексику)' },
      r6: { flowsInto: 'Тихий океан' },
    },
  },
};
