/*
 * Linked photos of visual cues, zones and Country meta (docs/specs/visual-cues.md §2,
 * docs/specs/photo-sources.md): never bundled, loaded from Wikimedia Commons or Flickr only when
 * shown. Commons serves fixed thumbnail widths only (a width such as 640 is refused), so every size
 * here is one of its standard steps; Flickr has its own size suffixes.
 */
import type { CuePhoto } from '../../types/geo';

/** Thumbnail widths: the hover tip, the card and prompt, the enlarged view. */
/** Commons serves these widths from its thumbnail cache; others may be refused. */
export const PHOTO_WIDTHS = { thumb: 120, mid: 330, card: 500, full: 960 } as const;
export type PhotoSize = keyof typeof PHOTO_WIDTHS;

const COMMONS = 'https://commons.wikimedia.org/wiki/';
const FLICKR = 'https://live.staticflickr.com/';
/** A Flickr photo's `file`: "flickr:<server>/<id>_<secret>". */
export const FLICKR_FILE = /^flickr:(\d+\/\d+_[0-9a-f]+)$/;
/** Flickr size suffixes at or above each width: 240, 400, 640 and 1024 px. */
const FLICKR_SUFFIX: Record<PhotoSize, string> = { thumb: 'm', mid: 'w', card: 'z', full: 'b' };

export const isFlickr = (photo: Pick<CuePhoto, 'file'>) => photo.file.startsWith('flickr:');

/** Commons titles use underscores for spaces; the rest is percent-encoded. */
const titlePath = (file: string) => encodeURIComponent(file.replace(/ /g, '_'));

/** URL of the photo at `size`: a Commons thumbnail (Commons redirects it) or a Flickr static image. */
export function photoUrl(photo: Pick<CuePhoto, 'file'>, size: PhotoSize): string {
  const flickr = FLICKR_FILE.exec(photo.file);
  if (flickr) return `${FLICKR}${flickr[1]}_${FLICKR_SUFFIX[size]}.jpg`;
  return `${COMMONS}Special:FilePath/${titlePath(photo.file)}?width=${PHOTO_WIDTHS[size]}`;
}

/** The photo's page (author, licence, description): its Commons file page or Flickr photo page. */
export const photoPage = (photo: Pick<CuePhoto, 'file' | 'page'>) =>
  photo.page && isFlickr(photo) ? photo.page : `${COMMONS}File:${titlePath(photo.file)}`;

/** The photo shown for an item in question `seq`: they take turns, so the design is learnt, not one
 *  shot (docs/specs/country-meta.md §10.1). */
export const photoAt = <T>(photos: readonly T[], seq: number): T =>
  photos[((seq % photos.length) + photos.length) % photos.length];
