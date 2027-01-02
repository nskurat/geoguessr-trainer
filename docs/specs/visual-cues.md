# Visual cues: what a region looks like, with linked photos

**Status:** built for Indonesia (2026-12-09, 15 cues), Peru (2026-12-12, 13 cues inside the
[landscape](landscape.md) zones) and Australia (2026-12-12, 12 cues). Each country's cues, sources,
photo checks and rejected photos are in its `RESEARCH.md` (Indonesia §13, Peru §10, Australia §10).
To add a `vis` set to a country, use the `visual-cues` skill.

## 1. Scope (owner, 2026-12-09)

- *Regional* visual cues inside big countries: landscape and greenery, forests, crops, house
  styles, roofs. Not car meta and not country-wide infrastructure. *Amended 2026-12-11 (Australia):*
  furniture that differs **by unit** and pins it (state poles, sign posts) is a fifth category,
  `roadside`. Country-wide furniture that recognises the country is
  [Country meta](country-meta.md) (approved 2026-12-13), on the world page. *Amended 2027-01-02 (owner):* "car meta" means the
  Google car. Public vehicles (rickshaws, taxis, buses) that pass the test in [vehicle-cues](vehicle-cues.md) §2 are allowed.
- Photos are **linked** from Wikimedia Commons, never bundled (this replaced the earlier rule of our
  own drawings only; Peru's zone drawings were replaced too, 2026-12-12: no drawings for visuals);
  linked, unmodified CC BY-SA is allowed with credit, and so are CC BY-NC and BY-NC-SA while the site stays
  non-commercial (owner, 2026-12-16; `docs/licensing.md`).
- Few cues with one or two photos each: guides exist for depth. Cue text in our own words; M cues are
  Learn-only; place names never translated.
- Cues attach to **provinces**: `core` (typical) and `also` (seen too), plus an optional **anchor**
  place for a very local cue. A cue that spans an island lists every province of it in `core`, so
  grading asks for the island, with no separate group grading.

## 2. Data contract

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
  photos: CuePhoto[];  // 1–2; 0 only with streetView, then M
  streetView?: StreetViewSpot; // a link, Learn only: street-view-links.md
}
```

- `CountryCopy.data.cues[id] = { name, look, alt, anchor? }` translates them (be, ru).
- Image URLs are built in one place from the file title:
  `https://commons.wikimedia.org/wiki/Special:FilePath/<file>?width=<120|500|960>` (Commons now
  serves fixed widths only; 640 returns 400). File page: `https://commons.wikimedia.org/wiki/File:<file>`.
- `validate:data`: unique ids, known codes, core non-empty, core ∩ also empty, the set offered only
  with cues, every cue translated, every photo with author and licence from the allowed list
  (CC0, Public domain, CC BY x, CC BY-SA x, CC BY-NC x, CC BY-NC-SA x, Attribution; never ND), a licence URL
  for every CC licence, and
  no `File:` prefix or URL in `file`.
- Footer credit line in every language: "Photos: Wikimedia Commons, credited beside each photo."

## 3. Learn (ux-expert)

- **Cue list first, like the place-name endings set (`nom`):** the cue chips under category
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

## 4. Practice (ux-expert + geoguessr-pro)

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
- **Photo tiles go under the map** (owner, 2026-12-16; also `meta` "Country → photo"): in the
  340 px side column four tiles were ~150 px wide, too small to see what is in them. On a wide
  screen they take the map's width, four in a row at 4:3, under a shorter map (it still frames the
  ringed unit); the question stays in the side column. Up to 880 px they stay right under the
  question, 2 × 2, as before. Sign tiles (`scr`) stay in the prompt. An official sign diagram in a
  tile shows whole on white, not cropped.
- No rich tips in Practice; hover outline as in `nom`.
- `name` uses only cues with photos.

## 5. Engine (summary)

