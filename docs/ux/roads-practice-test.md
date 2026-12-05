# Roads: UX test of Practice and zooming (issue #40, part 1)

**Status:** the owner chose A′ (2026-12-05); part 2 implemented it. §7 re-runs this test on
the result, with before and after screenshots. Reviewed once by a second, independent UX
reviewer; its corrections are folded in (§6 lists what changed).

**What was tested:** `main` at `7fd33fc`, Germany's `road` set (9 class-1 Autobahns, 55
class-2), built and served with `vite preview`, driven by Playwright (Chromium): 1280 × 900
desktop (mouse) and iPhone 13 (390 px, touch), light and dark, `en` and `be`. Each run: the
Learn zoom ladder from the full view, four find questions (zoom to the target, wrong roads to
the hint and the reveal, the right road), three name questions, a double click / double tap,
pan frame times with 4× CPU throttling, and, for every one of the 64 roads, how much of its
on-screen length lies within tap reach of another road at the first zoom that draws class 2.
The probe scripts and the full screenshot set stayed in the session scratchpad; the shots
cited here are in [`roads-practice-test/`](roads-practice-test/).

## Measurements

Zoom ladder, button presses (×0.66 each) from the full view; width = the map's visible width
(estimated from the A 7's ends on screen, ±2 %; part 2 should read the app's own km value):

| Press | Desktop width | Drawn (c1 / c2) | Shielded roads | Phone width | Phone shielded |
|---|---|---|---|---|---|
| 0 | 1154 km | 9 / 0 | 9 of 9 | 846 km | **3 of 9** |
| 1 | 761 | 9 / 0 | 9 | 558 | |
| 2 | 503 | 9 / 0 | 7 | 368 | |
| 3 | 332 | 9 / 0 | 6 | **243: c2 drawn, unlabelled** | 5 of 19 on screen |
| 4 | **219: c2 drawn, unlabelled** | 9 / 55 | 4 of 11 on screen | 160: c2 shields | |
| 5 | 144: c2 shields | 9 / 55 | 6 of 7 | | |
| 8–9 | 42 km, the cap (÷28) | | 1 road on screen | | |

By wheel (one notch = ×0.84) class 2 takes ≈ 8 notches on desktop, its shields ≈ 10.

Find, desktop, first view where the class-2 target is drawn (219 km): unlabelled roads on
screen 7, 13, 9, 7 for A 17, A 46, A 71, A 99, against the 4–6 (target + 3–5 decoys) the
spec intends. Phone at 243 km: 14 of 19.

Tap crowding, **an upper bound**: the share of a road's on-screen length with any other drawn
road within the tap tolerance (12 px mouse / 20 px touch), at the first class-2 view centred
on the road. Desktop median 13 %, 10 of 64 roads above 25 % (A 99 67 %, A 37 51 %, A 52 48 %).
Phone (243 km, 20 px): median 59 %, 58 of 64 above 25 %. The metric ignores "nearest wins"
and counts every crossing (each marks ≈ 24 km as crowded on the phone), so it overstates the
risk, roughly 2× on phones; a fair re-measure (nearest other road closer than 10 / 16 px,
crossings excluded) belongs to part 2.

Timing: right first try → next question 461–467 ms; later try 816 ms; matches the spec.
Double click (desktop) and double tap (phone) on a wrong road: **two attempts spent**, the hint
shows at once; the map does not zoom. Pan with 4× CPU throttling (phone emulation, headless):
16.7 ms per frame at p95, at the full view and at the class-2 view; no shield flicker when
panning north–south just inside the 300 km threshold. Real-phone performance not measured.

## 1. Problems, by severity

