import type { CountryCopy } from '../../types/geo';

/*
 * Germany's interface text in Russian. Place and river names stay in their official
 * German form, as on the map and on signs; only the country name, seas and descriptive
 * words are translated.
 */

const northSea = 'Северное море';

export const copyRu: CountryCopy = {
  countryName: 'Германия',
  area: 'Европа',
  subtitle:
    'Земли, города, реки и окончания названий: изучите их, а потом тренируйтесь, пока не запомните.',
  setLabels: {
    dep: 'Земли',
    city: 'Города',
    riv: 'Реки',
    nom: 'Окончания названий',
  },
  regionTerm: {
    one: 'Макрорегион',
    many: 'Макрорегионы',
    counted: { one: 'макрорегион', few: 'макрорегиона', many: 'макрорегионов', other: 'макрорегиона' },
  },
  departmentTerm: {
    one: 'Земля',
    many: 'Земли',
    counted: { one: 'земля', few: 'земли', many: 'земель', other: 'земли' },
  },
  seatLabel: 'Столица',
  allAreas: 'Вся Германия',
  phoneHint: '',
  tips: {
    dep: 'Изучайте по одному макрорегиону с фильтром «Территория», потом переключитесь на «Вся Германия». Четыре макрорегиона — учебная группировка, а не официальная: Nord, West, Süd и Ost; Ost — бывшая Восточная Германия вместе с Berlin — имеет самые явные признаки (названия на -ow и -itz, телефонные коды 03). Привязывайте каждую землю к её столице. Телефонные коды на вывесках магазинов — быстрая проверка, хотя их зоны не совпадают с границами земель: 04 — север, 08 — юг Bayern, 09 — север Bayern.',
    city: 'Покрытие плотное везде, поэтому изучайте города по одному макрорегиону с фильтром «Территория», потом по всей стране. Дорожные знаки указывают на следующий большой город, поэтому знайте, в какую сторону лежит каждый. Номер автобана на тех же знаках тоже сужает поиск: нечётные идут с севера на юг, чётные — с запада на восток, а первая цифра двузначного номера — регион (1 — восток, 2 — север, 3 — Niedersachsen, 4 — Ruhrgebiet, 5 — Niederrhein, 6 — юго-запад, 7 — Franken и Thüringen, 8 — Baden-Württemberg, 9 — крайний юг). Названия меньших городов появляются при увеличении.',
    riv: 'Названия городов часто содержат реку: Frankfurt am Main, Frankfurt (Oder), Halle (Saale), Limburg an der Lahn. Изучайте реку с фильтром «Река», где её города идут от истока до устья, потом выберите «Разместить города», чтобы знать, где на реке лежит каждый.',
    nom: 'Выберите окончание, чтобы увидеть его ареал и примеры. Главное деление: -ow и -itz на бывшем славянском востоке против -ing в Altbayern и -ingen в Schwaben, а -heim идёт вдоль Rhein от Mainz до Karlsruhe; дальше уголки: -büll и -by у Дании, -siel и -fehn в Ostfriesland, -weiler в Pfalz и Saarland, -leben и -rode вокруг Harz. -dorf и -hausen есть везде и ничего не говорят.',
  },
  credits:
    'Контуры земель и русла рек: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние). Координаты населённых пунктов: <a href="https://www.geonames.org/">GeoNames</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Города, реки и окончания названий собраны для учёбы (см. RESEARCH.md в репозитории); координаты и русла приблизительны, а не для геодезии.',
  data: {
    rivers: {
      r0: { flowsInto: `${northSea} (через Нидерланды)` },
      r1: { flowsInto: 'Чёрное море' },
      r2: { flowsInto: `${northSea} у Cuxhaven` },
      r3: { flowsInto: 'Rhein у Mainz' },
      r4: { flowsInto: `${northSea} у Bremerhaven` },
      r5: { flowsInto: 'Rhein у Koblenz' },
      r6: { flowsInto: 'Rhein у Mannheim' },
      r7: { flowsInto: 'Балтийское море' },
      r8: { flowsInto: 'Elbe у Barby' },
      r9: { flowsInto: 'Donau у Deggendorf' },
      r10: { flowsInto: 'Havel в Berlin-Spandau' },
      r11: { flowsInto: 'Rhein у Duisburg' },
      r12: { flowsInto: `${northSea} у Emden` },
      r13: { flowsInto: 'Donau у Passau' },
      r14: { flowsInto: 'Rhein у Lahnstein' },
    },
    namePatterns: {
      p0: {
        where:
          'Бывший славянский восток за Elbe и Saale: -ow прежде всего в Mecklenburg-Vorpommern и Brandenburg, -itz в Sachsen, Sachsen-Anhalt и на востоке Thüringen',
        origin: 'Славянские (полабские и лужицкие) названия в онемеченной форме: -ow и -in из прилагательных окончаний, -itz из -ice',
      },
      p1: {
        where: 'Altbayern: Oberbayern и Niederbayern, к востоку от Lech',
        origin: 'Баварское -ing — «люди такого-то»: поселение, названное по основателю',
      },
      p2: {
        where: 'Baden-Württemberg и баварская часть Schwaben к западу от Lech; отдельные названия в других местах (Göttingen, Solingen)',
        origin: 'Швабское -ingen — «люди такого-то»: поселение, названное по основателю',
      },
      p3: {
        where: 'Sachsen-Anhalt и север Thüringen, вокруг Harz и Magdeburger Börde',
        origin: 'Древненемецкое leba — наследство: поместье, оставленное наследнику',
      },
      p4: {
        where: 'Harz (Niedersachsen, Sachsen-Anhalt) и Thüringen',
        origin: 'Средневековые расчистки в лесах: roden — корчевать',
      },
      p5: {
        where: 'Восток Niedersachsen (Braunschweig, Gifhorn), Hamburg и запад Holstein (Dithmarschen)',
        origin: 'Древненемецкое butli — жилище',
      },
      p6: {
        where: 'Ostfriesland, уголок Niedersachsen на Северном море',
        origin: 'Фризские и местные немецкие: siel — шлюз через дамбу, fehn — колония на торфяном болоте',
      },
      p7: {
        where: 'Schleswig, крайний север Schleswig-Holstein до границы с Данией',
        origin: 'Датские: by и rup (torp) — деревня, büll (bøl) — усадьба',
      },
      p8: {
        where: 'Eifel, Hunsrück и Westerwald (Rheinland-Pfalz), Bergisches Land и Sauerland (Nordrhein-Westfalen)',
        origin: 'Scheid — водораздел или пограничный хребет',
      },
      p9: {
        where: 'Rheinland-Pfalz (Pfalz, Hunsrück, Eifel) и Saarland',
        origin: 'Латинское villare — хутор: галло-римские названия поселений',
      },
      p10: {
        where: 'Oberfranken и Oberpfalz (северо-восток Bayern); -grün также в Vogtland и Erzgebirge (Sachsen)',
        origin: 'Средневековые расчистки: reuth от roden — корчевать, grün — зелёная поляна',
      },
      p11: {
        where:
          'По обе стороны Rhein: Rheinhessen и Pfalz (Rheinland-Pfalz), север Baden-Württemberg, юг Hessen; также Unterfranken (Bayern)',
        origin: 'Франкское heim — дом: поселения времён франкской колонизации, часто после личного имени',
      },
    },
  },
};
