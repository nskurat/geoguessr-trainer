# Scripts: which state writes this sign

**Status:** approved by the owner, 2026-12-12 (§9: decisions 1–4 as recommended). India task 4
(`data/india/RESEARCH.md` §8, §10). Roles: geoguessr-pro (what to drill), ux-expert (how).

## 1. Problem

The script on a sign is India's strongest regional signal: about a dozen scripts, most tied to one or
two states (RESEARCH.md §2, H). No set expresses it today:
- `nom` quizzes endings in Latin letters;
- `vis` shows photos;
- the `dep` tip describes the scripts in words, which nobody learns to read from.

A player needs to see a line of real text and click where it is written. Sign photos (the brief's
option a) would show the script. But photos of signs usually name their place, few are free and
tagged by state, and they rot. Text is exact, free, and renders from fonts the device already has.

## 2. Decision

**A new study set, "Scripts" (`scr`), built on the visual cues engine. Its items show sample sign
text instead of photos.**

- **Learn:** script chips grouped by family. Picking one fills its states and shows a card with
  2–3 sample lines, a transliteration, the meaning, and "What to look for".
- **Practice:** the same two kinds as `vis`:
  - "Sign → map": a sign line is shown, and the player clicks a state where it is written.
  - "Map → sign": a state is ringed, and the player picks its script from 4 sign tiles.
- **Grading:** as in `vis`. A core unit is right. An "also" unit is neutral: no try is spent, and the
  feedback says "seen in X too".
- **Questions:** each question draws one of the item's lines at random, so the player learns the
  script, not one sentence.

Rejected:
- **(a) Sign photos in `vis`:** place names leak, and free state-tagged photos are rare (the
  pole-photo search for task 3 found none).
- **A "script" category inside `vis`:** Practice would mix photo tiles with text tiles. Scripts would
  also have no tab, no tip and no progress of their own, although they are the signal players
  most need.
- **A "pick the script's name" quiz:** it teaches the names, not where they are written. The card
  shows the name anyway.

The set is country-agnostic: `scripts.json` in any country folder offers it. Sri Lanka, Nepal and
Bangladesh could use it if they are added. Today only India does.

## 3. Content (geoguessr-pro)

Items are what a player can tell apart on a sign. That is not always one item per script:
Devanagari is split by language where a letter gives it away. Confidence is H when the state's
script is official and appears on its signs (Wikipedia "Official languages of India" per state, plus
Plonk It).

| Item | Look for | Core | Also | Conf. |
|---|---|---|---|---|
| Hindi (Devanagari) | Headline bar, stems on the right | UP, MP, BR, JH, CT, RJ, HR, DL, HP, UT, CH | JK, SK (Nepali, same script) | H |
| Marathi (Devanagari) | As Hindi, plus ळ | MH | GA, DH | M (ळ is frequent but not in every line) |
| Gurmukhi | Bar, squarer letters, open-topped ੳ | PB | CH, HR, DL | H |
| Gujarati | Devanagari-like, **no bar** | GJ | DH | H |
| Bengali | Bar, pointed triangular shapes | WB, TR | AS (Barak Valley), JH | H |
| Assamese | Bengali plus ৰ and ৱ | AS | — | H |
| Odia | A round canopy over each letter | OR | — | H |
| Telugu | Small tick marks on top | AP, TG | — | H |
| Kannada | Flatter tops with a hooked stroke | KA | — | H |
| Tamil | Angular, dots above letters | TN, PY | — | H |
| Malayalam | Round, looped, long words | KL, LD | PY (Mahé) | H |
| Meitei Mayek | Its own letters, no bar, beside Bengali on older signs | MN | — | M (coverage and how often signs show it: L) |
| Latin, local language | Only Latin letters, words neither English nor Hindi (Mizo, Khasi, Garo) | MZ, ML, NL | AR | M |
| Urdu (Nastaliq) | Right to left, sloping Perso-Arabic | JK | TG (Hyderabad), UP, BR | M |

**Drilled:** the ten H items. The four M items are Learn only, as in `vis`. "Map → sign" draws
distractors only from items that are neither core nor also for the ringed state.

**Samples:**
- **Number:** 2–3 per item.
- **Phrasing:** short generic sign phrases that never name a place. For example "Government higher
  secondary school", "bus stand", "railway station", "police station", "hospital".
- **Draft:** from the owner's artifact "From Brahmi to Nastaliq". Its lines that name a state
  ("Welcome to Gujarat") are replaced.
- **Second source:** every line is checked against a second source before it ships, word by word in
  Wiktionary, or by a native reader. Each line stores its transliteration and English meaning.
  Translations into be/ru cover only the meaning and the item text, never the line itself.

Left out: Ol Chiki (Santali, rare on roadside signs), Sinhala (not India), and Nepali as its own item
(the same script as Hindi; its states are listed under Hindi).

## 4. Data contract

`data/<country>/scripts.json`, optional:

