import type { CountryCopy } from '../../types/geo';

/*
 * The United States' interface text in Russian. State, region and town names stay as in the data; only country
 * names and descriptive words are translated.
 */
export const copyRu: CountryCopy = {
  countryName: 'США',
  area: 'Северная Америка',
  subtitle: 'Штаты, города, реки и телефонные коды: изучите их, а потом тренируйтесь, пока не запомните.',
  setLabels: {
    dep: 'Штаты',
    city: 'Города',
    riv: 'Реки',
    tel: 'Телефонные коды',
  },
  regionTerm: {
    one: 'Регион',
    many: 'Регионы',
    counted: { one: 'регион', few: 'региона', many: 'регионов', other: 'региона' },
  },
  departmentTerm: {
    one: 'Штат',
    many: 'Штаты',
    counted: { one: 'штат', few: 'штата', many: 'штатов', other: 'штата' },
  },
  seatLabel: 'Столица',
  codeLabel: 'Аббревиатура',
  allAreas: 'Все США',
  phoneHint: '',
  tips: {
    dep: 'Смотрите на двухбуквенный код после названия города («Austin, TX») на грузовиках, вывесках магазинов и билбордах: учите коды вместе с картой. Легче всего спутать коды на M и на A: MS — Mississippi, MO — Missouri, MI — Michigan, MN — Minnesota, MA — Massachusetts, MD — Maryland, ME — Maine, MT — Montana; AL — Alabama, AR — Arkansas, AZ — Arizona. У каждого штата свой щиток с номером дороги штата, и на некоторых нарисован контур или символ штата. Кода штата нет? Посмотрите на номер телефона: ему посвящён раздел «Телефонные коды». Берите по одному региону с фильтром «Территория». Аляски и Гавайев на этой карте нет: у Аляски код AK и телефонный код 907, у Гавайев — HI и 808.',
    city: 'На зелёных знаках пишут названия следующих городов, но многие названия повторяются: Portland, Springfield, Columbia, Charleston и Jackson есть в нескольких штатах, поэтому ищите и код штата. Номер дороги показывает полосу страны. Interstate (красно-синий щиток): чётные номера идут с запада на восток и растут с юга (I-10) на север (I-90), нечётные идут с юга на север и растут от западного побережья (I-5) к восточному (I-95). У дорог US (белый щиток) всё наоборот: US 1 идёт вдоль Атлантического океана, US 101 — вдоль Тихого, US 2 — вдоль границы с Канадой. Бывают исключения. Помогает и ландшафт: Великие равнины посередине ровные, и деревьев там мало, высокие горы — на западе, а более низкие лесистые Аппалачи — на востоке; высокие кактусы сагуаро — это юг Arizona, испанский мох на деревьях — Глубокий Юг. Чтобы увидеть горы, включите «Рельеф» в режиме «Изучение».',
    riv: 'По этим 14 рекам проходят границы штатов, поэтому река подсказывает сразу два штата. Ищите её название на знаке у большого моста: на другом берегу часто уже другой штат. К западу от Mississippi лежат Minnesota, Iowa, Missouri, Arkansas и Louisiana. К северу от Ohio — Ohio, Indiana и Illinois, к югу — West Virginia и Kentucky. Missouri течёт между Nebraska и Iowa, потом между Kansas и Missouri. На западе Colorado отделяет Arizona от Nevada и California, Columbia — Washington от Oregon, Snake — Idaho от Oregon. На юге Rio Grande — граница с Мексикой, Red River отделяет Texas от Oklahoma, Sabine — Texas от Louisiana, Chattahoochee — Georgia от Alabama, Savannah — Georgia от South Carolina. На востоке Potomac отделяет Maryland от Virginia, Delaware — Pennsylvania от New Jersey, Connecticut — Vermont от New Hampshire. Каждая река служит границей только на части своего пути. Изучайте реку с фильтром «Река», где её города идут от истока к устью, потом выберите «Разместить города».',
    tel: 'Телефонный код — это первые три цифры номера, часто в скобках: (512) 555-0123 — это Texas. Его пишут на вывесках магазинов, фургонах и билбордах, и каждый код принадлежит одному штату. Первая цифра ничего не значит: 201 — New Jersey, 205 — Alabama. Начните с одиннадцати кодов, которые охватывают целый штат или D.C.: 207 — Maine, 603 — New Hampshire, 802 — Vermont, 401 — Rhode Island, 302 — Delaware, 202 — Washington, D.C., 406 — Montana, 307 — Wyoming, 701 — North Dakota, 605 — South Dakota, 208 — Idaho. Потом берите по одному региону с фильтром «Территория» и учите код вместе с городом: 214 — Dallas, 305 — Miami, 702 — Las Vegas. Texas (24 кода) и California (30) стоят отдельного раунда. Не обращайте внимания на 800, 833, 844, 855, 866, 877 и 888: это бесплатные номера, они работают везде. Здесь 281 код, действовавший до 2010 года; более новые добавили поверх старых, и на вывесках они редки. Чтобы увидеть коды маленьких штатов, приблизьте карту.',
  },
  credits:
    'Контуры штатов, русла рек (некоторые последние участки нарисованы от руки), карта расположения и рельеф: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние); Аляска и Гавайи не показаны. Координаты городов: <a href="https://www.geonames.org/">GeoNames</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Данные собраны для учёбы (см. RESEARCH.md в репозитории); координаты приблизительны, а не для геодезии.',
  data: {
    rivers: {
      r0: { flowsInto: 'пролив Лонг-Айленд' },
      r1: { flowsInto: 'залив Делавэр' },
      r2: { flowsInto: 'Чесапикский залив' },
      r3: { flowsInto: 'Атлантический океан ниже Savannah' },
      r4: { flowsInto: 'реку Apalachicola, которая течёт дальше в Мексиканский залив' },
      r5: { flowsInto: 'Мексиканский залив ниже New Orleans' },
      r6: { flowsInto: 'Mississippi у Cairo' },
      r7: { flowsInto: 'Mississippi выше St. Louis' },
      r8: { flowsInto: 'реку Atchafalaya в штате Louisiana' },
      r9: { flowsInto: 'Sabine Lake у Мексиканского залива' },
      r10: { flowsInto: 'Мексиканский залив ниже Brownsville' },
      r11: { flowsInto: 'Калифорнийский залив в Мексике' },
      r12: { flowsInto: 'Columbia у Pasco' },
      r13: { flowsInto: 'Тихий океан у Astoria' },
    },
  },
};
