// The units and people of battle.yaml and their tracks through Friday 25
// October 1415 (Julian), from notes/forces.md § 4 (who, how many, how wide),
// notes/people.md (who stood with whom, and what befell them),
// notes/chronology.md (the order of the day, B1-B25) and notes/time-of-day.md
// § 8 (the clock, local mean time). Where a unit stood between the moments
// the sources tell is a sketch; so are most of the day's positions, which
// follow the lines of notes/topography.md § 8.
//
// Every place is in metres east (x) and north (y) of the middle of the English
// line after its advance (topography.md 8, english-line-advanced, [2.1430,
// 50.4590]). The English face north (0°), the French south (180°): so the
// English right and the French left are both on the east, Tramecourt, side.
// Units are named by the side of the field they stood on, not left and right.
//
// Run by tools/research/assemble.mjs; built and printed with
// tools/research/tracks.mjs.
import { tracks } from '../tools/research/tracks.mjs';
import { kx, ky } from './dem.mjs';

const T = tracks({ origin: [2.1430, 50.4590], kx, ky, day: '1415-10-25' });
const { U, P, unit, where, ev } = T;
const N = 0, S = 180;
/** Adds points to a unit already made (they are sorted by the printer's order check, so keep them in time order). */
const more = (id, ...pts) => unit(id).pts.push(...pts);

// ---- The lines (topography.md 8; gap widths between the woods of 1415 from places.json).
const Y1 = -390;     // the English line at dawn, 280 m north of Maisoncelle's closes (gap about -390 … +640)
const Y2 = 0;        // the English line after the advance of about 400 yards (Oman), the narrowest part (gap -375 … +311)
const YV = 315;      // the French vanguard, between the two little woods (gap -600 … +225)
const YM = 667;      // the French main battle (an estimate: 350 m behind)
const YR = 1250;     // the French rearguard, mounted, where the field opens toward Ruisseauville (an estimate)
const YM2 = 195;     // where the English met the main battle beyond the heaps (Le Fèvre i. 256: they "came to the second battle"; place a sketch)

// ======================= The English =======================
// Camp in Maisoncelle's closes (A5; Gesta p. 48), out before sunrise (B4, 06:30), formed by "prime" (07:00);
// the advance at Erpingham's signal (B9-B10, 09:35-09:50), stakes set again; the fight; back to Maisoncelle
// at evening (B24, 16:20). forces.md § 4: one line of three battles of men-at-arms about four deep, the
// archers in two wings thrown slightly forward and two wedges where the battles meet.
const ENG = [
  // id, name, short, men, commander, camp [x, y, fr, dp], first line [x, y, fr, dp], advanced [x, y, fr, dp], beyond the heaps [x, y, fr, dp], note
  ['en-archers-azincourt', 'Archers of the left wing (Azincourt side)', 'Archers', 2500, null, [-20, -850, 120, 50], [-230, Y1 + 18, 290, 13], [-310, Y2 + 20, 150, 25], [-236, YM2 + 22, 50, 60],
    'The archers of the left wing, set "au froncq devant, en deux elles" by Erpingham (Le Fèvre i. 253), each with a stake sharpened at both ends (Gesta p. 42); slightly forward of the men-at-arms (Oman). Half of about 7,000 archers less the wedges (forces.md 1, 4).'],
  ['en-camoys', "Lord Camoys' battle: the rearguard, the English left", 'Camoys', 450, 'camoys', [110, -880, 80, 40], [-25, Y1, 100, 6], [-180, Y2, 100, 6], [-150, YM2, 100, 6],
    '"Aciem posteriorem cui praeerat dominus de Camoys pro ala a sinistris" (the rearguard under Lord Camoys as the left wing: Gesta p. 50). Men-at-arms four deep (Livius; Elmham); their number per battle is not known (forces.md 4).'],
  ['en-wedge-azincourt', 'Archers between Camoys and the king (a wedge)', 'Wedge', 1000, null, [200, -830, 60, 40], [30, Y1 + 20, 60, 30], [-125, Y2 + 21, 60, 30], null,
    'The Gesta\'s "cuneos sagittariorum" set among the battles (p. 50): here one where Camoys\' battle meets the king\'s, projecting in front (Ramsay; Oman).'],
  ['en-king', "The king's battle, in the centre", "King's battle", 600, 'henry', [300, -880, 80, 40], [102, Y1, 135, 6], [-52, Y2, 135, 6], [-25, YM2, 135, 6],
    'The king\'s battle under five banners: the Trinity, Our Lady, St George, St Edward and the royal arms (Le Fèvre i. 245); with Gloucester and the household (forces.md 2).'],
  ['en-wedge-tramecourt', 'Archers between the king and York (a wedge)', 'Wedge', 1000, null, [400, -830, 60, 40], [175, Y1 + 20, 60, 30], [20, Y2 + 21, 60, 30], null,
    'The other wedge of archers, where the king\'s battle meets York\'s (Gesta p. 50; forces.md 4).'],
  ['en-york', "The Duke of York's battle: the vanguard, the English right", 'York', 450, 'york', [480, -880, 80, 40], [230, Y1, 100, 6], [75, Y2, 100, 6], [100, YM2, 100, 6],
    '"Aciem suam anteriorem cui praeerat dux Eboraci pro ala a dextris" (the vanguard under the Duke of York as the right wing: Gesta p. 50); York had asked for it (Brut).'],
  ['en-archers-tramecourt', 'Archers of the right wing (Tramecourt side)', 'Archers', 2500, null, [600, -820, 120, 50], [440, Y1 + 18, 300, 13], [205, Y2 + 20, 150, 25], [186, YM2 + 22, 50, 60],
    'The archers of the right wing, toward Tramecourt (Le Fèvre i. 253; forces.md 4).'],
];
const at = (p) => [p[0], p[1]];
for (const [id, name, short, men, cmd, camp, l1, l2, l3, note] of ENG) {
  const archers = id.includes('archers'), wedge = id.includes('wedge');
  const pts = [
    ['05:30', at(camp), N, camp[2], camp[3], 'formed', `${note} The night in Maisoncelle's gardens and orchards, in the rain (Gesta p. 48; A5-A6).`],
    ['06:30', at(camp), N, camp[2], camp[3], 'moving', 'Out of the lodgings without trumpets, onto the field (Le Fèvre i. 244; B4).'],
    ['06:52', [l1[0], l1[1] - 30], N, l1[2], l1[3], 'moving'],
    ['07:00', at(l1), N, l1[2], l1[3], 'formed', archers || wedge ? 'In line, the stakes planted before them "propter irruptionem equitum" (against a charge of horse: Gesta p. 50; B4).' : 'In line by "prime" (Brut ii. 378; B4).'],
    ['09:40', at(l1), N, l1[2], l1[3], 'moving', 'Forward at Erpingham\'s signal with a great cry, steadily, in order (Le Fèvre i. 253; B10).'],
    ['09:44', [(l1[0] + l2[0]) / 2, (l1[1] + l2[1]) / 2], N, (l1[2] + l2[2]) / 2, (l1[3] + l2[3]) / 2, 'formed', 'A halt to take breath, and another cry (Le Fèvre i. 253).'],
    ['09:45', [(l1[0] + l2[0]) / 2, (l1[1] + l2[1]) / 2], N, (l1[2] + l2[2]) / 2, (l1[3] + l2[3]) / 2, 'moving'],
    ['09:49', at(l2), N, l2[2], l2[3], 'formed', archers || wedge ? 'Within long bowshot, the stakes driven in again (Le Fèvre i. 255, inferred; Curry, Keegan, Oman; B10).' : 'Within long bowshot of the French (B10).'],
  ];
  if (archers || wedge) pts.push(['09:50', at(l2), N, l2[2], l2[3], 'engaged', 'The first volley, "à la volée", from as far as the bows would carry (Le Fèvre i. 253-254; B11).']);
  U(id, 'eng', name, short, 'infantry', archers ? 'regiment' : 'battalion', men, cmd, pts);
}
// Pushed back almost a lance's length at the first shock, then the lost ground regained (Gesta p. 53; B14-B15).
for (const id of ['en-camoys', 'en-king', 'en-york']) {
  const l2 = ENG.find((e) => e[0] === id)[7];
  more(id,
    ['10:10', [l2[0], Y2], N, l2[2], l2[3], 'engaged', 'The French come on in three columns at the three banners; at the first meeting of lances the English are driven back almost a lance\'s length (Gesta p. 53; B14).'],
    ['10:13', [l2[0], Y2 - 4], N, null, null, 'engaged'],
    ['10:20', [l2[0], Y2], N, null, null, 'engaged', 'The lost ground won back; the heaps of dead grow higher than a man at the three banners (Gesta pp. 53-55; B15).']);
}
// The archers leave their stakes for the flanks of the columns with axes, swords and mallets (B15).
more('en-archers-azincourt',
  ['10:15', [-310, Y2 + 20], N, 150, 25, 'engaged'],
  ['10:16', [-310, Y2 + 20], 90, 50, 60, 'engaged'],
  ['10:22', [-268, Y2 + 20], 90, 50, 60, 'engaged', 'Out from the stakes, bows thrown down, into the flank of the column with swords, axes and mallets (Le Fèvre i. 256; Monstrelet iii. 108; B15).']);
