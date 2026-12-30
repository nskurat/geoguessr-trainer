import type { CountryCopy } from '../../types/geo';

/*
 * The United States' interface text in Belarusian (official orthography). State, region and town names stay as
 * in the data; only country names and descriptive words are translated. Terms: src/i18n/README.md.
 */
export const copyBe: CountryCopy = {
  countryName: 'ЗША',
  area: 'Паўночная Амерыка',
  subtitle: 'Штаты, гарады, рэкі і тэлефонныя коды: вывучыце іх, а потым трэніруйцеся, пакуль не запомніце.',
  setLabels: {
    dep: 'Штаты',
    city: 'Гарады',
    riv: 'Рэкі',
    tel: 'Тэлефонныя коды',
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
    dep: 'Глядзіце на двухлітарны код пасля назвы горада («Austin, TX») на грузавіках, шыльдах крам і білбордах: вывучайце коды разам з картай. Лягчэй за ўсё зблытаць коды на M і на A: MS — Mississippi, MO — Missouri, MI — Michigan, MN — Minnesota, MA — Massachusetts, MD — Maryland, ME — Maine, MT — Montana; AL — Alabama, AR — Arkansas, AZ — Arizona. У кожнага штата свой шчыток з нумарам дарогі штата, і на некаторых намаляваны контур або сімвал штата. Кода штата няма? Паглядзіце на нумар тэлефона: ім прысвечаны раздзел «Тэлефонныя коды». Бярыце па адным рэгіёне з фільтрам «Тэрыторыя». Аляскі і Гаваяў на гэтай карце няма: у Аляскі код AK і тэлефонны код 907, у Гаваяў — HI і 808.',
    city: 'На зялёных знаках пішуць назвы наступных гарадоў, але многія назвы паўтараюцца: Portland, Springfield, Columbia, Charleston і Jackson ёсць у некалькіх штатах, таму шукайце і код штата. Нумар дарогі паказвае паласу краіны. Interstate (чырвона-сіні шчыток): цотныя нумары ідуць з захаду на ўсход і растуць з поўдня (I-10) на поўнач (I-90), няцотныя ідуць з поўдня на поўнач і растуць ад заходняга ўзбярэжжа (I-5) да ўсходняга (I-95). У дарог US (белы шчыток) усё наадварот: US 1 ідзе ўздоўж Атлантычнага акіяна, US 101 — уздоўж Ціхага, US 2 — уздоўж мяжы з Канадай. Бываюць выключэнні. Дапамагае і ландшафт: Вялікія раўніны пасярэдзіне роўныя, і дрэў там мала, высокія горы — на захадзе, а ніжэйшыя лясістыя Апалачы — на ўсходзе; высокія кактусы сагуара — гэта поўдзень Arizona, іспанскі мох на дрэвах — Глыбокі Поўдзень. Каб убачыць горы, уключыце «Рэльеф» у рэжыме «Вывучэнне».',
    riv: 'Па гэтых 14 рэках праходзяць межы штатаў, таму рака падказвае адразу два штаты. Шукайце яе назву на знаку каля вялікага моста: на другім беразе часта ўжо іншы штат. На захад ад Mississippi ляжаць Minnesota, Iowa, Missouri, Arkansas і Louisiana. На поўнач ад Ohio — Ohio, Indiana і Illinois, на поўдзень — West Virginia і Kentucky. Missouri цячэ паміж Nebraska і Iowa, потым паміж Kansas і Missouri. На захадзе Colorado аддзяляе Arizona ад Nevada і California, Columbia — Washington ад Oregon, Snake — Idaho ад Oregon. На поўдні Rio Grande — мяжа з Мексікай, Red River аддзяляе Texas ад Oklahoma, Sabine — Texas ад Louisiana, Chattahoochee — Georgia ад Alabama, Savannah — Georgia ад South Carolina. На ўсходзе Potomac аддзяляе Maryland ад Virginia, Delaware — Pennsylvania ад New Jersey, Connecticut — Vermont ад New Hampshire. Кожная рака служыць мяжой толькі на частцы свайго шляху. Вывучайце раку з фільтрам «Рака», дзе яе гарады ідуць ад вытоку да вусця, потым выберыце «Размясціць гарады».',
    tel: 'Тэлефонны код — гэта першыя тры лічбы нумара, часта ў дужках: (512) 555-0123 — гэта Texas. Яго пішуць на шыльдах крам, фургонах і білбордах, і кожны код належыць аднаму штату. Першая лічба нічога не значыць: 201 — New Jersey, 205 — Alabama. Пачніце з адзінаццаці кодаў, якія ахопліваюць цэлы штат або D.C.: 207 — Maine, 603 — New Hampshire, 802 — Vermont, 401 — Rhode Island, 302 — Delaware, 202 — Washington, D.C., 406 — Montana, 307 — Wyoming, 701 — North Dakota, 605 — South Dakota, 208 — Idaho. Потым бярыце па адным рэгіёне з фільтрам «Тэрыторыя» і вучыце код разам з горадам: 214 — Dallas, 305 — Miami, 702 — Las Vegas. Texas (24 коды) і California (30) вартыя асобнага раўнда. Не зважайце на 800, 833, 844, 855, 866, 877 і 888: гэта бясплатныя нумары, яны працуюць усюды. Тут 281 код, якія дзейнічалі да 2010 года; навейшыя дадалі паверх старых, і на шыльдах яны рэдкія. Каб убачыць коды малых штатаў, наблізьце карту.',
  },
  credits:
    'Контуры штатаў, рэчышчы (некаторыя апошнія ўчасткі намаляваныя ўручную), карта размяшчэння і рэльеф: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (грамадскі набытак); Аляска і Гаваі не паказаныя. Каардынаты гарадоў: <a href="https://www.geonames.org/">GeoNames</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Даныя сабраныя для вучобы (гл. RESEARCH.md у рэпазіторыі); каардынаты прыблізныя, а не для геадэзіі.',
  data: {
    rivers: {
      r0: { flowsInto: 'праліў Лонг-Айленд' },
      r1: { flowsInto: 'заліў Дэлавэр' },
      r2: { flowsInto: 'Чэсапікскі заліў' },
      r3: { flowsInto: 'Атлантычны акіян ніжэй за Savannah' },
      r4: { flowsInto: 'раку Apalachicola, якая цячэ далей у Мексіканскі заліў' },
      r5: { flowsInto: 'Мексіканскі заліў ніжэй за New Orleans' },
      r6: { flowsInto: 'Mississippi каля Cairo' },
      r7: { flowsInto: 'Mississippi вышэй за St. Louis' },
      r8: { flowsInto: 'раку Atchafalaya ў штаце Louisiana' },
      r9: { flowsInto: 'Sabine Lake каля Мексіканскага заліва' },
      r10: { flowsInto: 'Мексіканскі заліў ніжэй за Brownsville' },
      r11: { flowsInto: 'Каліфарнійскі заліў у Мексіцы' },
      r12: { flowsInto: 'Columbia каля Pasco' },
      r13: { flowsInto: 'Ціхі акіян каля Astoria' },
    },
  },
};
