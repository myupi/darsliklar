// =============================================================================
// УРОК 42 «setInterval и обратный отсчёт» — экраны H2, S1, S2 (решение docs/resheniya-js/urok-42: 03 > 02 разд. 5 > 4 > 3 > 01).
// Общее — j27.helpers.jsx (TimerPane — полоса «Vaqt» и журнал «Taymerlar», callsOf), движок — слои dom…dom10 (таймеры — в ядре, виртуальное время). S3–S5 — j27.data2.jsx, S6, S7, E1 и реестр — j27.data3.jsx.
// =============================================================================
const MiniOpt = ({ o }) => {
  const pick = usePick();
  return o.r ? <span className="j42-rng" translate="no">{pick(o.r)}</span> : <MiniList o={o} />;
};
const logsOf = (...xs) => ({ logs: xs.map((t) => (t === 'ERR' ? { err: 'S' } : t === 'ERRR' ? { err: 'R' } : { t })) });
const rg = (u, r, e) => ({ r: L3(u, r, e) });
const withK = (key, o) => Object.assign({ k: key }, o);
const q41 = (x) => '"' + x + '"';

// ── H2 · «Остановится сам?»: угадай (любой ответ засчитывается), потом запуск с полосой времени (6 секунд, дальше — серая строка) ──────────────────────────
const TICK3 = ['let n = 3;', 'function tick() {', '  console.log(n);', '  n--;', '}', 'setInterval(tick, 1000);'];
const H2_MS = 240, H2_SCAN = 90;
function H2({ p }) {
  const c = C.h2;
  const log = useLog();
  const PM = useLessonPages();
  const P = PM.blank;
  const [rec, put] = useRec('h2');
  const solved = !!(rec && rec.done);
  const [ch, setCh] = useState(solved ? rec.i : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'wonder' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const code = TICK3;
  const tr = useMemo(() => runSer(code, P, [], 3), [P]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim10(ch != null ? tr : null, 0, H2_MS, H2_SCAN, code);
  const OL = [logsOf('3', '2', '1'), logsOf('3', '2', '1', '0', '-1', '-2'), logsOf('3'), logsOf('ERRR')];
  const RIGHT = 1;
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const tap = (i) => {
    if (!canTap || ch != null) return;
    sfx(i === RIGHT ? 'ok' : 'pop', true); setCh(i);
    log({ screenId: 'h2', type: 'hook-guess', correct: i === RIGHT, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i });
    sayNow(i === RIGHT ? c.right : c.wrong, i === RIGHT ? 'smile' : 'wonder');
    tm.current = setTimeout(() => { put({ done: true, i }); sayNow(c.say[1], 'wonder'); }, domMs2(tr, H2_MS, H2_SCAN) + 900);
  };
  const on = ch != null;
  const AA = on ? A : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} />
        <Scene cls={'j33-h2 j32-s3 j29-h2 j42-h2' + (on ? ' is-on' : ' is-norun')} left={<>
          <KzCode lines={codeLines(code, AA)} cls="kz-code-sm j1-js j1-num" />
          {on ? <Hisob code={code} tr={tr} A={A} /> : null}
          {on ? <TimerPane T={tr} k={A.k} /> : null}
          <div className={'j1-opts j7-opts j14b-opts j28-opts' + (on ? ' is-answered' : '')}>
            {OL.map((x, i) => (
              <button key={i} type="button" data-v={'o' + i} disabled={!canTap || on} onClick={() => tap(i)}
                className={'j1-opt j7-opt kz-a-drop' + (on && i === RIGHT ? ' is-ok' : '') + (ch === i && i !== RIGHT ? ' is-bad' : '')} translate="no">
                <MiniOpt o={x} />
              </button>
            ))}
          </div>
        </>} right={<PageSide10 P={P} A={AA} />} />
      </Sheet>
    </StageB>
  );
}

// ── S1 · показ: полоса времени. Три запуска: сам не останавливается (разгадка), номер и остановка, обратный отсчёт на странице ───────────────────────────
const tplSec = (l) => tplLit('secT', l, { n: '${sec}' });
const CNT_PAGE = (l) => ['let out = document.querySelector("#out");', 'let n = 5;', 'let id = setInterval(tick, 1000);', 'function tick() {', '  if (n < 0) {', '    clearInterval(id);', '    out.textContent = ' + q41(O('start', l)) + ';', '  } else {', '    out.textContent = n;', '    n--;', '  }', '}'];
const S1_CODES = [
  () => TICK3,
  () => ['let n = 3;', 'let id = setInterval(tick, 1000);', 'function tick() {', '  console.log(n);', '  n--;', '  if (n < 0) {', '    clearInterval(id);', '  }', '}'],
  (l) => CNT_PAGE(l)
];
const S1_D = { noHtml: false,
  phases: [0, 1, 2].map((r) => ({ pg: r === 2 ? 'outP' : 'blank', seed: 3, code: (l) => S1_CODES[r](l), ms: [0.16, 0.22, 0.14][r], tw: [0.35, 0.5, 0.3][r], stops: [{ at: 'end', say: [r], poses: [['wonder', 'point', 'explain'][r]] }] })) };

