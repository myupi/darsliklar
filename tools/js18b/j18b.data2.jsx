// ── Урок 33 · экраны S4 (впиши: команда, селектор, индекс последнего) и S5 («Tozalash» — сборка из кусочков) ─────────────────────────────────
const wl = (arr) => arr.map((t) => ({ text: t, cls: [] }));
const G33 = () => C.s7.msgs;

// ── S4 · LEVEL-1 «Игроки уходят»: три раунда; R1, R2 — проверка запуском, R3 — серия нажатий (видимая 3 и скрытая 5) ─────────────────────────────
const CODE_R3 = (v) => [Q_BTN, 'function out() {', '  let items = document.querySelectorAll("li");', '  items[' + v + '].remove();', '}', 'btn.addEventListener("click", out);'];
const S4R = [
  { gi: 1, pg: 'players', pre: 'vali.', post: () => '();', lines: (v) => [Q_VALI, 'vali.' + v + '();'], want: (l) => [O('madina', l), O('sardor', l)] },
  { gi: 0, pg: 'players', pre: 'document.querySelector("', post: () => '").remove();', lines: (v) => ['document.querySelector("' + v + '").remove();'], want: (l) => [O('madina', l), O('vali', l)] },
  { gi: 3, pg: 'out', pg2: 'out5', pre: '  items[', post: () => '].remove();', lines: CODE_R3 }
];
const r3Want = (l, hid) => {
  const all = hid ? five(l) : three(l);
  return all.map((x, i) => wl(all.slice(0, all.length - 1 - i)));
};
const seriesOk = (T, P, want) => {
  if (T.syn || errOf(T)) return false;
  const cs = (T.clicks5 || []).filter((x) => x.n);
  return cs.length === want.length && cs.every((x, i) => fmtLi(liAt(T, x.st1, P.ix.list)) === fmtLi(want[i]));
};
function s4Check(r, v, PM, l) {
  const R = C.s4.rounds[r], M = R.msgs, G = G33();
  if (!v) return { m: R.empty, empty: true };
  const S = S4R[r];
  const P = PM[S.pg];
  const code = S.lines(v);
  const lc = v.toLowerCase();
  if (r < 2) {
    const tr = runSer(code, P, []);
    const want = S.want(l);
    const res = (m, ex) => Object.assign({ m, code, tr, want }, ex || {});
    const got = liOf(tr, P.ix.list);
    const err = errOf(tr);
    const et = err ? err.text : '';
    const good = !tr.syn && !err && onPage(tr, P.ix.list) && sameArr(texts(got), want);
    if (good) return res(null);
    if (tr.syn) return res(G.syntax8);
    const nofn = /is not a function/.test(et);
    const names = (arr) => texts(arr);
    if (r === 0) {
      if (CYR.test(v)) return res(G.cyrJs);
      if (/classlist/i.test(v)) return res(M.cls33);
      if (/[.()"'`=;\s]/.test(v)) return res(M.whole33);
      if (lc === 'remove') return res(M.caseRemove);
      if (['pop', 'shift', 'splice'].indexOf(v) >= 0) return res(M.arrCmd);
      if (/argument/.test(et)) return res(M.moreArgs33);
      if (nofn) return res(M.noMethod33);
      if (!err && onPage(tr, P.ix.list) && names(got).indexOf(O('vali', l)) >= 0) return res(M.nothing33);
      return res(C.s4.other);
    }
    if (CYR.test(v)) return res(G.cyrSel);
    if (/["'`();]/.test(v)) return res(M.whole33b);
    if (v === 'sardor') return res(M.noHash);
    if (lc === '#sardor') return res(M.caseSel33);
    if (v === '.sardor') return res(M.dotNotHash);
    if (!err && onPage(tr, P.ix.list) && sameArr(names(got), [O('vali', l), O('sardor', l)])) return res(M.firstLi);
    if (!err && !onPage(tr, P.ix.list)) return res(M.listGone);
    if (!err && onPage(tr, P.ix.list)) return res(M.otherOne);
    if (/not a valid selector|SyntaxError/.test(et)) return res(M.badSel);
    if (/Cannot read properties of null/.test(et)) return res(M.nullSel);
    return res(C.s4.other);
  }
  const P2 = PM[S.pg2];
  const wantV = r3Want(l, false), wantH = r3Want(l, true);
  const T = runSer(code, P, PRESS(3));
  const res = (m, ex) => Object.assign({ m, code, tr: T, rows: clickRows(plL(l), T, P, wantV, {}) }, ex || {});
  if (seriesOk(T, P, wantV)) {
    const HT = runSer(code, P2, PRESS(5));
    if (seriesOk(HT, P2, wantH)) return res(null, { rows: clickRows(plL(l), T, P, wantV, {}).concat(clickRows(plL(l), HT, P2, wantH, { hidden: true })) });
    return res(M.hidden33, { rows: clickRows(plL(l), T, P, wantV, {}).concat(clickRows(plL(l), HT, P2, wantH, { hidden: true })) });
  }
  if (CYR.test(v)) return res(G.cyrJs);
  if (T.syn) return res(G.syntax8);
  if (/[\[\];]|remove/i.test(v)) return res(M.whole33c);
  if (/\blength\b/.test(v) && !/items\s*\.\s*length/.test(v)) return res(M.noArr33);
  const err = errOf(T);
  if (err && /^\(?\s*items\s*\.\s*length\s*\)?$/.test(v)) return res(M.edge33);
  const cs = (T.clicks5 || []).filter((x) => x.n);
  const first = cs.length ? texts(liAt(T, cs[0].st1, P.ix.list)) : [];
  if (!err && sameArr(first, [O('vali', l), O('sardor', l)])) return res(M.first33);
  if (/^-/.test(v)) return res(M.negIdx);
  if (err && /^\d+$/.test(v) && v !== '0') return res(M.byHandIdx);
  if (err) return res(G33().clickType);
  return res(M.table33);
}
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [okR, setOkR] = useState(solved);
  const ty = useTagTyping({ max: 30 });
  const TR = c.rounds[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const S = S4R[r];
  const P = PM[S.pg];
  const okCode = S4R[2].lines('items.length - 1');
  const [shown, setShown] = useState(solved ? okCode : null);
  const [tr, setTr] = useState(() => (solved ? runSer(okCode, PM.out, PRESS(3)) : null));
  const [rows, setRows] = useState(null);
  const [runN, setRunN] = useState(0);
  const A = useDomAnim10(tr, r + ':' + runN, 300, 100, shown);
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
      setR((x) => x + 1); setOkR(false); setShown(null); setTr(null); setRows(null); ty.setVal(''); T.setMsg(null); T.lad.clear();
      rs.current = { tries: 0, misses: 0 };
      sayNow(c.rounds[r + 1].ask, 'explain');
    }, reduceMotion() ? 100 : 700);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = () => {
    if (!canTap || okR || waitNext) return;
    const v = stripSemi(ty.val);
    const res = s4Check(r, v, PM, lang);
    if (res.empty) { T.setMsg(zwN(res.m, ++emp.current)); sayNow(res.m, 'think'); return; }
    rs.current.tries += 1;
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    setRows(res.rows || null);
    if (res.m) { rs.current.misses += 1; missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0 };
    const ms = domMs2(res.tr, 300, 100);
    if (r < 2) { sfx('ok', true); tm.current = setTimeout(() => { sayNow(TR.right, 'smile'); setWaitNext(true); }, ms); return; }
    put({ done: true });
    const allMiss = stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0);
    const h = helpOf(hm, third.current, allMiss);
    log(T.logRec('s4', 'fill-remove', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, solved: solvedOf(h) }, h)));
    sfx('win', true);
    tm.current = setTimeout(() => sayNow(joinL(TR.right, c.ok), 'cheer'), ms);
  };
  const code = shown || S.lines('¤');
  const gap = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 30, led, false);
  const AA = tr ? A : null;
  const gi = S.gi;
  const lines = codeLines(code, AA).map((x, i) => {
    if (okR || i !== gi) return x;
    return codeLine('l' + gi, kp(jsParts(S.pre.trim()), 'a').concat([<span key="gw" className="j10-gw">{gap}{kp(jsParts(S.post(lang)), 'b')}</span>]), { d: indOf(S.pre), cls: 'is-hl j1-line' + execCls(AA, gi + 1) });
  });
  const vis = rows ? rows.filter((x) => !x.hidden) : null;
  const hid = rows ? rows.filter((x) => x.hidden) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === 2) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j13-gap j27-s5 j28-s5 j29-s4 j32-s5 j33-s4 j27-r' + r + (tr ? '' : ' is-norun')} left={<>
          <span className="j1-dots">{[0, 1, 2].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {vis && vis.length && !okR ? <PickTable rows={vis} /> : null}
          {hid && hid.length && !okR ? <PickTable rows={hid} title={UI.hiddenRows} /> : null}
          {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
        </>} right={<PageSide10 P={P} A={AA} />} />
        {!okR ? <KeyRow keys={[]} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 1} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S5 · LEVEL-2 «Tozalash»: два места × кусочек; потом видимая серия (одно нажатие) и скрытая (другая страница), таблицы ─────────────────────────
const S5_EXP = ['li', 'ai'];
const S5_TOK = [{ id: 'li', t: '"li"' }, { id: 'ai', t: 'items[i]' }, { id: 'ul', t: '"#players"' }, { id: 'pl', t: '"players"' }, { id: 'lib', t: 'li' }, { id: 'its', t: 'items' }, { id: 'i0', t: 'items[0]' }, { id: 'ii', t: 'i' }];
const s5Code = (a, b) => ['let clearBtn = document.querySelector("#clear");', 'function clearAll() {', '  let items = document.querySelectorAll(' + a + ');', '  for (let i = 0; i < items.length; i++) {', '    ' + b + '.remove();', '  }', '}', 'clearBtn.addEventListener("click", clearAll);'];
const S5_MISS = [{ ul: 'listSel', pl: 'noTag', lib: 'boxNotSel' }, { its: 'wholeList', i0: 'zeroOnly', ii: 'idxOnly' }];
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.clear;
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
  const posMiss = useRef([0, 0]);
  const litUsed = useRef(false), third = useRef(false);
  const [phase, setPhase] = useState(solved ? 2 : 0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tokText = (id) => S5_TOK.find((x) => x.id === id).t;
  const code = useMemo(() => s5Code('"li"', 'items[i]'), []);
  const trV = useMemo(() => runSer(code, P, PRESS(1)), [P, code]);
  const trH = useMemo(() => runSer(code, PM.clear5, PRESS(1)), [PM, code]);
  const A = useDomAnim10(phase === 1 ? trV : null, phase, 460, 120, code);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const tap = (id) => {
    if (!canTap || k >= 2) return;
    if (S5_EXP[k] !== id) {
      const j = posMiss.current[k]; posMiss.current[k] = j + 1;
      shake(setBad, id);
      const key = S5_MISS[k][id] || (k === 0 ? 'p1' : 'p2');
      const m = j === 0 ? c.msgs[key] : j === 1 ? c.hints[1] : j === 2 ? c.hints[2] : c.hintLit;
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
        log(T.logRec('s5', 'build-clear', Object.assign({ correct: !litUsed.current && !third.current, firstTry: misses === 0, hints: askedAt, depth: hmAt.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, solved: solvedOf(h) }, h)));
        sfx('win', true); sayNow(c.ok, 'cheer');
      }, domMs2(trV, 460, 120) + 500);
    }
  };
  const done = k >= 2;
  let lines;
  if (done) lines = codeLines(code, phase === 1 ? A : null);
  else {
    const slot = (key, on) => <span key={key} className={'j7-slot j9-tokslot' + (on ? ' is-now' : '')} aria-hidden="true" />;
    const tokEl = (j) => (j < k ? <span key={'p' + j} className="j13b-tok">{kp(jsParts(tokText(placed[j])), 'p' + j)}</span> : slot('s' + j, j === k));
    lines = codeLines(code, null, () => ({ cls: ' j2-dim' }));
    lines[2] = codeLine('l2', kp(jsParts('  let items = document.querySelectorAll('), 'a').concat([tokEl(0)], kp(jsParts(');'), 'b')), { d: 1, cls: 'j1-line is-hl' });
    lines[4] = codeLine('l4', kp(jsParts('    '), 'a').concat([tokEl(1)], kp(jsParts('.remove();'), 'b')), { d: 2, cls: 'j1-line is-hl' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const want1 = [wl([])];
  const rowsV = phase === 2 ? clickRows(pick, trV, P, want1, { hidden: false }) : null;
  const rowsH = phase === 2 ? clickRows(pick, trH, PM.clear5, want1, { hidden: true }) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-build j13-s6 j27-s6 j29-s5 j32-s6 j33-s5' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')} left={<>
          {!done ? <Goal text={c.goal} /> : null}
          <KzCode key={done ? 'full' + phase : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {done && phase === 1 ? <Hisob code={code} tr={trV} A={A} /> : null}
          <HtmlSrc P={P} />
          {rowsV ? <PickTable rows={rowsV} /> : null}
          {rowsH ? <PickTable rows={rowsH} title={UI.hiddenRows} /> : null}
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
        </>} right={<PageSide10 P={P} A={phase === 1 ? A : null} live={phase === 2 ? LIVE_ON : null} />} />
      </Sheet>
    </StageB>
  );
}
