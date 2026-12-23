// =============================================================================
// ЛОГИКА УРОКА 22 «React Router — часть 1» (без JSX — проверяется в node). Проект «Kodi Run»: src/main.jsx, App.jsx,
// pages/Home.jsx, Shop.jsx, Profile.jsx (About.jsx — в S10); в S1 рядом с index.html — shop.html. Адрес и переходы — движок
// курса (rxProject: opts.loc, b.goto; Link — без перезагрузки, <a href> и набранный адрес — с ней; сверено с живыми
// Vite 8.4.3 + React 19.3.1 + react-router 8.5.4, 21 случай).
// =============================================================================
const EXD = 'export def' + 'ault ';
const FROM = ' fr' + 'om ';
const PG = (name, body) => ['function ' + name + '() {', '  return (', '    <section className="page">'].concat(body.map((x) => '      ' + x), ['    </section>', '  );', '}', '', EXD + name + ';']);
const HOME = PG('Home', ['<h2>Bosh sahifa</h2>', "<p>Yugur, sakra, tanga yig'!</p>"]);
const SHOP = PG('Shop', ["<h2>Do'kon</h2>", '<p>Qilich: 50 tanga</p>', '<p>Qalqon: 30 tanga</p>']);
const PROFILE = PG('Profile', ['<h2>Profil</h2>', '<p>Kodi, kuch: 90</p>']);
const ABOUT = PG('About', ['<h2>Men haqimda</h2>', "<p>Men React o'rganyapman!</p>"]);
const PAGES = { 'pages/Home.jsx': HOME, 'pages/Shop.jsx': SHOP, 'pages/Profile.jsx': PROFILE };
// main.jsx — как у create-vite; с Router — App внутри BrowserRouter.
const MAIN_HEAD = ["import { StrictMode }" + FROM + "'react'", "import { createRoot }" + FROM + "'react-dom/client'"];
const MAIN0 = MAIN_HEAD.concat(["import App" + FROM + "'./App.jsx'", '', "createRoot(document.getElementById('root')).render(", '  <StrictMode>', '    <App />', '  </StrictMode>,', ')']);
const MAINR = MAIN_HEAD.concat(['import { BrowserRouter }' + FROM + '"react-router";', "import App" + FROM + "'./App.jsx'", '', "createRoot(document.getElementById('root')).render(", '  <StrictMode>', '    <BrowserRouter>', '      <App />', '    </BrowserRouter>', '  </StrictMode>,', ')']);
// Без обёртки, но с import (S9 R1): строка <App /> — седьмая.
const MAIN_NO = MAIN_HEAD.concat(['import { BrowserRouter }' + FROM + '"react-router";', "import App" + FROM + "'./App.jsx'", '', "createRoot(document.getElementById('root')).render(", '  <StrictMode>', '    <App />', '  </StrictMode>,', ')']);
const MAIN_APP_LN = 8;
const MF = 'main.jsx', AF = 'App.jsx';
// S1: всё подряд одной лентой; рядом с index.html Коди положил shop.html.
const RIBBON = ['import Home' + FROM + '"./pages/Home";', 'import Shop' + FROM + '"./pages/Shop";', 'import Profile' + FROM + '"./pages/Profile";', '', 'function App() {', '  return (', '    <div className="app">', '      <h1>Kodi Run</h1>', '      <Home />', '      <Shop />', '      <Profile />', '    </div>', '  );', '}', '', EXD + 'App;'];
const SHOP_HTML = ['<Shop />'];
// Строки меню и маршрутов.
const LNK = (to, t) => '        <Link to="' + to + '">' + t + '</Link>';
const MENU3 = [LNK('/', 'Bosh sahifa'), LNK('/shop', "Do'kon"), LNK('/profile', 'Profil')];
const COINS = ['        <span className="coins">{coins} tanga</span>', '        <button onClick={() => setCoins(coins + 20)}>+20</button>'];
const RT = (path, el) => '        <Route path=' + path + ' element=' + el + ' />';
const ROUTES3 = [RT('"/"', '{<Home />}'), RT('"/shop"', '{<Shop />}'), RT('"/profile"', '{<Profile />}')];
// App с Router. o: { imp: имена из react-router, coins, menu: строки меню (null — без nav), routes: строки внутри Routes,
// after: строки после </Routes>, extraImp: строки import, routesTag: false — без <Routes> (Route вне Routes) }.
function appOf(o) {
  o = o || {};
  const names = o.imp || (o.menu ? 'Routes, Route, Link' : 'Routes, Route');
  const head = (o.coins ? ['import { useState }' + FROM + '"react";'] : []).concat(['import { ' + names + ' }' + FROM + '"react-router";', 'import Home' + FROM + '"./pages/Home";', 'import Shop' + FROM + '"./pages/Shop";', 'import Profile' + FROM + '"./pages/Profile";'], o.extraImp || []);
  const nav = o.menu ? ['      <nav>'].concat(o.menu, o.coins ? COINS : [], ['      </nav>']) : [];
  const routes = o.routesTag === false ? (o.routes || ROUTES3).map((x) => x.slice(2)) : ['      <Routes>'].concat(o.routes || ROUTES3, ['      </Routes>']);
  return head.concat(['', 'function App() {'], o.coins ? ['  const [coins, setCoins] = useState(100);'] : [], ['  return (', '    <div className="app">', '      <h1>Kodi Run</h1>'], nav, routes, o.after || [], ['    </div>', '  );', '}', '', EXD + 'App;']);
}
const lnOf = (lines, s) => lines.findIndex((x) => x.indexOf(s) >= 0) + 1;
// Стили страницы урока (App.css): меню — ссылки-плашки, страница — карточка.
const R22_CSS = [
  '.app { display: flex; flex-direction: column; gap: 10px; padding: 12px 14px; font: 15px/1.4 system-ui, sans-serif; color: #1F2433; }',
  '.app h1 { margin: 0; font-size: 20px; color: #FA4F28; }',
  'nav { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; padding: 5px; border-radius: 10px; background: #F4F1EA; }',
  'nav a { padding: 4px 8px; border-radius: 8px; background: #fff; color: #1F2433; text-decoration: none; font-weight: 600; font-size: 13px; }',
  'nav .coins { margin-left: auto; padding: 3px 8px; border-radius: 999px; background: #FFF4CC; color: #8A5A00; font-weight: 700; font-size: 12px; white-space: nowrap; }',
  'nav button { padding: 3px 8px; border: 0; border-radius: 8px; background: #FA4F28; color: #fff; font-weight: 700; font-size: 12px; cursor: pointer; }',
  '.page { padding: 10px 12px; border: 2px solid #E4E2DC; border-radius: 12px; background: #fff; }',
  '.page h2 { margin: 0 0 4px; font-size: 18px; }',
  '.page p { margin: 2px 0; color: #5F6470; }'
].join('\n');
// ── Проект и чтение страницы ─────────────────────────────────────────────────
const hasCyr = (v) => rxCyr(v);
const projOf = (app, o) => {
  o = o || {};
  const files = Object.assign({ [MF]: o.main || MAINR, [AF]: app }, PAGES, o.about ? { 'pages/About.jsx': ABOUT } : null);
  return rxProject(files, AF, { pkgs: o.noPkg ? [] : ['react-router'], loc: o.loc || '/', statics: o.statics || [] });
};
const isLive = (b) => !!(b && b.ok && !b.rt && !b.statik);
const nodesOf = (nd, f, out) => { out = out || []; if (!nd) return out; if (f(nd)) out.push(nd); (nd.kids || []).forEach((k) => nodesOf(k, f, out)); return out; };
const elText = (nd) => (nd ? rxTextOf(nd) : '');
// Что на странице: page — заголовок h2 выбранной страницы (или текст вместо неё), coins — число монет, links — ссылки меню.
function pageOf(b) {
  if (!b || !b.ok || b.rt) return { white: true, err: b && b.rt ? b.rt.text : null, overlay: !!(b && b.overlay) };
  if (b.statik) return { white: true, statik: true };
  const rt = nodesOf(b.tree, (n) => n.routes)[0];
  const h2 = nodesOf(rt || b.tree, (n) => n.t === 'el' && n.tag === 'h2').map(elText);
  const page = rt ? (h2[0] || elText(rt).trim() || null) : h2.join(' · ') || null;
  const cn = nodesOf(b.tree, (n) => n.t === 'el' && n.tag === 'span' && n.attrs.some((a) => a.name === 'className' && a.value === 'coins'))[0];
  const links = nodesOf(b.tree, (n) => n.t === 'el' && n.tag === 'a').map((a) => { const h = a.attrs.find((x) => x.name === 'href'); return { href: h ? (typeof h.value === 'string' ? h.value : h.value && h.value.val) : null, text: elText(a), link: !!a.link, noTo: !!(a.link && a.link.noTo) }; });
  return { white: false, page, coins: cn ? parseInt(elText(cn), 10) : null, links };
}
// Переходы без экрана: 'go:/shop' — адрес набран (загрузка заново), 'link:/shop' — нажатие ссылки с этим адресом,
// 'text:Do'kon' — нажатие ссылки с этим текстом, 'add' — кнопка «+20». Снимок после каждого шага.
function navSim(b0, acts) {
  let b = b0;
  const snaps = [], rows = [];
  const snap = (a, extra) => { const p = pageOf(b); snaps.push(Object.assign({ a, loc: b.loc }, p, extra || {})); };
  snap('open', { warns: (b.warns || []).filter((w) => w.lvl !== 'log').map((w) => w.text) });
  for (const a of acts) {
    if (a.indexOf('go:') === 0) { b = b.goto(a.slice(3), false); snap(a, { reload: true, warns: (b.warns || []).filter((w) => w.lvl !== 'log').map((w) => w.text) }); continue; }
    const p = pageOf(b);
    if (p.white) { snap(a, { stuck: true }); continue; }
    if (a === 'add') {
      const bt = nodesOf(b.tree, (n) => n.t === 'el' && n.tag === 'button')[0];
      const h = bt && bt.attrs.find((x) => x.name === 'onClick');
      if (!h || !h.value || h.value.hix == null || !b.click) { snap(a, { none: true }); continue; }
      const r = b.click(h.value.hix, 'click', b.session());
      rows.push(...r);
      if (r.next) b = r.next;
      snap(a);
      continue;
    }
    const L = (p.links || []).find((x) => (a.indexOf('link:') === 0 ? x.href === a.slice(5) : x.text === a.slice(5)));
    if (!L) { snap(a, { noLink: true }); continue; }
    if (L.noTo) { const w = "TypeError: Cannot read properties of undefined (reading 'pathname')"; rows.push({ lvl: 'error', text: 'Uncaught ' + w }); snap(a, { err: w, same: true }); continue; }
    if (L.link) { b = b.goto(rxRouteTo(L.href), true); snap(a, { warns: (b.warns || []).filter((w) => /^No routes matched|^Functions are not/.test(w.text)).map((w) => w.text) }); continue; }
    b = b.goto(L.href, false);
    snap(a, { reload: true });
  }
  return { snaps, rows, b };
}
const same = (x, y) => x.length === y.length && x.every((s, i) => s.page === y[i].page && s.coins === y[i].coins && s.white === y[i].white && s.loc === y[i].loc);

