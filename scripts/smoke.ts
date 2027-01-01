/*
 * Browser smoke test for the built site: `npm run build && npm run smoke -- [country…] [options]`.
 *
 * For every country (default: all in trainer-app/src/data/countries.ts) and interface
 * language, it serves dist/ at its real sub-path and, with Playwright Chromium:
 *   - opens the home page (no `?country=`) in every language: the world map links every
 *     country, the list below links every country, a click on the map opens its trainer and
 *     the trainer header's home link comes back;
 *   - opens Learn mode for each offered study set and records a text snapshot of the page
 *     (prompt, visible map labels): deterministic, so two builds can be compared; the saved
 *     settings name an area that does not exist (normalised to the whole country), and the
 *     Area filter must show exactly for the departments, cities and codes-only `tel` of a country with regions;
 *     the country's plate beside the title (locator map, labelled, with the flag on its corner)
 *     and its guide and maps button, whose popup lists the guide and every map and closes with Escape;
 *     the map's Relief button (countries with a relief layer) draws a decodable image and its
 *     credit, and a second press removes it;
 *   - plays a short Practice round of every question kind of every set, answering at random
 *     (seeded), and fails on any page error.
 *
 * Options:
 *   --shots              also save screenshots (desktop 1280 light, phone 390 dark) to
 *                        .cache/smoke/<country>/ (git-ignored)
 *   --snapshot <file>    write the Learn-mode text snapshot to <file> (JSON)
 *   --compare <file>     compare against a snapshot written earlier, e.g. from a main build,
 *                        and fail on differences: proves a change left other countries alone. A set the pull
 *                        request's description ($PR_BODY) names on a "Learn changes: france/nom" line may
 *                        differ (the difference is printed), and must
 *   --snapshot-only      with --snapshot: only open Learn and record the snapshot, no checks
 *                        (CI uses it for the base branch's build)
 *   --lang <code>        only this interface language (smoke-main.ts splits its jobs by it)
 *   --skip-home          leave out the home page (scripts/smoke-main.ts checks it once, not per country)
 *   --tap                only the touch pass (`npm run smoke:tap`): on a phone, taps every unit of the departments
 *                        set at its roomiest visible point and compares Learn's card with the unit. A dense cluster
 *                        may need up to four taps (each zooms in). Fails on a wrong or missing card; lists the
 *                        units with no point to tap (under a neighbour, or too small).
 *
 * Chromium: uses $PLAYWRIGHT_CHROMIUM or /opt/pw-browsers/chromium when present (Claude Code
 * cloud sessions), otherwise Playwright's own browser (`npx playwright install chromium`).
 */
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { availableParallelism } from 'node:os';
import { extname, join, normalize, resolve } from 'node:path';
import { chromium, devices, type Browser, type Page } from 'playwright';
import { COUNTRIES, TRAINER_COUNTRIES, WORLD } from '../trainer-app/src/data/countries';
import type { Country } from '../trainer-app/src/types/geo';
import type { StudySet } from '../trainer-app/src/types/trainer';
import { LANGS } from '../trainer-app/src/types/i18n';
import { changedLines, compareLearn, namedChanges } from './lib/learnChanges';

const BASE = '/geoguessr-trainer/';
const DIST = resolve('dist');
const KINDS: Record<StudySet, string[]> = {
  reg: ['find', 'name'],
  // codeFind / codeName on `dep`: sign names, where the country has them; else the same as find / name.
  dep: ['find', 'name', 'codeFind', 'codeName'],
  suc: ['find', 'name', 'town'],
  city: ['find', 'name', 'dot'],
  riv: ['find', 'name', 'town'],
  // codeFind / codeName: the exact-code types (kind find / name with `exact`); zone types where a country has none.
  tel: ['find', 'name', 'codeFind', 'codeName'],
  nom: ['find', 'name', 'town'],
  vis: ['find', 'name'],
  scr: ['find', 'name'],
  meta: ['find', 'name'],
  land: ['find', 'name'],
};
const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
};

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(name);
const option = (name: string) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const optionValues = new Set([option('--snapshot'), option('--compare'), option('--lang')]);
const snapshotOnly = flag('--snapshot-only');
const onlyLang = option('--lang');
const langs = LANGS.filter((l) => !onlyLang || l === onlyLang);
const wanted = args.filter((a) => !a.startsWith('--') && !optionValues.has(a));

