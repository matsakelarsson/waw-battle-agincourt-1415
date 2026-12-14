# The ground of Agincourt, 25 October 1415

This note covers what the ground was like on the day, for drawing `terrain` in
`battle.yaml`. It covers:
- where the battle was;
- the plateau between Azincourt, Tramecourt and Maisoncelle, and the dry
  valleys round it;
- the woods of 1415 and the gap between them, then and now;
- the villages, the castle and the abbey;
- the roads;
- the ground cover;
- the lines of both armies, the camps, the baggage and the burial pits;
- which modern works to leave out of the relief;
- the view.

Every coordinate is `[lon, lat]` (WGS 84). Heights are metres above NGF-IGN69,
from IGN's RGE ALTI (`node research/dem.mjs at lon,lat`), unless said
otherwise. **sure**, **fair** and **guess** say how far to trust a position.
**estimate** marks a line or outline drawn by reasoning, not read off a source.

Sources are marked **[attested: …]** for writers of the 15th century and
**[modern: …]** for later scholars and maps. The near-contemporary accounts
used here are:
- the *Gesta Henrici Quinti*, by an English chaplain in the army, written
  1416–17;
- Jean Le Fèvre de Saint-Remy, who was in the English army that day, writing
  in the 1450s–60s;
- Jean de Waurin, who was in the French army, writing later and often copying
  Le Fèvre and Monstrelet;
- Enguerrand de Monstrelet, writing c. 1440 from witnesses;
- the Religieux de Saint-Denis, writing c. 1416–20;
- the short *Chronique de Ruisseauville*, known here only through Belleval.

The forces, people and timing are in the other notes of this folder. This note
only places things.

**The places themselves are in `notes/places.json`**, a GeoJSON
FeatureCollection with 52 features: woods, closes, villages, roads, positions,
camps, ground. Each feature carries `id`, `kind`, `name`, `certainty` and
`source`, and roads also carry `osm_ways`. A script can read it directly. The
tables below give the same coordinates in short form.

## Files

