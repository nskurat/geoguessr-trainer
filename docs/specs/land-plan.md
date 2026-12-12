# Peru `land` set pilot: implementation plan

> **2026-12-12:** the zone drawings (P11, `LandImage`, `.lzimg`, `land.credit`, `land.imageFailed`) were
> replaced by two linked Commons photos per zone, and Peru gained a `vis` set: see
> [peru-visual-cues.md](peru-visual-cues.md). The rest of this plan stands.

**Status:** approved by the owner on 2026-12-11 (gate G1: P1–P12). Design: [visual-meta.md](visual-meta.md)
(approved 2026-11-28, owner decisions 1–9); roadmap: [landscape spike §8](../spikes/landscape/README.md),
phase 2. Baseline: `npm test` 367 tests, 45 files.

## Decisions

Owner decisions already taken (visual-meta, 2026-11-28 / 12-02): Peru costa / sierra / selva is
the pilot; hand-drawn fuzzy borders, Practice only on points well inside a zone (1); our own SVG
drawings only, MIT (2); ≤ 150 KB images, ≤ 50 KB each (3); M/L facts Learn-only (5); relief stays a
Learn-only layer (9). Proposed here, **for the owner to confirm (gate G1)**:

| # | Decision | Rejected |
|---|---|---|
| P1 | Study set id `land`, label "Landscape"; added **last** to Peru's `sets` (`['dep','city','tel','riv','land']`) | First: it would change the default set of every new visitor during a pilot |
| P2 | Three zones that **partition** Peru (shared borders, no overlaps, no gaps inside the country); polygons may run past the border and are clipped to the outline. The service still returns a list of zones at a point, so overlaps can come later | Overlapping transition bands: the overlap list UI for a three-zone pilot |
| P3 | Where the lines go: **costa** = Pacific desert and western foothills, up to about 1,000 m (north: the dry Piura–Tumbes plains and dry forest included); **sierra** = the Andes above that, including the dry inter-Andean valleys (Huánuco, Mantaro, Apurímac, upper Marañón); **selva** = where continuous forest starts on the eastern slope (yungas / selva alta, roughly 2,000–2,500 m, lower in the north) and the Amazon lowlands. Bagua–Jaén goes to selva but is a Practice exclusion | Pulgar Vidal's eight regions: finer than anything a player separates from a road |
| P4 | Learn: relief **on by default** in `land` (new setting `landRelief`, default true, separate from `relief` so other sets are unchanged); zones are semi-transparent over it. No separate overlay toggle in the pilot | A third map button: the zoom stack is already crowded on small phones (backlog) |
| P5 | Practice shows **no relief** and **no zone overlay** before the answer (the overlay would give the answer); after the answer, the right zone is shown | Relief in Practice: decision 9, and progress does not record it |
| P6 | Two kinds: `name` = "Which zone?" (a curated place shown as a blue dot, answer from the three zones); `find` = "Find the zone" (a zone named, tap inside it). `town`/`dot` not offered | Image → place: later (visual-meta "later") |
| P7 | "Find the zone" asks each zone 3 times per round (copies share one record), like phone zones with ≤ 8 zones | One question per zone: a 3-question round |
| P8 | A tap within **12 screen px** of a zone border, outside the country, or on no zone is **neutral**: no try counted, prompt "Tap well inside a zone" | Counting it wrong: punishes the fuzziness we admit |
| P9 | Learn shows no example dots; examples are Practice-only (like `NameTown.extra`: learn the zone, not the list) | Listing them: teaches 24 points instead of three zones |
| P10 | Data in one file `data/peru/landscape.json`; English text in it, translations in `copy.<lang>.ts` `data.landZones` / `data.landExamples` | A generic `VisualLayer` engine now: visual-meta §3 calls its shape an example; build the general form with the second country (Guatemala) |
| P11 | Drawings: `data/peru/land/{costa,sierra,selva}.svg`, own work, MIT, ≤ 20 KB each, loaded as Vite asset URLs (fetched only when the card shows) | Inline SVG in JS: lands in the country chunk |
| P12 | All zone facts are confidence H (broad bands, visual-meta §1 table); examples need two sources each, recorded in RESEARCH.md §9 | — |

## Contracts

### Types (`types/geo.ts`, appended)

