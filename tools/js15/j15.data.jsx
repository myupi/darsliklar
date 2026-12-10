// =============================================================================
// УРОК 27 «Клик: addEventListener» — экраны (решение docs/resheniya-js/urok-27: 03 > 02 раздел 5 > 4 > 3 > 01).
// Слой нажатий — ../jsengine/dom5.part.jsx: domTrace5 (страница ждёт, нажатия, журнал «Bosishlar», слушатели), DomFrame5 (страница с нажатием).
// Раскладка: слева script.js, «Hisob», «Bosishlar»-таблицы, справа окно Chrome (страница, DevTools Elements | Konsol | Bosishlar) и «Память».
// =============================================================================
Object.assign(JE_UI, JEX, { len: UI.lenLabel });
const O = (k, l) => jssOutL(k, l);
const lit = (s) => L3(s, s, s);
const errOf = (tr) => tr.items.find((x) => x.type === 'err' && !x.inf) || null;
const isRef = (e) => !!e && /ReferenceError/.test(e.text);
const isTyp = (e) => !!e && /TypeError/.test(e.text);
const refName = (e) => { const m = e && /ReferenceError: ([\w$]+) is not defined/.exec(e.text); return m ? m[1] : null; };
const stripSemi = (x) => JS_Q(x).trim().replace(/;\s*$/, '').trim();
const kp = (list, pre) => list.map((x, i) => (React.isValidElement(x) ? React.cloneElement(x, { key: pre + i }) : x));
const CYR = /[Ѐ-ӿ]/;
const sameSeq = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
function useHelpMax(lad) {
  const m = useRef(0);
  if (lad.lv > m.current) m.current = lad.lv;
  return m;
}
const helpOf = (m, third, misses) => ({ selfSolved: !third && m.current < 3 && !misses, helped: !!third || m.current > 0 });
const solvedOf = (h) => (h.selfSolved ? 'self' : 'helped');
const zwN = (m, n) => { if (!m || typeof m !== 'object') return m; const o = {}; for (const k in m) o[k] = m[k] + '​'.repeat(n); return o; };
const missN = (T, m, sayNow) => { T.miss(m, sayNow); T.setMsg(zwN(m, T.st.current.misses)); };

// ── Страницы: меню Kodi Run (S6 — пять уровней); style.css — по Уроку 26 + .gold ────────────────────────────────────────
const MENU = ['h1', 'score', 'hint', 'l1', 'l2', 'l3', 'start'];
const MENU5 = ['h1', 'score', 'hint', 'l1', 'l2', 'l3', 'l4', 'l5', 'start'];
const CSS_MENU = [
  'button { padding: 8px 14px; border-radius: 8px; background-color: lightgray; }',
  '.level { background-color: lightblue; }',
  '.gold { background-color: gold; border: 3px solid orange; }',
  '.locked { color: gray; text-decoration: line-through; }'
];
const LINE_OF = {
  h1: (l) => '<h1>' + O('title', l) + '</h1>',
  score: (l) => '<p id="score">' + O('score', l) + '</p>',
  hint: (l) => '<p class="hint">' + O('hint', l) + '</p>',
  l1: (l) => '<button class="level">' + O('level1', l) + '</button>',
  l2: (l) => '<button class="level">' + O('level2', l) + '</button>',
  l3: (l) => '<button class="level">' + O('level3', l) + '</button>',
  l4: (l) => '<button class="level">' + O('level4', l) + '</button>',
  l5: (l) => '<button class="level">' + O('level5', l) + '</button>',
  start: (l) => '<button id="start">' + O('start', l) + '</button>'
};
function mkPage(keys, l) {
  const title = O('title', l);
  return { pg: domPage(keys.map((k) => LINE_OF[k](l)), { title }), keys, title, css: CSS_MENU };
}
const useLessonPage = (keys) => { const lang = useLang(); return useMemo(() => mkPage(keys, lang), [keys, lang]); }; // eslint-disable-line react-hooks/exhaustive-deps
const nodeOf = (P, k) => { const i = P.keys.indexOf(k); return P.pg.nodes.find((n) => n.ln === i && n.tag !== 'html') || null; };
const ixOf = (P, k) => { const n = nodeOf(P, k); return n ? n.ix : null; };
const clsOf = (tr, ix) => dom4Final(tr, ix).cls;
const textOf = (tr, ix) => { const n = tr.page.nodes[ix]; const t = domTxAt(tr, tr.steps.length); return t[ix] ? t[ix].text : (n && n.text) || ''; };

// ── Код: строки по языку ────────────────────────────────────────────────────────────────────────────────────────────────
const logS = (k, l) => '  console.log("' + O(k, l) + '");';
const Q_BTN = 'let btn = document.querySelector("#start");';
const listen = (ev, f) => 'btn.addEventListener("' + ev + '", ' + f + ');';
const fnLog = (name, k, l) => ['function ' + name + '() {', logS(k, l), '}'];
// Прогон: clicks — ключи страницы ('start', 'h1', 'l1'…) или { k, dt }.
function runTap(code, P, clicks) {
  return domTrace5(code, P.pg, 'script.js', { clicks: (clicks || []).map((x) => { const k = typeof x === 'string' ? x : x.k; return { ix: ixOf(P, k), dt: typeof x === 'object' ? x.dt : undefined }; }) });
}
const n0 = (tr) => { const c = tr.clicks5 && tr.clicks5[0]; return c && c.n === 0 ? c.st0 : tr.n; };

