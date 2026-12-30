import type { CountryCopy } from '../../types/geo';

/*
 * Slovakia's interface text in Belarusian (official orthography). Place and river names stay in
 * their official Slovak form, as on the map and on signs; only country names, seas and
 * descriptive words are translated. Term choices: src/i18n/README.md.
 */
export const copyBe: CountryCopy = {
  countryName: 'Славакія',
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
    counted: { one: 'край', few: 'краі', many: 'краёў', other: 'краю' },
  },
  seatLabel: 'Сталіца',
  allAreas: 'Уся Славакія',
  phoneHint: '',
  tips: {
    dep: 'Кожны край названы па сваёй сталіцы: вывучыце восем сталіц — і будзеце ведаць восем краёў. Стацыянарны нумар на шыльдзе ўдакладняе месца: кодам прысвечаны раздзел «Тэлефонныя коды». Роўныя палі да самага далягляду — гэта паўднёвы захад; раўніна з пагоркамі далёка ззаду — паўднёвы ўсход; высокія горы — поўнач. На літары нумарных знакаў не зважайце: з 2023 года яны больш не абазначаюць раён.',
    city: 'Чытайце ў назве стары рэгіён: Liptovský і Oravský — гэта край Žilinský; Spišský і Spišská — ваколіцы Poprad і Spišská Nová Ves на ўсходзе. Другая назва па-венгерску — паўднёвая паласа ад Dunajská Streda да паўднёвага ўсходу; другая назва кірыліцай (па-русінску) — паўночны ўсход краю Prešovský. Дарожныя знакі паказваюць на наступны вялікі горад, таму ведайце, у які бок ляжыць кожны. Жоўтыя кругі на бетонных слупах сустракаюцца пераважна вакол Nitra і Trnava.',
    riv: 'Рака ёсць у назвах вёсак: nad Váhom, nad Hronom, nad Topľou, nad Laborcom — гэта «на рацэ» Váh, Hron, Topľa, Laborec. Váh апісвае дугу ад Татраў праз Žilina і Trenčín да Komárno, і побач з ім ідзе аўтамагістраль; Hron перасякае цэнтр праз Banská Bystrica і Zvolen; Hornád працякае праз Košice; Topľa і Laborec цякуць па паўночным усходзе. Вывучайце раку з фільтрам «Рака», дзе яе гарады ідуць ад вытоку да вусця, потым выберыце «Размясціць гарады».',
    tel: 'Чытайце пачатак стацыянарнага нумара на шыльдзе або фургоне: тры лічбы, а для Bratislava толькі 02. 041 — гэта Žilina. Кожны код названы па адным горадзе, таму вучыце код разам з горадам. Першыя лічбы паказваюць бок краіны: 02 — Bratislava, 03x — захад, 04x — цэнтр, 05x — усход. Пастка — край Trenčiansky: ён на захадзе, але побач з 032 мае 042 (Považská Bystrica) і 046 (Prievidza). Шэсць кодаў агульныя для двух або трох краёў: 034 — гэта Senica, Malacky і Myjava, а 033 — Trnava і Pezinok. Пасля +421 нуль не пішуць: +421 41 — гэта 041. На 09 (мабільныя), 0800 і 0850 не зважайце: яны дзейнічаюць па ўсёй краіне. Паштовы індэкс — іншы нумар: пяць лічбаў, пішацца 010 01.',
  },
  credits:
    'Контуры краёў, зацяненне рэльефу і большасць рэчышчаў: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (грамадскі набытак); астатнія рэчышчы намаляваныя ўручную. Каардынаты населеных пунктаў: <a href="https://www.geonames.org/">GeoNames</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Гарады і рэкі сабраныя для вучобы (гл. RESEARCH.md у рэпазіторыі); каардынаты і рэчышчы прыблізныя, а не для геадэзіі.',
  data: {
    rivers: {
      r0: { flowsInto: 'Чорнае мора ў Румыніі' },
      r1: { flowsInto: 'Dunaj каля Komárno' },
      r2: { flowsInto: 'Dunaj каля Štúrovo' },
      r3: { flowsInto: 'Váh каля Komoča' },
      r4: { flowsInto: 'Dunaj на ўсход ад Štúrovo, на мяжы з Венгрыяй' },
      r5: { flowsInto: 'Váh каля Kraľovany' },
      r6: { flowsInto: 'Sajó (Slaná) у Венгрыі' },
      r7: { flowsInto: 'Ondava каля Parchovany' },
      r8: { flowsInto: 'Latorica на паўднёвым усходзе' },
    },
  },
};
