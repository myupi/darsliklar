// ── Урок 42 · S3 (впиши: время, номер таймера, условие остановки), S4 (интервал в игре), S5 («Отсчёт перед стартом» — сборка из кусочков) ────────────────
const S3_KEYS = ['(', ')', ',', '<', '>', '=', '-', '*'];
const segParts = (segs, gap) => {
  const out = [];
  segs.forEach((x, i) => {
    if (x === 'gap') out.push(<span key={'g' + i} className="j10-gw">{gap}</span>);
    else kp(jsParts(x.t), 'c' + i).forEach((y) => out.push(y));
  });
  return out;
};
const quotedStr = (v) => /^\s*(["'`])[\s\S]*\1\s*$/.test(v);
const logsOf42 = (T) => (T.items || []).filter((x) => x.type === 'log').map((x) => x.text);
function s3R() {
  return [
    { gl: 5, code: (v) => ['let n = 5;', 'function tick() {', '  console.log(n);', '  n--;', '}', 'let id = setInterval(tick, ' + v + ');'], segs: [{ t: 'let id = setInterval(tick,' }, 'gap', { t: ');' }] },
    { gl: 5, code: (v) => ['let n = 3;', 'function tick() {', '  console.log(n);', '  n--;', '  if (n === 0) {', '    clearInterval(' + v + ');', '  }', '}', 'let id = setInterval(tick, 1000);'], segs: [{ t: 'clearInterval(' }, 'gap', { t: ');' }] },
    { gl: 5, code: (v) => ['let n = 5;', 'let id = setInterval(tick, 1000);', 'function tick() {', '  console.log(n);', '  n--;', '  if (' + v + ') {', '    clearInterval(id);', '  }', '}'], segs: [{ t: 'if (' }, 'gap', { t: ') {' }] }
  ];
}
const S3_OK = ['1000', 'id', 'n < 0'];
// Разбор по порядку из решения 03 (успех — до причин): R1 empty → CYR → запуск (успех) → unit → syntax → seconds → tooLong → wrongTime → other; R2 … quotedId → called42 → notDef → fnName / notId → other;
// R3 … gtEq → assign42 → syntax → never42 → stopEarly → stopLate → other. Проверка — по полному прогону виртуального времени (tr.full), показ — сжатая трасса.
function s3Check(r, v, PM, l) {
  const R = s3R()[r], M = C.s3.rounds[r].msgs;
  if (!v) return { m: C.s3.rounds[r].empty, empty: true };
  if (CYR.test(noQ(v))) return { m: C.cyrJs };
  const code = R.code(v);
  const tr = runSer(code, PM.blank, [], 7);
  const T = fullOf(tr);
  const ex = { code: code, tr: tr };
  const er = errOf(T), syn = !!T.syn, endless = isEndless(T);
  const logs = logsOf42(T);
  const cs = callsOf(T, 'tick');
  const ok = !syn && !er && (r === 0 ? cs.sync === 0 && cs.t.length >= 3 && cs.t[0] === 1000 && cs.t[1] === 2000 : !endless && logs.join(',') === (r === 1 ? '3,2,1' : '5,4,3,2,1,0'));
  if (ok) return Object.assign({ m: null, note: r === 0 && quotedStr(v) ? UI.numToo : null }, ex);
  if (r === 0) {
    if (/[A-Za-z_$]/.test(noQ(v))) return Object.assign({ m: M.unit }, ex);
    if (syn) return Object.assign({ m: C.syntaxC }, ex);
    if (er || !cs.t.length) return Object.assign({ m: M.other }, ex);
    const at = cs.t[0];
    return Object.assign({ m: at < 100 ? M.seconds : at >= 10000 ? M.tooLong : M.wrongTime }, ex);
  }
  if (r === 1) {
    if (quotedStr(v)) return Object.assign({ m: M.quotedId }, ex);
    if (/^[\w$]+\s*\(/.test(v)) return Object.assign({ m: M.called42 }, ex);
    if (syn) return Object.assign({ m: C.syntaxC }, ex);
    if (er) return Object.assign({ m: /is not defined/.test(er.text) ? M.notDef : M.other }, ex);
    if (endless && v.trim() === 'tick') return Object.assign({ m: M.fnName }, ex);
    if (endless && v.trim() === 'n') return Object.assign({ m: M.notId }, ex);
    return Object.assign({ m: M.other }, ex);
  }
  if (/=>|=</.test(v)) return Object.assign({ m: M.gtEq }, ex);
  if (/(?:^|[^=!<>])=(?!=)/.test(v)) return Object.assign({ m: M.assign42 }, ex);
  if (syn) return Object.assign({ m: M.syntax8 }, ex);
  if (er) return Object.assign({ m: /is not defined/.test(er.text) ? M.notDef : M.other }, ex);
  if (endless) return Object.assign({ m: M.never42 }, ex);
  if (logs.length < 6 && logs.join(',') === ['5', '4', '3', '2', '1', '0'].slice(0, logs.length).join(',')) return Object.assign({ m: M.stopEarly }, ex);
  if (logs.indexOf('-1') >= 0) return Object.assign({ m: M.stopLate }, ex);
  return Object.assign({ m: M.other }, ex);
}
function S3({ p }) {
  const pick = usePick();
  const c = C.s3;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const RR = useMemo(() => s3R(), []);
  const [r, setR] = useState(solved ? 2 : 0);
  const [okR, setOkR] = useState(solved);
  const [note, setNote] = useState(null);
  const ty = useTagTyping({ max: 120 });
  const TR = c.rounds[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const S = RR[r];
  const P = PM.blank;
  const [shown, setShown] = useState(solved ? RR[2].code(S3_OK[2]) : null);
  const [tr, setTr] = useState(() => (solved ? runSer(RR[2].code(S3_OK[2]), PM.blank, [], 7) : null));
  const [runN, setRunN] = useState(0);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0 });
  const third = useRef(false), emp = useRef(0);
  const [waitNext, setWaitNext] = useState(false);
  const A = useDomAnim10(tr, r + ':' + runN, 200, 70, shown);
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
      setR((x) => x + 1); setOkR(false); setShown(null); setTr(null); setNote(null); ty.setVal(''); T.setMsg(null); T.lad.clear();
      rs.current = { tries: 0, misses: 0 };
      sayNow(c.rounds[r + 1].ask, 'explain');
    }, reduceMotion() ? 100 : 700);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = () => {
    if (!canTap || okR || waitNext) return;
    const v = stripSemi(ty.val);
    const out = s3Check(r, v, PM, lang);
    if (out.empty) { T.setMsg(zwN(out.m, ++emp.current)); sayNow(out.m, 'think'); return; }
    rs.current.tries += 1;
    if (out.code && out.tr) { setShown(out.code); setTr(out.tr); setRunN((x) => x + 1); } else { setShown(null); setTr(null); }
    if (out.m) { rs.current.misses += 1; missN(T, out.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true); setNote(out.note || null);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0 };
    const ms = domMs2(out.tr, 200, 70);
    if (r < 2) { sfx('ok', true); tm.current = setTimeout(() => { sayNow(TR.right, 'smile'); setWaitNext(true); }, ms); return; }
    put({ done: true });
    const allMiss = stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0);
    const h = helpOf(hm, third.current, allMiss);
    log(T.logRec('s3', 'fill-interval', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, solved: solvedOf(h) }, h)));
    sfx('win', true);
    tm.current = setTimeout(() => sayNow(joinL(TR.right, c.ok), 'cheer'), ms);
  };
  const code = shown || S.code('¤');
  const gap = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 120, led, true);
  const AA = tr ? A : null;
  const lines = codeLines(code, AA).map((x, i) => {
    if (okR || i !== S.gl) return x;
    return codeLine('l' + i, segParts(S.segs, gap), { d: indOf(S.code('x')[S.gl]), cls: 'is-hl j1-line' + execCls(AA, i + 1) });
  });
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === 2) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j13-gap j27-s5 j28-s5 j29-s4 j32-s5 j33-s4 j42-s3 j27-r' + r + (tr ? '' : ' is-norun')} left={<>
          <span className="j1-dots">{[0, 1, 2].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {tr ? <TimerPane T={tr} k={A.k} /> : null}
          {okR && note ? <div className="j42-note">{pick(note)}</div> : null}
          {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
        </>} right={<PageSide10 P={P} A={AA} />} />
        {!okR ? <KeyRow keys={S3_KEYS} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 1} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}


