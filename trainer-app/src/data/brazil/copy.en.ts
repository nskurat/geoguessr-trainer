import type { CountryCopy } from '../../types/geo';

/** Brazil's interface text in English (the source language). */
export const copyEn: CountryCopy = {
  countryName: 'Brazil',
  area: 'South America',
  subtitle: 'States, cities, area codes and visual cues: learn them, then drill until they stick.',
  setLabels: {
    dep: 'States',
    city: 'Cities',
    tel: 'Area codes',
    vis: 'Visual cues',
  },
  regionTerm: { one: 'Region', many: 'Regions' },
  departmentTerm: { one: 'State', many: 'States' },
  seatLabel: 'Capital',
  codeLabel: 'Abbreviation',
  allAreas: 'All of Brazil',
  phoneHint:
    'Signs write the two-digit area code in brackets before the number, (47) 3322-1234, and mobiles (nine digits, starting 9) carry it too. Its first digit gives a group of whole states; the small labels show each state’s second digits (1 3 4 5 7 in Bahia: 71, 73, 74, 75, 77).',
  tips: {
    dep: 'Read the two-letter state code: it starts every state road number on km markers and signs (SP-280, MG-050) and follows the town on shop signs and truck doors (“Campinas - SP”, “Cuiabá/MT”). Google Maps shows the same codes once you zoom out a little. Without a sign, the landscape narrows it: dry thorny caatinga in the North-East, Paraná pines with flat crowns of branches in Paraná, Santa Catarina and Rio Grande do Sul, carnaúba palms in Ceará, Piauí and Rio Grande do Norte, sugarcane in São Paulo, coffee in Minas Gerais, grassy hills the road rides over in Acre, and savanna under distant mountains in Roraima. Poles differ by state and power company (Ceará’s asymmetric concrete crossbars, Rio’s cone-topped poles; more in the Visual cues tip). Town names ending in -ândia or -ópolis cluster in Goiás and Tocantins, and “d’Oeste” is Rondônia. Plates do not help: they are blurred, and the old grey ones that named the town are fading out. The Area filter groups the states into the five official regions; nothing on the map shows those regions, they only narrow the drill. Fernando de Noronha, the island 340 km off the coast, belongs to Pernambuco (area code 81) and is not drawn.',
    city: 'Most coverage is in the eastern half; in the Amazon it is the capitals and a few long roads (BR-319 Porto Velho–Manaus, BR-163 to Santarém, BR-364 to Rio Branco and Cruzeiro do Sul), so learn the towns along them. Federal road numbers follow a rule: BR-0xx run out of Brasília, BR-1xx run north to south and are numbered from east to west (BR-101 on the coast, BR-116 inland, BR-153 and BR-163 further west), BR-2xx run east to west and are numbered from north to south (BR-230 the Transamazônica, BR-277 in Paraná, BR-290 in Rio Grande do Sul), BR-3xx run diagonally. Rivers mark borders: the Paraná between São Paulo or Paraná and Mato Grosso do Sul, the Uruguai between Santa Catarina and Rio Grande do Sul, the Parnaíba between Maranhão and Piauí, the São Francisco between Bahia and Pernambuco, and between Alagoas and Sergipe.',
    tel: 'Area codes are on almost every sign, in brackets: (11), (47). The first digit gives a group of whole states: 1 São Paulo, 2 Rio de Janeiro and Espírito Santo, 3 Minas Gerais, 4 Paraná and Santa Catarina, 5 Rio Grande do Sul, 6 the Centre-West with Tocantins, Acre and Rondônia, 7 Bahia and Sergipe, 8 the North-East from Pernambuco to Piauí, 9 the Amazon and Maranhão. Click a state for its full codes: 47 to 49 is Santa Catarina, 41 to 46 Paraná; a code ending in 1 is usually a capital. A few border towns break the rule: 61 also covers the Goiás towns around Brasília, Porto União (Santa Catarina) uses 42, and Barão de Grajaú and Alto Parnaíba (Maranhão) use Piauí’s 89. Numbers starting 4004, 4003, 3003 or 4020 are nationwide and have no area code, 0800 is toll-free, and a van or truck shows its owner’s home code, so trust fixed shop signs. Postcodes (CEP) also appear on street signs, but their first digit follows a different map: do not read it as an area code.',
    vis: 'Cues that point to a part of the country from the panorama, not to the country as a whole: landscape, palms, crops and houses. Pick a cue to see where it is typical (filled) and where it is seen too (hatched); point at a state to see its cues with photos. Borders are approximate: a biome does not stop at a state line. The strongest: dry caatinga scrub in the North-East, Paraná pines in the South, the open savanna under far mountains in Roraima, carnaúba palms in Ceará and Piauí, babassu palms in Maranhão, and coffee in Minas Gerais. Poles and other roadside furniture have no cards, only hints: they follow the power company, not the state line, and change with its equipment (Plonk It, December 2026). Bare asymmetric concrete crossbars in Ceará; beige number plates cast into the pole in Maranhão; long yellow painted pole numbers in Bahia and Pernambuco (starting with a letter) and Goiás (with a digit); cone-topped and Γ-shaped poles in Rio de Janeiro; dark brown insulators in Santa Catarina and Rio Grande do Sul; red-brick roads in Acre. For depth, see the Plonk It guide.',
  },
  credits:
    'State outlines: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (public domain); Fernando de Noronha is not drawn. Locator map and relief: Natural Earth. Town coordinates: <a href="https://www.geonames.org/">GeoNames</a>, licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Area codes follow the national numbering plan. Data compiled for study (see RESEARCH.md in the repository); coordinates are approximate, not survey-grade.',
};
