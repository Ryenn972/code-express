/* Point d’entrée : affichage, chronomètre, clics et clavier */
const app = document.getElementById('app');
let last = '';
function draw() {
  app.innerHTML = { home, quiz, end, fiches }[session.v]();
  const k = session.v + (session.i ?? '');
  if (k !== last) {
    scrollTo(0, 0);
    last = k;
  }
  dist();
  tick();
}
function tick() {
  if (session.v !== 'quiz' || !session.end) return;
  const s = Math.max(0, Math.ceil((session.end - Date.now()) / 1000)),
    el = document.getElementById('time');
  if (el) {
    el.textContent = s + ' s';
    el.className = s <= 5 ? 'hot' : '';
  }
  if (s <= 0) session.mode === 'exam' ? validate() : finish();
}
setInterval(tick, 250);
app.addEventListener('input', (e) => {
  if (e.target.id === 'spd' || e.target.id === 'wet') dist();
});
app.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.go) start(d.go, d.t);
  else if (d.th) start('exp', d.th);
  else if (d.v) {
    session = { v: d.v };
    draw();
  } else if (d.k) pick(+d.k);
  else if ('ok' in d) validate();
  else if ('next' in d) next();
  else if ('reset' in d) {
    if (d.sure) {
      progress = { box: {}, ex: [], best: 0 };
      save();
      draw();
    } else {
      d.sure = 1;
      b.textContent = 'Confirmer l’effacement';
    }
  }
});
addEventListener('keydown', (e) => {
  if (session.v !== 'quiz' || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = 'abcd'.indexOf(e.key.toLowerCase()),
    n = k >= 0 && e.key.length === 1 ? k : +e.key - 1;
  if (n >= 0 && n < 4) {
    e.preventDefault();
    pick(n);
  } else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
    if (session.shown && session.mode !== 'sprint') next();
    else if (!session.shown && session.list[session.i].sel.length) validate();
  }
});
draw();
