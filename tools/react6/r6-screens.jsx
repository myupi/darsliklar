// =============================================================================
// ЭКРАНЫ УРОКА 6 КУРСА REACT «Import и export» (15.12.2026). Решение — docs/resheniya-react/urok-06.md.
// Сцена — VS Code слева (вкладки файлов: App.jsx, components/…), справа проводник VS Code (RxFiles) и Chrome localhost:5173.
// Проект из нескольких файлов разбирает движок курса — rxProject (tools/rxengine): путь import ищется как у Vite 8, нет файла —
// плашка import-analysis, нет нужного export — SyntaxError браузера и белая страница (сверено с живым Vite 15.12.2026).
// В строках кода слова ««export default»» и «from» собраны по частям (EXD, FROM): сборщик урока ищет их в тексте файла.
// =============================================================================
const EXD = 'export def' + 'ault ';
const FROM = ' fr' + 'om ';
const imp = (clause, path) => 'import ' + clause + FROM + "'" + path + "'";
const R6_CSS = ".list { display: flex; flex-wrap: wrap; gap: 8px; align-items: flex-start; font-family: Arial, sans-serif; } .list > header, .list > footer, .list > h1 { flex: 0 0 100%; box-sizing: border-box; } .card { display: inline-block; padding: 8px 14px; border: 2px solid #FA4F28; border-radius: 14px; background: #FFF4EF; text-align: center; } .card img { width: 52px; height: 52px; } .card h2 { margin: 4px 0 2px; font-size: 18px; } header { background: #FA4F28; color: #fff; padding: 6px 14px; border-radius: 10px; } header h1 { margin: 0; font-size: 20px; } h1 { margin: 0; font-size: 24px; } footer { padding: 6px 12px; border-top: 2px dashed #FA4F28; color: #555; } .logo { display: inline-block; background: #1F2433; color: #fff; padding: 4px 10px; border-radius: 8px; font-weight: bold; } .badge { display: inline-block; background: #0FA38E; color: #fff; padding: 2px 10px; border-radius: 999px; font-weight: bold; }";
const ind = (a, n) => a.map((x) => ' '.repeat(n) + x);
const HC_FN = ['function HeroCard() {', '  return (', '    <div className="card">', '      <img src="/kodi.png" alt="Kodi" />', '      <h2>Kodi</h2>', '    </div>', '  )', '}'];
const HC = 'components/HeroCard.jsx';
const hcFile = (exp) => (exp == null ? HC_FN.concat(['']) : HC_FN.concat(['', exp]));
const appOf = (imps, body) => ["import './App.css'"].concat(imps, ['', 'function App() {', '  return (', '    <div className="list">'], ind(body, 6), ['    </div>', '  )', '}', '', EXD + 'App']);
const IMP_HC = imp('HeroCard', './components/HeroCard');
const HC3 = ['<HeroCard />', '<HeroCard />', '<HeroCard />'];
const FT_FN = ['function Footer() {', '  return <footer>Kodi Run 2026</footer>', '}'];
const HD_FN = (pre) => [pre + 'function Header() {', '  return <header><h1>Kodi Run</h1></header>', '}'];
const BASE_FILES = ['App.css', 'App.jsx', 'index.css', 'main.jsx'];
const r6p = (files) => rxProject(files);
const filesOf = (files) => BASE_FILES.concat(Object.keys(files).filter((k) => k !== 'App.jsx'));
const lnOf = (lines, s, from) => lines.findIndex((x, i) => i >= (from || 0) && x.indexOf(s) >= 0) + 1;
const hasCyr = (t) => rxCyr(t);
const compCount = (nd, name) => { let n = 0; const w = (x) => { if (!x || !x.kids) return; if (x.t === 'comp' && x.name === name && !x.called) n++; x.kids.forEach(w); }; w(nd); return n; };
const kindOf = (b) => (b.overlay ? 'ov' : b.rt ? 'white' : 'card');
// Правая колонка: проводник VS Code над окном Chrome.
function R6Side({ files, cur, add, hl, onOpen, b, dev, devTab, onDevTab, flash, cls, empty }) {
  return (
    <div className={'r6-side' + (cls ? ' ' + cls : '')}>
      <RxFiles files={files} cur={cur} add={add} hl={hl} onOpen={onOpen} />
      <RxChrome b={b} empty={empty} css={R6_CSS} dev={dev} devTab={devTab} onDevTab={onDevTab} flash={flash} />
    </div>
  );
}

