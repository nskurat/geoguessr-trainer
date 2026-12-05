/*
 * Browser smoke test for the built site: `npm run build && npm run smoke -- [country…] [options]`.
 *
 * For every country (default: all in trainer-app/src/data/countries.ts) and interface
 * language, it serves dist/ at its real sub-path and, with Playwright Chromium:
 *   - opens Learn mode for each offered study set and records a text snapshot of the page
 *     (prompt, visible map labels): deterministic, so two builds can be compared; the saved
 *     settings name an area that does not exist (normalised to the whole country), and the
 *     Area filter must show exactly for the departments and cities of a country with regions
 *     (never for Roads); the locator map beside the country picker is labelled and, on a
 *     phone, clear of the flag; the Roads set shows its lines, shields, picker and card;
 *     the map's Relief button (countries with a relief layer) draws a decodable image and its
 *     credit, and a second press removes it;
 *   - plays a short Practice round of every question kind of every set, answering at random
 *     (seeded), and fails on any page error; for Roads it also taps the right road (found
 *     from the shield in the question), then misses to the hint and the reveal, and drives
 *     the map from the keyboard.
 *
 * Options:
 *   --shots              also save screenshots (desktop 1280 light, phone 390 dark) to
 *                        .cache/smoke/<country>/ (git-ignored)
 *   --snapshot <file>    write the Learn-mode text snapshot to <file> (JSON)
 *   --compare <file>     compare against a snapshot written earlier, e.g. from a main build,
 *                        and fail on differences: proves a change left other countries alone
 *
 * Chromium: uses $PLAYWRIGHT_CHROMIUM or /opt/pw-browsers/chromium when present (Claude Code
 * cloud sessions), otherwise Playwright's own browser (`npx playwright install chromium`).
 */
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { extname, join, normalize, resolve } from 'node:path';
import { chromium, devices, type Browser, type Page } from 'playwright';
import { COUNTRIES } from '../trainer-app/src/data/countries';
import type { Country, Road } from '../trainer-app/src/types/geo';
import type { StudySet } from '../trainer-app/src/types/trainer';
import { LANGS } from '../trainer-app/src/types/i18n';
import { DOUBLE_TAP_MS } from '../trainer-app/src/services/trainer/doubleTap';

