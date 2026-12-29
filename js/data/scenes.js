/* Schémas : intersections, marquages au sol, feux, paysage de l’accueil */
const topCar = (c, go) =>
  `<g><rect x="-8" y="-15" width="16" height="30" rx="5" fill="${c}" stroke="#0005"/><path d="M-6 -7 Q0 -10 6 -7 L5 -1 H-5Z M-5 8 H5 L6 12 H-6Z" fill="#dff2ff"/>${L({ s: 'M0 -20 V-42', l: 'M0 -20 V-70 Q0 -77 -7 -77 H-20', r: 'M0 -20 V-47 Q0 -53 6 -53 H18' }[go], c, 4)}${F({ s: 'M-6 -40 L0 -51 L6 -40Z', l: 'M-19 -83 L-30 -77 L-19 -71Z', r: 'M17 -59 L28 -53 L17 -47Z' }[go], c)}</g>`;
const POS = { S: '112 165) rotate(0', N: '88 35) rotate(180', E: '165 88) rotate(-90', O: '35 112) rotate(90' };
const COL = { S: '#0b4db8', N: '#e8a400', E: '#d5202a', O: '#7a3fb0' };
const inter = (cars, signs = {}) =>
  svg(
    `<rect width="200" height="200" rx="8" fill="#93c47d"/><path d="M75 0 H125 V75 H200 V125 H125 V200 H75 V125 H0 V75 H75Z" fill="#4c535e"/>${L('M100 0 V70 M100 130 V200 M0 100 H70 M130 100 H200', W, 1.5).replace('fill="none"', 'fill="none" stroke-dasharray="7 6"')}${Object.entries(
      cars,
    )
      .map(([p, g]) => `<g transform="translate(${POS[p]})">${topCar(COL[p], g)}</g>`)
      .join('')}${Object.entries(signs)
      .map(([p, k]) => {
        const [x, y] = { S: [131, 134], N: [39, 36], E: [134, 40], O: [40, 131] }[p];
        return `<svg x="${x}" y="${y}" width="30" height="30" viewBox="0 0 100 100">${SG[k][4]}</svg>`;
      })
      .join('')}`,
    '0 0 200 200',
  );
const road = (mid, edge = '') =>
  svg(
    `<rect width="200" height="200" rx="8" fill="#93c47d"/><path d="M30 0 H170 V200 H30Z" fill="#4c535e"/>${mid}${edge}<g transform="translate(135 160)">${topCar(COL.S, 's')}</g>`,
    '0 0 200 200',
  );
const dash = (x, a, c = W) => `<path d="M${x} 0 V200" stroke="${c}" stroke-width="4" stroke-dasharray="${a}"/>`;
const light = (on, x = '') =>
  svg(
    `<rect x="32" y="4" width="36" height="92" rx="9" fill="${K}"/>` +
      [
        ['r', R, 21],
        ['o', '#f39a00', 50],
        ['v', '#17b45b', 79],
      ]
        .map(([k, c, y]) => `<circle cx="50" cy="${y}" r="11" fill="${on === k ? c : '#3b4049'}"/>`)
        .join('') +
      x,
  );

const scene = `<svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 190 Q180 90 380 170 T760 150 T1200 180 V420 H0Z" fill="#a9d3c0"/><path d="M0 240 Q250 160 520 225 T1200 215 V420 H0Z" fill="#6fae7f"/><path d="M0 275 Q300 235 600 240 T1200 270 V420 H0Z" fill="#4a8f60"/><path d="M588 238 H612 L960 420 H240Z" fill="#4c535e"/><path d="M588 238 L240 420 H262 L590 238Z M612 238 L960 420 H938 L610 238Z" fill="#fff"/><path d="M599 246 H601 L602 262 H598Z M597 274 H603 L605 300 H595Z M594 318 H606 L610 354 H590Z M588 376 H612 L618 420 H582Z" fill="#fff"/><g transform="translate(690 330)"><ellipse cy="37" rx="66" ry="9" fill="#0004"/><path d="M-44 -4 L-32 -38 Q-29 -44 -22 -44 H22 Q29 -44 32 -38 L44 -4 Q56 0 56 12 V34 H-56 V12 Q-56 0 -44 -4Z" fill="#0b4db8"/><path d="M-34 -6 L-26 -34 H26 L34 -6Z" fill="#1d3557"/><path d="M-26 -34 H4 L-10 -6 H-34Z" fill="#48709b"/><path d="M-56 22 H56 V34 H-56Z" fill="#083a8c"/><rect x="-51" y="4" width="20" height="10" rx="3" fill="#ff4a4a"/><rect x="31" y="4" width="20" height="10" rx="3" fill="#ff4a4a"/><rect x="-18" y="13" width="36" height="11" fill="#fff"/><rect x="-48" y="34" width="18" height="9" fill="#15181d"/><rect x="30" y="34" width="18" height="9" fill="#15181d"/></g></svg>`;
