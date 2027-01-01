# Brazil: country brief and data notes

**Status: PR 1 built** (2026-12-15, §11), **PR 2 built** (visual cues, 2026-12-16, §12); approved by the owner 2026-12-15 (§9); PRs 3–5 to come (§10). Stage 1 spec, `geoguessr-pro` fresh review done 2026-12-15 (fixes
applied).

Confidence: **H** means a primary dataset, or two independent published sources that agree. **M** means one
secondary source (usually Plonk It). **L** means memory or community meta that has not been checked.

Sources reached on 2026-12-15:
- Plonk It's Brazil guide, read in a browser (facts only, nothing copied: `docs/licensing.md`).
- en Wikipedia: "List of dialling codes in Brazil" (revision 1352362105, 2026-05-03), "Regions of Brazil"
  (1382122354, 2026-10-26) and "Vehicle registration plates of Brazil" (1361898556, 2026-06-30).
- GeoNames `BR.zip` (CC BY 4.0, downloaded 2026-12-15): 60,494 populated places (PPL, PPLA*, PPLC).
- Natural Earth 1:10m admin-1 (public domain), from the repo's `.cache/natural-earth`.

## 1. Coverage

- Dense coverage across the eastern half, sparse in the Amazon: a few trunk roads (BR-319 Manaus–Porto Velho,
  BR-163 in Pará, BR-364 in Acre), the state capitals, and boat or trekker coverage on the Madeira. (M, Plonk It)
  Every state has some coverage, Roraima, Amapá and Acre included (M). City tiers are weighted to the east.
- Fernando de Noronha (Pernambuco, about 340 km offshore) has official buggy and boat coverage (M).
- Red soil is common but not nationwide: strongest in PR, SP, MS and the cerrado, pale or sandy on the North-East
  coast and in much of the Amazon (M, Plonk It; reviewer) — a coarse `vis` cue, not a country-wide rule.
- Nationwide clues confirm the country but not the state: ladder poles, black sign backs,
  yellow-on-black chevrons, blue km markers, Fortlev water tanks (M, Plonk It). They are Country meta material
  (`docs/specs/country-meta.md`), not a set here.
- No reform: the 27 units (26 states and the Federal District) have not changed since Tocantins (1988). No `suc`.

**Guess map.** Google Maps draws the 27 units with Portuguese names, and shows the two-letter state codes
(SP, MG, BA…) once the map is zoomed out a little, the in-game minimap included (M, Plonk It). The panorama shows
the same codes: on state highway numbers (SP-280, MG-050), km markers and signs. So the codes are on both maps,
and drilling them is the bridge between the two. Nothing differs between the clue and the guess side.

## 2. Regional signals, ranked

