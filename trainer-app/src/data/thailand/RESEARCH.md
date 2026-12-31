# Thailand — country brief and data notes

Compiled 2026-12-02. Confidence: **H** = read from a primary dataset or checked against a
published list; **M** = one secondary source, or two that may share an origin; **L** = memory
or community meta, unverified.

Flag: the civil and national tricolour (red–white–blue–white–red), unchanged from
[flag-icons 7.6.0, 4x3/th.svg](https://github.com/lipis/flag-icons/blob/v7.6.0/flags/4x3/th.svg),
MIT (notice in `../FLAGS-LICENSE.md`). 0.3 KB, no edits. Checked 2026-12-02.

Sources reached while compiling: Natural Earth (GitHub mirror), GeoNames `TH.zip`,
en/th Wikipedia (raw wikitext), libphonenumber geocoding `66.txt`, Plonk It's Thailand guide
(read in a browser; used for facts only, nothing copied: `docs/licensing.md`), skarnik.by and
be.wikipedia for the Belarusian terms. Overpass was not tried (no road data).

## 1. Coverage overview

- Thailand has near-complete Google coverage: Generation 3 (mostly no visible car) and
  newer Generation 4 over most of the country; rare bike trekkers; a few rare cars (a car with
  a mirror in the far south, a barred car on Ko Sichang). Plonk It. **M**
- So every province is in play, and the city set is not coverage-weighted beyond preferring
  towns on trunk roads and border crossings.

## 2. Regional signals, ranked by how much they narrow the position

| # | Signal | What it tells | In the trainer | Conf. |
|---|---|---|---|---|
| 1 | **Landline area codes** on shop signs and adverts: 02 Bangkok, then 0 + two digits; codes group whole provinces and the second digit is a region (03 centre/east/west, 04 Isan, 05 north, 07 south) | 2–8 provinces | `tel` set (§5) | H (plan), M (how often seen) |
| 2 | **Highway number first digit**: 1 north, 2 north-east, 3 centre/east incl. the upper south, 4 the rest of the south; 1-digit roads radiate from Bangkok; 4-digit roads stay inside a province | Region, often a corridor | City tip now; `road` set later (§8) | H (DOH via en Wikipedia "Thai highway network"; Plonk It) |
| 3 | **Rural-road prefix**: rural roads (ทางหลวงชนบท) are numbered with the province's two-letter abbreviation, e.g. ชม. for Chiang Mai, seen on waystones and signs (Wikipedia's highway table cites LY.4014, PK 2052, CP.2063) | The province | Shown in the info card (`plate`, §6) | H (abbreviations), M (sign usage) |
| 4 | **Landscape and crops**: mountains in the north-west, flat dry plains north of Bangkok and in Isan, red soil in Isan, rubber and oil palm in the south, coconut plantations west of Bangkok, durian around Chanthaburi, pine and teak in the north | Region | Tips; terrain via the Relief button; landscape set later (backlog) | M (Plonk It) |
| 5 | **Islam in the deep south**: mosques, Jawi script, dress | Pattani, Yala, Narathiwat, parts of Songkhla/Satun | Tip | M |
| 6 | **Town names on signs** (green highway signs give the Latin form under the Thai) | Any | `city` set | H |
| 7 | **Thai-script province names** (plates show the province in Thai; small-road signs may be Thai-only) | The province | Info card (`plate`) | H (names) |
| 8 | **Mekong** on the Laos border | The Isan border (Loei → Ubon) or Chiang Saen / Chiang Khong | Tip, not a set (§3) | H |
| 9 | Poles and insulators (one insulator on the crossbar south of Ranong/Chumphon; 7+ ridges in the far south), bollards with three reflectors in Chiang Mai / Mae Hong Son, city street-sign styles (Bangkok, Pattaya, Chiang Rai), pink taxis (Bangkok), songthaews (Chiang Mai) | Region or city | Backlog (visual meta) | M (Plonk It) |
| 10 | Internet cabinet codes (three-letter province code), wind turbines (Chaiyaphum, Nakhon Ratchasima, Songkhla, Nakhon Si Thammarat) | Province / area | Backlog | M |

## 3. Study-set decisions

