import type { CountryCopy } from '../../types/geo';

/*
 * Poland's interface text in Russian. Place and river names stay in their official
 * Polish form, as on the map and on signs; only the country name, seas and descriptive
 * words are translated.
 */

const baltic = 'Балтийское море';

export const copyRu: CountryCopy = {
  countryName: 'Польша',
  area: 'Европа',
  subtitle:
    'Воеводства, города, реки и окончания названий: изучите их, а потом тренируйтесь, пока не запомните.',
  setLabels: {
    dep: 'Воеводства',
    city: 'Города',
    riv: 'Реки',
    nom: 'Окончания названий',
  },
  departmentTerm: {
    one: 'Воеводство',
    many: 'Воеводства',
    counted: { one: 'воеводство', few: 'воеводства', many: 'воеводств', other: 'воеводства' },
  },
  seatLabel: 'Центр',
  plateLabel: 'Номерные знаки начинаются с',
  allAreas: 'Вся Польша',
  phoneHint: '',
  tips: {
    dep: 'Начните с воеводств на побережье и вдоль границ, потом заполните центр и привязывайте каждое к его центру. Первая буква номерного знака — воеводство (W — Warszawa и Mazowieckie, K — Kraków, G — Gdańsk, D — Wrocław, P — Poznań, S — Katowice): нажмите на воеводство, чтобы увидеть его буквы. С 2022 года некоторые воеводства выдают и вторую букву, например A для Mazowieckie и J для Małopolskie, поэтому одной буквы уже мало.',
    city: 'Покрытие плотное везде, поэтому сначала изучите большие города, потом увеличивайте карту ради меньших. Дорожные знаки указывают на следующий большой город, поэтому знайте, в какую сторону лежит каждый. В двух воеводствах по два центра: Bydgoszcz и Toruń, Gorzów Wielkopolski и Zielona Góra.',
    riv: 'Wisła течёт из Бескидов на юге через Kraków, Warszawa и Toruń к Балтийскому морю у Gdańsk; Odra идёт вдоль границы с Германией на западе; Bug и Narew протекают по востоку. Изучайте реку с фильтром «Река», где её города идут от истока до устья, потом выберите «Разместить города», чтобы знать, где на реке лежит каждый.',
    nom: 'Выберите окончание, чтобы увидеть его ареал и примеры. -ice и -owice собираются на юго-западе (Śląsk, Opole, Dolny Śląsk, Małopolska), -ów идёт через юг и восток и почти не встречается на севере, а -owo и -ewo — обратный случай: Pomorze, Kujawy, Mazury, Wielkopolska, но никогда юг. -ów — тот же славянский суффикс, что -ow на востоке Германии.',
  },
  credits:
    'Контуры воеводств и русла рек: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (общественное достояние). Координаты населённых пунктов: <a href="https://www.geonames.org/">GeoNames</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Города, реки и окончания названий собраны для учёбы (см. RESEARCH.md в репозитории); координаты и русла приблизительны, а не для геодезии.',
  data: {
    namePatterns: {
      p0: {
        where:
          'Юго-запад: Śląsk, Opole, Dolny Śląsk, юг Łódź и Małopolska, а также небольшой ареал в Pomorze Zachodnie',
        origin:
          'Славянские окончания множественного числа, которыми называли поселение по его людям («люди …»); -owice — это -ice, добавленное к личному имени',
      },
      p1: {
        where:
          'Юг и восток: Świętokrzyskie, Łódź, Lublin, Dolny Śląsk, Opole, Mazowsze и Śląsk; на севере почти не встречается',
        origin:
          'Славянское притяжательное окончание, «(место) …»: Kraków — «город Крака»; тот же суффикс, что -ow на востоке Германии',
      },
      p2: {
        where:
          'Север и запад: Pomorze, Kujawy, Warmia и Mazury, Wielkopolska и Pomorze Zachodnie; на юге никогда',
        origin: 'Средний род того же притяжательного окончания: «(место) …»; -ewo стоит после мягких согласных',
      },
    },
    rivers: {
      r0: { flowsInto: `${baltic} у Gdańsk` },
      r1: { flowsInto: `${baltic} у Świnoujście` },
      r2: { flowsInto: 'Odra у Kostrzyn nad Odrą' },
      r3: { flowsInto: 'Narew у Serock' },
      r4: { flowsInto: 'Wisła у Modlin, ниже Serock' },
      r5: { flowsInto: 'Wisła у Sandomierz' },
      r6: { flowsInto: 'Warta у Santok' },
      r7: { flowsInto: 'Wisła у Warka' },
      r8: { flowsInto: 'Wisła у Opatowiec' },
      r9: { flowsInto: 'Odra у Krosno Odrzańskie' },
    },
  },
};