| # | Signal | Narrows to | In the trainer | Conf. |
|---|---|---|---|---|
| 1 | **Area codes (DDD)** in parentheses on shop signs, vans and billboards; mobiles carry them too, so they are everywhere. The first digit groups whole states (1 SP; 2 RJ, ES; 3 MG; 4 PR, SC; 5 RS; 6 DF, GO, TO, MT, MS, AC, RO; 7 BA, SE; 8 PE, AL, PB, RN, CE, PI; 9 PA, AM, RR, AP, MA), and almost every two-digit code lies in one state (exceptions in §3) | State; the code alone, a part of a state | `tel` (§3); the exact-code quiz is an engine follow-up (§8) | H (Wikipedia list; Plonk It agrees on the grouping) |
| 2 | **State codes** on state highway numbers, km markers, "Cidade - UF" or "Cidade/UF" on shop signs and truck doors | State | `dep` with codes shown | H (codes: ISO 3166-2:BR); M (where they show) |
| 3 | **Landscape and vegetation**: caatinga (dry North-East), Amazon forest, Acre's grass hills, Roraima's savanna under far mountains, Paraná pines (South), carnaúba palms (CE, PI, RN), açaí (around Belém), babassu (Amazon), moriche (RR, AM, TO, GO), macaw palms (MS, north TO, Belo Horizonte), RS pampa and coastal wetland, ES rock domes | One to a few states | `vis` (stage 2) | M (Plonk It) |
| 4 | **Crops**: sugarcane (SP above all), coffee (MG, ES, north-east SP), soy (MT, PR, GO), eucalyptus (everywhere, big stands in Amapá) | A few states | `vis` (stage 2), only the sharp ones | M |
| 5 | **Poles, insulators, pole IDs, lamps**: many state-specific (Ceará's asymmetric concrete crossbar, Pernambuco's brown mushroom insulators, Bahia's white ones, Rio's pencil poles and curved lamp arms, Maranhão's beige plates, Goiás's yellow IDs starting with a number, Bahia and Pernambuco's starting with a letter, Paraná's black IDs, SC/RS dark brown insulators) | State | `vis` with the `roadside` category (stage 3) | M (Plonk It, from community pole docs) |
| 6 | **Architecture and road surface**: German-style houses (SC), stilt houses (Acre), cobblestones (North-East, RS), hexagonal concrete tiles (SC, MG), red-brick roads (Acre) | Part of the country | `vis` (stage 2) where photos exist; else the `dep` tip | M |
| 7 | **Postcodes (CEP)** on street signs: the first digit runs anticlockwise from São Paulo to Rio Grande do Sul | One or a few states | Tip line (stage 1) that opens with "not the phone digit" (the two maps disagree on 4, 6, 7 and 8) and gives the table (0–1 SP, 2 RJ ES, 3 MG, 4 BA SE, 5 PE AL PB RN, 6 CE PI MA and the North, 7 DF GO TO MT MS RO, 8 PR SC, 9 RS) once checked against Correios; else one warning line | M (Plonk It: order); table M (reviewer), unchecked against Correios |
| 8 | **Place names**: -ândia and -ópolis cluster in Goiás and Tocantins (about 20× their national share), "d'Oeste" in Rondônia, "do Sul" in Rio Grande do Sul, Nova/Novo in the frontier states | State or group | Tip line; `nom` optional later (§3) | H for the counts (GeoNames); M for how often they show |
| 9 | **Border rivers**: Paraná (SP and PR against MS), Uruguai (SC–RS), Paranaíba and Grande (MG against GO, MS, SP), Parnaíba (MA–PI), São Francisco (BA–PE, AL–SE), Araguaia (GO–MT, MT–TO, TO–PA) | Border | Tip line (§3) | H (geography) |
| 10 | **Plates**: white with a blue Mercosur band since 2018, red characters for commercial vehicles (white on red was the old system); the old grey plates named the town and state on a band, and their letter series were allocated per state. Blurred, and the old ones are fading out | State on old plates | Nothing; one "nothing to drill" tip line | H (format, Wikipedia); L (early Mercosur plates had a state and town strip, removed in 2019: unverified) |
| 11 | **Federal highway numbers**: BR-0xx radiate from Brasília, BR-1xx run north–south numbered east to west (BR-101 on the coast), BR-2xx east–west numbered north to south (BR-230 Transamazônica … BR-290 in RS), BR-3xx diagonal, BR-4xx links | A band of the country | Tip line in `city` (the road-number rule, `docs/specs/roads.md`) | M (reviewer); check against DNIT or Wikipedia before it goes in |

## 3. Study-set decisions (proposed)

