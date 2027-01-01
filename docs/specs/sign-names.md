# Reading names on signs: two question types in the `dep` set

**Status:** approved by the owner 2027-01-01 as proposed, all four points of "Settled" below; built the same day. First country: Bangladesh (PR 2 of its `RESEARCH.md` §9, where §4 asked for this).

## Why (geoguessr-pro)

In Bangladesh the last word of an address is usually the district, one of 64, and it is almost always in Bengali (M, two community
guides). It is the sharpest clue the country has, and no set asks it: the Bengali name is only a line on the district's card. A player who
knows where Kushtia is still can't use কুষ্টিয়া.

The names are harder to tell apart than in Latin. 12 of the 64 end in -পুর (-pur) and 9 in -গঞ্জ (-ganj), so the start of the word decides:
শেরপুর Sherpur against মেহেরপুর Meherpur, নোয়াখালী Noakhali against পটুয়াখালী Patuakhali, রাজবাড়ী Rajbari against রাজশাহী Rajshahi.

## Decisions

1. **Two question types in `dep`,** after "Find on map" and "Name it":
   - **Sign → map:** the prompt is the name as a sign writes it; tap the district. 64 questions, or those of the chosen Area.
   - **Map → sign:** a district is blue; pick its name from four signs.

   Rejected: a new study set (same units, same map); a `scr` item per district (that set teaches which script is used where, and bans place
   names); "Sign → Latin name" (it skips the map, which is where a guess ends).
2. **The data opts a country in.** The name gets a field of its own, with the country's sign language beside it. Bangladesh's names move there
   from `plate`, and `plateLang` goes: nothing else uses it. The card keeps its "In Bengali" line. Rejected: asking `plate`, which holds plate digits in
   France and "name · road prefix" in Thailand.
3. **Progress of its own.** Knowing where Kushtia is and reading কুষ্টিয়া are two skills, so sign questions don't share boxes with "Find on
   map". The two sign types share one record per district, as "Find on map" and "Name it" do.
4. **Wrong answers in Map → sign look alike.** A name counts as closer the more letters it shares at the end and the beginning, and the nearer
   it is in length. The closest one is always offered (Noakhali with Patuakhali), with two at random of the next five, so the same four don't
   return each time. In a trial on the 64 names, 23 had fewer than three real
   look-alikes (ফেনী Feni, ভোলা Bhola, ঢাকা Dhaka): length fills in there, so a short name is not given away by three long ones. The
   Area filter limits what is asked, not the wrong answers. Rejected: names of the same division, as "Name it" does: that tests the map, not the reading.
5. **Every answer shows both scripts:**
   - before the answer the prompt shows only the sign, never the Latin name;
   - a wrong tap says "That's Meherpur · মেহেরপুর"; a wrong sign says "Not Meherpur" and stays marked;
   - after the answer the prompt and all four signs show their Latin names.

   A right first try stays 1.4 s, as exact codes do, instead of the usual 0.45 s: the pair has to be read.
6. **Learn: one more choice in Labels,** "In Bengali", which writes the map's labels as on signs. Google Maps labels towns in both
   scripts, so players meet this on the guess map too. Auto stays Latin.
7. **One spelling is asked, the district portal's.** Signs vary. Bengali Wikipedia keeps redirects from other Bengali spellings for 23 of
   the 64 (read 2027-01-01), mostly a short or long i (মুন্সিগঞ্জ / মুন্সীগঞ্জ, রাজবাড়ি / রাজবাড়ী), ন for ণ (নেত্রকোনা / নেত্রকোণা), ঙ for ঙ্গ (রাঙামাটি /
   রাঙ্গামাটি) and a missing ঁ (চাদপুর / চাঁদপুর). One tip sentence says to ignore these. How often signs use them is unverified (L).
   Rejected: asking variants, as nothing says which are common.
8. **Name endings stay out.** §5 of the country's research left them for this spec. The five that pass the count are mostly villages,
   while an address ends in the district, which these questions drill. The tip line stays.

## Interface wording

"Sign → map" and "Map → sign" already exist for India's scripts, in all three languages. New:

| en | be | ru |
|---|---|---|
| Which district is on the sign? | Якая акруга на шыльдзе? | Какой округ на вывеске? |
| How do signs write this district? | Як гэту акругу пішуць на шыльдах? | Как этот округ пишут на вывесках? |
| In Bengali (Labels) | Па-бенгальску | По-бенгальски |

All three live in the country's copy (`signs`), so the interface text names no country and each language puts "district" in the right case.

## Rules

- The types appear in Practice only, and only where every district has a sign name. A saved type opens as "Find on map" elsewhere.
- Names are stored and compared in Unicode NFC (ড়, ঢ় and য় are a letter and a dot there), and no two districts share one. `validate:data` checks both.
- A sign is plain text in the device's own Bengali font on the neutral plate the Scripts set uses, never a drawn road sign. It carries its `lang`. The
  existing smoke check for empty boxes covers these names too.
- Before the answer, nothing on the page may give the Latin name: no tooltip, map label or screen-reader label.
- Everything else is as in "Find on map" and "Name it": three tries, the blinking answer, keys 1–4, the Area filter, touch targets.
- Other countries' sets and everyone's saved progress don't change.
- The sign must stay on screen on a phone. The page used to scroll the whole question card away on the first wrong tap of a round, in every
  country (`useAnchoredMap` measured the map before the card existed); fixed with this set.

## QA screen checklist (ux-expert)

Bangladesh, both types, 1280 px light and 390 px dark, in be / en / ru:
- the question-type row with four buttons: it may wrap, never scroll sideways;
- the longest sign (চাঁপাইনবাবগঞ্জ) in the prompt and in an answer tile at 390 px; conjuncts and vowel signs not cut off (ব্রাহ্মণবাড়িয়া, লক্ষ্মীপুর);
- a wrong tap, the third miss, and the four signs after the answer;
- the smallest districts around Dhaka in Sign → map on a phone;
- Learn with Bengali labels at full view and zoomed in: overlaps, and labels cut at the edge;
- WebKit as well as Chromium. Real iPhones and Android phones can't be checked here: the owner's look, or a player's.

Regression: `smoke:main` shows no change outside Bangladesh's `dep`.

## Settled by the owner (2027-01-01)

1. The two question types with their own progress (decisions 1 and 3).
2. Bengali labels in Learn (decision 6).
3. Name endings stay out (decision 8).
4. The wording above.

## Open

**Later:** Thailand could use the same types. Its 77 names in Thai are on the cards already, but how often its signs end an address with the
province, and how often in Thai only, needs its own check first. Town names in Bengali, for addresses without a district: only if players ask.
