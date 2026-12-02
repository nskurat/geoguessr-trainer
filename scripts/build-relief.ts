/**
 * Builds a country's relief layer from Natural Earth's shaded relief (public domain):
 *
 *   npm run build:relief -- <country>
 *
 * Writes, for a country in data/countries.ts:
 *   trainer-app/src/data/<country>/relief.webp   greyscale hillshade, white where flat
 *   trainer-app/src/data/<country>/relief.json   { source, refLat, bounds, size, flat, gamma }
 *
 * Source: Natural Earth SR_HR ("Shaded Relief", 1:10m, 21600 × 10800 px, equirectangular),
 * downloaded once into .cache/ne-raster/ (44 MB zip, 233 MB unzipped; git-ignored). Unzipping
 * uses the system `unzip`.
 *
 * The image is baked in the relief plane of services/geo/relief.ts (u = mercatorPlane x,
 * v = −mercatorPlane y at the country's projectionRefLat), so the map can place it with the
 * country's affine whether the outline was generated (exact) or fitted at runtime (France).
 * It covers the country's box plus a margin: the outline's corners when the outline carries
 * its affine, otherwise the cities' box widened by MARGIN_DEG. One shading curve for every
 * country (FLAT, GAMMA), so relief is comparable between countries and never exaggerated per
 * country. See docs/spikes/landscape/README.md for the design and its review.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { COUNTRIES } from '../trainer-app/src/data/countries';
import { projectionFromAffine } from '../trainer-app/src/services/geo/projection';
import { reliefPlane, reliefPlaneToLatLon, reliefShade } from '../trainer-app/src/services/geo/relief';
import { ROOT } from './lib/naturalEarth';

const CACHE = join(ROOT, '.cache', 'ne-raster');
const ZIP_URL = 'https://naciscdn.org/naturalearth/10m/raster/SR_HR.zip';
const TIF = join(CACHE, 'SR_HR.tif');
const SOURCE = 'Natural Earth SR_HR v2.0.0 (1:10m shaded relief), public domain';
/** SR_HR value of flat ground: brighter is white. */
const FLAT = 200;
/** Darkening curve for slopes in shadow. */
const GAMMA = 1.3;
/** Pixels on the image's longer side. */
const LONG_SIDE = 1200;
/** Margin around the box, as a fraction of its size. */
const MARGIN = 0.03;
/** Extra margin, in degrees, around a box taken from city positions (fitted outlines). */
const MARGIN_DEG = 0.7;

/** Downloads and unzips SR_HR once. Both steps write to a temporary name and rename, so an
 * interrupted run never leaves a partial file that a later run would trust. */
async function ensureSource(): Promise<void> {
  if (existsSync(TIF)) return;
  mkdirSync(CACHE, { recursive: true });
  const zip = join(CACHE, 'SR_HR.zip');
  if (!existsSync(zip)) {
    console.log(`Downloading ${ZIP_URL}`);
    const res = await fetch(ZIP_URL);
    if (!res.ok) throw new Error(`${ZIP_URL}: HTTP ${res.status}`);
    writeFileSync(zip + '.part', Buffer.from(await res.arrayBuffer()));
    renameSync(zip + '.part', zip);
  }
  const tmp = join(CACHE, 'unzip.tmp');
  rmSync(tmp, { recursive: true, force: true });
  execFileSync('unzip', ['-o', '-q', zip, 'SR_HR.tif', '-d', tmp]);
  renameSync(join(tmp, 'SR_HR.tif'), TIF);
  rmSync(tmp, { recursive: true, force: true });
}

