// =============================================================================
// УРОК 9 КУРСА REACT «REACT ICONS И NPM» — ЭКРАНЫ (15.12.2026).
// Решение — docs/resheniya-react/urok-09.md (+ urok-09/). Движок — tools/rxengine (с Урока 9 знает пакеты npm: rxAddPkg,
// rxProject(files, entry, { pkgs }), иконки — SVG с size и color). Рисунки иконок — r9-icons.part.jsx (вынуты из react-icons 5.7.0).
// Сверено с живыми Vite 8.4.3 + React 19.3.1 + react-icons 5.7.0 (15.12.2026): ответы npm (E404, Unknown command, added 1 package),
// плашки «Failed to resolve import» и «is not exported under the conditions», SyntaxError «does not provide an export named»,
// size="big" — svg без размера и две ошибки «Expected length» в консоли.
// =============================================================================
const EXD = 'export def' + 'ault ';
const FROM = ' fr' + 'om ';
const SB = 'components/ShopButton.jsx';
const IMP_SB = 'import ShopButton' + FROM + "'./components/ShopButton'";
const PROMPT = '~/Desktop/kodi-run $';
const R9_CSS = ".shop { font-family: Arial, sans-serif; } .shop h1 { margin: 0 0 10px; font-size: 22px; color: #3A2A10; } .shop button { display: inline-flex; align-items: center; gap: 6px; margin: 0 8px 8px 0; padding: 8px 14px; font: 700 15px Arial, sans-serif; border-radius: 10px; border: 2px solid #E0A458; background: #FFF6E5; color: #5A3A10; } .shop button svg { flex: none; }";

// Пакет react-icons учебного проекта: наборы — как входы настоящего пакета 5.7.0; рисунки есть у иконок урока.
const r9Sub = (names) => Object.fromEntries(names.map((n) => [n, R9_ICONS[n]]));
const R9_FA = ['FaStar', 'FaCoins', 'FaRegStar', 'FaStarHalfAlt', 'FaStarHalf', 'FaGrinStars', 'Fa500Px', 'FaAccessibleIcon', 'FaAccusoft', 'FaAd', 'FaAddressBook', 'FaAddressCard', 'FaAdjust', 'FaAirFreshener'];
const R9_SETS = 'ci fa6 io io5 md ti go fi lu wi di ai bs ri fc gr hi hi2 si sl im bi cg vsc tb tfi rx pi lia'.split(' ');
rxAddPkg('react-icons', {
  subs: Object.assign({ fa: r9Sub(R9_FA), gi: r9Sub(['GiBroadsword', 'GiCheckedShield']) }, Object.fromEntries(R9_SETS.map((s) => [s, Object.fromEntries(Object.keys(R9_ICONS).filter((k) => k.indexOf(s + ':') === 0).map((k) => [k.slice(s.length + 1), R9_ICONS[k]]))]))),
  root: ['IconContext', 'IconBase', 'GenIcon', 'DefaultContext', 'IconsManifest']
});
// Звезда из кода Коди в S1 (12 строк SVG): та же картинка, что нарисует браузер.
const S1_STAR = ['0 0 24 24', [['path', { d: 'M12 2 L15.09 8.26 L22 9.27 L17 14.14 L18.18 21.02 L12 17.77 L5.82 21.02 L7 14.14 L2 9.27 L8.91 8.26 Z', fill: 'gold' }]]];
rxAddPkg('__kodi', { subs: { s: { Star: S1_STAR } } });

const ITEMS = ['Qilich', 'Qalqon', 'Sehrli tosh'];
const APP = ["import './App.css'", IMP_SB, '', 'function App() {', '  return (', '    <div className="shop">', "      <h1>Do'kon</h1>"].concat(ITEMS.map((t) => '      <ShopButton text="' + t + '" />'), ['    </div>', '  )', '}', '', EXD + 'App']);
const impI = (name, sub) => 'import { ' + name + ' }' + FROM + '"react-icons/' + sub + '";';
const sbOf = (imps, inner) => [].concat(imps, imps.length ? [''] : [], ['function ShopButton({ text }) {', '  return (', '    <button>' + (inner ? inner + ' ' : '') + '{text}</button>', '  )', '}', '', EXD + 'ShopButton']);
const PKGS = ['react-icons'];
const proj = (sb, pkgs) => rxProject({ 'App.jsx': APP, [SB]: sb }, 'App.jsx', { pkgs: pkgs || PKGS });
const lnOf = (lines, s) => lines.findIndex((x) => x.indexOf(s) >= 0) + 1;
const hasCyr = (t) => rxCyr(t);
// Иконки на странице: [{ name, size }] по дереву сборки.
function iconsOf(b) {
  const out = [];
  const walk = (nd) => {
    if (!nd) return;
    if (nd.icon) { const a = nd.attrs.find((x) => x.name === 'size'); out.push({ name: nd.name, size: a ? (a.value === true ? 'true' : rxAttrVal(a.value)) : '' }); return; }
    (nd.kids || []).forEach(walk);
  };
  if (b && b.ok && !b.rt && b.tree) walk(b.tree);
  return out;
}
// Маленькая иконка вне страницы (сайт, варианты, карточки выбора).
const R9Ico = ({ n, size, color, data }) => {
  const d = data || R9_ICONS[n];
  if (!d) return null;
  return rxIconEl({ icon: d, attrs: [{ name: 'size', value: String(size || '1em') }].concat(color ? [{ name: 'color', value: color }] : []) }, n);
};

// Окно кода слева, Chrome справа.
function R9Duo({ code, ed, b, under, flash, dev, cls, tabs, cur, before }) {
  return (
    <div className={'kz-scene r3-duo r9-duo' + (cls ? ' ' + cls : '')}>
      <div className="r3-col r9-c">
        {before || null}
        <RxEditor code={code} tabs={tabs || ['App.jsx', SB]} cur={cur || SB} cls="r4-tight r9-ed" {...(ed || {})} />
        {under || null}
      </div>
      <RxChrome b={b} css={R9_CSS} dev={dev !== false} devTab="console" flash={flash} cls="r9-br" />
    </div>
  );
}
const CheckRow = ({ can, onCheck, sample, show }) => {
  const pick = usePick();
  return (
    <div className="r3-save">
      <button type="button" data-v="check" className="kz-btn r3-savebtn" disabled={!can} onClick={onCheck}>{pick(UI.check)}</button>
      <span className="r3-kbd"><kbd>Enter</kbd></span>
      {show ? <span className="r5-sample" translate="no"><RxLine t={sample} /></span> : null}
    </div>
  );
};