```ts
interface ScriptSample {
  text: string;      // the line, in its script
  lang: string;      // BCP 47 tag for rendering and screen readers: "hi", "mr", "pa", "gu", "bn", "as", "or", "te", "kn", "ta", "ml", "mni-Mtei", "lus", "ur"
  translit: string;  // simplified Latin transliteration
  meaning: string;   // English; translated in copy.<lang>.ts
  dir?: 'rtl';       // Urdu
}
interface ScriptItem {
  id: string;                 // stable, progress key "scr|<id>"
  family: 'north' | 'south' | 'east' | 'other';   // chip groups in Learn
  name: string;               // "Gurmukhi"
  look: string;               // what to look for, 1–2 sentences
  core: string[]; also: string[];
  confidence: 'H' | 'M';
  samples: ScriptSample[];    // 2–3
}
```

- **Translations:** `CountryCopy.data.scripts[id] = { name, look, meanings: string[] }`.
  `setLabels.scr` and `tips.scr` go in every language.
- **`validate:data`:**
  - ids unique, codes known, `core` non-empty and disjoint from `also`;
  - 2–3 samples per item;
  - every sample has `lang`, `translit` and `meaning`, and its `text` contains at least one character
    of the expected Unicode block for `lang` (catches a line pasted into the wrong item);
  - every item translated; the set offered only with items.

## 5. Learn (ux-expert)

