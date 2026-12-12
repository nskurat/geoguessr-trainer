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
  },
  credits:
    'Контуры штатов: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние), по границам, которые контролирует Индия; ледник Siachen не показан. Карта-локатор и рельеф: Natural Earth. Координаты городов: <a href="https://www.geonames.org/">GeoNames</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Коды на номерах — по сериям региональных транспортных офисов. Данные собраны для учёбы (см. RESEARCH.md в репозитории); координаты приблизительные, не для геодезии, и границы не означают поддержки чьих-либо претензий.',
};
