# Vietnam — country brief and data notes

Compiled 2026-12-02. Confidence: **H** = read from a primary dataset or checked against a
published list; **M** = one secondary source, or two that may share an origin; **L** = memory
or community meta, unverified. Facts marked *verify* are checked in stage 2 before they become
data.

Flag: the national flag (red, gold star), unchanged from
[flag-icons 7.6.0, 4x3/vn.svg](https://github.com/lipis/flag-icons/blob/v7.6.0/flags/4x3/vn.svg),
MIT (notice in `../FLAGS-LICENSE.md`). 0.5 KB, no edits. Checked 2026-12-02.

Sources reached: Plonk It's Vietnam guide (read in a browser; facts only, nothing copied:
`docs/licensing.md`), en Wikipedia "Telephone numbers in Vietnam", "Cities and provinces of
Vietnam" (incl. its table of dissolved provinces) and "2025 Vietnamese administrative reforms",
Natural Earth 1:10m admin-1 (rejected, §6), geoBoundaries gbOpen VNM ADM1 (public domain),
Vietnamese news on plate codes after the merger (Lao Động, VietNamNet), en Wikipedia "Vehicle
registration plates of Vietnam" (revision 1285122353 of 2025-04-11, before the merger, and
1379490999 of 2026-10-10), "Regions of Vietnam" (revision 1266738669 of 2025-01-02), GeoNames
`VN.zip` (CC BY 4.0; its admin-1 level is already the 34 new provinces, so towns are assigned to
old provinces by point-in-polygon on our outline), libphonenumber `geocoding/en/84.txt` (Apache
2.0). Resolution 202/2025/QH15 itself was not opened; the merger table rests on Wikipedia's table of
dissolved provinces, the 2026 per-province plate list (which groups codes exactly by it) and the
reviewer's check of three rows against the MST document.

## 0. The question: historical provinces

**Verdict: yes — the 63 pre-2025 provinces should be the map's main unit, not an extra.**

On 1 July 2025 Vietnam merged its 63 provinces into 34 (Resolution 202/2025/QH15) and abolished
districts (H, Wikipedia; NA resolution). For a player that changes almost nothing yet, because:

1. **Imagery predates the reform.** Plonk It says the overwhelming majority of coverage is from
   before 2025 and tells players to learn the *old* provinces by heart. (M, Plonk It)
2. **The main Vietnamese clue names the old province.** Shop-front addresses ("…, xã X, huyện Y,
   tỉnh Z", often abbreviated: TP., H., or the province as initials like TG = Tiền Giang) are
   Plonk It's first regional clue. On pre-2025 imagery Z is one of the 63. (M, Plonk It)
3. **Both code systems follow the old provinces and outlived the merger.**
   - Landline area codes: one code per old province (0204 Bắc Giang … 0299 Sóc Trăng; 024 Hà Nội,
     028 TP HCM; all 63 rows checked by the reviewer against Wikipedia, H). After the merger, Ministry
     of Science and Technology document 2784/BKHCN-CVT (1 Jul 2025) lets the 23 merged provinces use
     their members' codes in parallel, with convergence on one code planned (e.g. Tuyên Quang 0207 to
     absorb Hà Giang 0219); no final convergence notice found by Dec 2026 (M, Nhân Dân 4 Jul 2025).
     So the old table is right for nearly all imagery; the tip says codes may converge later.
   - Plate codes: each old province's codes went to its new province, which holds all of its
     members' codes (Hà Nội 29–33, 40; TP HCM 41, 50–59, 61, 72), and existing plates need not be
     replaced (M, Lao Động / VietNamNet). Primary source: Thông tư 51/2025/TT-BCA amending Annex 02
     of Thông tư 79/2024; en Wikipedia now lists codes per **new** province only, so old-province
     codes are split out by member (Ninh Bình "18, 35, 90" = Nam Định 18, Ninh Bình 35, Hà Nam 90).
     Whether new registrations still use the old member's code is unverified (L), so on post-2025
     imagery a plate may name only the new province. Plonk It: codes are often painted on trucks.
   - Addresses date the sign: "huyện" / "quận" / "thị xã" in an address means before July 2025
     (the district level was abolished); a bare "xã/phường …, tỉnh …" means after. (H for the
     abolition; the dating rule follows from it)
