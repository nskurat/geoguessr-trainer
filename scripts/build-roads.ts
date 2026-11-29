/**
 * Builds a country's road courses from OpenStreetMap route relations and cross-checks them,
 * and our own road list, against Natural Earth.
 *
 * Usage:
 *   npm run build:roads -- <country> [--refresh] [--input <overpass.json>]
 *
 * Input: trainer-app/src/data/<country>/roads.json (our data: ids, network, ref, termini,
 * towns) and the country's entry in COUNTRIES below (OSM network tags, Overpass area, tolerance).
 *
 * Steps (docs/specs/roads.md §4 "Extract and simplification pipeline"):
 * 1. Extract: one Overpass query per network,
 *      relation[type=route][route=road][network=<tag>](area)->.r; (.r; .r >>;)->.all; rel.all; out geom;
 *      way(r.all)[highway~"^(motorway|trunk)$"]; out ids;
 *    (the route relations, plus the network's `extraRoots` if any, and every relation below
 *    them; then the ids of their motorway and trunk ways), cached as
 *    .cache/osm/osm-<country>-<network>-<YYYY-MM-DD>.json (git-ignored). The newest
 *    cache file is reused; --refresh queries again. If no Overpass endpoint answers, the
 *    fallback is a Geofabrik extract filtered with osmium (printed by the script) and
 *    converted to Overpass JSON, passed with --input.
 * 2. Assemble: per road, the `type=route` relations whose `ref` matches and the child
 *    relations below them (TMC segments; not `junction` relations, which hold ramps). Way
 *    members of role "", "forward" and "backward" count when they are motorway or trunk ways
 *    (the `out ids` list): not ramps, construction, proposed or parallel primary roads.
 *    Germany's Autobahn relations list both carriageways, mostly without roles, so ways
 *    are joined end to start where they share a node (the drawn direction is the traffic
 *    direction, so each carriageway stays its own chain), clipped to the Natural Earth
 *    national outline with a 5 km buffer, and one carriageway is kept: the longest chains
 *    first, then only what lies farther than 1 km from them (a gap in the first); short pieces
 *    lying wholly beside the rest are dropped.
 *    The result runs from the `from` town to the `to` town.
 * 3. Simplify: Douglas–Peucker in projected km (tolerance per class), parts under 2 km
 *    dropped, coordinates rounded to 3 decimals.
 * 4. Write trainer-app/src/data/<country>/roads.osm.json with `osm` provenance (relations,
 *    ref) and the course, nothing else (ODbL, never merged with roads.json; see
 *    docs/licensing.md "OpenStreetMap road data (ODbL)").
 * 5. Report: per road, the sourced length against OSM and Natural Earth lengths, the
 *    distance of each listed town from the Natural Earth line with the same number, gaps
 *    over 5 km, ref mismatches, roads without a relation, and the raw and gzip size of the
 *    course file against the budget. Written to stdout and .cache/osm/report-<country>.md.
 *    Several numbers: a relation's `ref` may be a ";" list ("A 1;A 3") and `int_ref` holds
 *    E-routes. A relation belongs to each road whose primary ref is in its `ref`; it is a
 *    mismatch only when no number is a road's primary ref or known altRef. The other numbers
 *    are reported as suggested altRefs and never written into roads.json.
 *
 * Without OSM (no endpoint and no cache) the Natural Earth part of the report is still
 * printed, nothing is written to data/, and the script exits with code 2.
 * It never writes outside data/<country>/ and .cache/.
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import type { Position } from 'geojson';
import { normalizeRef as normRef, refMatchesRoad, splitRefs } from '../trainer-app/src/services/country/roads';
import { RoadsFileSchema } from '../trainer-app/src/services/country/schema';
import type { RoadClass, RoadCourses, RoadEntry, RoadsFile } from '../trainer-app/src/types/geo';
import {
  ROOT,
  chainLines,
  distToLines,
  distToRings,
  douglasPeucker,
  kmPlane,
  lineLength,
  linesOf,
  loadNE,
  pointInPolygons,
  polygonsOf,
  round,
  segDist,
} from './lib/naturalEarth';

interface NetworkConfig {
  /** `RoadNetwork.id` in roads.json. */
  id: string;
  /** OSM `network=*` value of the route relations. */
  osmNetwork: string;
  /**
   * Route relations that lack the network tag but are still this network's roads: tagged
   * `tag=value` and with a `ref` that is `refPattern`. Germany's TMC road relations; a few
   * (A 46) are linked from no `network=BAB` relation and hold the road the network one lacks.
   */
  extraRoots?: { tag: string; value: string; refPattern: string };
  /** How Natural Earth writes the number: `A 7` → `A7` in `routeraw`. */
  neRef: (ref: string) => string;
}

