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
- **Little listed yet** (< 2 H items with photos): Thailand (1), Indonesia (0), India (0), Brazil (1). Their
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