/** Serves dist/ under BASE, like GitHub Pages. */
function serve(): Promise<{ url: string; close: () => void }> {
  if (!existsSync(join(DIST, 'index.html'))) throw new Error('No dist/: run `npm run build` first.');
  const server = createServer((req, res) => {
    const path = decodeURIComponent((req.url ?? '/').split('?')[0]);
    if (!path.startsWith(BASE)) {
      res.writeHead(404).end();
      return;
    }
    let file = normalize(join(DIST, path.slice(BASE.length)));
    if (!file.startsWith(DIST)) {
      res.writeHead(403).end();
      return;
    }
    if (!existsSync(file) || statSync(file).isDirectory()) file = join(DIST, 'index.html');
    res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' });
    res.end(readFileSync(file));
  });
  return new Promise((ok) =>
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address() as AddressInfo;
      ok({ url: `http://127.0.0.1:${port}${BASE}`, close: () => server.close() });
    }),
  );
}

function launch(): Promise<Browser> {
  const path = process.env.PLAYWRIGHT_CHROMIUM ?? '/opt/pw-browsers/chromium';
  return chromium.launch(existsSync(path) ? { executablePath: path } : {});
}

/**
 * Learn-mode text snapshot, run in the page. A string, not a function: tsx would inject
 * helpers (`__name`) into a function that do not exist in the browser.
 */
const SNAPSHOT_SCRIPT = `(() => {
  const visible = (e) => getComputedStyle(e).display !== 'none' && e.style.display !== 'none';
  const texts = (sel) => [...document.querySelectorAll(sel)].filter(visible).map((e) => e.textContent.trim());
  // A linked photo's message (its alt text while loading, "didn't load" on failure) depends on the
  // network, not on the code: leave it out, or the snapshot differs from run to run.
  const text = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return '';
    const copy = el.cloneNode(true);
    copy.querySelectorAll('.cue-photo .ph-msg').forEach((m) => m.remove());
    return copy.textContent;
  };
  return {
    prompt: ['#prompt', '#detail']
      .map(text)
      .join(' ')
      .replace(/\\s+/g, ' ')
      .trim(),
    labels: texts('#labD text, #labR text, #rvl text, #zl text, #lp text'),
    dots: [...document.querySelectorAll('#cty g, #tw g')].filter(visible).length,
    ...(document.querySelector('#metaGrid') ? { metaTiles: document.querySelectorAll('#metaGrid .meta-tile').length } : {}),
  };
})()`;

/** Seeds Math.random in the page so practice rounds are repeatable. */
const SEED_SCRIPT = `(() => { let s = 42; Math.random = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296); })()`;

