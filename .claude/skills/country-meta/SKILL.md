---
name: country-meta
description: Research and build a trainer country's items for the world page's Country meta set (`meta`) — nationwide roadside furniture that names the country in an NMPZ still (bollards, poles, signs, markings, barriers), never car or camera meta. Covers the tests, the brief, Commons and Flickr photos and leak checks, meta.json and translations, validation and QA. Use when adding country meta or a new country, or rechecking meta photos.
---

# Country meta for a trainer country

The design (scope, data, Learn and Practice) is `docs/specs/country-meta.md`. This skill is the
procedure. `geoguessr-pro` judges what is worth drilling; `ux-expert` owns how it shows. Photo
search and licence checks are shared with `visual-cues` (its §2): read that too. Look-alike groups
of neighbours are parked (spec §8): don't build them unless the owner revives them.

**Before you start:** the `meta` engine is built (2026-12-15). One country's items take the light
path: brief in `data/world/RESEARCH.md`, owner gate, then data inline. A new country
(`add-country` §3, "Country meta") does this as a required step, after `build:world` has put it on
the world page and its name is in every `data/world/copy.<lang>.ts` `data.departments`.

## 1. The country brief (Opus, gate)

1. **Candidates per category** (`bollards`, `poles`, `signs`, `markings`, `barriers`): what the
   country's version looks like, and which other trainer countries share it. Research as in
   `geoguessr-pro` ("Before advising"): Plonk It's country page lists the identifiers players
   use. Read the national standard where one exists: road-sign regulations (often on Wikipedia as
   "Road signs in X") and delineator standards.
2. **The tests.** Every item must pass all of these:
   - **Reshoot:** it would survive a reshoot of the whole country by one car and one camera.
     Strike anything about the Google car, camera generation, blur, rifts, coverage dates,
     season, trekker, follow car or watermark, even when a guide calls it reliable. Strike
     what changes within a few years (ads, posters, chains).
     Public vehicles on the road (rickshaws, taxis, buses) may pass: test in `docs/specs/vehicle-cues.md` §2.
   - **NMPZ:** it is visible in one still frame from the road, without moving or zooming.
   - **National, or a family:** it is the standard, or dominant, across most of the country's
     coverage. Or it is a **family** (spec §10.2): the country's 2–3 regional designs of one thing,
     one photo each, that together still name the country among the trainer's; `look` says how it
     varies. A country with nothing recognisable in a category gets no item there.
   - **Recognisable:** players use it to name the country, so it is not a design that half the
     world shares (a plain white post). If another trainer country has the same design, add that
     country to `core` or `also` and make it one item. For a sign, put the official diagrams of the trainer countries side by
     side: the same drawing means `core` (Slovakia's and Germany's crossing signs), even when a guide says "similar".
   - **Frequent:** it is seen in most rounds there (rural bollards, poles), not a rare object.
   - **Stable:** it lasts for years. If a redesign is rolling out, keep the design coverage
     shows and say so in `look`, dated.
   - **Photo:** a free Commons or Flickr photo exists (§2).
3. **Pick 3–6 items,** the ones a player would check first in a still frame, ranked by
   frequency × sharpness. Fewer than 2 H items with photos: the country stays on the map with
   "Little listed yet", and a backlog entry records what is missing.
4. In `data/world/RESEARCH.md`, a section "<Country> (<date>)": a table of item, category,
   `core` / `also` (ISO_A3), confidence, sources and photo file. **H needs two sources** (Plonk It
   plus a national standard or Wikipedia); Plonk It alone is M, Learn-only. List what was left
   out and why: which test it failed.
5. **Owner gate:** the item list, the weaker photos, and any new category or licence question.

## 2. Photos

- **Read the search log first.** RESEARCH.md's "Left out" and "Photos wanted" lines record what an
  earlier pass searched for and didn't find (queries and where). Don't repeat those searches unless
  a new source is available (a new host, an API key, a new Commons category); add yours there.
- **Search first with the script:** `npm run photos:find -- "<query>" [--source flickr|wikimedia]`
  searches Flickr and Commons (Openverse, allowed licences only) and writes a numbered contact
  sheet to `.cache/find/`; Read the sheet, not the pages. Flickr matches titles and tags: use
  local-language words and places ("Leitpfosten", "poste de luz", "tiang listrik"). About 8
  queries per item, then record "photo: none found" ([photo-sources](../../../docs/specs/photo-sources.md)).
- **When Openverse throttles** (anonymous use: 20 a page, then a block of up to 24 h, seen
  2026-12-17), browse categories (next point), or search Commons directly: `list=search&srnamespace=6` with `intitle:"…"`, one
  request every few seconds (a burst gets HTTP 429), then a contact sheet of
  `Special:FilePath/<file>?width=500` thumbnails. Road-survey imports are the best road views:
  Brazil's CNT survey ("<State> - <road> (sinalização|geometria|pavimento)", CC BY 2.0, every state).
