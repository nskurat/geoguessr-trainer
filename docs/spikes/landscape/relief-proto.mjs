// Spike: reproject Natural Earth I (shaded relief + land cover, public domain) onto a country's
// outline.json projection, write WebP, and preview with the outline on top.
import sharp from 'sharp';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const [country, scaleArg, mode] = process.argv.slice(2);
const K = Number(scaleArg ?? 2);
const ROOT = '/Users/nskurat/ai/geoguessr-trainer';
const OUT = new URL('./out/', import.meta.url).pathname; mkdirSync(OUT, { recursive: true });
const o = JSON.parse(readFileSync(`${ROOT}/trainer-app/src/data/${country}/outline.json`, 'utf8'));
const [, , W, H] = o.viewBox.split(' ').map(Number);
const [[a, , c], [, e, f]] = o.affine; const R = Math.PI / 180; const cr = Math.cos(o.refLat * R);
const unproject = (x, y) => {
  const lon = (x - c) / a / cr; const py = (y - f) / e;
  return [(2 * Math.atan(Math.exp(py * R)) - Math.PI / 2) / R, lon];
};
const TIF = `${ROOT}/.cache/ne-raster/NE1_HR_LC_SR_W.tif`;
const meta = await sharp(TIF, { limitInputPixels: false }).metadata();
const SW = meta.width, SH = meta.height; // equirectangular, -180..180, 90..-90
const [latT, lonL] = unproject(0, 0), [latB, lonR] = unproject(W, H);
const col = (lon) => ((lon + 180) / 360) * SW - 0.5, row = (lat) => ((90 - lat) / 180) * SH - 0.5;
const left = Math.max(0, Math.floor(col(lonL)) - 2), top = Math.max(0, Math.floor(row(latT)) - 2);
const w = Math.min(SW, Math.ceil(col(lonR)) + 3) - left, h = Math.min(SH, Math.ceil(row(latB)) + 3) - top;
const t0 = Date.now();
const { data, info } = await sharp(TIF, { limitInputPixels: false }).extract({ left, top, width: w, height: h }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const ch = info.channels;
let shade = null, smed = 1;
if (mode === 'boost') {
  shade = (await sharp(`${ROOT}/.cache/ne-raster/SR_HR.tif`, { limitInputPixels: false }).extract({ left, top, width: w, height: h }).extractChannel(0).raw().toBuffer());
  const sorted = Array.from(shade).sort((x, y) => x - y); smed = sorted[sorted.length >> 1];
}
const OW = Math.round(W * K), OH = Math.round(H * K); const out = Buffer.alloc(OW * OH * 3);
for (let j = 0; j < OH; j++) for (let i = 0; i < OW; i++) {
  const [lat, lon] = unproject((i + 0.5) / K, (j + 0.5) / K);
  const sx = col(lon) - left, sy = row(lat) - top;
  const x0 = Math.max(0, Math.min(w - 2, Math.floor(sx))), y0 = Math.max(0, Math.min(h - 2, Math.floor(sy)));
  const fx = sx - x0, fy = sy - y0;
  for (let k = 0; k < 3; k++) {
    const p = (yy, xx) => data[(yy * w + xx) * ch + k];
    const v = (p(y0, x0) * (1 - fx) + p(y0, x0 + 1) * fx) * (1 - fy) + (p(y0 + 1, x0) * (1 - fx) + p(y0 + 1, x0 + 1) * fx) * fy;
    let fac = 1;
    if (shade) { const q = (yy, xx) => shade[yy * w + xx]; const sv = (q(y0, x0) * (1 - fx) + q(y0, x0 + 1) * fx) * (1 - fy) + (q(y0 + 1, x0) * (1 - fx) + q(y0 + 1, x0 + 1) * fx) * fy; fac = Math.pow(sv / smed, 1.6); }
    out[(j * OW + i) * 3 + k] = Math.max(0, Math.min(255, v * fac));
  }
}
const srcKmPerPx = (40075 / SW) * Math.cos(o.refLat * R);
const webp = await sharp(out, { raw: { width: OW, height: OH, channels: 3 } }).webp({ quality: 70 }).toBuffer();
const jpg = await sharp(out, { raw: { width: OW, height: OH, channels: 3 } }).jpeg({ quality: 70, mozjpeg: true }).toBuffer();
writeFileSync(`${OUT}${country}-relief${mode ? '-' + mode : ''}.webp`, webp);
const paths = o.locations.map((l) => l.path).join(' ');
const b64 = (await sharp(out, { raw: { width: OW, height: OH, channels: 3 } }).png().toBuffer()).toString("base64");
const svg = (theme) => {
  const dark = theme === 'dark';
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W * 2}" height="${H * 2}" viewBox="0 0 ${W} ${H}">
  <defs><clipPath id="cl"><path d="${paths}"/></clipPath></defs>
  <rect width="${W}" height="${H}" fill="${dark ? '#09101d' : '#dce6f3'}"/>
  <image href="data:image/png;base64,${b64}" width="${W}" height="${H}" opacity="${dark ? 0.18 : 0.35}" preserveAspectRatio="none"/>
  <g clip-path="url(#cl)"><rect width="${W}" height="${H}" fill="${dark ? '#222d45' : '#e6e9f0'}"/>
  <image href="data:image/png;base64,${b64}" width="${W}" height="${H}" opacity="${dark ? 0.7 : 1}" preserveAspectRatio="none"/></g>
  ${o.locations.map((l) => `<path d="${l.path}" fill="none" stroke="${dark ? '#0c1322' : '#ffffff'}" stroke-opacity="0.8" stroke-width="0.6"/>`).join('')}
  <path d="${paths}" fill="none" stroke="${dark ? '#cfd8ee' : '#1d2a47'}" stroke-width="0.9"/></svg>`;
};
for (const th of ['light', 'dark']) await sharp(Buffer.from(svg(th))).png().toFile(`${OUT}${country}-${th}${mode ? '-' + mode : ''}.png`);
console.log(JSON.stringify({ country, viewBox: [W, H], out: [OW, OH], srcPx: [w, h], srcKmPerPx: +srcKmPerPx.toFixed(2), mapKmPerUnit: +((srcKmPerPx * w) / W).toFixed(2), webpKB: +(webp.length / 1024).toFixed(1), jpgKB: +(jpg.length / 1024).toFixed(1), ms: Date.now() - t0 }));
