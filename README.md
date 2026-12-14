# The Battle of Agincourt, 25 October 1415

The day hour by hour, from the night of rain before dawn to the English back
in Maisoncelle after dark: part of
[World at War](https://matsakelarsson.github.io/world-at-war/#/war/hundred-years-war/6),
where it opens from the Hundred Years' War's step "Agincourt".

**Site:** https://matsakelarsson.github.io/waw-battle-agincourt-1415/
(`#/t/10:20/follow/henry` is the king in the crush at the banners).

- 24 units: the English line of three battles of men-at-arms (Camoys, the
  king, York), the archers in two wings and two wedges, the baggage at
  Maisoncelle and the 200 archers sent to kill the prisoners; the French
  vanguard on foot (the Constable's and Boucicaut's banners in the centre,
  the banners on either side, and the wings of Richemont and Vendôme), the
  horse on each flank under Saveuse and Clignet, the archers and crossbowmen
  behind, the main battle, the mounted rearguard, Marle's last charge,
  Brabant's few, the raiders of the baggage and the prisoners.
- 29 people to follow: Henry V, Gloucester, York, Camoys, Erpingham,
  Suffolk, Davy Gam and Cornwall; d'Albret, Boucicaut, Eu, Dampierre,
  Rambures, Guichard Dauphin, Orléans, Richemont, Bourbon, Vendôme, Saveuse,
  Clignet, Bourdon, Brabant, Alençon, Bar, Nevers, Marle, Ysembart
  d'Azincourt, Bournonville and Montjoie king of arms.
- 25 moments: the night, the masses and the French order, the march out of
  Maisoncelle, "pryme", the king's speech, the standoff, the parley,
  "Nestrocq", the advance, the first volley, the horse charge, the horses
  through the vanguard, the clash at the banners, the crush, the raid on the
  baggage, Brabant, the second battle, the French broken, the alarm, the
  killing of the prisoners, Marle's charge, the end of the fighting, the
  naming of the battle, back to Maisoncelle and the night.

The sources give few hours: dawn, "prime", between nine and ten for the
opening, two or three hours of fighting and four on the field. The clock
between, in local mean time, is fitted to them and to the sun (sunrise 06:54,
sunset 16:34). Where the sources disagree (the numbers, when the baggage was
raided, why the prisoners were killed, whether Marle charged, how Brabant
died) the text says so.

## Sources

- The Gesta Henrici Quinti (a chaplain with the English baggage), Jean Le
  Fèvre de Saint-Remy (with the English), Jean de Waurin (with the French),
  Monstrelet, the Religieux de Saint-Denis, Titus Livius, the Pseudo-Elmham,
  the Brut, the First English Life and Edmond de Dynter
- Nicolas (1833), Belleval (1865), Wylie and Waugh (1919), and the English
  and French Wikipedias for the modern books (Curry, Barker, Rogers,
  Sumption, Mortimer, Keegan, Burne), which are not open
- Sutherland's Agincourt Battlefield Archaeology Project, IGN's RGE ALTI,
  the Cassini and Carte d'état-major maps, and OpenStreetMap

What each source says, marked attested, modern or inferred, is in
`research/notes/`.

## The ground

The map runs about 9 km by 7 km round the field, from Ruisseauville in the
north to the woods above Blangy in the south.

**Relief.** From IGN's RGE ALTI, a bare-earth model from lidar read at 5 m
(Licence Ouverte Etalab 2.0, "Source: IGN"), smoothed over 40 m and shown
three times higher. The railway and the modern ponds, works and sports
grounds are left out and filled in from the ground round them. Contours are
every 2.5 m.

**The field.** The battle is placed on the traditional field, the plateau
between Azincourt, Tramecourt and Maisoncelle, where the written sources put
it: two small woods, one at each village, the English lodging at Maisoncelle,
the Calais road across the field. Sutherland's surveys found few medieval
finds there and suggest the valley of le Morival to the west; no archaeology
has settled it, and the map says so. The field is freshly ploughed and sown
with wheat, as Le Fèvre saw it; a chronicle of Ruisseauville has the English
on fallow, drawn round Maisoncelle as an estimate.

**Estimates.** These are drawn by estimate, and each says so on the map: the
woods of 1415 (from Cassini and the closes and woods of the 1820s–60s), and so
the width of the gap between them; the closes of Maisoncelle and
Ruisseauville; the villages, drawn small round their churches; the roads and
lanes; the fallow; the two fires; and the units' positions between the moments
the sources tell, which each unit's note marks.

How each was made: `research/README.md`.

## Working on it

`battle.yaml` is made by `node tools/research/assemble.mjs` from
`research/battle.in.yaml`, `research/geometry.mjs` and `research/units.mjs`;
edit those, not `battle.yaml`. Then `node tools/terrain.mjs` (when the relief
changes) and `npm run build`. `npm run tracks` lists what the build does not
check (findings the battle means go in `research/check-allow.txt`; there are
none). The rest is in `BATTLES.md`.

## Licence

GPL-3.0, as World at War, with the attribution terms in NOTICE.md.
