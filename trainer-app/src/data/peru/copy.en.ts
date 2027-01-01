import type { CountryCopy } from '../../types/geo';

/** Peru's interface text in English (the source language). */
export const copyEn: CountryCopy = {
  countryName: 'Peru',
  area: 'South America',
  subtitle:
    'Regions, cities, area codes, river valleys, landscape and visual cues: learn them, then drill until they stick.',
  setLabels: {
    dep: 'Regions',
    city: 'Cities',
    tel: 'Area codes',
    riv: 'River valleys',
    land: 'Landscape',
    vis: 'Visual cues',
  },
  regionTerm: { one: 'Macro-region', many: 'Macro-regions' },
  departmentTerm: { one: 'Region', many: 'Regions' },
  seatLabel: 'Capital',
  allAreas: 'All of Peru',
  phoneHint:
    'Mobile numbers (9 digits starting with 9) carry no area. A landline with a two-digit code in brackets, like (044) or (084), pins the region exactly; (01) means Lima, Callao or the Lima region provinces.',
  tips: {
    dep: 'Learn one macro-region at a time with the Area filter, then switch to All of Peru. The five macro-regions are a study grouping, not an official one: Lima y Callao, Norte (north coast and northern Andes), Centro (central sierra), Sur (Ica to Puno) and the Amazonian Oriente. Anchor each region on its capital and the road you would drive in on: the coast is one long Panamericana, the sierra a chain of valleys.',
    city: 'Most coverage follows the Panamericana along the coast and a few Andean and Amazon roads, so learn the cities on them in order. Use the Area filter to learn a macro-region’s towns; smaller towns show their names when you zoom in.',
    tel: 'Drill Which zone? on single regions: the first digit groups the country (04 north-central, 05 south, 06 centre and Loreto, 07 north coast and Cajamarca, 08 Cusco side). Spot a landline like (054) on a shop sign, school or hotel and you know the region instantly.',
    riv: 'Peruvian town names rarely carry the river, but Andean and Amazon roads follow valleys: the Callejón de Huaylas is the Santa, the Sacred Valley is the Urubamba, the Carretera Central climbs the Rímac. Learn each valley’s towns from source to mouth, then use Place towns.',
    land:
      'Start in Learn with the relief on: the costa is the thin desert strip along the Pacific, the sierra the mountains, the selva everything green to the east. Then drill Which zone? on real towns. In GeoGuessr the zone is the first thing a Peruvian panorama tells you: desert sand, Andean fields, or forest and red soil.',
    vis:
      'Cues inside each zone that point to a part of Peru: dry forest and desert scrub on the north coast, the bare south, Arequipa’s volcanoes, green northern mountains with overhanging roofs, the flat puna, the Mantaro valley, cloud-forest roads and Tarapoto’s hills. Learn the three zones first, then pick a cue to see where it is typical (filled) and where it is seen too (hatched). Three cues have no free photo, so their cards show Street View instead: red brick and blue glass around Lake Titicaca, sugarcane around Chiclayo and Trujillo, olive groves in Tacna. For depth, see the Plonk It guide.',
  },
  credits:
    'Region outlines and most river courses: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (public domain); Callao is shown together with Lima Metropolitana. Area codes, cities and river towns are compiled from Wikipedia and GeoGuessr guides (see RESEARCH.md in the repository). Coordinates and courses are approximate and compiled for study, not survey-grade.' +
    ' Landscape zones: drawn for this trainer from <a href="https://www.ncei.noaa.gov/products/etopo-global-relief-model">NOAA ETOPO1</a> elevation (public domain) and geography references, deliberately approximate.',
};
