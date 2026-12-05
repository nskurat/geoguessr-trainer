# Plan: road Practice rework, "near, then which" (issue #40 part 2)

Design: `docs/specs/roads.md` §2–3 (owner decision 11, 2026-12-05) and the test report
`docs/ux/roads-practice-test.md`. Baseline: 511 tests.

## Decisions

- Step 1 is graded by distance to the course (60 km), not by Land (border taps, city states).
- Step 1 exists only while the target is not drawn: no extra "skip" state for class 1 beyond
  `skipNear()` at question start; a direct hit after free zoom answers both steps.
- Step 2 frame centred on the tap, target kept in the inner 70 % (not centred on the target:
  gives the answer away).
- Blank shields are answer targets resolved in `resolveRoadTap` (screen radius 20 px), not DOM
  hit rects (the map handles taps by coordinates).
- Feedback never moves the map: scroll compensation on phones (`useAnchoredMap`), all practice
  sets. Rejected: overlay strip (covers candidates), reserved height (wastes space).
- Double tap zooms on every map (also fixes double answers in other sets); first tap never delayed.
- Class thresholds: one value per class for lines and shields (2: 220 km, 3: 100 km); keep 1.3×.
- Zoom cap: `max(14, fullKm / (deepestDrawKm / 1.5))`.
- The rule text in a near-miss and the hint stays the data's rule (it states a band, which is
  the point of the drill), even where it names Länder.
- Not in scope (backlog): neutral taps outside the Area scope; smaller phone zoom buttons.

## Contracts

`services/roads/tap.ts`
```ts
export const NEAR_TAP_KM = 60;            // step 1: right within this distance of the course
export const BLANK_TAP_PX = 20;           // a blank shield answers within this radius (40 px target)
export type RoadTap =
  | { kind: 'road'; id: string } | { kind: 'none' } | { kind: 'zoom' }
  /** Step 1: the target is not drawn; how far the tap is from its course, and where it was (map units). */
  | { kind: 'near'; km: number; at: Point };
export interface RoadTapInput {
  point: Point; z: number; lines: readonly LineItem[]; pointerType?: string;
  target?: string; targetDrawn?: boolean;
  /** Blank shields of the candidates (map units): a tap within BLANK_TAP_PX / z answers for the nearest. */
  blanks?: readonly { id: string; at: Point }[];
  /** Step 1: the target's parts (map units) and km per map unit at the tap; with targetDrawn false, the tap is graded by distance. */
  near?: { parts: readonly Point[][]; kmPerUnit: number };
}
```
Order in `resolveRoadTap`: (1) target given and not drawn → `near` ? `{kind:'near', km, at: point}` : `{kind:'zoom'}`;
(2) blanks within radius → nearest blank's id; (3) lines as today.

`services/roads/visibility.ts`: thresholds `2: { drawKm: 220, shieldKm: 220, minZoom: 1.3 }`,
`3: { drawKm: 100, shieldKm: 100, minZoom: 1.3 }`.

`services/trainer/roadView.ts`
```ts
export function fullWidthKm(projection: Projection, full: ViewBox): number;
/** The Roads set's zoom cap (÷ full width) for a country whose roads have `classes`. */
export function roadZoomCap(fullKm: number, classes: readonly RoadClass[]): number; // max(MAX_ZOOM, fullKm / (minFiniteDrawKm / 1.5)); MAX_ZOOM when none finite
export function roadViewState(projection, view, full, size, zoomCap = MAX_ZOOM): RoadView; // narrowest = fullKm / zoomCap
/** Step-2 / reveal / name frame widths in km by device (phone = map ≤ 600 px wide). */
export const ROAD_FRAME_KM = { find: { desktop: 180, phone: 150 }, name: { desktop: 200, phone: 170 } } as const;
export interface RoadFrameInput {
  target: readonly Point[][];  // map units
  at: MapPoint;                // frame centre wanted (the tap, or the target's box centre)
  widthKm: number;
  kmPerUnit: number;           // at `at`
  size: Size;                  // map px
  insetRightPx?: number;       // zoom buttons, default 64
}
/** A viewBox with the size's aspect, `widthKm` wide, centred on `at`, shifted so the target's
 *  point nearest `at` lies inside the inner box (15 % margins; right margin + inset). */
export function roadFrame(o: RoadFrameInput): ViewBox;
```
Remove `ROAD_ZOOM_CAP`.