more('en-archers-tramecourt',
  ['10:15', [205, Y2 + 20], N, 150, 25, 'engaged'],
  ['10:16', [205, Y2 + 20], 270, 50, 60, 'engaged'],
  ['10:22', [163, Y2 + 20], 270, 50, 60, 'engaged', 'Out from the stakes into the flank of the column (Le Fèvre i. 256; B15).']);
// On over the heaps to the main battle (B17), which comes up to meet them.
for (const [id, , , , , , , l2, l3] of ENG) {
  if (!l3) continue;
  const f = id.includes('archers') ? (id.includes('azincourt') ? 90 : 270) : N;
  const from = id.includes('archers') ? [id.includes('azincourt') ? -268 : 163, Y2 + 20] : [l2[0], Y2];
  // The archers turn to face the way they go, and back onto the flank when there.
  if (f !== N) more(id, ['11:00', from, f, null, null, 'engaged'], ['11:01', from, N, null, null, 'engaged'], ['11:10', at(l3), N, l3[2], l3[3], 'engaged']);
  more(id,
    ...(f !== N ? [] : [['11:00', from, f, null, null, 'engaged']]),
    [f !== N ? '11:12' : '11:10', at(l3), f, l3[2], l3[3], 'engaged', id === 'en-king' ? 'Over the heaps against the second battle, the king fighting in person (Le Fèvre i. 256; B17).' : 'Over the heaps to the second battle (Le Fèvre i. 256; B17).'],
    ['12:05', at(l3), f, null, null, 'engaged'],
    ['12:10', at(l3), f, null, null, 'formed', 'Taking prisoners when the alarm comes from the rear (B19).'],
    ['12:24', at(l3), f, null, null, 'formed'],
    ['12:26', at(l3), f, null, null, 'engaged', 'Marle and Fauquembergue\'s last charge (Monstrelet iii. 110; B21).'],
    ['12:40', at(l3), f, null, null, 'formed', 'The fighting over: the field held (B22).'],
    ['16:10', at(l3), f, null, null, 'formed', 'Stripping the dead and gathering armour since the fight; as it rains and evening comes on, back to Maisoncelle (Le Fèvre i. 259-260; B23-B24).']);
}
for (const id of ['en-wedge-azincourt', 'en-wedge-tramecourt']) {
  const l2 = ENG.find((e) => e[0] === id)[7];
  more(id,
    ['11:10', at(l2), N, null, null, 'formed', 'At the heaps: pulling them apart, the living from the dead, to keep them for ransom (Gesta p. 55; B18; the place a sketch).'],
    ['16:10', at(l2), N, null, null, 'formed']);
}
// Back to Maisoncelle for the night (B24-B25).
for (const [id, , , , , camp] of ENG) {
  const last = unit(id).pts.filter((p) => T.minutes(p[0]) <= T.minutes('16:10')).sort((p, q) => T.minutes(p[0]) - T.minutes(q[0])).at(-1);
  more(id, ['16:12', last[1], S, null, null, 'moving'],
    ['16:40', at(camp), S, camp[2], camp[3], 'formed', 'Back in the lodgings of the night before (Monstrelet iii. 111; Livius p. 21; B24).'],
    ['16:42', at(camp), N, camp[2], camp[3], 'formed']);
}
// The killing of the prisoners: a gentleman with 200 archers (Le Fèvre i. 258; B20).
unit('en-wedge-azincourt').pts.push(['12:12', [-125, Y2 + 21], N, 60, 30, 'formed', null, 800], ['12:46', [-125, Y2 + 21], N, 60, 30, 'formed', null, 1000]);
unit('en-wedge-azincourt').pts.sort((a, b) => T.minutes(a[0]) - T.minutes(b[0]));
U('en-prisoner-guard', 'eng', 'A gentleman with 200 archers, sent to kill the prisoners', 'Guard', 'infantry', 'company', 200, null, [
  ['12:12', [-110, -40], 160, 50, 10, 'moving', '"Ordonna ung gentilhomme avec deux cens archiers, et lui commanda que tous prisonniers fussent tuez" (Le Fèvre i. 258; B20): their captors would not, for the ransoms.'],
  ['12:16', [-50, -170], N, 60, 10, 'engaged', 'The prisoners killed "de froit sang" (Le Fèvre i. 258), all but Orléans, Bourbon and a few great lords (Gesta pp. 55-56).'],
  ['12:38', [-50, -170], N, 60, 10, 'engaged', 'Stopped when the king saw that the French were fleeing rather than coming on (Saint-Denis v. 564; B22).'],
  ['12:40', [-50, -170], N, 60, 10, 'formed'],
  ['12:46', [-115, 0], 20, 50, 10, 'gone'],
]);
U('en-baggage', 'eng', 'The baggage, horses, pages and sick at Maisoncelle', 'Baggage', 'baggage', 'company', 30, null, [
  ['05:30', [156, -701], N, 150, 100, 'formed', 'Left in the village "ung gentilhomme, à tout x lances et xx archiers" with the pages and the sick (Le Fèvre i. 244); the horses too (Livius p. 16). The Gesta\'s chaplain sat on a horse among the baggage.'],
  ['10:26', [156, -701], N, null, null, 'formed'],
  ['10:28', [156, -701], N, null, null, 'engaged', 'Fallen on "as soon as the battle had begun" (Gesta p. 50): the king\'s treasure, a sword and a crown, the Chancery seals, the sumpters (B19).'],
  ['11:12', [156, -701], N, null, null, 'formed', null, 20],
]);

