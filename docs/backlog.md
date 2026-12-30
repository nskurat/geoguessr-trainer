# Backlog

The one tracker. Delete an item when it is done; git history is the record. Add anything
out of scope you notice as a short entry: what, where, why.

## Priorities (2026-12-17)

Ranked by what players gain per unit of work, then by how many countries a change serves. The
sections below keep the details; this list only orders them. Re-rank when an item lands.

**P1, now (in this order)**
1. **More Street View spots** (`docs/specs/street-view-links.md`; the engine and Brazil's first six built
   2026-12-18): existing cues of Indonesia, Peru, Australia, India and Brazil, then the "photos wanted" lists
   below, then Country meta (`MetaItem` needs the field and its card the link). Brazil still wants the lettered
   yellow pole numbers of Bahia and Pernambuco (about ten tries, none found) and Rio's cone-topped poles.
2. **The next country** (ranking below): the owner picks one; `add-country`, staged.

**P2, soon (engine work that serves several countries)**
- **Prefix pattern kind for `nom`:** seven countries wait for it (Kenya Kap-/Kip-/Chep-, Gi-, Nya-, Mwa-; Guatemala Xe-/Chi-, El/La/Los;
  Thailand Mae-/Nong-/Bang-; Vietnam; Indonesia Ci-/Suka-; Brazil Nova/Novo; Slovakia Liptov-/Orav-/Šariš-).
- **Plate-code quiz** (Vietnam, Ecuador, France): Code → map with several codes per unit, on top of
  the area-code quiz just built (`docs/specs/area-codes.md`).
- **Slovakia's area codes** (stage 2, approved): the codes-only `tel` they needed is built (`docs/specs/codes-only.md`, 2026-12-29, Kenya's
  postcodes); what is missing is a sourced code → town list. The United States can use the mode too.
- **Flickr search by place** (owner decision: a free API key): Openverse throttles anonymous use (a
  24 h block, 2026-12-17) and matches only titles; most "photos wanted" items need a place search.
- **Phone map layout, one fix for all:** the zoom stack covers coasts (Brazil, India, Indonesia,
  Australia, the United States: Delaware; Kenya: most of Lamu, Malindi's and Mombasa's names) and wide countries waste the box (Indonesia, Slovakia, the United States, whose coast city names are also cut at the edge); size the box to the outline and move or
  split the stack.
- **A native Belarusian read** of tips and texts (the community's language; Interface languages below).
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

- Landscape ([spec](specs/landscape.md), roadmap): the owner's evaluation of Peru's `land` pilot (examples,
  a real phone); Guatemala's landscape groups as the second `land` country, generalizing the data then;
  forest and green-vs-dry colour (spike first, owner decision D2); a sourced "Landscape:" card line; a
  terrain → place question kind. Peru `vis` leftovers: free photos for Titicaca brick towns, sugarcane
  fields and Tacna olives (now tip lines).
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
  - **Flickr search by place (owner decision):** Openverse matches titles and tags only, so it found
    1 usable Flickr photo of 29. Flickr's own API searches by bounding box and licence (all CC photos
    taken along a given road), which is how the missing poles and guardrails could be found. It needs
    a free API key from the owner's Flickr account, kept out of the repository (an environment
    variable for the scripts only; the app never calls the API).
  - **Little listed yet:** Kenya (`ke-pole` is M). Thailand, Indonesia and India left the list 2026-12-29 (fourth
    Asia pass). Still wanted there: a road-view photo of
    Indonesia's km stone and a standard for it, a second trident pole, a second source for `in-milestone` as a
    clue, a free photo of the Thai km post, and Permenhub 48/2023 (it may replace PM 82/2018).
    Brazil left the list 2026-12-17 (`br-white-kerb`, H); its ladder poles and yellow-on-black chevrons
    still need photos (the CNT road survey on Commons has none).
  - **Photos wanted** (retry on Flickr now that linked NC photos are allowed, owner 2026-12-16): Peru's triangular bollards and black-and-yellow guardrails, Ecuador's bollards
    and ladder poles, Guatemala's pink poles (and a second green one), Thai pole holes, Poland's red-reflector guardrail, Brazil's ladder poles, Australia's state bollard
    family; one-photo items: `de-town-sign`, `vn-bollard`, `au-bollard`, `id-bollard`, `in-trident-pole`.
  - **M items to promote** with a second source: `pl-pole`, `pl-double-line`, `pe-pare-sign`,
    `vn-yellow-dashes`, `id-waystone`, `in-milestone`,
    `au-chevron`, `fr-pole-ladder`, `gt-pole-paint`, `br-km-sign`, `vn-red-white-barrier`, `czsk-pole`,
    `sk-street-plate`; Slovakia joins `pl-chevron` once a second source confirms its red-on-white boards (the
    official Slovak sign drawing would do; a merge had added it without one, taken out 2026-12-20).
  - **`sk-crossing-sign`:** not yet compared with the official drawings of Peru, Ecuador, Guatemala, Brazil, Thailand,
    Indonesia and Australia; an identical one joins `core`.
  - `photos:recheck` will always report the two Aktron photos of `czsk-bollard` as changed (the API returns the author's
    template, not the credit it asks for): let the script accept a recorded exception.
  - **UX (QA 2026-12-15):** at 390 px the world map fills about half its frame and the European pins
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
- Phones (iPhone SE / 13): on first load the map's zoom stack, now with the Relief button last,
  can sit at the bottom edge of the viewport, and 1–2 labels (France "Corse", south Peru) sit under
  the stack. Consider a two-column stack or moving it to the top right on small screens.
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
- **Slovakia: area codes** (stage 2, approved 2026-12-18; `data/slovakia/RESEARCH.md` §4, §9): a `tel` set that asks exact
  codes only, because Trenčiansky mixes the 03x and 04x zones. The engine has that since 2026-12-29 (`docs/specs/codes-only.md`);
  it still needs a sourced code → town list. Until then the region tip carries the codes.
