# Interface languages

How the interface is translated, and the checks behind the Belarusian wording. The
structure is summarised in `AGENTS.md` ("Interface languages"); this file is for
translators and reviewers.

## Files

| What | Where |
|---|---|
| Interface strings, English (source of truth, defines every key) | `en.ts` |
| Interface strings, Belarusian (typed `Messages`: a missing key fails `npm run typecheck`) | `be.ts` |
| Interface strings, Russian (typed `Messages`) | `ru.ts` |
| Active language, `t()` / `th()` (the language switch is `state/LanguageContext.tsx`) | `index.ts` |
| Plural selection, interpolation, language negotiation (pure, tested) | `services/i18n/` |
| Country text per language: title, set labels, terms, tips, credits, data text | `data/<country>/copy.<lang>.ts` |

Messages use `{param}` placeholders. A message whose wording depends on a number is an
object of CLDR plural forms chosen by `count` (`Intl.PluralRules`): Belarusian needs
`one` (1, 21, 31…), `few` (2–4, 22–24…), `many` (0, 5–20, 25…) and `other` (fractions);
Russian has the same categories.
Keys used with `th()` are trusted HTML (`<b>`, `<span>` only); their parameters are escaped.

## Russian conventions

- Standard orthography with ё written out (тренажёр, всё); quotes «ёлочки»; dash —.
- Same sentence rules as Belarusian: `{term}` only where accusative = nominative
  (регион, департамент), "the blue X" as «Синим на карте», place names kept official.
- `Term.counted`: `few` is the genitive singular (2 региона, 3 департамента), unlike
  Belarusian's nominative plural (2 рэгіёны); `many` genitive plural; `other` = `few`.
- Try numbers avoid «с/со» before a digit: «Правильно, попытка 2».
- Not dictionary-checked like Belarusian; written to match be/en, then reviewed once.

## Belarusian conventions

- **Orthography:** the official one (наркамаўка, the 2008 rules), as in the
  dictionaries below. Taraškievica (класічны правапіс: дэпартамэнт, ідэнтычнасьць) would
  be a separate language variant, `be-tarask` (backlog).
- Letters: і, ў (also at word starts after a vowel: «націсніце ў», «Паўночны ўсход»);
  apostrophe ’ (U+2019: аб’ект, з’яўляюцца); quotes «ёлачкі»; dash —.
- **Place names are not translated.** Départements, cities, rivers, Peruvian regions and
  macro-regions keep their official form in Latin script, as on the map and on road signs
  (Bretagne, Loire, Cusco, Norte). Only country names (Францыя, Перу), seas and oceans
  (Ла-Манш, Ціхі акіян), and English exonyms in descriptions (Гасконь, Французская
  Фландрыя, Ніжняя Брэтань, Свяшчэнная даліна) are Belarusian. Latin-script names are
  treated as indeclinable: «упадае ў Loire».
- Country terms (`{term}`, from the country's copy) may be any gender (дэпартамент, зямля,
  правінцыя), so sentences use them only as labels («{term}: нумар») and never inflect them:
  "Tap a {term} where…" is «Націсніце туды, дзе…», "The blue X" is «Сінім на карце».
- Counts after numerals use `Term.counted`: 1 дэпартамент, 3 дэпартаменты, 13
  дэпартаментаў. Ordinals: «з 2-й спробы» (= другой).
- UI labels quoted in tips must match the controls: «Тэрыторыя», «Рака», «Пытаць: Нумар»,
  «Якая зона?», «Размясціць гарады», «Заканчэнне → мясцовасць», «Сапраўдныя назвы».

## Terms and dictionary checks

