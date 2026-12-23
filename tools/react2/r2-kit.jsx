// =============================================================================
// НАБОР УРОКА 2 КУРСА REACT «Первый проект React» (14.12.2026) поверх набора курса Git (tools/gitkit: учебный терминал Git Bash,
// дерево папок, показы, порядок, «верно или нет», вывод). Здесь — то, чего в Git нет:
//   · команды node и npm в учебном терминале (версии, npm install, npm run dev, ошибки как у настоящих);
//   · терминал с вопросами create-vite 9.4.1 (Project name, Select a framework, Select a variant…) — RClack;
//   · окно во всё место с указателем (RScene, как сцена установки Git) и окно без растяжки (RPt);
//   · установщик Node.js с сайта nodejs.org (NBody), сайт npmjs.com (NpmBody);
//   · стартовая страница шаблона React из create-vite (VitePage, настоящая разметка App.jsx), окно VS Code (RVs), проводник Windows.
// Живые данные на день сборки: Node.js v26.15.0 LTS, npm 11.21.3, create-vite 9.4.1, Vite 8.4.3.
// =============================================================================
const RX = { node: 'v26.15.1', npm: '11.21.3', cv: '9.4.1', vite: '8.4.3' };
const RX_MSI = 'node-' + RX.node + '-x64.msi';
const rxWin = (S) => 'C:\\Users\\kodi' + (S.cwd.length ? '\\' + S.cwd.join('\\') : '');
const RX_UI = {
  up: L3('Yuqoriga', 'Вверх', 'Up'),
  down: L3('Pastga', 'Вниз', 'Down'),
  save: L3('Saqlash', 'Сохранить', 'Save')
};
Object.assign(GK_UI2, { yes: L3('Ha', 'Да', 'Yes'), no: L3("Yo'q", 'Нет', 'No') });

// ── Файлы ────────────────────────────────────────────────────────────────────
// Образец Коди из Урока 1 (папка namuna на рабочем столе): index.html и src/App.jsx.
const RX_NAMUNA = {
  'index.html': ['<!doctype html>', '<html lang="en">', '  <head>', '    <meta charset="UTF-8" />', '    <title>Kodi Run</title>', '  </head>', '  <body>', '    <div id="root"></div>', '    <script type="module" src="/src/main.jsx"></script>', '  </body>', '</html>'],
  'src/App.jsx': ['import "./App.css";', 'import Header fr\u006Fm "./components/Header";', 'import HeroList fr\u006Fm "./components/HeroList";', 'import Footer fr\u006Fm "./components/Footer";', '', 'function App() {', '  return (', '    <div>', '      <Header />', '      <HeroList />', '      <Footer />', '    </div>', '  );', '}', '', 'export def\u0061ult App;']
};
// Шаблон React из create-vite 9.4.1 (файлы и первые строки App.jsx — как в настоящем).
const RX_APP = [
  "import { useState } fr\u006Fm 'react'", "import heroImg fr\u006Fm './assets/hero.png'", "import reactLogo fr\u006Fm './assets/react.svg'", "import viteLogo fr\u006Fm './assets/vite.svg'", "import './App.css'", '',
  'function App() {', '  const [count, setCount] = useState(0)', '', '  return (', '    <>', '      <section id="center">', '        <div className="hero">',
  '          <img src={heroImg} className="base" width="170" height="179" alt="" />', '          <img src={reactLogo} className="framework" alt="React logo" />', '          <img src={viteLogo} className="vite" alt="Vite logo" />',
  '        </div>', '        <div>', '          <h1>Get started</h1>', '          <p>', '            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>', '          </p>', '        </div>',
  '        <button', '          type="button"', '          className="counter"', '          onClick={() => setCount((count) => count + 1)}', '        >', '          Count is {count}', '        </button>', '      </section>'
];
const RX_TPL = {
  '.gitignore': ['node_modules', 'dist'], '.oxlintrc.json': ['{}'], 'README.md': ['# React + Vite'],
  'index.html': ['<!doctype html>', '<html lang="en">', '  <head>', '    <meta charset="UTF-8" />', '    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />', '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />', '    <title>kodi-run</title>', '  </head>', '  <body>', '    <div id="root"></div>', '    <script type="module" src="/src/main.jsx"></script>', '  </body>', '</html>'],
  'package.json': ['{', '  "name": "kodi-run",', '  "private": true,', '  "version": "0.0.0",', '  "type": "module",', '  "scripts": {', '    "dev": "vite",', '    "build": "vite build",', '    "lint": "oxlint",', '    "preview": "vite preview"', '  },', '  "dependencies": {', '    "react": "^19.3.1",', '    "react-dom": "^19.3.1"', '  }', '}'],
  'public/favicon.svg': ['@svg'], 'public/icons.svg': ['@svg'],
  'src/App.css': ['.counter { }'], 'src/App.jsx': RX_APP, 'src/assets/hero.png': ['@img'], 'src/assets/react.svg': ['@svg'], 'src/assets/vite.svg': ['@svg'],
  'src/index.css': [':root { }'], 'src/main.jsx': ["import { StrictMode } fr\u006Fm 'react'", "import { createRoot } fr\u006Fm 'react-dom/client'", "import './index.css'", "import App fr\u006Fm './App.jsx'", '',
    "createRoot(document.getElementById('root')).render(", '  <StrictMode>', '    <App />', '  </StrictMode>,', ')'],
  'vite.config.js': ["import { defineConfig } fr\u006Fm 'vite'", "import react fr\u006Fm '@vitejs/plugin-react'"]
};
const RX_NM = ['@babel', '@oxc-project', '@rolldown', '@types', '@vitejs', 'oxlint', 'react', 'react-dom', 'rolldown', 'scheduler', 'vite'];
const RX_AXIOS = ['asynckit', 'axios', 'combined-stream', 'follow-redirects', 'form-data', 'proxy-from-env'];
function rxPut(S, at, files) { Object.keys(files).forEach((p) => gkPut(S.fs, at.concat(p.split('/')), gkFile(files[p]))); }
function rxNm(S, at, names) {
  const nm = gkNode(S.fs, at.concat('node_modules')) || gkDir();
  names.forEach((n) => { if (!nm.ch[n]) nm.ch[n] = gkDir({ 'package.json': gkFile(['{}']) }); });
  gkPut(S.fs, at.concat('node_modules'), nm);
  gkPut(S.fs, at.concat('package-lock.json'), gkFile(['{', '  "name": "' + at[at.length - 1] + '",', '  "lockfileVersion": 3', '}']));
}
// Мир урока: рабочий стол с образцом namuna; o.proj — проект kodi-run уже создан, o.nm — пакеты уже стоят, o.dev — сайт запущен.
function rxWorld(o) {
  const x = o || {};
  const S = gkWorld({ site: null, cwd: x.cwd || ['Desktop'] });
  rxPut(S, ['Desktop', 'namuna'], RX_NAMUNA);
  if (x.proj) rxPut(S, ['Desktop', 'kodi-run'], RX_TPL);
  if (x.nm) rxNm(S, ['Desktop', 'kodi-run'], RX_NM);
  if (x.dev) S.dev = 'Desktop/kodi-run';
  return S;
}
const rxHas = (S, path) => !!gkNode(S.fs, path.split('/'));

