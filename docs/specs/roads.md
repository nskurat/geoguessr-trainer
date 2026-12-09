# Road numbers as a study set: abandoned

**Status:** abandoned by the owner on 2026-12-08, after the `geoguessr-pro` review. This is a
record, not a plan.

**What it was.** A `road` study set: a road layer that drew roads as you zoomed in, with
number shields, plus Practice to find a road ("near, then which") and to name one. Germany's
Autobahns were the pilot: 64 roads in `roads.json`, courses from OpenStreetMap in
`roads.osm.json`, and `npm run build:roads`. Guatemala (CA routes), Thailand (first-digit
rule) and Peru were lined up next. The spec was approved on 2026-11-28, built in PRs #25,
#36, #37, #51 and #53, and removed on 2026-12-08.

**Why it was dropped.** A road number shows on Street View only at junctions and on-ramps.
When it does, the rest of the meta and a quick scan already pin down the big roads, so the
drill cost more map time than it saved. Where a numbering rule is worth knowing, it fits in
one tip line: Germany's city tip carries the Autobahn rule (odd numbers north–south, even
numbers east–west, the first digit is a region).

**What stayed.** The country locator map (`scripts/build-locator.ts`, `locator.json`, shown
on the country's plate beside the title since 2026-12-08, [flags spec](flags.md)); double-tap zoom on every map; and feedback that never moves the
map on phones (`state/useAnchoredMap.ts`). The OpenStreetMap policy in `docs/licensing.md`
still stands, but nothing bundled uses OpenStreetMap now.

**To see it.** Read this file, `docs/specs/roads-practice-plan.md` and
`docs/ux/roads-practice-test.md` at commit `3acd250`. Revive it only with a new owner
decision.
