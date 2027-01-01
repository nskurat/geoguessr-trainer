import { t, termFor } from '../../i18n';
import { alsoCodesOf, codeOfItem, codeRows, codesOnly, codesShown, codeWithTown, postcodes, isCueSet, isMetaSet, localCode, localPrefixes, nameOf, patternsIn, setLabel } from '../../services/trainer/items';
import { zoneIdOf } from '../../services/trainer/landscape';
import { hueFill } from '../../services/trainer/mapStyle';
import { CARD_STYLE, HtmlP, Joiner } from './common';
import { CueCard, CueList, CuePhotos, CuesHere } from './Cues';
import { MetaCard, MetaHere, MetaLearn } from './Meta';
import type { PanelProps } from './types';

/** "Region <b>Bretagne</b>" in a card; nothing when the country has no regions. */
function RegionLine({ ix, regionKey }: { ix: PanelProps['ix']; regionKey: string | undefined }) {
  const r = regionKey ? ix.regionByKey[regionKey] : undefined;
  const term = ix.copy.regionTerm;
  if (!r || !term) return null;
  return (
    <p>
      {term.one + ' '}<b>{r.name}</b>
    </p>
  );
}

/** Details of the item selected in learn mode. */
export function InfoCard({ ix, settings, selected, onSelect }: PanelProps) {
  const card = (children: React.ReactNode) => (
    <div className="card info" style={CARD_STYLE}>
      {children}
    </div>
  );
  if (!selected) return card(<p>{t('info.nothing')}</p>);
  const u = selected;
  const d = ix.departmentByCode[u];
  const chip = (id: string, label: React.ReactNode) => (
    <button key={id} data-u={id} onClick={() => onSelect(id)}>
      {label}
    </button>
  );

  if (ix.regionByKey[u]) {
    const r = ix.regionByKey[u];
    const units = termFor(ix.copy.departmentTerm, r.codes.length);
    return card(
      <>
        <h3>{r.name}</h3>
        <HtmlP k="info.region" params={{ capital: r.capital, count: r.codes.length, units }} />
        <div className="chips">
          {r.codes.map((c) => chip(c, (codesShown(ix) ? c + ' ' : '') + ix.departmentByCode[c].name))}
        </div>
      </>,
    );
  }
  if (settings.set === 'tel' && codesOnly(ix)) {
    const code = codeOfItem(u);
    const names = (codes: string[]) => codes.map((c) => chip(c, ix.departmentByCode[c].name));
    if (code)
      return card(
        <>
          <h3>{codeWithTown(ix, code)}</h3>
          <div className="chips">{names(ix.departmentsOfCode[code])}</div>
          {ix.alsoOfCode[code].length > 0 && (
            <>
              <p className="hint">{t('info.codeAlso')}</p>
              <div className="chips">{names(ix.alsoOfCode[code])}</div>
            </>
          )}
        </>,
      );
    if (!d) return null;
    const also = alsoCodesOf(ix, d.code);
    return card(
      <>
        <h3>{nameOf(ix, d.code, 'full')}</h3>
        <p>{t(postcodes(ix) ? 'info.postcodes' : 'info.areaCodes')}</p>
        <div className="chips">{ix.codesOfDepartment[d.code].map((c) => chip('k:' + c, codeWithTown(ix, c)))}</div>
        {also.length > 0 && (
          <>
            <p className="hint">{t('info.codesAlso')}</p>
            <div className="chips">{also.map((c) => chip('k:' + c, codeWithTown(ix, c)))}</div>
          </>
        )}
      </>,
    );
  }
  if (settings.set === 'tel' && d) {
    const z = ix.zoneOfDepartment[d.code];
    const local = localPrefixes(ix, d.code);
    return card(
      <>
        <h3>{nameOf(ix, d.code, 'full')}</h3>
        <HtmlP k="info.landlines" params={{ zone: z, name: ix.phoneZoneById[z].name }} />
        {local.length > 0 && (
          <HtmlP k="info.localPrefixes" params={{ prefixes: local.map((p) => localCode(ix, z, p)).join(', ') }} />
        )}
      </>,
    );
  }
  if (isMetaSet(settings.set)) {
    if (d) return <MetaHere ix={ix} code={d.code} onSelect={onSelect} />;
    if (ix.cueById[u]) return <MetaCard ix={ix} cue={ix.cueById[u]} onSelect={onSelect} />;
  }
  if (isCueSet(settings.set)) {
    if (d) return <CuesHere ix={ix} code={d.code} onSelect={onSelect} />;
    if (ix.cueById[u]) return <CueCard ix={ix} cue={ix.cueById[u]} onSelect={onSelect} />;
  }
  if (settings.set === 'nom' && d) {
    const ps = patternsIn(ix, d.code);
    return card(
      <>
        <h3>{nameOf(ix, d.code, 'full')}</h3>
        <p>{ps.length ? t('info.typicalNameParts') : t('info.noPatterns')}</p>
        <div className="chips">{ps.map((p) => chip(p.id, p.label))}</div>
      </>,
    );
  }
  if (d) {
    const cities = ix.cities.filter((c) => c.code === d.code);
    const { seatLabel, plateLabel, successorLabel } = ix.copy;
    return card(
      <>
        <h3>{nameOf(ix, d.code, 'full')}</h3>
        <p>
          {seatLabel + ' '}<b>{d.prefecture}</b>
        </p>
        <RegionLine ix={ix} regionKey={d.region} />
        {plateLabel && d.plate && (
          <p>
            {plateLabel + ' '}<b>{d.plate}</b>
          </p>
        )}
        {ix.copy.signs && d.signName && (
          <p>
            {ix.copy.signs.label + ' '}<b lang={ix.country.signLang}>{d.signName}</b>
          </p>
        )}
        {successorLabel && ix.successorOf[d.code] && (
          <p>
            {successorLabel + ' '}<b>{ix.successorByKey[ix.successorOf[d.code]].name}</b>
          </p>
        )}
        {cities.length > 0 && <HtmlP k="info.citiesHere" params={{ cities: cities.map((c) => c.name).join(', ') }} />}
      </>,
    );
  }
  if (ix.patternById[u]) {
    const p = ix.patternById[u];
    const towns = p.towns
      .filter((town) => !town.extra)
      .map((town) => town.name)
      .join(', ');
    return card(
      <>
        <h3>{p.label}</h3>
        <p>
          <b>{p.where}</b>
        </p>
        <p>{p.origin}</p>
        <HtmlP k="info.examples" params={{ towns }} style={{ marginTop: 6 }} />
        <p className="hint">{t('info.examplesHint')}</p>
      </>,
    );
  }
  if (ix.riverById[u]) {
    const r = ix.riverById[u];
    return card(
      <>
        <h3>{r.name}</h3>
        <HtmlP
          k={r.lengthIsTotal ? 'info.riverLengthTotal' : 'info.riverLength'}
          params={{ km: r.lengthKm, country: ix.copy.countryName, into: r.flowsInto }}
        />
        <p style={{ marginTop: 6 }}>{t('info.riverTowns')}</p>
        <div className="chips">
          {r.towns.map((id) => (
            <span key={id}>
              <Joiner name={ix.riverTownById[id].name} />
            </span>
          ))}
        </div>
      </>,
    );
  }
  if (ix.cityById[u]) {
    const c = ix.cityById[u];
    const cd = ix.departmentByCode[c.code];
    return card(
      <>
        <h3>{c.name}</h3>
        <p>
          {ix.copy.departmentTerm.one + ' '}
          <b>{(codesShown(ix) ? cd.code + ' ' : '') + cd.name}</b>
        </p>
        <RegionLine ix={ix} regionKey={c.region} />
      </>,
    );
  }
  return card(null);
}

