// The ground and the period features of battle.yaml: the woods, closes,
// villages, roads and ground cover of 1415 from notes/places.json (drawn for
// notes/topography.md from the Carte d'état-major, Cassini, OpenStreetMap and
// the sources), the churches, castle mound, abbey and pond from
// notes/osm-features.geojson, and the modern works left out of the relief.
// Writes downloads/geometry.json: { areas, features, excludes }, each a list
// of YAML flow lines for tools/research/assemble.mjs.
//   node research/geometry.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { item, raw } from '../tools/research/features.mjs';

const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const json = (f) => JSON.parse(readFileSync(here(f), 'utf8'));
const places = new Map(json('notes/places.json').features.map((f) => [f.properties.id, f]));
const osm = json('notes/osm-features.geojson').features;
const kx = 111320 * Math.cos((50.46 * Math.PI) / 180), ky = 111230;
// The relief frame (battle.in.yaml view, 5.2 x 3.6 km round [2.1420, 50.4600], with margin [0.35, 0.45]):
// features wholly outside it are left out, the rest cut at its edge.
export const FRAME = { w: 2.07966, e: 2.20434, s: 50.42925, n: 50.49075 };
const EDGES = [[(p) => p[0] >= FRAME.w, (a, b) => cut(a, b, 0, FRAME.w)], [(p) => p[0] <= FRAME.e, (a, b) => cut(a, b, 0, FRAME.e)],
  [(p) => p[1] >= FRAME.s, (a, b) => cut(a, b, 1, FRAME.s)], [(p) => p[1] <= FRAME.n, (a, b) => cut(a, b, 1, FRAME.n)]];
function cut(a, b, k, v) { const t = (v - a[k]) / (b[k] - a[k]); return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; }
/** A ring cut to the frame (Sutherland-Hodgman), closed. */
function clipRing(r) {
  let pts = r.slice(0, -1);
  for (const [inside, at] of EDGES) {
    const out = [];
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; if (inside(p)) { out.push(p); if (!inside(q)) out.push(at(p, q)); } else if (inside(q)) out.push(at(p, q)); });
    pts = out;
  }
  return pts.length ? [...pts, pts[0]] : pts;
}
/** A line cut to the frame: its longest stretch inside. */
function clipLine(l) {
  const runs = []; let run = [];
  for (let i = 0; i < l.length - 1; i++) {
    let a = l[i], b = l[i + 1], ok = true;
    for (const [inside, at] of EDGES) { const ia = inside(a), ib = inside(b); if (!ia && !ib) { ok = false; break; } if (!ia) a = at(a, b); else if (!ib) b = at(a, b); }
    if (!ok) { if (run.length) runs.push(run); run = []; continue; }
    if (!run.length) run.push(a);
    run.push(b);
    if (b !== l[i + 1]) { runs.push(run); run = []; }
  }
  if (run.length) runs.push(run);
  return runs.sort((x, y) => y.length - x.length)[0] || [];
}
const r5 = (p) => [+p[0].toFixed(5), +p[1].toFixed(5)];
const flat = (pts) => `[${pts.map((p) => `[${r5(p).join(', ')}]`).join(', ')}]`;
const inFrame = (pts) => pts.some(([lon, lat]) => lon >= FRAME.w && lon <= FRAME.e && lat >= FRAME.s && lat <= FRAME.n);
const P = (id) => { const f = places.get(id); if (!f) throw new Error(`places.json has no ${id}`); return f; };
const ring = (id) => P(id).geometry.coordinates[0];
const src = (id, extra = '') => `${P(id).properties.source}${extra} (notes/places.json ${id}; topography.md)`;
const areas = [], features = [], excludes = [];

// ---- Ground. The default (battle.in.yaml) is open field sown with young wheat; the English side may have been fallow.
// An irregular outline round where the English stood and lodged (places.json gives only a box, which would read as a drawn shape).
const fallowRing = (() => {
  const c = [2.1440, 50.4545], n = 28, rx = 620, ry = 430;
  let h = 7919; const rnd = () => ((h = (h * 16807) % 2147483647) / 2147483647);
  const pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = 0.82 + rnd() * 0.3; return [c[0] + (rx * k * Math.cos(a)) / kx, c[1] + (ry * k * Math.sin(a)) / ky]; });
  return [...pts, pts[0]];
})();
areas.push(`      - ${item({ kind: 'fallow', name: 'Fallow by Maisoncelle', label: 'Fallow', polygon: raw(flat(fallowRing)), text: 'Fallow and stubble, firmer going than the sown field to the north: the Ruisseauville chronicle has the English "on the fallows and on hard ground". Le Fèvre, who was with them, has them draw up on young green wheat.', source: src('ground-english-side'), estimate: true, why: 'The two sources disagree; the extent is drawn round where the English stood and lodged, about 1.2 by 0.9 km, as an estimate' })}`);
for (const [id, label, text] of [
  ['wood-maisoncelle-1415', 'Maisoncelle closes', 'The gardens, orchards and hedged closes of Maisoncelle, where the English spent the night of 24 October and left their baggage, horses, pages and sick.'],
  ['closes-ruisseauville-1415', 'Ruisseauville closes', 'Orchards and hedged closes round Ruisseauville and its abbey, behind the French.'],
]) areas.push(`      - ${item({ kind: 'gardens', name: label, label, polygon: raw(flat(clipRing(ring(id)))), text, source: src(id), estimate: true, why: 'The closes of the 1820s-60s (Carte d\'état-major) as the best guide to those of 1415' })}`);