| File | What it is |
|---|---|
| `fetch.d/topography.sh` | Fetches everything below into `downloads/` (git-ignored). The header lists every source. It skips files that are already there unless `REFETCH=1`. |
| `fetch.d/dem.sh`, `dem.mjs` | The elevation grid and its sampler (`at`, `top`, `low`, `line`). These were already in the repo, and I did not change them. |
| `downloads/rgealti-5m.json` + `.bin` | **The elevation grid.** IGN RGE ALTI, bare earth from lidar, read from the WMS-R as 32-bit floats. It is 3,000 × 2,700 cells of about 5 m, over w 2.035, e 2.245, s 50.3985, n 50.52. Licence Ouverte / Etalab 2.0, "Source: IGN". |
| `downloads/topo-etatmajor40.jpg` | The Carte d'état-major at 1:40,000 (surveyed 1820–66), over the grid's frame. |
| `downloads/topo-cassini-bnf.jpg`, `topo-cassini-an.jpg` | The Cassini map (mid-18th century), in the BnF copy and the "exemplaire du roi". |
| `downloads/topo-ortho1950-field.jpg` | Air photographs of 1950–65, grey, of the field only (2.08–2.18 E, 50.42–50.49 N). |
| `downloads/topo-em-*.json` | The BD CARTO État-major vectors, drawn from the same 1820–66 map: land cover `c_1_1_ocs_ancien` (3,337 polygons), roads, streams, buildings and built-up areas. |
| `downloads/topo-bdtopo-lieux-dits.json` | Today's field names (BD TOPO `lieu_dit_non_habite`, 441 of them). |
| `queries/osm-{landcover,water,named,roads,modern}.overpassql` | OpenStreetMap queries. The answers are in `downloads/osm-*.json`. |
| `osm-features.mjs` → `notes/osm-features.geojson` | Today's streams, ponds, woods, roads, villages and sites, and the modern works to leave out, simplified to about 5 m. Each feature has `{kind, name, osm: [ids]}`. |
| `gaps.py` | Measures the width of the open ground between the woods at given latitudes, on the état-major, today and in `places.json` (section 3). |
| `notes/places.json` | **The 1415 places proposed here**, made by hand from the sources named in each feature. |
| `downloads/topo-*.txt` | OCR texts: Gesta, Monstrelet (Johnes; Douët-d'Arcq iii), Waurin (Hardy ii, French and English), Le Fèvre (Morand i), Saint-Denis (Bellaguet v), Nicolas 1833, Belleval 1865, Wylie ii 1919, Oman ii 1924. |
| `downloads/topo-wp-*.{json,wikitext}` | Wikipedia (en, fr): the battle and the villages in the frame. |
| `downloads/topo-sutherland-abp-*.{html,txt}`, `topo-medievalists-sutherland-2005.*`, `topo-medievaleu-livingston-2023.*` | The modern debate about where the battle was. |

To rebuild, run `sh research/fetch.sh`, then
`node research/osm-features.mjs > research/notes/osm-features.geojson`.

### How the old maps were read

The theme codes of the BD CARTO État-major land cover were worked out by
testing where the polygons fall, because IGN's description could not be
fetched:
- **EM4.1** is arable, the general background.
- **EM7.1EM6.1** is the dotted blue-green of village orchards and hedged
  closes. Azincourt church and Maisoncelle church fall in it.
- **EM7.1** is meadow, in the valley bottoms.
- **EM9.1** is wood. The Tramecourt château park falls in one.
- **EM1.1** is built-up land and **EM1.2** is buildings.

Every polygon was checked by eye against `topo-etatmajor40.jpg`.

## Sources used

| Source | Used for | File |
|---|---|---|
| *Gesta Henrici Quinti*, ed. B. Williams (1850), pp. 46–53 | The approach, the "modest valley", the wood on the left, Maisoncelle's gardens and orchards, woods on both flanks, the baggage | `topo-gesta-williams-1850.txt` |
| Le Fèvre, *Chronique*, ed. F. Morand, i (1876), ch. LXIX–LXXI, pp. 242–255 | Blangy; the French at Ruisseauville and Azincourt; "deux petis bois"; the young wheat; the mud; the wings; the 200 archers, and his denial of them | `topo-lefevre-1-1876.txt` |
| Monstrelet, ed. L. Douët-d'Arcq, iii (1859), pp. 101–123; tr. T. Johnes (1840) | Maisoncelles three bowshots from the French; the priory barn at Azincourt; the meadow at Tramecourt; the wings; the raid on the baggage; the burial ground | `topo-monstrelet-dda-3-1859.txt`, `topo-monstrelet-johnes-1-1840.txt` |
| Waurin, ed. and tr. W. Hardy, ii (1868, 1887) | "A fine field of young corn" (follows Le Fèvre) | `topo-waurin-*.txt` |
| Religieux de Saint-Denis, ed. L. Bellaguet, v (1844), pp. 556–559 | Freshly ploughed ground, deep mud | `topo-saint-denis-5-1844.txt` |
| R. de Belleval, *Azincourt* (1865), pp. 79–81, 87 n., 121–122 | Blangy, the bois de Blingel, the shape of the plain, the Tramecourt woods "partly cleared", the *Chronique de Ruisseauville*, La Gacogne, the castle mound | `topo-belleval-1865.txt` |
| N. H. Nicolas, *History of the Battle of Agincourt* (1833), p. 140 n. | The burial ground and the chapel of 1734 | `topo-nicolas-1833.txt` |
| J. H. Wylie, *The Reign of Henry the Fifth* ii (1919), pp. 131–147 | Woodford's 1818 map; the three woods; the high road; the neck of ¾ mile; Ramsay's and Oman's frontages | `topo-wylie-2-1919.txt` |
| C. Oman, *Art of War in the Middle Ages* ii (1924), pp. 381–383 | 1,100 yd across; ploughed fields; the open space 1,200 yd long; the 400 yd advance | `topo-oman-2-1924.txt` |
| T. Sutherland, Agincourt Battlefield Archaeology Project pages (2015 chapter, surveys of 2002–14) | The 1825 cadastre names (L'Anglais, le Morival, Bois Roger); the negative surveys; the chapel of La Gacogne; Woodford | `topo-sutherland-abp-*.txt` |
| Medievalists.net (Sutherland 2005 abstract); Medieval Histories (2023) on M. Livingston | The alternative placements | `topo-medievalists-*.txt`, `topo-medievaleu-*.txt` |
| Wikipedia en/fr: Battle of Agincourt, Bataille d'Azincourt, the villages | The modern debate; the abbey of Ruisseauville; the Tramecourt domain (Mérimée PA62000057, including the lieu-dit les Creuses) | `topo-wp-*.wikitext` |
| Cassini; Carte d'état-major; BD CARTO État-major; 1950–65 air photographs | Woods, closes and roads before modern farming | `topo-cassini-*.jpg`, `topo-etatmajor40.jpg`, `topo-em-*.json`, `topo-ortho1950-field.jpg` |
| OpenStreetMap (ODbL); IGN BD TOPO lieux-dits; RGE ALTI | Today's ground, field names, heights | `osm-*.json`, `topo-bdtopo-lieux-dits.json`, `rgealti-5m.*` |

**Could not get:**
- IGN's description of the BD CARTO État-major (`DC_DL_BDCARTO-EM_1-0.pdf`).
  geoservices.ign.fr redirects to a cartes.gouv.fr page, and the Wayback
  Machine answered 429.
- The UK National Archives' Agincourt campaign page answered 500 to every
  script request.
- The Curry course on FutureLearn answered 403.
- Sutherland's full article (*Journal of Conflict Archaeology* 1, 2005; the
  ABP site says 2006) is not open, and only the abstract was read.
- M. Livingston, "Where was Agincourt fought?" (*Medieval Warfare* IX/1, 2019)
  is not open.
- Burne, Keegan, Curry (2005), Barker and Rogers are under copyright and are
  cited only through others.
- Woodford's 1818 map (British Library), the 1825 cadastre of Azincourt, and
  the plans in Nicolas (1827/1833) and Belleval: the OCR texts do not carry
  the images, and the cadastre was not fetched. Positions taken from them come
  from their descriptions.

## 1. Where the battle was

### What the sources say

- **24 October.** After crossing the Ternoise at Blangy, the English "reached
  the top of the hill" (*cardinem montis attigimus*). The French came up out of
  a valley about a mile off and halted "rather more than half a mile" away,
  "with a modest valley between us and them" (*vallem modicam inter nos et
  eos*). They then drew off "to a field beyond a certain wood which was near on
  our left, between us and them, where our road to Calais lay"
  **[attested: Gesta pp. 46–47]**.
- **The night of 24–25 October.** The king went to a little village near by,
  Maisoncelle, with very few houses but gardens and orchards
  **[attested: Gesta p. 48]**. The French went "à Rousseauville et à Azincourt"
  **[attested: Le Fèvre i p. 242]** and lodged "ou champ qui estoit entre
  Agincourt et Tramecourt, où la battaille fut l'endemain"
  **[attested: Le Fèvre i p. 246]**. Maisoncelles was "à trois trais d'arc ou
  environ des François" **[attested: Monstrelet iii p. 101]**.
- **25 October.** The French stood "in the said field called Agincourt, across
  which lay our way to Calais" **[attested: Gesta p. 49]**. They had drawn up
  their battles "entre deux petis bois, l'un serant à Agincourt et l'autre à
  Tramecourt. La place estoit estroicte" **[attested: Le Fèvre i p. 252]**.
  Fleeing horsemen plunged into "the woods which were on either side of the
  armies" **[attested: Gesta p. 53]**.
- **The burial.** The abbot of Ruisseauville and the bailli of Aire had a
  square of ground measured, 25 *piez* each way, with three pits each "two men
  wide". It was blessed and hedged with thorns **[attested: Monstrelet iii
  p. 122]**.

### The placements

