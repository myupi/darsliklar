// =============================================================================
// ЛОГИКА УРОКА 23 «React Router — часть 2» (без JSX — проверяется в node). Проект «Kodi Run»: src/main.jsx с BrowserRouter
// и App.jsx — в нём данные героев, страница героя HeroPage и App с маршрутами (S1 — страницы-файлы pages/Kodi.jsx …,
// S7 — меню Урока 22 со страницами pages/Home.jsx, Shop.jsx, Profile.jsx, S9 — лавка). Адрес, переходы, «:id», useParams,
// ранг маршрутов, относительные ссылки и NavLink — движок курса (сверено с живыми Vite 8.4.3 + React 19.3.1 +
// react-router 8.5.4, 20 случаев, 16.12.2026).
// =============================================================================
const EXD = 'export def' + 'ault ';
const FROM = ' fr' + 'om ';
const MF = 'main.jsx', AF = 'App.jsx';
const MAIN_HEAD = ["import { StrictMode }" + FROM + "'react'", "import { createRoot }" + FROM + "'react-dom/client'"];
const MAINR = MAIN_HEAD.concat(['import { BrowserRouter }' + FROM + '"react-router";', "import App" + FROM + "'./App.jsx'", '', "createRoot(document.getElementById('root')).render(", '  <StrictMode>', '    <BrowserRouter>', '      <App />', '    </BrowserRouter>', '  </StrictMode>,', ')']);
const lnOf = (lines, s) => lines.findIndex((x) => x.indexOf(s) >= 0) + 1;
const hasCyr = (v) => rxCyr(v);

// ── Герои ───────────────────────────────────────────────────────────────────────────────────────
const HEROES = [['kodi', 'Kodi', 90], ['robo', 'Robo', 75], ['bulut', 'Bulut', 60], ['uchqun', 'Uchqun', 85], ['shamol', 'Shamol', 70]];
const HLINE = (h) => '  { id: ' + (typeof h[0] === 'number' ? h[0] : '"' + h[0] + '"') + ', name: "' + h[1] + '", power: ' + h[2] + ' },';
const HDATA = (list) => ['const heroes = ['].concat((list || HEROES).map(HLINE), ['];']);
// S1: страница-файл на каждого героя.
const HPAGE = (name, power) => ['function ' + name + '() {', '  return (', '    <div className="card">', '      <h2>' + name + '</h2>', '      <p>Kuch: ' + power + '</p>', '    </div>', '  );', '}', '', EXD + name + ';'];
const S1_PAGES = { 'pages/Kodi.jsx': HPAGE('Kodi', 90), 'pages/Robo.jsx': HPAGE('Robo', 75), 'pages/Bulut.jsx': HPAGE('Bulut', 60), 'pages/Uchqun.jsx': HPAGE('Uchqun', 85) };
const S1_APP = ['import { useState }' + FROM + '"react";', 'import { Routes, Route, Link }' + FROM + '"react-router";', 'import Kodi' + FROM + '"./pages/Kodi";', 'import Robo' + FROM + '"./pages/Robo";', 'import Bulut' + FROM + '"./pages/Bulut";', 'import Uchqun' + FROM + '"./pages/Uchqun";', '',
  'function App() {', '  const [heroes, setHeroes] = useState(["kodi", "robo", "bulut", "uchqun"]);', '  return (', '    <div className="app">', '      <h1>Kodi Run</h1>', '      <nav>',
  '        {heroes.map((id) => <Link key={id} to={`/${id}`}>{id}</Link>)}', '        <button onClick={() => setHeroes([...heroes, "shamol"])}>Qahramon qo\'shish</button>', '      </nav>', '      <Routes>',
  '        <Route path="/" element={<p>Qahramonni tanlang</p>} />', '        <Route path="/kodi" element={<Kodi />} />', '        <Route path="/robo" element={<Robo />} />', '        <Route path="/bulut" element={<Bulut />} />', '        <Route path="/uchqun" element={<Uchqun />} />',
  '      </Routes>', '    </div>', '  );', '}', '', EXD + 'App;'];

