# Road markers: which state numbers its roads like this

**Status:** approved by the owner 2027-01-01 as proposed, all three points of "Settled" below; not built yet (the owner builds it later). Country: the United States.

## Why (geoguessr-pro)

Every US state numbers its own roads and puts the number on a marker of its own design. A player who sees one
knows the state, or a handful of states, without reading a town name. The trainer only mentions this in the States tip.

**Against the road-number decision** ([roads.md](roads.md)): that set was dropped because a number shows mostly at junctions and the
drill cost more than it saved. Markers stand in the same places (after junctions too), but the gain differs: there the player had to find
one road out of 64, here the shape alone gives the state. The number itself is not taught.

The 48 designs on our map were compared in Wikipedia's gallery (Numbered highways in the United States, read 2027-01-01):

| Look-alike group | Items | States |
|---|---|---|
| State outlines | 9 | AL, AR, FL, GA, ID, MO, OH, OK, SD (green) |
| Plain shapes | 9 | circle (DE, IA, KY, MS, NJ); square (CT, MA, ME, WV); OR, VA, NY, PA, WI; the diamonds of MI and NC |
| Symbols | 6 | CO flag, KS sunflower, NH rock profile, NM red sun, UT beehive, WA Washington's head |
| State written on it | 17 | AZ, CA, IL, IN, LA, MD, MN, MT, NE, NV, ND, RI, SC, TN, TX, VT, WY |

## Decisions

1. **A study set of its own, "Road markers",** beside Visual cues. Rejected: items in `vis` (41 markers would bury its 21 cues); a tip only
   (it can't show shapes).
2. **24 items are asked, 17 are in Learn only.** A marker that says TEXAS or "R.I." answers itself. Rejected: asking all 41; hiding the
   name on the picture (that changes the sign).
3. **One design, one item.** The circle is one item with five states, the plain square one item with four: any of them is right, and all of them
   light up after the answer. Rejected: an item per state, which would have five identical pictures and no fair answer. The squares differ only
   in the border (thick in CT and WV, thin in MA and ME): the card says so, no question asks it.
4. **Two question types,** as in Visual cues: **Marker → map** (tap a state) and **Map → marker** (a state is blue, pick one of four).
5. **Wrong answers look alike.** Tiles come from the same group first, so Oregon stands beside Virginia and the circle, and Michigan beside
   North Carolina. The existing choice of tiles already prefers the same category. Rejected: neighbouring states (tests the map, not the sign).
6. **Virginia is "seen too" for the circle:** its secondary roads carry one. A tap there is neutral, as in Visual cues. Other secondary markers
   (Tennessee's triangle, Texas's Farm to Market roads) are a line on the state's card, not items.
7. **The picture is the official sign design,** linked from Wikimedia Commons and labelled "Sign design", with a road photo beside it in Learn
   where a good one exists. The designs exist for all 48 states, all public domain (checked 2027-01-01), show the shape
   clearly and give away no town. Our rule allows them for Country meta's `signs` items only (owner, 2026-12-13,
   [country-meta.md](country-meta.md) §9); this extends it. They are the real design, not our drawing. Rejected: photos alone (see "Photos"); a mix of
   photos and designs among four tiles (the odd one out draws the eye).
8. **Two designs with different numbers per item, where Commons has them.** They take turns, as Country meta's photos do, so the player learns the shape, not "17 is
   New York".
9. **Alaska and Hawaii stay out** until they are on the map. The District of Columbia has no item: a tap there says so.

## Photos

One look through Wikimedia Commons (2027-01-01; up to six files per item viewed at thumbnail size, licences read; Flickr search was blocked that day):

