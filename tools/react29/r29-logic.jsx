// =============================================================================
// ЛОГИКА УРОКА 29 «Сайт в интернете: GitHub и Vercel» (без JSX — проверяется в node). Сайт «Kodi Run» с Router — движок
// курса (rxProject); проект kodi-run — как у create-vite 9.4.1 (шаблон React с Oxlint, Урок 2). Ответы терминала сверены
// с живыми create-vite 9.4.1, Vite 8.4.3, Git (17.12.2026): .gitignore шаблона, вывод npm run build и preview, git status,
// commit и push; node_modules проекта курса — около 150 МБ и 1 800 файлов; ошибка регистра в импорте — на диске с учётом
// регистра (как сервер Vercel на Linux): [UNRESOLVED_IMPORT] Could not resolve './pages/shop' in src/App.jsx, на Mac сборка
// проходит. Vercel — учебный симулятор (как в курсе Git, Урок 14): лог, 404: NOT_FOUND, rewrites из vercel.json.
// =============================================================================
const FROM = ' fr' + 'om ';
const EXD = 'export def' + 'ault ';
const MF = 'main.jsx', AF = 'App.jsx';
const lnOf = (lines, s) => lines.findIndex((x) => x.indexOf(s) >= 0) + 1;
const VC_DOM = 'kodi-run.vercel.app';
const GH_GIT = 'https://github.com/kodi/kodi-run.git';
const PROMPT = '~/Desktop/kodi-run $';

// ── Сайт Kodi Run (Router) ───────────────────────────────────────────────────
const PG = (name, body) => ['function ' + name + '() {', '  return (', '    <section className="page">'].concat(body.map((x) => '      ' + x), ['    </section>', '  );', '}', '', EXD + name + ';']);
// QA 18.12.2026: на главной — карточки героев, чтобы окно сайта не было пустым.
const HEROES = ['<div className="heroes">'].concat([['Kodi', 90], ['Robo', 75], ['Bulut', 60], ['Zap', 80]].map((h) => '  <div className="hero"><b>' + h[0] + '</b><span>Kuch: ' + h[1] + '</span></div>'), ['</div>']);
const HOME = PG('Home', ['<h2>Bosh sahifa</h2>', "<p>Yugur, sakra, tanga yig'!</p>"].concat(HEROES));
const HOME2 = PG('Home', ['<h2>Bosh sahifa</h2>', '<p>Yangi daraja: Muz qal\'asi!</p>'].concat(HEROES));
const SHOP = PG('Shop', ["<h2>Do'kon</h2>", '<p>Qilich: 50 tanga</p>', '<p>Qalqon: 30 tanga</p>']);
const GUESTS = PG('Guests', ['<h2>Mehmonlar</h2>', '<p>Leanne Graham, Ervin Howell, Clementine Bauch</p>']);
const NOTF = ['import { Link }' + FROM + '"react-router";', ''].concat(PG('NotFound', ['<h2>Sahifa topilmadi</h2>', '<Link to="/">Bosh sahifaga</Link>']));
const MAIN_R = ["import { StrictMode }" + FROM + "'react'", "import { createRoot }" + FROM + "'react-dom/client'", 'import { BrowserRouter }' + FROM + '"react-router";', "import App" + FROM + "'./App.jsx'", '',
  "createRoot(document.getElementById('root')).render(", '  <StrictMode>', '    <BrowserRouter>', '      <App />', '    </BrowserRouter>', '  </StrictMode>,', ')'];
const SHOP_IMP = (p) => 'import Shop' + FROM + '"' + (p || './pages/Shop') + '";';
const appSite = (shopPath) => ['import { Routes, Route, Link }' + FROM + '"react-router";', 'import Home' + FROM + '"./pages/Home";', SHOP_IMP(shopPath), 'import Guests' + FROM + '"./pages/Guests";', 'import NotFound' + FROM + '"./pages/NotFound";', '',
  'function App() {', '  return (', '    <div className="app">', '      <h1>Kodi Run</h1>', '      <nav>', '        <Link to="/">Bosh sahifa</Link>', '        <Link to="/shop">Do\'kon</Link>', '        <Link to="/guests">Mehmonlar</Link>', '      </nav>',
  '      <Routes>', '        <Route path="/" element={<Home />} />', '        <Route path="/shop" element={<Shop />} />', '        <Route path="/guests" element={<Guests />} />', '        <Route path="*" element={<NotFound />} />', '      </Routes>', '    </div>', '  );', '}', '', EXD + 'App;'];
