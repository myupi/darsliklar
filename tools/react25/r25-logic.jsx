// =============================================================================
// ЛОГИКА УРОКА 25 «useEffect: основы» (без JSX — проверяется в node). Проект «Kodi Run»: src/main.jsx со StrictMode и
// App.jsx (лавка: монеты, имя, кнопки «Sotib olish» и «Ism o'zgarsin»; у таймера — секунды). useEffect, массив, двойной
// запуск в npm run dev, очистка, таймеры, бесконечный цикл, document.title — движок курса (сверено с живыми Vite 8.4.3 +
// React 19.3.1, 17.12.2026; собранный сайт — vite build + preview).
// =============================================================================
const FROM = ' fr' + 'om ';
const EXD = 'export def' + 'ault ';
const MF = 'main.jsx', AF = 'App.jsx';
const lnOf = (lines, s) => lines.findIndex((x) => x.indexOf(s) >= 0) + 1;
const hasCyr = (v) => rxCyr(v);
const normV = (v) => String(v || '').trim().replace(/[“”„«»]/g, '"').replace(/[‘’]/g, "'");
const BUY = 'Sotib olish', NAME = "Ism o'zgarsin";

const MAIN = ["import { StrictMode }" + FROM + "'react'", "import { createRoot }" + FROM + "'react-dom/client'", "import App" + FROM + "'./App.jsx'", '',
  "createRoot(document.getElementById('root')).render(", '  <StrictMode>', '    <App />', '  </StrictMode>,', ')'];
const MAIN_SM = [6, 8];
const IMP2 = 'import { useState, useEffect }' + FROM + '"react";';
const IMP1 = 'import { useState }' + FROM + '"react";';

// Эффект строками (deps: null — без массива; иначе текст второго аргумента).
const fxL = (inner, deps) => ['useEffect(() => {'].concat(inner.map((x) => '  ' + x), [deps == null ? '});' : '}, ' + deps + ');']);
// App.jsx лавки: o.body — строки тела после useState; o.noName — без имени (заголовок Kodi Run, одна кнопка); o.price; o.who; o.coins.
function appOf(o) {
  o = o || {};
  const st = ['  const [coins, setCoins] = useState(' + (o.coins != null ? o.coins : 100) + ');'];
  if (!o.noName) st.push('  const [name, setName] = useState(' + JSON.stringify(o.who || 'Kodi') + ');');
  const btns = ['        <button onClick={() => setCoins(coins - ' + (o.price || 10) + ')}>' + BUY + '</button>'].concat(o.noName ? [] : ['        <button onClick={() => setName("Robo")}>' + NAME + '</button>']);
  return [o.imp || IMP2, '', 'function App() {'].concat(st, (o.body || []).map((x) => (x ? '  ' + x : '')), [
    '  return (', '    <div className="app">', o.noName ? '      <h1>Kodi Run</h1>' : '      <h1>{name}</h1>', '      <p className="coins">Tanga: {coins}</p>', '      <div className="btns">'],
  btns, ['      </div>', '    </div>', '  );', '}', '', EXD + 'App;']);
}
// Таймер похода: eff — строки внутри функции (с отступом в два пробела уже).
const secApp = (eff) => [IMP2, '', 'function App() {', '  const [seconds, setSeconds] = useState(0);'].concat(eff, [
  '  return (', '    <div className="app">', '      <h1>Sayohat</h1>', '      <p className="sec">{seconds} s</p>', '    </div>', '  );', '}', '', EXD + 'App;']);
const S8_LINES = ['  useEffect(() => {', '    const id = setInterval(() => {', '      setSeconds((s) => s + 1);', '    }, 1000);', '    return () => clearInterval(id);', '  }, []);'];
const S8_IND = ['  ', '    ', '      ', '    ', '    ', '  '];