interface CountryConfig {
  /** Natural Earth ADM0_A3 of the national outline used for clipping. */
  adm0: string;
  /** ISO 3166-1 alpha-2 code of the Overpass area. */
  iso: string;
  networks: NetworkConfig[];
  /** Douglas–Peucker tolerance in km per road class. */
  toleranceKm: Record<RoadClass, number>;
  /** gzip budget of the class 1–2 course file, in bytes. */
  budgetGzip: number;
}

const COUNTRIES: Record<string, CountryConfig> = {
  germany: {
    adm0: 'DEU',
    iso: 'DE',
    networks: [
      {
        id: 'A',
        osmNetwork: 'BAB',
        extraRoots: { tag: 'TMC:cid_58:tabcd_1:Class', value: 'Road', refPattern: 'A [0-9]+' },
        neRef: (ref) => ref.replace(/\s+/g, ''),
      },
    ],
    toleranceKm: { 1: 1, 2: 1, 3: 0.2 },
    budgetGzip: 15 * 1024,
  },
};

const OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter'];
/** Overpass answers 406 to requests without a descriptive User-Agent (OSM usage policy). */
const USER_AGENT = 'geoguessr-trainer-build-roads/1.0 (+https://github.com/nskurat/geoguessr-trainer)';
const OSM_CACHE = join(ROOT, '.cache', 'osm');
/** Clip buffer around the national outline, km. */
const CLIP_BUFFER_KM = 5;
/** Parts shorter than this are dropped, km. */
const MIN_PART_KM = 2;
/** A break between consecutive parts longer than this is reported as a gap, km. */
const GAP_KM = 5;
/** A listed town farther than this from the Natural Earth line is reported, km. */
const TOWN_NEAR_KM = 10;
/** Natural Earth line ends closer than ten times this are joined, km. */
const JOIN_KM = 0.05;
/** Way ends closer than this are the same node, km. */
const NODE_KM = 0.001;
/** Chains are simplified to this before the second carriageway is dropped, km. */
const PRE_KM = 0.1;
/** A point this close to a kept line lies on the same road (its other carriageway), km. */
const SAME_ROAD_KM = 1;
/** A kept piece shorter than STUB_KM that lies wholly within BESIDE_KM of the rest is a stray stretch of the other carriageway, km. */
const STUB_KM = 10;
const BESIDE_KM = 2.5;
/** A single line whose ends are this close is a ring road, km. */
const RING_KM = 2;
/** Kept pieces whose ends are this close are one line, km. */
const PIECE_KM = 0.5;
/** A chain is compared with its own stretch only once that lies this far behind, km. */
const SELF_KM = 1;
/** Way member roles that belong to the carriageways: not ramps (`link`) or unbuilt stretches. */
const WAY_ROLES = new Set(['', 'forward', 'backward']);
/** Child relations followed: `junction` relations hold the ramps of an interchange. */
const CHILD_TYPES = new Set(['route', 'TMC', 'tmc']);

interface OverpassMember {
  type: string;
  ref: number;
  role: string;
  geometry?: { lat: number; lon: number }[];
}
interface OverpassRelation {
  type: 'relation';
  id: number;
  tags?: Record<string, string>;
  members?: OverpassMember[];
}
/** The ids of the member ways that are motorway or trunk (`out ids`). */
interface OverpassWay {
  type: 'way';
  id: number;
}
type OverpassData = { elements: (OverpassRelation | OverpassWay)[] };

