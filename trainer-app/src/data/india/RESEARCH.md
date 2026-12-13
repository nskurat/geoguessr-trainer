# India: country brief and data notes

Compiled 2026-12-12 (stage 1: brief, outline check and delivery split). Owner gate passed 2026-12-12 (§9).
Confidence: **H** means read from a primary dataset, or from two independent published lists that agree.
**M** means one secondary source, or two that may share an origin. **L** means memory or community meta,
unverified.

Sources reached:
- Plonk It's India guide, read in a browser on 2026-12-12 (facts only, nothing copied: `docs/licensing.md`).
- en Wikipedia: "List of Regional Transport Office districts in India" (revision 1389389547,
  2026-12-03), "Zonal Councils of India" (1355895268, 2026-05-24) and "Telephone numbers in India"
  (1387761224, 2026-11-25).
- GeoNames `IN.zip` (CC BY 4.0, downloaded 2026-12-12: 557,295 populated places inside the outline).
- Natural Earth 1:10m admin-0, admin-1 and rivers (public domain).
- The owner's own artifact "From Brahmi to Nastaliq" (claude.ai, 2026-10-22): which script each state
  uses, sample sign lines, and tips for telling similar scripts apart. Its map shapes (Highcharts Map
  Collection) are **not** reused.

## 1. Coverage overview

- Most of India's coverage was taken with the low-quality "shitcam": brownish colours and often a large
  round blur over the car. The Gen 4 coverage was taken with the low-mounted smallcam. Many Gen 3
  trekkers are spread across the country. (M, Plonk It)
- Plonk It has meta or spotlights for Ladakh's dry Himalaya, the Mechuka valley in Arunachal,
  Lakshadweep (coconut trunks painted red and white) and the Andaman and Nicobar Islands (black pole
  stickers), so even the remote units have some coverage (M). That **every** unit has usable
  coverage, and which ones are thin, is **unverified** (L): check it on the coverage map at task 1, and
  weight `city` tiers by it. Plonk It recommends community maps over GeoGuessr's official India
  maps. One of them, "AI Degenerated India", puts an equal number of locations in each state, so
  players drill every state.
- Left-hand traffic, black-and-white striped signposts and concrete trident poles are found
  nationwide: they confirm the country but not the region. (M, Plonk It)
- No reform since the last outline change. Ladakh became a separate union territory in 2019, and
  Dadra and Nagar Haveli merged with Daman and Diu in 2020. Natural Earth already draws both (§4), so
  there is no `suc` set.

## 2. Regional signals, ranked

