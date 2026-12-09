// =============================================================================
// УРОК 33 «Удаляем элементы: remove» — экраны H2, S1–S3 (решение docs/resheniya-js/urok-33: 03 > 02 разд. 5 > 4 > 3 > 01).
// Общее — j18b.helpers.jsx, движок — слои dom…dom10. S4–S5 — j18b.data2.jsx, S6, S7, E2 и реестр — j18b.data3.jsx.
// =============================================================================
const Q_LIST = 'let list = document.querySelector("#players");';
const Q_VALI = 'let vali = document.querySelector("#vali");';
const Q_BTN = 'let btn = document.querySelector("#out");';
const FN_OUT = ['function out() {', '  let items = document.querySelectorAll("li");', '  items[items.length - 1].remove();', '}'];
const C_OUT = [Q_BTN].concat(FN_OUT, ['btn.addEventListener("click", out);']);
const C_OUT_STALE = [Q_BTN, 'let items = document.querySelectorAll("li");', 'function out() {', '  items[items.length - 1].remove();', '}', 'btn.addEventListener("click", out);'];
const MiniOpt = ({ o }) => <MiniList o={o} />;

// ── H2 · HOOK «Куда делся список?»: угадай, что будет (любой ответ засчитывается), потом запуск ──────────────────────────────────────────────
function H2({ p }) {
  const c = C.h2;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.players;
  const [rec, put] = useRec('h2');
  const solved = !!(rec && rec.done);
  const [ch, setCh] = useState(solved ? rec.i : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'wonder' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const code = [Q_LIST, Q_VALI, 'list.remove(vali);'];
  const tr = useMemo(() => runSer(code, P, []), [P]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim10(ch != null ? tr : null, 0, 520, 200, code);
  const m = O('madina', lang), v = O('vali', lang), s = O('sardor', lang);
  const opts = [{ items: [m, s] }, { gone: true }, { err: true }, { items: [m, v, s] }];
  const RIGHT = 1;
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const tap = (i) => {
    if (!canTap || ch != null) return;
    sfx(i === RIGHT ? 'ok' : 'pop', true); setCh(i);
    log({ screenId: 'h2', type: 'hook-guess', correct: i === RIGHT, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i });
    sayNow(i === RIGHT ? c.right : c.wrong, i === RIGHT ? 'smile' : 'wonder');
    tm.current = setTimeout(() => { put({ done: true, i }); sayNow(c.say[1], 'wonder'); }, domMs2(tr, 520, 200) + 700);
  };
  const on = ch != null;
  const AA = on ? A : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} />
        <Scene cls={'j33-h2 j32-s3 j29-h2' + (on ? ' is-on' : ' is-norun')} left={<>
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

// ── S2, S3 · показы ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const S2_D = { phases: [
  { pg: 'players', code: () => [Q_LIST, Q_VALI, 'vali.remove();', 'list.append(vali);'], ms: 0.8,
    stops: [{ at: { ln: 3 }, say: [0], poses: ['explain'] }, { at: 'end', say: [1], poses: ['smile'] }] },
  { pg: 'players', code: () => ['let madina = document.querySelector("#madina");', Q_VALI, 'madina.classList.add("hidden");', 'vali.remove();'], ms: 0.8, fresh: [2, 3],
    stops: [{ at: 'start', say: [2], poses: ['smile'] }, { at: 'end', say: [3], poses: ['point'] }] }
] };
const S3_D = { phases: [
  { pg: 'out', code: () => C_OUT, ms: 0.8, spec: () => PRESS(2),
    stops: [{ at: { kind: 'press', nth: 1, e: 1 }, say: [0], poses: ['explain'] }, { at: { kind: 'press', nth: 2, e: 1 }, say: [1], poses: ['point'] }] },
  { pg: 'out', code: () => C_OUT_STALE, ms: 0.8, spec: () => PRESS(2), fresh: [1],
    stops: [{ at: { kind: 'press', nth: 2, e: 1 }, say: [2], poses: ['think'] }, { at: 'end', say: [3], poses: ['smile'] }] }
] };

// ── S1 · PREDICT «Что уйдёт?»: три раунда, мини-страницы и мини-консоли, R1 — разгадка, близнецы ──────────────────────────────────────────
const S1_MS = 520, S1_SCAN = 200;
function s1Rounds(l) {
  const m = O('madina', l), v = O('vali', l), s = O('sardor', l), lo = O('h4a', l);
  const err = { err: true };
  const gone = { gone: true };
  return [
    { page: 'players', code: [Q_VALI, 'vali.remove();'], a: 1,
      opts: [Object.assign({ k: 'allGone' }, gone), { items: [m, s] }, Object.assign({ k: 'error' }, err), { items: [m, v, s], k: 'none' }],
      twin: { page: 'players', code: ['let sardor = document.querySelector("#sardor");', 'sardor.remove();'], a: 0, opts: [{ items: [m, v] }, gone, { items: [m, v, s] }, err] } },
    { page: 'playersA', code: [Q_VALI, 'vali.classList.remove("active");'], a: 2,
      opts: [{ items: [m, { t: s, gold: false }], k: 'gone' }, Object.assign({ k: 'allGone2' }, gone), { items: [m, v, s] }, Object.assign({ k: 'error' }, err)],
      twin: { page: 'playersL', code: ['let lola = document.querySelector("#lola");', 'lola.classList.remove("hidden");'], a: 3, opts: [{ items: [m, { t: v, gold: true }, s] }, gone, err, { items: [m, { t: v, gold: true }, s, lo] }] } },
    { page: 'players', code: [Q_VALI, 'vali.remove();', 'console.log(vali.textContent);'], a: 3,
      opts: [{ logs: [{ t: 'null' }], k: 'null' }, Object.assign({ k: 'error', logs: [{ err: true }] }), { logs: [{ t: '' }], k: 'empty' }, { logs: [{ t: v }] }],
      twin: { page: 'players', code: ['let sardor = document.querySelector("#sardor");', 'sardor.remove();', 'console.log(sardor.id);'], a: 1, opts: [{ logs: [{ t: 'null' }] }, { logs: [{ t: 'sardor' }] }, { logs: [{ err: true }] }, { logs: [{ t: '' }] }] } }
  ];
}
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => s1Rounds(lang).map((R, i) => Object.assign({}, R, { why: c.rounds[i].why, no: c.rounds[i].no, ri: i, twin: Object.assign({}, R.twin, { why: c.rounds[i].twin.why, ri: i }) })), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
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
  const A = useDomAnim10(ans != null ? tr : null, r, S1_MS, S1_SCAN, code);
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
        log({ screenId: 's1', type: 'predict-remove', correct: twinMiss.current === 0 && hm.current < 3, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: soloN, riddleAnswer: riddleAns.current });
        sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
        return;
      }
      sayNow(speech, ok ? 'smile' : 'think');
      if (riddle) say(c.riddle, 'wonder');
      if (twinAfter) say(jssUi('twinNext'), 'explain');
      setWaitNext(true);
    }, domMs2(tr, S1_MS, S1_SCAN));
  };
  const done = ans != null && !A.fresh;
  const AA = ans != null ? A : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j28-s3 j29-s2 j29-cellrow j27-s3 j32-s3 j33-s1' + (ans != null ? ' is-ans' : ' is-norun')} left={<>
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
