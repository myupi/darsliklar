// ── Урок 41 · S3 (впиши: время, имя функции, вся строка), S4 (задержка на странице), S5 («Salyut» — сборка из кусочков) ──────────────────────
const S3_KEYS = ['(', ')', ',', '*'];
const segParts = (segs, gap) => {
  const out = [];
  segs.forEach((x, i) => {
    if (x === 'gap') out.push(<span key={'g' + i} className="j10-gw">{gap}</span>);
    else kp(jsParts(x.t), 'c' + i).forEach((y) => out.push(y));
  });
  return out;
};
const OPEN_L = (l) => 'console.log(' + q41(O('opening', l)) + ');';
const fnOpen = (l) => fnLog('openChest', O('prize', l));
const fnHint = (l) => fnLog('showHint', O('hint', l));
const quotedStr = (v) => /^\s*(["'`])[\s\S]*\1\s*$/.test(v);
function s3R(l) {
  return [
    { fn: 'openChest', at: 2000, code: (v) => fnOpen(l).concat([OPEN_L(l), 'setTimeout(openChest, ' + v + ');']), segs: [{ t: 'setTimeout(openChest,' }, 'gap', { t: ');' }] },
    { fn: 'openChest', at: 2000, code: (v) => fnOpen(l).concat([OPEN_L(l), 'setTimeout(' + v + ', 2000);']), segs: [{ t: 'setTimeout(' }, 'gap', { t: ', 2000);' }] },
    { fn: 'showHint', at: 1500, code: (v) => fnHint(l).concat([OPEN_L(l), v]), segs: ['gap'] }
  ];
}
const S3_OK = ['2000', 'openChest', 'setTimeout(showHint, 1500);'];
// Разбор по порядку из решения 03 (успех — до причин): R1 empty → CYR → запуск (успех) → unit → syntax → seconds → tooLong → wrongTime → other; R2 … quotedFn → parens41 → notDef → caseFn; R3 … caseST → notDef → syntax → parens41 → swap → noTime → seconds → wrongTime.
function s3Check(r, v, PM, l) {
  const R = s3R(l)[r], M = C.s3.rounds[r].msgs;
  if (!v) return { m: C.s3.rounds[r].empty, empty: true };
  if (CYR.test(noQ(v))) return { m: C.cyrJs };
  if (r === 1 && quotedStr(v)) return { m: M.quotedFn, code: R.code(v), tr: runSer(R.code(v), PM.blank, [], 7) };
  const code = R.code(v);
  const tr = runSer(code, PM.blank, [], 7);
  const ex = { code: code, tr: tr };
  const cs = callsOf(tr, R.fn);
  const er = errOf(tr);
  if (!tr.syn && !er && cs.sync === 0 && cs.t.length === 1 && cs.t[0] === R.at) return Object.assign({ m: null, note: r === 0 && quotedStr(v) ? UI.numToo : null }, ex);
  if (r === 0 && /[A-Za-z_$]/.test(noQ(v))) return Object.assign({ m: M.unit }, ex);
  if (r === 1 && /^[\w$]+\s*\(/.test(v)) return Object.assign({ m: M.parens41 }, ex);
  if (tr.syn) return Object.assign({ m: r === 2 ? M.syntax8 : C.syntaxC }, ex);
  if (er) {
    if (/is not defined/.test(er.text)) {
      if (r === 1) return Object.assign({ m: new RegExp('^' + R.fn + '$', 'i').test(v.trim()) ? M.caseFn : M.notDef }, ex);
      if (r === 2) return Object.assign({ m: /^settimeout/i.test(v.trim()) ? M.caseST : M.notDef }, ex);
    }
    return Object.assign({ m: M.other }, ex);
  }
  if (r === 2) {
    if ((tr.dead || []).length && !cs.t.length && /^setTimeout\s*\(\s*["'`]/.test(v.trim())) return Object.assign({ m: M.quotedFn }, ex);
    if (cs.sync > 0) return Object.assign({ m: M.parens41 }, ex);
    if ((tr.dead || []).length && !cs.t.length) return Object.assign({ m: M.swap }, ex);
    if (cs.t.length === 1 && cs.t[0] === 0) return Object.assign({ m: M.noTime }, ex);
    if (cs.t.length === 1 && cs.t[0] > 0 && cs.t[0] < 100) return Object.assign({ m: M.seconds }, ex);
    if (cs.t.length === 1) return Object.assign({ m: M.wrongTime }, ex);
    return Object.assign({ m: M.other }, ex);
  }
  if (cs.sync > 0) return Object.assign({ m: M.parens41 }, ex);
  if (!cs.t.length) return Object.assign({ m: M.other }, ex);
  const at = cs.t[0];
  if (r === 0) return Object.assign({ m: at < 100 ? M.seconds : at >= 10000 ? M.tooLong : M.wrongTime }, ex);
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
  const RR = useMemo(() => s3R(lang), [lang]);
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
    const ms = domMs2(out.tr, 260, 90);
    if (r < 2) { sfx('ok', true); tm.current = setTimeout(() => { sayNow(TR.right, 'smile'); setWaitNext(true); }, ms); return; }
    put({ done: true });
    const allMiss = stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0);
    const h = helpOf(hm, third.current, allMiss);
    log(T.logRec('s3', 'fill-timeout', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, solved: solvedOf(h) }, h)));
    sfx('win', true);
    tm.current = setTimeout(() => sayNow(joinL(TR.right, c.ok), 'cheer'), ms);
  };
  const code = shown || S.code('¤');
  const gap = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 120, led, true);
  const AA = tr ? A : null;
  const lines = codeLines(code, AA).map((x, i) => {
    if (okR || i !== 4) return x;
    return codeLine('l' + i, segParts(S.segs, gap), { d: 0, cls: 'is-hl j1-line' + execCls(AA, i + 1) });
  });
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === 2) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j13-gap j27-s5 j28-s5 j29-s4 j32-s5 j33-s4 j26-s3 j27-r' + r + (tr ? '' : ' is-norun')} left={<>
          <span className="j1-dots">{[0, 1, 2].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {tr ? <TimerPane T={tr} k={A.k} /> : null}
          {okR && note ? <div className="j26-note">{pick(note)}</div> : null}
          {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
        </>} right={<PageSide10 P={P} A={AA} />} />
        {!okR ? <KeyRow keys={S3_KEYS} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 1} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S4 · показ «Задержка на странице»: сундук по нажатию, подсказка через class, «3, 2, 1» тремя таймерами ─────────────────────────────────
const s4Chest = (l) => ['let out = document.querySelector("#out");', 'let prizes = [' + [O('prize', l), O('p2', l), O('pkey', l)].map(q41).join(', ') + '];',
  'function showPrize() {', '  let i = Math.floor(Math.random() * prizes.length);', '  out.textContent = prizes[i];', '}', 'function openChest() {', '  out.textContent = ' + q41(O('opening', l)) + ';', '  setTimeout(showPrize, 2000);', '}',
  'document.querySelector("#btn").addEventListener("click", openChest);'];
const s4Hint = () => ['let hint = document.querySelector("#hint");', 'function showHint() {', '  hint.classList.add("show");', '}', 'setTimeout(showHint, 3000);'];
const s4Count = () => ['let out = document.querySelector("#out");', 'function three() {', '  out.textContent = "3";', '}', 'function two() {', '  out.textContent = "2";', '}', 'function one() {', '  out.textContent = "1";', '}',
  'setTimeout(three, 1000);', 'setTimeout(two, 2000);', 'setTimeout(one, 3000);'];
const S4_D = { noHtml: false,
  phases: [
    { pg: 'chestP', seed: 2, code: s4Chest, spec: () => PRESS(1), ms: 0.4, stops: [{ at: 'end', say: [0], poses: ['explain'] }] },
    { pg: 'hintP', seed: 3, code: s4Hint, ms: 0.5, stops: [{ at: 'end', say: [1], poses: ['smile'] }] },
    { pg: 'outP', seed: 3, code: s4Count, ms: 0.3, stops: [{ at: 'end', say: [2], poses: ['think'] }] }
  ] };

// ── S5 · LEVEL-2 «Salyut»: команда, функция и время; потом нажатие и три секунды на полосе ──────────────────────────────────────────────────
const S5_EXP = ['st', 'boom', 'ms'];
const S5_TOK = [{ id: 'st', t: 'setTimeout' }, { id: 'lc', t: 'settimeout' }, { id: 'ael', t: 'addEventListener' }, { id: 'boom', t: 'boom' }, { id: 'boomc', t: 'boom()' }, { id: 'qboom', t: '"boom"' }, { id: 'ms', t: '3000' }, { id: 'n3', t: '3' }, { id: 'n300', t: '300' }];
const S5_MISS = [{ lc: 'caseST', ael: 'listener' }, { boomc: 'parens41', qboom: 'quotedFn' }, { n3: 'seconds' }];
const s5Code = (l, tk) => ['let sky = document.querySelector("#sky");', 'let info = document.querySelector("#info");', 'function boom() {', '  sky.classList.add("salyut");', '}', 'function start() {', '  info.textContent = ' + q41(O('sec3', l)) + ';', '  ' + tk[0] + '(' + tk[1] + ', ' + tk[2] + ');', '}',
  'document.querySelector("#btn").addEventListener("click", start);'];
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.skyP;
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
  const code = useMemo(() => s5Code(lang, ['setTimeout', 'boom', '3000']), [lang]);
  const trV = useMemo(() => runSer(code, P, PRESS(1), 7), [P, code]);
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
        log(T.logRec('s5', 'build-timeout', Object.assign({ correct: !litUsed.current && !third.current, firstTry: misses === 0, hints: askedAt, depth: hmAt.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, solved: solvedOf(h) }, h)));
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
    lines[7] = codeLine('l7', [tokEl(0, 't0')].concat(kp(jsParts('('), 'a'), [tokEl(1, 't1')], kp(jsParts(','), 'b'), [' ', tokEl(2, 't2')], kp(jsParts(');'), 'c')), { d: 1, cls: 'j1-line is-hl' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const AV = phase === 1 ? A : phase === 2 ? A2 : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-build j13-s6 j27-s6 j29-s5 j32-s6 j33-s5 j26-s5' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')} left={<>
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
