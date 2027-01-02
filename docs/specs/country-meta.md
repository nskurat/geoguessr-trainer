# Country meta: which country is this panorama?

**Status:** approved by the owner, 2026-12-13 (§9: decisions 1–4 as recommended); built
2026-12-15 (branch `feat/country-meta`): the engine, and 26 items across the 12 trainer countries
(`data/world/RESEARCH.md`). Roles: geoguessr-pro (what goes in), ux-expert (how it shows). To add
or extend a country's items, use the `country-meta` skill.

## 1. Why

Every set so far answers *where inside a country*: the player already knows the country. In an
NMPZ round (no move, no pan, no zoom) the first question is which country it is, from one still
view. What answers it is the furniture in the frame: the bollard on the verge, the pole by the
road, a sign's design, the colour of the lines. Each of these is the same across one country and
tells it from others. Today such signals get one tip line at most (geoguessr-pro: "nationwide
signals get a tip"), or a backlog note (Australia's bollards).

A country trainer can't drill them, because the answer would always be that country. The world
map can.

## 2. Scope (owner, 2026-12-13)

- **The trainer's countries only** for now. Each one offered on the home page gets its country
  meta, and a newly added country gets its items as part of `add-country`. Drills between
  look-alike neighbours are parked (§8).
- **The reshoot test.** An item is in scope only if it **would still be there if Google reshot the
  whole country tomorrow with one car and one camera**: it is a physical, lasting thing on or
  beside the road.
  - **In:** bollards (delineator posts), utility poles with their tags, stickers and paint bands,
    sign designs (chevrons, warning signs, direction and town signs, street-name plates),
    road markings (line colours and patterns, kerb paint), guardrails, fences and kerbs.
  - **In since 2027-01-02 (owner):** public vehicles that pass the test in [vehicle-cues](vehicle-cues.md) §2 (not built yet).
  - **Out, always:** recording meta. That covers the Google car (colour, roof rack, antenna,
    snorkel, follow car, its shadow), the camera (generation, blur, rifts, lens, colour cast),
    coverage (dates, season, trekker vs car, gaps) and watermarks. Also out: anything that
    changes within a few years (ads, election posters, shop chains).
- **NMPZ test.** The item can be seen in one still frame from the road, without moving or
  zooming. Bollards, poles, lines, guardrails and big signs pass. Plate details mostly don't
  (small and blurred): plates are later (§9).
- **Not here:** what differs *inside* a country belongs to that country's `vis` set
  ([visual-cues](visual-cues.md)). Landscape and houses stay there too.
- **Later (§9):** script, language and driving side. They matter in NMPZ but are facts rather
  than photos, and India's `scr` set ([scripts](scripts.md)) already covers in-country script.

## 3. Decisions

1. **One world page, `?country=world`, with one new set: "Country meta" (`meta`).** The
   country-agnostic engine takes a `data/world/` folder whose units are the trainer's countries
   (ISO_A3 codes), on a world map like the home page's. *Rejected:* practising on the home page
   (it is a picker; mixing in quiz chrome breaks it), and a `meta` set inside each country (the
   answer would always be that country).
2. **Built on the `vis` engine,** like `scr`: items have `core` / `also` units, linked Commons
   photos, a neutral "also" tap, and the `find` and `name` kinds. A separate set id keeps `vis`
   behaviour and progress untouched and gives its own labels. *Rejected:* adding categories to
   `vis`, which would change Indonesia's, Peru's and Australia's lists.
3. **Items are designs, not countries.** "White post, black band, red reflector" is one item.
   Its `core` lists every trainer country where it is the standard (two may share one), and its
   `also` lists where it shows up too. Each country aims for **3–6 items** across categories: the
   ones players rely on, not a catalogue.
4. **Distractors come from the same category only.** In "Country → photo", all four tiles are
   bollards, or all four are poles. Mixing in a sugar-cane field makes the answer obvious, as
   Australia's `vis` tiles show today. A category with fewer than 4 items across the trainer's
   countries is left out of `name`, but still asked in `find`.
5. **All the trainer's countries in the first data pass,** as far as Commons allows. Photos are
   rich for Europe (delineators: Poland 61 files, Germany 35, France via its `J6` sign category;
   utility poles: Poland 168) and thinner elsewhere (utility poles: Thailand 42, Peru 31,
   Indonesia 15; delineators: India 0), per the API count on 2026-12-13. A country with fewer than
   2 H items with photos is on the map but noted in the card as "Little listed yet".
   *Rejected:* a three-country European pilot, because "which country?" with three choices
   teaches little.

## 4. Learn (ux-expert)

- **Way in:** on the home page, one wide card between the world map and the country list:
  "Country meta". Its line: "Bollards, poles, signs and road lines: recognise each country from
  one look. Learn them on the map, then drill." The header's country picker lists "Country meta"
  first, in its own group. The world page's header has no flag or locator plate and no guide
  link. *Rejected:* a toggle that turns the home map into the meta map, which would take the
  picker's one job away.
- **The map:** the world, with the trainer's countries lit and pinned as on the home page, so
  Guatemala and Ecuador stay findable. The other land is muted and not clickable. Zoom and pan
  work as on any map. No Area filter, and no Relief button.
- **Side column:** a category control (Segmented, or a select when there are more than 4
  categories at 390 px), offering only the categories that have items. Under it, the category's
  items in a **two-column grid of 4:3 photo tiles**, each captioned with its core countries. This
  grid is the comparison view: each country's bollard side by side. *Rejected:* `vis` name
  chips, because a name like "Polish bollard" teaches nothing without the picture.
- **Picking a tile:** the map fills the core countries and hatches the "also" countries, as in
  `vis`. The card under the map has the photo(s) and the credit, "What to look for", country chips
  for "Standard in" and "Also seen in", and the other countries' items in the same category as
  small thumbnails that select on click.
- **Tapping a country** (or hovering, with a mouse) shows its items in the selected category
  first, then "+N in other categories". On touch, the card lists "Meta here" for that country,
  grouped by category: a country's whole profile at a glance. Two views of one dataset: by
  category (the grid) and by country (the map).
- The legend and the image states (reserved frame, alt text while loading, Retry, no referrer)
  are as in `vis` §3.

## 5. Practice (ux-expert + geoguessr-pro)

Items are the H items (`meta|<id>`). Practice needs at least 4.

| Kind | Prompt | Answer |
|---|---|---|
| `find` "Photo → country" | The category, the photo, "Which country?" | A core country is right; an "also" country is neutral, as in `vis`. **Wrong:** the clicked country flashes, and the feedback shows *its* item in the same category beside the prompt's photo ("Poland's bollard looks like this"), or "No bollard listed for X". Comparing the two is the lesson. Three misses reveal. |
| `name` "Country → photo" | One country lit and ringed, "Which bollard is this country's?", 4 same-category tiles (keys 1–4), in a row under the map ([visual-cues](visual-cues.md) §4) | Distractors: §3.4. Captions after the answer. |

- **The prompt photo is the road view:** each item's first photo shows the object from the road,
  in context, as a panorama frame would. A close-up, when there is one, is the second photo,
  shown in Learn and after the answer.
- **Category filter:** a "Category" select in the control bar ("All", then each category),
  saved as a new settings field `cat`. Drilling "bollards only" is how players actually study.
  The control bar order is Learn/Practice · kind · Category · Round; check the wrapping at 390 px.
- **Keyboard and screen readers:** every trainer country is focusable on the map in name order,
  and Enter answers. Feedback goes to the live region. Outcome is never shown by colour alone.
- **Phones:** as `vis` §4. In `find` the photo sits beside the text. In wrong-answer feedback the
  two photos sit side by side, each at least 140 px wide. Small countries rely on the pin's hit
  area and the tap-to-zoom.

## 6. Engine (summary for the plan)

- `StudySet` gains `'meta'`; `Country.meta?: MetaItem[]`, where `MetaItem` is the `Cue` shape with
  `category: MetaCategory` and no `anchor`. `MetaCategory = 'bollards' | 'poles' | 'signs' |
  'markings' | 'barriers'` (`'plates'` when §9.3 says so). Translations go in
  `CountryCopy.data.meta[id]`.
- The registry entry gets `kind: 'world'` and no `flag` or `guide`. Home shows it as the card
  (§4), not as a country.
- `data/world/`: `index.ts`, `meta.json`, `copy.<lang>.ts`, `outline.json` and `RESEARCH.md` (one
  section per country). Its departments are the trainer's countries
  (`departmentCodes: 'hidden'`), with no regions and `sets: ['meta']`. Cities, phone, endings and
  rivers are empty.
- The outline is drawn from Natural Earth in Equal Earth, like `world.json`, with the other land
  as background and a pin per country. The script reads the country list from
  `scripts/lib/countryIso.ts`, so a new country joins with `build:world`. `meta` has no dots, so
  the per-country affine projection is never used for it.
- `validate:data` runs the `vis` checks plus one more: every code is a trainer country in the
  outline. It also warns for a trainer country with fewer than 2 H items.
- Storage: `geotrainer_world_*`, progress keys `meta|<id>`. No new colour token.

### 6.1 Build details (decided while planning, 2026-12-15)

1. **One `cat` setting** serves Learn's category control and Practice's Category select. Learn's
   control lists only categories with items (no "All"); with `cat` = all, Learn shows the selected
   item's category, else the first. *Rejected:* two settings, which would drift apart.
2. **Picking a tile doesn't zoom the map:** the world stays framed, so the comparison across
   continents stays in view (the pins keep small countries findable).
3. **Country names are translated** on the world page: `DataText.departments[code]` holds them,
   as for any exonym (AGENTS.md: place names never, country names yes).
4. **Title:** "<Country meta> on the world map" (`app.worldH1`), no plate, no guide link.
5. **Sign diagrams** carry `diagram: true` on the photo and show the "Sign design" caption.
6. **Wrong `find` tap:** "Not there: that's X. Compare:" with X's first core item of the
   category beside the prompt photo; none listed: "Nothing is listed for it in <category>".
7. **Hover tip:** the country's items in the current category first (up to 3), then
   "+N in other categories".
8. **Map:** the outline carries the other land as `background` (muted, not hit) and a pin per
   country (`pins`); the pins are the keyboard stops, in name order, and Enter acts as a tap.
9. The world page counts as "last opened": the home card shows "Continue" on it.
10. **Practice feedback is a live region** (`role="status"`), for every set, as §5 asks.
11. **The world page's units come from `scripts/lib/countryIso.ts`:** `build:world` writes them
    (English names from Natural Earth) and `validate:data` fails on a trainer country that is
    missing there or lacks a translated name; under 2 H items with photos it warns "little listed
    yet". This is how a new country can't skip its meta (`add-country` §3).
12. **The prompt photo's author shows after the answer** (owner, 2026-12-15), in every set: a
    Polish name under Poland's bollard gave the country away. Before the answer the credit reads
    "Photo: author shown after the answer · licence · Wikimedia Commons" (`docs/licensing.md`).

## 7. Rules a later change must keep

- The reshoot test and the NMPZ test (§2). No recording meta, whatever a guide says is
  "reliable".
- National, or a family (§10): a design that splits a country goes to that country's `vis`,
  unless its variants together still tell the country apart from the other trainer countries.
- Photos are linked from Commons or Flickr ([photo-sources](photo-sources.md), `docs/licensing.md`)
  and are never our drawings. An H item has 2–3 photos where free photos allow (§10). A photo
  must not give the country away by text: no legible place names, no plate country codes (the EU
  strip), and no sign text in the local language for a non-sign item.
- An item may carry a Street View spot, shown on its Learn card only; without a photo it is M
  ([street-view-links](street-view-links.md)). The text rule above is for photos, not spots.
- `look` is in our own words and says what makes the design recognisable. H needs two sources
  (Plonk It plus a national standard or Wikipedia); M is Learn-only.
- Same-category distractors (§3.4).

## 8. Parked: look-alike groups (for when the trainer has more countries)

An idea from 2026-12-13, kept for later by the owner: drills between neighbours players confuse
(Poland or Czechia, Thailand or Cambodia, Peru or Bolivia), one region at a time.

- **Groups** of 3–8 confusable neighbours with official coverage become the world page's Areas,
  zooming the map. They would include neighbours without a trainer of their own. At 110m Central
  Europe is a few pixels wide on the home map, so the groups are also what makes such a map
  usable.
- An item counts only if it **differs within its group**; a design shared by the whole group is
  not one. The card's thumbnails become "Look-alikes", and distractors come from the group
  first.
- **First candidate:** Central Europe (Germany, Poland, Czechia, Slovakia, Austria, Switzerland,
  Hungary). Commons holds delineators for Austria (12 files) but almost none for Czechia (1).
  Then Western Europe, the Andes, and mainland South-East Asia.
- **Revisit when** the trainer has look-alike neighbours of its own, or players ask for
  them. The data contract (§6) needs no change: groups are `regions` in `data/world/`.

## 9. Owner decisions (approved as recommended, 2026-12-13)

1. **Official road-sign diagrams** (Commons SVGs, mostly public domain as official works) as the
   picture for `signs` items, labelled "Sign design", with a road photo preferred when one exists.
   They show the real design, not our drawing. **Approved.**
2. **Names:** en "Country meta", be "Мета краін", ru "Мета стран". GeoGuessr players say
   "meta" in every language. **Approved.**
3. **Plates later.** In NMPZ they are small and blurred, and most free plate photos show the
   country code. **Approved: later.**
4. **Later, not now** (approved): script and language, driving side and the side of the road posts stand on,
   as fact lines on the country card; a "This country's meta" link from each trainer page to the
   world page with its country selected; look-alike groups (§8).

## 10. More photos, and families of designs (owner, 2026-12-16)

1. **2–3 photos per item.** One photo teaches that photo, not the design: each item aims for
   2–3 photos from different roads, light and distances (an H item with only one is noted in
   RESEARCH.md). Learn shows them all; Practice's "Photo → country" shows a different one each
   time the item is asked (`seq` modulo the count), and "Country → photo" tiles rotate the same
   way. The schema allows up to 3. *Rejected:* one photo per item (the first pass).
2. **Families of designs.** "If a country doesn't have a dedicated style of bollards or poles,
   it's fine to skip it or show those different ones." An item may be a **family**: a country's
   several regional designs of one thing (Australia's state bollards, India's state pole paint),
   one photo per main variant, when together they still name the country among the trainer's
   countries. Its `look` says it varies and how; `core` is that country. A country with nothing
   recognisable in a category simply has no item there. Its regional detail stays in its `vis`
   set as well. *Replaces:* "national only" in §7 for families.
3. **Flickr as a second source** for both ([photo-sources](photo-sources.md)).

