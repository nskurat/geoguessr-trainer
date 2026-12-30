import type { CountryCopy } from '../../types/geo';

/*
 * The United States' interface text in Belarusian (official orthography). State, region and town names stay as
 * in the data; only country names and descriptive words are translated. Terms: src/i18n/README.md.
 */
export const copyBe: CountryCopy = {
  countryName: 'ЗША',
  area: 'Паўночная Амерыка',
  subtitle: 'Штаты і гарады: вывучыце іх, а потым трэніруйцеся, пакуль не запомніце.',
  setLabels: {
    dep: 'Штаты',
    city: 'Гарады',
  },
  regionTerm: {
    one: 'Рэгіён',
    many: 'Рэгіёны',
    counted: { one: 'рэгіён', few: 'рэгіёны', many: 'рэгіёнаў', other: 'рэгіёна' },
  },
  departmentTerm: {
    one: 'Штат',
    many: 'Штаты',
    counted: { one: 'штат', few: 'штаты', many: 'штатаў', other: 'штата' },
  },
  seatLabel: 'Сталіца',
  codeLabel: 'Абрэвіятура',
  allAreas: 'Усе ЗША',
  phoneHint: '',
  tips: {
    dep: 'Глядзіце на двухлітарны код пасля назвы горада («Austin, TX») на грузавіках, шыльдах крам і білбордах: вывучайце коды разам з картай. Лягчэй за ўсё зблытаць коды на M і на A: MS — Mississippi, MO — Missouri, MI — Michigan, MN — Minnesota, MA — Massachusetts, MD — Maryland, ME — Maine, MT — Montana; AL — Alabama, AR — Arkansas, AZ — Arizona. У кожнага штата свой шчыток з нумарам дарогі штата, і на некаторых намаляваны контур або сімвал штата. Тэлефонны код на шыльдзе належыць аднаму штату (512 — Texas), але яго першая лічба нічога не значыць: 201 — New Jersey, 205 — Alabama. Адзінаццаць кодаў ахопліваюць цэлы штат або D.C.: 207 — Maine, 603 — New Hampshire, 802 — Vermont, 401 — Rhode Island, 302 — Delaware, 202 — Washington, D.C., 406 — Montana, 307 — Wyoming, 701 — North Dakota, 605 — South Dakota, 208 — Idaho. Бярыце па адным рэгіёне з фільтрам «Тэрыторыя». Аляскі і Гаваяў на гэтай карце няма: у Аляскі код AK і тэлефонны код 907, у Гаваяў — HI і 808.',
    city: 'На зялёных знаках пішуць назвы наступных гарадоў, але многія назвы паўтараюцца: Portland, Springfield, Columbia, Charleston і Jackson ёсць у некалькіх штатах, таму шукайце і код штата. Нумар дарогі паказвае паласу краіны. Interstate (чырвона-сіні шчыток): цотныя нумары ідуць з захаду на ўсход і растуць з поўдня (I-10) на поўнач (I-90), няцотныя ідуць з поўдня на поўнач і растуць ад заходняга ўзбярэжжа (I-5) да ўсходняга (I-95). У дарог US (белы шчыток) усё наадварот: US 1 ідзе ўздоўж Атлантычнага акіяна, US 101 — уздоўж Ціхага, US 2 — уздоўж мяжы з Канадай. Бываюць выключэнні. Дапамагае і ландшафт: Вялікія раўніны пасярэдзіне роўныя, і дрэў там мала, высокія горы — на захадзе, а ніжэйшыя лясістыя Апалачы — на ўсходзе; высокія кактусы сагуара — гэта поўдзень Arizona, іспанскі мох на дрэвах — Глыбокі Поўдзень. Каб убачыць горы, уключыце «Рэльеф» у рэжыме «Вывучэнне».',
  },
  credits:
    'Контуры штатаў, карта размяшчэння і рэльеф: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (грамадскі набытак); Аляска і Гаваі не паказаныя. Каардынаты гарадоў: <a href="https://www.geonames.org/">GeoNames</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Даныя сабраныя для вучобы (гл. RESEARCH.md у рэпазіторыі); каардынаты прыблізныя, а не для геадэзіі.',
};
