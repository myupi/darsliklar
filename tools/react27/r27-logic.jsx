// =============================================================================
// ЛОГИКА УРОКА 27 «Axios» (без JSX — проверяется в node). Проект «Kodi Run»: src/main.jsx со StrictMode и App.jsx —
// страница «Mehmonlar» (гости с учебного JSONPlaceholder, rx-api.jsx), в S7 — страница одного гостя /user/:id (react-router),
// в S9 — «Yangiliklar» (posts). axios — движок курса (с Урока 27): запрос — таймер прогона эффектов, ответ — по часам окна;
// сверено с живыми Vite 8.4.3 + React 19.3.1 + axios 1.22.0 (17.12.2026).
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
const NEW_GUEST = { id: 11, name: 'Aziza Karimova', username: 'Aziza', email: 'aziza@kodi.uz' };

const MAIN = ["import { StrictMode }" + FROM + "'react'", "import { createRoot }" + FROM + "'react-dom/client'", "import App" + FROM + "'./App.jsx'", '',
  "createRoot(document.getElementById('root')).render(", '  <StrictMode>', '    <App />', '  </StrictMode>,', ')'];
const MAIN_R = ["import { StrictMode }" + FROM + "'react'", "import { createRoot }" + FROM + "'react-dom/client'", "import { BrowserRouter }" + FROM + "'react-router'", "import App" + FROM + "'./App.jsx'", '',
  "createRoot(document.getElementById('root')).render(", '  <StrictMode>', '    <BrowserRouter>', '      <App />', '    </BrowserRouter>', '  </StrictMode>,', ')'];
const IMP = 'import { useState, useEffect }' + FROM + '"react";';
const IMP_AX = 'import axios' + FROM + '"axios";';
const LIST = ['      <ul className="guests">', '        {users.map((u) => <li key={u.id}>{u.name}</li>)}', '      </ul>'];
// App.jsx: body — строки тела (с отступом), jsx — строки внутри <div className="app"> после заголовка.
const appOf = (body, jsx, h1) => [IMP, IMP_AX, '', 'function App() {'].concat(body, ['  return (', '    <div className="app">', '      <h1>' + (h1 || 'Mehmonlar') + '</h1>'], jsx || [], ['    </div>', '  );', '}', '', EXD + 'App;']);
const getL = (cb, url) => ['    axios.get("' + (url || UURL) + '")', '      .then((res) => {', '        ' + cb, '      });'];
const effOf = (inner, deps) => ['  useEffect(() => {'].concat(inner, ['  }, ' + deps + ');']);

// S1 — массив гостей вписан руками (копия JSON из браузера).
const S1_APP = ['const guests = ['].concat(API_USERS.map((u, i) => '  { id: ' + u.id + ', name: ' + JSON.stringify(u.name) + ' }' + (i < API_USERS.length - 1 ? ',' : '')), ['];', '', 'function App() {', '  return (', '    <div className="app">', '      <h1>Mehmonlar</h1>',
  '      <ul className="guests">', '        {guests.map((g) => <li key={g.id}>{g.name}</li>)}', '      </ul>', '    </div>', '  );', '}', '', EXD + 'App;']);
// S2 — первый запрос; S3 — без then (Promise); S5 — ответ в состоянии и на странице.
const S2_APP = appOf(effOf(getL('console.log(res.data);'), '[]'));
const S2_HL = { imp: lnOf(S2_APP, 'import axios'), get: lnOf(S2_APP, 'axios.get('), then: lnOf(S2_APP, '.then('), fx: lnOf(S2_APP, 'useEffect(') };
const S3_APP = appOf(effOf(['    const users = axios.get("' + UURL + '");', '    console.log(users);'], '[]'));
const S3_HL = [lnOf(S3_APP, 'const users'), lnOf(S3_APP, 'console.log(users)')];
const S5_APP = appOf(['  const [users, setUsers] = useState([]);'].concat(effOf(getL('setUsers(res.data);'), '[]')), LIST);
const S5_HL = [lnOf(S5_APP, 'useState([])'), lnOf(S5_APP, 'setUsers(res.data)'), lnOf(S5_APP, 'users.map')];