`vis` is a zone-type set modelled on `nom`: `StudySet` + `'vis'`; `Country.cues` and
`ix.cues` / `ix.cueById` (localized); `items.ts` (pool, nameOf, `cuesIn`, `unitFromHit`, tip
text); `mapStyle.ts` (core, hatch, reveal); `usePractice` (neutral also tap); `practice.ts`
(`pickCueChoices`); `MapView` (hatch pattern, `anc` layer, rich tip); new `CuePhoto`, `CueList`;
branches in `InfoCard` and `PracticePanel`. No new storage key or colour token.

## 6. Decided in the session (owner to review)

1. **CC BY-SA linked photos are allowed** (6 of 17 files), credited beside the photo
   (`docs/licensing.md`, "Linked photos"). Without them Sumba, dry Nusa Tenggara, lontar and Bangka
   would lose their only photo. Linked **NC** photos were allowed later (owner, 2026-12-16), on condition
   that the site stays non-commercial.
2. **"Also" is a neutral tap**, not half credit (no new progress outcome).
3. **Third-party requests:** photos load from Wikimedia servers only when shown, without a referrer.
   The app had no third-party requests before.

## 7. Other countries (geoguessr-pro triage, 2026-12-10)

A first pass from the player's view, from knowledge rather than research: every line is M until a
country brief checks it (the skill's "visual cues test"). A country gets `vis` only when that brief
passes the test.

| Country | Verdict | Why (cues that split the country) |
|---|---|---|
| Peru | **Built** (2026-12-12) | 16 cues (three from 2027-01-01 with Street View only) inside the costa / sierra / selva zones (`data/peru/RESEARCH.md` §10). The 2026-12-10 ideas of white sillar, Cusco roofs and stilt houses were dropped (not in Plonk It's region clues, or no free photo). |
| Vietnam | **Build** | Red basalt soil with coffee and pepper (Central Highlands); terraced rice and stilt houses (northwest); coconut palms and canals (Mekong delta); tube houses are national and stay a tip. Units are small, so cues group many provinces. |
| Thailand | **Build** | Rubber and oil palm (south, east), flat dry paddies with sugarcane and cassava (Isan), teak hills and Lanna roofs (north), mosques of the deep south. Area codes are rarely on signs, so the landscape carries the region. |
| Ecuador | **Small set** | Three bands (coast, sierra, oriente) with bamboo stilt houses and banana or cacao on the coast, páramo, and rainforest; few cues beyond the bands, and `tel` already splits them. ~6 cues. |
| France | **Maybe, roofs only** | Real roof regions (Roman tiles south, slate west and north, Alsace half-timber, Basque and Normandy houses, northern brick), but plates, `tel`, endings and rivers already pin departments. Only if a brief shows players miss the region without them. |
| Guatemala | **Tip** | Highlands vs Petén vs Pacific sugarcane is three areas, coverage is thin, and the Area filter already teaches it. |
| Germany | **Tip** | North brick, central half-timber, Alpine south: a north–south gradient, not Länder; endings and rivers are sharper. |
| Poland | **Skip** | Uniform landscape and building; Podhale highlander houses are one tip. |
| Bangladesh | **Built** (2027-01-01) | 15 cues, 13 H (two from 2027-01-02): hills, haor wetlands, tea, mango, casuarinas, sal forest, mud houses, timber-framed houses, tile roofs, salt and more (`data/bangladesh/RESEARCH.md` §13). |
| United States | **Built** (2026-12-30) | 21 cues, 18 of them H: saguaro, sagebrush, red mesas, southern pines, Spanish moss, rice, adobe houses, three-deckers, lettered roads and more (`data/usa/RESEARCH.md` §6). |
| Australia | **Built 2026-12-12** | State roadside furniture (Stobie poles, WA yellow sign posts, NT steel poles) plus the Nullarbor, the red centre, the tropical north (sugar cane, termite mounds), Queenslander houses and Tasmania. Bollards have no free road-level photos on Commons: they stay in the `dep` tip. `data/australia/RESEARCH.md` §10. |

