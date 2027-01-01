/**
 * Builds a country's map outline (admin-1 units as SVG paths) and its river courses
 * from Natural Earth data, projected exactly as the trainer projects lat/lon.
 *
 * Usage:
 *   npm run build:outline -- <country>        e.g. npm run build:outline -- peru
 *
 * Writes, for the country's entry in COUNTRIES below:
 *   trainer-app/src/data/<country>/outline.json       viewBox, locations [{id, name, path}],
 *                                                     affine, refLat, source
 *   trainer-app/src/data/<country>/riverCourses.json  { "<river>": [[lat, lon], ...] } source → mouth
 *
 * Projection: `mercatorPlane(lat, lon, refLat)` from trainer-app/src/services/geo/projection.ts,
 * then the affine map written to outline.json (x = s·px/cos(refLat) + c, y = −s·py + f, so the
 * map is conformal: mercatorPlane already scales x by cos(refLat)). The trainer can
 * use `affine ∘ mercatorPlane` directly, so dots and rivers land exactly on the outline.
 * refLat is the middle latitude of the country's bounding box, rounded to 0.1°.
 *
 * Geometry is simplified on a shared topology (topojson-server → topojson-simplify →
 * topojson-client), so neighbouring units keep identical borders with no gaps or overlaps.
 * Islands and holes below MIN_RING_AREA are dropped, but each unit keeps its largest polygon.
 *
 * Sources: Natural Earth 1:10m vector data (https://www.naturalearthdata.com), public domain:
 *   ne_10m_admin_0_countries, ne_10m_admin_1_states_provinces, ne_10m_rivers_lake_centerlines,
 *   and per country extra river layers such as ne_10m_rivers_europe.
 * Downloaded on demand from github.com/nvkelso/natural-earth-vector into the git-ignored
 * cache directory .cache/natural-earth/ (delete it to re-download).
 *
 * Merging units: `merge: { LMA: { from: ['LMA', 'CAL'], name: '…' } }` dissolves the listed
 * units (ids after idOverrides) into one location on the shared topology (topojson-client
 * `merge`), so the merged unit has no internal border and still fits its neighbours exactly.
 *
 * Adding a country: add an entry to COUNTRIES (Natural Earth adm0_a3 code, id/name
 * overrides, merges, rivers with a hint of where each one's downstream end lies, check points).
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Feature, FeatureCollection, Geometry, MultiPolygon, Polygon, Position } from 'geojson';
import { topology } from 'topojson-server';
import { presimplify, simplify } from 'topojson-simplify';
import { feature, merge } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import { mercatorPlane } from '../trainer-app/src/services/geo/projection';

type LatLon = [number, number];
type Pt = [number, number];

interface RiverSpec {
  /** Key in riverCourses.json (local/Spanish name). */
  key: string;
  /** Natural Earth `name`, `name_en` or `name_alt` to match (several when NE splits the river). */
  ne: string | string[];
  /** Roughly where the river's downstream end is (may lie outside the country): orients the line. */
  mouth: LatLon;
  /** Keep the course from the vertex nearest this point (to cut one stretch out of a longer NE line). */
  from?: LatLon;
  /** Keep the course up to the vertex nearest this point. */
  to?: LatLon;
  /** Take the chain passing nearest this point, not the longest (NE names the Snake "Columbia"). */
  chainNear?: LatLon;
  /** Ignore lines shorter than this (degrees): a stub at a joint stops the chain there. */
  minLineDeg?: number;
  /** More points for a very long river (default RIVER_MAX_POINTS). */
  maxPoints?: number;
}

/** Admin-1 units from a GeoJSON other than Natural Earth (used where NE's boundaries are wrong). */
interface UnitSource {
  /** Pinned download URL (a snapshot, so a rebuild is reproducible). */
  url: string;
  /** File name in the cache (`.cache/<file>`). */
  file: string;
  /** When `url` is a zip: the GeoJSON entry to extract from it into `.cache/<file>`. */
  zipEntry?: string;
  /** Credit recorded in outline.json `source`. */
  credit: string;
  /** Feature properties holding the ISO 3166-2 code and the unit's name. */
  isoProp: string;
  nameProp: string;
}

interface CountryConfig {
  /** Natural Earth `adm0_a3` code. */
  adm0: string;
  /**
   * Take the admin-1 units from this source instead of Natural Earth. Features sharing an ISO
   * code (an island group published apart) become one unit; `expectedUnits` counts units.
   */
  unitSource?: UnitSource;
  /** Natural Earth's admin-1 layer with big lakes cut out: without it the states on the Great Lakes own the water. */
  cutLakes?: boolean;
  /** Drop polygons lying wholly east of this longitude (remote island groups with no coverage). */
  dropEastOf?: number;
  /**
   * Leave these units (ids after idOverrides) off the map entirely: a whole province far offshore
   * that would shrink the mainland to a strip (Ecuador's Galápagos). `expectedUnits` counts the rest.
   */
  excludeUnits?: string[];
  /** Prefix stripped from `iso_3166_2` to make an id. */
  isoPrefix: string;
  /** Overrides keyed by Natural Earth admin-1 `name`. */
  idOverrides?: Record<string, string>;
  nameOverrides?: Record<string, string>;
  /** Units dissolved into one location: output id → source ids (after idOverrides) and name. */
  merge?: Record<string, { from: string[]; name: string }>;
  /** Simplification threshold overriding MIN_TRIANGLE_AREA (a detailed source with long coasts). */
  minTriangleArea?: number;
  /**
   * Units whose islands below MIN_RING_AREA are kept (a unit made only of tiny islands, such as
   * India's Lakshadweep, would otherwise keep just its largest one, far from its capital).
   */
  keepSmallIslands?: string[];
  /** Expected number of Natural Earth admin-1 units, before merging (sanity check). */
  expectedUnits: number;
  rivers: RiverSpec[];
  /**
   * Natural Earth river layers to search, in addition to the default 10m
   * `rivers_lake_centerlines` (e.g. `rivers_europe`, the supplement with smaller rivers).
   */
  extraRiverLayers?: string[];
  /** Candidate rivers with no usable Natural Earth 1:10m line, reported as missing. */
  missingRivers?: string[];
  /** Known points and the unit they must fall in: checked after the build. */
  checks: { name: string; lat: number; lon: number; id: string }[];
}

