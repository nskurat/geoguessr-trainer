import type { CountryCopy } from '../../types/geo';

/*
 * Australia's interface text in Belarusian (official orthography). Place, state and river names
 * stay in English, as on the map and on signs; only the country name, seas and descriptive words
 * are translated. Term choices: src/i18n/README.md.
 */

const tasman = 'Тасманава мора';

export const copyBe: CountryCopy = {
  countryName: 'Аўстралія',
  area: 'Акіянія',
  subtitle:
    'Штаты і тэрыторыі, гарады, рэкі і тэлефонныя коды: вывучыце іх, а потым трэніруйцеся, пакуль не запомніце.',
  setLabels: {
    dep: 'Штаты і тэрыторыі',
    city: 'Гарады',
    riv: 'Рэкі',
    tel: 'Тэлефонныя коды',
  },
  departmentTerm: {
    one: 'Штат',
    many: 'Штаты',
    counted: { one: 'штат', few: 'штаты', many: 'штатаў', other: 'штата' },
  },
  seatLabel: 'Сталіца',
  codeLabel: 'Абрэвіятура',
  allAreas: 'Уся Аўстралія',
  phoneHint:
    'Мабільныя пачынаюцца з 04 і нічога не кажуць пра месца. Стацыянарны нумар — двухлічбавы код і восем лічбаў, (0X) XXXX XXXX, і на шыльдах код часта прапускаюць. Малыя подпісы паказваюць першую лічбу пасля кода: 08 9 — Western Australia, 08 8 — South Australia і Northern Territory.',
  tips: {
    dep: 'Штат відаць па дробязях ля дарогі. Слупкі ўсюды белыя, але чорна-белыя паласатыя — гэта Western Australia, з шырокім карычневым нізам — пераважна Western Australia, а чорна-жоўтыя — Queensland. Жоўтыя слупы дарожных знакаў — Western Australia; слупы са сталі і бетону (Stobie) — South Australia (а таксама Broken Hill і крыху ў Tasmania); іржавыя металічныя слупы ў дзірках — Northern Territory (зрэдку поўнач Western Australia); люмінесцэнтная жоўта-зялёная рамка вакол знакаў — амаль толькі Queensland; чырвоныя знакі No Stopping — New South Wales. Дарогі з нумарамі C… — Victoria і Tasmania (і часткова South Australia каля мяжы з Victoria), а ліміт 130 км/г бывае толькі ў Northern Territory. ACT (Canberra) і Northern Territory — тэрыторыі, тут яны лічацца разам з шасцю штатамі; маленькая Jervis Bay Territory паказана ў складзе New South Wales.',
    city: 'Па-за паўднёвым усходам пакрыццё — гэта ў асноўным шашы паміж нешматлікімі гарадамі, таму вывучайце гарады ў парадку дарогі. Дарога ўздоўж усходняга ўзбярэжжа: Cairns, Townsville, Mackay, Rockhampton, Maryborough, Brisbane, Coffs Harbour, Newcastle, Sydney. Stuart Highway перасякае цэнтр: Port Augusta, Coober Pedy, Alice Springs, Tennant Creek, Katherine, Darwin. Eyre Highway ідзе праз Nullarbor ад Ceduna да Norseman, а дарога ўздоўж заходняга ўзбярэжжа звязвае Perth, Geraldton, Carnarvon, Karratha, Port Hedland і Broome. Зялёныя ўказальнікі называюць наступныя гарады і адлегласць да іх. Назвы меншых гарадоў з’яўляюцца пры павелічэнні.',
    riv: 'На мосце звычайна стаіць знак з назвай ракі, таму ведайце, дзе цячэ кожная. Murray — мяжа паміж New South Wales і Victoria ад Snowy Mountains да South Australia, з гарадамі-блізнятамі на берагах (Albury і Wodonga, Echuca і Moama); Darling, Murrumbidgee, Lachlan і Macquarie перасякаюць плоскую глыбінку New South Wales, а Goulburn цячэ на поўнач праз Victoria да Murray. Вывучайце раку з фільтрам «Рака», дзе яе гарады ідуць ад вытоку да вусця, потым выберыце «Размясціць гарады».',
    tel: 'Большасць нумароў на шыльдах — мабільныя (04): не звяртайце на іх увагі. Код ахоплівае цэлыя штаты: 02 — New South Wales і ACT, 03 — Victoria і Tasmania, 07 — Queensland, 08 — South Australia, Northern Territory і Western Australia. Унутры 08 яго дзеліць наступная лічба: 08 9 (і навейшы 08 6) — Western Australia, 08 8 — South Australia і Northern Territory. Націсніце на штат, каб убачыць яго першыя лічбы (02 9 — Sydney, 03 9 — Melbourne, 07 3 — Brisbane). Памежныя гарады парушаюць правіла: у Broken Hill код 08, у гарадоў New South Wales на Murray вакол Deniliquin і Moama — 03, у Tweed Heads — 07, а ў Wodonga ў Victoria — 02.',
  },
  credits:
    'Контуры штатаў і рэчышчы рэк: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (грамадскі набытак); астравы Lord Howe і Macquarie не паказаныя, а Jervis Bay Territory паказана ў складзе New South Wales. Карта-лакатар і рэльеф: Natural Earth. Каардынаты гарадоў: <a href="https://www.geonames.org/">GeoNames</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Даўжыні рэк паводле Geoscience Australia, тэлефонныя коды — паводле нацыянальнага плана нумарацыі. Даныя сабраныя для вучобы (гл. RESEARCH.md у рэпазіторыі); каардынаты прыблізныя, а не для геадэзіі.',
  data: {
    phoneZones: {
      '02': {
        name: 'Цэнтральны ўсход',
        description: 'New South Wales і ACT (Sydney, Canberra, Newcastle, Wollongong); таксама Wodonga за Murray ў Victoria',
      },
      '03': {
        name: 'Паўднёвы ўсход',
        description: 'Victoria і Tasmania (Melbourne, Geelong, Hobart, Launceston); таксама гарады New South Wales на Murray вакол Deniliquin, Moama і Buronga',
      },
      '07': {
        name: 'Паўночны ўсход',
        description: 'Queensland (Brisbane, Gold Coast, Townsville, Cairns); таксама Tweed Heads адразу за мяжой у New South Wales',
      },
      '08': {
        name: 'Цэнтр і захад',
        description: 'South Australia, Northern Territory і Western Australia (Adelaide, Darwin, Perth); таксама Broken Hill на далёкім захадзе New South Wales',
      },
    },
    rivers: {
      r0: { flowsInto: 'Паўднёвы акіян (Encounter Bay)' },
      r1: { flowsInto: 'Murray (каля Wentworth)' },
      r2: { flowsInto: 'Murray' },
      r3: { flowsInto: 'Murrumbidgee' },
      r4: { flowsInto: 'Barwon (верхні Darling)' },
      r5: { flowsInto: 'Murray (каля Echuca)' },
      r6: { flowsInto: `${tasman} (каля Newcastle)` },
      r7: { flowsInto: 'Ціхі акіян (каля Yamba)' },
      r8: { flowsInto: `Storm Bay і ${tasman}` },
    },
  },
};
