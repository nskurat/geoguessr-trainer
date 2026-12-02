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
    'Земли, города, реки, окончания названий и автобаны: изучите их, а потом тренируйтесь, пока не запомните.',
  setLabels: {
    dep: 'Земли',
    city: 'Города',
    riv: 'Реки',
    nom: 'Окончания названий',
    road: 'Автобаны',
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
    city: 'Покрытие плотное везде, поэтому изучайте города по одному макрорегиону с фильтром «Территория», потом по всей стране. Дорожные знаки указывают на следующий большой город, поэтому знайте, в какую сторону лежит каждый. Названия меньших городов появляются при увеличении.',
    riv: 'Названия городов часто содержат реку: Frankfurt am Main, Frankfurt (Oder), Halle (Saale), Limburg an der Lahn. Изучайте реку с фильтром «Река», где её города идут от истока до устья, потом выберите «Разместить города», чтобы знать, где на реке лежит каждый.',
    nom: 'Выберите окончание, чтобы увидеть его ареал и примеры. Главное деление: -ow и -itz на бывшем славянском востоке против -ing в Altbayern и -ingen в Schwaben, а -heim идёт вдоль Rhein от Mainz до Karlsruhe; дальше уголки: -büll и -by у Дании, -siel и -fehn в Ostfriesland, -weiler в Pfalz и Saarland, -leben и -rode вокруг Harz. -dorf и -hausen есть везде и ничего не говорят.',
    road: 'Сначала выучите нумерацию, а потом карту: нечётные автобаны идут с севера на юг, чётные — с запада на восток, девять однозначных номеров — длинные магистрали, а первая цифра двузначного номера — региональный диапазон (1 — восток, 2 — север, 3 — Niedersachsen, 4 — Ruhrgebiet и север Hessen, 5 — Niederrhein, 6 — юго-запад, 7 — Franken и Thüringen, 8 — Baden-Württemberg, 9 — крайний юг). Синий щит с белым номером — автобан; зелёный щит с E-номером рядом — второй номер той же дороги. В Street View номер виден на развязках и съездах, поэтому читайте его там. Если подсказка — номер, найдите его, а потом определите его место по соседям: A 7 лежит между A 5 и A 9.',
  },
  credits:
    'Контуры земель и русла рек: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние). Координаты населённых пунктов: <a href="https://www.geonames.org/">GeoNames</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Дороги © участники <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, ODbL. Города, реки и окончания названий собраны для учёбы (см. RESEARCH.md в репозитории); координаты и русла приблизительны, а не для геодезии.',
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
    roadNetworks: {
      A: {
        label: 'Автобан',
        sign: 'Синий щит с белым номером; номер также стоит первым на синих указателях направления',
        rules: {
          odd: 'Нечётные номера идут преимущественно с севера на юг',
          even: 'Чётные номера идут преимущественно с запада на восток',
          trunk:
            'Однозначные номера — длинные магистрали: нечётные растут с запада на восток, чётные — с севера на юг',
          band1: 'Номера 10–19 — восток: Berlin, Brandenburg, Mecklenburg, Sachsen-Anhalt и Sachsen',
          band2: 'Номера 20–29 — север: Hamburg, Bremen, Schleswig-Holstein и побережья',
          band3: 'Номера 30–39 — Niedersachsen и его окрестности: Osnabrück, Bielefeld, Hannover, Braunschweig',
          band4: 'Номера 40–49 — Ruhrgebiet, холмы к югу от него и север Hessen',
          band5: 'Номера 50–59 — Niederrhein вокруг Düsseldorf и Köln',
          band6: 'Номера 60–69 — юго-запад: Rhein-Main, Pfalz, Eifel и Saarland',
          band7: 'Номера 70–79 — Thüringen, Franken и запад Sachsen',
          band8: 'Номера 80–89 — Baden-Württemberg',
          band9: 'Номера 90–99 — крайний юг: юг Bayern вокруг München и граница со Швейцарией',
          ring: 'Кольцо вокруг города: сохраняет свой диапазон номеров, но не имеет направления',
          exception: 'Исключение: его направление нарушает правило чётных и нечётных номеров',
        },
      },
    },
  },
};