const APP = appSite();
const siteFiles = (o) => ({ [AF]: (o && o.app) || APP, [MF]: MAIN_R, 'pages/Home.jsx': o && o.home2 ? HOME2 : HOME, 'pages/Shop.jsx': SHOP, 'pages/Guests.jsx': GUESTS, 'pages/NotFound.jsx': NOTF });
const SB = new Map();
// Сборка сайта по адресу loc (кеш): страница загружается с этого адреса.
const siteB = (loc, o) => {
  const k = (loc || '/') + '\u0001' + JSON.stringify(o || {});
  let b = SB.get(k);
  if (!b) { b = rxProject(siteFiles(o), AF, { pkgs: ['react-router'], loc: loc || '/' }); SB.set(k, b); }
  return b;
};
// Что отдаёт сервер Vercel на адрес, открытый напрямую: файл из dist, index.html (корень или rewrites) или 404.
// rw — что в vercel.json: null — файла нет, иначе строка destination.
const DIST_FILES = ['/', '/index.html', '/favicon.svg', '/icons.svg'];
const vcServe = (loc, rw) => {
  const p = (loc || '/').replace(/\?.*$/, '');
  if (DIST_FILES.indexOf(p) >= 0) return 'app';
  if (rw == null) return '404';
  return rw === '/index.html' ? 'app' : '404';
};

// ── Проект kodi-run (create-vite 9.4.1, шаблон React с Oxlint) ────────────────
// Корень проводника VS Code: сначала папки, потом файлы (как сортирует VS Code).
const ROOT_DIRS = ['dist', 'node_modules', 'public', 'src'];
const ROOT_FILES = ['.gitignore', '.oxlintrc.json', 'index.html', 'package-lock.json', 'package.json', 'README.md', 'vite.config.js'];
const DIST_KIDS = [{ n: 'assets', dir: true, kids: [{ n: 'index-EBCLYP3d.js' }, { n: 'index-nqMpL4T3.css' }] }, { n: 'favicon.svg' }, { n: 'icons.svg' }, { n: 'index.html' }];
const SRC_KIDS = [{ n: 'assets', dir: true }, { n: 'pages', dir: true, kids: [{ n: 'Guests.jsx' }, { n: 'Home.jsx' }, { n: 'NotFound.jsx' }, { n: 'Shop.jsx' }] }, { n: 'App.css' }, { n: 'App.jsx' }, { n: 'index.css' }, { n: 'main.jsx' }];
const NM_MB = '150 MB';
// .gitignore шаблона Vite — дословно.
const GITIGNORE = ['# Logs', 'logs', '*.log', 'npm-debug.log*', 'yarn-debug.log*', 'yarn-error.log*', 'pnpm-debug.log*', 'lerna-debug.log*', '', 'node_modules', 'dist', 'dist-ssr', '*.local', '', '# Editor directories and files', '.vscode/*', '!.vscode/extensions.json', '.idea', '.DS_Store', '*.suo', '*.ntvs*', '*.njsproj', '*.sln', '*.sw?'];
const GI_NM = lnOf(GITIGNORE, 'node_modules');
const GITIGNORE_BROKEN = GITIGNORE.filter((x, i) => i !== GI_NM - 1);
// dist/index.html после build — дословно (имена файлов из настоящей сборки).
const DIST_INDEX = ['<!doctype html>', '<html lang="en">', '  <head>', '    <meta charset="UTF-8" />', '    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />', '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />', '    <title>kodi-run</title>',
  '    <script type="module" crossorigin src="/assets/index-EBCLYP3d.js"></script>', '    <link rel="stylesheet" crossorigin href="/assets/index-nqMpL4T3.css">', '  </head>', '  <body>', '    <div id="root"></div>', '  </body>', '</html>'];
