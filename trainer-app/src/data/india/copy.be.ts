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
    nom: 'Заканчэнні назваў',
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
    nom: 'Заканчэнні дапамагаюць там, дзе не дапамагае пісьмо: Telangana і Andhra Pradesh абодва пішуць на тэлугу, а дэванагары ахоплівае край ад Rajasthan да Jharkhand і Maharashtra. У Telangana -gudem, -pet і -pally; Andhra Pradesh піша тыя ж словы як -palle і -peta і дадае -valasa на паўночным усходзе. На дэванагары -gaon і -wadi паказваюць на Maharashtra, -dih на Jharkhand, -sar на пустыню Тар на поўначы Rajasthan, а -wala на Punjab і захад Haryana. -pur, -nagar і -abad сустракаюцца ўсюды і нічога не кажуць; -halli ў Karnataka і -patti ў Tamil Nadu толькі пацвярджаюць тое, што ўжо сказала пісьмо.',
  },
  credits:
    'Контуры штатаў: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (грамадскі набытак), па межах, якія кантралюе Індыя; ледавік Siachen не паказаны. Карта-лакатар і рэльеф: Natural Earth. Каардынаты гарадоў: <a href="https://www.geonames.org/">GeoNames</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Коды на нумарах — паводле серый рэгіянальных транспартных офісаў. Даныя сабраныя для вучобы (гл. RESEARCH.md у рэпазіторыі); каардынаты прыблізныя, а не для геадэзіі, і межы не азначаюць падтрымкі нічыіх прэтэнзій.',
  data: {
    namePatterns: {
      p0: {
        where: 'Telangana: -gudem і -pet перш за ўсё на поўначы і ўсходзе, -pally ў напісанні, прынятым у Telangana (Andhra Pradesh піша -palle)',
        origin: 'Тэлугу: gudem (паселішча), pet ад peta (гандлёвае мястэчка), palli (вёска)',
      },
      p1: {
        where: 'Andhra Pradesh: -palle паўсюль, -valasa на паўночным усходзе вакол Srikakulam і Vizianagaram, -peta ў гандлёвых мястэчках узбярэжжа',
        origin: 'Тэлугу, як і за мяжой, але ў напісанні -palle і -peta; valasa (паселішча перасяленцаў)',
      },
      p2: {
        where: 'Maharashtra, дзе пішуць на дэванагары, як у хіндзімоўным поясе: -gaon усюды, -wadi часцей на захадзе, ад Pune да Kolhapur і Konkan',
        origin: 'Маратхі: gaon (вёска), wadi (хутар, сад); у Assam таксама ёсць -gaon, але сваім пісьмом',
      },
      p3: {
        where: 'Перш за ўсё Jharkhand, а таксама поўдзень Bihar і поўнач Chhattisgarh',
        origin: 'Хіндзі і мясцовыя мовы: dih (узгорак, месца старой вёскі)',
      },
      p4: {
        where: 'Поўнач Rajasthan, у пустыні Тар вакол Bikaner, Churu і Nagaur',
        origin: 'Раджастхані: sar ад sarovar (возера, вадаём), вясковы ставок пустыні',
      },
      p5: {
        where: 'Punjab і захад Haryana, часцей за ўсё ўздоўж межаў Sirsa і Firozpur',
        origin: 'Панджабі і хіндзі: wala («чый», «які належыць»), ад заснавальніка або прыкметы мясцовасці',
      },
    },
  },
};
