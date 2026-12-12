# Country plate, flag and guide link

**Status:** built 2026-12-08 (the flag first sat in the picker, 2026-11; replaced).

## Flag

- The 4:3 [flag-icons](https://github.com/lipis/flag-icons) SVG (MIT, `data/FLAGS-LICENSE.md`), never
  an emoji (regional-indicator emoji do not render as flags on Windows). Decorative (`alt=""`,
  `aria-hidden="true"`): the country name is the accessible identity.
- Pinned to the locator map's lower right corner (24 × 18 px desktop, 20 × 15 phone), ringed in
  `--bg`, with a 1 px `--line` border so white fields show in both themes. Available from the
  registry before the country data loads; not interactive. Never repeated in the title.
- The everyday civil variant (Peru's plain red–white–red); ask the owner only if that is contested.
- The pickers top right are native selects with text-only options: a custom listbox with flags
  would cost keyboard, screen-reader and phone behaviour.

## Plate and guide link

The country's identity is one group at the left of the header: the **plate** (the locator map,
76 × 57 px desktop, 56 × 44 phone, with the flag on its corner) spans the title, subtitle and a
**guide link** under them. The top right holds only the country and language pickers, so the
locator no longer reads as a control. On phones the pickers stay the first row; the plate and
title come next, the link under the title (the subtitle is hidden there).

- The guide is registry data (`CountryEntry.guide`: a brand name and an https page), shown
  before the country loads; a country without one shows no link. Every country links its
  Plonkit page.
- The link is a pill in `--blue` on `--card` with a `--line` border, 32 px tall, text
  `guide.link` ("{name} guide", be «Даведнік {name}», ru «Гайд {name}») and an arrow; it opens
  in a new tab with `rel="noopener noreferrer"`, and its accessible name adds `guide.newTab`.
  No Plonkit logo (licensing): text only. It is hidden in print, as is the locator.
- Rejected: the link among the pickers (crowded, competes with the selects on phones); in the
  Learn card (a guide to the country, not to the selected unit); in the footer (unseen); the
  flag in the title text (breaks the title, worst in Cyrillic).

