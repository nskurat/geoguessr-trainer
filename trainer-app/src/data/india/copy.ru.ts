import type { CountryCopy } from '../../types/geo';

/*
 * India's interface text in Russian. Place, state, region and river names stay in English, as on
 * the map and on signs; only the country name, the names of scripts and descriptive words are
 * translated. Term choices: src/i18n/README.md.
 */
export const copyRu: CountryCopy = {
  countryName: 'Индия',
  area: 'Южная Азия',
  subtitle: 'Штаты, союзные территории и города: изучите их, а потом тренируйтесь, пока не запомните.',
  setLabels: {
    dep: 'Штаты и союзные территории',
    city: 'Города',
    nom: 'Окончания названий',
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
  plateLabel: 'Код на номерах',
  allAreas: 'Вся Индия',
  phoneHint: '',
  tips: {
    dep: 'Сначала читайте письмо: оно сужает штат сильнее всего. Гурмукхи — Punjab; гуджарати, без черты сверху, — Gujarat и Daman and Diu; ория, с круглыми дугами над буквами, — Odisha; каннада — Karnataka; телугу, с галочками сверху, — Andhra Pradesh и Telangana; тамильское — Tamil Nadu и Puducherry; малаялам, круглое и в завитках, — Kerala; письмо мейтей — Manipur. Бенгальское — West Bengal и Tripura, а если видите ৰ или ৱ — Assam. Mizoram пишет на языке мизо латиницей, а вывески в Meghalaya почти все на английском. Деванагари покрывает десять хиндиязычных единиц от Himachal Pradesh и Rajasthan до Bihar и Chhattisgarh, а также маратхи в Maharashtra (ищите ळ), конкани в Goa и непальский в Sikkim: там решают столбы, почва и деревья. Изучайте по одному региону с фильтром «Территория»: регионы — учебная группировка штатов с общими признаками, а не официальная. Chandigarh — отдельная территория и столица сразу Punjab и Haryana. Yamuna отделяет Haryana от Uttar Pradesh, Chambal — Rajasthan от Madhya Pradesh. Код на номерах есть на каждой карточке; Street View размывает номера, но грузовики часто рисуют код на кузове.',
    city: 'Покрытие в основном идёт вдоль шоссе, поэтому учите города на них; указатели и километровые столбики называют следующий город и расстояние до него, обычно на английском и местным письмом. Закрепите каждый штат на его столице и крупнейшем городе. Несколько городов переименовали: Bangalore теперь Bengaluru, Allahabad — Prayagraj, Port Blair — Sri Vijaya Puram, и на старых снимках может быть старое название. Телефонные коды учить не стоит, кроме крупных городов (011 — Delhi, 022 — Mumbai, 033 — Kolkata, 044 — Chennai, 080 — Bengaluru, 040 — Hyderabad): они покрывают округа, а не штаты, и на большинстве вывесок — мобильные номера. Названия меньших городов появляются при увеличении.',
    nom: 'Окончания помогают там, где не помогает письмо: Telangana и Andhra Pradesh оба пишут на телугу, а деванагари охватывает край от Rajasthan до Jharkhand и Maharashtra. В Telangana -gudem, -pet и -pally; Andhra Pradesh пишет те же слова как -palle и -peta и добавляет -valasa на северо-востоке. На деванагари -gaon и -wadi указывают на Maharashtra, -dih на Jharkhand, -sar на пустыню Тар на севере Rajasthan, а -wala на Punjab и запад Haryana. -pur, -nagar и -abad встречаются везде и ничего не говорят; -halli в Karnataka и -patti в Tamil Nadu лишь подтверждают то, что уже сказало письмо.',
  },
  credits:
    'Контуры штатов: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние), по границам, которые контролирует Индия; ледник Siachen не показан. Карта-локатор и рельеф: Natural Earth. Координаты городов: <a href="https://www.geonames.org/">GeoNames</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Коды на номерах — по сериям региональных транспортных офисов. Данные собраны для учёбы (см. RESEARCH.md в репозитории); координаты приблизительные, не для геодезии, и границы не означают поддержки чьих-либо претензий.',
  data: {
    namePatterns: {
      p0: {
        where: 'Telangana: -gudem и -pet прежде всего на севере и востоке, -pally в написании, принятом в Telangana (Andhra Pradesh пишет -palle)',
        origin: 'Телугу: gudem (поселение), pet от peta (торговый городок), palli (деревня)',
      },
      p1: {
        where: 'Andhra Pradesh: -palle повсюду, -valasa на северо-востоке вокруг Srikakulam и Vizianagaram, -peta в торговых городках побережья',
        origin: 'Телугу, как и за границей штата, но в написании -palle и -peta; valasa (поселение переселенцев)',
      },
      p2: {
        where: 'Maharashtra, где пишут на деванагари, как в хиндиязычном поясе: -gaon везде, -wadi чаще на западе, от Pune до Kolhapur и Konkan',
        origin: 'Маратхи: gaon (деревня), wadi (хутор, сад); в Assam тоже есть -gaon, но своим письмом',
      },
      p3: {
        where: 'Прежде всего Jharkhand, а также юг Bihar и север Chhattisgarh',
        origin: 'Хинди и местные языки: dih (холм, место старой деревни)',
      },
      p4: {
        where: 'Север Rajasthan, в пустыне Тар вокруг Bikaner, Churu и Nagaur',
        origin: 'Раджастхани: sar от sarovar (озеро, водоём), деревенский пруд пустыни',
      },
      p5: {
        where: 'Punjab и запад Haryana, чаще всего вдоль границ Sirsa и Firozpur',
        origin: 'Панджаби и хинди: wala («чей», «принадлежащий»), от основателя или приметы местности',
      },
    },
  },
};
