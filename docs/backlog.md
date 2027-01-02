# Backlog

The one tracker. Delete an item when it is done; git history is the record. Add anything
out of scope you notice as a short entry: what, where, why.

## Priorities (2026-12-17)

Ranked by what players gain per unit of work, then by how many countries a change serves. The
sections below keep the details; this list only orders them. Re-rank when an item lands.

**P1, now (in this order)**
1. **Bangladesh leftovers** (owner, 2027-01-02): all three parts are built; what is left is the Bangladesh line under the country leftovers,
   and it needs Street View or a real phone. Next, the ranking below.
2. **More Street View spots**, active again, Bangladesh first (owner, 2027-01-02) (`docs/specs/street-view-links.md`): 52 cues have one: Bangladesh 3 (2027-01-02), Brazil 7, Indonesia 8,
   Australia 6, India 5, the United States 7, Peru 16 (2027-01-01). Six were tried about ten times each and not found: Indonesia's
   white soil and Kalimantan houses, Western Australia's yellow posts, India's black soil, red soil and Assam houses (places tried are
   in each RESEARCH.md; reopen only with a known place). **Country meta** items: seven have a spot (`bd-bollard` since 2027-01-02), four of them new and Learn-only;
   next are the other "photos wanted" items, a few panoramas at a time (leads and what was seen: `data/world/RESEARCH.md`,
   "Street View spots"). Brazil still wants the lettered yellow pole
   numbers of Bahia and Pernambuco (about ten tries, none found), Rio's cone-topped poles (six) and a clear açaí view (nine).

**P2, soon (engine work that serves several countries)**
- **Name beginnings in `nom`** (`docs/specs/name-patterns.md`, approved 2026-12-31): wording, `names:count`, Indonesia,
  Thailand, Vietnam and Kenya built. Slovakia later; Guatemala stays a tip; Brazil's Nova/Novo dropped.
- **Plate-code quiz** (Vietnam, Ecuador, France): Code → map with several codes per unit, on top of
  the area-code quiz just built (`docs/specs/area-codes.md`).
- **Community request forms** (planned below): lets the community ask for countries directly.

**P3, later (one country or polish)**
- `vis` for Vietnam, Thailand, and small Ecuador and Czechia sets; the landscape roadmap (Guatemala as the second
  `land` country); Indonesia's kabupaten and a no-coverage flag; inset frames for remote units
  (Galápagos, Christmas Island, Fernando de Noronha); Germany's and Poland's finer units.
