import { describe, expect, it } from 'vitest';
import { brazil } from '../../../data/brazil';
import { indexCountry } from '../../country/countryIndex';
import { drilledCues, hasMedia } from '../items';
import { PANO_ID, streetViewEmbedUrl, streetViewUrl } from '../streetView';

describe('Street View links', () => {
  it('builds the key-free Maps URL with the panorama, its fallback point and the camera', () => {
    const url = new URL(
      streetViewUrl({ pano: 'Y3OxnHtolcZEjYrVlg-RgA', lat: -16.7021231, lon: -49.2701852, heading: 1, pitch: 3, fov: 15 }),
    );
    expect(url.origin + url.pathname).toBe('https://www.google.com/maps/@');
    expect(Object.fromEntries(url.searchParams)).toEqual({
      api: '1',
      map_action: 'pano',
      pano: 'Y3OxnHtolcZEjYrVlg-RgA',
      viewpoint: '-16.7021231,-49.2701852',
      heading: '1',
      pitch: '3',
      fov: '15',
    });
  });

  it('builds the iframe address of the same view, without a key', () => {
    expect(
      streetViewEmbedUrl({ pano: 'Y3OxnHtolcZEjYrVlg-RgA', lat: -16.7, lon: -49.27, heading: 1, pitch: 3, fov: 90 }),
    ).toBe('https://www.google.com/maps/embed?pb=!4v1!6m8!1m7!1sY3OxnHtolcZEjYrVlg-RgA!2m2!1d-16.7!2d-49.27!3f1!4f3!5f1');
  });

  it('takes Google’s own panoramas only', () => {
    expect(PANO_ID.test('Y3OxnHtolcZEjYrVlg-RgA')).toBe(true);
    expect(PANO_ID.test('CIHM0ogKEICAgICX74GNKw')).toBe(false);
    expect(PANO_ID.test('CIABIhAw0WYhXqMvESv0aNLgoIrX')).toBe(false);
  });

  it('never drills a cue that has only a link', () => {
    const ix = indexCountry(brazil, 'en');
    const linkOnly = ix.cues.filter((c) => !hasMedia(c));
    expect(linkOnly.length).toBeGreaterThan(0);
    const drilled = new Set(drilledCues(ix).map((c) => c.id));
    expect(linkOnly.some((c) => drilled.has(c.id))).toBe(false);
  });
});