function overpassQuery(iso: string, net: NetworkConfig): string {
  const roads = 'relation[type=route][route=road]';
  const x = net.extraRoots;
  const roots = [`${roads}[network="${net.osmNetwork}"](area.a);`];
  if (x) roots.push(`${roads}["${x.tag}"="${x.value}"][ref~"^${x.refPattern}$"](area.a);`);
  return `[out:json][timeout:300];area["ISO3166-1"="${iso}"][admin_level=2]->.a;(${roots.join('')})->.r;(.r;.r >>;)->.all;rel.all;out geom;way(r.all)[highway~"^(motorway|trunk)$"];out ids;`;
}

/** Whether a relation is one of the network's roads (not a child below one). */
function isRoot(rel: OverpassRelation, net: NetworkConfig): boolean {
  const t = rel.tags ?? {};
  if (t.type !== 'route' || t.route !== 'road') return false;
  const x = net.extraRoots;
  return t.network === net.osmNetwork || (!!x && t[x.tag] === x.value && new RegExp(`^${x.refPattern}$`).test(t.ref ?? ''));
}

/** The newest cached extract for a country and network, or the fresh Overpass answer. */
async function loadOsm(country: string, cfg: CountryConfig, net: NetworkConfig, refresh: boolean) {
  mkdirSync(OSM_CACHE, { recursive: true });
  const prefix = `osm-${country}-${net.id}-`;
  const cached = readdirSync(OSM_CACHE)
    .filter((f) => f.startsWith(prefix) && f.endsWith('.json'))
    .sort();
  if (!refresh && cached.length) {
    const file = cached[cached.length - 1];
    console.log(`OSM: using cache ${file}`);
    return { file, data: JSON.parse(readFileSync(join(OSM_CACHE, file), 'utf8')) as OverpassData };
  }
  const query = overpassQuery(cfg.iso, net);
  for (const url of OVERPASS) {
    try {
      console.log(`OSM: querying ${url}`);
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'User-Agent': USER_AGENT },
        body: new URLSearchParams({ data: query }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      const file = `${prefix}${new Date().toISOString().slice(0, 10)}.json`;
      writeFileSync(join(OSM_CACHE, file), text);
      return { file, data: JSON.parse(text) as OverpassData };
    } catch (err) {
      console.log(`OSM: ${url} failed (${(err as Error).message})`);
    }
  }
  return null;
}

function printFallback(country: string, cfg: CountryConfig, net: NetworkConfig) {
  console.log(
    [
      'No Overpass endpoint answered. Fallback (Geofabrik extract, same filter):',
      `  curl -O https://download.geofabrik.de/europe/${country}-latest.osm.pbf`,
      `  osmium tags-filter ${country}-latest.osm.pbf r/network=${net.osmNetwork}${net.extraRoots ? ` r/${net.extraRoots.tag}=${net.extraRoots.value}` : ''} -o routes.osm.pbf`,
      '  (the filter expressions of one command are OR-ed; this also keeps the child relations and all members)',
      '  convert routes.osm.pbf to Overpass JSON: an `elements` array containing',
      '    the relations with way members carrying their geometry (`out geom`), and',
      '    top-level `{"type":"way","id":<id>}` entries for their member ways tagged',
      '    `highway=motorway` or `highway=trunk` (`out ids`); exclude all other ways',
      `  npm run build:roads -- ${country} --input <file.json>`,
      `Overpass query used: ${overpassQuery(cfg.iso, net)}`,
    ].join('\n'),
  );
}

