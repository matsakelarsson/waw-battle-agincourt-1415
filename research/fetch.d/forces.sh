#!/bin/sh
# --- Forces and people (notes/forces.md, notes/people.md): the numbers, the
# orders of battle, the losses and the people. Eyewitnesses as Internet
# Archive OCR: the Gesta Henrici Quinti (Latin, Williams 1850), Jean Le Fevre
# de Saint-Remy (Morand 1876, vol. 1), Jean de Waurin (the Hardys' English,
# 1887, vol. 2). French chroniclers: Monstrelet (Douet-d'Arcq vol. 3, 1859,
# French; Johnes' English, 1840, vol. 1), the Religieux de Saint-Denis
# (Bellaguet vol. 5, Latin and French). English chroniclers: Titus Livius
# (Hearne 1716), the Brut (Brie 1908, part 2). Older modern studies: Nicolas
# (3rd ed. 1833, which translates most of the other chroniclers and prints
# the retinue rolls), Wylie and Waugh (vol. 2, 1919), Ramsay (vol. 1, 1892),
# Oman (vol. 2, 1924). English and French Wikipedia (plain text through the
# API, and wikitext for the references): the battle and the people; the
# modern estimates (Curry, Rogers, Sumption, Barker, Keegan, Burne) and the
# French battle plan (Phillpotts) are read there.
# Several files share their names with fetch.d/chronology.sh, so either block
# fetches them once.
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
  FETCHED=1
}
ia() { # ia <file> <identifier>: an Internet Archive item's OCR text
  src "$1" "https://archive.org/download/$2/$2_djvu.txt"
}

# Eyewitnesses.
# Gesta Henrici Quinti, ed. B. Williams (1850), Latin.
ia gesta-williams-1850.txt henriciquintian00willgoog
# Jean Le Fevre de Saint-Remy, Chronique, ed. F. Morand, vol. 1 (1876).
ia lefevre-morand-1876-v1.txt chroniquedejeanf01lefuoft
# Jean de Waurin, A collection of the chronicles ... of Great Britain, tr.
# W. and E. Hardy, vol. 2 (1887; 1399-1422). This scan has pp. 206-207, which
# the Google scan lacks.
ia waurin-hardy-1887-v2.txt collectionofchro0000john_q2h4

# French chroniclers.
# Monstrelet, ed. L. Douet-d'Arcq, vol. 3 (1859), French.
ia monstrelet-douet-darcq-1859-v3.txt lachroniquedengu03mons
# Monstrelet, tr. T. Johnes, vol. 1 (1840).
ia monstrelet-johnes-1840-v1.txt chroniclesof184001monsuoft
# Chronique du Religieux de Saint-Denys, ed. Bellaguet, vol. 5 (1844).
ia st-denis-bellaguet-v5.txt chroniquedurelig05dionuoft

# English chroniclers.
# Titus Livius Foro-Juliensis, Vita Henrici Quinti, ed. Hearne (1716).
ia livius-hearne-1716.txt bib_fict_1744836
# The Brut, ed. F. W. D. Brie, part 2 (1908).
ia brut-brie-1908-pt2.txt brutorchronicles0000frie

# Older modern studies.
# Nicolas, History of the Battle of Agincourt, 3rd ed. (1833).
ia nicolas-1833-agincourt.txt historyofbattleo00nico
# Wylie and Waugh, The Reign of Henry the Fifth, vol. 2 (1919).
ia wylie-1919-v2.txt reignofhenryfift02wyliuoft
# Ramsay, Lancaster and York, vol. 1 (1892).
ia ramsay-1892-v1.txt lancasteryorkcen01rams
# Oman, A History of the Art of War in the Middle Ages, vol. 2 (1924).
ia oman-1924-v2.txt historyofartofwa0002char

# English Wikipedia: the battle, the sources and the people.
for p in Battle_of_Agincourt Henry_V_of_England Gesta_Henrici_Quinti Jean_de_Wavrin Jean_Le_F%C3%A8vre_de_Saint-Remy \
  Edward,_2nd_Duke_of_York Humphrey,_Duke_of_Gloucester Thomas_Camoys,_1st_Baron_Camoys Thomas_Erpingham \
  Michael_de_la_Pole,_3rd_Earl_of_Suffolk Dafydd_Gam John_Cornwall,_1st_Baron_Fanhope Richard_de_Vere,_11th_Earl_of_Oxford \
  Charles_I_d%27Albret Jean_II_Le_Maingre Charles_I,_Duke_of_Orl%C3%A9ans John_I,_Duke_of_Bourbon John_I,_Duke_of_Alen%C3%A7on \
  Anthony_of_Brabant Edward_III_of_Bar Philip_II_of_Nevers Charles_of_Artois,_Count_of_Eu Arthur_III_of_Brittany \
  Louis,_Count_of_Vend%C3%B4me Jacques_de_Ch%C3%A2tillon_de_Dampierre Guillebert_de_Lannoy; do
  f=$(echo "$p" | sed 's/%27//g; s/%C3%A7/c/g; s/%C3%A8/e/g; s/%C3%A9/e/g; s/%C3%B4/o/g; s/%C3%A2/a/g; s/,//g')
  FETCHED=
  src "wp-$f.json" "https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&redirects=1&titles=$p"
  src "wp-$f.wikitext" "https://en.wikipedia.org/w/index.php?title=$p&action=raw"
  [ -z "$FETCHED" ] || sleep 15 # Wikipedia limits the request rate
done

# French Wikipedia: the battle, and French captains with no English page.
for p in Bataille_d%27Azincourt Pierre_de_Br%C3%A9ban Hector_de_Saveuse Robert_de_Marle \
  David_de_Rambures Philippe_de_Bourgogne_%281389-1415%29; do
  f=$(echo "$p" | sed 's/%27//g; s/%28//g; s/%29//g; s/%C3%A9/e/g; s/%C3%B4/o/g; s/%C3%A2/a/g')
  FETCHED=
  src "frwp-$f.json" "https://fr.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&redirects=1&titles=$p"
  src "frwp-$f.wikitext" "https://fr.wikipedia.org/w/index.php?title=$p&action=raw"
  [ -z "$FETCHED" ] || sleep 15 # Wikipedia limits the request rate
done
