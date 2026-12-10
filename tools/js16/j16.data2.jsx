// ── Урок 28, экраны S5–S8 и E1 (продолжение j16.data.jsx) ─────────────────────────────────────────────────────────────────────
const K_EVENTS = ['click', 'dblclick', 'contextmenu', 'mousedown', 'mouseup', 'mouseover', 'mouseout', 'mouseenter', 'mouseleave', 'mousemove', 'pointerdown', 'pointerup', 'keydown', 'keyup', 'keypress', 'beforeinput', 'input', 'change', 'focus', 'blur', 'focusin', 'focusout', 'submit', 'reset', 'select', 'scroll', 'wheel', 'resize', 'load', 'online', 'offline', 'paste', 'copy', 'cut', 'touchstart', 'touchend', 'drag', 'drop'];
const EARLY_EV = ['keydown', 'keypress', 'beforeinput'];
const CLICK_EV = ['click', 'dblclick', 'mousedown', 'mouseup', 'pointerdown', 'pointerup', 'touchstart', 'touchend'];
const PROPS_OTHER = ['id', 'type', 'defaultValue', 'valueAsNumber', 'outerHTML', 'name', 'className', 'classList', 'style', 'title', 'disabled', 'checked', 'size', 'length', 'form', 'hidden', 'dir', 'lang'];
// Лестница причин события — общая для S5 R2 и S8 (тексты нейтральные).
function evReason(v, M) {
  const lc = v.toLowerCase();
  if (lc.slice(0, 2) === 'on' && K_EVENTS.indexOf(lc) < 0 && K_EVENTS.indexOf(lc.slice(2)) >= 0) return M.onPrefix28;
  if (K_EVENTS.indexOf(lc) >= 0 && v !== lc) return M.caseEv28;
  if (EARLY_EV.indexOf(v) >= 0) return M.early;
  if (v === 'keyup') return M.keyupEv;
  if (v === 'change') return M.changeEv;
  if (CLICK_EV.indexOf(v) >= 0) return M.clickEv;
  if (K_EVENTS.indexOf(v) >= 0) return M.otherEvent28;
  return M.noEvent28;
}
const rowOfSnap = (s, ix, pre, post, pick) => ({ v: valShown(s.typed, pick), want: pre + s.typed + post, got: s.texts[ix], ok: s.texts[ix] === pre + s.typed + post });
const pick5 = (a) => (a.length <= 5 ? a : [a[0], a[Math.floor(a.length / 2) - 1], a[Math.floor(a.length / 2)], a[a.length - 2], a[a.length - 1]]);

// ── S5 · LEVEL «Приветствие слушает»: три раунда — свойство, событие, запись в value; успех по результату серии ──────────────────
const BTN_CLEAR = 'let clearBtn = document.querySelector("#clear");';
const s5Code = (r, v, l) => (r === 0 ? [Q_NAME, Q_HELLO, 'function greet() {', '  hello.textContent = "' + O('helloPre', l) + '" + nameInp.' + v + ' + "!";', '}', listenN('input', 'greet')]
  : r === 1 ? [Q_NAME, Q_HELLO].concat(greetFn(l), ['nameInp.addEventListener("' + v + '", greet);'])
    : [Q_NAME, BTN_CLEAR, 'function clear() {', '  nameInp.' + v + ' = "";', '}', 'clearBtn.addEventListener("click", clear);']);