**P1 — Most find questions start where the answer cannot be.** 55 of 64 roads are class 2,
which is not drawn at the full view. A typical question: "Find the A 46" over a map of nine
trunk roads; every tap says "Zoom in: roads appear as you zoom" ([desk-find-start.jpg](roads-practice-test/desk-find-start.jpg),
[desk-find-nudge.jpg](roads-practice-test/desk-find-nudge.jpg)). The player must zoom 4 presses (desktop) or 3 (phone) to a window a
quarter of the country wide, so they must already know *where* to zoom: the region step,
which is the actual pattern skill (first digit = band), happens blind and ungraded, and the
map then shows only that window. Repro: Practice, Search and click, Class All, any two-digit
target. Expected: the question starts at a view where the target can be tapped, or the
region step is the question.

**P2 — The view resets to the full country after every find question.** `frameRoad` calls
`zoomView()` on each new question, so P1's 4–5 zoom actions repeat for ~86 % of questions:
about 90 zoom actions in a round of 20 (desk advance log: viewBox back to `0 0 458 616`
each time). This is the main reason the set feels like a chore.

**P3 — On phones the map jumps under the finger.** The prompt sits above the map, and every
feedback line grows it: "That's the A 2", then the hint (3–4 lines in `en`, more in `be`),
then nudges of changing length. The map moves down by each line; after the hint it is
≈ 150 px lower ([dbl-phone.jpg](roads-practice-test/dbl-phone.jpg) against [phone-find-start.jpg](roads-practice-test/phone-find-start.jpg)). `keepQuizInView` runs only when a new
question starts. Two taps on the same screen point therefore hit different places: the phone
double tap answered "That's the A 1" after a tap on the A 2. Repro: phone, find, tap a wrong
road twice. Expected: feedback never moves the map (the "no layout shift" rule).

**P4 — Shield budget leaves labelled roads bare.** At most 12 shields (8 on phones), one per
220 / 160 px, kept clear of tier-1 city names. On the phone's full view only A 1, A 5 and
A 7 get shields; A 2, A 3, A 4, A 6, A 8, A 9 are bare ([phone-learn-full.jpg](roads-practice-test/phone-learn-full.jpg),
[phone-find-start.jpg](roads-practice-test/phone-find-start.jpg)). In find a bare road is meant to signal "candidate", so a road that
simply lost the budget is a false decoy. The trunk pattern the set is built on is not
readable at the phone's full view.

**P5 — Drawn-but-unlabelled band: decoys drown.** Class 2 is drawn at ≤ 300 km but wears
shields only at ≤ 200 km, so at the first view that shows the target *every* class-2 road is
unlabelled, and the "target + 3–5 decoys" premise collapses into 7–14 bare lines
([desk-find-zoomed.jpg](roads-practice-test/desk-find-zoomed.jpg), A 46 over Rhine-Ruhr: 13 bare roads, the pattern unreadable). One more
press fixes it, but nothing tells the player so.

**P6 — Hint neighbours and wrong roads look the same colour.** The wrong road flashes
`--red` (#e5484d) and the hint's neighbours pulse in `--hl` (#d6336c light); side by side
they read as one colour ([desk-find-hint.jpg](roads-practice-test/desk-find-hint.jpg): A 14 wrong, A 4 hinted). At the reveal the
target and the still-pulsing neighbour are both `--hl` ([desk-find-reveal.jpg](roads-practice-test/desk-find-reveal.jpg)), so "Here is
the A 17" points at two roads.

**P7 — A double tap answers twice.** There is no double-click / double-tap handler, so the
reflex "double-tap to zoom" sends two taps: on a wrong road that is two misses and the hint
at once ([dbl-desk.jpg](roads-practice-test/dbl-desk.jpg)). Repro: find, Class 1, double-click any other trunk road.
Expected: a double tap zooms and never answers.

**P8 — Name kind hides the context it needs.** The view fits the road's own box (A 17:
97 km, only Dresden named) and every other road is faint and unlabelled ([desk-name.jpg](roads-practice-test/desk-name.jpg)).
The pattern ("between the A 13 and the A 4") cannot be read; the question becomes "recognise
this squiggle". Distractors themselves are good (A 17 → A 13, A 14, A 15, A 38; A 46 →
A 40, A 43, A 44, A 45).