// ── Проект и чтение страницы ─────────────────────────────────────────────────────────────
const PJ = new Map();
const projOf = (files, o) => {
  const k = JSON.stringify(files) + '\u0001' + JSON.stringify(o || {});
  let b = PJ.get(k);
  if (!b) { if (PJ.size > 80) PJ.clear(); b = rxProject(files, AF, Object.assign({ pkgs: [] }, o || {})); PJ.set(k, b); }
  return b;
};
const filesOf = (app) => ({ [AF]: app, [MF]: MAIN });
const isLive = (b) => !!(b && b.ok && !b.rt && !b.hang && b.tree);
const txtOf = (nd) => {
  if (!nd) return '';
  if (nd.t === 'text') return nd.v;
  if (nd.t === 'expr') return 'val' in nd ? (nd.val == null || typeof nd.val === 'boolean' || typeof nd.val === 'object' ? '' : String(nd.val)) : (nd.kids || []).map(txtOf).join('');
  return (nd.kids || []).map(txtOf).join('');
};
const elsOf = (b, tag) => { const out = []; const w = (n) => { if (!n) return; if (n.t === 'el' && n.tag === tag) out.push(n); (n.kids || []).forEach(w); (n.dkids || []).forEach(w); }; if (b && b.tree) w(b.tree); return out; };
const btnHix = (b, text) => { const bt = elsOf(b, 'button').find((x) => txtOf(x).trim() === text); const a = bt && bt.attrs.find((y) => y.name === 'onClick'); return a && a.value && typeof a.value === 'object' ? a.value.hix : null; };
// Нажатие без экрана: { rows, b } — новая сборка (или прежняя).
const pressSim = (b, text) => { const h = btnHix(b, text); if (h == null || !b.click) return { rows: [], b, none: true }; const rows = b.click(h, 'click', b.session()); return { rows, b: rows.next || b }; };
const logN = (rows, text) => rows.filter((r) => r.lvl === 'log' && r.text === text).length;
const NOT_ARR = /final argument that is not an array/;
// Открыть и нажать по списку: { b0, b, load, steps: [{ a, rows, title, n }] } (n — строк text после шага).
function runSim(files, acts, o, text) {
  const b0 = projOf(files, o);
  const load = (b0.warns || []).slice();
  const out = { b0, b: b0, load, steps: [], title: b0.title || 'kodi-run' };
  if (!isLive(b0)) return out;
  let b = b0;
  acts.forEach((a) => { const r = pressSim(b, a); b = r.b; out.steps.push({ a, rows: r.rows, title: b.title || 'kodi-run', n: text ? logN(r.rows, text) : 0 }); });
  out.b = b; out.title = b.title || 'kodi-run';
  return out;
}

// ── S1: document.title и console.log в теле ─────────────────────────────────────────────
const S1_APP = appOf({ imp: IMP1, noName: true, body: ['document.title = "Tanga: " + coins;', 'console.log("Sahifa ochildi");'] });
const S1_HL = [lnOf(S1_APP, 'document.title'), lnOf(S1_APP, 'console.log')];

// ── S2: первый useEffect ────────────────────────────────────────────────────────────────
const S2_APP = appOf({ noName: true, body: fxL(['console.log("Sahifa ochildi");'], '[]') });
const S2_HL = [lnOf(S2_APP, 'useEffect(() =>'), lnOf(S2_APP, '}, [])')];

// ── S3: массив зависимостей, три запуска ─────────────────────────────────────────────────
const S3_RUNS = [
  { k: 'none', app: appOf({ body: fxL(['console.log("Effekt ishladi");'], null) }), acts: ['B:' + BUY, 'B:' + NAME] },
  { k: 'empty', app: appOf({ body: fxL(['console.log("Effekt ishladi");'], '[]') }), acts: ['B:' + BUY, 'B:' + NAME] },
  { k: 'coins', app: appOf({ price: 50, body: fxL(['document.title = "Tanga: " + coins;', 'console.log("Effekt ishladi");'], '[coins]') }), acts: ['B:' + BUY, 'B:' + NAME] }
];
S3_RUNS.forEach((r) => { r.hl = lnOf(r.app, '});') || lnOf(r.app, '}, ['); });

