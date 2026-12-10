# Learn layout: details first, a wider column, photo tips

**Status:** built 2026-12-10 (ux-expert, at the owner's request: "the bigger pictures are hidden on a
narrow right strip below the text data").

## Problem (state shown vs expected)

At 1440 × 900, Indonesia, Visual cues, Learn:
- **Shown:** the side column is a fixed 340 px. The cue list of 15 chips comes first; the selected
  cue's card and photo start below the fold. A mouse hover over a province shows three 72 × 54 px
  thumbnails.
- **Expected:** the photo of what was picked is the first thing you see, at a size where a roof or
  crop can be read; a hover shows one photo large.

The same order hid text in other sets. The country tips sat under the Practice button and the progress
block, off screen on a laptop (France, area codes). Place-name endings put their chips before the
picked ending's card.

## Decision

1. **Reading order in the Learn card, every set:**
   1. the set and its count;
   2. the picked item's card (photo, text);
   3. the list to pick from (cue chips, ending chips, zone legend);
   4. the country's tips;
   5. Practice and progress.

   Tips moved from under the card (`#more`) into it. Nothing renders in `#more` in Learn.
2. **The side column grows with the screen:** `clamp(340px, 30vw, 480px)`, in both modes, so the map
   doesn't re-fit when switching to Practice. It is 384 px at 1280, 432 px at 1440 and 480 px from
   1600. Map tiles and photo tiles in Practice grow with it.
3. **Cues in a province (a tap):** a gallery of photo tiles, `minmax(150px, 1fr)`. That gives 2 per
   row on desktop and one big tile per row on a phone, instead of rows with 96 px thumbnails.
4. **Rich hover tip (mouse only):**
   - 300 px wide. The first cue (the selected one if it is there) shows a 280 × 186 photo at Commons'
     330 px width; up to two more cues as rows with 56 × 42 thumbnails.
   - Placed by `placeTip`: above the pointer, else below, else beside it, always inside the map.

Rejected:
- **The detail card floating over the map:** it covers what you are exploring and fights pan and tap.
- **A detail strip under the map:** below the fold at 900 px tall.
- **A wider column only in Learn:** the map would re-fit on every mode switch.

## States and widths

- **Desktop 1280 to 1600, light and dark:** a cue card's photo is above the fold. The hover tip
  flips near every edge.
- **Phone ≤ 880 px:** the map comes first, then the card in the same order. The gallery has one tile
  per row; tiles load Commons' 500 px file (`srcset`; 330 px on a standard-density desktop). Hover borders are off on touch (`hover: hover`).
- **A failed photo:** the alt text stands in, as before; a failed hero in the tip is hidden.

## Hand-off

- `LearnPrompt` (`components/panel/LearnPanel.tsx`): the order above.
- `LearnInfo`: card first.
- `CuesHere` (`components/panel/Cues.tsx`): the gallery.
- `placeTip` (`services/trainer/tipPlacement.ts`, unit-tested).
- `Trainer.tipAt`: the tip size estimate must match `.tip.rich` and `.tip-cue.hero` in `index.css`.
- `PHOTO_WIDTHS.mid` = 330.
