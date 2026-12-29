import type { CountryCopy } from '../../types/geo';

/*
 * Kenya's interface text in Belarusian (official orthography). Place names, the study groups' names included,
 * stay as in the data; only country names and descriptive words are translated. Terms: src/i18n/README.md.
 */
export const copyBe: CountryCopy = {
  countryName: 'Кенія',
  area: 'Усходняя Афрыка',
  subtitle: 'Акругі і гарады: вывучыце іх, а потым трэніруйцеся, пакуль не запомніце.',
  setLabels: {
    dep: 'Акругі',
    city: 'Гарады',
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
    dep: 'Назву акругі (County) часта пішуць на шыльдах, білбордах і плакатах, а Google Maps паказвае межы акруг, але не іх назвы: вывучыце ўсе 47. Бярыце па адным рэгіёне з фільтрам «Тэрыторыя»; сем рэгіёнаў — навучальныя групы, а не афіцыйныя. Назвы акругі няма? Шукайце адрас: у «P.O. Box 123-20100» лічбы пасля злучка — паштовы індэкс, і першая з іх паказвае на частку краіны: 0 — Nairobi і ваколіцы, 1 — нагор’е вакол Nyeri, 2 — Nakuru, Kericho і Narok, 3 — заходняе нагор’е і Turkana, 4 — Kisumu, Kisii і Migori, 5 — Kakamega і Bungoma, 6 — Embu, Meru і Marsabit, 7 — паўночны ўсход, 8 — узбярэжжа, 9 — Machakos і Kitui. Гэта арыенцір, а не мяжа: прынамсі ў васьмі акругах першых лічбаў дзве. P.O. Box без другога нумара пра месца нічога не кажа, як і мабільныя нумары (07, 01).',
    city: 'Назва горада часта стаіць адразу пасля нумара P.O. Box, таму вывучайце гарады разам з акругамі. Дапамагае і пачатак назвы вёскі: Kap-, Kip- і Chep- — заходняе нагор’е (Nandi, Kericho, Baringo), Gi- — нагор’е на поўнач ад Nairobi, Nya- — паўднёвы захад вакол Kisii і возера Вікторыя, Mwa- — поўдзень узбярэжжа. Па-за паўднёвым захадам пакрыццё ідзе пераважна па галоўных дарогах. Дарогу з Mombasa праз Nairobi і Nakuru да Eldoret Google Maps падпісвае A8, а ў старэйшых крыніцах гэта A109 і A104. На сухім усходзе Garissa, Hola і Garsen стаяць адзін за адным уздоўж ракі Tana, што цячэ да акіяна. Месца ўдакладняе ландшафт: роўна і суха на ўсходзе і на большай частцы поўначы, зялёныя палі і высокія эўкаліпты на крайнім захадзе, какосавыя пальмы на ўзбярэжжы. Каб убачыць, дзе нагор’і, уключыце «Рэльеф» у рэжыме «Вывучэнне».',
  },
  credits:
    'Контуры акруг: IEBC, праз <a href="https://data.humdata.org/dataset/cod-ab-ken">OCHA (HDX)</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/3.0/igo/">CC BY-IGO 3.0</a>, спрошчаныя; спрэчны трохвугольнік Ілемі не паказаны. Карта размяшчэння і рэльеф: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (грамадскі набытак). Каардынаты населеных пунктаў: <a href="https://www.geonames.org/">GeoNames</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Даныя сабраныя для вучобы (гл. RESEARCH.md у рэпазіторыі); каардынаты прыблізныя, а не для геадэзіі.',
};