- Accessibility pass; Preact or React (owner's call); adjacency colouring; pixel diffs in the smoke test.
- Guide and maps popup (`docs/specs/training-maps.md` §6): offer the current set's map after a Practice round; the
  community documents Plonk It recommends as more *Read* rows.

**P4, data upkeep (whenever a source or photo turns up)**
- Photos wanted and M items to promote (Country meta, `vis`), unverified tips, data gaps per country.

## Next countries (geoguessr-pro, 2026-12-17)

What a new country must give: many rounds on the maps players play, a big area (distance scoring
punishes a wrong region most there), and clues the engine already drills (units, area codes that
follow them, now with the exact-code quiz, rivers, endings, cues). Coverage shares and code facts below
are from memory, **M** unless marked: check each in the brief (Plonk It, Wikipedia, a community-map
country distribution) before the owner gate.

| # | Country | Rounds × area | What the engine can drill | Size | Notes |
|---|---|---|---|---|---|
| 2 | **Russia** | large community-map share; the largest country | 80+ federal subjects; landline codes mostly one per subject (495/499 Moscow, 812 St Petersburg); rivers pass the test (Volga, Ob, Yenisei towns); Cyrillic reads natively for the community | L, staged | coverage frozen since about 2021 but still played; check which maps include it; Crimea as Google Maps draws it is an owner decision |
| 3 | **Japan** | very frequent; long country | 47 prefectures; area codes regional but not prefecture-aligned (tip, not `tel`); utility-pole and manhole cues by region as `vis` | M–L | high demand among players; codes need care (the granularity rule) |
| 4 | **Mexico** | frequent; big | 32 states; LADA codes mostly inside states; plates by state (blurred); landscape (desert north, jungle south) | M | check LADA vs state borders |
| 5 | **Canada** | frequent; huge | 13 units, area codes per province (902/782 shared by Nova Scotia and PEI, 867 by the territories: the shared-code rule covers them); French in Quebec | S–M | cheap: few units, codes ready-made for Code → map |
| 6 | **Argentina** | frequent; huge, long | 24 provinces; area codes (2–4 digits, mostly within provinces); landscape zones as `land` (Patagonia, Andes, pampas, Chaco) | M | a second `land` country candidate |
| 7 | **Turkey** | frequent | 81 provinces numbered 01–81 in plate order; one area code per province (Istanbul two) | M | Code → map fits exactly |
| 8 | **Spain** | frequent | 50 provinces; landline prefixes per province (91 Madrid, 93 Barcelona); regional languages on signs (Catalan, Basque, Galician) as `scr` | M | |
| 9 | **South Africa** | frequent; big | 9 provinces; plate suffixes by province (GP, CA…); landscape | S–M | |

Skipped: China and Belarus (no general coverage); the Baltics and small European countries (few
rounds, little area to lose). Recommendation (the United States is built): **Russia**; **Canada** is the
cheap win to slot in between if a small PR is wanted.

## Multi-country follow-ups

- Vehicle cues ([spec](specs/vehicle-cues.md), public vehicles allowed by the owner 2027-01-02, to build): green autos, matatu bands, school buses and yellow taxis in Country meta; India's auto-rickshaw colours in `vis`; tip lines elsewhere.
- Landscape ([spec](specs/landscape.md), roadmap): the owner's evaluation of Peru's `land` pilot (examples,
  a real phone); Guatemala's landscape groups as the second `land` country, generalizing the data then;
  forest and green-vs-dry colour (spike first, owner decision D2); a sourced "Landscape:" card line; a
  terrain → place question kind. Peru `vis`: Titicaca brick towns, sugarcane
  fields and Tacna olives have a Street View card; a free photo is still welcome.
- Visual cues (`vis`, [spec](specs/visual-cues.md)): built for Indonesia, Peru and Australia. Owner to
  review: linked CC BY-SA photos, the neutral "also" tap, third-party image requests (spec §6). Next, each
  after a brief passes the geoguessr-pro "visual cues test" (triage in spec §7): India (planned, below),
  Vietnam, Thailand, a small Ecuador set; France roofs only if shown needed. Engine: photo → island group
  as a keyboard and screen-reader alternative; Skip for a photo that fails mid-question. A yearly
  recheck of every linked file (a script reading the Commons API would make it cheap). Indonesia: a
  road-level photo of Bangka's white sand, a free photo of Gorontalo's corn hills themselves, a second
  source for the Java tile-roof "also" list and the Mamasa tongkonan.
- Country meta ([spec](specs/country-meta.md)): built 2026-12-15, the world page (`?country=world`)
  with the `meta` set; second pass 2026-12-16: 30 items, 67 photos, 2–3 per item where free photos
  exist, families allowed (spec §10), Flickr as a second host ([photo-sources](specs/photo-sources.md);
  [research](../trainer-app/src/data/world/RESEARCH.md)). Open:
  - **Little listed yet:** Kenya: 1 H item (`pe-yellow-centre-line`, 2026-12-30); it needs a second, best the green direction sign with
    a yellow route number (official design found; no photo without place names yet). `ke-pole` stays M, too ordinary. Thailand, Indonesia and India left the list 2026-12-29 (fourth
    Asia pass). Still wanted there: a road-view photo of
    Indonesia's km stone and a standard for it, a second trident pole, a second source for `in-milestone` as a
    clue, a free photo of the Thai km post, and Permenhub 48/2023 (it may replace PM 82/2018).
    Brazil left the list 2026-12-17 (`br-white-kerb`, H); its ladder poles and yellow-on-black chevrons
    still need photos (the CNT road survey on Commons has none).
    Bangladesh: 1 H item (`bd-bollard`, 2027-01-02); it needs a second.
  - **Photos wanted** (retry on Flickr now that linked NC photos are allowed, owner 2026-12-16): Peru's triangular bollards, Ecuador's round
    bollard, Guatemala's pink poles (and a second green one), Poland's red-reflector guardrail, Australia's state bollard family; Street View only so far, a
    photo would let them be drilled: `ec-flat-bollard`, `pe-striped-guardrail`, `th-holey-pole`, `br-ladder-pole`; one-photo items: `au-bollard`,
    `id-bollard`, `in-trident-pole` (`de-town-sign` and `vn-bollard` have a spot). Ecuador's ladder pole has a good spot but is only "sometimes" seen: owner's choice.
  - **M items still without a second source** (batch 3, 2026-12-30, promoted five; what was searched is in RESEARCH.md):
    `id-waystone`, `in-milestone`, `gt-pole-paint`, `czsk-pole`, `sk-street-plate`, `ke-pole`; `au-chevron` needs a white-on-black
    road photo; `vn-yellow-dashes` and `vn-red-white-barrier` stay M (not distinctive or not frequent enough).
  - **Poles in "Country → photo":** 3 H items (`fr-pole-ladder`, `pl-pole`, `in-trident-pole`); the kind needs a fourth.
  - `photos:recheck` will always report the two Aktron photos of `czsk-bollard` as changed (the API returns the author's
    template, not the credit it asks for): let the script accept a recorded exception.
  `npm run photo` names previews by their Latin letters, so files with Bengali titles overwrite one another (`.jpg`), and keeps a licence plea in the author ("Rocky Masum This work was made by…").
  - **UX (QA 2026-12-15):** at 390 px the European pins
    sit 6–8 px apart, so the first tap zooms (by design) with no hint; the Learn category buttons wrap
    to two rows in be and ru at 1280 px; the hover tip (about 300 × 400 px) covers the map east of the
    country.
  - Later: Mapillary and Panoramax as photo sources (photo-sources §2.6). Parked (spec §8):
    look-alike groups of neighbours. Later (§9): plates, script and driving side.
- Relief layer: built (map Relief button, Learn only, every country; owner approved
  2026-12-02; [spec](specs/landscape.md)). Mobile QA 2026-12-02 (Playwright WebKit and
  Chromium, iPhone 13 / SE, Pixel 7): blend and clip render in WebKit; relief adds about 0–20% main-
  thread time to pan and pinch at 4× CPU throttle, no frame over 50 ms. Open: a real iPhone (Safari
  GPU, two-finger pinch), contrast for countries other than Peru and France, and the `.webp` files
  churning when a `sharp` upgrade changes libwebp. Green / dry colour stays with the `land` set
  (landscape roadmap, D2).
- Phone map layout ([spec](specs/phone-map.md), built 2026-12-31): check on a real iPhone (Safari's `vh`). Town names now turn to the other side of their dot at the
  map's side edges (2027-01-02); some are still cut until a zoom, where the other side would cover two names or dots or be cut too (Bratislava, Los Angeles,
  Recife, western Guatemala).
- Peru department route prefixes (AR-, CU-…): tip material at most, once the full list is
  verified (the road set was dropped, see Settled decisions).
- Peru signals the engine can't express yet (see `data/peru/RESEARCH.md` §8): landscape
  sub-zones, highway numbers and km markers, coverage gaps (Iquitos is an isolated island of
  coverage), pole stickers, the Moquegua bollard, Lima's inverted-J lamp posts, mototaxi types,
  volcanoes.
- Peru data gaps: Mantaro course (U-shaped lower course not mapped reliably), Chira towns,
  and a few hand-drawn course stretches (Urubamba source, Quillabamba–Sepahua) accurate to
  only a few km.
- Germany signals that need sub-state units (see `data/germany/RESEARCH.md` §7): landline
  area-code zones (the first digit cuts across the Länder, so no `tel` set) and Kreis plate
  codes. Both need district outlines (e.g. BKG VG2500 Kreise, dl-de/by-2-0). Also
  landscape, architecture, bollards, and Sorbian/Danish bilingual signs.
- Poland signals that need sub-voivodeship units (see `data/poland/RESEARCH.md` §3): landline
  area-code zones (50 two-digit zones named after towns, several per voivodeship, so no `tel`
  set) and powiat plate codes (the first letter is shown per voivodeship in `plate`; the 2–3
  letter county codes need powiat outlines). Also the 2022 extra first letters (V, J, A, Y, X, I)
  should be re-checked against the Ministry regulation when isap.sejm.gov.pl is reachable.
- **Slovakia: area codes** built 2026-12-30 (`data/slovakia/RESEARCH.md` §4), on the codes-only `tel` (`docs/specs/codes-only.md`). The United States can use
  that mode too. Small (QA 2026-12-30): the Learn list's rows of eight codes wrap 7 + 1, at 1280 and at 390 px; at 390 px
  the longest labels run over their borders until zoomed in.
- Slovakia at 390 px, full view (QA 2026-12-18): Bratislava's name goes left of its dot and off the map's edge, and Nitra's and
  Trnava's names overlap (`dotNamesOnLeft` knows neither the map's edge nor a way to hide a name). Both clear on zooming in.
