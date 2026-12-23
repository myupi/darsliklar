// =============================================================================
// ЭКРАНЫ УРОКА 3 КУРСА REACT «JSX» (15.12.2026). Решение — docs/resheniya-react/urok-03.md.
// Сцена: слева VS Code с App.jsx (и App.css), справа Chrome localhost:5173 со страницей, плашкой Vite и DevTools.
// Всё, что видно в окне, считает движок tools/rxengine (разбор JSX, ошибки Oxc, предупреждения React 19).
// =============================================================================
// Стили App.css урока (на странице — в своей области .rx-pg).
const R3_CSS = {
  title: ".title { color: #FA4F28; }",
  card: ".card { display: inline-block; padding: 10px 18px; border: 2px solid #FA4F28; border-radius: 14px; background: #FFF4EF; font-family: Arial, sans-serif; }\n.power { color: #12A150; font-weight: bold; }",
  hero: ".hero { color: #7B5CD6; }",
  own: ".card { display: inline-block; padding: 10px 18px; border: 2px solid #FA4F28; border-radius: 14px; background: #FFF4EF; font-family: Arial, sans-serif; }\n.gold { display: inline-block; padding: 10px 18px; border: 2px solid #D4A017; border-radius: 14px; background: #FFF8DC; font-family: Arial, sans-serif; }\n.night { display: inline-block; padding: 10px 18px; border: 2px solid #4338CA; border-radius: 14px; background: #E0E7FF; color: #1E1B4B; font-family: Arial, sans-serif; }"
};
const r3Code = (body) => rxApp(body).join('\n');
// Классы App.css в Уроке 3, экран 9 (строкой под кодом): имя, рамка, фон.
const R3_OWN = [['card', '#FA4F28', '#FFF4EF'], ['gold', '#D4A017', '#FFF8DC'], ['night', '#4338CA', '#E0E7FF']];
const r3Title = (store) => { const t = store.get('r2Title'); return t && !/[<>{}]/.test(t) ? t : 'Kodi Run'; };

