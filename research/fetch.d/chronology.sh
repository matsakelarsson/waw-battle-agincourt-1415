#!/bin/sh
# --- Chronology and the hour (notes/chronology.md, notes/time-of-day.md): the
# accounts of the march and the day. Eyewitnesses: the Gesta Henrici Quinti
# (the chaplain; Latin, Williams 1850), Jean Le Fevre de Saint-Remy (with the
# English; French, Morand 1876, vol. 1) and Jean de Waurin (with the French;
# French, Hardy 1868, vol. 2, and the Hardys' English, 1887). French
# chroniclers: Monstrelet (Douet-d'Arcq vol. 3, 1859, French; Johnes' English,
# Bohn 1853, vol. 1), the Religieux de Saint-Denis (Bellaguet vol. 5, 1844,
# Latin and French). English chroniclers: Titus Livius Foro-Juliensis (Hearne
# 1716), the Pseudo-Elmham (Hearne 1727), Walsingham (Riley 1864, vol. 2), the
# Brut (Brie 1908, part 2), the First English Life (Kingsford 1911). Dynter
# (de Ram, vol. 3) for Brabant; the Ruisseauville chronicle in Belleval (1865).
# Modern:
# Nicolas (3rd ed. 1833, which prints most chronicles in English), Wylie
# (vol. 2, 1919), Ramsay (vol. 1, 1892), Oman (vol. 2, 1924); English and French
# Wikipedia (plain text through the API, and wikitext for their references).
# Archive.org texts are the OCR (_djvu.txt).
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
mkdir -p downloads
UA="battle-map-research/1.0"
src() { # src <file> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --retry 5 --retry-delay 30 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
  echo "downloads/$1"
}
# HTML to plain text beside it (same name, .txt), for grep and quoting.
src_text() { # src_text <file.html>
  [ -s "downloads/${1%.html}.txt" ] && [ -z "$REFETCH" ] && return 0
  python3 -I -c '
import sys, html, re
t = open(sys.argv[1], encoding="utf-8", errors="replace").read()
t = re.sub(r"(?s)<(script|style).*?</\1>", "", t)
t = re.sub(r"<br\s*/?>|</p>|</div>|</h\d>|</li>|</tr>|</td>", "\n", t)
t = html.unescape(re.sub(r"<[^>]+>", "", t))
open(sys.argv[2], "w").write(re.sub(r"\n\s*\n+", "\n\n", t))' "downloads/$1" "downloads/${1%.html}.txt"
  echo "downloads/${1%.html}.txt"
}
ia() { # ia <file> <archive.org identifier>: the item's OCR text
  src "$1" "https://archive.org/download/$2/$2_djvu.txt"
}

# Eyewitnesses.
# Gesta Henrici Quinti, ed. B. Williams (English Historical Society, 1850),
# Latin, with the Chronique de Normandie.
ia gesta-williams-1850.txt henriciquintian00willgoog
ia gesta-williams-1850-b.txt henriciquintiang00bord
# Jean Le Fevre de Saint-Remy, Chronique, ed. F. Morand, vol. 1 (1876).
ia lefevre-morand-1876-v1.txt chroniquedejeanf01lefuoft
# Jean de Waurin, Recueil des croniques, ed. W. Hardy, vol. 2 (1868), French,
# and the Hardys' English, A collection of the chronicles, vol. 2 (1887).
ia waurin-hardy-1868-v2-fr.txt recueildescroni02wavrgoog
ia waurin-hardy-1887-v2-en.txt collectionofchro02wavr

# French chroniclers.
# Monstrelet, ed. L. Douet-d'Arcq, vol. 3 (1859), and Johnes' English (Bohn,
# 1853, vol. 1).
ia monstrelet-douet-1859-v3.txt lachroniquedeng03dagoog
ia monstrelet-johnes-1853-v1.txt chroniclesofengu01mons
# Chronique du Religieux de Saint-Denys, ed. Bellaguet, vol. 5 (1844).
ia st-denis-bellaguet-v5.txt chroniquedurelig05dionuoft

# English chroniclers.
ia livius-hearne-1716.txt bib_fict_1744836
ia elmham-hearne-1727.txt bim_eighteenth-century_thom-de-elmham-vita-g_thomas-of-elmham_1727
ia walsingham-riley-1864-v2.txt thomaewalsingham02wals
ia brut-brie-1908-pt2.txt brutorchronicles0000frie
ia first-english-life-1911.txt cu31924027928047

# Edmond de Dynter, Chronica ducum Brabantiae, ed. de Ram, vol. 3 (1857): the
# Duke of Brabant's ride to the field (Latin and the old French version).
ia dynter-deram-v3.txt chronicanobiliss03dynt
# Belleval, Azincourt (1865), which prints the Ruisseauville chronicle.
ia belleval-1865-azincourt.txt azincourt00bellgoog

# Modern studies.
ia nicolas-1833.txt historyofbattl00nico
ia wylie-1919-v2.txt reignofhenryfift02wyliuoft
ia ramsay-1892-v1.txt lancasteryorkcen01rams
ia oman-1924-v2.txt historyofartofwa0002char

# English and French Wikipedia: the battle, the people, the sources.
for p in Battle_of_Agincourt Thomas_Erpingham Henry_V_of_England Charles_I_d%27Albret John_I,_Duke_of_Alen%C3%A7on Anthony_of_Brabant Gesta_Henrici_Quinti Enguerrand_de_Monstrelet Jean_de_Wavrin Jean_Le_F%C3%A8vre_de_Saint-Remy St_Crispin%27s_Day_Speech Agincourt_Carol; do
  f=$(echo "$p" | sed 's/%27//g; s/%C3%A7/c/g; s/%C3%A8/e/g; s/,//g')
  src "wp-$f.json" "https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&redirects=1&titles=$p"
  src "wp-$f.wikitext" "https://en.wikipedia.org/w/index.php?title=$p&action=raw"
done
for p in Bataille_d%27Azincourt Azincourt; do
  f=$(echo "$p" | sed 's/%27//g; s/%C3%A9/e/g')
  src "frwp-$f.json" "https://fr.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&redirects=1&titles=$p"
  src "frwp-$f.wikitext" "https://fr.wikipedia.org/w/index.php?title=$p&action=raw"
done
