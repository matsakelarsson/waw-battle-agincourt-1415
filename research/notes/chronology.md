# Agincourt, 25 October 1415: the run-up and the day, step by step

Every claim is marked **[attested: source, place]** (a text of the period)
or **[modern: scholar, work, page]** (a reconstruction); **[inferred]** marks
this note's own reasoning. Quotes are from the files in
`research/downloads/`, fetched by `research/fetch.d/chronology.sh`; the file
is named with each source below. Translations from Latin and French are mine
unless they are the 19th- and early 20th-century translators' (Hardy for
Waurin, Kingsford's First English Life), which are marked as theirs. The
OCR's long s ("ſ" or "f") and the Middle English thorn (printed "p") are
silently corrected in quotations.

## The sources and how far to trust them

Eyewitnesses:

- **Gesta Henrici Quinti** (written before 1418, as it speaks of Oldcastle as
  still alive **[modern: Wikipedia, *Gesta Henrici Quinti*,
  `wp-Gesta_Henrici_Quinti.json`]**), by a royal chaplain who sat on a horse
  among the baggage behind the line: "ego qui scribo, insedens equum inter
  evectiones ad dorsum prœlii" **[attested: Gesta, Williams p. 51]**. Latin,
  ed. B. Williams, *Henrici Quinti Angliae Regis Gesta* (English Historical
  Society, 1850), pp. 46–60 (`gesta-williams-1850-b.txt`; a second scan,
  `gesta-williams-1850.txt`). The earliest and only English eyewitness; he
  saw the battle from behind, a priest, and writes to prove God's favour. He
  gives durations, not clock hours. Williams' footnotes (1850) add English
  material (MS Cotton Claudius A. viii) and are marked modern. Taylor &
  Roskell's edition and translation (1975) is not open.
- **Jean Le Fèvre de Saint-Remy**, *Chronique*, ed. F. Morand, vol. 1 (1876),
  chs. 68–72, pp. 241–261 (`lefevre-morand-1876-v1.txt`). Then about 21, in
  the English army: "Et, qu'il soit vraye, j'estoie avec eulx et veys ce que
  dessus est dit" **[attested: Le Fèvre i. 242]**; later king of arms of the
  Golden Fleece **[modern: Wikipedia, *Jean Le Fèvre de Saint-Remy*]**. He
  wrote decades later; his battle chapters run almost word for word with
  Monstrelet and Waurin (compare the files) **[inferred]**, so his own
  testimony is where he says "j'estoye avec les Anglois" or corrects them.
- **Jean de Waurin**, *Recueil des croniques*, vol. 2, ed. W. Hardy (Rolls
  Series, 1868), pp. 200–218 (`waurin-hardy-1868-v2-fr.txt`), and the Hardys'
  English, *A Collection of the Chronicles*, vol. 2 (1887), pp. 200–217
  (`waurin-hardy-1887-v2-en.txt`). A boy of about 15 on the French side: "I,
  the author of this work, know the truth about this, for I was in this
  assemblage on the French side" **[attested: Waurin en. ii. 205]**. Written
  in the 1440s–1460s; copies Monstrelet and Le Fèvre and adds a few things
  (the two cavalry sides, "plus de quatre heures").

French chroniclers, not present:

- **Enguerrand de Monstrelet**, *Chronique*, ed. L. Douët-d'Arcq, vol. 3
  (Société de l'histoire de France, 1859), chs. 147–149, pp. 100–112
  (`monstrelet-douet-1859-v3.txt`); Johnes' English (Bohn, 1853, vol. 1,
  `monstrelet-johnes-1853-v1.txt`, not quoted). Burgundian, writing in the
  1440s at Cambrai; documents and informants; the source of "nestroque",
  Montjoie and the names of the baggage raiders.
- **Chronique du Religieux de Saint-Denys** (Michel Pintoin), ed. L.
  Bellaguet, vol. 5 (1844), book 36, chs. 7–11, pp. 552–572, Latin with
  French translation (`st-denis-bellaguet-v5.txt`). Contemporary, at Saint-
  Denis, informed by "fide dignorum" (p. 556); hostile to the French
  leaders; the only source with a clock hour for the first charge.
- **Edmond de Dynter**, *Chronica ducum Brabantiae*, ed. P. de Ram, vol. 3
  (1857), book 6, chs. 126–127, pp. 299–303 (`dynter-deram-v3.txt`). The
  Brabant chancery's secretary, who followed the Duke of Brabant a day behind
  (p. 299); the Duke's itinerary hour by hour.
- **Chronique de Ruisseauville** (the abbey next to the field), known here
  only through Belleval, *Azincourt* (1865, `belleval-1865-azincourt.txt`)
  and Wylie's footnotes; second-hand each time.

English chroniclers, not present:

- **Titus Livius Foro-Juliensis**, *Vita Henrici Quinti* (about 1437–38), ed.
  T. Hearne (1716), pp. 15–21 (`livius-hearne-1716.txt`; page numbers from
  the running heads and Kingsford's references). Written for Humphrey of
  Gloucester, so Gloucester's wound and rescue are prominent.
- **Pseudo-Elmham**, *Vita et Gesta Henrici Quinti*, ed. T. Hearne (1727),
  chs. 25–28, pp. 57–69 (`elmham-hearne-1727.txt`). Follows Livius with
  rhetoric and some extra matter (the moon, the stakes left behind).
- **Thomas Walsingham**, *Historia Anglicana*, ed. H. T. Riley, vol. 2 (1864),
  pp. 309–314 (`walsingham-riley-1864-v2.txt`). St Albans, soon after the
  event.
- **The Brut** (English prose chronicle), ed. F. W. D. Brie, part 2 (EETS,
  1908), ch. 244, pp. 377–379 (`brut-brie-1908-pt2.txt`). London tradition;
  the "pryme" question.
- **The First English Life of Henry V** (1513–14), ed. C. L. Kingsford (1911),
  pp. 51–62 (`first-english-life-1911.txt`). A translation and compilation of
  Livius, Monstrelet and the Brut; Kingsford's notes give the sources line by
  line.

Modern: Nicolas, *History of the Battle of Agincourt*, 3rd ed. (1833,
`nicolas-1833.txt`), which prints translations of most chronicles; Ramsay,
*Lancaster and York* i (1892, `ramsay-1892-v1.txt`); Wylie, *The Reign of
Henry the Fifth* ii (1919, `wylie-1919-v2.txt`), whose footnotes quote
dozens of chronicles not fetched here (Juvénal des Ursins, Gilles le Bouvier,
the Cordeliers, Gruel, Ruisseauville, Fenin); Oman, *A History of the Art of
War in the Middle Ages* ii (1924, `oman-1924-v2.txt`); Belleval, *Azincourt*
(1865); English and French Wikipedia (`wp-*.json`, `wp-*.wikitext`,
`frwp-*`), which cite Curry, Barker, Keegan, Mortimer, Rogers, Sumption.

Dates are Julian, as the sources give them: **Thursday 24 October**, the eve
of St Crispin, and **Friday 25 October 1415**, the feast of Saints Crispin
and Crispinian ("in festo sanctorum Crispini et Crispiniani, xxv° die
Octobris" **[attested: Gesta p. 49]**; "le vendredi xxv° jour du moys
d'octobre" **[attested: Monstrelet iii. 103]**). In the proleptic Gregorian
calendar these are 2 and 3 November. Clock times are in `time-of-day.md`.

---

## A. The run-up, 24 October

### A1. Leaving the night's billets (morning of the 24th)
- Monstrelet: "le jeudi le dessusdit roy d'Angleterre se desloga de Bonnieres
  et puis chevauchant en moult belle ordonnance ala jusques a Blangi"
  **[attested: Monstrelet iii. 100; "on Thursday the King of England left
  Bonnières and, riding in fine order, went as far as Blangy"]**.
- Waurin: on the day he left Bonnières Henry overshot his billet by half a
  league because he would not turn back in his coat of arms, and lodged "in
  the neighbourhood of Blangy"; next day, "the twenty-fourth day of October,
  the eve of St. Crispin", he rode on "always taking the direct way towards
  Calais" **[attested: Waurin en. ii. 200 (Hardy's translation)]**. So
  Waurin has the night of 23/24 nearer Blangy than Monstrelet.
- Le Fèvre: "Ce jour estoit le jeudi, xxiiij° jour d'octobre, nuyt
  Saint-Crespin"; the English scouts "choisèrent de toutes pars les François
  venir … pour aller logier à Rousseauville et à Azincourt" **[attested: Le
  Fèvre i. 241; "they saw the French coming from all sides … to lodge at
  Ruisseauville and Azincourt"]**.
- Williams: the route by Forceville (Tuesday), Bouviers-l'Escaillon
  (Wednesday), "thence to Blangy and Maisoncelles" **[modern: Williams,
  Gesta p. 46 n., from Monstrelet and St Remy]**.

### A2. The crossing of the Ternoise at Blangy
- Le Fèvre: before crossing, because "il y at ung passage et grant destroit",
  Henry had six noblemen of the vanguard put on their coats of arms and cross
  to see whether the passage was guarded; it was not; "Sy passèrent les
  Anglois à grant puissance et diligence" **[attested: Le Fèvre i. 242]**.
  Waurin has the six take their coats of mail off **[attested: Waurin en.
  ii. 200]**.
- Gesta: on Thursday, coming down the valley towards the "River of Swords"
  (the Ternoise, **[modern: Williams p. 46 n.]**), scouts report the enemy
  "in multis millibus ex altera parte fluminis, quasi per unam leucatam à
  dextris nostris"; "Pertransivimus igitur flumen ociùs quo potuimus"
  **[attested: Gesta p. 46; "many thousands on the other side of the river,
  about a league to our right … So we crossed the river as fast as we
  could"]**.
- Livius: after crossing, York, leading the vanguard, climbs a hilltop and
  sends scouts; one reports "maximam innumerabilemque" multitude; Henry halts
  the middle ward and spurs forward to see for himself **[attested: Livius
  p. 15]**.
- No source gives an hour for the crossing.

### A3. The French seen; the English in battle order till sunset
- Gesta: climbing out of the valley, "vidimus emergere superiùs ex valle quasi
  per unum milliare à nobis tetros cuneos Gallicorum", who halted "velut
  ultra dimidium milliare in adversum nobis, agrum replentes latissimum,
  sicuti … multitudine locustarum, habentes vallem modicam inter nos et eos"
  **[attested: Gesta p. 46; "we saw the grim columns of the French emerging
  from the valley above, about a mile from us", halting "about half a mile
  off, filling a very wide field like a multitude of locusts, with a small
  valley between us and them"]**.
- The king "eos in aciebus et alis constituit, ut si statim congrederentur in
  praelium"; those who had not yet confessed did so, "et non erat tunc
  paucitas nisi solum paucitas sacerdotum" **[attested: Gesta p. 47]**.
- Le Fèvre: Henry "fist descendre toutes ses gens à piet et mectre tous en
  battaille"; the English, "cuidans le jeudi avoir la bataille", knelt with
  hands joined in prayer; "En icelle belle ordonnance demoura le roy
  d'Angleterre, en la mesme place jusques au soleil couchant" **[attested: Le
  Fèvre i. 242; "in this fine order the King of England stayed in the same
  place until sunset"]**; Waurin the same, from Golden Fleece **[attested:
  Waurin fr. ii. 200–201]**.
- The French also stood in order, put on coats of arms, unfurled banners;
  Philip, Count of Nevers, knighted by Marshal Boucicaut **[attested: Le
  Fèvre i. 242]**, "ce propre jeudi vers le vespre" **[attested: Monstrelet
  iii. 101]**.
- **Hungerford's wish.** Sir Walter Hungerford wished for "decem millia de
  melioribus sagittariis Angliae"; Henry: "Stultè loqueris … nollem habere
  etsi possem plures per unum quàm habeo" **[attested: Gesta p. 47, on the
  24th; "You speak like a fool … I would not have one man more than I have,
  even if I could"]**. Livius and Elmham put an unnamed speaker and a longer
  answer on the morning of the 25th **[attested: Livius pp. 16–17; Elmham
  p. 61]**; see D3.

### A4. The French move behind a wood; Henry turns to face them
- Gesta: when the French had looked at the English for a while, "traxerunt
  se ad campum ultra silvam quendam quae erat prope ad sinistrum inter nos et
  eos, ubi erat iter nostrum versus Calisiam"; fearing they would come round
  the wood or encircle him, Henry "removit statim agmina sua et ea semper
  constituit in adversum eis" **[attested: Gesta p. 47; "they drew off to a
  field beyond a wood close by on the left, between us and them, where our
  road to Calais ran … he at once moved his columns and kept them always
  facing the enemy"]**.
- Ramsay places this wood at Tramecourt and has Henry then lead the army
  "past the woods of Maisoncelles" to the open cornfields beyond
  **[modern: Ramsay i. 213]**. (The topography note decides the ground.)

### A5. Sunset: the French take quarters; Henry goes to Maisoncelles
- Gesta: "cum demum post aliquantas moras ferè fuimus in occubitu solis,
  Gallici forte non videntes bella ingerenda, sicut nec congruit erga noctem,
  ceperunt villulas et fructices propè proponentes quiescere usque manè"
  **[attested: Gesta p. 48; "when at last after some delays we were almost
  at sunset, the French, seeing perhaps that battle was not to be joined, as
  is not fitting towards night, took the hamlets and bushes near by, meaning
  to rest till morning"]**.
- "dum tandem fuimus in cardine lucis, et tenebrae intercepissent nos et
  ipsos", the English still standing in the field heard the enemy settling
  in and calling to one another **[attested: Gesta p. 48; "when we were at
  the very edge of the light and darkness had come between us and them"]**.
- Le Fèvre: the constable arrived near Azincourt, where all the French
  gathered "en un seul ost"; Henry, "véant qu'il estoit sur le tart", went to
  lodge at Maisoncelles "qui est auprès d'Azincourt"; before that he freed
  his French prisoners on parole, to return if he won, quit of their faith if
  he lost **[attested: Le Fèvre i. 242–243]**.
- Monstrelet: Henry lodged "en ung petit village nommé Maisoncelles, a trois
  trais d'arc ou environ des François" **[attested: Monstrelet iii. 101;
  "about three bowshots from the French"]**. Le Fèvre: the enemy "environ ung
  quart de lieue" from his lodging (MSS "une grande lieue") **[attested: Le
  Fèvre i. 243 and n. 2]**; Livius: the French "ducentos et quinquaginta
  passus vix distabant" **[attested: Livius p. 16; "barely 250 paces"]**;
  Elmham "vix distancia unius quartæ miliaris Anglici" **[attested: Elmham
  p. 59]**; Walsingham "velut infra spatium milliarii" **[attested:
  Walsingham ii. 310]**.
- Livius and Elmham: in the dark, in unknown country, the army found the
  village by following a white road ("alba quedam via", Livius p. 15; Elmham
  p. 58) **[attested]**; there they ate a little better than on other days,
  and the king had a poor little house **[attested: Livius p. 15; Elmham
  p. 59]**.
- The Gesta: "habuimus domos sed paucissimas, hortosque et pomaria pro
  requietione nostra" **[attested: Gesta p. 48; "we had very few houses, but
  gardens and orchards to rest in"]**.

### A6. The night of 24/25 October: rain and silence in the English camp
- Silence: when the English began to call out to one another like the French,
  "rex indixit silentium per totum exercitum, sub pœna amissionis equi et
  harnasii in generoso si delinqueret, et auris dextrae in valettum et
  inferiorem quemlibet" **[attested: Gesta p. 48; "the king ordered silence
  through the whole army, on pain of losing horse and harness for a
  gentleman, and the right ear for a valet or anyone lower"]**; Livius: "nullus
  auditus est Anglicorum clamor ut solebat, sed tacite quisque processit"
  **[attested: Livius pp. 15–16]**; Elmham the same **[attested: Elmham
  p. 58]**.
- Le Fèvre: "oncques gens ne firent moins de noize; car, à grant paine, les
  oyoit-on parler les ungs aux aultres, tant parloient bas" **[attested: Le
  Fèvre i. 243; "never did people make less noise; one could hardly hear
  them speak to one another, so low did they talk"]**.
- Confession and preparation: "en celle nuyt, se confessoient tous ceulx que
  de prebstre porent recouvrer. Les hommes d'armes remétoient à point leurs
  aguyllettes … archiers renouvellèrent cordes" **[attested: Le Fèvre
  i. 244]**; Walsingham: the night spent sleepless "votis et confessionibus"
  **[attested: Walsingham ii. 310]**.
- **Against the silence**, Monstrelet: "lesdiz Anglois durant toute celle nuit
  sonnerent leurs trompetes et plusieurs instrumens de musique, tellement que
  toute la terre d'environ eulx en retentissoit", while confessing in tears
  and taking the sacrament **[attested: Monstrelet iii. 102]**; the First
  English Life follows him **[attested: First English Life p. 52]**. See D1.
- Rain: "pluviam in abundantiam ferè per totam noctem" **[attested: Gesta
  p. 48]**; "presque toute la nuyt, il ne fist que plouvoir" **[attested: Le
  Fèvre i. 244]**.
- The French believed the silence meant fear and a planned flight by night:
  "statuerunt ignés et vigilias fortes per campos et transitus"
  **[attested: Gesta p. 49; "they set fires and strong watches over the
  fields and passages"]**.

### A7. The night in the French camp: noise, fires, dice
- The French called to one another "pro socio, famulo et amico suo, in tantâ
  multitudine fortassis amoto" **[attested: Gesta p. 48]**; Le Fèvre: so near
  "que on les oyoit l'un l'autre nommer" **[attested: Le Fèvre i. 243]**.
- Ordered to lodge where they stood, they furled banners round the lances,
  took off their coats of arms, unpacked, and sent to the villages for straw
  to put under their feet, the ground being "moult froide pour le pestelis
  des chevaulx"; "Et démenoient moult grant bruit pages et variez"
  **[attested: Le Fèvre i. 243–244]**.
- Fires: "firent, celle nuyt, moult grant feux au plus près de la banière
  soubz laquelle ilz debvoient, l'endemain, combattre" **[attested: Le Fèvre
  i. 247; Monstrelet iii. 101]**.
- Few instruments, and "à paines, celle nuyt, de tout l'ost des François on
  n'eust oy ung cheval hennir"; Le Fèvre knows it from the Bastard of Waurin,
  "car, en cette assemblée, estoit du costé des François, et j'estoye de
  l'autre costé des Anglois" **[attested: Le Fèvre i. 247]**; Waurin claims
  it as his own observation **[attested: Waurin en. ii. 205]**.
- Dice: "regem nostrum et nobiles suos nocte illâ sub jactu aleae
  posuerunt" **[attested: Gesta p. 49]**; the Brut: the French "played our
  King and his lordes at the dys, and an archer for a blanke of hir moneye"
  **[attested: Brut ii. 378]**.
- Saint-Denis: the French camped in "solo … recenter cultro et vomere culto,
  sed et prodiga inundacione pluviarum in modum fimi lutoso", spent the night
  sleepless, walking in mud above the ankles, waiting for daylight
  **[attested: Saint-Denis v. 558; "on ground freshly worked with coulter and
  ploughshare, and turned by a prodigal flood of rain into mud like a dung
  heap"]**. Le Fèvre adds that they "avoient esté toute la nuyt à cheval"
  **[attested: Le Fèvre i. 252]**.

### A8. Richemont's night sally
- Monstrelet: the Duke of Orléans sent for the Count of Richemont, who with
  about 2,000 bascinets and archers went close to the English lodgings; the
  English, fearing attack, came out "dehors les haies en bataille" and the two
  sides shot at each other; Orléans and others were knighted; the French
  went back, "et pour ceste nuit n'y eut fait autre chose" **[attested:
  Monstrelet iii. 102]**. No hour.
- Williams adds "a tempest of wind and rain at midnight on St. Crispin's
  Eve" and has Richemont wounded and taken next day **[modern: Williams,
  Gesta p. 48 n. 2, no source given beyond Monstrelet]**.
- No English source mentions it **[inferred: absent from Gesta, Livius,
  Elmham, Walsingham, Brut]**.

### A9. The moon and the reconnaissance
- Elmham: "circa medium hujus noctis lunari globo aere luminato, & noctis
  caligine Phoebe lucente repulsa", Henry sent noble knights to view the field
  where the battle would be fought, so he would know where to set his lines
  next day **[attested: Elmham p. 59; "about the middle of this night, the air
  lit by the globe of the moon and the night's darkness driven back by the
  shining Phoebe"]**. The moon rose at 22:41 LMT **[computed: time-of-day.md
  §4]**.

### A10. Parleys arranged in the night?
- The Ruisseauville chronicle has English heralds go in the night to the
  constable to arrange a meeting next day; "leur parlement qui pau dura"
  **[attested at second hand: Ruisseauville chronicle via Belleval
  pp. 97–98 n. 3; Wylie ii. 133 n. 1]**.

---

## B. The day, Friday 25 October

### B1. Before dawn
- The English, cold and hungry, had been told the French meant to spare none
  but the king and lords and to kill or maim the rest **[attested:
  Walsingham ii. 310–311]**.
- The French were armed and many mounted after the sleepless night
  **[attested: Le Fèvre i. 252; Saint-Denis v. 558]**.

### B2. Henry hears mass
- "quant ce vint le bien matin, le roy d'Angleterre commença à oyr sa messe
  dès le point du jour, et en ouy trois l'une après l'autre, armé de tout son
  harnas, hors sa teste, et sa coste d'armes vestue" **[attested: Le Fèvre
  i. 244; "at the break of day he began to hear his mass, and heard three, one
  after another, armed in all his harness except his head"]**; Waurin adds
  "it was his custom to hear three every day" **[attested: Waurin en.
  ii. 202]**.
- Gesta: "post Dei laudes et missas auditas" **[attested: Gesta p. 49]**;
  Williams: matins or lauds and high mass **[modern: Williams p. 49 n.]**.
  Livius: "precibus, supplicationibus, & matutinis, & missis à sacerdotibus
  regiis rite peractis" **[attested: Livius p. 16]**.

### B3. The French draw up in three battles
- "Gallici, surgente aurora, se constituerunt in aciebus, turmis et cuneis,
  et stationes fecerunt coram nobis in dicto campo nominato de Agincort, per
  quem erat transitus noster versus Calesiam" **[attested: Gesta p. 49; "at
  the rising of dawn the French drew up … in the field called Agincourt,
  through which lay our way to Calais"]**; horse "in multis centenis" on both
  flanks of the front line "ad dirumpendam aciem et fortitudinem
  sagittariorum nostrorum"; the front line on foot, the rear battle and wings
  mounted **[attested: Gesta p. 49]**.
- Le Fèvre and Monstrelet: on the constable's advice "trois battailles …
  avant-garde, battaille et arrière-garde"; one wing under the Count of
  Vendôme and other royal officers "à tout xvj c hommes d'armes" to strike
  the English on one side, the other under Clignet de Brabant and Louis
  Bourdon with 800 picked mounted men-at-arms (Guillaume de Saveuse and his
  brothers among them) "pour rompre le traict des Anglois"; the rearguard
  under the counts of Marle, Dammartin and Fauquembergues **[attested: Le
  Fèvre i. 247–248; Monstrelet iii. 103–104]**. Le Fèvre: "que depuis je oy
  dire; car j'estoye avec les Anglois" **[attested: Le Fèvre i. 248]**.
- Walsingham: "summo mane Galli in eundem campum emittunt primam aciem …
  equitibus hinc inde ex utroque latere præcedentibus" **[attested:
  Walsingham ii. 311]**.
- Saint-Denis: the princes quarrelled over the vanguard and agreed that all
  would stand in the front line **[attested: Saint-Denis v. 558]**.
- (Numbers and the order of battle: the forces note.)

### B4. The English leave Maisoncelles and form their line
- "monta à cheval, gris petit cheval, sans espérons; et, sans faire sonner
  trompectes, fist tirer sa battaille hors des logis, et sur une belle plaine
  de josne bled et vers, ordonna ses battailles" **[attested: Le Fèvre i. 244;
  "he mounted a small grey horse, without spurs, and without sounding
  trumpets drew his battle out of the lodgings, and on a fine plain of young
  green corn drew up his battles"]**.
- The baggage left at Maisoncelles under "ung gentilhomme, à tout x lances et
  xx archiers", with the pages and the sick **[attested: Le Fèvre i. 244]**;
  Livius: "Equos autem & omnia impedimenta in ea qua fuerant hospitati
  villula paucis relictis custodibus manere jubet" **[attested: Livius
  p. 16]**.
- Elmham: the night over, "Titane tamen non dum supra orizontem elevato",
  weighing "diei brevitatem", he led his lines into the field "sub ipsius
  auroræ primævo exordio" **[attested: Elmham pp. 59–60; "the sun not yet
  above the horizon … at the very first beginning of dawn"]**.
- The line: one battle, the vanguard under York as the right wing, the
  rearguard under Camoys as the left, wedges of archers between, "et fecisset
  eos affigere palos coram eis, ut priùs erat ordinatum propter irruptionem
  equitum" **[attested: Gesta p. 50; "and he had them fix stakes before them,
  as had been ordered before, against a charge of horse"]**. (Formation: the
  forces note.)
