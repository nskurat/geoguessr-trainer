# Ecuador — country brief and data notes

Compiled 2026-12-08. Confidence: **H** = read from a primary dataset or two independent published
lists that agree; **M** = one secondary source, or two that may share an origin; **L** = memory or
community meta, unverified. Facts marked *verify* are checked in stage 2 before they become data.

Sources reached: Plonk It's Ecuador guide (read in a browser 2026-12-08; facts only, nothing
copied: `docs/licensing.md`); es Wikipedia "Matrículas automovilísticas de Ecuador" (revision
173412867, 2026-05-11); en Wikipedia "Vehicle registration plates of Ecuador" (1338002030,
2026-02-12), "Telephone numbers in Ecuador" (1175653942, 2023-09-16), "ISO 3166-2:EC"
(1385933661, 2026-11-16), "Provinces of Ecuador" (1352315888, 2026-05-03), "Highways in Ecuador"
(1296472044, 2025-06-20); libphonenumber `geocoding/en/593.txt` and `PhoneNumberMetadata.xml`
(Apache 2.0); ITU-T numbering notices for +593 of 16 Jul 2001 and 16 Apr 2003; EcuadorLegal
"Códigos telefónicos de Ecuador" (dated January 2026); GeoNames `EC.zip` (CC BY 4.0, downloaded
2026-12-08); Natural Earth 1:10m admin-1 (rejected, §6); geoBoundaries gbOpen ECU ADM1 (CC0).
es Wikipedia "Provincias de Ecuador" and "Red Vial Estatal" could not be fetched.

## 1. Coverage overview

- Gen 3 (white car, stubby antenna), Gen 4 (white pickup, black trunk, no antenna) and a
  low-quality "shitcam" with brownish colours, which Plonk It says no other Latin American
  country has. (M, Plonk It)
- Coverage is centred on the west: the Costa and the Sierra are dense; most of the Amazon has
  none, only the roads around Nueva Loja, Coca, Tena, Puyo, Macas and Zamora. Gen 4 has gaps in
  the north-west and south-east. (M, Plonk It)
- **Galápagos: trekker and boat coverage only** (Plonk It), ~1,000 km offshore. (M)
- Car antenna: Plonk It says the "high" variant is always in the northern half of the country and
  that most Amazon coverage has it, which cannot both be exact for Morona Santiago and Zamora. (M,
  Plonk It; a camera meta, left out of the tips)

## 2. Regional signals, ranked

| # | Signal | Narrows to | In the trainer | Conf. |
|---|---|---|---|---|
| 1 | **Plate and taxi letter**: the first letter of every plate (private and commercial) is the province of registration (P Pichincha, G Guayas, A Azuay…); taxis are very common and Plonk It reads the letter on them. Pichincha "P" turns up everywhere | Province | `dep` set, `plate` on each card ("Plates start with") | M (letters: es + en Wikipedia agree 24/24 but may share an origin), M (taxi use: Plonk It) |
| 2 | **Landscape by natural region**: Costa (flat, bananas in the south-west, very dry Guayaquil–Manta coast), Sierra (Andes, winding roads; red dirt in the south, pines and semi-arid Chimborazo), Amazonía (flat, white-barked trees, oil palms); Esmeraldas like the Amazon but hilly | Region, sometimes province | Area filter (Costa / Sierra / Amazonía), tips, Relief | M (Plonk It) |
| 3 | **Landline area codes** 02–07, six zones of whole provinces (§5) | Group of provinces | `tel` set | H (zones), M (how often seen: mobiles 09 dominate) |
| 4 | **Highway numbers** on green km markers and shields: odd N–S trunks numbered west → east (E15 coast, E25 lowlands, E35 Sierra/Panamericana, E45 Amazon), even E–W transversals numbered north → south (E10 … E50) | Corridor | `road` candidate (§3), city tip | H (rule: Wikipedia), M (on markers: Plonk It) |
| 5 | Oval-holed poles (Loja), black-and-yellow guardrails (Guayas), brown pipe (north-east roads), E40 Salinas–Guayaquil the only divided highway in the dry south-west | Province / spot | Tips; visual meta → backlog | M (Plonk It) |

