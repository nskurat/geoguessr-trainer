import type { CountryCopy } from '../../types/geo';

/*
 * Czechia's interface text in Belarusian (official orthography). Place, region and river names stay
 * in Czech, as on the map and on signs; only country names, seas, historical lands and descriptive
 * words are translated. Term choices: src/i18n/README.md.
 */
export const copyBe: CountryCopy = {
  countryName: 'Чэхія',
  area: 'Еўропа',
  subtitle: 'Краі, гарады, рэкі і тэлефонныя коды: вывучыце іх, а потым трэніруйцеся, пакуль не запомніце.',
  setLabels: {
    dep: 'Краі',
    city: 'Гарады',
    riv: 'Рэкі',
    tel: 'Тэлефонныя коды',
  },
  departmentTerm: {
    one: 'Край',
    many: 'Краі',
    counted: { one: 'край', few: 'краі', many: 'краёў', other: 'края' },
  },
  seatLabel: 'Цэнтр',
  plateLabel: 'Літара нумарнога знака',
  allAreas: 'Уся Чэхія',
  phoneHint:
    'Стацыянарныя нумары маюць дзевяць лічбаў без 0 у пачатку, часта пасля +420: 377 123 456. Першыя дзве лічбы называюць край; малыя подпісы паказваюць другую (1 3 4 у Jihomoravský: 51, 53, 54). Praha — проста 2. Нумары на 6 і 7 — мабільныя, на 8 — са спецыяльным тарыфам, на 9 — сеткавыя: край яны не называюць.',
  tips: {
    dep: 'Спачатку прайдзіце ўздоўж мяжы, потым запоўніце сярэдзіну і прывязвайце кожны край да яго цэнтра; Středočeský акружае Praha і кіруецца з яе. Калі назвы горада не відаць, шукайце дробныя падказкі. Трохзначныя нумары дарог растуць вакол Прагі: малыя 1xx на поўдзень ад яе, далей захад, поўнач і ўсход, а вялікія 4xx — у Маравіі і Сілезіі; 5xx і 6xx нічога не кажуць. Першая лічба паштовага індэкса — шырокая тэрыторыя: 1 — Прага, 2 — цэнтр, 3 — захад і поўдзень, 4 — поўнач, 5 — усход гістарычнай Чэхіі і большая частка Vysočina, 6 — поўдзень Маравіі, 7 — поўнач і ўсход Маравіі. Фахверкавыя дамы паказваюць на паўночны захад і поўнач, вясковыя рады з вялікімі брамамі — на Маравію, вінаграднікі — на Jihomoravský. Таблічкі з назвамі вуліц звычайна чырвоныя; сінія часцей трапляюцца на ўсходзе, а ў Brno яны белыя з чырвоным. Літара пасля першай лічбы нумарнога знака — край першай рэгістрацыі машыны (A — Praha, B — Jihomoravský, T — Moravskoslezský): націсніце на край, каб убачыць яго літару.',
    city: 'Шмат гарадоў маюць аднолькавую назву, таму чытайце яе другую палову. Ústí nad Labem — на поўначы, Ústí nad Orlicí — на ўсходзе; Veselí nad Lužnicí — на поўдні, Veselí nad Moravou — на паўднёвым усходзе; Jablonec nad Nisou і Jablonec nad Jizerou — абодва ў Liberecký. «Na Moravě» значыць «у Маравіі», а не на рацэ: Nové Město na Moravě ляжыць у Vysočina. «Valašsk-» паказвае на Zlínský, «na Hané» — на раўніну вакол Olomouc, «na Šumavě» — на паўднёва-заходнюю мяжу.',
    riv: 'Рака часта ёсць у назве горада: «nad Labem» — «на рацэ Labe». Nad Nisou — заўсёды Liberecký, nad Lužnicí — заўсёды Jihočeský, nad Odrou — Moravskoslezský. Orlice мае два рукавы, якія сыходзяцца вышэй за Týniště, і гарады на абодвух — «nad Orlicí»; верхняя Berounka называецца Mže. Тры назвы, якіх няма на карце: nad Oslavou — гэта Vysočina, nad Metují — Královéhradecký, nad Bečvou — Olomoucký або Zlínský. Вывучайце раку з фільтрам «Рака», дзе яе гарады ідуць ад вытоку да вусця, потым выберыце «Размясціць гарады».',
    tel: 'Знайдзіце на шыльдзе стацыянарны нумар, прапусціце +420 і прачытайце дзве лічбы: яны дакладна называюць край. Ужо першая дзеліць краіну: 2 — Praha, 3 — захад, поўдзень і цэнтр, 4 — поўнач і ўсход гістарычнай Чэхіі, 5 — Маравія, Сілезія і Vysočina. Пары трэніруйце ў «Код → карта». Большасць нумароў на шыльдах — мабільныя (6 або 7), яны нічога не кажуць. Praha і Středočeský — адна афіцыйная зона, таму каля мяжы горада давярайце коду менш. Не блытайце код з паштовым індэксам: тэлефоны 46 і 49 маюць індэксы на 5, тэлефоны 57 і 58 — на 7. Нуль у пачатку — гэта Славакія або старая шыльда да 2002 года.',
  },
  credits:
    'Контуры краёў, рэчышчы рэк, карта-лакатар і рэльеф: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (грамадскі набытак); некалькі адрэзкаў рэк намаляваныя ўручную. Каардынаты гарадоў: <a href="https://www.geonames.org/">GeoNames</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Тэлефонныя коды — паводле дзяржаўнай пастановы аб нумарацыі. Дадзеныя сабраныя для вучобы (гл. RESEARCH.md у рэпазіторыі); каардынаты і рэчышчы прыблізныя, а не для геадэзіі.',
  data: {
    phoneZones: {
      '2': {
        name: 'Praha',
        description: 'Толькі Praha, без другой лічбы, якая б удакладняла. Афіцыйная зона аб’ядноўвае Praha і Středočeský, таму 2 можа трапіцца і адразу за горадам.',
      },
      '3': {
        name: 'Захад, поўдзень і цэнтр гістарычнай Чэхіі',
        description: '31 і 32 — Středočeský, 35 — Karlovarský, 37 — Plzeňský, 38 і 39 — Jihočeský.',
      },
      '4': {
        name: 'Поўнач і ўсход гістарычнай Чэхіі',
        description: '41 і 47 — Ústecký, 48 — Liberecký, 49 — Královéhradecký, 46 — Pardubický.',
      },
      '5': {
        name: 'Маравія, Сілезія і Vysočina',
        description: '51, 53 і 54 — Jihomoravský, 55 і 59 — Moravskoslezský, 56 — Vysočina, 57 — Zlínský, 58 — Olomoucký.',
      },
    },
    rivers: {
      r0: { flowsInto: 'Labe каля Mělník' },
      r1: { flowsInto: 'Паўночнае мора ніжэй за Гамбург' },
      r2: { flowsInto: 'Дунай каля Браціславы' },
      r3: { flowsInto: 'Labe каля Litoměřice' },
      r4: { flowsInto: 'Vltava ў Praha' },
      r5: { flowsInto: 'Vltava каля Davle' },
      r6: { flowsInto: 'Morava на поўдзень ад Břeclav' },
      r7: { flowsInto: 'Dyje каля вадасховішчаў Nové Mlýny' },
      r8: { flowsInto: 'Балтыйскае мора каля Świnoujście' },
      r9: { flowsInto: 'Vltava каля Týn nad Vltavou' },
      r10: { flowsInto: 'Labe каля Brandýs nad Labem' },
      r11: { flowsInto: 'Labe ў Hradec Králové' },
      r12: { flowsInto: 'Odra на поўнач ад Gubin, на польска-нямецкай мяжы' },
    },
  },
};
