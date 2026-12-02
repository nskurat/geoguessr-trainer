import type { CountryCopy } from '../../types/geo';

/*
 * Peru's interface text in Russian. Place names stay in their official Spanish form,
 * as on the map and on signs; only the country name, English exonyms (the Sacred
 * Valley) and descriptive words are translated.
 */

const pacific = 'Тихий океан';

export const copyRu: CountryCopy = {
  countryName: 'Перу',
  area: 'Южная Америка',
  subtitle:
    'Регионы, города, телефонные коды и долины рек: изучите их, а потом тренируйтесь, пока не запомните.',
  setLabels: {
    dep: 'Регионы',
    city: 'Города',
    tel: 'Телефонные коды',
    riv: 'Долины рек',
  },
  regionTerm: {
    one: 'Макрорегион',
    many: 'Макрорегионы',
    counted: { one: 'макрорегион', few: 'макрорегиона', many: 'макрорегионов', other: 'макрорегиона' },
  },
  departmentTerm: {
    one: 'Регион',
    many: 'Регионы',
    counted: { one: 'регион', few: 'региона', many: 'регионов', other: 'региона' },
  },
  seatLabel: 'Столица',
  allAreas: 'Всё Перу',
  phoneHint:
    'Мобильные номера (9 цифр, начинаются с 9) не привязаны к местности. Стационарный номер с двузначным кодом в скобках, например (044) или (084), точно указывает регион; (01) — это Lima, Callao или провинции региона Lima.',
  tips: {
    dep: 'Изучайте по одному макрорегиону с фильтром «Территория», потом переключитесь на «Всё Перу». Пять макрорегионов — учебная группировка, а не официальная: Lima y Callao, Norte (северное побережье и север Анд), Centro (центральные Анды), Sur от Ica до Puno и амазонский Oriente. Привязывайте каждый регион к его столице и к дороге, по которой вы бы туда приехали: побережье — это одна длинная Panamericana, горы — цепь долин.',
    city: 'Большая часть покрытия Street View идёт вдоль Panamericana на побережье и нескольких дорог в Андах и Амазонии, поэтому изучайте города на них по порядку. С фильтром «Территория» изучайте города одного макрорегиона; названия меньших городов появляются при увеличении.',
    tel: 'Тренируйте «Какая зона?» на отдельных регионах: первая цифра группирует страну (04 — север и центр, 05 — юг, 06 — центр и Loreto, 07 — северное побережье и Cajamarca, 08 — Cusco и окрестности). Заметили стационарный номер вроде (054) на вывеске магазина, школы или гостиницы — и регион сразу известен.',
    riv: 'Названия перуанских городов редко содержат название реки, но дороги в Андах и Амазонии идут долинами: Callejón de Huaylas — это Santa, Священная долина (Valle Sagrado) — Urubamba, Carretera Central поднимается вдоль Rímac. Изучите города каждой долины от истока до устья, потом выберите «Разместить города».',
  },
  credits:
    'Контуры регионов и большинство русел рек: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние); Callao показан вместе с Lima Metropolitana. Телефонные коды, города и города на реках собраны из Википедии и гайдов по GeoGuessr (см. RESEARCH.md в репозитории). Координаты и русла приблизительны и собраны для учёбы, а не для геодезии.',
  data: {
    // Zone names are region names and stay as in the data; descriptions list places.
    phoneZones: {
      '01': {
        description: 'Lima Metropolitana, Callao и провинции региона Lima (Huacho, Huaral, Barranca, Cañete)',
      },
      '041': { description: 'Amazonas (Chachapoyas, Bagua)' },
      '042': { description: 'San Martín (Moyobamba, Tarapoto, Juanjuí)' },
      '043': { description: 'Áncash (Huaraz, Chimbote, Callejón de Huaylas)' },
      '044': { description: 'La Libertad (Trujillo, Pacasmayo, Huamachuco)' },
      '051': { description: 'Puno (Puno, Juliaca, озеро Titicaca)' },
      '052': { description: 'Tacna' },
      '053': { description: 'Moquegua (Moquegua, Ilo)' },
      '054': { description: 'Arequipa (Arequipa, Camaná, Mollendo)' },
      '056': { description: 'Ica (Ica, Chincha, Pisco, Nasca)' },
      '061': { description: 'Ucayali (Pucallpa)' },
      '062': { description: 'Huánuco (Huánuco, Tingo María)' },
      '063': { description: 'Pasco (Cerro de Pasco, Oxapampa)' },
      '064': { description: 'Junín (Huancayo, Tarma, La Oroya, Satipo)' },
      '065': { description: 'Loreto (Iquitos, Yurimaguas)' },
      '066': { description: 'Ayacucho (Ayacucho, Huanta, Puquio)' },
      '067': { description: 'Huancavelica' },
      '072': { description: 'Tumbes' },
      '073': { description: 'Piura (Piura, Sullana, Talara, Paita)' },
      '074': { description: 'Lambayeque (Chiclayo)' },
      '076': { description: 'Cajamarca (Cajamarca, Jaén, Chota)' },
      '082': { description: 'Madre de Dios (Puerto Maldonado)' },
      '083': { description: 'Apurímac (Abancay, Andahuaylas)' },
      '084': { description: 'Cusco (Cusco, Sicuani, Quillabamba)' },
    },
    rivers: {
      r0: { flowsInto: 'Атлантический океан (через Бразилию)' },
      r1: { flowsInto: 'Marañón, образуя Amazonas у Nauta' },
      r2: { flowsInto: 'Marañón' },
      r3: { flowsInto: 'Tambo, образуя Ucayali у Atalaya' },
      r4: { flowsInto: pacific },
      r5: { flowsInto: `${pacific} у Callao` },
    },
  },
};
