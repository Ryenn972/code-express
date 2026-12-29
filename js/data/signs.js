/* Panneaux dessinés en SVG. Une ligne = [clé, nom, famille, explication, dessin] */
const R = '#d5202a',
  B = '#0b4db8',
  K = '#15181d',
  W = '#fff';
const svg = (s, v = '0 0 100 100') => `<svg viewBox="${v}" aria-hidden="true">${s}</svg>`;
const T = (t, x = 50, y = 62, s = 36, c = K) =>
  `<text x="${x}" y="${y}" font-size="${s}" font-weight="800" text-anchor="middle" fill="${c}" font-family="Overpass,Arial,sans-serif">${t}</text>`;
const L = (d, c = K, w = 6) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const F = (d, c = K) => `<path d="${d}" fill="${c}"/>`;
const tri = (i) => F('M50 5 L97 89 Q98 93 94 93 H6 Q2 93 3 89Z', W) + L('M50 11 L92 88 H8Z', R, 9) + i;
const no = (i) =>
  `<circle cx="50" cy="50" r="47" fill="${W}"/><circle cx="50" cy="50" r="41" fill="${W}" stroke="${R}" stroke-width="10"/>` +
  i;
const must = (i) => `<circle cx="50" cy="50" r="47" fill="${W}"/><circle cx="50" cy="50" r="44" fill="${B}"/>` + i;
const sq = (i) =>
  `<rect x="4" y="4" width="92" height="92" rx="7" fill="${W}"/><rect x="7" y="7" width="86" height="86" rx="5" fill="${B}"/>` +
  i;
const fin = (i) =>
  `<circle cx="50" cy="50" r="47" fill="${W}" stroke="${K}" stroke-width="2"/>` + i + L('M22 80 L80 22', K, 5);
const dia = (i) =>
  `<path d="M50 3 L97 50 L50 97 L3 50Z" fill="${W}" stroke="#999"/><path d="M50 17 L83 50 L50 83 L17 50Z" fill="#ffc400"/>` +
  i;
const slash = L('M21 21 L79 79', R, 8);
const up = (x, y1, y2, c, w = 7) =>
  L(`M${x} ${y1} V${y2 + 8}`, c, w) + F(`M${x - 11} ${y2 + 13} L${x} ${y2 - 3} L${x + 11} ${y2 + 13}Z`, c);
const down = (x, y1, y2, c, w = 7) =>
  L(`M${x} ${y1} V${y2 - 8}`, c, w) + F(`M${x - 11} ${y2 - 13} L${x} ${y2 + 3} L${x + 11} ${y2 - 13}Z`, c);
