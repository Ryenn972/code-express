/* Catalogue des questions et progression enregistrée dans le navigateur */
const shuf = (a) => {
  a = [...a];
  for (let i = a.length; i > 1; ) {
    const j = (Math.random() * i--) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const ALL = {};
QUESTIONS.forEach(([t, q, a, n, e, p]) => (ALL['q:' + t + ':' + q] = { t, q, a, n, e, p }));
SIGNS.forEach((s) => (ALL['s:' + s[0]] = { t: 'sign', q: 'Que signifie ce panneau ?', s, n: 1, e: s[3], p: sg(s[0]) }));
const IDS = Object.keys(ALL);

/* ---------- Mémoire ---------- */
const KEY = 'code-express-1';
let progress = { box: {}, ex: [], best: 0 };
try {
  progress = { ...progress, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
} catch {}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {}
};
const mark = (id, ok) => {
  progress.box[id] = ok ? Math.min(3, (progress.box[id] || 0) + 1) : -1;
  save();
};
const wrong = () => IDS.filter((i) => progress.box[i] === -1);
const rank = (ids) => shuf(ids).sort((a, b) => r(a) - r(b));
const r = (i) => (progress.box[i] === undefined ? 1 : progress.box[i] === -1 ? 0 : 1 + progress.box[i]);