const COUNTRIES: Record<string, CountryConfig> = {
  peru: {
    adm0: 'PER',
    isoPrefix: 'PE-',
    // NE tags Metropolitan Lima ("Lima Province", type "Captial District") PE-LIM like the
    // Lima department; LMA is its real ISO 3166-2 code.
    idOverrides: { 'Lima Province': 'LMA' },
    nameOverrides: { 'Lima Province': 'Lima Metropolitana' },
    // NE's Callao is far too small (Ventanilla is put in Lima), and the two are one city for
    // players anyway: one unit.
    merge: { LMA: { from: ['LMA', 'CAL'], name: 'Lima Metropolitana y Callao' } },
    expectedUnits: 26,
    rivers: [
      { key: 'Amazonas', ne: 'Amazonas', mouth: [-0.5, -50] },
      // NE's "Ucayali" line runs from the Apurímac's source; the Ucayali proper starts at
      // Atalaya (Tambo + Urubamba), and the Apurímac ends where the Mantaro joins it.
      { key: 'Ucayali', ne: 'Ucayali', mouth: [-4.45, -73.45], from: [-10.73, -73.76] },
      { key: 'Apurímac', ne: 'Ucayali', mouth: [-4.45, -73.45], to: [-12.26, -73.98] },
      { key: 'Marañón', ne: 'Marañón', mouth: [-4.45, -73.45] },
      { key: 'Huallaga', ne: 'Huallaga', mouth: [-5.1, -75.6] },
      { key: 'Napo', ne: 'Napo', mouth: [-3.4, -72.7] },
      { key: 'Putumayo', ne: 'Putumayo', mouth: [-3.1, -67.9] },
      { key: 'Madre de Dios', ne: 'Madre de Dios', mouth: [-10.4, -65.4] },
      { key: 'Purús', ne: 'Purús', mouth: [-3.7, -61.4] },
      { key: 'Yavarí', ne: 'Javari', mouth: [-4.2, -70] },
      { key: 'Santa', ne: 'Santa', mouth: [-8.97, -78.64] },
      { key: 'Tambo', ne: 'Tambo', mouth: [-17.17, -71.8] },
      { key: 'Pisco', ne: 'Pisco', mouth: [-13.7, -76.2] },
      // NE 10m labels the Catamayo–Chira (mouth near Paita, -4.9) "Tumbes".
      { key: 'Chira', ne: 'Tumbes', mouth: [-4.89, -81.19] },
    ],
    missingRivers: ['Urubamba', 'Mantaro', 'Tigre', 'Pastaza', 'Rímac', 'Majes / Colca', 'Piura', 'Tumbes', 'Cañete'],
    checks: [
      { name: 'Lima', lat: -12.046, lon: -77.043, id: 'LMA' },
      { name: 'Callao', lat: -12.056, lon: -77.118, id: 'LMA' },
      { name: 'Cusco', lat: -13.532, lon: -71.967, id: 'CUS' },
      { name: 'Iquitos', lat: -3.749, lon: -73.253, id: 'LOR' },
      { name: 'Arequipa', lat: -16.409, lon: -71.537, id: 'ARE' },
      { name: 'Huacho', lat: -11.107, lon: -77.605, id: 'LIM' },
    ],
  },
  germany: {
    adm0: 'DEU',
    isoPrefix: 'DE-',
    expectedUnits: 16,
    // The 10m centerlines lack most tributaries; the Europe supplement has them.
    extraRiverLayers: ['rivers_europe'],
    rivers: [
      // NE splits the Rhine into "Rhein" (Alps, Lake Constance), "Rhin" and "Rhine"; the
      // German stretch starts where it leaves Lake Constance and ends at the Dutch border.
      { key: 'Rhein', ne: ['Rhein', 'Rhine'], mouth: [51.98, 4.1], from: [47.66, 8.88], to: [51.84, 6.1] },
      { key: 'Donau', ne: 'Donau', mouth: [45.2, 29.7] },
      // NE's Elbe stops in Hamburg: the tidal Elbe to Cuxhaven is drawn by hand in rivers.json.
      { key: 'Elbe', ne: 'Elbe', mouth: [53.9, 8.7], from: [50.89, 14.23] },
      { key: 'Main', ne: 'Main', mouth: [50.0, 8.28] },
      // NE's Weser starts at the Werra's source; the Weser proper starts at Hann. Münden.
      // It stops near Brake: the stretch to Bremerhaven is drawn by hand in rivers.json.
      { key: 'Weser', ne: 'Weser', mouth: [53.6, 8.5], from: [51.42, 9.65] },
      { key: 'Mosel', ne: 'Mosel', mouth: [50.36, 7.6], from: [49.47, 6.36] },
      { key: 'Neckar', ne: 'Neckar', mouth: [49.51, 8.44] },
      { key: 'Oder', ne: 'Oder', mouth: [53.7, 14.3] },
      { key: 'Saale', ne: 'Saale', mouth: [51.95, 11.9] },
      { key: 'Isar', ne: 'Isar', mouth: [48.8, 12.98] },
      // NE's "Spree" features also carry the Havel below Berlin: cut at Spandau.
      { key: 'Spree', ne: 'Spree', mouth: [52.54, 13.2], to: [52.53, 13.21] },
      { key: 'Ruhr', ne: 'Ruhr', mouth: [51.45, 6.73] },
      { key: 'Ems', ne: 'Ems', mouth: [53.3, 7.2] },
      { key: 'Inn', ne: 'Inn', mouth: [48.57, 13.47] },
      // NE's "Lahn" starts up the Ohm in the Vogelsberg: cut where the Ohm joins at Cölbe
      // (the upper Lahn above Marburg, past Biedenkopf, is not drawn).
      { key: 'Lahn', ne: 'Lahn', mouth: [50.31, 7.6], from: [50.85, 8.78] },
    ],
    checks: [
      { name: 'Berlin', lat: 52.52, lon: 13.405, id: 'BE' },
      { name: 'Potsdam', lat: 52.399, lon: 13.066, id: 'BB' },
      { name: 'Hamburg', lat: 53.551, lon: 9.993, id: 'HH' },
      { name: 'Bremen', lat: 53.076, lon: 8.807, id: 'HB' },
      { name: 'Bremerhaven', lat: 53.55, lon: 8.58, id: 'HB' },
      { name: 'München', lat: 48.137, lon: 11.575, id: 'BY' },
      { name: 'Mainz', lat: 49.982, lon: 8.28, id: 'RP' },
      { name: 'Wiesbaden', lat: 50.086, lon: 8.244, id: 'HE' },
      { name: 'Saarbrücken', lat: 49.233, lon: 7.01, id: 'SL' },
    ],
  },
  czechia: {
    adm0: 'CZE',
    isoPrefix: 'CZ-',
    expectedUnits: 14,
    nameOverrides: { Prague: 'Praha' },
    extraRiverLayers: ['rivers_europe'],
    rivers: [
      { key: 'Vltava', ne: 'Vltava', mouth: [50.35, 14.47] },
      // Cut at the German border (Hřensko).
      { key: 'Labe', ne: 'Elbe', mouth: [53.9, 8.7], to: [50.87, 14.23] },
      // Cut where the Dyje joins at the Austrian and Slovak borders.
      { key: 'Morava', ne: 'Morava', mouth: [48.17, 16.97], to: [48.62, 16.94] },
      { key: 'Ohře', ne: 'Eger', mouth: [50.53, 14.15], from: [50.09, 12.2] },
      // NE's "Uhlava" is a northern tributary, then the Mže, then the Berounka from Plzeň: it starts
      // where the Mže joins; the Mže above that (Tachov) is drawn by hand in rivers.json.
      { key: 'Berounka', ne: 'Uhlava', mouth: [50.0, 14.4], from: [49.793, 12.868] },
      { key: 'Sázava', ne: 'Sázava', mouth: [49.89, 14.4] },
      { key: 'Dyje', ne: 'Dyje', mouth: [48.62, 16.94], from: [48.89, 15.6] },
      { key: 'Svratka', ne: 'Svratka', mouth: [48.9, 16.6] },
      // Cut at the Polish border (Bohumín).
      { key: 'Odra', ne: 'Oder', mouth: [53.7, 14.3], to: [49.93, 18.33] },
      // NE's "Svitava" runs up the Jihlava and then down the Lužnice: only its Lužnice half,
      // from below Suchdol; the reach from the Austrian border is drawn by hand in rivers.json.
      { key: 'Lužnice', ne: 'Svitava', mouth: [49.24, 14.38], from: [48.982, 14.859] },
    ],
    checks: [
      { name: 'Praha', lat: 50.088, lon: 14.42, id: 'PR' },
      { name: 'Benešov', lat: 49.782, lon: 14.687, id: 'ST' },
      { name: 'České Budějovice', lat: 48.975, lon: 14.474, id: 'JC' },
      { name: 'Plzeň', lat: 49.747, lon: 13.378, id: 'PL' },
      { name: 'Karlovy Vary', lat: 50.232, lon: 12.871, id: 'KA' },
      { name: 'Most', lat: 50.503, lon: 13.636, id: 'US' },
      { name: 'Liberec', lat: 50.767, lon: 15.056, id: 'LI' },
      { name: 'Hradec Králové', lat: 50.209, lon: 15.832, id: 'KR' },
      { name: 'Pardubice', lat: 50.04, lon: 15.777, id: 'PA' },
      { name: 'Jihlava', lat: 49.396, lon: 15.591, id: 'VY' },
      { name: 'Brno', lat: 49.195, lon: 16.608, id: 'JM' },
      { name: 'Olomouc', lat: 49.594, lon: 17.251, id: 'OL' },
      { name: 'Zlín', lat: 49.227, lon: 17.667, id: 'ZL' },
      { name: 'Opava', lat: 49.939, lon: 17.903, id: 'MO' },
    ],
  },
  poland: {
    adm0: 'POL',
    isoPrefix: 'PL-',
    expectedUnits: 16,
    // The 10m centerlines have only the Vistula, Oder, Warta and Bug; the Europe supplement
    // has the other tributaries.
    extraRiverLayers: ['rivers_europe'],
    rivers: [
      { key: 'Wisła', ne: 'Vistula', mouth: [54.35, 18.95] },
      { key: 'Odra', ne: 'Oder', mouth: [53.9, 14.3] },
      { key: 'Warta', ne: 'Warta', mouth: [52.59, 14.65] },
      { key: 'Bug', ne: ['Bug', 'Zakhidnyy Buh'], mouth: [52.48, 21.07] },
      // NE's Narew stops at Serock (Zegrze Reservoir); the last 30 km to the Vistula are not drawn.
      { key: 'Narew', ne: 'Narew', mouth: [52.43, 20.7] },
      { key: 'San', ne: 'San', mouth: [50.7, 21.85] },
      { key: 'Noteć', ne: 'Noteć', mouth: [52.73, 15.38] },
      { key: 'Pilica', ne: 'Pilica', mouth: [51.85, 21.28] },
      // NE's "Dunajec" starts up the Poprad in Slovakia: cut at Stary Sącz, where the Poprad joins
      // (the Dunajec above it, Nowy Targ to Stary Sącz, is not drawn).
      { key: 'Dunajec', ne: 'Dunajec', mouth: [50.25, 21.4], from: [49.563, 20.64] },
      { key: 'Bóbr', ne: 'Bóbr', mouth: [52.05, 15.1] },
    ],
    checks: [
      { name: 'Warszawa', lat: 52.23, lon: 21.012, id: 'MZ' },
      { name: 'Kraków', lat: 50.065, lon: 19.945, id: 'MA' },
      { name: 'Wrocław', lat: 51.108, lon: 17.038, id: 'DS' },
      { name: 'Gdańsk', lat: 54.352, lon: 18.646, id: 'PM' },
      { name: 'Szczecin', lat: 53.428, lon: 14.553, id: 'ZP' },
      { name: 'Bydgoszcz', lat: 53.123, lon: 18.008, id: 'KP' },
      { name: 'Toruń', lat: 53.01, lon: 18.605, id: 'KP' },
      { name: 'Zielona Góra', lat: 51.936, lon: 15.506, id: 'LB' },
      { name: 'Gorzów Wielkopolski', lat: 52.737, lon: 15.229, id: 'LB' },
      { name: 'Katowice', lat: 50.264, lon: 19.024, id: 'SL' },
    ],
  },
  slovakia: {
    adm0: 'SVK',
    isoPrefix: 'SK-',
    // NE writes these two without the adjective ending or the accent.
    nameOverrides: { Prešov: 'Prešovský', Trenciansky: 'Trenčiansky' },
    expectedUnits: 8,
    // Units: geoBoundaries' SVK layers are OpenStreetMap-derived (ODbL), so Natural Earth's kraje.
    extraRiverLayers: ['rivers_europe'],
    rivers: [
      { key: 'Dunaj', ne: ['Donau', 'Danube', 'Duna', 'Dunaj'], mouth: [45.2, 29.7] },
      // NE's "Váh" runs up the Orava from Kraľovany, not the Váh: the part below is the Váh, the
      // part above is the Orava (cut at the reservoir dam). The upper Váh (Liptovský Mikuláš,
      // Ružomberok) is drawn by hand in rivers.json.
      { key: 'Váh', ne: 'Váh', mouth: [47.76, 18.13], from: [49.15, 19.13] },
      { key: 'Orava', ne: 'Váh', mouth: [47.76, 18.13], from: [49.38, 19.55], to: [49.15, 19.13] },
      { key: 'Hron', ne: 'Hron', mouth: [47.82, 18.74] },
      { key: 'Ipeľ', ne: ['Ipeľ', 'Ipel', 'Ipoly'], mouth: [47.82, 18.86] },
      { key: 'Hornád', ne: ['Hornád', 'Hornad', 'Hernád'], mouth: [47.9, 21.1] },
    ],
    missingRivers: ['Nitra', 'Topľa', 'Laborec'],
    checks: [
      { name: 'Bratislava', lat: 48.15, lon: 17.11, id: 'BL' },
      { name: 'Trnava', lat: 48.377, lon: 17.588, id: 'TA' },
      { name: 'Trenčín', lat: 48.894, lon: 18.04, id: 'TC' },
      { name: 'Nitra', lat: 48.307, lon: 18.085, id: 'NI' },
      { name: 'Žilina', lat: 49.223, lon: 18.74, id: 'ZI' },
      { name: 'Banská Bystrica', lat: 48.739, lon: 19.153, id: 'BC' },
      { name: 'Prešov', lat: 49.0, lon: 21.239, id: 'PV' },
      { name: 'Košice', lat: 48.714, lon: 21.258, id: 'KI' },
      { name: 'Poprad', lat: 49.06, lon: 20.298, id: 'PV' },
      { name: 'Martin', lat: 49.065, lon: 18.922, id: 'ZI' },
      { name: 'Lučenec', lat: 48.332, lon: 19.667, id: 'BC' },
      { name: 'Komárno', lat: 47.777, lon: 18.129, id: 'NI' },
    ],
  },
  guatemala: {
    adm0: 'GTM',
    isoPrefix: 'GT-',
    // NE spells it "Quezaltenango"; the department and the city are Quetzaltenango.
    nameOverrides: { Quezaltenango: 'Quetzaltenango' },
    expectedUnits: 22,
    // The 10m centerlines have only the Motagua, Chixoy/Salinas, Usumacinta and Cuilco; the
    // North America supplement has the Polochic, Pasión, Paz and the lower Dulce.
    extraRiverLayers: ['rivers_north_america'],
    rivers: [
      { key: 'Motagua', ne: 'Motagua', mouth: [15.73, -88.22] },
      // NE's Polochic runs on through Lake Izabal and El Golfete: cut at the lake (the
      // Polochic enters Lake Izabal near 15.47, -89.37).
      { key: 'Polochic', ne: 'Polochic', mouth: [15.73, -88.9], to: [15.46, -89.37] },
      // NE's "Chixoy" is the Río Negro and Chixoy; the Salinas is its lowest stretch, on the
      // Mexican border, down to the confluence with the Pasión that forms the Usumacinta.
      { key: 'Chixoy', ne: ['Chixoy', 'Rio Salinas'], mouth: [18.4, -92.7], to: [16.469, -90.54] },
      { key: 'La Pasión', ne: 'Pasión', mouth: [16.48, -90.54] },
      // NE's Salinas line continues downstream of the confluence into the Usumacinta.
      { key: 'Usumacinta', ne: ['Chixoy', 'Rio Salinas', 'Usumacinta'], mouth: [18.4, -92.7], from: [16.469, -90.54] },
      { key: 'Paz', ne: 'Paz', mouth: [13.77, -90.1] },
    ],
    // Pacific-slope and Verapaces rivers that Natural Earth 1:10m does not draw. The Dulce is
    // stitched by hand in rivers.json from NE's Polochic line (it carries the lake and El
    // Golfete) and its short "Dulce" piece, which cannot be selected by name: an Argentine
    // river has the same name.
    missingRivers: ['Samalá', 'Suchiate', 'Cahabón'],
    checks: [
      { name: 'Ciudad de Guatemala', lat: 14.634, lon: -90.507, id: 'GU' },
      { name: 'Villa Nueva', lat: 14.525, lon: -90.585, id: 'GU' },
      { name: 'Antigua Guatemala', lat: 14.557, lon: -90.733, id: 'SA' },
      { name: 'Chimaltenango', lat: 14.659, lon: -90.822, id: 'CM' },
      { name: 'Quetzaltenango', lat: 14.845, lon: -91.523, id: 'QZ' },
      { name: 'Cobán', lat: 15.47, lon: -90.375, id: 'AV' },
      { name: 'Salamá', lat: 15.102, lon: -90.319, id: 'BV' },
      { name: 'Flores', lat: 16.923, lon: -89.899, id: 'PE' },
      { name: 'Puerto Barrios', lat: 15.727, lon: -88.598, id: 'IZ' },
      { name: 'Escuintla', lat: 14.301, lon: -90.788, id: 'ES' },
      { name: 'Guastatoya', lat: 14.854, lon: -90.07, id: 'PR' },
      { name: 'Chiquimula', lat: 14.801, lon: -89.546, id: 'CQ' },
      { name: 'Huehuetenango', lat: 15.321, lon: -91.47, id: 'HU' },
      { name: 'Panajachel', lat: 14.742, lon: -91.157, id: 'SO' },
    ],
  },
  thailand: {
    adm0: 'THA',
    isoPrefix: 'TH-',
    // RTGS names as on the province's road signs and in the Royal Gazette.
    nameOverrides: { 'Bangkok Metropolis': 'Bangkok', Phangnga: 'Phang Nga', 'Nong Bua Lam Phu': 'Nong Bua Lamphu' },
    expectedUnits: 77,
    // No river set (data/thailand/RESEARCH.md §3): town names do not carry river names and the
    // big rivers cross plains that look alike; the Mekong border is a tip. Notes if one is ever
    // added: NE names the Nan "Yom" (its line runs through Nan province and the Sirikit
    // reservoir); NE's "Mae Klong" starts up the Khwae Yai (cut at Kanchanaburi, 14.03, 99.52);
    // NE's second "Chao Phraya" line is the Tha Chin; the real Yom, Wang, Pa Sak and every
    // peninsula river are missing from 1:10m; only the Mekong's Isan stretch survives the clip.
    rivers: [],
    checks: [
      { name: 'Bangkok', lat: 13.756, lon: 100.502, id: '10' },
      { name: 'Nonthaburi', lat: 13.862, lon: 100.514, id: '12' },
      { name: 'Ayutthaya', lat: 14.354, lon: 100.568, id: '14' },
      { name: 'Chiang Mai', lat: 18.788, lon: 98.985, id: '50' },
      { name: 'Khon Kaen', lat: 16.432, lon: 102.836, id: '40' },
      { name: 'Udon Thani', lat: 17.415, lon: 102.787, id: '41' },
      { name: 'Pattaya', lat: 12.927, lon: 100.877, id: '20' },
      { name: 'Mae Sot', lat: 16.713, lon: 98.575, id: '63' },
      { name: 'Surat Thani', lat: 9.14, lon: 99.333, id: '84' },
      { name: 'Hat Yai', lat: 7.007, lon: 100.474, id: '90' },
      { name: 'Phuket', lat: 7.89, lon: 98.398, id: '83' },
    ],
  },
  vietnam: {
    adm0: 'VNM',
    isoPrefix: 'VN-',
    // The 63 provinces before the 1 July 2025 merger (data/vietnam/RESEARCH.md §0). Natural Earth
    // is not used for the units: its Cần Thơ is shifted ~15 km north (Sa Đéc, Lai Vung, Lấp Vò of
    // Đồng Tháp in it; Ninh Kiều, Phong Điền, Thới Lai in Hậu Giang) and it names three units after
    // macro-regions. geoBoundaries gbOpen VNM ADM1 (public domain, 2008 boundaries = the 63) is
    // right there; its Côn Đảo is a separate VN-43 feature, grouped into Bà Rịa–Vũng Tàu.
    unitSource: {
      url: 'https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/VNM/ADM1/geoBoundaries-VNM-ADM1.geojson',
      file: 'geoboundaries-VNM-ADM1.geojson',
      credit: 'geoBoundaries gbOpen VNM ADM1 (public domain)',
      isoProp: 'shapeISO',
      nameProp: 'shapeName',
    },
    nameOverrides: { 'Ho Chi Minh': 'TP Hồ Chí Minh', 'Côn Đảo': 'Bà Rịa–Vũng Tàu' },
    // geoBoundaries puts the Paracel Islands in Đà Nẵng and the Spratly Islands in Khánh Hòa. They
    // have no coverage and are not drawn (owner decision, RESEARCH.md §10); the mainland ends
    // at 109.5° E, Phú Quý and Côn Đảo are west of 109° E.
    dropEastOf: 110,
    expectedUnits: 63,
    // No river set (RESEARCH.md §3): the deltas are recognised by landscape, not by the river.
    rivers: [],
    checks: [
      { name: 'Hà Nội', lat: 21.028, lon: 105.854, id: 'HN' },
      { name: 'TP Hồ Chí Minh', lat: 10.776, lon: 106.701, id: 'SG' },
      { name: 'Hải Phòng', lat: 20.845, lon: 106.688, id: 'HP' },
      { name: 'Đà Nẵng', lat: 16.054, lon: 108.202, id: 'DN' },
      { name: 'Cần Thơ', lat: 10.045, lon: 105.746, id: 'CT' },
      { name: 'Huế', lat: 16.463, lon: 107.585, id: '26' },
      { name: 'Biên Hòa', lat: 10.957, lon: 106.843, id: '39' },
      { name: 'Bắc Kạn', lat: 22.147, lon: 105.834, id: '53' },
      { name: 'Mỹ Hào', lat: 20.93, lon: 106.06, id: '66' },
      { name: 'Sa Pa', lat: 22.336, lon: 103.844, id: '02' },
      { name: 'Vinh', lat: 18.679, lon: 105.681, id: '22' },
      { name: 'Đà Lạt', lat: 11.94, lon: 108.458, id: '35' },
      { name: 'Nha Trang', lat: 12.245, lon: 109.194, id: '34' },
    ],
  },
  indonesia: {
    adm0: 'IDN',
    isoPrefix: 'ID-',
    // The 34 provinces of 2012–2022 (data/indonesia/RESEARCH.md §1, §6): the 2022 split of Papua is
    // all outside coverage. Natural Earth has 33 (no Kalimantan Utara); geoBoundaries gbOpen is OSM
    // (ODbL). OCHA COD-AB (BPS boundaries of 2020, CC BY-IGO 3.0, owner-approved exception in
    // docs/licensing.md) has the 34 with BPS pcodes, no ISO codes: ids come from idOverrides by name.
    unitSource: {
      url: 'https://data.humdata.org/dataset/84a1d98a-790b-4d66-9d14-bbfa48500802/resource/e1421da4-8f48-47d2-ac49-79ff5bfa4d24/download/idn_admin_boundaries.geojson.zip',
      file: 'cod-ab-idn/idn_admin1.geojson',
      zipEntry: 'idn_admin1.geojson',
      credit: 'BPS – Statistics Indonesia via OCHA COD-AB (HDX), CC BY-IGO 3.0',
      isoProp: 'adm1_pcode',
      nameProp: 'adm1_name',
    },
    idOverrides: {
      Aceh: 'AC', 'Sumatera Utara': 'SU', 'Sumatera Barat': 'SB', Riau: 'RI', 'Kepulauan Riau': 'KR', Jambi: 'JA',
      'Sumatera Selatan': 'SS', 'Kepulauan Bangka Belitung': 'BB', Bengkulu: 'BE', Lampung: 'LA', 'Dki Jakarta': 'JK',
      Banten: 'BT', 'Jawa Barat': 'JB', 'Jawa Tengah': 'JT', 'Daerah Istimewa Yogyakarta': 'YO', 'Jawa Timur': 'JI',
      Bali: 'BA', 'Nusa Tenggara Barat': 'NB', 'Nusa Tenggara Timur': 'NT', 'Kalimantan Barat': 'KB',
      'Kalimantan Tengah': 'KT', 'Kalimantan Selatan': 'KS', 'Kalimantan Timur': 'KI', 'Kalimantan Utara': 'KU',
      'Sulawesi Utara': 'SA', Gorontalo: 'GO', 'Sulawesi Tengah': 'ST', 'Sulawesi Barat': 'SR', 'Sulawesi Selatan': 'SN',
      'Sulawesi Tenggara': 'SG', Maluku: 'MA', 'Maluku Utara': 'MU', Papua: 'PA', 'Papua Barat': 'PB',
    },
    nameOverrides: { 'Dki Jakarta': 'Jakarta', 'Daerah Istimewa Yogyakarta': 'Yogyakarta', 'Kepulauan Bangka Belitung': 'Bangka Belitung' },
    // COD-AB's coasts are far more detailed than Natural Earth's: 0.01 gives 206 KB.
    minTriangleArea: 0.03,
    expectedUnits: 34,
    // No river set (RESEARCH.md §3): town names do not carry the Kapuas, Mahakam, Musi or Barito.
    rivers: [],
    checks: [
      { name: 'Jakarta', lat: -6.175, lon: 106.827, id: 'JK' },
      { name: 'Tangerang', lat: -6.178, lon: 106.63, id: 'BT' },
      { name: 'Bekasi', lat: -6.234, lon: 106.99, id: 'JB' },
      { name: 'Yogyakarta', lat: -7.797, lon: 110.369, id: 'YO' },
      { name: 'Surakarta', lat: -7.567, lon: 110.817, id: 'JT' },
      { name: 'Surabaya', lat: -7.25, lon: 112.75, id: 'JI' },
      { name: 'Denpasar', lat: -8.65, lon: 115.216, id: 'BA' },
      { name: 'Medan', lat: 3.585, lon: 98.676, id: 'SU' },
      { name: 'Batam', lat: 1.13, lon: 104.05, id: 'KR' },
      { name: 'Tanjung Selor', lat: 2.837, lon: 117.367, id: 'KU' },
      { name: 'Samarinda', lat: -0.502, lon: 117.154, id: 'KI' },
      { name: 'Gorontalo', lat: 0.543, lon: 123.057, id: 'GO' },
      { name: 'Makassar', lat: -5.147, lon: 119.432, id: 'SN' },
    ],
  },
  bangladesh: {
    adm0: 'BGD',
    isoPrefix: 'BD-',
    // The 64 districts (data/bangladesh/RESEARCH.md §7): Natural Earth has only seven divisions.
    unitSource: {
      url: 'https://data.humdata.org/dataset/401d3fae-4262-48c9-891f-461fd776d49b/resource/c7c505f3-2090-4bb8-9820-ba512bf63981/download/bgd_admin_boundaries.geojson.zip',
      file: 'cod-ab-bgd/bgd_admin2.geojson',
      zipEntry: 'bgd_admin2.geojson',
      credit: 'BBS via OCHA COD-AB (HDX), CC BY-IGO 3.0',
      isoProp: 'adm2_srcid',
      nameProp: 'adm2_name',
    },
    idOverrides: {
      Bandarban: '01', Barguna: '02', Bogura: '03', Brahmanbaria: '04', Bagerhat: '05', Barishal: '06', Bhola: '07', Cumilla: '08', Chandpur: '09', Chattogram: '10', "Cox's Bazar": '11', Chuadanga: '12', Dhaka: '13', Dinajpur: '14', Faridpur: '15', Feni: '16', Gopalganj: '17', Gazipur: '18', Gaibandha: '19', Habiganj: '20', Jamalpur: '21', Jashore: '22', Jhenaidah: '23', Joypurhat: '24', Jhalokati: '25', Kishoreganj: '26', Khulna: '27', Kurigram: '28', Khagrachhari: '29', Kushtia: '30', Lakshmipur: '31', Lalmonirhat: '32', Manikganj: '33', Mymensingh: '34', Munshiganj: '35', Madaripur: '36', Magura: '37', Moulvibazar: '38', Meherpur: '39', Narayanganj: '40', Netrakona: '41', Narsingdi: '42', Narail: '43', Natore: '44', Chapainababganj: '45', Nilphamari: '46', Noakhali: '47', Naogaon: '48', Pabna: '49', Pirojpur: '50', Patuakhali: '51', Panchagarh: '52', Rajbari: '53', Rajshahi: '54', Rangpur: '55', Rangamati: '56', Sherpur: '57', Satkhira: '58', Sirajganj: '59', Sylhet: '60', Sunamganj: '61', Shariatpur: '62', Tangail: '63', Thakurgaon: '64',
    },
    // District portals' spellings.
    nameOverrides: { Chapainababganj: 'Chapai Nawabganj', Jhalokati: 'Jhalakathi', Netrakona: 'Netrokona' },
    minTriangleArea: 0.15,
    expectedUnits: 64,
    rivers: [],
    checks: [
      { name: 'Dhaka', lat: 23.71, lon: 90.407, id: '13' },
      { name: 'Sylhet', lat: 24.899, lon: 91.872, id: '60' },
      { name: 'Chattogram', lat: 22.338, lon: 91.832, id: '10' },
      { name: 'Khulna', lat: 22.81, lon: 89.564, id: '27' },
      { name: 'Barishal', lat: 22.705, lon: 90.37, id: '06' },
      { name: 'Rangpur', lat: 25.747, lon: 89.252, id: '55' },
      { name: 'Bogura', lat: 24.851, lon: 89.371, id: '03' },
      { name: 'Dinajpur', lat: 25.627, lon: 88.638, id: '14' },
      { name: 'Jashore', lat: 23.17, lon: 89.214, id: '22' },
      { name: 'Cumilla', lat: 23.462, lon: 91.185, id: '08' },
      { name: 'Gopalganj', lat: 23.01, lon: 89.833, id: '17' },
      { name: 'Tangail', lat: 24.25, lon: 89.917, id: '63' },
      { name: 'Netrokona', lat: 24.884, lon: 90.729, id: '41' },
      { name: 'Rangamati', lat: 22.643, lon: 92.192, id: '56' },
      { name: 'Satkhira', lat: 22.708, lon: 89.072, id: '58' },
      { name: 'Sunamganj', lat: 25.069, lon: 91.402, id: '61' },
    ],
  },
  kenya: {
    adm0: 'KEN',
    isoPrefix: 'KE-',
    // The 47 counties (data/kenya/RESEARCH.md §7). Natural Earth still has the eight provinces abolished in
    // 2013. OCHA COD-AB (IEBC boundaries, CC BY-IGO) has the counties without ISO codes: ids by name.
    unitSource: {
      url: 'https://data.humdata.org/dataset/2c0b7571-4bef-4347-9b81-b2174c13f9ef/resource/ca8be64b-a1cc-435e-827e-61f329ed66d8/download/ken_admin_boundaries.geojson.zip',
      file: 'cod-ab-ken/ken_admin1.geojson',
      zipEntry: 'ken_admin1.geojson',
      credit: 'IEBC via OCHA COD-AB (HDX), CC BY-IGO 3.0',
      isoProp: 'adm1_srcid',
      nameProp: 'adm1_name',
    },
    idOverrides: {
      Baringo: '01', Bomet: '02', Bungoma: '03', Busia: '04', 'Elgeyo-Marakwet': '05', Embu: '06', Garissa: '07',
      'Homa Bay': '08', 'Ilemi Triangle': 'ILEMI', Isiolo: '09', Kajiado: '10', Kakamega: '11', Kericho: '12',
      Kiambu: '13', Kilifi: '14', Kirinyaga: '15', Kisii: '16', Kisumu: '17', Kitui: '18', Kwale: '19',
      Laikipia: '20', Lamu: '21', Machakos: '22', Makueni: '23', Mandera: '24', Marsabit: '25', Meru: '26',
      Migori: '27', Mombasa: '28', "Murang'a": '29', Nairobi: '30', Nakuru: '31', Nandi: '32', Narok: '33',
      Nyamira: '34', Nyandarua: '35', Nyeri: '36', Samburu: '37', Siaya: '38', 'Taita Taveta': '39',
      'Tana River': '40', 'Tharaka-Nithi': '41', 'Trans Nzoia': '42', Turkana: '43', 'Uasin Gishu': '44',
      Vihiga: '45', Wajir: '46', 'West Pokot': '47',
    },
    // Disputed with South Sudan and Ethiopia, no coverage; the source keeps it apart from Turkana.
    excludeUnits: ['ILEMI'],
    minTriangleArea: 0.03,
    expectedUnits: 47,
    // No river set (RESEARCH.md §3): town names do not carry the river.
    rivers: [],
    checks: [
      { name: 'Nairobi', lat: -1.286, lon: 36.817, id: '30' },
      { name: 'Mombasa', lat: -4.04, lon: 39.65, id: '28' },
      { name: 'Kisumu', lat: -0.09, lon: 34.77, id: '17' },
      { name: 'Nakuru', lat: -0.303, lon: 36.08, id: '31' },
      { name: 'Eldoret', lat: 0.52, lon: 35.27, id: '44' },
      { name: 'Kakamega', lat: 0.284, lon: 34.752, id: '11' },
      { name: 'Kisii', lat: -0.68, lon: 34.77, id: '16' },
      { name: 'Embu', lat: -0.531, lon: 37.45, id: '06' },
      { name: 'Meru', lat: 0.047, lon: 37.65, id: '26' },
      { name: 'Garissa', lat: -0.453, lon: 39.646, id: '07' },
      { name: 'Hola', lat: -1.482, lon: 40.033, id: '40' },
      { name: 'Kilgoris', lat: -1.008, lon: 34.878, id: '33' },
      { name: 'Lodwar', lat: 3.119, lon: 35.597, id: '43' },
      { name: 'Voi', lat: -3.396, lon: 38.556, id: '39' },
    ],
  },
  ecuador: {
    adm0: 'ECU',
    isoPrefix: 'EC-',
    // Natural Earth is not used: it swaps Napo and Tungurahua (Ambato falls in "Napo", Tena in
    // "Tungurahua") and its estuary leaves Guayaquil in the water (RESEARCH.md §6). geoBoundaries
    // gbOpen ECU ADM1 (CC0; with Santa Elena and Santo Domingo, created 2007, and later border settlements)
    // tags Cotopaxi "EC-H" like Chimborazo and stars three codes: ids by name.
    unitSource: {
      url: 'https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/ECU/ADM1/geoBoundaries-ECU-ADM1.geojson',
      file: 'geoboundaries-ECU-ADM1.geojson',
      credit: 'geoBoundaries gbOpen ECU ADM1 (CC0)',
      isoProp: 'shapeISO',
      nameProp: 'shapeName',
    },
    idOverrides: { Cotopaxi: 'X', 'Santa Elena': 'SE', 'Santo Domingo de los Tsáchilas': 'SD', Orellana: 'D' },
    nameOverrides: { Manabi: 'Manabí', Sucumbios: 'Sucumbíos' },
    // Galápagos lies ~1,000 km offshore: drawn, it would shrink the mainland to 40% of the map
    // (data/ecuador/RESEARCH.md §4). Left off; its facts are a tip.
    excludeUnits: ['W'],
    expectedUnits: 23,
    // No river set (RESEARCH.md §3).
    rivers: [],
    checks: [
      { name: 'Quito', lat: -0.23, lon: -78.525, id: 'P' },
      { name: 'Guayaquil', lat: -2.196, lon: -79.886, id: 'G' },
      { name: 'Cuenca', lat: -2.895, lon: -78.996, id: 'A' },
      { name: 'Santo Domingo', lat: -0.254, lon: -79.176, id: 'SD' },
      { name: 'Santa Elena', lat: -2.227, lon: -80.858, id: 'SE' },
      { name: 'Azogues', lat: -2.74, lon: -78.846, id: 'F' },
      { name: 'Babahoyo', lat: -1.805, lon: -79.525, id: 'R' },
      { name: 'Latacunga', lat: -0.934, lon: -78.615, id: 'X' },
      { name: 'Ambato', lat: -1.249, lon: -78.617, id: 'T' },
      { name: 'Riobamba', lat: -1.665, lon: -78.659, id: 'H' },
      { name: 'Guaranda', lat: -1.591, lon: -78.999, id: 'B' },
      { name: 'Ibarra', lat: 0.349, lon: -78.125, id: 'I' },
      { name: 'Tena', lat: -0.996, lon: -77.813, id: 'N' },
      { name: 'Puerto Francisco de Orellana', lat: -0.45, lon: -76.997, id: 'D' },
      { name: 'Nueva Loja', lat: 0.086, lon: -76.895, id: 'U' },
      { name: 'Puyo', lat: -1.492, lon: -78.003, id: 'Y' },
      { name: 'Macas', lat: -2.307, lon: -78.12, id: 'S' },
      { name: 'Zamora', lat: -4.064, lon: -78.951, id: 'Z' },
      { name: 'Machala', lat: -3.259, lon: -79.959, id: 'O' },
      { name: 'Portoviejo', lat: -1.058, lon: -80.451, id: 'M' },
      { name: 'Esmeraldas', lat: 0.959, lon: -79.654, id: 'E' },
      { name: 'Tulcán', lat: 0.812, lon: -77.717, id: 'C' },
      { name: 'Loja', lat: -3.993, lon: -79.204, id: 'L' },
    ],
  },
  australia: {
    adm0: 'AUS',
    isoPrefix: 'AU-',
    // NE tags Lord Howe Island AU-NSW like the state: own id, then left off with Macquarie Island
    // (no car coverage, 600 km / 1,500 km offshore; data/australia/RESEARCH.md §4).
    idOverrides: { 'Lord Howe Island': 'LHI', 'Jervis Bay Territory': 'JBT', 'Macquarie Island': 'MQI' },
    excludeUnits: ['LHI', 'MQI'],
    // Jervis Bay Territory (70 km², enclosed by NSW, NSW phone and road network) is drawn as part
    // of New South Wales (RESEARCH.md §4).
    merge: { NSW: { from: ['NSW', 'JBT'], name: 'New South Wales' } },
    expectedUnits: 9,
    extraRiverLayers: ['rivers_australia'],
    rivers: [
      { key: 'Murray', ne: 'Murray', mouth: [-35.56, 138.88] },
      { key: 'Darling', ne: 'Darling', mouth: [-34.11, 141.92] },
      { key: 'Murrumbidgee', ne: 'Murrumbidgee', mouth: [-34.72, 143.2] },
      // NE's "Lachlan" line runs on down the lower Murrumbidgee to the Murray: cut at Oxley, and the
      // Murrumbidgee's last stretch is drawn in rivers.json.
      { key: 'Lachlan', ne: 'Lachlan', mouth: [-34.36, 143.57], to: [-34.206, 144.12] },
      { key: 'Macquarie', ne: 'Macquarie', mouth: [-30.1, 147.4] },
      { key: 'Goulburn', ne: 'Goulburn', mouth: [-36.12, 144.77] },
      { key: 'Hunter', ne: 'Hunter', mouth: [-32.92, 151.79] },
      { key: 'Clarence', ne: 'Clarence', mouth: [-29.43, 153.37] },
      // NE stops above Hobart: the estuary is drawn in rivers.json.
      { key: 'Derwent', ne: 'Derwent', mouth: [-43.05, 147.35] },
    ],
    checks: [
      { name: 'Sydney', lat: -33.868, lon: 151.207, id: 'NSW' },
      { name: 'Canberra', lat: -35.282, lon: 149.129, id: 'ACT' },
      { name: 'Yass', lat: -34.84, lon: 148.91, id: 'NSW' },
      { name: 'Jervis Bay (Huskisson side)', lat: -35.04, lon: 150.67, id: 'NSW' },
      { name: 'Melbourne', lat: -37.814, lon: 144.963, id: 'VIC' },
      { name: 'Albury', lat: -36.081, lon: 146.916, id: 'NSW' },
      { name: 'Wodonga', lat: -36.121, lon: 146.888, id: 'VIC' },
      { name: 'Mildura', lat: -34.185, lon: 142.162, id: 'VIC' },
      { name: 'Tweed Heads', lat: -28.18, lon: 153.54, id: 'NSW' },
      { name: 'Gold Coast', lat: -28.0, lon: 153.43, id: 'QLD' },
      { name: 'Brisbane', lat: -27.468, lon: 153.028, id: 'QLD' },
      { name: 'Adelaide', lat: -34.929, lon: 138.601, id: 'SA' },
      { name: 'Perth', lat: -31.952, lon: 115.861, id: 'WA' },
      // NE's coast leaves Darwin's city centre (-12.462, 130.842) just offshore: a point inland.
      { name: 'Darwin (Casuarina)', lat: -12.42, lon: 130.87, id: 'NT' },
      { name: 'Hobart', lat: -42.88, lon: 147.325, id: 'TAS' },
      { name: 'Broken Hill', lat: -31.956, lon: 141.466, id: 'NSW' },
    ],
  },
  india: {
    adm0: 'IND',
    isoPrefix: 'IN-',
    // All 36 states and union territories as of 2020 (Ladakh 2019, the merged DNHDD 2020), on the
    // de facto borders; the Siachen Glacier is a separate NE feature and stays off the map, a notch
    // in Ladakh (owner, 2026-12-12; data/india/RESEARCH.md §4, §9). Both island territories are kept.
    expectedUnits: 36,
    // Natural Earth's long borders and island coasts give 181 KB at the default; 0.03 gives 133 KB.
    minTriangleArea: 0.03,
    // Lakshadweep is all coral islands of a few km²: keep them all, or only Minicoy would remain;
    // likewise Diu, the third piece of Dadra and Nagar Haveli and Daman and Diu.
    keepSmallIslands: ['LD', 'DH'],
    // No river set (RESEARCH.md §3): town names do not carry India's rivers.
    rivers: [],
    checks: [
      { name: 'Srinagar', lat: 34.08, lon: 74.8, id: 'JK' },
      { name: 'Jammu', lat: 32.73, lon: 74.86, id: 'JK' },
      { name: 'Leh', lat: 34.16, lon: 77.58, id: 'LA' },
      { name: 'Kargil', lat: 34.56, lon: 76.13, id: 'LA' },
      { name: 'Shimla', lat: 31.1, lon: 77.17, id: 'HP' },
      { name: 'Chandigarh', lat: 30.73, lon: 76.78, id: 'CH' },
      { name: 'Mohali', lat: 30.7, lon: 76.72, id: 'PB' },
      { name: 'Panchkula', lat: 30.69, lon: 76.86, id: 'HR' },
      { name: 'Delhi', lat: 28.63, lon: 77.22, id: 'DL' },
      { name: 'Gurugram', lat: 28.46, lon: 77.03, id: 'HR' },
      { name: 'Noida', lat: 28.57, lon: 77.32, id: 'UP' },
      { name: 'Dehradun', lat: 30.32, lon: 78.03, id: 'UT' },
      { name: 'Jaipur', lat: 26.91, lon: 75.79, id: 'RJ' },
      { name: 'Gandhinagar', lat: 23.22, lon: 72.65, id: 'GJ' },
      { name: 'Silvassa', lat: 20.27, lon: 73.01, id: 'DH' },
      { name: 'Daman', lat: 20.41, lon: 72.83, id: 'DH' },
      { name: 'Mumbai', lat: 19.08, lon: 72.88, id: 'MH' },
      { name: 'Panaji', lat: 15.49, lon: 73.83, id: 'GA' },
      { name: 'Bengaluru', lat: 12.97, lon: 77.59, id: 'KA' },
      { name: 'Chennai', lat: 13.08, lon: 80.27, id: 'TN' },
      { name: 'Puducherry', lat: 11.93, lon: 79.83, id: 'PY' },
      { name: 'Karaikal', lat: 10.92, lon: 79.84, id: 'PY' },
      { name: 'Yanam', lat: 16.73, lon: 82.21, id: 'PY' },
      { name: 'Hyderabad', lat: 17.39, lon: 78.49, id: 'TG' },
      { name: 'Amaravati', lat: 16.51, lon: 80.52, id: 'AP' },
      { name: 'Raipur', lat: 21.25, lon: 81.63, id: 'CT' },
      { name: 'Kolkata', lat: 22.57, lon: 88.36, id: 'WB' },
      { name: 'Siliguri', lat: 26.73, lon: 88.4, id: 'WB' },
      { name: 'Gangtok', lat: 27.33, lon: 88.61, id: 'SK' },
      { name: 'Guwahati', lat: 26.14, lon: 91.74, id: 'AS' },
      { name: 'Shillong', lat: 25.58, lon: 91.89, id: 'ML' },
      { name: 'Imphal', lat: 24.82, lon: 93.94, id: 'MN' },
      { name: 'Agartala', lat: 23.83, lon: 91.28, id: 'TR' },
      { name: 'Port Blair', lat: 11.62, lon: 92.73, id: 'AN' },
    ],
  },
  brazil: {
    adm0: 'BRA',
    isoPrefix: 'BR-',
    // All 27 units (26 states and the Federal District); no reform since 1988 (data/brazil/RESEARCH.md §1, §4).
    expectedUnits: 27,
    // NE puts Fernando de Noronha (32.4° W) in Rio Grande do Norte; it belongs to Pernambuco. It is dropped,
    // with a tip line (owner, 2026-12-15; RESEARCH.md §4, §9). The mainland's east tip is about 34.8° W.
    dropEastOf: -33,
    // Natural Earth's long coast and borders give 159 KB at the default; 0.03 brings it near the others.
    minTriangleArea: 0.03,
    // No river set (RESEARCH.md §3).
    rivers: [],
    checks: [
      { name: 'Rio Branco', lat: -9.97, lon: -67.81, id: 'AC' },
      { name: 'Maceió', lat: -9.67, lon: -35.74, id: 'AL' },
      { name: 'Macapá', lat: 0.03, lon: -51.07, id: 'AP' },
      { name: 'Manaus', lat: -3.12, lon: -60.02, id: 'AM' },
      { name: 'Salvador', lat: -12.97, lon: -38.5, id: 'BA' },
      { name: 'Fortaleza', lat: -3.73, lon: -38.53, id: 'CE' },
      { name: 'Brasília', lat: -15.79, lon: -47.88, id: 'DF' },
      { name: 'Goiânia', lat: -16.68, lon: -49.25, id: 'GO' },
      { name: 'São Luís', lat: -2.53, lon: -44.3, id: 'MA' },
      { name: 'Cuiabá', lat: -15.6, lon: -56.1, id: 'MT' },
      { name: 'Campo Grande', lat: -20.47, lon: -54.62, id: 'MS' },
      { name: 'Belo Horizonte', lat: -19.92, lon: -43.94, id: 'MG' },
      { name: 'João Pessoa', lat: -7.12, lon: -34.86, id: 'PB' },
      { name: 'Curitiba', lat: -25.43, lon: -49.27, id: 'PR' },
      { name: 'Recife', lat: -8.05, lon: -34.88, id: 'PE' },
      { name: 'Teresina', lat: -5.09, lon: -42.8, id: 'PI' },
      { name: 'Rio de Janeiro', lat: -22.91, lon: -43.17, id: 'RJ' },
      { name: 'Natal', lat: -5.79, lon: -35.21, id: 'RN' },
      { name: 'Porto Alegre', lat: -30.03, lon: -51.23, id: 'RS' },
      { name: 'Porto Velho', lat: -8.76, lon: -63.9, id: 'RO' },
      { name: 'Boa Vista', lat: 2.82, lon: -60.67, id: 'RR' },
      { name: 'São Paulo', lat: -23.55, lon: -46.63, id: 'SP' },
      { name: 'Aracaju', lat: -10.91, lon: -37.07, id: 'SE' },
      { name: 'Palmas', lat: -10.18, lon: -48.33, id: 'TO' },
      { name: 'Timon', lat: -5.09, lon: -42.84, id: 'MA' },
      { name: 'Petrolina', lat: -9.39, lon: -40.5, id: 'PE' },
      // Juazeiro faces Petrolina across the São Francisco (the BA–PE border): a point 10 km south.
      { name: 'Juazeiro (south)', lat: -9.5, lon: -40.5, id: 'BA' },
      { name: 'Foz do Iguaçu', lat: -25.55, lon: -54.59, id: 'PR' },
      { name: 'Uruguaiana', lat: -29.75, lon: -57.09, id: 'RS' },
      // Porto União (SC) and União da Vitória (PR) are twin towns across the border: too close for this outline.
      { name: 'União da Vitória', lat: -26.23, lon: -51.09, id: 'PR' },
      { name: 'Luziânia', lat: -16.25, lon: -47.95, id: 'GO' },
      { name: 'Tabatinga', lat: -4.25, lon: -69.94, id: 'AM' },
      // NE's simplified coast leaves Vitória, Belém and Florianópolis city centres offshore: points a few km inland.
      { name: 'Vitória (inland)', lat: -20.3, lon: -40.4, id: 'ES' },
      { name: 'Belém (east)', lat: -1.43, lon: -48.45, id: 'PA' },
      { name: 'Florianópolis (island north)', lat: -27.5, lon: -48.5, id: 'SC' },
    ],
  },
  usa: {
    adm0: 'USA',
    isoPrefix: 'US-',
    cutLakes: true,
    expectedUnits: 49,
    // Drawn, Alaska and Hawaii would shrink the other states to a third of the map; the two are a tip
    // (data/usa/RESEARCH.md §4).
    excludeUnits: ['AK', 'HI'],
    // Border rivers (data/usa/RESEARCH.md §5a). NE stops the Delaware at Philadelphia and the Potomac at Washington: the
    // tidal parts are drawn in rivers.json, as are the Columbia's and the Connecticut's last km. Its Chattahoochee runs on down the Apalachicola: cut at the Flint.
    rivers: [
      { key: 'Connecticut', ne: 'Connecticut', mouth: [41.27, -72.34] },
      { key: 'Delaware', ne: 'Delaware', mouth: [39.95, -75.13] },
      { key: 'Potomac', ne: 'Potomac', mouth: [38.9, -77.04] },
      { key: 'Savannah', ne: 'Savannah', mouth: [32.03, -80.89] },
      { key: 'Chattahoochee', ne: 'Chattahoochee', mouth: [30.71, -84.86], to: [30.71, -84.86] },
      { key: 'Mississippi', ne: 'Mississippi', mouth: [29.2, -89.03], maxPoints: 160, minLineDeg: 0.05 },
      { key: 'Ohio', ne: 'Ohio', mouth: [36.99, -89.13], maxPoints: 160 },
      { key: 'Missouri', ne: 'Missouri', mouth: [38.82, -90.13], maxPoints: 160 },
      { key: 'Red River', ne: 'Red', mouth: [31.0, -91.66], maxPoints: 160 },
      { key: 'Sabine', ne: 'Sabine', mouth: [29.99, -93.8] },
      { key: 'Rio Grande', ne: 'Rio Grande', mouth: [25.97, -97.14], maxPoints: 160 },
      { key: 'Colorado', ne: 'Colorado', mouth: [31.97, -115.04], maxPoints: 160 },
      { key: 'Columbia', ne: 'Columbia', mouth: [46.25, -124.05], maxPoints: 160 },
      { key: 'Snake', ne: ['Snake', 'Columbia'], mouth: [46.22, -119.03], chainNear: [43.84, -110.63], maxPoints: 160 },
    ],
    checks: [
      { name: 'Montgomery', lat: 32.367, lon: -86.3, id: 'AL' },
      { name: 'Phoenix', lat: 33.448, lon: -112.074, id: 'AZ' },
      { name: 'Little Rock', lat: 34.746, lon: -92.29, id: 'AR' },
      { name: 'Sacramento', lat: 38.582, lon: -121.494, id: 'CA' },
      { name: 'Denver', lat: 39.739, lon: -104.985, id: 'CO' },
      { name: 'Hartford', lat: 41.764, lon: -72.685, id: 'CT' },
      { name: 'Washington', lat: 38.905, lon: -77.016, id: 'DC' },
      { name: 'Dover', lat: 39.158, lon: -75.524, id: 'DE' },
      { name: 'Tallahassee', lat: 30.438, lon: -84.281, id: 'FL' },
      { name: 'Atlanta', lat: 33.749, lon: -84.388, id: 'GA' },
      { name: 'Boise', lat: 43.614, lon: -116.203, id: 'ID' },
      { name: 'Springfield', lat: 39.802, lon: -89.644, id: 'IL' },
      { name: 'Indianapolis', lat: 39.768, lon: -86.158, id: 'IN' },
      { name: 'Des Moines', lat: 41.601, lon: -93.609, id: 'IA' },
      { name: 'Topeka', lat: 39.048, lon: -95.678, id: 'KS' },
      { name: 'Frankfort', lat: 38.201, lon: -84.873, id: 'KY' },
      { name: 'Baton Rouge', lat: 30.443, lon: -91.187, id: 'LA' },
      { name: 'Augusta', lat: 44.311, lon: -69.779, id: 'ME' },
      { name: 'Annapolis', lat: 38.979, lon: -76.492, id: 'MD' },
      { name: 'Boston', lat: 42.358, lon: -71.06, id: 'MA' },
      { name: 'Lansing', lat: 42.733, lon: -84.556, id: 'MI' },
      { name: 'Saint Paul', lat: 44.944, lon: -93.094, id: 'MN' },
      { name: 'Jackson', lat: 32.299, lon: -90.185, id: 'MS' },
      { name: 'Jefferson City', lat: 38.577, lon: -92.174, id: 'MO' },
      { name: 'Helena', lat: 46.593, lon: -112.036, id: 'MT' },
      { name: 'Lincoln', lat: 40.8, lon: -96.667, id: 'NE' },
      { name: 'Carson City', lat: 39.164, lon: -119.767, id: 'NV' },
      { name: 'Concord', lat: 43.208, lon: -71.538, id: 'NH' },
      { name: 'Trenton', lat: 40.217, lon: -74.743, id: 'NJ' },
      { name: 'Santa Fe', lat: 35.687, lon: -105.938, id: 'NM' },
      { name: 'Albany', lat: 42.653, lon: -73.756, id: 'NY' },
      { name: 'Raleigh', lat: 35.772, lon: -78.639, id: 'NC' },
      { name: 'Bismarck', lat: 46.808, lon: -100.784, id: 'ND' },
      { name: 'Columbus', lat: 39.961, lon: -82.999, id: 'OH' },
      { name: 'Oklahoma City', lat: 35.468, lon: -97.516, id: 'OK' },
      { name: 'Salem', lat: 44.943, lon: -123.035, id: 'OR' },
      { name: 'Harrisburg', lat: 40.274, lon: -76.884, id: 'PA' },
      { name: 'Providence', lat: 41.824, lon: -71.413, id: 'RI' },
      { name: 'Columbia', lat: 34.001, lon: -81.035, id: 'SC' },
      { name: 'Pierre', lat: 44.368, lon: -100.351, id: 'SD' },
      { name: 'Nashville', lat: 36.166, lon: -86.784, id: 'TN' },
      { name: 'Austin', lat: 30.267, lon: -97.743, id: 'TX' },
      { name: 'Salt Lake City', lat: 40.761, lon: -111.891, id: 'UT' },
      { name: 'Montpelier', lat: 44.26, lon: -72.576, id: 'VT' },
      { name: 'Richmond', lat: 37.554, lon: -77.46, id: 'VA' },
      { name: 'Olympia', lat: 47.038, lon: -122.901, id: 'WA' },
      { name: 'Charleston', lat: 38.35, lon: -81.633, id: 'WV' },
      { name: 'Madison', lat: 43.073, lon: -89.401, id: 'WI' },
      { name: 'Cheyenne', lat: 41.14, lon: -104.82, id: 'WY' },
      { name: 'Key Largo', lat: 25.1, lon: -80.43, id: 'FL' },
      { name: 'Homestead', lat: 25.469, lon: -80.478, id: 'FL' },
      { name: 'Marquette', lat: 46.544, lon: -87.395, id: 'MI' },
      { name: 'El Paso', lat: 31.759, lon: -106.487, id: 'TX' },
      { name: 'Brownsville', lat: 25.902, lon: -97.497, id: 'TX' },
    ],
  },
};

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = join(ROOT, '.cache', 'natural-earth');
const NE_URL = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/';
const SOURCE = 'Natural Earth 1:10m admin-1 (public domain)';

