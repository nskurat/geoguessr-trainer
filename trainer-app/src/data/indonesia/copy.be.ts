import type { CountryCopy } from '../../types/geo';

/*
 * Indonesia's interface text in Belarusian (official orthography). Place names stay in
 * Indonesian, as on signs; region names are Indonesian too (Sumatera, Jawa).
 * Term choices and dictionary checks: src/i18n/README.md.
 */
export const copyBe: CountryCopy = {
  countryName: 'Інданезія',
  area: 'Паўднёва-Усходняя Азія',
  subtitle: 'Правінцыі, гарады і тэлефонныя коды: вывучыце іх, а потым трэніруйцеся, пакуль не запомніце.',
  setLabels: {
    dep: 'Правінцыі',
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
  allAreas: 'Уся Інданезія',
  phoneHint:
    'Нумары, што пачынаюцца з 08, — мабільныя і пра месца нічога не кажуць. Стацыянарны нумар пачынаецца з 02–09: гэтая лічба — група астравоў, наступная звужае да правінцыі. Jakarta — 021, Bali — 036, Medan — 061.',
  tips: {
    dep: 'Шыльды і білборды называюць правінцыю і, часцей, акругу («Kab. Garut»). Utara — поўнач, Selatan — поўдзень, Timur — усход, Barat — захад, Tengah — цэнтр, Tenggara — паўднёвы ўсход, таму назва правінцыі падказвае і кірунак. Вучыце па адной групе астравоў з фільтрам «Тэрыторыя»: Sumatera (алейныя пальмы, бляшаныя дахі; рагатыя дахі ў Sumatera Barat, дахі батакаў каля возера Toba), Jawa (дахі з дахоўкі, рысавыя палі; яванскае пісьмо на шыльдах у Yogyakarta і Surakarta, сунданскае ў Jawa Barat), Bali–Nusa Tenggara (храмавыя брамы і балійскае пісьмо на Bali, далей на ўсход — больш сухія астравы з кустоўем), Kalimantan (алейныя пальмы, мала панарам), Sulawesi (белыя платы з сінімі або чырвонымі палосамі, дамы бугаў на поўдні, седлападобныя дахі тараджа каля Rantepao, круглыя ўзгоркі з кукурузай у Gorontalo) і Maluku. У Papua і Papua Barat няма Street View; іх падзел на шэсць правінцый у 2022 годзе ў гульні нічога не мяняе. Хрысціянскія храмы падказваюць хрысціянскія раёны: Sulawesi Utara, Nusa Tenggara Timur, землі тараджа і батакаў.',
    city: 'Пачніце з Явы ад Jakarta да Surabaya (Bandung, Semarang, Yogyakarta, Malang), потым — буйныя гарады кожнага вострава: Medan, Padang і Palembang на Суматры; Pontianak, Banjarmasin і Balikpapan на Калімантане; Makassar, Palu і Manado на Сулавесі; Denpasar, Mataram і Kupang уздоўж Nusa Tenggara. Жоўтыя слупкі ля дарогі называюць тры гарады скарочана, найбуйнейшы зверху: шукайце іх сярод гэтых назваў. Баджай азначае Jakarta, бечак з матацыклам збоку — Medan.',
    tel: 'Большасць нумароў на шыльдах — мабільныя («HP» або «WA», пачынаюцца з 08): не звяртайце на іх увагі. Стацыянарны нумар пачынаецца з групы астравоў: 02 захад і цэнтр Явы, 03 Усходняя Ява, Bali і Nusa Tenggara, 04 Сулавесі, 05 Калімантан, 06 Aceh і поўнач Суматры, 07 астатняя Суматра, 09 Maluku і Papua. Наступная лічба звужае да правінцыі (пстрыкніце па ёй), таму вывучыце частыя коды: 021 Jakarta, 022 Bandung, 024 Semarang, 0274 Yogyakarta, 031 Surabaya, 036 Bali, 037 Lombok і Sumbawa, 038 Nusa Tenggara Timur, 041 Makassar, 043 Manado, 061 Medan, 075 Padang, 076 Pekanbaru. Паштовыя індэксы ў адрасах таксама пачынаюцца з лічбы рэгіёна: ад 1 (Jakarta) да 9 (Maluku і Papua).',
  },
  credits:
    'Контуры правінцый: BPS – Статыстыка Інданезіі, праз <a href="https://data.humdata.org/dataset/cod-ab-idn">OCHA (HDX)</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/3.0/igo/">CC BY-IGO 3.0</a>, спрошчаныя. Карта размяшчэння і рэльеф: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (грамадскі набытак). Каардынаты населеных пунктаў: <a href="https://www.geonames.org/">GeoNames</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Тэлефонныя коды — паводле нацыянальнага плана нумарацыі. Даныя сабраны для навучання (гл. RESEARCH.md у рэпазіторыі); каардынаты прыблізныя.',
  data: {
    phoneZones: {
      '02': { name: 'Захад і цэнтр Явы', description: 'Jakarta, Banten, Jawa Barat, Jawa Tengah, Yogyakarta.' },
      '03': { name: 'Усходняя Ява, Bali і Nusa Tenggara', description: 'Jawa Timur, Bali, Nusa Tenggara Barat, Nusa Tenggara Timur.' },
      '04': { name: 'Сулавесі', description: 'Sulawesi Tenggara, Sulawesi Selatan, Sulawesi Barat, Sulawesi Tengah, Sulawesi Utara, Gorontalo.' },
      '05': { name: 'Калімантан', description: 'Kalimantan Selatan, Kalimantan Tengah, Kalimantan Barat, Kalimantan Timur, Kalimantan Utara.' },
      '06': { name: 'Aceh і поўнач Суматры', description: 'Sumatera Utara, Aceh.' },
      '07': { name: 'Цэнтр і поўдзень Суматры', description: 'Sumatera Selatan, Bangka Belitung, Bengkulu, Lampung, Jambi, Sumatera Barat, Riau, Kepulauan Riau.' },
      '09': { name: 'Maluku і Papua', description: 'Maluku, Maluku Utara, Papua, Papua Barat.' },
    },
  },
};