// =============================================================================
// S1. КРЮЧОК — очищенный шаблон (плашка без речи), Коди вставляет карточку из курса HTML; «Сохранить» — плашка Vite. Загадка.
// =============================================================================
const S1_PASTE = ['<div class="card">', '  <img src="kodi.png">', '  <h2>Kodi</h2>', '</div>', '<p>Kuch: 90</p>'];
function S1({ p }) {
  const pick = usePick();
  const c = C.s1;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const title = r3Title(store);
  const code0 = useMemo(() => r3Code(['<h1>' + title + '</h1>']), [title]);
  const codeP = useMemo(() => r3Code(['<h1>' + title + '</h1>'].concat(S1_PASTE)), [title]);
  const [pasted, setPasted] = useState(solved);
  const [saved, setSaved] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.say[2] : c.say[0], pose: solved ? 'think' : 'hello' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setPasted(true); } },
    { say: [{ text: c.say[1], pose: 'smile' }] }
  ] });
  const canTap = !solved && !saved && demo.done;
  const canGo = useAdvanceGate(solved || saved, spoken);
  const save = () => {
    if (!canTap) return;
    sfx('soft', true); setSaved(true); put({ done: true });
    log({ screenId: 's1', type: 'hook-paste', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
    setTimeout(() => sayNow(c.say[2], 'wonder'), 600);
  };
  useCtrlS(canTap, save);
  const b = useMemo(() => rxBuild(saved ? codeP : code0), [saved, codeP, code0]);
  const code = (pasted ? codeP : code0).split('\n');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={saved ? c.askDone : canTap ? c.ask : c.askWait} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={saved ? c.askDone : canTap ? c.ask : c.askWait} />
        <div className="kz-scene r3-duo">
          <div className="r3-col">
            <RxEditor code={code} add={pasted && !saved ? [6, 7, 8, 9, 10] : []} dirty={pasted && !saved} />
            <SaveBtn can={canTap} onSave={save} />
          </div>
          <RxChrome b={b} dev devTab="console" badge={!saved ? { k: 'clean', t: pick(c.clean) } : null} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «JSX В RETURN» — строки return загораются, h1 появляется в окне; скобки после return.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const store = useStore();
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const code = useMemo(() => r3Code(['<h1>' + r3Title(store) + '</h1>']), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [hl, setHl] = useState(solved ? [4, 6] : []);
  const [shown, setShown] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { setHl([5]); setShown(true); sfx('pop', true); } },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { act: () => { setHl([4, 6]); sfx('tap', true); } },
    { say: [{ text: c.steps[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  useAt(!solved, [[1800, () => { sfx('tap', true); setHl([3, 4, 5, 6, 7]); }], [4200, () => setHl([4, 5, 6])]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const b = useMemo(() => rxBuild(code), [code]);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r3-duo">
          <RxEditor code={code.split('\n')} hl={hl} />
          <RxChrome b={b} empty={!shown} flash={shown} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПРЕДСКАЗАНИЕ — 3 раунда; после промаха — близнец того же раунда. Варианты — мини-страницы.
// =============================================================================
const RAW = (lines) => ({ raw: lines.join('') });
const S3_ROUNDS = [
  { a: ['<div>', '  <h1>Kodi Run</h1>', "  <p>Yugur va tanga yig'</p>", '</div>'], t: ['<div>', '  <h2>Robo</h2>', '  <p>Kuch: 70</p>', '</div>'],
    wrong: (x) => [['<div>', '  ' + x[2].trim(), '  ' + x[1].trim(), '</div>'], RAW(x)], right: 1 },
  { a: ['<ul>', '  <li>Kodi</li>', '  <li>Robo</li>', '  <li>Zap</li>', '</ul>'], t: ['<ul>', '  <li>Tanga</li>', '  <li>Yurak</li>', '  <li>Kalit</li>', '</ul>'],
    wrong: (x) => [['<ol>'].concat(x.slice(1, -1), ['</ol>']), ['<p>' + x.slice(1, -1).map((s) => s.replace(/<\/?li>/g, '').trim()).join(' ') + '</p>']], right: 2 },
  { a: ['<button>Boshlash</button>'], t: ['<button>Qayta</button>'],
    wrong: (x) => [['<p>' + x[0].replace(/<\/?button>/g, '') + '</p>'], ['<h1>' + x[0].replace(/<\/?button>/g, '') + '</h1>']], right: 0 }
];
function S3Mini({ v }) {
  if (v.raw) return <div className="rx-pg r3-raw">{v.raw}</div>;
  const b = rxBuild(r3Code(v));
  return <RxPage tree={b.tree} />;
}
function S3({ p }) {
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [twin, setTwin] = useState(false);
  const [ans, setAns] = useState(solved ? S3_ROUNDS[2].right : null);
  const [done, setDone] = useState(solved);
  const [msg, setMsg] = useState(null);
  const miss = useRef(0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.ask, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || done, spoken);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const R = S3_ROUNDS[r];
  const code = twin ? R.t : R.a;
  const ri = twin ? (R.right + 2) % 3 : R.right;
  const opts = useMemo(() => {
    const w = R.wrong(code);
    const o = [w[0], w[1]];
    o.splice(ri, 0, code);
    return o;
  }, [r, twin]); // eslint-disable-line react-hooks/exhaustive-deps
  const next = () => {
    if (r + 1 >= S3_ROUNDS.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i);
    if (!twin) log({ screenId: 's3', type: 'predict-jsx', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i, round: r + 1 });
    if (ok) {
      sfx('ok', true); sayNow(c.right, 'cheer');
      tm.current.push(setTimeout(next, reduceMotion() ? 300 : 1900));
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
          <RxEditor code={rxApp(code, [])} hl={code.map((x, k) => k + 3)} cls="r3-pred-ed" />
          <div className="r3-opts">
            {opts.map((v, i) => (
              <div key={r + ':' + twin + ':' + i} role="button" data-v={i} tabIndex={!canTap || ans !== null || done ? -1 : 0} aria-disabled={!canTap || ans !== null || done}
                className={'r3-opt' + (ans === i ? (i === ri ? ' is-ok' : ' is-bad') : '') + (ans !== null && ans !== ri && i === ri ? ' is-right' : '')}
                onClick={() => choose(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(i); } }}>
                <span className="r3-opt-bar"><i /><i /><i /><b>localhost:5173</b></span>
                <S3Mini v={v} />
              </div>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОКАЗ «className» — class: стиль есть, в консоли предупреждение React; className — предупреждение уходит.
// =============================================================================
function S4({ p }) {
  const c = C.s4;
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [fixed, setFixed] = useState(solved);
  const [hl, setHl] = useState([]);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setFixed(true); setHl([]); } },
    { say: [{ text: c.steps[1], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  useAt(!solved, [[1700, () => { sfx('tap', true); setHl([5]); }]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = r3Code(['<h1 ' + (fixed ? 'className' : 'class') + '="title">Kodi Run</h1>']);
  const b = useMemo(() => rxBuild(code), [code]);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r3-duo">
          <div className="r3-col">
            <RxEditor code={code.split('\n')} hl={hl} add={fixed && !solved ? [5] : []} tabs={['App.jsx', 'App.css']} />
            <RxCss css={R3_CSS.title} />
          </div>
          <RxChrome b={b} css={R3_CSS.title} dev devTab="console" />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПОЛЕ — имя атрибута: R1 у карточки, R2 у абзаца. Успех — className; class / classname / class-name — свои причины.
// =============================================================================
const S5_R = [
  { body: (v) => ['<div ' + v + '="card">', '  <h2>Kodi</h2>', '  <p className="power">Kuch: 90</p>', '</div>'], line: 5, tpl: '    <div ¤="card">' },
  { body: (v) => ['<div className="card">', '  <h2>Kodi</h2>', '  <p ' + v + '="power">Kuch: 90</p>', '</div>'], line: 7, tpl: '      <p ¤="power">Kuch: 90</p>' }
];
function s5Why(v) {
  const t = v.trim();
  if (!t) return 'empty';
  if (/[а-яё]/i.test(t)) return 'cyr';
  if (/[="']/.test(t)) return 'quotes';
  if (t === 'className') return 'ok';
  if (t === 'class') return 'class';
  if (t.toLowerCase() === 'classname') return 'caseWrong';
  if (/^class[-_ ]?name$/i.test(t)) return 'hyphen';
  return 'other';
}
const s5Renders = (v) => /^[A-Za-z][A-Za-z0-9_-]*$/.test(v.trim());
function S5({ p }) {
  const c = C.s5;
  const log = useLog();
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? 'className' : '');
  const [shownV, setShownV] = useState(solved ? 'className' : '');
  const [ok, setOk] = useState(solved);
  const [stamp, setStamp] = useState(0);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const inRef = useRef(null);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => { if (canTap && inRef.current && window.matchMedia && window.matchMedia('(min-width: 760px)').matches) inRef.current.focus({ preventScroll: true }); }, [canTap, r]);
  const R = S5_R[r];
  const check = () => {
    if (!canTap) return;
    const why = s5Why(val);
    if (why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (s5Renders(val)) { setShownV(val.trim()); setStamp((n) => n + 1); }
    if (why !== 'ok') { T.miss(c.no[why], sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true);
    sayNow(c.ok, 'cheer');
    if (r === 0) {
      tm.current = setTimeout(() => { setR(1); setVal(''); setShownV(''); setOk(false); T.lad.clear && T.lad.clear(); sayNow(c.ask[1], 'explain'); }, reduceMotion() ? 300 : 2400);
    } else {
      put({ done: true });
      log(logOf(T, 's5', 'gap-classname', { answer: val.trim() }));
    }
  };
  const prevAttr = r === 1 ? 'className' : null;
  const bodyNow = R.body(shownV || 'data-x');
  const code = r3Code(bodyNow);
  const b = useMemo(() => rxBuild(shownV ? code : r3Code(R.body('data-x'))), [code, shownV, r]); // eslint-disable-line react-hooks/exhaustive-deps
  const edit = (n) => (n !== R.line ? null : slotLine(R.tpl, (
    <input ref={inRef} className={'rx-in' + (T.msg ? ' is-bad' : '')} value={val} disabled={!canTap} size={Math.max(9, val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label="attribute"
      onChange={(e) => { setVal(e.target.value.slice(0, 24)); if (T.msg) T.setMsg(null); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } }} />
  )));
  const pick = usePick();
  const shown = code.split('\n');
  void prevAttr;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <div className="kz-scene r3-duo">
          <div className="r3-col">
            <RxEditor code={shown} edit={ok ? null : edit} add={ok ? [R.line] : []} tabs={['App.jsx', 'App.css']} />
            <RxCss css={R3_CSS.card} />
            <div className="r3-save"><button type="button" data-v="check" className="kz-btn r3-savebtn" disabled={!canTap} onClick={check}>{pick(UI.check)}</button><span className="r3-kbd"><kbd>Enter</kbd></span><RxSample T={T} off={ok} lines={[R.tpl.replace('¤', 'className').trim()]} /></div>
          </div>
          <RxChrome b={b} css={R3_CSS.card} dev devTab="console" flash={stamp} key={'r' + r} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОКАЗ «ЗАКРЫТЫЕ ТЕГИ» — <img …> → плашка Vite; « />» — картинка появилась; так же input и br.
// =============================================================================
function S6({ p }) {
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [fixed, setFixed] = useState(solved);
  const [chips, setChips] = useState(solved);
  const [hl, setHl] = useState([]);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setFixed(true); setHl([]); } },
    { say: [{ text: c.steps[1], pose: 'smile' }] },
    { act: () => { setChips(true); put({ done: true }); } }
  ] });
  useAt(!solved, [[2600, () => { sfx('tap', true); setHl([6]); }]]);
  useAt(!solved && demo.idx === 1, [[3000, () => { sfx('tap', true); setChips(true); }]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = r3Code(['<div className="card">', '  <img src="kodi.png"' + (fixed ? ' />' : '>'), '  <h2>Kodi</h2>', '</div>']);
  const b = useMemo(() => rxBuild(code), [code]);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r3-duo">
          <div className="r3-col">
            <RxEditor code={code.split('\n')} hl={hl} add={fixed && !solved ? [6] : []} />
            {chips ? <div className="r3-chips" translate="no">{['<img />', '<input />', '<br />'].map((t, i) => <code key={t} style={{ '--i': i }}>{t}</code>)}</div> : null}
          </div>
          <RxChrome b={b} css={R3_CSS.card} dev devTab="console" flash={fixed} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. НАЙДИ И ПОЧИНИ — 3 раунда: нажать строку, потом выбрать исправление из трёх. R3 — только предупреждение в консоли.
// =============================================================================
const S7_R = [
  { body: ['<div className="card">', '  <img src="robo.png">', '  <h2>Robo</h2>', '  <p>Kuch: 70</p>', '</div>'], line: 6, css: 'card',
    fixes: ['  <img src="robo.png" />', '  <img src="robo.png">/', '  <img/ src="robo.png">'], right: 0 },
  { body: ['<div className="card">', '  <h2>Ismingiz</h2>', '  <input type="text">', '  <button>Boshlash</button>', '</div>'], line: 7, css: 'card',
    fixes: ['  <input type="text" \\>', '  <input type="text" />', '  <input type="text">/'], right: 1 },
  { body: ['<div className="card">', '  <h1 class="hero">Kodi Run</h1>', '  <p className="power">Kuch: 90</p>', '</div>'], line: 6, css: 'hero',
    fixes: ['  <h1 classname="hero">Kodi Run</h1>', '  <h1 class-name="hero">Kodi Run</h1>', '  <h1 className="hero">Kodi Run</h1>'], right: 2 }
];
function S7({ p }) {
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [phase, setPhase] = useState(solved ? 'done' : 'line');
  const [pickL, setPickL] = useState(null);
  const [badFix, setBadFix] = useState(null);
  const T = useActTask([c.hints[0], c.hints[1], c.last[r]]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok3 : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || phase === 'done', spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const R = S7_R[r];
  const fixedBody = R.body.map((x, k) => (k + 5 === R.line ? R.fixes[R.right] : x));
  const isFixed = phase === 'ok' || phase === 'done';
  const code = r3Code(isFixed ? fixedBody : R.body);
  const css = R.css === 'hero' ? R3_CSS.card + '\n' + R3_CSS.hero : R3_CSS.card;
  const b = useMemo(() => rxBuild(code), [code]);
  const onLine = (n) => {
    if (!canTap || phase !== 'line') return;
    sfx('tap', true);
    if (n === R.line) { T.hit(); setPickL(n); setPhase('fix'); return; }
    T.miss(n > R.line ? c.no.below : c.no.above, sayNow);
  };
  const onFix = (i) => {
    if (!canTap || phase !== 'fix') return;
    if (i !== R.right) { setBadFix(i); T.miss(c.no.fix, sayNow); return; }
    T.hit(); sfx('ok', true); setBadFix(null); setPhase('ok');
    sayNow(r === 2 ? c.ok3 : c.ok, 'cheer');
    tm.current = setTimeout(() => {
      if (r + 1 >= S7_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's7', 'fix-jsx')); return; }
      setR(r + 1); setPhase('line'); setPickL(null); T.setMsg(null); T.lad.clear();
      sayNow(r + 1 === 2 ? c.ask3 : c.ask, 'explain');
    }, reduceMotion() ? 300 : 2400);
  };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : r === 2 ? c.ask3 : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={phase === 'ok' || phase === 'done' ? null : T.now()} err={phase !== 'ok' && phase !== 'done' && !!T.msg} />
        <div className="kz-scene r3-duo">
          <div className="r3-col">
            <RxEditor code={code.split('\n')} add={phase === 'ok' ? [R.line] : []} tap={{ on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: pickL, onLine }} />
            {phase === 'fix' ? (
              <div className="r3-fixes" translate="no">
                {R.fixes.map((f, i) => (
                  <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (badFix === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}><RxLine t={f.trim()} /></button>
                ))}
              </div>
            ) : null}
          </div>
          <RxChrome b={b} css={css} dev devTab="console" flash={isFixed} key={'r' + r} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. ПОКАЗ «ОДИН РОДИТЕЛЬ» — соседние теги → плашка; div вокруг — работает; пустой тег <> — в Elements лишнего div нет. Разгадка.
// =============================================================================
const S8_A = ['<h1>Kodi Run</h1>', "<p>Yugur va tanga yig'</p>"];
const S8_B = ['<div>', '  <h1>Kodi Run</h1>', "  <p>Yugur va tanga yig'</p>", '</div>'];
const S8_C = ['<>', '  <h1>Kodi Run</h1>', "  <p>Yugur va tanga yig'</p>", '</>'];
function S8({ p }) {
  const c = C.s8;
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 2 : 0);
  const [hl, setHl] = useState([]);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setSt(1); setHl([]); } },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { act: () => { setSt(2); } },
    { say: [{ text: c.steps[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  useAt(!solved, [[2400, () => { sfx('tap', true); setHl([5, 6]); }]]);
  useAt(!solved && demo.idx === 1, [[3600, () => { sfx('pop', true); setSt(2); }]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const body = st === 0 ? S8_A : st === 1 ? S8_B : S8_C;
  const code = r3Code(body);
  // В Elements лишний div (вариант 2) подсвечен: у пустого тега <> его нет.
  const b = useMemo(() => {
    const x = rxBuild(code);
    if (x.dom && st === 1) x.dom = x.dom.map((r) => (r.d === 1 && (r.open === 'div' || r.end === 'div') ? Object.assign({}, r, { hl: true }) : r));
    return x;
  }, [code, st]);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r3-duo">
          <RxEditor code={code.split('\n')} hl={st === 0 ? hl : []} add={st > 0 && !solved ? [5, 8] : []} />
          <RxChrome b={b} dev devTab={st === 0 ? 'console' : 'elements'} flash={st} cls="r3-tall" />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЯ КАРТОЧКА — три поля: class, имя, сила. «Сохранить» — страница обновляется; чек-лист.
// =============================================================================
const S9_TPL = { 5: '    <div className="¤">', 7: '      <h2>¤</h2>', 8: '      <p>Kuch: ¤</p>' };
const s9Body = (f) => ['<div className="' + f.cls + '">', '  <img src="kodi.png" />', '  <h2>' + f.name + '</h2>', '  <p>Kuch: ' + f.power + '</p>', '</div>'];
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const empty = { cls: '', name: '', power: '' };
  const [f, setF] = useState(solved ? rec.f : empty);
  const [saved, setSaved] = useState(solved ? rec.f : empty);
  const [ok, setOk] = useState(solved);
  const [stamp, setStamp] = useState(0);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const save = () => {
    if (!canTap) return;
    const all = [f.cls, f.name, f.power];
    if (all.some((x) => /[<>]/.test(x))) { T.miss(c.no.tags, sayNow); return; }
    if (/["'={}]/.test(f.cls)) { T.miss(c.no.quote, sayNow); return; }
    if (all.some((x) => /[{}]/.test(x))) { T.miss(c.no.tags, sayNow); return; }
    if (all.some((x) => !x.trim())) { T.note(c.no.empty, sayNow); return; }
    const g = { cls: f.cls.trim(), name: f.name.trim(), power: f.power.trim() };
    T.hit(); sfx('ok', true); setSaved(g); setStamp((n) => n + 1); setOk(true);
    put({ done: true, f: g }); store.set('r3Card', g);
    log(logOf(T, 's9', 'own-card', { answer: g, artifact: { type: 'react-jsx-card' } }));
    sayNow(c.ok, 'cheer');
    setTimeout(() => celebrate(), 500);
  };
  useCtrlS(canTap, save);
  const code = r3Code(s9Body(ok ? saved : f));
  const b = useMemo(() => rxBuild(r3Code(s9Body(saved))), [saved]);
  const field = (k, ph, n) => (
    <input className={'rx-in' + (T.msg ? ' is-bad' : '')} value={f[k]} disabled={!canTap} placeholder={pick(ph)} size={Math.max(pick(ph).length + 1, f[k].length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={k} data-v={'in-' + k}
      onChange={(e) => { const v = e.target.value.slice(0, n); setF((o) => Object.assign({}, o, { [k]: v })); if (T.msg) T.setMsg(null); }}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } }} />
  );
  const edit = (n) => (S9_TPL[n] ? slotLine(S9_TPL[n], n === 5 ? field('cls', c.phCls, 16) : n === 7 ? field('name', c.phName, 18) : field('power', c.phPower, 6)) : null);
  const chk = [!!f.cls.trim() && !/["'<>={}]/.test(f.cls), true, true, !!(f.name.trim() && f.power.trim())];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <div className="kz-scene r3-duo">
          <div className="r3-col">
            <RxEditor code={code.split('\n')} edit={ok ? null : edit} tabs={['App.jsx', 'App.css']} dirty={!ok && (f.cls !== saved.cls || f.name !== saved.name || f.power !== saved.power)} />
            <div className="r3-cssline" translate="no"><span className="r3-cssname"><em className="rx-ext is-css" />App.css</span>{R3_OWN.map(([n, bd, bg]) => <code key={n} style={{ '--bd': bd, '--bg': bg }}>.{n}</code>)}</div>
            <div className="r3-row">
              <SaveBtn can={canTap} onSave={save} />
              <RxSample T={T} off={ok} lines={['className="gold"', '<h2>Robo</h2>', '<p>Kuch: 75</p>']} />
              <ul className="r3-chk">{c.checks.map((t, i) => <li key={i} className={chk[i] ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
            </div>
          </div>
          <RxChrome b={b} css={R3_CSS.own} dev devTab="console" flash={stamp} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка, плашки JSX · className · /> · bitta ota teg, карточка ученика, мост к «Данные в JSX».
// =============================================================================
const E1_ROLES = [['jsx', '#FA4F28'], ['cls', '#7B5CD6'], ['close', '#0FA38E'], ['parent', '#2563EB']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const card = store.get('r3Card') || { cls: 'card', name: 'Kodi', power: '90' };
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x, pose: i === 0 ? 'sorry' : i === c.say.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const b = useMemo(() => rxBuild(r3Code(s9Body(card))), []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end">
          <RxChrome b={b} css={R3_CSS.own} cls="r3-end-br" />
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
  { id: 's3', code: 'PREDICT', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: S4 },
  { id: 's5', code: 'LEVEL-1', Comp: S5 },
  { id: 's6', code: 'SHOW', Comp: S6 },
  { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's8', code: 'SHOW', Comp: S8 },
  { id: 's9', code: 'LEVEL-3', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
