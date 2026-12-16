/*
 * The numbers a photo PR body needs, so nobody counts by hand: per category the items with their
 * confidence and photo count, items with one photo, licence and host counts, items with an NC photo.
 *
 *   npm run photos:summary -- <country>
 *
 * Prints Markdown, ready to paste. Works for any country with cues, zones or meta.
 */
import { COUNTRIES } from '../trainer-app/src/data/countries';
import { isFlickr } from '../trainer-app/src/services/trainer/photos';
import type { CuePhoto } from '../trainer-app/src/types/geo';

const id = process.argv[2];
const entry = COUNTRIES.find((c) => c.id === id);
if (!entry) {
  console.error(`usage: npm run photos:summary -- <country>   (countries: ${COUNTRIES.map((c) => c.id).join(', ')})`);
  process.exit(1);
}
const country = await entry.load();
const items: { id: string; category: string; confidence: string; core: string[]; photos: CuePhoto[] }[] = [
  ...(country.cues ?? []),
  ...(country.meta ?? []),
  ...(country.landscape?.zones ?? []).map((z) => ({ ...z, category: 'zones', core: [] })),
];
const photos = items.flatMap((i) => i.photos);
const count = (keys: string[]) =>
  [...keys.reduce((m, k) => m.set(k, (m.get(k) ?? 0) + 1), new Map<string, number>())]
    .sort((a, b) => b[1] - a[1])
    .map(([k, n]) => `${k} ×${n}`)
    .join(', ');

console.log(`**${items.length} items, ${photos.length} photos** (${count(items.map((i) => `${i.photos.length} photo${i.photos.length > 1 ? 's' : ''}`))})\n`);
console.log('| Category | H | M / other |\n|---|---|---|');
for (const cat of [...new Set(items.map((i) => i.category))]) {
  const of = (h: boolean) =>
    items
      .filter((i) => i.category === cat && (i.confidence === 'H' || i.confidence === 'high') === h)
      .map((i) => `${i.id} (${i.photos.length})`)
      .join(', ') || '—';
  console.log(`| ${cat} | ${of(true)} | ${of(false)} |`);
}
const one = items.filter((i) => i.photos.length < 2).map((i) => i.id);
console.log(`\n- **One photo:** ${one.join(', ') || 'none'}`);
console.log(`- **Licences:** ${count(photos.map((p) => p.licence.replace(/ \d.*$/, '')))}`);
console.log(`- **Hosts:** ${count(photos.map((p) => (isFlickr(p) ? 'Flickr' : 'Commons')))}`);
// NC photos stay only while the site is non-commercial (docs/licensing.md "Linked photos").
const nc = items.filter((i) => i.photos.some((p) => p.licence.includes('-NC'))).map((i) => i.id);
console.log(`- **Non-commercial (NC):** ${nc.join(', ') || 'none'}`);
