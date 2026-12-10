# Learn layout: the list beside the map, the details below it

**Status:** built 2026-12-10, second version (ux-expert, owner's direction).

The first version (PR 61) widened the side column to 340–480 px and put the picked item's card at the
top of it. The owner rejected it: the list to pick from (cue chips) dropped below the fold. The owner's
direction: keep the narrow column, and put the details of the chosen item (pictures or text) below
the map and the column.

## Problem (state shown vs expected)

**Before PR 61** (1440 × 900, Indonesia, Visual cues, Learn):
- **Shown:** the cue's photo was below the cue list in a 340 px column, under the fold; hover tips had
  72 × 54 px thumbnails.
- **Expected:** photos large and in reach, the list in view.

**After PR 61:**
- **Shown:** the photo was in view, but the list had dropped below it.
- **Expected:** both the photo and the list visible.

## Decision

1. **Desktop Learn grid** (`.app.learning`):
   - The areas are `"map prompt" "detail prompt"`, with rows `auto 1fr`.
   - **Side column** (`#prompt`, 340 px, spanning both rows), top to bottom: the set and its count;
     the list to pick from (cue chips by category, ending chips, the phone-zone legend); the
     country's tips; Practice; progress.
   - **Details** (`#detail`) sit right under the map, at the map's width: the picked item's card.
   - The flexible second row keeps a tall column from pushing the details down.
2. **Map height in Learn:** `clamp(360px, 100vh − 330px, 700px)`, a little shorter than in Practice,
   so the details' heading shows above the fold on a laptop.
3. **Cue card below the map:** the photo is on the left (about 55 %) and the text on the right (what to
   look for, typical and seen-too provinces, legend). It stacks under 760 px.
   - Text cards (area codes, départements, endings) cap lines at 62ch.
   - Nothing picked yet: no details panel. The set's heading already says to hover or tap.
4. **A province's cues:** a gallery of photo tiles (`minmax(220px, 320px)`), up to 3 per row on
   desktop and one per row on a phone. Phones and high-density screens load the 500 px file (`srcset`).
5. **A pick brings the details into view without losing the map:**
   - A pick from the list, a chip in the card, or a tap on the map counts.
   - When the details' top is not well in view (within 200 px of the bottom, or off screen), the page
     scrolls so the map's top meets the screen's top. The whole map stays visible and the details
     start under it.
   - After the UX review, this replaced scrolling the details to the top, which pushed half the map
     away.
   - Smooth scrolling, instant under `prefers-reduced-motion`.
6. **Hover tip (mouse):** the first cue with a 280 × 186 photo, up to two more as rows, placed by
   `placeTip` (above, below or beside the pointer, inside the map).
7. **Practice is unchanged:** `"map prompt" "map more"`, with the 340 px column.

Rejected:
- **A wider column with the card on top** (PR 61): the list drops out of view.
- **The details floating over the map:** they cover what you are exploring and fight pan and tap.
- **Details between the column's list and its tips:** still a 340 px photo.

## Phone (≤ 880 px)

The order is map, details, then the side column (list, tips, Practice, progress). A pick from the list
scrolls back up to the map, with the details under it. The gallery shows one tile per row.

Left as is after the UX review:
- The blank space under the details when the side column is taller; the tips stay open.
- A light photo in the dark theme is the photo itself (an overcast sky), not a placeholder.

## Hand-off

- `Trainer.tsx`:
  - renders `#detail` (`LearnDetail`) in Learn only, and `#more` in Practice only;
  - `revealDetail` runs in an effect after a pick (from the panel or a map tap).
- `InfoCard.tsx`:
  - `LearnList` is the side column's list;
  - `LearnDetail` is the card, or nothing until something is picked (for area codes, a department).
- `LearnPanel.tsx` (`LearnPrompt`): heading, list, tips, Practice, progress.
- `Cues.tsx` (`CueCard`): `.cue-media` + `.cue-text`.
- `scripts/smoke.ts`: the Learn snapshot reads `#prompt` and `#detail`.