// =============================================================================
// S1. КРЮЧОК — Коди переносит HeroCard в components/HeroCard.jsx; ученик жмёт «Сохранить» — белая страница, HeroCard is not defined.
// =============================================================================
const S1_BEFORE = { 'App.jsx': appOf([''].concat(HC_FN), HC3) };
const S1_AFTER = { 'App.jsx': appOf([], HC3), [HC]: hcFile(null) };
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [moved, setMoved] = useState(solved);
  const [saved, setSaved] = useState(solved);
  const [cur, setCur] = useState('App.jsx');
  const [speaker, , spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }, { text: c.say[1], pose: 'think' }]);
  useAt(!solved, [[2200, () => { sfx('pop', true); setMoved(true); }]]);
  const canTap = !solved && !saved && moved && spoken;
  const canGo = useAdvanceGate(solved || saved, spoken);
  const save = () => {
    if (!canTap) return;
    setSaved(true); setCur('App.jsx'); put({ done: true }); sfx('soft', true);
    log({ screenId: 's1', type: 'hook-save', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
    sayNow(c.say[2], 'sorry');
  };
  useCtrlS(canTap, save);
  const files = moved ? S1_AFTER : S1_BEFORE;
  const b = useMemo(() => r6p(saved ? S1_AFTER : S1_BEFORE), [saved]);
  const code = files[cur] || files['App.jsx'];
  const tags = code.map((x, i) => (/<HeroCard \/>/.test(x) ? i + 1 : 0)).filter(Boolean);
  const ask = saved ? c.askDone : canTap ? c.ask : c.askWait;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} />
        <div className="kz-scene r3-duo r6-duo">
          <div className="r3-col">
            <RxEditor code={code} tabs={moved ? ['App.jsx', HC] : ['App.jsx']} cur={cur} onTab={moved ? setCur : null} dirty={moved && !saved && cur === 'App.jsx'} hl={saved && cur === 'App.jsx' ? tags : []} bad={saved && cur === 'App.jsx' ? tags[0] : null} cls="r4-tight" />
            <div className="r3-row"><SaveBtn can={canTap} onSave={save} /></div>
          </div>
          <R6Side files={filesOf(files)} cur={cur} add={moved && !saved ? HC : null} onOpen={moved ? setCur : null} b={b} dev devTab="console" flash={saved} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ — в HeroCard.jsx появляется «export default» HeroCard, в App.jsx — import; путь читается по частям; карточки вернулись.
// =============================================================================
function S2({ p }) {
  const pick = usePick();
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [exp, setExp] = useState(solved);
  const [im, setIm] = useState(solved);
  const [saved, setSaved] = useState(solved);
  const [cur, setCur] = useState(solved ? 'App.jsx' : HC);
  const [part, setPart] = useState(solved ? 3 : -1);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('tap', true); setCur('App.jsx'); } },
    { say: [{ text: c.say[1], pose: 'point' }] },
    { act: () => { sfx('ok', true); setSaved(true); setPart(3); } },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  useAt(!solved, [[3000, () => { sfx('pop', true); setExp(true); }]]);
  useAt(!solved && demo.idx === 1, [[1200, () => { sfx('pop', true); setIm(true); }], [4600, () => setPart(0)], [6000, () => setPart(1)], [7400, () => setPart(2)]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const files = { 'App.jsx': appOf(im ? [IMP_HC] : [], HC3), [HC]: hcFile(exp ? EXD + 'HeroCard' : null) };
  const b = useMemo(() => r6p(saved ? files : S1_AFTER), [saved]); // eslint-disable-line react-hooks/exhaustive-deps
  const add = cur === HC ? (exp && !saved ? [10] : []) : im && !saved ? [2] : [];
  const fhl = part === 0 ? 'src' : part === 1 ? 'components' : part === 2 ? HC : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r3-duo r6-duo">
          <div className="r3-col">
            <RxEditor code={files[cur]} tabs={['App.jsx', HC]} cur={cur} onTab={solved || demo.done ? setCur : null} dirty={(exp || im) && !saved} add={add} hl={cur === 'App.jsx' && im ? [2] : cur === HC && exp ? [10] : []} cls="r4-tight" />
            {im && part >= 0 ? (
              <div className="r6-path" translate="no">
                {['./', 'components/', 'HeroCard'].map((t, i) => (
                  <span key={i} className={'r6-pp' + (part === i ? ' is-on' : part > i ? ' is-was' : '')}><code>{t}</code><small>{pick(c.path[i])}</small></span>
                ))}
              </div>
            ) : null}
          </div>
          <R6Side files={filesOf(files)} cur={cur} hl={fhl} b={b} dev devTab="console" flash={saved} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОЛЕ — R1 имя в «export default» (HeroCard.jsx), R2 путь в import (App.jsx). Проверка — rxProject, причины по результату.
// =============================================================================
const s3Files = (r, v) => (r === 0
  ? { 'App.jsx': appOf([IMP_HC], HC3), [HC]: hcFile(v == null ? null : EXD + v) }
  : { 'App.jsx': appOf(v == null ? [] : [imp('HeroCard', v)], HC3), [HC]: hcFile(EXD + 'HeroCard') });
function s3Norm(v0, r) {
  let v = v0.trim().replace(/;\s*$/, '').trim();
  if (r === 0) return v.replace(/^export\s+default\s+/, '').trim();
  const m = /^import\s+\S+\s+from\s+(.*)$/.exec(v);
  if (m) v = m[1].trim();
  return v.replace(/^['"`]+|['"`]+$/g, '');
}
function s3Check(v0, r) {
  const v = s3Norm(v0, r);
  if (!v) return { why: 'empty' };
  if (hasCyr(v)) return { why: 'cyr' };
  const b = r6p(s3Files(r, v));
  if (r === 0) {
    if (/\(/.test(v)) return { why: 'call', b };
    if (v === 'HeroCard' && b.ok && !b.rt) return { why: 'ok', b };
    if (v.toLowerCase() === 'herocard') return { why: 'lower', b };
    return { why: 'noName', b };
  }
  if (!/^\.\.?\//.test(v)) return { why: 'noDot', b };
  if (b.ok && !b.rt) return { why: b.caseOff ? 'case' : 'ok', b };
  if (!/compon/i.test(v)) return { why: 'folder', b };
  return { why: 'other', b };
}
function S3({ p }) {
  const c = C.s3;
  const log = useLog();
  const pick = usePick();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? './components/HeroCard' : '');
  const [shown, setShown] = useState(solved ? './components/HeroCard' : null);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints[r]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const inRef = useRef(null);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => { if (canTap && inRef.current && window.matchMedia && window.matchMedia('(min-width: 760px)').matches) inRef.current.focus({ preventScroll: true }); }, [canTap, r]);
  const check = () => {
    if (!canTap) return;
    const res = s3Check(val, r);
    if (res.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (res.b) setShown(s3Norm(val, r));
    if (res.why !== 'ok') { T.miss(c.no[res.why], sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true); sayNow(c.ok, 'cheer');
    if (r === 0) {
      tm.current = setTimeout(() => { setR(1); setVal(''); setShown(null); setOk(false); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); }, reduceMotion() ? 300 : 2600);
    } else {
      put({ done: true });
      log(logOf(T, 's3', 'gap-import', { answer: val.trim() }));
    }
  };
  const cur = r === 0 ? HC : 'App.jsx';
  const lines = r === 0 ? hcFile(EXD + '¤') : appOf([imp('HeroCard', '¤')], HC3);
  const line = r === 0 ? 10 : 2;
  const b = useMemo(() => r6p(shown == null ? (r === 0 ? s3Files(0, null) : s3Files(1, null)) : s3Files(r, shown)), [shown, r]);
  const tpl = r === 0 ? EXD + '¤' : 'import HeroCard' + FROM + "'¤'";
  const edit = (n) => (n !== line ? null : slotLine(tpl, (
    <input ref={inRef} className={'rx-in' + (T.msg ? ' is-bad' : '')} value={val} disabled={!canTap} size={Math.max(r === 0 ? 9 : 20, val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label="code" data-v="in"
      onChange={(e) => { setVal(e.target.value.slice(0, 50)); if (T.msg) T.setMsg(null); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } }} />
  )));
  const files = s3Files(r, r === 0 ? 'HeroCard' : './components/HeroCard');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <div className="kz-scene r3-duo r6-duo">
          <div className="r3-col">
            <RxEditor code={lines} tabs={['App.jsx', HC]} cur={cur} edit={ok ? null : edit} add={ok ? [line] : []} hl={r === 0 ? [1] : []} cls="r4-tight" />
            <div className="r3-save">
              <button type="button" data-v="check" className="kz-btn r3-savebtn" disabled={!canTap} onClick={check}>{pick(UI.check)}</button>
              <span className="r3-kbd"><kbd>Enter</kbd></span>
              {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no"><RxLine t={r === 0 ? EXD + 'HeroCard' : IMP_HC} /></span> : null}
            </div>
          </div>
          <R6Side files={filesOf(files)} cur={cur} hl={r === 1 && T.lad.lv >= 1 && !ok ? HC : null} b={b} dev devTab="console" flash={shown} key={'r' + r} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: нет «export default»; import Kartochka (работает); путь ./component/HeroCard.
// Верный вариант считает сам движок (kindOf), варианты — маленькие страницы: работает · белая с ошибкой · плашка Vite.
// =============================================================================
const s4Comp = (nm, exp) => ['function ' + nm + '() {', nm === 'Footer' ? '  return <footer>Kodi Run 2026</footer>' : '  return <div className="card"><h2>Kodi</h2></div>', '}'].concat(exp ? ['', EXD + nm] : []);
const s4App = (clause, path, tag) => [imp(clause, path), '', 'function App() {', '  return <div className="list"><' + tag + ' /></div>', '}'];
const S4_R = [
  { a: { f: HC, comp: s4Comp('HeroCard', false), app: s4App('HeroCard', './components/HeroCard', 'HeroCard'), fix: s4Comp('HeroCard', true) },
    t: { f: 'components/Footer.jsx', comp: s4Comp('Footer', false), app: s4App('Footer', './components/Footer', 'Footer'), fix: s4Comp('Footer', true) },
    order: ['card', 'white', 'ov'], torder: ['white', 'ov', 'card'] },
  { a: { f: HC, comp: s4Comp('HeroCard', true), app: s4App('Kartochka', './components/HeroCard', 'Kartochka') },
    t: { f: HC, comp: s4Comp('HeroCard', true), app: s4App('Robot', './components/HeroCard', 'Robot') },
    order: ['white', 'card', 'ov'], torder: ['card', 'ov', 'white'], why: true },
  { a: { f: HC, comp: s4Comp('HeroCard', true), app: s4App('HeroCard', './component/HeroCard', 'HeroCard'), fixApp: s4App('HeroCard', './components/HeroCard', 'HeroCard') },
    t: { f: HC, comp: s4Comp('HeroCard', true), app: s4App('HeroCard', './HeroCard', 'HeroCard'), fixApp: s4App('HeroCard', './components/HeroCard', 'HeroCard') },
    order: ['ov', 'card', 'white'], torder: ['card', 'white', 'ov'] }
];
function R6Mini({ kind, tree }) {
  if (kind === 'ov') return <div className="r5-mini r5-mini-err"><b>[plugin:vite:import-analysis]</b><span>Failed to resolve import</span></div>;
  if (kind === 'white') return <div className="r5-mini r6-mini-white"><span className="r6-mini-con"><RxErrIco />Uncaught Error</span></div>;
  return <div className="r5-mini"><RxPage tree={tree} css={R6_CSS} /></div>;
}
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const log = useLog();
  const [rec, put] = useRec('s4');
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
  const R = S4_R[r];
  const Q = twin ? R.t : R.a;
  const order = twin ? R.torder : R.order;
  const files = { 'App.jsx': Q.app, [Q.f]: Q.comp };
  const real = useMemo(() => r6p(files), [r, twin]); // eslint-disable-line react-hooks/exhaustive-deps
  const okTree = useMemo(() => { const fb = r6p({ 'App.jsx': Q.fixApp || Q.app, [Q.f]: Q.fix || Q.comp }); return fb.tree; }, [r, twin]); // eslint-disable-line react-hooks/exhaustive-deps
  const ri = order.indexOf(kindOf(real));
  const next = () => {
    if (r + 1 >= S4_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i);
    if (!twin) log({ screenId: 's4', type: 'predict-import', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: order[i], round: r + 1 });
    if (ok) {
      sfx('ok', true); sayNow(R.why ? c.why : c.right, 'cheer');
      tm.current.push(setTimeout(next, reduceMotion() ? 300 : R.why ? 5200 : 2400));
    } else {
      miss.current += 1; const m = zwN(R.why ? c.why : c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      tm.current.push(setTimeout(() => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); } }, reduceMotion() ? 400 : R.why ? 5200 : 3800));
    }
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg} />
        <div className="kz-scene r3-pred r6-pred">
          <div className="r6-two">
            <RxEditor code={Q.comp} tabs={[Q.f]} cur={Q.f} cls="r4-tight" />
            <RxEditor code={Q.app} tabs={['App.jsx']} cur="App.jsx" hl={[1]} cls="r4-tight" />
          </div>
          <div className="r3-opts r5-opts">
            {order.map((k, i) => (
              <div key={r + ':' + twin + ':' + i} role="button" data-v={i} tabIndex={!canTap || ans !== null || done ? -1 : 0} aria-disabled={!canTap || ans !== null || done}
                className={'r3-opt r5-opt r6-opt' + (ans === i ? (i === ri ? ' is-ok' : ' is-bad') : '') + (ans !== null && ans !== ri && i === ri ? ' is-right' : '')}
                onClick={() => choose(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(i); } }}>
                <span className="r3-opt-bar"><i /><i /><i /><b>localhost:5173</b></span>
                <R6Mini kind={k} tree={okTree} />
                <span className="r6-opt-t">{pick(c.opt[k])}</span>
              </div>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПОКАЗ «В ФИГУРНЫХ СКОБКАХ» — export function Header, import { Header }; без скобок — SyntaxError, белая страница; обратно.
// =============================================================================
const HD = 'components/Header.jsx';
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [cur, setCur] = useState(solved ? 'App.jsx' : HD);
  const [br, setBr] = useState(true);
  const [also, setAlso] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('tap', true); setCur('App.jsx'); } },
    { say: [{ text: c.say[1], pose: 'point' }] },
    { act: () => { sfx('pop', true); setBr(true); setAlso(true); } },
    { say: [{ text: c.say[2], pose: 'rule' }] },
    { act: () => put({ done: true }) }
  ] });
  useAt(!solved && demo.idx === 1, [[4800, () => { sfx('soft', true); setBr(false); }]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const files = { 'App.jsx': appOf([imp(br ? '{ Header }' : 'Header', './components/Header'), IMP_HC], ['<Header />', '<HeroCard />', '<HeroCard />']), [HD]: HD_FN('export '), [HC]: hcFile(EXD + 'HeroCard') };
  const b = useMemo(() => r6p(files), [br]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r3-duo r6-duo">
          <div className="r3-col">
            <RxEditor code={files[cur] || files['App.jsx']} tabs={['App.jsx', HD, HC]} cur={cur} onTab={solved || demo.done ? setCur : null} hl={cur === HD ? [1] : cur === 'App.jsx' ? [2] : []} bad={cur === 'App.jsx' && !br ? 2 : null} add={cur === 'App.jsx' && also && !solved ? [2] : []} cls="r4-tight" />
            {also ? <div className="r6-also" translate="no">{pick(c.also)}</div> : null}
          </div>
          <R6Side cls="r6-side-row" files={filesOf(files)} cur={cur} onOpen={solved || demo.done ? setCur : null} b={b} dev devTab="console" flash={br} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. СО СКОБКАМИ ИЛИ БЕЗ — четыре файла (HeroCard, Footer — default; Header, Logo — именованный). Страница растёт по ответам.
// =============================================================================
const S6_I = [
  { k: 'HeroCard', def: true, file: hcFile(EXD + 'HeroCard'), exp: EXD + 'HeroCard', tags: ['<HeroCard />', '<HeroCard />'] },
  { k: 'Header', def: false, file: HD_FN('export '), exp: 'export function Header() {', tags: ['<Header />'] },
  { k: 'Footer', def: true, file: FT_FN.concat(['', EXD + 'Footer']), exp: EXD + 'Footer', tags: ['<Footer />'] },
  { k: 'Logo', def: false, file: ['export function Logo() {', '  return <b className="logo">KR</b>', '}'], exp: 'export function Logo() {', tags: ['<Logo />'] }
];
const s6Clause = (it) => (it.def ? it.k : '{ ' + it.k + ' }');
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [got, setGot] = useState(solved ? S6_I.map(() => true) : S6_I.map(() => false));
  const [bad, setBad] = useState(null);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const all = got.every(Boolean);
  const canTap = useCanAnswer(spoken) && !all;
  const canGo = useAdvanceGate(solved || all, spoken);
  const answer = (i, withBr) => {
    if (!canTap || got[i]) return;
    const it = S6_I[i];
    if (withBr === !it.def) {
      T.hit(); setBad(null); sfx('ok', true);
      const g = got.slice(); g[i] = true; setGot(g);
      if (g.every(Boolean)) { sayNow(c.ok, 'cheer'); put({ done: true }); log(logOf(T, 's6', 'sort-braces')); }
      return;
    }
    setBad(i + ':' + withBr); T.miss(it.def ? c.no.def : c.no.named, sayNow);
  };
  const files = { 'App.jsx': appOf(S6_I.filter((x, i) => got[i]).map((x) => imp(s6Clause(x), './components/' + x.k)), [].concat(...[1, 3, 0, 2].filter((i) => got[i]).map((i) => S6_I[i].tags))) };
  S6_I.forEach((x) => { files['components/' + x.k + '.jsx'] = x.file; });
  const b = useMemo(() => r6p(files), [got.join()]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={all ? c.askDone : c.ask} hint={all ? null : T.now()} err={!all && !!T.msg} />
        <div className="kz-scene r3-duo r6-duo">
          <div className="r6-sort" translate="no">
            {S6_I.map((it, i) => (
              <div key={it.k} className={'r6-sc' + (got[i] ? ' is-ok' : '') + (bad && bad.indexOf(i + ':') === 0 ? ' is-bad' : '')}>
                <div className="r6-sc-f"><em className="rx-ext is-jsx" />{'components/' + it.k + '.jsx'}</div>
                <div className="r6-sc-l r6-sc-exp"><RxLine t={it.exp} /></div>
                <div className="r6-sc-l r6-sc-imp">{got[i] ? <RxLine t={imp(s6Clause(it), './components/' + it.k)} /> : <><RxLine t="import " /><span className="r4-slot is-now" /><RxLine t={FROM + "'./components/" + it.k + "'"} /></>}</div>
                {!got[i] ? (
                  <div className="r6-sc-b">
                    <button type="button" data-v={'b' + i + '-1'} className={'r6-btn' + (bad === i + ':true' ? ' is-bad' : '')} disabled={!canTap} onClick={() => answer(i, true)}>{'{ }'} {pick(UI.withBraces)}</button>
                    <button type="button" data-v={'b' + i + '-0'} className={'r6-btn' + (bad === i + ':false' ? ' is-bad' : '')} disabled={!canTap} onClick={() => answer(i, false)}>{pick(UI.noBraces)}</button>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
          <RxChrome b={b} css={R6_CSS} flash={got.filter(Boolean).length} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. НАЙДИ И ПОЧИНИ — R1 нет «export default» в Footer.jsx; R2 путь без «./»; R3 import Header без скобок при именованном экспорте
// (чинится в App.jsx скобками или в Header.jsx — «export default» function). Сначала файл и строка, потом исправление.
// =============================================================================
const FT = 'components/Footer.jsx';
const S7_R = [
  {
    tabs: ['App.jsx', FT], bad: [[FT, 5]], ghost: [FT, 5],
    files: (fx) => ({ 'App.jsx': appOf([IMP_HC, imp('Footer', './components/Footer')], ['<HeroCard />', '<HeroCard />', '<Footer />']), [HC]: hcFile(EXD + 'HeroCard'), [FT]: FT_FN.concat(['', fx && fx.f === FT ? fx.t : '']) }),
    fixes: { [FT]: [{ t: EXD + 'Footer', ok: true }, { t: EXD + 'footer' }, { t: EXD + 'Footer()' }] }
  },
  {
    tabs: ['App.jsx', FT], bad: [['App.jsx', 3]],
    files: (fx) => ({ 'App.jsx': appOf([IMP_HC, fx && fx.f === 'App.jsx' ? fx.t : imp('Footer', 'components/Footer')], ['<HeroCard />', '<HeroCard />', '<Footer />']), [HC]: hcFile(EXD + 'HeroCard'), [FT]: FT_FN.concat(['', EXD + 'Footer']) }),
    fixes: { 'App.jsx': [{ t: imp('Footer', './components/Footer'), ok: true }, { t: imp('Footer', '/components/Footer') }, { t: imp('Footer', './Footer') }] }
  },
  {
    tabs: ['App.jsx', HD], bad: [['App.jsx', 2], [HD, 1]],
    files: (fx) => ({ 'App.jsx': appOf([fx && fx.f === 'App.jsx' ? fx.t : imp('Header', './components/Header'), IMP_HC], ['<Header />', '<HeroCard />', '<HeroCard />']), [HC]: hcFile(EXD + 'HeroCard'), [HD]: fx && fx.f === HD ? [fx.t].concat(HD_FN('').slice(1)) : HD_FN('export ') }),
    fixes: {
      'App.jsx': [{ t: imp('{ Header }', './components/Header'), ok: true }, { t: imp('Header()', './components/Header') }, { t: imp('{ header }', './components/Header') }],
      [HD]: [{ t: EXD + 'function Header() {', ok: true }, { t: 'function Header() {' }, { t: 'export function header() {' }]
    }
  }
];
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [phase, setPhase] = useState(solved ? 'done' : 'line');
  const [cur, setCur] = useState('App.jsx');
  const [pickL, setPickL] = useState(null);
  const [tryF, setTryF] = useState(null);
  const R = S7_R[r];
  const T = useActTask([c.hints[0], c.hints[1], c.last[r]]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || phase === 'done', spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const fixed = phase === 'ok' || phase === 'done';
  const opts = pickL ? R.fixes[pickL[0]] : null;
  const fx = fixed && pickL ? { f: pickL[0], t: opts.find((o) => o.ok).t } : tryF != null && opts ? { f: pickL[0], t: opts[tryF].t } : null;
  const files = R.files(fixed && !pickL ? { f: R.bad[0][0], t: R.fixes[R.bad[0][0]].find((o) => o.ok).t } : fx);
  const b = useMemo(() => r6p(files), [r, phase, tryF, pickL && pickL.join()]); // eslint-disable-line react-hooks/exhaustive-deps
  const onLine = (n) => {
    if (!canTap || phase !== 'line') return;
    sfx('tap', true);
    const hit = R.bad.find(([f, l]) => f === cur && l === n);
    if (hit) { T.hit(); setPickL(hit); setPhase('fix'); return; }
    T.miss(c.no.below, sayNow);
  };
  const onFix = (i) => {
    if (!canTap || phase !== 'fix') return;
    if (!opts[i].ok) { setTryF(i); T.miss(c.no.fix, sayNow); return; }
    T.hit(); sfx('ok', true); setTryF(null); setPhase('ok'); sayNow(c.ok, 'cheer');
    tm.current = setTimeout(() => {
      if (r + 1 >= S7_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's7', 'fix-import')); return; }
      setR(r + 1); setPhase('line'); setPickL(null); setCur('App.jsx'); T.setMsg(null); if (T.lad.clear) T.lad.clear();
      sayNow(c.ask, 'explain');
    }, reduceMotion() ? 300 : 2600);
  };
  const code = files[cur];
  const ghostOn = R.ghost && R.ghost[0] === cur && !fixed && tryF == null;
  const edit = (n) => {
    if (!ghostOn || n !== R.ghost[1]) return null;
    if (phase === 'line') return <button type="button" data-v={'l' + n} className="r6-ghost" disabled={!canTap} onClick={() => onLine(n)}>{pick(c.ghost)}</button>;
    return <span className="r6-ghost is-pick">{pick(c.ghost)}</span>;
  };
  const pickHere = pickL && pickL[0] === cur ? pickL[1] : null;
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !!T.msg} />
        <div className="kz-scene r3-duo r6-duo">
          <div className="r3-col">
            <RxEditor code={code} tabs={R.tabs} cur={cur} onTab={phase === 'line' ? (t) => { sfx('tap', true); setCur(t); } : null} edit={edit} hl={phase === 'fix' && pickHere ? [pickHere] : []} add={phase === 'ok' && pickHere ? [pickHere] : []}
              tap={{ on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: pickHere, onLine }} cls="r4-tight" />
            {phase === 'fix' ? (
              <div className="r3-fixes r5-fixes" translate="no">
                {opts.map((o, i) => (
                  <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}><span className="r5-fixln"><RxLine t={o.t} /></span></button>
                ))}
              </div>
            ) : null}
          </div>
          <RxChrome b={b} css={R6_CSS} dev devTab="console" flash={fixed} key={'r' + r} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. ПОРЯДОК — перенос Footer: файл → функция → «export default» → import. Промах — причина шага, на 4-м промахе шаг встаёт сам.
// =============================================================================
const S8_ORDER = ['file', 'fn', 'exp', 'imp'];
const S8_SHOW = ['exp', 'file', 'imp', 'fn'];
const S8_BODY = ['<HeroCard />', '<HeroCard />', '<Footer />'];
function s8Files(k) {
  const f = { 'App.jsx': k >= 4 ? appOf([IMP_HC, imp('Footer', './components/Footer')], S8_BODY) : k >= 2 ? appOf([IMP_HC], S8_BODY) : appOf([IMP_HC, ''].concat(FT_FN), S8_BODY), [HC]: hcFile(EXD + 'HeroCard') };
  if (k >= 1) f[FT] = k === 1 ? [''] : FT_FN.concat(['', k >= 3 ? EXD + 'Footer' : '']);
  return f;
}
function S8({ p }) {
  const pick = usePick();
  const c = C.s8;
  const log = useLog();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const [k, setK] = useState(solved ? 4 : 0);
  const [bad, setBad] = useState(null);
  const misses = useRef(0);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const done = k >= 4;
  const canTap = useCanAnswer(spoken) && !done;
  const canGo = useAdvanceGate(solved || done, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const step = (nk) => {
    setK(nk); setBad(null); sfx('pop', true);
    if (nk >= 4) { sfx('ok', true); sayNow(c.ok, 'cheer'); put({ done: true }); log(logOf(T, 's8', 'order-move')); }
  };
  const tap = (id) => {
    if (!canTap || S8_ORDER.indexOf(id) < k) return;
    if (id === S8_ORDER[k]) { T.hit(); step(k + 1); return; }
    misses.current += 1;
    setBad(id);
    T.miss(c.no[id === 'imp' ? 'importFirst' : id === 'exp' ? 'exportFirst' : 'fnFirst'], sayNow);
    if (misses.current % 4 === 0) tm.current = setTimeout(() => step(k + 1), reduceMotion() ? 300 : 2600);
  };
  const files = s8Files(k);
  const cur = k >= 1 && k <= 3 ? FT : 'App.jsx';
  const b = useMemo(() => r6p(files), [k]); // eslint-disable-line react-hooks/exhaustive-deps
  const code = files[cur];
  const add = k === 0 ? [] : cur === FT ? (k === 2 ? [1, 2, 3] : k === 3 ? [5] : []) : k === 4 ? [3] : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={done ? c.askDone : c.ask} hint={done ? null : T.now()} err={!done && !!T.msg} />
        <div className="kz-scene r3-duo r6-duo">
          <div className="r3-col">
            <RxEditor code={code} tabs={k >= 1 ? ['App.jsx', FT] : ['App.jsx']} cur={cur} add={add} hl={k === 0 ? [4, 5, 6] : []} cls="r4-tight" />
            <div className="r6-note">{pick(c.note)}</div>
            <div className="r6-steps">
              {S8_SHOW.map((id) => {
                const n = S8_ORDER.indexOf(id);
                const used = n < k;
                return <button key={id} type="button" data-v={'s-' + id} className={'r6-step' + (used ? ' is-used' : '') + (bad === id ? ' is-bad' : '')} disabled={!canTap || used} onClick={() => tap(id)}>{used ? <b>{n + 1}</b> : <b className="is-q" />}<span>{pick(c.steps[id])}</span></button>;
              })}
            </div>
          </div>
          <R6Side files={filesOf(files)} cur={cur} add={k === 1 ? FT : null} b={b} dev devTab="console" flash={k} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЙ ФАЙЛ — компонент ученика из Урока 5 (store.r5Comp, запасной Badge): имя файла, строка export, строка import в App.
// =============================================================================
const S9_DEF = { name: 'Badge', jsx: '<span className="badge">Yangi!</span>' };
const s9Comp = (g, exp) => ['function ' + g.name + '() {', '  return (', '    ' + g.jsx, '  )', '}', '', exp];
const s9App = (g, line) => ["import './App.css'", IMP_HC, line, '', 'function App() {', '  return (', '    <div className="list">', '      <' + g.name + ' />', '      <HeroCard />', '      <' + g.name + ' />', '    </div>', '  )', '}', '', EXD + 'App'];
const s9Files = (g, f) => { const o = { 'App.jsx': s9App(g, f.imp), [HC]: hcFile(EXD + 'HeroCard') }; o['components/' + (f.fname || '_') + '.jsx'] = s9Comp(g, f.exp); return o; };
function s9Check(g, f0) {
  const f = { fname: f0.fname.trim().replace(/\.jsx?$/, ''), exp: f0.exp.trim(), imp: f0.imp.trim() };
  if (!f.fname || !f.exp || !f.imp) return { why: 'empty' };
  if (hasCyr(f.fname + f.exp + f.imp)) return { why: 'cyr' };
  const b = r6p(s9Files(g, f));
  if (f.fname !== g.name) return { why: 'fileName', b };
  if (!/^import\s/.test(f.imp)) return { why: 'syntax', b };
  if (!/^export\s+default\s+\S/.test(f.exp)) return { why: 'noExport', b };
  // Плашка: путь не найден — path; разбор App.jsx (строка import) — syntax; разбор файла компонента (строка export) — noExport.
  if (b.overlay) return { why: b.ovPlug === 'vite:import-analysis' ? 'path' : b.ovFile === '/src/App.jsx' ? 'syntax' : 'noExport', b };
  if (b.rt) {
    const t = b.rt.text;
    if (/export named 'default'/.test(t)) return { why: 'noExport', b };
    if (/does not provide an export named/.test(t)) return { why: 'braces', b };
    if (/Element type is invalid/.test(t)) return { why: 'call', b };
    if (b.rt.mod) return { why: 'lower', b };
    return { why: 'impName', b };
  }
  if (b.caseOff) return { why: 'case', b };
  if (compCount(b.tree, g.name) < 1) return { why: 'impName', b };
  return { why: 'ok', b };
}
const S9_SAY = { braces: () => C.s6.no.def, call: () => C.s3.no.call, lower: () => C.s3.no.lower, case: () => C.s3.no.case };
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const g = store.get('r5Comp') || S9_DEF;
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const empty = { fname: '', exp: '', imp: '' };
  const [f, setF] = useState(solved ? rec.f : empty);
  const [shownF, setShownF] = useState(solved ? rec.f : null);
  const [ok, setOk] = useState(solved);
  const [stamp, setStamp] = useState(0);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const save = () => {
    if (!canTap) return;
    const res = s9Check(g, f);
    if (res.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (res.b) { setShownF(f); setStamp((n) => n + 1); }
    if (res.why !== 'ok') { T.miss(c.no[res.why] || S9_SAY[res.why](), sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true);
    const fg = { fname: f.fname.trim().replace(/\.jsx?$/, ''), exp: f.exp.trim(), imp: f.imp.trim() };
    put({ done: true, f: fg }); store.set('r6Comp', { name: g.name, jsx: g.jsx, f: fg });
    log(logOf(T, 's9', 'own-import', { answer: fg, artifact: { type: 'react-module' } }));
    sayNow(c.ok, 'cheer');
    setTimeout(() => celebrate(), 500);
  };
  useCtrlS(canTap, save);
  const fname = f.fname.trim().replace(/\.jsx?$/, '');
  const compPath = 'components/' + (fname || '___') + '.jsx';
  const b = useMemo(() => (shownF ? r6p(s9Files(g, { fname: shownF.fname.trim().replace(/\.jsx?$/, ''), exp: shownF.exp.trim(), imp: shownF.imp.trim() })) : r6p({ 'App.jsx': s9App(g, ''), [HC]: hcFile(EXD + 'HeroCard') })), [shownF]); // eslint-disable-line react-hooks/exhaustive-deps
  const live = [fname === g.name, new RegExp('^export\\s+default\\s+' + g.name + '\\s*;?$').test(f.exp.trim()), !!fname && f.imp.indexOf('./components/' + fname) >= 0, ok];
  const field = (k, ph, n, w) => (
    <input className={'rx-in' + (T.msg ? ' is-bad' : '')} value={f[k]} disabled={!canTap} placeholder={pick(ph)} size={Math.max(w || pick(ph).length + 1, f[k].length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={k} data-v={'in-' + k}
      onChange={(e) => { const v = e.target.value.slice(0, n); setF((o) => Object.assign({}, o, { [k]: v })); if (T.msg) T.setMsg(null); }}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } }} />
  );
  const appLines = s9App(g, ok ? f.imp.trim() : ' ');
  const compLines = s9Comp(g, ok ? f.exp.trim() : ' ');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <div className="kz-scene r3-duo r6-duo">
          <div className="r3-col">
            <RxEditor code={appLines} tabs={['App.jsx', compPath]} cur="App.jsx" edit={ok ? null : (n) => (n === 3 ? slotLine('¤', field('imp', c.phImp, 60, 30)) : null)} hl={ok ? [] : [8, 10]} add={ok ? [3] : []} cls="r4-tight r4-own" dirty={!ok} />
            <div className="r3-row r5-row">
              <SaveBtn can={canTap} onSave={save} />
              {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no"><RxLine t={EXD + g.name} /><RxLine t={imp(g.name, './components/' + g.name)} /></span> : null}
            </div>
          </div>
          <div className="r3-col r6-s9r">
            <div className="r6-fname" translate="no"><RxLine t="src › components › " />{ok ? <RxLine t={fname} /> : field('fname', c.phFile, 16, 10)}<RxLine t=".jsx" /></div>
            <RxEditor code={compLines} tabs={[compPath]} cur={compPath} edit={ok ? null : (n) => (n === 7 ? slotLine('¤', field('exp', c.phExp, 40, 22)) : null)} add={ok ? [7] : []} cls="r4-tight r6-comp" title={' '} />
            <RxChrome b={b} css={R6_CSS} dev devTab="console" flash={stamp} cls="r6-s9br" />
            <ul className="r3-chk r4-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка, плашки bitta fayl · «export default» · import · { } nomli; страница из файлов ученика; мост к props.
// =============================================================================
const E1_ROLES = [['file', '#FA4F28'], ['def', '#7B5CD6'], ['imp', '#0FA38E'], ['named', '#2563EB']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const own = store.get('r6Comp');
  const g = own || store.get('r5Comp') || S9_DEF;
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x, pose: i === 0 ? 'sorry' : i === c.say.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const files = useMemo(() => {
    const o = { 'App.jsx': appOf([imp('{ Header }', './components/Header'), IMP_HC, imp(g.name, './components/' + g.name)], ['<Header />', '<' + g.name + ' />', '<HeroCard />', '<HeroCard />']), [HC]: hcFile(EXD + 'HeroCard'), [HD]: HD_FN('export ') };
    o['components/' + g.name + '.jsx'] = s9Comp(g, EXD + g.name);
    return o;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const b = useMemo(() => r6p(files), [files]);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r6-end">
          <div className="r6-end-row">
            <RxFiles files={filesOf(files)} cur={'components/' + g.name + '.jsx'} />
            <RxChrome b={b} css={R6_CSS} cls="r3-end-br r4-end-br" />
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
  { id: 's3', code: 'LEVEL-1', Comp: S3 },
  { id: 's4', code: 'PREDICT', Comp: S4 },
  { id: 's5', code: 'SHOW', Comp: S5 },
  { id: 's6', code: 'LEVEL-1', Comp: S6 },
  { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's8', code: 'LEVEL-2', Comp: S8 },
  { id: 's9', code: 'LEVEL-3', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