// ── Команды node и npm в учебном терминале ───────────────────────────────────
// В Git Bash на Windows имя программы находится без учёта регистра (Node -v тоже работает) — отмечаем r.caseOff.
const RX_CMD = {
  node: (S, a) => {
    if (a[0] === '-v' || a[0] === '--version') return { out: [gkO(RX.node)], code: 0, ver: 'node' };
    if (!a.length) return { out: [gkO('Welcome to Node.js ' + RX.node + '.'), gkO('Type ".help" for more information.', 'd')], code: 0, repl: true };
    return { out: [gkO('node:internal/modules/cjs/loader:1413', 'd'), gkO('  throw err;', 'd'), gkO('  ^', 'd'), gkO("Error: Cannot find module '" + rxWin(S) + '\\' + a[0] + "'", 'r')], code: 1, noDash: /^v(ersion)?$/i.test(a[0]) };
  },
  npm: (S, a) => {
    const here = gkNode(S.fs, S.cwd);
    const pkg = here && here.ch['package.json'];
    const v = a[0];
    if (v === '-v' || v === '--version') return { out: [gkO(RX.npm)], code: 0, ver: 'npm' };
    if (v === 'v' || v === 'view' || v === 'version') {
      if (v === 'version') return { out: [gkO("{ npm: '" + RX.npm + "', node: '" + RX.node.slice(1) + "' }")], code: 0 };
      return { out: ['npm error code EUSAGE', 'npm error', 'npm error View registry info', 'npm error', 'npm error Usage:', 'npm error npm view [<package-spec>] [<field>[.subfield]...]'].map((t) => gkO(t, 'r')), code: 1, noDash: true };
    }
    if (v === 'install' || v === 'i') {
      const names = a.slice(1).filter((x) => x[0] !== '-');
      if (!names.length && !pkg) return { out: [gkO(''), gkO('up to date, audited 1 package in 238ms'), gkO(''), gkO('found 0 vulnerabilities')], code: 0, empty: true };
      if (!pkg) gkPut(S.fs, S.cwd.concat('package.json'), gkFile(['{', '  "dependencies": {', '    "' + names[0] + '": "^1.15.0"', '  }', '}']));
      rxNm(S, S.cwd, names.length ? (names[0] === 'axios' ? RX_AXIOS : names) : RX_NM);
      const n = names.length ? 23 : 64;
      return { out: [gkO(''), gkO('added ' + n + ' packages, and audited ' + (n + 1) + ' packages in ' + (names.length ? 2 : 8) + 's'), gkO(''), gkO((names.length ? 7 : 12) + ' packages are looking for funding'), gkO('  run `npm fund` for details', 'd'), gkO(''), gkO('found 0 vulnerabilities', 'g')], code: 0, installed: names.length ? names : true };
    }
    if (v === 'run' || v === 'run-script') {
      if (!pkg) return { out: ['npm error code ENOENT', 'npm error syscall open', 'npm error path ' + rxWin(S) + '\\package.json', 'npm error enoent Could not read package.json'].map((t) => gkO(t, 'r')), code: 1, noPkg: true };
      if (a[1] !== 'dev') return { out: [gkO('npm error Missing script: "' + (a[1] || '') + '"', 'r')], code: 1, noScript: true };
      const name = S.cwd[S.cwd.length - 1];
      const head = [gkO(''), gkO('> ' + name + '@0.0.0 dev'), gkO('> vite'), gkO('')];
      if (!here.ch.node_modules) return { out: head.concat([gkO("'vite' is not recognized as an internal or external command,", 'r'), gkO('operable program or batch file.', 'r')]), code: 1, noVite: true };
      S.dev = S.cwd.join('/');
      return { out: head.concat([gkO(''), gkO('  VITE v' + RX.vite + '  ready in 312 ms', 'g'), gkO(''), gkO('  \u279C  Local:   http://localhost:5173/', 'link'), gkO('  \u279C  Network: use --host to expose', 'd'), gkO('  \u279C  press h + enter to show help', 'd')]), code: 0, dev: true };
    }
    if (v === 'create' && /^vite/.test(a[1] || '')) { rxPut(S, S.cwd.concat('kodi-run'), RX_TPL); return { out: [gkO('Done. Now run:'), gkO('  cd kodi-run'), gkO('  npm install'), gkO('  npm run dev')], code: 0, created: true }; }
    if (!v) return { out: [gkO('npm <command>'), gkO(''), gkO('Usage:', 'd'), gkO('npm install        install all the dependencies in your project', 'd'), gkO('npm run <foo>      run the script named <foo>', 'd')], code: 1, bare: true };
    return { out: [gkO('Unknown command: "' + v + '"', 'r'), gkO(''), gkO('To see a list of supported npm commands, run:', 'd'), gkO('  npm help', 'd')], code: 1, unknown: true };
  }
};
// Подключение к учебному терминалу Git: имена node и npm в любом регистре (поиск идёт через прототип реестра команд).
Object.setPrototypeOf(GK_CMDS, new Proxy({}, {
  get: (t, k) => {
    if (typeof k !== 'string') return undefined;
    const low = k.toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(RX_CMD, low)) return Object.prototype[k];
    return (S, a) => { const r = RX_CMD[low](S, a); if (k !== low) r.caseOff = true; return r; };
  }
}));

// ── Ввод с клавиатуры в показах: напечатать по буквам (только вид, значение уже в состоянии) ──
function RTyped({ text, ms }) {
  const [n, setN] = useState(reduceMotion() ? text.length : 0);
  useEffect(() => {
    if (reduceMotion()) { setN(text.length); return undefined; }
    setN(0);
    const t = setInterval(() => setN((k) => (k >= text.length ? (clearInterval(t), k) : k + 1)), ms || 60);
    return () => clearInterval(t);
  }, [text, ms]);
  return <>{text.slice(0, n)}{n < text.length ? <i className="gk-caret" aria-hidden="true" /> : null}</>;
}

// ── Терминал create-vite (clack) ─────────────────────────────────────────────
// cl = { hist: строки как в GTerm (cmd/out), typed: { t } — печатается команда, done: [[вопрос, ответ]],
//        act: { k:'text'|'select'|'confirm', q, val, ph, typing, opts:[[подпись, цвет, подсказка]], cur }, tail: строки после вопросов }
const RX_FW = [['Vanilla', 'y'], ['Vue', 'g'], ['React', 'cy'], ['Preact', 'm'], ['Lit', 'lr'], ['Svelte', 'r'], ['Solid', 'b'], ['Ember', 'r'], ['Qwik', 'bb'], ['Angular', 'r'], ['Marko', 'm'], ['Others', '']];
const RX_VAR = [
  ['TypeScript', 'b', null, 'ts'], ['TypeScript + React Compiler', 'b', null, 'extra'], ['JavaScript', 'y', null, 'ok'], ['JavaScript + React Compiler', 'y', null, 'extra'],
  ['RSC', 'm', 'npm exec tiged vitejs/vite-plugin-react/packages/plugin-rsc/examples/starter', 'extra'],
  ['React Router v7 \u2197', 'cy', 'npm create react-router@latest', 'router'],
  ['TanStack Start \u2197', 'cy', 'npm exec -- @tanstack/cli@latest create TARGET_DIR --framework react --build-tool vite --interactive', 'router'],
  ['TanStack Router \u2197', 'cy', 'npm exec -- @tanstack/cli@latest create TARGET_DIR --framework react --build-tool vite --router-only --interactive', 'router'],
  ['RedwoodSDK \u2197', 'r', 'npm create rwsdk@latest', 'router'], ['Vike \u2197', 'g', 'npm create -- vike@latest --react', 'router']
];
const RX_CL_BAR = <span className="r2-cl-bar">{'\u2502'}</span>;
function RClack({ cl, prompt, cls, title }) {
  const pick = usePick();
  const body = useRef(null);
  const c = cl || {};
  useLayoutEffect(() => { const b = body.current; if (b) b.scrollTop = b.scrollHeight; });
  const a = c.act;
  return (
    <div className={'gk-term r2-clack' + (cls ? ' ' + cls : '')} translate="no">
      <div className="gk-term-h"><span className="gk-term-tab">{pick(title || GK_UI.terminal)}</span><span className="gk-term-sh">bash</span></div>
      <div className="gk-term-b" ref={body}>
        {(c.hist || []).map((h, i) => (h.k === 'cmd'
          ? <div key={i} className="gk-row is-cmd"><GkPrompt p={h.p} /><span className="gk-cmd">{' ' + h.t}</span></div>
          : <div key={i} className="gk-row"><GkOut o={h} /></div>))}
        {c.typed ? <div className="gk-row is-cmd is-typing"><GkPrompt p={prompt || '~/Desktop $'} /><span className="gk-cmd"> <RTyped text={c.typed.t} ms={42} /></span></div> : null}
        {c.yq ? <div className="gk-row"><span className="gk-o">Ok to proceed? (y) {c.yq === 'y' ? <RTyped text="y" /> : <i className="gk-caret" aria-hidden="true" />}</span></div> : null}
        {(c.done || []).map(([q, v], i) => (
          <React.Fragment key={'d' + i}>
            <div className="gk-row r2-cl">{RX_CL_BAR}</div>
            <div className="gk-row r2-cl"><b className="r2-cl-ok">{'\u25C7'}</b>  <span className="r2-cl-q">{q}</span></div>
            <div className="gk-row r2-cl">{RX_CL_BAR}  <span className="r2-cl-v">{v}</span></div>
          </React.Fragment>
        ))}
        {a ? (
          <>
            <div className="gk-row r2-cl">{RX_CL_BAR}</div>
            <div className="gk-row r2-cl"><b className="r2-cl-act">{'\u25C6'}</b>  <span className="r2-cl-q">{a.q}</span></div>
            {a.k === 'text' ? (
              <div className="gk-row r2-cl is-act">{RX_CL_BAR}  {a.typing ? <span className="r2-cl-in"><RTyped text={a.val} ms={110} /></span> : a.val ? <span className="r2-cl-in">{a.val}<i className="gk-caret" aria-hidden="true" /></span> : <span className="r2-cl-ph"><i className="r2-cl-cur">{a.ph[0]}</i>{a.ph.slice(1)}</span>}</div>
            ) : null}
            {a.k === 'select' ? a.opts.map((o, i) => (
              <div key={i} data-opt={i} className={'gk-row r2-cl is-act r2-cl-opt' + (i === a.cur ? ' is-on' : '') + (a.bad === i ? ' is-bad' : '')}>
                {RX_CL_BAR}  <b className="r2-cl-dot">{i === a.cur ? '\u25CF' : '\u25CB'}</b> <span className={'r2-c-' + (o[1] || 'w')}>{o[0]}</span>{i === a.cur && o[2] ? <span className="r2-cl-hint"> ({o[2]})</span> : null}
              </div>
            )) : null}
            {a.k === 'confirm' ? (
              <div className="gk-row r2-cl is-act">{RX_CL_BAR}  <b className="r2-cl-dot">{a.cur === 0 ? '\u25CF' : '\u25CB'}</b> <span className={a.cur === 0 ? '' : 'r2-cl-dim'}>Yes</span> / <b className="r2-cl-dot">{a.cur === 1 ? '\u25CF' : '\u25CB'}</b> <span className={a.cur === 1 ? '' : 'r2-cl-dim'}>No</span></div>
            ) : null}
            <div className="gk-row r2-cl"><span className="r2-cl-bar is-act">{'\u2514'}</span></div>
          </>
        ) : null}
        {(c.tail || []).map((h, i) => <div key={'t' + i} className={'gk-row r2-cl' + (h.c ? ' is-' + h.c : '')}>{h.t}</div>)}
      </div>
    </div>
  );
}
// Готовые состояния терминала create-vite.
const RX_CMD0 = { k: 'cmd', p: '~/Desktop $', t: 'npm create vite@latest' };
const RX_NPX = [{ k: 'out', t: 'Need to install the following packages:' }, { k: 'out', t: 'create-vite@' + RX.cv }, { k: 'out', t: 'Ok to proceed? (y) y' }, { k: 'out', t: '' }, { k: 'out', t: '> npx', c: 'd' }, { k: 'out', t: '> create-vite', c: 'd' }, { k: 'out', t: '' }];
const RX_CL_VARIANT = { hist: [RX_CMD0].concat(RX_NPX), done: [['Project name:', 'kodi-run'], ['Select a framework:', <span key="r" className="r2-c-cy">React</span>]], act: { k: 'select', q: 'Select a variant:', opts: RX_VAR, cur: 0 } };
const RX_CL_DONE = {
  hist: RX_CL_VARIANT.hist,
  done: RX_CL_VARIANT.done.concat([['Select a variant:', <span key="j" className="r2-c-y">JavaScript</span>], ['Which linter to use?', 'Oxlint'], ['Add Vite DevTools?', 'No'], ['Install with npm and start now?', 'No']]),
  tail: [{ t: '\u2502' , c: 'bar' }, { t: '\u25C7  Scaffolding project in C:\\Users\\kodi\\Desktop\\kodi-run...', c: 'step' }, { t: '\u2502', c: 'bar' }, { t: '\u2514  Done. Now run:', c: 'end' }, { t: '' }, { t: '     cd kodi-run', c: 'cmdl' }, { t: '     npm install', c: 'cmdl' }, { t: '     npm run dev', c: 'cmdl' }]
};

