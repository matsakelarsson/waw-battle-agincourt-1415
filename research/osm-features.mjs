// Today's ground round Azincourt from the OpenStreetMap extracts in downloads/
// (sh research/fetch.sh; queries in queries/osm-*.overpassql): the woods,
// streams and ponds as they are now, the villages, roads and lanes, the
// memorials and the museum, and the modern works the relief should leave out.
// Prints GeoJSON (lon/lat, 5 decimals, simplified to about 5 m); each feature
// carries {kind, name, osm: [ids]}.
//   node research/osm-features.mjs > research/notes/osm-features.geojson
// notes/topography.md says which of these stand for the ground of 1415.
import { readFileSync, existsSync } from 'node:fs';

const dl = (f) => new URL(`downloads/${f}`, import.meta.url).pathname;
const hasGeom = (e) => Boolean(e.geometry || e.members?.some((m) => m.geometry) || e.lat);
const elements = new Map();
for (const f of ['osm-water.json', 'osm-modern.json', 'osm-named.json', 'osm-roads.json', 'osm-landcover.json']) {
  if (!existsSync(dl(f))) { console.error(`missing downloads/${f}; run research/fetch.sh`); continue; }
  for (const e of JSON.parse(readFileSync(dl(f))).elements) {
    const key = `${e.type}/${e.id}`, old = elements.get(key);
    if (!old || (hasGeom(e) && !hasGeom(old))) elements.set(key, e);
  }
}
const get = (type, id) => {
  const e = elements.get(`${type}/${id}`);
  if (!e) throw new Error(`${type} ${id} is not in the downloads`);
  return e;
};

// The relief frame (notes/topography.md, "The view"): the view and its margin.
const VIEW = { w: 2.08, s: 50.405, e: 2.205, n: 50.50 };
// The battlefield and the ground the armies stood on, for small works and lanes.
const FIELD = { w: 2.115, s: 50.44, e: 2.17, n: 50.48 };
const geomOf = (e) => e.geometry || e.members?.flatMap((m) => m.geometry || []) || (e.lat ? [e] : []);
const inBox = (g, b) => g.some((p) => p.lon >= b.w && p.lon <= b.e && p.lat >= b.s && p.lat <= b.n);

const kx = 70930, ky = 111230; // metres per degree at 50.46 N
function simplify(pts, tol = 5) {
  if (pts.length < 3) return pts;
  const [a, b] = [pts[0], pts[pts.length - 1]];
  const dx = (b.lon - a.lon) * kx, dy = (b.lat - a.lat) * ky, L = Math.hypot(dx, dy);
  let worst = 0, at = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const px = (pts[i].lon - a.lon) * kx, py = (pts[i].lat - a.lat) * ky;
    const d = L === 0 ? Math.hypot(px, py) : Math.abs(px * dy - py * dx) / L;
    if (d > worst) { worst = d; at = i; }
  }
  if (worst <= tol) return [a, b];
  return [...simplify(pts.slice(0, at + 1), tol).slice(0, -1), ...simplify(pts.slice(at), tol)];
}
const coords = (pts) => simplify(pts).map((p) => [+p.lon.toFixed(5), +p.lat.toFixed(5)]);
const same = (p, q) => p.lat === q.lat && p.lon === q.lon;

// Joins way geometries end to end into as few lines (or rings) as they allow.
function chain(geoms) {
  const left = geoms.map((g) => [...g]), out = [];
  while (left.length) {
    let line = left.shift(), grew = true;
    while (grew) {
      grew = false;
      for (let i = 0; i < left.length; i++) {
        const g = left[i];
        if (same(line.at(-1), g[0])) line = [...line, ...g.slice(1)];
        else if (same(line.at(-1), g.at(-1))) line = [...line, ...[...g].reverse().slice(1)];
        else if (same(line[0], g.at(-1))) line = [...g, ...line.slice(1)];
        else if (same(line[0], g[0])) line = [...[...g].reverse(), ...line.slice(1)];
        else continue;
        left.splice(i, 1); grew = true; break;
      }
    }
    out.push(line);
  }
  return out;
}
function rings(ref) {
  const [type, id] = ref.split('/'), e = get(type, id);
  if (type === 'way') return [e.geometry];
  return chain(e.members.filter((m) => m.type === 'way' && m.role !== 'inner' && m.geometry).map((m) => m.geometry));
}

