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
| 3 | **State highway shield**: most states have their own; DE, IA, KY, MS and NJ share a white circle (Wikipedia, Numbered highways in the United States, read 2027-01-01) | One state, or a few | Tip (§6: not a cue) | M (Plonk It) |
| 4 | **Interstate and US route numbers** | A band of the country | Tip in `city` | H (Plonk It, Wikipedia) |
| 5 | **Landscape and plants**: Great Plains, Rockies, sagebrush, saguaro (Arizona), southern pines, Spanish moss, mesas | A group of states | `vis` (§6), Relief | H and M (§6) |
| 6 | **Roadside furniture by state**: California's three yellow bands on poles, Wisconsin's pole plates, South Carolina's black street signs, bollards out west | One to three states | `vis` tip; three cues (§6) | M (Plonk It) |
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
| `vis` | **Enabled in PR 4**: 21 cues (§6) | 18 with two sources; works on an empty road, where no code shows |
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

## 6. Visual cues (`cues.json`, PR 4, 2026-12-30)

Status: **approved** (owner, 2026-12-30: all 21 cues) and **built** the same day.

Verdict: **Build.** 18 cues have two sources (H), so Practice can ask them; 3 are Learn-only (M). They split the country into far more than
three areas and add what `tel` and `dep` cannot: a guess on an empty road with no sign. In the table, `core` units are right answers and
`also` units are places where the cue occurs but is not typical. First source for every cue: Plonk It's United States guide, read 2026-12-30.

| # | Cue | Category | `core` | `also` | Conf. | Second source (en Wikipedia, revision) |
|---|---|---|---|---|---|---|
| 1 | Saguaro cactus | plants | AZ | CA | H | Saguaro (1392109218) |
| 2 | Sagebrush in dry basins | plants | NV, UT, ID, WY, OR | WA, CO, CA | H | Artemisia tridentata (1392998823) |
| 3 | Red mesas and red soil | landscape | UT, AZ | NM, CO | H | Colorado Plateau (1389228423), Monument Valley (1388542474) |
| 4 | Rolling wheat hills (Palouse) | landscape | WA | ID, OR | H | Palouse (1383761161) |
| 5 | Open plains with few trees | landscape | ND, SD, NE, KS | MT, WY, CO, OK, TX, NM | H | Great Plains (1393743399) |
| 6 | Grass-covered dunes (Sandhills) | landscape | NE | | H | Sandhills (Nebraska) (1388581875) |
| 7 | Tall southern pines | plants | GA, AL, MS, LA, FL, SC, NC | TX, AR, VA | H | Pinus taeda (1387459299), P. palustris (1385977150) |
| 8 | Spanish moss | plants | LA, FL, GA, SC | AL, MS, TX, NC, AR, VA | H | Spanish moss (1390341747) |
| 9 | Wet conifer forest | landscape | WA, OR | CA | H | Pacific temperate rainforests (1372312694) |
| 10 | Rice fields | plants | AR, LA | MS, TX, CA, MO | H | Rice production in the United States (1393060652) |
| 11 | Cotton fields | plants | TX, GA, MS, AR | AL, NC, SC, TN, MO, OK, CA, AZ | H | Cotton production in the United States (1363886713) |
| 12 | Adobe houses (Pueblo Revival) | houses | NM | AZ, CO | H | Pueblo Revival architecture (1389536573) |
| 13 | Three-deckers | houses | MA, RI | CT, NY | H | Three-decker (1383076853) |
| 14 | Shotgun houses | houses | LA | MS, KY, TX | H | Shotgun house (1389193464) |
| 15 | Dry stone walls by the road | roadside | MA, CT, RI, NH | VT, ME, NY, NJ, PA, KY | H | Dry stone (1392649976) |
| 16 | Roads named with letters | roadside | MO | WI | H | Missouri supplemental route (1385581999), County highways in Wisconsin (1388195350) |
| 17 | Corn fields and farmsteads | plants | IA, IL, IN | NE, MN, OH, MO, MI, KS, SD, WI | H | Corn Belt (1392726542) |
| 18 | Valleys between long wooded ridges | landscape | PA, VA, WV | NY, NJ, MD, KY, TN, GA, AL | H | Ridge-and-Valley Appalachians (1393868128) |
| 19 | Grey shingle walls | houses | MA | RI, CT, ME, NH | M | Cape Cod (house) (1372439475): the whole Northeast, no states |
| 20 | Traffic signals hung on wires | roadside | MI | | M | None found |
| 21 | Oil pumpjacks | roadside | TX, ND, NM | | M | Pumpjack (1393349913) and Bakken Formation (1390640545) do not rank states |

**Judgement calls**
- Plonk It names regions, not states, for most plants and crops; the states come from the Wikipedia article. `core` keeps the states where the
  cue is typical; the split between `core` and `also` is ours (M).
- 2: neither source lists states. Wikipedia says the Intermountain West and the Great Basin, the guide "the interior western United States";
  the five `core` states are our reading of that (M).
- 4: the guide says "eastern Washington"; Idaho and Oregon come from Wikipedia. 11: SC and AZ come from the guide alone.
- 13: the guide also ranks New York and Connecticut; Wikipedia names Massachusetts and Rhode Island, so the other two are `also`.
- 15: the guide has the four `core` states; Wikipedia says New England, New York, New Jersey, Pennsylvania and Kentucky.
- 16: Missouri's sign is a letter alone; Wisconsin's has "COUNTY" above it. No free photo shows Wisconsin's legibly, so it stays `also`; with
  a photo it becomes its own cue.
- 6 lies inside 5's area: Nebraska is right for both, and `look` must say dunes against flat land.
- 17 and 21 are visible in many other states: `look` says so.

