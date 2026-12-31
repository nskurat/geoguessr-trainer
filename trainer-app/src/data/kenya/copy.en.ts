import type { CountryCopy } from '../../types/geo';

/** Kenya's interface text in English (the source language). */
export const copyEn: CountryCopy = {
  countryName: 'Kenya',
  area: 'East Africa',
  subtitle: 'Counties, towns, postcodes and name beginnings: learn them, then drill until they stick.',
  setLabels: {
    dep: 'Counties',
    city: 'Towns',
    tel: 'Postcodes',
    nom: 'Name beginnings',
  },
  regionTerm: { one: 'Region', many: 'Regions' },
  departmentTerm: { one: 'County', many: 'Counties' },
  seatLabel: 'County town',
  allAreas: 'All of Kenya',
  phoneHint: '',
  tips: {
    dep: 'The county name is often written on signs, billboards and posters, and Google Maps draws county borders but not their names: learn all 47. Take one region at a time with the Area filter; the seven regions are study groups, not official ones. No county name? Look for an address and its postcode: the Postcodes set teaches them.',
    city: 'The town often follows the P.O. Box number, so learn the towns with their counties. Outside the south-west most coverage is on main roads. Google Maps numbers the road from Mombasa through Nairobi and Nakuru to Eldoret A8; older sources call it A109 and A104. In the dry east, Garissa, Hola and Garsen follow the river Tana to the sea. Landscape narrows it further: flat and dry in the east and much of the north, green farmland and tall eucalyptus in the far west, coconut palms on the coast. Turn on Relief in Learn to see where the highlands are.',
    tel: 'In “P.O. Box 123-20100” the digits after the hyphen are the postcode. Its first three digits belong to one head office (201 is Nakuru) and usually point to one county. The town often follows them. The first digit alone is an area: 0 Nairobi and around it, 1 the highlands round Nyeri, 2 Nakuru, Kericho and Narok, 3 the western highlands and Turkana, 4 Kisumu, Kisii and Migori, 5 Kakamega and Bungoma, 6 Embu, Meru and Marsabit, 7 the north-east, 8 the coast, 9 Machakos and Kitui. Treat it as an area, not a border: eight counties have two first digits, such as Laikipia with 104 (Nanyuki) and 203 (Rumuruti). Any code from 001 to 008 except 002 is mostly Nairobi; 002 is mostly the towns around it. A P.O. Box without the second number says nothing about the place, and neither do mobile numbers (07, 01). Landline codes use other digits: Nakuru is 051 on the phone, 201 in the post.',
    nom: 'The beginning of a village name often gives the region, because each people names places in its own language. Kap-, Kip- and Chep- are the Kalenjin western highlands, Git- and Gat- the Kikuyu highlands north of Nairobi, Ky- and Kith- the Kamba south-east, Nya- the south-west round Kisii and Lake Victoria, Ol- Maasai country and Laikipia, Mwa- the coast and the Taita Hills. The k and g tell two neighbours apart: Kith- is mostly Kamba, Gith- is Kikuyu. The exceptions: Nakuru lies between the areas and mixes Kap- with Git- and Gat-; Kap- and Chep- are also found on Mount Elgon (Kapsokwony) and in Trans Nzoia; Kipini is on the coast; Kith- is found in Meru; Nyahururu and Nyandarua are in the central highlands; Olenguruone is in Nakuru; Mwala is in Machakos. Ol- and Mwa- are the least reliable: about a quarter of such names are elsewhere.',
  },
  credits:
    'County outlines: IEBC, via <a href="https://data.humdata.org/dataset/cod-ab-ken">OCHA (HDX)</a>, licensed <a href="https://creativecommons.org/licenses/by/3.0/igo/">CC BY-IGO 3.0</a>, simplified; the disputed Ilemi Triangle is not drawn. Locator map and relief: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (public domain). Town coordinates and postcodes: <a href="https://www.geonames.org/">GeoNames</a>, licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Data compiled for study (see RESEARCH.md in the repository); coordinates are approximate, not survey-grade.',
};
