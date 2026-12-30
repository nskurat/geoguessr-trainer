# Slovakia — country brief and data notes

**Status:** proposed 2026-12-18; reviewed by a fresh-context `geoguessr-pro` the same day, fixes applied;
approved by the owner, 2026-12-18 (§10, all three decisions as recommended); built 2026-12-18 (PR 94, "Add Slovakia").
Area codes (§4) built 2026-12-30.

Confidence: **H** = counted or read from a primary dataset, seen directly, or two independent sources that
agree; **M** = one secondary source; **L** = memory or community meta, unverified.

Reached while compiling (2026-12-18): Natural Earth, GeoNames `SK.zip`, libphonenumber, geoBoundaries' API, en/sk/cs/de
Wikipedia, Plonk It (browser), Google Maps (browser, a glance only), Commons. **Not reached:** the text of decree 30/2020
(road signs), the road administration's TP 105 (bollards), the geodesy office's download page.

## 1. Coverage and guess map

- Full official coverage; Generation 3 (much of it in spring) and Generation 4. No kraj needs down-weighting.
  **M** (generations: Plonk It; evenness: memory, **L**)
- The first problem is Slovakia or Czechia (Country meta, §8); this page is for placing yourself inside Slovakia.
- **Guess map:** Google Maps draws the eight kraj borders as thin dashed lines, without kraj names at country zoom, and
  labels towns with Slovak names (seen 2026-12-18, zoom 8, **H**). It draws what the panoramas show: no recent reform, no `suc`.

## 2. Regional signals, ranked

| # | Signal | Narrows to | In the trainer | Conf. |
|---|---|---|---|---|
| 1 | Town names on direction and town signs | Tens of km | `city` | M |
| 2 | Landline code on shop signs and vans: 25 areas, each named after one town (02 Bratislava, 041 Žilina, 055 Košice) | Part of a kraj | `tel` (§4) | H (codes), M (how often seen) |
| 3 | River in the town's name ("nad Váhom", "nad Hronom") and the valley the road follows | One valley | `riv` | H (counts, §6) |
| 4 | Old region in the name: Liptovský/-á, Oravský/-á, Spišský/-á, Turčiansky, Kysucký | One corner of a kraj | Tip (engine gap: prefixes, §5) | H (counts) |
| 5 | Hungarian second name on town and street signs | The southern strip, from Dunajská Streda to the south-east | Tip | M (Plonk It; seen on Commons photos) |
| 6 | Landscape: flat fields to the horizon (south-west), flat with hills far off (south-east), high mountains (north) | Broad | Relief layer, tip | M (Plonk It) |
| 7 | Yellow painted circles, often with a number, on concrete poles | Mostly Nitra and Trnava kraje | Tip | M (Plonk It) |
| 8 | Cyrillic (Rusyn) second name on town signs | North-east of Prešov kraj | Tip | M (Plonk It) |
| 9 | Road number: three-digit roads 500–560 and the four-digit ones rise from west to east | West / east | Tip | M (Plonk It) |
| 10 | Plate: two-letter district code | — | **No** | H (Wikipedia) |

**Myths and pitfalls**
- **Plates:** the first two letters were the district only on plates issued from 1997 to 2022. Since January 2023 they are
  a nationwide series from AA, and an old plate stays valid, so the two look alike. Plates are blurred anyway: no set, no
  plate on the card; one warning line at most. **H** (en Wikipedia) for the change.
- **Phones:** 09xx is a mobile and 0800 / 0850 are nationwide: no region. **H** (sk Wikipedia, numbering plan)
- **Postcodes** also start with 0, 8 or 9: not the phone digits. **L**, left out unless verified.

## 3. Study sets

