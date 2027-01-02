# Country meta: research (world page, `meta` set)

Design: [docs/specs/country-meta.md](../../../../docs/specs/country-meta.md). Procedure: the `country-meta` skill.
The first data pass (2026-12-15) was researched in three regional batches (sections below, as
written by each batch), then reconciled by the lead. Item ids are progress keys `meta|<id>`: never
rename them.

## Lead's reconciliation (2026-12-15)

- **Yellow centre line:** the Americas' `pe-yellow-centre-line` and Asia's `th-yellow-centre`
  were the same design: one item, core PER ECU GTM THA, also VNM IDN; `th-yellow-centre` dropped.
  Its `look` now names the white-centre-line countries (Europe, Australia, India).
- **`fr-edge-dashes` promoted to H:** Plonk It plus the French marking standard are the two
  sources the spec asks for (§7); how common the dashes are is Plonk It's claim.
- **`au-bollard`:** the second photo ("Emergency sign on highway.jpg") dropped: legible sign text
  beside a non-sign item (spec §7), author unknown.
- **`in-milestone`:** the road-class colours (yellow national, green state) were unsourced and
  are cut from `look`; the item stays M.
- **`de-town-sign`:** the picture is `Ort.svg`, a blank plate (public domain), not an official
  StVO diagram: every official diagram and road photo carries a real place name, which §7
  forbids. Kept H: the yellow plate with a black border is the design.
- **Mutual `also`:** Poland's and Vietnam's yellow warning triangles with a red border list each
  other as `also`; what sets Vietnam's apart is the red-and-white striped post (its `look`).
- **Brazil** joined the trainer the same day (PR #77): on the world page through `build:world`, in
  the yellow-centre-line item's core (Brazil paints yellow centre lines, as the rest of the
  Americas); its own items are a later pass with the `country-meta` skill.
- **Little listed yet** (< 2 H items with photos): Thailand (1), Indonesia (0), India (0); Brazil (1) until its 2026-12-17 pass. Their
  Plonk It items are M until a second source is read (Thai Department of Highways and Indian
  IRC:67 texts were not reachable). Photo and source wants are in `docs/backlog.md`.


## Batch: Europe batch (France, Germany, Poland)

Sources were read on 2026-12-15. Plonk It pages: https://www.plonkit.net/france, https://www.plonkit.net/germany,
https://www.plonkit.net/poland (server-rendered, via curl). Every photo was viewed at 500 px. Licence and author
were read from the Commons API (`prop=imageinfo&iiprop=extmetadata`), with HTML stripped from the author.

### France (2026-12-15)

| item id | category | core / also | confidence | sources (URLs) | photo file(s) |
|---|---|---|---|---|---|
| fr-bollard | bollards | FRA / – | H | https://www.plonkit.net/france ; https://fr.wikipedia.org/wiki/Balise_de_virage_en_France (J1: white cylinder with a 60 mm cone, white collar; J1bis red top) ; https://fr.wikipedia.org/wiki/Balise_d%27intersection_en_France (J3: the same post with a red collar) | Virage avec balises J1 en Camargue.jpg ; Balises de virage.JPG |
| fr-chevron | signs | FRA / – | H | https://www.plonkit.net/france ; https://fr.wikipedia.org/wiki/Balise_de_virage_%C3%A0_chevrons_en_France (J4: white chevrons on a blue background, 1–5 chevrons) | 2 balises J4 multichevron.jpg ; J4.jpg |
| fr-edge-dashes | markings | FRA / – | M | https://www.plonkit.net/france ; https://en.wikipedia.org/wiki/Road_surface_marking (only says the outside lines are broken on French highways, so it is not a second source for ordinary roads) | Route de la Limagne (D 1093, Randan), fin VL 70 2024-09-15.JPG |

Left out:
- Ladder (waffle) concrete poles and the diamond pole top → **photo**: no Commons photo found (there is no "Concrete utility poles in France" category). Plonk It is the only source, and Spain has the same poles.
- Small blue plates on wooden and metal poles → **NMPZ** (small) and **photo**: the only Commons close-up has legible French text.
- Yellow road-number plate (D…) above direction signs, and the arrow-shaped direction signs → **photo**: every Commons road photo shows legible place names.
- Warning signs with a red border and thin white outline → **recognisable**: too close to other white-triangle countries in one frame.
- Flat rectangular or very short signposts → **NMPZ** (subtle) and **photo**.
- A-type guardrail without reflectors → **recognisable** (common across Europe).
- Centre dashes made of two offset blocks → **frequent** (rare, per Plonk It).
- The French J6 trapezoid delineator (black band, slanted top) → **frequent**: being removed since the 1990s (fr.wikipedia "Délinéateur en France"), and it looks like the German post.
- Coloured signposts (green, brown, blue) and reddish asphalt → **national**: regional, for France's `vis`.

Weaker photos:
- fr-edge-dashes: the photo also shows J1 posts (fr-bollard) and a French end-of-limit sign, so a player could answer from those instead.
- fr-bollard photo 1: a car in the distance, plate not legible.

### Germany (2026-12-15)

| item id | category | core / also | confidence | sources (URLs) | photo file(s) |
|---|---|---|---|---|---|
| de-bollard | bollards | DEU / – | H | https://www.plonkit.net/germany ; https://de.wikipedia.org/wiki/Leitpfosten (Zeichen 620: triangular body slanted towards the road, black band, rectangular white reflector in front and two round ones behind, yellow at junctions) | Brüggen, Swalmener Straße, 2020-06 CN-01.jpg ; Bernau Schwanebecker Chaussee 20230514 02.jpg |
| de-town-sign | signs | DEU / – | H | https://www.plonkit.net/germany ; https://de.wikipedia.org/wiki/Ortstafel (Zeichen 310/311: yellow background, black lettering) | Ort.svg (diagram) |
| pl-chevron (shared, see Poland) | signs | POL, DEU / – | H | Germany: StVO Zeichen 625, https://commons.wikimedia.org/wiki/Category:Zeichen_625 (official red-on-white chevron diagrams). Plonk It Germany does not mention chevrons | – |

Left out:
- White rectangular sticker on wooden poles → **NMPZ** (small) and **photo** (none found).
- Pole tops (triangle, T-bar, thick bar) → **national**: they vary by region (Plonk It).
- Black or dark-grey sign backs with the red-triangle sticker → **national** (mixed with grey backs) and **photo**.
- Blue Autobahn and white B-road kilometre markers → **NMPZ** (small).
- B-type guardrail → **recognisable**: shared across Central Europe, and A-type is common in the north-west. Commons "Guardrails in Germany" has no usable road view.
- Bollard variants (green caps, black base disks, orange or grey plates, Bavarian wooden posts) → **national**: regional, for a future Germany `vis`.
- All-white road lines → **recognisable** (common everywhere).

Weaker photos:
- de-town-sign: Ort.svg is a blank plate (yellow field, black border, no lettering), public domain, but not an official StVO file. The official Zeichen 310 diagrams on Commons carry a real place name ("Wilster, Kreis Steinburg"), and every road photo of the sign shows a place name.
- de-bollard photo 1: the posts are small at tile size; photo 2 shows one post clearly beside a cycle path.

### Poland (2026-12-15)

| item id | category | core / also | confidence | sources (URLs) | photo file(s) |
|---|---|---|---|---|---|
| pl-bollard | bollards | POL / – | H | https://www.plonkit.net/poland ; https://pl.wikipedia.org/wiki/Urz%C4%85dzenia_bezpiecze%C5%84stwa_ruchu (U-1a guide post, U-1b on guardrails; diagrams show the red band) | Dk9 o2.jpg ; Dw133 2.jpg |
| pl-pole | poles | POL / – | M | https://www.plonkit.net/poland (no second source found) | Roadside concrete pole.jpg ; Utility poles and road.jpg |
| pl-warning-sign | signs | POL / VNM | H | https://www.plonkit.net/poland ; https://en.wikipedia.org/wiki/Road_signs_in_Poland (type A: black on a yellow background with a red border) | POL DK75 Mochnaczka w kierunku Tylicza.JPG |
| pl-chevron | signs | POL, DEU / – | H | https://www.plonkit.net/poland ; https://pl.wikipedia.org/wiki/Urz%C4%85dzenia_bezpiecze%C5%84stwa_ruchu (U-3a–U-3d chevron boards, red on white) ; DEU: https://commons.wikimedia.org/wiki/Category:Zeichen_625 | Kózki ~21jedevv.jpg ; Biala-Podlaska-U-3-sign-19QWJTTM.jpg |
| pl-double-line | markings | POL / AUS | M | https://www.plonkit.net/poland ; https://pl.wikipedia.org/wiki/Znaki_poziome (P-3, P-4 and P-5 double lines exist, but nothing on how common they are) ; https://en.wikipedia.org/wiki/Road_signs_in_Poland (white markings, yellow for roadworks) | 2024-09-11 Droga wojewódzka nr 182 koło Klempicza.jpg |

Left out:
- Square B-type guardrail with round red reflectors → **photo**: Commons "Guardrails in Poland" holds only ceremony and police photos. Promote to M once a road photo is found (pl.wikipedia U-1c confirms red and white reflectors on barriers).
- Coloured pole markings (yellow, black, white) and lamp mounting → **national**: regional (Plonk It).
- Pedestrian-crossing sign with a single line → **NMPZ** (small) and **frequent**.
- Prohibitory signs (white with a thick red border) → **recognisable**.
- Plates → out of scope (spec §9.3). Bilingual signs → regional.

