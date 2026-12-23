// =============================================================================
// ЭКРАНЫ УРОКА 5 КУРСА REACT «Компоненты» (15.12.2026). Решение — docs/resheniya-react/urok-05.md.
// Сцена — как в Уроках 3–4: VS Code с App.jsx слева, Chrome localhost:5173 справа. Компоненты разворачивает движок курса
// (rxParse по функциям файла, rxExpand): тег с большой буквы — функция, строчный — тег HTML; ошибки — как у Vite 8 и React 19.
// Функции, о которых сейчас не речь, свёрнуты, как в VS Code (rxFold): строка «function HeroCard() {…}».
// =============================================================================
const R5_CSS = ".list { display: flex; flex-wrap: wrap; gap: 8px; align-items: flex-start; font-family: Arial, sans-serif; } .list > header, .list > footer, .list > h1 { flex: 0 0 100%; box-sizing: border-box; } .card { display: inline-block; padding: 8px 14px; border: 2px solid #FA4F28; border-radius: 14px; background: #FFF4EF; text-align: center; } .card img { width: 52px; height: 52px; } .card h2 { margin: 4px 0 2px; font-size: 18px; } .card p { margin: 0; font-size: 13px; } header { background: #FA4F28; color: #fff; padding: 6px 14px; border-radius: 10px; min-height: 12px; } header h1 { margin: 0; font-size: 20px; } h1 { margin: 0; font-size: 24px; } footer { padding: 6px 12px; border-top: 2px dashed #FA4F28; color: #555; min-height: 14px; } .foot { margin: 0; } .badge { display: inline-block; background: #0FA38E; color: #fff; padding: 2px 10px; border-radius: 999px; font-weight: bold; }";
const ind = (a, n) => a.map((x) => ' '.repeat(n) + x);
const cardOf = (name, kuch, full) => ['<div className="card">', '  <img src="/' + name.toLowerCase() + '.png" alt="' + name + '" />', '  <h2>' + name + '</h2>'].concat(full ? ['  <p>Kuch: ' + kuch + '</p>', '  <p>Tanga: 30</p>'] : [], ['</div>']);
const CARD = cardOf('Kodi', 90, true);
const CARD_M = cardOf('Kodi', 90, false);
const cardS = (name) => ['<div className="card">', '  <h2>' + name + '</h2>', '</div>'];
const fnOf = (name, jsx) => ['function ' + name + '() {', '  return ('].concat(ind(jsx, 4), ['  )', '}', '']);
const r5File = (fns, body) => ["import './App.css'", ''].concat(fns, ['function App() {', '  return (', '    <div className="list">'], ind(body, 6), ['    </div>', '  )', '}', '', 'export def' + 'ault App']);
const lnOf = (lines, s, from) => lines.findIndex((x, i) => i >= (from || 0) && x.indexOf(s) >= 0) + 1;
const r5b = (lines) => rxBuild(lines.join('\n'));
const compCount = (nd, name) => { let n = 0; const w = (x) => { if (!x || !x.kids) return; if (x.t === 'comp' && x.name === name && !x.called) n++; x.kids.forEach(w); }; w(nd); return n; };
const hasCyr = (t) => rxCyr(t);
const R5Down = () => <svg className="r5-down" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
// Маленькая страница варианта ответа: настоящий разбор кода варианта или плашка Vite.
function R5Mini({ o }) {
  const b = useMemo(() => (o.err ? null : r5b(o.code)), [o]);
  if (o.err) return <div className="r5-mini r5-mini-err"><b>[plugin:vite:oxc]</b><span>Transform failed with 1 error</span></div>;
  return <div className="r5-mini"><RxPage tree={b && b.ok && !b.rt ? b.tree : null} css={R5_CSS} /></div>;
}