// ── Сцена ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
function codeLines(code, A, extra) {
  return code.map((t, i) => {
    const n = i + 1;
    const ex = extra ? extra(i) : {};
    const o = Object.assign({}, ex, { cls: (A ? execCls(A, n) : '') + (ex.cls || '') });
    delete o.parts;
    const tt = String(t).trim();
    const parts = ex.parts || (A && !A.scanning && A.cur === n && A.k ? domRdParts(tt, A.mem) : jsParts(tt));
    return codeLine('l' + i, parts, Object.assign({ d: indOf(t), cls: 'j1-line' }, o));
  });
}
const Hisob = ({ code, tr, A }) => {
  const pick = usePick();
  const st = A && A.k && tr ? tr.steps[A.k - 1] : null;
  const s = st && !st.clickMark && st.line > 0 && !A.errLine && !A.scanning ? domCalc5(code, tr, A.k, pick) : [];
  return s.length ? <JsCalc steps={s} cls="j9-calc" noTruthy /> : null;
};
const conItems = (list, pick) => (list || []).map((x) => (x.type === 'more' ? { type: 'more', text: pick(jeFill(JE_UI.more, { n: x.n })), line: x.line } : x.inf && x.why === 'loop' ? { type: 'stop', text: pick(JE_UI.loopStop), line: x.line } : x));
// Окно Chrome: страница (нажимается, если задан onTap), DevTools Elements | Konsol | Bosishlar, «Память» и слушатели.
function PageSide({ P, A, st, onTap, rowsOv, waitOv }) {
  const pick = usePick();
  const [tab, setTab] = useDevTab5(A);
  const S = (A && A.w4) || {};
  const page = A && A.tx ? domPageTx(P.pg, A.tx) : P.pg;
  const chg = A ? (A.ev4 || []).map((e) => e.ix).concat(A.chg ? [A.chg.ix] : []) : null;
  const V = Object.assign({ found: A ? A.found : [], fidx: A ? A.fidx : null, hot: A ? A.hot : null, dim: A ? A.dim : false, scanAt: A ? A.scanAt : null, chg, tlab: pick(UI.target), ids: true }, st || {});
  const html = dom4PageHtml(page, S, V);
  const rows = rowsOv || (A ? A.rows5 : []) || [];
  const last = rows.length ? rows[rows.length - 1] : null;
  return (
    <div className="j13-side j14b-side j27-side">
      <DomWin5 title={P.title} frame={<DomFrame5 html={html} css={P.css.join('\n')} onTap={onTap} cur={last ? last.ix : null} press={rows.length} />}
        els={<DomEls page={page} S={S} ev={A ? A.ev4 : null} hot={A ? A.hot : null} />}
        items={conItems(A ? A.shown : [], pick)} empty={UI.conEmpty} found={A ? A.foundOne : null} tab={tab} onTab={setTab}
        labels={{ el: UI.elements, con: UI.colOut, clk: UI.clicks }} rows={rows} waiting={waitOv !== undefined ? waitOv : !!(A && A.wait5)} />
      <DomMem2 mem={A ? A.mem : []} reads={A ? A.reads : null} />
      <Dom5Ls page={page} ls={A ? A.ls5 : []} />
    </div>
  );
}
function Goal({ text }) {
  const pick = usePick();
  return <div className="j5-rule j14b-goal"><span>{pick(text)}</span></div>;
}
const Scene = ({ cls, left, right }) => (
  <div className={'kz-scene j1-scene j1-pair j9 j9m j13 j14b j27 ' + (cls || '')}>
    <div className="kz-col">{left}</div>
    <div className="kz-col">{right}</div>
  </div>
);
const Runs = ({ phases, ph, pick }) => <span className="j5-runs">{phases.map((x, i) => <i key={i} className={i < ph ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(UI.runN)} {i + 1}</i>)}</span>;
// Номер шага остановки: 'main' — код закончился, { c, e } — нажатие c: e = 0 метка, 1 конец; 'end' — конец всего.
function stopAt(T, at) {
  if (at === 'main') return n0(T);
  if (at === 'end' || !at) return T.n;
  const c = (T.clicks5 || []).find((x) => x.n === at.c);
  return c ? (at.e ? c.st1 : c.st0 + 1) : T.n;
}

// ── S2, S4 · SHOW: фазы — код и нажатия; остановки по шагам и реплики steps[n] (без речи не дольше ~6 с) ──────────────────
// phases[i]: { code: (l) => строки, clicks: [ключи], stops: [{ at, say: [n], poses }], ms }.
function Show27({ p, id, d }) {
  const pick = usePick();
  const lang = useLang();
  const c = C[id];
  const P = useLessonPage(MENU);
  const phases = d.phases;
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const codes = useMemo(() => phases.map((ph) => ph.code(lang)), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const trs = useMemo(() => phases.map((ph, i) => runTap(codes[i], P, ph.clicks)), [P, codes]); // eslint-disable-line react-hooks/exhaustive-deps
  const last = phases.length - 1;
  const [ph, setPh] = useState(solved ? last : 0);
  const [k, setK] = useState(solved ? 99999 : 0);
  const [s, setS] = useState(-1);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say, pose: 'explain' }]);
  const rm = reduceMotion() ? 0.05 : 1;
  const steps = [];
  phases.forEach((pl, i) => {
    const T = trs[i];
    const f = (pl.ms || 1) * rm;
    steps.push({ act: () => { setPh(i); setK(0); setS(-1); } });
    steps.push({ wait: 700 * rm });
    let from = 1;
    const stepTo = (to) => {
      for (let x = from; x <= to; x += 1) {
        const xx = x;
        const st = T.steps[xx - 1];
        const vis = st && st.scan ? domScanVis(T.page, st.scan) : [];
        steps.push({ act: () => { sfx('pop', true); setK(xx); setS(vis.length ? 0 : -1); } });
        for (let j = 1; j < vis.length; j += 1) { const jj = j; steps.push({ wait: 220 * rm }); steps.push({ act: () => setS(jj) }); }
        if (vis.length) { steps.push({ wait: 300 * f }); steps.push({ act: () => setS(-1) }); }
        steps.push({ wait: (st && st.clickMark ? 650 : st && st.domSets4 ? 1300 : 760) * f });
      }
      from = Math.max(from, to + 1);
    };
    pl.stops.forEach((sp) => {
      stepTo(stopAt(T, sp.at));
      sp.say.forEach((n, j) => steps.push({ say: [{ text: c.steps[n], pose: (sp.poses && sp.poses[j]) || 'point' }] }));
    });
    stepTo(T.n);
    steps.push({ act: () => setK(99999) });
    steps.push({ wait: 400 * rm });
  });
  steps.push({ act: () => put({ done: true }) });
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = codes[ph];
  const T = trs[ph];
  const A = k === 0 ? null : domView5(T, k, s, code);
  const lines = codeLines(code, A, () => ({ cls: k === 0 ? ' j2-dim' : '' }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <Scene cls={'j27-show j27-' + id} left={<>
          <Runs phases={phases} ph={ph} pick={pick} />
          <KzCode key={ph} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {A ? <Hisob code={code} tr={T} A={A} /> : null}
        </>} right={<PageSide P={P} A={A} />} />
      </Sheet>
    </StageB>
  );
}
const FN_START = (l) => fnLog('start', 'started', l);
const S2_D = { phases: [
  { code: (l) => FN_START(l).concat([Q_BTN, listen('click', 'start')]), clicks: ['start', 'start', 'start', 'h1'],
    stops: [{ at: 'main', say: [0], poses: ['explain'] }, { at: { c: 1, e: 1 }, say: [1], poses: ['point'] }, { at: { c: 3, e: 1 }, say: [2], poses: ['smile'] }, { at: { c: 4, e: 1 }, say: [3], poses: ['wonder'] }] },
  { code: (l) => ['let hint = document.querySelector(".hint");', 'function start() {', '  hint.textContent = "' + O('started', l) + '";', '}', Q_BTN, listen('click', 'start')], clicks: ['start'],
    stops: [{ at: { c: 1, e: 1 }, say: [4], poses: ['smile'] }] }
] };
const S4_D = { phases: [
  { code: (l) => ['let count = 0;', 'let score = document.querySelector("#score");', 'function plus() {', '  count++;', '  score.textContent = "' + O('tapped', l) + '" + count;', '}', Q_BTN, listen('click', 'plus')], clicks: ['start', 'start', 'start'],
    stops: [{ at: { c: 3, e: 1 }, say: [0], poses: ['explain'] }] },
  { code: (l) => ['let score = document.querySelector("#score");', 'function plus() {', '  let count = 0;', '  count++;', '  score.textContent = "' + O('tapped', l) + '" + count;', '}', Q_BTN, listen('click', 'plus')], clicks: ['start', 'start'],
    stops: [{ at: { c: 2, e: 1 }, say: [1], poses: ['think'] }] },
  { code: () => ['function change() {', '  btn.classList.toggle("gold");', '}', Q_BTN, listen('click', 'change')], clicks: ['start', 'start'], ms: 0.9,
    stops: [{ at: { c: 1, e: 1 }, say: [2], poses: ['explain'] }, { at: { c: 2, e: 1 }, say: [3], poses: ['smile'] }] }
] };

