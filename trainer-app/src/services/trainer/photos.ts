/*
 * Linked Wikimedia Commons photos of visual cues (docs/specs/visual-cues.md §4): never bundled,
 * loaded from Commons only when shown. Commons serves fixed thumbnail widths only (a width such
 * as 640 is refused), so every size here is one of its standard steps.
 */

/** Thumbnail widths: the hover tip, the card and prompt, the enlarged view. */
/** Commons serves these widths from its thumbnail cache; others may be refused. */
export const PHOTO_WIDTHS = { thumb: 120, mid: 330, card: 500, full: 960 } as const;
export type PhotoSize = keyof typeof PHOTO_WIDTHS;

const COMMONS = 'https://commons.wikimedia.org/wiki/';

/** Commons titles use underscores for spaces; the rest is percent-encoded. */
const titlePath = (file: string) => encodeURIComponent(file.replace(/ /g, '_'));

/** URL of the photo's thumbnail at `size`; Commons redirects it to the image server. */
export const photoUrl = (file: string, size: PhotoSize) =>
  `${COMMONS}Special:FilePath/${titlePath(file)}?width=${PHOTO_WIDTHS[size]}`;

/** The photo's page on Commons (author, licence, description). */
export const photoPage = (file: string) => `${COMMONS}File:${titlePath(file)}`;
