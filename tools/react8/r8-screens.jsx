// =============================================================================
// ЭКРАНЫ УРОКА 8 КУРСА REACT «Props и повторное использование» (15.12.2026). Решение — docs/resheniya-react/urok-08.md.
// Сцена — три колонки, как в Уроке 7: App.jsx → файл компонента (HeroCard, Panel, ShopButton, Box) → окно Chrome localhost:5173.
// Движок курса (tools/rxengine) с Урока 8 знает короткую запись параметра { name, power } и children — содержимое тега компонента;
// ответы как у живых Vite 8 + React 19 (сверено 15.12.2026): { name } без power — «power is not defined», (name, power) — объект
// целиком, Panel(children) — «found: object with keys {children}», «{ name power }» — Oxc «Expected `,` or `}`».
// В строках кода слова «export default» и «from» собраны по частям (EXD, FROM): сборщик урока ищет их в тексте файла.
// =============================================================================
const EXD = 'export def' + 'ault ';
const FROM = ' fr' + 'om ';
const imp = (clause, path) => 'import ' + clause + FROM + "'" + path + "'";
const R8_CSS = ".list { display: flex; flex-wrap: wrap; gap: 6px; align-items: flex-start; font-family: Arial, sans-serif; } .card { display: inline-block; min-width: 58px; padding: 6px 8px; border: 2px solid #FA4F28; border-radius: 12px; background: #FFF4EF; text-align: center; } .card img { width: 34px; height: 34px; } .card h2 { margin: 3px 0 1px; font-size: 15px; min-height: 18px; } .card p { margin: 1px 0 0; font-size: 12px; color: #444; min-height: 15px; } .card small { display: block; margin-top: 2px; font-size: 11px; color: #C2410C; } .panel, .box { flex: 1 1 100%; box-sizing: border-box; padding: 7px 11px; border-radius: 12px; min-height: 48px; } .panel { border: 2px solid #7B5CD6; background: #F6F2FF; } .panel h3 { margin: 0 0 4px; font-size: 13px; color: #5B3FB3; text-transform: uppercase; letter-spacing: .04em; } .panel p, .box p { margin: 2px 0; font-size: 14px; } .panel img { width: 34px; height: 34px; vertical-align: middle; } .box { border: 2px solid #0FA38E; background: #EFFBF8; font-size: 14px; } .box h3 { margin: 0 0 4px; font-size: 15px; color: #0B7A6A; min-height: 18px; } .list button { font: 700 13px Arial, sans-serif; padding: 8px 12px; border-radius: 10px; border: 2px solid #A8A8A8; background: #EEE; color: #333; } .list button.buy { background: #12A150; border-color: #0E7F3F; color: #fff; } .list button.sell { background: #E5484D; border-color: #B4262B; color: #fff; }";
const HC = 'components/HeroCard.jsx';
const PN = 'components/Panel.jsx';
const SB = 'components/ShopButton.jsx';
const BX = 'components/Box.jsx';
const IMP_HC = imp('HeroCard', './components/HeroCard');
const IMP_PN = imp('Panel', './components/Panel');
const IMP_SB = imp('ShopButton', './components/ShopButton');
const IMP_BX = imp('Box', './components/Box');
const HEROES = [['Kodi', 90], ['Robo', 75], ['Zap', 60]];
const appOf = (tags, imps) => ["import './App.css'"].concat(imps || [IMP_HC], ['', 'function App() {', '  return (', '    <div className="list">'], tags.map((t) => '      ' + t), ['    </div>', '  )', '}', '', EXD + 'App']);
const hT = (n, pw) => '<HeroCard name="' + n + '" power={' + pw + '} />';
const HTAGS = HEROES.map(([n, pw]) => hT(n, pw));
// Карточка из пяти props (S1, S2) и простая карточка (с S3).
const hcLong = (short) => {
  const r = (k) => (short ? k : 'props.' + k);
  return ['function HeroCard(' + (short ? '{ name, power }' : 'props') + ') {', '  return (', '    <div className="card">', '      <img src="/kodi.png" alt={' + r('name') + '} />', '      <h2>{' + r('name') + '}</h2>', '      <p>Kuch: {' + r('power') + '}</p>', '      <p>Bonus: {' + r('power') + ' + 10}</p>', '      <small>{' + r('name') + '} tayyor!</small>', '    </div>', '  )', '}', '', EXD + 'HeroCard'];
};
const hcD = (param, h2, p) => ['function HeroCard(' + param + ') {', '  return (', '    <div className="card">', '      <img src="/kodi.png" alt="Kodi" />', '      <h2>' + (h2 == null ? '{name}' : h2) + '</h2>', '      <p>' + (p == null ? 'Kuch: {power}' : p) + '</p>', '    </div>', '  )', '}', '', EXD + 'HeroCard'];
const pnOf = (param, inner) => ['function Panel(' + param + ') {', '  return (', '    <div className="panel">', '      <h3>Yangiliklar</h3>'].concat(inner != null ? ['      ' + inner] : [], ['    </div>', '  )', '}', '', EXD + 'Panel']);
const pBlock = (txt) => ['<Panel>', '  <p>' + txt + '</p>', '</Panel>'];
const NEWS = 'Yangi qahramon: Uchqun!';
const proj = (files) => rxProject(files);
const lnOf = (lines, s, from) => lines.findIndex((x, i) => i >= (from || 0) && x.indexOf(s) >= 0) + 1;
const hasCyr = (t) => rxCyr(t);
// Кириллица только в коде: тексты в кавычках и между тегами ученик может писать на своём языке.
const cyrCode = (t) => hasCyr(String(t).replace(/"[^"]*"|'[^']*'/g, '').replace(/>[^<]*</g, '><'));
const textOfEl = (nd) => (nd ? rxTextOf(nd).trim() : null);
function elsOf(b, cls) {
  const out = [];
  const walk = (nd) => {
    if (!nd || (nd.t !== 'el' && nd.t !== 'frag' && nd.t !== 'comp')) return;
    if (nd.t === 'el') { const c = nd.attrs.find((a) => a.name === 'className'); if (c && c.value === cls) { out.push(nd); return; } }
    nd.kids.forEach(walk);
  };
  if (b && b.ok && !b.rt && b.tree) walk(b.tree);
  return out;
}
const cardsOf = (b) => elsOf(b, 'card').map((nd) => ({ h: textOfEl(rxFind(nd, 'h2')) || '', p: textOfEl(rxFind(nd, 'p')) || '' }));
// Рамки Panel и Box: { h — заголовок h3, inner — всё остальное внутри }.
const framesOf = (b, cls) => elsOf(b, cls).map((nd) => { const h = textOfEl(rxFind(nd, 'h3')) || ''; const all = rxTextOf(nd).trim(); return { h, inner: all.slice(all.indexOf(h) + h.length).trim() }; });
const unwrap = (v) => { const m = /^\{([\s\S]*)\}$/.exec(v.trim()); return (m ? m[1] : v).trim(); };

// Сцена из трёх колонок (как в Уроке 7): App.jsx, файл компонента (вкладки), Chrome.
function R8Tri({ app, comp, compTabs, cur, b, appEd, compEd, under, flash, cls, dev, stack }) {
  if (stack) return (
    // Длинные строки (кнопки лавки): оба файла друг под другом слева, окно Chrome справа.
    <div className={'kz-scene r7-tri r8-tri r8-stack' + (cls ? ' ' + cls : '')}>
      <div className="r3-col r7-c">
        <RxEditor code={app} tabs={['App.jsx']} cls="r4-tight r7-ed" {...(appEd || {})} />
        <RxEditor code={comp} tabs={compTabs || [HC]} cur={cur || (compTabs || [HC])[0]} cls="r4-tight r7-ed" {...(compEd || {})} />
        {under || null}
      </div>
      <RxChrome b={b} css={R8_CSS} dev={dev !== false} devTab="console" flash={flash} cls="r7-br" />
    </div>
  );
  return (
    <div className={'kz-scene r7-tri r8-tri' + (cls ? ' ' + cls : '')}>
      <div className="r3-col r7-c">
        <RxEditor code={app} tabs={['App.jsx']} cls="r4-tight r7-ed" {...(appEd || {})} />
        {under || null}
      </div>
      <div className="r3-col r7-c">
        <RxEditor code={comp} tabs={compTabs || [HC]} cur={cur || (compTabs || [HC])[0]} cls="r4-tight r7-ed" {...(compEd || {})} />
      </div>
      <RxChrome b={b} css={R8_CSS} dev={dev !== false} devTab="console" flash={flash} cls="r7-br" />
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

// =============================================================================
// S1. КРЮЧОК — в HeroCard пять раз props точка; потом Коди делает рамку Panel и пишет в неё новость. «Saqlash» — рамка пустая.
// =============================================================================
const S1_A0 = appOf(HTAGS);
const S1_A1 = appOf(HTAGS.concat(pBlock(NEWS)), [IMP_HC, IMP_PN]);
const S1_PN = pnOf('', null);
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 1 : 0);
  const [saved, setSaved] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'think' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setSt(1); } },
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
  const app = st ? S1_A1 : S1_A0;
  const comp = st ? S1_PN : hcLong(false);
  const files = saved ? { 'App.jsx': S1_A1, [HC]: hcLong(false), [PN]: S1_PN } : { 'App.jsx': S1_A0, [HC]: hcLong(false) };
  const b = useMemo(() => proj(files), [saved]); // eslint-disable-line react-hooks/exhaustive-deps
  const ask = saved ? c.askDone : canTap ? c.ask : c.askWait;
  const p0 = lnOf(app, '<Panel>');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} />
        <R8Tri app={app} comp={comp} compTabs={[HC, PN]} cur={st ? PN : HC} b={b} flash={saved}
          appEd={{ dirty: st === 1 && !saved, add: st === 1 && !saved ? [3, p0, p0 + 1, p0 + 2] : [], hl: saved ? [p0 + 1] : [] }}
          compEd={{ hl: st ? [3, 4] : [4, 5, 6, 7, 8] }}
          under={<div className="r3-row"><SaveBtn can={canTap} onSave={save} /></div>} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ — HeroCard(props) → HeroCard({ name, power }); в JSX {props.name} → {name}. Сначала меняется скобка (файл не сохранён,
// страница прежняя), потом JSX и «сохранение» — карточки те же.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 2 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('ok', true); setSt(2); } },
    { say: [{ text: c.say[1], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  useAt(!solved, [[3200, () => { sfx('pop', true); setSt((x) => Math.max(x, 1)); }]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const long = hcLong(false), short = hcLong(true);
  const comp = st >= 2 ? short : st === 1 ? [short[0]].concat(long.slice(1)) : long;
  const app = appOf(HTAGS);
  const b = useMemo(() => proj({ 'App.jsx': app, [HC]: st >= 2 ? short : long }), [st]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R8Tri app={app} comp={comp} b={b} flash={st >= 2}
          appEd={{ hl: [7, 8, 9] }}
          compEd={{ dirty: st === 1, add: solved ? [] : st === 1 ? [1] : st === 2 ? [4, 5, 6, 7, 8] : [], hl: st >= 2 ? [1, 4, 5, 6, 7, 8] : [1] }} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОЛЕ — R1 function HeroCard(¤) — всё содержимое скобок, ответ { name, power }; R2 <p>Kuch: {¤}</p> → power.
// Скрытый прогон — те же теги с другими именами и силой.
// =============================================================================
const S3_APP = appOf(HTAGS);
const S3_HID = appOf([hT('Bars', 33), hT('Lola', 44)]);
function s3Check(v0, r) {
  let v = v0.trim().replace(/;\s*$/, '').trim();
  if (r === 0 && /^\(([\s\S]*)\)$/.test(v)) v = v.slice(1, -1).trim();
  if (!v) return { why: 'empty' };
  if (hasCyr(v)) return { why: 'cyr' };
  if (r === 0) {
    const comp = hcD(v);
    const b = proj({ 'App.jsx': S3_APP, [HC]: comp });
    if (b.overlay) return { why: /Expected `,` or `[}\)]` but found `Identifier`/.test(b.overlay) ? 'comma' : 'other', b, v };
    const cs = cardsOf(b);
    const okOf = (bb, hs) => { const x = cardsOf(bb); return x.length === hs.length && x.every((k, i) => k.h === hs[i][0] && k.p === 'Kuch: ' + hs[i][1]); };
    if (!b.rt && okOf(b, HEROES) && okOf(proj({ 'App.jsx': S3_HID, [HC]: comp }), [['Bars', 33], ['Lola', 44]])) return { why: 'ok', b, v };
    const pk = rxParamOf(v);
    if (b.rt) {
      if (/Objects are not valid/.test(b.rt.text)) return { why: 'noBraces', b, v };
      if (/power is not defined/.test(b.rt.text)) {
        if (pk.kind === 'ids' && pk.items.length === 1 && pk.items[0].n === 'props') return { why: 'whole', b, v };
        if (pk.kind === 'obj' && pk.items.some((it) => it.n === 'name')) return { why: 'oneOnly', b, v };
        return { why: 'otherName', b, v };
      }
      return { why: 'other', b, v };
    }
    if (cs.length && cs.every((k) => !k.h)) return { why: pk.kind === 'obj' && pk.items.some((it) => it.n === 'power') ? 'noName' : 'otherName', b, v };
    return { why: 'other', b, v };
  }
  const b = proj({ 'App.jsx': S3_APP, [HC]: hcD('{ name, power }', null, 'Kuch: {' + v + '}') });
  if (b.overlay) return { why: 'other2', b, v };
  if (b.rt) {
    if (/Objects are not valid/.test(b.rt.text)) return { why: 'braces', b, v };
    if (/props is not defined/.test(b.rt.text)) return { why: 'propsDot', b, v };
    if (/is not defined/.test(b.rt.text)) return { why: 'otherName', b, v };
    return { why: 'other2', b, v };
  }
  const ps = cardsOf(b).map((k) => k.p);
  if (ps.join('|') === HEROES.map(([, pw]) => 'Kuch: ' + pw).join('|')) {
    const bh = proj({ 'App.jsx': S3_HID, [HC]: hcD('{ name, power }', null, 'Kuch: {' + v + '}') });
    if (cardsOf(bh).map((k) => k.p).join('|') === 'Kuch: 33|Kuch: 44') return { why: 'ok', b, v };
    return { why: 'byHand', b, v };
  }
  if (ps.join('|') === HEROES.map(([n]) => 'Kuch: ' + n).join('|')) return { why: 'wrongKey', b, v };
  if (ps[0] && ps.every((x) => x === ps[0])) return { why: 'byHand', b, v };
  return { why: 'other2', b, v };
}
function S3({ p }) {
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? 'power' : '');
  const [shown, setShown] = useState(solved ? 'power' : null);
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
    if (res.b) setShown(res.v);
    if (res.why !== 'ok') { T.miss(c.no[res.why], sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true); sayNow(c.ok, 'cheer');
    if (r === 0) {
      tm.current = setTimeout(() => { setR(1); setVal(''); setShown(null); setOk(false); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); }, reduceMotion() ? 300 : 2600);
    } else {
      put({ done: true });
      log(logOf(T, 's3', 'gap-destructure', { answer: val.trim() }));
    }
  };
  // R1: до ответа страница прежняя (props); R2: сила ещё не выведена.
  const comp = r === 0 ? (shown == null ? hcD('props', '{props.name}', 'Kuch: {props.power}') : hcD(shown)) : hcD('{ name, power }', null, shown == null ? 'Kuch: ' : 'Kuch: {' + shown + '}');
  const b = useMemo(() => proj({ 'App.jsx': S3_APP, [HC]: comp }), [shown, r]); // eslint-disable-line react-hooks/exhaustive-deps
  const field = (
    <input ref={inRef} className={'rx-in' + (T.msg ? ' is-bad' : '')} value={val} disabled={!canTap} size={Math.max(r === 0 ? 14 : 6, val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label="code" data-v="in"
      onChange={(e) => { setVal(e.target.value.slice(0, 40)); if (T.msg) T.setMsg(null); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } }} />
  );
  const compLines = r === 0 ? (ok ? hcD('{ name, power }') : hcD('¤')) : (ok ? hcD('{ name, power }') : hcD('{ name, power }', null, 'Kuch: {¤}'));
  const edit = ok ? null : r === 0 ? (n) => (n === 1 ? slotLine('function HeroCard(¤) {', field) : null) : (n) => (n === 6 ? slotLine('      <p>Kuch: {¤}</p>', field) : null);
  const sample = r === 0 ? 'function HeroCard({ name, power }) {' : '<p>Kuch: {power}</p>';
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R8Tri app={S3_APP} comp={compLines} b={b} flash={shown} key={'r' + r}
          appEd={{ hl: [7, 8, 9] }}
          compEd={{ edit, dirty: !ok, add: ok ? [r === 0 ? 1 : 6] : [], hl: r === 0 ? [5, 6] : [1] }}
          under={<CheckRow can={canTap} onCheck={check} sample={sample} show={T.lad.lv >= 3 && !ok} />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: { name } и {power} → белая страница; { power, name } — порядок не важен;
// (name) и {name} → объект целиком, белая страница. Верный вариант считает движок.
// =============================================================================
const s4Hc = (param, h2, pl) => ['function HeroCard(' + param + ') {', '  return (', '    <div className="card">', '      <h2>' + h2 + '</h2>'].concat(pl ? ['      <p>' + pl + '</p>'] : [], ['    </div>', '  )', '}', '', EXD + 'HeroCard']);
const s4App = (t) => [IMP_HC, '', 'function App() {', '  return (', '    ' + t, '  )', '}', '', EXD + 'App'];
const W = 'white';
const S4_R = [
  { a: { c: s4Hc('{ name }', '{name}', 'Kuch: {power}'), t: hT('Kodi', 90), opts: [{ h: 'Kodi', p: 'Kuch: 90' }, W, { h: 'Kodi', p: 'Kuch:' }] },
    t: { c: s4Hc('{ name }', '{name}', 'Tanga: {coins}'), t: '<HeroCard name="Robo" coins={5} />', opts: [{ h: 'Robo', p: 'Tanga:' }, { h: 'Robo', p: 'Tanga: 5' }, W] } },
  { a: { c: s4Hc('{ power, name }', '{name}', 'Kuch: {power}'), t: hT('Kodi', 90), opts: [W, { h: '90', p: 'Kuch: Kodi' }, { h: 'Kodi', p: 'Kuch: 90' }] },
    t: { c: s4Hc('{ coins, name }', '{name}', 'Tanga: {coins}'), t: '<HeroCard name="Robo" coins={5} />', opts: [{ h: 'Robo', p: 'Tanga: 5' }, W, { h: '5', p: 'Tanga: Robo' }] } },
  { a: { c: s4Hc('name', '{name}'), t: hT('Kodi', 90), opts: [{ h: 'Kodi', p: '' }, W, { h: '90', p: '' }] },
    t: { c: s4Hc('power', 'Robo', 'Kuch: {power}'), t: hT('Robo', 75), opts: [{ h: 'Robo', p: 'Kuch: 75' }, { h: 'Robo', p: 'Kuch:' }, W] } }
];
function R8Mini({ o }) {
  const pick = usePick();
  if (o === W) return <div className="r5-mini r6-mini-white"><span className="r6-mini-con"><RxErrIco />Uncaught Error</span></div>;
  return (
    <div className="r5-mini r7-mini">
      <div className="r7-mc">
        <b className={o.h ? '' : 'is-empty'}>{o.h || pick(C.s4.empty)}</b>
        {o.p ? <span className={/:\s*$/.test(o.p) ? 'is-emptyv' : ''}>{o.p}</span> : null}
      </div>
    </div>
  );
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
  const app = s4App(Q.t);
  const real = useMemo(() => proj({ 'App.jsx': app, [HC]: Q.c }), [r, twin]); // eslint-disable-line react-hooks/exhaustive-deps
  const rc = real.rt || real.overlay ? W : (cardsOf(real)[0] || { h: '', p: '' });
  const ri = Q.opts.findIndex((o) => (o === W ? rc === W : rc !== W && o.h === rc.h && (o.p || '').trim() === (rc.p || '').trim()));
  const next = () => {
    if (r + 1 >= S4_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i);
    if (!twin) log({ screenId: 's4', type: 'predict-destructure', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i, round: r + 1 });
    if (ok) { sfx('ok', true); sayNow(c.right, 'cheer'); tm.current.push(setTimeout(next, reduceMotion() ? 300 : 2400)); return; }
    miss.current += 1; const m = zwN(c.no, miss.current);
    sfx('soft', true); setMsg(m); sayNow(m, 'explain');
    tm.current.push(setTimeout(() => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); } }, reduceMotion() ? 400 : 3800));
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg} />
        <div className="kz-scene r3-pred r6-pred r7-pred">
          <div className="r6-two">
            <RxEditor code={app} tabs={['App.jsx']} cur="App.jsx" hl={[5]} cls="r4-tight r7-ed" />
            <RxEditor code={Q.c} tabs={[HC]} cur={HC} hl={[1]} cls="r4-tight r7-ed" />
          </div>
          <div className="r3-opts r5-opts">
            {Q.opts.map((o, i) => (
              <div key={r + ':' + twin + ':' + i} role="button" data-v={i} tabIndex={!canTap || ans !== null || done ? -1 : 0} aria-disabled={!canTap || ans !== null || done}
                className={'r3-opt r5-opt r6-opt' + (ans === i ? (i === ri ? ' is-ok' : ' is-bad') : '')}
                onClick={() => choose(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(i); } }}>
                <span className="r3-opt-bar"><i /><i /><i /><b>localhost:5173</b></span>
                <R8Mini o={o} />
                {o === W ? <span className="r6-opt-t">{pick(c.white)}</span> : null}
              </div>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПОКАЗ «ОДНА КНОПКА — МНОГО ДЕЛ» — ShopButton({ text, price }) ×3; потом prop kind → className={kind}: зелёная и красная.
// =============================================================================
const sbOf = (kind) => ['function ShopButton({ text, price' + (kind ? ', kind' : '') + ' }) {', '  return (', '    <button' + (kind ? ' className={kind}' : '') + '>{text}: {price} tanga</button>', '  )', '}', '', EXD + 'ShopButton'];
const S5_ITEMS = [['Qilich', 50, 'buy'], ['Qalqon', 40, 'buy'], ['Eski etik', 10, 'sell']];
const sbTag = (t, pr, kind) => '<ShopButton text="' + t + '" price={' + pr + '}' + (kind ? ' kind="' + kind + '"' : '') + ' />';
const s5App = (kind) => appOf(S5_ITEMS.map(([t, pr, k]) => sbTag(t, pr, kind ? k : null)), [IMP_SB]);
function S5({ p }) {
  const c = C.s5;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 2 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setSt(1); } },
    { say: [{ text: c.say[1], pose: 'smile' }] },
    { act: () => { setSt((x) => { if (x < 2) sfx('ok', true); return 2; }); put({ done: true }); } }
  ] });
  useAt(!solved && demo.idx === 1, [[3600, () => { sfx('ok', true); setSt((x) => Math.max(x, 2)); }]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const app = s5App(st >= 2);
  const comp = sbOf(st >= 1);
  const b = useMemo(() => proj({ 'App.jsx': app, [SB]: comp }), [st]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R8Tri stack app={app} comp={comp} compTabs={[SB]} b={b} flash={st}
          appEd={{ add: !solved && st === 2 ? [7, 8, 9] : [], hl: [7, 8, 9] }}
          compEd={{ add: !solved && st === 1 ? [1, 3] : [], hl: st >= 1 ? [1, 3] : [1] }} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОКАЗ children — Panel пустая; Panel({ children }) и {children} внутри div — новость появилась; вторая Panel с картинкой.
// =============================================================================
const S6_A2 = appOf(pBlock(NEWS).concat(['<Panel>', '  <img src="/kodi.png" alt="Kodi" />', '  <p>Kodi yangi kartochka oldi</p>', '</Panel>']), [IMP_PN]);
function S6({ p }) {
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 3 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'curious' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('ok', true); setSt((x) => Math.max(x, 2)); } },
    { say: [{ text: c.say[1], pose: 'smile' }] },
    { act: () => { setSt(3); put({ done: true }); } }
  ] });
  useAt(!solved, [[3800, () => { sfx('pop', true); setSt((x) => Math.max(x, 1)); }]]);
  useAt(!solved && demo.idx === 1, [[5600, () => { sfx('pop', true); setSt((x) => Math.max(x, 3)); }]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const app = st >= 3 ? S6_A2 : appOf(pBlock(NEWS), [IMP_PN]);
  const comp = pnOf(st >= 1 ? '{ children }' : '', st >= 2 ? '{children}' : null);
  const saved = st === 1 ? pnOf('', null) : comp;
  const b = useMemo(() => proj({ 'App.jsx': app, [PN]: saved }), [st]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R8Tri app={app} comp={comp} compTabs={[PN]} b={b} flash={st === 1 ? 0 : st}
          appEd={{ add: !solved && st === 3 ? [10, 11, 12, 13] : [], hl: [7, 8, 9] }}
          compEd={{ dirty: st === 1, add: !solved && st === 1 ? [1] : !solved && st === 2 ? [5] : [], hl: st >= 2 ? [1, 5] : [] }} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. ПОЛЕ — R1 {¤} внутри рамки Panel → children (скрытый прогон с другой новостью); R2 в App вторая Panel целиком — своя новость
// между тегами (причины: атрибут вместо содержимого, тег закрылся сам).
// =============================================================================
const S7_A1 = appOf(pBlock(NEWS), [IMP_PN]);
const S7_HID = appOf(pBlock('Sirli xabar'), [IMP_PN]);
const s7App2 = (line) => appOf(pBlock(NEWS).concat([line]), [IMP_PN]);
const S7_PN = pnOf('{ children }', '{children}');
function s7Check(v0, r) {
  const v = v0.trim().replace(/;\s*$/, '').trim();
  if (!v) return { why: 'empty' };
  if (r === 0) {
    if (hasCyr(v)) return { why: 'cyr' };
    const comp = pnOf('{ children }', '{' + v + '}');
    const b = proj({ 'App.jsx': S7_A1, [PN]: comp });
    if (b.overlay) return { why: 'other2', b, v };
    if (b.rt) {
      if (/Objects are not valid/.test(b.rt.text)) return { why: 'braces', b, v };
      if (/props is not defined/.test(b.rt.text)) return { why: 'props', b, v };
      if (/child\w* is not defined/i.test(b.rt.text)) return { why: 'caseKey', b, v };
      return { why: 'other2', b, v };
    }
    const f = framesOf(b, 'panel')[0];
    const fh = framesOf(proj({ 'App.jsx': S7_HID, [PN]: comp }), 'panel')[0];
    if (f && f.inner === NEWS && fh && fh.inner === 'Sirli xabar') return { why: 'ok', b, v };
    if (f && f.inner) return { why: 'byHand', b, v };
    return { why: 'other2', b, v };
  }
  if (cyrCode(v)) return { why: 'cyr' };
  if (!/^<\s*Panel\b/.test(v)) return { why: 'noPanel' };
  const b = proj({ 'App.jsx': s7App2(v), [PN]: S7_PN });
  if (b.overlay) return { why: 'other', b, v };
  if (b.rt) return { why: 'other', b, v };
  const f = framesOf(b, 'panel')[1];
  const self = /\/\s*>\s*$/.test(v) && !/<\/\s*Panel\s*>/.test(v);
  if (!f) return { why: 'other', b, v };
  if (!f.inner) return { why: self ? (/^<\s*Panel\s+[A-Za-z]/.test(v) ? 'attr' : 'selfClose') : 'noNews', b, v };
  if (f.inner === NEWS) return { why: 'same', b, v };
  return { why: 'ok', b, v };
}
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? rec.line : '');
  const [shown, setShown] = useState(solved ? rec.line : null);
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
    const res = s7Check(val, r);
    if (res.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (res.b) setShown(res.v);
    if (res.why !== 'ok') { T.miss(c.no[res.why], sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true); sayNow(c.ok, 'cheer');
    if (r === 0) {
      tm.current = setTimeout(() => { setR(1); setVal(''); setShown(null); setOk(false); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); }, reduceMotion() ? 300 : 2600);
    } else {
      put({ done: true, line: res.v });
      log(logOf(T, 's7', 'gap-children', { answer: res.v }));
    }
  };
  const files = r === 0 ? { 'App.jsx': S7_A1, [PN]: shown == null ? pnOf('{ children }', null) : pnOf('{ children }', '{' + shown + '}') } : { 'App.jsx': shown == null ? S7_A1 : s7App2(shown), [PN]: S7_PN };
  const b = useMemo(() => proj(files), [shown, r]); // eslint-disable-line react-hooks/exhaustive-deps
  const field = (
    <input ref={inRef} className={'rx-in' + (T.msg ? ' is-bad' : '')} value={val} disabled={!canTap} placeholder={r === 1 ? pick(c.ph) : undefined} size={Math.max(r === 0 ? 9 : 24, val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label="code" data-v="in"
      onChange={(e) => { setVal(e.target.value.slice(0, 80)); if (T.msg) T.setMsg(null); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } }} />
  );
  const appLines = r === 0 ? S7_A1 : ok ? s7App2(val.trim()) : s7App2('¤');
  const compLines = r === 0 ? (ok ? S7_PN : pnOf('{ children }', '{¤}')) : S7_PN;
  const nl = appLines.length - 5;
  const editA = r === 1 && !ok ? (n) => (n === nl ? slotLine('      ¤', field) : null) : null;
  const editC = r === 0 && !ok ? (n) => (n === 5 ? slotLine('      {¤}', field) : null) : null;
  const sample = r === 0 ? '{children}' : '<Panel><p>Bugun turnir!</p></Panel>';
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R8Tri app={appLines} comp={compLines} compTabs={[PN]} b={b} flash={shown} key={'r' + r} cls="r8-s7"
          appEd={{ edit: editA, dirty: r === 1 && !ok, add: ok && r === 1 ? [nl] : [], hl: r === 0 ? [7, 8, 9] : [8] }}
          compEd={{ edit: editC, dirty: r === 0 && !ok, add: ok && r === 0 ? [5] : [], hl: r === 0 ? [1] : [1, 5] }}
          under={<CheckRow can={canTap} onCheck={check} sample={sample} show={T.lad.lv >= 3 && !ok} />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — R1 function Panel(children) — объект целиком; R2 <Panel /> и новость рядом снаружи; R3 {props.text} при
// ({ text }). Обе колонки кода нажимаются: сначала строка, потом исправление.
// =============================================================================
const sb8 = (line) => ['function ShopButton({ text }) {', '  return (', '    ' + line, '  )', '}', '', EXD + 'ShopButton'];
const S8_R = [
  { file: PN, comp: (fx) => [fx || 'function Panel(children) {'].concat(S7_PN.slice(1)), app: () => S7_A1,
    bad: 'comp', line: 1, fixes: [{ t: 'function Panel({ children }) {', ok: true }, { t: 'function Panel(Children) {' }, { t: 'function Panel({ child }) {' }], show: (t) => t },
  { file: PN, comp: () => S7_PN, app: (fx) => appOf(pBlock(NEWS).concat([fx || '<Panel /><p>Zap keldi!</p>']), [IMP_PN]),
    bad: 'app', find: 'Zap', fixes: [{ t: '<Panel><p>Zap keldi!</p></Panel>', ok: true }, { t: '<Panel text="Zap keldi!" />' }, { t: '<Panel></Panel><p>Zap keldi!</p>' }], show: (t) => t },
  { file: SB, comp: (fx) => sb8(fx || '<button>{props.text}</button>'), app: () => appOf(['<ShopButton text="Qilich" />', '<ShopButton text="Qalqon" />'], [IMP_SB]),
    bad: 'comp', line: 3, fixes: [{ t: '<button>{text}</button>', ok: true }, { t: '<button>{props.Text}</button>' }, { t: '<button>{"text"}</button>' }], show: (t) => t }
];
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
  const comp = R.bad === 'comp' ? R.comp(fx) : R.comp();
  const app = R.bad === 'app' ? R.app(fx) : R.app();
  const b = useMemo(() => proj({ 'App.jsx': app, [R.file]: comp }), [r, phase, tryF]); // eslint-disable-line react-hooks/exhaustive-deps
  const badN = R.bad === 'comp' ? R.line : lnOf(app, R.find);
  const onLine = (side) => (n) => {
    if (!canTap || phase !== 'line') return;
    sfx('tap', true);
    if (side === R.bad && n === badN) { T.hit(); setPhase('fix'); return; }
    T.miss(c.no.below, sayNow);
  };
  const onFix = (i) => {
    if (!canTap || phase !== 'fix') return;
    if (!R.fixes[i].ok) { setTryF(i); T.miss(c.no.fix, sayNow); return; }
    T.hit(); sfx('ok', true); setTryF(null); setPhase('ok'); sayNow(c.ok, 'cheer');
    tm.current = setTimeout(() => {
      if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-children')); return; }
      setR(r + 1); setPhase('line'); T.setMsg(null); if (T.lad.clear) T.lad.clear();
      sayNow(c.ask, 'explain');
    }, reduceMotion() ? 300 : 2600);
  };
  const tapOf = (side) => ({ on: phase === 'line' || (phase === 'fix' && side === R.bad), can: canTap && phase === 'line', pick: phase === 'fix' && side === R.bad ? badN : null, onLine: onLine(side) });
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !!T.msg} />
        <R8Tri app={app} comp={comp} compTabs={[R.file]} b={b} flash={fixed} key={'r' + r}
          appEd={{ tap: tapOf('app'), add: phase === 'ok' && R.bad === 'app' ? [badN] : [] }}
          compEd={{ tap: tapOf('comp'), add: phase === 'ok' && R.bad === 'comp' ? [badN] : [] }}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}><span className="r5-fixln"><RxLine t={R.show(o.t)} /></span></button>
              ))}
            </div>
          ) : null} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЯ РАМКА — Box({ title, children }): ученик пишет title в h3 и children в рамку, в App — две строки <Box title="…">…</Box>.