// ======================= The French =======================
// The night on the field between Azincourt and Tramecourt (Le Fèvre i. 246) and in the villages; drawn up at
// first light in three battles with horse on the wings (B3; Gesta p. 49; Le Fèvre i. 247-248). The vanguard and
// its wings on foot, the main battle on foot behind, the rearguard mounted (forces.md 3-4: Berry herald's banners).
/** The morning of a French unit: on the field in the night's bivouac to the north, formed by 06:40. */
const morning = (camp, fr0, dp0, place, f, fr, dp, note) => [
  ['05:30', camp, S, fr0, dp0, 'formed', note],
  ['06:00', camp, S, fr0, dp0, 'moving', 'At the rising of dawn into battle order (Gesta p. 49 "surgente aurora"; B3).'],
  ['06:40', place, f, fr, dp, 'formed'],
];
const FR = {
  'fr-horse-azincourt': [-525, YV - 20, 120, 9], 'fr-wing-azincourt': [-432, YV, 45, 18], 'fr-van-azincourt': [-377, YV, 45, 18],
  'fr-van-centre': [-232, YV, 225, 18], 'fr-van-tramecourt': [-65, YV, 90, 18], 'fr-wing-tramecourt': [12, YV, 45, 18],
  'fr-horse-tramecourt': [170, YV - 20, 60, 9], 'fr-trait-azincourt': [-385, YV + 37, 150, 15], 'fr-trait-tramecourt': [45, YV + 37, 150, 15],
};
const fp = (id) => [FR[id][0], FR[id][1]];
const campOf = (id, k = 0) => [FR[id][0] * 0.8 - 120, 900 + k * 40];
// Columns at the three banners (Gesta p. 53): against Camoys, the king and York.
const COL = { 'fr-van-azincourt': [-195, 80, 20], 'fr-van-centre': [-52, 90, 45], 'fr-van-tramecourt': [90, 80, 30] };
const colY = (id) => Y2 + 3 + COL[id][2] / 2 + 2;

// ---- The mounted wings (B12-B13).
U('fr-horse-azincourt', 'fra', 'Horse on the Azincourt side (Guillaume de Saveuse)', 'Saveuse', 'cavalry', 'battalion', 300, 'saveuse', [
  ...morning(campOf('fr-horse-azincourt'), 100, 20, fp('fr-horse-azincourt'), S, 120, 9, 'Part of the mounted force "pour rompre le traict des Anglois" (to break the English archers: Le Fèvre i. 248): on the Azincourt side Guillaume de Saveuse "et bien iij c lances" (Le Fèvre i. 255; Waurin ii. 212).'),
  ['09:51', fp('fr-horse-azincourt'), S, 120, 9, 'moving', 'The charge on the archers (Le Fèvre i. 255; Saint-Denis v. 560 "inter horam diei nonam et decimam"; B12).'],
  ['09:53', [-300, Y2 + 52], 160, 120, 9, 'engaged', 'Into the stakes, loosened by the soft ground: Saveuse and two others, whose horses fall among them, are killed by the archers (Le Fèvre i. 255; Waurin ii. 212).', 280],
  ['09:54', [-300, Y2 + 60], 340, 120, 9, 'routed', 'The rest turn back "pour la force et doubte du traict" (Le Fèvre i. 255).'],
  ['09:58', [-380, YV + 10], 340, 60, 30, 'routed', 'Back through the vanguard, which they break open in several places and push onto the newly sown ground: their wounded horses cannot be held (Le Fèvre i. 255-256; B13).'],
  ['10:06', [-520, 900], 340, 60, 30, 'gone'],
]);
U('fr-horse-tramecourt', 'fra', 'Horse on the Tramecourt side (Clignet de Bréban, Louis Bourdon)', 'Clignet', 'cavalry', 'company', 120, 'clignet', [
  ...morning(campOf('fr-horse-tramecourt'), 60, 20, fp('fr-horse-tramecourt'), S, 60, 9, 'Clignet de Bréban, who "had the charge of the undertaking on the Tramecourt side", and Louis Bourdon: of the 800 picked horse meant for both wings only "six score" come on (Waurin ii. 212; Monstrelet iii. 107; forces.md 3).'),
  ['09:51', fp('fr-horse-tramecourt'), S, 60, 9, 'moving', 'The charge on the archers of the Tramecourt side (B12).'],
  ['09:53', [215, Y2 + 52], 200, 60, 9, 'engaged', 'Met by the arrows "in pluviis sagittarum" (Gesta p. 52); a very few ride between the archers and the wood.'],
  ['09:54', [215, Y2 + 60], 10, 60, 9, 'routed', 'They abandon their leader and flee back "as if to escape lightning and storms" (Saint-Denis v. 560).'],
  ['09:58', [60, YV + 10], 340, 30, 30, 'routed', 'Back through the vanguard (Le Fèvre i. 255-256; B13).'],
  ['10:06', [-100, 950], 340, 30, 30, 'gone'],
]);

