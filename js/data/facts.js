/* Noms des thèmes, familles de panneaux et chiffres clés des fiches */
const TH = {
  sign: 'Panneaux',
  circ: 'Priorités et circulation',
  cond: 'Le conducteur',
  route: 'La route',
  usag: 'Les autres usagers',
  regl: 'Réglementation',
  sec: 'Premiers secours',
  veh: 'Quitter et prendre le véhicule',
  meca: 'Mécanique',
  secu: 'Sécurité à bord',
  env: 'Environnement',
};
const FAM = {
  p: 'Intersections et priorité',
  d: 'Triangle : danger',
  i: 'Rond rouge : interdiction',
  f: 'Fin d’interdiction',
  o: 'Rond bleu : obligation',
  n: 'Carré : indication',
};
const KEYS = [
  [
    'Vitesses par temps sec, puis pluie',
    [
      ['Agglomération', '50'],
      ['Route à double sens', '80'],
      ['Chaussées séparées', '110, puis 100'],
      ['Autoroute', '130, puis 110'],
      ['Visibilité sous 50 m', '50 partout'],
      ['Zone 30, zone de rencontre', '30, 20'],
    ],
  ],
  [
    'Permis probatoire',
    [
      ['Autoroute', '110'],
      ['Chaussées séparées', '100'],
      ['Autres routes', '80'],
      ['Alcool', '0,2 g/L'],
      ['Capital de départ', '6 points'],
      ['Durée', '3 ans, ou 2 en AAC'],
    ],
  ],
  [
    'Points perdus',
    [
      ['Alcool, stupéfiants', '6'],
      ['Alcool et stupéfiants', '9'],
      ['Refus de priorité à un piéton', '6'],
      ['Feu rouge, stop, priorité, sens interdit', '4'],
      ['Téléphone, écouteurs, ceinture', '3'],
      ['Distance de sécurité, ligne continue franchie', '3'],
      ['Ligne continue chevauchée', '1'],
    ],
  ],
  [
    'Excès de vitesse',
    [
      ['Moins de 5 km/h', '0 point'],
      ['5 à moins de 20', '1 point'],
      ['20 à moins de 30', '2 points'],
      ['30 à moins de 40', '3 points'],
      ['40 à moins de 50', '4 points'],
      ['50 et plus (délit)', '6 points'],
    ],
  ],
  [
    'Alcool',
    [
      ['Interdit dès', '0,5 g/L de sang'],
      ['Équivalent dans l’air', '0,25 mg/L'],
      ['Délit dès', '0,8 g/L de sang'],
      ['Élimination', '0,10 à 0,15 g/L par h'],
    ],
  ],
  [
    'Distances et mesures',
    [
      ['Écart de sécurité', '2 secondes'],
      ['Dépasser un cycliste en ville', '1 m'],
      ['Dépasser un cycliste hors ville', '1,50 m'],
      ['Triangle', '30 m minimum'],
      ['Feux de croisement, de route', '30 m, 100 m'],
      ['Rainures des pneus', '1,6 mm'],
    ],
  ],
];