- Slovakia later: districts as units need an allowed boundary source (OpenStreetMap's are ODbL; the geodesy office's
  licence was unreachable). River lengths where Wikipedia disagrees (M): Hron, Nitra, Laborec (§6).
- **United States: road markers** (`docs/specs/road-markers.md`, approved 2027-01-01, to build): a set that asks which state marks its
  roads with a given design; 24 items asked, 17 in Learn only.
- **United States** (`data/usa/RESEARCH.md` §8–9; owner gate 2026-12-30): "Add United States" built 2026-12-30 (states, cities, Area filter,
  Country meta); **area codes** (PR 2, §5) and **border rivers** (PR 3, §5a) built the same day. **Visual cues** (PR 4, §6): 21 cues, built 2026-12-30; search Flickr (blocked that day) for better photos of the grassy dunes, southern
  pines from a road, a wall beside a road and a pumpjack, and for a legible Wisconsin letter sign, which would make it a cue of its own. Alaska and Hawaii
  wait for inset frames. Country meta wants a road photo of the NO PASSING ZONE pennant (`us-no-passing-zone` is Learn-only without one)
  and a comparison of the wooden transformer poles with Guatemala, Ecuador and Peru.
- **Kenya** (`data/kenya/RESEARCH.md` §9–10; owner gate 2026-12-29): "Add Kenya" built 2026-12-29. **Postcodes** (PR 2, §4)
  built 2026-12-29 (`docs/specs/codes-only.md`); weakest facts: the county corrections in §4 (M). **Name beginnings** built 2026-12-31 (§5); weakest: the origin of Mwa-, known for Taita names only. **Visual cues** (`vis`, PR 3, §6): own brief and
  gate. Country meta: in `core` of `pe-yellow-centre-line` since 2026-12-30; `ke-pole` stays M; photos wanted for the green
  direction sign (no place names) and the DANGER / HATARI plate.
