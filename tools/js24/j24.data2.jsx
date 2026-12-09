// ── Урок 39 · S3 (впиши: число, команда, весь код), S4 (где пригодится), S5 («Сундук» — сборка из кусочков) ──────────────────────────────
const S3_KEYS = ['(', ')', '.', '*', '+'];
// Куски строки с полем: { c: 'code', t } и 'gap'
const segParts = (segs, gap) => {
  const out = [];
  segs.forEach((x, i) => {
    if (x === 'gap') out.push(<span key={'g' + i} className="j10-gw">{gap}</span>);
    else kp(jsParts(x.t), 'c' + i).forEach((y) => out.push(y));
  });
  return out;
};
const S3R = [
  { lo: 1, hi: 6, nm: 'roll', expr: (v) => ['let roll = Math.floor(Math.random() * ' + v + ') + 1;'], segs: [{ t: 'let roll = Math.floor(Math.random() *' }, 'gap', { t: ') + 1;' }] },
  { lo: 1, hi: 6, nm: 'roll', expr: (v) => ['let roll = Math.' + v + '(Math.random() * 6) + 1;'], segs: [{ t: 'let roll = Math.' }, 'gap', { t: '(Math.random() * 6) + 1;' }] },
  { lo: 1, hi: 100, nm: 'coins', expr: (v) => ['let coins = ' + v + ';'], segs: [{ t: 'let coins =' }, 'gap', { t: ';' }] }
];
const s3Code = (r, v) => S3R[r].expr(v).concat(['console.log(' + S3R[r].nm + ');']);
// Разбор по сотням прогонов с разными зёрнами: ожидаемый диапазон lo…hi, целые числа, все значения (у широкого — крайние).
function rollWhy(sm, M, r, S, v) {
  const lower = /^floor$/i.test(v) && v !== 'floor';
  if (sm.err) {
    if (r === 1) return /is not a function/.test(sm.err) ? (lower ? M.caseF39 : M.noMethod39) : M.other;
    if (/\bmath is not defined/.test(sm.err)) return M.mathCase;
    if (/is not a function/.test(sm.err)) return /\.\s*[A-Z]/.test(v) || /\bMath\s*\.\s*[A-Z]/.test(v) ? M.caseF39 : M.other;
    return /not defined/.test(sm.err) ? M.notDef39 : M.other;
  }
  const st = rollStat(sm.vals, S.lo, S.hi);
  if (st.ok) return null;
  const m = st.nan ? M.nan : st.k === 1 ? M.constOut : !st.ints ? (r === 1 ? M.notMath : M.fraction) : st.mn < S.lo ? M.zeroIn : st.mx < S.hi ? M.short : st.mx > S.hi ? M.over : M.other;
  return m || M.other;
}
function s3Check(r, v, PM) {
  const R = C.s3.rounds[r], M = R.msgs;
  if (!v) return { m: R.empty, empty: true };
  if (CYR.test(noQ(v))) return { m: C.cyrJs };
  if (r === 0 && /Math|[()]/.test(v)) return { m: M.whole39 };
  const S = S3R[r];
  const code = s3Code(r, v);
  const tr = runSer(code, PM.blank, [], 7);
  const sm = sampleRun(S.expr(v).concat(['let v = ' + S.nm + ';']), RUN_N, 3);
  const st = sm.vals ? rollStat(sm.vals, S.lo, S.hi) : null;
  const ex = { code, tr, vals: sm.vals && !st.nan ? sm.vals.slice(0, SHOW_N) : null, lo: S.lo, hi: S.hi };
  if (sm.syn || tr.syn) return Object.assign({ m: C.syntaxC }, ex, { vals: null });
  return Object.assign({ m: rollWhy(sm, M, r, S, v) }, ex);
}
function S3({ p }) {
  const pick = usePick();
  const c = C.s3;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [okR, setOkR] = useState(solved);
  const ty = useTagTyping({ max: 120 });
  const TR = c.rounds[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const S = S3R[r];
  const P = PM.blank;
  const okV = ['6', 'floor', 'Math.floor(Math.random() * 100) + 1'];
  const [shown, setShown] = useState(solved ? s3Code(2, okV[2]) : null);
  const [tr, setTr] = useState(() => (solved ? runSer(s3Code(2, okV[2]), P, [], 7) : null));
  const [res, setRes] = useState(null);
  const [runN, setRunN] = useState(0);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0 });
  const third = useRef(false), emp = useRef(0);
  const [waitNext, setWaitNext] = useState(false);
  const A = useDomAnim10(tr, r + ':' + runN, 260, 90, shown);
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
      setR((x) => x + 1); setOkR(false); setShown(null); setTr(null); setRes(null); ty.setVal(''); T.setMsg(null); T.lad.clear();
      rs.current = { tries: 0, misses: 0 };
      sayNow(c.rounds[r + 1].ask, 'explain');
    }, reduceMotion() ? 100 : 700);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = () => {
    if (!canTap || okR || waitNext) return;
    const v = stripSemi(ty.val);
    const out = s3Check(r, v, PM);
    if (out.empty) { T.setMsg(zwN(out.m, ++emp.current)); sayNow(out.m, 'think'); return; }
    rs.current.tries += 1;
    if (out.code && out.tr) { setShown(out.code); setTr(out.tr); setRunN((x) => x + 1); } else { setShown(null); setTr(null); }
    setRes(out);
    if (out.m) { rs.current.misses += 1; missN(T, out.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0 };
    const ms = domMs2(out.tr, 260, 90);
    if (r < 2) { sfx('ok', true); tm.current = setTimeout(() => { sayNow(TR.right, 'smile'); setWaitNext(true); }, ms); return; }
    put({ done: true });
    const allMiss = stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0);
    const h = helpOf(hm, third.current, allMiss);
    log(T.logRec('s3', 'fill-random', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, solved: solvedOf(h) }, h)));
    sfx('win', true);
    tm.current = setTimeout(() => sayNow(joinL(TR.right, c.ok), 'cheer'), ms);
  };
  const code = shown || s3Code(r, '¤');
  const gap = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 120, led, r === 2);
  const AA = tr ? A : null;
  const lines = codeLines(code, AA).map((x, i) => {
    if (okR || i !== 0) return x;
    return codeLine('l0', segParts(S.segs, gap), { d: 0, cls: 'is-hl j1-line' + execCls(AA, 1) });
  });
  const vals = res && res.vals && !A.fresh ? res : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === 2) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j13-gap j27-s5 j28-s5 j29-s4 j32-s5 j33-s4 j24-s3 j27-r' + r + (tr ? '' : ' is-norun') + (vals ? ' has-tbl' : '')} left={<>
          <span className="j1-dots">{[0, 1, 2].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {vals ? <RollStrip vals={vals.vals} lo={vals.lo} hi={vals.hi} /> : null}
          {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
        </>} right={<PageSide10 P={P} A={AA} />} />
        {!okR ? <KeyRow keys={S3_KEYS} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 1} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S4 · показ «Где пригодится»: кубик и if, кнопка на странице, монетка ──────────────────────────────────────────────────────────────
const q39 = (l, k) => '"' + O(k, l) + '"';
const COIN_PRE = ['let coin = Math.random();', 'let v = 0;', 'if (coin < 0.5) {', '  v = 1;', '} else {', '  v = 2;', '}'];
const S4_D = { noHtml: false,
  strips: () => [null, null, { vals: sampleRun(COIN_PRE, SHOW_N, 5).vals, lo: 1, hi: 2, labels: { 1: OUT.heads, 2: OUT.tails } }],
  phases: [
    { pg: 'blank', seed: 1, code: (l) => ['for (let i = 0; i < 4; i++) {', '  let roll = Math.floor(Math.random() * 6) + 1;', '  console.log(roll);', '  if (roll === 6) {', '    console.log(' + q39(l, 'lucky') + ');', '  }', '}'], ms: 0.34, stops: [{ at: 'end', say: [0], poses: ['explain'] }] },
    { pg: 'dieP', code: () => ['let btn = document.querySelector("#btn");', 'let out = document.querySelector("#out");', 'function throwDie() {', '  out.textContent = Math.floor(Math.random() * 6) + 1;', '}', 'btn.addEventListener("click", throwDie);'], spec: () => PRESS(3), ms: 0.4, stops: [{ at: 'end', say: [1], poses: ['smile'] }] },
    { pg: 'blank', code: (l) => ['let coin = Math.random();', 'if (coin < 0.5) {', '  console.log(' + q39(l, 'heads') + ');', '} else {', '  console.log(' + q39(l, 'tails') + ');', '}'], ms: 0.5, stops: [{ at: 'end', say: [2], poses: ['point'] }] }
  ] };

// ── S5 · LEVEL-2 «Сундук»: команда, число и конец; потом три нажатия и полоса «100 marta» ──────────────────────────────────────────────
const S5_EXP = ['floor', 'n20', 'p1'];
const S5_TOK = [{ id: 'floor', t: 'floor' }, { id: 'random', t: 'random' }, { id: 'Floor', t: 'Floor' }, { id: 'n20', t: '20' }, { id: 'n19', t: '19' }, { id: 'n21', t: '21' }, { id: 'p1', t: '+ 1' }, { id: 'm1', t: '- 1' }, { id: 'x1', t: '* 1' }];
const S5_MISS = [{ random: 'notMath', Floor: 'caseF39' }, { n19: 'short', n21: 'over' }, { m1: 'zeroIn', x1: 'zeroIn' }];
const S5_EXPR = 'Math.floor(Math.random() * 20) + 1';
const s5Code = (l, tk) => ['let btn = document.querySelector("#btn");', 'let out = document.querySelector("#out");', 'function openChest() {', '  let prize = Math.' + tk[0] + '(Math.random() * ' + tk[1] + ') ' + tk[2] + ';', '  out.textContent = ' + tplLit('chest', l, { x: '${prize}' }) + ';', '}', 'btn.addEventListener("click", openChest);'];
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.chestP;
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
  const code = useMemo(() => s5Code(lang, ['floor', '20', '+ 1']), [lang]);
  const trV = useMemo(() => runSer(code, P, PRESS(3), 7), [P, code]);
  const sv = useMemo(() => rollOf(S5_EXPR).vals, []);
  const A = useDomAnim10(phase === 1 ? trV : null, phase, 300, 100, code);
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
        log(T.logRec('s5', 'build-random', Object.assign({ correct: !litUsed.current && !third.current, firstTry: misses === 0, hints: askedAt, depth: hmAt.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, solved: solvedOf(h) }, h)));
        sfx('win', true); sayNow(c.ok, 'cheer');
      }, domMs2(trV, 300, 100) + 500);
    }
  };
  const done = k >= 3;
  let lines;
  if (done) lines = codeLines(code, phase === 1 ? A : null);
  else {
    const slot = (key, on) => <span key={key} className={'j7-slot j9-tokslot' + (on ? ' is-now' : '')} aria-hidden="true" />;
    const tokEl = (j, key) => (j < k ? <span key={key} className="j13b-tok">{kp(jsParts(tokText(placed[j])), key)}</span> : slot(key, j === k));
    lines = codeLines(code, null, () => ({ cls: ' j2-dim' }));
    lines[3] = codeLine('l3', kp(jsParts('let prize = Math.'), 'a').concat([tokEl(0, 't0')], kp(jsParts('(Math.random() *'), 'b'), [' ', tokEl(1, 't1')], kp(jsParts(')'), 'c'), [' ', tokEl(2, 't2')], kp(jsParts(';'), 'd')), { d: 1, cls: 'j1-line is-hl' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-build j13-s6 j27-s6 j29-s5 j32-s6 j33-s5 j24-s5' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')} left={<>
          {!done ? <Goal text={c.goal} /> : null}
          <KzCode key={done ? 'full' + phase : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {done && phase === 1 ? <Hisob code={code} tr={trV} A={A} /> : null}
          {phase === 2 ? <RollStrip vals={sv} lo={1} hi={20} /> : <HtmlSrc P={P} />}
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
        </>} right={<PageSide10 P={P} A={phase === 1 ? A : phase === 2 ? A2 : null} />} />
      </Sheet>
    </StageB>
  );
}
