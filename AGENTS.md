# AGENTS.md

Operational context for coding agents working in this repo. Keep this file lean —
it is loaded into every session. Open work and settled decisions live in `docs/backlog.md`.

## What this is

A static, client-only map trainer for GeoGuessr-style geography, for France, Peru, Germany, Poland, Guatemala, Thailand, Vietnam and Indonesia:
regions, departments, cities, rivers, landline phone zones and place-name endings (each
country offers only the topics worth drilling there). Numbered roads (`road`, spec
`docs/specs/roads.md`) are offered by Germany only so far (its Autobahns). Each topic has a Learn mode (explore the map) and a Practice mode (several question types,
rounds, spaced repetition in a Leitner system kept in localStorage). The interface is in
English and Belarusian; Belarusian is the default (`?lang=en` for English). It began as a single-file claude.ai artifact. No backend. More countries will follow: the code is
country-agnostic and each country is a data folder. Deployed to GitHub Pages at
`https://nskurat.github.io/geoguessr-trainer/` by `.github/workflows/deploy.yml` on push to `main`.

Stack: Vite 8, React 19, TypeScript strict, Vitest 4 (node for logic, jsdom + Testing Library
for components), ESLint 10 + typescript-eslint + react-hooks, zod for data validation. No
router: the country and language come from `?country=` / `?lang=`. Node >= 22.22.

## Commands

Run from the repo root. There is no nested `package.json`.

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server (root is `trainer-app/`), `http://localhost:5173` |
| `npm run build` | Builds into `dist/` |
| `npm run preview` | Serves the build at its real sub-path |
| `npm test` | Vitest, run once: project `unit` (node, `*.test.ts`) and `components` (jsdom, `*.test.tsx`), in `__tests__/` folders. One project: `npx vitest run --project unit` |
| `npm run test:coverage` | Coverage report |
| `npm run typecheck` | `tsc --noEmit` — must stay clean |
| `npm run lint` | ESLint over `trainer-app` and `scripts` — must stay clean |
| `npm run validate:data` | Zod schemas + referential checks for every country; exits non-zero on errors |
| `npm run build:outline -- <id>` | Outline + river courses from Natural Earth for a country |
| `npm run build:roads -- <id> [--refresh] [--input f]` | Road courses from OpenStreetMap (Overpass) into `roads.osm.json`, with the Natural Earth cross-check and gap/size report |
| `npm run build:locator [-- <id>]` | The picker's locator map (`locator.json`) from Natural Earth admin-0 |
| `npm run build:relief -- <id>` | The Learn map's relief layer (`relief.webp` + `relief.json`) from Natural Earth shaded relief |
| `npm run render:outline -- <id> [--out f]` | PNG of a country's outline, river courses and city dots (default `.cache/render/<id>.png`), to look at before building on it |
| `npm run smoke -- [id…] [--shots] [--snapshot f] [--compare f]` | After `build`: browser smoke test of every set, language and question kind; screenshots; Learn-mode snapshot diff |

## Layout

