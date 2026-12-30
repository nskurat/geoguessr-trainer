/*
 * Wikimedia Commons helpers for the photo scripts (photo.ts, photos-recheck.ts, photos-contact.ts):
 * one batched imageinfo call per up to 50 titles, and the licence test the data schema applies.
 */
import { PHOTO_LICENCE } from '../../trainer-app/src/services/country/schema';

const API = 'https://commons.wikimedia.org/w/api.php';
const USER_AGENT = 'geoguessr-trainer-scripts/1.0 (educational)';
const BATCH = 50;

export interface PhotoInfo {
  file: string;
  exists: boolean;
  author: string;
  licence: string;
  licenceUrl?: string;
  /** The licence is one the schema accepts (a CC BY licence also needs a licenceUrl). */
  allowed: boolean;
  width: number;
  height: number;
}

/** The author text of Commons' Artist field: HTML tags dropped, entities decoded, spaces collapsed. */
export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

/** The same test as `CuePhotoSchema`: an accepted licence name, and a licence URL for CC BY. */
export function licenceAllowed(licence: string, licenceUrl?: string): boolean {
  return PHOTO_LICENCE.test(licence) && (!licence.startsWith('CC BY') || !!licenceUrl);
}

/** A file title as a safe local file name (no extension). */
export function safeName(file: string): string {
  return file.replace(/\.[A-Za-z0-9]+$/, '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
}

/** Commons' redirect to the file, scaled to `width` px. */
export function previewUrl(file: string, width: number): string {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** fetch with the scripts' User-Agent; on HTTP 429 or 503 waits (Retry-After, else 5, 10, 20, 40 s) and tries
 *  again, five tries in all: parallel research agents share one rate limit. */
export async function commonsFetch(url: string): Promise<Response> {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
    if ((res.status !== 429 && res.status !== 503) || attempt >= 5) return res;
    const after = Number(res.headers.get('retry-after'));
    await sleep((after > 0 && after < 120 ? after : 5 * 2 ** (attempt - 1)) * 1000);
  }
}

interface ApiPage {
  title: string;
  missing?: string;
  imageinfo?: { width: number; height: number; extmetadata?: Record<string, { value?: string }> }[];
}
interface ApiResult {
  query?: {
    normalized?: { from: string; to: string }[];
    redirects?: { from: string; to: string }[];
    pages?: ApiPage[];
  };
}

/** A Commons category's files (titles without "File:") and subcategories, up to 500 of each. */
export async function categoryMembers(category: string): Promise<{ files: string[]; subcategories: string[] }> {
  const list = async (type: 'file' | 'subcat') => {
    const params = new URLSearchParams({
      action: 'query',
      format: 'json',
      formatversion: '2',
      list: 'categorymembers',
      cmtitle: `Category:${category.replace(/^Category:/, '')}`,
      cmtype: type,
      cmlimit: '500',
    });
    const res = await commonsFetch(`${API}?${params}`);
    if (!res.ok) throw new Error(`Commons API: HTTP ${res.status}`);
    const found = ((await res.json()) as { query?: { categorymembers?: { title: string }[] } }).query?.categorymembers ?? [];
    return found.map((m) => m.title.replace(/^[^:]+:/, ''));
  };
  return { files: await list('file'), subcategories: await list('subcat') };
}

/** Licence, author and size of Commons files (titles without "File:"), in input order. */
export async function photoInfo(files: string[]): Promise<PhotoInfo[]> {
  const out: PhotoInfo[] = [];
  for (let i = 0; i < files.length; i += BATCH) {
    const chunk = files.slice(i, i + BATCH);
    const params = new URLSearchParams({
      action: 'query',
      format: 'json',
      formatversion: '2',
      redirects: '1',
      prop: 'imageinfo',
      iiprop: 'extmetadata|url|size',
      titles: chunk.map((f) => `File:${f}`).join('|'),
    });
    const res = await commonsFetch(`${API}?${params}`);
    if (!res.ok) throw new Error(`Commons API: HTTP ${res.status}`);
    const q = ((await res.json()) as ApiResult).query ?? {};
    const alias = new Map<string, string>();
    for (const n of q.normalized ?? []) alias.set(n.from, n.to);
    for (const r of q.redirects ?? []) alias.set(r.from, r.to);
    const resolve = (t: string) => {
      for (let k = 0; k < 4 && alias.has(t); k++) t = alias.get(t) as string;
      return t;
    };
    const byTitle = new Map((q.pages ?? []).map((p) => [p.title, p]));
    for (const file of chunk) {
      const page = byTitle.get(resolve(`File:${file}`));
      const info = page?.imageinfo?.[0];
      if (!page || page.missing !== undefined || !info) {
        out.push({ file, exists: false, author: '', licence: '', allowed: false, width: 0, height: 0 });
        continue;
      }
      const m = info.extmetadata ?? {};
      const licence = stripHtml(m.LicenseShortName?.value ?? '');
      const licenceUrl = m.LicenseUrl?.value?.trim() || undefined;
      out.push({
        file,
        exists: true,
        author: stripHtml(m.Artist?.value ?? ''),
        licence,
        licenceUrl,
        allowed: licenceAllowed(licence, licenceUrl),
        width: info.width,
        height: info.height,
      });
    }
  }
  return out;
}

/** True for licences whose entry carries no licenceUrl (public domain, CC0). */
export const noLicenceUrl = (licence: string) => /^(Public domain|CC0)$/.test(licence);