// ── S1 · HOOK «Мёртвая кнопка»: нажми «Старт» (тишина) → код Коди со start() → запуск → нажми снова → загадка ──────────────
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const lang = useLang();
  const P = useLessonPage(MENU);
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const code = useMemo(() => FN_START(lang).concat([Q_BTN, listen('click', 'start()')]), [lang]);
  const [stage, setStage] = useState(solved ? 3 : 0);   // 0 — нажать до кода, 1 — запуск, 2 — нажать после запуска, 3 — готово
  const [tr, setTr] = useState(() => (solved ? runTap(code, P, ['start']) : null));
  const [running, setRunning] = useState(false);
  const [runN, setRunN] = useState(0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.riddle : c.say[0], pose: solved ? 'wonder' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || stage === 3, spoken);
  const An = useDomAnim5(running ? tr : null, 'run' + runN, 560, 200, code);
  useEffect(() => {
    if (!running || An.fresh) return;
    setRunning(false); setStage(2);
    sayNow(c.say[2], 'smile');
  }, [running, An.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const startIx = ixOf(P, 'start');
  const tapPage = (ix) => {
    if (!canTap || (stage !== 0 && stage !== 2)) return;
    if (ix !== startIx) { sfx('soft', true); return; }
    sfx('pop', true);
    if (stage === 0) {
      setTr(runTap([], P, ['start'])); setStage(1);
      sayNow(c.say[1], 'explain');
      return;
    }
    setTr(runTap(code, P, ['start'])); setStage(3);
    put({ done: true });
    log({ screenId: 's1', type: 'hook-tap', correct: true, firstTry: true, attempts: 2, hints: 0, depth: 0 });
    sayNow(c.riddle, 'wonder');
  };
  const run = () => {
    if (!canTap || stage !== 1 || running) return;
    setTr(runTap(code, P, [])); setRunN((x) => x + 1); setRunning(true);
  };
  const A = running ? An : tr ? domView5(tr, tr.n, -1, stage <= 1 && !running ? [] : code) : null;
  const showCode = stage >= 1 && (running || stage >= 2 || (tr && tr.n > 1));
  const ask = stage === 0 ? c.ask[0] : stage === 1 ? c.ask[1] : stage === 2 ? c.ask[2] : c.askDone;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} />
        <Scene cls={'j27-hook' + (stage === 0 ? ' j27-solo' : '')} left={stage === 0 ? null : <>
          <KzCode lines={codeLines(code, running ? An : stage >= 2 ? A : null, () => ({ cls: !running && stage <= 1 ? ' j2-dim' : '' }))} cls="kz-code-sm j1-js j1-num" />
          {running || stage >= 2 ? <Hisob code={code} tr={tr} A={A} /> : null}
        </>} right={<PageSide P={P} A={A} onTap={(stage === 0 || stage === 2) ? tapPage : null} st={{ target: (stage === 0 || stage === 2) ? startIx : null }} />} />
        {stage === 1 && !running ? <RunBar onRun={run} ready canTap={canTap} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S3 · PREDICT «Что выйдет?»: три раунда, варианты — мини-консоли «при запуске | после двух нажатий»; R2 — разгадка ──────
const S3_MS = 520, S3_SCAN = 200;
function s3Rounds(l) {
  const S = O('salom', l);
  const F = fnLog('salom', 'salom', l);
  const base = (f) => F.concat([Q_BTN, f]);
  return [
    { code: base(listen('click', 'salom')), clicks: ['start', 'start'], t: 'start', a: 0, keys: [null, 'now', 'both'],
      opts: [{ run: [], tap: [S, S] }, { run: [S], tap: [S, S, S] }, { run: [S], tap: [S, S] }],
      twin: { code: base(listen('click', 'salom')), clicks: ['h1', 'h1'], t: 'h1', a: 2, opts: [{ run: [], tap: [S, S] }, { run: [S], tap: [S] }, { run: [], tap: [] }] } },
    { code: base(listen('click', 'salom()')), clicks: ['start', 'start'], t: 'start', a: 2, keys: ['wait', 'err', null],
      opts: [{ run: [], tap: [S, S] }, { err: true }, { run: [S], tap: [S] }],
      twin: { code: F.concat([Q_BTN, 'salom();', listen('click', 'salom')]), clicks: ['start', 'start'], t: 'start', a: 1, opts: [{ run: [], tap: [S, S] }, { run: [S], tap: [S, S, S] }, { run: [S], tap: [S, S] }] } },
    { code: base(listen('Click', 'salom')), clicks: ['start', 'start'], t: 'start', a: 1, keys: ['works', null, 'err'],
      opts: [{ run: [], tap: [S, S] }, { run: [], tap: [] }, { err: true }],
      twin: { code: base(listen('onclick', 'salom')), clicks: ['start', 'start'], t: 'start', a: 0, opts: [{ run: [], tap: [] }, { run: [], tap: [S, S] }, { err: true }] } }
  ];
}
function MiniCon({ o, t, P }) {
  const pick = usePick();
  const lang = useLang();
  if (o.err) return <span className="j27-mc is-err"><i aria-hidden="true">×</i>Uncaught TypeError</span>;
  const tn = nodeOf(P, t);
  const col = (head, list) => <span className="j27-mcol"><b>{head}</b>{list.length ? list.map((x, i) => <code key={i}>{x}</code>) : <em>—</em>}</span>;
  return <span className="j27-mc">{col(pick(UI.atRun), o.run)}{col(fillL(UI.afterTaps, { t: tn ? tn.text : '' })[lang], o.tap)}</span>;
}
function S3({ p }) {
  const c = C.s3;
  const log = useLog();
  const lang = useLang();
  const P = useLessonPage(MENU);
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => s3Rounds(lang).map((R, i) => Object.assign({}, R, { why: c.rounds[i].why, no: c.rounds[i].no, ri: i, twin: Object.assign({}, R.twin, { why: c.rounds[i].twin.why, ri: i }) })), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const tw = useTwinQueue(base);
  const RS = tw.q;
  const [r, setR] = useState(solved ? base.length - 1 : 0);
  const R = RS[r];
  const code = R.code;
  const [ans, setAns] = useState(solved ? R.a : null);
  const [msg, setMsg] = useState(null);
  const misses = useRef(0), taps = useRef(0), twins = useRef(0), twinMiss = useRef(0), missR = useRef({}), riddleAns = useRef(null);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tr = useMemo(() => runTap(code, P, R.clicks), [P, code.join('|'), R.clicks.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim5(ans != null ? tr : null, r, S3_MS, S3_SCAN, code);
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
    const riddle = R.ri === 1 && !R.isTwin;
    if (riddle) riddleAns.current = ok ? 'right' : R.keys[i];
    let m;
    if (ok) { sfx('ok', true); setMsg(null); m = R.why || null; } else {
      misses.current += 1; sfx('soft', true);
      missR.current[r] = true; if (R.isTwin) twinMiss.current += 1;
      if (misses.current >= 2) lad.bump();
      m = R.isTwin ? joinL(c.twinNo, R.why) : (R.why ? joinL(R.no[R.keys[i]], R.why) : R.no[R.keys[i]]);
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
        log({ screenId: 's3', type: 'predict-click', correct: twinMiss.current === 0 && hm.current < 3, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: soloN, riddleAnswer: riddleAns.current });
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
        <Scene cls={'j27-s3 j15-x' + (ans != null ? ' is-ans' : ' is-norun')} left={<>
          <Dots RS={RS} r={r} done={ans != null} />
          <KzCode key={r} lines={codeLines(code, AA)} cls="kz-code-sm j1-js j1-num" />
          {AA ? <Hisob code={code} tr={tr} A={A} /> : null}
          <div className={'j1-opts j7-opts j14b-opts j27-opts' + (ans != null ? ' is-answered' : '')}>
            {R.opts.map((o, i) => (
              <button key={r + ':' + i} type="button" data-v={'o' + i} disabled={!canTap || ans != null || solved} onClick={() => tap(i)}
                className={'j1-opt j7-opt kz-a-drop' + (done && i === R.a ? ' is-ok' : '') + (done && ans === i && i !== R.a ? ' is-bad' : '') + (!done && ans === i ? ' is-chosen' : '')} translate="no">
                <MiniCon o={o} t={R.t} P={P} />
              </button>
            ))}
          </div>
        </>} right={<PageSide P={P} A={AA} />} />
      </Sheet>
    </StageB>
  );
}

// ── S5 · LEVEL «Оживи кнопку»: три раунда — событие, функция, команда classList; серии нажатий; причины по порядку 01 ───────
const EVENTS_OTHER = ['dblclick', 'contextmenu', 'mouseover', 'mouseout', 'mouseenter', 'mouseleave', 'mousemove', 'keydown', 'keyup', 'input', 'change', 'focus', 'blur', 'submit', 'scroll', 'wheel', 'resize', 'load'];
const s5Code = (r, v, l) => (r === 0 ? FN_START(l).concat([Q_BTN, 'btn.addEventListener("' + v + '", start);'])
  : r === 1 ? FN_START(l).concat([Q_BTN, 'btn.addEventListener("click", ' + v + ');'])
    : ['function change() {', '  btn.classList.' + v + '("gold");', '}', Q_BTN, listen('click', 'change')]);
const S5_CLICKS = [['start', 'start'], ['start', 'start'], ['start', 'start', 'start']];
// Класс gold у кнопки после n нажатий (для таблицы нажатий R3).
const goldAfter = (code, P, n) => { const t = runTap(code, P, S5_CLICKS[2].slice(0, n)); return !errOf(t) && clsOf(t, ixOf(P, 'start')).indexOf('gold') >= 0; };
function s5Check(r, v, P, l) {
  const M = C.s5.rounds[r].msgs;
  if (!v) return { m: C.s5.rounds[r].empty, empty: true };
  const code = s5Code(r, v, l);
  const res = (m, ran) => ({ m, code: ran ? code : null, tr: ran ? runTap(code, P, S5_CLICKS[r]) : null });
  if (r === 0) {
    if (v === 'click') return res(null, true);
    if (CYR.test(v)) return res(M.cyrEv);
    if (/["'`();,\s]/.test(v) || /addEventListener/.test(v)) return res(M.whole);
    const lv = v.toLowerCase();
    if (/^on[a-z]+$/.test(lv)) return res(M.onPrefix, true);
    if (lv === 'click') return res(M.case, true);
    if (['mousedown', 'mouseup', 'pointerdown', 'pointerup'].indexOf(lv) >= 0) return res(M.pressEvent, true);
    if (['touchstart', 'touchend'].indexOf(lv) >= 0) return res(M.touchEvent, true);
    if (EVENTS_OTHER.indexOf(v) >= 0) return res(M.otherEvent, true);
    return res(M.noEvent, true);
  }
  if (r === 1) {
    if (v === 'start') return res(null, true);
    if (/\(/.test(v)) return res(M.called, true);
    if (/^["'`]/.test(v)) return res(M.strName, true);
    if (v.toLowerCase() === 'start') return res(M.case, true);
    if (CYR.test(v) || /[^\w$]/.test(v)) return res(M.noFn);
    return res(M.noFn, true);
  }
  if (v === 'toggle') return res(null, true);
  if (/[.("'`;\s]/.test(v)) return res(M.whole6);
  if (v === 'add') return res(M.addOnly, true);
  if (v === 'remove') return res(M.removeOnly, true);
  if (v === 'contains') return res(M.askOnly, true);
  if (v.toLowerCase() === 'toggle') return res(M.case, true);
  return res(M.noMethod, true);
}
const S5_GOAL_CLS = [null, null, 'gold'];
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const lang = useLang();
  const P = useLessonPage(MENU);
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [okR, setOkR] = useState(solved);
  const ty = useTagTyping({ max: 24 });
  const TR = c.rounds[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const okCode = s5Code(2, 'toggle', lang);
  const [shown, setShown] = useState(solved ? okCode : null);
  const [tr, setTr] = useState(() => (solved ? runTap(okCode, P, S5_CLICKS[2]) : null));
  const [runN, setRunN] = useState(0);
  const A = useDomAnim5(tr, r + ':' + runN, 520, 200, shown);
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
    const res = s5Check(r, v, P, lang);
    if (res.empty) { T.setMsg(zwN(res.m, ++emp.current)); sayNow(res.m, 'think'); return; }
    rs.current.tries += 1;
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    if (res.m) { rs.current.misses += 1; missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0 };
    if (r < 2) { sfx('ok', true); tm.current = setTimeout(() => { sayNow(TR.right, 'smile'); setWaitNext(true); }, domMs2(res.tr, 520, 200)); return; }
    put({ done: true });
    const allMiss = stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0);
    const h = helpOf(hm, third.current, allMiss);
    log(T.logRec('s5', 'fill-click', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, solved: solvedOf(h) }, h)));
    sfx('win', true);
    tm.current = setTimeout(() => sayNow(joinL(TR.right, c.ok), 'cheer'), domMs2(res.tr, 520, 200));
  };
  const code = shown || s5Code(r, '¤', lang);
  const gap = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 24, led, false);
  const AA = tr ? A : null;
  const q = (k) => <span key={k} className="j1-str">"</span>;
  const gi = r === 2 ? 1 : 4;
  const lines = codeLines(code, AA).map((x, i) => {
    if (okR || i !== gi) return x;
    const cls = 'is-hl j1-line' + execCls(AA, gi + 1);
    if (r === 0) return codeLine('l' + gi, kp(jsParts('btn.addEventListener('), 'a').concat([<span key="gw" className="j10-gw">{q('q1')}{gap}{q('q2')}{kp(jsParts(', start);'), 'b')}</span>]), { d: 0, cls });
    if (r === 1) return codeLine('l' + gi, kp(jsParts('btn.addEventListener("click", '), 'a').concat([<span key="gw" className="j10-gw">{gap}{kp(jsParts(');'), 'b')}</span>]), { d: 0, cls });
    return codeLine('l' + gi, kp(jsParts('btn.classList.'), 'a').concat([<span key="gw" className="j10-gw">{gap}{kp(jsParts('("gold");'), 'b')}</span>]), { d: 1, cls });
  });
  const tapRows = r === 2 && tr ? [1, 2, 3].map((n) => { const on = goldAfter(code, P, n); const want = n % 2 === 1; return { v: pick(fillL(UI.tapN, { n })), want: want ? 'gold' : '—', got: on ? 'gold' : '—', ok: on === want }; }) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === 2) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j13-gap j27-s5 j27-r' + r + (tr ? '' : ' is-norun')} left={<>
          <span className="j1-dots">{[0, 1, 2].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {tapRows ? <RunTable rows={tapRows} col={UI.clicks} cls="j13b-runs" /> : null}
          {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
        </>} right={<PageSide P={P} A={AA} />} />
        {!okR ? <KeyRow keys={[]} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 1} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S6 · LEVEL «Каждая кнопка уровня слушает»: два места × кусочек → ключ; потом видимый и скрытый (пять уровней) прогоны ───
const S6_TOK = [
  { id: 'li', t: 'levels[i]' }, { id: 'pk', t: 'pick' },
  { id: 'lv', t: 'levels' }, { id: 'l0', t: 'levels[0]' }, { id: 'i', t: 'i' }, { id: 'pc', t: 'pick()' }, { id: 'ps', t: '"pick"' }
];
const S6_EXP = ['li', 'pk'];
const s6Code = (l) => ['let levels = document.querySelectorAll(".level");'].concat(fnLog('pick', 'picked', l), ['for (let i = 0; i < levels.length; i++) {', '  levels[i].addEventListener("click", pick);', '}']);
function s6Miss(k0, id) {
  const M = C.s6.msgs;
  if (k0 === 0) return id === 'lv' ? M.wholeList : id === 'l0' ? M.zeroOnly : id === 'i' ? M.idxOnly : M.p1;
  return id === 'pc' ? M.called : id === 'ps' ? M.strName : M.p2;
}
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const lang = useLang();
  const P = useLessonPage(MENU);
  const P5 = useLessonPage(MENU5);
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [placed, setPlaced] = useState(solved ? S6_EXP.slice() : []);
  const k = placed.length;
  const [order] = useState(() => shuffled(S6_TOK.length));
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
  const code = useMemo(() => s6Code(lang), [lang]);
  const tokText = (id) => S6_TOK.find((x) => x.id === id).t;
  const trV = useMemo(() => runTap(code, P, ['l1', 'l2', 'l3']), [P, code]);
  const trH = useMemo(() => runTap(code, P5, ['l1', 'l2', 'l3', 'l4', 'l5']), [P5, code]);
  const trA = phase === 2 ? trH : phase === 1 ? trV : null;
  const PP = phase === 2 ? P5 : P;
  const A = useDomAnim5(trA, phase, phase === 2 ? 320 : 460, 120, code);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const tap = (id) => {
    if (!canTap || k >= 2) return;
    if (S6_EXP[k] !== id) {
      const j = posMiss.current[k]; posMiss.current[k] = j + 1;
      shake(setBad, id);
      const m = j === 0 ? s6Miss(k, id) : j === 1 ? c.hints[1] : j === 2 ? c.hints[2] : c.hintLit;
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
        later(() => {
          put({ done: true });
          const misses = posMiss.current.reduce((a, x) => a + x, 0);
          const h = helpOf(hmAt, third.current || litUsed.current, misses);
          log(T.logRec('s6', 'build-listen-all', Object.assign({ correct: !litUsed.current && !third.current, firstTry: misses === 0, hints: askedAt, depth: hmAt.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, solved: solvedOf(h) }, h)));
          sfx('win', true); sayNow(c.ok, 'cheer');
        }, domMs2(trH, 320, 120));
      }, domMs2(trV, 460, 120) + 500);
    }
  };
  const done = k >= 2;
  let lines;
  if (done) lines = codeLines(code, trA ? A : null);
  else {
    const slot = (key, on) => <span key={key} className={'j7-slot j9-tokslot' + (on ? ' is-now' : '')} aria-hidden="true" />;
    const tokEl = (j) => (j < k ? <span key={'p' + j} className="j13b-tok">{kp(jsParts(tokText(placed[j])), 'p' + j)}</span> : slot('s' + j, j === k));
    lines = codeLines(code, null, () => ({ cls: ' j2-dim' }));
    lines[5] = codeLine('l5', [tokEl(0)].concat(kp(jsParts('.addEventListener("click", '), 'm'), [tokEl(1)], kp(jsParts(');'), 'z')), { d: 1, cls: 'j1-line is-hl' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const runRow = (Pg, tr, n) => {
    const m = pick(OUT.picked);
    const got = tr.items.filter((x) => x.type === 'log' && x.text === m).length;
    return { v: pick(fillL(UI.runs, { n })), want: n + ' × ' + m, got: errOf(tr) ? pick(UI.err) : got + ' × ' + m, ok: !errOf(tr) && got === n };
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-build j13-s6 j27-s6' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')} left={<>
          {!done ? <Goal text={c.goal} /> : null}
          <KzCode key={done ? 'full' + phase : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {done && trA ? <Hisob code={code} tr={trA} A={A} /> : null}
          {phase === 2 ? <RunTable rows={[runRow(P, trV, 3), runRow(P5, trH, 5)]} col={lit('index.html')} cls="j13b-runs" /> : null}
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
        </>} right={<PageSide P={PP} A={trA ? A : null} />} />
      </Sheet>
    </StageB>
  );
}

// ── S7 · CHECK «Найди и почини»: строка → три исправления → запуск (два нажатия); why после верного ──────────────────────
function s7Rounds(l) {
  const F = FN_START(l);
  return [
    { bug: 4, code: F.concat([Q_BTN, listen('click', 'start()')]), fixes: [['ok', listen('click', 'start')], ['str', listen('click', '"start"')], ['case', listen('click', 'Start')]] },
    { bug: 4, code: F.concat([Q_BTN, listen('Click', 'start')]), fixes: [['ok', listen('click', 'start')], ['on', listen('onclick', 'start')], ['noEvent', listen('tap', 'start')]] },
    { bug: 3, code: F.concat(['let btn = document.querySelectorAll("#start");', listen('click', 'start')]), fixes: [['ok', Q_BTN], ['list', 'let btn = document.querySelectorAll("button");'], ['null', 'let btn = document.querySelector("btn");']] }
  ];
}
function S7({ p }) {
  const c = C.s7;
  const log = useLog();
  const lang = useLang();
  const P = useLessonPage(MENU);
  const RD = useMemo(() => s7Rounds(lang), [lang]);
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const last = RD.length - 1;
  const [r, setR] = useState(solved ? last : 0);
  const [found, setFound] = useState(false);
  const [fix, setFix] = useState(solved ? 0 : null);
  const [okR, setOkR] = useState(solved);
  const [order, setOrder] = useState(() => shuffled(3));
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const [runN, setRunN] = useState(0);
  const lineMiss = useRef(0), fixMiss = useRef(0), perR = useRef([]);
  const [waitNext, setWaitNext] = useState(false);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  const litUsed = useRef(false);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'wonder' }]);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = RD[r];
  const TR = c.rounds[r];
  const fixes = R.fixes;
  const BUG = R.bug;
  const code = R.code.map((x, i) => (i === BUG && fix != null ? fixes[fix][1] : x));
  const tr = useMemo(() => runTap(code, P, ['start', 'start']), [code.join('|'), P]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim5(tr, r + ':' + runN, 460, 180, code);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => {
    if (!waitNext || !spoken) return;
    setWaitNext(false); setR((x) => x + 1); setOkR(false); setFound(false); setFix(null); setOrder(shuffled(3));
  }, [waitNext, spoken]); // eslint-disable-line react-hooks/exhaustive-deps
  const pr = () => { if (!perR.current[r]) perR.current[r] = { lineMisses: 0, fixMisses: 0 }; return perR.current[r]; };
  const hints = [TR.hint1, TR.hint2, found ? c.hint3 : c.hint3Line];
  const say = (m, pose) => { setMsg(m ? zwN(m, lineMiss.current + fixMiss.current) : null); sayNow(m, pose); };
  const sumOf = (kk) => perR.current.reduce((a, x) => a + ((x && x[kk]) || 0), 0);
  const finish = () => {
    put({ done: true });
    const misses = sumOf('lineMisses') + sumOf('fixMisses');
    const h = { selfSolved: hm.current < 3 && !litUsed.current && misses === 0, helped: hm.current > 0 || litUsed.current };
    log({ screenId: 's7', type: 'fix-click', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
    sayNow(joinL(joinL(TR.right, TR.why), c.ok), 'cheer');
  };
  const tapLine = (i) => {
    if (!canTap || solved || okR || waitNext) return;
    if (i === BUG) {
      if (found) return;
      if (lad.lv >= 3) litUsed.current = true;
      sfx('pop', true); setFound(true); setOrder(shuffled(3)); setMsg(null);
      return;
    }
    lineMiss.current += 1; pr().lineMisses += 1; shake(setBad, i); sfx('soft', true);
    say(r === 2 ? (i === 4 ? c.msgOk3 : c.msgOkR3) : c.msgOk, 'think');
    if (pr().lineMisses >= 2) lad.bump();
  };
  const pickFix = (j) => {
    if (!canTap || solved || okR || !found) return;
    const f = fixes[j];
    setFix(j); setRunN((x) => x + 1);
    const ms = domMs2(runTap(R.code.map((x, i) => (i === BUG ? f[1] : x)), P, ['start', 'start']), 460, 180);
    if (f[0] === 'ok') {
      if (lad.lv >= 3 || pr().fixMisses >= 2) litUsed.current = true;
      sfx('ok', true); setOkR(true); setMsg(null); pr();
      if (r === last) { tm.current = setTimeout(finish, ms); return; }
      tm.current = setTimeout(() => { sayNow(joinL(TR.right, TR.why), 'smile'); setWaitNext(true); }, ms);
      return;
    }
    fixMiss.current += 1; pr().fixMisses += 1; sfx('soft', true);
    setFound(false);
    tm.current = setTimeout(() => { say(TR.fixNo[f[0]], 'think'); }, Math.min(ms, 2200));
    lad.bump();
  };
  const lines = codeLines(code, A, (i) => ({
    cls: (i === BUG && found && !okR ? ' is-hl j6-picked' : '') + (okR && i === BUG ? ' is-found' : '') + (bad === i ? ' is-bad' : '') + (lad.lv >= 3 && !found && !okR && i === BUG ? ' is-hl' : ''),
    onTap: canTap && !solved && !okR ? () => tapLine(i) : null, disabled: !canTap
  }));
  const ask = found && !okR ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j7-fix j13-fix j27-s7 j27-r' + r} left={<>
          <span className="j1-dots">{RD.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {found && !okR ? (
            <div className="j6-fixes" translate="no">
              {order.map((j) => {
                const f = fixes[j];
                return (
                  <button key={r + ':' + j} type="button" data-v={'f' + f[0]} disabled={!canTap} onClick={() => pickFix(j)}
                    className={'j5-lineb kz-a-drop' + (lad.lv >= 3 && f[0] === 'ok' ? ' is-led' : '')}>
                    <code>{jsParts(f[1].trim())}</code>
                  </button>
                );
              })}
            </div>
          ) : null}
          {tr && fix != null ? <Hisob code={code} tr={tr} A={A} /> : null}
        </>} right={<PageSide P={P} A={fix != null ? A : null} />} />
      </Sheet>
    </StageB>
  );
}

// ── S8 · TRANSFER «Ответ кнопки»: карточка → четыре поля (до функции, имя, тело, строка ожидания); проверка — поведение как у
// образца: видимая серия (3 нажатия + заголовок) и скрытая (5 нажатий + заголовок) ───────────────────────────────────────
const S8_BUSY = ['document', 'console', 'window', 'let', 'const', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'do', 'true', 'false', 'null',
  'undefined', 'new', 'class', 'this', 'typeof', 'switch', 'case', 'break', 'continue', 'default', 'in', 'of', 'delete', 'void', 'with', 'yield', 'await',
  'try', 'catch', 'finally', 'throw', 'import', 'export', 'super', 'extends', 'enum', 'static', 'location', 'top', 'NaN', 'Infinity', 'btn', 'start'];
const S8_CARDS = [
  { key: 'count', f1: 'let count = 0;', name: 'plus', body: (l) => 'count++; document.querySelector("#score").textContent = "' + O('tapped', l) + '" + count;' },
  { key: 'light', f1: '', name: 'change', body: () => 'btn.classList.toggle("gold");' },
  { key: 'tip', f1: '', name: 'tell', body: (l) => 'document.querySelector(".hint").textContent = "' + O('started', l) + '";' }
];
const S8_SUB = (name) => listen('click', name);
const s8Code = (f1, name, body, sub) => [Q_BTN, f1 || '', 'function ' + name + '() {', '  ' + body, '}', sub];
const S8_VIS = ['start', 'start', 'start', 'h1'];
const S8_HID = ['start', 'start', 'start', 'start', 'start', 'h1'];
function s8Sig(tr, P) {
  const o = { logs: tr.items.filter((x) => x.type === 'log').map((x) => x.text).join('|'), err: !!errOf(tr) };
  ['h1', 'score', 'hint', 'start'].forEach((k) => { const ix = ixOf(P, k); o[k] = clsOf(tr, ix).join(' ') + '#' + textOf(tr, ix); });
  return JSON.stringify(o);
}
function s8Check(card, f1, name, body, sub, l, PV, PH) {
  const M = C.s8.msgs;
  if (!name) return { m: M.empty2, empty: 1 };
  if (!body) return { m: M.empty3, empty: 1 };
  if (!sub) return { m: M.empty4, empty: 1 };
  const cd = S8_CARDS[card];
  const code = s8Code(f1, name, body, sub);
  const ref = s8Code(cd.f1, cd.name, cd.body(l), S8_SUB(cd.name));
  const flags = { a: false, b: false, c: false, d: false };
  const res = (m, tr, ex) => Object.assign({ m, code: tr ? code : null, tr: tr || null, flags }, ex || {});
  if (/^[0-9]/.test(name) || !/^[A-Za-z_$][\w$]*$/.test(name)) return res(M.nameBadFn);
  if (S8_BUSY.indexOf(name) >= 0) return res(M.nameBusyFn);
  const boxes = (f1.match(/\b(?:let|const|var)\s+([A-Za-z_$][\w$]*)/g) || []).map((x) => x.split(/\s+/)[1]);
  if (boxes.indexOf(name) >= 0) return res(M.nameTaken);
  const sn = sub.replace(/\s+/g, '');
  const mm = /^btn\.addEventListener\((["'`])([^"'`]*)\1,(.+)\)$/.exec(sn);
  if (!mm) {
    if (/^[A-Za-z_$][\w$]*\.addEventListener/i.test(sn) && !/^btn\./.test(sn)) return res(M.notEl);
    if (/^btn\.addeventlistener/i.test(sn)) return res(M.listenCase);
    return res(M.noListen);
  }
  if (!/^btn\.addEventListener\(/.test(sn)) return res(M.listenCase);
  const VT = runTap(code, PV, S8_VIS);
  const RT = runTap(ref, PV, S8_VIS);
  if (VT.syn) return res(M.syntax8, VT);
  const arg = mm[3];
  flags.a = true;
  flags.b = mm[2] === 'click' && arg === name;
  if (arg !== name) {
    if (arg === name + '()' || /^[\w$]+\(.*\)$/.test(arg)) return res(M.called8, VT);
    if (/^[\w$]+$/.test(arg)) return res(M.noFn8, VT);
    return res(M.name27, VT);
  }
  const e = errOf(VT);
  const sigV = s8Sig(VT, PV), sigR = s8Sig(RT, PV);
  const logsAtRun = VT.items.filter((x) => x.type === 'log' && x.st < n0(VT)).length;
  const first = VT.clicks5 ? VT.clicks5.find((x) => x.n === 1) : null;
  const heading = VT.clicks5 ? VT.clicks5.find((x) => x.n === 4) : null;
  if (e) {
    const t = e.text;
    if (/Assignment to constant/.test(t)) return res(M.constBox, VT);
    if (isRef(e)) return res(/count/i.test(t) ? M.clickNameCnt : M.clickName, VT);
    if (isTyp(e) && /null/.test(t)) return res(M.clickNull, VT);
    if (isTyp(e)) return res(M.clickType, VT);
    return res(M.other8, VT);
  }
  flags.c = !!first && first.fns.length > 0;
  if (logsAtRun > 0 || VT.items.some((x) => x.type === 'log' && x.st < n0(VT))) return res(M.runNow8, VT);
  if (!first || !first.fns.length) return res(M.silent8, VT);
  if (heading && heading.fns.length) return res(M.wrongTarget, VT);
  if (sigV !== sigR) {
    if (cd.key === 'count' && /\blet\b/.test(body)) return res(M.resetInside, VT);
    if (cd.key === 'light' && /\.add\(/.test(body)) return res(M.onOnly, VT);
    return res(M.table, VT, { table: true });
  }
  const HT = runTap(code, PH, S8_HID), RH = runTap(ref, PH, S8_HID);
  flags.c = true;
  if (s8Sig(HT, PH) !== s8Sig(RH, PH)) return res(M.hiddenTaps, VT, { hiddenFail: true });
  flags.d = true;
  return res(null, VT, { flags: { all: true } });
}
// Таблица нажатий: после n нажатий — что у ученика и что на карточке (счёт, класс gold или подсказка).
function s8Rows(card, code, l, P, pick) {
  const cd = S8_CARDS[card];
  const ref = s8Code(cd.f1, cd.name, cd.body(l), S8_SUB(cd.name));
  const val = (c, n) => { const t = runTap(c, P, S8_VIS.slice(0, n)); if (errOf(t)) return pick(UI.err); const ix = ixOf(P, cd.key === 'count' ? 'score' : cd.key === 'tip' ? 'hint' : 'start'); return cd.key === 'light' ? (clsOf(t, ix).indexOf('gold') >= 0 ? 'gold' : '—') : textOf(t, ix); };
  return [1, 2, 3].map((n) => { const want = val(ref, n), got = val(code, n); return { v: pick(fillL(UI.tapN, { n })), want, got, ok: want === got }; });
}
function S8({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s8;
  const log = useLog();
  const store = useStore();
  const P = useLessonPage(MENU);
  const P5 = useLessonPage(MENU5);
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j15Prog') : null;
  const ty1 = useTagTyping({ max: 40 });
  const ty2 = useTagTyping({ max: 20 });
  const ty3 = useTagTyping({ max: 90 });
  const ty4 = useTagTyping({ max: 70 });
  const tys = [null, ty1, ty2, ty3, ty4];
  const [act, setAct] = useState(2);
  const [card, setCard] = useState(pr0 ? pr0.card : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const [shown, setShown] = useState(pr0 ? pr0.code : null);
  const [tr, setTr] = useState(() => (pr0 ? runTap(pr0.code, P, S8_VIS) : null));
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [runN, setRunN] = useState(0);
  const [tbl, setTbl] = useState(null);
  const third = useRef(false), hiddenFail = useRef(false), emp = useRef(0);
  const A = useDomAnim5(tr, runN, 420, 160, shown);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led2 = useIdleLed(canTap && !ok && !ty2.val, 0);
  const led3 = useIdleLed(canTap && !ok && !!ty2.val && !ty3.val, 0);
  const led4 = useIdleLed(canTap && !ok && !!ty2.val && !!ty3.val && !ty4.val, 0);
  const leds = [null, null, led2, led3, led4];
  const cd = S8_CARDS[card];
  const pickCard = (i) => {
    if (ok || !canTap || i === card) return;
    sfx('tap', true);
    setCard(i); setShown(null); setTr(null); setTbl(null); T.setMsg(null); setFlags(null);
  };
  const tmOk = useRef(null);
  useEffect(() => () => clearTimeout(tmOk.current), []);
  const run = () => {
    if (!canTap || ok) return;
    const f1 = stripSemi(ty1.val) ? stripSemi(ty1.val) + ';' : '';
    const res = s8Check(card, f1, ty2.val.trim(), stripSemi(ty3.val) ? stripSemi(ty3.val) + ';' : '', stripSemi(ty4.val), lang, P, P5);
    setFlags(res.flags || null);
    if (res.hiddenFail) hiddenFail.current = true;
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    setTbl(res.table && res.code ? s8Rows(card, res.code, lang, P, pick) : null);
    if (res.empty) { emp.current += 1; T.setMsg(zwN(res.m, emp.current)); sayNow(res.m, 'think'); return; }
    if (res.m) { missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true);
    const codeS = res.code;
    store.set('j15Prog', { card, code: codeS });
    put({ done: true });
    const h = helpOf(hm, third.current, misses);
    log(T.logRec('s8', 'own-click', Object.assign({ correct: !third.current, card: cd.key, code: codeS.join('\n'), ownClick: { card: cd.key, code: codeS.join('\n') }, hiddenFail: hiddenFail.current, artifact: { type: 'js-event-click', code: codeS.join('\n') } }, h, { solved: solvedOf(h) })));
    tmOk.current = setTimeout(() => sayNow(c.ok, 'cheer'), domMs2(res.tr, 420, 160));
  };
  const enter = (j) => {
    const ord = [2, 3, 4], ji = ord.indexOf(j);
    const nx = [ord[(ji + 1) % 3], ord[(ji + 2) % 3]].find((x) => !tys[x].val.trim());
    if (!nx) { run(); return; }
    setAct(nx); const el = tys[nx].inputRef.current; if (el) el.focus();
  };
  const ph = c.ph;
  const gapF = (j, wide) => (
    <span key={'g' + j} className={'kz-gap c1-slot' + (wide ? ' j1-wide' : '') + (leds[j] ? ' kz-gap-led' : '')}>
      <InlineInput value={tys[j].val} onChange={(x) => { tys[j].setVal(x); T.setMsg(null); }} inputRef={tys[j].inputRef} onEnter={() => enter(j)}
        placeholder={ph[j - 1]} label={ph[j - 1]} max={[0, 40, 20, 90, 70][j]} onFocus={() => setAct(j)} />
    </span>
  );
  const code = shown || s8Code('¤1', '¤2', '¤3', '¤4');
  const AA = tr ? A : null;
  const nm = ty2.val.trim() || '…';
  const all = ok || shown ? codeLines(code, AA) : [
    codeLine('l0', jsParts(Q_BTN), { d: 0, cls: 'j1-line' }),
    codeLine('l1', [<span key="gw1" className="j10-gw">{gapF(1, true)}</span>], { d: 0, cls: 'is-hl j1-line' }),
    codeLine('l2', kp(jsParts('function'), 'a').concat([' ', gapF(2), kp(jsParts('() {'), 'b')]), { d: 0, cls: 'is-hl j1-line' }),
    codeLine('l3', [<span key="gw3" className="j10-gw">{gapF(3, true)}</span>], { d: 1, cls: 'is-hl j1-line' }),
    codeLine('l4', jsParts('}'), { d: 0, cls: 'j1-line' }),
    codeLine('l5', [<span key="gw4" className="j10-gw">{gapF(4, true)}</span>], { d: 0, cls: 'is-hl j1-line' })
  ];
  const ex = S8_CARDS[(card + 1) % 3];
  const exCode = s8Code(ex.f1, ex.name, ex.body(lang), S8_SUB(ex.name)).filter((x, i) => i !== 1 || x).join('\n');
  const keys = act === 2 ? ['_'] : act === 3 ? ['.', '(', ')', '"', ';', '+'] : act === 4 ? ['.', '(', ')', '"', ','] : ['"', ';', '='];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-own j13-own j27-s8 j15-x' + (tr ? '' : ' is-norun')} left={<>
          <div className="j7-evs" translate="no">
            {S8_CARDS.map((x, i) => (
              <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickCard(i)} className={'j7-ev' + (card === i ? ' is-on' : '')}>{pick(c.cards[i])}</button>
            ))}
          </div>
          <Goal text={c.goal[card]} />
          <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
          <KzCode key={'k' + card} lines={all} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {tbl ? <RunTable rows={tbl} col={UI.clicks} cls="j13b-runs" /> : null}
          {!ok && T.lad.lv >= 3 ? <HelpCode code={exCode} /> : null}
        </>} right={<PageSide P={P} A={AA} />} />
        {!ok ? <KeyRow keys={keys} ty={tys[act]} canTap={canTap} onCheck={run} ready={!!ty2.val.trim() && ty3.val.trim().length >= 3 && ty4.val.trim().length >= 10} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E1 · ACHIEVEMENT: кнопка и программа ученика; курсор нажимает трижды; плашки; мостик к Уроку 28 ─────────────────────────
const E1_ROLES = { listen: '#7C3AED', noParens: '#FA4F28', each: '#0FA38E', toggle: '#B45309' };
function j15Prog(store, l) {
  const pr = store.get('j15Prog');
  if (pr && pr.code) return { prog: pr.code, mine: true };
  const cd = S8_CARDS[1];
  return { prog: s8Code(cd.f1, cd.name, cd.body(l), S8_SUB(cd.name)), mine: false };
}
function E1({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e1;
  const store = useStore();
  const P = useLessonPage(MENU);
  const base = j15Prog(store, lang);
  const kodiText = (c.say.find((x) => x.k === 'ownKodi') || {}).text;
  const say0 = c.say.filter((x) => x.k !== 'ownKodi').map((x) => (x.k === 'own' && !base.mine ? { k: x.k, text: kodiText } : x));
  const [speaker, , spoken] = useVoice(say0.map((x, i) => ({ text: x.text, pose: i === say0.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (say0.find((x) => x.text === speaker.text) || {}).k || null;
  const prog = base.prog;
  const tr = useMemo(() => runTap(prog, P, ['start', 'start', 'start']), [prog.join('|'), P]); // eslint-disable-line react-hooks/exhaustive-deps
  const [again, setAgain] = useState(0);
  useEffect(() => { if (curK === 'own' || curK === 'ownKodi') setAgain((x) => x + 1); }, [curK]);
  const A = useDomAnim5(tr, again, 480, 200, prog);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j13 j13-end j14b j14b-end j27 j27-end">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' ? ' is-on' : '')}>
              <KzCode lines={codeLines(prog, A)} cls="kz-code-sm j1-js j1-num" />
            </div>
            <PageSide P={P} A={A} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E1_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'noParens') ? ' is-on' : '')} style={{ '--jc': E1_ROLES[k] }}>
                <i aria-hidden="true" />{pick(c.roles[k])}
              </span>
            ))}
          </div>
          <div className="kz-next"><Icon name="doc" size={18} /><span>{pick(jssUi('nextLesson'))}: <b>{pick(UI.next)}</b></span></div>
        </div>
      </Sheet>
    </StageB>
  );
}

const SCREENS = jssScreens([
  { id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: ({ p }) => <Show27 p={p} id="s2" d={S2_D} /> },
  { id: 's3', code: 'PREDICT', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: ({ p }) => <Show27 p={p} id="s4" d={S4_D} /> },
  { id: 's5', code: 'LEVEL-1', Comp: S5 },
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'CHECK', Comp: S7 },
  { id: 's8', code: 'TRANSFER', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
function lessonArtifact(store) {
  const pr = store.get('j15Prog');
  return pr && pr.code ? { type: 'js-event-click', code: pr.code.join('\n') } : null;
}
