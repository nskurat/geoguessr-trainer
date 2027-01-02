# Bangladesh: country brief and data notes

**Status:** approved (owner, 2026-12-31), after a fresh-context `geoguessr-pro` review the same day. PR 1 built 2027-01-01
(§12: what the build decided and found); PR 2, reading district names, the same day (`docs/specs/sign-names.md`).

Confidence: **H** = counted or read from a primary dataset, seen directly, or two independent sources that
agree; **M** = one secondary source, or several that may share an origin; **L** = memory or inference, unverified.

Reached while compiling (2026-12-31): Plonk It and Google Maps (browser), three community documents Plonk It links (read for facts,
nothing copied), OCHA COD-AB, geoBoundaries, Natural Earth, GeoNames (places and postcodes), libphonenumber, the Bangladesh Road Transport
Authority's Traffic Signs Manual volume 1 (2000), en Wikipedia, Commons.
**Not reached:** Traffic Signs Manual volume 2 (mounting posts), RMRG's region-guessing guide (linked by Plonk It), half of radu's document, the Roads and Highways Department's own copy of volume 1 (no answer; read
from a local-government copy). **Not done:** no Street View panorama was opened, so how often a clue is seen rests on the guides.

## 1. Coverage and guess map

- 98.4 % Generation 4, 0.6 % Generation 3, 1 % low-quality camera (the chart at the top of Plonk It's page, a picture, not in its text).
  The low-quality part is in and around Dhaka. **M** (Plonk It)
- Every division has Generation 4 coverage. Coverage per district was not checked. **M**
- **Guess map:** Google Maps labels towns in Latin **and** Bengali script, with the post-2018 spellings (Chattogram, Cumilla, Bogura,
  Jashore, Barishal). It draws the **divisions** as thin dotted lines, without names at zoom 8–10, and does **not** draw district borders.
  It shows N, R and Z road numbers. **H** (seen 2026-12-31, zooms 8, 9 and 10)
- So the clue and the guess differ: signs name the **district**, the map draws the **division** and labels the **town**. District and seat
  share one name almost everywhere, which is the bridge.
- **Reform watch:** two more divisions, Cumilla and Faridpur, have been recommended since December 2024 and announced politically; no notice
  creating them was found on 2026-12-31. The same report moves
  Tangail and Kishoreganj to Mymensingh. All of it moves whole districts, so only the grouping would change. No `suc`. **M**

## 2. Regional signals, ranked

| # | Signal | Narrows to | In the trainer | Conf. |
|---|---|---|---|---|
| 1 | **District name in Bengali**, the last word of an address on shop signs, posters and banners | One district of 64 | `dep` with the Bengali name on the card; reading it as a question: PR 2 (§4) | M (two community guides) |
| 2 | Town (upazila) name just before it | Tens of km | `city` | M (same) |
| 3 | Route signs on national highways: Bangla above English, white on green | A town, readable in Latin | `city` | H (sign manual) for the design, L for how often |
| 4 | Tin roofs: a hip meeting in a point (west) or a small triangle under the ridge (east) | Point: Khulna, Rajshahi, most of Dhaka. Triangle: Sylhet, Mymensingh, northern Dhaka. Mixed: Rangpur, Chattogram, Barishal | Tip, then `vis` (§6) | M (Plonk It and two documents, probably not independent) |
| 5 | Hills: forested in the south-east, a ridge on the horizon in the north-east; the rest is flat | A few districts | Relief, tip, then `vis` | H for the relief |
| 6 | Tea, eucalyptus, casuarina on the coast, open wetland | A few districts | Tip, then `vis` | M |
| 7 | National road number, N1 to N8 and branches: the first digit follows the trunk road | A side of the country | Tip (§5) | H for the pattern, L for how often |
| 8 | Postcode (first two digits) and old landline code | One district | **No** (§5) | H for the codes, L for how often |
| 9 | Plate: city name in Bengali | — | **No**: blurred | M |

**Myths and pitfalls**
- **Bengali script alone is not Bangladesh:** West Bengal and Tripura use it too. §8 lists what separates them.
- **A village name proves nothing.** GeoNames has 118 places called Durgapur in 40 districts and 92 called Lakshmipur in 40. Read the last
  word of the address, not the first. **H** (counted)
- **Town names repeat too:** Kaliganj is an upazila in four districts; Durgapur, Shibganj, Daulatpur, Sreepur, Companiganj, Lohagara, Kachua
  and Pirganj in two each. **H** (COD-AB)
- **The district is sometimes missing** from an address; in a seat town the upazila may be left out instead. **M** (community guide)
- **Twin names:** Sherpur is a district, and also a town in Bogura; Nawabganj near Dhaka is not Chapai Nawabganj.
- **Not reshoot-proof, so left out:** copyright year, camera and car, smoky haze, blossom, and the rice stage, although guides lean on them.
  Canola and jute depend on the month of shooting and are left out for the same reason.
- Mobile numbers (01…) carry the operator, not a region. **M** (Wikipedia)

## 3. Study sets

| Set | Decision | Why |
|---|---|---|
| `dep` | **Enable**: 64 districts, seat on the card, ISO codes hidden | The unit addresses name. Divisions never appear in addresses (**M**, community guide) |
| `reg` | **Enable**: the 8 divisions, also the Area filter | The guess map draws their borders, and every regional clue in the guides is given by division. This passes the "visible on one of the two maps" rule that Brazil's regions failed |
| `city` | **Enable**: about 100 places: the 64 seats and about 40 upazila towns on main roads | The map labels towns. The seats repeat `dep`; the extra towns are what it can't teach, so there are more than usual and the main-road ones go in tier 1 (Saidpur, Sreemangal, Bhairab, Benapole, Mongla, Teknaf…) |
| Reading Bengali | **PR 2**, new question kind, spec first (§4) | The top clue; no set asks it today |
| `vis` | **PR 3**, own brief and gate (§6) | Promising, but second sources and photos are a research load |
| `tel` | **Skip**, one tip line (§5; owner question 5) | The codes fit the districts; no source shows that players see them |
| `nom` | **Skip for now**, one tip line (§5) | Five endings pass the count, but signs write them in Bengali and the engine asks them in Latin: reconsider with PR 2 |
| `riv` | **Skip**, one tip line | Fails the rivers test: names don't carry the river and the plains look alike. The big rivers divide the divisions, which Learn's map can say in a tip |
| `land` | **Skip** | Almost all one plain; relief and tips cover the hills |
| `scr` | **Skip** | One script in the whole country |
| `suc` | Not applicable | No reform in force |

**Divisions or districts?** Both. Districts are the answer an address gives; divisions are what players guess from landscape and roofs.
Districts are large enough for a phone: the smallest, Narayanganj, Jhalokati and Meherpur, are about 24 units across on a map 441 units
wide, so about 20 px at 390 px. `npm run smoke:tap` must confirm it in the build. **H** for the size, unverified for the tap.

## 4. Reading Bengali

- **Now, without engine work (PR 1):** each district card shows its Bengali name, as Thailand's cards do in Thai (`plate` with the label
  "In Bengali"). The city tip explains the address order: local place, upazila, district. The `dep` tip teaches a few recurring endings:
  -পুর (-pur), -গঞ্জ (-ganj), বাজার (bazar), সদর (sadar, the district's own town). In this PR: check that phones draw the Bengali letters, and
  that the card marks the text as Bengali (`InfoCard` prints `plate` without a `lang` attribute today).
- **PR 2, a question kind in `dep`:** "Sign → map" shows কুষ্টিয়া and the player clicks Kushtia; "Map → sign" rings a district and offers
  four Bengali names. It needs a spec (`docs/specs/`), a field of its own rather than `plate`, distractors that look alike (the many -পুর
  and -গঞ্জ names). Thailand could use it later.
- Rejected: one `scr` item per district. That set teaches which script is written where, its rules forbid place names, and Bangladesh has one script.
- The 64 Bengali names are read from en Wikipedia's ISO 3166-2:BD table. Before they ship each needs a second source (the district's own
  portal or Bengali Wikipedia). **M** until then.

