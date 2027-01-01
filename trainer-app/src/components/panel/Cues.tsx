import { useEffect, useRef, useState } from 'react';
import { t } from '../../i18n';
import type { MessageKey } from '../../i18n/en';
import { cuesIn } from '../../services/trainer/items';
import { PHOTO_WIDTHS, isFlickr, photoPage, photoUrl, type PhotoSize } from '../../services/trainer/photos';
import { streetViewEmbedUrl, streetViewUrl } from '../../services/trainer/streetView';
import { CUE_CATEGORIES, SCRIPT_FAMILIES, type Cue, type CuePhoto as Photo, type StreetViewSpot } from '../../types/geo';
import { CARD_STYLE } from './common';
import { SignBox, SignLine } from './Signs';
import type { PanelProps } from './types';

/**
 * Visual cues in the panel (docs/specs/visual-cues.md §3–4): linked Commons photos with their
 * credit, the enlarged view, the cue list, the cue card and a province's cues.
 */

/**
 * "Photo: author · licence · Wikimedia Commons" (or "Flickr"). `linkFile` false means a question is on screen: the
 * file link (titles often name the place) and the author (a name often tells the country) wait for
 * the answer (owner, 2026-12-15).
 */
export function PhotoCredit({ photo, linkFile }: { photo: Photo; linkFile: boolean }) {
  const link = { target: '_blank', rel: 'noopener noreferrer' };
  const host = t(isFlickr(photo) ? 'photo.flickr' : 'photo.commons');
  return (
    <p className="credit">
      {linkFile ? t('photo.by', { author: photo.author }) : t('photo.byLater')}
      {' · '}
      {photo.licenceUrl ? (
        <a href={photo.licenceUrl} {...link}>
          {photo.licence}
        </a>
      ) : (
        photo.licence
      )}
      {' · '}
      {linkFile ? (
        <a href={photoPage(photo)} {...link}>
          {host}
        </a>
      ) : (
        host
      )}
    </p>
  );
}

interface PhotoProps {
  photo: Photo;
  alt: string;
  /** Which thumbnail to load. */
  size: PhotoSize;
  className?: string;
  /** Click handler: enlarge (card, prompt) or answer (tile). */
  onClick?: () => void;
  /** Accessible name of the button when it has one (defaults to "Enlarge the photo"). */
  label?: string;
  /** The click answers (a tile): a failed photo stays clickable, its description standing in. */
  answers?: boolean;
}

/**
 * One photo in a fixed frame (no layout shift): the alt text while it loads, "didn't load"
 * with Retry when it fails. Loaded from Commons or Flickr without a referrer.
 */
export function CuePhoto({ photo, alt, size, className, onClick, label, answers }: PhotoProps) {
  const [state, setState] = useState<'loading' | 'ok' | 'failed'>('loading');
  const [attempt, setAttempt] = useState(0);
  const key = photo.file + size;
  const [shownKey, setShownKey] = useState(key);
  if (shownKey !== key) {
    setShownKey(key);
    setState('loading');
    setAttempt(0);
  }
  const retry = attempt ? `&retry=${attempt}` : '';
  const src = photoUrl(photo, size) + retry;
  // A gallery tile is ~180 px on desktop but the full width on a phone: high-density and narrow
  // screens take the 500 px file, so the photo stays sharp (docs/specs/learn-layout.md).
  const responsive =
    size === 'mid'
      ? {
          srcSet: `${src} ${PHOTO_WIDTHS.mid}w, ${photoUrl(photo, 'card')}${retry} ${PHOTO_WIDTHS.card}w`,
          sizes: '(max-width: 880px) 92vw, 200px',
        }
      : {};
  const frame = (
    <>
      {state !== 'failed' && (
        <img
          key={src}
          src={src}
          {...responsive}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setState('ok')}
          onError={() => setState('failed')}
        />
      )}
      {state === 'loading' && <span className="ph-msg">{alt}</span>}
    </>
  );
  const cls = ['cue-photo', className, 'is-' + state].filter(Boolean).join(' ');
  // A thumbnail is too small for a message: it stays an empty frame.
  if (state === 'failed' && size === 'thumb') return <span className={cls} aria-hidden="true"></span>;
  if (state === 'failed' && answers)
    return (
      <button type="button" className={cls} onClick={onClick} aria-label={label}>
        <span className="ph-msg">
          <span>{alt}</span>
          <small>{t('photo.failed')}</small>
        </span>
      </button>
    );
  if (state === 'failed')
    return (
      <div className={cls}>
        <span className="ph-msg">
          <span>{alt}</span>
          {t('photo.failed')}{' '}
          <button
            type="button"
            className="ph-retry"
            onClick={(e) => {
              e.stopPropagation();
              setState('loading');
              setAttempt((n) => n + 1);
            }}
          >
            {t('photo.retry')}
          </button>
        </span>
      </div>
    );
  if (!onClick) return <div className={cls}>{frame}</div>;
  return (
    <button type="button" className={cls} onClick={onClick} aria-label={label ?? t('photo.enlarge')}>
      {frame}
    </button>
  );
}

