# United States: country brief and data notes

**Status:** approved by the owner 2026-12-30 (§9, all four as recommended); PR 1 built 2026-12-30. No fresh-context `geoguessr-pro` review was done.

Confidence: **H** = read from a primary dataset, or two independent sources that agree; **M** = one secondary source
(usually Plonk It); **L** = memory, unverified.

Reached on 2026-12-30: Plonk It's guide (read whole, in a browser), en Wikipedia (revisions in §10), libphonenumber, GeoNames, Natural
Earth, GeoGuessr's map endpoint. **Not reached:** NANPA's own reports (its site refuses scripts), the community documents
Plonk It links, Google Maps itself.

## 1. Coverage and guess map

- Dense almost everywhere; more people, roads and rounds east of the Missouri than west of it. **M** (Plonk It)
- **Alaska and Hawaii** are far from the other 48 states and have Plonk It guides of their own. Puerto Rico, Guam and the other
  territories count as separate places in GeoGuessr (**L**). None of them is drawn (§4).
- **Guess map:** the states have had the same borders since 1959, so there is no `suc`. Google Maps labels states by name, and by two-letter
  code when zoomed out (**L**; to look at in QA).

## 2. Regional signals, ranked

| # | Signal | Narrows to | In the trainer | Conf. |
|---|---|---|---|---|
| 1 | **Two-letter state code** after a town ("Austin, TX") on trucks, shop signs and billboards | One state | `dep`, codes shown | H (codes: ISO, USPS), M (how often) |
| 2 | **Area code** on shop signs, vans and "for sale" boards | One state, usually a part of it | `tel`, exact codes (§5) | H (codes) |
| 3 | **State highway shield**: each state has its own | One state | Tip; `vis` later (§6) | M (Plonk It) |
| 4 | **Interstate and US route numbers** | A band of the country | Tip in `city` | H (Plonk It, Wikipedia) |
| 5 | **Landscape and plants**: Great Plains, Rockies, sagebrush, saguaro (Arizona), southern pines, Spanish moss, mesas | A group of states | `vis` later; Relief now | M (Plonk It) |
| 6 | **Roadside furniture by state**: California's three yellow bands on poles, Wisconsin's pole plates, South Carolina's black street signs, bollards out west | One to three states | `vis` (`roadside`) later | M (Plonk It) |
| 7 | **Border rivers**: Mississippi, Ohio, Missouri, Delaware, Savannah, Colorado, Rio Grande | A border | `riv` (§5a) | H (geography), L (how often signs name them) |
| 8 | **Plates**: a design per state; about half the states need no front plate | One state, when not blurred | Tip | M (Plonk It) |
| 9 | Shop chains (H-E-B Texas, Publix Florida and the Deep South) | A few states | No: chains change (reshoot test) | M |

**The number rules** (H, Plonk It and Wikipedia):
- Interstates: even numbers run west–east and grow from south to north; odd ones run south–north and grow from west to east.
- US routes do the opposite: US 1 follows the Atlantic, US 101 the Pacific, US 2 the Canadian border. There are exceptions.

**Pitfalls**
- The first digit of an area code says nothing: 201 is New Jersey, 202 Washington, 205 Alabama. **H**
- Toll-free numbers (800, 833, 844, 855, 866, 877, 888) have no place. **H** (Wikipedia)
- A mobile keeps its owner's old area code, so trust fixed shop signs over vans. **L**
- One Interstate crosses many states: the number gives a band, not a state.

## 3. Study sets

| Set | Decision | Why |
|---|---|---|
| `dep` | **Enable**: 48 states and the District of Columbia, codes shown, capital as seat | The code is on signs and trucks. DC is its own unit because it has its own code and area code |
| Grouping | **Area filter only**: the eight regions of the Bureau of Economic Analysis | Official, 4 to 12 states each, names players know. Not a `reg` set: neither map shows them. Rejected: four Census regions (up to 17 states each), nine Census divisions (names like "East North Central") |
| `city` | **Enable**: 100 towns, every capital, 18 in tier 1 | Town names are on every guide sign, and several capitals are small and little known |
| `tel` | **Enabled in PR 2**: exact codes, no zones (§5) | The best drill in the country: each code names one state |
| `riv` | **Enabled in PR 3**: 14 border rivers (§5a) | Passes the rivers test only as "pins a border". Rejected for now: rivers inside one state |
| `vis` | **PR 4**, its own brief and gate (§6) | Passes on paper; photos and second sources are a research load of their own |
| `nom` | **Skip** | Endings such as -ville and -burg are nationwide (**L**) |
| `land` | **Skip** | Relief and `vis` cover it |
| `suc`, `scr` | Not applicable | No reform; one script |

**The eight regions** (BEA, via Wikipedia, **H**):
- **New England:** CT, ME, MA, NH, RI, VT
- **Mid-Atlantic:** DE, DC, MD, NJ, NY, PA
- **Great Lakes:** IL, IN, MI, OH, WI
- **Plains:** IA, KS, MN, MO, NE, ND, SD
- **Southeast:** AL, AR, FL, GA, KY, LA, MS, NC, SC, TN, VA, WV
- **Southwest:** AZ, NM, OK, TX
- **Rocky Mountain:** CO, ID, MT, UT, WY
- **Far West:** CA, NV, OR, WA