// ── Терминал VS Code: вкладки терминалов, «+», строки, поле ввода в конце ─────────────────
const DEV_LINES = [
  { p: PROMPT, t: ' npm run dev' }, { t: '' }, { t: '> kodi-run@0.0.0 dev' }, { t: '> vite' }, { t: '' },
  { t: '  VITE v8.4.3  ready in 312 ms', c: 'g' }, { t: '' },
  { t: '  \u279C  Local:   http://localhost:5173/', c: 'link' }, { t: '  \u279C  Network: use --host to expose', c: 'd' }, { t: '  \u279C  press h + enter to show help', c: 'd' }
];
const viteL = (time, msg, path) => ({ vt: true, time, msg, path });
function R9Term({ terms, cur, onTab, onPlus, plusOn, pulse, input, cls }) {
  const body = useRef(null);
  const T0 = terms[cur] || terms[0];
  useEffect(() => { const el = body.current; if (el) el.scrollTop = el.scrollHeight; }, [T0.lines.length, cur, !!input]);
  return (
    <div className={'r9-term' + (cls ? ' ' + cls : '')} translate="no">
      <div className="r9-term-h">
        <span className="r9-term-lab">TERMINAL</span>
        <div className="r9-term-tabs">
          {terms.map((x, i) => (
            <button key={i} type="button" data-v={'term' + i} className={'r9-term-tab' + (i === cur ? ' is-on' : '')} onClick={onTab ? () => onTab(i) : undefined} tabIndex={onTab ? 0 : -1}>
              <svg viewBox="0 0 16 16" className="r9-term-ico" aria-hidden="true"><path d="M2 3l5 5-5 5M8 13h6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>{x.name}
            </button>
          ))}
        </div>
        {onPlus ? <button type="button" data-v="plus" className={'r9-term-plus' + (pulse ? ' is-pulse' : '')} disabled={!plusOn} onClick={onPlus} aria-label="New Terminal"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg></button> : null}
      </div>
      <div className="r9-term-body" ref={body}>
        {T0.lines.map((l, i) => (
          <div key={i} className={'r9-tl' + (l.c ? ' is-' + l.c : '')}>
            {l.vt ? <><span className="r9-dim">{l.time} </span><span className="r9-cy">[vite]</span> <span className="r9-dim">(client)</span> <span className="r9-gr">{l.msg}</span>{l.path ? <span className="r9-dim"> {l.path}</span> : null}</>
              : <>{l.p ? <span className="r9-tp">{l.p}</span> : null}{l.t || '\u00A0'}</>}
          </div>
        ))}
        {input || null}
      </div>
    </div>
  );
}