const BASE = '/geoguessr-trainer/';
const DIST = resolve('dist');
const KINDS: Record<StudySet, string[]> = {
  reg: ['find', 'name'],
  dep: ['find', 'name'],
  suc: ['find', 'name', 'town'],
  city: ['find', 'name', 'dot'],
  riv: ['find', 'name', 'town'],
  tel: ['find', 'name'],
  nom: ['find', 'name', 'town'],
  road: ['find', 'name'],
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
const optionValues = new Set([option('--snapshot'), option('--compare')]);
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
  return {
    prompt: document.querySelector('#prompt').textContent.replace(/\\s+/g, ' ').trim(),
    labels: texts('#labD text, #labR text, #rvl text, #zl text, #lp text, #rds text'),
    dots: [...document.querySelectorAll('#cty g, #tw g')].filter(visible).length,
  };
})()`;

/** The screen point halfway along a road's line, run in the page (a string, like SNAPSHOT_SCRIPT). */
const roadPoint = (id: string) => `(() => {
  const line = document.querySelector('#rd [data-road="' + ${JSON.stringify(id)} + '"] .rk');
  if (!line) return null;
  const p = line.getPointAtLength(line.getTotalLength() / 2);
  // The map's own matrix: a road of a class not drawn yet (display: none) has none of its own.
  const m = document.querySelector('#map').getScreenCTM();
  return m ? { x: m.a * p.x + m.c * p.y + m.e, y: m.b * p.x + m.d * p.y + m.f } : null;
})()`;

/** The ids of the roads drawn now, run in the page. */
const DRAWN_ROADS_SCRIPT = `[...document.querySelectorAll('#rd [data-road]')]
  .filter((g) => getComputedStyle(g).display !== 'none').map((g) => g.getAttribute('data-road'))`;

/** Seeds Math.random in the page so practice rounds are repeatable. */
const SEED_SCRIPT = `(() => { let s = 42; Math.random = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296); })()`;

/** Waits for the map to finish a move: its viewBox is read until it stops changing. */
async function settledViewBox(page: Page): Promise<string> {
  let last = '';
  for (let i = 0; i < 20; i++) {
    const now = (await page.locator('#map').getAttribute('viewBox')) ?? '';
    if (now === last) return now;
    last = now;
    await page.waitForTimeout(120);
  }
  return last;
}

/** Roads in Learn: lines, shields, the picker and the card, and Labels: off clears the shields. */
async function checkRoadLearn(page: Page, country: Country, label: string, errors: string[]): Promise<void> {
  const roads = country.roads?.roads ?? [];
  const refs = new Set(roads.map((r) => r.ref));
  const drawn = await page.evaluate<string[]>(DRAWN_ROADS_SCRIPT);
  const trunk = roads.filter((r) => r.class === 1).length;
  if (drawn.length < trunk) errors.push(`${label}: ${drawn.length} roads drawn, expected at least the ${trunk} of class 1`);
  const shields = await page.locator('#rds .sh text').allTextContents();
  if (!shields.length || shields.some((ref) => !refs.has(ref))) errors.push(`${label}: missing or unknown road shields`);
  if (!(await page.locator('#rdsel').isVisible())) errors.push(`${label}: the Road picker should be shown`);
  if (await page.locator('#rdcls').isVisible()) errors.push(`${label}: the Road class filter should be hidden in Learn`);

  const first = roads[0];
  await page.locator('#rdsel').selectOption(first.id);
  await page.waitForTimeout(300);
  if ((await page.locator('#prompt .sh-badge').first().textContent())?.trim() !== first.ref)
    errors.push(`${label}: choosing ${first.ref} did not open its card`);
  if (!(await page.locator('#rt text').count())) errors.push(`${label}: no towns drawn for ${first.ref}`);

  await page.locator('#labs').selectOption('off');
  await page.waitForTimeout(150);
  if (await page.locator('#rds .sh:visible').count()) errors.push(`${label}: Labels: off should hide the shields`);
}

/** Roads in Practice: the question, the right tap, the misses (hint, reveal) and the keyboard. */
async function checkRoadPractice(page: Page, country: Country, kind: string, label: string, errors: string[]): Promise<void> {
  const roads = country.roads?.roads ?? [];
  const live = async () => ((await page.locator('#live').textContent()) ?? '').trim();
  const asked = async () => {
    const ref = ((await page.locator('#prompt .sh-badge').first().textContent()) ?? '').trim();
    return roads.find((r) => r.ref === ref);
  };
  // Two taps on one spot within DOUBLE_TAP_MS are a double tap (zoom in): space them out.
  let lastClick = 0;
  const click = async (x: number, y: number) => {
    const wait = lastClick + DOUBLE_TAP_MS + 50 - Date.now();
    if (wait > 0) await page.waitForTimeout(wait);
    await page.mouse.click(x, y);
    lastClick = Date.now();
  };
  const tap = async (id: string): Promise<boolean> => {
    const at = await page.evaluate<{ x: number; y: number } | null>(roadPoint(id));
    if (at) await click(at.x, at.y);
    return !!at;
  };
  const advance = async () => {
    const before = await page.locator('#prompt').textContent();
    await page.waitForFunction((b) => document.querySelector('#prompt')?.textContent !== b, before, { timeout: 4000 }).catch(() => undefined);
  };

  if (!(await live())) errors.push(`${label}: the live region announces nothing`);
  if (kind === 'name') {
    const options = await page.locator('#prompt .choices button').count();
    if (options < 4 || options > 5) errors.push(`${label}: ${options} answers offered, expected 4 or 5`);
    if (!(await page.locator('#rd .hi').count())) errors.push(`${label}: the road asked about is not highlighted`);
    return;
  }

  // Step 1 of a find question (the road's class not drawn yet): a tap on its course is near
  // enough, frames it and gives the candidates blank shields. Returns whether there was a step 1.
  let nearSteps = 0;
  const near = async (target: Road): Promise<boolean> => {
    const drawn = await page.evaluate<string[]>(DRAWN_ROADS_SCRIPT);
    if (drawn.includes(target.id)) return false;
    nearSteps++;
    await tap(target.id);
    await page.waitForSelector('#prompt .fb.ok', { timeout: 1500 }).catch(() => null);
    await settledViewBox(page);
    if (!(await page.locator('#rds .sh.blank').count())) errors.push(`${label}: no blank shields after the near tap on ${target.ref}`);
    if (!(await page.evaluate<string[]>(DRAWN_ROADS_SCRIPT)).includes(target.id))
      errors.push(`${label}: ${target.ref} is not drawn after the near tap`);
    return true;
  };

  // A wrong road: a decoy's blank shield when there is one (a framed view leaves most roads off
  // screen), else the i-th other drawn road whose middle is on the map.
  const miss = async (target: Road | undefined, i: number): Promise<boolean> => {
    const box = await page.locator('#map').boundingBox();
    // Shields are pinned to the roads, so a decoy may wear some off screen: take one on the map.
    const decoys = await page.locator(`#rds .sh.blank:not([data-road="${target?.id}"])`).all();
    for (const decoy of decoys) {
      const at = await decoy.boundingBox();
      if (!at || !box || at.x < box.x || at.y < box.y || at.x + at.width > box.x + box.width || at.y + at.height > box.y + box.height)
        continue;
      await click(at.x + at.width / 2, at.y + at.height / 2);
      return true;
    }
    const others: string[] = [];
    for (const id of await page.evaluate<string[]>(DRAWN_ROADS_SCRIPT)) {
      if (id === target?.id) continue;
      const p = await page.evaluate<{ x: number; y: number } | null>(roadPoint(id));
      if (p && box && p.x > box.x && p.x < box.x + box.width && p.y > box.y && p.y < box.y + box.height) others.push(id);
    }
    const other = others[i % Math.max(1, others.length)];
    return !!other && tap(other);
  };

  // Tapping the right road is correct, whatever else is near it.
  for (let i = 0; i < 3; i++) {
    const target = await asked();
    if (!target) {
      errors.push(`${label}: could not find the road asked for`);
      return;
    }
    await near(target);
    if (!(await tap(target.id))) {
      errors.push(`${label}: could not find the road asked for`);
      return;
    }
    const right = await page.waitForSelector('#prompt .fb.ok', { timeout: 1500 }).catch(() => null);
    if (!right) errors.push(`${label}: tapping ${target.ref} was not right`);
    await advance();
  }

  // Wrong roads: the pattern hint after the second miss, the reveal after the third.
  let hinted = false;
  for (let i = 0; i < 8 && !hinted; i++) {
    const target = await asked();
    if (target && (await near(target))) await page.waitForTimeout(100);
    if (!(await miss(target, i))) continue;
    await page.waitForTimeout(120);
    if (await page.locator('#prompt .fb.ok, #prompt .fb.mid').count()) await advance();
    hinted = (await page.locator('#prompt .rhint').count()) > 0;
  }
  if (!nearSteps && roads.some((r) => r.class === 2)) errors.push(`${label}: no find question asked for a regional road (no step 1 seen)`);
  if (!hinted) errors.push(`${label}: no pattern hint after two misses`);
  else {
    const target = await asked();
    await miss(target, 0);
    await page.waitForTimeout(150);
    if (!(await page.locator('#nextBtn').count())) errors.push(`${label}: the target was not revealed after three misses`);
    else await page.keyboard.press('Enter');
  }
  await page.waitForTimeout(300);

  // The keyboard: a crosshair, zoom and pan.
  await page.locator('#map').focus();
  const home = await settledViewBox(page);
  await page.keyboard.press('+');
  const zoomed = await settledViewBox(page);
  if (zoomed === home) errors.push(`${label}: + did not zoom the map`);
  await page.keyboard.press('ArrowRight');
  if ((await settledViewBox(page)) === zoomed) errors.push(`${label}: the arrow key did not pan the map`);
  if (!(await page.locator('#fx .xh').count())) errors.push(`${label}: no crosshair while the map has the keyboard`);
}

