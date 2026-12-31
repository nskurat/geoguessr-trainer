import type { CountryCopy } from '../../types/geo';

/** Thailand's interface text in English (the source language). */
export const copyEn: CountryCopy = {
  countryName: 'Thailand',
  area: 'Southeast Asia',
  subtitle: 'Provinces, cities, area codes and name beginnings: learn them, then drill until they stick.',
  setLabels: {
    dep: 'Provinces',
    city: 'Cities',
    tel: 'Area codes',
    nom: 'Name beginnings',
  },
  regionTerm: { one: 'Region', many: 'Regions' },
  departmentTerm: { one: 'Province', many: 'Provinces' },
  seatLabel: 'Capital',
  plateLabel: 'In Thai script (name · rural-road prefix)',
  allAreas: 'All of Thailand',
  phoneHint:
    'Numbers with 10 digits starting 06, 08 or 09 are mobiles or internet phones and tell you nothing about the place. A landline has 9 digits: 02 and seven more is Bangkok and its neighbours, every other code has three digits. The second digit already narrows it down: 03 the centre, east and west, 04 Isan, 05 the north, 07 the south.',
  tips: {
    dep: 'Learn one region at a time with the Area filter, then switch to All of Thailand. The six regions are the official geographic ones: Phak Nuea (the mountainous north), Isan (the flat north-east: red soil, rice and cassava), Phak Klang (the central plains around Bangkok, up to Phitsanulok and Sukhothai), Phak Tawan Ok (the east coast, fruit and durian around Chanthaburi), Phak Tawan Tok (the hills on the Myanmar border, from Tak down to Prachuap Khiri Khan) and Phak Tai (the peninsula: rubber and oil palm, mosques and Jawi script in the deep south). Click a province to see its name in Thai script and its two-letter rural-road prefix: a waystone or sign reading ชม. 3010 is a rural road in Chiang Mai. A very wide river with Laos on the far bank is the Mekong: you are on the Isan border between Loei and Ubon Ratchathani, or near Chiang Saen and Chiang Khong in the far north.',
    city: 'Start with the towns on the four trunk roads out of Bangkok: Highway 1 north (Nakhon Sawan, Kamphaeng Phet, Tak, Lampang, Chiang Rai), Highway 2 north-east (Nakhon Ratchasima, Khon Kaen, Udon Thani, Nong Khai), Highway 3 along the east coast (Chon Buri, Pattaya, Rayong, on to Trat) and Highway 4 south (Hua Hin, Chumphon, then down the west coast to Hat Yai). National road numbers follow the same plan: a first digit of 1 is the north, 2 the north-east, 3 the centre, east and the top of the peninsula, 4 the rest of the south. Green highway signs give the names in Latin script under the Thai; small roads may show Thai only, so learn to recognise a few province names in Thai (click a province).',
    tel: 'Shop signs and roadside adverts in Thailand often show a phone number, and a landline gives the area at once. Learn the second digit first (03 centre, east and west, 04 Isan, 05 north, 07 south), then the zones inside each group with Which zone? Ignore numbers starting 06, 08 or 09: those are mobiles or internet phones. A few districts follow a neighbouring code (Phutthamonthon 02, Nam Nao 043, Sam Ngam and Wachirabarami 055); the map shows each province’s main code.',
    nom: 'The first word of a name often gives the region. Ban only means village, so read the word after it. Mae, San and Sop are the north (Mae Sai, San Kamphaeng, Sop Prap), down to Mae Sot in Tak. Non, Kham and Phon are Isan. Khuan is the south. Kampong is Pattani, Yala or Narathiwat; its villages are small, and small roads may have signs in Thai only. Two traps: Nong is everywhere, only half of its names are in Isan, and Bang and Khlong do not mean the centre, they run on into the south and east.',
  },
  credits:
    'Province outlines: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (public domain). Town coordinates: <a href="https://www.geonames.org/">GeoNames</a>, licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Area codes follow the numbering plan of the NBTC (National Broadcasting and Telecommunications Commission). Data compiled for study (see RESEARCH.md in the repository); coordinates are approximate, not survey-grade.',
};