/** Longer side of the map, in SVG units, and padding around it. */
const MAP_SIZE = 600;
const PADDING = 8;
/** Simplification threshold: minimum triangle area (Visvalingam), in SVG units². */
const MIN_TRIANGLE_AREA = 0.01;
/** Islands and holes smaller than this (SVG units²; 1 unit ≈ 2 km for Peru) are dropped. */
const MIN_RING_AREA = 0.5;
/** River waypoints within this distance (degrees) of the border count as inside. */
const RIVER_BUFFER_DEG = 0.12;
const RIVER_MIN_POINTS = 15;
const RIVER_MAX_POINTS = 60;
/** Douglas–Peucker tolerance floor (SVG units), so short rivers drop their jitter too. */
const RIVER_MIN_TOLERANCE = 0.3;

async function loadNE(name: string): Promise<FeatureCollection> {
  const file = join(CACHE, `ne_10m_${name}.geojson`);
  if (!existsSync(file)) {
    const url = `${NE_URL}ne_10m_${name}.geojson`;
    console.log(`Downloading ${url}`);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
    mkdirSync(CACHE, { recursive: true });
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  return JSON.parse(readFileSync(file, 'utf8')) as FeatureCollection;
}

async function loadCached(url: string, file: string, zipEntry?: string): Promise<FeatureCollection> {
  const path = join(ROOT, '.cache', file);
  if (!existsSync(path)) {
    const download = zipEntry ? `${path}.zip` : path;
    if (!existsSync(download)) {
      console.log(`Downloading ${url}`);
      const res = await fetch(url);
      if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(download, Buffer.from(await res.arrayBuffer()));
    }
    if (zipEntry) writeFileSync(path, execFileSync('unzip', ['-p', download, zipEntry], { maxBuffer: 1 << 30 }));
  }
  return JSON.parse(readFileSync(path, 'utf8')) as FeatureCollection;
}

// ---------- geometry helpers ----------

function polygonsOf(g: Geometry | null): Position[][][] {
  if (!g) return [];
  if (g.type === 'Polygon') return [g.coordinates];
  if (g.type === 'MultiPolygon') return g.coordinates;
  return [];
}

/** Signed shoelace area (positive = counter-clockwise in a y-up plane). */
function signedArea(ring: Position[]): number {
  let a = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    a += (ring[j][0] - ring[i][0]) * (ring[j][1] + ring[i][1]);
  }
  return a / 2;
}