| Set | Decision | Why |
|---|---|---|
| `dep` | **Enabled**: 8 kraje (term "Region", kraj), capital as seat, codes hidden | The only units that are official, drawn on Google Maps and available with an allowed outline. Their ISO codes appear nowhere on the road, so they stay hidden |
| `city` | **Enabled**: about 70 towns, about 14 in tier 1 | Carries most of the learning: with 8 units the skill is knowing towns inside a kraj |
| `riv` | **Enabled**: 9 rivers (§6) | Passes the rivers test: names carry the river, and the valleys carry the main roads |
| `tel` | **Enabled** 2026-12-30: 25 area codes, exact codes only (§4) | The best clue after town names |
| `reg` | **Skipped**, no grouping, no Area filter | 8 units need none; the west / centre / east statistical groups are on neither map |
| `nom` | **Skipped** (§5) | Endings don't split the country; the good signal is prefixes |
| `vis` | **Skipped: Tip** | Test fails on 1: fewer than 4 regional cues rated H (yellow pole circles, yellow-and-blue lamp posts in the east, Čičmany's painted houses: one source each, some rare). Landscape is covered by Relief |
| `land` | **Skipped** | Mountains and two lowlands: a tip and Relief say it |
| `suc`, `scr` | Not applicable | No reform; one script (Rusyn signs are a tip) |

**Kraje or districts (okresy)?** Slovakia has 79 okresy (72 if Bratislava's five and Košice's four are merged). They would
make a richer map, France-like, and phone codes would sit on them better. Rejected for now:
- no allowed outline: Natural Earth has only kraje, and geoBoundaries' SVK ADM1 **and** ADM2 are OpenStreetMap-derived
  (ODbL; its API, read 2026-12-18). `docs/licensing.md` allows that only with the owner's explicit approval. The geodesy
  office's own dataset is the other possible source; its licence could not be confirmed;
- Google Maps showed no okres borders at country zoom, and okresy are named after towns the `city` set already teaches.

## 4. `tel`: area codes

A codes-only set (`docs/specs/codes-only.md`): exact codes, no first-digit zones, because Trenčiansky mixes 03x and 04x.
**Status:** codes and kraje sourced, the rule approved by the owner and the set built, 2026-12-30 (`areaCodes.json`).

**Codes.** 25 primary areas, 02, 031–038, 041–048, 051–058, each named after its main town: decree 286/2022, annex 2 (**H**). The decree
does not list the towns inside an area.

**Sources for the kraj, compared over all 2,888 municipalities** (kraj from the municipality's okres, never from a map point):
- **Wikidata** (P473, dialling code): 2,887 have one. sk Wikipedia's infobox code agrees for 2,837 of 2,853, but the two probably
  share an origin, so they count as one source.
- **Town halls' own numbers** (sk Wikipedia's infobox, "Telefón"): 1,157 give a full number with its code, and 1,148 match
  Wikidata. The nine others are single wrong entries (Lipany is 051 and Lúčky 045, Wikidata is wrong). None adds a kraj to a code.

**Rule (owner, 2026-12-30).** Main: a town of our towns set uses the code there, or it is the code's only kraj. "Also": only villages do. Kenya's "two
offices make it main" was rejected: it would turn five villages into a right answer.

| Code | Town | Main (towns that decide it) | Also (municipalities) |
|---|---|---|---|
| 02 | Bratislava | Bratislavský | |
| 031 | Dunajská Streda | Trnavský, Nitriansky (Šaľa) | |
| 032 | Trenčín | Trenčiansky | |
| 033 | Trnava | Trnavský, Bratislavský (Pezinok) | Trenčiansky (5: Lúka, Modrová, Modrovka, Nová Lehota, Stará Lehota) |
| 034 | Senica | Trnavský, Bratislavský (Malacky), Trenčiansky (Myjava) | |
| 035 | Nové Zámky | Nitriansky | |
| 036 | Levice | Nitriansky | |
| 037 | Nitra | Nitriansky | |
| 038 | Topoľčany | Nitriansky, Trenčiansky (Partizánske, Bánovce nad Bebravou) | |
| 041 | Žilina | Žilinský | |
| 042 | Považská Bystrica | Trenčiansky | |
| 043 | Martin | Žilinský | |
| 044 | Liptovský Mikuláš | Žilinský | |
| 045 | Zvolen | Banskobystrický | Nitriansky (1: Tekovské Nemce) |
| 046 | Prievidza | Trenčiansky | |
| 047 | Lučenec | Banskobystrický | Košický (2: Bretka, Gemerská Panica) |
| 048 | Banská Bystrica | Banskobystrický | |
| 051 | Prešov | Prešovský | |
| 052 | Poprad | Prešovský | |
| 053 | Spišská Nová Ves | Košický, Prešovský (Levoča) | |
| 054 | Bardejov | Prešovský | |
| 055 | Košice | Košický | |
| 056 | Michalovce | Košický | |
| 057 | Humenné | Prešovský | |
| 058 | Rožňava | Košický, Banskobystrický (Revúca) | |

25 codes, 32 main pairs, 3 "also"; 19 codes have one main kraj. All pairs are **H**: Wikidata and at least one town hall's number
agree, for Bánovce by the town-hall listings read 2026-12-18, for Bretka and Tekovské Nemce also by e-obce.sk.

Traps:
- Wikidata gives Matejovce nad Hornádom (Košický) 052; its infobox has 053 and a number in the Spišská Nová Ves range. Left out.
- An okres can use two codes: Senec and Malacky 02 with 033 / 034, Revúca 058 with 047 (Tornaľa), Šaľa 031 with 037, Nové Zámky
  035 with 036 (Štúrovo).

## 5. Endings (why no `nom`)

Share of municipalities (GeoNames ADM3, 2,927) with the ending, in percent. **H** (counted 2026-12-18)

| Ending | BL | TA | TC | NI | ZI | BC | PV | KI |
|---|---|---|---|---|---|---|---|---|
| -ovce | 2 | 8 | 8 | 15 | 3 | 8 | 19 | 17 |
| -any | 1 | 8 | 10 | 11 | 5 | 4 | 6 | 5 |
| -ice | 3 | 8 | 8 | 8 | 3 | 4 | 2 | 3 |
| -ov | 4 | 8 | 5 | 4 | 6 | 4 | 13 | 8 |
| -ová | 2 | 2 | 3 | 3 | 8 | 4 | 4 | 2 |

-ovce is commonest in the east but Nitra has nearly as much; nothing else is a usable split. The sharp signal is the region
word: 20 of 21 municipalities with Liptov- and 10 of 11 with Orav- are in Žilinský; all 11 with Šariš- in Prešovský; Spiš- is split
between Prešovský (9) and Košický (4). That is the prefix pattern kind the backlog already lists: Slovakia joins its countries.

## 6. Rivers

Municipalities named after a river ("nad / pri …", GeoNames ADM3, **H**): Váh 13, Hron 9, Žitava 7, Ipeľ 6, Topľa 6, Dunaj 5,
Cirocha 5, Hornád 5, Laborec 5, Nitra 4, Orava 3.

Set: **Dunaj, Váh, Hron, Nitra, Ipeľ, Orava, Hornád, Topľa, Laborec** (the last two cover the north-east). Žitava and
Cirocha are left out as small, Poprad for its few river names.

Lengths, km (Wikipedia, **M**; the second source was read at build, 2026-12-18):

| River | Used | Agree | Disagree |
|---|---|---|---|
| Dunaj | 2,850 | list 2,850; de 2,857 | |
| Váh | 403 | en, de | |
| Hron | 298 | de, list | en article 271 |
| Nitra | 166 | en, de | sk 170 in the text, 197 in its table and on the list (the river was shortened) |
| Ipeľ | 232 | en | |
| Orava | 60 | list; sk 60.3; de 62 | |
| Hornád | 286 | en, de | list 193 (the Slovak part) |
| Topľa | 130 | list; de 129.8 | |
| Laborec | 135 | list; sk 135.5 | de 129, en 126 |

"List" is en Wikipedia's "List of rivers of Slovakia". `lengthIsTotal`: Dunaj, Hornád, Ipeľ.

Natural Earth pitfalls, checked on the render and by distance to the towns:
- Its **"Váh" follows the Orava** above Kraľovany: it passes 0.7 km from Tvrdošín but 25 km from Liptovský Mikuláš. The build
  cuts the line there into the Váh and the Orava. The upper Váh (Liptovský Mikuláš, Ružomberok) is drawn by hand.
- Nitra, Topľa and Laborec are missing: hand-drawn `course` points, towns from GeoNames. The Nitra ends in the Váh at
  Komoča; only its old branch reaches Komárno.
- The Váh, Hron, Hornád and Dunaj pass within about 3 km of their towns, except Levice (4.8 km from the Hron: not a river town) and
  Lučenec (near the Ipeľ, not on it).

Built: in `index.ts` a hand-drawn `course` goes **before** Natural Earth's points (the Váh's headwaters), not after as in Germany
and Poland. Hand-drawn courses are accurate to a few km.