**P9 — Pixel hunting at true bundles.** Where roads run parallel and close (Munich ring,
Rhine-Ruhr, Rhine-Main) a slightly-off tap is a miss that costs an attempt, more so with a
finger at the phone's 243 km view; short spurs (A 44 fragments, A 99) make it about the
course, not the pattern. Real, but the crowding numbers above are an upper bound: rank it
here until re-measured.

**P10 — Roads, borders and contrast.** Zoomed in, state borders are thin dark wiggles next to
thin cased roads ([desk-learn-219km.jpg](roads-practice-test/desk-learn-219km.jpg)); in dark the road core (#c9d1e3) and the light borders
are nearly the same ([phone-find-zoomed.jpg](roads-practice-test/phone-find-zoomed.jpg)). Class-2 lines on light `--land` are thin and pale;
their non-text contrast at the drawn stroke width is not verified. 1 km simplification makes
long straight runs look stepped at ≤ 150 km.

**P11 — Smaller issues.**
- The "Zoom in: roads appear as you zoom" nudge stays after the player has zoomed and the
  target is drawn ([desk-find-zoomed.jpg](roads-practice-test/desk-find-zoomed.jpg)), until the next tap.
- On phones the zoom buttons cover ≈ 15 % of the map's width on the right (Dresden–Regensburg
  at the full view); roads under them cannot be tapped.
- The zoom cap (÷28, 41 km on desktop) is deeper than Germany needs today (one road on
  screen); it exists for class 3, so it should follow the deepest offered class.
- The reveal frames the target's own box (A 17: 42 km), so the player learns a squiggle,
  not where it sits.
- The hint pulse has no static form under `prefers-reduced-motion`.
- Shields are placed only after the view settles (~100 ms); after a question jump the old
  shields vanish and the new ones arrive a beat later.
- The name kind's live region says "runs between Dresden – Bad Gottleuba-Berggießhübel":
  for screen-reader users it is a different (termini) question. Acceptable, but say so.

**Compared with the other sets.** Department and city Practice start every question at the
same view, never need zooming to answer, and take one tap. Road find needs 4–5 zoom actions
and a pan first: it does not feel like the same app. Road name does (prompt, 1–5 keys,
summary, Leitner wording are shared).

## 2. What works and should stay

- The prompt's big blue shield, the shield style on the map (Archivo bold, real sign
  colour) and class 1 at the full view on desktop: all nine trunk roads labelled
  ([desk-learn-full.jpg](roads-practice-test/desk-learn-full.jpg)).
- "That's the A 14" with the wrong road's own shield: a miss teaches.
- The hint wording: rule first, then the crossing / neighbours ("Numbers in the 10s belong
  to the east…; the A 17 crosses the A 4").
- Neutral taps cost nothing; speed shown, not graded; auto-advance timings; outcome colours
  left on found roads; the round summary and progress block; keys 1–5 and Enter; the map
  crosshair for keyboard answering.
- Name distractors from the same band and neighbourhood.
- Panning stays smooth: road lines are drawn once and only shields re-place.

## 3. What a player needs (geoguessr-pro check)

On Street View the Autobahn number appears on blue direction and junction signs, and as a
blue shield on yellow Bundesstraße signs pointing to the Autobahn (H). The player is usually
*near* the road, not on it, and needs a position good to ~50 km within seconds: single digit
→ which trunk (learn the nine by heart); two digits → first digit = band of Länder, then the
neighbours inside the band (H, numbering per Wikipedia; spec §1). So:

- **Class 2 is a two-step read:** band → region, then neighbours → road. The current find
  grades only the second step, after the player has done the first by zooming, ungraded.
- **The exact course of a 30 km spur has little game value** (A 44 fragments, A 17, A 99):
  hitting it to the pixel is memorising a course, against owner decision 2.
- **Name is useful only with neighbours labelled:** "which road runs between the A 3 and
  the A 1 west of Dortmund?" is the read a player makes; a bare squiggle is not.
- Class 1 at the full view is right as it is.

## 4. Alternatives

### A′. Two-step find: near, then which (recommended)

```text
 Step 1, start view (full or Area)         Step 2, framed on the tap (~180 km)
 +------------------------------+          +------------------------------+
 | Find the [A 46]              |          | Find the [A 46]              |
 | Tap roughly where it runs.   |          | Right area. Now tap the road.|
 |   (9 trunk shields)          |          |   ═[A 1]═══╗   [A 2]═══      |
 |        ✕ ← tap               |   tap →  | ─[A ▢]───── ║ ──[A ▢]──      |
 |   (within 60 km: right)      |          |   [A 3]    ║  [A 44]        |
 |                              |          |  ──[A ▢]──[A 1]───[A ▢]─     |
 +------------------------------+          +------------------------------+
                                            [A ▢] = blank shield, a 40 px target
```

- **Step 1** — "Tap roughly where it runs": right when the tap is within 60 km of the
  target's course (the ~50 km a player needs; country-agnostic, safe at borders, no
  city-state pixel hunts). A miss says how far off ("About 140 km off") and gives the band
  rule, and costs a try. Two step-1 misses move on to step 2, framed on the band's region.
  Skipped whenever the target's class is already drawn at the start view (class 1 at the
  full view, or class 2 inside a small Area). Taps outside the Area are neutral.
