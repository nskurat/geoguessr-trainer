# Visual cues: what a region looks like, with linked photos

**Status:** built for Indonesia, 2026-12-09. The owner asked for the first version without questions;
the decisions in §9 were taken in the session and wait for the owner's review.
Reconciles the owner's request of 2026-12-09 with two subtracks: geoguessr-pro (which cues, which
photos) and ux-expert (Learn and Practice). It reworks [visual-meta.md](visual-meta.md): that spec's
landscape-zone pilot (Peru costa / sierra / selva, hand-drawn zones) stays on the roadmap; this
spec covers the cues that attach to provinces.

## 1. What the owner asked

- Train *regional* visual cues inside big countries: landscape and greenery, forests, plants seen
  in a region, house styles, roofs.
- Not car meta, not country-wide infrastructure (bollards, utility poles, plates, signs).
  *Amended 2026-12-11 (owner, for Australia):* furniture that differs **by unit** and pins it (Australia's
  state poles and sign posts) is allowed as a fifth category, `roadside`. Country-wide furniture stays out.
- No pictures copied into the repo: find them online, store links, show them in hover tips on the map.
- Few cues and one or two pictures each: Plonk It and other guides exist for depth.
- Indonesia first.

## 2. What changes against visual-meta.md

| Old (2026-11-28) | Now | Why |
|---|---|---|
| Owner decision 2: our own schematic drawings only, bundled | **Linked Wikimedia Commons photos**, never bundled | Owner's request: links, not copies |
| Decision 7: no CC BY-SA images | **Linked, unmodified BY-SA allowed with credit** (*pending the owner's approval*) | Nothing is redistributed from the repo, so share-alike does not reach it; 4 of 14 illustrated Indonesian cues have only BY-SA photos |
| Image budget ≤ 150 KB bundled | Nothing bundled; thumbnails load only when shown (tip 120 px, card 500 px, enlarged 960 px) | |
| Zones as hand-drawn polygons | Cues attach to **provinces**: `core` (typical) and `also` (seen too), plus an optional **anchor** place for a very local cue | Indonesian cues are mostly province-shaped; polygons stay the Peru pilot |
| One `land` set per country | One `vis` set ("Visual cues") per country with cue data | |

Unchanged: M and L cues are Learn-only (decision 5); no Google imagery or guide images; cue
text in our own words; place names never translated.

## 3. Content (geoguessr-pro)

15 cues for Indonesia in four categories (landscape and forest, plants and crops, house styles,
roofs). 11 are H and drilled; 4 are M and Learn-only (Kalimantan wooden houses, Java sawah, teak
forest, lontar palms). Dropped after checking: Papua highlands (no coverage), Kalimantan
peat/blackwater, rice terraces on their own, Sulawesi two-level roofs, South Kalimantan karst,
Nias and Lombok roofs, swiftlet houses. Maluku has no cue worth drilling and gets none.

Three H cues split the country by island rather than by province (Java's tile roofs, oil palm,
dry Nusa Tenggara). Their `core` already lists every province of that spread, so grading on
`core` asks for "Java", not "Central Java"; no separate group grading is needed.

Photos: 21 Commons files, at least one for every cue (`validate:data` requires it), each checked
through the Commons API (author, licence, licence URL, file page) on 2026-12-09, Gorontalo's two and
the second photos of Bangka and Bali on 2026-12-11. Licences: CC0 2, public domain 2,
attribution-only 1, CC BY 6, CC BY-SA 10. Gorontalo's
round corn hills themselves have no free photo: its first photo is corn below hills in Sigi (Sulawesi
Tengah, a "seen too" province), its second Gorontalo's hills cleared for shifting cultivation. Research, sources,
rejected photos and open doubts: `data/indonesia/RESEARCH.md` §13.

## 4. Data contract

`data/<country>/cues.json` (English text, like the other data files), optional per country:

```ts
type CueCategory = 'landscape' | 'plants' | 'houses' | 'roofs' | 'roadside';
interface CuePhoto {
  file: string;        // Commons file title, without "File:"
  author: string;      // plain text
  licence: string;     // e.g. "CC BY-SA 4.0", "CC0", "Public domain", "Attribution"
  licenceUrl?: string; // absent for public domain
}
interface Cue {
  id: string;          // kebab-case, stable: progress key "vis|<id>"
  category: CueCategory;
  name: string;        // short label ("Horned roofs")
  look: string;        // what to look for, 1–2 sentences, our own words
  alt: string;         // neutral photo description that never names the place
  core: string[];      // department codes where it is typical (≥ 1)
  also: string[];      // seen there too (disjoint from core)
  anchor?: { name: string; lat: number; lon: number };
  confidence: 'H' | 'M';
  photos: CuePhoto[];  // 0–2
}
```

- `CountryCopy.data.cues[id] = { name, look, alt, anchor? }` translates them (be, ru).
- Image URLs are built in one place from the file title:
  `https://commons.wikimedia.org/wiki/Special:FilePath/<file>?width=<120|500|960>` (Commons now
  serves fixed widths only; 640 returns 400). File page: `https://commons.wikimedia.org/wiki/File:<file>`.
- `validate:data`: unique ids, known codes, core non-empty, core ∩ also empty, the set offered only
  with cues, every cue translated, every photo with author and licence from the allowed list
  (CC0, Public domain, CC BY x, CC BY-SA x, Attribution), a licence URL for every CC licence, and
  no `File:` prefix or URL in `file`.
- Footer credit line in every language: "Photos: Wikimedia Commons, credited beside each photo."

## 5. Learn (ux-expert)

- **Cue list first, like the place-name endings set (`nom`):** the cue chips under four category
  headings; the first cue is selected by default, so the map is never blank. No category or Area
  filter (15 cues). The Relief button is offered.
- **The map with a cue selected:** core provinces in the `nom` highlight fill, also provinces in a
  diagonal hatch (`<pattern id="alsoHatch">`), an anchored cue's place as a ring with its name
  (new layer `<g id="anc">`, appended after the existing groups). The union gets no outline. A
  legend under the card: "■ typical · ▨ seen too · ◎ around this place. Approximate: cues don't
  stop at borders."
- **Hover tip (mouse only):** the province name, then up to 3 cue rows (72 × 54 thumbnail, name,
  "typical" or "seen too"), the selected cue first, then "+N more". Thumbnails load only with the
  tip. A province with no cues says so.
- **Touch:** no picture tip (the finger covers it). A tap selects the province; the card lists
  "Cues here" as rows with thumbnails, each a button that selects the cue.
- **Cue card:** category, name, the photo in a fixed 4:3 frame, the credit right under it
  ("Photo: author · licence · Wikimedia Commons", licence and Commons linked), "What to look for",
  "Typical in" and "Also seen in" as province chips, "Learn only" for an M cue. A click on the
  photo opens it at 960 px in a dialog (Esc closes). A second photo shows as a smaller second frame.
- **Image states:** the frame is reserved (no layout shift); while loading it shows the alt text;
  on failure the alt text (neutral, never naming the place) stands in, with "Photo didn't load" and
  Retry; a failed tile stays pickable by its description. Failed tip thumbnails are hidden. `referrerpolicy="no-referrer"`, lazy, async.

## 6. Practice (ux-expert + geoguessr-pro)

Items are the H cues (`vis|<id>`). Practice needs at least 4.

| Kind | Prompt | Answer |
|---|---|---|
| `find` "Photo → map" | "Where is this typical?", the category, the photo (or, without one, the cue's "look" text), never the name | Any core province: right. An **also province is neutral**: no try spent, "Seen in X too, but more typical elsewhere"; once per province per question. Other: wrong, with that province's cues named. Three misses reveal. After the answer: the name, core and also lit, the full credit. Right first time moves on by itself |
| `name` "Map → photo" | One core province in blue, ringed (it may be a few pixels wide), "Which would you see here?", 4 photo tiles without captions (keys 1–4) | Distractors are cues that are neither core nor also there, same category first. Captions appear after the answer |

- Neutral, not half credit: Leitner outcomes are tries; "seen too" is not wrong and not mastery.
- During a question the credit shows author and licence; the file title and link (titles often
  name the place) appear after the answer. Accepted leak: the image URL contains the title.
- Phones (≤ 600 px): in `find` the photo sits beside the text so prompt and map fit one screen;
  tiles 2 × 2. A tap on the photo enlarges it and never answers.
- No rich tips in Practice; hover outline as in `nom`.
- `name` uses only cues with photos.

## 7. Engine (summary)

`vis` is a zone-type set modelled on `nom`: `StudySet` + `'vis'`; `Country.cues` and
`ix.cues` / `ix.cueById` (localized); `items.ts` (pool, nameOf, `cuesIn`, `unitFromHit`, tip
text); `mapStyle.ts` (core, hatch, reveal); `usePractice` (neutral also tap); `practice.ts`
(`pickCueChoices`); `MapView` (hatch pattern, `anc` layer, rich tip); new `CuePhoto`, `CueList`;
branches in `InfoCard` and `PracticePanel`. No new storage key or colour token.

## 8. Not in this version (backlog)

- Photo → island group as a keyboard and screen-reader alternative to `find`.
- Skip for a photo that fails during a question (now: its neutral description stands in).
- Phone map height from the outline's aspect ratio (Indonesia wastes ~230 px of sea).
- Second countries: Thailand, Vietnam, Peru (with the zone pilot), Ecuador.
- A recheck of every linked file once a year (files can be deleted or relicensed on Commons).

## 9. Decided in the session (owner to review)

1. **CC BY-SA linked photos are allowed** (6 of 17 files), credited beside the photo
   (`docs/licensing.md`, "Linked photos"). Without them Sumba, dry Nusa Tenggara, lontar and Bangka
   would lose their only photo.
2. **"Also" is a neutral tap**, not half credit (no new progress outcome).
3. **Third-party requests:** photos load from Wikimedia servers only when shown, without a referrer.
   The app had no third-party requests before.

## 10. Other countries (geoguessr-pro triage, 2026-12-10)

A first pass from the player's view, from knowledge rather than research: every line is M until a
country brief checks it (the skill's "visual cues test"). A country gets `vis` only when that brief
passes the test.

| Country | Verdict | Why (cues that split the country) |
|---|---|---|
| Peru | **Build next** | Coast desert vs sierra vs selva; within the sierra, Arequipa's white sillar, altiplano ichu grass and adobe (Puno), tiled roofs of Cusco and Cajamarca; stilt houses on Amazon rivers (Loreto, Ucayali). Other signals are weak (no plates, `tel` coarse). Joins the zone pilot of visual-meta.md. |
| Vietnam | **Build** | Red basalt soil with coffee and pepper (Central Highlands); terraced rice and stilt houses (northwest); coconut palms and canals (Mekong delta); tube houses are national and stay a tip. Units are small, so cues group many provinces. |
| Thailand | **Build** | Rubber and oil palm (south, east), flat dry paddies with sugarcane and cassava (Isan), teak hills and Lanna roofs (north), mosques of the deep south. Area codes are rarely on signs, so the landscape carries the region. |
| Ecuador | **Small set** | Three bands (coast, sierra, oriente) with bamboo stilt houses and banana or cacao on the coast, páramo, and rainforest; few cues beyond the bands, and `tel` already splits them. ~6 cues. |
| France | **Maybe, roofs only** | Real roof regions (Roman tiles south, slate west and north, Alsace half-timber, Basque and Normandy houses, northern brick), but plates, `tel`, endings and rivers already pin departments. Only if a brief shows players miss the region without them. |
| Guatemala | **Tip** | Highlands vs Petén vs Pacific sugarcane is three areas, coverage is thin, and the Area filter already teaches it. |
| Germany | **Tip** | North brick, central half-timber, Alpine south: a north–south gradient, not Länder; endings and rivers are sharper. |
| Poland | **Skip** | Uniform landscape and building; Podhale highlander houses are one tip. |
| Australia | **Built 2026-12-12** | State roadside furniture (Stobie poles, WA yellow sign posts, NT steel poles) plus the Nullarbor, the red centre, the tropical north (sugar cane, termite mounds), Queenslander houses and Tasmania. Bollards have no free road-level photos on Commons: they stay in the `dep` tip. `data/australia/RESEARCH.md` §10. |