const turn = L('M42 76 V46 H60', K, 8) + F('M58 32 L77 46 L58 60Z', K);
const flip = (s) => `<g transform="translate(100) scale(-1 1)">${s}</g>`;
const car = (x, y, c, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-11 0 L-8 -10 H8 L11 0 Q14 2 14 6 V14 H9 V18 H4 V14 H-4 V18 H-9 V14 H-14 V6 Q-14 2 -11 0Z" fill="${c}"/><path d="M-7 -1 L-5.500 -7 H5.500 L7 -1Z" fill="${W}"/></g>`;
const man = (x, y, k = 1, c = K) =>
  `<g transform="translate(${x} ${y}) scale(${k})" stroke="${c}" stroke-width="5" stroke-linecap="round" fill="none"><circle cy="-19" r="3" fill="${c}"/><path d="M0 -11 V4 L-8 19 M0 4 L8 19 M-10 0 L0 -10 L10 -1"/></g>`;
const bike = (c) =>
  `<g stroke="${c}" stroke-width="4" fill="none"><circle cx="33" cy="58" r="11"/><circle cx="67" cy="58" r="11"/><path d="M33 58 L43 40 H61 L50 58Z M43 40 L50 58 M67 58 L59 34 H66 M39 35 H47 M43 40 V35"/></g>`;
const SIGNS = [
  [
    'stop',
    "Arrêt obligatoire à l'intersection (stop)",
    'p',
    'Arrêt complet, roues immobiles, puis céder le passage des deux côtés.',
    F('M31 3 H69 L97 31 V69 L69 97 H31 L3 69 V31Z', W) +
      F('M33 7 H67 L93 33 V67 L67 93 H33 L7 67 V33Z', R) +
      T('STOP', 50, 61, 30, W),
  ],
  [
    'cedez',
    "Cédez le passage à l'intersection",
    'p',
    "On cède à gauche et à droite. L'arrêt n'est obligatoire que si quelqu'un arrive.",
    `<g transform="rotate(180 50 50)">${tri('')}</g>`,
  ],
  ['prio', 'Route prioritaire', 'p', 'Priorité à toutes les intersections, jusqu’au panneau de fin.', dia('')],
  [
    'finprio',
    'Fin de route prioritaire',
    'p',
    'La priorité à droite peut de nouveau s’appliquer.',
    dia(L('M27 73 L73 27', K, 6)),
  ],
  [
    'xdroite',
    'Intersection avec priorité à droite',
    'p',
    'La croix de Saint-André : je cède aux véhicules venant de droite.',
    tri(L('M35 47 L65 78 M65 47 L35 78', K, 9)),
  ],
  [
    'ponct',
    'Priorité à la prochaine intersection seulement',
    'p',
    'Les autres usagers ont un stop ou un cédez-le-passage. Valable pour une seule intersection.',
    tri(up(50, 82, 40, K, 10) + L('M31 66 H69', K, 5)),
  ],
  [
    'gira',
    'Carrefour à sens giratoire',
    'p',
    'Je cède aux véhicules déjà sur l’anneau.',
    tri(
      [0, 120, 240]
        .map(
          (a) =>
            `<g transform="rotate(${a} 50 64)">${L('M50 49 A15 15 0 0 1 62 56', K, 5) + F('M57 59 L68 62 L66 50Z')}</g>`,
        )
        .join(''),
    ),
  ],
  [
    'b15',
    'Je cède le passage à la circulation en sens inverse',
    'p',
    'Ma flèche est la rouge : je laisse passer ceux d’en face.',
    no(down(36, 28, 72, K, 7) + up(64, 72, 28, R, 7)),
  ],
  [
    'c18',
    'J’ai la priorité sur la circulation en sens inverse',
    'p',
    'Ma flèche est la blanche, et le panneau est carré et bleu.',
    sq(down(33, 24, 76, R, 7) + up(66, 78, 22, W, 10)),
  ],
  [
    'sensint',
    'Sens interdit',
    'i',
    'Accès interdit à tout véhicule dans ce sens.',
    `<circle cx="50" cy="50" r="47" fill="${W}"/><circle cx="50" cy="50" r="44" fill="${R}"/><rect x="18" y="41" width="64" height="18" fill="${W}"/>`,
  ],
  [
    'b0',
    'Circulation interdite dans les deux sens',
    'i',
    'Rond blanc cerclé de rouge, sans dessin : interdit à tout véhicule.',
    no(''),
  ],
  ['v50', 'Vitesse limitée à 50 km/h', 'i', 'On ne peut pas dépasser la vitesse indiquée.', no(T('50', 50, 64, 42))],
  [
    'nogauche',
    'Interdiction de tourner à gauche',
    'i',
    'Interdiction valable à la prochaine intersection.',
    no(flip(turn) + slash),
  ],
  [
    'nodroite',
    'Interdiction de tourner à droite',
    'i',
    'Interdiction valable à la prochaine intersection.',
    no(turn + L('M21 79 L79 21', R, 8)),
  ],
  [
    'nodemi',
    'Interdiction de faire demi-tour',
    'i',
    'Valable jusqu’à la prochaine intersection incluse.',
    no(L('M64 74 V44 A14 14 0 0 0 36 44 V56', K, 8) + F('M23 54 H49 L36 74Z') + slash),
  ],
  [
    'nodep',
    'Interdiction de dépasser',
    'i',
    'Interdit de dépasser tout véhicule à moteur autre qu’un deux-roues sans side-car.',
    no(car(34, 48, R, 1.05) + car(66, 48, K, 1.05)),
  ],
  ['noped', 'Accès interdit aux piétons', 'i', '', no(man(50, 51, 1.2) + slash)],
  ['nocyc', 'Accès interdit aux cycles', 'i', '', no(bike(K))],
  [
    'stat',
    'Stationnement interdit',
    'i',
    'Une seule barre : l’arrêt reste autorisé.',
    `<circle cx="50" cy="50" r="47" fill="${W}"/><circle cx="50" cy="50" r="40" fill="${B}" stroke="${R}" stroke-width="9"/>` +
      slash,
  ],
  [
    'arret',
    'Arrêt et stationnement interdits',
    'i',
    'Deux barres : ni arrêt, ni stationnement.',
    `<circle cx="50" cy="50" r="47" fill="${W}"/><circle cx="50" cy="50" r="40" fill="${B}" stroke="${R}" stroke-width="9"/>` +
      slash +
      L('M21 79 L79 21', R, 8),
  ],
  [
    'haut',
    'Hauteur limitée à 3,5 mètres',
    'i',
    'Les pointes en haut et en bas indiquent la hauteur, chargement compris.',
    no(T('3,5m', 50, 59, 24) + F('M42 17 H58 L50 29Z') + F('M42 83 H58 L50 71Z')),
  ],
  [
    'larg',
    'Largeur limitée à 2,3 mètres',
    'i',
    'Les pointes à gauche et à droite indiquent la largeur, chargement compris.',
    no(T('2,3m', 50, 58, 20) + F('M12 42 V58 L23 50Z') + F('M88 42 V58 L77 50Z')),
  ],
  [
    'finv',
    'Fin de limitation à 50 km/h',
    'f',
    'La limitation générale s’applique de nouveau.',
    fin(T('50', 50, 64, 42, '#8b9098')),
  ],
  [
    'fintout',
    'Fin de toutes les interdictions précédentes',
    'f',
    'Met fin aux interdictions imposées aux véhicules en mouvement.',
    fin(''),
  ],
  [
    'oblig',
    'Obligation de tourner à droite à la prochaine intersection',
    'o',
    'Rond bleu : obligation.',
    must(turn.replaceAll(K, W)),
  ],
  [
    'vmin',
    'Vitesse minimale obligatoire de 30 km/h',
    'o',
    'Chiffre blanc sur fond bleu : minimum, pas maximum.',
    must(T('30', 50, 64, 42, W)),
  ],
  [
    'finvmin',
    'Fin de vitesse minimale obligatoire',
    'o',
    'Barre rouge sur panneau d’obligation : fin de l’obligation.',
    must(T('30', 50, 64, 42, W) + L('M20 80 L80 20', R, 7)),
  ],
  [
    'cycl',
    'Piste cyclable obligatoire pour les cycles',
    'o',
    'Rond bleu : obligation, et accès interdit aux véhicules motorisés.',
    must(bike(W)),
  ],
  [
    'danger',
    'Danger particulier',
    'd',
    'Souvent complété par un panonceau.',
    tri(F('M45 38 H55 L53 65 H47Z') + `<circle cx="50" cy="75" r="5"/>`),
  ],
  [
    'virage',
    'Virage à droite',
    'd',
    'La flèche montre le sens du virage.',
    tri(L('M42 82 V64 Q42 54 55 52', K, 8) + F('M52 40 L69 50 L56 62Z')),
  ],
  [
    'virages',
    'Succession de virages, le premier à gauche',
    'd',
    'Je regarde où part le bas de la ligne pour connaître le premier virage.',
    tri(L('M56 83 V76 Q56 70 48 67 Q41 63 47 57 Q54 53 52 47', K, 7) + F('M42 49 L52 34 L61 49Z')),
  ],
  [
    'cassis',
    'Cassis ou dos-d’âne',
    'd',
    'Deux bosses : déformation de la chaussée, je ralentis.',
    tri(F('M22 79 V74 Q29 73 33 66 Q39 58 45 67 Q50 74 55 67 Q61 58 67 66 Q71 73 78 74 V79Z')),
  ],
  [
    'ralent',
    'Ralentisseur de type dos-d’âne',
    'd',
    'Une seule bosse : aménagement volontaire, vitesse limitée à 30 km/h.',
    tri(F('M22 79 V74 H31 Q50 48 69 74 H78 V79Z')),
  ],
  [
    'retrec',
    'Chaussée rétrécie',
    'd',
    'Croisements difficiles : je ralentis et je serre à droite.',
    tri(L('M36 81 V68 Q43 62 43 45 M64 81 V68 Q57 62 57 45', K, 7)),
  ],
  [
    'gliss',
    'Chaussée particulièrement glissante',
    'd',
    'Je réduis ma vitesse et j’évite les gestes brusques.',
    tri(car(50, 48, K, 0.85) + L('M41 66 Q32 71 41 76 T41 84 M59 66 Q50 71 59 76 T59 84', K, 4)),
  ],
  [
    'double',
    'Circulation dans les deux sens',
    'd',
    'Fin de sens unique : je me replace à droite.',
    tri(down(39, 46, 80, K, 6) + up(61, 80, 46, K, 6)),
  ],
  [
    'feux',
    'Feux tricolores',
    'd',
    '',
    tri(
      `<circle cx="50" cy="44" r="7" fill="${R}"/><circle cx="50" cy="60" r="7" fill="#f39a00"/><circle cx="50" cy="76" r="7" fill="#0b9a4a"/>`,
    ),
  ],
  [
    'enfants',
    'Endroit fréquenté par des enfants',
    'd',
    'École, aire de jeux : je ralentis et je suis prêt à m’arrêter.',
    tri(man(39, 66, 0.75) + man(61, 66, 0.75)),
  ],
  [
    'pieton',
    'Passage pour piétons (annonce du danger)',
    'd',
    'Le triangle annonce le passage, le carré bleu le situe.',
    tri(man(50, 59, 0.85) + L('M28 82 H36 M42 82 H50 M56 82 H64', K, 5)),
  ],
  [
    'pn',
    'Passage à niveau avec barrières',
    'd',
    'La barrière ou demi-barrière est dessinée. Sans barrière, le panneau montre une locomotive.',
    tri(L('M28 58 H72 M28 71 H72', K, 5) + L('M33 81 V52 M44 81 V52 M56 81 V52 M67 81 V52', K, 6)),
  ],
  [
    'c20',
    'Passage pour piétons (position)',
    'n',
    'Carré bleu : le passage est ici.',
    sq(F('M50 16 L86 80 H14Z', W) + man(50, 57, 0.8)),
  ],
  ['unique', 'Circulation à sens unique', 'n', 'Toutes les voies vont dans mon sens.', sq(up(50, 82, 18, W, 15))],
  ['impasse', 'Impasse', 'n', 'Voie sans issue.', sq(L('M50 86 V38', W, 14) + L('M26 30 H74', R, 15))],
  ['park', 'Lieu aménagé pour le stationnement', 'n', '', sq(T('P', 50, 77, 76, W))],
  [
    'autor',
    "Début d'autoroute",
    'n',
    'Vitesse limitée à 130 km/h, accès interdit aux véhicules lents, piétons et cycles.',
    sq(F('M35 82 L45 22 H49 V82Z M65 82 L55 22 H51 V82Z', W) + L('M18 44 H82', B, 12) + L('M18 44 H82', W, 6)),
  ],
  [
    'z30',
    'Entrée de zone 30',
    'n',
    '30 km/h dans toute la zone, jusqu’au panneau de sortie.',
    `<rect x="14" y="3" width="72" height="94" rx="6" fill="${W}" stroke="#777" stroke-width="2"/><circle cx="50" cy="38" r="26" fill="${W}" stroke="${R}" stroke-width="7"/>` +
      T('30', 50, 48, 27) +
      T('ZONE', 50, 87, 20),
  ],
];
const SG = Object.fromEntries(SIGNS.map((s) => [s[0], s]));
const sg = (k) => svg(SG[k][4]);
