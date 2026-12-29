/* HTML de chaque écran : accueil, quiz, résultats, fiches */
function home() {
  const seen = IDS.filter((i) => progress.box[i] !== undefined),
    ok = IDS.filter((i) => progress.box[i] > 0),
    e = wrong().length;
  return `<header class="hero">${scene}<div class="wrap"><h1>Code express</h1><p>Commence par une série de 10. Les questions ratées reviennent jusqu’à ce que tu les aies.</p>
<div class="gantry"><button class="main" data-go="exp"><b>Série express</b><span>10 questions corrigées, environ 5 minutes</span></button>
<button data-go="exam"><b>Examen blanc</b><span>40 questions, 20 s chacune, 35 pour réussir</span></button>
<button data-go="sprint"><b>Sprint panneaux</b><span>60 secondes. Record : ${progress.best}</span></button>
<button data-v="fiches"><b>Fiches</b><span>Chiffres clés et ${SIGNS.length} panneaux à relire</span></button></div></div></header>
<section class="wrap"><h2>Où tu en es</h2><div class="stat"><div><b>${ok.length} / ${IDS.length}</b>questions sues</div><div><b>${e}</b>à revoir</div><div><b>${progress.ex.length ? progress.ex.at(-1) + ' / 40' : '–'}</b>dernier examen blanc</div></div>
${e ? `<button class="go" data-go="err">Revoir mes erreurs</button>` : ''}
<h2 style="margin-top:40px">Travailler un thème</h2><div class="rows">${Object.entries(TH)
    .map(([k, n]) => {
      const a = IDS.filter((i) => ALL[i].t === k),
        o = a.filter((i) => progress.box[i] > 0).length;
      return `<button data-th="${k}"><div><b>${n}</b><span>${o} / ${a.length}</span></div><span class="bar"><i style="width:${(o / a.length) * 100}%"></i></span></button>`;
    })
    .join('')}</div>
<p class="mut" style="margin-top:36px;max-width:68ch">Questions d’entraînement rédigées pour ce site, pas les questions officielles. Ta progression reste dans ce navigateur.${seen.length ? ' <button class="alt" data-reset style="padding:0 14px">Effacer ma progression</button>' : ''}</p></section>`;
}
function quiz() {
  const it = session.list[session.i],
    x = ALL[it.id],
    g = good(it),
    multi = g.length > 1,
    ex = session.mode === 'exam';
  const n =
    session.mode === 'sprint'
      ? session.list.filter((i) => i.ok).length + ' bons'
      : session.i + 1 + ' / ' + session.list.length;
  return `<div class="wrap"><div class="top"><button data-v="home">Quitter</button><span class="bar"><i style="width:${(session.i / session.list.length) * 100}%"></i></span><b>${n}</b>${session.end ? '<span id="time"></span>' : ''}</div>
<div class="quiz ${x.p ? 'has' : ''}">${x.p ? `<div class="pic">${x.p}</div>` : ''}<div><small>${TH[x.t]}${it.again ? ' · deuxième essai' : ''}</small><h2>${x.q}</h2>${multi ? `<p class="mut" style="margin-bottom:10px">${g.length} réponses attendues</p>` : ''}
<div class="ans">${it.o.map((a, k) => `<button data-k="${k}" ${session.shown ? 'disabled' : ''} aria-pressed="${it.sel.includes(a)}" class="${session.shown ? (g.includes(a) ? 'good' : it.sel.includes(a) ? 'bad' : '') : it.sel.includes(a) ? 'sel' : ''}"><b>${'ABCD'[k]}</b><span>${a}</span></button>`).join('')}</div>
${session.shown ? (session.mode === 'sprint' ? '' : `<div class="why ${it.ok ? '' : 'no'}" role="status"><b>${it.ok ? 'Bonne réponse.' : 'Raté.'}</b> ${x.e}</div><button class="go" data-next>Question suivante</button>`) : multi || ex ? `<button class="go" data-ok ${it.sel.length ? '' : 'disabled'}>Valider</button>` : ''}</div></div></div>`;
}
function end() {
  const d = session.list.filter((i) => i.ok !== undefined && !i.again),
    k = d.filter((i) => i.ok).length,
    bad = d.filter((i) => !i.ok),
    ex = session.mode === 'exam';
  const msg = ex
    ? k >= 35
      ? 'Reçu. Refais-en un pour confirmer que ce n’est pas de la chance.'
      : `Il manque ${35 - k} bonne${35 - k > 1 ? 's' : ''} réponse${35 - k > 1 ? 's' : ''} pour atteindre 35. Relis les corrections, puis revois tes erreurs.`
    : session.mode === 'sprint'
      ? session.rec
        ? 'Nouveau record.'
        : `Ton record est de ${progress.best}.`
      : bad.length
        ? 'Relis les corrections ci-dessous avant de relancer une série.'
        : 'Sans faute.';
  return `<section class="wrap"><h1>${ex ? (k >= 35 ? 'Examen réussi' : 'Examen raté') : 'Terminé'}</h1><p class="score">${k}${session.mode === 'sprint' ? '' : `<span style="font-size:.45em"> / ${d.length}</span>`}</p><p>${msg}</p>
<div class="act"><button class="go" data-go="${session.mode === 'err' && !wrong().length ? 'exp' : session.mode}" ${session.theme ? `data-t="${session.theme}"` : ''}>${ex ? 'Refaire un examen' : 'Encore une série'}</button>${wrong().length && session.mode !== 'err' ? '<button class="go alt" data-go="err">Revoir mes erreurs</button>' : ''}<button class="go alt" data-v="home">Accueil</button></div>
${
  bad.length
    ? `<h2 style="margin-top:36px">À retenir</h2><div class="rev">${bad
        .map((i) => {
          const x = ALL[i.id];
          return `<article>${x.p || svg(`<circle cx="50" cy="50" r="46" fill="${B}"/>` + T('?', 50, 72, 62, W))}<div><b>${x.q}</b><p style="color:var(--ok);font-weight:600">${good(i).join(' + ')}</p><p>${x.e}</p></div></article>`;
        })
        .join('')}</div>`
    : ''
}</section>`;
}
const fiches =
  () => `<div class="band"><section class="wrap"><button class="go alt" style="margin:0 0 18px;background:var(--bg)" data-v="home">Accueil</button><h1>Fiches</h1>
<h2 style="margin-top:28px">Distance d’arrêt</h2><p>Règle de calcul rapide : la dizaine de la vitesse, multipliée par elle-même. La réaction : la dizaine fois 3.</p>
<label for="spd" style="margin-top:14px"><b id="spdt"></b></label><input id="spd" type="range" min="50" max="130" step="10" value="90"><label style="min-height:44px;display:flex;gap:10px;align-items:center"><input id="wet" type="checkbox" style="width:24px;height:24px;accent-color:var(--blue)"> Route mouillée</label>
<div class="dist"><i id="d1" style="background:${B}"></i><i id="d2" style="background:${R}"></i></div><p id="dt"></p></section></div>
<section class="wrap"><h2>Chiffres clés</h2><div class="keys">${KEYS.map(([t, l]) => `<div><h3>${t}</h3><dl>${l.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>`).join('')}</div></section>
<div class="band"><section class="wrap"><h2>Panneaux</h2><p>La forme et la couleur donnent déjà la moitié de la réponse.</p>${Object.entries(
    FAM,
  )
    .map(
      ([k, n]) =>
        `<h3 style="margin-top:32px">${n}</h3><div class="signs">${SIGNS.filter((s) => s[2] === k)
          .map((s) => `<div>${sg(s[0])}${s[1]}</div>`)
          .join('')}</div>`,
    )
    .join('')}</section></div>`;
function dist() {
  const el = document.getElementById('spd');
  if (!el) return;
  const v = +el.value,
    d = v / 10,
    wet = document.getElementById('wet').checked,
    a = d * 3,
    b = (d * d - a) * (wet ? 2 : 1),
    m = 299;
  document.getElementById('spdt').textContent = v + ' km/h';
  const x = document.getElementById('d1'),
    y = document.getElementById('d2');
  x.style.width = (a / m) * 100 + '%';
  y.style.width = (b / m) * 100 + '%';
  x.textContent = a + ' m';
  y.textContent = b + ' m';
  document.getElementById('dt').textContent =
    `Environ ${a} m de réaction (bleu) et ${b} m de freinage (rouge), soit ${a + b} m pour s’arrêter.`;
}
