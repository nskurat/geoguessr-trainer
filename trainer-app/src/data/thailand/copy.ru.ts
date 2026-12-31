import type { CountryCopy } from '../../types/geo';

/*
 * Thailand's interface text in Russian. Place names stay in their official romanisation
 * (RTGS), as on the map and on green road signs; Thai script appears only where players see
 * it on signs. Term choices: src/i18n/README.md.
 */
export const copyRu: CountryCopy = {
  countryName: 'Таиланд',
  area: 'Юго-Восточная Азия',
  subtitle: 'Провинции, города, телефонные коды и начала названий: изучите их, а потом тренируйтесь, пока не запомните.',
  setLabels: {
    dep: 'Провинции',
    city: 'Города',
    tel: 'Телефонные коды',
    nom: 'Начала названий',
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
  plateLabel: 'Тайским письмом (название · префикс сельских дорог)',
  allAreas: 'Весь Таиланд',
  phoneHint:
    'Номера из 10 цифр, начинающиеся с 06, 08 или 09, — мобильные или интернет-телефоны и ничего не говорят о месте. Стационарный номер состоит из 9 цифр: 02 и ещё семь — это Bangkok и соседние провинции, все остальные коды трёхзначные. Уже вторая цифра сужает поиск: 03 — центр, восток и запад, 04 — Isan, 05 — север, 07 — юг.',
  tips: {
    dep: 'Изучайте по одному региону с фильтром «Территория», потом переключитесь на «Весь Таиланд». Шесть регионов — официальные географические: Phak Nuea (горный север), Isan (плоский северо-восток: красная почва, рис и маниок), Phak Klang (центральные равнины вокруг Bangkok, до Phitsanulok и Sukhothai), Phak Tawan Ok (восточное побережье, фрукты и дуриан у Chanthaburi), Phak Tawan Tok (холмы на границе с Мьянмой, от Tak до Prachuap Khiri Khan) и Phak Tai (полуостров: каучук и масличная пальма, мечети и надписи арабским письмом (джави) на крайнем юге). Нажмите на провинцию, чтобы увидеть её название тайским письмом и двухбуквенный префикс сельских дорог: столбик или знак «ชม. 3010» означает сельскую дорогу в Chiang Mai. Очень широкая река с Лаосом на том берегу — это Меконг: вы на границе Isan между Loei и Ubon Ratchathani или у Chiang Saen и Chiang Khong на крайнем севере.',
    city: 'Начните с городов на четырёх магистралях из Bangkok: шоссе 1 на север (Nakhon Sawan, Kamphaeng Phet, Tak, Lampang, Chiang Rai), шоссе 2 на северо-восток (Nakhon Ratchasima, Khon Kaen, Udon Thani, Nong Khai), шоссе 3 вдоль восточного побережья (Chon Buri, Pattaya, Rayong и дальше до Trat) и шоссе 4 на юг (Hua Hin, Chumphon, затем вдоль западного побережья до Hat Yai). Номера национальных дорог следуют той же схеме: первая цифра 1 — север, 2 — северо-восток, 3 — центр, восток и верх полуострова, 4 — остальной юг. На зелёных знаках магистралей названия подписаны латиницей под тайским текстом; на малых дорогах бывает только тайское письмо, поэтому научитесь узнавать несколько названий провинций по-тайски (нажмите на провинцию).',
    tel: 'На вывесках магазинов и придорожной рекламе в Таиланде часто есть номер телефона, и стационарный номер сразу показывает местность. Сначала выучите вторую цифру (03 — центр, восток и запад, 04 — Isan, 05 — север, 07 — юг), потом зоны внутри каждой группы с «Какая зона?». Номера, начинающиеся с 06, 08 или 09, не учитывайте: это мобильные или интернет-телефоны. Несколько районов пользуются кодом соседей (Phutthamonthon — 02, Nam Nao — 043, Sam Ngam и Wachirabarami — 055); на карте показан основной код каждой провинции.',
    nom: 'Первое слово названия часто выдаёт регион. Ban значит только «деревня», поэтому читайте слово после него. Mae, San и Sop — это север (Mae Sai, San Kamphaeng, Sop Prap), вплоть до Mae Sot в провинции Tak. Non, Kham и Phon — Isan. Khuan — юг. Kampong — Pattani, Yala или Narathiwat; это маленькие деревни, а на малых дорогах надписи могут быть только на тайском. Две ловушки: Nong встречается везде, в Isan лишь половина таких названий, а Bang и Khlong не обязательно значат центр: их много и на юге, и на востоке.',
  },
  credits:
    'Контуры провинций: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние). Координаты населённых пунктов: <a href="https://www.geonames.org/">GeoNames</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Телефонные коды — по плану нумерации NBTC (Национальной комиссии по телерадиовещанию и телекоммуникациям). Данные собраны для обучения (см. RESEARCH.md в репозитории); координаты приблизительные.',
  data: {
    namePatterns: {
      p0: { where: 'Север, вплоть до Mae Sot в провинции Tak', origin: 'Из северотайского: mae — река, sop — место, где сходятся две реки, san — сухое возвышенное место' },
      p1: { where: 'Isan, северо-восток', origin: 'Из говоров Isan: non — возвышенное место, phon — бугор, kham — место с водой' },
      p2: { where: 'Полуостров, от Chumphon до Songkhla и Satun', origin: 'Из южнотайского: khuan — невысокий холм' },
      p3: { where: 'Крайний юг, где говорят по-малайски: Pattani, Yala и Narathiwat', origin: 'Малайское kampong — «деревня»' },
    },
    phoneZones: {
      '02': { description: 'Bangkok и три соседние провинции (Nonthaburi, Pathum Thani, Samut Prakan); также район Phutthamonthon провинции Nakhon Pathom.' },
      '032': { description: 'Ratchaburi, Phetchaburi, Prachuap Khiri Khan (Hua Hin, Cha-am)' },
      '034': { description: 'Kanchanaburi, Nakhon Pathom, Samut Sakhon, Samut Songkhram' },
      '035': { description: 'Phra Nakhon Si Ayutthaya, Ang Thong, Suphan Buri' },
      '036': { description: 'Lop Buri, Sing Buri, Saraburi' },
      '037': { description: 'Prachin Buri, Nakhon Nayok, Sa Kaeo (Aranyaprathet)' },
      '038': { description: 'Chon Buri (Pattaya, Si Racha), Rayong, Chachoengsao' },
      '039': { description: 'Chanthaburi, Trat' },
      '042': { description: 'Меконгская сторона Isan: Udon Thani, Nong Khai, Bueng Kan, Nong Bua Lamphu, Loei, Sakon Nakhon, Nakhon Phanom, Mukdahan' },
      '043': { description: 'Khon Kaen, Maha Sarakham, Roi Et, Kalasin; также район Nam Nao провинции Phetchabun' },
      '044': { description: 'Nakhon Ratchasima, Buri Ram, Surin, Chaiyaphum' },
      '045': { description: 'Ubon Ratchathani, Si Sa Ket, Yasothon, Amnat Charoen' },
      '053': { description: 'Chiang Mai, Chiang Rai, Lamphun, Mae Hong Son; новые номера начинаются также с 052' },
      '054': { description: 'Lampang, Phrae, Nan, Phayao' },
      '055': { description: 'Phitsanulok, Uttaradit, Sukhothai, Kamphaeng Phet, Tak (Mae Sot); также районы Sam Ngam и Wachirabarami провинции Phichit' },
      '056': { description: 'Nakhon Sawan, Chai Nat, Uthai Thani, Phichit, Phetchabun' },
      '073': { description: 'Крайний юг: Pattani, Yala (Betong), Narathiwat (Su-ngai Kolok)' },
      '074': { description: 'Songkhla (Hat Yai, Sadao), Satun, Phatthalung' },
      '075': { description: 'Nakhon Si Thammarat, Krabi, Trang' },
      '076': { description: 'Phuket, Phang Nga (Takua Pa, Khao Lak)' },
      '077': { description: 'Surat Thani (Ko Samui), Ranong, Chumphon' },
    },
  },
};