// ── Окно во всё место с указателем (по образцу сцены установки Git, tools/gitkit/lessons/u02.jsx) ──
// x.pt — цель указателя (data-pt или селектор из sel), x.press — нажатие, x.pc — счётчик щелчков (круг).
function rxAim(st, pt, sel) {
  if (!pt) return null;
  return st.querySelector('[data-pt="' + pt + '"]') || (sel && sel[pt] ? st.querySelector(sel[pt]) : null);
}
function RScene({ x, children, fit, sel, wMin, hMin, cls }) {
  const ref = useRef(null);
  const inRef = useRef(null);
  const [pos, setPos] = useState(null);
  const doFit = () => {
    if (!fit) return;
    const st = ref.current, el = inRef.current; if (!st || !el) return;
    const SW = st.clientWidth, SH = st.clientHeight; if (!SW || !SH) return;
    const w0 = wMin || (SW < 700 ? 360 : 600), h0 = hMin || (SW < 700 ? 420 : 380);
    const z = Math.max(0.6, Math.min(SW / w0, SH / h0, 1.9));
    const W0 = Math.min(SW / z, w0 * 1.7), H0 = SH / z;
    el.style.zoom = String(z); el.style.width = W0 + 'px'; el.style.height = H0 + 'px';
  };
  const measure = () => {
    const st = ref.current; if (!st) return;
    const el = rxAim(st, x.pt, sel);
    const R = st.getBoundingClientRect(); if (!R.width) return;
    const k = st.offsetWidth / R.width;
    if (!el) { setPos((p) => p || { l: st.offsetWidth * 0.82, t: st.offsetHeight * 0.9 }); return; }
    const r = el.getBoundingClientRect();
    setPos({ l: (r.left - R.left + Math.min(r.width * 0.62, r.width - 10)) * k, t: (r.top - R.top + r.height * 0.62) * k });
  };
  useLayoutEffect(() => { doFit(); });
  useEffect(() => {
    if (typeof ResizeObserver === 'undefined' || !ref.current) return undefined;
    const ro = new ResizeObserver(() => { doFit(); measure(); }); ro.observe(ref.current);
    return () => ro.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => { measure(); const t1 = setTimeout(measure, 90), t2 = setTimeout(measure, 340); return () => { clearTimeout(t1); clearTimeout(t2); }; }, [JSON.stringify(x)]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const f = () => measure(); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f); });
  return (
    <div className={'g2-stage r2-stage' + (fit ? '' : ' is-flat') + (cls ? ' ' + cls : '')} ref={ref}>
      <div className={fit ? 'g2-fit' : 'r2-flat'} ref={inRef}>{children}</div>
      {pos && !x.noCur ? <i className={'g2-cur' + (x.press ? ' is-press' : '')} style={{ left: pos.l + 'px', top: pos.t + 'px' }} aria-hidden="true" /> : null}
      {pos && x.pc ? <i key={'c' + x.pc} className="g2-click" style={{ left: pos.l + 'px', top: pos.t + 'px' }} aria-hidden="true" /> : null}
    </div>
  );
}
const Pt = ({ x, k, cls, children, tag }) => {
  const T = tag || 'span';
  return <T data-pt={k} className={(cls || '') + (x.pt === k ? ' is-aim' : '')}>{children}</T>;
};
// Шаги показа (как в уроках Git): st — изменение сцены, press — нажатие указателем.
const rxSt = (o, wait) => ({ act: (term, x) => Object.assign(x, { press: false }, o), wait: wait || 600 });
const rxPress = (wait) => ({ act: (term, x) => { x.press = true; x.pc = (x.pc || 0) + 1; }, wait: wait || 500 });
function GWin({ title, addr, children, cls }) {
  return (
    <div className={'g2-win' + (cls ? ' ' + cls : '')}>
      <div className="g2-wbar">{addr !== undefined ? <><span className="g2-tab">{title}</span><span className="g2-addr">{addr}</span></> : <span className="g2-wt">{title}</span>}<span className="g2-wbtn" aria-hidden="true">&#8212; &#9633; &#10005;</span></div>
      <div className="g2-wbody">{children}</div>
    </div>
  );
}