// ── Проект, прогон по часам без экрана ────────────────────────────────────────────────────
const PJ = new Map();
const projOf = (files, o) => {
  const k = JSON.stringify(files) + '\u0001' + JSON.stringify(o || {});
  let b = PJ.get(k);
  if (!b) { if (PJ.size > 80) PJ.clear(); b = rxProject(files, AF, Object.assign({ pkgs: PKGS }, o || {})); PJ.set(k, b); }
  return b;
};
const filesOf = (app, main) => ({ [AF]: app, [MF]: main || MAIN });
const isLive = (b) => !!(b && b.ok && !b.rt && !b.hang && b.tree);
const txtOf = (nd) => {
  if (!nd) return '';
  if (nd.t === 'text') return nd.v;
  if (nd.t === 'expr') return 'val' in nd ? (nd.val == null || typeof nd.val === 'boolean' || typeof nd.val === 'object' ? '' : String(nd.val)) : (nd.kids || []).map(txtOf).join('');
  return (nd.kids || []).map(txtOf).join('');
};
const elsOf = (b, tag) => { const out = []; const w = (n) => { if (!n) return; if (n.t === 'el' && n.tag === tag) out.push(n); (n.kids || []).forEach(w); (n.dkids || []).forEach(w); }; if (b && b.tree) w(b.tree); return out; };
// Страница открывается заново и живёт ms (по 50 мс): { b, rows, net, load } — сборка в конце, строки консоли, запросы.
// Свежая сборка (не из кеша): тики меняют реестр эффектов сборки, окно урока держит свою.
function runAx(files, o, ms) {
  let b = rxProject(files, AF, Object.assign({ pkgs: PKGS }, o || {}));
  const load = b;
  if (b.fxReset) b.fxReset();
  const rows = (b.warns || []).slice();
  if (!isLive(b)) return { b, rows, net: [], load };
  for (let t = 50; t <= (ms || 1500); t += 50) {
    if (b.fxNext) { const r = b.fxNext(); rows.push(...r.rows); if (!r.b) break; b = r.b; continue; }
    if (!b.fxBox || !b.fxBox.reg.timers.length) break;
    const r = rxTick(b, t);
    rows.push(...r.rows);
    if (!r.b) break;
    b = r.b;
    if (!isLive(b)) break;
  }
  const net = (b.fxBox && b.fxBox.reg.net) || (load.fxBox && load.fxBox.reg.net) || [];
  return { b, rows, net, load };
}
const firstLog = (rows) => { const x = rows.find((r) => r.lvl === 'log'); return x ? x.text : null; };
const errOf = (rows) => { const x = rows.find((r) => r.lvl === 'error'); return x ? x.text : ''; };
const ARR10 = '(10) [' + Array.from({ length: 10 }, () => '{…}').join(', ') + ']';