function pointInRing(x: number, y: number, ring: Position[]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function pointInPolygons(x: number, y: number, polys: Position[][][]): boolean {
  return polys.some((p) => pointInRing(x, y, p[0]) && !p.slice(1).some((h) => pointInRing(x, y, h)));
}

function segDist(x: number, y: number, a: Position, b: Position): number {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const l2 = dx * dx + dy * dy;
  const t = l2 ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / l2)) : 0;
  return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy);
}

function nearRings(x: number, y: number, polys: Position[][][], d: number): boolean {
  for (const p of polys)
    for (const ring of p)
      for (let i = 1; i < ring.length; i++) {
        const a = ring[i - 1];
        const b = ring[i];
        if (Math.min(a[0], b[0]) - d > x || Math.max(a[0], b[0]) + d < x) continue;
        if (Math.min(a[1], b[1]) - d > y || Math.max(a[1], b[1]) + d < y) continue;
        if (segDist(x, y, a, b) <= d) return true;
      }
  return false;
}

/** Douglas–Peucker on planar points; returns kept indices. */
function douglasPeucker(pts: Pt[], tol: number): number[] {
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack: [number, number][] = [[0, pts.length - 1]];
  while (stack.length) {
    const [i, j] = stack.pop()!;
    let best = -1;
    let bestD = tol;
    for (let k = i + 1; k < j; k++) {
      const d = segDist(pts[k][0], pts[k][1], pts[i], pts[j]);
      if (d > bestD) {
        bestD = d;
        best = k;
      }
    }
    if (best >= 0) {
      keep[best] = 1;
      stack.push([i, best], [best, j]);
    }
  }
  return [...keep.keys()].filter((k) => keep[k]);
}

