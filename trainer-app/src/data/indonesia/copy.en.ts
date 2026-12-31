import type { CountryCopy } from '../../types/geo';

/** Indonesia's interface text in English (the source language). */
export const copyEn: CountryCopy = {
  countryName: 'Indonesia',
  area: 'Southeast Asia',
  subtitle: 'Provinces, cities, area codes, name beginnings and visual cues: learn them, then drill until they stick.',
  setLabels: {
    dep: 'Provinces',
    city: 'Cities',
    tel: 'Area codes',
    nom: 'Name beginnings',
    vis: 'Visual cues',
  },
  regionTerm: { one: 'Region', many: 'Regions' },
  departmentTerm: { one: 'Province', many: 'Provinces' },
  seatLabel: 'Capital',
  allAreas: 'All of Indonesia',
  phoneHint:
    'Numbers starting 08 are mobiles and tell you nothing about the place. A landline starts 02 to 09: that digit is an island group, the next one narrows it to a province. Jakarta is 021, Bali 036, Medan 061.',
  tips: {
    dep: 'Signs and billboards name the province and, more often, the regency (“Kab. Garut”). Utara is north, Selatan south, Timur east, Barat west, Tengah central and Tenggara south-east, so a province name also gives a direction. Learn one island group at a time with the Area filter: Sumatera (oil palms, metal roofs; horned roofs in Sumatera Barat, Batak roofs around Lake Toba), Jawa (tiled roofs, rice fields; Javanese script on signs in Yogyakarta and Surakarta, Sundanese in Jawa Barat), Bali–Nusa Tenggara (temple gates and Balinese script on Bali, then drier, shrubby islands to the east), Kalimantan (oil palms, little coverage), Sulawesi (white fences painted blue or red, Bugis houses in the south, Toraja saddle roofs around Rantepao, round corn hills in Gorontalo) and Maluku. Papua and Papua Barat have no Street View; their 2022 split into six provinces changes nothing in the game. Churches point to the Christian areas: Sulawesi Utara, Nusa Tenggara Timur, Toraja and the Batak lands.',
    city: 'Start with Java from Jakarta to Surabaya (Bandung, Semarang, Yogyakarta, Malang), then the big towns of each island: Medan, Padang and Palembang on Sumatra; Pontianak, Banjarmasin and Balikpapan on Kalimantan; Makassar, Palu and Manado on Sulawesi; Denpasar, Mataram and Kupang along Nusa Tenggara. Yellow waystones list three towns in short form, the biggest on top: match them to these names. A bajaj means Jakarta; a becak with a motorbike sidecar, Medan.',
    tel: 'Most numbers on signs are mobiles (“HP” or “WA”, starting 08): ignore them. A landline starts with an island group: 02 western and central Java, 03 East Java, Bali and Nusa Tenggara, 04 Sulawesi, 05 Kalimantan, 06 Aceh and North Sumatra, 07 the rest of Sumatra, 09 Maluku and Papua. The next digit narrows it to a province (click one), so learn the common codes: 021 Jakarta, 022 Bandung, 024 Semarang, 0274 Yogyakarta, 031 Surabaya, 036 Bali, 037 Lombok and Sumbawa, 038 Nusa Tenggara Timur, 041 Makassar, 043 Manado, 061 Medan, 075 Padang, 076 Pekanbaru. Postal codes on addresses also start with a region digit, from 1 (Jakarta) to 9 (Maluku and Papua).',
    nom: 'The start of a village name often gives the province. Start with Ci-, the most useful: a sign with Cianjur, Cikampek or Cilegon means Jawa Barat or Banten, with a thin spill into the west of Jawa Tengah (Cilacap). Then the corners: Blang- and Meunasah- in Aceh, Lumban- and Huta- around Lake Toba, Oe- on Timor, Dasan- on Lombok, Bonto- at the foot of Sulawesi. “Ci-” means the name begins so, joined or not; “Banjar …” is a separate word: Banjarmasin and Banjarbaru are in Kalimantan Selatan, not on Bali. Endings help less: Javanese -rejo, -harjo and -mulyo went with settlers to Sumatra, Kalimantan and Sulawesi.',
    vis: 'Cues that point to a part of the country from the panorama, not to the country as a whole: roofs, house styles, plants and landscape. Pick a cue to see where it is typical (filled) and where it is seen too (hatched); point at a province to see its cues with photos. Borders are approximate. The strongest: horned roofs in Sumatera Barat, Batak roofs around Lake Toba, tongkonan around Rantepao, Bugis houses in southern Sulawesi, Bali’s gates and the dry islands east of Lombok. For depth, see the Plonk It guide.',
  },
  credits:
    'Province outlines: BPS – Statistics Indonesia, via <a href="https://data.humdata.org/dataset/cod-ab-idn">OCHA (HDX)</a>, licensed <a href="https://creativecommons.org/licenses/by/3.0/igo/">CC BY-IGO 3.0</a>, simplified. Locator map and relief: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (public domain). Town coordinates: <a href="https://www.geonames.org/">GeoNames</a>, licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Area codes follow the national numbering plan. Data compiled for study (see RESEARCH.md in the repository); coordinates are approximate, not survey-grade.',
};