// ── S4: поле ──────────────────────────────────────────────────────────────────────────────
// R1 axios.¤(url) → get (post — другой запрос: 201 и { id: 11 }; Get — регистр; fetch и прочее — нет такой функции).
// R2 console.log(¤) → res.data (res — весь ответ; users — нет такой коробки; res.json — undefined). Скрыто — другой адрес.
const S4_R = [
  { line: (v) => '    axios.' + v + '("' + UURL + '")', at: 'axios.get(', slot: '    axios.¤("' + UURL + '")', w: 6, sample: 'get', ok: (v) => v === 'get' },
  { line: (v) => '        console.log(' + v + ');', at: 'console.log(res.data)', slot: '        console.log(¤);', w: 9, sample: 'res.data', ok: (v) => /^res\s*\.\s*data$/.test(v) }
];
const s4App = (r, v, url) => S2_APP.map((x, i) => (i + 1 === lnOf(S2_APP, S4_R[r].at) ? S4_R[r].line(v) : x)).map((x) => (url ? x.replace(UURL, url) : x));
function s4Check(v0, r) {
  const v = normV(v0).replace(/;+$/, '');
  if (!v) return { why: 'empty' };
  if (hasCyr(v)) return { why: 'cyr' };
  const lines = s4App(r, v);
  const sim = runAx(filesOf(lines), {}, 1200);
  const out = Object.assign({ lines, sim, b: sim.b }, {});
  const white = sim.b && sim.b.rt ? sim.b.rt.text : '';
  const e = errOf(sim.rows);
  const log1 = firstLog(sim.rows);
  if (sim.b && sim.b.overlay) return Object.assign(out, { why: 'syntax' });
  if (r === 0) {
    if (v === 'post') return Object.assign(out, { why: 'post' });
    if (/is not a function/.test(white)) return Object.assign(out, { why: v.toLowerCase() === 'get' ? 'case' : 'fetch' });
    if (log1 === ARR10) {
      const hid = runAx(filesOf(s4App(r, v, 'https://jsonplaceholder.typicode.com/todos')), {}, 1200);
      return Object.assign(out, { why: firstLog(hid.rows) === ARR10 ? 'ok' : 'fetch' });
    }
    return Object.assign(out, { why: white || e ? 'fetch' : 'fetch' });
  }
  if (/is not defined/.test(e) || /is not defined/.test(white)) return Object.assign(out, { why: 'users' });
  if (/^res\s*\.\s*json/.test(v)) return Object.assign(out, { why: 'json' });
  if (v === 'res') return Object.assign(out, { why: 'res' });
  if (log1 === ARR10) {
    const hid = runAx(filesOf(s4App(r, v, 'https://jsonplaceholder.typicode.com/todos')), {}, 1200);
    return Object.assign(out, { why: firstLog(hid.rows) === ARR10 && S4_R[1].ok(v) ? 'ok' : 'other' });
  }
  return Object.assign(out, { why: 'other' });
}

// ── S6: предсказание ──────────────────────────────────────────────────────────────────────
const S6_APP = {
  noInit: appOf(['  const [users, setUsers] = useState();'].concat(effOf(getL('setUsers(res.data);'), '[]')), LIST),
  init: S5_APP,
  res: appOf(['  const [users, setUsers] = useState([]);'].concat(effOf(getL('setUsers(res);'), '[]')), LIST),
  body: appOf(['  const [users, setUsers] = useState([]);', '  axios.get("' + UURL + '")', '    .then((res) => {', '      setUsers(res.data);', '    });'], LIST),
  fx: S5_APP
};
const S6_HL = { noInit: 'useState()', init: 'useState([])', res: 'setUsers(res)', body: 'axios.get(', fx: 'useEffect(' };
// Раунды: a — вопрос, t — близнец; right — номер верного варианта (варианты — тексты C.s6.o).
const S6_R = [
  { a: { app: 'noInit', o: ['list', 'empty', 'crashMap', 'promise'], right: 2 }, t: { app: 'init', o: ['crashMap', 'emptyThen', 'promise', 'nothing'], right: 1 } },
  { a: { app: 'res', o: ['list', 'crashNotFn', 'promise', 'empty'], right: 1 }, t: { app: 'fx', o: ['crashNotFn', 'emptyThen', 'once1', 'promise'], right: 1 } },
  { a: { app: 'body', o: ['once1', 'once2', 'endless', 'crashMap'], right: 2 }, t: { app: 'fx', o: ['endless', 'once1', 'crashMap', 'once2'], right: 3 }, why: true }
];

