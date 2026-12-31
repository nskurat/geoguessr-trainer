# Kenya — country brief and data notes

**Status:** proposed 2026-12-29; reviewed by a fresh-context `geoguessr-pro` the same day, fixes applied; approved by the owner
2026-12-29 (§10, all four as recommended). PR 1 "Add Kenya" built 2026-12-29. PR 2, postcodes, built 2026-12-29
(`docs/specs/codes-only.md`, approved the same day). Name beginnings built 2026-12-31 (§5). Visual cues open (§9).

Confidence: **H** = counted or read from a primary dataset, seen directly, or two independent sources that
agree; **M** = one secondary source; **L** = memory or community meta, unverified.

Reached while compiling (2026-12-29): Plonk It and Google Maps (browser), OCHA COD-AB, geoBoundaries, Natural Earth, GeoNames
(places and postcodes), the Posta Kenya post-office directory (622 offices, read in full for PR 2), libphonenumber, en Wikipedia, Commons.
**Not reached:** RCMRD's own page for the county boundaries (now behind a sign-in), GeoHints' Kenya page (404), the community
documents Plonk It links, Kenya Gazette Supplement 4 of 2016 (road numbers), a national road-sign manual.

## 1. Coverage and guess map

- Mostly Generation 4, some Generation 3. Outside the south-west, coverage is largely limited to main roads. **M** (Plonk It)
- The north-west has very little: the A1 and Sibiloi National Park. Turkana needs down-weighting. **M** (Plonk It)
- **Guess map:** Google Maps draws county borders as thin dashed lines and does not name the counties at zoom 7–9; towns are
  labelled in Latin script. It draws the 47 counties, the same units the signs name: no `suc`. **H** (seen 2026-12-29)
- **Road numbers differ between the two maps:** Google Maps labels Nairobi–Mombasa and Nairobi–Nakuru–Eldoret **A8** (seen, **H**); they
  were the A109 and A104 until a 2016 renumbering (AARoads, **M**), and official notices still used A109 in 2024–25. Which
  number the road signs in the panoramas carry is **unverified**. One tip line: an A109 or A104 on a sign is the A8 on the map.

## 2. Regional signals, ranked

| # | Signal | Narrows to | In the trainer | Conf. |
|---|---|---|---|---|
| 1 | County name on signs, billboards and posters | One county | `dep` | M (Plonk It) |
| 2 | Postcode in the address: "P.O. Box 123-**201**00" | One county, or a part of it | `tel`, postcodes (§4) | H (codes), M (how often seen) |
| 3 | Town name, often right after the P.O. Box | Tens of km | `city` | M (Plonk It) |
| 4 | Landscape: flat dry east and north, green farmed west, coconut palms on the coast | Broad | Relief, tips; `vis` later (§6) | M (Plonk It) |
| 5 | Houses: red brick in the west and east of Nairobi; pale blocks with thick mortar on the coast; mud and sticks in both | Broad | Tip | M (Plonk It) |
| 6 | Place-name beginnings: Kap-/Kip-/Chep-, Git-/Gat-, Ky-/Kith-, Nya-, Ol-, Mwa- | A group of counties | `nom` (§5) | H (counts) |
| 7 | Landline code (051 Nakuru, 041 Mombasa) | Several counties | **No** (§4) | H (codes) |
| 8 | Plate | — | **No**: one national series since 1980 | M (Wikipedia) |

