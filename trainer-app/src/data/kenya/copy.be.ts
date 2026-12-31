import type { CountryCopy } from '../../types/geo';

/*
 * Kenya's interface text in Belarusian (official orthography). Place names, the study groups' names included,
 * stay as in the data; only country names and descriptive words are translated. Terms: src/i18n/README.md.
 */
export const copyBe: CountryCopy = {
  countryName: 'Кенія',
  area: 'Усходняя Афрыка',
  subtitle: 'Акругі, гарады, паштовыя індэксы і пачаткі назваў: вывучыце іх, а потым трэніруйцеся, пакуль не запомніце.',
  setLabels: {
    dep: 'Акругі',
    city: 'Гарады',
    tel: 'Паштовыя індэксы',
    nom: 'Пачаткі назваў',
  },
  regionTerm: {
    one: 'Рэгіён',
    many: 'Рэгіёны',
    counted: { one: 'рэгіён', few: 'рэгіёны', many: 'рэгіёнаў', other: 'рэгіёна' },
  },
  departmentTerm: {
    one: 'Акруга',
    many: 'Акругі',
    counted: { one: 'акруга', few: 'акругі', many: 'акруг', other: 'акругі' },
  },
  seatLabel: 'Цэнтр акругі',
  allAreas: 'Уся Кенія',
  phoneHint: '',
  tips: {
    dep: 'Назву акругі (County) часта пішуць на шыльдах, білбордах і плакатах, а Google Maps паказвае межы акруг, але не іх назвы: вывучыце ўсе 47. Бярыце па адным рэгіёне з фільтрам «Тэрыторыя»; сем рэгіёнаў — навучальныя групы, а не афіцыйныя. Назвы акругі няма? Шукайце адрас з паштовым індэксам: ім прысвечаны раздзел «Паштовыя індэксы».',
    city: 'Назва горада часта стаіць адразу пасля нумара P.O. Box, таму вывучайце гарады разам з акругамі. Па-за паўднёвым захадам пакрыццё ідзе пераважна па галоўных дарогах. Дарогу з Mombasa праз Nairobi і Nakuru да Eldoret Google Maps падпісвае A8, а ў старэйшых крыніцах гэта A109 і A104. На сухім усходзе Garissa, Hola і Garsen стаяць адзін за адным уздоўж ракі Tana, што цячэ да акіяна. Месца ўдакладняе ландшафт: роўна і суха на ўсходзе і на большай частцы поўначы, зялёныя палі і высокія эўкаліпты на крайнім захадзе, какосавыя пальмы на ўзбярэжжы. Каб убачыць, дзе нагор’і, уключыце «Рэльеф» у рэжыме «Вывучэнне».',
    tel: 'У «P.O. Box 123-20100» лічбы пасля злучка — паштовы індэкс. Першыя тры з іх належаць аднаму галоўнаму аддзяленню (201 — Nakuru) і звычайна паказваюць на адну акругу. Назва горада часта стаіць адразу пасля іх. Адна першая лічба — гэта толькі частка краіны: 0 — Nairobi і ваколіцы, 1 — нагор’е вакол Nyeri, 2 — Nakuru, Kericho і Narok, 3 — заходняе нагор’е і Turkana, 4 — Kisumu, Kisii і Migori, 5 — Kakamega і Bungoma, 6 — Embu, Meru і Marsabit, 7 — паўночны ўсход, 8 — узбярэжжа, 9 — Machakos і Kitui. Гэта арыенцір, а не мяжа: у васьмі акругах першых лічбаў дзве, напрыклад у Laikipia ёсць 104 (Nanyuki) і 203 (Rumuruti). Коды ад 001 да 008, акрамя 002, — гэта пераважна Nairobi, а 002 — пераважна гарады вакол яго. P.O. Box без другога нумара пра месца нічога не кажа, як і мабільныя нумары (07, 01). У тэлефонных кодах лічбы іншыя: Nakuru — гэта 051 у тэлефоне і 201 на пошце.',
    nom: 'Пачатак назвы вёскі часта выдае рэгіён, бо кожны народ называе мясціны на сваёй мове. Kap-, Kip- і Chep- — заходняе нагор’е, дзе жывуць календжын, Git- і Gat- — нагор’е кікуйю на поўнач ад Nairobi, Ky- і Kith- — паўднёвы ўсход, зямля камба, Nya- — паўднёвы захад вакол Kisii і возера Вікторыя, Ol- — землі масаяў і Laikipia, Mwa- — узбярэжжа і пагоркі Taita. Двух суседзяў адрозніваюць k і g: Kith- — гэта пераважна камба, Gith- — кікуйю. Выключэнні: Nakuru ляжыць паміж гэтымі землямі, і там ёсць і Kap-, і Git- з Gat-; Kap- і Chep- сустракаюцца таксама на гары Элган (Kapsokwony) і ў Trans Nzoia; Kipini — на ўзбярэжжы; Kith- ёсць у Meru; Nyahururu і Nyandarua — у цэнтральным нагор’і; Olenguruone — у Nakuru; Mwala — у Machakos. Найменш надзейныя Ol- і Mwa-: каля чвэрці такіх назваў — у іншых месцах.',
  },
  credits:
    'Контуры акруг: IEBC, праз <a href="https://data.humdata.org/dataset/cod-ab-ken">OCHA (HDX)</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/3.0/igo/">CC BY-IGO 3.0</a>, спрошчаныя; спрэчны трохвугольнік Ілемі не паказаны. Карта размяшчэння і рэльеф: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (грамадскі набытак). Каардынаты населеных пунктаў і паштовыя індэксы: <a href="https://www.geonames.org/">GeoNames</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Даныя сабраныя для вучобы (гл. RESEARCH.md у рэпазіторыі); каардынаты прыблізныя, а не для геадэзіі.',
  data: {
    namePatterns: {
      p0: { where: 'Заходняе нагор’е: Nandi, Kericho, Bomet, Baringo, Uasin Gishu, Elgeyo-Marakwet і West Pokot', origin: 'З мовы календжын: kap- — «месца, якое належыць камусьці», сядзіба. З kip- і chep- пачынаюцца і многія мужчынскія і жаночыя імёны' },
      p1: { where: 'Цэнтральнае нагор’е: ад Kiambu праз Murang\'a, Nyeri і Kirinyaga да Embu', origin: 'Два прэфіксы мовы кікуйю, kĩ- і ka-: перад t і th іх k пераходзіць у g' },
      p2: { where: 'Зямля камба на паўднёвы ўсход ад Nairobi: Machakos, Makueni і Kitui', origin: 'Прэфікс kĩ- мовы камба, перад галоснай — ky-. Камба захоўвае k там, дзе ў кікуйю g: Kith-, а не Gith-. Kith- сустракаецца і ў Meru' },
      p3: { where: 'Паўднёвы захад: Kisii, Nyamira і акругі вакол возера Вікторыя', origin: 'У назвах народа гусіі nya- — месца, дзе нечага шмат: Nyamache — дзе поўна вады. Так пачынаюцца і многія назвы ў акругах народа луо' },
      p4: { where: 'Землі масаяў на поўдні, Kajiado і Narok, і плато Laikipia і Nyandarua', origin: 'Прэфікс мужчынскага роду ў мове масаяў, як у ol-doinyo — гара. Па-за гэтай тэрыторыяй: Olenguruone у Nakuru, Ol Donyo Sabuk у Machakos' },
      p5: { where: 'Узбярэжжа і пагоркі Taita: Kwale, Kilifi, Mombasa і Taita Taveta', origin: 'У імёнах народа таіта mwa- — «дзіця такога-та». Па-за гэтай тэрыторыяй: Mwala у Machakos' },
    },
  },
};