Same layout as `vis` (`docs/specs/learn-layout.md`).
- **Side column:** script chips under family headings ("North, with a headline bar", "North, no
  bar", "South", "East and North-East", "Other"). The first chip is selected, so the map is never
  empty. Then the tip, Practice and progress.
- **Map:** core states filled, also states hatched, the same legend as `vis`.
- **Card under the map:** a sign box on the left where `vis` has its photo, text on the right.

```
┌─ map ──────────────────────────────┐
│   (core filled, also hatched)      │
└────────────────────────────────────┘
┌ sign box ───────────────┐  North, with a headline bar
│  ਸਰਕਾਰੀ ਸਕੂਲ             │  Gurmukhi
│  sarkārī skūl           │  What to look for: …
│  Government school      │  Typical in: [Punjab]
│  ‹ 1 / 3 ›              │  Also seen in: [Chandigarh] [Haryana] [Delhi]
└─────────────────────────┘
```

- **The sign box:** a new `.sign` class.
  - It is a plate: `--card` fill, a 2 px `--ink` border, 8 px radius.
  - The line is set at 28 px (24 px on phones) in the system font for its script, with `lang` and `dir`.
  - Below it come the transliteration (`--mute`, 14 px) and the meaning.
  - "‹ 1 / 3 ›" steps through the samples (buttons, 40 px targets, keys ← →).
  - We draw no road-sign colours: a coloured plate would hint at a state that isn't the answer.
- **Hover tip (mouse):** the state name, then up to 3 rows "script name · short sample". On touch,
  a tap lists the state's scripts in the card, as `vis` does.

## 6. Practice

| Kind | Prompt | Answer |
|---|---|---|
| `find` "Sign → map" | "Where is this written?" and the sign box with one random line. No name and no transliteration until answered | A core state is right. An also state is neutral |
| `name` "Map → sign" | One core state ringed. "Which would you read here?" Four sign tiles (keys 1–4) | The ringed state's item |

- **After an answer:** the box shows the transliteration, meaning and script name. The timings are
  the usual ones.
- **Tiles:** each tile shows one line at 22 px, clipped to two lines. 2 × 2 on phones (≤ 600 px),
  1 × 4 on desktop, at least 72 px high. A tile with an Urdu line is set right to left.
- **Phones:** in `find`, the sign box sits above the map, and the prompt and box stay under 30 vh.
- **Items:** the H items. Practice needs at least 4 (India has 10).

## 7. Fonts

- **Most scripts:** system fonts render Devanagari, Bengali, Gurmukhi, Gujarati, Odia, Telugu,
  Kannada, Tamil, Malayalam and Arabic on current iOS, Android, macOS and Windows (Nirmala UI;
  Segoe UI for Arabic). We bundle nothing for them.
- **Meitei Mayek:** coverage is **unverified** on iOS and older Windows (L). Default: bundle a
  Noto Sans Meetei Mayek subset holding only the glyphs our samples use (OFL, allowed with its
  notice, `docs/licensing.md`), probably under 10 KB. It is loaded by the `scr` set only, with
  `unicode-range`, so other pages never fetch it.
- **Nastaliq:** if no Nastaliq font is installed, Urdu renders in Naskh. That is acceptable, because
  the item is Learn only and the look text says "sloping".
- **Missing glyphs:** a smoke check renders every sample and compares its width with the same
  string in a font that has no glyphs for it, so a line of empty boxes fails the test.

## 8. Accessibility

- Every sample carries `lang`, so screen readers switch voice. The resulting leak is accepted: a
  listener who hears Punjabi already knows the script.
- Tiles are buttons labelled "Sign 1" to "Sign 4", with the line as their content.
- Feedback goes to the live region, as in `vis`. Outcomes are never shown by colour alone.
- Sample text meets AA contrast in both themes (`--ink` on `--card`).

## 9. Owner decisions

Settled 2026-12-12: a separate `scr` set; the items as in §3; the bundled Meitei subset; Wiktionary
as the second source for samples. Build as India's PR 4 after this spec merges.

The questions as asked:


1. **A separate set `scr`** (recommended) or a "script" category inside `vis`.
2. **Items:** Devanagari split into Hindi and Marathi; Latin-local and Urdu as Learn-only items;
   Meitei Mayek Learn only. Yes as in §3?
3. **Meitei font:** bundle the small OFL subset (recommended) or leave Meitei text out and describe
   it in words.
4. **Samples:** drafted from your artifact, rewritten so no line names a place, checked against
   Wiktionary. Is that second source enough, or do you want a native reader for some scripts?
5. **Order:** build after this spec merges, as India's PR 4.

## 10. Hand-off

- **Types:** `StudySet` gains `'scr'`; `ScriptItem` and `ScriptSample` go in `types/geo.ts`;
  `Country.scripts?`.
- **Shared engine code:**
  - `isZoneSet` includes `scr`;
  - a predicate `isCueLike(set)` (`vis` or `scr`) replaces the `set === 'vis'` checks in
    `items.ts`, `practice.ts`, `usePractice.ts`, `PracticePanel.tsx`, `InfoCard.tsx`, `MapView.tsx`
    and `mapStyle.ts`;
  - the media part of a card or tile is chosen by set: `CuePhoto` or a new `SignBox`.
- **Components:** `SignBox` (line, transliteration, meaning, stepper) and `SignTile`, in
  `components/panel/`. State: the Learn sample index is local to `SignBox`; the Practice line is
  part of the round (`r.focus`-like, chosen with the injected rng).
- **i18n:** new keys `set.scr`, `q.scrFind`, `q.scrName`, `sub.scrFind`, `sub.scrName(Touch)`,
  `fb.scrAlso`, `fb.scrWrong`, `sign.step`, `sign.tile`, and the family headings.
- **Tests:**
  - unit tests for the item list, grading and the block check;
  - jsdom tests for `SignBox` (stepper, `lang` and `dir`) and the tiles;
  - smoke covers `scr` in every language with the glyph check.

**QA checklist:**
- Learn and both kinds at 1280 px and 390 px, light and dark, in en, be and ru.
- The Hindi item's fill: eleven units, labels still readable.
- Urdu right to left in the box and the tiles.
- The Meitei line rendering on iOS Safari and Chrome on Windows if available. Otherwise, the
  bundled font in the network log.
- Tile text clipped, not overflowing, in the longest line.
- An also tap neutral.
- Keys 1–4 and ← → working.

## 11. As built (India PR 4, 2026-12-12)

Changes from the text above, decided while building:
- **Families:** five, matching the §5 headings (`northBar`, `northNoBar`, `south`, `east`, `other`);
  Odia sits under East.
- **Tiles:** 2 × 2 at every width (the side column is too narrow for 1 × 4); 72 px minimum height.
- **Distractors:** only drilled (H) items, so a Hindi state never shows a Marathi tile (same letters).
- **Engine:** `isCueSet` (not `isCueLike`); `scriptView` serves the scripts as cues to the `vis` paths.
- **Font:** the whole Meitei Mayek block (5.9 KB WOFF2) is registered with the FontFace API in
  `Signs.tsx`; the dev server does not resolve a relative `url()` in `index.css` under the base path.
- **Samples:** only lines whose words, or their base forms, are in Wiktionary (2026-12-12). Odia,
  Telugu, Assamese, Meitei and Latin-local have two lines; Meitei and Latin-local are single words.
- **Learn-only note:** its own line (`info.scrLearnOnly`), not the visual cues' "varies too much".
- **Also in this PR (owner, 2026-12-12):** the country picker lists countries A–Z by their name in the
  interface language, like the home page (`byName`, `services/country/choose.ts`).

## Summary

- Scripts are India's strongest clue, and no set drills them.
- The design adds a `scr` set on the `vis` engine, with sample sign text instead of photos.
- Learn: script chips by family, the states filled and hatched, a sign box with 2–3 lines,
  transliteration and meaning.
- Practice: "Sign → map" and "Map → sign" (4 text tiles), with the same neutral "also" rule as `vis`.
- 14 items, 10 drilled. Devanagari is split into Hindi and Marathi; Meitei, Latin-local, Urdu and
  Marathi are Learn only.
- Samples are generic phrases that never name a place, drafted from the owner's artifact and checked
  in Wiktionary.
- Fonts come from the system, plus a tiny bundled Meitei subset. A smoke check catches empty-box
  glyphs.
- The code is country-agnostic and reusable for Nepal, Bangladesh or Sri Lanka.
- Built as specified, with the changes listed in §11.