// ---- The vanguard on foot and its wings (B14-B15).
const vanguard = (id, name, short, men, cmd, k, note, crush) => {
  const [cx, cf, cd] = COL[id], y = colY(id);
  U(id, 'fra', name, short, 'infantry', men >= 1000 ? 'regiment' : 'battalion', men, cmd, [
    ...morning(campOf(id, k), FR[id][2], 30, fp(id), S, FR[id][2], FR[id][3], note),
    ['09:50', fp(id), S, null, null, 'engaged', 'Under the first volley: bascinets on, heads bowed "afin que le trait n\'entrast en leurs visieres" (Monstrelet iii. 107; B11).'],
    ['09:56', fp(id), S, null, null, 'engaged', 'Forward on foot through the mud, so crowded they cannot lift their arms, many wounded by the arrows before they close (Le Fèvre i. 254-255; Saint-Denis v. 562; B13-B14).'],
    ['10:03', [(fp(id)[0] + cx) / 2, (YV + y) / 2], S, (FR[id][2] + cf) / 2, (FR[id][3] + cd) / 2, 'engaged'],
    ['10:10', [cx, y], S, cf, cd, 'engaged', 'Divided into three columns at the three banners: "invadentes bellum nostrum in tribus locis ubi erant vexilla" (Gesta p. 53; B14).'],
    ['10:13', [cx, y - 4], S, null, null, 'engaged'],
    ['10:20', [cx, y], S, null, null, 'engaged', 'The pressure of the mass behind: "vivi super mortuos caderent", the living fall on the dead (Gesta p. 55; B15).'],
    ...crush,
  ]);
  unit(id).pts.sort((p, q) => T.minutes(p[0]) - T.minutes(q[0]));
};
vanguard('fr-van-centre', "Vanguard, centre: the Constable's and the Marshal's banners", 'Vanguard', 3000, 'albret', 1,
  'The Constable Charles d\'Albret and Marshal Boucicaut with 3,000 men-at-arms (the Berry herald, via Nicolas p. 266), with the Count of Eu, the Admiral, the master of the crossbowmen and the Oriflamme (Le Fèvre i. 248). About sixteen ranks deep (Rogers; forces.md 4).',
  [['10:40', [-52, colY('fr-van-centre')], S, null, null, 'engaged', null, 1800], ['11:10', [-52, colY('fr-van-centre')], S, null, null, 'destroyed', 'Destroyed in heaps at the king\'s banner; nobody had time to take prisoners (Gesta p. 55; Livius "Capitur nullus, Cæduntur multi").', 700]]);
vanguard('fr-van-azincourt', "Vanguard, Azincourt side: the Duke of Orléans' banner", 'Orléans', 600, 'orleans', 0,
  'The Duke of Orléans\' 600, led for him by the Sire de Gaules (the Berry herald). Which side of the vanguard it stood on is not known: put by Richemont\'s wing because the two were dug out of the same heaps (forces.md 4, inferred).',
  [['10:16', [-195, colY('fr-van-azincourt')], S, null, null, 'engaged', 'Richemont\'s wing, shot at from the stakes, crowds in on the column (Saint-Denis v. 562; inferred).', 1100], ['10:40', [-195, colY('fr-van-azincourt')], S, null, null, 'engaged', null, 700], ['11:05', [-195, colY('fr-van-azincourt')], S, null, null, 'destroyed', 'Destroyed at Camoys\' banner (Gesta p. 55).', 300]]);
vanguard('fr-van-tramecourt', "Vanguard, Tramecourt side: the Duke of Bourbon's banner", 'Bourbon', 1200, 'bourbon', 2,
  'The Duke of Bourbon\'s 1,200 (the Berry herald). Its side is not known (forces.md 4, inferred).',
  [['10:16', [90, colY('fr-van-tramecourt')], S, null, null, 'engaged', 'Vendôme\'s wing crowds in on the column (inferred).', 1700], ['10:40', [90, colY('fr-van-tramecourt')], S, null, null, 'engaged', null, 1100], ['11:05', [90, colY('fr-van-tramecourt')], S, null, null, 'destroyed', 'Destroyed at York\'s banner (Gesta p. 55).', 400]]);
