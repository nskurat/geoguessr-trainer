import type { CountryCopy } from '../../types/geo';

/*
 * The United States' interface text in Russian. State, region and town names stay as in the data; only country
 * names and descriptive words are translated.
 */
export const copyRu: CountryCopy = {
  countryName: 'США',
  area: 'Северная Америка',
  subtitle: 'Штаты и города: изучите их, а потом тренируйтесь, пока не запомните.',
  setLabels: {
    dep: 'Штаты',
    city: 'Города',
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
    dep: 'Смотрите на двухбуквенный код после названия города («Austin, TX») на грузовиках, вывесках магазинов и билбордах: учите коды вместе с картой. Легче всего спутать коды на M и на A: MS — Mississippi, MO — Missouri, MI — Michigan, MN — Minnesota, MA — Massachusetts, MD — Maryland, ME — Maine, MT — Montana; AL — Alabama, AR — Arkansas, AZ — Arizona. У каждого штата свой щиток с номером дороги штата, и на некоторых нарисован контур или символ штата. Телефонный код на вывеске принадлежит одному штату (512 — Texas), но его первая цифра ничего не значит: 201 — New Jersey, 205 — Alabama. Одиннадцать кодов охватывают целый штат или D.C.: 207 — Maine, 603 — New Hampshire, 802 — Vermont, 401 — Rhode Island, 302 — Delaware, 202 — Washington, D.C., 406 — Montana, 307 — Wyoming, 701 — North Dakota, 605 — South Dakota, 208 — Idaho. Берите по одному региону с фильтром «Территория». Аляски и Гавайев на этой карте нет: у Аляски код AK и телефонный код 907, у Гавайев — HI и 808.',
    city: 'На зелёных знаках пишут названия следующих городов, но многие названия повторяются: Portland, Springfield, Columbia, Charleston и Jackson есть в нескольких штатах, поэтому ищите и код штата. Номер дороги показывает полосу страны. Interstate (красно-синий щиток): чётные номера идут с запада на восток и растут с юга (I-10) на север (I-90), нечётные идут с юга на север и растут от западного побережья (I-5) к восточному (I-95). У дорог US (белый щиток) всё наоборот: US 1 идёт вдоль Атлантического океана, US 101 — вдоль Тихого, US 2 — вдоль границы с Канадой. Бывают исключения. Помогает и ландшафт: Великие равнины посередине ровные, и деревьев там мало, высокие горы — на западе, а более низкие лесистые Аппалачи — на востоке; высокие кактусы сагуаро — это юг Arizona, испанский мох на деревьях — Глубокий Юг. Чтобы увидеть горы, включите «Рельеф» в режиме «Изучение».',
  },
  credits:
    'Контуры штатов, карта расположения и рельеф: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние); Аляска и Гавайи не показаны. Координаты городов: <a href="https://www.geonames.org/">GeoNames</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Данные собраны для учёбы (см. RESEARCH.md в репозитории); координаты приблизительны, а не для геодезии.',
};
