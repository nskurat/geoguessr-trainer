import type { CountryCopy } from '../../types/geo';

/** Vietnam's interface text in English (the source language). */
export const copyEn: CountryCopy = {
  countryName: 'Vietnam',
  area: 'Southeast Asia',
  subtitle: 'Provinces as they were until 2025, cities, area codes and name beginnings: learn them, then drill until they stick.',
  setLabels: {
    dep: 'Provinces (to 2025)',
    suc: 'Provinces (since 2025)',
    city: 'Cities',
    tel: 'Area codes',
    nom: 'Name beginnings',
  },
  regionTerm: { one: 'Region', many: 'Regions' },
  departmentTerm: { one: 'Province', many: 'Provinces' },
  seatLabel: 'Capital',
  plateLabel: 'Plate codes (to 2025)',
  successorLabel: 'Since July 2025, part of',
  successorTerm: { one: 'Province (since 2025)', many: 'Provinces (since 2025)' },
  allAreas: 'All of Vietnam',
  phoneHint:
    'Numbers starting 03, 05, 07, 08 or 09 with 10 digits are mobiles and tell you nothing about the place. A landline starts 02, and the next digit runs roughly from north to south; the last digit gives the province. Hà Nội is 024 and TP Hồ Chí Minh 028.',
  tips: {
    dep: 'Shop signs give an address that ends with the province: “tỉnh Thanh Hóa”, “TP. Hà Nội”, sometimes only initials (TG for Tiền Giang). Almost all imagery predates the July 2025 merger, so learn these 63 provinces, not today’s 34: click one to see its plate codes and the province it has belonged to since 2025. An address with “huyện” or “quận” is from before the reform, which abolished districts. Learn one region at a time with the Area filter: Tây Bắc (north-western mountains, stilt houses), Đông Bắc (hills up to the Chinese border, Khasi pines in Lạng Sơn and Quảng Ninh), Đồng bằng sông Hồng (the flat Red River Delta, tall narrow houses), Bắc Trung Bộ and Duyên hải Nam Trung Bộ (the long coast along QL1), Tây Nguyên (red soil, coffee and pepper), Đông Nam Bộ (around TP Hồ Chí Minh, rubber plantations) and Đồng bằng sông Cửu Long (the Mekong Delta: canals, one-storey houses). Two digits painted on a truck are its plate code.',
    suc: 'You read the clue on a pre-2025 sign, but you guess on Google Maps, which now draws the 34 provinces created in July 2025. Most kept the name of one member: the new Đồng Tháp is old Đồng Tháp plus Tiền Giang, the new Lâm Đồng runs from Đà Lạt down to the coast at Phan Thiết, and the new An Giang reaches the sea at Rạch Giá. Learn shows each new province in one colour with its old provinces inside; Old on new map asks for an old province on a map with only today’s borders and names, as you will see it when you guess. Eleven provinces did not change, among them Hà Nội, Huế, Thanh Hóa, Nghệ An and the northern border provinces.',
    city: 'Start with the towns on QL1, the road down the whole coast from Lạng Sơn to Cà Mau: Hà Nội, Thanh Hóa, Vinh, Đồng Hới, Huế, Đà Nẵng, Quy Nhơn, Nha Trang, Phan Thiết, TP Hồ Chí Minh, Cần Thơ, Cà Mau. Then the inland ones: Lào Cai and Điện Biên Phủ in the north-west, Pleiku, Buôn Ma Thuột and Đà Lạt in the highlands. Waystones show the road number and the distance to the next towns: read them.',
    tel: 'Most numbers on signs are mobiles (03, 05, 07, 08, 09): ignore them. A landline starts 02, and the next digit runs roughly north to south: 020 north-east, 021 north-west, 022 Red River Delta, 024 Hà Nội, 023 the narrow centre, 025 the south-central coast, 026 the highlands, 027 around TP Hồ Chí Minh and the upper delta, 028 TP Hồ Chí Minh, 029 the lower delta. The last digit names the province (click one). Two exceptions: 025 also covers Đồng Nai and Vũng Tàu, and Vĩnh Long and Bến Tre are 027. Old painted signs keep the codes from before 2017 (04 Hà Nội, 08 TP Hồ Chí Minh). Since 2025 merged provinces may move to one shared code; the old ones still work.',
    nom: 'The first word of a village name often gives the region. Plei, Kon and Đắk are Gia Lai and Kon Tum, Buôn is Đắk Lắk and its neighbours, Bản and Nà are the northern mountains, Ấp is the south, often just with a number (Ấp 3). Giồng narrows the south to the Mekong coast. The exceptions: Đắk also begins many commune names in Đắk Nông, and the names of the provinces Đắk Lắk and Đắk Nông; Bản is common in the west of Nghệ An too; Ấp is found in Bình Thuận; the town of Giồng Riềng is in Kiên Giang. Mind the accents: Bản is a village, Bàn is not. The provinces here are those before 2025.',
  },
  credits:
    'Province outlines (boundaries before the 2025 merger): <a href="https://www.geoboundaries.org/">geoBoundaries</a> (public domain). Locator map and relief: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (public domain). Town coordinates: <a href="https://www.geonames.org/">GeoNames</a>, licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Area codes follow the national numbering plan; plate codes the Ministry of Public Security’s lists. Data compiled for study (see RESEARCH.md in the repository); coordinates are approximate, not survey-grade.',
};
