import type { CountryCopy } from '../../types/geo';

/*
 * Vietnam's interface text in Belarusian (official orthography). Place names stay in Vietnamese
 * with their diacritics, as on signs; region names are Vietnamese too (as Thailand's are Thai).
 * Term choices and dictionary checks: src/i18n/README.md.
 */
export const copyBe: CountryCopy = {
  countryName: 'В’етнам',
  area: 'Паўднёва-Усходняя Азія',
  subtitle: 'Правінцыі ў межах да 2025 года, гарады і тэлефонныя коды: вывучыце іх, а потым трэніруйцеся, пакуль не запомніце.',
  setLabels: {
    dep: 'Правінцыі (да 2025)',
    city: 'Гарады',
    tel: 'Тэлефонныя коды',
  },
  regionTerm: {
    one: 'Рэгіён',
    many: 'Рэгіёны',
    counted: { one: 'рэгіён', few: 'рэгіёны', many: 'рэгіёнаў', other: 'рэгіёна' },
  },
  departmentTerm: {
    one: 'Правінцыя',
    many: 'Правінцыі',
    counted: { one: 'правінцыя', few: 'правінцыі', many: 'правінцый', other: 'правінцыі' },
  },
  seatLabel: 'Сталіца',
  plateLabel: 'Коды на нумарах (да 2025)',
  successorLabel: 'З ліпеня 2025 у складзе',
  allAreas: 'Увесь В’етнам',
  phoneHint:
    'Дзесяцізначныя нумары, што пачынаюцца з 03, 05, 07, 08 або 09, — мабільныя і пра месца нічога не кажуць. Стацыянарны нумар пачынаецца з 02, наступная лічба ідзе прыкладна з поўначы на поўдзень, а апошняя называе правінцыю. Hà Nội — 024, TP Hồ Chí Minh — 028.',
  tips: {
    dep: 'На шыльдах крам пішуць адрас, які заканчваецца правінцыяй: «tỉnh Thanh Hóa», «TP. Hà Nội», часам толькі ініцыяламі (TG — Tiền Giang). Амаль усе панарамы зняты да аб’яднання ў ліпені 2025 года, таму вучыце гэтыя 63 правінцыі, а не цяперашнія 34: пстрыкніце па правінцыі, каб пабачыць яе коды на нумарах і правінцыю, у складзе якой яна з 2025 года. Адрас са словам «huyện» або «quận» — з часоў да рэформы, якая скасавала раёны. Вучыце па адным рэгіёне з фільтрам «Тэрыторыя»: Tây Bắc (горы на паўночным захадзе, дамы на палях), Đông Bắc (пагоркі да кітайскай мяжы, хвоі Кхасі ў Lạng Sơn і Quảng Ninh), Đồng bằng sông Hồng (плоская дэльта Чырвонай ракі, высокія вузкія дамы), Bắc Trung Bộ і Duyên hải Nam Trung Bộ (доўгае ўзбярэжжа ўздоўж QL1), Tây Nguyên (чырвоная глеба, кава і перац), Đông Nam Bộ (вакол TP Hồ Chí Minh, плантацыі гевеі) і Đồng bằng sông Cửu Long (дэльта Меконга: каналы, аднапавярховыя дамы). Дзве лічбы, намаляваныя на грузавіку, — код яго нумара.',
    city: 'Пачніце з гарадоў на QL1, дарозе ўздоўж усяго ўзбярэжжа ад Lạng Sơn да Cà Mau: Hà Nội, Thanh Hóa, Vinh, Đồng Hới, Huế, Đà Nẵng, Quy Nhơn, Nha Trang, Phan Thiết, TP Hồ Chí Minh, Cần Thơ, Cà Mau. Потым — унутраныя: Lào Cai і Điện Biên Phủ на паўночным захадзе, Pleiku, Buôn Ma Thuột і Đà Lạt на пласкагор’і. Слупкі ля дарогі паказваюць нумар дарогі і адлегласць да бліжэйшых гарадоў: чытайце іх.',
    tel: 'Большасць нумароў на шыльдах — мабільныя (03, 05, 07, 08, 09): не звяртайце на іх увагі. Стацыянарны нумар пачынаецца з 02, а наступная лічба ідзе прыкладна з поўначы на поўдзень: 020 паўночны ўсход, 021 паўночны захад, 022 дэльта Чырвонай ракі, 024 Hà Nội, 023 вузкі цэнтр, 025 паўднёва-цэнтральнае ўзбярэжжа, 026 пласкагор’е, 027 ваколіцы TP Hồ Chí Minh і верхняя дэльта, 028 TP Hồ Chí Minh, 029 ніжняя дэльта. Апошняя лічба называе правінцыю (пстрыкніце па ёй). Два выключэнні: 025 — гэта яшчэ Đồng Nai і Vũng Tàu, а Vĩnh Long і Bến Tre маюць 027. На старых намаляваных шыльдах засталіся коды да 2017 года (04 Hà Nội, 08 TP Hồ Chí Minh). З 2025 года аб’яднаныя правінцыі могуць перайсці на адзін агульны код; старыя пакуль дзейнічаюць.',
  },
  credits:
    'Контуры правінцый (межы да аб’яднання 2025 года): <a href="https://www.geoboundaries.org/">geoBoundaries</a> (грамадскі набытак). Мапа размяшчэння і рэльеф: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (грамадскі набытак). Каардынаты населеных пунктаў: <a href="https://www.geonames.org/">GeoNames</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Тэлефонныя коды — паводле нацыянальнага плана нумарацыі; коды на нумарах — паводле пералікаў Міністэрства грамадскай бяспекі. Даныя сабраныя для навучання (гл. RESEARCH.md у рэпазіторыі); каардынаты прыблізныя.',
  data: {
    phoneZones: {
      '020': { name: 'Паўночны ўсход', description: 'Quảng Ninh, Bắc Giang, Lạng Sơn, Cao Bằng, Tuyên Quang, Thái Nguyên, Bắc Kạn: пагоркі паўночнага ўсходу і ўзбярэжжа да кітайскай мяжы.' },
      '021': { name: 'Паўночны захад і верхняя Чырвоная рака', description: 'Phú Thọ, Vĩnh Phúc, Sơn La, Lai Châu, Lào Cai, Điện Biên, Yên Bái, Hòa Bình, Hà Giang: горы паўночнага захаду, а таксама Hà Giang на крайняй поўначы і Phú Thọ з Vĩnh Phúc у вяршыні дэльты.' },
      '022': { name: 'Дэльта Чырвонай ракі', description: 'Hải Dương, Hưng Yên, Bắc Ninh, Hải Phòng, Hà Nam, Thái Bình, Nam Định, Ninh Bình: плоская дэльта вакол Hà Nội (у яго свой код 024).' },
      '023': { name: 'Паўночна-цэнтральнае ўзбярэжжа і Quảng Nam', description: 'Thanh Hóa, Nghệ An, Hà Tĩnh, Quảng Bình, Quảng Trị, Thừa Thiên Huế, Đà Nẵng, Quảng Nam: ад Thanh Hóa ўніз па вузкім цэнтры да Quảng Nam.' },
      '024': { description: 'Hà Nội: 024 і лічба аператара.' },
      '025': { name: 'Паўднёва-цэнтральнае ўзбярэжжа, Đồng Nai і Vũng Tàu', description: 'Quảng Ngãi, Bình Định, Phú Yên, Khánh Hòa, Ninh Thuận, Bình Thuận на ўзбярэжжы, а таксама Đồng Nai і Bà Rịa–Vũng Tàu на ўсход ад TP Hồ Chí Minh: зона не суцэльная.' },
      '026': { name: 'Цэнтральнае пласкагор’е', description: 'Kon Tum, Gia Lai, Đắk Lắk, Đắk Nông, Lâm Đồng.' },
      '027': { name: 'Паўднёвы ўсход і верхняя дэльта Меконга', description: 'Bình Phước, Bình Dương, Tây Ninh вакол TP Hồ Chí Minh і Long An, Tiền Giang, Đồng Tháp, Vĩnh Long, Bến Tre у верхняй дэльце.' },
      '028': { description: 'TP Hồ Chí Minh: 028 і лічба аператара.' },
      '029': { name: 'Ніжняя дэльта Меконга', description: 'Cần Thơ, Hậu Giang, Sóc Trăng, Trà Vinh, An Giang, Kiên Giang, Bạc Liêu, Cà Mau.' },
    },
  },
};