| # | Signal | Narrows to | In the trainer | Conf. |
|---|---|---|---|---|
| 1 | **Script on signs**: Devanagari (Hindi belt, Maharashtra), Gurmukhi (Punjab), Gujarati, Bengali (West Bengal, Tripura; Assamese adds ৰ ৱ), Odia, Telugu (Andhra Pradesh, Telangana), Kannada, Tamil, Malayalam, Meitei Mayek (Manipur), Latin (Mizo in Mizoram; almost all English in Meghalaya) | State or group of states | Not expressible yet: a separate PR with its own design (§8, task 4) | H (Plonk It + owner's artifact + official-language lists). Nagaland and Arunachal "Latin script": L (artifact only) |
| 2 | **Poles and pole tops**: holey concrete (Gujarat, DNHDD), two-section (Andhra Pradesh, Telangana), mesh metal (Sikkim), holey metal (Kerala), inverted triangle (Maharashtra, Chhattisgarh), inverted A (Madhya Pradesh), window tops and mint-green meter boxes (Punjab, Haryana), black-and-yellow stripe paint (Delhi five or more thin stripes, Bihar exactly four), white-black-white markings on poles and trees (Tamil Nadu) and more | State | `vis`, which needs a roadside cue category (§7, task 3) | M (Plonk It only) |
| 3 | **Place-name endings** that split units sharing a script (§6) | State | `nom` (task 2) | H for the distribution (GeoNames); M for how often they show on signs |
| 4 | **Landscape, vegetation and crops**: Ladakh desert, Himalayan chir pines (Uttarakhand, Himachal Pradesh, Jammu and Kashmir), Thar sand (western Rajasthan), black soil (Maharashtra), red soil (Chhattisgarh, western Odisha, southern Tamil Nadu), euphorbia fences (Gujarat, Maharashtra, southern Rajasthan), tea (Assam, far south), khasi pines (Meghalaya, Manipur), Mizoram hills; palms (palmyra in the south and east, areca on the south-west coast and in the North-East, dates in the centre, oil palm in Andhra Pradesh); crops (sugarcane around Uttar Pradesh, cotton in Gujarat and Maharashtra, canola around Rajasthan) | Part of a state | Relief layer; `vis` (task 3) | M (Plonk It) |
| 5 | **Roofs and houses**: tidy orange ridged tiles in the south (Tamil Nadu), diamond-ridge tiles around West Bengal, large tin hip roofs (West Bengal, Bihar, Odisha), panel houses and stick fences (North-East), thatch along the east coast and plains, gurdwaras (Punjab), prayer flags (Sikkim, Arunachal Pradesh) | Group of states | `vis` (task 3) | M (Plonk It) |
| 6 | **Vehicles and city metas**: yellow auto-rickshaws with black roofs (Telangana, Andhra Pradesh, Tamil Nadu), orange and green buses (Delhi), black-and-yellow taxis (Mumbai, Meghalaya), Chandigarh's sector signs, boxy cars | State or city | Tips (cars are not drawn on maps; the engine's cues attach to provinces) | M (Plonk It) |
| 7 | **Milestones**: town name and distance in the local script; the cap colour shows the road class (yellow NH, green SH) | Road class; supports `city` distance questions | Tip in `city` | L (community meta) |
| 8 | **Plates**: state code first (MH 12, KA 05…). Street View blurs them, but trucks and buses repaint the code on their bodies | State | Plate code on each card, not quizzed | H (codes: Wikipedia RTO list); L (how often visible) |
| 9 | **Rivers**: the Yamuna is the Haryana–Uttar Pradesh border, the Chambal the Madhya Pradesh–Rajasthan border | Border | Tip only (§6) | M |
| 10 | **Area codes** (STD codes) | District | **Skipped** (§3) | M |

National highway numbers since 2010: north–south highways have even numbers (NH44 Srinagar–Kanyakumari,
NH48 Delhi–Mumbai–Chennai) and east–west ones odd numbers (NH27 Porbandar–Silchar). A tip line (M; the
fresh review had it reversed, so check it against a second source before it goes in).

**Guess map.** Google Maps draws the 36 states and union territories in English. Players see the
international view, which marks the Kashmir lines as disputed and draws Ladakh and Jammu and Kashmir
as two units (M, to be checked on Google Maps at QA). Natural Earth's default outline follows the same
de facto lines (§4). India's own map differs: it includes Pakistan- and China-administered Kashmir,
and Google shows that version only to users inside India. **Owner decision needed (§9, question 1).**

**Myths.** One myth: "Bengali script means West Bengal." Tripura uses the same script, and so does
Assam, which adds ৰ and ৱ. A second: "Devanagari is Hindi." Maharashtra's Marathi uses it too (with ळ),
and so do Goa's Konkani and Sikkim's Nepali. Script alone cannot split the eleven Hindi-speaking units (plus Maharashtra);
poles, landscape and endings do that work. (H, Plonk It + artifact)

## 3. Study-set decisions (proposed)