- **Browse Commons by category, not by search** (2026-12-29: search was down, categories gave every new photo):
  `npm run photos:find -- --category "Road signs in <country>" [--offset 20]` lists the subcategories and a contact sheet of 20 files.
  Try `Roads in <province or state>`, then the rest of a good photographer's road series.
  Agents share one Openverse quota: about 7 queries in all, then a 24 h block.
- **Judge a photo at tile size** (`photos:contact`): if the object vanishes there, an H item's question can't be answered.
- **Standards decide H.** Look for the road agency's drawings and annexes, not only its sign manual; read PDFs, scans
  included, with `npm run pdf:text -- <file> [first] [last] [languages]` (`th-TH,en-US`; macOS), and a drawing with its `--png`, then Read it. For poles, the grid operator's field
  guides and the makers' drawings do the same job (2026-12-30: France, Poland). A standard also corrects `look`: compare its numbers and
  options with what the text claims about other countries.
- **Commons categories that exist** (API check, 2026-12-13), by `<country>`:
  `Delineators in <country>` (all under `Delineators by country`; France's are under
  `J6 (road sign, France)`), `Utility poles in <country>`, `Crash barriers in <country>` /
  `Guardrails in <country>`, `Road markings in <country>`, `Road signs in <country>`,
  `Diagrams of road signs of <country>` (official SVGs), plus file search (`srnamespace=6`) for
  the rest. Count first: `action=query&prop=categoryinfo&titles=Category:A|Category:B`.
- **Licence and preview: `npm run photo -- "<File>" "<Flickr page>" […]`** prints the paste-ready
  entry (author and licence from the Commons API or Flickr's oEmbed, licence checked against
  `visual-cues` §2) and saves the 500 px preview
  in `.cache/photos/`. For official sign SVGs the licence is usually a PD template for official
  works: record it as given, and add `"diagram": true`.
- **Look at every photo** at 500 px (the preview the script saved: Read it):
  - **the first photo is the road view:** the object seen from the road, in context, about as
    big as in a panorama frame. A close-up can be the second photo;
  - **no text gives the country away:** no place names, no plate country strip (`PL`, `D`, `F`),
    no local-language words on a non-sign item;
  - a two-sided object shows its telling side (a Slovak bollard from the back passes for a German one);
  - for a sign item, the language is part of the design; a place name on it is not allowed.
- **2–3 photos per item** (spec §10.1): different roads, light and distances; Practice shows them in
  turn, with the `core` countries as the answer: never add a photo from an `also` country.
  Fewer only when no other free photo exists (say so in RESEARCH.md). `alt` describes the
  object neutrally and never names the country.
- Make a contact sheet of each category across the trainer's countries, side by side:
  `npm run photos:contact -- world <category>` (in `.cache/contact/`) for the owner. If two countries' photos can't be told apart at tile size, the `look` text has to
  say how, or the item is not H.

## 3. Data and copy

- `data/world/meta.json` per the spec (§6). Ids are stable and kebab-case
  (`pl-bollard`, `th-pole-bands`); they are progress keys `meta|<id>`. `core` is non-empty and
  disjoint from `also`. `look` says, in our own words, what makes it recognisable.
- A new trainer country joins the world map through `scripts/lib/countryIso.ts` and
  `build:world` (`add-country` already does this).
- Every `copy.<lang>.ts` in `data/world/`: `data.meta[id] = { name, look, alt }` in be and ru, and
  no photo line of its own (the trainer adds `credits.photos` for the `meta` set). Keep the Natural Earth
  credit. Belarusian and Russian wording stays with Opus; record new terms (bollard, delineator,
  guardrail…) in `i18n/README.md`.
- If the country's own tips describe these signals, leave a short pointer to Country meta in
  their place, once its items are built.

## 4. Check

- `npm run check` (typecheck, lint, test, `validate:data`, build); `smoke -- world --shots`.
- Screens to look at:
  - the category grid of the fullest category;
  - a country's card with all its items;
  - wrong-answer feedback with two photos, at 390 px;
  - `name` with 4 same-category tiles;
  - Guatemala or Ecuador tapped on a phone;
  - the Category select and the bar wrapping at 390 px;
  - dark theme and the longest language.
- Play ten `find` questions yourself. A question you can answer only from something other than
  the item (text, landscape, a landmark) means the photo needs replacing.

## 5. PR

Body: the country (or countries), the item table (category, core, confidence), what failed which
test, photo licence counts, the weaker photos, and owner questions. **Don't count by hand:**
`npm run photos:summary -- world` prints the item table, photo counts, one-photo items, licence
and host counts, and the items with an NC photo, as Markdown. Backlog: photos still wanted,
and M items to promote once a second source confirms them.

## Recheck

`npm run photos:recheck -- world`, then as in `visual-cues` ("Recheck or replace photos"). Also check
for redesigns: a country changing its bollard or sign standard turns an H item into a dated
note, and both designs may need to coexist for years.

## A guide's words against its picture

Before writing an item from a guide's phrase, look at its picture: Kenya's "L shaped crossbar" is a level steel bar with an L profile, not
a bar set to one side. Then check that the photo you link shows that same feature. The guide's picture is never copied.
