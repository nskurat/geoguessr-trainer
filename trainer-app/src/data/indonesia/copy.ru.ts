import type { CountryCopy } from '../../types/geo';

/*
 * Indonesia's interface text in Russian. Place names stay in Indonesian, as on signs; region
 * names are Indonesian too (Sumatera, Jawa).
 */
export const copyRu: CountryCopy = {
  countryName: 'Индонезия',
  area: 'Юго-Восточная Азия',
  subtitle: 'Провинции, города и телефонные коды: выучите их, а потом тренируйтесь, пока не запомните.',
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
  allAreas: 'Вся Индонезия',
  phoneHint:
    'Номера, начинающиеся с 08, — мобильные и о месте ничего не говорят. Стационарный номер начинается с 02–09: эта цифра — группа островов, следующая сужает до провинции. Jakarta — 021, Bali — 036, Medan — 061.',
  tips: {
    dep: 'Вывески и билборды называют провинцию и, чаще, округ («Kab. Garut»). Utara — север, Selatan — юг, Timur — восток, Barat — запад, Tengah — центр, Tenggara — юго-восток, так что название провинции подсказывает и направление. Учите по одной группе островов с фильтром «Территория»: Sumatera (масличные пальмы, жестяные крыши; рогатые крыши в Sumatera Barat, крыши батаков у озера Toba), Jawa (черепичные крыши, рисовые поля; яванское письмо на вывесках в Yogyakarta и Surakarta, сунданское в Jawa Barat), Bali–Nusa Tenggara (храмовые ворота и балийское письмо на Bali, дальше на восток — более сухие острова с кустарником), Kalimantan (масличные пальмы, мало панорам), Sulawesi (белые заборы с синими или красными полосами, дома бугисов на юге, седловидные крыши тораджей у Rantepao, круглые холмы с кукурузой в Gorontalo) и Maluku. В Papua и Papua Barat нет Street View; их раздел на шесть провинций в 2022 году в игре ничего не меняет. Христианские храмы подсказывают христианские районы: Sulawesi Utara, Nusa Tenggara Timur, земли тораджей и батаков.',
    city: 'Начните с Явы от Jakarta до Surabaya (Bandung, Semarang, Yogyakarta, Malang), потом — крупные города каждого острова: Medan, Padang и Palembang на Суматре; Pontianak, Banjarmasin и Balikpapan на Калимантане; Makassar, Palu и Manado на Сулавеси; Denpasar, Mataram и Kupang вдоль Nusa Tenggara. Жёлтые придорожные столбики называют три города сокращённо, крупнейший сверху: ищите их среди этих названий. Баджадж означает Jakarta, бечак с мотоциклом сбоку — Medan.',
    tel: 'Большинство номеров на вывесках — мобильные («HP» или «WA», начинаются с 08): не обращайте на них внимания. Стационарный номер начинается с группы островов: 02 запад и центр Явы, 03 Восточная Ява, Bali и Nusa Tenggara, 04 Сулавеси, 05 Калимантан, 06 Aceh и север Суматры, 07 остальная Суматра, 09 Maluku и Papua. Следующая цифра сужает до провинции (щёлкните по ней), так что выучите частые коды: 021 Jakarta, 022 Bandung, 024 Semarang, 0274 Yogyakarta, 031 Surabaya, 036 Bali, 037 Lombok и Sumbawa, 038 Nusa Tenggara Timur, 041 Makassar, 043 Manado, 061 Medan, 075 Padang, 076 Pekanbaru. Почтовые индексы в адресах тоже начинаются с цифры региона: от 1 (Jakarta) до 9 (Maluku и Papua).',
  },
  credits:
    'Контуры провинций: BPS – Статистика Индонезии, через <a href="https://data.humdata.org/dataset/cod-ab-idn">OCHA (HDX)</a>, лицензия <a href="https://creativecommons.org/licenses/by/3.0/igo/">CC BY-IGO 3.0</a>, упрощённые. Карта расположения и рельеф: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние). Координаты населённых пунктов: <a href="https://www.geonames.org/">GeoNames</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Телефонные коды — по национальному плану нумерации. Данные собраны для обучения (см. RESEARCH.md в репозитории); координаты приблизительные.',
  data: {
    phoneZones: {
      '02': { name: 'Запад и центр Явы', description: 'Jakarta, Banten, Jawa Barat, Jawa Tengah, Yogyakarta.' },
      '03': { name: 'Восточная Ява, Bali и Nusa Tenggara', description: 'Jawa Timur, Bali, Nusa Tenggara Barat, Nusa Tenggara Timur.' },
      '04': { name: 'Сулавеси', description: 'Sulawesi Tenggara, Sulawesi Selatan, Sulawesi Barat, Sulawesi Tengah, Sulawesi Utara, Gorontalo.' },
      '05': { name: 'Калимантан', description: 'Kalimantan Selatan, Kalimantan Tengah, Kalimantan Barat, Kalimantan Timur, Kalimantan Utara.' },
      '06': { name: 'Aceh и север Суматры', description: 'Sumatera Utara, Aceh.' },
      '07': { name: 'Центр и юг Суматры', description: 'Sumatera Selatan, Bangka Belitung, Bengkulu, Lampung, Jambi, Sumatera Barat, Riau, Kepulauan Riau.' },
      '09': { name: 'Maluku и Papua', description: 'Maluku, Maluku Utara, Papua, Papua Barat.' },
    },
  },
};