```ts
/** A source behind a landscape fact. `checked` is an ISO date. */
export interface Evidence { url: string; checked: string; note?: string }

/** One landscape zone (Peru: costa / sierra / selva). Borders are deliberately approximate. */
export interface LandZone {
  id: string;                    // /^[a-z][a-z0-9-]*$/
  /** English text; translations in `DataText.landZones`. */
  name: string;
  cues: string;                  // one paragraph: what you see from the road
  exceptions: string;            // one paragraph: where it looks otherwise
  /** Hue (0–360) of the overlay. */
  hue: number;
  /** Second, non-colour channel of the overlay. */
  pattern: 'dots' | 'peaks' | 'hatch';
  /** polygons → rings → [lat, lon]; first ring outer, the rest holes; rings closed. */
  polygons: LatLon[][][];
  /** Where the zone's name is drawn. */
  labelAt: LatLon;
  image: string;                 // LandImage.id
  confidence: 'high' | 'medium' | 'low';
  evidence: Evidence[];          // ≥ 2
}

/** A curated place for "Which zone?": well inside one zone, away from its borders. */
export interface LandExample {
  id: string;                    // /^[a-z][a-z0-9-]*$/
  /** Place name (never translated), shown after the answer. */
  name: string;
  lat: number;
  lon: number;
  zone: string;                  // LandZone.id
  /** English; translations in `DataText.landExamples`. One sentence: why it is this zone. */
  why: string;
  evidence: Evidence[];          // ≥ 2
}

/** A drawing on a zone card. Only our own MIT drawings in the pilot (visual-meta decision 2). */
export interface LandImage {
  id: string;
  /** Vite asset URL, set in the country's index.ts. */
  href: string;
  /** Repository path of the source file, e.g. "trainer-app/src/data/peru/land/costa.svg". */
  source: string;
  author: string;
  licence: 'MIT';
  changes: string;               // "none"
  /** English alt text; translations in `DataText.landImages`. */
  alt: string;
}

export interface Landscape { zones: LandZone[]; examples: LandExample[]; images: LandImage[] }
```