Sources: [skarnik.by](https://www.skarnik.by) (Russian–Belarusian), [slounik.org](https://slounik.org)
(Граматычны слоўнік назоўніка 2013, Слоўнік беларускай мовы), [be.wikipedia.org](https://be.wikipedia.org)
(article titles), checked November 2026. The Germany rows were added when those sites were
blocked and are checked against the official-orthography Hunspell dictionary
([LibreOffice/dictionaries `be_BY/be-official`](https://github.com/LibreOffice/dictionaries/tree/master/be_BY)) instead.

| English | Belarusian | Source |
|---|---|---|
| map trainer | трэнажор па карце | skarnik: тренажёр → трэнажор (м.); slounik: трэнажор, -ра |
| region (France, Peru) | рэгіён, мн. рэгіёны, Р. мн. рэгіёнаў | be.wikipedia «Рэгіёны Францыі»; slounik граматычны |
| département | дэпартамент, мн. дэпартаменты, Р. мн. дэпартаментаў | be.wikipedia «Дэпартаменты Францыі»; slounik граматычны |
| macro-region | макрарэгіён (declined like рэгіён) | not in the dictionaries; regular compound макра- + рэгіён |
| prefecture | прэфектура | skarnik: префектура → прэфектура |
| capital (Peru, region centre) | сталіца; адміністрацыйны цэнтр (regions in the info card) | be.wikipedia usage for French régions |
| round | раўнд, Р. раўнда, М. у раўндзе | skarnik: раунд → раўнд; slounik граматычны |
| spaced repetition | інтэрвальнае паўтарэнне | skarnik: интервал → інтэрвал, повторение → паўтарэнне (no entry for the phrase, no be.wikipedia article) |
| progress | прагрэс | skarnik |
| try, attempt | спроба | skarnik: попытка → спроба |
| miss | промах | skarnik: промах → промах |
| target (distance question) | цэль | skarnik: цель (мишень) → цэль; мэта is "goal", not a target on a map |
| landline | стацыянарны нумар | skarnik: стационарный → стацыянарны |
| phone code, prefix | тэлефонны код; прэфікс (м., Р. прэфікса) | skarnik/slounik: префикс → прэфікс |
| area (locality), Area filter | мясцовасць; «Тэрыторыя» | skarnik: местность → мясцовасць, территория → тэрыторыя |
| place-name ending | заканчэнне (назвы) | slounik/skarnik: заканчэнне; канчатак is the grammatical inflection, wrong for -ac or -ville |
| (shop) sign | шыльда | skarnik: вывеска → шыльда |
| hint, clue | падказка | slounik |
| map labels | подпісы | skarnik: подпись → подпіс (м.) |
| zoom, scale | маштаб | skarnik |
| drag, scroll, blink | перацягваць, пракручваць, мігаць | skarnik |
| highlighted | вылучаны (not выдзелены) | skarnik: выделять (отбирать) → вылучаць |
| river; on the river | рака, мн. рэкі; на рацэ | standard |
| source, mouth | выток, вусце | skarnik: исток → выток, устье → вусце |
| estuary | эстуарый | be.wikipedia «Эстуарый» |
| valley | даліна | skarnik: долина → даліна |
| coverage (Street View) | пакрыццё | slounik |
| public domain | грамадскі набытак | be.wikipedia «Грамадскі набытак»; skarnik: общественное достояние |
| Mediterranean, North Sea, Pacific, Atlantic, Channel | Міжземнае мора, Паўночнае мора, Ціхі акіян, Атлантычны акіян, Ла-Манш | be.wikipedia article titles |
| Franco-Provençal | франкаправансальскі | be.wikipedia «Франкаправансальская мова» |
| Gascony, Flanders | Гасконь, Фландрыя | be.wikipedia |
| France, Peru | Францыя; Перу (indeclinable, neuter: «Усё Перу») | be.wikipedia «Перу» |
| Germany | Германія (fem.: «Уся Германія») | Hunspell be-official (LibreOffice/dictionaries): Германія |
| German state (Land) | зямля, мн. землі, Р. мн. зямель | Hunspell be-official: зямля, зямель (земляў is rejected); feminine, unlike рэгіён (the `{term}` strings Germany uses agree) |
| Poland | Польшча (fem.: «Уся Польшча») | Hunspell be-official: Польшча |
| voivodeship | ваяводства (н.), мн. ваяводствы, Р. мн. ваяводстваў | Hunspell be-official: ваяводства, ваяводствы, and the -ў genitive ending (ваяводстваў); neuter, so the nominative serves as the accusative in `{term}` strings |
| seat (of a voivodeship) | цэнтр | usage for administrative centres, as in «адміністрацыйны цэнтр» above |
| Guatemala | Гватэмала (fem.: «Уся Гватэмала») | be.wikipedia article «Гватэмала» (checked 2026-11-29) |
| department (Guatemala) | дэпартамент, as for France | be.wikipedia «Гватэмала»: «Падзяляецца на 22 дэпартамента» (checked 2026-11-29) |
| Caribbean Sea, Gulf of Mexico | Карыбскае мора, Мексіканскі заліў | be.wikipedia article titles (checked 2026-11-29) |
| Honduras, Mexico (river mouths, borders) | Гандурас (Гандурасам), Мексіка (праз Мексіку) | be.wikipedia «Гандурас», «Мексіка»; the Gulf of Honduras has no be.wikipedia article, so the Motagua's mouth is described as «каля мяжы з Гандурасам» |
| river names (Motagua, Polochic, Usumacinta…), lakes | kept in Latin script and undeclined, like place names: «возера Izabal», «Usumacinta, які ўтвараецца пры зліцці з Pasión» | no checkable Belarusian forms; avoids declining names |
| Thailand | Тайланд (м.: «Увесь Тайланд»); ru Таиланд | skarnik.by «Таиланд» → Тайланд, -да, м. р.; be.wikipedia «Тайланд» (checked 2026-12-02) |
| province (Thailand, changwat) | правінцыя, мн. правінцыі, Р. мн. правінцый (ж.); ru провинция | skarnik.by «провинция» → правінцыя, -цыі, ж. р. (checked 2026-12-02); feminine, so `{term}` is never inflected |
| cassava, durian | маніёк (м.), дурыян | skarnik.by «маниок» → маніёк, -ку; be.wikipedia «Маніёк», «Дурыян» (checked 2026-12-02) |
| Mekong, Myanmar, Laos, Southeast Asia | Меконг, М’янма, Лаос, Паўднёва-Усходняя Азія | be.wikipedia article titles (checked 2026-12-02); the Mekong is an English exonym, so it is translated |
| Jawi script | арабскае пісьмо (джаві) | no be.wikipedia article for Jawi; described as Arabic script with the name in brackets |
| Thai place names | RTGS romanisation as on green road signs (Chiang Mai, Nakhon Ratchasima), undeclined | like other place names; Thai script only in the info card (`plate`) |
| plates start with | нумарныя знакі пачынаюцца з | own wording; нумарны знак is the Belarusian term for a licence plate (spelling only, web blocked) |
| Baltic Sea, Black Sea | Балтыйскае мора, Чорнае мора | Hunspell be-official (spelling only; article titles not re-checked, web blocked) |
| German regions (Altbayern, Ostfriesland, Pfalz, Harz…) | kept in German, like place names | no checkable Belarusian forms (not in the dictionary, web blocked) |
| road; Roads set | дарога, мн. дарогі, Р. мн. дарог | Hunspell be-official: дарога, дарогі, дарог |
| Autobahn (network label) | аўтабан | Hunspell be-official: аўтабан; be.wikipedia article «Аўтабан» (checked 2026-11-28) |
| road number (A 7, PE-1N) | nominative and undeclined, as on the sign («паміж A 5 і A 9») | refs are never translated or inflected, like place names |
| road class: trunk, regional, minor | магістральныя, рэгіянальныя, мясцовыя (дарогі) | Hunspell be-official (all three forms) |
| numbering (of roads) | нумарацыя | Hunspell be-official |
| odd, even (numbers) | няцотны, цотны | Hunspell be-official |
| ring road | кальцо | Hunspell be-official |
| shield (road number sign) | шчыт | Hunspell be-official |
| blank shield (find candidate); roughly; off (by N km); close enough | пусты шчыт (Р. мн. «адзін з пустых шчытоў»); прыблізна; «Міма, прыблізна {km} км»; «Блізка» (ru пустой щит; примерно; «Мимо, примерно {km} км»; «Близко») | own wording from Hunspell be-official forms (пусты, шчыт, прыблізна, міма, блізка); not looked up as phrases |
| to cross (a road), to run (through, between) | перасякае; праходзіць (паміж, праз, побач з) | Hunspell be-official |
| other numbers of a road (E 45 on the A 7); formerly | іншыя нумары; «{ref} — таксама {refs}»; раней | Hunspell be-official; refs undeclined as above, so the dash construction avoids a case |
| median (time) | медыянны | Hunspell be-official; be.wikipedia article «Медыяна (статыстыка)» |
| locator map | «{country} на карце: {area}» (area from the country's copy, nominative) | own wording, avoids declining the continent's name |
| plate letter (Ecuador card); oil palm; km marker; trekker (coverage on foot) | «Нумары пачынаюцца з» (ru «Номера начинаются с»); алейная пальма (ru масличная пальма); кіламетровы слупок (ru километровый столбик); пешыя панарамы (ru пешие панорамы) | own wording, not looked up: нумар for a licence plate as in Vietnam's «Коды на нумарах»; алейны as in алейныя культуры |
| crosshair (keyboard answer point on the map); screen reader | прыцэл; чытальнік экрана | own wording, not looked up (web blocked): прыцэл is the sight of a gun and the usual Belarusian word for a crosshair; spelling to be checked against Hunspell be-official |
| Search and click; Which road?; Find the A 7; That is the A 5 | «Пошук на карце»; «Якая дарога?» (kind label) and «Што гэта за дарога?» (question); «Знайдзіце {ref}»; «Гэта {ref}» | own wording from the entries above, in the structure of «Якая зона?» and «Знайдзіце…»; not looked up (web blocked) |
| relief (map button); relief shading (footer credit) | «Рэльеф»; «Зацяненне рэльефу» (ru «Рельеф»; «Отмывка рельефа», the Russian cartographic term) | owner's choice (2026-12-02) over «Ценяванне рэльефу»; рэльеф is the usual geographic term; «зацяненне» (shading) not checked against Hunspell be-official |
| part of (since a reform) | у складзе (З ліпеня 2025 у складзе) | own wording, not looked up: «у складзе» is the usual phrase for membership (у складзе Беларусі) |
| stilt house | дом на палях | own wording, not looked up: палі (stakes, piles) as in «дом на палях» |
| regency (Indonesian kabupaten) | акруга (ru округ) | skarnik.by «округ» → акруга |
| roof tile; tin (roof); saddle-shaped; oil (palm); shrubs | дахоўка; бляшаны; седлападобны; алейная пальма; кустоўе | skarnik.by (черепица, жестяной, седловидный, масличный, кустарник) |
| bajaj; becak (Indonesian vehicles) | баджай; бечак (ru баджадж; бечак) | own transliteration, not looked up |

## The language switch (UX)

Decided with the `ux-expert` skill:

- **Placement:** the Country and Language pickers are app preferences, not study controls,
  so they sit together in the top-right corner of the header, as labelled selects like the
  rest of the bar; the title is plain text again. On phones (≤ 600 px) they are the first
  row of the page (country left, language right, 40 px tall) with their visible labels
  hidden (still the accessible names). Languages are listed by their own names (English,
  Беларуская, Русский), so anyone can find theirs.
  Rejected: the country name in the title as a picker (a weak affordance that read as a
  broken heading, and it split the Belarusian «Францыя:» from its colon); the language
  picker in the study bar (mixed with study controls, below the sets); an EN/BE segmented
  toggle (does not scale to more languages).
- **Behaviour:** switching re-renders in place: the map, settings and the round in
  progress are kept (place names do not change). The Country picker still reloads and
  keeps `?lang`.
- **Choice order:** `?lang=` → saved choice (`localStorage geotrainer_lang`, global, not per
  country) → `navigator.languages` → English. Russian does not fall back to Belarusian.
  Picking a language saves it and writes `?lang=` (history.replaceState) so reloads and
  shared links keep it.
- **Document:** `<html lang>`, the page title and the map's aria-label follow the language.
- **Type:** Archivo has no Cyrillic, so `Golos Text` is the per-glyph fallback (Google
  Fonts serves its Cyrillic subset only when Cyrillic is on the page). Light and dark
  themes are unchanged (no new colours).