/** The plate: a labelled locator map left of the title with the flag on its corner; the guide and maps button under the title. */
async function checkLocator(page: Page, country: Country, lang: (typeof LANGS)[number], label: string, errors: string[]): Promise<void> {
  // The title's height depends on its web font: measure only once the fonts are in.
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  const locator = page.locator('#locator');
  const text = (await locator.getAttribute('aria-label').catch(() => null)) ?? '';
  const { countryName, area } = country.copy[lang];
  if ((await locator.getAttribute('role')) !== 'img' || !text.includes(countryName) || !text.includes(area ?? '\0'))
    errors.push(`${label}: the locator map is not labelled "${countryName} … ${area}" (got "${text}")`);
  const box = await locator.boundingBox();
  const flag = await page.locator('.plate .country-flag').boundingBox();
  const title = await page.locator('#title').boundingBox();
  const wide = (page.viewportSize()?.width ?? 0) > 600;
  const [w, h] = wide ? [76, 57] : [56, 44];
  if (!box || Math.abs(box.width - w) > 1 || Math.abs(box.height - h) > 1)
    errors.push(`${label}: the locator map should be ${w} × ${h} px, is ${box ? `${box.width} × ${box.height}` : 'missing'}`);
  if (box && title && box.x + box.width > title.x) errors.push(`${label}: the locator map should sit left of the title`);
  if (!box || !flag || flag.x + flag.width < box.x + box.width || flag.y + flag.height < box.y + box.height)
    errors.push(`${label}: the flag should be pinned to the locator map's lower right corner`);
  if (await page.locator('#countryL .country-flag').count()) errors.push(`${label}: the flag should not repeat in the country picker`);
  const button = page.locator('#guide');
  const lb = await button.boundingBox();
  if (!lb || (title && lb.y < title.y + title.height - 1)) errors.push(`${label}: the guide and maps button should sit under the title`);
  else if (lb.height < 32) errors.push(`${label}: the guide and maps button is ${lb.height} px tall, under 32`);
  else {
    await button.click();
    const guide = COUNTRIES.find((c) => c.id === country.id)?.guide;
    const want = [...(guide ? [guide.url] : []), ...country.maps.map((m) => `https://www.geoguessr.com/maps/${m.id}`)].sort();
    const got = await page.locator('.maps-dialog[open] .maps-row').evaluateAll((l) => l.map((e) => e.getAttribute('href') ?? ''));
    if (got.sort().join() !== want.join()) errors.push(`${label}: the guide and maps popup shows ${got.length} links, not the country's ${want.length}`);
    await page.keyboard.press('Escape');
    await page
      .locator('.maps-dialog')
      .waitFor({ state: 'detached', timeout: 2000 })
      .catch(() => errors.push(`${label}: Escape should close the guide and maps popup`));
  }
  await page.emulateMedia({ media: 'print' });
  if (await locator.isVisible()) errors.push(`${label}: the locator map should not print`);
  await page.emulateMedia({ media: 'screen' });
}

/** The map's Relief button: draws the relief image (served and decodable) and its credit; a second press removes it. */
async function checkRelief(page: Page, label: string, shot: string | null, errors: string[]): Promise<void> {
  const button = page.locator('#zrel');
  if (!(await button.count())) return void errors.push(`${label}: no Relief button`);
  await button.click();
  const image = page.locator('#relief image');
  await image.waitFor({ state: 'attached', timeout: 5000 }).catch(() => {});
  if ((await button.getAttribute('aria-pressed')) !== 'true') errors.push(`${label}: Relief button not pressed after a click`);
  const ok = await image
    .evaluate(async (el) => {
      const res = await fetch((el as SVGImageElement).href.baseVal);
      if (!res.ok) return false;
      return (await createImageBitmap(await res.blob())).width > 0;
    })
    .catch(() => false);
  if (!ok) errors.push(`${label}: the relief image is missing or does not decode`);
  if (!(await page.getByText('Natural Earth', { exact: false }).last().isVisible())) errors.push(`${label}: no relief credit`);
  if (shot) await page.screenshot({ path: shot });
  await button.click();
  if (await image.count()) errors.push(`${label}: relief still drawn after the second press`);
}

/** The home page: the world map and the list each link every country; the map opens a trainer. */
/**
 * Scripts (docs/specs/scripts.md §7): every sign line must render in a real font. A letter as wide as
 * the missing-glyph box counts as a box; a line that is half boxes fails. The probe first proves it
 * sees boxes, on unassigned code points no font can draw (Linux has fonts that draw private-use ones).
 */
