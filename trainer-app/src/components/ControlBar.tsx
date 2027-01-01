import { t } from '../i18n';
import type { MessageKey } from '../i18n/en';
import type { CountryIndex } from '../services/country/countryIndex';
import type { Settings } from '../services/practice/settings';
import { metaView } from '../services/country/countryIndex';
import { areaFilterShown, codesOnly, codesShown, exactQuiz, hasExactCodes, hasSignNames, kindLabel, metaCategories, signQuiz } from '../services/trainer/items';
import type { Mode, QuestionKind } from '../types/trainer';
import { Segmented } from './Segmented';

/** Settings the selects change; `labels` only redraws, the others restart (and maybe re-zoom). */
export type FilterKey = 'scope' | 'river' | 'size' | 'phoneFilter' | 'ask' | 'labels' | 'cat';

interface Props {
  ix: CountryIndex;
  settings: Settings;
  onMode: (mode: Mode) => void;
  /** `exact`: the set's second pair of question types (docs/specs/area-codes.md, sign-names.md). */
  onKind: (kind: QuestionKind, exact: boolean) => void;
  onFilter: (key: FilterKey, value: string) => void;
}

const hidden = (show: boolean) => (show ? undefined : { display: 'none' });
const KINDS: QuestionKind[] = ['find', 'name', 'town', 'dot'];
/** The set's second pair of question types (`exact`): area codes, or districts' sign names. */
type KindValue = QuestionKind | 'codeFind' | 'codeName';

/** Mode, question type and the filters that apply to the current set and mode. */
export function ControlBar({ ix, settings, onMode, onKind, onFilter }: Props) {
  const { set, mode, kind } = settings;
  const practice = mode === 'practice';
  const exactOffered = (set === 'tel' && hasExactCodes(ix)) || (set === 'dep' && hasSignNames(ix));
  const select = (id: string, key: FilterKey, value: string, options: [string, string, boolean?][]) => (
    <select id={id} value={value} onChange={(e) => onFilter(key, e.target.value)}>
      {options.map(([v, label, hide]) => (
        <option key={v} value={v} hidden={hide}>
          {label}
        </option>
      ))}
    </select>
  );
  return (
    <div className="bar">
      <Segmented
        id="modeSeg"
        label={t('bar.mode')}
        options={[
          { value: 'learn', label: t('mode.learn') },
          { value: 'practice', label: t('mode.practice') },
        ]}
        value={mode}
        onChange={onMode}
      />
      <Segmented
        id="kindSeg"
        label={t('bar.kind')}
        hidden={!practice}
        options={[
          ...KINDS.map((k) => ({
            value: k as KindValue,
            label: kindLabel(set, k),
            hidden: (set === 'tel' && codesOnly(ix)) || (k === 'town' && set !== 'riv' && set !== 'nom' && set !== 'suc') || (k === 'dot' && set !== 'city'),
          })),
          { value: 'codeFind', label: kindLabel(set, 'find', true), hidden: !exactOffered },
          { value: 'codeName', label: kindLabel(set, 'name', true), hidden: !exactOffered },
        ]}
        value={exactQuiz(ix, settings) || signQuiz(ix, settings) ? (kind === 'name' ? 'codeName' : 'codeFind') : kind}
        onChange={(v: KindValue) =>
          v === 'codeFind' || v === 'codeName' ? onKind(v === 'codeName' ? 'name' : 'find', true) : onKind(v, false)
        }
      />
      <label className="l" id="scopeL" style={hidden(areaFilterShown(ix, set))}>
        <span>{t('ctl.area')}</span>
        {select('scope', 'scope', settings.scope, [
          ['all', ix.copy.allAreas],
          ...ix.regions.map((r): [string, string] => [r.key, r.name]),
        ])}
      </label>
      <label className="l" id="rselL" style={hidden(set === 'riv' && (mode === 'learn' || kind === 'town'))}>
        <span>{t('ctl.river')}</span>
        {select('rsel', 'river', settings.river, [
          ['all', t('ctl.allRivers')],
          ...ix.rivers.map((r): [string, string] => [r.id, r.name]),
        ])}
      </label>
      <label className="l" id="catL" style={hidden(set === 'meta' && practice)}>
        <span>{t('ctl.category')}</span>
        {select('cat', 'cat', settings.cat, [
          ['all', t('ctl.all')],
          ...metaCategories(metaView(ix)).map((c): [string, string] => [c, t(`cat.${c}` as MessageKey)]),
        ])}
      </label>
      <label className="l" id="sizeL" style={hidden(practice)}>
        <span>{t('ctl.round')}</span>
        {select('size', 'size', settings.size, [
          ['10', '10'],
          ['20', '20'],
          ['40', '40'],
          ['all', t('ctl.all')],
        ])}
      </label>
      <label
        className="l"
        id="telfL"
        style={hidden(set === 'tel' && practice && kind === 'name' && !exactQuiz(ix, settings) && ix.borderDepartments.length > 0)}
      >
        <span id="telfLabel">{ix.copy.departmentTerm.many}</span>
        {select('telf', 'phoneFilter', settings.phoneFilter, [
          ['border', t('ctl.nearBorders')],
          ['all', t('ctl.all')],
        ])}
      </label>
      <label className="l" id="askL" style={hidden(set === 'dep' && practice && codesShown(ix))}>
        <span>{t('ctl.askBy')}</span>
        {select('ask', 'ask', settings.ask, [
          ['name', t('ctl.askName')],
          ['num', t('ctl.askNumber')],
          ['mix', t('ctl.askMixed')],
        ])}
      </label>
      <label className="l" id="labL" style={hidden(set === 'dep' && mode === 'learn')}>
        <span>{t('ctl.labels')}</span>
        {select('labs', 'labels', settings.labels, [
          ['auto', t('ctl.labelsAuto')],
          // Department numbers only mean something where codes are shown.
          ['num', t('ctl.labelsNumbers'), !codesShown(ix)],
          ['name', t('ctl.labelsNames')],
          ['sign', ix.copy.signs?.label ?? '', !hasSignNames(ix)],
          ['off', t('ctl.labelsOff')],
        ])}
      </label>
    </div>
  );
}