| Set | Decision | Why |
|---|---|---|
| `dep` | **Enabled**: 36 units, labelled "States and union territories", term "State" | Every signal in §2 resolves to a state. Codes **hidden**: the ISO codes are not what players read. The card shows the plate codes as coverage shows them: OD (OR before 2012), CG, UK, DD, and TS / TG (TS from 2014 until TG replaced it in 2024, so most coverage shows TS). Elsewhere plate and ISO codes are the same (H, Wikipedia RTO list; dates M) |
| `reg` | **Area filter only**, no study set; seven groups with our own names, built on shared clues | Himalaya (JK, LA, HP, UT: chir pines, thin grey poles, mountains); North-West (PB, HR, CH, DL, RJ); Centre (UP, MP, BR, JH, CT); East (WB, OR); West (GJ, MH, GA, DH); South (AP, TG, KA, TN, KL, PY, LD, AN); North-East (AS, AR, MN, ML, MZ, NL, TR, SK). The official zonal councils were considered and rejected: players never meet them, and they split shared clues (Uttarakhand sits apart from Himachal Pradesh, Rajasthan sits with Ladakh). The North-East is not a zonal council but the separate North Eastern Council, and the island territories are only invitees (H, Wikipedia). 36 units need the filter |
| `city` | **Enabled**: about 90 places, all 36 capitals, ~18 tier 1 | Highways between towns are the main coverage. Capitals of the tiny units (Kavaratti, Daman, Silvassa) count toward the 36, so the large states get fewer towns than Australia's |
| `tel` | **Skipped**; one tip line | Codes are assigned per district (finer than states: the Poland and Germany case). Shop signs mostly show 10-digit mobile numbers, which carry no region (L). Wikipedia's article lists only a few metro codes and is flagged as original research. Tip: 11 Delhi, 22 Mumbai, 33 Kolkata, 44 Chennai, 80 Bengaluru, 40 Hyderabad (M) |
| `nom` | **Enabled, task 2**, aimed at units that share a script | Where a state has its own script, the script already gives the state, so the ending adds little. The set earns its place by splitting Andhra Pradesh from Telangana and by splitting the Devanagari belt (§6) |
| `riv` | **Skipped**; one tip line | Fails the rivers test: town names do not carry rivers, and the plains look alike (the Thailand case). Assam's valley is pinned by Assam itself, and Ganga ghat towns are `city` facts. The Yamuna and Chambal borders go in a tip |
| `vis` | **Build, task 3** | Passes the visual cues test (§7) |
| scripts | **New feature, task 4** | The top signal, which the engine cannot express yet (§8) |

## 4. Outline

Natural Earth 1:10m admin-1 has all **36** current units with ISO 3166-2 codes: Ladakh (IN-LA),
Dadra and Nagar Haveli and Daman and Diu as one unit (IN-DH), and Telangana (IN-TG). India's
admin-0 shape is the de facto one. The Siachen Glacier is a separate "indeterminate" feature
(`KAS`), and Aksai Chin lies in China. So `npm run build:outline -- india` can use Natural Earth with
no `unitSource`. Expected: 36 units, no merges.

**Siachen.** Built from admin-1, the Siachen Glacier (Indian-held, disputed, about 2,500 km², no
coverage) is left out, which cuts a notch into Ladakh's northern edge. Two options: leave the notch,
as Natural Earth and Google Maps' international view both mark the area apart; or merge Siachen into
Ladakh, which would need a new build option. Recommended: leave the notch. It is an owner decision
(§9).

Point-in-polygon test (2026-12-12): 47 of 50 points land in the right unit (all 36 capitals, plus
Gurugram, Noida, Mohali, Panchkula, Karaikal, Yanam, Daman, Silvassa, Siliguri, Kanyakumari and Puri).
The three misses all sit just outside a simplified coast:
- Diu: outside its island, so Diu needs a `departmentLabelOffsets` entry;
- Kavaratti: outside its island, so Lakshadweep needs one too;
- Mahé: lands in Kerala, because the enclave is a few pixels across. That matters only for the card.

The build's `checks` keep all 47 points that pass.

- **Remote islands stay.** The Andaman and Nicobar Islands (92–94° E) and Lakshadweep (72° E) lie
  inside the mainland's bounding box, so drawing them costs no scale. Both have coverage (Plonk It
  spotlights). No `dropEastOf` or `excludeUnits`.
