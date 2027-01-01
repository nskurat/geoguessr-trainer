import { useState } from 'react';
import { t } from '../../i18n';
import type { MessageKey } from '../../i18n/en';
import { compareItem, metaCategories, metaIn } from '../../services/trainer/items';
import type { Cue, CuePhoto as Photo, MetaCategory } from '../../types/geo';
import { Segmented } from '../Segmented';
import { CARD_STYLE } from './common';
import { CuePhoto, PhotoCredit, PhotoDialog, StreetView } from './Cues';
import type { PanelProps } from './types';

/**
 * The world page's Country meta set in the panel (docs/specs/country-meta.md §4–5): the Learn
 * grid of a category's photos, an item's card, a country's items, and the wrong-tap comparison.
 */

const catLabel = (c: string) => t(`cat.${c}` as MessageKey);

/** The core countries' names, as one string. */
const coreNames = (ix: PanelProps['ix'], cue: Cue) =>
  cue.core.map((code) => ix.departmentByCode[code]?.name ?? code).join(', ');

/** A tile of an item that has a Street View spot and no photo: its description in the photo's place. */
const NoPhoto = ({ alt, thumb }: { alt: string; thumb?: boolean }) => (
  <span className={thumb ? 'cue-photo thumb' : 'cue-photo'} aria-hidden="true">
    <span className="ph-msg">{alt}</span>
  </span>
);

/** The category Learn shows: the chosen one, else the selected item's, else the first. */
function shownCategory(ix: PanelProps['ix'], cat: PanelProps['settings']['cat'], selected: string | null) {
  const cats = metaCategories(ix);
  if (cat !== 'all') return cat;
  const own = selected ? ix.cueById[selected]?.category : undefined;
  return (cats.find((c) => c === own) ?? cats[0]) as MetaCategory | undefined;
}

