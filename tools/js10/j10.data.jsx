// =============================================================================
// ДАННЫЕ И ЭКРАНЫ УРОКА 18 «Изменение массивов: push и pop» (решение docs/resheniya-js/urok-18/01 → 02 → 03; 03 главнее).
// Движок — tools/jsengine (массив ячейками, подпись «length: N» мигает при push и pop; при pop последняя ячейка поднимается и
// тает — `outs`, вещь «прилетает» в новую коробку used — `je-land`). Основа экранов — Уроки 16–17 (tools/js9, tools/js9b):
// показ фазами, Predict с мини-консолями и близнецами, «впиши» с таблицами прогонов, «найди и почини», своё задание с
// чек-листом. Новое: порядок строк стрелками с проверкой запуском (S6), мини-«Память» по строкам (третья ступень S5).
// Во всех полях сначала проверяется успех (все прогоны), потом причины по порядку решения 03, п. 3.
// «Hisob» молчит у отдельного вызова push / pop (ответ push — длина — урок не учит). Тексты — C, OUT, UI (j10.src.jsx, texts).
// =============================================================================
Object.assign(JE_UI, { len: UI.lenLabel, arrType: UI.arrType });

// ── Общее ──────────────────────────────────────────────────────────────────────
const cLog = (expr) => 'console.log(' + expr + ');';
const O = (k, l) => jssOutL(k, l);
const errOf = (tr) => jsErr(tr.items);
const isRef = (e) => !!e && /ReferenceError/.test(e.text);
const isSyn = (e) => !!e && /SyntaxError/.test(e.text);
const isTyp = (e) => !!e && /TypeError/.test(e.text);
const refName = (e) => { const m = e && /ReferenceError: ([\w$]+) is not defined/.exec(e.text); return m ? m[1] : null; };
const reEsc = (x) => x.replace(/[$]/g, '\\$');
const stripSemi = (x) => JS_Q(x).trim().replace(/;\s*$/, '').trim();
const unQ = (v) => v.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, '""');
// без кавычек и без пробелов вокруг точки: «inv . push» → «inv.push»
const dotted = (v) => unQ(v).replace(/\s*\.\s*/g, '.');
function lev(a, b) {
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, (x, i) => [i].concat(Array(n).fill(0)));
  for (let j = 1; j <= n; j += 1) d[0][j] = j;
  for (let i = 1; i <= m; i += 1) for (let j = 1; j <= n; j += 1) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
