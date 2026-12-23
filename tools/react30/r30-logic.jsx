// =============================================================================
// ЛОГИКА УРОКА 30 «Финальный проект» (без JSX — проверяется в node). Сайт ученика растёт по станциям: Header → Card и map
// → сердце (useState, FaHeart) → форма → поиск → страницы (Router) → сервер (useEffect, axios, loading, error) → языки
// (i18next) → вид (styled, иконка). Тема (klub / blog / vazifa) меняет только данные и подписи. Каждая станция начинается
// с эталона прошлых станций (с названием сайта ученика). Проверки — прогоном движка курса (rxProject): нажатия, печать,
// отправка формы, переходы, сеть «tez / sekin / yo'q». Общее Урока 29 (FROM, EXD, AF, MF, lnOf, терминал, Vercel) — r29-logic.jsx.
// =============================================================================
const hasCyr30 = (v) => /[А-Яа-яЁёЎўҚқҒғҲҳ]/.test(v);
const norm30 = (v) => String(v == null ? '' : v).trim().replace(/[“”„«»]/g, '"').replace(/[‘’ʻʼ`]/g, "'");
const R30_ICONS = {
  FaHeart: ['0 0 512 512', [['path', { d: 'M462.3 62.6C407.5 15.9 326 24.3 275.7 76.2L256 96.5l-19.7-20.3C186.1 24.3 104.5 15.9 49.7 62.6c-62.8 53.6-66.1 149.8-9.9 207.9l193.5 199.8c12.5 12.9 32.8 12.9 45.3 0l193.5-199.8c56.3-58.1 53-154.3-9.8-207.9z' }]]],
  FaStar: ['0 0 576 512', [['path', { d: 'M259.3 17.8L194 150.2 47.9 171.5c-26.2 3.8-36.7 36.1-17.7 54.6l105.7 103-25 145.5c-4.5 26.3 23.2 46 46.4 33.7L288 439.6l130.7 68.7c23.2 12.2 50.9-7.4 46.4-33.7l-25-145.5 105.7-103c19-18.5 8.5-50.8-17.7-54.6L382 150.2 316.7 17.8c-11.7-23.6-45.6-23.9-57.4 0z' }]]],
  FaBolt: ['0 0 320 512', [['path', { d: 'M296 160H180.6l42.6-129.8C227.2 15 215.7 0 200 0H56C44 0 33.8 8.9 32.2 20.8l-32 240C-1.7 275.2 9.5 288 24 288h118.7L96.6 482.5c-3.6 15.2 8 29.5 23.3 29.5 8.4 0 16.4-4.4 20.8-12l176-304c9.3-15.9-2.2-36-20.7-36z' }]]]
};
rxAddPkg('react-icons', { subs: { fa: R30_ICONS }, root: ['IconContext', 'IconBase', 'GenIcon'] });

// ── Темы ─────────────────────────────────────────────────────────────────────────────────────
const TH30 = {
  klub: { name: 'Robot klubi', url: 'users', tf: 'name', xf: 'item.email', q: 'MAL',
    items: [['Ali', 'Robototexnika'], ['Malika', 'Shaxmat'], ['Bobur', 'Futbol']],
    neu: 'name: name, email: "yangi@kodi.uz"' },
  blog: { name: 'Mening blogim', url: 'posts', tf: 'title', xf: 'item.body', q: 'REACT',
    items: [['Birinchi post', 'Bugun sayt yasashni boshladim'], ['React haqida', 'Komponentlar juda qulay'], ['Yozgi sayohat', "Tog'ga boramiz"]],
    neu: 'title: name, body: "Yangi post"' },
  vazifa: { name: 'Kunlik vazifalar', url: 'todos', tf: 'title', xf: 'item.completed ? "Bajarildi" : "Bajarilmadi"', q: 'REACT',
    items: [['Uy vazifasi', 'Bugun'], ['React darsi', 'Ertaga'], ['Sport', 'Shanba']],
    neu: 'title: name, completed: false' }
};
const TH_KEYS = ['klub', 'blog', 'vazifa'];
const APIU = (th) => 'https://jsonplaceholder.typicode.com/' + TH30[th].url;
const COLORS30 = ['#FA4F28', '#0FA38E', '#7B5CD6'];
const ICONS30 = ['FaStar', 'FaBolt', 'FaHeart'];
const ERR30 = 'Server javob bermadi';
const LOAD30 = 'Yuklanmoqda…';
const NONE30 = 'Hech narsa topilmadi';

// ── Эталон: значения полей всех станций ─────────────────────────────────────────────────────
// st — до какой станции дорос сайт (1…9). v — поля (ключи ниже); по умолчанию — верные ответы.
const OK30 = (th) => ({
  h1: TH30[th].name, exp: EXD + 'Header;', tag: 'Header',
  map: 'items.map((item) => <Card key={item.id} title={item.title} text={item.text} />)',
  click: '() => setLikes(likes + 1)', cond: 'likes > 0',
  pd: 'preventDefault()', ecnd: 'name === ""', add: '[...items, newItem]',
  onq: 'setQuery(e.target.value)', filt: 'item.title.toLowerCase().includes(query.toLowerCase())', msg: 'shown.length === 0',
  rAbout: '<Route path="/about" element={<About />} />', rAll: '<Route path="*" element={<NotFound />} />', nav: '<NavLink to="/about">Men haqimda</NavLink>',
  deps: '[]', setv: 'res.data.slice(0, 6)', fin: 'finally',
  ruT: '', ruA: 'Добавить', ruN: 'Ничего не найдено', tkey: 'title',
  color: COLORS30[0], icon: ICONS30[0]
});
const RU_NAME = { klub: 'Клуб роботов', blog: 'Мой блог', vazifa: 'Задачи на день' };
const vOf30 = (th, v) => { const o = Object.assign(OK30(th), v || {}); if (!o.ruT) o.ruT = RU_NAME[th]; return o; };
const jsq = (s) => String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"');

// ── Файлы проекта ─────────────────────────────────────────────────────────────────────────────
const MAIN30 = (st) => ["import { StrictMode }" + FROM + "'react'", "import { createRoot }" + FROM + "'react-dom/client'"]
  .concat(st >= 6 ? ['import { BrowserRouter }' + FROM + '"react-router";'] : [], st >= 8 ? ['import "./i18n";'] : [], ["import App" + FROM + "'./App.jsx'", '', "createRoot(document.getElementById('root')).render(", '  <StrictMode>'],
    st >= 6 ? ['    <BrowserRouter>', '      <App />', '    </BrowserRouter>'] : ['    <App />'], ['  </StrictMode>,', ')']);
function header30(st, v) {
  const imp = [].concat(st >= 6 ? ['import { NavLink }' + FROM + '"react-router";'] : [], st >= 8 ? ['import { useTranslation }' + FROM + '"react-i18next";'] : [], st >= 9 ? ['import { ' + v.icon + ' }' + FROM + '"react-icons/fa";'] : []);
  const h1 = st >= 8 ? '{t("' + v.tkey + '")}' : v.h1;
  return imp.concat(imp.length ? [''] : [], ['function Header() {'], st >= 8 ? ['  const { t, i18n } = useTranslation();'] : [], ['  return (', '    <header className="top">', '      <h1>' + (st >= 9 ? '<' + v.icon + ' /> ' : '') + h1 + '</h1>'],
    st >= 6 ? ['      <nav>', '        <NavLink to="/">Bosh sahifa</NavLink>', '        ' + v.nav, '      </nav>'] : [],
    st >= 8 ? ['      <div className="lang">', '        <button onClick={() => i18n.changeLanguage("uz")}>UZ</button>', '        <button onClick={() => i18n.changeLanguage("ru")}>RU</button>', '      </div>'] : [],
    ['    </header>', '  );', '}', '', v.exp]);
}
function card30(st, v) {
  const imp = [].concat(st >= 3 ? ['import { useState }' + FROM + '"react";', 'import { FaHeart }' + FROM + '"react-icons/fa";'] : [], st >= 9 ? ['import styled' + FROM + '"styled-components";'] : []);
  const sty = st >= 9 ? ['const Box = styled.div`', '  border-top: 6px solid ${(props) => props.$color};', '`;', ''] : [];
  const tag = st >= 9 ? 'Box className="card" $color="' + v.color + '"' : 'div className="card"';
  const end = st >= 9 ? 'Box' : 'div';
  return imp.concat(imp.length ? [''] : [], sty, ['function Card({ title, text }) {'], st >= 3 ? ['  const [likes, setLikes] = useState(0);'] : [], ['  return (', '    <' + tag + '>', '      <h3>{title}</h3>', '      <p>{text}</p>'],
    st >= 3 ? ['      <button className="like" onClick={' + v.click + '}>', '        <FaHeart /> {' + v.cond + ' && <span>{likes}</span>}', '      </button>'] : [],
    ['    </' + end + '>', '  );', '}', '', EXD + 'Card;']);
}
const itemsL = (th, ind) => TH30[th].items.map((x, i) => ind + '{ id: ' + (i + 1) + ', title: "' + x[0] + '", text: "' + x[1] + '" },');
// Тело списка (App до станции 6, Home после): форма, поиск, карточки, сообщение.
function listBody30(st, th, v, o) {
  o = o || {};
  const srv = st >= 7;
  const tf = srv ? TH30[th].tf : 'title';
  const map = st >= 3 ? 'shown.map((item) => <Card key={item.id} title={item.' + tf + '} text={' + (srv ? TH30[th].xf : 'item.text') + '} />)' : v.map;
  const mapL = st >= 5 ? map : st >= 4 ? map.replace('shown.map', 'items.map') : st >= 3 ? map.replace('shown.map', 'items.map') : v.map;
  const head = st >= 4
    ? (srv ? ['  const [items, setItems] = useState([]);', '  const [loading, setLoading] = useState(true);', '  const [error, setError] = useState(null);'] : ['  const [items, setItems] = useState(['].concat(itemsL(th, '    '), ['  ]);']))
    : ['  const items = ['].concat(itemsL(th, '    '), ['  ];']);
  const body = head.concat(st >= 4 ? ['  const [name, setName] = useState("");'] : [], st >= 5 ? ['  const [query, setQuery] = useState("");'] : [], st >= 8 ? ['  const { t } = useTranslation();'] : [],
    srv ? ['', '  useEffect(() => {', '    axios.get("' + APIU(th) + '")', '      .then((res) => setItems(' + v.setv + '))', '      .catch((err) => setError("' + ERR30 + '"))', '      .' + v.fin + '(() => setLoading(false));', '  }' + (o.noDeps ? ')' : ', ' + v.deps + ')') + ';'] : [],
    st >= 4 ? ['', '  function add(event) {', '    event.' + v.pd + ';', '    if (' + v.ecnd + ') return;', '    const newItem = { id: items.length + 1, ' + (srv ? TH30[th].neu : 'title: name, text: "Yangi"') + ' };', '    setItems(' + v.add + ');', '    setName("");', '  }'] : [],
    st >= 5 ? ['', '  const shown = items.filter((item) => ' + (srv ? v.filt.replace(/item\.title/g, 'item.' + tf) : v.filt) + ');'] : [],
    srv ? ['', '  if (loading) {', '    return <p>' + LOAD30 + '</p>;', '  }', '  if (error) {', '    return <p>{error}</p>;', '  }'] : []);
  const qIn = st >= 5 ? ['      <input', '        value={query}', '        onChange={(e) => ' + v.onq + '}', '        placeholder="Qidiruv"', '      />'] : [];
  const form = st >= 4 ? ['      <form onSubmit={add}>', '        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nomi" />', '        <button>' + (st >= 8 ? '{t("add")}' : "Qo'shish") + '</button>', '      </form>'] : [];
  const ret = ['', '  return (', '    <' + (o.wrap || 'div className="home"') + '>'].concat(o.top || [], form, qIn, ['      <div className="cards">', '        {' + mapL + '}', '      </div>'],
    st >= 5 ? ['      {' + v.msg + ' && <p className="none">' + (st >= 8 ? '{t("none")}' : NONE30) + '</p>}'] : [], ['    </' + (o.wrapEnd || 'div') + '>', '  );']);
  return body.concat(ret);
}
function app30(st, th, v) {
  if (st <= 1) return ['import Header' + FROM + '"./components/Header";', '', 'function App() {', '  return (', '    <div className="app">', '      <' + v.tag + ' />', '    </div>', '  );', '}', '', EXD + 'App;'];
  if (st <= 5) {
    const imp = [].concat(st >= 4 ? ['import { useState }' + FROM + '"react";'] : [], ['import Header' + FROM + '"./components/Header";', 'import Card' + FROM + '"./components/Card";', '']);
    return imp.concat(['function App() {'], listBody30(st, th, v, { wrap: 'div className="app"', top: ['      <Header />'] }), ['}', '', EXD + 'App;']);
  }
  return ['import { Routes, Route }' + FROM + '"react-router";', 'import Header' + FROM + '"./components/Header";', 'import Home' + FROM + '"./pages/Home";', 'import About' + FROM + '"./pages/About";', 'import NotFound' + FROM + '"./pages/NotFound";', '',
    'function App() {', '  return (', '    <div className="app">', '      <Header />', '      <Routes>', '        <Route path="/" element={<Home />} />', '        ' + v.rAbout, '        ' + v.rAll, '      </Routes>', '    </div>', '  );', '}', '', EXD + 'App;'];
}
function home30(st, th, v, o) {
  const imp = ['import { useState' + (st >= 7 ? ', useEffect' : '') + ' }' + FROM + '"react";'].concat(st >= 7 ? ['import axios' + FROM + '"axios";'] : [], st >= 8 ? ['import { useTranslation }' + FROM + '"react-i18next";'] : [], ['import Card' + FROM + '"../components/Card";', '']);
  return imp.concat(['function Home() {'], listBody30(st, th, v, o), ['}', '', EXD + 'Home;']);
}
const PAGE30 = (name, h2, p) => ['function ' + name + '() {', '  return (', '    <section className="page">', '      <h2>' + h2 + '</h2>'].concat(p ? ['      <p>' + p + '</p>'] : [], ['    </section>', '  );', '}', '', EXD + name + ';']);
const ABOUT30 = PAGE30('About', 'Men haqimda', "Bu saytni React'da o'zim yasadim.");
const NOTF30 = PAGE30('NotFound', 'Sahifa topilmadi', '');
function i18n30(v) {
  const uz = { title: v.h1, add: "Qo'shish", none: NONE30 };
  const ru = { title: v.ruT, add: v.ruA, none: v.ruN };
  const L = (l, d) => ['  ' + l + ': {', '    translation: {', '      title: "' + jsq(d.title) + '",', '      add: "' + jsq(d.add) + '",', '      none: "' + jsq(d.none) + '",', '    },', '  },'];
  return ['import i18n' + FROM + '"i18next";', 'import { initReactI18next }' + FROM + '"react-i18next";', '', 'const resources = {'].concat(L('uz', uz), L('ru', ru), ['};', '', 'i18n.use(initReactI18next).init({', '  resources,', '  lng: "uz",', '  fallbackLng: "uz",', '  interpolation: { escapeValue: false },', '});', '', EXD + 'i18n;']);
}
// Проект станции st: { files, pkgs }. o.raw — готовые строки файлов поверх (для «найди и почини» и полей).
function proj30(st, th, v0, o) {
  o = o || {};
  const v = vOf30(th, v0);
  const f = { [AF]: app30(st, th, v), [MF]: MAIN30(st), 'components/Header.jsx': header30(st, v) };
  if (st >= 2) f['components/Card.jsx'] = card30(st, v);
  if (st >= 6) { f['pages/Home.jsx'] = home30(st, th, v, o); f['pages/About.jsx'] = ABOUT30; f['pages/NotFound.jsx'] = NOTF30; }
  if (st >= 8) f['i18n.js'] = i18n30(v);
  Object.assign(f, o.raw || {});
  const pkgs = [].concat(st >= 3 ? ['react-icons'] : [], st >= 6 ? ['react-router'] : [], st >= 7 ? ['axios'] : [], st >= 8 ? ['i18next', 'react-i18next'] : [], st >= 9 ? ['styled-components'] : []);
  return { files: f, pkgs };
}
// Файл, в котором живёт список (App до станции 6, Home после).
const listFile30 = (st) => (st >= 6 ? 'pages/Home.jsx' : AF);

// ── Сборка и прогон без экрана ──────────────────────────────────────────────────────────────────
const B30 = new Map();
const withNet30 = (mode, f) => { const pv = API_NET.mode; API_NET.mode = mode || 'fast'; try { return f(); } finally { API_NET.mode = pv; } };
// Сборка (кеш): loc — адрес при открытии, lng — язык i18next, mode — сеть.
function build30(P, o) {
  o = o || {};
  const k = JSON.stringify([P.files, P.pkgs, o.loc || '/', o.lng || '', o.mode || 'fast']);
  let b = B30.get(k);
  if (!b) {
    if (B30.size > 60) B30.clear();
    b = withNet30(o.mode, () => rxProject(P.files, AF, { pkgs: P.pkgs, loc: o.loc || '/', state: o.lng ? { 'i18n:lng': o.lng } : undefined }));
    B30.set(k, b);
  }
  return b;
}
const fresh30 = (P, o) => { o = o || {}; return withNet30(o.mode, () => rxProject(P.files, AF, { pkgs: P.pkgs, loc: o.loc || '/', state: o.lng ? { 'i18n:lng': o.lng } : undefined })); };
const live30 = (b) => !!(b && b.ok && !b.rt && !b.hang && b.tree);
const nodes30 = (nd, f, out, seen) => {
  out = out || []; seen = seen || new Set();
  if (!nd || seen.has(nd)) return out;
  seen.add(nd);
  if (f(nd)) out.push(nd);
  (nd.kids || []).forEach((k) => nodes30(k, f, out, seen));
  (nd.dkids || []).forEach((k) => nodes30(k, f, out, seen));
  // Ветка «условие && тег» при ложном условии не нарисована — в неё не заходим.
  if (!(nd.t === 'expr' && 'val' in nd && !nd.val)) (nd.jsx || []).forEach((k) => nodes30(k, f, out, seen));
  return out;
};
const els30 = (b, tag, cls) => (live30(b) ? nodes30(b.tree, (n) => n.t === 'el' && n.tag === tag && (!cls || String(attr30(n, 'className') || '').split(/\s+/).indexOf(cls) >= 0)) : []);
const attr30 = (n, name) => { const a = (n.attrs || []).find((x) => x.name === name); return !a ? null : typeof a.value === 'string' ? a.value : a.value && typeof a.value === 'object' ? ('val' in a.value ? a.value.val : a.value) : a.value; };
const hix30 = (n, name) => { const a = (n.attrs || []).find((x) => x.name === name && x.value && typeof x.value === 'object' && x.value.hix != null); return a ? a.value.hix : null; };
const txt30 = (n) => (n ? rxTextOf(n).replace(/\s+/g, ' ').trim() : '');
// Что на странице: заголовок h1, карточки [{ t, x, likes }], сообщение, загрузка, ошибка, страница (h2), ссылки.
function view30(b) {
  if (!b || b.overlay) return { syntax: !!(b && b.overlay), white: true };
  if (!live30(b)) return { white: true, crash: b.rt ? String(b.rt.text || '') : b.hang ? 'hang' : '' };
  const all = txt30(b.tree);
  const cards = els30(b, 'h3').map((h) => ({ t: txt30(h) }));
  const ps = els30(b, 'p');
  const likes = els30(b, 'button', 'like').map((x) => txt30(x));
  const links = els30(b, 'a').map((a) => ({ href: attr30(a, 'href'), text: txt30(a), link: !!a.link }));
  const h2 = els30(b, 'h2').map(txt30);
  const h1 = els30(b, 'h1').map(txt30)[0] || '';
  return { white: false, all, h1, cards: cards.map((c) => c.t), texts: ps.map(txt30), likes, links, h2, loading: all.indexOf(LOAD30) >= 0, error: all.indexOf(ERR30) >= 0,
    none: els30(b, 'p', 'none').map(txt30)[0] || null, buttons: els30(b, 'button').map(txt30), headerEmpty: els30(b, 'header').length > 0 && !h1 };
}
const warns30 = (b, rows) => ((b && b.warns) || []).concat(rows || []).map((w) => w.text || '');
// Прогон: acts — 'w:мс' (подождать), 'net:режим', 'type:i:текст' (печать в поле i), 'erase:i', 'submit', 'like:i' (сердце карточки i),
// 'btn:текст' (кнопка по тексту), 'go:/путь' (ссылка Router), 'load:/путь' (адрес набран — загрузка заново).
function sim30(P, acts, o) {
  o = o || {};
  const pv = API_NET.mode;
  API_NET.mode = o.mode || 'fast';
  let b = fresh30(P, o);
  const res = { rows: [], snaps: [], reloads: 0, net: 0, b0: b };
  if (b.fxReset) b.fxReset();
  let t = 0, sess = b.session ? b.session() : null;
  const take = (rows) => {
    if (!rows) return;
    res.rows.push(...rows);
    if (rows.reload) { res.reloads += 1; b = fresh30(P, Object.assign({}, o, { loc: b.loc || '/' })); if (b.fxReset) b.fxReset(); sess = b.session ? b.session() : null; t = 0; return; }
    if (rows.next) { b = rows.next; sess = b.session ? b.session() : null; }
  };
  const tick = (ms) => {
    const end = t + ms;
    while (t < end) {
      t += 50;
      if (!live30(b) || !b.fxBox) break;
      // Запросы без конца: восьми хватает, чтобы это увидеть, — дальше счёт только вешал бы урок на секунды.
      if (((b.fxBox.reg && b.fxBox.reg.net) || []).length >= 8) break;
      if (b.fxNext) { const r = b.fxNext(); res.rows.push(...r.rows); if (!r.b) break; b = r.b; sess = b.session ? b.session() : null; continue; }
      const r = rxTick(b, t);
      res.rows.push(...r.rows);
      if (r.b && r.b !== b) { b = r.b; sess = b.session ? b.session() : null; }
    }
  };
  const ins = () => els30(b, 'input');
  const click = (h, type, val, form) => { if (h == null || !b.click) return; RX_CLICK.t = t; take(b.click(h, type || 'click', sess, val, form)); };
  tick(o.wait0 == null ? 1500 : o.wait0);
  for (const a of acts || []) {
    if (!live30(b)) break;
    if (a.indexOf('w:') === 0) tick(+a.slice(2));
    else if (a.indexOf('net:') === 0) API_NET.mode = a.slice(4);
    else if (a.indexOf('type:') === 0) {
      const [, i, s0] = a.match(/^type:(\d+):(.*)$/);
      // Курсор печатает на языке урока (19.12.2026): «Yangi» в русском уроке — «Новое».
      const s = typeof rxTr === 'function' ? rxTr(s0) : s0;
      for (const ch of s) { const inp = ins()[+i]; if (!inp) break; const v0 = attr30(inp, 'value'); click(hix30(inp, 'onChange'), 'onChange', String(v0 == null ? '' : v0) + ch); if (!live30(b)) break; }
    } else if (a.indexOf('erase:') === 0) {
      const i = +a.slice(6);
      for (let k = 0; k < 40; k++) { const inp = ins()[i]; if (!inp) break; const v0 = String(attr30(inp, 'value') == null ? '' : attr30(inp, 'value')); if (!v0) break; click(hix30(inp, 'onChange'), 'onChange', v0.slice(0, -1)); if (!live30(b)) break; }
    } else if (a === 'submit') {
      const f = els30(b, 'form')[0];
      if (!f) continue;
      const fc = hix30(f, 'onClick');
      let prev = false;
      if (fc != null) { const r = b.click(fc, 'onClick', sess, undefined, true); prev = !!r.prevented; take(r); }
      if (prev || !live30(b)) continue;
      const f2 = els30(b, 'form')[0];
      const fs = f2 && hix30(f2, 'onSubmit');
      if (fs != null) take(b.click(fs, 'onSubmit', sess));
      else { res.reloads += 1; b = fresh30(P, o); sess = b.session ? b.session() : null; }
    } else if (a.indexOf('like:') === 0) {
      const bt = els30(b, 'button', 'like')[+a.slice(5)];
      if (bt) click(hix30(bt, 'onClick'));
    } else if (a.indexOf('btn:') === 0) {
      const bt = els30(b, 'button').find((x) => txt30(x) === a.slice(4));
      if (bt) click(hix30(bt, 'onClick'));
    } else if (a.indexOf('go:') === 0) {
      const to = a.slice(3);
      const L = els30(b, 'a').find((x) => attr30(x, 'href') === to);
      if (!L) { res.snaps.push(Object.assign({ a, noLink: true }, view30(b))); continue; }
      if (L.link) b = b.goto(rxUrlPath(rxRouteTo(to)), true);
      else { res.reloads += 1; b = b.goto(rxUrlPath(to), false); if (b.fxReset) b.fxReset(); }
      sess = b.session ? b.session() : null;
    } else if (a.indexOf('load:') === 0) { b = b.goto(rxUrlPath(a.slice(5)), false); if (b.fxReset) b.fxReset(); sess = b.session ? b.session() : null; t = 0; tick(1500); }
    res.snaps.push(Object.assign({ a, t }, view30(b)));
  }
  res.net = ((b && b.fxBox && b.fxBox.reg.net) || []).length;
  res.b = b;
  API_NET.mode = pv;
  return res;
}
const crash30 = (r) => { const w = (r.rows || []).concat((r.b && r.b.warns) || []).find((x) => x.lvl === 'error' && /Uncaught|TypeError|ReferenceError|Too many|Maximum/.test(x.text || '')); return (w && w.text) || ((r.b && r.b.rt && r.b.rt.text) || ''); };
const pre30 = (v, keys) => { for (const k of keys) { const s = norm30(v[k]); if (!s) return { why: 'blank', k }; } return null; };

// ── Станции: поля и проверки ───────────────────────────────────────────────────────────────────
// Поле: { k — ключ значения, file, at — строка с этим текстом (в верном коде), tpl — строка с «¤», w — ширина }.
const F30 = {
  1: [{ k: 'h1', file: 'components/Header.jsx', at: '<h1>', tpl: '      <h1>¤</h1>', w: 12 }, { k: 'exp', file: 'components/Header.jsx', at: 'export def', tpl: '¤', w: 18 }, { k: 'tag', file: AF, at: '      <Header />', tpl: '      <¤ />', w: 8 }],
  2: [{ k: 'map', file: AF, at: '        {items.map(', tpl: '        {¤}', w: 30 }],
  3: [{ k: 'click', file: 'components/Card.jsx', at: 'className="like" onClick=', tpl: '      <button className="like" onClick={¤}>', w: 20 }, { k: 'cond', file: 'components/Card.jsx', at: '<FaHeart />', tpl: '        <FaHeart /> {¤ && <span>{likes}</span>}', w: 9 }],
  4: [{ k: 'pd', file: AF, at: 'event.', tpl: '    event.¤;', w: 14 }, { k: 'ecnd', file: AF, at: '    if (name', tpl: '    if (¤) return;', w: 11 }, { k: 'add', file: AF, at: '    setItems(', tpl: '    setItems(¤);', w: 16 }],
  5: [{ k: 'filt', file: AF, at: '  const shown', tpl: '  const shown = items.filter((item) => ¤);', w: 30 }, { k: 'onq', file: AF, at: 'onChange={(e) => setQuery', tpl: '        onChange={(e) => ¤}', w: 22 }, { k: 'msg', file: AF, at: 'className="none"', tpl: '      {¤ && <p className="none">' + NONE30 + '</p>}', w: 16 }],
  6: [{ k: 'nav', file: 'components/Header.jsx', at: '<NavLink to="/about"', tpl: '        ¤', w: 34 }, { k: 'rAbout', file: AF, at: 'path="/about"', tpl: '        ¤', w: 34 }, { k: 'rAll', file: AF, at: 'path="*"', tpl: '        ¤', w: 34 }],
  7: [{ k: 'setv', file: 'pages/Home.jsx', at: '.then((res)', tpl: '      .then((res) => setItems(¤))', w: 18 }, { k: 'fin', file: 'pages/Home.jsx', at: '      .finally(', tpl: '      .¤(() => setLoading(false));', w: 7 }, { k: 'deps', file: 'pages/Home.jsx', at: '  }, []);', tpl: '  }, ¤);', w: 4 }],
  8: [{ k: 'ruT', file: 'i18n.js', after: '  ru: {', at: '      title: "', tpl: '      title: "¤",', w: 14 }, { k: 'ruA', file: 'i18n.js', after: '  ru: {', at: '      add: "', tpl: '      add: "¤",', w: 10 }, { k: 'ruN', file: 'i18n.js', after: '  ru: {', at: '      none: "', tpl: '      none: "¤",', w: 16 }, { k: 'tkey', file: 'components/Header.jsx', at: '{t("title")}', tpl: '      <h1>{t("¤")}</h1>', w: 6 }]
};
// Строка поля st в файле f (номер в верном коде станции).
const fieldLn30 = (st, th, fld) => {
  const L = proj30(st, th, {}).files[fld.file];
  const from = fld.after ? lnOf(L, fld.after) : 0;
  const i = L.findIndex((x, k) => k >= from && x.indexOf(fld.at) >= 0);
  return i + 1;
};
// Чистка ввода: кавычки «умные» → обычные; в полях выражений — без «;» в конце.
const clean30 = (k, v) => { let s = norm30(v); if (['h1', 'ruT', 'ruA', 'ruN', 'tkey'].indexOf(k) >= 0) s = s.replace(/^"(.*)"$/, '$1'); else s = s.replace(/;+$/, ''); if (k === 'exp') s = s + ';'; return s; };

// base — что уже есть у сайта ученика (название h1, цвет, иконка) — подставляется под поля станции.
function check30(st, th, raw, base) {
  const v = Object.assign({}, base || {});
  Object.keys(raw || {}).forEach((k) => { v[k] = clean30(k, raw[k]); });
  const keys = (F30[st] || []).map((f) => f.k);
  const e = pre30(raw || {}, keys);
  if (e) return e;
  // Русские буквы — только в тексте (название, словарь ru); в коде — своя причина.
  // В русском и английском уроке текст в кавычках и между тегами — на языке урока (rxCyr движка, 19.12.2026).
  if (keys.some((k) => ['h1', 'ruT', 'ruA', 'ruN'].indexOf(k) < 0 && (typeof rxCyr === 'function' ? rxCyr(v[k]) : hasCyr30(v[k])))) return { why: 'cyr' };
  const P = proj30(st, th, v);
  const fn = CHK30[st];
  return fn ? fn(P, th, vOf30(th, v)) : { why: 'ok' };
}
const CHK30 = {
  1: (P, th, v) => {
    const b = build30(P);
    const w = view30(b);
    if (w.syntax) return { why: 'syntax', b };
    if (w.white) return { why: /export named 'default'/.test(w.crash) ? 'noExport' : 'other', b, crash: w.crash };
    if (!w.h1) return { why: /^[a-z]/.test(v.tag) ? 'lower' : 'other', b };
    if (w.h1 !== v.h1) return { why: 'other', b };
    return { why: 'ok', b };
  },
  2: (P, th, v) => {
    const b = build30(P);
    const w = view30(b);
    if (w.syntax) return { why: 'syntax', b };
    if (w.white) return { why: 'white', b, crash: w.crash };
    const want = TH30[th].items.map((x) => x[0]);
    if (w.cards.length !== 3) return { why: w.cards.length ? 'count' : 'noMap', b };
    if (w.cards.every((c) => !c)) return { why: 'noProps', b };
    if (JSON.stringify(w.cards) !== JSON.stringify(want)) return { why: new Set(w.cards).size === 1 ? 'byHand' : 'other', b };
    if (w.texts.join('|') !== TH30[th].items.map((x) => x[1]).join('|')) return { why: 'noProps', b };
    if (warns30(b).some((t) => /unique "key"|same key/.test(t))) return { why: 'noKey', b };
    return { why: 'ok', b };
  },
  3: (P, th, v) => {
    const b = build30(P);
    const w = view30(b);
    if (w.syntax) return { why: 'syntax', b };
    if (w.white) return { why: /Too many re-renders/.test(w.crash) || /Too many re-renders/.test(warns30(b).join(' ')) ? 'called' : 'white', b, crash: w.crash };
    if (w.likes.some((x) => /\d/.test(x))) return { why: 'zero', b };
    const r = sim30(P, ['like:0', 'like:0'], { wait0: 0 });
    const s1 = r.snaps[0], s2 = r.snaps[1];
    if (!s2 || s2.white) return { why: 'white', b: r.b, crash: crash30(r) };
    if (s1.likes[0] !== '1' || s2.likes[0] !== '2') return { why: s2.likes[0] ? 'other' : 'stuck', b: r.b };
    if (s2.likes.slice(1).some((x) => x)) return { why: 'other', b: r.b };
    return { why: 'ok', b: r.b };
  },
  4: (P, th, v) => {
    const b = build30(P);
    const w = view30(b);
    if (w.syntax) return { why: 'syntax', b };
    if (w.white) return { why: 'white', b, crash: w.crash };
    const r = sim30(P, ['type:0:Yangi', 'submit', 'submit'], { wait0: 0 });
    const cr = crash30(r);
    if (/is not a function/.test(cr) || /push/.test(v.add)) return { why: 'push', b: r.b, crash: cr };
    if (r.reloads) return { why: 'reload', b: r.b };
    const s1 = r.snaps[1], s2 = r.snaps[2];
    if (!s1 || s1.white) return { why: 'white', b: r.b, crash: cr };
    if (s1.cards.length !== 4 || s1.cards.indexOf(typeof rxTr === 'function' ? rxTr('Yangi') : 'Yangi') < 0) return { why: 'push', b: r.b };
    if (s2 && s2.cards.length > 4) return { why: 'empty', b: r.b };
    return { why: 'ok', b: r.b };
  },
  5: (P, th, v) => {
    const b = build30(P);
    const w = view30(b);
    if (w.syntax) return { why: 'syntax', b };
    if (w.white) return { why: 'white', b, crash: w.crash };
    const it = TH30[th].items.map((x) => x[0]);
    const want = it.filter((x) => x.toLowerCase().indexOf(TH30[th].q.toLowerCase()) >= 0);
    const acts = ['type:1:' + TH30[th].q, 'erase:1', 'type:1:zzz'];
    const r = sim30(P, acts, { wait0: 0 });
    // На странице — тот шаг, где видно, что не так (после «MAL», после стирания).
    const at = (k) => sim30(P, acts.slice(0, k), { wait0: 0 }).b;
    const [a, x, z] = r.snaps;
    if (!a || a.white || !x || x.white || !z || z.white) return { why: 'white', b: r.b, crash: crash30(r) };
    if (x.cards.length < 3) return { why: 'lost', b: at(2) };
    if (JSON.stringify(a.cards) !== JSON.stringify(want)) return { why: a.cards.length === 0 ? 'case' : 'other', b: at(1) };
    if (a.none || x.none) return { why: 'msgWrong', b: at(a.none ? 1 : 2) };
    if (z.cards.length) return { why: 'other', b: r.b };
    if (!z.none) return { why: 'noMsg', b: r.b };
    return { why: 'ok', b: r.b };
  },
  6: (P, th, v) => {
    const b = build30(P);
    const w = view30(b);
    if (w.syntax) return { why: 'syntax', b };
    if (w.white) return { why: 'white', b, crash: w.crash };
    const L = w.links.find((x) => x.href === '/about');
    if (!L) return { why: 'noLink', b };
    if (!L.link) return { why: 'aTag', b };
    const r = sim30(P, ['go:/about'], { wait0: 0 });
    const s = r.snaps[0];
    if (!s || s.white || s.h2.indexOf('Men haqimda') < 0) return { why: 'noAbout', b: r.b };
    const b2 = build30(P, { loc: '/kontakt' });
    const w2 = view30(b2);
    if (w2.white || w2.h2.indexOf('Sahifa topilmadi') < 0) return { why: 'no404', b: b2 };
    if (w2.cards.length) return { why: 'no404', b: b2 };
    return { why: 'ok', b };
  },
  7: (P, th, v) => {
    const b = build30(P);
    if (b.overlay) return { why: 'syntax', b };
    const f = sim30(P, ['w:1500'], { mode: 'fast', wait0: 300 });
    const cr = crash30(f);
    if (f.net > 3) return { why: 'loopDeps', b: f.b };
    if (/is not a function/.test(cr)) return { why: 'noData', b: f.b, crash: cr };
    if (f.b && f.b.rt) return { why: 'white', b: f.b, crash: cr };
    const fs = f.snaps[0];
    if (fs.loading) return { why: 'forever', b: f.b };
    if (fs.cards.length < 6) return { why: 'other', b: f.b };
    const s = sim30(P, ['w:1000', 'w:3500'], { mode: 'slow', wait0: 0 });
    if (!s.snaps[0].loading || s.snaps[1].cards.length < 6) return { why: 'other', b: s.b };
    const x = sim30(P, ['w:2000'], { mode: 'off', wait0: 0 });
    const xs = x.snaps[0];
    if (xs.loading) return { why: 'forever', b: x.b, mode: 'off' };
    if (!xs.error) return { why: 'other', b: x.b, mode: 'off' };
    return { why: 'ok', b: f.b, runs: [['fast', 'list'], ['slow', 'list'], ['off', 'error']] };
  },
  8: (P, th, v) => {
    const b = build30(P, { mode: 'fast' });
    if (b.overlay) return { why: 'dictSyntax', b };
    const u = sim30(P, ['w:100'], { wait0: 1500 });
    const r = sim30(P, ['w:100', 'type:1:zzz'], { wait0: 1500, lng: 'ru' });
    const us = u.snaps[0], rs = r.snaps[0], rz = r.snaps[1];
    if (!us || us.white || !rs || rs.white) return { why: 'white', b: r.b, crash: crash30(r) };
    if (us.h1 === v.tkey || rs.h1 === v.tkey) return { why: 'keyShown', b: r.b };
    const same = (a, c) => norm30(a).toLowerCase() === norm30(c).toLowerCase();
    if (same(v.ruT, v.h1) || same(v.ruA, "Qo'shish") || same(v.ruN, NONE30)) return { why: 'sameLang', b: r.b };
    if (rs.h1 !== v.ruT || rs.buttons.indexOf(v.ruA) < 0 || !rz || rz.none !== v.ruN) return { why: 'other', b: r.b };
    return { why: 'ok', b: r.b };
  }
};

// ── «Найди и почини» (S12): три раунда на коде финального сайта ────────────────────────────────────
// R1 — setItems(items.push(newItem)) (форма + массив); R2 — useEffect без [] (сервер + эффект: запросы без конца);
// R3 — поиск пишет в items: setItems(shown) (поиск + состояние: после стирания не вернулись).
const S12_R = [
  { key: 'add', at: '    setItems([...items, newItem]);', bad: '    setItems(items.push(newItem));', acts: ['type:0:Yangi', 'submit'],
    fixes: [{ t: '    setItems([...items, newItem]);', ok: true }, { t: '    setItems(newItem);' }, { t: '    setItems(items);' }] },
  { key: 'deps', at: '  }, []);', bad: '  });', acts: ['w:2500'],
    fixes: [{ t: '  }, [items]);' }, { t: '  }, []);', ok: true }, { t: '  }, [error, items]);' }] },
  { key: 'onq', at: '        onChange={(e) => setQuery(e.target.value)}', bad: '        onChange={(e) => { setQuery(e.target.value); setItems(shown); }}', acts: ['type:1:LE', 'erase:1'],
    fixes: [{ t: '        onChange={(e) => setQuery(shown)}' }, { t: '        onChange={(e) => setItems(shown)}' }, { t: '        onChange={(e) => setQuery(e.target.value)}', ok: true }] }
];
const ST_FIN = 8;   // код «найди и почини» и публикации — сайт после станции «Tillar» (вид не трогаем)
function s12Files(th, r, line) {
  const P = proj30(ST_FIN, th, {});
  const R = S12_R[r];
  const home = P.files['pages/Home.jsx'].slice();
  const i = home.indexOf(R.at);
  home[i] = line == null ? R.bad : line;
  return { files: Object.assign({}, P.files, { 'pages/Home.jsx': home }), pkgs: P.pkgs, ln: i + 1 };
}
// Итог правки: R1 — сколько карточек после «Yangi» и ошибка; R2 — сколько запросов за 2,5 с; R3 — сколько карточек после стирания.
function s12Run(th, r, line) {
  const Q = s12Files(th, r, line);
  const R = S12_R[r];
  const x = sim30(Q, R.acts, { wait0: 1500 });
  const last = x.snaps[x.snaps.length - 1] || view30(x.b);
  return { b: x.b, net: x.net, cards: (last && last.cards) || [], first: ((x.snaps[0] && x.snaps[0].cards) || []).length, white: !!(last && last.white) || !live30(x.b), crash: crash30(x) };
}
// Верно: R1 — семь карточек (шесть с сервера и новая); R2 — не больше двух запросов (StrictMode) и шесть карточек;
// R3 — при «LE» карточек меньше, после стирания снова шесть.
const s12Good = (r, res) => (r === 0 ? !res.white && res.cards.length === 7 : r === 1 ? res.net <= 2 && res.cards.length === 6 : !res.white && res.first < 6 && res.cards.length === 6);

// ── S13: адрес на Vercel ───────────────────────────────────────────────────────────────────────
// why: ok | empty | cyr | space | nickBad | noJson (адрес верный, но vercel.json не отправлен — /about напрямую 404).
function nick30(v, pushed) {
  const s = String(v || '').trim().toLowerCase();
  if (!s) return { why: 'empty' };
  if (hasCyr30(s)) return { why: 'cyr' };
  if (/\s/.test(s)) return { why: 'space' };
  if (!/^[a-z0-9-]{2,20}$/.test(s) || /^-|-$/.test(s)) return { why: 'nickBad' };
  if (!pushed) return { why: 'noJson', nick: s };
  return { why: 'ok', nick: s };
}
const host30 = (th, nick) => th + '-' + (nick || 'kodi') + '.vercel.app';
