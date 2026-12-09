// =============================================================================
// УРОК 32 «Создаём элементы: createElement и append» — экраны S1–S4 (решение docs/resheniya-js/urok-32: 03 > 02 разд. 5 > 4 > 3 > 01).
// Общее — j18.helpers.jsx, движок — слои dom…dom9. Экраны S5–S6 — j18.data2.jsx, S7–S8, E1 и реестр — j18.data3.jsx.
// =============================================================================
const Q_FORM = 'let form = document.querySelector("#reg");';
const Q_NAME = 'let nameInp = document.querySelector("#name");';
const Q_LIST = 'let list = document.querySelector("#players");';
const Q_CHAT = 'let chat = document.querySelector("#chat");';
const namesL = (l) => 'let names = ["' + O('ali', l) + '", "' + O('vali', l) + '", "' + O('sardor', l) + '"];';
const mkLi = (l, nm) => ['let li = document.createElement("li");', 'li.textContent = "' + O(nm || 'ali', l) + '";'];

// ── S1 · HOOK «Новый игрок не появился»: ученик сам отправляет анкету → код Коди влетает в функцию → запуск → отправка → тишина ────────────────
const S1_C0 = [Q_FORM, Q_NAME, Q_LIST, 'function send(event) {', '  event.preventDefault();', '}', 'form.addEventListener("submit", send);'];
const S1_C1 = [Q_FORM, Q_NAME, Q_LIST, 'function send(event) {', '  event.preventDefault();', '  let li = document.createElement("li");', '  li.textContent = nameInp.value;', '}', 'form.addEventListener("submit", send);'];
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.turnir;
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [stage, setStage] = useState(solved ? 3 : 0);   // 0 — отправляет без кода Коди, 1 — код и запуск, 2 — отправляет с кодом, 3 — готово
  const [play, setPlay] = useState(null);
  const [last, setLast] = useState(() => runSer(solved ? S1_C1 : S1_C0, P, []));
  const [runN, setRunN] = useState(0);
  const [blurK, setBlurK] = useState(0);
  const sends = useRef(0), typed = useRef(''), viaEnter = useRef(false);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.riddle : c.say[0], pose: solved ? 'wonder' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || stage === 3, spoken);
  const code = stage >= 1 ? S1_C1 : S1_C0;
  const An = useDomAnim9(play ? play.tr : null, 'p' + runN, 520, 180, play ? play.code : code);
  useEffect(() => {
    if (!play || An.fresh) return;
    const kind = play.kind;
    setLast(play.tr); setPlay(null);
    if (kind === 0) { setStage(1); sayNow(c.say[1], 'explain'); say(c.say[2], 'smile'); } else if (kind === 1) { setStage(2); } else {
      put({ done: true }); setBlurK((x) => x + 1); setStage(3);
      log({ screenId: 's1', type: 'hook-send32', correct: true, firstTry: true, attempts: sends.current, hints: 0, depth: 0, sends: sends.current });
      sayNow(c.riddle, 'wonder');
    }
  }, [play, An.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const startPlay = (kind, tr, cd) => { setRunN((x) => x + 1); setBlurK((x) => x + 1); setPlay({ tr, kind, code: cd }); };
  const onLive = (e) => {
    if (e.k === 'ch') typed.current += e.ch; else if (e.k === 'er') typed.current = typed.current.slice(0, -1);
    else if (e.k === 'enter') viaEnter.current = true;
    else if (e.k === 'send') {
      if (!canTap || play || (stage !== 0 && stage !== 2)) return;
      sends.current += 1;
      const spec = viaEnter.current ? [{ tap: true }, { type: typed.current }, { enter: true }] : [{ tap: true }, { type: typed.current }, { press: true }];
      viaEnter.current = false; typed.current = '';
      const cd = stage === 0 ? S1_C0 : S1_C1;
      startPlay(stage === 0 ? 0 : 2, runSer(cd, P, spec), cd);
    }
  };
  const run = () => {
    if (!canTap || stage !== 1 || play) return;
    typed.current = '';
    startPlay(1, runSer(S1_C1, P, []), S1_C1);
  };
  const A = play ? An : domView9(last, last.n, -1, code);
  const ask = stage === 0 ? c.ask[0] : stage === 1 ? c.ask[1] : stage === 2 ? c.ask[2] : c.askDone;
  const liveOn = !play && (stage === 0 || stage === 2);
  const cd = play ? play.code : code;
  const lines = codeLines(cd, play && play.kind > 0 ? An : stage >= 2 ? A : null, (i) => ({ cls: (stage === 1 && !play ? ' j2-dim' : '') + (stage >= 1 && (i === 5 || i === 6) && !play ? ' is-new' : '') }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} />
        <Scene cls="j27-hook j32-s1" left={<>
          <KzCode lines={lines} cls="kz-code-sm j1-js j1-num" />
          {(play && play.kind > 0) || stage >= 2 ? <Hisob code={cd} tr={play ? play.tr : last} A={A} /> : null}
        </>} right={<PageSide9 P={P} A={A} live={{ on: liveOn ? onLive : null, reset: runN, blur: blurK }} />} />
        {stage === 1 && !play ? <RunBar onRun={run} ready canTap={canTap} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S2, S4 · показы ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const S2_D = { vars: { n: OUT.ali }, phases: [
  { pg: 'players', code: (l) => [Q_LIST].concat(mkLi(l), ['list.append(li);']), ms: 0.8,
    stops: [{ at: { ln: 2 }, say: [0], poses: ['explain'] }, { at: { ln: 3 }, say: [1], poses: ['point'] }, { at: 'end', say: [2], poses: ['smile'] }] },
  { pg: 'players', code: (l) => ['let title = document.querySelector("h1");', 'let year = document.createElement("span");', 'year.textContent = "' + O('year', l) + '";', 'title.append(year);'], ms: 0.8, fresh: [1, 2, 3],
    stops: [{ at: 'end', say: [3], poses: ['point'] }] }
] };
const S4_D = { vars: { a: OUT.ali, b: OUT.vali }, phases: [
  { pg: 'players', code: (l) => [Q_LIST, namesL(l), 'for (let i = 0; i < names.length; i++) {', '  let li = document.createElement("li");', '  li.textContent = names[i];', '  list.append(li);', '}'], ms: 0.55,
    stops: [{ at: { ln: 6, nth: 1 }, say: [0], poses: ['explain'] }, { at: 'end', say: [1], poses: ['smile'] }] },
  { pg: 'players', code: (l) => [Q_LIST, namesL(l), 'let li = document.createElement("li");', 'for (let i = 0; i < names.length; i++) {', '  li.textContent = names[i];', '  list.append(li);', '}'], ms: 0.55, fresh: [2],
    stops: [{ at: { ln: 6, nth: 2 }, say: [2], poses: ['point'] }, { at: 'end', say: [3], poses: ['explain'] }] }
] };

// ── S3 · PREDICT «Что будет на странице?»: три раунда, мини-страницы, R1 — разгадка, близнецы на странице чата ──────────────────────────────
const S3_MS = 520, S3_SCAN = 200;
function s3Rounds(l) {
  const m = O('madina', l), k = O('kodi', l), a = O('ali', l), hi = O('kodiHi', l), me = O('p1', l);
  const err = { err: true };
  const chatP = [Q_CHAT, 'let p = document.createElement("p");', 'p.textContent = "' + me + '";'];
  return [
    { page: 'players', code: [Q_LIST].concat(mkLi(l)), a: 1,
      opts: [{ items: [m, k, a], k: 'atEnd' }, { items: [m, k] }, { items: [a, m, k], k: 'atTop' }, Object.assign({ k: 'error' }, err)],
      twin: { page: 'chat', code: chatP.concat(['p.classList.add("active");']), a: 0, opts: [{ items: [hi] }, { items: [hi, { t: me, gold: true }] }, { items: [{ t: me }, hi] }, err] } },
    { page: 'players', code: [Q_LIST].concat(mkLi(l), ['list.append(li);']), a: 3,
      opts: [{ items: [m, a], k: 'replace' }, { items: [a, m, k], k: 'atTop' }, { items: [m, k], after: { t: a, noDot: true }, k: 'outside' }, { items: [m, k, a] }],
      twin: { page: 'chat', code: chatP.concat(['chat.append(p);']), a: 2, opts: [{ items: [me, hi] }, { items: [me] }, { items: [hi, me] }, { items: [hi], after: { t: me, noDot: true } }] } },
    { page: 'players', code: [Q_LIST, 'let li = document.createElement("li");', 'list.append(li);', 'li.textContent = "' + a + '";'], a: 2,
      opts: [{ items: [m, k], k: 'none' }, err, { items: [m, k, a] }, { items: [m, k, ''], k: 'emptyLi' }].map((x, i) => (i === 1 ? Object.assign({ k: 'error' }, x) : x)),
      twin: { page: 'chat', code: chatP.concat(['chat.append(p);', 'p.classList.add("active");']), a: 1, opts: [{ items: [hi, me] }, { items: [hi, { t: me, gold: true }] }, { items: [{ t: me, gold: true }, hi] }, err] } }
  ];
}
const MiniOpt = ({ o }) => <MiniList o={o} />;
function S3({ p }) {
  const c = C.s3;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => s3Rounds(lang).map((R, i) => Object.assign({}, R, { why: c.rounds[i].why, no: c.rounds[i].no, ri: i, twin: Object.assign({}, R.twin, { why: c.rounds[i].twin.why, ri: i }) })), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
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
  const A = useDomAnim9(ans != null ? tr : null, r, S3_MS, S3_SCAN, code);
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
        log({ screenId: 's3', type: 'predict-create', correct: twinMiss.current === 0 && hm.current < 3, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: soloN, riddleAnswer: riddleAns.current });
        sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
        return;
      }
      sayNow(speech, ok ? 'smile' : 'think');
      if (riddle) say(c.riddle, 'wonder');
      if (twinAfter) say(jssUi('twinNext'), 'explain');
      setWaitNext(true);
    }, domMs2(tr, S3_MS, S3_SCAN));
  };
  const done = ans != null && !A.fresh;
  const AA = ans != null ? A : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j28-s3 j29-s2 j29-cellrow j27-s3 j32-s3' + (ans != null ? ' is-ans' : ' is-norun')} left={<>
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
        </>} right={<PageSide9 P={P} A={AA} />} />
      </Sheet>
    </StageB>
  );
}