// ── S4 · показ «Интервал в игре»: секундомер по нажатию, мигающая лампа, игра «Ko'proq bos!» ─────────────────────────────────────────────────────
const s4Watch = (l) => ['let out = document.querySelector("#out");', 'let sec = 0;', 'let id = 0;', 'function tick() {', '  sec++;', '  out.textContent = ' + tplSec(l) + ';', '  if (sec === 4) {', '    clearInterval(id);', '  }', '}',
  'function start() {', '  id = setInterval(tick, 1000);', '}', 'document.querySelector("#btn").addEventListener("click", start);'];
const s4Lamp = () => ['let lamp = document.querySelector("#lamp");', 'let count = 0;', 'let id = setInterval(blink, 500);', 'function blink() {', '  lamp.classList.toggle("on");', '  count++;', '  if (count === 6) {', '    clearInterval(id);', '  }', '}'];
const s4Game = (l) => ['let out = document.querySelector("#out");', 'let score = 0;', 'let left = 5;', 'function hit() {', '  score++;', '}', 'function tick() {', '  left--;', '  if (left === 0) {', '    clearInterval(id);',
  '    out.textContent = ' + tplLit('timeUp', l, { n: '${score}' }) + ';', '  }', '}', 'let id = setInterval(tick, 1000);', 'document.querySelector("#btn").addEventListener("click", hit);'];
