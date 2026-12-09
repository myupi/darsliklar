// ── Урок 34 · экраны S4 (впиши: команда, что отдать, строка для одного сообщения) и S5 («Jamoa» — сборка из кусочков) ─────────────────────────
const G34 = () => C.s7.msgs;
const addHead = (l) => C_ADD(l).slice(0, 7);
const addHead4 = (l) => C_ADD4(l).slice(0, 7);
const S4R = [
  { gi: 7, pg: 'players0', pre: 'names.', post: () => '(addLi);', lines: (v, l) => addHead(l).concat(['names.' + v + '(addLi);']), lines4: (v, l) => addHead4(l).concat(['names.' + v + '(addLi);']), want: (l) => three(l) },
  { gi: 7, pg: 'players0', pre: 'names.forEach(', post: () => ');', lines: (v, l) => addHead(l).concat(['names.forEach(' + v + ');']), want: (l) => three(l) },
  { gi: 2, pg: 'cChat', pg2: 'cChat2', pre: '  ', post: () => ';', lines: (v) => ['let spams = document.querySelectorAll(".spam");', 'function hide(msg) {', '  ' + v + ';', '}', 'spams.forEach(hide);'], want: (l) => [O('kodiHi', l), O('aliHow', l)] }
];
function s4Check(r, v, PM, l) {
  const R = C.s4.rounds[r], M = R.msgs, G = G34();
  if (!v) return { m: R.empty, empty: true };
  const S = S4R[r];
  const P = PM[S.pg];
  const code = S.lines(v, l);
  const tr = runSer(code, P, []);
  const want = S.want(l);
  const pk = plL(l);
  const mode = r === 2 ? 'ev' : 'li';
  const res = (m, ex) => Object.assign({ m, code, tr, rows: callRows(pk, tr, P, mode) }, ex || {});
  const got = liOf(tr, P.ix.list);
  const err = errOf(tr);
  const et = err ? err.text : '';
  const good = !tr.syn && !err && onPage(tr, P.ix.list) && sameArr(texts(got), want);
  if (good) {
    if (r === 0) {
      const code4 = S.lines4(v, l);
      const T4 = runSer(code4, P, []);
      const want4 = three(l).concat([O('h4a', l)]);
      const ok4 = !T4.syn && !errOf(T4) && onPage(T4, P.ix.list) && sameArr(texts(liOf(T4, P.ix.list)), want4);
      const rows4 = callRows(pk, T4, P, 'li');
      if (!ok4) return res(G.hidden33, { hid: rows4 });
      return res(null, { hid: rows4, note: v === 'forEach' ? null : UI.forEachToo34 });
    }
    if (r === 2) {
      const P2 = PM[S.pg2];
      const T2 = runSer(code, P2, []);
      const ok2 = !T2.syn && !errOf(T2) && onPage(T2, P2.ix.list) && sameArr(texts(liOf(T2, P2.ix.list)), want);
      const rows2 = callRows(pk, T2, P2, 'ev');
      if (!ok2) return res(G.hidden33, { hid: rows2 });
      return res(null, { hid: rows2, note: /removeChild/.test(v) ? M.okRemoveChild : null });
    }
    return res(null);
  }
  const lc = v.toLowerCase();
  const names = texts(got);
  if (r === 0) {
    if (CYR.test(noQ(v))) return res(G.cyrJs);
    if (/^\./.test(v)) return res(M.dotTwice34);
    if (/[()\s;]/.test(v)) return res(M.wholeFE);
    if (lc === 'foreach' && v !== 'forEach') return res(M.caseFE);
    if (/^for$/i.test(v)) return res(M.forWord);
    if (tr.syn) return res(C.s4.other);
    if (err) return res(/is not a function/.test(et) ? M.noMethod34 : C.s4.other);
    if (onPage(tr, P.ix.list) && names.length === 1) return res(M.firstOnly34);
    return res(C.s4.other);
  }
  if (r === 1) {
    if (CYR.test(noQ(v))) return res(G.cyrJs);
    if (/;|forEach/.test(v)) return res(M.wholeArg);
    if (tr.syn) return res(C.s4.other);
    if (err && /ReferenceError/.test(et)) {
      if (/player/.test(v)) return res(M.paramOut);
      if (lc === 'addli' && v !== 'addLi') return res(M.caseFn34);
      return res(M.noFn34);
    }
    if (err && /TypeError/.test(et)) {
      if (/^["'`]/.test(v)) return res(M.strFn34);
      if (v === 'names') return res(M.arrArg);
      if (/\)\s*$/.test(v)) return res(M.called34);
      return res(C.s4.other);
    }
    return res(C.s4.other);
  }
  if (CYR.test(noQ(v))) return res(G.cyrJs);
  if (/function|forEach|\{/.test(v)) return res(M.whole34);
  if (tr.syn) return res(C.s4.other);
  if (err) {
    const fm = /(\w+)\.(\w+) is not a function/.exec(et);
    if (fm && fm[2].toLowerCase() === 'remove' && fm[2] !== 'remove') return res(M.caseRemove);
    if (fm && fm[2] === 'remove' && fm[1] === 'spams') return res(M.listCmd34);
    if (/Cannot read properties of (null|undefined)/.test(et)) return res(M.nobody33);
    if (/i is not defined/.test(et)) return res(M.noI34);
    if (/remove is not defined/.test(et)) return res(M.bareRemove34);
    if (/ReferenceError/.test(et)) return res(M.noBox34);
    return res(C.s4.other);
  }
  if (/\.remove\s*$/.test(v)) return res(M.noParens34);
  if (/classList/.test(v)) return res(M.cls34);
  if (onPage(tr, P.ix.list)) {
    if (names.indexOf(O('spam2', l)) >= 0 && names.indexOf(O('spam1', l)) < 0) return res(M.firstOnly34);
    if (want.some((x) => names.indexOf(x) < 0)) return res(M.wrongOut34);
  }
  return res(C.s4.other);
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
  const ty = useTagTyping({ max: 60 });
  const TR = c.rounds[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const S = S4R[r];
  const P = PM[S.pg];
  const okCode = S4R[2].lines('msg.remove()', lang);
  const [shown, setShown] = useState(solved ? okCode : null);
  const [tr, setTr] = useState(() => (solved ? runSer(okCode, PM.cChat, []) : null));
  const [rows, setRows] = useState(null);
  const [note, setNote] = useState(null);
  const [runN, setRunN] = useState(0);
  const A = useDomAnim10(tr, r + ':' + runN, 240, 80, shown);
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
      setR((x) => x + 1); setOkR(false); setShown(null); setTr(null); setRows(null); setNote(null); ty.setVal(''); T.setMsg(null); T.lad.clear();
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
    setRows({ vis: res.rows || [], hid: res.hid || [] });
    setNote(null);
    if (res.m) { rs.current.misses += 1; missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true); setNote(res.note || null);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0 };
    const ms = domMs2(res.tr, 240, 80);
    if (r < 2) { sfx('ok', true); tm.current = setTimeout(() => { sayNow(TR.right, 'smile'); setWaitNext(true); }, ms); return; }
    put({ done: true });
    const allMiss = stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0);
    const h = helpOf(hm, third.current, allMiss);
    log(T.logRec('s4', 'fill-foreach', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, solved: solvedOf(h) }, h)));
    sfx('win', true);
    tm.current = setTimeout(() => sayNow(joinL(TR.right, c.ok), 'cheer'), ms);
  };
  const code = shown || S.lines('¤', lang);
  const gap = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 40, led, false);
  const AA = tr ? A : null;
  const gi = S.gi;
  const lines = codeLines(code, AA).map((x, i) => {
    if (okR || i !== gi) return x;
    return codeLine('l' + gi, kp(jsParts(S.pre.trim()), 'a').concat([<span key="gw" className="j10-gw">{gap}{kp(jsParts(S.post(lang)), 'b')}</span>]), { d: indOf(S.pre), cls: 'is-hl j1-line' + execCls(AA, gi + 1) });
  });
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === 2) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j13-gap j27-s5 j28-s5 j29-s4 j32-s5 j33-s4 j19-s4 j27-r' + r + (tr ? '' : ' is-norun')} left={<>
          <span className="j1-dots">{[0, 1, 2].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {rows && rows.vis.length && !okR ? <CallTable rows={rows.vis} /> : null}
          {rows && rows.hid.length && !okR ? <CallTable rows={rows.hid} title={UI.hiddenRows} /> : null}
          {note && okR ? <div className="j29-note">{pick(note)}</div> : null}
          {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
        </>} right={<PageSide10 P={P} A={AA} />} />
        {!okR ? <KeyRow keys={[]} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 1} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S5 · LEVEL-2 «Jamoa»: три места × кусочек; потом запуск на видимом и скрытом массиве, таблицы вызовов ──────────────────────────────────────
const S5_EXP = ['player', 'forEach', 'addPlayer'];
const S5_TOK = [{ id: 'player', t: 'player' }, { id: 'forEach', t: 'forEach' }, { id: 'addPlayer', t: 'addPlayer' }, { id: 'teami', t: 'team[i]' }, { id: 'team', t: 'team' }, { id: 'for', t: 'for' }, { id: 'foreach', t: 'foreach' }, { id: 'called', t: 'addPlayer()' }, { id: 'str', t: '"addPlayer"' }];
const teamArr = (l, four) => '["' + O('ali', l) + '", "' + O('madina', l) + '", "' + O('kodi', l) + '"' + (four ? ', "' + O('h4a', l) + '"' : '') + ']';
const s5Code = (l, a, b, c, four) => ['let team = ' + teamArr(l, four) + ';', 'let list = document.querySelector("#team");', 'function addPlayer(player) {', '  let li = document.createElement("li");', '  li.textContent = ' + a + ';', '  list.append(li);', '}', 'team.' + b + '(' + c + ');'];
const S5_MISS = [{ team: 'textArr34', teami: 'noIPiece' }, { for: 'forPiece', foreach: 'casePiece' }, { called: 'calledPiece', str: 'strPiece' }];
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.team0;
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
  const code = useMemo(() => s5Code(lang, 'player', 'forEach', 'addPlayer', false), [lang]);
  const codeH = useMemo(() => s5Code(lang, 'player', 'forEach', 'addPlayer', true), [lang]);
  const trV = useMemo(() => runSer(code, P, []), [P, code]);
  const trH = useMemo(() => runSer(codeH, P, []), [P, codeH]);
  const A = useDomAnim10(phase === 1 ? trV : null, phase, 260, 80, code);
  const A2 = domView10(trV, trV.n, -1, code);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const tap = (id) => {
    if (!canTap || k >= 3) return;
    if (S5_EXP[k] !== id) {
      const j = posMiss.current[k]; posMiss.current[k] = j + 1;
      shake(setBad, id);
      const key = S5_MISS[k][id] || ['p1', 'p2', 'p3'][k];
      const m = (S5_MISS[k][id] || j === 0) ? c.msgs[key] : j === 1 ? c.hints[1] : j === 2 ? c.hints[2] : c.hintLit;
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
        log(T.logRec('s5', 'build-foreach', Object.assign({ correct: !litUsed.current && !third.current, firstTry: misses === 0, hints: askedAt, depth: hmAt.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, solved: solvedOf(h) }, h)));
        sfx('win', true); sayNow(c.ok, 'cheer');
      }, domMs2(trV, 260, 80) + 500);
    }
  };
  const done = k >= 3;
  let lines;
  if (done) lines = codeLines(code, phase === 1 ? A : null);
  else {
    const slot = (key, on) => <span key={key} className={'j7-slot j9-tokslot' + (on ? ' is-now' : '')} aria-hidden="true" />;
    const tokEl = (j) => (j < k ? <span key={'p' + j} className="j13b-tok">{kp(jsParts(tokText(placed[j])), 'p' + j)}</span> : slot('s' + j, j === k));
    lines = codeLines(code, null, () => ({ cls: ' j2-dim' }));
    lines[4] = codeLine('l4', kp(jsParts('  li.textContent = '), 'a').concat([tokEl(0)], kp(jsParts(';'), 'b')), { d: 1, cls: 'j1-line is-hl' });
    lines[7] = codeLine('l7', kp(jsParts('team.'), 'a').concat([tokEl(1)], kp(jsParts('('), 'b'), [tokEl(2)], kp(jsParts(');'), 'c')), { d: 0, cls: 'j1-line is-hl' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const rowsV = phase === 2 ? callRows(pick, trV, P, 'li') : null;
  const rowsH = phase === 2 ? callRows(pick, trH, P, 'li') : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-build j13-s6 j27-s6 j29-s5 j32-s6 j33-s5 j19-s5' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')} left={<>
          {!done ? <Goal text={c.goal} /> : null}
          <KzCode key={done ? 'full' + phase : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {done && phase === 1 ? <Hisob code={code} tr={trV} A={A} /> : null}
          {phase === 2 ? null : <HtmlSrc P={P} />}
          {rowsV ? <CallTable rows={rowsV} /> : null}
          {rowsH ? <CallTable rows={rowsH} title={UI.hiddenRows} /> : null}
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
