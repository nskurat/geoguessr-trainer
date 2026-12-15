/*
 * Re-checks every linked photo (cues, landscape zones, world meta) against Commons.
 *
 *   npm run photos:recheck [-- <country>…]
 *
 * Prints only differences, grouped by country and item id: a missing file, a licence that changed or is
 * no longer allowed, a changed author. Exit 1 on a missing or not-allowed file.
 */
import { COUNTRIES } from '../trainer-app/src/data/countries';
import type { CuePhoto } from '../trainer-app/src/types/geo';
import { photoInfo } from './lib/commons';

const only = process.argv.slice(2);
const entries = COUNTRIES.filter((c) => !only.length || only.includes(c.id));
for (const id of only) if (!COUNTRIES.some((c) => c.id === id)) console.log(`unknown country: ${id}`);

let failed = false;
for (const entry of entries) {
  const country = await entry.load();
  const items: { id: string; photos: CuePhoto[] }[] = [
    ...(country.cues ?? []),
    ...(country.meta ?? []),
    ...(country.landscape?.zones ?? []),
  ];
  const files = [...new Set(items.flatMap((i) => i.photos.map((p) => p.file)))];
  if (!files.length) continue;
  const info = new Map((await photoInfo(files)).map((p) => [p.file, p]));
  const lines: string[] = [];
  for (const item of items)
    for (const photo of item.photos) {
      const p = info.get(photo.file);
      if (!p?.exists) {
        lines.push(`  ${item.id}: ${photo.file}: MISSING`);
        failed = true;
        continue;
      }
      if (!p.allowed) {
        lines.push(`  ${item.id}: ${photo.file}: licence not allowed ("${p.licence}")`);
        failed = true;
      } else if (p.licence !== photo.licence) lines.push(`  ${item.id}: ${photo.file}: licence "${photo.licence}" -> "${p.licence}"`);
      if (p.author !== photo.author) lines.push(`  ${item.id}: ${photo.file}: author "${photo.author}" -> "${p.author}"`);
    }
  if (lines.length) console.log(`${country.name} (${country.id}):\n${lines.join('\n')}`);
}
process.exit(failed ? 1 : 0);
