import type { CountryCopy } from '../../types/geo';

/*
 * Slovakia's interface text in Russian. Place and river names stay in their official Slovak
 * form, as on the map and on signs; only country names, seas and descriptive words are translated.
 */
export const copyRu: CountryCopy = {
  countryName: 'Словакия',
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
  seatLabel: 'Столица',
  allAreas: 'Вся Словакия',
  phoneHint: '',
  tips: {
    dep: 'Каждый край назван по своей столице: выучите восемь столиц — и будете знать восемь краёв. Стационарный номер на вывеске уточняет место: кодам посвящён раздел «Телефонные коды». Ровные поля до самого горизонта — это юго-запад; равнина с холмами далеко позади — юго-восток; высокие горы — север. На буквы номерных знаков не смотрите: с 2023 года они больше не обозначают район.',
    city: 'Читайте в названии старый регион: Liptovský и Oravský — это край Žilinský; Spišský и Spišská — окрестности Poprad и Spišská Nová Ves на востоке. Второе название по-венгерски — южная полоса от Dunajská Streda до юго-востока; второе название кириллицей (по-русински) — северо-восток края Prešovský. Дорожные знаки указывают на следующий большой город, поэтому знайте, в какую сторону лежит каждый. Жёлтые круги на бетонных столбах встречаются в основном вокруг Nitra и Trnava.',
    riv: 'Река есть в названиях деревень: nad Váhom, nad Hronom, nad Topľou, nad Laborcom — это «на реке» Váh, Hron, Topľa, Laborec. Váh описывает дугу от Татр через Žilina и Trenčín до Komárno, и рядом с ним идёт автомагистраль; Hron пересекает центр через Banská Bystrica и Zvolen; Hornád протекает через Košice; Topľa и Laborec текут по северо-востоку. Изучайте реку с фильтром «Река», где её города идут от истока до устья, потом выберите «Разместить города».',
    tel: 'Читайте начало стационарного номера на вывеске или фургоне: три цифры, а для Bratislava только 02. 041 — это Žilina. Каждый код назван по одному городу, поэтому учите код вместе с городом. Первые цифры показывают сторону страны: 02 — Bratislava, 03x — запад, 04x — центр, 05x — восток. Ловушка — край Trenčiansky: он на западе, но рядом с 032 имеет 042 (Považská Bystrica) и 046 (Prievidza). Шесть кодов общие для двух или трёх краёв: 034 — это Senica, Malacky и Myjava, а 033 — Trnava и Pezinok. После +421 ноль не пишут: +421 41 — это 041. На 09 (мобильные), 0800 и 0850 не обращайте внимания: они действуют по всей стране. Почтовый индекс — другой номер: пять цифр, пишется 010 01.',
  },
  credits:
    'Контуры краёв, отмывка рельефа и большинство русел: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние); остальные русла нарисованы вручную. Координаты населённых пунктов: <a href="https://www.geonames.org/">GeoNames</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Города и реки собраны для учёбы (см. RESEARCH.md в репозитории); координаты и русла приблизительны, а не для геодезии.',
  data: {
    rivers: {
      r0: { flowsInto: 'Чёрное море в Румынии' },
      r1: { flowsInto: 'Dunaj у Komárno' },
      r2: { flowsInto: 'Dunaj у Štúrovo' },
      r3: { flowsInto: 'Váh у Komoča' },
      r4: { flowsInto: 'Dunaj к востоку от Štúrovo, на границе с Венгрией' },
      r5: { flowsInto: 'Váh у Kraľovany' },
      r6: { flowsInto: 'Sajó (Slaná) в Венгрии' },
      r7: { flowsInto: 'Ondava у Parchovany' },
      r8: { flowsInto: 'Latorica на юго-востоке' },
    },
  },
};