// The wings on foot (the Berry herald: 600 each; Monstrelet and Le Fèvre give Vendôme 1,600): driven back by the archers (Saint-Denis v. 562) and pushed in on the columns.
for (const [id, name, short, cmd, k, tx, joinX, note] of [
  ['fr-wing-azincourt', 'Wing on the Azincourt side (Richemont), on foot', 'Richemont', 'richemont', 0, -330, -195, 'The right wing, 600 men-at-arms under Arthur de Richemont (the Berry herald, via Nicolas p. 266).'],
  ['fr-wing-tramecourt', 'Wing on the Tramecourt side (Vendôme), on foot', 'Vendôme', 'vendome', 3, 215, 90, 'The left wing, 600 men-at-arms under the Count of Vendôme (the Berry herald); Monstrelet and Le Fèvre give him 1,600 (forces.md 3).'],
]) U(id, 'fra', name, short, 'infantry', 'battalion', 600, cmd, [
  ...morning(campOf(id, k), 45, 30, fp(id), S, 45, 18, note),
  ['09:50', fp(id), S, null, null, 'engaged'],
  ['09:56', fp(id), S, null, null, 'engaged', 'Forward against the archers (Saint-Denis v. 562; B14).'],
  ['10:06', [tx, Y2 + 85], S, 45, 18, 'engaged', '"Sagittariorum ictibus" driven back with some loss (Saint-Denis v. 562).'],
  ['10:07', [tx, Y2 + 85], null, 45, 18, 'routed'],
  ['10:12', [(tx + joinX) / 2, Y2 + 65], null, 45, 18, 'routed', 'Shying from the arrows into the column beside them (inferred).'],
  ['10:16', [joinX, Y2 + 45], S, 45, 18, 'gone'],
]);
// The archers and crossbowmen, placed behind and on the flanks: one hasty volley, then of no use (Gesta p. 52).
for (const [id, name, k] of [['fr-trait-azincourt', 'Archers and crossbowmen behind the Azincourt side', 0], ['fr-trait-tramecourt', 'Archers and crossbowmen behind the Tramecourt side', 2]]) U(id, 'fra', name, 'Crossbows', 'infantry', 'regiment', 2250, 'rambures', [
  ...morning([campOf(id, k)[0], 1050], 150, 15, fp(id), S, 150, 15, 'Placed "de post dorsum armatorum et ex lateribus" (behind the men-at-arms and on the flanks: Gesta p. 52): the men-at-arms would not let them stand in front, the place being so narrow (Le Fèvre i. 253). About 4,500 in all (Curry, Rogers, Mortimer; forces.md 1).'),
  ['09:51', fp(id), S, null, null, 'engaged', 'One first, hasty volley that hurts very few (Gesta p. 52; B11).'],
  ['09:54', fp(id), S, null, null, 'formed'],
  ['09:58', [fp(id)[0], YV + 60], S, null, null, 'formed', 'Back before the bows (Gesta p. 52).'],
  ['10:30', [fp(id)[0], YV + 60], S, null, null, 'formed'],
  ['10:32', [fp(id)[0], YV + 60], null, null, null, 'moving'],
  ['10:50', [fp(id)[0] - 150, 1050], 340, null, null, 'routed', 'Off with the rear; they took no further part (Gesta p. 52; forces.md 3).'],
  ['11:00', [fp(id)[0] - 200, 1250], 340, null, null, 'gone'],
]);

// ---- The main battle (B17).
U('fr-main', 'fra', 'Main battle (Alençon, Bar, Nevers), on foot', 'Main battle', 'infantry', 'regiment', 3000, 'alencon', [
  ...morning([-260, 1150], 200, 30, [-213, YM], S, 260, 15, 'The main battle "derrière l\'avant-garde" under the dukes of Bar and Alençon, the Count of Nevers and Vaudémont (Le Fèvre i. 248); about 3,000 men-at-arms (Curry, Rogers, Sumption, Mortimer; forces.md 3).'),
  ['10:55', [-213, YM], S, null, null, 'moving', 'Up to meet the English coming over the heaps (Le Fèvre i. 256; B17).'],
  ['11:08', [-25, YM2 + 12], S, 300, 15, 'engaged', 'They "petitement se deffendirent" (Le Fèvre i. 256): leaderless, many pulled out of the fight by their varlets.'],
  ['11:40', [-25, YM2 + 12], S, null, null, 'engaged', 'Alençon, "led by eagerness to fight", has left the main battle for the thick of it (Saint-Denis v. 570-572).', 2400],
  ['12:00', [-25, YM2 + 12], null, null, null, 'routed', 'Broken; the rest in flight (Gesta p. 55; B18).', 1800],
  ['12:20', [-330, 1450], 340, 200, 40, 'routed'],
  ['12:24', [-360, 1550], 340, 200, 40, 'gone'],
]);
// ---- The Duke of Brabant, late, from Lens by Pernes (B16).
U('fr-brabant', 'fra', 'The Duke of Brabant and a few of his household', 'Brabant', 'cavalry', 'company', 15, 'brabant', [
  ['10:15', [2100, 900], 250, 15, 10, 'moving', 'Antoine of Brabant rode from Lens at four in the morning, heard mass at Pernes and came on "moult hastivement et à peu de compaignie", his banners left behind (Dynter iii. 299; Le Fèvre i. 256).'],
  ['10:36', [600, 520], 250, 15, 10, 'moving'],
  ['10:41', [190, 560], 200, 15, 10, 'moving'],
  ['10:43', [160, 420], 200, 15, 6, 'formed', 'He dismounts under a thorn tree, puts on his chamberlain\'s armour and a trumpet banner with a hole cut in it for a coat of arms (Le Fèvre i. 256; Dynter iii. 301).'],
  ['10:44', [160, 420], 200, 15, 6, 'moving'],
  ['10:48', [100, 60], S, 15, 6, 'engaged', 'Into the fight crying "Brabant, Brabant!" (Dynter iii. 301).'],
  ['10:50', [100, 60], S, 15, 6, 'destroyed', '"Jà si tost n\'y fut descendus que tantost et incontinent par les Anglois fut mis à mort" (Le Fèvre i. 256); Dynter has him taken and killed later among the prisoners.'],
]);
// ---- The mounted rearguard (B17, B20-B21).
U('fr-rear', 'fra', 'Rearguard, mounted (Marle, Dammartin, Fauquembergues)', 'Rearguard', 'cavalry', 'brigade', 5000, 'marle', [
  ...morning([-460, 1450], 400, 40, [-460, YR], S, 500, 36, 'The rearguard under the counts of Marle, Dammartin and Fauquembergues (Monstrelet iii. 104), all mounted (Gesta p. 49): the extra men, mostly armed varlets, about 5,000 (inferred; forces.md 1).'),
  ['11:30', [-460, YR], S, null, null, 'formed'],
  ['11:50', [-460, YR], null, null, null, 'routed', '"Toute l\'arrière-garde estant encoires à cheval, veant les deux battailles premiers avoir le pyeur, se mirent à fuyr, excepté aucuns des chiefz" (Le Fèvre i. 256-257; B17).', 4400],
  ['12:15', [-560, 2700], 340, 300, 60, 'gone'],
]);
// The rearguard, mounted and close by, forms later than the battles on foot.
unit('fr-rear').pts.find((p) => p[0] === '06:00')[0] = '06:20';
U('fr-rear-charge', 'fra', 'Marle and Fauquembergues with the men they held back', 'Marle', 'cavalry', 'battalion', 600, 'marle', [
  ['11:50', [-460, YR - 40], S, 150, 12, 'formed', '"Six cens hommes d\'armes qu\'à grant peine ils avoient retenus" (600 men-at-arms whom they had held back with great difficulty: Monstrelet iii. 110).'],
  ['11:52', [-460, YR - 40], S, 150, 12, 'moving'],
  ['12:10', [-150, 620], S, 150, 12, 'formed', 'A great gathering of the rearguard, "François, Bretons, Gascons et Poitevins", with standards, marching in order (Le Fèvre i. 258; B20); the cry that the rear battle is re-forming (Gesta p. 55).'],
  ['12:21', [-150, 620], S, 150, 12, 'moving', 'In Monstrelet, after the killing of the prisoners, they charge (B21); in Le Fèvre and Waurin the band flees when it sees the English ready.'],
  ['12:26', [-25, YM2 + 12], S, 150, 12, 'engaged', '"Alerent ferir tres vaillamment dedens les Anglois. Mais ce riens n\'y valu" (Monstrelet iii. 110).'],
  ['12:34', [-25, YM2 + 12], S, 150, 12, 'destroyed', '"Tantost furent tous mors ou prins" (soon all were dead or taken: Monstrelet iii. 110).', 100],
]);
// ---- The raid on the English baggage (B19): out of Azincourt and down the lane in le Morival.
U('fr-raid', 'fra', "Raiders on the English baggage (Ysembart d'Azincourt, Robinet de Bournonville)", 'Raiders', 'infantry', 'battalion', 620, 'isambart', [
  ['09:56', [-760, 240], 150, 60, 30, 'formed', 'Robinet de Bournonville, Rifflart de Plamasse, Ysembart d\'Azincourt "et aucuns hommes d\'armes à compaignies d\'aucuns paisans, environ vj c" (Le Fèvre i. 257; Monstrelet iii. 109): men of the country, gathered at Azincourt.'],
  ['09:58', [-760, 240], 150, 60, 30, 'moving', 'Off as soon as the armies meet, while the guards are busy (Gesta p. 50; Le Fèvre i. 257).'],
  ['10:03', [-617, 50], 150, 25, 60, 'moving'],
  ['10:09', [-501, -115], 155, 25, 60, 'moving'],
  ['10:18', [-230, -643], 150, 25, 60, 'moving'],
  ['10:22', [-90, -720], 100, 25, 60, 'moving'],
  ['10:28', [60, -705], 90, 100, 30, 'engaged', 'On the king\'s carts at the tail of the baggage: his treasure, a sword and a crown, the sumpters and many horses (Gesta p. 50; Livius p. 21; B19).'],
  ['11:05', [60, -705], 90, 100, 30, 'formed', 'Loaded with plunder; the king\'s sword went later to the Count of Charolais (Monstrelet iii. 109-110).'],
  ['11:06', [60, -705], 270, 100, 30, 'moving'],
  ['11:12', [-90, -720], 280, 25, 60, 'moving'],
  ['11:17', [-230, -643], 330, 25, 60, 'moving'],
  ['11:27', [-501, -115], 330, 25, 60, 'moving'],
  ['11:34', [-617, 50], 330, 25, 60, 'moving'],
  ['11:40', [-760, 240], 330, 25, 60, 'gone'],
]);
// ---- The prisoners (B18, B20): drawn from the heaps once the front is broken, kept behind the English.
U('fr-prisoners', 'fra', 'French prisoners', 'Prisoners', 'infantry', 'battalion', 1500, null, [
  ['11:15', [-50, -130], N, 80, 20, 'captured', 'The first prisoners, taken as the vanguard breaks; "nostri ... separare vivos a mortuis, proponentes eos servare mancipia redimendos" (Gesta p. 55; B18).', 300],
  ['12:05', [-50, -130], N, 160, 40, 'captured', null, 1500],
  ['12:15', [-50, -130], N, 160, 40, 'captured', 'Every man ordered to kill his prisoner, on pain of hanging; how many died is not known (Gesta pp. 55-56; Le Fèvre i. 258; Monstrelet iii. 109; B20). Keegan thinks relatively few.'],
  ['16:15', [-50, -130], N, 160, 40, 'captured'],
  ['16:45', [330, -770], N, 160, 40, 'captured', 'Taken back to Maisoncelle; the princes serve the king at supper (Livius p. 21; B25). Some 1,500 knights and esquires were taken in the day (Monstrelet; Waurin at least 1,600; moderns 700-2,200).'],
]);

