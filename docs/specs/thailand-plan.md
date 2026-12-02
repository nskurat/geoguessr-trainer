# Thailand: implementation plan for the remaining work

The design decisions are in `trainer-app/src/data/thailand/RESEARCH.md` (sets, data, sources);
data, copy, registry and validator entries are done and `npm run validate:data` is clean.
Baseline: `npm test` = 57 files, 502 tests.

## Decisions

- Sets `dep`, `city`, `tel`; six official regions as the Area filter only; no `riv` (fails the
  rivers test), no `nom` (prefixes), no `road` yet. Owner agreed on skipping rivers, 2026-12-02.
- `plate` carries the Thai name · rural-road prefix (no new engine field now; backlog).
- be / ru `q.telFind` no longer inflects `{term}` (done).
- The outline render tool becomes `scripts/render-outline.ts` (was a scratch script), so every
  add-country run can look at the outline before building on it.

## Contracts

- `npm run render:outline -- <id> [--out <file.png>]` → `tsx scripts/render-outline.ts`.
  Reads `trainer-app/src/data/<id>/outline.json` (required), `riverCourses.json` and
  `cities.json` (each optional). Default output `.cache/render/<id>.png` (create the folder;
  `.cache/` is git-ignored). Draws: white background; unit paths fill `#eee`, stroke `#888`
  0.4; each unit's id as 4-unit grey text at its path's bbox centre; river courses as `#1565c0`
  polylines (width 1) with the river key at the first point; cities as `#c62828` circles
  (r 1.2 for tier 1, 0.8 for tier 2) with tier-1 names at 4 units. Scale ×3. Prints the path.
- Projection (copy exactly): `[x, y] = affine · [lon·cos(refLat°), ln(tan(π/4 + lat/2)) / RAD]`,
  i.e. `mercatorPlane` from `trainer-app/src/services/geo/projection.ts:9` then
  `x = a·px + b·py + c`, `y = d·px + e·py + f` with `[[a,b,c],[d,e,f]] = outline.affine`.
  Import `mercatorPlane`; do not reimplement it. If `affine` is missing, exit 1 with a message.
- PNG: `sharp` (already a devDependency, used by `scripts/build-relief.ts`) on the SVG string.

## Known pitfalls

- The working tree has the owner's uncommitted change in
  `trainer-app/src/components/map/MapView.tsx`: never edit, revert or stage it.
- An outline path may start with a relative `m`: draw each location as its own `<path>`.
- For the bbox centre, use the path's absolute coordinates only if easy; otherwise skip labels
  rather than parse relative commands wrongly (labels are optional).
- `npm run smoke` needs `npm run build` first.

## Tasks

### T1 · Outline render script — model: sonnet · parallel with: T2
Read: `scripts/build-relief.ts` (sharp usage, arg parsing), `scripts/build-locator.ts` (header
comment style), `trainer-app/src/services/geo/projection.ts:1-12`, `package.json` scripts.
Change: `scripts/render-outline.ts` (new), `package.json` (one script line, after `build:relief`).
Do: implement the Contracts above, with a header comment like the other scripts.
Done when: `npm run render:outline -- thailand` and `npm run render:outline -- peru` write PNGs
(Peru shows rivers); `npm run typecheck && npm run lint` pass.
Do not: add dependencies; touch other scripts or `trainer-app/`.

### T2 · Docs, i18n notes and backlog — model: haiku · parallel with: T1
Change: `trainer-app/src/i18n/README.md`, `docs/backlog.md`, `AGENTS.md`, `CLAUDE.md`. Exact
edits are in the dispatch prompt (copied from the Opus-written text). No other files.
Done when: `git diff --stat` lists only those four files.