// package.json проекта курса (create-vite 9.4.1 и пакеты курса; сверено 17.12.2026).
const PKG_JSON = ['{', '  "name": "kodi-run",', '  "private": true,', '  "version": "0.0.0",', '  "type": "module",', '  "scripts": {', '    "dev": "vite",', '    "build": "vite build",', '    "lint": "oxlint",', '    "preview": "vite preview"', '  },',
  '  "dependencies": {', '    "axios": "^1.22.0",', '    "i18next": "^27.2.13",', '    "react": "^19.3.1",', '    "react-dom": "^19.3.1",', '    "react-i18next": "^18.0.3",', '    "react-icons": "^5.7.0",', '    "react-router": "^8.5.4",', '    "styled-components": "^6.7.0"', '  },',
  '  "devDependencies": {', '    "@types/react": "^19.3.3",', '    "@types/react-dom": "^19.3.0",', '    "@vitejs/plugin-react": "^6.3.1",', '    "oxlint": "^1.97.0",', '    "vite": "^8.4.3"', '  }', '}'];
const VERCEL_JSON = (dst) => ['{', '  "rewrites": [', '    {', '      "source": "/(.*)",', '      "destination": "' + (dst || '/index.html') + '"', '    }', '  ]', '}'];
const VJ_DST = 5;

// ── Терминал: настоящие ответы ───────────────────────────────────────────────
// Строка: { p } — приглашение с командой, { t, c } — вывод (c: d — бледный, g — зелёный, r — красный, y — жёлтый).
const cmd = (t) => ({ p: PROMPT, t: ' ' + t });
const BUILD_OUT = [{ t: '' }, { t: '> kodi-run@0.0.0 build' }, { t: '> vite build' }, { t: '' }, { t: 'vite v8.4.3 building client environment for production...', c: 'b' }, { t: 'transforming...' }, { t: '✓ 195 modules transformed.', c: 'g' }, { t: 'rendering chunks...' }, { t: 'computing gzip size...' },
  { t: 'dist/index.html                   0.45 kB │ gzip:  0.29 kB', c: 'd' }, { t: 'dist/assets/index-nqMpL4T3.css    1.78 kB │ gzip:  0.81 kB', c: 'd' }, { t: 'dist/assets/index-EBCLYP3d.js   308.47 kB │ gzip: 97.31 kB', c: 'd' }, { t: '' }, { t: '✓ built in 305ms', c: 'g' }];
const PREVIEW_OUT = [{ t: '' }, { t: '> kodi-run@0.0.0 preview' }, { t: '> vite preview' }, { t: '' }, { t: '  ➜  Local:   http://localhost:4173/', c: 'g' }, { t: '  ➜  Network: use --host to expose', c: 'd' }];
const INIT_OUT = [{ t: 'Initialized empty Git repository in C:/Users/kodi/Desktop/kodi-run/.git/' }];
const STATUS_OUT = [{ t: 'On branch main' }, { t: '' }, { t: 'No commits yet' }, { t: '' }, { t: 'Untracked files:' }, { t: '  (use "git add <file>..." to include in what will be committed)' }]
  .concat(['.gitignore', '.oxlintrc.json', 'README.md', 'index.html', 'package-lock.json', 'package.json', 'public/', 'src/', 'vite.config.js'].map((f) => ({ t: '        ' + f, c: 'r' })), [{ t: '' }, { t: 'nothing added to commit but untracked files present (use "git add" to track)' }]);
const COMMIT_FILES = ['.gitignore', '.oxlintrc.json', 'README.md', 'index.html', 'package-lock.json', 'package.json', 'public/favicon.svg', 'public/icons.svg', 'src/App.css', 'src/App.jsx', 'src/assets/hero.png', 'src/assets/react.svg', 'src/assets/vite.svg', 'src/index.css', 'src/main.jsx', 'src/pages/Guests.jsx', 'src/pages/Home.jsx', 'src/pages/NotFound.jsx', 'src/pages/Shop.jsx', 'vite.config.js'];
const COMMIT_OUT = [{ t: '[main (root-commit) 07f9403] Kodi Run sayti' }, { t: ' 20 files changed, 2301 insertions(+)' }].concat(COMMIT_FILES.map((f) => ({ t: ' create mode 100644 ' + f })));
const PUSH_OUT = [{ t: 'Enumerating objects: 27, done.' }, { t: 'Counting objects: 100% (27/27), done.' }, { t: 'Delta compression using up to 8 threads' }, { t: 'Compressing objects: 100% (26/26), done.' }, { t: 'Writing objects: 100% (27/27), 38.12 KiB | 9.53 MiB/s, done.' },
  { t: 'Total 27 (delta 1), reused 0 (delta 0), pack-reused 0 (from 0)' }, { t: 'To ' + GH_GIT }, { t: ' * [new branch]      main -> main' }, { t: "branch 'main' set up to track 'origin/main'." }];
