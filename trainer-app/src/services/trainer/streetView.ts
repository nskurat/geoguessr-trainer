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