async function checkGlyphs(page: Page, country: Country, label: string, errors: string[]): Promise<void> {
  const lines = [
    ...(country.scripts ?? []).flatMap((s) => s.samples.map((x) => ({ id: s.id, text: x.text }))),
    ...country.departments.flatMap((d) => (d.signName ? [{ id: d.code, text: d.signName }] : [])),
  ];
  const { probe, missing } = await page.evaluate(async (list) => {
    const font = "28px 'Sign Meetei Mayek', system-ui, sans-serif";
    await Promise.all(list.map((l) => document.fonts.load(font, l.text)));
    const ctx = document.createElement('canvas').getContext('2d')!;
    ctx.font = font;
    const box = ctx.measureText('\u0378').width;
    // No named inner functions: the runner's transform would wrap them in a helper the page lacks.
    const all = [{ id: 'probe', text: '\u0379\u0380\u0381' }, ...list].map((l) => {
      const letters = [...l.text].filter((ch) => /\p{L}|\p{Cn}/u.test(ch));
      const boxes = letters.filter((ch) => Math.abs(ctx.measureText(ch).width - box) < 0.5).length;
      return { line: `${l.id}: ${l.text}`, boxed: boxes * 2 >= letters.length };
    });
    return { probe: all[0].boxed, missing: all.slice(1).filter((l) => l.boxed).map((l) => l.line) };
  }, lines);
  if (!probe) errors.push(`${label}: the glyph probe cannot see missing glyphs`);
  for (const m of missing) errors.push(`${label}: no font for ${m}`);
}

async function checkHome(browser: Browser, siteUrl: string, errors: string[], shotsDir: string | null): Promise<void> {
  for (const lang of LANGS) {
    const label = `home/${lang}`;
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: 'light' });
    const page = await context.newPage();
    page.on('pageerror', (e) => errors.push(`${label}: ${e.message}`));
    await page.goto(`${siteUrl}?lang=${lang}`);
    await page.waitForSelector('#world');
    for (const c of TRAINER_COUNTRIES) {
      const name = await page.locator(`#wm-${c.id}`).getAttribute('aria-label');
      if (name !== c.name[lang]) errors.push(`${label}: map link for ${c.id} is named ${name}`);
      if (!(await page.locator(`#homeList a[href*="country=${c.id}"]`).count())) errors.push(`${label}: no list card for ${c.id}`);
    }
    // The world page's card: its name, the line under it, and the link to `?country=world`.
    const meta = page.locator('#homeMeta');
    if (WORLD) {
      if (!(await meta.count())) errors.push(`${label}: no #homeMeta card`);
      else {
        if (!((await meta.textContent()) ?? '').includes(WORLD.name[lang])) errors.push(`${label}: #homeMeta is not named ${WORLD.name[lang]}`);
        if (!((await meta.getAttribute('href')) ?? '').includes(`country=${WORLD.id}`)) errors.push(`${label}: #homeMeta does not open ${WORLD.id}`);
      }
    }
    if (shotsDir) await page.screenshot({ path: join(shotsDir, `home-${lang}.png`) });
    if (lang === LANGS[0]) {
      const target = TRAINER_COUNTRIES[0];
      await page.locator(`#wm-${target.id} .wm-hit`).click();
      await page.waitForFunction(() => document.querySelector<HTMLElement>('#msg')?.style.display === 'none');
      if (!page.url().includes(`country=${target.id}`)) errors.push(`${label}: the map click did not open ${target.id}`);
      await page.locator('#homeLink').click();
      await page.waitForSelector('#world');
      if (page.url().includes('country=') || !page.url().includes(`lang=${lang}`))
        errors.push(`${label}: the header's home link should open the home page in the same language, got ${page.url()}`);
    }
    await context.close();
  }
}

/** In the page: the unit's point with the most room around it that a finger can reach, or null. A string, as SNAPSHOT_SCRIPT. */
const tapPointScript = (code: string) => `(() => {
  const unit = document.querySelector('path.dep[data-code=${JSON.stringify(code)}]');
  if (!unit) return null;
  document.getElementById('box').scrollIntoView({ block: 'center', behavior: 'instant' });
  const inverse = unit.getScreenCTM().inverse();
  const r = unit.getBoundingClientRect();
  const inside = (x, y) => unit.isPointInFill(new DOMPoint(x, y).matrixTransform(inverse));
  let best = null;
  let most = -1;
  for (let i = 1; i < 20; i++)
    for (let j = 1; j < 20; j++) {
      const x = r.x + (r.width * i) / 20;
      const y = r.y + (r.height * j) / 20;
      if (!inside(x, y)) continue;
      const top = document.elementFromPoint(x, y);
      if (!top || !top.closest('#map')) continue;
      let room = 0;
      while (room < 40 && inside(x + room, y) && inside(x - room, y) && inside(x, y + room) && inside(x, y - room)) room++;
      if (room > most) { most = room; best = [x, y]; }
    }
  return best;
})()`;

