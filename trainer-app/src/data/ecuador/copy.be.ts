import type { CountryCopy } from '../../types/geo';

/*
 * Ecuador's interface text in Belarusian (official orthography). Place names stay in Spanish, as
 * on signs; the natural regions (Costa, Sierra, Amazonía) are Spanish names too, as Peru's are.
 * Term choices and dictionary checks: src/i18n/README.md.
 */
export const copyBe: CountryCopy = {
  countryName: 'Эквадор',
  area: 'Паўднёвая Амерыка',
  subtitle: 'Правінцыі і іх літары на нумарах, гарады і тэлефонныя коды: вывучыце іх, а потым трэніруйцеся, пакуль не запомніце.',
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
  plateLabel: 'Нумары пачынаюцца з',
  allAreas: 'Увесь Эквадор',
  phoneHint:
    'Мабільныя нумары (09 і яшчэ восем лічбаў) пра месца нічога не кажуць. Стацыянарны нумар — гэта адна лічба пасля 0 і сем лічбаў, напрыклад (02) 2xx-xxxx: 02 — Quito, 03 — цэнтральныя Анды, 04 — Guayaquil, 05 — Manabí і Los Ríos, 06 — поўнач, 07 — поўдзень. Galápagos, якіх няма на гэтай карце, — 05.',
  tips: {
    dep: 'Глядзіце на першую літару нумара машыны або нумара на таксі: гэта правінцыя, дзе машына зарэгістраваная (P — Pichincha, G — Guayas, A — Azuay). Дванаццаць літар не супадаюць з першай літарай назвы: U — Cañar, H — Chimborazo, X — Cotopaxi, O — El Oro, R — Los Ríos, V — Morona Santiago, Q — Orellana, S — Pastaza, J — Santo Domingo, Y — Santa Elena, K — Sucumbíos (і W — Galápagos); P з Quito трапляецца ўсюды. Націсніце на правінцыю, каб убачыць яе літару. Вывучайце па адным рэгіёне з фільтрам «Тэрыторыя»: Costa (раўніна; бананы на паўднёвым захадзе, вельмі суха паміж Guayaquil і Manta; Esmeraldas зялёная і пагорыстая), Sierra (Анды, звілістыя дарогі; чырвоная глеба на поўдні, сосны ў Chimborazo) і Amazonía (плоскі лес, дрэвы з белай карой і алейныя пальмы; панарамы толькі ўздоўж некалькіх дарог). Galápagos, дзе ёсць толькі пешыя панарамы, на гэтай карце няма.',
    city: 'Вывучайце гарады ўздоўж трох доўгіх дарог. Panamericana (E35) ідзе праз Анды: Tulcán, Ibarra, Quito, Latacunga, Ambato, Riobamba, Azogues, Cuenca, Loja. Дарога па нізіне (E25) злучае Santo Domingo, Quevedo, Babahoyo, Guayaquil і Machala; прыбярэжная (E15) ідзе ад Esmeraldas міма Manta і Puerto López да Salinas. У Амазоніі панарамы ёсць толькі ў гарадах на дарогах: Nueva Loja, Coca (Puerto Francisco de Orellana), Tena, Puyo, Macas, Zamora. На зялёных кіламетровых слупках напісаны нумар дарогі.',
    tel: 'Большасць нумароў на шыльдах — мабільныя (09): не звяртайце на іх увагі. У стацыянарнага нумара адна лічба пасля 0, і кожная лічба — гэта блок цэлых правінцый: 02 — Quito і Santo Domingo, 03 — цэнтральныя Анды ад Latacunga да Riobamba і Pastaza, 04 — Guayaquil і Santa Elena, 05 — Manabí і Los Ríos, 06 — поўнач ад Esmeraldas праз Ibarra да Nueva Loja і Tena, 07 — поўдзень ад Cuenca і Macas да Machala, Loja і Zamora. Трэніруйце «Якая зона?», пакуль межы не стануць аўтаматычнымі: 04 і 05 — толькі ўзбярэжжа, але 02, 06 і 07 спускаюцца з Андаў да ўзбярэжжа, а 03, 06 і 07 заходзяць у Амазонію.',
  },
  credits:
    'Контуры правінцый: <a href="https://www.geoboundaries.org/">geoBoundaries</a> (CC0); Galápagos не паказаныя. Карта-лакатар і рэльеф: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (грамадскі набытак). Каардынаты гарадоў: <a href="https://www.geonames.org/">GeoNames</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Літары на нумарах і тэлефонныя коды сабраныя з Вікіпедыі, нацыянальнага плана нумарацыі і гайдаў па GeoGuessr (гл. RESEARCH.md у рэпазіторыі). Каардынаты прыблізныя і сабраныя для вучобы, а не для геадэзіі.',
  data: {
    phoneZones: {
      '02': { description: 'Pichincha і Santo Domingo de los Tsáchilas (Quito, Santo Domingo, Cayambe)' },
      '03': {
        name: 'Цэнтральныя Анды',
        description: 'Cotopaxi, Tungurahua, Chimborazo, Bolívar і Pastaza (Latacunga, Ambato, Riobamba, Guaranda, Puyo)',
      },
      '04': { description: 'Guayas і Santa Elena (Guayaquil, Milagro, Salinas)' },
      '05': {
        name: 'Manabí і Los Ríos',
        description: 'Manabí і Los Ríos (Portoviejo, Manta, Quevedo, Babahoyo); таксама Galápagos',
      },
      '06': {
        name: 'Поўнач',
        description: 'Carchi, Imbabura, Esmeraldas, Sucumbíos, Napo і Orellana (Tulcán, Ibarra, Esmeraldas, Nueva Loja, Tena, Coca)',
      },
      '07': {
        name: 'Поўдзень',
        description: 'Azuay, Cañar, El Oro, Loja, Morona Santiago і Zamora Chinchipe (Cuenca, Machala, Loja, Macas)',
      },
    },
  },
};
