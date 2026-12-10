// =============================================================================
// ЭКРАНЫ УРОКА 11 КУРСА JAVASCRIPT «else if: много веток» (облик «Редактор», 02.12.2026).
// Основа — урок 5 (tools/js5/j5-screens.jsx): помощники, RunShow, Predict с близнецами, GapTask, вывод.
// Своё: крючок «две медали», предсказание цепочки (код запускается после любого ответа), задание с полем и «показом
// провала» (в строке let — первое значение, на котором проверка не прошла), порядок сундуков (OrderCards), почини код
// (строка → исправление, FixLine), три пути для жизней (OwnLadder), вывод.
// =============================================================================
const sp1 = () => <span className="c1-sp">{' '}</span>;
const spaced1 = (parts) => (parts || []).map((x) => (x === ' ' ? sp1() : x));
const codeLine = (k, parts, extra) => Object.assign({ k, d: 0, place: k, parts: spaced1(parts) }, extra || {});
const CYR_JS = L3("Harflar kirillchada yozilganga o'xshaydi. JavaScript buyruqlari lotin harflarida yoziladi: klaviaturani ingliz tiliga almashtiring.",
  'Похоже, буквы набраны по-русски. Команды JavaScript пишут английскими буквами: переключи клавиатуру на EN.',
  'Looks like some letters are Cyrillic. JavaScript commands use English letters: switch your keyboard to EN.');
