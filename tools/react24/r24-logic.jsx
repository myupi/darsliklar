// =============================================================================
// ЛОГИКА УРОКА 24 «Сайт на нескольких языках» (без JSX — проверяется в node). Проект «Kodi Run»: src/main.jsx с
// BrowserRouter и import "./i18n", src/i18n.js — словари uz / ru / en по строке на язык, App.jsx и components/ShopItem.jsx.
// t, словари, запасной язык, changeLanguage, зависание от вызова при отрисовке — движок курса (сверено с живыми Vite 8.4.3 +
// React 19.3.1 + i18next 27.2.13 + react-i18next 18.0.3, 16.12.2026). Язык страницы задаётся состоянием «i18n:lng».
// =============================================================================
const FROM = ' fr' + 'om ';
const EXD = 'export def' + 'ault ';
const MF = 'main.jsx', AF = 'App.jsx', IF = 'i18n.js', SF = 'components/ShopItem.jsx';
const PKGS = ['react-router', 'i18next', 'react-i18next'];
const lnOf = (lines, s) => lines.findIndex((x) => x.indexOf(s) >= 0) + 1;
const hasCyr = (v) => /[А-Яа-яЁё]/.test(v);
const LNG = ['uz', 'ru', 'en'];
const normV = (v) => String(v || '').trim().replace(/[“”„«»]/g, '"').replace(/[‘’]/g, "'");

// main.jsx: imp — строка импорта словарей (по умолчанию import "./i18n"; '' — пустая строка на её месте; false — без неё).
const mainOf = (imp) => ["import { StrictMode }" + FROM + "'react'", "import { createRoot }" + FROM + "'react-dom/client'", 'import { BrowserRouter }' + FROM + '"react-router";']
  .concat(imp === false ? [] : [imp == null ? 'import "./i18n";' : imp], ["import App" + FROM + "'./App.jsx'", '', "createRoot(document.getElementById('root')).render(", '  <StrictMode>', '    <BrowserRouter>', '      <App />', '    </BrowserRouter>', '  </StrictMode>,', ')']);
const MAIN = mainOf();
const MAIN0 = mainOf(false);
const MAIN_IMP = 4;

// i18n.js: d — { uz: {…} | 'сырое содержимое', … } по строке на язык; o.lng — начальный язык.
const objIn = (o) => Object.keys(o).map((k) => k + ': ' + JSON.stringify(o[k])).join(', ');
function i18nOf(d, o) {
  o = o || {};
  const L = (l) => { const v = typeof d[l] === 'string' ? d[l] : objIn(d[l]); return '  ' + l + ': { translation: ' + (v ? '{ ' + v + ' }' : '{}') + ' },'; };
  return ['import i18n' + FROM + '"i18next";', 'import { initReactI18next }' + FROM + '"react-i18next";', '', 'const resources = {']
    .concat(Object.keys(d).map(L), ['};', '', 'i18n.use(initReactI18next).init({', '  resources,', '  lng: "' + (o.lng || 'uz') + '",', '  fallbackLng: "uz",', '  interpolation: { escapeValue: false },', '});', '', EXD + 'i18n;']);
}
const D2 = { uz: { title: 'Kodi Run', buy: 'Sotib olish' }, ru: { title: 'Kodi Run', buy: 'Купить' }, en: { title: 'Kodi Run', buy: 'Buy' } };
const I18N = i18nOf(D2);
const RES_LN = [5, 6, 7];
const LNG_LN = lnOf(I18N, '  lng:');
const FB_LN = lnOf(I18N, '  fallbackLng:');

// components/ShopItem.jsx: меч и цена — рисунками (CSS), текст — только на кнопке.
const itemOf = (btn) => ['import { useTranslation }' + FROM + '"react-i18next";', '', 'function ShopItem({ price }) {', '  const { t } = useTranslation();', '  return (', '    <div className="item">', '      <p className="price">{price}</p>', '      <button>' + (btn || '{t("buy")}') + '</button>', '    </div>', '  );', '}', '', EXD + 'ShopItem;'];
const ITEM = itemOf();
const ITEM0 = ['function ShopItem({ price }) {', '  return (', '    <div className="item">', '      <p className="price">{price}</p>', '      <button>Sotib olish</button>', '    </div>', '  );', '}', '', EXD + 'ShopItem;'];

