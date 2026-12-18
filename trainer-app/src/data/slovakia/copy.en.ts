import type { CountryCopy } from '../../types/geo';

/** Slovakia's interface text in English (the source language). */
export const copyEn: CountryCopy = {
  countryName: 'Slovakia',
  area: 'Europe',
  subtitle: 'Regions, cities and rivers: learn them, then drill until they stick.',
  setLabels: {
    dep: 'Regions',
    city: 'Cities',
    riv: 'Rivers',
  },
  departmentTerm: { one: 'Region', many: 'Regions' },
  seatLabel: 'Capital',
  allAreas: 'All of Slovakia',
  phoneHint: '',
  tips: {
    dep: 'Each region is named after its capital, so learn the eight capitals and you know the eight regions. Landline codes on shop signs narrow it further: 02 is Bratislava, 03x the west, 04x the centre, 05x the east. The exceptions are 042 (Považská Bystrica) and 046 (Prievidza), which are in Trenčiansky, a western region. Numbers starting with 09 are mobiles and say nothing. Flat fields to the horizon mean the south-west; flat land with hills far behind it, the south-east; high mountains, the north. Ignore the letters on number plates: since 2023 they no longer name a district.',
    city: 'Read the old region in the name: Liptovský and Oravský are in Žilinský; Spišský and Spišská lie around Poprad and Spišská Nová Ves in the east. A second name in Hungarian means the southern strip, from Dunajská Streda to the south-east; a second name in Cyrillic (Rusyn) means the north-east of Prešovský. Direction signs point to the next big town, so know which way each one lies. Yellow circles painted on concrete poles are mostly around Nitra and Trnava.',
    riv: 'Village names carry the river: nad Váhom, nad Hronom, nad Topľou and nad Laborcom mean “on the Váh, Hron, Topľa, Laborec”. The Váh draws an arc from the Tatras through Žilina and Trenčín down to Komárno, with a motorway beside it; the Hron crosses the centre through Banská Bystrica and Zvolen; the Hornád passes Košice; the Topľa and the Laborec drain the north-east. Learn one with the River filter, which lists its towns from source to mouth, then use Place towns.',
  },
  credits:
    'Region outlines, relief shading and most river courses: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (public domain); the other courses are drawn by hand. Town coordinates: <a href="https://www.geonames.org/">GeoNames</a>, licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Cities and rivers are compiled for study (see RESEARCH.md in the repository); coordinates and courses are approximate, not survey-grade.',
};