const COMMIT2_OUT = (msg, sha) => [{ t: '[main ' + (sha || '0249351') + '] ' + msg }, { t: ' 1 file changed, 8 insertions(+)' }].concat(msg === 'vercel.json' ? [{ t: ' create mode 100644 vercel.json' }] : []);
const PUSH2_OUT = (a, b) => [{ t: 'Enumerating objects: 4, done.' }, { t: 'Counting objects: 100% (4/4), done.' }, { t: 'Delta compression using up to 8 threads' }, { t: 'Compressing objects: 100% (3/3), done.' }, { t: 'Writing objects: 100% (3/3), 372 bytes | 372.00 KiB/s, done.' },
  { t: 'Total 3 (delta 1), reused 0 (delta 0), pack-reused 0 (from 0)' }, { t: 'To ' + GH_GIT }, { t: '   ' + (a || '07f9403') + '..' + (b || '0249351') + '  main -> main' }];

// ── Vercel: лог сборки ───────────────────────────────────────────────────────
// fail — путь импорта, который сервер Vercel (Linux, регистр важен) не нашёл.
const VC_LOG = (sha, fail) => [
  { t: 'Running build in Washington, D.C., USA (East) – iad1' }, { t: 'Build machine configuration: 2 cores, 8 GB' }, { t: 'Cloning github.com/kodi/kodi-run (Branch: main, Commit: ' + (sha || '07f9403') + ')' }, { t: 'Cloning completed: 412.000ms' },
  { t: 'Running "vercel build"' }, { t: 'Installing dependencies...' }, { t: 'added 68 packages in 4s', c: 'g' }, { t: 'Running "npm run build"' }, { t: '> kodi-run@0.0.0 build' }, { t: '> vite build' },
  { t: 'vite v8.4.3 building client environment for production...' }, { t: 'transforming...' }]
  .concat(fail ? [
    { t: '✗ Build failed in 47ms', c: 'r' }, { t: 'error during build:', c: 'r' }, { t: "[UNRESOLVED_IMPORT] Could not resolve '" + fail + "' in src/App.jsx", c: 'r' },
    { t: '   ╭─[ src/App.jsx:3:18 ]', c: 'd' }, { t: ' 3 │ ' + SHOP_IMP(fail), c: 'd' }, { t: '   │                  Module not found.', c: 'd' },
    { t: 'Error: Command "npm run build" exited with 1', c: 'r' }
  ] : [
    { t: '✓ 195 modules transformed.', c: 'g' }, { t: 'dist/index.html                   0.45 kB │ gzip:  0.29 kB', c: 'd' }, { t: 'dist/assets/index-EBCLYP3d.js   308.47 kB │ gzip: 97.31 kB', c: 'd' }, { t: '✓ built in 1.21s', c: 'g' },
    { t: 'Build Completed in /vercel/output [9s]' }, { t: 'Deploying outputs...' }, { t: 'Deployment completed', c: 'g' }
  ]);

// ── S4: что уйдёт в GitHub ───────────────────────────────────────────────────
const S4_ITEMS = ROOT_DIRS.concat(ROOT_FILES);
const S4_SKIP = ['node_modules', 'dist'];
const S4_NEED = ['src', 'index.html', 'package.json'];
// marked — выбранные учеником имена. why: ok | modules | dist | missed | missed2 (item — какой файл забыт).
function s4Check(marked) {
  const m = marked || [];
  if (m.indexOf('node_modules') >= 0) return { why: 'modules', item: 'node_modules' };
  if (m.indexOf('dist') >= 0) return { why: 'dist', item: 'dist' };
  const miss = S4_ITEMS.filter((x) => S4_SKIP.indexOf(x) < 0 && m.indexOf(x) < 0);
  // Без src, index.html и package.json сайт правда не соберётся; прочие файлы — тоже часть проекта (missed2).
  const need = miss.filter((x) => S4_NEED.indexOf(x) >= 0);
  if (need.length) return { why: 'missed', item: need[0], left: miss.length };
  if (miss.length) return { why: 'missed2', item: miss[0], left: miss.length };
  return { why: 'ok' };
}