| Set | Decision | Why |
|---|---|---|
| `dep` | **Enabled**: 27 units, labelled "States", term "State"; `departmentCodes: 'shown'` | Players read the codes on signs and see them on Google Maps (§1). The card also lists the state's DDD codes |
| `reg` | **Area filter only**, no study set: the five official IBGE regions (Norte, Nordeste, Centro-Oeste, Sudeste, Sul) (owner, 2026-12-15) | Nothing on either map shows them: Google Maps draws no region borders or names, and road signs do not name them (M, to confirm on Google Maps at QA); IBGE's division is statistical, with no administration or political effect of its own (H, Wikipedia "Regions of Brazil"). The France case does not apply (its régions are administrations with signs). A set was proposed (guides group clues by them) and rejected by the owner: a set is for something visible. 27 units still need a filter, and these names are the ones guides use, so they are the filter |
| `city` | **Enabled**: about 85 places, all 27 capitals, about 18 tier 1, weighted to coverage | Trunk roads between towns carry most rounds; the Amazon gets its capitals and the few towns on covered roads (Humaitá, Itaituba, Tabatinga) |
| `tel` | **Enabled**: nine zones by the first DDD digit, each state's two-digit codes shown on its card and in Learn (`localPrefixes`, join `''`) | The engine's zone model fits exactly: every zone is a union of whole states (H). The exceptions go in the tip, exactly as the Wikipedia list has them: 61 also serves the Goiás towns around Brasília (Formosa, Luziânia, Valparaíso); Porto União (SC) uses Paraná's 42, Rio Negro (PR) 48 and Barracão (PR) 49 (Rio Negro to be checked with Anatel); two Minas Gerais border villages use Rio's 24. Only Barão de Grajaú and Alto Parnaíba (MA), whose landlines use Piauí's 89, cross a zone, so the zones stay unions of whole states (H). Timon now uses 99 and is no exception. The tip also warns: 4004-, 4003-, 3003- and 4020- numbers are nationwide with no DDD, 0800 is toll-free, and mobiles keep their home DDD, so trust fixed shop signs over vans and trucks. Quizzing the exact code ("47 → Santa Catarina") needs an engine change: stage 4 |
| `nom` | **Not now**; tip line, optional stage 5 | The strongest patterns (-ândia/-ópolis in Goiás and Tocantins, "d'Oeste" in Rondônia) are real but cover few states, and those states' DDDs already pin them. Nova/Novo is a prefix, which the engine cannot drill yet (backlog: prefix kind) |
| `riv` | **Skipped**; one tip line | Fails the rivers test: town names do not carry the rivers ("do Sul" is not a river), and the Amazon rivers are boat coverage. The border rivers in §2 make one tip |
| `vis` | **Build**, in two stages: landscape, vegetation, crops and houses (stage 2); poles and other roadside cues (stage 3) | Passes the visual cues test (§7) |

## 4. Outline

Natural Earth 1:10m admin-1 has all **27** units with ISO 3166-2 codes (BR-AC … BR-TO). `npm run build:outline
-- brazil` can use it with no `unitSource`.

Point-in-polygon test (2026-12-15): 33 of 36 points land in the right unit (all 27 capitals, plus Timon, Petrolina,
Juazeiro, Foz do Iguaçu, Uruguaiana, Porto União, União da Vitória, Luziânia and Tabatinga). The three misses sit
just outside the simplified coast: Vitória, Belém and Florianópolis (an island city). Points a few km inland or on
the island's north land in ES, PA and SC; the build's `checks` use those.

- **Fernando de Noronha is in the wrong state.** `build-outline.ts` has no option to move one polygon to another unit. NE draws it as part of Rio Grande do Norte; it belongs to
  Pernambuco (H). Recommended: drop it with `dropEastOf: -33` (it lies at 32.4° W; the mainland's east tip is
  about 34.8° W; Atol das Rocas goes too, with no coverage) and give it a tip line: "Fernando de Noronha belongs
  to Pernambuco, DDD 81". The alternative, an IBGE or geoBoundaries outline that keeps it in Pernambuco, costs a
  licence check and a 340 km-wide strip of sea. **Owner decision (§9).**
- Trindade and Martim Vaz (ES) are not in NE's admin-1; nothing to drop.
- No river layers (`rivers: []`): no `riv` set.
- **Small units.** The Federal District (about 5,800 km², a few px at full view) and Sergipe, Alagoas, Paraíba and
  Rio Grande do Norte on the north-eastern coast fall to `hitArea`: a tap there zooms in. Check on a phone at QA.
- Brazil is about as wide as it is tall: the phone layout is fine.

## 5. Data spec for stage 1

- `departments.json`: 27 units, codes = ISO suffixes = what signs show. No `plate`.
- `regions.json`: the five IBGE regions (H, Wikipedia; IBGE), partitioning `dep`; Area filter only, `reg` not in `sets`.
- `phone.json`: zones "1"–"9" with names and descriptions; `zoneByDepartement` from §2; `localPrefixes` per state
  from the Wikipedia list (11–19, 21 22 24, 27 28, 31–35 37 38, 41–46, 47–49, 51 53 54 55, 61, 61 62 64, 63, 65 66,
  67, 68, 69, 71 73 74 75 77, 79, 81 87, 82, 83, 84, 85 88, 86 89, 91 93 94, 92 97, 95, 96, 98 99); Goiás lists 61
  as well. `borderDepartements`: states that touch another zone, the Federal District among them.
