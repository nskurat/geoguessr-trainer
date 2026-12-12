import { useState, type KeyboardEvent } from 'react';
import { t } from '../../i18n';
import type { ScriptSample } from '../../types/geo';

/**
 * The Scripts set (docs/specs/scripts.md §5–6): sign lines drawn as plain text in the device's
 * font for their script, never as a coloured road sign that would hint at a state.
 */

/*
 * Meitei Mayek is missing on some phones: a bundled subset of Noto Sans Meetei Mayek (OFL, notice
 * beside it) covers its block. The browser fetches it only when a Meitei letter is drawn. Registered
 * here rather than in index.css, where the dev server would not resolve its URL under the base path.
 */
if (typeof FontFace !== 'undefined' && typeof document !== 'undefined' && document.fonts) {
  const url = new URL('../../assets/fonts/meetei-mayek-subset.woff2', import.meta.url).href;
  document.fonts.add(new FontFace('Sign Meetei Mayek', `url(${url}) format('woff2')`, { unicodeRange: 'U+ABC0-ABFF', display: 'swap' }));
}

/** The sample `samples[(start + i) % n]`: which line a question shows. */
export const sampleAt = (samples: ScriptSample[], start: number) => samples[((start % samples.length) + samples.length) % samples.length];

/** One sign line, tagged with its language and direction. */
export function SignLine({ sample, className }: { sample: ScriptSample; className?: string }) {
  return (
    <span className={className ?? 'sign-line'} lang={sample.lang} dir={sample.dir ?? 'ltr'}>
      {sample.text}
    </span>
  );
}

interface SignBoxProps {
  samples: ScriptSample[];
  /** The sample shown first. */
  start?: number;
  /** Shows the transliteration and meaning (Learn, or a Practice question once answered). */
  reveal: boolean;
  /** Learn: ‹ n / total › steps through the samples (buttons and ← →). */
  stepper: boolean;
}

/** A plate with one sign line, its transliteration and meaning. */
export function SignBox({ samples, start = 0, reveal, stepper }: SignBoxProps) {
  const [step, setStep] = useState(0);
  const n = samples.length;
  const i = (((start + step) % n) + n) % n;
  const sample = samples[i];
  const go = (d: number) => setStep((s) => s + d);
  const onKey = (e: KeyboardEvent) => {
    if (!stepper || n < 2) return;
    if (e.key === 'ArrowLeft') go(-1);
    else if (e.key === 'ArrowRight') go(1);
    else return;
    e.preventDefault();
  };
  return (
    <div className="sign" onKeyDown={onKey}>
      <SignLine sample={sample} />
      {reveal && (
        <>
          <span className="sign-translit">{sample.translit}</span>
          <span className="sign-meaning">{sample.meaning}</span>
        </>
      )}
      {stepper && n > 1 && (
        <span className="sign-step">
          <button type="button" onClick={() => go(-1)} aria-label={t('sign.prev')}>
            ‹
          </button>
          <span>{t('sign.sample', { n: i + 1, total: n })}</span>
          <button type="button" onClick={() => go(1)} aria-label={t('sign.next')}>
            ›
          </button>
        </span>
      )}
    </div>
  );
}

/** "Map → sign": a choice tile with one line, labelled by its number. */
export function SignTile({ sample, n, onClick }: { sample: ScriptSample; n: number; onClick: () => void }) {
  return (
    <button type="button" className="sign sign-tile" onClick={onClick} aria-label={t('sign.tile', { n })}>
      <SignLine sample={sample} />
    </button>
  );
}