`services/trainer/doubleTap.ts`
```ts
export const DOUBLE_TAP_MS = 300; export const DOUBLE_TAP_PX = 24;
export interface TapMark { t: number; x: number; y: number }
/** Whether `now` is the second tap of a double tap after `prev`. */
export function isDoubleTap(prev: TapMark | null, now: TapMark): boolean;
```

`services/trainer/round.ts` — `PracticeRound` gains
```ts
/** Roads, find: 'near' while the target may need step 1, 'road' once the road itself is asked. */
findStep: 'near' | 'road';
/** Roads, find: where step 2 is framed (map units); null when the round does not frame it. */
frameAt: MapPoint | null;
```
defaults `'near'`, `null`; `advance` in `usePractice` resets both per question.

`services/trainer/roadPractice.ts` — `roadFindStep(ix, r0, tap, now, finish, opts?: { bandAt?: MapPoint })`:
- `near` (not locked): `km <= NEAR_TAP_KM` → `findStep='road'`, `frameAt={x:at[0],y:at[1]}`,
  `nudge=null`, feedback `{ text: t('fb.roadNear'), tone: 'ok' }`, no flash.
  Else `tries++`, feedback `{ text: t('fb.roadFar', { km: roundKm(km) }) + (rule ? ' ' + rule + '.' : ''), tone: 'no' }`
  where `rule` = the road's first rule text (`roadHintText(ix, road).rule` over `road.rules`), `roundKm = max(10, round(km/10)*10)`;
  at `tries === 2`: hint as today, `findStep='road'`, `frameAt = opts.bandAt ?? null`.
- Reaching `locked` clears `pulse`.
- Everything else unchanged.

`services/trainer/roadStyle.ts` — `RoadStyle` gains `blank: boolean` (find, step 2: candidate
drawn, question not over, `round.findStep === 'road'`). Name kind: asked road as today; a road
in `round.choices` (not asked) → plain but `shield: false`; others → plain (no `faint`).

`services/trainer/roadShields.ts` — `RoadShieldMark` gains `blank?: true`; blank roads are
placed with focus priority and `always`, text `blankRef(ref)`; `shieldLayout`: desktop
`max: 20`, phone `max: 10`.
```ts
/** "A 7" → "A ?", "PE-1N" → "PE-?": the network prefix of a ref with a question mark. */
export function blankRef(ref: string): string; // ref.replace(/\d.*$/, '').trimEnd() + (endsWith('-') ? '' : ' ') + '?'
```
`services/roads/shields.ts` `placeShields`: a road's **first** shield tries fractions
`[0.5, 0.35, 0.65, 0.2, 0.8, 0.1, 0.9]` of its visible length; later shields keep today's
three spots.

i18n (en / be / ru):
| key | en | be | ru |
|---|---|---|---|
| `sub.roadNear` | Tap roughly where it runs. | Націсніце прыблізна там, дзе яна праходзіць. | Нажмите примерно там, где она проходит. |
| `sub.roadFind` (new text) | Tap the road: one of the blank shields. | Націсніце на дарогу: адзін з пустых шчытоў. | Нажмите на дорогу: один из пустых щитов. |
| `fb.roadNear` | Close enough. Now tap the road. | Блізка. Цяпер націсніце на дарогу. | Близко. Теперь нажмите на дорогу. |
| `fb.roadFar` | About {km} km off. | Міма, прыблізна {km} км. | Мимо, примерно {km} км. |

UI wiring:
- `usePractice`: `tapRoad(tap)` passes `bandAt` (centre of the union of `geometry.boxes` of
  `target.codes`); new `skipNear()` (findStep → 'road', frameAt stays null) and `clearNudge()`.