/** The photo at 960 px in a modal dialog; Esc or the backdrop closes it. */
export function PhotoDialog({
  photo,
  alt,
  linkFile,
  onClose,
}: {
  photo: Photo;
  alt: string;
  linkFile: boolean;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open && typeof d.showModal === 'function') d.showModal();
    close.current?.focus();
  }, []);
  return (
    <dialog
      ref={ref}
      className="photo-dialog"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      <CuePhoto photo={photo} alt={alt} size="full" className="full" />
      <div className="row">
        <PhotoCredit photo={photo} linkFile={linkFile} />
        <button type="button" className="btn" ref={close} onClick={() => ref.current?.close()}>
          {t('photo.close')}
        </button>
      </div>
    </dialog>
  );
}

/** One or two linked photos, each enlarging on click, with the credit under each. */
export function CuePhotos({
  photos,
  alt,
  linkFile,
  size = 'card',
}: {
  photos: Photo[];
  alt: string;
  linkFile: boolean;
  size?: PhotoSize;
}) {
  const [open, setOpen] = useState<Photo | null>(null);
  return (
    <>
      {photos.map((photo, i) => (
        <div key={photo.file} className={i ? 'cue-fig second' : 'cue-fig'}>
          <CuePhoto photo={photo} alt={alt} size={size} onClick={() => setOpen(photo)} />
          <PhotoCredit photo={photo} linkFile={linkFile} />
        </div>
      ))}
      {open && <PhotoDialog photo={open} alt={alt} linkFile={linkFile} onClose={() => setOpen(null)} />}
    </>
  );
}

/**
 * Learn only (in Practice it would give the place away): Google Street View where the cue shows
 * (docs/specs/street-view-links.md). Nothing is requested from Google until the player asks for the
 * panorama. Without a photo it stands in the photo's place.
 */
