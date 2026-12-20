# Czechia — country brief and data notes

**Status:** approved by the owner, 2026-12-18 (§10, all three decisions as recommended); PR 1 built 2026-12-18.

Confidence: **H** = read in a primary source or counted from a dataset, or two independent sources agree;
**M** = one secondary source; **L** = memory or judgement, unverified.

Sources reached: the numbering decree 117/2007 Coll. (zakonyprolidi.cz), libphonenumber
`geocoding/en/420.txt`, English and Czech Wikipedia (wikitext), Plonk It's Czechia and Slovakia guides (read in
a browser, facts only), GeoNames `CZ.zip`, Natural Earth 1:10m, Google Maps (looked at, nothing copied),
Wikimedia Commons. Not opened: the road-sign decree 294/2015 Coll. itself (read through Czech Wikipedia's
sign list, which quotes it), TP 58 (delineators), GeoHints, the two community documents Plonk It links.

## 1. Coverage and the guess map

- Street View since 2009 (Prague first), with the regional cities added later (M, Wikipedia). Generations 3 and 4,
  with rare Generation 2; much of Generation 3 was shot in winter (M, Plonk It). No region is known to be thin,
  so nothing is down-weighted (L).
- **Guess map:** Google Maps draws the region borders as faint dashes and shows no region names at country zoom
  (looked at 2026-12-18, English interface). Town labels are Czech except a few exonyms (Prague). They
  have been the same 14 units since 2000 (M, Act 129/2000 via Wikipedia), so the panoramas and the guess map agree: no `suc`.

## 2. Regional signals, ranked

| # | Signal | Narrows to | In the trainer | Conf. |
|---|---|---|---|---|
| 1 | **Town names** on signs | A town | `city` | M |
| 2 | **Names with a river in them** ("Týn nad Vltavou", "Ústí nad Orlicí") | A river valley, often one or two regions (§5) | `riv` | H (counted) |
| 3 | **Landline codes**: nine digits, no leading 0; first digit 2 Prague, 3 the west, south and centre, 4 the north and east of Bohemia, 5 Moravia, Silesia and Vysočina; two digits give the region | Region | `tel`, with Code → map | H (codes), M (how often seen: Plonk It calls landlines "not very common"; mobiles start with 6 or 7) |
| 4 | **Second-class road numbers** (three digits) rise round Prague: low 1xx south of it, then west, north, east, Vysočina, and the high 4xx in Moravia and Silesia. 5xx and 6xx tell you nothing | A part of the country | Tip | M (Czech Wikipedia for the order, Plonk It for the pattern). Not a rule per hundred: II/409 is in South Bohemia |
| 5 | **Postcodes** (five digits, "370 01"): 1 Prague, 2 centre, 3 west and south, 4 north, 5 east Bohemia and most of Vysočina, 6 south Moravia, 7 north and east Moravia with Zlín, Kroměříž and Prostějov | Broad region | Tip, with a "not the phone digit" warning: phone 46 and 49 have postcode 5, phone 57, 58 and 59 have postcode 7 | H (two Wikipedias) |
| 6 | **Plate letter**: on the standard series the letter after the first digit is the region (A Prague, B South Moravia …) | Region of first registration | `plate` on the region card only | H (table), but plates are blurred, and since 2015 a car keeps its plate when it moves |
| 7 | **Houses**: half-timbered near the northern part of the German border; dark timber with white stripes in the north; Moravian rows with the long side along the road and big gates; folk baroque around České Budějovice | Part of the country | Tip; `vis` candidate (§6) | M (Plonk It) |
| 8 | **Street-name plates**: red is the usual one; blue is commoner in the east (Ostrava); white with red in Brno; white with blue text and a red border near Slovakia | Half of the country, or a city | Tip | M (Plonk It) |
| 9 | Vineyards: South Moravia | Region | Tip | M (Plonk It: about 95 % of the wine) |

**Myths and traps:** the phone's and the postcode's first digits look alike but differ (row 5). "-ice" does not mean Moravia (§4). The plate letter is not always the first letter of the
region's name (E Pardubice, T Moravia-Silesia, M Olomouc, S Central Bohemia).

## 3. Study-set decisions