### T3 · Checks, smoke test and screenshot QA — model: sonnet · depends on: T1, T2
Read: `scripts/smoke.ts` (header and options), `.claude/skills/ux-expert/SKILL.md` (Playwright
routine section only).
Change: nothing in the repo; screenshots and throwaway scripts in the scratchpad given.
Do:
1. `npm run typecheck && npm run lint && npm test && npm run validate:data && npm run build`.
2. `npm run smoke` (all countries) and `npm run smoke -- thailand --shots`.
3. Playwright against `npx vite preview --port 4179` (the build): Thailand Learn for `dep`,
   `city`, `tel` at 1280 px and 390 px (`devices['iPhone 13']`), light and dark, `?lang=en`,
   `be`, `ru`; plus one shot per language of the province info card after clicking Chiang Mai
   (Thai script must show, not boxes). Reach states via `geotrainer_thailand_settings`.
4. Click-test the small central provinces (Samut Songkhram 75, Samut Sakhon 74, Nonthaburi 12,
   Ang Thong 15, Sing Buri 17, Bangkok 10) in `dep` Learn at 1280 and 390 px: report which
   ones open their info card on a click at their label position.
Done when: report = command outputs (pass/fail counts), list of screenshot paths, the click
results, and anything that looks wrong (overlapping labels, unreadable text, page errors).
Do not: edit repo files; commit.

## Gates (Opus)

- Look at the screenshots: Bangkok-area labels readable, phone legend fits at 390 px, Thai
  script renders, relief lines up with the outline.
- Read the whole diff; then commit in logical steps and open the PR "Add Thailand".

## Added after QA (2026-12-02)

T3 passed every check, but at the full view the 77 province names overlap around Bangkok and in
the central plains (1280 and 390 px). Region labels already avoid this with `placeLabels`;
department labels never did, which no country with ≤ 25 units exposed.

**Decision:** department labels go through the same collision pass as region labels: the label
of the larger unit on screen keeps its place, others try `nudges` inside their own box, and
labels that fit nowhere get the `collide` class (as region labels do). Zooming in brings them
back. Rejected: a Thailand-only label rule (trainer code never names a country), or shorter
labels (place names are not abbreviated).

### T4 · Collision pass for department labels — model: sonnet · depends on: T3
Read: `trainer-app/src/components/map/MapView.tsx:140-190` (labelWidths measurement and the
`regionLabelPlacement` memo to copy) and `:390-400` (`#labD`), `trainer-app/src/services/trainer/labelCollision.ts`,
`trainer-app/src/index.css` (`.lab .collide`), `scripts/smoke.ts` header.
Change: `trainer-app/src/components/map/MapView.tsx` only (plus a test file if you add one).
Do:
0. Before editing: `npm run build && npm run smoke -- --snapshot <scratch>/before.json`.
1. Add `departmentLabelPlacement` (a `useMemo` beside `regionLabelPlacement`): only when
   `geometry` exists and `set === 'dep'`; one `LabelBox` per `geometry.departmentLabels` entry
   whose `departmentLabel(state, code)` is not null; `x = l.x * z`, `y = l.y * z`; size
   `estimateLabelSize(text, 10.5)` (the `#labD` font size in px); `priority` = the unit's box
   area `geometry.boxes[code].w * .h * z * z`; `alternatives = nudges(box, inside)` where
   `inside` tests the unit's own box (scaled by `z`), as the region memo does.
2. In `#labD`, offset each `<text>` by `moved[code] / z` and give hidden ones `className="collide"`.
   Keep the ids, `data-code`, element order and the `display` hiding unchanged.
3. `npm run build && npm run smoke -- --compare <scratch>/before.json` and `npm run smoke -- thailand --shots`.
Done when: `npm run typecheck && npm run lint && npm test` pass; Thailand's dep shots at 1280 and 390 px
show no overlapping names (some hidden is fine); report the `--compare` differences per country (France,
Germany, Peru, Poland, Guatemala) verbatim, so Opus can judge them.
Do not: change `labelCollision.ts`, region labels, city labels, CSS or any other file.
