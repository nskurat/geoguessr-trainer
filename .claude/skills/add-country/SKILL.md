---
name: add-country
description: End-to-end pipeline for adding a country to this GeoGuessr map trainer — brief with the geoguessr-pro lens, outline, sourced data, copy in every language, country meta, validation, browser checks, and a PR that reports decisions and doubts. Use when a request or issue says "add <country>" (in any language), or to add a study set to an existing country.
---

# Add a country

Turn "add <country>" (in any language) into a merged-quality PR. This skill is the procedure;
`geoguessr-pro` holds the judgement (what to drill, grouping, rivers test, unit granularity) and
`ux-expert` the browser routine. A wrong fact shipped to players is worse than a smaller country:
keep the gates. India and Vietnam are the latest end-to-end examples (RESEARCH.md, copy, PR).

Run it as the `ai-sdlc` process: stage 1 (Opus) is §1–4, then a fresh-context `geoguessr-pro`
review of RESEARCH.md and the owner gate; stage 2 follows `implementation-spec` (RESEARCH.md is
the committed spec, the plan stays local in `.cache/plans/`; Opus keeps the data, sources and
wording; wiring of a few lines is inline); stage 3 is §5–6 as QA; stage 4
review; then §7.

## 0. Read first

`AGENTS.md`, `docs/backlog.md`, `types/geo.ts`, the latest country's folder (`data/vietnam/`) and
`scripts/build-outline.ts`.

## 1. Brief and study sets — gate

Write `data/<id>/RESEARCH.md` first: coverage, regional signals ranked for Street View, and a
table of the sets (every `StudySet` in `types/trainer.ts`) with enable/skip and
why, applying `geoguessr-pro`'s principles. Record there: the rivers test's answer, whether codes
follow the map's units, the grouping decision (none / Area filter only / `reg` set / both), and
the guess map: whether Google Maps draws the same units as the panoramas show (a reform means
`suc`).
Every fact that becomes data has a source and an H/M/L mark; leave out what you cannot verify.

Run §2's outline check now: the boundary source is a spec decision.

**Stop and ask on the issue** (comment, then wait) if no usable outline exists for sensible
units, a set or grouping decision is genuinely contested, or key facts cannot be verified with
the sources you can reach. Say exactly what you need.

### Delivery split — part of the gate