async function main() {
  const args = process.argv.slice(2);
  const inputIdx = args.indexOf('--input');
  const input = inputIdx >= 0 ? args[inputIdx + 1] : undefined;
  const country = args.find((a, i) => !a.startsWith('--') && (inputIdx < 0 || i !== inputIdx + 1));
  const refresh = args.includes('--refresh');
  const cfg = country ? COUNTRIES[country] : undefined;
  if (!country || !cfg) {
    console.error(`Usage: npm run build:roads -- <country> [--refresh] [--input <overpass.json>]   (known: ${Object.keys(COUNTRIES).join(', ')})`);
    process.exit(1);
  }
  const dataDir = join(ROOT, 'trainer-app', 'src', 'data', country);
  const parsed = RoadsFileSchema.safeParse(JSON.parse(readFileSync(join(dataDir, 'roads.json'), 'utf8')));
  if (!parsed.success) {
    console.error('roads.json does not match RoadsFileSchema; run npm run validate:data');
    process.exit(1);
  }
  const data = parsed.data as RoadsFile;
  const townById = new Map(data.towns.map((t) => [t.id, t]));

  // National outline and the km plane around its centre.
  const admin0 = await loadNE('10m', 'admin_0_countries');
  const nation = admin0.features.find((f) => f.properties?.ADM0_A3 === cfg.adm0);
  if (!nation) throw new Error(`No Natural Earth admin-0 feature ${cfg.adm0}`);
  const polys = polygonsOf(nation.geometry);
  const all = polys.flat(2);
  const lons = all.map((p) => p[0]);
  const lats = all.map((p) => p[1]);
  const plane = kmPlane((Math.min(...lats) + Math.max(...lats)) / 2, (Math.min(...lons) + Math.max(...lons)) / 2);
  const polysKm = polys.map((p) => p.map((ring) => ring.map(plane.toKm)));
  const inside = (pKm: Position) =>
    pointInPolygons(pKm[0], pKm[1], polysKm) || distToRings(pKm[0], pKm[1], polysKm) <= CLIP_BUFFER_KM;
  /** Splits a km line into the runs that lie inside the buffered outline. */
  const clip = (line: Position[]): Position[][] => {
    const parts: Position[][] = [];
    let cur: Position[] = [];
    for (const p of line) {
      if (inside(p)) cur.push(p);
      else if (cur.length) {
        parts.push(cur);
        cur = [];
      }
    }
    if (cur.length) parts.push(cur);
    return parts.filter((p) => p.length > 1);
  };
  const townKm = (id: string) => {
    const t = townById.get(id)!;
    return plane.toKm([t.lon, t.lat]);
  };

  // Natural Earth roads with the same number, inside the country.
  const neRoads = await loadNE('10m', 'roads');
  const neByRef = new Map<string, Position[][]>();
  for (const f of neRoads.features) {
    const tokens = String(f.properties?.routeraw ?? '').split(/[\s,;/]+/);
    for (const net of cfg.networks)
      for (const road of data.roads.filter((r) => r.network === net.id))
        if (tokens.includes(net.neRef(road.ref)))
          for (const l of linesOf(f.geometry)) {
            const km = l.map(plane.toKm);
            if (km.some(inside)) (neByRef.get(road.id) ?? neByRef.set(road.id, []).get(road.id)!).push(...clip(km));
          }
  }

  const lines: string[] = [];
  const log = (s = '') => {
    console.log(s);
    lines.push(s);
  };
  log(`# build:roads report: ${country}, ${new Date().toISOString().slice(0, 10)}`);
  log();

  // OSM extract.
  const courses: RoadCourses = {};
  const osmLength = new Map<string, number>();
  const osmGaps = new Map<string, number[]>();
  const osmSources: string[] = [];
  let osmAvailable = true;
  const mismatches: string[] = [];
  /** Numbers OSM puts on a road that roads.json does not list: suggestions for review, never written. */
  const suggested = new Map<string, { road: string; ref: string; kind: string; relations: number[] }>();
  for (const net of cfg.networks) {
    const osm = input
      ? { file: input, data: JSON.parse(readFileSync(input, 'utf8')) as OverpassData }
      : await loadOsm(country, cfg, net, refresh);
    if (!osm) {
      osmAvailable = false;
      printFallback(country, cfg, net);
      continue;
    }
    osmSources.push(osm.file);
    const everything = osm.data.elements.filter((e): e is OverpassRelation => e.type === 'relation');
    const carriageways = new Set(osm.data.elements.filter((e) => e.type === 'way').map((e) => e.id));
    if (!carriageways.size) {
      console.error(`${osm.file} lists no way ids: re-run with --refresh, the query now ends with the motorway and trunk ways`);
      process.exit(1);
    }
    const byId = new Map(everything.map((e) => [e.id, e]));
    // The route relations of the network; the others are their descendants (children).
    const relations = everything.filter((e) => isRoot(e, net));
    // A relation's `ref` may list several numbers ("A 1;A 3"), and `int_ref` holds E-routes
    // ("E 45;E 43"). It belongs to every road whose primary ref is one of its `ref` numbers.
    const byRef = new Map<string, OverpassRelation[]>();
    for (const r of relations)
      for (const one of splitRefs(r.tags?.ref))
        (byRef.get(normRef(one)) ?? byRef.set(normRef(one), []).get(normRef(one))!).push(r);
    const netRoads = data.roads.filter((r) => r.network === net.id);
    for (const r of relations) {
      const refs = splitRefs(r.tags?.ref);
      // A mismatch only when none of the numbers is a road's primary ref or known altRef.
      if (refs.some((ref) => data.roads.some((road) => refMatchesRoad(ref, road)))) continue;
      for (const ref of refs.filter((x) => /^\D+\s?\d{1,2}$/.test(x)))
        mismatches.push(`OSM relation ${r.id} ref ${ref} has no road in roads.json`);
    }
    for (const road of netRoads) {
      const rels = byRef.get(normRef(road.ref)) ?? [];
      for (const rel of rels)
        for (const ref of [...splitRefs(rel.tags?.ref), ...splitRefs(rel.tags?.int_ref)]) {
          if (refMatchesRoad(ref, road)) continue;
          const other = data.roads.find((x) => x.id !== road.id && normRef(x.ref) === normRef(ref));
          const kind = other ? 'concurrent' : /^E\s?\d+$/i.test(ref) ? 'european' : '?';
          const key = `${road.ref}|${normRef(ref)}`;
          const seen = suggested.get(key);
          if (seen) seen.relations = [...new Set([...seen.relations, rel.id])];
          else suggested.set(key, { road: road.ref, ref, kind, relations: [rel.id] });
        }
      if (!rels.length) continue;
      const ways = collectWays(rels, byId, carriageways, road, plane.toKm);
      const pieces = oneCarriageway(chainDirected(ways).flatMap(clip));
      const parts = orient(road, dropBeside(chainLines(pieces, PIECE_KM)), townKm)
        .map((p) => douglasPeucker(p, cfg.toleranceKm[road.class]).map((i) => p[i]))
        .filter((p) => lineLength(p) >= MIN_PART_KM);
      if (!parts.length) continue;
      osmLength.set(road.id, parts.reduce((s, p) => s + lineLength(p), 0));
      osmGaps.set(road.id, gapsOf(parts));
      courses[road.id] = {
        osm: {
          relations: rels.map((r) => r.id),
          // The one ref of a multi-valued tag ("A 1;A 3") that matched this road.
          ref: splitRefs(rels[0].tags?.ref).find((x) => normRef(x) === normRef(road.ref))!,
        },
        course: parts.map((p) =>
          p.map((q) => {
            const [lon, lat] = plane.toLonLat(q);
            return [round(lat, 3), round(lon, 3)] as [number, number];
          }),
        ),
      };
    }
  }

  // Per-road table.
  log('| Road | Class | Sourced km | OSM km | NE km | NE parts | Towns > 10 km from NE line | OSM gaps > 5 km |');
  log('|---|---|---|---|---|---|---|---|');
  const missingNe: string[] = [];
  const missingOsm: string[] = [];
  for (const road of data.roads) {
    const ne = chainLines(neByRef.get(road.id) ?? [], JOIN_KM * 10);
    const neKm = ne.reduce((s, l) => s + lineLength(l), 0);
    if (!ne.length) missingNe.push(road.ref);
    if (osmAvailable && !courses[road.id]) missingOsm.push(road.ref);
    const far = ne.length
      ? road.towns
          .map((id) => ({ id, d: distToLines(...(townKm(id) as [number, number]), ne) }))
          .filter((x) => x.d > TOWN_NEAR_KM)
          .map((x) => `${townById.get(x.id)!.name} ${Math.round(x.d)}`)
      : ['(no NE line)'];
    const osmKm = osmLength.get(road.id);
    const gaps = osmGaps.get(road.id) ?? [];
    log(
      `| ${road.ref} | ${road.class} | ${road.lengthKm ?? ''} | ${osmKm === undefined ? (osmAvailable ? 'none' : 'n/a') : Math.round(osmKm)} | ${ne.length ? Math.round(neKm) : 'none'} | ${ne.length || ''} | ${far.join(', ')} | ${osmAvailable ? gaps.map((g) => Math.round(g)).join(', ') : 'n/a'} |`,
    );
  }
  log();
  log(`Roads without a Natural Earth line: ${missingNe.join(', ') || 'none'}`);
  if (osmAvailable) {
    log(`Roads without an OSM relation: ${missingOsm.join(', ') || 'none'}`);
    log(`Ref mismatches: ${mismatches.join('; ') || 'none'}`);
    log();
    log('Suggested altRefs (OSM `ref` / `int_ref` numbers not in roads.json; not written: check the');
    log('stretch and a second source, then add them to roads.json and RESEARCH.md by hand):');
    if (!suggested.size) log('none');
    else {
      log('| Road | Number | Kind (guess) | Relations |');
      log('|---|---|---|---|');
      for (const x of suggested.values()) log(`| ${x.road} | ${x.ref} | ${x.kind} | ${x.relations.join(', ')} |`);
    }
  }

  if (!osmAvailable) {
    log();
    log('OSM unavailable: roads.osm.json was not written; the OSM lengths, gaps and size are pending.');
    writeReport(country, lines);
    process.exit(2);
  }

  const json = JSON.stringify(courses).replace(/\},"/g, '},\n"') + '\n';
  const gz = gzipSync(json).length;
  log();
  log(`Extract: ${osmSources.join(', ')}; networks ${cfg.networks.map((n) => `network=${n.osmNetwork}`).join(', ')}`);
  log(`Tolerance: ${JSON.stringify(cfg.toleranceKm)} km; clip buffer ${CLIP_BUFFER_KM} km; parts < ${MIN_PART_KM} km dropped`);
  log(`roads.osm.json: ${Object.keys(courses).length} roads, ${(json.length / 1024).toFixed(1)} KB raw, ${(gz / 1024).toFixed(1)} KB gzip (budget ${(cfg.budgetGzip / 1024).toFixed(0)} KB gzip): ${gz <= cfg.budgetGzip ? 'OK' : 'OVER BUDGET'}`);
  writeFileSync(join(dataDir, 'roads.osm.json'), json);
  writeReport(country, lines);
  if (gz > cfg.budgetGzip) process.exit(1);
}