| Set | Decision | Why |
|---|---|---|
| `dep` | **Enable**: 14 units, the 13 regions (kraje) and Prague | The official level, stable since 2000, and the level phone codes and plates use. ISO codes hidden |
| `reg` | **Skip**, no grouping and no Area filter | See below |
| `suc` | **Skip** | No reform |
| `city` | **Enable**: 80 towns | Towns on signs. Tier 1: the 13 regional capitals. Tier 2: the larger towns, the "nad <river>" towns of §5, border and spa towns. Must include the confusable pairs: Ústí, Veselí, Týnec, Kostelec, Jablonec (nad Nisou and nad Jizerou, both Liberec) |
| `riv` | **Enable**: 13 rivers (§5) | Passes the rivers test: the river is in the town's name |
| `tel` | **Enable**: 4 zones (2, 3, 4, 5) and the exact two-digit codes | Codes follow today's regions exactly (§7). Zones are small and easy; the exact code gives the region, so "Code → map" and "Map → code" are the real drill |
| `nom` | **Skip** | Endings do not split the country (§4) |
| `vis` | **Later**, its own PR | Promising, but carries its own research load (§6) |
| `land` | **Skip** | Rolling nearly everywhere; no sharp zones (M, Plonk It) |
| `scr` | **Skip** | One script |
| `meta` | **Required**: items on the world page (§8) | |

**Grouping.** Bohemia against Moravia and Silesia is a real difference (houses, wine, street plates), but the
historical border cuts through today's regions (Vysočina, Pardubice, South Bohemia and others; M, Wikipedia's map), so whole
regions cannot be sorted into it honestly. It is on neither map. The phone's first digit 5 already teaches
nearly the same split. Fourteen units need no chunking. One tip line instead.

## 4. Endings test (`nom`: fails)

Share (%) of the 1,475 GeoNames places with 1,000 or more people, per region. **H** (counted 2026-12-18 and
recounted by the reviewer). City districts (GeoNames `PPLX`) are left out, and tails such as "nad Nisou" or "u Brna" are cut
before the ending is read.

| Ending | KA | PL | JC | PR | ST | US | LI | KR | PA | VY | JM | OL | ZL | MO |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| -ice | 12 | 19 | 31 | 27 | 29 | 29 | 16 | 29 | 22 | 22 | 48 | 27 | 29 | 31 |
| of which -ovice | 2 | 8 | 8 | 11 | 9 | 7 | 3 | 5 | 4 | 5 | 19 | 10 | 17 | 15 |
| -ov | 28 | 17 | 14 | 7 | 8 | 12 | 16 | 16 | 3 | 17 | 10 | 14 | 11 | 14 |
| -ín | 5 | 5 | 3 | 9 | 3 | 5 | 2 | 1 | 0 | 3 | 4 | 7 | 4 | 5 |

All four are found in nearly every region, and about 25 other endings counted the same way were no sharper. Poland's set works because "-owo" is 0 % in the south and 14 % in the north;
nothing here comes close. The best lead, -ovice, is twice as common in the south-east but still 8 to 9 % in the
west and centre. No tip on endings: it would mislead.

**Regional words in names do work, for one tip line** (all GeoNames places with a population figure, **H**): "Valašsk-" (Zlín),
"na Hané" (Olomouc, one in South Moravia), "na Šumavě" (South Bohemia and Plzeň). "Moravsk-" is no use: there is a Moravská Třebová in
Pardubice and Moravské Budějovice in Vysočina. Too few for a set.

## 5. Rivers (`riv`: passes)

Populated places whose name contains "nad <river>" (GeoNames, places with a population figure, 2026-12-18, **H**):

| River | Places | Regions | Larger towns |
|---|---|---|---|
| Labe | 16 | KR, PA, ST, US | Ústí, Dvůr Králové, Týnec, Lysá, Roudnice |
| Vltava | 14 | JC, ST | Týn, Hluboká, Kralupy |
| Orlice | 13 | KR, PA | Ústí, Týniště, Kostelec, Jablonné |
| Jizera | 12 | LI, ST | Benátky, Bakov, Rokytnice |
| Sázava | 9 | VY, ST | Žďár, Světlá, Ledeč, Zruč, Týnec |
| Ohře | 9 | KA, US | Kynšperk, Klášterec |
| Nisa | 8 | LI | Jablonec, Hrádek, Stráž |
| Lužnice | 6 | JC | Veselí, Planá, Suchdol |
| Morava | 5 | OL, ZL, JM | Veselí, Ruda |
| Odra | 4 | MO | Suchdol |

