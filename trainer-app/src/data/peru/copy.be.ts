import type { CountryCopy } from '../../types/geo';

/*
 * Peru's interface text in Belarusian (official orthography). Place names stay in
 * their official Spanish form, as on the map and on signs; only the country name,
 * English exonyms (the Sacred Valley) and descriptive words are translated. Term
 * choices and dictionary checks: src/i18n/README.md.
 */

const pacific = 'Ціхі акіян';

export const copyBe: CountryCopy = {
  countryName: 'Перу',
  area: 'Паўднёвая Амерыка',
  subtitle:
    'Рэгіёны, гарады, тэлефонныя коды і даліны рэк: вывучыце іх, а потым трэніруйцеся, пакуль не запомніце.',
  setLabels: {
    dep: 'Рэгіёны',
    city: 'Гарады',
    tel: 'Тэлефонныя коды',
    riv: 'Даліны рэк',
    land: 'Ландшафт',
  },
  regionTerm: {
    one: 'Макрарэгіён',
    many: 'Макрарэгіёны',
    counted: { one: 'макрарэгіён', few: 'макрарэгіёны', many: 'макрарэгіёнаў', other: 'макрарэгіёна' },
  },
  departmentTerm: {
    one: 'Рэгіён',
    many: 'Рэгіёны',
    counted: { one: 'рэгіён', few: 'рэгіёны', many: 'рэгіёнаў', other: 'рэгіёна' },
  },
  seatLabel: 'Сталіца',
  allAreas: 'Усё Перу',
  phoneHint:
    'Мабільныя нумары (9 лічбаў, пачынаюцца з 9) не прывязаныя да мясцовасці. Стацыянарны нумар з двухзначным кодам у дужках, напрыклад (044) ці (084), дакладна паказвае рэгіён; (01) — гэта Lima, Callao або правінцыі рэгіёна Lima.',
  tips: {
    dep: 'Вывучайце па адным макрарэгіёне з фільтрам «Тэрыторыя», потым пераключыцеся на «Усё Перу». Пяць макрарэгіёнаў — навучальная групоўка, а не афіцыйная: Lima y Callao, Norte (паўночнае ўзбярэжжа і поўнач Андаў), Centro (цэнтральныя Анды), Sur ад Ica да Puno і амазонскі Oriente. Прывязвайце кожны рэгіён да яго сталіцы і да дарогі, па якой вы б туды заехалі: узбярэжжа — гэта адна доўгая Panamericana, горы — ланцуг далін.',
    city: 'Большая частка пакрыцця Street View ідзе ўздоўж Panamericana на ўзбярэжжы і некалькіх дарог у Андах і Амазоніі, таму вывучайце гарады на іх па парадку. З фільтрам «Тэрыторыя» вывучайце гарады аднаго макрарэгіёна; назвы меншых гарадоў з’яўляюцца пры павелічэнні.',
    tel: 'Трэніруйце «Якая зона?» на асобных рэгіёнах: першая лічба групуе краіну (04 — поўнач і цэнтр, 05 — поўдзень, 06 — цэнтр і Loreto, 07 — паўночнае ўзбярэжжа і Cajamarca, 08 — бок Cusco). Заўважылі стацыянарны нумар накшталт (054) на шыльдзе крамы, школы ці гатэля — і рэгіён адразу вядомы.',
    riv: 'Назвы перуанскіх гарадоў рэдка ўтрымліваюць назву ракі, але дарогі ў Андах і Амазоніі ідуць далінамі: Callejón de Huaylas — гэта Santa, Свяшчэнная даліна (Valle Sagrado) — Urubamba, Carretera Central падымаецца ўздоўж Rímac. Вывучыце гарады кожнай даліны ад вытоку да вусця, потым выберыце «Размясціць гарады».',
    land:
      'Пачніце з рэжыму «Вывучэнне» з уключаным рэльефам: коста — вузкая пустынная паласа ўздоўж Ціхага акіяна, сьера — горы, сельва — усё зялёнае на ўсход ад іх. Потым трэніруйце «Якая зона?» на сапраўдных гарадах. У GeoGuessr зона — першае, што паказвае перуанская панарама: пустынны пясок, андскія палі або лес і чырвоная глеба.',
  },
  credits:
    'Контуры рэгіёнаў і большасць рэчышчаў рэк: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (грамадскі набытак); Callao паказаны разам з Lima Metropolitana. Тэлефонныя коды, гарады і гарады на рэках сабраныя з Вікіпедыі і гайдаў па GeoGuessr (гл. RESEARCH.md у рэпазіторыі). Каардынаты і рэчышчы прыблізныя і сабраныя для вучобы, а не для геадэзіі.' +
    ' Ландшафтныя зоны: накрэсленыя для гэтага трэнажора па даных вышынь <a href="https://www.ncei.noaa.gov/products/etopo-global-relief-model">NOAA ETOPO1</a> (грамадскі набытак) і геаграфічных даведніках, наўмысна прыблізныя; малюнкі зон — уласная праца (MIT).',
  data: {
    // Zone names are region names and stay as in the data; descriptions list places.
    phoneZones: {
      '01': {
        description: 'Lima Metropolitana, Callao і правінцыі рэгіёна Lima (Huacho, Huaral, Barranca, Cañete)',
      },
      '041': { description: 'Amazonas (Chachapoyas, Bagua)' },
      '042': { description: 'San Martín (Moyobamba, Tarapoto, Juanjuí)' },
      '043': { description: 'Áncash (Huaraz, Chimbote, Callejón de Huaylas)' },
      '044': { description: 'La Libertad (Trujillo, Pacasmayo, Huamachuco)' },
      '051': { description: 'Puno (Puno, Juliaca, возера Titicaca)' },
      '052': { description: 'Tacna' },
      '053': { description: 'Moquegua (Moquegua, Ilo)' },
      '054': { description: 'Arequipa (Arequipa, Camaná, Mollendo)' },
      '056': { description: 'Ica (Ica, Chincha, Pisco, Nasca)' },
      '061': { description: 'Ucayali (Pucallpa)' },
      '062': { description: 'Huánuco (Huánuco, Tingo María)' },
      '063': { description: 'Pasco (Cerro de Pasco, Oxapampa)' },
      '064': { description: 'Junín (Huancayo, Tarma, La Oroya, Satipo)' },
      '065': { description: 'Loreto (Iquitos, Yurimaguas)' },
      '066': { description: 'Ayacucho (Ayacucho, Huanta, Puquio)' },
      '067': { description: 'Huancavelica' },
      '072': { description: 'Tumbes' },
      '073': { description: 'Piura (Piura, Sullana, Talara, Paita)' },
      '074': { description: 'Lambayeque (Chiclayo)' },
      '076': { description: 'Cajamarca (Cajamarca, Jaén, Chota)' },
      '082': { description: 'Madre de Dios (Puerto Maldonado)' },
      '083': { description: 'Apurímac (Abancay, Andahuaylas)' },
      '084': { description: 'Cusco (Cusco, Sicuani, Quillabamba)' },
    },
    landZones: {
      costa: {
        name: 'Коста',
        cues: 'Плоская або хвалістая пясчаная і жвіровая пустыня, часта пад шэрым небам, за ёй — голыя бурыя ўзгоркі. Зеляніна бывае толькі ў арашаных далінах рэк (цукровы трыснёг, рыс, спаржа) і вакол гарадоў на Panamericana. На поўнач ад Chiclayo пясок усеяны нізкімі зараснікамі ражковага дрэва (algarrobo).',
        exceptions: 'Tumbes і самая поўнач зелянейшыя: мангравыя зараснікі і бананы. Зімой марскі туман робіць некаторыя схілы (lomas) зялёнымі. На поўдзень ад Nazca пустыня падымаецца высока, таму Arequipa і Moquegua выглядаюць сухімі, але тут залічаныя да сьеры.',
      },
      sierra: {
        name: 'Сьера',
        cues: 'Стромкія горы і высокія даліны: шэрагі эўкаліптаў, лапікі палёў на схілах, дамы з самана або цэглы пад бляшаным ці чарапічным дахам, звілістыя дарогі. Вышэй за каля 3800 м — адкрытыя травяністыя пусткі (puna) з ламамі, альпакамі і азёрамі, як Titicaca.',
        exceptions: 'Глыбокія даліны ўнутры Андаў (Huánuco, Mantaro, Apurímac, Marañón) цёплыя і сухія, з кактусамі і садавінай. Вакол Arequipa — пустыня пад вулканамі. Заходні схіл голы і сухі, усходні пераходзіць у лес.',
      },
      selva: {
        name: 'Сельва',
        cues: 'Густы зялёны лес, чырвона-аранжавая глеба і шырокія бурыя рэкі. Драўляныя дамы, часта на слупах, пальмы і бананы, усюды мотатаксі. На Амазонскай нізіне нізка і горача; на ўсходнім схіле Андаў — імглістыя лясістыя хрыбты.',
        exceptions: 'На ўсходнім схіле (Oxapampa, бок Chachapoyas) лес перамешваецца з горнымі палямі. Даліна Marañón каля Jaén і Bagua цёплая і часткова сухая, з рысавымі палямі. Нізіну перасякае мала дарог, таму большая частка пакрыцця — Iquitos, Pucallpa, Tarapoto і Puerto Maldonado.',
      },
    },
    landExamples: {
      piura: { why: 'Плоская пустынная раўніна з зараснікамі ражковага дрэва, далёка на захад ад Андаў.' },
      chiclayo: { why: 'Прыбярэжная пустыня з арашаным цукровым трыснёгам і рысам вакол горада.' },
      trujillo: { why: 'Пясчаная прыбярэжная пустыня паміж арашанымі далінамі, у глыбіні — голыя ўзгоркі.' },
      chimbote: { why: 'Пустынны порт на ўзроўні мора, за ім — сухія бурыя ўзгоркі.' },
      lima: { why: 'Прыбярэжная пустыня пад зімовым туманам; горад акружаюць голыя ўзгоркі.' },
      pisco: { why: 'Плоскае пустыннае ўзбярэжжа з арашанымі вінаграднікамі і баваўнянымі палямі.' },
      camana: { why: 'Зялёнае арашанае дно даліны, урэзанае ў высокія пустынныя абрывы над морам.' },
      ilo: { why: 'Пустынны порт, на ўзгорках вакол — ніякай расліннасці.' },
      cajamarca: { why: 'Высокая зялёная катлавіна на вышыні каля 2700 м, з палямі і эўкаліптамі на схілах.' },
      huaraz: { why: 'Даліна на вышыні каля 3000 м пад заснежанымі вяршынямі Cordillera Blanca.' },
      'cerro-de-pasco': { why: 'Бязлесая puna вышэй за 4300 м, з руднікамі і травой.' },
      huancayo: { why: 'Шырокая апрацаваная даліна Mantaro на вышыні каля 3250 м.' },
      ayacucho: { why: 'Сухая высакагорная даліна на вышыні каля 2750 м, з кактусамі і тэрасамі на схілах.' },
      andahuaylas: { why: 'Апрацаваная андская даліна на вышыні каля 2900 м сярод высокіх гор.' },
      cusco: { why: 'Высакагорная катлавіна на вышыні каля 3400 м, з чарапічнымі дахамі і эўкаліптамі.' },
      puno: { why: 'Адкрытае альтыплана на вышыні каля 3800 м, на беразе возера Titicaca.' },
      iquitos: { why: 'Амазонская нізіна на вышыні каля 100 м; сюды дабіраюцца ракой або самалётам, не дарогай.' },
      yurimaguas: { why: 'Рачны порт на Huallaga ў гарачым нізінным лесе.' },
      tarapoto: { why: 'Цёплыя лясістыя ўзгоркі на вышыні каля 350 м, з мотатаксі і чырвонай глебай.' },
      juanjui: { why: 'Гарачае дно даліны Huallaga з рысам, бананамі і лесам.' },
      pucallpa: { why: 'Плоская Амазонская нізіна на вышыні каля 150 м на рацэ Ucayali.' },
      atalaya: { why: 'Нізінны лес там, дзе зліваюцца рэкі Tambo і Urubamba.' },
      'puerto-maldonado': { why: 'Плоскі нізінны лес на вышыні каля 180 м, з чырвонымі грунтавымі дарогамі.' },
      aguaytia: { why: 'Лес ля падножжа Андаў на дарозе ў Pucallpa.' },
    },
    landImages: {
      costa: { alt: 'Малюнак: прамая дарога праз плоскую пясчаную пустыню, голыя бурыя ўзгоркі і шэрае неба, удалечыні — зялёная арашаная паласа.' },
      sierra: { alt: 'Малюнак: звілістая дарога паміж стромкімі гарамі з лапікамі палёў, эўкаліптамі і заснежанай вяршыняй.' },
      selva: { alt: 'Малюнак: чырвоная грунтавая дарога праз густы зялёны лес з пальмамі, драўляным домам на слупах і мотатаксі.' },
    },
    rivers: {
      r0: { flowsInto: 'Атлантычны акіян (праз Бразілію)' },
      r1: { flowsInto: 'Marañón, утвараючы Amazonas каля Nauta' },
      r2: { flowsInto: 'Marañón' },
      r3: { flowsInto: 'Tambo, утвараючы Ucayali каля Atalaya' },
      r4: { flowsInto: pacific },
      r5: { flowsInto: `${pacific} каля Callao` },
    },
  },
};
