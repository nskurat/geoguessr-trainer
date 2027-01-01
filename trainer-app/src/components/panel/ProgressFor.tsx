import { t } from '../../i18n';
import { codesOnly, signQuiz, exactQuiz, kindLabel, placedDepartments, pool, setLabel } from '../../services/trainer/items';
import { ProgressBlock } from './ProgressBlock';
import type { PanelProps } from './types';

/** The set's progress: phone zones in learn mode count by department, otherwise the current pool. */
export function ProgressFor(p: PanelProps) {
  const { ix, settings, placed } = p;
  const items =
    settings.mode === 'learn' && settings.set === 'tel' && !codesOnly(ix)
      ? placedDepartments(ix, placed).map((d) => d.code)
      : pool(ix, settings, placed);
  const name = setLabel(ix, settings.set);
  const kindText = settings.mode === 'practice' ? ' (' + kindLabel(settings.set, settings.kind, exactQuiz(ix, settings) || signQuiz(ix, settings)) + ')' : '';
  return (
    <ProgressBlock
      title={t('progress.title', { set: name }) + kindText}
      setName={name}
      stats={p.stats(items)}
      redraw={p.redraw}
      onReset={p.onResetProgress}
    />
  );
}