/** A landscape zone's card: linked photos with credit, cues, exceptions, sources. */
function LandCard({ ix, zoneId }: { ix: PanelProps['ix']; zoneId: string }) {
  const zone = ix.landZoneById[zoneId];
  if (!zone) return null;
  return (
    <div className="card info" style={CARD_STYLE}>
      <h3>{zone.name}</h3>
      <CuePhotos photos={zone.photos} alt={zone.alt} linkFile />
      <p className="k">{t('land.cues')}</p>
      <p>{zone.cues}</p>
      <p className="k">{t('land.exceptions')}</p>
      <p>{zone.exceptions}</p>
      <p className="k">{t('land.sources')}</p>
      <p>
        {zone.evidence.map((e, i) => (
          <span key={e.url}>
            {i > 0 && ', '}
            <a href={e.url} target="_blank" rel="noreferrer noopener">
              {e.note ?? new URL(e.url).hostname}
            </a>
          </span>
        ))}
      </p>
    </div>
  );
}

/** Learn mode, the side column: the list to pick from (zone legend, pattern or cue chips); nothing for map-only sets. */
export function LearnList(p: PanelProps) {
  const { ix, settings, selected } = p;
  if (settings.set === 'tel' && codesOnly(ix))
    return (
      <div role="group" aria-label={setLabel(ix, 'tel')} style={{ margin: '12px 0' }}>
        {codeRows(ix, settings.scope).map((row) => (
          <div key={row[0]} className="chips coderow">
            {row.map((c) => (
              <button key={c} data-u={'k:' + c} aria-pressed={'k:' + c === selected} onClick={() => p.onSelect('k:' + c)}>
                {c}
              </button>
            ))}
          </div>
        ))}
      </div>
    );
  if (settings.set === 'tel')
    return (
      <div className="card info" style={CARD_STYLE}>
        <div className="zleg">
          {ix.phoneZones.map((z) => (
            <div key={z.zone}>
              <i style={{ background: hueFill(z.hue) }}></i>
              <span>
                <b>{z.zone}</b>
                {` ${z.name}: ${z.description}`}
              </span>
            </div>
          ))}
        </div>
        <p className="hint">{ix.copy.phoneHint}</p>
      </div>
    );
  if (settings.set === 'nom')
    return (
      <div className="chips" style={{ marginTop: 12 }}>
        {ix.namePatterns.map((pt) => (
          <button
            key={pt.id}
            data-u={pt.id}
            style={pt.id === selected ? { background: 'var(--ink)', color: 'var(--bg)' } : undefined}
            onClick={() => p.onSelect(pt.id)}
          >
            {pt.label}
          </button>
        ))}
      </div>
    );
  if (isMetaSet(settings.set))
    return <MetaLearn ix={ix} settings={settings} selected={selected} onSelect={p.onSelect} onCategory={p.onCategory} />;
  if (isCueSet(settings.set)) return <CueList ix={ix} selected={selected} onSelect={p.onSelect} />;
  if (settings.set === 'land') {
    const picked = selected ? zoneIdOf(selected) : undefined;
    return (
      <>
        <div className="chips" role="group" aria-label={t('land.legend')} style={{ marginTop: 12 }}>
          {ix.landZones.map((z) => (
            <button
              key={z.id}
              className="chip lzchip"
              data-z={z.id}
              aria-pressed={z.id === picked}
              onClick={() => p.onSelect('g:' + z.id)}
            >
              <span className="sw" style={{ background: `hsl(${z.hue} 55% 55%)` }} />
              {z.name}
            </button>
          ))}
        </div>
        <p className="hint">{picked ? t('land.approx') : `${t('land.pick')} ${t('land.approx')}`}</p>
      </>
    );
  }
  return null;
}

/** Learn mode, below the map: the details of what was picked, with room for photos (docs/specs/learn-layout.md). */
export function LearnDetail(p: PanelProps) {
  // Nothing picked yet: no empty strip; the set's heading already says to hover or tap the map.
  if (!p.selected || (p.settings.set === 'tel' && !p.ix.departmentByCode[p.selected] && !codeOfItem(p.selected))) return null;
  if (p.settings.set === 'land') {
    const zone = zoneIdOf(p.selected);
    return zone && p.ix.landZoneById[zone] ? <LandCard key={zone} ix={p.ix} zoneId={zone} /> : null;
  }
  return <InfoCard {...p} />;
}
