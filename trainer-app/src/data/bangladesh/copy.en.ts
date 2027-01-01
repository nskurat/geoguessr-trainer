import type { CountryCopy } from '../../types/geo';

/** Bangladesh's interface text in English (the source language). */
export const copyEn: CountryCopy = {
  countryName: 'Bangladesh',
  area: 'South Asia',
  subtitle: 'Divisions, districts, towns and visual cues: learn them, then drill until they stick.',
  setLabels: {
    reg: 'Divisions',
    dep: 'Districts',
    city: 'Towns',
    vis: 'Visual cues',
  },
  regionTerm: { one: 'Division', many: 'Divisions' },
  departmentTerm: { one: 'District', many: 'Districts' },
  seatLabel: 'District town',
  signs: { label: 'In Bengali', find: 'Which district is on the sign?', name: 'How do signs write this district?' },
  allAreas: 'All of Bangladesh',
  phoneHint: '',
  tips: {
    reg: 'Addresses never name the division, but Google Maps draws its borders (thin dots, no names), and roofs and landscape change from one division to the next. Look at the ends of a tin roof. In Khulna, Rajshahi and most of Dhaka the slopes meet in a point; in Sylhet, Mymensingh and the north of Dhaka there is a small triangle under the ridge; the other three divisions have both. Nearly the whole country is flat, so hills say a lot: forested hills are the south-east (Khagrachhari, Rangamati, Bandarban), a ridge on the horizon, already in India, is the northern edge of Mymensingh and Sylhet. Turn on Relief in Learn to see the hills. Plants help too: tea is mostly the south of Sylhet, with a little in Chattogram and the far north-west; rows of eucalyptus are most typical of Rangpur; casuarina, a tree with long soft needles, is the coast of Chattogram; a huge open plain that floods in the rains is the haor country of Sunamganj, Netrokona and Kishoreganj. Two very wide rivers are borders: the Jamuna keeps Rangpur and Rajshahi apart from Mymensingh and Dhaka, the Padma keeps Rajshahi apart from Khulna.',
    dep: 'Read the last word of an address on a shop sign, poster or banner: it is usually the district. The order is local place, upazila (the town), district, almost always in Bengali, so click a district to see its name as signs write it. Start with the pieces that repeat: পুর is -pur, গঞ্জ is -ganj, বাজার is bazar, and সদর (sadar) after a name means the district’s own town. Spelling on signs varies a little: ignore ি against ী, ন against ণ, ঙ against ঙ্গ, and a missing ঁ. Don’t trust the first word: villages called Durgapur are found in 40 of the 64 districts. Sometimes the district is missing, and then the last word is the town. Older signs in Latin letters use the spellings from before 2018: Chittagong, Comilla, Barisal, Jessore, Bogra. Sherpur is a district, but also a town in Bogura; Nawabganj near Dhaka is not Chapai Nawabganj. Bengali letters alone do not prove Bangladesh: the Indian states of West Bengal and Tripura use them too, but their road numbers begin with NH or SH, here with N, R or Z. Take one division at a time with the Area filter.',
    city: 'Google Maps labels towns, so a town read on a sign is the quickest way to a close guess; green signs on national highways give it in Bengali and in English. Learn the towns along the main roads out of Dhaka: N1 to Cumilla, Chattogram, Cox’s Bazar and Teknaf; N2 to Bhairab and Sylhet; N3 to Mymensingh; N4 to Tangail and Jamalpur; N5 to the north-west, through Bogura, Rangpur and Saidpur; N8 to Barishal. N6 branches off towards Rajshahi, and N7 runs through Jashore and Khulna to Mongla. A branch keeps the first digit: N102 belongs to N1. Village names have local endings: -chhari is mostly the Hill Tracts and the rest of the south-east, -kati, -kathi and -bunia are the south around Barishal. If a postcode follows the name, as in Cumilla-3500, its first two digits belong to one district. Phone numbers don’t help: 01 is a mobile, and the old landline codes are being replaced. Smaller towns appear as you zoom in.',
    vis: 'Use these when no sign is in view. Pick a cue to see where it is typical (filled) and where it is seen too (hatched); point at a district to see its cues with photos. Borders are approximate. Start with the land: hills are the south-east, a wall of hills to the north is the edge of Sylhet and Mymensingh, and an empty plain to the horizon is the haor country. Then look at the houses: mud walls are the north-west, clay tiles the south-western border, white panels in a dark frame Munshiganj. The end of a tin roof splits the country into east and west, but both kinds overlap, so the two roof cues are in Learn only. Casuarinas by the sea, trees with long soft needles, are Cox’s Bazar and its Marine Drive; there is no free photo of them yet.',
  },
  credits:
    'District outlines: Bangladesh Bureau of Statistics, via <a href="https://data.humdata.org/dataset/cod-ab-bgd">OCHA (HDX)</a>, licensed <a href="https://creativecommons.org/licenses/by/3.0/igo/">CC BY-IGO 3.0</a>, simplified. Locator map and relief: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (public domain). Town coordinates: <a href="https://www.geonames.org/">GeoNames</a>, licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Data compiled for study (see RESEARCH.md in the repository); coordinates are approximate, not survey-grade.',
};