// ======================= People =======================
// ev(t, kind, text, unit id or [x, y]). Times of deaths and captures are the chronology's order; their minutes are a sketch.
const xy = (id, t) => where(id, t);
P('henry', 'Henry V, King of England', 'Commander of the English army; fought in the centre on foot', 'eng', [
  ['05:30', 'en-king'], ['07:00', 'en-king'], ['07:08', [-370, Y1 - 15]], ['07:22', [600, Y1 - 15]], ['07:30', 'en-king'],
  ['12:41', 'en-king'], ['12:50', 'en-king'], ['13:00', [-60, 110]], ['13:30', [-150, 80]], ['13:50', 'en-king'],
], [
  ev('05:45', 'action', 'Hears three masses one after another, armed in all his harness but his head (Le Fèvre i. 244; B2).', 'en-king'),
  ev('06:30', 'action', 'Puts on his bascinet with its crown, mounts a small grey horse without spurs, and leads his battle out without trumpets onto a plain of young green wheat (Le Fèvre i. 244; B4).', 'en-king'),
  ev('07:00', 'action', 'Asks the time of day: "pryme". "Thanne nowe is gode tyme, for alle Engelond prayeth for vs" (Brut ii. 378).', 'en-king'),
  ev('07:15', 'action', 'Rides along the line: he has come for his rightful inheritance; the French boast they will cut three fingers off every archer\'s right hand (Le Fèvre i. 245-246; B5).', [115, Y1 - 15]),
  ev('09:25', 'command', 'Decides to move against them, and sends for the baggage to come up behind the battle (Gesta p. 50; B8).', 'en-king'),
  ev('09:36', 'command', '"In the name of Almyghti God and Saynt George, avaunt banarer!" (Brut ii. 378). The English kneel and take a little earth in their mouths (Livius p. 19; B9).', 'en-king'),
  ev('11:15', 'action', 'Stands over his wounded brother Gloucester until he can be carried back (Livius p. 20; Elmham pp. 67-68; B17).', 'en-king'),
  ev('11:20', 'action', 'A fleuron is struck from his crown by one of eighteen squires of the Sire de Croy\'s banner who had sworn to reach him; all are killed (Le Fèvre i. 250). Monstrelet gives the blow to Alençon.', 'en-king'),
  ev('12:15', 'command', 'Orders every man to kill his prisoner (Gesta pp. 55-56; Le Fèvre i. 258; B20).', 'en-king'),
  ev('12:40', 'action', 'Sees that the victory is his and thanks God (Le Fèvre i. 258; B22).', 'en-king'),
  ev('13:30', 'action', 'Calls Montjoie, king of arms of France: the victory is his; the castle near by is Azincourt, and the battle shall be called the battle of Azincourt (Monstrelet iii. 110-111; Le Fèvre i. 259; B23).', [-150, 80]),
  ev('16:20', 'action', 'Back to Maisoncelle as it rains and evening comes on (Le Fèvre i. 259-260; B24).', 'en-king'),
]);
P('gloucester', 'Humphrey, Duke of Gloucester', "The king's youngest brother; in the king's battle", 'eng', [['05:30', 'en-king']], [
  ev('11:15', 'wounded', '"Mucrone transfixus": run through and fallen with his feet toward the enemy; the king stands over him and has him carried back (Livius p. 20; Elmham pp. 67-68). He lived.', 'en-king'),
]);
P('york', 'Edward, Duke of York', 'Commanded the vanguard, the English right', 'eng', [['05:30', 'en-york']], [
  ev('10:35', 'killed', 'Killed in the press, the highest-born of the English dead (Gesta pp. 57-58): smothered in the crush, being fat (Leland, via Nicolas), or struck on the head; Monstrelet has Alençon strike him down, which Wylie calls a fable. The hour is not known.', 'en-york'),
]);
P('camoys', 'Thomas, Lord Camoys', 'Commanded the rearguard, the English left', 'eng', [['05:30', 'en-camoys']]);
P('erpingham', 'Sir Thomas Erpingham', 'Steward of the household; set the archers', 'eng', [
  ['05:30', 'en-king'], ['07:00', 'en-archers-azincourt'], ['09:20', 'en-archers-azincourt'], ['09:30', [-20, Y1 + 50]], ['09:36', [-20, Y1 + 50]], ['09:38', 'en-king'],
], [
  ev('07:00', 'command', 'Sets the archers "au froncq devant, en deux elles" (in front, in two wings: Le Fèvre i. 253).', 'en-archers-azincourt'),
  ev('09:35', 'action', 'Rides out before the archers with two others, throws up his baton crying "Nestrocq" (Now strike?), then dismounts and takes his place in the king\'s battle (Le Fèvre i. 253; Monstrelet iii. 105-106; Waurin ii. 210; B9).', [-20, Y1 + 50]),
]);
P('suffolk', 'Michael de la Pole, Earl of Suffolk', 'Earl for five weeks; his place in the line is not known', 'eng', [['05:30', 'en-king']], [
  ev('10:40', 'killed', '"Juvenem strenuum" (a vigorous young man: Gesta pp. 57-58); his body was carried back to Maisoncelle with York\'s. The hour is not known.', 'en-king'),
]);
P('gam', 'Dafydd ap Llywelyn, "Davy Gam"', 'Welsh esquire from Brecon; his place in the line is not known', 'eng', [['05:30', 'en-king']], [
  ev('10:45', 'killed', 'Killed, with his sons-in-law (Harleian 782, via Nicolas; Wylie). That he was knighted as he died and saved the king is later legend. The hour is not known.', 'en-king'),
]);
P('cornwall', 'Sir John Cornwall', 'Led the van on the march; here in York\'s battle (inferred)', 'eng', [['05:30', 'en-york']], [
  ev('10:20', 'action', 'Takes the Count of Vendôme prisoner (Foedera ix. 319, via Nicolas; the hour is not known).', 'en-york'),
  ev('12:20', 'action', 'Buys Ghillebert de Lannoy, who has crawled out of a burning house where prisoners were shut in (Wylie, from Lannoy).', 'en-york'),
]);