- **Bangladesh** (`data/bangladesh/RESEARCH.md` §12–15; leftovers pass 2027-01-02): only these are left.
  - *Needs Street View* (first pass 2027-01-02, §15: both roof types and the tile roofs have a spot): the other twelve cues; postcodes on signs
    ("Cumilla-3500") are still open, as signs could be read in only two panoramas of the twenty wanted; how often signs use another spelling.
  - *Owner's choice:* eucalyptus rows were seen in Natore and Sirajganj, which the cue does not list; "the only kind in Sylhet division" for triangle
    roofs may be too strong (§15).
  - *Needs a real phone:* no one has seen the Bengali letters on an iPhone or Android phone yet.
  - *Watch the reform:* Cumilla and Faridpur divisions, Tangail and Kishoreganj to Mymensingh (only the grouping changes). Not approved as of
    2027-01-02 (sources in §14).
  - *Photo wanted:* a nearer clay-tile roof. Not in the Commons categories browsed 2027-01-02 (§14); Openverse was still throttled, so Flickr was not searched.
  - *Wording to settle:* three doubtful phrases in §14, one of them Belarusian.
- Germany data gaps: Natural Earth's upper Spree is wrong (Bautzen left off it); the
  hand-drawn tails (Elbe to Cuxhaven, Weser to Bremerhaven, Ems to Emden) are approximate.
  The upper Lahn (above Marburg) is not drawn: NE's "Lahn" follows the Ohm there. The
  GeoGuessr signals and the river lengths in its RESEARCH.md / rivers.json were written
  while the web was blocked and should be re-checked against plonkit and Wikipedia.
- Guatemala (see `data/guatemala/RESEARCH.md`): **Signals the engine can't
  express yet** (candidates for `vis` or `land`): landscape zones (Pacific lowlands, highlands, dry
  east, Verapaces, Petén), volcano silhouettes, chicken buses, tuk-tuks, poles, road markings,
  Maya dress by municipality. **Street View coverage** of Petén and the Franja Transversal del
  Norte, and the GeoGuessr-meta claims, are unverified (plonkit and geohints were unreachable):
  check them in the game. **Phone** exchange blocks (77xx / 78xx / 79xx) may loosely follow regions,
  unverified; the plan has no area codes, so `tel` stays off. **Name patterns** stay a tip
  (counted 2026-12-31, `docs/specs/name-patterns.md`). **Rivers**: the Samalá,
  Suchiate (Pacific slope) and Cahabón are not in Natural Earth 1:10m and not drawn (the Cuilco and
  Sarstún are, but were left out: no length source, sparse course); the Chixoy and Usumacinta river-town lists are short and the Paz's Zapotitlán is low confidence.
- Thailand (see `data/thailand/RESEARCH.md`): **Name patterns**: built 2026-12-31 (§10). **Sign code field** — the rural-road prefix
  (ชม. for Chiang Mai) is stored in `plate` with the Thai name (moving the name to `signName` would also open "Sign → map" for the 77 provinces,
  `docs/specs/sign-names.md`: check first how often signs end an address with the province, in Thai only); a dedicated `signCode` field and label
  would be cleaner. **Visual meta** the engine can't express: landscape and crop zones (rubber and oil palm
  south, red soil Isan, pine and teak north), insulator and crossbar types (one insulator south of
  Ranong/Chumphon), three-reflector bollards (Chiang Mai, Mae Hong Son), city street-sign styles (Bangkok,
  Pattaya, Chiang Rai), taxis and songthaews, internet cabinet province codes, wind turbines. **Rivers**
  skipped by the rivers test; Natural Earth labels the Nan "Yom" and lacks the Yom, Wang, Pa Sak and
  peninsula rivers. **Mae Sariang** is not in GeoNames as a town, so it is missing from the cities.
