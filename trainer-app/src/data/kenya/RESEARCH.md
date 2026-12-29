# Kenya — country brief and data notes

**Status:** proposed 2026-12-29; reviewed by a fresh-context `geoguessr-pro` the same day, fixes applied; approved by the owner
2026-12-29 (§10, all four as recommended). PR 1 "Add Kenya" built 2026-12-29; PRs 2 and 3 open (§9).

Confidence: **H** = counted or read from a primary dataset, seen directly, or two independent sources that
agree; **M** = one secondary source; **L** = memory or community meta, unverified.

Reached while compiling (2026-12-29): Plonk It and Google Maps (browser), OCHA COD-AB, geoBoundaries, Natural Earth, GeoNames
(places and postcodes), the Posta Kenya post-office directory (its 105 listed offices), libphonenumber, en Wikipedia, Commons.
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
| 2 | Postcode in the address: "P.O. Box 123-**201**00" | One county, or a part of it | Tip now, set in PR 2 (§4) | H (codes), M (how often seen) |
| 3 | Town name, often right after the P.O. Box | Tens of km | `city` | M (Plonk It) |
| 4 | Landscape: flat dry east and north, green farmed west, coconut palms on the coast | Broad | Relief, tips; `vis` later (§6) | M (Plonk It) |
| 5 | Houses: red brick in the west and east of Nairobi; pale blocks with thick mortar on the coast; mud and sticks in both | Broad | Tip | M (Plonk It) |
| 6 | Place-name beginnings: Kap-/Kip-/Chep-, Gi-, Nya-, Mwa- | A group of counties | Tip (engine gap: prefixes, §5) | H (counts) |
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
| Postcodes | **Deferred to PR 2** (§4) | Probably the best code clue in the country, but the engine can't ask it correctly yet |
| `vis` | **Deferred to PR 3**, its own brief first (§6) | Promising; the photos and second sources are a research load of their own |
| Grouping | **Area filter only**: seven study groups, names ours (below) | Each group shares landscape and mostly its postcode digits. Rejected: the eight former provinces, because Rift Valley and Eastern each mix dry north with farmed south |
| `riv` | **Skip** | Fails the rivers test: town names don't carry the river. The Tana gets one tip line |
| `nom` | **Skip** (§5) | The signal is at the start of names; the engine asks endings |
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

Five digits. The first is a broad zone; the first three point to a head office and usually one county.
Counted by placing GeoNames' 890 postcodes in the county polygons, then compared with Posta Kenya's directory: the county and three-digit
pairs on its page agree, apart from boundary offices. GeoNames' positions are partly rough (Timau
carries Nanyuki's), so strays were checked by town name, and PR 2 must assign codes by town. **H** for the codes shown; the list of
minor codes may not be complete.

