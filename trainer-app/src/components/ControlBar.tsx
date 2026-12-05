import { t } from '../i18n';
import type { CountryIndex } from '../services/country/countryIndex';
import type { Settings } from '../services/practice/settings';
import { areaFilterShown, codesShown, kindLabel, roadClassShown } from '../services/trainer/items';
import type { Mode, QuestionKind } from '../types/trainer';
import { Segmented } from './Segmented';

/** Settings the selects change; `labels` only redraws, the others restart (and maybe re-zoom). */
export type FilterKey = 'scope' | 'river' | 'road' | 'roadClass' | 'size' | 'phoneFilter' | 'ask' | 'labels';

interface Props {
  ix: CountryIndex;
  settings: Settings;
  onMode: (mode: Mode) => void;
  onKind: (kind: QuestionKind) => void;
  onFilter: (key: FilterKey, value: string) => void;
}

const hidden = (show: boolean) => (show ? undefined : { display: 'none' });
const KINDS: QuestionKind[] = ['find', 'name', 'town', 'dot'];

/** The Road picker's options: "All roads", then the roads grouped by network and class, in data order. */
function roadGroups(ix: CountryIndex) {
  const groups: { key: string; label: string; roads: { id: string; ref: string }[] }[] = [];
  for (const r of ix.roads) {
    const key = r.network + '|' + r.class;
    let g = groups.find((x) => x.key === key);
    if (!g) {
      const network = ix.roadNetworkById[r.network];
      g = { key, label: t('road.group', { network: network?.label ?? r.network, class: t(`road.class${r.class}`) }), roads: [] };
      groups.push(g);
    }
    g.roads.push({ id: r.id, ref: r.ref });
  }
  return groups;
}

/** Mode, question type and the filters that apply to the current set and mode. */
export function ControlBar({ ix, settings, onMode, onKind, onFilter }: Props) {
  const { set, mode, kind } = settings;
  const practice = mode === 'practice';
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
        options={KINDS.map((k) => ({
          value: k,
          label: kindLabel(set, k),
          hidden: (k === 'town' && set !== 'riv' && set !== 'nom' && set !== 'suc') || (k === 'dot' && set !== 'city'),
        }))}
        value={kind}
        onChange={onKind}
      />
      <label className="l" id="scopeL" style={hidden(areaFilterShown(ix, set, mode))}>
        <span>{t('ctl.area')}</span>
        {select('scope', 'scope', settings.scope, [
          ['all', ix.copy.allAreas],
          ...ix.regions.map((r): [string, string] => [r.key, r.name]),
        ])}
      </label>
      {ix.roads.length > 0 && (
        <>
          <label className="l" id="rdselL" style={hidden(set === 'road' && mode === 'learn')}>
            <span>{t('ctl.road')}</span>
            <select id="rdsel" value={settings.road} onChange={(e) => onFilter('road', e.target.value)}>
              <option value="all">{t('ctl.allRoads')}</option>
              {roadGroups(ix).map((g) => (
                <optgroup key={g.key} label={g.label}>
                  {g.roads.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.ref}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <label className="l" id="rdclsL" style={hidden(roadClassShown(ix, set, mode))}>
            <span>{t('ctl.roadClass')}</span>
            {select('rdcls', 'roadClass', settings.roadClass, [
              ['all', t('ctl.all')],
              ...[...new Set(ix.roads.map((r) => r.class))]
                .sort()
                .map((c): [string, string] => [String(c), t(`road.class${c}`)]),
            ])}
          </label>
        </>
      )}
      <label className="l" id="rselL" style={hidden(set === 'riv' && (mode === 'learn' || kind === 'town'))}>
        <span>{t('ctl.river')}</span>
        {select('rsel', 'river', settings.river, [
          ['all', t('ctl.allRivers')],
          ...ix.rivers.map((r): [string, string] => [r.id, r.name]),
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
        style={hidden(set === 'tel' && practice && kind === 'name' && ix.borderDepartments.length > 0)}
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
      <label className="l" id="labL" style={hidden((set === 'dep' || set === 'road') && mode === 'learn')}>
        <span>{t('ctl.labels')}</span>
        {select('labs', 'labels', set === 'road' && settings.labels !== 'off' ? 'auto' : settings.labels, [
          ['auto', t('ctl.labelsAuto')],
          // Department numbers only mean something where codes are shown; roads have shields or none.
          ['num', t('ctl.labelsNumbers'), !codesShown(ix) || set === 'road'],
          ['name', t('ctl.labelsNames'), set === 'road'],
          ['off', t('ctl.labelsOff')],
        ])}
      </label>
    </div>
  );
}
