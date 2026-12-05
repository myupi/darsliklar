// =============================================================================
// ДАННЫЕ И ЭКРАНЫ УРОКА 14 «Параметры функции» (решение docs/resheniya-js/urok-14/01 → 02 → 03).
// Движок — tools/jsengine (параметры: шаг вызова { call, bind, depth }, коробки kind 'param' в кадре «… ichida»,
// calcAt шага вызова «bonus(30) → amount = 30»). Основа экранов — Урок 13 (tools/js7/j7.data.jsx): HeadLab, fnLines,
// J7Side, FnShow, сборка карточек, FixLine, своя функция с чек-листом. Своё: подсветка пары «значение ↔ параметр»
// (j8-a0 / j8-a1 — в движке её нет, куски jsParts красятся здесь по номеру лексемы), «Hisob» шага вызова в конце прогона.
// Тексты — C, OUT, UI в j8.src.jsx.
// =============================================================================

// ── Общее ──────────────────────────────────────────────────────────────────────
const top = (k, l) => logL(k, l).trim();
const cLog = (expr) => '  console.log(' + expr + ');';
const coinOf = (l) => jssOutL('coin', l);
const starOf = (l) => jssOutL('star', l);
const coinWord = (l) => coinOf(l).trim();
const J7_RESERVED = { function: 1, if: 1, else: 1, let: 1, const: 1, var: 1, true: 1, false: 1, typeof: 1, return: 1, console: 1 };
const J7_NAME_RE = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
const j7Lev = (a, b) => {
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, (x, i) => [i].concat(Array(n).fill(0)));
  for (let j = 1; j <= n; j += 1) d[0][j] = j;
  for (let i = 1; i <= m; i += 1) for (let j = 1; j <= n; j += 1) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
};
const errOf = (tr) => jsErr(tr.items);
const isRef = (e) => !!e && /ReferenceError/.test(e.text);
const isSyn = (e) => !!e && /SyntaxError/.test(e.text);
const refName = (e) => { const m = e && /ReferenceError: ([\w$]+) is not defined/.exec(e.text); return m ? m[1] : null; };
// «Память» без запуска: что лежит в ней после строк функции (коробка «ƒ» уже на месте).
const memAfter = (code) => { const t = jsTrace(code); const s = t.steps || []; return s.length ? s[s.length - 1].mem || [] : []; };
// Код функций урока: bonus(amount), star(n), prize(coins, stars); q — параметр в блоке в кавычках (S4 R3, S5 X2).
const BONUS = (l, q) => ['function bonus(amount) {', cLog((q ? '"amount"' : 'amount') + ' + "' + coinOf(l) + '"'), '}'];
const STAR = (l, q) => ['function star(n) {', cLog((q ? '"n"' : 'n') + ' + "' + starOf(l) + '"'), '}'];
const PRIZE = (l) => ['function prize(coins, stars) {', cLog('coins + "' + coinOf(l) + '"'), cLog('stars + "' + starOf(l) + '"'), '}'];

