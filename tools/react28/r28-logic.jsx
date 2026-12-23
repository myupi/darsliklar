// =============================================================================
// ЛОГИКА УРОКА 28 «Загрузка и ошибки» (без JSX — проверяется в node). Проект «Kodi Run»: main.jsx со StrictMode и App.jsx —
// заголовок «Mehmonlar» в App, список гостей — компонент Guests того же файла (ранний return движок знает в компонентах);
// в S9 — News («Yangiliklar», posts). Сеть — переключатель урока «Internet: tez / sekin / yo'q» (API_NET в rx-api.jsx):
// sekin — ответ через 3 с, yo'q — «Network Error». Сверено с живыми Vite 8.4.3 + React 19.3.1 + axios 1.22.0 (17.12.2026).
// =============================================================================
const FROM = ' fr' + 'om ';
const EXD = 'export def' + 'ault ';
const MF = 'main.jsx', AF = 'App.jsx';
const lnOf = (lines, s) => lines.findIndex((x) => x.indexOf(s) >= 0) + 1;
const hasCyr = (v) => rxCyr(v);
const normV = (v) => String(v || '').trim().replace(/[“”„«»]/g, '"').replace(/[‘’]/g, "'");
const UURL = 'https://jsonplaceholder.typicode.com/users';
const PURL = 'https://jsonplaceholder.typicode.com/posts';
const PKGS = ['axios'];
const ERRT = 'Server javob bermadi';
const LOADT = 'Yuklanmoqda…';

const MAIN = ["import { StrictMode }" + FROM + "'react'", "import { createRoot }" + FROM + "'react-dom/client'", "import App" + FROM + "'./App.jsx'", '',
  "createRoot(document.getElementById('root')).render(", '  <StrictMode>', '    <App />', '  </StrictMode>,', ')'];
const IMP = 'import { useState, useEffect }' + FROM + '"react";';
const IMP_AX = 'import axios' + FROM + '"axios";';
const ST_U = '  const [users, setUsers] = useState([]);';
const ST_L = '  const [loading, setLoading] = useState(true);';
const ST_E = '  const [error, setError] = useState(null);';
const LIST_RET = ['  return (', '    <ul className="guests">', '      {users.map((u) => <li key={u.id}>{u.name}</li>)}', '    </ul>', '  );'];
const IF_L = (c) => ['  if (' + (c || 'loading') + ') {', '    return <p>' + LOADT + '</p>;', '  }'];
const IF_E = ['  if (error) {', '    return <p>{error}</p>;', '  }'];
const IF_EB = (fn) => ['  if (error) {', '    return <div className="err"><p>{error}</p><button onClick={' + (fn || 'loadUsers') + '}>Qayta urinish</button></div>;', '  }'];
const APP_FN = ['function App() {', '  return (', '    <div className="app">', '      <h1>Mehmonlar</h1>', '      <Guests />', '    </div>', '  );', '}'];
// Файл: компонент Guests (body — строки до return; ret — проверки и return), App ниже.
const fileOf = (body, ret, comp, app) => [IMP, IMP_AX, '', 'function ' + (comp || 'Guests') + '() {'].concat(body, ret || LIST_RET, ['}', ''], app || APP_FN, ['', EXD + 'App;']);
const effOf = (inner) => ['  useEffect(() => {'].concat(inner, ['  }, []);']);
const getL = (url) => '    axios.get("' + (url || UURL) + '")';

