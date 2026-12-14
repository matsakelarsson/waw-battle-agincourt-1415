# Research for the Battle of Agincourt (1415)

`downloads/` is git-ignored. Rebuild it with:

```sh
sh research/fetch.sh            # fetch what is missing
REFETCH=1 sh research/fetch.sh  # fetch everything again
node research/osm-features.mjs > research/notes/osm-features.geojson
```

`fetch.sh` runs each block in `fetch.d/*.sh` in turn. They send the
User-Agent `battle-map-research/1.0` and stop at the first failed request; the
header of each block lists what it fetches. Downloads are read only as data
(`python3 -I` for the one Python script).

## Notes

| File | What it holds |
|---|---|
| `notes/chronology.md` | The sources and how far to trust them; the march (A1–A10: Harfleur, the Somme, Blangy, the night of rain and silence); the day step by step (B1–B26, from the masses to the march out on the 26th); where the sources disagree (D1–D17). Every claim marked attested or modern, with the Latin or French and a translation. |
| `notes/time-of-day.md` | Every time word in the sources, sun and moon at Azincourt on Julian 25 October 1415 (sunrise 06:54, sunset 16:34, local mean time; a last-quarter moon), how long each phase lasted, and the clock the map uses (§ 8). |
| `notes/forces.md` | Numbers on each side (the pay records, the chroniclers, the moderns), the orders of battle (the Berry herald's banners, the French plan of BL Cotton Caligula D V), the archers' wings and wedges, the losses, and the split into map units. |
| `notes/people.md` | Each person to follow: role, place, time and fate, and which source says so. |
| `notes/topography.md` | Where the battle was (the traditional field against Sutherland's Morival valley); the woods and the gap between them; the villages, churches and castle; the roads; the ground cover of 1415 (sown wheat, the fallow); heights and slopes on the elevation grid; the modern works to leave out (with OSM ids). What could not be fetched is at its head. |
| `notes/places.json` | The ground of 1415 as GeoJSON: woods, closes, villages, roads, positions. Hand-made from the sources named in each feature, with a certainty; no script writes it. |
| `notes/osm-features.geojson` | Today's woods, ponds, villages, roads, monuments and modern works, each with its OSM ids (`osm-features.mjs`). |

## Scripts

| File | What it does |
|---|---|
| `fetch.d/dem.sh` | Builds the elevation grid `downloads/rgealti-5m` from IGN's RGE ALTI, read as 32-bit floats through the Géoplateforme WMS-R. |
| `dem.mjs` | Samples the grid: `at`, `top`, `low`, `line`. |
| `gaps.py` | Measures the open ground between the woods at a latitude, for the gap in `topography.md`. |
| `osm-features.mjs` | Writes `notes/osm-features.geojson` from the OpenStreetMap answers (`queries/*.overpassql`). |
| `geometry.mjs` | The ground and features from `places.json` and OSM: the fallow, the closes, the woods, the villages, churches, castle and manor, the pond, the roads and lanes, le Morival, and the modern works left out of the relief; all cut to the relief's frame. |
| `units.mjs` | The units and people in metres east and north of the centre of the English advanced line (`tools/research/tracks.mjs`); the clock is `time-of-day.md` § 8. |
| `battle.in.yaml` | Everything in `battle.yaml` but the generated parts (`@@EXCLUDES@@`, `@@AREAS@@`, `@@FEATURES@@`, `@@UNITS@@`, `@@PEOPLE@@`), which `node tools/research/assemble.mjs` fills in. Each moment's `t:` names the notes it is written from. |

`npm run tracks` checks what the build does not: opposing units close with
neither engaged, friendly blocks over each other, fast moves, events far from
their person. Findings the battle means go in `check-allow.txt`, each with a
reason; there are none.

## What could not be fetched

- The modern books (Curry 2000, 2005 and 2015; Barker; Keegan; Burne;
  Rogers; Sumption; Mortimer) and Taylor and Roskell's Gesta (1975): not open.
  Their figures come through the Wikipedias' citations, marked so.
- The Chronique de Ruisseauville, Juvénal des Ursins, Gilles le Bouvier, the
  Cordeliers, Gruel, Fenin, Walsingham, Hardyng and the London chronicles:
  read only through Nicolas', Wylie's or Belleval's quotations.
- Sutherland's article (*Journal of Conflict Archaeology* 1) and Livingston's
  "Where was Agincourt fought?" (2019): not open; abstracts and summaries
  only.
- IGN's description of the BD CARTO État-major (redirected; the Wayback
  Machine answered 429), the UK National Archives' campaign page (500) and
  the FutureLearn course (403).
- Woodford's map of 1818, the cadastre of 1825 and the plans in Nicolas and
  Belleval: the OCR texts carry no images.