// Скрытый прогон — третий <Box title="Sir">Yashirin</Box>.
// =============================================================================
const bxOf = (h, cc) => ['function Box({ title, children }) {', '  return (', '    <div className="box">', '      <h3>{' + h + '}</h3>', '      {' + cc + '}', '    </div>', '  )', '}', '', EXD + 'Box'];
const s9App = (b1, b2, b3) => appOf([b1, b2].concat(b3 ? [b3] : []), [IMP_BX]);
const s9Tag = (v) => v.trim().replace(/;\s*$/, '').trim();
const boxIn = (v) => { const m = /^<\s*Box\b[^>]*>([\s\S]*)<\/\s*Box\s*>$/.exec(v); return m ? m[1].replace(/<[^>]*>/g, '').trim() : ''; };
const boxTitle = (v) => { const m = /^<\s*Box\b[^>]*\btitle\s*=\s*("([^"]*)"|'([^']*)')/.exec(v); return m ? (m[2] != null ? m[2] : m[3]) : ''; };
function s9Check(f0) {
  const f = { h: unwrap(f0.h), c: unwrap(f0.c), b1: s9Tag(f0.b1), b2: s9Tag(f0.b2) };
  if (!f.h || !f.c || !f.b1 || !f.b2) return { why: 'empty' };
  if (hasCyr(f.h + f.c) || cyrCode(f.b1) || cyrCode(f.b2)) return { why: 'cyr' };
  if (![f.b1, f.b2].every((x) => /^<\s*Box\b/.test(x))) return { why: 'noBox' };
  const comp = bxOf(f.h, f.c);
  const b = proj({ 'App.jsx': s9App(f.b1, f.b2), [BX]: comp });
  if (b.overlay) return { why: 'other', b, f };
  if (b.rt) {
    if (/props is not defined/.test(b.rt.text)) return { why: 'propsDot', b, f };
    if (/child\w* is not defined/i.test(b.rt.text)) return { why: 'caseKey', b, f };
    return { why: 'other', b, f };
  }
  const self = (x) => /\/\s*>\s*$/.test(x) && !/<\/\s*Box\s*>/.test(x);
  if ([f.b1, f.b2].some(self)) return { why: [f.b1, f.b2].some((x) => self(x) && /^<\s*Box\s+[A-Za-z]/.test(x) && !/^<\s*Box\s+title\s*=\s*["'][^"']*["']\s*\/>$/.test(x)) ? 'attr' : 'selfClose', b, f };
  const fs = framesOf(b, 'box');
  if (fs.length < 2) return { why: 'other', b, f };
  if (fs.some((x) => !x.h)) return { why: 'noTitle', b, f };
  if (fs.some((x) => !x.inner || x.inner === x.h)) return { why: 'noChildren', b, f };
  const fh = framesOf(proj({ 'App.jsx': s9App(f.b1, f.b2, '<Box title="Sir">Yashirin</Box>'), [BX]: comp }), 'box')[2];
  if (!fh || fh.h !== 'Sir' || fh.inner !== 'Yashirin') return { why: 'byHand', b, f };
  if (fs[0].h === fs[1].h || fs[0].inner === fs[1].inner) return { why: 'same', b, f };
  return { why: 'ok', b, f };
}
const S9_SAY = { propsDot: () => C.s3.no.propsDot, caseKey: () => C.s7.no.caseKey, attr: () => C.s7.no.attr, selfClose: () => C.s7.no.selfClose };
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const empty = { h: '', c: '', b1: '', b2: '' };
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
    const res = s9Check(f);
    if (res.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (res.b) { setShownF(f); setStamp((n) => n + 1); }
    if (res.why !== 'ok') { T.miss(c.no[res.why] || S9_SAY[res.why](), sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true);
    const fg = res.f;
    put({ done: true, f: fg }); store.set('r8Box', fg);
    log(logOf(T, 's9', 'own-children', { answer: fg, artifact: { type: 'react-children' } }));
    sayNow(c.ok, 'cheer');
    setTimeout(() => celebrate(), 500);
  };
  useCtrlS(canTap, save);
  const norm = (x) => ({ h: unwrap(x.h), c: unwrap(x.c), b1: s9Tag(x.b1), b2: s9Tag(x.b2) });
  const b = useMemo(() => {
    if (!shownF) return proj({ 'App.jsx': appOf([], [IMP_BX]), [BX]: bxOf('title', 'children') });
    const g = norm(shownF);
    return proj({ 'App.jsx': s9App(g.b1, g.b2), [BX]: bxOf(g.h, g.c) });
  }, [shownF]); // eslint-disable-line react-hooks/exhaustive-deps
  const g = norm(f);
  const t1 = boxTitle(g.b1), t2 = boxTitle(g.b2), i1 = boxIn(g.b1), i2 = boxIn(g.b2);
  const live = [!!t1 && !!t2 && t1 !== t2, !!i1 && !!i2 && i1 !== i2, g.c === 'children', !!g.h && !!g.c && !/props\s*\./.test(g.h + g.c)];
  const field = (k, ph, w) => (
    <input className={'rx-in' + (T.msg ? ' is-bad' : '')} value={f[k]} disabled={!canTap} placeholder={pick(ph)} size={Math.max(w, f[k].length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={k} data-v={'in-' + k}
      onChange={(e) => { const v = e.target.value.slice(0, 80); setF((o) => Object.assign({}, o, { [k]: v })); if (T.msg) T.setMsg(null); }}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } }} />
  );
  const appLines = ok ? s9App(g.b1, g.b2) : s9App('¤', '¤');
  const compLines = ok ? bxOf(g.h, g.c) : bxOf('¤', '¤');
  const editA = ok ? null : (n) => (n === 7 ? slotLine('      ¤', field('b1', c.phBox, 22)) : n === 8 ? slotLine('      ¤', field('b2', c.phBox, 22)) : null);
  const editC = ok ? null : (n) => (n === 4 ? slotLine('      <h3>{¤}</h3>', field('h', c.phRead, 7)) : n === 5 ? slotLine('      {¤}', field('c', c.phRead, 9)) : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R8Tri app={appLines} comp={compLines} compTabs={[BX]} b={b} flash={stamp} cls="r7-s8 r8-s9"
          appEd={{ edit: editA, add: ok ? [7, 8] : [], dirty: !ok, cls: 'r4-tight r7-ed r4-own' }}
          compEd={{ edit: editC, add: ok ? [4, 5] : [], dirty: !ok, hl: ok ? [] : [1], cls: 'r4-tight r7-ed r4-own' }}
          under={(
            <>
              <div className="r3-row r5-row">
                <SaveBtn can={canTap} onSave={save} />
                {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no"><RxLine t="{title} · {children}" /><RxLine t={'<Box title="Sport">Bugun futbol!</Box>'} /></span> : null}
              </div>
              <ul className="r3-chk r4-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
            </>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки { name } · bir komponent, ko'p ish · children; страница: герои, кнопки лавки и рамки ученика.
// =============================================================================
const E1_ROLES = [['short', '#FA4F28'], ['many', '#7B5CD6'], ['kids', '#0FA38E']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const bx = store.get('r8Box') || { h: 'title', c: 'children', b1: '<Box title="Sport">Bugun futbol!</Box>', b2: '<Box title="Musiqa">Yangi qo\'shiq chiqdi</Box>' };
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x, pose: i === 0 ? 'sorry' : i === c.say.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const b = useMemo(() => rxProject({
    'App.jsx': appOf(HTAGS.concat(S5_ITEMS.map(([t, pr, k]) => sbTag(t, pr, k)), [bx.b1, bx.b2]), [IMP_HC, IMP_SB, IMP_BX]),
    [HC]: hcD('{ name, power }'),
    [SB]: sbOf(true),
    [BX]: bxOf(bx.h, bx.c)
  }), []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r7-end">
          <RxChrome b={b} css={R8_CSS} cls="r3-end-br r4-end-br" />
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
  { id: 's6', code: 'SHOW', Comp: S6 },
  { id: 's7', code: 'LEVEL-1', Comp: S7 },
  { id: 's8', code: 'LEVEL-2', Comp: S8 },
  { id: 's9', code: 'LEVEL-3', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