/**
 * The way members of a road's route relations and of the child relations below them, as km
 * polylines, each way once. A child is followed when it is a route or TMC relation and its
 * `ref`, if it has one, names this road.
 */
function collectWays(
  roots: OverpassRelation[],
  byId: Map<number, OverpassRelation>,
  carriageways: Set<number>,
  road: RoadEntry,
  toKm: (p: Position) => Position,
): Position[][] {
  const seenRelations = new Set<number>();
  const seenWays = new Set<number>();
  const ways: Position[][] = [];
  const visit = (rel: OverpassRelation) => {
    if (seenRelations.has(rel.id)) return;
    seenRelations.add(rel.id);
    for (const m of rel.members ?? []) {
      if (m.type === 'way') {
        if (!WAY_ROLES.has(m.role) || !carriageways.has(m.ref) || !m.geometry?.length || seenWays.has(m.ref)) continue;
        seenWays.add(m.ref);
        ways.push(m.geometry.map((g) => toKm([g.lon, g.lat])));
      } else if (m.type === 'relation') {
        const child = byId.get(m.ref);
        if (!child || !CHILD_TYPES.has(child.tags?.type ?? '')) continue;
        if (child.tags?.ref && !splitRefs(child.tags.ref).some((x) => normRef(x) === normRef(road.ref))) continue;
        visit(child);
      }
    }
  };
  roots.forEach(visit);
  return ways;
}