| Placement | Where | Grounds |
|---|---|---|
| **Traditional** (Nicolas, Belleval, Wylie, Oman, Burne, Keegan, Curry; the monument, the museum, the Calvaire) | The open plateau between Azincourt (W), Tramecourt (E) and Maisoncelle (S), across the D104. English at the south end by Maisoncelle, French at the north end toward Ruisseauville | The sources' three villages and two woods. Woodford's map and dig of 1818 placed the graves at La Gacogne, now the Calvaire **[modern: Wylie ii pp. 131–132; Oman ii pp. 381–383; Belleval pp. 80–81, 120–121; Sutherland ABP]** |
| **Cassini** (mid-18th c.) | The label "Bataille du 25 Octobre 1415" with crossed swords **west of Azincourt** (about 2.115, 50.465), beside the Hesdin–Fruges road | Possibly only where the sheet had room. "Chap. de la Gacogne" is also marked, at the Calvaire **[modern: Cassini, both copies]** |
| **Woodford's informants** (1818) | Battle "commenced on the Mont Morial", on the English left. His map draws a "March of 400 Men at Arms" south-west of Azincourt | Local tradition **[modern: Crosthwaite, via Sutherland ABP]** |
| **Sutherland** (2005, 2015) | West or south-west of Azincourt: the valley called **le Morival** (2.137, 50.4515), with the English coming north from the field named **L'Anglais**, north-west of Maisoncelle | Metal detecting in 2002 found no medieval finds on the traditional field. Geophysics at the Calvaire in 2002 and 2007 found the chapel of 1734 but no pits. The 1825 cadastre names fields L'Anglais and le Morival. Cassini and Nicolas's plan put the battle west of Azincourt. He does not rule out the traditional field **[modern: Sutherland ABP, `topo-sutherland-abp-an-alternative-location.txt`]** |
| **Livingston** (2019; Medieval Histories 2023) | South and west of the traditional site, English north-west of Maisoncelle, French south-east of Azincourt | The traditional neck is "too narrow" for the French numbers; a burial pit there. Only second-hand **[modern: `topo-medievaleu-livingston-2023.txt`; en.wikipedia]** |

### Chosen: the traditional field, with its known weaknesses

The battle is placed on the plateau between the three villages:
1. It is the only placement that fits every written source together: two
   woods, one at Azincourt and one at Tramecourt; the French between them;
   the English lodging at Maisoncelle; the Calais road through the field;
   woods on both flanks.
2. The alternative sites rest on arguments from silence (no finds), on field
   names that may be later, and on two old maps. The Cassini label may be mere
   placement. In Nicolas's plan, as Sutherland describes it, the battle lies
   west of Azincourt.
3. The Calvaire marks the 1734 chapel, which local memory held to stand over
   the graves (Belleval p. 121; Woodford). That is strong for the general
   area, even if no pit has been found inside the enclosure.

Le Morival and L'Anglais are kept in `places.json` as named points, so that a
step can show the alternative.

## 2. The relief from the grid

The field is a **low plateau at about 125–131 m**, falling gently south toward
Maisoncelle and rising north toward Ruisseauville (140 m at 50.4724). Dry chalk
valleys cut into it on both sides:
- **West: le Morival.** It runs from Azincourt (117 m at the church) south-east
  past the end of Azincourt's closes, to west of Maisoncelle. Its floor lies at
  110–111 m at 50.4555 (2.137–2.138), and its lowest point near the field is
  107.4 m at 2.1391, 50.4527. The D71 E3 follows it, and the BD TOPO lieu-dit
  le Morival sits on it (2.1366, 50.4515).
- **East: the Tramecourt valley.** Tramecourt (château 119.7 m) sits at the
  head of a valley that falls south-east to the Ternoise: 112.6 m at 2.152,
  50.4608 and 104 m at 2.159, 50.4545. Its south-western slope is the lieu-dit
  **les Creuses** (2.154, 50.455). A second valley head lies between La
  Gacogne and the Bois de la Carnoye (120 m at 2.1455, 50.465).

The open ground between these valley heads is about 800 m wide. **The neck is
made as much by the valley heads as by the woods**, which most likely stood on
their slopes, as the Carnoye wood still does.

West–east profiles at 100 m steps, in metres (`node research/dem.mjs line`):

| Lat | West valley floor | Plateau crest | East side |
|---|---|---|---|
| 50.4555 (English first line) | 111.0 at 2.1370 | 129.4 at 2.1483 | 117.0 at 2.1554 |
| 50.4590 (English advanced line) | 113.8 at 2.1342 | 129.6 at 2.1441 | 121.6 at 2.1483, 109.5 at 2.1554 |
| 50.4618 (French vanguard) | 116.3 at 2.1300 | 129.3 at 2.1427 | 120.8 at 2.1483, 113.2 at 2.1511 |
| 50.4650 (French main battle) | 119.1 at 2.1300 | 131.3 at 2.1384 | 120.2 at 2.1455 |
| 50.4700 (French rearguard) | — | 137.7 at 2.1356–2.1384 | 120.0 at 2.1525 |

Along the field's axis (2.1445), going north from Maisoncelle:
- 122 m at the church (50.4491);
- 125.7 m at 200 m;
- a slight dip of 122.0 m at 50.4536;
- 127.8 m at 50.4563;
- 129.9 m at 50.4608;
- then a fall to 125.6 m at 50.4635, toward the head of the La Gacogne hollow.

So the French stood about 2–4 m higher than the English. Wylie's "slight
slope … between the woods of Maisoncelles and Tramecourt" fits this
**[modern: Wylie ii p. 138]**, as does his "flat unbroken triangle"
(p. 131).

The Gesta's "modest valley" between the armies on the 24th (above) is not on
this axis. It could be le Morival, the La Gacogne hollow, or the valley the
English came up from Blangy. It is not drawn.

**Streams.** There are none on the field. This is a chalk plateau with dry
valleys, covered by a fine light-brown loam **[modern: Sutherland ABP,
`…-geology-and-soils.txt`]**. The nearest water:
- the Ternoise at Blangy (41 m), crossed on 24 October;
- the Flot de Maisoncelle, a village pond (OSM way 1292816586);
- Le Fond Vasseur at Avondance, west of Ruisseauville.

The 1820–66 streams layer (`topo-em-b_3_…`) has nothing on the plateau.
**The wet ground of 1415 was rain on ploughed loam, not a marsh**: draw it as
ground cover (section 7), not as water.

## 3. The woods then and now

### Then: the old maps