## 7. Outline, cities, flag

- **Outline:** Natural Earth 1:10m admin-1, 8 units, 27 KB (`npm run build:outline -- slovakia`). All 12 check points pass,
  and all **150 GeoNames records with 5,000+ people (Bratislava's boroughs and one duplicate included) fall in their own
  kraj** (point-in-polygon, **H**). Two NE names
  corrected: Prešovský, Trenčiansky. Looked at: shapes right, the smallest unit (Bratislavský) easy to tap.
- **Kraj names** stay Slovak, as the trainer does for units: Bratislavský, Trnavský, Trenčiansky, Nitriansky, Žilinský,
  Banskobystrický, Prešovský, Košický.
- **Cities:** all 8 capitals, nearly every town over about 10,000 people outside Bratislava's own districts, then small towns on
  main roads where the map is empty (north-east, south-centre): 75, 14 of them in tier 1. GeoNames, CC BY 4.0.
  Trap: Komárno is there twice; take 3059436 (47.764, 18.123), not the misplaced seat record 3059435 (48.117, 18.317).
- **Flag:** flag-icons 7.6.0 `4x3/sk.svg` (MIT, 1.2 KB).

## 8. Country meta: items

**Built 2026-12-18: 1 (`czsk-bollard`), 3 (`czsk-pole`), 4 (`sk-street-plate`) and 5 (`sk-crossing-sign`)**, with the final photos in
`data/world/RESEARCH.md`. Item 5 changed at build: Germany's official
sign is the same drawing, so Germany is in `core`, not `also`. No second source for 2 was found, so Slovakia did not join `pl-chevron`. The table is the brief as approved.

Slovakia and Czechia share most furniture. "Also Czechia?" says what the spec's family and shared-core rules need; a shared
design is **one item** with both countries in `core`, made by whichever PR lands first and
joined by the other. Until Czechia is on the world page `validate:data` rejects its code, so if Slovakia lands first its items
carry SVK alone and the Czechia PR adds CZE.

| # | Item | Category | Also Czechia? | Conf. | Photos seen on Commons |
|---|---|---|---|---|---|
| 1 | White post, black band with **two stacked orange bars**; a white square on the other side. A single red reflector is the newer, still rare version | bollards | **Yes, same design**: `core` SVK + CZE | H: Plonk It; touchit.sk 2022 citing the technical conditions; Czech side cs Wikipedia | `D1Highway12Slovakia11.JPG`, `Borov, Medzilaborce 21 Slovakia 3.jpg` (it shows a Slovak shop sign, so it fails the leak rule; look for another), `Cesta Slobody (537-030A).jpg` (white side) |
| 2 | Red-on-white chevron board | signs | **Yes**: join the existing `pl-chevron` (Poland, Germany) | M for Slovakia. The existing item is H and quizzed, so Slovakia joins **only once a second source confirms it** | Not needed |
| 3 | Round concrete pole, often two side by side | poles | **Yes, same**: `core` SVK + CZE | M (Plonk It) | Many of 336 files, e.g. `Ciconia ciconia nest Hurbanovo Javorová ul 20150703.JPG` |
| 4 | Street plate: white, blue letters, thin red frame, with the word "ulica" | signs | **Mostly Slovak**: in Czechia only near the border, never "ulica". `core` SVK, `also` CZE | M (Plonk It; a dozen Commons photos agree; the decree's text does not give colours) | `Rybnik okr Levice.JPG`, `P171111 10.59 01.jpg` |
| 5 | Pedestrian-crossing sign: walker with a belt, five stripes | signs | **No** by Plonk It, which gives Germany the same figure: `core` SVK, `also` DEU; compare the other trainer countries' signs at build | H: Plonk It; the official diagram 325-10 shows the belt and five stripes | `Brusno zastávka na I66a.jpg` (a place name on it: needs another), official diagram 325-10 |
| 6 | Black plate with the road number in white at a bridge | signs | **Yes** | M (Plonk It) | `Cesta Slobody (537-016).jpg`, `Cesta Slobody (537-030A).jpg` |

Recommended: **1, 3, 4 and 5**, and 2 if a second source turns up; 6 is small in a still view. Practice asks only H items, so
**two would be quizzed (1 and 5)** and 3 and 4 would be Learn-only until a second source promotes them. Two H items with
photos are the minimum for no "little listed yet" warning.

Left out: the black and red cars, antenna tape, winter or spring coverage (recording meta); roadworks posts (temporary); wide
guardrail (needs a trained eye; no second source); level-crossing cross on a white board (a real split from Czechia, but rare in a
round); thin sign borders and blue direction signs (a difference of detail: a line in the text); kilometre plates (small).

## 9. Delivery split

| # | PR | Sets | Depends on | Size |
|---|---|---|---|---|
| 1 | Add Slovakia | `dep`, `city`, `riv`, Country meta, tips for every deferred signal | Owner's approval | M, built 2026-12-18 |
| 2 | Slovakia: area codes | `tel`, exact codes only | The codes-only `tel` mode (Kenya's PR) and a sourced town list | S, built 2026-12-30 |
| — | Later, not planned | Districts as units; `nom` prefixes | An allowed boundary source; the prefix kind | — |

Shared files with the Czechia PR: the second to land merges `main`, keeps both entries and regenerates the generated files.

## 10. Decisions (owner, 2026-12-18: approved as recommended)

1. **Eight kraje as the units**, not the districts (§3). Districts would need an ODbL exception for OpenStreetMap
   boundaries, or a confirmed licence from the geodesy office. Recommended: kraje.
2. **Phone codes in a second PR**, with a tip line until then (§4). Recommended: yes.
3. **Country meta items 1, 3, 4, 5** (2 only with a second source), Czechia joining the shared ones; only 1 and 5 are quizzed
   for now (§8). Recommended: yes.

## 11. Sources and licences

| Source | Used for | Licence | Checked |
|---|---|---|---|
| Natural Earth 1:10m admin-1, `rivers_lake_centerlines`, `rivers_europe` | Outline, river courses | Public domain | 2026-12-18 |
| GeoNames `SK.zip` (download.geonames.org) | Towns, name counts, outline test | CC BY 4.0: credit in every copy | 2026-12-18 |
| Wikidata (P473, P131), query service | Code and okres of every municipality | CC0 | 2026-12-30 |
| sk Wikipedia, infoboxes of the 2,888 municipalities | Town halls' phone numbers, codes: facts only | CC BY-SA, nothing copied | 2026-12-30 |
| [Decree 286/2022](https://static.slov-lex.sk/static/SK/ZZ/2022/286/20230401.html), annex 2 | The 25 codes and their main towns | Facts only | 2026-12-30 |
| e-obce.sk, sita.sk | Phone numbers of single town halls | Facts only | 2026-12-30 |
| libphonenumber `geocoding/en/421.txt` | Area-code list (not bundled) | Apache 2.0 | 2026-12-18 |
| en Wikipedia: Telephone numbers in, Vehicle registration plates of, Regions of, Road signs in, List of rivers of Slovakia; sk: Slovenské telefónne predvoľby; cs: Směrový sloupek; de: Leitpfosten | Facts only | CC BY-SA, nothing copied | 2026-12-18 |
| geoBoundaries API, SVK ADM1 and ADM2 | Licence check: ODbL, **not used** | ODbL | 2026-12-18 |
| [Plonk It, Slovakia](https://www.plonkit.net/slovakia) | Facts only | Nothing copied | 2026-12-18 |
| [touchit.sk, 25 October 2022](https://touchit.sk/modre-cervene-kilometrovniky-vyznam/642753) | Bollard design | Facts only | 2026-12-18 |
| Google Maps | Glance at what the guess map draws | Nothing copied | 2026-12-18 |
| Wikimedia Commons | Linked photos; licences read by `npm run photo` | Per file | 2026-12-18 |

Conflict noted: de Wikipedia's bollard article gives Slovakia a red reflector on the right, without a source. The Commons photos show
orange pairs, and touchit.sk and Plonk It both describe a newer single-reflector version, so it is probably the new standard.