// ── Страница героя и App ────────────────────────────────────────────────────────────────────────
// HeroPage: o.simple — только «Qahramon: {id}» (S2); o.params — левая часть строки useParams; o.find — условие find;
// o.extra — строки внутри карточки (S8 R3: Link без «/»).
function heroPage(o) {
  o = o || {};
  const head = ['function HeroPage() {', '  const ' + (o.params || '{ id }') + ' = useParams();'];
  if (o.simple) return head.concat(['  return <h2>Qahramon: {id}</h2>;', '}']);
  return head.concat(['  const hero = heroes.find((h) => ' + (o.find || 'h.id === id') + ');', '  if (!hero) {', '    return <p>Qahramon topilmadi</p>;', '  }', '  return (', '    <div className="card">', '      <h2>{hero.name}</h2>', '      <p>Kuch: {hero.power}</p>'], o.extra || [], ['    </div>', '  );', '}']);
}
const NOTFOUND = ['function NotFound() {', '  return (', '    <div className="page">', '      <h2>404</h2>', "      <p>Bunday sahifa yo'q</p>", '      <Link to="/">Bosh sahifaga</Link>', '    </div>', '  );', '}'];
const RT = (path, el) => '        <Route path=' + path + ' element=' + el + ' />';
const R_HOME = RT('"/"', '{<p>Qahramonni tanlang</p>}');
const R_HERO = RT('"/hero/:id"', '{<HeroPage />}');
const R_NF = RT('"*"', '{<NotFound />}');
// Меню героев — map на нескольких строках (как отформатировал бы VS Code): строка ссылки короткая, поле в ней видно.
const NAVL = (to) => ['        {heroes.map((hero) => (', '          <Link key={hero.id} to={' + to + '}>', '            {hero.name}', '          </Link>', '        ))}'];
// App.jsx. o: { simple (S2: без данных и меню), heroes (список данных), to (адрес ссылки в меню), hp (опции HeroPage),
// nf (страница 404 и Route «*»), routes (строки маршрутов вместо обычных) }.
function appOf(o) {
  o = o || {};
  const out = ['import { Routes, Route' + (o.simple ? '' : ', Link') + ', useParams }' + FROM + '"react-router";', ''];
  if (!o.simple) out.push(...HDATA(o.heroes), '');
  out.push(...heroPage(Object.assign({ simple: o.simple }, o.hp || {})), '');
  if (o.nf) out.push(...NOTFOUND, '');
  out.push('function App() {', '  return (', '    <div className="app">', '      <h1>Kodi Run</h1>');
  if (!o.simple) out.push('      <nav>', ...NAVL(o.to || '`/hero/${hero.id}`'), '      </nav>');
  out.push('      <Routes>', ...(o.routes || [R_HOME, R_HERO].concat(o.nf ? [R_NF] : [])), '      </Routes>', '    </div>', '  );', '}', '', EXD + 'App;');
  return out;
}
// Вид в редакторе: массив героев свёрнут в одну строку «const heroes = […];» (как в VS Code), fns — свёрнутые функции.
// Номера строк — настоящие (nums).
function viewOf(lines, o) {
  o = o || {};
  const out = [], nums = [];
  const h0 = o.heroes === false ? -1 : lines.indexOf('const heroes = [');
  const fns = o.fns && o.fns.length ? rxFuncs(lines.join('\n')).filter((f) => o.fns.indexOf(f.name) >= 0) : [];
  for (let i = 0; i < lines.length; i++) {
    if (i === h0) { out.push('const heroes = […];'); nums.push(i + 1); while (i < lines.length && lines[i] !== '];') i++; continue; }
    const f = fns.find((x) => x.l === i + 1);
    if (f) { out.push('function ' + f.name + '() {…}'); nums.push(i + 1); i = f.end - 1; continue; }
    out.push(lines[i]); nums.push(i + 1);
  }
  return { lines: out, nums };
}