Weaker photos:
- pl-pole photo 1: the holes show only at full size; photo 2 has a yellow warning sign (pl-warning-sign) in frame.
- pl-warning-sign: a red-banded post (pl-bollard) is also in frame. It is the same country, so the answer is right either way.
- pl-double-line: a small yellow warning sign and a post far ahead.
- pl-chevron photo 1: a car on the road, plate not legible; red-banded posts are also visible.

## Batch: americas batch (Peru, Ecuador, Guatemala)

Sources read (2026-12-15):

- [PK-PE] Plonk It Peru, https://www.plonkit.net/peru
- [PK-EC] Plonk It Ecuador, https://www.plonkit.net/ecuador
- [PK-GT] Plonk It Guatemala, https://www.plonkit.net/guatemala
- [MTC] Peru, *Manual de Dispositivos de Control de Tránsito Automotor*, MTC (RD 26-2024-MTC/18 with the manual annex),
  https://carp.pe/wp-content/uploads/2025/08/manual_dispositivos-de-control-de-transito-automotor-rd-n-26-2024-mtc-18.pdf.
  §2.1.5: sign supports "pintados con franjas blancas y negras" (0.50 m bands rural, 0.30 m urban, regulatory and warning signs);
  §3.5.7.1.3: the centre line is yellow; §3.5.7.2.2.1: delineator posts may have an "A" (triangular) section; I-2A: km posts.
- [INEN] Ecuador, RTE INEN 004-2 *Señalización horizontal*, Registro Oficial 462 (2008),
  https://esacc.corteconstitucional.gob.ec/storage/api/v1/10_DWL_FL/eyJjYXJwZXRhIjoicm8iLCJ1dWlkIjoiYzM4NzJlMGMtNWUzMC00YmE2LTk3YzctMDhlZDQ4OGNjYWM0LnBkZiJ9
  (centre lines yellow, edge lines white; §3.1.23 defines chevrons).
- [WP-STOP] Wikipedia, "Stop sign", https://en.wikipedia.org/wiki/Stop_sign ("pare" in South America incl. Ecuador and Peru; "alto" in Mexico and Central America).
- [WP-RSM] Wikipedia, "Road surface marking" (The Americas), https://en.wikipedia.org/wiki/Road_surface_marking
- [WP-EC] Wikipedia, "Road signs in Ecuador", https://en.wikipedia.org/wiki/Road_signs_in_Ecuador (MUTCD-based, yellow diamond warning signs).
- [WP-CA] Wikipedia, "Road signs in Central America" (redirect from Road signs in Guatemala), https://en.wikipedia.org/wiki/Road_signs_in_Central_America (SICA manual, MUTCD-based).

### Peru (2026-12-15)

| item id | category | core / also | confidence | sources | photo file(s) |
|---|---|---|---|---|---|
| pe-signpost | signs | PER / — | H | PK-PE (black-and-white signposts, concrete blocks); MTC §2.1.5 | Carretera a Canta.jpg; Señal de tránsito inclinada.jpg |
| pe-pare-sign | signs | PER, ECU / — | M (no Plonk It line) | WP-STOP; MTC R-1 (official diagram) | PE road sign R-1.svg (diagram) |
| pe-yellow-centre-line | markings | PER, ECU, GTM / THA | H | PK-PE, PK-GT; WP-RSM; MTC §3.5.7.1.3; INEN 004-2 | Road to Patulul.jpg; 14-Pan-American Highway (Peru)-nX-7.jpg |

Left out:

- Triangular concrete bollards, red or yellow (PK-PE; MTC allows "A"-section delineators): **photo** — no Commons photo found
  (no `Delineators in Peru` category; `Traffic bollards in Peru` holds only urban Lima bollards). Would be H with a photo.
- Black-and-yellow striped guardrails (PK-PE; also Bolivia, and Guayas province in Ecuador): **photo** — the only candidate,
  `Puente Callacame.jpg`, has a legible bridge name. Also only one source (M).
- Black-and-white concrete km posts (PK-PE; MTC I-2A): **photo / recognisable by text** — the post prints the route code
  "PE-1N", so a photo answers by text; the one candidate (`14-Pan-American Highway (Peru)-nX-2.jpg`) also has a billboard with soles amounts. Better as a tip.