- **Step 2** — the map frames ≈ 180 km (desktop) / 150 km (phone) **centred on the tap**,
  placed so the target falls inside the inner 70 % and clear of the zoom buttons; class-2
  shields on. Target and 3–5 decoys wear a **blank shield** that is a 40 px answer target;
  taps on the lines still count by "nearest wins". Every other road wears its number.
- **Free zoom stays:** a direct hit on the target in step 1, after zooming in, counts as
  both steps. Tries add up across both steps (three → reveal), so `Outcome`, scoring and
  Leitner are unchanged; the time covers both steps. A step change is not a new question (no
  re-scroll).

*For:* grades exactly the two reads a player makes; no zoom chores; fixed frames per device
fix P1, P2, P4, P5 and P9. *Against:* two taps for class 2 (class 1 stays one tap); a step
state in the round.

### A. Two-step find graded by Land (first draft, superseded)

Step 1 "tap a Land the road crosses", step 2 framed on the target. The review found two
flaws: a tap just over a border is a miss for a right read, and Berlin, Hamburg and Bremen
are 10–20 px targets on a phone; framing on the target puts the answer in the middle.

### B. Free zoom, fixed rendering

Keep free zoom but: draw class 2 and its shields at the same threshold (no bare band); keep
the zoom between questions; start a class-2 question at ×2.5 around the country centre; one
shield per drawn road before any second; blank shields for candidates. *For:* least change.
*Against:* still 2–4 zoom actions per question and blind region-hunting; the band step stays
ungraded; on a phone the region still has to be found by pinching.

### C. Pick from candidates

The question frames the target and its 3–5 decoys, each with a numbered blank shield
(①–⑥); the player taps one or presses 1–6. *For:* no pixel hunting, keyboard and screen
reader friendly, fastest. *Against:* the frame gives away the band (decoys cluster with the
target), so the region read is lost; becomes "name kind with a map".

