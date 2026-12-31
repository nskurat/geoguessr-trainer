import type { CountryCopy } from '../../types/geo';

/*
 * France's interface text in Russian. Place names stay in their official French form,
 * as on the map and on road signs; only the country name, English exonyms and
 * descriptive words are translated.
 */

/** Where each river flows, by the English text in rivers.json. */
const into = {
  channel: 'Ла-Манш',
  atlantic: 'Атлантический океан',
  mediterranean: 'Средиземное море',
  northSea: 'Северное море',
  gironde: 'эстуарий Gironde',
};

export const copyRu: CountryCopy = {
  countryName: 'Франция',
  area: 'Европа',
  subtitle:
    'Регионы, департаменты, города, реки, телефонные зоны и части названий: изучите их, а потом тренируйтесь, пока не запомните.',
  setLabels: {
    reg: 'Регионы',
    dep: 'Департаменты',
    city: 'Города',
    riv: 'Реки',
    tel: 'Телефонные коды',
    nom: 'Части названий',
  },
  regionTerm: {
    one: 'Регион',
    many: 'Регионы',
    counted: { one: 'регион', few: 'региона', many: 'регионов', other: 'региона' },
  },
  departmentTerm: {
    one: 'Департамент',
    many: 'Департаменты',
    counted: { one: 'департамент', few: 'департамента', many: 'департаментов', other: 'департамента' },
  },
  seatLabel: 'Префектура',
  plateLabel: 'Номерные знаки заканчиваются на',
  codeLabel: 'Номер департамента',
  credits:
    'Контуры департаментов: <a href="https://github.com/VictorCazanave/svg-maps/tree/master/packages/france.departments">France departments map</a>, автор Victor Cazanave (svg-maps), лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Карта-локатор: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние). Исторические телефонные зоны: <a href="https://www.arcep.fr/la-regulation/grands-dossiers-thematiques-transverses/la-numerotation.html">план нумерации ARCEP</a> и таблица кодов во французской Википедии. Координаты, русла рек и типы названий приблизительны и собраны для учёбы, а не для геодезии.',
  allAreas: 'Вся Франция',
  phoneHint:
    'С 2023 года в метрополии Франции префикс стационарного номера не обязательно соответствует местоположению. Префикс на вывеске — подсказка, а не доказательство.',
  tips: {
    reg: 'Начните с контура: Bretagne и Normandie на северо-западе, Grand Est вдоль границы с Германией, Occitanie и PACA на юге. Потом тренируйтесь, пока каждый регион не станет зелёным с первой попытки.',
    dep: 'Изучайте по одному региону с фильтром «Территория», потом переключитесь на «Вся Франция». Для номерных знаков выберите «Спрашивать: Номер»: две цифры справа на французском номерном знаке — это департамент.',
    tel: 'Тренируйте «Какая зона?» у старых границ: сравните 04 в Cantal и 05 в соседнем Aveyron. Если на вывеске есть стационарный номер, проверьте, совпадает ли его старая зона с другой подсказкой.',
    nom: 'Выберите часть названия, чтобы увидеть её местность и примеры. «Часть названия → местность» тренирует сами закономерности; «Настоящие названия» даёт реальные населённые пункты, которые нужно разместить, — именно их вы видите на дорожных знаках. Запомните классическую тройку: одно латинское окончание стало -y на севере, -é на западе и -ac на юге.',
    riv: 'Изучайте реку с фильтром «Река»: он приближает реку и перечисляет её города по порядку от истока до устья. Потом выберите «Разместить города». Название вроде Bar-sur-Seine подсказывает реку, а вам нужно знать, в каком месте на ней стоит город.',
    city: 'С фильтром «Территория» изучайте города одного региона, потом практикуйтесь по всей стране. Названия меньших городов появляются при увеличении.',
  },
  data: {
    phoneZones: {
      '01': { description: 'Paris и департаменты Île-de-France' },
      '02': { name: 'Северо-запад', description: 'Bretagne, Normandie, Pays de la Loire, Centre-Val de Loire' },
      '03': { name: 'Северо-восток', description: 'Hauts-de-France, Grand Est, Bourgogne-Franche-Comté' },
      '04': {
        name: 'Юго-восток',
        description: 'Auvergne-Rhône-Alpes, PACA, Corse и лангедокская часть Occitanie (11, 30, 34, 48, 66)',
      },
      '05': { name: 'Юго-запад', description: 'Nouvelle-Aquitaine и тулузская часть Occitanie' },
    },
    namePatterns: {
      p0: {
        where: 'Bretagne, преимущественно запад (бретоноязычная Нижняя Бретань)',
        origin: 'Бретонские слова: plou — приход, ker — деревня, tré — хутор, lan — обитель, loc — святое место',
      },
      p1: {
        where: 'Alsace и немецкоязычный восток Moselle',
        origin: 'Германские: heim — дом, weiler — хутор, dorf — деревня',
      },
      p2: { where: 'Moselle и север Lorraine', origin: 'Германские -ingen и -dorf, офранцуженные в -ange' },
      p3: {
        where: 'Французская Фландрия (север Nord и Pas-de-Calais)',
        origin: 'Фламандские: hem — дом, beek — ручей, zele — жилище, kerk — церковь',
      },
      p4: {
        where: 'Picardie, Champagne, Lorraine и Artois',
        origin: 'Поместье франкской эпохи: court — усадьба, обычно после личного имени',
      },
      p5: {
        where: 'Прежде всего Normandie, а также Lorraine и север',
        origin: 'Латинское villa, сельское поместье; очень густо в Normandie и Pays de Caux',
      },
      p6: {
        where: 'Île-de-France, Bourgogne, Champagne, Picardie',
        origin: 'Галло-римское -acum, которое на севере и в центре превратилось в -y',
      },
      p7: {
        where: 'Запад: Anjou, Maine, Touraine, восточная Bretagne, Poitou',
        origin: 'То же -acum, которое на западе превратилось в -é',
      },
      p8: {
        where: 'Юго-запад и юг центра: Limousin, Périgord, Quercy, Auvergne, Charentes, Bordelais',
        origin: 'То же -acum, которое в окситанских землях сохранилось как -ac',
      },
      p9: {
        where: 'Lyonnais, Ain, Bugey, север Isère, долина Loire у Saint-Étienne',
        origin: 'То же -acum во франкопровансальских землях',
      },
      p10: {
        where: 'Savoie, Haute-Savoie, Pays de Gex',
        origin: 'Савойское написание; последняя буква обычно не произносится',
      },
      p11: { where: 'Восточный Languedoc: Gard и Hérault', origin: 'Окситанская форма латинского окончания -anicus' },
      p12: {
        where: 'Гасконь: Landes, Béarn, Bigorre, Gers, юг Gironde',
        origin: 'Доримское аквитанское окончание, родственное баскскому языку',
      },
      p13: {
        label: 'tx, -berry, -guy (баскские)',
        where: 'Французская Страна Басков, запад Pyrénées-Atlantiques',
        origin: 'Баскское написание: tx, berri — новый, itsas — море',
      },
      p14: {
        label: '-o, -acciu (похожие на итальянские)',
        where: 'Corse',
        origin: 'Корсиканский язык, близкий к тоскано-итальянскому',
      },
      p15: { label: 'Ll-, -à (каталанские)', where: 'Pyrénées-Orientales (Roussillon)', origin: 'Каталанское написание' },
    },
    rivers: {
      r0: { flowsInto: into.channel },
      r1: { flowsInto: into.atlantic },
      r2: { flowsInto: into.mediterranean },
      r3: { flowsInto: into.gironde },
      r4: { flowsInto: into.gironde },
      r5: { flowsInto: 'Garonne' },
      r6: { flowsInto: 'Garonne' },
      r7: { flowsInto: into.northSea },
      r8: { flowsInto: 'Rhine' },
      r9: { flowsInto: into.northSea },
      r10: { flowsInto: 'Seine' },
      r11: { flowsInto: 'Seine' },
      r12: { flowsInto: 'Oise' },
      r13: { flowsInto: into.channel },
      r14: { flowsInto: 'Rhône' },
      r15: { flowsInto: 'Saône' },
      r16: { flowsInto: 'Loire' },
      r17: { flowsInto: 'Loire' },
      r18: { flowsInto: 'Loire' },
      r19: { flowsInto: into.atlantic },
      r20: { flowsInto: 'Seine' },
      r21: { flowsInto: 'Rhône' },
      r22: { flowsInto: 'Rhône' },
      r23: { flowsInto: into.atlantic },
      r24: { flowsInto: into.atlantic },
      r25: { flowsInto: 'Seine' },
      r26: { flowsInto: 'Seine' },
      r27: { flowsInto: 'Loire (под названием Maine)' },
      r28: { flowsInto: into.channel },
      r29: { flowsInto: into.mediterranean },
    },
  },
};
