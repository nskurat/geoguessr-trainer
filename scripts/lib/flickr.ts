/*
 * Flickr helpers for the photo scripts (docs/specs/photo-sources.md): a photo's author, licence and
 * image path from Flickr's public oEmbed endpoint, which needs no API key.
 */
import { licenceAllowed, type PhotoInfo } from './commons';

const OEMBED = 'https://www.flickr.com/services/oembed/?format=json&url=';
const USER_AGENT = 'geoguessr-trainer-scripts/1.0 (educational)';

/** A Flickr photo page, https://www.flickr.com/photos/<owner>/<id>[/…]. */
export const FLICKR_PAGE = /^https?:\/\/(?:www\.)?flickr\.com\/photos\/([^/]+)\/(\d+)/;
export const isFlickrPage = (s: string) => FLICKR_PAGE.test(s) || /^https?:\/\/flic\.kr\/p\//.test(s);

/** Flickr's licence names as our schema spells them; anything else is kept as is (and refused). */
export function flickrLicence(name: string): string {
  if (/^Public Domain Mark/i.test(name)) return 'Public domain';
  if (/CC0/.test(name)) return 'CC0';
  return name.trim();
}

/** "https://live.staticflickr.com/2156/5700534052_26f60a2b5c_b.jpg" → "flickr:2156/5700534052_26f60a2b5c". */
export function flickrFile(imageUrl: string): string | null {
  const m = /staticflickr\.com\/(\d+\/\d+_[0-9a-f]+)(?:_[a-z0-9])?\.jpg/.exec(imageUrl);
  return m ? `flickr:${m[1]}` : null;
}

export interface FlickrInfo extends PhotoInfo {
  page: string;
  title: string;
}

/** A Flickr photo's details from oEmbed; `exists` false when Flickr does not know the page. */
export async function flickrInfo(pageUrl: string): Promise<FlickrInfo> {
  const res = await fetch(OEMBED + encodeURIComponent(pageUrl), { headers: { 'User-Agent': USER_AGENT } });
  const none: FlickrInfo = { file: pageUrl, page: pageUrl, title: '', exists: false, author: '', licence: '', allowed: false, width: 0, height: 0 };
  if (!res.ok) return none;
  const d = (await res.json()) as Record<string, unknown>;
  const file = flickrFile(String(d.url ?? ''));
  if (!file) return none;
  const licence = flickrLicence(String(d.license ?? ''));
  const licenceUrl = d.license_url ? String(d.license_url) : undefined;
  const page = String(d.web_page ?? pageUrl).replace(/^http:/, 'https:').replace(/\/?$/, '/');
  return {
    file,
    page,
    title: String(d.title ?? ''),
    exists: true,
    author: String(d.author_name ?? '').trim(),
    licence,
    licenceUrl,
    allowed: licenceAllowed(licence, licenceUrl),
    width: Number(d.width ?? 0),
    height: Number(d.height ?? 0),
  };
}
