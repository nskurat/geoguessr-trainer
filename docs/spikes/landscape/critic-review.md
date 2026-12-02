# Critic review: landscape spike

Reviewer: adversarial critic, 2026-12-02. This review covers the memo, `relief-proto.mjs`, the screenshots,
`.cache/ne-raster/*.README.html`, and the code it relies on. Findings are ranked by severity.

## Blockers

**B1. The land-cover colours and the legend teach the myths that §2 says to avoid.**
*Claim:* the legend shows "forest / farmland-grass / desert-bare / high mountain", and Peru reads at a glance.
*Problem:* NE1 uses a cartographic palette. In `peru-ne1.jpg` and `app-peru-1280-light.jpg` the whole sierra
is grey-white. That is the "barren/alpine" look, so it reinforces "the whole sierra is barren", which §2 lists
as a myth. The puna is brown grass and the eastern slope is green. Germany's and Poland's cropland is pale
yellow (`ne1-germany-poland-dark.jpg`). That is the same hue family as Peru's desert, so a player reads it as
"dry", while the memo says Germany is "green almost everywhere". The memo admits there is no class table (§7.1)
but still proposes named classes. visual-meta §1 requires every landscape proposition to have a source and a
confidence, and §2 requires "swatch **and** name". A raster legend meets neither.
*Fix:* do not ship a land-cover legend. Either (a) ship relief only: a greyscale SR_HR hillshade, with no
colour claims, and leave dry/green to the curated `land` zones; or (b) keep the colour but drop the class
names, add a caption ("generalized cartographic colours"), and have `geoguessr-pro` sign off each country.

**B2. The memo changes an approved spec but does not list that as an owner decision.**
visual-meta §2 decided that landscape is taught in an opt-in `land` set with reviewed data, and that "one
selected layer avoids stacking ambiguous unrelated classifications" (§3). A Terrain layer on every set, with
the `land` zones later stacked on top of the raster (§1.2), is a different product decision. §7.6 lists four
owner decisions, and this is not one of them.
*Fix:* add decision (e): amend visual-meta to allow a relief/terrain base layer. State how it stacks with zones
and hue fills, and record the amendment in the spec.

## Major

**M1. Turning the fills down to a 15% tint breaks the existing map meanings** (§4, §5).
- In the `reg` set, region borders exist only as fill differences, because the stroke equals the fill
  (`services/trainer/mapStyle.ts:74`). At 15% the regions disappear, so "borders stay" is false there.
- In Practice, revealed outcomes and the current unit are fills (`mapStyle.ts:62-63`), and out-of-scope units
  use `var(--off)` (`:57`). Only "selected or hovered" are exempted.

*Fix:* keep the outcome, current and out fills opaque. Give `reg` explicit region strokes when Terrain is on.
Better: multiply a greyscale hillshade *over* the existing hue fills (`mix-blend-mode: multiply` or a baked
alpha). The fills then stay as they are and none of this logic changes.

**M2. Having the toggle in Practice is unjustified.** Leitner records do not store whether Terrain was on, so
"solid" can mean solid only with the help of the terrain. The toggle also never trains the game's direction
(landscape → place); §1 admits this.
*Fix:* make it Learn-only in v1 (answer decision a). Leave landscape → place to a later `land` question kind.

**M3. The size numbers do not cover what the app actually shows.** The map is letterboxed with
`preserveAspectRatio="meet"`, and zoom-out goes to 1.2× the full width (`services/trainer/view.ts:18`).
In `app-germany-rivers-1280.jpg` the raster covers about half of the map box. To bake a margin that covers
this, the image needs roughly 2–3× the pixels. Add the dark variants (+60–90 KB each) and the boost, and the
"54–141 KB per country" and "~100 KB per country" figures (decision c) no longer hold.
*Fix:* clip the raster to the country outline and let the existing background show outside it. Or bake a small
greyscale margin separately. Re-measure the final variant × theme × country before asking for decision (c).

**M4. "Sharp at every zoom" (Peru) is false.** `MAX_ZOOM` is 14 (`view.ts:14`), and Roads goes deeper. At
2 px per unit, a 2× screen already shows about 1 raster pixel per device pixel at the full view. Every country
goes soft at about 2× zoom, because the source itself is 1.1–1.8 km per pixel.
*Fix:* state where each country starts to blur. Fade the raster out with zoom, or accept the blur and document it.

