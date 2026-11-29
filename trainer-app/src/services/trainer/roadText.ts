/*
 * The words of the Roads set: the find kind's pattern hint, the names of the regions a road
 * crosses, and what the live region announces (docs/specs/roads.md §3).
 */
import { t } from '../../i18n';
import type { Road } from '../../types/geo';
import type { CountryIndex } from '../country/countryIndex';
import { roadPatternHint, type RoadHint, type RoadHintText } from '../roads/hint';
import type { Settings } from '../practice/settings';
import { roadEnds } from './items';
import type { PracticeRound } from './round';

/** The names of the departments (the regions of a road's crossings) of `codes`, in order. */
export const areaNames = (ix: CountryIndex, codes: readonly string[]) =>
  codes.flatMap((c) => ix.departmentByCode[c]?.name ?? []);

/** Sentence builders of the hint in the active language, with the network's rules from the data. */
export const roadHintText = (ix: CountryIndex, road: Pick<Road, 'network'>): RoadHintText => ({
  rule: (id) => ix.roadNetworkById[road.network]?.rules.find((r) => r.id === id)?.text,
  between: (ref, a, b) => t('hint.roadBetween', { ref, a, b }),
  next: (ref, a) => t('hint.roadNext', { ref, a }),
  crosses: (ref, a) => t('hint.roadCrosses', { ref, a }),
  regions: (ref, codes) => t('hint.roadRegions', { ref, areas: areaNames(ix, codes).join(', ') }),
  also: (ref, refs) => t('hint.roadAlso', { ref, refs: refs.join(', ') }),
  join: (parts) => parts.join(t('list.clauses')),
});

const upperFirst = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** The hint for `road` as a sentence, and the roads it pulses. */
export function roadHint(ix: CountryIndex, road: Road): RoadHint {
  const hint = roadPatternHint(road, ix.roads, roadHintText(ix, road));
  return { text: upperFirst(hint.text) + '.', pulse: hint.pulse };
}

/**
 * What a screen reader hears for a road question: the question when it starts, then the
 * latest result (a wrong road, a neutral tap, the hint, the reveal). Empty outside a road
 * practice question. Outcomes are words, never colour alone.
 */
export function roadAnnouncement(ix: CountryIndex, settings: Pick<Settings, 'set' | 'mode' | 'kind'>, r: PracticeRound | null): string {
  if (settings.set !== 'road' || settings.mode !== 'practice' || !r) return '';
  const road = ix.roadById[(r.current ?? r.last) ?? ''];
  if (!road) return '';
  if (settings.kind === 'name') {
    const said = r.feedback
      ? [r.feedback.tone === 'no' ? t('live.wrong') : '', r.feedback.text]
      : [t('live.roadName', { ends: roadEnds(ix, road) })];
    return said.filter(Boolean).join(' ');
  }
  const parts: string[] = [];
  if (r.feedback) {
    if (r.feedback.tone === 'no') parts.push(t('live.wrong'));
    parts.push(r.feedback.text);
  } else parts.push(r.nudge === 'none' ? t('sub.tapRoad') : r.nudge === 'zoom' ? t('sub.roadZoom') : t('live.roadFind', { ref: road.ref }));
  if (r.hint) parts.push(t('hint.label') + ' ' + r.hint);
  return parts.join(' ');
}
