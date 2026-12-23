// =============================================================================
// ЭКРАНЫ УРОКА 11 «Styled Components». Проект — движок курса (rxProject, tools/rxengine; с Урока 11 — styled-components: имена
// классов по алгоритму библиотеки 6.7.0, &:hover, styled(Komponent), ошибки как у живого Vite 8.4.3 + React 19.3.1).
// Курсор показа — tools/mysh: наводит на кнопку на странице, кнопки урока не нажимает.
// =============================================================================

// Строки кода со словами импорта и экспорта пишутся склейкой — иначе сборщик принимает их за импорт урока.
const EXD = 'export def' + 'ault ';
const FROM = ' fr' + 'om ';
const HC = 'components/HeroCard.jsx';
const HCC = 'components/HeroCard.css';
const PN = 'components/Panel.jsx';
const PNC = 'components/Panel.css';
const SH = 'components/Shop.jsx';
const OWN = 'components/MyStyled.jsx';
const BASE_FILES = ['App.css', 'App.jsx', 'index.css', 'main.jsx'];
const SC = 'styled-components';
const PK = { pkgs: ['react-icons', SC] };
const PROMPT = '~/Desktop/kodi-run $';
const IMP_SC = 'import styled' + FROM + '"styled-components";';
const R11_CSS = '.heroes, .shop { font-family: Arial, sans-serif; } .heroes { display: flex; flex-wrap: wrap; gap: 10px; align-items: flex-start; } .card { padding: 10px 14px; border-radius: 12px; background: #FFF6E5; } .panel { box-sizing: border-box; width: 100%; padding: 10px 14px; border-radius: 12px; background: #EEF2FF; } h2 { margin: 0; } .shop { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; } button, .shop span, .shop div { font-family: Arial, sans-serif; font-weight: 700; font-size: 15px; transition: transform .2s, box-shadow .2s, background-color .2s, color .2s; } button { padding: 8px 14px; border: none; background: #E5E7EB; color: #1F2433; cursor: pointer; }';
const lnOf = (lines, s) => lines.findIndex((x) => x.indexOf(s) >= 0) + 1;
const hasCyr = (t) => rxCyr(t);
const tick = '`';

// ── Файлы проекта ─────────────────────────────────────────────────────────────
const appOf = (panel) => ["import './App.css'", 'import HeroCard' + FROM + "'./components/HeroCard'"].concat(panel ? ['import Panel' + FROM + "'./components/Panel'"] : [], ['', 'function App() {', '  return (', '    <div className="heroes">', '      <HeroCard name="Kodi" />', '      <HeroCard name="Bulut" />'], panel ? ['      <Panel />'] : [], ['    </div>', '  )', '}', '', EXD + 'App']);
const hcCss = () => ['import "./HeroCard.css";', '', 'function HeroCard({ name }) {', '  return (', '    <div className="card">', '      <h2 className="title">{name}</h2>', '    </div>', '  )', '}', '', EXD + 'HeroCard'];
const HCCSS = ['.title {', '  color: green;', '}'];
const PNJ = ['import "./Panel.css";', '', 'function Panel() {', '  return (', '    <div className="panel">', '      <h2 className="title">Yangiliklar</h2>', '    </div>', '  )', '}', '', EXD + 'Panel'];
const PNCSS = ['.title {', '  color: red;', '  font-size: 40px;', '}'];
// HeroCard на styled: строки 1 import, 3–5 const Title, 10 <Title>.
const hcSc = (tag, decl) => [IMP_SC, '', 'const Title = styled.' + tag + tick, '  ' + decl, tick + ';', '', 'function HeroCard({ name }) {', '  return (', '    <div className="card">', '      <Title>{name}</Title>', '    </div>', '  )', '}', '', EXD + 'HeroCard'];
const HC_SC = hcSc('h2', 'color: green;');
const hproj = (hc, panel, pk) => rxProject({ 'App.jsx': appOf(panel !== false), [HC]: hc, [HCC]: HCCSS, [PN]: PNJ, [PNC]: PNCSS }, 'App.jsx', pk === false ? undefined : PK);
// Лавка: App.jsx подключает Shop.jsx; defs — строки styled-объявлений, body — строки внутри <div className="shop">.
const APP_SHOP = ["import './App.css'", 'import Shop' + FROM + "'./components/Shop'", '', 'function App() {', '  return <Shop />', '}', '', EXD + 'App'];
const shopOf = (defs, body, imp) => [].concat(imp === false ? [] : [imp == null ? IMP_SC : imp], [''], defs, ['', 'function Shop() {', '  return (', '    <div className="shop">'], body.map((x) => '      ' + x), ['    </div>', '  )', '}', '', EXD + 'Shop']);
const sproj = (lines) => rxProject({ 'App.jsx': APP_SHOP, [SH]: lines }, 'App.jsx', PK);
const SB_DEF = (hover) => ['const ShopButton = styled.button' + tick, '  background: gold;', '  border-radius: 8px;'].concat(hover ? ['  &:hover {', '    transform: scale(1.1);', '  }'] : [], [tick + ';']);
const BIG_DEF = ['const BigButton = styled(ShopButton)' + tick, '  font-size: 24px;', tick + ';'];
const TWO = ['<ShopButton>Qilich</ShopButton>', '<ShopButton>Qalqon</ShopButton>'];

