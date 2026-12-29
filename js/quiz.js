/* Déroulement d’une session : tirage, validation, passage à la suite, résultats */
let session = { v: 'home' };
const make = (id) => {
  const x = ALL[id];
  if (x.s) {
    const f = shuf(SIGNS.filter((s) => s !== x.s && s[2] === x.s[2])),
      g = shuf(SIGNS.filter((s) => s[2] !== x.s[2]));
    return { id, o: shuf([x.s[1], ...[...f, ...g].slice(0, 3).map((s) => s[1])]), sel: [] };
  }
  return { id, o: shuf(x.a), sel: [] };
};
const good = (it) => {
  const x = ALL[it.id];
  return x.s ? [x.s[1]] : x.a.slice(0, x.n);
};
const right = (it) => {
  const g = good(it);
  return g.length === it.sel.length && g.every((a) => it.sel.includes(a));
};
function start(mode, theme) {
  let ids;
  if (mode === 'exam') {
    const s = shuf(IDS.filter((i) => i[0] === 's')).slice(0, 8);
    ids = shuf([...s, ...shuf(IDS.filter((i) => i[0] === 'q')).slice(0, 32)]);
  } else if (mode === 'sprint') ids = shuf(IDS.filter((i) => i[0] === 's'));
  else if (mode === 'err') ids = shuf(wrong()).slice(0, 20);
  else if (theme) ids = rank(IDS.filter((i) => ALL[i].t === theme)).slice(0, 10);
  else {
    const p = rank(IDS),
      s = p.filter((i) => i[0] === 's').slice(0, 3);
    ids = shuf([...s, ...p.filter((i) => i[0] === 'q').slice(0, 7)]);
  }
  if (!ids.length) return;
  session = {
    v: 'quiz',
    mode,
    theme,
    i: 0,
    list: ids.map(make),
    shown: false,
    end: mode === 'exam' ? Date.now() + 20000 : mode === 'sprint' ? Date.now() + 60000 : 0,
  };
  draw();
}
function validate() {
  const it = session.list[session.i];
  if (session.shown) return;
  const ok = right(it);
  it.ok = ok;
  mark(it.id, ok);
  if (session.mode === 'exam') return next();
  session.shown = true;
  if (session.mode === 'sprint') {
    draw();
    const n = session.i,
      s = session;
    setTimeout(
      () => {
        if (session === s && session.v === 'quiz' && session.i === n) next();
      },
      ok ? 350 : 1600,
    );
    return;
  }
  if (!ok && !it.again)
    session.list.splice(Math.min(session.i + 4, session.list.length), 0, { ...make(it.id), again: true });
  draw();
}
function next() {
  session.i++;
  session.shown = false;
  if (session.i >= session.list.length) return finish();
  if (session.mode === 'exam') session.end = Date.now() + 20000;
  draw();
}
function finish() {
  const d = session.list.filter((i) => i.ok !== undefined);
  session.v = 'end';
  if (session.mode === 'exam') {
    progress.ex.push(d.filter((i) => i.ok).length);
    save();
  }
  if (session.mode === 'sprint') {
    session.rec = d.filter((i) => i.ok).length > progress.best;
    progress.best = Math.max(progress.best, d.filter((i) => i.ok).length);
    save();
  }
  draw();
}
function pick(k) {
  const it = session.list[session.i];
  if (session.shown || !it || it.o[k] === undefined) return;
  const a = it.o[k],
    multi = good(it).length > 1;
  if (multi) it.sel = it.sel.includes(a) ? it.sel.filter((x) => x !== a) : [...it.sel, a];
  else it.sel = [a];
  if (!multi && session.mode !== 'exam') validate();
  else draw();
}
