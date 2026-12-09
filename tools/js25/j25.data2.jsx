// ── Урок 40 · S3 (впиши: множитель, весь выбор, цвет фона), S4 (игры из случайности), S5 («Rang o'yini» — сборка из кусочков) ─────────────────
const S3_KEYS = ['(', ')', '.', '*', '[', ']'];
const COL5 = COL3.concat(['orchid', 'skyblue']), COL6 = COL4.concat(['plum', 'coral']);
const segParts = (segs, gap) => {
  const out = [];
  segs.forEach((x, i) => {
    if (x === 'gap') out.push(<span key={'g' + i} className="j10-gw">{gap}</span>);
    else kp(jsParts(x.t), 'c' + i).forEach((y) => out.push(y));
  });
  return out;
};
const BTN_L = 'let btn = document.querySelector("#btn");', BOX_L = 'let box = document.querySelector("#box");', OUT_L = 'let out = document.querySelector("#out");';
const heroArr5 = (l) => 'let heroes = [' + HN(l, 4).concat(['Dilshod']).map(q40).join(', ') + '];';
function s3R(l) {
  return [
    { pg: 'blank', names: COL3, hnames: COL5, tint: true, gapLine: 1, d: 0,
      code: (v) => [colArr(COL3), 'let i = Math.floor(Math.random() * ' + v + ');', 'console.log(colors[i]);'],
      smp: (v, hid) => [colArr(hid ? COL5 : COL3), 'let i = Math.floor(Math.random() * ' + v + ');', 'let v = colors[i];'],
      segs: [{ t: 'let i = Math.floor(Math.random() *' }, 'gap', { t: ');' }] },
    { pg: 'blank', names: HN(l, 3), hnames: HN(l, 4).concat(['Dilshod']), tint: false, gapLine: 1, d: 0,
      code: (v) => [heroArr(l, 3), 'let hero = ' + v + ';', 'console.log(hero);'],
      smp: (v, hid) => [hid ? heroArr5(l) : heroArr(l, 3), 'let v = ' + v + ';'],
      segs: [{ t: 'let hero =' }, 'gap', { t: ';' }] },
    { pg: 'colorP', names: COL4, hnames: COL6, tint: true, gapLine: 4, d: 1, press: true,
      code: (v) => [BTN_L, BOX_L, colArr(COL4), 'function paint() {', '  box.style.backgroundColor = ' + v + ';', '}', 'btn.addEventListener("click", paint);'],
      smp: (v, hid) => [colArr(hid ? COL6 : COL4), 'let v = ' + v + ';'],
      segs: [{ t: 'box.style.backgroundColor =' }, 'gap', { t: ';' }] }
  ];
}
const S3_OK = ['colors.length', 'heroes[Math.floor(Math.random() * heroes.length)]', 'colors[Math.floor(Math.random() * colors.length)]'];
// Причина по ошибке выполнения.
function errWhy(e, v, r, M) {
  if (/\bmath is not defined/.test(e)) return M.mathCase || M.other;
  if (/length is not a function/.test(e)) return M.call || M.other;
  if (/is not a function/.test(e)) return /Math\s*\.\s*[A-Z]/.test(v) ? (M.caseF39 || M.other) : M.other;
  if (/is not defined/.test(e)) return M.typo2 || M.notDef7 || M.other;
  return M.other;
}
// Разбор значений при выборе из массива (общий для S3 и S7): null — всё верно. r === 0 — только множитель (индекс уже есть в коде).
function pickWhy(st, vals, v, M, r) {
  const g = (k) => M[k] || M.other;
  const allUnd = vals.length > 0 && st.und === vals.length;
  const noProp = /\.\s*\w+/.test(v.replace(/Math\s*\.\s*\w+/g, '').replace(/\.\s*length\b(?!\w)/g, ''));
  if (r === 0) {
    if (allUnd) return noProp ? g('noProp40') : /\.\s*length\b/.test(v) ? g('undefIn') : g('notNum40');
    if (st.und) return g('undefIn');
    if (st.miss.length) return g('short40');
    return st.unk ? M.other : null;
  }
  if (st.num) return g('idxOnly');
  if (allUnd) return /Math\s*\.\s*random(?!\s*\()/.test(v) ? g('nan') : noProp ? g('noProp40') : !/floor/.test(v) ? g('noFloor40') : M.other;
  if (st.k === 1 && !st.und) return g('constOut');
  if (st.und && st.miss.length) return g('plus1');
  if (st.und) return g('undefIn');
  if (st.miss.length) return g('short40');
  if (st.unk) return M.other;
  return null;
}
function s3Check(r, v, PM, l) {
  const R = s3R(l)[r], M = C.s3.rounds[r].msgs;
  if (!v) return { m: C.s3.rounds[r].empty, empty: true };
  if (CYR.test(noQ(v))) return { m: C.cyrJs };
  if (r === 0 && /Math|random|floor|let\b|console|[;{}]/.test(v)) return { m: M.whole40 };
  if (r === 0 && /^length$/.test(v)) return { m: M.noArr40 };
  const code = R.code(v);
  const tr = runSer(code, PM[R.pg], R.press ? PRESS(6) : [], 7);
  const ex = { code: code, tr: tr };
  if (r === 2 && /^\s*(["'`])[\s\S]*\1\s*$/.test(v)) return Object.assign({ m: M.quoted40 }, ex);
  const sm = sampleStr(R.smp(v, false), RUN_N, 3);
  if (sm.syn || tr.syn) return Object.assign({ m: C.syntaxC }, ex);
  if (sm.err) return Object.assign({ m: errWhy(sm.err, v, r, M) }, ex);
  const st = strStat(sm.vals, R.names);
  const ex2 = Object.assign({ vals: sm.vals.slice(0, SHOW_N), names: R.names, tint: R.tint }, ex);
  let m = pickWhy(st, sm.vals, v, M, r);
  if (!m) {
    const sh = sampleStr(R.smp(v, true), RUN_N, 3);
    if (sh.err || sh.syn || !strStat(sh.vals, R.hnames).ok) m = M.byHand40;
  }
  return Object.assign({ m: m }, ex2);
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
  const ty = useTagTyping({ max: 120 });
  const TR = c.rounds[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const S = RR[r];
  const P = PM[S.pg];
  const [shown, setShown] = useState(solved ? RR[2].code(S3_OK[2]) : null);
  const [tr, setTr] = useState(() => (solved ? runSer(RR[2].code(S3_OK[2]), PM.colorP, PRESS(6), 7) : null));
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
    const out = s3Check(r, v, PM, lang);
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
    log(T.logRec('s3', 'fill-pick', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, solved: solvedOf(h) }, h)));
    sfx('win', true);
    tm.current = setTimeout(() => sayNow(joinL(TR.right, c.ok), 'cheer'), ms);
  };
  const code = shown || S.code('¤');
  const gap = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 120, led, true);
  const AA = tr ? A : null;
  const lines = codeLines(code, AA).map((x, i) => {
    if (okR || i !== S.gapLine) return x;
    return codeLine('l' + i, segParts(S.segs, gap), { d: S.d, cls: 'is-hl j1-line' + execCls(AA, i + 1) });
  });
  const vals = res && res.vals && !A.fresh ? res : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === 2) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j13-gap j27-s5 j28-s5 j29-s4 j32-s5 j33-s4 j25-s3 j27-r' + r + (tr ? '' : ' is-norun') + (vals ? ' has-tbl' : '')} left={<>
          <span className="j1-dots">{[0, 1, 2].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {vals ? <NameStrip vals={vals.vals} names={vals.names} tint={vals.tint} /> : null}
          {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
        </>} right={<PageSide10 P={P} A={AA} />} />
        {!okR ? <KeyRow keys={S3_KEYS} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 1} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S4 · показ «Игры из случайности»: «Kim boshlaydi?», «Tosh, qaychi, qog'oz», золотой сундук ─────────────────────────────────────────────
const pickLine = (arr) => 'Math.floor(Math.random() * ' + arr + '.length)';
const rpsArr = (l) => 'let rps = [' + ['rps0', 'rps1', 'rps2'].map((k) => q40(O(k, l))).join(', ') + '];';
const rpsIf = (l) => ['  if (kodi === ' + q40(O('rps0', l)) + ') {', '    out.textContent = ' + q40(O('res0', l)) + ';', '  } else if (kodi === ' + q40(O('rps1', l)) + ') {', '    out.textContent = ' + q40(O('res1', l)) + ';', '  } else {', '    out.textContent = ' + q40(O('res2', l)) + ';', '  }'];
const s4Who = (l) => [OUT_L, heroArr(l, 3), 'function who() {', '  let name = heroes[' + pickLine('heroes') + '];', '  out.textContent = ' + tplLit('starts', l, { n: '${name}' }) + ';', '}', 'document.querySelector("#btn").addEventListener("click", who);'];
const s4Rps = (l) => [OUT_L, rpsArr(l), 'function play() {', '  let kodi = rps[' + pickLine('rps') + '];'].concat(rpsIf(l), ['}', 'document.querySelector("#btn").addEventListener("click", play);']);
const s4Chest = (l) => [OUT_L, 'function openChest() {', '  if (Math.random() < 0.1) {', '    out.textContent = ' + q40(O('gold', l)) + ';', '  } else {', '    out.textContent = ' + q40(O('plain', l)) + ';', '  }', '}', 'document.querySelector("#btn").addEventListener("click", openChest);'];
const S4_D = { noHtml: false,
  strips: (l) => {
    const gold = q40(O('gold', l)), plain = q40(O('plain', l));
    const rv = ['let v;', 'if (kodi === ' + q40(O('rps0', l)) + ') { v = ' + q40(O('res0', l)) + '; } else if (kodi === ' + q40(O('rps1', l)) + ') { v = ' + q40(O('res1', l)) + '; } else { v = ' + q40(O('res2', l)) + '; }'];
    return [
      { vals: valsOf([heroArr(l, 3)], 'heroes[' + pickLine('heroes') + ']'), names: HN(l, 3) },
      { vals: sampleStr([rpsArr(l), 'let kodi = rps[' + pickLine('rps') + '];'].concat(rv), SHOW_N, 5).vals, names: [O('res0', l), O('res1', l), O('res2', l)] },
      { vals: sampleStr(['let v;', 'if (Math.random() < 0.1) { v = ' + gold + '; } else { v = ' + plain + '; }'], SHOW_N, 5).vals, names: [O('gold', l), O('plain', l)] }
    ];
  },
  phases: [
    { pg: 'nameP', seed: 1, code: s4Who, spec: () => PRESS(2), ms: 0.4, stops: [{ at: 'end', say: [0], poses: ['explain'] }] },
    { pg: 'rpsP', seed: 3, code: s4Rps, spec: () => PRESS(3), ms: 0.3, stops: [{ at: 'end', say: [1], poses: ['smile'] }] },
    { pg: 'chestP', seed: 16, code: s4Chest, spec: () => PRESS(S4_CHEST_N), ms: 0.07, stops: [{ at: 'start', say: [2], poses: ['point'] }, { at: 'end', say: [3], poses: ['smile'] }] }
  ] };
const S4_CHEST_N = 20;

// ── S5 · LEVEL-2 «Rang o'yini»: команда, множитель и цвет; потом четыре нажатия и полоса «100 marta» ───────────────────────────────────
const S5_EXP = ['floor', 'len', 'ci'];
const S5_TOK = [{ id: 'floor', t: 'floor' }, { id: 'random', t: 'random' }, { id: 'Floor', t: 'Floor' }, { id: 'len', t: 'colors.length' }, { id: 'n4', t: '4' }, { id: 'len1', t: 'colors.length + 1' }, { id: 'ci', t: 'colors[i]' }, { id: 'i', t: 'i' }, { id: 'qci', t: '"colors[i]"' }];
const S5_MISS = [{ random: 'notMath', Floor: 'caseF39' }, { n4: 'byHand40', len1: 'undefIn' }, { i: 'idxOnly', qci: 'quoted40' }];
const s5Code = (tk) => [BTN_L, BOX_L, colArr(COL4), 'function paint() {', '  let i = Math.' + tk[0] + '(Math.random() * ' + tk[1] + ');', '  box.style.backgroundColor = ' + tk[2] + ';', '}', 'btn.addEventListener("click", paint);'];
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.colorP;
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
  const code = useMemo(() => s5Code(['floor', 'colors.length', 'colors[i]']), []);
  const trV = useMemo(() => runSer(code, P, PRESS(4), 7), [P, code]);
  const sv = useMemo(() => valsOf([colArr(COL4)], 'colors[Math.floor(Math.random() * colors.length)]', SHOW_N, 5), []);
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
        log(T.logRec('s5', 'build-pick', Object.assign({ correct: !litUsed.current && !third.current, firstTry: misses === 0, hints: askedAt, depth: hmAt.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, solved: solvedOf(h) }, h)));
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
    lines[4] = codeLine('l4', kp(jsParts('let i = Math.'), 'a').concat([tokEl(0, 't0')], kp(jsParts('(Math.random() *'), 'b'), [' ', tokEl(1, 't1')], kp(jsParts(');'), 'c')), { d: 1, cls: 'j1-line is-hl' });
    lines[5] = codeLine('l5', kp(jsParts('box.style.backgroundColor ='), 'e').concat([' ', tokEl(2, 't2')], kp(jsParts(';'), 'f')), { d: 1, cls: 'j1-line is-hl' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-build j13-s6 j27-s6 j29-s5 j32-s6 j33-s5 j25-s5' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')} left={<>
          {!done ? <Goal text={c.goal} /> : null}
          <KzCode key={done ? 'full' + phase : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {done && phase === 1 ? <Hisob code={code} tr={trV} A={A} /> : null}
          {phase === 2 && sv ? <NameStrip vals={sv} names={COL4} tint /> : <HtmlSrc P={P} />}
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