**Guess map.** Google Maps draws the 24 provinces with the same names as the signs (no reform since
Santa Elena and Santo Domingo de los Tsáchilas were created in 2007), so no `suc`. (M: no change
found in any source; to glance at on Google Maps in QA.) Galápagos appears far west of the
mainland on the guess map.

**Myths.** "The plate letter is the province's initial" holds for 12 of 24; twelve differ (Cañar U,
Chimborazo H, Cotopaxi X, El Oro O — E is Esmeraldas —, Los Ríos R, Morona Santiago V, Orellana Q,
Pastaza S, Santo Domingo J, Santa Elena Y, Sucumbíos K, Galápagos W) — the card shows the letter, the tip names the traps.
ISO 3166-2 letters differ from plate letters for seven provinces (Cañar F, Orellana D, Pastaza Y,
Morona Santiago S, Sucumbíos U, Santa Elena SE, Santo Domingo SD): never show ISO codes.
en Wikipedia's area-code table (2023) gives 08 for El Oro, Loja and Zamora: outdated (§5).
Unverified but likely strong (L, reviewer): road-works signs naming the "Prefectura" / "Gobierno
Provincial" of the province and the "GAD Municipal" of the canton; to check before it goes in a tip.

## 3. Study-set decisions

| Set | Decision | Why |
|---|---|---|
| `dep` | **Enabled**: 23 provinces (Galápagos off the map, §4), labelled "Provinces"; `plate` letter on each card | The unit the plate/taxi letter resolves to. Codes hidden (ISO ids are not what players see) |
| `reg` | **Skipped**; Costa / Sierra / Amazonía as **Area filter only** | Official natural regions with the strongest landscape signals, but three groups players spot at a glance make a trivial quiz; as a filter they chunk the 23 into 7 / 10 / 6 |
| `city` | **Enabled**: ~65 places, all 23 capitals; coverage-weighted (few Amazon towns beyond the road towns) | Standard |
| `tel` | **Enabled**: 6 zones (§5) | Each zone is whole provinces and they form a clean geographic pattern (02 Quito, 03 central Sierra, 04 Guayaquil, 05 Manabí/Los Ríos, 06 north, 07 south); small legend |
| `riv` | **Skipped** | Rivers test fails: town names do not carry rivers; the Guayas basin is a flat plain; Amazon rivers have no coverage. One fact (Guayaquil on the Guayas) goes in a tip |
| `nom` | **Skipped** | Quichua forms (-bamba, -pamba, -cocha) are Sierra-wide and shared with Peru; no ending splits provinces |
| `road` | **Owner decision: follow-up PR recommended** | The E-number rule is exactly the kind of pattern `road` drills (odd N–S west → east, even E–W north → south, four mainland trunks + five transversals), signed on green km markers (the fifth trunk, E5, is on Galápagos). Needs the OSM extract and per-road research (`docs/specs/roads.md` §3b); would be the second country after Germany |

## 4. Galápagos — owner decision

Province W (capital Puerto Baquerizo Moreno) lies ~1,000 km west of the mainland. Drawn to scale the
map's width more than doubles and the mainland shrinks to ~40%; the engine has no inset. Coverage
there is trekker and boat only (M, Plonk It). **Recommendation: leave it off the map** (23
provinces), as Vietnam leaves off the Paracels; the plate letter W and the 05 area code go in tips.
Backlog: an inset frame for remote units (also Galápagos-like cases elsewhere). Implemented in
`scripts/build-outline.ts` as `excludeUnits: ['W']`.

## 5. Area codes (phone.json)

Landline: 0 + one area digit + 7 digits since the 2001/2003 change to 8-digit national numbers
(H, ITU notices); mobile 09 + 8 digits (H, libphonenumber). Zones:

| Zone | Provinces | Sources |
|---|---|---|
| 02 | Pichincha, Santo Domingo de los Tsáchilas | Wikipedia, EcuadorLegal; libphonenumber lists Pichincha (its data predates Santo Domingo's split from it) |
| 03 | Cotopaxi, Tungurahua, Chimborazo, Bolívar, Pastaza | all three |
| 04 | Guayas, Santa Elena | all three (libphonenumber: Guayas, before Santa Elena's split) |
| 05 | Manabí, Los Ríos, (Galápagos) | all three |
| 06 | Carchi, Imbabura, Esmeraldas, Sucumbíos, Napo, Orellana | all three |
| 07 | Azuay, Cañar, Morona Santiago, El Oro, Loja, Zamora Chinchipe | EcuadorLegal (2026), libphonenumber and an ITU/CONATEL listing group all six under 7; Wikipedia's "08 El Oro, Loja, Zamora" is an older plan |

23 provinces, each in one zone (checked). **M** for 07's southern three (three listings against an
outdated one). Zones follow provinces exactly. The digits after the area code (the first subscriber
digit: 2 for most CNT lines, 4 in places per the ITU listing) give no reliable sub-pattern, so no
`localPrefixes`. The zones cut across the natural regions (02, 06 and 07 join Sierra and Costa; 03, 06
and 07 reach the Amazon), so `tel` does not repeat the Area filter. `borderDepartements` empty.

## 6. Province data (departments.json)

- **Outline: geoBoundaries gbOpen ECU ADM1, not Natural Earth.** NE swaps Napo and Tungurahua
  (Ambato falls in "Napo", Tena in "Tungurahua") and its simplified Guayas estuary leaves Guayaquil
  in the water. geoBoundaries (CC0; its metadata says 2011, but La Concordia is in Santo Domingo and Manga
  del Cura in Manabí, settled in 2012–2015 (L), so the lines look newer) passes all 23 capital
  checks; it tags Cotopaxi "EC-H" like Chimborazo and stars three codes, so ids come
  from `idOverrides` by name. 96 KB. Pinned snapshot URL in the build script.
- `code`: ISO 3166-2 suffix (A, B, F, C, H, X, O, E, G, I, L, R, M, S, N, D, Y, P, SE, SD, U, T, Z),
  hidden. `name` as the province writes it (Manabí, Sucumbíos, Bolívar, Los Ríos with accents).
- `prefecture`: capitals (H: Wikipedia table, GeoNames PPLA). Santo Domingo's is "Santo Domingo"
  (GeoNames "Santo Domingo de los Colorados", the old name). Orellana's "Puerto Francisco de
  Orellana" (signs say "El Coca" / "Coca": shown as written officially, nickname in the tip).
- `plate`: the letter (H, two sources, 24/24 agree).

Province → plate letter → zone → region:

| Province | ISO | Capital | Plate | Zone | Region |
|---|---|---|---|---|---|
| Esmeraldas | E | Esmeraldas | E | 06 | Costa |
| Manabí | M | Portoviejo | M | 05 | Costa |
| Santo Domingo de los Tsáchilas | SD | Santo Domingo | J | 02 | Costa |
| Los Ríos | R | Babahoyo | R | 05 | Costa |
| Guayas | G | Guayaquil | G | 04 | Costa |
| Santa Elena | SE | Santa Elena | Y | 04 | Costa |
| El Oro | O | Machala | O | 07 | Costa |
| Carchi | C | Tulcán | C | 06 | Sierra |
| Imbabura | I | Ibarra | I | 06 | Sierra |
| Pichincha | P | Quito | P | 02 | Sierra |
| Cotopaxi | X | Latacunga | X | 03 | Sierra |
| Tungurahua | T | Ambato | T | 03 | Sierra |
| Bolívar | B | Guaranda | B | 03 | Sierra |
| Chimborazo | H | Riobamba | H | 03 | Sierra |
| Cañar | F | Azogues | U | 07 | Sierra |
| Azuay | A | Cuenca | A | 07 | Sierra |
| Loja | L | Loja | L | 07 | Sierra |
| Sucumbíos | U | Nueva Loja | K | 06 | Amazonía |
| Napo | N | Tena | N | 06 | Amazonía |
| Orellana | D | Puerto Francisco de Orellana | Q | 06 | Amazonía |
| Pastaza | Y | Puyo | S | 03 | Amazonía |
| Morona Santiago | S | Macas | V | 07 | Amazonía |
| Zamora Chinchipe | Z | Zamora | Z | 07 | Amazonía |
| *(Galápagos)* | *W* | *Puerto Baquerizo Moreno* | *W* | *05* | *Insular — off the map* |

Regions: the three mainland natural regions (Costa 7, Sierra 10, Amazonía 6 = 23). Membership is
the standard classification; **M**, names ours; it is an Area filter only, never quizzed. Santo
Domingo de los Tsáchilas is lowland and counted Costa (L for INEC's listing; some lists put it in
the Sierra): *verify* against INEC before it goes in a tip.

## 7. Cities (cities.json)

64 entries from GeoNames (coordinates; population to rank), all 23 capitals. Tier 1 (16): Quito,
Guayaquil, Cuenca, Ambato, Portoviejo, Machala, Loja, Manta, Riobamba, Ibarra, Esmeraldas, Quevedo,
Latacunga, Salinas, Nueva Loja and Puyo (Amazon anchors). Santo Domingo, the fourth city, is tier 2:
at the full view its label ran over Quito's (QA 2026-12-09). Tier 2: the other capitals (Tulcán,
Guaranda, Azogues, Babahoyo, Tena, Macas, Zamora, Puerto Francisco de Orellana = Coca, Santa Elena),
towns on E35 (Otavalo, Cayambe, Machachi, Baños, Alausí, Cañar, Saraguro, Catamayo, Macará), the
lowlands (Milagro, Daule, Durán, El Empalme, Balzar, Naranjal, Playas, La Troncal, Ventanas, Vinces,
Pasaje, Santa Rosa, Huaquillas, Zaruma, La Concordia), the coast (San Lorenzo, Atacames, Quinindé,
Muisne, Pedernales, Bahía de Caráquez, Chone, Jipijapa, Puerto López, Montañita) and the Amazon road
towns (Archidona, Shell, Gualaquiza, Yantzaza). Amazon interior towns without coverage are left out.
Every city falls in its province on the outline by point-in-polygon, except Muisne (on its island) and
Bahía de Caráquez (peninsula tip), which sit just off the simplified coast; their province is set by
hand. Durán's coordinates are GeoNames' "Eloy Alfaro", the city's formal name; Quinindé is GeoNames'
"Rosa Zarate" (its formal name), shown as Quinindé, the name on signs.