- The field closed by hedges and thickets on the flanks and the village
  behind ("a tergo villa … duobus lateribus undique vepribus & sepibus")
  **[attested: Livius p. 16; Elmham p. 60]**.
- **"Prime."** "The morow aros, the day gan spryng, and the King … lette arme
  his bataile and wynges … And whanne thay were redy, he askid what tyme of
  the day it was, & thay sayde 'pryme.' 'Thanne,' said our King, 'nowe is gode
  tyme, for alle Engelond prayeth for vs'" **[attested: Brut ii. 378]**; the
  same in MS Cotton Claudius A. viii **[modern: Williams, Gesta p. 49 n.]**.
  On the hour see `time-of-day.md` §1.

### B5. Henry's speech
- On the grey horse Henry rode along the battle: he had come to recover his
  rightful inheritance; they were born in England where their parents, wives
  and children lived; his predecessors had beaten the French many times; the
  French boasted they would cut "les trois dois de la main dextre" off every
  English archer taken **[attested: Le Fèvre i. 245–246; Waurin en.
  ii. 203]**. The English cried: "Sire, nous pryons Dieu qui vous doint bonne
  vie et la victoire sur noz ennemis" **[attested: Le Fèvre i. 251]**.
- Saint-Denis gives a different speech (Crécy, Poitiers; "Nos douze mille
  archers se rangeront en cercle autour de nous") **[attested: Saint-Denis
  v. 554–557]**. The Brut: he would rather die than be ransomed **[attested:
  Brut ii. 377–378]**.