- `Trainer`: zoom cap from `roadZoomCap(fullWidthKm(...), classes)` once geometry exists;
  `roadViewState(..., cap)`; `roadTapAt` passes `blanks` (marks with `blank`) and `near`
  (when find and `findStep === 'near'`); `frameRoad` effect keyed on id, seq, locked, findStep:
  name → `roadFrame(name width, at = bbox centre)`; locked → `roadFrame(find width, bbox centre)`;
  find `road` with `frameAt` → `roadFrame(find width, frameAt)`; find `near` → start view
  (`zoomView`), then `skipNear()` if the target's class is drawn there (`roadViewState` of the
  start view); find `road` without `frameAt` → leave the view. Effect: `nudge === 'zoom'` and
  the target is drawn → `clearNudge()`.
- `PracticePrompt`: find sub = nudge texts as today, else `findStep === 'near' ? sub.roadNear : sub.roadFind`.
- `MapView` `up`: keep the last tap `TapMark`; on a double tap call `props.onZoom(0.5, e)`
  instead of `onTap`.
- `RoadShield`: `className={'sh ' + style + (blank ? ' blank' : '')}`; `RoadShields` renders a
  mark when its road's style has `shield || blank`.
- `state/useAnchoredMap.ts`: `useAnchoredMap(boxRef, key: unknown)`; `useLayoutEffect` on `key`:
  on `(max-width: 880px)`, when the map's document top moved since the last run and the prompt
  is above the map, `window.scrollBy(0, delta)`; store the new top. Trainer passes
  `[round?.feedback?.text, round?.hint, round?.nudge, round?.findStep]`.
- CSS: `.rdl.pulse .rk` → `--blue` dashed halo (`stroke-dasharray`), `@media (prefers-reduced-motion: reduce)` no animation;
  `.sh.blank` keeps the network fill; Roads-set borders dashed.

## Known pitfalls

- `getScreenCTM` is null on `display:none` elements; smoke must convert a hidden road's point
  through `#map`'s CTM and parse the `d` attribute.
- The `frameRoad` effect must not re-zoom when `skipNear` flips `findStep` (no `frameAt` → no-op).
- `keepQuizInView` is keyed to `round.seq`: never bump `seq` for a step change.
- `roadViewState` callers in tests pass no cap: default `MAX_ZOOM` keeps them valid.
- Smoke's road Learn snapshot for Germany changes (threshold, shields): compare other
  countries only, review Germany's diff by eye.

## Tasks

- **T0 (Opus, inline)** spec, plan, `RoadTap` type, i18n keys.
- **T1 (Sonnet)** tap, visibility, roadView (cap + frame), doubleTap, with tests. Parallel with T2.
- **T2 (Sonnet)** round, roadPractice, roadStyle, roadShields, shields, with tests. Parallel with T1.
- **T3 (Sonnet)** wiring: usePractice, Trainer, PracticePanel, MapView, RoadLayer,
  useAnchoredMap, CSS; component tests. After T1, T2.
- **T4 (Opus/Sonnet)** smoke update (class-2 near step, blank shields), QA run, after shots.

## Gates

- Opus looks at: phone full view (all nine trunk shields), a class-2 step-2 frame on phone and
  desktop (blank shields visible, target not centred), the hint halo vs the red flash, name with
  neighbours' shields, dark theme, Belarusian.
- `smoke --compare` against a `main` snapshot: only Germany's road Learn entries differ.

## Added after QA and review

- Smoke: find runs with every class (class 2 goes through step 1), misses tap a decoy's blank
  shield, and taps are spaced past `DOUBLE_TAP_MS` (two quick taps on one shield zoomed in).
- Reveal and red flash show real numbers (`roadStyle`: no blank once locked or flashed; the
  decoys get their shields back at the reveal).
- A far miss names the rule only before the hint does (`roadPractice`).
- First shield: 5 % steps from the middle, then the whole road when its first stretch is full
  (`placeShields`); phone full view 6 → 8 of 9 trunk roads.
- Step 1 after zooming in: a tap on no line is still a near tap (`resolveRoadTap`).
