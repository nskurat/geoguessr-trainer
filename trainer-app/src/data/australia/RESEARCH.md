# Australia — country brief and data notes

Compiled 2026-12-11. Confidence: **H** = read from a primary dataset or two independent published
lists that agree; **M** = one secondary source, or two that may share an origin; **L** = memory or
community meta, unverified.

Sources reached: Plonk It's Australia guide (read in a browser 2026-12-11; facts only, nothing
copied: `docs/licensing.md`); en Wikipedia "Telephone numbers in Australia" (revision 1387958052,
2026-11-26); Geoscience Australia "Largest, longest, highest" (longest rivers table, read
2026-12-11); en Wikipedia infoboxes for the Murray (1386544278), Murrumbidgee (1390086399), Lachlan
(1377731515), Goulburn (1368384306), Derwent (1379294763), Macquarie, Hunter (New South Wales) and
Clarence (New South Wales) rivers (read 2026-12-11); GeoNames `AU.zip` (CC BY 4.0, downloaded
2026-12-11); Natural Earth 1:10m admin-1 and rivers (public domain).

## 1. Coverage overview

- Coverage is dense in the south-east (Sydney–Canberra–Melbourne–Adelaide and their hinterland),
  along the east coast to Cairns, around Perth and the south-west, and in Tasmania. Elsewhere it is
  mostly the highways between towns: the Stuart, Eyre, Barkly and coastal highways. (M, Plonk It)
- Gen 2, Gen 3 (long antenna) and Gen 4; no Gen 2 in the Northern Territory; many rare cars in
  reserves, snorkel cars mostly in New South Wales and the ACT. (M, Plonk It; camera meta, tip only)
- Lord Howe Island (~600 km offshore) and Macquarie Island (~1,500 km south) have no car coverage
  that matters (L). Christmas and Cocos islands count as Australia in GeoGuessr but are separate
  external territories, not in Natural Earth's admin-1 for AUS and not drawn.

## 2. Regional signals, ranked