```
vite.config.js          Vite + React plugin + Vitest projects (root: trainer-app, base /geoguessr-trainer/ for build/preview)
scripts/validate-content.ts   Validates every country's data (npm run validate:data)
scripts/build-outline.ts      Builds a country's outline + river courses from Natural Earth
                              (or a pinned source: `unitSource`, Vietnam, Indonesia)
                              (npm run build:outline -- <country>; cache in .cache/, git-ignored)
scripts/build-roads.ts        OSM road courses for roads.json's roads -> roads.osm.json (ODbL), report
scripts/build-locator.ts      locator.json per country (Natural Earth admin-0); lib/naturalEarth.ts shared
scripts/build-relief.ts       relief.webp + relief.json per country (Natural Earth SR_HR hillshade, sharp)
scripts/render-outline.ts     outline + rivers + cities -> PNG for a visual check (sharp)
scripts/smoke.ts              Browser smoke test of the build (relies on the DOM ids below: #map, #labD, #cty, #prompt...)
trainer-app/
  index.html            Fonts and the empty .wrap#root the app renders into
  src/
    main.tsx            Entry: picks the country and language (URL, last used, default), mounts <App>
    index.css           All styles; colour tokens on :root with light/dark themes
    app/App.tsx         Loads the country, indexes it in the active language, shows <Trainer>
    app/Trainer.tsx     Composes the state hooks and components; settings changes, taps, keyboard
    components/         Header, Prefs (country/language pickers), LocatorMap (the country on its
                        continent, from locator.json), ControlBar, Segmented;
                        map/MapView (SVG layers, pan/zoom/pinch, tooltip), map/RoadLayer (road lines,
                        shields, towns; its groups exist only for the road set); panel/ (Learn
                        prompt, InfoCard, RoadCard, Practice prompt and results, stats, ProgressBlock, tips)
    state/              LanguageContext (active language, live switch), useCountry, useSettings,
                        useProgress, useMapView (viewBox, zoom), usePractice (the practice round),
                        useRoadShields / useSettled (shields placed when the view settles)
    test/               setup.ts (jsdom: cleanup, SVG layout stubs), memoryStorage.ts
    types/geo.ts        Country-agnostic data types (Country, Region, Department, City, River, ...)
    types/trainer.ts    StudySet, Mode, QuestionKind, Outcome
    types/i18n.ts       LANGS (interface languages), Lang, Message, PluralForms
    i18n/               en.ts (source strings, defines the keys), be.ts, index.ts (t/th and the
                        active catalogue), README.md (Belarusian terms + sources)
    data/countries.ts   Registry of countries (each loads lazily); picked by ?country=<id>
    data/<country>/     flag.svg, JSON data + index.ts exporting the Country: offered study sets, projection,
                        label nudges; copy.<lang>.ts per interface language (terms, tips,
                        credits, translations of the data's English text). France: outline
                        from npm; Peru, Germany: outline.json generated by scripts/build-outline.ts.
                        Roads: roads.json (ours: networks, rules, neighbours, towns, altRefs), roads.osm.json
                        (OSM courses, ODbL, never merged into ours); locator.json (picker map);
                        relief.webp + relief.json (Learn map's Relief button)
    services/country/   countryIndex.ts (lookups and localized data for one language), schema.ts (zod +
                        validateCountry, validateRoadFiles), roads.ts (joinRoads), choose.ts (country from URL/saved)
    services/i18n/      format.ts (interpolation, Intl.PluralRules plurals), negotiate.ts (URL → saved → default; the site defaults to Belarusian)
    services/geo/       projection.ts (fit lat/lon -> SVG affine projection from anchors; haversine),
                        relief.ts (relief-plane maths: bake, place by the affine, shading curve)
    services/practice/  spacedRepetition (Leitner boxes), round (queue, scoring, requeue misses),
                        distractors (multiple-choice options), scoring (distance bands), settings
    services/trainer/   The trainer's view logic: items (ids, names, pools, hits), geometry (positions
                        from measured department boxes), view (viewBox maths), mapStyle / mapLabels
                        (fills, label and dot visibility), practice (choices, Next), round,
                        labelCollision (region labels), hitArea (touch targets, cluster zoom);
                        roads: roadStyle / roadView (line styling, what is drawn at a zoom),
                        roadShields (which shields a view wears), roadText (card text), roadPractice (find taps)
    services/roads/     visibility (class thresholds), nearest (screen-space line hit-testing),
                        tap (a tap resolved to a road, neutral or zoom nudge), shields (placement rule),
                        decoys (find decoys, name choices), hint (pattern hint from rules + neighbours),
                        numbers (altRefs: E-routes, shared stretches, former numbers)
    services/storage/   trainerStorage.ts (per-country settings/progress adapter, localStorage with memory
                        fallback), preferences.ts (app-wide country and language)
    utils/              random (shuffle with injectable rng), html (escapeHtml), svgPath (smoothPath)
```