### B6. The long standoff
- The French, drawn up, "séoient par compaignies divisées, chascun auprès de
  sa banière, en atendans la venue des Anglois et en eulx repaisans", forgave
  old hatreds, kissed and embraced, "et en y eult qui mangèrent et burent de
  ce qu'ilz avoient; et furent, ainsi qu'il me fut dit, jusques entre ix et x
  heures du matin, tenans pour certain … que les Anglois ne povoient
  escliapper de leurs mains" **[attested: Le Fèvre i. 249; Monstrelet
  iii. 104; Waurin en. ii. 206]**.
- Banners furled; lances cut shorter; their own archers and crossbowmen not
  allowed to shoot "pour la place, qui estoit si estroicte qu'il n'y avoit
  place fors pour les hommes d'armes" **[attested: Le Fèvre i. 253]**.
- The English "le vendredi au matin, voyans que les François ne les
  approchoient point pour les envayr, burent et mengerent" **[attested:
  Monstrelet iii. 105]**.
- Gesta: the enemy, seeing the stakes, "tenuit se eminùs in oppositum nobis,
  nec appropiavit adversùs nos. Et cum in hujusmodi mora multum diei
  consumpsissent, et stetisset uterque exercitus, nec in alterutrum pedem
  movisset" **[attested: Gesta p. 50; "kept its distance opposite us and did
  not come on. And when they had spent much of the day in this delay, and
  each army had stood without moving a foot towards the other"]**.
- Livius: the armies "tribus vix sagittæ jactibus" apart; "nisi quod
  nonnulli Gallorum equites inter se duos exercitus inferentes, à sagittariis
  regio mandato veloci cursu redire cogebantur" **[attested: Livius p. 18;
  "barely three bowshots apart … except that some French horsemen rode out
  between the two armies and were forced back at speed by the archers on the
  king's order"]**; Elmham the same, "spacio trium arcus tractuum, vel circa"
  **[attested: Elmham p. 63]**. Walsingham: the field between them "pene
  mille passuum" **[attested: Walsingham ii. 311]**.
- Walsingham: the French would not come forward "propter loci lutositatem"
  but wanted to see what the English would do **[attested: Walsingham
  ii. 311]**.
- "For three hours after sunrise there was no fighting" **[modern:
  Wikipedia, *Battle of Agincourt*, uncited sentence by Barker 2015
  pp. 290–291]**; "It was now past nine o'clock and the two armies had stood
  eyeing each other for some three hours" **[modern: Wylie ii. 153–154]**.

### B7. The parley
- Le Fèvre: after his speech Henry "marcha, à tout sa bataille, en très belle
  ordonnance, en approchant ses ennemis; puis, fist une reposée en icelle
  place où il s'aresta", and sent trusted men to meet French notables "entre
  les deux batailles, ne sçay à quelle requeste"; the French offered to leave
  him Guyenne and his old conquests in Picardy if he renounced the crown and
  gave back Harfleur; the English asked Guyenne, five named cities, Ponthieu,
  Catherine in marriage and 800,000 crowns for her jewels; refused on both
  sides **[attested: Le Fèvre i. 251–252]**. Waurin the same, and denies the
  story that Henry offered to give back Harfleur for free passage **[attested:
  Waurin en. ii. 208–209]**.
- Livius: three French lords came to the king under safe conduct, among them
  the lord of Helly, an escaped prisoner who offered to prove his honour in
  combat; Henry: "Proin regredere, tuosque verbis nostris priusquam nox
  interveniat ad proelium evoca"; they answered that they would come when it
  suited them **[attested: Livius p. 18; "go back, and before night comes
  call your men to battle in our name"]**; Elmham the same **[attested:
  Elmham pp. 63–64]**.
- Dynter: Henry, "anxius et trepidus", offered to give up Harfleur and his
  conquests for a free passage home; the princes refused **[attested: Dynter
  iii. 300]**.
- The Gesta does not mention a parley **[inferred: absent from Gesta
  pp. 49–51]**; Ramsay notes that the chaplain "leaves an interval of two
  hours unaccounted for" **[modern: Ramsay i. 219 n. 2]**.

### B8. The decision to advance; the baggage called up
- Gesta: seeing that the French put off the attack he had expected, to break
  his order, frighten him with numbers, block his road, wait for more men or
  starve him, "rex noster se movere decrevit versus eos, mittens pro
  evectionibus exercitus ut essent ad dorsum prælii, ne essent in prædam
  hostibus" **[attested: Gesta p. 50; "our king decided to move against them,
  sending for the army's baggage to be at the back of the battle, lest it
  fall prey to the enemy"]**.
- Livius and Elmham: a council; delay would ruin the hungry English while
  the French grew stronger; the decision to go to the enemy **[attested:
  Livius p. 18; Elmham p. 64]**.
- Monstrelet: some English riders went round behind to Azincourt, found no
  men-at-arms, "et la, pour effroier les François, embraserent une grange et
  maison de la prieuré Saint-George de Hesdin"; Henry sent about 200 archers
  secretly to a meadow at Tramecourt near the French vanguard **[attested:
  Monstrelet iii. 105]**. Le Fèvre and Waurin report the 200 archers as a
  French claim and deny it on the word of a man "qui à ce jour estoit avec et
  en la compaignie du roy" **[attested: Le Fèvre i. 250–251; Waurin en.
  ii. 207–208]**.

### B9. Erpingham's signal
- Le Fèvre: Henry "avoit ordonné ung chevalier anchien, nommé messire Thomas
  Herpinchem, pour ordonner ses archiers et les mectre au froncq devant, en
  deux elles"; Erpingham exhorted them in the king's name, "et ainsi
  chevauchant, lui iij°, pardevant la bataille des archiers … jecta ung baston
  contremont qu'il tenoit en sa main, et en après descendi à piet et se mist
  en la bataille du roy d'Angleterre, qui estoit aussi pareillement descendu
  à piet entre ses gens et sa banière devant luy" **[attested: Le Fèvre
  i. 253; "riding, one of three, before the archers' battle, he threw up a
  baton he held in his hand, then dismounted and took his place in the
  king's battle"]**.
- Monstrelet: "gecta en hault ung baston qu'il tenoit en sa main en disant
  nestieoque" (Douët's MS; Suppl. fr. 93 "nestrotque", glossed "Je ne sais
  quoy") **[attested: Monstrelet iii. 105–106 and n. 1]**; Waurin "Nestrocq,
  quy estoit signe dassaillir" **[attested: Waurin fr. ii. 212]**; Hardy's
  note: "Nestrocq, A. Nestrongue, H. Ne strecke in Monstrelet. Buchon …
  conjectures that the word was intended to represent the English, 'Now
  strike'" **[modern: Hardy, Waurin en. ii. 210 n.]**; Meyrick (via Nicolas):
  "Now strike", said by the marshal after arraying the army **[modern:
  Nicolas p. 119 n. c]**; Barker reads it as Erpingham's command and
  suggests a Norfolk accent **[modern: Barker 2006 pp. 281, 400, via
  Wikipedia, *Thomas Erpingham*]**.
- Henry: "In the name of Almyghti God and Saynt George, avaunt banarer! and
  Saynt George, this day thyn help!" **[attested: Brut ii. 378]**;
  Walsingham: "adeamus illos, in nomine Trinitatis, et optima hora totius
  anni" **[attested: Walsingham ii. 312]**.
- The English knelt, each took a little earth in his mouth ("à singulis in
  ore capta terre particula") **[attested: Livius p. 19; Elmham p. 65]**.

### B10. The advance to within bowshot; the stakes replanted
- "Lors, les Anglois commencèrent soudainement à marchier, en gectant ung cry
  moult grant, dont grandement s'esmerveillèrent les Franchois. Et quant les
  Anglois veirent que les François point ne les approchoient, ilz marchèrent
  vers eulx, tout bellement en belle ordonnance, et, de rechief, firent ung
  très grant cry, en eulx arrestant et reprendant leur alaine" **[attested:
  Le Fèvre i. 253; "then the English suddenly began to march, raising a very
  great cry … and when they saw the French did not come towards them, they
  marched towards them steadily in fine order, and again raised a great cry,
  halting and taking breath"]**.
- The stakes: before the advance "chascun archier Englez avoit ung penchon
  aguisé à deux deboutz qu'ilz mectoient devant eulx" **[attested: Le Fèvre
  i. 252]**; at the cavalry charge the archers "avoient leurs penchons …
  mis et entichiés devant eulx" **[attested: Le Fèvre i. 255]**, so they had
  been set again after the advance **[inferred]**. Livius has each man run
  forward "acuti singuli palo" **[attested: Livius p. 19; "each with a sharp
  stake"]**; Elmham the opposite: the stakes "in rure post terga relictis"
  **[attested: Elmham p. 65; "left behind them in the field"]**. Moderns: the
  stakes "had to be pulled out of the ground, carried to the army's new
  position, and reinstalled" **[modern: Keegan 1976 pp. 90–91, via Wikipedia,
  *Battle of Agincourt*]**; "The English paused and the main body of archers
  replanted their stakes" **[modern: Curry 2015 pp. 206–207, via Wikipedia,
  *Thomas Erpingham*]**. See D5.