// Метка у заголовка функции: «chaqirilmadi» / «2 marta chaqirildi»; не помещается — короткая «2 marta» (как в Уроке 13).
function HeadLab({ n }) {
  const pick = usePick();
  const ref = useRef(null);
  const txt = pick(n ? fillL(UI.calledN, { n: n }) : UI.notCalled);
  const [short, setShort] = useState(false);
  const [rs, setRs] = useState(0);
  useLayoutEffect(() => { setShort(false); }, [txt, rs]);
  useLayoutEffect(() => {
    if (short || !n) return;
    const el = ref.current;
    const line = el && el.closest('.kz-line');
    const box = el && el.closest('.kz-code');
    if (line && box && line.offsetWidth > box.clientWidth + 1) setShort(true);
  });
  useEffect(() => {
    const f = () => setRs((x) => x + 1);
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  return <span ref={ref} className={'j7-hlab' + (n ? ' is-n' : '')}>{short && n ? pick(fillL(UI.calledShort, { n: n })) : txt}</span>;
}

// ── Пара «значение ↔ параметр» (решение 01, раздел 5, п. 7): в строке вызова значения в скобках, в заголовке — имена
// параметров получают классы j8-a0, j8-a1 по номеру (запятые верхнего уровня). Движок такого не умеет — красим куски
// jsParts по номеру лексемы (ключ 't' + номер).
function argMarks(text) {
  const ts = jsLex(String(text).trim(), true);
  const marks = {};
  const i0 = ts.findIndex((k) => k.t === 'p' && k.v === '(');
  if (i0 < 0) return marks;
  let d = 0, idx = 0;
  for (let j = i0; j < ts.length; j += 1) {
    const k = ts[j];
    if (k.t === 'p' && (k.v === '(' || k.v === '[' || k.v === '{')) { d += 1; if (d === 1) continue; }
    if (k.t === 'p' && (k.v === ')' || k.v === ']' || k.v === '}')) { d -= 1; if (d === 0) break; }
    if (d === 1 && k.t === 'p' && k.v === ',') { idx += 1; continue; }
    if (d >= 1) marks[j] = idx;
  }
  return marks;
}
const tokIdx = (el) => (React.isValidElement(el) && /^t\d+$/.test(String(el.key)) ? Number(String(el.key).slice(1)) : -1);
function pairParts(text) {
  const marks = argMarks(text);
  return jsParts(String(text).trim()).map((el) => {
    const j = tokIdx(el);
    return j >= 0 && marks[j] != null ? React.cloneElement(el, { className: el.props.className + ' j8-a' + Math.min(marks[j], 1) }) : el;
  });
}
// Третья ступень S4 R3: горит строка в кавычках с именем параметра ("amount", "n").
function quoteParts(text, word) {
  const ts = jsLex(String(text).trim(), true);
  return jsParts(String(text).trim()).map((el) => {
    const j = tokIdx(el);
    return j >= 0 && ts[j] && ts[j].t === 'str' && ts[j].v.slice(1, -1) === word ? React.cloneElement(el, { className: el.props.className + ' j8-q' }) : el;
  });
}
const isHeadLine = (t) => /^\s*function\b/.test(String(t));
const isCallLine = (t) => /^[A-Za-z_$][\w$]*\s*\(.*\)\s*;?$/.test(String(t).trim()) && !/^(console|function)\b/.test(String(t).trim());
// Строки, где горит пара: пока JavaScript в блоке — заголовок и строка вызова (A.callAt).
const pairOn = (code, A) => {
  if (!A || !A.callAt) return null;
  const o = {}; o[A.callAt] = 1;
  code.forEach((t, i) => { if (isHeadLine(t)) o[i + 1] = 1; });
  return o;
};
// Строки кода с ходом выполнения, меткой у заголовка и подсветкой пары (pair — номера строк с 1; ex.parts — свои куски).
function fnLines(code, A, pick, extra, pair) {
  const P = pair || pairOn(code, A) || {};
  return code.map((t, i) => {
    const n = i + 1;
    const ex = extra ? extra(i) : {};
    const o = Object.assign({}, ex, { cls: (A ? execCls(A, n) : '') + (ex.cls || '') });
    delete o.parts;
    const parts = ex.parts || (P[n] ? pairParts(t) : jsParts(String(t).trim()));
    const h = A && A.heads && A.heads[n];
    // Движок считает вызовы по возвратам: пока JavaScript в блоке (или блок упал с ошибкой), метка «chaqirilmadi» неверна —
    // её не ставим, если блок уже начат (строка за заголовком не серая).
    const inBlock = h && !h.n && A.k && !(A.wait && A.wait[n + 1]) && (A.callAt || A.errLine);
    if (h && (h.made || h.n) && !inBlock) return codeLine('l' + i, parts.concat([' ', <HeadLab key="hl" n={h.n} />]), Object.assign({ d: indOf(t) }, o));
    return codeLine('l' + i, parts, Object.assign({ d: indOf(t), cls: 'j1-line' }, o));
  });
}
// «Hisob» (решение 01, раздел 3): пока идёт прогон — шаг выполнения (строка вызова или блока); в конце — последний вызов.
const callCalc = (code, tr, upto) => {
  const st = (tr && tr.steps) || [];
  for (let k = Math.min(upto, st.length); k >= 1; k -= 1) if (st[k - 1].call != null && st[k - 1].bind && st[k - 1].bind.length) return calcAt(code, tr, k);
  return [];
};
const hisobOf = (code, tr, A) => (!tr || !A || !A.k || A.errLine ? [] : A.fresh ? lastCalc(code, tr, A.k) : callCalc(code, tr, A.k));
const Hisob = ({ code, tr, A }) => { const s = hisobOf(code, tr, A); return s.length ? <JsCalc steps={s} cls="j8-calc" /> : null; };
// Правая колонка: «Память» и консоль.
function J7Side({ A, mem, items }) {
  return (
    <div className="j2-side">
      <JsMem mem={A ? A.mem : mem} />
      <div className="j1-concard"><JsConsole items={A ? A.shown : items || []} empty={UI.conEmpty} /></div>
    </div>
  );
}

// Журнал (как в Уроке 13): высшая ступень помощи за весь экран; selfSolved — третьей ступени не было, helped — была любая.
function useHelpMax(lad) {
  const m = useRef(0);
  if (lad.lv > m.current) m.current = lad.lv;
  return m;
}
const helpOf = (m, third) => ({ selfSolved: !third && m.current < 3, helped: !!third || m.current > 0 });
// У каждого промаха свой невидимый хвост — панель ошибки открывается и на той же причине; в голос хвост не уходит.
// zwN: невидимые U+200B — панель, закрытая «Tushunarli», запоминает текст и тот же текст больше не открывает; поэтому
// повтор причины и подсказки нового раунда (S4, S8 — те же тексты) отличаются числом невидимых знаков.
const zwN = (m, n) => { if (!m || typeof m !== 'object') return m; const o = {}; for (const k in m) o[k] = m[k] + '​'.repeat(n); return o; };
const missN = (T, m, sayNow) => { T.miss(m, sayNow); T.setMsg(zwN(m, T.st.current.misses)); };
// Имя fn без скобок где-то в строке (имя в кавычках — текст: строки срезаются до проверки).
const reEsc = (x) => x.replace(/[$]/g, '\\$');
const unQ = (v) => v.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, '""');
const bareIn = (v, fn) => new RegExp('(^|[^\\w$])' + reEsc(fn) + '(?![\\w$])(?!\\s*\\()').test(unQ(v));
// Одиночный «=» (рядом нет =, !, <, >) — решение 03, раздел 3.
const J8_ASSIGN = /(^|[^=!<>])=(?![=<>])/;

// ── S1 · HOOK «Две копии» ──────────────────────────────────────────────────────
const S1_CODE = byLang((l) => ['function bonus20() {', logL('p20', l), '}', 'function bonus50() {', logL('p50', l), '}', 'bonus20();', 'bonus50();']);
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
      sfx('soft', true); put({ done: true });
      log({ screenId: 's1', type: 'hook', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0, selfSolved: true, helped: false });
      sayNow(c.two, 'wonder'); say(c.riddle, 'curious');
    }, (t.n + 1) * 560 * (reduceMotion() ? 0.05 : 1) + 200);
  };
  const done = solved || !!(tr && !A.fresh);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.askDone : c.ask} />
        <div className="kz-scene j1-scene j1-pair j8 j8-s1">
          <div className="kz-col">
            <KzCode lines={fnLines(code, tr ? A : null, pick)} cls="kz-code-sm j1-js j1-num" />
          </div>
          <div className="kz-col"><J7Side A={tr ? A : null} mem={[]} /></div>
        </div>
        {!tr ? <RunBar onRun={run} ready={canTap} canTap={canTap} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S2, S7 · SHOW: показ фазами (код, остановки, реплики steps), метка у заголовка, пара и «Hisob» ────────────
function FnShow({ p, id, d }) {
  const pick = usePick();
  const c = C[id];
  const phases = d.phases;
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const codes = phases.map((ph) => pick(ph.code));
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
    steps.push({ wait: 600 * ms });
    let from = 1;
    (pl.stops || [n]).forEach((stop, j) => {
      for (let s = from; s <= stop; s += 1) {
        const ss = s;
        const st = trs[i].steps[ss - 1] || {};
        steps.push({ act: () => { sfx(st.call != null || st.ret != null ? 'blip' : 'pop', true); setK(ss); } });
        steps.push({ wait: (st.call != null || st.ret != null ? 1100 : 750) * ms });
      }
      from = Math.max(from, stop + 1);
      steps.push({ say: [{ text: c.steps[si], pose: (pl.poses && pl.poses[j]) || 'point' }] });
      si += 1;
    });
    for (let s = from; s <= n; s += 1) { const ss = s; steps.push({ act: () => setK(ss) }); steps.push({ wait: 700 * ms }); }
    steps.push({ act: () => setK(99) });
    steps.push({ wait: 500 * ms });
  });
  steps.push({ act: () => put({ done: true }) });
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = codes[ph];
  const A = traceView(trs[ph], k);
  const newAt = phases[ph].newAt;
  const lines = fnLines(code, k === 0 ? null : A, pick, (i) => ({ cls: (k === 0 ? ' j2-dim' : '') + (newAt === i ? ' is-new j7-newl' : '') }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene j1-scene j1-pair j8 j8m j8-show">
          <div className="kz-col">
            {phases.length > 1 ? <span className="j5-runs">{phases.map((x, i) => <i key={i} className={i < ph ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(UI.runN)} {i + 1}</i>)}</span> : null}
            <KzCode key={ph} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {k ? <Hisob code={code} tr={trs[ph]} A={A} /> : null}
          </div>
          <div className="kz-col"><J7Side A={k === 0 ? null : A} mem={[]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}
const S2_D = { phases: [
  { code: byLang((l) => BONUS(l).concat(['bonus(30);'])), stops: [1, 2, 3, 4], poses: ['explain', 'point', 'point', 'explain'] },
  { code: byLang((l) => BONUS(l).concat(['bonus();'])), stops: [3, 4], newAt: 3, poses: ['wonder', 'smile'] }
] };
const S7_D = { phases: [
  { code: byLang((l) => PRIZE(l).concat(['prize(50, 5);'])), stops: [2, 5], poses: ['explain', 'smile'] },
  { code: byLang((l) => PRIZE(l).concat(['prize(5, 50);'])), stops: [2, 5], newAt: 4, poses: ['point', 'explain'] }
] };

// ── S3 · LEVEL-1 «Дай функции число»: R1 — пропуск в скобках вызова, R2 — вся строка; причины — порядок решения 03 ──
const S3_TAIL2 = (l) => [top('lvl1', l), 'bonus(20);', top('lvl2', l)];
const s3Code = (r, raw, l) => (r === 0 ? BONUS(l).concat(['bonus(' + raw + ');']) : BONUS(l).concat(S3_TAIL2(l), [raw]));
// Число и сразу слово («50 монет», «50 tanga»): причина words раньше cyr (решение по оценке, п. 4; S8 R3 — то же).
// После числа — буква (у решения — «не цифра, не пробел, не , . )»: так «50;» или «50+5» тоже были бы «словом»).
const J8_NUMWORD = /^\d+\s*\p{L}/u;
// Причина промаха раунда r. raw — ввод после trim (R2: «;» в конце срезан). m: null — верно; run — показать прогон.
function s3Reason(r, raw, l) {
  const M = C.s3.msgs;
  const v = raw;
  const Cw = coinWord(l);
  const cn = (n) => n + coinOf(l);
  if (r === 0) {
    if (!v) return { m: M.empty };
    const code = s3Code(0, v, l);
    if (J8_NUMWORD.test(v)) return { m: M.words };
    if (hasCyr(v)) return { m: jssCm('s3').cyr, code };
    if (/\bbonus\b/.test(v)) return { m: M.whole };
    if (J8_ASSIGN.test(unQ(v))) return { m: M.assignArg };
    const tr = jsTrace(code);
    const e = errOf(tr);
    const logs = jsLogs(tr.items);
    const R0 = { code, tr };
    if (isRef(e) && refName(e) === 'amount') return Object.assign(R0, { m: M.nameOut });
    if (isRef(e)) return Object.assign(R0, { m: M.notNum });
    if (isSyn(e) && /[A-Za-z]/.test(v)) return Object.assign(R0, { m: M.words });
    if (e) return Object.assign(R0, { m: M.syntax });
    if (logs.length && new RegExp('(^|\\s)' + reEsc(Cw) + '\\s+' + reEsc(Cw) + '$').test(logs[logs.length - 1])) return Object.assign(R0, { m: M.twice });
    if (logs.length !== 1 || logs[0] !== cn(50)) return Object.assign(R0, { m: M.num });
    return Object.assign(R0, { m: null });
  }
  if (!v) return { m: M.empty2 };
  const code = s3Code(1, v, l);
  if (hasCyr(v)) return { m: jssCm('s3').cyr, code };
  if (/\bfunction\b/.test(v)) return { m: M.decl };
  if (/[{}]/.test(v)) return { m: M.brace };
  if (/console\s*\.\s*log/.test(v)) return { m: M.log };
  if (J8_ASSIGN.test((unQ(v).match(/\([^()]*\)/g) || []).join(' '))) return { m: M.assignArg };
  const tr = jsTrace(code);
  const e = errOf(tr);
  const logs = jsLogs(tr.items);
  const R0 = { code, tr };
  if (isRef(e) && refName(e) === 'amount') return Object.assign(R0, { m: M.nameOut });
  if (isRef(e)) return Object.assign(R0, { m: M.name });
  if (e) return Object.assign(R0, { m: M.syntax2 });
  const want = [jssOutL('lvl1', l), cn(20), jssOutL('lvl2', l), cn(100)];
  if (logs.join('\n') === want.join('\n')) return Object.assign(R0, { m: null });
  if (logs.length === 3 && bareIn(v, 'bonus')) return Object.assign(R0, { m: M.noParens });
  if (logs.length === 3) return Object.assign(R0, { m: M.noCall });
  if (logs.length > 4) return Object.assign(R0, { m: M.many });
  const lastL = logs[logs.length - 1];
  if (lastL === cn('undefined')) return Object.assign(R0, { m: M.noArg });
  if (lastL === cn(20)) return Object.assign(R0, { m: M.same });
  return Object.assign(R0, { m: M.num });
}
function S3({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const last = 1;
  const [r, setR] = useState(solved ? last : 0);
  const [okR, setOkR] = useState(solved);
  const ty = useTagTyping({ max: 40 });
  const TR = c.rounds[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const doneCode = s3Code(1, 'bonus(100);', lang);
  const base = r === 0 ? BONUS(lang).concat(['bonus(¤);']) : BONUS(lang).concat(S3_TAIL2(lang), ['¤']);
  const gapAt = base.length - 1;
  const [shown, setShown] = useState(solved ? doneCode : null);
  const [tr, setTr] = useState(solved ? jsTrace(doneCode) : null);
  const [runN, setRunN] = useState(0);
  const A = useTraceAnim(tr, runN);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0 });
  const third = useRef(false);
  const [waitNext, setWaitNext] = useState(false);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.rounds[0].say, pose: solved ? 'smile' : 'explain' }]);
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
      rs.current = { tries: 0, misses: 0 };
      sayNow(c.rounds[1].say, 'explain');
    }, reduceMotion() ? 100 : 700);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = () => {
    if (!canTap || okR || waitNext) return;
    const raw0 = JS_Q(ty.val).trim();
    const raw = r === 0 ? raw0 : raw0.replace(/;\s*$/, '').trim();
    rs.current.tries += 1;
    const res = s3Reason(r, raw, lang);
    if (res.code) { setShown(res.code); setTr(res.tr || jsTrace(res.code)); setRunN((x) => x + 1); }
    if (res.m) { rs.current.misses += 1; missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: rs.current.misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3, helped: T.lad.lv > 0 };
    if (r < last) { sfx('ok', true); sayNow(TR.right, 'smile'); setWaitNext(true); return; }
    sfx('win', true); put({ done: true });
    log(T.logRec('s3', 'write-arg', Object.assign({ correct: true, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current }, helpOf(hm, third.current))));
    sayNow(c.ok, 'cheer');
  };
  const code = shown || base;
  const all = fnLines(code, tr ? A : null, pick).map((x, i) => (
    i === gapAt && !okR ? gapLine('l' + i, base[gapAt], gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 40, led, r === 1), { cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) }) : x));
  const mem0 = memAfter(BONUS(lang));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <div className="kz-scene j1-scene j1-pair j7-gap j8 j8m j8-s3">
          <div className="kz-col">
            <span className="j1-dots">{[0, 1].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            <div className="j5-rule">{pick(TR.goal)}</div>
            <KzCode key={r} lines={all} cls="kz-code-sm j1-js j1-num" />
            {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            {!okR && T.lad.lv >= 3 ? <HelpCode code={TR.example} /> : null}
          </div>
          <div className="kz-col"><J7Side A={tr ? A : null} mem={mem0} /></div>
        </div>
        {!okR ? <KeyRow keys={['(', ')', '"', ';']} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= (r === 0 ? 1 : 3)} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S4 · PREDICT: варианты — мини-консоли; R1 — разгадка загадки; близнецы; третья ступень — пара или кавычки ────
// Строка варианта: [число, 'c' | 's'] — «20 tanga» / «5 yulduz»; 'redErr' — красная ошибка.
const mcl = (x, l) => (x === 'redErr' ? jssOutL('redErr', l) : x[0] + (x[1] === 's' ? starOf(l) : coinOf(l)));
const S4_ROUNDS = [
  { code: byLang((l) => BONUS(l).concat(['bonus(20);', 'bonus(50);'])), a: 1, keys: ['kodi', null, 'last', 'word'],
    opts: [[[20, 'c'], [20, 'c']], [[20, 'c'], [50, 'c']], [[50, 'c'], [50, 'c']], [['amount', 'c'], ['amount', 'c']]],
    twin: { code: byLang((l) => STAR(l).concat(['star(5);', 'star(10);'])), a: 3,
      opts: [[[5, 's'], [5, 's']], [[10, 's'], [10, 's']], [['n', 's'], ['n', 's']], [[5, 's'], [10, 's']]] } },
  { code: byLang((l) => BONUS(l).concat(['bonus(30);', 'bonus();'])), a: 2, keys: ['remember', 'err', null, 'skip'],
    opts: [[[30, 'c'], [30, 'c']], [[30, 'c'], 'redErr'], [[30, 'c'], ['undefined', 'c']], [[30, 'c']]],
    twin: { code: byLang((l) => STAR(l).concat(['star(10);', 'star();'])), a: 0,
      opts: [[[10, 's'], ['undefined', 's']], [[10, 's'], [10, 's']], [[10, 's']], [[10, 's'], 'redErr']] } },
  { code: byLang((l) => BONUS(l, true).concat(['bonus(30);'])), a: 0, q: 'amount', keys: [null, 'value', 'und', 'err'],
    opts: [[['amount', 'c']], [[30, 'c']], [['undefined', 'c']], ['redErr']],
    twin: { code: byLang((l) => STAR(l, true).concat(['star(5);'])), a: 2, q: 'n',
      opts: [[[5, 's']], [['undefined', 's']], [['n', 's']], ['redErr']] } }
];
function S4({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s4;
  const log = useLog();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => S4_ROUNDS.map((R, i) => Object.assign({}, R, { why: c.rounds[i].why, no: c.rounds[i].no, ri: i, twin: Object.assign({}, R.twin, { why: c.rounds[i].twin.why, ri: i }) })), []); // eslint-disable-line react-hooks/exhaustive-deps
  const tw = useTwinQueue(base);
  const RS = tw.q;
  const [r, setR] = useState(solved ? base.length - 1 : 0);
  const [ans, setAns] = useState(solved ? base[base.length - 1].a : null);
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const misses = useRef(0), taps = useRef(0), twins = useRef(0), twinMiss = useRef(0), missR = useRef({}), riddleA = useRef(null);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = RS[r];
  const code = pick(R.code);
  const tr = useMemo(() => jsTrace(code), [r, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useTraceAnim(ans != null ? tr : null, r);
  const [waitNext, setWaitNext] = useState(false);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => {
    if (!waitNext || !spoken || (ans != null && A.fresh)) return;
    setWaitNext(false);
    tm.current = setTimeout(() => { setR((x) => x + 1); setAns(null); }, reduceMotion() ? 200 : 900);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  // Вторая ступень — своя у раунда (решение по оценке, п. 7); близнец берёт подсказку своего раунда (ri).
  const hints = [c.hints[0], (c.rounds[R.ri] && c.rounds[R.ri].hint2) || c.hints[1], c.hints[2]];
  const tap = (i) => {
    if (!canTap || solved || ans != null || waitNext) return;
    const ok = i === R.a;
    taps.current += 1;
    setAns(i);
    if (r === 0 && riddleA.current == null) riddleA.current = i;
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
    const isR1 = !R.isTwin && R.ri === 0;
    let speech = ok ? joinL(praiseAt(c.right, R.ri), m) : m;
    if (isR1) speech = joinL(speech, c.riddle);
    if (lastR) {
      put({ done: true });
      log({ screenId: 's4', type: 'predict-param', correct: twinMiss.current === 0, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3, helped: hm.current > 0, rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: RS.filter((x, k) => !x.isTwin && !missR.current[k]).length, riddleAnswer: riddleA.current });
      sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
      return;
    }
    if (!ok && !R.isTwin) speech = joinL(speech, jssUi('twinNext'));
    sayNow(speech, ok ? 'smile' : 'think');
    setWaitNext(true);
  };
  const lit = ans == null && !solved && lad.lv >= 3;
  const litPair = {};
  if (lit && !R.q) code.forEach((t, i) => { if (isHeadLine(t) || isCallLine(t)) litPair[i + 1] = 1; });
  const lines = fnLines(code, ans != null ? A : null, pick, (i) => (lit && R.q && i === 1 ? { parts: quoteParts(code[i], R.q), cls: ' is-hl' } : {}), lit ? litPair : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <div className={'kz-scene j1-scene j1-pair j1-predict j7-pred j8 j8-pred' + (ans != null ? ' j8m' : '')}>
          <div className="kz-col">
            <Dots RS={RS} r={r} done={ans != null} />
            <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
            <div className={'j1-opts j7-opts' + (ans != null ? ' is-answered' : '')} key={'o' + r}>
              {R.opts.map((o, i) => (
                <button key={i} type="button" data-v={'o' + i} disabled={!canTap || solved || ans != null || waitNext}
                  className={'j1-opt j7-opt kz-a-drop' + (ans != null && i === R.a ? ' is-ok' : '') + (bad === i || (ans === i && i !== R.a) ? ' is-bad' : '')} onClick={() => tap(i)} translate="no">
                  <span className="j7-mc">{o.map((x, j) => <span key={j} className={'j7-mcl' + (x === 'redErr' ? ' is-err' : '')}>{mcl(x, lang)}</span>)}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="kz-col"><J7Side A={ans != null ? A : null} mem={[]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S5 · LEVEL-2 «Собери функцию с параметром»: карточки по порядку; потом в строке 8 «50» → «100» ─────────────
const S5_CARDS = [
  { key: 'A', text: () => 'function bonus(amount) {' },
  { key: 'B', text: (l) => logL('done', l) },
  { key: 'C', text: (l) => cLog('amount + "' + coinOf(l) + '"') },
  { key: 'D', text: () => '}' },
  { key: 'X1', text: () => 'function bonus() {' },
  { key: 'X2', text: (l) => cLog('"amount" + "' + coinOf(l) + '"') },
  { key: 'X3', text: () => 'function bonus(20) {' }
];
const S5_ORDER = ['A', 'B', 'C', 'D'];
const S5_TAIL = (l, last) => [top('lvl1', l), 'bonus(20);', top('lvl2', l), 'bonus(' + last + ');'];
// Причина по месту (0…3) и карточке — таблица решения 03.
function s5Miss(k, key) {
  const M = C.s5.msgs;
  if (key === 'X2') return M.quoted;
  if (k === 0) return key === 'D' ? M.p1Close : key === 'X1' ? M.noParam : key === 'X3' ? M.valueInHead : M.p1Body;
  if (key === 'X1' || key === 'X3') return k === 3 ? M.headClose : M.headBody;
  if (key === 'C') return M.order;
  return M.early;
}
function S5({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s5;
  const log = useLog();
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const N = S5_ORDER.length;
  const [k, setK] = useState(solved ? N : 0);
  const [order] = useState(() => shuffled(S5_CARDS.length));
  const [bad, setBad] = useState(null);
  const [ledK, setLedK] = useState(null);
  const [exK, setExK] = useState(null);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const posMiss = useRef([0, 0, 0, 0]);
  const litUsed = useRef(false), third = useRef(false);
  const [phase, setPhase] = useState(solved ? 3 : 0); // 0 — сборка, 1 — первый запуск, 2 — печать «100», 3 — второй запуск
  const [typed, setTyped] = useState(null);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.swap : c.say, pose: solved ? 'smile' : 'wonder' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || phase === 3, spoken);
  const litLast = useRef(false);
  const fnCode = S5_ORDER.map((key) => S5_CARDS.find((x) => x.key === key).text(lang));
  const full = (lastV) => fnCode.concat(S5_TAIL(lang, lastV));
  const [tr, setTr] = useState(solved ? jsTrace(full(100)) : null);
  const [runN, setRunN] = useState(0);
  const A = useTraceAnim(tr, runN);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  // ok — после первого запуска; когда отзвучит — печать «100» в строке 8 и swap, второй запуск под неё (правка H).
  const [okSaid, setOkSaid] = useState(false);
  useEffect(() => {
    if (phase !== 1 || !okSaid || !spoken) return;
    setPhase(2);
    const steps = ['5', '', '1', '10', '100'];
    sayNow(c.swap, 'explain');
    steps.forEach((s, i) => later(() => setTyped(s), 160 * (i + 1)));
    later(() => {
      setTyped(null); setPhase(3); setTr(jsTrace(full(100))); setRunN((x) => x + 1); sfx('pop', true);
      put({ done: true });
    }, 160 * steps.length + 400);
  }, [phase, okSaid, spoken]); // eslint-disable-line react-hooks/exhaustive-deps
  const finish = () => {
    sfx('win', true);
    log(T.logRec('s5', 'build-param-fn', Object.assign({ correct: !litUsed.current, depth: hm.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current }, helpOf(hm, third.current))));
    const t1 = jsTrace(full(50));
    setTr(t1); setRunN((x) => x + 1); setPhase(1);
    // Если последнюю карточку нажали подсвеченной, «почему» ещё звучит — похвала встаёт за ним в очередь.
    later(() => { if (litLast.current) say(c.ok, 'cheer'); else sayNow(c.ok, 'cheer'); setOkSaid(true); }, (t1.n + 1) * 560 + 400);
  };
  const tap = (key) => {
    if (!canTap || k >= N) return;
    if (key !== S5_ORDER[k]) {
      const j = posMiss.current[k]; posMiss.current[k] = j + 1;
      shake(setBad, key);
      const m = j === 0 ? s5Miss(k, key) : j === 1 ? c.hints[1] : j === 2 ? c.hints[2] : c.hintLit;
      if (j === 2) { setExK(k); third.current = true; }
      if (j >= 3) { setLedK(k); third.current = true; }
      missN(T, m, sayNow); return;
    }
    const lit = ledK === k;
    if (lit) litUsed.current = true;
    if (T.lad.lv >= 3) third.current = true;
    T.hit(); sfx('pop', true); setLedK(null); setExK(null); T.lad.clear();
    // Подсвеченную карточку нажали — Коди говорит, почему она здесь (решение по оценке, п. 3); пока он говорит,
    // следующее место не нажимается (useCanAnswer).
    if (lit && c.litWhy[k]) { sayNow(c.litWhy[k], 'explain'); if (k === N - 1) litLast.current = true; }
    const nk = k + 1;
    setK(nk);
    if (nk >= N) finish();
  };
  let lines;
  if (k >= N) {
    const code = full(phase >= 3 || solved ? 100 : 50);
    lines = fnLines(code, A, pick, (i) => ({ cls: i === 7 && phase === 2 ? ' is-hl j7-typing' : '' }));
    if (phase === 2 && typed != null) lines[7] = codeLine('l7', jsParts('bonus(' + typed + ');').concat([<span key="car" className="j2-caret" aria-hidden="true" />]), { d: 0, cls: 'is-hl j1-line j7-typing' });
  } else {
    const placed = S5_ORDER.slice(0, k).map((key) => S5_CARDS.find((x) => x.key === key).text(lang));
    lines = placed.map((t, i) => jsL('p' + i, 0, t, { cls: i === k - 1 ? ' is-new' : '' }));
    for (let i = k; i < N; i += 1) lines.push(codeLine('s' + i, [<span key="sl" className={'j7-slot' + (i === k ? ' is-now' : '')} aria-hidden="true" />], { d: i === 1 || i === 2 ? 1 : 0, cls: i === k ? 'is-hl j1-line' : 'j2-dim' }));
    S5_TAIL(lang, 50).forEach((t, i) => lines.push(jsL('t' + i, 0, t, { cls: ' j2-dim' })));
  }
  const showEx = k < N && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const fullCode = k >= N ? full(phase >= 3 || solved ? 100 : 50) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={k >= N ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={k >= N ? c.goal : c.ask} hint={k >= N ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-build j8 j8-build' + (k < N ? ' is-part' : '')}>
          <div className="kz-col">
            {k < N ? <div className="j5-rule">{pick(c.goal)}</div> : null}
            <KzCode key={k >= N ? 'full' : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {k >= N && tr && phase !== 2 ? <Hisob code={fullCode} tr={tr} A={A} /> : null}
            {showEx ? <HelpCode code={STAR(lang).map((x) => x).join('\n')} /> : null}
            {k < N ? (
              <div className="j7-cards" translate="no">
                {order.map((ix) => {
                  const cd = S5_CARDS[ix];
                  const used = S5_ORDER.slice(0, k).indexOf(cd.key) >= 0;
                  const led = (ledK === k) && cd.key === S5_ORDER[k];
                  return (
                    <button key={cd.key} type="button" data-v={'c' + cd.key} disabled={!canTap || used} onClick={() => tap(cd.key)}
                      className={'j7-card' + (used ? ' is-used' : '') + (bad === cd.key ? ' is-bad' : '') + (led ? ' is-led' : '')}>
                      <code>{jsParts(cd.text(lang).trim())}</code>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
          <div className="kz-col"><J7Side A={tr ? A : null} mem={[]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S6 · LEVEL-2 «Что в сундуке?»: пропуск на месте заголовка; значение-текст; причины — порядок решения 03 ──────
const S6_TAIL = (l) => [cLog('"' + jssOutL('chest', l) + '" + gift'), '}', 'chest("' + jssOutL('key', l) + '");', 'chest("' + jssOutL('sword', l) + '");'];
const S6_HEAD_DONE = 'function chest(gift) {';
function s6Reason(raw, l) {
  const M = C.s6.msgs;
  let v = raw.replace(/\s*\{\s*$/, '').trim();
  if (!v) return { m: M.empty };
  const code = (h) => [h + ' {'].concat(S6_TAIL(l));
  if (hasCyr(v)) return { m: jssCm('s6').cyr, v, code: code(v) };
  const w0 = (/^[A-Za-z_$][\w$]*/.exec(v) || [''])[0];
  const fnLike = (w) => !!w && w !== 'function' && (w.toLowerCase() === 'function' || j7Lev(w.toLowerCase(), 'function') <= 2);
  if (/;\s*$/.test(v) && (w0 === 'function' || fnLike(w0))) return { m: M.semi, v, code: code(v) };
  v = v.replace(/[;\s]+$/, '').trim();
  const cd = code(v);
  if (/[{}]/.test(v)) return { m: M.brace, v, code: cd };
  if (fnLike(w0)) return { m: M.kwTypo, v, code: cd };
  if (w0 !== 'function') return { m: M.noKw, v, code: cd };
  if (!/^function\s+[A-Za-z_$][\w$]*\s*\(/.test(v)) return { m: M.noParen, v, code: cd };
  const inner = /\(\s*(\S)/.exec(v);
  if (inner && /["'`\d]/.test(inner[1])) return { m: M.valueInHead, v, code: cd };
  const tr = jsTrace(cd);
  const e = errOf(tr);
  if (e && !isRef(e)) return { m: M.syntax, v, code: cd, tr };
  if (isRef(e) && e.line === 4) return { m: M.name, v, code: cd, tr };
  if (isRef(e) && e.line === 2 && refName(e) === 'gift') return { m: /\(\s*\)/.test(v) ? M.noParam : M.paramName, v, code: cd, tr };
  const want = [jssOutL('chest', l) + jssOutL('key', l), jssOutL('chest', l) + jssOutL('sword', l)];
  if (!e && jsLogs(tr.items).join('\n') === want.join('\n')) return { m: null, v, code: cd, tr };
  return { m: M.other, v, code: cd, tr };
}
function S6({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const ty = useTagTyping({ max: 40 });
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const base = ['¤ {'].concat(S6_TAIL(lang));
  const doneCode = [S6_HEAD_DONE].concat(S6_TAIL(lang));
  const [ok, setOk] = useState(solved);
  const [shown, setShown] = useState(solved ? doneCode : null);
  const [tr, setTr] = useState(solved ? jsTrace(doneCode) : null);
  const [runN, setRunN] = useState(0);
  const A = useTraceAnim(tr, runN);
  const third = useRef(false);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led = useIdleLed(canTap && !ok && !ty.val, 0);
  const run = () => {
    if (!canTap || ok) return;
    const res = s6Reason(JS_Q(ty.val).trim(), lang);
    if (res.code) { setShown(res.code); setTr(res.tr || jsTrace(res.code)); setRunN((x) => x + 1); }
    if (res.m) { missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    T.hit(); sfx('win', true); setOk(true); put({ done: true, v: res.v });
    log(T.logRec('s6', 'write-param-head', helpOf(hm, third.current)));
    sayNow(c.ok, 'cheer');
  };
  const code = shown || base;
  const all = fnLines(code, tr ? A : null, pick, (i) => ({ cls: tr ? '' : (i > 0 ? ' j2-dim' : '') })).map((x, i) => (
    i === 0 && !ok ? gapLine('l0', '¤ {', gapOf('g', ty, T.setMsg, run, c.ph, c.ask, 40, led, true), { cls: 'is-hl j1-line' + execCls(tr ? A : null, 1) }) : x));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <div className="kz-scene j1-scene j1-pair j7-gap j8 j8m j8-s6">
          <div className="kz-col">
            <div className="j5-rule">{pick(c.goal)}</div>
            <KzCode lines={all} cls="kz-code-sm j1-js j1-num" />
            {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            {!ok && T.lad.lv >= 3 ? <HelpCode code="function door(color)" /> : null}
          </div>
          <div className="kz-col"><J7Side A={tr ? A : null} mem={[]} /></div>
        </div>
        {!ok ? <KeyRow keys={['(', ')']} ty={ty} canTap={canTap} onCheck={run} ready={ty.val.trim().length >= 8} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S8 · CHECK «Найди и почини»: R1–R2 — строку найти, исправление выбрать (свои wrong / fnOk / belowRt);
// R3 — поле в строке вызова prize(¤); (решение по оценке, п. 1): строку не ищут, сначала прогон с поломкой ──────
const S8_RD = [
  { code: (l) => BONUS(l).concat([top('lvl1', l), 'bonus(20);', top('lvl2', l), '¤']), at: 6, bad: () => 'bonus();',
    fixes: [['ok', () => 'bonus(50);'], ['nameOut', () => 'bonus(amount);'], ['decl', () => 'function bonus(50);']], notes: { 0: 'fnOk', 1: 'fnOk', 2: 'fnOk', 3: 'wrong', 4: 'wrongLine5', 5: 'wrong' } },
  { code: () => ['function bonus(amount) {', '¤', '}', 'bonus(20);', 'bonus(50);'], at: 1, bad: (l) => cLog('amout + "' + coinOf(l) + '"'), sayKey: 'r2say',
    fixes: [['ok', (l) => cLog('amount + "' + coinOf(l) + '"')], ['quote', (l) => cLog('"amout" + "' + coinOf(l) + '"')], ['fixed', (l) => cLog('20 + "' + coinOf(l) + '"')]],
    notes: { 0: 'headOk', 2: 'wrong', 3: 'callLine', 4: 'belowRt' } },
  { code: (l) => PRIZE(l).concat(['¤']), at: 4, bad: () => 'prize(5, 50);', good: () => 'prize(50, 5);', sayKey: 'r3say', gap: 'prize(¤);' }
];
// R3: причина по порядку решения (п. 1). raw — ввод в скобках (без «;» в конце). m: null — верно; code — показать прогон.
const s8Args = (v) => v.split(',').map((x) => x.trim()).filter(Boolean).length;
function s8r3(raw, l) {
  const M = C.s8.rounds[2].msgs;
  const v = raw;
  if (!v) return { m: M.empty };
  if (J8_NUMWORD.test(v)) return { m: M.words };
  if (hasCyr(v)) return { m: M.cyr };
  if (J8_ASSIGN.test(unQ(v))) return { m: M.assign };
  const code = PRIZE(l).concat(['prize(' + v + ');']);
  const tr = jsTrace(code);
  const e = errOf(tr);
  const logs = jsLogs(tr.items);
  const R0 = { code };
  if (isRef(e) && (refName(e) === 'coins' || refName(e) === 'stars')) return Object.assign(R0, { m: M.nameOut });
  if (isSyn(e) && /^\d+(\s+\d+)+$/.test(v)) return Object.assign(R0, { m: M.comma });
  if (e) return Object.assign(R0, { m: M.syntax });
  const cn = (n) => n + coinOf(l), sn = (n) => n + starOf(l);
  const is = (a, b) => logs.length === 2 && logs[0] === a && logs[1] === b;
  if (is(cn(50), sn(5))) return Object.assign(R0, { m: s8Args(v) > 2 ? M.extra : null });
  if (is(cn(5), sn(50))) return Object.assign(R0, { m: M.swap });
  if (logs.length === 2 && logs[1] === sn('undefined')) return Object.assign(R0, { m: M.one });
  return Object.assign(R0, { m: M.num });
}
function S8({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s8;
  const log = useLog();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const last = S8_RD.length - 1;
  const [r, setR] = useState(solved ? last : 0);
  const [found, setFound] = useState(false);
  const [fix, setFix] = useState(solved ? 0 : null);
  const [okR, setOkR] = useState(solved);
  const [order, setOrder] = useState(() => shuffled(S8_RD[0].fixes.length));
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const [runN, setRunN] = useState(0);
  const lineMiss = useRef(0), fixMiss = useRef(0), fieldMiss = useRef(0), perR = useRef([]);
  const ty = useTagTyping({ max: 40 });
  const [shown, setShown] = useState(null);
  const [waitNext, setWaitNext] = useState(false);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  const litUsed = useRef(false);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'wonder' }]);
  useEffect(() => { lad.clear(); setMsg(null); if (r > 0 && !solved && S8_RD[r].sayKey) sayNow(c[S8_RD[r].sayKey], 'explain'); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = S8_RD[r];
  const TR = c.rounds[r];
  const base = R.code(lang);
  const codeWith = (t) => base.map((x) => (x === '¤' ? t : x));
  const code = R.gap ? (shown || codeWith(solved ? R.good(lang) : R.bad(lang))) : codeWith(fix != null ? R.fixes[fix][1](lang) : R.bad(lang));
  const tr = useMemo(() => jsTrace(code), [code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useTraceAnim(tr, r + ':' + runN);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => {
    if (!waitNext || !spoken) return;
    setWaitNext(false); setR((x) => x + 1); setOkR(false); setFound(false); setFix(null); setOrder(shuffled(3));
  }, [waitNext, spoken]); // eslint-disable-line react-hooks/exhaustive-deps
  // Промахи считаются в своём раунде (решение по оценке, п. 8): ступень подсказки — от счёта текущего раунда.
  const pr = () => { if (!perR.current[r]) perR.current[r] = R.gap ? { fieldMisses: 0, attempts: 0 } : { lineMisses: 0, fixMisses: 0 }; return perR.current[r]; };
  const hints = R.gap ? [TR.hint1, TR.hint2, TR.hint3] : [TR.hint1, TR.hint2, found ? c.hint3 : c.hint3Line];
  const say = (m, pose) => { setMsg(m ? zwN(m, lineMiss.current + fixMiss.current + fieldMiss.current) : null); sayNow(m, pose); };
  const led = useIdleLed(!!R.gap && canTap && !okR && !solved && !ty.val, 0);
  const sumOf = (k) => perR.current.reduce((a, x) => a + ((x && x[k]) || 0), 0);
  const finish = () => {
    put({ done: true });
    const misses = sumOf('lineMisses') + sumOf('fixMisses') + sumOf('fieldMisses');
    log({ screenId: 's8', type: 'fix-param', correct: !litUsed.current, firstTry: misses === 0, attempts: S8_RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3 && !litUsed.current, helped: hm.current > 0, litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), fieldMisses: sumOf('fieldMisses'), rounds: S8_RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
    sayNow(joinL(joinL(praiseAt(c.right, r), TR.why), c.ok), 'cheer');
  };
  // R3: ввод в скобках вызова, прогон, причина (s8r3); образец bag(2, 9) — на третьей ступени, подсветки нет.
  const runGap = () => {
    if (!R.gap || !canTap || solved || okR || waitNext) return;
    const raw = JS_Q(ty.val).trim().replace(/;\s*$/, '').trim();
    const st = pr();
    st.attempts += 1;
    const res = s8r3(raw, lang);
    if (res.code) { setShown(res.code); setRunN((x) => x + 1); }
    if (res.m) {
      fieldMiss.current += 1; st.fieldMisses += 1; sfx('soft', true);
      say(res.m, 'think');
      if (st.fieldMisses >= 2) lad.bump();
      return;
    }
    Object.assign(st, { firstTry: st.fieldMisses === 0, depth: lad.lv, litUsed: false });
    sfx('win', true); setOkR(true); setMsg(null);
    finish();
  };
  const tapLine = (i) => {
    if (!canTap || solved || okR || waitNext) return;
    if (i === R.at) {
      if (found) return;
      if (lad.lv >= 3) litUsed.current = true; // строка была подсвечена третьей ступенью
      sfx('pop', true); setFound(true); setOrder(shuffled(R.fixes.length)); setMsg(null);
      return;
    }
    lineMiss.current += 1; pr().lineMisses += 1; shake(setBad, i); sfx('soft', true);
    const nk = R.notes[i] || 'wrong';
    say(TR[nk] || c.rounds[0].wrong, 'think');
    if (pr().lineMisses >= 2) lad.bump();
  };
  const pickFix = (j) => {
    if (!canTap || solved || okR || !found) return;
    const f = R.fixes[j];
    setFix(j); setRunN((x) => x + 1);
    if (f[0] === 'ok') {
      if (lad.lv >= 3) litUsed.current = true; // исправление было подсвечено третьей ступенью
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
  const lines = R.gap ? fnLines(code, A, pick, (i) => ({ cls: okR && i === R.at ? ' is-found' : '' })).map((x, i) => (
    i === R.at && !okR && !solved ? gapLine('l' + i, R.gap, gapOf('g', ty, setMsg, runGap, null, TR.task, 40, led, true), { cls: 'is-hl j1-line j8-redl' + execCls(A, i + 1) }) : x))
    : fnLines(code, A, pick, (i) => ({
      cls: (i === R.at && found && !okR ? ' is-hl j6-picked' : '') + (okR && i === R.at ? ' is-found' : '') + (bad === i ? ' is-bad' : '') + (lad.lv >= 3 && !found && !okR && i === R.at ? ' is-hl' : ''),
      onTap: canTap && !solved && !okR ? () => tapLine(i) : null, disabled: !canTap
    }));
  // R3: строка задания — своя (task), до ввода и после верного, как у других раундов.
  const ask = R.gap ? TR.task : found && !okR ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <div className={'kz-scene j1-scene j1-pair j7-fix j8 j8-fix' + (R.gap ? ' j7-gap j8-r3' : '')}>
          <div className="kz-col">
            <span className="j1-dots">{S8_RD.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            {TR.goal ? <div className="j5-rule">{pick(TR.goal)}</div> : null}
            <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {R.gap && !okR && !solved && lad.lv >= 3 ? <HelpCode code={TR.example} /> : null}
            {found && !okR ? (
              <div className="j6-fixes" translate="no">
                {order.map((j) => (
                  <button key={r + ':' + j} type="button" data-v={'f' + R.fixes[j][0]} disabled={!canTap} onClick={() => pickFix(j)}
                    className={'j5-lineb kz-a-drop' + (lad.lv >= 3 && R.fixes[j][0] === 'ok' ? ' is-led' : '')}><code>{jsParts(R.fixes[j][1](lang).trim())}</code></button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="kz-col"><J7Side A={A} /></div>
        </div>
        {R.gap && !okR && !solved ? <KeyRow keys={[',']} ty={ty} canTap={canTap && !waitNext} onCheck={runGap} ready={ty.val.trim().length >= 3} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S9 · TRANSFER «Своя функция награды»: вид награды, параметр, имя в блоке, вызовы; чек-лист «готово» ────────
const S9_KINDS = [{ fn: 'gems', out: 'gems' }, { fn: 'medals', out: 'medals' }, { fn: 'keys', out: 'keys' }];
const s9Lab = (kind, l) => jssOutL(S9_KINDS[kind].out, l);
const s9Code = (kind, n1, v2, v3, l) => ['function ' + S9_KINDS[kind].fn + '(' + n1 + ') {', cLog('"' + s9Lab(kind, l) + '" + ' + v2), '}', v3];
const s9Param = (x) => JS_Q(x).trim().replace(/^\(+/, '').replace(/\)+$/, '').trim();
// Причина (порядок решения 03, раздел 3) и флаги чек-листа. m: null — готово.
function s9Check(n1, v2, v3, kind, l) {
  const M = C.s9.msgs;
  if (!n1) return { m: M.empty1 };
  if (!v2) return { m: M.empty2 };
  if (!v3) return { m: M.empty3 };
  if (hasCyr(n1) || hasCyr(v2) || hasCyr(v3)) return { m: jssCm('s9').cyr };
  const nameOk = J7_NAME_RE.test(n1) && !J7_RESERVED[n1];
  if (!nameOk) return { m: M.badName, flags: { name: false } };
  const lab = s9Lab(kind, l).trim();
  const useRe = new RegExp('(^|[^\\w$])' + reEsc(n1) + '(?![\\w$])');
  const block0 = !/^["'`]/.test(v2) && useRe.test(unQ(v2));
  if (v2.indexOf(lab) >= 0) return { m: M.prefix, flags: { name: true } };
  if (/^["'`]/.test(v2)) return { m: M.quoted, flags: { name: true } };
  if (/\bfunction\b/.test(v3)) return { m: M.decl, flags: { name: true, block: block0 } };
  const fn = S9_KINDS[kind].fn;
  const code = s9Code(kind, n1, v2, v3, l);
  const tr = jsTrace(code);
  const e = errOf(tr);
  const logs = jsLogs(tr.items);
  const labs = logs.filter((x) => x.indexOf(lab) === 0);
  const distinct = labs.filter((x, i) => labs.indexOf(x) === i).length;
  const calls = (tr.steps || []).filter((s) => s.call === fn && s.depth === 1).length;
  const undef = logs.some((x) => /undefined/.test(x));
  // «chaqirildi 2 marta» — по вызовам из трассы, не по строкам консоли (решение по оценке, п. 2).
  const flags = { name: true, block: block0 && !(isRef(e) && e.line === 2), calls: !e && calls >= 2 && distinct >= 2, noErr: !e && !undef };
  const R0 = { code, tr, flags, calls, distinct };
  if (isSyn(e) && /\)\s*[A-Za-z_$][\w$]*\s*\(/.test(unQ(v3))) return Object.assign(R0, { m: M.sep });
  if (isSyn(e)) return Object.assign(R0, { m: M.syntax });
  if (isRef(e) && e.line === 2) return Object.assign(R0, { m: M.mismatch, flags: Object.assign({}, flags, { block: false }) });
  if (isRef(e) && e.line === 4) {
    const nm = refName(e);
    if (nm && new RegExp('(^|[^\\w$])' + reEsc(nm) + '\\s*\\(').test(unQ(v3))) return Object.assign(R0, { m: M.fnName });
    if (nm === n1) return Object.assign(R0, { m: M.nameOut });
    return Object.assign(R0, { m: M.noBox });
  }
  if (e) return Object.assign(R0, { m: M.syntax });
  // Вызов функции внутри console.log(...) — лишнее undefined; не засчитывается, даже если вызовов два (доводка 04.12).
  if (new RegExp('console\\s*\\.\\s*log\\s*\\(\\s*' + reEsc(fn) + '\\s*\\(').test(unQ(v3))) return Object.assign(R0, { m: M.logCall });
  // console.log в третьем пропуске сам печатает «Olmos: …», а функция не вызвана дважды (п. 2); два вызова — не мешает.
  if (calls < 2 && /console\s*\.\s*log/.test(v3)) return Object.assign(R0, { m: M.log });
  if (!logs.length && bareIn(v3, fn)) return Object.assign(R0, { m: M.noParens });
  if (!labs.length) return Object.assign(R0, { m: M.none });
  if (!block0) return Object.assign(R0, { m: M.noUse });
  if (undef) return Object.assign(R0, { m: M.noArg });
  if (labs.length === 1 && bareIn(v3, fn)) return Object.assign(R0, { m: M.halfParens });
  if (labs.length === 1) return Object.assign(R0, { m: M.once });
  if (calls < 2) return Object.assign(R0, { m: M.once });
  if (distinct < 2) return Object.assign(R0, { m: M.sameVal });
  return Object.assign(R0, { m: null });
}
function S9({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j8Prog') : null;
  const ty1 = useTagTyping({ max: 24 });
  const ty2 = useTagTyping({ max: 40 });
  const ty3 = useTagTyping({ max: 60 });
  const tys = [null, ty1, ty2, ty3];
  const [act, setAct] = useState(1);
  const [kind, setKind] = useState(pr0 ? pr0.kind : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const prog0 = pr0 ? s9Code(pr0.kind, pr0.param, pr0.expr, pr0.call, lang) : null;
  const [shown, setShown] = useState(prog0);
  const [tr, setTr] = useState(prog0 ? jsTrace(prog0) : null);
  const [runN, setRunN] = useState(0);
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const third = useRef(false);
  const A = useTraceAnim(tr, runN);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const led3 = useIdleLed(canTap && !ok && !!ty1.val && !!ty2.val && !ty3.val, 0);
  const leds = [null, led1, led2, led3];
  const pickKind = (i) => { if (ok || !canTap) return; sfx('tap', true); setKind(i); setShown(null); setTr(null); T.setMsg(null); setFlags(null); };
  const run = () => {
    if (!canTap || ok) return;
    const n1 = s9Param(ty1.val);
    const v2 = JS_Q(ty2.val).trim();
    const v3 = JS_Q(ty3.val).trim();
    if (n1 !== ty1.val && n1) ty1.setVal(n1);
    const res = s9Check(n1, v2, v3, kind, lang);
    setFlags(res.flags || null);
    if (res.code) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    if (res.m) { missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    T.hit(); sfx('win', true); setOk(true);
    store.set('j8Prog', { param: n1, kind: kind, calls: res.calls, distinct: res.distinct, expr: v2, call: v3 });
    put({ done: true });
    log(T.logRec('s9', 'own-param-fn', Object.assign({ param: n1, kind: kind, calls: res.calls, distinct: res.distinct }, helpOf(hm, third.current))));
    sayNow(c.ok, 'cheer');
  };
  const fn = S9_KINDS[kind].fn;
  const tpl = ['function ' + fn + '(¤) {', cLog('"' + s9Lab(kind, lang) + '" + ¤'), '}', '¤'];
  const code = shown || tpl;
  const ph = [null, c.ph1, c.ph2, c.ph3];
  const gapF = (j) => (
    <span key={'g' + j} className={'kz-gap c1-slot' + (j === 3 ? ' j1-wide' : ' j8-mid') + (leds[j] ? ' kz-gap-led' : '')}>
      <InlineInput value={tys[j].val} onChange={(x) => { tys[j].setVal(x); T.setMsg(null); }} inputRef={tys[j].inputRef} onEnter={run}
        placeholder={ph[j]} label={ph[j]} max={j === 1 ? 24 : j === 2 ? 40 : 60} onFocus={() => setAct(j)} />
    </span>
  );
  const all = fnLines(code, tr ? A : null, pick).map((x, i) => {
    if (ok) return x;
    if (i === 0) return gapLine('l0', tpl[0], gapF(1), { cls: 'is-hl j1-line' + execCls(tr ? A : null, 1) });
    if (i === 1) return gapLine('l1', tpl[1], gapF(2), { cls: 'is-hl j1-line' + execCls(tr ? A : null, 2) });
    if (i === 3) return gapLine('l3', '¤', gapF(3), { cls: 'is-hl j1-line' + execCls(tr ? A : null, 4) });
    return x;
  });
  const example = ['function hearts(n) {', cLog('"' + jssOutL('hearts', lang) + '" + n'), '}', 'hearts(1); hearts(3);'].join('\n');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-own j8 j8-own' + (tr ? '' : ' is-norun')}>
          <div className="kz-col">
            <div className="j7-evs" translate="no">
              {S9_KINDS.map((x, i) => (
                <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickKind(i)} className={'j7-ev' + (kind === i ? ' is-on' : '')}>{pick(UI.kinds[i])}</button>
              ))}
            </div>
            <Checklist items={c.checklist} keys={['name', 'block', 'calls', 'noErr']} flags={ok ? { all: true } : flags} />
            <KzCode key={'k' + kind} lines={all} cls="kz-code-sm j1-js j1-num" />
            {!ok && T.lad.lv >= 3 ? <HelpCode code={example} /> : null}
          </div>
          <div className="kz-col"><J7Side A={tr ? A : null} mem={[]} /></div>
        </div>
        {!ok ? <KeyRow keys={['(', ')', '"', ';']} ty={tys[act]} canTap={canTap} onCheck={run} ready={!!ty1.val.trim() && !!ty2.val.trim() && ty3.val.trim().length >= 3} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E1 · ACHIEVEMENT: программа ученика из S9 по шагам (кадр «… ichida» на каждом вызове), плашки, следующий урок ──
const E1_ROLES = { param: '#7C3AED', value: '#FA4F28', fresh: '#0FA38E', order: '#B45309' };
function j8Prog(store, lang) {
  const pr = store.get('j8Prog');
  if (!pr) return s9Code(0, 'n', 'n', 'gems(5);', lang).slice(0, 3).concat(['gems(5);', 'gems(10);']);
  const calls = /^[^"'`]*$/.test(pr.call) ? pr.call.split(';').map((x) => x.trim()).filter(Boolean).map((x) => x + ';') : [pr.call];
  return s9Code(pr.kind, pr.param, pr.expr, '', lang).slice(0, 3).concat(calls);
}
function E1({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e1;
  const store = useStore();
  const prog = j8Prog(store, lang);
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === c.say.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  const tr = useMemo(() => jsTrace(prog), [prog.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useTraceAnim(tr);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j8">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' ? ' is-on' : '')}><KzCode lines={fnLines(prog, A, pick)} cls="kz-code-sm j1-js j1-num" /></div>
            <J7Side A={A} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E1_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'fresh') ? ' is-on' : '')} style={{ '--jc': E1_ROLES[k] }}>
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
  { id: 's2', code: 'SHOW', Comp: ({ p }) => <FnShow p={p} id="s2" d={S2_D} /> },
  { id: 's3', code: 'LEVEL-1', Comp: S3 },
  { id: 's4', code: 'PREDICT', Comp: S4 },
  { id: 's5', code: 'LEVEL-2', Comp: S5 },
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'SHOW', Comp: ({ p }) => <FnShow p={p} id="s7" d={S7_D} /> },
  { id: 's8', code: 'CHECK', Comp: S8 },
  { id: 's9', code: 'TRANSFER', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
const lessonArtifact = (store) => { const pr = store.get('j8Prog'); return pr ? { type: 'js-function', code: j8Prog(store, 'uz').join('\n') } : null; };
