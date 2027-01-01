import type { CountryCopy } from '../../types/geo';

/*
 * Bangladesh's interface text in Belarusian (official orthography). Place and river names stay as in the data;
 * only country names and descriptive words are translated. Terms: src/i18n/README.md.
 */
export const copyBe: CountryCopy = {
  countryName: 'Бангладэш',
  area: 'Паўднёвая Азія',
  subtitle: 'Вобласці, акругі і гарады: вывучыце іх, а потым трэніруйцеся, пакуль не запомніце.',
  setLabels: {
    reg: 'Вобласці',
    dep: 'Акругі',
    city: 'Гарады',
  },
  regionTerm: {
    one: 'Вобласць',
    many: 'Вобласці',
    counted: { one: 'вобласць', few: 'вобласці', many: 'абласцей', other: 'вобласці' },
  },
  departmentTerm: {
    one: 'Акруга',
    many: 'Акругі',
    counted: { one: 'акруга', few: 'акругі', many: 'акруг', other: 'акругі' },
  },
  seatLabel: 'Цэнтр акругі',
  plateLabel: 'Па-бенгальску',
  allAreas: 'Увесь Бангладэш',
  phoneHint: '',
  tips: {
    reg: 'Вобласць (Division) у адрасах не пішуць ніколі, але Google Maps паказвае яе межы (тонкім пункцірам, без назваў), а дахі і ландшафт у розных абласцях розныя. Глядзіце на канцы бляшанага даху. У Khulna, Rajshahi і на большай частцы Dhaka схілы сыходзяцца ў адзін пункт; у Sylhet, Mymensingh і на поўначы Dhaka пад вільчаком відаць невялікі трохвугольнік; у астатніх трох абласцях ёсць і такія, і такія. Амаль уся краіна роўная, таму ўзвышшы адразу звужаюць пошук: пагоркі, парослыя лесам, — гэта паўднёвы ўсход (Khagrachhari, Rangamati, Bandarban), а горны хрыбет на даляглядзе, ужо ў Індыі, — паўночны край Mymensingh і Sylhet. Каб убачыць пагоркі на карце, уключыце «Рэльеф» у рэжыме «Вывучэнне». Дапамагаюць і расліны: чай расце пераважна на поўдні Sylhet, трохі ў Chattogram і на крайнім паўночным захадзе; рады эўкаліптаў найбольш характэрныя для Rangpur; казуарына, дрэва з доўгай мяккай ігліцай, — гэта ўзбярэжжа Chattogram; велізарная адкрытая раўніна, якую залівае ў сезон дажджоў, — край хаораў: Sunamganj, Netrokona і Kishoreganj. Дзве вельмі шырокія ракі служаць межамі: Jamuna аддзяляе Rangpur і Rajshahi ад Mymensingh і Dhaka, а Padma — Rajshahi ад Khulna.',
    dep: 'Чытайце апошняе слова адраса на шыльдзе, плакаце або банеры: звычайна гэта акруга. Парадак такі: мясцовая назва, упазіла (горад), акруга, і амаль заўсёды па-бенгальску, таму націсніце на акругу, каб убачыць, як яе назву пішуць на шыльдах. Пачніце з частак, якія паўтараюцца: পুর — гэта -pur, গঞ্জ — -ganj, বাজার — bazar, а সদর (sadar) пасля назвы азначае галоўны горад акругі. Першаму слову не давярайце: вёскі з назвай Durgapur ёсць у 40 акругах з 64. Часам акругі ў адрасе няма, і тады апошняе слова — горад. На старых шыльдах лацінкай назвы пішуць так, як да 2018 года: Chittagong, Comilla, Barisal, Jessore, Bogra. Sherpur — гэта акруга, але таксама і горад у Bogura; Nawabganj каля Dhaka — не Chapai Nawabganj. Самі па сабе бенгальскія літары яшчэ не азначаюць Бангладэш: імі пішуць і ў індыйскіх штатах West Bengal і Tripura, але нумары дарог там пачынаюцца з NH або SH, а тут — з N, R або Z. Бярыце па адной вобласці з фільтрам «Тэрыторыя».',
    city: 'Google Maps падпісвае гарады, таму горад, прачытаны на знаку, — самы хуткі шлях да дакладнага адказу; на зялёных указальніках нацыянальных дарог назвы напісаны па-бенгальску і па-англійску. Вывучайце гарады ўздоўж галоўных дарог з Dhaka: N1 — у Cumilla, Chattogram, Cox’s Bazar і Teknaf; N2 — у Bhairab і Sylhet; N3 — у Mymensingh; N4 — у Tangail і Jamalpur; N5 — на паўночны захад, праз Bogura, Rangpur і Saidpur; N8 — у Barishal. N6 адгаліноўваецца ў бок Rajshahi, а N7 ідзе праз Jashore і Khulna ў Mongla. Адгалінаванне захоўвае першую лічбу: N102 адносіцца да N1. У назваў вёсак ёсць мясцовыя заканчэнні: -chhari — гэта пераважна горны край Hill Tracts і астатні паўднёвы ўсход, -kati, -kathi і -bunia — поўдзень вакол Barishal. Калі пасля назвы стаіць паштовы індэкс, напрыклад Cumilla-3500, яго першыя дзве лічбы належаць адной акрузе. Тэлефонныя нумары не дапамагаюць: 01 — гэта мабільны, а старыя стацыянарныя коды паступова замяняюць. Назвы меншых гарадоў з’яўляюцца пры павелічэнні.',
  },
  credits:
    'Контуры акруг: Bangladesh Bureau of Statistics, праз <a href="https://data.humdata.org/dataset/cod-ab-bgd">OCHA (HDX)</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/3.0/igo/">CC BY-IGO 3.0</a>, спрошчаныя. Карта размяшчэння і рэльеф: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (грамадскі набытак). Каардынаты гарадоў: <a href="https://www.geonames.org/">GeoNames</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Даныя сабраныя для вучобы (гл. RESEARCH.md у рэпазіторыі); каардынаты прыблізныя, а не для геадэзіі.',
};