const S4_D = { noHtml: false,
  phases: [
    { pg: 'watchP', seed: 2, code: s4Watch, spec: () => PRESS(1), ms: 0.12, tw: 0.25, stops: [{ at: 'end', say: [0], poses: ['explain'] }] },
    { pg: 'lampP', seed: 3, code: s4Lamp, ms: 0.1, tw: 0.25, stops: [{ at: 'end', say: [1], poses: ['smile'] }] },
    { pg: 'gameP', seed: 3, code: s4Game, spec: () => PRESS(4), ms: 0.1, tw: 0.25, stops: [{ at: 'end', say: [2], poses: ['think'] }] }
  ] };

// ── S5 · LEVEL-2 «Отсчёт перед стартом»: время, условие и номер — три места в разных строках; потом запуск и таблица ─────────────────────────────
const S5_EXP = ['ms', 'lt', 'id'];
const S5_TOK = [{ id: 'ms', t: '1000' }, { id: 'n1', t: '1' }, { id: 'n100', t: '100' }, { id: 'lt', t: '<' }, { id: 'eq', t: '===' }, { id: 'gt', t: '>' }, { id: 'id', t: 'id' }, { id: 'tk', t: 'tick' }, { id: 'nn', t: 'n' }];
const S5_MISS = [{ n1: 'seconds', n100: 'wrongTime' }, { eq: 'stopEarly', gt: 'stopNow' }, { tk: 'fnName', nn: 'notId' }];
const s5Code = (l, tk) => ['let out = document.querySelector("#out");', 'let n = 5;', 'let id = setInterval(tick, ' + tk[0] + ');', 'function tick() {', '  if (n ' + tk[1] + ' 0) {', '    clearInterval(' + tk[2] + ');', '    out.textContent = ' + q41(O('start', l)) + ';',
  '  } else {', '    out.textContent = n;', '    n--;', '  }', '}'];
