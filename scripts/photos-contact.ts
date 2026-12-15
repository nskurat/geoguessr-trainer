/*
 * A contact sheet of a country's photos: one row per category, each item's first photo at 330 px,
 * captioned with the item id and its core codes. Rendered with Playwright.
 *
 *   npm run photos:contact -- <country> [category]
 *
 * Writes .cache/contact/<country>[-<category>].png and prints the path. A landscape zone set has one
 * category, "zones".
 */
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { COUNTRIES } from '../trainer-app/src/data/countries';
import { previewUrl } from './lib/commons';
import { ROOT } from './lib/naturalEarth';

const [id, category] = process.argv.slice(2);
const entry = COUNTRIES.find((c) => c.id === id);
if (!entry) {
  console.error(`usage: npm run photos:contact -- <country> [category]   (countries: ${COUNTRIES.map((c) => c.id).join(', ')})`);
  process.exit(1);
}
const country = await entry.load();

interface Tile { id: string; core: string; file: string }
const rows = new Map<string, Tile[]>();
const add = (cat: string, tile: Tile) => rows.set(cat, [...(rows.get(cat) ?? []), tile]);
for (const c of [...(country.cues ?? []), ...(country.meta ?? [])])
  if (c.photos[0]) add(c.category, { id: c.id, core: c.core.join(' '), file: c.photos[0].file });
for (const z of country.landscape?.zones ?? [])
  if (z.photos[0]) add('zones', { id: z.id, core: '', file: z.photos[0].file });
if (category && !rows.has(category)) {
  console.error(`no category "${category}" in ${id}; has: ${[...rows.keys()].join(', ') || 'none'}`);
  process.exit(1);
}
if (!rows.size) {
  console.error(`${id} has no photos`);
  process.exit(1);
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const html = `<!doctype html><meta charset="utf-8"><style>
body{margin:0;padding:12px;font:12px/1.3 sans-serif;background:#fff;width:1760px}
h2{margin:14px 0 6px;font-size:15px}
.row{display:flex;flex-wrap:wrap;gap:8px}
figure{margin:0;width:330px}
img{display:block;width:330px;height:220px;object-fit:cover;background:#ddd}
figcaption{padding:2px 0;word-break:break-word}
</style>${[...rows]
  .filter(([cat]) => !category || cat === category)
  .map(
    ([cat, tiles]) =>
      `<h2>${esc(cat)}</h2><div class="row">${tiles
        .map((t) => `<figure><img src="${previewUrl(t.file, 330)}"><figcaption><b>${esc(t.id)}</b> ${esc(t.core)}</figcaption></figure>`)
        .join('')}</div>`,
  )
  .join('')}`;

const outDir = join(ROOT, '.cache', 'contact');
mkdirSync(outDir, { recursive: true });
const out = join(outDir, `${id}${category ? `-${category}` : ''}.png`);
const path = process.env.PLAYWRIGHT_CHROMIUM ?? '/opt/pw-browsers/chromium';
const browser = await chromium.launch(existsSync(path) ? { executablePath: path } : {});
try {
  const page = await browser.newPage({ viewport: { width: 1784, height: 800 } });
  await page.setContent(html, { waitUntil: 'load', timeout: 120_000 });
  await page.screenshot({ path: out, fullPage: true });
} finally {
  await browser.close();
}
console.log(out);
