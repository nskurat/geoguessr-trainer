/**
 * The Unicode letters each sign-line language must use (docs/specs/scripts.md §4): the validator
 * checks that a sample is written in its item's script, and the smoke test renders one letter of
 * each to catch a missing font. Latin-script languages must contain Latin letters and nothing else.
 */
const BLOCKS: Record<string, RegExp> = {
  hi: /[ऀ-ॿ]/,
  mr: /[ऀ-ॿ]/,
  ne: /[ऀ-ॿ]/,
  pa: /[਀-੿]/,
  gu: /[઀-૿]/,
  bn: /[ঀ-৿]/,
  as: /[ঀ-৿]/,
  or: /[଀-୿]/,
  ta: /[஀-௿]/,
  te: /[ఀ-౿]/,
  kn: /[ಀ-೿]/,
  ml: /[ഀ-ൿ]/,
  'mni-Mtei': /[ꯀ-꯿]/,
  ur: /[؀-ۿ]/,
  bo: /[ༀ-࿿]/,
};
const LATIN_LANGS = new Set(['en', 'lus', 'kha', 'grt']);
/** Anything but Latin letters, digits, punctuation and spaces. */
const NON_LATIN = /[^\p{Script=Latin}\p{N}\p{P}\p{Zs}]/u;

/** The languages a sample may be tagged with. */
export const SAMPLE_LANGS: readonly string[] = [...Object.keys(BLOCKS), ...LATIN_LANGS];

/** Whether `text` is written in the script that `lang` uses. */
export function inScriptOf(lang: string, text: string): boolean {
  if (LATIN_LANGS.has(lang)) return /[A-Za-z]/.test(text) && !NON_LATIN.test(text);
  return BLOCKS[lang]?.test(text) ?? false;
}
