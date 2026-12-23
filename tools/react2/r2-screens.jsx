// =============================================================================
// ЭКРАНЫ УРОКА 2 КУРСА REACT. Показы, ввод в терминал, «верно или нет» и вывод — на шаблонах курса Git (gk-screens.jsx);
// крючок, выбор варианта, порядок команд и первая правка — свои экраны.
// =============================================================================
// Повтор той же причины снова открывает панель: к тексту дописывается свой невидимый хвост на каждый промах (как в Уроке 1).
const zwN = (m, n) => { if (!m || typeof m !== 'object') return m; const o = {}; for (const k in m) o[k] = m[k] + '\u200B'.repeat(n % 4); return o; };
// Подсказка по ступени: выше последней ступени каждое нажатие лампочки открывает панель снова (хвост меняет текст).
const hintNow = (lad, hints) => { const k = hints ? hints.length : 0; if (!k || !lad.lv) return null; return lad.lv < k ? hints[lad.lv - 1] : zwN(hints[k - 1], lad.n); };
// Нажали лампочку — разбор прошлой ошибки уступает место подсказке.
const useLampClear = (lad, clear) => { const n0 = useRef(lad.n); useEffect(() => { if (lad.n !== n0.current) { n0.current = lad.n; clear(); } }, [lad.n]); };
function useRxTask(hints0) {
  const lad = useKzLadder(!!hints0);
  const [msg, setMsg] = useState(null);
  const st = useRef({ tries: 0, misses: 0 });
  const n = hints0 ? hints0.length : 0;
  useLampClear(lad, () => { if (hints0) setMsg(null); });
  return {
    lad, msg, st, setMsg,
    miss: (m, sayNow) => { st.current.tries += 1; st.current.misses += 1; sfx('soft', true); const mm = zwN(m, st.current.misses); setMsg(mm); if (mm) sayNow(mm, 'think'); if (hints0 && st.current.misses >= 2) lad.bump(); },
    hit: () => { st.current.tries += 1; setMsg(null); },
    now: () => msg || hintNow(lad, hints0),
    next: () => (hints0 ? hintAt(Math.min(n, lad.lv + 1), hints0) : null)
  };
}
const rxLog = (T, id, type, extra) => Object.assign({ screenId: id, type: type, correct: T.st.current.misses === 0, firstTry: T.st.current.misses === 0, attempts: T.st.current.tries, hints: T.lad.asked.current, depth: T.lad.lv }, extra || {});
const rxMs = () => (reduceMotion() ? 0.1 : 1);

// =============================================================================
// S1. КРЮЧОК — образец Коди в проводнике Windows: App.jsx в браузере — текст кода, index.html — пустая страница. Загадка.
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [opened, setOpened] = useState(solved ? { app: 1, index: 1 } : {});
  const [last, setLast] = useState(solved ? 'index' : null);
  const [fin, setFin] = useState(solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[2] : c.say[0], pose: solved ? 'think' : 'explain' }]);
  const canTap = useGkReady(spoken);
  const canGo = useAdvanceGate(fin, spoken);
  const tries = useRef(0);
  const open = (k) => {
    if (!canTap || fin) return;
    tries.current += 1;
    sfx('tap', true);
    const nx = Object.assign({}, opened, { [k]: 1 });
    setOpened(nx); setLast(k);
    if (nx.app && nx.index) {
      setFin(true); put({ done: true });
      log({ screenId: 's1', type: 'hook-open', correct: true, firstTry: true, attempts: tries.current, hints: 0, depth: 0 });
      setTimeout(() => sayNow(joinL(c.say[1], c.say[2]), 'wonder'), 500);
    }
  };
  const isApp = last === 'app';
  return (
    <GkLayout p={p} c={c} speaker={speaker} canGo={canGo} ask={fin ? c.askDone : c.ask} sceneCls="r2-s1">
      <WinExplorer onOpen={open} opened={opened} canTap={canTap && !fin} />
      <PaperBrowser title={!last ? 'New Tab' : isApp ? 'App.jsx' : 'Kodi Run'} url={!last ? ' ' : 'C:/Users/kodi/Desktop/namuna/' + (isApp ? 'src/App.jsx' : 'index.html')} short cls="r2-br r2-s1-br">
        {last ? (
          <div key={last} className={'r2-raw kz-a-drop' + (isApp ? '' : ' is-blank')}>
            {isApp ? <pre>{RX_NAMUNA['src/App.jsx'].join('\n')}</pre> : null}
          </div>
        ) : <div className="r2-raw is-blank" />}
      </PaperBrowser>
    </GkLayout>
  );
}

