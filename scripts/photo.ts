/*
 * Looks up photos for a photos entry (cues, landscape zones, world meta): Commons files or Flickr photo
 * pages (docs/specs/photo-sources.md).
 *
 *   npm run photo -- "<File>" "https://www.flickr.com/photos/<owner>/<id>/" […]
 *
 * Prints a ready-to-paste JSON CuePhoto per photo (licenceUrl omitted for public domain / CC0), or a
 * problem line (missing, licence not allowed), and downloads a 500 px preview to
 * .cache/photos/<name>.jpg. Exit 1 if any photo has a problem. Commons titles are given without "File:".
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { photoUrl } from '../trainer-app/src/services/trainer/photos';
import { commonsFetch, noLicenceUrl, photoInfo, previewUrl, safeName, type PhotoInfo } from './lib/commons';
import { flickrInfo, isFlickrPage, type FlickrInfo } from './lib/flickr';
import { ROOT } from './lib/naturalEarth';

const args = process.argv.slice(2).map((f) => f.replace(/^File:/, '').trim()).filter(Boolean);
if (!args.length) {
  console.error('usage: npm run photo -- "<Commons file>" "<Flickr photo page>" […]');
  process.exit(1);
}
const dir = join(ROOT, '.cache', 'photos');
mkdirSync(dir, { recursive: true });

const flickr = args.filter(isFlickrPage);
const infos: (PhotoInfo | FlickrInfo)[] = [
  ...(await photoInfo(args.filter((a) => !isFlickrPage(a)))),
  ...(await Promise.all(flickr.map(flickrInfo))),
];

let failed = false;
for (const p of infos) {
  const host = 'page' in p ? 'Flickr' : 'Commons';
  if (!p.exists) {
    console.log(`PROBLEM ${p.file}: not found on ${host}`);
    failed = true;
    continue;
  }
  if (!p.allowed) {
    console.log(`PROBLEM ${p.file}: licence not allowed ("${p.licence}"${p.licenceUrl ? '' : ', no licence URL'})`);
    failed = true;
    continue;
  }
  const entry: Record<string, string> = { file: p.file };
  if ('page' in p) entry.page = p.page;
  Object.assign(entry, { author: p.author, licence: p.licence });
  if (p.licenceUrl && !noLicenceUrl(p.licence)) entry.licenceUrl = p.licenceUrl;
  console.log(JSON.stringify(entry));
  const url = 'page' in p ? photoUrl(p, 'card') : previewUrl(p.file, 500);
  const res = await commonsFetch(url);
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