**Rejected outright:** a pin you drag (slower than a tap, same precision problem); a
time-limited round (not the trainer's tone, spec §3).

## 5. Recommendation: A′, with B's rendering fixes

A′ trains the read the set exists for and removes the zoom chores; B's rendering fixes are
needed by A′'s step 2 and by Learn anyway. Changes to `docs/specs/roads.md`:

**§2 (Learn layer)**
- Thresholds: class 2 drawn **and** shielded at one threshold (no bare band), set where the
  shield budget covers every drawn class-2 road at 390 px: ≈ 220 km, confirmed by the smoke
  test. Keep the 1.3× zoom guard.
- Zoom cap: the deepest offered class's threshold ÷ 1.5, never shallower than the app's ÷14.
- Shields: every drawn road on screen gets one shield before any road gets a second; limits
  20 desktop / 10 phone. On phones tier-1 city dots stay and only their names yield to trunk
  shields.
- Look: borders in the Roads set are dashed 1 px non-scaling `--border`; roads reach 3:1 on
  `--land` in both themes and read differently from borders (a stated contrast check). Keep
  1 km simplification unless a deeper class needs finer.
- Hint pulse: a dashed `--blue` halo, never a red-family colour, static under
  `prefers-reduced-motion`. The reveal colours only the target, in `--road-sel`.
- Double tap: never delay the first tap; swallow a second tap within 300 ms and 24 px and
  zoom ×0.5 on it.
- **Feedback never moves the map:** on phones the prompt reserves its height for the
  question, and feedback, hint and nudges show in a strip over the top of the map.
- Phone zoom buttons smaller or stacked so they cover less of the map; nothing to answer sits
  under them (step 2 frames keep clear of them).

**§3 (Practice)**
- Find is A′ above: step 1 "Tap roughly where it runs" (60 km of the course), skipped when
  the target's class is drawn at the start view; step 2 framed on the tap, target in the
  inner 70 %, no clamp to the whole target.
- Candidates wear blank shields that are 40 px answer targets; every other drawn road in the
  frame wears its number. A bare road never means anything.
- Tries: three across both steps. The hint after the second miss gives the band rule (step 1)
  or the neighbours (step 2) without listing the exact Länder, which would answer step 1.
  The reveal frames the target with its neighbours' shields (≥ 150 km).
- The view is the question's: each question sets its own frame; free zoom stays; a step
  change is not a new question (no `seq` bump, no scroll).
- Nudges clear as soon as the state they describe ends.
- Name: frame at ≥ 200 km with the neighbours' shields on, but the **option roads stay bare**
  too (else elimination gives the answer); only the asked road is highlighted.
- Live region: announces the step change ("Right area. Now tap the road.") and the distance
  on a step-1 miss; Enter at the crosshair answers in both steps; name stays the
  screen-reader path.

Engine work this implies (part 2), all pure and unit-tested: `roadVisibility` thresholds; a
`findStep` field in the round, with `roadFindStep` grading the step-1 distance
(`nearestLines` already measures it); a `roadFrame(target, tap, size)` service; blank-shield
marks and coverage-first placement in `roadShieldMarks`; a double-tap guard in `MapView`; the
phone feedback strip; tokens. `RoadLayer` stays a renderer.

## 6. Second opinion: what changed after the review

An independent UX review of this report (fresh context, `ux-expert` rules, same shots and
data) agreed on the core (P1, P2, direction A over B and C) and changed:

- **Added P3**, the phone map shift, confirmed in the shots and in `keepQuizInView`; it, not
  the tap tolerance, explains the double tap's "other road".
- **Crowding (now P9) marked an upper bound** and moved down; re-measure in part 2.
- **A → A′:** step 1 graded by distance, not Land; step 2 framed on the tap, not the target;
  tappable blank shields; a direct hit after free zoom counts as both steps; step 1 skipped
  whenever the target's class is already drawn.
- **Spec corrections:** a ≈ 220 km measured threshold instead of 250; keep the 1.3× guard;
  option roads bare in name; a non-delaying double-tap guard; no-shift feedback on phones;
  the zoom-button inset; a reduced-motion hint; a stated road contrast check.

## 7. After part 2: the same routine on A′

Re-run on the part 2 branch (build served by `vite preview`, Playwright, same widths, themes
and languages; seeded `Math.random`). Shots `after-*.jpg` sit next to the earlier ones.

| Problem | Before | After |
|---|---|---|
| P1 a class-2 question starts blind | [desk-find-start](roads-practice-test/desk-find-start.jpg): "Zoom in" on every tap | [after-desk-find-start](roads-practice-test/after-desk-find-start.jpg): "Tap roughly where it runs"; a tap within 60 km frames ≈ 180 km there ([after-desk-find-step2](roads-practice-test/after-desk-find-step2.jpg)); two misses ("About 500 km off") show the hint and frame the band ([after-desk-find-band](roads-practice-test/after-desk-find-band.jpg)) |
| P2 view reset after every question | full view each time | each step frames its own view; a class-1 question skips step 1 |
| P3 phone map jumps | [dbl-phone](roads-practice-test/dbl-phone.jpg): map ≈ 150 px lower | map top at 129.5 px at the start, after the near tap and after a miss ([after-phone-find-step2](roads-practice-test/after-phone-find-step2.jpg), [after-phone-find-miss](roads-practice-test/after-phone-find-miss.jpg)) |
| P4 shield budget | phone full view 3 of 9 trunk roads ([phone-learn-full](roads-practice-test/phone-learn-full.jpg)) | 8 of 9 ([after-phone-learn-full](roads-practice-test/after-phone-learn-full.jpg); the A 8 is boxed in by the Stuttgart and München labels); desktop 9 of 9 ([after-desk-learn-full](roads-practice-test/after-desk-learn-full.jpg)) |
| P5 / P9 decoys drown, pixel hunting | 13 bare roads ([desk-find-zoomed](roads-practice-test/desk-find-zoomed.jpg)) | the 3–5 candidates in the frame wear dashed "A ?" shields that are 40 px targets; every other road wears its number |
| P6 hint vs wrong road | both read as one colour ([desk-find-hint](roads-practice-test/desk-find-hint.jpg)) | dashed blue halo on the neighbours, red only for the tapped road ([after-desk-find-band](roads-practice-test/after-desk-find-band.jpg)) |
| reveal | target and halo both highlighted ([desk-find-reveal](roads-practice-test/desk-find-reveal.jpg)) | halo gone, the target blinks, the candidates show their numbers again ([after-desk-find-reveal](roads-practice-test/after-desk-find-reveal.jpg)) |
| P7 double tap answers twice | [dbl-desk](roads-practice-test/dbl-desk.jpg) | a double tap zooms ×2 on every map; the first tap still answers at once |
| P8 name without context | [desk-name](roads-practice-test/desk-name.jpg): 97 km, one town | [after-desk-name](roads-practice-test/after-desk-name.jpg): ≈ 200 km frame, neighbours' shields, the answer roads bare |
| P10 borders vs roads | solid borders | dashed state borders in the Roads set; road contrast not re-measured |
| P11 nudge, zoom cap | nudge stayed; cap ÷28 | nudge clears once the target is drawn; cap follows the deepest class |

Belarusian ([after-desk-find-step2-be](roads-practice-test/after-desk-find-step2-be.jpg)) and dark ([after-phone-find-step2](roads-practice-test/after-phone-find-step2.jpg)) fit. Found and fixed
during this re-run: the reveal kept the target's blank shield; a far miss repeated the rule the
hint already gave; first shields gave up inside a road's first stretch (the phone's 6 of 9).

Not checked: the class-2 crowding measure (§Measurements) was not re-run; the smaller phone
zoom buttons and neutral taps outside the Area are backlog items.

## Summary

- Class 1 at the full view works on desktop; on phones only 3 of 9 trunk roads get a shield.
- 86 % of find targets are class 2, invisible at the start view: every question needs 3–5
  zoom actions, and the view resets after each question (~90 zoom actions per 20 questions).
- On phones every feedback line pushes the map down under the finger (≈ 150 px after a hint).
- Class 2 is drawn before it is labelled: at the first useful view all 7–14 roads are bare.
- Hint pulse and wrong flash share a red-family colour; a double tap spends two attempts.
- Name hides the neighbours it needs; its distractors are good.
- Keep: shields, prompt, "That's the A 14", hint wording, neutral taps, timings, summary.
- Recommend A′: tap roughly where it runs (60 km), then pick the road among blank-shielded
  candidates in a frame centred on your tap; plus one class-2 threshold, coverage-first
  shields, no-shift feedback, a double-tap guard, a distinct hint colour.
- Alternatives: B (fix rendering, keep free zoom) and C (pick from numbered candidates).
- **Owner: choose A′, B or C (or a mix) before part 2.**
