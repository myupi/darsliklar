// =============================================================================
// УРОК 28 «Ввод: .value и событие input» — экраны (решение docs/resheniya-js/urok-28: 03 > 02 раздел 4 > 3 > 01).
// Слой поля ввода — ../jsengine/dom6.part.jsx: domTrace6 (серия букв и стираний, значения, журнал «Hodisalar»), DomFrame6 (настоящее поле на странице).
// Раскладка: слева script.js, «Hisob», таблицы ввода, справа окно Chrome (страница с полем, DevTools Elements | Konsol | Hodisalar), «Память» и слушатели.
// Экраны S5–S8, E1 — в j16.data2.jsx (после этого файла).
// =============================================================================
Object.assign(JE_UI, JEX, { len: UI.lenLabel });
const O = (k, l) => jssOutL(k, l);
const lit = (s) => L3(s, s, s);
const errOf = (tr) => tr.items.find((x) => x.type === 'err' && !x.inf) || null;
const isRef = (e) => !!e && /ReferenceError/.test(e.text);
const isTyp = (e) => !!e && /TypeError/.test(e.text);
const stripSemi = (x) => JS_Q(x).trim().replace(/;\s*$/, '').trim();
const kp = (list, pre) => list.map((x, i) => (React.isValidElement(x) ? React.cloneElement(x, { key: pre + i }) : x));
const CYR = /[Ѐ-ӿ]/;
function useHelpMax(lad) {
  const m = useRef(0);
  if (lad.lv > m.current) m.current = lad.lv;
  return m;
}
const helpOf = (m, third, misses) => ({ selfSolved: !third && m.current < 3 && !misses, helped: !!third || m.current > 0 });
const solvedOf = (h) => (h.selfSolved ? 'self' : 'helped');
const zwN = (m, n) => { if (!m || typeof m !== 'object') return m; const o = {}; for (const k in m) o[k] = m[k] + '​'.repeat(n); return o; };
const missN = (T, m, sayNow) => { T.miss(m, sayNow); T.setMsg(zwN(m, T.st.current.misses)); };

// ── Страницы: поле имени (hello), то же с value="Kodi" в разметке (hellok), число (lvl), счётчик (cnt), профиль (nick) ────────────
const PAGES = {
  hello: ['h1', 'name', 'hello', 'hint', 'clear'],
  hellok: ['h1', 'namek', 'hello', 'hint', 'clear'],
  lvl: ['h1', 'lvl', 'next'],
  cnt: ['h1', 'name', 'chg'],
  nick: ['h1p', 'nick', 'card']
};
const INP = { hello: 'name', hellok: 'namek', lvl: 'lvl', cnt: 'name', nick: 'nick' };
const CSS_PAGE = ['button { padding: 8px 14px; border-radius: 8px; background-color: lightgray; }', '.hidden { display: none; }'];
const LINE_OF = {
  h1: (l) => '<h1>' + O('title', l) + '</h1>',
  h1p: (l) => '<h1>' + O('profile', l) + '</h1>',
  name: (l) => '<input id="name" placeholder="' + O('namePh', l) + '">',
  namek: (l) => '<input id="name" placeholder="' + O('namePh', l) + '" value="Kodi">',
  hello: (l) => '<p id="hello">' + O('helloStart', l) + '</p>',
  hint: (l) => '<p class="hint">' + O('nameHint', l) + '</p>',
  clear: (l) => '<button id="clear">' + O('clear', l) + '</button>',
  lvl: (l) => '<input id="lvl" type="number" placeholder="' + O('lvlPh', l) + '">',
  next: (l) => '<p id="next">' + O('nextLvl', l) + '?</p>',
  chg: (l) => '<p id="chg">' + O('changes', l) + '0</p>',
  nick: (l) => '<input id="nick" placeholder="' + O('nickPh', l) + '">',
  card: (l) => '<p id="card">' + O('nickLabel', l) + '—</p>'
};
function mkPage(kind, l) {
  const title = kind === 'nick' ? O('profile', l) : O('title', l);
  return { pg: domPage(PAGES[kind].map((k) => LINE_OF[k](l)), { title }), keys: PAGES[kind], title, css: CSS_PAGE, inp: INP[kind], kind };
}
const useLessonPage = (kind) => { const lang = useLang(); return useMemo(() => mkPage(kind, lang), [kind, lang]); }; // eslint-disable-line react-hooks/exhaustive-deps
const nodeOf = (P, k) => { const i = P.keys.indexOf(k); return P.pg.nodes.find((n) => n.ln === i && n.tag !== 'html') || null; };
const ixOf = (P, k) => { const n = nodeOf(P, k); return n ? n.ix : null; };
const clsOf = (tr, ix) => dom4Final(tr, ix).cls;
const textOf = (tr, ix) => { const n = tr.page.nodes[ix]; const t = domTxAt(tr, tr.steps.length); return t[ix] ? t[ix].text : (n && n.text) || ''; };

