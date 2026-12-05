// =============================================================================
// ДАННЫЕ И ЭКРАНЫ УРОКА 19 «Цикл for» (решение docs/resheniya-js/urok-19/01 → 02 → 03; 03 главнее).
// Движок — tools/jsengine (for: шаги loop 'init' | 'test' | 'upd', iter, cond; предел 1000 кругов → inf, why 'loop').
// Вид урока (здесь): метка круга «3-aylanish» у строки for и подсветка части заголовка (начало · условие · шаг) по шагу;
// таблица кругов (i · условие · вывод); остановка цикла — спокойная строка «Sikl to'xtatildi…» вместо красной ошибки, длинная
// консоль — первые 6 строк, «… yana N qator» и остановка (сжатая трасса `viewTr` + перемотка `useLoopAnim`).
// Во всех полях сначала проверяется успех (вывод ровно такой, ошибки и остановки нет), потом причины по порядку решения 03, п. 3.
// Тексты — C, OUT, UI (j11.src.jsx, texts). Одинаковых строк подряд в консоли нет: прыжки нумеруются.
// =============================================================================
Object.assign(JE_UI, JEX);

// ── Общее ──────────────────────────────────────────────────────────────────────
const cLog = (expr) => 'console.log(' + expr + ');';
const O = (k, l) => jssOutL(k, l);
// красная ошибка: остановка слишком долгого цикла — не ошибка (у неё inf), её ловит isInf
const errOf = (tr) => tr.items.find((x) => x.type === 'err' && !x.inf) || null;
const isRef = (e) => !!e && /ReferenceError/.test(e.text);
const isSyn = (e) => !!e && /SyntaxError/.test(e.text);
const refName = (e) => { const m = e && /ReferenceError: ([\w$]+) is not defined/.exec(e.text); return m ? m[1] : null; };
const stripSemi = (x) => JS_Q(x).trim().replace(/;\s*$/, '').trim();
const unQ = (v) => v.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, '""');
const nameIn = (txt, n) => new RegExp('(^|[^\\w$.])' + String(n).replace(/[$]/g, '\\$') + '(?![\\w$])').test(unQ(txt));
const sameLines = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
const kp = (list, pre) => list.map((x, i) => (React.isValidElement(x) ? React.cloneElement(x, { key: pre + i }) : x));
const isInf = (tr) => !!tr && tr.items.some((x) => x.inf && x.why === 'loop');
// Прогон кода с заменённой строкой: код, трасса (полная), ошибка, строки консоли, остановка.
function runLn(code, idx, line) {
  const cd = code.slice();
  if (idx != null) cd[idx] = line;
  const tr = jsTrace(cd);
  return { code: cd, tr, e: errOf(tr), logs: jsLogs(tr.items), inf: isInf(tr) };
}
// Одинаковая у всех трёх языков запись цикла.
const forCode = (start, cond, step, body) => ['for (let i = ' + start + '; ' + cond + '; ' + step + ') {', '  ' + (body || cLog('i')), '}'];

