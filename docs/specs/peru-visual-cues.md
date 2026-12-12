# Peru: visual cues with photos (rebuild of the landscape pilot)

**Status:** built 2026-12-12. The owner approved it as proposed the same day (§4: two sets; photos replace
the drawings; the weaker photos stay; M cues Learn-only). Written with geoguessr-pro after the
owner said the costa / sierra / selva set alone "is not enough" and asked for something like
Indonesia's visual cues, with free photos of particular areas.
Builds on [land-plan.md](land-plan.md) (the zone set, merged in PR #64) and
[visual-cues.md](visual-cues.md) (the `vis` set, Indonesia). Photo sheet for review:
`.cache/peru-cue-photos.jpg` (not committed).

## 1. Verdict (geoguessr-pro)

- **The three bands stay, but they are the warm-up, not the lesson.** Any player tells desert from
  Andes from jungle in a second; the band only says which third of the country. The real
  information is the sub-area *inside* each band: Plonk It's Peru region clues are almost all of
  that kind (Tumbes scrub, the flat Piura desert, the bare Ica–Tacna desert, Arequipa's volcanoes,
  the puna and Chinchaycocha, the Jauja–Huancayo valley, northern overhanging roofs, Tarapoto's
  hills). [Plonk It, H]
- **Peru passes the visual cues test** (`geoguessr-pro` skill): 10 H cues visible from the road,
  they split the country into far more than 3 areas, the other sets are weak here (no plates,
  `tel` coarse, no endings), and free photos exist for all 13 proposed cues. Verdict: **Build**,
  as the visual-cues triage of 2026-12-10 said.
- **Two sets, in this order:** `land` (the bands, now with photos instead of our drawings) then
  `vis` (the cues). The bands cut across regions, so they keep their polygons; the cues follow
  regions, so they use the `vis` engine unchanged (core / also regions, optional anchor).

## 2. The cues

Regions are Peru's department codes. H = drilled in Practice; M = Learn only. Photos: 2 per cue, all
linked from Wikimedia Commons, licences checked through the Commons API on 2026-12-12 (CC BY-SA 2.0 /
4.0 and public domain, allowed by `docs/licensing.md`). Most road-level shots are one photographer's
series along the Panamericana and roads 3N, 5N, 8B and 18A (Pitxiquin, CC BY-SA 4.0).

| Band | Cue | What to look for | Core (also) | Conf. | Photos |
|---|---|---|---|---|---|
| Costa | Tumbes dry forest | Sandy tracks through low dry forest, green or leafless, yellow-flowering shrubs | TUM (PIU) | H | Tumbes dry forest ×2 |
| Costa | Northern desert scrub | Flat sandy desert dotted with low shrubs and lone algarrobo trees | PIU, LAM (LAL) | H | Chiclayo desert; Panamericana in Castilla |
| Costa | Southern bare desert | Sand and gravel with no plants at all, bare mountains to the east | ICA, ARE, MOQ, TAC (LIM) | H | Pisco–Chincha desert; desert hills near Nazca |
| Costa | Arequipa's volcanoes | A snow-capped or bare cone above green fields; anchor Arequipa | ARE (MOQ) | H | Misti from the countryside; Arequipa with Misti and Chachani |
| Costa | Green valley between bare hills | A strip of irrigated fields squeezed between bare desert slopes | LAL, ANC, LIM, ICA, ARE | M | El Brujo; a valley near Arequipa |
| Sierra | Northern green mountains | Mountains covered in shrubs and pasture, eucalyptus | CAJ, AMA (PIU, LAL, SAM) | H | Utcubamba valley, road 8B; Chachapoyas |
| Sierra | Overhanging roofs | Whitewashed adobe houses with tiled roofs overhanging on wooden posts, sometimes brightly painted | CAJ, AMA (SAM, LAL, PIU) | H | Road 8B villages ×2 |
| Sierra | Puna grassland | Flat high grassland of ichu tufts, lakes, alpacas | PUN, PAS, JUN (CUS, AYA, HUV, ARE) | H | Pampa de Junín; altiplano on the Chivay–Puno road |
| Sierra | Mantaro valley | A wide flat valley floor of fields and towns between parallel ridges; anchor Huancayo | JUN | H | Mantaro valley ×2 |
| Sierra | Dry Andean valleys | Deep dry valleys with terraces and cactus, often red-brown soil | AYA, APU, CUS (HUV, ARE) | M | Río Sondondo; Abra Málaga west slope |
| Selva | Cloud-forest roads | Winding roads cut into steep slopes of dense forest, low cloud | HUC (SAM, JUN, PAS, CUS, PUN) | H | Road 18A in Chinchao ×2 |
| Selva | Tarapoto hills | Rolling forested hills, rice fields, the Huallaga river | SAM (AMA) | H | Huallaga from the Sauce road; 5N at Morales |
| Selva | Lowland villages | Flat land, red dirt streets, wooden houses on posts, banana plants | UCA, LOR, MDD (SAM, HUC) | M | Road 5N in Uchiza ×2 |

The three zones get two photos each for their Learn card: costa (straight Panamericana through
flat desert at Olmos; Pisco–Ica desert), sierra (eucalyptus along road 3N near Cajamarca; road at
San Pablo de Valera), selva (cloud forest on road 18A; Pólvora, Tocache).

**Not proposed:** Titicaca red brick and blue glass (Plonk It H, but no free photo found: one tip
line); sugarcane around Chiclayo and Trujillo and olives in Tacna (no usable photo: tip line);
pine plantations (most of the highlands: not regional); Iquitos and its mototaxis, Puerto
Maldonado's yellow vests, Lima's lamp posts (vehicles and street furniture: outside the owner's
"landscape, greenery, houses" scope of visual-cues.md §1); the 30C and 5N through flat lowland
forest (no road-level photo yet; the lowland villages cue stands in).

## 3. What changes in the app

- **`vis` for Peru:** `data/peru/cues.json` (13 cues, the contract of visual-cues.md §4), cue text
  translated in `copy.be.ts` / `copy.ru.ts`, `vis` added to Peru's sets after `land`, the Commons
  footer line. Learn and Practice exactly as Indonesia's (photo → map, map → photo), no engine change.
- **`land`:** the zone card shows two Commons photos (same frame, credit and enlarge dialog as a
  cue card) instead of our drawing. `LandImage` becomes the `CuePhoto` shape with a list per
  zone; the three SVGs and their "own work (MIT)" credit sentence go. Practice is unchanged.
- **Docs:** RESEARCH.md §10 (cues, sources, rejected photos), the visual-cues triage row, backlog.

## 4. For the owner

1. Two sets (bands, then cues), or fold the bands into the cue set?
2. Replace the drawings on the zone cards with photos?
3. The weaker photos on the sheet: the first Tumbes shot (hazy), El Brujo (mostly flat fields),
   the second Tarapoto shot (overcast). Keep them, or look for better?
4. The three M cues stay Learn-only, as in Indonesia?

## Summary

- The bands alone teach little; the sub-areas inside them are what players use.
- Peru passes the visual cues test: Build.
- Keep `land` as the warm-up with photos, and add a 13-cue `vis` set on Indonesia's engine.
- 10 H cues drilled, 3 M Learn-only, 2 photos each, all free and linked from Commons.
- 32 photos found and checked; most are road-level, the closest to a panorama.
- Titicaca brick, sugarcane and olives have no free photos and become tip lines.
- No engine change for `vis`; `land` swaps drawings for photos.
- Four owner decisions in §4 before the build.
