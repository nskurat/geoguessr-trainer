# Licensing policy for content

The code is MIT (`LICENSE`). Everything bundled with the site (outlines, data, images,
fonts, text) is redistributed from a public repository, so it must allow that **without
adding terms beyond MIT**, and every credit it requires must be shown. Agents and humans
follow this policy for every new asset or data source; when in doubt, leave it out and ask
the owner on the issue or PR.

## Allowed

| Licence | Use | Obligation |
|---|---|---|
| Public domain, CC0 | Freely (e.g. Natural Earth) | Credit anyway as good practice |
| CC BY (any version; mostly 4.0) | Data, outlines, images (e.g. GeoNames, `@svg-maps`) | Credit line in the footer credits (`copy.<lang>.ts` `credits`) and, for images, beside the image |
| MIT, ISC, BSD, Apache-2.0 | npm packages and assets | Keep the copyright and licence notice with the asset |
| OFL (SIL Open Font License) | Fonts | Keep the font's licence notice |
| Our own work | Hand-drawn zones, drawings, research notes | Record the author and source in the country's `RESEARCH.md` |
| ODbL 1.0 (OpenStreetMap) | **Road data only**, in separate files (see below) | "© OpenStreetMap contributors" credit with a link to <https://www.openstreetmap.org/copyright> |

## Not allowed

- **Google Street View and Google Maps** imagery and data, including screenshots and traced
  shapes. Same for other commercial maps (Apple, Bing, Yandex, Mapy.cz).
- **NC** (non-commercial) content bundled in the repo, and **ND** (no derivatives) licences of any
  kind. Linked NC photos are allowed (below).
- Anything **without a clear licence**: images from guides (plonkit, geohints), blogs, search
  results, Reddit, YouTube stills. "Found on the web" is not a licence.
- **Share-alike** content bundled in the repo: CC BY-SA (most Wikipedia text, many Wikimedia
  Commons files), and ODbL (OpenStreetMap) data other than road data. Share-alike adds terms
  beyond MIT, so it needs the owner's explicit approval per item, recorded in the PR and in
  `RESEARCH.md`.
- GPL / LGPL / AGPL code or assets.

## OpenStreetMap road data (ODbL)

Approved by the owner on 2026-11-28 for road geometry and road numbers. **Not in use** since the
road-number set was dropped (2026-12-08, `docs/specs/roads.md`); the rules stand for any future road data.
ODbL allows any use, including commercial, but data derived from OSM must stay available under ODbL and be
credited. It does not affect the MIT code or our other data **as long as it stays in separate
files**:

- Put OSM-derived data only in files named `*.osm.json` (e.g. `data/<country>/roads.osm.json`)
  or in a folder of its own, and never merge it into another JSON file: combining it with our
  data would make the combined file ODbL.
- Record the extract in the country's `RESEARCH.md`: source (e.g. Geofabrik or Overpass),
  date, the tags or relations used, and how it was simplified.
- Add the OSM credit to `credits` in every `copy.<lang>.ts` of a country that uses it, shown in
  the footer: "Roads © OpenStreetMap contributors, ODbL" with the copyright link.
- The repository's licence note (README) says which files are ODbL.

Other OSM data (places, boundaries, land use) still needs the owner's approval.

## Linked photos (visual cues)

Decided in the session of 2026-12-09, when the owner asked for linked photos and said to go
ahead without questions; recorded here for the owner's review (`docs/specs/visual-cues.md` §6).

- Pictures of places (visual cues, landscape zones) are photos, not our own drawings (owner, 2026-12-12).
- Visual-cue, zone and Country meta photos are **linked** from Wikimedia Commons (`Special:FilePath`) or Flickr
  (static image URLs; owner request 2026-12-16, [photo-sources](specs/photo-sources.md)), never copied into the
  repository or the build, and shown unmodified (only the host's own thumbnail scaling).
- Allowed: public domain, CC0, Commons' `{{Attribution}}`, CC BY, **CC BY-SA**, **CC BY-NC** and **CC BY-NC-SA**
  (any version, national ports such as CC BY 3.0 AU included). Share-alike does not reach the repository because
  nothing is redistributed from it. Not allowed: ND, GFDL-only, no clear licence, Google imagery, guide images
  (Plonk It, GeoHints).
- **Non-commercial photos** (owner, 2026-12-16): the site is not monetised and the owner has no plan to, so linked
  NC photos are allowed. The condition is the site itself: no ads, paid tiers, sponsorship or other income. If that
  ever changes, every NC photo is replaced or dropped first; `npm run photos:summary -- <country>` lists the items
  with one. The MIT code licence is unchanged: NC photos are only linked, never bundled.
- **Guide images stay out under NC too.** Plonk It and GeoHints publish CC BY-NC-SA, but their roadside pictures are
  Street View crops, and Google's geo guidelines bar Street View screenshots for any purpose, non-commercial
  included (read 2026-12-16). A guide's licence cannot grant rights to Google's imagery.
- Credit beside every photo: author, licence (linked) and Wikimedia Commons (the file page, linked once
  the answer is shown); a footer line in every language says photos come from Commons. While a
  Practice question is on screen, the prompt photo's author waits for the answer too ("author shown
  after the answer"), because a name often tells the country (owner, 2026-12-15); the licence and the
  Commons credit stay visible, and the full credit appears with the answer.
- `cues.json` records the file title, author, licence and licence URL; `validate:data` checks them.
- Photos load from Wikimedia or Flickr (`live.staticflickr.com`, [photo-sources](specs/photo-sources.md)) only when shown,
  without a referrer: the only third-party requests the app makes, apart from a Street View panorama the player opens
  (below). Flickr photos follow every rule above,
  with the Flickr photo page in place of the Commons file page.
- **Official road-sign diagrams** (Commons SVGs of a country's sign designs, usually public domain as
  official works) may stand for a `signs` item in Country meta, linked and credited like a photo and
  labelled "Sign design"; a road photo is preferred when one exists (owner, 2026-12-13,
  `docs/specs/country-meta.md` §9), and for an item of the Road markers set, where the design is the question's picture (owner, 2027-01-01,
  `docs/specs/road-markers.md`). They are the real design, not our drawing.

