# Indonesia — country brief and data notes

Compiled 2026-12-04. Confidence: **H** = read from a primary dataset or checked against a
published list; **M** = one secondary source, or two that may share an origin; **L** = memory
or community meta, unverified. Facts marked *verify* are checked in stage 2 before they become
data.

Flag: the national flag (red over white), unchanged from
[flag-icons 7.6.0, 4x3/id.svg](https://github.com/lipis/flag-icons/blob/v7.6.0/flags/4x3/id.svg),
MIT (notice in `../FLAGS-LICENSE.md`). 0.1 KB, no edits. Checked 2026-12-04.

Sources reached: Plonk It's Indonesia guide (read in a browser 2026-12-04; facts only, nothing
copied: `docs/licensing.md`); en Wikipedia "Telephone numbers in Indonesia" (revision 1379255128
of 2026-10-08) and "Vehicle registration plates of Indonesia" (revision 1388206936 of
2026-11-27); libphonenumber `geocoding/en/62.txt` (Apache 2.0); Natural Earth 1:10m admin-1
(rejected, §6); geoBoundaries gbOpen IDN ADM1 (rejected: ODbL, from OSM); OCHA COD-AB Indonesia
(`cod-ab-idn`, source BPS – Statistics Indonesia, boundaries of 2020-04-08, reviewed 2025-10-30,
**CC BY-IGO 3.0**); GeoNames `ID.zip` (CC BY 4.0, stage 2).

## 1. Coverage overview

- Gen 3 (incl. black-car and some antenna Gen 3, mostly East Java and Sulawesi) and Gen 4. (M, Plonk It)
- **No coverage on Papua or the islands next to it**; sparse in Kalimantan, Aceh, Central Sulawesi
  and North Maluku. (M, Plonk It) Java, Bali, Sumatra's main roads and South/North Sulawesi are dense.
- Consequence: the 2022–2023 split of Papua into six provinces (Papua, Papua Barat, Papua
  Selatan, Papua Tengah, Papua Pegunungan, Papua Barat Daya) changes nothing a player sees (H for
  the split, Wikipedia; M for the coverage). The map keeps the **34 provinces of 2012–2022**, which
  is also what the boundary source has (§6).

## 2. Regional signals, ranked

| # | Signal | Narrows to | In the trainer | Conf. |
|---|---|---|---|---|
| 1 | **Kabupaten (regency) names** on signs and billboards ("Kab. X"); ~417 covered | Regency | Backlog (a second-level set); `city` covers the big ones | M (Plonk It) |
| 2 | **Province** from address, landscape and culture clusters (below) | Province | `dep` set (34) | M |
| 3 | **Architecture and landscape**: Balinese temple gates and crown pinnacles; Minangkabau horn roofs (W. Sumatra); Batak boat roofs (Toba); Toraja tongkonan (Rantepao); tiled roofs = Java (metal roofs north of it); oil palm Sumatra/Kalimantan; rice terraces Java; dry, shrubby Nusa Tenggara; rounded corn hills of Gorontalo; white sand and kaolin of Bangka Belitung (*verify*) | Region, sometimes province | Tips; Relief; `vis` set later | M (Plonk It) |
| 4 | **Landline area codes** on business signs ("Telp. (0274) …"): the first digit is an island group, the next ones a province (§5) | Island group, then province | `tel` set (7 zones) + province prefixes shown | H (table), L (how often seen: "HP" mobile numbers 08xx dominate) |
| 5 | **Poles**: trident tops Central Java/Yogyakarta; double-indent West Java/Jakarta/Banten; long support Nusa Tenggara; Bali's rectangle attachment and blue pole text; North Sumatra's 1+2 insulators | Region | Backlog (visual meta); tip | M (Plonk It) |
| 6 | **Postal codes** (5 digits, first digit 1 Jakarta … 9 Maluku/Papua) on some signs | Region | Tip | M (Plonk It) |
| 7 | **Compass words** in names: Utara N, Timur E, Selatan S, Barat W, Tengah central, Tenggara SE | Direction inside a province | Tip (the province names teach them) | H |
| 8 | Satellite-dish angle (they point at West Kalimantan) | North/south of the equator, east/west | Tip | M (Plonk It) |
| 9 | Churches (Christian areas: North Sulawesi, NTT, Toraja, Batak lands) | Region | Tip | M |
| 9b | **Regional scripts** on official signs: Javanese (Yogyakarta, Surakarta), Balinese (all Bali), Sundanese (West Java), Lontara (Makassar), Jawi (Aceh, Riau) | Province | Tips | H (reviewer), M |
| 9c | Local vehicles: Jakarta's bajaj, Medan's sidecar becak, Gorontalo/Sulawesi bentor | City, region | Tips | M |
| 10 | Plate letters (B Jakarta, D Bandung, DK Bali, …) | Plate region | **Not used**: Plonk It notes plates show as three white blurred sections; codes follow old residencies, finer than provinces in Java | M |

Myths: "yellow centre line = a region" — no, yellow is newer paint everywhere and rare in Gen 3
(M, Plonk It). UK-style bollards point to Kalimantan but exist elsewhere.

## 3. Study-set decisions

