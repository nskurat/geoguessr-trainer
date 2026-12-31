# Guatemala — country brief and data notes

Flag: the plain civil tricolour (blue–white–blue, no coat of arms), cut down from
[flag-icons 7.6.0, 4x3/gt.svg](https://github.com/lipis/flag-icons/blob/v7.6.0/flags/4x3/gt.svg), MIT
(notice in `../FLAGS-LICENSE.md`). The original carries the coat of arms (31 KB of paths); the
trainer only needs a 24 px picker flag, so the two stripes and the `#4997d0` blue are kept and
the emblem is dropped, as for Peru. Checked 2026-11-29.

Compiled 2026-11-29 for the trainer's Guatemala data. Confidence: **H** = counted or read from a
primary dataset or checked against a published list; **M** = well-established general
knowledge or a secondary source only; **L** = community GeoGuessr meta from memory,
unverified.

Network note: what was reachable while compiling: raw.githubusercontent.com (Natural Earth
mirror, libphonenumber metadata, flag-icons), download.geonames.org (GeoNames `GT.zip`),
en/es/be.wikipedia.org (raw wikitext) and skarnik.by / slounik.org / be.wikipedia.org for the
Belarusian terms. Not reachable: plonkit.net, geohints, geomastr, wikidata, the GitHub API,
ine.gob.gt pages and an Overpass query (406). **Every GeoGuessr-meta and Street View coverage
claim below is therefore M or L, from memory, not checked against the live game**; the owner's
own play is the check (see §11). Plonkit and geohints are not used as sources in any case
(policy: `docs/licensing.md`).

## 1. Coverage overview

- Official Street View came to Guatemala in April 2017: Guatemala City, Mixco, Quetzaltenango "and
  other cities and locations" (Wikipedia, "Google Street View coverage", citing the Google Earth Blog and Prensa Libre, 2017-04). **H**
  for the launch date; **nothing in this brief is verified about how far it was extended since.**
- What the brief assumes, **L** (not checkable from here): coverage follows the main
  highways, the capital area, Antigua, Lake Atitlán and the highland towns, Quetzaltenango,
  the Motagua valley (CA-9) to Puerto Barrios, and Flores–Tikal in Petén. It is thinner on
  secondary and gravel roads, and thin or patchy in northern Petén and in the Franja
  Transversal del Norte (Ixcán, Chisec–Raxruhá, Fray Bartolomé de Las Casas, Sayaxché).
  How much of Petén and the Franja is covered is **unknown to this brief**: it is the main
  question for the owner (§11).
- Consequence for the data: the city set is weighted to towns on the main roads (§7), and no
  department is dropped from the map, because the 22 departments are the units a player has
  to name whatever the coverage is. Departments with little coverage (Petén, parts of Alta
  Verapaz and Quiché) are still on the quiz: knowing that a place is "somewhere in the north"
  is worth points even if you land there rarely.
- Nothing is said here about camera generations or trekker coverage: not verifiable offline.

## 2. Regional signals, ranked by usefulness inside Guatemala

The owner finds Guatemala hard, and the difficulty is the same as in other Central American
countries: *which country* is easy, *where inside it* is not, and no regional plate or phone
signal helps. The ranking is by how much a signal narrows the position.

| # | Signal | Region it tells | In the trainer? | Conf. |
|---|---|---|---|---|
| 1 | **Landscape and vegetation**: highlands with maize and pine/oak (west, centre), steep volcanic Pacific slope with coffee, then flat sugar cane, palm oil and banana on the coast, dry thorn scrub and cactus in the Motagua valley and the east, cloud forest and cardamom in the Verapaces, flat karst jungle in Petén | One of the six landscape groups | The groups are the Area filter (§4); the zones themselves are not drillable on a map | M |
| 2 | **Volcanoes in the background**: Tajumulco and Santa María (Quetzaltenango/San Marcos), Atitlán, Tolimán and San Pedro on the lake, Agua, Fuego and Acatenango around Antigua, Pacaya south of the capital | Western or central highlands, often to a few tens of km | Not drillable (backlog, visual meta) | M |
| 3 | **Town names on road signs** (the next town and the distance in km) | Any region; the next big town narrows it to a department | `city` set | M |
| 4 | **Maya dress and language**: huipil patterns and men's clothes differ by municipality (K'iche', Kaqchikel, Mam, Q'eqchi', Ixil…); Q'eqchi' in the Verapaces and southern Petén, Mam and K'iche' in the west, Ladino dress in the east | Highlands vs east vs Verapaces | Not drillable (backlog, visual meta) | M |
| 5 | **River names on bridge signs** (Motagua, Polochic, Chixoy, Río Dulce…) | Pins a road to a valley | `riv` set | M |
| 6 | **Road numbering and km markers**: CA-1 (Pan-American: capital – Chimaltenango – Cuatro Caminos – Huehuetenango – La Mesilla, and east to Jutiapa / El Salvador), CA-2 (Pacific: Tecún Umán – Retalhuleu – Mazatenango – Escuintla – and east), CA-9 (Atlantic: capital – El Progreso – Zacapa – Puerto Barrios), CA-13 (Río Dulce – Poptún – Flores). Kilometre markers count from Guatemala City | A corridor, with the km giving the position along it | Not built here: candidate `road` set (§8) | M |
| 7 | **Place-name families** (§5): -tenango, Xe-/Chi- and Mayan endings in the highlands; El/La/Los names in the east | Broad halves | Tips only | M |
| 8 | **Plates**: the format is a vehicle-class letter plus three digits and three letters (P123ABC; P private, C commercial…); no department code, so no regional signal | None | No `plate` field (§3) | H |
| 9 | **Landline numbers on signs**: eight digits, no area code; the first digit separates the capital area (2, 6) from the rest (7) | None useful | No `tel` set (§3) | H |
| 10 | **Vehicles and street furniture**: repainted "chicken buses" (camionetas) on every highway, mototaxis (tuk-tuks) in town centres, pole types and road-marking details | Nationwide, perhaps a few regional tendencies | Not drillable (backlog, visual meta) | L |

## 3. Study-set decisions

| Set | Decision | Why |
|---|---|---|
| `reg` | **Skipped**, but the grouping is kept as an **Area filter only** (§4) | The six landscape groups carry real Street View signals; as a study set they would add a 6-item quiz that duplicates the Area filter |
| `dep` | **Enabled** — the 22 departments (Natural Earth admin-1), capitals as "Capital" | The units a player has to place; the Guatemala department and Sacatepéquez are small and must stay clickable (checked in the browser) |
| `city` | **Enabled** — 81 places (§7) | Road signs name the next town; the Franja and Petén need a few pins |
| `riv` | **Enabled** — seven rivers (§6) | The valleys carry the main roads (Motagua → CA-9) and the border rivers pin the edges |
| `tel` | **Skipped** | Closed 8-digit plan, no area codes: libphonenumber's metadata (Apache 2.0) has a single national pattern, landline `[267][2-9]\d{6}`, mobile `[3-5]\d{7}`; it has no geocoding file for +502. The first digit only separates the capital area (2, 6) from the rest of the country (7) and from mobiles. It fails the "unit granularity" rule (no zone is finer than, or even close to, a department). The 77xx/78xx/79xx exchange blocks may loosely follow regions, which is **unverified** (backlog) |
| `plate` | **Skipped** (no `plate` field, no `plateLabel`) | Wikipedia, "Vehicle registration plates of Guatemala": the number is a vehicle-class prefix plus 3 digits and 3 letters; no department code. A recent plate redesign changes the look, not the information |
| `nom` | **Skipped** | §5: only -tenango is a clean, recognisable ending; the rest is aldea-level or spread nationwide |
| `road` | **None** | The road-number set was dropped for every country on 2026-12-08 (`docs/specs/roads.md`); §8 keeps the CA routes as tip material |

## 4. Grouping: six landscape groups, Area filter only (a judgment call)

**Decision**: `regions.json` has six groups. They are *our own* study grouping by landscape,
**not an official level**, and they are an **Area filter only** (like Peru), not a `reg` study
set. The tips and credits say so.

| Key | Name | Departments | Landscape / Street View signal |
|---|---|---|---|
| ALO | Altiplano occidental | HU, QC, TO, QZ, SO, SM | Western highlands: volcanoes, Maya villages, terraced maize, steep roads, K'iche'/Mam dress, many -tenango/-tán names; the Pacific piedmont edge of SM and QZ is included |
| ALC | Altiplano central | GU, SA, CM | Capital basin and Antigua valley: the three volcanoes, dense Ladino and Kaqchikel towns, the most coverage |
| COS | Costa Sur | ES, SR, SU, RE | Pacific lowlands: flat, hot, sugar cane, palm oil, rubber, cattle; Santa Rosa mixes this with its highland (Cuilapa) side |
| ORI | Oriente | PR, ZA, CQ, JA, JU | Dry east: the Motagua valley, cactus and thorn scrub, Ladino dress, pine hills in Jalapa and Jutiapa, El/La/Los names |
| NOR | Verapaces e Izabal | AV, BV, IZ | Cloud forest, coffee and cardamom, Q'eqchi' (Verapaces) and the humid Caribbean side (Izabal); Baja Verapaz is dry |
| PET | Petén | PE | Flat karst jungle, one third of the country; Tikal and Flores |

Alternatives considered:

1. **The 8 official development regions** (Ley Preliminar de Regionalización, 1986: I Metropolitana,
   II Norte, III Nororiente, IV Suroriente, V Central, VI Suroccidente, VII Noroccidente,
   VIII Petén; list from Wikipedia, "Regions of Guatemala"). Rejected: they are
   administrative, players never meet them in the game, and they mix highland and coast
   (Central = Chimaltenango + Sacatepéquez + Escuintla; Suroccidente = the lake highlands plus
   the coast; Nororiente = Izabal with Zacapa and Chiquimula). They carry no Street View signal.
2. **No grouping at all.** A valid outcome (22 departments are manageable). Kept as the fallback
   if the owner prefers fewer inventions; removing the grouping is a one-file change
   (`regions.json`, `regionTerm` in both copies, the `regions` line in `index.ts`).
3. **The issue's landscape candidates as written** (Pacific lowlands / western highlands /
   eastern dry corridor / Verapaces / Caribbean / Petén). Close to what was built, with two
   changes: the Caribbean (Izabal alone) is merged into the Verapaces, because a one-
   department group is not a filter, and the central highlands (capital, Antigua,
   Chimaltenango) are split from the western ones because they look and behave differently
   (volcano trio, dense towns).

