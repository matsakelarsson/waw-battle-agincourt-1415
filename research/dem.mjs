// Today's bare ground round Azincourt from IGN's RGE ALTI (downloads/rgealti-5m,
// fetch.d/dem.sh), to find heights and sample profiles for notes/topography.md.
//   node research/dem.mjs at lon,lat [lon,lat ...]        height at each point
//   node research/dem.mjs top lon,lat radius_m            highest cell within radius_m
//   node research/dem.mjs low lon,lat radius_m            lowest cell within radius_m
//   node research/dem.mjs line lon,lat lon,lat [step_m]   heights along a line
// Also imported: kx, ky (metres per degree), height(lon, lat), FRAME.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const here = (f) => fileURLToPath(new URL(f, import.meta.url));
export const kx = 111320 * Math.cos((50.46 * Math.PI) / 180), ky = 111230;
const meta = JSON.parse(readFileSync(here('downloads/rgealti-5m.json'), 'utf8'));
export const FRAME = { w: meta.w, s: meta.s, e: meta.e, n: meta.n };
let data = null;
/** Height in metres (NGF-IGN69) at lon, lat, bilinear between cells; NaN outside. */
export function height(lon, lat) {
  if (!data) { const b = readFileSync(here('downloads/rgealti-5m.bin')); data = new Float32Array(b.buffer, b.byteOffset, b.length / 4); }
  const x = ((lon - meta.w) / (meta.e - meta.w)) * meta.nx - 0.5, y = ((meta.n - lat) / (meta.n - meta.s)) * meta.ny - 0.5;
  const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j;
  if (i < 0 || j < 0 || i >= meta.nx - 1 || j >= meta.ny - 1) return NaN;
  const v = (a, b) => data[b * meta.nx + a];
  return (v(i, j) * (1 - fx) + v(i + 1, j) * fx) * (1 - fy) + (v(i, j + 1) * (1 - fx) + v(i + 1, j + 1) * fx) * fy;
}
const P = (s) => s.split(',').map(Number);
const dist = (a, b) => Math.hypot((b[0] - a[0]) * kx, (b[1] - a[1]) * ky);
function scan(c, r, better) {
  let best = null;
  for (let dy = -r; dy <= r; dy += 5) for (let dx = -r; dx <= r; dx += 5) {
    if (Math.hypot(dx, dy) > r) continue;
    const p = [c[0] + dx / kx, c[1] + dy / ky], h = height(...p);
    if (!Number.isNaN(h) && (!best || better(h, best[1]))) best = [p, h];
  }
  return best;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [cmd, ...a] = process.argv.slice(2);
  const f = (p) => `${p[0].toFixed(5)},${p[1].toFixed(5)}`;
  if (cmd === 'at') for (const s of a) console.log(s, height(...P(s)).toFixed(1));
  else if (cmd === 'top' || cmd === 'low') { const b = scan(P(a[0]), +a[1], cmd === 'top' ? (x, y) => x > y : (x, y) => x < y); console.log(cmd, f(b[0]), b[1].toFixed(1), 'm', Math.round(dist(P(a[0]), b[0])), 'm from centre'); }
  else if (cmd === 'line') {
    const [p, q] = [P(a[0]), P(a[1])], step = +(a[2] || 50), L = dist(p, q);
    for (let d = 0; d <= L + 0.1; d += step) { const k = d / L, r = [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]; console.log(Math.round(d), f(r), height(...r).toFixed(1)); }
  } else console.log('usage: at | top | low | line (see the header)');
}
