import type { CountryCopy } from '../../types/geo';

/*
 * Brazil's interface text in Russian. Place names stay in Portuguese with their accents, as on signs;
 * region names are Portuguese too.
 */
export const copyRu: CountryCopy = {
  countryName: 'Бразилия',
  area: 'Южная Америка',
  subtitle: 'Штаты, города и телефонные коды: изучите их, а потом тренируйтесь, пока не запомните.',
  setLabels: {
    dep: 'Штаты',
    city: 'Города',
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
  allAreas: 'Вся Бразилия',
  phoneHint:
    'На вывесках двузначный телефонный код пишут в скобках перед номером, (47) 3322-1234, и мобильные номера (девять цифр, первая 9) тоже его содержат. Первая цифра кода называет группу целых штатов; мелкие подписи показывают вторые цифры кодов каждого штата (1 3 4 5 7 в Bahia: 71, 73, 74, 75, 77).',
  tips: {
    dep: 'Читайте двухбуквенный код штата: им начинается каждый номер дороги штата на километровых столбиках и знаках (SP-280, MG-050), и он стоит после названия города на вывесках магазинов и дверях грузовиков («Campinas - SP», «Cuiabá/MT»). Google Maps показывает те же коды, если немного отдалить карту. Без вывески подскажет пейзаж: сухая колючая каатинга на северо-востоке, араукарии с плоской кроной из ветвей в Paraná, Santa Catarina и Rio Grande do Sul, пальмы карнауба в Ceará, Piauí и Rio Grande do Norte, сахарный тростник в São Paulo, кофе в Minas Gerais, травянистые холмы, через которые дорога идёт вверх и вниз, в Acre, и саванна под далёкими горами в Roraima. Столбы различаются по штатам и энергокомпаниям (асимметричные бетонные траверсы в Ceará, столбы с конусом наверху в Rio). Названия городов на -ândia и -ópolis собираются в Goiás и Tocantins, а «d’Oeste» — это Rondônia. Номера машин не помогут: они размыты, а старые серые, на которых было название города, исчезают. Фильтр «Территория» группирует штаты в пять официальных регионов; на карте их ничто не показывает, они только сужают тренировку. Остров Fernando de Noronha в 340 км от берега относится к Pernambuco (код 81) и на карте не показан.',
    city: 'Большинство панорам — в восточной половине страны; в Амазонии это столицы штатов и несколько длинных дорог (BR-319 Porto Velho–Manaus, BR-163 до Santarém, BR-364 до Rio Branco и Cruzeiro do Sul), поэтому учите города вдоль них. Номера федеральных дорог идут по правилу: BR-0xx выходят из Brasília, BR-1xx идут с севера на юг и нумеруются с востока на запад (BR-101 на побережье, BR-116 вглубь, BR-153 и BR-163 ещё западнее), BR-2xx идут с востока на запад и нумеруются с севера на юг (BR-230 — Transamazônica, BR-277 в Paraná, BR-290 в Rio Grande do Sul), BR-3xx идут по диагонали. Реки обозначают границы: Paraná между São Paulo или Paraná и Mato Grosso do Sul, Uruguai между Santa Catarina и Rio Grande do Sul, Parnaíba между Maranhão и Piauí, São Francisco между Bahia и Pernambuco, а также между Alagoas и Sergipe.',
    tel: 'Телефонные коды есть почти на каждой вывеске, в скобках: (11), (47). Первая цифра называет группу целых штатов: 1 São Paulo, 2 Rio de Janeiro и Espírito Santo, 3 Minas Gerais, 4 Paraná и Santa Catarina, 5 Rio Grande do Sul, 6 Центрально-Западный регион с Tocantins, Acre и Rondônia, 7 Bahia и Sergipe, 8 северо-восток от Pernambuco до Piauí, 9 Амазония и Maranhão. Щёлкните по штату, чтобы увидеть его полные коды: 47–49 — Santa Catarina, 41–46 — Paraná; код, оканчивающийся на 1, обычно означает столицу. Несколько приграничных городов нарушают правило: 61 охватывает и города Goiás вокруг Brasília, Porto União (Santa Catarina) использует 42, а Barão de Grajaú и Alto Parnaíba (Maranhão) — код Piauí 89. Номера, начинающиеся с 4004, 4003, 3003 или 4020, общенациональные и кода не имеют, 0800 — бесплатная линия, а на фургоне или грузовике стоит код, где живёт владелец, поэтому доверяйте вывескам магазинов. Почтовые индексы (CEP) тоже бывают на табличках улиц, но их первая цифра идёт по другой карте: не читайте её как телефонный код.',
  },
  credits:
    'Контуры штатов: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние); остров Fernando de Noronha не показан. Карта-локатор и рельеф: Natural Earth. Координаты городов: <a href="https://www.geonames.org/">GeoNames</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Телефонные коды — по национальному плану нумерации. Данные собраны для учёбы (см. RESEARCH.md в репозитории); координаты приблизительные, а не для геодезии.',
  data: {
    phoneZones: {
      '1': { name: 'São Paulo', description: 'Только штат São Paulo: 11 — мегаполис, 12 — Vale do Paraíba и северное побережье, 13 — Santos и южное побережье, 14 — Bauru и Marília, 15 — Sorocaba, 16 — Ribeirão Preto, 17 — São José do Rio Preto, 18 — Presidente Prudente, 19 — Campinas.' },
      '2': { name: 'Rio de Janeiro и Espírito Santo', description: 'Rio de Janeiro (21 — город, 22 — восток и север, 24 — запад с Petrópolis и Volta Redonda) и Espírito Santo (27 — Vitória и север, 28 — юг).' },
      '3': { name: 'Minas Gerais', description: 'Только Minas Gerais: 31 — Belo Horizonte, 32 — Juiz de Fora, 33 — Governador Valadares, 34 — Triângulo (Uberlândia), 35 — юг, 37 — Divinópolis, 38 — север (Montes Claros).' },
      '4': { name: 'Paraná и Santa Catarina', description: 'Paraná 41–46 (41 — Curitiba, 43 — Londrina, 44 — Maringá, 45 — Foz do Iguaçu и Cascavel) и Santa Catarina 47–49 (47 — Joinville и Blumenau, 48 — Florianópolis, 49 — запад).' },
      '5': { name: 'Rio Grande do Sul', description: 'Только Rio Grande do Sul: 51 — Porto Alegre, 53 — юг (Pelotas), 54 — Serra (Caxias do Sul), 55 — центр и запад (Santa Maria, Uruguaiana).' },
      '6': { name: 'Центрально-Западный регион, Tocantins, Acre и Rondônia', description: '61 — Brasília и города Goiás вокруг неё, 62 и 64 — Goiás, 63 — Tocantins, 65 и 66 — Mato Grosso, 67 — Mato Grosso do Sul, 68 — Acre, 69 — Rondônia.' },
      '7': { name: 'Bahia и Sergipe', description: 'Bahia (71 — Salvador, 73 — южное побережье, 74 — Juazeiro, 75 — Feira de Santana, 77 — запад) и Sergipe (79).' },
      '8': { name: 'Северо-восток от Pernambuco до Piauí', description: '81 и 87 — Pernambuco, 82 — Alagoas, 83 — Paraíba, 84 — Rio Grande do Norte, 85 и 88 — Ceará, 86 и 89 — Piauí.' },
      '9': { name: 'Амазония и Maranhão', description: '91, 93 и 94 — Pará, 92 и 97 — Amazonas, 95 — Roraima, 96 — Amapá, 98 и 99 — Maranhão.' },
    },
  },
};