// ── S7: один гость (/user/:id) ─────────────────────────────────────────────────────────────
const S7_HEAD = [IMP, 'import { Routes, Route, Link, useParams }' + FROM + '"react-router";', IMP_AX, '', 'function UserPage() {'];
const S7_TAIL0 = ['  return (', '    <div className="guest">'];
const S7_TAIL1 = ['      <Link to="/user/5">Keyingi mehmon</Link>', '    </div>', '  );', '}', '', 'function App() {', '  return (', '    <Routes>', '      <Route path="/user/:id" element={<UserPage />} />', '    </Routes>', '  );', '}', '', EXD + 'App;'];
const S7_PIECES = [
  { id: 'p0', t: 'const { id } = useParams();', place: 0 },
  { id: 'p1', t: 'const [user, setUser] = useState(null);', place: 1 },
  { id: 'p2', t: 'useEffect(() => {', place: 2 },
  { id: 'p3', t: 'axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)', place: 3 },
  { id: 'x3', t: 'axios.get("https://jsonplaceholder.typicode.com/users/id")', place: 3, why: 'literal' },
  { id: 'p4', t: '.then((res) => setUser(res.data));', place: 4 },
  { id: 'p5', t: '}, [id]);', place: 5 },
  { id: 'x5', t: '}, []);', place: 5, why: 'emptyDeps' },
  { id: 'p6', t: '{user && <h1>{user.name}</h1>}', place: 6 },
  { id: 'x6', t: '<h1>{user.name}</h1>', place: 6, why: 'noCheck' }
];
const S7_IND = ['  ', '  ', '  ', '    ', '      ', '  ', '      '];
const s7Lines = (picked) => {
  const top = picked.slice(0, 6).map((t, i) => S7_IND[i] + t);
  while (top.length < 6) top.push(S7_IND[top.length] + '…');
  const jsx = picked.length > 6 ? S7_IND[6] + picked[6] : S7_IND[6] + '…';
  return S7_HEAD.concat(top, S7_TAIL0, [jsx], S7_TAIL1);
};
// Код с неверным кусочком на месте (остальные — верные): видно, что он даёт.
const s7Variant = (why) => {
  const good = S7_PIECES.filter((x) => !x.why).map((x) => x.t);
  const bad = S7_PIECES.find((x) => x.why === why);
  return s7Lines(good.map((t, i) => (i === bad.place ? bad.t : t)));
};

// ── S8: найди и почини ─────────────────────────────────────────────────────────────────────
// R1 запрос в теле (запросы без конца), R2 setUsers(res) (белая страница после ответа), R3 useState() (белая сразу).
const API_L = '  const API = "' + UURL + '";';
const s8App = (st, req) => [IMP, IMP_AX, '', 'function App() {', API_L, '  const [users, setUsers] = useState(' + st + ');', req, '  return (', '    <div className="app">', '      <h1>Mehmonlar</h1>'].concat(LIST, ['    </div>', '  );', '}', '', EXD + 'App;']);
const REQ_OK = '  useEffect(() => { axios.get(API).then((res) => setUsers(res.data)); }, []);';
const S8_R = [
  { st: '[]', req: '  axios.get(API).then((res) => setUsers(res.data));', ln: 7, fixes: [
    { t: '  useEffect(() => { axios.get(API).then((res) => setUsers(res.data)); });', at: 'req' },
    { t: REQ_OK, at: 'req', ok: true },
    { t: '  axios.get(API).then((res) => setUsers(res));', at: 'req' }] },
  { st: '[]', req: '  useEffect(() => { axios.get(API).then((res) => setUsers(res)); }, []);', ln: 7, fixes: [
    { t: '  useEffect(() => { axios.get(API).then((res) => setUsers(res.users)); }, []);', at: 'req' },
    { t: '  useEffect(() => { axios.get(API).then((res) => setUsers([res])); }, []);', at: 'req' },
    { t: REQ_OK, at: 'req', ok: true }] },
  { st: '', req: REQ_OK, ln: 6, fixes: [
    { t: '  const [users, setUsers] = useState([]);', at: 'st', ok: true },
    { t: '  const [users, setUsers] = useState(null);', at: 'st' },
    { t: '  const [users, setUsers] = useState("");', at: 'st' }] }
];
const s8Code = (R, f) => {
  const lines = s8App(R.st, R.req);
  if (!f) return lines;
  const ln = f.at === 'st' ? 6 : 7;
  return lines.map((x, i) => (i + 1 === ln ? f.t : x));
};