// ── Установка Node.js: Google → nodejs.org → загрузка → установщик .msi (страницы как у настоящего) ──
const NodeLogo = ({ s }) => (
  <svg className="r2-nlogo" viewBox="0 0 32 36" width={s} height={s * 36 / 32} aria-hidden="true">
    <path d="M16 1.5 29.5 9.2v15.6L16 32.5 2.5 24.8V9.2z" fill="#5FA04E" />
    <path d="M16 9.5v17M10 13v10l6 3.5 6-3.5V13" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" opacity=".9" />
  </svg>
);
const N_PAGES = [
  ['wel', 'Welcome to the Node.js Setup Wizard', ''],
  ['eula', 'End-User License Agreement', 'Please read the following license agreement carefully'],
  ['dest', 'Destination Folder', 'Click Next to install to the default folder or click Change to choose another.'],
  ['cust', 'Custom Setup', 'Select the way you want features to be installed.'],
  ['tools', 'Tools for Native Modules', 'Optionally install the tools necessary to compile native modules.'],
  ['ready', 'Ready to install Node.js', ''],
  ['inst', 'Installing Node.js', 'Please wait while the Setup Wizard installs Node.js.'],
  ['fin', 'Completed the Node.js Setup Wizard', '']
];
// ── Сайт nodejs.org — как настоящий (светлая тема, Windows; сверено с сайтом 19.12.2026).
//    Страница свёрстана в ширину 1280 px и уменьшается целиком: 1em = 16 px настоящей страницы
//    (font-size: 1.25cqw у .r2-ns-pg, ширина окна — контейнер). Логотип — с сайта (буква o — одним цветом).
const NodeWord = () => (
  <svg className="r2-nw" viewBox="0 0 267 80" role="img" aria-label="Node.js">
    <path fill="#333" fillRule="evenodd" d="M43.674 41.954c0-.834-.46-1.62-1.197-2.038L23.01 28.572c-.322-.185-.69-.278-1.058-.324h-.184c-.368 0-.736.139-1.059.324l-19.512 11.3A2.38 2.38 0 0 0 0 41.953l.046 30.378c0 .416.23.833.598 1.018.368.232.829.232 1.15 0l11.598-6.668a2.36 2.36 0 0 0 1.197-2.037V50.428c0-.833.46-1.62 1.196-2.037l4.924-2.871a2.2 2.2 0 0 1 1.197-.325c.414 0 .828.093 1.15.325l4.925 2.87a2.36 2.36 0 0 1 1.196 2.038v14.217c0 .833.46 1.62 1.197 2.037l11.505 6.668c.368.232.828.232 1.197 0 .368-.185.598-.602.598-1.018zM137.465.139c-.369-.185-.829-.185-1.151 0-.368.231-.598.602-.598 1.019v30.1a.89.89 0 0 1-.415.74.88.88 0 0 1-.828 0l-4.878-2.825a2.36 2.36 0 0 0-2.347 0L107.735 40.52a2.36 2.36 0 0 0-1.196 2.037V65.2c0 .834.46 1.621 1.196 2.038l19.513 11.345a2.36 2.36 0 0 0 2.347 0l19.513-11.345a2.36 2.36 0 0 0 1.196-2.038V8.752c0-.88-.46-1.667-1.196-2.084zm-1.795 57.606c0 .232-.092.417-.276.51l-6.674 3.89a.68.68 0 0 1-.598 0l-6.673-3.89c-.184-.093-.276-.325-.276-.51v-7.78c0-.231.092-.416.276-.509l6.673-3.89a.68.68 0 0 1 .598 0l6.674 3.89c.184.093.276.324.276.51zm66.728-7.965c.737-.417 1.151-1.204 1.151-2.038v-5.51c0-.834-.46-1.62-1.151-2.037l-19.375-11.3a2.36 2.36 0 0 0-2.347 0l-19.512 11.346a2.36 2.36 0 0 0-1.197 2.037v22.645c0 .833.46 1.62 1.197 2.037l19.374 11.114c.737.416 1.611.416 2.301 0l11.736-6.576c.368-.185.598-.602.598-1.019s-.23-.833-.598-1.018L174.97 58.115c-.368-.231-.598-.602-.598-1.018v-7.085c0-.417.23-.834.598-1.02l6.121-3.518a1.12 1.12 0 0 1 1.196 0l6.121 3.519c.368.231.598.602.598 1.019v5.557c0 .416.23.833.599 1.018.368.232.828.232 1.196 0z" />
    <path fill="#5FA04E" d="M181.551 48.716a.42.42 0 0 1 .461 0l3.727 2.176c.138.092.23.231.23.417v4.352a.49.49 0 0 1-.23.417l-3.727 2.177a.42.42 0 0 1-.461 0l-3.727-2.177a.49.49 0 0 1-.23-.417V51.31c0-.185.092-.325.23-.417z" />
    <path fill="#4E9A3F" transform="translate(53.428 28.628)" d="M22.873.417a2.36 2.36 0 0 0-2.348 0L1.151 11.669C.414 12.086 0 12.873 0 13.707v22.551c0 .834.46 1.621 1.15 2.038l19.375 11.253a2.36 2.36 0 0 0 2.348 0l19.374-11.253c.737-.417 1.15-1.204 1.15-2.038V13.707c0-.834-.46-1.62-1.15-2.038z" />
    <path fill="#5FA04E" d="M234.983 78.755a4 4 0 0 1-1.933-.51l-6.121-3.658c-.921-.51-.46-.695-.184-.787 1.242-.417 1.472-.51 2.761-1.25.138-.093.322-.047.46.046l4.694 2.825c.184.092.414.092.552 0l18.363-10.698c.183-.092.277-.277.277-.509V42.867c0-.232-.094-.417-.277-.51l-18.363-10.65c-.184-.093-.414-.093-.552 0l-18.362 10.65c-.184.093-.276.324-.276.51v21.347c0 .186.092.417.276.51l5.016 2.917c2.715 1.39 4.418-.232 4.418-1.852v-21.07c0-.278.23-.556.553-.556h2.347c.276 0 .552.232.552.556v21.07c0 3.658-1.979 5.788-5.431 5.788-1.058 0-1.886 0-4.234-1.157l-4.832-2.779a3.91 3.91 0 0 1-1.933-3.38V42.912c0-1.39.737-2.686 1.933-3.38l18.363-10.697c1.15-.649 2.715-.649 3.865 0l18.363 10.696a3.91 3.91 0 0 1 1.932 3.381V64.26c0 1.39-.736 2.686-1.932 3.381l-18.363 10.697c-.552.232-1.242.417-1.932.417M240.69 64.075c-8.055 0-9.712-3.705-9.712-6.854 0-.277.23-.555.552-.555h2.393c.277 0 .507.185.507.463.368 2.454 1.426 3.658 6.305 3.658 3.866 0 5.523-.88 5.523-2.963 0-1.204-.462-2.084-6.49-2.686-5.016-.51-8.146-1.621-8.146-5.65 0-3.75 3.13-5.974 8.376-5.974 5.892 0 8.791 2.038 9.159 6.484a.76.76 0 0 1-.137.416c-.094.093-.231.186-.371.186h-2.439a.54.54 0 0 1-.505-.417c-.553-2.547-1.98-3.38-5.753-3.38-4.234 0-4.74 1.481-4.74 2.593 0 1.342.598 1.76 6.305 2.5 5.66.741 8.33 1.806 8.33 5.788 0 4.076-3.36 6.391-9.157 6.391" />
  </svg>
);
const NsI = {
  chev: <svg className="is-chev" viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 6.5 3.5 3.5 3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  ext: <svg className="is-ext" viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 10.5l5-5M6.5 5.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  win: <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="#F25022" d="M1.5 1.5h6.2v6.2H1.5z" /><path fill="#7FBA00" d="M8.3 1.5h6.2v6.2H8.3z" /><path fill="#00A4EF" d="M1.5 8.3h6.2v6.2H1.5z" /><path fill="#FFB900" d="M8.3 8.3h6.2v6.2H8.3z" /></svg>,
  npm: <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="#CB3837" d="M1.5 1.5h13v13h-13z" /><path fill="#fff" d="M4 4h8v8h-2.2V6.2H8V12H4z" /></svg>,
  fnm: <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="#F97316" d="M14.5 1.5c-3.6.2-6.2 1.9-8.2 5l3.4 3.4c3.1-2 4.8-4.6 4.8-8.4z" /><circle cx="10.6" cy="5.4" r="1.3" fill="#fff" /><path fill="#64748B" d="M6.4 6.8 3 7.4l-1.5 2 3 .2zM9.2 9.6 8.6 13l-2 1.5-.2-3z" /><path fill="#FBBF24" d="M4.6 11.4c-1.4.4-2.4 1.6-2.6 3.1 1.5-.2 2.7-1.2 3.1-2.6z" /></svg>,
  dl: <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M12 9.75v6.75m0 0-3-3m3 3 3-3m-8.25 6a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z" /></svg>,
  code: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5M9 3 7 13" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  find: <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="m12.6 12.6 4.4 4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>,
  mon: <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="3.5" width="16" height="10.5" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M7 17h6M10 14v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>,
  lang: <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2.5 4.5h8M6.5 3v1.5M4 4.5c.6 2.6 2.5 4.6 5 5.6M9 4.5c-.6 2.8-2.6 5.2-5.5 6.5M10 17l3.5-8 3.5 8M11.2 14.2h4.6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  gh: <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.75" fill="currentColor" /><path fill="#fff" d="M7.4 17.6v-2.4c-2 .4-2.5-.9-2.5-.9-.3-.8-.8-1-.8-1-.7-.4 0-.4 0-.4.7 0 1.1.7 1.1.7.6 1.1 1.7.8 2.1.6.1-.5.3-.8.5-1-1.6-.2-3.2-.8-3.2-3.5 0-.8.3-1.4.7-1.9-.1-.2-.3-.9.1-1.9 0 0 .6-.2 2 .7a6.7 6.7 0 0 1 3.6 0c1.4-.9 2-.7 2-.7.4 1 .1 1.7.1 1.9.5.5.7 1.1.7 1.9 0 2.7-1.6 3.3-3.2 3.5.3.2.5.7.5 1.3v2.9a8.8 8.8 0 0 1-5.3 0z" /></svg>
};
// Партнёры под кнопками главной — свои простые значки, не логотипы.
const NS_PARTNERS = [
  <svg viewBox="0 0 20 20" aria-hidden="true"><ellipse cx="10" cy="11" rx="5" ry="7" fill="#1F2937" /><ellipse cx="10" cy="12.5" rx="3" ry="4.5" fill="#fff" /><path d="M8.6 8.4h2.8l-1.4 1.3z" fill="#F59E0B" /></svg>,
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5 16.5 6.2v7.6L10 17.5 3.5 13.8V6.2z" fill="none" stroke="#7C8A93" strokeWidth="1.8" /></svg>,
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 17v-3.4a3.6 3.6 0 1 0-3.6-3.6H3a7 7 0 1 1 7 7z" fill="#0080FF" /><path d="M6.6 13.6H10v-3.4M3.2 17V13.6h3.4" fill="none" stroke="#0080FF" strokeWidth="1.6" /></svg>,
  <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="none" stroke="#7C3AED" strokeWidth="2" /><path d="M7.5 6.5v7M12.5 6.5v7M7.5 10h5" stroke="#7C3AED" strokeWidth="1.8" /></svg>,
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3.5 17.5 16.5h-15z" fill="#000" /></svg>,
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 14.5a3.2 3.2 0 0 1 .4-6.4 4.6 4.6 0 0 1 8.8 1.4 2.6 2.6 0 0 1 .3 5z" fill="#F38020" /></svg>,
  <svg viewBox="0 0 20 20" aria-hidden="true"><path fill="#F25022" d="M3 3h6.6v6.6H3z" /><path fill="#7FBA00" d="M10.4 3H17v6.6h-6.6z" /><path fill="#00A4EF" d="M3 10.4h6.6V17H3z" /><path fill="#FFB900" d="M10.4 10.4H17V17h-6.6z" /></svg>,
  <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="4" fill="#F28C28" /><path d="M10 2.5v3M10 14.5v3M2.5 10h3M14.5 10h3M4.7 4.7l2.1 2.1M13.2 13.2l2.1 2.1M4.7 15.3l2.1-2.1M13.2 6.8l2.1-2.1" stroke="#F28C28" strokeWidth="1.6" strokeLinecap="round" /></svg>
];
// Код на сайте: [c:…] комментарий, [k:…] ключевое слово, [s:…] строка, [f:…] функция, [n:…] число, [p:…] параметр.
const NS_HOME_CODE = [
  '[c:// server.mjs]',
  '[k:import] { createServer } [k:fr\u006Fm] [s:\'node:http\'];',
  '',
  '[k:const] [n:server] [k:=] [f:createServer](([p:req], [p:res]) [k:=>] {',
  '  [p:res].[f:writeHead]([n:200], { [s:\'Content-Type\']: [s:\'text/plain\'] });',
  '  [p:res].[f:end]([s:\'Hello World!\\n\']);',
  '});',
  '',
  '[c:// starts a simple http server locally on port 3000]',
  '[n:server].[f:listen]([n:3000], [s:\'127.0.0.1\'], () [k:=>] {',
  '  console.[f:log]([s:\'Listening on 127.0.0.1:3000\']);',
  '});',
  '',
  '[c:// run with `node server.mjs`]'
];
const nsDlCode = () => [
  '[c:# Download and install fnm:]',
  'winget install Schniz.fnm',
  '',
  '[c:# In lieu of restarting the shell]',
  'fnm env [k:--][n:use-on-cd] [k:--][n:shell] powershell [k:|] [n:Out-String] [k:|] [n:Invoke-Expression]',
  '',
  '[c:# Download and install Node.js:]',
  'fnm install [k:--][n:use] [n:26]',
  '',
  '[c:# Verify the Node.js version:]',
  'node [k:-][n:v] [c:# Should print "' + RX.node + '".]',
  '',
  '[c:# Verify npm version:]',
  'npm [k:-][n:v] [c:# Should print "' + RX.npm + '".]'
];
const nsLine = (s) => s.split(/(\[[a-z]:[^\]]*\])/).map((p, i) => {
  const m = /^\[([a-z]):([^\]]*)\]$/.exec(p);
  return m ? <i key={i} className={'is-' + m[1]}>{m[2]}</i> : p;
});
const NsCode = ({ tabs, lines, lang }) => (
  <div className={'r2-ns-code' + (tabs ? ' has-tabs' : '')}>
    {tabs ? <div className="r2-ns-tabs">{tabs.map((t, i) => <span key={t} className={i ? '' : 'is-on'}>{t}</span>)}</div> : null}
    <div className="r2-ns-cbox">
      <div className="r2-ns-lines">{lines.map((l, i) => <div key={i} className="r2-ns-ln"><b>{i + 1}</b>{nsLine(l)}</div>)}</div>
      <div className="r2-ns-cfoot"><span>{lang}</span><span className="r2-ns-copy">{NsI.code}Copy to clipboard</span></div>
    </div>
  </div>
);
const NsHead = ({ dl }) => (
  <div className="r2-ns-head">
    <NodeWord />
    <div className="r2-ns-nav">
      {['Learn', 'About', 'Download', 'Blog', 'Docs'].map((t) => <span key={t} className={dl && t === 'Download' ? 'is-on' : ''}>{t}</span>)}
      <span>Contribute{NsI.ext}</span>
    </div>
    <div className="r2-ns-find">{NsI.find}<span>Start typing...</span><kbd>Ctrl K</kbd></div>
    <span className="r2-ns-ico">{NsI.mon}</span><span className="r2-ns-ico">{NsI.lang}</span><span className="r2-ns-ico">{NsI.gh}</span>
  </div>
);
function NBody({ x }) {
  const sc = x.sc || 'google';
  if (sc === 'google') return (
    <GWin title="Google" addr="google.com" cls="g2-chrome">
      <div className="g2-goo">
        <div className="g2-gword"><b style={{ color: '#4285F4' }}>G</b><b style={{ color: '#EA4335' }}>o</b><b style={{ color: '#FBBC05' }}>o</b><b style={{ color: '#4285F4' }}>g</b><b style={{ color: '#34A853' }}>l</b><b style={{ color: '#EA4335' }}>e</b></div>
        <div className="g2-gsearch">{x.q ? <RTyped text="nodejs" ms={110} /> : null}</div>
        {x.res ? (
          <div className="g2-gres">
            <Pt x={x} k="res" cls="g2-gr"><small>nodejs.org</small><b>Node.js — Run JavaScript Everywhere</b><span>Node.js® is a free, open-source, cross-platform JavaScript runtime environment…</span></Pt>
            <span className="g2-gr is-dim"><small>nodejs.org › download</small><b>Node.js — Download Node.js®</b></span>
          </div>
        ) : null}
      </div>
    </GWin>
  );
  if (sc === 'home' || sc === 'dl') return (
    <GWin title={sc === 'home' ? 'Node.js — Run JavaScript Everywhere' : 'Node.js — Download Node.js®'} addr={sc === 'home' ? 'nodejs.org/en' : 'nodejs.org/en/download'} cls="g2-chrome r2-nwin">
      <div className="r2-ns">
        <div className="r2-ns-pg" style={sc === 'dl' && x.scr ? { transform: 'translateY(-17em)' } : null}>
          <NsHead dl={sc === 'dl'} />
          {sc === 'home' ? (
            <div className="r2-ns-home">
              <div className="r2-ns-hero">
                <h1>Run JavaScript Everywhere</h1>
                <p>Node.js® is a free, open-source, cross-platform JavaScript runtime environment that lets developers create servers, web apps, command line tools and scripts.</p>
                <Pt x={x} k="get" cls="r2-ns-get">Get Node.js®</Pt>
                <span className="r2-ns-eol"><b>Get security support</b><small>for EOL Node.js versions</small></span>
                <div className="r2-ns-partners">{NS_PARTNERS.map((p, i) => <span key={i}>{p}</span>)}</div>
                <p className="r2-ns-proud">Node.js is proudly supported by the partners above <span className="r2-ns-a">and more</span>.</p>
              </div>
              <div className="r2-ns-side">
                <NsCode tabs={['Create an HTTP Server', 'Write Tests', 'Read and Hash a File', 'Streams Pipeline', 'Work with Threads']} lines={NS_HOME_CODE} lang="JavaScript" />
                <p className="r2-ns-learn">Learn more what Node.js is able to offer with our <span className="r2-ns-a">Learning materials</span>.</p>
              </div>
            </div>
          ) : (
            <div className="r2-ns-dl">
              <h1>Download Node.js®</h1>
              <div className="r2-ns-row">Get Node.js®<Pt x={x} k="lts" cls="r2-ns-sel is-ver">{RX.node}<em>LTS</em>{NsI.chev}</Pt>for<span className="r2-ns-sel">{NsI.win}Windows{NsI.chev}</span>using<span className="r2-ns-sel">{NsI.fnm}fnm{NsI.chev}</span>with<span className="r2-ns-sel">{NsI.npm}npm{NsI.chev}</span></div>
              <div className="r2-ns-info"><b>Info</b>Want new features sooner? Get the <u>latest Node.js version</u> instead and try the latest improvements!</div>
              <NsCode lines={nsDlCode()} lang="PowerShell" />
              <p className="r2-ns-note">"fnm" is a cross-platform Node.js version manager. If you encounter any issues please visit <span className="r2-ns-a"><b>fnm's website</b>{NsI.ext}</span></p>
              <div className="r2-ns-row">Or get a prebuilt Node.js® for<span className="r2-ns-sel">{NsI.win}Windows{NsI.chev}</span>running a<span className="r2-ns-sel is-arch">x64{NsI.chev}</span>architecture.</div>
              <div className="r2-ns-btns"><Pt x={x} k="msi" cls="r2-ns-dlb">{NsI.dl}Windows Installer (.msi)</Pt><span className="r2-ns-dlb is-dark">{NsI.dl}Standalone Binary (.zip)</span></div>
              <p className="r2-ns-txt">Read the <span className="r2-ns-a">changelog{NsI.ext}</span> or <span className="r2-ns-a">blog post</span> for this version.</p>
              <p className="r2-ns-txt">Learn more about <span className="r2-ns-a">Node.js releases</span>, including the release schedule and LTS status.</p>
              <p className="r2-ns-txt">Learn how to <span className="r2-ns-a">verify{NsI.ext}</span> signed SHASUMS.</p>
              <p className="r2-ns-txt">On Windows, use the Windows Installer (<code>.msi</code>) for system-wide installations when possible. If you use a <code>.zip</code> or <code>.7z</code> archive for a system-wide installation, extract Node.js to a directory that is not writable by untrusted users.</p>
            </div>
          )}
        </div>
      </div>
      {sc === 'dl' && x.dl ? (
        <div className="g2-dl"><b>Downloads</b>
          <Pt x={x} k="open" cls="g2-dl-row"><span className="g2-dl-f">MSI</span><span className="g2-dl-t"><span>{RX_MSI}</span>{x.dl === 'done' ? <small>Open file</small> : <i className="g2-bar"><i /></i>}</span></Pt>
        </div>
      ) : null}
    </GWin>
  );
  if (sc === 'uac') return (
    <div className="g2-uac">
      <div className="g2-uac-h">User Account Control</div>
      <p className="g2-uac-q">Do you want to allow this app to make changes to your device?</p>
      <div className="g2-uac-app"><NodeLogo s={28} /><span><b>{RX_MSI}</b><small>Verified publisher: OpenJS Foundation</small></span></div>
      <div className="g2-uac-b"><Pt x={x} k="yes" cls="g2-uac-btn is-yes">Yes</Pt><span className="g2-uac-btn">No</span></div>
    </div>
  );
  const pg = N_PAGES[x.pg || 0];
  const k = pg[0];
  return (
    <GWin title="Node.js Setup" cls="g2-setup r2-nsetup">
      <div key={'pg' + (x.pg || 0)} className="g2-pg">
        <div className="g2-st-h"><span><b>{pg[1]}</b>{pg[2] ? <small>{pg[2]}</small> : null}</span><NodeLogo s={30} /></div>
        <div className="g2-st-b">
          {k === 'wel' ? <div className="g2-st-txt">The Setup Wizard will install Node.js on your computer. Click Next to continue or Cancel to exit the Setup Wizard.</div> : null}
          {k === 'eula' ? <><div className="g2-st-txt">Node.js is licensed for use as follows:<br /><br />Copyright Node.js contributors. All rights reserved. Permission is hereby granted, free of charge, to any person obtaining a copy of this software…</div>
            <div className="g2-st-ch"><Pt x={x} k="acc"><i className={x.acc ? 'is-on' : ''} />I accept the terms in the License Agreement</Pt></div></> : null}
          {k === 'dest' ? <><div className="g2-st-txt">Install Node.js to:</div><span className="g2-st-in">C:\Program Files\nodejs\</span></> : null}
          {k === 'cust' ? <div className="g2-st-ch">{['Node.js runtime', 'corepack manager', 'npm package manager', 'Online documentation shortcuts', 'Add to PATH'].map((t) => <span key={t}><i className="is-on" />{t}</span>)}</div> : null}
          {k === 'tools' ? <><div className="g2-st-txt">Some npm modules need to be compiled from C/C++ when installing. If you want to be able to install such modules, some tools (Python and Visual Studio Build Tools) need to be installed.</div>
            <div className="g2-st-ch"><Pt x={x} k="tools"><i />Automatically install the necessary tools. Note that this will also install Chocolatey.</Pt></div></> : null}
          {k === 'ready' ? <div className="g2-st-txt">Click Install to begin the installation. Click Back to review or change any of your installation settings. Click Cancel to exit the wizard.</div> : null}
          {k === 'inst' ? <div className="g2-st-inst"><small>Status: Copying new files</small><i className="g2-bar is-long"><i /></i></div> : null}
          {k === 'fin' ? <div className="g2-st-txt"><b className="g2-st-fin">Click the Finish button to exit the Setup Wizard.</b></div> : null}
        </div>
      </div>
      <div className="g2-st-f"><span className={'g2-st-btn' + (k === 'wel' || k === 'inst' || k === 'fin' ? ' is-off' : '')}>&lt; Back</span>
        {k === 'fin' ? <Pt x={x} k="finish" cls="g2-st-btn is-main">Finish</Pt>
          : k === 'inst' ? <span className="g2-st-btn is-off">Next &gt;</span>
          : k === 'ready' ? <Pt x={x} k="install" cls="g2-st-btn is-main">Install</Pt>
          : <Pt x={x} k="next" cls={'g2-st-btn is-main' + (k === 'eula' && !x.acc ? ' is-off' : '')}>Next &gt;</Pt>}
        <span className="g2-st-btn">Cancel</span></div>
    </GWin>
  );
}

