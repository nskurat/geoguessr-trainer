import type { CountryCopy } from '../../types/geo';

/*
 * Czechia's interface text in Russian. Place, region and river names stay in Czech, as on the map and
 * on signs; only country names, seas, historical lands and descriptive words are translated.
 */
export const copyRu: CountryCopy = {
  countryName: 'Чехия',
  area: 'Европа',
  subtitle: 'Края, города, реки и телефонные коды: изучите их, а потом тренируйтесь, пока не запомните.',
  setLabels: {
    dep: 'Края',
    city: 'Города',
    riv: 'Реки',
    tel: 'Телефонные коды',
  },
  departmentTerm: {
    one: 'Край',
    many: 'Края',
    counted: { one: 'край', few: 'края', many: 'краёв', other: 'края' },
  },
  seatLabel: 'Центр',
  plateLabel: 'Буква номерного знака',
  allAreas: 'Вся Чехия',
  phoneHint:
    'Стационарные номера состоят из девяти цифр без 0 в начале, часто после +420: 377 123 456. Первые две цифры называют край; мелкие подписи показывают вторую (1 3 4 в Jihomoravský: 51, 53, 54). Praha — просто 2. Номера на 6 и 7 — мобильные, на 8 — со специальным тарифом, на 9 — сетевые: край они не называют.',
  tips: {
    dep: 'Сначала пройдите вдоль границы, потом заполните середину и привязывайте каждый край к его центру; Středočeský окружает Praha и управляется из неё. Если названия города не видно, ищите мелкие подсказки. Трёхзначные номера дорог растут вокруг Праги: малые 1xx к югу от неё, дальше запад, север и восток, а большие 4xx — в Моравии и Силезии; 5xx и 6xx ничего не говорят. Первая цифра почтового индекса — широкая территория: 1 — Прага, 2 — центр, 3 — запад и юг, 4 — север, 5 — восток исторической Чехии и большая часть Vysočina, 6 — юг Моравии, 7 — север и восток Моравии. Фахверковые дома указывают на северо-запад и север, деревенские ряды с большими воротами — на Моравию, виноградники — на Jihomoravský. Таблички с названиями улиц обычно красные; синие чаще встречаются на востоке, а в Brno они белые с красным. Буква после первой цифры номерного знака — край первой регистрации машины (A — Praha, B — Jihomoravský, T — Moravskoslezský): нажмите на край, чтобы увидеть его букву.',
    city: 'У многих городов одинаковые названия, поэтому читайте вторую половину. Ústí nad Labem — на севере, Ústí nad Orlicí — на востоке; Veselí nad Lužnicí — на юге, Veselí nad Moravou — на юго-востоке; Jablonec nad Nisou и Jablonec nad Jizerou — оба в Liberecký. «Na Moravě» значит «в Моравии», а не на реке: Nové Město na Moravě находится в Vysočina. «Valašsk-» указывает на Zlínský, «na Hané» — на равнину вокруг Olomouc, «na Šumavě» — на юго-западную границу.',
    riv: 'Река часто есть в названии города: «nad Labem» — «на реке Labe». Nad Nisou — всегда Liberecký, nad Lužnicí — всегда Jihočeský, nad Odrou — Moravskoslezský. У Orlice два рукава, которые сходятся выше Týniště, и города на обоих — «nad Orlicí»; верхняя Berounka называется Mže. Три названия, которых нет на карте: nad Oslavou — это Vysočina, nad Metují — Královéhradecký, nad Bečvou — Olomoucký или Zlínský. Изучайте реку с фильтром «Река», где её города идут от истока до устья, потом выберите «Разместить города».',
    tel: 'Найдите на вывеске стационарный номер, пропустите +420 и прочитайте две цифры: они точно называют край. Уже первая делит страну: 2 — Praha, 3 — запад, юг и центр, 4 — север и восток исторической Чехии, 5 — Моравия, Силезия и Vysočina. Пары тренируйте в «Код → карта». Большинство номеров на вывесках — мобильные (6 или 7), они ничего не говорят. Praha и Středočeský — одна официальная зона, поэтому у границы города доверяйте коду меньше. Не путайте код с почтовым индексом: у телефонов 46 и 49 индексы на 5, у телефонов 57 и 58 — на 7. Ноль в начале — это Словакия или старая вывеска до 2002 года.',
  },
  credits:
    'Контуры краёв, русла рек, карта-локатор и рельеф: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние); несколько участков рек нарисованы вручную. Координаты городов: <a href="https://www.geonames.org/">GeoNames</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Телефонные коды — по государственному постановлению о нумерации. Данные собраны для учёбы (см. RESEARCH.md в репозитории); координаты и русла приблизительны, а не для геодезии.',
  data: {
    phoneZones: {
      '2': {
        name: 'Praha',
        description: 'Только Praha, без второй цифры, которая бы уточняла. Официальная зона объединяет Praha и Středočeský, поэтому 2 может встретиться и сразу за городом.',
      },
      '3': {
        name: 'Запад, юг и центр исторической Чехии',
        description: '31 и 32 — Středočeský, 35 — Karlovarský, 37 — Plzeňský, 38 и 39 — Jihočeský.',
      },
      '4': {
        name: 'Север и восток исторической Чехии',
        description: '41 и 47 — Ústecký, 48 — Liberecký, 49 — Královéhradecký, 46 — Pardubický.',
      },
      '5': {
        name: 'Моравия, Силезия и Vysočina',
        description: '51, 53 и 54 — Jihomoravský, 55 и 59 — Moravskoslezský, 56 — Vysočina, 57 — Zlínský, 58 — Olomoucký.',
      },
    },
    rivers: {
      r0: { flowsInto: 'Labe у Mělník' },
      r1: { flowsInto: 'Северное море ниже Гамбурга' },
      r2: { flowsInto: 'Дунай у Братиславы' },
      r3: { flowsInto: 'Labe у Litoměřice' },
      r4: { flowsInto: 'Vltava в Praha' },
      r5: { flowsInto: 'Vltava у Davle' },
      r6: { flowsInto: 'Morava к югу от Břeclav' },
      r7: { flowsInto: 'Dyje у водохранилищ Nové Mlýny' },
      r8: { flowsInto: 'Балтийское море у Świnoujście' },
      r9: { flowsInto: 'Vltava у Týn nad Vltavou' },
      r10: { flowsInto: 'Labe у Brandýs nad Labem' },
      r11: { flowsInto: 'Labe в Hradec Králové' },
      r12: { flowsInto: 'Odra к северу от Gubin, на польско-немецкой границе' },
    },
  },
};