// =============================================================================
// S1. КРЮЧОК — Коди вставляет в кнопку 12 строк SVG звезды; ученик листает код до конца. Загадка.
// =============================================================================
const S1_SB0 = sbOf([], '');
const S1_SVG = ['      <svg width="16" height="16" viewBox="0 0 24 24">', '        <path', '          fill="gold"', '          d="M12 2', '             L15.09 8.26', '             L22 9.27', '             L17 14.14', '             L18.18 21.02', '             L12 17.77', '             L5.82 21.02', '             L7 14.14 L2 9.27 L8.91 8.26 Z" />', '      </svg>'];
const S1_SB1 = ['function ShopButton({ text }) {', '  return (', '    <button>'].concat(S1_SVG, ['      {text}', '    </button>', '  )', '}', '', EXD + 'ShopButton']);
const S1_B0 = proj(S1_SB0);
const S1_B1 = rxProject({ 'App.jsx': APP, [SB]: sbOf(['import { Star }' + FROM + '"__kodi/s"'], '<Star size={16} />') }, 'App.jsx', { pkgs: ['__kodi'] });
const R9Down = () => <svg viewBox="0 0 24 24" className="r5-down" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [svg, setSvg] = useState(solved);
  const [done, setDone] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'think' }]);
  useAt(!solved, [[2200, () => { sfx('pop', true); setSvg(true); }]]);
  const canTap = !solved && !done && svg && spoken;
  const canGo = useAdvanceGate(solved || done, spoken);
  const box = useRef(null);
  const finish = () => {
    if (done) return;
    setDone(true); put({ done: true }); sfx('soft', true);
    log({ screenId: 's1', type: 'hook-svg', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
    sayNow(c.say[1], 'explain'); say(c.say[2], 'think');
  };
  useEffect(() => {
    if (!canTap || !box.current) return undefined;
    const el = box.current.querySelector('.rx-vs-code');
    if (!el) return undefined;
    const at = () => el.scrollHeight - el.clientHeight - el.scrollTop < 10;
    if (el.scrollHeight - el.clientHeight < 10 || at()) { const t = setTimeout(finish, 900); return () => clearTimeout(t); }
    const h = () => { if (at()) finish(); };
    el.addEventListener('scroll', h, { passive: true });
    return () => el.removeEventListener('scroll', h);
  }, [canTap]); // eslint-disable-line react-hooks/exhaustive-deps
  const code = svg ? S1_SB1 : S1_SB0;
  const ask = done ? c.askDone : canTap ? c.ask : c.askWait;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} />
        <div className="kz-scene r3-duo r9-duo r9-s1">
          <div className={'r5-scroll' + (canTap ? ' is-on' : '')} ref={box}>
            <RxEditor code={code} tabs={['App.jsx', SB]} cur={SB} add={svg && !done && !solved ? S1_SVG.map((x, i) => i + 4) : []} dirty={false} cls="r4-tight r9-ed" />
            {canTap ? <R9Down /> : null}
          </div>
          <RxChrome b={svg ? S1_B1 : S1_B0} css={R9_CSS} flash={svg} cls="r9-br" />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «КАК НА ВИДЕО» — Google → react-icons.github.io: Installation, поиск star, FaStar (имя скопировано), набор Font Awesome 5
// со строкой import. Курсор — tools/mysh, ссылки и кнопки сайта он нажимает сам; кнопки урока — никогда.
// =============================================================================
const RI_SIDE = ['Home', 'Ant Design Icons', 'Bootstrap Icons', 'BoxIcons', 'Circum Icons', 'css.gg', 'Devicons', 'Feather', 'Flat Color Icons', 'Font Awesome 5', 'Font Awesome 6', 'Game Icons', 'Github Octicons', 'Grommet-Icons', 'Heroicons'];
const RI_STARS = [['CiStar', 'ci:CiStar'], ['FaStar', 'FaStar'], ['FaRegStar', 'FaRegStar'], ['FaStarHalfAlt', 'FaStarHalfAlt'], ['FaStarHalf', 'FaStarHalf'], ['FaGrinStars', 'FaGrinStars'], ['FaStar', 'fa6:FaStar', 'fa6'], ['FaRegStar', 'fa6:FaRegStar', 'fa6'], ['IoIosStar', 'io:IoIosStar'], ['IoStar', 'io5:IoStar'], ['MdStar', 'md:MdStar'], ['BsStar', 'bs:BsStar']];
const RI_FA = ['Fa500Px', 'FaAccessibleIcon', 'FaAccusoft', 'FaAd', 'FaAddressBook', 'FaAddressCard', 'FaAdjust', 'FaAirFreshener', 'FaCoins', 'FaGrinStars', 'FaRegStar', 'FaStar'];
const riLabel = (n, q) => {
  const i = q ? n.toLowerCase().indexOf(q) : -1;
  if (i < 0) return n;
  return <>{n.slice(0, i)}<b>{n.slice(i, i + q.length)}</b>{n.slice(i + q.length)}</>;
};
const RiLogo = () => <svg viewBox="0 0 32 32" className="r9-ri-logo" aria-hidden="true"><circle cx="16" cy="16" r="2.6" fill="#E91E63" /><g fill="none" stroke="#E91E63" strokeWidth="1.6"><ellipse cx="16" cy="16" rx="13" ry="5" /><ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(60 16 16)" /><ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(120 16 16)" /></g></svg>;
function RiSite({ pg, q, panel, copied, hl }) {
  const pick = usePick();
  return (
    <div className="r9-ri" translate="no">
      <aside className="r9-ri-side">
        <div className="r9-ri-brand"><RiLogo /><span>react-icons</span></div>
        <div className={'r9-ri-search' + (hl === 'search' ? ' is-hl' : '')} data-ri="search">{q ? <span className="r9-ri-q">{q}<i className="r5-caret" /></span> : <span className="r9-ri-ph">Search Icons</span>}</div>
        <ul className="r9-ri-nav">
          {RI_SIDE.map((n) => <li key={n} data-ri={'nav-' + n} className={(pg === 'home' && n === 'Home') || (pg === 'set' && n === 'Font Awesome 5') ? 'is-on' : ''}>{n}</li>)}
        </ul>
      </aside>
      <main className="r9-ri-main">
        {pg === 'home' ? (
          <div className="r9-ri-page">
            <h1>React Icons</h1>
            <div className="r9-ri-badges"><span>npm v5.7.0</span><span>CI passing</span></div>
            <p>Include popular icons in your React projects easily with react-icons, which utilizes ES6 imports that allows you to include only the icons that your project is using.</p>
            <h2>Installation (for standard modern project)</h2>
            <pre className={'r9-ri-code' + (hl === 'install' ? ' is-hl' : '')} data-ri="install">npm install react-icons --save</pre>
            <h2>Usage</h2>
            <pre className="r9-ri-code"><RxLine t={'import { FaBeer }' + FROM + '"react-icons/fa";'} /></pre>
          </div>
        ) : pg === 'search' ? (
          <div className="r9-ri-page">
            <h2 className="r9-ri-h">Search</h2>
            <div className="r9-ri-sub">Results for: {q}</div>
            <div className="r9-ri-grid">
              {RI_STARS.map(([n, k, set]) => (
                <div key={k} data-ri={'icon-' + k} className={'r9-ri-card' + (panel && k === 'FaStar' ? ' is-on' : '')}>
                  <R9Ico n={k} size={30} />
                  <span><em>{set || k.split(':').length > 1 ? (set || k.split(':')[0]) : n.slice(0, 2).toLowerCase()}</em> {riLabel(n, 'star')}</span>
                </div>
              ))}
            </div>
            {panel ? (
              <div className="r9-ri-panel">
                <div className="r9-ri-ph2">fa/FaStar</div>
                <div className="r9-ri-big"><R9Ico n="FaStar" size={64} /></div>
                <div className="r9-ri-chips">
                  <span>fa</span>
                  <span data-ri="chip" className={copied ? 'is-hl' : ''}>FaStar</span>
                  <span>fa/FaStar</span>
                </div>
                <div className="r9-ri-lab">Code</div>
                <pre className="r9-ri-code is-sm"><RxLine t={impI('FaStar', 'fa')} /></pre>
                <pre className="r9-ri-code is-sm"><RxLine t="<FaStar />" /></pre>
              </div>
            ) : null}
            {copied ? <div className="r9-ri-toast">{pick(C.s2.copied)}: FaStar</div> : null}
          </div>
        ) : (
          <div className="r9-ri-page">
            <h2 className="r9-ri-h">Font Awesome 5</h2>
            <table className="r9-ri-tab"><tbody><tr><td>License</td><td>CC BY 4.0 License</td></tr><tr><td>Project</td><td>https://fontawesome.com/</td></tr></tbody></table>
            <h3>Import</h3>
            <pre className={'r9-ri-code' + (hl === 'import' ? ' is-hl' : '')} data-ri="import"><RxLine t={impI('IconName', 'fa')} /></pre>
            <h3>Icons</h3>
            <div className="r9-ri-grid">
              {RI_FA.map((n) => <div key={n} className="r9-ri-card"><R9Ico n={n} size={30} /><span>{n}</span></div>)}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
function GooglePage({ q, results }) {
  return (
    <div className="r9-goo" translate="no">
      {results ? (
        <div className="r9-goo-res">
          <div className="r9-goo-top"><span className="r9-goo-logo is-sm"><b>G</b><b>o</b><b>o</b><b>g</b><b>l</b><b>e</b></span><span className="r9-goo-box is-sm">{q}</span></div>
          <div className="r9-goo-hit" data-ri="hit">
            <small>react-icons.github.io › react-icons</small>
            <span className="r9-goo-t">React Icons</span>
            <p>Include popular icons in your React projects easily with react-icons...</p>
          </div>
          <div className="r9-goo-hit is-dim">
            <small>www.npmjs.com › package › react-icons</small>
            <span className="r9-goo-t">react-icons - npm</span>
            <p>SVG React icons of popular icon packs using ES6 imports.</p>
          </div>
        </div>
      ) : (
        <div className="r9-goo-home">
          <span className="r9-goo-logo"><b>G</b><b>o</b><b>o</b><b>g</b><b>l</b><b>e</b></span>
          <span className="r9-goo-box" data-ri="gbox">{q ? <>{q}<i className="r5-caret" /></> : ''}</span>
        </div>
      )}
    </div>
  );
}
const S2_URL = { google: ['Google', 'google.com'], results: ['react icons - Google', 'google.com/search?q=react+icons'], home: ['React Icons', 'react-icons.github.io/react-icons'], search: ['React Icons', 'react-icons.github.io/react-icons/search/#q=star'], set: ['Font Awesome 5 - React Icons', 'react-icons.github.io/react-icons/icons/fa'] };
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [pg, setPg] = useState(solved ? 'set' : 'google');
  const [gq, setGq] = useState('');
  const [q, setQ] = useState(solved ? '' : '');
  const [panel, setPanel] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hl, setHl] = useState(solved ? 'import' : null);
  const root = useRef(null);
  const M = useMysh(root);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms));
  const typeIn = (set, text, ms) => { for (let i = 1; i <= text.length; i++) later(i * ms, () => set(text.slice(0, i))); };
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  // Google и главная сайта — под первую реплику (по таймерам от начала экрана).
  useEffect(() => {
    if (solved) return;
    later(500, () => M.go('[data-ri="gbox"]', 0.3, 0.5));
    later(1300, () => { M.click(); typeIn(setGq, 'react icons', 70); });
    later(2500, () => setPg('results'));
    later(2900, () => M.go('[data-ri="hit"] .r9-goo-t', 0.4, 0.5, { hand: true }));
    later(3800, () => { M.click(); setPg('home'); });
    later(4500, () => { M.go('[data-ri="install"]', 0.5, 0.5); setHl('install'); });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const toHome = () => { tm.current.forEach(clearTimeout); tm.current = []; setGq('react icons'); setPg('home'); setHl('install'); };
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { if (pg !== 'home' || hl !== 'install') toHome(); setHl(null); M.go('[data-ri="search"]', 0.4, 0.5); }, wait: 900 },
    { act: () => { M.click(); setHl('search'); typeIn(setQ, 'star', 110); }, wait: 800 },
    { act: () => { setPg('search'); setHl(null); }, wait: 300 },
    { act: () => M.go('[data-ri="icon-FaStar"]', 0.5, 0.45, { hand: true }), wait: 850 },
    { act: () => { M.click(); setPanel(true); }, wait: 700 },
    { act: () => M.go('[data-ri="chip"]', 0.5, 0.5, { hand: true }), wait: 850 },
    { act: () => { M.click(); setCopied(true); sfx('pop', true); }, wait: 400 },
    { say: [{ text: c.say[1], pose: 'point' }] },
    { act: () => { setCopied(false); M.go('[data-ri="nav-Font Awesome 5"]', 0.3, 0.5, { hand: true }); }, wait: 850 },
    { act: () => { M.click(); setPanel(false); setQ(''); setPg('set'); }, wait: 500 },
    { act: () => { M.go('[data-ri="import"]', 0.62, 0.5); setHl('import'); }, wait: 500 },
    { say: [{ text: c.say[2], pose: 'explain' }] },
    { act: () => { M.hide(); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const [title, url] = S2_URL[pg];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r9-s2 ms-root" ref={root}>
          <PaperBrowser title={title} url={url} short cls="rx-br r9-web">
            {pg === 'google' || pg === 'results' ? <GooglePage q={gq} results={pg === 'results'} /> : <RiSite pg={pg} q={q} panel={panel} copied={copied} hl={hl} />}
          </PaperBrowser>
          {M.el}
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ДЕЙСТВИЕ — первый терминал занят (npm run dev), «+» открывает второй; ученик пишет npm install react-icons.
// Ответы npm — как у живого npm 10 (E404, Unknown command, added 1 package).
// =============================================================================
const NPM_I = ['install', 'i', 'in', 'ins', 'inst', 'insta', 'instal', 'isnt', 'isnta', 'isntal', 'isntall', 'add'];
const npmOk = (n) => [{ t: '' }, { t: 'added 1 package, and audited 66 packages in 3s' }, { t: '' }, { t: '12 packages are looking for funding' }, { t: '  run `npm fund` for details', c: 'd' }, { t: '' }, { t: 'found 0 vulnerabilities', c: 'g' }];
const npm404 = (n) => ['npm error code E404', 'npm error 404 Not Found - GET https://registry.npmjs.org/' + n + ' - Not found', 'npm error 404', "npm error 404  '" + n + "@*' is not in this registry.", 'npm error 404', 'npm error 404 Note that you can also install from a', 'npm error 404 tarball, folder, http url, or git url.', 'npm error A complete log of this run can be found in: C:\\Users\\kodi\\AppData\\Local\\npm-cache\\_logs\\2026-12-15T09_32_11_123Z-debug-0.log'].map((t) => ({ t, c: 'r' }));
function s3Run(v0) {
  const v = v0.trim().replace(/\s+/g, ' ');
  if (!v) return { why: 'empty' };
  const w = v.split(' ');
  if (hasCyr(v)) return { why: 'cyr', out: [{ t: 'bash: ' + w[0] + ': command not found' }] };
  if (w[0].toLowerCase() !== 'npm') return { why: 'other', out: [{ t: 'bash: ' + w[0] + ': command not found' }] };
  if (w.length === 1) return { why: 'noInstall', out: [{ t: 'npm <command>' }, { t: '' }, { t: 'Usage:' }, { t: '' }, { t: 'npm install        install all the dependencies in your project' }, { t: 'npm install <foo>  add the <foo> dependency to your project' }, { t: 'npm run <foo>      run the script named <foo>' }] };
  if (NPM_I.indexOf(w[1]) < 0) return { why: 'noInstall', out: [{ t: 'Unknown command: "' + w[1] + '"' }, { t: '' }, { t: 'To see a list of supported npm commands, run:' }, { t: '  npm help' }] };
  const names = w.slice(2).filter((x) => !/^-/.test(x));
  if (!names.length) return { why: 'noName', out: [{ t: '' }, { t: 'up to date, audited 65 packages in 1s' }, { t: '' }, { t: '12 packages are looking for funding' }, { t: '  run `npm fund` for details', c: 'd' }, { t: '' }, { t: 'found 0 vulnerabilities', c: 'g' }] };
  if (names[0] !== 'react-icons') return { why: 'typo', out: npm404(names[0]) };
  return { why: 'ok', out: npmOk() };
}
function S3({ p }) {
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const t2done = [{ p: PROMPT, t: ' npm install react-icons' }].concat(npmOk(), [{ p: PROMPT, t: '' }]);
  const [terms, setTerms] = useState(solved ? [{ name: 'npm run dev', lines: DEV_LINES }, { name: 'bash', lines: t2done }] : [{ name: 'npm run dev', lines: DEV_LINES }]);
  const [cur, setCur] = useState(solved ? 1 : 0);
  const [val, setVal] = useState('');
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const inRef = useRef(null);
  useEffect(() => { if (canTap && inRef.current) inRef.current.focus({ preventScroll: true }); }, [canTap, cur, terms.length]);
  const push = (i, rows) => setTerms((ts) => ts.map((x, k) => (k === i ? Object.assign({}, x, { lines: x.lines.concat(rows) }) : x)));
  const plus = () => {
    if (!canTap) return;
    sfx('tap', true);
    setTerms((ts) => ts.concat([{ name: 'bash', lines: [] }]));
    setCur(terms.length); setVal(''); if (T.msg) T.setMsg(null);
  };
  const enter = () => {
    if (!canTap) return;
    const v = val;
    if (cur === 0) {
      if (!v.trim()) { T.note(c.no.empty, sayNow); return; }
      push(0, [{ t: v }]); setVal('');
      T.miss(c.no.busy, sayNow);
      return;
    }
    const res = s3Run(v);
    if (res.why === 'empty') { push(cur, [{ p: PROMPT, t: '' }]); T.note(c.no.empty, sayNow); return; }
    push(cur, [{ p: PROMPT, t: ' ' + v.trim() }].concat(res.out)); setVal('');
    if (res.why !== 'ok') { T.miss(c.no[res.why], sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true); push(cur, [{ p: PROMPT, t: '' }]);
    put({ done: true }); sayNow(c.ok, 'cheer');
    log(logOf(T, 's3', 'npm-install', { answer: v.trim() }));
  };
  const input = ok ? null : (
    <div className="r9-tl r9-tin">
      {cur > 0 ? <span className="r9-tp">{PROMPT}</span> : null}
      <input ref={inRef} className="r9-term-in" value={val} disabled={!canTap} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label="terminal" data-v="in"
        onChange={(e) => { setVal(e.target.value.slice(0, 60)); if (T.msg) T.setMsg(null); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); enter(); } }} />
    </div>
  );
  const b = useMemo(() => proj(sbOf([], '')), []);
  const ask = ok ? c.askDone : terms.length > 1 ? c.askNew : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R9Duo code={APP} cur="App.jsx" b={b} dev={false} cls="r9-s3"
          under={<R9Term terms={terms} cur={cur} onTab={ok ? null : (i) => { setCur(i); setVal(''); }} onPlus={plus} plusOn={canTap && terms.length < 2} pulse={canTap && terms.length < 2 && T.lad.lv >= 1} input={input} />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОКАЗ «ЧТО ИЗМЕНИЛОСЬ» — в package.json горит строка react-icons; в проводнике node_modules/react-icons; совет «имя — с сайта».
// =============================================================================
const PKG = (withIcons) => ['{', '  "name": "kodi-run",', '  "private": true,', '  "version": "0.0.0",', '  "type": "module",', '  "scripts": {', '    "dev": "vite",', '    "build": "vite build",', '    "lint": "oxlint",', '    "preview": "vite preview"', '  },', '  "dependencies": {', '    "react": "^19.3.1",', '    "react-dom": "^19.3.1"' + (withIcons ? ',' : '')].concat(withIcons ? ['    "react-icons": "^5.7.0"'] : [], ['  }', '}']);
const NM = ['@babel', '@oxc-project', '@rolldown', '@types', '@vitejs', 'oxlint', 'react', 'react-dom', 'react-icons', 'rolldown', 'scheduler', 'vite'];
function R9Explorer({ open, hl }) {
  const row = (n, d, k, extra) => <div key={k || n} className={'r9-ex-row' + (extra || '')} style={{ '--d': d }}>{n}</div>;
  const dir = (n, d, isOpen, extra) => <div key={n} className={'r9-ex-row is-dir' + (isOpen ? ' is-open' : '') + (extra || '')} style={{ '--d': d }}><i className="r9-ex-chev" />{n}</div>;
  return (
    <div className="r9-ex" translate="no">
      <div className="rx-files-h">EXPLORER</div>
      <div className="rx-files-p">KODI-RUN</div>
      {dir('node_modules', 0, open, ' is-gray' + (hl === 'nm' ? ' is-hl' : ''))}
      {open ? NM.map((n) => <div key={n} className={'r9-ex-row is-dir is-gray' + (n === 'react-icons' ? ' is-new' + (hl === 'nm' ? ' is-hl' : '') : '')} style={{ '--d': 1 }}><i className="r9-ex-chev" />{n}</div>) : null}
      {dir('public', 0, false)}
      {dir('src', 0, false)}
      {row('.gitignore', 0)}{row('.oxlintrc.json', 0)}{row('index.html', 0)}{row('package-lock.json', 0)}
      {row('package.json', 0, null, ' is-cur' + (hl === 'pkg' ? ' is-hl' : ''))}
      {row('README.md', 0)}{row('vite.config.js', 0)}
    </div>
  );
}
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 3 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[1200, () => { sfx('pop', true); setSt((x) => Math.max(x, 1)); }]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { setSt(2); sfx('pop', true); }, wait: 700 },
    { say: [{ text: c.say[1], pose: 'point' }] },
    { act: () => { setSt(3); sfx('pop', true); }, wait: 600 },
    { say: [{ text: c.say[2], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const pk = PKG(st >= 1);
  const line = lnOf(pk, 'react-icons');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r9-s4">
          <R9Explorer open={st >= 2} hl={st === 2 ? 'nm' : st === 1 ? 'pkg' : null} />
          <div className="r3-col r9-c">
            <RxEditor code={pk} tabs={['package.json']} cur="package.json" path="package.json" add={st === 1 ? [line] : []} hl={st >= 1 && line ? [line] : []} cls="r4-tight r9-ed r9-json" />
            {st >= 3 ? (
              <div className="r9-tip" translate="no">
                <div className="r9-tip-row is-ok"><span className="r9-tip-lab">{pick(c.site)}</span><code>npm install react-icons</code></div>
                <div className="r9-tip-row is-bad"><span className="r9-tip-lab">{pick(c.guess)}</span><code>npm install react-icns</code><em>{pick(c.stranger)}</em></div>
              </div>
            ) : null}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПОКАЗ «IMPORT И ТЕГ» — пакет есть, звезды нет (разгадка); import наверху + <FaStar /> в кнопке → звезда; size и color → золотая.
// Под кодом — первый терминал: что пишет Vite, когда файл впервые берёт пакет (живой лог: page reload, dependency optimized).
// =============================================================================
const S5_SB = [sbOf([], ''), sbOf([impI('FaStar', 'fa')], ''), sbOf([impI('FaStar', 'fa')], '<FaStar />'), sbOf([impI('FaStar', 'fa')], '<FaStar size={20} color="gold" />')];
const S5_V = [viteL('1:32:43 PM', 'page reload', 'src/components/ShopButton.jsx'), viteL('1:32:44 PM', 'dependency optimized: react-icons/fa'), viteL('1:32:44 PM', 'optimized dependencies changed. reloading')];
function S5({ p }) {
  const c = C.s5;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 3 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { setSt(1); sfx('pop', true); }, wait: 1300 },
    { act: () => { setSt(2); sfx('ok', true); }, wait: 300 },
    { say: [{ text: c.say[1], pose: 'smile' }] },
    { act: () => { setSt(3); sfx('pop', true); }, wait: 500 },
    { say: [{ text: c.say[2], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = S5_SB[st];
  const b = useMemo(() => proj(code), [st]); // eslint-disable-line react-hooks/exhaustive-deps
  const btn = lnOf(code, '<button>');
  const lines = DEV_LINES.slice(5, 8).concat(st >= 1 ? S5_V : []);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R9Duo code={code} b={b} flash={st} cls="r9-s5"
          ed={{ add: solved ? [] : st === 1 ? [1] : st >= 2 ? [btn] : [], hl: st >= 1 ? [1, btn] : [] }}
          under={<R9Term terms={[{ name: 'npm run dev', lines }, { name: 'bash', lines: [] }]} cur={0} cls="r9-term-sm" />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОЛЕ — R1 import { ¤ } … "react-icons/fa"; → FaStar; R2 меч: import { GiBroadsword } … "react-icons/¤"; → gi.
// Успех — по сборке (иконка на странице); причины по порядку решения: R1 empty → case → other; R2 empty → fullPath → case → prefix → other.
// =============================================================================
const S6_R = [
  { name: 'FaStar', sub: 'fa', tpl: (v) => impI(v, 'fa'), slot: 'import { ¤ }' + FROM + '"react-icons/fa";', ans: 'FaStar' },
  { name: 'GiBroadsword', sub: 'gi', tpl: (v) => impI('GiBroadsword', v), slot: 'import { GiBroadsword }' + FROM + '"react-icons/¤";', ans: 'gi' }
];
function s6Check(v0, r) {
  const v = v0.trim().replace(/;\s*$/, '').trim();
  if (!v) return { why: 'empty' };
  if (hasCyr(v)) return { why: 'cyr' };
  const R = S6_R[r];
  if (r === 0 && /[{}]/.test(v)) return { why: 'braces' };
  if (r === 1 && /["']/.test(v)) return { why: 'quotes' };
  const sb = sbOf([R.tpl(v)], '<' + R.name + ' />');
  const b = proj(sb);
  const has = iconsOf(b).length > 0;
  if (has) return { why: 'ok', b, v };
  if (r === 0) {
    if (v.toLowerCase() === R.ans.toLowerCase()) return { why: 'case', b, v };
    return { why: 'other', b, v };
  }
  if (/react-icons|\//.test(v)) return { why: 'fullPath', b, v };
  if (v.toLowerCase() === R.ans) return { why: 'casePath', b, v };
  if (/^fa6?$/i.test(v) || R9_SETS.indexOf(v) >= 0) return { why: 'prefix', b, v };
  return { why: 'other2', b, v };
}
function S6({ p }) {
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? 'gi' : '');
  const [shown, setShown] = useState(solved ? 'gi' : null);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints[r]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const inRef = useRef(null);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => { if (canTap && inRef.current && window.matchMedia && window.matchMedia('(min-width: 760px)').matches) inRef.current.focus({ preventScroll: true }); }, [canTap, r]);
  const R = S6_R[r];
  const check = () => {
    if (!canTap) return;
    const res = s6Check(val, r);
    if (res.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (res.b) setShown(res.v);
    if (res.why !== 'ok') { T.miss(c.no[res.why], sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true); sayNow(c.ok, 'cheer');
    if (r === 0) {
      tm.current = setTimeout(() => { setR(1); setVal(''); setShown(null); setOk(false); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); }, reduceMotion() ? 300 : 2600);
    } else {
      put({ done: true });
      log(logOf(T, 's6', 'gap-icon', { answer: val.trim() }));
    }
  };
  // До ответа: R1 — import без имени (иконки ещё нет), R2 — пути нет.
  const live = shown == null ? sbOf([], '') : sbOf([R.tpl(shown)], '<' + R.name + ' />');
  const b = useMemo(() => proj(live), [shown, r]); // eslint-disable-line react-hooks/exhaustive-deps
  const field = (
    <input ref={inRef} className={'rx-in' + (T.msg ? ' is-bad' : '')} value={val} disabled={!canTap} size={Math.max(r === 0 ? 8 : 4, val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label="code" data-v="in"
      onChange={(e) => { setVal(e.target.value.slice(0, 40)); if (T.msg) T.setMsg(null); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } }} />
  );
  const lines = sbOf([ok ? R.tpl(R.ans) : R.slot], '<' + R.name + ' />');
  const edit = ok ? null : (n) => (n === 1 ? slotLine(R.slot, field) : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R9Duo code={lines} b={b} flash={shown} key={'r' + r} cls="r9-s6"
          ed={{ edit, dirty: !ok, add: ok ? [1] : [], hl: [5] }}
          under={<CheckRow can={canTap} onCheck={check} sample={R.tpl(R.ans)} show={T.lad.lv >= 3 && !ok} />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: import без npm install → плашка Vite; size={40} → большая иконка; <faStar /> → ничего и
// сообщение в консоли. Верный вариант считает движок.
// =============================================================================
const S7_R = [
  { a: { pk: false, sb: sbOf([impI('FaStar', 'fa')], '<FaStar />'), opts: ['ov', { n: 'FaStar' }, 'none'] },
    t: { pk: false, sb: sbOf([impI('GiBroadsword', 'gi')], '<GiBroadsword />'), opts: [{ n: 'GiBroadsword' }, 'white', 'ov'] } },
  { a: { pk: true, sb: sbOf([impI('FaStar', 'fa')], '<FaStar size={40} />'), opts: [{ n: 'FaStar' }, { n: 'FaStar', big: true }, 'white'] },
    t: { pk: true, sb: sbOf([impI('FaCoins', 'fa')], '<FaCoins size={36} />'), opts: [{ n: 'FaCoins', big: true }, 'ov', { n: 'FaCoins' }] } },
  { a: { pk: true, sb: sbOf([impI('FaStar', 'fa')], '<faStar />'), opts: [{ n: 'FaStar' }, 'warn', 'white'] },
    t: { pk: true, sb: sbOf([impI('GiCheckedShield', 'gi')], '<giCheckedShield />'), opts: ['ov', { n: 'GiCheckedShield' }, 'warn'] } }
];
const kindOf = (b) => {
  if (b.overlay) return 'ov';
  if (b.rt) return 'white';
  const ic = iconsOf(b);
  if (ic.length) return { n: ic[0].name, big: !!ic[0].size && ic[0].size !== '1em' };
  return (b.warns || []).length ? 'warn' : 'none';
};
const sameKind = (o, k) => (typeof o === 'string' ? o === k : typeof k === 'object' && o.n === k.n && !!o.big === !!k.big);
function R9Mini({ o }) {
  const pick = usePick();
  if (o === 'ov') return <div className="r5-mini r5-mini-err r9-mini-ov"><b>[plugin:vite:import-analysis]</b><span>Failed to resolve import "react-icons/…"</span></div>;
  if (o === 'white') return <div className="r5-mini r6-mini-white"><span className="r6-mini-con"><RxErrIco />Uncaught SyntaxError</span></div>;
  const btn = (ic) => <span className="r9-mini-btn">{ic}{ITEMS[0]}</span>;
  if (o === 'warn' || o === 'none') return <div className="r5-mini r9-mini">{btn(null)}{o === 'warn' ? <span className="r6-mini-con r9-mini-warn"><RxErrIco />{'<faStar /> is using incorrect casing'}</span> : null}</div>;
  return <div className="r5-mini r9-mini">{btn(<R9Ico n={o.n} size={o.big ? 40 : 15} />)}</div>;
}
const optLabel = (o, opts) => (typeof o === 'string' ? C.s7.opt[o] : o.big ? C.s7.opt.big : opts.some((x) => typeof x === 'object' && x.big) ? C.s7.opt.small : C.s7.opt.shown);
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [twin, setTwin] = useState(false);
  const [ans, setAns] = useState(null);
  const [done, setDone] = useState(solved);
  const [msg, setMsg] = useState(null);
  const miss = useRef(0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.ask, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || done, spoken);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const Q = twin ? S7_R[r].t : S7_R[r].a;
  const real = useMemo(() => proj(Q.sb, Q.pk ? PKGS : []), [r, twin]); // eslint-disable-line react-hooks/exhaustive-deps
  const rk = kindOf(real);
  const ri = Q.opts.findIndex((o) => sameKind(o, rk));
  const next = () => {
    if (r + 1 >= S7_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i);
    if (!twin) log({ screenId: 's7', type: 'predict-icons', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i, round: r + 1 });
    if (ok) { sfx('ok', true); sayNow(c.right, 'cheer'); tm.current.push(setTimeout(next, reduceMotion() ? 300 : 2400)); return; }
    miss.current += 1; const m = zwN(c.no, miss.current);
    sfx('soft', true); setMsg(m); sayNow(m, 'explain');
    tm.current.push(setTimeout(() => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); } }, reduceMotion() ? 400 : 3800));
  };
  const tagLn = lnOf(Q.sb, '<button>');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg} />
        <div className="kz-scene r3-pred r6-pred r9-pred">
          <div className="r9-pred-code">
            <div className={'r9-pkg' + (Q.pk ? ' is-on' : ' is-off')} translate="no"><code>{pick(c.pkg)}</code><span>{pick(Q.pk ? c.yesPkg : c.noPkg)}</span></div>
            <RxEditor code={Q.sb} tabs={[SB]} cur={SB} hl={[1, tagLn]} cls="r4-tight r9-ed" />
          </div>
          <div className="r3-opts r5-opts">
            {Q.opts.map((o, i) => (
              <div key={r + ':' + twin + ':' + i} role="button" data-v={i} tabIndex={!canTap || ans !== null || done ? -1 : 0} aria-disabled={!canTap || ans !== null || done}
                className={'r3-opt r5-opt r6-opt' + (ans === i ? (i === ri ? ' is-ok' : ' is-bad') : '')}
                onClick={() => choose(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(i); } }}>
                <span className="r3-opt-bar"><i /><i /><i /><b>localhost:5173</b></span>
                <R9Mini o={o} />
                <span className="r6-opt-t">{pick(optLabel(o, Q.opts))}</span>
              </div>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — R1 путь "react-icon/fa" (плашка Vite); R2 import FaStar без скобок (белая страница); R3 size="big"
// (иконка без размера и ошибки «Expected length» в консоли). Сначала строка, потом исправление.
// =============================================================================
const S8_R = [
  { sb: (fx) => sbOf([fx || 'import { FaStar }' + FROM + '"react-icon/fa";'], '<FaStar />'), line: 1,
    fixes: [{ t: impI('FaStar', 'fa'), ok: true }, { t: 'import { FaStar }' + FROM + '"react-icon/Fa";' }, { t: 'import { FaStar }' + FROM + '"./react-icon/fa";' }] },
  { sb: (fx) => sbOf([fx || 'import FaStar' + FROM + '"react-icons/fa";'], '<FaStar />'), line: 1,
    fixes: [{ t: 'import { FaStar }' + FROM + '"react-icons";' }, { t: impI('FaStar', 'fa'), ok: true }, { t: 'import FaStar' + FROM + '"react-icons/fa/FaStar";' }] },
  { sb: (fx) => sbOf([impI('FaStar', 'fa')], fx || '<FaStar size="big" />'), line: 5,
    fixes: [{ t: '<FaStar size={big} />' }, { t: '<FaStar size="katta" />' }, { t: '<FaStar size={30} />', ok: true }] }
];
const s8Show = (r, t) => (r === 2 ? '    <button>' + t + ' {text}</button>' : t);
function S8({ p }) {
  const c = C.s8;
  const log = useLog();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [phase, setPhase] = useState(solved ? 'done' : 'line');
  const [tryF, setTryF] = useState(null);
  const R = S8_R[r];
  const T = useActTask([c.hints[0], c.hints[1], c.last[r]]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || phase === 'done', spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const fixed = phase === 'ok' || phase === 'done';
  const okT = R.fixes.find((o) => o.ok).t;
  const fx = fixed ? okT : tryF != null ? R.fixes[tryF].t : null;
  const sb = R.sb(fx);
  const b = useMemo(() => proj(sb), [r, phase, tryF]); // eslint-disable-line react-hooks/exhaustive-deps
  const onLine = (n) => {
    if (!canTap || phase !== 'line') return;
    sfx('tap', true);
    if (n === R.line) { T.hit(); setPhase('fix'); return; }
    T.miss(c.no.below, sayNow);
  };
  const onFix = (i) => {
    if (!canTap || phase !== 'fix') return;
    if (!R.fixes[i].ok) { setTryF(i); T.miss(c.no.fix, sayNow); return; }
    T.hit(); sfx('ok', true); setTryF(null); setPhase('ok'); sayNow(c.ok, 'cheer');
    tm.current = setTimeout(() => {
      if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-icons')); return; }
      setR(r + 1); setPhase('line'); T.setMsg(null); if (T.lad.clear) T.lad.clear();
      sayNow(c.ask, 'explain');
    }, reduceMotion() ? 300 : 2600);
  };
  const tap = { on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: phase === 'fix' ? R.line : null, onLine };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !!T.msg} />
        <R9Duo code={sb} b={b} flash={fixed} key={'r' + r} cls="r9-s8"
          ed={{ tap, add: phase === 'ok' ? [R.line] : [] }}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}><span className="r5-fixln"><RxLine t={s8Show(r, o.t).trim()} /></span></button>
              ))}
            </div>
          ) : null} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЯ ИКОНКА — выбор из четырёх (FaStar, FaCoins, GiBroadsword, GiCheckedShield), строка import и тег с size (и color) в кнопке.
// Чек-лист: путь по приставке · имя в скобках · иконка видна · размер задан. size="40" — успех с пометкой sizeText.
// =============================================================================
const S9_IC = [['FaStar', 'fa', 'gold'], ['FaCoins', 'fa', 'orange'], ['GiBroadsword', 'gi', 'gray'], ['GiCheckedShield', 'gi', 'teal']];
const s9Norm = (x) => ({ imp: x.imp.trim().replace(/\s+/g, ' '), tag: x.tag.trim().replace(/;\s*$/, '').trim() });
const impParse = (s) => {
  const m = /^import\s+(\{\s*([A-Za-z_$][\w$]*)\s*\}|([A-Za-z_$][\w$]*))\s+from\s+["']([^"']*)["'];?$/.exec(s);
  return m ? { braces: !!m[2], name: m[2] || m[3], path: m[4] } : null;
};
function s9Check(f0, chosen) {
  const f = s9Norm(f0);
  if (!f.imp || !f.tag) return { why: 'empty' };
  if (hasCyr(f.imp + f.tag.replace(/"[^"]*"/g, ''))) return { why: 'cyr' };
  const want = S9_IC.find((x) => x[0] === chosen);
  const ip = impParse(f.imp);
  const sb = sbOf([f.imp], f.tag);
  const b = proj(sb);
  const tm = /^<\s*([A-Za-z_$][\w$]*)/.exec(f.tag);
  const tagN = tm ? tm[1] : '';
  const ic = iconsOf(b);
  const out = (why) => ({ why, b, f });
  if (ip && ip.name !== chosen && ip.name.toLowerCase() !== chosen.toLowerCase()) return out('notChosen');
  if (b.overlay) {
    if (b.ovPlug === 'vite:import-analysis') return out('pathTypo');
    if (b.ovPlug === 'builtin:vite-resolve') return out(ip && ip.path.toLowerCase() === 'react-icons/' + want[1] ? 'noSub' : 'noSub');
    return out('syntax');
  }
  if (b.rt) {
    if (/export named 'default'/.test(b.rt.text)) return out('noBraces');
    if (/does not provide an export named/.test(b.rt.text)) {
      if (ip && /^react-icons\/?$/.test(ip.path)) return out('noSub');
      if (ip && ip.name !== chosen) return out(ip.name.toLowerCase() === chosen.toLowerCase() ? 'case' : 'notChosen');
      return out('prefix');
    }
    if (/is not defined/.test(b.rt.text)) return out(tagN && tagN.toLowerCase() === chosen.toLowerCase() ? 'tagName' : 'tagName');
    return out('other');
  }
  if (!ic.length) {
    if (tagN && /^[a-z]/.test(tagN)) return out('lower');
    return out('noTag');
  }
  if (ic[0].name !== chosen) return out('notChosen');
  const sz = ic[0].size;
  if (!sz) return out('noSize');
  if (!RX_LEN.test(sz)) return out('sizeBad');
  if (/size\s*=\s*["']/.test(f.tag)) return { why: 'ok', note: 'sizeText', b, f };
  return { why: 'ok', b, f };
}
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const [chosen, setChosen] = useState(solved ? rec.chosen : null);
  const [f, setF] = useState(solved ? rec.f : { imp: '', tag: '' });
  const [shownF, setShownF] = useState(solved ? rec.f : null);
  const [ok, setOk] = useState(solved);
  const [stamp, setStamp] = useState(0);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const save = () => {
    if (!canTap || !chosen) return;
    const res = s9Check(f, chosen);
    if (res.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (res.b) { setShownF(f); setStamp((n) => n + 1); }
    if (res.why !== 'ok') { T.miss(c.no[res.why], sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true);
    const fg = res.f;
    put({ done: true, f: fg, chosen }); store.set('r9Icon', { f: fg, chosen });
    log(logOf(T, 's9', 'own-icon', { answer: fg, artifact: { type: 'react-icon' } }));
    if (res.note) { sayNow(c.okNote[res.note], 'cheer'); } else sayNow(c.ok, 'cheer');
    setTimeout(() => celebrate(), 500);
  };
  useCtrlS(canTap && !!chosen, save);
  const b = useMemo(() => {
    if (!shownF) return proj(sbOf([], ''));
    const g = s9Norm(shownF);
    return proj(sbOf([g.imp], g.tag));
  }, [shownF]); // eslint-disable-line react-hooks/exhaustive-deps
  const g = s9Norm(f);
  const ip = impParse(g.imp);
  const want = chosen ? S9_IC.find((x) => x[0] === chosen) : null;
  const live = [!!(ip && want && ip.path === 'react-icons/' + want[1]), !!(ip && ip.braces), !!(shownF && iconsOf(b).length), /\bsize\s*=\s*(\{\s*\d+\s*\}|["']\d+["'])/.test(g.tag)];
  const field = (k, ph, w) => (
    <input className={'rx-in' + (T.msg ? ' is-bad' : '')} value={f[k]} disabled={!canTap || !chosen} placeholder={pick(ph)} size={Math.max(w, f[k].length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={k} data-v={'in-' + k}
      onChange={(e) => { const v = e.target.value.slice(0, 90); setF((o) => Object.assign({}, o, { [k]: v })); if (T.msg) T.setMsg(null); }}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } }} />
  );
  const lines = ok ? sbOf([g.imp], g.tag) : sbOf(['¤'], '¤');
  const edit = ok ? null : (n) => (n === 1 ? slotLine('¤', field('imp', c.phImp, 30)) : n === 5 ? slotLine('    <button>¤ {text}</button>', field('tag', c.phTag, 24)) : null);
  const sample = want ? [impI(want[0], want[1]), '<' + want[0] + ' size={30} color="' + want[2] + '" />'] : [];
  const pickIc = (n) => { if (!canTap) return; sfx('tap', true); setChosen(n); if (T.msg) T.setMsg(null); };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : chosen ? c.ask : c.askPick} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R9Duo code={lines} b={b} flash={stamp} cls="r9-s9"
          ed={{ edit, add: ok ? [1, 5] : [], dirty: !ok, cls: 'r4-tight r9-ed r4-own' }}
          before={(
            <div className="r9-pick" translate="no">
              {S9_IC.map(([n, , col]) => (
                <button key={n} type="button" data-v={'ic-' + n} className={'r9-pick-c' + (chosen === n ? ' is-on' : '')} disabled={!canTap && chosen !== n} onClick={() => pickIc(n)}>
                  <R9Ico n={n} size={26} color={col} /><span>{n}</span>
                </button>
              ))}
            </div>
          )}
          under={(
            <>
              <div className="r3-row r5-row">
                <SaveBtn can={canTap && !!chosen} onSave={save} />
                {T.lad.lv >= 3 && !ok && want ? <span className="r5-sample" translate="no"><RxLine t={sample[0]} /><RxLine t={sample[1]} /></span> : null}
              </div>
              <ul className="r3-chk r4-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
            </>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки npm install · package.json · import { Ikonka } · size / color; страница с кнопкой ученика.
// =============================================================================
const E1_ROLES = [['npm', '#FA4F28'], ['pkg', '#7B5CD6'], ['imp', '#0FA38E'], ['props', '#B45309']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const mine = store.get('r9Icon') || { f: { imp: impI('FaStar', 'fa'), tag: '<FaStar size={20} color="gold" />' }, chosen: 'FaStar' };
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x, pose: i === 0 ? 'sorry' : i === c.say.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const code = sbOf([mine.f.imp], mine.f.tag);
  const b = useMemo(() => proj(code), []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r9-end">
          <div className="r9-end-row">
            <RxEditor code={code} tabs={[SB]} cur={SB} hl={[1, 5]} cls="r4-tight r9-ed" />
            <RxChrome b={b} css={R9_CSS} cls="r3-end-br r9-br" />
          </div>
          <div className="kz-roles r3-roles">
            {E1_ROLES.map(([k, col]) => <span key={k} className="kz-role" style={{ '--rc': col }} translate="no"><i aria-hidden="true" />{pick(c.roles[k])}</span>)}
          </div>
          <div className="kz-next"><Icon name="doc" size={18} /><span>{pick(UI.nextLesson)}: <b>{pick(UI.next)}</b></span></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// РЕЕСТР
// =============================================================================
const SCREENS = [
  { id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 },
  { id: 's3', code: 'ACTION', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: S4 },
  { id: 's5', code: 'SHOW', Comp: S5 },
  { id: 's6', code: 'LEVEL-1', Comp: S6 },
  { id: 's7', code: 'PREDICT', Comp: S7 },
  { id: 's8', code: 'LEVEL-2', Comp: S8 },
  { id: 's9', code: 'LEVEL-3', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