// =============================================================================
// S1. КРЮЧОК — Коди копирует карточку четыре раза, App растёт; ученик листает код до конца. Загадка.
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [four, setFour] = useState(solved);
  const [done, setDone] = useState(solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[1800, () => { sfx('pop', true); setFour(true); }]]);
  const canTap = !solved && !done && four && spoken;
  const canGo = useAdvanceGate(solved || done, spoken);
  const box = useRef(null);
  const finish = () => {
    if (done) return;
    setDone(true); put({ done: true }); sfx('soft', true);
    log({ screenId: 's1', type: 'hook-copies', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
    sayNow(c.say[1], 'think');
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
  const body = four ? [].concat(CARD, CARD, CARD, CARD) : CARD;
  const lines = r5File([], body);
  const b = useMemo(() => r5b(lines), [four]); // eslint-disable-line react-hooks/exhaustive-deps
  const add = four && !done && !solved ? lines.map((x, i) => i + 1).filter((n) => n >= 6 + CARD.length && n < 6 + CARD.length * 4) : [];
  const ask = done ? c.askDone : canTap ? c.ask : c.askWait;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} />
        <div className="kz-scene r3-duo">
          <div className={'r5-scroll' + (canTap ? ' is-on' : '')} ref={box}>
            <RxEditor code={lines} add={add} cls="r4-tight" />
            {canTap ? <R5Down /> : null}
          </div>
          <RxChrome b={b} css={R5_CSS} flash={four} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ — код карточки уезжает в function HeroCard() { return (…) }, в App остаётся <HeroCard />. Страница та же.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [moved, setMoved] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { act: () => put({ done: true }) }
  ] });
  useAt(!solved, [[3000, () => { sfx('pop', true); setMoved(true); }]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const lines = moved ? r5File(fnOf('HeroCard', CARD), ['<HeroCard />']) : r5File([], CARD);
  const b = useMemo(() => r5b(lines), [moved]); // eslint-disable-line react-hooks/exhaustive-deps
  const tagL = lnOf(lines, '<HeroCard />');
  const hl = !moved ? [] : demo.idx >= 0 && !demo.done && !solved ? [tagL] : [3, 4];
  const add = moved && demo.idx < 0 && !solved ? [3, 4, 5, 6, 7, 8, 9, 10, 11, 12] : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r3-duo">
          <RxEditor code={lines} hl={hl} add={add} cls="r4-tight" />
          <RxChrome b={b} css={R5_CSS} dev devTab="elements" flash={moved} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОЛЕ — R1 имя функции (HeroCard), R2 тег в App (<HeroCard />). Проверка — разбором движка, причины по результату.
// =============================================================================
const S3_LINES = (r, v) => (r === 0 ? r5File(fnOf(v, CARD_M), ['<HeroCard />']) : r5File(fnOf('HeroCard', CARD_M), [v]));
function s3Check(v0, r) {
  const v = v0.trim();
  if (!v) return { why: 'empty' };
  if (hasCyr(v)) return { why: 'cyr' };
  if (r === 0) {
    if (/[()]/.test(v)) return { why: 'parens' };
    const b = r5b(S3_LINES(0, v));
    if (v === 'HeroCard' && b.ok && !b.rt) return { why: 'ok', b };
    if (/^[a-z]/.test(v) && v.toLowerCase() === 'herocard') return { why: 'lowerFn', b };
    return { why: 'typo', b };
  }
  const b = r5b(S3_LINES(1, v));
  if (b.ok && !b.rt && compCount(b.tree, 'HeroCard') === 1 && /^<HeroCard\s*(\/>|><\/HeroCard>)$/.test(v)) return { why: 'ok', b };
  if (/HeroCard\s*\(\s*\)/.test(v)) return { why: 'call', b };
  if (!b.ok) return { why: 'noSlash', b };
  if (/^<\s*[a-z]/.test(v)) return { why: 'lower', b };
  if (b.rt) return { why: 'typo', b };
  if (v.indexOf('<') < 0) return { why: 'noTag', b };
  return { why: 'typo', b };
}
function S3({ p }) {
  const c = C.s3;
  const log = useLog();
  const pick = usePick();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? '<HeroCard />' : '');
  const [shown, setShown] = useState(solved ? '<HeroCard />' : null);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints);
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
    if (res.b) setShown(val.trim());
    if (res.why !== 'ok') { T.miss(c.no[res.why], sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true); sayNow(c.ok, 'cheer');
    if (r === 0) {
      tm.current = setTimeout(() => { setR(1); setVal(''); setShown(null); setOk(false); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); }, reduceMotion() ? 300 : 2400);
    } else {
      put({ done: true });
      log(logOf(T, 's3', 'gap-component', { answer: val.trim() }));
    }
  };
  const lines = S3_LINES(r, shown != null ? shown : r === 0 ? '¤' : '');
  const b = useMemo(() => (shown == null ? (r === 0 ? null : r5b(S3_LINES(1, ''))) : r5b(S3_LINES(r, shown))), [shown, r]);
  const line = r === 0 ? 3 : lnOf(lines, '<div className="list">') + 1;
  const tpl = r === 0 ? 'function ¤() {' : '      ¤';
  const edit = (n) => (n !== line ? null : slotLine(tpl, (
    <input ref={inRef} className={'rx-in' + (T.msg ? ' is-bad' : '')} value={val} disabled={!canTap} size={Math.max(r === 0 ? 9 : 13, val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label="jsx" data-v="in"
      onChange={(e) => { setVal(e.target.value.slice(0, 30)); if (T.msg) T.setMsg(null); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } }} />
  )));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <div className="kz-scene r3-duo">
          <div className="r3-col">
            <RxEditor code={lines} edit={ok ? null : edit} add={ok ? [line] : []} hl={r === 0 ? [lnOf(lines, '<HeroCard />')] : [3]} cls="r4-tight" />
            <div className="r3-save">
              <button type="button" data-v="check" className="kz-btn r3-savebtn" disabled={!canTap} onClick={check}>{pick(UI.check)}</button>
              <span className="r3-kbd"><kbd>Enter</kbd></span>
              {r === 0 ? <span className="r5-name" translate="no">{pick(c.nameCard)}</span> : null}
            </div>
          </div>
          <RxChrome b={b} empty={!b} css={R5_CSS} dev devTab="console" flash={shown} key={'r' + r} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОКАЗ «МНОГО РАЗ» — <HeroCard /> четыре раза: четыре одинаковые карточки Kodi. Разгадка, мост к props.
// =============================================================================
function S4({ p }) {
  const c = C.s4;
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [n, setN] = useState(solved ? 4 : 1);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { say: [{ text: c.steps[1], pose: 'think' }] },
    { act: () => put({ done: true }) }
  ] });
  useAt(!solved, [[1700, () => { sfx('pop', true); setN(2); }], [2400, () => { sfx('pop', true); setN(3); }], [3100, () => { sfx('pop', true); setN(4); }]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const tags = Array.from({ length: n }, () => '<HeroCard />');
  const lines = r5File(fnOf('HeroCard', CARD), tags);
  const b = useMemo(() => r5b(lines), [n]); // eslint-disable-line react-hooks/exhaustive-deps
  const t0 = lnOf(lines, '<HeroCard />');
  const tagLs = tags.map((x, i) => t0 + i);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r3-duo">
          <RxEditor code={lines} hl={demo.idx >= 0 && !solved ? [5, 6, 7] : []} add={!solved && demo.idx < 0 ? tagLs.slice(1) : []} cls="r4-tight" />
          <RxChrome b={b} css={R5_CSS} flash={n} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: сколько карточек; без return; <herocard />. Варианты — маленькие страницы.
// =============================================================================
const s5One = (fn, tag) => r5File(fn, [tag]);
const S5_R = [
  {
    a: { code: r5File(fnOf('HeroCard', cardS('Kodi')), ['<HeroCard />', '<HeroCard />', '<HeroCard />']), wrong: [{ code: r5File([], [].concat(cardS('Kodi'), cardS('Robo'), cardS('Zap'))) }, { code: s5One(fnOf('HeroCard', cardS('Kodi')), '<HeroCard />') }] },
    t: { code: r5File(fnOf('HeroCard', cardS('Kodi')), ['<HeroCard />', '<HeroCard />']), wrong: [{ code: r5File([], [].concat(cardS('Kodi'), cardS('Robo'))) }, { code: s5One(fnOf('HeroCard', cardS('Kodi')), '<HeroCard />') }] },
    right: 0
  },
  {
    a: { code: s5One(['function HeroCard() {', '  <div className="card">', '    <h2>Kodi</h2>', '  </div>', '}', ''], '<HeroCard />'), wrong: [{ code: s5One(fnOf('HeroCard', cardS('Kodi')), '<HeroCard />') }, { err: true }] },
    t: { code: s5One(['function Badge() {', '  <span className="badge">Yangi!</span>', '}', ''], '<Badge />'), wrong: [{ code: s5One(fnOf('Badge', ['<span className="badge">Yangi!</span>']), '<Badge />') }, { err: true }] },
    right: 1
  },
  {
    a: { code: s5One(fnOf('HeroCard', cardS('Kodi')), '<herocard />'), wrong: [{ code: s5One(fnOf('HeroCard', cardS('Kodi')), '<HeroCard />') }, { err: true }] },
    t: { code: s5One(fnOf('heroCard', cardS('Kodi')), '<heroCard />'), wrong: [{ code: s5One(fnOf('HeroCard', cardS('Kodi')), '<HeroCard />') }, { err: true }] },
    right: 2
  }
];
function S5({ p }) {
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
  const R = S5_R[r];
  const Q = twin ? R.t : R.a;
  const ri = twin ? (R.right + 2) % 3 : R.right;
  const opts = useMemo(() => { const o = Q.wrong.slice(); o.splice(ri, 0, { code: Q.code }); return o; }, [r, twin]); // eslint-disable-line react-hooks/exhaustive-deps
  const next = () => {
    if (r + 1 >= S5_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i);
    if (!twin) log({ screenId: 's5', type: 'predict-component', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i, round: r + 1 });
    if (ok) {
      sfx('ok', true); sayNow(c.right, 'cheer');
      tm.current.push(setTimeout(next, reduceMotion() ? 300 : 2200));
    } else {
      miss.current += 1; const m = zwN(c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      tm.current.push(setTimeout(() => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); } }, reduceMotion() ? 400 : 3600));
    }
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg} />
        <div className="kz-scene r3-pred">
          <RxEditor code={Q.code} cls="r3-pred-ed r4-tight" />
          <div className="r3-opts r5-opts">
            {opts.map((o, i) => (
              <div key={r + ':' + twin + ':' + i} role="button" data-v={i} tabIndex={!canTap || ans !== null || done ? -1 : 0} aria-disabled={!canTap || ans !== null || done}
                className={'r3-opt r5-opt' + (ans === i ? (i === ri ? ' is-ok' : ' is-bad') : '') + (ans !== null && ans !== ri && i === ri ? ' is-right' : '')}
                onClick={() => choose(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(i); } }}>
                <span className="r3-opt-bar"><i /><i /><i /><b>localhost:5173</b></span>
                <R5Mini o={o} />
              </div>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОКАЗ «БОЛЬШАЯ БУКВА» — heroCard: место карточки пустое, в консоли два предупреждения React 19, в Elements <herocard>;
// затем HeroCard — карточка на месте.
// =============================================================================
function S6({ p }) {
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [tab, setTab] = useState(solved ? 'elements' : 'console');
  const [big, setBig] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('tap', true); setTab('elements'); } },
    { say: [{ text: c.steps[1], pose: 'rule' }] },
    { act: () => put({ done: true }) }
  ] });
  useAt(!solved && demo.idx === 1, [[4200, () => { sfx('pop', true); setBig(true); }]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const nm = big ? 'HeroCard' : 'heroCard';
  const lines = r5File(fnOf(nm, CARD_M), ['<h1>Kodi Run</h1>', '<' + nm + ' />']);
  const b = useMemo(() => r5b(lines), [big]); // eslint-disable-line react-hooks/exhaustive-deps
  const tagL = lnOf(lines, '<' + nm + ' />');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r3-duo">
          <RxEditor code={lines} hl={[3, tagL]} bad={big ? null : tagL} add={big && !solved ? [3, tagL] : []} cls="r4-tight" />
          <RxChrome b={b} css={R5_CSS} dev devTab={tab} onDevTab={setTab} flash={big} cls="r3-tall" />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. СБОРКА — Header из кусочков по порядку (лишние: header, function Header {, return без скобки), потом <Header /> в App.
// =============================================================================
const S7_P = [
  { id: 'ret', t: 'return (' }, { id: 'fn', t: 'function' }, { id: 'low', t: 'header', bad: 'lower' }, { id: 'close', t: ')' },
  { id: 'name', t: 'Header' }, { id: 'jsx', t: '<header><h1>Kodi Run</h1></header>' }, { id: 'fnBad', t: 'function Header {', bad: 'noParens' },
  { id: 'br', t: '{' }, { id: 'par', t: '()' }, { id: 'retBad', t: 'return', bad: 'retNoParen' }, { id: 'end', t: '}' }
];
const S7_ORDER = ['fn', 'name', 'par', 'br', 'ret', 'jsx', 'close', 'end'];
const S7_SEQ = [['function', 0], [' Header', 0], ['()', 0], [' {', 0], ['  return (', 1], ['    <header><h1>Kodi Run</h1></header>', 2], ['  )', 3], ['}', 4]];
const s7Built = (k) => { const out = []; S7_SEQ.slice(0, k).forEach(([t, l]) => { out[l] = (out[l] || '') + t; }); return out; };
const S7_PUT = [{ t: '<Header />' }, { t: '<header />', why: 'lower' }, { t: 'Header()', why: 'call' }];
const S7_HERO = fnOf('HeroCard', CARD_M);
function S7({ p }) {
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [k, setK] = useState(solved ? 8 : 0);
  const [placed, setPlaced] = useState(solved ? '<Header />' : null);
  const [badP, setBadP] = useState(null);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const done = placed === '<Header />';
  const canTap = useCanAnswer(spoken) && !done;
  const canGo = useAdvanceGate(solved || done, spoken);
  const phase = k < 8 ? 'build' : 'put';
  const tap = (pc) => {
    if (!canTap) return;
    sfx('tap', true);
    if (phase === 'build') {
      if (pc.id === S7_ORDER[k]) { T.hit(); setBadP(null); setK(k + 1); if (k + 1 === 8) setTimeout(() => sayNow(c.askPut, 'point'), 300); return; }
      setBadP(pc.id); T.miss(c.no[pc.bad || 'order'], sayNow);
      return;
    }
    setPlaced(pc.t);
    if (pc.why) { setBadP(pc.t); T.miss(pc.why === 'call' ? C.s3.no.call : c.no.lower, sayNow); return; }
    T.hit(); setBadP(null); sfx('ok', true); sayNow(c.ok, 'cheer'); put({ done: true });
    log(logOf(T, 's7', 'build-header'));
  };
  const built = s7Built(k);
  const fnHeader = k === 8 ? built.concat(['']) : [];
  const appBody = [placed || '', '<HeroCard />', '<HeroCard />'];
  const full = r5File([].concat(S7_HERO, fnHeader), appBody);
  const view = rxFold(full, ['HeroCard']);
  // Пока Header собирается, строки сборки показываются под свёрнутым HeroCard; страница — без Header.
  let shown = view;
  if (k < 8) {
    const base = S7_HERO.length + 3;
    const at = view.nums.indexOf(base);
    const bl = built.length ? built : [''];
    shown = { lines: view.lines.slice(0, at).concat(bl, [''], view.lines.slice(at)), nums: view.nums.slice(0, at).concat(bl.map((x, i) => base + i), [base + bl.length], view.nums.slice(at).map((n) => n + bl.length + 1)) };
  }
  const b = useMemo(() => r5b(full), [k, placed]); // eslint-disable-line react-hooks/exhaustive-deps
  const slotN = lnOf(full, '<div className="list">') + 1;
  const curN = k < 8 ? S7_HERO.length + 3 + Math.max(0, built.length - 1) : null;
  const edit = (n) => {
    if (k < 8 && n === curN) return <><RxLine t={built[built.length - 1] || ''} /><span className="r5-caret" /></>;
    if (k === 8 && !done && n === slotN) return <><RxLine t="      " />{placed ? <span className="r5-tried"><RxLine t={placed} /></span> : <span className="r4-slot is-now" />}</>;
    return null;
  };
  const addN = k < 8 ? shown.nums.filter((n, i) => i >= view.nums.indexOf(S7_HERO.length + 3) && n < S7_HERO.length + 3 + (built.length || 1)) : done && !solved ? [slotN] : [];
  const pieces = phase === 'build' ? S7_P : S7_PUT.map((x, i) => Object.assign({ id: 'p' + i }, x));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={done ? c.askDone : phase === 'put' ? c.askPut : c.ask} hint={done ? null : T.now()} err={!done && !!T.msg} />
        <div className="kz-scene r3-duo">
          <div className="r3-col">
            <RxEditor code={shown.lines} nums={shown.nums} edit={edit} add={addN} cls="r4-tight" />
            <div className="r4-pieces" translate="no">
              {pieces.map((pc) => {
                const used = phase === 'build' && S7_ORDER.indexOf(pc.id) >= 0 && S7_ORDER.indexOf(pc.id) < k;
                return <button key={pc.id} type="button" data-v={pc.id} className={'r4-piece' + (used ? ' is-used' : '') + (badP === pc.id || badP === pc.t ? ' is-bad' : '')} disabled={!canTap || used} onClick={() => tap(pc)}><RxLine t={pc.t} /></button>;
              })}
            </div>
          </div>
          <RxChrome b={b} css={R5_CSS} dev devTab="elements" flash={(done ? 2 : 0) + (k === 8 ? 1 : 0)} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — R1 function footer + <footer /> (тихо пусто), R2 <HeroCard> без «/», R3 HeroCard без return.
// =============================================================================
const S8_FOOT = (nm) => ['function ' + nm + '() {', '  return <p className="foot">Kodi Run 2026</p>', '}', ''];
const S8_HERO3 = (first) => ['function HeroCard() {', first, '    <div className="card"><h2>Kodi</h2></div>', '  )', '}', ''];
const S8_R = [
  { // R1: две строки — функция и тег
    build: (fx) => r5File([].concat(fnOf('HeroCard', CARD_M), S8_FOOT(fx ? fx[0] : 'footer')), ['<HeroCard />', '<' + (fx ? fx[1] : 'footer') + ' />']),
    fold: ['HeroCard'], bad: (L) => [lnOf(L, 'function footer'), lnOf(L, '<footer />')],
    fixes: [['footer', 'Footer'], ['Footer', 'Footer'], ['Footer', 'footer']], show: (f) => ['function ' + f[0] + '() {', '<' + f[1] + ' />'], right: 1
  },
  {
    build: (fx) => r5File([].concat(fnOf('HeroCard', CARD_M), S8_FOOT('Footer')), [fx ? fx[0] : '<HeroCard>', '<Footer />']),
    fold: ['HeroCard', 'Footer'], bad: (L) => [lnOf(L, '<HeroCard>')],
    fixes: [['<HeroCard />'], ['</HeroCard>'], ['<heroCard />']], show: (f) => [f[0]], right: 0
  },
  {
    build: (fx) => r5File([].concat(S8_HERO3(fx ? fx[0] : '  ('), S8_FOOT('Footer')), ['<HeroCard />', '<Footer />']),
    fold: ['Footer'], bad: (L) => [4],
    fixes: [['  return'], ['  retrun ('], ['  return (']], show: (f) => [f[0].trim()], right: 2
  }
];
function S8({ p }) {
  const c = C.s8;
  const log = useLog();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [phase, setPhase] = useState(solved ? 'done' : 'line');
  const [pickL, setPickL] = useState(null);
  const [tryF, setTryF] = useState(null);
  const R = S8_R[r];
  const T = useActTask([c.hints[0], c.hints[1], c.last[r]]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || phase === 'done', spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const fixed = phase === 'ok' || phase === 'done';
  const fx = fixed ? R.fixes[R.right] : tryF != null ? R.fixes[tryF] : null;
  const full = R.build(fx);
  const view = rxFold(full, R.fold);
  const b = useMemo(() => r5b(full), [r, phase, tryF]); // eslint-disable-line react-hooks/exhaustive-deps
  const badLs = R.bad(R.build(null));
  const onLine = (n) => {
    if (!canTap || phase !== 'line') return;
    sfx('tap', true);
    if (badLs.indexOf(n) >= 0) { T.hit(); setPickL(n); setPhase('fix'); return; }
    T.miss(c.no.below, sayNow);
  };
  const onFix = (i) => {
    if (!canTap || phase !== 'fix') return;
    if (i !== R.right) { setTryF(i); T.miss(c.no.fix, sayNow); return; }
    T.hit(); sfx('ok', true); setTryF(null); setPhase('ok');
    sayNow(r === 0 ? c.why[0] : c.ok, 'cheer');
    tm.current = setTimeout(() => {
      if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-component')); return; }
      setR(r + 1); setPhase('line'); setPickL(null); T.setMsg(null); if (T.lad.clear) T.lad.clear();
      sayNow(c.ask, 'explain');
    }, reduceMotion() ? 300 : r === 0 ? 9000 : 2400);
  };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !!T.msg} />
        <div className="kz-scene r3-duo">
          <div className="r3-col">
            <RxEditor code={view.lines} nums={view.nums} hl={phase === 'fix' ? badLs : []} add={phase === 'ok' ? badLs : []} tap={{ on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: pickL, onLine }} cls="r4-tight" />
            {phase === 'fix' ? (
              <div className="r3-fixes r5-fixes" translate="no">
                {R.fixes.map((f, i) => (
                  <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}>
                    {R.show(f).map((t, k) => <span key={k} className="r5-fixln"><RxLine t={t} /></span>)}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <RxChrome b={b} css={R5_CSS} dev devTab={r === 0 ? 'elements' : 'console'} flash={fixed} key={'r' + r} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЙ КОМПОНЕНТ — карточка задания (Footer / Badge / Banner), имя, JSX и два тега в App. Проверка — разбором.
// =============================================================================
const S9_CARDS = [
  { k: 'Footer', jsx: '<footer>Kodi Run 2026</footer>' },
  { k: 'Badge', jsx: '<span className="badge">Yangi!</span>' },
  { k: 'Banner', jsx: '<h1>Kodi Run</h1>' }
];
const s9Lines = (f) => r5File(fnOf(f.name, [f.jsx]), [f.t1, f.t2]);
function s9Check(f) {
  const name = f.name.trim(), jsx = f.jsx.trim(), t1 = f.t1.trim(), t2 = f.t2.trim();
  if (!name || !jsx || (!t1 && !t2)) return { why: 'empty' };
  if (hasCyr(name + jsx + t1 + t2)) return { why: 'cyr' };
  if (/^[a-z]/.test(name)) return { why: 'lower' };
  if (/[()]/.test(name)) return { why: 'parens' };
  const b = r5b(s9Lines({ name, jsx, t1, t2 }));
  if (!b.ok) return { why: 'jsx', b };
  if (!b.rt && b.warns.some((w) => /Invalid DOM property/.test(w.text))) return { why: 'jsx', b };
  if (/\(\s*\)/.test(t1 + t2)) return { why: 'call', b };
  if (/<\s*[a-z]/.test(t1 + ' ' + t2) && !b.rt) return { why: 'lowerTag', b };
  if (b.rt) return { why: 'typo', b };
  const n = compCount(b.tree, name);
  if (n >= 2) return { why: 'ok', b };
  if (n === 1) return { why: 'once', b };
  return { why: 'noTag', b };
}
const S9_SAY = { parens: () => C.s3.no.parens, call: () => C.s3.no.call, lowerTag: () => C.s3.no.lower, noTag: () => C.s3.no.noTag };
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const empty = { name: '', jsx: '', t1: '', t2: '' };
  const [card, setCard] = useState(solved && rec.card ? rec.card : 0);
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
    const g = { name: f.name.trim(), jsx: f.jsx.trim(), t1: f.t1.trim(), t2: f.t2.trim() };
    put({ done: true, f: g, card }); store.set('r5Comp', g);
    log(logOf(T, 's9', 'own-component', { answer: g, artifact: { type: 'react-component' } }));
    sayNow(c.ok, 'cheer');
    setTimeout(() => celebrate(), 500);
  };
  useCtrlS(canTap, save);
  const fill = (x) => (x === '' ? ' ' : x);
  const lines = s9Lines({ name: fill(f.name), jsx: fill(f.jsx), t1: fill(f.t1), t2: fill(f.t2) });
  const b = useMemo(() => (shownF ? r5b(s9Lines({ name: shownF.name.trim(), jsx: shownF.jsx.trim(), t1: shownF.t1.trim(), t2: shownF.t2.trim() })) : null), [shownF]);
  const live = useMemo(() => {
    const nm = f.name.trim();
    const lb = nm && f.jsx.trim() ? r5b(r5File(fnOf(/^[A-Za-z_$][\w$]*$/.test(nm) ? nm : 'X', [f.jsx.trim()]), [])) : null;
    const hasTag = (t) => !!nm && new RegExp('^<\\s*' + nm.replace(/[$]/g, '\\$') + '\\b').test(t.trim());
    return [/^[A-Z]/.test(nm), !!(lb && lb.ok), hasTag(f.t1) || hasTag(f.t2), hasTag(f.t1) && hasTag(f.t2)];
  }, [f]);
  const field = (k, ph, n) => (
    <input className={'rx-in' + (T.msg ? ' is-bad' : '')} value={f[k]} disabled={!canTap} placeholder={pick(ph)} size={Math.max(pick(ph).length + 1, f[k].length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={k} data-v={'in-' + k}
      onChange={(e) => { const v = e.target.value.slice(0, n); setF((o) => Object.assign({}, o, { [k]: v })); if (T.msg) T.setMsg(null); }}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } }} />
  );
  const tpl = { 3: ['function ¤() {', 'name', c.phName, 14], 5: ['    ¤', 'jsx', c.phJsx, 48], 12: ['      ¤', 't1', c.phTag, 24], 13: ['      ¤', 't2', c.phTag, 24] };
  const edit = (n) => (tpl[n] ? slotLine(tpl[n][0], field(tpl[n][1], tpl[n][2], tpl[n][3])) : null);
  const cd = S9_CARDS[card];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <div className="kz-scene r3-duo">
          <div className="r3-col">
            <RxEditor code={lines} edit={ok ? null : edit} cls="r4-tight r4-own" dirty={!ok} />
            <div className="r3-row r5-row">
              <SaveBtn can={canTap} onSave={save} />
              {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no"><RxLine t={'function ' + cd.k + '() … ' + cd.jsx} /><RxLine t={'  <' + cd.k + ' />'} /></span> : null}
            </div>
          </div>
          <div className="r3-col">
            <div className="r5-cards" role="radiogroup">
              {S9_CARDS.map((x, i) => (
                <button key={x.k} type="button" role="radio" aria-checked={card === i} data-v={'card-' + x.k} className={'r5-card' + (card === i ? ' is-on' : '')} disabled={ok} onClick={() => { setCard(i); sfx('tap', true); }}>
                  <b>{pick(c.cards[x.k][0])}</b><span>{pick(c.cards[x.k][1])}</span>
                </button>
              ))}
            </div>
            <RxChrome b={b} empty={!b} css={R5_CSS} dev devTab="console" flash={stamp} cls="r5-s9br" />
            <ul className="r3-chk r4-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка, плашки funksiya · katta harf · <Teg /> · ichma-ich, компонент ученика на странице, мост к import / export.
// =============================================================================
const E1_ROLES = [['fn', '#FA4F28'], ['cap', '#7B5CD6'], ['tag', '#0FA38E'], ['nest', '#2563EB']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const g = store.get('r5Comp') || { name: 'Footer', jsx: '<footer>Kodi Run 2026</footer>' };
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x, pose: i === 0 ? 'sorry' : i === c.say.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const b = useMemo(() => r5b(r5File([].concat(fnOf('HeroCard', CARD), fnOf(g.name, [g.jsx])), ['<' + g.name + ' />', '<HeroCard />', '<HeroCard />', '<' + g.name + ' />'])), []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end">
          <RxChrome b={b} css={R5_CSS} cls="r3-end-br r4-end-br" />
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
  { id: 's8', code: 'LEVEL-2', Comp: S8 },
  { id: 's9', code: 'LEVEL-3', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