- Black or black-and-yellow painted pole bottoms (PK-PE, "some poles"): **national / frequent** not established, one source; no photo.
- Pole types (concrete or wood, horizontal concrete bars): **recognisable** — Plonk It says Argentina shares them and they are generic.
- Pole stickers with yellow vertical numbers, Moquegua cylindrical bollard, Lima inverted-J lamp posts: **national** — regional (Peru's `vis` / tips).
- Electricity meter boxes: **NMPZ** — small, on house walls.
- Black or white Google car, Gen 3/4: **reshoot** — recording meta.

### Ecuador (2026-12-15)

| item id | category | core / also | confidence | sources | photo file(s) |
|---|---|---|---|---|---|
| ec-chevrons | signs | ECU / PER, GTM | H (design: WP-EC, INEN; the density claim rests on PK-EC alone) | PK-EC ("chevron spam"); WP-EC; INEN §3.1.23 | 41 señalizacion saracay piñas (12523270644).jpg; Loja, Ecuador - panoramio (17).jpg |
| pe-pare-sign | signs | PER, ECU / — | M | see Peru | — |
| pe-yellow-centre-line | markings | PER, ECU, GTM / THA | H (Ecuador from INEN + WP-RSM, PK-EC has no line tip) | see Peru | — |

Left out:

- Bollards: round with two red bands, or flat with two red reflectors on black (PK-EC): **photo** — no `Delineators in Ecuador`
  category; the bollard in the chevron photo is a flat white post with one red band, which matches neither type. One source (M) anyway.
- Ladder poles, concrete with many small notches (PK-EC): **photo**, one source; `Utility poles in Ecuador` (11 files) are town views without them.
- Teal-blue sign backs (PK-EC, "sometimes"): **frequent** not established, one source, no photo.
- Double guardrails (PK-EC): **photo** — none found; one source.
- Green km markers with the highway shield, and the shield itself: **recognisable by text** — the shield reads "ECUADOR".
- White square regulatory signs (PK-EC; WP-EC): **recognisable** — the MUTCD design is shared across the Americas and with Australia.
- Oval-holed poles (Loja), black-and-yellow guardrails (Guayas), brown pipe: **national** — regional.
- Stubby antenna, white pickup, low-quality camera, car blur: **reshoot** — recording meta.

### Guatemala (2026-12-15)

| item id | category | core / also | confidence | sources | photo file(s) |
|---|---|---|---|---|---|
| gt-alto-sign | signs | GTM / — | H | PK-GT ("ALTO" on stop signs); WP-STOP; WP-CA | Zona 2 San Pedro, San Pedro Sacatepéquez, Guatemala - panoramio (1).jpg; SIECA road sign R-1-1.svg (diagram) |
| pe-yellow-centre-line | markings | PER, ECU, GTM / THA | H | PK-GT (white outer, single yellow middle, thin lines); WP-RSM | Road to Patulul.jpg (Guatemala) |

Left out:

- Poles painted pink, green or both (PK-GT, "very commonly"): **photo** — none among the 86 files in `Utility poles in Guatemala`
  (the one green-yellow pole has a town mural beside it); one source (M). Strongest missing item: H-worthy with a photo and a second source.
- Completely green poles with white plates (PK-GT): **national** — south-east and a few roads.
- White bollards with two black bands: **national** — one road near Quetzaltenango.
- "Electricista" stickers: **national** — Guatemala City only.
- Grey car with roof rack, top-right roof bar facing forward/back, blue rope: **reshoot** — recording meta.
- Short plates with a blue/green tinge: **NMPZ** and plates are later (spec §9.3).

### Weaker photos

- `Zona 2 San Pedro, …` (gt-alto-sign): a town street with a cemetery gate; the sign is small (about 1/20 of the frame) but legible.
  The gate reads "Cementerio General" (not a place name).
- `41 señalizacion saracay piñas …` (ec-chevrons): a small route shield with "SUR" at mid-distance, not legible at tile size.
- `Señal de tránsito inclinada.jpg` (pe-signpost, photo 2): a leaning post in a Lima street; a yellow post reads "TELF 1808".
- pe-pare-sign has only the official diagram: the Commons PARE photos from Ecuador show construction-site fences.

## Batch: batch `asia`

Sources read (2026-12-15):
- Plonk It: https://www.plonkit.net/thailand, /vietnam, /indonesia, /india, /australia (curl, server-rendered)
- Wikipedia (API extracts): https://en.wikipedia.org/wiki/Road_signs_in_Thailand, /Road_signs_in_Vietnam,
  /Road_signs_in_Indonesia, /Road_signs_in_India, /Road_signs_in_Australia, /Road_surface_marking,
  /Highway_location_marker; https://vi.wikipedia.org/wiki/Biển_báo_giao_thông_tại_Việt_Nam;
  https://th.wikipedia.org/wiki/ป้ายจราจรในประเทศไทย (sign colours only, nothing on posts)
- Vietnam standard: QCVN 41:2019/BGTVT, Điều 57 (cọc tiêu: square section ≥ 12 cm, 70 cm high, white with the top
  10 cm red), https://hethongphapluat.com/quy-chuan-ky-thuat-quoc-gia-qcvn-41-2019-bgtvt-ve-bao-hieu-duong-bo/dieu-57
  (superseded by QCVN 41:2024; coverage shows the 2019 design)
- Australia: Main Roads WA, Design of Guide Posts (AS 1742.2-2009 cl. 4.2.5.2: red delineators on the left side,
  white on the right of two-way roads), https://www.mainroads.wa.gov.au/technical-commercial/technical-library/road-traffic-engineering/roadside-items/design-of-guide-posts
- Not reachable or not found: thuvienphapluat.vn (Cloudflare challenge, not bypassed); Thai DOH guide-post and sign-post
  standard (not found online); IRC:67 text on sign-post paint (not found).

Licences and authors read from the Commons API (extmetadata). Every kept photo looked at at 500 px.

### Thailand (2026-12-15)

| item id | category | core / also | confidence | sources | photo file(s) |
|---|---|---|---|---|---|
| th-bollard | bollards | THA / IDN | M | plonkit.net/thailand ("square shaped with a pointed top … black-and-white stripes"; also Cambodia, Laos, Indonesia) | Mountain Road in Ko Pha Ngan 2.jpg |
| th-signpost | signs | THA / – | M | plonkit.net/thailand ("square and bulky … bottom painted black", unique in SE Asia) | Ko Pha Ngan, April, 2018-1.jpg |
| th-yellow-centre | markings | THA, PER, ECU, GTM / VNM, IDN | M | plonkit.net/thailand ("yellow middle lines"); en.wikipedia Road_surface_marking (Americas: yellow centre lines almost everywhere) | Ban Kao-road to Phu Nam Ron8152.JPG |

Left out:
- Square concrete poles with small holes (poles) → photo: no Commons photo shows the holes at panorama size (about 20 pole photos checked).
- Black bollard with three white reflectors (bollards) → national: Chiang Mai and Mae Hong Son only (vis material).
- Green village signs, two-part white direction signs, Garuda km markers (signs) → photo: every candidate shows legible Thai place names; also Plonk It only.
- Street-light poles with red-black bands (poles) → frequent: urban only; no photo.
- Black-on-yellow chevrons (signs) → recognisable: shared with Australia and many others.
- Red-and-white kerb paint (markings) → no Plonk It or standard source found.

Weaker photos:
- th-bollard: the posts are small in frame (two on the left, one on the right); the same frame also shows the black-footed signpost, which is fine but doubles the clue.
- No second source (DOH standard) found for the bollard or the signpost: both stay M although players rely on them.

### Vietnam (2026-12-15)

| item id | category | core / also | confidence | sources | photo file(s) |
|---|---|---|---|---|---|
| vn-bollard | bollards | VNM / – | H | plonkit.net/vietnam ("small square concrete bollard … white with a red top"); QCVN 41:2019 Điều 57 | Ninh Bình - rural road near Mua Cave Feb 2024.jpg |
| vn-warning-sign | signs | VNM / POL | H | plonkit.net/vietnam ("yellow-orange background", "red and white stripe" posts); vi.wikipedia Biển báo giao thông tại Việt Nam (warning signs: triangle, red border, yellow background) | Road going up the Son Tra Mountain.jpg; Cam Kim road.jpg |
| vn-yellow-dashes | markings | VNM / – | M | plonkit.net/vietnam ("short yellow middle dashes") | Vietnam road.jpg |

Left out:
- Guardrail reflectors red on one side, yellow on the other (barriers) → NMPZ: the reflectors are too small in a still frame; no photo.
- Holey poles, trapezoid pole tops, grey electricity boxes (poles) → photo: no Commons photo shows them clearly; holey poles also shared with Thailand's design.
- Waystones white with a red or blue top (signs) → photo: every candidate shows a legible place name (Yên Bái, Kiên Giang, Phố Lu).
- Chevrons black on yellow or white on red (signs) → Plonk It only, no road photo found.
- Red-and-white concrete barriers (barriers) → frequent: mountain roads only ("somewhat common").

Weaker photos:
- vn-yellow-dashes: a divided highway; the short dashes are clear, but the photo also shows the red-and-white signpost of vn-warning-sign.
- vn-warning-sign: the triangle design (yellow, red border) is Poland's too; the item rests on the striped post. Lead: check Poland's batch for a warning-sign item.

### Indonesia (2026-12-15)

| item id | category | core / also | confidence | sources | photo file(s) |
|---|---|---|---|---|---|
| id-bollard | bollards | IDN / – | M | plonkit.net/indonesia ("black-and-white square or circular … as well as these yellow-and-black ones, which can also have a red reflector. Other designs can also be found") | Marka Jalan Patok Pembatas Jalan Raya.jpg |
| (th-bollard) | bollards | listed in `also` | – | plonkit.net/thailand and /indonesia | – |

Left out:
- Yellow waystones angled to the road with a cut-out top (signs) → photo: the Commons candidates (Kebumen, Bali) show legible town abbreviations (KTA, DPS); the strongest Indonesian item, photo wanted.
- Centre lines white or yellow (markings) → national: mixed, yellow only recently and on national roads (en.wikipedia Road_surface_marking).
- Yellow diamond warning signs with a black border (signs) → recognisable: shared with Thailand, Australia and the Americas.
- Pole tops (poles) → national: every Plonk It pole tip is regional (vis material).

Weaker photos:
- id-bollard: road-level, but taken low from the carriageway; the rows are clear.
- Indonesia has no H item: the national standard (Permenhub 13/2014 and the bollard rules) was not readable here.

### India (2026-12-15)

| item id | category | core / also | confidence | sources | photo file(s) |
|---|---|---|---|---|---|
| in-signpost | signs | IND / – | M | plonkit.net/india ("black and white striped signposts"; also Bangladesh, Nepal, Sri Lanka) | National highways of India NH 27 (old NH 76) Rajasthan Roads March 2015 e.jpg; Go slow sign.jpg |
| in-milestone | signs | IND / – | M | en.wikipedia Highway_location_marker (India section: markers with distances, in state script or Latin); not on Plonk It | Govindpur, Odisha, India - panoramio.jpg |

Left out:
- Square concrete pole with a trident top (poles) → photo: no Commons photo shows the top clearly at road level; Plonk It also warns that regions have their own poles.
- Delineators (bollards) → no Plonk It tip; Commons "Delineators in India" has 0 files.
- Black-and-white or black-and-yellow kerb paint (markings) → no Plonk It or standard source; seen in the in-signpost photo.
- Yellow slogan boards ("Be gentle on my curves") (signs) → frequent and photo: not checked enough, English text only.
- State pole paint (Delhi, Bihar, Tamil Nadu, Kerala) → national: regional.

Weaker photos:
- in-signpost photo 2 (Go slow sign.jpg) is backlit and not a road view; photo 1 shows the posts small.
- in-milestone: the stone's colour code is from general knowledge, not from a source read; the Wikipedia section does not give the colours. Keep M until a second source (IRC:8 or NHAI) confirms. Milestone photos with legible place names (Amritsar, Srinagar) were rejected; the kept one's text is illegible.
- in-signpost: Plonk It names Bangladesh, Nepal and Sri Lanka as sharing it (not trainer countries).

### Australia (2026-12-15)

| item id | category | core / also | confidence | sources | photo file(s) |
|---|---|---|---|---|---|
| au-bollard | bollards | AUS / – | H | plonkit.net/australia ("white, with a red reflector on the front, and a grey reflector on the back"); Main Roads WA Design of Guide Posts (AS 1742.2) | Eyre Highway, South Australia (near Kimba).jpg; Emergency sign on highway.jpg |
| au-chevron | signs | AUS / – | M | plonkit.net/australia ("white on black and black on yellow chevrons"); en.wikipedia Road_signs_in_Australia names chevron signs but not their colours | Old Pacific Highway, Cowan (36647370215).jpg |
| au-speed-sign | signs | AUS / – | H | plonkit.net/australia ("black text in a red circle on a large white rectangle"); en.wikipedia Road_signs_in_Australia (speed signs with a red circle, since 1974) | Barton Highway near Murrumbateman (1).jpg |

Left out:
- All-white road lines (markings) → recognisable: France, Germany and Poland share them (en.wikipedia Road_surface_marking: Australia "in line with Germany and Switzerland").
- Give-way sign with a white border and black text (signs) → frequent: rare in a still frame.
- State bollards, poles, signposts (WA, QLD, NT, SA, TAS) → national: already in Australia's `vis` set.
- Green direction signs (signs) → photo: always carry place names.

Weaker photos:
- au-bollard photo 1 is taken through a windscreen (dashboard at the bottom; a private car, not recording meta) and the post is small; photo 2 is public domain with an unknown author and carries the English text "EMERGENCY … 83 KM AHEAD" on a sign beside the post (not a place name). Replace photo 2 if the lead reads §7 strictly.
- au-chevron: only black-on-yellow ones in the photo; white-on-black ones found only on a WA yellow post (Mundaring), which would mislead.
- au-speed-sign: the boards read "70 AHEAD" (speed-limit-ahead variant); the design is the same.

## Second pass (2026-12-16): 2–3 photos per item, families, Flickr

Owner, 2026-12-16 (spec §10): 2–3 photos per item, families of regional designs allowed, a country
with nothing recognisable in a category skipped; Flickr allowed ([photo-sources](../../../../docs/specs/photo-sources.md)).
Three batches as before; the lead's reconciliation:

- **Result:** 26 → 30 items, 38 → 67 photos. 16 items have 3 photos. New: `fr-pole-ladder` (poles, M),
  `gt-pole-paint` (poles, family, M), `br-km-sign` (signs, M; Brazil's first own item),
  `vn-red-white-barrier` (barriers, M; the first barrier item). No promotions: no second source was
  read for any M item (leads: IRC:2-1968 / IRC:79-2019 for `in-signpost`, scanned PDFs not read).
- **Lead's changes:** `pe-pare-sign` core gains BRA (Wikipedia "Stop sign" lists Brazil's "PARE");
  `pl-double-line` drops the DK19 photo it shared with `pl-bollard` (one photo, one item).
- **Flickr found little:** 1 of 29 new photos. Openverse matches titles and tags, and travel photos
  are rarely tagged "pole" or "bollard"; the finds came from Commons categories on contact sheets.
  Flickr's own search by place needs an API key, which the owner ruled out (2027-01-01).
- **Still one photo:** `de-town-sign` (every road photo shows a place name), `gt-pole-paint`,
  `th-signpost`, `vn-bollard`, `id-bollard`, `in-milestone` (sharp ones show place names), `au-bollard`.
- **Weaker photos:** `au-speed-sign` #2 (from inside a car, sign small), `gt-alto-sign` #3 (a town
  corner), `th-bollard` #2 (posts small), `vn-red-white-barrier` #1 (a close parapet).