/**
 * Joins ways end to start where they share a node, in their drawn direction. A carriageway is
 * drawn in the direction of traffic, so the two carriageways of an Autobahn stay two chains.
 */
function chainDirected(ways: Position[][]): Position[][] {
  const key = (p: Position) => `${Math.round(p[0] / NODE_KM)},${Math.round(p[1] / NODE_KM)}`;
  const starts = new Map<string, number[]>();
  const ends = new Map<string, number[]>();
  const add = (m: Map<string, number[]>, k: string, i: number) => (m.get(k) ?? m.set(k, []).get(k)!).push(i);
  ways.forEach((w, i) => {
    if (w.length < 2) return;
    add(starts, key(w[0]), i);
    add(ends, key(w[w.length - 1]), i);
  });
  const used = new Set<number>();
  const next = (m: Map<string, number[]>, p: Position) => m.get(key(p))?.find((j) => !used.has(j));
  const chains: Position[][] = [];
  ways.forEach((w, i) => {
    if (w.length < 2 || used.has(i)) return;
    used.add(i);
    const chain = w.slice();
    const before: Position[][] = [];
    for (let j = next(starts, chain[chain.length - 1]); j !== undefined; j = next(starts, chain[chain.length - 1])) {
      used.add(j);
      chain.push(...ways[j].slice(1));
    }
    let head = w[0];
    for (let j = next(ends, head); j !== undefined; j = next(ends, head)) {
      used.add(j);
      before.push(ways[j].slice(0, -1));
      head = ways[j][0];
    }
    chains.push([...before.reverse().flat(), ...chain]);
  });
  return chains;
}