// Узлы страницы: styled-узел по имени, первый узел с тегом.
function nodeOf(b, f) {
  let hit = null;
  const walk = (nd) => { if (hit || !nd) return; if (nd.t === 'el' && f(nd)) { hit = nd; return; } (nd.kids || []).forEach(walk); };
  if (b && b.ok && !b.rt && b.tree) walk(b.tree);
  return hit;
}
// Принятые свойства styled-компонента (без &:hover): { color, background, … } по цепочке styled(…).
function scProps(b, name) {
  const d = (b && b.scDefs || []).find((x) => x.name === name);
  const o = {};
  if (!d) return o;
  (d.chain || [d]).forEach((x) => (x.rules || []).forEach((r) => { if (r.sel.indexOf(':') < 0) r.decls.forEach(([p, v, ok]) => { if (ok) o[p.toLowerCase()] = v.trim(); }); }));
  return o;
}
const textOf = (nd) => (nd && nd.kids || []).map((k) => (k.t === 'text' ? k.v : '')).join('').trim();

// Терминал VS Code (как в Уроке 9): вкладки, строки.
function R11Term({ terms, cur, cls }) {
  const body = useRef(null);
  const T0 = terms[cur] || terms[0];
  useEffect(() => { const el = body.current; if (el) el.scrollTop = el.scrollHeight; }, [T0.lines.length, cur]);
  return (
    <div className={'r9-term' + (cls ? ' ' + cls : '')} translate="no">
      <div className="r9-term-h">
        <span className="r9-term-lab">TERMINAL</span>
        <div className="r9-term-tabs">
          {terms.map((x, i) => (
            <span key={i} className={'r9-term-tab' + (i === cur ? ' is-on' : '')}>
              <svg viewBox="0 0 16 16" className="r9-term-ico" aria-hidden="true"><path d="M2 3l5 5-5 5M8 13h6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>{x.name}
            </span>
          ))}
        </div>
      </div>
      <div className="r9-term-body" ref={body}>
        {T0.lines.map((l, i) => <div key={i} className={'r9-tl' + (l.c ? ' is-' + l.c : '')}>{l.p ? <span className="r9-tp">{l.p}</span> : null}{l.t || ' '}</div>)}
      </div>
    </div>
  );
}
const DEV_LINES = [{ p: PROMPT, t: ' npm run dev' }, { t: '' }, { t: '  VITE v8.4.3  ready in 312 ms', c: 'g' }, { t: '' }, { t: '  ➜  Local:   http://localhost:5173/', c: 'link' }];
const NPM_SC = [{ t: '' }, { t: 'added 9 packages, and audited 75 packages in 3s' }, { t: '' }, { t: '14 packages are looking for funding' }, { t: '  run `npm fund` for details', c: 'd' }, { t: '' }, { t: 'found 0 vulnerabilities', c: 'g' }];

// Окно кода слева, Chrome справа.
// Код длиннее окна: окно само подъезжает к последней горящей строке (на низком ноутбуке она уходила под край).
function useLineInView(root, n) {
  useEffect(() => {
    const box = root.current && root.current.querySelector('.r11-ed .rx-vs-code');
    if (!box || !n) return;
    const el = box.querySelectorAll('.rx-ln')[n - 1];
    if (!el) return;
    const bt = box.getBoundingClientRect(), et = el.getBoundingClientRect();
    if (et.bottom > bt.bottom - 6) box.scrollTop += et.bottom - bt.bottom + 28;
    else if (et.top < bt.top + 4) box.scrollTop -= bt.top - et.top + 12;
  }, [n]); // eslint-disable-line react-hooks/exhaustive-deps
}
function R11Duo({ code, ed, b, under, flash, dev, devTab, cls, tabs, cur, before, hov, croot, children }) {
  const own = useRef(null);
  const root = croot || own;
  const e = ed || {};
  useLineInView(root, Math.max(0, ...[].concat(e.add || [], e.hl || [])));
  return (
    <div className={'kz-scene r3-duo r11-duo' + (cls ? ' ' + cls : '')} ref={root}>
      <div className="r3-col r11-c">
        {before || null}
        <RxEditor code={code} tabs={tabs || ['App.jsx', SH]} cur={cur || SH} cls="r4-tight r11-ed" {...(ed || {})} />
        {under || null}
      </div>
      <RxChrome b={b} css={R11_CSS} dev={!!dev} devTab={devTab || 'console'} flash={flash} hov={hov} cls="r11-br" />
      {children}
    </div>
  );
}
const R11Css = ({ code, path, hl, add, cls }) => <RxEditor code={code} tabs={[path]} cur={path} hl={hl} add={add} cls={'r4-tight r11-css' + (cls ? ' ' + cls : '')} />;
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
// Наведение курсора показа: класс rx-hov на одной вещи страницы (правило :hover движок дублирует под .rx-hov).
const hovOn = (root, sel, on) => { const el = root.current && root.current.querySelector('.rx-pg ' + sel); if (el) el.classList.toggle('rx-hov', !!on); };