| First digit | Counties |
|---|---|
| 0 | Nairobi 001–008, Kiambu 002 009 010, Kajiado 002 005 011, Machakos (Athi River) 002 005, southern Murang'a 010 |
| 1 | Nyeri 101, Murang'a 102, Kirinyaga 103, Laikipia 104, Meru (Timau) 104 |
| 2 | Nakuru 201, Kericho 202, Nyandarua 203, Bomet 204, Narok 205, Samburu 206, western Laikipia 203, southern Baringo 201 |
| 3 | Uasin Gishu 301, Elgeyo-Marakwet 301 307, Trans Nzoia 302, Nandi 303, Baringo 304, Turkana 305, West Pokot 306 |
| 4 | Kisumu 401, Kisii 402, Homa Bay 403, Migori 404, Nyamira 405, Siaya 406, western Narok 407 |
| 5 | Kakamega 501, Bungoma 502, Vihiga 503, Busia 504 |
| 6 | Embu 601, Meru 602 606, Isiolo 603, Tharaka-Nithi 602 604, Marsabit 605 607, Samburu (Archer's Post) 603 |
| 7 | Garissa and Tana River (Hola) 701, Wajir 702, Mandera 703 |
| 8 | Mombasa and Kilifi 801, Kilifi and Tana River (Garsen) 802, Taita Taveta 803, Kwale 804, Lamu 805 |
| 9 | Machakos and Makueni 901, Kitui 902 904, Makueni 903 |

**Why it waits.** The phone set gives each unit exactly one zone. At least eight counties have two first digits, confirmed by two lists
(GeoNames; kenyans.co.ke):

| County | First zone | Second zone |
|---|---|---|
| Laikipia | 1: Nanyuki 10400 | 2: Rumuruti 20321, Nyahururu 20300 |
| Narok | 2: Narok 20500 | 4: Kilgoris 40700 |
| Baringo | 3: Kabarnet 30400 | 2: Eldama Ravine 20103 |
| Murang'a | 1: Murang'a 10200 | 0: the south, by Thika (010…) |
| Machakos | 9: Machakos 90100 | 0: Athi River 00204 |
| Tana River | 7: Hola 70101 | 8: Garsen 80201 |
| Meru | 6: Meru 60200 | 1: Timau 10406 |
| Samburu | 2: Maralal 20600 | 6: Archer's Post 60302 |

Possible, not proven: Nandi (Chemase 40143) and Kirinyaga (Mururi 60120).

One zone each would teach a wrong answer. The set also says "Landlines start with" in every language. PR 2 therefore needs
the **codes-only** set the backlog already plans for Slovakia and the United States (exact codes, no zones), and wording a country can
choose (phone code or postcode). Until then the `dep` tip gives the ten first digits as areas, not counties, and says border towns differ.

**Landlines** (libphonenumber, 27 codes): one code covers up to four counties (046 = Garissa, Wajir, Mandera and Hola), and
signs mostly show mobiles (**L**). Postcodes do the same job better: no landline set.

## 5. Place-name beginnings (why no `nom`)

GeoNames populated places by county. **H** (counted 2026-12-29)

| Beginning | Places | Where |
|---|---|---|
| Kap- | 100 | Nandi 20 %, Kericho 18, Elgeyo-Marakwet 14, Baringo 13, Bomet 7 |
| Kip- | 53 | Bomet 15 %, Nandi 13, Baringo 11, Uasin Gishu 11 |
| Chep- | 47 | Nandi 23 %, Kericho 17, West Pokot 17, Uasin Gishu 13 |
| Gi- | 154 | Kiambu 28 %, Murang'a 24, Nyeri 16 |
| Nya- | 199 | Kisii 24 %, Siaya 14, Homa Bay 12, Nyamira 12, Migori 10 |
| Mwa- | 70 | Kwale 33 %, Kilifi 19, Taita Taveta 13 |

Sharp enough for a tip: Kap-/Kip-/Chep- is the western Rift Valley, Gi- the highlands north of Nairobi, Nya- the south-west, Mwa- the
south coast. Kenya joins the backlog's list for the prefix kind.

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

Built (2026-12-29): item 1 as `also`, item 2 as `ke-pole`. The "L" is the profile of the steel bar, which is level on two braces, not a bar
set off to one side. For item 1, Commons photos of the A2 in Samburu, the Narok–Mai Mahiu road and the Nairobi–Nakuru highway show the
yellow centre line with solid white edges: evidence for moving Kenya to `core`, which needs the owner's word.

Left out: snorkel, follow car and roof rack (recording meta); plates (parked); Safaricom shops and minibuses (not road furniture).

## 9. Delivery split

| # | PR | Sets | Depends on | Size |
|---|---|---|---|---|
| 1 | Add Kenya | `dep`, `city`, Area filter, Country meta, tips for every deferred signal | The owner's approval | M |
| 2 | Kenya: postcodes | Postcode zones and exact codes | Engine: codes-only set (shared with Slovakia and the United States), wording per country; spec first | M |
| 3 | Kenya: visual cues | `vis` | Its own brief and owner gate | M–L |

## 10. Decisions (owner, 2026-12-29: all four approved as recommended)

1. **County outlines from OCHA COD-AB under CC BY-IGO** (§7): a new exception in `docs/licensing.md`, like Indonesia's. The alternative needs
   no exception, but misplaces one town badly and three slightly, and its public-domain claim can't be checked. Recommended: approve COD-AB.
2. **Postcodes in a second PR** (§4), with a tip until then. Recommended: yes.
3. **Seven study groups as an Area filter** (§3), not the former provinces. Recommended: yes.
4. **Country meta items 1 and 2** (§8), not quizzed for Kenya until second sources are found; Kenya starts with the "little listed yet" warning. Recommended: yes.

## 11. Sources and licences

| Source | Used for | Licence | Checked |
|---|---|---|---|
| [OCHA COD-AB Kenya, HDX](https://data.humdata.org/dataset/cod-ab-ken) | County outlines | CC BY-IGO, approved 2026-12-29 | 2026-12-29 |
| [geoBoundaries API, KEN ADM1](https://www.geoboundaries.org/api/current/gbOpen/KEN/ADM1/) | Comparison only | Public domain (its claim) | 2026-12-29 |
| Natural Earth 1:10m admin-1 | Checked, not used for units; later locator and relief | Public domain | 2026-12-29 |
| GeoNames `KE.zip`, places and postcodes | Towns, name counts, postcodes | CC BY 4.0: credit in every copy | 2026-12-29 |
| [Posta Kenya, post offices](https://posta.co.ke/post-offices/) | Postcode check (primary) | Facts only | 2026-12-29 |
| [kenyans.co.ke postcode list](https://www.kenyans.co.ke/news/38212-postal-codes-list-all-postal-codes-kenya) | Second postcode list | Facts only | 2026-12-29 |
| libphonenumber `geocoding/en/254.txt` | Landline codes (not bundled) | Apache 2.0 | 2026-12-29 |
| en Wikipedia: Counties of, Telephone numbers in, Vehicle registration plates of Kenya | Facts only | CC BY-SA, nothing copied | 2026-12-29 |
| [Plonk It, Kenya](https://www.plonkit.net/kenya) | Facts only | Nothing copied | 2026-12-29 |
| [AARoads, A8 (Kenya)](https://wiki.aaroads.com/wiki/A8_(Kenya)) | Road renumbering | Facts only (read as a search summary) | 2026-12-29 |
| Google Maps | Glance at what the guess map draws | Nothing copied | 2026-12-29 |
| Wikimedia Commons | Photo candidates; the two pole photos checked with `npm run photo` | Per file | 2026-12-29 |
