# Photo sources: Flickr beside Wikimedia Commons

**Status:** asked for by the owner, 2026-12-16 ("write the Flickr spec and add more materials");
approved by the owner and built the same day (PR #82: §2 as recommended, the footer wording in §4). Roles: the `visual-cues` and `country-meta` skills
find photos with it.

## 1. Why

Wikimedia Commons has few roadside photos outside Europe. Country meta's first pass found no
usable photo of Guatemala's painted poles, Ecuador's ladder poles, Thai pole holes or Indian pole
tops (`trainer-app/src/data/world/RESEARCH.md`), so poles had one item. Flickr holds far more
travel photos from those roads, many under the same Creative Commons licences we already allow.

## 2. Decisions

1. **Flickr is a second linked host.** Photos are linked from `live.staticflickr.com`, never
   bundled, credited beside each photo like a Commons photo: "Photo: author · licence · Flickr",
   linking the photo page once the answer is shown. *Rejected:* bundling copies (breaks the
   "linked, never bundled" rule and puts share-alike images in the repository).
   - Flickr's terms let user photos be "linked to and republished by others" under each photo's
     licence (<https://www.flickr.com/help/terms>, read 2026-12-16). The app makes no Flickr API
     call: it only loads the images. The API terms' rules (30 photos a page, no replacing Flickr)
     concern API apps; we stay well inside them anyway (a page shows a few photos, linked back).
   - Static image URLs are stable: `https://live.staticflickr.com/<server>/<id>_<secret>_<size>.jpg`,
     cached for a year, open to any site (checked 2026-12-16).
2. **Allowed licences are the same as for Commons:** CC BY, CC BY-SA (any version), CC0 and
   public domain (Flickr's "Public Domain Mark"), and since 2026-12-16 **CC BY-NC and CC BY-NC-SA**
   (owner: the site is not monetised; `docs/licensing.md` "Linked photos"). NC matters most on Flickr,
   where most CC photos carry it; Commons hosts none. Not ND, not "All rights reserved". `photos:find`
   asks Openverse for NC too; `photos:summary` lists the items with an NC photo, to replace them all if
   the site ever earns money.
3. **Data shape.** A Flickr photo is a `CuePhoto` whose `file` is `flickr:<server>/<id>_<secret>`
   and whose `page` is the photo page (`https://www.flickr.com/photos/<owner>/<id>/`); `page` is
   required with `flickr:` and refused otherwise. Sizes: thumb `_m` (240 px), mid `_w` (400),
   card `_z` (640), full `_b` (1024). *Rejected:* a separate `flickr` object (every place keyed
   by `file` would change).
4. **Checks without an API key.** The scripts read a photo's author, licence and licence URL from
   Flickr's public oEmbed endpoint (`https://www.flickr.com/services/oembed/?url=<page>&format=json`):
   - `npm run photo -- <Commons file | Flickr photo page>` prints the paste-ready entry for either;
   - `photos:recheck` checks Flickr photos as it checks Commons files;
   - `npm run photos:find -- "<query>" [--source flickr|wikimedia]` searches both through
     **Openverse** (`api.openverse.org`, no key, licence filter applied) and writes a contact sheet
     of candidates to `.cache/find/`, so research needs a look at one image, not dozens of pages.
     Openverse is only a search tool; the photo is linked from where it lives.
5. **Privacy.** Images load without a referrer, only when shown, as today. The app now contacts
   two image hosts (Wikimedia and Flickr) and nothing else.
6. **Deferred:**
   - **Mapillary** (street-level, best coverage of the roads we teach): every request needs an
     access token, and neither its licence nor the lifetime of its image URLs could be confirmed
     from its docs (2026-12-16). Revisit with its terms page read by a person.
   - **Panoramax** (France): the licence differs per instance; revisit for France only.
   - **Unsplash, Pexels:** their own licences, not CC, restrict collections like ours. Never.
   - **Google imagery, guide images (Plonk It, GeoHints):** never (`docs/licensing.md`).

## 3. Rules a later change must keep

- Every Flickr photo passes the same tests as a Commons photo: allowed licence, no legible place
  names or plate codes, credit beside the photo, the author hidden until the answer in Practice.
- A Flickr photo's author is the Flickr account name as oEmbed gives it (the photographer's chosen
  credit if the description asks for a different one).
- If an owner deletes or relicenses a photo, `photos:recheck` reports it; the entry is dropped or
  replaced, never kept on a cached copy.

## 4. Open

- Owner: a Flickr API key for search by place (scripts only, from an environment variable;
  backlog), yes or no.
- Later: Mapillary and Panoramax (§2.6).