- **Tiny units.** Chandigarh (about 2 px at full view), Delhi, Puducherry (four enclaves), DNHDD
  (three pieces) and Lakshadweep fall to `hitArea`: a tap in the Chandigarh–Punjab–Haryana or Delhi
  cluster zooms in, as Paris does. Check them on a phone at QA.
- India is about as tall as it is wide, so the phone layout is fine (unlike Indonesia's 3:1).

## 5. Cities (task 1, spec)

About 90 entries from GeoNames (coordinates, with population to rank), all 36 capitals.
- **Tier 1 (~18):** the metros and anchors of large empty areas, for example Delhi, Mumbai, Kolkata,
  Chennai, Bengaluru, Hyderabad, Ahmedabad, Jaipur, Lucknow, Patna, Bhopal, Guwahati, Srinagar, Leh,
  Bhubaneswar, Thiruvananthapuram, Nagpur and Jaisalmer.
- **Clusters:** at most two or three tier 1 places per cluster. Keep Chandigarh, Delhi, Gurugram and
  Noida tier 2.
- **Tier 2:** prefer highway and coverage towns. Include the ending examples from §6 where they are
  towns.
- Assign each town's state by point-in-polygon on the outline, not by GeoNames' admin-1, which
  predates Telangana and Ladakh in places.

## 6. Endings (task 2, evidence) and rivers

**Endings.** First word of each GeoNames populated-place name, assigned to a state by point-in-polygon
(557,295 places). The rates are places per 1,000 in each state, which corrects for GeoNames' uneven
density. Only states with more than 1,000 places are ranked.

The set exists to split units that **share a script**:

| Split | Ending | Rate in its state | Next highest |
|---|---|---|---|
| Andhra Pradesh vs Telangana (both Telugu) | -palle | AP 205 | TG 13 |
| | -valasa | AP 35 | OR 7 |
| | -gudem | TG 65 | AP 17 |
| | -pet | TG 42 | AP 2 |
| | -palli | TG 209, AP 80 | KA 24: no split, tip only |
| Devanagari belt | -wadi | MH 27 | KA 3 |
| | -kheda | MH 14 | MP 2 |
| | -gaon | MH 109 | AS 91 (other script), UT 41, CT 33 |
| | -dih | JH 84 | CT 36, BR 18 |
| | -sar | RJ 26 | GJ 10 |
| | -khal | UT 7 | too rare: tip only |
| Punjab / Haryana | -wala | PB 54 | HR 24, UT 20: a group pattern, not one state |

Endings in states that have their own script are kept only as tips or `extra` examples:
-halli (KA 235), -patti (TN 154), -kulam (TN 21, KL 14), -kad and -kara (KL 26–30). The scripts
task drills those states. -para (CT 61, AS 44, WB 36, OR 32) and -pur, -nagar, -abad and -ganj are
spread too widely to pin a state.

Caveat: GeoNames has 155,815 places in Uttar Pradesh but 4,410 in Gujarat, 4,480 in West Bengal and
1,345 in Assam. Endings from those states are under-measured, so a Gujarati ending may be missing.
Task 2 checks each chosen pattern against a second source: the Census of India village directory, if
`docs/licensing.md` allows it, or OSM counts quoted as facts. It picks example towns on covered roads.

**Rivers.** The set is skipped (§3). Natural Earth has usable lines for the Ganges, Yamuna,
Brahmaputra, Godavari, Krishna, Narmada, Chambal and others, should a later rivers test pass.

## 7. Visual cues test

Verdict: **Build** (task 3), larger than Indonesia's.
1. Four or more cues visible from the road: poles in many states, Ladakh desert, chir pines, euphorbia
   fences, black and red soil, south Indian tiles, tea. All M today, from one source (Plonk It); each
   needs a second source before it is drilled as H.
2. They split the country into well over three areas that match groups of states.
3. They add something: they split the eleven Hindi-speaking units, which neither script nor the Area
   filter can do. As built (task 3), only part of that holds: the Thar (Rajasthan), red soil (Chhattisgarh)
   and chir pines (Uttarakhand, Himachal Pradesh) are core in the belt; Uttar Pradesh, Bihar, Jharkhand,
   Madhya Pradesh, Haryana, Delhi and Chandigarh have no core cue (regression review, 2026-12-13).
4. Commons photos: to be checked per cue. Pole photos are the risk.

Pole cues use the **roadside** cue category that Australia's visual cues added (#66, merged 2026-12-12).

## 8. Scripts: an engine gap (task 4)

The strongest signal, but no set kind fits. `nom` quizzes endings, and `vis` shows photos.

Options for the task 4 spec (with `ux-expert`):
- (a) A script cue category inside `vis`, with linked Commons photos of signs;
- (b) A new question kind: show a sample sign line as **text** and ask for the state or group, using
  the owner's artifact data (state → script, one line per state, transliteration). This is cheaper
  than photos and has no link rot.

The fonts decide (b):
- System fonts cover the major Indic scripts on iOS, Android, macOS and Windows (Nirmala UI). Meitei
  Mayek coverage is unverified.
- Bundling Noto subsets (OFL, allowed with the notice: `docs/licensing.md`) is the fallback, at a
  size cost.

Several units share a script, so a question answers with a group (all Devanagari units count). The
artifact's sample lines need a check by a second source or a native reader before they ship (M).

## 9. Owner decisions for the gate

**Decided by the owner on 2026-12-12:** all four as recommended. That means de facto borders with
Siachen left as a notch, all 36 units, the seven clue groups, and the four-PR split without `tel` or `riv`.

1. **Borders:** Natural Earth's de facto outline (recommended: it is what GeoGuessr players' Google
   Maps shows outside India), or India's official claim. With the de facto outline, Siachen is left
   as a notch in Ladakh (recommended) or merged into it (§4).
