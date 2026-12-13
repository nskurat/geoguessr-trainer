---
name: country-meta
description: Research and build a trainer country's items for the world page's "Country meta" set (`meta`) in this GeoGuessr map trainer — nationwide roadside furniture that recognises the country in an NMPZ still view (bollards, utility poles and their tags and stickers, sign designs, road markings, guardrails and fences), never recording meta (car, camera, coverage). Covers the reshoot and NMPZ tests, the country brief, Commons photos and leak checks, meta.json and its translations, validation and QA. Use when asked to add country meta, bollards, poles or signs that identify a country, when adding a new country to the trainer, or to recheck meta photos.
---

# Country meta for a trainer country

The design (scope, data, Learn and Practice) is `docs/specs/country-meta.md`. This skill is the
procedure. `geoguessr-pro` judges what is worth drilling; `ux-expert` owns how it shows. Photo
search and licence checks are shared with `visual-cues` (its §2): read that too. Look-alike groups
of neighbours are parked (spec §8): don't build them unless the owner revives them.

**Before you start:** the `meta` engine (spec §6) must exist (`'meta'` in `types/trainer.ts`,
`data/world/`). If it doesn't, stop after step 1 and hand the brief to the `ai-sdlc` process:
the engine is a full-process job. One country's items on a built engine take the light path:
brief in `data/world/RESEARCH.md`, owner gate, then data inline. A new country (`add-country`)
does this as one of its steps.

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
   - **NMPZ:** it is visible in one still frame from the road, without moving or zooming.
   - **National:** it is the standard, or dominant, across most of the country's coverage. A
     regional design goes to the country's `vis` instead, or to a tip.
   - **Recognisable:** players use it to name the country, so it is not a design that half the
     world shares (a plain white post). If another trainer country has the same design, add that
     country to `core` or `also` and make it one item.
   - **Frequent:** it is seen in most rounds there (rural bollards, poles), not a rare object.
   - **Stable:** it lasts for years. If a redesign is rolling out, keep the design coverage
     shows and say so in `look`, dated.
   - **Photo:** a free Commons photo exists (§2).
3. **Pick 3–6 items,** the ones a player would check first in a still frame, ranked by
   frequency × sharpness. Fewer than 2 H items with photos: the country stays on the map with
   "Little listed yet", and a backlog entry records what is missing.
4. In `data/world/RESEARCH.md`, a section "<Country> (<date>)": a table of item, category,
   `core` / `also` (ISO_A3), confidence, sources and photo file. **H needs two sources** (Plonk It
   plus a national standard or Wikipedia); Plonk It alone is M, Learn-only. List what was left
   out and why: which test it failed.
5. **Owner gate:** the item list, the weaker photos, and any new category or licence question.

## 2. Photos

- **Commons categories that exist** (API check, 2026-12-13), by `<country>`:
  `Delineators in <country>` (all under `Delineators by country`; France's are under
  `J6 (road sign, France)`), `Utility poles in <country>`, `Crash barriers in <country>` /
  `Guardrails in <country>`, `Road markings in <country>`, `Road signs in <country>`,
  `Diagrams of road signs of <country>` (official SVGs), plus file search (`srnamespace=6`) for
  the rest. Count first: `action=query&prop=categoryinfo&titles=Category:A|Category:B`.
- **Licence:** read it from the API only (`visual-cues` §2, the same allowed list). For official
  sign SVGs the licence is usually a PD template for official works: record it as given.
- **Look at every photo** at 500 px (`Special:FilePath/<file>?width=500` into the scratchpad,
  then Read it):
  - **the first photo is the road view:** the object seen from the road, in context, about as
    big as in a panorama frame. A close-up can be the second photo;
  - **no text gives the country away:** no place names, no plate country strip (`PL`, `D`, `F`),
    no local-language words on a non-sign item;
  - for a sign item, the language is part of the design; a place name on it is not allowed.
- One or two photos per item. `alt` describes the object neutrally and never names the country.
- Make a contact sheet of each category across the trainer's countries, side by side, in `.cache/`
  for the owner. If two countries' photos can't be told apart at tile size, the `look` text has to
  say how, or the item is not H.

## 3. Data and copy

- `data/world/meta.json` per the spec (§6). Ids are stable and kebab-case
  (`pl-bollard`, `th-pole-bands`); they are progress keys `meta|<id>`. `core` is non-empty and
  disjoint from `also`. `look` says, in our own words, what makes it recognisable.
- A new trainer country joins the world map through `scripts/lib/countryIso.ts` and
  `build:world` (`add-country` already does this).
- Every `copy.<lang>.ts` in `data/world/`: `data.meta[id] = { name, look, alt }` in be and ru, and
  the footer line "Photos: Wikimedia Commons, credited beside each photo". Keep the Natural Earth
  credit. Belarusian and Russian wording stays with Opus; record new terms (bollard, delineator,
  guardrail…) in `i18n/README.md`.
- If the country's own tips describe these signals, leave a short pointer to Country meta in
  their place, once its items are built.

## 4. Check

- `npm run validate:data`, `typecheck`, `lint`, `test`, `build`; `smoke -- world --shots`.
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
test, photo licence counts, the weaker photos, and owner questions. Backlog: photos still wanted,
and M items to promote once a second source confirms them.

## Recheck

As in `visual-cues` ("Recheck or replace photos"), for every `file` in `meta.json`. Also check
for redesigns: a country changing its bollard or sign standard turns an H item into a dated
note, and both designs may need to coexist for years.