4. **The data fits the engine exactly.** Natural Earth admin-1 has all 63 old provinces with ISO
   3166-2 ids (three mislabelled, fixed by id in §6), and every 2025 merger took **whole**
   provinces, so the 34 new units are an exact partition of the 63 (H, Wikipedia's table of
   dissolved provinces: each "merged with X").

The **34 new provinces still matter and will matter more**: post-2025 imagery and new signs name
them, and their names reuse an old member's name (new "Lâm Đồng" = old Lâm Đồng + Đắk Nông + Bình
Thuận), which is exactly the trap a player falls into. How to show them is the owner's main
decision (§4, §10): as the top-level grouping, or as a line on each old province's info card with
the 8 traditional regions as the grouping.

## 1. Coverage overview

- Near-complete coverage, Gen 3 and Gen 4, with by far the world's largest share of **motorcycle**
  coverage (bone-shaped blur), and a little low-quality camera in the Red River Delta. (M, Plonk It)
- Every province is in play; cities are not coverage-weighted beyond preferring towns on QL1 and
  other trunk roads.

## 2. Regional signals, ranked

| # | Signal | Narrows to | In the trainer | Conf. |
|---|---|---|---|---|
| 1 | **Addresses on shop signs** naming the (old) province, often abbreviated | Province | `dep` set (63 old) | M (Plonk It) |
| 2 | **Landline area codes** 02xx: the third digit is a region, roughly north → south (§5); old signs keep pre-2017 codes (04 Hà Nội, 08 HCM, 031 Hải Phòng, 063 Lâm Đồng…) | Region, then province | `tel` set + exact and pre-2017 code in the card | H (table), M/L (how often seen: mobile numbers dominate signs) |
| 3 | **Plate codes** (two digits) painted on trucks; also on plates (often blurred) | Province | Info card `plate`; quiz → backlog | M, *verify list* |
| 4 | **Post-2025 province names** on new signs and newer imagery | New province (1–3 old) | `reg` set (34 new) | H (merger), L (how often seen today) |
| 5 | **Landscape**: Red River Delta flat fields and tall boxy houses with Greco-Roman details; Mekong Delta canals, linear villages, one-storey houses; Central Highlands red soil, coffee/pepper; tea in the north and around Bảo Lộc; Khasi pines in Lạng Sơn/Quảng Ninh; dragonfruit around Phan Thiết; dry sandy coast NE of Phan Thiết; Đồng Văn karst | Region | Tips; Relief button; `vis` set later | M (Plonk It) |
| 6 | Poles (full-length holey poles north; triangle/off-centre tops south; A-top centre), roof spires north only, stilt houses north-west | Region | Backlog (visual meta) | M (Plonk It) |
| 7 | **Regional name prefixes** (Plonk It mentions them) | Region | `nom` set (§13) | H (counts) |
| 8 | Road numbers on waystones (QL1 along the coast, distances to towns) | Corridor | City tip (the road set was dropped, `docs/specs/roads.md`) | M |
| 9 | Wind-turbine clusters (SE of Đà Lạt, N of Buôn Ma Thuột, S of Pleiku…), Cyrillic signs at Mũi Né | Spot | Backlog / tip | M |

## 3. Study-set decisions

