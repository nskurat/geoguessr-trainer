import type { CountryCopy } from '../../types/geo';

/*
 * Vietnam's interface text in Russian. Place names stay in Vietnamese with their diacritics, as
 * on signs; region names are Vietnamese too (as Thailand's are Thai).
 */
export const copyRu: CountryCopy = {
  countryName: 'Вьетнам',
  area: 'Юго-Восточная Азия',
  subtitle: 'Провинции в границах до 2025 года, города и телефонные коды: выучите их, а потом тренируйтесь, пока не запомните.',
  setLabels: {
    dep: 'Провинции (до 2025)',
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
  plateLabel: 'Коды на номерах (до 2025)',
  successorLabel: 'С июля 2025 в составе',
  allAreas: 'Весь Вьетнам',
  phoneHint:
    'Десятизначные номера, начинающиеся с 03, 05, 07, 08 или 09, — мобильные и о месте ничего не говорят. Стационарный номер начинается с 02, следующая цифра идёт примерно с севера на юг, а последняя называет провинцию. Hà Nội — 024, TP Hồ Chí Minh — 028.',
  tips: {
    dep: 'На вывесках магазинов пишут адрес, который заканчивается провинцией: «tỉnh Thanh Hóa», «TP. Hà Nội», иногда только инициалами (TG — Tiền Giang). Почти все панорамы сняты до объединения в июле 2025 года, поэтому учите эти 63 провинции, а не нынешние 34: щёлкните по провинции, чтобы увидеть её коды на номерах и провинцию, в составе которой она с 2025 года. Адрес со словом «huyện» или «quận» — из времён до реформы, упразднившей районы. Учите по одному региону с фильтром «Территория»: Tây Bắc (горы на северо-западе, дома на сваях), Đông Bắc (холмы до китайской границы, сосны Кхаси в Lạng Sơn и Quảng Ninh), Đồng bằng sông Hồng (плоская дельта Красной реки, высокие узкие дома), Bắc Trung Bộ и Duyên hải Nam Trung Bộ (длинное побережье вдоль QL1), Tây Nguyên (красная почва, кофе и перец), Đông Nam Bộ (вокруг TP Hồ Chí Minh, плантации гевеи) и Đồng bằng sông Cửu Long (дельта Меконга: каналы, одноэтажные дома). Две цифры, нарисованные на грузовике, — код его номера.',
    city: 'Начните с городов на QL1, дороге вдоль всего побережья от Lạng Sơn до Cà Mau: Hà Nội, Thanh Hóa, Vinh, Đồng Hới, Huế, Đà Nẵng, Quy Nhơn, Nha Trang, Phan Thiết, TP Hồ Chí Minh, Cần Thơ, Cà Mau. Потом — внутренние: Lào Cai и Điện Biên Phủ на северо-западе, Pleiku, Buôn Ma Thuột и Đà Lạt на плато. Придорожные столбики показывают номер дороги и расстояние до ближайших городов: читайте их.',
    tel: 'Большинство номеров на вывесках — мобильные (03, 05, 07, 08, 09): не обращайте на них внимания. Стационарный номер начинается с 02, а следующая цифра идёт примерно с севера на юг: 020 северо-восток, 021 северо-запад, 022 дельта Красной реки, 024 Hà Nội, 023 узкий центр, 025 южно-центральное побережье, 026 плато, 027 окрестности TP Hồ Chí Minh и верхняя дельта, 028 TP Hồ Chí Minh, 029 нижняя дельта. Последняя цифра называет провинцию (щёлкните по ней). Два исключения: 025 — это ещё Đồng Nai и Vũng Tàu, а у Vĩnh Long и Bến Tre — 027. На старых нарисованных вывесках остались коды до 2017 года (04 Hà Nội, 08 TP Hồ Chí Minh). С 2025 года объединённые провинции могут перейти на один общий код; старые пока действуют.',
  },
  credits:
    'Контуры провинций (границы до объединения 2025 года): <a href="https://www.geoboundaries.org/">geoBoundaries</a> (общественное достояние). Карта расположения и рельеф: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние). Координаты населённых пунктов: <a href="https://www.geonames.org/">GeoNames</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Телефонные коды — по национальному плану нумерации; коды на номерах — по спискам Министерства общественной безопасности. Данные собраны для обучения (см. RESEARCH.md в репозитории); координаты приблизительные.',
  data: {
    phoneZones: {
      '020': { name: 'Северо-восток', description: 'Quảng Ninh, Bắc Giang, Lạng Sơn, Cao Bằng, Tuyên Quang, Thái Nguyên, Bắc Kạn: холмы северо-востока и побережье до китайской границы.' },
      '021': { name: 'Северо-запад и верхняя Красная река', description: 'Phú Thọ, Vĩnh Phúc, Sơn La, Lai Châu, Lào Cai, Điện Biên, Yên Bái, Hòa Bình, Hà Giang: горы северо-запада, а также Hà Giang на крайнем севере и Phú Thọ с Vĩnh Phúc в вершине дельты.' },
      '022': { name: 'Дельта Красной реки', description: 'Hải Dương, Hưng Yên, Bắc Ninh, Hải Phòng, Hà Nam, Thái Bình, Nam Định, Ninh Bình: плоская дельта вокруг Hà Nội (у него свой код 024).' },
      '023': { name: 'Северо-центральное побережье и Quảng Nam', description: 'Thanh Hóa, Nghệ An, Hà Tĩnh, Quảng Bình, Quảng Trị, Thừa Thiên Huế, Đà Nẵng, Quảng Nam: от Thanh Hóa вниз по узкому центру до Quảng Nam.' },
      '024': { description: 'Hà Nội: 024 и цифра оператора.' },
      '025': { name: 'Южно-центральное побережье, Đồng Nai и Vũng Tàu', description: 'Quảng Ngãi, Bình Định, Phú Yên, Khánh Hòa, Ninh Thuận, Bình Thuận на побережье, а также Đồng Nai и Bà Rịa–Vũng Tàu к востоку от TP Hồ Chí Minh: зона не сплошная.' },
      '026': { name: 'Центральное плато', description: 'Kon Tum, Gia Lai, Đắk Lắk, Đắk Nông, Lâm Đồng.' },
      '027': { name: 'Юго-восток и верхняя дельта Меконга', description: 'Bình Phước, Bình Dương, Tây Ninh вокруг TP Hồ Chí Minh и Long An, Tiền Giang, Đồng Tháp, Vĩnh Long, Bến Tre в верхней дельте.' },
      '028': { description: 'TP Hồ Chí Minh: 028 и цифра оператора.' },
      '029': { name: 'Нижняя дельта Меконга', description: 'Cần Thơ, Hậu Giang, Sóc Trăng, Trà Vinh, An Giang, Kiên Giang, Bạc Liêu, Cà Mau.' },
    },
  },
};