- **Not built (no free photo):** Peru's triangular bollards and black-and-yellow guardrails,
  Ecuador's bollards and ladder poles, Guatemala's pink poles, Thai pole holes, Indian trident pole
  tops, Poland's red-reflector guardrail, Brazil's ladder poles and white kerbs, Australia's state
  bollard family.

## Second pass, batch: Europe

### France (2026-12-16, second pass)

Sources read: https://www.plonkit.net/france (ladder poles: "common in France... also common in Spain"; Ecuador's page, https://www.plonkit.net/ecuador, calls ladder poles "sometimes" seen there); https://en.wikipedia.org/wiki/Utility_pole (nothing on ladder poles). Commons has no "Concrete utility poles in France" category.

| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| fr-bollard | bollards | FRA / – | H | unchanged | 2 + Balise J1 sur glissière.JPG |
| fr-chevron | signs | FRA / – | H | unchanged | 2 + A40 balises J4.jpg |
| fr-edge-dashes | markings | FRA / – | M | unchanged (Plonk It only for "how common") | 1 + D28 St-Sulpice 1.jpg, Montée de la D 1093 ... Randan.JPG |
| fr-pole-ladder (new) | poles | FRA / ECU | M | Plonk It France and Ecuador | Flickr Zimmermann 52122414030 (road view), Power line sky.jpg (close-up) |

Left out:
- Blue plates on poles -> NMPZ (small); Commons close-ups carry French text.
- Diamond pole top and arrowhead tops -> part of the ladder-pole look; no separate photo.
- A-type guardrail, J6 trapezoid delineator, yellow D-number plates, flat signposts -> as in the first pass (recognisable / frequent / photo).
- Barriers: France has no design of its own in the category (A-type is common Europe-wide), so no barriers item.

Weaker photos:
- fr-pole-ladder has 2 photos only; Route solaire de Tourouvre 1.jpg (CC0) shows a ladder-type pole at road level but the recesses are not visible at panorama size, so it was not kept.
- Ladder poles are not exclusive to France (Spain; Ecuador "sometimes"): Spain is not a trainer country, Ecuador is listed in `also`. Photo 1 is Vaucluse.

### Germany (2026-12-16, second pass)

| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| de-bollard | bollards | DEU / – | H | unchanged | 2 + Brachbornsberg.JPG |
| de-town-sign | signs | DEU / – | H | unchanged | 1 (Ort.svg), no addition |

Left out:
- Guardrail (B-type), pole tops, sign backs, bollard regional variants (green caps, black disks, orange plates, Bavarian wood) -> as in the first pass (recognisable / national); Plonk It Germany has no nationwide barrier or pole tip.
- Wildlife-warning reflectors on posts (Commons "Wildwarn reflectors in Germany") -> no Plonk It or standard source read; also in neighbouring countries.
- White-red-white bollard variants -> national (regional paint, eastern states per Plonk It).

Weaker photos / photo: none found:
- de-town-sign: every road photo of a Zeichen 310 plate shows a legible place name (checked Kitschendorf, Donstorf, Brandhorst, Ohlenbüttel and others). Rule §7 keeps Ort.svg as the only photo. If the lead allows a distant sign whose name is small, "Brandhorst, Ortstafel (Ortsschild).jpg" is the best road view but its name is legible at 500 px.
- de-bollard photo 3: the post is small in the frame.
- German chevrons (Zeichen 625, red-orange on white) added as a photo of pl-chevron: "Rechtsweisende Richtungstafel in Kurven.JPG".

### Poland (2026-12-16, second pass)

| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| pl-bollard | bollards | POL / – | H | unchanged | 2 + Podlaskie - Sokółka - DK19 ... 02.JPG |
| pl-pole | poles | POL / (THA, VNM share holey poles) | M | Plonk It Poland only; no second source found (en.wikipedia Utility_pole has nothing; pl.wikipedia fetch failed) | 2 + Grabów Szlachecki ~20ptejxq.jpg |
| pl-warning-sign | signs | POL / VNM | H | unchanged | 1 + - panoramio (3454).jpg, Krzeszów A-24.jpg |
| pl-chevron | signs | POL, DEU / – | H | unchanged | 2 + Rechtsweisende Richtungstafel in Kurven.JPG (Germany) |
| pl-double-line | markings | POL / AUS | M | unchanged | 1 + DK19 Geniusze (same file as the bollard patch), Droga krajowa nr 92.jpg |

Left out:
- Red-reflector B-type guardrail -> photo: Commons "Guardrails in Poland" (8 files) is ceremony fences; Openverse/Flickr searches (bariera, barierki, guardrail Poland) gave nothing; the A2/A4 motorway shots in "Delineators in Poland" show the guardrail too small. Plonk It is the only source.
- Coloured pole markings, lamp mounting -> national, as in the first pass.

Weaker photos:
- pl-pole: still M. Thai and Vietnamese holey poles are similar (Plonk It: Thai poles are square with small holes; Vietnam has holey poles); Polish ones are thin with a long column of slots. Consider adding THA, VNM to `also`.
- pl-double-line photo "DK19": shows a red-banded bollard and a small road sign; fine, same country.
- Domaradz-Zawodzie z drogi 19.jpg (A-frame pole in a meadow) rejected: pole small and hard to read.

## Second pass, batch: Americas

Sources actually read: Plonk It https://www.plonkit.net/peru, /ecuador, /guatemala, /brazil; Wikipedia
https://en.wikipedia.org/wiki/Stop_sign (Brazil, Ecuador, Peru write "pare"; Mexico and Central America "alto");
https://en.wikipedia.org/wiki/Road_signs_in_Brazil and https://pt.wikipedia.org/wiki/Marco_quilom%C3%A9trico (read, nothing
on the blue kilometre plate). Photo tooling note: Openverse/Flickr search matched titles only and found no pole, bollard or
guardrail photo; the finds came from Commons categories (Roads in Guatemala/Ecuador/Brazil, Road signs in Peru/Ecuador, Road
kilometer signs in Brazil) scanned on contact sheets.

### Peru
| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| pe-signpost | signs | PER / - | H | PK-PE; MTC §2.1.5 | Carretera a Canta.jpg; Señal de tránsito inclinada.jpg; + Untitled - panoramio - Tours Centro Peru (17).jpg |
| pe-pare-sign | signs | PER, ECU (+BRA, see note) / - | M | WP Stop sign; MTC R-1 | PE road sign R-1.svg (diagram); + Construction, Metro de Quito ... (PARE) stop sign.jpg |
| pe-yellow-centre-line | markings | PER ECU GTM BRA THA / VNM IDN | H | unchanged | Road to Patulul.jpg; 14-Pan-American Highway (Peru)-nX-7.jpg; + Ama la Vida - Flickr - 20131116 162101 (11192394404).jpg |

Left out:
- Triangular red/yellow concrete bollards (PK-PE): **photo** - no Commons photo; Flickr search returned none; none visible in ~110 Peru road thumbnails.
- Black-and-yellow guardrail stripes (PK-PE): **photo** - only `Puente Callacame.jpg` (legible bridge name); one source.
- Painted pole bottoms (black or black-and-yellow): **photo / national** - `Old steel poles.jpg`, `Improved utility pole4.jpg` hint at it but are close-ups of single poles, not road views; one source.
- Black-and-white concrete km posts (PK-PE): **recognisable by text** (route code on the post), as in the first pass.

### Ecuador
| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| ec-chevrons | signs | ECU / PER, GTM | H | unchanged | 41 señalizacion saracay piñas ... .jpg; Loja, Ecuador - panoramio (17).jpg; + Suscal E40 southeast of the town seen to the northwest.jpg |
| pe-pare-sign | signs | see Peru | M | | |
| pe-yellow-centre-line | markings | see Peru | H | | + Ecuador photo above |