// =============================================================================
// S2. ПОКАЗ «КАК НА ВИДЕО» — ставим Node.js: Google → nodejs.org → Get Node.js® → Windows Installer (.msi) → установщик.
// =============================================================================
// 21.12.2026 (docs/resheniya-react/ujatie-rechi.md): реплики про нажатия звучат под работу указателя (go),
// нажатие в конце реплики про LTS («Shuni bosamiz») и про галочку. Было ~68 с, из них ~27 — указатель молча.
const S2_SCRIPT = [
  { say: 0 },
  { say: 1, pose: 'point', go: 300 },
  rxSt({ sc: 'google', q: true, pt: null }, 900),
  rxSt({ res: true, pt: 'res' }, 800), rxPress(450),
  rxSt({ sc: 'home', pt: 'get' }, 900), rxPress(450),
  rxSt({ sc: 'dl', pt: 'lts' }, 700),
  { say: 2, pose: 'point', go: 5000 },
  rxSt({ scr: 1, pt: 'msi' }, 800), rxPress(450),
  rxSt({ dl: 'run', pt: null }, 700), rxSt({ dl: 'done', pt: 'open' }, 700),
  { say: 3, pose: 'point', go: 300 }, rxPress(450),
  rxSt({ sc: 'setup', pg: 0, pt: 'next' }, 700), rxPress(400),
  rxSt({ pg: 1, pt: 'acc' }, 650), rxPress(400),
  rxSt({ acc: true, pt: 'next' }, 600), rxPress(400),
  rxSt({ pg: 2 }, 500), rxPress(400),
  rxSt({ pg: 3 }, 500), rxPress(400),
  rxSt({ pg: 4, pt: 'tools' }, 700),
  { say: 4, pose: 'point', go: 2500 },
  rxSt({ pt: 'next' }, 600), rxPress(400),
  rxSt({ pg: 5, pt: 'install' }, 700),
  { say: 5, pose: 'point', go: 1500 }, rxPress(400),
  rxSt({ sc: 'uac', pt: 'yes' }, 700), rxPress(400),
  rxSt({ sc: 'setup', pg: 6, pt: null }, 1000),
  rxSt({ pg: 7, pt: 'finish' }, 700), rxPress(400),
  rxSt({ pt: null }, 300),
  { say: 6, pose: 'smile' }
];
const S2_END = { sc: 'setup', pg: 7, pt: null };

// =============================================================================
// S3. ВВОД — node -v и npm -v в терминале (Git Bash, рабочий стол).
// =============================================================================
function s3Why(want) {
  return (line, res) => {
    const t = String(line || '').trim();
    if (!t) return 'empty';
    if (GK_CYR.test(t)) return 'cyr';
    const r = res.r || {};
    if (want === 'node' && r.ver === 'npm') return 'wrongNode';
    if (want === 'npm' && r.ver === 'node') return 'wrongNpm';
    if (/^(node|npm)-/i.test(t)) return 'space';
    if (r.noDash) return 'noDash';
    return 'other';
  };
}
const s3Note = (line, res) => (res.r && res.r.caseOff ? C.s3.caseOk : null);

// =============================================================================
// S4. ПОКАЗ «npm» — сайт npmjs.com (главная → поиск «axios»), npm install axios в папке образца, папка node_modules.
// =============================================================================
const S4_AT = ['Desktop', 'namuna'];
const S4_MARK = { 'Desktop/namuna/node_modules': 'nm' };
function NmTree({ S, on, flash }) {
  const pick = usePick();
  return <div className="r2-nmwrap" style={on ? { '--nm': JSON.stringify(pick(C.s4.nmTag)) } : null}><GTree S={S} root={S4_AT} marks={S4_MARK} flash={flash ? 'Desktop/namuna/node_modules' : null} /></div>;
}
const S4_SCRIPT = [
  { say: 0 },
  rxSt({ pt: 'q' }, 800), rxPress(400),
  rxSt({ q: true }, 1000),
  rxSt({ pt: 'go' }, 700), rxPress(400),
  rxSt({ sc: 'res', q: false, pt: 'ax' }, 1000),
  { say: 1, pose: 'point' },
  rxSt({ term: true, pt: null }, 500),
  { cmd: 'npm install axios' },
  { act: (t, x) => { x.nm = true; }, wait: 700 },
  { say: 2, pose: 'explain' }
];