// ── Сайт npmjs.com — как настоящий (сверено с сайтом 19.12.2026): главная и поиск «axios».
//    Страница 1280 px уменьшается целиком, как nodejs.org (1em = 16 px настоящей страницы).
//    Плашку-объявление над шапкой сайта не рисуем — она временная.
const NpmLogo = () => (
  <svg className="r2-np-logo" viewBox="0 0 780 250" role="img" aria-label="npm"><path fill="#231F20" d="M240,250h100v-50h100V0H240V250z M340,50h50v100h-50V50z M480,0v200h100V50h50v150h50V50h50v150h50V0H480z M0,200h100V50h50v150h50V0H0V200z" /></svg>
);
const NpI = {
  moon: <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M15.5 12.6A6.5 6.5 0 0 1 7.4 4.5a6.5 6.5 0 1 0 8.1 8.1z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>,
  find: <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.8" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="m12.8 12.8 4.6 4.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>,
  dl: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8m0 0L5 7m3 3 3-3M2.5 11.5V14h11v-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  box: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5 14 4.7v6.6L8 14.5 2 11.3V4.7zM2 4.7 8 8l6-3.3M8 8v6.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /></svg>,
  law: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v12M4.5 14h7M3 4.5h10M3 4.5 1.5 9a1.8 1.8 0 0 0 3 0zM13 4.5 11.5 9a1.8 1.8 0 0 0 3 0z" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" /></svg>
};
// Строки поиска «axios» — как на сайте 19.12.2026: имя, «exact match», описание, слова, издатель, версия, когда, зависимые, лицензия, скачиваний за неделю.
const NP_RES = [
  ['axios', true, 'Promise based HTTP client for the browser and node.js', ['xhr', 'http', 'ajax', 'promise', 'node', 'browser', 'fetch', 'rest', 'api', 'client'], 'gh', 'GitHub Actions', '1.22.0', '16 days ago', '180081', 'MIT', '655 597 363'],
  ['@nestjs/axios', false, 'Axios for NestJS: an injectable HttpService that wraps Axios and returns responses as RxJS observables.', ['nestjs', 'nest', 'axios', 'http', 'http-client', 'rxjs'], 'ns', 'nestjscore', '12.0.2', 'a month ago', '1149', 'MIT', '31 040 686'],
  ['retry-axios', false, 'Retry HTTP requests with Axios.', ['axios', 'retry'], 'gh', 'GitHub Actions', '4.0.4', '21 days ago', '205', 'Apache-2.0', '13 487 280'],
  ['axios-cache-interceptor', false, 'Cache interceptor for axios', ['axios', 'cache', 'interceptor', 'adapter', 'http', 'plugin', 'wrapper'], 'gh', 'GitHub Actions', '1.13.2', '15 hours ago', '153', 'MIT', '2 308 816']
];
function NpmBody({ x }) {
  const res = x.sc === 'res';
  return (
    <GWin title={res ? 'npm | Search' : 'npm | Home'} addr={res ? 'npmjs.com/search?q=axios' : 'npmjs.com'} cls="g2-chrome r2-nwin">
      <div className="r2-ns" translate="no">
        <div className="r2-np-pg">
          <div className="r2-np-line" />
          <div className="r2-np-top">{NpI.moon}<span>Pro</span><span>Teams</span><span>Pricing</span><span>Documentation</span></div>
          <div className="r2-np-bar">
            <NpmLogo />
            <Pt x={x} k="q" cls="r2-np-q">{NpI.find}{x.q ? <b><RTyped text="axios" ms={110} /></b> : res ? <b>axios</b> : <span>Search packages</span>}</Pt>
            <Pt x={x} k="go" cls="r2-np-go">Search</Pt>
            <span className="r2-np-up">Sign Up</span><span className="r2-np-in">Sign In</span>
          </div>
          {res ? (
            <div className="r2-np-res">
              <div className="r2-np-found"><b>1000+ packages found</b><span>Sort by: <b>Default</b><i /></span></div>
              {NP_RES.map(([n, ex, d, kw, av, pub, v, when, deps, lic, dls]) => {
                const row = (
                  <>
                    <div className="r2-np-l">
                      <div className="r2-np-h"><b>{n}</b>{ex ? <em>exact match</em> : null}</div>
                      <p>{d}</p>
                      <div className="r2-np-kw">{kw.map((k) => <span key={k}>{k}</span>)}</div>
                      <div className="r2-np-meta">{av === 'gh' ? <i className="is-oidc">OIDC</i> : <i className="is-av" />}<b>{pub}</b><span>• {v} • {when} •</span>{NpI.box}<span>{deps} dependents •</span>{NpI.law}<span>{lic}</span></div>
                    </div>
                    <div className="r2-np-dl">{NpI.dl}{dls}</div>
                  </>
                );
                return ex ? <Pt key={n} x={x} k="ax" tag="div" cls="r2-np-row">{row}</Pt> : <div key={n} className="r2-np-row">{row}</div>;
              })}
            </div>
          ) : (
            <div className="r2-np-hero">
              <i className="r2-np-blob is-a" /><i className="r2-np-blob is-b" /><i className="r2-np-ray is-a" /><i className="r2-np-ray is-b" /><i className="r2-np-ray is-c" />
              <h1>Build amazing things</h1>
              <p>We're GitHub, the company behind the npm Registry and npm CLI. We offer those to the community for free, but our day job is building and selling useful tools for developers like you.</p>
              <h2>Take your JavaScript development up a notch</h2>
            </div>
          )}
        </div>
      </div>
    </GWin>
  );
}

