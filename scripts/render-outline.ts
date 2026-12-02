/**
 * Renders a country's outline to a PNG so it can be looked at before building on it:
 *
 *   npm run render:outline -- <country> [--out <file.png>]
 *
 * Reads trainer-app/src/data/<country>/outline.json (required), riverCourses.json and
 * cities.json (each optional). Default output: .cache/render/<country>.png (git-ignored).
 * Draws the units (fill #eee, stroke #888), river courses (blue polylines, key at the first
 * point) and cities (red dots, tier-1 names), placed with the outline's own affine over
 * `mercatorPlane`, i.e. exactly where the map puts them. Unit-id labels are left out: paths
 * may use relative commands, so their bbox centre is not worth parsing here.
 */
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import sharp from 'sharp';
import { mercatorPlane } from '../trainer-app/src/services/geo/projection';
import { ROOT } from './lib/naturalEarth';

const SCALE = 3;

interface Outline {
  viewBox: string;
  affine?: number[][];
  refLat?: number;
  locations: { id: string; path: string }[];
}
interface City {
  name: string;
  lat: number;
  lon: number;
  tier: number;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

function readOptional<T>(file: string): T | null {
  return existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as T) : null;
}

async function main() {
  const args = process.argv.slice(2);
  const outIdx = args.indexOf('--out');
  const outArg = outIdx >= 0 ? args[outIdx + 1] : undefined;
  const id = args.find((a, i) => !a.startsWith('--') && (outIdx < 0 || i !== outIdx + 1));
  if (!id || (outIdx >= 0 && !outArg)) {
    console.error('Usage: npm run render:outline -- <country> [--out <file.png>]');
    process.exit(1);
  }
  const dir = join(ROOT, 'trainer-app', 'src', 'data', id);
  const outline = readOptional<Outline>(join(dir, 'outline.json'));
  if (!outline) {
    console.error(`No outline.json for "${id}" in ${dir}`);
    process.exit(1);
  }
  if (!outline.affine || outline.refLat === undefined) {
    console.error(`outline.json for "${id}" has no affine/refLat; run npm run build:outline -- ${id}`);
    process.exit(1);
  }
  const [[a, b, c], [d, e, f]] = outline.affine;
  const refLat = outline.refLat;
  const place = (lat: number, lon: number): [number, number] => {
    const [px, py] = mercatorPlane(lat, lon, refLat);
    return [a * px + b * py + c, d * px + e * py + f];
  };
  const fmt = (n: number) => n.toFixed(2);

  const [vx, vy, vw, vh] = outline.viewBox.split(/[\s,]+/).map(Number);
  const parts: string[] = [`<rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="#fff"/>`];
  for (const loc of outline.locations) {
    parts.push(`<path d="${esc(loc.path)}" fill="#eee" stroke="#888" stroke-width="0.4"/>`);
  }

  const rivers = readOptional<Record<string, [number, number][]>>(join(dir, 'riverCourses.json'));
  for (const [key, pts] of Object.entries(rivers ?? {})) {
    if (!pts.length) continue;
    const xy = pts.map(([lat, lon]) => place(lat, lon));
    parts.push(
      `<polyline points="${xy.map(([x, y]) => `${fmt(x)},${fmt(y)}`).join(' ')}" fill="none" stroke="#1565c0" stroke-width="1"/>`,
      `<text x="${fmt(xy[0][0])}" y="${fmt(xy[0][1])}" font-size="4" fill="#1565c0" font-family="sans-serif">${esc(key)}</text>`,
    );
  }

  const cities = readOptional<City[]>(join(dir, 'cities.json'));
  for (const city of cities ?? []) {
    const [x, y] = place(city.lat, city.lon);
    parts.push(`<circle cx="${fmt(x)}" cy="${fmt(y)}" r="${city.tier === 1 ? 1.2 : 0.8}" fill="#c62828"/>`);
    if (city.tier === 1) {
      parts.push(
        `<text x="${fmt(x + 1.8)}" y="${fmt(y + 1.4)}" font-size="4" fill="#333" font-family="sans-serif">${esc(city.name)}</text>`,
      );
    }
  }

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx} ${vy} ${vw} ${vh}" ` +
    `width="${Math.round(vw * SCALE)}" height="${Math.round(vh * SCALE)}">${parts.join('')}</svg>`;
  const out = outArg ? resolve(outArg) : join(ROOT, '.cache', 'render', `${id}.png`);
  mkdirSync(dirname(out), { recursive: true });
  await sharp(Buffer.from(svg)).png().toFile(out);
  console.log(out);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