- **Carte d'état-major (1820–66).** There is almost no wood between Azincourt
  and Tramecourt. Each village sits in its closes of orchards and hedged
  meadows (EM7.1EM6.1):
  - Azincourt, 61.7 ha. Its east edge lies at 2.135–2.138 from 50.458 to
    50.466, and its tail runs south-east down le Morival to 2.1375, 50.4565.
  - Tramecourt, with La Gacogne, 57 ha in two polygons.
  - Maisoncelle, 63.1 ha.

  The woods (EM9.1) are:
  - the Tramecourt château park, 8.2 ha (2.1505–2.1551, 50.4586–50.4626);
  - the N–S strip on the valley side west of Tramecourt, 13 ha (2.144–2.148,
    50.4645–50.4717), today's Bois de la Carnoye;
  - small blocks north of Tramecourt (Bois de la Longue Haie, 6.7 ha);
  - two clumps south and west of Maisoncelle (Bois Taquet 10.7 ha; 5.5 ha);
  - the large woods on the slopes above the Ternoise (82 ha north-west of
    Blangy; 245 ha opposite Blingel).
- **Woodford's map (1818)**, as described: "two clumps of wood to the west of
  Maisoncelles, one small square to the north-east of Azincourt, with fringes
  of wood to the north and south of Tramecourt and a hedge along the western
  side of the domain" **[modern: Wylie ii p. 131 n. 4]**. This matches the
  état-major, plus a fringe **south** of Tramecourt that the état-major no
  longer shows.
- **Cassini (mid-18th c.).** A wood block round Tramecourt church reaches west
  to about 2.1455 between 50.4615 and 50.467. There are blocks at 50.4695–50.472
  and 50.4775–50.479 north of it, a wood with crossing rides north of the abbey
  of Ruisseauville (about 2.113–2.128, 50.4855–50.4905), and valley-side woods
  toward Blangy. There is no wood between the villages. Cassini also marks:
  - "Chap. N.D." at about 2.147, 50.4615, at the head of the gap;
  - "Chap. de la Gacogne" at the Calvaire;
  - "Justice" (gallows) at about 2.133, 50.4735;
  - the "Mn de Ruissauville" windmill at about 2.1355, 50.4745.

  These are 18th-century features and are not drawn for 1415. Cassini
  positions here are good to about 150 m (churches fall 100–200 m from their
  OSM places).
- **Belleval (1865).** The right side of the plain was "les bois de Tramecourt,
  aujourd'hui en partie défrichés", and the left the village and castle of
  Azincourt **[modern: Belleval p. 81]**. The great grave lay "presqu'attenant
  au bois de Tramecourt" (p. 121). The Calvaire is 380 m from the Carnoye
  wood's tip today.
- **1950–65 air photographs.** They show the same pattern: the Carnoye strip,
  the château park, orchards round each village, and open strip fields
  between.

### Now: OpenStreetMap

- **Bois de la Carnoye**, way 42196749, 27.4 ha, from 50.4645 to 50.4778. It is
  the only real wood by the field, behind the French right. It is larger than
  on the état-major.
- **Remnants of the Azincourt wood** south-east of the village, on the Morival
  slope: ways 755638094 (0.95 ha), 826253021 (1.34 ha) and 826253904
  (0.44 ha).
- **Tramecourt**: no wood is mapped south of the D71. The château park has
  become pasture. OSM's `landuse=meadow` polygons round both villages (41807173,
  41884687) are coarse and were not used for measuring.

### The gap, then and now

Widths are measured west–east between the nearest wood or close on each side
of the field's axis (2.1425), with
`python3 -I research/gaps.py research/downloads research/notes/places.json <lat,lat,…>`
(it intersects each latitude with every ring and takes the free stretch round
the axis). 1 yd = 0.9144 m.

| Lat | From Maisoncelle church | État-major woods + closes | État-major without La Gacogne's closes | OSM woods today | **Proposed for 1415** |
|---|---|---|---|---|---|
| 50.4555 | 710 m N | open (3.7 km) | open | open | **1,027 m (1,123 yd)**: English first line |
| 50.4575 | 930 m | 2.8 km (no wood E) | 2.8 km | open | **874 m (956 yd)** |
| 50.4591 | 1,110 m | 776 m | 1,053 m | 3.1 km (Azincourt remnants to Ambricourt) | **675 m (738 yd)**: English advanced line |
| 50.4605 | 1,270 m | 831 m | 1,140 m | open | **828 m (905 yd)** |
| 50.4619 | 1,420 m | 674 m | 1,252 m | open | **834 m (912 yd)**: French vanguard |
| 50.4635 | 1,600 m | 603 m | 1,361 m | open | **911 m (996 yd)**: on the Azincourt–Tramecourt road |
| 50.4651 | 1,780 m | 619 m | 813 m | 362 m (Calvaire trees to the Carnoye) | **764 m (836 yd)**: French main battle |
| 50.4665 | 1,940 m | 1,271 m | 1,271 m | 1,246 m | **1,263 m (1,381 yd)** |
| 50.4680 | 2,100 m | 1,948 m | 1,948 m | 2,034 m | **2,038 m** |
| 50.4702 | 2,350 m | 2,091 m | 2,091 m | 2,029 m | **2,029 m**: French rearguard; the field opens out |

How the proposal compares with the figures in the literature:
- At the English first line it gives 1,027 m (1,123 yd), against Oman's
  "no more than eleven hundred yards across" (*Art of War* p. 381) and the
  1,200 yd at the south end in his *Political History* (via Wylie p. 147 n.).
- At the French vanguard it gives 834 m (912 yd), against Oman's 900 yd at the
  French end (same place).
- At the narrows where the English advanced it gives 675 m (738 yd), against
  the usual 750 yd (en.wikipedia; britishheritage.org) and Ramsay's
  "800 or 900 yards at the most" (via Wylie p. 147 n.).
- Wylie's neck of "about three-quarters of a mile" (1,200 m; p. 132) is
  wider than any of these.
- Wylie's French front of "about two miles" from wing to wing (p. 146) cannot
  fit between the woods. It must count the wings and the ground beyond.

### Proposed woods of 1415

All the outlines are in `notes/places.json` with `kind: "woods"`:

| id | Name | Outline from | Certainty |
|---|---|---|---|
| `wood-azincourt-1415` | Wood of Azincourt: the closes, orchards and wood round the village and castle | État-major closes (`c_1_1_ocs_ancien.586825`), with the tail extended ~60 m down the head of le Morival | **estimate** |
| `wood-tramecourt-1415` | Wood of Tramecourt: the manor closes and park, and the wooded slopes of les Creuses south of the village | North half: état-major closes and park (586923, 590196, east part of 586915) and the Cassini block (west edge ~2.146). South half (south of 50.4587): drawn to rest the English right on wood. Grounds: Woodford's fringe south of Tramecourt, Belleval's "partly cleared", the Gesta's woods on both flanks, and the monument-historique domain reaching les Creuses | **estimate** |
| `wood-carnoye-1415` | Bois de la Carnoye, behind the French right | Today's OSM way 42196749, which contains the état-major strip | fair |
| `wood-maisoncelle-1415` | Closes of Maisoncelle (gardens, orchards, hedges), the English lodging | État-major 586886; Gesta *hortos et pomaria*; Wylie's "wood of Maisoncelles" | fair |
| `wood-bois-taquet-1415` | Bois Taquet, south of Maisoncelle | État-major 590086; lieu-dit | fair |
| `wood-west-maisoncelle-1415` | Clump west of Maisoncelle, perhaps Sutherland's Bois Roger | État-major 590087 (identification a guess) | fair |
| `wood-longue-haie-1415` | Bois de la Longue Haie, north of Tramecourt | État-major 590290; Cassini block | fair |
| `wood-above-blangy-1415` | Wood north-west of Blangy (Bois de l'Abbaye today) | État-major 590054 | fair |
| `wood-blingel-1415` | Wood on the north side of the Ternoise opposite Blingel (Belleval's "bois de Blingel"?) | État-major 589976 | fair |
| `wood-vaulx-1415` | Bois de Vaulx, above the Ternoise | État-major 590026 | fair |
| `wood-bois-commun-1415` | Bois Commun, east of Bucamps | État-major 590104 | fair |
| `wood-ruisseauville-abbey-1415` | Wood of the abbey of Sainte-Marie-au-Bois, with rides | Cassini only; gone by the état-major | **estimate** |

Also in `places.json`: `closes-ruisseauville-1415` (état-major 586975), the
orchards of Ruisseauville and the abbey.

The great forest north-west of Ruisseauville (état-major 590543, 247 ha,
2.042–2.095 E) is probably Belleval's "forêt de Ruisseauville" on the horizon.
It lies mostly west of the view and is not drawn.

**Reasoning, and why the woods were probably larger.**
- The villages' closes of the 1820s–60s are the best guide to the "petis
  bois" of 1415. They are where both chroniclers and Woodford put wood, and
  they lie on the valley slopes where wood survives today.
- Belleval saw the Tramecourt woods already "partly cleared" in 1865.
- Woodford still saw a fringe south of Tramecourt in 1818 that the état-major
  lacks.
- The battle needs wood on **both** flanks of **both** armies (Gesta). So the
  1415 Tramecourt wood is drawn south to les Creuses (50.4545), and the
  Azincourt wood a little further down le Morival.
- La Gacogne's closes (état-major, 2.1417–2.1455) are left open. The great
  burial pit of 1415 lay there in open field. It was planted with trees only
  later (Belleval p. 121), and the chapel came in 1734.

## 4. The villages of 1415

Village positions are taken at their churches, which stand on old sites. The
built-up part of each village of 1415 should be drawn small, inside its closes
(section 3): Azincourt was still "a number of straggling mud-built cottages"
(a 19th-century description quoted by Wylie p. 131 n. 3), and the Gesta says
Maisoncelle had "very few houses".

| id | Place | `[lon, lat]` | Height | Notes |
|---|---|---|---|---|
| `village-azincourt` | Azincourt | [2.12941, 50.46243] | 117.5 | Church of 1569 on the old site (OSM way 232903649; Wylie p. 131 n.). sure |
| `castle-azincourt` | Castle of Azincourt | [2.13157, 50.46190] | 118.2 | OSM node 13644722312. Belleval p. 122: "la butte de l'ancienne forteresse", with a farm on it by 1865. Yzembert d'Azincourt led the raid on the baggage (Monstrelet iii p. 109). fair |
| `village-tramecourt` | Tramecourt | [2.15291, 50.46295] | ~118 | OSM church way 245981774. sure |
| `manor-tramecourt` | Manor of Tramecourt | [2.15268, 50.46232] | 119.7 | Site of the 17th–18th c. château (way 245981672). The seigneurie is attested in 1415 (three Tramecourts died there; fr.wikipedia). The house of 1415 is assumed on the same site. guess |
| `village-maisoncelle` | Maisoncelle | [2.14439, 50.44907] | 121.9 | OSM church way 366825756. The English lodged here. sure |
| `village-ruisseauville` | Ruisseauville | [2.12452, 50.48102] | ~140 | sure |
| `abbey-ruisseauville` | Abbey of Sainte-Marie-au-Bois (Augustinian canons, founded c. 1090) | [2.11943, 50.48248] | 141.5 | Only a chapel is left (OSM way 613155362, Rue de l'Abbaye). Cassini marks "Abbaye". Its abbot buried the dead. The *Chronique de Ruisseauville* was kept here. fair |
| `village-canlers` | Canlers | [2.14140, 50.48234] | | With the motte of Canlers, `motte-canlers` [2.13947, 50.48410] (OSM node 9026330228). sure |
| `village-ambricourt` | Ambricourt | [2.17509, 50.46772] | | sure |
| `village-blangy` | Blangy | [2.16889, 50.42206] | 49.1 | Abbey of Sainte-Berthe. The Ternoise crossing of 24 October was "ung passage et grant destroit" (Le Fèvre i p. 242). sure |
| `ternoise-crossing-blangy` | The bridge of 1415 | [2.1673, 50.4238] | ~41 | Taken at the village bridge by the church (OSM way 236802979). The D104 bridge (way 165725201) is the other candidate. guess |
| `village-bealencourt`, `village-bucamps` | Béalencourt, Bucamps | [2.12255, 50.43594], [2.10356, 50.44902] | | sure |

Other villages in the frame (Rollancourt, Fressin, Wamin, Planques, Créquy,
Verchin, Éclimeux) lie outside the recommended view. Their pages are in
`downloads/topo-wp-*`.

The hamlets of **La Gacogne, Sénécoville and Happegarbe** are on Cassini, but
nothing shows them in 1415. Leave them out.

**Field names that may carry memory** (BD TOPO lieux-dits; age unknown, so
none is used as evidence):
- Champs de la Bataille d'Azincourt (2.1418, 50.4596);
- le Morival (2.1366, 50.4515);
- les Côtes de Saint-Georges (2.1173, 50.4591), perhaps land of the priory of
  Saint-Georges of Hesdin, whose barn at Azincourt English scouts burned
  (Monstrelet iii p. 105). The link is a guess; `priory-barn-azincourt`
  [2.1173, 50.4591].
- le Buisson du Grand Camp (2.1256, 50.4482);
- le Camp de l'Abbaye (2.1148, 50.473).

## 5. The roads of 1415

These are today's lines, taken from OSM and simplified to 8 m. In
`places.json` they have `kind: "road"`, and each lists its OSM ways in
`osm_ways`.

| id | Road | OSM | Grounds | Certainty |
|---|---|---|---|---|
| `road-calais-1415` | **The road to Calais**: Blangy, up to the plateau, past the monument (2.1512, 50.4544), through the field by La Gacogne (2.1416, 50.4635), Ruisseauville | D104: ways 94998054, 154658966, 154683663, 154683669, 165725200–165725203, 167918770, 167918879, 208825879, 245843243, 245879741, 290762519, 326593605, 469925611, 469925613, 469926851, 484387265, 545562774, 547745939, 945822545, 1304462192, 1304462193, 1308978917, 1308978920, 1308978933, 1308978936, 1317588362 | Wylie p. 131: "the high-road to Calais", S–N through the field, with Maisoncelles and Azincourt on the left and Tramecourt on the right. Gesta: the field "across which lay our way to Calais". A road on this line on the état-major | fair |
| `road-azincourt-tramecourt-1415` | Azincourt to La Gacogne to Tramecourt | D71: ways 26262868, 94998013, 154157842, 154163618, 154163619, 154163643, 154658962, 245774727, 245774729, 383796771, 755024833, 755636897, 826253905, 945829964, 1002022556, 1292818089, 1304462182, 1304462183 | Ramsay's reference line (Wylie p. 147 n.); état-major | fair |
| `road-azincourt-maisoncelle-1415` | Azincourt to Maisoncelle down le Morival | D71 E3: ways 94998050, 94998077, 154656111, 945829961, 1304462194 | The way the raiders from Azincourt most likely took to the baggage (Monstrelet iii p. 109); état-major | fair |
| `road-maisoncelle-blangy-1415` | Maisoncelle to Blangy, over the plateau | Lane 154157825, path 1304658395 | A road on this line on the état-major. Whether the English used it on the 24th, or the D104 line, is not known | guess |
| `road-hesdin-fruges-1415` | Hesdin to Ruisseauville to Fruges | D928: ways 61406061, 62150299, 193461796, 193461800, 339199934, 372638640, 384947958, 384947960, 508177374, 508177375, 544491032, 547745936–547745938, 755636894–755636896, 863323156, 863323157, 1117881360, 1117881361, 1118465803, 1118465804, 1189803650, 1189803651, 1189814762, 1308978934, 1308978935 | The only road in the état-major roads layer, and drawn on Cassini | fair |

The other D roads (D107 E2 Béalencourt–Maisoncelle, D154 Ruisseauville–Canlers)
are in `osm-features.geojson`. They need not be drawn.

## 6. Streams and wet ground

As section 2 says, there are no streams on the field. Draw:
- **the Ternoise** at Blangy (OSM, `osm-features.geojson`, "La Ternoise"). It
  was crossed on the 24th, and the bridge site is a guess;
- **the Flot de Maisoncelle**, as a pond in the village (way 1292816586).

There is no marsh. The valley bottoms round Canlers were meadow in the 1820s
(état-major EM7.1, 74.6 ha at 2.1375–2.1566, 50.4773–50.4885). They are
behind the French rear and may stay as ground cover.

## 7. Ground cover in 1415

| Ground | Where | Source |
|---|---|---|
| **Young wheat on freshly ploughed land, soaked by a night of rain: deep, clinging mud** | The whole field north of the English, where the French stood and advanced: `ground-french-side` (estimate) | "une belle plaine de josne bled et vers" **[attested: Le Fèvre i p. 244]**; "a fine field of young corn" **[attested: Waurin tr. Hardy]**; "in solo … recenter cultro et vomere culto … lutoso", mud over the ankles **[attested: Saint-Denis v pp. 556–559]**; "la place qui estoit molle et effondrée des chevaulx", churned by the French horses walked all night **[attested: Le Fèvre i p. 252]**; "les Franchois estoyent sur les blés" **[attested: Chronique de Ruisseauville via Belleval p. 87 n.]**; Oman: "near a mile in front … slippery ploughed fields" **[modern: Oman ii p. 382]** |
| **Fallow and stubble ("gaskières"), firmer ground** | Where the English stood, south of the advanced line: `ground-english-side` (estimate) | "les Englès estoient logiés sur les gaskières et en dure terre" **[attested: Chronique de Ruisseauville via Belleval p. 87 n.]**. Belleval prefers this to Le Fèvre, who has the English array on the young wheat. **The sources disagree.** |
| **Orchards, gardens and hedged closes** | Round each village (the woods of section 3) | Gesta (Maisoncelle); Oman ("orchards and enclosures") |
| **Meadow** | In and by Tramecourt: the "pré" of the 200 archers | Monstrelet iii p. 105; Le Fèvre i p. 250 |

Sutherland found "a significant dearth of medieval pottery" on the field. He
suggests the land may not have been cultivated in the Middle Ages
**[modern: Sutherland ABP]**. This goes against every chronicle and is not
followed here.

## 8. Positions on the ground

Lines run from west to east. Frontage means the gap between the 1415 woods at
that latitude. Heights are given for the west end, centre and east end, and as
the mean along the line.

| id | Position | West end | Centre | East end | Heights W / C / E (mean) | Frontage | Certainty |
|---|---|---|---|---|---|---|---|
| `english-line-first` | English line at dawn, before the advance | [2.1376, 50.4556] | [2.1460, 50.4555] | [2.1519, 50.4553] | 110.5 / 128.3 / 121.6 (123.3) | 1,027 m (1,123 yd) | fair |
| `english-line-advanced` | English line after the advance, with stakes replanted | [2.1378, 50.4591] | [2.1430, 50.4590] | [2.1473, 50.4590] | 119.1 / 128.9 / 122.7 (126.2) | 675 m (738 yd) | fair |
| `french-vanguard` | French vanguard, dismounted | [2.1357, 50.4619] | [2.1410, 50.4618] | [2.1463, 50.4618] | 123.7 / 127.8 / 124.9 (126.8) | 834 m (912 yd) | fair |
| `french-main-battle` | French main battle | [2.1345, 50.4651] | [2.1400, 50.4650] | [2.1455, 50.4650] | 130.1 / 130.6 / 120.2 (128.2) | 764 m (836 yd) | estimate |
| `french-rearguard` | French rearguard, mounted | [2.1290, 50.4705] | [2.1365, 50.4702] | [2.1435, 50.4700] | 133.5 / 137.5 / 127.4 (133.9) | 2.0 km open; line drawn 1.0 km | estimate |

Distances between the lines, along the axis:
- English first line to French vanguard: **710 m (780 yd)**. Monstrelet's
  three bowshots from Maisoncelle fits this, as does Le Fèvre's quarter-league
  between the camps.
- The English advance: **390 m (425 yd)**. Oman gives "some four hundred
  yards" (p. 383).
- The advanced line to the French vanguard: **310 m (340 yd)**, within long
  bowshot.
- French vanguard to main battle: **355 m**. Main battle to rearguard:
  **560 m** (both estimates).

Why these places:
- **The English first line** is "not far from his resting place" (Gesta),
  "in front of the wood of Maisoncelles" (Wylie p. 147). It is 280 m north of
  the closes' northern edge (50.4530). Its west end rests on the Morival
  valley floor and the tail of the Azincourt wood, and its east end on the
  Tramecourt wood above les Creuses, by the monument.
- **The advance** brings the English to the narrowest part of the gap.
- **The French vanguard** stands "between the two little woods", south of the
  Azincourt–Tramecourt road. Viollet-le-Duc puts it in front of the woods and
  the second line behind the crossroads (via Wylie). Ramsay puts the English
  300 yd south of the road (via Wylie p. 147 n.), which is near this
  vanguard's line instead. **The scholars differ by up to 300 m on every
  line.**

Other positions (points in `places.json`):

| id | Position | `[lon, lat]` | Height | Grounds | Certainty |
|---|---|---|---|---|---|
| `french-wing-azincourt` | French mounted wing on the Azincourt side (west) | [2.1368, 50.4610] | 124.6 | Horsemen "on either side of their front line" (Gesta p. 49); half "par le costé d'Agincourt" (Le Fèvre i p. 255); Monstrelet iii p. 104 names Vendôme and Clignet de Brabant for the two wings. The forces note says which wing is whose | estimate |
| `french-wing-tramecourt` | French mounted wing on the Tramecourt side (east) | [2.1455, 50.4610] | 128.6 | The other half "par devers Tramecourt" (Le Fèvre i p. 255) | estimate |
| `english-archers-tramecourt-meadow` | 200 English archers said to have been hidden in a meadow at Tramecourt | [2.1485, 50.4612] | 122.9 | Monstrelet iii p. 105 ("entrèrent secrètement à Tramecourt, dedens ung pré, assez près de l'avantgarde"). Le Fèvre i pp. 250–251 repeats it, then says an honourable man in the English army told him "qu'il n'en fut riens". **Doubtful**: draw it only as a claim | guess |
| `english-baggage` | English baggage, horses and the king's lodging, at the northern edge of the Maisoncelle closes | [2.1452, 50.4527] | ~126 | "in praefata villula et clausuris", then "ad dorsum praelii" (Gesta); Oman ii p. 383 | fair |
| `english-camp-night` (polygon) | English lodging, 24–25 October: Maisoncelle, its gardens and orchards | the closes of Maisoncelle | | Gesta; Le Fèvre; Wylie p. 136 (the English right bivouacked in the open, near the French left beyond the Tramecourt woods) | fair |
| `langlais-field` | L'Anglais, a field name of the 1825 cadastre, where tradition put the English camp | [2.1360, 50.4485] | 112.9 | Sutherland: south of le Morival and north-west of Maisoncelle. Placed from that description | guess |
| `french-camp-night` (polygon) | French bivouac, 24–25 October, on the field north of the Azincourt–Tramecourt road toward Ruisseauville; lords in Azincourt and Ruisseauville | ring in `places.json` | | Le Fèvre i pp. 242, 246. fr.wikipedia (Tramecourt) names Ruisseauville abbey, Canlers and Ambricourt as French bases, without a source | estimate |
| `burial-gacogne` | Burial pits of 1415, traditional site: the Calvaire de la Gacogne | [2.14057, 50.46519] | 130.3 | OSM node 6940284257; Woodford's "Place of Interment of 5800 French Knights" and dig of 1818; the chapel of 1734–1793 (Cassini; Belleval p. 121; Nicolas p. 140 n.) | fair |
| `burial-square` (polygon) | Monstrelet's square of 25 *piez* with three pits, drawn as a ~23 m square on the Calvaire | | | Monstrelet iii p. 122. Johnes reads 25 yards; 25 feet (7.6 m) is too small for 5,800 dead, and Belleval says over an arpent (0.35–0.5 ha). **Size uncertain** | estimate |
| `morival`, `cassini-battle-label` | The alternative placements | [2.1366, 50.4515], [2.1150, 50.4650] | 109.2 | Section 1 | sure (as names) |
| `chapel-gacogne-1734` | Chapel of La Gacogne, 1734–1793; the Calvaire since about 1870 | [2.14057, 50.46519] | | Later than 1415: for a "today" layer only | sure |

**A known oddity.** The Calvaire lies 680 m north of the English advanced line
and 370 m behind the French vanguard, while the chronicles pile the dead in
front of the English line. Either the pits were dug where the ground was free,
or the graves at La Gacogne held only part of the dead. Sutherland asks the
same question **[modern: Sutherland ABP]**.

## 9. Modern works to leave out of the relief

All are in `osm-features.geojson` with their OSM ids.

| Work | OSM | Effect on the relief |
|---|---|---|
| Wind turbines (2007–2025): 28 in view, the nearest AM-01/02 at 2.1648, 50.4677 and 2.1666, 50.4707 | nodes 1524410782, 9909706053–9909706057, 10728235975, 10728235976, 10728235991–10728235994, …; wind farm relations 12572204–12572208, 15589823, 15589825 | Pads and access tracks, small flats. Leave out the turbines; the grid needs no change |
| Ligne de Saint-Pol-sur-Ternoise à Étaples (1878) in the Ternoise valley | ways 77401633, 1111723407–1111723409, 1112384155, 1112384156, 1473948269, 1473948270, 1473948272 | Embankments and cuttings along the valley at Blangy, inside the approach view. Smooth them if the approach is drawn |
| Disused railways Anvin–Calais and Aire–Berck, north-east | ways 181411291, 191805809 | Outside the battle view |
| Water basins and reservoirs near Ruisseauville and elsewhere | ways 388019629, 547745940, 700483286, 700483296, 757990646, 1186155276, 244958804, 246276159, 246276172 | Small pits and banks |
| Dam at Blangy | way 469924630 | Small |
| Industrial land and quarries, north of Ruisseauville | ways 1186155277, 1374663433 | Outside the battle view |
| Sports pitches and parks (levelled) | ways 165691590, 165774439, 314272581, 522219370, 522219371, 935786867, 1431812801, 1541093307 | Small flats |
| Car parks of the museum and the monument | ways 823921514, 1475628216, 1475628221, 1482312411, 1482312412, 1488756611 | Flat; on the field |
| Monument d'Azincourt and observation tower (2.1512, 50.4541) | node 3203213164, way 1059774958 | Leave out of the 1415 drawing |
| Solar arrays | ways 878011867, 878011868, 878012247, 935786858, 935786859 | None |
| Water towers and masts | nodes 8341416433, 9886202367, 9887348683, 9887385540; ways 232904035, 245769339, 246589725 | None (structures) |
| Today's built-up land, larger than 1415 | 27 ways (`modern`, "Built-up land today") | Leave out of the 1415 drawing; the 1415 villages are the points and closes of sections 3–4 |
| The 1960s drilling rig by the Calvaire | not mapped | Compacted ground only (Sutherland ABP). No change |

OSM maps no embankments or cuttings on the plateau. The D roads run on the
ground. The grid needs no correction inside the battle view.

## 10. The view

**Battle view: centre [2.1420, 50.4625], size [6.5, 4.4] km** (west 2.0962,
east 2.1878, south 50.4427, north 50.4823). It holds:
- Maisoncelle with its church and most of its closes (the closes' southern tip
  at 50.442 is just cut);
- Azincourt, Tramecourt and the whole gap;
- the French camp;
- Ruisseauville church (50.4810), Canlers (50.4823) and Ambricourt (2.1751);
- Bucamps (2.1036) and the Cassini label;
- le Morival and L'Anglais.

The abbey (50.4825) and the abbey wood lie just beyond the north edge. For
them, use north 50.4835 (size 6.5 × 4.5 km, centre [2.1420, 50.4630]).

- **The fight itself: [2.1425, 50.4600], 2.0 × 1.4 km** (2.1284–2.1566,
  50.4537–50.4663). It runs from the English first line to the French main
  battle, and from Azincourt castle to Tramecourt château.
- **Approach view (24 October, Blangy to Maisoncelle): [2.1550, 50.4370],
  5.0 × 4.0 km** (2.1198–2.1902, 50.4190–50.4550).

**Relief frame** (the views plus a margin): **w 2.080, e 2.205, s 50.405,
n 50.500**. It lies inside the grid (w 2.035, e 2.245, s 50.3985, n 50.52) and
is the `VIEW` of `osm-features.mjs`.

## 11. Proposed relief and ground

- **Relief**: `downloads/rgealti-5m` as it is. There are no works to remove
  inside the battle view (section 9). The Ternoise valley railway at Blangy
  matters only for the approach view.
- **Ground**: by default, young wheat on ploughed loam, rain-soaked
  (`ground-french-side` is the same, drawn as an area). One area of
  fallow/stubble for the English side (`ground-english-side`), marked as one
  source against another.
- **Features**:
  - the woods of section 3 as `woods`;
  - the closes of Ruisseauville as orchard;
  - the villages as points, with small built-up patches inside their closes;
  - the five roads;
  - the Ternoise and the Flot de Maisoncelle as `stream`/water;
  - the castle mound of Azincourt and the abbey of Ruisseauville as sites.
- **Leave out**: Cassini's windmill and gallows, Chap. N.D., La Gacogne,
  Sénécoville and Happegarbe (18th c.), and the Calvaire, except in a "today"
  step.

## Estimates (every figure here that is not a measurement)

- The outlines of `wood-azincourt-1415` (tail extension) and
  `wood-tramecourt-1415` (everything south of 50.4587, and the west edge kept
  at 2.146–2.147).
- `wood-ruisseauville-abbey-1415` (Cassini only).
- The latitude of every army line (50.4555, 50.4590, 50.4618, 50.4650,
  50.4700). Only their order and rough spacing come from the sources.
- The French wings' points; the depth between French lines; the extent of
  both camps and of the two ground areas.
- The size of the burial square.
- The positions of L'Anglais and the Blangy bridge.
- The Cassini placements, good to about 150 m.

## Uncertainties, in short

- **Where:** traditional field (chosen) or west/south-west of Azincourt
  (Sutherland, Livingston, Cassini's label). No archaeology yet confirms
  either.
- **The woods' extent in 1415** decides the gap's width. The width ranges from
  about 600 m (état-major closes, with La Gacogne) to 1,200 m (Wylie's ¾
  mile). The proposal (675–1,030 m) sits between, and matches Oman's figures.
- **Ground under the English**: young wheat (Le Fèvre) or fallow (Ruisseauville
  chronicle).
- **The 200 archers at Tramecourt** were probably never there (Le Fèvre).
- **The burial pits**: the Calvaire tradition rests on the 1734 chapel and
  Woodford. Geophysics found no pit, and the size of the burial ground is
  uncertain.
- **The English approach** on the 24th: by the D104 line or the Maisoncelle
  lane, and by which bridge at Blangy.
