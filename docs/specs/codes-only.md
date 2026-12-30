# Codes-only `tel` set: exact codes without zones, and Kenya's postcodes

**Status:** built 2026-12-29 for Kenya (PR "Kenya: postcodes"); approved by the owner the same day, all four decisions as recommended (below). Slovakia's area codes
built 2026-12-30 (PR "Slovakia: area codes"). The United States' area codes, with the Area filter and labels that fit their unit: built 2026-12-30.
Extends [area-codes.md](area-codes.md), which stays as it is for Brazil, Vietnam and France.

## Why (geoguessr-pro)

- In Kenya an address on a sign often reads "P.O. Box 123-20100". The digits after the hyphen are the postcode, and
  the first three (201) point to one head office, here Nakuru, and usually to one county.
- The `tel` set can't ask this. It gives each unit exactly one zone, the first digit, and builds every code on it. Eight
  counties have postcodes with two first digits (Laikipia 104 and 203), so a zone question would mark right answers wrong.
- Slovakia has the same problem: Trenčiansky kraj has 032, but also 042 and 046. Its area codes are the second set on this mode.
- The set also says "area code" and "landlines", which is wrong for a postcode.

Data behind it: Kenya's [RESEARCH.md §4](../../trainer-app/src/data/kenya/RESEARCH.md).

## Decisions

**The mode**
- **A country gives either zones or codes.** Codes-only phone data lists each full code with its units and has no zones. Practice then
  offers two question types, **Code → map** and **Map → code**; the two zone types and the "Near zone borders" filter are
  not shown. Rejected: a zone per code instead of per unit (it keeps a first-digit quiz that has no single right answer);
  a new study set (the same questions, progress and map as `tel` under another name).
- **A code has main units and, sometimes, "also" units.** Main units are right answers. A tap on an "also" unit costs no
  try and says so, as in the visual cues. Rejected: every unit is a right answer (Kwale would light up for 801, Mombasa's code,
  because of one office); leaving the strays out (a correct tap would be marked wrong).
- **Two first digits need no special case.** Each code is its own question, so Laikipia is right for 104 and for 203.
  Rejected: splitting a county, or keeping only its commoner digit.
- **Map → code** asks a unit for one of its main codes, picked at random. The three wrong options share the longest beginning
  with the answer (for 201: 202–206 first), and are never a code of that unit, main or "also". This replaces "same zone
  first", which needs zones.
