# Phone map: buttons beside the map, a box as tall as the view

**Status:** approved by the owner and built 2026-12-31 (ux-expert).

## Why

On phones the zoom buttons float over the map's bottom right corner, 44 px wide and about 194 px tall with Relief.
Measured in all 16 countries at 390 × 664 and 375 × 553 (Learn, full view):

- **They hide what the player must tap.** At least a quarter of the unit is covered: Corsica (2A 83 %), the ACT (91 %),
  New South Wales (36 %), Papua (75 %), Lubelskie (51 %), Moravskoslezský (50 %); New Jersey on the small phone (92 %).
- **They hide labels** in 14 of the 16 countries (units or cities; not Thailand and Ecuador).
- **Wide countries waste the box.** Its height is fixed (58vh): Indonesia's land is 131 px tall in a 385 px box.

## Decisions

1. **The buttons get their own strip at the bottom of the map box** (≤ 880 px): one row, right-aligned, 44 px buttons, in a
   56 px strip. The map is drawn above the strip and never under it, at any zoom. The strip keeps the sea colour, with a `--line`
   top border, so land cut off by it when zoomed in reads as an edge.
   Rejected:
   - *a row floating over the map:* it only moves the problem (Cần Thơ and Sóc Trăng covered 100 %, Thailand's far south, Tasmania);
   - *the emptiest corner per country:* it fails once zoomed in, and the buttons would move between countries;
   - *no buttons, pinch only:* a one-handed player and assistive technology need them.
2. **The box is as tall as the framed view needs:** box width × the view's height ÷ width, plus the strip; at least 300 px, at most
   `max(64vh, 360px)`, strip included. The framed view is the one the Area or River filter sets, not the player's own zoom.
   Rejected:
   - *the country's outline for every Area:* a tall Area in a wide country would shrink (Sumatera to 64–91 % of today's
     size, most US regions to 53–74 %, depending on the minimum height);
   - *58vh with the strip inside:* every tall country gets about 15 % smaller at 390 px;
   - *58vh plus the strip:* on a small phone a multiple-choice question and the map overflow the screen by up to 51 px (34 today).
3. **The height changes only when the player changes country, set, Area or River.** Never on zoom, pan, a pick, an answer
   or a new question: nothing moves under the finger.
4. **Every set, Learn and Practice, and the world page.** Desktop (> 880 px) stays as it is.

What it costs: tall countries are drawn about 4 % smaller at 390 px, and up to about 15 % smaller on a 375 × 553 screen, where
the box cannot grow without pushing the question off.

```
 390 px, Indonesia, today          proposed
┌──────────────────────┐          ┌──────────────────────┐
│                      │          │                      │
│  ~~ land ~~~~~~ [+]  │          │  ~~ land ~~~~~~~~~~  │
│  ~~~~~~~~~~~~~~ [−]  │          │  ~~~~~~~~~~~~~~~~~~  │
│                 [⤢]  │          ├──────────────────────┤
│                 [▲]  │          │      [+] [−] [⤢] [▲] │
└──────────────────────┘          └──────────────────────┘
        385 px                            300 px
```

## Rules

- Nothing is placed over the map on a phone except the tooltip and messages.
- Button order, names, ids (`zin`, `zout`, `zre`, `zrel`) and the 44 px size stay. Practice has no Relief button; the strip
  keeps its height.
- The question and the map fit on one 390 × 664 screen in every language, multiple choice included; on a 375 × 553 screen they
  overflow by no more than today.
- The height is plain CSS fed by the framed view's proportions (`--frame`); no country is named.

## Hand-off

- State: `useMapView` owns the framed view (`framed`, set by `frame`) next to the current one; `Trainer.tsx` `zoomView` sets it. Fitting a pick (a cue, a unit)
  changes only the current view.
- `MapView.tsx` passes the proportions to `.mapbox`; `index.css` replaces the 64vh and 58vh phone heights. `#map`'s own box is
  what is measured (`setSize`), so labels, hit areas and tooltip placement follow it.
- QA: `smoke:tap` in every country (built: Corsica, Alpes-Maritimes, New Jersey, Delaware, the District of Columbia, the ACT and Papua now answer); 390 and 375 px, and a phone on its side (844 × 390); be and ru; dark; Indonesia → Sumatera → back; a round answered to
  the end without the map moving; the desktop snapshot unchanged (`smoke:main`).

## Open

- Not fixed here (town names since 2027-01-02: `sideEdges` in `labelCollision.ts`; the rest in the backlog): names cut at the map's side edges (US coast cities, Bratislava, Mandera), and tiny units with no visible
  point (Puducherry, Lakshadweep). They need a label rule and an inset, not a layout.
- Measured in Chromium with iPhone emulation. Safari's `vh` counts the screen without its toolbars, so the box is taller there:
  check on a real iPhone.