// =============================================================================
// S1. КРЮЧОК — у HeroCard.css и Panel.css один class title; Коди подключает Panel, ученик жмёт «Сохранить» — имена героев тоже
// красные и огромные (Panel.css подключён позже и побеждает). Загадка: CSS-файл компонента действует только на него?
// =============================================================================
const S1_B0 = hproj(hcCss(), false, false);
const S1_B1 = hproj(hcCss(), true, false);
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 1 : 0);
  const [saved, setSaved] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setSt(1); }, wait: 600 },
    { say: [{ text: c.say[1], pose: 'think' }] }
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
  const ask = saved ? c.askDone : canTap ? c.ask : c.askWait;
  const code = appOf(st === 1);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} />
        <R11Duo code={code} b={saved ? S1_B1 : S1_B0} flash={saved} cls="r11-s1" tabs={['App.jsx', HC, PN]} cur="App.jsx"
          before={<div className="r11-cssrow"><R11Css code={HCCSS} path={HCC} hl={saved || st === 0 ? [1] : []} /><R11Css code={PNCSS} path={PNC} hl={saved || st === 0 ? [1] : []} /></div>}
          ed={{ dirty: st === 1 && !saved, add: st === 1 && !saved ? [3, 10] : [], hl: saved ? [3, 10] : [] }}
          under={<div className="r3-row"><SaveBtn can={canTap} onSave={save} /></div>} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «STYLED» — во втором терминале npm install styled-components; HeroCard.jsx: import styled и const Title = styled.h2`…`;
