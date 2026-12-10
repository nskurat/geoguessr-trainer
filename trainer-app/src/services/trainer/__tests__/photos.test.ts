import { describe, expect, it } from 'vitest';
import { PHOTO_WIDTHS, photoPage, photoUrl } from '../photos';

describe('photo links', () => {
  it('builds a thumbnail URL at a standard Commons width', () => {
    expect(photoUrl('Kaolin Lake 1.jpg', 'card')).toBe(
      'https://commons.wikimedia.org/wiki/Special:FilePath/Kaolin_Lake_1.jpg?width=500',
    );
    expect(Object.values(PHOTO_WIDTHS)).toEqual([120, 330, 500, 960]);
  });

  it('encodes characters that would break the URL', () => {
    expect(photoUrl('Rumah Limasan Mijosastran (3).jpg', 'thumb')).toBe(
      'https://commons.wikimedia.org/wiki/Special:FilePath/Rumah_Limasan_Mijosastran_(3).jpg?width=120',
    );
    expect(photoPage('Tongkonan (huizen), KITLV 160852.tiff')).toBe(
      'https://commons.wikimedia.org/wiki/File:Tongkonan_(huizen)%2C_KITLV_160852.tiff',
    );
  });
});
