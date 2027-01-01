# Peru — country brief and data notes

Flag: [flag-icons 7.6.0, 4x3/pe.svg](https://github.com/lipis/flag-icons/blob/v7.6.0/flags/4x3/pe.svg),
MIT (notice in `../FLAGS-LICENSE.md`), copied unchanged; checked 2026-11-28. This is
the plain civil flag, chosen for its everyday use and legibility at picker size.

Compiled 2026-11-26 for the trainer's Peru data. Confidence: **H** = two independent
sources or an official/primary text; **M** = one good source (or Wikipedia only);
**L** = search-engine summary only or inference. Facts read only through a WebSearch
summary (the page itself could not be fetched) are marked *(summary)*.

Network note: only en/es Wikipedia, plonkit.net and geohints.com could be fetched
(geohints' Peru page returned 403). SUNARP, MTC, OSIPTEL, INEI and the dealer/press pages
were seen only through WebSearch summaries.

## 1. Coverage overview

- Coverage is concentrated in the **west** (coast and Andes) and on the main highways.
  The Amazon has only isolated pockets: **Iquitos** (Gen 3 only, no road link to the rest),
  **Pucallpa** and the 5N/Federico Basadre road, **Tarapoto**/San Martín, and the
  **Interoceánica (30C)** to Puerto Maldonado and Iñapari (Gen 3 white car, partly Gen 4). [Plonk It, M]
- Generations: Gen 3 (black or white car), Gen 4, and Gen 4 "smallcam" (lower mount).
  A white car also covers the Aguas Calientes–Machu Picchu road; a trekker covers the
  Cusco–Aguas Calientes railway. [Plonk It, M]
- Highways: 1 (Panamericana, N/S), 3 (Andean longitudinal) and 5 (Fernando Belaúnde,
  selva edge) are the long north–south axes; route numbers rise from north to south.
  1N/S is divided only near Lima. [Plonk It, M]

## 2. Regional signals, ranked by usefulness inside Peru

| # | Signal | Why it splits the country | Conf. |
|---|---|---|---|
| 1 | **Landscape zone** (costa desert / sierra / selva) | Tells you the band at a glance; dry flat desert near Piura, Ica–Arequipa–Tacna "Chilean" desert, altiplano around Puno and Lake Chinchaycocha, rainforest east. | H (Plonk It + geography) |
| 2 | **Road / highway number** and km markers | Black-and-white concrete km posts, some show the route number near towns; numbers rise N→S. | M (Plonk It) |
| 3 | **Town names on signs and painted political walls** | Directly drillable: the `city` set. | — |
| 4 | **Landline area code** on shop signs | One 2-digit code per region (Lima/Callao/Lima region share 01). Exact region when seen, but most signs now show 9-digit mobiles. | H (Wikipedia + MTC chart cited there) |
| 5 | **Regional crops and vegetation** | Sugar cane Chiclayo–Trujillo, olives in Tacna, coconut/banana north coast, pine plantations in the sierra, red soil around Cusco/Ayacucho/Cajamarca/Tarapoto, volcanoes only in the Arequipa south-east. | M (Plonk It) |
| 6 | **Architecture** | Red brick and blue glass near Lake Titicaca; overhanging roofs with wooden supports in the north; colonial + brick in Cusco. | M (Plonk It) |
| 7 | **Pole stickers** | Yellow vertical numbers on the north coast and in Tacna; horizontal sticker with a city code (e.g. CH = Chimbote). | M (Plonk It) |
| 8 | **Mototaxis** | Open-front type mostly in the north and Amazon-adjacent areas; Puerto Maldonado drivers in yellow vests; inverted-J lamp posts in Lima. | M (Plonk It) |
| 9 | **Moquegua bollard** | Cylindrical with black-yellow top stripe, unique to Moquegua. | M (Plonk It) |
| 10 | **River valley** | Andean and selva roads follow rivers (Callejón de Huaylas = Santa, Sacred Valley = Urubamba, Carretera Central = Rímac, Huallaga valley road Huánuco → Yurimaguas). Town names almost never contain the river. | M |
| 11 | **Plate first letter** | Registry zone letter (see §4). Plates are blurred by Google and Lima letters A–F dominate everywhere, so low practical value. | M–H for the table, L for Street View usefulness |

Myths / pitfalls:
- "The plate letter tells the region": only the **registry zone** (13–14 zones, several
  regions share a letter), and the vehicle may have been registered anywhere; Zona IX
  (Lima-Callao) holds well over half the national fleet *(summary, L)*.
- "Area codes on phone numbers": mobile numbers are non-geographic nationwide since
  4 Sept 2010; only landlines carry a code. [Wikipedia, M]
- The Lima region outside the capital (Huacho, Barranca, Cañete) also uses **01**, not a
  separate code. [Wikipedia table "1 = Lima and Callao" + INEI/Congreso directories listing
  Huacho, Barranca and Cañete numbers as 01-… *(summary)*, M]

## 3. Study-set decisions

| Set | Decision | Reason |
|---|---|---|
| `reg` | **Skipped**; the grouping stays as the Area filter only (§6, 2026-11-28 review) | Peru has no official tier between nation and region; the 5-zone study grouping carries some signals but its names are ours and it cuts across costa / sierra / selva, so drilling it teaches little. |
| `dep` | **Enabled** | The 24 regions + Lima/Callao are the map backbone; plate letters shown where verified. |
| `city` | **Enabled** | Town names on signs and painted walls are the most common exact clue; 79 cities weighted to covered roads. |
| `tel` | **Enabled** | Codes are strictly regional and printed on older shop/hotel/school signs; one code = one region (01 = whole Lima department + Callao). Value is moderate because mobiles dominate. |
| `riv` | **Enabled (limited)** | Not for river-named towns (there are almost none) but because covered Andean/Amazon roads run along a few valleys; 6 rivers only. |
| `nom` | **Skipped** | Quechua toponyms (-pampa/-bamba, -marca, -cocha) blanket the whole sierra and do not split it; the Aymara zone is essentially Puno, already obvious from the altiplano/Titicaca landscape; Amazonian "Puerto …" names are also used on the coast (Puerto Eten, Puerto Pizarro) and the selva has little coverage. Nothing passed the "regional and defensible" bar with sources I could verify. |

## 4. Plates (departments.json `plate`)

2010-onward plates: the **first character is the registry zone** (SUNARP Zona Registral),
letters reassigned in January 2010; E = special plates (government, police, diplomatic…). [en + es Wikipedia, citing DS 017-2008-MTC Annex II, H]

| Letter | Regions | Sources |
|---|---|---|
| A, B, C, D, F | Lima, Callao (and the Lima region: Huacho office belongs to Zona IX *(summary)*) | Wikipedia en/es; Hyundai, Kia, Libero blogs *(summary)* |
| H | Áncash | same |
| L | Loreto | same + DS 021-2025-MTC annex (Zona IV Iquitos) *(summary)* |
| M (then K) | Amazonas, Cajamarca, Lambayeque | Wikipedia; DS 021-2024-MTC: Zona II Chiclayo uses K after M is exhausted *(summary)*. Hyundai's list omits Lambayeque under M. |
| P | Piura, Tumbes | Wikipedia; blogs; DS 021-2025 annex (Zona I Piura) *(summary)* |
| S | San Martín | Wikipedia; Kia; MTC annex (Zona III Moyobamba) *(summary)* |
| T | La Libertad | Wikipedia; blogs |
| U | Ucayali | Wikipedia; Kia; MTC annex (Zona VI Pucallpa) *(summary)* |
| V | Arequipa | Wikipedia; blogs |
| W | Huánuco, Junín, Pasco | Wikipedia; blogs |
| X | Apurímac, Cusco, Madre de Dios | Wikipedia; blogs; MTC annex *(summary)* |
| Y | Ica | Wikipedia; blogs |
| Z | Moquegua, Puno, Tacna | Wikipedia; blogs |

**Left out: Ayacucho and Huancavelica.** Wikipedia and the blogs give both as Y (with Ica),
but a summary of the DS 021-2024-MTC zone table lists Huancavelica under Zona VIII
(Huancayo, i.e. W) and a summary of the 2025 annex gives Zona XIV (Ayacucho) a different
letter (I). Unresolved without the official annex, so no `plate` for AYA/HUV.

## 5. Phone (phone.json)

Primary source: the [MTC area-code chart][mtc-codes] (codes in force since 1 March
2003). The [English Wikipedia table][peru-phone-wiki] was the reference used to
compile the data. Lima/Callao landlines have 7 digits, the rest 6.
Display format: with the trunk 0, as printed on Peruvian signs and dialled domestically
("01", "044", "084"). First digit groups: 04 Amazonas/San Martín/Áncash/La Libertad;
05 Puno/Tacna/Moquegua/Arequipa/Ica; 06 Ucayali/Huánuco/Pasco/Junín/Loreto/Ayacucho/Huancavelica;
07 Tumbes/Piura/Lambayeque/Cajamarca; 08 Madre de Dios/Apurímac/Cusco. Hues share a base
per first digit (±12–15). `borderDepartements` left empty: every zone is a single region
(except 01), so "zone borders" are just region borders. No 2024–2026 change to geographic
codes found (searches only turned up the new 500 commercial prefix, DS 018-2026-MTC,
and portability rules) *(summary, M)*.

## 6. Grouping (regions.json)

Polling firms report Peru as Lima + Norte / Centro / Sur / Oriente (Ipsos' sheets use
finer costa/sierra strata plus Oriente *(summary)*). There is no single official mapping,
so this is a **study grouping**, chosen to match what a player sees:

- **LYC Lima y Callao** — LMA, LIM (one landline code, one plate block, same coastal look).
- **NOR Norte** (Trujillo) — TUM, PIU, LAM, LAL, CAJ, ANC: north coast + northern Andes.
- **CEN Centro** (Huancayo) — HUC, PAS, JUN, HUV, AYA: central sierra (Mantaro valley,
  Chinchaycocha, rocky outcrops Junín→Ayacucho per Plonk It).
- **SUR Sur** (Arequipa) — ICA, APU, CUS, ARE, PUN, MOQ, TAC: southern desert coast (Ica
  grouped here for its Chile-like desert, per Plonk It) and southern Andes/altiplano.
- **ORI Oriente** (Iquitos) — AMA, SAM, LOR, UCA, MDD: Amazonian regions.

Judgement calls: Ica (Centro in some schemes), Madre de Dios (often "Macro Sur"),
Amazonas (Andean Chachapoyas but selva Bagua) and Ayacucho.

**Decision (2026-11-28 review): keep the grouping as the Area filter only; drop the `reg`
study set.**

- Why keep it as a filter: its groups share clues a player sees, so learning regions and
  cities one group at a time is learning things that go together. Lima y Callao is one
  landline code (01) and one plate block (§4, §5); Oriente is the selva (§2 #1, **H**);
  Norte has the north-coast pole stickers, overhanging roofs and open-front mototaxis, Sur
  the Chile-like desert from Ica to Tacna, the volcanoes and the altiplano (§2, Plonk It,
  **M**). The Learn map colours the regions by group.
- Why no `reg` set: the names (Norte, Centro, Sur) are ours, not on signs, and Norte and Sur
  each mix coast and sierra, so the first thing a Peruvian panorama tells you (costa,
  sierra or selva, `docs/specs/landscape.md`) is not what the set drills. Drilling "which
  group is Áncash in?" teaches the partition only.
- Open alternative for the owner: drop the grouping entirely once the costa / sierra /
  selva layer (`docs/specs/landscape.md`) exists, since that layer is the landscape
  grouping players really use. Until then the filter keeps the 25 regions and 79 cities
  learnable in coherent chunks.
- Saved settings with `set: 'reg'` fall back to the first offered set (`dep`); a saved Area
  stays valid. Old `reg|…` progress records stay in localStorage, unused.

## 7. Files and sources

- **departments.json** — 25 units (Callao merged into LMA "Lima Metropolitana y Callao",
  coordinator decision). Capital coordinates from Wikipedia (en `{{coord}}` or es page
  coordinates), cross-checked against Natural Earth populated places (≤3 km except where
  NE is coarse). Lima uses Wikipedia's city point (−12.060, −77.038), ~1.5 km south of the
  Plaza Mayor.
- **cities.json** — 79 cities (21 tier 1). Coordinates: Wikipedia (en/es), checked against
  Natural Earth; every point verified inside its region with the NE admin-1 polygons
  (Iñapari sits on the border line). Corrections made: Caraz (es page point was 7 km off;
  en value used), Tarapoto/Casma/Satipo (NE 6–13 km off; Wikipedia used).
  **Chincha Alta** (−13.42, −76.14) is uncertain by ~3 km: Wikipedia says −13.45, NE −13.42.
  Chosica was dropped from cities (it is in Lima Province, but its point falls on the
  coarse NE boundary on the Huarochirí side); it remains a Rímac river town.
- **rivers.json** — 6 rivers, 39 towns. Lengths: Amazonas 7062 km total (es WP); Ucayali
  1771 km (es WP "sólo Ucayali"; en WP says 2238 incl. other reckonings); Huallaga 1138 km
  (es WP; en 1100); Urubamba 862 km (es WP citing INEI Compendio 2001; en/FAO 724);
  Santa 347 km (es WP); Rímac 160 km (es WP; en says 204). Towns on each river taken
  from the es/en river or town articles: Santa (es Río Santa; Recuay, Santa town articles),
  Huallaga (es Río Huallaga lists Ambo, Huánuco, Tingo María, Tocache, Juanjuí, Bellavista,
  Picota, Chazuta, Yurimaguas; Aucayacu article), Urubamba (es Río Urubamba: Combapata,
  Urcos, Pisac, Calca, Urubamba, Ollantaytambo, Aguas Calientes, Quillabamba, Sepahua,
  Atalaya), Rímac (es Río Rímac and district articles), Ucayali (en/es: Atalaya, Pucallpa,
  Contamana, Requena), Amazonas (Iquitos, Indiana, Caballococha, Santa Rosa articles).
  `course: []` for Amazonas, Ucayali, Huallaga, Santa (Natural Earth). Hand courses:
  **Urubamba** — source near Abra La Raya (approximate, L), then Sicuani … Sepahua town
  points, mouth at Atalaya from en WP (−10.702, −73.754); the Quillabamba→Echarati→Pongo de
  Mainique (WP point)→Camisea→Sepahua stretch is straight-line between known points, so
  expect a few km of error there. **Rímac** — Ticlio (WP) as headwater proxy, town/district
  points, mouth at Callao (−12.032, −77.137; L — en WP's "mouth" coordinate is actually
  Chosica). Mantaro left out: its U-shaped lower course could not be waypointed reliably
  (its source −10.921, −76.279 and mouth −12.263, −73.979 are known from es/en WP).
- **phone.json** — §5. **regions.json** — §6. **copy.en.ts** (and its translations, copy.<lang>.ts) — tips written from this brief.
- Plonk It Peru guide: https://www.plonkit.net/peru (updated 2026-06-23)
- https://en.wikipedia.org/wiki/Telephone_numbers_in_Peru
- https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Peru ;
  https://es.wikipedia.org/wiki/Matr%C3%ADculas_automovil%C3%ADsticas_de_Per%C3%BA
- DS 021-2024-MTC (https://lpderecho.pe/modifican-reglamento-placa-unica-nacional-rodaje-incluir-nuevas-categorias-decreto-supremo-021-2024-mtc/) and
  DS 021-2025-MTC annex (https://actualidadcivil.pe/normas-legales/anexo-decreto-supremo-021-2025-mtc/a19220cb-22f8-4402-9719-891be53ce86d) *(summary)*
- Hyundai Perú (https://hyundai.pe/blog/significado-placas-vehiculares-peru/), Kia Perú
  (https://www.kia.com/pe/util/news/significado-placas-vehiculares.html), Libero *(summary)*
- Sunarp Huacho / Zona IX (https://www.gob.pe/institucion/sunarp/noticias/1415081-programa-sunarp-te-escucha-llego-a-huacho) *(summary)*
- INEI directory (https://www.inei.gob.pe/media/archivos/Directorio_ODEI-OZEI.pdf), Congreso
  municipal directory (https://www3.congreso.gob.pe/Docs/Otamdegrl/files/directorio/dlimaprov926.pdf) for 01 in Lima region *(summary)*
- es/en Wikipedia articles of each river and town named above; Natural Earth 10m populated
  places and admin-1 (public domain).

## Sources and licences

Audit: 2026-11-28. History: `d767412` introduced generated geometry, `2dcb5ad`
introduced the phone and region data, `dd8bec7` added the full study sets and source
notes, and `249f9a0` added bilingual copy. This table distinguishes the primary
reference for a fact from the source actually used to compile it.

| Data file / asset | Source | Licence | How it was used | Credit required (y/n) | Status |
|---|---|---|---|---|---|
| `outline.json` | [Natural Earth vector data][peru-ne], 1:10m admin-1 and national outline; `scripts/build-outline.ts` | [Public domain][peru-ne-terms] | Derived, projected and simplified; Callao dissolved into Lima Metropolitana | n — credited in both footers | OK |
| `riverCourses.json` | Natural Earth 1:10m rivers and lake centerlines; `scripts/build-outline.ts` | Public domain | Derived geometry for Amazonas, Ucayali, Huallaga and Santa | n — credited in both footers | OK |
| `regions.json` | Trainer-authored grouping by Claude Opus 5.5 with coordinator decisions (§6); [Plonk It Peru][plonk-peru] for landscape context | Trainer work (MIT); guide licence not relied on | Original grouping, names and colours; guide used for facts only | n | OK |
| `departments.json` | Natural Earth IDs/outlines; English and Spanish Wikipedia capital articles, checked against Natural Earth populated places (§7) | Public domain geometry reference; Wikipedia CC BY-SA text not used | Facts: administrative units, capitals and individual coordinates, with a trainer-specific Lima/Callao unit | n | OK |
| `cities.json` | Individual English/Spanish Wikipedia articles and Natural Earth populated places/admin-1 checks (§7) | Wikipedia CC BY-SA text not used; Natural Earth public domain | Facts: town names, locations and assignments; trainer selection and tiers, not a guide list | n | OK |
| `phone.json` | Primary: Peru Ministry of Transport and Communications, [MTC national numbering area-code chart][mtc-codes] (archived copy linked by the secondary [Wikipedia table][peru-phone-wiki]); Lima province notes in §7 | Official facts; Wikipedia text CC BY-SA, not bundled | Complete factual code list in code order, with domestic `0`, trainer colours and a Lima split to fit study units | n | OK — accepted by owner under the complete-facts rule; primary citation added |
| `rivers.json` | English/Spanish Wikipedia river and town pages, e.g. [Huallaga](https://es.wikipedia.org/wiki/R%C3%ADo_Huallaga), [Urubamba](https://es.wikipedia.org/wiki/R%C3%ADo_Urubamba) and [Rímac](https://es.wikipedia.org/wiki/R%C3%ADo_R%C3%ADmac); see §7 for waypoint details | Wikipedia CC BY-SA text not used; trainer hand courses (MIT) | Facts: lengths, outlets, town locations/river associations. Claude Opus 5.5 connected approximate headwater and mouth points and published town/landmark coordinates for Urubamba and Rímac; no map tracing documented. Huallaga's town drill omits towns in the article and adds Aucayacu from its own article | n | OK |
| `landscape.json` (zones) | Trainer-drawn lines (§9) derived from [NOAA ETOPO1][etopo] 1′ elevation via [ERDDAP `etopo180`][etopo-erddap]; checked against [Geography of Peru][geo-peru] and [Plonk It Peru][plonk-peru] | ETOPO1 public domain (US Government); polygons trainer work (MIT) | Elevation thresholds and smoothing in a scratch script; only the simplified lines are bundled, never the grid | n — credited in every footer as good practice | OK — owner gate G2 |
| `landscape.json` (examples) | English Wikipedia article of each town (altitude, setting) plus ETOPO1 at the point | Facts only; no Wikipedia text copied | 24 places chosen by the trainer; `why` lines written in our own words | n | OK — owner gate G2 |
| `landscape.json` (zone photos), `cues.json` (cue photos) | [Wikimedia Commons](https://commons.wikimedia.org/) files listed in §10, linked by file title | CC BY-SA 2.0 / 4.0 and public domain, per file | Linked and shown unmodified, never bundled; author and licence beside each photo, Commons in the footer | y — beside each photo | OK — replaced the 2026-12-11 drawings |
| `cues.json` (text) | [Plonk It Peru][plonk-peru] (facts), §9 zone method | Trainer work (MIT); guide expression not used | 16 cues in our own words; regions chosen by the trainer | n | OK |
| `copy.en.ts`, `copy.be.ts` | Trainer copy based on this brief and Belarusian port; Plonk It Peru and the telephone article used for factual comparisons | Trainer work (MIT); guide and Wikipedia expression not licensed for this use | Workflow tips and translations of trainer data; spot checks on mobile/landline wording and coastal-road guidance did not identify a close copy | n | OK |

The Wikipedia telephone table was checked on the audit date; its footnote identifies
the MTC chart, but the archived PDF could not be opened from this environment. No
separate primary-source row-by-row verification is claimed.

[peru-ne]: https://github.com/nvkelso/natural-earth-vector
[peru-ne-terms]: https://www.naturalearthdata.com/about/terms-of-use/
[plonk-peru]: https://www.plonkit.net/peru
[mtc-codes]: https://web.archive.org/web/20110104160930/http://www.mtc.gob.pe/portal/avm2/codigos.pdf
[peru-phone-wiki]: https://en.wikipedia.org/wiki/Telephone_numbers_in_Peru
[etopo]: https://www.ncei.noaa.gov/products/etopo-global-relief-model
[etopo-erddap]: https://coastwatch.pfeg.noaa.gov/erddap/griddap/etopo180.html
[geo-peru]: https://en.wikipedia.org/wiki/Geography_of_Peru

## 8. Backlog: signals the engine cannot express

- **Landscape sub-zones**: the three bands are the `land` set (§9) and the cues inside them the
  `vis` set (§10). Titicaca brick towns, sugarcane fields and Tacna olives have a Street View spot and no free photo (§10).
- **Highway numbers** (1N/1S, 3N/3S, 5N/5S, 22, 26, 28B, 30C…) with km markers — tip material only (the road set was dropped, `docs/specs/roads.md`).
- **Coverage map** — Amazon gaps, Iquitos as an island, trekker/train lines — to down-weight uncovered areas.
- **Pole-sticker city codes** (north coast, Tacna) and yellow vertical pole numbers.
- **Moquegua bollard**, Lima inverted-J lamp posts, Puerto Maldonado yellow-vest mototaxis, open-front mototaxis in the north.
- **Crops and soil**: sugar cane, olives (Tacna), red soil zones, pine plantations, volcanoes (Arequipa only).
- **Architecture**: Titicaca red brick + blue glass, northern overhanging roofs.
- **Plate letter blocks** as their own drill (zone → several regions), if ever useful; needs the official 2025 annex to settle Ayacucho/Huancavelica.
- **Mantaro river** course (needs a proper source for its lower loop) — valuable for the Jauja–Huancayo valley.

## 9. Landscape zones: costa / sierra / selva (`land` set, 2026-12-11)

Decisions: `docs/specs/landscape.md` (owner gate G1, P1–P12). Confidence **H** for
the three broad bands (§2 #1); the borders are deliberately approximate.

**Method.** NOAA ETOPO1 (1′, public domain), fetched as a 2′ subset (lat −19…1, lon −82…−66)
from ERDDAP `etopo180` on 2026-12-11, kept outside the repository. On that grid:
1. *High Andes* = elevation ≥ 2,000 m, then a morphological closing of radius 2 cells (≈ 7 km),
   so narrow inter-Andean valleys stay sierra.
2. *Costa* = land below 1,000 m connected to the Pacific without crossing the high Andes.
3. *East lowlands* = land outside the high Andes connected to the eastern edge (Brazil, Bolivia).
4. For every grid row: line A = the eastmost costa cell west of the high Andes; line B = the
   westmost east-lowland cell. A median over ±6 rows (±0.2°) smooths both lines, then
   Douglas–Peucker at 0.05° simplifies them (63 and 62 points).
5. Polygons: costa = west of A, sierra = between A and B, selva = east of B, each closed by
   a frame outside Peru (clipped to the outline on the map). The zones share their borders
   exactly, so every point in Peru is in exactly one zone.

Other settings tried (radius 2–4, high 1,800–2,300 m) against 44 reference towns: radius 2 /
2,000 m was best (one miss, Oxapampa). Wider closings pulled the selva border east across
Tingo María, La Merced and Quillabamba; the first row rule put Chiclayo in the sierra.

**Known simplifications.** Bagua and Jaén (warm Marañón trench) fall in selva. Arequipa and
Moquegua are dry but sierra (the costa stops near 1,000 m). Oxapampa, a forest town at
1,800 m, falls in sierra. North of about −6° the selva border follows the Cordillera del Cóndor
side, not a forest edge. All of these places are excluded from Practice.

**Practice examples (24).** Each lies inside its zone and at least 25 km from a border for the
narrow costa, at least 40 km for sierra and selva (distances on the simplified lines):
- costa: Piura 74, Chiclayo 59, Trujillo 31, Chimbote 43, Lima 26, Pisco 37, Camaná 38, Ilo 32 km.
- sierra: Cajamarca 57, Huaraz 49, Cerro de Pasco 100, Huancayo 89, Ayacucho 64, Andahuaylas 65,
  Cusco 47, Puno 173 km.
- selva: Iquitos 516, Yurimaguas 123, Tarapoto 77, Juanjuí 59, Pucallpa 180, Atalaya 124,
  Puerto Maldonado 149, Aguaytía 63 km.

Coordinates are rounded to 0.01° from the towns' Wikipedia articles; each example cites its
article and ETOPO1, all checked on 2026-12-11. `validate:data` proves each one lies inside its
zone only.

**Excluded (ambiguous or too near a border):** Nazca (2 km), Tacna (11), Ica (15), Mollendo (15),
Satipo (16), Chincha Alta (20), Tingo María (22), Quillabamba (25, eastern slope); Tumbes
(green mangrove coast, unlike the rest of the costa); Huánuco (dry valley next to the forest);
Oxapampa, Jaén, Bagua Grande, Chachapoyas, Moquegua, Arequipa (see the known simplifications).

**Drawings** (2026-12-11, removed 2026-12-12): three schematic SVGs, replaced on the zone cards by
Commons photos (§10).

## 10. Visual cues inside the zones (`vis` set, 2026-12-12)

Why: the owner judged the three bands alone "not enough" and asked for Indonesia-style cues with
free photos (`docs/specs/visual-cues.md`, approved by the owner on 2026-12-12). The band
says which third of the country; the cues inside it narrow the region, which is how Plonk It's
Peru region clues work.

**Cue sources.** Every cue is from [Plonk It Peru][plonk-peru] step 2 or 3 (read 2026-12-12) and
matches the zone method of §9 and [Geography of Peru][geo-peru]: Tumbes dry forest, the flat
Piura desert, the barren Ica–Arequipa–Tacna desert, Arequipa's volcanoes, coastal valleys between
bare hills, shrubby northern mountains, overhanging roofs on wooden posts in the north, the flat
puna of Puno and Lake Junín (Chinchaycocha), the Jauja–Huancayo valley, red soil around Ayacucho
and Cusco, the hills around Tarapoto. The cloud-forest roads and lowland villages come from §9's
selva description and the photos' own locations. Correction: Plonk It places Peru's volcanoes in
the "south-east"; they are in the south-west (Arequipa, Moquegua), so the cue says "the south".
Confidence: H when Plonk It states the cue for that area and it is visible from the road in most
of its coverage; M (Learn only) for the valley strips (coast-wide, a weak split), the dry valleys
(Plonk It itself says use red soil with caution) and the lowland villages (photos from the
Huallaga lowlands in San Martín, not from Ucayali or Loreto).

**Photos.** Linked from Wikimedia Commons, never bundled (`docs/licensing.md`). Found through
Commons search and category walks; most road-level shots are one photographer's series along the
Panamericana and roads 3N, 5N, 8B and 18A (Pitxiquin). Author and licence of each file read from
the Commons API on 2026-12-12; the two public-domain files are a Flickr Public Domain Mark passed
by FlickreviewR (Mantaro valley) and `{{PD-self}}` (Río Sondondo). The zone cards' six photos are
listed in `landscape.json`; they replaced the drawings of §9.

| Cue | Conf. | Core | Also | Photos (author, licence) |
|---|---|---|---|---|
| `tumbes-dry-forest` | H | TUM | PIU | [Bosque Seco Ecuatorial Tumbesino...jpg](https://commons.wikimedia.org/wiki/File:Bosque_Seco_Ecuatorial_Tumbesino...jpg) (Harrison zender, CC BY-SA 4.0); [Bosque Seco Ecuatorial Tumbesino.jpg](https://commons.wikimedia.org/wiki/File:Bosque_Seco_Ecuatorial_Tumbesino.jpg) (Harrison zender, CC BY-SA 4.0) |
| `north-desert-scrub` | H | PIU, LAM | LAL | [Vegetació del desert a la província de Chiclayo.jpg](https://commons.wikimedia.org/wiki/File:Vegetació_del_desert_a_la_província_de_Chiclayo.jpg) (Pitxiquin, CC BY-SA 4.0); [Desert al districte de Castilla des de la Panamericana Norte02.jpg](https://commons.wikimedia.org/wiki/File:Desert_al_districte_de_Castilla_des_de_la_Panamericana_Norte02.jpg) (Pitxiquin, CC BY-SA 4.0) |
| `south-bare-desert` | H | ICA, ARE, MOQ, TAC | LIM | [Desert entre Pisco i Chincha02.jpg](https://commons.wikimedia.org/wiki/File:Desert_entre_Pisco_i_Chincha02.jpg) (Pitxiquin, CC BY-SA 4.0); [Líneas de Nazca, Nazca, Perú, 2015-07-29, DD 47.JPG](https://commons.wikimedia.org/wiki/File:Líneas_de_Nazca,_Nazca,_Perú,_2015-07-29,_DD_47.JPG) (Diego Delso, CC BY-SA 4.0) |
| `arequipa-volcanoes` | H | ARE | MOQ | [Volcán Misti desde la campiña.jpg](https://commons.wikimedia.org/wiki/File:Volcán_Misti_desde_la_campiña.jpg) (Jospastor, CC BY-SA 4.0); [28690- Arequipa and the Mitla and Chachani volcanoes.jpg](https://commons.wikimedia.org/wiki/File:28690-_Arequipa_and_the_Mitla_and_Chachani_volcanoes.jpg) (Panegyrics of Granovetter, CC BY-SA 2.0) |
| `valley-between-bare-hills` | M | LAL, ANC, LIM, ICA, ARE | — | [Paisatge a l'arribada a el Brujo.jpg](https://commons.wikimedia.org/wiki/File:Paisatge_a_l'arribada_a_el_Brujo.jpg) (Pitxiquin, CC BY-SA 4.0); [In Arequipa Peru,…Nev. Chachani,6075 m (8444390296).jpg](https://commons.wikimedia.org/wiki/File:In_Arequipa_Peru,…Nev._Chachani,6075_m_%288444390296%29.jpg) (Murray Foubister, CC BY-SA 2.0) |
| `north-green-mountains` | H | CAJ, AMA | PIU, LAL, SAM | [Paisatge del districte Magdalena amb el riu Utcubamba i la carretera 8B.jpg](https://commons.wikimedia.org/wiki/File:Paisatge_del_districte_Magdalena_amb_el_riu_Utcubamba_i_la_carretera_8B.jpg) (Pitxiquin, CC BY-SA 4.0); [Paisatge a la sortida de Chachapoyas.jpg](https://commons.wikimedia.org/wiki/File:Paisatge_a_la_sortida_de_Chachapoyas.jpg) (Pitxiquin, CC BY-SA 4.0) |
| `north-overhanging-roofs` | H | CAJ, AMA | SAM, LAL, PIU | [Carretera 8B entre Chachapoyas i Leimebamba03.jpg](https://commons.wikimedia.org/wiki/File:Carretera_8B_entre_Chachapoyas_i_Leimebamba03.jpg) (Pitxiquin, CC BY-SA 4.0); [Poble de San Bartolo, Carretera 8b entre Chachapoyas i Leimebamba.jpg](https://commons.wikimedia.org/wiki/File:Poble_de_San_Bartolo,_Carretera_8b_entre_Chachapoyas_i_Leimebamba.jpg) (Pitxiquin, CC BY-SA 4.0) |
| `puna-grassland` | H | PUN, PAS, JUN | CUS, AYA, HUV, ARE | [Pampa de Junín.jpg](https://commons.wikimedia.org/wiki/File:Pampa_de_Junín.jpg) (Pasajero perdido, CC BY-SA 4.0); [Crossing the high altiplano…Chivay -Juliaca-Puno, Peru…Laguna Lagunillas area…Alpacas-Cilean Flamingos (8444407550).jpg](https://commons.wikimedia.org/wiki/File:Crossing_the_high_altiplano…Chivay_-Juliaca-Puno,_Peru…Laguna_Lagunillas_area…Alpacas-Cilean_Flamingos_%288444407550%29.jpg) (Murray Foubister, CC BY-SA 2.0) |
| `mantaro-valley` | H | JUN | — | [Valle del Mantaro visto desde Concepción 02.jpg](https://commons.wikimedia.org/wiki/File:Valle_del_Mantaro_visto_desde_Concepción_02.jpg) (Guillermo Carlos Gómez, CC BY-SA 4.0); [Valle del Mantaro en los Andes Centrales.jpg](https://commons.wikimedia.org/wiki/File:Valle_del_Mantaro_en_los_Andes_Centrales.jpg) (MI PERÚ, Public domain) |
| `dry-andean-valleys` | M | AYA, APU, CUS | HUV, ARE | [Río Sondondo.jpg](https://commons.wikimedia.org/wiki/File:Río_Sondondo.jpg) (Ferbr1, Public domain); [Abra Malaga - west slope (5055240367).jpg](https://commons.wikimedia.org/wiki/File:Abra_Malaga_-_west_slope_%285055240367%29.jpg) (Dominic Sherony, CC BY-SA 2.0) |
| `cloud-forest-roads` | H | HUC | SAM, JUN, PAS, CUS, PUN | [Carretera 18A al districte de Chinchao en obres el 2017.jpg](https://commons.wikimedia.org/wiki/File:Carretera_18A_al_districte_de_Chinchao_en_obres_el_2017.jpg) (Pitxiquin, CC BY-SA 4.0); [Paisatge de "Ceja de Selva" (Selva Alta) al districte de Chinchao, Huánuco03.jpg](https://commons.wikimedia.org/wiki/File:Paisatge_de_"Ceja_de_Selva"_%28Selva_Alta%29_al_districte_de_Chinchao,_Huánuco03.jpg) (Pitxiquin, CC BY-SA 4.0) |
| `tarapoto-hills` | H | SAM | AMA | [Riu Huallaga des de la carretera de Sauce04.jpg](https://commons.wikimedia.org/wiki/File:Riu_Huallaga_des_de_la_carretera_de_Sauce04.jpg) (Pitxiquin, CC BY-SA 4.0); [Paisatge des de la carretera 5N a Morales.jpg](https://commons.wikimedia.org/wiki/File:Paisatge_des_de_la_carretera_5N_a_Morales.jpg) (Pitxiquin, CC BY-SA 4.0) |
| `lowland-wooden-villages` | M | UCA, LOR, MDD | SAM, HUC | [Carretera 5N al districte d'Uchiza02.jpg](https://commons.wikimedia.org/wiki/File:Carretera_5N_al_districte_d'Uchiza02.jpg) (Pitxiquin, CC BY-SA 4.0); [Paisatge al districte d'Uchiza.jpg](https://commons.wikimedia.org/wiki/File:Paisatge_al_districte_d'Uchiza.jpg) (Pitxiquin, CC BY-SA 4.0) |

**Street View links (2027-01-01, `docs/specs/street-view-links.md`).** Panoramas we chose ourselves, beside the photos.
Every spot was opened through its pinned link and looked at on 2027-01-01:

| Cue | Spot | Imagery | What it shows |
|---|---|---|---|
| `tumbes-dry-forest` | TU-105, TUM | Jan 2026 | low grey, leafless dry forest over the hills |
| `north-desert-scrub` | road 1NJ, Cruz de Caña, PIU | Oct 2025 | an umbrella-shaped algarrobo and low trees on flat sand |
| `south-bare-desert` | Panamericana (PE-1S), MOQ | Sep 2025 | sand and gravel without a plant to the horizon |
| `arequipa-volcanoes` | road 34C east of Arequipa, ARE | Apr 2025 | El Misti's whole cone; green scrub below it, not fields |
| `valley-between-bare-hills` | AR-105, Majes valley, ARE | Jul 2026 | green fields and reeds at the foot of a bare slope |
| `north-green-mountains` | Chanta Alta road, CAJ | Mar 2026 | green slopes with trees up to the ridge |
| `north-overhanging-roofs` | 8B through Leimebamba, AMA | May 2026 | whitewashed houses, tiled roofs far over the pavement; on beams here, no posts |
| `puna-grassland` | road 3N, Junín pampa, JUN | Oct 2025 | flat ichu grassland to a low hill line |
| `mantaro-valley` | Carretera Central, right bank, north-west of Huancayo, JUN | Apr 2026 | flat green fields with a low ridge behind |
| `dry-andean-valleys` | Longitudinal de la Sierra Sur, west of Limatambo, CUS | Jul 2026 | a road between steep, dry brown slopes; no terraces |
| `cloud-forest-roads` | road 18A, HUC | Mar 2026 | a wet road under a densely forested slope, low cloud |
| `tarapoto-hills` | road 5N near Bellavista, SAM | Mar 2024 | forested hills above a green field; not rice, no river |
| `lowland-wooden-villages` | Iquitos–Nauta road, LOR | Feb 2014 | wooden houses with metal and thatched roofs; old, but the clearest of those tried |

Three more cues have a Street View spot and no photo, so they are M and Learn-only (Plonk It is the only source). Opened and looked
at on 2027-01-01:

| Cue | Core | Spot | Imagery | What it shows |
|---|---|---|---|---|
| `titicaca-brick` | PUN | Longitudinal de la Sierra Sur, Ilave | Jul 2026 | bare brick corner house with blue mirrored windows |
| `north-coast-sugarcane` | LAL, LAM | road south-west of Casa Grande, LAL | Mar 2026 | a wall of tall cane, bare hills behind |
| `tacna-olives` | TAC | Carretera Costanera Sur, La Yarada | Sep 2025 | rows of olive trees on bare sand |

Juliaca shows the brick and blue glass as well; Azángaro, Huancané and Ayaviri showed mostly adobe and plaster at the points opened. Cane also seen near Pucalá, LAM.

About a dozen points were opened for the roofs (Chachapoyas, Lámud, Luya, Celendín, Chota) and for the Tarapoto hills; none
showed the posts, or rice with the hills, clearly.

**No free photo** (2026-12-12), now Street View only: a brick town near Lake Titicaca (searched Juliaca, Ilave, Azángaro, Ayaviri),
sugarcane around Chiclayo and Trujillo (Commons has historic and harvest close-ups only), olives in Tacna.

**Left out.** pine plantations (most of the highlands, not regional); Iquitos mototaxis, Puerto Maldonado's
yellow vests, Lima's lamp posts (vehicles and street furniture, outside the cue scope of
`docs/specs/visual-cues.md` §1); the 5N and 30C through flat lowland forest (no road-level photo).
Weaker photos kept on the owner's word: the hazy first Tumbes shot, El Brujo (flat fields) and the
overcast second Tarapoto shot.