Open doubts (also in the PR): Petén is a one-department group, so its Area filter is a one-item
`dep` quiz (its seven cities make the `city` filter useful); mixed departments (SR, SM, QZ, BV,
IZ) are placed by their main landscape; the names are ours and Spanish, like Peru's "Norte".

## 5. Name patterns: checked, not enabled

GeoNames `GT.txt` (CC BY 4.0): 16,981 populated places, 320 of them municipal seats (PPLA/PPLA2).
(The engine takes beginnings too, and the wording is neutral since 2026-12-31: `docs/specs/name-patterns.md`, which
keeps Guatemala's as a tip.) The engine's `nom` set drills *endings* ("Ending → area", "Which ending is typical here?") and
needs several endings whose areas differ.

| Candidate | Result | Verdict |
|---|---|---|
| **-tenango** (Nahuatl) | 19 places, 16 of them municipal seats, all in the highlands and the Suchitepéquez piedmont: HU 5 (Huehuetenango, Jacaltenango, Colotenango, Santiago Chimaltenango, San Sebastián Huehuetenango), QC 3, SA 3 (Jocotenango, Alotenango…), SU 2 (Mazatenango, Cuyotenango), CM 2 (Chimaltenango, Acatenango), QZ 1, TO 1 (Momostenango), GU 1 | **Clean and recognisable**, but a single ending (highlands vs the rest) cannot carry a quiz that asks which of several endings is typical here |
| **-tán** | 48 places, 14 seats; HU 7 of the seats (Todos Santos Cuchumatán, San Mateo Ixtatán, San Miguel Acatán, San Sebastián Coatán, San Juan Atitán, Aguacatán, Tectitán), plus Uspantán QC, Malacatán SM, Huitán QZ, Jocotán and Camotán CQ, Teculután ZA, Santa María Ixhuatán SR | Concentrated in Huehuetenango but too few towns and too many outliers |
| -baj, -laj, -bal, -che (Mayan) | -baj 105 places (TO 20, QC 20, SO 16, BV 12…), -laj 73 (HU 35, SM 13…) | Real tilts to the highlands, but almost all are aldeas with no population: only Nebaj, Joyabaj and San Andrés Semetabaj are towns a player sees. Not recognisable on signs |
| -tepeque, -apa/-pa, -tlán, Spanish diminutives -ito/-illo | 15 / 19 seats over 9 / 11 departments | Spread nationwide |
| **Prefixes**: Xe-/Chi- | Share of a department's places: TO 21 %, SO 16 %, CM 15 %, AV 14 %, QC 13 %, QZ 8 %, BV 8 % against 6.5 % nationally (it also catches Nahuatl Chi- names such as Chiquimula and Chimaltenango) | A real tilt, but a prefix; the engine drills endings only |
| **Prefixes**: El/La/Los/Las | Share: SR 52 %, JU 51 %, JA 49 %, PR 46 % … TO 3 %, AV 8 %, SO 10 % | A real tilt (Spanish-named east and south-east vs the Maya west), same limitation |

The same precedent as Peru ("Quechua endings blanket the sierra"): `nom` stays off, and the
usable parts go into the tips (text only: -tenango, Xe-/Chi- and El/La/Los). Follow-up in
`docs/backlog.md`: a prefix/infix pattern kind for the name set, which would make Guatemala (and
several Maya-name languages elsewhere) worth enabling.

## 6. Rivers (rivers.json, riverCourses.json)

Natural Earth 1:10m draws the Motagua, Chixoy/Salinas and Usumacinta in `rivers_lake_centerlines`
and the Polochic, Pasión, Paz and the lower Dulce in the North America supplement
(`rivers_north_america`). Courses were cut to the country by `npm run build:outline -- guatemala`.

| River | Length | Source and notes | `lengthIsTotal` | Towns (source → mouth) | Conf. |
|---|---|---|---|---|---|
| Motagua | 486 km | en/es Wikipedia; the longest domestic river; the CA-9 valley. The last km is the Honduran border | no | San Agustín Acasaguastlán, Teculután, Gualán, Los Amates, Morales | H length / M towns |
| Polochic | 194 km | en Wikipedia; into Lake Izabal near 15.46°N 89.37°W; navigable to Panzós | no | Purulhá, La Tinta, Telemán, Panzós | H / M |
| Dulce | 43 km | en Wikipedia; Lake Izabal (Fronteras bridge) → El Golfete → Livingston, Bahía de Amatique; wholly in Izabal | no | Río Dulce (Fronteras), Livingston | M |
| Chixoy | 529 km | es Wikipedia, "including the Salinas stretch" (en gives no length; the Río Negro headwaters → Chixoy → Salinas on the Mexican border); wholly Guatemalan or on the border | no | Sacapulas, Playa Grande | M |
| La Pasión | 354 km | 353.9 km, INSIVUMEH via en Wikipedia; joins the Salinas to form the Usumacinta | no | Sayaxché | H / M |
| Usumacinta | 1,000 km | en Wikipedia / Britannica ("including the Salinas, Chixoy and Negro"); the es article says 850 km, so **M**; Guatemala has only the border stretch, then it runs on through Mexico | **yes** | Frontera Corozal (Mexican bank) | M |
| Paz | 134 km | en Wikipedia; sources in the Quezalapa hills, border with El Salvador for most of its course | **yes** | Zapotitlán | H / L |

- **`lengthIsTotal`** is set for the Usumacinta (it leaves the country, so the info card says
  "in total, not just in Guatemala") and the Paz (it is a shared border river). It is not set
  for the Chixoy: the whole river is Guatemalan, with its last stretch (the Salinas) on the
  Mexican border.
- **The Dulce is stitched by hand** in `rivers.json` (18 points) from Natural Earth's Polochic
  line (which carries the lake and El Golfete) and its short "Dulce" piece. The script cannot
  select it by name: an Argentine river of the same name sits in the same Natural Earth layer.
- **Not drawn** (absent from Natural Earth 1:10m): the **Samalá** (145 km), the **Suchiate**
  (161 km, the Mexican border on the Pacific) and the **Cahabón** (196 km). Backlog entry. The
  Cuilco and the Sarstún are drawn by Natural Earth but were left out: no length source in
  reach for the Cuilco, and the Sarstún's course (Belize border) is sparse with no town on it.
  They are the first candidates to add once a length source is found.
- **River towns** are the GeoNames places within about 3 km of Natural Earth's course, kept to
  towns known to sit on the river and ordered source → mouth. The lists are short (one to
  five towns) because the Natural Earth courses are generalised and many river villages are
  not worth a quiz pin. The Chixoy and Usumacinta lists are thin: the Chixoy runs through
  hardly populated country, and the Usumacinta's only town on the border stretch is the
  Mexican Frontera Corozal (about 0.6 km from the course; a Guatemalan bank town could not be
  identified). Zapotitlán on the Paz is **L**: Natural Earth puts the course 3 km off.
- Disagreements between sources (Chixoy 529 km vs none in en; Usumacinta 1,000 vs 850 km) are
  flagged in the PR; the chosen values are the ones that include the same stretches.

## 7. Cities (cities.json)

- **81 places**: tier 1 = the 22 departmental capitals (*cabeceras*, one per department,
  so every department has a pin on the map); tier 2 = 59 more, each a town a player is
  likely to see. The target in the issue was "tier 1 ≈ 20, every capital": all 22 capitals are tier 1
  and the 59 others stay tier 2, so the big suburbs (Mixco, Villa Nueva) show their name only
  when zoomed in.
- Weighted to towns on the main roads and in the areas players see most: the capital area
  (Mixco, Villa Nueva, Amatitlán, San Lucas Sacatepéquez), CA-1 (Tecpán, Nahualá,
  Chiantla, La Mesilla), Lake Atitlán (Panajachel, Santiago Atitlán, San Pedro
  La Laguna, San Lucas Tolimán), the Quetzaltenango and Totonicapán highlands, CA-2 and the
  Pacific coast (Santa Lucía Cotzumalguapa, Tiquisate, Champerico, Puerto San José, Coatepeque,
  Ciudad Tecún Umán), CA-9 and the east (Esquipulas, Río Hondo, Gualán, Morales, Los Amates,
  Livingston, El Estor, Río Dulce), the Verapaces (San Pedro Carchá, San Juan Chamelco, Tactic,
  Rabinal, Lanquín, Chisec, Fray Bartolomé de Las Casas, Panzós) and Petén (San Benito, Poptún,
  Sayaxché, La Libertad, Melchor de Mencos), with Playa Grande for the Ixcán.
- Names are the official Spanish ones with accents (Quetzaltenango, Cobán, Sololá, Mazatenango,
  Río Hondo). "Xela" for Quetzaltenango is a tip only. Deliberate choices: **Río Dulce** for the
  town whose official name is Fronteras (the signs say Río Dulce), **Antigua Guatemala** for the
  Sacatepéquez capital, **Ciudad de Guatemala** for the capital (the department is "Guatemala").
- Coordinates are GeoNames (CC BY 4.0), rounded to 3 decimals; the ones used for department
  capitals are the municipal-seat points.
- Several towns share a name across departments (San Pedro Sacatepéquez in San Marcos and in
  Guatemala; two Playa Grandes): only the one a player is likely to meet is in the list.

## 8. Roads (tip material only)

The road-number set was dropped on 2026-12-08 (`docs/specs/roads.md`); these facts can feed
tips. The main routes:
**CA-1** (Pan-American: the capital – Chimaltenango – Cuatro Caminos –
Huehuetenango – La Mesilla, and CA-1 Oriente towards Jutiapa and El Salvador), **CA-2** (Pacific
coast: Tecún Umán – Retalhuleu – Mazatenango – Escuintla – and east), **CA-9** (Atlantic:
the capital – El Progreso – Zacapa – Puerto Barrios) and **CA-13** (Morales – Río Dulce –
Poptún – Flores). Kilometre markers count from the capital (km 0): a player who reads "km 94 CA-1"
knows how far along the Pan-American they are. This is **M**; no OSM data is used.

## 9. Signals the engine cannot express yet (also in `docs/backlog.md`)

Landscape zones, volcano silhouettes, chicken buses and tuk-tuks, pole and road-marking details,
Maya dress by municipality, the km-marker system and departmental road codes. They feed
`docs/specs/landscape.md`. All are **L/M**: the data lives in the player's head, not on the
map.

## 10. Sources and licences

| Source | Used for | Licence | Checked |
|---|---|---|---|
| Natural Earth 1:10m admin-1, rivers_lake_centerlines, rivers_north_america, 110m admin-0 (via github.com/nvkelso/natural-earth-vector) | Department outlines, river courses, the picker's locator map | Public domain | 2026-11-29 |
| GeoNames `GT.zip` (download.geonames.org) | Town coordinates, name-pattern counts | CC BY 4.0, credited in the footer of `copy.en.ts` and `copy.be.ts` | 2026-11-29 |
| Wikipedia, "Vehicle registration plates of Guatemala", "Regions of Guatemala", "Departments of Guatemala", "Telephone numbers in Guatemala", "Google Street View coverage", and the river articles (Motagua, Polochic, Chixoy, Pasión, Usumacinta, Paz, Río Dulce) in en/es | Facts only: plate format, the 1986 regions, department list, Street View launch date, river lengths | CC BY-SA, a reference for facts only; no prose, table or image copied | 2026-11-29 |
| Google libphonenumber `PhoneNumberMetadata.xml` (github.com/google/libphonenumber) | The Guatemalan number patterns, to justify skipping `tel` (not bundled) | Apache 2.0 | 2026-11-29 |
| flag-icons 7.6.0 `4x3/gt.svg` | The flag (stripes and blue only; emblem dropped) | MIT, notice in `../FLAGS-LICENSE.md` | 2026-11-29 |
| be.wikipedia.org (Гватэмала, Карыбскае мора, Мексіканскі заліў, Гандурас, Мексіка); skarnik.by, slounik.org | Belarusian terms; see `src/i18n/README.md` | Reference only | 2026-11-29 |
| INE Guatemala, SIT / INSIVUMEH | Named as references for the department list and river lengths; not opened (blocked) and not bundled | n/a | 2026-11-29 |
| Own work | Tips, the grouping, the name-pattern analysis, the hand-picked city and river-town lists, the stitched Dulce | Author: this repository | 2026-11-29 |

No OpenStreetMap (ODbL), no CC BY-SA data and no Google imagery were used.

## 11. Open questions for the owner

1. **Coverage** (§1): how much of Petén and the Franja Transversal del Norte is actually covered
   in the live game? Nothing here is verified; the city list's weighting follows memory.
2. **The grouping** (§4): six landscape groups (Area filter only), the official eight, or none.
3. **The flag** (no coat of arms), as for Peru.
4. **`nom` and `tel` skipped** (§3, §5): confirm, or ask for a prefix pattern kind (backlog).
5. **River towns** (§6): the Chixoy and Usumacinta lists are short and the Paz's Zapotitlán is
   L; the missing Pacific rivers (Samalá, Suchiate) need a hand-drawn source.
6. **GeoGuessr meta** (§2 rows 1, 2, 4, 10) is from memory; please correct it from your own
   Guatemala experience.