const hasCyr = (s) => /[Ѐ-ӿ]/.test(String(s || '').replace(/(["'`]).*?\1/g, ''));
const HELP_CODE = L3('Namuna', 'Образец', 'Example');
function HelpCode({ code }) {
  const pick = usePick();
  return <div className="kz-helpcode" translate="no"><span>{pick(HELP_CODE)}</span><code>{code}</code></div>;
}
function useShowHelp(help) {
  const lad = useKzLadder(!!(help && help.length));
  const num = (k) => { const o = {}; LANGS.forEach((l) => { o[l] = k + '/' + help.length + ' · ' + (help[k - 1][l] !== undefined ? help[k - 1][l] : help[k - 1].ru); }); return o; };
  if (!help || !help.length) return { now: null, next: null };
  return { now: lad.lv > 0 ? num(Math.min(lad.lv, help.length)) : null, next: help[Math.min(lad.lv, help.length - 1)] };
}
const shake = (set, k) => { set(k); setTimeout(() => set(null), 700); };
const praiseAt = (x, r) => (Array.isArray(x) ? x[r % x.length] : x);
// Раунды с близнецом (s3; из уроков 4–5): промах в раунде с полем twin вставляет после него похожий раунд.
function useTwins(rounds) {
  const [q, setQ] = useState(rounds);
  const added = useRef({});
  const add = (r) => {
    const R = q[r];
    if (!R || !R.twin || added.current[r]) return false;
    added.current[r] = true;
    setQ((x) => x.slice(0, r + 1).concat([Object.assign({ isTwin: true }, R.twin)], x.slice(r + 1)));
    return true;
  };
  return { q, add };
}
const arrOf = (pick, x) => (Array.isArray(x) ? x : pick(x));
function RunBar({ onRun, ready, canTap, label }) {
  const pick = usePick();
  return (
    <div className="keys j1-runbar" translate="no">
      <button type="button" className={'key-b key-go' + (ready ? ' is-ready' : '')} disabled={!canTap} onClick={onRun}><svg width="0.8em" height="0.8em" viewBox="0 0 10 10" aria-hidden="true" style={{ verticalAlign: "-.05em" }}><path d="M2 1l7 4-7 4z" fill="currentColor" /></svg> {pick(label || UI.run)}</button>
    </div>
  );
}
// Та же причина ещё раз: через раз к тексту дописывается невидимый U+200B, и панель открывается снова.
const zwOdd = (m, n) => { if (!m || typeof m !== 'object' || n % 2 === 0) return m; const o = {}; for (const k in m) o[k] = m[k] + '​'; return o; };
function useRunTask(hints) {
  const lad = useKzLadder(true);
  const [msg, setMsg] = useState(null);
  const st = useRef({ tries: 0, misses: 0 });
  return {
    lad, msg, setMsg, st,
    miss: (m, sayNow) => { st.current.tries += 1; st.current.misses += 1; sfx('soft', true); setMsg(zwOdd(m, st.current.misses)); sayNow(m, 'think'); if (st.current.misses >= 2) lad.bump(); },
    hit: () => { st.current.tries += 1; setMsg(null); },
    now: () => msg || hintAt(lad.lv, hints),
    next: () => hintAt(Math.min(3, lad.lv + 1), hints),
    logRec: (id, type, extra) => Object.assign({ screenId: id, type: type, correct: true, firstTry: st.current.misses === 0, attempts: st.current.tries, hints: lad.asked.current, depth: lad.lv }, extra || {})
  };
}
const gapOf = (k, ty, setMsg, onEnter, ph, label, max, led, wide) => (
  <span key={k} className={'kz-gap c1-slot' + (wide ? ' j1-wide' : '') + (led ? ' kz-gap-led' : '')}>
    <InlineInput value={ty.val} onChange={(x) => { ty.setVal(x); setMsg(null); }} inputRef={ty.inputRef} onEnter={onEnter} placeholder={ph} label={label} max={max} />
  </span>
);
const codeOfL = (pick, x) => (Array.isArray(x) ? x : pick(x));
function gapLine(k, tpl, gap, extra) {
  const [a, b] = tpl.split('¤');
  const rk = (list, pre) => list.map((x, i) => (React.isValidElement(x) ? React.cloneElement(x, { key: pre + i }) : x));
  const pa = a.trim() ? rk(jsParts(a.trim()), 'a') : [];
  if (a.trim() && /\s$/.test(a)) pa.push(' ');
  const pb = b.trim() ? rk(jsParts(b.trim()), 'b') : [];
  if (b.trim() && /^\s/.test(b)) pb.unshift(' ');
  return codeLine(k, pa.concat([gap]).concat(pb), Object.assign({ d: indOf(tpl), cls: 'is-hl j1-line' }, extra || {}));
}
const ranLine = (t, n) => ranLines(t).indexOf(n) >= 0;
const ASSIGN_RE = /(^|[^=!<>])=([^=]|$)/;

// ── КОД УРОКА: строки консоли — на языке урока (OUT); код каждого языка — свой.
const outL = (k, l) => (OUT[k][l] !== undefined ? OUT[k][l] : OUT[k].ru);
const logL = (k, l) => '  console.log("' + outL(k, l) + '");';
const byLang = (fn) => L3(fn('uz'), fn('ru'), fn('en'));
// Цепочка медалей (s2–s4, s7): строка 4 — else if или своя (поломка s7).
// Цепочка из четырёх веток S6 (с бронзой); line6 — строка шестая (номер 6).
const bronzeCode = (v, line6) => byLang((l) => ['let score = ' + v + ';', 'if (score > 100) {', logL('gold', l), '} else if (score > 50) {', logL('silver', l), line6 || '} else if (score > 20) {', logL('bronze', l), '} else {', logL('again', l), '}']);
const medalCode = (v, line4) => byLang((l) => ['let score = ' + v + ';', 'if (score > 100) {', logL('gold', l), line4 || '} else if (score > 50) {', logL('silver', l), '} else {', logL('again', l), '}']);
// Строки кода с ходом выполнения; у строки else if, чей вопрос не задавался, — серая метка «so'ralmadi».
const UNASK = (pick) => <span key="ua" className="j6-ulab">{pick(UI.unchecked)}</span>;
function runLines(code, A, pick, extra) {
  return code.map((t, i) => {
    const n = i + 1;
    const ex = extra ? extra(i) : {};
    const cls = (A ? execCls(A, n) : '') + (ex.cls || '');
    const o = Object.assign({}, ex, { cls });
    if (A && A.unasked && A.unasked[n] && !A.errLine) return codeLine('l' + i, jsParts(String(t).trim()).concat([' ', UNASK(pick)]), Object.assign({ d: indOf(t) }, o));
    return jsL('l' + i, 0, t, o);
  });
}

// =============================================================================
// S1. КРЮЧОК — два if подряд: одному игроку две медали. Загадка.
// =============================================================================
const S1_CODE = byLang((l) => ['let score = 150;', 'if (score > 100) {', logL('gold', l), '}', 'if (score > 50) {', logL('silver', l), '}']);
function S1({ p }) {
  const pick = usePick();
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const code = pick(S1_CODE);
  const [tr, setTr] = useState(solved ? jsTrace(code) : null);
  const [runN, setRunN] = useState(0);
  const A = useTraceAnim(tr, runN);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.riddle : c.say, pose: solved ? 'curious' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const run = () => {
    if (!canTap || tr) return;
    const t = jsTrace(code);
    sfx('pop', true); setTr(t); setRunN((x) => x + 1);
    tm.current = setTimeout(() => {
      sfx('win', true); put({ done: true });
      log({ screenId: 's1', type: 'hook', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
      sayNow(c.two, 'wonder'); say(c.riddle, 'curious');
    }, (t.n + 1) * 560 * (reduceMotion() ? 0.05 : 1) + 200);
  };
  const done = solved || !!(tr && !A.fresh);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.askDone : c.ask} />
        <div className="kz-scene j1-scene j1-pair">
          <div className="kz-col">
            <KzCode lines={runLines(code, tr ? A : null, pick)} cls="kz-code-sm j1-js j1-num" />
            {tr ? <JsCalc steps={condCalc(code, tr, A.k)} /> : null}
          </div>
          <div className="kz-col"><JsSide anim={tr ? A : null} mem={[]} items={[]} /></div>
        </div>
        {!tr ? <RunBar onRun={run} ready={canTap} canTap={canTap} /> : null}
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ — цепочка if / else if / else, два запуска; Коди говорит на остановках (stops — после скольких шагов).
// =============================================================================
function RunShow({ p, id, phases }) {
  const pick = usePick();
  const c = C[id];
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const codes = phases.map((ph) => codeOfL(pick, ph.code));
  const trs = useMemo(() => codes.map((cd) => jsTrace(cd)), [codes.map((x) => x.join('|')).join('#')]); // eslint-disable-line react-hooks/exhaustive-deps
  const last = phases.length - 1;
  const [ph, setPh] = useState(solved ? last : 0);
  const [k, setK] = useState(solved ? 99 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say, pose: 'explain' }]);
  const ms = reduceMotion() ? 0.1 : 1;
  const steps = [];
  let si = 0;
  phases.forEach((pl, i) => {
    const n = trs[i].n;
    steps.push({ act: () => { setPh(i); setK(0); } });
    steps.push({ wait: 500 * ms });
    let from = 1;
    (pl.stops || [n]).forEach((stop, j) => {
      for (let s = from; s <= stop; s += 1) { const ss = s; steps.push({ act: () => { sfx(trs[i].steps[ss - 1] && trs[i].steps[ss - 1].cond != null ? 'blip' : 'pop', true); setK(ss); } }); steps.push({ wait: 700 * ms }); }
      from = Math.max(from, stop + 1);
      steps.push({ say: [{ text: c.steps[si], pose: (pl.poses && pl.poses[j]) || pl.pose || 'point' }] });
      si += 1;
    });
    if (from <= n) for (let s = from; s <= n; s += 1) { const ss = s; steps.push({ act: () => setK(ss) }); steps.push({ wait: 650 * ms }); }
    steps.push({ act: () => setK(99) });
  });
  steps.push({ act: () => put({ done: true }) });
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = codes[ph];
  const tr = trs[ph];
  const A = traceView(tr, k);
  const lines = runLines(code, k === 0 ? null : A, pick, (i) => ({ cls: (k === 0 ? ' j2-dim' : '') + (ph > 0 && i === 0 && k === 0 ? ' is-new' : '') }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene j1-scene j1-pair">
          <div className="kz-col">
            {phases.length > 1 ? <span className="j5-runs">{phases.map((x, i) => <i key={i} className={i < ph ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(UI.runN)} {i + 1}</i>)}</span> : null}
            <KzCode key={ph} lines={lines} cls="kz-code-sm j1-js j1-num" />
            <JsCalc steps={k ? condCalc(code, tr, A.k) : []} />
          </div>
          <div className="kz-col"><JsSide mem={A.mem} items={A.shown} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}
const S2 = ({ p }) => <RunShow p={p} id="s2" phases={[{ code: medalCode(80), stops: [2, 4, 4], poses: ['point', 'smile', 'explain'] }, { code: medalCode(30), stops: [3, 4], poses: ['explain', 'smile'] }]} />;

// =============================================================================
// S3. ПРЕДСКАЗАНИЕ — какая медаль? Код запускается после любого ответа. Промах → причина, затем близнец (цепочка
//   stars); промах в близнеце → его разбор, раунд засчитан «с помощью». Третья ступень помощи открывает «Расчёт».
// =============================================================================
const S3_KEYS = ['gold', 'silver', 'both', 'again'];
const twinCode = (v) => byLang((l) => ['let stars = ' + v + ';', 'if (stars > 7) {', logL('champ', l), '} else if (stars > 4) {', logL('good', l), '} else {', logL('train', l), '}']);
function S3({ p }) {
  const pick = usePick();
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const tw = useTwins(c.rounds);
  const RS = tw.q;
  const [r, setR] = useState(solved ? c.rounds.length - 1 : 0);
  const [ans, setAns] = useState(solved ? c.rounds[c.rounds.length - 1].a : null);
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const misses = useRef(0), helped = useRef(0), twins = useRef(0), taps = useRef(0), twinMiss = useRef(0), missR = useRef({});
  const lad = useKzLadder(!solved);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = RS[r];
  const code = pick(R.isTwin ? twinCode(R.v) : medalCode(R.v));
  const opts = arrOf(pick, R.isTwin ? c.rounds[0].twin.opts : c.opts);
  const tr = useMemo(() => jsTrace(code), [r, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useTraceAnim(ans != null ? tr : null, r);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const hints = [c.hint1, c.hint2, c.hint3];
  const tap = (i) => {
    if (!canTap || solved || ans != null) return;
    const ok = i === R.a;
    taps.current += 1;
    setAns(i);
    let m;
    if (ok) { sfx('ok', true); setMsg(null); m = R.why; }
    else {
      misses.current += 1; helped.current += 1; sfx('soft', true); shake(setBad, i);
      missR.current[r] = true; if (R.isTwin) twinMiss.current += 1;
      if (misses.current >= 2) lad.bump();
      if (R.isTwin) m = R.why;
      else { m = (R.no && R.no[S3_KEYS[i]]) || R.why; if (tw.add(r)) twins.current += 1; }
      setMsg(zwOdd(m, misses.current));
    }
    const last = (ok || R.isTwin) && r === RS.length - 1;
    if (last) {
      put({ done: true });
      log({ screenId: 's3', type: 'predict-else-if', correct: twinMiss.current === 0, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: lad.lv, helped: helped.current > 0, rounds: c.rounds.length, twins: twins.current, twinMisses: twinMiss.current, solo: RS.filter((x, k) => !x.isTwin && !missR.current[k]).length });
      sayNow(joinL(m, c.ok), ok ? 'cheer' : 'smile');
      return;
    }
    if (ok) sayNow(joinL(praiseAt(c.right, r), m), 'smile');
    else sayNow(R.isTwin ? m : joinL(m, UI.twinNext), 'think');
    tm.current = setTimeout(() => { setR((x) => x + 1); setAns(null); }, reduceMotion() ? 300 : (tr.n + 1) * 560 + 3200);
  };
  const peek = ans == null && lad.lv >= 3 ? calcAt(code, tr, 2) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved ? null : (msg || hintAt(lad.lv, hints))} err={!!msg} />
        <div className="kz-scene j1-scene j1-pair j1-predict">
          <div className="kz-col">
            <span className="j1-dots">{RS.map((x, i) => <i key={i} className={(i < r || (i === r && ans != null) ? 'is-done' : i === r ? 'is-now' : '') + (x.isTwin ? ' j4x-twin' : '')} />)}</span>
            <KzCode key={r} lines={runLines(code, ans != null ? A : null, pick)} cls="kz-code-sm j1-js j1-num" />
            {ans != null ? <JsCalc steps={condCalc(code, tr, A.k)} /> : peek ? <JsCalc steps={peek} still /> : null}
            <div className={'j1-opts j6-opts4' + (ans != null ? ' is-answered' : '')} key={'o' + r}>
              {opts.map((o, i) => (
                <button key={i} type="button" data-v={'o' + i} disabled={!canTap || solved || ans != null}
                  className={'j1-opt kz-a-drop' + (ans != null && i === R.a ? ' is-ok' : '') + (bad === i || (ans === i && i !== R.a) ? ' is-bad' : '')} onClick={() => tap(i)} translate="no">{o}</button>
              ))}
            </div>
          </div>
          <div className="kz-col"><JsSide anim={ans != null ? A : null} mem={[]} items={[]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// ЗАДАНИЕ С ПОЛЕМ (s4, s6) — строка с полем ¤; «Запустить»; проверка прогонами — check(v, t, codeOf) →
//   null (верно) или { m, at, rows }: m — причина, at — значение первой строки, на котором проверка не прошла (его
//   прогон и показывается: меняется только строка let), rows — строки таблицы прогонов.
// =============================================================================
function GapTask({ p, id, tpl, gapAt, check, keys, max, example, type, ready, setLet, col, rowsOf, cls }) {
  const pick = usePick();
  const c = C[id];
  const log = useLog();
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const ty = useTagTyping({ max: max || 30 });
  const [ok, setOk] = useState(solved);
  const [runN, setRunN] = useState(0);
  const base = pick(tpl);
  const codeOf = (v) => base.map((l) => l.replace('¤', v));
  const [cv, setCv] = useState(solved ? rec.v : null);
  const [shown, setShown] = useState(solved ? codeOf(rec.v) : null);
  const [tr, setTr] = useState(solved ? jsTrace(codeOf(rec.v)) : null);
  const [rows, setRows] = useState(solved && rowsOf ? rowsOf(rec.v, codeOf) : null);
  const A = useTraceAnim(tr, runN);
  const T = useRunTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led = useIdleLed(canTap && !ok && !ty.val, 0);
  const show = (code) => { setShown(code); setTr(jsTrace(code)); setRunN((x) => x + 1); };
  const run = () => {
    if (!canTap || ok) return;
    const v = gapAnswer(ty.val);
    if (!v) { T.miss(c.msgs.empty, sayNow); return; }
    const t = jsTrace(codeOf(v));
    setCv(v);
    if (hasCyr(v)) { show(codeOf(v)); setRows(null); T.miss(CYR_JS, sayNow); return; }
    const res = check(v, t, codeOf);
    setRows(res && res.rows ? res.rows : null);
    show(res && res.at != null ? codeOf(v).map((l, i) => (i === 0 ? setLet(res.at) : l)) : codeOf(v));
    if (res && res.m) { T.miss(res.m, sayNow); return; }
    if (rowsOf) setRows(rowsOf(v, codeOf));
    T.hit(); sfx('win', true); setOk(true); put({ done: true, v: v });
    log(T.logRec(id, type));
    sayNow(c.ok, 'cheer');
  };
  const lines = (shown || base).map((t, i) => {
    if (i === gapAt && !ok) return gapLine('l' + i, base[i], gapOf('g', ty, T.setMsg, run, c.ph || L3('…', '…', '…'), c.ask, max || 30, led, true), { cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) });
    return null;
  });
  const rest = runLines(shown || base, tr ? A : null, pick, (i) => ({ cls: tr ? '' : (i > gapAt ? ' j2-dim' : '') }));
  const all = lines.map((x, i) => x || rest[i]);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair' + (cls ? ' ' + cls : '')}>
          <div className="kz-col">
            {c.goal ? <div className="j5-rule">{pick(c.goal)}</div> : null}
            <KzCode lines={all} cls="kz-code-sm j1-js j1-num" />
            {tr && !jsErr(tr.items) ? <JsCalc steps={lastCalc(shown, tr, A.k)} /> : null}
            {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(example)} /> : null}
          </div>
          <div className="kz-col">
            {rows ? <RunTable rows={rows} col={col} /> : null}
            {rows ? <JsOut anim={tr ? A : null} items={[]} empty={UI.conEmpty} /> : <JsSide anim={tr ? A : null} mem={[]} items={[]} />}
          </div>
        </div>
        {!ok ? <KeyRow keys={keys} ty={ty} canTap={canTap} onCheck={run} ready={ready ? ready(ty.val) : ty.val.trim().length > 0} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}
const scoreLet = (n) => 'let score = ' + n + ';';
// Ответ в пропуск: без «;», без «}» в начале и «{» в конце — их ученик мог дописать, как в строке выше.
const gapAnswer = (x) => JS_Q(x).trim().replace(/;$/, '').trim().replace(/^\}\s*/, '').replace(/\s*\{$/, '').trim();
const firstFail = (runs, wantOf) => runs.find((r) => !runOk(r, wantOf(r.v))) || null;

// S4. Впиши else if: слова в пропуск строки 4. Прогоны 150 / 80 / 30 — ровно одна нужная строка.
const S4_TPL = byLang((l) => ['let score = 80;', 'if (score > 100) {', logL('gold', l), '} ¤ (score > 50) {', logL('silver', l), '} else {', logL('again', l), '}']);
const S4 = ({ p }) => {
  const pick = usePick();
  const c = C.s4;
  const wantOf = (n) => pick(n > 100 ? OUT.gold : n > 50 ? OUT.silver : OUT.again);
  const check = (v, t, codeOf) => {
    if (/\(/.test(v)) return { m: c.msgs.withCond };
    const vs = v.trim().replace(/\s+/g, ' ');
    const lo = vs.toLowerCase();
    if (['else if', 'elseif', 'else', 'if'].indexOf(lo) >= 0 && vs !== lo) return { m: c.msgs.caps };
    if (lo === 'elseif') return { m: c.msgs.joined };
    if (lo === 'else') return { m: c.msgs.elseOnly };
    if (lo === 'if') return { m: c.msgs.ifOnly, at: 150 };
    const runs = runSet(() => codeOf(v), scoreLet, [150, 80, 30]);
    const bad = firstFail(runs, wantOf);
    if (jsErr(t.items) || bad) return { m: c.msgs.other, at: bad && !jsErr(t.items) ? bad.v : null };
    return null;
  };
  const rowsOf = (v, codeOf) => tblRows(runSet(() => codeOf(v), scoreLet, [150, 80, 30]), wantOf, pick);
  return <GapTask p={p} id="s4" tpl={S4_TPL} gapAt={3} check={check} rowsOf={rowsOf} col={UI.colScore} cls="j6-tblscene" keys={[]} max={16} example={c.example} type="write-else-if" setLet={scoreLet} ready={(x) => x.trim().length > 1} />;
};

// S6. Бронза: вся строка «else if (…)» по правилу «больше двадцати». Прогоны 60, 30, 20, 5, 21, 150; в таблице —
//   первые четыре и пятой строкой 21 или 150, если провал на них.
const S6_TPL = byLang((l) => ['let score = 30;', 'if (score > 100) {', logL('gold', l), '} else if (score > 50) {', logL('silver', l), '} ¤ {', logL('bronze', l), '} else {', logL('again', l), '}']);
const S6_VALS = [60, 30, 20, 5, 21, 150, 35, 45, 50];
const S6_HIDDEN = [21, 150, 35, 45, 50];
const S6 = ({ p }) => {
  const pick = usePick();
  const c = C.s6;
  const M = c.msgs;
  const wantOf = (n) => pick(n > 100 ? OUT.gold : n > 50 ? OUT.silver : n > 20 ? OUT.bronze : OUT.again);
  const bronze = pick(OUT.bronze);
  const rowsFor = (runs, fail) => tblRows(runs.filter((r) => S6_HIDDEN.indexOf(r.v) < 0 || (fail && fail.v === r.v)), wantOf, pick);
  const check = (v, t, codeOf) => {
    if (/^elseif/i.test(v)) return { m: M.joined };
    if (/^else\s*\(/i.test(v)) return { m: M.elseCond };
    const e = jsErr(t.items);
    if (e && /SyntaxError/.test(e.text)) return { m: /\bif\b(?!\s*\()/i.test(v) ? M.noParen : M.syntax };
    const runs = runSet(() => codeOf(v), scoreLet, S6_VALS);
    const fail = firstFail(runs, wantOf);
    const R = (n) => runs.find((x) => x.v === n);
    const B = (n) => R(n).lines.indexOf(bronze) >= 0;
    const out = (m) => ({ m, at: fail ? fail.v : null, rows: rowsFor(runs, fail) });
    if (ASSIGN_RE.test(v)) return out(M.assign);
    if (runs.some((x) => x.err && /is not defined/.test(x.err))) return { m: M.name, at: fail ? fail.v : null };
    const dbl = runs.find((x) => x.lines.length >= 2);
    if (dbl) return { m: fillL(M.two, { n: dbl.v }), at: dbl.v, rows: rowsFor(runs, dbl) };
    if (B(20) && !B(5)) return out(M.edge);
    if (B(5) && !B(30)) return out(M.dir);
    if (B(5)) return out(M.always);
    if (!B(30)) return out([35, 45, 50].some(B) ? M.high : M.never);
    if (!B(21)) return out(M.edge21);
    if (fail) return out(M.syntax);
    return null;
  };
  const rowsOf = (v, codeOf) => rowsFor(runSet(() => codeOf(v), scoreLet, S6_VALS), null);
  return <GapTask p={p} id="s6" tpl={S6_TPL} gapAt={5} check={check} rowsOf={rowsOf} col={UI.colScore} cls="j6-tblscene" keys={['(', ')', '>']} max={30} example={c.example} type="write-branch-rule" setLet={scoreLet} ready={(x) => x.trim().length > 6} />;
};

// =============================================================================
// S5. ПОРЯДОК СУНДУКОВ — у Коди порядок 10 → 100 → 300, за 500 монет выпал простой сундук. Ученик нажимает карточки
//   по порядку: первая — if, следующие — else if; третья встаёт сама. В конце — таблица прогонов 500 / 150 / 50 / 5.
// =============================================================================
const S5_CARDS = [{ n: 10, out: 'plainCh' }, { n: 100, out: 'goldCh' }, { n: 300, out: 'diamond' }];
const S5_ORDER = [300, 100, 10];
const S5_VALS = [500, 150, 50, 5];
const chestCode = (order, l, coins, open) => {
  const out = ['let coins = ' + (coins == null ? 500 : coins) + ';'];
  order.forEach((n, i) => { const cd = S5_CARDS.find((x) => x.n === n); out.push((i === 0 ? 'if' : '} else if') + ' (coins > ' + n + ') {'); out.push(logL(cd.out, l)); });
  if (!open) out.push('} else {', logL('noCh', l), '}');
  return out;
};
function S5({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s5;
  const log = useLog();
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [k, setK] = useState(solved ? 3 : 0);
  const [bad, setBad] = useState(null);
  const [ledK, setLedK] = useState(null);
  const T = useRunTask(c.hints);
  useEffect(() => { T.lad.clear(); }, [k]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'wonder' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || k >= 3, spoken);
  const kodi = useMemo(() => chestCode([10, 100, 300], lang), [lang]);
  const full = useMemo(() => chestCode(S5_ORDER, lang), [lang]);
  const tr = useMemo(() => (k >= 3 ? jsTrace(full) : k === 0 ? jsTrace(kodi) : null), [k, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useTraceAnim(tr, k);
  const posMiss = useRef({});
  const wantOf = (n) => pick(n > 300 ? OUT.diamond : n > 100 ? OUT.goldCh : n > 10 ? OUT.plainCh : OUT.noCh);
  const rows = k >= 3 ? tblRows(runSet(() => full, (n) => 'let coins = ' + n + ';', S5_VALS), wantOf, pick) : null;
  const tap = (n) => {
    if (!canTap || k >= 3) return;
    if (n !== S5_ORDER[k]) {
      const j = posMiss.current[k] || 0; posMiss.current[k] = j + 1;
      shake(setBad, n);
      const m = j === 0 ? (k === 0 ? (n === 10 ? c.miss.p1_10 : c.miss.p1_100) : c.miss.p2_10) : j === 1 ? c.hints[1] : c.hints[2];
      if (j >= 2) setLedK(k);
      T.miss(m, sayNow); return;
    }
    T.hit(); sfx('pop', true); setLedK(null);
    const nk = k + 1 >= 2 ? 3 : k + 1;
    setK(nk);
    if (nk >= 3) {
      sfx('win', true); put({ done: true });
      log(T.logRec('s5', 'order-branches', { missesByPlace: [posMiss.current[0] || 0, posMiss.current[1] || 0] }));
      sayNow(c.ok, 'cheer');
    }
  };
  let lines;
  if (k === 0 || k >= 3) lines = runLines(k === 0 ? kodi : full, A, pick);
  else {
    lines = runLines(chestCode(S5_ORDER.slice(0, k), lang, 500, true), null, pick, (i) => ({ cls: i >= 1 + (k - 1) * 2 ? ' is-new' : '' }));
    lines.push(codeLine('cur', [<span key="cur" className="j2-caret" aria-hidden="true" />], { cls: 'is-hl j1-line' }));
  }
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={k >= 3 ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={k >= 3 ? c.ok : c.ask} hint={k >= 3 ? null : T.now()} err={!!T.msg} />
        <div className="kz-scene j1-scene j1-pair j6-tblscene j6-s5">
          <div className="kz-col">
            <KzCode key={k === 0 ? 'kodi' : 'own'} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {k < 3 ? (
              <div className="j6-cards" translate="no">
                {S5_CARDS.map((cd) => {
                  const used = S5_ORDER.slice(0, k).indexOf(cd.n) >= 0;
                  const led = (T.lad.lv >= 3 || ledK === k) && cd.n === S5_ORDER[k];
                  return (
                    <button key={cd.n} type="button" data-v={'c' + cd.n} disabled={!canTap || used} onClick={() => tap(cd.n)}
                      className={'j6-card' + (used ? ' is-used' : '') + (bad === cd.n ? ' is-bad' : '') + (led ? ' is-led' : '')}>
                      <code>{jsParts('coins > ' + cd.n)}</code><i aria-hidden="true">→</i><span>{pick(OUT[cd.out])}</span>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
          <div className="kz-col">
            {rows ? <RunTable rows={rows} col={UI.colCoins} /> : null}
            <JsOut anim={tr ? A : null} items={[]} empty={UI.conEmpty} />
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. ПОЧИНИ КОД — 3 раунда: нажать сломанную строку 4 → под кодом три исправления (перемешаны) → код запускается.
//   Неверное исправление → причина и ступень помощи; варианты перемешиваются, строку нужно нажать снова.
//   Ступени: hint1 → hint2 → hint3Line (строка не найдена) / hint3 (варианты открыты).
// =============================================================================
const shuffled = (n) => { const a = Array.from({ length: n }, (x, i) => i); for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const last = c.rounds.length - 1;
  const [r, setR] = useState(solved ? last : 0);
  const [found, setFound] = useState(false);
  const [fix, setFix] = useState(solved ? 0 : null);
  const [okR, setOkR] = useState(solved);
  const [order, setOrder] = useState(() => shuffled(3));
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const [runN, setRunN] = useState(0);
  const lineMiss = useRef(0), fixMiss = useRef(0);
  const [waitNext, setWaitNext] = useState(false);
  const lad = useKzLadder(!solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'wonder' }]);
  useEffect(() => { lad.clear(); setMsg(null); if (r === 2 && !solved) sayNow(c.r3say, 'explain'); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = c.rounds[r];
  const at = R.at != null ? R.at : 3;
  const codeFor = (ln) => pick(R.bronze ? bronzeCode(R.v, ln) : medalCode(R.v, ln));
  const code = codeFor(fix != null ? R.fixes[fix][1] : R.bad);
  const tr = useMemo(() => jsTrace(code), [code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useTraceAnim(tr, r + ':' + runN);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  // Следующий раунд — когда кончился показ и Коди договорил пояснение why.
  useEffect(() => {
    if (!waitNext || !spoken) return;
    setWaitNext(false); setR((x) => x + 1); setOkR(false); setFound(false); setFix(null);
  }, [waitNext, spoken]); // eslint-disable-line react-hooks/exhaustive-deps
  const hints = [c.hint1, c.hint2, found ? c.hint3 : c.hint3Line];
  const say = (m, pose) => { setMsg(m ? zwOdd(m, lineMiss.current + fixMiss.current) : null); sayNow(m, pose); };
  const tapLine = (i) => {
    if (!canTap || solved || okR) return;
    if (i === at) {
      if (found) return;
      sfx('pop', true); setFound(true); setOrder(shuffled(3)); setMsg(null);
      return;
    }
    lineMiss.current += 1; shake(setBad, i); sfx('soft', true);
    const m = R.wrongLine && i === 3 ? R.wrongLine : (i > at && tr.syn ? c.below : c.wrong);
    say(m, 'think');
    if (lineMiss.current >= 2) lad.bump();
  };
  const pickFix = (j) => {
    if (!canTap || solved || okR || !found) return;
    const f = R.fixes[j];
    setFix(j); setRunN((x) => x + 1);
    if (f[0] === 'ok') {
      sfx('ok', true); setOkR(true); setMsg(null);
      const n = jsTrace(codeFor(f[1])).n;
      if (r === last) {
        put({ done: true });
        log({ screenId: 's7', type: 'fix-branch', correct: true, firstTry: lineMiss.current + fixMiss.current === 0, attempts: c.rounds.length + lineMiss.current + fixMiss.current, hints: lad.asked.current, depth: lad.lv, lineMisses: lineMiss.current, fixMisses: fixMiss.current });
        sayNow(joinL(joinL(praiseAt(c.right, r), R.why), c.ok), 'cheer');
        return;
      }
      sayNow(joinL(praiseAt(c.right, r), R.why), 'smile');
      tm.current = setTimeout(() => setWaitNext(true), reduceMotion() ? 300 : (n + 1) * 560 + 1200);
      return;
    }
    fixMiss.current += 1; sfx('soft', true);
    setFound(false);
    say(R.fixNo[f[0]], 'think');
    lad.bump();
  };
  const lines = runLines(code, A, pick, (i) => ({
    cls: (i === at && found && !okR ? ' is-hl j6-picked' : '') + (okR && i === at ? ' is-found' : '') + (bad === i ? ' is-bad' : '') + (lad.lv >= 3 && !found && !okR && i === at ? ' is-hl' : ''),
    onTap: canTap && !solved && !okR ? () => tapLine(i) : null, disabled: !canTap
  }));
  const ask = found && !okR ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || hintAt(lad.lv, hints))} err={!!msg} />
        <div className="kz-scene j1-scene j1-pair j6-s7">
          <div className="kz-col">
            <span className="j1-dots">{c.rounds.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            {r === 2 ? <div className="j5-rule kz-a-drop">{pick(c.goal3)}</div> : null}
            <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {found && !okR ? (
              <div className="j6-fixes" translate="no">
                {order.map((j) => (
                  <button key={r + ':' + j} type="button" data-v={'f' + R.fixes[j][0]} disabled={!canTap} onClick={() => pickFix(j)}
                    className={'j5-lineb kz-a-drop' + (lad.lv >= 3 && R.fixes[j][0] === 'ok' ? ' is-led' : '')}><code>{jsParts(R.fixes[j][1])}</code></button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="kz-col"><JsSide anim={A} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. ТРИ ПУТИ ДЛЯ ЖИЗНЕЙ — два поля: условие if и строка else if. Этап 1 — «Запустить»: прогоны 0, 1, 2, 3, 5
//   (ровно одна нужная строка), при ошибке в строке let — первое значение провала. Этап 2 — кнопки 0 1 2 3: загорается
//   строка карточки правила (плашка ветки). Готово — горят все три. Программа — в store.j6Prog.
// =============================================================================
const livesCode = (f1, f2, n, l) => ['let lives = ' + n + ';', 'if (' + f1 + ') {', logL('go', l), '} ' + f2 + ' {', logL('careful', l), '} else {', logL('over', l), '}'];
const S8_VALS = [0, 1, 2, 3, 5];
const S8_BR = ['top', 'mid', 'low'];
function S8({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s8;
  const M = c.msgs;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const t1 = useTagTyping({ max: 24 }), t2 = useTagTyping({ max: 30 });
  const [stage, setStage] = useState(solved ? 2 : 1);
  const [lit, setLit] = useState(solved ? { top: true, mid: true, low: true } : {});
  const [cv, setCv] = useState(solved ? rec.v : null);
  const [tr, setTr] = useState(solved ? jsTrace(livesCode(rec.v[0], rec.v[1], rec.v[2], lang)) : null);
  const [runN, setRunN] = useState(0);
  const A = useTraceAnim(tr, runN);
  const T1 = useRunTask(c.hints), T2 = useRunTask(c.hintsTry);
  const T = stage === 2 ? T2 : T1;
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const done = solved || !!(lit.top && lit.mid && lit.low);
  const canGo = useAdvanceGate(done, spoken);
  const busy = !!(tr && A.fresh);
  const led = useIdleLed(canTap && stage === 1 && !t1.val, 0);
  const wantOf = (n) => pick(n > 2 ? OUT.go : n > 0 ? OUT.careful : OUT.over);
  const show = (f1, f2, n) => { setCv([f1, f2, n]); setTr(jsTrace(livesCode(f1, f2, n, lang))); setRunN((x) => x + 1); };
  const run = () => {
    if (!canTap || stage !== 1) return;
    const f1 = JS_Q(t1.val).trim().replace(/;$/, ''), f2 = JS_Q(t2.val).trim().replace(/;$/, '');
    if (!f1) { T.miss(M.empty1, sayNow); return; }
    if (!f2) { T.miss(M.empty2, sayNow); return; }
    if (hasCyr(f1 + ' ' + f2)) { show(f1, f2, 1); T.miss(CYR_JS, sayNow); return; }
    if (/^elseif/i.test(f2)) { show(f1, f2, 1); T.miss(M.joined, sayNow); return; }
    if (/^else\s*\(/i.test(f2)) { show(f1, f2, 1); T.miss(M.elseCond, sayNow); return; }
    if (jsTrace(livesCode(f1, f2, 1, lang)).syn) { show(f1, f2, 1); T.miss(M.syntax, sayNow); return; }
    const runs = runSet(() => livesCode(f1, f2, 1, lang), (n) => 'let lives = ' + n + ';', S8_VALS);
    const fail = firstFail(runs, wantOf);
    const R = (n) => runs.find((x) => x.v === n);
    const has = (n, k) => R(n).lines.indexOf(pick(OUT[k])) >= 0;
    const miss = (m, at) => { show(f1, f2, at != null ? at : fail ? fail.v : 1); T.miss(m, sayNow); };
    if (ASSIGN_RE.test(f1) || ASSIGN_RE.test(f2)) { miss(M.assign); return; }
    if (runs.some((x) => x.err && /is not defined/.test(x.err))) { miss(M.name); return; }
    const dbl = runs.find((x) => x.lines.length >= 2);
    if (dbl) { miss(fillL(M.two, { n: dbl.v }), dbl.v); return; }
    if (has(1, 'go')) { const n = has(0, 'go') ? 0 : 1; miss(fillL(M.order, { n: n }), n); return; }
    if (has(2, 'go')) { miss(fillL(M.edgeTop, { n: 2 }), 2); return; }
    if (has(0, 'careful') && has(1, 'over')) { miss(M.never); return; }
    if (has(1, 'over')) { miss(M.edgeLow); return; }
    if (fail) { miss(M.rule); return; }
    T.hit(); sfx('ok', true); setStage(2); show(f1, f2, 1);
  };
  // Этап 2: сначала плашка (путь), потом число жизней. Горящую плашку выбрать нельзя — это не промах.
  const [sel, setSel] = useState(null);
  const tapPlate = (b) => {
    if (!canTap || stage !== 2 || done || busy || lit[b]) return;
    sfx('pop', true); setSel(b); T.setMsg(null);
  };
  const tryN = (n) => {
    if (!canTap || stage !== 2 || done || busy || !cv || !sel) return;
    const t = jsTrace(livesCode(cv[0], cv[1], n, lang));
    sfx('pop', true); setCv([cv[0], cv[1], n]); setTr(t); setRunN((x) => x + 1);
    const out = jsLogs(t.items)[0];
    const b = out === pick(OUT.go) ? 'top' : out === pick(OUT.careful) ? 'mid' : 'low';
    if (b !== sel) { T2.miss(fillL(M.otherPath, { n: n }), sayNow); return; }
    T2.hit(); setSel(null);
    const nl = Object.assign({}, lit, { [b]: true });
    setLit(nl);
    if (nl.top && nl.mid && nl.low) {
      sfx('win', true); put({ done: true, v: [cv[0], cv[1], n] });
      store.set('j6Prog', { f1: cv[0], f2: cv[1], n: n });
      log(T1.logRec('s8', 'own-ladder'));
      sayNow(joinL(c.lit[b], c.ok), 'cheer');
      return;
    }
    sfx('ok', true); sayNow(c.lit[b], 'smile');
  };
  const f = (ty, k, ph, mx, wide, ld) => gapOf(k, ty, T.setMsg, run, ph, c.ask, mx, ld, wide);
  const code = cv ? livesCode(cv[0], cv[1], cv[2], lang) : null;
  const lines = stage === 2 && code ? runLines(code, A, pick) : (() => {
    const base = livesCode('¤', '¤', cv ? cv[2] : 1, lang);
    const rest = runLines(code || base, tr ? A : null, pick);
    return rest.map((x, i) => (i === 1 ? gapLine('l1', 'if (¤) {', f(t1, 'f1', c.ph[0], 24, true, led), { cls: 'is-hl j1-line' + execCls(tr ? A : null, 2) })
      : i === 3 ? gapLine('l3', '} ¤ {', f(t2, 'f2', c.ph[1], 30, true, false), { cls: 'is-hl j1-line' + execCls(tr ? A : null, 4) }) : x));
  })();
  const goal = arrOf(pick, c.goal);
  const ask = done ? c.ok : stage === 2 ? (sel ? c.askTry2 : c.askTry1) : c.ask;
  // Третья ступень помощи на этапе 2: горит первая незажжённая карточка, после выбора — нужное число жизней.
  const ledOn = stage === 2 && !done && T2.lad.lv >= 3;
  const ledPlate = ledOn && !sel ? S8_BR.find((b) => !lit[b]) : null;
  const ledN = ledOn && sel ? { top: 3, mid: 1, low: 0 }[sel] : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={done ? null : T.now()} err={!!T.msg} />
        <div className="kz-scene j1-scene j1-pair j6-s8">
          <div className="kz-col">
            <div className="j6-goal" translate="no">
              {goal.map((g, i) => {
                const b = S8_BR[i];
                const cls = 'j6-plate is-' + b + (lit[b] ? ' is-lit' : '') + (sel === b ? ' is-sel' : '');
                return stage === 2 && !done
                  ? <button key={i} type="button" data-v={'p' + b} className={cls + ' j6-platebtn' + (ledPlate === b ? ' is-led' : '')} disabled={!canTap || busy || !!lit[b]} onClick={() => tapPlate(b)}>{g}</button>
                  : <span key={i} className={cls}>{g}</span>;
              })}
            </div>
            <KzCode lines={lines} cls="kz-code-sm j1-js j1-num j5-own" />
            {tr && !jsErr(tr.items) ? <JsCalc steps={condCalc(code, tr, A.k)} /> : null}
            {stage === 1 && T.lad.lv >= 3 ? <HelpCode code={pick(c.example)} /> : null}
          </div>
          <div className="kz-col"><JsOut anim={tr ? A : null} items={[]} empty={UI.conEmpty} /></div>
        </div>
        {stage === 1 ? <RunBar onRun={run} ready={!!(t1.val.trim() && t2.val.trim())} canTap={canTap} /> : !done ? (
          <div className="keys j1-runbar j6-livesbar" translate="no">
            <span className="j6-livesl">{pick(UI.livesBtns)}</span>
            {[0, 1, 2, 3].map((n) => (
              <button key={n} type="button" data-v={'n' + n} className={'key-b key-go' + (cv && cv[2] === n ? ' is-ready' : '') + (ledN === n ? ' is-led' : '')} disabled={!canTap || busy || !sel} onClick={() => tryN(n)}>{n}</button>
            ))}
          </div>
        ) : null}
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; программа ученика из s8 по шагам; что умеем; следующий урок.
// =============================================================================
const E1_COLORS = { elseIf: '#7C3AED', first: '#FA4F28', order: '#0FA38E' };
function E1({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e1;
  const store = useStore();
  const pr = store.get('j6Prog') || { f1: 'lives > 2', f2: 'else if (lives > 0)', n: 1 };
  const prog = livesCode(pr.f1, pr.f2, pr.n, lang);
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === c.say.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  const tr = useMemo(() => jsTrace(prog), [prog.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useTraceAnim(tr);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end">
          <div className="j1-endpair">
            <div className="j4-endcode"><KzCode lines={runLines(prog, A, pick)} cls="kz-code-sm j1-js j1-num" /><JsCalc steps={condCalc(prog, tr, A.k)} /></div>
            <JsSide anim={A} />
          </div>
          <div className="kz-roles j1-endroles">
            {['elseIf', 'first', 'order'].map((k) => (
              <span key={k} className={'kz-role' + (curK === k ? ' is-on' : '')} style={{ '--jc': E1_COLORS[k] }}>
                <i aria-hidden="true" />{pick(c.roles[k])}
              </span>
            ))}
          </div>
          <div className="kz-next"><Icon name="doc" size={18} /><span>{pick(UI.nextLesson)}: <b>{pick(UI.next)}</b></span></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// РЕЕСТР И КОРЕНЬ
// =============================================================================
const SCREENS = [
  { id: 's1', code: 'HOOK', Comp: S1 }, { id: 's2', code: 'SHOW', Comp: S2 }, { id: 's3', code: 'PREDICT', Comp: S3 },
  { id: 's4', code: 'LEVEL-1', Comp: S4 }, { id: 's5', code: 'LEVEL-2', Comp: S5 }, { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'CHECK', Comp: S7 }, { id: 's8', code: 'TRANSFER', Comp: S8 }, { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));

function lessonJs6Artifact(store) {
  const pr = store.get('j6Prog');
  return pr ? { type: 'js-else-if', code: livesCode(pr.f1, pr.f2, pr.n, 'uz').join('\n') } : null;
}

export default function JsUsloviya2q1({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
  setLmsVoice(voiceGender);
  const R = useLessonRoot({
    meta: META, total: SCREENS.length, studentName, lang, ttsApiBase, ttsKey, studentUuid: studentUuid || student_uuid, onFinished, startAt, onExit,
    extraPayload: (store) => ({ artifact: lessonJs6Artifact(store) })
  });
  useParallax();
  const cur = SCREENS[R.i];
  const Comp = cur.Comp;
  const nextId = SCREENS[R.i + 1] && SCREENS[R.i + 1].id;
  useEffect(() => {
    if (!R.audio || !R.audio.warm) return undefined;
    const t = setTimeout(() => {
      R.audio.warm(heroLines(C[cur.id], R.lang).concat(heroLines(C[nextId], R.lang)).map((s) => spokenHtml(s, R.lang)));
    }, 700);
    return () => clearTimeout(t);
  }, [cur.id, nextId, R.lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = useKzTransition(cur.id + ':' + R.runN);
  const p = { screen: R.i, total: SCREENS.length, next: go(R.next, 1), prev: R.i > 0 ? go(R.prev, -1) : null, finish: R.finish, name: R.displayName };
  return (
    <R.Shell css={LESSON_CSS + CANON_UI_CSS}>
      <SpokenTags>
        {!R.done ? <Comp key={cur.id + ':' + R.runN} p={p} /> : null}
      </SpokenTags>
    </R.Shell>
  );
}
