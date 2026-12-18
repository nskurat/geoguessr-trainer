/*
 * Checks every linked GeoGuessr map (data/<country>/maps.json) against GeoGuessr.
 *
 *   npm run maps:check [-- <country>…]
 *
 * Prints only differences: a map that is gone or unpublished, or whose name, author or size changed.
 * Exit 1 on a gone map. The endpoint is undocumented, so only this script calls it, never the site.
 */
import { COUNTRIES } from '../trainer-app/src/data/countries';

interface GeoMap {
  name: string;
  published: boolean;
  banned: boolean;
  coordinateCount: string;
  creator: { nick: string } | null;
}

const only = process.argv.slice(2);
for (const id of only)
  if (!COUNTRIES.some((c) => c.id === id)) {
    console.error(`unknown country: ${id}`);
    process.exit(1);
  }

const tidy = (s: string) => s.replace(/\s+/g, ' ').trim();

let failed = false;
let checked = 0;
for (const entry of COUNTRIES.filter((c) => !only.length || only.includes(c.id))) {
  const { maps } = await entry.load();
  const lines: string[] = [];
  for (const m of maps) {
    checked++;
    const r = await fetch(`https://www.geoguessr.com/api/maps/${m.id}`, { signal: AbortSignal.timeout(20_000) });
    if (!r.ok && r.status !== 404) throw new Error(`GeoGuessr answered ${r.status} for ${m.id}: try again later`);
    const now = r.ok ? ((await r.json()) as GeoMap) : null;
    if (!now?.published || now.banned) {
      lines.push(`  GONE ${m.name} (${m.id})`);
      failed = true;
      continue;
    }
    if (tidy(now.name) !== m.name) lines.push(`  ${m.id}: name "${m.name}" -> "${tidy(now.name)}"`);
    if (now.coordinateCount !== m.size) lines.push(`  ${m.name}: size ${m.size} -> ${now.coordinateCount}`);
    const by = now.creator?.nick.trim() ?? 'GeoGuessr';
    if (m.by && by !== m.by) lines.push(`  ${m.name}: author "${m.by}" -> "${by}"`);
  }
  if (lines.length) console.log(`${entry.name.en} (${entry.id}):\n${lines.join('\n')}`);
}
console.log(`${checked} maps checked`);
process.exit(failed ? 1 : 0);