// S1 — страница Урока 27 (без загрузки и ошибки).
const S1_APP = fileOf([ST_U].concat(effOf([getL(), '      .then((res) => setUsers(res.data));'])));
// S2 — загрузка; S3 — catch и ошибка.
const THEN_L = '      .then((res) => { setUsers(res.data); setLoading(false); })';
const CATCH_L = '      .catch((err) => { setError("' + ERRT + '"); setLoading(false); });';
const S2_APP = fileOf([ST_U, ST_L].concat(effOf([getL(), THEN_L.replace(/\)$/, ');')])), IF_L().concat(LIST_RET));
const S3_APP = fileOf([ST_U, ST_L, ST_E].concat(effOf([getL(), THEN_L, CATCH_L])), IF_L().concat(IF_E, LIST_RET));
const S2_HL = [lnOf(S2_APP, 'useState(true)'), lnOf(S2_APP, 'setLoading(false)'), lnOf(S2_APP, 'if (loading)'), lnOf(S2_APP, LOADT)];
const S3_HL = [lnOf(S3_APP, '.catch('), lnOf(S3_APP, 'if (error)'), lnOf(S3_APP, 'return <p>{error}')];
// S5 — finally и loadUsers, кнопка «Qayta urinish».
const LOADF = (o) => ['  function loadUsers() {', '    setLoading(true);'].concat(o.noReset ? [] : ['    setError(null);'], [getL(o.url), o.then || '      .then((res) => setUsers(res.data))', o.catch || '      .catch((err) => setError("' + ERRT + '"))', o.fin || '      .finally(() => setLoading(false));', '  }']);
const EFF_LOAD = effOf(['    loadUsers();']);
const S5_APP = fileOf([ST_U, ST_L, ST_E].concat(LOADF({}), EFF_LOAD), IF_L().concat(IF_EB(), LIST_RET));
const S5_HL = { fin: lnOf(S5_APP, '.finally('), fn: lnOf(S5_APP, 'function loadUsers'), reset: lnOf(S5_APP, 'setError(null)'), btn: lnOf(S5_APP, 'Qayta urinish') };

// ── Сборка с режимом сети (кеш по режиму), прогон без экрана ─────────────────────────────────────────────
// Режим сети на время сборки (запросы при открытии берут ответ сразу), потом прежний: им правит переключатель экрана.
const withNet = (mode, f) => { const pv = API_NET.mode; API_NET.mode = mode || 'fast'; try { return f(); } finally { API_NET.mode = pv; } };
const PJ = new Map();
const buildOf = (files, mode, o) => {
  const k = (mode || 'fast') + '\u0001' + JSON.stringify(files) + '\u0001' + JSON.stringify(o || {});
  let b = PJ.get(k);
  if (!b) { if (PJ.size > 80) PJ.clear(); b = withNet(mode, () => rxProject(files, AF, Object.assign({ pkgs: PKGS }, o || {}))); PJ.set(k, b); }
  return b;
};
const freshOf = (files, mode, o) => withNet(mode, () => rxProject(files, AF, Object.assign({ pkgs: PKGS }, o || {})));
const filesOf = (app) => ({ [AF]: app, [MF]: MAIN });
const isLive = (b) => !!(b && b.ok && !b.rt && !b.hang && b.tree);
const txtOf = (nd) => {
  if (!nd) return '';
  if (nd.t === 'text') return nd.v;
  if (nd.t === 'expr') return 'val' in nd ? (nd.val == null || typeof nd.val === 'boolean' || typeof nd.val === 'object' ? '' : String(nd.val)) : (nd.kids || []).map(txtOf).join('');
  return (nd.kids || []).concat(nd.dkids || []).map(txtOf).join(' ');
};
const elsOf = (b, tag) => { const out = []; const w = (n) => { if (!n) return; if (n.t === 'el' && n.tag === tag) out.push(n); (n.kids || []).forEach(w); (n.dkids || []).forEach(w); }; if (b && b.tree) w(b.tree); return out; };
const btnOf = (nd) => { if (!nd) return null; if (nd.t === 'el' && nd.tag === 'button') { const a = nd.attrs.find((x) => x.name === 'onClick'); if (a && a.value && a.value.hix != null) return a.value.hix; } for (const k of (nd.kids || []).concat(nd.dkids || [])) { const r = btnOf(k); if (r != null) return r; } return null; };
// Что на странице: white | loading | error | list | empty.
const viewKind = (b, err) => {
  if (!b || b.rt || b.hang || b.overlay) return 'white';
  const t = txtOf(b.tree);
  if (t.indexOf(LOADT) >= 0) return 'loading';
  if (t.indexOf(err || ERRT) >= 0) return 'error';
  if (elsOf(b, 'li').length || elsOf(b, 'h3').length) return 'list';
  return 'empty';
};
// Прогон: mode — сеть при открытии; plan — [ms] (подождать), 'net:<режим>', 'click' (кнопка страницы). Снимки после шагов.
function simRun(files, mode, plan) {
  const pv = API_NET.mode;
  let b = freshOf(files, mode);
  API_NET.mode = mode || 'fast';
  if (b.fxReset) b.fxReset();
  let t = 0, sess = b.session ? b.session() : null;
  const rows = (b.warns || []).slice();
  const shots = [];
  const tick = (ms) => {
    const end = t + ms;
    while (t < end) {
      t += 50;
      if (!isLive(b) || !b.fxBox) break;
      if (b.fxNext) { const r = b.fxNext(); rows.push(...r.rows); if (!r.b) break; b = r.b; sess = b.session ? b.session() : null; continue; }
      const r = rxTick(b, t);
      rows.push(...r.rows);
      if (r.b && r.b !== b) { b = r.b; sess = b.session ? b.session() : null; }
    }
  };
  (plan || [1500]).forEach((s) => {
    if (typeof s === 'number') { tick(s); shots.push({ t, kind: viewKind(b), b }); return; }
    if (s.indexOf('net:') === 0) { API_NET.mode = s.slice(4); return; }
    if (s === 'click') {
      const h = isLive(b) ? btnOf(b.tree) : null;
      if (h == null) { shots.push({ t, kind: 'nobtn', b }); return; }
      RX_CLICK.t = t;
      const r = b.click(h, 'click', sess);
      rows.push(...r);
      if (r.next) { b = r.next; sess = b.session ? b.session() : null; }
    }
  });
  const net = (b && b.fxBox && b.fxBox.reg.net) || [];
  API_NET.mode = pv;
  return { b, rows, shots, net };
}