/**
 * Keeps one carriageway. Chains are simplified to PRE_KM and taken longest first; of each
 * chain only the runs farther than SAME_ROAD_KM from what is kept stay (the other carriageway
 * fills a gap in the first), each with one point on either side so the pieces meet. The two
 * carriageways are often one chain, joined at the road's end, so a chain is also checked
 * against its own earlier stretch once that lies SELF_KM behind.
 */
function oneCarriageway(chains: Position[][]): Position[][] {
  const grid = new Map<string, [Position, Position][]>();
  const cellOf = (v: number) => Math.floor(v / SAME_ROAD_KM);
  const addSegment = (a: Position, b: Position) => {
    for (let x = cellOf(Math.min(a[0], b[0])); x <= cellOf(Math.max(a[0], b[0])); x++)
      for (let y = cellOf(Math.min(a[1], b[1])); y <= cellOf(Math.max(a[1], b[1])); y++) {
        const k = `${x},${y}`;
        (grid.get(k) ?? grid.set(k, []).get(k)!).push([a, b]);
      }
  };
  const covered = (p: Position) => {
    for (let x = cellOf(p[0]) - 1; x <= cellOf(p[0]) + 1; x++)
      for (let y = cellOf(p[1]) - 1; y <= cellOf(p[1]) + 1; y++)
        for (const [a, b] of grid.get(`${x},${y}`) ?? []) if (segDist(p[0], p[1], a, b) <= SAME_ROAD_KM) return true;
    return false;
  };
  const kept: Position[][] = [];
  const simple = chains
    .map((c) => douglasPeucker(c, PRE_KM).map((i) => c[i]))
    .filter((c) => c.length > 1)
    .sort((a, b) => lineLength(b) - lineLength(a));
  for (const line of simple) {
    const arc = [0];
    for (let i = 1; i < line.length; i++) arc.push(arc[i - 1] + lineLength([line[i - 1], line[i]]));
    const isCovered: boolean[] = [];
    let indexed = 1; // segments (indexed - 1, indexed) are in the grid, when they are kept
    const indexUpTo = (limit: number) => {
      for (; indexed < isCovered.length && arc[indexed] <= limit; indexed++)
        if (!(isCovered[indexed - 1] && isCovered[indexed])) addSegment(line[indexed - 1], line[indexed]);
    };
    for (let i = 0; i < line.length; i++) {
      indexUpTo(arc[i] - SELF_KM);
      isCovered.push(covered(line[i]));
    }
    indexUpTo(Infinity);
    let start = -1;
    for (let i = 0; i <= line.length; i++) {
      if (i < line.length && !isCovered[i] && start < 0) start = i;
      if ((i === line.length || isCovered[i]) && start >= 0) {
        kept.push(line.slice(Math.max(0, start - 1), Math.min(line.length, i + 1)));
        start = -1;
      }
    }
  }
  return kept;
}

