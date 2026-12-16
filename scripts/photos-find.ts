/*
 * Searches Flickr and Wikimedia Commons for candidate photos through Openverse (no key; only licences we
 * allow) and renders a numbered contact sheet, so a researcher looks at one image instead of dozens of
 * pages (docs/specs/photo-sources.md §2.4).
 *
 *   npm run photos:find -- "<query>" [--source flickr|wikimedia] [--n 20]
 *
 * Prints one line per candidate: number, source, licence, author, title, and the argument to pass to
 * `npm run photo` (a Flickr page or a Commons file title). Writes .cache/find/<query>.png.
 */
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { previewUrl } from './lib/commons';
import { ROOT } from './lib/naturalEarth';

const args = process.argv.slice(2);
const opt = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args.splice(i, 2)[1] : undefined;
};
const source = opt('source');
const n = Math.min(Number(opt('n') ?? 20), 20); // Openverse caps anonymous requests at 20
const query = args.join(' ').trim();
if (!query || (source && !['flickr', 'wikimedia'].includes(source))) {
  console.error('usage: npm run photos:find -- "<query>" [--source flickr|wikimedia] [--n 20]');
  process.exit(1);
}

const params = new URLSearchParams({
  q: query,
  license: 'by,by-sa,by-nc,by-nc-sa,cc0,pdm',
  source: source ?? 'flickr,wikimedia',
  page_size: String(n),
  mature: 'false',
});
const res = await fetch(`https://api.openverse.org/v1/images/?${params}`, {
  headers: { 'User-Agent': 'geoguessr-trainer-scripts/1.0 (educational)' },
});
if (!res.ok) {
  console.error(`Openverse: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
  process.exit(1);
}
interface Result {
  source: string;
  title: string;
  creator: string;
  license: string;
  license_version: string;
  foreign_landing_url: string;
  thumbnail: string;
  url: string;
}
const results = ((await res.json()) as { results: Result[] }).results;
if (!results.length) {
  console.log('no results');
  process.exit(0);
}

/** What `npm run photo` takes: the Flickr page, or the Commons title from the landing URL. */
const lookupArg = (r: Result) =>
  r.source === 'wikimedia'
    ? decodeURIComponent(r.url.split('/').pop() ?? '').replace(/_/g, ' ')
    : r.foreign_landing_url;

results.forEach((r, i) =>
  console.log(
    `${String(i + 1).padStart(2)}  ${r.source.padEnd(9)} ${`${r.license} ${r.license_version ?? ''}`.trim().padEnd(10)} ${r.creator?.slice(0, 24) ?? ''} | ${r.title?.slice(0, 50) ?? ''}\n    ${lookupArg(r)}`,
  ),
);

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const html = `<!doctype html><meta charset="utf-8"><style>
body{margin:0;padding:12px;font:13px/1.3 sans-serif;background:#fff;width:1720px}
.row{display:flex;flex-wrap:wrap;gap:8px}
figure{margin:0;width:330px}
img{display:block;width:330px;height:220px;object-fit:cover;background:#ddd}
figcaption{padding:2px 0;word-break:break-word}
</style><div class="row">${results
  .map(
    (r, i) =>
      `<figure><img src="${esc(r.source === 'flickr' ? r.url.replace(/_[a-z]\.jpg$/, '_w.jpg') : previewUrl(lookupArg(r), 330))}"><figcaption><b>${i + 1}</b> ${esc(r.source)} · ${esc(r.title ?? '').slice(0, 60)}</figcaption></figure>`,
  )
  .join('')}</div>`;

const outDir = join(ROOT, '.cache', 'find');
mkdirSync(outDir, { recursive: true });
const out = join(outDir, `${query.replace(/[^A-Za-z0-9]+/g, '_').slice(0, 60)}${source ? `-${source}` : ''}.png`);
const path = process.env.PLAYWRIGHT_CHROMIUM ?? '/opt/pw-browsers/chromium';
const browser = await chromium.launch(existsSync(path) ? { executablePath: path } : {});
try {
  const page = await browser.newPage({ viewport: { width: 1744, height: 800 } });
  await page.setContent(html, { waitUntil: 'load', timeout: 120_000 });
  await page.screenshot({ path: out, fullPage: true });
} finally {
  await browser.close();
}
console.log(out);
