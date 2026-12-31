/**
 * How well place-name patterns keep to their areas (docs/specs/name-patterns.md):
 *
 *   npm run names:count -- <country>                    the patterns of its placeNames.json
 *   npm run names:count -- <country> "Ci-" JB,BT        try one: label, unit codes
 *   npm run names:count -- <country> --find             name beginnings that cluster, unlisted ones too
 *   … --strip Ban                                       ignore a generic first word (Thai "Ban …")
 *
 * Places are GeoNames populated places (CC BY 4.0), cached in .cache/geonames/, put in units by the
 * trainer's own outline. Accents are ignored. It cannot tell how often a name stands on a covered road.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { mercatorPlane } from '../trainer-app/src/services/geo/projection';
import type { Department, NamePattern } from '../trainer-app/src/types/geo';
import { ISO_A2 } from './lib/countryIso';
import { countNames, fold, labelMatcher, pathRings } from './lib/nameCount';
import { pointInRing, ROOT } from './lib/naturalEarth';

interface Outline {
  affine: number[][];
  refLat: number;
  locations: { id: string; path: string }[];
}
interface Place {
  name: string;
  unit: string;
  town: boolean;
}

async function geonames(iso: string): Promise<string> {
  const dir = join(ROOT, '.cache', 'geonames');
  const file = join(dir, `${iso}.txt`);
  if (!existsSync(file)) {
    const url = `https://download.geonames.org/export/dump/${iso}.zip`;
    console.log(`Downloading ${url}`);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
    mkdirSync(dir, { recursive: true });
    const zip = join(dir, `${iso}.zip`);
    writeFileSync(zip, Buffer.from(await res.arrayBuffer()));
    writeFileSync(file, execFileSync('unzip', ['-p', zip, `${iso}.txt`], { maxBuffer: 2 ** 30 }));
  }
  return readFileSync(file, 'utf8');
}

/** Populated places in a unit; former places and sections of towns are left out, near duplicates dropped. */
function placesOf(dump: string, outline: Outline, strip: string | undefined): Place[] {
  const [[a, b, c], [d, e, f]] = outline.affine;
  const units = outline.locations.flatMap(({ id, path }) => {
    const rings = pathRings(path);
    const xs = rings.flatMap((r) => r.map((p) => p[0]));
    const ys = rings.flatMap((r) => r.map((p) => p[1]));
    const range = (v: number[]) => v.reduce(([lo, hi], n) => [Math.min(lo, n), Math.max(hi, n)], [Infinity, -Infinity]);
    return [{ id, rings, x: range(xs), y: range(ys) }];
  });
  const seen = new Set<string>();
  const out: Place[] = [];
  for (const line of dump.split('\n')) {
    const r = line.split('\t');
    if (r[6] !== 'P' || ['PPLH', 'PPLQ', 'PPLW', 'PPLX'].includes(r[7])) continue;
    const [lat, lon] = [Number(r[4]), Number(r[5])];
    const key = `${r[1]}|${lat.toFixed(2)}|${lon.toFixed(2)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const [mx, my] = mercatorPlane(lat, lon, outline.refLat);
    const [x, y] = [a * mx + b * my + c, d * mx + e * my + f];
    const unit = units.find(
      (u) =>
        x >= u.x[0] && x <= u.x[1] && y >= u.y[0] && y <= u.y[1] &&
        u.rings.filter((ring) => pointInRing(x, y, ring)).length % 2 === 1,
    );
    if (!unit) continue;
    const name = strip && r[1].startsWith(strip + ' ') ? r[1].slice(strip.length + 1) : r[1];
    out.push({ name, unit: unit.id, town: Number(r[14]) >= 1000 || r[7].startsWith('PPLA') });
  }
  return out;
}

function report(places: Place[], names: Map<string, string>, label: string, area: string[]) {
  const matches = labelMatcher(label);
  const n = countNames(places, matches, area);
  const share = n.total ? Math.round((100 * n.inside) / n.total) : 0;
  // The rule: 80 % inside and 10 times the outside rate; 70 % needs a reason in RESEARCH.md.
  const ratio = n.rateOut ? n.rateIn / n.rateOut : Infinity;
  const verdict = ratio < 10 || share < 70 ? 'FAILS' : share < 80 ? 'needs a reason' : 'ok';
  const towns = places.filter((p) => p.town && matches(p.name));
  const inTowns = towns.filter((p) => area.includes(p.unit)).length;
  console.log(
    `${label}  [${area.map((u) => names.get(u) ?? u).join(', ')}]\n` +
      `  ${verdict}: ${share} % of ${n.total} inside; ${n.rateIn.toFixed(0)} per 1,000 places there, ` +
      `${n.rateOut.toFixed(1)} elsewhere; towns ${inTowns} in, ${towns.length - inTowns} out\n` +
      `  most outside: ${n.outside.slice(0, 4).map((o) => `${names.get(o.unit)} ${o.count} (${o.rate.toFixed(0)} per 1,000)`).join(', ') || 'none'}`,
  );
}

/** Beginnings of 2–5 letters and first words whose names gather in at most eight units. */
function find(places: Place[], names: Map<string, string>) {
  const all = new Map<string, number>();
  const hits = new Map<string, Map<string, number>>();
  for (const p of places) {
    all.set(p.unit, (all.get(p.unit) ?? 0) + 1);
    const n = fold(p.name);
    const keys = new Set([2, 3, 4, 5].filter((k) => n.length > k).map((k) => n.slice(0, k)));
    if (n.includes(' ')) keys.add(n.split(' ')[0] + ' …');
    for (const k of keys) {
      const h = hits.get(k) ?? new Map<string, number>();
      hits.set(k, h.set(p.unit, (h.get(p.unit) ?? 0) + 1));
    }
  }
  const rows = [...hits].flatMap(([key, h]) => {
    const total = [...h.values()].reduce((s, n) => s + n, 0);
    if (total < Math.max(20, places.length * 0.0012)) return [];
    const area = [...h].filter(([u, n]) => n >= 4 && n / all.get(u)! >= (2.5 * total) / places.length).map(([u]) => u);
    const inside = area.reduce((s, u) => s + h.get(u)!, 0);
    if (!area.length || area.length > 8 || inside / total < 0.6) return [];
    const rate = (1000 * inside) / area.reduce((s, u) => s + all.get(u)!, 0);
    return [{ key, total, share: inside / total, rate, area }];
  });
  rows.sort((p, q) => q.rate * q.share - p.rate * p.share);
  for (const r of rows.slice(0, 60))
    console.log(
      `${r.key.padEnd(12)} ${String(r.total).padStart(6)}  ${Math.round(100 * r.share)} % inside, ${r.rate.toFixed(0)} per 1,000  ` +
        r.area.map((u) => `${names.get(u)} (${u})`).join(', '),
    );
}

async function main() {
  const args = process.argv.slice(2);
  const s = args.indexOf('--strip');
  const strip = s >= 0 ? args.splice(s, 2)[1] : undefined;
  const wantsFind = args.includes('--find');
  const [id, label, codes] = args.filter((a) => a !== '--find');
  const iso = ISO_A2[id ?? ''];
  if (!iso || (label && !codes)) {
    console.error('Usage: npm run names:count -- <country> [--find | "<label>" <code,code…>] [--strip <word>]');
    process.exit(1);
  }
  const dir = join(ROOT, 'trainer-app', 'src', 'data', id);
  const json = <T>(file: string) => JSON.parse(readFileSync(join(dir, file), 'utf8')) as T;
  const names = new Map(json<Department[]>('departments.json').map((d) => [d.code, d.name]));
  const unknown = codes?.split(',').filter((c) => !names.has(c)) ?? [];
  if (unknown.length) {
    console.error(`Unknown units: ${unknown.join(', ')}. Known: ${[...names].map(([c, n]) => `${c} ${n}`).join(', ')}`);
    process.exit(1);
  }
  const places = placesOf(await geonames(iso), json<Outline>('outline.json'), strip);
  console.log(`${places.length} places in ${names.size} units\n`);
  if (wantsFind) find(places, names);
  else if (label) report(places, names, label, codes.split(','));
  else if (!existsSync(join(dir, 'placeNames.json'))) console.log(`${id} has no placeNames.json: give a label and codes, or --find`);
  else for (const p of json<NamePattern[]>('placeNames.json')) report(places, names, p.label, p.codes);
}

await main();