**Spelling:** the government changed five English spellings in April 2018: Chattogram, Cumilla, Barishal, Jashore, Bogura (**H**, press and
Google Maps). They are used as names, and the old ones, still on older signs, go in the tip. Four names vary between sources (Chapai Nawabganj /
Chapainababganj, Jhalokati / Jhalakathi, Netrokona / Netrakona, Khagrachhari / Khagrachari): the build takes the district portal's form.

## 5. Codes, roads and name endings: why only tips

- **Landlines:** 0 plus two or three digits, one main code per district outside Dhaka's 02 (libphonenumber from the ITU plan, and Wikipedia).
  They fit the districts, unlike Poland's or India's. But the operator has been moving numbers to a new plan under 02 with five zones
  (Wikipedia, **M**), so the old codes are going stale. Barguna shares 0448 in libphonenumber and is missing from
  Wikipedia; Gopalganj is 0668 in one and 02 in the other. No guide mentions a
  landline, as far as read (radu's document: four of its eight tabs).
- **Postcodes:** four digits, and the first two give exactly one district; Dhaka, Chattogram, Rajshahi and Khulna have several pairs.
  Wikipedia's list and GeoNames' 1,349 rows agree, except 6 stray rows. **H**. The reason to skip is
  missing evidence: no guide read mentions postcodes, while for Kenya Plonk It did. The case for them: "Cumilla-3500" helps a player who can't read
  the name but knows ten digits, and a codes-only set is cheap. Question 5 in §10; a look at about 20 panoramas would also settle it.
- **Roads:** numbers branch from the trunk: N1 Dhaka–Chattogram–Teknaf, N2 Sylhet, N3 Mymensingh, N4 Tangail–Jamalpur, N5 the north-west,
  N6 Rajshahi, N7 Khulna, N8 Barishal; branches begin with the same digit (N102, R140). **H** (Wikipedia's route list, and the numbers on Google Maps).
  The manual puts only national numbers on route signs, so the tip is about N. Commons shows one more place for them: a round yellow kilometre
  disc with "N8".
- **Name endings**, `npm run names:count` on 48,646 GeoNames places in the draft outline:

| Ending | Inside its best area | Verdict |
|---|---|---|
| -bunia | 98 % of 161, Barishal's south and Khulna's coast | Passes; no towns |
| -pukur | 89 % of 133, Rajshahi and Rangpur divisions | Passes; no towns |
| -kati, -kathi | 85 % of 321, Barishal and the south-west | Passes; no towns |
| -gachh | 85 % of 91, the far north-west | Passes; no towns |
| -chhari, -chari | 89 % of 192, the Hill Tracts, Chattogram, Cox's Bazar | Passes; two towns, and ten upazilas there against one elsewhere (Fulchhari, Gaibandha) |
| -chara added to it | 69 % of 353 | Fails |
| -khali | 63 % of 712, the coast | Fails |
| -danga 51 %, -kandi 49 %, -gaon 26 %, -bari 20 %, -para 7 %, -ganj 6 % | | Fail |

  "Towns" are places with a population of 1,000 or more in GeoNames, which knows few here; hamlet-only patterns are allowed by the rules. GeoNames is
  uneven: 412 places in Sylhet division against 9,231 in Dhaka. So a set would pass `docs/specs/name-patterns.md`. It waits because the signs are in
  Bengali: after PR 2 the same endings could be asked as they are written (-ছড়ি, -পুকুর). Until then one tip line: -chhari is the Hill Tracts, -kati
  and -bunia the south.

## 6. Visual cues: a brief of their own

Candidates that survive a reshoot, all **M** today: pointed hip roofs (Khulna, Rajshahi, most of Dhaka) against roofs with a triangle (Sylhet,
Mymensingh, northern Dhaka); fruit orchards along the Indian border (Rajshahi, Rangpur); two-storey houses with a roof
over each storey (Barishal); timber-framed walls (south of Dhaka, north of Barishal); clay tiles (Khulna's border); forested hills
(Khagrachhari, Rangamati, Bandarban); tea; open wetland, the haor (Sunamganj, Netrakona, Kishoreganj); eucalyptus rows (north); casuarina (the coast).

Against the test: more than four candidates and at least three areas, and they add what an address can't when no sign is in view. Missing: second
sources for the houses and roofs, and road-level photos of them. Commons is good for tea (18 files and three subcategories) and roads, thin for
roofs (17 files, mostly rooftops in towns). One correction already: Commons has tea gardens in Panchagarh, which Plonk It does not list.
Verdict: **probably Build, as PR 3**. The full brief, with second sources and photos, is §13; where the two differ, §13 is right.

## 7. Outline, cities, flag

- **Natural Earth can't be used:** seven divisions (no Mymensingh, split off in 2015) and no districts. **H**
- **OCHA COD-AB** (Bangladesh Bureau of Statistics, reviewed June 2025, published 2026-12-18): 8 divisions, 64 districts, new spellings.
  Licence CC BY-IGO: approved by the owner 2026-12-31, as for Indonesia and Kenya. geoBoundaries' district layer is the same bureau's data
  under the same licence, so it is no way round. Its division layer is CC0 but has no districts.
- **Draft built and looked at:** 64 units, shapes right, 143 KB with `minTriangleArea` 0.15 (276 KB at 0.03, because of the Sundarbans'
  channels). Portrait, 441 × 617: good on a phone. Ids are the ISO 3166-2 numbers, assigned by name.
- **Seats:** 58 of 64 seats found in GeoNames fall inside their own district. The other six are GeoNames faults, not the outline's:
  Gopalganj is misplaced by about 35 km, into Madaripur; the search for Munshiganj, Rajbari, Chuadanga, Meherpur and Kurigram finds only
  namesakes. Their coordinates come from a second source in the build, and every name is looked up for duplicates.
- The border with India after the 2015 exchange of enclaves is as the source draws it; not checked in detail. **L**
- **Flag:** flag-icons `4x3/bd.svg` (MIT). **Locator:** India's South Asia frame.
- **Maps:** the official one, "A Balanced Bangladesh" and Plonk It's own practice map; the others are searched for in the build.

## 8. Country meta, and Bangladesh against India

**What tells it from West Bengal** (tips and Country meta):

| | Bangladesh | West Bengal |
|---|---|---|
| Script on signs | Bengali almost alone; English on route signs | Bengali with much English, Hindi on national signs (**L**) |
| Roadside posts | Rows of posts in red and white bands (**M**) | Not listed for India (**M**, its Plonk It page) |
| Road numbers | N, R, Z | NH, SH (**H**) |
| Plates | Bengali letters and digits (**H**) | WB in Latin letters (**H**) |

Proposed items:

| # | Item | Category | Shared with | Conf. | Photos |
|---|---|---|---|---|---|
| 1 | **New `bd-bollard`:** concrete posts, round or square, painted in red and white bands over their full height, in rows | bollards | None among bollards: Vietnam's is white with only a red top. Near: `vn-red-white-barrier` (parapets, painted post tops) and the red-and-white sign post in `vn-warning-sign` | M: Plonk It ("throughout the whole country") and two Commons photos | `All weather Road, Kishorganj.jpg`, `Beautiful Nature (Nondonpur) in 2022.01.jpg` (both CC BY-SA 4.0) |
| 2 | **Join `in-signpost`:** sign posts in black and white bands | signs | India (core) | M for Bangladesh: Plonk It and Commons photos | `Road sign of union level road in Bangladesh indicating "Mosque ahead".jpg` (CC0), Bengali text on the plate |

- `look` for item 1 must say how it differs from Vietnam: free-standing posts in rows, banded down to the ground, not a parapet or a sign's post. Some rows
  have yellow or orange caps (the Kishoreganj photo).
- **The national standard disagrees with item 1.** The manual's delineator (B56) is white with **black** stripes and a reflector, red on the left side of the road and white on the right. So the red
  and white posts are common practice, not the standard (on local roads they are the standard: §14), and stay M (Learn only) unless a second source turns up. Do not cite the manual for them.
- Item 2 changes an H item that Practice already asks: Bangladesh goes in `also`, so a tap there costs no try, and `look` names it. The photo is a close-up with Bengali text, so it can't come first. Peru's `pe-signpost` has the same
  bands: compare the two texts.
- With no H item of its own, Bangladesh starts as "Little listed yet", as Kenya did, with a backlog entry.
- Left out: green auto-rickshaws (allowed since 2027-01-02: `docs/specs/vehicle-cues.md`) and turquoise plates (parked), tree trunks painted white (also India), kilometre stones
  with a yellow top (close to India's; two photos only), poles (no recognisable design found).

## 9. Delivery split

| # | PR | Sets | Depends on | Size |
|---|---|---|---|---|
| 1 | Add Bangladesh (built 2027-01-01) | `reg`, `dep` with Bengali names on the cards, `city`, Area filter, two Country meta items, tips for every deferred signal | — (approved 2026-12-31) | L |
| 2 | Reading Bengali district names | Two question types in `dep` | `docs/specs/sign-names.md` (approved and built 2027-01-01); PR 1 | M |
| 3 | Bangladesh: visual cues | `vis` | Its own brief and gate (§13, built 2027-01-01); PR 1 | M–L |

PR 2 before PR 3: it drills the stronger clue.

## 10. Owner decisions

All five approved as recommended (owner, 2026-12-31).

1. **District outlines from OCHA COD-AB under CC BY-IGO** (§7), an exception in `docs/licensing.md`: approved. The alternative was no
   districts at all.
2. **Sets of PR 1** (§3): 8 divisions as a set and filter, 64 districts, about 100 towns; no phone codes, postcodes, rivers or name endings: approved.
3. **Bengali names** (§4): on the cards in PR 1, a new question kind in PR 2: approved; PR 2's spec comes back for approval.
4. **Country meta** (§8): the two items, not quizzed for Bangladesh, with the "little listed yet" note: approved.
5. **Postcodes on signs** ("Cumilla-3500", "৩৫০০"): skipped unless players see them. If they turn up, a codes-only
   set like Kenya's is a cheap fourth PR.

Name endings are left out for now and reconsidered with PR 2's spec.

## 11. Sources and licences

| Source | Used for | Licence | Checked |
|---|---|---|---|
| [OCHA COD-AB Bangladesh, HDX](https://data.humdata.org/dataset/cod-ab-bgd) | District outlines | CC BY-IGO: approved by the owner 2026-12-31 | 2026-12-31 |
| [geoBoundaries API, BGD](https://www.geoboundaries.org/api/current/gbOpen/BGD/ADM2/) | Comparison only | ADM2 CC BY 3.0 IGO, ADM1 CC0 | 2026-12-31 |
| Natural Earth 1:10m | Checked, not used for units; later locator and relief | Public domain | 2026-12-31 |
| GeoNames `BD.zip`, places and postcodes | Towns, name counts, postcode check | CC BY 4.0: credit in every copy | 2026-12-31 |
| libphonenumber `geocoding/en/880.txt` | Landline codes (not bundled) | Apache 2.0 | 2026-12-31 |
| [BRTA Traffic Signs Manual, vol. 1, 2000](https://rhd.gov.bd/Documents/ConvDocs/Road%20Sign%20Manual%20Volume-1.pdf) | Route signs, delineator B56 | Facts only | 2026-12-31 |
| en Wikipedia: Districts, Divisions, Telephone numbers, Postal codes, Road signs, List of roads (Bangladesh), ISO 3166-2:BD | Facts only | CC BY-SA, nothing copied | 2026-12-31 |
| [Daily Star on the new divisions](https://www.thedailystar.net/news/bangladesh/news/faridpur-cumilla-divisions-works-3995601) | Reform watch | Facts only (read as a search summary) | 2026-12-31 |
| [bdnews24 on the five spellings](https://bdnews24.com/bangladesh/bangladesh-changes-english-spellings-of-five-districts) | Spellings | Facts only (read as a search summary) | 2026-12-31 |
| [Plonk It, Bangladesh](https://www.plonkit.net/bangladesh), and the community documents by antidotes, radu and gweilowizard it links | Facts only | Nothing copied | 2026-12-31 |
| Google Maps | Glance at what the guess map draws | Nothing copied | 2026-12-31 |
| Wikimedia Commons | Photo candidates, licences checked with `npm run photo` | Per file | 2026-12-31 |
| RMRG, [Guide to Regionguess Bangladesh](https://www.plonkit.net/bangladesh) (linked there) | Visual cues (§13) | Facts only | 2027-01-01 |
| [Banglapedia](https://en.banglapedia.org/): Rural House; Architecture, Rural; Haor; Mango; Salt Industry; Prawn; Coastal Aquaculture; Sal Forest; Physiography | Second source for cues (§13) | Facts only | 2027-01-01 |
| Daily Star: [wooden houses of Munshiganj](https://online-d11.thedailystar.net/supplements/your-property-guru/news/wooden-houses-munshigonj-history-and-pride-4100151), [eucalyptus in the north](https://www.thedailystar.net/news-detail-10752), [casuarinas](https://www.thedailystar.net/node/3948021) | Second source for cues (§13) | Facts only | 2027-01-01 |

## 12. PR 1 as built (2027-01-01)

**Counts:** 8 divisions, 64 districts, 106 towns (the 64 seats and 42 upazila or border towns; 17 in tier 1: Jashore is in tier 2, as its name ran over Benapole's on a phone), 6 training maps, 2 Country
meta items. No phone codes, postcodes, rivers, name endings or visual cues.

**District names**
- *Bengali, second source:* all 64 names were read (Sunamganj's on 2027-01-02) in the page titles of the districts' own portals (`<name>.gov.bd`): 62 match en Wikipedia's
  ISO table, Rangamati's adds "Hill" to the same name, Shariatpur's differs (next line). Wikidata agrees with the portals on all 64. **H**
- *Corrected:* Shariatpur is শরীয়তপুর, as on its portal and in Wikidata; en Wikipedia's ISO table has শরিয়তপুর.
- *Sunamganj:* সুনামগঞ্জ, as in the page title of its portal, read 2027-01-02 at `sunamganj.gov.bd` (the `www` address has an expired certificate). **H**
- *English, four names that vary:* the spelling follows the portal's address: Netrokona, Jhalakathi, Khagrachhari, Chapai Nawabganj (the
  portal writes chapainawabganj; two words as in common use). COD-AB writes Netrakona, Jhalokati and Chapainababganj: `nameOverrides`. **M**
- The letters ড়, ঢ় and য় are stored in Unicode's composed-exclusion (NFC) form, a letter and a dot: PR 2 must compare names after NFC.

**Engine:** the card's name is marked with its language, for fonts and screen readers (PR 2 moved the names to `signName` and `Country.signLang`).

**Towns**
- Coordinates are GeoNames, each compared with COD-AB's own points for the seats of districts and upazilas. All 64 seats lie in their
  district and within about 3 km of the COD-AB point, with these choices: Cox's Bazar takes the COD-AB point (GeoNames' is 3 km inland), Khulna keeps
  GeoNames' city centre (COD-AB's point is 4 km north), Noakhali is Maijdee (GeoNames; COD-AB's point is 5 km south), Gazipur is GeoNames' (COD-AB has only
  two upazila points). Ramgarh and Chauddagram take COD-AB's point: GeoNames has no town there, or one 2 km off.
- The six seats §7 could not find are in GeoNames after all, Gopalganj in its right place: the earlier search took namesakes.
- Benapole, Hili, Tongi, Darshana and Kuakata are not upazilas, so GeoNames alone gives them; Noapara's point is its railway station. **M**
- Left out as ambiguous: Kaliganj (an upazila in four districts), Sherpur in Bogura (also a district), Madhabpur, Durgapur. Left out as too
  close to another dot: Ashuganj (Bhairab), Santahar (Naogaon), Chowmuhani (Noakhali), Birampur (Hili).

**Tips:** the landscape facts have a second guide now, RMRG's (§2 lists it as not reached; read 2027-01-01): tea in three areas, the far
north-west included, the haor, eucalyptus and casuarina. It may share players with the others, so they stay **M**. It is also PR 3's best source for houses
and roofs (wooden frames, clay houses, ridge ends, roof features, each with a map).

**Country meta**
- `bd-bollard` as approved, M; H since 2027-01-02 (§14). RMRG's guide says nothing about posts.
- `in-signpost`: Bangladesh in `also`, and `look` names it. **The approved photo is left out:** Practice shows an item's photos in turn
  (`photoAt`), so a sign in Bengali would be asked with India as the right answer. It can join if Bangladesh ever gets an item of its own.

**Outline:** `minTriangleArea` 0.15, 143 KB, 16 check points. **Flag:** flag-icons 7.10.0 `4x3/bd.svg`, unchanged, 2027-01-01.
**Maps:** found in Plonk It's page and the LearnableMeta catalogue, checked with `maps:check`; `docs/specs/training-maps.md` §5 has the choice.

**Sources added:** the 64 district portals, Wikidata (CC0), [RMRG's Bangladesh guide](https://rmrg.me/bangladesh/) (facts only, nothing copied), LearnableMeta; all
2027-01-01.

## 13. Visual cues (`cues.json`, PR 3)

**Status:** approved by the owner 2027-01-01, built the same day: **14 cues, 11 for Practice, 20 photos** (since 2027-01-02: 15, 13 and 24, §14). What changed against the brief is in "As built" below; where the brief's tables differ, "As built" is right.

### As built (2027-01-01)

- **Practice (11 H):** the brief's list without mango, plus eucalyptus. Eucalyptus moved up because a good photo turned up (A S M Jobaer, Commons); the Daily Star
  piece names Dinajpur, Thakurgaon, Panchagarh, Rangpur, Nilphamari, Joypurhat, Gaibandha, Kurigram and Bogura. Shrimp ponds are in because a better photo did too (Flickr, Water and Food).
- **Learn only (3 M):** mango orchards (sources H, photo weak) and the two roof types (guides only).
- **Casuarinas are a tip line:** no free photo, no Street View spot.
- **Street View was not searched.** Google Maps answered every request with a robot check on 2027-01-01, before one panorama opened. Both roof types got a Commons photo
  instead: the triangle from Tanguar Haor, Sunamganj (coordinates on the file), the point from Ghior, Manikganj (description and coordinates). So **no cue has been checked on a panorama**.
- **Districts of the roof cues are ours**, from the guides' divisions. Triangle, core: Sylhet and Mymensingh divisions; also Kishoreganj, Gazipur, Tangail, Narsingdi (northern Dhaka), Chattogram,
  Kurigram, Gaibandha (Plonk It: "Chittagong, eastern Rangpur"). Point, core: Khulna and Rajshahi divisions and the rest of Dhaka.
- **Photos whose place is not stated:** eucalyptus (rural Bangladesh), mango, shrimp ponds ("South of Bangladesh"), mud house 2 ("northern Bangladesh"). They show the cue, not proof of the district.
- **Rejected:** "Mud house in Naogaon.jpg" (a text sign), "BrahmanBaria Haor.jpg" (open water, no place on the page; Banglapedia's haor list lacks Brahmanbaria), DSC 0309 and DSC 0228 (roof end hidden).
- "Masum-al-Hasan Rocky" is the credit that photographer asks for on Commons (the author field is a paragraph), so `photos:recheck` will report that photo as changed.

### The brief

**Verdict: Build, 15 cues, 11 of them for Practice.** The test (`geoguessr-pro`): eleven cues with an independent second source; they fall into five areas
(south-east hills and coast, north-east, north-west, south-west, centre); they work where no sign is in view, which no other set does; nine of the eleven have
a free photo that shows the cue, the mango and shrimp-pond ones are weak.

Sources: **P** = Plonk It, **R** = RMRG's region guide (not reached for §2–§6, read in full now), **B** = Banglapedia (the national encyclopedia), **W** = en
Wikipedia, **N** = press. P and R are both player guides, so together they count as one source: **H needs B, W or N as well**. The press articles were opened and read on 2027-01-01.

### Practice (H)

| Cue | Category | Core | Also | Sources | Photo |
|---|---|---|---|---|---|
| Forested hills | landscape | Bandarban, Rangamati, Khagrachhari | Chattogram, Cox's Bazar | P, B, W | Good: two hill views (Flickr, CC BY), a road into the hills (Commons) |
| Haor: open wetland to the horizon, a lake in the rains, rice or grass when dry | landscape | Sunamganj, Kishoreganj, Netrokona, Habiganj | Sylhet, Moulvibazar | P, R, B, W | Good: a wet one and a dry one with a track |
| Wall of hills on the northern horizon | landscape | Sunamganj, Netrokona | Sylhet, Sherpur | P, B | Good, but it also shows haor water |
| Tea gardens | plants | Moulvibazar, Habiganj, Sylhet | Chattogram, Panchagarh | P, R, B, W | Good |
| Mango orchards | plants | Chapai Nawabganj, Rajshahi, Naogaon | Dinajpur | P ("fruit orchards"), R, B, W | **Weak:** mango trees beyond a rice field, or a young orchard (Flickr); neither page confirms the place |
| Sal forest: straight trunks along the road | plants | Gazipur, Tangail | Mymensingh, Sherpur, Jamalpur, Dinajpur, Thakurgaon | R, B, W | Good: a road through the forest |
| Mud houses, often two storeys | houses | Naogaon, Rajshahi, Chapai Nawabganj, Bogura | Dinajpur, Pabna, Kushtia, Jashore, Chattogram | R, B | Good: three of one long two-storey house |
| White panels in a dark timber frame, on a raised base | houses | Munshiganj | Dhaka, Narayanganj, Shariatpur, Madaripur, Faridpur | R, N (Munshiganj) | Very good |
| Clay-tile roofs | roofs | Satkhira, Jashore, Jhenaidah, Chuadanga, Meherpur, Kushtia | Khulna, Bogura, Pabna | P, R, B | Fair: small in the picture, and NC |
| Shrimp ponds: water plots between low banks | landscape | Khulna, Satkhira, Bagerhat | Cox's Bazar | R, B | **Weak:** a sunset with a watermark; better ones to look for in the same Flickr album (NC) |
| Salt fields | landscape | Cox's Bazar, anchor Pekua | Chattogram | R, B | Fair: taken from above, but unmistakable |

### Learn only (M)

| Cue | Category | Core (districts to settle in the build) | Why M |
|---|---|---|---|
| Roofs with a small triangle under the ridge | roofs | Sylhet division, Mymensingh division, northern Dhaka | Guides only (P and §11's documents) |
| Hip roofs meeting in a point | roofs | Khulna and Rajshahi divisions, most of Dhaka | Guides only |
| Eucalyptus rows | plants | Dinajpur, Thakurgaon, Panchagarh, Rangpur, Nilphamari | P, R and N agree, so it is H by source, but no free photo found |
| Casuarinas by the sea | plants | Cox's Bazar | P, R and N agree for Cox's Bazar; Noakhali rests on P alone. No free photo found |

These four need a photo or a pinned Street View spot (`docs/specs/street-view-links.md`); one without either becomes a tip line. Eucalyptus and casuarina move to Practice
if a photo turns up. The two roof cues are the pair players lean on most, so they are worth the search.

**Where the districts are ours.** Sources often name a region, not districts: tile roofs ("western Khulna division", "the south-west, bordering India"), the timber frames' `also` list
("southern Dhaka division") and the wall of hills ("northern Sylhet, eastern Mymensingh"). Naogaon and Rajshahi for mud houses follow from R's "Rajshahi division"; B names Bogura,
Dinajpur, Pabna, Kushtia, Jashore and the Chattogram region. B says Bogura, not Naogaon, but the photos are from Naogaon.

### Left out

- **Season:** rice stages, canola, maize, jute, sunflowers, watermelon, tobacco (B agrees on Kushtia, and there is a photo), blossom: they depend on the month of filming (§2).
- **Vehicles:** R's many rickshaw types. Sharp, but one guide only. Vehicles were out of scope until 2027-01-02 (`docs/specs/vehicle-cues.md`).
- **Too small or no photo:** ridge ornaments, gable trims, fences, shutters, dung cakes, haystack shapes. R's best regional details; one tip line at most.
- **Guides only, no photo found:** Barishal's two-tier houses; date palms (W supports Jashore; Flickr has only close-ups of trunks). Backlog.
- **Mangroves:** sourced, but seen mostly from boats, in the shrimp-pond districts. A tip.
- **Stilt houses** (Hill Tracts, B): no guide mentions them on coverage.
- **Rubber:** B gives no districts; it looks like sal forest in a photo.

### Risks

- The wall of hills and the haor share core districts and look alike in the best photo. Use a photo of the hills over dry land, or make it a second photo of the haor cue.
- Salt is made in the dry months; in the rains the same beds are ponds, like shrimp ponds. The text must say so.
- Commons titles name the place; they show only after the answer, as everywhere.
- No panorama was opened, so how often a cue is seen rests on the guides.

### Settled by the owner (2027-01-01)

1. **The list:** 11 cues in Practice and 4 in Learn, as above: yes.
2. **Weak photos:** mango and shrimp ponds stay in Learn until a better photo turns up. (One did for shrimp ponds, in the build.)
3. **Roofs:** look for Street View spots for the two roof types, about ten tries each. (Not done: see "As built".)

## 14. Leftovers pass (2027-01-02)

**Photos** (Wikimedia Commons by category and by file; Openverse was throttled, so Flickr was not searched)

| Wanted | Result |
|---|---|
| Mango orchard | **Found, the cue is in Practice (H).** `Mango garden image Bangladesh.jpg` (CC0; its coordinates, 24.815 / 88.311, are in Gomostapur, Chapai Nawabganj) and `Mango Garden in Amjhupi Neelkuthi .jpg` (CC0, Meherpur). They replace the trees beyond a rice field. Meherpur joins `also`: about 2,361 ha of orchards, Department of Agricultural Extension via [BSS](https://www.bssnews.net/agriculture-news/393004) (read in a search excerpt only) |
| Casuarinas | **Found, a new cue `casuarinas` in Practice (H),** as the brief provided for. `Cox's Bazar–Tekhnaf Marine Drive (10).jpg` (a road view, near Himchari) and `Himchari Hill Top View.jpg` |
| Wall of hills from a road | **Found, second photo of `northern-ridge`:** `Towards Takerghat (139046231).jpg` (Tahirpur, Sunamganj) |
| Nearer clay-tile roof | **Not found.** Browsed: Houses, Huts, Cottages in Bangladesh, Satkhira District; there is no category for tiled roofs |

Not used: `Mango Garden (129057297).jpeg` (Mymensingh, outside the cue's districts, and a watermark), the two `Mango Garden at Chapai Nababganj` files (fruit, no orchard).

**`bd-bollard`:** second source found, LGED's maintenance guideline 2026-27, printed page 416 (details in `data/world/RESEARCH.md`, "Bangladesh"). LGED's 2016 works specification
says "yellow and black or any other colour" for guard posts, which does not contradict it.

**Reform: not approved as of 2027-01-02.** The pre-NICAR meeting of September 2025 agreed on the two divisions in principle
([Daily Star](https://www.thedailystar.net/news/bangladesh/news/faridpur-cumilla-divisions-works-3995601)); the final word is the NICAR committee's. Its 121st meeting, 1 July 2026, approved upazilas and a police station,
no division ([Dhaka Tribune](https://www.dhakatribune.com/bangladesh/development/414062/nicar-approves-three-new-upazilas-one-police)). Nothing later was found in English or Bengali.

**Proofreading, English and Russian** (all Bangladesh texts and the two Country meta items). Fixed: en haor ("Nothing stands up to the horizon" could be misread); ru haor
("ничего не видно" said there is no visibility), ru eucalyptus (прямые, not ровные, for straight trunks), ru word order in the cue tip. Doubtful, left as they are:
- ru `sal-forest`: «Лес из деревьев сал» is clumsy; «Саловый лес» is the botanical term, but less clear to a player.
- ru tips: «край» means both "edge" (край Sylhet) and "land" (край хаоров) in one sentence.
- be `haor` (the owner's to read): «Да самага далягляду нічога не відаць» has the same double meaning as the Russian had.

## 15. Street View pass (2027-01-02)

Google Maps first answered with a robot check; the owner passed it in Chrome. Then 28 panoramas were opened, some 12 seconds apart, without another.
Place and district: the panorama's own caption and OpenStreetMap.

**Spots, each opened through its pinned link and looked at on 2027-01-02**

| Cue | Place | Imagery |
|---|---|---|
| `gablet-roofs` | Netrokona - Madan road, Atpara, Netrokona: a tin roof with a dark green triangle under the ridge, between betel palms | Feb 2026 |
| `hip-roofs` | Road Z5208, Taras, Sirajganj: a tin roof by the road; both ends slope up to the ridge | May 2025 |
| `tile-roofs` | Trimohini - Rajgonj road, Manirampur, Jashore: a brick shop under clay tiles | Apr 2025 |
| `bd-bollard` (Country meta) | Road Z5208, Singra, Natore: three banded posts before a small bridge | May 2025 |

**What the panoramas say about the cues** (single sightings; no district was changed)
- *Agrees:* the triangle in Netrokona, the point in Sirajganj, tiles in Jashore (all core); open rice land without trees beside road Z2807 in Sunamganj (`haor`);
  red-and-white posts in Netrokona, Gopalganj, Natore and Naogaon.
- *Disagrees or doubtful:*
  - `eucalyptus`: rows along Z5208 in Singra (Natore) and Taras (Sirajganj). Neither district is in `core` or `also`.
  - `gablet-roofs` says the triangle is "the only kind in Sylhet division": roadside sheds on Z2807 in Sunamganj have plain gables, and a distant
    roof on Bharaura Road, Sreemangal, looked pointed. Small sheds may not count.
  - `hip-roofs`: a shed on the Narail - Kalia road has a plain gable too.
  - `bd-bollard`: the posts on highway N401 through the Madhupur forest are plain white or grey.
- *Not settled:* the forest on Makrai Road, Ghatail (Tangail) fits `sal-forest`, but the species cannot be told. No tea, shrimp pond or framed house came into
  view at Sreemangal (two points and one that did not load), Laudove (Khulna) and Mawa (Munshiganj). The other cues were not looked for.

**Postcodes and spellings: not settled.** Signs could be read in two panoramas only, Nazipur (Naogaon) and College Road, Sreemangal: several shop signs each, **no
postcode**, and no district name large enough to read. That is too few to judge, so no postcode set for now. Small address lines under shop names
are unreadable even at a 28° view: stand right in front of the shop.

**Opened, nothing to use:** R370 (Netrokona, two), Gobindaganj, Phulpur, N806 (Jashore), Kushtia - Meherpur highway, Rajshahi - Pabna highway at Dhanaidaha, Baniachong, Gopalganj - Kotalipara road
(two), Z3037 (Ghatail), Lawachara, Companiganj road (Sylhet), Sreepur road (Magura).