// <Title>{name}</Title> — имена зелёные, панель красная; Elements: у h2 class вида sc-bdnzsD cLEHjN. Разгадка.
// =============================================================================
const S2_B0 = hproj(hcCss(), true, false);
const S2_B1 = hproj(HC_SC, true);
function S2({ p }) {
  const pick = usePick();
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 3 : 0);
  const [inst, setInst] = useState(solved ? 2 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[3200, () => { sfx('pop', true); setInst((v) => Math.max(v, 1)); }], [4600, () => { sfx('ok', true); setInst(2); }]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { setInst(2); sfx('pop', true); setSt(2); }, wait: 700 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => { sfx('pop', true); setSt(3); }, wait: 700 },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const terms = inst ? [{ name: 'npm run dev', lines: DEV_LINES }, { name: 'bash', lines: [{ p: PROMPT, t: ' npm install styled-components' }].concat(inst >= 2 ? NPM_SC.concat([{ p: PROMPT, t: '' }]) : []) }] : [{ name: 'npm run dev', lines: DEV_LINES }];
  const code = st >= 2 ? HC_SC : hcCss();
  const ed = st >= 2 ? { add: st === 2 && !solved ? [1, 3, 4, 5, 10] : [], hl: st >= 3 ? [3, 10] : [] } : { hl: [1, 6] };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R11Duo code={code} b={st >= 2 ? S2_B1 : S2_B0} flash={st >= 2 ? st : 0} cls="r11-s2" tabs={['App.jsx', HC, PN]} cur={HC} dev={st >= 3} devTab="elements" ed={ed}
          under={(
            <>
              {st >= 2 ? <div className="r11-note" translate="no"><code>styled.h2{tick}…{tick}</code><span>{pick(c.tpl)}</span></div> : null}
              {inst && st < 2 ? <R11Term terms={terms} cur={1} cls="r9-term-sm" /> : null}
            </>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОЛЕ — R1 const Title = styled.¤` → h2; R2   ¤: green; → color. Успех — по странице: Title стал h2 / цвет зелёный.
// Причины: upper, angle (решение), big, notTag, other, dotted, cyr, empty; notCss, quoted, bg, other2.
// =============================================================================
const S3_R = [
  { line: 3, slot: 'const Title = styled.¤' + tick, file: (v) => hcSc(v, 'color: green;'), ans: 'h2', w: 5 },
  { line: 4, slot: '  ¤: green;', file: (v) => hcSc('h2', v + ': green;'), ans: 'color', w: 7 }
];
function s3Check(v0, r) {
  const v = v0.trim();
  if (!v) return { why: 'empty' };
  if (hasCyr(v)) return { why: 'cyr' };
  const b = hproj(S3_R[r].file(v), true);
  const out = (why) => ({ why, b, v });
  if (r === 0) {
    if (/^styled\s*\./i.test(v) || /^\./.test(v)) return out('dotted');
    if (/[<>]/.test(v)) return out('angle');
    if (/^[A-Z]/.test(v) && /^[A-Za-z][A-Za-z0-9]*$/.test(v)) return out('upper');
    if (b.overlay || b.rt) return out('notTag');
    const nd = nodeOf(b, (x) => x.sc === 'Title');
    if (!nd) return out('notTag');
    if (nd.tag === 'h2') return out('ok');
    if (nd.tag === 'h1') return out('big');
    return out('other');
  }
  if (/^["'`].*["'`]$/.test(v)) return out('quoted');
  if (b.overlay || b.rt) return out('notCss');
  const o = scProps(b, 'Title');
  if (o.color && /green/i.test(o.color)) return out('ok');
  if (o.background || o['background-color']) return out('bg');
  const d = (b.scDefs || []).find((x) => x.name === 'Title');
  const dec = d && d.rules[0] && d.rules[0].decls[0];
  if (dec && dec[2]) return out('other2');
  return out('notCss');
}
function S3({ p }) {
  const pick = usePick();
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? 'color' : '');
  const [shown, setShown] = useState(solved ? 'color' : null);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints[r]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const inRef = useRef(null);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => { if (canTap && inRef.current) inRef.current.focus({ preventScroll: true }); }, [canTap, r]);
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
      log(logOf(T, 's3', 'gap-styled', { answer: val.trim() }));
    }
  };
  // До ответа: R1 — Title ещё не на странице (имена простые), R2 — цвета нет.
  const b = useMemo(() => (shown == null ? hproj(r === 0 ? hcCss().map((x) => x.replace(' className="title"', '').replace('import "./HeroCard.css";', '')) : hcSc('h2', ''), true) : hproj(R.file(shown), true)), [shown, r]); // eslint-disable-line react-hooks/exhaustive-deps
  const field = (
    <input ref={inRef} className={'rx-in' + (T.msg ? ' is-bad' : '')} value={val} disabled={!canTap} placeholder={pick(r === 0 ? c.ph : c.ph2)} size={Math.max(R.w, val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label="code" data-v="in"
      onChange={(e) => { setVal(e.target.value.slice(0, 40)); if (T.msg) T.setMsg(null); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } }} />
  );
  const lines = ok ? R.file(R.ans) : r === 0 ? hcSc('¤', 'color: green;') : hcSc('h2', '¤: green;');
  const edit = ok ? null : (n) => (n === R.line ? slotLine(R.slot, field) : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R11Duo code={lines} b={b} flash={shown} key={'r' + r} cls="r11-s3" tabs={['App.jsx', HC, PN]} cur={HC} dev
          before={<R11Css code={PNCSS} path={PNC} />}
          ed={{ edit, dirty: !ok, add: ok ? [R.line] : [] }}
          under={<CheckRow can={canTap} onCheck={check} sample={r === 0 ? 'const Title = styled.h2' + tick : '  color: green;'} show={T.lad.lv >= 3 && !ok} />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами. R1 const title + <title>Kodi</title> → имя ушло на вкладку (React 19 переносит title
// в head); R2 <Title>Robo</Title> → зелёное имя; R3 styled.button → золотая кнопка. Верный вариант считает движок (kindOf4).
// =============================================================================
const appSc = (def, body) => [IMP_SC, ''].concat(def, ['', 'function App() {', '  return (', '    <div className="shop">'], body.map((x) => '      ' + x), ['    </div>', '  )', '}', '', EXD + 'App']);
const aproj = (lines) => rxProject({ 'App.jsx': lines }, 'App.jsx', PK);
const stDef = (name, callee, decl) => ['const ' + name + ' = styled.' + callee + tick, '  ' + decl, tick + ';'];
const S4_R = [
  { a: { def: stDef('title', 'h2', 'color: green;'), body: ['<title>Kodi</title>'], opts: ['green', 'tab', 'white'], nm: 'Kodi' },
    t: { def: stDef('Title', 'h2', 'color: green;'), body: ['<title>Robo</title>'], opts: ['white', 'green', 'tab'], nm: 'Robo' } },
  { a: { def: stDef('Title', 'h2', 'color: green;'), body: ['<Title>Robo</Title>'], opts: ['plain', 'white', 'green'], nm: 'Robo' },
    t: { def: stDef('Title', 'h2', 'color: red;'), body: ['<Title>Zap</Title>'], opts: ['plain', 'red', 'white'], nm: 'Zap' } },
  { a: { def: stDef('Btn', 'button', 'background: gold;'), body: ['<Btn>Sotib olish</Btn>'], opts: ['text', 'goldBtn', 'goldSpan'], nm: 'Sotib olish' },
    t: { def: stDef('Btn', 'span', 'background: gold;'), body: ['<Btn>Sotib olish</Btn>'], opts: ['goldBtn', 'text', 'goldSpan'], nm: 'Sotib olish' } }
];
function kindOf4(b) {
  if (!b || b.overlay || b.rt) return 'white';
  const nd = nodeOf(b, (x) => x.tag !== 'title' && !!textOf(x));
  if (!nd) return b.title ? 'tab' : 'white';
  const o = nd.sc ? scProps(b, nd.sc) : {};
  const bg = o.background || o['background-color'];
  if (nd.tag === 'button') return bg ? 'goldBtn' : 'text';
  if (nd.tag === 'span') return bg ? 'goldSpan' : 'text';
  if (o.color === 'green') return 'green';
  if (o.color === 'red') return 'red';
  return 'plain';
}
// Маленькие страницы вариантов: настоящий разбор кода варианта, на полосе — название вкладки.
const MINI_CODE = {
  green: (nm) => appSc(stDef('Title', 'h2', 'color: green;'), ['<Title>' + nm + '</Title>']),
  red: (nm) => appSc(stDef('Title', 'h2', 'color: red;'), ['<Title>' + nm + '</Title>']),
  plain: (nm) => appSc([], ['<h2>' + nm + '</h2>']),
  tab: (nm) => appSc([], ['<title>' + nm + '</title>']),
  goldBtn: (nm) => appSc(stDef('Btn', 'button', 'background: gold;'), ['<Btn>' + nm + '</Btn>']),
  goldSpan: (nm) => appSc(stDef('Btn', 'span', 'background: gold;'), ['<Btn>' + nm + '</Btn>']),
  text: (nm) => appSc([], ['<span>' + nm + '</span>'])
};
const S4_MINI = {};
function R11Mini({ o, nm }) {
  const pick = usePick();
  if (o === 'white') return <><span className="r3-opt-bar"><i /><i /><i /><b>kodi-run</b></span><div className="r5-mini r5-mini-err"><b>Uncaught Error</b><span>{pick(C.s4.opt.white)}</span></div></>;
  const k = o + ':' + nm;
  if (!S4_MINI[k]) S4_MINI[k] = aproj(MINI_CODE[o](nm));
  const b = S4_MINI[k];
  return <><span className="r3-opt-bar"><i /><i /><i /><b className={o === 'tab' ? 'r11-tabname' : ''}>{b.title || 'kodi-run'}</b></span><div className="r5-mini r11-mini"><RxPage tree={b.tree} css={[R11_CSS, b.css].filter(Boolean).join('\n')} /></div></>;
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
  const Q = twin ? S4_R[r].t : S4_R[r].a;
  const code = appSc(Q.def, Q.body);
  const real = useMemo(() => aproj(code), [r, twin]); // eslint-disable-line react-hooks/exhaustive-deps
  const ri = Q.opts.indexOf(kindOf4(real));
  const next = () => {
    if (r + 1 >= S4_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i);
    if (!twin) log({ screenId: 's4', type: 'predict-styled', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i, round: r + 1 });
    if (ok) {
      sfx('ok', true);
      const w = r === 0 && !twin ? joinL(c.right, c.r[0].why) : c.right;
      sayNow(w, 'cheer'); if (r === 0 && !twin) setMsg(c.r[0].why);
      tm.current.push(setTimeout(next, reduceMotion() ? 300 : r === 0 && !twin ? 5200 : 2600)); return;
    }
    miss.current += 1; const m = zwN(c.no, miss.current);
    sfx('soft', true); setMsg(m); sayNow(m, 'explain');
    tm.current.push(setTimeout(() => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); } }, reduceMotion() ? 400 : 3800));
  };
  const lit = 4 + Q.def.length + 3;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg && ans !== ri} />
        <div className="kz-scene r3-pred r6-pred r11-pred">
          <RxEditor code={code} tabs={['App.jsx']} cur="App.jsx" hl={[3, lit]} cls="r4-tight r11-ed r3-pred-ed" />
          <div className="r3-opts r5-opts">
            {Q.opts.map((o, i) => (
              <div key={r + ':' + twin + ':' + i} role="button" data-v={i} tabIndex={!canTap || ans !== null || done ? -1 : 0} aria-disabled={!canTap || ans !== null || done}
                className={'r3-opt r5-opt r6-opt' + (ans === i ? (i === ri ? ' is-ok' : ' is-bad') : '')}
                onClick={() => choose(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(i); } }}>
                <R11Mini o={o} nm={Q.nm} />
                <span className="r6-opt-t">{o === 'tab' ? pick(c.r[0].opt) : pick(c.opt[o])}</span>
              </div>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПОКАЗ «&:HOVER» — у ShopButton появляется &:hover { transform: scale(1.1); }; плашки «& — сама кнопка», «:hover — мышка сверху»;
// курсор подъезжает к первой кнопке — она чуть растёт.
// =============================================================================
const S5_SH = [shopOf(SB_DEF(false), TWO), shopOf(SB_DEF(true), TWO)];
const S5_B = S5_SH.map(sproj);
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 1 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[2600, () => { sfx('pop', true); setSt(1); }]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setSt(1), wait: 300 },
    { act: () => M.go('.rx-pg button', 0.5, 0.55, { hand: true }), wait: M.slow + 200 },
    { act: () => hovOn(root, 'button', true), wait: 500 },
    { say: [{ text: c.say[1], pose: 'smile' }] },
    { act: () => { hovOn(root, 'button', false); M.hide(); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R11Duo code={S5_SH[st]} b={S5_B[st]} flash={st} cls="r11-s5 ms-root" croot={root}
          ed={{ add: st === 1 && !solved ? [6, 7, 8] : [], hl: st === 1 ? [6] : [] }}
          under={(
            <div className={'r11-amp' + (st >= 1 ? ' is-on' : '')} translate="no">
              <span><code>&amp;</code>{pick(c.amp)}</span>
              <span><code>:hover</code>{pick(c.hov)}</span>
            </div>
          )}>
          {M.el}
        </R11Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. СБОРКА — ShopButton из кусочков по порядку: const … styled.button` → background → border-radius → &:hover { → transform → } → `;.
// Лишние: backgroundColor: gold; (camel), :hover { (noAmp), styled.Button (upper). После сборки настоящая мышка увеличивает кнопку.
// =============================================================================
const S6_P = [
  { id: 'bg', t: 'background: gold;' }, { id: 'hov', t: '&:hover {' }, { id: 'camel', t: 'backgroundColor: gold;', bad: 'camel' }, { id: 'end', t: tick + ';' },
  { id: 'head', t: 'const ShopButton = styled.button' + tick }, { id: 'noAmp', t: ':hover {', bad: 'noAmp' }, { id: 'rad', t: 'border-radius: 8px;' },
  { id: 'close', t: '}' }, { id: 'upper', t: 'const ShopButton = styled.Button' + tick, bad: 'upper' }, { id: 'tr', t: 'transform: scale(1.1);' }
];
const S6_ORDER = ['head', 'bg', 'rad', 'hov', 'tr', 'close', 'end'];
const S6_FULL = SB_DEF(true);
const S6_EMPTY = shopOf(['const ShopButton = styled.button' + tick + tick + ';'], TWO);
const S6_B0 = sproj(S6_EMPTY);
const S6_B1 = sproj(shopOf(S6_FULL, TWO));
function S6({ p }) {
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [k, setK] = useState(solved ? 7 : 0);
  const [badP, setBadP] = useState(null);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const done = k >= 7;
  const canTap = useCanAnswer(spoken) && !done;
  const canGo = useAdvanceGate(solved || done, spoken);
  const tap = (pc) => {
    if (!canTap) return;
    sfx('tap', true);
    if (pc.id === S6_ORDER[k]) {
      T.hit(); setBadP(null); setK(k + 1);
      if (k + 1 === 7) { sfx('ok', true); sayNow(c.ok, 'cheer'); put({ done: true }); log(logOf(T, 's6', 'build-styled')); }
      return;
    }
    setBadP(pc.id); T.miss(c.no[pc.bad || 'order'], sayNow);
  };
  const built = S6_FULL.slice(0, k);
  const lines = done ? shopOf(S6_FULL, TWO) : shopOf(built.length ? built : [''], TWO);
  const curN = 3 + Math.max(0, built.length - 1);
  const edit = done ? null : (n) => (n === curN ? <><RxLine t={built.length ? built[built.length - 1] : ''} /><span className="r5-caret" /></> : null);
  const lit = T.lad.lv >= 3 && !done ? S6_ORDER[k] : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={done ? c.askDone : c.ask} hint={done ? null : T.now()} err={!done && !!T.msg} />
        <R11Duo code={lines} b={done ? S6_B1 : S6_B0} flash={done} cls="r11-s6"
          ed={{ edit, add: done && !solved ? [3, 4, 5, 6, 7, 8, 9] : built.map((x, i) => 3 + i) }}
          under={(
            <div className="r4-pieces r11-pieces" translate="no">
              {S6_P.map((pc) => {
                const used = S6_ORDER.indexOf(pc.id) >= 0 && S6_ORDER.indexOf(pc.id) < k;
                return <button key={pc.id} type="button" data-v={pc.id} className={'r4-piece' + (used ? ' is-used' : '') + (badP === pc.id ? ' is-bad' : '') + (lit === pc.id ? ' is-lit' : '')} disabled={!canTap || used} onClick={() => tap(pc)}><RxLine t={pc.t} /></button>;
              })}
            </div>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. ПОКАЗ «STYLED(KOMPONENT)» — const BigButton = styled(ShopButton)` font-size: 24px; `; <BigButton>Sotib olish</BigButton>;
// курсор подъезжает к большой кнопке — hover тоже перешёл по наследству.
// =============================================================================
const S7_SH = [shopOf(SB_DEF(true), TWO), shopOf(SB_DEF(true).concat([''], BIG_DEF), TWO), shopOf(SB_DEF(true).concat([''], BIG_DEF), TWO.concat(['<BigButton>Sotib olish</BigButton>']))];
const S7_B = S7_SH.map(sproj);
function S7({ p }) {
  const c = C.s7;
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 2 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[3000, () => { sfx('pop', true); setSt((v) => Math.max(v, 1)); }], [5600, () => { sfx('ok', true); setSt(2); }]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setSt(2), wait: 400 },
    { act: () => M.go('.rx-pg button:nth-of-type(3)', 0.5, 0.55, { hand: true }), wait: M.slow + 200 },
    { act: () => hovOn(root, 'button:nth-of-type(3)', true), wait: 400 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => { hovOn(root, 'button:nth-of-type(3)', false); M.hide(); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const big = lnOf(S7_SH[2], 'const BigButton');
  const tagN = lnOf(S7_SH[2], '<BigButton>');
  const ed = st === 0 ? {} : { add: !solved ? (st === 1 ? [big, big + 1, big + 2] : [tagN]) : [], hl: st === 2 ? [big, tagN] : [] };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R11Duo code={S7_SH[st]} b={S7_B[st]} flash={st} cls="r11-s7 ms-root" croot={root} ed={ed}>
          {M.el}
        </R11Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — R1 нет import styled (белая страница, ReferenceError; на месте строки 1 пустышка); R2 backgroundColor: gold;
// внутри шаблона — кнопка не золотая; R3 <shopButton> — неизвестный тег. Сначала строка, потом исправление.
// =============================================================================
const S8_DEF = (bgLine) => ['const ShopButton = styled.button' + tick, bgLine || '  background-color: gold;', '  border-radius: 8px;', tick + ';'];
const S8_R = [
  { file: (fx) => shopOf(S8_DEF(), TWO, fx || ''), line: 1, ghost: true,
    fixes: [{ t: 'import styled' + FROM + '"styled";' }, { t: IMP_SC, ok: true }, { t: 'import Styled' + FROM + '"styled-components";' }] },
  { file: (fx) => shopOf(S8_DEF(fx || '  backgroundColor: gold;'), TWO), line: 4,
    fixes: [{ t: '  background_color: gold;' }, { t: '  "backgroundColor": gold;' }, { t: '  background-color: gold;', ok: true }] },
  { file: (fx) => shopOf(S8_DEF(), [fx ? fx.trim() : '<shopButton>Qilich</shopButton>', TWO[1]]), line: 11,
    fixes: [{ t: '      <ShopButton>Qilich</ShopButton>', ok: true }, { t: '      <shopbutton>Qilich</shopbutton>' }, { t: '      <Shopbutton>Qilich</Shopbutton>' }] }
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
  const code = R.file(fx);
  const b = useMemo(() => sproj(code), [r, phase, tryF]); // eslint-disable-line react-hooks/exhaustive-deps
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
      if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-styled')); return; }
      setR(r + 1); setPhase('line'); T.setMsg(null); if (T.lad.clear) T.lad.clear();
      sayNow(c.ask, 'think');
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
        <R11Duo code={code} b={b} flash={fixed} key={'r' + r} cls="r11-s8" dev
          ed={{ tap, edit, add: phase === 'ok' ? [R.line] : [] }}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}><span className="r5-fixln"><RxLine t={o.t.trim()} /></span></button>
              ))}
            </div>
          ) : null} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЙ STYLED-КОМПОНЕНТ — вид: Belgi (span) / Kartochka (div) / Tugma (button); поля: имя, тег, два свойства CSS, правило hover.
// Чек-лист: имя с большой буквы · обычный CSS · есть &:hover · стоит на странице.
// =============================================================================
const S9_KINDS = [
  { k: 'badge', name: 'Badge', tag: 'span', text: 'Yangi', ex: ['background: gold;', 'border-radius: 12px;', '&:hover { transform: scale(1.1); }'] },
  { k: 'card', name: 'Card', tag: 'div', text: 'Kodi Run', ex: ['background: lavender;', 'padding: 16px;', '&:hover { box-shadow: 0 4px 12px gray; }'] },
  { k: 'ibtn', name: 'IconButton', tag: 'button', text: 'Boshlash', ex: ['background: tomato;', 'color: white;', '&:hover { background: orange; }'] }
];
const ownOf = (f, text, show) => [IMP_SC, '', 'const ' + (f.name || '¤') + ' = styled.' + (f.tag || '¤') + tick, '  ' + (f.c1 || '¤'), '  ' + (f.c2 || '¤'), '  ' + (f.hv || '¤'), tick + ';', '', 'function Shop() {', '  return (', '    <div className="shop">', '      <' + (show || f.name || 'Nom') + '>' + text + '</' + (show || f.name || 'Nom') + '>', '    </div>', '  )', '}', '', EXD + 'Shop'];
const oproj = (f, text) => rxProject({ 'App.jsx': APP_SHOP.map((x) => x.replace('./components/Shop', './components/MyStyled')), [OWN]: ownOf(f, text) }, 'App.jsx', PK);
const s9Norm = (f) => ({ name: f.name.trim(), tag: f.tag.trim(), c1: f.c1.trim(), c2: f.c2.trim(), hv: f.hv.trim() });
const DECL_RE = /^([A-Za-z-]+)\s*:\s*([^;{}]+?)\s*;?$/;
function declWhy(s) {
  const m = s.match(DECL_RE);
  if (!m) return 'notCss';
  if (!rxCssOk(m[1], m[2])) return 'notCss';
  if (!/;\s*$/.test(s)) return 'semi';
  return null;
}
function s9Check(f0, kind) {
  const f = s9Norm(f0);
  if (!f.name || !f.tag || !f.c1 || !f.c2 || !f.hv) return { why: 'empty' };
  if (hasCyr(f.name + f.tag + f.c1 + f.c2 + f.hv)) return { why: 'cyr' };
  if (/`/.test(f.name + f.tag + f.c1 + f.c2 + f.hv)) return { why: 'tick' };
  if (!/^[A-Za-z_$][\w$]*$/.test(f.name)) return { why: 'name' };
  if (/^[a-z]/.test(f.name)) return { why: 'lower' };
  if (!/^[a-z][a-z0-9]*$/.test(f.tag) || !(RX_HTML.has(f.tag) || RX_SC_TAGS.has(f.tag)) || f.tag === 'title') return { why: 'tag' };
  const w1 = declWhy(f.c1) || declWhy(f.c2);
  if (w1) return { why: w1 };
  if (!/^&\s*:\s*hover/.test(f.hv)) return { why: 'noHover' };
  const hm = f.hv.match(/^&\s*:\s*hover\s*\{([^{}]*)\}\s*;?$/);
  if (!hm) return { why: 'hoverBrace' };
  const inner = hm[1].trim();
  if (!inner || inner.split(';').filter((x) => x.trim()).some((x) => declWhy(x.trim() + ';'))) return { why: 'hoverEmpty' };
  const b = oproj(f, kind.text);
  const out = (why) => ({ why, b, f });
  if (b.overlay || b.rt) return out('syntax');
  if (!nodeOf(b, (x) => x.sc === f.name)) return out('syntax');
  return out('ok');
}
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const [ki, setKi] = useState(solved ? rec.ki : null);
  const [f, setF] = useState(solved ? rec.f : { name: '', tag: '', c1: '', c2: '', hv: '' });
  const [shownF, setShownF] = useState(solved ? rec.f : null);
  const [ok, setOk] = useState(solved);
  const [stamp, setStamp] = useState(0);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const kind = ki == null ? null : S9_KINDS[ki];
  const save = () => {
    if (!canTap || !kind) return;
    const res = s9Check(f, kind);
    if (res.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (res.b) { setShownF(res.f); setStamp((n) => n + 1); }
    if (res.why !== 'ok') { T.miss(c.no[res.why], sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true);
    const own = Object.assign({ kind: kind.k, text: kind.text }, res.f);
    put({ done: true, f: res.f, ki }); store.set('r11Own', own);
    log(logOf(T, 's9', 'own-styled', { answer: own, artifact: { type: 'react-styled' } }));
    sayNow(c.ok, 'cheer');
    setTimeout(() => celebrate(), 500);
  };
  useCtrlS(canTap && !!kind, save);
  const choose = (i) => { if (!canTap || ok) return; sfx('tap', true); setKi(i); if (T.msg) T.setMsg(null); setShownF(null); };
  const b = useMemo(() => (kind && shownF ? oproj(shownF, kind.text) : null), [shownF, ki, stamp]); // eslint-disable-line react-hooks/exhaustive-deps
  const g = s9Norm(f);
  const live = [/^[A-Z][\w$]*$/.test(g.name), !!g.c1 && !!g.c2 && !declWhy(g.c1) && !declWhy(g.c2), /^&\s*:\s*hover\s*\{[^{}]*\S[^{}]*\}/.test(g.hv), !!(ok || (b && b.ok && !b.rt && !b.overlay && shownF && nodeOf(b, (x) => x.sc === shownF.name)))];
  const inp = (k2, ph, w) => (
    <input key={k2} className={'rx-in' + (T.msg ? ' is-bad' : '')} value={f[k2]} disabled={!canTap || !kind} placeholder={typeof ph === 'string' ? ph : pick(ph)} size={Math.max(w, f[k2].length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={k2} data-v={'in-' + k2}
      onChange={(e) => { const v = e.target.value.slice(0, 60); setF((o) => Object.assign({}, o, { [k2]: v })); if (T.msg) T.setMsg(null); }}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } }} />
  );
  const text = kind ? kind.text : 'Kodi Run';
  const code = ok ? ownOf(g, text) : ownOf({}, text, g.name && /^[A-Za-z_$][\w$]*$/.test(g.name) ? g.name : 'Nom');
  const edit = ok || !kind ? null : (n) => {
    if (n === 3) return <><RxLine t="const " />{inp('name', c.phName, 6)}<RxLine t=" = styled." />{inp('tag', c.phTag, 4)}<RxLine t={tick} /></>;
    if (n === 4) return <><RxLine t="  " />{inp('c1', c.phCss, 16)}</>;
    if (n === 5) return <><RxLine t="  " />{inp('c2', c.phCss, 16)}</>;
    if (n === 6) return <><RxLine t="  " />{inp('hv', c.phHover, 22)}</>;
    return null;
  };
  const shown = b || oproj({ name: 'Nom', tag: 'span', c1: 'color: inherit;', c2: 'color: inherit;', hv: '&:hover { color: inherit; }' }, text);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || (kind ? c.ask : c.askPick)} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : kind ? c.ask : c.askPick} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R11Duo code={code} b={kind ? shown : null} flash={stamp} cls="r11-s9" tabs={['App.jsx', OWN]} cur={OWN}
          before={(
            <div className="r11-kinds" translate="no">
              {S9_KINDS.map((x, i) => (
                <button key={x.k} type="button" data-v={'kind-' + x.k} className={'r11-kind' + (ki === i ? ' is-on' : '')} disabled={!canTap || ok} onClick={() => choose(i)}>
                  <b>{pick(c.kinds[x.k])}</b><code>{x.name} · {x.tag}</code>
                </button>
              ))}
            </div>
          )}
          ed={{ edit, add: ok ? [3, 4, 5, 6] : [], dirty: !ok && !!kind, cls: 'r4-tight r11-ed r4-own' }}
          under={kind ? (
            <>
              <div className="r3-row r5-row">
                <SaveBtn can={canTap} onSave={save} />
                {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no"><RxLine t={'const ' + kind.name + ' = styled.' + kind.tag + tick} />{kind.ex.map((t, i) => <RxLine key={i} t={'  ' + t} css />)}</span> : null}
              </div>
              <ul className="r3-chk r4-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
            </>
          ) : null} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки styled.teg · CSS в обратных кавычках · &:hover · styled(Komponent); компонент ученика; мост к событиям.
// =============================================================================
const E1_ROLES = [['tag', '#FA4F28'], ['tpl', '#7B5CD6'], ['hov', '#0FA38E'], ['ext', '#B45309']];
const E1_DEF = Object.assign({ kind: 'badge', text: 'Yangi', name: 'Badge', tag: 'span' }, { c1: 'background: gold;', c2: 'border-radius: 12px;', hv: '&:hover { transform: scale(1.1); }' });
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const mine = store.get('r11Own') || E1_DEF;
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x, pose: i === 0 ? 'sorry' : i === c.say.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const b = useMemo(() => oproj(mine, mine.text), []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r11-end">
          <div className="r11-end-row">
            <RxEditor code={ownOf(mine, mine.text).slice(0, 7)} tabs={[OWN]} cur={OWN} hl={[3, 6]} cls="r4-tight r11-ed" />
            <RxChrome b={b} css={R11_CSS} cls="r3-end-br r11-br" />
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
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'SHOW', Comp: S7 },
  { id: 's8', code: 'LEVEL-3', Comp: S8 },
  { id: 's9', code: 'LEVEL-4', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
