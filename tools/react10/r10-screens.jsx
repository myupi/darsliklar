// =============================================================================
// УРОК 10 КУРСА REACT «CSS В REACT» — ЭКРАНЫ (15.12.2026).
// Решение — docs/resheniya-react/urok-10.md (+ urok-10/). Движок — tools/rxengine (с Урока 10 знает CSS-файлы: import "./X.css"
// подключает стили ко всей странице, b.css / b.cssFiles; style — объект, имена camelCase, число — пиксели; строка — белая страница).
// Сверено с живыми Vite 8.4.3 + React 19.3.1 (15.12.2026): «The `style` prop expects a mapping…», Oxc «Expected `,` or `}` but found
// `-`», «Invalid characters after number», «Expected `}` but found `:`», «Unsupported style property background-color. Did you mean
// backgroundColor?», import "./ShopButton" без .css — стиля нет и ошибки нет, import s fr…m «./X.css» — SyntaxError браузера.
// =============================================================================
const EXD = 'export def' + 'ault ';
const FROM = ' fr' + 'om ';
const SB = 'components/ShopButton.jsx';
const SBC = 'components/ShopButton.css';
const HC = 'components/HeroCard.jsx';
const HCC = 'components/HeroCard.css';
const MB = 'components/MyButton.jsx';
const MBC = 'components/MyButton.css';
const BASE_FILES = ['App.css', 'App.jsx', 'index.css', 'main.jsx'];
const R10_CSS = '.shop, .heroes { font-family: Arial, sans-serif; } .shop h1 { margin: 0 0 10px; font-size: 22px; color: #3A2A10; } .shop button { margin: 0 8px 8px 0; padding: 8px 14px; font-family: Arial, sans-serif; font-weight: 700; font-size: 15px; } .heroes { display: flex; flex-wrap: wrap; gap: 12px; } .heroes .card { box-sizing: border-box; } .heroes .card h2 { margin: 0 0 8px; font-size: 18px; color: #3A2A10; } .heroes .bar { transition: width .7s ease, background-color .6s; } .heroes .card p { margin: 6px 0 0; font-size: 13px; color: #6B5A3A; }';
const ITEMS = ['Qilich', 'Qalqon', 'Sehrli tosh'];
const APP = ["import './App.css'", 'import ShopButton' + FROM + "'./components/ShopButton'", '', 'function App() {', '  return (', '    <div className="shop">', "      <h1>Do'kon</h1>"].concat(ITEMS.map((t) => '      <ShopButton text="' + t + '" />'), ['    </div>', '  )', '}', '', EXD + 'App']);
const BTN = (a) => '<button' + (a ? ' ' + a : '') + '>{text}</button>';
const sbOf = (imps, btn) => [].concat(imps, imps.length ? [''] : [], ['function ShopButton({ text }) {', '  return ('], Array.isArray(btn) ? btn : ['    ' + btn], ['  )', '}', '', EXD + 'ShopButton']);
const IMP_CSS = 'import "./ShopButton.css";';
const SBCSS = ['.shop-btn {', '  background: gold;', '  border-radius: 8px;', '}'];
const proj = (sb, extra) => rxProject(Object.assign({ 'App.jsx': APP, [SB]: sb, [SBC]: SBCSS }, extra || {}), 'App.jsx');
const lnOf = (lines, s) => lines.findIndex((x) => x.indexOf(s) >= 0) + 1;
const hasCyr = (t) => rxCyr(t);
const unq = (v) => v.trim().replace(/;\s*$/, '').trim().replace(/^(["'`])(.*)\1$/, '$2').trim();
// Герои с полоской силы (S6, S7).
const HEROES = [['Kodi', 90], ['Bulut', 60]];
const HEROES_H = [['Lola', 45], ['Zap', 75]];
const happOf = (heroes) => ["import './App.css'", 'import HeroCard' + FROM + "'./components/HeroCard'", '', 'function App() {', '  return (', '    <div className="heroes">'].concat(heroes.map(([n, pw]) => '      <HeroCard name="' + n + '" power={' + pw + '} />'), ['    </div>', '  )', '}', '', EXD + 'App']);
const hcOf = (st) => ['import "./HeroCard.css";', '', 'function HeroCard({ name, power }) {', '  return (', '    <div className="card">', '      <h2>{name}</h2>', '      <div', '        className="bar"', '        ' + st, '      />', '      <p>Kuch: {power}</p>', '    </div>', '  )', '}', '', EXD + 'HeroCard'];
const HC_ST = 'style={{ width: power + "%" }}';
const HCCSS = ['.card {', '  width: 200px;', '  padding: 10px;', '  border-radius: 12px;', '  background: #FFF6E5;', '}', '.bar {', '  height: 14px;', '  border-radius: 7px;', '  background: tomato;', '}'];
const hproj = (st, heroes) => rxProject({ 'App.jsx': happOf(heroes || HEROES), [HC]: hcOf(st), [HCC]: HCCSS }, 'App.jsx');
// Полоски на странице: [{ width, bg }] — что React поставил в style.
function barsOf(b) {
  const out = [];
  const walk = (nd) => {
    if (!nd) return;
    if (nd.t === 'el' && nd.attrs.some((a) => (a.name === 'className' || a.name === 'class') && a.value === 'bar')) {
      const a = rxStyleAttr(nd);
      const o = {};
      if (a && a.value && typeof a.value === 'object') rxStylePairs(a.value.val).forEach(([k, v]) => { o[rxCamel(k)] = v; });
      out.push(o);
    }
    (nd.kids || []).forEach(walk);
  };
  if (b && b.ok && !b.rt && b.tree) walk(b.tree);
  return out;
}
// style первой кнопки страницы: { color, backgroundColor, fontSize } (что React поставил).
function btnStyle(b) {
  let hit = null;
  const walk = (nd) => {
    if (hit || !nd) return;
    if (nd.t === 'el' && nd.tag === 'button') { const a = rxStyleAttr(nd); hit = {}; if (a && a.value && typeof a.value === 'object') rxStylePairs(a.value.val).forEach(([k, v]) => { hit[rxCamel(k)] = v; }); return; }
    (nd.kids || []).forEach(walk);
  };
  if (b && b.ok && !b.rt && b.tree) walk(b.tree);
  return hit;
}
// Рамка редактора с полем вместо «¤» (одно или два поля в строке); css — подсветка CSS.
function slotN(tpl, inputs, css) {
  const parts = tpl.split('¤');
  return <>{parts.map((s, i) => <React.Fragment key={i}><RxLine t={s} css={css} />{i < parts.length - 1 ? inputs[i] : null}</React.Fragment>)}</>;
}
const okColor = (v) => {
  if (!v || /[{};]/.test(v)) return false;
  if (typeof CSS !== 'undefined' && CSS.supports) return CSS.supports('background-color', v);
  return /^(#[0-9a-f]{3,8}|[a-z]+|rgba?\([^)]*\))$/i.test(v);
};

// Окно кода слева, Chrome справа.
function R10Duo({ code, ed, b, under, flash, dev, cls, tabs, cur, before, css, devTab }) {
  return (
    <div className={'kz-scene r3-duo r10-duo' + (cls ? ' ' + cls : '')}>
      <div className="r3-col r10-c">
        {before || null}
        <RxEditor code={code} tabs={tabs || ['App.jsx', SB]} cur={cur || SB} cls="r4-tight r10-ed" {...(ed || {})} />
        {under || null}
      </div>
      <RxChrome b={b} css={css || R10_CSS} dev={dev !== false} devTab={devTab || 'console'} flash={flash} cls="r10-br" />
    </div>
  );
}
// Маленькое окно CSS-файла над кодом.
const R10Css = ({ code, path, hl, add, edit, cls }) => <RxEditor code={code} tabs={[path]} cur={path} hl={hl} add={add} edit={edit} cls={'r4-tight r10-css' + (cls ? ' ' + cls : '')} />;
const CheckRow = ({ can, onCheck, sample, show }) => {
  const pick = usePick();
  return (
    <div className="r3-save">
      <button type="button" data-v="check" className="kz-btn r3-savebtn" disabled={!can} onClick={onCheck}>{pick(UI.check)}</button>
      <span className="r3-kbd"><kbd>Enter</kbd></span>
      {show ? <span className="r5-sample" translate="no">{[].concat(sample).map((t, i) => <RxLine key={i} t={t} />)}</span> : null}
    </div>
  );
};

// =============================================================================
// S1. КРЮЧОК — серые кнопки лавки; Коди пишет <button style="background: gold"> как в HTML; ученик жмёт «Сохранить» — белая страница
// и в консоли «The `style` prop expects a mapping…». Загадка: style в React пишется как в HTML?
// =============================================================================
const S1_SB0 = sbOf([], BTN(''));
const S1_SB1 = sbOf([], BTN('style="background: gold"'));
const S1_B0 = proj(S1_SB0);
const S1_B1 = proj(S1_SB1);
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 1 : 0);
  const [saved, setSaved] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'think' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setSt(1); }, wait: 500 },
    { say: [{ text: c.say[1], pose: 'explain' }] }
  ] });
  const canTap = !solved && !saved && st === 1 && demo.done;
  const canGo = useAdvanceGate(solved || saved, spoken);
  const save = () => {
    if (!canTap) return;
    setSaved(true); put({ done: true }); sfx('soft', true);
    log({ screenId: 's1', type: 'hook-save', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
    sayNow(c.say[2], 'sorry');
  };
  useCtrlS(canTap, save);
  const code = st ? S1_SB1 : S1_SB0;
  const ask = saved ? c.askDone : canTap ? c.ask : c.askWait;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} />
        <R10Duo code={code} b={saved ? S1_B1 : S1_B0} flash={saved} cls="r10-s1"
          ed={{ dirty: st === 1 && !saved, add: st === 1 && !saved ? [3] : [], hl: saved ? [3] : [] }}
          under={<div className="r3-row"><SaveBtn can={canTap} onSave={save} /></div>} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «CSS-ФАЙЛ» — в папке появляется ShopButton.css с правилом .shop-btn; сверху ShopButton.jsx — import "./ShopButton.css";,
// у кнопки className="shop-btn" — кнопки золотые; App.css в шаблоне подключён так же.
// =============================================================================
const S2_SB = [sbOf([], BTN('')), sbOf([], BTN('')), sbOf([IMP_CSS], BTN('')), sbOf([IMP_CSS], BTN('className="shop-btn"')), sbOf([IMP_CSS], BTN('className="shop-btn"'))];
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 4 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[2400, () => { sfx('pop', true); setSt(1); }]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setSt(2); }, wait: 1500 },
    { act: () => { sfx('ok', true); setSt(3); }, wait: 400 },
    { say: [{ text: c.say[1], pose: 'smile' }] },
    { act: () => { sfx('pop', true); setSt(4); }, wait: 700 },
    { say: [{ text: c.say[2], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const files = st >= 1 ? { 'App.jsx': APP, [SB]: S2_SB[st], [SBC]: SBCSS } : { 'App.jsx': APP, [SB]: S2_SB[st] };
  const b = useMemo(() => rxProject(files, 'App.jsx'), [st]); // eslint-disable-line react-hooks/exhaustive-deps
  const cur = st === 1 ? SBC : st === 4 ? 'App.jsx' : SB;
  const code = cur === SBC ? SBCSS : cur === 'App.jsx' ? APP : S2_SB[st];
  const tabs = st >= 1 ? ['App.jsx', SB, SBC] : ['App.jsx', SB];
  const ed = cur === SBC ? { add: [1, 2, 3, 4] } : cur === 'App.jsx' ? { hl: [1] } : { add: st === 2 ? [1] : st === 3 ? [5] : [], hl: st === 3 ? [1, 5] : [] };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r3-duo r10-duo r10-s2">
          <RxEditor code={code} tabs={tabs} cur={cur} cls="r4-tight r10-ed" {...ed} />
          <div className="r6-side">
            <RxFiles files={BASE_FILES.concat(st >= 1 ? [SB, SBC] : [SB])} cur={cur} add={st === 1 ? SBC : null} hl={st >= 1 && st < 4 ? SBC : null} />
            <RxChrome b={b} css={R10_CSS} dev={false} flash={st} cls="r10-br" />
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОЛЕ — R1 import "¤"; → ./ShopButton.css (className уже есть); R2 className="¤" → shop-btn. Успех — по сборке: стиль файла
// подключён (b.cssFiles) / у кнопки есть class shop-btn. Причины по решению: noDot, noExt, withName; dot, typo.
// =============================================================================
const S3_R = [
  { slot: 'import "¤";', line: 1, sb: (v) => sbOf(['import "' + v + '";'], BTN('className="shop-btn"')), ans: './ShopButton.css', w: 16 },
  { slot: '    <button className="¤">{text}</button>', line: 5, sb: (v) => sbOf([IMP_CSS], BTN('className="' + v + '"')), ans: 'shop-btn', w: 10 }
];
function s3Check(v0, r) {
  const raw = v0.trim();
  if (!raw) return { why: 'empty' };
  if (hasCyr(raw)) return { why: 'cyr' };
  if (r === 0) {
    if (/\bfrom\b|^import\b/.test(raw) || /^[A-Za-z_$][\w$]*\s+["']/.test(raw)) return { why: 'withName' };
    const v = unq(raw);
    const b = proj(S3_R[0].sb(v));
    const out = (why) => ({ why, b, v });
    if (b.overlay) return out(/^\.?\/?shopbutton\.css$/i.test(v.replace(/^\.\//, '')) && !/^\.\//.test(v) ? 'noDot' : /^\//.test(v) ? 'noDot' : 'typo2');
    const has = (b.cssFiles || []).indexOf(SBC) >= 0;
    if (!has) return out(/^\.\/shopbutton$/i.test(v) ? 'noExt' : (b.cssFiles || []).length ? 'other' : 'noExt');
    if (b.caseOff) return out('caseCss');
    return out('ok');
  }
  const v = unq(raw);
  const b = proj(S3_R[1].sb(v));
  const out = (why) => ({ why, b, v });
  const cls = v.split(/\s+/);
  if (cls.indexOf('shop-btn') >= 0) return out('ok');
  if (cls.some((x) => x.replace(/^\./, '') === 'shop-btn')) return out('dot');
  return out('typo');
}
function S3({ p }) {
  const pick = usePick();
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? 'shop-btn' : '');
  const [shown, setShown] = useState(solved ? 'shop-btn' : null);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints[r]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const inRef = useRef(null);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => { if (canTap && inRef.current && window.matchMedia && window.matchMedia('(min-width: 760px)').matches) inRef.current.focus({ preventScroll: true }); }, [canTap, r]);
  const R = S3_R[r];
  const check = () => {
    if (!canTap) return;
    const res = s3Check(val, r);
    if (res.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (res.b) setShown(res.v);
    if (res.why !== 'ok') { T.miss(c.no[res.why], sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true); sayNow(c.ok, 'cheer');
    if (r === 0) {
      tm.current = setTimeout(() => { setR(1); setVal(''); setShown(null); setOk(false); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); }, reduceMotion() ? 300 : 2600);
    } else {
      put({ done: true });
      log(logOf(T, 's3', 'gap-css', { answer: val.trim() }));
    }
  };
  // До ответа: R1 — файл не подключён, R2 — class пустой.
  const live = shown == null ? (r === 0 ? sbOf([], BTN('className="shop-btn"')) : sbOf([IMP_CSS], BTN('className=""'))) : R.sb(shown);
  const b = useMemo(() => proj(live), [shown, r]); // eslint-disable-line react-hooks/exhaustive-deps
  const field = (
    <input ref={inRef} className={'rx-in' + (T.msg ? ' is-bad' : '')} value={val} disabled={!canTap} placeholder={r === 0 ? pick(c.ph) : ''} size={Math.max(R.w, val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label="code" data-v="in"
      onChange={(e) => { setVal(e.target.value.slice(0, 50)); if (T.msg) T.setMsg(null); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } }} />
  );
  const lines = ok ? R.sb(R.ans) : r === 0 ? sbOf([R.slot], BTN('className="shop-btn"')) : sbOf([IMP_CSS], BTN('className="¤"'));
  const edit = ok ? null : (n) => (n === R.line ? slotLine(R.slot, field) : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R10Duo code={lines} b={b} flash={shown} key={'r' + r} cls="r10-s3"
          before={<R10Css code={SBCSS} path={SBC} hl={r === 1 ? [1] : []} />}
          ed={{ edit, dirty: !ok, add: ok ? [R.line] : [], tabs: [SB] }}
          under={<CheckRow can={canTap} onCheck={check} sample={r === 0 ? IMP_CSS : 'className="shop-btn"'} show={T.lad.lv >= 3 && !ok} />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОКАЗ «STYLE-ОБЪЕКТ» — сломанный style строкой из S1 становится style={{ backgroundColor: "gold" }}: внешние скобки — JavaScript
// в JSX, внутренние — объект (подсвечены). background-color → backgroundColor, fontSize: 20 — пиксели. Разгадка.
// =============================================================================
const S4_BTN = (inner) => ['    <button ' + inner + '>', '      {text}', '    </button>'];
const S4_SB = [sbOf([], S4_BTN('style="background: gold"')), sbOf([], S4_BTN('style={{ backgroundColor: "gold" }}')), sbOf([], S4_BTN('style={{ backgroundColor: "gold", fontSize: 20 }}'))];
// Строка style с цветными скобками: внешняя пара — «JavaScript в JSX», внутренняя — «объект».
function BraceLine({ t, on }) {
  const i = t.indexOf('={{'), j = t.lastIndexOf('}}');
  if (!on || i < 0 || j < 0) return <RxLine t={t} />;
  return <><RxLine t={t.slice(0, i + 1)} /><b className="r10-b1">{'{'}</b><b className="r10-b2">{'{'}</b><RxLine t={t.slice(i + 3, j)} /><b className="r10-b2">{'}'}</b><b className="r10-b1">{'}'}</b><RxLine t={t.slice(j + 2)} /></>;
}
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 2 : 0);
  const [marks, setMarks] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[1600, () => { sfx('ok', true); setSt(1); }], [4200, () => { sfx('pop', true); setMarks(true); }]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setSt(2); }, wait: 900 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = S4_SB[st];
  const b = useMemo(() => proj(code), [st]); // eslint-disable-line react-hooks/exhaustive-deps
  const edit = (n) => (n === 3 && st >= 1 ? <BraceLine t={code[2]} on={marks} /> : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R10Duo code={code} b={b} flash={st} cls="r10-s4"
          ed={{ edit, add: st >= 1 && !solved ? [3] : [], tabs: [SB] }}
          under={(
            <div className="r10-legend" translate="no">
              <div className={'r10-braces' + (marks ? ' is-on' : '')}>
                <span><b className="r10-b1">{'{ }'}</b>{pick(c.outer)}</span>
                <span><b className="r10-b2">{'{ }'}</b>{pick(c.inner)}</span>
              </div>
              <div className={'r10-names' + (st >= 2 ? ' is-on' : '')}>
                <span className="r10-nm"><small>{pick(c.inCss)}</small><code>background<s>-</s>color</code></span>
                <span className="r10-arr" aria-hidden="true">→</span>
                <span className="r10-nm is-react"><small>{pick(c.inReact)}</small><code>background<u>C</u>olor</code></span>
                <span className="r10-nm is-num"><code>fontSize: 20</code><small>= 20px</small></span>
              </div>
            </div>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: color: "red" → красный текст; font-size: 20 → плашка Vite; fontSize: 30 → 30 px.
// Верный вариант считает движок (kindOf5).
// =============================================================================
const S5_OPT_SB = { red: BTN('style={{ color: "red" }}'), blue: BTN('style={{ color: "blue" }}'), gold: BTN('style={{ backgroundColor: "gold" }}'), big: BTN('style={{ fontSize: 26 }}'), small: BTN('style={{ fontSize: 10 }}'), same: BTN('') };
const S5_R = [
  { a: { sb: BTN('style={{ color: "red" }}'), opts: ['red', 'gold', 'ov'] }, t: { sb: BTN('style={{ color: "blue" }}'), opts: ['gold', 'blue', 'same'] } },
  { a: { sb: BTN('style={{ font-size: 20 }}'), opts: ['big', 'ov', 'same'] }, t: { sb: BTN('style={{ background-color: "gold" }}'), opts: ['gold', 'same', 'ov'] } },
  { a: { sb: BTN('style={{ fontSize: 30 }}'), opts: ['same', 'ov', 'big'] }, t: { sb: BTN('style={{ fontSize: 12 }}'), opts: ['small', 'big', 'ov'] } }
];
const kindOf5 = (b) => {
  if (b.overlay) return 'ov';
  if (b.rt) return 'white';
  const s = btnStyle(b) || {};
  if (s.color === 'red') return 'red';
  if (s.color === 'blue') return 'blue';
  if (s.backgroundColor === 'gold' || s.background === 'gold') return 'gold';
  const fs = parseFloat(s.fontSize);
  if (fs > 15) return 'big';
  if (fs < 15) return 'small';
  return 'same';
};
const S5_MINI = {};
function R10Mini({ o }) {
  if (o === 'ov') return <div className="r5-mini r5-mini-err"><b>[plugin:vite:oxc]</b><span>{'Expected `,` or `}` but found `-`'}</span></div>;
  if (!S5_MINI[o]) S5_MINI[o] = proj(sbOf([], S5_OPT_SB[o]));
  return <div className="r5-mini r10-mini"><RxPage tree={S5_MINI[o].tree} css={R10_CSS} /></div>;
}
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const [rec, put] = useRec('s5');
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
  const Q = twin ? S5_R[r].t : S5_R[r].a;
  const sb = sbOf([], Q.sb);
  const real = useMemo(() => proj(sb), [r, twin]); // eslint-disable-line react-hooks/exhaustive-deps
  const rk = kindOf5(real);
  const ri = Q.opts.indexOf(rk);
  const next = () => {
    if (r + 1 >= S5_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i);
    if (!twin) log({ screenId: 's5', type: 'predict-style', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i, round: r + 1 });
    if (ok) { sfx('ok', true); sayNow(c.right, 'cheer'); tm.current.push(setTimeout(next, reduceMotion() ? 300 : 2400)); return; }
    miss.current += 1; const m = zwN(c.no, miss.current);
    sfx('soft', true); setMsg(m); sayNow(m, 'explain');
    tm.current.push(setTimeout(() => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); } }, reduceMotion() ? 400 : 3800));
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg} />
        <div className="kz-scene r3-pred r6-pred r10-pred">
          <RxEditor code={sb} tabs={[SB]} cur={SB} hl={[3]} cls="r4-tight r10-ed r3-pred-ed" />
          <div className="r3-opts r5-opts">
            {Q.opts.map((o, i) => (
              <div key={r + ':' + twin + ':' + i} role="button" data-v={i} tabIndex={!canTap || ans !== null || done ? -1 : 0} aria-disabled={!canTap || ans !== null || done}
                className={'r3-opt r5-opt r6-opt' + (ans === i ? (i === ri ? ' is-ok' : ' is-bad') : '')}
                onClick={() => choose(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(i); } }}>
                <span className="r3-opt-bar"><i /><i /><i /><b>localhost:5173</b></span>
                <R10Mini o={o} />
                <span className="r6-opt-t">{pick(c.opt[o])}</span>
              </div>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОКАЗ «СТИЛЬ ИЗ ДАННЫХ» — полоска силы style={{ width: power + "%" }}: у Kodi 90 %, у Bulut 60 %; в App.jsx сила Bulut
// меняется на 25 — полоска укорачивается сама; правило «общий вид — в CSS-файле, значение из данных — в style».
// =============================================================================
const S6_HEROES = [HEROES, HEROES, [['Kodi', 90], ['Bulut', 25]], [['Kodi', 90], ['Bulut', 25]]];
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 3 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setSt(1); }, wait: 900 },
    { act: () => { sfx('ok', true); setSt(2); }, wait: 900 },
    { say: [{ text: c.say[1], pose: 'smile' }] },
    { act: () => { sfx('pop', true); setSt(3); }, wait: 600 },
    { say: [{ text: c.say[2], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const heroes = S6_HEROES[st];
  const b = useMemo(() => hproj(HC_ST, heroes), [st]); // eslint-disable-line react-hooks/exhaustive-deps
  const cur = st === 0 ? HC : st === 3 ? HCC : 'App.jsx';
  const code = cur === HC ? hcOf(HC_ST) : cur === HCC ? HCCSS : happOf(heroes);
  const bl = happOf(heroes).findIndex((x) => x.indexOf('Bulut') >= 0) + 1;
  const ed = cur === HC ? { hl: [9] } : cur === HCC ? { hl: [7, 8, 9, 10, 11] } : { add: st === 2 && !solved ? [bl] : [], hl: [bl] };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R10Duo code={code} b={b} flash={st} cls="r10-s6" dev={false}
          ed={Object.assign({ tabs: ['App.jsx', HC, HCC], cur }, ed)} cur={cur} tabs={['App.jsx', HC, HCC]}
          under={(
            <div className={'r10-rule' + (st >= 3 ? ' is-on' : '')} translate="no">
              <span className="is-css">{pick(c.ruleCss)}</span>
              <span className="is-style">{pick(c.ruleStyle)}</span>
            </div>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. ПОЛЕ — R1 style={{ width: ¤ }} → power + "%" (шаблонная строка тоже успех); R2 style={{ width: power + "%", ¤: "gold" }} →
// backgroundColor ("background-color" в кавычках — успех с пометкой и строкой в консоли). Проверка — по полоскам страницы и по
// скрытому прогону с другой силой (Lola 45, Zap 75).
// =============================================================================
const S7_R = [
  { slot: 'style={{ width: ¤ }}', st: (v) => 'style={{ width: ' + v + ' }}', ans: 'power + "%"', w: 12 },
  { slot: 'style={{ width: power + "%", ¤: "gold" }}', st: (v) => 'style={{ width: power + "%", ' + v + ': "gold" }}', ans: 'backgroundColor', w: 15 }
];
const pctOk = (bars, heroes) => bars.length === heroes.length && bars.every((x, i) => x.width === heroes[i][1] + '%');
function s7Check(v0, r) {
  const v = v0.trim().replace(/[;,]\s*$/, '').trim();
  if (!v) return { why: 'empty' };
  if (hasCyr(v.replace(/"[^"]*"/g, ''))) return { why: 'cyr' };
  const R = S7_R[r];
  const b = hproj(R.st(v));
  const out = (why, note) => ({ why, b, v, note });
  if (b.overlay) return out(r === 1 && /-/.test(v) && !/["']/.test(v) ? 'dash' : 'syntax');
  if (b.rt) return out(/is not defined/.test(b.rt.text) ? 'ref' : 'syntax');
  const bars = barsOf(b);
  if (r === 0) {
    if (pctOk(bars, HEROES)) {
      const bh = barsOf(hproj(R.st(v), HEROES_H));
      return pctOk(bh, HEROES_H) ? out('ok') : out('byHand');
    }
    if (bars.length && bars.every((x, i) => x.width === HEROES[i][1] + 'px')) return out('px');
    if (/^["'`].*power.*["'`]$/.test(v) && !/\$\{/.test(v)) return out('text');
    if (!/power/.test(v)) return out('byHand');
    return out('other');
  }
  const gold = bars.length && bars.every((x) => x.backgroundColor === 'gold' || x.background === 'gold');
  if (gold && pctOk(bars, HEROES)) return out('ok', /-/.test(v) ? 'quoted' : null);
  if (/^backgroundcolor$/i.test(unq(v))) return out('case7');
  if (/^color$/i.test(unq(v))) return out('color7');
  return out('other');
}
function S7({ p }) {
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? 'backgroundColor' : '');
  const [shown, setShown] = useState(solved ? 'backgroundColor' : null);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints[r]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok2 : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const inRef = useRef(null);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => { if (canTap && inRef.current && window.matchMedia && window.matchMedia('(min-width: 760px)').matches) inRef.current.focus({ preventScroll: true }); }, [canTap, r]);
  const R = S7_R[r];
  const check = () => {
    if (!canTap) return;
    const res = s7Check(val, r);
    if (res.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (res.b) setShown(res.v);
    if (res.why !== 'ok') { T.miss(c.no[res.why], sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true);
    if (r === 0) {
      sayNow(c.ok, 'cheer');
      tm.current = setTimeout(() => { setR(1); setVal(''); setShown(null); setOk(false); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); }, reduceMotion() ? 300 : 2600);
    } else {
      sayNow(res.note === 'quoted' ? c.okQuoted : c.ok2, 'cheer');
      put({ done: true });
      log(logOf(T, 's7', 'gap-style', { answer: val.trim(), note: res.note || null }));
    }
  };
  // До ответа: R1 — полосок без ширины (во всю карточку), R2 — полоски без фона из style.
  const live = shown == null ? (r === 0 ? 'style={{}}' : HC_ST) : R.st(shown);
  const b = useMemo(() => hproj(live), [shown, r]); // eslint-disable-line react-hooks/exhaustive-deps
  const field = (
    <input ref={inRef} className={'rx-in' + (T.msg ? ' is-bad' : '')} value={val} disabled={!canTap} size={Math.max(R.w, val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label="code" data-v="in"
      onChange={(e) => { setVal(e.target.value.slice(0, 50)); if (T.msg) T.setMsg(null); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } }} />
  );
  const lines = hcOf(ok ? R.st(shown || R.ans) : R.slot);
  const edit = ok ? null : (n) => (n === 9 ? slotLine('        ' + R.slot, field) : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R10Duo code={lines} b={b} flash={shown} key={'r' + r} cls="r10-s7"
          ed={{ edit, dirty: !ok, add: ok ? [9] : [], hl: [3], tabs: ['App.jsx', HC, HCC], cur: HC }} tabs={['App.jsx', HC, HCC]} cur={HC}
          under={<CheckRow can={canTap} onCheck={check} sample={R.st(R.ans)} show={T.lad.lv >= 3 && !ok} />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — R1 style="color: red" (белая страница); R2 { font-size: 22 } (плашка Vite); R3 className="shop-btn" без
// import CSS (стиля нет, ошибки нет) — на месте строки import пустышка «bu yerda qator yo'q». Сначала строка, потом исправление.
// =============================================================================
const S8_R = [
  { sb: (fx) => sbOf([], fx || BTN('style="color: red"')), line: 3,
    fixes: [{ t: BTN('style={ color: "red" }') }, { t: BTN('style={{ color: "red" }}'), ok: true }, { t: BTN('style={"color: red"}') }] },
  { sb: (fx) => sbOf([], fx || BTN('style={{ font-size: 22 }}')), line: 3,
    fixes: [{ t: BTN('style={{ fontsize: 22 }}') }, { t: BTN('style={{ font_size: 22 }}') }, { t: BTN('style={{ fontSize: 22 }}'), ok: true }] },
  { sb: (fx) => [fx || ''].concat(['', 'function ShopButton({ text }) {', '  return (', '    ' + BTN('className="shop-btn"'), '  )', '}', '', EXD + 'ShopButton']), line: 1, ghost: true,
    fixes: [{ t: 'import "ShopButton.css";' }, { t: 'import Stil' + FROM + '"./ShopButton.css";' }, { t: IMP_CSS, ok: true }] }
];
function S8({ p }) {
  const pick = usePick();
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
    if (n === R.line) { T.hit(); setPhase('fix'); setTryF(null); return; }
    T.miss(c.no.below, sayNow);
  };
  const onFix = (i) => {
    if (!canTap || phase !== 'fix') return;
    if (!R.fixes[i].ok) { setTryF(i); T.miss(c.no.fix, sayNow); return; }
    T.hit(); sfx('ok', true); setTryF(null); setPhase('ok'); sayNow(c.ok, 'cheer');
    tm.current = setTimeout(() => {
      if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-style')); return; }
      const nr = r + 1;
      setR(nr); setPhase('line'); T.setMsg(null); if (T.lad.clear) T.lad.clear();
      sayNow(C.s8.r[nr] && C.s8.r[nr].say ? C.s8.r[nr].say : c.ask, 'think');
    }, reduceMotion() ? 300 : 2600);
  };
  const ghostOn = R.ghost && !fixed && tryF == null;
  const edit = (n) => {
    if (!ghostOn || n !== 1) return null;
    if (phase === 'line') return <button type="button" data-v="l1" className="r6-ghost" disabled={!canTap} onClick={() => onLine(1)}>{pick(c.ghost)}</button>;
    return <span className="r6-ghost is-pick">{pick(c.ghost)}</span>;
  };
  const tap = { on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: phase === 'fix' ? R.line : null, onLine };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !!T.msg} />
        <R10Duo code={sb} b={b} flash={fixed} key={'r' + r} cls="r10-s8"
          before={R.ghost ? <R10Css code={SBCSS} path={SBC} hl={[1]} /> : null}
          ed={{ tap, edit, add: phase === 'ok' ? [R.line] : [], tabs: [SB] }}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}><span className="r5-fixln"><RxLine t={o.t} /></span></button>
              ))}
            </div>
          ) : null} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЯ КНОПКА — MyButton.css: .my-btn { background: ¤; }; MyButton.jsx: className="¤" и style={{ fontSize: ¤ }} числом.
// Чек-лист: CSS-файл подключён · class совпадает · размер — число · кнопка видна.
// =============================================================================
const MB_APP = ["import './App.css'", 'import MyButton' + FROM + "'./components/MyButton'", '', 'function App() {', '  return (', '    <div className="shop">', '      <h1>Kodi Run</h1>', '      <MyButton text="Boshlash" />', '    </div>', '  )', '}', '', EXD + 'App'];
const mbCss = (col) => ['.my-btn {', '  background: ' + col + ';', '}'];
const mbJsx = (cls, size) => ['import "./MyButton.css";', '', 'function MyButton({ text }) {', '  return (', '    <button className="' + cls + '" style={{ fontSize: ' + size + ' }}>{text}</button>', '  )', '}', '', EXD + 'MyButton'];
const mbProj = (f) => rxProject({ 'App.jsx': MB_APP, [MB]: mbJsx(f.cls, f.size), [MBC]: mbCss(f.color) }, 'App.jsx');
const s9Norm = (f) => ({ color: unq(f.color), cls: unq(f.cls), size: f.size.trim().replace(/[;,]\s*$/, '').trim() });
function s9Check(f0) {
  const f = s9Norm(f0);
  if (!f.color || !f.cls || !f.size) return { why: 'empty' };
  if (hasCyr(f.color + f.cls + f.size)) return { why: 'cyr' };
  const b = mbProj(f);
  const out = (why) => ({ why, b, f });
  if (b.overlay) return out(/^\d+\s*[a-z%]+$/i.test(f.size) ? 'sizeText' : 'syntax');
  if (b.rt) return out(!/^\d+(\.\d+)?$/.test(f.size) ? 'sizeText' : 'other');
  const cls = f.cls.split(/\s+/);
  if (cls.indexOf('my-btn') < 0) return out(cls.some((x) => x.replace(/^\./, '') === 'my-btn') ? 'dot' : 'classMiss');
  if (!/^\d+(\.\d+)?$/.test(f.size)) return out('sizeText');
  const n = parseFloat(f.size);
  if (n < 12 || n > 40) return out('sizeOdd');
  if (!okColor(f.color)) return out('colorBad');
  return out('ok');
}
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const [f, setF] = useState(solved ? rec.f : { color: '', cls: '', size: '' });
  const [shownF, setShownF] = useState(solved ? rec.f : null);
  const [ok, setOk] = useState(solved);
  const [stamp, setStamp] = useState(0);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const save = () => {
    if (!canTap) return;
    const res = s9Check(f);
    if (res.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (res.b) { setShownF(res.f); setStamp((n) => n + 1); }
    if (res.why !== 'ok') { T.miss(res.why === 'dot' ? C.s3.no.dot : c.no[res.why], sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true);
    put({ done: true, f: res.f }); store.set('r10Btn', res.f);
    log(logOf(T, 's9', 'own-style', { answer: res.f, artifact: { type: 'react-css' } }));
    sayNow(c.ok, 'cheer');
    setTimeout(() => celebrate(), 500);
  };
  useCtrlS(canTap, save);
  const b = useMemo(() => (shownF ? mbProj(shownF) : rxProject({ 'App.jsx': MB_APP, [MB]: mbJsx('', '15'), [MBC]: mbCss('') }, 'App.jsx')), [shownF]); // eslint-disable-line react-hooks/exhaustive-deps
  const g = s9Norm(f);
  const live = [true, g.cls.split(/\s+/).indexOf('my-btn') >= 0, /^\d+$/.test(g.size) && +g.size >= 12 && +g.size <= 40, !!(shownF && b.ok && !b.rt && !b.overlay && okColor(shownF.color))];
  const inp = (k, ph, w) => (
    <input key={k} className={'rx-in' + (T.msg ? ' is-bad' : '')} value={f[k]} disabled={!canTap} placeholder={pick(ph)} size={Math.max(w, f[k].length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={k} data-v={'in-' + k}
      onChange={(e) => { const v = e.target.value.slice(0, 40); setF((o) => Object.assign({}, o, { [k]: v })); if (T.msg) T.setMsg(null); }}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } }} />
  );
  const css = ok ? mbCss(g.color) : mbCss('¤');
  const jsx = ok ? mbJsx(g.cls, g.size) : mbJsx('¤', '¤');
  const cssEdit = ok ? null : (n) => (n === 2 ? slotN('  background: ¤;', [inp('color', c.phColor, 7)], true) : null);
  const jsxEdit = ok ? null : (n) => (n === 5 ? slotN('    <button className="¤" style={{ fontSize: ¤ }}>{text}</button>', [inp('cls', c.phCls, 7), inp('size', c.phSize, 3)]) : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R10Duo code={jsx} b={b} flash={stamp} cls="r10-s9"
          before={<R10Css code={css} path={MBC} edit={cssEdit} add={ok ? [2] : []} />}
          ed={{ edit: jsxEdit, add: ok ? [5] : [], dirty: !ok, tabs: ['App.jsx', MB], cur: MB, cls: 'r4-tight r10-ed r4-own' }} tabs={['App.jsx', MB]} cur={MB}
          under={(
            <>
              <div className="r3-row r5-row">
                <SaveBtn can={canTap} onSave={save} />
                {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no"><RxLine t={'.my-btn { background: orange; }'} css /><RxLine t={'<button className="my-btn" style={{ fontSize: 22 }}>'} /></span> : null}
              </div>
              <ul className="r3-chk r4-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
            </>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки import "./…css" · className · style={{ }} · camelCase; кнопка ученика; мост к styled-components.
// =============================================================================
const E1_ROLES = [['imp', '#FA4F28'], ['cls', '#7B5CD6'], ['obj', '#0FA38E'], ['camel', '#B45309']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const mine = store.get('r10Btn') || { color: 'orange', cls: 'my-btn', size: '22' };
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x, pose: i === 0 ? 'sorry' : i === c.say.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const b = useMemo(() => mbProj(mine), []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r10-end">
          <div className="r10-end-row">
            <div className="r10-end-code">
              <R10Css code={mbCss(mine.color)} path={MBC} hl={[2]} />
              <RxEditor code={mbJsx(mine.cls, mine.size)} tabs={[MB]} cur={MB} hl={[1, 5]} cls="r4-tight r10-ed" />
            </div>
            <RxChrome b={b} css={R10_CSS} cls="r3-end-br r10-br" />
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
  { id: 's4', code: 'SHOW', Comp: S4 },
  { id: 's5', code: 'PREDICT', Comp: S5 },
  { id: 's6', code: 'SHOW', Comp: S6 },
  { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's8', code: 'LEVEL-3', Comp: S8 },
  { id: 's9', code: 'LEVEL-4', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