## 8. Signals the engine cannot express yet (backlog)

- **Plate-letter quiz** (letter → province; Vietnam and France would use the same kind).
- **Inset frame** for a remote unit (Galápagos).
- **Visual meta**: bananas (south-west), dry coast Guayaquil–Manta, red dirt south Sierra,
  Chimborazo pines, Amazon white-barked trees and oil palms, Loja oval-holed poles, Guayas
  black-and-yellow guardrails, north-east brown pipe.

## 9. Flag, locator, relief (stage 2)

Flag: [flag-icons 7.6.0, 4x3/ec.svg](https://github.com/lipis/flag-icons/blob/v7.6.0/flags/4x3/ec.svg)
(MIT, notice in `../FLAGS-LICENSE.md`), unchanged: the state flag with the coat of arms, the one
flown everywhere (owner decision 2026-12-08; the plain civil tricolour was offered, as for Peru and
Guatemala, but at 20 × 15 px it reads as Colombia's). 28 KB, the largest flag in the picker; fetched
only as the picker's image. Checked 2026-12-08. Locator: South America frame (as
Peru). Relief: `npm run build:relief -- ecuador`.

## 10. Owner decisions (2026-12-08)

1. **Galápagos off the map** (§4): agreed.
2. **Sets** `dep`, `city`, `tel`; regions as an Area filter only; no `riv`, `nom` (§3): agreed.
3. **Roads** (E-network): a follow-up PR (superseded 2026-12-09: the `road` set was dropped project-wide; the rule stays in the city tip).
4. **Flag**: with the coat of arms (§9).

## Summary

Ecuador is a 23-province map (Galápagos left off: trekker-only, 1,000 km away). The headline
clue is the plate/taxi letter, matching for all 24 provinces in two sources, shown on each card
with the twelve traps where it is not the initial. Area codes form six clean zones of whole provinces
(02–07), verified in three sources; en Wikipedia's 08 for the south is outdated. The natural
regions Costa / Sierra / Amazonía carry the landscape signals and become the Area filter. Rivers
and endings fail the tests. Natural Earth swaps Napo and Tungurahua, so the outline is
geoBoundaries (CC0), passing all 23 capital checks. The E-road numbering rule goes into the city tip
(the `road` set was dropped project-wide). Sets: `dep`, `city`, `tel`.