## 4. Outline

- **Natural Earth 1:10m admin-1, the layer with lakes cut out** (public domain). In the ordinary layer the states own their part of the Great
  Lakes: Michigan loses its mitten shape and swallows Lake Michigan. A new option, `cutLakes`, picks the other layer.
- Built and looked at 2026-12-30: 49 units, 133 KB, 616 × 345. All 49 capitals and five edge towns fall in the right unit.
- **Alaska and Hawaii are left out** (`excludeUnits`), as Ecuador's Galápagos is. In one projection they would shrink the other states to a
  fraction of the map. They get a tip line. The alternative, inset frames, is an engine job already in the backlog: it touches the
  projection, distance scoring, relief and zoom.
- **Small units:** DC is about 2 units wide, Rhode Island and Delaware under 10. On a phone a tap there zooms first (`hitArea.ts`). All 49
  tapped at 390 px (2026-12-30): 48 answer; Delaware's middle lies under the zoom buttons after the zoom (backlog). Eastern New York answered
  Connecticut at first: fixed in the shared tap code in the same PR (owner, 2026-12-30), a tiny unit now reaches
  into a big one only as far as it lacks to 32 px, at most 10 px from its shape.
- The Florida Keys are partly dropped as tiny islands: a Key West dot would stand in the sea.

## 5. Area codes (PR 2)

- **370 codes** serve the 49 units (Wikipedia, list by state). Each belongs to one state: **H** for the 281 drilled. libphonenumber gives
  the same state for 271 of them and contradicts none; for the other 10 it names only a city, or has no entry for the bare code.
- 11 units have a single code, which is then the whole state: ME 207, NH 603, VT 802, RI 401, DE 302, DC 202, MT 406, WY 307, ND 701, SD 605,
  ID 208. (DC and Idaho have since gained a second one.)
- **Which to drill, recommended: the 281 in service by the end of 2009.** Codes added later are second codes laid over an area that already had
  one, and signs seldom carry them (**L**). They are left off the card too, and the tip says so.
  Alternatives: all 370, or only the roughly 240 that ever had an area to themselves (it would drop 917, 646, 678, 832 and 469, which are common).

| Region | Codes | Most in one state |
|---|---|---|
| New England | 16 | MA 9 |
| Mid-Atlantic | 39 | NY 14 |
| Great Lakes | 46 | IL 13 |
| Plains | 26 | MN 7 |
| Southeast | 70 | FL 17 |
| Southwest | 34 | TX 24 |
| Rocky Mountain | 10 | CO 4 |
| Far West | 40 | CA 30 |

- **Built 2026-12-30** (`areaCodes.json`): 281 codes, one state each. The Area filter now works for codes-only sets, and a state's codes wrap;
  the rules are in `docs/specs/codes-only.md`.
- **Each code names one town** as a memory aid (not an answer). Taken in this order: a town of our towns set that libphonenumber puts in the code
  (112); the largest town that both libphonenumber and Wikipedia's area description name (126); for an overlay, the older code's town; else the largest
  town libphonenumber lists there (**M**). Set by hand, each named by at least one of the two sources: 336 Greensboro, 516 Hempstead, 320 St. Cloud,
  845 Poughkeepsie, 310 and 424 Santa Monica, 909 San Bernardino, and overlays 331, 351, 442, 551, 774, 947 after their older code.

## 5a. Border rivers (PR 3)

Built 2026-12-30: 14 rivers, each a state border (or, for the Rio Grande, the border with Mexico) for a good part of its way.

| River | Parts (H) | Length, km (M) |
|---|---|---|
| Connecticut | VT / NH | 660 |
| Delaware | PA / NJ, NY / PA | 454, to the bay |
| Potomac | MD / VA, MD / WV | 652, with the North Branch |
| Savannah | GA / SC | 484 |
| Chattahoochee | GA / AL, the lower half | 692 |
| Mississippi | MN / WI, IA and MO / IL, AR / TN and MS, LA / MS | 3,766 |
| Ohio | OH, IN, IL / WV, KY | 1,579 |
| Missouri | NE / IA, NE and KS / MO | 3,734 |
| Red River | OK / TX | 2,189 |
| Sabine | TX / LA | 930 |
| Rio Grande | TX / Mexico | 3,051 |
| Colorado | AZ / NV and CA | 2,330 |
| Snake | ID / OR | 1,738 |
| Columbia | WA / OR | 2,000 |

- **Lengths** are the infobox figures of the rivers' English Wikipedia articles, read 2026-12-30; other sources differ by some per cent.
- **Courses:** Natural Earth. It calls the Snake "Columbia", so the build picks that line by a point on it. Drawn by hand, because Natural
  Earth stops early: the tidal Delaware, the Potomac below Washington, the last kilometres of the Columbia and the Connecticut.
