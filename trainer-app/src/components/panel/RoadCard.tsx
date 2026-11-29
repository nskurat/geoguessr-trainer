import { t } from '../../i18n';
import { altRefLines } from '../../services/roads/numbers';
import { areaNames } from '../../services/trainer/roadText';
import type { Road } from '../../types/geo';
import { HtmlP } from './common';
import type { PanelProps } from './types';

/** A shield as plain markup (the card and the practice prompt); the colour comes from the network's data. */
export function ShieldBadge({ ix, road }: { ix: PanelProps['ix']; road: Pick<Road, 'ref' | 'network'> }) {
  return <span className={'sh-badge ' + (ix.roadNetworkById[road.network]?.shield ?? 'white')}>{road.ref}</span>;
}

/**
 * Where a road sits in the numbering (docs/specs/roads.md §2): its shield and network, the
 * rules that place it, its neighbours in the pattern, its ends, towns and regions, then its
 * other numbers. All text is the data's, in the active language.
 */
export function RoadCard({ ix, road, onSelect }: { ix: PanelProps['ix']; road: Road; onSelect: (id: string) => void }) {
  const network = ix.roadNetworkById[road.network];
  const rules = road.rules.flatMap((id) => {
    const text = network?.rules.find((r) => r.id === id)?.text;
    return text ? [{ id, text }] : [];
  });
  const [a, b] = road.between.map((id) => ix.roadById[id]?.ref).filter((ref): ref is string => !!ref);
  const crosses = road.crosses.flatMap((id) => ix.roadById[id]?.ref ?? []);
  const townName = (id: string) => ix.roadTownById[id]?.name;
  const route = { from: townName(road.from), to: townName(road.to) };
  const alts = altRefLines(road, townName);
  const current = alts.filter((x) => x.kind !== 'former');
  const former = alts.filter((x) => x.kind === 'former').map((x) => x.ref);
  return (
    <>
      <div className="rhead">
        <ShieldBadge ix={ix} road={road} />
        <p>
          <b>{network?.label}</b>
          {' · ' + t(`road.class${road.class}`)}
          <br />
          <span className="mute">{network?.sign}</span>
        </p>
      </div>
      {rules.length > 0 && (
        <p style={{ marginTop: 6 }}>
          {t('info.roadRules') + ' '}
          {rules.map((rule, i) => (
            <span key={rule.id}>
              {i > 0 && <br />}
              {rule.text}
            </span>
          ))}
        </p>
      )}
      {a && b && <HtmlP k="info.roadBetween" params={{ a, b }} />}
      {a && !b && <HtmlP k="info.roadNext" params={{ a }} />}
      {crosses.length > 0 && <HtmlP k="info.roadCrosses" params={{ refs: crosses.join(', ') }} />}
      <HtmlP
        k={road.lengthKm ? 'info.roadRoute' : 'info.roadRouteShort'}
        params={{ ...route, km: road.lengthKm ?? 0 }}
        style={{ marginTop: 6 }}
      />
      <p style={{ marginTop: 6 }}>{t('info.roadTowns')}</p>
      <div className="chips">
        {road.towns.map((id) => (
          <span key={id}>{townName(id)}</span>
        ))}
      </div>
      {road.codes.length > 0 && <HtmlP k="info.roadAreas" params={{ areas: areaNames(ix, road.codes).join(', ') }} style={{ marginTop: 6 }} />}
      {current.length > 0 && (
        <>
          <p style={{ marginTop: 6 }}>{t('info.roadAlso')}</p>
          {current.map((x) => (
            <HtmlP
              key={x.ref + (x.from ?? '')}
              k={!x.from ? 'info.roadAltWhole' : x.from === x.to ? 'info.roadAltAt' : 'info.roadAltStretch'}
              params={{ ref: x.ref, from: x.from ?? '', to: x.to ?? '', at: x.from ?? '' }}
            />
          ))}
        </>
      )}
      {former.length > 0 && <HtmlP k="info.roadFormer" params={{ refs: former.join(', ') }} />}
      <div className="chips" style={{ marginTop: 8 }}>
        {[...new Set([...road.between, ...road.crosses])]
          .filter((id) => ix.roadById[id])
          .map((id) => (
            <button key={id} data-u={id} onClick={() => onSelect(id)}>
              {ix.roadById[id].ref}
            </button>
          ))}
      </div>
    </>
  );
}

/** What the card says before a road is chosen, and how to reach the deeper classes. */
export function RoadCardEmpty({ ix }: { ix: PanelProps['ix'] }) {
  return (
    <>
      <p>{t('info.roadNone')}</p>
      {new Set(ix.roads.map((r) => r.class)).size > 1 && <p className="hint">{t('map.zoomRoads')}</p>}
    </>
  );
}