P('albret', "Charles d'Albret, Constable of France", 'Commander of the French army; in the vanguard', 'fra', [['05:30', 'fr-van-centre']], [
  ev('06:00', 'command', 'Orders three battles: vanguard, main battle and rearguard, with wings of horse (Le Fèvre i. 247-248; B3).', 'fr-van-centre'),
  ev('10:40', 'killed', 'Killed in the vanguard (Saint-Denis v. 570-573; Brut ii. 379); Barker has him suffocated in the press. The hour is not known.', 'fr-van-centre'),
]);
P('boucicaut', 'Jean Le Maingre, "Boucicaut", Marshal of France', 'With the Constable in the vanguard', 'fra', [['05:30', 'fr-van-centre'], ['11:00', [-52, -60]], ['11:15', 'fr-prisoners']], [
  ev('11:00', 'captured', 'Taken (Gesta pp. 57-58); he died a prisoner in Yorkshire in 1421. The hour is not known.', [-52, -60]),
]);
P('eu', "Charles d'Artois, Count of Eu", 'In the vanguard (Le Fèvre)', 'fra', [['05:30', 'fr-van-centre'], ['11:05', [-40, -60]], ['11:15', 'fr-prisoners']], [
  ev('11:05', 'captured', 'Taken (Gesta pp. 57-58); freed in 1438.', [-40, -60]),
]);
P('dampierre', 'Jacques de Châtillon, Admiral of France', 'In the vanguard', 'fra', [['05:30', 'fr-van-centre']], [
  ev('10:45', 'killed', 'Killed in the vanguard (Ramsay; Wikipedia). The hour is not known.', 'fr-van-centre'),
]);
P('rambures', 'David de Rambures, Master of the Crossbowmen', 'Head of the crossbowmen, but stood in the vanguard', 'fra', [['05:30', 'fr-van-centre']], [
  ev('10:50', 'killed', 'Killed with three of his sons (Saint-Denis v. 570-573; French Wikipedia). The hour is not known.', 'fr-van-centre'),
]);
P('guichard', 'Guichard Dauphin, Master of the Household', 'In the vanguard (Le Fèvre); with Vendôme at the wings (Saint-Denis)', 'fra', [['05:30', 'fr-van-centre']], [
  ev('10:55', 'killed', 'Killed (Saint-Denis v. 570-573). The hour is not known.', 'fr-van-centre'),
]);
P('orleans', 'Charles, Duke of Orléans', 'In the vanguard; head of the Armagnac princes', 'fra', [['05:30', 'fr-van-azincourt'], ['13:40', 'fr-prisoners']], [
  ev('13:35', 'captured', 'Found alive under the dead by the archers stripping them (Le Fèvre i. 260; Waurin ii. 215); spared as one of the great prisoners (Gesta p. 56). He was held in England until 1440.', [-195, colY('fr-van-azincourt')]),
]);
P('richemont', 'Arthur de Richemont', "The Duke of Brittany's brother; led the wing on the Azincourt side", 'fra', [['05:30', 'fr-wing-azincourt'], ['10:16', 'fr-van-azincourt'], ['13:40', 'fr-prisoners']], [
  ev('13:30', 'captured', 'Wounded, pulled alive from under two bodies and known by his bloodied coat of arms (Gruel, via Nicolas); freed in 1420.', [-195, colY('fr-van-azincourt')]),
]);
P('bourbon', 'Jean, Duke of Bourbon', 'In the vanguard', 'fra', [['05:30', 'fr-van-tramecourt'], ['11:00', [80, -60]], ['11:15', 'fr-prisoners']], [
  ev('11:00', 'captured', 'Taken (Gesta pp. 57-58; Saint-Denis v. 574); spared in the killing; he died a prisoner in London in 1434. The hour is not known.', [80, -60]),
]);
P('vendome', 'Louis de Bourbon, Count of Vendôme', 'Led the wing on the Tramecourt side', 'fra', [['05:30', 'fr-wing-tramecourt'], ['10:16', 'fr-van-tramecourt'], ['10:20', [90, Y2 + 10]], ['10:30', [100, -60]], ['11:15', 'fr-prisoners']], [
  ev('10:20', 'captured', 'Taken by Sir John Cornwall (Foedera ix. 319, via Nicolas). The hour is not known.', [90, Y2 + 10]),
]);
P('saveuse', 'Guillaume de Saveuse', 'Led the horse on the Azincourt side', 'fra', [['05:30', 'fr-horse-azincourt'], ['09:53', [-300, Y2 + 45]]], [
  ev('09:53', 'killed', 'Rides ahead with two others; their horses fall among the stakes and the archers kill all three (Le Fèvre i. 255; Waurin ii. 212).', [-300, Y2 + 45]),
]);
P('clignet', 'Clignet de Bréban', 'Led the horse on the Tramecourt side', 'fra', [['05:30', 'fr-horse-tramecourt']], [
  ev('09:52', 'command', 'Leads the charge on the archers of the Tramecourt side; his men leave him and flee (Waurin ii. 212; Saint-Denis v. 560; B12). Dynter has him ride on to plunder the English camp.', 'fr-horse-tramecourt'),
  ev('10:05', 'leaves', 'Off the field with the fleeing horse; he lived until 1428.', 'fr-horse-tramecourt'),
]);
P('bourdon', 'Louis Bourdon', 'With Clignet in the horse', 'fra', [['05:30', 'fr-horse-tramecourt']], [
  ev('10:05', 'leaves', 'Off the field with the fleeing horse (Saint-Denis v. 560-561).', 'fr-horse-tramecourt'),
]);
P('brabant', 'Antoine, Duke of Brabant', 'Brother of the Duke of Burgundy; came late', 'fra', [['10:15', 'fr-brabant']], [
  ev('10:15', 'arrives', 'Riding hard from Lens with a few men (Dynter iii. 299; Le Fèvre i. 256; B16).', 'fr-brabant'),
  ev('10:50', 'killed', 'Killed as soon as he is on foot (Le Fèvre i. 256); in Dynter he is taken, unknown, and has his throat cut among the prisoners.', 'fr-brabant'),
]);
P('alencon', 'Jean, Duke of Alençon', 'Led the main battle', 'fra', [['05:30', 'fr-main']], [
  ev('11:40', 'killed', 'Left the main battle for the thick of the fight and was killed (Saint-Denis v. 570-572). That he struck down York, hit the king\'s crown and was killed offering to yield is Monstrelet\'s, called an embellishment by Wylie.', 'fr-main'),
]);
P('bar', 'Édouard, Duke of Bar', 'In the main battle', 'fra', [['05:30', 'fr-main']], [
  ev('11:45', 'killed', 'Killed, with his brother Jean de Bar (Gesta pp. 57-58; Saint-Denis v. 570-573). The hour is not known.', 'fr-main'),
]);
P('nevers', 'Philippe, Count of Nevers', 'Brother of the Duke of Burgundy; in the main battle', 'fra', [['05:30', 'fr-main']], [
  ev('11:50', 'killed', 'Killed (Saint-Denis v. 570-573; Brut ii. 379). The hour is not known.', 'fr-main'),
]);
P('marle', 'Robert de Bar, Count of Marle', 'Led the rearguard', 'fra', [['05:30', 'fr-rear'], ['11:50', 'fr-rear-charge']], [
  ev('12:30', 'killed', 'Killed in the last charge (Monstrelet iii. 110; Saint-Denis v. 570-573), with the Count of Fauquembergues.', 'fr-rear-charge'),
]);
P('isambart', "Ysembart d'Azincourt", 'A local lord; led the raid on the English baggage', 'fra', [['09:56', 'fr-raid']], [
  ev('10:28', 'action', 'Falls on the English baggage at Maisoncelle with Robinet de Bournonville and about 600 peasants (Le Fèvre i. 257; Monstrelet iii. 109); the Duke of Burgundy later imprisoned them for it.', 'fr-raid'),
  ev('11:40', 'leaves', 'Away with the plunder (Monstrelet iii. 109-110).', 'fr-raid'),
]);
P('bournonville', 'Robinet de Bournonville', 'With Ysembart on the raid', 'fra', [['09:56', 'fr-raid']], [
  ev('11:40', 'leaves', 'Away with the plunder; the king\'s sword went to the Count of Charolais (Monstrelet iii. 109-110).', 'fr-raid'),
]);
P('montjoie', 'Montjoie, king of arms of France', 'The French herald', 'fra', [['13:20', [-160, 95]], ['13:45', [-160, 95]]], [
  ev('13:20', 'arrives', 'Called to the king with the French and English heralds (Monstrelet iii. 110).', [-160, 95]),
  ev('13:30', 'action', 'Asked to whom the victory belongs, answers that it is the King of England\'s; asked the name of the castle near by: Azincourt (Monstrelet iii. 110-111).', [-160, 95]),
]);

void xy;
T.print({ extra: '' });
