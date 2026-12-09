// =============================================================================
// УРОК 34 «С каждым элементом: forEach» — экраны H2, S1–S3 (решение docs/resheniya-js/urok-34: 03 > 02 разд. 5 > 4 > 3 > 01).
// Общее — j19.helpers.jsx, движок — слои dom…dom10. S4–S5 — j19.data2.jsx, S6, S7, E2 и реестр — j19.data3.jsx.
// =============================================================================
const MiniOpt = ({ o }) => <MiniList o={o} />;
const logsOf = (...xs) => ({ logs: xs.map((t) => (t === 'ERR' ? { err: true } : { t })) });

// ── H2 · HOOK «Что выведет консоль?»: угадай (любой ответ засчитывается), потом запуск ───────────────────────────────────────────────────
function H2({ p }) {
  const c = C.h2;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.players0;
  const [rec, put] = useRec('h2');
  const solved = !!(rec && rec.done);
  const [ch, setCh] = useState(solved ? rec.i : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'wonder' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const code = useMemo(() => C_SHOW(lang), [lang]);
  const tr = useMemo(() => runSer(code, P, []), [P, code]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim10(ch != null ? tr : null, 0, 420, 160, code);
  const m = O('madina', lang), v = O('vali', lang), s = O('sardor', lang);
  const opts = [logsOf("(3) ['" + m + "', '" + v + "', '" + s + "']"), logsOf(m, v, s), logsOf(m), logsOf('ERR')];
  const RIGHT = 1;
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const tap = (i) => {
    if (!canTap || ch != null) return;
    sfx(i === RIGHT ? 'ok' : 'pop', true); setCh(i);
    log({ screenId: 'h2', type: 'hook-guess', correct: i === RIGHT, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i });
    sayNow(i === RIGHT ? c.right : c.wrong, i === RIGHT ? 'smile' : 'wonder');
    tm.current = setTimeout(() => { put({ done: true, i }); sayNow(c.say[1], 'wonder'); }, domMs2(tr, 420, 160) + 700);
  };
  const on = ch != null;
  const AA = on ? A : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} />
        <Scene cls={'j33-h2 j32-s3 j29-h2 j19-h2' + (on ? ' is-on' : ' is-norun')} left={<>
          <KzCode lines={codeLines(code, AA)} cls="kz-code-sm j1-js j1-num" />
          {on ? <Hisob code={code} tr={tr} A={A} /> : null}
          <div className={'j1-opts j7-opts j14b-opts j28-opts' + (on ? ' is-answered' : '')}>
            {opts.map((o, i) => (
              <button key={i} type="button" data-v={'o' + i} disabled={!canTap || on} onClick={() => tap(i)}
                className={'j1-opt j7-opt kz-a-drop' + (on && i === RIGHT ? ' is-ok' : '') + (ch === i && i !== RIGHT ? ' is-bad' : '')} translate="no">
                <MiniOpt o={o} />
              </button>
            ))}
          </div>
        </>} right={<PageSide10 P={P} A={AA} />} />
      </Sheet>
    </StageB>
  );
}

// ── S1, S3 · показы ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const S1_D = { phases: [
  { pg: 'players0', code: C_FOR, ms: 0.6, stops: [{ at: 'end', say: [0], poses: ['explain'] }] },
  { pg: 'players0', code: (l) => C_SHOW(l), ms: 0.7, stops: [{ at: { ln: 3 }, say: [1], poses: ['explain'] }, { at: 'end', say: [2], poses: ['smile'] }] },
  { pg: 'players0', code: C_ADD, ms: 0.25, fresh: [1, 2, 3, 4, 5, 6, 7], stops: [{ at: 'end', say: [3], poses: ['smile'] }] }
] };
const S3_D = { phases: [
  { pg: 'mark3', code: () => C_MARK('item'), ms: 0.6, spec: () => PRESS(1),
    stops: [{ at: { kind: 'press', nth: 1 }, say: [0], poses: ['explain'] }, { at: { ln: 6, nth: 1 }, say: [1], poses: ['point'] }] },
  { pg: 'mark3', code: () => C_MARK('x'), ms: 0.25, spec: () => PRESS(1), fresh: [1, 2],
    stops: [{ at: 'end', say: [2], poses: ['smile'] }] }
] };

