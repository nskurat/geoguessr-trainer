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
  «Якая зона?», «Размясціць гарады», «Частка назвы → мясцовасць», «Сапраўдныя назвы».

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
| name part (a beginning or an ending of a place name) | частка назвы, мн. часткі назваў | skarnik: часть → частка, название → назва; covers both, so one wording fits every country (docs/specs/name-patterns.md) |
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
| Show Street View here | Паказаць Street View тут (ru Показать Street View здесь) | own wording, not looked up |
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
| Long Island Sound, Chesapeake Bay, Delaware Bay, Gulf of California | праліў Лонг-Айленд, Чэсапікскі заліў, заліў Дэлавэр, Каліфарнійскі заліў | not looked up (2026-12-30) |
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
| Autobahn (network label) | аўтабан | Hunspell be-official: аўтабан; be.wikipedia article «Аўтабан» (checked 2026-11-28) |
| road number (A 7, PE-1N) | nominative and undeclined, as on the sign («паміж A 5 і A 9») | refs are never translated or inflected, like place names |
| odd, even (numbers) | няцотны, цотны | Hunspell be-official |
| locator map | «{country} на карце: {area}» (area from the country's copy, nominative) | own wording, avoids declining the continent's name |
| guide link; opens in a new tab | «Даведнік {name}» (ru «Гайд {name}», en «{name} guide»); «адкрываецца ў новай укладцы» (ru «открывается в новой вкладке») | own wording; {name} is the site's brand (Plonkit), never declined or translated; укладка is the usual Belarusian word for a browser tab, not looked up |
| guide and maps popup; locations; regency (kabupaten); Learnable | «Даведнік і карты», «Карты для трэніроўкі» (ru «Гайд и карты», «Карты для тренировки»); «лакацый: {n}» (ru «локаций: {n}»), the number after the word so nothing is declined; «Акругі (kabupaten)»; Learnable stays as the maps' own name | own wording, not looked up; акруга as below |
| Australia; Oceania (locator area) | Аўстралія (ж.: «Уся Аўстралія»); Акіянія; ru Австралия, Океания | not looked up (standard forms) |
| state (Australia) | штат, мн. штаты, Р. мн. штатаў (м.); ru штат | skarnik.by «штат» → штат, -та, м. р. (checked 2026-12-11) |
| territory (ACT, NT), in the set label | тэрыторыя («Штаты і тэрыторыі») | skarnik: территория → тэрыторыя; the Area filter label is the same word, but Australia has no Area filter |
| abbreviation (code label) | абрэвіятура; ru аббревиатура | not looked up |
| bollard (roadside post); sign post | слупок; слуп дарожнага знака | not looked up; own wording |
| Tasman Sea, Southern Ocean, Pacific | Тасманава мора, Паўднёвы акіян, Ціхі акіян; ru Тасманово море, Южный океан | not looked up (Ціхі акіян as above) |
| Australian state, river and highway names (New South Wales, Murray, Stuart Highway) | kept in English, undeclined, like place names | as for other countries |
| plate letter (Ecuador card); oil palm; km marker; trekker (coverage on foot) | «Нумары пачынаюцца з» (ru «Номера начинаются с»); алейная пальма (ru масличная пальма); кіламетровы слупок (ru километровый столбик); пешыя панарамы (ru пешие панорамы) | own wording, not looked up: нумар for a licence plate as in Vietnam's «Коды на нумарах»; алейны as in алейныя культуры |
| relief (map button); relief shading (footer credit) | «Рэльеф»; «Зацяненне рэльефу» (ru «Рельеф»; «Отмывка рельефа», the Russian cartographic term) | owner's choice (2026-12-02) over «Ценяванне рэльефу»; рэльеф is the usual geographic term; «зацяненне» (shading) not checked against Hunspell be-official |
| landscape zone; costa / sierra / selva | «ландшафтная зона» (ru «ландшафтная зона»); zone names from Peru's copy: «Коста», «Сьера», «Сельва» (ru «Коста», «Сьерра», «Сельва») | Spanish terms transliterated, glossed in each zone's cues (2026-12-11) |
| part of (since a reform) | у складзе (З ліпеня 2025 у складзе) | own wording, not looked up: «у складзе» is the usual phrase for membership (у складзе Беларусі) |
| stilt house | дом на палях | own wording, not looked up: палі (stakes, piles) as in «дом на палях» |
| regency (Indonesian kabupaten) | акруга (ru округ) | skarnik.by «округ» → акруга |
| roof tile; tin (roof); saddle-shaped; oil (palm); shrubs | дахоўка; бляшаны; седлападобны; алейная пальма; кустоўе | skarnik.by (черепица, жестяной, седловидный, масличный, кустарник) |
| eucalyptus; shrimp; brine; roof ridge; haze (Bangladesh cues) | эўкаліпт; крэветка; расол; вільчак; смуга | skarnik.by has each word |
| haor (wetland); casuarina; sal (tree) | хаор, мн. хаоры; казуарына; дрэва сал (нескл.) (ru хаор; казуарина; дерево сал) | own transliteration, not in skarnik.by (сал not looked up) |
| bajaj; becak (Indonesian vehicles) | баджай; бечак (ru баджадж; бечак) | own transliteration, not looked up |
| India; South Asia (locator area) | Індыя (ж.: «Уся Індыя»); Паўднёвая Азія; ru Индия, Южная Азия | not looked up (standard forms) |
| union territory (India) | саюзная тэрыторыя («Штаты і саюзныя тэрыторыі»); ru союзная территория | skarnik: союзный → саюзны, территория → тэрыторыя; the phrase not looked up |
| region (India's study groups) | рэгіён, as for France and Peru | the groups are ours, not an official level (Area filter only) |
| plate code (India card) | «Код на нумарах» (ru «Код на номерах») | own wording, as Vietnam's «Коды на нумарах» |
| Slovakia | Славакія (ж.: «Уся Славакія»); ru Словакия | not looked up (standard forms) |
| region (Slovakia, kraj) | край, мн. краі, Р. мн. краёў (м.); ru край, мн. края | the Slovak word's own cognate, not looked up; it keeps рэгіён free for the historical regions (Liptov, Spiš) in the tips |
| Rusyn (language on signs) | па-русінску; ru по-русински | not looked up |
| guardrail; pole bracket; nameplate; belt (Country meta) | агароджа; кранштэйн; таблічка; пояс (ru отбойник; кронштейн; табличка; пояс) | агароджа as in the Polish items; the rest not looked up |
| Indic scripts: Devanagari, Gurmukhi, Gujarati, Bengali, Odia, Kannada, Telugu, Tamil, Malayalam, Meitei | дэванагары, гурмукхі, гуджараці, бенгальскае, орыя, канада, тэлугу, тамільскае, малаялам, мейтэй (ru деванагари, гурмукхи, гуджарати, бенгальское, ория, каннада, телугу, тамильское, малаялам, мейтей) | not looked up: transliterated after the Russian forms; «пісьмо» is the noun they qualify |
| Tibetan script (Bhoti, Ladakh) | тыбецкае пісьмо (бхоці) (ru тибетское письмо (бхоти)) | not looked up: the usual adjective, with the Indian name in brackets as for Jawi |
| sugarcane | цукровы трыснёг (ru сахарный тростник) | be.wikipedia «Цукровы трыснёг» unverified; the plant name in Belarusian dictionaries |
| tick mark (Telugu letters) | птушачка (ru галочка) | own wording, not looked up |
| district (Indian area codes) | акруга (ru округ) | as for the Indonesian kabupaten |
| Indian state, region and town names (Uttar Pradesh, North-East, Sri Vijaya Puram) | kept in English, undeclined, like place names; the group names are English for the same reason (English is official in India and on its signs) | as for other countries |
| state (Brazil), Brazilian region (IBGE) | штат, as for Australia; рэгіён (ru регион): an official level, used here only as the Area filter | as above |
| Paraná pine; savanna; coffee; postcode | араўкарыя (ru араукария); саванна; кава (ru кофе); паштовы індэкс (ru почтовый индекс) | skarnik.by «араукария», «саванна», «кофе», «индекс» (checked 2026-12-15) |
| caatinga; carnaúba palm | каатынга (ru каатинга); пальма карнаўба (ru пальма карнауба) | not in skarnik.by: transliterated after the Russian forms (ці → ты, у → ў after a vowel) |
| cerrado; babassu palm; açaí palm; lavrado | серада (ru серрадо); пальма бабасу (ru пальма бабассу); пальма асаі (ru пальма асаи); лаўрада (ru лаврадо), with «lavrado» in brackets | not in skarnik.by: ru after ru.wikipedia «Серрадо» and common use; be transliterated without the double consonant; native check wanted |
| pampa; half-timbered house; granite dome | пампа (ru пампа); фахверкавы дом (ru фахверковый дом); гранітны купал (ru гранитный купол) | skarnik.by «пампа», «фахверк» not checked; own wording for the domes |
| power company; crossbar (pole) | энергакампанія (ru энергокомпания); перакладзіна (ru траверса) | own wording, not looked up |
| insulator; pole tag (painted ID); Γ-shaped pole; roadside furniture | ізалятар (ru изолятор); метка на слупе (ru метка на столбе); Г-падобны слуп (ru Г-образный столб); прыдарожнае абсталяванне (ru придорожное оборудование) | own wording, not looked up (Brazil's `vis` tip, 2026-12-16) |
| Brazilian state and town names (São Paulo, Fernando de Noronha), road numbers (BR-101) | kept in Portuguese with accents, undeclined, like place names | as for other countries |
| region (Czech kraj); Czechia; Moravia, Silesia; Bohemia | край, мн. краі, Р. мн. краёў (ru край, края, краёв); Чэхія (ru Чехия); Маравія, Сілезія (ru Моравия, Силезия); «гістарычная Чэхія» (ru «историческая Чехия»), as «Багемія» reads as foreign | not looked up: the cognate of kraj; own wording for Bohemia |
| landline; reflector; metal bar (on a pole) | стацыянарны нумар (ru стационарный номер); адбівальнік (ru отражатель), as for the other bollards; планка (ru планка) | own wording, not looked up |
| county (Kenya); Kenya; highlands | акруга (ru округ); Кенія (ru Кения); нагор’е (ru нагорье) | округ is ru Wikipedia's word for the 47 counties, акруга as for the Indonesian kabupaten; the others not looked up |
| Bangladesh; division; district; upazila | Бангладэш (м.: «Увесь Бангладэш»); вобласць, мн. вобласці, Р. мн. абласцей; акруга; упазіла (ru Бангладеш, «Весь Бангладеш»; область; округ; упазила) | be.wikipedia «Бангладэш»; ru.wikipedia «Округа Бангладеш» (область, округ, упазила; checked 2027-01-01); вобласць not looked up, упазіла transliterated |
| ridge (of a roof); tin (roof); eucalyptus; casuarina; haor | вільчак; бляшаны; эўкаліпт; казуарына; хаор (ru конёк; жестяная; эвкалипт; казуарина; хаор) | skarnik.by «конёк», «жестяной», «эвкалипт» (checked 2027-01-01); казуарына and хаор are in no dictionary, transliterated |
| United States; North America; Alaska, Hawaii | ЗША (plural: «Усе ЗША»); Паўночная Амерыка; Аляска, Гаваі (Р. Гаваяў); ru США («Все США»), Северная Америка, Аляска, Гавайи | not looked up (standard forms) |
| Great Plains; Appalachians; Deep South; Spanish moss; saguaro | Вялікія раўніны; Апалачы; Глыбокі Поўдзень; іспанскі мох; сагуара (ru Великие равнины; Аппалачи; Глубокий Юг; испанский мох; сагуаро) | not looked up |
| road shield; pennant (sign) | шчыток; вымпел (ru щиток; вымпел) | own wording, not looked up |
| Country meta (world page set) | «Мета краін» (ru «Мета стран») | owner decision (spec country-meta §9.2, 2026-12-13): GeoGuessr players say "meta" in every language |
| utility pole; guardrail; road lines (category); barriers (category) | слуп; агароджа (ru отбойник for a guardrail, «Ограждения» for the category); «Разметка» (ru «Разметка»); «Агароджы» | own wording, not looked up; «Слупкі» / «Слупы» keep the bollard and the pole apart as in Australia's copy |
| sign design (an official diagram, not a photo) | «Малюнак знака» (ru «Рисунок знака») | own wording, not looked up |
| standard in (a design used across a country) | «Стандарт у» (ru «Стандарт в»), followed by country chips | own wording; chips avoid declining country names |
| trident pole top; angled km stone; town code (Country meta) | верх-трызубец (ru верх-трезубец); кіламетровы камень вуглом да дарогі (ru километровый камень углом к дороге); код горада (ru код города) | own wording, not looked up |
| sagebrush; adobe; shingle; dune; cotton; pine (United States cues) | палын; саман, саманны; гонт; выдма; бавоўнік (ru полынь; саман; гонт; дюна; хлопок); хвоя (ru сосна) | verbum.by (headwords, 2026-12-30) |
| saguaro; shotgun house; three-decker; pumpjack; mesa (United States cues) | кактус сагуара (ru сагуаро); дом «шотган»; трохпавярховы драўляны дом (ru трёхэтажный деревянный дом); нафтавая качалка (ru нефтяная качалка); сталовая гара (ru столовая гора) | own wording, not looked up |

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