// слово отличается от эталона только регистром или не больше чем на 2 буквы
const likeWord = (w, ref) => w !== ref && (w.toLowerCase() === ref || lev(w.toLowerCase(), ref) <= 2);
const likeLength = (w) => likeWord(w, 'length');
// Прогон кода с заменённой строкой: код, трасса, ошибка, строки консоли.
function runLn(code, idx, line) {
  const cd = code.slice();
  if (idx != null) cd[idx] = line;
  const tr = jsTrace(cd);
  return { code: cd, tr, e: errOf(tr), logs: jsLogs(tr.items) };
}
// «Память» после первых строк кода (без запуска всей программы).
const memAfter = (code) => { const t = jsTrace(code); const s = t.steps || []; return s.length ? s[s.length - 1].mem || [] : []; };
function arrOfRun(tr, name) {
  const st = (tr && tr.steps) || [];
  for (let j = st.length - 1; j >= 0; j -= 1) {
    const b = (st[j].mem || []).find((x) => x.name === name && !x.fr && Array.isArray(x.val));
    if (b) return b.val;
  }
  return null;
}
// Значение коробки name на последнем шаге трассы (любого вида) — или undefined, если коробки нет.
function finalOf(tr, name) {
  const st = (tr && tr.steps) || [];
  if (!st.length) return undefined;
  const b = (st[st.length - 1].mem || []).find((x) => x.name === name && !x.fr);
  return b ? b.val : undefined;
}
// Значение коробки name после шага со строкой ln (первое выполнение строки).
function atLine(tr, ln, name) {
  const s = ((tr && tr.steps) || []).find((x) => x.line === ln);
  if (!s) return undefined;
  const b = (s.mem || []).find((x) => x.name === name && !x.fr);
  return b ? b.val : undefined;
}
const shV = (x) => (x === undefined ? 'undefined' : String(x));
const arrLit = (l, keys) => '[' + keys.map((k) => '"' + O(k, l) + '"').join(', ') + ']';
const sameArr = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((x, i) => x === b[i]);
// Сумки: вещи по ключам OUT (на языке урока)
const BAG2 = ['sword', 'shield'];
const BAG3 = ['sword', 'shield', 'potion'];
const BAG4 = ['sword', 'shield', 'potion', 'key'];
const bagLet = (l, keys, name, kw) => (kw || 'let') + ' ' + (name || 'inv') + ' = ' + arrLit(l, keys) + ';';
const quoted = (v) => /^\s*(["'`])[^"'`]*\1\s*$/.test(v);
const nItems = (n, l) => fillL(UI.nItems, { n: n })[l];

// ── Что читает строка: подпись length (i: 'len') и ячейка по индексу (в том числе inv[inv.length - 1]) ───────────────
const J9_LEN = /(^|[^\w$.])([A-Za-z_$][\w$]*)\s*\.\s*length(?![\w$]|\s*\()/g;
const J9_BR = /(^|[^\w$.])([A-Za-z_$][\w$]*)\[([^\[\]]+)\]/g;
function readsAt(code, tr, k) {
  const st = tr && tr.steps && tr.steps[k - 1];
  if (!st) return [];
  const text = unQ(String(code[st.line - 1] || ''));
  const arrOf = (n) => { const b = (st.mem || []).find((x) => x.name === n && !x.fr && Array.isArray(x.val)); return b ? b.val : null; };
  const out = [];
  let m;
  const r1 = new RegExp(J9_LEN.source, 'g');
  while ((m = r1.exec(text))) if (arrOf(m[2])) out.push({ name: m[2], i: 'len' });
  const r2 = new RegExp(J9_BR.source, 'g');
  while ((m = r2.exec(text))) {
    const a = arrOf(m[2]);
    if (!a) continue;
    const num = m[3].trim().replace(/([A-Za-z_$][\w$]*)\s*\.\s*length/g, (s, n) => { const b = arrOf(n); return b ? String(b.length) : 'NaN'; });
    if (!/^[\d\s+\-*()]+$/.test(num)) continue;
    let v;
    try { v = calcJ10(num); } catch (e) { continue; }
    if (typeof v === 'number' && isFinite(v) && v >= 0 && v === Math.floor(v)) out.push({ name: m[2], i: v });
  }
  return out;
}
const frag = (k, x) => <React.Fragment key={k}>{x}</React.Fragment>;
// Строка кода: число в квадратных скобках и слово length после точки горят (j9-rd) — как ячейка и подпись в «Памяти».
function rdParts(text) {
  const spans = [];
  let m;
  const rn = /(^|[^\w$.])([A-Za-z_$][\w$]*)\[\s*(-?\d+(?:\.\d+)?)\s*\]/g;
  while ((m = rn.exec(text))) { const br = m.index + m[1].length + m[2].length; const a = text.indexOf(m[3], br); spans.push([a, a + m[3].length]); }
  const rl = /\.\s*(length)(?![\w$]|\s*\()/g;
  while ((m = rl.exec(text))) { const a = m.index + m[0].indexOf('length'); spans.push([a, a + 6]); }
  if (!spans.length) return jsParts(text);
  spans.sort((a, b) => a[0] - b[0]);
  const out = [];
  let pos = 0;
  spans.forEach((s, n) => {
    if (s[0] < pos) return;
    out.push(frag('r' + n, jsParts(text.slice(pos, s[0]))));
    out.push(<span key={'n' + n} className="j9-rd">{text.slice(s[0], s[1])}</span>);
    pos = s[1];
  });
  out.push(frag('rt', jsParts(text.slice(pos))));
  return out;
}
// Строки кода с ходом выполнения; extra(i) → { cls, parts, onTap, disabled }.
function fnLines(code, A, pick, extra) {
  return code.map((t, i) => {
    const n = i + 1;
    const ex = extra ? extra(i) : {};
    const o = Object.assign({}, ex, { cls: (A ? execCls(A, n) : '') + (ex.cls || '') });
    delete o.parts;
    const tt = String(t).trim();
    const parts = ex.parts || (A && A.cur === n && A.k ? rdParts(tt) : jsParts(tt));
    return codeLine('l' + i, parts, Object.assign({ d: indOf(t), cls: 'j1-line' }, o));
  });
}
// «Hisob»: расчёт текущего шага или ближайшего раньше с действием. У отдельного вызова push / pop (ответ никуда не идёт)
// «Hisob» молчит: ответ push (новая длина) урок не учит, а ответ pop раньше разгадки выдал бы ход загадки.
const BARE_CALL = /^\s*[A-Za-z_$][\w$]*\s*\.\s*(push|pop)\s*\([^;]*\)\s*;?\s*$/;
const Hisob = ({ code, tr, A }) => {
  const st = A && A.k && tr && tr.steps ? tr.steps[A.k - 1] : null;
  const bare = !!st && BARE_CALL.test(String(code[st.line - 1] || ''));
  const s = A && A.k && tr && !A.errLine && !bare ? lastCalc(code, tr, A.k) : [];
  return s.length ? <JsCalc steps={s} cls="j9-calc" noTruthy /> : null;
};
// Правая колонка: «Память» (читаемая ячейка и подпись горят; ячейка, ушедшая при pop, поднимается и тает; индекс за краем —
// ячейка-призрак) и консоль. flash — { k, name }: на шаге k все ячейки массива name мигают (S1: вся сумка заново).
function J9Side({ A, mem, items, code, tr, flash }) {
  const reads = A && code && tr && A.k ? readsAt(code, tr, A.k) : null;
  let m = A && A.mem && A.mem.length ? A.mem : (mem || []);
  if (flash && A && A.k === flash.k) m = m.map((b) => (b.name === flash.name && Array.isArray(b.val) ? Object.assign({}, b, { ch: true, cells: b.val.map((x, j) => j) }) : b));
  return (
    <div className="j2-side">
      <JsMem mem={m} reads={reads} />
      <div className="j1-concard"><JsConsole items={A ? A.shown : items || []} empty={UI.conEmpty} /></div>
    </div>
  );
}
function useRun(tr, key) { return useTraceAnim(tr, key); }
// Журнал: высшая ступень помощи за весь экран; selfSolved — третьей ступени не было, helped — была любая.
function useHelpMax(lad) {
  const m = useRef(0);
  if (lad.lv > m.current) m.current = lad.lv;
  return m;
}
const helpOf = (m, third) => ({ selfSolved: !third && m.current < 3, helped: !!third || m.current > 0 });
// У каждого промаха свой невидимый хвост — панель ошибки открывается и на той же причине; в голос хвост не уходит.
const zwN = (m, n) => { if (!m || typeof m !== 'object') return m; const o = {}; for (const k in m) o[k] = m[k] + '​'.repeat(n); return o; };
const missN = (T, m, sayNow) => { T.miss(m, sayNow); T.setMsg(zwN(m, T.st.current.misses)); };
// Строка мини-консоли: 'redErr' — красная ошибка, функция (l) → текст, строка — как есть.
const mcl = (x, l) => (x === 'redErr' ? O('redErr', l) : typeof x === 'function' ? x(l) : x);
const IT = (k) => (l) => O(k, l);

// Слова inv.<слово> в поле: первое, которое движок читает как undefined без ошибки
function undefProp(v, l, name) {
  const re = new RegExp('(^|[^\\w$.])' + reEsc(name || 'inv') + '\\s*\\.\\s*([A-Za-z_$][\\w$]*)', 'g');
  let m;
  while ((m = re.exec(unQ(v)))) {
    if (m[2] === 'length') continue;
    const t = runLn([bagLet(l, BAG4, name), cLog((name || 'inv') + '.' + m[2])], null);
    if (!t.e && t.logs.length === 1 && t.logs[0] === 'undefined') return m[2];
  }
  return null;
}
// length без «.» перед ним (пробелы не считаются): length, inv length, length inv
function bareLength(v) {
  const t = unQ(v);
  const re = /\blength\b/g;
  let m;
  while ((m = re.exec(t))) {
    let j = m.index - 1;
    while (j >= 0 && /\s/.test(t[j])) j -= 1;
    if (j < 0 || t[j] !== '.') return true;
  }
  return false;
}
// Слово word без точки перед ним (пробелы не считаются): push, inv push, Push
function bareWord(v, word, flags) {
  const t = unQ(v);
  const re = new RegExp('(^|[^\\w$])' + word + '(?![\\w$])', flags || 'gi');
  let m;
  while ((m = re.exec(t))) {
    let j = m.index + m[1].length - 1;
    while (j >= 0 && /\s/.test(t[j])) j -= 1;
    if (j < 0 || t[j] !== '.') return true;
  }
  return false;
}
// После .push / .pop (пробелы не считаются) нет открывающей «(»
function noCallParen(v, words) {
  const t = unQ(v);
  const re = new RegExp('\\.\\s*(' + words + ')(?![\\w$])', 'g');
  let m;
  while ((m = re.exec(t))) {
    const rest = t.slice(m.index + m[0].length).replace(/^\s+/, '');
    if (rest[0] !== '(') return true;
  }
  return false;
}
const callName = (v, e) => { const n = refName(e); return !!n && new RegExp('(^|[^\\w$.])' + reEsc(n) + '\\s*\\(').test(unQ(v)); };
// TypeError «X.word is not a function» → { obj, word } или null
function typeFn(e) {
  const m = e && /TypeError: ([\w$.]+) is not a function/.exec(e.text);
  if (!m) return null;
  const k = m[1].lastIndexOf('.');
  return { obj: k < 0 ? '' : m[1].slice(0, k), word: m[1].slice(k + 1) };
}
// Описание сумки в таблице прогонов: «4 ta narsa · xarita»
const bagDesc = (arr, l) => (Array.isArray(arr) ? nItems(arr.length, l) + (arr.length ? ' · ' + shV(arr[arr.length - 1]) : '') : '—');
const lastEl = (a) => (Array.isArray(a) ? a[a.length - 1] : undefined);
const fmtV = (v) => (Array.isArray(v) ? '[' + v.map((x) => String(x)).join(', ') + ']' : v === undefined ? 'undefined' : String(v));

// ── Мини-«Память» по строкам (S5, третья ступень): сумка после каждой строки маленькими ячейками ──────────────────────
function MiniMem({ code, tr }) {
  const st = (tr && tr.steps) || [];
  const rows = [];
  code.slice(0, code.length - 1).forEach((t, i) => {
    const s = st.find((x) => x.line === i + 1);
    if (!s) return;
    rows.push({ n: i + 1, boxes: (s.mem || []).filter((b) => !b.fr) });
  });
  return (
    <div className="j10-mm" translate="no">
      {rows.map((r) => (
        <div key={r.n} className="j10-mmr kz-a-drop">
          <b>{r.n}</b>
          <span className="j10-mmb">
            {r.boxes.map((b) => (
              <span key={b.name} className="j10-mmx"><i>{b.name}</i>{Array.isArray(b.val)
                ? <span className="j10-mmc">{b.val.map((x, j) => <em key={j}>{String(x)}</em>)}</span>
                : <span className="j10-mmv">{fmtV(b.val)}</span>}</span>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

// ── S1 · HOOK «Вся сумка заново»: запуск; шаг 2 — вся коробка заполняется заново; Коди говорит two, потом загадку ────────
const S1_CODE = (l) => [bagLet(l, BAG3), 'inv = ' + arrLit(l, BAG3.concat(['map'])) + ';', cLog('inv')];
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
  const A = useTraceAnim(tr, runN);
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
    }, (t.n + 1) * 560 + 200);
  };
  const done = solved || finished;
  const lines = fnLines(code, tr ? A : null, pick, (i) => ({ cls: tr && i === 1 && A.k >= 2 ? ' is-new j7-newl' : '' }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.askDone : c.ask} />
        <div className="kz-scene j1-scene j1-pair j9 j9m j9-s1">
          <div className="kz-col">
            <KzCode lines={lines} cls="kz-code-sm j1-js j1-num" />
            {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          </div>
          <div className="kz-col"><J9Side A={tr ? A : null} mem={[]} code={code} tr={tr} flash={{ k: 2, name: 'inv' }} /></div>
        </div>
        {!tr ? <RunBar onRun={run} ready={canTap} canTap={canTap} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S2, S4 · SHOW: показ фазами (код, остановки с репликами, читаемая ячейка/подпись, уход ячейки, «Hisob») ───────────
// phases[i]: { code, stops: [{ at: шаг, say: ['s0', 'riddle', …], poses }], newAt }. Ключ реплики: sN — steps[N], riddle — c.riddle.
const keyText = (c, key) => (key === 'riddle' ? c.riddle : c.steps[Number(key.slice(1))]);
function ArrShow({ p, id, d }) {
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
  phases.forEach((pl, i) => {
    const n = trs[i].n;
    steps.push({ act: () => { setPh(i); setK(0); } });
    steps.push({ wait: 600 * ms });
    let from = 1;
    pl.stops.forEach((st) => {
      for (let s = from; s <= st.at; s += 1) {
        const ss = s;
        steps.push({ act: () => { sfx('pop', true); setK(ss); } });
        steps.push({ wait: 900 * ms });
      }
      from = Math.max(from, st.at + 1);
      st.say.forEach((key, j) => steps.push({ say: [{ text: keyText(c, key), pose: (st.poses && st.poses[j]) || 'point' }] }));
    });
    for (let s = from; s <= n; s += 1) { const ss = s; steps.push({ act: () => setK(ss) }); steps.push({ wait: 800 * ms }); }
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
  const newSet = Array.isArray(newAt) ? newAt : newAt != null ? [newAt] : [];
  const lines = fnLines(code, k === 0 ? null : A, pick, (i) => ({ cls: (k === 0 ? ' j2-dim' : '') + (newSet.indexOf(i) >= 0 ? ' is-new j7-newl' : '') }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene j1-scene j1-pair j9 j9m j9-show">
          <div className="kz-col">
            {phases.length > 1 ? <span className="j5-runs">{phases.map((x, i) => <i key={i} className={i < ph ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(UI.runN)} {i + 1}</i>)}</span> : null}
            <KzCode key={ph} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {k ? <Hisob code={code} tr={trs[ph]} A={A} /> : null}
          </div>
          <div className="kz-col"><J9Side A={k === 0 ? null : A} mem={[]} code={code} tr={trs[ph]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}
const S2_D = { phases: [
  { code: byLang((l) => [bagLet(l, BAG3), 'inv.push("' + O('map', l) + '");', cLog('inv'), cLog('inv.length')]),
    stops: [{ at: 2, say: ['s0', 's1'], poses: ['smile', 'explain'] }, { at: 4, say: ['s2'], poses: ['point'] }] },
  { code: byLang((l) => [bagLet(l, BAG3), 'inv.push("' + O('apple', l) + '", "' + O('key', l) + '");', cLog('inv'), cLog('inv.length')]),
    stops: [{ at: 4, say: ['s3'], poses: ['smile'] }], newAt: 1 }
] };
const S4_D = { phases: [
  { code: byLang((l) => [bagLet(l, BAG4), 'inv.pop();', cLog('inv')]),
    stops: [{ at: 2, say: ['s0'], poses: ['wonder'] }] },
  { code: byLang((l) => [bagLet(l, BAG4), 'inv.pop("' + O('sword', l) + '");', cLog('inv')]),
    stops: [{ at: 2, say: ['s1'], poses: ['explain'] }, { at: 3, say: ['s2'], poses: ['think'] }], newAt: 1 },
  { code: byLang((l) => [bagLet(l, BAG4), 'let used = inv.pop();', cLog('"' + O('used', l) + '" + used'), cLog('inv.length')]),
    stops: [{ at: 2, say: ['riddle'], poses: ['cheer'] }, { at: 4, say: ['s3'], poses: ['smile'] }], newAt: [1, 2, 3] }
] };

// ── S3 · LEVEL-1 «Положи находку»: R1 — строка 2 целиком (push), R2 — значение после текста; скрытые прогоны, таблицы, причины 03, п. 3 ──
const S3_R1 = (l) => [bagLet(l, BAG3), '¤', cLog('inv')];
const S3_R2 = (l) => [bagLet(l, BAG3), 'inv.push("' + O('map', l) + '");', cLog('"' + O('lastFound', l) + '" + ¤')];
const push1 = (l, keys) => keys.concat(['map']).map((k) => O(k, l));
const S3_HID1 = ['apple', 'key'];
function s3r1(v, l) {
  const R = C.s3.rounds[0].msgs;
  if (!v) return { m: R.empty };
  const code = S3_R1(l).map((x) => x.replace('¤', v));
  if (hasCyr(v)) return { m: jssCm('s3').cyr, code };
  const vis = runLn(code, null);
  const hid = runLn(code, 0, bagLet(l, S3_HID1));
  const vArr = atLine(vis.tr, 2, 'inv'), hArr = atLine(hid.tr, 2, 'inv');
  const eV = push1(l, BAG3), eH = push1(l, S3_HID1);
  const okV = !vis.e && sameArr(vArr, eV), okH = !hid.e && sameArr(hArr, eH);
  const row = (n, r, arr, exp, ok) => ({ v: nItems(n, l), want: bagDesc(exp, l), ok: ok, got: r.e ? UI.err[l] : bagDesc(arr, l) });
  const rows = [row(3, vis, vArr, eV, okV), row(2, hid, hArr, eH, okH)];
  const mk = (m, tbl) => (tbl ? { m, code: vis.code, rows } : { m, code: vis.code });
  if (okV && okH) return mk(null, true);
  const U = unQ(v);
  if (/console/.test(v)) return mk(R.logHere);
  if (/^(let|const)\b/.test(v) && !/\.push\s*\(/.test(v)) return mk(R.newBox);
  if (/inv\s*=\s*\[/.test(U.replace(/\s+/g, ' ')) && !/\.\.\./.test(v)) return mk(R.rewrite, true);
  if (/(^|[^=!<>\w$.])inv\s*=(?![=>])/.test(U) && !Array.isArray(vArr)) return mk(R.assignBag);
  if (/(^|[^\w$.])inv\s*\[[^\]]*\]\s*=(?![=>])/.test(U)) return mk(R.idxSet, true);
  if (bareWord(v, 'push')) return mk(R.noDot);
  if (noCallParen(v, 'push')) return mk(R.noParen);
  if (/\.\s*push\s*\(\s*\)/.test(U)) return mk(R.emptyPush);
  const tf = typeFn(vis.e);
  if (tf && tf.word !== 'push') return mk(likeWord(tf.word, 'push') ? R.typo : R.noFn);
  if (isRef(vis.e)) {
    const n = refName(vis.e);
    const inPush = !!n && new RegExp('\\.\\s*push\\s*\\((?:[^)]*[^\\w$.])?' + reEsc(n) + '(?![\\w$])').test(U);
    return mk(inPush ? R.noQuote : R.name);
  }
  if (isSyn(vis.e)) return mk(R.syntax);
  if (!vis.e && Array.isArray(vArr)) {
    const n = vArr.length;
    if (n >= 5) return mk(R.many);
    if (n === 4 && vArr[3] !== O('map', l)) return vArr.indexOf(O('map', l)) >= 0 ? mk(R.notEnd, true) : mk(R.otherItem);
    if (n === 3) return mk(R.noAdd);
    if (n < 3) return mk(R.fewer);
  }
  if (okV && !okH) return mk(R.hidden, true);
  return mk(R.other);
}
function s3r2(v0, l) {
  const R = C.s3.rounds[1].msgs;
  const v = v0.trim();
  if (!v) return { m: R.empty };
  const code = S3_R2(l).map((x) => x.replace('¤', v));
  if (hasCyr(v)) return { m: jssCm('s3').cyr, code };
  const K = O('lastFound', l);
  const vis = runLn(code, null);
  const h1 = runLn(code, 1, 'inv.push("' + O('apple', l) + '");');
  const h2 = runLn(code, 0, bagLet(l, BAG2));
  const ex = [O('map', l), O('apple', l), O('map', l)];
  const runs = [vis, h1, h2];
  const sizes = [4, 4, 3];
  const rows = runs.map((r, i) => ({ v: nItems(sizes[i], l) + ' · ' + ex[i], want: K + ex[i], ok: !r.e && r.logs.length === 1 && r.logs[0] === K + ex[i], got: r.e ? UI.err[l] : r.logs.length ? r.logs.join(' · ') : '—' }));
  const mk = (m, tbl) => (tbl ? { m, code: vis.code, rows } : { m, code: vis.code });
  const a2 = atLine(vis.tr, 2, 'inv'), fin = finalOf(vis.tr, 'inv');
  if (!vis.e && Array.isArray(a2) && Array.isArray(fin) && fin.length < a2.length) return mk(R.popTook);
  if (rows.every((x) => x.ok)) return mk(null, true);
  const U = unQ(v);
  if (/console/.test(v)) return mk(R.whole);
  if (v.toLowerCase().indexOf(K.trim().toLowerCase()) >= 0) return mk(R.dupText);
  if (/push/.test(U)) return mk(R.again);
  if (/length\s*\(/.test(U)) return mk(R.call);
  if (bareLength(v)) return mk(R.noName);
  const pw = undefProp(v, l);
  if (pw && !vis.e) return mk(likeLength(pw) ? R.typo : R.noProp);
  if (isRef(vis.e) && callName(v, vis.e)) return mk(R.noFn);
  if (isRef(vis.e)) return mk(R.name);
  if (isSyn(vis.e)) return mk(R.syntax);
  if (!vis.e && vis.logs.length === 1 && vis.logs[0] === K + 'undefined') {
    const br = /\[([^\]]*)\]/.exec(v);
    const inner = br ? br[1].trim() : '';
    if (inner === '-1') return mk(R.neg);
    if (/["'`]/.test(inner)) return mk(R.byName);
    if (/^inv\s*\.\s*length(\s*\+\s*\d+)?$/.test(inner) || (/^\d+$/.test(inner) && Number(inner) >= 4)) return mk(R.edge);
    return mk(R.und);
  }
  if (!vis.e && vis.logs.length === 1 && v.indexOf('[') < 0) {
    if (vis.logs[0] === K + '3') return mk(R.idxNotItem);
    if (vis.logs[0] === K + '4') return mk(R.len);
  }
  if (v === 'inv') return mk(R.wholeArr);
  if (rows[0].ok) {
    if (quoted(v)) return mk(R.byHand, true);
    if (/^inv\s*\[\s*\d+\s*\]$/.test(v)) return mk(R.byHandIdx, true);
    return mk(R.hidden, true);
  }
  return mk(R.other);
}
const S3_CFG = { type: 'push-fill', keys: ['.', '(', ')', '"'], col: UI.runBag, rounds: [
  { base: S3_R1, at: 1, ready: 4, wide: true, check: s3r1, done: (l) => { const r = s3r1('inv.push("' + O('map', l) + '")', l); return { code: r.code, rows: r.rows }; } },
  { base: S3_R2, at: 2, ready: 3, wide: false, check: s3r2, done: (l) => { const r = s3r2('inv[inv.length - 1]', l); return { code: r.code, rows: r.rows }; } }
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
  const [rows, setRows] = useState(dn ? dn.rows || null : null);
  const [tr, setTr] = useState(dn ? jsTrace(dn.code) : null);
  const [runN, setRunN] = useState(0);
  const A = useRun(tr, runN);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0, hiddenFail: false });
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
      setR(1); setOkR(false); setShown(null); setRows(null); setTr(null); ty.setVal(''); T.setMsg(null); T.lad.clear();
      rs.current = { tries: 0, misses: 0, hiddenFail: false };
      sayNow(c.rounds[1].say, 'explain');
    }, reduceMotion() ? 100 : 700);
  }, [waitNext, spoken, A && A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = () => {
    if (!canTap || okR || waitNext) return;
    const v = stripSemi(ty.val);
    rs.current.tries += 1;
    const res = CR.check(v, lang);
    if (res.code) { setShown(res.code); setTr(jsTrace(res.code)); setRunN((x) => x + 1); }
    setRows(res.rows || null);
    if (res.m) {
      rs.current.misses += 1;
      if (res.rows && res.rows.some((x) => !x.ok)) rs.current.hiddenFail = true;
      missN(T, res.m, sayNow); return;
    }
    if (T.lad.lv >= 3) third.current = true;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: rs.current.misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3, helped: T.lad.lv > 0, hiddenFail: rs.current.hiddenFail };
    if (r < last) { sfx('ok', true); sayNow(TR.right, 'smile'); setWaitNext(true); return; }
    sfx('win', true); put({ done: true });
    log(T.logRec(id, cfg.type, Object.assign({ correct: true, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current }, helpOf(hm, third.current))));
    sayNow(c.ok, 'cheer');
  };
  const base = CR.base(lang);
  const code = shown || base;
  // хвост строки после поля («);») держится вместе с полем; если места мало, поле с хвостом уходит на вторую строку
  const [tplA, tplB] = base[CR.at].split('¤');
  const gapNode = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 60, led, !!CR.wide);
  const gapWrap = tplB && tplB.trim() ? <span key="gw" className="j10-gw">{gapNode}{React.Children.toArray(jsParts(tplB.trim()))}</span> : gapNode;
  const all = fnLines(code, tr ? A : null, pick, undefined).map((x, i) => (
    i === CR.at && !okR ? gapLine('l' + i, tplA + '¤', gapWrap, { cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) }) : x));
  const mem0 = memAfter(base.slice(0, r === 0 ? 1 : 2));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <div className="kz-scene j1-scene j1-pair j7-gap j9 j9m j9-s3">
          <div className="kz-col">
            <span className="j1-dots">{cfg.rounds.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            <div className="j5-rule">{pick(TR.goal)}</div>
            <KzCode key={r} lines={all} cls="kz-code-sm j1-js j1-num" />
            {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            {rows ? <RunTable rows={rows} col={cfg.col} cls="j9-tbl2" /> : null}
            {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
          </div>
          <div className="kz-col"><J9Side A={tr ? A : null} mem={mem0} code={code} tr={tr} /></div>
        </div>
        {!okR ? <KeyRow keys={cfg.keys} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= CR.ready} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}
const S3 = ({ p }) => <GapRounds p={p} id="s3" cfg={S3_CFG} />;

// ── S5 · PREDICT «Что выведет консоль?»: варианты — мини-консоли; причины по индексу варианта; близнецы; ступень 3 — мини-«Память» ──
const S5_ROUNDS = [
  { code: byLang((l) => [bagLet(l, BAG3), 'inv.push("' + O('key', l) + '");', 'let used = inv.pop();', cLog('used')]), a: 2, keys: ['skipPush', 'gone', null, 'first'],
    opts: [[IT('potion')], ['undefined'], [IT('key')], [IT('sword')]],
    twin: { code: byLang((l) => [bagLet(l, ['ruby', 'emerald'], 'gems'), 'gems.push("' + O('diamond', l) + '");', 'let g = gems.pop();', cLog('g')]), a: 2, opts: [[IT('ruby')], [IT('emerald')], [IT('diamond')], ['undefined']] } },
  { code: byLang((l) => [bagLet(l, BAG3), 'inv.pop("' + O('sword', l) + '");', cLog('inv[0]')]), a: 0, keys: [null, 'named', 'allGone', 'err'],
    opts: [[IT('sword')], [IT('shield')], ['undefined'], ['redErr']],
    twin: { code: byLang((l) => [bagLet(l, ['ruby', 'emerald', 'diamond'], 'gems'), 'gems.pop("' + O('ruby', l) + '");', cLog('gems[0]')]), a: 1, opts: [[IT('emerald')], [IT('ruby')], ['undefined'], ['redErr']] } },
  { code: byLang((l) => [bagLet(l, BAG2, 'inv', 'const'), 'inv.push("' + O('key', l) + '");', cLog('inv.length')]), a: 1, keys: ['lockAll', null, 'errConst', 'und'],
    opts: [['2'], ['3'], ['redErr'], ['undefined']],
    twin: { code: byLang((l) => [bagLet(l, ['ruby'], 'gems', 'const'), 'gems.push("' + O('emerald', l) + '", "' + O('diamond', l) + '");', cLog('gems.length')]), a: 3, opts: [['1'], ['2'], ['redErr'], ['3']] } }
];
function S5({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s5;
  const log = useLog();
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => S5_ROUNDS.map((R, i) => Object.assign({}, R, { why: c.rounds[i].why, no: c.rounds[i].no, ri: i, twin: Object.assign({}, R.twin, { why: c.rounds[i].twin.why, ri: i }) })), []); // eslint-disable-line react-hooks/exhaustive-deps
  const tw = useTwinQueue(base);
  const RS = tw.q;
  const [r, setR] = useState(solved ? base.length - 1 : 0);
  const [ans, setAns] = useState(solved ? base[base.length - 1].a : null);
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const misses = useRef(0), taps = useRef(0), twins = useRef(0), twinMiss = useRef(0), missR = useRef({});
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
    if (!ok && !R.isTwin && !lastR) speech = joinL(speech, jssUi('twinNext'));
    // реакция звучит после запуска кода: сначала ячейки и консоль, потом Коди
    const delay = reduceMotion() ? 120 : Math.min(2600, (tr.n + 1) * 560);
    clearTimeout(tmSay.current);
    tmSay.current = setTimeout(() => {
      if (lastR) {
        put({ done: true });
        const soloN = RS.filter((x, k) => !x.isTwin && !missR.current[k]).length;
        log({ screenId: 's5', type: 'predict-pushpop', correct: twinMiss.current === 0, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3 && soloN === base.length, helped: hm.current > 0, rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: soloN });
        sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
        return;
      }
      sayNow(speech, ok ? 'smile' : 'think');
      setWaitNext(true);
    }, delay);
  };
  const lit = ans == null && !solved && lad.lv >= 3;
  const lines = fnLines(code, ans != null ? A : null, pick);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <div className={'kz-scene j1-scene j1-pair j1-predict j7-pred j9 j9-pred' + (ans != null ? ' j9m' : '')}>
          <div className="kz-col">
            <Dots RS={RS} r={r} done={ans != null} />
            <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {lit ? <MiniMem code={code} tr={tr} /> : null}
            {ans != null && tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            <div className={'j1-opts j7-opts' + (ans != null ? ' is-answered' : '')} key={'o' + r}>
              {R.opts.map((o, i) => (
                <button key={i} type="button" data-v={'o' + i} disabled={!canTap || solved || ans != null || waitNext}
                  className={'j1-opt j7-opt kz-a-drop' + (ans != null && i === R.a ? ' is-ok' : '') + (bad === i || (ans === i && i !== R.a) ? ' is-bad' : '')} onClick={() => tap(i)} translate="no">
                  <span className="j7-mc">{o.map((x, j) => <span key={j} className={'j7-mcl' + (x === 'redErr' ? ' is-err' : '')}>{mcl(x, lang)}</span>)}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="kz-col"><J9Side A={ans != null ? A : null} mem={[]} code={code} tr={tr} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S6 · LEVEL-2 «Расставь события по порядку»: строка 1 закреплена, остальные — стрелками; проверка запуском ───────────────
// Строки: a — push, b — pop в used, c — «Ichildi: » + used, d — «Sumkada: » + length. Верные порядки: b a c d и b c a d.
const S6_LN = {
  a: (l) => 'inv.push("' + O('map', l) + '");',
  b: () => 'let used = inv.pop();',
  c: (l) => cLog('"' + O('drank', l) + '" + used'),
  d: (l) => cLog('"' + O('count', l) + '" + inv.length')
};
const S6_START = ['a', 'd', 'c', 'b'];
const S6_TARGET = ['b', 'a', 'c', 'd'];
const s6Code = (order, l) => [bagLet(l, BAG3)].concat(order.map((id) => S6_LN[id](l)));
function s6Judge(order, l) {
  const code = s6Code(order, l);
  const tr = jsTrace(code);
  const e = errOf(tr);
  const logs = jsLogs(tr.items);
  const D = O('drank', l), N = O('count', l), P = O('potion', l);
  const ok = !e && logs.length === 2 && logs[0] === D + P && logs[1] === N + '3';
  let key = null;
  if (!ok) {
    const iD = logs.findIndex((x) => x.indexOf(D) === 0), iN = logs.findIndex((x) => x.indexOf(N) === 0);
    if (e && /before initialization/.test(e.text)) key = 'useEarly';
    else if (iD >= 0 && logs[iD] !== D + P) key = 'pushFirst';
    else if (iD >= 0 && iN >= 0 && iN < iD) key = 'outOrder';
    else if (iN >= 0 && logs[iN] !== N + '3') key = 'countEarly';
    else key = 'outOrder';
  }
  return { code, tr, e, logs, ok, key };
}
function S6({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [order, setOrder] = useState(solved ? S6_TARGET.slice() : S6_START.slice());
  const [pinned, setPinned] = useState(solved ? S6_TARGET.slice() : []);
  const [ran, setRan] = useState(solved ? s6Judge(S6_TARGET, lang) : null);
  const [runN, setRunN] = useState(0);
  const [msg, setMsg] = useState(null);
  const [bad, setBad] = useState(null);
  const T = useRunTask([c.hints[0], c.hints[1], c.hint3]);
  const hm = useHelpMax(T.lad);
  const stat = useRef({ runs: 0, misses: 0, lit: false, why: {} });
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'wonder' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const A = useRun(ran ? ran.tr : null, 's6:' + runN);
  const code = ran ? ran.code : s6Code(order, lang);
  const move = (i, d) => {
    if (!canTap || solved) return;
    const j = i + d;
    if (j < 0 || j >= order.length) return;
    if (pinned.indexOf(order[i]) >= 0 || pinned.indexOf(order[j]) >= 0) return;
    const o = order.slice(); [o[i], o[j]] = [o[j], o[i]];
    sfx('pop', true); setOrder(o); setRan(null); setMsg(null); T.setMsg(null);
  };
  const run = () => {
    if (!canTap || solved) return;
    const res = s6Judge(order, lang);
    setRan(res); setRunN((x) => x + 1);
    stat.current.runs += 1;
    if (res.ok) {
      T.hit(); sfx('win', true); setPinned(order.slice()); put({ done: true });
      log(T.logRec('s6', 'order-pushpop', Object.assign({ runs: stat.current.runs, litUsed: stat.current.lit, reasons: stat.current.why }, helpOf(hm, stat.current.lit))));
      sayNow(c.ok, 'cheer');
      return;
    }
    stat.current.misses += 1;
    stat.current.why[res.key] = (stat.current.why[res.key] || 0) + 1;
    T.st.current.tries += 1; T.st.current.misses += 1; sfx('soft', true);
    const m = c.msgs[res.key];
    T.lad.bump();
    let speech = m;
    if (stat.current.misses >= 4) {
      // четвёртый промах: на своё место встаёт строка в самой верхней позиции, где порядок расходится с b a c d
      const k = order.findIndex((id, i) => id !== S6_TARGET[i]);
      if (k >= 0) {
        const id = S6_TARGET[k];
        const o = order.slice(); const from = o.indexOf(id); [o[k], o[from]] = [o[from], o[k]];
        stat.current.lit = true;
        setOrder(o); setPinned((x) => x.concat([id])); setRan(null); setBad(null);
        speech = joinL(m, c.hintLit);
        setMsg(zwN(joinL(m, c.hintLit), stat.current.misses)); sayNow(speech, 'think');
        return;
      }
    }
    setMsg(zwN(m, stat.current.misses)); sayNow(speech, 'think');
  };
  const lit = !solved && T.lad.lv >= 3;
  const ids = ['z'].concat(order);
  const lines = code.map((t, i) => {
    const id = ids[i];
    const isPin = i === 0 || pinned.indexOf(id) >= 0;
    const mv = solved || isPin ? { hide: true } : { up: canTap && i > 1 && pinned.indexOf(order[i - 2]) < 0 ? () => move(i - 1, -1) : null, down: canTap && i < order.length && pinned.indexOf(order[i]) < 0 ? () => move(i - 1, 1) : null, hl: false };
    return codeLine('l' + id, jsParts(String(t).trim()), { d: 0, cls: 'j1-line' + (ran ? execCls(A, i + 1) : '') + (i > 0 && isPin && pinned.indexOf(id) >= 0 ? ' j10-pin' : '') + (lit && id === 'b' ? ' is-hl' : '') + (bad === id ? ' is-bad' : ''), move: mv });
  });
  const hints = [c.hints[0], c.hints[1], c.hint3];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, T.lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.ok : c.ask} hint={solved ? null : (msg || hintAt(T.lad.lv, hints))} err={!!msg} />
        <div className="kz-scene j1-scene j1-pair j9 j9m j10-order">
          <div className="kz-col">
            <div className="j5-rule">{pick(c.goal)}</div>
            <KzCode lines={lines} cls="kz-code-sm j1-js j1-num j1-order" />
            {ran ? <Hisob code={code} tr={ran.tr} A={A} /> : null}
          </div>
          <div className="kz-col"><J9Side A={ran ? A : null} mem={memAfter(code.slice(0, 1))} code={code} tr={ran ? ran.tr : null} /></div>
        </div>
        {!solved ? <RunBar onRun={run} ready={canTap} canTap={canTap} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S7 · CHECK «Найди и почини»: три поломки — красная ошибка (Push), тихая (pop вместо push), тихая (прочитал, а не вынул) ─
const cntL = (l) => cLog('"' + O('count', l) + '" + inv.length');
const S7_RD = [
  { code: (l) => [bagLet(l, BAG3), '¤', cntL(l)], at: 1, bad: (l) => 'inv.Push("' + O('map', l) + '");',
    fixes: [['ok', (l) => 'inv.push("' + O('map', l) + '");'], ['paren', (l) => 'inv.push "' + O('map', l) + '";'], ['add', (l) => 'inv.add("' + O('map', l) + '");']], notes: { 0: 'arrOk', 2: 'belowRt' } },
  { code: (l) => [bagLet(l, BAG3), '¤', cntL(l), cLog('"' + O('last', l) + '" + inv[inv.length - 1]')], at: 1, bad: (l) => 'inv.pop("' + O('map', l) + '");', sayKey: 'r2say',
    fixes: [['ok', (l) => 'inv.push("' + O('map', l) + '");'], ['pop', () => 'inv.pop();'], ['quote', (l) => 'inv.push(' + O('map', l) + ');']], notes: { 0: 'arrOk', 2: 'cntOk', 3: 'lastOk' } },
  { code: (l) => [bagLet(l, BAG3), '¤', cLog('"' + O('drank', l) + '" + used'), cntL(l)], at: 1, bad: () => 'let used = inv[inv.length - 1];', sayKey: 'r3say',
    fixes: [['ok', () => 'let used = inv.pop();'], ['edge', () => 'let used = inv[inv.length];'], ['idx', () => 'let used = inv.length - 1;']], notes: { 0: 'arrOk', 2: 'msgOk', 3: 'cntOk' } }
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
  const base = R.code(lang);
  const code = base.map((x) => (x === '¤' ? (fix != null ? R.fixes[fix][1](lang) : R.bad(lang)) : x));
  const tr = useMemo(() => jsTrace(code), [code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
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
    log({ screenId: 's7', type: 'fix-pushpop', correct: !litUsed.current, firstTry: misses === 0, attempts: S7_RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3 && !litUsed.current, helped: hm.current > 0, litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: S7_RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
    say(TR[R.notes[i]], 'think');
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
  const lines = fnLines(code, A, pick, (i) => ({
    cls: (i === R.at && found && !okR ? ' is-hl j6-picked' : '') + (okR && i === R.at ? ' is-found' : '') + (bad === i ? ' is-bad' : '') + (lad.lv >= 3 && !found && !okR && i === R.at ? ' is-hl' : ''),
    onTap: canTap && !solved && !okR ? () => tapLine(i) : null, disabled: !canTap
  }));
  const ask = found && !okR ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <div className="kz-scene j1-scene j1-pair j7-fix j9 j9m j9-fix">
          <div className="kz-col">
            <span className="j1-dots">{S7_RD.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            {TR.goal ? <div className="j5-rule">{pick(TR.goal)}</div> : null}
            <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {r === last && tr && !(found && !okR) ? <Hisob code={code} tr={tr} A={A} /> : null}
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
          <div className="kz-col"><J9Side A={A} mem={[]} code={code} tr={tr} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S8 · TRANSFER «Своя сумка»: три поля (массив, «забрать», «положить»); чек-лист «готово»; скрытый прогон; причины 03, п. 3 ──
const S8_NAMES = ['bag', 'basket', 'chest'];
const s8Code = (name, v1, v2, v3, l) => ['let ' + name + ' = ' + v1 + ';', 'let used = ' + v2 + ';', v3,
  cLog('"' + O('used', l) + '" + used'), cLog('"' + O('last', l) + '" + ' + name + '[' + name + '.length - 1]'), cLog('"' + O('total', l) + '" + ' + name + '.length')];
const S8_HID = ['P', 'Q', 'R', 'S'];
function s8Eval(code, name) {
  const tr = jsTrace(code);
  const e = errOf(tr);
  const logs = jsLogs(tr.items);
  const arr1 = arrOfRun(jsTrace([code[0]]), name) || [];
  const a2 = atLine(tr, 2, name), a3 = atLine(tr, 3, name);
  return { code, tr, e, logs, arr1, arr2: Array.isArray(a2) ? a2 : null, arr3: Array.isArray(a3) ? a3 : null, u: atLine(tr, 2, 'used') };
}
const s8Last = (r) => r.arr1[r.arr1.length - 1];
const s8Take = (r) => !!r.arr2 && r.arr1.length >= 3 && r.u === s8Last(r) && sameArr(r.arr2, r.arr1.slice(0, -1));
const s8Put = (r) => !!r.arr2 && !!r.arr3 && r.arr3.length > r.arr2.length && sameArr(r.arr3.slice(0, r.arr2.length), r.arr2);
const s8Fresh = (r) => !!r.arr2 && !!r.arr3 && !r.arr3.slice(r.arr2.length).some((x) => r.arr1.indexOf(x) >= 0);
const s8Clean = (r) => !r.e && (!r.logs.some((x) => /undefined/.test(x)) || r.arr1.concat(r.arr3 || []).some((x) => x === 'undefined'));
const s8Ok = (r) => !r.e && s8Take(r) && s8Put(r) && s8Fresh(r) && s8Clean(r);
function s8Check(name, v1, v2, v3, l) {
  const M = C.s8.msgs;
  if (!v1) return { m: M.empty1 };
  if (!v2) return { m: M.empty2 };
  if (!v3) return { m: M.empty3 };
  if (hasCyr(v1) || hasCyr(v2) || hasCyr(v3)) return { m: jssCm('s8').cyr };
  const flags = {};
  if (v1[0] === '(') return { m: M.round, flags };
  if (v1[0] === '{') return { m: M.curly, flags };
  if (v1[0] !== '[') return { m: M.noBracket, flags };
  if (v1[v1.length - 1] !== ']') return { m: M.noClose, flags };
  const code = s8Code(name, v1, v2, v3, l);
  const vis = s8Eval(code, name);
  const hid = s8Eval(code.map((x, i) => (i === 0 ? 'let ' + name + ' = [' + S8_HID.map((x2) => '"' + x2 + '"').join(', ') + '];' : x)), name);
  const errW = UI.err[l] || UI.err.ru;
  const rowOf = (r) => ({ v: nItems(r.arr1.length, l), want: r.arr1.length ? O('used', l) + shV(s8Last(r)) : '—', ok: s8Ok(r), got: r.e ? errW : r.logs[0] || '—' });
  const R0 = { code, tr: vis.tr, flags };
  flags.a = vis.arr1.length >= 3 && !(isSyn(vis.e) && vis.e.line === 1) && !(isRef(vis.e) && vis.e.line === 1);
  flags.b = s8Take(vis) && s8Take(hid);
  flags.c = s8Put(vis) && s8Put(hid) && s8Fresh(vis) && s8Fresh(hid);
  flags.clean = s8Clean(vis) && s8Clean(hid);
  const bad = (m, tbl) => Object.assign(R0, { m }, tbl && !vis.e ? { rows: [rowOf(vis), rowOf(hid)] } : {});
  const U2 = unQ(v2), U3 = unQ(v3), e = vis.e;
  if (s8Ok(vis) && s8Ok(hid)) {
    if (/\.\s*pop\s*\(\s*[^)\s]/.test(U2)) return bad(M.noArg);
    return Object.assign(R0, { m: null, rows: [rowOf(vis), rowOf(hid)] });
  }
  if (/^\s*(let|const|var)\b/.test(v2) || /^used\s*=(?![=>])/.test(v2)) return bad(M.dupHead);
  const re = new RegExp('(^|[^\\w$.])' + reEsc(name) + '\\s*\\(');
  if (re.test(U2) || re.test(U3)) return bad(M.roundBr);
  if (v2 === name) return bad(M.wholeArr);
  if (quoted(v2)) return bad(M.literal);
  if (/push/.test(U2)) return bad(M.pushUsed);
  if (/pop/.test(U3) && !/push/.test(U3)) return bad(M.popNew);
  if (/^(let|const)\b/.test(v3) && !/\.push\s*\(/.test(v3)) return bad(M.newBox3);
  if (new RegExp('(^|[^\\w$.])' + reEsc(name) + '\\s*=\\s*\\[').test(U3) && !/\.\.\./.test(v3)) return bad(M.rewrite);
  if (noCallParen(v2, 'push|pop') || noCallParen(v3, 'push|pop')) return bad(M.noParen);
  if (/\.\s*push\s*\(\s*\)/.test(U3)) return bad(M.emptyPush);
  if (isSyn(e) && e.line === 1) {
    if (/\w'\w/.test(v1) && /(^|[\[,]\s*)'/.test(v1)) return bad(M.apos);
    return bad(/Unexpected (string|identifier|number)/.test(e.text) ? M.comma : M.syntax1);
  }
  if (isSyn(e)) return bad(M.syntax);
  if (isRef(e) && e.line === 1) return bad(M.noQuote);
  if (vis.arr1.length < 3) return bad(M.few);
  const tf = typeFn(e);
  if (tf && (e.line === 2 || e.line === 3)) return bad(tf.obj === name ? M.noFn : M.arrName);
  if (isRef(e) && (e.line === 2 || e.line === 3)) {
    const v = e.line === 2 ? v2 : v3;
    const n = refName(e);
    if (callName(v, e) && /^(push|pop)$/i.test(n)) return bad(M.noDot);
    if (n && new RegExp('\\.\\s*push\\s*\\((?:[^)]*[^\\w$.])?' + reEsc(n) + '(?![\\w$])').test(unQ(v))) return bad(M.noQuote3);
    if (n && new RegExp('\\[(?:[^\\]]*[^\\w$.])?' + reEsc(n) + '(?![\\w$])').test(unQ(v))) return bad(M.idxWord);
    if (callName(v, e)) return bad(M.other);
    return bad(M.arrName);
  }
  if (!e && vis.arr2 && vis.arr2.length === vis.arr1.length && vis.u === s8Last(vis)) return bad(M.readOnly, true);
  if (!e && vis.u !== s8Last(vis)) return bad(M.notLast, true);
  if (!e && vis.arr2 && vis.arr3 && vis.arr3.length <= vis.arr2.length) return bad(M.noAdd, true);
  if (!e && vis.arr3 && vis.arr2 && vis.arr3.length > vis.arr2.length && !sameArr(vis.arr3.slice(0, vis.arr2.length), vis.arr2)) return bad(M.notEnd, true);
  if (!e && s8Put(vis) && !s8Fresh(vis)) return bad(M.sameThing, true);
  if (!e && vis.logs.some((x) => /undefined/.test(x)) && !vis.arr1.concat(vis.arr3 || []).some((x) => x === 'undefined')) return bad(M.und, true);
  if (s8Ok(vis) && !s8Ok(hid)) return bad(M.hidden, true);
  return bad(M.other);
}
function S8({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s8;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j10Prog') : null;
  const ty1 = useTagTyping({ max: 80 });
  const ty2 = useTagTyping({ max: 40 });
  const ty3 = useTagTyping({ max: 40 });
  const tys = [null, ty1, ty2, ty3];
  const [act, setAct] = useState(1);
  const [kind, setKind] = useState(pr0 ? pr0.kind : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const prog0 = pr0 ? s8Code(S8_NAMES[pr0.kind], pr0.v1, pr0.v2, pr0.v3, lang) : null;
  const [shown, setShown] = useState(prog0);
  const [tr, setTr] = useState(prog0 ? jsTrace(prog0) : null);
  const [runN, setRunN] = useState(0);
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [rows, setRows] = useState(null);
  const third = useRef(false);
  const hiddenFail = useRef(false);
  const A = useRun(tr, runN);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const led3 = useIdleLed(canTap && !ok && !!ty1.val && !!ty2.val && !ty3.val, 0);
  const leds = [null, led1, led2, led3];
  const name = S8_NAMES[kind];
  const pickKind = (i) => {
    if (ok || !canTap || i === kind) return;
    sfx('tap', true);
    const was = new RegExp('(^|[^\\w$.])' + S8_NAMES[kind] + '(?![\\w$])', 'g');
    [ty2, ty3].forEach((t) => { if (t.val) t.setVal(t.val.replace(was, '$1' + S8_NAMES[i])); });
    setKind(i); setShown(null); setTr(null); T.setMsg(null); setFlags(null); setRows(null);
  };
  const run = () => {
    if (!canTap || ok) return;
    const v1 = stripSemi(ty1.val), v2 = stripSemi(ty2.val), v3 = stripSemi(ty3.val);
    const res = s8Check(name, v1, v2, v3, lang);
    setFlags(res.flags || null);
    setRows(res.rows || null);
    if (res.code) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    if (res.m) { if (res.m === c.msgs.hidden) hiddenFail.current = true; missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    T.hit(); sfx('win', true); setOk(true);
    store.set('j10Prog', { kind: kind, v1: v1, v2: v2, v3: v3 });
    put({ done: true });
    log(T.logRec('s8', 'own-pushpop', Object.assign({ kind: kind, hiddenFail: hiddenFail.current, code: s8Code(name, v1, v2, v3, lang).join('\n') }, helpOf(hm, third.current))));
    sayNow(c.ok, 'cheer');
  };
  const tpl = ['let ' + name + ' = ¤;', 'let used = ¤;', '¤'].concat(s8Code(name, '', '', '', lang).slice(3));
  const code = shown || tpl;
  const ph = [null, c.ph1, c.ph2, c.ph3];
  const gapF = (j) => (
    <span key={'g' + j} className={'kz-gap c1-slot j1-wide' + (leds[j] ? ' kz-gap-led' : '')}>
      <InlineInput value={tys[j].val} onChange={(x) => { tys[j].setVal(x); T.setMsg(null); }} inputRef={tys[j].inputRef} onEnter={run}
        placeholder={ph[j]} label={ph[j]} max={j === 1 ? 80 : 40} onFocus={() => setAct(j)} />
    </span>
  );
  const all = fnLines(code, tr ? A : null, pick).map((x, i) => (ok || i > 2 ? x : gapLine('l' + i, tpl[i], gapF(i + 1), { cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) })));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-own j9 j9m j9-own j10-own' + (tr ? '' : ' is-norun')}>
          <div className="kz-col">
            <div className="j7-evs" translate="no">
              {S8_NAMES.map((x, i) => (
                <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickKind(i)} className={'j7-ev' + (kind === i ? ' is-on' : '')}>{pick(UI.kinds[i])}</button>
              ))}
            </div>
            <Checklist items={c.checklist} keys={['a', 'b', 'c', 'clean']} flags={ok ? { all: true } : flags} />
            <KzCode key={'k' + kind} lines={all} cls="kz-code-sm j1-js j1-num" />
            {rows && !ok ? <RunTable rows={rows} col={UI.runBag} cls="j9-tbl2" /> : null}
            {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example)} /> : null}
          </div>
          <div className="kz-col"><J9Side A={tr ? A : null} mem={[]} code={code} tr={tr} /></div>
        </div>
        {!ok ? <KeyRow keys={['[', ']', '"', '.', '(', ')']} ty={tys[act]} canTap={canTap} onCheck={run} ready={ty1.val.trim().length >= 3 && !!ty2.val.trim() && !!ty3.val.trim()} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E1 · ACHIEVEMENT: программа ученика по шагам (ячейка уходит в used, новая встаёт в конец); плашки; следующий урок ───
const E1_ROLES = { push: '#0FA38E', pop: '#FA4F28', catch: '#7C3AED', paren: '#B45309' };
function j10Prog(store, lang) {
  const pr = store.get('j10Prog');
  const kind = pr ? pr.kind : 0;
  const nm = S8_NAMES[kind];
  if (pr) return { prog: s8Code(nm, pr.v1, pr.v2, pr.v3, lang), name: nm, mine: true };
  return { prog: s8Code(nm, arrLit(lang, BAG3), nm + '.pop()', nm + '.push("' + O('map', lang) + '");', lang), name: nm, mine: false };
}
function E1({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e1;
  const store = useStore();
  const base = j10Prog(store, lang);
  const say0 = c.say.map((x) => (x.k === 'own' && !base.mine ? { k: x.k, text: c.ownKodi } : x));
  const [speaker, , spoken] = useVoice(say0.map((x, i) => ({ text: x.text, pose: i === say0.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (say0.find((x) => x.text === speaker.text) || {}).k || null;
  const prog = base.prog;
  const tr = useMemo(() => jsTrace(prog), [prog.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useRun(tr, 0);
  const lines = fnLines(prog, A, pick);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' ? ' is-on' : '')}><KzCode lines={lines} cls="kz-code-sm j1-js j1-num" /></div>
            <J9Side A={A} mem={[]} code={prog} tr={tr} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E1_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'catch') ? ' is-on' : '')} style={{ '--jc': E1_ROLES[k] }}>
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
  { id: 's2', code: 'SHOW', Comp: ({ p }) => <ArrShow p={p} id="s2" d={S2_D} /> },
  { id: 's3', code: 'LEVEL-1', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: ({ p }) => <ArrShow p={p} id="s4" d={S4_D} /> },
  { id: 's5', code: 'PREDICT', Comp: S5 },
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'CHECK', Comp: S7 },
  { id: 's8', code: 'TRANSFER', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
const lessonArtifact = (store) => { const pr = store.get('j10Prog'); return pr ? { type: 'js-array-change', code: j10Prog(store, 'uz').prog.join('\n') /* артефакт — на языке кода урока (uz) */ } : null; };

// 15.12.2026: платформа не принимает в уроке построение функции из строки и вычисление строки — номер ячейки («3 - 1», «(4 - 1) * 2»)
// считается без них: только числа, пробелы, + - * и скобки; запись, которую JavaScript не принял бы, — ошибка.
function calcJ10(s) {
  let i = 0;
  const fail = () => { throw new Error('calc'); };
  const sp = () => { while (s[i] === ' ' || s[i] === '\t' || s[i] === '\n' || s[i] === '\r') i++; };
  const atom = () => {
    sp();
    const c = s[i];
    if (c === '(') { i++; const v = expr(); sp(); if (s[i] !== ')') fail(); i++; return v; }
    if (c === '-' || c === '+') { i++; if (s[i] === c) fail(); const v = atom(); return c === '-' ? -v : v; }
    const m = /^\d+/.exec(s.slice(i));
    if (!m) fail();
    i += m[0].length;
    return Number(m[0]);
  };
  const term = () => { let v = atom(); sp(); while (s[i] === '*') { i++; if (s[i] === '*') fail(); v *= atom(); sp(); } return v; };
  const expr = () => { let v = term(); sp(); while (s[i] === '+' || s[i] === '-') { const op = s[i++]; if (s[i] === op) fail(); const r = term(); v = op === '+' ? v + r : v - r; sp(); } return v; };
  const v = expr();
  sp();
  if (i !== s.length) fail();
  return v;
}