/**
 * Drops short pieces that lie wholly beside the rest of the course: where the carriageways run
 * more than SAME_ROAD_KM apart (a mountain descent) the other one survives as a stray stretch.
 */
function dropBeside(pieces: Position[][]): Position[][] {
  const out = pieces.slice();
  const order = pieces.map((_, i) => i).sort((a, b) => lineLength(pieces[a]) - lineLength(pieces[b]));
  for (const i of order) {
    const piece = pieces[i];
    if (lineLength(piece) >= STUB_KM) continue;
    const others = out.filter((q) => q !== piece);
    if (!others.length) continue;
    const samples = piece.flatMap((p, j) => {
      if (!j) return [p];
      const q = piece[j - 1];
      const n = Math.max(1, Math.ceil(lineLength([q, p]) / (BESIDE_KM / 2)));
      return Array.from({ length: n }, (_, k) => [q[0] + ((p[0] - q[0]) * (k + 1)) / n, q[1] + ((p[1] - q[1]) * (k + 1)) / n]);
    });
    if (samples.every((p) => distToLines(p[0], p[1], others) <= BESIDE_KM)) out.splice(out.indexOf(piece), 1);
  }
  return out;
}

/**
 * A ring road (the Berliner Ring) is one closed line: cut it open between the `from` and `to`
 * towns and keep the long way round, the short way being the stretch the road list leaves out.
 */
function openRing(line: Position[], from: Position, to: Position): Position[] {
  const end = line[line.length - 1];
  if (line.length < 4 || Math.hypot(line[0][0] - end[0], line[0][1] - end[1]) > RING_KM) return line;
  const ring = line.slice(0, -1);
  const nearest = (p: Position) =>
    ring.reduce((best, q, i) => (Math.hypot(q[0] - p[0], q[1] - p[1]) < Math.hypot(ring[best][0] - p[0], ring[best][1] - p[1]) ? i : best), 0);
  const [i, j] = [nearest(from), nearest(to)];
  const n = ring.length;
  const arc = (step: number) => {
    const out = [ring[i]];
    for (let k = i; k !== j; ) out.push(ring[(k = (k + step + n) % n)]);
    return out;
  };
  const [fwd, back] = [arc(1), arc(-1)];
  return lineLength(fwd) >= lineLength(back) ? fwd : back;
}

/**
 * Orders and orients parts so the course runs from the `from` town to the `to` town:
 * parts sorted by where they start along the from→to axis, each reversed if it runs backwards.
 */
function orient(road: RoadEntry, parts: Position[][], townKm: (id: string) => Position): Position[][] {
  const a = townKm(road.from);
  const b = townKm(road.to);
  const ax = [b[0] - a[0], b[1] - a[1]];
  const along = (p: Position) => (p[0] - a[0]) * ax[0] + (p[1] - a[1]) * ax[1];
  if (parts.length === 1) parts = [openRing(parts[0], a, b)];
  return parts
    .map((p) => (along(p[0]) > along(p[p.length - 1]) ? p.slice().reverse() : p))
    .sort((p, q) => along(p[0]) - along(q[0]));
}

/** Distances between the end of each part and the start of the next. */
function gapsOf(parts: Position[][]): number[] {
  const gaps: number[] = [];
  for (let i = 1; i < parts.length; i++) {
    const e = parts[i - 1][parts[i - 1].length - 1];
    const s = parts[i][0];
    const d = Math.hypot(e[0] - s[0], e[1] - s[1]);
    if (d > GAP_KM) gaps.push(d);
  }
  return gaps;
}

function writeReport(country: string, lines: string[]) {
  mkdirSync(OSM_CACHE, { recursive: true });
  const file = join(OSM_CACHE, `report-${country}.md`);
  writeFileSync(file, lines.join('\n') + '\n');
  console.log(`\nReport written to ${file}`);
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
