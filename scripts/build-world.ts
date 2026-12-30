/*
 * Builds the home page's world map: every country of Natural Earth 1:110m admin-0 (public
 * domain) in the Equal Earth projection, with the trainer's countries kept apart so the page
 * can light them up and link them.
 *
 *   npm run build:world
 *
 * Writes `trainer-app/src/data/world.json`: a viewBox cropped to 84° N – 57° S (Antarctica
 * drops out), the sphere's outline (the sea), one path for all other land, and for each
 * registry country its path and a pin point (Natural Earth's label point). A country's
 * overseas parts can be dropped with `KEEP` (France keeps only its metropolitan part, the
 * one the trainer covers). Run it again after adding a country to `ISO_A3`.
 */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import type { Position } from 'geojson';
import { ISO_A3 } from './lib/countryIso';
import { douglasPeucker, loadNE, polygonsOf, ROOT } from './lib/naturalEarth';

/** Frame width in units. */
const W = 1000;
const NORTH = 84;
const SOUTH = -57;
/** Douglas–Peucker tolerance in units. */
const TOLERANCE = 0.45;
/** Rings smaller than this many square units are dropped (specks), unless a trainer country's. */
const MIN_AREA = 0.6;

/** Parts of a country to keep, as a lon/lat box; others drop out. */
const KEEP: Record<string, { lon: [number, number]; lat: [number, number] }> = {
  france: { lon: [-6, 10], lat: [41, 52] },
};

// Equal Earth (Šavrič, Patterson, Jenny 2018).
const A1 = 1.340264;
const A2 = -0.081106;
const A3 = 0.000893;
const A4 = 0.003796;
const M = Math.sqrt(3) / 2;
function equalEarth(lonDeg: number, latDeg: number): [number, number] {
  const lon = (lonDeg * Math.PI) / 180;
  const th = Math.asin(M * Math.sin((latDeg * Math.PI) / 180));
  const t2 = th * th;
  const t6 = t2 * t2 * t2;
  const x = (2 * Math.sqrt(3) * lon * Math.cos(th)) / (3 * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2)));
  const y = th * (A1 + A2 * t2 + t6 * (A3 + A4 * t2));
  return [x, y];
}
const XMAX = equalEarth(180, 0)[0];
const SCALE = W / (2 * XMAX);
const TOP = equalEarth(0, NORTH)[1];
const H = Math.round((TOP - equalEarth(0, SOUTH)[1]) * SCALE);
const project = ([lon, lat]: Position): Position => {
  const [x, y] = equalEarth(lon, lat);
  return [W / 2 + x * SCALE, (TOP - y) * SCALE];
};

const r1 = (v: number) => Math.round(v * 10) / 10;
const area = (ring: Position[]) =>
  Math.abs(ring.reduce((s, p, i) => s + p[0] * ring[(i + 1) % ring.length][1] - ring[(i + 1) % ring.length][0] * p[1], 0)) / 2;

function ringPath(open: Position[], minArea: number): string {
  if (open.length < 3 || area(open) < minArea) return '';
  const kept = douglasPeucker([...open, open[0]], TOLERANCE).map((i) => open[i % open.length]);
  const pts = kept
    .map(([x, y]) => [r1(x), r1(y)])
    .filter((p, i, a) => i === 0 || p[0] !== a[i - 1][0] || p[1] !== a[i - 1][1]);
  if (pts.length > 1 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]) pts.pop();
  if (pts.length < 3) return '';
  return 'M' + pts.map(([x, y], i) => (i === 1 ? `L${x} ${y}` : `${x} ${y}`)).join(' ') + 'Z';
}

function pathOf(polys: Position[][][], minArea: number): string {
  let d = '';
  for (const poly of polys) for (const ring of poly) d += ringPath(ring.slice(0, -1).map(project), minArea);
  return d;
}

/** The outline of the whole projected sphere: both edge meridians. */
function spherePath(): string {
  const pts: Position[] = [];
  for (let lat = -90; lat <= 90; lat += 2) pts.push(project([180, lat]));
  for (let lat = 90; lat >= -90; lat -= 2) pts.push(project([-180, lat]));
  return 'M' + pts.map(([x, y], i) => (i === 1 ? `L${r1(x)} ${r1(y)}` : `${r1(x)} ${r1(y)}`)).join(' ') + 'Z';
}

const world = await loadNE('110m', 'admin_0_countries');
const isoOf = (props: Record<string, unknown> | null) => String(props?.ISO_A3 === '-99' ? props?.ADM0_A3 : props?.ISO_A3);
const ours = new Map(Object.entries(ISO_A3).map(([id, iso]) => [iso, id]));

/** Each trainer country's English name as Natural Earth has it, except where the trainer uses the short form. */
const ENGLISH_NAMES: Record<string, string> = { czechia: 'Czechia', usa: 'United States' };
const ENGLISH: Record<string, string> = {};
const countries: Record<string, { d: string; x: number; y: number; lat: number; lon: number }> = {};
for (const [id, iso] of Object.entries(ISO_A3)) {
  const own = world.features.filter((f) => isoOf(f.properties) === iso);
  if (!own.length) throw new Error(`${id}: ${iso} not in Natural Earth admin-0`);
  const keep = KEEP[id];
  const polys = own
    .flatMap((f) => polygonsOf(f.geometry))
    .filter((p) => !keep || p[0].some(([lon, lat]) => lon >= keep.lon[0] && lon <= keep.lon[1] && lat >= keep.lat[0] && lat <= keep.lat[1]));
  const props = own[0].properties ?? {};
  ENGLISH[id] = ENGLISH_NAMES[id] ?? String(props.NAME_EN ?? props.NAME);
  const [x, y] = project([Number(props.LABEL_X), Number(props.LABEL_Y)]);
  countries[id] = { d: pathOf(polys, 0), x: r1(x), y: r1(y), lat: r1(Number(props.LABEL_Y)), lon: r1(Number(props.LABEL_X)) };
}
const others = world.features.filter((f) => !ours.has(isoOf(f.properties)) && isoOf(f.properties) !== 'ATA');

const out = {
  source: 'Natural Earth ne_110m_admin_0_countries (public domain), Equal Earth projection',
  viewBox: `0 0 ${W} ${H}`,
  sphere: spherePath(),
  land: pathOf(
    others.flatMap((f) => polygonsOf(f.geometry)),
    MIN_AREA,
  ),
  countries: Object.fromEntries(Object.entries(countries).map(([id, c]) => [id, { d: c.d, x: c.x, y: c.y }])),
};
const json = JSON.stringify(out, null, 1) + '\n';
writeFileSync(join(ROOT, 'trainer-app', 'src', 'data', 'world.json'), json);

// The world page's outline (data/world/outline.json): same frame; trainer countries are the units.
const outline = {
  source: out.source,
  viewBox: out.viewBox,
  background: out.land,
  locations: Object.entries(countries).map(([id, c]) => ({ id: ISO_A3[id], name: ENGLISH[id], path: c.d })),
  units: Object.entries(countries).map(([id, c]) => ({ code: ISO_A3[id], name: ENGLISH[id], lat: c.lat, lon: c.lon })),
  pins: Object.fromEntries(Object.entries(countries).map(([id, c]) => [ISO_A3[id], [c.x, c.y]])),
};
writeFileSync(join(ROOT, 'trainer-app', 'src', 'data', 'world', 'outline.json'), JSON.stringify(outline, null, 1) + '\n');
console.log(`world.json: ${(json.length / 1024).toFixed(1)} KB, ${(gzipSync(json).length / 1024).toFixed(1)} KB gzip`);