2. **Units:** all 36, island territories included (recommended), with no merges.
3. **Area grouping:** seven clue-based groups with our own names (recommended, §3), or the six
   official zonal councils.
4. **Sets and split** (below): `dep`, `city`, `nom`, `vis` and scripts; `tel` and `riv` skipped, each
   with a tip line.

## 10. Delivery split

| # | PR | Sets | Depends on | Size |
|---|---|---|---|---|
| 1 | Add India | `dep` (36, plate codes on cards), the seven-group Area filter, `city`; flag, locator, home map, relief, copy in three languages; tips for scripts, area codes, rivers, highway numbers | the gate | L |
| 2 | India endings | `nom` for the units that share a script | 1 | M |
| 3 | India visual cues | `vis`, using the roadside category that Australia's cues added (#66) | 1 | M |
| 4 | Scripts | spec first (ux-expert), then the engine feature and India's data; reusable later for Sri Lanka, Nepal and Bangladesh | 1 | L |

Tasks 2 and 3 touch different data files and copy keys, so they can run in parallel once task 1 is
merged. Task 4's spec can be written alongside them. It comes last in delivery: `nom` and `vis`
split the Devanagari belt, which experienced players need most, while beginners get the script
tips from task 1.

## 11. Built in task 1 (2026-12-12)

- **Outline:** `npm run build:outline -- india`, Natural Earth, 36 units, 132.6 KB, viewBox 577 × 617,
  refLat 21.1. The default simplification gave 181 KB, so `minTriangleArea` is 0.03. A new
  build option, `keepSmallIslands`, keeps every small ring of Lakshadweep and of DNHDD. Without it,
  Lakshadweep kept only Minicoy, and DNHDD lost Diu. Lakshadweep now shows Kavaratti, Agatti,
  Amini, Andrott and Minicoy. All 34 build checks pass. Ids are Natural Earth's ISO codes (OR, CT,
  UT, TG). Players never see them (codes hidden), and they stay stable for progress storage.
- **Labels:** box-centre labels are moved for Puducherry (onto the town, not the middle of the
  peninsula), the Andamans and Lakshadweep (onto their islands), DNHDD (east, so its long name stays
  on screen on a phone) and Arunachal Pradesh (off the right edge on a phone).
- **Regions:** the seven groups of §3. The heartland group is named "Centre", for short labels.
  Group names stay in English in every language, as other countries keep their local-language names.