// ── Сжатая трасса для показа: цикл, который не кончается, не гоняем три тысячи шагов. Первые 3 круга — обычным темпом, ещё до
// шести строк консоли — быстро, потом сразу последняя проверка и остановка (`slow` — сколько шагов идут медленно). ─────────────
const SHOW_LOGS = 6;
function viewTr(tr) {
  if (!tr || tr.view) return tr;
  const stop = tr.items.find((x) => x.inf && x.why === 'loop');
  if (!stop) return tr;
  const st = tr.steps;
  const logs = tr.items.filter((x) => x.type === 'log');
  let M = logs.length >= SHOW_LOGS ? logs[SHOW_LOGS - 1].st + 2 : 1 + 3 * SHOW_LOGS;
  M = Math.max(1, Math.min(M, st.length - 2));
  const tests = [];
  st.forEach((s, j) => { if (s.loop === 'test') tests.push(j); });
  const slow = tests[3] != null ? Math.min(tests[3] + 1, M) : M;
  const steps = st.slice(0, M).concat(st.slice(-2));
  const last = steps.length - 1;
  steps[last] = Object.assign({}, steps[last], { mem: steps[last - 1].mem });
  const items = logs.filter((x) => x.st < M);
  if (logs.length > items.length) items.push({ type: 'more', n: logs.length - items.length, st: M });
  items.push(Object.assign({}, stop, { st: M + 1 }));
  return Object.assign({}, tr, { steps, items, n: steps.length, view: true, slow, jump: M });
}
const jtr = (code) => viewTr(jsTrace(code));
// Выполнение по шагам с перемоткой: медленные шаги — ms, быстрые (до остановки) — 120 мс, остановка — через паузу.
function useLoopAnim(tr, key, ms) {
  const T = tr || { items: [], steps: [], n: 0 };
  const sig = (key != null ? key + '#' : '') + T.n + '|' + T.items.map((x) => x.type + ':' + x.line + ':' + x.text + ':' + (x.n || '')).join('|') + '|' + (T.steps || []).map((x) => x.line + (x.cond != null ? String(x.cond) : '')).join(',');
  const last = T.n;
  const [cur, setCur] = useState(99999);
  useEffect(() => {
    if (!last || T.syn || reduceMotion()) { setCur(99999); return undefined; }
    setCur(0);
    let k = 0, tm;
    const base = ms || 560;
    const tick = () => { k += 1; setCur(k); if (k > last) return; tm = setTimeout(tick, T.view && k >= T.slow ? (k === T.jump ? 650 : 130) : base); };
    tm = setTimeout(tick, base);
    return () => clearTimeout(tm);
  }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps
  return traceView(T, cur > last ? 99999 : cur);
}
function useRun(tr, key, ms) { return useLoopAnim(tr, key, ms); }
const loopMs = (tr, ms) => (reduceMotion() ? 120 : ((tr && tr.n) || 1) * (ms || 560) + 300);

// ── Строки кода: заголовок for с частями (начало · условие · шаг) и меткой круга ─────────────────────────────────────
const FOR_HEAD = /^for\s*\((.*)\)\s*(\{?)\s*$/;
function forParts(tt, A, n, lang) {
  const m = FOR_HEAD.exec(tt);
  if (!m) return null;
  const segs = m[1].split(';');
  if (segs.length !== 3) return null;
  const on = A && A.step && A.step.line === n && A.step.loop ? { init: 0, test: 1, upd: 2 }[A.step.loop] : -1;
  let out = kp(jsParts('for ('), 'f');
  segs.forEach((s, j) => {
    out.push(<span key={'p' + j} className={'j11-pt' + (on === j ? ' is-on' : '')}>{React.Children.toArray(spaced1(kp(jsParts(s.trim()), 'q' + j)))}</span>);
    if (j < 2) out.push(<span key={'sc' + j} className="j1-punc">;</span>, ' ');
  });
  out = out.concat(kp(jsParts(')' + (m[2] ? ' {' : '')), 'e'));
  return out;
}
// Окно кода с меткой круга «3-aylanish» в углу полосы вкладки (не на строке for: на телефоне строка занимает всю ширину
// и метка закрыла бы подсвеченную часть заголовка).
function LoopCode({ A, code, lang, ...rest }) {
  const hi = code ? code.findIndex((l) => /^\s*for\s*\(/.test(l)) : -1;
  const cnt = A && A.loops && hi >= 0 ? A.loops[hi + 1] : 0;
  return (
    <div className="j11-cw">
      <KzCode {...rest} />
      {cnt > 0 ? <span key={'lap' + cnt} className="j11-lap" translate="no">{fillL(JE_UI.iter, { n: cnt })[lang]}</span> : null}
    </div>
  );
}
// Строки кода с ходом выполнения; extra(i) → { cls, parts, onTap, disabled }.
function loopLines(code, A, lang, extra) {
  return code.map((t, i) => {
    const n = i + 1;
    const ex = extra ? extra(i) : {};
    const o = Object.assign({}, ex, { cls: (A ? execCls(A, n) : '') + (ex.cls || '') });
    delete o.parts;
    const tt = String(t).trim();
    const parts = ex.parts || forParts(tt, A, n, lang) || jsParts(tt);
    return codeLine('l' + i, parts, Object.assign({ d: indOf(t), cls: 'j1-line' }, o));
  });
}
// «Hisob»: расчёт текущего шага — проверка `i < 3 → 1 < 3 → true`, шаг `i + 1 → 0 + 1 → 1`, тело `coins + 10 → 0 + 10 → 10`.
const Hisob = ({ code, tr, A }) => {
  const s = A && A.k && tr && !A.errLine ? lastCalc(code, tr, A.k) : [];
  return s.length ? <JsCalc steps={s} cls="j9-calc" noTruthy /> : null;
};
// Правая колонка: «Память» (одна коробка i: меняется число, не вспыхивает заново) и консоль; остановка и «ещё N строк» — свои строки.
function J11Side({ A, mem, items }) {
  const pick = usePick();
  const m = A && A.mem && A.mem.length ? A.mem : (mem || []);
  const raw = A ? A.shown : items || [];
  const list = raw.map((x) => (x.type === 'more' ? { type: 'more', text: pick(jeFill(JE_UI.more, { n: x.n })) } : x.inf ? { type: 'stop', text: pick(JE_UI.loopStop) } : x));
  return (
    <div className="j2-side">
      <JsMem mem={m} reads={null} />
      <div className="j1-concard"><JsConsole items={list} empty={UI.conEmpty} /></div>
    </div>
  );
}
// Таблица кругов: i · условие · вывод. Строка на каждую проверку условия; последняя — false. upto — сколько шагов уже показано.
function lapRows(code, tr, upto) {
  const st = (tr && tr.steps) || [];
  const hm = /for\s*\(\s*(?:let|var|const)?\s*([A-Za-z_$][\w$]*)/.exec(code.join('\n'));
  const nm = hm ? hm[1] : 'i';
  const tests = [];
  st.forEach((s, j) => { if (s.loop === 'test' && s.cond != null) tests.push(j); });
  return tests.filter((j) => upto == null || j + 1 <= upto).map((j, a) => {
    const s = st[j];
    const nextJ = a + 1 < tests.length ? tests[a + 1] : st.length;
    const b = (s.mem || []).find((x) => x.name === nm && !x.fr);
    const out = s.cond ? tr.items.filter((x) => x.type === 'log' && x.st > j && x.st < nextJ).map((x) => x.text).join(' · ') : '';
    return { i: b ? String(b.val) : '', cond: !!s.cond, out: out || '—' };
  });
}
function LapTable({ code, tr, upto }) {
  const pick = usePick();
  const rows = lapRows(code, tr, upto).slice(0, 12);
  return (
    <div className="j6-tbl j11-tbl" translate="no">
      <div className="j6-tbl-h"><span>{pick(UI.colI)}</span><span>{pick(UI.colCond)}</span><span>{pick(UI.colOut)}</span></div>
      {rows.map((r, i) => (
        <div key={i} className={'j6-tbl-r kz-a-drop ' + (r.cond ? 'is-t' : 'is-f')} style={{ '--dl': (i * 0.06) + 's' }}>
          <b>{r.i}</b><span className={r.cond ? 'is-t' : 'is-f'}>{r.cond ? 'true' : 'false'}</span><span>{r.out}</span>
        </div>
      ))}
    </div>
  );
}
// Журнал: высшая ступень помощи за весь экран; selfSolved — без промахов и без третьей ступени.
function useHelpMax(lad) {
  const m = useRef(0);
  if (lad.lv > m.current) m.current = lad.lv;
  return m;
}
const helpOf = (m, third, misses) => ({ selfSolved: !third && m.current < 3 && !misses, helped: !!third || m.current > 0 });
// У каждого промаха свой невидимый хвост — панель ошибки открывается и на той же причине; в голос хвост не уходит.
const zwN = (m, n) => { if (!m || typeof m !== 'object') return m; const o = {}; for (const k in m) o[k] = m[k] + '​'.repeat(n); return o; };
const missN = (T, m, sayNow) => { T.miss(m, sayNow); T.setMsg(zwN(m, T.st.current.misses)); };

// ── S1 · HOOK «Пять одинаковых строк»: запуск; Коди говорит two, потом загадку ────────────────────────────────────────
const S1_CODE = (l) => [1, 2, 3, 4, 5].map((n) => cLog('"' + O('jump', l) + n + '"'));
function S1({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const code = S1_CODE(lang);
  const [tr, setTr] = useState(solved ? jsTrace(code) : null);
  const [runN, setRunN] = useState(0);
  const [finished, setFinished] = useState(solved);
  const A = useRun(tr, runN, 460);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.riddle : c.say, pose: solved ? 'curious' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || finished, spoken);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 30 : ms)); };
  const run = () => {
    if (!canTap || tr) return;
    const t = jsTrace(code);
    sfx('pop', true); setTr(t); setRunN((x) => x + 1);
    later(() => {
      sayNow(c.two, 'wonder');
      later(() => {
        setFinished(true); put({ done: true });
        log({ screenId: 's1', type: 'hook', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0, selfSolved: true, helped: false });
        say(c.riddle, 'curious');
      }, 900);
    }, (t.n + 1) * 460 + 200);
  };
  const done = solved || finished;
  const lines = loopLines(code, tr ? A : null, lang);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.askDone : c.ask} />
        <div className="kz-scene j1-scene j1-pair j9 j9m j9-s1 j11 j11-s1">
          <div className="kz-col">
            <LoopCode A={tr ? A : null} code={code} lang={lang} lines={lines} cls="kz-code-sm j1-js j1-num" />
          </div>
          <div className="kz-col"><J11Side A={tr ? A : null} mem={[]} /></div>
        </div>
        {!tr ? <RunBar onRun={run} ready={canTap} canTap={canTap} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S2, S5 · SHOW: показ фазами (код, остановки с репликами, часть заголовка и метка круга, «Hisob») ───────────────────
// phases[i]: { code, stops: [{ at: шаг | lap: круг (шаг, где n-е тело начало работать), say: ['s0', …], poses }], newAt, ms, fast }.
const keyText = (c, key) => c.steps[Number(key.slice(1))];
const bodyLn = (code) => code.findIndex((l) => /^\s*for\s*\(/.test(l)) + 2;
function stopAt(code, tr, st) {
  if (st.at != null) return st.at === 'end' ? tr.n : st.at;
  const body = bodyLn(code);
  let n = 0;
  for (let j = 0; j < tr.steps.length; j += 1) if (tr.steps[j].line === body && !tr.steps[j].loop) { n += 1; if (n === st.lap) return j + 1; }
  return tr.n;
}
function LoopShow({ p, id, d }) {
  const pick = usePick();
  const lang = useLang();
  const c = C[id];
  const phases = d.phases;
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const codes = phases.map((ph) => pick(ph.code));
  const trs = useMemo(() => codes.map((cd) => jtr(cd)), [codes.map((x) => x.join('|')).join('#')]); // eslint-disable-line react-hooks/exhaustive-deps
  const last = phases.length - 1;
  const [ph, setPh] = useState(solved ? last : 0);
  const [k, setK] = useState(solved ? 99 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say, pose: 'explain' }]);
  const ms = reduceMotion() ? 0.1 : 1;
  const steps = [];
  phases.forEach((pl, i) => {
    const tr = trs[i];
    const n = tr.n;
    const f = pl.ms || 1;
    const wait = (s) => (tr.view && s > tr.slow ? (s === tr.jump + 1 ? 800 : 110) : 900 * f) * ms;
    steps.push({ act: () => { setPh(i); setK(0); } });
    steps.push({ wait: 400 * ms });
    let from = 1;
    pl.stops.forEach((st) => {
      const at = stopAt(codes[i], tr, st);
      for (let s = from; s <= at; s += 1) {
        const ss = s;
        steps.push({ act: () => { sfx('pop', true); setK(ss); } });
        steps.push({ wait: wait(ss) });
      }
      from = Math.max(from, at + 1);
      st.say.forEach((key, j) => steps.push({ say: [{ text: keyText(c, key), pose: (st.poses && st.poses[j]) || 'point' }] }));
    });
    for (let s = from; s <= n; s += 1) { const ss = s; steps.push({ act: () => setK(ss) }); steps.push({ wait: wait(ss) }); }
    steps.push({ act: () => setK(99) });
    steps.push({ wait: 300 * ms });
  });
  steps.push({ act: () => put({ done: true }) });
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = codes[ph];
  const A = traceView(trs[ph], k);
  const newAt = phases[ph].newAt;
  const newSet = Array.isArray(newAt) ? newAt : newAt != null ? [newAt] : [];
  const lines = loopLines(code, k === 0 ? null : A, lang, (i) => ({ cls: (k === 0 ? ' j2-dim' : '') + (newSet.indexOf(i) >= 0 ? ' is-new j7-newl' : '') }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene j1-scene j1-pair j9 j9m j9-show j11">
          <div className="kz-col">
            {phases.length > 1 ? <span className="j5-runs">{phases.map((x, i) => <i key={i} className={i < ph ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(UI.runN)} {i + 1}</i>)}</span> : null}
            <LoopCode key={ph} A={k === 0 ? null : A} code={code} lang={lang} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {k ? <Hisob code={code} tr={trs[ph]} A={A} /> : null}
          </div>
          <div className="kz-col"><J11Side A={k === 0 ? null : A} mem={[]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}
const S2_D = { phases: [
  { code: byLang((l) => ['for (let i = 0; i < 3; i++) {', '  ' + cLog('"' + O('jump', l) + '" + i'), '}', cLog('"' + O('done', l) + '"')]),
    stops: [{ at: 1, say: ['s0'], poses: ['point'] }, { at: 2, say: ['s1'], poses: ['explain'] }, { at: 4, say: ['s2'], poses: ['point'] }, { at: 11, say: ['s3'], poses: ['smile'] }] },
  { code: byLang((l) => ['for (let i = 1; i <= 5; i++) {', '  ' + cLog('"' + O('jump', l) + '" + i'), '}', cLog('"' + O('done', l) + '"')]),
    stops: [{ at: 'end', say: ['s4'], poses: ['cheer'] }], newAt: 0, ms: 0.3 }
] };
const S5_D = { phases: [
  { code: byLang((l) => ['let coins = 0;', 'for (let i = 0; i < 5; i++) {', '  coins += 10;', '}', cLog('"' + O('coins', l) + '" + coins')]),
    stops: [{ lap: 2, say: ['s0'], poses: ['point'] }, { at: 'end', say: ['s1'], poses: ['explain'] }], ms: 0.6 },
  { code: byLang((l) => ['for (let i = 3; i > 0; i--) {', '  ' + cLog('i'), '}', cLog('"' + O('start', l) + '"')]),
    stops: [{ at: 'end', say: ['s2'], poses: ['smile'] }], ms: 0.5 },
  { code: byLang((l) => ['for (let i = 3; i > 0; i++) {', '  ' + cLog('i'), '}', cLog('"' + O('start', l) + '"')]),
    stops: [{ lap: 3, say: ['s3'], poses: ['wonder'] }, { at: 'end', say: ['s4'], poses: ['think'] }], newAt: 0, ms: 0.5 }
] };

// ── S3 · PREDICT «Что выведет консоль?»: варианты — строки чисел; причины по индексу варианта; близнецы; R1 — разгадка с таблицей кругов ──
// opts — тексты вариантов, keys — причины по индексу (null — верный), twin — свой близнец раунда.
const S3_ROUNDS = [
  { code: forCode(0, 'i < 5', 'i++'), a: 2, keys: ['kodi', 'fromOne', null, 'oneLess'], opts: ['0 1 2 3 4 5', '1 2 3 4 5', '0 1 2 3 4', '0 1 2 3'],
    twin: { code: forCode(0, 'i < 3', 'i++'), a: 1, opts: ['0 1 2 3', '0 1 2', '1 2 3', '0 1'] } },
  { code: forCode(1, 'i <= 3', 'i++'), a: 0, keys: [null, 'lt', 'zero', 'over'], opts: ['1 2 3', '1 2', '0 1 2 3', '1 2 3 4'],
    twin: { code: forCode(2, 'i <= 4', 'i++'), a: 3, opts: ['2 3', '2 3 4 5', '0 1 2 3 4', '2 3 4'] } },
  { code: forCode(0, 'i < 10', 'i += 2'), a: 1, keys: ['oneStep', null, 'edge10', 'skip0'], opts: ['0 1 2 3 4 5 6 7 8 9', '0 2 4 6 8', '0 2 4 6 8 10', '2 4 6 8 10'],
    twin: { code: forCode(1, 'i < 10', 'i += 3'), a: 2, opts: ['1 4 7 10', '1 2 3', '1 4 7', '3 6 9'] } }
];
const S3_MS = 340;
function S3({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => S3_ROUNDS.map((R, i) => Object.assign({}, R, { why: c.rounds[i].why, no: c.rounds[i].no, ri: i, twin: Object.assign({}, R.twin, { why: c.rounds[i].twin.why, ri: i }) })), []); // eslint-disable-line react-hooks/exhaustive-deps
  const tw = useTwinQueue(base);
  const RS = tw.q;
  const [r, setR] = useState(solved ? base.length - 1 : 0);
  const [ans, setAns] = useState(solved ? base[base.length - 1].a : null);
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const misses = useRef(0), taps = useRef(0), twins = useRef(0), twinMiss = useRef(0), missR = useRef({}), riddleAns = useRef(null);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = RS[r];
  const code = R.code;
  const tr = useMemo(() => jsTrace(code), [r, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useRun(ans != null ? tr : null, r, S3_MS);
  const [waitNext, setWaitNext] = useState(false);
  const tm = useRef(null), tmSay = useRef(null);
  useEffect(() => () => { clearTimeout(tm.current); clearTimeout(tmSay.current); }, []);
  useEffect(() => {
    if (!waitNext || !spoken || (ans != null && A.fresh)) return;
    setWaitNext(false);
    tm.current = setTimeout(() => { setR((x) => x + 1); setAns(null); }, reduceMotion() ? 200 : 900);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const hints = [c.hints[0], c.hints[1], c.hint3];
  const tap = (i) => {
    if (!canTap || solved || ans != null || waitNext) return;
    const ok = i === R.a;
    taps.current += 1;
    setAns(i);
    if (R.ri === 0 && !R.isTwin) riddleAns.current = i;
    let m;
    if (ok) { sfx('ok', true); setMsg(null); m = R.why; } else {
      misses.current += 1; sfx('soft', true); shake(setBad, i);
      missR.current[r] = true; if (R.isTwin) twinMiss.current += 1;
      if (misses.current >= 2) lad.bump();
      m = R.isTwin ? R.why : ((R.keys && R.keys[i] && R.no[R.keys[i]]) || R.why);
      if (!R.isTwin && tw.add(r)) twins.current += 1;
      setMsg(zwN(m, misses.current));
    }
    const lastR = (ok || R.isTwin) && r === RS.length - 1;
    let speech = ok ? joinL(praiseAt(c.right, R.ri), m) : m;
    if (R.ri === 0 && !R.isTwin) speech = joinL(speech, c.riddle);
    if (!ok && !R.isTwin && !lastR) speech = joinL(speech, jssUi('twinNext'));
    // реакция звучит после запуска кода: сначала ячейки и консоль, потом Коди
    const delay = loopMs(tr, S3_MS);
    clearTimeout(tmSay.current);
    tmSay.current = setTimeout(() => {
      if (lastR) {
        put({ done: true });
        const soloN = RS.filter((x, k) => !x.isTwin && !missR.current[k]).length;
        log({ screenId: 's3', type: 'predict-for', correct: twinMiss.current === 0, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3 && misses.current === 0 && soloN === base.length, helped: hm.current > 0 || misses.current > 0, rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: soloN, riddleAnswer: riddleAns.current });
        sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
        return;
      }
      sayNow(speech, ok ? 'smile' : 'think');
      setWaitNext(true);
    }, delay);
  };
  const lit = ans == null && !solved && lad.lv >= 3;
  const tbl = (ans != null && R.ri === 0 && !R.isTwin) || lit;
  const lines = loopLines(code, ans != null ? A : null, lang);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <div className={'kz-scene j1-scene j1-pair j1-predict j7-pred j9 j9-pred j11 j11-s3' + (ans != null ? ' j9m' : '')}>
          <div className="kz-col">
            <Dots RS={RS} r={r} done={ans != null} />
            <LoopCode key={r} A={ans != null ? A : null} code={code} lang={lang} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {ans != null && tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            {tbl ? <LapTable code={code} tr={tr} upto={lit ? null : A.k} /> : null}
            <div className={'j1-opts j7-opts j11-opts' + (ans != null ? ' is-answered' : '')} key={'o' + r}>
              {R.opts.map((o, i) => (
                <button key={i} type="button" data-v={'o' + i} disabled={!canTap || solved || ans != null || waitNext}
                  className={'j1-opt j7-opt j11-opt kz-a-drop' + (ans != null && i === R.a ? ' is-ok' : '') + (bad === i || (ans === i && i !== R.a) ? ' is-bad' : '')} onClick={() => tap(i)} translate="no">{o}</button>
              ))}
            </div>
          </div>
          <div className="kz-col"><J11Side A={ans != null ? A : null} mem={[]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S4 · LEVEL-1 «Сколько кругов»: R1 — число в условии, R2 — условие целиком; причины по порядку 03, п. 3 ───────────────
const S4_R1 = (l) => ['for (let i = 0; i < ¤; i++) {', '  ' + cLog('"' + O('jump', l) + '" + i'), '}'];
const S4_R2 = (l) => ['for (let i = 1; ¤; i++) {', '  ' + cLog('"' + O('round', l) + '" + i'), '}'];
const s4Want = (key, from, to, l) => { const o = []; for (let n = from; n <= to; n += 1) o.push(O(key, l) + n); return o; };
const hasName = (v, n) => nameIn(v, n);
function s4r1(v, l) {
  const M = C.s4.rounds[0].msgs;
  if (!v) return { m: M.empty };
  const code = S4_R1(l).map((x) => x.replace('¤', () => v));
  if (hasCyr(v)) return { m: jssCm('s4').cyr, code };
  const t = runLn(code, null);
  const want = s4Want('jump', 0, 6, l);
  if (!t.e && !t.inf && sameLines(t.logs, want)) return { m: null, code };
  if (hasName(v, 'i') || /[<>=;]/.test(unQ(v))) return { m: M.onlyNum, code };
  if (isSyn(t.e)) return { m: M.syntax, code };
  if (isRef(t.e)) return { m: M.name, code };
  if (t.inf) return { m: M.forever, code };
  if (!t.e && t.logs.length > 7) return { m: M.many, code };
  if (!t.e && t.logs.length < 7) return { m: M.few, code };
  return { m: M.other, code };
}
const SINGLE_EQ = /(^|[^=!<>])=(?![=<>])/;
// пробел внутри знака сравнения: «< =», «> =», «= =», «! =»
const SIGN_GAP = /[<>!=]\s+=/;
// шаг меняет i: ++, -- или присваивание (=, +=, -=, …)
const STEP_CHANGES = /\+\+|--|(^|[^=!<>])=(?!=)/;
// a — подпоследовательность b; contig — подряд идущая часть
const isSub = (a, b) => { let j = 0; for (let i = 0; i < b.length && j < a.length; i += 1) if (b[i] === a[j]) j += 1; return j === a.length; };
const isContig = (a, b) => { for (let i = 0; i + a.length <= b.length; i += 1) if (a.every((x, k) => b[i + k] === x)) return true; return false; };
// шаг между числами вывода (последнее число в каждой строке), если он один и тот же; иначе null
const lineStep = (a) => {
  const n = a.map((x) => { const m = /(-?\d+)\s*$/.exec(x); return m ? Number(m[1]) : NaN; });
  if (n.length < 2 || n.some((x) => !Number.isFinite(x))) return null;
  const d = n[1] - n[0];
  return n.slice(1).every((x, i) => x - n[i] === d) ? d : null;
};
const sortedSame = (a, b) => a.length === b.length && sameLines(a.slice().sort(), b.slice().sort());
function s4r2(v, l) {
  const M = C.s4.rounds[1].msgs;
  if (!v) return { m: M.empty };
  const code = S4_R2(l).map((x) => x.replace('¤', () => v));
  if (hasCyr(v)) return { m: jssCm('s4').cyr, code };
  const U = unQ(v);
  if (/;/.test(U) || hasName(v, 'for') || hasName(v, 'let') || /\+\+|--/.test(U)) return { m: M.whole, code };
  if (SIGN_GAP.test(U)) return { m: M.signGap, code };
  if (SINGLE_EQ.test(U)) return { m: M.assign, code };
  if (/=>|=</.test(U)) return { m: M.gtEq, code };
  const t = runLn(code, null);
  const want = s4Want('round', 1, 5, l);
  if (!t.e && !t.inf && sameLines(t.logs, want)) return { m: null, code };
  if (!hasName(v, 'i')) return { m: M.noI, code };
  if (isRef(t.e)) return { m: M.name, code };
  if (isSyn(t.e)) return { m: M.syntax, code };
  if (t.inf) return { m: M.forever, code };
  if (t.e) return { m: M.other, code };
  const k = t.logs.length;
  if (k === 0) return { m: M.never, code };
  if (k <= 3) return { m: M.short, code };
  if (k === 4) return { m: M.lt, code };
  if (k > 5) return { m: M.over, code };
  return { m: M.other, code };
}
const S4_CFG = { type: 'count-for', rounds: [
  { base: S4_R1, at: 0, max: 12, ready: 1, keys: [], check: s4r1, done: (l) => ({ code: s4r1('7', l).code }) },
  { base: S4_R2, at: 0, max: 30, ready: 3, keys: ['<', '=', '>'], check: s4r2, done: (l) => ({ code: s4r2('i <= 5', l).code }) }
] };
function GapRounds({ p, id, cfg }) {
  const pick = usePick();
  const lang = useLang();
  const c = C[id];
  const log = useLog();
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const last = cfg.rounds.length - 1;
  const [r, setR] = useState(solved ? last : 0);
  const [okR, setOkR] = useState(solved);
  const ty = useTagTyping({ max: 60 });
  const TR = c.rounds[r];
  const CR = cfg.rounds[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const dn = solved ? cfg.rounds[last].done(lang) : null;
  const [shown, setShown] = useState(dn ? dn.code : null);
  const [tr, setTr] = useState(dn ? jtr(dn.code) : null);
  const [runN, setRunN] = useState(0);
  const A = useRun(tr, runN);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0, forever: false });
  const third = useRef(false);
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
      setR(1); setOkR(false); setShown(null); setTr(null); ty.setVal(''); T.setMsg(null); T.lad.clear();
      rs.current = { tries: 0, misses: 0, forever: false };
      sayNow(c.rounds[1].say, 'explain');
    }, reduceMotion() ? 100 : 700);
  }, [waitNext, spoken, A && A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = () => {
    if (!canTap || okR || waitNext) return;
    const v = stripSemi(ty.val);
    rs.current.tries += 1;
    const res = CR.check(v, lang);
    if (res.code) { setShown(res.code); setTr(jtr(res.code)); setRunN((x) => x + 1); }
    if (res.m) {
      rs.current.misses += 1;
      if (res.m === TR.msgs.forever) rs.current.forever = true;
      missN(T, res.m, sayNow); return;
    }
    if (T.lad.lv >= 3) third.current = true;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: rs.current.misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && rs.current.misses === 0, helped: T.lad.lv > 0, infHit: rs.current.forever };
    if (r < last) { sfx('ok', true); sayNow(TR.right, 'smile'); setWaitNext(true); return; }
    sfx('win', true); put({ done: true });
    log(T.logRec(id, cfg.type, Object.assign({ correct: true, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, infHit: stat.current.some((x) => x && x.infHit) }, helpOf(hm, third.current, stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0)))));
    sayNow(c.ok, 'cheer');
  };
  const baseL = CR.base(lang);
  const code = shown || baseL;
  // хвост строки после поля («; i++) {») держится вместе с полем; если места мало, поле с хвостом уходит на вторую строку
  const [tplA, tplB] = baseL[CR.at].split('¤');
  const gapNode = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, CR.max, led, false);
  const gapWrap = tplB && tplB.trim() ? <span key="gw" className="j10-gw">{gapNode}{React.Children.toArray(jsParts(tplB.trim()))}</span> : gapNode;
  const all = loopLines(code, tr ? A : null, lang).map((x, i) => (
    i === CR.at && !okR ? gapLine('l' + i, tplA + '¤', gapWrap, { cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) }) : x));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <div className="kz-scene j1-scene j1-pair j7-gap j9 j9m j9-s3 j11 j11-s4">
          <div className="kz-col">
            <span className="j1-dots">{cfg.rounds.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            <div className="j5-rule">{pick(TR.goal)}</div>
            <LoopCode key={r} A={tr ? A : null} code={code} lang={lang} lines={all} cls="kz-code-sm j1-js j1-num" />
            {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
          </div>
          <div className="kz-col"><J11Side A={tr ? A : null} mem={[]} /></div>
        </div>
        {!okR ? <KeyRow keys={CR.keys} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= CR.ready} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}
const S4 = ({ p }) => <GapRounds p={p} id="s4" cfg={S4_CFG} />;

// ── S6 · LEVEL-2 «Обратный отсчёт до старта»: заголовок for по кусочкам (BuildTokens Уроков 16–17); лишние кусочки; причины по месту ──
// Верная сборка единственная: let i = 5 ; i > 0 ; i--  (места 1…5). Остальные кусочки — лишние.
const S6_TOK = [
  { id: 'a', t: 'let i = 5' }, { id: 'z', t: 'let i = 0' }, { id: 'cm', t: ',' }, { id: 's1', t: ';' }, { id: 's2', t: ';' },
  { id: 'g', t: 'i > 0' }, { id: 'lt', t: 'i < 0' }, { id: 'ge', t: 'i >= 0' }, { id: 'mm', t: 'i--' }, { id: 'pp', t: 'i++' }
];
const S6_N = 5;
const S6_RIGHT = ['a', 's1', 'g', 's2', 'mm'];
const s6Fits = (k0, id) => (k0 === 1 || k0 === 3 ? id === 's1' || id === 's2' : id === S6_RIGHT[k0]);
function s6Miss(k0, id) {
  const M = C.s6.msgs;
  if (k0 === 0) return id === 'z' ? M.start0 : M.p1;
  if (k0 === 1 || k0 === 3) return id === 'cm' ? M.comma : M.p2;
  if (k0 === 2) return id === 'lt' ? M.never : id === 'ge' ? M.zero : M.p3;
  return id === 'pp' ? M.upInf : M.p5;
}
const S6_TAIL = (l) => ['  ' + cLog('i'), '}', cLog('"' + O('start', l) + '"')];
function S6({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [placed, setPlaced] = useState(solved ? S6_RIGHT.slice() : []);
  const k = placed.length;
  const [order] = useState(() => shuffled(S6_TOK.length));
  const [bad, setBad] = useState(null);
  const [ledK, setLedK] = useState(null);
  const [exK, setExK] = useState(null);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const posMiss = useRef([0, 0, 0, 0, 0]);
  const litUsed = useRef(false), third = useRef(false);
  const [fin, setFin] = useState(solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || fin, spoken);
  const tokText = (id) => S6_TOK.find((x) => x.id === id).t;
  const joinTok = (ids) => ids.map((id) => tokText(id) + (id === 's1' || id === 's2' ? ' ' : '')).join('').trim();
  const fullCode = (ids) => ['for (' + joinTok(ids) + ') {'].concat(S6_TAIL(lang));
  const [tr, setTr] = useState(solved ? jsTrace(fullCode(S6_RIGHT)) : null);
  const [runN, setRunN] = useState(0);
  const A = useRun(tr, runN, 420);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const tap = (id) => {
    if (!canTap || k >= S6_N) return;
    if (!s6Fits(k, id)) {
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
    if (np.length === S6_N) {
      const t1 = jsTrace(fullCode(np));
      setTr(t1); setRunN((x) => x + 1);
      later(() => {
        put({ done: true });
        const misses = posMiss.current.reduce((a, x) => a + x, 0);
        log(T.logRec('s6', 'build-for', Object.assign({ correct: !litUsed.current, depth: hm.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current }, helpOf(hm, third.current || litUsed.current, misses))));
        sfx('win', true); sayNow(c.ok, 'cheer'); setFin(true);
      }, loopMs(t1, 420) + 300);
    }
  };
  let lines;
  if (k >= S6_N) {
    lines = loopLines(fullCode(placed), A, lang);
  } else {
    const parts = kp(jsParts('for ('), 'f').concat(placed.length ? kp(jsParts(joinTok(placed).trimEnd()), 'h').concat([' ']) : [], [<span key="sl" className="j7-slot j9-tokslot is-now" aria-hidden="true" />], kp(jsParts(') {'), 'e'));
    lines = [codeLine('l0', parts, { d: 0, cls: 'is-hl j1-line' })];
    S6_TAIL(lang).forEach((t, i) => lines.push(jsL('t' + i, indOf(t), t.trim(), { cls: ' j2-dim' })));
  }
  const showEx = k < S6_N && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const done = k >= S6_N;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-build j9 j9m j9-s6 j11 j11-s6' + (done ? '' : ' is-part')}>
          <div className="kz-col">
            {!done ? <div className="j5-rule">{pick(c.goal)}</div> : null}
            <LoopCode key={done ? 'full' : 'part'} A={done ? A : null} code={done ? fullCode(placed) : null} lang={lang} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {done && tr ? <Hisob code={fullCode(placed)} tr={tr} A={A} /> : null}
            {done && tr ? <LapTable code={fullCode(placed)} tr={tr} upto={A.k} /> : null}
            {showEx ? <HelpCode code={pick(c.example)} /> : null}
            {!done ? (
              <div className="j7-cards" translate="no">
                {order.map((ix) => {
                  const tk = S6_TOK[ix];
                  const used = placed.indexOf(tk.id) >= 0;
                  const led = ledK === k && s6Fits(k, tk.id);
                  return (
                    <button key={tk.id} type="button" data-v={'c' + tk.id} disabled={!canTap || used} onClick={() => tap(tk.id)}
                      className={'j7-card' + (used ? ' is-used' : '') + (bad === tk.id ? ' is-bad' : '') + (led ? ' is-led' : '')}>
                      <code>{jsParts(tk.t)}</code>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
          <div className="kz-col"><J11Side A={tr ? A : null} mem={[]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S7 · CHECK «Найди и почини»: три поломки — красная ошибка (запятые), тихая (лишний круг), тихая (не тот шаг) ──────────────
const S7_RD = [
  { code: (l) => ['¤', '  ' + cLog('"' + O('jump', l) + '" + i'), '}'], at: 0, bad: () => 'for (let i = 0, i < 3, i++) {',
    fixes: [['ok', () => 'for (let i = 0; i < 3; i++) {'], ['space', () => 'for (let i = 0 i < 3 i++) {'], ['paren', () => 'for let i = 0; i < 3; i++ {']], notes: { 1: 'below', 2: 'below' } },
  { code: (l) => ['¤', '  ' + cLog('"' + O('jump', l) + '" + i'), '}'], at: 0, bad: () => 'for (let i = 0; i <= 5; i++) {', sayKey: 'r2say',
    fixes: [['ok', () => 'for (let i = 0; i < 5; i++) {'], ['six', () => 'for (let i = 0; i < 6; i++) {'], ['step', () => 'for (let i = 0; i <= 5; i += 2) {']], notes: { 1: 'bodyOk', 2: 'wrong' } },
  { code: () => ['¤', '  ' + cLog('i'), '}'], at: 0, bad: () => 'for (let i = 0; i < 8; i++) {', sayKey: 'r3say',
    fixes: [['ok', () => 'for (let i = 0; i < 8; i += 2) {'], ['over', () => 'for (let i = 0; i <= 8; i += 2) {'], ['plus', () => 'for (let i = 0; i < 8; i + 2) {']], notes: { 1: 'bodyOk', 2: 'wrong' } }
];
function S7({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const last = S7_RD.length - 1;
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
  const [speaker, , spoken, sayNow] = useVoice(solved ? [{ text: c.ok, pose: 'smile' }] : [{ text: c.say, pose: 'wonder' }, { text: c.r1say, pose: 'point' }]);
  useEffect(() => { lad.clear(); setMsg(null); if (r > 0 && !solved && S7_RD[r].sayKey) sayNow(c[S7_RD[r].sayKey], 'explain'); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = S7_RD[r];
  const TR = c.rounds[r];
  const baseL = R.code(lang);
  const code = baseL.map((x) => (x === '¤' ? (fix != null ? R.fixes[fix][1](lang) : R.bad(lang)) : x));
  const tr = useMemo(() => jtr(code), [code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useRun(tr, r + ':' + runN);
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
    log({ screenId: 's7', type: 'fix-for', correct: !litUsed.current, firstTry: misses === 0, attempts: S7_RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3 && !litUsed.current && misses === 0, helped: hm.current > 0 || litUsed.current, litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: S7_RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
    sayNow(joinL(joinL(praiseAt(c.right, r), TR.why), c.ok), 'cheer');
  };
  const tapLine = (i) => {
    if (!canTap || solved || okR || waitNext) return;
    if (i === R.at) {
      if (found) return;
      if (lad.lv >= 3) litUsed.current = true;
      sfx('pop', true); setFound(true); setOrder(shuffled(3)); setMsg(null);
      return;
    }
    lineMiss.current += 1; pr().lineMisses += 1; shake(setBad, i); sfx('soft', true);
    const key = R.notes[i];
    say(TR[key] || c[key], 'think');
    if (pr().lineMisses >= 2) lad.bump();
  };
  const pickFix = (j) => {
    if (!canTap || solved || okR || !found) return;
    const f = R.fixes[j];
    setFix(j); setRunN((x) => x + 1);
    if (f[0] === 'ok') {
      if (lad.lv >= 3) litUsed.current = true;
      sfx('ok', true); setOkR(true); setMsg(null); pr();
      if (r === last) { finish(); return; }
      sayNow(joinL(praiseAt(c.right, r), TR.why), 'smile');
      tm.current = setTimeout(() => setWaitNext(true), reduceMotion() ? 300 : 1800);
      return;
    }
    fixMiss.current += 1; pr().fixMisses += 1; sfx('soft', true);
    setFound(false);
    say(TR.fixNo[f[0]], 'think');
    lad.bump();
  };
  const lines = loopLines(code, A, lang, (i) => ({
    cls: (i === R.at && found && !okR ? ' is-hl j6-picked' : '') + (okR && i === R.at ? ' is-found' : '') + (bad === i ? ' is-bad' : '') + (lad.lv >= 3 && !found && !okR && i === R.at ? ' is-hl' : ''),
    onTap: canTap && !solved && !okR ? () => tapLine(i) : null, disabled: !canTap
  }));
  const ask = found && !okR ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <div className="kz-scene j1-scene j1-pair j7-fix j9 j9m j9-fix j11 j11-fix">
          <div className="kz-col">
            <span className="j1-dots">{S7_RD.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            {TR.goal ? <div className="j5-rule">{pick(TR.goal)}</div> : null}
            <LoopCode key={r} A={A} code={code} lang={lang} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {found && !okR ? (
              <div className="j6-fixes" translate="no">
                {order.map((j) => {
                  const f = R.fixes[j];
                  return (
                    <button key={r + ':' + j} type="button" data-v={'f' + f[0]} disabled={!canTap} onClick={() => pickFix(j)}
                      className={'j5-lineb kz-a-drop' + (lad.lv >= 3 && f[0] === 'ok' ? ' is-led' : '')}>
                      <code>{jsParts(f[1](lang).trim())}</code>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
          <div className="kz-col"><J11Side A={A} mem={[]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S8 · TRANSFER «Свой цикл»: четыре поля (начало, условие, шаг, что вывести); три цели-карточки; чек-лист «готово»; причины 03, п. 3 ──
const S8_GOALS = [
  () => ['5', '4', '3', '2', '1'],
  () => ['2', '4', '6', '8', '10'],
  (l) => s4Want('jump', 1, 4, l)
];
const s8Code = (v1, v2, v3, v4) => ['for (' + v1 + '; ' + v2 + '; ' + v3 + ') {', '  ' + cLog(v4), '}'];
const noDigits = (x) => x.replace(/\d+/g, '');
function s8Check(card, v1, v2, v3, v4, l) {
  const M = C.s8.msgs;
  const vs = [v1, v2, v3, v4];
  const ph = ['empty1', 'empty2', 'empty3', 'empty4'];
  for (let i = 0; i < 4; i += 1) if (!vs[i]) return { m: M[ph[i]] };
  const code = s8Code(v1, v2, v3, v4);
  const T = S8_GOALS[card](l);
  if (vs.some((x) => hasCyr(x))) return { m: jssCm('s8').cyr, code };
  const U = vs.map(unQ);
  if (/[,;]/.test(U[0]) || /[,;]/.test(U[1]) || /[,;]/.test(U[2]) || /;/.test(U[3])) return { m: M.oneEach, code };
  if (/\+\+|--|\+=|-=/.test(U[1]) || /[<>]/.test(U[2])) return { m: M.swap, code };
  if (SIGN_GAP.test(U[1])) return { m: M.signGap, code };
  if (SINGLE_EQ.test(U[1])) return { m: M.assign, code };
  if (/=>|=</.test(U[1])) return { m: M.gtEq, code };
  if (!/^(let|var|const)\s+[A-Za-z_$][\w$]*\s*=\s*\S/.test(U[0].trim())) return { m: M.noStart, code };
  if (/\+\+|--/.test(U[3]) || SINGLE_EQ.test(U[3])) return { m: M.bodyChange, code };
  const t = runLn(code, null);
  const e = t.e;
  const k = t.logs.length;
  const flags = { a: !e, b: !e && !t.inf, c: !e && !t.inf && k === T.length, d: !e && !t.inf && sameLines(t.logs, T) };
  const res = (m) => ({ m, code, tr: jtr(code), flags });
  if (flags.d) return res(null);
  if (isSyn(e)) return res(M.syntax);
  if (isRef(e)) {
    const n = refName(e);
    if (n && nameIn(v1, n)) return res(M.noStart);
    if (n && (nameIn(v2, n) || nameIn(v3, n)) && !nameIn(v4, n)) return res(M.name);
    if (n && nameIn(v2, n)) return res(M.name);
    return res(n && nameIn(v4, n) ? M.name4 : M.name);
  }
  if (e) return res(/Assignment to constant/.test(e.text) ? M.constChange : M.other);
  // шаг, в котором i только считается (i + 2, i - 1), не меняет i — цикл не движется
  if (!STEP_CHANGES.test(U[2]) && k > 0) return res(M.stepNoChange);
  if (t.inf) return res(M.forever);
  if (k === 0) return res(M.never);
  if (k === T.length && sortedSame(t.logs, T)) return res(M.dir);
  const dl = lineStep(t.logs), dt = lineStep(T);
  if (dl !== null && dt !== null && dl !== 0 && dl !== dt && t.logs[0] === T[0]) return res(M.stepOff); // начало верное, а шаг другой
  if (k === T.length) {
    return res(sameLines(t.logs.map(noDigits), T.map(noDigits)) ? M.values : M.text);
  }
  // нужные числа идут не подряд, а через одно — дело в шаге; подряд (начало или конец) — в начале и условии
  if (k > T.length) return res(isSub(T, t.logs) && !isContig(T, t.logs) ? M.stepOff : M.many);
  if (k < T.length) return res(isSub(t.logs, T) && !isContig(t.logs, T) ? M.stepOff : M.few);
  return res(M.other);
}
function S8({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s8;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j11Prog') : null;
  const ty1 = useTagTyping({ max: 40 });
  const ty2 = useTagTyping({ max: 40 });
  const ty3 = useTagTyping({ max: 40 });
  const ty4 = useTagTyping({ max: 60 });
  const tys = [null, ty1, ty2, ty3, ty4];
  const [act, setAct] = useState(1);
  const [card, setCard] = useState(pr0 ? pr0.card : 1 + Math.floor(Math.random() * 2));
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const prog0 = pr0 ? s8Code(pr0.v1, pr0.v2, pr0.v3, pr0.v4) : null;
  const [shown, setShown] = useState(prog0);
  const [tr, setTr] = useState(prog0 ? jtr(prog0) : null);
  const [runN, setRunN] = useState(0);
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const third = useRef(false);
  const infHit = useRef(false);
  const A = useRun(tr, runN, 460);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const led3 = useIdleLed(canTap && !ok && !!ty1.val && !!ty2.val && !ty3.val, 0);
  const led4 = useIdleLed(canTap && !ok && !!ty1.val && !!ty2.val && !!ty3.val && !ty4.val, 0);
  const leds = [null, led1, led2, led3, led4];
  const pickCard = (i) => {
    if (ok || !canTap || i === card) return;
    sfx('tap', true);
    setCard(i); setShown(null); setTr(null); T.setMsg(null); setFlags(null);
  };
  const run = () => {
    if (!canTap || ok) return;
    const v = tys.slice(1).map((t) => stripSemi(t.val));
    const res = s8Check(card, v[0], v[1], v[2], v[3], lang);
    setFlags(res.flags || null);
    if (res.code) { setShown(res.code); setTr(res.tr || jtr(res.code)); setRunN((x) => x + 1); }
    if (res.m) { if (res.m === c.msgs.forever) infHit.current = true; missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true);
    store.set('j11Prog', { card: card, v1: v[0], v2: v[1], v3: v[2], v4: v[3] });
    put({ done: true });
    log(T.logRec('s8', 'own-for', Object.assign({ card: card, infHit: infHit.current, code: s8Code(v[0], v[1], v[2], v[3]).join('\n') }, helpOf(hm, third.current, misses))));
    sayNow(c.ok, 'cheer');
  };
  const tpl = ['for (', '  console.log('];
  const code = shown || s8Code('¤1', '¤2', '¤3', '¤4');
  const ph = [null, c.ph1, c.ph2, c.ph3, c.ph4];
  const gapF = (j) => (
    <span key={'g' + j} className={'kz-gap c1-slot j1-wide' + (leds[j] ? ' kz-gap-led' : '')}>
      <InlineInput value={tys[j].val} onChange={(x) => { tys[j].setVal(x); T.setMsg(null); }} inputRef={tys[j].inputRef} onEnter={run}
        placeholder={ph[j]} label={ph[j]} max={j === 4 ? 60 : 40} onFocus={() => setAct(j)} />
    </span>
  );
  const semi = (k) => <span key={k} className="j1-punc">;</span>;
  const all = loopLines(code, tr ? A : null, lang).map((x, i) => {
    if (ok) return x;
    const o = { d: 0, cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) };
    if (i === 0) return codeLine('l0', kp(jsParts('for ('), 'f').concat([gapF(1), semi('s1'), ' ', gapF(2), semi('s2'), ' ', gapF(3)], kp(jsParts(') {'), 'e')), o);
    if (i === 1) return codeLine('l1', kp(jsParts('console.log('), 'c').concat([gapF(4)], kp(jsParts(');'), 'z')), Object.assign({}, o, { d: 1 }));
    return x;
  });
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-own j9 j9m j9-own j11 j11-own' + (tr ? '' : ' is-norun')}>
          <div className="kz-col">
            <div className="j7-evs" translate="no">
              {c.cards.map((x, i) => (
                <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickCard(i)} className={'j7-ev' + (card === i ? ' is-on' : '')}>{pick(x)}</button>
              ))}
            </div>
            <div className="j5-rule">{pick(c.goals[card])}</div>
            <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
            <LoopCode key={'k' + card} A={tr ? A : null} code={code} lang={lang} lines={all} cls="kz-code-sm j1-js j1-num" />
            {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example)} /> : null}
          </div>
          <div className="kz-col"><J11Side A={tr ? A : null} mem={[]} /></div>
        </div>
        {!ok ? <KeyRow keys={['<', '>', '=', '+', '-']} ty={tys[act]} canTap={canTap} onCheck={run} ready={!!ty1.val.trim() && !!ty2.val.trim() && !!ty3.val.trim() && !!ty4.val.trim()} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E1 · ACHIEVEMENT: программа ученика по шагам (начало → условие → тело → шаг, метка круга, консоль); плашки; следующий урок ───
const E1_ROLES = { start: '#7C3AED', cond: '#FA4F28', step: '#0FA38E', count: '#B45309' };
function j11Prog(store) {
  const pr = store.get('j11Prog');
  if (pr) return { prog: s8Code(pr.v1, pr.v2, pr.v3, pr.v4), mine: true };
  return { prog: s8Code('let i = 5', 'i > 0', 'i--', 'i'), mine: false };
}
function E1({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e1;
  const store = useStore();
  const base = j11Prog(store);
  const say0 = c.say.map((x) => (x.k === 'own' && !base.mine ? { k: x.k, text: c.ownKodi } : x));
  const [speaker, , spoken] = useVoice(say0.map((x, i) => ({ text: x.text, pose: i === say0.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (say0.find((x) => x.text === speaker.text) || {}).k || null;
  const prog = base.prog;
  const tr = useMemo(() => jtr(prog), [prog.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useRun(tr, 0, 520);
  const lines = loopLines(prog, A, lang);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j11">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' ? ' is-on' : '')}><LoopCode A={A} code={prog} lang={lang} lines={lines} cls="kz-code-sm j1-js j1-num" /></div>
            <J11Side A={A} mem={[]} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E1_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'count') ? ' is-on' : '')} style={{ '--jc': E1_ROLES[k] }}>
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

// =============================================================================
// РЕЕСТР
// =============================================================================
const SCREENS = jssScreens([
  { id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: ({ p }) => <LoopShow p={p} id="s2" d={S2_D} /> },
  { id: 's3', code: 'PREDICT', Comp: S3 },
  { id: 's4', code: 'LEVEL-1', Comp: S4 },
  { id: 's5', code: 'SHOW', Comp: ({ p }) => <LoopShow p={p} id="s5" d={S5_D} /> },
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'CHECK', Comp: S7 },
  { id: 's8', code: 'TRANSFER', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
const lessonArtifact = (store) => { const pr = store.get('j11Prog'); return pr ? { type: 'js-for', code: s8Code(pr.v1, pr.v2, pr.v3, pr.v4).join('\n') } : null; };
