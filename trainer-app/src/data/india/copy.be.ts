import type { CountryCopy } from '../../types/geo';

/*
 * India's interface text in Belarusian (official orthography). Place, state, region and river names
 * stay in English, as on the map and on signs; only the country name, the names of scripts and
 * descriptive words are translated. Term choices: src/i18n/README.md.
 */
export const copyBe: CountryCopy = {
  countryName: 'Індыя',
  area: 'Паўднёвая Азія',
  subtitle: 'Штаты, саюзныя тэрыторыі і гарады: вывучыце іх, а потым трэніруйцеся, пакуль не запомніце.',
  setLabels: {
    dep: 'Штаты і саюзныя тэрыторыі',
    city: 'Гарады',
  },
  regionTerm: {
    one: 'Рэгіён',
    many: 'Рэгіёны',
    counted: { one: 'рэгіён', few: 'рэгіёны', many: 'рэгіёнаў', other: 'рэгіёна' },
  },
  departmentTerm: {
    one: 'Штат',
    many: 'Штаты',
    counted: { one: 'штат', few: 'штаты', many: 'штатаў', other: 'штата' },
  },
  seatLabel: 'Сталіца',
  plateLabel: 'Код на нумарах',
  allAreas: 'Уся Індыя',
  phoneHint: '',
  tips: {
    dep: 'Спачатку чытайце пісьмо: яно звужае штат мацней за ўсё. Гурмукхі — Punjab; гуджараці, без рыскі зверху, — Gujarat і Daman and Diu; орыя, з круглымі дугамі над літарамі, — Odisha; канада — Karnataka; тэлугу, з птушачкамі зверху, — Andhra Pradesh і Telangana; тамільскае — Tamil Nadu і Puducherry; малаялам, круглае і ў завітушках, — Kerala; пісьмо мейтэй — Manipur. Бенгальскае — West Bengal і Tripura, а калі бачыце ৰ або ৱ — Assam. Mizoram піша на мове мізо лацінкай, а шыльды ў Meghalaya амаль усе па-англійску. Дэванагары ахоплівае дзесяць хіндзімоўных адзінак ад Himachal Pradesh і Rajasthan да Bihar і Chhattisgarh, а таксама маратхі ў Maharashtra (шукайце ळ), конкані ў Goa і непальскую ў Sikkim: там вырашаюць слупы, глеба і дрэвы. Вывучайце па адным рэгіёне з фільтрам «Тэрыторыя»: рэгіёны — гэта вучэбная групоўка штатаў з агульнымі прыкметамі, а не афіцыйная. Chandigarh — асобная тэрыторыя і сталіца адначасова Punjab і Haryana. Yamuna аддзяляе Haryana ад Uttar Pradesh, Chambal — Rajasthan ад Madhya Pradesh. Код на нумарах ёсць на кожнай картцы; Street View размывае нумары, але грузавікі часта малююць код на кузаве.',
    city: 'Пакрыццё ў асноўным ідзе ўздоўж шашы, таму вывучайце гарады на іх; указальнікі і кіламетровыя слупкі называюць наступны горад і адлегласць да яго, звычайна па-англійску і мясцовым пісьмом. Замацуйце кожны штат на яго сталіцы і найбуйнейшым горадзе. Некалькі гарадоў перайменавалі: Bangalore цяпер Bengaluru, Allahabad — Prayagraj, Port Blair — Sri Vijaya Puram, і на старых здымках можа быць старая назва. Тэлефонныя коды не варта вучыць, акрамя вялікіх гарадоў (011 — Delhi, 022 — Mumbai, 033 — Kolkata, 044 — Chennai, 080 — Bengaluru, 040 — Hyderabad): яны ахопліваюць акругі, а не штаты, і на большасці шыльдаў — мабільныя нумары. Назвы меншых гарадоў з’яўляюцца пры павелічэнні.',
  },
  credits:
    'Контуры штатаў: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (грамадскі набытак), па межах, якія кантралюе Індыя; ледавік Siachen не паказаны. Карта-лакатар і рэльеф: Natural Earth. Каардынаты гарадоў: <a href="https://www.geonames.org/">GeoNames</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Коды на нумарах — паводле серый рэгіянальных транспартных офісаў. Даныя сабраныя для вучобы (гл. RESEARCH.md у рэпазіторыі); каардынаты прыблізныя, а не для геадэзіі, і межы не азначаюць падтрымкі нічыіх прэтэнзій.',
};