// ── S9: порядок «обновить сайт» ──────────────────────────────────────────────
const S9_STEPS = [
  { id: 'edit', t: L3("src'da matnni o'zgartirish", 'Изменить текст в src', 'Change the text in src') },
  { id: 'dev', t: L3("npm run dev'da ko'rish", 'Посмотреть в npm run dev', 'Check it in npm run dev') },
  { id: 'add', t: L3('git add .', 'git add .', 'git add .'), code: true },
  { id: 'commit', t: L3('git commit -m "Yangi daraja"', 'git commit -m "Yangi daraja"', 'git commit -m "Yangi daraja"'), code: true },
  { id: 'push', t: L3('git push', 'git push', 'git push'), code: true },
  { id: 'build', t: L3('Vercel: Building', 'Vercel: Building', 'Vercel: Building') },
  { id: 'site', t: L3('Yangi sayt tayyor', 'Новый сайт готов', 'The new site is ready') }
];
const S9_DECOYS = [
  { id: 'modules', t: L3("node_modules'ni yuklash", 'Загрузить node_modules', 'Upload node_modules') },
  { id: 'dist', t: L3("dist'ni GitHub'ga qo'yish", 'Положить dist на GitHub', 'Put dist on GitHub') }
];
// Перемешанный порядок карточек (верный не идёт подряд).
const S9_POOL = ['push', 'modules', 'edit', 'site', 'add', 'dist', 'build', 'dev', 'commit'];

// ── S10: найди и почини ──────────────────────────────────────────────────────
// R1 — в .gitignore стёрта строка node_modules (пустышка на её месте), Git видит 1155 файлов; R2 — vercel.json с «/index.htm»,
// /shop напрямую — 404; R3 — Vercel не собрал: импорт «./pages/shop» при файле Shop.jsx.
const NM_FILES = ['node_modules/.bin/vite', 'node_modules/.package-lock.json', 'node_modules/@babel/types/lib/index.js', 'node_modules/axios/index.js', 'node_modules/i18next/dist/esm/i18next.js', 'node_modules/react/index.js', 'node_modules/react-dom/client.js', 'node_modules/react-icons/fa/index.js'];
const S10_R = [
  { kind: 'gi', file: '.gitignore', code: GITIGNORE_BROKEN, ghost: true, ln: GI_NM,
    fixes: [{ t: 'package.json' }, { t: 'node_modules', ok: true }, { t: 'src' }] },
  { kind: 'vj', file: 'vercel.json', code: VERCEL_JSON('/index.htm'), ln: VJ_DST,
    fixes: [{ t: '      "destination": "/shop"' }, { t: '      "destination": "/dist/index.html"' }, { t: '      "destination": "/index.html"', ok: true }] },
  { kind: 'imp', file: 'App.jsx', code: appSite('./pages/shop'), ln: 3,
    fixes: [{ t: SHOP_IMP('./pages/Shop'), ok: true }, { t: SHOP_IMP('./pages/shop.jsx') }, { t: SHOP_IMP('./Shop') }] }
];
const s10Code = (R, f) => {
  if (!f) return R.code;
  const a = R.code.slice();
  if (R.ghost) a.splice(R.ln - 1, 0, f.t); else a[R.ln - 1] = f.t;
  return a;
};
// Чем кончилось исправление: R1 — сколько файлов видит Git; R2 — что отдаст Vercel на /shop; R3 — собрал ли Vercel.
const s10Res = (R, f) => {
  if (R.kind === 'gi') { const t = f ? f.t : ''; return t === 'node_modules' ? COMMIT_FILES.length : t === 'src' ? 1144 : t === 'package.json' ? 1154 : 1155; }
  if (R.kind === 'vj') { const m = /"destination": "([^"]*)"/.exec(f ? f.t : R.code[R.ln - 1]); return vcServe('/shop', m ? m[1] : null); }
  const m = /"([^"]*)"/.exec(f ? f.t : R.code[R.ln - 1]);
  return m && m[1] === './pages/Shop' ? null : (m ? m[1] : './pages/shop');
};
