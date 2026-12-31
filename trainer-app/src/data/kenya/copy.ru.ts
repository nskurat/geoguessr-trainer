import type { CountryCopy } from '../../types/geo';

/*
 * Kenya's interface text in Russian. Place names, the study groups' names included, stay as in the data;
 * only country names and descriptive words are translated.
 */
export const copyRu: CountryCopy = {
  countryName: 'Кения',
  area: 'Восточная Африка',
  subtitle: 'Округа, города, почтовые индексы и начала названий: изучите их, а потом тренируйтесь, пока не запомните.',
  setLabels: {
    dep: 'Округа',
    city: 'Города',
    tel: 'Почтовые индексы',
    nom: 'Начала названий',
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
    dep: 'Название округа (County) часто пишут на вывесках, билбордах и плакатах, а Google Maps показывает границы округов, но не их названия: выучите все 47. Берите по одному региону с фильтром «Территория»; семь регионов — учебные группы, а не официальные. Названия округа нет? Ищите адрес с почтовым индексом: им посвящён раздел «Почтовые индексы».',
    city: 'Название города часто стоит сразу после номера P.O. Box, поэтому учите города вместе с округами. За пределами юго-запада покрытие идёт в основном по главным дорогам. Дорогу из Mombasa через Nairobi и Nakuru в Eldoret Google Maps подписывает A8, а в старых источниках это A109 и A104. На сухом востоке Garissa, Hola и Garsen стоят один за другим вдоль реки Tana, текущей к океану. Место уточняет ландшафт: ровно и сухо на востоке и на большей части севера, зелёные поля и высокие эвкалипты на крайнем западе, кокосовые пальмы на побережье. Чтобы увидеть, где нагорья, включите «Рельеф» в режиме «Изучение».',
    tel: 'В «P.O. Box 123-20100» цифры после дефиса — почтовый индекс. Первые три из них принадлежат одному главному отделению (201 — Nakuru) и обычно указывают на один округ. Название города часто стоит сразу после них. Одна первая цифра — это лишь часть страны: 0 — Nairobi и окрестности, 1 — нагорье вокруг Nyeri, 2 — Nakuru, Kericho и Narok, 3 — западное нагорье и Turkana, 4 — Kisumu, Kisii и Migori, 5 — Kakamega и Bungoma, 6 — Embu, Meru и Marsabit, 7 — северо-восток, 8 — побережье, 9 — Machakos и Kitui. Это ориентир, а не граница: в восьми округах первых цифр две, например в Laikipia есть 104 (Nanyuki) и 203 (Rumuruti). Коды от 001 до 008, кроме 002, — это в основном Nairobi, а 002 — в основном города вокруг него. P.O. Box без второго номера ничего не говорит о месте, как и мобильные номера (07, 01). В телефонных кодах цифры другие: Nakuru — это 051 в телефоне и 201 на почте.',
    nom: 'Начало названия деревни часто выдаёт регион, потому что каждый народ называет места на своём языке. Kap-, Kip- и Chep- — западное нагорье, где живут календжин, Git- и Gat- — нагорье кикуйю к северу от Nairobi, Ky- и Kith- — юго-восток, земля камба, Nya- — юго-запад вокруг Kisii и озера Виктория, Ol- — земли масаев и Laikipia, Mwa- — побережье и холмы Taita. Двух соседей различают k и g: Kith- — это в основном камба, Gith- — кикуйю. Исключения: Nakuru лежит между этими землями, и там есть и Kap-, и Git- с Gat-; Kap- и Chep- встречаются также на горе Элгон (Kapsokwony) и в Trans Nzoia; Kipini — на побережье; Kith- есть в Meru; Nyahururu и Nyandarua — в центральном нагорье; Olenguruone — в Nakuru; Mwala — в Machakos. Наименее надёжны Ol- и Mwa-: около четверти таких названий — в других местах.',
  },
  credits:
    'Контуры округов: IEBC, через <a href="https://data.humdata.org/dataset/cod-ab-ken">OCHA (HDX)</a>, лицензия <a href="https://creativecommons.org/licenses/by/3.0/igo/">CC BY-IGO 3.0</a>, упрощённые; спорный треугольник Илеми не показан. Карта расположения и рельеф: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние). Координаты населённых пунктов и почтовые индексы: <a href="https://www.geonames.org/">GeoNames</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Данные собраны для учёбы (см. RESEARCH.md в репозитории); координаты приблизительны, а не для геодезии.',
  data: {
    namePatterns: {
      p0: { where: 'Западное нагорье: Nandi, Kericho, Bomet, Baringo, Uasin Gishu, Elgeyo-Marakwet и West Pokot', origin: 'Из языка календжин: kap- — «место, принадлежащее кому-то», усадьба. С kip- и chep- начинаются и многие мужские и женские имена' },
      p1: { where: 'Центральное нагорье: от Kiambu через Murang\'a, Nyeri и Kirinyaga до Embu', origin: 'Два префикса языка кикуйю, kĩ- и ka-: перед t и th их k переходит в g' },
      p2: { where: 'Земля камба к юго-востоку от Nairobi: Machakos, Makueni и Kitui', origin: 'Префикс kĩ- языка камба, перед гласной — ky-. Камба сохраняет k там, где в кикуйю g: Kith-, а не Gith-. Kith- встречается и в Meru' },
      p3: { where: 'Юго-запад: Kisii, Nyamira и округа вокруг озера Виктория', origin: 'В названиях народа гусии nya- — место, где чего-то много: Nyamache — где полно воды. Так начинаются и многие названия в округах народа луо' },
      p4: { where: 'Земли масаев на юге, Kajiado и Narok, и плато Laikipia и Nyandarua', origin: 'Префикс мужского рода в языке масаев, как в ol-doinyo — гора. За пределами этой территории: Olenguruone в Nakuru, Ol Donyo Sabuk в Machakos' },
      p5: { where: 'Побережье и холмы Taita: Kwale, Kilifi, Mombasa и Taita Taveta', origin: 'В именах народа таита mwa- — «дитя такого-то». За пределами этой территории: Mwala в Machakos' },
    },
  },
};
