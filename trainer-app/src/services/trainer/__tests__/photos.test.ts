import { describe, expect, it } from 'vitest';
import { CuePhotoSchema } from '../../country/schema';
import { PHOTO_WIDTHS, isFlickr, photoAt, photoPage, photoUrl } from '../photos';

const flickr = {
  file: 'flickr:2156/5700534052_26f60a2b5c',
  page: 'https://www.flickr.com/photos/carlosvanvegas/5700534052/',
  author: 'CarlosVanVegas',
  licence: 'CC BY 2.0',
  licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
};

describe('photo links', () => {
  it('builds a thumbnail URL at a standard Commons width', () => {
    expect(photoUrl({ file: 'Kaolin Lake 1.jpg' }, 'card')).toBe(
      'https://commons.wikimedia.org/wiki/Special:FilePath/Kaolin_Lake_1.jpg?width=500',
    );
    expect(Object.values(PHOTO_WIDTHS)).toEqual([120, 330, 500, 960]);
  });

  it('encodes characters that would break the URL', () => {
    expect(photoUrl({ file: 'Rumah Limasan Mijosastran (3).jpg' }, 'thumb')).toBe(
      'https://commons.wikimedia.org/wiki/Special:FilePath/Rumah_Limasan_Mijosastran_(3).jpg?width=120',
    );
    expect(photoPage({ file: 'Tongkonan (huizen), KITLV 160852.tiff' })).toBe(
      'https://commons.wikimedia.org/wiki/File:Tongkonan_(huizen)%2C_KITLV_160852.tiff',
    );
  });

  it('links a Flickr photo from its static server, a size suffix per width, and its photo page', () => {
    expect(isFlickr(flickr)).toBe(true);
    expect(isFlickr({ file: 'Kaolin Lake 1.jpg' })).toBe(false);
    expect(photoUrl(flickr, 'thumb')).toBe('https://live.staticflickr.com/2156/5700534052_26f60a2b5c_m.jpg');
    expect(photoUrl(flickr, 'mid')).toBe('https://live.staticflickr.com/2156/5700534052_26f60a2b5c_w.jpg');
    expect(photoUrl(flickr, 'card')).toBe('https://live.staticflickr.com/2156/5700534052_26f60a2b5c_z.jpg');
    expect(photoUrl(flickr, 'full')).toBe('https://live.staticflickr.com/2156/5700534052_26f60a2b5c_b.jpg');
    expect(photoPage(flickr)).toBe(flickr.page);
  });
});

describe('photo schema: Flickr', () => {
  it('accepts a Flickr photo with its page', () => {
    expect(CuePhotoSchema.safeParse(flickr).success).toBe(true);
  });

  it('accepts non-commercial licences, which link like any CC licence', () => {
    const nc = { licenceUrl: 'https://creativecommons.org/licenses/by-nc/2.0/' };
    expect(CuePhotoSchema.safeParse({ ...flickr, ...nc, licence: 'CC BY-NC 2.0' }).success).toBe(true);
    expect(CuePhotoSchema.safeParse({ ...flickr, ...nc, licence: 'CC BY-NC-SA 4.0' }).success).toBe(true);
    expect(CuePhotoSchema.safeParse({ ...flickr, licence: 'CC BY-NC 2.0', licenceUrl: undefined }).success).toBe(false);
  });

  it('refuses a Flickr photo without a page, a page on a Commons photo, a page of another id, and ND', () => {
    const { page: _page, ...noPage } = flickr;
    expect(CuePhotoSchema.safeParse(noPage).success).toBe(false);
    expect(CuePhotoSchema.safeParse({ ...flickr, file: 'Kaolin Lake 1.jpg' }).success).toBe(false);
    expect(CuePhotoSchema.safeParse({ ...flickr, page: 'https://www.flickr.com/photos/x/123/' }).success).toBe(false);
    expect(CuePhotoSchema.safeParse({ ...flickr, licence: 'CC BY-NC-ND 2.0' }).success).toBe(false);
    expect(CuePhotoSchema.safeParse({ ...flickr, licence: 'CC BY-ND 2.0' }).success).toBe(false);
    expect(CuePhotoSchema.safeParse({ ...flickr, file: 'flickr:https://x' }).success).toBe(false);
  });
});

describe('photoAt', () => {
  it('takes the photos in turn, question by question', () => {
    expect([0, 1, 2, 3, 4].map((seq) => photoAt(['a', 'b', 'c'], seq))).toEqual(['a', 'b', 'c', 'a', 'b']);
    expect(photoAt(['only'], 7)).toBe('only');
  });
});