// =============================================================================
// S5. ПОКАЗ «create vite» — npm create vite@latest: Ok to proceed, имя проекта, библиотека React; стоп на варианте.
// =============================================================================
const S5_SCRIPT = [
  { say: 0 },
  { act: (t, x) => { x.cl = { hist: [], typed: { t: 'npm create vite@latest' } }; }, wait: 1500 },
  { act: (t, x) => { x.cl = { hist: [RX_CMD0].concat(RX_NPX.slice(0, 2)), yq: '?' }; }, wait: 900 },
  { act: (t, x) => { x.cl = Object.assign({}, x.cl, { yq: 'y' }); }, wait: 600 },
  { act: (t, x) => { x.cl = { hist: [RX_CMD0].concat(RX_NPX), act: { k: 'text', q: 'Project name:', ph: 'vite-project', val: '' } }; }, wait: 700 },
  { say: 1, pose: 'point' },
  { act: (t, x) => { x.cl = Object.assign({}, x.cl, { act: { k: 'text', q: 'Project name:', ph: 'vite-project', val: 'kodi-run', typing: true } }); }, wait: 1400 },
  { act: (t, x) => { x.cl = Object.assign({}, x.cl, { done: [['Project name:', 'kodi-run']], act: { k: 'select', q: 'Select a framework:', opts: RX_FW, cur: 0 } }); }, wait: 800 },
  { say: 2, pose: 'point' },
  { act: (t, x) => { x.cl = Object.assign({}, x.cl, { act: Object.assign({}, x.cl.act, { cur: 1 }) }); }, wait: 450 },
  { act: (t, x) => { x.cl = Object.assign({}, x.cl, { act: Object.assign({}, x.cl.act, { cur: 2 }) }); }, wait: 600 },
  { act: (t, x) => { x.cl = RX_CL_VARIANT; }, wait: 700 },
  { say: 3, pose: 'point' }
];

// =============================================================================
// S6. ВЫБОР ВАРИАНТА — стрелки и Enter; верно — JavaScript. Дальше create-vite спрашивает линтер, DevTools и «Install now?» —
// показ отвечает сам (Oxlint, No, No) и печатает «Done. Now run».
// =============================================================================
const RX_LINT = [['Oxlint', ''], ['ESLint', '']];
const RX_YN = [['No', ''], ['Yes', '']];
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [cur, setCur] = useState(solved ? 2 : 0);
  const [phase, setPhase] = useState(solved ? 'done' : 'pick');
  const [cl, setCl] = useState(solved ? RX_CL_DONE : RX_CL_VARIANT);
  const [bad, setBad] = useState(null);
  const T = useRxTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useGkReady(spoken) && phase === 'pick';
  const canGo = useAdvanceGate(solved || phase === 'done', spoken);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const S = useMemo(() => rxWorld({ proj: phase === 'done' }), [phase]);
  const show = (k) => setCl((o) => Object.assign({}, o, { act: Object.assign({}, o.act, { cur: k, bad: null }) }));
  const move = (d) => {
    if (!canTap) return;
    const k = Math.max(0, Math.min(RX_VAR.length - 1, cur + d));
    sfx('tap', true); setCur(k); setBad(null); show(k);
  };
  const auto = () => {
    const base = RX_CL_VARIANT.done.concat([['Select a variant:', <span key="j" className="r2-c-y">JavaScript</span>]]);
    const steps = [
      [600, { done: base, act: { k: 'select', q: 'Which linter to use?', opts: RX_LINT, cur: 0 } }],
      [700, { done: base.concat([['Which linter to use?', 'Oxlint']]), act: { k: 'select', q: 'Add Vite DevTools?', opts: RX_YN, cur: 0 } }],
      [700, { done: base.concat([['Which linter to use?', 'Oxlint'], ['Add Vite DevTools?', 'No']]), act: { k: 'confirm', q: 'Install with npm and start now?', cur: 0 } }],
      [500, { act: { k: 'confirm', q: 'Install with npm and start now?', cur: 1 } }],
      [700, { done: RX_CL_DONE.done, act: null, tail: RX_CL_DONE.tail.slice(0, 2) }],
      [700, RX_CL_DONE]
    ];
    let at = 0;
    steps.forEach(([ms, st], i) => {
      at += ms * rxMs();
      tm.current.push(setTimeout(() => {
        sfx('tap', true);
        setCl((o) => (st === RX_CL_DONE ? RX_CL_DONE : Object.assign({}, o, st)));
        if (i === steps.length - 1) {
          setPhase('done'); put({ done: true });
          log(rxLog(T, 's6', 'variant-pick'));
          sayNow(c.ok, 'cheer');
        }
      }, at));
    });
  };
  const enter = () => {
    if (!canTap) return;
    const v = RX_VAR[cur];
    if (v[3] === 'ok') { T.hit(); sfx('ok', true); setPhase('auto'); auto(); return; }
    setBad(cur);
    setCl((o) => Object.assign({}, o, { act: Object.assign({}, o.act, { bad: cur }) }));
    T.miss(c.no[v[3]], sayNow);
  };
  useEffect(() => {
    if (!canTap) return undefined;
    const f = (e) => {
      if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); } else if (e.key === 'ArrowDown') { e.preventDefault(); move(1); } else if (e.key === 'Enter') { e.preventDefault(); enter(); }
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  });
  const done = solved || phase === 'done';
  return (
    <GkLayout p={p} c={c} speaker={speaker} canGo={canGo} ask={done ? c.askDone : c.ask} hint={done ? null : T.now()} err={!!T.msg} help={done ? null : (T.next() || c.ask)} sceneCls="r2-s6">
      <RClack cl={cl} />
      <GTree S={S} root={['Desktop']} flash={phase === 'done' ? 'Desktop/kodi-run' : null} />
      <div className="r2-keys">
        <span className="r2-keys-l">{pick(c.keys)}</span>
        <button type="button" data-v="up" className="r2-key" aria-label={pick(RX_UI.up)} disabled={!canTap || cur === 0} onClick={() => move(-1)}>{'\u2191'}</button>
        <button type="button" data-v="down" className="r2-key" aria-label={pick(RX_UI.down)} disabled={!canTap || cur === RX_VAR.length - 1} onClick={() => move(1)}>{'\u2193'}</button>
        <button type="button" data-v="enter" className="r2-key is-enter" disabled={!canTap} onClick={enter}>Enter <span aria-hidden="true">{'\u23CE'}</span></button>
      </div>
    </GkLayout>
  );
}