| # | Signal | Narrows to | In the trainer | Conf. |
|---|---|---|---|---|
| 1 | **Roadside furniture by state**: bollard types (WA striped and brown-based, QLD black-and-yellow), yellow WA sign posts, SA Stobie poles, NT rusty holed poles, QLD fluorescent sign borders, NSW red No Stopping, VIC/TAS C-roads, NT 130 km/h, bus stops per state | State | `dep` tip; visual set later (§8) | M (Plonk It) |
| 2 | **Landline area codes** on shop signs: 02 / 03 / 07 / 08, groups of whole states; the next digit splits 08 into WA (9, 6) and SA/NT (8) | State group, state | `tel` set, first digits on each card | H (Wikipedia, numbering-plan list) |
| 3 | **Landscape**: tropical north Queensland (sugar cane), red-soil Darwin area, the Nullarbor, mallee of SA and north-west Victoria, Wheatbelt and south-west WA, inland NSW plains, cool green Tasmania | Part of a state | Relief layer; visual set later (§8) | M (Plonk It) |
| 4 | **Rivers**: bridge signs name the river; the Murray is the NSW–Victoria border with twin towns | Stretch of a state | `riv` set | M (signs: memory, consistent with Plonk It's road photos), H (geography) |
| 5 | **Plates** differ by state (colours, slogans), partly visible through the blur | State | Tip only (not verified in detail) | M (Plonk It) |

**Guess map.** Google Maps draws the eight states and territories with English names, the same as
the signs; no recent reform, so no `suc`. Jervis Bay Territory appears as its own small territory on
Google Maps; it is drawn here within New South Wales (§4). (M, to glance at in QA)

**Myths.** "The area code is the state" holds for almost all numbers, but not at the borders:
Broken Hill (NSW) is 08 80, the NSW Murray towns around Deniliquin, Moama and Buronga are 03, Tweed
Heads (NSW) is 07 55, and Wodonga (VIC) is 02 60 (H, Wikipedia). The card descriptions and the `tel`
tip name these.

## 3. Study-set decisions

Owner decision 2026-12-11: the eight states and territories as the units (the finer ABS SA4 regions
were offered and declined).

| Set | Decision | Why |
|---|---|---|
| `dep` | **Enabled**: 8 states and territories, labelled "States and territories", term "State" | The unit every regional clue in §2 resolves to. Codes **shown** (NSW, VIC, QLD…: the abbreviations players read on plates and signs), asked as "Abbreviation" |
| `reg` | **Skipped**, no Area filter | Eight units need no grouping |
| `city` | **Enabled**: 97 places, all 8 capitals, 17 tier 1 | Coverage is mostly highways between towns, so knowing towns in road order is the main within-state skill |
| `tel` | **Enabled**: 4 zones, with the first subscriber digit as `localPrefixes` | Zones are groups of whole states (02 NSW+ACT, 03 VIC+TAS, 07 QLD, 08 SA+NT+WA), and the next digit separates WA from SA/NT inside 08, so it teaches more than the state map |
| `riv` | **Enabled**: 9 rivers of the south-east | Rivers test: bridge signs name the river (M), the Murray pins the NSW–Victoria border, and the inland NSW rivers carry the roads between their towns. Northern and western rivers are dry most of the year and have few towns on them: left out |
| `nom` | **Skipped** | No ending splits states except south-west WA's "-up" (Manjimup, Nannup, Kojonup): one pattern is a tip line, not a set (L, to verify before it goes in a tip) |
| `vis` | **Follow-up** (owner, 2026-12-11: after this PR) | Passes the visual cues test (§8) but the strongest cues are roadside furniture, which needs a new cue category |

## 4. Outline

Natural Earth 1:10m admin-1, `npm run build:outline -- australia`: 84.6 KB, refLat −26.4, viewBox
617 × 596. NE's AUS features: the 8 states and territories, Jervis Bay Territory (AU-X02~), Macquarie
Island (AU-X03~) and Lord Howe Island (tagged AU-NSW like the state). Lord Howe and Macquarie are
left off (`excludeUnits`; no coverage that matters, far offshore). Jervis Bay Territory (70 km²,
enclosed by New South Wales, NSW phone code 02 44 and road network) is merged into NSW: at this
scale it is two pixels across. All 16 check points pass (capitals, Yass beside the ACT, Albury and
Wodonga, Tweed Heads and Gold Coast, Mildura, Broken Hill). NE's coast leaves Darwin's centre just
offshore, so the check uses a point in Casuarina.

The ACT is about 10 × 13 map units at the full view: small but clickable; check it on a phone (QA).

## 5. Area codes (phone.json)

Landline: 0 + area digit + 8 digits; mobiles 04 (H, Wikipedia). Zones, by state:

| Zone | States | Exceptions (H, Wikipedia) |
|---|---|---|
| 02 Central East | NSW, ACT | Wodonga (VIC) is 02 60 |
| 03 South East | VIC, TAS | NSW Murray towns around Deniliquin, Moama, Buronga are 03 5x |
| 07 North East | QLD | Tweed Heads (NSW) is 07 55 |
| 08 Central and West | SA, NT, WA | Broken Hill (NSW) is 08 80 |

`localPrefixes` (first digit after the area code, shown on cards, never quizzed; from the numbering
list in the same article): NSW 4, 6, 8, 9 (8 and 9 Sydney); ACT 6; VIC 5, 8, 9 (8 and 9 Melbourne);
TAS 6; QLD 3, 4, 5 (3 Brisbane); SA 8; NT 89; WA 6, 9. The newer ranges opened since 2008–2025
(02 3x, 03 3x/4x, 07 2/7x, 08 2x/5x/6x/7x) are left out except Perth's 08 6x, which is common:
**M**, a teaching simplification. `borderDepartements` is empty: the exceptions are towns, not states.

## 6. Cities (cities.json)

97 entries from GeoNames (coordinates; population to rank), all 8 capitals. Tier 1 (17): Sydney,
Melbourne, Brisbane, Perth, Adelaide, Canberra, Hobart, Darwin, Townsville, Cairns, Alice Springs,
Mount Isa, Broken Hill, Kalgoorlie, Broome, Rockhampton, Dubbo: the capitals plus one or two
anchors per large empty area. Tier 2: the regional centres and highway towns (New South Wales 21,
Victoria 12, Queensland 15, South Australia 10, Western Australia 16, Northern Territory 2, Tasmania
4), including the phone-code border towns (Tweed Heads, Wodonga, Deniliquin) and Tom Price (a Plonk
It spotlight). Added after review (2026-12-11): Halls Creek, Fitzroy Crossing and Meekatharra (Great
Northern Highway), Cloncurry (Barkly Highway), Charters Towers, Maryborough (Bruce Highway), Port Pirie, Kingscote (Kangaroo Island). Gold Coast and Newcastle are tier 2 to keep the Brisbane and Sydney clusters
readable. Queanbeyan is left out: 1 km from the ACT border, it would sit on Canberra's dot.

Point-in-polygon on the outline: all fall in their state except seven coastal towns just off the
simplified coast (Darwin, Cairns, Warrnambool, Port Lincoln, Ceduna, Albany, Esperance) and
Goondiwindi, on the Macintyre border river, which lands a pixel inside NSW. Their state is GeoNames'.

## 7. Rivers (rivers.json)

Courses from Natural Earth (`rivers_lake_centerlines` + `rivers_australia`), checked on the render.
Lengths: Geoscience Australia for the Murray 2,508, Darling 1,545 (from the Culgoa junction),
Murrumbidgee 1,485, Lachlan 1,339 (Wikipedia says 1,440; GA used) and Goulburn 654 km (H); Wikipedia
for the Macquarie 960, Hunter 300, Clarence 394 and Derwent 239 km (M). All rivers are domestic.

Fixes: NE's "Lachlan" line runs on down the lower Murrumbidgee to the Murray, so the Lachlan is cut at
Oxley and the Murrumbidgee's last stretch past Balranald is drawn by hand from those points; NE's
Derwent stops at New Norfolk, and the estuary past Hobart is drawn by hand (to ~1 km). The Burdekin
and Brisbane rivers were tried and dropped: two towns each and no border or road valley to carry. The
Derwent also has two towns but stays: it is Tasmania's only river here and Hobart anchors it. Towns (source → mouth): Murray — Albury,
Corowa, Echuca, Swan Hill, Mildura, Wentworth, Renmark, Loxton, Murray Bridge; Darling — Bourke,
Wilcannia, Menindee, Wentworth; Murrumbidgee — Gundagai, Wagga Wagga, Narrandera, Hay, Balranald;
Lachlan — Cowra, Forbes, Condobolin, Hillston; Macquarie — Bathurst, Wellington, Dubbo, Narromine,
Warren; Goulburn — Eildon, Seymour, Nagambie, Shepparton, Echuca; Hunter — Muswellbrook, Singleton,
Maitland, Newcastle; Clarence — Grafton, Maclean, Yamba; Derwent — New Norfolk, Hobart.

## 8. Visual cues test (follow-up)

Verdict: **Build**, as a follow-up PR (owner, 2026-12-11). At least four cues visible from the road
(M at the time, one source: Plonk It; a second source is needed before they are drilled as H; built in §10) split the country into 3+ areas that match states: WA striped and brown-based bollards and
yellow sign posts, QLD black-and-yellow bollards and fluorescent sign borders, SA Stobie poles, NT
holed metal poles; plus landscape that splits within states (tropical north Queensland and sugar
cane, the Darwin red soil, the Nullarbor, Tasmania). The roadside cues need a new category (the
engine has landscape, plants, houses, roofs), and Commons photos with clear licences must be found
for each. Backlog entry added.

## 9. Flag, locator, relief

Flag: [flag-icons 7.6.0, 4x3/au.svg](https://github.com/lipis/flag-icons/blob/v7.6.0/flags/4x3/au.svg)
(MIT, notice in `../FLAGS-LICENSE.md`), unchanged, 1.3 KB; the national flag, the only one in civil
use. Checked 2026-12-11. Locator: a new Oceania frame (lon 106–162, centred on 24° S). Relief:
`npm run build:relief -- australia` (1200 × 1159, 23 KB).

## 10. Visual cues (`cues.json`, 2026-12-12)

Built as the follow-up §8 promised, under `docs/specs/visual-cues.md`. The owner agreed on 2026-12-11 to
state roadside furniture, which the spec had left out as infrastructure: it becomes a fifth category,
`roadside`, limited to furniture that differs by state. Photos are linked from Wikimedia Commons; every
author and licence was read from the Commons API (`extmetadata`) on 2026-12-12 and every photo viewed.
H needs two sources (Plonk It's Australia guide plus Wikipedia); a cue with Plonk It alone stays M,
Learn-only. Six H cues, so Practice has enough.

| Cue | Category | Core / also | Conf. | Second source |
|---|---|---|---|---|
| Stobie poles | roadside | SA | H | [Stobie pole](https://en.wikipedia.org/wiki/Stobie_pole): Adelaide and around SA; also Broken Hill, central Darwin and a few thousand in Tasmania (too few to hatch NT or TAS) |
| Yellow sign posts | roadside | WA | M | Plonk It only |
| Steel power poles | roadside | NT / WA | M | Plonk It only; the Darwin photo shows the open, holed steel frame. Most NT highways carry no power line, so the cue is for the towns |
| Treeless plain | landscape | SA, WA | H | [Nullarbor Plain](https://en.wikipedia.org/wiki/Nullarbor_Plain): flat, almost treeless, across the SA–WA border |
| Red outback | landscape | NT / SA | H | [Central Australia](https://en.wikipedia.org/wiki/Central_Australia) ("the Red Centre", around Alice Springs) and [Stuart Highway](https://en.wikipedia.org/wiki/Stuart_Highway); the photos show the red verges |
| Tropical savanna | landscape | NT / QLD, WA | H | [Top End](https://en.wikipedia.org/wiki/Top_End); the Kimberley and Cape York share the climate |
| Termite mounds | landscape | NT / QLD, WA | M | Plonk It; common knowledge, not checked further |
| Green hills and pine windbreaks | landscape | TAS / VIC | M | Plonk It only |
| Red rocky ranges | landscape | WA (ring at Tom Price) | M | [Pilbara](https://en.wikipedia.org/wiki/Pilbara): red earth, iron ore; Plonk It does not single it out |
| Mallee scrub | landscape | SA, VIC / NSW, WA | M | [Mallee (habit)](https://en.wikipedia.org/wiki/Mallee_(habit)): also WA and NSW, so weak as a clue |
| Sugar cane | plants | QLD / NSW | H | [List of sugar mills in Queensland](https://en.wikipedia.org/wiki/List_of_sugar_mills_in_Queensland): grown in Queensland, some in northern NSW |
| Houses on stilts | houses | QLD / NSW | H | [Queenslander (architecture)](https://en.wikipedia.org/wiki/Queenslander_(architecture)): Queensland and northern NSW |

Left out: the **bollards** (WA striped and brown-based, QLD black-and-yellow), QLD fluorescent sign
borders and NSW No Stopping signs. Commons has no free road-level photo of the bollards (its bollard
category is urban posts), so they stay in the `dep` tip. Also left out: the Wheatbelt, which looks
like any southern farmland from the road, and the Darwin red soil, folded into the savanna.

Photo notes: the Pilbara photo is a wildflower close-up with the ridge behind; replace it if a better free one turns up. The first Tasmania photo is near Launceston, the second at Huonville; the pole photos
are in Adelaide (Brompton, Norwood) and Darwin. Titles that name a place are never shown as text
(the spec's `alt` rule). One photo is a ported licence (CC BY 3.0 AU): the schema now accepts a
jurisdiction suffix, which `docs/licensing.md` allows ("any version").

**Street View links (2027-01-01, `docs/specs/street-view-links.md`).** Panoramas we chose ourselves, beside the photos.
Every spot was opened through its pinned link and looked at on 2027-01-01:

| Cue | Spot | Imagery | What it shows |
|---|---|---|---|
| `nullarbor` | Eyre Hwy, Yalata, SA | Nov 2026 | flat scrub to the horizon and a straight road |
| `top-end` | Litchfield Park Rd, NT | Sep 2026 | thin eucalypts, low palms, rust-red shoulders |
| `pilbara` | Karijini Dr, WA | May 2025 | a rust-red hill over pale grass |
| `mallee` | Mallee Hwy, Cowangie, VIC | Oct 2019 | low eucalypts with several stems from one base |
| `termite-mounds` | Great Northern Hwy, Mueller Ranges, WA | Oct 2025 | one rust-red mound in the grass; lower than a person, and in WA, not the NT |
| `nt-steel-poles` | South Terrace, Alice Springs, NT | Jul 2025 | a rusty steel pole with a cross-arm; the holes along the shaft cannot be made out |

Not found: `wa-yellow-posts` (about ten points: Broome, Geraldton, Northam, Gingin, Mandurah, Kalgoorlie, Carnarvon).

## Summary

Australia is an eight-unit map: the six states and two mainland territories, with Jervis Bay
Territory inside New South Wales and the far islands left off (owner chose states over ABS regions).
Its strongest clues are state roadside furniture (bollards, poles, sign posts), which go into the
`dep` tip and, where Commons has photos, the `vis` set (§10). Area codes group whole states (02 / 03 / 07 / 08), with the
next digit splitting 08 into Western Australia and South Australia–Northern Territory; four border
towns break the rule and are named. Nine south-eastern rivers pass the rivers test through bridge
signs and the Murray border. 97 cities, coverage-weighted toward highway towns. Sets: `dep`, `city`,
`riv`, `tel`, `vis`. Sources: Natural Earth (outline, rivers), GeoNames (towns), Wikipedia and Geoscience
Australia (codes, lengths), Plonk It (meta, facts only).