// ── Проект и чтение страницы ─────────────────────────────────────────────────────────────────────
// S7 — меню Урока 22 (Home, Shop, Profile) на NavLink.
const PG = (name, body) => ['function ' + name + '() {', '  return (', '    <section className="page">'].concat(body.map((x) => '      ' + x), ['    </section>', '  );', '}', '', EXD + name + ';']);
const HOME = PG('Home', ['<h2>Bosh sahifa</h2>', "<p>Yugur, sakra, tanga yig'!</p>"]);
const SHOP = PG('Shop', ["<h2>Do'kon</h2>", '<p>Qilich: 50 tanga</p>', '<p>Qalqon: 30 tanga</p>']);
const PROFILE = PG('Profile', ['<h2>Profil</h2>', '<p>Kodi, kuch: 90</p>']);
const PAGES = { 'pages/Home.jsx': HOME, 'pages/Shop.jsx': SHOP, 'pages/Profile.jsx': PROFILE };
const NL = (to, t) => '        <NavLink to="' + to + '">' + t + '</NavLink>';
const S7_APP = (tag) => ['import { Routes, Route, ' + tag + ' }' + FROM + '"react-router";', 'import Home' + FROM + '"./pages/Home";', 'import Shop' + FROM + '"./pages/Shop";', 'import Profile' + FROM + '"./pages/Profile";', '',
  'function App() {', '  return (', '    <div className="app">', '      <h1>Kodi Run</h1>', '      <nav>', NL('/', 'Bosh sahifa').replace(/NavLink/g, tag), NL('/shop', "Do'kon").replace(/NavLink/g, tag), NL('/profile', 'Profil').replace(/NavLink/g, tag), '      </nav>', '      <Routes>',
  RT('"/"', '{<Home />}'), RT('"/shop"', '{<Shop />}'), RT('"/profile"', '{<Profile />}'), '      </Routes>', '    </div>', '  );', '}', '', EXD + 'App;'];