| Result | Items | Candidates |
|---|---|---|
| Marker clear, no town name | 13 | AR `Highway 72 west and the Trail of Tears.jpg`; CO `C470JctSign2.jpg`; FL `FL752 East Sign - Pensacola (28294939847).jpg`; GA `Signs on Quail Ridge Road.jpg`; NC `North Carolina Highway 160 North.JPG`; NM `New Mexico State Road 434.JPG`; NY `NY30withTwoChevronsAndCurveSigns (31058990256).jpg`; OR `Oregon 99E, 211 and 214 Direction Sign.JPG`; PA `724sign.jpg`; UT `SR-172 shield in West Valley City, Utah, May 17.jpg`; VA `2017-06-26 09 37 07 …`; circle `Iowa 92 to Iowa 70.jpg`; square `CT 176 at CT 287.jpg` |
| Marker small in the picture | 2 | AL, NH |
| None yet | 9 | ID, KS, MI, MO, OH, OK, SD, WA, WI |

So photos alone would leave 11 of 24 questions without a good picture, which is why decision 7 uses the designs. Missing photos don't hold up the
set: the card simply has none.

## Rules a later change must keep

- Each state belongs to exactly one item as typical; `validate:data` checks it, with DC the only exception.
- An item whose picture shows the state's name or abbreviation is never asked.
- Before the answer nothing names the state: neutral alt text ("White circle on a black square with a number"), no file title, no author. The image
  address contains the title: an accepted leak, as in Visual cues.
- A design is shown whole on white, never cropped. Photos follow the usual rules (linked, credited, no legible place names in a question).
- Progress is its own, per item. Other sets, other countries and saved progress don't change.
- A state changes its design now and then, and old signs stay up for years. An item says which design it shows; recheck yearly with the photos.
- Country-agnostic: another country gets the set by adding data.

## On screen (ux-expert)

The set reuses the Visual cues screens; no new layout, colour or control.

- **Learn:** the chips stand under the four group headings. The card shows the design, a road photo if there is one, what to look for, the states
  it is typical in, and what it is confused with. States in Learn-only items carry the existing "Learn only" note.
- **Marker → map:** the design in the prompt at the size of a cue photo, no name. On a phone it sits beside the text, so the map stays in view.
- **Map → marker:** four tiles under the map on a wide screen, 2 × 2 on a phone, keys 1–4. Names and states appear after the answer.
- After a wrong tap: the tapped state's own marker is named, so each mistake teaches two.

| | en | be | ru |
|---|---|---|---|
| Set | Road markers | Дарожныя шчыткі | Дорожные щитки |
| Type 1 | Marker → map | Шчыток → карта | Щиток → карта |
| Type 2 | Map → marker | Карта → шчыток | Карта → щиток |
| Question 1 | Which state marks its roads like this? | У якім штаце такія шчыткі? | В каком штате такие щитки? |
| Question 2 | Which marker would you see here? | Які шчыток вы ўбачыце тут? | Какой щиток вы увидите здесь? |
| Groups | State outlines · Plain shapes · Symbols · State written on it | Контуры штатаў · Простыя формы · Сімвалы · З назвай штата | Контуры штатов · Простые формы · Символы · С названием штата |

"State" comes from the country's copy, so the interface text names no country.

**QA screen checklist:** both types at 1280 px light and 390 px dark, in be / en / ru: the set button row with six sets (may wrap, never scroll
sideways); the three look-alike cases as tiles (Oregon, Virginia, circle; Michigan, North Carolina; square, Wisconsin, New Hampshire);
white markers on white tiles in the dark theme (the edge must show); a wrong tap, the third miss, a neutral tap on Virginia; the circle's five states
lit; Delaware and Rhode Island tapped on a phone; a design that fails to load. Regression: `smoke:main` shows no change outside the new set.

## Settled by the owner (2027-01-01)

1. A set of its own, with 24 items asked and 17 in Learn only (decisions 1 and 2).
2. Official sign designs as the picture in questions, photos in Learn (decision 7). This widens the licence rule in `docs/licensing.md`.
3. The wording above, above all "шчыткі" / "щитки".

## Open

- **To check while building** (H needs two independent sources): each design against the state's own sign manual or Plonk It. So far the source is Wikipedia's gallery, confirmed by road
  photos for the 13 items above. Older designs still on the road also need a look: the one Oklahoma photo found shows plain white squares, not the state's outline.
- **Later:** asking the 17 named markers as well, for the distance at which the name can't be read but blue Minnesota or yellow Wyoming can;
  county road markers; other countries.