- `cities.json`: coordinates from GeoNames, cross-checked with Natural Earth populated places. Tier 1 at most two or
  three in the dense São Paulo–Rio–Belo Horizonte triangle and on the north-eastern coast.
- Tips in stage 1 for every deferred signal: landscape and crops, poles, CEP (with its warning), endings, border
  rivers, plates, the BR numbering rule, Fernando de Noronha.

## 6. Flag, locator, relief

Flag from flag-icons (`br.svg`, MIT). Its motto band and 27 stars make it larger than most: keep it small or
simplify, and record the version and changes here. Code `BRA` in `scripts/lib/countryIso.ts`, a frame in
`build-locator.ts`, then `build:world` and `build:relief -- brazil`. Plonkit guide: `plonkit('brazil')`, checked to
load on 2026-12-15.

## 7. Visual cues test

**Verdict: Build, conditional on a second source per cue at stage 2** (every cue is M today: Plonk It only), two
stages.
1. Cues seen from the road in most of their area: caatinga, Paraná pines, carnaúba palms, Acre's grass hills,
   Roraima's savanna, the RS pampa, sugarcane in São Paulo, coffee in Minas Gerais (M each, Plonk It; a second
   source is the community "Brazilian Vegetation" document, to read at stage 2). More than four.
2. They split the country into more than three areas that follow state groups (North-East, South, Amazon, the
   cerrado centre), not one gradient.