**Myths and pitfalls**
- **Not every P.O. Box has a postcode.** Without the second number after the hyphen it says nothing. **M** (Plonk It)
- **Postcode and landline digits disagree:** Nakuru's postcode starts 20, its landline 051; Kisumu's 40 and 057. **H**
- **Mobiles** (07…, 01…) carry the operator, not a region. **H** (Wikipedia, regulator's plan)
- Safari cars, snorkels and the follow car fail the reshoot test: nothing about them in tips.

## 3. Study sets

| Set | Decision | Why |
|---|---|---|
| `dep` | **Enable**: 47 counties, county town as seat, ISO codes hidden | The county is written on signs, and Google Maps draws its border |
| `city` | **Enable**: 85 towns, 18 in tier 1 | Towns follow the P.O. Box; the map labels towns, not counties |
| Postcodes (`tel`, codes only) | **Enable** (§4) | Probably the best code clue in the country: 57 three-digit codes, 41 of them with one main county |
| `vis` | **Deferred to PR 3**, its own brief first (§6) | Promising; the photos and second sources are a research load of their own |
| Grouping | **Area filter only**: seven study groups, names ours (below) | Each group shares landscape and mostly its postcode digits. Rejected: the eight former provinces, because Rift Valley and Eastern each mix dry north with farmed south |
| `riv` | **Skip** | Fails the rivers test: town names don't carry the river. The Tana gets one tip line |
| `nom` | **Enable** (§5), built 2026-12-31 | Six beginnings that keep to their areas |
| `land` | **Skip** | Relief and tips say it; reconsider with `vis` |
| `suc`, `scr` | Not applicable | No reform since coverage began; one script |

**Study groups:**
- **Coast:** Mombasa, Kwale, Kilifi, Tana River, Lamu, Taita Taveta
- **North** (dry, sparse): Turkana, Marsabit, Samburu, Isiolo, Garissa, Wajir, Mandera
- **Lake and west:** Kisumu, Siaya, Homa Bay, Migori, Kisii, Nyamira, Kakamega, Vihiga, Bungoma, Busia
- **Western highlands** (Kap-, Kip-, Chep-): Trans Nzoia, Uasin Gishu, Nandi, Elgeyo-Marakwet, West Pokot, Baringo, Kericho, Bomet
- **Southern Rift:** Nakuru, Narok, Kajiado
- **Central highlands:** Nairobi, Kiambu, Murang'a, Kirinyaga, Nyeri, Nyandarua, Laikipia, Embu, Tharaka-Nithi, Meru
- **South-east:** Machakos, Makueni, Kitui

## 4. Postcodes: probably the best code clue

Five digits; the first three belong to a head office (201 Nakuru) and usually to one county. Set and engine:
`docs/specs/codes-only.md` (built 2026-12-29; data in `postcodes.json`). Redone 2026-12-29 from Posta Kenya's full directory; it replaces the first count,
which placed GeoNames' points in the county polygons.

**Sources compared**
- **Posta Kenya's directory (primary):** 622 offices, 621 with a postcode, each with a county. It drops leading zeros (204 is 00204).
- **GeoNames `KE.zip`:** 890 rows; it has 567 of Posta's 621 codes. Missing are Iten 30700, Meru 60200, Maua 60600 and Mwingi 90400, and all of
  606. It gives old provinces, not counties.
- **kenyans.co.ke list:** 552 of 553 offices matched by name have Posta's code (Mbumbuni is 00127 there, 90127 in the other two).

The codes are **H**. The counties are **H** where Posta's field and the place name agree, **M** for the corrections below.

**Main and "also" counties per code.** Main: two or more offices, or one in a town of our towns set, or the only county. "Also": one other office.

| Digit | Codes: main counties (also: county, office) |
|---|---|
| 0 | 001, 003, 004, 008 Nairobi · 002 Kiambu, Kajiado, Nairobi, Machakos (Athi River) · 005 Nairobi (also Machakos, Mlolongo; Kajiado, Ongata Rongai) · 006 Nairobi, Kiambu · 009 Kiambu · 010 Murang'a, Kiambu, Machakos (also Embu, Kindaruma) · 011 Kajiado |
| 1 | 101 Nyeri · 102 Murang'a (also Kirinyaga, Sagana) · 103 Kirinyaga · 104 Laikipia, Meru (Timau) |
| 2 | 201 Nakuru, Baringo (Eldama Ravine, Mogotio) · 202 Kericho · 203 Nyandarua, Laikipia · 204 Bomet · 205 Narok · 206 Samburu |
| 3 | 301 Uasin Gishu, Elgeyo-Marakwet · 302 Trans Nzoia, Uasin Gishu (also Elgeyo-Marakwet, Kapcherop; Bungoma, Tongaren) · 303 Nandi · 304 Baringo · 305 Turkana · 306 West Pokot · 307 Elgeyo-Marakwet |
| 4 | 401 Kisumu (also Siaya, Akala) · 402 Kisii, Homa Bay (Oyugis) (also Nyamira, Keroka; Migori, Uriri) · 403 Homa Bay · 404 Migori · 405 Nyamira (also Kisii, Magena) · 406 Siaya · 407 Narok (Kilgoris) |
| 5 | 501 Kakamega · 502 Bungoma, Kakamega (Lumakanda) (also Busia, Amagoro) · 503 Vihiga · 504 Busia |
| 6 | 601 Embu · 602 Meru, Tharaka-Nithi · 603 Isiolo, Samburu (Archer's Post) · 604 Tharaka-Nithi (also Meru, Igoji) · 605, 607 Marsabit · 606 Meru |
| 7 | 701 Garissa, Tana River (Hola) · 702 Wajir · 703 Mandera |
| 8 | 801 Mombasa, Kilifi (also Kwale, Samburu town) · 802 Kilifi, Tana River (Garsen) · 803 Taita Taveta · 804 Kwale · 805 Lamu |
| 9 | 901 Machakos, Makueni · 902 Kitui (also Embu, Kyeni) · 903 Makueni · 904 Kitui |

57 codes, 76 main pairs, 14 "also"; 41 codes have one main county, and 27 counties have one code.

**Two first digits** (main codes): Laikipia 104 / 203, Narok 205 / 407, Baringo 304 / 201, Murang'a 102 / 010, Machakos 901 / 002 and 010, Tana River 701 /
802, Meru 602 and 606 / 104, Samburu 206 / 603. The same eight as in the first count; the codes-only set needs no special case for them.

**Corrections to Posta's county field**, by place name against its map point and GeoNames (**M**): Mutomo is in Kitui, not
Embu; Mogogosiek Bomet, not Kericho; Kinamba Laikipia, not Nakuru; Nyaramba Nyamira, not Kisii; Mago and Banja Vihiga, not Kakamega; Ikuu
Tharaka-Nithi, not Meru; Mitunguu Meru, not Tharaka-Nithi; Kabarak Nakuru, not Baringo (from memory, **L**; it changes no pair); Mbagathi Nairobi, not Kajiado; Maseno Kisumu, not
Vihiga. For offices with two counties in the field: Kiminini Trans Nzoia, Mazeras Kilifi, Gituamba Murang'a, Ndithini Machakos (the
weakest: without it Machakos is only "also" for 010).
Kiptagich 30402 is left out (Nakuru by Posta, Baringo by GeoNames). Archer's Post 60302 is not in Posta's directory; the other two lists have it.

Never place a postcode by its map point: many of Posta's are a namesake or a default in Nairobi (Mandera, Maua, Makindu).

**Landlines** (libphonenumber, 27 codes): one code covers up to four counties (046 = Garissa, Wajir, Mandera and Hola), and
signs mostly show mobiles (**L**). Postcodes do the same job better: no landline set.

## 5. Name beginnings (`placeNames.json`, 2026-12-31)

Rules and wording: `docs/specs/name-patterns.md`. Counted with `npm run names:count -- kenya`: 6,612 GeoNames populated places put in
the 47 counties by our outline. **H** for the counts, but they are small: 64 to 198 names per pattern.

| Beginning | Names | In its area | Per 1,000 places, in / out | Origin (source, confidence) |
|---|---|---|---|---|
| Kap-, Kip-, Chep- | 198 | 81 % Nandi, Kericho, Bomet, Baringo, Uasin Gishu, Elgeyo-Marakwet, West Pokot | 209 / 6.5 | Kap-: homestead, "the place of" ([Paukwa](https://www.paukwa.or.ke/story-series/mijiyetu/10-towns-in-kenyas-north-rift-region-with-unique-names/)), M; Kip-, Chep- also begin men's and women's names ([Wikipedia](https://en.wikipedia.org/wiki/Kalenjin_name)), M |
| Git-, Gat- | 185 | 87 % Kiambu, Murang'a, Nyeri, Kirinyaga, Embu | 130 / 4.5 | Prefixes kĩ- (class 7) and ka- (class 12); k becomes g before t, k, c, th: Dahl's law ([Gĩkũyũ sketch grammar](https://www.ruf.rice.edu/~reng/kik/sketch.pdf) §1.5.1), H |
| Ky-, Kith- | 78 | 86 % Machakos, Makueni, Kitui | 79 / 1.9 | Kamba keeps kĩ- before th: kĩthĩo ([Peace Corps manual](https://www.livelingua.com/peace-corps/Kikamba/Kikamba%20manual.pdf)), M; a vowel becomes a glide before a vowel ([Odden's Kamba example](https://almerja.com/more.php?PageSpeed=noscript&idm=170582)), so kĩ- gives ky-: our inference, M |
| Nya- | 196 | 81 % Kisii, Nyamira, Homa Bay, Migori, Siaya, Kisumu | 138 / 6.9 | Gusii: Nyamache, full of water; Nyabioto, many frogs ([Ekegusii place names](https://distantreader.org/stacks/journals-ojs/lc/lc-31253.pdf)), M. Luo names: no meaning claimed |
| Ol- | 64 | 78 % Kajiado, Narok, Laikipia, Nyandarua | 145 / 2.2 | Masculine prefix of Maasai nouns, ol-doinyo, mountain ([Payne, Maa morphology](https://pages.uoregon.edu/dlpayne/maasai/mamorph.htm)), H |
| Mwa- | 68 | 72 % Kwale, Kilifi, Mombasa, Taita Taveta | 76 / 3.2 | Taita personal names: "child of" ([a blog on Taita names](https://chawah.substack.com/p/sound-lineage-and-belonging)), L to M. No source for the Mijikenda names of Kwale and Kilifi, so the text claims Taita only |

**Below 80 %** (allowed with an origin and named outliers): Ol- and Mwa-. Mwa- has the weakest origin of the six. Ol- leans on repeats: GeoNames
lists Ol Kalou eight times, mostly settlement schemes; counted once it is 75 %.
**Parts alone:** Ky- 98 % of 51, but Kith- only 63 % of 27 (Meru has 6); Kip- 75 % of 52; Kap- 81 %, Chep- 89 %, Git- 83 %, Gat- 91 %. Kith- stays
in the approved pair, with Meru named on the card.
**Second count, OpenStreetMap** (9,732 named places, 2026-12-31; compared only, nothing copied): the raw shares are far lower (Kap-/Kip-/Chep- 20 %, Git-/Gat-
15 %, Ol- 45 %, Nya- 55 %, Mwa- 63 %, Ky-/Kith- 87 %), because 3,414 of its places are in Nakuru county alone. Per 1,000 places, each beginning is still 5 to
180 times commoner in its area than outside. What it does show: **Nakuru mixes** Kap- (287 of the three) with Git-/Gat- (78), which GeoNames, with some 160 places
there, hides. The tip says so.
**Outliers in the tip or on the cards:** Mount Elgon (Bungoma) and Trans Nzoia, where Kap- and Chep- are as common as in the area (not added: the area is the one approved);
Kipini; Kith- in Meru; Nyahururu and Nyandarua; Olenguruone; Ol Donyo Sabuk; Mwala.
**Area → name part:** no county is in two patterns, so every question has four options and one right answer (checked by script).
**Towns:** 65 examples, 18 for practice only; GeoNames coordinates, each checked to lie in its pattern's counties. 35 also appear in
OpenStreetMap within about 5 km, partly the same source data. Namesakes: Githunguri and Gatundu are the Kiambu towns, Nyamira the county town, Nyandiwa the one on
the lake. Ololulunga is GeoNames' "Olulung'a". Loitokitok is left out: GeoNames has "Oloitokitok", signs mostly not.
**Not checked:** how often each name stands on a covered road; the spelling of the smaller villages on signs (Ol Kimanjoi has no second source).
Sources were read as extracts, not in full.

## 6. Visual cues: a brief of their own

Candidates: coconut palms and pale block walls (coast), red brick (west), stick fences (Narok), light orange sand
(Kitui), sugar cane (along the C34), tea (Kericho and Nandi, **L**), bright red-orange earth (the B9, north-east). All but tea are Plonk It alone: **M**.
The test needs four H cues in three or more areas; none is H yet. Commons has 115 files under "Tea plantations in Kenya" and
over 440 under "Roads in Kenya", so photos are likely. Verdict: **probably Build, as PR 3**, after second sources are found.

## 7. Outline, cities, flag

- **Natural Earth can't be used:** its admin-1 still has the eight provinces. **H**
- Two sources have the 47 counties; both were tested against the county towns and all 5,000+ GeoNames towns:

| Source | Licence | Result |
|---|---|---|
| **OCHA COD-AB** (IEBC boundaries), updated 2026-12-18 | CC BY-IGO: approved by the owner 2026-12-29 | Nanyuki 0.2 km inside Nyeri; Busia 1.4 km outside Kenya; Bura (6,496 people) in Tana River where GeoNames has Garissa, not settled which is right |
| geoBoundaries gbOpen ADM1 | "Public Domain" by its API; the source page is behind a sign-in, so it can't be checked | Litein 10.8 km off; Nyahururu, Moyale and Sultan Hamud wrong by under 1 km; finer coast |

- COD-AB wins mainly because its source and licence can be checked. HDX notes it is not an official national layer, though endorsed for
  operational use.
- Build from COD-AB: 47 units, 122 KB, all 14 check points pass. Looked at: shapes right. Mombasa is the
  one very small county, then Vihiga; every county was tapped at 390 px
  (2026-12-29): all answer, 20 on the second tap after a zoom; most of Lamu lies under the zoom buttons. The check found a rounding fault
  in the touch targets (Kisii answered Nyamira), fixed in `services/trainer/hitArea.ts`.
- The source keeps the disputed **Ilemi Triangle** apart. The build leaves it out: no coverage, disputed with South Sudan.
- County areas include their part of Lake Victoria and Lake Turkana, as Google Maps draws them.
- **Cities:** all 47 county towns, then towns on covered roads. GeoNames, CC BY 4.0. Nanyuki and Busia keep their real county.
  Rumuruti is Laikipia's seat in GeoNames and Wikipedia; Kathwana is Tharaka-Nithi's.
  Namanga isn't a populated place in GeoNames: placed from Wikipedia (approximate). Lokichoggio, Loitokitok, Archer's Post and Murang'a
  use their common spelling, not GeoNames'. The two Karuris, Awendos and Githunguris in GeoNames are duplicates: left out.
- **Flag:** flag-icons 7.6.0 `4x3/ke.svg` (MIT), whitespace removed only, 2026-12-29.
- **Locator:** an East Africa frame. **Words:** counties are «акругі» / «округа» (the word of Russian Wikipedia).
- **Maps:** the official Kenya map and "A Balanced Kenya" (recommended by Plonk It); the guide map and three on counties, regions and postcodes
  (`docs/specs/training-maps.md` §5).

## 8. Country meta: proposed items

| # | Item | Category | Shared with | Conf. | Photo |
|---|---|---|---|---|---|
| 1 | Yellow centre line, white edge lines: join the existing `pe-yellow-centre-line` | markings | Peru, Ecuador, Guatemala, Brazil, Thailand | M: Plonk It (edges always solid); one photo shows the yellow line but dashed edges | `A Port Victoria Street.jpg` (CC BY-SA 4.0) |
| 2 | Concrete or wooden pole with an L-shaped crossbar | poles | None in the trainer (Ghana outside it) | M: Plonk It | `A Port Victoria Street.jpg` (CC BY-SA 4.0), `A104 in Nairobi 2017.jpg` (CC BY 2.0) |
| 3 | Green direction sign, white border and text, road number in white or yellow | signs | To compare: Brazil and others also use green | M: Plonk It; one Commons photo agrees | The Nanyuki-Rumuruti one shows place names: needs another |
| — | White "DANGER / HATARI" plate, red print, on poles: **wanted, not proposed** | poles | Tanzania not checked | M: Plonk It | Only a close-up with readable text; perhaps too small for a still frame |

Recommended: **1 and 2**, and 3 only if the comparison shows it differs. The yellow-line item is already H and quizzed, so Kenya goes in
its `also` until a second source confirms it, and the item's text gains Kenya. Item 2 is Learn-only. `validate:data` will therefore
warn "little listed yet" for Kenya, with a backlog entry for what is missing.

Built (2026-12-29): item 1 as `also`, item 2 as `ke-pole`. Update 2026-12-30: item 1 moved to `core` (Road Design Manual part 5b, `data/world/RESEARCH.md` batch 3). The "L" is the profile of the steel bar, which is level on two braces, not a bar
set off to one side. For item 1, Commons photos of the A2 in Samburu, the Narok–Mai Mahiu road and the Nairobi–Nakuru highway show the
yellow centre line with solid white edges: evidence for moving Kenya to `core`, which needs the owner's word.

Left out: snorkel, follow car and roof rack (recording meta); plates (parked); Safaricom shops and minibuses (not road furniture).

## 9. Delivery split

| # | PR | Sets | Depends on | Size |
|---|---|---|---|---|
| 1 | Add Kenya | `dep`, `city`, Area filter, Country meta, tips for every deferred signal | The owner's approval | M |
| 2 | Kenya: postcodes | `tel` with exact three-digit codes, no zones | Engine mode of `docs/specs/codes-only.md`, shared with Slovakia | M, built 2026-12-29 |
| 3 | Kenya: visual cues | `vis` | Its own brief and owner gate | M–L |

## 10. Decisions (owner, 2026-12-29: all four approved as recommended)

1. **County outlines from OCHA COD-AB under CC BY-IGO** (§7): a new exception in `docs/licensing.md`, like Indonesia's. The alternative needs
   no exception, but misplaces one town badly and three slightly, and its public-domain claim can't be checked. Recommended: approve COD-AB.
2. **Postcodes in a second PR** (§4), with a tip until then. Recommended: yes.
3. **Seven study groups as an Area filter** (§3), not the former provinces. Recommended: yes.
4. **Country meta items 1 and 2** (§8), not quizzed for Kenya until second sources are found; Kenya starts with the "little listed yet" warning. Recommended: yes.

PR 2's four decisions (approved 2026-12-29): `docs/specs/codes-only.md`.

## 11. Sources and licences

| Source | Used for | Licence | Checked |
|---|---|---|---|
| [OCHA COD-AB Kenya, HDX](https://data.humdata.org/dataset/cod-ab-ken) | County outlines | CC BY-IGO, approved 2026-12-29 | 2026-12-29 |
| [geoBoundaries API, KEN ADM1](https://www.geoboundaries.org/api/current/gbOpen/KEN/ADM1/) | Comparison only | Public domain (its claim) | 2026-12-29 |
| Natural Earth 1:10m admin-1 | Checked, not used for units; later locator and relief | Public domain | 2026-12-29 |
| GeoNames `KE.zip`, places and postcodes | Towns, name counts, postcodes | CC BY 4.0: credit in every copy | 2026-12-29 |
| [Posta Kenya, post offices](https://posta.co.ke/post-offices/) | Postcodes and their counties (primary; the data behind the page's map) | Facts only | 2026-12-29 |
| [kenyans.co.ke postcode list](https://www.kenyans.co.ke/news/38212-postal-codes-list-all-postal-codes-kenya) | Second postcode list | Facts only | 2026-12-29 |
| libphonenumber `geocoding/en/254.txt` | Landline codes (not bundled) | Apache 2.0 | 2026-12-29 |
| en Wikipedia: Counties of, Telephone numbers in, Vehicle registration plates of Kenya | Facts only | CC BY-SA, nothing copied | 2026-12-29 |
| [Plonk It, Kenya](https://www.plonkit.net/kenya) | Facts only | Nothing copied | 2026-12-29 |
| [AARoads, A8 (Kenya)](https://wiki.aaroads.com/wiki/A8_(Kenya)) | Road renumbering | Facts only (read as a search summary) | 2026-12-29 |
| Google Maps | Glance at what the guess map draws | Nothing copied | 2026-12-29 |
| Wikimedia Commons | Photo candidates; the two pole photos checked with `npm run photo` | Per file | 2026-12-29 |