- Vietnam (see `data/vietnam/RESEARCH.md` §9): **plate-code quiz** (code → province, several codes per
  province; France's numbers would use it too) and the **exact area-code quiz** (0214 → Lào Cai: built
  2026-12-17, `docs/specs/area-codes.md`). **Successors** (the `suc` set, done 2026-12-05): the Name-it distractors are random new
  provinces; neighbours would be more confusable. The Learn tooltip names only the new province, not the
  old one under the pointer. **Name patterns**: built 2026-12-31 (§13). **Visual meta**: poles by region, Red River vs Mekong houses,
  roof spires (north only), crops (tea, coffee, pepper, rubber, dragonfruit), Khasi pines, wind farms.
  **Area codes** may converge after the merger
  (MST 2784/BKHCN-CVT): re-check yearly. **Pre-2017 area codes** per province (tip only today).
  **Đồng Văn** and **Đồng Đăng** are not in GeoNames as towns, so missing from the cities. The
  geoBoundaries outline is coarse at a few border towns (Hưng Yên, Uông Bí: city dot assigned by hand).
- Ecuador (see `data/ecuador/RESEARCH.md` §8): the E-road numbering rule stays a city tip only, since
  the `road` set was dropped (2026-12-09). **Plate-letter
  quiz** (letter → province; with Vietnam's and France's codes). **Galápagos** is left off the map (trekker
  coverage only, ~1,000 km offshore): an inset frame for remote units would bring it back. **Unverified tips**:
  "Prefectura / Gobierno Provincial de X" road-works signs; Santo Domingo counted Costa (check INEC).
  **Visual meta**: bananas (south-west), the dry Guayaquil–Manta coast, red dirt in the southern Sierra,
  Chimborazo pines, Amazon white-barked trees and oil palms, Loja oval-holed poles, Guayas black-and-yellow
  guardrails, the north-east brown pipe. Muisne and Bahía de Caráquez sit just off the simplified coast
  (dots by GeoNames, province by hand).
