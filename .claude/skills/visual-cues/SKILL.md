---
name: visual-cues
description: Add or extend a `vis` set (regional visual cues with linked Wikimedia Commons photos) for a country — the visual cues test, the cue brief, Commons photos and licences, cues.json and translations, wiring, validation and photo QA. Use for visual, landscape, house or roof cues, cue photos, or a `vis` set, and to recheck or replace cue photos.
---

# Visual cues for a country

The set's design (scope, data contract, Learn and Practice) is `docs/specs/visual-cues.md`; this
skill is the procedure, built from Indonesia, Peru and Australia. `geoguessr-pro` judges which cues
are worth drilling; `ux-expert` owns how they show. Light path in `ai-sdlc` terms when the engine is
untouched (a new country's cues): spec in RESEARCH.md, owner gate, then data inline.

## 1. Verdict and brief (Opus, gate)

1. Run the `geoguessr-pro` **visual cues test** (≥ 4 H cues visible from the road, 3+ areas that
   match groups of units, adds to the sets already offered, free photos exist). Write the verdict as
   Build / Small set / Tip / Skip and update the triage table (spec §7).
2. In `data/<id>/RESEARCH.md`, a section "Visual cues (`cues.json`, <date>)": a table of cue,
   category (`landscape`, `plants`, `houses`, `roofs`, `roadside` only for furniture that differs by
   unit), `core` / `also` units, confidence, and the second source. **H needs two sources** (Plonk It
   plus Wikipedia or an official page); Plonk It alone is M and Learn-only. Practice needs ≥ 4 H cues.
   Before the gate, check every state or province in `core` and `also` against the source's text (count its name in the wikitext): the
   United States draft had four with no source. Where a source names only a region, say that the split into units is ours.
3. List what was left out and why (no free photo, national not regional, outside the scope).
   Read the Plonk It guide in a browser (`get_page_text`): it renders with JavaScript, so a plain fetch
   gets an empty page. Survey photos **before** the gate for `roadside` cues: small details (insulators,
   painted pole IDs) almost never have a free photo, and then the honest result is a dated tip, not cards
   (Brazil §13, India). Power utilities' own Flickr accounts are the best lead for poles (Grupo CEEE).
4. Owner gate: the cue list, the weaker photos, any new category or licence question.

## 2. Photos from Wikimedia Commons and Flickr

- Search Commons categories and file search for each cue; prefer road-level views that look like a
  panorama over landmarks and close-ups. One or two photos per cue; a cue with no usable photo may have a
  Street View spot instead (M, Learn-only; rules and the by-eye check: `docs/specs/street-view-links.md` §4).
- Flickr is a second source, and the larger one since NC is allowed (most Flickr CC photos are NC) ([photo-sources](../../../docs/specs/photo-sources.md)): find candidates in
  both with `npm run photos:find -- "<query>"` (a numbered contact sheet in `.cache/find/`), or a Commons category with `--category "<name>"`.
- **Use the script:** `npm run photo -- "<File>" "<Flickr page>" […]` reads author and licence from the API,
  checks the licence, prints the paste-ready `photos` entry and saves a 500 px preview in
  `.cache/photos/` to look at; `npm run photos:contact -- <country> [category]` renders the
  contact sheet. The steps below are what it does, for when it can't.
- Read the licence from the API, never from the page by eye (one call for up to 50 titles):
  `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=extmetadata|url&titles=File:A.jpg|File:B.jpg`
  - `extmetadata.LicenseShortName` → `licence`; `LicenseUrl` → `licenceUrl` (absent for public
    domain; for `{{Attribution}}` record the template page).
  - `Artist` is HTML: strip tags and talk links ("Ezagren (bicara / talk)" → "Ezagren").
  - Allowed: PD, CC0, Attribution, CC BY x, CC BY-SA x, CC BY-NC x, CC BY-NC-SA x, national ports
    (CC BY 3.0 AU). NC is allowed only because the site is not monetised: prefer a free photo when two are
    equally good, and list NC photos in the PR (`photos:summary`). Never ND, GFDL-only, unclear, Google imagery
    or guide images: Plonk It's CC BY-NC-SA does not cover its Street View crops (`docs/licensing.md`).
- **Look at every photo** (`Special:FilePath/<file>?width=500` into the scratchpad, then Read it):
  the cue must be visible and the photo must not show a sign or name that gives the place away.
  Commons serves fixed widths only (120 / 500 / 960; 640 returns 400).
- For the owner's review, a contact sheet of the chosen photos in `.cache/` (not committed).
- `alt` describes the photo neutrally and never names the place (titles often do: they are shown only
  after the answer).

## 3. Data and copy

- `data/<id>/cues.json` per the spec's contract (§2): stable kebab-case ids (progress keys
  `vis|<id>`), `core` non-empty and disjoint from `also`, `anchor` only for a very local cue,
  `confidence` H or M, `file` without `File:` or URL.