export function StreetView({ spot, name, alone }: { spot: StreetViewSpot; name: string; alone: boolean }) {
  const [open, setOpen] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  // The button that had the focus is gone: hand it to the panorama.
  useEffect(() => {
    if (open) frame.current?.focus();
  }, [open]);
  const link = (
    <a
      className="sv-link"
      href={streetViewUrl(spot)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t('info.openMaps')} ${t('guide.newTab')}`}
    >
      {t('info.openMaps')}
      <span aria-hidden="true">{' ↗'}</span>
    </a>
  );
  if (open)
    return (
      <div className="sv-open">
        <iframe
          ref={frame}
          className="sv-frame"
          src={streetViewEmbedUrl(spot)}
          title={`Street View: ${name}`}
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
        {link}
      </div>
    );
  return (
    <div className={alone ? 'sv-only' : 'sv-line'}>
      {alone && <p>{t('info.noPhoto')}</p>}
      <div className="sv-row">
        <button type="button" className={alone ? 'btn pri' : 'btn'} onClick={() => setOpen(true)}>
          {t('info.streetView')}
        </button>
        {link}
      </div>
      <p className="credit">{t('info.streetViewNote')}</p>
    </div>
  );
}

const categoryLabel = (c: Cue['category']) => t(`cat.${c}` as MessageKey);

/** Learn: the cues under their category headings, as chips. */
export function CueList({ ix, selected, onSelect }: Pick<PanelProps, 'ix' | 'selected' | 'onSelect'>) {
  return (
    <div className="cue-list">
      {[...CUE_CATEGORIES, ...SCRIPT_FAMILIES].map((cat) => {
        const cues = ix.cues.filter((c) => c.category === cat);
        if (!cues.length) return null;
        return (
          <div key={cat}>
            <p className="k">{categoryLabel(cat)}</p>
            <div className="chips">
              {cues.map((c) => (
                <button key={c.id} data-u={c.id} aria-pressed={c.id === selected} onClick={() => onSelect(c.id)}>
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** The map legend of the cue set: swatches for typical, seen too and an anchor place. */
export function CueLegend({ anchor }: { anchor: boolean }) {
  return (
    <div className="cue-legend">
      <span>
        <i className="sw core" aria-hidden="true"></i>
        {t('legend.typical')}
      </span>
      <span>
        <i className="sw also" aria-hidden="true"></i>
        {t('legend.also')}
      </span>
      {anchor && (
        <span>
          <i className="sw anc" aria-hidden="true"></i>
          {t('legend.anchor')}
        </span>
      )}
      <small>{t('legend.approx')}</small>
    </div>
  );
}

/** Learn: the selected cue (name, photos with credit, what to look for, where). */
export function CueCard({ ix, cue, onSelect }: { ix: PanelProps['ix']; cue: Cue; onSelect: (u: string) => void }) {
  const chips = (codes: string[]) => (
    <div className="chips">
      {codes.map((code) => (
        <button key={code} data-u={code} onClick={() => onSelect(code)}>
          {ix.departmentByCode[code].name}
        </button>
      ))}
    </div>
  );
  return (
    <div className="card info cue-card" style={CARD_STYLE}>
      <div className="cue-media">
        {cue.samples ? (
          <SignBox key={cue.id} samples={cue.samples} reveal stepper />
        ) : (
          <CuePhotos photos={cue.photos} alt={cue.alt} linkFile />
        )}
        {cue.streetView && (
          <StreetView key={cue.id} spot={cue.streetView} name={cue.name} alone={!cue.photos.length} />
        )}
      </div>
      <div className="cue-text">
        <p className="k">{categoryLabel(cue.category)}</p>
        <h3>{cue.name}</h3>
        <p className="look">
          <b>{t('info.lookFor')}</b>
          <br />
          {cue.look}
        </p>
        {cue.anchor && <p>{t('info.cueAnchor', { place: cue.anchor.name })}</p>}
        <p className="cue-sub">{t('info.typicalIn')}</p>
        {chips(cue.core)}
        {cue.also.length > 0 && (
          <>
            <p className="cue-sub">{t('info.alsoIn')}</p>
            {chips(cue.also)}
          </>
        )}
        {cue.confidence !== 'H' && <p className="hint">{t(cue.samples ? 'info.scrLearnOnly' : cue.photos.length ? 'info.learnOnly' : 'info.noPhotoLearnOnly')}</p>}
        <CueLegend anchor={!!cue.anchor} />
      </div>
    </div>
  );
}

/** Learn: the cues of a province, each a row with a thumbnail that selects the cue. */
export function CuesHere({ ix, code, onSelect }: { ix: PanelProps['ix']; code: string; onSelect: (u: string) => void }) {
  const rows = cuesIn(ix, code);
  return (
    <div className="card info" style={CARD_STYLE}>
      <h3>{ix.departmentByCode[code].name}</h3>
      <p>{rows.length ? t('info.cuesHere') : t('info.noCues')}</p>
      <div className="cue-gallery">
        {rows.map(({ cue, role }) => (
          <button key={cue.id} data-u={cue.id} className="cue-tile" onClick={() => onSelect(cue.id)}>
            {cue.samples ? (
              <span className="sign thumb" aria-hidden="true">
                <SignLine sample={cue.samples[0]} />
              </span>
            ) : cue.photos[0] ? (
              <CuePhoto photo={cue.photos[0]} alt={cue.alt} size="mid" className="thumb" />
            ) : (
              <span className="cue-photo thumb" aria-hidden="true">
                <span className="ph-msg">{cue.alt}</span>
              </span>
            )}
            <span>
              <b>{cue.name}</b>
              <small>{role === 'core' ? t('info.cueTypical') : t('info.cueAlso')}</small>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