- **Towns:** 120, coordinates from GeoNames, each at most 5 km from the drawn course and in order from source to mouth (checked by script).
  Left out because the river passes further off: Atlanta, Portland (it stands on the Willamette), Las Cruces, Twin Falls, Blythe, Greenville MS. Camden and Hood River are left
  out because their names cover Philadelphia's and The Dalles' at the river's view.
- **No two towns share a name,** since the set shows no state: Alexandria is Virginia's, Hancock New York's.
- **Left out:** the Wabash (a border only in its lower part) and the Red River of the North (its name would clash; Fargo is in the towns set).
- **How often signs name these rivers** is unverified (**L**): the tip says to look at big bridges, no more.

## 6. Visual cues (PR 4): first look

Verdict: **probably Build, in two parts.** Landscape and plants first: saguaro, sagebrush, southern pines with red soil, Spanish moss, red mesas,
prairie, Palouse wheat. Then furniture by state (§2, 6) and shields. All are Plonk It alone today (**M**), so each needs a second source to
be drilled.

## 7. Country meta: proposed items

| # | Item | Category | Also in | Conf. |
|---|---|---|---|---|
| 1 | Yellow centre line, white edge lines: join `pe-yellow-centre-line` as `core` | markings | Peru, Ecuador, Guatemala, Brazil, Thailand | H: Plonk It, federal manual (MUTCD 2009) §3B.01 |
| 2 | White upright board reading SPEED LIMIT, black number, no red ring | signs | None in the trainer | H: Plonk It, federal sign R2-1 |
| 3 | Sideways yellow pennant NO PASSING ZONE on the left of the road | signs | None in the trainer | H: Plonk It ("exclusive to the US"), federal sign W14-3 |
| 4 | Route shields: red and blue Interstate, white US route on black | signs | None in the trainer | H: Plonk It, MUTCD §2D.11 |
| 5 | Wooden pole with a grey cylinder transformer | poles | To compare: Guatemala, Ecuador, Peru | M: Plonk It |
| 6 | Yellow signs with a black chevron on curves: join `ec-chevrons` as `also` | signs | Ecuador, Peru, Guatemala | M |

**Built** (2026-12-30, `data/world/RESEARCH.md` "United States"): 1, 2, 4 and 6 as above. 3 has only the official diagram, no free road photo, so
it is Learn-only (M). 5 is left out: one source, no road photo, and the three neighbours' poles were not compared.

## 8. Delivery split

| # | PR | Sets | Depends on | Size |
|---|---|---|---|---|
| 1 | Add United States | `dep`, Area filter, `city`, outline with `cutLakes`, flag, locator (a North America frame), home map, relief, training maps, Country meta, tips for every later signal | The owner's approval | L |
| 2 | United States: area codes (built 2026-12-30) | `tel` with 281 exact codes; Area filter for codes-only sets; wrapped code labels | 1 | M |
| 3 | United States: rivers (built 2026-12-30) | `riv`, 14 border rivers | 1 | M |
| 4 | United States: visual cues | `vis`, its own brief and gate | 1 | L |

**Training maps for PR 1** (checked on GeoGuessr 2026-12-30): USA (official); An Arbitrary United States and A Community USA v2.0 (whole country,
Plonk It); Plonk It United States; A Learnable USA - Novice and - All; State Highway Markers; License Plates; Learnable Meta USA-Canada Area codes.

## 9. Decisions (owner, 2026-12-30: all four approved as recommended)

The owner tries PR 1 before PR 2 starts.

1. **Leave Alaska and Hawaii off the map**, with a tip. Recommended: yes.
2. **Which area codes to drill:** the 281 in service by the end of 2009. Recommended: yes.
3. **Four PRs** in the order of §8. Recommended: yes.
4. **Sets, the eight regions and the Country meta items** as in §3 and §7. Recommended: yes.

## 10. Sources and licences

All checked 2026-12-30.

| Source | Used for | Licence |
|---|---|---|
| Natural Earth 1:10m `admin_1_states_provinces_lakes` | State outlines; later locator and relief | Public domain |
| Natural Earth 1:10m `rivers_lake_centerlines` | River courses | Public domain |
| en Wikipedia, the 14 rivers' articles | Lengths, borders | Facts only |
| GeoNames `US.zip` | Towns, river towns | CC BY 4.0: credit in every copy |
| en Wikipedia, "List of North American Numbering Plan area codes" (rev 1392263284) | Codes, states, dates | Facts only |
| libphonenumber `geocoding/en/1.txt` | Second source for code → state | Apache 2.0, not bundled |
| en Wikipedia: Interstate Highway System (1393907739), United States Numbered Highway System (1391286337), Road signs in the United States (1387344902), List of regions of the United States (1393224878) | Number rules, sign codes, regions | Facts only |
| [MUTCD 2009, revisions 1 and 2](https://mutcd.fhwa.dot.gov/), parts 2B, 2D, 3B | Sign and line rules | US government work |
| flag-icons 7.6.0 `4x3/us.svg`, unchanged | Flag | MIT |
| [Plonk It, United States](https://www.plonkit.net/united-states) | Signals | Facts only, nothing copied |