3. They add something: they work without a readable sign, which is where `tel` and the codes fail.
4. Free photos: likely for vegetation and landscapes on Wikimedia Commons; **uncertain for poles and insulators**
   (India's pole cues stalled on this). Stage 3 is therefore its own PR, and it may shrink to tip lines.
5. Poles follow the **power utility**, not the state: Energisa, Equatorial and Neoenergia run several states, some
   states have several (SP; RJ with Light and Enel; RS with RGE and CEEE), and privatisations change ID formats
   (M/L, reviewer). Stage 3 describes each cue by utility area with a date.

## 8. Engine gaps

- **Exact area-code quiz**: a code shown, the state to find ("47" → Santa Catarina), and back. The backlog already
  asks for it for Vietnam (0214 → Lào Cai). Brazil makes it worth building: two-digit codes on nearly every sign.
  Its own spec (ux-expert) and PR, with Brazil and Vietnam data.
- **Prefix name patterns**: Nova/Novo joins Guatemala, Thailand, Vietnam and Indonesia in the backlog entry.

## 9. Owner decisions for the gate

**Decided by the owner on 2026-12-15:** all four as recommended, except the grouping, which is the Area filter only.

1. **Fernando de Noronha**: dropped from the map with `dropEastOf: -33`, with a tip line (§4).
2. **Grouping**: the five IBGE regions as the Area filter only, no `reg` set, because nothing on either map shows
   them (§3). The owner's rule: a set needs a visible clue; otherwise filter by states or other official divisions.
3. **Sets**: `dep` (codes shown), `city`, `tel` in stage 1; `vis` in two stages; `riv` skipped and `nom` deferred,
   each with a tip line.
4. **Split**: the five PRs in §10, with the exact-code quiz as an engine PR. Why a new quiz kind: `tel` today asks
   only the zone (the first digit, France's 01–05); the finer codes in `localPrefixes` are shown on the card and
   never asked. In France the zone already narrows to a region; in Brazil zone 6 spans seven states and the
   two-digit code on the sign is what pins the state, so the second digit has to be quizzed.

## 10. Delivery split

| # | PR | Sets | Depends on | Size |
|---|---|---|---|---|
| 1 | Add Brazil | `dep` (27, codes shown, DDDs on cards), the five-region Area filter, `city` (~85), `tel` (9 zones); outline, flag, locator, home map, relief, copy in three languages; tips for every deferred signal | the gate | L |
| 2 | Brazil: visual cues | `vis`: landscape, vegetation, crops, houses (~12–15 cues) | 1 | M |
| 3 | Brazil: roadside cues | `vis` `roadside` cues: poles, insulators, pole IDs, lamps, as far as free photos allow | 2 (same `cues.json`) | M |
| 4 | Area-code quiz | `docs/specs/area-codes.md` (approved 2026-12-17): Code → map and Map → code on `tel`, Brazil, Vietnam and France | 1 | M–L |
| 5 | Brazil: endings (optional) | skipped (owner, 2026-12-17): the area codes already pin these states; tip line only | — | — |

PR 4 gives more per effort than 2 and 3: start its spec right after PR 1 merges. PR 1 is L but stays one PR: 27 units, and the filter and `tel` are cheap and settled. PRs 2 and 4 touch different files
and can run in parallel after 1 merges; 4's spec can be written during 2. PR 3 follows 2 because both write
`cues.json` and the `vis` copy keys. Country meta items for Brazil (black sign backs, yellow-on-black chevrons,
ladder poles) come with the world page, not in this split.

## 11. Built in PR 1 (2026-12-15)

- **Outline:** Natural Earth 1:10m admin-1, 27 units, `dropEastOf: -33` (Fernando de Noronha gone; checked on the
  render), `minTriangleArea: 0.03` (159 → 114 KB). Checks: the 27 capitals (Vitória, Belém and Florianópolis moved
  inland or to the island's north), Timon, Petrolina, Foz do Iguaçu, Uruguaiana, União da Vitória, Luziânia,
  Tabatinga, and Juazeiro 10 km south of the São Francisco. Porto União and Juazeiro's centre are too close to their
  borders for this outline and are not checked.
- **Departments:** 27, codes = UF, capitals from GeoNames.
- **Cities:** 87, from GeoNames (CC BY 4.0), 18 tier 1 (the big capitals spread over the country: São Paulo, Rio de
  Janeiro, Belo Horizonte, Brasília, Goiânia, Salvador, Recife, Fortaleza, São Luís, Belém, Manaus, Porto Velho,
  Cuiabá, Campo Grande, Curitiba, Florianópolis, Porto Alegre, Palmas). Tier 2: the other nine capitals and 60 towns
  weighted to coverage, with the Amazon towns on covered roads (Humaitá, Itaituba, Santarém, Parintins, Tabatinga,
  Cruzeiro do Sul). Every town falls in its state on the NE outline, except five coastal capitals (Belém,
  Florianópolis, Ilhéus, São Luís, Vitória) whose GeoNames points sit just off the simplified coast.
- **Regions:** the five IBGE regions, Area filter only.
- **Phone:** nine zones by the first DDD digit, each state's codes as `localPrefixes` (Goiás lists 61). The "Near zone
  borders" filter is hidden (`borderDepartements: []`): 21 of the 27 states touch another zone, so it would drill
  almost everything.
- **Flag:** [flag-icons 7.6.0, 4x3/br.svg](https://github.com/lipis/flag-icons/blob/v7.6.0/flags/4x3/br.svg) (MIT,
  notice in `../FLAGS-LICENSE.md`), unchanged, 7.1 KB (smaller than Ecuador's 28 KB). Checked 2026-12-15.
- **Locator:** the South America frame. **Relief:** `build:relief -- brazil`, 1145 × 1200, 84 KB.
- **Tips:** `dep` codes on roads and signs, landscape and crops, poles, endings, plates, the Area filter, Fernando de
  Noronha; `city` coverage roads, the BR numbering rule (Wikipedia "Brazilian Highway System" rev 1388429703 with its
  DNIT sources), border rivers; `tel` zones, the exceptions of §3, nationwide and toll-free numbers, vehicles, and a
  one-line CEP warning (its table is not checked against Correios, so it is left out). Rio Negro's 48 is left out.
- **Belarusian:** terms in `src/i18n/README.md`; «каатынга» and «карнаўба» are not in the dictionaries.
- **QA (2026-12-15):** typecheck, lint, 466 tests, `validate:data` 0 errors, build, `smoke --compare` against `main`
  (only the known `vis` Learn flake in Indonesia and Australia, in different languages per run), `smoke brazil
  --shots` looked at (States, Cities, Area codes, Relief, phone and dark). Zone 5's hue was moved off zone 4's pink
  and the phone hint now explains the second-digit labels. Not checked: taps on the Federal District and the small
  north-eastern states on a real phone; Google Maps' lack of region labels (§3).

## 12. Visual cues (`cues.json`, 2026-12-16)

PR 2 of §10, under `docs/specs/visual-cues.md`: landscape, palms, crops and houses; poles and other roadside
furniture are PR 3. Photos are linked from Wikimedia Commons; every author and licence was read from the Commons API
(`npm run photo`) on 2026-12-16 and every photo viewed on a contact sheet. H needs two sources: Plonk It's Brazil guide
plus a Wikipedia article (revision ids as read that day); Plonk It alone is M, Learn-only. 12 H cues, so Practice has
enough.

| Cue | Category | Core / also | Conf. | Second source |
|---|---|---|---|---|
| Forest walls | landscape | AM, PA, AC, RO, RR, AP / MT, MA, TO | H | en "Amazon rainforest" (1390585779); the photos are on BR-319 |
| Caatinga | landscape | CE, RN, PB, PE, PI, BA / AL, SE, MG | H | en "Caatinga" (1380549619): nine North-East states and parts of Minas Gerais |
| Cerrado | landscape | GO, DF, TO / MT, MS, MG, BA, MA, PI | H | en "Cerrado" (1382044950); its list also has SP and PR (fringes, left out) |
| Grassy hills | landscape | AC / RO | M | Plonk It only. The photo has a small blue bridge sign naming a stream (not the state) |
| Northern savanna | landscape | RR | H | pt "Lavrado" (73409201) and en "Guianan savanna" (1343737207); photo in Bonfim, with Guyana's mountains |
| Pampa | landscape | RS | H | en "Pampas" (1382165698); photo near Cachoeira do Sul |
| Granite domes | landscape | ES / MG, RJ | M | en "Pontões Capixabas Natural Monument" (1362895378) confirms the Pancas landscape but not how widespread it is |
| Paraná pines | plants | PR, SC, RS / SP, MG | H | en "Araucaria angustifolia" (1388876170): "more typically" PR, SC, RS; also SP and MG uplands |
| Carnaúba palms | plants | CE, PI, RN / MA, BA | H | en "Copernicia prunifera": mainly CE, PI, MA, RN, BA |
| Babassu palms | plants | MA, PI / TO | H | en "Attalea speciosa" (1389937979): the babassu forests of Maranhão and Piauí; photo in Maranhão |
| Açaí palms | plants | PA, AP / AM, MA | H | en "Açaí palm" (1391221210): Pará is 90% of the açaí economy |
| Sugarcane | plants | SP / MG, GO, PR, MS, AL, PE | H | en "Ethanol fuel in Brazil" (1390582836): SP about 60%; pt "Cana-de-açúcar no Brasil" (73715557): over half; photo in Avaré |
| Coffee | plants | MG / ES, SP | H | en "Coffee production in Brazil" (1383251726): MG 1.22 Mha, ES 0.43, SP 0.22 |
| Soy plains | plants | MT / GO, MS, PR | M | en "Agriculture in Brazil" (1390581923): MT 27% of soy. Kept M and Learn-only (owner, 2026-12-16): the same flat fields are in the neighbouring states. Second photo in Mato Grosso do Sul |
| Half-timbered houses | houses | SC / RS, PR | H | en "Pomerode" (1387954331) and pt "Enxaimel" (68433953): the Itajaí valley towns |

**Stilt houses** in Acre have no free road-level photo on Commons; a Street View card since 2027-01-01 (§13). Left out: **moriche and macaw palms** (spread over many
states, weak), **eucalyptus** (planted everywhere), **red soil** (in the cerrado cue and too broad alone), **road
surfaces** (cobblestones, hexagonal tiles, Acre's red-brick roads: roadside, PR 3).

Photo notes: one photo per cue at least, two for seven cues. Licences: CC BY-SA (11), CC BY (9, one a Brazilian port), CC0 (1), public domain
(1). Weaker photos: the açaí grove is from a boat and has no road; the carnaúba photo is a small group, not a road
view; the coffee second photo is in Espírito Santo (also on the cue). Commons full-text search was overloaded that
day, so photos came from category listings (the BR-xxx road categories are the best source of road-level views).

## 13. Roadside cues (PR 3 brief, 2026-12-16)

PR 3 of §10: `roadside` cues in the same `cues.json`. Source: Plonk It's Brazil guide (Infrastructure and
Spotlight), read in a browser on 2026-12-16; nothing else yet, so every cue below is **M** (Learn-only) until a second
source confirms it. Utility pages (Neoenergia Coelba and Celpe, Equatorial, Copel, Enel, CPFL, Energisa) are the
likely second source for pole IDs. They were not read for this brief. Poles follow the utility, not the state (§7.5).

**Candidates, by how much they pin a state:**

| Cue | Core / also | Note |
|---|---|---|
| Asymmetric concrete crossbar, no support | CE / RO | RO's is metal and rare |
| Zigzag top bar on a large pole | CE, RR | |
| Beige number plate cast into the pole | MA / PA, PI | |
| Black double "UFO" insulators in a trident | MA | the insulator alone is national |
| Long yellow pole ID, black code starting with a letter | BA, PE | |
| Long yellow pole ID, code starting with a number | GO | |
| Square yellow pole ID (3 letters, 2 digits, line, 4 digits) | SP | |
| Black pole ID with yellow or white text; street names painted on poles | PR / SC, RS | |
| Small yellow or orange plate tied to the pole | RN, PE | |
| Brown "mushroom" insulators | PE | |
| White "mushroom" insulators | BA / DF | |
| "Lollipop" insulators on rods | RN, PB, PE / SE | |
| Dark brown insulators with grey bases | SC, RS | |
| Transparent insulators | AL, SC / SE, CE, DF | |
| Spool insulators | RJ, ES / CE | |
| Cone-topped ("pencil") poles, Γ poles with boxes, curved lamp arms | RJ / DF, AM; PA, BA, CE, AL cities | three RJ cues |
| Asymmetric crossbar with a support to its long side | SP / RS, RJ, MS | |
| Wooden poles | RS, RR, AM, RJ | |
| Electricity meters on poles | MT, AP, PA | cities (Cuiabá, Macapá) |
| Two-part lamps; colourful lamp arms; coloured lamps by town | MG, GO; CE; RR | |
| Concrete rubbish baskets | AC, RO | |
| Red-brick roads | AC | |
| Hexagonal concrete pavers; square stone roads | SC, MG; western RS and SC | pavers are national, only more common |
| Red gravel shoulders | PI | Plonk It says use with caution |

National, so not cues: ladder poles, black sign backs, yellow-on-black chevrons, blue km markers (Country meta, §10).

**Photos: the blocker.** Survey on 2026-12-16:
- Commons "Utility poles in Brazil" has 52 files plus state subcategories for MG, BA, SP, PA and RS. They are mostly
  historical photos and buildings. None shows one of the cues above clearly, and the generic close-ups (Juiz de Fora,
  Belo Horizonte) show only national poles.
- "Street lights in Rio de Janeiro" has 6 files, all monuments or old prints.
- "BR-364" has road views but no brick road.
- Openverse (Flickr and Commons) found nothing relevant in 20 queries in Portuguese and English.
- Commons full-text search returned HTTP 429.

The cues are small details (an insulator, a painted code). In a free photo they are incidental at best, so finding one
means browsing city street photos by hand, with an uncertain yield. India's pole cues stalled the same way (§7.4).

**Recommendation:** no `roadside` cards for now. Rewrite the poles sentence of the `dep` tip into a short `roadside`
paragraph with the strongest state-exclusive cues (Ceará's crossbars, Maranhão's cast plates, Bahia and Pernambuco's
yellow IDs, Goiás's numeric IDs, São Paulo's square IDs, Rio's pencil and Γ poles, the southern dark insulators,
Acre's brick roads), dated, with "follows the power company". Keep the photo hunt in the backlog. An alternative is a
small Learn-only set of 4–6 cues found by browsing street photos, which takes several hours with an uncertain yield.

**Built (2026-12-16).** Two steps:
1. **The owner allowed linked NC photos** (CC BY-NC and BY-NC-SA, PR #84) to widen Flickr.
2. **A second photo pass on Flickr including NC.** It found no clear photo of any cue above:
   - City and cue words (Fortaleza, São Luís, Salvador, Rio, Florianópolis, Rio Branco; tijolo, bloquete, isolador)
     return events, people and buildings.
   - The utilities' own Flickr accounts are the one lead. **Grupo CEEE** (Rio Grande do Sul, CC BY-NC / BY-NC-SA)
     posts its network: round concrete poles and dark insulators, but at a size where the RS insulator can't be
     told from others, and most frames show CEEE trucks or signs that give the state away. Searches for the other
     utilities (Coelba, Celpe, Cemig, Copel, Celesc, Enel, Equatorial, CPFL, Energisa) found no network photos.
     Openverse timed out on some.

**Result:**
- No `roadside` cards.
- The `vis` tip now carries the six strongest cues: Ceará's crossbars, Maranhão's cast plates, the yellow pole
  numbers of Bahia, Pernambuco and Goiás, Rio's cone-topped and Γ poles, the southern dark insulators, and Acre's
  brick roads. It is dated and says that poles follow the power company.
- The `dep` tip points there.
- São Paulo's and Paraná's pole tags and the wooden poles were cut to keep the tip at India's length (ru 1136
  characters).

**Street View links (2026-12-18, `docs/specs/street-view-links.md`).** Six `roadside` cards without a photo, all M
(Plonk It is the only source), each linking a panorama we chose. Plonk It's links showed only the area and the look.
Every spot was opened and looked at on 2026-12-18:

| Cue | Spot | Imagery | What it shows |
|---|---|---|---|
| `ce-crossbars` | R. Amaro de Morais, Maranguape, CE | Mar 2026 | bare lopsided crossbar against the sky |
| `ma-cast-plates` | R. Martins Afonso, São Luís, MA | Sep 2026 | beige two-row plate; worn, small |
| `go-pole-numbers` | Av. T-1, Goiânia, GO | Jul 2024 | vertical black digits on faded yellow |
| `dark-insulators` | R. Serafim Valandro, Santa Maria, RS | May 2025 | three dark insulators; the grey bases can't be made out |
| `glass-insulators` | R. Antônio Luiz Corrêa Kuerten, Tubarão, SC | May 2025 | three greenish insulators |
| `brick-roads` | R. Belém, Rio Branco, AC | Nov 2022 | a whole street of red brick (the street Plonk It links, our own panorama) |

**Added 2027-01-01**, also M without a photo: `acre-stilt-houses` (houses, AC), R. Siqueira Campos, Sena Madureira, May 2026: a green plank
house on posts with a short ladder. About a dozen points in Rio Branco, Cruzeiro do Sul, Tarauacá and Feijó showed none. That raised
houses also stand by rivers elsewhere in the Amazon is our caution, not from Plonk It.

- Tried on 2027-01-01 and not found: a clear açaí view for `acai` (nine points: Igarapé-Miri, Abaetetuba, Cametá, Barcarena, Belém; slender
  palms on PA-252, but the species can't be told) and Rio's cone-topped and Γ poles (six points; no clear one).
- Not found in about ten tries in Recife, Salvador and Feira de Santana: the yellow numbers that start with a letter. They
  stay in the `vis` tip, with Rio's cone-topped and Γ poles.
- Corrections to the table above while looking: neighbouring streets in Fortaleza have ordinary poles, and most streets in
  Rio Branco, Tarauacá and Sena Madureira are asphalt, so the card says "some streets".

## Summary

- **Units and outline.** 27 states, Natural Earth as is, except Fernando de Noronha, which it puts in the wrong
  state (drop it, recommended).
- **Coverage.** Dense in the east, a few roads and boats in the Amazon; cities weighted to match.
- **The top clue is the area code**, on nearly every sign and grouped by whole states (pitfalls: nationwide 4004
  numbers, mobiles on vehicles, the CEP digits that differ): `tel` in stage 1, an exact-code
  quiz as an engine PR shared with Vietnam.
- **State codes** show on roads and on Google Maps: `dep` with codes shown.
- **Grouping.** The five IBGE regions as the Area filter only: nothing on the maps shows them.
- **Visual cues** pass the test: vegetation and landscape first, poles second (photos uncertain).
- **Skipped.** Rivers (a tip on border rivers); endings deferred (a tip, an optional PR).
- **Split.** Five PRs, the first one L, the rest M or S.
