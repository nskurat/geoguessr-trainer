# Landscape: the relief layer and the `land` zone set

**Status:** built. The relief layer (2026-12-02, PR #42) on every set; Peru's costa / sierra / selva
`land` set (2026-12-11, PR #64), whose zone cards show linked Commons photos since 2026-12-12 (PR #67).
This record replaces the visual-meta spec, the landscape spike and its critic review, and the `land`
implementation plan; they are in git history (deleted 2026-12-12) with the prototypes and screenshots.
Cues tied to provinces (`vis`) are a separate set: [visual-cues.md](visual-cues.md).

## Principles (owner, 2026-11-28; still binding)

- A cue narrows a search, it never proves a place. Teach broad, repeated looks (relief, climate,
  vegetation) before furniture; national identifiers get a country tip, never a regional set.
- Never colour whole units to stand for a landscape: it teaches false borders. Zones have their own,
  deliberately approximate borders.
- **Learn-only unless solid:** M and L facts, and multiple-answer clues whose full list of units is not
  verified, stay Learn-only. Changing facts (road furniture, coverage) reach Practice only with two
  independent sources, confidence H and a "checked on" date, rechecked yearly.
- Coverage is never derived from Google's coverage overlay or screenshots: dated text facts or
  GeoNames points, sourced in RESEARCH.md. Never use Google imagery or guide images.
- **Licence test for a third-party dataset:** the exact release is public domain, CC0 or CC BY (any
  version); NC, ND, share-alike or unclear means excluded. Record URL, version, licence and date in
  RESEARCH.md; CC BY adds a credit to every `copy.<lang>.ts`. OpenStreetMap beyond roads is not used.

## Relief layer (every set, Learn only)

- Natural Earth **SR_HR** greyscale hillshade (public domain), reprojected by `npm run build:relief --
  <id>` into the country's projection, clipped to the outline, baked for light and dark, and
  multiplied over the existing fills: no fill or answer colour changes, no legend, no land-cover claim.
  One fixed strength for every country (never tuned per country); 17–73 KB per country as
  `data/<id>/relief.webp` (`sharp`, a devDependency).
- Toggled by the map's Relief button (`#zrel`); off in Practice, since progress does not record it.
- Pitfalls met while building: the blend sits on the outer `#relief` group (a clipped group is
  isolated); the clip uses one `<path>` per unit (France's paths start with a relative `m`); the dark
  theme lifts `--land` while relief is on. France's fitted outline passed the alignment gate (Alps,
  Pyrenees, Rhône valley).
- Rejected: Natural Earth's land-cover colours (critic review): they paint the whole sierra barren and
  German farmland the colour of Peru's desert, with no class table for a legend.

## The `land` set (Peru)

Decisions P1–P12, approved by the owner on 2026-12-11:

- **Set** `land` ("Landscape"), last in Peru's `sets`. Data in `data/peru/landscape.json` (English
  text; translations in `copy.<lang>.ts` `data.landZones` / `data.landExamples`); method, sources and
  the excluded places in `data/peru/RESEARCH.md` §9.
- **Zones** partition the country (shared borders, clipped to the outline): costa = desert and western
  foothills up to about 1,000 m, with the dry Piura–Tumbes plains; sierra = the Andes above that,
  dry inter-Andean valleys included; selva = from where continuous forest starts on the eastern slope
  (about 2,000–2,500 m, lower in the north) down into the Amazon. Not Pulgar Vidal's eight regions:
  finer than a player tells apart from a road. All three are confidence H, two sources each.
- **Learn:** zones semi-transparent with a hue and a pattern each, relief on by default
  (`landRelief`, separate from `relief`); a zone card with cues, exceptions and two Commons photos
  (the `vis` photo frame, credit and enlarge dialog). Example places are not shown.
- **Practice:** no relief and no overlay before the answer. `name` "Which zone?" on 24 curated places
  (8 per zone, each ≥ 40 km from a border, two sources each); `find` "Find the zone", each zone three
  times a round. A tap within 12 screen px of a border, off the country or on no zone is neutral
  (`LAND_BORDER_PX`, "tap well inside a zone").
- **Ids:** zone `g:<id>` (find copies `g:<id>#n` share one record), example `x:<id>`; progress
  `land|g:<id>`, `land|x:<id>`.
- **Not generalized yet:** a `VisualLayer` engine waits for the second country (P10).

## Roadmap

1. **Evaluation** of the Peru pilot by the owner (examples, a real phone).
2. **Guatemala's landscape groups** as the second `land` country (its Area filter groups); generalize
   the data shape then.
3. **Forest and green vs dry: spike first.** Sources that each measure one property, so a legend can
   say what the colour means: tree cover (MODIS VCF MOD44B, or Hansen `treecover2000`, CC BY 4.0) and
   greenness (MODIS MOD13 NDVI, or the CGIAR Aridity Index v3); licences to verify per release.
   Excluded until checked: Köppen–Geiger, WWF ecoregions, ESA WorldCover. Bake through `build:relief`,
   tint multiplied with the relief, then the myth checks (sierra as barren? farmland as desert?
   plantations as forest?). Green is not covered (Amazon, Petén): say it in text. UX: one Landscape
   button with a small menu rather than a second button (the button strip is narrow on phones).
   **Owner decision D2 (open):** may `land` use a colour raster as an unlabelled backdrop?
4. **A sourced "Landscape:" line** on region and city cards, in every copy; never from raster pixels.
5. **Terrain → place** questions in `land`.

Smaller: sharper relief for Guatemala (GMTED2010 7.5″), the real-iPhone check, `.webp` churn on a
`sharp` upgrade (all in `docs/backlog.md`).
