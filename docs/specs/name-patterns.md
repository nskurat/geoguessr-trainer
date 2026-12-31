# Name patterns: beginnings of place names in the `nom` set

**Status:** approved by the owner 2026-12-31. PR 1 (wording, `names:count`, Indonesia) and PR 2 (Thailand, Vietnam) built the same day; Kenya to come.

## Why (geoguessr-pro)

In many countries the start of a place name says more than its end: Ci- is West Java and Banten, Mae is
Thailand's north, Buôn is Đắk Lắk. Seven countries were waiting in the backlog for a "prefix pattern kind".

**The engine already has it.** A pattern is a label, an area and example towns; no code reads the
label. France has drilled "Plou-, Ker-, Tré-" and "Ll-" from the start. Only the interface words say
"ending". So the work is wording plus sourced data per country, not a new question type.

## Decisions

1. **One neutral wording for every country**, not a separate prefix kind. France mixes both in one
   set, so two kinds would split it. Rejected: a per-country "beginning / ending" switch (three
   more keys per language, and still wrong for France).

   | Today (en) | New en | New be | New ru |
   |---|---|---|---|
   | Ending → area | Name part → area | Частка назвы → мясцовасць | Часть названия → местность |
   | Area → ending | Area → name part | Мясцовасць → частка назвы | Местность → часть названия |
   | Which ending is typical here? | Which name part is typical here? | Якая частка назвы тут тыповая? | Какая часть названия здесь типична? |
   | Pick the ending | Pick the name part | Выберыце частку назвы | Выберите часть названия |
   | Typical endings here: | Typical name parts here: | Тыповыя часткі назваў тут: | Типичные части названий здесь: |

   The set's own name stays in each country's copy: "Name endings" for Germany, Poland and India, "Name
   beginnings" for the new countries; France, which has both, becomes "Name parts".
2. **Labels show where the part stands:** "Ci-" the name begins so, joined or apart (Blangpidie, Blang Ara); "Mae …" always a
   separate first word (Banjar Ubud, not Banjarmasin); "-ice" an ending. `names:count` reads the label the same way.
3. **A pattern gets in only if it passes the count** (rules below). `npm run names:count -- <country>` does
   the counting (`--find` lists beginnings nobody named).
4. **Countries**, from GeoNames populated places assigned to units by the trainer's own outlines:

   | Country | Verdict | Patterns (share of all such names inside the area) |
   |---|---|---|
   | **Indonesia** | **Yes, first** | Ci- (94 %, Jawa Barat, Banten) · Oe- (100 %, Nusa Tenggara Timur) · Meunasah, Blang (98 %, Aceh) · Lumban, Huta (97 %, Sumatera Utara) · Banjar … (94 %, Bali) · Talang (93 %, southern Sumatra) · Parit (87 %, Riau, Jambi) · Long … (99 %, Kalimantan Utara, Timur) · Dasan (98 %, Nusa Tenggara Barat) · Bonto (94 %, Sulawesi Selatan) |
   | **Thailand** | **Yes** | Mae, San, Sop … (89 %, north) · Non, Kham, Phon … (94 %, Isan) · Khuan … (95 %, south) · Kampong … (98 %, Pattani, Yala, Narathiwat; Ba and Bue, approved with it, were dropped in the build: GeoNames' split syllables, joined on signs) |
   | **Vietnam** | **Yes** | Plei, Kon, Đắk (94 %, Gia Lai, Kon Tum) · Buôn … (93 %, Đắk Lắk and neighbours) · Ấp … (91 %, south) · Bản, Nà … (83 %, northern mountains) · Giồng … (83 %, Mekong coast) |
   | **Kenya** | **Yes** | Kap-, Kip-, Chep- (81 %, western Rift) · Git-, Gat- (87 %, Kiambu to Embu) · Ky-, Kith- (86 %, Machakos, Kitui, Makueni) · Nya- (81 %, south-west) · Ol- (78 %, Maasai south and Laikipia) · Mwa- (72 %, coast) |
   | **Slovakia** | Later | Horný, Dolný (99 %) against Vyšný, Nižný (88 %, east and Žilina) is a real split, with Liptov-/Orav- and Šariš-/Spiš-; but eight units and overlapping areas leave two or three options per question |
   | **Guatemala** | No, stays a tip | Se- and Xe- are villages only, no town has them; El / Los are half outside the east; -tenango is clean (94 %) but alone |
   | **Brazil** | No, dropped | Nova / Novo: 25 % inside its best six states, twice as many towns outside as in |

   Two beliefs did not survive the count: **Nong** (Thailand) is 51 % Isan, as common in Chon Buri and
   Nakhon Sawan; **Bang** and **Khlong** have only 38 % and 30 % in Bangkok and its neighbours and
   run on into the south and east. They go into the tip as warnings.
5. **Three PRs:** (1) wording, the script, Indonesia; (2) Thailand and Vietnam; (3) Kenya. Each ships alone.
   Rejected: all at once (four countries of sourced data in three languages is too much to review).

## Rules

- A pattern needs ≥ 80 % of its names inside its area and a rate there ≥ 10 times the rate outside; 70–80 % only
  with a clear origin, and the outliers named in the text (Mwa-, Ol-).
  For new patterns: Poland's endings, chosen on towns only, fall short of it on all places.
- At least three patterns whose areas mostly do not overlap, so "Area → name part" has real options.
- At least seven real places per pattern, towns before villages. Some patterns are hamlet names only
  (Lumban, Bonto, Kampong): their examples are villages with checked coordinates.
- On the map, example names that would overlap are hidden until a zoom makes room (`fitDotNames`); the card lists them all.
- Each pattern's origin has a source besides GeoNames, noted in RESEARCH.md. An unsourced origin is left out, not guessed.
- A beginning must be a word of its own on signs: GeoNames writes Malay names in Thailand syllable by syllable (Ba Cho), signs join them (Bacho).
- Spelling and accents are those on local signs. Counts ignore accents, so check look-alikes by hand (Bản and Bàn, Ấp and Áp).
- Vietnam's areas use the 63 old provinces, like its other sets.
- GeoNames is credited in each country's footer; saved progress is untouched, because ids and question kinds stay.

## What the counts cannot show

How often a name is on a road that Street View covers. GeoNames is also uneven (Kenya has 6,600 places,
Indonesia 250,000), so Kenya's shares rest on 64–198 names per pattern. `geoguessr-pro` reviews each list before its PR.

## Settled by the owner (2026-12-31)

The list, the order (Indonesia first) and the wording, as proposed.