// ── S2 · PREDICT «Что выйдет?»: три раунда, мини-страницы и мини-консоли, R1 — разгадка, близнецы ──────────────────────────────────────────
const S2_MS = 520, S2_SCAN = 200;
function s2Rounds(l) {
  const k = O('kodiHi', l), a = O('aliHow', l), sp1 = O('spam1', l), sp2 = O('spam2', l);
  const m = O('madina', l), v = O('vali', l), s = O('sardor', l), hi = O('hi', l);
  const CH = 'chatTitle';
  const chat = (items, ex) => Object.assign({ title: CH, items }, ex || {});
  const err = { err: true };
  const head = 'let names = ' + NAMES(l) + ';';
  const showFn = ['function show() {', '  console.log("' + hi + '!");', '}'];
  const showX = ['function show(x) {', '  console.log("' + hi + ', " + x + "!");', '}'];
  const hiS = hi + '!';
  return [
    { page: 'cChat', code: C_CHAT(), a: 1,
      opts: [Object.assign({ k: 'kodi' }, err), chat([k, a]), chat([k, a, sp2], { k: 'firstOnly' }), chat([k, sp1, a, sp2], { k: 'nothing' })],
      twin: { page: 'cChat', code: ['let spam = document.querySelector(".spam");', 'function hide(msg) {', '  msg.remove();', '}', 'spam.forEach(hide);'], a: 3, opts: [chat([k, a]), chat([k, a, sp2]), chat([k, sp1, a, sp2]), err] } },
    { page: 'players0', code: C_SHOW(l, 'show()'), a: 1,
      opts: [Object.assign({ k: 'parens' }, logsOf(m, v, s)), logsOf('undefined', 'ERR'), Object.assign({ k: 'redOnly' }, logsOf('ERR')), Object.assign({ k: 'silent' }, logsOf(''))],
      twin: { page: 'players0', code: C_SHOW(l, '"show"'), a: 2, opts: [logsOf(m, v, s), logsOf('undefined', 'ERR'), logsOf('ERR'), logsOf('')] } },
    { page: 'players0', code: [head].concat(showFn, ['names.forEach(show);']), a: 1,
      opts: [Object.assign({ k: 'once' }, logsOf(hiS)), logsOf(hiS, hiS, hiS), Object.assign({ k: 'noParamErr' }, logsOf('ERR')), Object.assign({ k: 'silent3' }, logsOf(''))],
      twin: { page: 'players0', code: [head].concat(showX, ['names.forEach(show);']), a: 2, opts: [logsOf(hi + ', x!', hi + ', x!', hi + ', x!'), logsOf(hi + ', undefined!', hi + ', undefined!', hi + ', undefined!'), logsOf(hi + ', ' + m + '!', hi + ', ' + v + '!', hi + ', ' + s + '!'), logsOf('ERR')] } }
  ];
}
function S2({ p }) {
  const c = C.s2;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => s2Rounds(lang).map((R, i) => Object.assign({}, R, { why: c.rounds[i].why, no: c.rounds[i].no, ri: i, twin: Object.assign({}, R.twin, { why: c.rounds[i].twin.why, ri: i }) })), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const tw = useTwinQueue(base);
  const RS = tw.q;
  const [r, setR] = useState(solved ? base.length - 1 : 0);
  const R = RS[r];
  const code = R.code;
  const P = PM[R.page];
  const [ans, setAns] = useState(solved ? R.a : null);
  const [msg, setMsg] = useState(null);
  const misses = useRef(0), taps = useRef(0), twins = useRef(0), twinMiss = useRef(0), missR = useRef({}), riddleAns = useRef(null);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tr = useMemo(() => runSer(code, P, []), [P, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim10(ans != null ? tr : null, r, S2_MS, S2_SCAN, code);
  const [waitNext, setWaitNext] = useState(false);
  const tm = useRef(null), tmSay = useRef(null);
  useEffect(() => () => { clearTimeout(tm.current); clearTimeout(tmSay.current); }, []);
  useEffect(() => {
    if (!waitNext || !spoken || (ans != null && A.fresh)) return;
    setWaitNext(false);
    tm.current = setTimeout(() => { setR((x) => x + 1); setAns(null); }, reduceMotion() ? 200 : 900);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const RT = c.rounds[R.ri];
  const hints = [RT.hints[0], RT.hints[1], c.hint3];
  const tap = (i) => {
    if (!canTap || solved || ans != null || waitNext) return;
    const ok = i === R.a;
    taps.current += 1;
    setAns(i);
    const riddle = R.ri === 0 && !R.isTwin;
    if (riddle) riddleAns.current = ok ? 'right' : R.opts[i].k;
    let m;
    if (ok) { sfx('ok', true); setMsg(null); m = R.why || null; } else {
      misses.current += 1; sfx('soft', true);
      missR.current[r] = true; if (R.isTwin) twinMiss.current += 1;
      if (misses.current >= 2) lad.bump();
      const no = R.no && R.no[R.opts[i].k];
      m = R.isTwin ? joinL(c.twinNo, R.why) : (R.why ? joinL(no || c.twinNo, R.why) : (no || c.twinNo));
      if (!R.isTwin && tw.add(r)) twins.current += 1;
    }
    const lastR = (ok || R.isTwin) && r === RS.length - 1;
    const praise = RT.right;
    const speech = ok ? (m ? joinL(praise, m) : praise) : m;
    const twinAfter = !ok && !R.isTwin && !lastR;
    clearTimeout(tmSay.current);
    tmSay.current = setTimeout(() => {
      if (!ok) setMsg(zwN(m, misses.current));
      if (lastR) {
        put({ done: true });
        const soloN = RS.filter((x, kk) => !x.isTwin && !missR.current[kk]).length;
        const h = { selfSolved: hm.current < 3 && misses.current === 0, helped: hm.current > 0 || misses.current > 0 };
        log({ screenId: 's2', type: 'predict-foreach', correct: twinMiss.current === 0 && hm.current < 3, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: soloN, riddleAnswer: riddleAns.current });
        sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
        return;
      }
      sayNow(speech, ok ? 'smile' : 'think');
      if (riddle) say(c.riddle, 'wonder');
      if (twinAfter) say(jssUi('twinNext'), 'explain');
      setWaitNext(true);
    }, domMs2(tr, S2_MS, S2_SCAN));
  };
  const done = ans != null && !A.fresh;
  const AA = ans != null ? A : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j28-s3 j29-s2 j29-cellrow j27-s3 j32-s3 j33-s1 j19-s2' + (ans != null ? ' is-ans' : ' is-norun')} left={<>
          <Dots RS={RS} r={r} done={ans != null} />
          <KzCode key={r} lines={codeLines(code, AA)} cls="kz-code-sm j1-js j1-num" />
          {AA ? <Hisob code={code} tr={tr} A={A} /> : null}
          <div className={'j1-opts j7-opts j14b-opts j28-opts' + (ans != null ? ' is-answered' : '')}>
            {R.opts.map((o, i) => (
              <button key={r + ':' + i} type="button" data-v={'o' + i} disabled={!canTap || ans != null || solved}
                onClick={() => tap(i)}
                className={'j1-opt j7-opt kz-a-drop' + (done && i === R.a ? ' is-ok' : '') + (done && ans === i && i !== R.a ? ' is-bad' : '') + (!done && ans === i ? ' is-chosen' : '')} translate="no">
                <MiniOpt o={o} />
              </button>
            ))}
          </div>
        </>} right={<PageSide10 P={P} A={AA} />} />
      </Sheet>
    </StageB>
  );
}