| Set | Decision | Why |
|---|---|---|
| `reg` | **Skipped as a set**; the six official regions are the **Area filter** (§4) | A 6-item quiz duplicates the filter (Guatemala's precedent). The groups carry real signals, so they scope the other sets |
| `dep` | **Enabled**: 77 provinces (76 + Bangkok, Natural Earth admin-1, ISO 3166-2 numeric ids, codes hidden) | The unit every other clue resolves to (rural-road prefix, phone zone, plate name) |
| `city` | **Enabled**: 98 places (§7) | Signs name the next town; all 77 capitals plus border, resort and junction towns |
| `tel` | **Enabled**: 21 zones (§5) | Plonk It lists area codes as a regional clue; each zone is a group of whole provinces, so it passes the unit-granularity rule (only four districts follow a neighbour's code) |
| `riv` | **Skipped** | Rivers must help place a panorama. Thai town names do not carry river names (no "-sur-Seine"); bridge signs name rivers mostly in Thai; the Chao Phraya, Ping and Nan cross plains that look alike for hundreds of km, so knowing the river does not narrow the position. The one useful river fact, the Mekong as the Laos border, is a single tip. Natural Earth is also weak here: it labels the Nan "Yom" and has no Yom, Wang, Pa Sak or peninsula rivers (notes in `scripts/build-outline.ts`) |
| `nom` | **Enabled** (2026-12-31): 4 name beginnings (§10) | Mae north, Non Isan, Khuan south, Kampong the Malay south. Nong, Bang and Khlong failed the count; -buri / -thani endings are spread nationwide |
| `road` | **None** | The road-number set was dropped for every country on 2026-12-08 (`docs/specs/roads.md`); the first-digit rule is tip material (§8) |

## 4. Grouping: the six official regions, Area filter only

The six-region system of the National Geographical Committee (1977), as taught in Thai schools
and listed in th Wikipedia "จังหวัดของประเทศไทย": North 9, Northeast 20, Central 22, East 7, West 5,
South 14 (= 77). Names are romanised Thai, like Germany's "Ost": **Phak Nuea**, **Isan**,
**Phak Klang**, **Phak Tawan Ok**, **Phak Tawan Tok**, **Phak Tai**. **H** for membership.
`capital` is the largest city (Chiang Mai, Nakhon Ratchasima, Bangkok, Chon Buri, Ratchaburi,
Hat Yai): the regions have no seat.

Doubt: the four-region system (and the DOH road digits) puts the lower north (Phitsanulok,
Sukhothai, Tak, Kamphaeng Phet, Uttaradit…) in the north, whereas the six-region system puts most
of it in Central and Tak in the West. The official six-region system was kept; the tips say where
the lower north sits.

## 5. Area codes (phone.json)

From en Wikipedia "Telephone numbers in Thailand" (citing the NBTC's ITU communication of
2021) and libphonenumber `geocoding/en/66.txt` (Apache 2.0; generated from Wikipedia, so not
independent). They agree, except that libphonenumber omits the newer Bueng Kan and Nong Bua
Lamphu (042 per Wikipedia). **H**

- 21 zones: 02, 032–039, 042–045, 053 (052 also, same provinces), 054–056, 073–077.
- Exceptions below province level, in the zone texts and the tip, not on the map: Phutthamonthon
  (Nakhon Pathom) 02; Nam Nao (Phetchabun) 043; Sam Ngam and Wachirabarami (Phichit) 055.
- Format: 9 digits with the 0 (02 + 7, others 0XX + 6). Mobile 06/08/09 + 8 digits (06 also
  VoIP), not regional.
- `borderDepartements` is empty (hides the filter): with zones of 2–8 provinces nearly every
  province is on a zone border.
- Zone names are the main province; hues are grouped by the second digit (blues 03x, oranges 04x,
  greens 05x, magentas 07x).

## 6. Province data (departments.json)

- `name` from Natural Earth with RTGS overrides (Bangkok, Phang Nga, Nong Bua Lamphu);
  `prefecture` is the capital town (GeoNames PPLA; "Ayutthaya" for Phra Nakhon Si Ayutthaya,
  as on signs; Nonthaburi for GeoNames "Mueang Nonthaburi").
- `plate` = the Thai name · the two-letter abbreviation, e.g. `เชียงใหม่ · ชม.`; Bangkok has
  the name only (its rural-road prefix is not confirmed). Abbreviations from th Wikipedia's
  province table, cross-checked with th Wikipedia "รายชื่ออักษรย่อของจังหวัดในประเทศไทย": all
  76 Thai abbreviations agree (only some Latin codes differ, which are not used). The field is
  meant for plates; here the label says "In Thai script (name · rural-road prefix)". Thai plates
  do show the province name, but plates are usually blurred, so the road prefix is the part that
  matters. Engine note: a dedicated "sign code" field would be cleaner (backlog).

## 7. Cities (cities.json)

98 places, GeoNames coordinates (CC BY 4.0) rounded to 3 decimals; province by GeoNames admin1.
- All 77 capitals; tier 1 = 21: Bangkok, Chiang Mai, Chiang Rai, Lampang, Phitsanulok, Nakhon
  Sawan, Mae Sot, Nakhon Ratchasima, Khon Kaen, Udon Thani, Ubon Ratchathani, Nong Khai,
  Ayutthaya, Kanchanaburi, Pattaya, Rayong, Hua Hin, Surat Thani, Phuket, Nakhon Si Thammarat,
  Hat Yai.
- 21 non-capitals: border crossings (Mae Sai, Mae Sot, Chiang Saen, Chiang Khong, Chiang Khan,
  Khong Chiam, Aranyaprathet, Sadao, Su-ngai Kolok, Betong), resorts and big towns (Pattaya, Hua
  Hin, Si Racha, Ko Samui, Pai, Takua Pa), junctions (Pak Chong, Lom Sak, Thung Song, Chum Phae,
  Hat Yai). Mae Sariang was wanted but is not in GeoNames as a town.

## 8. Roads (tip material only)

The road-number set was dropped on 2026-12-08 (`docs/specs/roads.md`). The facts for tips: one-digit trunks 1–4 from Bangkok (verified routes: 1 via Nakhon Sawan,
Kamphaeng Phet, Tak, Lampang, Phayao, Chiang Rai to Mae Sai; 2 Saraburi – Nakhon Ratchasima –
Khon Kaen – Udon Thani – Nong Khai; 3 Bangkok – Chon Buri – Rayong – Trat; 4 Bangkok – Ratchaburi –
Hua Hin – Chumphon – Ranong – Krabi – Trang – Hat Yai – Sadao), two-digit regional roads (11, 12,
21–24, 32–36, 41–44) and the first-digit rule.

## 9. Checks (2026-12-02)

- `typecheck`, `lint`, `test` (502), `validate:data` (0 errors, 0 warnings), `build`: pass.
- `npm run smoke` (all countries, three languages) and `--shots` for Thailand: pass, no page errors.
- Screenshots (Learn `dep` / `city` / `tel`, 1280 and 390 px, light and dark, en / be / ru): Thai script
  renders in the info card; the relief lines up with the outline; the area-code legend fits at 390 px.
- Small central provinces (Bangkok, Nonthaburi, Ang Thong, Sing Buri, Samut Sakhon, Samut Songkhram)
  open their info card on a click at 1280 and 390 px; Samut Songkhram is only 6 × 7 px at 390 px at
  the full view (zoom in on phones).
- Province names overlapped at the full view (77 units): fixed in the engine by running department
  labels through the same collision pass as region labels.
- Not checked: a real iPhone, and the Practice question kinds beyond what the smoke test plays.

## 10. Name beginnings (`placeNames.json`, 2026-12-31)

Rules and wording: `docs/specs/name-patterns.md`. Counted with `npm run names:count -- thailand --strip Ban`: 86,035 GeoNames
populated places put in provinces by our outline; Ban ("village") is skipped. **H** for the counts.

| Beginning | Names | In its area | Per 1,000 places, in / out | Origin (source, confidence) |
|---|---|---|---|---|
| Mae …, San …, Sop … | 1,992 | 89 % north with Tak | 155 / 3.0 | River ([Thai place names](https://www.thailandstarterkit.com/learn-thai/thai-language-thai-culture-thai-place-names/)), H; raised dry ground ([San Pa Tong](https://www.sanpatong.info/history-sanpatong/), [San Pa Bong](https://wikicommunity.sac.or.th/community/990)), M; where two rivers meet ([Sop Pong](https://wikicommunity.sac.or.th/community/1977)), H |
| Non …, Kham …, Phon … | 3,939 | 94 % Isan | 122 / 4.2 | High ground ([Isan dictionary](https://esan108.com/dict/view/%E0%B9%82%E0%B8%99%E0%B8%99)), H; a place with water ([Udon Thani culture office](https://udonthani.m-culture.go.th/web-upload/migrate/udonthani/files/bannamuang/Home_Bandung.pdf)), M; a termite mound or one like it ([Isan words](https://www.gotoknow.org/posts/31662)), M |
| Khuan … | 575 | 95 % south, Chumphon to Satun | 52 / 0.4 | Low hill, southern dialect ([Royal Institute dictionary](https://dictionary.sanook.com/search/dict-th-th-royal-institute/%E0%B8%84%E0%B8%A7%E0%B8%99)), H |
| Kampong … | 145 | 98 % Pattani, Yala, Narathiwat | 39 / 0.0 | Malay, village ([Silpa Wattanatham](https://www.silpa-mag.com/?p=86030)), H |

The north needs Tak (112 such names per 1,000 places): without it the share is 84 %. Uttaradit (30) stays out.
**Changed from the approved list: Ba … and Bue … are dropped.** They are not words but syllables that GeoNames writes apart
(Ba Cho, Bue Mang); the official subdistrict names are joined (Bacho, Buemang, Buere). Read joined, Bue- is 27 % inside
(Bueng, "swamp", is everywhere) and Ba- meets every Bang. Ba … alone was 78 %, and neither has a meaning to source.
**Warnings in the tip**: Nong is 50 % Isan (218 per 1,000 places in Nakhon Sawan, 265 in Chon Buri); Bang and Khlong run on south and east.

Sources were read as search extracts, not in full. **Towns**: 45 examples, 14 for practice only. Coordinates are GeoNames' district
seats, districts, subdistricts or villages, each checked to lie in its pattern's provinces. The Kampong examples are villages in the joined
form of official names (Kampong Baru; GeoNames: Kampong Ba Ru); several share one name.
**Not checked**: how often each name stands on a covered road, and whether the Kampong villages' own signs carry Latin letters.
