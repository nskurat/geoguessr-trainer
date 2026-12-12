import type { CountryCopy } from '../../types/geo';

/** Australia's interface text in English (the source language). */
export const copyEn: CountryCopy = {
  countryName: 'Australia',
  area: 'Oceania',
  subtitle: 'States and territories, cities, rivers, area codes and visual cues: learn them, then drill until they stick.',
  setLabels: {
    dep: 'States and territories',
    city: 'Cities',
    riv: 'Rivers',
    tel: 'Area codes',
    vis: 'Visual cues',
  },
  departmentTerm: { one: 'State', many: 'States' },
  seatLabel: 'Capital',
  codeLabel: 'Abbreviation',
  allAreas: 'All of Australia',
  phoneHint:
    'Mobiles start 04 and tell you nothing about the place. A landline is a two-digit area code and eight digits, (0X) XXXX XXXX, and signs often leave the area code out. The small labels show the first digit after the code: 08 9 is Western Australia, 08 8 South Australia and the Northern Territory.',
  tips: {
    dep: 'The state shows in roadside details. Bollards are white everywhere, but black-and-white striped ones are Western Australia, ones with a wide brown base mostly Western Australia, and black-and-yellow ones Queensland. Yellow sign posts are Western Australia; steel-and-concrete Stobie poles South Australia (also Broken Hill, and a few in Tasmania); rusty metal poles full of holes the Northern Territory (rarely far-north Western Australia); a fluorescent yellow-green border around signs almost only Queensland; red No Stopping signs New South Wales. Roads numbered C… are Victoria and Tasmania (and some in South Australia near the Victorian border), and 130 km/h limits only the Northern Territory. Canberra’s ACT and the Northern Territory are territories, counted here with the six states; the tiny Jervis Bay Territory is drawn as part of New South Wales.',
    city: 'Outside the south-east, coverage is mostly the highways between a few towns, so learn the towns in road order. The east coast road runs Cairns, Townsville, Mackay, Rockhampton, Maryborough, Brisbane, Coffs Harbour, Newcastle, Sydney. The Stuart Highway crosses the middle: Port Augusta, Coober Pedy, Alice Springs, Tennant Creek, Katherine, Darwin. The Eyre Highway crosses the Nullarbor from Ceduna to Norseman, and the west coast road links Perth, Geraldton, Carnarvon, Karratha, Port Hedland and Broome. Green direction signs give the next towns and their distance. Smaller towns appear as you zoom in.',
    riv: 'A bridge usually has a sign with the river’s name, so learn where each river runs. The Murray is the border between New South Wales and Victoria from the Snowy Mountains to South Australia, with twin towns on its banks (Albury and Wodonga, Echuca and Moama); the Darling, Murrumbidgee, Lachlan and Macquarie cross the flat inland of New South Wales, the Goulburn runs north through Victoria to the Murray. Learn a river with the River filter, where its towns run from source to mouth, then choose Place towns.',
    tel: 'Most numbers on signs are mobiles (04): ignore them. The area code covers whole states: 02 New South Wales and the ACT, 03 Victoria and Tasmania, 07 Queensland, 08 South Australia, the Northern Territory and Western Australia. Inside 08, the next digit splits it: 08 9 (and the newer 08 6) is Western Australia, 08 8 South Australia and the Northern Territory. Click a state for its first digits (02 9 Sydney, 03 9 Melbourne, 07 3 Brisbane). Border towns break the rule: Broken Hill is 08, the New South Wales towns on the Murray around Deniliquin and Moama 03, Tweed Heads 07, and Wodonga in Victoria 02.',
    vis: 'Cues that point to a part of the country from the panorama, not to the country as a whole: roadside poles and posts, landscape, crops and houses. Pick a cue to see where it is typical (filled) and where it is seen too (hatched); point at a state to see its cues with photos. Borders are approximate. The strongest: Stobie poles in South Australia, the treeless Nullarbor, the red outback along the Stuart Highway, the tropical savanna of the north, and Queensland’s cane fields and houses on stilts. Bollards are in the States and territories tip. For depth, see the Plonk It guide.',
  },
  credits:
    'State outlines and river courses: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (public domain); Lord Howe and Macquarie islands are not drawn, and Jervis Bay Territory is shown within New South Wales. Locator map and relief: Natural Earth. Town coordinates: <a href="https://www.geonames.org/">GeoNames</a>, licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. River lengths follow Geoscience Australia; area codes the national numbering plan. Data compiled for study (see RESEARCH.md in the repository); coordinates are approximate, not survey-grade.',
};