async function main(): Promise<void> {
  const id = process.argv[2];
  const entry = COUNTRIES.find((c) => c.id === id);
  if (!entry) {
    console.error(`Usage: npm run build:relief -- <country>   (known: ${COUNTRIES.map((c) => c.id).join(', ')})`);
    process.exit(1);
  }
  const country = await entry.load();
  const refLat = country.projectionRefLat;

  // The country's box in the relief plane.
  let corners: [number, number][];
  const affine = country.outline.affine;
  if (affine) {
    const [, , w, h] = country.outline.viewBox.split(/[ ,]+/).map(Number);
    const proj = projectionFromAffine(affine, refLat);
    corners = [proj.unproject(0, 0), proj.unproject(w, 0), proj.unproject(0, h), proj.unproject(w, h)].map(([lat, lon]) =>
      reliefPlane(lat, lon, refLat),
    );
  } else {
    const lats = country.cities.map((c) => c.lat);
    const lons = country.cities.map((c) => c.lon);
    const [s, n] = [Math.min(...lats) - MARGIN_DEG, Math.max(...lats) + MARGIN_DEG];
    const [w, e] = [Math.min(...lons) - MARGIN_DEG, Math.max(...lons) + MARGIN_DEG];
    corners = [reliefPlane(n, w, refLat), reliefPlane(s, e, refLat)];
  }
  let [u0, v0, u1, v1] = [
    Math.min(...corners.map((p) => p[0])),
    Math.min(...corners.map((p) => p[1])),
    Math.max(...corners.map((p) => p[0])),
    Math.max(...corners.map((p) => p[1])),
  ];
  const [du, dv] = [(u1 - u0) * MARGIN, (v1 - v0) * MARGIN];
  [u0, v0, u1, v1] = [u0 - du, v0 - dv, u1 + du, v1 + dv];
  // Square pixels on the map: mercatorPlane's u is already scaled by cos(refLat), which the
  // outline's affine undoes (build-outline.ts), so a map unit spans 1/cos(refLat) of u per unit of v.
  const k = 1 / Math.cos((refLat * Math.PI) / 180);
  const scale = LONG_SIDE / Math.max((u1 - u0) * k, v1 - v0);
  const W = Math.round((u1 - u0) * k * scale);
  const H = Math.round((v1 - v0) * scale);

  // The source window covering the box.
  await ensureSource();
  const meta = await sharp(TIF, { limitInputPixels: false }).metadata();
  const SW = meta.width;
  const SH = meta.height;
  const col = (lon: number) => ((lon + 180) / 360) * SW - 0.5;
  const row = (lat: number) => ((90 - lat) / 180) * SH - 0.5;
  const [latN, lonW] = reliefPlaneToLatLon(u0, v0, refLat);
  const [latS, lonE] = reliefPlaneToLatLon(u1, v1, refLat);
  const left = Math.max(0, Math.floor(col(lonW)) - 1);
  const top = Math.max(0, Math.floor(row(latN)) - 1);
  const sw = Math.min(SW, Math.ceil(col(lonE)) + 2) - left;
  const sh = Math.min(SH, Math.ceil(row(latS)) + 2) - top;
  const src = await sharp(TIF, { limitInputPixels: false })
    .extract({ left, top, width: sw, height: sh })
    .extractChannel(0)
    .raw()
    .toBuffer();
  const at = (x: number, y: number) => src[Math.max(0, Math.min(sh - 1, y)) * sw + Math.max(0, Math.min(sw - 1, x))];

  // Resample bilinearly into the relief plane.
  const out = Buffer.alloc(W * H);
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++) {
      const [lat, lon] = reliefPlaneToLatLon(u0 + ((i + 0.5) / W) * (u1 - u0), v0 + ((j + 0.5) / H) * (v1 - v0), refLat);
      const sx = col(lon) - left;
      const sy = row(lat) - top;
      const x = Math.floor(sx);
      const y = Math.floor(sy);
      const fx = sx - x;
      const fy = sy - y;
      const v = (at(x, y) * (1 - fx) + at(x + 1, y) * fx) * (1 - fy) + (at(x, y + 1) * (1 - fx) + at(x + 1, y + 1) * fx) * fy;
      out[j * W + i] = reliefShade(v, FLAT, GAMMA);
    }

  const dir = join(ROOT, 'trainer-app', 'src', 'data', country.id);
  const webp = await sharp(out, { raw: { width: W, height: H, channels: 1 } }).webp({ quality: 60 }).toBuffer();
  writeFileSync(join(dir, 'relief.webp'), webp);
  const round = (n: number) => Math.round(n * 1e4) / 1e4;
  const json = { source: SOURCE, refLat, bounds: [u0, v0, u1, v1].map(round), size: [W, H], flat: FLAT, gamma: GAMMA };
  writeFileSync(join(dir, 'relief.json'), JSON.stringify(json, null, 2) + '\n');
  console.log(`${country.id}: relief.webp ${W}×${H}, ${(webp.length / 1024).toFixed(1)} KB; bounds ${json.bounds.join(' ')}`);
}

await main();
