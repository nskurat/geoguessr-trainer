import type { CountryCopy } from '../../types/geo';

/** Ecuador's interface text in English (the source language). */
export const copyEn: CountryCopy = {
  countryName: 'Ecuador',
  area: 'South America',
  subtitle: 'Provinces and their plate letters, cities and area codes: learn them, then drill until they stick.',
  setLabels: {
    dep: 'Provinces',
    city: 'Cities',
    tel: 'Area codes',
  },
  regionTerm: { one: 'Region', many: 'Regions' },
  departmentTerm: { one: 'Province', many: 'Provinces' },
  seatLabel: 'Capital',
  plateLabel: 'Plates start with',
  allAreas: 'All of Ecuador',
  phoneHint:
    'Mobile numbers (09 and eight more digits) tell you nothing about the place. A landline is a single digit after the 0 and then seven digits, like (02) 2xx-xxxx: 02 Quito, 03 central Andes, 04 Guayaquil, 05 Manabí and Los Ríos, 06 the north, 07 the south. Galápagos, not on this map, is 05.',
  tips: {
    dep: 'Read the first letter of a plate or of the number on a taxi: it is the province where the vehicle is registered (P Pichincha, G Guayas, A Azuay). Twelve letters are not the initial: U Cañar, H Chimborazo, X Cotopaxi, O El Oro, R Los Ríos, V Morona Santiago, Q Orellana, S Pastaza, J Santo Domingo, Y Santa Elena, K Sucumbíos (and W Galápagos); P from Quito turns up everywhere. Click a province to see its letter. Learn one region at a time with the Area filter: Costa (flat; bananas in the south-west, very dry between Guayaquil and Manta; Esmeraldas green and hilly), Sierra (the Andes, winding roads; red dirt in the south, pines in Chimborazo) and Amazonía (flat forest, white-barked trees and oil palms; coverage only along a few roads). Galápagos, with trekker coverage only, is not on this map.',
    city: 'Learn the cities along the three long roads. The Panamericana (E35) runs down the Andes: Tulcán, Ibarra, Quito, Latacunga, Ambato, Riobamba, Azogues, Cuenca, Loja. The lowland road (E25) links Santo Domingo, Quevedo, Babahoyo, Guayaquil and Machala; the coast road (E15) runs from Esmeraldas past Manta and Puerto López to Salinas. In the Amazon only the road towns have coverage: Nueva Loja, Coca (Puerto Francisco de Orellana), Tena, Puyo, Macas, Zamora. Green km markers carry the road number.',
    tel: 'Most numbers on signs are mobiles (09): ignore them. A landline has one digit after the 0, and each digit is a block of whole provinces: 02 Quito and Santo Domingo, 03 the central Andes from Latacunga to Riobamba plus Pastaza, 04 Guayaquil and Santa Elena, 05 Manabí and Los Ríos, 06 the north from Esmeraldas across Ibarra to Nueva Loja and Tena, 07 the south from Cuenca and Macas to Machala, Loja and Zamora. Drill Which zone? until the borders are automatic: 04 and 05 are coast only, but 02, 06 and 07 run from the Andes down to the coast, and 03, 06 and 07 reach into the Amazon.',
  },
  credits:
    'Province outlines: <a href="https://www.geoboundaries.org/">geoBoundaries</a> (CC0); Galápagos is not drawn. Locator map and relief: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (public domain). Town coordinates: <a href="https://www.geonames.org/">GeoNames</a>, licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Plate letters and area codes are compiled from Wikipedia, the national numbering plan and GeoGuessr guides (see RESEARCH.md in the repository). Coordinates are approximate and compiled for study, not survey-grade.',
};
