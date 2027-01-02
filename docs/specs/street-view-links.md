# Street View on Learn cards

**Status:** approved by the owner and built 2026-12-18 (the engine and Brazil's first six spots). Amended the
same day: the panorama also opens on the card, on click (owner). Twenty-six spots for Indonesia, Australia, India and
the United States, thirteen for Peru, and four new cues that
have a spot and no photo (three in Peru, one in Brazil), added 2027-01-01. Country meta items can carry a spot since
2027-01-01: seven do, four of them without a photo. Three spots for Bangladesh added 2027-01-02.

## 1. Why

Some cues are small (an insulator, a number painted on a pole) and no free photo shows them: Brazil's
roadside cues had no cards for that reason (`data/brazil/RESEARCH.md` §13). Google's imagery may never be
copied here (`docs/licensing.md`), but a link to the spot or Google's own embedded panorama may be used, and it
shows the cue exactly as the game does.

## 2. Decisions

1. **A cue may carry one Street View spot.** Its Learn card has a "Show Street View here" button that loads
   Google's panorama in an iframe on the card, and a plain "Open in Google Maps" link (owner, 2026-12-18;
   first built as the link alone). The panorama loads **only on click**: a load makes about 30 requests to Google,
   and most card views do not need it. *Rejected:* loading with the card; a stored thumbnail.
   - The iframe uses the address form of Google Maps' own "Share > Embed a map": free and without a key.
     *Rejected:* the Maps Embed API (a key in public code and a project with billing enabled).
   - That address form is undocumented and may change, so the link always stays beside the panorama.
   - Google's Geo Guidelines allow embedding Street View on a website without asking, and forbid screenshots
     (read 2026-12-18).
2. **Learn only** (owner, 2026-12-16): in Practice the panorama and the link give the place away, so they are not shown there
   even after the answer.
3. **A cue may have a spot and no photo** (owner, 2026-12-18). It is then Learn-only (confidence M), and
   the Street View block stands in the photo's place with a line that says why. *Rejected:* a photo always required
   (Brazil's roadside cues would stay a paragraph in the tip).
4. **Guides are a lead, not a source of spots** (owner, 2026-12-18): a guide's link may show the area and
   what the cue looks like; we then choose our own panorama and camera and check it by eye. *Rejected:*
   storing the guide's spots (a copied selection); never opening them (small details are not found).
5. **The panorama is pinned by id, with coordinates as the fallback.** Coordinates alone open whatever is
   nearest: in the first test, the inside of a phone shop from a user's photo sphere.
6. **First PR:** the engine and Brazil's roadside cues (owner, 2026-12-18). Other countries' cues and Country
   meta come later.

## 3. Data

`Cue.streetView` and `MetaItem.streetView` (`types/geo.ts` `StreetViewSpot`): `{ pano, lat, lon, heading, pitch, fov }`. The URL is
built in one place, `services/trainer/streetView.ts`: the link from Google's documented key-free Maps URL
(`map_action=pano`), the iframe from the same spot. `validate:data` checks the ranges, refuses user photo spheres, and requires a photo or a
spot for every cue and Country meta item, and M for one without a photo.

## 4. Rules a later change must keep

- No request to Google before a click, no key, no stored imagery. The iframe tells Google the site's origin only.
- The frame is never cropped or covered: Google's credit inside it is required. Never smaller than 200 px.
- The site stays non-commercial; otherwise Google requires its paid platform.
- Every spot is opened through our own URL and looked at before it is committed: the cue is in the middle of
  the frame and can be recognised without moving. Record the place, the imagery date and the check date in
  the country's `RESEARCH.md`.
- Prefer recent imagery and Google's own panoramas. A browser shows no closer than a 15° view, so stand
  near small things instead of zooming.
- **Spots go stale.** When Google refreshes a street, an old link can open the new panorama with the old
  camera and miss the cue (seen on a guide's Recife link, 2026-12-18). No script can check this without
  a key: open a country's spots again whenever its cues are reviewed.

- **Place names may show in a spot.** The ban on legible names (`country-meta.md` §7) protects Practice photos; a spot is Learn-only,
  and Google's own caption names the street. So direction signs can have a spot.
- **Look slowly.** 66 panoramas in about five minutes made Google ask for a robot check (2027-01-01). Never solve it or go
  around it with another browser: stop, record the leads, go on another day. The check can outlast a day: on 2027-01-02 it
  came on the first request, so open one panorama before planning a search. The owner may pass it in their Chrome: leave the tab open and ask.

## 5. Open

- Spots for existing cues and the "photos wanted" lists, Country meta's included: `docs/backlog.md`.