/**
 * Douglas–Peucker with the tolerance chosen so the river keeps at most RIVER_MAX_POINTS
 * (and no detail finer than RIVER_MIN_TOLERANCE), but at least RIVER_MIN_POINTS when it has them.
 */
function simplifyRiver(pts: Pt[], maxPoints = RIVER_MAX_POINTS): number[] {
  if (pts.length <= RIVER_MIN_POINTS) return pts.map((_, i) => i);
  // count(tol) decreases with tol: bisect for the smallest tol with count ≤ max, …
  const bisect = (ok: (n: number) => boolean, lo: number, hi: number, wantSmall: boolean) => {
    for (let i = 0; i < 40; i++) {
      const mid = (lo + hi) / 2;
      const good = ok(douglasPeucker(pts, mid).length);
      if (wantSmall === good) hi = mid;
      else lo = mid;
    }
    return wantSmall ? hi : lo;
  };
  let tol = Math.max(RIVER_MIN_TOLERANCE, bisect((n) => n <= maxPoints, 0, 50, true));
  // … then back off to the largest tol that still keeps the minimum.
  if (douglasPeucker(pts, tol).length < RIVER_MIN_POINTS) tol = bisect((n) => n >= RIVER_MIN_POINTS, 0, tol, false);
  return douglasPeucker(pts, tol);
}