**Proposed rivers (13):** Vltava, Labe, Morava, Ohře, Berounka (with its upper course, the Mže), Sázava, Dyje,
Svratka, Odra, Lužnice, Jizera, Orlice, Nisa. The Berounka, Dyje and Svratka carry few names but pass big towns
(Plzeň, Znojmo, Brno). 
Not drawn, though they score: Oslava (7, Vysočina), Svitava (7, JM and PA), Bečva (6, OL and ZL), Metuje (5, KR). "nad Oslavou" and
"nad Metují" go in the tip, as each pins one region. The Otava, Opava and Jihlava have fewer than three names each.

**Traps for the tip:** "na Moravě" means "in Moravia", not on the river ("Nové Město na Moravě" is in
Vysočina); two towns are called Ústí (nad Labem in the north, nad Orlicí in the east) and two Veselí (nad
Lužnicí, nad Moravou).

**Lengths** (Wikipedia, "List of rivers of the Czech Republic", **M**): Vltava 431, Labe 1,165 in total, Morava 352
in total, Ohře 305 in total, Berounka with the Mže 245 in total, Sázava 225, Dyje 311 in total, Svratka 174, Odra 861 in total,
Lužnice 198 in total, Jizera 167, Orlice with the Divoká Orlice 132 in total. Nisa 252 in total (Czech and English Wikipedia).

**Courses.** Natural Earth has ten of the thirteen, some under misleading names:
- "Uhlava" is a northern tributary, then the Mže and Berounka. Used from where the Mže joins; the head past Tachov is hand-drawn.
- "Svitava" runs up the Jihlava and then down the Lužnice. Only the Lužnice below Suchdol is used; the reach from the Austrian
  border through České Velenice and Suchdol is hand-drawn.
- Serbia's Morava shares the name of ours (§9).
- The Labe's first few km, down from Špindlerův Mlýn, are missing: one hand-drawn point.
- The Jizera, Orlice and Nisa are missing: hand-drawn in `rivers.json` through GeoNames towns that stand on them, good to a few km.

**The Orlice has two arms,** and towns on both are "nad Orlicí" (Ústí, Jablonné and Brandýs on the Tichá; Klášterec and
Kostelec on the Divoká), so it stays one river: its course goes down the Tichá, up and back down the Divoká, then to the Labe, which
draws a Y. In the town list the Tichá's towns come first. The length is with the Divoká.

Checked at build: every one of the 101 river towns is within 3 km of its course, and they run from source to mouth.

## 6. Visual cues test (`vis`)

**Verdict: later, as a small set.** Candidates: half-timbered houses (north-west and north), dark log houses with white
stripes (north), Moravian street-side rows with big gates, folk baroque (around České Budějovice), vineyards (South
Moravia), blue street plates (east), white-and-red plates (Brno).
1. Four cues at H: **not yet**. All rest on Plonk It alone; each needs a second source.
2. Three or more areas: **yes** (north, south-east, south-west, Ostrava).
3. Adds something: **partly**. `tel` and the rivers already pin regions, but only where there is text.
4. Free photos: **likely** (Commons is unusually rich for Czechia), not checked per cue.

## 7. Phone codes (`tel`)

Decree 117/2007 Coll., part 5 (numbering areas), read 2026-12-18; libphonenumber and English Wikipedia give the
same table. **H**

| Zone | Region → codes |
|---|---|
| 2 | Praha 2 (no second digit: asked as "2") |
| 3 | Středočeský 31, 32 · Karlovarský 35 · Plzeňský 37 · Jihočeský 38, 39 |
| 4 | Ústecký 41, 47 · Pardubický 46 · Liberecký 48 · Královéhradecký 49 |
| 5 | Jihomoravský 51, 53, 54 · Moravskoslezský 55, 59 · Vysočina 56 · Zlínský 57 · Olomoucký 58 |

- **The one shared area:** the decree puts 2, 31 and 32 in one numbering area, "Prague and Central Bohemia". The
  usual assignment (2 Prague; 31 and 32 Central Bohemia) is libphonenumber's and Wikipedia's, and is the one we
  use: "2" is asked as Praha only. The decree ties the region to where the line ends, so a 2 just outside Prague, or a 31 or 32
  inside it, is possible (M, our inference); the tip says so.