// ---- Woods of 1415 (topography.md 3). The two that close the field are named as the chroniclers name them.
const WOODS = [
  ['wood-azincourt-1415', 'Azincourt wood', ['the wood of Azincourt', 'the woods'], 'Le Fèvre\'s "petit bois" at Azincourt: the closes, orchards and wood round the village and castle, on the slope of le Morival'],
  ['wood-tramecourt-1415', 'Tramecourt wood', ['the wood of Tramecourt'], 'Le Fèvre\'s other "petit bois", at Tramecourt: the manor closes and park and the wooded slopes of les Creuses south of the village'],
  ['wood-carnoye-1415', 'Bois de la Carnoye', [], null],
  ['wood-bois-taquet-1415', 'Bois Taquet', [], null],
  ['wood-west-maisoncelle-1415', 'Bois Roger?', [], null],
  ['wood-longue-haie-1415', 'Bois de la Longue Haie', [], null],
  ['wood-vaulx-1415', 'Bois de Vaulx', [], null],
  ['wood-bois-commun-1415', 'Bois Commun', [], null],
  ['wood-blingel-1415', 'Bois de Blingel?', [], null],
  ['wood-above-blangy-1415', "Bois de l'Abbaye", [], null],
  ['wood-ruisseauville-abbey-1415', 'Abbey wood', [], null],
];
for (const [id, name, aliases, why] of WOODS) {
  const r = ring(id); if (!inFrame(r)) continue;
  const cert = P(id).properties.certainty;
  features.push(`    - ${item({ kind: 'woods', name, aliases: aliases.length ? aliases : undefined, polygon: raw(flat(clipRing(r))), source: src(id), estimate: true, why: why ?? (cert === 'estimate' ? 'Drawn from one old map only' : 'The wood of the Carte d\'état-major (1820-66), taken as standing in 1415 too') })}`);
}