- Slovakia at 390 px, full view (QA 2026-12-18): Bratislava's name goes left of its dot and off the map's edge, and Nitra's and
  Trnava's names overlap (`dotNamesOnLeft` knows neither the map's edge nor a way to hide a name). Both clear on zooming in.
- Slovakia later: districts as units need an allowed boundary source (OpenStreetMap's are ODbL; the geodesy office's
  licence was unreachable). River lengths where Wikipedia disagrees (M): Hron, Nitra, Laborec (§6).
- **United States** (`data/usa/RESEARCH.md` §8–9; owner gate 2026-12-30): "Add United States" built 2026-12-30 (states, cities, Area filter,
  Country meta); the owner tries it before the next stage. Then **area codes** (PR 2, §5: 281 exact codes; engine: an Area filter for
  codes-only sets and code labels that wrap), **border rivers** (PR 3), **visual cues** (PR 4, own brief and gate). Alaska and Hawaii
  wait for inset frames. Country meta wants a road photo of the NO PASSING ZONE pennant (`us-no-passing-zone` is Learn-only without one)
  and a comparison of the wooden transformer poles with Guatemala, Ecuador and Peru.
- **A tiny unit's touch target takes taps from a big neighbour** (`services/trainer/hitArea.ts`, seen 2026-12-30): at 390 px a tap about 15 px
  inside eastern New York answers Connecticut, in Practice too. Let the big unit win when the finger is well inside it, and re-check the
  small units of every country. Delaware sits under the zoom buttons once zoomed (the phone layout item above).
- **Kenya** (`data/kenya/RESEARCH.md` §9–10; owner gate 2026-12-29): "Add Kenya" built 2026-12-29. **Postcodes** (PR 2, §4)
  built 2026-12-29 (`docs/specs/codes-only.md`); weakest facts: the county corrections in §4 (M). **Visual cues** (`vis`, PR 3, §6): own brief and
  gate. Country meta: `ke-pole` is M (compare with the other countries' poles); move Kenya to `core` of `pe-yellow-centre-line` (Commons
  photos agree with Plonk It; owner's word needed); photos wanted for the green direction sign and the DANGER / HATARI plate. At 390 px Mandera's
  name runs off the map's right edge (as Slovakia's Bratislava).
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
  unverified; the plan has no area codes, so `tel` stays off. **Name patterns**: the engine drills
  endings only, but Guatemala's useful signals are prefixes (Xe-/Chi- highlands, El/La/Los east)
  and -tenango: a prefix/infix pattern kind would let `nom` be enabled. **Rivers**: the Samalá,
  Suchiate (Pacific slope) and Cahabón are not in Natural Earth 1:10m and not drawn (the Cuilco and
  Sarstún are, but were left out: no length source, sparse course); the Chixoy and Usumacinta river-town lists are short and the Paz's Zapotitlán is low confidence.
