# Exact area codes: two new question types in the `tel` set

**Status:** built 2026-12-17 (approved by the owner the same day; Brazil PR 4; Brazil `RESEARCH.md` §8, §10; Vietnam `RESEARCH.md` §9).

## Why (geoguessr-pro)

In Brazil a two-digit area code (DDD) is on nearly every shop sign, van and billboard, and almost
every code lies in one state: "(47)" is Santa Catarina, "(41)" Paraná. The `tel` set today drills
only the zone (the first digit, a group of states); the exact codes are on the cards and the Learn
map but never asked. The trap the zone quiz cannot teach is inside a zone: 41–46 Paraná vs 47–49
Santa Catarina, 81/87 Pernambuco vs 82 Alagoas vs 83 Paraíba. Vietnam has the same data (one
four-digit code per pre-2025 province, 0214 Lào Cai): less often seen on signs (mobile numbers
dominate, M/L), but it costs nothing more once the engine asks it.

## Decisions

- **Two question types on `tel`**, not a new study set: the codes are the phone set's own data,
  and the Learn map already labels them. Rejected: a new set (a fifth button in Brazil's set row for
  the same map), a toggle on `dep` (`dep` asks states, not codes).
  - **Code → map:** "Where is <b>47</b>?"; tap the state. One question per code (Brazil 67, Vietnam 63, France 92).
    Three tries as in "Find the zone": a wrong tap costs a try, the third miss reveals the answer, and
    Next moves on.
  - **Map → code:** a state is highlighted; pick its code from four choices. One question per
    state; a state with several codes is asked with one of them, picked at random each time.
    Distractors are codes of other states in the same zone first (41–46 against 47), then of
    neighbouring zones; never another code of the asked state.
- **Every country with exact codes gets them** (owner, 2026-12-17): Brazil, Vietnam and France,
  wherever the phone data has `localPrefixes`. France's prefixes are often shared (34 of 92 by two or
  three départements, "05 55" by Corrèze, Creuse and Haute-Vienne); the shared-code rule below covers
  it. Rejected: an opt-in flag that left France out (proposed, overruled by the owner).
- **A code is written as on signs:** the zone and the local digits joined by the country's join
  (`localCode`): "47", "0214". A unit with no local prefixes is asked by its zone (Vietnam's 024 Hà
  Nội, 028 TP Hồ Chí Minh).
- **A shared code accepts every unit that lists it** (owner, 2026-12-17): Brazil's 61 is Distrito
  Federal's and serves the Goiás towns around Brasília, so a tap on either is right and the reveal
  lights both; France's shared prefixes work the same way. Rejected: DF only for 61.
- **Feedback names the tapped state with its codes** (the Learn tooltip's line: "PR · Paraná → 41/42/…"),
  so a miss inside a zone teaches the split; the reveal after the third miss does the same for the
  answer.
- **Progress is kept per code for Code → map and per state for Map → code**, apart from the zone
  questions' records (Leitner boxes do not mix between question types).
- **No filter in this version:** the "Near zone borders" filter stays on "Which zone?" only.
  Rounds and spaced repetition pick the codes.
- **Learn is unchanged:** codes are already labels on the map and lines on the card.

## Rules

- The question types appear in Practice only, after "Find the zone" and "Which zone?", for every
  country whose phone data has exact codes. They are the zone types' `find` and `name` with the
  setting `exact` on; on a country without exact codes that setting is ignored, so a saved exact
  type opens as its zone type.
- Labels are short and arrow-shaped like the cue sets': en "Code → map" / "Map → code", be
  "Код → карта" / "Карта → код", ru "Код → карта" / "Карта → код". At 390 px the four buttons
  may wrap to two rows; they must not scroll sideways.
- A code is never translated or reformatted per language.
- `validate:data` already fails on a unit with no zone where `tel` is offered, and now on local
  prefixes given for an unknown unit; a unit with no local prefix is asked by its zone, so no unit is
  left without a code.
- Map → code never offers a distractor that is also a code of the asked unit (a shared code is that
  unit's too).

## QA screen checklist (ux-expert)

Brazil and Vietnam, both new types, 1280 px light and 390 px dark, be / en / ru:
the question-type row (four buttons, wrapping), a Code → map prompt and a wrong tap inside the zone
(Paraná for 47), the third-miss reveal of 61 (DF and GO both lit), a Map → code question for
Distrito Federal (the smallest unit: the 32 px touch target) and for São Paulo (nine codes), the
round summary. France: a shared prefix in Code → map ("05 55": three départements lit at the
reveal) and the Paris ring in Map → code at 390 px. Density risk: Vietnam's Red River delta provinces in Code → map at 390 px.

## Open

- Exact codes without zones (Kenya's postcodes, Slovakia): [codes-only.md](codes-only.md), built 2026-12-29.
- Later: a zone filter ("only 4x codes") if rounds feel too wide; pre-2017 Vietnamese codes as a
  separate drill; Brazil's Rio Negro (48 per Wikipedia) to check against Anatel; plate-code quizzes
  (Vietnam, Ecuador, France) may reuse Code → map with several codes per unit (backlog).