// ── S4: поле (R1 element, R2 path) ──────────────────────────────────────────────────────────────
const S4_R = [
  { slot: '        <Route path="/shop" element={¤} />', sample: '<Shop />', w: 10, file: (v) => appOf({ routes: [ROUTES3[0], RT('"/shop"', '{' + v + '}'), ROUTES3[2]] }), go: '/shop' },
  { slot: '        <Route path={¤} element={<Profile />} />', sample: '"/profile"', w: 11, file: (v) => appOf({ routes: [ROUTES3[0], ROUTES3[1], RT('{' + v + '}', '{<Profile />}')] }), go: '/profile' }
];
const S4_BASE = [appOf({ routes: [ROUTES3[0], RT('"/shop"', '{¤}'), ROUTES3[2]] }), appOf({ routes: [ROUTES3[0], ROUTES3[1], RT('{¤}', '{<Profile />}')] })];
S4_R.forEach((R, i) => { R.line = lnOf(S4_BASE[i], '¤'); });
const S4_WANT = { '/': 'Bosh sahifa', '/shop': "Do'kon", '/profile': 'Profil' };
function s4Check(v0, r) {
  const v = String(v0).trim();
  if (!v) return { why: 'empty' };
  if (hasCyr(v)) return { why: 'cyr' };
  const R = S4_R[r];
  const lines = R.file(v);
  const b = projOf(lines, { loc: R.go });
  const out = (why, extra) => Object.assign({ why, b, lines, v }, extra || {});
  if (r === 1 && !/^(["'`]).*\1$/.test(v)) return out('noQuotes');
  if (b.overlay) return out('syntax');
  const p = pageOf(b);
  const others = Object.keys(S4_WANT).filter((k) => k !== R.go).every((k) => pageOf(projOf(lines, { loc: k })).page === S4_WANT[k]);
  if (!p.white && p.page === S4_WANT[R.go] && others) return out(r === 1 && /^["'`][^/]/.test(v) ? 'okSlash' : 'ok');
  if (r === 0) {
    if (/^[A-Z][\w$]*$/.test(v) && (b.warns || []).some((w) => /^Functions are not valid/.test(w.text))) return out('bare');
    if (/^(["'`]).*\1$/.test(v)) return out('str');
    if (/^<[a-z]/.test(v)) return out('lower');
    if (p.white) return out('crash');
    return out('other');
  }
  if (/\.jsx?["'`]$/i.test(v)) return out('file');
  if (/\.html?["'`]$/i.test(v)) return out('html');
  if (p.white) return out('crash');
  return out('other2');
}

// ── S5: предсказание (3 раунда с близнецами) ──────────────────────────────────────────────────────
const APP_R = appOf({});
const APP_OUT = appOf({ routes: [ROUTES3[0], ROUTES3[2]], after: ['      ' + RT('"/shop"', '{<Shop />}').trim()] });
const APP_IN = appOf({});
const S5_OPT = ['home', 'shop', 'profile', 'empty', 'err'];
const S5_R = [
  { a: APP_R, t: APP_R, ga: '/shop', gt: '/profile', oa: ['shop', 'home', 'empty', 'err'], ot: ['home', 'profile', 'err', 'empty'] },
  { a: APP_R, t: APP_R, ga: '/kontakt', gt: '/', oa: ['home', 'empty', 'err', 'shop'], ot: ['empty', 'shop', 'home', 'err'], why: true },
  { a: APP_OUT, t: APP_IN, ga: '/shop', gt: '/shop', oa: ['shop', 'empty', 'err', 'home'], ot: ['err', 'shop', 'empty', 'profile'] }
];
function kindOf(lines, loc) {
  const p = pageOf(projOf(lines, { loc }));
  if (p.white) return 'err';
  if (!p.page) return 'empty';
  return { 'Bosh sahifa': 'home', "Do'kon": 'shop', Profil: 'profile' }[p.page] || 'empty';
}

// ── S8: меню из кусочков ──────────────────────────────────────────────────────────────────────
// Места по порядку; кусочки с одинаковым текстом взаимозаменяемы. Лишние — a href, Link href, Link to="shop.html".
const S8_SLOTS = ['<nav>', '<Link to="/">', 'Bosh sahifa', '</Link>', '<Link to="/shop">', "Do'kon", '</Link>', '</nav>'];
const S8_PIECES = [
  { id: 'p4', t: '<Link to="/shop">' }, { id: 'x1', t: '<a href="/shop">', why: 'aTag' }, { id: 'p0', t: '<nav>' }, { id: 'p6', t: '</Link>' },
  { id: 'p2', t: 'Bosh sahifa' }, { id: 'x2', t: '<Link href="/shop">', why: 'href' }, { id: 'p7', t: '</nav>' }, { id: 'p1', t: '<Link to="/">' },
  { id: 'p5', t: "Do'kon" }, { id: 'x3', t: '<Link to="shop.html">', why: 'html' }, { id: 'p3', t: '</Link>' }
];
// Строки nav по заполненным местам (k — сколько заполнено): места 0 | 1 2 3 | 4 5 6 | 7.
const S8_ROWS = [[0], [1, 2, 3], [4, 5, 6], 'coins', [7]];
const S8_IND = ['      ', '        ', '        ', '', '      '];
const S8_APP = appOf({ coins: true, menu: [LNK('/', 'Bosh sahifa'), LNK('/shop', "Do'kon")] });
const S8_RUN = ['add', "text:Do'kon", 'text:Bosh sahifa'];

// ── S9: найди и почини ────────────────────────────────────────────────────────────────────────
const APP9 = (menu, routes) => appOf({ coins: true, menu: menu || MENU3, routes: routes || ROUTES3 });
const S9_R = [
  { file: MF, broken: { main: MAIN_NO, app: APP9() }, lines: [MAIN_APP_LN], acts: [],
    fixes: [
      { t: '    <App><BrowserRouter /></App>', main: MAIN_NO.map((x, i) => (i === MAIN_APP_LN - 1 ? '    <App><BrowserRouter /></App>' : x)) },
      { t: '    <BrowserRouter><App /></BrowserRouter>', main: MAIN_NO.map((x, i) => (i === MAIN_APP_LN - 1 ? '    <BrowserRouter><App /></BrowserRouter>' : x)), ok: true },
      { t: '    <BrowserRouter /><App />', main: MAIN_NO.map((x, i) => (i === MAIN_APP_LN - 1 ? '    <BrowserRouter /><App />' : x)) }
    ] },
  { file: AF, broken: { app: APP9([MENU3[0], '        <Link href="/shop">Do\'kon</Link>', MENU3[2]]) }, line: '<Link href="/shop">', acts: ['add', "text:Do'kon"],
    fixes: [
      { t: '        <a href="/shop">Do\'kon</a>', app: APP9([MENU3[0], '        <a href="/shop">Do\'kon</a>', MENU3[2]]) },
      { t: LNK('shop.html', "Do'kon"), app: APP9([MENU3[0], LNK('shop.html', "Do'kon"), MENU3[2]]) },
      { t: LNK('/shop', "Do'kon"), app: APP9(), ok: true }
    ] },
  { file: AF, broken: { app: APP9(null, [ROUTES3[0], RT('"/shop"', '{Shop}'), ROUTES3[2]]) }, line: 'element={Shop}', acts: ['add', "text:Do'kon"],
    fixes: [
      { t: RT('"/shop"', '{<Shop />}'), app: APP9(), ok: true },
      { t: RT('"/shop"', '{"Shop"}'), app: APP9(null, [ROUTES3[0], RT('"/shop"', '{"Shop"}'), ROUTES3[2]]) },
      { t: RT('"/shop"', '{<shop />}'), app: APP9(null, [ROUTES3[0], RT('"/shop"', '{<shop />}'), ROUTES3[2]]) }
    ] }
];
S9_R.forEach((R) => { if (R.file === AF) R.lines = [lnOf(R.broken.app, R.line)]; });
const s9Proj = (f) => projOf(f.app || APP9(), { main: f.main || MAINR });
const s9Run = (f, acts) => navSim(s9Proj(f), acts);
const S9_REF = s9Run({}, ['add', "text:Do'kon"]);
const s9Good = (R, f) => { const r = s9Run(f, R.acts.length ? R.acts : ['add', "text:Do'kon"]); return same(r.snaps, S9_REF.snaps) && !r.rows.some((w) => w.lvl === 'error'); };

// ── S10: своя страница «Men haqimda» ─────────────────────────────────────────────────────────────
const S10_KEYS = ['imp', 'link', 'route'];
const S10_OK = { imp: 'import About' + FROM + '"./pages/About";', link: '<Link to="/about">Men haqimda</Link>', route: '<Route path="/about" element={<About />} />' };
function s10Lines(f) {
  return appOf({ coins: true, menu: MENU3.concat(['        ' + f.link]), routes: ROUTES3.concat(['        ' + f.route]), extraImp: [f.imp] });
}
const S10_TPL = s10Lines({ imp: '¤imp', link: '¤link', route: '¤route' });
const S10_LN = { imp: lnOf(S10_TPL, '¤imp'), link: lnOf(S10_TPL, '¤link'), route: lnOf(S10_TPL, '¤route') };
const S10_RUN = ['add', 'link:/about', 'go:/about', 'go:/'];
function s10Check(f0) {
  const f = {};
  S10_KEYS.forEach((k) => { f[k] = String(f0[k] || '').trim().replace(/;?\s*$/, k === 'imp' ? ';' : ''); });
  if (S10_KEYS.some((k) => !String(f0[k] || '').trim())) return { why: 'fill', f };
  if (S10_KEYS.some((k) => hasCyr(f[k]))) return { why: 'cyr', f };
  const lines = s10Lines(f);
  const b = projOf(lines, { about: true });
  const out = (why, extra) => Object.assign({ why, b, lines, f }, extra || {});
  if (b.overlay) return out(/Failed to resolve import/.test(b.overlay) ? 'path' : 'syntax');
  if (b.rt) return out(/About is not defined/.test(b.rt.text) ? 'noImport' : 'white');
  const r = navSim(b, S10_RUN);
  const s = r.snaps;
  const chk = {
    route: s[3].page === 'Men haqimda',
    menu: !s[2].noLink,
    coins: !s[2].noLink && s[2].page === 'Men haqimda' && s[2].coins === 120,
    home: s[4].page === 'Bosh sahifa'
  };
  if (chk.route && chk.menu && chk.coins && chk.home) return out('ok', { chk, r });
  if (!chk.route) return out('notFound', { chk, r });
  if (!chk.menu) return out('noMenu', { chk, r });
  if (!chk.coins) return out(s[2].reload ? 'reload' : 'noMenu', { chk, r });
  return out('home', { chk, r });
}