/** Learn, side column: the category switch and the grid of its photos (only that category loads). */
export function MetaLearn({
  ix,
  settings,
  selected,
  onSelect,
  onCategory,
}: Pick<PanelProps, 'ix' | 'settings' | 'selected' | 'onSelect' | 'onCategory'>) {
  const cats = metaCategories(ix);
  const cat = shownCategory(ix, settings.cat, selected);
  const options = cats.map((c) => ({ value: c, label: catLabel(c) }));
  const change = (c: MetaCategory) => onCategory?.(c);
  const items = ix.cues.filter((c) => c.category === cat);
  return (
    <div className="meta-learn">
      {cat && (
        <>
          <div className={cats.length > 4 ? 'meta-cats wide' : 'meta-cats'}>
            <Segmented id="metaCat" label={t('ctl.category')} options={options} value={cat} onChange={change} />
            {cats.length > 4 && (
              <select
                id="metaCatSel"
                aria-label={t('ctl.category')}
                value={cat}
                onChange={(e) => change(e.target.value as MetaCategory)}
              >
                {options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            )}
          </div>
          <div className="meta-grid" id="metaGrid">
            {items.map((c) => (
              <button
                key={c.id}
                type="button"
                className="meta-tile"
                data-u={c.id}
                aria-pressed={c.id === selected}
                onClick={() => onSelect(c.id)}
              >
                {c.photos[0] ? (
                  <CuePhoto photo={c.photos[0]} alt={c.alt} size="mid" />
                ) : (
                  <NoPhoto alt={c.alt} />
                )}
                <span className="meta-cap">{coreNames(ix, c)}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/** One photo of a card: the frame carries the "Sign design" caption on an official diagram. */
function MetaPhotos({ photos, alt }: { photos: Photo[]; alt: string }) {
  const [open, setOpen] = useState<Photo | null>(null);
  return (
    <>
      {photos.map((photo, i) => (
        <div key={photo.file} className={i ? 'cue-fig second' : 'cue-fig'}>
          <div className="meta-frame">
            <CuePhoto photo={photo} alt={alt} size="card" onClick={() => setOpen(photo)} />
            {photo.diagram && <span className="sign-design">{t('info.signDesign')}</span>}
          </div>
          <PhotoCredit photo={photo} linkFile />
        </div>
      ))}
      {open && <PhotoDialog photo={open} alt={alt} linkFile onClose={() => setOpen(null)} />}
    </>
  );
}

/** Learn: the selected item (photos, what to look for, where it is standard, the same category elsewhere). */
export function MetaCard({ ix, cue, onSelect }: { ix: PanelProps['ix']; cue: Cue; onSelect: (u: string) => void }) {
  const chips = (codes: string[]) => (
    <div className="chips">
      {codes.map((code) => (
        <button key={code} data-u={code} onClick={() => onSelect(code)}>
          {ix.departmentByCode[code]?.name ?? code}
        </button>
      ))}
    </div>
  );
  const others = ix.cues.filter((c) => c.category === cue.category && c.id !== cue.id);
  return (
    <div className="card info cue-card meta-card" style={CARD_STYLE}>
      <div className="cue-media">
        <MetaPhotos key={cue.id} photos={cue.photos} alt={cue.alt} />
        {cue.streetView && (
          <StreetView key={`sv-${cue.id}`} spot={cue.streetView} name={cue.name} alone={!cue.photos.length} />
        )}
      </div>
      <div className="cue-text">
        <p className="k">{catLabel(cue.category)}</p>
        <h3>{cue.name}</h3>
        <p className="look">
          <b>{t('info.lookFor')}</b>
          <br />
          {cue.look}
        </p>
        <p className="cue-sub">{t('info.standardIn')}</p>
        {chips(cue.core)}
        {cue.also.length > 0 && (
          <>
            <p className="cue-sub">{t('info.alsoIn')}</p>
            {chips(cue.also)}
          </>
        )}
        {cue.confidence !== 'H' && (
          <p className="hint">{t(cue.photos.length ? 'info.learnOnly' : 'info.noPhotoLearnOnly')}</p>
        )}
        <div className="cue-legend">
          <span>
            <i className="sw core" aria-hidden="true"></i>
            {t('legend.standard')}
          </span>
          <span>
            <i className="sw also" aria-hidden="true"></i>
            {t('legend.also')}
          </span>
        </div>
        {others.length > 0 && (
          <>
            <p className="cue-sub">{t('info.otherCountries')}</p>
            <div className="meta-others">
              {others.map((o) => (
                <button key={o.id} type="button" className="meta-other" data-u={o.id} onClick={() => onSelect(o.id)}>
                  {o.photos[0] ? (
                    <CuePhoto photo={o.photos[0]} alt={o.alt} size="thumb" />
                  ) : (
                    <NoPhoto alt={o.alt} thumb />
                  )}
                  <span className="meta-cap">{coreNames(ix, o)}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/** Learn: a country's items grouped by category, each a row that selects the item. */
export function MetaHere({ ix, code, onSelect }: { ix: PanelProps['ix']; code: string; onSelect: (u: string) => void }) {
  const rows = metaIn(ix, code);
  const good = rows.filter((r) => r.cue.confidence === 'H' && r.cue.photos.length > 0).length;
  const cats = metaCategories(ix).filter((c) => rows.some((r) => r.cue.category === c));
  return (
    <div className="card info" style={CARD_STYLE}>
      <h3>{ix.departmentByCode[code].name}</h3>
      <p>{rows.length ? t('info.metaHere') : t('info.noMeta')}</p>
      {cats.map((c) => (
        <div key={c}>
          <p className="k">{catLabel(c)}</p>
          <div className="cue-gallery">
            {rows
              .filter((r) => r.cue.category === c)
              .map(({ cue, role }) => (
                <button key={cue.id} data-u={cue.id} className="cue-tile" onClick={() => onSelect(cue.id)}>
                  {cue.photos[0] ? (
                    <CuePhoto photo={cue.photos[0]} alt={cue.alt} size="mid" className="thumb" />
                  ) : (
                    <NoPhoto alt={cue.alt} thumb />
                  )}
                  <span>
                    <b>{cue.name}</b>
                    <small>{role === 'core' ? t('info.metaStandard') : t('info.cueAlso')}</small>
                  </span>
                </button>
              ))}
          </div>
        </div>
      ))}
      {good < 2 && <p className="hint">{t('info.littleListed')}</p>}
    </div>
  );
}

/** Practice: after a wrong tap, the tapped country's own item of the same category beside the question photo. */
export function MetaCompare({ ix, tapped, category }: { ix: PanelProps['ix']; tapped: string; category: string }) {
  const [open, setOpen] = useState(false);
  const item = compareItem(ix, tapped, category);
  const photo = item?.photos[0];
  if (!item || !photo) return null;
  const country = ix.departmentByCode[tapped]?.name ?? tapped;
  return (
    <div className="meta-compare">
      <CuePhoto photo={photo} alt={item.alt} size="card" onClick={() => setOpen(true)} />
      <p className="meta-cap">{`${country} · ${item.name}`}</p>
      <PhotoCredit photo={photo} linkFile />
      {open && <PhotoDialog photo={photo} alt={item.alt} linkFile onClose={() => setOpen(false)} />}
    </div>
  );
}
