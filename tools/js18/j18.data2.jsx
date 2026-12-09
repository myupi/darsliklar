// ── Урок 32 · экраны S5 (впиши: команда создания, свойство текста, команда вставки) и S6 (чат Коди — сборка) ───────────────────────────────────
const wl = (arr) => arr.map((t) => ({ text: t, cls: [] }));
const FIND_CMDS = ['querySelectorAll', 'getElementById', 'getElementsByTagName', 'getElementsByClassName', 'getElementsByName'];

// ── S5 · LEVEL-1 «Новый игрок в списке»: три раунда, проверка — запуск и страница ────────────────────────────────────────────────────────────
const S5R = [
  { gi: 1, pre: 'let li = document.', post: () => '("li");', lines: (v, l) => [Q_LIST, 'let li = document.' + v + '("li");', 'li.textContent = "' + O('ali', l) + '";', 'list.append(li);'], want: (l) => [O('madina', l), O('kodi', l), O('ali', l)] },
  { gi: 2, pre: 'li.', post: (l) => ' = "' + O('vali', l) + '";', lines: (v, l) => [Q_LIST, 'let li = document.createElement("li");', 'li.' + v + ' = "' + O('vali', l) + '";', 'list.append(li);'], want: (l) => [O('madina', l), O('kodi', l), O('vali', l)] },
  { gi: 3, pre: 'list.', post: () => '(li);', lines: (v, l) => [Q_LIST, 'let li = document.createElement("li");', 'li.textContent = "' + O('sardor', l) + '";', 'list.' + v + '(li);'], want: (l) => [O('madina', l), O('kodi', l), O('sardor', l)] }
];
function s5Check(r, v, P, l) {
  const R = C.s5.rounds[r], M = R.msgs, G = C.s8.msgs;
  if (!v) return { m: R.empty, empty: true };
  const S = S5R[r];
  const code = S.lines(v, l);
  const tr = runSer(code, P, []);
  const want = S.want(l);
  const res = (m, ex) => Object.assign({ m, code, tr, want }, ex || {});
  const got = liOf(tr, P.ix.list);
  const err = errOf(tr);
  const et = err ? err.text : '';
  const good = !tr.syn && !err && onPage(tr, P.ix.list) && sameArr(texts(got), want) && got.every((x) => x.tag === 'li');
  if (good) return res(null, { okChild: r === 2 && v === 'appendChild' });
  if (CYR.test(v)) return res(G.cyrJs);
  const lc = v.toLowerCase();
  const nofn = /is not a function/.test(et);
  if (r === 0) {
    if (/["'`().;\s]/.test(v)) return res(M.whole32);
    if (lc === 'createelement') return res(M.caseCreate);
    if (v === 'querySelector') return res(M.qsFound);
    if (FIND_CMDS.indexOf(v) >= 0) return res(M.findNotMake);
    if (v === 'createTextNode') return res(M.textNode);
    if (nofn) return res(M.noMethod32);
    return res(C.s5.other);
  }
  if (r === 1) {
    if (/[=["'`(;.\s]/.test(v)) return res(M.whole32b);
    if (lc === 'textcontent') return res(M.caseProp);
    if (v === 'value') return res(M.valueLi);
    if (['id', 'className', 'classList', 'title'].indexOf(v) >= 0) return res(M.attrNotText);
    if (!err && !tr.syn && got.length && got[got.length - 1].text === '') return res(M.emptyLi);
    return res(C.s5.other);
  }
  if (/[(). "'`;]/.test(v)) return res(M.whole32c);
  if (v === 'prepend') return res(M.top32);
  if (v === 'before') return res(M.before32);
  if (v === 'after') return res(M.after32);
  if (!err && !tr.syn && (!onPage(tr, P.ix.list) || texts(got).indexOf(O('madina', l)) < 0 || texts(got).indexOf(O('kodi', l)) < 0)) return res(M.lostItems);
  if ((lc === 'append' || lc === 'appendchild') && v !== 'append' && v !== 'appendChild') return res(M.caseAppend);
  if (v === 'push') return res(M.push32);
  if (v === 'textContent') return res(M.propCall32);
  if (/arguments required/.test(et)) return res(M.moreArgs32);
  if (nofn) return res(M.noMethod32c);
  return res(C.s5.other);
}
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.players;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [okR, setOkR] = useState(solved);
  const ty = useTagTyping({ max: 30 });
  const TR = c.rounds[r];
  const T = useRunTask([TR.hints[0], TR.hints[1], c.hint3]);
  const hm = useHelpMax(T.lad);
  const okCode = S5R[2].lines('append', lang);
  const [shown, setShown] = useState(solved ? okCode : null);
  const [tr, setTr] = useState(() => (solved ? runSer(okCode, P, []) : null));
  const [tbl, setTbl] = useState(null);
  const [runN, setRunN] = useState(0);
  const A = useDomAnim9(tr, r + ':' + runN, 300, 100, shown);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0 });
  const third = useRef(false), emp = useRef(0), usedChild = useRef(false);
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
      setR((x) => x + 1); setOkR(false); setShown(null); setTr(null); setTbl(null); ty.setVal(''); T.setMsg(null); T.lad.clear();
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
    if (res.m) { rs.current.misses += 1; setTbl(res.want ? { want: res.want } : null); missN(T, res.m, sayNow); return; }
    setTbl(null);
    if (T.lad.lv >= 3) third.current = true;
    if (res.okChild) usedChild.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0 };
    const ms = domMs2(res.tr, 300, 100);
    if (r < 2) { sfx('ok', true); tm.current = setTimeout(() => { sayNow(TR.right, 'smile'); setWaitNext(true); }, ms); return; }
    put({ done: true });
    const allMiss = stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0);
    const h = helpOf(hm, third.current, allMiss);
    log(T.logRec('s5', 'fill-create', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, usedChild: usedChild.current, solved: solvedOf(h) }, h)));
    sfx('win', true);
    tm.current = setTimeout(() => sayNow(joinL(joinL(TR.right, usedChild.current ? c.okChild : null), c.ok), 'cheer'), ms);
  };
  const S = S5R[r];
  const code = shown || S.lines('¤', lang);
  const gap = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 30, led, false);
  const AA = tr ? A : null;
  const gi = S.gi;
  const lines = codeLines(code, AA).map((x, i) => {
    if (okR || i !== gi) return x;
    return codeLine('l' + gi, kp(jsParts(S.pre), 'a').concat([<span key="gw" className="j10-gw">{gap}{kp(jsParts(S.post(lang)), 'b')}</span>]), { d: 0, cls: 'is-hl j1-line' + execCls(AA, gi + 1) });
  });
  const rows = tr && tbl && !okR ? [runRow(pick, tr, P, wl(tbl.want))] : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === 2) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j13-gap j27-s5 j28-s5 j29-s4 j32-s5 j27-r' + r + (tr ? '' : ' is-norun')} left={<>
          <span className="j1-dots">{[0, 1, 2].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {rows ? <PickTable rows={rows} /> : null}
          {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
        </>} right={<PageSide9 P={P} A={AA} />} />
        {!okR ? <KeyRow keys={[]} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 1} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}