// ── Код: строки по языку ────────────────────────────────────────────────────────────────────────────────────────────────
const Q_NAME = 'let nameInp = document.querySelector("#name");';
const Q_HELLO = 'let hello = document.querySelector("#hello");';
const helloLine = (l) => '  hello.textContent = "' + O('helloPre', l) + '" + nameInp.value + "!";';
const greetFn = (l) => ['function greet() {', helloLine(l), '}'];
const listenN = (ev, f) => 'nameInp.addEventListener("' + ev + '", ' + f + ');';
const HELLO_CODE = (l) => [Q_NAME, Q_HELLO].concat(greetFn(l), [listenN('input', 'greet')]);
// Прогон: spec — [{ type: 'Ali' }, { erase: 1 }, { click: 'clear' }] (ключ страницы у click).
function runSer(code, P, spec) {
  const ix = ixOf(P, P.inp);
  const acts = dom6Series(ix, (spec || []).map((x) => (x.click ? { click: ixOf(P, x.click) } : x)));
  return domTrace6(code, P.pg, 'script.js', { clicks: acts });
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
// «Расчёт» чтения value: nameInp.value → "Kod"; сложение с числом; Number(); проверка === "".
function valCalc(ln, val) {
  let m;
  if ((m = /\bNumber\(([A-Za-z_$][\w$]*)\.value\)\s*\+\s*(\d+)/.exec(ln))) { const v = val(m[1]); const nv = v === '' ? 0 : Number(v); return ['Number(' + m[1] + '.value) + ' + m[2], 'Number("' + v + '") + ' + m[2], nv + ' + ' + m[2], String(nv + Number(m[2]))]; }
  if ((m = /\b([A-Za-z_$][\w$]*)\.value\s*\+\s*(\d+)/.exec(ln))) { const v = val(m[1]); return [m[1] + '.value + ' + m[2], '"' + v + '" + ' + m[2], '"' + v + m[2] + '"']; }
  if ((m = /\b([A-Za-z_$][\w$]*)\.value\s*===\s*""/.exec(ln))) { const v = val(m[1]); return [m[1] + '.value === ""', '"' + v + '" === ""', String(v === '')]; }
  if ((m = /\b([A-Za-z_$][\w$]*)\.value\b(?!\s*=[^=])/.exec(ln))) return [m[1] + '.value', '"' + val(m[1]) + '"'];
  return [];
}
const Hisob = ({ code, tr, A }) => {
  const pick = usePick();
  const st = A && A.k && tr ? tr.steps[A.k - 1] : null;
  let s = [];
  if (st && !st.clickMark && st.line > 0 && !A.errLine && !A.scanning) {
    const ln = String(code[st.line - 1] || '');
    const val = (nm) => { const b = (A.mem || []).find((x) => x.name === nm && isDomEl(x.val)); const ix = b ? b.val.n.ix : null; return ix != null && A.vals6 && Object.prototype.hasOwnProperty.call(A.vals6, ix) ? A.vals6[ix] : ''; };
    s = /\.value\b/.test(ln) && !/addEventListener/.test(ln) && !/\.value\s*=[^=]/.test(ln) ? valCalc(ln, val) : domCalc5(code, tr, A.k, pick);
  }
  return s.length ? <JsCalc steps={s} cls="j9-calc" noTruthy /> : null;
};
const conItems = (list, pick) => (list || []).map((x) => (x.type === 'more' ? { type: 'more', text: pick(jeFill(JE_UI.more, { n: x.n })), line: x.line } : x.inf && x.why === 'loop' ? { type: 'stop', text: pick(JE_UI.loopStop), line: x.line } : x));
// Окно Chrome: страница с настоящим полем (live — ученик печатает сам), DevTools Elements | Konsol | Hodisalar, «Память» и слушатели.
function PageSide6({ P, A, live, st }) {
  const pick = usePick();
  const A2 = A ? Object.assign({}, A, { rows5: A.rows6 }) : null;
  const [tab, setTab] = useDevTab5(A2);
  const S = (A && A.w4) || {};
  const page0 = A && A.tx ? domPageTx(P.pg, A.tx) : P.pg;
  const page = A && A.vals6 ? dom6Page(page0, A.vals6) : page0;
  const chg = A ? (A.ev4 || []).map((e) => e.ix).concat(A.chg ? [A.chg.ix] : []) : null;
  const V = Object.assign({ found: [], fidx: null, hot: A ? A.hot : null, chg, tlab: pick(UI.target), ids: true }, st || {});
  const html = dom4PageHtml(page, S, V);
  const rows = (A && A.rows6) || [];
  const last = rows.length ? rows[rows.length - 1] : null;
  const on = live && live.on;
  return (
    <div className="j13-side j14b-side j27-side j28-side">
      <DomWin5 title={P.title} frame={<DomFrame6 html={html} css={P.css.join('\n')} cls={on ? '' : 'je6-ro'} onLive={on || null} cur={!on && last ? last.ix : null} press={rows.length} resetKey={live ? live.reset : 0} blurKey={live ? live.blur : 0} />}
        els={<DomEls page={page0} S={S} ev={A ? A.ev4 : null} hot={A ? A.hot : null} />}
        items={conItems(A ? A.shown : [], pick)} empty={UI.conEmpty} found={null} tab={tab} onTab={setTab}
        labels={{ el: UI.elements, con: UI.colOut, clk: UI.events }} rows={rows} journal={<Dom6Journal rows={rows} empty={UI.clickNo} />} waiting={!!(A && A.wait5)} />
      <DomMem2 mem={A ? A.mem : []} reads={A ? A.reads : null} />
      <Dom6Vals mem={A ? A.mem : []} vals={A ? A.vals6 : null} page={P.pg} />
      <Dom5Ls page={page0} ls={A ? A.ls5 : []} />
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
function stopAt(T, at) {
  if (at === 'main') return n0(T);
  if (at === 'end' || !at) return T.n;
  const c = (T.clicks5 || []).find((x) => x.n === at.c);
  return c ? (at.e ? c.st1 : c.st0 + 1) : T.n;
}
// Таблица ввода: по строке на событие input; первый столбец — что в поле на самом деле; «ожидается» считает вызывающий.
const valShown = (v, pick) => (v === '' || v == null ? pick(UI.emptyField) : v);

// ── S2, S4 · SHOW: фазы — код и серия ввода; остановки по шагам и реплики steps[n] (без речи не дольше ~6 с) ──────────────────
// phases[i]: { pg, code: (l) => строки, spec, stops: [{ at, say: [n], poses }], ms }.
function Show28({ p, id, d }) {
  const pick = usePick();
  const lang = useLang();
  const c = C[id];
  const PH = { hello: useLessonPage('hello'), lvl: useLessonPage('lvl') };
  const phases = d.phases;
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const codes = useMemo(() => phases.map((ph) => ph.code(lang)), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const trs = useMemo(() => phases.map((ph, i) => runSer(codes[i], PH[ph.pg], ph.spec(lang))), [PH.hello, PH.lvl, codes]); // eslint-disable-line react-hooks/exhaustive-deps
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
  const P = PH[phases[ph].pg];
  const A = k === 0 ? null : domView6(T, k, s, code);
  const lines = codeLines(code, A, () => ({ cls: k === 0 ? ' j2-dim' : '' }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <Scene cls={'j27-show j27-' + id} left={<>
          <Runs phases={phases} ph={ph} pick={pick} />
          <KzCode key={ph} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {A ? <Hisob code={code} tr={T} A={A} /> : null}
        </>} right={<PageSide6 P={P} A={A} />} />
      </Sheet>
    </StageB>
  );
}
const S2_D = { phases: [
  { pg: 'hello', code: HELLO_CODE, spec: (l) => [{ type: O('kodi', l) }, { erase: 1 }], ms: 0.55,
    stops: [{ at: 'main', say: [0], poses: ['explain'] }, { at: { c: 1, e: 1 }, say: [1], poses: ['point'] }, { at: { c: 4, e: 1 }, say: [2], poses: ['smile'] }, { at: { c: 5, e: 1 }, say: [3], poses: ['wonder'] }] }
] };
const S4_D = { phases: [
  { pg: 'hello', code: () => [Q_NAME, 'function check() {', '  console.log(nameInp.value === "");', '}', listenN('input', 'check')], spec: (l) => [{ type: O('oneLetter', l) }, { erase: 1 }], ms: 0.7,
    stops: [{ at: { c: 2, e: 1 }, say: [0], poses: ['explain'] }] },
  { pg: 'lvl', code: (l) => ['let lvl = document.querySelector("#lvl");', 'let next = document.querySelector("#next");', 'function show() {', '  next.textContent = "' + O('nextLvl', l) + '" + (lvl.value + 1);', '}', 'lvl.addEventListener("input", show);'], spec: (l) => [{ type: O('two', l) }], ms: 0.8,
    stops: [{ at: { c: 1, e: 1 }, say: [1], poses: ['wonder'] }] },
  { pg: 'lvl', code: (l) => ['let lvl = document.querySelector("#lvl");', 'let next = document.querySelector("#next");', 'function show() {', '  next.textContent = "' + O('nextLvl', l) + '" + (Number(lvl.value) + 1);', '}', 'lvl.addEventListener("input", show);'], spec: (l) => [{ type: O('two', l) }], ms: 0.8,
    stops: [{ at: { c: 1, e: 1 }, say: [2], poses: ['smile'] }] },
  { pg: 'hello', code: () => [Q_NAME, 'let clearBtn = document.querySelector("#clear");', 'function clear() {', '  nameInp.value = "";', '}', 'clearBtn.addEventListener("click", clear);'], spec: (l) => [{ type: O('ali', l) }, { click: 'clear' }], ms: 0.8,
    stops: [{ at: { c: 4, e: 1 }, say: [3], poses: ['explain'] }] }
] };

// ── S1 · HOOK «Поле молчит»: напиши в поле (страница не меняется) → код Коди с value → запуск (поле пустеет) → напиши ещё раз → загадка ──
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const lang = useLang();
  const P = useLessonPage('hello');
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const code = useMemo(() => [Q_NAME, Q_HELLO, 'hello.textContent = "' + O('helloPre', lang) + '" + nameInp.value + "!";'], [lang]);
  const [stage, setStage] = useState(solved ? 3 : 0);   // 0 — пишет до кода, 1 — запуск, 2 — пишет после запуска, 3 — готово
  const [tr, setTr] = useState(() => (solved ? runSer(code, P, []) : null));
  const [running, setRunning] = useState(false);
  const [runN, setRunN] = useState(0);
  const [blurK, setBlurK] = useState(0);
  const inputs = useRef(0), gate = useRef(-1), tm = useRef(null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.riddle : c.say[0], pose: solved ? 'wonder' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || stage === 3, spoken);
  const An = useDomAnim6(running ? tr : null, 'run' + runN, 560, 200, code);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => {
    if (!running || An.fresh) return;
    setRunning(false); setStage(2);
    sayNow(c.say[2], 'smile');
  }, [running, An.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const onLive = (e) => {
    if (!canTap || (e.k !== 'ch' && e.k !== 'er') || (stage !== 0 && stage !== 2)) return;
    inputs.current += 1;
    if (gate.current === stage) return;
    gate.current = stage;
    if (stage === 0) {
      tm.current = setTimeout(() => { setStage(1); sayNow(c.say[1], 'explain'); }, reduceMotion() ? 100 : 900);
      return;
    }
    tm.current = setTimeout(() => {
      setBlurK((x) => x + 1); setStage(3);
      put({ done: true });
      log({ screenId: 's1', type: 'hook-type', correct: true, firstTry: true, attempts: 2, hints: 0, depth: 0, inputs: inputs.current });
      sayNow(c.riddle, 'wonder');
    }, reduceMotion() ? 100 : 900);
  };
  const run = () => {
    if (!canTap || stage !== 1 || running) return;
    setTr(runSer(code, P, [])); setRunN((x) => x + 1); setRunning(true);
  };
  const A = running ? An : tr ? domView6(tr, tr.n, -1, code) : null;
  const showCode = stage >= 1;
  const ask = stage === 0 ? c.ask[0] : stage === 1 ? c.ask[1] : stage === 2 ? c.ask[2] : c.askDone;
  const liveOn = stage === 0 || stage === 2;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} />
        <Scene cls={'j27-hook' + (stage === 0 ? ' j27-solo' : '')} left={!showCode ? null : <>
          <KzCode lines={codeLines(code, running ? An : stage >= 2 ? A : null, () => ({ cls: !running && stage <= 1 ? ' j2-dim' : '' }))} cls="kz-code-sm j1-js j1-num" />
          {running || stage >= 2 ? <Hisob code={code} tr={tr} A={A} /> : null}
        </>} right={<PageSide6 P={P} A={A} live={{ on: liveOn ? onLive : null, reset: runN, blur: blurK }} />} />
        {stage === 1 && !running ? <RunBar onRun={run} ready canTap={canTap} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S3 · PREDICT «Что будет на странице?»: три раунда, варианты — мини-страницы; R1 — разгадка ─────────────────────────────────
const S3_MS = 520, S3_SCAN = 200;
function s3Rounds(l) {
  const ali = O('ali', l), pre = O('helloPre', l), start = O('helloStart', l), ch = O('changes', l);
  const T = (nm) => pre + nm + '!';
  const sayCode = [Q_NAME, Q_HELLO, 'hello.textContent = "' + pre + '" + nameInp.value + "!";'];
  const cnt = (f) => [Q_NAME, 'let chg = document.querySelector("#chg");', 'let n = 0;', 'function count() {', '  n++;', '  chg.textContent = "' + ch + '" + n;', '}', listenN(f, 'count')];
  return [
    { page: 'hello', code: sayCode, spec: [{ type: ali }], a: 1, cap: { s: ali },
      opts: [{ t: T(ali), k: 'kodi' }, { t: T('') }, { err: true, k: 'err' }, { t: T(ali[0]), k: 'first' }],
      twin: { page: 'hellok', code: sayCode, spec: [{ type: ali }], a: 0, cap: { s: ali }, opts: [{ t: T('Kodi') }, { t: T('Kodi' + ali) }, { t: T(ali) }, { err: true }] } },
    { page: 'cnt', code: cnt('input'), spec: [{ type: ali }, { erase: 1 }], a: 2, cap: { s: ali, n: 1 },
      opts: [{ t: ch + '1', k: 'once' }, { t: ch + '3', k: 'letters' }, { t: ch + '4' }, { err: true, k: 'err2' }],
      twin: { page: 'cnt', code: cnt('input'), spec: [{ type: O('ok', l) }, { erase: 2 }], a: 0, cap: { s: O('ok', l), n: 2 }, opts: [{ t: ch + '4' }, { t: ch + '2' }, { t: ch + '3' }, { err: true }] } },
    { page: 'hello', code: [Q_NAME, Q_HELLO].concat(greetFn(l), [listenN('Input', 'greet')]), spec: [{ type: ali }], a: 1, cap: { s: ali },
      opts: [{ t: T(ali), k: 'works' }, { t: start }, { t: T(''), k: 'empty3' }, { err: true, k: 'err3' }],
      twin: { page: 'hello', code: [Q_NAME, Q_HELLO].concat(greetFn(l), [listenN('oninput', 'greet')]), spec: [{ type: ali }], a: 0, cap: { s: ali }, opts: [{ t: start }, { t: T(ali) }, { t: T('') }, { err: true }] } }
  ];
}
function MiniPage({ o }) {
  if (o.err) return <span className="j28-mini is-err"><span>Uncaught TypeError</span></span>;
  return <span className="j28-mini"><span>{o.t}</span></span>;
}
function S3({ p }) {
  const c = C.s3;
  const pick = usePick();
  const log = useLog();
  const lang = useLang();
  const PM = { hello: useLessonPage('hello'), hellok: useLessonPage('hellok'), cnt: useLessonPage('cnt') };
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
  const tr = useMemo(() => runSer(code, P, R.spec), [P, code.join('|'), JSON.stringify(R.spec)]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim6(ans != null ? tr : null, r, S3_MS, S3_SCAN, code);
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
      const key = R.opts[i].k;
      m = R.isTwin ? joinL(c.twinNo, R.why) : (R.why ? joinL(R.no[key], R.why) : R.no[key]);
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
  const cap = fillL(R.cap.n != null ? UI.afterErase : UI.afterTyping, { s: R.cap.s, n: R.cap.n });
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j28-s3 j27-s3' + (ans != null ? ' is-ans' : ' is-norun')} left={<>
          <Dots RS={RS} r={r} done={ans != null} />
          <KzCode key={r} lines={codeLines(code, AA)} cls="kz-code-sm j1-js j1-num" />
          {AA ? <Hisob code={code} tr={tr} A={A} /> : null}
          <Goal text={cap} />
          <div className={'j1-opts j7-opts j14b-opts j28-opts' + (ans != null ? ' is-answered' : '')}>
            {R.opts.map((o, i) => (
              <button key={r + ':' + i} type="button" data-v={'o' + i} disabled={!canTap || ans != null || solved} onClick={() => tap(i)}
                className={'j1-opt j7-opt kz-a-drop' + (done && i === R.a ? ' is-ok' : '') + (done && ans === i && i !== R.a ? ' is-bad' : '') + (!done && ans === i ? ' is-chosen' : '')} translate="no">
                <MiniPage o={o} />
              </button>
            ))}
          </div>
        </>} right={<PageSide6 P={P} A={AA} />} />
      </Sheet>
    </StageB>
  );
}