// ── Стартовая страница шаблона React из create-vite 9.4.1 (настоящая разметка App.jsx, стили index.css и App.css) ──
const ViteLogo = ({ cls }) => (
  <svg className={cls} viewBox="0 0 48 46" aria-hidden="true">
    <path d="M47.4 6.5 25.5 45.2a1.5 1.5 0 0 1-2.6 0L.6 6.5A1.5 1.5 0 0 1 2.2 4.3L24 8.2a1.5 1.5 0 0 0 .5 0l21.4-3.9a1.5 1.5 0 0 1 1.5 2.2z" fill="#863BFF" />
    <path d="M34.6.1 18.4 3.3a.6.6 0 0 0-.5.6l-1 16.8a.6.6 0 0 0 .7.6l4.5-1a.6.6 0 0 1 .7.7l-1.3 6.5a.6.6 0 0 0 .8.7l2.8-.8a.6.6 0 0 1 .7.7l-2.1 10.3c-.1.6.7 1 1.1.4l.2-.4L37 16a.6.6 0 0 0-.6-.9l-4.7.9a.6.6 0 0 1-.7-.8L34.1 6a.6.6 0 0 0-.7-.8z" fill="#FFD62E" />
  </svg>
);
const ReactLogo = ({ cls }) => (
  <svg className={cls} viewBox="-12 -11 24 22" aria-hidden="true">
    <circle r="2.05" fill="#61DAFB" />
    <g fill="none" stroke="#61DAFB" strokeWidth="1"><ellipse rx="11" ry="4.2" /><ellipse rx="11" ry="4.2" transform="rotate(60)" /><ellipse rx="11" ry="4.2" transform="rotate(120)" /></g>
  </svg>
);
const HeroArt = () => (
  <svg className="base" viewBox="0 0 170 179" aria-hidden="true">
    <defs><linearGradient id="r2-hg" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#5B21B6" /><stop offset=".5" stopColor="#8B5CF6" /><stop offset="1" stopColor="#4C1D95" /></linearGradient></defs>
    <path d="M85 100 160 138v10l-75 30-75-30v-10z" fill="url(#r2-hg)" />
    <path d="M85 92 160 130 85 168 10 130z" fill="#fff" stroke="#7C3AED" strokeWidth="1.2" />
    <path d="M10 60v58M160 60v58" stroke="#C4C0CC" strokeDasharray="3 4" />
    <path d="M85 14 160 52v10L85 100 10 62V52z" fill="#fff" stroke="#9C98A6" strokeWidth="1.1" />
    <path d="M85 14 160 52 85 90 10 52z" fill="#fff" stroke="#9C98A6" strokeWidth="1.1" />
  </svg>
);
function VitePage({ title, count, flash, x }) {
  const t = title || 'Get started';
  return (
    <div className="vt" translate="no">
      <section className="vt-center">
        <div className="vt-hero"><HeroArt /><ReactLogo cls="vt-fw" /><ViteLogo cls="vt-vite" /></div>
        <div>
          <h1 key={t} className={flash ? 'is-fresh' : ''}>{t}</h1>
          <p>Edit <code>src/App.jsx</code> and save to test <code>HMR</code></p>
        </div>
        {x ? <Pt x={x} k="count" cls="vt-counter" tag="button">Count is {count || 0}</Pt> : <button type="button" className="vt-counter" tabIndex={-1}>Count is {count || 0}</button>}
      </section>
      <div className="vt-ticks" />
      <section className="vt-next">
        <div className="vt-docs"><h2>Documentation</h2><p>Your questions, answered</p><ul><li><a><ViteLogo cls="vt-ico" />Explore Vite</a></li><li><a><ReactLogo cls="vt-ico" />Learn more</a></li></ul></div>
        <div><h2>Connect with us</h2><p>Join the Vite community</p><ul><li><a>GitHub</a></li><li><a>Discord</a></li></ul></div>
      </section>
    </div>
  );
}