const round = (n: number, d: number) => Math.round(n * 10 ** d) / 10 ** d;

/** Compact relative SVG path from rings in SVG units, coordinates in hundredths. */
function ringsToPath(rings: Pt[][]): string {
  const num = (h: number) => {
    const s = (h / 100).toFixed(2).replace(/\.?0+$/, '');
    return s.replace(/^(-?)0\./, '$1.');
  };
  const pair = (a: number, b: number) => {
    const sb = num(b);
    return num(a) + (sb.startsWith('-') ? '' : ',') + sb;
  };
  let d = '';
  let cx = 0;
  let cy = 0;
  for (const ring of rings) {
    const hs = ring.map(([x, y]) => [Math.round(x * 100), Math.round(y * 100)] as Pt);
    const pts = hs.filter((p, i) => i === 0 || p[0] !== hs[i - 1][0] || p[1] !== hs[i - 1][1]);
    if (pts.length > 1 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]) pts.pop();
    if (pts.length < 3) continue;
    d += 'm' + pair(pts[0][0] - cx, pts[0][1] - cy);
    for (let i = 1; i < pts.length; i++) {
      const s = pair(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      d += i === 1 || !s.startsWith('-') ? (i === 1 ? 'l' : ' ') + s : s;
    }
    d += 'z';
    [cx, cy] = pts[0];
  }
  return d.replace(/^m/, 'M');
}

