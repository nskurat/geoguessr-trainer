import type { CountryCopy } from '../../types/geo';

/** Czechia's interface text in English (the source language). */
export const copyEn: CountryCopy = {
  countryName: 'Czechia',
  area: 'Europe',
  subtitle: 'Regions, cities, rivers and phone codes: learn them, then drill until they stick.',
  setLabels: {
    dep: 'Regions',
    city: 'Cities',
    riv: 'Rivers',
    tel: 'Phone codes',
  },
  departmentTerm: { one: 'Region', many: 'Regions' },
  seatLabel: 'Seat',
  plateLabel: 'Plate letter',
  allAreas: 'All of Czechia',
  phoneHint:
    'Landlines have nine digits and no leading 0, often after +420: 377 123 456. The first two digits give the region; the small labels show the second one (1 3 4 in Jihomoravský: 51, 53, 54). Praha is a plain 2. Numbers starting 6 or 7 are mobiles, 8 special rates and 9 networks: none of them names a region.',
  tips: {
    dep: 'Go round the border first, then fill in the middle, and anchor each region on its seat; Středočeský surrounds Praha and is run from it. Without a town name, look for smaller signs. Three-digit road numbers rise round Prague: low 1xx south of it, then west, north and east, with the high 4xx in Moravia and Silesia; 5xx and 6xx tell you nothing. A postcode’s first digit is a broad area: 1 Prague, 2 the centre, 3 west and south, 4 north, 5 east Bohemia and most of Vysočina, 6 south Moravia, 7 north and east Moravia. Half-timbered houses point to the north-west and north, village rows with big gates to Moravia, vineyards to Jihomoravský. Street-name plates are usually red; blue is commoner in the east, and Brno has white with red. The letter after a number plate’s first digit is the region where the car was first registered (A Praha, B Jihomoravský, T Moravskoslezský): click a region to see its letter.',
    city: 'Many towns share a name, so read the second half. Ústí nad Labem is in the north, Ústí nad Orlicí in the east; Veselí nad Lužnicí is in the south, Veselí nad Moravou in the south-east; Jablonec nad Nisou and Jablonec nad Jizerou are both in Liberecký. “Na Moravě” means “in Moravia”, not on the river: Nové Město na Moravě is in Vysočina. “Valašsk-” points to Zlínský, “na Hané” to the plain round Olomouc, “na Šumavě” to the south-western border.',
    riv: 'The river is often in the town’s name: “nad Labem” is “on the Labe”. Nad Nisou is always Liberecký, nad Lužnicí always Jihočeský, nad Odrou Moravskoslezský. The Orlice has two arms that meet above Týniště, and towns on both are “nad Orlicí”; the upper Berounka is called the Mže. Three names that are not drawn: nad Oslavou is in Vysočina, nad Metují in Královéhradecký, nad Bečvou in Olomoucký or Zlínský. Learn a river with the River filter, which lists its towns from source to mouth, then use Place towns.',
    tel: 'Find a landline on a shop sign, skip +420 and read two digits: they give the region exactly. The first one already splits the country: 2 Praha, 3 the west, south and centre, 4 the north and east of Bohemia, 5 Moravia, Silesia and Vysočina. Drill the pairs with Code → map. Most numbers you see are mobiles (6 or 7), which tell you nothing. Praha and Středočeský are one official area, so near the city boundary trust the code less. Do not mix it up with the postcode: phone 46 and 49 have postcodes starting 5, phone 57 and 58 starting 7. A leading 0 means Slovakia, or an old sign from before 2002.',
  },
  credits:
    'Region outlines, river courses, locator map and relief: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (public domain); a few river stretches are drawn by hand. Town coordinates: <a href="https://www.geonames.org/">GeoNames</a>, licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Phone codes follow the national numbering decree. Data compiled for study (see RESEARCH.md in the repository); coordinates and courses are approximate, not survey-grade.',
};