const features = [];
const feature = (kind, name, osm, geometry, props) => features.push({ type: 'Feature', properties: { kind, name, osm, ...props }, geometry });
function area(name, kind, refs, props = {}) {
  if (!refs.length) { console.error(`nothing for ${name}`); return; }
  const polys = refs.flatMap(rings).filter((r) => r.length > 3).map((r) => [coords(r)]);
  feature(kind, name, refs, polys.length === 1 ? { type: 'Polygon', coordinates: polys[0] } : { type: 'MultiPolygon', coordinates: polys }, props);
}
function line(name, kind, refs, props = {}) {
  if (!refs.length) { console.error(`nothing for ${name}`); return; }
  const lines = chain(refs.flatMap((r) => {
    const [type, id] = r.split('/'), e = get(type, id);
    return type === 'way' ? [e.geometry] : e.members.filter((m) => m.type === 'way' && m.geometry).map((m) => m.geometry);
  })).map(coords);
  feature(kind, name, refs, lines.length === 1 ? { type: 'LineString', coordinates: lines[0] } : { type: 'MultiLineString', coordinates: lines }, props);
}
function point(name, kind, ref, props = {}) {
  const e = get(...ref.split('/'));
  const g = e.lat ? [e] : geomOf(e);
  const c = e.lat ? e : e.bounds ? { lat: (e.bounds.minlat + e.bounds.maxlat) / 2, lon: (e.bounds.minlon + e.bounds.maxlon) / 2 }
    : { lat: g.reduce((s, p) => s + p.lat, 0) / g.length, lon: g.reduce((s, p) => s + p.lon, 0) / g.length };
  feature(kind, name, [ref], { type: 'Point', coordinates: [+c.lon.toFixed(5), +c.lat.toFixed(5)] }, props);
}
function points(name, kind, refs, props = {}) {
  if (!refs.length) { console.error(`nothing for ${name}`); return; }
  const cs = refs.map((r) => {
    const e = get(...r.split('/')), g = geomOf(e);
    const c = e.lat ? e : { lat: g.reduce((s, p) => s + p.lat, 0) / g.length, lon: g.reduce((s, p) => s + p.lon, 0) / g.length };
    return [+c.lon.toFixed(5), +c.lat.toFixed(5)];
  });
  feature(kind, name, refs, { type: 'MultiPoint', coordinates: cs }, props);
}
const refs = (test, types = ['way'], box = VIEW) => [...elements.values()]
  .filter((e) => types.includes(e.type) && hasGeom(e) && test(e.tags || {}) && inBox(geomOf(e), box))
  .map((e) => `${e.type}/${e.id}`);
const w = (...ids) => ids.map((i) => `way/${i}`);
const n = (i) => `node/${i}`;

// --- Water today. The field itself is chalk upland with dry valleys: no stream
// runs in it. The Ternoise is the river the English crossed at Blangy on 24 October.
line('La Ternoise (crossed at Blangy-sur-Ternoise on 24 October)', 'stream-now',
  refs((t) => t.name === 'La Ternoise' && t.waterway === 'river', ['way']));
line('Le Fond Vasseur (Avondance, west of Ruisseauville)', 'stream-now', refs((t) => t.name === 'Le Fond Vasseur'));
line('Unnamed streams and ditches in view', 'stream-now', refs((t) => /^(stream|ditch|drain)$/.test(t.waterway || '') && !t.name));
area('Flot de Maisoncelle (village pond)', 'water-now', w(1292816586));
area('Ponds in view', 'water-now', refs((t) => t.natural === 'water' && !t.name && !/^(reservoir|basin|wastewater)$/.test(t.water || ''), ['way', 'relation']));