- Thailand (see `data/thailand/RESEARCH.md`): **Name patterns** — Mae- (north), Nong- (Isan),
  Bang-/Khlong- (central plain) are prefixes; with Guatemala's Xe-/Chi- and El/La/Los this is the second
  country that needs a prefix pattern kind for `nom`. **Sign code field** — the rural-road prefix
  (ชม. for Chiang Mai) is stored in `plate` with the Thai name; a dedicated `signCode` field and label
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
  old one under the pointer. **Name patterns** are prefixes: the third country (after Guatemala and
  Thailand) that needs a prefix pattern kind. **Visual meta**: poles by region, Red River vs Mekong houses,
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
  Practice) for Papua and Papua Barat, also Peru's and Guatemala's gaps; Ci- / Suka- for the **prefix**
  pattern kind (with Guatemala, Thailand, Vietnam); **visual meta**: poles by region, roof types (tiles vs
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
  "All rivers" labels overlap and run under the zoom stack (the River filter zooms in and is fine).
- India (see `data/india/RESEARCH.md` §10; owner gate 2026-12-12): three follow-up PRs after "Add India".
  **Endings** (`nom`) built in task 2 (six patterns, RESEARCH.md §12); the full view of a small pattern area
  (Telangana, Jharkhand) draws overlapping example labels, as Germany's endings do, until the player zooms in.
  **Visual cues** (`vis`) built in task 3 (11 cues, RESEARCH.md §13). Still open: **pole cues** by state
  (holey concrete in Gujarat, two-section poles in Andhra Pradesh and Telangana, Bihar's four stripes), which
  need free photos tagged by state; euphorbia hedges and gurdwaras, which need road-level photos.
  **Scripts**: built (2026-12-12), the `scr` set (`docs/specs/scripts.md` §11). Open: a native reader for
  the sample lines; more Meitei and Latin-local lines once Wiktionary or a reader confirms them.
  **Map layout**: on a 390 px phone the zoom stack covers the Andaman and Nicobar Islands and their label
  (the same issue as Indonesia's Papua coast, below). Touch taps on the Chandigarh and Delhi clusters were
  not checked on a real phone (the browser pane sends mouse clicks).
  **Regression review 2026-12-13** (left for later): Bihar, Jharkhand, Haryana, Delhi and Chandigarh still have
  no core `vis` cue (brick kilns, the wheat plain, sal forest and the Bihar poles were looked at and lack a second
  source or a free photo, RESEARCH.md §13); the sugarcane photos are weak (no road-level photo on Commons) and black
  soil's only photo is in Maharashtra, though Madhya Pradesh is now core. `scr`: Urdu in Ladakh is official on paper
  (Ladakh Official Languages Regulation, 2025) but may not be in force yet; the Andaman and Nicobar Islands get only
  Hindi as "also" (no evidence for Bengali or Tamil signs). The Belarusian «цукровы трыснёг» wants a native check.
- Czechia (see `data/czechia/RESEARCH.md` §10; owner gate 2026-12-18): "Add Czechia" built 2026-12-18. **Visual cues** (`vis`,
  PR 2, small): half-timbered houses, northern log houses, Moravian rows with gates, folk baroque, vineyards, street-plate
  colours; each needs a second source beside Plonk It, and a free photo (§6). Country meta: `czsk-pole` is M (second source wanted);
  photo wanted for `cz-direction-sign` (solid white arrow tip, the best tell against Slovakia): all found show place
  names; a Street View spot would do once `MetaItem` supports it. On a 390 px phone the zoom stack covers Ostrava and Zlín (as for
  other countries).
- Brazil (see `data/brazil/RESEARCH.md` §10; owner gate 2026-12-15): four follow-up PRs after "Add Brazil".
  **Visual cues** (`vis`, PR 2): built 2026-12-16 (§12); M cues to promote with a second source: Acre's grassy hills,
  the granite domes; photos wanted: Acre stilt houses, a road-level açaí view. **Roadside cues** (PR 3): built as a `vis` tip paragraph, no cards (§13, 2026-12-16): no free photo shows a
  state's pole, insulator or ID clearly, NC Flickr included. Photos wanted: Ceará's crossbars, Maranhão's cast plates, the
  yellow pole numbers of Bahia, Pernambuco and Goiás, Rio's Γ poles, Acre's brick roads; lead: the Grupo CEEE Flickr
  account (RS). Street View links: built 2026-12-18 (six `roadside` cards, §13). **Exact area-code quiz** (PR 4): built 2026-12-17
  (`docs/specs/area-codes.md`; Brazil, Vietnam and France). **Endings** (PR 5): skipped (owner, 2026-12-17): the
  states' area codes already pin them; -ândia/-ópolis and d'Oeste stay a tip line. Open: the CEP first-digit table against Correios, then a
  tip; Rio Negro's area code (48 per Wikipedia) against Anatel; Fernando de Noronha would need an outline that keeps
  it in Pernambuco; on a 390 px phone the zoom stack covers Espírito Santo and the Rio coast (as for other countries,
  below); Nova/Novo for the prefix pattern kind.
- Wide countries on phones (Indonesia, 3:1): the map box keeps its portrait height, so at 390 px the
  whole country is a ~150 px strip in a 490 px box and an Area scope (Jawa) leaves sea above and below; the
  zoom stack covers Papua's south coast. Consider sizing the box to the outline's aspect (with a minimum
  height) or fitting the scope with less padding; check every country, it changes all layouts.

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

- Russian (`ru`) text has had one review pass but no native read; worth a skim of the tips.
- France's r8 `flowsInto` is the English exonym 'Rhine' in en/be/ru copies; by the
  place-name rule it should be 'Rhin' (or 'Rhein', as Germany uses).
- Guatemala `copy.be.ts` dep tip says «трысняг» where en has sugar cane (цукровы трыснёг).

- Taraškievica (`be-tarask`) as a separate language variant; the current Belarusian is the
  official orthography. Needs its own catalogue and copies (дэпартамэнт, ідэнтычнасьць…).
- Belarusian text was checked against dictionaries (`src/i18n/README.md`), not by a native
  reviewer; a native read of the tips and name-pattern texts is worth doing.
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
- The smoke test does not exercise touch: the small-unit touch targets and cluster zoom
  (`services/trainer/hitArea.ts`) are covered by unit tests and a manual probe only. A
  touch pass in `scripts/smoke.ts` (tap near Paris, Berlin) would guard them.
- Home page: Thailand's name label overlaps Vietnam's pin when pointed at; the map has no
  zoom, so Europe's and Southeast Asia's countries sit close (the cards below are the
  fallback).
- The smoke test's `--compare` skips snapshot keys missing from the new build, so a removed
  set passes silently; list removed and added keys in its output.
- Browser checks in CI, later steps: the `smoke` job runs on every PR since 2026-12-18 for France and
  India only (owner: one or two complex countries in CI, the all-countries regression stays local
  in QA). Next: pixel diffs of a fixed set of views (`toHaveScreenshot`, which needs
  `@playwright/test`, with baselines generated in the Playwright Docker image because fonts render
  differently on macOS and Linux), and the touch pass above.
- Skill steps into scripts (owner, 2026-12-15: approved, later). Repeatable steps agents now do by
  hand from the skills, cheaper as scripts that print pass or the differences only. After each, cut
  the matching manual steps from the skills. Judgement (wording, sets, sources, photo choice, UX)
  stays in the skills. In priority order:
  1. `npm run smoke:main`: the `ai-sdlc` QA `main` snapshot (worktree, `npm ci`, build, snapshot,
     compare, clean-up), cached per `main` commit.
  2. `validate:data` rules from `review-agent-pr` §8: `lengthIsTotal` on a river that stays inside
     the country, copy that names a set the country lacks, a `Term.counted` missing a CLDR plural
     form, an enclosed unit's label without `departmentLabelOffsets`.
  3. `npm run review:pr -- <n>`: worktree, `npm ci`, `check` and item 1, the shared-code files changed,
     and the new sources and dependencies to licence-check.
  4. Every unit capital in `cities.json` tested against its polygon (an option of `build:outline`),
     instead of the dozen hand-picked `checks` and ad-hoc probes.
  5. `npm run wiki -- "<Page>" [--table <heading>] [--before <date>]`: wikitext tables via the API.
  6. `npm run photos:find -- <country> <category>`: Commons category counts and top files before
     `photo`.
  7. Registration completeness in `validate:data`: registry entry with flag and a Plonkit page that
     loads, `validate-content.ts`, `countryIso.ts`, `FRAMES`, world copy names.

## Settled decisions

- Home page (owner, 2026-12-09): without `?country=` the site opens a world map (Natural
  Earth 110m, Equal Earth, `data/world.json` from `npm run build:world`) with muted land and
  the trainer's countries lit and linked, plus the same countries as flag cards A–Z below;
  the country opened last is marked «Continue» instead of opening by itself. The trainer's
  header leads with an «All countries» link back to it (only the globe on phones). A new
  country adds its code to `scripts/lib/countryIso.ts` and reruns `build:world`.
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
  provinces). No rivers (they fail the rivers test: owner, 2026-12-02) and no name patterns (prefixes).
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