const s5Spec = (r, l) => (r === 0 ? [{ type: O('ali', l) }] : r === 1 ? [{ type: O('ali', l) }, { erase: 1 }] : [{ type: O('ali', l) }, { click: 'clear' }]);
function s5Rows(r, tr, P, l, pick) {
  const hix = ixOf(P, 'hello'), nix = ixOf(P, 'name');
  if (r === 2) { const v = dom6Vals(tr, tr.steps.length)[nix]; const got = v == null ? '' : v; return [{ v: O('clear', l), want: pick(UI.emptyField), got: valShown(got, pick), ok: got === '' }]; }
  return dom6Snaps(tr, [hix]).map((s) => rowOfSnap(s, hix, O('helloPre', l), '!', pick));
}
function s5Check(r, v, P, l) {
  const M = C.s5.rounds[r].msgs, G = C.s5.msgs;
  if (!v) return { m: C.s5.rounds[r].empty, empty: true };
  const code = s5Code(r, v, l);
  let tr = null;
  const run = () => { if (!tr) tr = runSer(code, P, s5Spec(r, l)); return tr; };
  const res = (m, ran) => ({ m, code: ran ? code : null, tr: ran ? run() : null });
  const bad = (t) => !!t.syn || !!errOf(t);
  const hix = ixOf(P, 'hello'), nix = ixOf(P, 'name');
  if (r === 1) {
    if (CYR.test(v)) return res(M.cyrEv);
    if (v === 'input') return res(null, true);
    if (/["'`(),;]/.test(v)) return res(M.wholeEv);
    if (bad(run())) return res(G.other, true);
    return res(evReason(v, M), true);
  }
  if (CYR.test(v)) return res(G.cyrJs);
  const t = run();
  const pre = O('helloPre', l);
  const okRun = !bad(t) && (r === 0 ? (() => { const sn = dom6Snaps(t, [hix]); return sn.length === 3 && sn.every((s) => s.texts[hix] === pre + s.typed + '!'); })() : dom6Vals(t, t.steps.length)[nix] === '');
  if (okRun) return res(null, true);
  if (v[0] === '.') return res(M.dotTwice);
  if (/^value\s*\(/i.test(v)) return res(M.callValue);
  if (/["'`\s()+=;]/.test(v) || /nameInp/.test(v)) return res(M.whole);
  if (bad(t)) return res(G.other, true);
  const tc = v === 'textContent' || v === 'innerText' || v === 'innerHTML';
  if (r === 0) {
    if (tc) return res(M.textOfInput, true);
    if (v.toLowerCase() === 'value') return res(M.caseValue, true);
    if (v === 'placeholder') return res(M.placeholderProp, true);
    if (dom6Snaps(t, [hix]).some((s) => /undefined/.test(s.texts[hix]))) return res(M.undef, true);
    if (PROPS_OTHER.indexOf(v) >= 0) return res(M.wrongProp28, true);
    return res(G.other, true);
  }
  if (v === 'outerHTML') return res(G.other, true);
  if (tc) return res(M.textOfInput3, true);
  if (v === 'placeholder') return res(M.placeholderErase, true);
  if (v.toLowerCase() === 'value') return res(M.caseValue3, true);
  if (PROPS_OTHER.indexOf(v) >= 0 || /^[A-Za-z_$][\w$]*$/.test(v)) return res(M.notCleared, true);
  return res(G.other, true);
}
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const lang = useLang();
  const P = useLessonPage('hello');
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [okR, setOkR] = useState(solved);
  const ty = useTagTyping({ max: 24 });
  const TR = c.rounds[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const okCode = s5Code(2, 'value', lang);
  const [shown, setShown] = useState(solved ? okCode : null);
  const [tr, setTr] = useState(() => (solved ? runSer(okCode, P, s5Spec(2, lang)) : null));
  const [runN, setRunN] = useState(0);
  const A = useDomAnim6(tr, r + ':' + runN, 520, 200, shown);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0 });
  const third = useRef(false), emp = useRef(0);
  const [waitNext, setWaitNext] = useState(false);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const led = useIdleLed(canTap && !okR && !ty.val, 0);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => {
    if (!waitNext || !spoken || (tr && A.fresh)) return;
    setWaitNext(false);
    tm.current = setTimeout(() => {
      setR((x) => x + 1); setOkR(false); setShown(null); setTr(null); ty.setVal(''); T.setMsg(null); T.lad.clear();
      rs.current = { tries: 0, misses: 0 };
      sayNow(c.rounds[r + 1].ask, 'explain');
    }, reduceMotion() ? 100 : 700);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = () => {
    if (!canTap || okR || waitNext) return;
    const v = stripSemi(ty.val);
    const res = s5Check(r, v, P, lang);
    if (res.empty) { T.setMsg(zwN(res.m, ++emp.current)); sayNow(res.m, 'think'); return; }
    rs.current.tries += 1;
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    if (res.m) { rs.current.misses += 1; missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0 };
    if (r < 2) { sfx('ok', true); tm.current = setTimeout(() => { sayNow(TR.right, 'smile'); setWaitNext(true); }, domMs2(res.tr, 520, 200)); return; }
    put({ done: true });
    const allMiss = stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0);
    const h = helpOf(hm, third.current, allMiss);
    log(T.logRec('s5', 'fill-type', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, solved: solvedOf(h) }, h)));
    sfx('win', true);
    tm.current = setTimeout(() => sayNow(joinL(TR.right, c.ok), 'cheer'), domMs2(res.tr, 520, 200));
  };
  const code = shown || s5Code(r, '¤', lang);
  const gap = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 24, led, false);
  const AA = tr ? A : null;
  const q = (k) => <span key={k} className="j1-str">"</span>;
  const gi = r === 1 ? 5 : 3;
  const pre = O('helloPre', lang);
  const lines = codeLines(code, AA).map((x, i) => {
    if (okR || i !== gi) return x;
    const cls = 'is-hl j1-line' + execCls(AA, gi + 1);
    if (r === 0) return codeLine('l' + gi, kp(jsParts('  hello.textContent = "' + pre + '" + '), 'a').concat([<span key="gw" className="j10-gw">{kp(jsParts('nameInp.'), 'n')}{gap}{kp(jsParts(' + "!";'), 'b')}</span>]), { d: 1, cls });
    if (r === 1) return codeLine('l' + gi, kp(jsParts('nameInp.addEventListener('), 'a').concat([<span key="gw" className="j10-gw">{q('q1')}{gap}{q('q2')}{kp(jsParts(', greet);'), 'b')}</span>]), { d: 0, cls });
    return codeLine('l' + gi, kp(jsParts('  nameInp.'), 'a').concat([<span key="gw" className="j10-gw">{gap}{kp(jsParts(' = "";'), 'b')}</span>]), { d: 1, cls });
  });
  const tbl = tr ? s5Rows(r, tr, P, lang, pick) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === 2) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j13-gap j27-s5 j28-s5 j27-r' + r + (tr ? '' : ' is-norun')} left={<>
          <span className="j1-dots">{[0, 1, 2].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {tbl ? <RunTable rows={tbl} col={UI.inField} cls="j13b-runs" /> : null}
          {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
        </>} right={<PageSide6 P={P} A={AA} />} />
        {!okR ? <KeyRow keys={[]} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 1} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S6 · LEVEL «Карточка повторяет»: три места × кусочек → ключ; потом видимая и скрытая серии ───────────────────────────────────
const S6_TOK = [
  { id: 'nv', t: 'nickInp.value' }, { id: 'ni', t: 'nickInp' }, { id: 'in', t: '"input"' },
  { id: 'tc', t: 'nickInp.textContent' }, { id: 'cd', t: 'card' }, { id: 'kd', t: '"keydown"' }, { id: 'ui', t: '"Input"' }
];
const S6_EXP = ['nv', 'ni', 'in'];
const s6Code = (l, a, b, d) => ['let nickInp = document.querySelector("#nick");', 'let card = document.querySelector("#card");', 'function show() {', '  card.textContent = "' + O('nickLabel', l) + '" + ' + a + ';', '}', b + '.addEventListener(' + d + ', show);'];
function s6Miss(k0, id) {
  const M = C.s6.msgs;
  if (k0 === 0) return id === 'ni' ? M.elPiece : id === 'tc' ? M.textPiece : id === 'cd' ? M.p1card : M.p1;
  if (k0 === 1) return id === 'cd' ? M.cardListens : id === 'tc' ? M.strListens : M.p2;
  return id === 'kd' ? M.keyPiece : id === 'ui' ? M.casePiece : M.p3;
}
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const lang = useLang();
  const P = useLessonPage('nick');
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [placed, setPlaced] = useState(solved ? S6_EXP.slice() : []);
  const k = placed.length;
  const [order] = useState(() => shuffled(S6_TOK.length));
  const [bad, setBad] = useState(null);
  const [ledK, setLedK] = useState(null);
  const [exK, setExK] = useState(null);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const posMiss = useRef([0, 0, 0]);
  const litUsed = useRef(false), third = useRef(false);
  const [phase, setPhase] = useState(solved ? 2 : 0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tokText = (id) => S6_TOK.find((x) => x.id === id).t;
  const code = useMemo(() => s6Code(lang, 'nickInp.value', 'nickInp', '"input"'), [lang]);
  const trV = useMemo(() => runSer(code, P, [{ type: O('bars', lang) }]), [P, code, lang]);
  const trH = useMemo(() => runSer(code, P, [{ type: O('lochin', lang) }, { erase: 2 }]), [P, code, lang]);
  const A = useDomAnim6(phase === 1 ? trV : null, phase, 460, 120, code);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const tap = (id) => {
    if (!canTap || k >= 3) return;
    if (S6_EXP[k] !== id) {
      const j = posMiss.current[k]; posMiss.current[k] = j + 1;
      shake(setBad, id);
      const m = j === 0 ? s6Miss(k, id) : j === 1 ? c.hints[1] : j === 2 ? c.hints[2] : c.hintLit;
      if (j === 2) { setExK(k); third.current = true; }
      if (j >= 3) { setLedK(k); third.current = true; }
      missN(T, m, sayNow); return;
    }
    if (ledK === k) litUsed.current = true;
    if (T.lad.lv >= 3) third.current = true;
    T.hit(); sfx('pop', true); setLedK(null); setExK(null); T.lad.clear();
    const np = placed.concat([id]);
    setPlaced(np);
    if (np.length === 3) {
      const hmAt = { current: hm.current }, askedAt = T.lad.asked.current;
      setPhase(1);
      later(() => {
        setPhase(2);
        put({ done: true });
        const misses = posMiss.current.reduce((a, x) => a + x, 0);
        const h = helpOf(hmAt, third.current || litUsed.current, misses);
        log(T.logRec('s6', 'build-input', Object.assign({ correct: !litUsed.current && !third.current, firstTry: misses === 0, hints: askedAt, depth: hmAt.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, solved: solvedOf(h) }, h)));
        sfx('win', true); sayNow(c.ok, 'cheer');
      }, domMs2(trV, 460, 120) + 500);
    }
  };
  const done = k >= 3;
  const pre = O('nickLabel', lang);
  let lines;
  if (done) lines = codeLines(code, phase === 1 ? A : null);
  else {
    const slot = (key, on) => <span key={key} className={'j7-slot j9-tokslot' + (on ? ' is-now' : '')} aria-hidden="true" />;
    const tokEl = (j) => (j < k ? <span key={'p' + j} className="j13b-tok">{kp(jsParts(tokText(placed[j])), 'p' + j)}</span> : slot('s' + j, j === k));
    lines = codeLines(code, null, () => ({ cls: ' j2-dim' }));
    lines[3] = codeLine('l3', kp(jsParts('  card.textContent = "' + pre + '" + '), 'a').concat([tokEl(0)], kp(jsParts(';'), 'b')), { d: 1, cls: 'j1-line is-hl' });
    lines[5] = codeLine('l5', [tokEl(1)].concat(kp(jsParts('.addEventListener('), 'm'), [tokEl(2)], kp(jsParts(', show);'), 'z')), { d: 0, cls: 'j1-line is-hl' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const cix = ixOf(P, 'card');
  const tblRows = phase === 2 ? [dom6Snaps(trV, [cix]).slice(-1)[0]].concat(pick5(dom6Snaps(trH, [cix])).filter((x, i, a) => i === 1 || i === a.length - 1)).filter(Boolean).map((s) => rowOfSnap(s, cix, pre, '', pick)) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-build j13-s6 j27-s6' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')} left={<>
          {!done ? <Goal text={c.goal} /> : null}
          <KzCode key={done ? 'full' + phase : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {done && phase === 1 ? <Hisob code={code} tr={trV} A={A} /> : null}
          {tblRows ? <RunTable rows={tblRows} col={UI.inField} cls="j13b-runs" /> : null}
          {showEx ? <HelpCode code={pick(c.example)} /> : null}
          {!done ? (
            <div className="j7-cards" translate="no">
              {order.map((ix) => {
                const tk = S6_TOK[ix];
                const used = placed.indexOf(tk.id) >= 0;
                const ledB = ledK === k && S6_EXP[k] === tk.id;
                return (
                  <button key={tk.id} type="button" data-v={'c' + tk.id} disabled={!canTap || used} onClick={() => tap(tk.id)}
                    className={'j7-card' + (used ? ' is-used' : '') + (bad === tk.id ? ' is-bad' : '') + (ledB ? ' is-led' : '')}>
                    <code>{jsParts(tk.t)}</code>
                  </button>
                );
              })}
            </div>
          ) : null}
        </>} right={<PageSide6 P={P} A={phase === 1 ? A : null} />} />
      </Sheet>
    </StageB>
  );
}

// ── S7 · CHECK «Найди и почини»: строка → три исправления → запуск (серия); why после верного ─────────────────────────────────
const lvlLine = (l, e) => '  next.textContent = "' + O('nextLvl', l) + '" + ' + e + ';';
function s7Rounds(l) {
  const pre = O('helloPre', l);
  const hello = (e) => [Q_NAME, Q_HELLO, 'function greet() {', '  hello.textContent = "' + pre + '" + ' + e + ' + "!";', '}', listenN('input', 'greet')];
  const lvl = (e) => ['let lvl = document.querySelector("#lvl");', 'let next = document.querySelector("#next");', 'function show() {', lvlLine(l, e), '}', 'lvl.addEventListener("input", show);'];
  const hl = (e) => '  hello.textContent = "' + pre + '" + ' + e + ' + "!";';
  return [
    { page: 'hello', spec: [{ type: O('ali', l) }], code: hello('nameInp.textContent'), fixes: [['ok', hl('nameInp.value')], ['inner', hl('nameInp.innerText')], ['el', hl('nameInp')]] },
    { page: 'lvl', spec: [{ type: O('two', l) }], code: lvl('(lvl.value + 1)'), fixes: [['ok', lvlLine(l, '(Number(lvl.value) + 1)')], ['str', lvlLine(l, '(lvl.value + "1")')], ['late', lvlLine(l, 'Number(lvl.value + 1)')]] },
    { page: 'hello', spec: [{ type: O('ali', l) }], code: hello('nameInp.value()'), fixes: [['ok', hl('nameInp.value')], ['case', hl('nameInp.Value')], ['call', hl('nameInp.value("")')]] }
  ];
}
const S7_BUG = 3;
function S7({ p }) {
  const c = C.s7;
  const log = useLog();
  const lang = useLang();
  const PM = { hello: useLessonPage('hello'), lvl: useLessonPage('lvl') };
  const RD = useMemo(() => s7Rounds(lang), [lang]);
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const last = RD.length - 1;
  const [r, setR] = useState(solved ? last : 0);
  const [found, setFound] = useState(false);
  const [fix, setFix] = useState(solved ? 0 : null);
  const [okR, setOkR] = useState(solved);
  const [order, setOrder] = useState(() => shuffled(3));
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const [runN, setRunN] = useState(0);
  const lineMiss = useRef(0), fixMiss = useRef(0), perR = useRef([]);
  const [waitNext, setWaitNext] = useState(false);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  const litUsed = useRef(false);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'wonder' }]);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = RD[r];
  const P = PM[R.page];
  const TR = c.rounds[r];
  const fixes = R.fixes;
  const BUG = S7_BUG;
  const code = R.code.map((x, i) => (i === BUG && fix != null ? fixes[fix][1] : x));
  const tr = useMemo(() => runSer(code, P, R.spec), [code.join('|'), P]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim6(tr, r + ':' + runN, 460, 180, code);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => {
    if (!waitNext || !spoken) return;
    setWaitNext(false); setR((x) => x + 1); setOkR(false); setFound(false); setFix(null); setOrder(shuffled(3));
  }, [waitNext, spoken]); // eslint-disable-line react-hooks/exhaustive-deps
  const pr = () => { if (!perR.current[r]) perR.current[r] = { lineMisses: 0, fixMisses: 0 }; return perR.current[r]; };
  const hints = [TR.hint1, TR.hint2, found ? c.hint3 : c.hint3Line];
  const say = (m, pose) => { setMsg(m ? zwN(m, lineMiss.current + fixMiss.current) : null); sayNow(m, pose); };
  const sumOf = (kk) => perR.current.reduce((a, x) => a + ((x && x[kk]) || 0), 0);
  const finish = () => {
    put({ done: true });
    const misses = sumOf('lineMisses') + sumOf('fixMisses');
    const h = { selfSolved: hm.current < 3 && !litUsed.current && misses === 0, helped: hm.current > 0 || litUsed.current };
    log({ screenId: 's7', type: 'fix-click', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
    sayNow(joinL(joinL(TR.right, TR.why), c.ok), 'cheer');
  };
  const tapLine = (i) => {
    if (!canTap || solved || okR || waitNext) return;
    if (i === BUG) {
      if (found) return;
      if (lad.lv >= 3) litUsed.current = true;
      sfx('pop', true); setFound(true); setOrder(shuffled(3)); setMsg(null);
      return;
    }
    lineMiss.current += 1; pr().lineMisses += 1; shake(setBad, i); sfx('soft', true);
    say(r === 0 ? (i === 5 ? c.msgOk6 : c.msgOk) : r === 1 ? c.msgOk2 : c.msgOk3, 'think');
    if (pr().lineMisses >= 2) lad.bump();
  };
  const pickFix = (j) => {
    if (!canTap || solved || okR || !found) return;
    const f = fixes[j];
    setFix(j); setRunN((x) => x + 1);
    const ms = domMs2(runSer(R.code.map((x, i) => (i === BUG ? f[1] : x)), P, R.spec), 460, 180);
    if (f[0] === 'ok') {
      if (lad.lv >= 3 || pr().fixMisses >= 2) litUsed.current = true;
      sfx('ok', true); setOkR(true); setMsg(null); pr();
      if (r === last) { tm.current = setTimeout(finish, ms); return; }
      tm.current = setTimeout(() => { sayNow(joinL(TR.right, TR.why), 'smile'); setWaitNext(true); }, ms);
      return;
    }
    fixMiss.current += 1; pr().fixMisses += 1; sfx('soft', true);
    setFound(false);
    tm.current = setTimeout(() => { say(TR.fixNo[f[0]], 'think'); }, Math.min(ms, 2200));
    lad.bump();
  };
  const lines = codeLines(code, A, (i) => ({
    cls: (i === BUG && found && !okR ? ' is-hl j6-picked' : '') + (okR && i === BUG ? ' is-found' : '') + (bad === i ? ' is-bad' : '') + (lad.lv >= 3 && !found && !okR && i === BUG ? ' is-hl' : ''),
    onTap: canTap && !solved && !okR ? () => tapLine(i) : null, disabled: !canTap
  }));
  const ask = found && !okR ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j7-fix j13-fix j27-s7 j27-r' + r} left={<>
          <span className="j1-dots">{RD.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {found && !okR ? (
            <div className="j6-fixes" translate="no">
              {order.map((j) => {
                const f = fixes[j];
                return (
                  <button key={r + ':' + j} type="button" data-v={'f' + f[0]} disabled={!canTap} onClick={() => pickFix(j)}
                    className={'j5-lineb kz-a-drop' + (lad.lv >= 3 && f[0] === 'ok' ? ' is-led' : '')}>
                    <code>{jsParts(f[1].trim())}</code>
                  </button>
                );
              })}
            </div>
          ) : null}
          {tr && fix != null ? <Hisob code={code} tr={tr} A={A} /> : null}
        </>} right={<PageSide6 P={P} A={fix != null ? A : null} />} />
      </Sheet>
    </StageB>
  );
}

