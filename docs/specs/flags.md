# Country flags

> **Superseded in part (2026-12-08):** the flag now sits on the country's plate beside the
> title, pinned to the locator map's lower right corner (24 × 18 px desktop, 20 × 15 phone,
> ringed in `--bg`), with the guide link under the title; the picker shows text only. See
> "Country plate and guide link" below. The SVG, border, decorative role and Peru rules stand.

The country picker shows the selected country's flag immediately before its native
select. The name remains visible and is the accessible indication of the country;
the flag is decorative (`alt=""`, `aria-hidden="true"`). Use an SVG, not an emoji:
regional-indicator emoji do not reliably render as flags on Windows.

Use the 4:3 flag-icons variant at 20 × 15 CSS pixels, with a 1 px `--line` border
inside that footprint so white fields remain visible in both themes. The image is
available from the registry before the country data loads and is not interactive.
The native select retains its label, keyboard and platform phone behaviour; its
options remain text-only. Country changes, refresh, Back, loading and language
switching retain their existing behaviour.

On desktop the flag sits in the preferences at the right of the title; on a 390 px
phone it sits in the first row before the country select, opposite the language
select. Keep this row compact for the planned informative country locator
(built: `components/LocatorMap.tsx`). Do not repeat the flag in the title: the country name there
already identifies it, and another image adds clutter on phones. A custom listbox
would show a flag for every option, but would add keyboard, screen-reader and
mobile interaction complexity and consume space for the locator.

Peru uses the plain red–white–red civil flag: it is the everyday flag and reads
clearly at this size. The flag-icons `pe.svg` is already this variant.

## Country plate and guide link (2026-12-08)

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