// --- Woods today (OSM has no names on them).
area('Wood west of Tramecourt, north of the Azincourt-Tramecourt road (the one wood left by the field)', 'wood-now', w(42196749));
area('Woods today in the field and its approaches', 'wood-now',
  refs((t) => t.natural === 'wood' || t.landuse === 'forest', ['way', 'relation'], FIELD).filter((r) => r !== 'way/42196749'));
area('Woods today in view, outside the field', 'wood-now',
  refs((t) => t.natural === 'wood' || t.landuse === 'forest', ['way', 'relation'])
    .filter((r) => !inBox(geomOf(get(...r.split('/'))), FIELD)));
area('Orchards and meadows today in the field', 'grass-now',
  refs((t) => /^(orchard|meadow|grass|village_green)$/.test(t.landuse || '') || t.natural === 'grassland', ['way', 'relation'], FIELD));

// --- Villages (place nodes) and today's built-up land.
for (const [name, id] of [['Azincourt', 287440092], ['Tramecourt', 1709293972], ['Maisoncelle', 1709293730], ['Ruisseauville', 937628309],
  ['Canlers', 884686242], ['Ambricourt', 854479123], ['Blangy-sur-Ternoise', 1709293525], ['Béalencourt', 1002824743], ['Bucamps', 4451396592],
  ['Tilly-Capelle', 1709293967], ['Avondance', 1735087952], ['La Gacogne (hamlet by the Calvaire)', 8756064343], ['Sénécoville (hamlet)', 8756070558],
  ['Happegarbe (hamlet)', 9437806764]]) point(name, 'village', n(id));
area('Built-up land today in view (landuse residential, farmyard, commercial, retail)', 'modern',
  refs((t) => /^(residential|farmyard|commercial|retail)$/.test(t.landuse || ''), ['way', 'relation']));

// --- Roads and lanes today.
const road = (ref) => refs((t) => t.highway && (t.ref || '').replace(/\s+/g, ' ') === ref);
line('D104 Blangy - Ruisseauville (by the 1415 monument, La Gacogne and the Calvaire): the line of the road to Calais of 1415', 'road-now', road('D 104'));
line('D71 Azincourt - La Gacogne - Tramecourt - Ambricourt (the Azincourt-Tramecourt road)', 'road-now', road('D 71'));
line('D71 E3 Azincourt - Maisoncelle (in the dry valley west of the field)', 'road-now', road('D 71 E3'));
line('D107 E2 Béalencourt - Maisoncelle - the D104 by the monument', 'road-now', road('D 107 E2'));
line('D928 Hesdin - Fruges - Saint-Omer (the road on Cassini and the etat-major)', 'road-now', road('D 928'));
line('D154 Ruisseauville - Canlers - Verchin', 'road-now', road('D 154'));
line('Lanes in the field (unclassified and residential)', 'road-now',
  refs((t) => /^(unclassified|residential)$/.test(t.highway || '') && !t.ref, ['way'], FIELD));
line('Tracks in the field', 'track-now', refs((t) => t.highway === 'track', ['way'], FIELD));
line('Sentier le Henri V (waymarked walk round the field)', 'walk-now', ['relation/17886225']);

