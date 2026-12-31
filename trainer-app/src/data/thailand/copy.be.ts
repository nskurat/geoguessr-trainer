import type { CountryCopy } from '../../types/geo';

/*
 * Thailand's interface text in Belarusian (official orthography). Place names stay in their
 * official romanisation (RTGS), as on the map and on green road signs; Thai script appears
 * only where players see it on signs. Term choices and dictionary checks: src/i18n/README.md.
 */
export const copyBe: CountryCopy = {
  countryName: 'Тайланд',
  area: 'Паўднёва-Усходняя Азія',
  subtitle: 'Правінцыі, гарады, тэлефонныя коды і пачаткі назваў: вывучыце іх, а потым трэніруйцеся, пакуль не запомніце.',
  setLabels: {
    dep: 'Правінцыі',
    city: 'Гарады',
    tel: 'Тэлефонныя коды',
    nom: 'Пачаткі назваў',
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
  plateLabel: 'Тайскім пісьмом (назва · прэфікс сельскіх дарог)',
  allAreas: 'Увесь Тайланд',
  phoneHint:
    'Нумары з 10 лічбаў, што пачынаюцца з 06, 08 ці 09, — мабільныя або інтэрнэт-тэлефоны і нічога не кажуць пра месца. Стацыянарны нумар мае 9 лічбаў: 02 і яшчэ сем — гэта Bangkok і суседнія правінцыі, усе астатнія коды трохзначныя. Ужо другая лічба звужае пошук: 03 — цэнтр, усход і захад, 04 — Isan, 05 — поўнач, 07 — поўдзень.',
  tips: {
    dep: 'Вывучайце па адным рэгіёне з фільтрам «Тэрыторыя», потым пераключыцеся на «Увесь Тайланд». Шэсць рэгіёнаў — афіцыйныя геаграфічныя: Phak Nuea (горная поўнач), Isan (плоскі паўночны ўсход: чырвоная глеба, рыс і маніёк), Phak Klang (цэнтральныя раўніны вакол Bangkok, да Phitsanulok і Sukhothai), Phak Tawan Ok (усходняе ўзбярэжжа, садавіна і дурыян каля Chanthaburi), Phak Tawan Tok (узгоркі на мяжы з М’янмай, ад Tak да Prachuap Khiri Khan) і Phak Tai (паўвостраў: каўчук і алейная пальма, мячэці і надпісы арабскім пісьмом (джаві) на крайнім поўдні). Націсніце на правінцыю, каб убачыць яе назву тайскім пісьмом і двухлітарны прэфікс сельскіх дарог: слупок ці знак «ชม. 3010» азначае сельскую дарогу ў Chiang Mai. Вельмі шырокая рака з Лаосам на тым беразе — гэта Меконг: вы на мяжы Isan паміж Loei і Ubon Ratchathani або каля Chiang Saen і Chiang Khong на крайняй поўначы.',
    city: 'Пачніце з гарадоў на чатырох магістралях з Bangkok: шаша 1 на поўнач (Nakhon Sawan, Kamphaeng Phet, Tak, Lampang, Chiang Rai), шаша 2 на паўночны ўсход (Nakhon Ratchasima, Khon Kaen, Udon Thani, Nong Khai), шаша 3 уздоўж усходняга ўзбярэжжа (Chon Buri, Pattaya, Rayong і далей да Trat) і шаша 4 на поўдзень (Hua Hin, Chumphon, потым уздоўж заходняга ўзбярэжжа да Hat Yai). Нумары нацыянальных дарог падпарадкоўваюцца той жа схеме: першая лічба 1 — поўнач, 2 — паўночны ўсход, 3 — цэнтр, усход і верх паўвострава, 4 — астатні поўдзень. На зялёных знаках магістраляў назвы падпісаны лацінкай пад тайскім тэкстам; на малых дарогах бывае толькі тайскае пісьмо, таму навучыцеся пазнаваць некалькі назваў правінцый па-тайску (націсніце на правінцыю).',
    tel: 'На шыльдах крам і прыдарожнай рэкламе ў Тайландзе часта ёсць нумар тэлефона, і стацыянарны нумар адразу паказвае мясцовасць. Спачатку вывучыце другую лічбу (03 — цэнтр, усход і захад, 04 — Isan, 05 — поўнач, 07 — поўдзень), потым зоны ўнутры кожнай групы з «Якая зона?». Нумары, што пачынаюцца з 06, 08 ці 09, не ўлічвайце: гэта мабільныя або інтэрнэт-тэлефоны. Некалькі раёнаў карыстаюцца кодам суседзяў (Phutthamonthon — 02, Nam Nao — 043, Sam Ngam і Wachirabarami — 055); на карце паказаны галоўны код кожнай правінцыі.',
    nom: 'Першае слова назвы часта выдае рэгіён. Ban значыць толькі «вёска», таму чытайце слова пасля яго. Mae, San і Sop — гэта поўнач (Mae Sai, San Kamphaeng, Sop Prap), аж да Mae Sot у правінцыі Tak. Non, Kham і Phon — Isan. Khuan — поўдзень. Kampong — Pattani, Yala або Narathiwat; гэта маленькія вёскі, а на малых дарогах надпісы могуць быць толькі па-тайску. Дзве пасткі: Nong сустракаецца ўсюды, у Isan толькі палова такіх назваў, а Bang і Khlong не абавязкова значаць цэнтр: іх шмат і на поўдні, і на ўсходзе.',
  },
  credits:
    'Контуры правінцый: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (грамадскі набытак). Каардынаты населеных пунктаў: <a href="https://www.geonames.org/">GeoNames</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Тэлефонныя коды — паводле плана нумарацыі NBTC (Нацыянальнай камісіі па тэлерадыёвяшчанні і тэлекамунікацыях). Даныя сабраныя для навучання (гл. RESEARCH.md у рэпазіторыі); каардынаты прыблізныя.',
  data: {
    namePatterns: {
      p0: { where: 'Поўнач, аж да Mae Sot у правінцыі Tak', origin: 'З паўночнатайскай: mae — рака, sop — месца, дзе сыходзяцца дзве ракі, san — сухое ўзвышанае месца' },
      p1: { where: 'Isan, паўночны ўсход', origin: 'З гаворак Isan: non — узвышанае месца, phon — пагорак, kham — месца з вадой' },
      p2: { where: 'Паўвостраў, ад Chumphon да Songkhla і Satun', origin: 'З паўднёватайскай: khuan — невысокі пагорак' },
      p3: { where: 'Крайні поўдзень, дзе гавораць па-малайску: Pattani, Yala і Narathiwat', origin: 'Малайскае kampong — «вёска»' },
    },
    phoneZones: {
      '02': { description: 'Bangkok і тры суседнія правінцыі (Nonthaburi, Pathum Thani, Samut Prakan); таксама раён Phutthamonthon правінцыі Nakhon Pathom.' },
      '032': { description: 'Ratchaburi, Phetchaburi, Prachuap Khiri Khan (Hua Hin, Cha-am)' },
      '034': { description: 'Kanchanaburi, Nakhon Pathom, Samut Sakhon, Samut Songkhram' },
      '035': { description: 'Phra Nakhon Si Ayutthaya, Ang Thong, Suphan Buri' },
      '036': { description: 'Lop Buri, Sing Buri, Saraburi' },
      '037': { description: 'Prachin Buri, Nakhon Nayok, Sa Kaeo (Aranyaprathet)' },
      '038': { description: 'Chon Buri (Pattaya, Si Racha), Rayong, Chachoengsao' },
      '039': { description: 'Chanthaburi, Trat' },
      '042': { description: 'Мекангскі бок Isan: Udon Thani, Nong Khai, Bueng Kan, Nong Bua Lamphu, Loei, Sakon Nakhon, Nakhon Phanom, Mukdahan' },
      '043': { description: 'Khon Kaen, Maha Sarakham, Roi Et, Kalasin; таксама раён Nam Nao правінцыі Phetchabun' },
      '044': { description: 'Nakhon Ratchasima, Buri Ram, Surin, Chaiyaphum' },
      '045': { description: 'Ubon Ratchathani, Si Sa Ket, Yasothon, Amnat Charoen' },
      '053': { description: 'Chiang Mai, Chiang Rai, Lamphun, Mae Hong Son; навейшыя нумары пачынаюцца таксама з 052' },
      '054': { description: 'Lampang, Phrae, Nan, Phayao' },
      '055': { description: 'Phitsanulok, Uttaradit, Sukhothai, Kamphaeng Phet, Tak (Mae Sot); таксама раёны Sam Ngam і Wachirabarami правінцыі Phichit' },
      '056': { description: 'Nakhon Sawan, Chai Nat, Uthai Thani, Phichit, Phetchabun' },
      '073': { description: 'Крайні поўдзень: Pattani, Yala (Betong), Narathiwat (Su-ngai Kolok)' },
      '074': { description: 'Songkhla (Hat Yai, Sadao), Satun, Phatthalung' },
      '075': { description: 'Nakhon Si Thammarat, Krabi, Trang' },
      '076': { description: 'Phuket, Phang Nga (Takua Pa, Khao Lak)' },
      '077': { description: 'Surat Thani (Ko Samui), Ranong, Chumphon' },
    },
  },
};