- Numbers are written "3xx xxx xxx", often after +420. 6 and 7 are mobiles, 8 special rates, 9 networks and premium: no region.
- Before September 2002 numbers had a leading 0 and other codes (05 Brno, 069 Ostrava): an old sign's 0 is not
  proof of Slovakia. Slovak numbers start with 0.
- `borderDepartements: []` (most regions touch another zone).

## 8. Country meta (world page): proposed items

Photos were looked at on contact sheets. Every item says whether it fits Slovakia (Plonk It's guides list shared and
differing items). Slovakia is not a trainer country on this branch, so `core` gets `SVK` when the second of the
two PRs lands; `look` is written to be true for both from the start. The two shared
items have neutral ids, agreed with the Slovakia session's notes: the first PR to land creates them, the second adds its country and photos.

| Item | Category | Core | Slovakia too? | Conf. | Sources | Photos (Commons) |
|---|---|---|---|---|---|---|
| `czsk-bollard` White post, slanted top and black band, **two orange reflectors one above the other** on the right-hand side of the road, one short white one on the back. Red posts mark field-road exits, blue ones icy stretches | bollards | CZE (+ SVK) | **Yes, the same.** Plonk It: only these two countries. Slovakia has begun a new design, still very rare | H | Plonk It; Czech Wikipedia on decree 294/2015 (Z 11) and TP 58 | Neveklov, silnice 114 II.jpg · Tisem, silnice 114.jpg · Směrový sloupek (přední část).jpg. All show the orange side; never a white-side photo alone |
| `pl-chevron` (existing item: red chevrons on white) | signs | add CZE (SVK only with a second source, Slovakia §8) | **Yes** | H | Plonk It; Z 3 in the same decree | Silnice 605 u Svojkovic (3).jpg (the item is at its limit of 3 photos: swap one or add none) |
| `czsk-pole` Round concrete pole, sometimes doubled, with short metal bars holding the insulators | poles | CZE (+ SVK) | **Yes** | M | Plonk It only | Chrastava-Andělská Hora, silnice 592, čp. 93.jpg (road view, first) · Sedlčany, Vítěžská a Na Vyhlídce, sloup.jpg (doubled, bars) |

**Against Germany and Poland.** Germany's post also has a slanted top and black band, and the white back of a Czech post looks
close to it. `look` must say so: two stacked orange reflectors against Germany's single tall white one, and Poland's band is red.
The existing `de-bollard` text ("The black band and the slant set it apart from the other trainer countries' bollards") stops being
true, so PR 1 rewrites it in all three languages.

**Photo wanted:** `cz-direction-sign`, blue arrow-shaped boards with a solid white tip and an inset white border. Not shared: Slovak
boards carry a small white arrow instead (Plonk It), so it is the best tell between the two. Every photo found has legible place
names, which the spec forbids, and so do the official IS 3 drawings (seen: Boskovice, Kolín, Tábor). Wanted from behind or too far to read. Backlog.

This gives two H items with photos, enough to avoid "little listed yet", and three items in all.

**Left out:** the wider B-type guardrail (shared with Slovakia; one source, and the width cannot be judged in a still; Germany's
B-type rail was left out for the same reason); red street plates (one source, towns only, varies by city); no centre line with solid edge lines (shared
with every neighbour); black caps on sign posts, sign font and border, five-stripe crossing sign, yellow-edged km
markers (too small in a still view); railway crosses without a background (rare); striped temporary posts and
utility markers (common across Europe); hiking markers (small). Car and camera meta is never used.

**Search log:** Commons "Z 11ab …", "Vodicí tabule (1/2/3 chevrons …)", "Směrová tabule …", "Guardrails in the Czech Republic" (309 files, the
first 80 listed), "Concrete utility poles in the Czech Republic"; Openverse "směrový sloupek", "svodidla", "silnice patník".

## 9. Outline

Natural Earth 1:10m admin-1 has all 14 units with ISO 3166-2 codes, so no `unitSource`, merges or id overrides; one
name override (Prague → Praha). 35 KB.