// ── S9: свой «Yangiliklar» ─────────────────────────────────────────────────────────────────
// Поля: a — useState(¤), b — строка открытия useEffect, c — setPosts(¤.slice(0, 5)) (slice — готовый), d — строка
// закрытия, e — key={¤}. Пустые b и d — запрос прямо в компоненте (так и считается).
const S9_KEYS = ['a', 'b', 'c', 'd', 'e'];
const S9_OK = { a: '[]', b: 'useEffect(() => {', c: 'res.data', d: '}, []);', e: 'p.id' };
const S9_W = { a: 5, b: 16, c: 9, d: 7, e: 6 };
const S9_NEED = ['a', 'c', 'e'];
const s9Lines = (v, open) => {
  const g = (k) => (open ? '¤' + k : v[k] || '');
  const ln = [IMP, IMP_AX, '', 'function App() {', '  const [posts, setPosts] = useState(' + g('a') + ');'];
  const b = g('b'), d = g('d');
  if (b) ln.push('  ' + b);
  ln.push('    axios.get("' + PURL + '")', '      .then((res) => setPosts(' + g('c') + '.slice(0, 5)));');
  if (d) ln.push('  ' + d);
  return ln.concat(['  return (', '    <div className="app">', '      <h1>Yangiliklar</h1>', '      {posts.map((p) => (', '        <div className="card" key={' + g('e') + '}>', '          <h3>{p.title}</h3>', '          <p>{p.body}</p>', '        </div>', '      ))}', '    </div>', '  );', '}', '', EXD + 'App;']);
};
const S9_TITLES = API_POSTS.slice(0, 5).map((x) => x.title);
// Проверка: { why, sim, b, checks } — why: ok | empty | cyr | syntax | loop | loopDeps | startEmpty | noData | noKey | other.
function s9Check(v0) {
  const v = {};
  S9_KEYS.forEach((k) => { v[k] = normV(v0[k]); });
  if (v.d && !/;$/.test(v.d)) v.d += ';';
  if (S9_NEED.some((k) => !v[k])) return { why: 'empty', v };
  if (S9_KEYS.some((k) => hasCyr(v[k]))) return { why: 'cyr', v };
  if (!v.b !== !v.d) return { why: 'syntax', v, lines: s9Lines(v) };
  const lines = s9Lines(v);
  const sim = runAx(filesOf(lines), {}, 1500);
  const b = sim.b;
  const out = { v, lines, sim, b };
  if (sim.load && sim.load.overlay) return Object.assign(out, { why: 'syntax' });
  const cards = isLive(b) ? elsOf(b, 'h3').map(txtOf) : [];
  const reqs = sim.net.length;
  const loadWhite = !!(sim.load && sim.load.rt);
  const keyBad = (sim.rows || []).concat((sim.load && sim.load.warns) || []).some((r) => /unique "key"|same key/.test(r.text || ''));
  const good = cards.length === 5 && cards.join('|') === S9_TITLES.join('|');
  out.checks = { fx: !!v.b && reqs > 0 && reqs <= 2, data: good, start: !loadWhite, key: good && !keyBad, net: reqs > 0 && reqs <= 2 && sim.net.every((x) => x.status === 200) };
  if (loadWhite) return Object.assign(out, { why: 'startEmpty' });
  if (!v.b) return Object.assign(out, { why: 'loop' });
  if (reqs > 2) return Object.assign(out, { why: 'loopDeps' });
  if (!good) return Object.assign(out, { why: /^res\s*\.\s*data$/.test(v.c) ? 'other' : 'noData' });
  if (keyBad) return Object.assign(out, { why: 'noKey' });
  return Object.assign(out, { why: 'ok' });
}
