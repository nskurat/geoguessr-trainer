# Country flags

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
