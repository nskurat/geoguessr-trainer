# Vietnam — implementation plan

Design: `trainer-app/src/data/vietnam/RESEARCH.md` (owner gate passed 2026-12-02, grouping B).
Baseline: 502 tests, 57 files.

## Decisions

- `dep` = the 63 provinces before 1 July 2025 (Natural Earth admin-1, ISO 3166-2 suffix ids, codes
  hidden). Not the 34: imagery, addresses and both code systems resolve to the 63.
- `regions` = 8 traditional regions, **Area filter only** (no `reg` in `sets`). Not the 34 new
  provinces (owner 2026-12-02: weak filter, 11 single units).
- The province since 2025 is an info-card line from a new optional `Department.successor`, labelled
  by `CountryCopy.successorLabel`. Not a second grouping level (engine has one; backlog).
- `sets: ['dep', 'city', 'tel']`. No `riv`, `nom`, `road` (RESEARCH.md §3).
- `tel`: 10 zones `020`…`029` (`024` Hà Nội, `028` TP HCM alone); each other province's last digit
  in `localPrefixes` (map label "4", card "0214"). Pre-2017 codes: tip only, per-province → backlog.
- New `PhoneData.localPrefixJoin` (default `' '`, Vietnam `''`) so the card and tooltip print
  "0214", not "021 4". Not full codes in `localPrefixes` (63 map labels "0214" would crowd the map).
- `plate` = plate codes before 2025 per old province; label "Plate codes (to 2025)".

## Contracts

`types/geo.ts`:
```ts
// Department, after `plate`:
  /** The unit it belongs to since a later reform (Vietnam: its province since 2025); shown on the info card, never quizzed. */
  successor?: string;
// PhoneData, after `localPrefixes`:
  /** Text between the zone and a local prefix when printed together; default ' ' (France "01 40"), '' for "0214". */
  localPrefixJoin?: string;
// CountryCopy, after `plateLabel`:
  /** Label before `Department.successor`, e.g. "Since July 2025, part of". */
  successorLabel?: string;
```
`services/country/schema.ts`: `successor: nonEmpty.optional()` (DepartmentSchema),
`localPrefixJoin: z.string().optional()` (phone schema), `successorLabel: nonEmpty.optional()`
(CountryCopySchema). In `validateCountry`, beside the `plateLabel` checks (`schema.ts:469`), the
same two rules for `successorLabel` / `successor`: warning "copy.<lang>.successorLabel is set but no
department has a successor"; error "copy.<lang>.successorLabel must be set exactly when copy.en.successorLabel is".
Plus an error when some department has `successor` and `copy.en.successorLabel` is missing:
"departments have a successor but copy.en.successorLabel is missing".

`services/trainer/items.ts`: `export const localCode = (ix: CountryIndex, zone: string, p: string) => zone + (ix.country.phone.localPrefixJoin ?? ' ') + p;`
used by `tipText` (`items.ts:106`: zone + each prefix via `localCode`, joined '/') and
`InfoCard.tsx:61` (`local.map((p) => localCode(ix, z, p))`). France output unchanged.

`InfoCard.tsx` default department card, after the plate line:
```tsx
{successorLabel && d.successor && (
  <p>
    {successorLabel + ' '}<b>{d.successor}</b>
  </p>
)}
```

Copy (Vietnam only, in `copy.<lang>.ts`): `successorLabel` en "Since July 2025, part of",
be «З ліпеня 2025 у складзе», ru «С июля 2025 в составе»; `plateLabel` en "Plate codes (to 2025)",
be «Коды на нумарах (да 2025)», ru «Коды на номерах (до 2025)»; set labels en
"Provinces (to 2025)" / "Cities" / "Area codes", be «Правінцыі (да 2025)» / «Гарады» / «Тэлефонныя
коды», ru «Провинции (до 2025)» / «Города» / «Телефонные коды».

Data files in `data/vietnam/`: `outline.json`, `departments.json` (63), `regions.json` (8, keys
`nw ne rrd nc scc ch se mk`), `cities.json`, `phone.json` (with `localPrefixJoin: ""` and
`localPrefixes`), `flag.svg`, `locator.json`, `relief.json` + `relief.webp`, `copy.{en,be,ru}.ts`,
`index.ts` (pattern: `data/thailand/index.ts`).

## Known pitfalls

- NE names VN-39 "Đông Nam Bộ", VN-53 "Đông Bắc", VN-66 "Đồng Bằng Sông Hồng": these are Đồng Nai,
  Bắc Kạn, Hưng Yên — override by id in `build-outline.ts` `nameOverrides` (keyed by NE name).