Left out:
- Round white bollard with two red bands / flat black bollard with red reflectors (PK-EC): **photo** - none in `Roads in Ecuador` (114 files scanned), `Road signs in Ecuador`, `Utility poles in Ecuador`; only a possible red-white post at the edge of `41 señalizacion saracay piñas`.
- Ladder poles with many notches (PK-EC): **photo** - not visible at panorama size in any scanned road photo; one source.
- Double guardrails, black-and-yellow guardrails in Guayas (PK-EC): **photo / national** (Guayas only); `Nieve en Papallacta` frames show single rails.
- Green km posts with the highway shield: **recognisable by text** ("ECUADOR" on the shield).

### Guatemala
| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| gt-alto-sign | signs | GTM / - | H | unchanged | Zona 2 San Pedro ... (1).jpg; SIECA R-1-1.svg (diagram); + Alto - doble via! Antigua Guatemala 2009.jpg |
| gt-pole-paint (new, family) | poles | GTM / - | M | PK-GT ("very commonly pink, green or both"; green poles with white plates in the south-east) | + Brito, Guatemala - panoramio.jpg |

Left out:
- Pink and pink-green poles as photos: **photo** - no pink pole found (Utility poles in Guatemala 86 files, Roads in Guatemala 100+ files, five Flickr query sets). `Unnamed Road, Guatemala - panoramio (15).jpg` shows a pole painted white above orange-red (CC BY 3.0), unconfirmed as the pink/green scheme, so not used.
- White bollards with two black stripes on road 1 (PK-GT): **national** (one road).
- "Electricista" stickers: **national** (Guatemala City).

### Brazil (first items)
| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| br-km-sign (new) | signs | BRA / - | M | PK-BR ("Blue road markers with the road number and kilometre") | + Rodovia BR-485 km 7.jpg; + Km68.jpg; + Mg184 alterosa areado.JPG |
| pe-yellow-centre-line | markings | BRA in core already | H | | Brazil spare: Lagoa a margem da SP-333 ... - panoramio.jpg |
| pe-pare-sign | signs | add BRA to core | M | WP Stop sign | |

Left out:
- Ladder poles (rectangular, ladder-like bottom; Paraguay shares) (PK-BR): **photo** - Commons `Utility poles in Brazil` (45 files + state subcats) holds none; road-view candidates are too small to show the notches.
- Yellow-on-black chevrons (PK-BR): **photo** - none in `Warning road signs in Brazil` / `Curve warning road signs in Brazil`.
- White painted kerbs (PK-BR): **photo** - the two clean road views (`Goiás - BR-080 (pavimento) (8102622878).jpg`, `Paraná (6276590838).jpg`) both show Portuguese sign text ("3ª faixa"), forbidden on a non-sign item; one source.
- Black sign backs (PK-BR, also Paraguay): **NMPZ** - seen from the back only.
- Double yellow centre line: **recognisable** - Brazil already in the shared yellow-centre-line item.
- Regional pole designs (insulators, IDs by state, round poles in the south, wooden poles): **national** (state-level; belong to a Brazil vis set).
- Railway-crossing "PARE OLHE ESCUTE" (yellow on black): **frequent** - rare.

### Brazil (2026-12-17, second pass)

Openverse (`photos:find`) was throttled for 24 h, so this pass searched Commons directly: the
107 road-survey photos of the CNT (Confederação Nacional do Transporte, 2012, Flickr account
"Agência CNT de Notícias", CC BY 2.0), titled "<State> - <road> (sinalização|geometria|pavimento)",
one to five per state, all 27 states. Read on contact sheets.

| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| br-white-kerb (new) | markings | BRA / - | H (owner, 2026-12-17) | PK-BR (white kerbs); SINAPI composition 102498 (Caixa, the federal cost reference): "pintura de meio-fio com tinta branca a base de cal (caiação)"; seen in the survey in Amazonas, Ceará, Goiás, Paraíba, Rio Grande do Norte, Tocantins | Ceará - BR-226 (geometria) (8102607631).jpg; Tocantins - BR-153 (geometria).jpg; Paraíba - BR-405 (geometria) (8102627422).jpg |
| br-km-sign | signs | BRA / - | M (unchanged) | PK-BR; Revista Oeste on the blue plate (news, not a standard); DNER-PRO 142/94 sets where the markers stand, not their design | new first two: Espírito Santo - BR-381 (sinalização) (8102608869).jpg; Pará - BR-010 (sinalização) (8102615151).jpg; kept Rodovia BR-485 km 7.jpg; dropped the close-up Km68.jpg and Mg184 alterosa areado.JPG (2–3 photos per item) |

Left out, again:
- Ladder poles: **photo** - none of the 107 survey photos shows a pole close enough to see the notches.
- Yellow-on-black chevrons: **photo** - none in the survey (curves carry yellow diamond arrows, shared by
  most of the Americas and Thailand: **recognisable** fails).
- The kerb photos show no text; the km sign's route code is the sign's design ("ES-381", "BR-010").

### Weaker photos
- pe-pare-sign Quito: PARE sign cropped at top, little road context.
- gt-alto-sign Antigua: a colonial town corner, not a road view.
- gt-pole-paint: a single photo, green only (no pink).

## Second pass, batch: Asia

### Thailand (2026-12-16, second pass)
| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| th-bollard | bollards | THA / IDN | M | https://www.plonkit.net/thailand | Mountain Road in Ko Pha Ngan 2.jpg; + Main road in Ko Lanta (2).jpg |
| th-signpost | signs | THA / - | M | https://www.plonkit.net/thailand | Ko Pha Ngan, April, 2018-1.jpg (1) |

Left out: square holey poles (photo: ~42 files of Category:Utility poles in Thailand checked at thumbnail size, holes not visible; Flickr via Openverse returned only noise); street-light poles with striped bases (urban, no photo).
Weaker photos: th-signpost has 1 photo; no Department of Highways standard found online (the Wikipedia "Road signs in Thailand" raw text has chevron and kilometre-sign galleries, nothing on posts), so both stay M.

### Vietnam (2026-12-16, second pass)
| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| vn-bollard | bollards | VNM / - | H | https://www.plonkit.net/vietnam ; QCVN 41:2024 Dieu 57 via https://hethongphapluat.com/quy-chuan-ky-thuat-quoc-gia-qcvn-41-2024-bgtvt-ve-bao-hieu-duong-bo.html (search summary: 70 cm, white, top 10 cm red) | Ninh Binh - rural road near Mua Cave Feb 2024.jpg (1 only) |
| vn-warning-sign | signs | VNM / POL | H | as before | 2, unchanged |
| vn-yellow-dashes | markings | VNM / - | M | https://www.plonkit.net/vietnam | Vietnam road.jpg; + Kha Son PB 3.jpg; + TT Huong Son PB 3.jpg |
| vn-red-white-barrier (NEW) | barriers | VNM / - | M | https://www.plonkit.net/vietnam ("Red and white striped concrete safety barriers are somewhat common on mountain roads") | + Ben Dam Road - Mui Ca Map.jpg; + Cau May, PB 1.jpg |

Left out: red/yellow guardrail reflectors (too small, NMPZ); holey poles, trapezoid pole tops (Category:Utility poles in Vietnam, 30 files, nothing clear; a regional family is possible but no photo); waystones (place names).
Weaker photos: vn-bollard still 1 photo (about 136 files of Category:Roads in Vietnam scanned, no second clear post). vn-red-white-barrier: Plonk It says "mountain roads, somewhat common", so frequency is doubtful; the Cau May photo is a close bridge parapet, not a road view; Ben Dam Road is a coast road (Vung Tau).

### Indonesia (2026-12-16, second pass)
| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| id-bollard | bollards | IDN / - | M | https://www.plonkit.net/indonesia | Marka Jalan Patok Pembatas Jalan Raya.jpg (1 only) |

Left out: pole tops, painted fences (Sulawesi), Central Sulawesi tri-colour bollard (all regional per Plonk It; Category:Utility poles in Indonesia has 15 files); no family photos found. Photo: none found; 112 files of Category:Roads in Indonesia scanned. Standard: Permenhub not located.

### India (2026-12-16, second pass)
| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| in-signpost | signs | IND / - | M | https://www.plonkit.net/india ; second source lead (not read in full): IRC:2-1968 route marker signs (scribd 146721780) and IRC:79-2019 delineators (law.resource.org irc.gov.in.079.2019.pdf) reportedly call for alternate black and white bands, lowest black; not promoted | 2, unchanged |
| in-milestone | signs | IND / - | M | https://en.wikipedia.org/wiki/Highway_location_marker | Govindpur, Odisha (1 only) |

Left out: poles (trident top; 48 files of Category:Utility poles in India, none shows tops at road level; states vary); kerb paint (no source).
Weaker photos: in-milestone: milestones are colour-coded by road class (yellow top, green, orange, blue on expressway; seen in Category:Milestones in India, 49 files) so it is really a family, but every sharp photo has a legible place name (Srinagar, Palwal, Mathura, Jajpur), so none added.

### Australia (2026-12-16, second pass)
| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| au-bollard | bollards | AUS / - | H | https://www.plonkit.net/australia ; Main Roads WA Design of Guide Posts (AS 1742.2) | 1, unchanged |
| au-chevron | signs | AUS / - | M | https://www.plonkit.net/australia | Old Pacific Highway, Cowan; + DSC 7830 (25027746341).jpg |
| au-speed-sign | signs | AUS / - | H | https://www.plonkit.net/australia ; en.wikipedia Road_signs_in_Australia | Barton Highway; + DSC 0051 (1518943342).jpg |