const S7_CSS = ['nav a {', '  color: #1F2433;', '}', '', '.active {', '  color: orangered;', '  border-color: orangered;', '}'];
// Стили страницы урока: меню — плашки, карточка героя, страница 404; .active — у S7 (App.css).
const R23_CSS = [
  '.app { display: flex; flex-direction: column; gap: 10px; padding: 12px 14px; font: 15px/1.4 system-ui, sans-serif; color: #1F2433; }',
  '.app h1 { margin: 0; font-size: 20px; color: #FA4F28; }',
  'nav { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; padding: 5px; border-radius: 10px; background: #F4F1EA; }',
  'nav a { padding: 4px 8px; border: 2px solid transparent; border-radius: 8px; background: #fff; color: #1F2433; text-decoration: none; font-weight: 600; font-size: 13px; }',
  'nav a.active { color: orangered; border-color: orangered; }',
  'nav button { margin-left: auto; padding: 4px 9px; border: 0; border-radius: 8px; background: #FA4F28; color: #fff; font-weight: 700; font-size: 12px; cursor: pointer; }',
  '.card, .page { padding: 10px 12px; border: 2px solid #E4E2DC; border-radius: 12px; background: #fff; }',
  '.card h2, .page h2 { margin: 0 0 4px; font-size: 18px; }',
  '.card p, .page p { margin: 2px 0; color: #5F6470; }',
  '.page a, .card a { color: #FA4F28; font-weight: 600; }',
  '.list { display: flex; flex-direction: column; gap: 4px; }',
  '.list a { color: #FA4F28; font-weight: 600; }',
  '.app > p { margin: 0; color: #5F6470; }'
].join('\n');
const projOf = (app, o) => {
  o = o || {};
  const files = Object.assign({ [MF]: MAINR, [AF]: app }, o.pages || {});
  return rxProject(files, AF, { pkgs: ['react-router'], loc: o.loc || '/' });
};
const isLive = (b) => !!(b && b.ok && !b.rt && !b.statik);
// Узлы дерева (дети, дети компонентов и ветки выражений); каждый — один раз.
const nodesOf = (nd, f, out, seen) => {
  out = out || [];
  seen = seen || new Set();
  if (!nd || seen.has(nd)) return out;
  seen.add(nd);
  if (f(nd)) out.push(nd);
  (nd.kids || []).forEach((k) => nodesOf(k, f, out, seen));
  (nd.dkids || []).forEach((k) => nodesOf(k, f, out, seen));
  (nd.jsx || []).forEach((k) => nodesOf(k, f, out, seen));
  return out;
};
const elText = (nd) => (nd ? rxTextOf(nd) : '');
const attrV = (a) => (!a ? null : typeof a.value === 'string' ? a.value : a.value && a.value.val);
// Что на странице: page — заголовок h2 выбранной страницы (или её текст), links — ссылки ([{ href, text, link, cls }]).
function pageOf(b) {
  if (!b || !b.ok || b.rt) return { white: true, err: b && b.rt ? b.rt.text : null, overlay: !!(b && b.overlay) };
  const rt = nodesOf(b.tree, (n) => n.routes)[0];
  const h2 = nodesOf(rt || b.tree, (n) => n.t === 'el' && n.tag === 'h2').map(elText);
  const page = rt ? (h2[0] || elText(rt).trim() || null) : null;
  const links = nodesOf(b.tree, (n) => n.t === 'el' && n.tag === 'a').map((a) => ({ href: attrV(a.attrs.find((x) => x.name === 'href')), text: elText(a).trim(), link: !!a.link, cls: attrV(a.attrs.find((x) => x.name === 'className')) }));
  return { white: false, page, links };
}
// Переходы без экрана: 'go:/x' — адрес набран (загрузка заново), 'text:Robo' — нажатие ссылки с этим текстом, 'add' — кнопка.
function navSim(b0, acts) {
  let b = b0;
  const snaps = [];
  const warnsOf = (x) => (x.warns || []).filter((w) => w.lvl !== 'log').map((w) => w.text);
  const snap = (a, extra) => snaps.push(Object.assign({ a, loc: b.loc }, pageOf(b), extra || {}));
  snap('open', { warns: warnsOf(b) });
  for (const a of acts) {
    if (a.indexOf('go:') === 0) { b = b.goto(rxUrlPath(a.slice(3)), false); snap(a, { reload: true, warns: warnsOf(b) }); continue; }
    const p = pageOf(b);
    if (p.white) { snap(a, { stuck: true }); continue; }
    if (a === 'add') {
      const bt = nodesOf(b.tree, (n) => n.t === 'el' && n.tag === 'button')[0];
      const h = bt && bt.attrs.find((x) => x.name === 'onClick');
      if (!h || !h.value || h.value.hix == null || !b.click) { snap(a, { none: true }); continue; }
      const r = b.click(h.value.hix, 'click', b.session());
      if (r.next) b = r.next;
      snap(a);
      continue;
    }
    const L = (p.links || []).find((x) => x.text === a.slice(5));
    if (!L) { snap(a, { noLink: true }); continue; }
    b = L.link ? b.goto(rxUrlPath(rxRouteTo(L.href)), true) : b.goto(rxUrlPath(L.href), false);
    snap(a, { warns: warnsOf(b) });
  }
  return { snaps, b };
}

// ── S1: страница Shamol ─────────────────────────────────────────────────────────────────────────
const S1_B = () => projOf(S1_APP, { pages: S1_PAGES });