function PickTable({ rows, cls, title }) {
  const pick = usePick();
  if (!rows || !rows.length) return null;
  return (
    <div className={'j29-tbl' + (cls ? ' ' + cls : '')}>
      <div className="j29-tcap">{pick(title || UI.pickTable)}</div>
      <RunTable rows={rows} col={UI.didWhat} cls="j13b-runs" />
    </div>
  );
}

// ── S6 · LEVEL-2 «Чат Коди»: три места × кусочек; потом видимая серия (3 нажатия) и скрытая (5), таблицы ──────────────────────────────────────────
const S6_EXP = ['tp', 'ch', 'pp'];
const S6_TOK = [{ id: 'tp', t: '"p"' }, { id: 'ch', t: 'chat' }, { id: 'pp', t: 'p' }, { id: 'ang', t: '"<p>"' }, { id: 'sch', t: '"chat"' }, { id: 'btn', t: 'btn' }, { id: 'doc', t: 'document' }];
const s6Code = (l, a, b, e) => [Q_CHAT, 'let btn = document.querySelector("#send");', 'function addMsg() {', '  let p = document.createElement(' + a + ');', '  p.textContent = "' + O('youHi', l) + '";', '  ' + b + '.append(' + e + ');', '}', 'btn.addEventListener("click", addMsg);'];
function s6Miss(k, id) {
  const M = C.s6.msgs;
  if (k === 0) return id === 'pp' ? M.boxNotTag : id === 'ang' ? M.angle : id === 'sch' ? M.tagChat : M.p1;
  if (k === 1) return id === 'doc' ? M.docAppend : id === 'pp' ? M.selfAppend : id === 'btn' ? M.btnAppend : id === 'sch' ? M.strAppend : M.p2;
  return id === 'ang' || id === 'sch' ? M.strChild : id === 'btn' ? M.btnMove : id === 'doc' ? M.docInside : M.p3;
}
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.chat;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [placed, setPlaced] = useState(solved ? S6_EXP.slice() : []);
  const k = placed.length;
  const [order] = useState(() => shuffled(S6_TOK.length));
  const [bad, setBad] = useState(null);
  const [ledK, setLedK] = useState(null);
  const [exK, setExK] = useState(null);
  const T = useRunTask([c.hints[0], c.hints[1], C.s5.hint3]);
  const hm = useHelpMax(T.lad);
  const posMiss = useRef([0, 0, 0]);
  const litUsed = useRef(false), third = useRef(false);
  const [phase, setPhase] = useState(solved ? 2 : 0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tokText = (id) => S6_TOK.find((x) => x.id === id).t;
  const code = useMemo(() => s6Code(lang, '"p"', 'chat', 'p'), [lang]);
  const trV = useMemo(() => runSer(code, P, PRESS(3)), [P, code]);
  const trH = useMemo(() => runSer(code, P, PRESS(5)), [P, code]);
  const A = useDomAnim9(phase === 1 ? trV : null, phase, 460, 120, code);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const wantN = (n) => Array.from({ length: n }, (x, i) => wl([O('kodiHi', lang)].concat(Array.from({ length: i + 1 }, () => O('youHi', lang)))));
  const tap = (id) => {
    if (!canTap || k >= 3) return;
    if (S6_EXP[k] !== id) {
      const j = posMiss.current[k]; posMiss.current[k] = j + 1;
      shake(setBad, id);
      const m = j === 0 ? s6Miss(k, id) : j === 1 ? c.hints[1] : j === 2 ? C.s5.hint3 : c.hintLit;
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
        log(T.logRec('s6', 'build-append', Object.assign({ correct: !litUsed.current && !third.current, firstTry: misses === 0, hints: askedAt, depth: hmAt.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, solved: solvedOf(h) }, h)));
        sfx('win', true); sayNow(c.ok, 'cheer');
      }, domMs2(trV, 460, 120) + 500);
    }
  };
  const done = k >= 3;
  let lines;
  if (done) lines = codeLines(code, phase === 1 ? A : null);
  else {
    const slot = (key, on) => <span key={key} className={'j7-slot j9-tokslot' + (on ? ' is-now' : '')} aria-hidden="true" />;
    const tokEl = (j) => (j < k ? <span key={'p' + j} className="j13b-tok">{kp(jsParts(tokText(placed[j])), 'p' + j)}</span> : slot('s' + j, j === k));
    lines = codeLines(code, null, () => ({ cls: ' j2-dim' }));
    lines[3] = codeLine('l3', kp(jsParts('  let p = document.createElement('), 'a').concat([tokEl(0)], kp(jsParts(');'), 'b')), { d: 1, cls: 'j1-line is-hl' });
    lines[5] = codeLine('l5', kp(jsParts('  '), 'a').concat([tokEl(1)], kp(jsParts('.append('), 'b'), [tokEl(2)], kp(jsParts(');'), 'c')), { d: 1, cls: 'j1-line is-hl' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const mk = (T2, want, hid) => clickRows(pick, T2, P, want, { hidden: hid });
  const rowsV = phase === 2 ? mk(trV, wantN(3), false) : null;
  const rowsH = phase === 2 ? mk(trH, wantN(5), true) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-build j13-s6 j27-s6 j29-s5 j32-s6' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')} left={<>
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
        </>} right={<PageSide9 P={P} A={phase === 1 ? A : null} live={phase === 2 ? LIVE_ON : null} />} />
      </Sheet>
    </StageB>
  );
}