- **Each code may name its town** (201 Nakuru, 041 Žilina; Nairobi's street offices and 002 name none). The town follows the code in the feedback and on the card: it is the
  best way to remember a code, and the player meets the same name in the towns set.

**Wording**
- **The data says what the code is, a phone code or a postcode**, and the interface has one set of texts for each. Rejected:
  free text per country (three languages each time, and the next postcode country would translate it again).

| Text | en | be | ru |
|---|---|---|---|
| Set button | Postcodes | Паштовыя індэксы | Почтовые индексы |
| Code → map | Tap where postcodes start with **201** | Націсніце туды, дзе паштовыя індэксы пачынаюцца з **201** | Нажмите туда, где почтовые индексы начинаются с **201** |
| Map → code | What do postcodes here start with? | З чаго пачынаюцца паштовыя індэксы тут? | С чего начинаются почтовые индексы здесь? |
| Tap on an "also" unit | Used in part of {name} too, but mainly elsewhere. Try again. | Ёсць і ў частцы {name}, але пераважна ў іншым месцы. Паспрабуйце яшчэ. | Есть и в части {name}, но в основном в другом месте. Попробуйте ещё. |

  Slovakia keeps the existing phone wording ("Tap where the area code is").

**Kenya's codes**
- **Drill the first three digits: 57 codes, 001 to 904.** 41 have one main county, and every county has at least one code.
  Rejected: all five digits (over 600 codes, and the last two only number the office); two digits (20 would cover Nakuru,
  Kericho, Nyandarua, Bomet, Narok and Samburu); the first digit alone (an area, not an answer).
- **Main or "also":** a county is main for a code when the Posta Kenya directory lists two or more offices there, or one in a town of
  our towns set, or it is the code's only county. One other office makes it "also". Result: 76 main pairs, 14 "also".
- **Nairobi keeps all seven of its codes** (001–006, 008). Four are Nairobi alone and easy, but they are the ones a player meets
  most. Rejected: dropping 003, 004 and 008, one office each.
- **The county comes from the office's name and Posta's county field**, never from map points: Posta's own points put dozens of
  offices in Nairobi by mistake, and GeoNames' are partly rough. The corrections are listed in RESEARCH.md §4.

## Screens (ux-expert)

- **Learn, map:** counties keep the colours of the Counties set (by study group; one hue per unit where a country has no groups), because
  no colour could stand for a first digit. Codes are the labels, at the size of county names, in the existing collision
  pass: those that don't fit fade until zoomed in.
- **Learn, list:** the zone legend is replaced by buttons, one per code, in rows by first digit (for Slovakia by 02, 03x, 04x, 05x:
  the first digit that differs). Picking 201 highlights its main counties and hatches the "also" ones; the card names the town and
  counties. Tapping a county shows its codes. The ten first-digit areas stay in the tip.
- **Practice:** screens as in area-codes.md. The code stands alone and large. For postcodes a line under it shows where to look:
  "P.O. Box 123-**201**00". The answer lights every main county and hatches the "also" ones.
- **Tips:** the first-digit list moves from the Counties tip to the new set's tip; one sentence pointing to the set stays.
- **Area filter** (2026-12-30, approved with the United States' spec, RESEARCH.md §5): a codes-only set of a country with regions has it, so Kenya
  gains it too. The filter keeps the codes with a main unit in the region and, for Map → code, the region's units. Units outside are grey and
  don't take taps; one that is a right answer for the code still lights up with the answer. Rejected: a filter by first digit (in the US it means nothing).
- **Labels fit their unit** (2026-12-30): a unit's codes take the fewest lines, of up to six codes, that fit its box at the current zoom, and
  are hidden until zoomed in when none do. On a phone, one-line labels lay over the neighbours (Louisiana's codes on Texas and Alabama)
  and named the wrong state. A single code always shows. Rejected: "24 codes" as a stand-in (a number to misread as a code); a smaller font.

## Rules

- `validate:data` fails when a country has both zones and codes-only data, a unit without a main code, a code without a main unit, a unit
  both main and "also" for one code, or an unknown unit.
- Countries with zones must not change: same questions, texts, progress and Learn map.
- Progress keys are those of the exact codes, per code and per unit. A saved zone question type opens as the matching
  code type.
- Codes are written as on signs, leading zero included, and never translated.
- Kenya's credit line gains postcodes: GeoNames, CC BY 4.0. Posta Kenya is used for facts only.

## Delivery

1. **"Kenya: postcodes"**: the mode and Kenya's data. A test fixture shaped like Slovakia (leading zeros, no study groups, one unit
   with codes of two first digits) shows that the mode serves it.
2. **"Slovakia: area codes"**: data only (Slovakia RESEARCH.md §4). Its main / "also" rule goes by towns, not by the number of places (owner, 2026-12-30).

3. **"United States: area codes"**: 281 codes, the Area filter and labels that fit their unit.

## QA screen checklist

Kenya, 1280 px light and 390 px dark, be / en / ru: Learn at full view and zoomed into the west (Kisii, Nyamira, Vihiga) and Nairobi (seven codes
on a small unit); 002 picked (four main counties) and 402 (two main, two "also"); Code → map for 203, right on Nyandarua and on Laikipia; an "also" tap (Kwale for
801) that costs no try; the third miss on 010; Map → code for Nairobi and Vihiga (touch targets); the Belarusian heading, the longest,
above the map. Brazil, Vietnam, France and Thailand: Learn and every question type unchanged (`smoke --compare`).

## Owner decisions (2026-12-29: all four approved as recommended)

1. **Three-digit codes, 57 of them**, as Kenya's drill. Recommended: yes.
2. **A tap on an "also" county costs no try.** Recommended: yes. The alternative is to accept it as right.
3. **The wording in the table**, above all the Belarusian. Recommended: as written.
4. **Buttons for the codes in Learn.** Recommended: yes. Without them the PR is smaller, but a code can't be looked up,
   only a county.

## Open

Nothing.