Left out: state bollard family, state pole family (Stobie SA, NT rusty holey poles, QLD/VIC pole tops) and guardrail end (NSW): not attempted for photos beyond the first sheets (Category:Roads in Australia 109 files, Road signs in Australia 46); Category:Stobie poles (70 files) not viewed.
Weaker photos: au-speed-sign photo 2 is shot from a car; au-chevron photo 2 is alpine. au-bollard stays at 1 photo.

## Czechia (2026-12-18)

Tests, sources and the search log: [data/czechia/RESEARCH.md](../czechia/RESEARCH.md) §8 (owner gate 2026-12-18).

| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| czsk-bollard (NEW) | bollards | CZE, SVK / - | H | https://www.plonkit.net/czechia ; cs.wikipedia "Seznam dopravních značek v Česku" (Z 11, decree 294/2015) | Neveklov, silnice 114 II.jpg; Tisem, silnice 114.jpg; Hniezdne 17 Slovakia3.jpg |
| pl-chevron | signs | + CZE | H | Plonk It; Z 3 in the same decree | unchanged (at its limit of 3) |
| czsk-pole (NEW) | poles | CZE, SVK / - | M | Plonk It only | Chrastava-Andělská Hora, silnice 592, čp. 93.jpg; Sedlčany, Vítěžská a Na Vyhlídce, sloup.jpg; Ciconia ciconia nest Hurbanovo Javorová ul 20150703.JPG |

- **Shared with Slovakia** (Plonk It, both pages): the bollard and the pole, with CZE and SVK together in each `core`;
  the ids are neutral for that reason. `look` names Germany and Poland, the look-alikes, not the owner country.
- **`de-bollard` `look` corrected:** its black band and slant are no longer unique in the trainer.
- **Author "Aktron / Wikimedia Commons":** the credit the author's own template asks for. The Commons API returns the
  template's notice instead, so `photos:recheck` will report these two as changed.
- Left out: `cz-direction-sign` (solid white arrow tip, the best tell against Slovakia): every photo has legible place names.

## Slovakia (2026-12-18; approved by the owner the same day)

Brief, tests and what was left out: `data/slovakia/RESEARCH.md` §8. Openverse was throttled, so Commons categories were read on contact
sheets: roads I/18, I/59, I/66, I/67, I/77, D1 (LM-PP), Cesta Slobody, "Pedestrian crossings in Slovakia", "Utility poles in Slovakia" (part).

| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| czsk-bollard | bollards | SVK / - | H | https://www.plonkit.net/slovakia ; https://touchit.sk/modre-cervene-kilometrovniky-vyznam/642753 | Hniezdne 17 Slovakia3.jpg; Cesta Slobody 21 Slovakia 4.jpg; D1Highway12Slovakia11.JPG |
| czsk-pole | poles | SVK / - | M | Plonk It | Ciconia ciconia nest Gabčíkovo 20220713 1.jpg; … Kolárovo 1g 20220710.jpg; … Hurbanovo Javorová ul 20150703.JPG |
| sk-crossing-sign | signs | SVK, DEU / - | H | Plonk It; the official diagrams: Slovak 325-10 and German Zeichen 350 are the same drawing | Tajovského, Banská Bystrica, budovy UMB.jpg; Aleja Slobody, Dolný Kubín, Slovakia, September 2023 03.jpg; diagram 325-10 |
| sk-street-plate | signs | SVK / - | M | Plonk It; a dozen Commons photos agree | Rybnik okr Levice.JPG; P171111 10.59 01.jpg |

- **Shared with Czechia:** `czsk-bollard` and `czsk-pole` use one item with both countries in `core`. `pl-chevron` has
  CZE but not SVK: Slovakia joins only with a second source beside Plonk It (`data/slovakia/RESEARCH.md` §8).
  `sk-street-plate`: `also` CZE (border area only, without "ulica"). `sk-crossing-sign` is not Czech.
- **Photo rule for `czsk-bollard`:** only the orange side. From the white side (`Národný park Slovenský raj. Dobšinská ľadová jaskyňa 22
  Slovakia 10.jpg`) it can't be told from Germany's post in a still.
- `de-bollard`'s text claimed the slanted black band as Germany's alone; it now names the two orange bars as the difference.
- The crossing sign was compared by official diagram, 2026-12-18. Germany's is identical, so it is in `core` (the approved brief had it in
  `also`). France (C20a) has five stripes without a belt; India no belt and words below; Poland (D-6) and Vietnam (I.423a) no thick
  stripes. Not compared: Peru, Ecuador, Guatemala, Brazil, Thailand, Indonesia, Australia.
- Weaker photos: D1Highway12Slovakia11.JPG is shot from a moving car, sideways; the crossing sign is small in the Aleja Slobody view.

## Kenya (2026-12-29; approved by the owner the same day)

Brief and what was left out: `data/kenya/RESEARCH.md` §8. Commons roads and streets of Kenya read on contact sheets.

| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| pe-yellow-centre-line | markings | KEN joins `also` | H (item) | Plonk It; Commons road photos agree | none added |
| ke-pole | poles | KEN / - | M | https://www.plonkit.net/kenya | A Port Victoria Street.jpg; A104 in Nairobi 2017.jpg |

- `ke-pole` is Learn-only: a level bar on two braces is a common design; Ghana, outside the trainer, has a similar one, and the trainer's
  other countries were not compared one by one. Compare them before promoting it.
- Wanted: the green direction sign, the white DANGER / HATARI plate (`docs/backlog.md`).

## United States (2026-12-30; approved by the owner the same day)

Brief: `data/usa/RESEARCH.md` §7. MUTCD = the Federal Highway Administration's Manual on Uniform Traffic Control Devices, 2009
edition with revisions 1 and 2 (mutcd.fhwa.dot.gov), read 2026-12-30.

| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| pe-yellow-centre-line | markings | USA joins `core` | H | Plonk It; MUTCD §3B.01 (centre lines "shall be yellow") | none added |
| ec-chevrons | signs | USA joins `also` | H (item) | Plonk It | none added |
| us-speed-limit | signs | USA / - | H | Plonk It; MUTCD §2B.13 (R2-1) | three Nevada roads, Famartin |
| us-route-shield | signs | USA / - | H | Plonk It; MUTCD §2D.11 (M1-4) | US 11 in Virginia, Famartin; US 166 and US 400, formulanone |
| us-no-passing-zone | signs | USA / - | M | Plonk It; MUTCD §2B.28 (W14-3) | official diagram only |

- `us-no-passing-zone` has two sources but no road photo, so it stays Learn-only. Searched 2026-12-30: Commons search and categories for
  "no passing zone", W14-3, pennant and no-overtaking signs; Flickr through `photos:find` "no passing zone sign". Promote it with a photo.
- Left out: the wooden pole with a grey cylinder transformer. One source, the only free photo looks up at the pole with no road in it,
  and Guatemala's, Ecuador's and Peru's poles were not compared.

## Third pass, batch: Asia (2026-12-20; approved by the owner 2026-12-29)

Goal: two H items with photos for each "Little listed yet" country (Thailand, Indonesia, India). Research by three
Sonnet agents, judged by the lead. Openverse blocked every `photos:find` query with HTTP 429 (about 24 h) after the
first 1–4; Commons search often answered `cirrussearch-too-busy`; plonkit.net is now a JavaScript page that curl
can't read (earlier quotes stand). Outcome: India gains one H item; no country leaves the list.

### India
| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| in-signpost | signs | IND / - | H (was M) | https://www.plonkit.net/india ; IRC:67-2012 cl. 8.2, https://law.resource.org/pub/in/bis/irc/irc.gov.in.067.2012.pdf (printed p. 19): "the sign posts shall be painted in 250 mm wide bands, alternately black and white. The lowest band next to the ground shall be in black" (level-crossing signs excepted) | 2, unchanged |
| in-milestone | signs | IND / - | M | as before; dome colours by road class only on news and exam-prep pages | 1, unchanged |

- `in-signpost` `look`: dropped the kerb sentence ("Kerbs and crash-barrier blocks are often painted…"): no source; IRC:35-2015
  cl. 14 asks for black-and-white or black-and-yellow stripes only on obstructions.
- Not added: "Salem Bangalore Highway in Krishnagiri district (48186333841).jpg" (CC0, road view, no text) shows banded kerbs
  and delineators but no sign post, so it would teach the wrong thing.
- Left out: kerb paint → national (obstructions only); delineators (IRC:79-2019 cl. 3.1: black bands and white reflective
  sheeting on guide posts) → recognisable (banded posts are common worldwide) and photo; trident pole tops → photo (as before).
- Milestone photos: every road-view candidate shows a legible place name (Yamuna Expressway: मथुरा, पलवल; Rampurhat–Dumka;
  Balamuri, Coorg). Sources not reachable: IRC:8-1980 and IRC:2-1968 (404 on law.resource.org), MoRTH circular 603.17
  (refuses scripts), IRC:67-2022 (scanned images).
- Searched: Flickr "kilometre stone India highway" (0), "milestone India NH road" (1); Commons Milestones in India (49, 10
  previewed), Road signs in India (~90, 9 previewed), Crash barriers in India (1), Guardrails in India (0).