`Country.landscape?: Landscape` (doc: "The `land` set's data; required exactly when `sets`
includes `land`."). `DataText` gains:

```ts
landZones?: Record<string, { name: string; cues: string; exceptions: string }>;
landExamples?: Record<string, { why: string }>;
landImages?: Record<string, { alt: string }>;
```

### Study set, settings, ids

- `types/trainer.ts`: `StudySet` adds `'land'`; `STUDY_SETS` appends `'land'`. `schema.ts:59`
  `StudySetSchema` adds `'land'`.
- `Settings.landRelief: boolean` (`DEFAULT_SETTINGS.landRelief = true`); normalize:
  `landRelief: valid.relief === true && r.landRelief !== false`.
- Item ids (`items.ts` header comment gets a `land` line):
  - zone `g:<zoneId>` (Learn pool, answer choices, flash);
  - find-the-zone question `g:<zoneId>#<n>`, `n` ∈ 0..2;
  - example `x:<exampleId>`.
- Progress keys: `land|g:<zoneId>` (all copies share it), `land|x:<exampleId>`. No new storage key.

### CountryIndex (`countryIndex.ts`)

Add `landZones: LandZone[]`, `landZoneById: Record<string, LandZone>`, `landExamples: LandExample[]`,
`landExampleById: Record<string, LandExample>`, `landImageById: Record<string, LandImage>`, all
empty without `landscape`, text localized by `localizeData` from `DataText` like rivers.

### Service `services/trainer/landscape.ts` (pure)

```ts
export const LAND_BORDER_PX = 12;
export const zoneItem = (id: string) => 'g:' + id;
export const exampleItem = (id: string) => 'x:' + id;
/** 'g:costa#1' → 'costa'; 'g:costa' → 'costa'; anything else → undefined. */
export function zoneIdOf(u: string): string | undefined;
/** 'x:huaraz' → 'huaraz'; else undefined. */
export function exampleIdOf(u: string): string | undefined;
/** Even-odd point-in-polygon over all rings of all polygons (holes subtract). */
export function inZone(zone: Pick<LandZone, 'polygons'>, lat: number, lon: number): boolean;
/** Ids of the zones containing the point (pilot: 0 or 1). */
export function zonesAt(zones: LandZone[], lat: number, lon: number): string[];
/** Rings projected to map units: one SVG `d` per zone ("M x,y L … Z" per ring, 2 decimals). */
export function zonePath(zone: Pick<LandZone, 'polygons'>, project: (lat: number, lon: number) => Point): string;
/** Shortest distance, in map units, from p to any ring edge of any zone. */
export function distanceToBorder(zones: Pick<LandZone, 'polygons'>[], project: (lat: number, lon: number) => Point, p: Point): number;
/**
 * A practice tap: the zone, or null when neutral (no zone, several, within LAND_BORDER_PX / z
 * map units of a border, or `inCountry` false).
 */
export function landTap(args: {
  zones: LandZone[]; project: (lat: number, lon: number) => Point;
  unproject: (x: number, y: number) => LatLon; p: Point; z: number; inCountry: boolean;
}): string | null;
```

### Map (`MapView.tsx`)

- New group `<g id="lnd" aria-hidden="true">` right **after** the relief and **before** `#riv`;
  rendered only when `ix.landZones.length`, hidden with `display` unless `set === 'land'`.
  Children: `<path class="lz" data-z="<id>">` per zone, clipped to the outline like the relief
  (extract the relief's clip into a shared `OutlineClip` component; same `useId` escaping), fill
  `hsl(<hue> 55% 55% / .38)` plus a `<pattern id=…>` overlay per `pattern`; zone labels
  `<text class="lzl">` in `#lnd`, font 15/z, `.lab` style.
- Visibility: Learn → all zones; Practice → only after the answer (`round.waiting` or between
  questions), and only the answer zone (`fill` green `mix('var(--ok)',55)` on first-try right,
  else `mix('var(--red)',50)`); a wrong `find` tap flashes the tapped zone red (`flash = 'g:<id>'`).
- Example dot layer `<g id="lx" class="lab cty">` after `#nx`: in Practice `name` only, the
  current example as a big blue dot (`dot(id, 'var(--blue)', true)`); after the answer its name
  in `#dotL`. `geometry.pos` gains every `x:<id>`.
- Departments in `land`: fill `var(--land)` in both modes, stroke `var(--dline)` (no region hues,
  no outcome colours).
- Relief prop: shown in Learn when `set === 'land' ? settings.landRelief : settings.relief`; the
  button toggles the matching field.
- CSS (`index.css`): `.lz { stroke: var(--ink); stroke-width: calc(1px / var(--z, 1)); stroke-opacity: .35; stroke-dasharray: 4 3 }`,
  `#map[data-set="land"] .dep { stroke-opacity: .45 }`, `.lz.sel { stroke-opacity: .9; stroke-width: 2px }`.
  Patterns use `currentColor` from `--ink` at 25% opacity; check AA in both themes.

### Panels

- Learn (`LearnInfo`, `set === 'land'`): a legend of three buttons `<button class="chip lzchip" data-z>`
  (≥ 40 px tall, swatch + pattern + name; `aria-pressed` for the selected one), the note
  `land.approx`, then the selected zone's card: heading, `<img class="lzimg" src={href} alt={alt} width=320 height=180 loading="lazy">`
  with `onError` → hide image, show alt as text; credit line `land.credit`; cues, exceptions;
  sources `land.sources` as links. Nothing selected: `land.pick`. Map tap on a zone selects it
  (`picked = 'g:<id>'`); hover tip = zone name.
- Practice prompt:
  - `name`: heading `q.landName`, target `t('target.landDot')`, sub before answer
    `sub.pickZone`/`sub.pickZoneTouch` (existing), after answer `fb.landPlace`.
  - `find`: heading `q.landFind`, target = zone name, sub `sub.landFind`.
- Choices for `name`: always the three zones, in data order (`g:costa`, `g:sierra`, `g:selva`).

### i18n keys (`i18n/en.ts`, `be.ts`, `ru.ts`)

| Key | en | be | ru |
|---|---|---|---|
| `kind.land.find` | Find the zone | Знайсці зону | Найти зону |
| `kind.land.name` | Which zone? | Якая зона? | Какая зона? |
| `q.landFind` | Tap the landscape zone | Націсніце на ландшафтную зону | Нажмите на ландшафтную зону |
| `q.landName` | Which landscape zone is this place in? | У якой ландшафтнай зоне гэта месца? | В какой ландшафтной зоне это место? |
| `target.landDot` | The blue dot | Сіняя кропка | Синяя точка |
| `sub.landFind` | Tap well inside the zone. | Націсніце ўнутры зоны, не на мяжы. | Нажмите внутри зоны, не на границе. |
| `fb.landInside` | Tap well inside a zone, away from its border. | Націсніце ўнутры зоны, далей ад мяжы. | Нажмите внутри зоны, подальше от границы. |
| `fb.landWrong` | That’s {zone}. | Гэта {zone}. | Это {zone}. |
| `fb.landPlace` | {place}: {why} | {place}: {why} | {place}: {why} |
| `land.approx` | Borders are approximate: the landscape changes gradually. | Межы прыблізныя: ландшафт мяняецца паступова. | Границы приблизительные: ландшафт меняется постепенно. |
| `land.pick` | Tap a zone on the map or in the legend. | Націсніце на зону на карце або ў легендзе. | Нажмите на зону на карте или в легенде. |
| `land.legend` | Landscape zones | Ландшафтныя зоны | Ландшафтные зоны |
| `land.cues` | What you see | Што відаць | Что видно |
| `land.exceptions` | Exceptions | Выключэнні | Исключения |
| `land.sources` | Sources | Крыніцы | Источники |
| `land.credit` | Drawing: {author}, {licence} (own work, schematic). | Малюнак: {author}, {licence} (уласная праца, схематычны). | Рисунок: {author}, {licence} (собственная работа, схематичный). |
| `land.imageFailed` | Drawing not loaded: | Малюнак не загрузіўся: | Рисунок не загрузился: |

Record «ландшафтная зона» / «ландшафтная зона» and the costa / sierra / selva names in
`i18n/README.md` (the zone names come from the country copy: be «Коста», «Сьера», «Сельва»;
ru «Коста», «Сьерра», «Сельва», each with a gloss in `cues`).

## Known pitfalls

- Outline paths may start with a relative `m`: one `<path>` per unit inside the clip (as the relief does).
- `clip-path` makes an isolated group: put any blend on the parent; zones use plain alpha, no blend.
- `useId` output must be escaped before `url(#…)` (copy the relief's `replace(/[^\w-]/g, '')`).
- "Hide with `display`" still fetches images: render the zone `<img>` only in the card, never in a hidden layer.
- `nameOf` falls through to `ix.cityById[u].name` and throws on unknown ids: handle `g:`/`x:` **first**.
- `departmentStyle` and `revealed()` assume units are departments: add `set !== 'land'` to the
  outcome-colouring branch, or a find-zone round paints departments.
- `areaFilterShown` / `scopeCodes` must exclude `land`; the smoke test asserts the Area filter is hidden for sets other than `dep`/`city`.
- The smoke test's Practice loop presses `1`–`4`: with three choices, `4` must be a no-op (it is: `round.choices?.[3]` is undefined).
- Lat/lon order is `[lat, lon]` everywhere in this repo (GeoJSON is `[lon, lat]`: swap when drafting).
- `projection.project` returns map units; border tolerance is screen px, so divide by `z`.
- Peru's outline predates the conformal fix (backlog): check zone alignment on the render, not by numbers alone.

## Tasks

Shared header for every subagent: repo `/Users/nskurat/ai/geoguessr-trainer`; read `AGENTS.md`;
the Contracts and Known pitfalls above; do not commit; keep the diff to the task (no formatter);
report files changed, deviations and command output.

### T1 · Zone data, examples, drawings, research — model: opus · depends on: G1
Read: `data/peru/RESEARCH.md` §1–2, §8; `docs/licensing.md`; visual-meta §1, §4.
Change: `data/peru/landscape.json`, `data/peru/land/{costa,sierra,selva}.svg`, `data/peru/RESEARCH.md` (new §9).
Do: draw the three polygons per P3 (≈ 60–120 vertices each, shared borders identical vertex
lists), `labelAt`, hues (costa 42, sierra 18, selva 135), patterns (dots, peaks, hatch); 24
examples (8 per zone, each ≥ 40 km from a border) with `why` and two sources each; a list of ≥ 8
excluded ambiguous places with reasons (Huánuco, Bagua, Jaén, Tarapoto edge, Chachapoyas, Puquio,
Nazca foothills, Oxapampa…); method, sources and checked dates in §9; three drawings ≤ 20 KB,
schematic, no text in the image. Render zones over the outline and relief into the scratchpad.
Done when: a render PNG for G2; `node -e` size check of the SVGs; every example inside its zone by `inZone` (after T3).

### T2 · Types, schema and validation — model: sonnet · parallel with T3, T4
Read: `types/geo.ts`, `services/country/schema.ts` (pattern: `LocatorSchema` :155, `reliefErrors` :184, `validateCountry` :245), its tests.
Change: `types/geo.ts`, `types/trainer.ts`, `services/country/schema.ts`, `services/country/__tests__/schema.test.ts`.
Do: the types above; `LandscapeSchema` (zod) and `landscapeErrors(country)`: ids match the regex
and are unique per kind; rings closed (first = last), ≥ 4 positions, lat/lon in range; `labelAt`
inside its zone; ≥ 2 evidence with `https` URL and ISO date; examples' `zone` and zones' `image`
exist; each example inside its zone and in no other; `landscape` present exactly when `sets`
includes `land`; every non-source copy has `landZones`/`landExamples`/`landImages` for every id;
`setLabels.land` and `tips.land` in every copy.
Tests (+10): valid fixture passes; unclosed ring; duplicate zone id; example outside its zone;
example in two zones; missing image; one evidence only; `land` in sets without landscape;
landscape without `land`; missing `be` translation of a zone.
Done when: `npm run typecheck && npm run lint && npx vitest run --project unit` pass; `npm run validate:data` clean (Peru has no `land` yet).

### T3 · Landscape geometry service — model: sonnet · parallel with T2, T4
Read: `services/geo/projection.ts`, `services/trainer/hitArea.ts` (style), Contracts.
Change: `services/trainer/landscape.ts`, `services/trainer/__tests__/landscape.test.ts`.
Tests (+12): square zone: inside/outside/on a hole; two polygons (disjoint parts); `zonesAt` with
two adjacent squares; `zonePath` of a unit square with identity projection = `"M0,0 L0,1 L1,1 L1,0 Z"`
(lat→y, lon→x as given by the stub projector); `distanceToBorder` 0.5 from the centre of a unit
square; `landTap` neutral at 10 px from a border with z = 1, a zone at 14 px; neutral when
`inCountry` false; ids: `zoneIdOf('g:costa#2') === 'costa'`, `zoneIdOf('x:a') === undefined`, `exampleIdOf('x:huaraz') === 'huaraz'`.
Done when: `npm run typecheck && npm run lint && npx vitest run trainer-app/src/services/trainer/__tests__/landscape.test.ts` pass.

### T4 · Interface strings — model: haiku · parallel with T2, T3
Change: `i18n/en.ts`, `i18n/be.ts`, `i18n/ru.ts`, `i18n/README.md`.
Do: add the keys of the i18n table verbatim, next to the `kind.tel.*`, `q.*`, `sub.*`, `fb.*`
groups; `land.*` after `credits.relief`. README: one terms row (see the i18n section above).
Done when: `npm run typecheck && npm run lint` pass.

### T5 · Engine wiring — model: sonnet · depends on: T2, T3
Read: `services/trainer/items.ts`, `practice.ts`, `services/practice/settings.ts`, `services/country/countryIndex.ts`, their tests.
Change: those four files and their tests.
Do: index fields (Contracts); `nameOf` (`g:` → zone name, `x:` → example name) first; `pool`:
Learn → `g:` ids; `name` → all `x:` ids; `find` → `g:<id>#0..2`; `progressKeyOf` strips `#n`;
`areaFilterShown`/`scopeCodes` exclude `land`; `tipText` for `g:`; `choicesFor` → the three `g:`
ids; `rightChoice` for `land`+`name` → `'g:' + example.zone`; `needsNextButton` true for `land`
`find` once waiting (like zone sets); `landRelief` setting; `fitKindToSet` keeps find/name.
Tests (+10): pool sizes on a 3-zone, 4-example fixture (3 / 4 / 9); progress key of `g:a#2` = `land|g:a`;
`nameOf` for both prefixes; `rightChoice`; normalize: `landRelief` default true, false kept, false without relief; area filter hidden for `land`.
Done when: `npm run typecheck && npm run lint && npm test` pass.

### T6 · Map layer and tap routing — model: sonnet · depends on: T5 · parallel with T7
Read: `components/map/MapView.tsx`, `app/Trainer.tsx`, `services/trainer/mapStyle.ts`, `services/trainer/geometry.ts`, `index.css` (tokens).
Change: those files plus `components/map/__tests__/MapView.test.tsx`.
Do: the Map contracts; `geometry.pos` for examples; Trainer `targetAt` for `land`: Learn →
`zonesAt` on the unprojected point (first zone or null); Practice `find` → `landTap` with
`inCountry = !!el?.closest('.dep')`, returning `{ unit: 'g:<id>' }` or `{ unit: null, neutral: true }`
passed to `practice.click`; hover tip on zones in Learn.
Tests (+4): `#lnd` hidden for `dep`, shown in Learn `land` with 3 `.lz`; in Practice no `.lz` visible before the answer; `#lx` has one visible dot in `name`.
Done when: `npm run typecheck && npm run lint && npm test` pass.

### T7 · Panels and the find-zone flow — model: sonnet · depends on: T5 · parallel with T6
Read: `components/panel/InfoCard.tsx` (`LearnInfo` :151), `PracticePanel.tsx`, `state/usePractice.ts` (`click`, `zoneDone`).
Change: those three, `components/panel/__tests__/` (new `LandCard.test.tsx`), `index.css` (`.lzchip`, `.lzimg`).
Do: the Panels contracts; `usePractice.click` for `land` `find`: neutral → feedback `fb.landInside`,
tone `mid`, no try; right → `landDone(o)` (waiting, feedback `fb.correct`/`fb.tryN` + zone name,
pending next 1400 ms on first try); wrong → `tries++`, flash `g:<tapped>`, feedback `fb.landWrong`;
3 wrong → reveal as `zoneDone` does. `name` reuses `choose`; after the answer feedback adds
`fb.landPlace` with the example's localized `why`.
Tests (+8): legend renders 3 chips with `aria-pressed`; selecting shows cues, exceptions, credit, sources; image error shows alt text; practice `find` neutral tap leaves `tries` 0; wrong then right gives outcome 1; `name` right answer shows the place and why.
Done when: `npm run typecheck && npm run lint && npm test` pass.

### T8 · Peru wiring, copy, smoke, docs — model: haiku (copy text supplied by T1) · depends on: T1, T5
Change: `data/peru/index.ts`, `data/peru/copy.{en,be,ru}.ts`, `scripts/smoke.ts`, `AGENTS.md`, `docs/backlog.md`.
Do: import `landscape.json`, set image `href`s with `new URL('./land/<id>.svg', import.meta.url).href`;
`sets` per P1; copy: `setLabels.land`, `tips.land`, `data.landZones|landExamples|landImages`, and
append (never replace) the credit sentence for the drawings and the zone method; smoke
`KINDS.land = ['find', 'name']`; AGENTS.md "What this is" adds landscape zones; backlog: phase 2
item → done line removed, open items moved.
Done when: `npm run validate:data && npm run typecheck && npm run lint && npm test && npm run build` pass.

### T9 · QA — model: sonnet · depends on: T6, T7, T8
Run `npm run build && npm run smoke -- peru france --shots --compare <baseline taken on main>`;
the `ux-expert` Playwright routine at 1280 px light and iPhone 13 dark, be/en/ru: Learn land
(legend, card, image, relief on), Practice both kinds through a round, neutral tap, keyboard 1–3,
language switch mid-round; WCAG AA of the overlay and chips in both themes; production chunk sizes
(Peru chunk growth, each SVG ≤ 20 KB). France and the other Peru sets: snapshot unchanged.

## Gates

- **G1 (owner, now):** P1–P12.
- **G2 (owner, after T1):** the render of zones over relief, the 24 examples and exclusions, the three drawings, zone texts in three languages.
- **G3 (Opus review, after T9):** diff review, screenshots, chunk sizes, licence notes in RESEARCH.md and the footer.
- **Owner (before merge):** screenshots and a phone pass.

Order: G1 → T1 ∥ (T2 ∥ T3 ∥ T4) → G2, T5 → T6 ∥ T7, T8 → T9 → G3.
