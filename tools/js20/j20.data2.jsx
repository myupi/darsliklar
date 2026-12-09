// ── Урок 35 · S3 (впиши: вопрос, имя функции, «нашлось ли»), S4 (find против самодельного поиска), S5 («Kirish» — сборка из кусочков) ──────────
const nameItem = (l, k) => '{ name: ' + q(O(k, l)) + ' }';
const bag1 = (l, ks) => 'let bag = [' + ks.map((k) => nameItem(l, k)).join(', ') + '];';
const foodBag = (l) => ARR('bag', [['olma', true], ['kalit', false], ['qilich', false]].map((x) => '{ name: ' + q(O(x[0], l)) + ', food: ' + x[1] + ' }'));
const isKeyLine = (l) => 'function isKey(item) { return item.name === ' + q(O('kalit', l)) + '; }';
const S3B1 = [['olma', 'kalit', 'qilich'], ['kalit', 'olma', 'qilich'], ['olma', 'qilich', 'non'], ['olma', 'non', 'kalit']];
const S3B3 = [['olma', 'qilich', 'kalit'], ['olma', 'qilich', 'non']];
const S3R = [
  { gi: 2, pre: '  return ', post: ';', vis: 1, runs: [0, 1, 2, 3], ref: (l) => 'item.name === ' + q(O('kalit', l)), bags: S3B1,
    lines: (v, l, h) => [bag1(l, S3B1[h]), 'function isKey(item) {', '  return ' + v + ';', '}', 'console.log(bag.find(isKey));'] },
  { gi: 7, pre: 'let res = bag.find(', post: ');', vis: 1, runs: [0], ref: () => 'isKey',
    lines: (v, l) => foodBag(l).concat(['function isFood(item) { return item.food === true; }', isKeyLine(l), 'let res = bag.find(' + v + ');', 'console.log(res.name);']) },
  { gi: 3, pre: 'if (', post: ') {', vis: 2, runs: [0, 1], ref: () => 'res', bags: S3B3,
    lines: (v, l, h) => [bag1(l, S3B3[h]), isKeyLine(l), 'let res = bag.find(isKey);', 'if (' + v + ') {', '  console.log(' + q(O('foundPre', l)) + ' + res.name);', '} else {', '  console.log(' + q(O('noKey', l)) + ');', '}'] }
];
const S3_KEYS = [['.', '===', '"', '<', '>='], [], ['===', '!==', '!', '.']];
const FN_CALL = /^[\w$.]+\s*\(.*\)$/;
function s3Check(r, v, l, PM, pick) {
  const R = C.s3.rounds[r], M = R.msgs || {};
  if (!v) return { m: R.empty, empty: true };
  const S = S3R[r], P = PM.blank;
  const mk = (val, h) => { const code = S.lines(val, l, h); return { code, tr: runSer(code, P, []) }; };
  const runs = S.runs.map((h) => mk(v, h));
  const refs = S.runs.map((h) => mk(S.ref(l), h));
  const outOf = (x) => (x.tr.syn ? 'SYN' : errOf(x.tr) ? 'ERR' : logsOf20(x.tr).join('\n'));
  const ok = runs.map((x, i) => outOf(x) !== 'SYN' && outOf(x) !== 'ERR' && outOf(x) === outOf(refs[i]));
  const shown = (x) => (x.tr.syn ? '—' : errOf(x.tr) ? pick(UI.err) : logsOf20(x.tr).join(' · ') || '—');
  const rows = runs.map((x, i) => ({ v: S.bags ? S.bags[S.runs[i]].map((k) => O(k, l)).join(', ') : '·', want: shown(refs[i]), got: shown(x), ok: ok[i], hidden: i >= S.vis }));
  const res = (m, ex) => Object.assign({ m, code: runs[0].code, tr: runs[0].tr, rows: S.bags ? rows : null }, ex || {});
  const bare = (m) => ({ m });
  if (ok.every(Boolean)) return res(null);
  const t0 = errOf(runs[0].tr) ? errOf(runs[0].tr).text : '';
  const single = /(^|[^=!<>])=(?![=<>])/.test(v);
  if (CYR.test(noQ(v))) return bare(C.cyrJs);
  if (r === 0) {
    if (/\breturn\b|[{}]/.test(v)) return bare(M.whole35);
    if (single) return res(M.assign35);
    if (/=>|=<|[<>]\s+=/.test(v)) return bare(C.gtEqC);
    if (/(^|[^\w$.])name\b/.test(noQ(v))) return bare(M.noItem);
    if (runs.some((x) => /ReferenceError/.test(errOf(x.tr) ? errOf(x.tr).text : '') && /is not defined/.test(errOf(x.tr).text))) return res(M.noQuote);
    if (/\bitem\s*[=!]==?\s*["'`]/.test(v) || /["'`]\s*[=!]==?\s*item\b(?!\s*\.)/.test(v)) return res(M.wholeObj);
    if (/\bbag\s*[.[]/.test(v)) return res(M.arrName);
    if (v === 'true') return res(M.alwaysTrue);
    if (v === 'false') return res(M.alwaysFalse);
    if (runs[0].tr.syn) return res(C.syntaxC);
    if (!ok[0]) return res(C.tableC);
    return res(C.hiddenC, { showHid: true });
  }
  if (r === 1) {
    const anon = /=>|^function\b/.test(v);
    if (FN_CALL.test(v) && !anon) return res(C.parensC);
    if (/^["'`]/.test(v)) return res(C.quotedC);
    if (/^(iskey|isfood)$/i.test(v) && v !== 'isKey' && v !== 'isFood') return res(C.caseFnC);
    if (runs[0].tr.syn || anon) return res(runs[0].tr.syn ? C.syntaxC : C.otherC);
    if (!errOf(runs[0].tr)) return res(M.otherFn);
    return res(/is not defined|is not a function|TypeError|ReferenceError/.test(t0) ? C.notFnC : C.otherC);
  }
  if (/[(){]/.test(v)) return bare(M.whole35b);
  if (single) return res(C.assignC);
  if (/^!\s*res$/.test(v) || /^(res\s*(===?|==)\s*(undefined|null)|undefined\s*===?\s*res)$/.test(v) && !/^res\s*===\s*null$/.test(v)) return res(M.flip);
  if (/\bres\s*\.\s*\w+/.test(v)) return res(M.readFirst);
  if (/^res\s*!==\s*null$/.test(v)) return res(M.nullCmp);
  if (/^res\s*===\s*null$/.test(v)) return res(M.nullEq);
  if (/^res\s*===?\s*true$/.test(v)) return res(M.isTrue);
  if (runs[0].tr.syn) return res(C.syntaxC);
  if (ok.some((x) => !x)) return res(C.tableC);
  return res(C.otherC);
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
  const okV = ['item.name === ' + q(O('kalit', lang)), 'isKey', 'res'];
  const [shown, setShown] = useState(solved ? S3R[2].lines('res', lang, 0) : null);
  const [tr, setTr] = useState(() => (solved ? runSer(S3R[2].lines('res', lang, 0), P, []) : null));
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
    log(T.logRec('s3', 'fill-find', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, solved: solvedOf(h) }, h)));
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
  const rowsAll = res && res.rows && !okR ? res.rows : null;
  const rowsVis = rowsAll ? rowsAll.filter((x) => !x.hidden) : [];
  const rowsHid = rowsAll && res.showHid ? rowsAll.filter((x) => x.hidden) : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === 2) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j13-gap j27-s5 j28-s5 j29-s4 j32-s5 j33-s4 j20-s3 j27-r' + r + (tr ? '' : ' is-norun')} left={<>
          <span className="j1-dots">{[0, 1, 2].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {tr ? <CheckTable rows={chkRows(tr, A.k, pick)} /> : null}
          {rowsVis.length ? <PickTable rows={rowsVis} /> : null}
          {rowsHid.length ? <PickTable rows={rowsHid} title={UI.hiddenRows} /> : null}
          {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
        </>} right={<PageSide10 P={P} A={AA} />} />
        {!okR ? <KeyRow keys={S3_KEYS[r]} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 1} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S4 · показ «find против самодельного поиска»: forEach до конца, find останавливается, массив чисел ───────────────────────────────────
const bagP = (l) => shopOf(l, [['non', 0], ['qilich', 20], ['qalqon', 15]], 'bag', 'power');
const S4_D = { chk: true, noHtml: true, phases: [
  { pg: 'blank', code: (l) => bagP(l).concat(['let found;', 'function look(item) {', '  if (item.power > 10) {', '    found = item;', '  }', '}', 'bag.forEach(look);', 'console.log(found.name);']), ms: 0.4, stops: [{ at: 'end', say: [0], poses: ['explain'] }] },
  { pg: 'blank', code: (l) => bagP(l).concat(['function strong(item) {', '  return item.power > 10;', '}', 'let found = bag.find(strong);', 'console.log(found.name);']), ms: 0.6, stops: [{ at: 'end', say: [1], poses: ['smile'] }] },
  { pg: 'blank', code: () => ['let scores = [40, 75, 120, 90];', 'function big(item) {', '  return item > 100;', '}', 'console.log(scores.find(big));'], ms: 0.55, stops: [{ at: 'end', say: [2], poses: ['point'] }] }
] };

// ── S5 · LEVEL-2 «Kirish»: два места × кусочек; потом серия ввода и нажатий на видимой и скрытой странице ───────────────────────────────
const S5_EXP = ['cmp', 'same'];
const s5Tok = (l) => [{ id: 'cmp', t: 'p.name === nameInp.value' }, { id: 'same', t: 'same' }, { id: 'hand', t: 'p.name === ' + q(O('vali', l)) }, { id: 'whole', t: 'p === nameInp.value' }, { id: 'assign', t: 'p.name = nameInp.value' }, { id: 'arr', t: 'team.name === nameInp.value' }, { id: 'parens', t: 'same()' }, { id: 'str', t: '"same"' }, { id: 'p', t: 'p' }];
const S5_MISS = [{ hand: 'byHand35', whole: 'wholeObj', assign: 'assign35b', arr: 'arrName' }, { parens: 'parens', str: 'quoted', p: 'notFn' }];
const s5Code = (l, a, b) => ['let team = [' + ['madina', 'vali', 'sardor'].map((k) => nameItem(l, k)).join(', ') + '];', 'let nameInp = document.querySelector("#name");', 'let hello = document.querySelector("#hello");', 'function same(p) {', '  return ' + a + ';', '}', 'function enter() {', '  let hero = team.find(' + b + ');', '  if (hero) { hello.textContent = ' + q(O('hello', l)) + ' + hero.name + "!"; }', '  else { hello.textContent = ' + q(O('notFound', l)) + '; }', '}', 'document.querySelector("#enter").addEventListener("click", enter);'];
const s5SpecV = (l) => [{ type: O('vali', l) }, { press: true }, { erase: O('vali', l).length }, { type: O('kodi', l) }, { press: true }];
const s5SpecH = (l) => [{ type: O('sardor', l) }, { press: true }];
const pressSt = (T) => (T.clicks5 || []).filter((x) => x.kind7 === 'press');
function s5Rows(T, P, l, names, hid) {
  const st = pressSt(T);
  return names.map((nm, i) => {
    const want = nm.hit ? O('hello', l) + nm.n + '!' : O('notFound', l);
    const got = st[i] ? txtAt(T, st[i].st1, P.ix.out) : '—';
    return { v: nm.n, want, got, ok: got === want, hidden: !!hid };
  });
}
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.enter;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [placed, setPlaced] = useState(solved ? S5_EXP.slice() : []);
  const k = placed.length;
  const TOK = useMemo(() => s5Tok(lang), [lang]);
  const [order] = useState(() => shuffled(9));
  const [bad, setBad] = useState(null);
  const [ledK, setLedK] = useState(null);
  const [exK, setExK] = useState(null);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const posMiss = useRef([0, 0]);
  const litUsed = useRef(false), third = useRef(false);
  const [phase, setPhase] = useState(solved ? 2 : 0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tokText = (id) => TOK.find((x) => x.id === id).t;
  const code = useMemo(() => s5Code(lang, 'p.name === nameInp.value', 'same'), [lang]);
  const trV = useMemo(() => runSer(code, P, s5SpecV(lang)), [P, code, lang]);
  const trH = useMemo(() => runSer(code, P, s5SpecH(lang)), [P, code, lang]);
  const A = useDomAnim10(phase === 1 ? trV : null, phase, 300, 100, code);
  const A2 = domView10(trV, trV.n, -1, code);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const tap = (id) => {
    if (!canTap || k >= 2) return;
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
    if (np.length === 2) {
      const hmAt = { current: hm.current }, askedAt = T.lad.asked.current;
      setPhase(1);
      later(() => {
        setPhase(2);
        put({ done: true });
        const misses = posMiss.current.reduce((a, x) => a + x, 0);
        const h = helpOf(hmAt, third.current || litUsed.current, misses);
        log(T.logRec('s5', 'build-find', Object.assign({ correct: !litUsed.current && !third.current, firstTry: misses === 0, hints: askedAt, depth: hmAt.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, solved: solvedOf(h) }, h)));
        sfx('win', true); sayNow(c.ok, 'cheer');
      }, domMs2(trV, 300, 100) + 500);
    }
  };
  const done = k >= 2;
  let lines;
  if (done) lines = codeLines(code, phase === 1 ? A : null);
  else {
    const slot = (key, on) => <span key={key} className={'j7-slot j9-tokslot' + (on ? ' is-now' : '')} aria-hidden="true" />;
    const tokEl = (j) => (j < k ? <span key={'p' + j} className="j13b-tok">{kp(jsParts(tokText(placed[j])), 'p' + j)}</span> : slot('s' + j, j === k));
    lines = codeLines(code, null, () => ({ cls: ' j2-dim' }));
    lines[4] = codeLine('l4', kp(jsParts('  return '), 'a').concat([tokEl(0)], kp(jsParts(';'), 'b')), { d: 1, cls: 'j1-line is-hl' });
    lines[7] = codeLine('l7', kp(jsParts('  let hero = team.find('), 'a').concat([tokEl(1)], kp(jsParts(');'), 'b')), { d: 1, cls: 'j1-line is-hl' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const rowsV = phase === 2 ? s5Rows(trV, P, lang, [{ n: O('vali', lang), hit: true }, { n: O('kodi', lang), hit: false }], false) : null;
  const rowsH = phase === 2 ? s5Rows(trH, P, lang, [{ n: O('sardor', lang), hit: true }], true) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-build j13-s6 j27-s6 j29-s5 j32-s6 j33-s5 j20-s5' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')} left={<>
          {!done ? <Goal text={c.goal} /> : null}
          <KzCode key={done ? 'full' + phase : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {done && phase === 1 ? <Hisob code={code} tr={trV} A={A} /> : null}
          {phase === 2 ? null : <HtmlSrc P={P} />}
          {rowsV ? <PickTable rows={rowsV} /> : null}
          {rowsH ? <PickTable rows={rowsH} title={UI.hiddenRows} /> : null}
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
        </>} right={<PageSide10 P={P} A={phase === 1 ? A : phase === 2 ? A2 : null} />} />
      </Sheet>
    </StageB>
  );
}