### Thailand
- `th-bollard`, `th-signpost` stay M: no DOH or DRR standard for guide posts or sign posts found (Thai-language searches
  "กรมทางหลวง หลักนำทาง มาตรฐาน…", "กรมทางหลวงชนบท มาตรฐาน หลักนำทาง…"; DRR pages cover only rubber guide posts; the DOH 2018
  sign manual on yotathai.com not opened). th.wikipedia has no guide-post page.
- New lead, not added: **km post** (white square concrete post with a pyramid top, Garuda, route and km number on the
  road side), th.wikipedia https://th.wikipedia.org/wiki/หลักกิโลเมตร ("เป็นเสาปูนสี่เหลี่ยม ยอดสามเหลี่ยมหรือพีระมิด ทาสีขาว").
  No Plonk It quote readable now and no free road-view photo (Commons "Thai milestone" files are old stone markers). M once a photo exists.
- Left out: kerb paint (red-white, black-white) → recognisable (Indonesia, Vietnam too) and no source.
- Photo candidates not added: "Noen Makok - NiKhom Khao Bo Kaeo Road - panoramio.jpg" (CC BY 3.0, road view; the signpost's
  black foot is not visible at 500 px); Flickr jukkah/55678695262 (CC BY-NC 4.0, kerb paint only). Many Flickr Isan road
  photos are All Rights Reserved.
- Searched: Openverse "Thailand roadside posts rural road" (1), "หลักกิโลเมตร", "หลักนำทาง", "Thailand kilometre post road" (0);
  Flickr public feed by tags (thailand + roadside, countryroad, isan, highway, ถนน: ~100 links, 20 licence-checked, 2 free).
  Commons: no Delineators, Kilometre markers, Guide posts or Road markings category for Thailand.

### Indonesia
- `id-bollard` stays M, one photo. PM 82/2018 defines "Patok Lalu Lintas atau Delineator" without colours (search snippet;
  https://peraturan.bpk.go.id/Download/93300/PM_82_TAHUN_2018.pdf is a 16 MB scan, not read; reportedly revoked by
  Permenhub 48/2023, not read). id.wikipedia has no Patok kilometer or Patok pengarah article.
- Km stones (patok kilometer) → photo (all three candidates show legible codes: DPS/BLI/PNL, PLG/BDR, KM 48 CLN/GHL) and
  probably national (yellow, orange and white-red-black seen; colour varies by road class or region, no source).
- Searched: Openverse "patok kilometer" (1), "patok jalan", "patok pengarah", "patok km jalan raya" (0), then 429 on eight
  more; Commons Milestones in Indonesia (2 files); Kilometre posts, Delineators, Guardrails, Crash barriers in Indonesia
  do not exist; Road signs in Indonesia (87 files, 26 subcategories) not scanned.
- Next: Bina Marga manual previews (binamarga.pu.go.id/uploads/files/2034/preview_2034-1-5.pdf, /1551/preview_1551-1-5.pdf),
  Permenhub 48/2023, the road-sign subcategories, `Roads in Sumatra|Kalimantan|Sulawesi`.

### Still blocking
- Photo search: Openverse's anonymous limit.
- Standards: scanned PDFs need OCR (no `pdftotext` here); MoRTH and DOH sites refuse scripts.

## Fourth pass, batch: Asia (2026-12-29; approved by the owner the same day)

Same goal as the third pass. Three Sonnet agents gathered; the lead checked every photo below and the quoted standards.
Thailand has 3 H items, Indonesia 2 and India 2: none of the three is "Little listed yet" (Kenya, added the same day, still is).

| item id | category | core / also | confidence | sources | photos, in order |
|---|---|---|---|---|---|
| th-bollard | bollards | THA, **IDN** (was `also`) / - | M → **H** | Plonk It Thailand ("square shaped with a pointed top … black-and-white stripes", also in Indonesia) and Indonesia ("black-and-white square or circular"); Thai DOH standard drawing RS-607 (2015), sheet 80; Indonesia PM 82/2018 annex p. 34, Gambar 38 | **new** Chiang Saen - Mae Ngoen road. - panoramio - CHAMRAT CHAROENKHET (20).jpg (THA); **new** Kaligesing.jpg (IDN); Mountain Road in Ko Pha Ngan 2.jpg (THA). Out: Main road in Ko Lanta (2).jpg (three is the limit) |
| th-signpost | signs | THA / - | M → **H** | Plonk It ("usually white … bottom painted black", unique in Southeast Asia); DOH RS-101 (2015), sheet 51, note 9: the 20 cm above road level black, the rest white | **new** ทางหลวงแผ่นดินหมายเลข 101 ตอน ท่าวังผา-ปัว.jpg; Ko Pha Ngan, April, 2018-1.jpg; **new** Road out of Sa Kaeo - panoramio.jpg |
| id-bollard | bollards | IDN / - | M → **H** | Plonk It ("yellow-and-black ones, which can also have a red reflector"); PM 82/2018 annex p. 34, Gambar 39 | Marka Jalan Patok Pembatas Jalan Raya.jpg (1 only) |
| id-waystone (**new**) | signs | IDN / - | M (Learn only) | Plonk It ("usually yellow waystones that are angled towards the road, and have a cutout close to the top are unique to Indonesia"); no standard found | Sarinagen, Cipongkor, West Bandung Regency, West Java, Indonesia - panoramio.jpg; Kilometer stone of Bali 200507.jpg; Flickr baka_neko_baka/36034541642 |
| in-trident-pole (**new**) | poles | IND / IDN | **H** | Plonk It India ("The most common Indian utility pole is a concrete square pole with a trident pole top") and Indonesia (tridents in Central Java); REC tender drawings p. 13 and 18 (V cross arm plus pole-top bracket, three pin insulators) | 2019 roads and highways in Telangana India - 22.jpg (1 only) |
| in-signpost | signs | IND / - | H | as in the third pass | **new** 0 Roads and highways in Andhra Pradesh - 8.jpg; the NH 27 photo. Out: Go slow sign.jpg (backlit close-up) |
| in-milestone | signs | IND / - | M, unchanged | IRC:8-1980 cl. 6.1: domes "canary yellow … on National Highways, brilliant green … on State Highways, and white on Major District Roads"; not on Plonk It, and Wikipedia gives no colours | **new** 2019 roads and highways in Telangana India - 12.jpg; Govindpur, Odisha, India - panoramio.jpg |

Sources: DOH drawings https://data.yotathai.org/d/dt7x25.pdf (PDF p. 61, 90; a mirror, the agency's site was not used); rural roads
agree, https://data.yotathai.org/d/33vh79.pdf (p. 53, 73; not checked by the lead); PM 82/2018
https://peraturan.bpk.go.id/Download/93300/PM_82_TAHUN_2018.pdf (PDF p. 64; reportedly replaced by Permenhub 48/2023, not read, but coverage
shows these posts); IRC:8-1980 https://law.resource.org/pub/in/bis/irc/irc.gov.in.sp.008.1980.pdf; REC
https://www.recpdcl.in/assets/data/tenders/TenderDrawings.pdf (a rural-electrification tender: shows the design, not how common it is).

Town codes on the `id-waystone` photos are allowed (owner, 2026-12-29): they are part of the design, and an M item is never asked.

Text changed with the data: `th-signpost` "bottom half-metre or so" → the foot, about 20 cm; `th-bollard` names both countries' use;
`id-bollard` points to the shared black-and-white post; `in-milestone` gains the yellow and green rule.

Weaker photos: the `id-waystone` ones are close and carry three-letter town codes (DPS, PLG); its colour varies (yellow, orange,
white-red-black), so `look` rests on the shape. In Telangana 12 a town name (Jangaon) can be read at full
size, not at card size. `in-trident-pole` and `id-bollard` have one photo.

Left out:
- Indonesia's black poles with a flag band (poles) → photo: none shows the band; no second source.
- Thai km post (signs) → photo: the one road view has readable town names. Thai holey poles (poles) → photo.
- Rejected photos: Asian Highway 25 (Trans-Sumatran Highway), Serdang Bedagai, North Sumatra.jpg (approved for `id-bollard`, then taken
  out: at card size its posts can't be seen, so Practice would ask an unanswerable question); 2013 Beware of the Elephants.jpg (large Thai and English text); Amaravathi road in Penumaka.jpg (wall lettering, mixed
  pole tops); Highway-21 Loei.jpg (no black foot, possibly a Street View screenshot).

Searched: Openverse blocked after 7 queries in all (HTTP 429), so Flickr is still barely searched. Commons text search was
down; browsing categories found everything: Roads in <province or state>, Road signs in Thailand (page 1), Milestones in India,
Utility poles in India. The road series by Ms Sarah Welch (India), Firzafp (Indonesia) and CHAMRAT CHAROENKHET
(Thailand) are the best sources.

## Batch 3: M items to promote, and Kenya (2026-12-30; owner approved all, built the same day)

Three Sonnet agents looked for a second source beside Plonk It; the lead checked every source marked ✓ and every photo at tile size.