## Conventions

- TypeScript strict; `tsc --noEmit` and lint must stay clean. No new `any`.
- Pure logic (scheduling, scoring, projection, distractors, round queue, map styling, label
  collisions, hit targets) lives in `services/` or `utils/` as side-effect-free modules **with
  unit tests** (node), with rng and time injectable for determinism. The UI layer stays thin:
  components render from state and services; hooks in `state/` hold state over services.
- Components get jsdom tests (`*.test.tsx`, Testing Library; plain `expect`, no jest-dom).
  SVG layout is stubbed in `test/setup.ts`, so measure-dependent behaviour is tested in the
  pure services and in the smoke test.
- Timers that belong to a question (auto-advance, the wrong-answer flash) are effects keyed
  to that state, never free-running `setTimeout`s.
- The map keeps its DOM ids and SVG group order (the smoke test and CSS depend on them);
  layers render every child and hide with `display`.
- New external data or storage goes behind an adapter interface — see
  `services/storage/trainerStorage.ts` for the pattern.
- Country data is data only. The trainer code never names a country; country-specific
  text lives in each `data/<country>/copy.<lang>.ts`.
- No user-visible string literals in `app/`, `components/` or `index.html`: use `t()`/`th()`
  and keys in `i18n/en.ts` (see "Interface languages"). `th()` output goes in through
  `dangerouslySetInnerHTML` (see `components/panel/common.tsx` `HtmlP`). Keep text that is one
  run as one text node (one template string), not `{a} {b}`: Chrome shapes split nodes slightly
  differently.
- Paths are never hardcoded — derive from `import.meta.env.BASE_URL`.
- UI/UX follows the original artifact's design (tricolore-blue accent, Archivo font,
  road-atlas look, CSS custom-property colour tokens with light/dark themes in
  `src/index.css`), not the Nihongo repo's style.

## Constraints

- **Data JSON is hand-curated study data**, approximate and not survey-grade. Change it
  deliberately and keep `npm run validate:data` clean.
- **Attribution is a licence requirement.** Département outlines are "France departments
  map" by Victor Cazanave (svg-maps, npm `@svg-maps/france.departments` v1), CC BY 4.0 —
  the credit line in the page footer must stay. Phone zones follow the Wikipedia table
  of French area codes. Germany's town coordinates are GeoNames, CC BY 4.0 — its footer
  credit must stay too.
- **Only MIT-compatible content is bundled** (outlines, data, images, fonts, text): public
  domain / CC0, CC BY 4.0 with credit, permissive code licences, or our own work. Never
  Google Street View / Maps, NC or ND, unlicensed images, or share-alike (CC BY-SA, ODbL)
  without the owner's approval; the one approved exception is OpenStreetMap road data, in
  separate `*.osm.json` files with the OSM credit. Full policy: `docs/licensing.md`.
- The app is served from the `/geoguessr-trainer/` sub-path (`vite.config.js` `base`;
  `VITE_BASE_PATH` overrides). Never hardcode paths.
- Progress and settings live in the user's localStorage, per country
  (`geotrainer_<country>_progress`). No backend, telemetry or key transmission.

## Adding a country

Follow the `add-country` skill (`.claude/skills/add-country`): it sequences these steps,
with the gates where to stop and ask on the issue.

1. Ask the `geoguessr-pro` skill for a country brief: which study sets are worth drilling
   (only those go in `sets`), the top-level grouping, and what each data file needs.
   The grouping (`regions`) is optional: only an official level players meet or groups with
   real Street View signals, never just to chunk a list; it is a `reg` study set, an Area
   filter only, or both. Without it the Area filter is hidden.
2. Outline: an `@svg-maps` package with matching ids, or add the country to `COUNTRIES` in
   `scripts/build-outline.ts` and run `npm run build:outline -- <id>` (Natural Earth, public
   domain; it also writes river courses and the exact projection `affine`).
