# Street View links from Learn cards

**Status:** approved by the owner and built 2026-12-18 (the engine and Brazil's first six spots).

## 1. Why

Some cues are small (an insulator, a number painted on a pole) and no free photo shows them: Brazil's
roadside cues had no cards for that reason (`data/brazil/RESEARCH.md` §13). Google's imagery may never be
copied or shown here (`docs/licensing.md`), but a plain link to the spot may, and it shows the cue exactly
as the game does.

## 2. Decisions

1. **A cue may carry one Street View spot**, opened in a new tab from its Learn card. *Rejected:* an embed
   or a thumbnail (needs a key, brings Google's imagery and requests into the page).
2. **Learn only** (owner, 2026-12-16): in Practice the link gives the place away, so it is not shown there
   even after the answer.
3. **A cue may have a spot and no photo** (owner, 2026-12-18). It is then Learn-only (confidence M), and
   the link stands in the photo's place with a line that says why. *Rejected:* a photo always required
   (Brazil's roadside cues would stay a paragraph in the tip).
4. **Guides are a lead, not a source of spots** (owner, 2026-12-18): a guide's link may show the area and
   what the cue looks like; we then choose our own panorama and camera and check it by eye. *Rejected:*
   storing the guide's spots (a copied selection); never opening them (small details are not found).
5. **The panorama is pinned by id, with coordinates as the fallback.** Coordinates alone open whatever is
   nearest: in the first test, the inside of a phone shop from a user's photo sphere.
6. **First PR:** the engine and Brazil's roadside cues (owner, 2026-12-18). Other countries' cues and Country
   meta come later.

## 3. Data

`Cue.streetView` (`types/geo.ts` `StreetViewSpot`): `{ pano, lat, lon, heading, pitch, fov }`. The URL is
built in one place, `services/trainer/streetView.ts`, from Google's documented key-free Maps URL
(`map_action=pano`). `validate:data` checks the ranges, refuses user photo spheres, and requires a photo or a
spot for every cue and M for a cue without a photo.

## 4. Rules a later change must keep

- Only a link: no request to Google before the click, no key, no stored or shown imagery, no referrer.
- Every spot is opened through our own URL and looked at before it is committed: the cue is in the middle of
  the frame and can be recognised without moving. Record the place, the imagery date and the check date in
  the country's `RESEARCH.md`.
- Prefer recent imagery and Google's own panoramas. A browser shows no closer than a 15° view, so stand
  near small things instead of zooming.
- **Spots go stale.** When Google refreshes a street, an old link can open the new panorama with the old
  camera and miss the cue (seen on a guide's Recife link, 2026-12-18). No script can check this without
  a key: open a country's spots again whenever its cues are reviewed.

## 5. Open

- Spots for existing cues and the "photos wanted" lists, and for Country meta items (`MetaItem` has no
  `streetView` yet): `docs/backlog.md`.