| item id | change | second source |
|---|---|---|
| fr-pole-ladder | M → **H**; `also` gains BRA | ✓ Enedis guide MOP-RES_010E (2024), p. 37, https://enedis.fr/media/4053/download: "Les supports béton ont en général des alvéoles, de 50 cm de haut" (count them to measure height). BRA: Plonk It, Brazil's common poles look like a ladder in the lower part |
| pl-pole | M → **H**; `also` gains VNM, IND | ✓ ŻN-10 drawing, a row of slots that stops short of the foot, http://eurotel.krakow.pl/slupy/slup-zelbetowy-energetyczny-zn-10-m.html (a seller); ✓ Energa-Operator standard, annex 8, §3.4.1 permits "żerdzi żelbetowych typu ŻN". Neither says how common it is: that is Plonk It. VNM and Gujarat have holey poles (Plonk It) |
| pl-double-line | M → **H**; `also` gains DEU, CZE, SVK | ✓ Dz.U. 2019 poz. 2311, annex 2, §2.2.1.6 and 2.2.1.10, https://www.gov.pl/attachment/ddbf1145-32e1-45db-8237-15caf5630c8c: the single solid line P-2a parts lanes in the same direction, the double P-4 parts opposite directions. Elsewhere one solid line is the norm and a double one is allowed: CZ TP 133 §3.2, DE StVO Z 295, SK mark 601, FR IISR part 7 (single) |
| br-km-sign | M → **H**; text corrected; photo "Pará - BR-010" out | ✓ Manual Brasileiro de Sinalização, vol. III, §5.1.5, p. 30, https://www.mobilize.org.br/midias/pesquisas/manual-brasileiro-de-sinalizacao-vol-iii-projeto.pdf (project draft): blue ground, white text, km and number required; direction, route or state optional |
| pe-pare-sign | M → **H**; new first photo | Wikipedia "Stop sign"; Brazil MBST vol. I, R-1, p. 43; Ecuador RTE INEN 004-1 §6.5.1, p. 16; Peru MTC R-1 (official diagram). No Plonk It line |
| pe-yellow-centre-line | KEN `also` → **`core`**; new first photo, "Road to Patulul" out | ✓ Kenya Road Design Manual part 5b (2009, draft), PDF p. 11 and 29, https://transport.go.ke/sites/default/files/2023-07/Part%205b%20-%20Road%20Markings.pdf: "YELLOW colour is used as demarcation between opposing traffic flows"; the edge "must be marked by a continuous white line" |
| pl-chevron | SVK joins **`core`** | ✓ Decree 30/2020, traffic devices, 705 "Smerovacia tabuľa", https://static.slov-lex.sk/pdf/prilohy/SK/ZZ/2020/30/20240331_5227691-2.pdf: red chevron on white |
| in-trident-pole | `also` gains CZE, SVK | Plonk It: concrete poles with trident tops there, the least common type |

New photos: "Untitled - panoramio - robertoadolfo (21).jpg" (CC BY-SA 3.0; whole PARE sign from the road, 2005 date stamp in the corner) and
"A2 Road passing around Mount Ololokwe in Samburu County, Northern Kenya (2023).jpg" (Ninara, CC BY 2.0; wide yellow dashes, white edges).

Text only, stay M:
- `au-chevron`: black on yellow is also the official design in Peru, Guatemala, Thailand, Indonesia, Vietnam and India, so only white on black tells
  Australia apart (Wikipedia "Road signs in Australia", D4-1), and both photos are black on yellow. H needs a white-on-black road photo.
- `vn-yellow-dashes`: drop "mostly paint longer dashes". The 2026 draft of QCVN 41 (app. G, p. 141) gives dash and gap 1/2, 2/4, 3/6 m, the same
  as Brazil's; Kenya's 3/9 and Ecuador's 3/9 have longer gaps.

Stay M, nothing to change:
- `czsk-pole`: ZSD (Slovakia) prefers concrete supports, but nothing on the round shape, the metal bars or Czechia.
- `gt-pole-paint`: no second source; the one new photo has party lettering on the pole.
- `ke-pole`: KPLC specifies round concrete poles, no drawing of the top. India, Peru and Australia have similar level bars with upright insulators, so it can't
  name Kenya reliably in one frame.
- `sk-street-plate`: decree 31/2003 sets no colours; one draft town ordinance (Hnúšťa) and one tender give the design, another town uses a blue frame.
- `vn-red-white-barrier`: QCVN 41 does not make it the general design; "somewhat common on mountain roads" fails national and frequent.
- Not looked at again: `id-waystone`, `in-milestone` (searched 2026-12-29).

`sk-crossing-sign` compared with the drawings of Thailand, Indonesia, India, Ecuador, Guatemala, Peru, Brazil and Australia: none identical (Thailand, Indonesia and
India are close: no belt, another walker). Kenya's drawing was not found. Core stays SVK, DEU.

**Kenya stays "Little listed yet"** with 1 H item. Its green trunk-road sign has an official design (part 5a §1.3.1, table 2.1: white text and border,
yellow route number), but every photo shows readable place names, and Australia's may look alike (not compared in full).

## Bangladesh (2027-01-01; items approved by the owner 2026-12-31)

Brief, tests and what was left out: `data/bangladesh/RESEARCH.md` §8 and §12.

| item id | category | core / also | confidence | sources | photos |
|---|---|---|---|---|---|
| bd-bollard (NEW) | bollards | BGD / - | H (M until 2027-01-02) | https://www.plonkit.net/bangladesh ("red-and-white concrete bollards throughout the whole country", round or square); [LGED maintenance guideline 2026-27](https://oldweb.lged.gov.bd/UploadedDocument/UnitPublication/7/2003/Maintenance%20Guideline-2026-27.pdf), drawing "Detail of guide post" | All weather Road, Kishorganj.jpg; Beautiful Nature (Nondonpur) in 2022.01.jpg |
| in-signpost | signs | BGD joins `also` | H (item) | Plonk It, India's and Bangladesh's pages; Commons photos agree | none added |

- `bd-bollard` was Learn-only at first: the national manual's delineator (B56) is white with black stripes. **H since 2027-01-02:** the guideline of the Local Government
  Engineering Department, which builds the upazila, union and village roads, draws the guide post itself: concrete, 200 mm across, 1 m above the ground, painted white
  and red in turn every 150 mm, at 1.5 m intervals on bridge approaches and sharp curves (printed page 416). So the post is the standard on local roads.
- Not added to `in-signpost`: `Road sign of union level road in Bangladesh indicating "Mosque ahead".jpg` (CC0). Photos take turns in Practice, and a
  Bengali sign would be asked with India as the right answer.
- **Bangladesh is "Little listed yet"**, with one H item since 2027-01-02.

## Street View spots (2027-01-01)

Rules: `docs/specs/street-view-links.md` §4. Opened through its pinned link and looked at on the check date.

| item id | place | imagery | checked |
|---|---|---|---|
| vn-bollard | QL48E, Nghệ An: three posts along a bend, the nearest in the middle of the frame | Mar 2026 | 2027-01-01 |
| de-town-sign | Clauen, Lower Saxony (L411): yellow entry sign by the road | Aug 2023 | 2027-01-01 |
| ec-flat-bollard (NEW) | Vía Milagro - Naranjito, Guayas: flat white post, two red reflectors on black | Nov 2025 | 2027-01-01 |
| pe-striped-guardrail (NEW) | Ctra. Fernando Belaúnde Terry, Cajamarca: silver rail with striped blocks | Oct 2025 | 2027-01-01 |
| th-holey-pole (NEW) | Bo Ta Lo, Ayutthaya: two square poles with rows of holes | Dec 2026 | 2027-01-01 |
| br-ladder-pole (NEW) | R. Rio Grande do Sul, Cascavel, Paraná: pole on a street corner | Aug 2026 | 2027-01-01 |
| bd-bollard | Road Z5208, Singra, Natore: three posts in red and white bands before a small bridge | May 2025 | 2027-01-02 |

The four items marked NEW have no photo, so they are M and Learn-only. One source each: Plonk It's page of the country
(https://www.plonkit.net/ecuador, /peru, /thailand, /brazil); the Guayas, Bolivia, Paraguay and Sri Lanka / Cambodia / Laos notes are from the same
pages. The comparisons with other trainer items are ours. Plonk It's example roads were the leads; every panorama and camera is our own choice.

**Leads and what was seen, no card:**

- Ecuador's ladder pole: C. 0, Manta (pano `xbTGz5tBK-p-4Ppp4O2dCg`, -0.970996, -80.7403295, heading 25, pitch 10, fov 35, Feb 2015): very clear, many short
  notches to the top. Plonk It says "sometimes", which fails "national and frequent", and `fr-pole-ladder` already lists Ecuador. Owner's choice.
- India's trident pole: 1 NH 167, Sidrampur, Karnataka (pano `xMlMW7ATaNjRPuLxKQXEkA`, heading 94, pitch 22, fov 20, May 2026) has a level bar, the
  Karnataka variant; `in-trident-pole` describes a V-shaped arm. Sugaon - Husenpur Rd, Uttar Pradesh has three stacked V arms.
- Indonesia: Jl. Raya Gumiwang, Central Java has the black-and-white bollards, not the yellow-banded ones of `id-bollard`.
- Australia: New England Hwy near Dundee, NSW has posts on both sides, but none close enough to show the red reflector (four points).
- Brazil: a yellow-on-black board with upward chevrons stands at -20.44148, -45.93282 (Minas Gerais), but it marks a traffic island, not a curve.
- Peru's triangular bollards: La Raya, Puno and road 5N, Cajamarca, none in view. Poland's red-reflector guardrail: Szczodrzykowo area, Greater Poland, none.
  Kenya's green sign: the A3 / B7 junction in Kitui County, none in view. Guatemala's pink poles: four points, none; Czechia's direction sign: four, none.

Google asks for a robot check when panoramas are opened fast (66 in about five minutes). About thirty, some 12 seconds apart, went without one.