// App.jsx: o.plain — без переводов; o.h1 — содержимое заголовка; o.langs — кнопки языков; o.on[l] — свой onClick кнопки.
const langBtn = (l, on) => '        <button onClick=' + (on || '{() => i18n.changeLanguage("' + l + '")}') + '>' + l.toUpperCase() + '</button>';
function appOf(o) {
  o = o || {};
  if (o.plain) return ['import ShopItem' + FROM + '"./components/ShopItem";', '', 'function App() {', '  return (', '    <div className="app">', '      <h1>Kodi Run</h1>', '      <ShopItem price={50} />', '    </div>', '  );', '}', '', EXD + 'App;'];
  const langs = o.langs || [];
  return ['import { useTranslation }' + FROM + '"react-i18next";', 'import ShopItem' + FROM + '"./components/ShopItem";', '', 'function App() {', '  const ' + (o.hook || (langs.length ? '{ t, i18n }' : '{ t }')) + ' = useTranslation();', '  return (', '    <div className="app">', '      <h1>' + (o.h1 || '{t("title")}') + '</h1>']
    .concat(langs.length ? ['      <div className="langs">'].concat(langs.map((l) => langBtn(l, o.on && o.on[l])), ['      </div>']) : [],
      ['      <ShopItem price={50} />', '    </div>', '  );', '}', '', EXD + 'App;']);
}
const APP0 = appOf({ plain: true });

// ── Проект и чтение страницы ─────────────────────────────────────────────────────────────────────
const filesOf = (o) => { const f = { [MF]: o.main || MAIN, [AF]: o.app, [IF]: o.i18n || I18N }; if (o.item !== false) f[SF] = o.item || ITEM; return f; };
const projOf = (o) => rxProject(filesOf(o), AF, { pkgs: PKGS, loc: o.loc || '/', state: o.lng ? { 'i18n:lng': o.lng } : undefined });
const isLive = (b) => !!(b && b.ok && !b.rt && !b.hang && !b.statik && b.tree);
const txtOf = (nd) => {
  if (!nd) return '';
  if (nd.t === 'text') return nd.v;
  if (nd.t === 'expr') { const own = 'val' in nd ? (Array.isArray(nd.val) || nd.val == null || typeof nd.val === 'boolean' || typeof nd.val === 'object' ? '' : String(nd.val)) : ''; return own + (nd.dkids || []).map(txtOf).join('') + (nd.jsx || []).map(txtOf).join(''); }
  return (nd.kids || []).map(txtOf).join('');
};
const elsOf = (b, tag) => { const out = []; const w = (n) => { if (!n) return; if (n.t === 'el' && n.tag === tag) out.push(n); (n.kids || []).forEach(w); (n.dkids || []).forEach(w); (n.jsx || []).forEach(w); }; if (b && b.tree) w(b.tree); return out; };
const textsOf = (b, tag) => elsOf(b, tag).map((x) => txtOf(x).trim());
// Кнопка по тексту: hix её onClick (для нажатия без экрана).
const btnHix = (b, text) => { const bt = elsOf(b, 'button').find((x) => txtOf(x).trim() === text); const a = bt && bt.attrs.find((y) => y.name === 'onClick'); return a && a.value && typeof a.value === 'object' ? a.value.hix : null; };
// Нажатие без экрана: { rows, b } — новая сборка (или прежняя, если состояние не менялось).
const pressSim = (b, text) => { const h = btnHix(b, text); if (h == null || !b.click) return { rows: [], b, none: true }; const rows = b.click(h, 'click', b.session()); return { rows, b: rows.next || b }; };

// ── S1: две копии сайта ───────────────────────────────────────────────────────────────────────
const s1App = (lang, price) => ['function App() {', '  return (', '    <div className="app">', '      <h1>Kodi Run</h1>', '      <h2>' + (lang === 'ru' ? 'Магазин' : "Do'kon") + '</h2>', '      <div className="item">', '        <p className="price">' + price + '</p>', '        <button>' + (lang === 'ru' ? 'Купить' : 'Sotib olish') + '</button>', '      </div>', '    </div>', '  );', '}', '', EXD + 'App;'];
const S1_PRICE_LN = 7;
const s1Proj = (lang, price) => rxProject({ [MF]: MAIN0, [AF]: s1App(lang, price) }, AF, { pkgs: ['react-router'] });

