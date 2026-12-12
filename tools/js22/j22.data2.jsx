// ── Урок 37 · S3 (впиши: команда, что вернуть, что вывести), S4 (что делать с новым массивом), S5 («Табло героев» — сборка из кусочков) ──────────
const S3T = [T_VIS, T_VIS, T_VIS];
const S3_HID = [[T_VIS, T_H3, T_5], [T_VIS, T_5, T_H3]];
const PR3 = [[10, 20, 30], [7, 40, 3], [100, 1, 1]];
const prOf = (h) => PR3[h].join(', ');
const S3R = [
  { gi: 9, pre: 'let names = team.', post: '(getName);', ref: 'map', hv: (h) => S3_HID[0][h],
    lines: (v, l, h) => teamOf(l, S3_HID[0][h]).concat(GETNAME, ['let names = team.' + v + '(getName);', 'console.log(names);']) },
  { gi: 7, pre: '  return ', post: ';', ref: 'p.coins', hv: (h) => S3_HID[1][h],
    lines: (v, l, h) => teamOf(l, S3_HID[1][h]).concat(['function getCoins(p) {', '  return ' + v + ';', '}', 'let allCoins = team.map(getCoins);', 'console.log(allCoins);']) },
  { gi: 5, pre: 'console.log(', post: ');', ref: 'sale[0]', hv: (h) => PR3[h],
    lines: (v, l, h) => [nums('prices', PR3[h])].concat(DOUBLE, ['let sale = prices.map(double);', 'console.log(' + v + ');']) }
];
const S3_KEYS = [[], ['.'], ['[', ']', '.']];
const coinsOf = (r, h, l) => (r === 2 ? prOf(h) : r === 0 ? S3R[0].hv(h).map((x) => O(x[0], l)).join(', ') : S3R[r].hv(h).map((x) => x[1]).join(', '));
const ARR_CMD = /^(push|pop|shift|unshift|splice|sort|reverse)$/;
function s3Check(r, v, l, PM, pick) {
  const R = C.s3.rounds[r], M = R.msgs || {};
  if (!v) return { m: R.empty, empty: true };
  const S = S3R[r], P = PM.blank;
  const mk = (val, h) => { const code = S.lines(val, l, h); return { code, tr: runSer(code, P, []) }; };
  const runs = [0, 1, 2].map((h) => mk(v, h));
  const refs = [0, 1, 2].map((h) => mk(S.ref, h));
  const outOf = (x) => (x.tr.syn ? 'SYN' : errOf(x.tr) ? 'ERR' : logsOf22(x.tr).join('\n'));
  const ok = runs.map((x, i) => outOf(x) !== 'SYN' && outOf(x) !== 'ERR' && outOf(x) === outOf(refs[i]));
  const shown = (x) => (x.tr.syn ? '—' : errOf(x.tr) ? pick(UI.err) : logsOf22(x.tr).join(' · ') || '—');
  const rows = runs.map((x, i) => ({ v: coinsOf(r, i, l), want: shown(refs[i]), got: shown(x), ok: ok[i], hidden: i >= 1 }));
  const res = (m, ex) => Object.assign({ m, code: runs[0].code, tr: runs[0].tr, rows }, ex || {});
  const bare = (m) => ({ m });
  if (ok.every(Boolean)) return res(null);
  const t0 = errOf(runs[0].tr) ? errOf(runs[0].tr).text : '';
  const nq = noQ(v);
  if (CYR.test(nq)) return bare(C.cyrJs);
  if (r === 0) {
    if (/[().]/.test(v)) return bare(M.whole37);
    if (runs[0].tr.syn) return res(C.syntaxC);
    if (v.toLowerCase() === 'map' && v !== 'map') return res(M.caseM);
    if (/is not a function/.test(t0)) return res(M.noMethod37);
    if (v === 'forEach') return res(M.forEachUndef);
    if (v === 'find') return res(M.findLike);
    if (v === 'filter') return res(M.filterLike);
    if (!ok[0]) return res(M.table37);
    return res(C.hiddenC, { showHid: true });
  }
  if (r === 1) {
    if (/\breturn\b|[{}]/.test(v)) return bare(M.whole37);
    if (/(["'`])/.test(v)) return bare(M.quoted);
    if (/(^|[^\w$.])coins\b/.test(nq) || /ReferenceError/.test(t0)) return res(M.noItem37);
    if (runs[0].tr.syn) return res(C.syntaxC);
    if (/^\s*p\s*$/.test(nq)) return res(M.wholeObj37);
    if (/\bteam\s*[.[]/.test(nq)) return res(M.arrName37);
    if (/(>=|<=|===|==|!==|>|<)/.test(nq)) return res(M.cond37);
    const pm = /^\s*p\s*\.\s*(\w+)\s*$/.exec(nq);
    if (pm) return res(/^coin/i.test(pm[1]) ? M.typoKey : M.wrongKey37);
    if (/^\s*\d+\s*$/.test(nq)) return res(M.byHand37, { showHid: true });
    if (!ok[0]) return res(M.table37);
    return res(M.hidden37, { showHid: true });
  }
  if (/ReferenceError/.test(t0) && /\bsal/i.test(nq)) return res(M.typo2);
  if (/\bprices\b/.test(nq) && !/\bsale\b/.test(nq)) return res(M.origArr37);
  if (nq.trim() === 'sale') return res(M.wholeArr);
  if (/\bsale\s*\[\s*1\s*\]/.test(nq)) return res(M.idx1);
  if (/\bsale\s*\.\s*(?!length\b)\w+/.test(nq)) return res(M.noIdx37);
  if (runs[0].tr.syn) return res(C.syntaxC);
  if (/ReferenceError/.test(t0)) return res(M.typo2);
  if (!ok[0]) return res(M.table37);
  return res(M.hidden37, { showHid: true });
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
  const ty = useTagTyping({ max: 40 });
  const TR = c.rounds[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const S = S3R[r];
  const P = PM.blank;
    const [shown, setShown] = useState(solved ? S3R[2].lines('sale[0]', lang, 0) : null);
  const [tr, setTr] = useState(() => (solved ? runSer(S3R[2].lines('sale[0]', lang, 0), P, []) : null));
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
    const out = s3Check(r, v, lang, PM, pick);
    if (out.empty) { T.setMsg(zwN(out.m, ++emp.current)); sayNow(out.m, 'think'); return; }
    rs.current.tries += 1;
    if (out.code && out.tr) { setShown(out.code); setTr(out.tr); setRunN((x) => x + 1); } else { setShown(null); setTr(null); }
    setRes(out);
    if (out.m) { rs.current.misses += 1; if (typeof J37P === 'object' && J37P.v === 5 && out.tr) { tm.current = setTimeout(() => missN(T, out.m, sayNow), domMs2(out.tr, 260, 90)); return; } missN(T, out.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0 };
    const ms = domMs2(out.tr, 260, 90);
    if (r < 2) { sfx('ok', true); tm.current = setTimeout(() => { sayNow(TR.right, 'smile'); setWaitNext(true); }, ms); return; }
    put({ done: true });
    const allMiss = stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0);
    const h = helpOf(hm, third.current, allMiss);
    log(T.logRec('s3', 'fill-map', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, solved: solvedOf(h) }, h)));
    sfx('win', true);
    tm.current = setTimeout(() => sayNow(joinL(TR.right, c.ok), 'cheer'), ms);
  };
  const code = shown || S.lines('¤', lang, 0);
  const gap = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 40, led, false);
  const AA = tr ? A : null;
  const gi = S.gi;
  const lines = codeLines(code, AA).map((x, i) => {
    if (okR || i !== gi) return x;
    return codeLine('l' + gi, kp(jsParts(S.pre.trim()), 'a').concat([<span key="gw" className="j10-gw">{gap}{kp(jsParts(S.post), 'b')}</span>]), { d: indOf(S.pre), cls: 'is-hl j1-line' + execCls(AA, gi + 1) });
  });
  const J5 = typeof J37P === 'object' && J37P.v >= 5 ? J37P : null;   // проба «два шага» (11.12.2026)
  const nar = J5 ? J5.useNarrow() : false;
  const two = J5 && nar && tr;
  const W6 = J5 && J5.w6(nar);
  const rowsAll = res && res.rows && !okR ? res.rows : null;
  const rowsVis = rowsAll ? rowsAll.filter((x) => !x.hidden) : [];
  const rowsHid = rowsAll && res.showHid ? rowsAll.filter((x) => x.hidden) : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === 2) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j13-gap j27-s5 j28-s5 j29-s4 j32-s5 j33-s4 j22-s3 j27-r' + r + (tr ? '' : ' is-norun')} left={<>
          <span className="j1-dots">{[0, 1, 2].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          {two ? <J5.Step2 key={'t' + r + ':' + runN} code={code} lines={lines} A={A} T={tr} P={P} n={A.cur && A.fresh ? A.cur : gi + 1} rows={rowsVis} /> : <>
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {tr && !W6 ? <Hisob code={code} tr={tr} A={A} /> : null}
          {tr && !W6 ? <CheckTable rows={chkRows(tr, A.k, pick)} /> : null}
          {rowsVis.length && !W6 ? <PickTable rows={rowsVis} /> : null}</>}
          {rowsHid.length && !W6 ? <PickTable rows={rowsHid} title={UI.hiddenRows} /> : null}
          {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
        </>} right={two ? null : W6 ? <J5.Side P={P} A={AA} code={code} T={tr} rows={rowsVis} calc={tr ? <Hisob code={code} tr={tr} A={A} /> : null} tbl={tr ? <>{rowsVis.length ? <PickTable rows={rowsVis} /> : null}{rowsHid.length ? <PickTable rows={rowsHid} title={UI.hiddenRows} /> : null}<CheckTable rows={chkRows(tr, A.k, pick)} /></> : null} /> : <PageSide10 P={P} A={AA} />} />
        {!okR ? <KeyRow keys={S3_KEYS[r]} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 1} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}


// ── S4 · показ «Что делать с новым массивом»: на страницу через forEach, ценники, сначала filter — потом map ──────────────────────────────
const teamLine = (l) => arrLine('team', T_VIS.map((x) => '{ name: ' + q(O(x[0], l)) + ', coins: ' + x[1] + ' }'));
const S4_D = { chk: false, noHtml: false, phases: [
  { pg: 'listP', code: (l) => [teamLine(l), 'let list = document.querySelector("#list");'].concat(GETNAME, ['let names = team.map(getName);', 'function addItem(text) {', '  let li = document.createElement("li");', '  li.textContent = text;', '  list.append(li);', '}', 'names.forEach(addItem);']), ms: 0.2, stops: [{ at: 'end', say: [0], poses: ['explain'] }] },
  { pg: 'blank', code: (l) => [nums('prices', [10, 20, 30]), 'function tag(x) {', '  return x + " ' + O('som', l) + '";', '}', 'let tags = prices.map(tag);', 'console.log(tags);'], ms: 0.5, stops: [{ at: 'end', say: [1], poses: ['smile'] }] },
  { pg: 'blank', code: (l) => teamOf(l, T_VIS).concat(RICH, ['let rich = team.filter(isRich);'], GETNAME, ['let richNames = rich.map(getName);', 'console.log(richNames);']), ms: 0.3, stops: [{ at: 'end', say: [2], poses: ['point'] }] }
] };

// ── S5 · LEVEL-2 «Табло героев»: три места × кусочек; потом страница на видимых и других героях ───────────────────────────────────────────
const HER_V = [['h1', 70], ['h2', 40], ['h3', 90]];
const HER_H = [['h1', 60], ['h2', 80], ['h3', 90], ['h4', 20]];
const heroLine = (l, hs) => 'let heroes = [' + hs.map((h) => '{ name: ' + q(O(h[0], l)) + ', power: ' + h[1] + ' }').join(', ') + '];';
const S5_EXP = ['hn', 'map', 'add'];
const s5Tok = () => [{ id: 'hn', t: 'h.name' }, { id: 'arr', t: 'heroes.name' }, { id: 'nit', t: 'name' }, { id: 'who', t: 'h' }, { id: 'map', t: 'map' }, { id: 'fil', t: 'filter' }, { id: 'fe', t: 'forEach' }, { id: 'find', t: 'find' }, { id: 'add', t: 'addItem' }, { id: 'addp', t: 'addItem()' }, { id: 'lab', t: 'label' }];
const S5_MISS = [{ arr: 'arrName37', nit: 'noItem37', who: 'wholeObj37' }, { fil: 'filterLike', fe: 'forEachUndef', find: 'findLike' }, { addp: 'parens37', lab: 'mapAgain' }];
const s5Code = (l, a, b, c, hs) => [heroLine(l, hs), 'function label(h) {', '  return ' + a + ' + ": " + h.power;', '}', 'let list = document.querySelector("#list");', 'function addItem(text) {', '  let li = document.createElement("li");', '  li.textContent = text;', '  list.append(li);', '}', 'let labels = heroes.' + b + '(label);', 'labels.forEach(' + c + ');'];
const s5Want = (l, hs) => hs.map((h) => O(h[0], l) + ': ' + h[1]).join(', ');
function s5Rows(T, P, l, hs, hid, pick) {
  const got = texts(liOf(T, P.ix.list)).join(', ');
  const want = s5Want(l, hs);
  return [{ v: hid ? '·' : pick(UI.runRow), want, got: got || '—', ok: got === want, hidden: !!hid }];
}

function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.boardP;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [placed, setPlaced] = useState(solved ? S5_EXP.slice() : []);
  const k = placed.length;
  const TOK = useMemo(() => s5Tok(), []);
  const [order] = useState(() => shuffled(11));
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
  const tokText = (id) => TOK.find((x) => x.id === id).t;
  const code = useMemo(() => s5Code(lang, 'h.name', 'map', 'addItem', HER_V), [lang]);
  const codeH = useMemo(() => s5Code(lang, 'h.name', 'map', 'addItem', HER_H), [lang]);
  const trV = useMemo(() => runSer(code, P, []), [P, code]);
  const trH = useMemo(() => runSer(codeH, P, []), [P, codeH]);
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
        log(T.logRec('s5', 'build-map', Object.assign({ correct: !litUsed.current && !third.current, firstTry: misses === 0, hints: askedAt, depth: hmAt.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, solved: solvedOf(h) }, h)));
        sfx('win', true); sayNow(c.ok, 'cheer');
      }, domMs2(trV, 300, 100) + 500);
    }
  };
  const done = k >= 3;
  let lines;
  if (done) lines = codeLines(code, phase === 1 ? A : null);
  else {
    const slot = (key, on) => <span key={key} className={'j7-slot j9-tokslot' + (on ? ' is-now' : '')} aria-hidden="true" />;
    const tokEl = (j) => (j < k ? <span key={'p' + j} className="j13b-tok">{kp(jsParts(tokText(placed[j])), 'p' + j)}</span> : slot('s' + j, j === k));
    lines = codeLines(code, null, () => ({ cls: ' j2-dim' }));
    lines[2] = codeLine('l2', kp(jsParts('  return '), 'a').concat([tokEl(0)], kp(jsParts(' + ": " + h.power;'), 'b')), { d: 1, cls: 'j1-line is-hl' });
    lines[10] = codeLine('l10', kp(jsParts('let labels = heroes.'), 'a').concat([tokEl(1)], kp(jsParts('(label);'), 'b')), { d: 0, cls: 'j1-line is-hl' });
    lines[11] = codeLine('l11', kp(jsParts('labels.forEach('), 'a').concat([tokEl(2)], kp(jsParts(');'), 'b')), { d: 0, cls: 'j1-line is-hl' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const rowsV = phase === 2 ? s5Rows(trV, P, lang, HER_V, false, pick) : null;
  const J5 = typeof J37P === 'object' && J37P.v >= 5 ? J37P : null;   // проба «два шага» (11.12.2026)
  const nar = J5 ? J5.useNarrow() : false;
  const two = J5 && nar && done;
  const W6 = J5 && J5.w6(nar);

  const rowsH = phase === 2 ? s5Rows(trH, P, lang, HER_H, true, pick) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-build j13-s6 j27-s6 j29-s5 j32-s6 j33-s5 j22-s5' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')} left={<>
          {!done ? <Goal text={c.goal} /> : null}
          {two ? <J5.Step2 key={'t' + phase} code={code} lines={lines} A={phase === 1 ? A : A2} T={phase === 1 ? trV : trH} P={P} n={phase === 1 && A.cur ? A.cur : 11} noRes={phase === 2}
            after={phase === 2 ? <>{rowsV ? <PickTable rows={rowsV} /> : null}{rowsH ? <PickTable rows={rowsH} title={UI.hiddenRows} /> : null}</> : null} /> : <>
          <KzCode key={done ? 'full' + phase : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {done && phase === 1 && !W6 ? <Hisob code={code} tr={trV} A={A} /> : null}
          {phase === 2 || (J5 && nar) || W6 ? null : <HtmlSrc P={P} />}
          {rowsV && !W6 ? <PickTable rows={rowsV} /> : null}
          {rowsH && !W6 ? <PickTable rows={rowsH} title={UI.hiddenRows} /> : null}</>}
          {showEx ? <HelpCode code={pick(c.example)} /> : null}
          {!done ? (
            <div className="j7-cards" translate="no">
              {order.map((ix) => {
                const tk = TOK[ix];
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
        </>} right={two || (J5 && nar) ? null : W6 ? <J5.Side P={P} A={phase === 1 ? A : phase === 2 ? A2 : null} code={code} T={phase === 1 ? trV : trH} main={phase === 2 ? <>{rowsV ? <PickTable rows={rowsV} /> : null}{rowsH ? <PickTable rows={rowsH} title={UI.hiddenRows} /> : null}</> : null} calc={done && phase === 1 ? <Hisob code={code} tr={trV} A={A} /> : null} more={[{ k: 'src', l: L3('index.html', 'index.html', 'index.html'), el: <HtmlSrc P={P} /> }]} /> : <PageSide10 P={P} A={phase === 1 ? A : phase === 2 ? A2 : null} />} />
      </Sheet>
    </StageB>
  );
}