- Outlines generated before the `build-outline.ts` conformal fix (Peru's `outline.json`) are
  about 1% squashed horizontally (x was scaled by cos(refLat) twice). Regenerate with
  `npm run build:outline -- peru` when convenient and re-check its label nudges.

- Indonesia (see `data/indonesia/RESEARCH.md` §9): **kabupaten** (~417 covered regencies, the strongest
  regional clue on signs) as a second-level set, from COD-AB admin-2 (CC BY-IGO, approved for outlines);
  a **no-coverage flag** (`Department.coverage: 'none'`: drawn and in Learn, card says so, left out of
  Practice) for Papua and Papua Barat, also Peru's and Guatemala's gaps; **visual meta**: poles by region, roof types (tiles vs
  metal, Minang, Batak, Toraja, Bugis, Bali), oil palm vs rice, dry Nusa Tenggara; postal-code first digit.
  **Guess map** (the two-maps check of 2026-12-05): Google Maps draws Papua split into six provinces
  (2022). A split needs finer units than `suc` (unions of whole provinces) and Papua has almost no
  coverage, so skip unless that changes.
- Australia (see `data/australia/RESEARCH.md`): **visual cues** built 2026-12-12 (12 cues, new `roadside`
  category, §10). Left for later: the **bollards** (WA striped and brown-based, QLD black-and-yellow), QLD
  fluorescent sign borders, NSW No Stopping signs and state bus stops, for want of free road-level photos on
  Commons (they stay in the `dep` tip); the Wheatbelt; promoting the M cues (yellow posts, NT steel poles,
  Tasmania, mallee, Pilbara, termite mounds) once a second source confirms them.
  **Finer units**: ABS SA4 regions were offered and declined (2026-12-11); revisit if players want
  within-state drilling, since the `tel` first digits would then map onto units. **-up** endings of
  south-west WA (Manjimup, Nannup) for a tip once verified. **Plates** by state: tip material, unverified.
  **Christmas and Cocos islands** count as Australia in GeoGuessr but are not drawn (an inset frame, as for
  Galápagos). The tiny ACT and Goondiwindi's border dot: check on a phone.
  **Map layout**: the `tel` first-digit labels sit on each unit's box centre, so Queensland's (3 4 5) and New South
  Wales's (4 6 8 9) hide under their zone's label (the card still shows them); a nudge or a placement that avoids the
  zone label would fix it for every country. All nine rivers are in the south-east, so on a 390 px phone the
  "All rivers" labels overlap (the River filter zooms in and is fine).
- India (see `data/india/RESEARCH.md` §10; owner gate 2026-12-12): three follow-up PRs after "Add India".
  **Endings** (`nom`) built in task 2 (six patterns, RESEARCH.md §12).
  **Visual cues** (`vis`) built in task 3 (11 cues, RESEARCH.md §13). Still open: **pole cues** by state
  (holey concrete in Gujarat, two-section poles in Andhra Pradesh and Telangana, Bihar's four stripes), which
  need free photos tagged by state; euphorbia hedges and gurdwaras, which need road-level photos.
  **Scripts**: built (2026-12-12), the `scr` set (`docs/specs/scripts.md` §11). Open: a native reader for
  the sample lines; more Meitei and Latin-local lines once Wiktionary or a reader confirms them.
  Touch taps on the Chandigarh and Delhi clusters were
  not checked on a real phone (the browser pane sends mouse clicks).
  **Regression review 2026-12-13** (left for later): Bihar, Jharkhand, Haryana, Delhi and Chandigarh still have
  no core `vis` cue (brick kilns, the wheat plain, sal forest and the Bihar poles were looked at and lack a second
  source or a free photo, RESEARCH.md §13); the sugarcane photos are weak (no road-level photo on Commons) and black
  soil's only photo is in Maharashtra, though Madhya Pradesh is now core. `scr`: Urdu in Ladakh is official on paper
  (Ladakh Official Languages Regulation, 2025) but may not be in force yet; the Andaman and Nicobar Islands get only
  Hindi as "also" (no evidence for Bengali or Tamil signs).
- Czechia (see `data/czechia/RESEARCH.md` §10; owner gate 2026-12-18): "Add Czechia" built 2026-12-18. **Visual cues** (`vis`,
  PR 2, small): half-timbered houses, northern log houses, Moravian rows with gates, folk baroque, vineyards, street-plate
  colours; each needs a second source beside Plonk It, and a free photo (§6). Country meta: `czsk-pole` is M (second source wanted);
  photo wanted for `cz-direction-sign` (solid white arrow tip, the best tell against Slovakia): all found show place
  names; a Street View spot will do (names are fine there).
- Brazil (see `data/brazil/RESEARCH.md` §10; owner gate 2026-12-15): four follow-up PRs after "Add Brazil".
  **Visual cues** (`vis`, PR 2): built 2026-12-16 (§12); M cues to promote with a second source: Acre's grassy hills,
  the granite domes; photo wanted: a road-level açaí view. **Roadside cues** (PR 3): built as a `vis` tip paragraph, no cards (§13, 2026-12-16): no free photo shows a
  state's pole, insulator or ID clearly, NC Flickr included. Photos wanted: Ceará's crossbars, Maranhão's cast plates, the
  yellow pole numbers of Bahia, Pernambuco and Goiás, Rio's Γ poles, Acre's brick roads; lead: the Grupo CEEE Flickr
  account (RS). Street View links: built 2026-12-18 (six `roadside` cards, §13). **Exact area-code quiz** (PR 4): built 2026-12-17
  (`docs/specs/area-codes.md`; Brazil, Vietnam and France). **Endings** (PR 5): skipped (owner, 2026-12-17): the
  states' area codes already pin them; -ândia/-ópolis and d'Oeste stay a tip line. Open: the CEP first-digit table against Correios, then a
  tip; Rio Negro's area code (48 per Wikipedia) against Anatel; Fernando de Noronha would need an outline that keeps
  it in Pernambuco.

## Community requests (planned, not built)

The site is shared with the owner's Belarusian GeoGuessr community. Agreed plan:
- Issue forms (Belarusian first, English below) for "Add a country" and "Suggest a feature /
  report a problem", auto-labelled `needs-review`.
- On the site: "＋ Request a country…" in the country picker and footer links that open
  pre-filled GitHub issue URLs (no API keys; requesters need a GitHub account).
- The owner approves by labelling (`agent:build`) or assigning the GitHub Copilot coding agent;
  agents follow `add-country`, and Claude reviews with `review-agent-pr`.
- Done by the owner (2026-11-27): Copilot budget set, and the Copilot firewall allowlist
  (Wikipedia en/de/fr/es/be, plonkit, geohints, geonames, naturalearthdata, skarnik.by,
  slounik.org, verbum.by) in the repo's Copilot settings.

## Interface languages follow-ups

- **Russian texts no native speaker has read** (the one list; add to it, don't repeat it in reports). Russian had one review
  pass. Everything is unread by one; newest first, as the likeliest to have mistakes: Bangladesh (all texts, and its two
  Country meta items; proofread by an agent 2027-01-02), the United States (all texts), Slovakia's
  area-code tip, Kenya (all texts, postcodes included), the Country meta items changed in December 2026, then the other
  countries' tips and name-pattern texts. Belarusian is not listed: the owner reads it and reports issues (2027-01-01).
- France's r8 `flowsInto` is the English exonym 'Rhine' in en/be/ru copies; by the
  place-name rule it should be 'Rhin' (or 'Rhein', as Germany uses).
- Guatemala `copy.be.ts` dep tip says «трысняг» where en has sugar cane (цукровы трыснёг).

- Taraškievica (`be-tarask`) as a separate language variant; the current Belarusian is the
  official orthography. Needs its own catalogue and copies (дэпартамэнт, ідэнтычнасьць…).
- After a live language switch, the feedback line of the question on screen stays in the
  previous language until the next question (it is computed when answering).
- Optional Belarusian exonyms for well-known places (Парыж, Луара) as a learner aid; place
  names are deliberately kept official today.

## Known issues and ideas

- Licensing questions for the owner (from the 2026-11-28 audit): how the original artifact's France
  city, prefecture and river-waypoint data was compiled (else a separately sourced replacement);
  the inputs of Germany's hand-added Elbe, Weser and Ems points; self-hosting Archivo and Golos Text
  (`@fontsource/*`, OFL notices) to drop the Google Fonts requests; whether the allowed-licence list
  covers dev-only tools (MPL-2.0, Blue Oak).

- Bundle size after the React port: the main script is ≈ 90 KB gzip (main before: ≈ 18 KB),
  ≈ 220 KB raw of it React DOM; country data still loads lazily. Owner's call: switch to
  Preact with `preact/compat` (≈ 60 KB smaller, same code) or keep React.
- Accessibility pass: keyboard-only map interaction, screen-reader spot check, axe checks
  once components exist.
- The projection is fitted from prefecture-versus-bounding-box-centre anchors, so city dots
  are approximate.
- Settings and progress from the claude.ai artifact are not migrated (different origin,
  separate localStorage).
- Learn colours of a country without regions (Poland) step the hue by department order
  (golden angle), so neighbours can get similar hues (Wielkopolskie, Kujawsko-Pomorskie and
  Mazowieckie are all green). Colour by adjacency instead (neighbours from shared outline
  edges, greedy colouring).
- The distance-answer mark's target circle (`DistanceMark` in `components/map/MapView.tsx`)
  has no stroke width, so its outline scales with zoom (ported as is from the artifact).
- Learn, visual cues (United States QA, 2026-12-30): the last row of cue chips touches the "How to use" box below it; it wants a gap.
- **Units a phone tap does not reach** (`npm run smoke:tap`, all 561 units, 2026-12-31, after the phone map layout). No visible point: Puducherry, Lakshadweep.
  Sulawesi Tengah answers Sulawesi Barat. Haryana answers Delhi at the pass's one point: a tap in Haryana answers it about half the time
  (49 % before the new layout, 51 % after), as Delhi's and Chandigarh's targets take the rest. Fix (`hitArea.ts`) or accept each, then run the pass in CI: it fails on two today.
- Home page: Thailand's name label overlaps Vietnam's pin when pointed at, until zoomed in.
- CI's `smoke --compare` skips snapshot keys missing from the new build, so a removed set passes silently there (`smoke:main` fails on it).
- Browser checks in CI, later steps: the `smoke` job runs on every PR since 2026-12-18 for France and
  India only (owner: one or two complex countries in CI, the all-countries regression stays local
  in QA). Next: pixel diffs of a fixed set of views (`toHaveScreenshot`, which needs
  `@playwright/test`, with baselines generated in the Playwright Docker image because fonts render
  differently on macOS and Linux), and the touch pass above.
- Skill steps into scripts (owner, 2026-12-15: approved, later). Repeatable steps agents now do by
  hand from the skills, cheaper as scripts that print pass or the differences only. After each, cut
  the matching manual steps from the skills. Judgement (wording, sets, sources, photo choice, UX)
  stays in the skills. In priority order:
  1. `validate:data` rules from `review-agent-pr` §8: `lengthIsTotal` on a river that stays inside
     the country, copy that names a set the country lacks, a `Term.counted` missing a CLDR plural
     form, an enclosed unit's label without `departmentLabelOffsets`.
  2. `npm run review:pr -- <n>`: worktree, `npm ci`, `check` and `smoke:main`, the shared-code files changed,
     and the new sources and dependencies to licence-check.
  3. Every unit capital in `cities.json` tested against its polygon (an option of `build:outline`),
     instead of the dozen hand-picked `checks` and ad-hoc probes.
  4. `npm run wiki -- "<Page>" [--table <heading>] [--before <date>]`: wikitext tables via the API.
  5. Registration completeness in `validate:data`: registry entry with flag and a Plonkit page that
     loads, `validate-content.ts`, `countryIso.ts`, `FRAMES`, world copy names.

## Settled decisions

- Home page (owner, 2026-12-09): without `?country=` the site opens a world map (Natural
  Earth 110m, Equal Earth, `data/world.json` from `npm run build:world`) with muted land and
  the trainer's countries lit and linked, plus the same countries as flag cards A–Z below;
  the country opened last is marked «Continue» instead of opening by itself. The trainer's
  header leads with an «All countries» link back to it (only the globe on phones). A new
  country adds its code to `scripts/lib/countryIso.ts` and reruns `build:world`.
  The map zooms (owner, 2027-01-01: small countries were hard to click): buttons (+ goes to the
  closest pins, Central Europe, then to the pin nearest the middle), pinch, Ctrl + wheel, double click on empty map, drag to pan;
  a plain wheel and one finger on the whole map scroll the page. Pins' hit circles never overlap.
- Header identity (owner, 2026-12-08): the country's plate (locator map with the flag on its
  corner) sits left of the title, with a link to the country's Plonkit guide under it; the
  pickers top right are text only ([flags spec](specs/flags.md)). A new country adds a `guide`
  to its registry entry.
- Practice round picking (owner, 2026-12-05): a miss never answered right in its round is
  asked first in the next one; a miss answered right on a retry rests 10 minutes
  (`RELEARN_MS`), ranking after overdue reviews and before new items, then comes first.
  Misses take at most a third of a round (`MISSED_SHARE`); extra ones only before items
  not yet due. A picked round asks rested misses and overdue reviews first, the rest after,
  each part shuffled; a pool that fits one round is asked in full, in that order
  (`pickRound` in `services/practice/spacedRepetition.ts`). Reappearing right answers are fine.
- No road-number study set (owner, 2026-12-08, with the `geoguessr-pro` view): Germany's
  Autobahn pilot was built and removed. A road number is read only at junctions, other meta
  plus scanning pins the big roads anyway, and the drill cost more map time than it saved.
  A learnable numbering rule goes into a tip instead (Germany's city tip has the Autobahn
  rule; Thailand's and Vietnam's city tips name their trunks). Record: `docs/specs/roads.md`.
- A country offers only the study sets worth drilling for it (`Country.sets`, decided with
  the `geoguessr-pro` skill). Peru skips name endings: Quechua endings cover the whole sierra
  and don't split it.
- A top-level grouping (`regions`) is optional (owner, 2026-11-28): only an official level
  players meet, or groups that carry real Street View signals; never just to chunk a list.
  It is a `reg` study set, an Area filter only (no `reg` in `sets`), or both. Without
  regions the Area filter is hidden, Learn gives each department its own hue, and a saved
  Area falls back to the whole country. Outcomes of the review (each country's RESEARCH.md):
  France keeps its 13 régions as set and filter; Germany and Peru keep their study
  groupings as the Area filter only; Poland has none.
- Peru: Callao is merged into Lima Metropolitana ("Lima Metropolitana y Callao") — Natural
  Earth's Callao boundary is wrong and the two are indistinguishable on Street View. The
  top-level grouping (Lima y Callao, Norte, Centro, Sur, Oriente) is a study grouping, not
  an official one, kept as the Area filter only (no `reg` set). Plate letters are left out: the registry-zone letters are shared between
  regions, changed by 2024–2025 decrees, and blurred on Street View.
- Poland: the 16 voivodeships are the departments, with no top-level grouping (the NUTS-1
  macroregions were removed: statistical units nobody sees). No phone set (zones are finer than voivodeships); the first plate letter is
  shown per voivodeship. Three name patterns (-ice, -ów, -owo/-ewo) chosen from GeoNames counts.
- France's local phone prefixes (0Z AB) are shown, never quizzed.
- Germany: the 16 Länder are the departments, grouped into four study macro-regions (Nord,
  West, Süd, Ost = former GDR + Berlin) used as the Area filter only (no `reg` set). No phone codes or plates: area-code zones and
  Kreis codes don't follow state borders. The validator only requires a phone zone per
  department when a country offers `tel`.
- Thailand: the 77 provinces are the departments, grouped into the six official geographic regions
  (1977 system) as the Area filter only (no `reg` set). Sets `dep`, `city`, `tel` (area codes group whole
  provinces) and `nom` (2026-12-31). No rivers (they fail the rivers test: owner, 2026-12-02).
- Vietnam: the 63 provinces before the 1 July 2025 merger are the departments (imagery, addresses, area
  and plate codes follow them); each card names its province since 2025. The eight traditional regions
  are the Area filter only (owner, 2026-12-02: the 34 new provinces as the grouping were rejected as a
  weak filter). The 34 are the `suc` set instead (2026-12-05, `docs/specs/successors.md`): the guess is
  placed on Google Maps, which draws them, so Learn shows them Google-style and "Old on new map" asks
  each old province on a map with only the new borders and names. Outline from geoBoundaries, not Natural Earth (NE's Cần Thơ
  is shifted ~15 km); the Paracel and Spratly Islands are not drawn. Sets `dep`, `city`, `tel` (ten zones
  by the digit after 02, the last digit shown per province).
- Indonesia: the 34 provinces of 2012–2022 are the departments (Papua's 2022 split is all outside
  coverage); outline from OCHA COD-AB (BPS, CC BY-IGO 3.0, owner-approved exception) because Natural Earth
  lacks Kalimantan Utara and geoBoundaries is OSM. Seven island groups as the Area filter only. Sets `dep`,
  `city`, `tel` (seven zones by the first digit after 0, the next digit shown per province); Papua is
  quizzed like any province (owner, 2026-12-04). No plates (blurred, finer than provinces in Java).

- Practice: an item that is still due in the round (the question on screen, or queued for a
  retry) is never shown on the map by its earlier outcome (colour, label, dot) beyond the
  feedback right after answering; it shows its outcome once finished (`revealed` in
  `services/trainer/round.ts`, used by `mapStyle` and `mapLabels`).
- Map outlines are bundled from npm (`@svg-maps/france.departments`) instead of loaded from
  a CDN at runtime.