// ── S4: поле ────────────────────────────────────────────────────────────────────────────
const S4_ACTS = [BUY, BUY, NAME];
const S4_R = [
  { slot: '  }, ¤);', w: 8, sample: '}, []);', tpl: (v) => appOf({ body: fxL(['console.log("Xush kelibsiz!");'], v) }), text: 'Xush kelibsiz!' },
  { slot: '  }, [¤]);', w: 8, sample: '}, [coins]);', tpl: (v) => appOf({ body: fxL(['document.title = "Tanga: " + coins;'], '[' + v + ']') }) }
];
S4_R.forEach((R) => { R.line = lnOf(R.tpl('¤'), '}, '); });
function s4Check(v0, r) {
  const v = normV(v0);
  if (!v) return { why: 'empty' };
  if (hasCyr(v)) return { why: 'cyr' };
  const R = S4_R[r];
  const files = filesOf(R.tpl(v));
  const sim = runSim(files, S4_ACTS, undefined, R.text);
  const b = sim.b0;
  const res = { files, lines: files[AF], b, sim };
  if (!b.ok) return Object.assign(res, { why: 'syntax' });
  if (b.rt) return Object.assign(res, { why: 'white' });
  if (r === 0) {
    if ((b.warns || []).some((w) => NOT_ARR.test(w.text))) return Object.assign(res, { why: 'obj' });
    const after = sim.steps.map((s) => s.n);
    const tot = after.reduce((a, x) => a + x, 0);
    if (!tot) return Object.assign(res, { why: v.replace(/\s+/g, '') === '[]' ? 'ok' : 'fill1' });
    if (after.every((x) => x > 0)) return Object.assign(res, { why: 'none' });
    return Object.assign(res, { why: /\bcoins\b/.test(v) ? 'coins' : 'other1' });
  }
  const t = sim.steps.map((s) => s.title);
  if (t[0] === 'Tanga: 90' && t[1] === 'Tanga: 80' && t[2] === 'Tanga: 80') return Object.assign(res, { why: 'ok' });
  const w = v.replace(/\s+/g, '');
  if (/^["'`]/.test(w)) return Object.assign(res, { why: 'str' });
  if (/^setCoins$/.test(w)) return Object.assign(res, { why: 'setter' });
  if (/^(name|setName)$/.test(w)) return Object.assign(res, { why: 'name' });
  return Object.assign(res, { why: w ? 'other2' : 'stuck' });
}

// ── S5: предсказание в собранном сайте ───────────────────────────────────────────────────
const s5App = (deps) => appOf({ body: fxL(['console.log("Effekt");'], deps) });
const S5_R = [
  { a: { deps: '[]', acts: [BUY, BUY, BUY] }, t: { deps: '[]', acts: [BUY, NAME, BUY] } },
  { a: { deps: null, acts: [BUY, BUY, BUY] }, t: { deps: null, acts: [BUY, BUY] } },
  { a: { deps: '[coins]', acts: [BUY, BUY, NAME] }, t: { deps: '[coins]', acts: [BUY, NAME, NAME] } }
];
const S5_OPTS = [1, 2, 3, 4];
const s5Count = (Q) => { const sim = runSim(filesOf(s5App(Q.deps)), Q.acts, { prod: true }, 'Effekt'); return logN(sim.load, 'Effekt') + sim.steps.reduce((a, s) => a + s.n, 0); };
const s5Right = (Q) => S5_OPTS.indexOf(s5Count(Q));

// ── S6: dev и build ─────────────────────────────────────────────────────────────────────
const S6_APP = S2_APP;

// ── S7: бесконечный цикл ────────────────────────────────────────────────────────────────
const S7_APP = appOf({ noName: true, body: fxL(['setCoins(coins + 1);'], null) });
const S7_HL = [lnOf(S7_APP, 'setCoins(coins + 1)'), lnOf(S7_APP, '});')];

// ── S8: сборка секундомера ──────────────────────────────────────────────────────────────
const S8_PIECES = [
  { id: 'p0', t: 'useEffect(() => {', place: 0 },
  { id: 'p1', t: 'const id = setInterval(() => {', place: 1 },
  { id: 'p2', t: 'setSeconds((s) => s + 1);', place: 2 },
  { id: 'x1', t: 'setSeconds(seconds + 1);', place: 2, why: 'stale' },
  { id: 'p3', t: '}, 1000);', place: 3 },
  { id: 'p4', t: 'return () => clearInterval(id);', place: 4 },
  { id: 'p5', t: '}, []);', place: 5 },
  { id: 'x2', t: '}, [seconds]);', place: 5, deps: true }
];
// Строки эффекта: k — сколько мест готово; set — текст для мест (по id кусочка); пустые места — «…».
const s8Eff = (picked) => S8_LINES.map((l, i) => (picked[i] != null ? S8_IND[i] + picked[i] : S8_IND[i] + '…'));
// Вариант с неверным кусочком: stale — секунды на месте; noClean — места 4 нет, конец эффекта сразу.
const s8Variant = (picked, kind) => {
  const p = S8_LINES.map((l, i) => (picked[i] != null ? S8_IND[i] + picked[i] : l));
  if (kind === 'stale') p[2] = '      setSeconds(seconds + 1);';
  if (kind === 'noClean') p.splice(4, 1);
  return secApp(p);
};

// ── S9: найди и почини ──────────────────────────────────────────────────────────────────
const S9_BODY1 = appOf({ body: ['document.title = "Tanga: " + coins;'] });
const S9_R = [
  {
    app: S9_BODY1, ln: lnOf(S9_BODY1, 'document.title'), acts: ['B:' + NAME, 'B:' + BUY], writes: 'body',
    fixes: [
      { t: '  useEffect(() => { document.title = "Tanga: " + coins; }, []);', w: 'fx' },
      { t: '  useEffect(() => { document.title = "Tanga: " + coins; }, [coins]);', ok: true, w: 'fx' },
      { t: '  useEffect(document.title = "Tanga: " + coins, [coins]);', w: 'fx' }
    ],
    check: ['B:' + BUY, 'B:' + NAME, 'B:' + NAME]
  },
  {
    app: appOf({ body: fxL(['document.title = "Tanga: " + coins;'], '[]') }), acts: ['B:' + BUY, 'B:' + BUY],
    fixes: [{ t: '  }, [name]);' }, { t: '  }, ["coins"]);' }, { t: '  }, [coins]);', ok: true }],
    check: ['B:' + BUY, 'B:' + BUY]
  },
  {
    app: secApp(S8_LINES.filter((l, i) => i !== 4)), ghost: true, wait: true,
    fixes: [{ t: '    clearInterval(id);' }, { t: '    return () => clearInterval(id);', ok: true }, { t: '    return clearInterval(id);' }]
  }
];
S9_R[1].ln = lnOf(S9_R[1].app, '}, [])');
S9_R[2].ln = lnOf(S9_R[2].app, '}, 1000)') + 1;
// Файл раунда с выбранной правкой (f — объект правки или null).
const s9App = (R, f) => {
  if (!f) return R.app;
  const a = R.app.slice();
  if (R.ghost) a.splice(R.ln - 1, 0, f.t);
  else a[R.ln - 1] = f.t;
  return a;
};
// Сколько раз записан заголовок вкладки (R1): в теле — каждая отрисовка (в dev дважды), в эффекте — когда эффект сработал.
const writesLoad = (b, kind) => (kind === 'body' ? (b.prod ? 1 : 2) : ((b.fxRan || []).length ? (b.prod ? 1 : 2) : 0));
const writesStep = (prev, next, kind) => (!next || next === prev ? 0 : kind === 'body' ? (next.prod ? 1 : 2) : ((next.fxRan || []).length ? 1 : 0));

// ── S10: свой профиль ───────────────────────────────────────────────────────────────────
const S10_KEYS = ['a', 'b', 'c'];
const S10_W = { a: 6, b: 20, c: 14 };
const S10_OK = { a: '[]', b: 'name + ": " + coins', c: '[name, coins]' };
const s10App = (f, who, coins) => [IMP2, '', 'function App() {', '  const [name, setName] = useState(' + JSON.stringify(who || 'Kodi') + ');', '  const [coins, setCoins] = useState(' + (coins || 100) + ');',
  '  useEffect(() => {', '    console.log("Profil ochildi");', '  }, ' + f.a + ');', '  useEffect(() => {', '    document.title = ' + f.b + ';', '  }, ' + f.c + ');',
  '  return (', '    <div className="app">', '      <h1>{name}</h1>', '      <p className="coins">Tanga: {coins}</p>', '      <div className="btns">',
  '        <button onClick={() => setCoins(coins - 10)}>' + BUY + '</button>', '        <button onClick={() => setName("Robo")}>' + NAME + '</button>', '      </div>', '    </div>', '  );', '}', '', EXD + 'App;'];
const S10_LN = { a: 8, b: 10, c: 11 };
const S10_TPL = s10App({ a: '¤a', b: '¤b', c: '¤c' });
const S10_ACTS = [BUY, NAME];
// Проверка: { why, f, files, b (собранный сайт), chk: { one, tab, noLoop } }.
function s10Check(f0, who) {
  const f = {};
  S10_KEYS.forEach((k) => { f[k] = normV(f0[k]).replace(/;\s*$/, ''); });
  if (S10_KEYS.some((k) => !f[k])) return { why: 'fill', f };
  if (S10_KEYS.some((k) => hasCyr(f[k]))) return { why: 'cyr', f };
  const files = filesOf(s10App(f, who));
  const dev = projOf(files);
  const res = { f, files, b: dev, chk: {} };
  if (!dev.ok) return Object.assign(res, { why: 'syntax' });
  if (dev.rt) return Object.assign(res, { why: 'white' });
  if (dev.fxNext || (dev.warns || []).some((w) => w.text === RX_FX_MAX)) return Object.assign(res, { why: 'loop' });
  if ((dev.warns || []).some((w) => NOT_ARR.test(w.text))) return Object.assign(res, { why: 'notArr' });
  const pr = runSim(files, S10_ACTS, { prod: true }, 'Profil ochildi');
  res.b = pr.b0;
  const one = logN(pr.load, 'Profil ochildi') + pr.steps.reduce((a, s) => a + s.n, 0) === 1;
  const t0 = pr.b0.title || '', t1 = pr.steps[0] ? pr.steps[0].title : '', t2 = pr.steps[1] ? pr.steps[1].title : '';
  const has = (t, nm, c) => t.indexOf(nm) >= 0 && new RegExp('(^|\\D)' + c + '(\\D|$)').test(t);
  const tab = has(t0, who, 100) && has(t1, who, 90) && has(t2, 'Robo', 90);
  res.chk = { one, tab, noLoop: true };
  if (!one) return Object.assign(res, { why: 'everyTime' });
  if (!has(t0, who, 100)) return Object.assign(res, { why: 'noBoth' });
  if (!tab) return Object.assign(res, { why: 'stuck' });
  // Скрыто: другое имя и монеты — заголовок по коробкам, а не по словам.
  const hid = runSim(filesOf(s10App(f, 'Zarina', 70)), S10_ACTS, { prod: true });
  const h = [hid.b0.title || ''].concat(hid.steps.map((s) => s.title));
  if (!(has(h[0], 'Zarina', 70) && has(h[1], 'Zarina', 60) && has(h[2], 'Robo', 60))) return Object.assign(res, { why: 'hidden' });
  return Object.assign(res, { why: 'ok' });
}
const s10Files = (f, who) => filesOf(s10App(f, who));