- Oman: Henry advanced "some four hundred yards", then "halted, dressed his
  line, and ordered the archers to fix their stakes again" **[modern: Oman
  ii. 383]**.

### B11. The opening volley
- The archers "commencèrent à tirer à la voilée contre iceulx Franchois, de
  aussi loing que ilz povoient tirer de leur puissance" **[attested: Le Fèvre
  i. 253–254]**; Monstrelet: and the archers in the Tramecourt meadow shot too
  **[attested: Monstrelet iii. 106]**.
- The French put on their bascinets under their banners; trumpets and
  clarions; "Les Franchois commencèrent à encliner le chief … pour le traict
  des Anglois" **[attested: Le Fèvre i. 254]**; Monstrelet: "afin que le trait
  n'entrast en leurs visieres" **[attested: Monstrelet iii. 107]**.
- The French crossbows, behind and on the flanks of the men-at-arms, after
  one hasty shot that hurt very few, fell back before the bows **[attested:
  Gesta p. 52]**.

### B12. The French cavalry charges on the wings
- Gesta: "Gallorum équités ordinati à lateribus irruptiones fecerunt in
  sagittarios nostros ex utraque parte exercitus nostri: sed cito … in
  pluviis sagittarum retrocedere compelluntur", except a very few who rode
  between the archers and the woods, and many stopped by the stakes and the
  arrows **[attested: Gesta p. 52]**.
- Le Fèvre: the constable and marshal had ordered "mil à xij c hommes
  d'armes, dont la moictié d'eulx dévoient aller par le costé d'Agincourt et
  l'autre par devers Tramecourt"; "quant ce vint à l'aprochier", only
  "viij''' hommes d'armes" (OCR unclear) were found; "Là estoit messire
  Clugnet de Brabant, qui en espécial avoit la charge de ce faire"; Guillaume
  de Saveuse, one of three, rode ahead on the Azincourt side "et bien iij c
  lances"; the soft ground loosened the stakes; all turned back except three
  men-at-arms, Saveuse among them, whose horses fell among the stakes and who
  were killed **[attested: Le Fèvre i. 255]**.
- Waurin: of Clugnet's band "on the Tramecourt side" only "six score" came
  on; Saveuse "took the Azincourt side, with about three hundred lances"
  **[attested: Waurin en. ii. 212; fr. ii. 213 "six vingtz"]**; Monstrelet:
  of 800 "ne furent que six vingts" **[attested: Monstrelet iii. 107]**.
- Saint-Denis: "Inter horam diei nonam et decimam", the admiral Clignet de
  Brabant, Louis Bourdon and the lord of Gaule ("domino de Gaullia") were sent
  with a thousand picked, well-mounted men against the archers "jam emissos";
  at the first volley they abandoned their leader and fled back "ac si
  fulgurum ictus et tempestatum vitare contenderent" **[attested:
  Saint-Denis v. 560]**; the wings of the vanguard, under the Count of Vendôme
  and Guichard Dauphin, were forced back by the archers with some loss
  **[attested: Saint-Denis v. 562]**.
- **Who led the second group?** Le Fèvre and Monstrelet name Vendôme (with
  1,600) for one wing and Clignet and Bourdon (800) for the other in the plan
  **[attested: Le Fèvre i. 248; Monstrelet iii. 103–104]**; in the action Le
  Fèvre and Waurin name Clignet (Tramecourt side) and Saveuse (Azincourt
  side); Saint-Denis names Clignet, Bourdon and the lord of Gaule for the
  charge and Vendôme with Guichard Dauphin for the wings. Oman: "One squadron
  was led by the Count of Vendôme, the other by the Admiral of France,
  Clugnet de Brabant" **[modern: Oman ii. 382]**. **Gaucourt** does not
  appear in any account read; Raoul de Gaucourt was the captain of Harfleur,
  then a prisoner on parole (Gesta p. 60). The "Gaule" of Saint-Denis
  (Bellaguet: "le sire de Gaule") is probably what the brief remembers
  **[inferred]**.
- Dynter has Clignet, sent with 1,200 horse to separate the archers from the
  men-at-arms, fail and ride on to plunder the English camp **[attested:
  Dynter iii. 300–301]**; see D7.
- Oman: "This episode occupied but a few minutes" **[modern: Oman ii. 383]**.

### B13. The horses bolt back into the vanguard
- "Les aultres, ou la plus grant partie, à tout leurs chevaulx, pour la force
  et doubte du traict, retournèrent parmy l'avant-garde des François,
  ausquelz ilz firent de grans empeschemens, et les desrompirent et ouvrirent
  en pluiseurs lieulx, et les firent reculer en terre nouvelle semée; car
  leurs chevaulx estoient tellement navrez du traict qu'ilz ne les povoient
  tenir ne gouverner" **[attested: Le Fèvre i. 255–256; "the others, most of
  them, with their horses, for fear of the arrows, came back through the
  French vanguard, hampered it greatly, broke it open in several places and
  made it fall back onto newly sown ground; for their horses were so wounded
  by the arrows that they could neither hold nor steer them"]**; Monstrelet:
  "en terres nouvellement semées" **[attested: Monstrelet iii. 108]**.
- Saint-Denis: the fleeing horse "aliis universis timorem et formidinem …
  intulerunt" **[attested: Saint-Denis v. 560]**.

### B14. The dismounted vanguard's advance and the first clash
- The vanguard "allèrent ung petit allencontre d'eulx et les firent ung petit
  reculer. Mais, avant qu'ilz puissent aborder ensemble, il y eult moult de
  François bléchiez et navrez par le traict"; at contact "ilz estoient si près
  serrez l'un de l'autre qu'ilz ne povoient lever leur bras pour férir sur
  leurs ennemis, sy non aucuns qui estoient au front devant" **[attested: Le
  Fèvre i. 254–255]**.
- Gesta: the sides of both armies pressed into the woods on either flank; the
  French nobility, coming on in full front, "vel timoré telorum … vel ut citiùs
  penetrarent nostram fortitudinem ad vexilla, diviserunt se in très turmas,
  invadentes bellum nostrum in tribus locis ubi erant vexilla: et in prima
  mixtione lancearum tam feroci impetu grassati sunt nostros, quôd eos ferè ad
  longitudinem lanceae retrocedere compulerunt" **[attested: Gesta p. 53;
  "they divided into three columns, attacking our battle in the three places
  where the banners were; and at the first meeting of lances they fell on our
  men so fiercely that they drove them back almost a lance's length"]**.
- Saint-Denis: the vanguard of "fere quinque milibus" so packed "quod in
  fronte tercium tenentes ordinem vix enses vibrare potuissent", and tired
  "ex longo itinere pedestri" and the weight of armour **[attested:
  Saint-Denis v. 562]**. Livius: more than thirty French one behind another,
  hardly four English **[attested: Livius p. 17]**.
- Livius and Elmham: the French came in two wedges like horns, to take the
  English in the middle **[attested: Livius p. 19; First English Life
  p. 59]**.

### B15. The crush and the heaps of dead
- "nostri citò resumpserunt vires, et fortiter resistentes repulerunt hostes
  usque solum perditum recuperaverunt. Et tunc bellum infervebat asperrimum, et
  sagittarii nostri transfixerunt et immiserunt telorum aculeos per latera …
  Et cum sagittæ consumptæ fuerant, arreptis securibus, palis, gladiis et
  lancearum interjacentium acuminibus hostes prostraverunt" **[attested: Gesta
  pp. 53–54; "our men soon recovered their strength and, resisting stoutly,
  drove the enemy back until they had regained the lost ground. Then the
  battle raged most fiercely, and our archers shot their arrows into the
  flanks … and when the arrows were spent, they seized axes, stakes, swords
  and the points of lances lying about and struck the enemy down"]**.
- "tanta erat indisciplinata violentia et pressura posterioris multitudinis,
  quod vivi super mortuos caderent … sicque in tribus locis ubi erat
  fortitudo et acies vexillorum nostrorum, tanta crevit congeries occisorum
  et interjacentium oppressorum, quod nostrates ascenderunt ipsas congeries,
  quæ creverant ultra altitudinem longitudinis hominis, et adversarios versùs
  deorsum gladiis, securibus et offensionibus aliis, jugularunt" **[attested:
  Gesta p. 55; "so great was the undisciplined violence and pressure of the
  mass behind that the living fell on the dead … and at the three places
  where our banners stood such heaps grew of the slain and of those crushed
  among them that our men climbed the heaps, which had grown higher than a
  man's height, and cut the throats of the enemy below with swords, axes and
  other weapons"]**.
- Nobody had time to take prisoners; almost all were killed as they fell
  **[attested: Gesta p. 55]**; Livius: "Capitur nullus, Cæduntur multi"
  **[attested: Livius p. 19]**.
