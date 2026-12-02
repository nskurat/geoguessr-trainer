# Spike: showing landscape on the map

**Status:** spike memo, 2026-12-02, revised after the critic review ([critic-review.md](critic-review.md)).
**Built** the same day after owner approval of D1 (relief on every set, toggled on the map):
`npm run build:relief`, `MapView` `ReliefLayer` and the `#zrel` button. Differences from §4 found while
building: the blend sits on the outer `#relief` group (the clipped inner group is isolated), the clip
uses one path per unit (France's paths start with a relative move), the dark theme lifts `--land`
while relief is on, and France passed the alignment gate (Alps, Pyrenees, Rhône valley in place).
**Question:** can the trainer show physical landscape (mountains, deserts, where it is green and
where it is not) on the map, and how should players use it?
**Roles:** geoguessr-pro (what players need to see), ux-expert (where it lives and how it looks),
an adversarial critic (what is wrong with the first draft). §9 lists what changed after review.

## 1. Verdict

**Yes for relief, cheaply. Not yet for "where it is green".** These are two separate answers.

1. **Relief layer (recommend building).**
   - What it is: a greyscale hillshade, blended over the existing map in Learn on every study set
     (regions, cities, rivers, name endings, roads), turned on with one map button.
   - Why: this is the owner's idea of combining landscape with the existing views. You learn a name
     together with the terrain around it: "Cusco is deep in the Andes", "the Mosel winds through
     uplands", "Piura is on the flat coast". In the game you use the link the other way round: you
     see the terrain and remember which names are near it.
   - Data: public-domain Natural Earth **SR_HR**, reprojected at build time into each country's
     projection.
   - Cost: **17–73 KB per country**, one fixed strength for all countries.
   - It keeps the region colours, the answer colours and every other fill as they are.
2. **Green / dry colour (do not ship in the relief layer).** Natural Earth's land-cover colours
   look right for Peru, but elsewhere they teach wrong things:
   - they paint the whole sierra grey-white ("the sierra is barren", a known myth);
   - they paint German and Polish farmland the same pale yellow as Peru's desert;
   - they come with no class table, so no legend can be sourced;
   - the land cover is roughly 2012 or older.

   "Where it is green" belongs in the approved [visual-meta](../../specs/visual-meta.md) `land` set:
   curated, sourced zones (Peru costa / sierra / selva first), shown one layer at a time. Optionally,
   the land-cover raster can sit there as an unlabelled backdrop, if geoguessr-pro signs it off
   per country (owner decision, §7).

This is an amendment to visual-meta, not a replacement: that spec reserved landscape for the
opt-in `land` set. A relief layer on every set is a **new owner decision** (§7, D1).

## 2. What players need to see (geoguessr-pro)

Once the country is known, the terrain and how green it is are often the first cut. A map helps
if it shows **contrasts a player sees from the road**; it misleads if it shows what a road view
does not, or draws sharp borders where there are transitions.

| Country | What matters | Relief shows it? | Value | Conf. |
|---|---|---|---|---|
| Peru | Desert coast, the Andes, the Amazon lowland; the altiplano; the dry-to-green eastern slope | Andes vs the flat coast and lowland: yes. Desert vs forest: **no**, needs the `land` zones | Very high | H |
| Guatemala | Volcanic chain, Pacific slope and lowland, highlands, dry east, flat Petén | Relief: yes. Dry east: no | High | M |
| France | Alps, Pyrenees, Massif Central; Mediterranean vs Atlantic greenness; the Landes | Relief: yes (France not yet built, §7). Greenness: no | Medium | M–H |
| Germany | North plain vs the uplands (Mittelgebirge) vs the Alps | Yes: the uplands and the Alps show at one fixed strength | Medium-low | M |
| Poland | Flat, with the Sudetes and Carpathians in the south | Yes, but there is little to show | Low | M |

The teaching claims come from each country's `RESEARCH.md` (Plonk It, Wikipedia); this spike
re-checked none of them.

- **Never:**
  - hypsometric tints (green = low), which read as vegetation and are wrong on Peru's desert coast;
  - single-date imagery;
  - Google coverage;
  - colours with names that no source supports.
- **Myths the map must not imply:**
  - "the whole sierra is barren";
  - "the selva has good coverage" (it has little: Iquitos is an isolated island);
  - "south Germany means Alps" (only a thin strip at the border).
- **Lowland rivers:** the Elbe, Oder and Amazon tributaries flow through flat land. Relief helps
  only for rivers in clear valleys (Mosel, Rhine gorge, Andean rivers), so do not claim more.

## 3. Prototype (what was built and measured)

Two scripts, both run with `sharp` installed in a scratch folder (not a repo dependency):
[`relief-proto.mjs`](relief-proto.mjs) for the first draft's land-cover raster, and
[`hillshade-proto.mjs`](hillshade-proto.mjs) for the recommended relief.

**Sources:** Natural Earth **NE1_HR_LC_SR_W v2.0.0** (relief + land cover, 323 MB zip) and
**SR_HR** (shaded relief only, 44 MB), both 1:10m, 21600 × 10800 px, equirectangular. They are
cached in the git-ignored `.cache/ne-raster/` (1.2 GB unzipped). They are public domain under the
[Natural Earth terms of use](https://www.naturalearthdata.com/about/terms-of-use/) (checked
2026-12-02). The README files in the zip state no licence and carry a generic site footer, so
the terms page is the record.

**Method:** for each output pixel, invert the outline's affine to `mercatorPlane`, then to
lat/lon, and sample bilinearly. The generated outlines have no rotation or shear, which the
critic confirmed.

**Relief, recommended** (SR_HR, value = min(1, (v/200)^1.3), one setting for every country,
single-channel):

| Country | Map units | Source km/px | Map km per unit | WebP, 1 px/unit | WebP, 2 px/unit |
|---|---|---|---|---|---|
| Peru | 419 × 616 | 1.83 | 3.5 | 27 KB | 73 KB |
| Guatemala | 585 × 616 | 1.79 | 0.8 | 20 KB | 40 KB |
| Germany | 458 × 616 | 1.16 | 1.5 | 14 KB | 31 KB |
| Poland | 617 × 585 | 1.14 | 1.2 | 7 KB | 17 KB |

![Relief at one fixed strength, multiplied over region-like fills and clipped to the outline](relief-only.jpg)

The fills and borders survive. The Andes, Guatemala's highlands, Germany's uplands and Alps, and
Poland's southern mountains read clearly at one strength. Flat land stays flat; this replaces the
first draft's per-country "boost", which exaggerated relief.

**Resolution:**
- The source pixel is ~1.1–1.8 km.
- All countries go soft once zoomed past about 2× (zoom goes to 14×; `services/trainer/view.ts`),
  Guatemala soonest.
- That is acceptable for a context layer. Higher resolution needs other data (§6).

**Land-cover raster, first draft, not recommended for the relief layer:**

![Peru, NE1](peru-ne1.jpg) ![Guatemala, NE1](guatemala-ne1.jpg)
![NE1 Germany and Poland, plus dark previews](ne1-germany-poland-dark.jpg)

Peru looks right at country scale. Germany and Poland read as yellow-and-green noise. In
Guatemala the dry east does not stand out.

**In-app check** (throwaway hack, reverted; it used the NE1 raster with fills at 12%):

![Peru regions, 1280 light](app-peru-1280-light.jpg) ![Germany rivers, 1280](app-germany-rivers-1280.jpg)
![Guatemala, dark](app-guatemala-1280-dark.jpg) ([phone, dark](app-peru-390-dark.jpg))

It showed three problems, all fixed by the relief design:
- the rectangle edge of the raster shows (fix: clip to the outline);
- the neighbouring countries are as vivid as the country itself (same fix);
- dark theme turns muddy at reduced opacity (fix: blend mode, below).

It also showed that labels keep their halos.

## 4. Engineering design

- **Asset:**
  - `npm run build:relief -- <id>` writes `public/relief/<id>.webp`, served with
    `import.meta.env.BASE_URL`, plus `data/<id>/relief.json` (plane bounds, `refLat`, source,
    version, settings).
  - The asset is single-channel greyscale with a **margin around the country**, so letterboxing
    and zoom-out (to 1.2×) never show an edge.
  - The output is committed like `outline.json`, because CI cannot fetch 370 MB.
  - Needs `sharp` as a devDependency (native binary; add it to `copilot-setup-steps.yml`) or a
    pure-JS decoder and encoder.
- **Placement:** bake in `mercatorPlane` coordinates and place with an SVG
  `transform="matrix(…)"` from the country's affine.
  - This is exact for the generated outlines.
  - France (svg-maps outline, projection fitted at runtime) also needs its fitted affine exposed:
    the `Projection` interface does not expose it today.
  - France's fit uses rough prefecture-to-box-centre anchors under a Mercator assumption. The
    raster would match the rivers but maybe not the coast, so **France is a go/no-go gate**:
    build it first and measure coast and Alps error before shipping any country.
- **Rendering:**
  - A new `<g id="relief">` drawn *after* `#land`'s fills, with `mix-blend-mode` on the
    `<image>`, clipped by a `clipPath` of the country outline. The smoke test selects by id, so a
    new group is safe; it never covers the hit-tested paths, because it has
    `pointer-events: none`.
  - Blend mode to test: `multiply` (light) and `soft-light` / `overlay` with a 50% grey neutral,
    which might let one asset serve both themes. CSS `filter` on SVG images is unreliable in
    Safari, so it is not used.
  - Check `mix-blend-mode` on SVG `<image>` in Safari/iOS.
- **Loading:** render the `<image>` only while Relief is on. CLAUDE.md's "hide with `display`"
  rule is for layers that must keep their children; a `display:none` image can still be fetched,
  so do not use it here.
- **Performance:** a clipped, blended image re-composites on every pan step. Measure pan
  frame time on a mid-range phone with the 2 px/unit asset. The fallback is 1 px/unit or no
  clip, with a baked margin fade instead.
- **Settings:** `relief: boolean`. `normalizeSettings` forces it off when the country has no
  `relief.json`, and in Practice (v1 is Learn-only).
- **Validation:** `validate:data` checks the asset exists, the bounds cover the outline plus
  margin, and the Natural Earth credit is present in every `copy.<lang>.ts`.
- **Tests:**
  - unit tests for the plane bounds, matrix and margin;
  - normalization tests (no relief, Practice);
  - a jsdom test that the button is hidden without relief;
  - smoke tests: relief-on shots per country, light and dark, 1280 and 390, plus a pan timing.

## 5. UX (ux-expert)

**Decision:** a **Relief** toggle in the map's button stack (＋ − ⤢ and a mountain icon), Learn
only.
- The icon is an inline SVG, not a font glyph: Archivo has no ⛰.
- It has `aria-pressed` and a `t()` label: "Relief", "Рэльеф", "Рельеф". The word is correct now
  that the layer is relief only; record it in `i18n/README.md`.
- A per-country setting, off by default, kept across sets.
- No legend is needed: shading is self-explanatory. Add a one-line note under the card: "Relief
  from Natural Earth, generalized" plus the credit in the footer.

```text
 [Regions] [Cities] [River valleys] …   [Learn | Practice]  Area ▾  Labels ▾
 +-------------------------------------------+   +---------------------------+
 |  region fills as today, hillshade blended |   | Cusco                     |
 |   ·Piura         over them, clipped to    |   | Region · Sur              |
 |        ·Trujillo  the country             |   | (later: "Landscape:" line |
 |      ^^^ Andes ^^^                        |   |  from the land set)       |
 |                    ·Cusco            [+]   |   +---------------------------+
 |        ·Arequipa                     [−]   |
 |                                      [⤢]   |   Relief: Natural Earth, generalized
 |                                      [▲]   |
 +-------------------------------------------+
```

- **Fills stay.** Region hues, answer colours, the current unit and out-of-scope greying are all
  fills (`services/trainer/mapStyle.ts`), so the relief is blended over them, never replacing them.
- **Not in Practice (v1).** Leitner records do not store whether relief was on, so it could become
  a crutch, and it does not train the game's direction (terrain → place). Revisit with a
  terrain → place question kind in the `land` set.
- **Phone:** the button joins the existing stack, so the control bar does not grow. Check label
  legibility over strong relief (Andes) at 390 px.
- **Accessibility:** the image is decorative (`aria-hidden`). Measure label contrast over the
  darkest relief in both themes. The original draft only asserted it.
- **Rejected:**
  - colour land cover on every set (teaches myths, B1);
  - a 15% fill tint (breaks region borders and answer feedback, M1);
  - a separate tab for the raster alone (splits the hook from the names);
  - Practice toggle (M2);
  - a control-bar select (crowds phones).

## 6. Licensing

- Natural Earth rasters are public domain and allowed by `docs/licensing.md`. Record the terms URL
  and the date in each country's `RESEARCH.md`, and add the credit to every `copy.<lang>.ts`.
- Higher resolution later:
  - GMTED2010 / SRTM hillshade (USGS, believed public domain; verify the release);
  - ESA WorldCover (believed CC BY 4.0);
  - Copernicus DEM, excluded until its own licence is checked.
- Excluded: OpenStreetMap land use (owner decision 2026-11-28); anything from Google.

## 7. Risks and owner decisions

1. **D1:** amend visual-meta so that a Learn-only relief layer appears on every set, in addition
   to the `land` set. This is a change to an approved spec.
2. **D2:** may the `land` set use the NE1 land-cover raster as an unlabelled backdrop under the
   zones, after geoguessr-pro signs it off per country? Or zones only?
3. **D3:** `sharp` as a devDependency.
4. **D4:** commit ~20–75 KB per country under `public/relief/`.
5. **France gate:** if the fitted alignment is poor at the coast or the Alps, France ships without
   relief, or waits for its own generated outline.
6. **Unmeasured:** pan performance, Safari blend modes, label contrast. Each is a gate in
   the implementation PR, not an assumption.

## 8. Next steps (if approved)

1. `build:relief` plus `relief.json` schema and validation; build France first (gate), then the
   rest. Unit tests.
2. The `#relief` group, the clip, the blend, the Relief button, `settings.relief` and
   normalization, i18n (en / be / ru), credit lines. Component tests.
3. Smoke: relief-on shots for every country and theme at 1280 and 390, and a pan timing.
4. `add-country` skill: add a "run build:relief, check the look" step.
5. Separately, by visual-meta: Peru's costa / sierra / selva zones in the `land` set, deciding
   D2. Then a card "Landscape:" line per place: hand-written and sourced, never derived from pixels.

## 9. Changes after the critic review

| Finding | Response |
|---|---|
| B1: land-cover colours teach myths, no legend source | Accepted. The relief layer is greyscale; colour moves to the `land` set, pending D2 |
| B2: silently amends visual-meta | Accepted. Stated in §1 and as D1 |
| M1: a 15% fill tint breaks meanings | Accepted. Blend over the fills instead |
| M2: the Practice toggle is a crutch | Accepted. Learn-only in v1 |
| M3: sizes ignore letterboxing and zoom-out | Accepted. Margin, clip, re-measured: single-channel relief is 17–73 KB at 2 px/unit |
| M4: "sharp at every zoom" | Corrected. Soft past ~2× |
| M5: France alignment unmeasured | Accepted. Go/no-go gate; the affine must be exposed |
| M6: the per-country boost is a made-up look | Accepted. One fixed strength, SR_HR only, no double shading |
| M7: performance and lazy load unchecked | Accepted. Render only when on; pan timing is a gate |
| Minor | Baked or blend-mode dark, not CSS filter; licence terms URL and date recorded; asset in `public/`; inline SVG icon; contrast to measure; lowland-river claim narrowed; `normalizeSettings` noted. Show the dataset's age in the UI: the card note says "generalized"; the year goes in the footer credit |

## 10. The built layer in the app

Screenshots of the relief layer as built (relief on, in the real app):
[Peru regions](relief-app-peru-regions-light.jpg), [Germany rivers](relief-app-germany-rivers-light.jpg),
[Peru cities zoomed in](relief-app-peru-cities-zoom-light.jpg), [Guatemala dark](relief-app-guatemala-dark-multiply.jpg),
[Poland on a phone, Belarusian](relief-app-poland-cities-phone-be.jpg).
