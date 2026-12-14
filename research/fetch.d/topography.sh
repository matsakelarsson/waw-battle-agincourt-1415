#!/bin/sh
# --- Topography (notes/topography.md): the ground of 25 October 1415 between
# Blangy-sur-Ternoise, Maisoncelle, Azincourt, Tramecourt and Ruisseauville.
# Into research/downloads/ (git-ignored):
#  - IGN Geoplateforme (data.geopf.fr), Licence Ouverte / Etalab 2.0
#    ("Source: IGN"), over the frame of the elevation grid (fetch.d/dem.sh):
#    w 2.035, e 2.245, s 50.3985, n 50.52, plate carree (EPSG:4326):
#    * topo-etatmajor40.jpg   Carte d'etat-major 1:40,000 (surveyed 1820-66;
#                             GEOGRAPHICALGRIDSYSTEMS.ETATMAJOR40), 3,000 x
#                             2,700 px, the grid's own cells (about 5 m);
#    * topo-cassini-bnf.jpg,  the Cassini map (1:86,400, sheet surveyed in the
#      topo-cassini-an.jpg    mid-18th century): BNF-IGNF_ and AN-IGNF_
#                             GEOGRAPHICALGRIDSYSTEMS.CASSINI (the BnF copy
#                             and the "exemplaire du roi"), same size;
#    * topo-ortho1950-field.jpg  aerial photographs 1950-65
#                             (ORTHOIMAGERY.ORTHOPHOTOS.1950-1965) of the field
#                             only, w 2.08, e 2.18, s 50.42, n 50.49,
#                             3,560 x 3,890 px (about 2 m);
#    * vectors by WFS (GeoJSON, lon/lat) from the BD CARTO Etat-major, drawn
#      from the same 1820-66 map (NIVEAU4): land cover c_1_1_ocs_ancien (woods
#      are theme EM9.1), roads b_1_troncon_de_route, streams
#      b_3_troncon_de_cours_d_eau, buildings c_2_1_batiment, built-up areas
#      c_3_zone_urbaine (topo-em-*.json); and today's lieux-dits of BD TOPO
#      (lieu_dit_non_habite, topo-bdtopo-lieux-dits.json);
#    * the capabilities of the WMS-R, for the layer names (topo-wmsr-capabilities.xml).
#  - OpenStreetMap extracts from Overpass (ODbL, "(c) OpenStreetMap
#    contributors"), one per query in queries/osm-*.overpassql.
#  - Texts (Internet Archive OCR, public domain): the Gesta Henrici Quinti
#    (ed. Williams 1850), Monstrelet (tr. Johnes 1840; ed. Douet-d'Arcq iii
#    1859), Waurin (ed. Hardy ii 1868; tr. Hardy 1887), Le Fevre de Saint-Remy
#    (ed. Morand i 1876), the Religieux de Saint-Denis (ed. Bellaguet v 1844),
#    N. H. Nicolas, History of the Battle of Agincourt (1833), R. de Belleval,
#    Azincourt (1865), J. H. Wylie, The Reign of Henry the Fifth ii (1919),
#    C. Oman, A History of the Art of War in the Middle Ages ii (1924).
#  - Web pages: Wikipedia (en and fr, wikitext through the API) on the battle
#    and the places in the frame; the Medievalists.net page with the abstract
#    of T. Sutherland, "The Battle of Agincourt: an alternative location?"
#    (Journal of Conflict Archaeology 1, 2005); Medieval Histories on
#    M. Livingston's placement (2023); T. Sutherland's Agincourt Battlefield
#    Archaeology Project pages.
# The Geoplateforme allows about one request a second and Overpass asks for
# one query at a time: the script waits a little between calls.
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
D=downloads
mkdir -p "$D"
UA="battle-map-research/1.0"
pause() { node -e 'setTimeout(() => {}, 1100)'; }
topo_src() { # topo_src <file under downloads/> <url>
  if [ -s "$D/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --http1.1 --retry 5 --retry-all-errors --retry-delay 10 -A "$UA" -o "$D/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "$D/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
  echo "$D/$1"; pause
}
# HTML to plain text beside it (same name, .txt), for grep and quoting.
topo_text() { # topo_text <file.html>
  [ -s "$D/${1%.html}.txt" ] && [ -z "$REFETCH" ] && return 0
  python3 -I -c '
import sys, html, re
t = open(sys.argv[1], encoding="utf-8", errors="replace").read()
t = re.sub(r"(?s)<(script|style).*?</\1>", "", t)
t = re.sub(r"<br\s*/?>|</p>|</div>|</h\d>|</li>|</tr>", "\n", t)
t = html.unescape(re.sub(r"<[^>]+>", "", t))
open(sys.argv[2], "w").write(re.sub(r"\n\s*\n+", "\n\n", t))' "$D/$1" "$D/${1%.html}.txt"
}
topo_pdf() { # topo_pdf <file.pdf> <url>: and its text beside it
  topo_src "$1" "$2"
  [ -s "$D/${1%.pdf}.txt" ] && [ -z "$REFETCH" ] && return 0
  pdftotext -layout "$D/$1" "$D/${1%.pdf}.txt"
}

# ---------------------------------------------------------------------------
# 1. IGN rasters. WMS 1.3.0 with EPSG:4326 takes BBOX as lat,lon (s,w,n,e).
WMS="https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&STYLES=&CRS=EPSG:4326"
FRAME="50.3985,2.035,50.52,2.245"
topo_src topo-wmsr-capabilities.xml "https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetCapabilities"
topo_src topo-etatmajor40.jpg "$WMS&LAYERS=GEOGRAPHICALGRIDSYSTEMS.ETATMAJOR40&BBOX=$FRAME&WIDTH=3000&HEIGHT=2700&FORMAT=image/jpeg"
topo_src topo-cassini-bnf.jpg "$WMS&LAYERS=BNF-IGNF_GEOGRAPHICALGRIDSYSTEMS.CASSINI&BBOX=$FRAME&WIDTH=3000&HEIGHT=2700&FORMAT=image/jpeg"
topo_src topo-cassini-an.jpg "$WMS&LAYERS=AN-IGNF_GEOGRAPHICALGRIDSYSTEMS.CASSINI&BBOX=$FRAME&WIDTH=3000&HEIGHT=2700&FORMAT=image/jpeg"
# The photographs come only as RGBA PNG: kept as a grey JPEG.
if [ ! -s "$D/topo-ortho1950-field.jpg" ] || [ -n "$REFETCH" ]; then
  topo_src topo-ortho1950-field.png "$WMS&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS.1950-1965&BBOX=50.42,2.08,50.49,2.18&WIDTH=3560&HEIGHT=3890&FORMAT=image/png"
  python3 -I -c '
import sys
from PIL import Image
im = Image.open(sys.argv[1]); im.load(); assert im.size == (3560, 3890), im.size
im.convert("L").save(sys.argv[2], quality=85)' "$D/topo-ortho1950-field.png" "$D/topo-ortho1950-field.jpg"
  rm -f "$D/topo-ortho1950-field.png"
fi
for f in topo-etatmajor40.jpg topo-cassini-bnf.jpg topo-cassini-an.jpg topo-ortho1950-field.jpg; do
  [ "$(head -c 2 "$D/$f" | od -An -tx1 | tr -d " \n")" = ffd8 ] || { echo "$D/$f is not a JPEG (a WMS error?)" >&2; rm -f "$D/$f"; exit 1; }
done

# ---------------------------------------------------------------------------
# 2. BD CARTO Etat-major vectors by WFS over the frame (each well under 5,000
# features).
WFS="https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&OUTPUTFORMAT=application/json&SRSNAME=EPSG:4326"
for t in c_1_1_ocs_ancien b_1_troncon_de_route b_3_troncon_de_cours_d_eau c_2_1_batiment c_3_zone_urbaine; do
  topo_src "topo-em-$t.json" "$WFS&TYPENAMES=BDCARTO_ETAT-MAJOR.NIVEAU4:$t&BBOX=$FRAME,urn:ogc:def:crs:EPSG::4326&COUNT=5000"
  grep -q '"numberReturned":5000' "$D/topo-em-$t.json" && { echo "topo-em-$t.json: 5,000 features, page it" >&2; exit 1; }
done
# Today's place names (lieux-dits) of BD TOPO over the frame: the field names
# that survive (le Morival, Champs de la Bataille d'Azincourt, Bois de la
# Carnoye, les Cotes de Saint-Georges, le Buisson du Grand Camp ...).
topo_src topo-bdtopo-lieux-dits.json "$WFS&TYPENAMES=BDTOPO_V3:lieu_dit_non_habite&BBOX=$FRAME,urn:ogc:def:crs:EPSG::4326&COUNT=5000"
# IGN's description of the base (DC_DL_BDCARTO-EM_1-0.pdf, with the theme
# codes) now redirects to cartes.gouv.fr and the Wayback Machine answered 429:
# not fetched; notes/topography.md reads the codes off the map instead.

# ---------------------------------------------------------------------------
# 3. OpenStreetMap extracts from Overpass, one query at a time, with backoff.
for q in osm-landcover osm-water osm-named osm-roads osm-modern; do
  head -c 1 "$D/$q.json" 2>/dev/null | grep -q "{" && [ -z "$REFETCH" ] && continue
  for round in 1 2 3 4 5; do
    curl -s --retry 3 --retry-delay 30 -A "$UA" --data-urlencode "data@queries/$q.overpassql" \
      https://overpass-api.de/api/interpreter -o "$D/$q.json" || true
    head -c 1 "$D/$q.json" 2>/dev/null | grep -q '{' && break
    rm -f "$D/$q.json"
    node -e "setTimeout(() => {}, ${round}0000)"
  done
  [ -f "$D/$q.json" ] || { echo "Overpass gave no answer for queries/$q.overpassql" >&2; exit 1; }
  echo "$D/$q.json"; node -e 'setTimeout(() => {}, 5000)'
done

# ---------------------------------------------------------------------------
# 4. Texts, OCR from the Internet Archive (file: identifier).
#  gesta-williams-1850       Gesta Henrici Quinti, ed. B. Williams (Latin; the chaplain's eyewitness account)
#  monstrelet-johnes-1-1840  Monstrelet, tr. T. Johnes, i
#  monstrelet-dda-3-1859     Monstrelet, ed. L. Douet-d'Arcq, iii (French)
#  waurin-fr-2-1868          Jean de Waurin, Recueil des croniques, ed. W. Hardy, ii (1399-1422, French)
#  waurin-hardy-2-1887       the same, tr. W. and E. Hardy (English)
#  lefevre-1-1876            Jean Le Fevre de Saint-Remy, Chronique, ed. F. Morand, i
#  saint-denis-5-1844        Chronique du Religieux de Saint-Denys, ed. L. Bellaguet, v (Latin and French)
#  nicolas-1833              N. H. Nicolas, History of the Battle of Agincourt (2nd ed.)
#  belleval-1865             R. de Belleval, Azincourt (local topography, the castle, the graves)
#  wylie-2-1919              J. H. Wylie, The Reign of Henry the Fifth ii
#  oman-2-1924               C. Oman, A History of the Art of War in the Middle Ages ii
for spec in gesta-williams-1850:henriciquintiang00bord monstrelet-johnes-1-1840:chroniclesofengu01monsiala \
  monstrelet-dda-3-1859:lachroniquedengu03mons waurin-fr-2-1868:recueildescroniq0000jeha \
  waurin-hardy-2-1887:collectionofchro0000john_q2h4 lefevre-1-1876:chroniquedejeanf01lefuoft \
  saint-denis-5-1844:chroniquedurelig05dionuoft nicolas-1833:historyofbattleo00nico \
  belleval-1865:azincourt00bellgoog wylie-2-1919:reignofhenryfift02wyliuoft oman-2-1924:historyofartofwa0002char; do
  f=${spec%%:*}; id=${spec#*:}
  topo_src "topo-$f.txt" "https://archive.org/download/$id/${id}_djvu.txt"
done

# ---------------------------------------------------------------------------
# 5. Wikipedia: current wikitext through the API (JSON), and the wikitext alone
# beside it (.wikitext).
wiki() { # wiki <lang> <title>
  f="topo-wp-$1-$(echo "$2" | tr -d "(),'" | tr ' ' '_' | iconv -f utf-8 -t ascii//TRANSLIT 2>/dev/null | tr -d "'^\`\"").json"
  if [ ! -s "$D/$f" ] || [ -n "$REFETCH" ]; then
    curl -fsSL -G --retry 6 --retry-all-errors --retry-delay 30 -A "$UA" "https://$1.wikipedia.org/w/api.php" \
      --data-urlencode action=query --data-urlencode prop=revisions --data-urlencode rvprop=content\|ids\|timestamp \
      --data-urlencode rvslots=main --data-urlencode format=json --data-urlencode formatversion=2 \
      --data-urlencode redirects=1 --data-urlencode "titles=$2" -o "$D/$f" || { echo "fetch failed: $1 $2" >&2; exit 1; }
    echo "$D/$f"; pause
  fi
  python3 -I -c '
import json, sys
p = json.load(open(sys.argv[1]))["query"]["pages"][0]
if p.get("missing"): sys.exit("missing page: " + p["title"])
open(sys.argv[2], "w").write(p["revisions"][0]["slots"]["main"]["content"])' "$D/$f" "$D/${f%.json}.wikitext"
}
for t in "Battle of Agincourt" Azincourt Tramecourt Maisoncelle Ruisseauville Blangy-sur-Ternoise Ternoise Fressin Ambricourt Rollancourt; do
  wiki en "$t"
done
for t in "Bataille d'Azincourt" Azincourt Tramecourt Maisoncelle Ruisseauville Blangy-sur-Ternoise Ternoise Fressin "Château de Fressin" \
  Ambricourt Rollancourt Wamin Fruges Planques Canlers Créquy Verchin Éclimeux; do
  wiki fr "$t"
done

# ---------------------------------------------------------------------------
# 6. Web pages on the site question.
topo_src topo-medievalists-sutherland-2005.html "https://www.medievalists.net/2013/09/the-battle-of-agincourt-an-alternative-location"
topo_src topo-medievaleu-livingston-2023.html "https://www.medieval.eu/where-did-the-battle-of-agincourt-take-place/"
# (The UK National Archives' Agincourt campaign page answered 500 to scripts: not fetched.)
for f in topo-medievalists-sutherland-2005 topo-medievaleu-livingston-2023; do
  topo_text "$f.html"
done
# T. Sutherland's Agincourt Battlefield Archaeology Project (the site linked
# from Wikipedia): the surveys of 2002-2014, the alternative location, the
# chapel of La Gacogne on the graves, the early maps, Woodford's digging of
# 1818, the soils.
for p in home an-alternative-location chapel-de-gacogne early-maps geology-and-soils woodford-s-1818-explorations \
  archaeological-excavations metal-detector-survey geophysical-survey historic-illustrations relevant-documents; do
  topo_src "topo-sutherland-abp-$p.html" "https://tls509.wixsite.com/archaeologyagincourt/$p"
  topo_text "topo-sutherland-abp-$p.html"
done