// ── S4: поле ──────────────────────────────────────────────────────────────────────────────
// R1 .¤((err) => …) → catch (then — при «tez» текст ошибки; error / Catch — «is not a function», белая страница);
// R2 if (¤) { return <p>Yuklanmoqda…</p>; } → loading (!loading, error, setLoading, "loading"). Скрыто — адрес 404.
const S4_R = [
  { at: '.catch(', line: (v) => '      .' + v + '((err) => { setError("' + ERRT + '"); setLoading(false); });', slot: '      .¤((err) => { setError("' + ERRT + '"); setLoading(false); });', w: 6, sample: '.catch((err) => …)' },
  { at: 'if (loading)', line: (v) => '  if (' + v + ') {', slot: '  if (¤) {', w: 8, sample: 'if (loading) {' }
];
const s4App = (r, v, url) => S3_APP.map((x, i) => (i + 1 === lnOf(S3_APP, S4_R[r].at) ? S4_R[r].line(v) : x)).map((x) => (url ? x.replace(UURL, url) : x));
// Проверка: runs — [{ mode, kinds }] для таблицы под окном.
function s4Check(v0, r) {
  const v = normV(v0).replace(/;+$/, '').replace(/^\./, '');
  if (!v) return { why: 'empty' };
  if (hasCyr(v)) return { why: 'cyr' };
  const lines = s4App(r, v);
  const files = filesOf(lines);
  const out = { v, lines };
  const L0 = freshOf(files, 'fast');
  if (L0.overlay) return Object.assign(out, { why: 'syntax', mode: 'fast' });
  if (r === 0) {
    const fast = simRun(files, 'fast', [1500]).shots[0].kind;
    const off = simRun(files, 'off', [1500]).shots[0].kind;
    out.runs = [{ mode: 'fast', kind: fast, ok: fast === 'list' }, { mode: 'off', kind: off, ok: off === 'error' }];
    out.mode = fast !== 'list' ? 'fast' : 'off';
    if (fast === 'white') return Object.assign(out, { why: /^catch$/i.test(v) ? 'case' : 'error' });
    if (v === 'then' || (fast === 'error' && off !== 'error')) return Object.assign(out, { why: 'then' });
    if (fast !== 'list' || off !== 'error') return Object.assign(out, { why: 'other' });
    const hid = simRun(filesOf(s4App(r, v, UURL.replace('users', 'userz'))), 'fast', [1500]).shots[0].kind;
    return Object.assign(out, { why: hid === 'error' ? 'ok' : 'other' });
  }
  const slow = simRun(files, 'slow', [1000, 3500]).shots.map((x) => x.kind);
  const off = simRun(files, 'off', [1500]).shots[0].kind;
  out.runs = [{ mode: 'slow', kind: slow[0], ok: slow[0] === 'loading' }, { mode: 'slow', kind: slow[1], ok: slow[1] === 'list', late: true }, { mode: 'off', kind: off, ok: off === 'error' }];
  out.mode = 'slow';
  if (slow[0] === 'white') return Object.assign(out, { why: 'syntax' });
  if (/^setLoading$/.test(v)) return Object.assign(out, { why: 'setter' });
  if (/^["'`]/.test(v)) return Object.assign(out, { why: 'str' });
  if (/^!\s*loading$/.test(v)) return Object.assign(out, { why: 'not' });
  if (v === 'error') return Object.assign(out, { why: 'errorCond' });
  if (slow[0] === 'loading' && slow[1] === 'loading' && off === 'loading') return Object.assign(out, { why: 'always' });
  if (slow[0] === 'loading' && slow[1] === 'list' && off === 'error') return Object.assign(out, { why: 'ok' });
  if (slow[0] !== 'loading') return Object.assign(out, { why: slow[1] === 'loading' ? 'not' : 'other' });
  return Object.assign(out, { why: slow[1] === 'loading' ? 'setter' : 'other' });
}

// ── S6: предсказание ──────────────────────────────────────────────────────────────────────
const NOFALSE_L = '      .then((res) => setUsers(res.data))';
const S6_APP = {
  noFalse: fileOf([ST_U, ST_L].concat(effOf([getL(), NOFALSE_L + ';'])), IF_L().concat(LIST_RET)),
  withFalse: S2_APP,
  e404: fileOf([ST_U, ST_L, ST_E].concat(effOf([getL(UURL.replace('users', 'userz')), THEN_L, CATCH_L])), IF_L().concat(IF_E, LIST_RET)),
  off: S3_APP,
  thenOnly: fileOf([ST_U, ST_L, ST_E].concat(effOf([getL(), THEN_L, '      .catch((err) => setError("' + ERRT + '"));'])), IF_L().concat(IF_E, LIST_RET)),
  catchOnly: fileOf([ST_U, ST_L, ST_E].concat(effOf([getL(), NOFALSE_L, CATCH_L])), IF_L().concat(IF_E, LIST_RET))
};
const S6_HL = { noFalse: '.then(', withFalse: 'setLoading(false)', e404: 'userz', off: '.catch(', thenOnly: '.catch(', catchOnly: '.then(' };
const S6_OPTS = ['list', 'loading', 'error', 'white'];
const S6_R = [
  { a: { app: 'noFalse', mode: 'fast' }, t: { app: 'withFalse', mode: 'fast' } },
  { a: { app: 'e404', mode: 'fast' }, t: { app: 'off', mode: 'off' }, why: true },
  { a: { app: 'thenOnly', mode: 'off' }, t: { app: 'catchOnly', mode: 'fast' } }
];
const s6Right = (Q) => S6_OPTS.indexOf(simRun(filesOf(S6_APP[Q.app]), Q.mode, [2000]).shots[0].kind);

// ── S7: сборка трёх видов ─────────────────────────────────────────────────────────────────
const S7_BODY = [ST_U, ST_L, ST_E].concat(effOf([getL(), THEN_L, CATCH_L]));
const S7_PIECES = [
  { id: 'p0', t: 'if (loading) {', place: 0 },
  { id: 'x0', t: 'if (users) {', place: 0, why: 'usersCond' },
  { id: 'y0', t: 'if (!loading) {', place: 0, why: 'not' },
  { id: 'p1', t: 'return <p>' + LOADT + '</p>;', place: 1 },
  { id: 'p2', t: '}', place: 2 },
  { id: 'p3', t: 'if (error) {', place: 3 },
  { id: 'p4', t: 'return <p>{error}</p>;', place: 4 },
  { id: 'p5', t: '}', place: 5 },
  { id: 'p6', t: 'return ( <ul>…</ul> );', place: 6, block: true }
];
const S7_IND = ['  ', '    ', '  ', '  ', '    ', '  '];
const s7Lines = (picked) => {
  const top = picked.slice(0, 6).map((t, i) => S7_IND[i] + t);
  while (top.length < 6) top.push(S7_IND[top.length] + '…');
  return fileOf(S7_BODY, top.concat(picked.length > 6 ? LIST_RET : ['  …']));
};
const S7_LN0 = 4 + S7_BODY.length + 1;
// Неверный кусочек на месте (остальные — верные): видно, что он даёт.
const s7Variant = (why) => {
  const good = S7_PIECES.filter((x) => !x.why).map((x) => x.t);
  const bad = S7_PIECES.find((x) => x.why === why);
  return s7Lines(good.map((t, i) => (i === bad.place ? bad.t : t)));
};

// ── S8: найди и почини ─────────────────────────────────────────────────────────────────────
// R1 нет .catch (yo'q — вечная загрузка; строка-пустышка после then), R2 finally ставит true, R3 повтор не сбрасывает ошибку
// (пустышка после setLoading(true)). ln — строка поломки; у пустышки правка встаёт на её место.
const S8_R = [
  { mode: 'off', ghost: true, app: fileOf([ST_U, ST_L, ST_E].concat(effOf([getL(), THEN_L])), IF_L().concat(IF_E, LIST_RET)),
    fixes: [
      { t: '      .then((err) => { setError("' + ERRT + '"); setLoading(false); });' },
      { t: CATCH_L, ok: true },
      { t: '      .finally((err) => setError("' + ERRT + '"));' }] },
  { mode: 'fast', app: fileOf([ST_U, ST_L, ST_E].concat(LOADF({ fin: '      .finally(() => setLoading(true));' }), EFF_LOAD), IF_L().concat(IF_EB(), LIST_RET)),
    fixes: [
      { t: '      .finally(() => setError(null));' },
      { t: '      .finally(() => setLoading(false));', ok: true },
      { t: '      .finally(() => setUsers([]));' }] },
  { mode: 'off', retry: true, ghost: true, app: fileOf([ST_U, ST_L, ST_E].concat(LOADF({ noReset: true }), EFF_LOAD), IF_L().concat(IF_EB(), LIST_RET)),
    fixes: [
      { t: '    setLoading(false);' },
      { t: '    setUsers([]);' },
      { t: '    setError(null);', ok: true }] }
];
S8_R[0].ln = lnOf(S8_R[0].app, '.then(') + 1;
S8_R[1].ln = lnOf(S8_R[1].app, '.finally(');
S8_R[2].ln = lnOf(S8_R[2].app, 'setLoading(true)') + 1;
const s8App = (R, f) => {
  if (!f) return R.app;
  const a = R.app.slice();
  if (R.ghost) a.splice(R.ln - 1, 0, f.t);
  else a[R.ln - 1] = f.t;
  return a;
};
// Итог прогона раунда: что видно (retry — после «yo'q» включаем «tez» и жмём «Qayta urinish»).
const s8Kind = (R, f) => {
  const files = filesOf(s8App(R, f));
  if (R.retry) { const s = simRun(files, 'off', [1500, 'net:fast', 'click', 1500]); return s.shots[s.shots.length - 1].kind; }
  return simRun(files, R.mode, [2000]).shots[0].kind;
};

// ── S9: свой «Yangiliklar» ─────────────────────────────────────────────────────────────────
// Поля: a — useState(¤) у loading, b — строка сброса ошибки в loadPosts, c — .¤(…) ошибки, d — .¤(…) конца, e — if (¤),
// f — onClick={¤} кнопки. Проверка — четыре прогона: sekin, yo'q, yo'q → tez и «Qayta urinish», адрес с опечаткой.
const S9_KEYS = ['a', 'b', 'c', 'd', 'e', 'f'];
const S9_NEED = ['a', 'c', 'd', 'e', 'f'];
const S9_OK = { a: 'true', b: 'setError(null);', c: 'catch', d: 'finally', e: 'loading', f: 'loadPosts' };
const S9_W = { a: 5, b: 15, c: 6, d: 8, e: 8, f: 10 };
const NEWS_ERR = 'Yangiliklar kelmadi';
const CARDS = ['      {posts.map((p) => (', '        <div className="card" key={p.id}>', '          <h3>{p.title}</h3>', '          <p>{p.body}</p>', '        </div>', '      ))}'];
const NEWS_APP = ['function App() {', '  return (', '    <div className="app">', '      <h1>Yangiliklar</h1>', '      <News />', '    </div>', '  );', '}'];
const s9Lines = (v, open, url) => {
  const g = (k) => (open ? '¤' + k : v[k] || '');
  const body = ['  const [posts, setPosts] = useState([]);', '  const [loading, setLoading] = useState(' + g('a') + ');', ST_E, '  function loadPosts() {', '    setLoading(true);'];
  const b = g('b');
  if (b) body.push('    ' + b);
  body.push('    axios.get("' + (url || PURL) + '")', '      .then((res) => setPosts(res.data.slice(0, 5)))', '      .' + g('c') + '((err) => setError("' + NEWS_ERR + '"))', '      .' + g('d') + '(() => setLoading(false));', '  }');
  const ret = ['  if (' + g('e') + ') {', '    return <p>' + LOADT + '</p>;', '  }', '  if (error) {', '    return <div className="err"><p>{error}</p><button onClick={' + g('f') + '}>Qayta urinish</button></div>;', '  }', '  return (', '    <div className="news">'].concat(CARDS, ['    </div>', '  );']);
  return fileOf(body.concat(effOf(['    loadPosts();'])), ret, 'News', NEWS_APP);
};
// Проверка: { why, runs, checks } — why: ok | empty | cyr | syntax | white | then | blank | forever | stuck | retry | other.
function s9Check(v0) {
  const v = {};
  S9_KEYS.forEach((k) => { v[k] = normV(v0[k]).replace(/^\./, ''); });
  if (v.b && !/;$/.test(v.b)) v.b += ';';
  ['c', 'd', 'e', 'f'].forEach((k) => { v[k] = v[k].replace(/;+$/, ''); });
  if (S9_NEED.some((k) => !v[k])) return { why: 'empty', v };
  if (S9_KEYS.some((k) => hasCyr(v[k]))) return { why: 'cyr', v };
  const lines = s9Lines(v);
  const files = filesOf(lines);
  const out = { v, lines };
  const L0 = freshOf(files, 'fast');
  if (L0.overlay) return Object.assign(out, { why: 'syntax' });
  const k = (s) => s.shots.map((x) => viewKind(x.b, NEWS_ERR));
  const slow = k(simRun(files, 'slow', [1000, 3600]));
  const off = k(simRun(files, 'off', [1500]))[0];
  const rt = simRun(files, 'off', [1500, 'net:fast', 'click', 1500]);
  const retry = rt.shots.length ? viewKind(rt.shots[rt.shots.length - 1].b, NEWS_ERR) : 'white';
  const typo = k(simRun(filesOf(s9Lines(v, false, PURL.replace('posts', 'postz'))), 'fast', [1500]))[0];
  out.runs = [{ mode: 'slow', kind: slow[0], ok: slow[0] === 'loading' }, { mode: 'slow', kind: slow[1], ok: slow[1] === 'list', late: true }, { mode: 'off', kind: off, ok: off === 'error' }, { mode: 'retry', kind: retry, ok: retry === 'list' }];
  out.checks = { load: slow[0] === 'loading', err: off === 'error' && typo === 'error', retry: retry === 'list', clean: slow[1] === 'list' && retry === 'list' };
  if (slow[0] === 'white' || slow[1] === 'white' || off === 'white') return Object.assign(out, { why: 'white' });
  if (v.c === 'then') return Object.assign(out, { why: 'then' });
  if (slow[0] !== 'loading') return Object.assign(out, { why: 'blank' });
  if (off === 'loading') return Object.assign(out, { why: 'forever' });
  if (slow[1] !== 'list') return Object.assign(out, { why: slow[1] === 'loading' ? 'stuck' : 'other' });
  if (off !== 'error') return Object.assign(out, { why: 'other' });
  if (retry !== 'list') return Object.assign(out, { why: 'retry' });
  if (typo !== 'error') return Object.assign(out, { why: 'other' });
  return Object.assign(out, { why: 'ok' });
}
