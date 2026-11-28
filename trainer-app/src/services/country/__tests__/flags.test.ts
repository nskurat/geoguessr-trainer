import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import { validateFlags } from '../../../../../scripts/validate-flags';

describe('registry flags', () => {
  const data = mkdtempSync(join(tmpdir(), 'trainer-flags-'));
  afterEach(() => rmSync(data, { recursive: true, force: true }));

  it('requires every registry flag file and its matching URL', () => {
    const flag = join(data, 'example', 'flag.svg');
    const entry = { id: 'example', flag: pathToFileURL(flag).href };
    expect(validateFlags([entry], data)).toEqual(['example: missing flag.svg']);
    mkdirSync(join(data, 'example'));
    writeFileSync(flag, '<svg/>');
    expect(validateFlags([entry], data)).toEqual([]);
    expect(validateFlags([{ ...entry, flag: '' }], data)).toEqual(['example: registry flag must reference its flag.svg']);
  });
});
