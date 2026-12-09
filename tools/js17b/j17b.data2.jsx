// ── Урок 31 · экраны S4 (впиши) и S5 (сборка) ────────────────────────────────────────────────────────────────────────────────
const lev = (a, b) => {
  const m = a.length, n = b.length;
  const d = [];
  for (let i = 0; i <= m; i++) { d[i] = [i]; }
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
};
const noQ31 = (x) => x.replace(/(["'`])(?:(?!\1).)*\1/g, '');
const refCache31 = {};
function ref31(key, code, P, spec) {
  if (!refCache31[key]) refCache31[key] = runSer(code, P, spec);
  return refCache31[key];
}
const ok31 = (tr, ref, P) => !tr.syn && !errOf(tr) && subTable(tr, ref, P, (x) => x, { fld: true }).same;
const firstErr = (tr) => tr.items.find((x) => x.type === 'err' && !x.inf) || null;

// ── S4 · LEVEL-1 «Турнир проверяет анкету»: три раунда — свойство, условие, граница; проверка — две серии (видимая и скрытая) ──────────────
const S4_REF = ['length', 'nameInp.value === ""', '< 2'];
const S4_GI = [5, 5, 7];
const S4_PRE = ['  if (nameInp.value.', '  if (', '  } else if (nameInp.value.length '];
const S4_POST = [' < 2) {', ') {', ') {'];
const S4_KEYS = [[], ['"', '=', '.', '(', ')'], ['<', '>', '=', '"']];
function s4Code(r, v, l) {
  if (r === 0) return C_LT(l, 'nameInp.value.' + v + ' < 2');
  if (r === 1) return C_H2(l, v);
  return C_FULL(l, 'nameInp.value.length ' + v);
}
const S4_VIS = [
  (l) => [{ tap: true }, { type: O('oneA', l) }, { press: true }, { tap: true }, { type: O('li', l) }, { enter: true }],
  (l) => [{ tap: true }, { press: true }, { tap: true }, { type: O('ali', l) }, { enter: true }],
  (l) => [{ tap: true }, { press: true }, { tap: true }, { type: O('oneA', l) }, { press: true }, { tap: true }, { type: O('li', l) }, { enter: true }]
];
const S4_HID = [
  (l) => [{ tap: true }, { press: true }, { tap: true }, { type: O('madina', l) }, { enter: true }],
  (l) => [{ tap: true }, { type: O('madina', l) }, { press: true }, { tap: true }, { erase: O('madina', l).length }, { enter: true }],
  (l) => [{ tap: true }, { type: O('short2', l) }, { press: true }, { tap: true }, { type: O('oneA', l) }, { enter: true }]
];
function s4Check(r, v, P, l) {
  const R = C.s4.rounds[r], M = R.msgs, G = (k) => C.s7.msgs[k];
  if (!v) return { m: R.empty, empty: true };
  const code = s4Code(r, v, l);
  let VT = null, HT = null;
  const runV = () => VT || (VT = runSer(code, P, S4_VIS[r](l)));
  const runH = () => HT || (HT = runSer(code, P, S4_HID[r](l)));
  const res = (m, ran) => ({ m, code: ran ? code : null, tr: ran ? runV() : null });
  const refC = s4Code(r, S4_REF[r], l);
  const refV = ref31('s4v' + r + l, refC, P, S4_VIS[r](l));
  const refH = ref31('s4h' + r + l, refC, P, S4_HID[r](l));
  if (ok31(runV(), refV, P) && ok31(runH(), refH, P)) return res(null, true);
  const other = () => res(C.s4.other, true);
  if (CYR.test(v)) return res(G('cyrJs'));
  const t = runV();
  const sv = sendTexts(t, P);
  const nm = O('needName', l), t2 = O('tooShort', l);
  if (r === 0) {
    if (v[0] === '.') return res(M.dotTwice31);
    if (/^value/i.test(v)) return res(M.valueTwice);
    if (/[\s<>=;]/.test(v)) return res(M.wholeLen);
    if (t.syn) return other();
    const ee = firstErr(t);
    if (ee) return res(/is not a function/.test(ee.text) && lev(v.replace(/\(.*$/, '').toLowerCase(), 'length') <= 2 ? M.callLen : C.s4.other, true);
    const acc = isThanks(l, sv[0]);
    if (acc && v !== 'length' && lev(v.toLowerCase(), 'length') <= 2) return res(M.nearLen, true);
    if (acc) return res(M.undefLen, true);
    return other();
  }
  if (r === 1) {
    if (/^if\b|\{/.test(v)) return res(M.wholeIf);
    if (t.syn) return other();
    const ee = firstErr(t);
    if (ee) {
      if (/\bvalue is not defined/.test(ee.text)) return res(G('bareValue30'), true);
      if (/is not defined/.test(ee.text)) return res(M.noBox31, true);
      return other();
    }
    if (/(^|[^=!<>])=(?!=)/.test(noQ31(v))) return res(M.assign, true);
    if (/\bform\.value\b/.test(v)) return res(M.formCond, true);
    if (/^nameInp\s*(===|==|!==|!=|<|>)/.test(v)) return res(M.elCond, true);
    if (/^nameInp\.value\s*(===|==)\s*(["'`])\s+\2/.test(v)) return res(M.spaceStr, true);
    const e0 = sv[0], e1 = sv[1];
    if (isThanks(l, e0) && e1 === nm) return res(M.inverted, true);
    if (e0 === nm && e1 === nm) return res(M.nameCaught, true);
    if (isThanks(l, e0)) return res(M.emptyMissed, true);
    return other();
  }
  if (/length|nameInp|[){]/.test(v)) return res(M.wholeLen3);
  if (/=<|=>/.test(v)) return res(M.gtEq);
  if (/[<>!=]\s+=/.test(v)) return res(M.signGap);
  if (t.syn || firstErr(t)) return other();
  if (/^=(?!=)/.test(v)) return res(M.assign3, true);
  const sh = sendTexts(runH(), P);
  if (sh[0] === t2) return res(M.edge, true);
  if (isThanks(l, sv[1]) && sv[2] === t2) return res(M.dir, true);
  if (isThanks(l, sv[1])) return res(M.never, true);
  if (sv[2] === t2) return res(M.always, true);
  return other();
}
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.reg;
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [okR, setOkR] = useState(solved);
  const ty = useTagTyping({ max: 30 });
  const TR = c.rounds[r];
  const T = useRunTask([TR.hints[0], TR.hints[1], TR.hints[2]]);
  const hm = useHelpMax(T.lad);
  const okCode = s4Code(2, S4_REF[2], lang);
  const [shown, setShown] = useState(solved ? okCode : null);
  const [tr, setTr] = useState(() => (solved ? runSer(okCode, P, S4_VIS[2](lang)) : null));
  const [runN, setRunN] = useState(0);
  const A = useDomAnim8(tr, r + ':' + runN, 300, 100, shown);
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
    const res = s4Check(r, v, P, lang);
    if (res.empty) { T.setMsg(zwN(res.m, ++emp.current)); sayNow(res.m, 'think'); return; }
    rs.current.tries += 1;
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    if (res.m) { rs.current.misses += 1; missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0 };
    if (r < 2) { sfx('ok', true); tm.current = setTimeout(() => { sayNow(TR.right, 'smile'); setWaitNext(true); }, domMs2(res.tr, 300, 100)); return; }
    put({ done: true });
    const allMiss = stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0);
    const h = helpOf(hm, third.current, allMiss);
    log(T.logRec('s4', 'fill-check', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, solved: solvedOf(h) }, h)));
    sfx('win', true);
    tm.current = setTimeout(() => sayNow(joinL(TR.right, c.ok), 'cheer'), domMs2(res.tr, 300, 100));
  };
  const code = shown || s4Code(r, '¤', lang);
  const gap = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 30, led, false);
  const AA = tr ? A : null;
  const gi = S4_GI[r];
  const lines = codeLines(code, AA).map((x, i) => {
    if (okR || i !== gi) return x;
    return codeLine('l' + gi, kp(jsParts(S4_PRE[r]), 'a').concat([<span key="gw" className="j10-gw">{gap}{kp(jsParts(S4_POST[r]), 'b')}</span>]), { d: 1, cls: 'is-hl j1-line' + execCls(AA, gi + 1) });
  });
  const rows = tr ? stepRows(tr, ref31('s4v' + r + lang, s4Code(r, S4_REF[r], lang), P, S4_VIS[r](lang)), P, pick) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === 2) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j13-gap j27-s5 j28-s5 j29-s4 j30-s5 j31-s4 j27-r' + r + (tr ? '' : ' is-norun')} left={<>
          <span className="j1-dots">{[0, 1, 2].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} P={P} /> : null}
          {rows ? <PickTable rows={rows} /> : null}
          {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
        </>} right={<PageSide8 P={P} A={AA} live={okR ? LIVE_ON : null} />} />
        {!okR ? <KeyRow keys={S4_KEYS[r]} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 1} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S5 · LEVEL-2 «Чат с Коди»: три места × кусочек; потом видимая серия и скрытая серия, таблицы ─────────────────────────────────────
const S5_EXP = ['tv', 'tl', 'clr'];
const S5_TOK = [{ id: 'tv', t: 'textInp.value' }, { id: 'tl', t: 'textInp.value.length' }, { id: 'clr', t: 'textInp.value = ""' }, { id: 'tn', t: 'textInp.length' }, { id: 'cv', t: 'chat.value' }, { id: 'ti', t: 'textInp' }, { id: 'lc', t: 'last.textContent = ""' }, { id: 'tlc', t: 'textInp.value.length()' }];
const s5Code = (l, a, b, e) => ['let chat = document.querySelector("#chat");', 'let textInp = document.querySelector("#text");', 'let last = document.querySelector("#last");', 'function post(event) {', '  event.preventDefault();', '  if (' + a + ' === "") {', '    last.textContent = "' + O('emptyMsg', l) + '";', '  } else if (' + b + ' > 20) {', '    last.textContent = "' + O('longWarn', l) + '";', '  } else {', '    last.textContent = "' + O('lastPre', l) + '" + textInp.value;', '    ' + e + ';', '  }', '}', 'chat.addEventListener("submit", post);'];
function s5Miss(k, id) {
  const M = C.s5.msgs;
  if (k === 0) return id === 'tl' ? M.lenEmpty : id === 'cv' ? M.formPiece31 : id === 'ti' ? M.elPiece31 : M.p1;
  if (k === 1) return id === 'tv' ? M.textCmp : id === 'tn' ? M.elLen : id === 'tlc' ? M.callPiece : M.p2;
  return id === 'lc' ? M.clearMsg : (id === 'tv' || id === 'tl') ? M.noAssign : M.p3;
}
const S5_VIS = (l) => [{ tap: true }, { press: true }, { tap: true }, { type: O('longMsg', l) }, { press: true }, { tap: true }, { erase: O('longMsg', l).length }, { type: O('hi', l) }, { enter: true }];
const S5_HID = (l) => [{ tap: true }, { type: O('thanks', l) }, { enter: true }, { tap: true }, { type: O('longMsg2', l) }, { enter: true }];
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.chat;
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
  const code = useMemo(() => s5Code(lang, 'textInp.value', 'textInp.value.length', 'textInp.value = ""'), [lang]);
  const trV = useMemo(() => runSer(code, P, S5_VIS(lang)), [P, code, lang]);
  const trH = useMemo(() => runSer(code, P, S5_HID(lang)), [P, code, lang]);
  const A = useDomAnim8(phase === 1 ? trV : null, phase, 460, 120, code);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const tap = (id) => {
    if (!canTap || k >= 3) return;
    if (S5_EXP[k] !== id) {
      const j = posMiss.current[k]; posMiss.current[k] = j + 1;
      shake(setBad, id);
      const m = j === 0 ? s5Miss(k, id) : j === 1 ? c.hints[1] : j === 2 ? c.hints[2] : c.hintLit;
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
        log(T.logRec('s5', 'build-check', Object.assign({ correct: !litUsed.current && !third.current, firstTry: misses === 0, hints: askedAt, depth: hmAt.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, solved: solvedOf(h) }, h)));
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
    lines[5] = codeLine('l5', kp(jsParts('  if ('), 'a').concat([tokEl(0)], kp(jsParts(' === "") {'), 'b')), { d: 1, cls: 'j1-line is-hl' });
    lines[7] = codeLine('l7', kp(jsParts('  } else if ('), 'a').concat([tokEl(1)], kp(jsParts(' > 20) {'), 'b')), { d: 1, cls: 'j1-line is-hl' });
    lines[11] = codeLine('l11', kp(jsParts('    '), 'a').concat([tokEl(2)], [';']), { d: 2, cls: 'j1-line is-hl' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const rowsV = phase === 2 ? stepRows(trV, trV, P, pick) : null;
  const rowsH = phase === 2 ? stepRows(trH, trH, P, pick) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-build j13-s6 j27-s6 j29-s5 j30-s6 j31-s5' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')} left={<>
          {!done ? <Goal text={c.goal} /> : null}
          <KzCode key={done ? 'full' + phase : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {done && phase === 1 ? <Hisob code={code} tr={trV} A={A} P={P} /> : null}
          <HtmlSrc P={P} A={phase === 1 ? A : null} />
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
        </>} right={<PageSide8 P={P} A={phase === 1 ? A : null} live={phase === 2 ? LIVE_ON : null} />} />
      </Sheet>
    </StageB>
  );
}
