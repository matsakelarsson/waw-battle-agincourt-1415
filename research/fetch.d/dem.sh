#!/bin/sh
# --- The elevation grid (notes/topography.md): IGN's RGE ALTI (bare-earth
# terrain model from lidar, 1 m, merged to 5 m where older), IGN Geoplateforme
# (data.geopf.fr), Licence Ouverte / Etalab 2.0 ("Source: IGN"). Read through
# the WMS-R as raw 32-bit floats (FORMAT=image/x-bil;bits=32) in 3 x 3 tiles
# of 1,000 x 900 cells, and assembled to one lon/lat grid of 0.00007 deg lon x
# 0.000045 deg lat (about 5.0 x 5.0 m at 50.46 N) over w 2.035, e 2.245,
# s 50.3985, n 50.52 (3,000 x 2,700 cells), in the format of
# tools/terrain.mjs (terrain.relief.elevation.grid): downloads/rgealti-5m.json
# and .bin (float32 little-endian, north row first, m above NGF-IGN69; no data
# as NaN). WMS 1.3.0 with EPSG:4326 takes BBOX as lat,lon (s,w,n,e). The tiles
# are deleted once the grid is written; skipped while the grid exists unless
# REFETCH=1. The Geoplateforme allows about one request a second.
set -e
cd "$(dirname "$0")/.."
D=downloads
mkdir -p "$D/rgealti-tiles"
UA="battle-map-research/1.0"
WMS="https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&STYLES=&CRS=EPSG:4326"
num() { awk "BEGIN { printf \"%.6f\", $1 }"; }
if [ ! -s "$D/rgealti-5m.bin" ] || [ -n "$REFETCH" ]; then
  for r in 0 1 2; do for c in 0 1 2; do
    f="$D/rgealti-tiles/r${r}c${c}.bil"
    w=$(num "2.035 + $c * 0.07"); e=$(num "2.035 + ($c + 1) * 0.07")
    n=$(num "50.52 - $r * 0.0405"); s=$(num "50.52 - ($r + 1) * 0.0405")
    for try in 1 2 3; do
      curl -fsSL --http1.1 --retry 5 --retry-all-errors --retry-delay 10 -A "$UA" -o "$f" \
        "$WMS&LAYERS=ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES&BBOX=$s,$w,$n,$e&WIDTH=1000&HEIGHT=900&FORMAT=image/x-bil;bits=32" || true
      [ "$(wc -c < "$f" | tr -d ' ')" = 3600000 ] && break
      sleep 5
    done
    [ "$(wc -c < "$f" | tr -d ' ')" = 3600000 ] || { echo "tile $f: wrong size" >&2; exit 1; }
    echo "$f"; sleep 1
  done; done
  python3 -I - "$D" <<'PY'
import sys, json, numpy as np
d = sys.argv[1]
a = np.vstack([np.hstack([np.fromfile(f"{d}/rgealti-tiles/r{r}c{c}.bil", '<f4').reshape(900, 1000) for c in range(3)]) for r in range(3)])
a[a < -30] = np.nan
a.astype('<f4').tofile(f"{d}/rgealti-5m.bin")
json.dump({"w": 2.035, "s": 50.3985, "e": 2.245, "n": 50.52, "nx": a.shape[1], "ny": a.shape[0],
           "source": "IGN RGE ALTI (ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES), WMS-R data.geopf.fr, Licence Ouverte Etalab 2.0",
           "units": "m above NGF-IGN69", "nodata": "NaN"}, open(f"{d}/rgealti-5m.json", "w"))
print(f"{d}/rgealti-5m.bin", a.shape, np.nanmin(a), np.nanmax(a), int(np.isnan(a).sum()), "NaN")
PY
  rm -rf "$D/rgealti-tiles"
fi