// ── Окно VS Code (тёмное, как в Уроке 1): проводник по файлам проекта, редактор, терминал ──
// Подсветка строки JSX: ключевые слова, строки, теги, компоненты, атрибуты, функции.
// Имя компонента — зелёным, текст между тегами — светлым (заказчик, 21.12.2026); разбор — как в tools/rxengine/rx-engine.jsx.
function rxTxtLine(line) {
  if (!/^\s{4,}\S/.test(line)) return false;
  const t = line.trim();
  return !/[=(){};<>"`[\]]/.test(t) && !/,$/.test(t) && !/^\/\//.test(t) && !/^[\w$]+\s*:/.test(t)
    && !/^(import|export|from|return|const|let|var|function|if|else|for|while|async|await)\b/.test(t);
}
// re — список [регулярка, класс]; разбор помнит, где тег, где текст между тегами и где { } внутри текста.
function rxHlJsx(line, re) {
  const out = [];
  if (rxTxtLine(line)) { const lead = /^\s*/.exec(line)[0]; if (lead) out.push(['', lead]); out.push(['tx', line.slice(lead.length)]); return out; }
  let s = line, prevTag = false, inTag = false, tagDep = 0, inText = false, dep = 0;
  const back = [];   // глубины «{», открытых из текста: на их «}» снова текст
  while (s.length) {
    if (inText) {
      const rest = s.replace(/^\s+/, '');
      if (!rest || /^[)};,]/.test(rest)) inText = false;
      else if (s[0] === '{') { out.push(['pn2', '{']); dep += 1; back.push(dep); inText = false; s = s.slice(1); continue; }
      else if (s[0] !== '<') { const m = /^[^<{]+/.exec(s); out.push(['tx', m[0]]); s = s.slice(m[0].length); continue; }
      else inText = false;
    }
    let hit = false;
    for (const [r, k] of re) {
      const m = s.match(r);
      if (!m) continue;
      const v = m[0];
      let kk = k, open = false;
      if (prevTag && (k === '' || k === 'fnn' || k === 'cmp')) kk = /^[A-Z]/.test(v) ? 'cmp' : 'tg';
      if (k === 'pn' && /^<\/?$/.test(v)) {
        // «a <b» — сравнение, не тег: перед «<» имя, число, «)» или «]» (не return и не текст)
        const pv = out.filter((x) => String(x[1]).trim()).pop();
        const cmpOp = v === '<' && pv && /[\w$)\]]$/.test(pv[1]) && !/^(kw|kw2|tx|pn|str)$/.test(pv[0]);
        if (!cmpOp) { inTag = true; tagDep = dep; open = true; }
      } else if (k === 'pn' && inTag && dep === tagDep) { inTag = false; inText = true; }
      else if (v === '{') dep += 1;
      else if (v === '}') { if (back.length && back[back.length - 1] === dep) { back.pop(); inText = true; } dep = Math.max(0, dep - 1); }
      out.push([kk, v]);
      prevTag = open;
      s = s.slice(v.length); hit = true; break;
    }
    if (!hit) { out.push(['', s[0]]); s = s.slice(1); }
  }
  return out;
}
const R2_HL_RE = [
  [/^\s+/, ''], [/^\/\/.*/, 'cm'], [/^("[^"]*"|'[^']*')/, 'str'], [/^<\/?(?=[A-Za-z>])/, 'pn'], [/^\/?>/, 'pn'],
  [/^(import|from|export|default|return|const|let)\b/, 'kw'], [/^function\b/, 'kw2'], [/^[a-z][\w-]*(?==)/, 'at'],
  [/^[A-Z]\w*/, 'cmp'], [/^[a-z]\w*(?=\()/, 'fnn'], [/^\d+/, 'num'], [/^[{}()[\];,.=+>]/, 'pn2'], [/^[^\s<>"'{}()[\];,=]+/, '']
];
const rxToks = (line) => rxHlJsx(line, R2_HL_RE);
const RxLine = ({ t }) => <>{rxToks(t).map(([k, v], i) => <span key={i} className={k ? 'r2-t-' + k : ''}>{v}</span>)}</>;
// Строки проводника проекта: папки первыми, потом файлы (как в VS Code); open — раскрытые папки.
function rxRows(S, root, open) {
  const rows = [];
  const walk = (node, path, d) => {
    Object.keys(node.ch).sort((a, b) => { const da = node.ch[a].t === 'd' ? 0 : 1; const db = node.ch[b].t === 'd' ? 0 : 1; return da - db || (a.toLowerCase() < b.toLowerCase() ? -1 : 1); })
      .forEach((k) => {
        const c = node.ch[k]; const p = path.concat(k).join('/');
        const op = c.t === 'd' && (open || []).indexOf(p) >= 0;
        rows.push({ n: k, p, d, dir: c.t === 'd', open: op });
        if (op) walk(c, path.concat(k), d + 1);
      });
  };
  const top = gkNode(S.fs, root);
  if (top) walk(top, [], 0);
  return rows;
}
const rxExt = (n) => (/\.jsx?$/.test(n) ? ' is-jsx' : /\.css$/.test(n) ? ' is-css' : /\.json$/.test(n) ? ' is-json' : /\.html$/.test(n) ? ' is-html' : /\.(svg|png)$/.test(n) ? ' is-img' : '');
// files — { S, root, open, cur, tags:{ путь: L3 }, hl:[пути], flash }; code — { name, from, lines, edit:(n)→узел|null }; term — строки GTerm.
function RVs({ files, code, term, x, title, cls, empty }) {
  const pick = usePick();
  const rows = files ? rxRows(files.S, files.root, files.open) : [];
  return (
    <div className={'r2-vs' + (cls ? ' ' + cls : '') + (code ? '' : ' no-code') + (term ? '' : ' no-term')} translate="no">
      <div className="r2-vs-bar"><i /><i /><i /><span>{title || 'kodi-run — Visual Studio Code'}</span></div>
      <div className="r2-vs-body">
        {files ? (
          <div className="r2-vs-side">
            <span className="r2-vs-st">EXPLORER</span>
            <span className="r2-vs-root">{'\u25BE'} {String(files.root[files.root.length - 1]).toUpperCase()}</span>
            <div className="r2-vs-rows">
              {rows.map((f) => {
                const tag = files.tags && files.tags[f.p];
                const hl = files.hl && files.hl.indexOf(f.p) >= 0;
                return (
                  <span key={f.p} data-pt={'f:' + f.p} data-v={files.tap ? f.p : undefined} role={files.tap ? 'button' : undefined} tabIndex={files.tap ? 0 : undefined}
                    onClick={files.tap ? () => files.tap(f.p) : undefined} onKeyDown={files.tap ? (e) => { if (e.key === 'Enter') files.tap(f.p); } : undefined}
                    className={'r2-vs-f' + (f.n === 'node_modules' ? ' is-dim' : '') + (files.cur === f.p ? ' is-cur' : '') + (hl ? ' is-hl' : '') + (files.flash === f.p ? ' is-flash' : '')
                      + (files.tap ? ' is-tap' : '') + (files.ok && files.ok.indexOf(f.p) >= 0 ? ' is-ok' : '') + (files.bad === f.p ? ' is-bad' : '')} style={{ '--d': f.d }}>
                    {f.dir ? <em className="r2-vs-car">{f.open ? '\u25BE' : '\u25B8'}</em> : <em className={'r2-vs-ext' + rxExt(f.n)} />}
                    <span className="r2-vs-fn">{f.n}</span>
                    {tag ? <b className="r2-vs-tag">{pick(tag)}</b> : null}
                  </span>
                );
              })}
            </div>
          </div>
        ) : null}
        <div className="r2-vs-main">
          {code ? (
            <div className="r2-vs-ed">
              <div className="r2-vs-tabs"><span className="is-on"><em className={'r2-vs-ext' + rxExt(code.name)} />{code.name}{code.dirty ? <i className="r2-vs-dirty" aria-hidden="true" /> : null}</span></div>
              <div className="r2-vs-path">{code.path}</div>
              <div className="r2-vs-code">
                {code.lines.map((t, i) => {
                  const n = (code.from || 1) + i;
                  const ed = code.edit ? code.edit(n) : null;
                  return (
                    <div key={n} className={'r2-ln' + (ed ? ' is-edit' : '') + (code.hl === n ? ' is-hl' : '')}>
                      <span className="r2-no">{n}</span>
                      <span className="r2-src">{ed || <RxLine t={t} />}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (empty ? <div className="r2-vs-empty"><i aria-hidden="true" /><span>{empty}</span></div> : null)}
          {term ? (
            <div className="r2-vs-panel">
              <div className="r2-vs-ph"><span className="is-on">TERMINAL</span><span>PROBLEMS</span><span>OUTPUT</span><span className="r2-vs-sp" /><span className="r2-vs-sh">bash</span></div>
              <div className="r2-vs-tb">
                {term.map((h, i) => (h.k === 'cmd'
                  ? <div key={i} className="gk-row is-cmd"><GkPrompt p={h.p} /><span className="gk-cmd">{' ' + h.t}</span></div>
                  : <div key={i} className={'gk-row' + (h.c === 'link' && x && x.ctrl ? ' is-ctrl' : '')}>{h.c === 'link' ? <span className="gk-o is-g">{'  \u279C  '}<b className="r2-local">Local:</b>{'   '}<span className="r2-url" data-pt="link">http://localhost:5173/</span></span> : <GkOut o={h} />}</div>))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
// Вывод npm run dev — строки для терминала VS Code.
const RX_DEV = gkHist(rxWorld({ proj: true, nm: true, cwd: ['Desktop', 'kodi-run'] }), ['npm run dev']).hist;

// ── Проводник Windows (Крючок): папка namuna, файлы открываются в браузере ──
function WinExplorer({ onOpen, opened, canTap }) {
  const pick = usePick();
  const row = (k, name, d, file) => (
    <button key={k} type="button" data-v={k} className={'r2-wx-r' + (opened[k] ? ' is-open' : '')} style={{ '--d': d }} disabled={!file || !canTap} onClick={() => file && onOpen(k)}>
      {file ? <svg viewBox="0 0 16 16" className="gk-ico" aria-hidden="true"><path d="M4 1.5h5.5L13 5v9.5H4z" fill="#fff" stroke="#9AA2B8" strokeWidth="1.2" strokeLinejoin="round" /><path d="M9.5 1.5V5H13" fill="none" stroke="#9AA2B8" strokeWidth="1.2" /></svg> : <GkIco d />}
      <span className="r2-wx-n">{name}</span>
      {file ? <small>{/\.html$/.test(name) ? 'Chrome HTML Document' : 'JSX File'}</small> : <small>File folder</small>}
      {opened[k] ? <b className="r2-wx-ok">{pick(C.s1.opened)}</b> : null}
    </button>
  );
  return (
    <div className="g2-win r2-wx" translate="no">
      <div className="g2-wbar"><span className="g2-wt">namuna</span><span className="g2-wbtn" aria-hidden="true">&#8212; &#9633; &#10005;</span></div>
      <div className="r2-wx-addr"><span>&#8592;</span><span>&#8594;</span><b>Desktop &#8250; namuna</b></div>
      <div className="r2-wx-body">
        <div className="r2-wx-nav"><span>Desktop</span><span>Downloads</span><span>Documents</span><span>Pictures</span></div>
        <div className="r2-wx-list">
          <div className="r2-wx-hd"><span>Name</span><span>Type</span></div>
          {row('src', 'src', 0, false)}
          {row('app', 'App.jsx', 1, true)}
          {row('index', 'index.html', 0, true)}
        </div>
      </div>
    </div>
  );
}