**Photos** (Commons, licence read from the API and every photo looked at, 2026-12-30; no NC). In table order, `/` separates two photos of one cue:
1. Carnegiea gigantea in Saguaro National Park near Tucson, Arizona during November (06).jpg / (41).jpg, CC BY-SA 3.0
2. U.S. Route 50.jpg, CC BY-SA 3.0 / Sage steppe at Arapaho National Wildlife Refuge (48714200878).jpg, PD
3. Monument Valley, Az Hwy 163N (5947488782).jpg, CC BY-SA 2.0 / 163fls.jpg, CC BY-SA 3.0
4. Idaho Palouse (10489966005).jpg / Palouse (10490072573).jpg, CC BY 2.0
5. Oklahoma Panhandle Road.jpg, CC BY 2.0 / Lower brule reservation1 sd.jpg, CC BY-SA 3.0
6. Sand Hills Nebraska.jpg, CC BY-SA 3.0
7. Doerun Pitcherplant Bog gated road.jpg, CC BY-SA 4.0 / Pinus palustris Ocala USDAFS.jpg, PD
8. 2025-09-13 15 31 18 Spanish moss on a Live Oak near 40-Acre Lake within Brazos Bend State Park in Fort Bend County, Texas.jpg, CC BY-SA 4.0
9. Old Growth Forest along US 101 in Washington.jpg, CC BY 2.0
10. Rice Paddy P6240056.jpg (Arkansas), CC BY-SA 4.0 / NRCSCA02110 - California (917)(NRCS Photo Gallery).jpg, PD
11. Cotton field and boll weevil trap, Brooks County.JPG / Cotton field, Ware County, GA, US.jpg, CC BY-SA 4.0
12. Canyon Road, Santa Fe, New Mexico, USA - panoramio (3).jpg, CC BY 3.0 / Canyon Road in Santa Fe, New Mexico, USA (53).jpg, CC BY-SA 4.0
13. 35 Beaver St, Worcester MA.jpg, CC BY-SA 3.0 / Triple-decker porches on Rosseter Street, Dorchester, July 2013.JPG, CC BY-SA 4.0
14. 217 N Gayoso.jpg, CC BY 2.0 / 1715 Feliciana Street New Orleans.jpg, CC BY-SA 2.0
15. Main Street, New Ipswich NH.jpg, CC BY-SA 4.0 / Connecticut State Route 169 - Neatly-laid Stone Wall alongside SR-169 - NARA - 7717754.jpg, PD
16. Missouri Supplemental Routes B and FF, Nodaway County.jpg, CC BY-SA 3.0
17. Corn Fields, Iowa Farm 7-13 (15277889101).jpg, CC BY-SA 2.0 / Clayton Township farmstead with soybeans.jpg, PD
18. US 220 US Route 220 - Virginia (13906925389).jpg, CC BY-SA 2.0 / Southern, VA, USA - panoramio (3).jpg, CC BY-SA 3.0
19. Auld Lang Syne in Siasconset village in Nantucket Massachusetts MA one of the oldest houses on Nantucket.jpg, CC BY-SA 4.0
20. MSU 2014 Buses Crosswalk.jpg, CC BY-SA 2.5
21. Oil Pump North Dakota.jpg, CC BY-SA 2.5

`photos:recheck` prints one known difference: Commons doubles the text "Unknown author" on the Connecticut wall (15).

Weaker photos: 6 (dull light, the dunes are low), 7 (a park track and a forest, no road), 15 (the wall is at the edge of the first one),
21 (the pump stands still and upright).

**Left out**
- **No usable free photo found:** Wisconsin's letter signs and pole plates, California's three yellow bands on poles, South Carolina's black street signs,
  Oregon's "SPEED" signs, prairie potholes from the road, California's golden oak hills (only green ones, and the guide does not name them),
  the Texas Hill Country. The furniture has no second source either and the `vis` tip names three of
  them, marked as known only from the guide.
- **Not tied to a few states:** Spanish Colonial Revival houses (CA, NV, AZ, TX, FL, GA), soybeans, white pine, the Rockies (Relief shows them).
- **State highway shields:** about 40 small designs for 48 states (five share the circle; MA, ME, CT and WV have near-identical plain squares), a set of their own, not `vis` cues (approved 2027-01-01, not built: `docs/specs/road-markers.md`). The training map State Highway Markers drills them.
- **Kentucky's horse farms:** Wikipedia (Bluegrass region, 1373041131), but the guide does not name them.
- **Search log:** Commons categories only. Commons text search was too busy and Openverse throttled us (2026-12-30, twice), so Flickr was not searched:
  try it first for the photos above.

**Street View links (2027-01-01, `docs/specs/street-view-links.md`).** Panoramas we chose ourselves, beside the photos.
Every spot was opened through its pinned link and looked at on 2027-01-01:

| Cue | Spot | Imagery | What it shows |
|---|---|---|---|
| `grass-dunes` | NE-97 south of Mullen, NE | Sep 2026 | uneven grassy hills, no crops |
| `pumpjacks` | TX-214, Denver City, TX | Mar 2026 | a pumpjack by the road, more behind |
| `span-wire-signals` | Roseville, MI | Oct 2026 | a row of signals on a wire between two poles |
| `wet-conifers` | Upper Hoh Rd, WA | Apr 2026 | tall conifers on both sides, moss and ferns |
| `spanish-moss` | Church St, Beaufort, SC | Apr 2026 | grey strands hanging from a live oak |
| `shingle-walls` | Charter St, Nantucket, MA | Nov 2019 | weathered shingle walls |
| `lettered-roads` | US-63 at Route CC, Licking, MO | May 2026 | a white square with CC beside the US-63 shield |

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
| 4 | United States: visual cues (built 2026-12-30) | `vis`, 21 cues (§6) | 1 | L |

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
