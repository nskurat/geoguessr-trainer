import type { CountryCopy } from '../../types/geo';

/*
 * Kenya's interface text in Russian. Place names, the study groups' names included, stay as in the data;
 * only country names and descriptive words are translated.
 */
export const copyRu: CountryCopy = {
  countryName: 'Кения',
  area: 'Восточная Африка',
  subtitle: 'Округа и города: изучите их, а потом тренируйтесь, пока не запомните.',
  setLabels: {
    dep: 'Округа',
    city: 'Города',
  },
  regionTerm: {
    one: 'Регион',
    many: 'Регионы',
    counted: { one: 'регион', few: 'региона', many: 'регионов', other: 'региона' },
  },
  departmentTerm: {
    one: 'Округ',
    many: 'Округа',
    counted: { one: 'округ', few: 'округа', many: 'округов', other: 'округа' },
  },
  seatLabel: 'Центр округа',
  allAreas: 'Вся Кения',
  phoneHint: '',
  tips: {
    dep: 'Название округа (County) часто пишут на вывесках, билбордах и плакатах, а Google Maps показывает границы округов, но не их названия: выучите все 47. Берите по одному региону с фильтром «Территория»; семь регионов — учебные группы, а не официальные. Названия округа нет? Ищите адрес: в «P.O. Box 123-20100» цифры после дефиса — почтовый индекс, и первая из них указывает на часть страны: 0 — Nairobi и окрестности, 1 — нагорье вокруг Nyeri, 2 — Nakuru, Kericho и Narok, 3 — западное нагорье и Turkana, 4 — Kisumu, Kisii и Migori, 5 — Kakamega и Bungoma, 6 — Embu, Meru и Marsabit, 7 — северо-восток, 8 — побережье, 9 — Machakos и Kitui. Это ориентир, а не граница: как минимум в восьми округах первых цифр две. P.O. Box без второго номера ничего не говорит о месте, как и мобильные номера (07, 01).',
    city: 'Название города часто стоит сразу после номера P.O. Box, поэтому учите города вместе с округами. Помогает и начало названия деревни: Kap-, Kip- и Chep- — западное нагорье (Nandi, Kericho, Baringo), Gi- — нагорье к северу от Nairobi, Nya- — юго-запад вокруг Kisii и озера Виктория, Mwa- — юг побережья. За пределами юго-запада покрытие идёт в основном по главным дорогам. Дорогу из Mombasa через Nairobi и Nakuru в Eldoret Google Maps подписывает A8, а в старых источниках это A109 и A104. На сухом востоке Garissa, Hola и Garsen стоят один за другим вдоль реки Tana, текущей к океану. Место уточняет ландшафт: ровно и сухо на востоке и на большей части севера, зелёные поля и высокие эвкалипты на крайнем западе, кокосовые пальмы на побережье. Чтобы увидеть, где нагорья, включите «Рельеф» в режиме «Изучение».',
  },
  credits:
    'Контуры округов: IEBC, через <a href="https://data.humdata.org/dataset/cod-ab-ken">OCHA (HDX)</a>, лицензия <a href="https://creativecommons.org/licenses/by/3.0/igo/">CC BY-IGO 3.0</a>, упрощённые; спорный треугольник Илеми не показан. Карта расположения и рельеф: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние). Координаты населённых пунктов: <a href="https://www.geonames.org/">GeoNames</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Данные собраны для учёбы (см. RESEARCH.md в репозитории); координаты приблизительны, а не для геодезии.',
};