- All 14 checks pass. Point-in-polygon of every GeoNames place with 1,000 or more people: **1,457 of 1,475 fall in
  the right region**; the 18 misses sit on a border (Hostivice and Černošice beside Prague, Český Těšín, České
  Velenice, Zlaté Hory). None is a region's seat; avoid them as dots or check them by hand.
- **Prague** is an enclave 42 × 30 units on a 617-unit-wide map, about 24 × 17 px at 390 px. It is the smallest unit.
  Central Bohemia surrounds it and its
  label would fall on Prague, so `departmentLabelOffsets` moves it south; Olomoucký's moves too. Praha opens on a tap at 390 px (QA).
- **Names:** the adjectives as on signs without "kraj" (Jihočeský, Středočeský …), as Poland's are; Vysočina and Praha as
  they are. Central Bohemia's seat is Prague, outside the region (H): its card says "Praha".
- **Phone labels (shared map code):** a region's second digits now follow its label offset, and a zone can carry a `labelOffset`:
  zone 4 is an arc whose centre fell in Central Bohemia, zone 3.
- **Flag:** [flag-icons 7.6.0, 4x3/cz.svg](https://github.com/lipis/flag-icons/blob/v7.6.0/flags/4x3/cz.svg) (MIT), unchanged, 2026-12-18.
- One small script fix: `build-outline.ts` now prefers a river line that touches the country over a longer namesake
  abroad. It changes nothing unless the longest line lies wholly outside.

## 10. Delivery split and the owner's decisions

| # | PR | Sets | Depends on | Size | Status |
|---|---|---|---|---|---|
| 1 | Add Czechia | `dep`, `city`, `riv`, `tel`, Country meta | the gate | M | built 2026-12-18 |
| 2 | Czechia: visual cues | `vis`, small | PR 1, second sources | M | backlog, when PR 1 merges |

**Review:** `geoguessr-pro`, fresh context, 2026-12-18: approve with fixes; all ten findings applied.

**Owner decisions (approved as recommended, 2026-12-18):**
1. The sets of PR 1: regions, cities, rivers and phone codes; no endings and no Bohemia/Moravia filter.
2. The Country meta list (§8): a new bollard and pole, Czechia added to the red chevrons, the German bollard's text corrected. Shared
   items are recorded as one Czech and Slovak design.
3. Visual cues as a later PR.

Settled here, not asked: "2" counts as Praha only in Code → map (Brazil's 61 accepts two states, but there the code is officially shared
in daily use; here both references give it to Prague); the flag is the ordinary national one; the outline has no disputed land.

## 11. Sources and licences

| Source | Used for | Licence | Read |
|---|---|---|---|
| Natural Earth 1:10m admin-1, rivers_lake_centerlines, rivers_europe | Outline, river courses | Public domain | 2026-12-18 |
| GeoNames `CZ.zip` | Coordinates, name counts, the outline test | CC BY 4.0, credited in the footer | 2026-12-18 |
| [Decree 117/2007 Coll.](https://www.zakonyprolidi.cz/cs/2007-117) | Phone codes | Official text, facts only | 2026-12-18 |
| [libphonenumber 420.txt](https://github.com/google/libphonenumber/blob/master/resources/geocoding/en/420.txt) | Phone codes, second source | Apache 2.0, not bundled | 2026-12-18 |
| English Wikipedia: "Telephone numbers in the Czech Republic" (rev. 1315041842), "Vehicle registration plates …" (1372467542), "Regions …" (1387253115), "List of rivers …" (1377291200), "Postal codes …", "Road signs …" (1391885706) | Codes, plate letters, regions, river lengths, postcodes | CC BY-SA, facts only | 2026-12-18 |
| Czech Wikipedia: "Seznam dopravních značek v Česku" (26296381), "Směrový sloupek", "Silnice II. třídy" (25348170), "Poštovní směrovací číslo" | Sign decree, delineators, road numbering, postcodes | CC BY-SA, facts only | 2026-12-18 |
| [Plonk It, Czechia](https://www.plonkit.net/czechia) and [Slovakia](https://www.plonkit.net/slovakia) | Signals, shared and differing meta | Facts only, nothing copied | 2026-12-18 |
| Wikimedia Commons | Linked photos, per file | CC BY, CC BY-SA, public domain | 2026-12-18 |