- Le Fèvre: the archers, seeing the vanguard broken, "yssirent hors de leurs
  penchons, jectèrent jus ars et flesches, en prenant leurs espées, haches et
  aultres armures et bastons", and struck down the vanguard "qui peu ou néant
  s'estoient combatus" **[attested: Le Fèvre i. 256]**; Monstrelet: "espées,
  haches, mailletz et becs de faulcons" **[attested: Monstrelet iii. 108]**;
  Saint-Denis: lead mallets ("clavam plumbeam") **[attested: Saint-Denis
  v. 562]**.
- The Brut puts the heaps in the cavalry charge: the stakes made the French
  "top ouyr terve, eche on other, that thay lay on hepis ij spere lengthe of
  heighthe" **[attested: Brut ii. 378]**.
- Saint-Denis: the mud: "ultra cavillas pedum per lutum" in the night
  **[attested: Saint-Denis v. 558]**; Le Fèvre: the ground "molle et
  effondrée des chevaulx … à grant peine, se povoient ravoir hors de la terre"
  **[attested: Le Fèvre i. 252]**.

### B16. Brabant arrives late
- "Alors survint le duc Anthoinne de Brabant, qui avoit esté mandé de par le
  roy de France, lequel y arriva moult hastivement et à peu de compaignie …
  et print une des banières de ses trompettes et y fist ung pertuis par le
  milieu, dont il fist cotte d'armes. Jà si tost n'y fut descendus que
  tantost et incontinent par les Anglois fut mis à mort" **[attested: Le Fèvre
  i. 256; "Then Duke Anthony of Brabant came up … in great haste and with few
  men … took one of his trumpeters' banners, made a hole in the middle and
  made it his coat of arms. He had hardly dismounted when he was killed by the
  English"]**. In Le Fèvre he arrives as the English reach the second battle.
- Dynter: Brabant left Lens "De mane circa quartam horam"; at mass at Perves
  [Pernes] news came "quod ante meridiem Anglici utique debellarentur"; he was
  then "per duas leucas" from the field; he dismounted under a thorn tree,
  put on his chamberlain's armour and a trumpet banner as tabard, another on a
  lance for a standard, "et venit in primo congressu belli, clamando:
  'Brabant, Brabant'" **[attested: Dynter iii. 299, 301]**; killed, by Dynter's
  account, as a prisoner in the massacre, found far from the fighting with
  wounds only in the head and throat **[attested: Dynter iii. 302]**.
- Livius and Elmham: a duke whose banners had not come took a trumpet banner
  on a long lance **[attested: Livius p. 17; Elmham p. 63]**.

### B17. The main battle follows; Alençon's death; the king in the fight
- The English "vindrent à la seconde bataille qui estoit derrière
  l'avant-garde. Lors se férirent dedens, et le roy d'Angleterre en personne
  avec ses gens d'armes" **[attested: Le Fèvre i. 256]**; the French
  "petitement se deffendirent"; some lords were pulled out by their varlets;
  the English, busy killing and taking prisoners, pursued nobody; "toute
  l'arrière-garde estant encoires à cheval, veant les deux battailles
  premiers avoir le pyeur, se mirent à fuyr, excepté aucuns des chiefz"
  **[attested: Le Fèvre i. 256–257]**.
- Gloucester, wounded, fell with his feet towards the enemy; the king stood
  over him and had him carried back **[attested: Livius p. 20; Elmham
  pp. 67–68; Gesta p. 59]**.
- Eighteen squires under the banner of Croy had sworn to strike the crown
  from Henry's head; one struck off a fleuron with an axe; all were killed
  **[attested: Le Fèvre i. 250]**.
- Alençon: Saint-Denis says he "ductus aviditate pugnandi inter ceteros se
  audacter immersit, relicta acie principali" **[attested: Saint-Denis
  v. 570–572; "led by eagerness to fight, plunged boldly in among the others,
  leaving the main battle"]**. The story that he struck down York, hit the
  king's crown and was killed as he offered to surrender is called a later
  embellishment by Wylie, who notes that Alençon's own squire Cagny records
  nothing of it **[modern: Wylie ii. 164–165]**. Not in the sources read.
- Saint-Denis: the two following battles, leaderless, fled without helping
  **[attested: Saint-Denis v. 564]**.

### B18. The French front broken
- "Et cùm demum post duas vel très horas perforata et contrita erat vis illa
  anterior, et cæteri cogebantur in fugam, inceperunt nostri dispergere
  congeries illas, et separare vivos à mortuis, proponentes eos servare
  mancipia redimendos" **[attested: Gesta p. 55; "and when at last after two
  or three hours that front force had been pierced and crushed, and the rest
  were driven to flight, our men began to pull those heaps apart and separate
  the living from the dead, meaning to keep them as captives for ransom"]**.
- Livius: "ad tres horas" of fighting until the victory seemed certain, then
  "cædi parcitur, Galli capiuntur" **[attested: Livius pp. 19–20]**.

### B19. The baggage raid and the alarm
- Gesta: French marauders had been watching the baggage from all sides,
  meaning to fall on it as soon as the armies met; "in quarum caudam, in quâ
  ex desidiâ clientum regalium erant evectiones regiæ, sic statim, ut
  inceptum est prælium, ceciderunt; thesaurum regium pretiosum, mucronem et
  coronam inter cætera jocalia unà cum totâ supellectili deprædantes"
  **[attested: Gesta p. 50; "on its tail, where through the negligence of the
  royal servants the king's carts were, they fell as soon as the battle had
  begun, plundering the king's precious treasure, a sword and a crown among
  other jewels, with all the furniture"]**. Williams: the seals of the
  Chancery were among the things taken **[modern: Williams p. 51 n.]**.
- Le Fèvre: while the battle lasted, news came to the king "que les François
  les assailloient par derrière et qu'ilz avoient desjà prins ses sommiers et
  aultres bagues; laquelle chose estoit véritable, car ung nommé Robinet de
  Bornoville, Rifflart de Plamasse, Ysembart d'Agincourt, et aucuns hommes
  d'armes à compaignies d'aucuns paisans, environ vj c, allèrent au bagage du
  roy d'Angleterre" while its guards were busy in the battle **[attested: Le
  Fèvre i. 257]**; Monstrelet the same ("Robinet de Bournonville, Riflart de
  Clamace [OCR "damace"], Yzembert d'Azincourt … acompaignez de six cens
  paysans"), and that the two were later imprisoned by John the Fearless
  though they had given the king's captured sword to the Count of Charolais
  **[attested: Monstrelet iii. 109–110]**; Waurin "Robert de Bornouille …
  Rifflart de Plamasse, Yzembart d'Azincourt" **[attested: Waurin en.
  ii. 213]**. **The men of Hesdin** are not named in any account read here
  (Monstrelet's barn of the priory of St George of Hesdin, B8, is a different
  incident).
- Livius and Elmham: Henry found at the village that French plunderers had
  carried off the rest of the baggage and many horses while he fought
  **[attested: Livius p. 21; Elmham p. 69]**.
- Dynter: Clignet de Brabant, after failing against the archers, "processit ad
  castra Anglicorum, omnia ipsorum clinodia, valesias … depredando", and came
  back after the battle "non animo preliandi, sed pocius iterum depredandi"
  **[attested: Dynter iii. 300–301]**.
- Barker (following the Gesta) put the attack at the start of the battle
  **[modern: Barker 2015 p. 311, via Wikipedia]**. See D7.

### B20. The French rearguard threatens; Henry orders the prisoners killed
- Gesta: "clamor factus est, bellum équestre posterius hostium in
  incomparabili et recenti multitudine, stationem et aciem resarciri ad
  veniendum super paucitate et lassitudine nostra. Et captivi, non attenta
  differentia personarum, exceptis ducibus Aurelianensi et Burbonii et
  cæteris aliis illustribus qui erant in acie regiâ, et paucissimis aliis …
  gladiis, ne nobis in ruinam essent in venienti prælio, ceciderunt"
  **[attested: Gesta pp. 55–56; "a cry went up that the enemy's mounted rear
  battle, in incomparable and fresh numbers, was re-forming its line to come
  upon our few and weary men. And the prisoners, without distinction of
  persons, except the dukes of Orléans and Bourbon and other great men who
  were in the king's battle, and very few others, fell by the sword, lest they
  should be our ruin in the coming fight"]**.
- Le Fèvre: a great gathering of the rearguard, "François, Bretons, Gascons
  et Poitevins", with standards, marched in order; "il fut ordonné, de par le
  roy d'Angleterre, que chascun tuast son prisonnier"; the captors would not,
  hoping for ransoms; the king "ordonna ung gentilhomme avec deux cens
  archiers, et lui commanda que tous prisonniers fussent tuez"; "de froit
  sang, toute celle noblesse Françoise furent là tuez" **[attested: Le Fèvre
  i. 258]**; Waurin the same **[attested: Waurin en. ii. 214]**.
- Monstrelet: troubled by the baggage raid and seeing the fled French
  gathering in companies, Henry "fist crier a haulte voix au son de la
  trompete que chascun anglois, sur la hart, occeist ses prisonniers"
  **[attested: Monstrelet iii. 109]**.