// ── S4: поле ────────────────────────────────────────────────────────────────────────────────
const S4_APP = appOf({});
const S4_R = [
  { file: AF, line: lnOf(S4_APP, '<h1>'), slot: '      <h1>{¤}</h1>', w: 10, sample: 't("title")', lines: (v) => appOf({ h1: '{' + v + '}' }) },
  { file: IF, line: 6, slot: '  ru: { translation: { title: "Kodi Run", buy: ¤ } },', w: 10, sample: '"Купить"', lines: (v) => i18nOf({ uz: D2.uz, ru: 'title: "Kodi Run", buy: ' + v, en: D2.en }) }
];
// Скрытый прогон R1: у каждого языка свой заголовок — проходит только t("title").
const S4_HID = i18nOf({ uz: { title: 'Kodi Run uz', buy: 'Sotib olish' }, ru: { title: 'Kodi Run ru', buy: 'Купить' }, en: { title: 'Kodi Run en', buy: 'Buy' } });
function s4Check(v0, r) {
  const v = normV(v0).replace(/;\s*$/, '');
  if (!v) return { why: 'empty' };
  if (r === 0) {
    if (hasCyr(v)) return { why: 'cyr' };
    const inner = v.replace(/^\{\s*/, '').replace(/\s*\}$/, '');
    const lines = S4_R[0].lines(inner);
    const run = (lng, i18n) => projOf({ app: lines, i18n, lng });
    const b = run(null);
    const out = (why) => ({ why, lines, b, file: AF });
    if (b.overlay || b.ok === false) return out('syntax');
    if (b.rt) return out(/^ReferenceError: [A-Za-z_$][\w$]* is not defined/.test(b.rt.text) && /^t\s*\(\s*[A-Za-z_$][\w$]*\s*\)$/.test(inner) ? 'noQuotes' : 'white');
    if (!/\bt\s*\(/.test(inner)) return out('str');
    const hh = LNG.map((l) => textsOf(run(l, S4_HID), 'h1')[0] || '');
    if (hh[0] === 'Kodi Run uz' && hh[1] === 'Kodi Run ru' && hh[2] === 'Kodi Run en') return out('ok');
    const km = /^t\s*\(\s*(["'`])([^"'`]*)\1\s*\)$/.exec(inner);
    const shown = textsOf(b, 'h1')[0] || '';
    if (km && shown === km[2] && km[2] !== 'title') return out('typo');
    if (km && km[2] !== 'title') return out('wrongKey');
    return out('other');
  }
  const lines = S4_R[1].lines(v);
  const run = (lng) => projOf({ app: S4_APP, i18n: lines, lng });
  const b = run('ru');
  const out = (why) => ({ why, lines, b, file: IF });
  if (b.overlay || b.ok === false) return out('syntax');
  if (b.rt) return out(/is not defined/.test(b.rt.text) && !/["'`]/.test(v) ? 'noQuotes2' : 'white');
  const bt = textsOf(b, 'button')[0] || '';
  const uzB = textsOf(run('uz'), 'button')[0] || '', enB = textsOf(run('en'), 'button')[0] || '';
  if (uzB !== 'Sotib olish' || enB !== 'Buy' || (textsOf(b, 'h1')[0] || '') !== 'Kodi Run') return out('other2');
  if (/^купить$/i.test(bt.trim())) return out('ok');
  if (bt === 'buy') return out('key');
  if (/^sotib olish$/i.test(bt.trim())) return out('uzWord');
  return out('other2');
}

// ── S5: переключатель, меню, монеты ─────────────────────────────────────────────────────────────
const DM = {
  uz: { title: 'Kodi Run', home: 'Bosh sahifa', shop: "Do'kon", hello: 'Xush kelibsiz!', buy: 'Sotib olish' },
  ru: { title: 'Kodi Run', home: 'Главная', shop: 'Магазин', hello: 'Добро пожаловать!', buy: 'Купить' },
  en: { title: 'Kodi Run', home: 'Home', shop: 'Shop', hello: 'Welcome!', buy: 'Buy' }
};
const S5_I18N = i18nOf(DM);
const S5_APP = ['import { useState }' + FROM + '"react";', 'import { Link, Routes, Route }' + FROM + '"react-router";', 'import { useTranslation }' + FROM + '"react-i18next";', 'import ShopItem' + FROM + '"./components/ShopItem";', '',
  'function Home() {', '  const { t } = useTranslation();', '  return (', '    <h2>{t("hello")}</h2>', '  );', '}', '', 'function Shop() {', '  return (', '    <ShopItem price={50} />', '  );', '}', '',
  'function App() {', '  const { t, i18n } = useTranslation();', '  const [coins, setCoins] = useState(100);', '  return (', '    <div className="app">', '      <h1>{t("title")}</h1>', '      <div className="langs">', langBtn('uz'), langBtn('ru'), langBtn('en'), '      </div>',
  '      <nav>', '        <Link to="/">{t("home")}</Link>', '        <Link to="/shop">{t("shop")}</Link>', '      </nav>', '      <div className="bank">', '        <p className="coins">{coins}</p>', '        <button onClick={() => setCoins(coins + 20)}>+20</button>', '      </div>',
  '      <Routes>', '        <Route path="/" element={<Home />} />', '        <Route path="/shop" element={<Shop />} />', '      </Routes>', '    </div>', '  );', '}', '', EXD + 'App;'];

// ── S6: предсказание ────────────────────────────────────────────────────────────────────────────
// Раунд: a — основной, t — близнец; у каждого: файлы, что нажмёт курсор (go), какой текст читать (tag), варианты.
// Вариант: { k, txt } — txt: текст элемента на странице; k: 'white' — белая страница; lab — подпись (иначе txt).
const S6_APP3 = appOf({ langs: ['uz', 'ru', 'en'] });
const S6_R = [
  { why: false,
    a: { tab: SF, hl: 8, files: { item: itemOf('{t("bye")}'), app: S6_APP3 }, go: null, tag: 'item', opts: [{ k: 'word', txt: 'Sotib olish' }, { k: 'key', txt: 'bye' }, { k: 'empty', txt: '' }, { k: 'white' }] },
    t: { tab: SF, hl: 8, files: { item: itemOf('{t("bay")}'), app: S6_APP3 }, go: null, tag: 'item', opts: [{ k: 'key', txt: 'bay' }, { k: 'word', txt: 'Sotib olish' }, { k: 'white' }, { k: 'empty', txt: '' }] } },
  { why: true,
    a: { tab: IF, hl: 7, files: { i18n: i18nOf({ uz: D2.uz, ru: D2.ru, en: { buy: 'Buy' } }), app: S6_APP3 }, go: 'EN', tag: 'h1', opts: [{ k: 'key', txt: 'title' }, { k: 'fb', txt: 'Kodi Run' }, { k: 'emptyH', txt: '' }, { k: 'white' }] },
    t: { tab: IF, hl: 6, files: { i18n: i18nOf({ uz: D2.uz, ru: { title: 'Kodi Run' }, en: D2.en }), app: S6_APP3 }, go: 'RU', tag: 'item', opts: [{ k: 'ru', txt: 'Купить' }, { k: 'key', txt: 'buy' }, { k: 'white' }, { k: 'fb', txt: 'Sotib olish' }] } },
  { why: false,
    a: { tab: AF, hl: 12, files: { app: appOf({ langs: ['uz', 'ru', 'de'] }) }, go: 'DE', tag: 'item', opts: [{ k: 'de', txt: 'Kaufen' }, { k: 'keys', txt: 'buy' }, { k: 'uzP', txt: 'Sotib olish' }, { k: 'white' }] },
    t: { tab: AF, hl: 12, files: { app: appOf({ langs: ['uz', 'ru', 'fr'] }) }, go: 'FR', tag: 'item', opts: [{ k: 'uzP', txt: 'Sotib olish' }, { k: 'fr', txt: 'Acheter' }, { k: 'keys', txt: 'buy' }, { k: 'white' }] } }
];
const s6Text = (b, tag) => { const a = textsOf(b, tag === 'item' ? 'button' : tag); return (tag === 'item' ? a[a.length - 1] : a[0]) || ''; };
const s6Files = (Q) => filesOf({ app: Q.files.app, item: Q.files.item, i18n: Q.files.i18n });
const s6Proj = (Q) => projOf({ app: Q.files.app, item: Q.files.item, i18n: Q.files.i18n });
// Что покажет страница после нажатия курсора: индекс верного варианта (считает движок).
function s6Right(Q) {
  let b = s6Proj(Q);
  if (Q.go) b = pressSim(b, Q.go).b;
  if (!isLive(b)) return Q.opts.findIndex((o) => o.k === 'white');
  const tx = s6Text(b, Q.tag);
  return Q.opts.findIndex((o) => o.k !== 'white' && o.txt === tx);
}

// ── S7: сборка словаря меню ──────────────────────────────────────────────────────────────────────
const MENU_UZ = { home: 'Bosh sahifa', shop: "Do'kon", profile: 'Profil' };
const MENU_RU = { home: 'Главная', shop: 'Магазин', profile: 'Профиль' };
const MENU_EN = { home: 'Home', shop: 'Shop', profile: 'Profile' };
const s7App = (first, o) => {
  o = o || {};
  return ['import { Link }' + FROM + '"react-router";', 'import { useTranslation }' + FROM + '"react-i18next";', '', 'function App() {', '  const { t, i18n } = useTranslation();', '  return (', '    <div className="app">', '      <h1>Kodi Run</h1>', '      <div className="langs">', langBtn('uz'), langBtn('ru'), langBtn('en', o.en), '      </div>',
    '      <nav>', '        <Link to="/">' + first + '</Link>', '        <Link to="/shop">{t("shop")}</Link>', '        <Link to="/profile">' + (o.prof || '{t("profile")}') + '</Link>', '      </nav>', '    </div>', '  );', '}', '', EXD + 'App;'];
};
const s7I18n = (ru, en) => i18nOf({ uz: MENU_UZ, ru, en });
const S7_LINK_LN = lnOf(s7App('¤'), '<Link to="/">');
// Места по порядку: русский словарь, английский, первая ссылка меню.
const S7_PLACES = [{ file: IF, ln: 6 }, { file: IF, ln: 7 }, { file: AF, ln: S7_LINK_LN }];
const S7_PIECES = [
  { id: 'x2', t: 'home: "home", shop: "shop", profile: "profile"', why: 'sameWord' },
  { id: 'p0', t: objIn(MENU_RU), place: 0 },
  { id: 'x3', t: '{t(home)}', why: 'noQuotes' },
  { id: 'p2', t: '{t("home")}', place: 2 },
  { id: 'x1', t: 'главная: "Главная", магазин: "Магазин", профиль: "Профиль"', why: 'ruKey' },
  { id: 'p1', t: objIn(MENU_EN), place: 1 }
];
// Код по числу заполненных мест k: текущее место — «¤», ещё не дошедшие — пусто («{}» в словаре, «…» в ссылке).
const s7Files = (k) => ({ [MF]: MAIN, [AF]: s7App(k === 2 ? '{¤}' : k > 2 ? '{t("home")}' : '{…}'), [IF]: i18nOf({ uz: MENU_UZ, ru: k > 0 ? objIn(MENU_RU) : k === 0 ? '¤' : '', en: k > 1 ? objIn(MENU_EN) : k === 1 ? '¤' : '' }) });
// Для страницы: незаполненный словарь пустой (слова приходят из запасного языка), ссылка до своей очереди — «…».
const s7Proj = (k) => rxProject({ [MF]: MAIN, [AF]: s7App(k > 2 ? '{t("home")}' : '…'), [IF]: s7I18n(k > 0 ? MENU_RU : {}, k > 1 ? MENU_EN : {}) }, AF, { pkgs: PKGS });

// ── S8: найди и почини ───────────────────────────────────────────────────────────────────────────
const S8_I18N = s7I18n(MENU_RU, MENU_EN);
const S8_APP = s7App('{t("home")}');
const s8Swap = (lines, n, t) => lines.map((x, i) => (i === n - 1 ? t : x));
const S8_PROF_LN = lnOf(S8_APP, '<Link to="/profile">');
const S8_EN_LN = lnOf(S8_APP, 'changeLanguage("en")');
const S8_R = [
  { file: MF, ln: MAIN_IMP, ghost: true, broken: { main: mainOf('') }, acts: ['B:RU'],
    fixes: [
      { t: 'import "i18n";', main: mainOf('import "i18n";') },
      { t: 'import "./i18n";', main: MAIN, ok: true },
      { t: 'import "./i18next";', main: mainOf('import "./i18next";') }
    ] },
  { file: AF, ln: S8_PROF_LN, broken: { app: s7App('{t("home")}', { prof: '{t("profle")}' }) }, acts: ['B:RU'],
    fixes: [
      { t: '<Link to="/profile">{t("Profile")}</Link>', app: s7App('{t("home")}', { prof: '{t("Profile")}' }) },
      { t: '<Link to="/profile">{t(profile)}</Link>', app: s7App('{t("home")}', { prof: '{t(profile)}' }) },
      { t: '<Link to="/profile">{t("profile")}</Link>', app: S8_APP, ok: true }
    ] },
  { file: AF, ln: S8_EN_LN, broken: { app: s7App('{t("home")}', { en: '{i18n.changeLanguage("en")}' }) }, acts: [], check: ['B:EN'],
    fixes: [
      { t: '<button onClick={() => i18n.changeLanguage("en")}>EN</button>', app: S8_APP, ok: true },
      { t: '<button onClick={() => i18n.changeLanguage(en)}>EN</button>', app: s7App('{t("home")}', { en: '{() => i18n.changeLanguage(en)}' }) },
      { t: '<button onClick="i18n.changeLanguage(\'en\')">EN</button>', app: s7App('{t("home")}', { en: '"i18n.changeLanguage(\'en\')"' }) }
    ] }
];
// Файлы раунда: f — выбранная правка (нет — поломка).
const s8Files = (R, f) => ({ [MF]: R.file === MF ? (f ? f.main : R.broken.main) : MAIN, [AF]: R.file === AF ? (f ? f.app : R.broken.app) : S8_APP, [IF]: S8_I18N });
const s8Proj = (files) => rxProject(files, AF, { pkgs: PKGS });
// Хорош ли файл после правки: меню во всех трёх языках, нажатия работают.
function s8Good(files) {
  let b = s8Proj(files);
  if (!isLive(b)) return false;
  const menu = (x) => textsOf(x, 'a').join('|');
  if (menu(b) !== 'Bosh sahifa|Do\'kon|Profil') return false;
  const r1 = pressSim(b, 'RU'); if (r1.rows.some((x) => x.lvl === 'error') || menu(r1.b) !== 'Главная|Магазин|Профиль') return false;
  const r2 = pressSim(r1.b, 'EN'); if (r2.rows.some((x) => x.lvl === 'error') || menu(r2.b) !== 'Home|Shop|Profile') return false;
  return true;
}

// ── S9: свой перевод ─────────────────────────────────────────────────────────────────────────────
const S9_KEYS = ['uz', 'ru', 'en', 'hook', 'name'];
const S9_TABS = { uz: IF, ru: IF, en: IF, hook: AF, name: AF };
const s9App = (hook, name, who) => ['import { useTranslation }' + FROM + '"react-i18next";', '', 'function App() {', '  ' + hook, '  return (', '    <div className="app profile">', '      <div className="langs">', langBtn('uz'), langBtn('ru'), langBtn('en'), '      </div>',
  '      <h2>' + (who || 'Kodi') + '</h2>', '      <p>{' + name + '}: ' + (who || 'Kodi') + '</p>', '      <p>{t("coins")}: 100</p>', '      <p>{t("lives")}: 3</p>', '    </div>', '  );', '}', '', EXD + 'App;'];
const S9_LN = { uz: 5, ru: 6, en: 7, hook: 4, name: 13 };
const S9_OK = { uz: 'name: "Ism", coins: "Tangalar", lives: "Jonlar"', ru: 'name: "Имя", coins: "Монеты", lives: "Жизни"', en: 'name: "Name", coins: "Coins", lives: "Lives"', hook: 'const { t, i18n } = useTranslation();', name: 't("name")' };
const s9Clean = (f) => {
  const o = {};
  S9_KEYS.forEach((k) => {
    let v = normV(f[k]);
    if (k === 'uz' || k === 'ru' || k === 'en') v = v.replace(/^\{\s*/, '').replace(/\s*\}\s*,?\s*$/, '').replace(/,\s*$/, '');
    if (k === 'name') v = v.replace(/^\{\s*/, '').replace(/\s*\}$/, '');
    if (k === 'hook' && v && !/;\s*$/.test(v)) v += ';';
    o[k] = v;
  });
  return o;
};
const s9Files = (f, who) => ({ [MF]: MAIN, [AF]: s9App(f.hook, f.name, who), [IF]: i18nOf({ uz: f.uz, ru: f.ru, en: f.en }) });
const s9Proj = (f, who, lng) => rxProject(s9Files(f, who), AF, { pkgs: PKGS, state: lng ? { 'i18n:lng': lng } : undefined });
const S9_PKEYS = ['name', 'coins', 'lives'];
const labelsOf = (b) => textsOf(b, 'p').map((x) => x.split(':')[0].trim());
// Скрытый прогон: в английском словаре нет lives — подпись должна прийти из узбекского.
const s9DropLives = (en) => en.split(',').filter((x) => !/^\s*lives\s*:/.test(x)).join(',');
function s9Check(f0, who) {
  if (S9_KEYS.some((k) => !String(f0[k] || '').trim())) return { why: 'fill' };
  const f = s9Clean(f0);
  if (hasCyr(f.hook) || hasCyr(f.name)) return { why: 'cyr', f };
  const b = s9Proj(f, who);
  const out = (why, x) => Object.assign({ why, f, b, files: s9Files(f, who) }, x || {});
  if (b.overlay || b.ok === false) return out(/i18n\.js/.test(b.ovFile || '') ? 'dictSyntax' : 'syntax');
  if (b.rt) {
    if (b.rt.mod && /i18n\.js/.test((b.warns[0] && b.warns[0].sub) || '')) return out('dictQuotes');
    if (/^ReferenceError: t is not defined|^TypeError: t is not a function/.test(b.rt.text)) return out('noT');
    if (/^ReferenceError: [A-Za-z_$][\w$]* is not defined/.test(b.rt.text) && /^t\s*\(\s*[A-Za-z_$][\w$]*\s*\)$/.test(f.name)) return out('noQuotes');
    return out('white');
  }
  const L = LNG.map((l) => labelsOf(l === 'uz' ? b : s9Proj(f, who, l)));
  const chk = { three: false, noKey: false, noReload: false, fb: false };
  const keyish = (x) => S9_PKEYS.indexOf(x) >= 0 || /^[a-z]+$/.test(x) && L.every((y) => y.indexOf(x) >= 0);
  chk.noKey = L.every((y) => y.length === 3 && y.every((x) => x && !keyish(x)));
  const diff = (a, c) => a.some((x, i) => x !== c[i]);
  chk.three = chk.noKey && diff(L[1], L[0]) && diff(L[2], L[0]) && diff(L[1], L[2]);
  const r1 = pressSim(b, 'RU');
  const err = r1.none || r1.rows.some((x) => x.lvl === 'error');
  chk.noReload = !err && diff(labelsOf(r1.b), L[0]);
  const hb = rxProject({ [MF]: MAIN, [AF]: s9App(f.hook, f.name, who), [IF]: i18nOf({ uz: f.uz, ru: f.ru, en: s9DropLives(f.en) }) }, AF, { pkgs: PKGS, state: { 'i18n:lng': 'en' } });
  chk.fb = isLive(hb) && labelsOf(hb)[2] === L[0][2] && L[0][2] !== 'lives';
  const x = { chk, L };
  if (!chk.noKey) return out('keyShown', x);
  if (!chk.three) return out('sameLang', x);
  if (err) return out(/i18n is not defined|changeLanguage is not a function/.test(r1.rows.map((y) => y.text).join('\n')) ? 'noI18n' : 'white', x);
  if (!chk.noReload) return out('sameLang', x);
  if (!chk.fb) return out('keyShown', x);
  return out('ok', x);
}