// ── S2 · PREDICT «Как сработает таймер?»: три раунда, близнецы; после ответа — запуск с полосой времени ─────────────────────────────────────────
const S2_MS = 260, S2_SCAN = 100;
function s2Rounds(l) {
  const tikI = (ms) => ['function tick() {', '  console.log("tik");', '}', 'setInterval(tick, ' + ms + ');'];
  const clr = (arg) => ['let n = 3;', 'let id = setInterval(tick, 1000);', 'function tick() {', '  console.log(n);', '  n--;', '  if (n === 0) {', '    clearInterval(' + arg + ');', '  }', '}'];
  const parI = (cmd) => ['function tick() {', '  console.log("tik");', '}', cmd + '(tick(), 1000);'];
  const R = (main, twin) => Object.assign({ page: 'blank', cap: 2000 }, main, { twin: Object.assign({ page: 'blank', cap: 2000 }, twin) });
  const no = rg("to'xtamaydi", 'не остановится', "it won't stop");
  const R2 = (arg, a) => ({ code: clr(arg), a: a, cap: 6000 });
  return [
    R({ code: tikI(500), a: 1, opts: [withK('two', rg('2 marta', '2 раза', '2 times')), rg('4 marta', '4 раза', '4 times'), withK('one', rg('1 marta', '1 раз', 'once')), withK('inf', rg('cheksiz', 'бесконечно', 'endlessly'))] },
      { code: tikI(1000), a: 0, opts: [rg('2 marta', '2 раза', '2 times'), rg('4 marta', '4 раза', '4 times'), rg('1 marta', '1 раз', 'once'), rg('cheksiz', 'бесконечно', 'endlessly')] }),
    R(Object.assign(R2('tick', 2), { opts: [withK('stops', rg("to'xtaydi", 'остановится', 'it stops')), withK('err', rg('qizil xabar chiqadi', 'будет красное', 'a red message')), no, withK('later', rg("bir soniyadan keyin to'xtaydi", 'остановится через секунду', 'it stops after a second'))] }),
      Object.assign(R2('"id"', 1), { opts: [rg("to'xtaydi", 'остановится', 'it stops'), no, rg('qizil xabar chiqadi', 'будет красное', 'a red message'), rg("bir soniyadan keyin to'xtaydi", 'остановится через секунду', 'it stops after a second')] })),
    R({ code: parI('setInterval'), a: 0, cap: 6000, opts: [rg("bir marta darrov, keyin hech narsa", 'один раз сразу, потом ничего', 'once at once, then nothing'), withK('every', rg('har soniyada', 'каждую секунду', 'every second')), withK('err', rg('qizil xabar', 'красное', 'a red message')), withK('none', rg('hech narsa', 'ничего', 'nothing'))] },
      { code: parI('setTimeout'), a: 1, cap: 6000, opts: [rg('har soniyada', 'каждую секунду', 'every second'), rg("bir marta darrov, keyin hech narsa", 'один раз сразу, потом ничего', 'once at once, then nothing'), rg('qizil xabar', 'красное', 'a red message'), rg('hech narsa', 'ничего', 'nothing')] })
  ];
}
function S2({ p }) {
  const pick = usePick();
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
  const misses = useRef(0), taps = useRef(0), twins = useRef(0), twinMiss = useRef(0), missR = useRef({});
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tr = useMemo(() => runSer(code, P, [], 3, R.cap), [P, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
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
        log({ screenId: 's2', type: 'predict-interval', correct: twinMiss.current === 0 && hm.current < 3, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: soloN });
        sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
        return;
      }
      sayNow(speech, ok ? 'smile' : 'think');
      if (twinAfter) say(jssUi('twinNext'), 'explain');
      setWaitNext(true);
    }, domMs2(tr, S2_MS, S2_SCAN));
  };
  const done = ans != null && !A.fresh;
  const AA = ans != null ? A : null;
  const ask = RT.ask || c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j28-s3 j29-s2 j29-cellrow j27-s3 j32-s3 j33-s1 j42-s2' + (ans != null ? ' is-ans' : ' is-norun')} left={<>
          <Dots RS={RS} r={r} done={ans != null} />
          <KzCode key={r} lines={codeLines(code, AA)} cls="kz-code-sm j1-js j1-num" />
          {AA ? <Hisob code={code} tr={tr} A={A} /> : null}
          {AA ? <TimerPane T={tr} k={A.k} /> : null}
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