- Hà Nội / TP HCM have no single local prefix (operator digit): no `localPrefixes` entry.
- `build:relief` loads the country from the registry: write `index.ts` without `relief`, register,
  build, then import relief.
- Department labels: collision pass exists (Thailand T4); check the deltas at full view.
- Keep text runs as one text node (`label + ' '` then `<b>`), as the plate line does.

## Tasks

### T1 · Engine: successor line and local-prefix join — sonnet · parallel with T2
Read: `types/geo.ts` (Department, PhoneData, CountryCopy), `services/country/schema.ts:25-95,455-480`,
`services/trainer/items.ts:50-110`, `components/panel/InfoCard.tsx`, the tests in
`services/country/__tests__/schema.test.ts`, `components/__tests__/LearnPanel.test.tsx`,
`services/trainer/__tests__/items.test.ts` (if present).
Change: those source files and tests.
Do: the Contracts above, exactly.
Tests (+≥6): schema — successor + successorLabel valid; label without any successor → warning;
label in en not be → error; successor without en label → error. items — `localCode` with no join →
"01 40"; with `''` → "0214"; `tipText` for tel uses it. InfoCard (LearnPanel test) — a department
with `successor` and a copy with `successorLabel` shows "Since July 2025, part of Lâm Đồng"; without
the label nothing.
Done when: `npm run typecheck && npm run lint && npm test` pass (≥508); `npm run validate:data` 0 errors.
Do not: touch `data/`, i18n catalogues, other components; no new dependencies.

### T2 · Data (Opus, inline)
Outline entry + `build:outline`, render check; departments (prefecture, plate, successor), regions,
phone, cities (GeoNames), flag (flag-icons 4x3/vn.svg); sources and checks in RESEARCH.md.

### T3 · Copy en/be/ru (Opus, inline) · after T2
Terms, tips (dep, city, tel), phoneHint, credits (Natural Earth, GeoNames CC BY), labels above.

### T4 · Wiring — sonnet · after T1–T3
`index.ts`, `data/countries.ts` entry (flag URL), `scripts/validate-content.ts`, `FRAMES` in
`scripts/build-locator.ts` (SOUTHEAST_ASIA), `build:locator -- vietnam`, `build:relief -- vietnam`,
import relief. Done when: typecheck, lint, test, validate:data (0 errors), build pass.

### T5 · Docs — haiku · after T4
AGENTS.md + CLAUDE.md country list ("…, Thailand and Vietnam"), backlog entries (RESEARCH.md §9) and
a settled-decision line, i18n README terms (правінцыя, у складзе).

## Gates

- Opus looks at the render (outline, three renamed units) and the relief alignment.
- QA (sonnet): ai-sdlc stage 3 matrix + RESEARCH.md §8 checklist; smoke `--compare` vs main for
  the other six countries (the join change must not alter France's text).

## Added after QA

QA (2026-12-02): tel Learn zone labels overlap each other and the prefix digits (024 on 022, 028 on
027, worst at 390 px); tier-1 city labels overlap at full view.

### T6 · Tel labels through the collision pass — sonnet
Read: `components/map/MapView.tsx:150-215` (region and department placement) and `:380-400` (`#zl`,
`#lp`), `services/trainer/labelCollision.ts`, `services/trainer/geometry.ts:180-195`,
`components/__tests__/MapView.test.tsx`.
Change: `MapView.tsx`, `MapView.test.tsx` (and `labelCollision.ts` only if a helper is needed).
Do: one `placeLabels` pass when `set === 'tel'` over zone labels and prefix labels together, in
screen px like `departmentLabelPlacement`. Zone labels: font size as drawn
(`(ix.phoneZones.length <= 8 ? 30 : 15)`), priority = 1e9 + summed on-screen box area of the zone's
departments (all zone labels before any prefix), alternatives = `nudges` inside any box of the zone.
Prefix labels: font 8, priority = the department box area, alternatives = `nudges` inside its box.
Apply like department labels: `className="collide"` when hidden, `x/y` plus `moved` offset / z.
Keep the `#zl` / `#lp` ids, group order and `display`-based layer hiding unchanged.
Tests: MapView jsdom — with tel set, every `#zl text` and `#lp text` still renders (count unchanged)
and the layer groups keep their ids; a `placeLabels` unit case: two zone boxes at the same point →
the lower-priority one moves or is hidden.
Done when: `npm run typecheck && npm run lint && npm test` pass.
Do not: touch data, other sets' placement, CSS, or the smoke script.

### T7 · Fewer tier-1 cities (Opus, inline)
Tier 2 for Hạ Long, Hội An, Vũng Tàu, Rạch Giá, Phan Thiết (each crowds a bigger neighbour's label).
