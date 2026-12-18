import type { StreetViewSpot } from '../../types/geo';

/**
 * Google's own panoramas have 22-character ids. User photo spheres (ids starting "CIHM0og", "CIABI"
 * or "AF1Qip") are refused: they are often indoors and can be deleted by their author.
 */
export const PANO_ID = /^(?!CIHM|CIAB|AF1Q)[A-Za-z0-9_-]{22}$/;

/**
 * The documented, key-free Maps URL that opens Street View at a spot
 * (https://developers.google.com/maps/documentation/urls/get-started#street-view-action).
 */
export function streetViewUrl(spot: StreetViewSpot): string {
  const q = new URLSearchParams({
    api: '1',
    map_action: 'pano',
    pano: spot.pano,
    viewpoint: `${spot.lat},${spot.lon}`,
    heading: String(spot.heading),
    pitch: String(spot.pitch),
    fov: String(spot.fov),
  });
  return `https://www.google.com/maps/@?${q}`;
}

/**
 * The iframe address of the same view, in the form Google Maps' own "Share > Embed a map" writes: no key, but
 * the `pb` format is not documented, so the plain link always stays beside it (docs/specs/street-view-links.md).
 * Its last field is a zoom level, 180° / 2^zoom, not an angle.
 */
export function streetViewEmbedUrl(spot: StreetViewSpot): string {
  const zoom = Number(Math.log2(180 / spot.fov).toFixed(3));
  const view = `!1s${spot.pano}!2m2!1d${spot.lat}!2d${spot.lon}!3f${spot.heading}!4f${spot.pitch}!5f${zoom}`;
  return `https://www.google.com/maps/embed?pb=!4v1!6m8!1m7${view}`;
}