- Saint-Denis: a large body at the end of the vanguard drew back a little to
  escape the victors' fury; "credens rex Anglie quod vellent prelium
  restaurare, omnes captivos interfici imperavit, et sibi obtemperatum fuit,
  donec veraciter scivit quod ad fugiendum magis quam ad resistendum prona
  erat" **[attested: Saint-Denis v. 564; "believing they wished to renew the
  battle, the king ordered all the prisoners killed, and was obeyed, until he
  knew for certain that it was more inclined to flee than to resist"]**.
- Livius, Elmham, the Brut, Dynter: a new French battle appeared; fearing to
  fight prisoners and enemies at once, they killed many prisoners, "quanquam
  dites & nobiles" **[attested: Livius p. 20; Elmham p. 68; Brut ii. 379;
  Dynter iii. 302]**.
- Keegan: perhaps relatively few were killed before the reserves fled and the
  order was withdrawn **[modern: Keegan 1976 p. 112, via Wikipedia]**.

### B21. The last French attack: Marle and Fauquembergues
- Monstrelet: "le conte d'Aumarle [Marle in Suppl. fr. 93] et le conte de
  Fauquembergue, les seigneurs de Louvroy et de Chin, meneurs de
  l'arriere-garde, a tout six cens hommes d'armes qu'a grant peine ils avoient
  retenus, alerent ferir tres vaillamment dedens les Anglois. Mais ce riens
  n'y valu. Car tantost furent tous mors ou prins" **[attested: Monstrelet
  iii. 110 and n. 1]**. In Monstrelet this comes after the killing of the
  prisoners.
- Le Fèvre and Waurin: the rallied band, "quant ilz veirent que les Anglois
  estoient prestz de les recevoir et combattre, tout se mirent subit à fuyr";
  most of the horse escaped, many on foot were killed **[attested: Le Fèvre
  i. 258; Waurin en. ii. 214]**.
- Livius and Elmham: Henry sent heralds to the new French host: come to
  battle at once or withdraw, knowing that otherwise all prisoners and all
  taken later would die; they withdrew "moesti pudore maximo" **[attested:
  Livius p. 20; Elmham p. 68]**.
- Gesta: after a little while the enemy, "gustatâ telorum amaritudine, et rege
  nostro appropriante adversùs eos", left the field of blood with carts full
  of food, bolts, lances and bows **[attested: Gesta p. 56]**.

### B22. The end of the fighting
- "Quant le roy d'Angleterre vey et apperchut clèrement qu'il avoit obtenu la
  victoire contre ses adversaires, il remercia Nostre-Seigneur de bon cuer"
  **[attested: Le Fèvre i. 258]**; Livius: "Rex tunc tanta victoria potitus
  maximas Deo gratias agit", and ordered a memorial of Crispin and Crispinian
  at his daily mass for life **[attested: Livius pp. 20–21]**.
- Gesta: "redivimus potiti victoria per greges, aggeres et congeries
  occisorum" **[attested: Gesta p. 56; "victorious, we went back through the
  herds, mounds and heaps of the slain"]**.

### B23. Montjoie and the naming of the battle; the field after the fight
- Monstrelet: while his men stripped the dead, Henry rode round the field with
  some princes, called "le herault du roy de France roy d'armes nommé
  Monjoye" and other heralds, French and English: "Nous n'avons point faict
  ceste occision, ains a esté Dieu tout puissant"; asked to whom the victory
  belonged, Montjoie answered that it was his; asked the name of the castle
  near by, "Azincourt": "cestes dès maintenant et pardurablement sera nommée
  la bataille d'Azincourt" **[attested: Monstrelet iii. 110–111]**. Le Fèvre
  and Waurin have the naming without Montjoie **[attested: Le Fèvre i. 259;
  Waurin en. ii. 215]**.
- Saint-Denis: Henry withdrew a little from the field, called his men
  together, signed for silence and thanked them, telling them to ascribe the
  victory to God **[attested: Saint-Denis v. 568]**.
- Under the dead the archers found prisoners alive, the Duke of Orléans among
  them **[attested: Le Fèvre i. 260; Waurin en. ii. 215]**.
- "il vey que sur le champ il avoit esté bien iiij heures; et aussi veant
  qu'il plouvoit et que le vespre approchoit" **[attested: Le Fèvre i. 259]**;
  Waurin: "more than four hours" guarding the honour of the victory
  **[attested: Waurin en. ii. 215]**. On the readings see `time-of-day.md` §1.

### B24. Back to Maisoncelles at evening
- "se tira en son logis de Maisoncelles; et là archiers ne firent, depuis la
  desconfiture, que deschausser gens mors et désarmer … Iceulx archiers
  portèrent les harnois des mors en leurs logis par chevalées, et aussi
  emportèrent les Anglois mors" **[attested: Le Fèvre i. 259–260]**;
  Monstrelet: "s'en retournerent tous ensemble en la ville de Maisoncelles ou
  ilz avoient logié la nuit devant, et la se logerent, portans avecques eulx
  plusieurs de leurs gens navrez" **[attested: Monstrelet iii. 111]**;
  Livius: "Et cum jam advesperasceret … in eandem villam, in qua priori nocte
  fuerat hospitatus, se recepit" **[attested: Livius p. 21]**; Elmham the same
  **[attested: Elmham p. 69]**. The Gesta: "Cùmque … rex noster post finitum
  prælium pernoctasset in eodem loco … ubi requievit nocte præcedenti"
  **[attested: Gesta pp. 59–60]**.

### B25. The night at Maisoncelles
- The captive princes served the king at supper ("in ipsa coena principes
  capti nobilissimi regi ministrarunt") **[attested: Livius p. 21; Elmham
  p. 69]**.
- In the evening Henry had it cried that no one should carry more armour than
  he needed, "et que encoires n'estoit pas hors des dangiers du roy de
  France"; the bodies of York and Oxford [Suffolk] were boiled to take their
  bones home; the surplus armour put in a house or barn "Là on feist tout
  ardoir" **[attested: Le Fèvre i. 260]**; Waurin adds the English dead to the
  fire **[attested: Waurin en. ii. 215–216]**.
- French wounded "se traynerent par nuit au mieulx qu'ilz peurent jusques à
  ung bois qui estoit assez pres du champ, et la en moururent plusieurs"
  **[attested: Monstrelet iii. 111]**.
- The dead stripped in the night by the English and the peasants **[attested:
  Waurin en. ii. 216]**.

### B26. The march on 26 October past the field
- "L'endemain, qui fut samedi, les Anglois se deslogèrent très matin de
  Maisoncelles, et, à tout leurs prisonniers, de rechief allèrent sur les
  champs et sur le camp où avoit esté la bataille, et ce qu'ilz trouvèrent de
  François encoires en vye les firent prisonniers ou occirent. Le roy
  d'Angleterre s'aresta sur le champ, en regardant les mors … lesquelz
  estoient desjà tout nudz, comme ceulx qui naissent de mère" **[attested: Le
  Fèvre i. 260]**; Monstrelet the same, three parts on foot **[attested:
  Monstrelet iii. 111–112]**.
- Gesta: "in crastino iter arripuit versus Calesiam per aggerem illum
  pietatis et sanguinis ubi cecidit vis Francorum" **[attested: Gesta p. 60;
  "next day he took the road to Calais over that mound of pity and blood
  where the strength of the French fell"]**; Livius: through the middle of the
  field, the bodies stripped and naked, to Guînes **[attested: Livius p. 21]**.
- At a halt Henry sent bread and wine to Orléans, who was fasting
  **[attested: Le Fèvre i. 261]**.

---

## D. Disagreements

1. **Silence or trumpets in the English camp.** The Gesta (eyewitness), Le
   Fèvre (eyewitness), Livius and Elmham: silence by order. Monstrelet and,
   after him, the First English Life: trumpets and music all night. Nicolas
   prefers Le Fèvre as "with more consistency" **[modern: Nicolas p. 107
   n. f]**. **Map:** silence.
2. **Where the English spent the night of 23/24 October.** Monstrelet:
   Bonnières; Waurin: near Blangy, beyond the billet; Williams' route:
   Bouviers-l'Escaillon. Not needed for the map.
3. **Hungerford's wish.** Gesta: on the 24th, when the French came in sight,
   by Sir Walter Hungerford. Livius, Elmham and the First English Life: on the
   25th, by an unnamed man (Kingsford identifies him as Hungerford,
   First English Life p. 53 n.). **Map:** a note at A3.
4. **The parley.** Le Fèvre and Waurin: after Henry's first forward move and
   halt, between the lines; terms on both sides. Livius and Elmham: three
   French lords (de Helly) come to Henry before the advance. Dynter: Henry
   offers Harfleur for passage (Waurin calls this "an invention"). Gesta:
   none. Ruisseauville: arranged in the night, short.
5. **The stakes.** Gesta: planted at the first position. Le Fèvre: each archer
   carries a stake and sets it before him, and they are in place when the
   horse charge. Livius: each man runs forward with his stake. Elmham: the
   stakes left behind in the field. Keegan, Curry, Oman: pulled up and
   replanted after the advance. **Map:** replanted at the forward position.
