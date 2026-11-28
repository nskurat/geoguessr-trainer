import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export function validateFlags(entries: { id: string; flag: string }[], dataDir: string): string[] {
  return entries.flatMap(({ id, flag }) => {
    const path = join(dataDir, id, 'flag.svg');
    if (!existsSync(path) || !statSync(path).isFile()) return [`${id}: missing flag.svg`];
    if (flag !== pathToFileURL(path).href) return [`${id}: registry flag must reference its flag.svg`];
    return [];
  });
}
