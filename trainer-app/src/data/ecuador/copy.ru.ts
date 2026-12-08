import type { CountryCopy } from '../../types/geo';

/*
 * Ecuador's interface text in Russian. Place names stay in Spanish, as on signs; the natural
 * regions (Costa, Sierra, Amazonía) are Spanish names too, as Peru's are.
 */
export const copyRu: CountryCopy = {
  countryName: 'Эквадор',
  area: 'Южная Америка',
  subtitle: 'Провинции и их буквы на номерах, города и телефонные коды: выучите их, а потом тренируйтесь, пока не запомните.',
  setLabels: {
    dep: 'Провинции',
    city: 'Города',
    tel: 'Телефонные коды',
  },
  regionTerm: {
    one: 'Регион',
    many: 'Регионы',
    counted: { one: 'регион', few: 'региона', many: 'регионов', other: 'региона' },
  },
  departmentTerm: {
    one: 'Провинция',
    many: 'Провинции',
    counted: { one: 'провинция', few: 'провинции', many: 'провинций', other: 'провинции' },
  },
  seatLabel: 'Столица',
  plateLabel: 'Номера начинаются с',
  allAreas: 'Весь Эквадор',
  phoneHint:
    'Мобильные номера (09 и ещё восемь цифр) о месте ничего не говорят. Городской номер — это одна цифра после 0 и семь цифр, например (02) 2xx-xxxx: 02 — Quito, 03 — центральные Анды, 04 — Guayaquil, 05 — Manabí и Los Ríos, 06 — север, 07 — юг. Galápagos, которых нет на этой карте, — 05.',
  tips: {
    dep: 'Смотрите на первую букву номера машины или номера на такси: это провинция, где машина зарегистрирована (P — Pichincha, G — Guayas, A — Azuay). Двенадцать букв не совпадают с первой буквой названия: U — Cañar, H — Chimborazo, X — Cotopaxi, O — El Oro, R — Los Ríos, V — Morona Santiago, Q — Orellana, S — Pastaza, J — Santo Domingo, Y — Santa Elena, K — Sucumbíos (и W — Galápagos); P из Quito встречается повсюду. Нажмите на провинцию, чтобы увидеть её букву. Учите по одному региону с фильтром «Территория»: Costa (равнина; бананы на юго-западе, очень сухо между Guayaquil и Manta; Esmeraldas зелёная и холмистая), Sierra (Анды, извилистые дороги; красная земля на юге, сосны в Chimborazo) и Amazonía (плоский лес, деревья с белой корой и масличные пальмы; панорамы только вдоль нескольких дорог). Galápagos, где есть только пешие панорамы, на этой карте нет.',
    city: 'Учите города вдоль трёх длинных дорог. Panamericana (E35) идёт через Анды: Tulcán, Ibarra, Quito, Latacunga, Ambato, Riobamba, Azogues, Cuenca, Loja. Дорога по низменности (E25) связывает Santo Domingo, Quevedo, Babahoyo, Guayaquil и Machala; прибрежная (E15) идёт от Esmeraldas мимо Manta и Puerto López до Salinas. В Амазонии панорамы есть только в городах на дорогах: Nueva Loja, Coca (Puerto Francisco de Orellana), Tena, Puyo, Macas, Zamora. На зелёных километровых столбиках написан номер дороги.',
    tel: 'Большинство номеров на вывесках — мобильные (09): не обращайте на них внимания. У городского номера одна цифра после 0, и каждая цифра — это блок целых провинций: 02 — Quito и Santo Domingo, 03 — центральные Анды от Latacunga до Riobamba и Pastaza, 04 — Guayaquil и Santa Elena, 05 — Manabí и Los Ríos, 06 — север от Esmeraldas через Ibarra до Nueva Loja и Tena, 07 — юг от Cuenca и Macas до Machala, Loja и Zamora. Тренируйте «Какая зона?», пока границы не станут автоматическими: 04 и 05 — только побережье, но 02, 06 и 07 спускаются из Анд к побережью, а 03, 06 и 07 заходят в Амазонию.',
  },
  credits:
    'Контуры провинций: <a href="https://www.geoboundaries.org/">geoBoundaries</a> (CC0); Galápagos не показаны. Карта-локатор и рельеф: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние). Координаты городов: <a href="https://www.geonames.org/">GeoNames</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Буквы на номерах и телефонные коды собраны из Википедии, национального плана нумерации и гайдов по GeoGuessr (см. RESEARCH.md в репозитории). Координаты приблизительные и собраны для учёбы, а не для геодезии.',
  data: {
    phoneZones: {
      '02': { description: 'Pichincha и Santo Domingo de los Tsáchilas (Quito, Santo Domingo, Cayambe)' },
      '03': {
        name: 'Центральные Анды',
        description: 'Cotopaxi, Tungurahua, Chimborazo, Bolívar и Pastaza (Latacunga, Ambato, Riobamba, Guaranda, Puyo)',
      },
      '04': { description: 'Guayas и Santa Elena (Guayaquil, Milagro, Salinas)' },
      '05': {
        name: 'Manabí и Los Ríos',
        description: 'Manabí и Los Ríos (Portoviejo, Manta, Quevedo, Babahoyo); также Galápagos',
      },
      '06': {
        name: 'Север',
        description: 'Carchi, Imbabura, Esmeraldas, Sucumbíos, Napo и Orellana (Tulcán, Ibarra, Esmeraldas, Nueva Loja, Tena, Coca)',
      },
      '07': {
        name: 'Юг',
        description: 'Azuay, Cañar, El Oro, Loja, Morona Santiago и Zamora Chinchipe (Cuenca, Machala, Loja, Macas)',
      },
    },
  },
};