**M5. The France alignment is unmeasured and probably worse than "a few km".** France's affine is fitted by
least squares from *prefecture → department bbox centre* anchors, against a Mercator plane
(`services/geo/projection.ts:46-50`, `services/trainer/geometry.ts:131-136`). The projection of the svg-maps
outline is unknown. A shifted raster coastline under the outline coast is much more visible than a dot that is
off by a few km. The `Projection` interface does not expose the affine either. Note that rivers use the same
fit, so they will match the raster but not the outline.
*Fix:* make France a go/no-go gate. Draw the NE coastline over the svg-maps outline and measure the error. If it
is more than about 2 map units, fit the raster's affine to coastline/border vertices at build time.

**M6. The "boost" is a made-up look.** NE1_HR_LC_SR_W already contains shaded relief. The prototype multiplies
SR_HR on top (double shading) as `(shade / countryMedian)^1.6`. That exaggerates relative relief inside each
country, and it clips. In `boosted-relief.jpg`, flat Poland looks hilly. The settings are tuned per country, so
countries cannot be compared with each other.
*Fix:* use one fixed global strength, or a hillshade with stated vertical exaggeration from the hillshade-only
source. Mark it "relief exaggerated". Otherwise accept that Germany's relief is weak.

**M7. Pan/zoom performance and lazy loading have not been checked.** The memo puts an SVG `<mask>` built from
every outline path over a ~1–2 MP `<image>`. Both are re-rasterized on every `viewBox` change while panning.
CLAUDE.md also says layers "render every child and hide with `display`", but an `<image href>` hidden with
`display: none` may still be fetched.
*Fix:* bake the outside dimming into the raster, add `pointer-events: none`, and set `href` only when Terrain is
on. Measure pan fps on a mid-range phone, or with 4× CPU throttling.

## Minor

1. **Dark theme filter:** CSS `filter: brightness()` on an SVG child element is unreliable in WebKit/iOS. Prefer
   the baked variant or an SVG `feColorMatrix`, and verify on iOS Safari.
2. **Licence evidence:** the cached README does not state a licence. Its page footer says "© 2012. Natural Earth.
   All rights reserved." Record the terms-of-use URL and the date checked in `docs/licensing.md` and in each
   `RESEARCH.md`. Add the NE credit to `credits` in 5 countries × 3 languages, and have `validate:data` check it.
3. **Asset path:** "resolved with `BASE_URL`" implies `public/`, but the memo puts the file in
   `src/data/<id>/`. Use a hashed `?url` import, which also busts the cache when the file is rebuilt.
4. **Accessibility:** "AA in the prototype shots" was not measured. Check label contrast over the darkest
   hillshade in both themes. The green/yellow contrast is weak for deuteranopia. The ⛰ glyph is not in Archivo
   (use an SVG icon). "Рэльеф/Рельеф/Relief" mislabels a layer that also shows land cover.
5. **Data age:** NE1 v2.0.0 is from 2012 and its land cover is older. Say "generalized, c. 2000s" in the UI,
   not only in the memo.
6. **Valleys:** "each river sits in its valley" holds in the uplands, not on the North German Plain or in the
   Amazon at 1–2 km per pixel. Tone it down.
7. **Settings:** `normalizeSettings` holds only string enums (`services/practice/settings.ts:58-77`). Add
   `terrain: boolean`, and normalize it to `false` when `Country.relief` is absent (visual-meta: "normalize
   obsolete settings").
8. **Internal inconsistency:** §3's table reports a boosted Peru (141 KB) while the text says the boost is too
   heavy for Peru. Say which variant ships per country.

## What was checked and holds

- A new `<g id="relief">` before `#land` is safe for the smoke test. It selects by id and never by child
  position (`scripts/smoke.ts`).
- The generated outlines have diagonal affines (Peru, Germany, Poland, Guatemala), so the prototype's
  inverse projection is right for them.
- NE rasters are public domain under the NE terms, so they are allowed with no condition by
  `docs/licensing.md:13`.

## Simpler alternative

Ship a Learn-only **Relief** layer: SR_HR greyscale hillshade with one fixed exaggeration, clipped to the
country, baked for light and dark, and multiplied over the existing fills. It needs no legend, makes no
land-cover claims and changes no fill logic. It is smaller, and it avoids B1, M1, M2, M3 and M6. Dry vs green
then comes from the curated `land` zones, as visual-meta intended.

## Verdict

**Proceed with changes.** The relief half is sound and cheap. The land-cover legend, Practice availability,
the 15% tint and the size claims are not. Resolve B1 and B2 with the owner, gate on the France alignment (M5),
and re-measure sizes and pan performance before the implementation PR.