- **Cities:** 95 entries from GeoNames, all checked by point-in-polygon on the outline, 18 tier 1.
  Choices about capitals:
  - Assam's seat Dispur is inside Guwahati, so Guwahati represents it.
  - Andhra Pradesh's Amaravati is 15 km from Vijayawada, so Vijayawada represents it.
  - Haryana's and Punjab's capital is Chandigarh, which is its own unit.
  - Port Blair appears under its 2024 name, Sri Vijaya Puram (M; the city tip names the old one).

  Trimmed from 128 candidates: second towns in well-covered states, and towns crowding a tier 1 city.
- **Department cards:** capital and plate code. Plates show as coverage does: TS (TG since 2024),
  OD (OR before 2012), DD (DN and DD before 2020), and LA (JK before 2019).
- **Flag:** [flag-icons 7.6.0, 4x3/in.svg](https://github.com/lipis/flag-icons/blob/v7.6.0/flags/4x3/in.svg)
  (MIT, notice in `../FLAGS-LICENSE.md`), unchanged, 1.1 KB, the national flag. Checked 2026-12-12.
- **Locator:** a new South Asia frame (lon 56–104, centred on 21° N).
- **Relief:** `npm run build:relief -- india`, 1122 × 1200, 145 KB, with the shared settings. It is the
  largest relief so far: the Himalaya and the Deccan carry a lot of texture.
- **Tips:** script → state, the Devanagari belt, Chandigarh, the Yamuna and Chambal borders, plate
  codes (`dep`); highways and milestones, renamed towns, and metro area codes (`city`). The highway
  numbering rule and milestone colours are left out until a second source confirms them.

## 12. Built in task 2: endings (2026-12-12)

Each ending was counted per state in two independent sources: GeoNames populated places (557,295
assigned to a state by point-in-polygon on the Natural Earth outline) and Wikidata items that are
villages of India (Q56436498, CC0; 74,936 with coordinates, imported from the Census, not from
GeoNames). Figures are places per 1,000 in the state, GeoNames / Wikidata. Wikidata is uneven (it
holds 16,716 villages in Andhra Pradesh and 38,474 in West Bengal but few in the north), so its rates
are a check on the direction, not on the size.

| Pattern | State | Rate in the state (GN / WD) | Next state (GN / WD) |
|---|---|---|---|
| -gudem | TG | 64.7 / 53.9 | AP 16.7 / 9.4 |
| -pet | TG | 41.7 / 35.9 | AP 2.1 / 1.3 (but big AP towns keep -pet: Narasaraopet, Chilakalurupet) |
| -pally, -palli | TG | 209 / 37.6 (-palli) | AP 80 / 5.8 |
| -palle | AP | 205 / 113 | TG 12.5 / 54 |
| -valasa | AP | 35.0 / 30.2 | OR 7.4 / 14.6 |
| -peta | AP | 41.2 / 22.9 | TG 15.6 / 25.3 (a weak split, kept inside the AP pattern only) |
| -gaon | MH | 109 / 88 | AS 91 / n.a. (Assam has its own script), UT 41 |
| -wadi | MH | 26.7 / 65.7 | KA 2.5 / 8.0 |
| -dih | JH | 83.8 / 44.6 | CT 35.7 / n.a., BR 18.3 / 10.0 |
| -sar | RJ | 26.1 / 80.0 | GJ 10.0 / 15.4 |
| -wala | PB | 54.1 / 32.2 | HR 24.2 / 16.0, UT 20.3 / n.a. |

Left out: -kheda / -khera (the sources disagree, MH against MP, and the spelling varies); -guda
(Odisha, own script); -halli (Karnataka) and -patti (Tamil Nadu), which the script already gives, are
a tip line; -pur, -nagar and -abad are everywhere. Spellings follow the official town names where
GeoNames differs (Kothagudem, Suryapet, Amadalavalasa, Sawantwadi, Kurduwadi). Each pattern shows 4–6
spread examples in Learn and keeps 2–4 more for Practice (`extra`). Etymologies are M (one source each).


## 13. Built in task 3: visual cues (2026-12-12)

Eleven cues, five of them H and drilled in Practice. The H cues have a second source beside Plonk It,
English Wikipedia read through the API on 2026-12-12: "Ladakh" (a high-altitude desert), "Thar Desert"
(Rajasthan), "Vertisol" (the Deccan Plateau), "Pinus roxburghii" (Uttarakhand, Himachal Pradesh) and
"Assam tea" (the Brahmaputra valley). The six M cues are Learn only, because their spread is wide or
rests on Plonk It alone: red soil, palmyra palms, Kerala's coconut cover, orange clay tiles, Assam-type
houses and prayer flags ("Prayer flag" ties them to Tibetan Buddhism but names no Indian state).

| Cue | Core | Also | Conf. |
|---|---|---|---|
| Cold mountain desert | LA | HP | H |
| Sand and thorny scrub | RJ | GJ, PB, HR | H |
| Black soil | MH | MP, GJ, TG, KA | H |
| Red soil | TN, CT | OR, JH, KA, AP | M |
| Long-needled pines (chir) | UT, HP | JK | H |
| Tea gardens | AS | WB, TR, TN, KL | H |
| Palmyra palms | TN | AP, OR, PY | M |
| Coconut palms everywhere | KL | GA, KA, LD | M |
| Prayer flags (roadside) | LA, SK | AR, HP, WB | M |
| Orange clay tiles (roofs) | TN, KL | KA, GA, PY | M |
| Light houses with tin roofs | AS | ML, MN, NL, TR, AR, MZ | M |

**Photos:** 14 Commons files, author and licence checked through the Commons API on 2026-12-12, and
each one looked at. Licences: CC BY 2.0 ×2, CC BY 3.0, CC BY 4.0, CC BY-SA 3.0 ×3, CC BY-SA 4.0 ×6,
Attribution ×1. Where the photos were taken: the Leh highway near Fotu La; the Spiti valley above
Kaza (HP, an "also" unit); Ganganagar district; a farm near 20.95° N 76.45° E (Maharashtra); Almora;
near Dharamsala; NH37 in Assam; Tinsukia; Tawang; Tirunelveli; SH25 near Trichy; Mukkunnu (Kerala);
Nilambur, Kerala (the tile house; the first pick, in Coimbatore district, showed a readable TN
plate and was replaced on 2026-12-13); Golaghat area (the Assam-type house). Authors are as Commons
gives them, shortened only by dropping "from <city>" on Flickr imports.

**Dropped:** euphorbia hedges (Commons only has close-ups of single plants); gurdwaras (only interiors
of one temple); a Chang La photo whose sign names the pass (it would give away the answer in
Practice); every **pole** cue. Commons has many Indian poles, but none tagged by state that show the
Plonk It features (holey concrete, two-section, inverted triangle tops, Bihar's four stripes), so poles
stay in the tip and in the backlog until such photos exist.

## Summary

- **Units and outline.** India is a 36-unit map: 28 states and 8 union territories. Natural Earth
  already has the current units (Ladakh, the merged DNHDD) on the de facto borders, so the outline
  needs no other source.
- **Coverage.** Mostly the low-quality "shitcam" plus trekkers, with some coverage even on the island
  territories. Which states are thin is still to be checked.
- **Scripts.** The strongest clue, which the engine cannot drill yet. It gets its own designed PR,
  and tips in the meantime.
- **The Devanagari belt.** Eleven units share one script. Poles, landscape and roofs (`vis`) and
  endings (`nom`, with Andhra Pradesh vs Telangana) do the splitting.
- **Skipped sets.** Area codes are per district and signs mostly show mobiles. Rivers fail the
  rivers test. Both become tip lines.
- **Cards and grouping.** Plate codes go on the cards as coverage shows them (TS, OD). Seven
  clue-based groups give the Area filter.
- **The gate.** The owner decides on borders, units, grouping and sets before task 1.