- `index.ts`: `import cues from './cues.json'`, `cues: cues as Cue[]`, and `'vis'` in `sets`
  (after the existing sets).
- Every `copy.<lang>.ts`: `setLabels.vis`, `tips.vis`, `data.cues[id] = { name, look, alt, anchor? }`
  in be and ru, the subtitle naming the cues if the others name their sets, and the footer line
  "Photos: Wikimedia Commons, credited beside each photo" (never remove an existing credit).
- Belarusian and Russian wording stays with Opus; record new terms in `i18n/README.md`.

## 4. Check

- `npm run check` (its `validate:data` step covers photos, licences, translations, counts); `smoke -- <id> --shots` (its `vis` kinds are `find` and `name`).
- Screens to look at: the cue card with one and with two photos, a province with several cues
  (gallery), the hover tip, the `find` prompt on a 390 px phone (photo beside the text), `name` tiles
  2 × 2, a dark-theme photo, the longest language.

## 5. PR

Body: the verdict, the cue table (category, core, confidence), photo licence counts, the cues left
out, the weaker photos, and the owner questions. Backlog: photos still wanted and M cues to promote
once a second source confirms them.

## Recheck or replace photos

Files can be deleted or relicensed on Commons. Run `npm run photos:recheck [-- <country>]` (every
photo of cues, landscape zones and the world's `meta.json`; prints only differences); a missing page or a licence outside the allowed list means a replacement
(§2) or dropping the photo; update the checked date in RESEARCH.md.

## Finding a Street View spot

In a browser, open `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=<lat>,<lon>&heading=0&pitch=10&fov=90`
on an ordinary street of the right town, then aim at the pole or house you see:

- Maps treats `fov` as the **vertical** angle. With the target `dx` px right of centre in a screenshot `H` px high,
  turn by `atan(dx / (H / 2 / tan(fov / 2)))` degrees. A 15° view is the closest.
- Read the panorama id from the final address (`!1s<22 characters>`), pin it, and open the finished link again.
- "Fotos 360", a person's name in the corner box, or an id starting `CIHM` is a user's photo sphere: move on.
- Guessed coordinates mostly land off the road ("No Street View imagery"). Take points from a route between two towns
  (`curl https://router.project-osrm.org/route/v1/driving/<lon>,<lat>;<lon>,<lat>?overview=full&geometries=geojson`, a few
  requests at a time; its next point gives the heading), and view six tabs per batch at 0.35 scale. Main roads suit landscape
  cues; for houses, crops and signs go straight to a known village, field or junction.
- **Start from a lead, not from random roads:** a guide's tip page links its example, which gives the road and what to look for. Then choose our
  own panorama and camera on that road (never store the guide's). Small roadside items are rarely found at random points.
- **Go slowly: one batch of six at a time, looking at each before the next, and about 30 panoramas a session.** Faster, Google asks for a robot
  check. Then stop: never solve it or switch browsers to avoid it. Record the leads in RESEARCH.md. The check can last into the next day, so
  open one panorama first, before preparing points; if the check is there, leave the tab open and ask the owner to pass it.
- **Houses and roofs:** trees hide them along main roads. Take small roads across open fields or wetland, and turn the camera to the nearest
  house in the same panorama before opening another.
- Stop after about ten tries per cue and put the cue in the backlog.