/** Parses the paths written by ringsToPath back into absolute rings (for the self-check). */
function pathToRings(d: string): Pt[][] {
  const rings: Pt[][] = [];
  const tokens = d.match(/[MmLlZz]|-?(?:\d+\.?\d*|\.\d+)/g) ?? [];
  let cmd = '';
  let cx = 0;
  let cy = 0;
  let ring: Pt[] = [];
  for (let i = 0; i < tokens.length; ) {
    const t = tokens[i];
    if (/[A-Za-z]/.test(t)) {
      cmd = t;
      i++;
      if (cmd === 'z' || cmd === 'Z') {
        if (ring.length) [cx, cy] = ring[0];
        rings.push(ring);
        ring = [];
      }
      continue;
    }
    const x = Number(tokens[i]);
    const y = Number(tokens[i + 1]);
    i += 2;
    if (cmd === 'M') [cx, cy] = [x, y];
    else [cx, cy] = [cx + x, cy + y];
    ring.push([cx, cy]);
    if (cmd === 'M' || cmd === 'm') cmd = cmd === 'M' ? 'L' : 'l';
  }
  return rings;
}

// ---------- rivers ----------

function chainLines(lines: Position[][]): Position[][] {
  const chains = lines.map((l) => l.slice());
  const close = (a: Position, b: Position) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.01;
  let merged = true;
  while (merged) {
    merged = false;
    outer: for (let i = 0; i < chains.length; i++)
      for (let j = 0; j < chains.length; j++) {
        if (i === j) continue;
        const a = chains[i];
        const b = chains[j];
        let joined: Position[] | null = null;
        if (close(a[a.length - 1], b[0])) joined = [...a, ...b.slice(1)];
        else if (close(a[a.length - 1], b[b.length - 1])) joined = [...a, ...b.slice(0, -1).reverse()];
        else if (close(a[0], b[0])) joined = [...a.slice().reverse(), ...b.slice(1)];
        if (joined) {
          chains[i] = joined;
          chains.splice(j, 1);
          merged = true;
          break outer;
        }
      }
  }
  return chains;
}

const lineLength = (l: Position[]) => l.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0);

function nearestIndex(line: Position[], [lat, lon]: LatLon): number {
  let best = 0;
  let bestD = Infinity;
  line.forEach((p, i) => {
    const d = Math.hypot(p[0] - lon, p[1] - lat);
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  });
  return best;
}

// ---------- main ----------