// ── S8 · TRANSFER «Поле отвечает»: карточка → три поля (имя функции, тело, строка подписки); проверка — состояние страницы на каждом
// input как у образца карточки: видимая серия (имя и три стирания) и скрытая (другое имя и стирание до пустого) ────────────────────
const S8_BUSY = ['document', 'console', 'window', 'let', 'const', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'do', 'true', 'false', 'null',
  'undefined', 'new', 'class', 'this', 'typeof', 'switch', 'case', 'break', 'continue', 'default', 'in', 'of', 'delete', 'void', 'with', 'yield', 'await',
  'try', 'catch', 'finally', 'throw', 'import', 'export', 'super', 'extends', 'enum', 'static', 'location', 'top', 'NaN', 'Infinity'];
const S8_BOXES = ['nameInp', 'hello', 'heading', 'tip'];
const S8_CARDS = [
  { key: 'greeting', name: 'greet', body: (l) => 'hello.textContent = "' + O('helloPre', l) + '" + nameInp.value + "!";' },
  { key: 'nick', name: 'rename', body: () => 'heading.textContent = nameInp.value || "Kodi Run";' },
  { key: 'hint', name: 'hideTip', body: () => 'tip.classList.toggle("hidden", nameInp.value !== "");' }
];
const s8Code = (name, body, sub) => [Q_NAME, Q_HELLO, 'let heading = document.querySelector("h1");', 'let tip = document.querySelector(".hint");', 'function ' + name + '() {', '  ' + body, '}', sub];
const s8Vis = (l) => [{ type: O('ali', l) }, { erase: O('ali', l).length }];
const s8Hid = (l) => [{ type: O('madina', l) }, { erase: O('madina', l).length }];
const s8Ixs = (P) => [ixOf(P, 'hello'), ixOf(P, 'h1'), ixOf(P, 'hint')];
const s8Sig = (s, ixs) => JSON.stringify([s.texts[ixs[0]], s.texts[ixs[1]], s.hid[ixs[2]]]);
// Что стоит на странице у карточки: приветствие, заголовок или подсказка (спрятана / видна).
function s8Cell(card, s, ixs, pick) { return card === 0 ? s.texts[ixs[0]] : card === 1 ? s.texts[ixs[1]] : pick(s.hid[ixs[2]] ? OUT.hidden : OUT.shown); }
function s8Rows(card, snaps, ref, ixs, pick) {
  return pick5(snaps.map((s, i) => ({ s, w: ref[i] }))).map((x) => ({ v: valShown(x.s.field, pick), want: x.w ? s8Cell(card, x.w, ixs, pick) : '', got: s8Cell(card, x.s, ixs, pick), ok: !!x.w && s8Sig(x.s, ixs) === s8Sig(x.w, ixs) }));
}
function s8Check(card, name, body, sub, l, P) {
  const M = C.s8.msgs;
  if (!name) return { m: M.empty1, empty: 1 };
  if (!body) return { m: M.empty2, empty: 1 };
  if (!sub) return { m: M.empty3, empty: 1 };
  const cd = S8_CARDS[card];
  const code = s8Code(name, body, sub);
  const ref = s8Code(cd.name, cd.body(l), listenN('input', cd.name));
  const flags = { a: false, b: false, c: false, d: false };
  const res = (m, tr, ex) => Object.assign({ m, code: tr ? code : null, tr: tr || null, flags }, ex || {});
  if (hasCyr(name) || hasCyr(body) || hasCyr(sub)) return res(M.cyrJs);
  if (/^[0-9]/.test(name) || !/^[A-Za-z_$][\w$]*$/.test(name)) return res(M.nameBadFn);
  if (S8_BUSY.indexOf(name) >= 0) return res(M.nameBusyFn);
  const own = (body.match(/\b(?:let|const|var)\s+([A-Za-z_$][\w$]*)/g) || []).map((x) => x.split(/\s+/)[1]);
  if (S8_BOXES.indexOf(name) >= 0 || own.indexOf(name) >= 0) return res(M.nameTaken);
  const sn = sub.replace(/\s+/g, '');
  if (!/addeventlistener/i.test(sn)) return res(M.noListen28);
  if (!/\.addEventListener\(/.test(sn)) return res(M.listenCase);
  const mm = /\.addEventListener\((["'`])([^"'`]*)\1,(.+)\)$/.exec(sn);
  const ev = mm ? mm[2] : null, arg = mm ? mm[3] : '';
  if (ev && CYR.test(ev)) return res(M.cyrEv);
  flags.a = true;
  const vis = s8Vis(l);
  const VT = runSer(code, P, vis);
  const errs = VT.items.filter((x) => x.type === 'err' && !x.inf);
  const cut = n0(VT);
  const e0 = errs.find((x) => x.st < cut) || null;
  if (VT.syn) return res(/already been declared/.test((errs[0] || {}).text || '') ? M.dupBox : M.syntax8, VT);
  if (e0) {
    const t = e0.text;
    const rm = /ReferenceError: ([\w$]+) is not defined/.exec(t);
    if (rm) return res(arg && new RegExp('^' + rm[1].replace(/\$/g, '\\$') + '\\b').test(arg) ? M.noFn8 : M.name27, VT);
    if (/before initialization/.test(t)) return res(M.other8, VT);
    if (/Assignment to constant/.test(t)) return res(M.constBox, VT);
    if (/parameter 2/.test(t)) return res(/^["'`]/.test(arg) ? M.strFn : new RegExp('^' + name + '\\(').test(arg) ? M.called28 : M.other8, VT);
    if (/\.value is not a function/.test(t)) return res(M.callValue, VT);
    if (/addEventListener is not a function/.test(t)) return res(M.notEl28, VT);
    return res(M.other8, VT);
  }
  flags.b = ev === 'input' && arg === name;
  if (ev && ev !== 'input') return res(evReason(ev, M), VT);
  const ixs = s8Ixs(P);
  const sv = dom6Snaps(VT, ixs);
  const ev1 = errs.find((x) => x.st >= cut);
  if (ev1) {
    const t = ev1.text;
    if (/value is not defined/.test(t)) return res(M.bareValue, VT);
    if (/is not defined/.test(t)) return res(M.typeName, VT);
    if (/before initialization/.test(t)) return res(M.other8, VT);
    if (/Assignment to constant/.test(t)) return res(M.constBox, VT);
    if (/\.value is not a function/.test(t)) return res(M.callValue, VT);
    if (/of null/.test(t) && /querySelector\(/.test(body)) return res(M.typeNull, VT);
    if (/TypeError/.test(t)) return res(M.typeType, VT);
    return res(M.other8, VT);
  }
  flags.c = sv.length > 0 && sv.every((s) => s.fns && s.fns.length > 0);
  if (!sv.some((s) => s.fns && s.fns.length)) return res(M.silent28, VT);
  const RT = runSer(ref, P, vis);
  const sr = dom6Snaps(RT, ixs);
  const same = sv.length === sr.length && sv.every((s, i) => s8Sig(s, ixs) === s8Sig(sr[i], ixs));
  if (!same || !flags.c) {
    const ex = { table: s8Rows(card, sv, sr, ixs, (x) => (x && x.uz !== undefined ? x[l] : x)) };
    if (/if\s*\([^)]*\.value\s*=[^=]/.test(body) && sv.some((s) => s.field !== s.typed)) return res(M.eqAssign, VT, ex);
    if (/nameInp\.(textContent|innerText|innerHTML)/.test(body)) return res(M.textOfInput8, VT, ex);
    if (sv.some((s) => s.texts.some && 0) || sv.some((s) => Object.keys(s.texts).some((k) => /\[object HTMLInputElement\]/.test(s.texts[k])))) return res(M.elInText28, VT, ex);
    const qm = body.match(/(["'`])((?:(?!\1).)*value(?:(?!\1).)*)\1/i);
    if (qm && sv.some((s) => Object.keys(s.texts).some((k) => s.texts[k].indexOf(qm[2]) >= 0))) return res(M.quotedValue, VT, ex);
    if (card === 1 && sv.some((s) => s.field === '' && !s.texts[ixs[1]]) && sv.filter((s) => s.field !== '').every((s, i, a) => s.texts[ixs[1]] === s.field)) return res(M.noFallback, VT, ex);
    if (card === 2 && /\.toggle\(\s*(["'`])[^"'`]*\1\s*\)/.test(body)) return res(M.flipEach, VT, ex);
    return res(M.table28, VT, ex);
  }
  const HT = runSer(code, P, s8Hid(l)), RH = runSer(ref, P, s8Hid(l));
  const sh = dom6Snaps(HT, ixs), srh = dom6Snaps(RH, ixs);
  const sameH = !errOf(HT) && sh.length === srh.length && sh.every((s, i) => s8Sig(s, ixs) === s8Sig(srh[i], ixs) && s.fns && s.fns.length > 0);
  if (!sameH) return res(M.hiddenType, VT, { hiddenFail: true, table: s8Rows(card, sh, srh, ixs, (x) => (x && x.uz !== undefined ? x[l] : x)) });
  flags.d = true;
  return res(null, VT, { flags: { all: true } });
}
const cardRows = (card, l) => {
  const ali = O('ali', l), pre = O('helloPre', l);
  return card === 0 ? [[ali[0], pre + ali[0] + '!'], [ali, pre + ali + '!'], ['', pre + '!']]
    : card === 1 ? [[ali, ali], ['', O('title', l)]] : [[ali[0], O('hidden', l)], ['', O('shown', l)]];
};
function S8({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s8;
  const log = useLog();
  const store = useStore();
  const P = useLessonPage('hello');
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j16Prog') : null;
  const ty1 = useTagTyping({ max: 20 });
  const ty2 = useTagTyping({ max: 110 });
  const ty3 = useTagTyping({ max: 70 });
  const tys = [null, ty1, ty2, ty3];
  const [act, setAct] = useState(1);
  const [card, setCard] = useState(pr0 ? pr0.card : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const [shown, setShown] = useState(pr0 ? pr0.code : null);
  const [tr, setTr] = useState(() => (pr0 ? runSer(pr0.code, P, s8Vis(lang)) : null));
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [runN, setRunN] = useState(0);
  const [tbl, setTbl] = useState(null);
  const third = useRef(false), hiddenFail = useRef(false), emp = useRef(0);
  const A = useDomAnim6(tr, runN, 420, 160, shown);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const led3 = useIdleLed(canTap && !ok && !!ty1.val && !!ty2.val && !ty3.val, 0);
  const leds = [null, led1, led2, led3];
  const cd = S8_CARDS[card];
  const pickCard = (i) => {
    if (ok || !canTap || i === card) return;
    sfx('tap', true);
    setCard(i); setShown(null); setTr(null); setTbl(null); T.setMsg(null); setFlags(null);
  };
  const tmOk = useRef(null);
  useEffect(() => () => clearTimeout(tmOk.current), []);
  const run = () => {
    if (!canTap || ok) return;
    const res = s8Check(card, ty1.val.trim(), stripSemi(ty2.val) ? stripSemi(ty2.val) + ';' : '', stripSemi(ty3.val), lang, P);
    setFlags(res.flags || null);
    if (res.hiddenFail) hiddenFail.current = true;
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    setTbl(res.table || null);
    if (res.empty) { emp.current += 1; T.setMsg(zwN(res.m, emp.current)); sayNow(res.m, 'think'); return; }
    if (res.m) { missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true);
    const codeS = res.code;
    store.set('j16Prog', { card, code: codeS });
    put({ done: true });
    const h = helpOf(hm, third.current, misses);
    log(T.logRec('s8', 'own-input', Object.assign({ correct: !third.current, card: cd.key, ownInput: { card: cd.key, code: codeS.join('\n') }, hiddenFail: hiddenFail.current, artifact: { type: 'js-input-value', code: codeS.join('\n') } }, h, { solved: solvedOf(h) })));
    tmOk.current = setTimeout(() => sayNow(c.ok, 'cheer'), domMs2(res.tr, 420, 160));
  };
  const enter = (j) => {
    const nx = [1, 2, 3].map((x) => ((j - 1 + x) % 3) + 1).find((x) => !tys[x].val.trim());
    if (!nx) { run(); return; }
    setAct(nx); const el = tys[nx].inputRef.current; if (el) el.focus();
  };
  const ph = c.ph;
  const gapF = (j, wide) => (
    <span key={'g' + j} className={'kz-gap c1-slot' + (wide ? ' j1-wide' : '') + (leds[j] ? ' kz-gap-led' : '')}>
      <InlineInput value={tys[j].val} onChange={(x) => { tys[j].setVal(x); T.setMsg(null); }} inputRef={tys[j].inputRef} onEnter={() => enter(j)}
        placeholder={ph[j - 1]} label={ph[j - 1]} max={[0, 20, 110, 70][j]} onFocus={() => setAct(j)} />
    </span>
  );
  const code = shown || s8Code('¤1', '¤2', '¤3');
  const AA = tr ? A : null;
  const all = ok ? codeLines(code, AA) : codeLines(s8Code('x', 'x', 'x').slice(0, 4), null).concat([
    codeLine('l4', kp(jsParts('function'), 'a').concat([' ', gapF(1), kp(jsParts('() {'), 'b')]), { d: 0, cls: 'is-hl j1-line' }),
    codeLine('l5', [<span key="gw2" className="j10-gw">{gapF(2, true)}</span>], { d: 1, cls: 'is-hl j1-line' }),
    codeLine('l6', jsParts('}'), { d: 0, cls: 'j1-line' }),
    codeLine('l7', [<span key="gw3" className="j10-gw">{gapF(3, true)}</span>], { d: 0, cls: 'is-hl j1-line' })
  ]);
  const ex = S8_CARDS[(card + 1) % 3];
  const exCode = s8Code(ex.name, ex.body(lang), listenN('input', ex.name)).slice(4).join('\n');
  const keys = act === 1 ? ['_'] : act === 2 ? ['.', '(', ')', '"', ';', '=', '+'] : ['.', '(', ')', '"', ','];
  const mini = cardRows(card, lang);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-own j13-own j27-s8 j28-s8' + (tr ? '' : ' is-norun')} left={<>
          <div className="j7-evs" translate="no">
            {S8_CARDS.map((x, i) => (
              <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickCard(i)} className={'j7-ev' + (card === i ? ' is-on' : '')}>{pick(c.cards[i])}</button>
            ))}
          </div>
          <Goal text={c.cardGoal[card]} />
          <div className="j28-mt" translate="no">
            <span className="is-h">{pick(UI.inField)}</span><span className="is-h">{pick(UI.onPage)}</span>
            {mini.map((rw, i) => [<i key={'a' + i}>{rw[0] === '' ? pick(UI.emptyField) : rw[0]}</i>, <em key={'b' + i}>{rw[1]}</em>])}
          </div>
          <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
          <KzCode key={'k' + card} lines={all} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {tbl ? <RunTable rows={tbl} col={UI.inField} cls="j13b-runs" /> : null}
          {!ok && T.lad.lv >= 3 ? <HelpCode code={exCode} /> : null}
        </>} right={<PageSide6 P={P} A={AA} />} />
        {!ok ? <KeyRow keys={keys} ty={tys[act]} canTap={canTap} onCheck={run} ready={!!ty1.val.trim() && ty2.val.trim().length >= 3 && ty3.val.trim().length >= 10} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E1 · ACHIEVEMENT: программа ученика; курсор печатает «Kodi» и стирает; плашки; мост к следующему уроку ──────────────────────
const E1_ROLES = { value: '#7C3AED', input: '#FA4F28', once: '#0FA38E', text: '#B45309' };
function j16Prog(store, l) {
  const pr = store.get('j16Prog');
  if (pr && pr.code) return { prog: pr.code, mine: true };
  const cd = S8_CARDS[0];
  return { prog: s8Code(cd.name, cd.body(l), listenN('input', cd.name)), mine: false };
}
function E1({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e1;
  const store = useStore();
  const P = useLessonPage('hello');
  const base = j16Prog(store, lang);
  const kodiText = (c.say.find((x) => x.k === 'ownKodi') || {}).text;
  const say0 = c.say.filter((x) => x.k !== 'ownKodi').map((x) => (x.k === 'own' && !base.mine ? { k: x.k, text: kodiText } : x));
  const [speaker, , spoken] = useVoice(say0.map((x, i) => ({ text: x.text, pose: i === say0.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (say0.find((x) => x.text === speaker.text) || {}).k || null;
  const prog = base.prog;
  const tr = useMemo(() => runSer(prog, P, [{ type: O('kodi', lang) }, { erase: 4 }]), [prog.join('|'), P, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const [again, setAgain] = useState(0);
  useEffect(() => { if (curK === 'own' || curK === 'ownKodi') setAgain((x) => x + 1); }, [curK]);
  const A = useDomAnim6(tr, again, 480, 200, prog);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j13 j13-end j14b j14b-end j27 j27-end j16-end">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' ? ' is-on' : '')}>
              <KzCode lines={codeLines(prog, A)} cls="kz-code-sm j1-js j1-num" />
            </div>
            <PageSide6 P={P} A={A} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E1_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'once') ? ' is-on' : '')} style={{ '--jc': E1_ROLES[k] }}>
                <i aria-hidden="true" />{pick(c.roles[k])}
              </span>
            ))}
          </div>
          <div className="kz-next"><Icon name="doc" size={18} /><span>{pick(jssUi('nextLesson'))}: <b>{pick(UI.next)}</b></span></div>
        </div>
      </Sheet>
    </StageB>
  );
}

const SCREENS = jssScreens([
  { id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: ({ p }) => <Show28 p={p} id="s2" d={S2_D} /> },
  { id: 's3', code: 'PREDICT', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: ({ p }) => <Show28 p={p} id="s4" d={S4_D} /> },
  { id: 's5', code: 'LEVEL-1', Comp: S5 },
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'CHECK', Comp: S7 },
  { id: 's8', code: 'TRANSFER', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
function lessonArtifact(store) {
  const pr = store.get('j16Prog');
  return pr && pr.code ? { type: 'js-input-value', code: pr.code.join('\n') } : null;
}
