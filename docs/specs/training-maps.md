# Guide and training maps

**Status:** approved by the owner and built 2026-12-18, for every country and the world page.

## 1. Why

The trainer teaches a country's clues; the next step is playing that country in GeoGuessr, and it is
not obvious on which map: the official one, a balanced one, or one that drills a single clue. The header used to
link only the Plonkit guide.

## 2. Decisions

1. **One button opens one popup with everything outside the trainer** (owner, 2026-12-18). The "Plonkit guide ↗" pill under the title
   becomes "Guide and maps" (be «Даведнік і карты», ru «Гайд и карты») and opens a dialog; the Plonkit guide is
   its first row. *Rejected:* a second pill beside the guide (no room at 390 px in Belarusian, two ways out that
   do one job); a permanent pane (the map and Learn column need the width); the footer (unseen); a list in Learn
   (these belong to the country, not to a set, and Learn's column is already long).
2. **Groups by what the player wants**, in this order: *Read* (Plonkit), *Play the whole country* (official,
   balanced), *Learn the clues* (Plonk It's map, learnable maps), *Drill one topic* (area codes, poles…). An empty
   group is not shown. *Rejected:* one flat list (nine similar names say nothing about which to choose).
3. **A row is** the map's own name (never translated), what it is for, its author and its size. No play counts:
   they go stale.
4. **Learnable maps are marked**, with one line in their group: the free LearnableMeta script shows a note after
   each guess; without it they are ordinary maps. The line links learnablemeta.com. *Rejected:* linking the
   script's install page directly (the player should see what it is first).
5. **At most nine maps a country.** The training-maps site lists up to 30 for one country; choosing is our job.
6. **The world page gets the button too**, named "Training maps", with world maps and no guide.
7. **The official map comes first in its group** because the owner asked for it; a whole-country map stands beside it,
   since Plonk It's beginner guide advises against official maps (small areas over-represented).

## 3. The dialog

```
Desktop, 560 px wide                           Phone: a sheet at the bottom, full width,
┌───────────────────────────────────────────┐  at most 85 % of the height, scrolls inside
│ Brazil: guide and maps                  ✕ │
│ READ                                      │
│  Plonkit guide                          ↗ │
│ PLAY THE WHOLE COUNTRY                    │
│  Brazil                                 ↗ │
│  Official map · GeoGuessr · 10K+          │
│  A Balanced Brazil                      ↗ │
│  Even spread · Steve · 100K+              │
│ LEARN THE CLUES                           │
│  Learnable maps show a note after each    │
│  guess with the LearnableMeta script ↗    │
│  A Learnable Brazil           [learnable] │
│ DRILL ONE TOPIC                           │
│  Brazil Phone Codes           [learnable] │
└───────────────────────────────────────────┘
```

- Native `<dialog>` with `showModal`, as `PhotoDialog`: Esc, the backdrop and ✕ close it, focus goes to ✕ on
  opening and back to the button on closing. A round in progress stays as it was.
- The whole row is the link, 44 px or taller, opens in a new tab with `rel="noopener noreferrer"`; its accessible
  name ends with `guide.newTab`.
- The button is there before the country loads, as the guide is now; hidden in print.
- Check at 390 px in Belarusian, dark, the longest lists (Australia, Brazil, France, India) and the shortest
  (Guatemala, Poland).

## 4. Data and rules

- `data/<country>/maps.json` (`TrainingMap` in `types/geo.ts`): id, name, author (left out when the account is
  gone), size, `group` (whole / clues / topic), `about` and `learnable`. What a map is for is `about`, a fixed list
  with `maps.about.*` texts in i18n, so a map adds no prose to translate. `validate:data` wants the official map,
  no repeats and at most nine.
- The popup's keys are its own: `Trainer` ignores key presses inside a dialog or on the button, so Enter opens a
  link instead of the next question.
- **How a map qualifies:** published and public; named by a players' source (§5) or, where none has one, found by
  search and said so; trains something the country needs. Prefer more plays, then a recent update. A topic the
  trainer drills may have a smaller map.
- **Links only:** no map images, no copied descriptions (`docs/licensing.md`).
- **Maps disappear:** 10 of the links on the sources' lists for our countries were already dead on 2026-12-18.
  `npm run maps:check` asks GeoGuessr's public map endpoint (undocumented, so never called by the site) whether each
  is still published with the same name, author and size; run it when a country is reviewed.

## 5. The maps

The choice as made; `maps.json` is the source from here on.

Checked 2026-12-18 against GeoGuessr: every link is published. Sources: the "Other resources" of each Plonk It
guide; the community's [Geoguessr training maps](https://sites.google.com/view/geoguessrtraining) site; the
[LearnableMeta](https://learnablemeta.com/maps) catalogue ("Notes script" = listed there). "Recommended" means
listed by one of these; nobody here has played the maps through. Plays are evidence for this choice, not shown.

### World (Country meta page)

| Map | For | By | Locations | Plays | Notes script |
|---|---|---|---|---|---|
| [World](https://www.geoguessr.com/maps/world) | Official | GeoGuessr | 1M+ | 256.6M |  |
| [A Community World](https://www.geoguessr.com/maps/62a44b22040f04bd36e8a914) | Whole world | A Community World | 100K+ | 21.5M |  |
| [A Learnable Meta World - Basics](https://www.geoguessr.com/maps/66fda352ee1c8ee4735e1aa8) | Learnable, first | trausi | 1000+ | 4.1M | yes |
| [A Learnable Meta World - Beginner](https://www.geoguessr.com/maps/66c0d3feff4dbe492e06174e) | Learnable, next | trausi | 1000+ | 2.8M | yes |

### France

| Map | For | By | Locations | Plays | Notes script |
|---|---|---|---|---|---|
| [France](https://www.geoguessr.com/maps/france) | Official | GeoGuessr | 10K+ | 3.5M |  |
| [La Diversité Française](https://www.geoguessr.com/maps/5eb5ea048734a02c543f2ae1) | Whole country, equal per department | La Commu GeoFrance | 10K+ | 508k |  |
| [An Equitable France](https://www.geoguessr.com/maps/66338d3804309d08d22387c0) | Whole country, town and country roads | Alok | 100K+ | 7.2k |  |
| [Plonk It France](https://www.geoguessr.com/maps/66cbabb95a125a1f1a7e444f) | Guide clues | Zajeec | 238 | 9.6k |  |
| [A Learnable France – No car or camera metas](https://www.geoguessr.com/maps/6813e19f970c7b33d310fa43) | Learnable | Benoît M | 250+ | 9.7k | yes |
| [A Major Bajor France (learnable)](https://www.geoguessr.com/maps/680e2a29fb0f32a9e2bc9097) | Learnable | Major Bajor | 250+ | 7.9k | yes |
| [French phone codes](https://www.geoguessr.com/maps/63421e438418369fa2f8dd17) | Topic: area codes (`tel`) | Anonymous | 100 | 2.7k |  |
| [Useful Rivers of France](https://www.geoguessr.com/maps/679b68640a525f3e44d08b21) | Topic: rivers (`riv`) | MX-Futhark | 500+ | 131 |  |
| [France Architecture Meta](https://www.geoguessr.com/maps/63b29dd99253181379e9f806) | Topic: architecture | Guigz | 100 | 4.5k |  |

### Peru

| Map | For | By | Locations | Plays | Notes script |
|---|---|---|---|---|---|
| [Peru](https://www.geoguessr.com/maps/peru) | Official | GeoGuessr | 10K+ | 260k |  |
| [A Balanced Peru](https://www.geoguessr.com/maps/63e7e2184c0ca2dca3723ca2) | Whole country | John Harvey Kellogg | 100K+ | 46k |  |
| [Plonk It Peru](https://www.geoguessr.com/maps/66707ffacb6baed272320960) | Guide clues | Das Schnootz | 215 | 8.0k |  |
| [A Learnable Peru](https://www.geoguessr.com/maps/6812da56311dc4bd9b7034d5) | Learnable | Herkules | 1000+ | 9.0k | yes |
| [A Learnable Meta Peru](https://www.geoguessr.com/maps/67b179e0011ba29549e35890) | Learnable | Cxlvxn and Hobbes | 500+ | 16k | yes |
| [A Learnable Peru: Poles](https://www.geoguessr.com/maps/68187cd8dd72a1caaeaccf95) | Topic: poles | Herkules | 250+ | 10.0k | yes |
| [A Learnable Peru: Political Logos](https://www.geoguessr.com/maps/68187f815801f34add0d4128) | Topic: political logos | Herkules | 239 | 6.3k | yes |
| [Peru Phone Codes](https://www.geoguessr.com/maps/654fe933493274762c177d58) | Topic: area codes (`tel`) | moodeuce | 46 | 528 |  |

### Germany

| Map | For | By | Locations | Plays | Notes script |
|---|---|---|---|---|---|
| [Germany](https://www.geoguessr.com/maps/germany) | Official | GeoGuessr | 10K+ | 2.5M |  |
| [A Balanced Germany](https://www.geoguessr.com/maps/617d2526ed0f750001c24b21) | Whole country | Steve | 100K+ | 71k |  |
| [Plonk It Germany](https://www.geoguessr.com/maps/650c7a0dee04452e687bf4df) | Guide clues | AlexYP | 132 | 12k |  |
| [A Learnable Meta Germany](https://www.geoguessr.com/maps/678258e944342d54cc1352b4) | Learnable | Chri | 186 | 15k | yes |
| [A Learnable Germany - RegionGHGuessing](https://www.geoguessr.com/maps/67f9426da33ebef907054fca) | Learnable, regions | OhneB | 1000+ | 13k | yes |
| [Germany area codes](https://www.geoguessr.com/maps/64c1ac0288458417f7393668) | Topic: area codes | Biquette | 234 | 24k |  |
| [Landkreise (Districts of Germany)](https://www.geoguessr.com/maps/64c6fc934e2ad61e0c843d0f) | Topic: districts (Landkreise) | Warum | 1000+ | 32k |  |

### Poland

| Map | For | By | Locations | Plays | Notes script |
|---|---|---|---|---|---|
| [Poland](https://www.geoguessr.com/maps/poland) | Official | GeoGuessr | 10K+ | 2.0M |  |
| [A Balanced Poland](https://www.geoguessr.com/maps/639012abdb1a28b03ddaf218) | Whole country | snowf | 100K+ | 13k |  |
| [IntersectionGuessr - Poland](https://www.geoguessr.com/maps/60ca23bd00ea7b000151248b) | Whole country, at road junctions | slashP | 100K+ | 25k |  |
| [Plonk It Poland](https://www.geoguessr.com/maps/66f3454c2c3b4224dc564998) | Guide clues | Linus Sköldberg | 138 | 4.1k |  |
| [Poland Area Codes - all codes](https://www.geoguessr.com/maps/66a748dbf83c5dcd8fe4da06) | Topic: area codes | IcyTown | 150 | 8.5k |  |

### Czechia

| Map | For | By | Locations | Plays | Notes script |
|---|---|---|---|---|---|
| [Czech Republic](https://www.geoguessr.com/maps/czech-republic) | Official | GeoGuessr | 10K+ | 532k |  |
| [IntersectionGuessr - Czechia](https://www.geoguessr.com/maps/60ca2da133004c000105d1fd) | Whole country, at road junctions | slashP | 10K+ | 3.0k |  |
| [Plonk It Czechia](https://www.geoguessr.com/maps/670f1c07053b5b39a3c3daff) | Guide clues | Linus Sköldberg | 250+ | 2.3k |  |
| [A Learnable Czechia/Slovakia GHGuessing](https://www.geoguessr.com/maps/6824fa42157b398f0fc2fcc1) | Learnable, Czechia against Slovakia | OhneB | 146 | 5.7k | yes |
| [Czechia or Slovakia](https://www.geoguessr.com/maps/64296e3d073f3a44a134da0c) | Topic: Czechia against Slovakia | Linus Sköldberg | 50K+ | 6.6k |  |
| [Czech phone codes](https://www.geoguessr.com/maps/643218118155f49edd364b4b) | Topic: area codes (`tel`) | Anonymous | 65 | 248 |  |

### Guatemala

| Map | For | By | Locations | Plays | Notes script |
|---|---|---|---|---|---|
| [Guatemala](https://www.geoguessr.com/maps/guatemala) | Official | GeoGuessr | 1000+ | 109k |  |
| [AI gen - Guatemala](https://www.geoguessr.com/maps/61dcfc18c7dbc10001e4874e) | Whole country | Kodiak | 10K+ | 6.7k |  |
| [IntersectionGuessr - Guatemala](https://www.geoguessr.com/maps/6185ef9d4f37de0001ea0416) | Whole country, at road junctions | John Harvey Kellogg | 10K+ | 1.3k |  |
| [A Learnable Guatemala](https://www.geoguessr.com/maps/67f1cfbc2025e89ec5525984) | Learnable | Teloso | 110 | 1.5k | yes |
| [A Learnable Meta Latin America - Beginner](https://www.geoguessr.com/maps/66fda2f8ee1c8ee4735e167f) | Learnable, all Latin America | trausi | 500+ | 560k | yes |

### Thailand

| Map | For | By | Locations | Plays | Notes script |
|---|---|---|---|---|---|
| [Thailand](https://www.geoguessr.com/maps/thailand) | Official | GeoGuessr | 10K+ | 469k |  |
| [AI gen - Thailand](https://www.geoguessr.com/maps/638777aabd4e538d5e52d4f9) | Whole country | Kodiak | 100K+ | 35k |  |
| [An Arbitrary Rural Thailand (AARTH)](https://www.geoguessr.com/maps/644fd01fef64f0dbc532efe6) | Whole country, rural | slashP | 100K+ | 3.5k |  |
| [Plonk It - Thailand](https://www.geoguessr.com/maps/67723cd61f1d1097f1eb7383) | Guide clues | Irene | 237 | 3.1k |  |
| [A Learnable Thailand - Regionguessing](https://www.geoguessr.com/maps/67c940756707c94f470db4af) | Learnable, regions | Lireax | 155 | 19k | yes |
| [Thai Province Abbreviations Practice](https://www.geoguessr.com/maps/63de6611e650f64e1d390a38) | Topic: province abbreviations (`dep`) | aussiegolfer | 250+ | 7.0k |  |

### Vietnam

| Map | For | By | Locations | Plays | Notes script |
|---|---|---|---|---|---|
| [Vietnam](https://www.geoguessr.com/maps/vietnam) | Official | GeoGuessr | 1000+ | 109k |  |
| [A Balanced Vietnam](https://www.geoguessr.com/maps/685f296859482938d5b066f0) | Whole country | geoprizrak | 100K+ | 30k |  |
| [Plonk It Vietnam](https://www.geoguessr.com/maps/68fa9c8b683fad7cd50084cf) | Guide clues | evylovespbs4000 | 128 | 3.3k |  |
| [A Learnable Meta Vietnam](https://www.geoguessr.com/maps/68b7ff05f53f81ad9c215845) | Learnable | trausi | 250+ | 24k | yes |
| [A Learnable Vietnam](https://www.geoguessr.com/maps/68b773dfe40f32a09b5d404f) | Learnable | Alexander Karlström | 161 | 4.9k | yes |
| [Vietnamese Provinces](https://www.geoguessr.com/maps/686eb31f711375949dc36d59) | Topic: provinces, old ones too (`dep`, `suc`) | Kodiak | 189 | 10k |  |
| [A Learnable Meta Vietnam Poles](https://www.geoguessr.com/maps/686139a9c219e4f58135868c) | Topic: poles | realBeelzebuub | 95 | 9.1k | yes |
| [Vietnam Area Codes](https://www.geoguessr.com/maps/68614c6df94bb6f4a9c68e99) | Topic: area codes (`tel`) | IcyTown | 126 | 1.4k |  |

### Indonesia

| Map | For | By | Locations | Plays | Notes script |
|---|---|---|---|---|---|
| [Indonesia](https://www.geoguessr.com/maps/indonesia) | Official | GeoGuessr | 10K+ | 1.1M |  |
| [AI gen - Indonesia](https://www.geoguessr.com/maps/619086606e5572000185a1db) | Whole country | Kodiak | 100K+ | 394k |  |
| [Plonk It Indonesia](https://www.geoguessr.com/maps/6730afe5443b59170cce90d9) | Guide clues | Linus Sköldberg | 207 | 33k |  |
| [A Learnable Meta - Indonesia](https://www.geoguessr.com/maps/6730c7e71067595212e11a4d) | Learnable | Bandoeng | 200 | 202k | yes |
| [A Learnable Indonesia](https://www.geoguessr.com/maps/67e4d8067f5a6ee78d3bd341) | Learnable | Cxlvxn and Hobbes | 250+ | 88k | yes |
| [Kabupaten Practice - Indonesia](https://www.geoguessr.com/maps/6181d5ef34994a0001f63105) | Topic: kabupaten | Kodiak | 1000+ | 113k |  |
| [ALM - Indonesia (All) Kabupaten](https://www.geoguessr.com/maps/674e3a3ec04532f1eaa44d77) | Topic: kabupaten, learnable | όլδօ | 250+ | 6.7k | yes |
| [A RMRG Learnable Indonesia - Architecture](https://www.geoguessr.com/maps/6a882f2012018cf2cfad9396) | Topic: architecture (`vis`) | Meta Generated Brain | 1000+ | 1.9k | yes |

### Ecuador

| Map | For | By | Locations | Plays | Notes script |
|---|---|---|---|---|---|
| [Ecuador](https://www.geoguessr.com/maps/ecuador) | Official | GeoGuessr | 1000+ | 158k |  |
| [An Arbitrary Ecuador](https://www.geoguessr.com/maps/679b9708833de1b6d9529cf6) | Whole country | xumakis | 50K+ | 3.3k |  |
| [An Arbitrary Rural Ecuador (AAREC)](https://www.geoguessr.com/maps/644fd243553dc436d234d94e) | Whole country, rural | slashP | 1000+ | 1.5k |  |
| [A Learnable Ecuador](https://www.geoguessr.com/maps/6859994b7d31fe6bc996ddb5) | Learnable | Chrort | 124 | 3.6k | yes |
| [A Learnable Ecuador - Advanced Meta](https://www.geoguessr.com/maps/6a2043477f315bd541828ff1) | Learnable, advanced | AWIS | 250+ | 448 | yes |
| [ALM - Ecuadorian Provinces](https://www.geoguessr.com/maps/6a65f2ada66861b727dfd11e) | Topic: provinces (`dep`) | Chrort | 44 | 198 | yes |
| [Ecuador Taxis](https://www.geoguessr.com/maps/664f07de1f7c9988c5cebcff) | Topic: taxis | Biquette | 46 | 1.1k |  |

### Australia

| Map | For | By | Locations | Plays | Notes script |
|---|---|---|---|---|---|
| [Australia](https://www.geoguessr.com/maps/australia) | Official | GeoGuessr | 10K+ | 2.3M |  |
| [A Balanced Australia](https://www.geoguessr.com/maps/60afb9b2dcdbe60001438fa6) | Whole country | slashP | 50K+ | 624k |  |
| [Plonk It Australia](https://www.geoguessr.com/maps/64a1ceadb96fb3167bb2ad71) | Guide clues | AlexYP | 227 | 68k |  |
| [A Learnable Meta Australia](https://www.geoguessr.com/maps/671f7d0a62423ae866572ba6) | Learnable | trausi | 250+ | 331k | yes |
| [A Major Bajor Australia (learnable)](https://www.geoguessr.com/maps/6769a532c90f037ddbc4dfb9) | Learnable | Major Bajor | 222 | 51k | yes |
| [ALM - Australian Landscape](https://www.geoguessr.com/maps/6775a8f4485faedf6456dd9f) | Topic: landscape (`vis`) | Ye | 160 | 6.6k | yes |
| [A Learnable Australia - License Plates](https://www.geoguessr.com/maps/684f5eec447d74c6705bc7fc) | Topic: licence plates | N0vak | 72 | 12k | yes |
| [ALM Australia Roads](https://www.geoguessr.com/maps/67f6c9c3c016139ffbb62f73) | Topic: roads | Richardrepa | 1000+ | 8.4k | yes |
| [Australian area codes](https://www.geoguessr.com/maps/64a1bdec3a657674f10eb3fe) | Topic: area codes (`tel`) | Anonymous | 138 | 635 |  |

### India

| Map | For | By | Locations | Plays | Notes script |
|---|---|---|---|---|---|
| [India](https://www.geoguessr.com/maps/india) | Official | GeoGuessr | 10K+ | 978k |  |
| [A Balanced AI Generated India](https://www.geoguessr.com/maps/62e10035c97fc44e29bd8e0e) | Whole country | John Harvey Kellogg | 100K+ | 234k |  |
| [Ai Degenerated India](https://www.geoguessr.com/maps/65244667a40ed82f351a097f) | Whole country, equal per state | duskron | 100K+ | 15k |  |
| [Plonk It India](https://www.geoguessr.com/maps/661246bbc95ff6583a8ee0a3) | Guide clues | Linus Sköldberg | 250+ | 26k |  |
| [A Learnable Meta India](https://www.geoguessr.com/maps/67272d30e0770225ea846f20) | Learnable | trausi | 250+ | 182k | yes |
| [A Learnable Meta - Indian Languages](https://www.geoguessr.com/maps/68c945378532cc8e05324a7d) | Topic: languages and scripts (`scr`) | D-7.84 | 250+ | 25k | yes |
| [A Major Bajor India - Landscape](https://www.geoguessr.com/maps/6842af9246135966582ad0b2) | Topic: landscape (`vis`) | Major Bajor | 500+ | 6.2k | yes |
| [India - Infrastructur Guide - Poles](https://www.geoguessr.com/maps/68c3352f94330f329a8ea556) | Topic: poles | Block Gamer | 65 | 11k | yes |
| [Northeast India](https://www.geoguessr.com/maps/658ca70af65447cbd1a513d1) | Topic: the Northeast | Alok | 50K+ | 3.0k |  |

### Brazil

| Map | For | By | Locations | Plays | Notes script |
|---|---|---|---|---|---|
| [Brazil](https://www.geoguessr.com/maps/brazil) | Official | GeoGuessr | 10K+ | 1.8M |  |
| [A Balanced Brazil](https://www.geoguessr.com/maps/61df8477a94f5d0001ef9f2c) | Whole country | Steve | 100K+ | 533k |  |
| [Plonk It Brazil](https://www.geoguessr.com/maps/6463d22e69666cb4d28fbc09) | Guide clues | Cheddarman | 171 | 39k |  |
| [A Learnable Brazil](https://www.geoguessr.com/maps/67438c0a2e55e7ece126724f) | Learnable | Vincent Skerved | 231 | 164k | yes |
| [A Major Bajor Brazil (learnable)](https://www.geoguessr.com/maps/6742209e6d68a18b54a849b6) | Learnable | Major Bajor | 500+ | 52k | yes |
| [Brazil Phone Codes - chrispunkt´s Learnable](https://www.geoguessr.com/maps/67f40851b354fabddc9bd593) | Topic: area codes (`tel`) | chrispunkt | 250+ | 69k | yes |
| [Brazil Area Codes - Complete (11-99)](https://www.geoguessr.com/maps/6284d238e52ac884bb36938a) | Topic: every area code, 11–99 (`tel`) | Harrier (YT) | 250+ | 49k |  |
| [A Learnable Meta Brazil Poles](https://www.geoguessr.com/maps/682f72974b4204c8b6a3cc6d) | Topic: poles (`vis`) | realBeelzebuub | 130 | 39k | yes |
| [A Learnable Meta Brazil - Vegetation](https://www.geoguessr.com/maps/6857dcd4087c8c0071fe0740) | Topic: vegetation (`vis`) | Novas | 93 | 28k | yes |

Gaps and doubts:

- **Ecuador and Guatemala** have no Plonk It map, and no source names a whole-country map for them. Theirs were
  found by GeoGuessr search: *An Arbitrary Ecuador* is by xumakis, whose Ecuador document Plonk It recommends;
  the Guatemala ones date from 2022.
- **Poland** has no learnable map of its own. The only East-vs-West and name-ending maps have under 100 plays.
- **Czechia** has no balanced map of its own in the sources. *Czech phone codes* is small and from 2023, listed because the
  trainer drills the same thing; it leaves Praha out. Left out: *Czech road searching* and the bike-trail signs (160 and 22 plays).
- **Thailand's** area-code maps are tiny (21 and 76 places), so none is listed.
- **Small but on topic:** *Useful Rivers of France*, *ALM - Ecuadorian Provinces*, *Peru Phone Codes* and
  *Australian area codes* have under 1,000 plays; they are here because the trainer drills the same thing.
- **Dropped as dead:** Brazil City Streaks, which Plonk It still links.

### Slovakia

| Map | For | By | Locations | Plays | Notes script |
|---|---|---|---|---|---|
| [Slovakia](https://www.geoguessr.com/maps/slovakia) | Official | GeoGuessr | 10K+ | 333k |  |
| [Plonk It Slovakia](https://www.geoguessr.com/maps/6af8cebda265be99f493aa2e) | Guide clues | evylovespbs4000 | 33 | 10 |  |
| [A Learnable Slovakia - RegionGHGuessing](https://www.geoguessr.com/maps/67f2d26ab119f202d1750231) | Learnable, regions | OhneB | 104 | 1.7k | yes |
| [A Learnable Czechia/Slovakia GHGuessing](https://www.geoguessr.com/maps/6824fa42157b398f0fc2fcc1) | Learnable, Slovakia or Czechia | OhneB | 146 | 5.7k | yes |
| [Slovak phone codes](https://www.geoguessr.com/maps/6432f404da72523ce51ab4f9) | Topic: area codes, five places each | Anonymous | 125 | 268 |  |

No balanced whole-country map is on the sources' lists. Left out: the two "road searching" bridge maps (26 and 7 plays) and
"Slovakia area codes" (25 places). Czechia should take the shared learnable map too.

### Kenya

| Map | For | By | Locations | Plays | Notes script |
|---|---|---|---|---|---|
| [Kenya](https://www.geoguessr.com/maps/kenya) | Official | GeoGuessr | 1000+ | 123k |  |
| [A Balanced Kenya](https://www.geoguessr.com/maps/638188a2ce5dad8d44eb9cae) | Balanced | snowf | 100K+ | 38k |  |
| [Plonk It Kenya](https://www.geoguessr.com/maps/64063eef856ea5c65c390e7f) | Guide clues | cron (retired) | 73 | 5.5k |  |
| [A Learnable Kenya - Regionguessing](https://www.geoguessr.com/maps/67c28b251c373912a108ba8e) | Learnable, regions | Lireax | 35 | 6.3k | yes |
| [ALM - Kenya Counties](https://www.geoguessr.com/maps/6789e329c85e81c3e3bacee6) | Topic: counties on signs | όլδօ | 140 | 2.8k | yes |
| [Kenya Postal Codes](https://www.geoguessr.com/maps/68cf35820663e13f3004af8b) | Topic: postcodes | Neuer3 | 132 | 837 |  |

Left out: "Kenya counties" (46 places, 2023; the learnable one covers it), "Getting better in Kenya with city names" (30 places,
114 plays), the national parks map (few roads a normal round shows).

### United States

Plays were not recorded (2026-12-30).

| Map | For | By | Locations | Notes script |
|---|---|---|---|---|
| [USA](https://www.geoguessr.com/maps/usa) | Official | GeoGuessr | 10K+ |  |
| [An Arbitrary United States](https://www.geoguessr.com/maps/61dfb63654e4730001e8faf5) | Balanced | John Harvey Kellogg | 100K+ |  |
| [A Community USA v2.0 (ACUSA)](https://www.geoguessr.com/maps/672532f6414ef3effe689e07) | Picked by hand | UltraTech66 | 50K+ |  |
| [Plonk It United States](https://www.geoguessr.com/maps/6495f7a1ef438efc9b7480ea) | Guide clues | AlexYP | 500+ |  |
| [A Learnable USA - Novice](https://www.geoguessr.com/maps/675de699d65a0013685f1fab) | Learnable, start here | Vincent Skerved | 250+ | yes |
| [A Learnable USA - All](https://www.geoguessr.com/maps/675dda62d4778cbeacd16ed2) | Learnable, mixed | Vincent Skerved | 500+ | yes |
| [Learnable Meta USA-Canada Area codes](https://www.geoguessr.com/maps/6a1b2dab1e43d71c9e8baab8) | Topic: area codes, with Canada | SandyDesert129 | 225 | yes |
| [A Learnable Meta - USA State Highway Markers](https://www.geoguessr.com/maps/686e95740a49da9bb6e00510) | Topic: state road shields | Safti | 250+ | yes |
| [A Learnable USA - License Plates](https://www.geoguessr.com/maps/676c62e2f11f44713bb8a065) | Topic: plates | Vincent Skerved | 250+ | yes |

Left out: "A Major Bajor USA (learnable)" and "USA BOLLARDS / REFLECTORS ALM" (nine maps is the limit).

### Bangladesh

Checked 2027-01-01.

| Map | For | By | Locations | Plays | Notes script |
|---|---|---|---|---|---|
| [Bangladesh](https://www.geoguessr.com/maps/bangladesh) | Official | GeoGuessr | 1000+ | 114k |  |
| [A Balanced Bangladesh](https://www.geoguessr.com/maps/64db7dec1f789a98ce84a1c1) | Balanced | Kodiak | 100K+ | 21k |  |
| [Plonk It Bangladesh](https://www.geoguessr.com/maps/670b031ba3605d70d1bd57b9) | Guide clues | antidotess | 151 | 2.7k |  |
| [A Learnable Bangladesh - Real-World Metas Only](https://www.geoguessr.com/maps/68fe5365c05e4aacd5478c3d) | Learnable, no car or season clues | stefnej (FreshBread) | 250+ | 1.6k | yes |
| [A RMRG Learnable Bangladesh - Regionguessing](https://www.geoguessr.com/maps/699e180b593fd22dd4eb2548) | Learnable, regions | stefnej (FreshBread) | 500+ | 1.9k | yes |
| [Bangladesh districts (bengali script)](https://www.geoguessr.com/maps/6a5f9c00d8434883779a29bd) | Topic: reading the 64 district names | Zorbas | 128 | 351 | yes |

Left out: "ALM Bangladesh" (the same guide's clues as Plonk It's map) and the rickshaw map (vehicles).

## 6. Later

The map for the current set offered at the end of a Practice round ("Now play it: Brazil Phone Codes"); the
community documents Plonk It recommends, as more *Read* rows (`docs/backlog.md`).