| Set | Decision | Why |
|---|---|---|
| `dep` | **Enabled, first**: the 63 provinces as they were until 1 July 2025, labelled "Provinces (to 2025)" | The unit every clue resolves to (address, area code, plate code). Codes hidden (ISO ids mean nothing to players) |
| `reg` | **Owner decision (§4)**. Option A: the 34 provinces since 2025 as study set + Area filter. Option B (recommended after review): the 8 traditional regions as Area filter only, no `reg` set; the new province is a line on each old province's card; a 34-province quiz goes to the backlog | A teaches the old→new mapping directly but makes a weak filter (34 entries, 11 single units). B's regions carry real signals (delta houses, north-west stilt houses, Highlands red soil, Mekong canals) and match the area-code zones |
| `city` | **Enabled**: ~90 places | All 63 old capitals plus border, resort and junction towns |
| `tel` | **Enabled**: 10 zones = the third digit (§5) | Passes the granularity rule (each zone is whole provinces), small legend, and a learnable north → south pattern; the exact code is shown per province, never quizzed (France's local-prefix pattern) |
| `riv` | **Skipped** | Rivers test fails: town names don't carry river names; the deltas are recognised by landscape, not by the river; the Red River / Mekong facts are tips |
| `nom` | **Enabled** (2026-12-31): 5 name beginnings (§13) | Plei / Kon / Đắk, Buôn, Ấp, Bản / Nà and Giồng each keep to a part of the country |
| `road` | **Not now** | QL numbers are on waystones but the numbering has no simple rule beyond QL1 = the coast; the road set was dropped on 2026-12-08 (`docs/specs/roads.md`) |

## 4. Grouping and the 34 provinces since 2025

The engine has one grouping level (`Country.regions`), so the two candidates exclude each other:

- **Option A — the 34 new provinces as `regions`** (study set + Area filter, France's pattern). No
  engine change; the info card shows "Province since 2025: …" through the existing region line.
  Weak as a filter (34 entries of 1–3 provinces, 11 single units); the quiz is low value today
  (few panoramas show new names) but grows with new coverage.
- **Option B — the 8 traditional regions as `regions`, Area filter only** (Germany / Peru / Thailand
  pattern): North-east, North-west, Red River Delta, North Central, South Central Coast, Central
  Highlands, South-east, Mekong Delta; membership by old province from Wikipedia "Regions of
  Vietnam" (pre-2025 version, *verify*), names ours. The new province becomes an info-card line
  via a small country-agnostic engine addition: optional `Department.successor` (name of the
  unit it now belongs to) plus a per-country `successorLabel` in the copy ("Since 2025, part
  of"), validated like `plate`. 34-province quiz → backlog ("second grouping" set).
- **Recommendation: B.** The filter is for drilling the 63 in chunks that share clues, and the
  mapping is still taught on every card. A if the owner wants the 34 quizzable now.

The 34-province membership below is needed either way (A: `regions.json`; B: `successor`).
Membership (H, Wikipedia "Cities and provinces of Vietnam", dissolved-provinces table; Resolution
202/2025/QH15 to re-read in stage 2). Unchanged (11): Hà Nội, Huế (= Thừa Thiên Huế), Lai Châu,
Điện Biên, Sơn La, Lạng Sơn, Quảng Ninh, Thanh Hóa, Nghệ An, Hà Tĩnh, Cao Bằng. Merged (23):

| New | Old members | New | Old members |
|---|---|---|---|
| Tuyên Quang | Tuyên Quang, Hà Giang | Gia Lai | Gia Lai, Bình Định |
| Lào Cai | Lào Cai, Yên Bái | Khánh Hòa | Khánh Hòa, Ninh Thuận |
| Thái Nguyên | Thái Nguyên, Bắc Kạn | Lâm Đồng | Lâm Đồng, Đắk Nông, Bình Thuận |
| Phú Thọ | Phú Thọ, Vĩnh Phúc, Hòa Bình | Đắk Lắk | Đắk Lắk, Phú Yên |
| Bắc Ninh | Bắc Ninh, Bắc Giang | TP Hồ Chí Minh | TP HCM, Bình Dương, Bà Rịa–Vũng Tàu |
| Hưng Yên | Hưng Yên, Thái Bình | Đồng Nai | Đồng Nai, Bình Phước |
| Hải Phòng | Hải Phòng, Hải Dương | Tây Ninh | Tây Ninh, Long An |
| Ninh Bình | Ninh Bình, Hà Nam, Nam Định | Cần Thơ | Cần Thơ, Sóc Trăng, Hậu Giang |
| Quảng Trị | Quảng Trị, Quảng Bình | Vĩnh Long | Vĩnh Long, Bến Tre, Trà Vinh |
| Đà Nẵng | Đà Nẵng, Quảng Nam | Đồng Tháp | Đồng Tháp, Tiền Giang |
| Quảng Ngãi | Quảng Ngãi, Kon Tum | Cà Mau | Cà Mau, Bạc Liêu |
| | | An Giang | An Giang, Kiên Giang |

11 unchanged + 17 two-member + 6 three-member = 11 + 34 + 18 = 63 (checked). `capital` = the new administrative centre's town (Bắc Ninh's is
Bắc Giang, Gia Lai's Quy Nhơn, Tây Ninh's Tân An, Đồng Tháp's Mỹ Tho, An Giang's Rạch Giá, Lào
Cai's Yên Bái, Quảng Trị's Đồng Hới — Wikipedia lists them by ward name; give the town).
Đồng Nai became a centrally run city on 30 Apr 2026; Quảng Ninh and Bắc Ninh were approved by the
Central Committee in July 2026, pending the National Assembly (M); names unchanged, nothing to model.
Merger rows: 3 checked independently by the reviewer, the rest *verify* against Resolution 202.

**Addendum 2026-12-05: the 34 as a study set (`suc`).** This section weighed the 34 only as the
grouping and judged the quiz "low value today (few panoramas show new names)". That missed the
other map: the guess is placed on Google Maps, which draws and labels the 34 (M, to re-check on
Google Maps itself), so a player who reads "Tiền Giang" on a sign must find it inside a unit
labelled "Đồng Tháp". The 34 are now `successors.json` (from the membership table above; capitals
as listed, other new provinces keep their namesake member's capital; hues by adjacency, generated
from the outline) and the `suc` set: Learn as Google draws it, Find, Name it, and "Old on new map"
(the 63 on a map with only the new borders and names). The regions stay the Area filter. Spec:
`docs/specs/successors.md`.

If option A: hues by adjacency, old members share their new province's hue in Learn; region keys
must not collide with department codes (the info card looks up regions first), so `vn-<slug>`.

## 5. Area codes (phone.json)

From Wikipedia's table and libphonenumber `84.txt`: all 63 agree (**H**). The 2025 parallel-use rule
(§0) goes in the tip; the pre-2017 codes (Wikipedia "previous area codes", cross-check a second
source) are shown per province, never quizzed. Hà Nội and TP HCM are 024 / 028 plus an operator
digit, so they get no local prefix. Ten zones by the digit after 02; the full code per province goes in
`localPrefixes` (shown in Learn and the info card, never quizzed):

| Zone | Region (name in data) | Provinces (code) |
|---|---|---|
| 020x | North-east | Quảng Ninh 3, Bắc Giang 4, Lạng Sơn 5, Cao Bằng 6, Tuyên Quang 7, Thái Nguyên 8, Bắc Kạn 9 |
| 021x | North-west | Phú Thọ 0, Vĩnh Phúc 1, Sơn La 2, Lai Châu 3, Lào Cai 4, Điện Biên 5, Yên Bái 6, Hòa Bình 8, Hà Giang 9 |
| 022x | Red River Delta | Hải Dương 0, Hưng Yên 1, Bắc Ninh 2, Hải Phòng 5, Hà Nam 6, Thái Bình 7, Nam Định 8, Ninh Bình 9 |
| 023x | North Central and Quảng Nam–Đà Nẵng | Quảng Bình 2, Quảng Trị 3, Huế 4, Quảng Nam 5, Đà Nẵng 6, Thanh Hóa 7, Nghệ An 8, Hà Tĩnh 9 |
| 024 | Hà Nội | Hà Nội |
| 025x | South-central coast, Đồng Nai, Vũng Tàu | Đồng Nai 1, Bình Thuận 2, Bà Rịa–Vũng Tàu 4, Quảng Ngãi 5, Bình Định 6, Phú Yên 7, Khánh Hòa 8, Ninh Thuận 9 |
| 026x | Central Highlands | Kon Tum 0, Đắk Nông 1, Đắk Lắk 2, Lâm Đồng 3, Gia Lai 9 |
| 027x | South-east and upper delta | Vĩnh Long 0, Bình Phước 1, Long An 2, Tiền Giang 3, Bình Dương 4, Bến Tre 5, Tây Ninh 6, Đồng Tháp 7 |
| 028 | TP Hồ Chí Minh | TP HCM |
| 029x | Lower Mekong Delta | Cà Mau 0, Bạc Liêu 1, Cần Thơ 2, Hậu Giang 3, Trà Vinh 4, An Giang 6, Kiên Giang 7, Sóc Trăng 9 |

63 provinces (checked). Zones are not perfectly contiguous (025x jumps from Quảng Ngãi to Vũng
Tàu; Vĩnh Long and Bến Tre sit in 027x beside 029x): say so in the zone descriptions and the tip,
never smooth it. Mobile numbers (03/05/07/08/09) are not regional. `borderDepartements` empty.
Display of a local prefix today is "zone + space + digit" (`InfoCard.tsx:61`), giving "021 4";
the plan decides whether that is acceptable or zones carry a display form ("0214").

## 6. Province data (departments.json)

- **Outline: geoBoundaries gbOpen VNM ADM1, not Natural Earth.** NE's Cần Thơ is shifted about
  15 km north: Sa Đéc, Lai Vung and Lấp Vò (Đồng Tháp) fall in it, and Cần Thơ's own core (Ninh
  Kiều, Cái Răng, Bình Thủy, Phong Điền, Thới Lai) falls in Hậu Giang; NE also names VN-39, VN-53 and
  VN-66 after macro-regions. geoBoundaries (public domain; boundaries as of 2008, i.e. the 63; a
  pinned snapshot URL in `scripts/build-outline.ts`) puts all of these right and has every name with
  diacritics. Its Côn Đảo is a separate VN-43 feature (grouped into Bà Rịa–Vũng Tàu); its Đà Nẵng
  and Khánh Hòa include the Paracel and Spratly Islands, dropped east of 110° E (owner decision 6).
  60 of 63 GeoNames capitals fall in their unit; Hạ Long and Rạch Giá sit on the coastline, and
  Hưng Yên on the Red River border (in Hà Nam by ~1 km): coarse edges, assigned by hand.
- `name`: geoBoundaries' (Thừa Thiên Huế, as on pre-2025 signs), "Ho Chi Minh" → "TP Hồ Chí Minh".
- `prefecture`: the old provincial capital as on signs (Phan Rang–Tháp Chàm, Bà Rịa, Quy Nhơn…);
  lat/lon from GeoNames. `successor`: the province since 2025 (§4).
- `plate`: the province's codes before 2025, from en Wikipedia's April 2025 revision; the October
  2026 revision lists them per new province, and every group is exactly the union of its members'
  codes (e.g. Lâm Đồng 49, 48, 86 = Lâm Đồng, Đắk Nông, Bình Thuận). Đồng Nai is "39, 60". **M**
  (one source lineage, two consistent readings; news confirms Hà Nội and TP HCM). Label "Plate codes
  (to 2025)".
- No disputed islands in NE's Vietnam admin-1 (checked); Phú Quốc and Côn Đảo are included.

## 7. Cities (cities.json)

89 places, GeoNames coordinates (CC BY 4.0) rounded to 3 decimals; province by point-in-polygon
on the outline (GeoNames' admin-1 is post-2025). All 63 old capitals; tier 1 was 22: Hà Nội, Hải
Phòng, Hạ Long, Lào Cai, Điện Biên Phủ, Thanh Hóa, Vinh, Đồng Hới, Huế, Đà Nẵng, Hội An, Quy Nhơn,
Nha Trang, Đà Lạt, Buôn Ma Thuột, Pleiku, Phan Thiết, TP Hồ Chí Minh, Vũng Tàu, Cần Thơ, Rạch Giá,
Cà Mau, then trimmed to 17 after QA (Hạ Long, Hội An, Vũng Tàu, Rạch Giá, Phan Thiết to tier 2: their labels
covered a bigger neighbour's at the full view). 26 others: border and coast towns (Móng Cái, Lao Bảo, Châu Đốc, Hà Tiên, Hồng Ngự),
resorts (Sa Pa, Mộc Châu, Sầm Sơn, Cửa Lò, Mũi Né, Cam Ranh, Dương Đông on Phú Quốc, Côn Sơn),
and towns on trunk roads (Sơn Tây, Uông Bí, Cẩm Phả, Tam Điệp, An Khê, Buôn Hồ, Bảo Lộc, Long
Khánh, Sa Đéc, Gò Công, Ngã Bảy). Uông Bí and Dương Đông get their province by hand (coarse edge).
Đồng Văn and Đồng Đăng were wanted but are not in GeoNames as towns. The data was generated by a
throwaway script from the tables in this file; it is not kept in the repo.

## 8. Engine and UX notes for the plan

- **Same-name trap is the point, but must be legible**: "Lâm Đồng" in `dep` (old) vs `reg` (new).
  Set labels carry the date; the info card of an old province shows the new one; region labels in
  `reg` Learn show the new name once over the merged shape. No engine change expected; the plan
  confirms `reg` handles 11 single-member regions.
- **Density**: 63 units on a 1,650 km-long, 50 km-wide-at-the-waist country. Smallest: Bắc Ninh,
  Hưng Yên, Hà Nam, Thái Bình, Vĩnh Phúc (Red River Delta), Hậu Giang, Bạc Liêu, Vĩnh Long, Bến
  Tre, Trà Vinh, Tiền Giang (Mekong Delta), Đà Nẵng. The portrait shape suits phones; hit targets
  and label collisions are the risk (Thailand's fix applies).
- **Diacritics**: stacked marks (ệ, ở, ữ, Ạ) in Archivo labels must not clip or overlap at map
  label size; check Archivo's Vietnamese subset loads (`index.html` font URL).
- **QA screen checklist** (ux-expert): Learn `dep`, `reg`, `city`, `tel` at 1280 and 390 px,
  light and dark, en / be / ru; Red River and Mekong deltas zoomed and unzoomed; tap each smallest
  unit at 390 px; `reg` Practice name question on a single-member region; the `tel` legend
  (10 entries) and the "021 4" display; info card of an old province with the new-province line;
  Relief over the Annamite range and the north-west.

## 9. Backlog entries to add with the PR

- Plate-code quiz (code → province; several codes per province): Vietnam (and France's numbers).
- Exact area-code quiz (4-digit code → province) beyond the zone set.
- Prefix pattern kind for `nom`: now Guatemala, Thailand and Vietnam. Done 2026-12-31 (§13).
- Visual meta: poles by region, Red River vs Mekong houses, roof spires, crops (tea, coffee,
  pepper, rubber, dragonfruit), Khasi pines, wind farms.
- Roads: QL numbers on waystones; QL1 coast corridor.
- Province abbreviations on signs (TG, TB…): no reliable list found; tip only.
- If grouping B: a quiz on the 34 provinces since 2025 (a second grouping level). Done 2026-12-05 as
  the `suc` set (§4 addendum).
- Area-code convergence after the merger: re-check MST notices yearly and update `tel`.

## 10. Owner decisions

1. The 63 old provinces as the main `dep` unit — **recommended** (reviewer agrees).
2. Grouping (§4): **B — decided by the owner 2026-12-02**: the 8 traditional regions as the Area
   filter only, the province since 2025 as an info-card line (small engine addition). Items 1 and
   3–8 taken as recommended.
3. `tel` as 10 zones by the third digit; exact and pre-2017 codes shown, not quizzed; tip notes
   the 2025 parallel-use rule — **recommended**.
4. Plates: shown on the card as "Plate codes (to 2025)" — **recommended**.
5. Names: "Thừa Thiên Huế" for the old unit (as on pre-2025 signs); "TP Hồ Chí Minh" in data, the
   English exonym only in copy where the country name is translated anyway.
6. Disputed islands: not drawn (absent from Natural Earth admin-1); no statement in the copy.
7. Skip `riv`, `nom`, `road` for now — **recommended**.
8. Set label: "Provinces (to 2025)" (be «Правінцыі (да 2025)», ru «Провинции (до 2025)»).

## 11. Spec review (geoguessr-pro, fresh context, 2026-12-02)

Agreed with the 63-province `dep`. Changes taken: area codes did change after the merger
(parallel use, §0); plate source is Thông tư 51/2025 and post-2025 plates are ambiguous; only Đồng
Nai is confirmed as a city; `tel` sign frequency lowered to M/L; tips added (pre-2017 codes,
"huyện" dates an address, mobile numbers are not regional). Proposed grouping B (§4). The reviewer
could not open Plonk It; its claims here were read directly by the spec author (M).

## 12. Checks (2026-12-02)

- `typecheck`, `lint`, `test` (511), `validate:data` (7 countries, 0 errors, 0 warnings), `build`: pass.
- `npm run smoke` all countries, three languages, `--compare` against a `main` snapshot: no change in
  the six other countries; France's tel card and tooltip still print "01 42" / "01 42/45/53".
- QA (Playwright, 1280 and 390 px, light and dark, en / be / ru): 0 page errors over Learn of every set
  and 15 Practice rounds. The Bình Thuận card shows plate 86 and "Since July 2025, part of Lâm Đồng";
  Lào Cai's tel card shows 0214; stacked diacritics are not clipped; relief puts the mountains in the
  north-west and on the Annamite range.
- Fixed after QA: tel zone and prefix labels now go through the collision pass (024 and 028 fade at the
  full view until zoomed); five tier-1 cities moved to tier 2.
- The nine smallest units (Bắc Ninh, Hưng Yên, Hà Nam, Vĩnh Phúc, Đà Nẵng, Hậu Giang, Vĩnh Long, Bến
  Tre, Trà Vinh) are 8–18 px at 390 px: the first tap zooms the cluster, the second opens the right card.
- Not checked: a real iPhone; the Area filter's eight values one by one; Practice in every language ×
  width × theme (smoke covers each set and kind in all three languages).

## 13. Name beginnings (`placeNames.json`, 2026-12-31)

Rules and wording: `docs/specs/name-patterns.md`. Counted with `npm run names:count -- vietnam`: 40,862 GeoNames populated places
put in the 63 old provinces by our outline. **H** for the counts.

| Beginning | Names | In its area | Per 1,000 places, in / out | Origin (source, confidence) |
|---|---|---|---|---|
| Plei-, Kon …, Đắk … | 790 | 94 % Gia Lai, Kon Tum | 513 / 1.2 | Village names Buôn, Bon, Plei; river names Da, Đăk, Ea, Ia ([VUSTA journal](https://vjol.info.vn/tapchi-VUSTA/article/download/95823/80974/)), H; kon, village ([Kon Rẫy](https://konray.kontum.gov.vn/upload/104895/20230824/Kon_Ray-_Dat_va_nguoi_-_DI_TICH_27bc7.pdf)), H |
| Buôn … | 485 | 93 % Đắk Lắk, Đắk Nông, Lâm Đồng, Phú Yên | 188 / 0.9 | Village (same journal), H |
| Ấp … | 2,675 | 91 % south, without Bình Thuận | 355 / 7.3 | Hamlet; the word used from Đồng Nai and TP Hồ Chí Minh southwards ([vi Wikipedia](https://vi.wikipedia.org/wiki/%E1%BA%A4p)), H |
| Bản …, Nà … | 5,511 | 83 % ten northern mountain provinces | 389 / 31.7 | Village of the northern minorities ([place names of Quảng Bình](https://jst-ud.vn/jst-ud/article/download/3504/3504)), M; rice field: Nà Đin, Nà To ([Tày village names](https://vjol.info.vn/index.php/tnu/article/download/80886/68901/)), M |
| Giồng … | 78 | 83 % Trà Vinh, Sóc Trăng, Bến Tre, Long An | 37 / 0.3 | High, long, narrow sandy ground, old shorelines, settled because it stays dry ([đất giồng](https://doanhnhansaigon.vn/mon-la-miet-giong-242948.html), [giồng cát](https://baotainguyenmoitruong.vn/dong-bang-song-cuu-long-ung-pho-bdkh-mo-hinh-canh-tac-cho-vung-giong-cat-241033.html)), H |

**Look-alikes** (the count ignores accents): Bàn, Bán, Bẩn and the like are 36 names, next to 4,149 Bản; with Bản and Nà spelled
exactly the share is 87 %. Another 205 unaccented "Ban" are nearly all in the highlands (Đắk Lắk 109, Gia Lai 55) and look like old
spellings of a highland word. Áp does not occur; Giòng and Giống are 4 variants.
**Đắk is the weak word**: 86 % by villages, but of the communes and districts called Đắk … only 65 of 103 are in Gia Lai and Kon Tum, 32 in
Đắk Nông, and two provinces outside the area carry it in their names. The card and the tip say so.
**Other outliers**, in the tip: Bản in western Nghệ An (436), Ấp in Bình Thuận (94), Giồng Riềng in Kiên Giang.
**Overlap**: Giồng's provinces all lie inside Ấp's, so neither is offered as an answer to the other (`pickPatternChoices`); each still
gets the other three, four options in all.

Sources were read as search extracts, not in full. **Towns**: 53 examples, 15 for practice only. Coordinates are GeoNames' towns,
districts, communes or villages, each checked to lie in its pattern's provinces. Ấp examples are hamlets with a name of their own:
most are only numbered (Ấp Một, Ấp 3). Gia Lai writes Đak, Kon Tum Đắk: each name has its local form.
**Not checked**: how often each name stands on a covered road.
