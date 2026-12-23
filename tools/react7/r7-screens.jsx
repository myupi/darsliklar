// =============================================================================
// ЭКРАНЫ УРОКА 7 КУРСА REACT «Props: основы» (15.12.2026). Решение — docs/resheniya-react/urok-07.md.
// Сцена — три колонки слева направо, как идут данные: App.jsx (тег отдаёт props) → components/HeroCard.jsx (функция читает
// props.name) → окно Chrome localhost:5173. Под App — панель «props»: объект, который React собрал из атрибутов тега (текст —
// оранжевый, число — зелёный). Проект разбирает движок курса rxProject (tools/rxengine): props у тегов компонентов, «9010», пустой
// заголовок без prop — как у живых Vite 8 + React 19 (сверено 15.12.2026). {name} в компоненте — window.name браузера: пусто, тихо.
// В строках кода слова «export default» и «from» собраны по частям (EXD, FROM): сборщик урока ищет их в тексте файла.
// =============================================================================
const EXD = 'export def' + 'ault ';
const FROM = ' fr' + 'om ';
const imp = (clause, path) => 'import ' + clause + FROM + "'" + path + "'";
const R7_CSS = ".list { display: flex; flex-wrap: wrap; gap: 8px; align-items: flex-start; font-family: Arial, sans-serif; } .card { display: inline-block; min-width: 74px; padding: 8px 12px; border: 2px solid #FA4F28; border-radius: 14px; background: #FFF4EF; text-align: center; } .card img { width: 48px; height: 48px; } .card h2 { margin: 4px 0 2px; font-size: 18px; min-height: 22px; } .card p { margin: 2px 0 0; font-size: 13px; color: #444; min-height: 16px; } .medal { display: inline-block; min-width: 96px; padding: 10px 14px; border-radius: 50% / 40%; background: #FFF6D8; border: 3px solid #E8B300; text-align: center; } .medal h3 { margin: 0 0 4px; font-size: 18px; min-height: 22px; color: #6B4E00; } .medal p { margin: 0; font-size: 14px; color: #6B4E00; min-height: 17px; }";
const HC = 'components/HeroCard.jsx';
const MD = 'components/Medal.jsx';
const IMP_HC = imp('HeroCard', './components/HeroCard');
const NAMES = ['Kodi', 'Robo', 'Zap', 'Bulut'];
const hcOf = (h2, p, param, img) => ['function HeroCard(' + (param == null ? 'props' : param) + ') {', '  return (', '    <div className="card">'].concat(img === false ? [] : ['      <img src="/kodi.png" alt="Kodi" />'], ['      <h2>' + h2 + '</h2>'], p != null ? ['      <p>' + p + '</p>'] : [], ['    </div>', '  )', '}', '', EXD + 'HeroCard']);
const appOf = (tags, imps) => ["import './App.css'"].concat(imps || [IMP_HC], ['', 'function App() {', '  return (', '    <div className="list">'], tags.map((t) => '      ' + t), ['    </div>', '  )', '}', '', EXD + 'App']);
const hTag = (attrs) => '<HeroCard' + (attrs ? ' ' + attrs : '') + ' />';
const nm = (x) => 'name="' + x + '"';
const proj = (app, comp, path) => rxProject({ 'App.jsx': app, [path || HC]: comp });
const lnOf = (lines, s, from) => lines.findIndex((x, i) => i >= (from || 0) && x.indexOf(s) >= 0) + 1;
const hasCyr = (t) => rxCyr(t);
const textOfEl = (nd) => (nd ? rxTextOf(nd).trim() : null);
// Карточки и медали страницы: [{ h2, p }] / [{ h3, p }] — по движку.
function cardsOf(b, cls) {
  const out = [];
  const walk = (nd) => {
    if (!nd || (nd.t !== 'el' && nd.t !== 'frag' && nd.t !== 'comp')) return;
    if (nd.t === 'el') {
      const c = nd.attrs.find((a) => a.name === 'className');
      if (c && c.value === cls) { out.push({ h: textOfEl(rxFind(nd, cls === 'medal' ? 'h3' : 'h2')) || '', p: textOfEl(rxFind(nd, 'p')) }); return; }
    }
    nd.kids.forEach(walk);
  };
  if (b && b.ok && !b.rt && b.tree) walk(b.tree);
  return out;
}
// Атрибуты строки тега: [{ k, v, num, raw }] — для панели props и проверок.
function attrsOf(line) {
  const out = [];
  const re = /([A-Za-z_$][\w$-]*)\s*=\s*("[^"]*"|'[^']*'|\{[^}]*\})/g;
  let m;
  while ((m = re.exec(line || ''))) {
    const raw = m[2];
    const str = /^["']/.test(raw);
    const inner = str ? raw.slice(1, -1) : raw.slice(1, -1).trim();
    out.push({ k: m[1], raw, str, v: str ? '"' + inner + '"' : inner, num: !str && /^-?\d+(\.\d+)?$/.test(inner) });
  }
  return out;
}
// Панель «props» под App: объект, который получит компонент.
function R7Props({ line, comp, hot }) {
  const pick = usePick();
  const at = attrsOf(line);
  return (
    <div className="r7-props" translate="no" key={line}>
      <span className="r7-props-h">{comp || 'HeroCard'} <i aria-hidden="true">←</i> <b>{pick(UI.props)}</b></span>
      <code className="r7-props-o">
        {'{ '}
        {at.map((a, i) => (
          <span key={a.k} className={'r7-kv' + (hot === a.k ? ' is-hot' : '')}>
            <span className="r7-k">{a.k}</span>: <span className={a.num ? 'r7-num' : a.str ? 'r7-str' : 'r7-ex'}>{a.v}</span>{i < at.length - 1 ? ', ' : ''}
          </span>
        ))}
        {' }'}
      </code>
    </div>
  );
}
// Сцена из трёх колонок.
function R7Tri({ app, comp, compName, b, appEd, compEd, under, flash, cls, dev }) {
  return (
    <div className={'kz-scene r7-tri' + (cls ? ' ' + cls : '')}>
      <div className="r3-col r7-c">
        <RxEditor code={app} tabs={['App.jsx']} cls="r4-tight r7-ed" {...(appEd || {})} />
        {under || null}
      </div>
      <div className="r3-col r7-c">
        <RxEditor code={comp} tabs={[compName || HC]} cls="r4-tight r7-ed" {...(compEd || {})} />
      </div>
      <RxChrome b={b} css={R7_CSS} dev={dev !== false} devTab="console" flash={flash} cls="r7-br" />
    </div>
  );
}

// =============================================================================
// S1. КРЮЧОК — Коди пишет второму тегу name="Robo"; «Saqlash» — ничего не изменилось, на всех карточках по-прежнему Kodi.
// =============================================================================
const S1_HC = hcOf('Kodi', null, '');
const S1_A0 = appOf([hTag(), hTag(), hTag(), hTag()]);
const S1_A1 = appOf([hTag(), hTag(nm('Robo')), hTag(), hTag()]);
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [typed, setTyped] = useState(solved);
  const [saved, setSaved] = useState(solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }, { text: c.say[1], pose: 'think' }]);
  useAt(!solved, [[2400, () => { sfx('pop', true); setTyped(true); }]]);
  const canTap = !solved && !saved && typed && spoken;
  const canGo = useAdvanceGate(solved || saved, spoken);
  const save = () => {
    if (!canTap) return;
    setSaved(true); put({ done: true }); sfx('soft', true);
    log({ screenId: 's1', type: 'hook-save', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
    sayNow(c.say[2], 'sorry');
  };
  useCtrlS(canTap, save);
  const app = typed ? S1_A1 : S1_A0;
  const b = useMemo(() => proj(saved ? S1_A1 : S1_A0, S1_HC), [saved]);
  const ask = saved ? c.askDone : canTap ? c.ask : c.askWait;
  const robo = lnOf(app, 'Robo');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} />
        <R7Tri app={app} comp={S1_HC} b={b} flash={saved}
          appEd={{ dirty: typed && !saved, add: typed && !saved ? [robo] : [], hl: saved ? [robo] : [] }}
          compEd={{ hl: saved ? [5] : [] }}
          under={<div className="r3-row"><SaveBtn can={canTap} onSave={save} /></div>} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ — панель props: { name: "Robo" } из тега в функцию; HeroCard(props), <h2>{props.name}</h2>; имена всем тегам.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 3 : 0);
  const [panel, setPanel] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setSt(1); } },
    { say: [{ text: c.say[1], pose: 'point' }] },
    { act: () => { sfx('ok', true); setSt(3); } },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  useAt(!solved, [[2600, () => { sfx('pop', true); setPanel(true); }]]);
  useAt(!solved && demo.idx === 1, [[5200, () => { sfx('pop', true); setSt((x) => Math.max(x, 2)); }]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const comp = st >= 2 ? hcOf('{props.name}') : hcOf('Kodi', null, st >= 1 ? 'props' : '');
  const app = st >= 3 ? appOf(NAMES.map((x) => hTag(nm(x)))) : S1_A1;
  const b = useMemo(() => proj(app, comp), [st]); // eslint-disable-line react-hooks/exhaustive-deps
  const robo = lnOf(app, 'Robo');
  const add = st === 1 ? [1] : st === 2 ? [5] : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R7Tri app={app} comp={comp} b={b} flash={st}
          appEd={{ hl: [robo], add: st === 3 && !solved ? [7, 9, 10] : [] }}
          compEd={{ add: solved ? [] : add, hl: st >= 2 ? [1, 5] : st === 1 ? [1] : [] }}
          under={panel ? <R7Props line={app[robo - 1]} hot="name" /> : null} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОЛЕ — R1 <h2>{¤}</h2> в HeroCard (props.name; скрытый прогон с другими именами), R2 <HeroCard ¤="Uchqun" /> в App.
// =============================================================================
const S3_A1 = appOf(NAMES.map((x) => hTag(nm(x))));
const S3_HID = appOf(['Bars', 'Lola', 'Temir', 'Oy'].map((x) => hTag(nm(x))));
const s3App2 = (k) => appOf([hTag(nm('Kodi')), hTag(nm('Robo')), hTag(k + '="Uchqun"'), hTag(nm('Bulut'))]);
function s3Norm(v0, r) {
  let v = v0.trim().replace(/;\s*$/, '').trim();
  if (r === 0) { const m = /^\{([\s\S]*)\}$/.exec(v); return m ? m[1].trim() : v; }
  const m = /^(\{?[A-Za-z_$][\w$-]*\}?)\s*=\s*["'].*["']$/.exec(v);
  return (m ? m[1] : v).replace(/^["']|["']$/g, '');
}
function s3Check(v0, r) {
  const v = s3Norm(v0, r);
  if (!v) return { why: 'empty' };
  if (hasCyr(v)) return { why: 'cyr' };
  if (r === 0) {
    const comp = hcOf('{' + v + '}');
    const b = proj(S3_A1, comp);
    if (b.overlay) return { why: 'other', b };
    if (/\bthis\b/.test(v)) return { why: 'this', b };
    if (b.rt) {
      if (/Objects are not valid/.test(b.rt.text)) return { why: 'noProps', b };
      if (/props is not defined/i.test(b.rt.text) && /^props\./i.test(v)) return { why: 'caseKey', b };
      return { why: 'other', b };
    }
    const hs = cardsOf(b, 'card').map((x) => x.h);
    const bh = proj(S3_HID, comp);
    const hh = cardsOf(bh, 'card').map((x) => x.h);
    if (hs.join('|') === NAMES.join('|') && hh.join('|') === 'Bars|Lola|Temir|Oy') return { why: 'ok', b };
    if (hs[0] && hs.every((x) => x === hs[0])) return { why: 'byHand', b };
    if (v === 'name') return { why: 'bare', b };
    const km = /^props\.([\w$]+)$/.exec(v);
    if (km && km[1].toLowerCase() === 'name') return { why: 'caseKey', b };
    if (km) return { why: 'wrongKey', b };
    return { why: 'other', b };
  }
  const b = proj(s3App2(v), hcOf('{props.name}'));
  if (b.overlay) return { why: /^\{/.test(v) ? 'braces' : 'other', b };
  const hs = cardsOf(b, 'card').map((x) => x.h);
  if (hs[2] === 'Uchqun' && v === 'name') return { why: 'ok', b };
  return { why: 'otherKey', b };
}
function S3({ p }) {
  const c = C.s3;
  const log = useLog();
  const pick = usePick();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? 'name' : '');
  const [shown, setShown] = useState(solved ? 'name' : null);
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
      log(logOf(T, 's3', 'gap-props', { answer: val.trim() }));
    }
  };
  // R1: страница до ответа — пустые заголовки; R2: третья карточка без имени.
  const comp = r === 0 ? hcOf(shown == null ? '' : '{' + shown + '}') : hcOf('{props.name}');
  const b = useMemo(() => (r === 0 ? proj(S3_A1, comp) : proj(shown == null ? appOf([hTag(nm('Kodi')), hTag(nm('Robo')), hTag(), hTag(nm('Bulut'))]) : s3App2(shown), comp)), [shown, r]); // eslint-disable-line react-hooks/exhaustive-deps
  const field = (
    <input ref={inRef} className={'rx-in' + (T.msg ? ' is-bad' : '')} value={val} disabled={!canTap} size={Math.max(r === 0 ? 11 : 5, val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label="code" data-v="in"
      onChange={(e) => { setVal(e.target.value.slice(0, 40)); if (T.msg) T.setMsg(null); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } }} />
  );
  const appLines = r === 0 ? S3_A1 : appOf([hTag(nm('Kodi')), hTag(nm('Robo')), hTag('¤="Uchqun"'), hTag(nm('Bulut'))]);
  const compLines = r === 0 ? hcOf('{¤}') : hcOf('{props.name}');
  const lineA = lnOf(appLines, 'Uchqun');
  const editA = r === 1 && !ok ? (n) => (n === lineA ? slotLine('      <HeroCard ¤="Uchqun" />', field) : null) : null;
  const editC = r === 0 && !ok ? (n) => (n === 5 ? slotLine('      <h2>{¤}</h2>', field) : null) : null;
  const sample = r === 0 ? '<h2>{props.name}</h2>' : '<HeroCard name="Uchqun" />';
  const shownApp = r === 1 && ok ? s3App2('name') : appLines;
  const shownComp = r === 0 && ok ? hcOf('{props.name}') : compLines;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R7Tri app={shownApp} comp={shownComp} b={b} flash={shown} key={'r' + r}
          appEd={{ edit: editA, add: ok && r === 1 ? [lineA] : [], hl: r === 0 ? [7, 8, 9, 10] : [] }}
          compEd={{ edit: editC, add: ok && r === 0 ? [5] : [], hl: r === 1 ? [5] : [1] }}
          under={(
            <div className="r3-save">
              <button type="button" data-v="check" className="kz-btn r3-savebtn" disabled={!canTap} onClick={check}>{pick(UI.check)}</button>
              <span className="r3-kbd"><kbd>Enter</kbd></span>
              {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no"><RxLine t={sample} /></span> : null}
            </div>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОКАЗ «ТЕКСТ ИЛИ ЧИСЛО» — power="90" и {props.power + 10} → «Kuch: 9010»; power={90} → «Kuch: 100».
// =============================================================================
const S4_T0 = [hTag(nm('Kodi')), hTag(nm('Robo'))];
const S4_T1 = [hTag(nm('Kodi') + ' power="90"'), hTag(nm('Robo') + ' power="75"')];
const S4_T2 = [hTag(nm('Kodi') + ' power={90}'), hTag(nm('Robo') + ' power={75}')];
function S4({ p }) {
  const c = C.s4;
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 3 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { say: [{ text: c.say[1], pose: 'rule' }] },
    { act: () => { setSt((x) => { if (x < 3) sfx('ok', true); return 3; }); put({ done: true }); } }
  ] });
  useAt(!solved, [[1800, () => { sfx('pop', true); setSt((x) => Math.max(x, 1)); }], [4600, () => { sfx('soft', true); setSt((x) => Math.max(x, 2)); }]]);
  useAt(!solved && demo.idx === 0 && st >= 2, [[6400, () => { sfx('ok', true); setSt(3); }]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const tags = st >= 3 ? S4_T2 : st >= 1 ? S4_T1 : S4_T0;
  const app = appOf(tags);
  const comp = hcOf('{props.name}', st >= 2 ? 'Kuch: {props.power + 10}' : null);
  const b = useMemo(() => proj(app, comp), [st]); // eslint-disable-line react-hooks/exhaustive-deps
  const kodi = lnOf(app, 'Kodi');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R7Tri app={app} comp={comp} b={b} flash={st}
          appEd={{ add: !solved && (st === 1 || st === 3) ? [kodi, kodi + 1] : [], hl: [kodi] }}
          compEd={{ add: !solved && st === 2 ? [6] : [], hl: st >= 2 ? [6] : [] }}
          under={st >= 1 ? <R7Props line={app[kodi - 1]} hot="power" /> : null} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: coins="5" + 5 → «55»; тег без name → пустой заголовок; kuch={75} и props.power → пусто.
// Верный вариант считает движок: тексты карточки сравниваются с вариантами.
// =============================================================================
const s5Hc = (p) => ['function HeroCard(props) {', '  return (', '    <div className="card">', '      <h2>{props.name}</h2>', '      <p>' + p + '</p>', '    </div>', '  )', '}', '', EXD + 'HeroCard'];
const s5App = (t) => [IMP_HC, '', 'function App() {', '  return (', '    ' + t, '  )', '}', '', EXD + 'App'];
const W = 'white';
const S5_R = [
  { a: { p: 'Tanga: {props.coins + 5}', t: hTag(nm('Kodi') + ' coins="5"'), opts: [{ h: 'Kodi', p: 'Tanga: 10' }, { h: 'Kodi', p: 'Tanga: 55' }, W] },
    t: { p: 'Tanga: {props.coins + 3}', t: hTag(nm('Robo') + ' coins="3"'), opts: [{ h: 'Robo', p: 'Tanga: 33' }, W, { h: 'Robo', p: 'Tanga: 6' }] } },
  { a: { p: 'Kuch: {props.power}', t: hTag('power={75}'), opts: [{ h: 'Kodi', p: 'Kuch: 75' }, W, { h: '', p: 'Kuch: 75' }] },
    t: { p: 'Tanga: {props.coins}', t: hTag('coins={7}'), opts: [{ h: '', p: 'Tanga: 7' }, { h: 'Kodi', p: 'Tanga: 7' }, W] } },
  { a: { p: 'Kuch: {props.power}', t: hTag(nm('Zap') + ' kuch={75}'), opts: [W, { h: 'Zap', p: 'Kuch: 75' }, { h: 'Zap', p: 'Kuch:' }] },
    t: { p: 'Kuch: {props.power}', t: hTag('ism="Robo" power={60}'), opts: [{ h: 'Robo', p: 'Kuch: 60' }, { h: '', p: 'Kuch: 60' }, W] } }
];
function R7Mini({ o }) {
  const pick = usePick();
  if (o === W) return <div className="r5-mini r6-mini-white"><span className="r6-mini-con"><RxErrIco />Uncaught Error</span></div>;
  return (
    <div className="r5-mini r7-mini">
      <div className="r7-mc">
        <b className={o.h ? '' : 'is-empty'}>{o.h || pick(C.s5.empty)}</b>
        <span className={/:\s*$/.test(o.p) || o.p === 'Kuch:' ? 'is-emptyv' : ''}>{o.p}</span>
      </div>
    </div>
  );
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
  const comp = s5Hc(Q.p);
  const app = s5App(Q.t);
  const real = useMemo(() => proj(app, comp), [r, twin]); // eslint-disable-line react-hooks/exhaustive-deps
  const rc = real.rt ? W : (cardsOf(real, 'card')[0] || { h: '', p: '' });
  const ri = Q.opts.findIndex((o) => (o === W ? rc === W : rc !== W && o.h === rc.h && o.p.trim() === (rc.p || '').trim()));
  const next = () => {
    if (r + 1 >= S5_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i);
    if (!twin) log({ screenId: 's5', type: 'predict-props', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i, round: r + 1 });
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
            <RxEditor code={comp} tabs={[HC]} cur={HC} hl={[4, 5]} cls="r4-tight r7-ed" />
          </div>
          <div className="r3-opts r5-opts">
            {Q.opts.map((o, i) => (
              <div key={r + ':' + twin + ':' + i} role="button" data-v={i} tabIndex={!canTap || ans !== null || done ? -1 : 0} aria-disabled={!canTap || ans !== null || done}
                className={'r3-opt r5-opt r6-opt' + (ans === i ? (i === ri ? ' is-ok' : ' is-bad') : '')}
                onClick={() => choose(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(i); } }}>
                <span className="r3-opt-bar"><i /><i /><i /><b>localhost:5173</b></span>
                <R7Mini o={o} />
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
// S6. СБОРКА «ТРИ ГЕРОЯ» — в App три тега <HeroCard ¤ ¤ />; кусочки name / power, лишние power="75" (склейка) и name={Robo}.
// Страница растёт по готовым тегам; неверный кусочек ненадолго встаёт на место и показывает, что вышло бы.
// =============================================================================
const S6_GOAL = [['Kodi', 90], ['Robo', 75], ['Bulut', 60]];
const S6_P = [
  { id: 'nR', t: 'name="Robo"', k: 'name', v: 'Robo' }, { id: 'p75', t: 'power={75}', k: 'power', v: 75 },
  { id: 'nK', t: 'name="Kodi"', k: 'name', v: 'Kodi' }, { id: 'bS', t: 'power="75"', k: 'power', bad: 'strNum' },
  { id: 'p60', t: 'power={60}', k: 'power', v: 60 }, { id: 'bW', t: 'name={Robo}', k: 'name', bad: 'bareWord' },
  { id: 'nB', t: 'name="Bulut"', k: 'name', v: 'Bulut' }, { id: 'p90', t: 'power={90}', k: 'power', v: 90 }
];
const S6_HC = hcOf('{props.name}', 'Kuch: {props.power + 10}');
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const full = [['nK', 'p90'], ['nR', 'p75'], ['nB', 'p60']];
  const [fill, setFill] = useState(solved ? full : [[], [], []]);
  const [tryP, setTryP] = useState(null);
  const [badP, setBadP] = useState(null);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const k = fill.findIndex((x) => x.length < 2);
  const done = k < 0;
  const canTap = useCanAnswer(spoken) && !done && !tryP;
  const canGo = useAdvanceGate(solved || done, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const pc = (id) => S6_P.find((x) => x.id === id);
  const lineOf = (ids, extra) => hTag(ids.map((id) => pc(id).t).concat(extra ? [extra] : []).join(' '));
  // Для страницы — только готовые теги (и тег с пробным кусочком).
  const tagsFor = (fl, trial) => fl.map((ids, i) => (trial && trial.k === i ? lineOf(ids, trial.t) : ids.length === 2 ? lineOf(ids) : null)).filter(Boolean);
  const app = appOf(tagsFor(fill, tryP));
  const b = useMemo(() => proj(app, S6_HC), [fill.join('|'), tryP && tryP.t]); // eslint-disable-line react-hooks/exhaustive-deps
  const used = [].concat(...fill);
  const tap = (x) => {
    if (!canTap || used.indexOf(x.id) >= 0) return;
    sfx('tap', true);
    const have = fill[k].map((id) => pc(id).k);
    const [gn, gp] = S6_GOAL[k];
    const good = !x.bad && have.indexOf(x.k) < 0 && (x.k === 'name' ? x.v === gn : x.v === gp);
    if (good) {
      T.hit(); setBadP(null);
      const f = fill.map((a) => a.slice()); f[k].push(x.id); setFill(f);
      if (f.every((a) => a.length === 2)) { sfx('ok', true); sayNow(c.ok, 'cheer'); put({ done: true }); log(logOf(T, 's6', 'build-props')); }
      return;
    }
    setBadP(x.id);
    if (x.bad) {
      setTryP({ k, t: x.t });
      T.miss(c.no[x.bad], sayNow);
      tm.current = setTimeout(() => setTryP(null), reduceMotion() ? 600 : 3200);
      return;
    }
    T.miss(c.no.order, sayNow);
  };
  // Строки App с местами для кусочков.
  const appShow = appOf(fill.map((ids, i) => hTag(['¤', '¤'].map((s, j) => (ids[j] ? pc(ids[j]).t : s)).join(' '))));
  const t0 = lnOf(appShow, '<HeroCard');
  const edit = (n) => {
    const i = n - t0;
    if (i < 0 || i > 2) return null;
    const ids = fill[i];
    const trial = tryP && tryP.k === i ? tryP.t : null;
    return (
      <>
        <RxLine t="      <HeroCard " />
        {[0, 1].map((j) => (ids[j] ? <span key={j} className="r7-put"><RxLine t={pc(ids[j]).t} /></span>
          : trial && j === ids.length ? <span key={j} className="r5-tried"><RxLine t={trial} /></span>
            : <span key={j} className={'r4-slot' + (i === k && j === ids.length ? ' is-now' : '')} />)).reduce((a, x, j) => (j ? a.concat([' ', x]) : [x]), [])}
        <RxLine t=" />" />
      </>
    );
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={done ? c.askDone : c.ask} hint={done ? null : T.now()} err={!done && !!T.msg} />
        <R7Tri app={appShow} comp={S6_HC} b={b} flash={used.length + (tryP ? 10 : 0)} cls="r7-s6"
          appEd={{ edit, add: done && !solved ? [t0, t0 + 1, t0 + 2] : [] }}
          compEd={{ hl: [5, 6] }}
          under={(
            <>
              <div className="r4-pieces r7-pieces" translate="no">
                {S6_P.map((x) => (
                  <button key={x.id} type="button" data-v={x.id} className={'r4-piece' + (used.indexOf(x.id) >= 0 ? ' is-used' : '') + (badP === x.id ? ' is-bad' : '')} disabled={!canTap || used.indexOf(x.id) >= 0} onClick={() => tap(x)}><RxLine t={x.t} /></button>
                ))}
              </div>
              <div className="r7-goal" translate="no">
                <span className="r7-goal-h">{pick(c.goal)}</span>
                {S6_GOAL.map(([n, v]) => <span key={n} className="r7-mc is-goal"><b>{n}</b><span>{'Kuch: ' + (v + 10)}</span></span>)}
              </div>
            </>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. НАЙДИ И ПОЧИНИ — R1 {name} в HeroCard (пусто, тихо); R2 powr={80} в App; R3 power="80" и сила + 10 → «8010».
// Обе колонки кода нажимаются: сначала строка, потом исправление.
// =============================================================================
const S7_R = [
  { comp: (fx) => hcOf(fx || '{name}', 'Kuch: {props.power}'), app: () => appOf([hTag(nm('Kodi') + ' power={90}'), hTag(nm('Robo') + ' power={75}'), hTag(nm('Zap') + ' power={60}')]),
    bad: 'comp', line: 5, fixes: [{ t: '{props.name}', ok: true }, { t: '{props.Name}' }, { t: '{"name"}' }], show: (t) => '      <h2>' + t + '</h2>' },
  { comp: () => hcOf('{props.name}', 'Kuch: {props.power}'), app: (fx) => appOf([hTag(nm('Kodi') + ' power={90}'), hTag(nm('Robo') + ' ' + (fx || 'powr={80}')), hTag(nm('Zap') + ' power={60}')]),
    bad: 'app', find: 'Robo', fixes: [{ t: 'power={80}', ok: true }, { t: 'Power={80}' }, { t: 'powr="80"' }], show: (t) => '      ' + hTag(nm('Robo') + ' ' + t) },
  { comp: () => hcOf('{props.name}', 'Kuch: {props.power + 10}'), app: (fx) => appOf([hTag(nm('Kodi') + ' power={90}'), hTag(nm('Robo') + ' power={75}'), hTag(nm('Zap') + ' ' + (fx || 'power="80"'))]),
    bad: 'app', find: 'Zap', fixes: [{ t: 'power={80}', ok: true }, { t: 'power="90"' }, { t: 'power={"80"}' }], show: (t) => '      ' + hTag(nm('Zap') + ' ' + t) }
];
function S7({ p }) {
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [phase, setPhase] = useState(solved ? 'done' : 'line');
  const [tryF, setTryF] = useState(null);
  const R = S7_R[r];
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
  const b = useMemo(() => proj(app, comp), [r, phase, tryF]); // eslint-disable-line react-hooks/exhaustive-deps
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
      if (r + 1 >= S7_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's7', 'fix-props')); return; }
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
        <R7Tri app={app} comp={comp} b={b} flash={fixed} key={'r' + r}
          appEd={{ tap: tapOf('app'), add: phase === 'ok' && R.bad === 'app' ? [badN] : [] }}
          compEd={{ tap: tapOf('comp'), add: phase === 'ok' && R.bad === 'comp' ? [badN] : [] }}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}><span className="r5-fixln"><RxLine t={R.show(o.t).trim()} /></span></button>
              ))}
            </div>
          ) : null} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. СВОЯ МЕДАЛЬ — Medal(props) дан наполовину: ученик пишет props.title и props.place, в App — два тега со своими title и
// place={…}. Проверка — движок; скрытый прогон с третьим тегом <Medal title="Bronza" place={3} />.
// =============================================================================
const mdOf = (h, pl) => ['function Medal(props) {', '  return (', '    <div className="medal">', '      <h3>{' + h + '}</h3>', "      <p>{" + pl + "}-o'rin</p>", '    </div>', '  )', '}', '', EXD + 'Medal'];
const IMP_MD = imp('Medal', './components/Medal');
const mTag = (a) => '<Medal ' + a + ' />';
const s8App = (t1, t2, t3) => appOf([mTag(t1), mTag(t2)].concat(t3 ? [mTag(t3)] : []), [IMP_MD]);
const s8Read = (v) => { const m = /^\{([\s\S]*)\}$/.exec(v.trim()); return (m ? m[1] : v).trim(); };
const s8Tag = (v) => v.trim().replace(/^<\s*Medal\b/, '').replace(/\/?>\s*$/, '').trim();
function s8Check(f0) {
  const f = { h: s8Read(f0.h), pl: s8Read(f0.pl), t1: s8Tag(f0.t1), t2: s8Tag(f0.t2) };
  if (!f.h || !f.pl || !f.t1 || !f.t2) return { why: 'empty' };
  if (hasCyr(f.h + f.pl + f.t1 + f.t2)) return { why: 'cyr' };
  const comp = mdOf(f.h, f.pl);
  const b = proj(s8App(f.t1, f.t2), comp, MD);
  if (b.overlay) return { why: 'other', b };
  const a1 = attrsOf(f.t1), a2 = attrsOf(f.t2);
  const has = (a, k) => a.find((x) => x.k === k);
  if (![a1, a2].every((a) => has(a, 'title') && has(a, 'place'))) return { why: 'miss', b };
  if ([a1, a2].some((a) => has(a, 'title') && !has(a, 'title').str)) return { why: 'quote', b };
  if ([a1, a2].some((a) => has(a, 'place').str)) return { why: 'strPlace', b };
  if (b.rt) {
    if (/reading 'props'/.test(b.rt.text) || /\bthis\b/.test(f.h + f.pl)) return { why: 's3this', b };
    if (/Objects are not valid/.test(b.rt.text)) return { why: 's3noProps', b };
    if (b.rt.fn === 'App') return { why: 'quote', b };
    return { why: 'byHand', b };
  }
  if (!/^props\./.test(f.h) || !/^props\./.test(f.pl)) return { why: 'byHand', b };
  if (f.h.replace(/\s/g, '') !== 'props.title' || f.pl.replace(/\s/g, '') !== 'props.place') return { why: 'caseKey', b };
  const ms = cardsOf(b, 'medal');
  if (ms.some((x) => !x.h || /^-o'rin$/.test(x.p || ''))) return { why: 'caseKey', b };
  if (ms.length === 2 && ms[0].h === ms[1].h) return { why: 'same', b };
  const bh = proj(s8App(f.t1, f.t2, 'title="Bronza" place={3}'), comp, MD);
  const m3 = cardsOf(bh, 'medal')[2];
  if (!m3 || m3.h !== 'Bronza' || m3.p !== "3-o'rin") return { why: 'byHand', b };
  return { why: 'ok', b, f };
}
const S8_SAY = { s3this: () => C.s3.no.this, s3noProps: () => C.s3.no.noProps };
function S8({ p }) {
  const pick = usePick();
  const c = C.s8;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const empty = { h: '', pl: '', t1: '', t2: '' };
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
    const res = s8Check(f);
    if (res.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (res.b) { setShownF(f); setStamp((n) => n + 1); }
    if (res.why !== 'ok') { T.miss(c.no[res.why] || S8_SAY[res.why](), sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true);
    const fg = { h: s8Read(f.h), pl: s8Read(f.pl), t1: s8Tag(f.t1), t2: s8Tag(f.t2) };
    put({ done: true, f: fg }); store.set('r7Medal', fg);
    log(logOf(T, 's8', 'own-props', { answer: fg, artifact: { type: 'react-props' } }));
    sayNow(c.ok, 'cheer');
    setTimeout(() => celebrate(), 500);
  };
  useCtrlS(canTap, save);
  const norm = (x) => ({ h: s8Read(x.h), pl: s8Read(x.pl), t1: s8Tag(x.t1), t2: s8Tag(x.t2) });
  const b = useMemo(() => {
    if (!shownF) return proj(appOf([], [IMP_MD]), mdOf('', ''), MD);
    const g = norm(shownF);
    return proj(s8App(g.t1, g.t2), mdOf(g.h, g.pl), MD);
  }, [shownF]); // eslint-disable-line react-hooks/exhaustive-deps
  const g = norm(f);
  const a1 = attrsOf(g.t1), a2 = attrsOf(g.t2);
  const tt = (a) => (a.find((x) => x.k === 'title') || {}).v;
  const pp = (a) => a.find((x) => x.k === 'place');
  const live = [!!tt(a1) && !!tt(a2) && tt(a1) !== tt(a2), !!pp(a1) && !!pp(a2) && pp(a1).num && pp(a2).num, /^props\.title$/.test(g.h) && /^props\.place$/.test(g.pl)];
  const field = (k, ph, w) => (
    <input className={'rx-in' + (T.msg ? ' is-bad' : '')} value={f[k]} disabled={!canTap} placeholder={pick(ph)} size={Math.max(w, f[k].length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={k} data-v={'in-' + k}
      onChange={(e) => { const v = e.target.value.slice(0, 50); setF((o) => Object.assign({}, o, { [k]: v })); if (T.msg) T.setMsg(null); }}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } }} />
  );
  const appLines = ok ? s8App(g.t1, g.t2) : s8App('¤', '¤');
  const compLines = ok ? mdOf(g.h, g.pl) : mdOf('¤', '¤');
  const editA = ok ? null : (n) => (n === 7 ? slotLine('      <Medal ¤ />', field('t1', c.phTag, 15)) : n === 8 ? slotLine('      <Medal ¤ />', field('t2', c.phTag, 15)) : null);
  const editC = ok ? null : (n) => (n === 4 ? slotLine('      <h3>{¤}</h3>', field('h', c.phRead, 11)) : n === 5 ? slotLine("      <p>{¤}-o'rin</p>", field('pl', c.phRead, 11)) : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R7Tri app={appLines} comp={compLines} compName={MD} b={b} flash={stamp} cls="r7-s8"
          appEd={{ edit: editA, add: ok ? [7, 8] : [], dirty: !ok, cls: 'r4-tight r7-ed r4-own' }}
          compEd={{ edit: editC, add: ok ? [4, 5] : [], dirty: !ok, cls: 'r4-tight r7-ed r4-own' }}
          under={(
            <>
              <div className="r3-row r5-row">
                <SaveBtn can={canTap} onSave={save} />
                {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no"><RxLine t="props.title · props.place" /><RxLine t={'title="Oltin" place={1}'} /></span> : null}
              </div>
              <ul className="r3-chk r4-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
            </>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки props · props.name · "matn" va {son} · yo'q bo'lsa, bo'sh; страница: герои и медали ученика.
// =============================================================================
const E1_ROLES = [['props', '#FA4F28'], ['dot', '#7B5CD6'], ['type', '#0FA38E'], ['empty', '#2563EB']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const md = store.get('r7Medal') || { h: 'props.title', pl: 'props.place', t1: 'title="Oltin" place={1}', t2: 'title="Kumush" place={2}' };
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x, pose: i === 0 ? 'sorry' : i === c.say.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const b = useMemo(() => rxProject({
    'App.jsx': appOf([hTag(nm('Kodi') + ' power={90}'), hTag(nm('Robo') + ' power={75}'), hTag(nm('Bulut') + ' power={60}'), mTag(md.t1), mTag(md.t2)], [IMP_HC, IMP_MD]),
    [HC]: hcOf('{props.name}', 'Kuch: {props.power + 10}'),
    [MD]: mdOf(md.h, md.pl)
  }), []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r7-end">
          <RxChrome b={b} css={R7_CSS} cls="r3-end-br r4-end-br" />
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
  { id: 's6', code: 'LEVEL-1', Comp: S6 },
  { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's8', code: 'LEVEL-3', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