/** The locator map: labelled with the country and its area, and clear of the flag. */
async function checkLocator(page: Page, country: Country, lang: (typeof LANGS)[number], label: string, errors: string[]): Promise<void> {
  const locator = page.locator('#locator');
  const text = (await locator.getAttribute('aria-label').catch(() => null)) ?? '';
  const { countryName, area } = country.copy[lang];
  if ((await locator.getAttribute('role')) !== 'img' || !text.includes(countryName) || !text.includes(area ?? '\0'))
    errors.push(`${label}: the locator map is not labelled "${countryName} … ${area}" (got "${text}")`);
  const box = await locator.boundingBox();
  const flag = await page.locator('#countryL .country-flag').boundingBox();
  const wide = (page.viewportSize()?.width ?? 0) > 600;
  const [w, h] = wide ? [64, 48] : [44, 36];
  if (!box || Math.abs(box.width - w) > 1 || Math.abs(box.height - h) > 1)
    errors.push(`${label}: the locator map should be ${w} × ${h} px, is ${box ? `${box.width} × ${box.height}` : 'missing'}`);
  if (box && flag && box.x < flag.x + flag.width && flag.x < box.x + box.width && box.y < flag.y + flag.height && flag.y < box.y + box.height)
    errors.push(`${label}: the locator map overlaps the flag`);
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

async function main(): Promise<void> {
  const countries = COUNTRIES.filter((c) => !wanted.length || wanted.includes(c.id));
  if (!countries.length) throw new Error(`Unknown country: ${wanted.join(', ')}`);
  const site = await serve();
  const browser = await launch();
  const errors: string[] = [];
  const snapshot: Record<string, unknown> = {};

  try {
    for (const entry of countries) {
      const country = await entry.load();
      const shotsDir = join('.cache', 'smoke', country.id);
      if (flag('--shots')) mkdirSync(shotsDir, { recursive: true });
      const key = `geotrainer_${country.id}_settings`;

      for (const lang of LANGS) {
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
            const flagImage = page.locator('#countryL .country-flag');
            const flagOk = await flagImage.evaluate(async (element, expected: string) => {
              const img = element as HTMLImageElement;
              const response = await fetch(img.src);
              const actual = new DOMParser().parseFromString(await response.text(), 'image/svg+xml').documentElement.outerHTML.replace(/>\s+</g, '><');
              const source = new DOMParser().parseFromString(expected, 'image/svg+xml').documentElement.outerHTML.replace(/>\s+</g, '><');
              return img.complete && img.naturalWidth > 0 && response.ok && actual === source &&
                img.alt === '' && img.getAttribute('aria-hidden') === 'true';
            }, readFileSync(new URL(entry.flag), 'utf8')).catch(() => false);
            if (!flagOk) errors.push(`${country.id}/${lang}/${set}/${view}: missing or incorrect flag`);
            const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
            const width = page.viewportSize()?.width ?? 0;
            if (scrollWidth > width) errors.push(`${country.id}/${lang}/${set}/${view}: horizontal scroll`);
            if (view === 'desktop') {
              const areaFilter = (country.regions?.length ?? 0) > 0 && (set === 'dep' || set === 'city');
              if ((await page.locator('#scopeL').isVisible()) !== areaFilter)
                errors.push(`${country.id}/${lang}/${set}: Area filter should be ${areaFilter ? 'shown' : 'hidden'}`);
              const footer = page.locator('#credits');
              if (!(await footer.isVisible()) || (await footer.innerHTML()) !== country.copy[lang].credits) {
                errors.push(`${country.id}/${lang}/${set}: missing or incorrect footer attribution`);
              }
              snapshot[`${country.id}/${lang}/${set}`] = await page.evaluate(SNAPSHOT_SCRIPT);
            }
            if (flag('--shots')) await page.screenshot({ path: join(shotsDir, `${set}-${lang}-${view}.png`) });
            if (view === 'desktop') {
              await checkLocator(page, country, lang, `${country.id}/${lang}/${set}/${view}`, errors);
              if (set === 'road') await checkRoadLearn(page, country, `${country.id}/${lang}/road/learn`, errors);
              if (country.relief && set === country.sets[0])
                await checkRelief(page, `${country.id}/${lang}/relief`, flag('--shots') ? join(shotsDir, `relief-${lang}-desktop.png`) : null, errors);
            }
            await context.close();
          }
        }

        // The header on a phone: the locator map fits beside the flag.
        {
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
            const page = await context.newPage();
            page.on('pageerror', (e) => errors.push(`${country.id}/${lang}/${set}/${kind}: ${e.message}`));
            await page.addInitScript(
              ([k, v]) => localStorage.setItem(k, v),
              [key, JSON.stringify({ set, mode: 'practice', kind, size: '10' })] as const,
            );
            await page.goto(url);
            await page.waitForFunction(() => document.querySelector<HTMLElement>('#msg')?.style.display === 'none');
            const box = (await page.locator('#map').boundingBox())!;
            for (let i = 0; i < 10; i++) {
              if (kind === 'name') await page.keyboard.press(String(1 + (i % 4)));
              else
                await page.mouse.click(
                  box.x + box.width * (0.3 + ((i * 37) % 40) / 100),
                  box.y + box.height * (0.25 + ((i * 53) % 50) / 100),
                );
              if (await page.locator('#nextBtn').count()) await page.keyboard.press('Enter');
              await page.waitForTimeout(80);
            }
            if (set === 'road') {
              // Find takes every class: class 1 is drawn at the full view and answered at once, class 2
              // goes through step 1 (near, then which). Name takes class 1.
              const roadClass = kind === 'find' ? 'all' : '1';
              await page.addInitScript(
                ([k, v]) => localStorage.setItem(k, v),
                [key, JSON.stringify({ set, mode: 'practice', kind, size: '10', roadClass })] as const,
              );
              await page.goto(url);
              await page.waitForFunction(() => document.querySelector<HTMLElement>('#msg')?.style.display === 'none');
              await checkRoadPractice(page, country, kind, `${country.id}/${lang}/road/${kind}`, errors);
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
    for (const [k, v] of Object.entries(before)) {
      if (!(k in snapshot)) continue; // a country not checked this run
      if (JSON.stringify(v) !== JSON.stringify(snapshot[k])) errors.push(`${k}: Learn snapshot differs from ${compareFile}`);
    }
  }

  if (errors.length) {
    console.error(`\n${errors.length} problem(s):\n- ${errors.join('\n- ')}`);
    process.exit(1);
  }
  console.log('\nSmoke test passed.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