const S5_LN = [2, 4, 5];
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.outP;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [placed, setPlaced] = useState(solved ? S5_EXP.slice() : []);
  const k = placed.length;
  const [order] = useState(() => shuffled(S5_TOK.length));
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
  const tokText = (id) => S5_TOK.find((x) => x.id === id).t;
  const code = useMemo(() => s5Code(lang, ['1000', '<', 'id']), [lang]);
  const trV = useMemo(() => runSer(code, P, [], 7), [P, code]);
  const A = useDomAnim10(phase === 1 ? trV : null, phase, 120, 50, code);
  const A2 = domView10(trV, trV.n, -1, code);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const tap = (id) => {
    if (!canTap || k >= 3) return;
    if (S5_EXP[k] !== id) {
      const j = posMiss.current[k]; posMiss.current[k] = j + 1;
      shake(setBad, id);
      const m = j === 0 ? (c.msgs[S5_MISS[k][id]] || c.hints[0]) : j === 1 ? c.hints[1] : j === 2 ? c.hints[2] : c.hintLit;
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
        log(T.logRec('s5', 'build-interval', Object.assign({ correct: !litUsed.current && !third.current, firstTry: misses === 0, hints: askedAt, depth: hmAt.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, solved: solvedOf(h) }, h)));
        sfx('win', true); sayNow(c.ok, 'cheer');
      }, domMs2(trV, 120, 50) + 500);
    }
  };
  const done = k >= 3;
  let lines;
  if (done) lines = codeLines(code, phase === 1 ? A : null);
  else {
    const slot = (key, on) => <span key={key} className={'j7-slot j9-tokslot' + (on ? ' is-now' : '')} aria-hidden="true" />;
    const tokEl = (j, key) => (j < k ? <span key={key} className="j13b-tok">{kp(jsParts(tokText(placed[j])), key)}</span> : slot(key, j === k));
    lines = codeLines(code, null, () => ({ cls: ' j2-dim' }));
    const hl = (j) => 'j1-line' + (j === k ? ' is-hl' : '');
    lines[2] = codeLine('l2', kp(jsParts('let id = setInterval(tick,'), 'a').concat([' ', tokEl(0, 't0')], kp(jsParts(');'), 'b')), { d: 0, cls: hl(0) });
    lines[4] = codeLine('l4', kp(jsParts('if (n'), 'c').concat([' ', tokEl(1, 't1')], kp(jsParts('0) {'), 'd')), { d: 1, cls: hl(1) });
    lines[5] = codeLine('l5', kp(jsParts('clearInterval('), 'e').concat([tokEl(2, 't2')], kp(jsParts(');'), 'f')), { d: 2, cls: hl(2) });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const AV = phase === 1 ? A : phase === 2 ? A2 : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-build j13-s6 j27-s6 j29-s5 j32-s6 j33-s5 j42-s5' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')} left={<>
          {!done ? <Goal text={c.goal} /> : null}
          <KzCode key={done ? 'full' + phase : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {done && phase === 1 ? <Hisob code={code} tr={trV} A={A} /> : null}
          {AV ? <TimerPane T={trV} k={AV.k} /> : <HtmlSrc P={P} />}
          {showEx ? <HelpCode code={pick(c.example)} /> : null}
          {!done ? (
            <div className="j7-cards" translate="no">
              {order.map((ix) => {
                const tk = S5_TOK[ix];
                const used = placed.indexOf(tk.id) >= 0;
                const ledB = ledK === k && S5_EXP[k] === tk.id;
                return (
                  <button key={tk.id} type="button" data-v={'c' + tk.id} disabled={!canTap || used} onClick={() => tap(tk.id)}
                    className={'j7-card' + (used ? ' is-used' : '') + (bad === tk.id ? ' is-bad' : '') + (ledB ? ' is-led' : '')}>
                    <code>{jsParts(tk.t)}</code>
                  </button>
                );
              })}
            </div>
          ) : null}
        </>} right={<PageSide10 P={P} A={AV} />} />
      </Sheet>
    </StageB>
  );
}
