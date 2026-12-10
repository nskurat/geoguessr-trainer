import { t } from '../../i18n';
import { isGroupSet, pool, setLabel } from '../../services/trainer/items';
import { TipsCard } from './common';
import { LearnInfo } from './InfoCard';
import { ProgressFor } from './ProgressFor';
import type { PanelProps } from './types';

/**
 * The learn-mode prompt card, in reading order: what is being studied, the selection's details, the
 * list to pick from, the country's tips, then Practice and progress (docs/specs/learn-layout.md).
 */
export function LearnPrompt(p: PanelProps) {
  const { ix, settings } = p;
  const { set } = settings;
  const heading =
    !isGroupSet(set) && settings.scope !== 'all'
      ? t('learn.inScope', { set: setLabel(ix, set), area: ix.regionByKey[settings.scope].name })
      : setLabel(ix, set);
  const n = pool(ix, settings, p.placed).length;
  return (
    <>
      <p className="k">{t('learn.heading')}</p>
      <p className="target">
        {heading}
        <small>{t('learn.count', { count: n })}</small>
      </p>
      <LearnInfo {...p} />
      <TipsCard ix={ix} set={set} />
      <div className="row">
        <button className="btn pri" id="go" onClick={p.onPractise}>
          {t('learn.start')}
        </button>
      </div>
      <ProgressFor {...p} />
    </>
  );
}
