import { useState } from 'react';
import { t } from '../../i18n';
import type { ProgressStats } from '../../services/practice/spacedRepetition';

interface Props {
  /** "Your progress in Regions (Find on map)". */
  title: string;
  /** The study set's label, for the confirmation. */
  setName: string;
  stats: ProgressStats;
  /**
   * Changes whenever the panel is redrawn (new settings, answer, selection or language);
   * a pending "are you sure" is dropped then, as in the original.
   */
  redraw: object;
  onReset: () => void;
}

/** Spaced-repetition progress of the set, with a two-step reset (the first press asks to confirm). */
export function ProgressBlock({ title, setName, stats: st, redraw, onReset }: Props) {
  const [armedFor, setArmedFor] = useState<object | null>(null);
  const armed = armedFor === redraw;
  if (!st.total) return null;
  return (
    <>
      <p className="k" style={{ marginTop: 12 }}>
        {title}
      </p>
      <div className="prog">
        <i style={{ width: `${(100 * st.solid) / st.total}%`, background: 'var(--ok)' }}></i>
      </div>
      <div className="stats">
        <span>{t('progress.solid', { solid: st.solid, total: st.total })}</span>
        <span>{t('progress.dueNew', { due: st.due, fresh: st.fresh })}</span>
      </div>
      <p className="hint">{t('progress.hint')}</p>
      <div className="row">
        <button
          className="btn"
          id="srReset"
          style={{ flex: '0 0 auto' }}
          onClick={() => (armed ? onReset() : setArmedFor(redraw))}
        >
          {armed ? t('progress.resetConfirm', { set: setName }) : t('progress.reset')}
        </button>
      </div>
    </>
  );
}
