import type { CountryCopy } from '../../types/geo';

/*
 * Guatemala's interface text in Belarusian (official orthography). Place names stay in
 * their official Spanish form, as on the map and on signs; only the country name,
 * seas and descriptive words are translated. Term choices and dictionary checks:
 * src/i18n/README.md.
 */

const caribbean = 'Карыбскае мора';

export const copyBe: CountryCopy = {
  countryName: 'Гватэмала',
  area: 'Цэнтральная Амерыка',
  subtitle: 'Дэпартаменты, гарады і рэкі: вывучыце іх, а потым трэніруйцеся, пакуль не запомніце.',
  setLabels: {
    dep: 'Дэпартаменты',
    city: 'Гарады',
    riv: 'Рэкі',
  },
  regionTerm: {
    one: 'Макрарэгіён',
    many: 'Макрарэгіёны',
    counted: { one: 'макрарэгіён', few: 'макрарэгіёны', many: 'макрарэгіёнаў', other: 'макрарэгіёна' },
  },
  departmentTerm: {
    one: 'Дэпартамент',
    many: 'Дэпартаменты',
    counted: { one: 'дэпартамент', few: 'дэпартаменты', many: 'дэпартаментаў', other: 'дэпартамента' },
  },
  seatLabel: 'Сталіца',
  allAreas: 'Уся Гватэмала',
  phoneHint: '',
  tips: {
    dep: 'Вывучайце па адным макрарэгіёне з фільтрам «Тэрыторыя», потым пераключыцеся на «Уся Гватэмала». Шэсць макрарэгіёнаў — навучальная групоўка паводле ландшафту, а не афіцыйная: Altiplano occidental (заходняе нагор’е), Altiplano central (сталічная вобласць, Antigua і Chimaltenango), Costa Sur (ціхаакіянскае ўзбярэжжа), Oriente (сухі ўсход), Verapaces e Izabal (хмарны лес і карыбскі бок) і Petén (паўночныя джунглі). Прывязвайце кожны дэпартамент да яго сталіцы і ландшафту: вулканы і вёскі майя ў нагор’і, трысняг і алейная пальма на ўзбярэжжы, сухія пагоркі на ўсходзе. Некалькі падказак па назвах: -tenango (Huehuetenango, Quetzaltenango, Chimaltenango) — заканчэнне нагор’я, назвы на Xe- і Chi- цягнуцца да нагор’я, а назвы на El, La і Los — да ўсходу і паўднёвага ўсходу (Santa Rosa, Jutiapa, Jalapa, El Progreso).',
    city: 'Спачатку вывучайце гарады ўздоўж галоўных шашы: CA-1 праз заходняе нагор’е, CA-2 уздоўж Ціхага акіяна, CA-9 уніз па даліне Motagua да Карыбскага мора і CA-13 далей у Petén. З фільтрам «Тэрыторыя» вывучайце гарады аднаго макрарэгіёна; назвы меншых гарадоў з’яўляюцца пры павелічэнні. Назвы — афіцыйныя іспанскія: Quetzaltenango на вуліцы клічуць «Xela», а горад Fronteras на ўказальніках называецца Río Dulce.',
    riv: 'Вывучайце кожную раку з фільтрам «Рака», які пералічвае яе гарады ад вытоку да вусця, потым выберыце «Размясціць гарады». Даліна Motagua — гэта дарога да Карыбскага мора (CA-9), Polochic пітае возера Izabal, Río Dulce — гэта мост па дарозе ў Petén, а Usumacinta, ніжні адрэзак Chixoy і Paz — межы з Мексікай і Сальвадорам.',
  },
  credits:
    'Контуры дэпартаментаў і рэчышчы рэк: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (грамадскі набытак). Каардынаты населеных пунктаў: <a href="https://www.geonames.org/">GeoNames</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Макрарэгіёны — нашая ўласная групоўка паводле ландшафту. Гарады і рэкі сабраныя для вучобы (гл. RESEARCH.md у рэпазіторыі); каардынаты і рэчышчы прыблізныя, а не для геадэзіі.',
  data: {
    rivers: {
      r0: { flowsInto: `${caribbean} каля мяжы з Гандурасам` },
      r1: { flowsInto: 'возера Izabal' },
      r2: { flowsInto: `${caribbean} (Bahía de Amatique) каля Livingston` },
      r3: { flowsInto: 'Usumacinta, які ўтвараецца пры зліцці з Pasión' },
      r4: { flowsInto: 'Usumacinta, які ўтвараецца пры зліцці з Chixoy' },
      r5: { flowsInto: 'Мексіканскі заліў (праз Мексіку)' },
      r6: { flowsInto: 'Ціхі акіян' },
    },
  },
};