3. Data in `data/<id>/` (same shapes as France), sourced; keep notes in the folder
   (e.g. `RESEARCH.md`). Export the `Country` from `data/<id>/index.ts`, add it to
   `data/countries.ts` and `scripts/validate-content.ts`, and keep `npm run validate:data` clean.
   Add a licensed 4:3 `flag.svg` and its registry URL; record its source in `RESEARCH.md`.
   Write `copy.<lang>.ts` for every interface language.
4. Check it in the browser with the `ux-expert` skill's Playwright routine (light and dark,
   1280 and 390 px, every language), then compare France is unchanged.

## Interface languages

- `types/i18n.ts` `LANGS` lists the languages; `en` is the source and fallback.
- Interface strings: one file per language in `i18n/`. `en.ts` defines every key; other
  languages are typed `Messages`, so a missing key is a type error. `{param}` placeholders;
  number-dependent messages are CLDR plural objects (`one`/`few`/`many`/`other`) picked by
  `count`. `th()` keys are trusted HTML with escaped parameters. The active language is
  context (`state/LanguageContext.tsx`, `useLanguage()`): switching re-renders in place and
  keeps the round in progress.
- Country text: `data/<country>/copy.<lang>.ts`, combined as `Country.copy: Record<Lang,
  CountryCopy>` and lazy-loaded with the country (a few KB next to the outlines, and the
  live switch needs no extra load). Each copy holds the terms (`Term.counted` for forms
  after numerals), set labels, tips, credits and `data`: translations of the JSON's English
  text (phone zones, name patterns, rivers) by id. `indexCountry(country, lang)` applies it.
- Place names are never translated; only country names, seas and English exonyms are.
- `npm run validate:data` fails if a country lacks copy for a language, a set label or tip,
  a `data` translation of any zone, pattern or river, or if `data/countries.ts` names differ
  from `copy.<lang>.countryName`.
- Adding a language: add it to `LANGS`, add `i18n/<lang>.ts` (typed `Messages`) and its
  loader in `i18n/index.ts` `LANGUAGES`, a `copy.<lang>.ts` per country and its name in
  `data/countries.ts`; typecheck and `validate:data` list everything missing. Check plural
  forms with `Intl.PluralRules(<lang>)` and record term choices in `i18n/README.md`.

## Specs and model routing

Follow the `ai-sdlc` skill:
1. Spec: Opus, with `ux-expert`, `geoguessr-pro` and `add-country` as they apply.
2. Owner gate.
3. Implementation: Sonnet and Haiku, from an `implementation-spec` plan.
4. QA: Sonnet, browser and phone.
5. Review: Opus, before the PR.

Small fixes take the light path: done inline, no spec or subagents.

## Where things are recorded

- Open work, known issues, deferred ideas and settled decisions: `docs/backlog.md` (the only tracker).
- What content may be bundled and how it is credited: `docs/licensing.md`.
- Role skills: `.claude/skills/geoguessr-pro` (which signals to drill per country, country
  briefs, data review) and `.claude/skills/ux-expert` (map and quiz experience specs).
  `.claude/skills/ai-sdlc` is the delivery process (stages, models, gates, token rules);
  `.claude/skills/add-country` runs the whole add-a-country pipeline; `.claude/skills/review-agent-pr`
  reviews and finishes another agent's PR (the Copilot coding agent can be assigned issues). The GitHub Copilot
  coding agent's environment is prepared by `.github/workflows/copilot-setup-steps.yml`.

## Next up

The approved specs the React port unblocked: numbered roads (`docs/specs/roads.md`; Germany's
Autobahns are done, other countries follow their data) and visual meta
(`docs/specs/visual-meta.md`, Peru's costa / sierra / selva). See `docs/backlog.md`.
Out-of-scope things you notice go in the backlog, not fixed in passing.