async function main() {
  const countryId = process.argv[2];
  const cfg = countryId ? COUNTRIES[countryId] : undefined;
  if (!countryId || !cfg) {
    console.error(`Usage: npm run build:outline -- <country>   (known: ${Object.keys(COUNTRIES).join(', ')})`);
    process.exit(1);
  }
  const outDir = join(ROOT, 'trainer-app', 'src', 'data', countryId);
  mkdirSync(outDir, { recursive: true });

  // Admin-1 units
  const src = cfg.unitSource;
  const admin1 = src ? await loadCached(src.url, src.file, src.zipEntry) : await loadNE(`admin_1_states_provinces${cfg.cutLakes ? '_lakes' : ''}`);
  const raw = admin1.features
    .filter((f) => src || f.properties?.adm0_a3 === cfg.adm0)
    .map((f) => {
      const p = f.properties as Record<string, string>;
      const neName = String(p[src?.nameProp ?? 'name']).trim();
      const iso = String(p[src?.isoProp ?? 'iso_3166_2']).trim();
      const id = cfg.idOverrides?.[neName] ?? iso.replace(cfg.isoPrefix, '');
      const name = cfg.nameOverrides?.[neName] ?? neName;
      const polys = polygonsOf(f.geometry).filter(
        (pl) => cfg.dropEastOf === undefined || pl[0].some(([lon]) => lon <= cfg.dropEastOf!),
      );
      return { id, name, polys };
    })
    .filter((u) => !cfg.excludeUnits?.includes(u.id));
  // A source may publish an island group apart under its unit's code: one unit per id.
  const byId = new Map<string, { id: string; name: string; polys: Position[][][] }>();
  for (const u of raw) {
    const prev = byId.get(u.id);
    if (prev) prev.polys.push(...u.polys);
    else byId.set(u.id, { ...u, polys: [...u.polys] });
  }
  const units = (src ? [...byId.values()] : raw).sort((a, b) => a.name.localeCompare(b.name, 'es'));
  if (units.length !== cfg.expectedUnits) throw new Error(`Expected ${cfg.expectedUnits} units, got ${units.length}`);
  const ids = new Set(units.map((u) => u.id));
  if (ids.size !== units.length) throw new Error(`Duplicate ids: ${units.map((u) => u.id).join(',')}`);

  // Projection: refLat = mid latitude of the bbox; affine fits the longer side to MAP_SIZE.
  let minLat = Infinity;
  let maxLat = -Infinity;
  for (const u of units) for (const p of u.polys) for (const [, lat] of p[0]) [minLat, maxLat] = [Math.min(minLat, lat), Math.max(maxLat, lat)];
  const refLat = round((minLat + maxLat) / 2, 1);
  // mercatorPlane's y is Mercator (stretched by sec(lat)) but its x is already scaled by
  // cos(refLat); undo that so the map is conformal and keeps the country's true shape
  // (it matters away from the equator: Germany would be squashed to 63% of its width).
  const kx = 1 / Math.cos((refLat * Math.PI) / 180);
  const plane = (lat: number, lon: number): Pt => {
    const [px, py] = mercatorPlane(lat, lon, refLat);
    return [px * kx, py];
  };
  let x0 = Infinity;
  let x1 = -Infinity;
  let y0 = Infinity;
  let y1 = -Infinity;
  for (const u of units)
    for (const p of u.polys)
      for (const [lon, lat] of p[0]) {
        const [px, py] = plane(lat, lon);
        [x0, x1, y0, y1] = [Math.min(x0, px), Math.max(x1, px), Math.min(y0, py), Math.max(y1, py)];
      }
  const s = round(MAP_SIZE / Math.max(x1 - x0, y1 - y0), 6);
  const c = round(PADDING - s * x0, 4);
  const f = round(PADDING + s * y1, 4);
  const W = Math.ceil(s * (x1 - x0) + 2 * PADDING);
  const H = Math.ceil(s * (y1 - y0) + 2 * PADDING);
  const project = (lat: number, lon: number): Pt => {
    const [px, py] = plane(lat, lon);
    return [s * px + c, -s * py + f];
  };

  // Shared topology in SVG units (y down), simplified with planar triangle areas.
  const projected: FeatureCollection<Polygon | MultiPolygon, { id: string }> = {
    type: 'FeatureCollection',
    features: units.map((u) => ({
      type: 'Feature',
      properties: { id: u.id },
      geometry: { type: 'MultiPolygon', coordinates: u.polys.map((p) => p.map((r) => r.map(([lon, lat]) => project(lat, lon)))) },
    })),
  };
  type UnitsTopology = Topology<{ units: GeometryCollection<{ id: string }> }>;
  const topo = simplify(presimplify(topology({ units: projected }) as UnitsTopology), cfg.minTriangleArea ?? MIN_TRIANGLE_AREA);
  const simplified = feature(topo, topo.objects.units);

  // Output units: merged groups dissolved on the topology, the rest as they are.
  const merged = new Set(Object.values(cfg.merge ?? {}).flatMap((m) => m.from));
  const outUnits: { id: string; name: string; geometry: Geometry | null }[] = units
    .filter((u) => !merged.has(u.id))
    .map((u) => ({
      id: u.id,
      name: u.name,
      geometry: simplified.features.find((g: Feature<Geometry, { id: string }>) => g.properties.id === u.id)?.geometry ?? null,
    }));
  for (const [id, m] of Object.entries(cfg.merge ?? {})) {
    const geoms = topo.objects.units.geometries.filter((g) => m.from.includes((g.properties as { id?: string } | undefined)?.id ?? ''));
    if (geoms.length !== m.from.length) throw new Error(`Merge ${id}: found ${geoms.length} of ${m.from.join(', ')}`);
    outUnits.push({ id, name: m.name, geometry: merge(topo, geoms as Parameters<typeof merge>[1]) });
  }
  outUnits.sort((a, b) => a.name.localeCompare(b.name, 'es'));

  const locations = outUnits.map((u) => {
    let polys = polygonsOf(u.geometry).filter((p) => p[0].length >= 4);
    const areas = polys.map((p) => Math.abs(signedArea(p[0])));
    const largest = areas.indexOf(Math.max(...areas));
    const keepSmall = cfg.keepSmallIslands?.includes(u.id) ?? false;
    polys = polys.filter((_, i) => keepSmall || i === largest || areas[i] >= MIN_RING_AREA);
    // Exterior rings one way, holes the other, so nonzero fill renders holes.
    const rings: Pt[][] = [];
    for (const p of polys) {
      p.forEach((r, k) => {
        if (k > 0 && (r.length < 4 || Math.abs(signedArea(r)) < MIN_RING_AREA)) return;
        const ccw = signedArea(r) > 0;
        const ring = r.map((q) => [q[0], q[1]] as Pt);
        rings.push((k === 0) === ccw ? ring : ring.reverse());
      });
    }
    return { id: u.id, name: u.name, path: ringsToPath(rings) };
  });

  const outline = {
    viewBox: `0 0 ${W} ${H}`,
    locations,
    affine: [
      [round(s * kx, 6), 0, c],
      [0, -s, f],
    ],
    refLat,
    source: cfg.unitSource?.credit ?? SOURCE,
  };
  const outlineFile = join(outDir, 'outline.json');
  writeFileSync(outlineFile, JSON.stringify(outline) + '\n');
  console.log(`outline.json: ${locations.length} units, ${(JSON.stringify(outline).length / 1024).toFixed(1)} KB`);
  console.log(`  refLat ${refLat}, viewBox ${outline.viewBox}, affine ${JSON.stringify(outline.affine)}`);

  // Self-check: known points fall inside the right simplified unit.
  const ringsById = new Map(locations.map((l) => [l.id, pathToRings(l.path)]));
  let failures = 0;
  for (const chk of cfg.checks) {
    const [x, y] = project(chk.lat, chk.lon);
    const hits = [...ringsById].filter(([, rings]) => {
      let n = 0;
      for (const r of rings) if (pointInRing(x, y, r)) n++;
      return n % 2 === 1;
    });
    const got = hits.map(([id]) => id).join(',') || 'none';
    const ok = got === chk.id;
    if (!ok) failures++;
    console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${chk.name} (${x.toFixed(1)}, ${y.toFixed(1)}) in ${got}, expected ${chk.id}`);
  }

  // Rivers
  const admin0 = await loadNE('admin_0_countries');
  const countryPolys = polygonsOf(admin0.features.find((ft) => ft.properties?.ADM0_A3 === cfg.adm0)?.geometry ?? null);
  const inCountry = (p: Position) =>
    pointInPolygons(p[0], p[1], countryPolys) || nearRings(p[0], p[1], countryPolys, RIVER_BUFFER_DEG);
  const riverLayers = ['rivers_lake_centerlines', ...(cfg.extraRiverLayers ?? [])];
  const riversNE = (await Promise.all(riverLayers.map((l) => loadNE(l)))).flatMap((fc) => fc.features);
  const courses: Record<string, LatLon[]> = {};
  for (const spec of cfg.rivers) {
    const names = ([] as string[]).concat(spec.ne);
    const lines: Position[][] = [];
    for (const ft of riversNE) {
      const p = ft.properties ?? {};
      if (![p.name, p.name_en, p.name_alt].some((n) => names.includes(n as string))) continue;
      if (ft.geometry.type === 'LineString') lines.push(ft.geometry.coordinates);
      else if (ft.geometry.type === 'MultiLineString') lines.push(...ft.geometry.coordinates);
    }
    if (!lines.length) {
      console.log(`  river ${spec.key}: not found in Natural Earth (${names.join(', ')})`);
      continue;
    }
    // Namesakes abroad (Serbia's Morava) lose to a chain that touches the country.
    const { chainNear, minLineDeg = 0 } = spec;
    const chains = chainLines(lines.filter((l) => lineLength(l) >= minLineDeg)).sort((a, b) => lineLength(b) - lineLength(a));
    let line = chains.find((c) => c.some(inCountry)) ?? chains[0];
    if (chainNear) {
      const d = (c: Position[]) => Math.min(...c.map((q) => Math.hypot(q[0] - chainNear[1], q[1] - chainNear[0])));
      line = chains.reduce((a, b) => (d(b) < d(a) ? b : a));
    }
    const dEnd = (q: Position) => Math.hypot(q[0] - spec.mouth[1], q[1] - spec.mouth[0]);
    if (dEnd(line[0]) < dEnd(line[line.length - 1])) line = line.slice().reverse();
    if (spec.from) line = line.slice(nearestIndex(line, spec.from));
    if (spec.to) line = line.slice(0, nearestIndex(line, spec.to) + 1);
    // Longest run inside the country (plus buffer)
    let best: Position[] = [];
    let run: Position[] = [];
    for (const q of [...line, null]) {
      if (q && inCountry(q)) run.push(q);
      else {
        if (lineLength(run) > lineLength(best)) best = run;
        run = [];
      }
    }
    if (best.length < 2) {
      console.log(`  river ${spec.key}: no stretch inside the country`);
      continue;
    }
    const pts = best.map(([lon, lat]) => project(lat, lon));
    const keep = simplifyRiver(pts, spec.maxPoints);
    courses[spec.key] = keep.map((i) => [round(best[i][1], 3), round(best[i][0], 3)]);
    console.log(`  river ${spec.key}: ${best.length} → ${keep.length} points`);
  }
  for (const m of cfg.missingRivers ?? []) console.log(`  river ${m}: missing in Natural Earth 1:10m`);
  writeFileSync(join(outDir, 'riverCourses.json'), JSON.stringify(courses, null, 0).replace(/\],"/g, '],\n"') + '\n');
  console.log(`riverCourses.json: ${Object.keys(courses).length} rivers`);
  if (failures) {
    console.error(`${failures} check point(s) fell outside their expected unit`);
    process.exit(1);
  }
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
