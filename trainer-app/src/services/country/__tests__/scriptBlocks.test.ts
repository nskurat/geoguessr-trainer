import { describe, expect, it } from 'vitest';
import { inScriptOf } from '../scriptBlocks';

describe('inScriptOf', () => {
  it('matches a line to the script of its language', () => {
    expect(inScriptOf('hi', 'पुलिस थाना')).toBe(true);
    expect(inScriptOf('mr', 'शाळा')).toBe(true);
    expect(inScriptOf('pa', 'पुलिस थाना')).toBe(false);
    expect(inScriptOf('as', 'ৰাজ্যিক চৰকাৰ')).toBe(true);
    expect(inScriptOf('mni-Mtei', 'ꯂꯝꯕꯤ')).toBe(true);
    expect(inScriptOf('ur', 'خوش آمدید')).toBe(true);
    expect(inScriptOf('ta', 'அரசு')).toBe(true);
    expect(inScriptOf('kn', 'அரசு')).toBe(false);
  });

  it('takes Latin-script languages only in Latin letters', () => {
    expect(inScriptOf('kha', 'Khublei')).toBe(true);
    expect(inScriptOf('lus', 'Sorkar')).toBe(true);
    expect(inScriptOf('lus', 'সরকার')).toBe(false);
    expect(inScriptOf('lus', 'Sorkar সরকার')).toBe(false);
  });

  it('rejects an unknown language', () => {
    expect(inScriptOf('xx', 'abc')).toBe(false);
  });
});