| Set | Decision | Why |
|---|---|---|
| `dep` | **Enabled**: the 34 provinces (2012–2022), labelled "Provinces" | The unit addresses and most region clusters resolve to; codes hidden |
| `reg` | **Area filter only**: 7 island groups (Sumatra, Java, Bali & Nusa Tenggara, Kalimantan, Sulawesi, Maluku, Papua); names ours | Groups with real Street View signals (roofs, palms, dry Nusas, Sulawesi poles); players know the islands, so no study set |
| `city` | **Enabled**: ~85 places | All 34 capitals plus regency seats on covered trunk roads; none in Papua beyond the two capitals (+ Sorong) |
| `tel` | **Enabled**: 7 zones by the first digit after 0 (2, 3, 4, 5, 6, 7, 9) | The zones nearly repeat the island groups: card and tips teach the 3-digit groups (061 Medan, 0274 Yogyakarta, 036 Bali, 041 Makassar). Passes the granularity rule (every zone is whole provinces, H), small legend, a learnable west→east pattern; the province's 3-digit groups are shown, never quizzed |
| `riv` | **Skipped** | Rivers test fails: town names do not carry rivers (Kapuas, Mahakam, Musi, Barito); coverage along them is sparse |
| `nom` | **Enabled** (2026-12-31, §14; skipped until then) | Ten name beginnings, one to four provinces each. Suka- is left out (it overlaps Ci-, 82 %), and so are the Javanese endings (-rejo, -harjo, -mulyo): transmigration spread them to Sumatra, Kalimantan and Sulawesi |
| `road` | **Skipped** | National routes are not numbered on signs in coverage; waystones give town abbreviations |

## 4. Grouping (Area filter only)

| Key | Name (en) | Provinces |
|---|---|---|
| `id-sum` | Sumatra | Aceh, Sumatera Utara, Sumatera Barat, Riau, Kepulauan Riau, Jambi, Sumatera Selatan, Kepulauan Bangka Belitung, Bengkulu, Lampung (10) |
| `id-jaw` | Java | DKI Jakarta, Banten, Jawa Barat, Jawa Tengah, DI Yogyakarta, Jawa Timur (6) |
| `id-nus` | Bali and Nusa Tenggara | Bali, Nusa Tenggara Barat, Nusa Tenggara Timur (3) |
| `id-kal` | Kalimantan | Kalimantan Barat, Tengah, Selatan, Timur, Utara (5) |
| `id-sul` | Sulawesi | Sulawesi Utara, Gorontalo, Sulawesi Tengah, Sulawesi Barat, Sulawesi Selatan, Sulawesi Tenggara (6) |
| `id-mal` | Maluku | Maluku, Maluku Utara (2) |
| `id-pap` | Papua | Papua, Papua Barat (2) |

34 (checked). The BPS province codes follow the same groups (1x Sumatra, but 21 Kepulauan Riau and 19 Bangka Belitung; 3x Java, 5x Bali–Nusa
Tenggara, 6x Kalimantan, 7x Sulawesi, 8x Maluku, 9x Papua; H, COD-AB pcodes). Region keys must not
collide with department ids, hence `id-…`.

## 5. Area codes (phone.json)