6. **What began the fight.** Le Fèvre, Monstrelet, Waurin: Erpingham's
   signal, the English advance, then the archers' volley, then the French
   horse. Saint-Denis: the horse sent against archers who had "already begun"
   ("jam emissos"). The Brut: the French came "prikkyng doun" after Henry's
   "avaunt banarer". Wikipedia: the cavalry "charged only after the initial
   volley". All agree that the arrows came first or at once.
7. **The baggage raid: when and by whom.** Gesta (eyewitness in the baggage):
   at the very start of the battle, by French marauders. Le Fèvre, Monstrelet,
   Waurin: during the battle, news reaching Henry late, by Bournonville,
   Rifflart de Plamasse/Clamace and Ysembart d'Azincourt with some 600
   peasants; Monstrelet makes it a cause of the killing of the prisoners.
   Dynter: by Clignet de Brabant's horsemen after their failed charge.
   Barker follows the Gesta (via Wikipedia). **Map:** the raid begins at the
   start of the battle; the alarm reaches Henry before the order to kill the
   prisoners.
8. **Why the prisoners were killed.** Gesta: the cry that the French mounted
   rear battle was re-forming. Le Fèvre, Waurin: a rallied band of the
   rearguard (Bretons, Gascons, Poitevins) marching in order. Monstrelet: the
   baggage raid and the fled French gathering again. Saint-Denis: a French
   group was really drawing back, and Henry mistook it. Livius, Elmham, Brut,
   Dynter: a new French battle. All agree on the fear of a renewed attack.
9. **The rearguard's last attack.** Monstrelet: Marle (Aumale in his text)
   and Fauquembergues with 600 men-at-arms attacked after the killing and
   were all killed or taken. Le Fèvre, Waurin: the band fled when it saw the
   English ready. Livius, Elmham: they withdrew after a herald's ultimatum.
   Saint-Denis: the rear battles fled without fighting.
10. **Who led the French horse.** See B12: Vendôme (plan) and Clignet de
    Brabant with Louis Bourdon (plan and action); Saveuse on the Azincourt
    side (Le Fèvre, Waurin); the lord of Gaule with Clignet and Bourdon, and
    Vendôme with Guichard Dauphin on the wings (Saint-Denis). Numbers: 800
    planned with Clignet, 1,600 with Vendôme (Le Fèvre, Monstrelet); 1,000–
    1,200 for both sides (Le Fèvre in action; Dynter 1,200; Saint-Denis 1,000);
    only 120 (Monstrelet, Waurin) or an OCR-unclear figure (Le Fèvre) came on
    with Clignet, about 300 lances with Saveuse (Le Fèvre, Waurin).
11. **Brabant's arrival.** Le Fèvre, Monstrelet: when the English reached the
    second battle. Dynter: "in primo congressu belli". His death: in the
    fight (Le Fèvre, Monstrelet) or as a prisoner in the massacre (Dynter
    iii. 302).
12. **The length of the fight.** Gesta: two or three hours to break the front.
    Livius: three hours. Saint-Denis: "ultra diei horam dimidiam" (more than
    half an hour, or, in Bellaguet's version, until midday). Ruisseauville
    (via Wylie): not half an hour. Dynter: not long. Le Fèvre: "bien iiij
    heures" on the field (after the fight in Waurin; the battle itself in
    Wylie's reading).
13. **The hour of the opening.** Le Fèvre, Monstrelet, Waurin, the First
    English Life: the French waited until 9–10. Saint-Denis: the charge
    between the 9th and 10th hour (Bellaguet 9–10 a.m.; Le Laboureur
    "about eleven", via Nicolas p. 273). Juvénal: after eight; Gruel: tierce;
    Ruisseauville: ten; Bouvier: about eleven (all via Wylie). Brut: the
    English ready at "prime". Moderns: Ramsay 9–10, Belleval and fr.wikipedia
    10, Nicolas 11. See `time-of-day.md` §8.
14. **Alençon.** Saint-Denis: he left the main battle to plunge into the
    fight. The later story of his duel with Henry and death in surrender is
    rejected by Wylie (ii. 164–165).
15. **Montjoie.** Only Monstrelet has Montjoie and the heralds at the naming;
    Le Fèvre and Waurin have Henry ask "aucuns princes" or "his most
    intimate". Saint-Denis has a speech to his own troops instead.
16. **The moon in the night.** Elmham: the moon lit the air about midnight.
    Wylie: the night was "dark" and "poured with rain", the moonlight of
    modern writers doubtful. Nicolas: "before the moon set" (wrong, see
    `time-of-day.md` §3). The moon rose at 22:41.
17. **The ground.** "recenter cultro et vomere culto" (freshly ploughed,
    Saint-Denis v. 558); "tritico recenter satum" (newly sown with wheat,
    Walsingham ii. 311); "josne bled et vers" (young green corn, for the
    English ground, Le Fèvre i. 244); "terre nouvelle semée" (newly sown,
    Le Fèvre i. 255; Monstrelet iii. 108). These agree: ploughed and lately
    sown. (Details: the topography note.)

## The World at War text and the sources

The site's step reads: "On 25 October, St Crispin's Day, the French
men-at-arms advanced on foot across a narrow, freshly ploughed and
rain-soaked field between two woods. Shot at by archers from both flanks,
they crowded together and were cut down or crushed in the mud when they
reached the English line. Fearing a renewed attack, Henry ordered many of the
prisoners to be killed."

- "St Crispin's Day", 25 October: agreed by all (Gesta p. 49; Monstrelet
  iii. 103; Livius pp. 20–21; Brut ii. 379; Dynter iii. 302).
- "advanced on foot": the vanguard and main battle were dismounted (Gesta
  p. 49 "acies pedestris"; Le Fèvre i. 254); the site leaves out the mounted
  wings that charged first (B12) and the mounted rearguard. Not wrong, but
  incomplete.
- "narrow … between two woods": "entre deux petis bois, l'un serant à
  Agincourt et l'autre à Tramecourt. La place estoit estroicte" (Le Fèvre
  i. 252). Agreed.
- "freshly ploughed and rain-soaked": Saint-Denis v. 558 (freshly ploughed,
  flooded by rain); Walsingham and Le Fèvre say newly sown with wheat, which
  is compatible (D17). Agreed.
- "Shot at by archers from both flanks": Gesta p. 53 ("per latera"); Le Fèvre
  i. 253 (archers in two wings). Agreed. Monstrelet's hidden archers at
  Tramecourt are denied by Le Fèvre and Waurin.
- "crowded together and were cut down or crushed in the mud when they reached
  the English line": Gesta pp. 53–55; Le Fèvre i. 254–256; Saint-Denis
  v. 562. Agreed. The Gesta also has them first push the English back a
  lance's length (B14).
- "Fearing a renewed attack, Henry ordered many of the prisoners to be
  killed": agreed by every source (B20). "Many" is a fair middle: the Gesta
  says all but the dukes and a few great men, Le Fèvre "toute celle noblesse",
  Livius "plurimos", Saint-Denis all until he saw the French fleeing, Keegan
  relatively few. Monstrelet adds the baggage raid as a cause; Saint-Denis
  says the threat was a misreading. The site's sentence needs no change.

## What could not be fetched

- **Gesta Henrici Quinti, ed. Taylor & Roskell (1975)**: not open; the
  Williams 1850 Latin was used, without the modern apparatus.
- **Anne Curry**, *The Battle of Agincourt: Sources and Interpretations*
  (2000), *Agincourt: A New History* (2005), *1415 Agincourt* (2015);
  **Juliet Barker**, *Agincourt* (2005/2006/2015); **John Keegan**, *The Face
  of Battle* (1976); **A. H. Burne**, *The Agincourt War* (1956); **C. J.
  Rogers**; **J. Sumption**, *Cursed Kings* (vol. 4); **I. Mortimer**,
  *1415*: none open. What is said of them comes only through English and
  French Wikipedia's citations, as marked; no modern hour-by-hour timetable
  (Burne's or Curry's) could be checked.
- **Chronique de Ruisseauville**, **Juvénal des Ursins**, **Gilles le
  Bouvier**, **Chronique des Cordeliers**, **Guillaume Gruel**, **Pierre de
  Fenin**, the **Kirkstall chronicle**, **Lydgate / "Harflet"**: not fetched;
  their time words come from Wylie's footnotes (and Belleval's for
  Ruisseauville), marked second-hand.
- **Le Laboureur's** French translation of Saint-Denis: only through Nicolas'
  English (p. 273).
- **Monstrelet in Johnes' English** was fetched (`monstrelet-johnes-1853-v1.txt`)
  but not quoted; the French of Douët-d'Arcq was used throughout.
- Le Fèvre's figure for Clignet's band (i. 255) is unreadable in the OCR
  ("viij'''"); Monstrelet and Waurin give six score.
- No source read gives an hour for the crossing at Blangy, the parley,
  Erpingham's signal, the contact, Brabant's arrival, the baggage raid or the
  killing of the prisoners; their clock times in `time-of-day.md` are fitted.
