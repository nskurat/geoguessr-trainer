import type { CountryCopy } from '../../types/geo';

/** Guatemala's interface text in English (the source language). */
export const copyEn: CountryCopy = {
  countryName: 'Guatemala',
  area: 'Central America',
  subtitle: 'Departments, cities and rivers: learn them, then drill until they stick.',
  setLabels: {
    dep: 'Departments',
    city: 'Cities',
    riv: 'Rivers',
  },
  regionTerm: { one: 'Macro-region', many: 'Macro-regions' },
  departmentTerm: { one: 'Department', many: 'Departments' },
  seatLabel: 'Capital',
  allAreas: 'All of Guatemala',
  phoneHint: '',
  tips: {
    dep: 'Learn one macro-region at a time with the Area filter, then switch to All of Guatemala. The six macro-regions are a study grouping by landscape, not an official one: Altiplano occidental (the western highlands), Altiplano central (the capital area, Antigua and Chimaltenango), Costa Sur (the Pacific lowlands), Oriente (the dry east), Verapaces e Izabal (cloud forest and the Caribbean side) and Petén (the northern jungle). Anchor each department on its capital and its landscape: volcanoes and Maya villages in the highlands, sugar cane and palm oil on the coast, dry hills in the east. Some place-name hints: -tenango (Huehuetenango, Quetzaltenango, Chimaltenango) is a highland ending, names starting Xe- or Chi- lean towards the highlands, and names starting El, La or Los lean towards the east and south-east (Santa Rosa, Jutiapa, Jalapa, El Progreso).',
    city: 'Learn the cities along the main highways first: CA-1 through the western highlands, CA-2 along the Pacific coast, CA-9 down the Motagua valley to the Caribbean and CA-13 on to Petén. Use the Area filter to learn one macro-region’s towns; smaller towns show their names when you zoom in. Names are the official Spanish ones: Quetzaltenango is “Xela” on the street, and the town of Fronteras is called Río Dulce on the signs.',
    riv: 'Learn each river with the River filter, which lists its towns from source to mouth, then use Place towns. The Motagua valley is the road to the Caribbean (CA-9), the Polochic feeds Lake Izabal, the Río Dulce is the bridge on the way to Petén, and the Usumacinta, the Chixoy’s lower stretch and the Paz are borders with Mexico and El Salvador.',
  },
  credits:
    'Department outlines and river courses: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (public domain). Town coordinates: <a href="https://www.geonames.org/">GeoNames</a>, licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. The macro-regions are our own landscape grouping. Cities and rivers are compiled for study (see RESEARCH.md in the repository); coordinates and courses are approximate, not survey-grade.',
};
