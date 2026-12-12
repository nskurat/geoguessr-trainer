import type { CountryCopy } from '../../types/geo';

/*
 * Australia's interface text in Russian. Place, state and river names stay in English, as on
 * the map and on signs; only the country name, seas and descriptive words are translated.
 */

const tasman = 'Тасманово море';

export const copyRu: CountryCopy = {
  countryName: 'Австралия',
  area: 'Океания',
  subtitle:
    'Штаты и территории, города, реки, телефонные коды и визуальные признаки: изучите их, а потом тренируйтесь, пока не запомните.',
  setLabels: {
    dep: 'Штаты и территории',
    city: 'Города',
    riv: 'Реки',
    tel: 'Телефонные коды',
    vis: 'Визуальные признаки',
  },
  departmentTerm: {
    one: 'Штат',
    many: 'Штаты',
    counted: { one: 'штат', few: 'штата', many: 'штатов', other: 'штата' },
  },
  seatLabel: 'Столица',
  codeLabel: 'Аббревиатура',
  allAreas: 'Вся Австралия',
  phoneHint:
    'Мобильные начинаются с 04 и ничего не говорят о месте. Городской номер — двузначный код и восемь цифр, (0X) XXXX XXXX, и на вывесках код часто опускают. Маленькие подписи показывают первую цифру после кода: 08 9 — Western Australia, 08 8 — South Australia и Northern Territory.',
  tips: {
    dep: 'Штат виден по мелочам у дороги. Столбики везде белые, но чёрно-белые полосатые — это Western Australia, с широким коричневым низом — в основном Western Australia, а чёрно-жёлтые — Queensland. Жёлтые стойки дорожных знаков — Western Australia; столбы из стали и бетона (Stobie) — South Australia (а также Broken Hill и немного в Tasmania); ржавые металлические столбы в дырках — Northern Territory (изредка север Western Australia); флуоресцентная жёлто-зелёная рамка вокруг знаков — почти только Queensland; красные знаки No Stopping — New South Wales. Дороги с номерами C… — Victoria и Tasmania (и отчасти South Australia у границы с Victoria), а ограничение 130 км/ч бывает только в Northern Territory. ACT (Canberra) и Northern Territory — территории, здесь они считаются вместе с шестью штатами; крошечная Jervis Bay Territory показана в составе New South Wales.',
    city: 'Вне юго-востока покрытие — это в основном шоссе между немногими городами, поэтому учите города в порядке дороги. Дорога вдоль восточного побережья: Cairns, Townsville, Mackay, Rockhampton, Maryborough, Brisbane, Coffs Harbour, Newcastle, Sydney. Stuart Highway пересекает центр: Port Augusta, Coober Pedy, Alice Springs, Tennant Creek, Katherine, Darwin. Eyre Highway идёт через Nullarbor от Ceduna до Norseman, а дорога вдоль западного побережья связывает Perth, Geraldton, Carnarvon, Karratha, Port Hedland и Broome. Зелёные указатели называют следующие города и расстояние до них. Названия меньших городов появляются при увеличении.',
    riv: 'На мосту обычно стоит знак с названием реки, поэтому знайте, где течёт каждая. Murray — граница между New South Wales и Victoria от Snowy Mountains до South Australia, с городами-близнецами на берегах (Albury и Wodonga, Echuca и Moama); Darling, Murrumbidgee, Lachlan и Macquarie пересекают плоскую глубинку New South Wales, а Goulburn течёт на север через Victoria к Murray. Изучайте реку с фильтром «Река», где её города идут от истока до устья, потом выберите «Разместить города».',
    tel: 'Большинство номеров на вывесках — мобильные (04): не обращайте на них внимания. Код охватывает целые штаты: 02 — New South Wales и ACT, 03 — Victoria и Tasmania, 07 — Queensland, 08 — South Australia, Northern Territory и Western Australia. Внутри 08 его делит следующая цифра: 08 9 (и более новый 08 6) — Western Australia, 08 8 — South Australia и Northern Territory. Нажмите на штат, чтобы увидеть его первые цифры (02 9 — Sydney, 03 9 — Melbourne, 07 3 — Brisbane). Пограничные города нарушают правило: в Broken Hill код 08, у городов New South Wales на Murray вокруг Deniliquin и Moama — 03, в Tweed Heads — 07, а в Wodonga в Victoria — 02.',
    vis: 'Здесь — признаки, которые по панораме подсказывают часть страны, а не всю страну: столбы и стойки у дороги, ландшафт, культуры и дома. Выберите признак, чтобы увидеть, где он типичен (заливка) и где встречается тоже (штриховка); наведите на штат, чтобы увидеть его признаки с фото. Границы приблизительные. Самые сильные: столбы Stobie в South Australia, безлесный Nullarbor, красная глубинка вдоль Stuart Highway, тропическая саванна на севере, сахарный тростник и дома на сваях в Queensland. Столбики — в подсказке к «Штаты и территории». Подробнее — в гайде Plonk It.',
  },
  credits:
    'Контуры штатов и русла рек: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние); острова Lord Howe и Macquarie не показаны, а Jervis Bay Territory показана в составе New South Wales. Карта-локатор и рельеф: Natural Earth. Координаты городов: <a href="https://www.geonames.org/">GeoNames</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Длины рек по данным Geoscience Australia, телефонные коды — по национальному плану нумерации. Данные собраны для учёбы (см. RESEARCH.md в репозитории); координаты приблизительные, а не для геодезии.',
  data: {
    phoneZones: {
      '02': {
        name: 'Центральный восток',
        description: 'New South Wales и ACT (Sydney, Canberra, Newcastle, Wollongong); также Wodonga за Murray в Victoria',
      },
      '03': {
        name: 'Юго-восток',
        description: 'Victoria и Tasmania (Melbourne, Geelong, Hobart, Launceston); также города New South Wales на Murray вокруг Deniliquin, Moama и Buronga',
      },
      '07': {
        name: 'Северо-восток',
        description: 'Queensland (Brisbane, Gold Coast, Townsville, Cairns); также Tweed Heads сразу за границей в New South Wales',
      },
      '08': {
        name: 'Центр и запад',
        description: 'South Australia, Northern Territory и Western Australia (Adelaide, Darwin, Perth); также Broken Hill на дальнем западе New South Wales',
      },
    },
    rivers: {
      r0: { flowsInto: 'Южный океан (Encounter Bay)' },
      r1: { flowsInto: 'Murray (у Wentworth)' },
      r2: { flowsInto: 'Murray' },
      r3: { flowsInto: 'Murrumbidgee' },
      r4: { flowsInto: 'Barwon (верхний Darling)' },
      r5: { flowsInto: 'Murray (у Echuca)' },
      r6: { flowsInto: `${tasman} (у Newcastle)` },
      r7: { flowsInto: 'Тихий океан (у Yamba)' },
      r8: { flowsInto: `Storm Bay и ${tasman}` },
    },
    cues: {
      'stobie-poles': {
        name: 'Столбы Stobie',
        look: 'Столбы электролиний из двух стальных балок с бетоном между ними, серые и плоские, часто с фонарём на кронштейне. Почти только South Australia, от пригородов Adelaide до сельских городков; также в Broken Hill и центре Darwin, и немного в Tasmania.',
        alt: 'Улица в пригороде с серыми столбами из стали и бетона',
      },
      'wa-yellow-posts': {
        name: 'Жёлтые стойки знаков',
        look: 'Таблички с названиями улиц и дорожные знаки на стойках, выкрашенных в ярко-жёлтый цвет, а не из голого серого металла. Обычны по всей Western Australia, редки в других местах.',
        alt: 'Табличка с названием улицы на жёлтой стойке у кустарника',
      },
      'nt-steel-poles': {
        name: 'Стальные столбы',
        look: 'Линии несут высокие стальные столбы, часто ржавые и с рядами отверстий, а не деревянные. Типично для Northern Territory: Darwin, Katherine и Alice Springs; изредка на крайнем севере Western Australia.',
        alt: 'Высокий стальной столб электролинии с траверсами на фоне облачного неба',
      },
      nullarbor: {
        name: 'Безлесная равнина',
        look: 'Идеально плоская местность под низким серо-зелёным солянковым кустарником, ни дерева до горизонта, и одна прямая трасса. Nullarbor, на дороге между Ceduna и Norseman.',
        alt: 'Прямая трасса через плоский безлесный кустарник',
      },
      'red-centre': {
        name: 'Красная глубинка',
        look: 'Ярко-оранжево-красный песок и почва на обочинах, спинифекс и низкий кустарник, иногда красные гряды. Центр страны вдоль Stuart Highway, от севера South Australia через Alice Springs.',
        alt: 'Трасса с красными обочинами через сухую местность с кустарником',
      },
      'top-end': {
        name: 'Тропическая саванна',
        look: 'Высокая трава, тонкие эвкалипты и пальмы, ржаво-красная земля на обочинах, а в сухой сезон — выгоревшие пятна. Тропический север: вокруг Darwin и Katherine, а также Kimberley и Cape York.',
        alt: 'Дорога через высокую сухую траву и тонкие деревья с красной почвой на обочине',
      },
      'termite-mounds': {
        name: 'Термитники',
        look: 'Земляные башни выше человеческого роста в траве у дороги или поля небольших серых холмиков. Признак тропического севера.',
        alt: 'Высокий термитник на лугу и человек рядом',
      },
      'tasmania-green': {
        name: 'Зелёные холмы и хвойные лесополосы',
        look: 'Холмистые зелёные или золотистые пастбища с рядами тёмных сосен и кипарисов — ветрозащитными полосами, за ними лесистые горы: больше похоже на Новую Зеландию, чем на материк. Tasmania; части юга Victoria выглядят похоже.',
        alt: 'Овцы на пастбище, ряд тёмных деревьев и холмы за ними',
      },
      pilbara: {
        name: 'Красные скалистые гряды',
        look: 'Ржаво-красные скалистые холмы с плоскими вершинами в бледных кочках спинифекса, карьерные дороги и поезда с железной рудой. Pilbara на севере Western Australia.',
        alt: 'Цветущий луг перед длинной скалистой грядой',
        anchor: 'Tom Price',
      },
      mallee: {
        name: 'Кустарник мелли',
        look: 'Низкие эвкалипты с несколькими тонкими стволами из одного корня — густым кустарником или полосами между пшеничными полями на песчаной почве. Murray Mallee и Eyre Peninsula в South Australia и северо-запад Victoria; также юго-запад New South Wales и юг Western Australia.',
        alt: 'Низкие многоствольные деревья над цветущим травяным покровом',
      },
      sugarcane: {
        name: 'Сахарный тростник',
        look: 'Густые поля высокого тростника, часто с узкими рельсами тростниковых поездов через дорогу и зелёными горами за ними. Побережье Queensland от Mossman до Bundaberg, с перерывами; также крайний север побережья New South Wales, но без тростниковых поездов.',
        alt: 'Высокие зелёные поля тростника и горы за ними',
      },
      queenslander: {
        name: 'Дома на сваях',
        look: 'Деревянные дома, поднятые на столбах, с широкими верандами, жестяными крышами и решёткой внизу — ради прохлады и от наводнений. Queensland, по всему штату; также север New South Wales.',
        alt: 'Поднятый деревянный дом с верандой и жестяной крышей',
      },
    },
  },
};