// ── S4: поле (R1 — левая часть useParams в простой странице, R2 — адрес ссылки в меню) ─────────────────────
const S4_R = [
  { slot: '  const ¤ = useParams();', sample: '{ id }', w: 8, base: appOf({ simple: true, hp: { params: '¤' } }), file: (v) => appOf({ simple: true, hp: { params: v } }) },
  { slot: NAVL('¤')[1], sample: '`/hero/${hero.id}`', w: 18, base: appOf({ to: '¤' }), file: (v) => appOf({ to: v }) }
];
S4_R.forEach((R) => { R.line = lnOf(R.base, '¤'); });
// R1: адрес набирает курсор (/hero/robo), скрыто — /hero/uchqun. R2: курсор жмёт Robo, скрыто — все ссылки меню.
function s4Check(v0, r) {
  const v = String(v0).trim().replace(/;$/, '');
  if (!v) return { why: 'empty' };
  if (hasCyr(v)) return { why: 'cyr' };
  const R = S4_R[r];
  const lines = R.file(v);
  const out = (why, b, extra) => Object.assign({ why, b, lines, v }, extra || {});
  if (r === 0) {
    const b = projOf(lines, { loc: '/hero/robo' });
    if (b.overlay) return out('syntax', b);
    const p = pageOf(b), p2 = pageOf(projOf(lines, { loc: '/hero/uchqun' }));
    if (!p.white && p.page === 'Qahramon: robo' && p2.page === 'Qahramon: uchqun') return out('ok', b);
    if (/^\[/.test(v)) return out('arr', b);
    if (!/^\{/.test(v)) return out('noBraces', b);
    if (p.white && /is not defined/.test(p.err || '')) return out('other', b);
    return out('other', b);
  }
  const b = projOf(lines, { loc: '/' });
  if (b.overlay) return out('syntax', b);
  const p = pageOf(b);
  if (p.white) return out('crash', b);
  // Каждая ссылка меню ведёт к своему герою.
  const good = HEROES.every((h) => { const s = navSim(b, ['text:' + h[1]]).snaps; const z = s[s.length - 1]; return !z.white && z.page === h[1]; });
  if (good) return out(/^["'`][^/]/.test(v) ? 'okSlash' : 'ok', b);
  if (/:id/.test(v)) return out('colon', b);
  if (/^["']/.test(v) && /\$\{/.test(v)) return out('plain', b);
  if (/hero\.id/.test(v) && !/\$\{|\+/.test(v)) return out('literal', b);
  if (/hero\.name/.test(v)) return out('name', b);
  if (!/^["'`]/.test(v)) return out('noQuote', b);
  return out('other2', b);
}

// ── S5: предсказание (3 раунда с близнецами) ─────────────────────────────────────────────────────
const HEROES_N = HEROES.slice(0, 4).concat([[5, 'Shamol', 70]]);
const HEROES_S = HEROES.slice(0, 4).concat([['5', 'Shamol', 70]]);
const S5_R = [
  { a: appOf({}), t: appOf({}), ga: '/hero/bulut', gt: '/hero/uchqun', oa: ['card:Bulut', 'none', 'empty', 'card:Kodi'], ot: ['none', 'card:Uchqun', 'card:Kodi', 'empty'] },
  { a: appOf({}), t: appOf({}), ga: '/hero/ajdar', gt: '/hero/zap', oa: ['empty', 'card:Kodi', 'none', 'err'], ot: ['none', 'empty', 'err', 'card:Kodi'] },
  { a: appOf({ heroes: HEROES_N }), t: appOf({ heroes: HEROES_S }), ga: '/hero/5', gt: '/hero/5', oa: ['card:Shamol', 'none', 'err', 'empty'], ot: ['err', 'none', 'empty', 'card:Shamol'], why: true, data: true }
];
function kindOf(lines, loc) {
  const p = pageOf(projOf(lines, { loc }));
  if (p.white) return 'err';
  if (p.page === 'Qahramon topilmadi') return 'none';
  if (p.page && HEROES.some((h) => h[1] === p.page)) return 'card:' + p.page;
  return 'empty';
}

// ── S6: 404 ──────────────────────────────────────────────────────────────────────────────────────
const S6_A = appOf({});
const S6_B = appOf({ nf: true });

// ── S8: найди и почини ───────────────────────────────────────────────────────────────────────────
const APP8 = (o) => appOf(Object.assign({ nf: true }, o || {}));
const R_HERO_ID = RT('"/hero/id"', '{<HeroPage />}');
const LINK_REL = (to) => '      <Link to="' + to + '">Robo sahifasi</Link>';
const S8_R = [
  { broken: APP8({ routes: [R_HOME, R_HERO_ID, R_NF] }), line: R_HERO_ID, start: '/', acts: ['text:Robo'], want: 'Robo',
    fixes: [{ t: RT('"/hero/{id}"', '{<HeroPage />}') }, { t: R_HERO, ok: true }, { t: RT('"/:id"', '{<HeroPage />}') }] },
  { broken: APP8({ heroes: HEROES_N }), line: HLINE(HEROES_N[4]), start: '/', acts: ['text:Shamol'], want: 'Shamol', data: true,
    fixes: [{ t: '  { id: 5, name: "Shamol", power: "70" },' }, { t: '  { "id": 5, name: "Shamol", power: 70 },' }, { t: HLINE(HEROES_S[4]), ok: true }] },
  { broken: APP8({ hp: { extra: [LINK_REL('hero/robo')] } }), line: LINK_REL('hero/robo'), start: '/hero/kodi', acts: ['text:Robo sahifasi'], want: 'Robo',
    fixes: [{ t: LINK_REL('/hero/robo'), ok: true }, { t: LINK_REL('robo') }, { t: LINK_REL('./hero/robo') }] }
];
S8_R.forEach((R) => {
  R.ln = lnOf(R.broken, R.line);
  R.fixes.forEach((f) => { f.lines = R.broken.map((x, i) => (i === R.ln - 1 ? f.t : x)); });
});
const s8Run = (lines, R) => navSim(projOf(lines, { loc: R.start }), R.acts);
const s8Good = (lines, R) => { const s = s8Run(lines, R).snaps; const z = s[s.length - 1]; return !z.white && z.page === R.want; };

// ── S9: своя лавка ───────────────────────────────────────────────────────────────────────────────
const ITEMS = [['qilich', 'Qilich', 50], ['qalqon', 'Qalqon', 30], ['kalit', 'Kalit', 20]];
const ITEMS_H = ITEMS.concat([['tosh', 'Tosh', 10]]);
const S9_KEYS = ['link', 'params', 'find', 'route', 'nf'];
const S9_OK = { link: '`/item/${item.id}`', params: '{ id }', find: 'i.id === id', route: '"/item/:id"', nf: '"*"' };
function s9Lines(f, items) {
  return ['import { Routes, Route, Link, NavLink, useParams }' + FROM + '"react-router";', '', 'const items = ['].concat((items || ITEMS).map((x) => '  { id: "' + x[0] + '", name: "' + x[1] + '", price: ' + x[2] + ' },'), ['];', '',
    'function ItemList() {', '  return (', '    <div className="list">', '      {items.map((item) => (', '        <Link key={item.id} to={' + f.link + '}>', '          {item.name}', '        </Link>', '      ))}', '    </div>', '  );', '}', '',
    'function ItemPage() {', '  const ' + f.params + ' = useParams();', '  const item = items.find((i) => ' + f.find + ');', '  if (!item) {', '    return <p>Narsa topilmadi</p>;', '  }', '  return (', '    <div className="card">', '      <h2>{item.name}</h2>', '      <p>Narxi: {item.price} tanga</p>', '    </div>', '  );', '}', '',
    'function NotFound() {', "  return <h2 className=\"page\">404: bunday sahifa yo'q</h2>;", '}', '',
    'function App() {', '  return (', '    <div className="app">', '      <h1>Kodi Run</h1>', '      <nav>', NL('/', 'Bosh sahifa'), NL('/shop', "Do'kon"), '      </nav>', '      <Routes>',
    RT('"/"', '{<p>Xush kelibsiz!</p>}'), RT('"/shop"', '{<ItemList />}'), RT('{' + f.route + '}', '{<ItemPage />}'), RT('{' + f.nf + '}', '{<NotFound />}'), '      </Routes>', '    </div>', '  );', '}', '', EXD + 'App;']);
}
const S9_TPL = s9Lines({ link: '¤link', params: '¤params', find: '¤find', route: '¤route', nf: '¤nf' });
const S9_LN = {};
S9_KEYS.forEach((k) => { S9_LN[k] = lnOf(S9_TPL, '¤' + k); });
// Ход проверки курсора: меню «Do'kon», ссылка второй вещи, адрес несуществующей вещи, неизвестный адрес.
const S9_RUN = ["text:Do'kon", 'text:Qalqon', 'go:/item/yoq', 'go:/abc'];
function s9Check(f0) {
  const f = {};
  S9_KEYS.forEach((k) => { f[k] = String(f0[k] || '').trim().replace(/;$/, ''); });
  if (S9_KEYS.some((k) => !f[k])) return { why: 'fill', f };
  if (S9_KEYS.some((k) => hasCyr(f[k]))) return { why: 'cyr', f };
  const lines = s9Lines(f);
  const b = projOf(lines, { loc: '/' });
  const out = (why, extra) => Object.assign({ why, f, lines, b }, extra || {});
  if (b.overlay) return out('syntax');
  if (!isLive(b)) return out('white');
  const at = (loc, ls) => pageOf(projOf(ls || lines, { loc }));
  const shop = at('/shop');
  const menu = !shop.white && shop.links.some((l) => l.text === "Do'kon" && /\bactive\b/.test(l.cls || ''));
  const direct = at('/item/qilich');
  const msg = at('/item/yoq');
  const nf = at('/abc');
  // Каждая ссылка лавки ведёт к своей вещи.
  const links = !shop.white && ITEMS.every((x) => { const s = navSim(projOf(lines, { loc: '/shop' }), ['text:' + x[1]]).snaps; const z = s[s.length - 1]; return !z.white && z.page === x[1]; });
  const chk = { links, msg: !msg.white && msg.page === 'Narsa topilmadi', nf: !nf.white && /404/.test(nf.page || ''), menu };
  if (direct.white || nf.white || msg.white) return out('white', { chk });
  if (direct.page !== 'Qilich') {
    if (/404/.test(direct.page || '') || !direct.page) return out('route', { chk });
    if (!/\{/.test(f.params)) return out('params', { chk });
    if (/(^|[^=!<>])=($|[^=])/.test(f.find)) return out('assign', { chk });
    return out('find', { chk });
  }
  if (/(^|[^=!<>])=($|[^=])/.test(f.find)) return out('assign', { chk });
  if (!chk.msg) return out('noMsg', { chk });
  if (!chk.links) {
    // Куда ведёт ссылка первой вещи: 404 — адрес потерялся (нет «/» в начале и т. п.), «Narsa topilmadi» — в адресе не id.
    const s = navSim(projOf(lines, { loc: '/shop' }), ['text:' + ITEMS[1][1]]).snaps;
    const z = s[s.length - 1];
    if (z.noLink) return out('wrongItem', { chk });
    if (/404/.test(z.page || '') || !z.page) return out(/^["'`][^/]/.test(f.link) ? 'noSlash' : 'linkLost', { chk });
    if (z.page === 'Narsa topilmadi') return out('linkNone', { chk });
    return out('wrongItem', { chk });
  }
  if (!chk.nf) return out('no404', { chk });
  // Скрыто: ещё одна вещь в лавке.
  const hid = at('/item/tosh', s9Lines(f, ITEMS_H));
  if (hid.white || hid.page !== 'Tosh') return out('hidden', { chk });
  return out('ok', { chk });
}