// --- Sites and memorials.
point('Calvaire de la Gacogne (cross on the traditional burial ground; chapel 1734-1793)', 'site', n(6940284257));
point('Stele "To those who have no grave" (2015), by La Gacogne', 'site', n(13395893022));
point('Stele to the Gallois de Fougieres, by La Gacogne', 'site', n(13395893023));
point("Le Monument d'Azincourt (1415 memorial on the D104)", 'site', n(3203213164));
point("Tour d'observation du champ de bataille (viewing tower by the monument)", 'site', 'way/1059774958');
point('Stele de la Paix, Maisoncelle', 'site', n(13643618328));
point('War memorial, Maisoncelle', 'site', n(11985161750));
point('Memorial of the de Chabot-Tramecourt family', 'site', n(11985185430));
point("Site de l'ancien chateau d'Azincourt (OSM)", 'site', n(13644722312));
point('Chateau de Tramecourt (17th-18th c., monument historique PA62000057)', 'site', 'way/245981672');
point('Centre Azincourt 1415 (museum)', 'site', 'way/1482312407');
point('Motte castrale de Canlers', 'site', n(9026330228));
point('Chapel left of the abbey of Sainte-Marie-au-Bois, Ruisseauville (abbey destroyed after 1789; Rue de l\'Abbaye)', 'site', 'way/613155362');
for (const [name, id] of [['Eglise Saint-Nicolas, Azincourt (1569)', 232903649], ['Eglise Saint-Jean-Baptiste, Maisoncelle', 366825756],
  ['Eglise Saint-Vaast, Tramecourt', 245981774], ['Eglise Saint-Nicaise, Ruisseauville', 245879756], ['Eglise Notre-Dame-du-Rosaire, Canlers', 245779077],
  ['Eglise Sainte-Marguerite, Ambricourt', 245773548], ['Eglise Saint-Gilles, Blangy-sur-Ternoise', 165774437], ['Eglise Saint-Jacques, Béalencourt', 246589732],
  ['Eglise Saint-Laurent, Bucamps', 232903648], ['Chapelle Saint-Lievin, Azincourt', 1488686797]]) point(name, 'church', `way/${id}`);
points('Wayside crosses in the field', 'site', refs((t) => t.historic === 'wayside_cross' && !t.name, ['node'], FIELD));

// --- Modern works to leave out of the relief.
points('Wind turbines in view (2007-2025)', 'modern-wind', refs((t) => t.power === 'generator' && t['generator:source'] === 'wind', ['node', 'way']));
area('Wind farms in view (OSM power=plant relations; turbine pads and access tracks)', 'modern-wind',
  refs((t) => t.power === 'plant', ['relation']).filter((r) => rings(r).some((g) => g.length > 3)));
area('Solar arrays in view', 'modern', refs((t) => t.power === 'generator' && t['generator:source'] === 'solar'));
line('Ligne de Saint-Pol-sur-Ternoise a Etaples (railway, 1878) in the Ternoise valley', 'modern-rail',
  refs((t) => t.railway === 'rail' && /Saint-Pol/.test(t.name || '')));
line('Disused and abandoned railways in view (Anvin - Calais, Aire - Berck)', 'modern-rail',
  refs((t) => /^(abandoned|disused)$/.test(t.railway || '')));
line('Dams in view', 'modern-embankment', refs((t) => t.waterway === 'dam'));
area('Reservoirs, basins and covered reservoirs in view', 'modern-water',
  refs((t) => /^(reservoir|basin|wastewater)$/.test(t.water || '') || t.landuse === 'basin' || t.man_made === 'reservoir_covered', ['way', 'relation']));
area('Industrial land and quarries in view', 'modern', refs((t) => /^(industrial|quarry|landfill|construction)$/.test(t.landuse || ''), ['way', 'relation']));
area('Sports pitches and parks in view (levelled)', 'modern', refs((t) => /^(pitch|sports_centre|stadium|park)$/.test(t.leisure || ''), ['way', 'relation']));
area('Car parks in the field (museum, monument)', 'modern', refs((t) => t.amenity === 'parking', ['way'], FIELD));
points('Water towers, masts and towers in view', 'modern', refs((t) => /^(water_tower|mast|tower)$/.test(t.man_made || ''), ['node', 'way']));

console.log(JSON.stringify({ type: 'FeatureCollection', features }, null, 0).replace(/\},\{"type":"Feature"/g, '},\n{"type":"Feature"'));