const MAX_TAPS = 4;

/** Pages tapping at once: mostly waiting, so more than the cores would suggest, but bounded. */
const TAP_PAGES = Math.max(4, Math.min(12, availableParallelism()));

/** The touch pass (`--tap`): every unit of every wanted country, from one queue shared by TAP_PAGES pages. */
async function tapUnits(browser: Browser, siteUrl: string, entries: typeof COUNTRIES, errors: string[]): Promise<void> {
  const loaded = await Promise.all(entries.filter((e) => e.kind !== 'world').map((e) => e.load()));
  const countries = loaded.filter((c) => c.sets.includes('dep')).map((country) => ({ country, zoomed: 0, wrong: 0, hidden: [] as string[] }));
  const queue = countries.flatMap((tally) => tally.country.departments.map((unit) => ({ tally, unit })));
  const settings = countries.map(({ country }) => [`geotrainer_${country.id}_settings`, JSON.stringify({ set: 'dep', mode: 'learn' })]);
  const work = async () => {
    const context = await browser.newContext({ ...devices['iPhone 13'] });
    await context.addInitScript((all) => all.forEach(([k, v]) => localStorage.setItem(k, v)), settings);
    const page = await context.newPage();
    page.on('pageerror', (e) => errors.push(`tap, ${page.url()}: ${e.message}`));
    await page.route((u) => u.hostname !== '127.0.0.1', (r) => r.abort());
    for (let next = queue.shift(); next; next = queue.shift()) {
      const { tally, unit } = next;
      const id = tally.country.id;
      // A fresh page per unit: a pick scrolls the page and a zoom moves the map.
      await page.goto(`${siteUrl}?country=${id}&lang=en`);
      await page.waitForSelector('path.dep');
      await page.waitForTimeout(120);
      const label = `${unit.name} (${unit.code})`;
      let card = '';
      let taps = 0;
      let reachable = true;
      while (!card && taps < MAX_TAPS) {
        const point = (await page.evaluate(tapPointScript(unit.code))) as [number, number] | null;
        if (!point) {
          reachable = false;
          break;
        }
        await page.touchscreen.tap(point[0], point[1]);
        taps++;
        // The card, or the end of the cluster's zoom.
        await page.waitForSelector('.card.info h3', { timeout: 450 }).catch(() => undefined);
        card = (await page.evaluate(`document.querySelector('.card.info h3')?.textContent ?? ''`)) as string;
      }
      if (!reachable) tally.hidden.push(label);
      else if (!card.includes(unit.name)) {
        tally.wrong++;
        errors.push(`${id}/tap: ${label} answers ${card ? `"${card}"` : `nothing after ${taps} taps`}`);
      } else if (taps > 1) tally.zoomed++;
    }
    await context.close();
  };
  await Promise.all(Array.from({ length: TAP_PAGES }, work));
  for (const { country, zoomed, wrong, hidden } of countries)
    console.log(
      `${country.id}: ${country.departments.length} units, ${wrong} wrong, ${zoomed} after a zoom` +
        (hidden.length ? `, no point to tap: ${hidden.join(', ')}` : ''),
    );
}