// ---- Villages of 1415: small patches of houses at the church, inside their closes (topography.md 4).
const blob = ([lon, lat], r, n = 12) => {
  let h = Math.abs(Math.round(lon * 1e5) * 31 + Math.round(lat * 1e5)) % 2147483647 || 1;
  const rnd = () => ((h = (h * 16807) % 2147483647) / 2147483647);
  const pts = Array.from({ length: n }, (_, i) => { const k = 0.7 + rnd() * 0.5, a = (i / n) * Math.PI * 2; return [lon + (r * k * Math.cos(a)) / kx, lat + (r * k * Math.sin(a)) / ky]; });
  return [...pts, pts[0]];
};
const VILLAGES = [
  // place id, name, radius m, what stood there
  ['village-azincourt', 'Azincourt', 130, 'A village of mud-built cottages round its church and the castle of the lords of Azincourt.'],
  ['village-tramecourt', 'Tramecourt', 100, 'A hamlet by the manor of the lords of Tramecourt.'],
  ['village-maisoncelle', 'Maisoncelle', 90, 'The Gesta\'s "villula" with very few houses, among gardens and orchards: the English lodging on the night of 24 October.'],
  ['village-ruisseauville', 'Ruisseauville', 120, 'A village by the abbey of Sainte-Marie-au-Bois, where French lords lodged on the night of 24 October.'],
  ['village-canlers', 'Canlers', 80, ''], ['village-ambricourt', 'Ambricourt', 90, ''], ['village-bucamps', 'Bucamps', 70, ''], ['village-bealencourt', 'Béalencourt', 80, ''],
];
for (const [id, name, r] of VILLAGES) {
  const at = P(id).geometry.coordinates; if (!inFrame([at])) continue;
  features.push(`    - ${item({ kind: 'village', name, polygon: raw(flat(blob(at, r))), source: src(id, ', drawn as a patch of houses round the church'), estimate: true, why: 'How far each village of 1415 reached is not known: drawn small, inside its closes' })}`);
}
// Churches (today's, on the old sites), the castle mound of Azincourt, the manor of Tramecourt, the abbey and the motte of Canlers.
const osmPt = (start) => { const f = osm.find((x) => x.properties.name.startsWith(start)); if (!f) throw new Error(`no OSM feature ${start}`); return f; };
for (const [start, name] of [['Eglise Saint-Nicolas, Azincourt', 'Azincourt church'], ['Eglise Saint-Jean-Baptiste, Maisoncelle', 'Maisoncelle church'], ['Eglise Saint-Vaast, Tramecourt', 'Tramecourt church'], ['Eglise Saint-Nicaise, Ruisseauville', 'Ruisseauville church']]) {
  const f = osmPt(start);
  features.push(`    - ${item({ kind: 'church', name, named: false, at: raw(flat([f.geometry.coordinates]).slice(1, -1)), source: `OpenStreetMap (ODbL) ${[].concat(f.properties.osm).join(', ')}: today's church on the old site (topography.md 4)`, estimate: true, why: 'The church of 1415 stood on the same site; the building is later' })}`);
}
for (const [id, kind, name, aliases, why] of [
  ['castle-azincourt', 'castle', 'Azincourt castle', ['the castle of Azincourt', 'the castle'], 'The mound of the castle, with a farm on it by 1865; the castle of 1415 that gave the battle its name stood here'],
  ['manor-tramecourt', 'castle', 'Tramecourt manor', [], 'The manor of 1415 is assumed on the site of the later château'],
  ['abbey-ruisseauville', 'church', 'Abbey of Ruisseauville', ['the abbey of Ruisseauville'], 'Sainte-Marie-au-Bois, Augustinian canons; only a chapel is left'],
  ['motte-canlers', 'castle', 'Canlers motte', [], 'A motte, older than 1415'],
]) {
  const at = P(id).geometry.coordinates; if (!inFrame([at])) continue;
  features.push(`    - ${item({ kind, name, aliases: aliases.length ? aliases : undefined, at: raw(flat([at]).slice(1, -1)), source: src(id), estimate: true, why })}`);
}
// The village pond of Maisoncelle.
{
  const f = osmPt('Flot de Maisoncelle');
  features.push(`    - ${item({ kind: 'water', name: 'Flot de Maisoncelle', named: false, polygon: raw(flat(f.geometry.coordinates[0])), source: `OpenStreetMap (ODbL) ${[].concat(f.properties.osm).join(', ')} (topography.md 6)`, estimate: true, why: 'Today\'s village pond; its age is not known' })}`);
}

// ---- Roads of 1415: today's lines (OSM), each on the Carte d'état-major (topography.md 5).
const ROADS = [
  ['road-calais-1415', 'road', 'Calais road', ['the road to Calais', 'the Calais road'], 5, 'Today\'s D104 on the line of the road of the 1820s; the road the English meant to take through the field'],
  ['road-azincourt-tramecourt-1415', 'road', 'Azincourt–Tramecourt road', ['the Azincourt–Tramecourt road'], 4, 'Today\'s D71; on the état-major'],
  ['road-azincourt-maisoncelle-1415', 'track', 'Morival lane', ['the lane down le Morival'], 3, 'Today\'s D71 E3 down the dry valley of le Morival; on the état-major'],
  ['road-maisoncelle-blangy-1415', 'track', 'Blangy lane', [], 3, 'A lane on this line on the état-major; its age is a guess'],
  ['road-hesdin-fruges-1415', 'road', 'Hesdin–Fruges road', [], 5, 'Today\'s D928; on Cassini and the état-major'],
];
for (const [id, kind, name, aliases, width, why] of ROADS) {
  const l = P(id).geometry.coordinates; if (!inFrame(l)) continue;
  features.push(`    - ${item({ kind, name, aliases: aliases.length ? aliases : undefined, line: raw(flat(clipLine(l))), width_m: width, source: src(id), estimate: true, why })}`);
}

// ---- Named ground (topography.md 2, 8).
features.push(`    - ${item({ kind: 'hill', name: 'Le Morival', aliases: ['le Morival'], at: raw(flat([P('morival').geometry.coordinates]).slice(1, -1)), source: src('morival'), estimate: true, why: 'A dry valley, labelled here; Sutherland puts the fighting in it, against the traditional field' })}`);

// ---- Modern works left out of the relief (topography.md 9): railways, basins and reservoirs, quarries, levelled pitches.
for (const f of osm.filter((x) => x.properties.kind === 'modern-rail')) {
  const ls = f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const l of ls) if (inFrame(l)) excludes.push(`      - ${item({ name: 'Railway', line: raw(flat(clipLine(l))), width_m: 40, source: `OpenStreetMap (ODbL): ${f.properties.name}`, why: 'Built after 1878; its banks and cuttings are filled in from the ground round them' })}`);
}
for (const f of osm.filter((x) => x.properties.kind === 'modern-water' || /Industrial|Sports/.test(x.properties.name))) {
  const ps = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const p of ps) if (inFrame(p[0])) excludes.push(`      - ${item({ name: 'Modern work', polygon: raw(flat(clipRing(p[0]))), source: `OpenStreetMap (ODbL): ${f.properties.name}`, why: 'Dug or levelled in modern times; filled in from the ground round it' })}`);
}

mkdirSync(here('downloads'), { recursive: true });
writeFileSync(here('downloads/geometry.json'), JSON.stringify({ areas, features, excludes }));
console.error(`areas ${areas.length}, features ${features.length}, excludes ${excludes.length}`);