Zones by the first digit after 0. From Wikipedia's per-province list and libphonenumber `62.txt`
(checked line by line by the reviewer; they differ only where no zone changes: 0379 Alor and Lampung's 084 are in Wikipedia only, libphonenumber has Kalabahi 0386, "0356 Rembang/Tuban" (Wikipedia: Rembang 0295, Tuban 0356; Wikipedia followed), 0730 Kota Agung (Lampung) and some Papua codes; H). Each zone is whole
provinces (H). Shared codes stay inside one zone: 021 (Jakarta, Tangerang in Banten, Bekasi/Depok
in Jawa Barat), 0627 (Aceh / Sumatera Utara), 0526 (Kalimantan Tengah / Selatan).

| Zone | Name in data | Provinces → 3-digit groups shown on the card (`localPrefixes`, join '') |
|---|---|---|
| 02 | Java west and centre | DKI Jakarta 021; Banten 021, 025; Jawa Barat 021, 022, 023, 025, 026; Jawa Tengah 024, 027, 028, 029; DI Yogyakarta 027 (0274) |
| 03 | East Java, Bali, Nusa Tenggara | Jawa Timur 031–035; Bali 036; NTB 037; NTT 038 (and 0379 Alor) |
| 04 | Sulawesi | Sulawesi Tenggara 040; Sulawesi Selatan 041, 042, 047, 048; Sulawesi Barat 042; Sulawesi Tengah 045, 046 (+0409); Sulawesi Utara 043; Gorontalo 043, 044 |
| 05 | Kalimantan | Kalimantan Selatan 051, 052; Kalimantan Tengah 051, 052, 053; Kalimantan Barat 053, 056; Kalimantan Timur 054, 055; Kalimantan Utara 055 |
| 06 | Aceh and North Sumatra | Sumatera Utara 061, 062, 063; Aceh 062, 064, 065 |
| 07 | Rest of Sumatra | Sumatera Selatan 070, 071, 073; Kepulauan Bangka Belitung 071; Bengkulu 073; Lampung 072; Jambi 074; Sumatera Barat 075; Riau 076; Kepulauan Riau 077 |
| 09 | Maluku and Papua | Maluku 091; Maluku Utara 092; Papua 090, 096–098 (0901 Timika, 0902 Agats); Papua Barat 095, 098 |

7 zones, 34 provinces (checked). Card display "036" (zone "03" + prefix "6", `localPrefixJoin: ''`;
plan decides whether prefixes are stored as the third digit or whole). Mobile numbers (08xx) are
not regional: the tip says so. No 08 zone (Lampung's odd 084 entry ignored, *verify*).

## 6. Province data (departments.json)

- **Outline: OCHA COD-AB (BPS), not Natural Earth.** NE 1:10m admin-1 has **33** units: no
  Kalimantan Utara (split from Kalimantan Timur in 2012). geoBoundaries gbOpen IDN is OSM-derived
  (ODbL), not allowed for outlines (`docs/licensing.md`). COD-AB admin-1 has the 34 provinces with
  BPS pcodes (ID11 Aceh … ID94 Papua), no ISO codes: the build maps pcode → ISO 3166-2 suffix
  (AC, SU, SB, RI, KR, JA, SS, BB, BE, LA, JK, BT, JB, JT, YO, JI, BA, NB, NT, KB, KT, KS, KI,
  KU, SA, GO, ST, SR, SN, SG, MA, MU, PA, PB). The 104 MB GeoJSON is downloaded to `.cache/` from a
  pinned HDX resource URL; simplification must keep `outline.json` near Thailand's 150 KB despite
  thousands of islands (drop small rings, keep each unit's largest). *Verify* every capital by
  point-in-polygon.
- Licence **CC BY-IGO 3.0** = CC Attribution with an IGO clause; the policy allows "CC BY (any
  version)". Credit: "Province boundaries: BPS – Statistics Indonesia via OCHA (HDX), CC BY-IGO 3.0".
  Owner confirms (§10).
- `name`: official Indonesian short forms as on signs: "DKI Jakarta" → "Jakarta", "Daerah
  Istimewa Yogyakarta" → "Yogyakarta", "Kepulauan Bangka Belitung" → "Bangka Belitung"; the
  others as in COD-AB (Jawa Barat, Sumatera Utara, Nusa Tenggara Timur…). English text (descriptions)
  translated in copy; names never.
- `prefecture`: provincial capital. Kalimantan Selatan's capital moved from Banjarmasin to
  Banjarbaru (Law 8/2022, M, *verify*); Maluku Utara's is Sofifi (Ternate the main city);
  Kalimantan Utara's Tanjung Selor. the capital law (3/2022, amended 2023) names Nusantara, and Jakarta's status law is 2/2024, but
  the move takes effect only by presidential decree (M) — the card says nothing about it.
- No `plate`, no `successor` (§2 #10, §1).

## 7. Cities (cities.json)

~85 places, GeoNames coordinates (CC BY 4.0) to 3 decimals, province by point-in-polygon on the
outline. All 34 capitals. Tier 1 (≈20, trimmed after the full-view check, Java is dense): Jakarta,
Bandung, Semarang, Yogyakarta, Surabaya, Malang, Denpasar, Mataram, Kupang, Medan, Banda Aceh,
Padang, Pekanbaru, Palembang, Bandar Lampung, Pontianak, Banjarmasin, Balikpapan, Makassar, Manado,
Palu, Ambon (22; Jayapura demoted to tier 2: no coverage). Others: regency seats and towns on covered trunk roads — Java (Bogor,
Tangerang, Cilegon, Sukabumi, Cirebon, Tasikmalaya, Garut, Tegal, Purwokerto, Cilacap, Pekalongan,
Magelang, Surakarta, Kudus, Madiun, Kediri, Jember, Banyuwangi, Probolinggo, Pamekasan or Sumenep on Madura), Bali (Singaraja, Gilimanuk),
Nusa Tenggara (Praya, Bima, Sumbawa Besar, Labuan Bajo, Ruteng, Ende, Maumere, Waingapu, Soe, Atambua), Sumatra
(Lhokseumawe, Pematangsiantar, Balige, Sibolga, Takengon, Bukittinggi, Dumai, Batam, Lahat, Lubuklinggau, Metro, Tanjung Pandan),
Kalimantan (Singkawang, Ketapang, Pangkalan Bun, Sampit, Bontang, Tarakan, Samarinda), Sulawesi (Parepare, Watampone,
Palopo, Rantepao, Luwuk, Poso, Bitung, Tomohon, Kotamobagu, Baubau, Kolaka), Maluku (Ternate). Papua: only the two capitals (Sorong dropped: no coverage).
Built (stage 2): **90** places, 22 tier 1 (17 after QA: Bandung, Semarang, Malang, Mataram and Balikpapan to tier 2, their labels ran into Jakarta's, Surabaya's, Denpasar's and Palu's at the full view), from about 99 candidates; cut for the 90 cap: Cilegon,
Probolinggo, Gilimanuk, Soe, Metro, Lahat, Bontang, Kotamobagu, Tomohon. Every GeoNames point falls in its
expected province on the COD-AB polygons (Mamuju included). Lookups by GeoNames spelling: Pangkalpinang
(the official one-word form, used as the name), Pangkalan Bun (GeoNames "Pangkalanbuun"). The data was
generated by a throwaway script from the tables in this file; it is not kept in the repo.

## 8. Engine and UX notes for the plan

- **Shape**: 46° of longitude by 17° of latitude (≈ 3:1). At 390 px the full view is a thin
  strip; Java, Bali and Lombok are a few px tall. The scope zoom (Area filter) is the main tool on
  phones; the tip says so. No layout change proposed; QA checks the map height at 390 px.
- **Smallest units**: Jakarta (~660 km²), Yogyakarta, Bali, Banten, Gorontalo, Bangka Belitung,
  Kepulauan Riau (scattered islands, no single blob). Hit targets via the existing 32 px rule.
- **Islands**: units made of many islands (Riau Islands, Maluku, NTT) must keep enough rings to
  read; tiny islands dropped by area. Bali/Lombok/Sumbawa/Flores chain must stay visible.
- **No coverage in Papua (owner decision 3)**: option A — quiz Papua and Papua Barat like any
  province (no engine change); option B — a country-agnostic `Department.coverage: 'none'`: the
  unit is drawn and in Learn, its card says "No Street View coverage", and it is left out of
  Practice targets and distractors (dep and tel). B is closer to the coverage-weighting principle
  but touches practice selection; A costs nothing. **Recommended: A now, B as a backlog item**; Papua's and Papua Barat's descriptions mention the 2022 split
  (Peru's Iquitos and Guatemala's Petén would use it too) — 2 of 34 units.
- **QA screen checklist** (ux-expert): Learn `dep`, `city`, `tel` at 1280 and 390 px, light and
  dark, en / be / ru; the full view (label density over Java and Nusa Tenggara); Area = Java and
  Area = Bali and Nusa Tenggara zoomed; tap Jakarta, Yogyakarta, Bali, Banten, Gorontalo at 390 px;
  the `tel` legend (7 entries) and a card showing "036"; Kepulauan Riau's islands; Relief over
  Sumatra's Barisan range, Java's volcanoes, Papua; Practice `dep` find and name on phone.

## 9. Backlog entries to add with the PR

- Kabupaten as a second-level set (~417 covered regencies; COD-AB admin-2 is a CC BY-IGO source).
- `Department.coverage: 'none'` (Papua; also Peru, Guatemala candidates) if option A is chosen.
- ~~Prefix pattern kind for `nom`~~: built, §14.
- Visual meta: Indonesian poles by region, roof types (tiles vs metal, Minang, Batak, Toraja,
  Bugis, Bali), oil palm vs rice, dry Nusa Tenggara.
- Postal-code first digit as a zone set (if a second zone set per country is ever supported).

## 10. Owner decisions

All six approved by the owner on 2026-12-04 as recommended (CC BY-IGO exception, Papua option A).


1. Units: the 34 provinces of 2012–2022, not the 38 since 2022 (the split is all in uncovered
   Papua) — **recommended**.
2. Outline from OCHA COD-AB (BPS), **CC BY-IGO 3.0** — **recommended**, recorded as an approved
   exception in `docs/licensing.md` (a ported CC BY with an IGO dispute clause), credit in every copy; the alternatives are NE without Kalimantan Utara or ODbL OSM.
3. Papua without coverage: A (quiz as usual, backlog entry) — **recommended**; or B (engine flag now).
4. Sets `dep`, `city`, `tel` (7 zones); skip `riv`, `nom`, `road`; no plates — **recommended**.
5. Grouping: the 7 island groups as the Area filter only — **recommended**.
6. Names: Indonesian short forms (Jakarta, Yogyakarta, Bangka Belitung, Jawa Barat …), not
   English exonyms — **recommended**.

## 11. Spec review (geoguessr-pro, fresh context, 2026-12-04)

Agreed with the sets, the Area filter, 34 provinces and option A. Changes taken: Papua's 090 added;
the source comparison reworded (differences listed, none moves a zone); Kepulauan Riau is BPS 21;
`tel` taught through the 3-digit groups; CC BY-IGO recorded as an explicit licence exception; Jayapura
to tier 2 and Sorong dropped (coverage); Nusantara laws corrected; regional scripts and local
vehicles added as tips; ~12 covered towns added that carry clues (Madura, Toba, Gayo, Bugis, Flores
and Timor interior, Lombok). Capitals Banjarbaru, Sofifi and Tanjung Selor confirmed (H).

## 12. Checks (2026-12-04)

- `typecheck`, `lint`, `test` (511), `validate:data` (8 countries, 0 errors, 0 warnings), `build`: pass.
- `npm run smoke` on all countries, three languages, `--compare` against a `main` snapshot: no change in the
  seven other countries; `smoke -- indonesia --shots` passes (21 screenshots).
- QA (Playwright, 1280 and 390 px, light and dark, en / be / ru): 0 page errors and no horizontal scroll. 29 of 34
  province labels show at the full view with no overlap. On tel, Bali's card shows 036 and Jawa Tengah's 024, 027,
  028, 029. Relief shows Papua's highlands and Java's volcanoes; Sumatra's Barisan range is faint.
- Smallest units tapped at 390 px: Jakarta (2 × 2 px), Yogyakarta, Bali and Banten zoom first and open the right
  card on the second tap; Gorontalo opens at once.
- Fixed after QA: five tier-1 cities to tier 2 (Java's labels ran together); Kepulauan Riau's and Maluku's
  labels moved from open sea onto Bintan and Seram (`departmentLabelOffsets`).
- Open (backlog): on a phone the map box is portrait, so the 3:1 country fills only ~150 px of a 490 px box
  and an Area scope such as Jawa leaves sea above and below (fixed 2026-12-31, `docs/specs/phone-map.md`).
- Not checked: a real phone; Practice in every language × width × theme beyond smoke's coverage.

## 13. Visual cues (`cues.json`, geoguessr-pro, 2026-12-09)

Spec: `docs/specs/visual-cues.md`. Photos are linked from Wikimedia Commons, never bundled; each file
was checked through the Commons API (author, licence, licence URL) on 2026-12-09. Recheck the files
once a year: a Commons file can be deleted or relicensed.

Scope: landscape, greenery and forest, plants and crops, house styles, roofs. Car meta, poles,
bollards, plates, signs and country-wide things are left out. Cue text is in our own words.
Plonk It (https://www.plonkit.net/indonesia, read 2026-12-09) is cited for player relevance only;
none of its images or wording is used. The data is `cues.json`; names, alt texts and the be/ru translations were written afterwards (docs/specs/visual-cues.md).

### 13.1 Coverage weighting (what this list assumes)

- **No Street View on Papua and nearby islands** (Plonk It, H). So the brief's "Papua highlands"
  cue is dropped: it never shows up in a round.
- Coverage is sparse in Kalimantan, Aceh, Central Sulawesi and North Maluku, so cues from there
  rank lower. It is dense on Java, Bali, South and North Sulawesi, and along Sumatra's trunk roads.
- Maluku and North Maluku have no cue that is visible, regional and frequent enough to drill.
  It is honest to leave them without cues; the UI must not suggest otherwise.

### 13.2 Cue list (15)

`practice`: `province` = gradable at province level (H only); `group` = H, but it splits the
country by island group, not by province: grade it on the 7 Area groups; `—` = Learn only.

| # | id | cat. | Core | Also | Anchor | Conf. | Practice | Pictures |
|---|---|---|---|---|---|---|---|---|
| 1 | java-tile-roofs | roof | BT JK JB JT YO JI | LA SS JA BA NB KS | — | H | group (Jawa) | 2 |
| 2 | minangkabau-gonjong | house | SB | RI JA BE | — | H | province | 2 |
| 3 | batak-toba-roof | house | SU | — | Lake Toba / Samosir 2.62, 98.80 | H | province | 1 |
| 4 | toraja-tongkonan | house | SN | SR | Rantepao −2.97, 119.90 | H | province | 1 |
| 5 | bugis-stilt-house | house | SN | SR SG | — | H | province | 2 |
| 6 | bali-compounds | house | BA | NB | — | H | province | 1 |
| 7 | sumba-peaked-roofs | roof | NT | — | Sumba (Waikabubak) −9.64, 119.41 | H | province | 1 |
| 8 | kalimantan-wooden-houses | house | KS KT | KB KI KU RI | — | M | — | 1 |
| 9 | oil-palm | plant | RI JA SU SS KB KT KI | AC SB BE LA BB KS KU SR | — | H | group (Sumatera, Kalimantan) | 1 |
| 10 | sawah-java | crop | JB JT YO JI | BT SN SS LA BA NB | — | M | — | 1 |
| 11 | teak-forest | forest | JT JI | YO JB SG | — | M | — | 1 |
| 12 | nusa-dry | landscape | NB NT | JI | — | H | group (Bali & Nusa Tenggara) | 1 |
| 13 | lontar-palms | plant | NT | NB JI SN | — | M | — | 1 |
| 14 | gorontalo-corn-hills | crop | GO | SA ST | — | H | province | 0 |
| 15 | bangka-white-soil | landscape | BB | — | — | H | province | 1 |

#### Cue texts (our own words) and sources

1. **java-tile-roofs**: orange-brown clay tile roofs (genteng) on almost every house, often hipped
   limasan or joglo shapes. North of Java, plain corrugated metal takes over. Tiles thin out across
   southern Sumatra, Bali, Lombok and South Kalimantan, where they look flatter.
   Sources: Plonk It; [Javanese traditional house](https://en.wikipedia.org/wiki/Javanese_traditional_house).
   The *metal roofs elsewhere* side is folded into this cue: on its own it is a country-wide default,
   not a cue.
2. **minangkabau-gonjong**: roof ridges sweep up into sharp horn-like spires, on old rumah gadang
   and also on offices, banks, schools and gates (the modern use is what you mostly see from the road).
   Batak roofs are saddle-shaped too, but rise less steeply and have no spires.
   Sources: Plonk It; [Rumah gadang](https://en.wikipedia.org/wiki/Rumah_gadang).
3. **batak-toba-roof**: stilt houses under a huge saddle roof whose front gable juts out over the
   entrance, today usually in corrugated metal; concentrated around Lake Toba and Samosir.
   Sources: Plonk It; [Batak architecture](https://en.wikipedia.org/wiki/Batak_architecture).
4. **toraja-tongkonan**: raised houses with a boat-shaped roof curving up high at both ends, in rows
   beside ordinary houses in green mountain valleys. Very local (Rantepao–Makale); a related style
   around Mamasa (SR). Sources: Plonk It; [Tongkonan](https://en.wikipedia.org/wiki/Tongkonan).
5. **bugis-stilt-house**: wooden houses on tall stilts with a steep gable; look for horizontal slats
   stacked in the gable triangle and crossed ridge horns. Lowland South Sulawesi; rare elsewhere
   (Plonk It: a few in East Kalimantan and Lombok, Bugis migrants).
   Sources: Plonk It; [Bugis](https://en.wikipedia.org/wiki/Bugis).
6. **bali-compounds**: brick-and-carved-stone compound walls, split gates and roofed gateways, family
   shrines with tiered black thatch, crown-like roof pinnacles. All over Bali; some in western Lombok.
   Sources: Plonk It; [Balinese architecture](https://en.wikipedia.org/wiki/Balinese_architecture).
7. **sumba-peaked-roofs**: thatched houses with a very tall, narrow central peak, like a hat. Only on
   Sumba (mostly the west). Sources: Plonk It; [Sumba](https://en.wikipedia.org/wiki/Sumba).
8. **kalimantan-wooden-houses** (M): plank-walled houses on low stilts, steep roofs of ironwood
   shingles (sirap) or metal with crossed horns on the gables, often along rivers and canals.
   Horned gables are also seen in Riau and South Sulawesi, and coverage is thin, hence M.
   Sources: Plonk It (shingle roofs; horned gables in KS, KT, RI, SN); [Banjar people](https://en.wikipedia.org/wiki/Banjar_people).
9. **oil-palm**: rows of oil palms with thick, rough trunks covered in old leaf bases and long
   arching fronds, often for kilometres. Mostly Sumatra and Kalimantan; rare on Java and Sulawesi.
   Sources: Plonk It; [Palm oil production in Indonesia](https://en.wikipedia.org/wiki/Palm_oil_production_in_Indonesia).
10. **sawah-java** (M): flat, continuous wet rice fields reaching to volcanoes, with villages as tree
    islands. Rice grows almost everywhere, so this only *tilts* towards Java (then SN, BA, NB).
    Sources: Plonk It; [Rice production in Indonesia](https://en.wikipedia.org/wiki/Rice_production_in_Indonesia).
11. **teak-forest** (M): even-aged stands of straight, pale-barked trees with huge leaves, bare and
    grey in the dry season: state (Perhutani) teak in the northern lowlands of Central and East Java;
    also on Muna. Not in Plonk It; my addition, so M until a second player source confirms it.
    Sources: [Perhutani](https://en.wikipedia.org/wiki/Perhutani); [Teak](https://en.wikipedia.org/wiki/Teak).
12. **nusa-dry**: low, shrubby, often brown vegetation on bare hills, grassland and savanna instead of
    tall green forest. Strongest from Sumbawa east (Sumba, Timor); eastern Java can look dry too.
    Sumba's savanna is folded in here (Plonk It: "occasionally" in north Sumba).
    Sources: Plonk It; [Lesser Sunda Islands](https://en.wikipedia.org/wiki/Lesser_Sunda_Islands).
13. **lontar-palms** (M): tall palms with straight bare trunks and a round crown of stiff fan
    leaves, scattered over fields and savanna; Timor, Rote, Sabu and Sumba; also Madura and Jeneponto.
    Coconuts have feather leaves. Not in Plonk It (my addition).
    Sources: [Borassus flabellifer](https://en.wikipedia.org/wiki/Borassus_flabellifer); [Rote Island](https://en.wikipedia.org/wiki/Rote_Island).
14. **gorontalo-corn-hills**: very round green hills cleared almost to the top and planted with corn
    (sometimes sugarcane), with clumps of palms. Plonk It calls it extremely common in Gorontalo.
    Sources: Plonk It; [BPS Gorontalo, maize output](https://gorontalo.bps.go.id/en/pressrelease/2016/07/01/342/produksi-jagung-tahun-2015-sebanyak-643-513-ton-pipilan-kering.html)
    (the province's "corn agropolitan" identity).
15. **bangka-white-soil**: bright white sand over red soil, spilling onto road edges, plus white pits
    and turquoise ponds from tin mining. Plain red laterite is common everywhere; the white layer is the cue.
    Sources: Plonk It; [Bangka Island](https://en.wikipedia.org/wiki/Bangka_Island) (tin mining).

#### Checked and dropped

| Candidate | Why dropped |
|---|---|
| Papua highlands | No coverage (Plonk It). |
| Kalimantan peat / blackwater | Seen only at rivers; no player source; overlaps cue 8. |
| Rice terraces (as their own cue) | Terraces in Bali, Java, Toraja, Flores: they split nothing; folded into cue 10. |
| Sulawesi two-level metal roof | Plonk It says "mainly Sulawesi, but elsewhere too"; no free picture; M with little payoff. |
| Eastern South Kalimantan karst | One road, look-alikes in SN (Maros) and SB; no free picture. Better as a tip. |
| Nias palm-leaf roofs, Lombok lumbung roofs | Rare in coverage. |
| Swiftlet houses (walet) | A building type, not in scope, and spread over several islands. |
| Lake Toba scenery | Folded into cue 3 (the anchor). |

### 13.3 Pictures (17 files for 14 cues, all checked with the Commons API on 2026-12-09)

All are ground-level and roughly what a player sees from a road. Licence mix: CC0 2, PD 2
(Indonesian government works, `PD Indonesian Government`), attribution-only 1, CC BY 6, CC BY-SA 6.
Full metadata (author, licence, licence URL, thumb, size, page) is in the JSON.

| Cue | File (Commons title) | Licence | Where | Note |
|---|---|---|---|---|
| 1 | Rumah Limasan Mijosastran (3).jpg | PD | Yogyakarta | tile roofs on an ordinary house |
| 1 | Rumah Tradisional Jawa di Salatiga (12).jpg | CC BY-SA 4.0 | Central Java village | |
| 2 | A rumah gadang, Minangkabau traditional house, in Sumpu, West Sumatra in 2017.jpg | CC BY 4.0 | Tanah Datar | |
| 2 | Kantor Wali Nagari Tigo Balai.jpg | CC BY-SA 4.0 | Agam | the modern office use: the key teaching picture |
| 3 | Batak-village 09N9400-01.jpg | CC BY 3.0 | Samosir | metal-clad Batak roofs, as seen in coverage |
| 4 | Tongkonan (huizen) en moderne woonhuizen in een dorp in Tana Toraja, KITLV 160852.tiff | CC BY 4.0 | Tana Toraja | TIFF; Commons serves a JPEG thumb |
| 5 | Rumah tradisional Bugis-Makassar Bulukumba.JPG | CC BY 3.0 | Bulukumba | gable slats and horns |
| 5 | Bugis houses Sulawesi.jpg | CC BY-SA 2.0 | Makassar–Watampone road | a road view |
| 6 | Traditional village, Bali.jpg | CC BY 2.0 | Bali | walls and gates; no pinnacle close-up |
| 7 | Houses bondokodi sumba.JPG | CC BY-SA 3.0 (+GFDL) | West Sumba | a village, not the famous Ratenggaro |
| 8 | Kantor Desa Benawa Tengah, Hulu Sungai Tengah.JPG | Attribution | Barabai, KS | steep roof with crossed gable horns |
| 9 | Jalan Lintas NESS, Muaro Jambi, JA (10).jpg | CC0 | Jambi | a road through oil palm |
| 10 | Jalan Desa Kepurun.jpg | CC0 | Kepurun (Klaten / DIY border) | a road through sawah |
| 11 | Hutan Bojonegoro.jpg | PD | Bojonegoro | a road through dry-season teak |
| 12 | WestSumbawalLandscape.JPG | CC BY-SA 3.0 | West Sumbawa | panorama-like strip (3648×1366) |
| 13 | Landscape South Central Timor.jpg | CC BY-SA 4.0 | TTS, Timor | lontar over fields |
| 15 | Kaolin Lake 1.jpg | CC BY-SA 4.0 | Bangka | a mining pond, not a road; shows the white soil |

No picture: **14 gorontalo-corn-hills**. I searched Commons (Gorontalo, Boalemo, Pohuwato,
Paguyaman, corn) and found only offices, beaches and food. Text only for now.

Rejected on purpose: "Jalan Nganjuk Bojonegoro di Rejoso.jpg" (tagged PD as a government work,
but it looks like a Street View frame: possible Google imagery); "Tembuku 200507-1.jpg" (no author
recorded, so it cannot be credited); Ratenggaro and Penglipuran (famous showpiece villages: they
teach the extreme, not the norm); Tropenmuseum/KITLV pre-war photos (the wrong era for coverage).

**Licence decision needed (owner):** 6 of the 17 files are CC BY-SA. The brief allows linked,
unmodified BY-SA files, but `docs/licensing.md` ("Wikimedia Commons") still says BY-SA needs owner
approval. Without BY-SA: cues 7, 12, 13 and 15 lose their only picture (no non-SA alternative
found), and cues 2 and 5 keep one each. The "Attribution" file (cue 8) uses Commons'
`{{Attribution}}` template (credit only): allowed, but it has no `LicenseUrl`, so the template
page is recorded instead. The two PD files have an empty licence URL.

**Engine notes from the API check:**
- Asking for `iiurlwidth=640` now gives `thumbwidth: 640`, but the URL points to a **960px** bucket
  on `thumb.wikimedia.org`, with `utm_*` query parameters. The JSON keeps that URL minus the `utm_*`
  part. Build the URL from the API or `Special:FilePath/<file>?width=640` rather than hand-assembling
  `/thumb/x/xy/<file>/640px-…`, and size the image box in CSS.
- `Artist` is HTML: strip tags; one file's author field says "Ezagren (bicara / talk)", stored as "Ezagren".

*2026-12-11: every cue now needs a photo (`validate:data`). Gorontalo's round corn hills have no free
photo on Commons (searched: Gorontalo, Boalemo, Pohuwato, maize fields in Indonesia). It now shows
"Jagun, sigi.jpg" (Johntaufan, CC BY-SA 4.0: corn below hills in Sigi, Sulawesi Tengah, a "seen too"
province) and "Sulawesi trsr DSCN0963 v1.JPG" (T. R. Shankar Raman, CC BY-SA 3.0: Gorontalo's hills
cleared for shifting cultivation near Nantu, coconut palms below). Both checked through the Commons
API. Replace the first with a photo of the hills themselves when one appears.*

*2026-12-11: second photos for two cues whose only photo was weak. Bangka: "Kaolin Lake 1.jpg" is
a quarry lake, not what the road shows; Commons has no road-level photo of the white sand (searched
Bangka roads, kolong, tambang timah, Belitung: only kaolin lakes), so the second is a village road in
Air Duren with a pale sandy bank at its edge (Cun Cun, CC BY-SA 4.0). Bali: "Desa Penglipuran
01.jpg" (Festus Nathanael Simanullang, CC BY-SA 4.0), the lane of Penglipuran with its walled
compounds, gateways and shrines; a showcase village, tidier than most, but every element is the
cue.*

### 13.4 Practice proposal (player's view)

*Reconciled in the spec (§6): every drilled cue is graded on its `core` provinces (the island-wide
cues list every province of their spread, so no separate group grading), an `also` province is a
neutral tap, and the text-only cue (Gorontalo) is asked with its description instead of a photo.*

What a player needs: "I see X in a panorama → where do I click?" So the core drill goes from the
clue to the map. Recognising a named cue is secondary.

1. **Picture → tap the area** (main kind). Show a cue picture (never its name or caption until it
   is answered). Correct = any `core` province; `also` = "close: also seen here", counted as
   correct without a Leitner promotion. For `group` cues the target is the island group (the
   existing Area grouping): tap any province in Sumatera or Kalimantan for oil palm. After the
   answer, show the cue text, all core and also provinces lit, and the credit.
2. **Cue name/text → tap the area.** The same grading, without the picture. This covers cue 14
   (no picture) and doubles as a text drill.
3. **Province or group highlighted → which cue?** Pick from 4. Distractors must be **impossible**
   there, not merely less typical: never offer a cue whose core or also lists contain the
   highlighted unit. Example: for SN, only one of tongkonan or Bugis can be the answer, and the
   other may not be a distractor. Only `province` cues are used, plus `group` cues when a group is
   highlighted.
4. Leave out "pick the dot". Anchors are learning aids, not exact points.

**Excluded from grading (Learn only):**
- **M cues 8, 10, 11, 13** (owner rule). Also: sawah and teak only tilt the odds; Kalimantan wooden
  houses sit in thin coverage and are confused with Riau and South Sulawesi; lontar is in
  NT, NB, JI and SN at once.
- **`group` cues 1, 9, 12 at province level**: tile roofs mean "Java", not "Central Java"; grading
  them by province would teach a false precision. Grade them only on island groups, or keep them
  Learn-only if the engine cannot grade on groups.
- **Two-cue provinces**: SN has two H cues (tongkonan, Bugis). That is fine for kinds 1 and 2, but
  in kind 3 the other cue must not appear as a distractor (see above).

Practice pool, then: 8 province cues (2–7, 14, 15) and 3 group cues (1, 9, 12). That gives
about 10 questions per round without repeats, which fits a short round.

### 13.5 Open doubts

- Cue 1's `also` list (tiles in LA, SS, JA, BA, NB, KS) comes only from Plonk It; a second source
  would help before it goes on the map.
- Cue 4's `also: SR` (Mamasa tongkonan) is from my own knowledge (L); check it or drop it.
- Cue 11 (teak) and cue 13 (lontar) are not in Plonk It. They are visible and real, but their
  value in rounds is unproven (M).
- Bangka's picture is a mining pond, not a roadside: replace it if a road-level CC picture turns up.
- Cue 6: a second picture showing roof pinnacles or a candi bentar gate from the road would help
  (BY-SA candidates exist in Category:Streets in Bali).
- The BY-SA approval (above) decides 4 of the 14 illustrated cues.

**Street View links (2027-01-01, `docs/specs/street-view-links.md`).** Panoramas we chose ourselves, beside the photos.
Every spot was opened through its pinned link and looked at on 2027-01-01:

| Cue | Spot | Imagery | What it shows |
|---|---|---|---|
| `toraja-tongkonan` | Ke'te Kesu, near Rantepao, SN | Oct 2015 | a row of boat-shaped roofs; old, but the only imagery there |
| `batak-toba-roof` | Jl. Lkr. Tuktuk, Samosir, SU | Dec 2025 | a big saddle roof beside the road |
| `teak-forest` | Jl. Bojonegoro–Ngawi, JI | Feb 2026 | even rows of thin trunks with large leaves, in leaf (not the bare dry-season look) |
| `nusa-dry` | a side road near Dompu, Sumbawa, NB | Jul 2026 | a bare brown hill with scattered shrubs |
| `gorontalo-corn-hills` | a side road near Pangia, Boalemo, GO | Apr 2026 | a round hill under young corn, one palm left standing |
| `lontar-palms` | a village road in the north of Rote, NT | Jan 2024 | a tall fan palm by the road, more behind; wet season, so green |
| `oil-palm` | Jl. Sebanga, Duri, RI | Aug 2025 | oil palms with old leaf bases on the trunks, above a red bank |
| `sumba-peaked-roofs` | Kampung Adat Pasunga, Anakalang, NT | Jan 2024 | a tall, narrow metal-clad peak behind a low roof |

Opened without a clear view, about ten points each: `bangka-white-soil` (Bangka and Belitung, the kaolin pits included),
`kalimantan-wooden-houses` (Banjarmasin, Martapura).

## 14. Name beginnings (`placeNames.json`, 2026-12-31)

Rules and wording: `docs/specs/name-patterns.md`. Counted with `npm run names:count -- indonesia`: 250,190 GeoNames
populated places put in provinces by our outline. **H** for the counts.

| Beginning | Names | In its area | Per 1,000 places, in / out | Origin (source, confidence) |
|---|---|---|---|---|
| Ci- | 15,745 | 94 % Jawa Barat, Banten | 249 / 5.3 | Sundanese cai, water or river ([Banten toponyms](https://journal.unindra.ac.id/index.php/hortatori/article/download/2195/1530), [Ci Ujung](https://en.wikipedia.org/wiki/Ci_Ujung)), H |
| Oe- | 858 | 100 % Nusa Tenggara Timur | 45 / 0.0 | Marks a source of fresh water ([ANU Press](https://press-files.anu.edu.au/downloads/press/p68261/pdf/c11.pdf)), H |
| Meunasah-, Blang- | 667 | 98 % Aceh | 92 / 0.1 | Village prayer and meeting hall ([CORE](https://core.ac.uk/download/490591574.pdf)); open land or rice fields ([UPI](https://ejournal.upi.edu/index.php/gea/article/download/10437/7939)), M |
| Lumban-, Huta- | 991 | 97 % Sumatera Utara | 78 / 0.1 | Village, and a newer village split from it ([USU](https://talentaconfseries.usu.ac.id/ee/article/download/397/343)), M |
| Talang- | 1,474 | 93 % southern Sumatra | 158 / 0.4 | Garden clearing on higher ground that became a hamlet ([Unsri](https://repository.unsri.ac.id/67191/1/21.%20Artikel%20Pattingalloang%20%28Sinta%29%202021.pdf)), M |
| Parit- | 416 | 87 % Riau, Jambi | 114 / 0.2 | Drainage canals of Indragiri Hilir's coconut land ([Teluk Kiambang](https://p2k.stekom.ac.id/ensiklopedia/Teluk_Kiambang,_Tempuling,_Indragiri_Hilir)), M |
| Banjar … | 988 | 94 % Bali | 314 / 0.3 | Neighbourhood community ([Warmadewa](https://www.ejournal.warmadewa.ac.id/index.php/arj/article/download/14214/7183)), H |
| Dasan- | 327 | 98 % Nusa Tenggara Barat | 42 / 0.0 | Sasak hamlet ([Hamzanwadi](https://e-journal.hamzanwadi.ac.id/index.php/fhs/article/view/1288/4288)), H |
| Long … | 87 | 99 % Kalimantan Utara, Timur | 66 / 0.0 | Marks Kayan and Kenyah settlements ([Dayak Daily](https://dayakdaily.com/whats-in-a-name-stories-behind-a-few-of-sarawaks-rural-place-names)), often where a stream meets a river ([Long Selaan](https://en.wikipedia.org/wiki/Long_Selaan)), M. Often glossed "river mouth": no source found, so not claimed |
| Bonto- | 394 | 94 % Sulawesi Selatan | 33 / 0.1 | High ground ([Lau, Maros](https://jurnal.unimed.ac.id/2012/index.php/basastra/article/download/69340/28332/161031)) or hill ([Makassar](https://djpb.kemenkeu.go.id/kppn/makassar2/id/data-publikasi/artikel/3192-makna-di-balik-nama-nama-daerah-di-kota-makassar-warisan-budaya-yang-kaya.html)), M |

Sources were read as search extracts, not in full. **Towns**: 97 examples, 30 for practice only. Coordinates are GeoNames places or
the centre of the district of that name (accurate enough at this scale). GeoNames joins many names that signs
write apart (Dasan Tereng, Talang Padang): the data has the sign's form. Many names repeat within their area (Huta Raja, Dasan Baru).

**Not checked**: how often each name stands on a covered road. Long … and Parit- lie where coverage is thinnest.
**Left out**: Umbul- (Lampung's field huts, hardly any villages), Nanga- (half in Nusa Tenggara), Tumbang … (35 names), Sumber- (72 %).
