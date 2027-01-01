import type { CountryCopy } from '../../types/geo';

/** The United States' interface text in English (the source language). */
export const copyEn: CountryCopy = {
  countryName: 'United States',
  area: 'North America',
  subtitle: 'States, cities, rivers, area codes and visual cues: learn them, then drill until they stick.',
  setLabels: {
    dep: 'States',
    city: 'Cities',
    riv: 'Rivers',
    tel: 'Area codes',
    vis: 'Visual cues',
  },
  regionTerm: { one: 'Region', many: 'Regions' },
  departmentTerm: { one: 'State', many: 'States' },
  seatLabel: 'Capital',
  codeLabel: 'Abbreviation',
  allAreas: 'All of the United States',
  phoneHint: '',
  tips: {
    dep: 'Read the two-letter code after a town name (“Austin, TX”) on trucks, shop signs and billboards: learn the codes with the map. The look-alikes are the M’s and the A’s: MS Mississippi, MO Missouri, MI Michigan, MN Minnesota, MA Massachusetts, MD Maryland, ME Maine, MT Montana; AL Alabama, AR Arkansas, AZ Arizona. State road markers help too: most carry the state’s outline, name or symbol, but Delaware, Iowa, Kentucky, Mississippi and New Jersey share a plain white circle on black. Oregon’s looks close to it, but narrows towards the bottom. No code? The phone number on the same sign has one: see Area codes. Take one region at a time with the Area filter. Alaska and Hawaii are not on this map: Alaska has code AK and area code 907, Hawaii HI and 808.',
    city: 'Green signs name the next towns, but many names repeat: Portland, Springfield, Columbia, Charleston and Jackson each exist in several states, so look for the state code too. Road numbers place you in a band of the country. Interstates (red and blue shield): even numbers run west to east and grow from south (I-10) to north (I-90), odd ones run south to north and grow from the west coast (I-5) to the east coast (I-95). US routes (white shield) do the opposite: US 1 follows the Atlantic, US 101 the Pacific, US 2 the Canadian border. There are exceptions. Landscape helps as well: the Great Plains in the middle are flat with few trees, the high mountains are in the west, the lower, forested Appalachians in the east; tall saguaro cacti mean southern Arizona, Spanish moss on trees the Deep South. Turn on Relief in Learn to see the mountains.',
    riv: 'These 14 rivers draw state borders, so a river names two states at once. Look for its name on a sign at a big bridge; the state often changes on the far bank. The Mississippi has Minnesota, Iowa, Missouri, Arkansas and Louisiana on its west side. The Ohio has Ohio, Indiana and Illinois to the north, West Virginia and Kentucky to the south. The Missouri runs between Nebraska and Iowa, then between Kansas and Missouri. In the west, the Colorado parts Arizona from Nevada and California, the Columbia parts Washington from Oregon, and the Snake parts Idaho from Oregon. In the south, the Rio Grande is the border with Mexico, the Red River parts Texas from Oklahoma, the Sabine Texas from Louisiana, the Chattahoochee Georgia from Alabama, and the Savannah Georgia from South Carolina. In the east, the Potomac parts Maryland from Virginia, the Delaware Pennsylvania from New Jersey, and the Connecticut Vermont from New Hampshire. Each river is a border only for part of its way. Learn one with the River filter, which lists its towns from source to mouth, then use Place towns.',
    tel: 'The area code is the first three digits of a phone number, often in brackets: (512) 555-0123 is Texas. Shop signs, vans and billboards all carry it, and each code belongs to one state. The first digit means nothing: 201 is New Jersey, 205 Alabama. Start with the eleven codes that cover a whole state or D.C.: 207 Maine, 603 New Hampshire, 802 Vermont, 401 Rhode Island, 302 Delaware, 202 Washington, D.C., 406 Montana, 307 Wyoming, 701 North Dakota, 605 South Dakota, 208 Idaho. Then take one region at a time with the Area filter, and learn each code with its town: 214 Dallas, 305 Miami, 702 Las Vegas. Texas (24 codes) and California (30) are worth a round of their own. Ignore 800, 833, 844, 855, 866, 877 and 888: they are toll-free and work everywhere. The set has the 281 codes in use by 2010; newer ones were added on top of an old code and are rare on signs. Zoom in to see the codes of small states.',
    vis: 'Cues that point to a part of the country from the panorama, not to the country as a whole: plants, landscape, crops, houses and roadside details. Pick a cue to see where it is typical (filled) and where it is seen too (hatched); point at a state to see its cues with photos. Borders are approximate. The strongest: saguaro cacti in Arizona, adobe houses in New Mexico, road signs with a letter in Missouri, red mesas in Utah and Arizona, and southern pines and Spanish moss in the South-East. Known only from the Plonk It guide, so without photos here: three yellow bands near the foot of power poles in California, black street signs in South Carolina, and speed signs that say just SPEED in Oregon. For depth, see the Plonk It guide.',
  },
  credits:
    'State outlines, river courses (some last stretches drawn by hand), locator map and relief: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (public domain); Alaska and Hawaii are not drawn. Town coordinates: <a href="https://www.geonames.org/">GeoNames</a>, licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Data compiled for study (see RESEARCH.md in the repository); coordinates are approximate, not survey-grade.',
};