async function main(): Promise<void> {
  const unknown = wanted.filter((id) => !COUNTRIES.some((c) => c.id === id));
  if (unknown.length) throw new Error(`Unknown country: ${unknown.join(', ')}`);
  const countries = COUNTRIES.filter((c) => !wanted.length || wanted.includes(c.id));
  if (!langs.length) throw new Error(`Unknown language: ${onlyLang}`);
  const site = await serve();
  const browser = await launch();
  const errors: string[] = [];
  const snapshot: Record<string, unknown> = {};

  try {
    if (flag('--tap')) await tapUnits(browser, site.url, countries, errors);
    const homeShots = flag('--shots') ? join('.cache', 'smoke') : null;
    if (homeShots) mkdirSync(homeShots, { recursive: true });
    if (!snapshotOnly && !flag('--skip-home') && !flag('--tap')) await checkHome(browser, site.url, errors, homeShots);
    for (const entry of flag('--tap') ? [] : countries) {
      const country = await entry.load();
      const shotsDir = join('.cache', 'smoke', country.id);
      if (flag('--shots')) mkdirSync(shotsDir, { recursive: true });
      const key = `geotrainer_${country.id}_settings`;

      for (const lang of langs) {
        const url = `${site.url}?country=${country.id}&lang=${lang}`;

        // Learn mode: snapshot and screenshots.
        for (const set of country.sets) {
          const views = flag('--shots')
            ? ([
                ['desktop', { viewport: { width: 1280, height: 900 }, colorScheme: 'light' as const }],
                ['phone', { ...devices['iPhone 13'], colorScheme: 'dark' as const }],
              ] as const)
            : ([['desktop', { viewport: { width: 1280, height: 900 } }]] as const);
          for (const [view, contextOptions] of views) {
            const context = await browser.newContext(contextOptions);
            const page = await context.newPage();
            page.on('pageerror', (e) => errors.push(`${country.id}/${lang}/${set}/learn: ${e.message}`));
            await page.addInitScript(
              ([k, v]) => {
                localStorage.clear();
                localStorage.setItem(k, v);
              },
              [key, JSON.stringify({ set, mode: 'learn', scope: 'REMOVED_AREA' })] as const,
            );
            await page.goto(url);
            await page.waitForFunction(() => document.querySelector<HTMLElement>('#msg')?.style.display === 'none');
            await page.waitForTimeout(300);
            if (snapshotOnly) {
              if (view === 'desktop') snapshot[`${country.id}/${lang}/${set}`] = await page.evaluate(SNAPSHOT_SCRIPT);
              await context.close();
              continue;
            }
            const flagImage = page.locator('.plate .country-flag');
            // The world page has no plate and no flag.
            const flagOk = entry.kind === 'world' ? !(await flagImage.count()) : await flagImage.evaluate(async (element, expected: string) => {
              const img = element as HTMLImageElement;
              const response = await fetch(img.src);
              const actual = new DOMParser().parseFromString(await response.text(), 'image/svg+xml').documentElement.outerHTML.replace(/>\s+</g, '><');
              const source = new DOMParser().parseFromString(expected, 'image/svg+xml').documentElement.outerHTML.replace(/>\s+</g, '><');
              return img.complete && img.naturalWidth > 0 && response.ok && actual === source &&
                img.alt === '' && img.getAttribute('aria-hidden') === 'true';
            }, readFileSync(new URL(entry.flag ?? ''), 'utf8'), { timeout: 5000 }).catch(() => false);
            if (!flagOk) errors.push(`${country.id}/${lang}/${set}/${view}: missing or incorrect flag`);
            const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
            const width = page.viewportSize()?.width ?? 0;
            if (scrollWidth > width) errors.push(`${country.id}/${lang}/${set}/${view}: horizontal scroll`);
            if (view === 'desktop') {
              const areaFilter = (country.regions?.length ?? 0) > 0 && (set === 'dep' || set === 'city' || (set === 'tel' && !!country.phone.codes));
              if ((await page.locator('#scopeL').isVisible()) !== areaFilter)
                errors.push(`${country.id}/${lang}/${set}: Area filter should be ${areaFilter ? 'shown' : 'hidden'}`);
              const footer = page.locator('#credits');
              if (!(await footer.isVisible()) || (await footer.innerHTML()) !== country.copy[lang].credits) {
                errors.push(`${country.id}/${lang}/${set}: missing or incorrect footer attribution`);
              }
              snapshot[`${country.id}/${lang}/${set}`] = await page.evaluate(SNAPSHOT_SCRIPT);
            }
            if (flag('--shots')) await page.screenshot({ path: join(shotsDir, `${set}-${lang}-${view}.png`) });
            if (view === 'desktop' && entry.kind !== 'world') {
              await checkLocator(page, country, lang, `${country.id}/${lang}/${set}/${view}`, errors);
              if ((set === 'scr' || (set === 'dep' && country.signLang)) && lang === LANGS[0]) await checkGlyphs(page, country, `${country.id}/${set}/glyphs`, errors);
              if (country.relief && set === country.sets[0])
                await checkRelief(page, `${country.id}/${lang}/relief`, flag('--shots') ? join(shotsDir, `relief-${lang}-desktop.png`) : null, errors);
            }
            await context.close();
          }
        }

        if (snapshotOnly) continue;

        // The header on a phone: the locator map fits beside the flag.
        if (entry.kind !== 'world') {
          const context = await browser.newContext({ ...devices['iPhone 13'] });
          const page = await context.newPage();
          page.on('pageerror', (e) => errors.push(`${country.id}/${lang}/phone header: ${e.message}`));
          await page.addInitScript(([k, v]) => localStorage.setItem(k, v), [key, JSON.stringify({ set: country.sets[0], mode: 'learn' })] as const);
          await page.goto(url);
          await page.waitForFunction(() => document.querySelector<HTMLElement>('#msg')?.style.display === 'none');
          await checkLocator(page, country, lang, `${country.id}/${lang}/phone`, errors);
          await context.close();
        }

        // Practice: every kind of every set, a few random answers each.
        const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
        await context.addInitScript(SEED_SCRIPT);
        for (const set of country.sets) {
          for (const kind of KINDS[set]) {
            if (set === 'dep' && kind.startsWith('code') && !country.signLang) continue;
            const page = await context.newPage();
            page.on('pageerror', (e) => errors.push(`${country.id}/${lang}/${set}/${kind}: ${e.message}`));
            await page.addInitScript(
              ([k, v]) => localStorage.setItem(k, v),
              [
                key,
                JSON.stringify({
                  set,
                  mode: 'practice',
                  kind: kind === 'codeFind' ? 'find' : kind === 'codeName' ? 'name' : kind,
                  exact: kind.startsWith('code'),
                  size: '10',
                }),
              ] as const,
            );
            await page.goto(url);
            await page.waitForFunction(() => document.querySelector<HTMLElement>('#msg')?.style.display === 'none');
            const box = (await page.locator('#map').boundingBox())!;
            for (let i = 0; i < 10; i++) {
              if (kind === 'name' || kind === 'codeName') await page.keyboard.press(String(1 + (i % 4)));
              else
                await page.mouse.click(
                  box.x + box.width * (0.3 + ((i * 37) % 40) / 100),
                  box.y + box.height * (0.25 + ((i * 53) % 50) / 100),
                );
              if (await page.locator('#nextBtn').count()) await page.keyboard.press('Enter');
              await page.waitForTimeout(80);
            }
            await page.close();
          }
        }
        await context.close();
        console.log(`${country.id} (${lang}): ${country.sets.join(', ')} checked`);
      }
    }
  } finally {
    await browser.close();
    site.close();
  }

  const snapshotFile = option('--snapshot');
  if (snapshotFile) writeFileSync(snapshotFile, JSON.stringify(snapshot, null, 2) + '\n');
  const compareFile = option('--compare');
  if (compareFile) {
    const before = JSON.parse(readFileSync(compareFile, 'utf8')) as Record<string, unknown>;
    const named = namedChanges(process.env.PR_BODY ?? '');
    const { problems, intended } = compareLearn(before, snapshot, named.sets);
    errors.push(...named.problems, ...problems);
    for (const k of intended) console.log(`\nintended change ${k}\n  ${changedLines(before[k], snapshot[k], 60, 2000).join('\n  ')}`);
  }

  if (errors.length) {
    console.error(`\n${errors.length} problem(s):\n- ${errors.join('\n- ')}`);
    process.exit(1);
  }
  console.log(flag('--tap') ? '\nTouch pass passed.' : '\nSmoke test passed.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
