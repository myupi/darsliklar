// =============================================================================
// УРОК 43 «Финальный проект» — экраны H1 (игра играет сама → код рассыпался → загадка), станции S2–S8 (общий компонент Station), S9 (играем).
// Решение: docs/resheniya-js/urok-43 (03 > 02 разд. 5 > 4 > 3 > 01). Помощники — j28.helpers.jsx (код игры по станциям, прогон, GameBoard, StMap). S10–S12 — j28.data2.
// =============================================================================
const quotedStr = (v) => /^\s*(["'`])[\s\S]*\1\s*$/.test(v);
const gameIx = (P, id) => P.byId(id);
const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const ND = () => C.s8.msgs.notDef;
const erIs = (T, re) => { const e = errOf(T); return !!e && re.test(e.text); };

// ── Проверки станций: (v, ctx) → { m: причина | null, run, note }. Успех всегда первым, дальше причины по порядку решения 03. ─────────────────────────────
const CHECKS = {
  2: (v, X) => {
    const r = X.r, id = r === 0 ? 'score' : 'time', want = r === 0 ? '0' : '10', M = C.s2.msgs;
    const run = runGame(X.P, X.l, 2, { [id]: v });
    const ex = { run: run };
    if (/^(let|const|var)\b/.test(v)) return Object.assign({ m: M.dupDecl }, ex);
    if (quotedStr(v) && /^\s*(["'`])\s*\d+\s*\1\s*$/.test(v)) return Object.assign({ m: M.quotedNum }, ex);
    if (run.T.syn) return Object.assign({ m: C.syntaxC }, ex);
    const bx = memVal(run.T, id);
    if (bx && typeof bx.val === 'number' && bx.val === Number(want)) return Object.assign({ m: null }, ex);
    if (erIs(run.T, /is not defined/)) return Object.assign({ m: ND() }, ex);
    return Object.assign({ m: r === 0 ? M.wrong0 : M.wrong10 }, ex);
  },
  3: (v, X) => {
    const M = C.s3.msgs;
    const run = runGame(X.P, X.l, 3, { n: v });
    const ex = { run: run };
    const T = run.T;
    if (T.syn) return Object.assign({ m: C.syntaxC }, ex);
    const inf = (T.items || []).some((x) => x.inf);
    const er = errOf(T);
    if (!er && !inf && T.made9 === 9) return Object.assign({ m: null }, ex);
    if (inf) return Object.assign({ m: M.forever }, ex);
    if (er && /is not defined/.test(er.text)) return Object.assign({ m: ND() }, ex);
    if (er) return Object.assign({ m: C.otherC }, ex);
    return Object.assign({ m: fillL(M.cells, { n: T.made9 || 0 }) }, ex);
  },
  4: (v, X) => {
    const M = C.s4.msgs;
    const run = runGame(X.P, X.l, 4, { rand: v });
    const ex = { run: run };
    const T = run.T;
    if (T.syn) return Object.assign({ m: C.syntaxC }, ex);
    const s9 = sampleCell(v, 9, 90);
    if (s9.syn) return Object.assign({ m: C.syntaxC }, ex);
    if (s9.err) {
      if (/is not defined/.test(s9.err)) return Object.assign({ m: /math/i.test(v) && !/Math\./.test(v) ? M.caseF : ND() }, ex);
      if (/is not a function/.test(s9.err) && /Math\.[A-Z]/.test(v)) return Object.assign({ m: M.caseF }, ex);
      return Object.assign({ m: C.otherC }, ex);
    }
    const vals = s9.vals || [];
    const und = vals.filter((x) => x === 'undefined').length;
    const num = vals.length && vals.every((x) => /^\d+$/.test(x));
    if (und) {
      if (/\+\s*1\b|length\s*\+/.test(v)) return Object.assign({ m: M.plus1 }, ex);
      if (/-\s*1\b/.test(v)) return Object.assign({ m: M.minus1 }, ex);
      if (!/floor|trunc/.test(v)) return Object.assign({ m: M.noFloor40 }, ex);
      if (/\*\s*\d+\b/.test(v) && !/length/.test(v)) return Object.assign({ m: M.byHand40 }, ex);
      return Object.assign({ m: C.otherC }, ex);
    }
    if (num) return Object.assign({ m: M.idxOnly }, ex);
    const names = Array.from({ length: 9 }, (_, i) => 'c' + i);
    if (vals.some((x) => names.indexOf(x) < 0)) return Object.assign({ m: C.otherC }, ex);
    if (names.filter((x) => vals.indexOf(x) < 0).length) return Object.assign({ m: M.few }, ex);
    const s16 = sampleCell(v, 16, 90);
    if (!(s16.vals || []).some((x) => /^c(9|1\d)$/.test(x))) return Object.assign({ m: M.byHand40 }, ex);
    if (errOf(T)) return Object.assign({ m: C.otherC }, ex);
    return Object.assign({ m: null }, ex);
  },
  5: (v, X) => {
    const M = C.s5.msgs;
    const run = runGame(X.P, X.l, 5, { clr: v });
    const ex = { run: run };
    const T = run.T;
    if (T.syn) return Object.assign({ m: C.syntaxC }, ex);
    const er = errOf(T);
    const st = dom4At(T, T.n);
    const coins = Object.keys(st).filter((k) => dom4Toks(st[k].c || '').indexOf('coin') >= 0).length;
    if (!er && coins === 1) return Object.assign({ m: null }, ex);
    if (/^\s*[\w$]+\s*\(/.test(v)) return Object.assign({ m: M.parens }, ex);
    if (quotedStr(v)) return Object.assign({ m: M.quotedFn }, ex);
    if (er && /is not defined/.test(er.text)) return Object.assign({ m: M.notDef }, ex);
    if (er) return Object.assign({ m: C.otherC }, ex);
    if (coins > 1) return Object.assign({ m: M.twoCoins }, ex);
    return Object.assign({ m: C.otherC }, ex);
  },
  6: (v, X) => {
    const M = C.s6.msgs;
    if (/=>|=</.test(v)) return { m: M.gtEq, run: runGame(X.P, X.l, 6, { cond: v }, { click: true }) };
    const run = runGame(X.P, X.l, 6, { cond: v }, { click: true });
    const ex = { run: run };
    const T = run.T;
    if (T.syn) return Object.assign({ m: M.syntax8 }, ex);
    const er = errOf(T);
    const sc = numAt(T, 'score');
    if (!er && sc === 1) return Object.assign({ m: null }, ex);
    if (/(?:^|[^=!<>])=(?!=)/.test(v)) return Object.assign({ m: M.assign }, ex);
    if (er && /target is not defined/.test(er.text)) return Object.assign({ m: M.noEvent }, ex);
    if (er && /is not defined/.test(er.text)) return Object.assign({ m: ND() }, ex);
    if (er) return Object.assign({ m: C.otherC }, ex);
    if (sc > 1) return Object.assign({ m: M.anyClick }, ex);
    if (!sc) return Object.assign({ m: M.never6 }, ex);
    return Object.assign({ m: C.otherC }, ex);
  },
  7: (v, X) => {
    const M = C.s7.msgs;
    const run = runGame(X.P, X.l, 7, { text: v }, { click: true });
    const ex = { run: run };
    const T = run.T;
    if (T.syn) return Object.assign({ m: /^["'][\s\S]*\$\{/.test(v) ? M.plainQuotes : M.syntax8 }, ex);
    const er = errOf(T);
    const got = txtOf(T, gameIx(X.P, 'score'));
    const want = fillT('score', X.l, { n: 1 });
    if (!er && got === want) {
      if (!/\bscore\b/.test(v)) return Object.assign({ m: M.byHand38 }, ex);
      return Object.assign({ m: null, note: /`/.test(v) ? null : UI.plusToo }, ex);
    }
    if (/^["'][\s\S]*\$\{[\s\S]*\}/.test(v)) return Object.assign({ m: M.plainQuotes }, ex);
    if (/`[\s\S]*[^$]\{\s*score\s*\}/.test(v) && !/\$\{/.test(v)) return Object.assign({ m: M.noDollar }, ex);
    if (er && /is not defined/.test(er.text)) return Object.assign({ m: M.notDef }, ex);
    if (er) return Object.assign({ m: C.otherC }, ex);
    return Object.assign({ m: M.textDiff }, ex);
  },
  8: (v, X) => {
    const M = C.s8.msgs;
    const r = X.r;
    if (r === 0) {
      if (/=>|=</.test(v)) return { m: M.gtEq };
      const run = runGame(X.P, X.l, 8, { sign: v, stop: 'coinId' }, { click: true });
      const ex = { run: run };
      const T = run.T;
      if (T.syn) return Object.assign({ m: M.syntax8 }, ex);
      const er = errOf(T);
      const info = txtOf(T, gameIx(X.P, 'info')), tt = txtOf(T, gameIx(X.P, 'time'));
      if (!er && info === fillT('over', X.l, { n: 1 }) && tt === fillT('timeT', X.l, { n: 0 })) return Object.assign({ m: null }, ex);
      if (/(?:^|[^=!<>])=(?!=)/.test(v)) return Object.assign({ m: M.assign42 }, ex);
      if (er) return Object.assign({ m: C.otherC }, ex);
      if (!info) return Object.assign({ m: M.never42 }, ex);
      const n = Number((/(-?\d+)\s*$/.exec(tt) || [])[1]);
      if (n > 0) return Object.assign({ m: M.stopEarly }, ex);
      if (n < 0) return Object.assign({ m: M.stopLate }, ex);
      return Object.assign({ m: C.otherC }, ex);
    }
    const run = runGame(X.P, X.l, 8, { sign: '===', stop: v }, { click: true });
    const ex = { run: run };
    const T = run.T;
    if (quotedStr(v)) return Object.assign({ m: M.quotedId }, ex);
    if (/^\s*[\w$]+\s*\(/.test(v)) return Object.assign({ m: M.called42 }, ex);
    if (T.syn) return Object.assign({ m: M.syntax8 }, ex);
    const er = errOf(T);
    if (er && /is not defined/.test(er.text)) return Object.assign({ m: M.notDef }, ex);
    if (er) return Object.assign({ m: C.otherC }, ex);
    const cs = callsOf(T, 'moveCoin');
    if (!isEndless(run.tr) && cs.t.length && cs.t.every((x) => x <= 10000)) return Object.assign({ m: null }, ex);
    if (v.trim() === 'moveCoin' || v.trim() === 'tick') return Object.assign({ m: M.fnName }, ex);
    return Object.assign({ m: M.stopCoin }, ex);
  }
};
// Станции: gaps — ключи ответов по раундам, keys — ряд знаков, click — нужен ли двухпроходный прогон с нажатиями на показе, ms — шаг показа (мс).
const STS = {
  2: { gaps: ['score', 'time'], keys: DIGITS, ms: 90, name: 'data' },
  3: { gaps: ['n'], keys: DIGITS, ms: 80, name: 'cells' },
  4: { gaps: ['rand'], keys: ['(', ')', '[', ']', '.', '*', '+', '-'], ms: 70, name: 'random' },
  5: { gaps: ['clr'], keys: ['(', ')', '"', '.'], ms: 80, name: 'coin' },
  6: { gaps: ['cond'], keys: ['=', '!', '.', '(', ')'], ms: 70, name: 'click' },
  7: { gaps: ['text'], keys: ['`', '${', '}', '"', '+', '(', ')'], ms: 70, name: 'score' },
  8: { gaps: ['sign', 'stop'], keys: ['=', '<', '>', '!', '(', ')', '"'], ms: 9, name: 'time' }
};
const visStation = (k) => (x) => x.st === k || (x.ctx && x.ctx.indexOf(k) >= 0);

function Station({ p, k }) {
  const pick = usePick();
  const c = C['s' + k];
  const SK = STS[k];
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.game;
  const NR = SK.gaps.length;
  const [rec, put] = useRec('s' + k);
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? NR - 1 : 0);
  const [okR, setOkR] = useState(solved);
  const [note, setNote] = useState(null);
  const ty = useTagTyping({ max: 140 });
  const TR = c.rounds[r];
  const T = useRunTask([TR.hints[0], TR.hints[1], C.stHint3]);
  const hm = useHelpMax(T.lad);
  const base = useMemo(() => (k > 2 ? runGame(P, lang, k - 1, null, { click: k - 1 >= 6 }) : null), [P, lang, k]);
  const A0 = useMemo(() => (base ? domView10(base.tr, base.tr.n, -1, base.code) : null), [base]);
  const [run, setRun] = useState(() => (solved ? runGame(P, lang, k, null, { click: k >= 6 }) : null));
  const [runN, setRunN] = useState(0);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0 });
  const third = useRef(false), emp = useRef(0);
  const [waitNext, setWaitNext] = useState(false);
  const A = useDomAnim10(run ? run.tr : null, k + ':' + r + ':' + runN, SK.ms, 50, run ? run.code : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const led = useIdleLed(canTap && !okR && !ty.val, 0);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => {
    if (!waitNext || !spoken || (run && A.fresh)) return;
    setWaitNext(false);
    tm.current = setTimeout(() => {
      setR((x) => x + 1); setOkR(false); setNote(null); ty.setVal(''); T.setMsg(null); T.lad.clear();
      rs.current = { tries: 0, misses: 0 };
      sayNow(c.rounds[r + 1].ask, 'explain');
    }, reduceMotion() ? 100 : 700);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const doRun = () => {
    if (!canTap || okR || waitNext) return;
    const v = stripSemi(ty.val);
    if (!v) { emp.current += 1; T.setMsg(zwN(C.stEmpty, emp.current)); sayNow(C.stEmpty, 'think'); return; }
    if (CYR.test(noQ(v))) { missN(T, C.cyrJs, sayNow); rs.current.misses += 1; rs.current.tries += 1; return; }
    const out = CHECKS[k](v, { r: r, P: P, l: lang });
    rs.current.tries += 1;
    if (out.run) { setRun(out.run); setRunN((x) => x + 1); }
    if (out.m) { rs.current.misses += 1; missN(T, out.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true); setNote(out.note || null);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0 };
    const ms = domMs2(out.run.tr, SK.ms, 50);
    if (r < NR - 1) { sfx('ok', true); tm.current = setTimeout(() => { sayNow(C.stRight, 'smile'); setWaitNext(true); }, ms); return; }
    put({ done: true });
    const allMiss = stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0);
    const h = helpOf(hm, third.current, allMiss);
    log(T.logRec('s' + k, 'station-' + SK.name, Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, missesByRound: stat.current.map((x) => (x ? x.attempts - 1 : 0)), rounds: stat.current, solved: solvedOf(h) }, h)));
    sfx('win', true);
    tm.current = setTimeout(() => sayNow(c.ok, 'cheer'), ms);
  };
  const open = SK.gaps[r];
  const future = SK.gaps.slice(r + 1);
  const bc = buildCode(lang, k, null);
  const shownCode = run ? run.code : bc.code;
  const gap = gapOf('g', ty, T.setMsg, doRun, pick(TR.ph), pick(TR.ask), 140, led, true);
  const AA = run ? A : A0;
  const rows = gameRows(shownCode, bc.ln, run ? A : null, { vis: visStation(k), open: okR ? null : open, gapNode: gap, future: okR ? [] : future, tcls: (x) => (x.rg === 'tick' && !x.gap && !/^\s*(\}|clearInterval)/.test(x.t) ? ' g28-ctx' : '') });
  const NRD = NR;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === NRD - 1) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <Scene cls={'g28-sc g28-k' + k + (k >= 8 ? ' g28-long' : '') + (run ? '' : ' is-norun')} left={<>
          <StMap k={k} />
          {NRD > 1 ? <span className="j1-dots">{SK.gaps.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span> : null}
          <Goal text={TR.goal} />
          <KzCode key={k + ':' + r} lines={rows} cls="kz-code-sm j1-js g28-code" />
          {run && k >= 8 ? <TimerPane T={run.tr} k={A.k} /> : null}
          {okR && note ? <div className="j42-note">{pick(note)}</div> : null}
          {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
        </>} right={<PageSide10 P={P} A={AA} />} />
        {!okR ? <KeyRow keys={SK.keys} ty={ty} canTap={canTap && !waitNext} onCheck={doRun} ready={ty.val.trim().length >= 1} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── H1 · игра играет сама → код рассыпался (страница пустая, на карте семь станций) → загадка-мнение (обе кнопки засчитываются) ─────────────────────────
function Hook1({ p }) {
  const pick = usePick();
  const c = C.h1;
  const log = useLog();
  const [rec, put] = useRec('h1');
  const solved = !!(rec && rec.done);
  const [phase, setPhase] = useState(solved ? 2 : 0);
  const [ch, setCh] = useState(solved ? rec.i : null);
  const [go, setGo] = useState(solved ? 0 : 0);
  const [over, setOver] = useState(solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.after : c.say[0], pose: solved ? 'smile' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ch != null, spoken);
  useEffect(() => { if (solved) return; const t = setTimeout(() => setGo(1), reduceMotion() ? 200 : 900); return () => clearTimeout(t); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (phase !== 0 || !over || !spoken) return;
    setPhase(1); sfx('soft', true);
    sayNow(c.say[1], 'wonder');
  }, [over, spoken, phase]); // eslint-disable-line react-hooks/exhaustive-deps
  const tap = (i) => {
    if (!canTap || ch != null || phase < 1) return;
    sfx('pop', true); setCh(i);
    log({ screenId: 'h1', type: 'hook-opinion', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i });
    put({ done: true, i });
    sayNow(c.after, 'smile');
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ch != null ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ch != null ? c.askDone : phase ? c.ask : c.map} />
        <Scene cls={'g28-h1' + (phase ? ' is-broken' : '')} left={<>
          <StMap k={0} />
          <div className="g28-cap">{pick(c.map)}</div>
          {phase ? (
            <div className="j1-opts j7-opts g28-opts" translate="no">
              {c.opts.map((o, i) => (
                <button key={i} type="button" data-v={'o' + i} disabled={!canTap || ch != null} onClick={() => tap(i)} className={'j1-opt j7-opt kz-a-drop' + (ch === i ? ' is-ok' : '')}>{pick(o)}</button>
              ))}
            </div>
          ) : null}
        </>} right={phase ? <GameGone /> : <GameBoard time0={10} speed={1000} auto run={go} onEnd={() => setOver(true)} />} />
      </Sheet>
    </StageB>
  );
}
// Пустая страница: код игры рассыпался — остался только заголовок.
function GameGone() {
  const pick = usePick();
  return (
    <PaperBrowser title={pick(OUT.gameH1)} url="index.html" cls="c1-br j1-br g28-br is-gone">
      <div className="g28-pg" translate="no"><h1>{pick(OUT.gameH1)}</h1></div>
    </PaperBrowser>
  );
}

// ── S9 · «Играем!»: ученик играет десять секунд, любой результат засчитывается ─────────────────────────────────────────────────────────────
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const [res, setRes] = useState(solved ? rec.n : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: c.say, pose: 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || res != null, spoken);
  const first = useRef(!solved);
  const onEnd = (n) => {
    setRes(n); sfx('win', true);
    if (first.current) {
      first.current = false;
      put({ done: true, n: n });
      log({ screenId: 's9', type: 'play', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0, score: n });
    }
    sayNow(n > 0 ? fillL(c.end, { n: n }) : c.endZero, n > 0 ? 'cheer' : 'smile');
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={res != null ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={res != null ? c.askDone : c.ask} />
        <div className="kz-scene j1-scene g28-play">
          <StMap k={99} all />
          <GameBoard time0={10} speed={1000} idle locked={!canTap} onEnd={onEnd} cls="g28-big" />
        </div>
      </Sheet>
    </StageB>
  );
}
