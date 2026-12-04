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
| 3 | **Architecture and landscape**: Balinese temple gates and crown pinnacles; Minangkabau horn roofs (W. Sumatra); Batak boat roofs (Toba); Toraja tongkonan (Rantepao); tiled roofs = Java (metal roofs north of it); oil palm Sumatra/Kalimantan; rice terraces Java; dry, shrubby Nusa Tenggara; rounded corn hills of Gorontalo; white sand and kaolin of Bangka Belitung (*verify*) | Region, sometimes province | Tips; Relief; visual-meta later | M (Plonk It) |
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
| `nom` | **Skipped** | Best patterns are prefixes (Sundanese Ci-: Cianjur, Cimahi, Cirebon; Suka-); Javanese endings (-rejo, -harjo, -mulyo) spread with transmigration to Sumatra, Kalimantan and Sulawesi, so an ending teaches a wrong area. Backlog: prefix kind |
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
- Prefix pattern kind for `nom`: now Guatemala, Thailand, Vietnam and Indonesia (Ci-, Suka-).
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
  and an Area scope such as Jawa leaves sea above and below; the zoom stack covers Papua's south coast.
- Not checked: a real phone; Practice in every language × width × theme beyond smoke's coverage.