// =============================================================================
// S7. ПОРЯДОК КОМАНД — cd kodi-run → npm install → npm run dev; проверка запуском; на 4-м промахе порядок встаёт сам.
// =============================================================================
const S7_CARDS = ['npm install', 'npm run dev', 'cd kodi-run'];
const S7_RIGHT = [2, 0, 1];
// Новый терминал (как после clear): ответа «Done. Now run» на экране нет — порядок ученик ставит сам.
const S7_HIST = [];
function s7Why(lines) {
  if (lines[0] === 'npm run dev') return 'devFirst';
  if (lines[0] === 'npm install') return 'installFirst';
  return 'devBeforeInstall';
}
function S7({ p }) {
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const S0 = useMemo(() => rxWorld({ proj: true }), []);
  const term = useTerm(S0, S7_HIST);
  const [ord, setOrd] = useState(solved ? S7_RIGHT : []);
  const [ok, setOk] = useState(solved);
  const T = useRxTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right[0] : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useGkReady(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const runOrd = (nx) => { const h = gkHist(S0, nx.map((k) => S7_CARDS[k])); term.reset(h.S, S7_HIST.concat(h.hist)); return h.S; };
  useEffect(() => { if (solved) runOrd(S7_RIGHT); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const win = (byHand) => {
    setOk(true); put({ done: true }); sfx('ok', true);
    log(rxLog(T, 's7', 'order-commands', byHand ? { correct: false } : {}));
    sayNow(byHand ? joinL(c.auto, c.right[0]) : c.right[0], byHand ? 'smile' : 'cheer');
  };
  const tap = (i) => {
    if (!canTap || ok || ord.indexOf(i) >= 0) return;
    sfx('tap', true);
    const nx = ord.concat(i);
    setOrd(nx);
    if (nx.length < S7_CARDS.length) return;
    const S = runOrd(nx);
    if (S.dev === 'Desktop/kodi-run') { T.hit(); win(false); return; }
    if (T.st.current.misses >= 3) {
      T.st.current.tries += 1; T.st.current.misses += 1;
      tm.current = setTimeout(() => { setOrd(S7_RIGHT); runOrd(S7_RIGHT); win(true); }, reduceMotion() ? 300 : 2200);
      return;
    }
    T.miss(c.why[s7Why(nx.map((k) => S7_CARDS[k]))], sayNow);
    tm.current = setTimeout(() => { setOrd([]); term.reset(S0, S7_HIST); }, reduceMotion() ? 300 : 2800);
  };
  return (
    <GkLayout p={p} c={c} speaker={speaker} canGo={canGo} ask={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!!T.msg} help={ok ? null : (T.next() || c.ask)} sceneCls="gk-ord-scene r2-s7">
      <div className="gk-ord">
        <div className="gk-ord-pool">
          {S7_CARDS.map((t, i) => (
            <button key={i} type="button" data-v={i} className={'gk-card' + (ord.indexOf(i) >= 0 ? ' is-used' : '')} disabled={!canTap || ok || ord.indexOf(i) >= 0} onClick={() => tap(i)}>
              {ord.indexOf(i) >= 0 ? <b className="gk-card-n">{ord.indexOf(i) + 1}</b> : null}<code>{t}</code>
            </button>
          ))}
        </div>
      </div>
      <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed="" />
      <GTree S={term.S} root={['Desktop']} open={['Desktop/kodi-run']} marks={{ 'Desktop/kodi-run/node_modules': 'nm' }} flash={ok ? 'Desktop/kodi-run/node_modules' : null} />
    </GkLayout>
  );
}

// =============================================================================
// S8. ПОКАЗ «ПРОЕКТ ОТКРЫТ» — Ctrl + щелчок по адресу, сайт шаблона в Chrome, кнопка Count, разгадка localhost, папки проекта.
// =============================================================================
const S8_AT = ['Desktop', 'kodi-run'];
const S8_SEL = { addr: '.r2-s8-br .kz-br-url' };
const S8_TAGS = [['node_modules', 'nm'], ['package.json', 'pkg'], ['src/main.jsx', 'main'], ['src/App.jsx', 'app']];
const s8Tags = (n) => { const o = {}; S8_TAGS.slice(0, n).forEach(([p, k]) => { o[p] = C.s8.tags[k]; }); return o; };
const S8_SCRIPT = [
  rxSt({ pt: 'link', ctrl: true }, 900), rxPress(450),
  rxSt({ br: true, ctrl: false, pt: null }, 700),
  { say: 0, pose: 'smile' },
  rxSt({ pt: 'count' }, 700),
  { act: (t, x) => { x.press = true; x.pc = (x.pc || 0) + 1; x.count = (x.count || 0) + 1; }, wait: 450 },
  { act: (t, x) => { x.press = true; x.pc = (x.pc || 0) + 1; x.count = (x.count || 0) + 1; }, wait: 450 },
  { act: (t, x) => { x.press = true; x.pc = (x.pc || 0) + 1; x.count = (x.count || 0) + 1; }, wait: 500 },
  rxSt({ pt: 'addr', addr: true }, 700),
  { say: 1, pose: 'point' },
  rxSt({ pt: null, addr: false, tags: 1, hl: ['node_modules'] }, 600),
  { say: 2, pose: 'point' },
  rxSt({ tags: 2, hl: ['package.json'] }, 500),
  { say: 3, pose: 'point' },
  rxSt({ tags: 4, hl: ['src/main.jsx', 'src/App.jsx'] }, 500),
  { say: 4, pose: 'smile' },
  rxSt({ noCur: true }, 100)
];
const S8_END = { br: true, count: 3, tags: 4, hl: ['src/App.jsx'], pt: null, noCur: true };
function S8View({ term, x }) {
  return (
    <RScene x={x} sel={S8_SEL} cls="r2-duo">
      <RVs x={x} files={{ S: term.S, root: S8_AT, open: ['src'], tags: s8Tags(x.tags || 0), hl: x.hl || [] }}
        code={{ name: 'App.jsx', path: 'src \u203A App.jsx', lines: RX_APP.slice(0, 12) }} term={RX_DEV} />
      <PaperBrowser title={x.br ? 'kodi-run' : 'New Tab'} url={x.br ? 'localhost:5173' : ' '} urlHl={!!x.addr} short cls="r2-br r2-s8-br">
        {x.br ? <VitePage count={x.count} x={x} /> : <div className="r2-raw is-blank" />}
      </PaperBrowser>
    </RScene>
  );
}

// =============================================================================
// S8b. ПОКАЗ «ВНУТРИ ПРОЕКТА» (21.12.2026, заказчик: «структуру файлов и папок объяснялось в реакте?» → «Да, добавь»;
// решение — docs/resheniya-react/urok-02/05-loyiha-tuzilishi.md). Курсор идёт по всему дереву проекта, у файла — ярлык,
// в окне кода — сам файл и его главная строка; под сайтом — цепочка «index.html · root → main.jsx → App.jsx → страница».
// =============================================================================
const S8B_OPEN = ['public', 'src', 'src/assets'];
let S8B_W = null;
const s8bWorld = () => S8B_W || (S8B_W = rxWorld({ proj: true, nm: true }));
const S8B_FILES = {
  index: { name: 'index.html', path: 'index.html', lines: RX_TPL['index.html'] },
  main: { name: 'main.jsx', path: 'src \u203A main.jsx', lines: RX_TPL['src/main.jsx'] },
  app: { name: 'App.jsx', path: 'src \u203A App.jsx', lines: RX_APP.slice(0, 12) }
};
// группы ярлыков по шагам показа: [путь, текст]
const s8bGroups = () => {
  const t = C.s8b.tags, o = C.s8.tags;
  return [
    [['index.html', t.index]],
    [['src/main.jsx', o.main]],
    [['src/App.jsx', o.app]],
    [['src/App.css', t.appCss], ['src/index.css', t.indexCss]],
    [['src/assets', t.assets]],
    [['public', t.pub]],
    [['node_modules', o.nm], ['package.json', o.pkg], ['package-lock.json', t.lock], ['vite.config.js', t.cfg], ['.gitignore', t.cfg], ['.oxlintrc.json', t.cfg], ['README.md', t.readme]]
  ];
};
const s8bTags = (n) => { const o = {}; s8bGroups().slice(0, n).forEach((g) => g.forEach(([p, tx]) => { o[p] = tx; })); return o; };
const S8B_SCRIPT = [
  { say: 0, pose: 'explain' },
  rxSt({ pt: 'f:index.html', hl: ['index.html'], file: 'index', ln: 10, tg: 1, ch: 1 }, 300),
  { say: 1, pose: 'point' },
  rxSt({ pt: 'f:src/main.jsx', hl: ['src/main.jsx'], file: 'main', ln: 6, tg: 2, ch: 2 }, 300),
  { say: 2, pose: 'point' },
  rxSt({ pt: 'f:src/App.jsx', hl: ['src/App.jsx'], file: 'app', ln: 0, tg: 3, ch: 4 }, 300),
  { say: 3, pose: 'smile' },
  rxSt({ pt: 'f:src/App.css', hl: ['src/App.css', 'src/index.css'], file: 'app', ln: 5, tg: 4 }, 300),
  { say: 4, pose: 'point' },
  rxSt({ pt: 'f:src/assets', hl: ['src/assets', 'src/assets/hero.png'], file: 'app', ln: 2, tg: 5 }, 300),
  { say: 5, pose: 'point' },
  rxSt({ pt: 'f:public', hl: ['public', 'public/favicon.svg'], file: 'index', ln: 5, tg: 6, fav: true }, 300),
  { say: 6, pose: 'point' },
  rxSt({ pt: 'f:vite.config.js', hl: ['node_modules', 'package.json', 'package-lock.json', 'vite.config.js', '.gitignore', '.oxlintrc.json', 'README.md'], tg: 7, fav: false }, 300),
  { say: 7, pose: 'smile' },
  rxSt({ noCur: true, hl: [], file: 'app', ln: 0 }, 100)
];
const S8B_END = { tg: 7, ch: 4, file: 'app', ln: 0, hl: [], noCur: true };
// Цепочка запуска: lit — какие звенья горят (стрелка горит, когда горят оба соседа).
function R2Chain({ lit }) {
  const pick = usePick();
  const c = C.s8b.chain;
  return (
    <div className="r2-chain" translate="no">
      {c.flatMap((t, i) => [
        i ? <i key={'a' + i} className={'r2-ch-ar' + (lit[i] && lit[i - 1] ? ' is-on' : '')} aria-hidden="true">{'\u2192'}</i> : null,
        <span key={i} className={'r2-ch' + (lit[i] ? ' is-on' : '') + (i === 3 ? ' is-page' : '')}>{pick(t)}</span>
      ])}
    </div>
  );
}
const s8bCode = (k, ln) => { const f = S8B_FILES[k]; return f ? { name: f.name, path: f.path, lines: f.lines, hl: ln || null } : null; };
function S8bView({ x }) {
  const n = x.ch || 0;
  return (
    <RScene x={x} sel={S8_SEL} cls="r2-duo">
      <RVs x={x} files={{ S: s8bWorld(), root: S8_AT, open: S8B_OPEN, tags: s8bTags(x.tg || 0), hl: x.hl || [] }} code={s8bCode(x.file || 'app', x.ln)} />
      <PaperBrowser title="kodi-run" url="localhost:5173" short cls={'r2-br r2-s8b-br' + (x.fav ? ' is-fav' : '')}>
        <VitePage count={3} x={x} />
      </PaperBrowser>
      <R2Chain lit={[n >= 1, n >= 2, n >= 3, n >= 4]} />
    </RScene>
  );
}

// =============================================================================
// S8c. ЗАДАНИЕ «НАЙДИ ФАЙЛ» — три раунда нажатием в проводнике: App.jsx → main.jsx → index.html; звено цепочки встаёт
// на место, файл открывается в окне кода. Неверное нажатие — что это за файл (своя фраза на файл и папку).
// =============================================================================
const S8C_GOAL = ['src/App.jsx', 'src/main.jsx', 'index.html'];
const S8C_CH = [2, 1, 0];                        // какое звено цепочки встаёт после раунда
const S8C_FILE = [['app', 0], ['main', 6], ['index', 10]];
const s8cWhat = (p) => {
  const w = C.s8c.what;
  if (p === 'index.html') return w.index;
  if (p === 'src/main.jsx') return w.main;
  if (p === 'src/App.jsx') return w.app;
  if (/\.css$/.test(p)) return w.css;
  if (p === 'src') return w.src;
  if (/^src\/assets/.test(p)) return w.assets;
  if (/^public/.test(p)) return w.pub;
  if (/^node_modules/.test(p)) return w.nm;
  if (/^package(-lock)?\.json$/.test(p)) return w.pkg;
  if (p === 'README.md') return w.readme;
  return w.cfg;
};
function S8C({ p }) {
  const pick = usePick();
  const c = C.s8c;
  const log = useLog();
  const [rec, put] = useRec('s8c');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 3 : 0);
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const lad = useKzLadder(!solved);
  const st = useRef({ tries: 0, misses: 0, rm: 0 });
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useGkReady(spoken) && r < 3;
  const canGo = useAdvanceGate(solved || r >= 3, spoken);
  const done = solved || r >= 3;
  const tap = (path) => {
    if (!canTap) return;
    st.current.tries += 1;
    if (path === S8C_GOAL[r]) {
      sfx('ok', true); setMsg(null); setBad(null); st.current.rm = 0; if (lad.clear) lad.clear();
      if (r === 2) {
        setR(3); put({ done: true });
        log({ screenId: 's8c', type: 'find-file', correct: st.current.misses === 0, firstTry: st.current.misses === 0, attempts: st.current.tries, hints: lad.asked.current, depth: lad.lv });
        sayNow(c.ok, 'cheer');
      } else { sayNow(c.rounds[r].right, 'smile'); setR(r + 1); }
      return;
    }
    st.current.misses += 1; st.current.rm += 1;
    sfx('soft', true); setBad(path);
    const m = zwN(s8cWhat(path), st.current.misses);
    setMsg(m); sayNow(m, 'think');
    if (st.current.rm >= 2) lad.bump();
    tm.current.push(setTimeout(() => setBad((b) => (b === path ? null : b)), 900));
  };
  const hints = r < 3 ? c.rounds[r].hints : null;
  useLampClear(lad, () => setMsg(null));
  const now = msg || hintNow(lad, hints);
  const next = hints ? hintAt(Math.min(3, lad.lv + 1), hints) : null;
  const okPaths = S8C_GOAL.slice(0, done ? 3 : r);
  const fl = r > 0 ? S8C_FILE[Math.min(2, r - 1)] : null;
  const lit = [0, 1, 2, 3].map((i) => (i === 3 ? done : S8C_CH.slice(0, done ? 3 : r).indexOf(i) >= 0));
  const ask = done ? c.askDone : c.rounds[r].q;
  return (
    <GkLayout p={p} c={c} speaker={speaker} canGo={canGo} ask={ask} hint={done ? null : now} err={!!msg} help={done ? null : (next || ask)} sceneCls="r2-duo r2-s8c">
      <RVs files={{ S: s8bWorld(), root: S8_AT, open: S8B_OPEN, tap: done ? null : tap, ok: okPaths, bad }} code={fl ? s8bCode(fl[0], fl[1]) : null} empty={pick(c.empty)} />
      <PaperBrowser title="kodi-run" url="localhost:5173" short cls="r2-br r2-s8b-br">
        <VitePage count={0} />
      </PaperBrowser>
      <R2Chain lit={lit} />
    </GkLayout>
  );
}

// =============================================================================
// S9. ПЕРВАЯ ПРАВКА — заголовок h1 в App.jsx: своё название, «Сохранить» (Ctrl + S) — страница обновляется сама.
// =============================================================================
const S9_FROM = 15;
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const [val, setVal] = useState(solved ? rec.title : 'Get started');
  const [title, setTitle] = useState(solved ? rec.title : 'Get started');
  const [ok, setOk] = useState(solved);
  const [hmr, setHmr] = useState(solved ? 1 : 0);
  const T = useRxTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useGkReady(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const inRef = useRef(null);
  useEffect(() => { if (canTap && !ok && inRef.current && window.matchMedia && window.matchMedia('(min-width: 760px)').matches) inRef.current.focus({ preventScroll: true }); }, [canTap]); // eslint-disable-line react-hooks/exhaustive-deps
  const save = () => {
    if (!canTap || ok) return;
    const v = val.trim();
    if (!v) { T.miss(c.no.empty, sayNow); return; }
    if (/[<>{}]/.test(v)) { T.miss(c.no.tags, sayNow); return; }
    if (v === 'Get started') { T.miss(c.no.same, sayNow); return; }
    T.hit(); sfx('ok', true);
    setTitle(v); setHmr((n) => n + 1); setOk(true);
    put({ done: true, title: v }); store.set('r2Title', v);
    log(rxLog(T, 's9', 'first-edit', { answer: v }));
    sayNow(c.ok, 'cheer');
    setTimeout(() => celebrate(), 500);
  };
  useEffect(() => {
    const f = (e) => { if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S' || e.code === 'KeyS')) { e.preventDefault(); save(); } };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  });
  const edit = (n) => (n !== 19 ? null : (
    <>
      <span>{'          '}</span><span className="r2-t-pn">&lt;</span><span className="r2-t-tg">h1</span><span className="r2-t-pn">&gt;</span>
      <input ref={inRef} className="r2-in" value={val} disabled={!canTap || ok} size={Math.max(6, val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label="h1"
        onChange={(e) => setVal(e.target.value.slice(0, 40))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } }} />
      <span className="r2-t-pn">&lt;/</span><span className="r2-t-tg">h1</span><span className="r2-t-pn">&gt;</span>
    </>
  ));
  const tHist = RX_DEV.concat(hmr ? [{ k: 'out', t: '10:42:15 [vite] (client) hmr update /src/App.jsx', c: 'd' }] : []);
  return (
    <GkLayout p={p} c={c} speaker={speaker} canGo={canGo} ask={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!!T.msg} help={ok ? null : (T.next() || c.ask)} sceneCls="r2-duo r2-s9">
      <div className="r2-col">
        <RVs files={{ S: rxWorld({ proj: true, nm: true }), root: S8_AT, open: ['src'], cur: 'src/App.jsx' }}
          code={{ name: 'App.jsx', path: 'src \u203A App.jsx', from: S9_FROM, lines: RX_APP.slice(S9_FROM - 1, 25), edit, dirty: val !== title, hl: 19 }} term={tHist} />
        <div className="r2-save">
          <button type="button" data-v="save" className="kz-btn r2-savebtn" disabled={!canTap || ok} onClick={save}>{pick(UI.save)}</button>
          <span className="r2-kbd"><kbd>Ctrl</kbd> + <kbd>S</kbd></span>
        </div>
      </div>
      <PaperBrowser title="kodi-run" url="localhost:5173" short cls="r2-br r2-s9-br">
        <VitePage title={title} flash={hmr > 0} count={0} />
        {hmr ? <span key={hmr} className="r2-fresh">{pick(c.fresh)}</span> : null}
      </PaperBrowser>
    </GkLayout>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка, плашки, мост к JSX; сайт ученика с его заголовком.
// =============================================================================
function E1View() {
  const store = useStore();
  const t = store.get('r2Title') || 'Kodi Run';
  return (
    <PaperBrowser title="kodi-run" url="localhost:5173" short cls="r2-br r2-e1-br">
      <VitePage title={t} count={0} />
    </PaperBrowser>
  );
}

// =============================================================================
// РЕЕСТР
// =============================================================================
const SCREENS = gkScreens([
  { id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', kind: 'show', init: () => rxWorld(), sceneCls: 'g2-scene', script: S2_SCRIPT,
    view: (term, x, st) => <RScene fit x={st.done && !x.sc ? S2_END : x}><div key={x.sc || 'google'} className={'g2-in is-' + (x.sc || 'google')}><NBody x={st.done && !x.sc ? S2_END : x} /></div></RScene> },
  { id: 's3', code: 'LEVEL-1', kind: 'fill', log: 'node-version', view: (term, f) => <GkInTerm term={term} f={f} cls="r2-term-big" />,
    rounds: [
      { init: () => rxWorld(), sample: 'node -v', goal: (res) => !!(res.r && res.r.ver === 'node'), note: s3Note, why: s3Why('node') },
      { keep: true, sample: 'npm -v', goal: (res) => !!(res.r && res.r.ver === 'npm'), note: s3Note, why: s3Why('npm') }
    ] },
  { id: 's4', code: 'SHOW', kind: 'show', init: () => rxWorld({ cwd: S4_AT }), final: () => gkHist(rxWorld({ cwd: S4_AT }), ['npm install axios']), script: S4_SCRIPT, sceneCls: 'g2-scene r2-s4',
    // Сначала сайт npmjs.com во всю сцену (поиск «axios»), потом терминал и папка проекта.
    view: (term, x, st) => (!x.term && !st.done ? (
      <RScene fit x={x}><div key={x.sc || 'home'} className={'g2-in is-' + (x.sc || 'home')}><NpmBody x={x} /></div></RScene>
    ) : (
      <div className="gk-col r2-col r2-s4-col">
        <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed == null ? '' : term.typed} />
        <NmTree S={term.S} on={!!(x.nm || st.done)} flash={x.nm} />
      </div>
    )) },
  { id: 's5', code: 'SHOW', kind: 'show', init: () => rxWorld(), script: S5_SCRIPT, sceneCls: 'r2-s5',
    view: (term, x, st) => <RClack cl={x.cl || (st.done ? RX_CL_VARIANT : { hist: [] })} cls="r2-term-big" /> },
  { id: 's6', code: 'LEVEL-1', Comp: S6 },
  { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's8', code: 'SHOW', kind: 'show', init: () => rxWorld({ proj: true, nm: true, dev: true, cwd: S8_AT }), script: S8_SCRIPT, sceneCls: 'r2-s8',
    view: (term, x, st) => <S8View term={term} x={st.done && !x.br ? S8_END : x} /> },
  { id: 's8b', code: 'SHOW', kind: 'show', init: () => rxWorld({ proj: true, nm: true }), script: S8B_SCRIPT, sceneCls: 'r2-s8 r2-s8b',
    view: (term, x, st) => <S8bView x={st.done && !x.tg ? S8B_END : x} /> },
  { id: 's8c', code: 'LEVEL-1', Comp: S8C },
  { id: 's9', code: 'LEVEL-2', Comp: S9 },
  { id: 's10', code: 'CHECK', kind: 'tf', log: 'true-false' },
  { id: 'e1', code: 'ACHIEVEMENT', kind: 'final', view: () => <E1View /> }
]);
