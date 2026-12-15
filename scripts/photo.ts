/*
 * Looks up Commons files for a photos entry (cues, landscape zones, world meta).
 *
 *   npm run photo -- "<File>" […]
 *
 * Prints a ready-to-paste JSON CuePhoto per file (licenceUrl omitted for public domain / CC0), or a
 * problem line (missing file, licence not allowed), and downloads a 500 px preview to
 * .cache/photos/<name>.jpg. Exit 1 if any file has a problem. Titles are given without "File:".
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { commonsFetch, noLicenceUrl, photoInfo, previewUrl, safeName } from './lib/commons';
import { ROOT } from './lib/naturalEarth';

const files = process.argv.slice(2).map((f) => f.replace(/^File:/, '').trim()).filter(Boolean);
if (!files.length) {
  console.error('usage: npm run photo -- "<File>" […]');
  process.exit(1);
}
const dir = join(ROOT, '.cache', 'photos');
mkdirSync(dir, { recursive: true });

let failed = false;
for (const p of await photoInfo(files)) {
  if (!p.exists) {
    console.log(`PROBLEM ${p.file}: not found on Commons`);
    failed = true;
    continue;
  }
  if (!p.allowed) {
    console.log(`PROBLEM ${p.file}: licence not allowed ("${p.licence}"${p.licenceUrl ? '' : ', no licence URL'})`);
    failed = true;
    continue;
  }
  const entry: Record<string, string> = { file: p.file, author: p.author, licence: p.licence };
  if (p.licenceUrl && !noLicenceUrl(p.licence)) entry.licenceUrl = p.licenceUrl;
  console.log(JSON.stringify(entry));
  const res = await commonsFetch(previewUrl(p.file, 500));
  if (!res.ok) {
    console.log(`PROBLEM ${p.file}: preview download failed (HTTP ${res.status})`);
    failed = true;
    continue;
  }
  const path = join(dir, `${safeName(p.file)}.jpg`);
  writeFileSync(path, Buffer.from(await res.arrayBuffer()));
  console.log(`  ${p.width}x${p.height}  preview: ${path}`);
}
process.exit(failed ? 1 : 0);
