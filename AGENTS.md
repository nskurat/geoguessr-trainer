# AGENTS.md

Operational context for coding agents, loaded into every session: keep it lean. Each rule lives
in one place; this file points to the skills and docs that own the details.

## What this is

A static, client-only GeoGuessr map trainer for France, Peru, Germany, Poland, Czechia, Guatemala,
Thailand, Vietnam, Indonesia, Ecuador, Australia, India, Brazil, Slovakia, Kenya, the United States and Bangladesh: regions, departments, units after a reform (Vietnam's 34 provinces,
`docs/specs/successors.md`), cities, rivers, landline zones or exact codes (Kenya: postcodes; the United States: area codes, `docs/specs/codes-only.md`), place-name beginnings and endings (`docs/specs/name-patterns.md`), names as signs write them (Bangladesh, `docs/specs/sign-names.md`), regional visual cues with linked photos
(`docs/specs/visual-cues.md`) or a Street View panorama (`docs/specs/street-view-links.md`) and landscape zones (Peru's costa / sierra / selva, `docs/specs/landscape.md`)
and, in a header popup, the Plonkit guide and GeoGuessr maps to play (`docs/specs/training-maps.md`)
(each country offers only the sets worth drilling; a road-number set was tried and dropped,
`docs/specs/roads.md`). Each set has Learn (explore the map) and Practice (question kinds,
rounds, Leitner spaced repetition in localStorage). Interface in Belarusian (default), English
and Russian (`?lang=en|ru`). No backend; the code is country-agnostic and each country is a data
folder. Without `?country=` the site opens a home page: a world map with the countries lit, and a
Country meta card for the world page (`?country=world`, `docs/specs/country-meta.md`): which country
it is from its bollards, poles, signs and road lines. GitHub Pages at `https://nskurat.github.io/geoguessr-trainer/`, deployed by
`.github/workflows/deploy.yml` on push to `main`.

Stack: Vite 8, React 19, TypeScript strict, Vitest 4 (node for logic, jsdom + Testing Library for
components), ESLint 10, zod. No router: `?country=` (none: home page) / `?lang=`. Node >= 22.22.

## Commands

From the repo root (no nested `package.json`).

| Command | What it does |
|---|---|
| `npm run dev` | Dev server (root `trainer-app/`), `http://localhost:5173` |
| `npm run build` / `preview` | Build into `dist/` / serve it at its sub-path |
| `npm test` | Vitest: projects `unit` (`*.test.ts`) and `components` (`*.test.tsx`) in `__tests__/`; one project: `npx vitest run --project unit` |
| `npm run check` | typecheck, lint, test, `validate:data`, build (what `ci.yml` runs): one line per step, output of the first failure |
| `npm run typecheck` / `lint` | Must stay clean |
| `npm run validate:data` | Zod + referential checks for every country; non-zero on errors |
| `npm run build:outline -- <id>` | Outline + river courses (Natural Earth, or a pinned `unitSource`) |
| `npm run build:locator [-- <id>]` / `build:relief -- <id>` | Picker locator map / Learn relief layer (Natural Earth) |
| `npm run build:world` | Home page world map, `data/world.json` (Natural Earth; codes in `scripts/lib/countryIso.ts`) |
| `npm run render:outline -- <id>` | PNG of outline, rivers and city dots (`.cache/render/<id>.png`) |
| `npm run photo -- "<File>" "<Flickr page>" […]` | Commons or Flickr lookup: paste-ready `CuePhoto` JSON (or a licence/missing problem) + preview in `.cache/photos/` |
| `npm run photos:find -- "<query>" [--source flickr\|wikimedia]` | Search Flickr and Commons (Openverse, allowed licences incl. NC): numbered list + contact sheet in `.cache/find/`; `--category "<name>"` browses a Commons category |
| `npm run pdf:text -- <file> [first] [last] [langs]` | Text of a PDF, scans included (macOS OCR); `--png` renders a page |
| `npm run photos:recheck [-- <country>…]` | Every linked photo against Commons or Flickr: missing, licence or author changed (prints differences) |
| `npm run photos:contact -- <country> [category]` | Contact-sheet PNG of a country's photos, one row per category (`.cache/contact/`) |
| `npm run photos:summary -- <country>` | A photo PR's numbers as Markdown: items per category, photo counts, licences, hosts, items with an NC photo |
| `npm run maps:check [-- <country>…]` | Every linked GeoGuessr training map: gone, renamed, author or size changed (prints differences) |
| `npm run names:count -- <country> ["Ci-" JB,BT \| --find]` | How well name patterns keep to their areas (GeoNames); or try one, or find candidates |
| `npm run land -- <PR> [--keep]` | On the owner's word: wait for checks, merge, update `main`, wait for the deploy, remove the worktree and branch (`--keep`: leave them) |
| `npm run smoke -- [id…] [--shots] [--snapshot f] [--compare f]` | After `build`: browser smoke of every set, language and kind; screenshots; Learn snapshot diff. CI runs it on every PR for France and India |
| `npm run smoke:main [-- id…] [--shots id]` | Builds, smoke-tests every country in parallel, compares Learn with the branch's base on `main` (cached): prints only differences |
| `npm run smoke:tap [-- id…]` | After `build`: taps every unit on a phone and compares the card with the unit |
| `npm run test:coverage` | Coverage report |

## Layout

```
vite.config.js        Vite + Vitest projects (root trainer-app, base /geoguessr-trainer/)
scripts/              validate-content, build-outline, build-locator, build-relief,
                      render-outline, smoke (relies on the map's DOM ids); lib/naturalEarth.ts; cache in .cache/
trainer-app/src/
  main.tsx            Picks country (URL, else home) and language, mounts <App> or <Home>
  index.css           All styles; colour tokens with light/dark themes
  app/                App (loads and indexes the country), Trainer (composes hooks and components),
                      Home (world map and country cards)
  components/         Header, Prefs, LocatorMap, ControlBar, Segmented; home/ (WorldMap); map/ (MapView: layers,
                      pan/zoom, tooltip); panel/ (Learn, InfoCard, Practice, stats)
  state/              LanguageContext, useCountry, useSettings, useProgress, useMapView, usePractice,
                      useAnchoredMap, useSettled
  types/              geo.ts (Country and its parts), trainer.ts (StudySet, Mode, …), i18n.ts (LANGS)
  i18n/               en.ts (defines the keys), be.ts, ru.ts, index.ts (t/th), README.md (terms)
  data/countries.ts   Registry (lazy loads, flags; `world` = the Country meta page); data/world.json (home map);
                      data/world/ (Country meta: meta.json, outline from build:world); data/<country>/: JSON, index.ts (the Country),
                      copy.<lang>.ts, maps.json, flag.svg, outline.json, locator.json, relief.*, RESEARCH.md
  services/country/   countryIndex (lookups, localized data), schema (zod, validateCountry), choose
  services/i18n/      format (interpolation, plurals), negotiate (URL → saved → default)
  services/geo/       projection (lat/lon → SVG affine; haversine), relief
  services/practice/  spacedRepetition, round, distractors, scoring, settings
  services/trainer/   items, geometry, view, mapStyle / mapLabels, practice, round, labelCollision,
                      hitArea
  services/storage/   trainerStorage (per-country adapter, memory fallback), preferences
  utils/              random (injectable rng), html, svgPath
```

## Conventions

- TypeScript strict, no new `any`; typecheck and lint clean.
- Pure logic lives in `services/` or `utils/` as side-effect-free modules **with unit tests**,
  rng and time injectable. Components render from state and services; hooks in `state/` hold
  state. Components get jsdom tests (plain `expect`, no jest-dom); SVG layout is stubbed in
  `test/setup.ts`, so measure-dependent behaviour is tested in services and the smoke test.
- Timers that belong to a question are effects keyed to that state, never free `setTimeout`s.
- The map keeps its DOM ids and SVG group order (smoke test and CSS depend on them); layers
  render every child and hide with `display`.
- New external data or storage goes behind an adapter (pattern: `services/storage/trainerStorage.ts`).
- Country data is data only: the trainer code never names a country; country text lives in
  `data/<country>/copy.<lang>.ts`.
- No user-visible literals in `app/`, `components/` or `index.html`: `t()` / `th()` with keys in
  `i18n/en.ts`; `th()` output goes through `HtmlP` (`components/panel/common.tsx`). Keep one run of
  text as one text node (one template string): Chrome shapes split nodes differently.
- Never hardcode paths: derive from `import.meta.env.BASE_URL` (sub-path `/geoguessr-trainer/`,
  `VITE_BASE_PATH` overrides).
- Visual design follows the original artifact (tricolore blue, Archivo, road-atlas look, tokens in
  `src/index.css`); details in the `ux-expert` skill.
- Never run a formatter over whole files: there is no prettier config; keep diffs to the change.

## Constraints

- Data JSON is hand-curated study data, approximate; change it deliberately, keep `validate:data` clean.
- Pictures of what a place looks like (cues, zones, landscape, country meta) are real photos **linked** from
  Wikimedia Commons or Flickr (`docs/specs/photo-sources.md`), credited beside each photo, never bundled; never draw our own SVG illustrations
  for them (owner, 2026-12-12: Peru's zone drawings were replaced). Procedure: `visual-cues` skill.
- Only MIT-compatible content is bundled (policy and approved exceptions: `docs/licensing.md`). Linked photos may
  also be CC BY-NC or BY-NC-SA while the site stays non-commercial (owner, 2026-12-16); never ND, Google imagery
  or guide images (Plonk It, GeoHints).
  Attribution is a licence requirement: never remove a credit line from a country's
  `copy.<lang>.ts` footer (France's svg-maps outline, GeoNames, …).
- Progress and settings stay in the user's localStorage per country (`geotrainer_<country>_*`):
  no backend, telemetry or key transmission.

## Interface languages

- `types/i18n.ts` `LANGS`; `en` is the source and fallback. `i18n/<lang>.ts` are typed `Messages`
  (a missing key is a type error); `{param}` placeholders; plurals are CLDR objects picked by
  `count`; `th()` keys are trusted HTML with escaped params. Switching language re-renders in
  place and keeps the round (`state/LanguageContext.tsx`).
- Country text: `copy.<lang>.ts` (terms with `Term.counted`, set labels, tips, credits, `data`
  translations of the JSON's English text by id), lazy-loaded with the country and applied by
  `indexCountry(country, lang)`. `validate:data` fails on any missing piece.
- Place names are never translated; only country names, seas and English exonyms are.
- Adding a language: `LANGS`, `i18n/<lang>.ts` + its loader in `i18n/index.ts`, a `copy.<lang>.ts`
  per country, its name in `data/countries.ts`; typecheck and `validate:data` list the rest.
  Check plurals with `Intl.PluralRules` and record terms in `i18n/README.md`.

## Process and records

- Delivery process (stages, models, gates, token rules): `ai-sdlc` skill; small fixes take its
  light path. Every decision lands in a committed spec (`docs/specs/`, or a country's
  RESEARCH.md); plans (`implementation-spec`) stay local in `.cache/plans/`, never committed.
- Skills: a new country `add-country`; a `vis` set `visual-cues`; a country's items for the world
  page's Country meta (`docs/specs/country-meta.md`, approved, not built) `country-meta`; roles `geoguessr-pro` (what to
  drill, data review) and `ux-expert` (map and quiz UX, the Playwright routine); another agent's PR
  `review-agent-pr` (the Copilot agent's environment: `.github/workflows/copilot-setup-steps.yml`).
- `docs/backlog.md` is the only tracker: open work, known issues, settled decisions, what is next.
  Out-of-scope things you notice go there, not fixed in passing.
