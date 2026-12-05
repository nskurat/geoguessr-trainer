---
name: add-country
description: End-to-end pipeline for adding a country to this GeoGuessr map trainer — country brief with the geoguessr-pro lens, outline, sourced data files, interface copy in every language, validation, browser checks with the ux-expert routine, and a PR that reports decisions and doubts. Use when an issue or request says "add <country>" (in any language), or when extending an existing country with a new study set.
---

# Add a country

Turn "add <country>" (in any language) into a merged-quality PR. This skill is the procedure;
`geoguessr-pro` holds the judgement (what to drill, grouping, rivers test, unit granularity) and
`ux-expert` the browser routine. A wrong fact shipped to players is worse than a smaller country:
keep the gates. Thailand and Vietnam are the latest end-to-end examples (RESEARCH.md, copy, PR).

Run it as the `ai-sdlc` process: stage 1 (Opus) is §1–4, then a fresh-context `geoguessr-pro`
review of RESEARCH.md and the owner gate; stage 2 follows `implementation-spec` (Opus keeps
the data, sources and wording; wiring of a few lines is inline); stage 3 is §5–6 as QA; stage 4
review; then §7.

## 0. Read first

`AGENTS.md`, `docs/backlog.md`, `types/geo.ts`, the latest country's folder (`data/vietnam/`) and
`scripts/build-outline.ts`.

## 1. Brief and study sets — gate

Write `data/<id>/RESEARCH.md` first: coverage, regional signals ranked for Street View, and a
table of the sets (`reg`, `dep`, `suc`, `city`, `riv`, `tel`, `nom`, `road`) with enable/skip and
why, applying `geoguessr-pro`'s principles. Record there: the rivers test's answer, whether codes
follow the map's units, the grouping decision (none / Area filter only / `reg` set / both), and
the guess map: whether Google Maps draws the same units as the panoramas show (a reform means
`suc`).
Every fact that becomes data has a source and an H/M/L mark; leave out what you cannot verify.

Run §2's outline check now: the boundary source is a spec decision.

**Stop and ask on the issue** (comment, then wait) if no usable outline exists for sensible
units, a set or grouping decision is genuinely contested, or key facts cannot be verified with
the sources you can reach. Say exactly what you need.

## 2. Outline

An `@svg-maps/<country>` package with matching ids (France), or an entry in `COUNTRIES` in
`scripts/build-outline.ts` and `npm run build:outline -- <id>` (writes `outline.json` with the
exact projection `affine`, and `riverCourses.json`; delete it if the country has no rivers).
Look before building: `npm run render:outline -- <id>`, then Read the PNG. Pitfalls:

- Ids are ISO 3166-2 suffixes; NE sometimes tags two features alike (Peru's Lima): `idOverrides`.
- A wrong unit indistinguishable on Street View: `merge` (Peru's Callao into Lima).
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
- Rivers: NE names can be wrong (its "Tumbes" is the Chira; Thailand's Nan is labelled "Yom"),
  lines can bundle rivers or run mouth → source: check each on the render, use `mouth` / `from`
  / `to`, `ne: [...]` aliases, `extraRiverLayers`, and hand-drawn `course` points where NE stops.
- Tiny units must stay clickable; log the hard ones in the backlog.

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
  - `phone.json`;
  - `placeNames.json`: 4–8 example towns and 2–5 `extra` towns per pattern;
  - `rivers.json`: towns from source to mouth; `lengthIsTotal` only for rivers that leave the country.

Rules for every file:
- Coordinates to ~1 km from GeoNames (CC BY 4.0: credit it), cross-checked against Natural
  Earth populated places.
- Ids are stable counters (`c0`, `t0`, `n0`, `p0`, `r0`).
- Place names keep their official spelling and accents.
- `departmentLabelOffsets` for a label at its box centre that lands wrong: on an enclosed unit,
  or in open sea for a unit of scattered islands (put it on the main island).
- Every source passes `docs/licensing.md` and is listed with its licence in RESEARCH.md.

`index.ts` exports the `Country` (pattern: `data/vietnam/index.ts`; `departmentCodes: 'shown'`
only if players know the codes). Register it in `data/countries.ts` (with the static flag URL)
and `scripts/validate-content.ts`.

- **Flag:** the 4:3 SVG from [flag-icons](https://github.com/lipis/flag-icons) (MIT, notice in
  `data/FLAGS-LICENSE.md`).
  - Use the everyday civil variant; ask the owner only if that is genuinely contested.
  - Keep the SVG small.
  - Record the source, version, changes and date in RESEARCH.md.
  - Display rules: `docs/specs/flags.md`.
- **Locator:** add the country to `FRAMES` in `scripts/build-locator.ts`, then `npm run build:locator -- <id>`.
- **Relief:** `npm run build:relief -- <id>` loads the country from the registry.
  - Order: write `index.ts` without `relief`, register it, build, then import `relief.json` /
    `relief.webp` as the other countries do.
  - One shading curve for all countries: never tune it per country.

### 3b. Roads (optional set `road`, spec `docs/specs/roads.md`)

Only if `geoguessr-pro` finds the numbering worth drilling. Then:
1. Research each kept route in RESEARCH.md: termini, length, towns in order, its numbering rule,
   its `between` neighbours and crossings, sign notes; two sources each.
2. Write `roads.json` (ours only: networks with rule texts in our words, roads, towns). Add the
   country to `scripts/build-roads.ts` and run `npm run build:roads -- <id>`. Its report
   (`.cache/osm/report-<id>.md`) gives gaps, ref mismatches and sizes.
3. OSM geometry goes only in `roads.osm.json`. Record the extract in RESEARCH.md (source, date,
   query, tags, tolerance, sizes). Put the OSM credit in every `copy.<lang>.ts` (`validate:data`
   fails without it) and list the `*.osm.json` files in the repo `README.md` (see `docs/licensing.md`).
4. Other numbers go in `altRefs`. Use the kinds and stretches in spec §4 and `types/geo.ts`
   `RoadAltRef`. The report's "suggested altRefs" are suggestions: verify each and add it by hand.
5. Translate the network texts in `copy.<lang>.data.roadNetworks`. Add `road` to `sets` only when
   every road has a course. If OSM is unreachable, stop: never hand-draw geometry.

## 4. Copy in every language of `LANGS`

`copy.<lang>.ts` holds the country name, area, subtitle and set labels.
- **Terms:** `Term.counted` for Belarusian and Russian.
- **Tips:** 2–3 actionable sentences per enabled set, quoting control labels exactly as `i18n` has them.
- **Phone hint, credits** (a licence requirement) and the `data` translations by id.
- **Belarusian:**
  - use the official orthography with real і/ў and ’;
  - check non-obvious terms on skarnik.by / slounik.org / verbum.by and record them in
    `i18n/README.md`;
  - mark a term "not looked up" when it wasn't.

## 5. Validate

`typecheck`, `lint`, `test`, `validate:data` (0 errors; explain any warning), `build`. Fix data,
not the validator.

## 6. Browser check

The `ai-sdlc` QA stage: the checks, `smoke --shots` (it includes the picker in every language),
`--compare` against a `main` snapshot, and the shot list through the `ux-expert` routine. For a
country the list adds Relief on (mountains where the outline says) and the smallest units tapped.

## 7. PR

Title "Add <Country>". The body has:
- the set table with a one-line reason per set;
- counts per file;
- the outline source and merges;
- what was left out and why;
- uncertain facts with their confidence;
- the screenshots checked;
- the backlog entries added.

Comment on the issue in the requester's language with a summary and the link. Merge only on the
owner's word.

Copilot and other cloud agents: environment from `.github/workflows/copilot-setup-steps.yml`,
behind a firewall. Use GitHub-mirrored dumps (GeoNames, libphonenumber, Natural Earth) or stop and
ask, and mark memory-only claims L/M. Reviews follow `review-agent-pr`.