## Street View links and embeds

A plain outbound link to a Google Street View spot is allowed (owner, 2026-12-16; `docs/specs/street-view-links.md`):
nothing of Google's is copied into the repository. The card may
also show Google's own panorama in an iframe, loaded only when the player asks (owner, 2026-12-18): Google's Geo Guidelines
allow embedding on a non-commercial website without permission, with the credit in the frame left visible. Choose our own spots; never copy a guide's list of them.

## Approved exceptions

- **CC BY-IGO 3.0** (Creative Commons Attribution 3.0 IGO, a CC BY port for intergovernmental
  organisations with an arbitration clause): approved by the owner on 2026-12-04 for Indonesia's
  province outlines (BPS – Statistics Indonesia via OCHA COD-AB on HDX, `data/indonesia/outline.json`).
  Also approved on 2026-12-29 for Kenya's county outlines (IEBC via OCHA COD-AB on HDX, `data/kenya/outline.json`),
  and on 2026-12-31 for Bangladesh's district outlines (Bangladesh Bureau of Statistics via OCHA COD-AB on HDX, `data/bangladesh/outline.json`).
  Same obligation as CC BY: the credit line with the licence link in every `copy.<lang>.ts`.
  Other CC BY-IGO data needs its own approval.

## Facts versus expression

Facts are not copyrightable: a city's coordinates, a river's length, which area code belongs
to which town, which region a plate letter stands for. Guides and Wikipedia are fine as
**references** for facts, cited in `RESEARCH.md`. Do not copy their **expression**: prose,
tips written in someone else's words, tables copied wholesale, their images or their maps.
Write tips in our own words, and build geometry from allowed data (Natural Earth, `@svg-maps`)
or draw it yourself from several sources, never by tracing one copyrighted map.

**Complete lists of facts are fine.** A list that simply records every item of an official
system in its natural order (all area codes of a country, all plate letters, all regions)
has no creative selection or arrangement to protect, so it may match a Wikipedia table
entry for entry. Cite the **primary source** (the regulator's numbering plan, the official
registry or decree) in `RESEARCH.md`, with Wikipedia as a secondary reference. What is not
allowed is copying someone's own selection, commentary or layout: a curated "most useful
towns" list, explanatory notes, or the table's prose.

## Wikimedia Commons

Commons hosts files under many licences; Commons itself is not a licence. For a file **bundled** in the
repository, check its page: CC0 / public domain / CC BY are allowed; CC BY-SA, GFDL and "fair use" are not
without owner approval. Record the file page URL, author, licence and any changes you made. Linked photos follow
"Linked photos (visual cues)".

## Recording and checking

- Country flags: [flag-icons](https://github.com/lipis/flag-icons), MIT, 4:3 SVGs;
  the copyright and licence notice is in `trainer-app/src/data/FLAGS-LICENSE.md` and ships
  with the site as `FLAGS-LICENSE.md`.
- Every source goes in the country's `RESEARCH.md` with its URL, licence and the date checked.
- Every required credit goes in `copy.<lang>.ts` `credits` for each interface language, and
  existing credit lines are never removed while the asset is used (AGENTS.md "Constraints").
- Bundled images (none today: the app links photos instead) would carry `source`, `author`,
  `licence`, `url` and `changes` in the data, checked by `npm run validate:data`. Linked photos follow
  "Linked photos (visual cues)".
- A new npm dependency: check its licence (`npm view <pkg> license`) before adding it.
- Reviewers (`review-agent-pr`) check this policy for every new asset or data source.