Decide in the brief whether the country ships as one PR or as stages, and record it in
RESEARCH.md as a "Delivery split" table (#, PR, sets, depends on, size S/M/L), as India did (§10).
Split when any of these holds:
- a set needs an **engine change or a new design** (a new cue category, a new question kind:
  India's scripts, Australia's `roadside`): its own PR, spec first;
- a set carries **its own research load** (`vis` photos and licences, `nom` counts with a second
  source, hand-drawn river courses) and the base PR is already L;
- the base alone is large: about 30+ units, or three or more sets beyond `dep` and `city`.

Stages:
1. **"Add <Country>"**: `dep`, the grouping, `city`, and every set that is cheap and settled;
   outline, flag, locator, home map, relief, copy in every language, and a **tip line for every
   deferred signal**, so players are not left without it.
2. **Follow-ups**, one set each, from `main` after stage 1 merges. They run in parallel when they
   touch different data files and copy keys; one that needs a spec or engine change goes last, its
   spec written alongside the others.

**Two countries at once** (neighbours share furniture): agree on the shared meta items' ids, and write each country's own
confidence into both briefs. The second PR to land merges `main` itself. After that merge, whoever did it, compare every
shared item's `core`, `also` and photos with both briefs: a merge can add a country that its brief left out, and no check sees it.

Each follow-up gets a backlog entry when stage 1 merges, its own owner gate only if it brings new
decisions, and the full QA for its set plus `--compare`. RESEARCH.md stays the spec for every stage:
each PR adds its section (decisions, sources) and updates the split table's status.

## 2. Outline

An `@svg-maps/<country>` package with matching ids (France), or an entry in `COUNTRIES` in
`scripts/build-outline.ts` and `npm run build:outline -- <id>` (writes `outline.json` with the
exact projection `affine`, and `riverCourses.json`; delete it if the country has no rivers).
Look before building: `npm run render:outline -- <id>`, then Read the PNG. Pitfalls:

- Ids are ISO 3166-2 suffixes; NE sometimes tags two features alike (Peru's Lima): `idOverrides`.
- NE admin-1 names can be wrong (Vietnam's VN-39 is "Đông Nam Bộ" for Đồng Nai): `nameOverrides`,
  keyed by the NE name.
- A wrong unit indistinguishable on Street View: `merge` (Peru's Callao into Lima).
- NE can attach a remote island to the wrong unit (Brazil's Fernando de Noronha sits in RN, not
  PE): point-test offshore islands with coverage too. No option moves one polygon to another
  unit: drop it (`dropEastOf` keeps a polygon if any point lies at or west of the value) with a
  tip line, or use a `unitSource`; an owner decision.
- NE's ordinary admin-1 layer gives a unit its share of a big lake (Michigan lost its shape to the Great Lakes): `cutLakes: true`
  takes the layer with lakes cut out. Small islands vanish in the outline (Key West): no dot there.
- Wrong or missing units: NE admin-1 can be off by 10+ km (Vietnam's Cần Thơ) or miss a unit
  created since. Test every unit capital by point-in-polygon (the build's `checks` cover a
  dozen). If NE is wrong, use `unitSource` (a pinned snapshot; check licence and year) and
  `dropEastOf` for remote islands; never hand-patch.
  - geoBoundaries gbOpen's licence differs per country: read `boundaryLicense` in its API, as
    OSM-derived ones are ODbL. Next try OCHA COD-AB on HDX (government data, often CC BY-IGO,
    which needs the owner's approval per dataset: `docs/licensing.md`).
  - A source without ISO codes gets its ids from `idOverrides` by name; `zipEntry` reads a zipped
    download; `minTriangleArea` tames detailed coasts (keep `outline.json` near 100–150 KB).
- GeoNames admin-1 follows today's units: after a reform, assign towns by point-in-polygon.
- Rivers: NE names can be wrong (its "Tumbes" is the Chira; Thailand's Nan is labelled "Yom"; Slovakia's "Váh" is the Orava above their confluence),
  lines can bundle rivers or run mouth → source: check each on the render, use `mouth` / `from`
  / `to`, `ne: [...]` aliases, `extraRiverLayers`, and hand-drawn `course` points where NE stops.
- A river NE seems to lack may sit under another name (the Snake is a "Columbia"): search its lines by place before drawing by hand;
  `chainNear`, `minLineDeg` and `maxPoints` in the builder pick the line, skip stubs and suit very long rivers.
- Rivers, check by distance: compute every river town's distance to its course (≤ 3 km) and its order along it; that
  finds missing heads, wrong lines and towns that stand on another arm. A river whose two arms share its name
  ("nad Orlicí") can be one course drawn down one arm, up and back down the other (Czechia's Orlice).
- `course` in `rivers.json` is appended after NE's in some countries and prepended in others (a missing head): set it in `index.ts`.
- Tiny units must stay clickable: `npm run smoke:tap -- <id>` (after a build) taps **every** unit on a phone and compares the card with
  the unit (Kenya: Kisii answered Nyamira, a fault in shared code no other check saw). Log the hard ones in the backlog.
- `checks` points need to be ~10 km inside their unit: twin towns across a border (Porto União and
  União da Vitória, Juazeiro and Petrolina) fail at the simplified outline's resolution, and so do
  coastal city centres. Move the point, with a comment, rather than loosen the outline.

## 3. Data files in `data/<id>/`

Shapes in `types/geo.ts`:
- `departments.json`: `plate` only if verified.
- `successors.json`: only after a reform; the new units as unions of whole departments (a reform
  that split units needs the finer ones as `dep`), keys that are not department codes, hues by
  adjacency; with `successorLabel` and `successorTerm` in every copy.
- `regions.json`: only with a grouping, which must partition `dep`. Without one there is no
  `regions`, no `regionTerm` and no `reg`, and the UI hides the Area filter.
- `cities.json`: 60–90 entries. Tier 1 is about 15–18, always labelled; at most two or three
  in a dense cluster (QA has cut 22 to 17 twice). Check the full view for overlaps.
  Include all unit capitals and prefer towns on covered roads.
- Only for enabled sets:
  - `phone.json`: zone hues by adjacency, checked on the Learn render in light and dark; `labelOffset` when a zone's number
    lands in another zone (an arc round a neighbour), which no check sees;
    `borderDepartements: []` when most units touch another zone (the filter would drill almost
    everything);
  - `placeNames.json`: 4–8 example towns and 2–5 `extra` towns per pattern;
  - `rivers.json`: towns from source to mouth; `lengthIsTotal` only for rivers that leave the country.

Rules for every file:
- Coordinates to ~1 km from GeoNames (CC BY 4.0: credit it), cross-checked against Natural
  Earth populated places.
- GeoNames can hold a town twice, once as a misplaced district seat (Slovakia's Komárno, 40 km off): look up each name for
  duplicates, and check every river town's distance to its river.
- `nom`: count a "known" regional name before teaching it (`names:count`; Nong is only half Isan), check that signs write it as
  GeoNames does, and check by script that every example point lies in its pattern's units (one Indonesian point was in the sea).
- A border town may be missing from GeoNames as a populated place (Kenya's Namanga has only localities, 3 and 15 km off): check its feature
  class before using a match by name, and record another source.
- Ids are stable counters (`c0`, `t0`, `n0`, `p0`, `r0`).
- Place names keep their official spelling and accents.
- `departmentLabelOffsets` for a label at its box centre that lands wrong: on an enclosed unit,
  or in open sea for a unit of scattered islands (put it on the main island).
- Every source passes `docs/licensing.md` and is listed with its licence in RESEARCH.md.

`index.ts` exports the `Country` (pattern: `data/vietnam/index.ts`; `departmentCodes: 'shown'`
only if players know the codes). Register it in `data/countries.ts` (with the static flag URL and `guide: plonkit('<page>')`, its Plonkit page checked to load)
and `scripts/validate-content.ts`. Fill `maps.json` (`docs/specs/training-maps.md` §4–5: the sources and how a map
qualifies; at most nine, the official one included) and run `npm run maps:check -- <id>`; copy author names from the API, not by eye (look-alike letters).

- **Flag:** the 4:3 SVG from [flag-icons](https://github.com/lipis/flag-icons) (MIT, notice in
  `data/FLAGS-LICENSE.md`).
  - Use the everyday civil variant; ask the owner only if that is genuinely contested.
  - Keep the SVG small.
  - Record the source, version, changes and date in RESEARCH.md.
  - Display rules: `docs/specs/flags.md`.
- **Locator and home map:** add its ISO code to `scripts/lib/countryIso.ts` and its frame to `FRAMES` in
  `scripts/build-locator.ts`, then `npm run build:locator -- <id>` and `npm run build:world`.
- **Country meta (required, own gate):** every trainer country is a unit of the world page's
  `meta` set (`docs/specs/country-meta.md`). After `build:world` (which adds it to
  `data/world/outline.json` from `countryIso.ts`): its name in every non-source
  `data/world/copy.<lang>.ts` `data.departments`, then 3–6 items (bollards, poles, signs, lines,
  barriers that recognise it in an NMPZ view) by the `country-meta` skill, with the owner gate on
  the item list. `validate:data` fails on a country missing from the world page and warns
  "little listed yet" under 2 H items with photos: neither may reach the PR unexplained.
- **Relief:** `npm run build:relief -- <id>` loads the country from the registry.
  - Order: write `index.ts` without `relief`, register it, build, then import `relief.json` /
    `relief.webp` as the other countries do.
  - One shading curve for all countries: never tune it per country.

## 4. Copy in every language of `LANGS`

`copy.<lang>.ts` holds the country name, area, subtitle and set labels.
- **Terms:** `Term.counted` for Belarusian and Russian.
- **Tips:** 2–3 actionable sentences per enabled set, quoting control labels exactly as `i18n` has them
  (look each one up in `i18n/<lang>.ts`, e.g. `ctl.area`; never translate a label yourself).
- **Phone hint, credits** (a licence requirement) and the `data` translations by id. The phone hint
  says what Learn's small `localPrefixes` labels show: only the digits after the zone, not whole codes.
- **Belarusian:**
  - use the official orthography with real і/ў and ’;
  - check non-obvious terms on skarnik.by / slounik.org / verbum.by and record them in
    `i18n/README.md`;
  - mark a term "not looked up" when it wasn't.

## 5. Validate

`npm run check` (typecheck, lint, test, `validate:data`, build; explain any `validate:data` warning). Fix data,
not the validator.

## 6. Browser check

The `ai-sdlc` QA stage: the checks, `smoke --shots` (it includes the picker in every language),
`smoke:main`, `smoke:tap -- <id>`, and the shot list through the `ux-expert` routine. For a
country the list adds Relief on (mountains where the outline says) and the smallest units tapped.

## 7. PR

Title "Add <Country>", or "<Country>: <set>" for a follow-up stage. The body has:
- the set table with a one-line reason per set;
- counts per file;
- the outline source and merges;
- what was left out and why;
- uncertain facts with their confidence;
- the screenshots checked;
- texts no native speaker has read: add them to the one list in `docs/backlog.md` (Interface languages) and link it, instead of
  repeating the caveat in every report;
- the backlog entries added, and for a split country the stages still to come.

Comment on the issue in the requester's language with a summary and the link. Merge only on the
owner's word.

Copilot and other cloud agents: environment from `.github/workflows/copilot-setup-steps.yml`,
behind a firewall. Use GitHub-mirrored dumps (GeoNames, libphonenumber, Natural Earth) or stop and
ask, and mark memory-only claims L/M. Reviews follow `review-agent-pr`.
