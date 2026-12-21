// =============================================================================
// ДАННЫЕ И ЭКРАНЫ УРОКА 20 «Перебор массива циклом» (решение docs/resheniya-js/urok-20/01 → 02 → 03; 03 главнее).
// Движок — tools/jsengine (for: шаги loop 'init' | 'test' | 'upd', iter, cond; массив ячейками; чтение ячейки по индексу горит —
// у `inv[i]` индекс берётся из коробки i на этом шаге; индекс за краем — ячейка-призрак «3 · undefined»; предел 1000 кругов → inf).
// Вид урока: метка круга и подсветка части заголовка for (основа — Урок 19, tools/js11/j11.data.jsx), читаемая ячейка в «Памяти»
// (основа — Урок 17, tools/js9b/j9b.data.jsx), таблица кругов со значением `inv[i]`, таблицы прогонов на сумках разной длины.
// Во всех полях сначала проверяется успех (все прогоны, в том числе скрытые), потом причины по порядку решения 03, п. 3.
// Тексты — C, OUT, UI (j11b.src.jsx, texts). Одинаковых строк подряд в консоли нет.
// =============================================================================
Object.assign(JE_UI, JEX, { len: UI.lenLabel, arrType: UI.arrType });

// ── Общее ──────────────────────────────────────────────────────────────────────
const cLog = (expr) => 'console.log(' + expr + ');';
const O = (k, l) => jssOutL(k, l);
const IT = (k) => (l) => O(k, l);
// красная ошибка: остановка слишком долгого цикла — не ошибка (у неё inf), её ловит isInf
const errOf = (tr) => tr.items.find((x) => x.type === 'err' && !x.inf) || null;
const isRef = (e) => !!e && /ReferenceError/.test(e.text);
const isSyn = (e) => !!e && /SyntaxError/.test(e.text);
const refName = (e) => { const m = e && /ReferenceError: ([\w$]+) is not defined/.exec(e.text); return m ? m[1] : null; };
const reEsc = (x) => x.replace(/[$]/g, '\\$');
const stripSemi = (x) => JS_Q(x).trim().replace(/;\s*$/, '').trim();
const unQ = (v) => v.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, '""');
const nameIn = (txt, n) => new RegExp('(^|[^\\w$.])' + reEsc(String(n)) + '(?![\\w$])').test(unQ(txt));
const sameLines = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
const kp = (list, pre) => list.map((x, i) => (React.isValidElement(x) ? React.cloneElement(x, { key: pre + i }) : x));
const frag = (k, x) => <React.Fragment key={k}>{x}</React.Fragment>;
const isInf = (tr) => !!tr && tr.items.some((x) => x.inf && x.why === 'loop');
const isStepsStop = (tr) => !!tr && tr.items.some((x) => x.inf && x.why !== 'loop');
function lev(a, b) {
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, (x, i) => [i].concat(Array(n).fill(0)));
  for (let j = 1; j <= n; j += 1) d[0][j] = j;
  for (let i = 1; i <= m; i += 1) for (let j = 1; j <= n; j += 1) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
const likeLength = (w) => w !== 'length' && (w.toLowerCase() === 'length' || lev(w.toLowerCase(), 'length') <= 2);
const SINGLE_EQ = /(^|[^=!<>])=(?![=<>])/;
// пробел внутри знака сравнения: «< =», «> =», «= =», «! =»
const SIGN_GAP = /[<>!=]\s+=/;
// Прогон кода с заменённой строкой: код, трасса (полная), ошибка, строки консоли, остановка.
function runLn(code, idx, line) {
  const cd = code.slice();
  if (idx != null) cd[idx] = line;
  const tr = jsTrace(cd);
  return { code: cd, tr, e: errOf(tr), logs: jsLogs(tr.items), inf: isInf(tr), steps: isStepsStop(tr) };
}
// «Память» после первых строк кода (без запуска всей программы).
const memAfter = (code) => { const t = jsTrace(code); const s = t.steps || []; return s.length ? s[s.length - 1].mem || [] : []; };
// Массив коробки name в «Памяти» после запуска — или null.
function arrOfRun(tr, name) {
  const st = (tr && tr.steps) || [];
  for (let j = st.length - 1; j >= 0; j -= 1) {
    const b = (st[j].mem || []).find((x) => x.name === name && !x.fr && Array.isArray(x.val));
    if (b) return b.val;
  }
  return null;
}
const shV = (x) => (x === undefined ? 'undefined' : String(x));
const arrLit = (l, keys) => '[' + keys.map((k) => '"' + O(k, l) + '"').join(', ') + ']';
// Сумки: вещи по ключам OUT (на языке урока)
const BAG2 = ['apple', 'key'];
const BAG3 = ['sword', 'shield', 'potion'];
const BAG4 = ['sword', 'shield', 'potion', 'key'];
const BAG5 = ['sword', 'shield', 'potion', 'key', 'map'];
const BAG6 = ['apple', 'sword', 'shield', 'potion', 'key', 'map'];
const bagLet = (l, keys, name) => 'let ' + (name || 'inv') + ' = ' + arrLit(l, keys) + ';';
const itemsOf = (keys, l) => keys.map((k) => O(k, l));
const nIt = (n, l) => fillL(UI.nItems, { n: n })[l];
const nPr = (n, l) => fillL(UI.nPrices, { n: n })[l];
const nEl = (n, l) => fillL(UI.nElems, { n: n })[l];
// Прогоны по сумкам: для каждой — вещи, число, трасса со строкой 1, заменённой на сумку.
const runsOf = (code, sizes, l, name) => sizes.map((keys) => Object.assign({ keys, items: itemsOf(keys, l), n: keys.length }, runLn(code, 0, bagLet(l, keys, name))));
const GOT_INF = '∞';
const gotOf = (r, l) => (r.e ? UI.err[l] : r.inf || r.steps ? GOT_INF : r.logs.length ? r.logs.join(' · ') : '—');
// Слова inv.<слово> в поле: первое, которое движок читает как undefined без ошибки
function undefProp(v, l, name) {
  const re = new RegExp('(^|[^\\w$.])' + reEsc(name || 'inv') + '\\s*\\.\\s*([A-Za-z_$][\\w$]*)(?!\\s*\\(|[\\w$])', 'g');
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
const callName = (v, e) => { const n = refName(e); return !!n && new RegExp('(^|[^\\w$.])' + reEsc(n) + '\\s*\\(').test(unQ(v)); };
const quoted = (v) => /^\s*(["'`])[^"'`]*\1\s*$/.test(v) && !/\$\{/.test(v);

// ── Что читает шаг: подпись length (i: 'len') и ячейка по индексу (число или коробка: inv[i], inv[inv.length - 1]) ─────────────
const FOR_HEAD = /^for\s*\((.*)\)\s*(\{?)\s*$/;
const J_LEN = /(^|[^\w$.])([A-Za-z_$][\w$]*)\s*\.\s*length(?![\w$]|\s*\()/g;
const J_BR = /(^|[^\w$.])([A-Za-z_$][\w$]*)\[([^\[\]]+)\]/g;
function readsAt(code, tr, k) {
  const st = tr && tr.steps && tr.steps[k - 1];
  if (!st) return [];
  let text = String(code[st.line - 1] || '').trim();
  if (st.loop) {
    const hm = FOR_HEAD.exec(text);
    const segs = hm ? hm[1].split(';') : [];
    if (segs.length === 3) text = segs[{ init: 0, test: 1, upd: 2 }[st.loop]] || '';
  }
  text = unQ(text);
  const mem = st.mem || [];
  const arrOf = (n) => { const b = mem.find((x) => x.name === n && !x.fr && Array.isArray(x.val)); return b ? b.val : null; };
  const numOf = (n) => { const b = mem.find((x) => x.name === n && !x.fr && typeof x.val === 'number'); return b ? b.val : undefined; };
  const out = [];
  let m;
  const r1 = new RegExp(J_LEN.source, 'g');
  while ((m = r1.exec(text))) if (arrOf(m[2])) out.push({ name: m[2], i: 'len' });
  const r2 = new RegExp(J_BR.source, 'g');
  while ((m = r2.exec(text))) {
    const a = arrOf(m[2]);
    if (!a) continue;
    const num = m[3].trim()
      .replace(/([A-Za-z_$][\w$]*)\s*\.\s*length/g, (s, n) => { const b = arrOf(n); return b ? String(b.length) : 'NaN'; })
      .replace(/[A-Za-z_$][\w$]*/g, (w) => (numOf(w) !== undefined ? String(numOf(w)) : 'NaN'));
    if (!/^[\d\s+\-*()]+$/.test(num)) continue;
    let v;
    try { v = calcJ11b(num); } catch (e) { continue; }
    if (typeof v === 'number' && isFinite(v) && v >= 0 && v === Math.floor(v)) out.push({ name: m[2], i: v });
  }
  return out;
}
// Строка кода: индекс в квадратных скобках (число или коробка) и слово length после точки горят (j9-rd) — как ячейка и подпись в «Памяти».
function rdParts(text) {
  const spans = [];
  let m;
  const rn = /(^|[^\w$.])([A-Za-z_$][\w$]*)\[\s*(-?\d+(?:\.\d+)?|[A-Za-z_$][\w$]*)\s*\]/g;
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
function forParts(tt, A, n, lang) {
  const m = FOR_HEAD.exec(tt);
  if (!m) return null;
  const segs = m[1].split(';');
  if (segs.length !== 3) return null;
  const on = A && A.step && A.step.line === n && A.step.loop ? { init: 0, test: 1, upd: 2 }[A.step.loop] : -1;
  let out = kp(jsParts('for ('), 'f');
  segs.forEach((s, j) => {
    const inner = on === j ? rdParts(s.trim()) : jsParts(s.trim());
    out.push(<span key={'p' + j} className={'j11-pt' + (on === j ? ' is-on' : '')}>{React.Children.toArray(spaced1(kp(inner, 'q' + j)))}</span>);
    if (j < 2) out.push(<span key={'sc' + j} className="j1-punc">;</span>, ' ');
  });
  out = out.concat(kp(jsParts(')' + (m[2] ? ' {' : '')), 'e'));
  return out;
}
// Окно кода с меткой круга «3-aylanish» в углу полосы вкладки.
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
    const parts = ex.parts || forParts(tt, A, n, lang) || (A && A.cur === n && A.k ? rdParts(tt) : jsParts(tt));
    return codeLine('l' + i, parts, Object.assign({ d: indOf(t), cls: 'j1-line' }, o));
  });
}
// «Hisob»: расчёт текущего шага — проверка `i < inv.length → 3 < 3 → false`, тело `inv[i] → inv[2] → "eliksir"`.
const Hisob = ({ code, tr, A }) => {
  const s = A && A.k && tr && !A.errLine ? lastCalc(code, tr, A.k) : [];
  return s.length ? <JsCalc steps={s} cls="j9-calc" noTruthy /> : null;
};
// Правая колонка: «Память» (читаемая ячейка и подпись горят, индекс за краем — ячейка-призрак; одна коробка i: меняется число) и
// консоль; остановка и «ещё N строк» — свои строки.
function J11Side({ A, mem, items, code, tr }) {
  const pick = usePick();
  const reads = A && code && tr && A.k ? readsAt(code, tr, A.k) : null;
  const m = A && A.mem && A.mem.length ? A.mem : (mem || []);
  const raw = A ? A.shown : items || [];
  const list = raw.map((x) => (x.type === 'more' ? { type: 'more', text: pick(jeFill(JE_UI.more, { n: x.n })) } : x.inf ? { type: 'stop', text: pick(JE_UI.loopStop) } : x));
  return (
    <div className="j2-side">
      <JsMem mem={m} reads={reads} />
      <div className="j1-concard"><JsConsole items={list} empty={UI.conEmpty} /></div>
    </div>
  );
}
// Значение выражения тела цикла (`inv[i]`) по коробкам «Памяти» на шаге; undefined — ячейки нет.
function evalIn(expr, mem) {
  const names = [], vals = [];
  (mem || []).forEach((b) => { if (!b.fr && /^[A-Za-z_$][\w$]*$/.test(b.name) && (typeof b.val === 'number' || typeof b.val === 'string' || Array.isArray(b.val))) { names.push(b.name); vals.push(b.val); } });
  try { return Function.apply(null, names.concat(['return (' + expr + ')'])).apply(null, vals); } catch (e) { return undefined; }
}
// Выражение для столбца значения таблицы кругов: аргумент console.log в теле цикла, если в нём есть индекс в квадратных скобках.
function valExprOf(code) {
  const hi = code.findIndex((l) => /^\s*for\s*\(/.test(l));
  const m = hi >= 0 && code[hi + 1] ? /^\s*console\.log\((.*)\);?\s*$/.exec(code[hi + 1]) : null;
  return m && /\[/.test(m[1]) ? m[1] : null;
}
// Таблица кругов: i · условие · значение (или вывод). Строка на каждую проверку условия; последняя — false. upto — сколько шагов уже показано.
function lapRows(code, tr, upto, expr) {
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
    let val = null, und = false;
    if (expr) {
      if (s.cond) { const v = evalIn(expr, s.mem); und = v === undefined; val = und ? 'undefined' : String(v); } else val = '—';
    }
    return { i: b ? String(b.val) : '', cond: !!s.cond, out: out || '—', val, und };
  });
}
function LapTable({ code, tr, upto }) {
  const pick = usePick();
  const expr = valExprOf(code);
  const rows = lapRows(code, tr, upto, expr).slice(0, 12);
  return (
    <div className="j6-tbl j11-tbl" translate="no">
      <div className="j6-tbl-h"><span>{pick(UI.colI)}</span><span>{pick(UI.colCond)}</span><span>{expr || pick(UI.colOut)}</span></div>
      {rows.map((r, i) => (
        <div key={i} className={'j6-tbl-r kz-a-drop ' + (r.cond ? 'is-t' : 'is-f')} style={{ '--dl': (i * 0.06) + 's' }}>
          <b>{r.i}</b><span className={r.cond ? 'is-t' : 'is-f'}>{r.cond ? 'true' : 'false'}</span><span className={r.und ? 'is-u' : ''}>{expr ? r.val : r.out}</span>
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
// Строка мини-консоли: 'redErr' — красная ошибка, функция (l) → текст, строка — как есть.
const mcl = (x, l) => (x === 'redErr' ? O('redErr', l) : typeof x === 'function' ? x(l) : x);
const MiniCon = ({ o, lang }) => <span className="j7-mc">{o.map((x, j) => <span key={j} className={'j7-mcl' + (x === 'redErr' ? ' is-err' : '')}>{mcl(x, lang)}</span>)}</span>;

// ── H2 · HOOK «Угадай, что выведет код»: любой ответ засчитан, потом код выполняется по шагам ─────────────────────
const H2_CODE = byLang((l) => [bagLet(l, BAG3), 'for (let i = 0; i <= inv.length; i++) {', '  ' + cLog('inv[i]'), '}']);
const H2_OPTS = [
  [IT('sword'), IT('shield'), IT('potion')],
  [IT('sword'), IT('shield'), IT('potion'), 'undefined'],
  ['0', '1', '2', '3'],
  ['redErr']
];
const H2_RIGHT = 1;
function H2({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.h2;
  const log = useLog();
  const [rec, put] = useRec('h2');
  const solved = !!(rec && rec.done);
  const [ch, setCh] = useState(solved ? rec.i : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'point' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const code = pick(H2_CODE);
  const tr = useMemo(() => (ch != null ? jsTrace(code) : null), [ch, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useRun(tr, 0, 620);
  const tap = (i) => {
    if (!canTap || ch != null) return;
    sfx(i === H2_RIGHT ? 'ok' : 'pop', true); setCh(i); put({ done: true, i: i });
    log({ screenId: 'h2', type: 'hook-guess', correct: i === H2_RIGHT, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i });
    sayNow(joinL(i === H2_RIGHT ? c.right : c.wrong, c.say[1]), i === H2_RIGHT ? 'smile' : 'wonder');
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ch != null ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ch != null ? c.askDone : c.ask} />
        <div className={'kz-scene j1-scene j1-pair j1-predict j7-pred j9 j9-pred j11 j11b-h2' + (ch != null ? ' j9m' : '')}>
          <div className="kz-col">
            <LoopCode A={ch != null ? A : null} code={code} lang={lang} lines={loopLines(code, ch != null ? A : null, lang)} cls="kz-code-sm j1-js j1-num" />
            {ch != null && tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            <div className={'j1-opts j7-opts j11-opts' + (ch != null ? ' is-answered' : '')}>
              {H2_OPTS.map((o, i) => (
                <button key={i} type="button" data-v={'o' + i} disabled={!canTap || ch != null} onClick={() => tap(i)}
                  className={'j1-opt j7-opt kz-a-drop' + (ch != null && i === H2_RIGHT ? ' is-ok' : '') + (ch === i && i !== H2_RIGHT ? ' is-bad' : '')} translate="no">
                  <MiniCon o={o} lang={lang} />
                </button>
              ))}
            </div>
          </div>
          <div className="kz-col"><J11Side A={ch != null ? A : null} mem={[]} code={code} tr={tr} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S1, S4 · SHOW: показ фазами (код, остановки с репликами, часть заголовка и метка круга, читаемая ячейка, «Hisob») ───────
// phases[i]: { code, stops: [{ at: шаг | 'end' | lap: круг, say: ['s0', …], poses }], newAt, ms, table }.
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
    const wait = () => 900 * f * ms;
    steps.push({ act: () => { setPh(i); setK(0); } });
    steps.push({ wait: 400 * ms });
    let from = 1;
    pl.stops.forEach((st) => {
      const at = stopAt(codes[i], tr, st);
      for (let s = from; s <= at; s += 1) {
        const ss = s;
        steps.push({ act: () => { sfx('pop', true); setK(ss); } });
        steps.push({ wait: wait() });
      }
      from = Math.max(from, at + 1);
      st.say.forEach((key, j) => steps.push({ say: [{ text: keyText(c, key), pose: (st.poses && st.poses[j]) || 'point' }] }));
    });
    for (let s = from; s <= n; s += 1) { const ss = s; steps.push({ act: () => setK(ss) }); steps.push({ wait: wait() }); }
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
  const tbl = !!phases[ph].table && k >= trs[ph].n;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className={'kz-scene j1-scene j1-pair j9 j9m j9-show j11' + (tbl ? ' has-tbl' : '')}>
          <div className="kz-col">
            {phases.length > 1 ? <span className="j5-runs">{phases.map((x, i) => <i key={i} className={i < ph ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(UI.runN)} {i + 1}</i>)}</span> : null}
            <LoopCode key={ph} A={k === 0 ? null : A} code={code} lang={lang} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {k ? <Hisob code={code} tr={trs[ph]} A={A} /> : null}
            {tbl ? <LapTable code={code} tr={trs[ph]} upto={null} /> : null}
          </div>
          <div className="kz-col"><J11Side A={k === 0 ? null : A} mem={[]} code={code} tr={trs[ph]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}
const forInv = (cond) => 'for (let i = 0; i < ' + cond + '; i++) {';
const S1_D = { phases: [
  { code: byLang((l) => [bagLet(l, BAG3), forInv('3'), '  ' + cLog('inv[i]'), '}']), table: true, ms: 0.6,
    stops: [{ lap: 1, say: ['s0'], poses: ['point'] }, { at: 'end', say: ['s1'], poses: ['explain'] }] },
  { code: byLang((l) => [bagLet(l, BAG5), forInv('3'), '  ' + cLog('inv[i]'), '}']), newAt: 0, ms: 0.4,
    stops: [{ at: 'end', say: ['s2'], poses: ['wonder'] }] },
  { code: byLang((l) => [bagLet(l, BAG5), forInv('inv.length'), '  ' + cLog('inv[i]'), '}']), newAt: 1, ms: 0.33, table: true,
    stops: [{ at: 'end', say: ['s3'], poses: ['smile'] }] }
] };
const S4_D = { phases: [
  { code: byLang((l) => ['let prices = [5, 10, 20, 15];', 'let total = 0;', forInv('prices.length'), '  total += prices[i];', '}', cLog('"' + O('total', l) + '" + total')]), ms: 0.5,
    stops: [{ at: 2, say: ['s0'], poses: ['explain'] }, { lap: 2, say: ['s1'], poses: ['point'] }, { at: 'end', say: ['s2'], poses: ['smile'] }] },
  { code: byLang((l) => ['let prices = [5, 10, 20, 15];', 'let total = 0;', forInv('prices.length'), '  total += prices[i];', '  ' + cLog('"' + O('total', l) + '" + total'), '}']), newAt: 4, ms: 0.24,
    stops: [{ at: 'end', say: ['s3'], poses: ['cheer'] }] }
] };

// ── S2 · PREDICT «Что выведет консоль?»: варианты — мини-консоли или строка чисел; причины по индексу варианта; близнецы; R1 — разгадка с таблицей ──
const bodyL = (e) => '  ' + cLog(e);
const S2_ROUNDS = [
  { code: byLang((l) => [bagLet(l, BAG2), 'for (let i = 0; i <= inv.length; i++) {', bodyL('inv[i]'), '}']), a: 2, keys: ['kodi', 'fromOne', null, 'err'],
    opts: [[IT('apple'), IT('key')], [IT('key'), 'undefined'], [IT('apple'), IT('key'), 'undefined'], ['redErr']],
    twin: { code: byLang(() => ['let dice = [4, 2];', 'for (let i = 0; i <= dice.length; i++) {', bodyL('dice[i]'), '}']), a: 1, opts: [['4 2'], ['4 2 undefined'], ['2 undefined'], ['0 1 2']] } },
  { code: byLang((l) => [bagLet(l, BAG3), 'for (let i = 1; i < inv.length; i++) {', bodyL('inv[i]'), '}']), a: 0, keys: [null, 'all', 'edge', 'first2'],
    opts: [[IT('shield'), IT('potion')], [IT('sword'), IT('shield'), IT('potion')], [IT('shield'), IT('potion'), 'undefined'], [IT('sword'), IT('shield')]],
    twin: { code: byLang(() => ['let stars = [3, 7, 6];', 'for (let i = 1; i < stars.length; i++) {', bodyL('stars[i]'), '}']), a: 1, opts: [['3 7 6'], ['7 6'], ['7 6 undefined'], ['3 7']] } },
  { code: byLang((l) => [bagLet(l, BAG3), 'for (let i = 0; i < inv.length; i++) {', bodyL('i'), '}']), a: 1, keys: ['fromOne', null, 'item', 'once'],
    opts: [['1 2 3'], ['0 1 2'], [(l) => itemsOf(BAG3, l).join(' ')], ['3']],
    twin: { code: byLang(() => ['let prizes = [50, 20];', 'for (let i = 0; i < prizes.length; i++) {', bodyL('prizes[i]'), '}']), a: 3, opts: [['0 1'], ['1 2'], ['2'], ['50 20']] } }
];
const S2_MS = 340;
function S2({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s2;
  const log = useLog();
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => S2_ROUNDS.map((R, i) => Object.assign({}, R, { why: c.rounds[i].why, no: c.rounds[i].no, ri: i, twin: Object.assign({}, R.twin, { why: c.rounds[i].twin.why, ri: i }) })), []); // eslint-disable-line react-hooks/exhaustive-deps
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
  const code = pick(R.code);
  const tr = useMemo(() => jsTrace(code), [r, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useRun(ans != null ? tr : null, r, S2_MS);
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
    const delay = loopMs(tr, S2_MS);
    clearTimeout(tmSay.current);
    tmSay.current = setTimeout(() => {
      if (lastR) {
        put({ done: true });
        const soloN = RS.filter((x, k) => !x.isTwin && !missR.current[k]).length;
        log({ screenId: 's2', type: 'predict-loop-arr', correct: twinMiss.current === 0, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3 && misses.current === 0 && soloN === base.length, helped: hm.current > 0 || misses.current > 0, rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: soloN, riddleAnswer: riddleAns.current });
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
        <div className={'kz-scene j1-scene j1-pair j1-predict j7-pred j9 j9-pred j11 j11-s3 j11b-s2' + (ans != null ? ' j9m' : '')}>
          <div className="kz-col">
            <Dots RS={RS} r={r} done={ans != null} />
            <LoopCode key={r} A={ans != null ? A : null} code={code} lang={lang} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {ans != null && tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            {tbl ? <LapTable code={code} tr={tr} upto={lit ? null : A.k} /> : null}
            <div className={'j1-opts j7-opts j11-opts' + (ans != null ? ' is-answered' : '')} key={'o' + r}>
              {R.opts.map((o, i) => (
                <button key={i} type="button" data-v={'o' + i} disabled={!canTap || solved || ans != null || waitNext}
                  className={'j1-opt j7-opt j11-opt kz-a-drop' + (ans != null && i === R.a ? ' is-ok' : '') + (bad === i || (ans === i && i !== R.a) ? ' is-bad' : '')} onClick={() => tap(i)} translate="no">
                  <MiniCon o={o} lang={lang} />
                </button>
              ))}
            </div>
          </div>
          <div className="kz-col"><J11Side A={ans != null ? A : null} mem={[]} code={code} tr={tr} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S3 · LEVEL-1 «Экран сумки»: R1 — условие перебора, R2 — аргумент console.log (номер с единицы); прогоны по трём и двум сумкам ──
const S3_R1 = (l) => [bagLet(l, BAG4), 'for (let i = 0; ¤; i++) {', bodyL('inv[i]'), '}'];
const S3_R2 = (l) => [bagLet(l, BAG4), 'for (let i = 0; i < inv.length; i++) {', '  console.log(¤);', '}'];
const S3_SIZES1 = [BAG4, BAG6, BAG2];
const S3_SIZES2 = [BAG4, BAG2];
const numbered = (its) => its.map((x, k) => (k + 1) + '. ' + x);
function s3r1(v, l) {
  const M = C.s3.rounds[0].msgs;
  if (!v) return { m: M.empty };
  const code = S3_R1(l).map((x) => x.replace('¤', () => v));
  if (hasCyr(v)) return { m: jssCm('s3').cyr, code };
  const U = unQ(v);
  const runs = runsOf(code, S3_SIZES1, l);
  const rows = runs.map((x) => ({ v: nIt(x.n, l), want: x.items.join(' · '), ok: !x.e && !x.inf && !x.steps && sameLines(x.logs, x.items), got: gotOf(x, l) }));
  const vis = runs[0];
  const mk = (m, tbl, shown) => (tbl ? { m, code: (shown || vis).code, rows } : { m, code: (shown || vis).code });
  if (rows.every((x) => x.ok)) return /length/.test(v) ? mk(null, true) : mk(M.noLen);
  if (/;/.test(U) || nameIn(v, 'for') || nameIn(v, 'let') || /\+\+|--/.test(U)) return mk(M.whole);
  if (/length\s*\(/.test(U)) return mk(M.call);
  if (SIGN_GAP.test(U)) return mk(M.signGap);
  if (/=>|=</.test(U)) return mk(M.gtEq);
  if (SINGLE_EQ.test(U)) return mk(M.assign);
  if (!nameIn(v, 'i')) return mk(M.noI);
  if (bareLength(v)) return mk(M.noName);
  const pw = undefProp(v, l);
  if (pw) return mk(likeLength(pw) ? M.typo2 : M.noProp2);
  if (isRef(vis.e) && callName(v, vis.e)) return mk(M.noFn);
  if (!/length/.test(U) && !/\d/.test(U)) return mk(M.noLen);
  if (isRef(vis.e)) return mk(M.name);
  if (isSyn(vis.e)) return mk(M.syntax);
  if (runs.some((x) => x.e || x.steps)) return mk(M.other);
  const infR = runs.find((x) => x.inf);
  if (infR) return mk(M.forever, false, infR);
  if (!vis.logs.length) return mk(M.never);
  const bad = (x) => x.logs.length !== x.n;
  if (/\d/.test(U) && !/length/.test(U) && runs.some(bad)) return mk(M.byHand, true);
  if (runs.every((x) => x.logs.length === x.n + 1 && x.logs[x.n] === 'undefined')) return mk(M.lte, true);
  if (runs.every((x) => x.logs.length === x.n - 1)) return mk(M.short1, true);
  if (runs.some(bad)) return mk(M.count, true);
  return mk(M.other);
}
const stripDots = (s) => String(s).replace(/[\s.]/g, '');
function s3r2(v0, l) {
  const M = C.s3.rounds[1].msgs;
  const v = v0.replace(/^\}\s*/, '').replace(/\s*\{$/, '').trim();
  if (!v) return { m: M.empty };
  const code = S3_R2(l).map((x) => x.replace('¤', () => v));
  if (hasCyr(v)) return { m: jssCm('s3').cyr, code };
  const runs = runsOf(code, S3_SIZES2, l);
  const rows = runs.map((x) => ({ v: nIt(x.n, l), want: numbered(x.items).join(' · '), ok: !x.e && !x.inf && !x.steps && sameLines(x.logs, numbered(x.items)), got: gotOf(x, l) }));
  const vis = runs[0];
  const mk = (m, tbl) => (tbl ? { m, code: vis.code, rows } : { m, code: vis.code });
  if (rows.every((x) => x.ok)) return mk(null, true);
  if (nameIn(v, 'console') || nameIn(v, 'for')) return mk(M.whole2);
  if (quoted(v)) return mk(M.literal);
  if (v === 'inv') return mk(M.wholeArr);
  if (isSyn(vis.e)) return mk(M.syntax);
  if (isRef(vis.e) && callName(v, vis.e)) return mk(M.other);
  if (isRef(vis.e)) return mk(M.name);
  if (runs.some((x) => x.e || x.inf || x.steps)) return mk(M.other);
  const its = vis.items, want = numbered(its), L = vis.logs;
  const pat = (fn) => L.length === its.length && L.every((s, k) => s === fn(k));
  if (pat((k) => k + '. ' + its[k])) return mk(M.fromZero);
  if (pat((k) => k + '1. ' + its[k])) return mk(M.glue);
  if (pat((k) => (k + 1) + '. ' + shV(its[k + 1]))) return mk(M.shift);
  if (pat((k) => (k + 1) + '. ' + k)) return mk(M.idxOnly);
  if (pat((k) => its[k])) return mk(M.noNum);
  if (L.length === want.length && L.every((s, k) => stripDots(s) === stripDots(want[k]))) return mk(M.format);
  if (L.some((x) => /undefined/.test(x)) && /\[/.test(v)) return mk(M.und);
  if (sameLines(L, want)) return mk(M.hidden, true);
  return mk(M.other);
}
const S3_CFG = { type: 'loop-arr', rounds: [
  { base: S3_R1, at: 1, max: 40, ready: 3, keys: ['<', '>', '=', '.'], check: s3r1, done: (l) => { const r = s3r1('i < inv.length', l); return { code: r.code, rows: r.rows }; } },
  { base: S3_R2, at: 2, max: 60, ready: 3, keys: ['(', ')', '+', '"', '[', ']'], check: s3r2, done: (l) => { const r = s3r2('(i + 1) + ". " + inv[i]', l); return { code: r.code, rows: r.rows }; } }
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
  const [tr, setTr] = useState(dn ? jtr(dn.code) : null);
  const [runN, setRunN] = useState(0);
  const A = useRun(tr, runN, 420);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0, forever: false, hiddenFail: false });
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
      rs.current = { tries: 0, misses: 0, forever: false, hiddenFail: false };
      sayNow(c.rounds[1].say, 'explain');
    }, reduceMotion() ? 100 : 700);
  }, [waitNext, spoken, A && A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = () => {
    if (!canTap || okR || waitNext) return;
    const v = stripSemi(ty.val);
    rs.current.tries += 1;
    const res = CR.check(v, lang);
    if (res.code) { setShown(res.code); setTr(jtr(res.code)); setRunN((x) => x + 1); }
    setRows(res.rows || null);
    if (res.m) {
      rs.current.misses += 1;
      if (res.m === TR.msgs.forever) rs.current.forever = true;
      if (res.rows && res.rows.some((x) => !x.ok)) rs.current.hiddenFail = true;
      missN(T, res.m, sayNow); return;
    }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0, hiddenFail: rs.current.hiddenFail, infHit: rs.current.forever };
    if (r < last) { sfx('ok', true); sayNow(TR.right, 'smile'); setWaitNext(true); return; }
    sfx('win', true); put({ done: true });
    log(T.logRec(id, cfg.type, Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, hiddenFail: stat.current.some((x) => x && x.hiddenFail), infHit: stat.current.some((x) => x && x.infHit) }, helpOf(hm, third.current, stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0)))));
    sayNow(c.ok, 'cheer');
  };
  const baseL = CR.base(lang);
  const code = shown || baseL;
  // хвост строки после поля («; i++) {», «);») держится вместе с полем; если места мало, поле с хвостом уходит на вторую строку
  const [tplA, tplB] = baseL[CR.at].split('¤');
  const gapNode = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, CR.max, led, r === 1);
  const gapWrap = tplB && tplB.trim() ? <span key="gw" className="j10-gw">{gapNode}{React.Children.toArray(jsParts(tplB.trim()))}</span> : gapNode;
  const all = loopLines(code, tr ? A : null, lang).map((x, i) => (
    i === CR.at && !okR ? gapLine('l' + i, tplA + '¤', gapWrap, { cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) }) : x));
  const mem0 = memAfter(baseL.slice(0, 1));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-gap j9 j9m j9-s3 j11 j11-s4 j11b-s3 j11b-r' + r}>
          <div className="kz-col">
            <span className="j1-dots">{cfg.rounds.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            <div className="j5-rule">{pick(TR.goal)}</div>
            <LoopCode key={r} A={tr ? A : null} code={code} lang={lang} lines={all} cls="kz-code-sm j1-js j1-num" />
            {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            {rows ? <RunTable rows={rows} col={UI.runBag} cls="j9-tbl2" /> : null}
            {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
          </div>
          <div className="kz-col"><J11Side A={tr ? A : null} mem={mem0} code={code} tr={tr} /></div>
        </div>
        {!okR ? <KeyRow keys={CR.keys} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= CR.ready} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}
const S3 = ({ p }) => <GapRounds p={p} id="s3" cfg={S3_CFG} />;

// ── S5 · LEVEL-2 «Корзина лавки»: строка total += prices[i] по кусочкам; лишние кусочки; причины по месту; скрытые прогоны по ценам ──
const S5_TOK = [
  { id: 'tot', t: 'total' }, { id: 'pe', t: '+=' }, { id: 'pi', t: 'prices[i]' },
  { id: 'eq', t: '=' }, { id: 'pl', t: '+' }, { id: 'prs', t: 'prices' }, { id: 'ix', t: 'i' }, { id: 'pln', t: 'prices.length' }
];
const S5_EXP = ['tot', 'pe', 'pi'];
const S5_N = 3;
const s5Fits = (k0, id) => S5_EXP[k0] === id;
function s5Miss(k0, id) {
  const M = C.s5.msgs;
  if (k0 === 0) return id === 'pi' ? M.swap : M.p1;
  if (k0 === 1) return id === 'eq' ? M.assignOnly : id === 'pl' ? M.plusOnly : M.p2;
  return id === 'prs' ? M.wholeArr : id === 'ix' ? M.idx : id === 'pln' ? M.len : M.p3;
}
const S5_PRICES = [12, 8, 30];
const s5Code = (l, line) => ['let prices = [' + S5_PRICES.join(', ') + '];', 'let total = 0;', forInv('prices.length'), '  ' + line, '}', cLog('"' + O('total', l) + '" + total')];
const S5_HID = [[7], [1, 2, 3, 4, 5]];
function S5({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s5;
  const log = useLog();
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [placed, setPlaced] = useState(solved ? S5_EXP.slice() : []);
  const k = placed.length;
  const [order] = useState(() => shuffled(S5_TOK.length));
  const [bad, setBad] = useState(null);
  const [ledK, setLedK] = useState(null);
  const [exK, setExK] = useState(null);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const posMiss = useRef([0, 0, 0]);
  const litUsed = useRef(false), third = useRef(false);
  const [fin, setFin] = useState(solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || fin, spoken);
  const tokText = (id) => S5_TOK.find((x) => x.id === id).t;
  const lineOf = (ids) => ids.map(tokText).join(' ') + ';';
  const fullCode = (ids) => s5Code(lang, lineOf(ids));
  const [tr, setTr] = useState(solved ? jtr(fullCode(S5_EXP)) : null);
  const [rows, setRows] = useState(null);
  const [runN, setRunN] = useState(0);
  const A = useRun(tr, runN, 420);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const hidRows = (ids) => {
    const code = fullCode(ids);
    const K = O('total', lang);
    return [S5_PRICES].concat(S5_HID).map((pr, i) => {
      const rr = i === 0 ? runLn(code, null) : runLn(code, 0, 'let prices = [' + pr.join(', ') + '];');
      const want = K + pr.reduce((a, x) => a + x, 0);
      return { v: nPr(pr.length, lang), want: want, ok: !rr.e && !rr.inf && rr.logs.length === 1 && rr.logs[0] === want, got: gotOf(rr, lang) };
    });
  };
  const tap = (id) => {
    if (!canTap || k >= S5_N) return;
    if (!s5Fits(k, id)) {
      const j = posMiss.current[k]; posMiss.current[k] = j + 1;
      shake(setBad, id);
      const m = j === 0 ? s5Miss(k, id) : j === 1 ? c.hints[1] : j === 2 ? c.hints[2] : c.hintLit;
      if (j === 2) { setExK(k); third.current = true; }
      if (j >= 3) { setLedK(k); third.current = true; }
      missN(T, m, sayNow); return;
    }
    if (ledK === k) litUsed.current = true;
    if (T.lad.lv >= 3) third.current = true;
    T.hit(); sfx('pop', true); setLedK(null); setExK(null); T.lad.clear();
    const np = placed.concat([id]);
    setPlaced(np);
    if (np.length === S5_N) {
      const t1 = jtr(fullCode(np));
      setTr(t1); setRunN((x) => x + 1);
      later(() => {
        setRows(hidRows(np));
        put({ done: true });
        const misses = posMiss.current.reduce((a, x) => a + x, 0);
        log(T.logRec('s5', 'build-sum', Object.assign({ correct: !litUsed.current && !third.current, depth: hm.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current }, helpOf(hm, third.current || litUsed.current, misses))));
        sfx('win', true); sayNow(c.ok, 'cheer'); setFin(true);
      }, loopMs(t1, 420) + 300);
    }
  };
  const done = k >= S5_N;
  let lines;
  if (done) {
    lines = loopLines(fullCode(placed), A, lang);
  } else {
    const head = placed.map(tokText).join(' ');
    const parts = (placed.length ? jsParts(head) : []).concat([placed.length ? ' ' : null, <span key="sl" className="j7-slot j9-tokslot is-now" aria-hidden="true" />, frag('sc', jsParts(';'))]).filter((x) => x != null);
    lines = loopLines(s5Code(lang, ''), null, lang, () => ({ cls: ' j2-dim' }));
    lines[3] = codeLine('l3', parts, { d: 1, cls: 'is-hl j1-line' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-build j9 j9m j9-s6 j11 j11-s6 j11b-s5' + (done ? '' : ' is-part')}>
          <div className="kz-col">
            {!done ? <div className="j5-rule">{pick(c.goal)}</div> : null}
            <LoopCode key={done ? 'full' : 'part'} A={done ? A : null} code={done ? fullCode(placed) : null} lang={lang} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {done && tr ? <Hisob code={fullCode(placed)} tr={tr} A={A} /> : null}
            {rows ? <RunTable rows={rows} col={UI.runPrices} cls="j9-tbl2" /> : null}
            {showEx ? <HelpCode code={pick(c.example)} /> : null}
            {!done ? (
              <div className="j7-cards" translate="no">
                {order.map((ix) => {
                  const tk = S5_TOK[ix];
                  const used = placed.indexOf(tk.id) >= 0;
                  const led = ledK === k && s5Fits(k, tk.id);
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
          <div className="kz-col"><J11Side A={tr ? A : null} mem={[]} code={done ? fullCode(placed) : null} tr={tr} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S6 · CHECK «Найди и почини»: три поломки — красная ошибка (i после цикла), тихая (лишний круг), тихая (= вместо +=) ──────────
const S6_RD = [
  { code: byLang((l) => [bagLet(l, BAG3), forInv('inv.length'), bodyL('inv[i]'), '}', '¤']), at: 4,
    bad: (l) => cLog('"' + O('last', l) + '" + inv[i]'),
    fixes: [['ok', (l) => cLog('"' + O('last', l) + '" + inv[inv.length - 1]')], ['still', (l) => cLog('"' + O('last', l) + '" + inv[i - 1]')], ['edge', (l) => cLog('"' + O('last', l) + '" + inv[inv.length]')]],
    notes: { 0: 'arrOk', 1: 'loopOk', 2: 'bodyOk', 3: 'wrong' } },
  { code: byLang((l) => [bagLet(l, ['apple', 'key', 'map']), '¤', bodyL('(i + 1) + ". " + inv[i]'), '}']), at: 1, sayKey: 'r2say',
    bad: () => 'for (let i = 0; i <= inv.length; i++) {',
    fixes: [['ok', () => forInv('inv.length')], ['more', () => 'for (let i = 0; i <= inv.length + 1; i++) {'], ['from1', () => 'for (let i = 1; i <= inv.length; i++) {']],
    notes: { 0: 'arrOk', 2: 'bodyOk', 3: 'wrong' } },
  { code: byLang((l) => ['let prices = [5, 10, 20];', 'let total = 0;', forInv('prices.length'), '¤', '}', cLog('"' + O('total', l) + '" + total')]), at: 3, sayKey: 'r3say',
    bad: () => '  total = prices[i];',
    fixes: [['ok', () => '  total += prices[i];'], ['plus', () => '  total + prices[i];'], ['idx', () => '  total += i;']],
    notes: { 0: 'arrOk', 1: 'startOk', 2: 'loopOk', 4: 'wrong', 5: 'msgOk' } }
];
function S6({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const last = S6_RD.length - 1;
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
  useEffect(() => { lad.clear(); setMsg(null); if (r > 0 && !solved && S6_RD[r].sayKey) sayNow(c[S6_RD[r].sayKey], 'explain'); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = S6_RD[r];
  const TR = c.rounds[r];
  const baseL = pick(R.code);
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
    log({ screenId: 's6', type: 'fix-loop-arr', correct: !litUsed.current, firstTry: misses === 0, attempts: S6_RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3 && !litUsed.current && misses === 0, helped: hm.current > 0 || litUsed.current, litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: S6_RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
            <span className="j1-dots">{S6_RD.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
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
          <div className="kz-col"><J11Side A={A} mem={[]} code={code} tr={tr} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S7 · TRANSFER «Свой список»: три поля (массив, условие, что вывести); три карточки; чек-лист «готово»; скрытые прогоны ───────
const S7_NAMES = ['team', 'menu', 'songs'];
const s7Code = (name, v1, v2, v3) => ['let ' + name + ' = ' + v1 + ';', 'for (let i = 0; ' + v2 + '; i++) {', '  ' + cLog(v3), '}'];
const S7_HID = [['P', 'Q'], ['P', 'Q', 'R', 'S', 'T', 'U']];
const hidLet = (name, a) => 'let ' + name + ' = [' + a.map((y) => '"' + y + '"').join(', ') + '];';
function s7Check(name, v1, v2, v3, l) {
  const M = C.s7.msgs;
  v1 = String(v1 || '').replace(/[\s;]+$/, '');
  if (!v1) return { m: M.empty1 };
  if (!v2) return { m: M.empty2 };
  if (!v3) return { m: M.empty3 };
  if (hasCyr(v1) || hasCyr(v2) || hasCyr(v3)) return { m: jssCm('s7').cyr };
  const flags = {};
  if (v1[0] === '(') return { m: M.round, flags };
  if (v1[0] === '{') return { m: M.curly, flags };
  if (v1[0] !== '[') return { m: M.noBracket, flags };
  if (v1[v1.length - 1] !== ']') return { m: M.noClose, flags };
  const U2 = unQ(v2), U3 = unQ(v3);
  if (/;/.test(U2) || nameIn(v2, 'for') || nameIn(v2, 'let') || /\+\+|--/.test(U2)) return { m: M.whole, flags };
  if (SIGN_GAP.test(U2)) return { m: M.signGap, flags };
  if (SINGLE_EQ.test(U2)) return { m: M.assign, flags };
  if (/=>|=</.test(U2)) return { m: M.gtEq, flags };
  if (/length\s*\(/.test(U2) || /length\s*\(/.test(U3)) return { m: M.call, flags };
  if (bareLength(v2) || bareLength(v3)) return { m: M.noName, flags };
  if (!nameIn(v2, 'i')) return { m: M.noI, flags };
  if (quoted(v3)) return { m: M.literal3, flags };
  if (v3 === name) return { m: M.wholeArr3, flags };
  const code = s7Code(name, v1, v2, v3);
  const tr = jsTrace(code);
  const e = errOf(tr);
  const logs = jsLogs(tr.items);
  const arr = arrOfRun(jsTrace([code[0]]), name) || [];
  const len = arr.length;
  const infVis = isInf(tr), stepsVis = isStepsStop(tr);
  const hid = S7_HID.map((x) => runLn(code, 0, hidLet(name, x)));
  const wantOf = (a) => a.map((x, k) => (k + 1) + '. ' + shV(x));
  const errW = UI.err[l] || UI.err.ru;
  const runs = [{ r: { e, logs, inf: infVis, steps: stepsVis }, a: arr }].concat(hid.map((r, i) => ({ r, a: S7_HID[i] })));
  const okRun = (x) => !x.r.e && !x.r.inf && !x.r.steps && sameLines(x.r.logs, wantOf(x.a));
  const tbl = runs.map((x, i) => ({ n: x.a.length, v: nEl(x.a.length, l), want: x.a.length ? wantOf(x.a).join(' · ') : '—', ok: okRun(x) && (i > 0 || len >= 3), got: x.r.e ? errW : x.r.inf || x.r.steps ? GOT_INF : x.r.logs.join(' · ') || '—' }));
  const rows = tbl.slice().sort((a, b) => a.n - b.n);
  const R0 = { code, tr, flags, rows };
  const visOk = okRun(runs[0]) && len >= 3;
  const hidOk = runs.slice(1).map(okRun);
  const noErr = runs.every((x) => !x.r.e && !x.r.inf && !x.r.steps);
  const linesOk = (x) => !x.r.e && !x.r.inf && !x.r.steps && x.r.logs.length === x.a.length;
  const itemOk = (x) => linesOk(x) && x.r.logs.every((s, k) => s === wantOf(x.a)[k]);
  flags.a = len >= 3 && !(isSyn(e) && e.line === 1) && !(isRef(e) && e.line === 1);
  flags.b = runs.every(linesOk);
  flags.c = runs.every(itemOk);
  flags.d = noErr && !(logs.some((x) => /undefined/.test(x)) && !arr.some((x) => String(x) === 'undefined'));
  if (visOk && hidOk.every(Boolean)) {
    if (!/length/.test(v2)) return Object.assign(R0, { m: M.noLen });
    flags.ok = true;
    return Object.assign(R0, { m: null, count: len });
  }
  const bad = (m, tb) => (tb ? Object.assign(R0, { m }) : { m, code, tr, flags });
  if (isSyn(e) && e.line === 1) {
    if (/\w'\w/.test(v1) && /(^|[\[,]\s*)'/.test(v1)) return bad(M.apos);
    const v1n = v1.replace(/[“”„]/g, '"');
    const dq = (v1n.match(/"/g) || []).length, sq = (v1n.match(/'/g) || []).length;
    if (dq % 2 === 1 || (dq === 0 && sq % 2 === 1)) return bad(M.noEndQuote);
    return bad(/Unexpected (string|identifier|number)/.test(e.text) ? M.comma : M.syntax1);
  }
  if (isSyn(e)) return bad(M.syntax);
  if (isRef(e) && e.line === 1) return bad(M.noQuote);
  if (len < 3) return bad(M.few);
  if (isRef(e) && (e.line === 2 || e.line === 3)) {
    const v = e.line === 2 ? v2 : v3;
    const n = refName(e);
    if (e.line === 2 && callName(v2, e)) return bad(M.noFn);
    if (e.line === 3 && n && new RegExp('\\[[^\\]]*\\b' + reEsc(n) + '\\b').test(v3)) return bad(M.idxWord3);
    if (e.line === 3 && callName(v3, e)) return bad(M.other);
    return bad(M.arrName);
  }
  if (e || stepsVis || hid.some((x) => x.e || x.steps)) return bad(M.other);
  const w2 = undefProp(v2, l, name);
  if (w2) return bad(likeLength(w2) ? M.typo2 : M.noProp2);
  if (infVis || hid.some((x) => x.inf)) return bad(M.forever);
  if (!logs.length) return bad(M.never);
  if (!runs.every(linesOk)) {
    if (/\d/.test(U2) && !/length/.test(U2)) return bad(M.byHand, true);
    if (runs.every((x) => x.r.logs.length === x.a.length + 1 && /undefined$/.test(x.r.logs[x.a.length]))) return bad(M.lte, true);
    if (runs.every((x) => x.r.logs.length === x.a.length - 1)) return bad(M.short1, true);
    return bad(M.count, true);
  }
  if (!runs.every(itemOk)) {
    const all = (fn) => runs.every((x) => x.r.logs.every((s, k) => s === fn(x.a, k)));
    const strip = (s) => String(s).replace(/[\s.]/g, '');
    if (all((a, k) => k + '. ' + shV(a[k]))) return bad(M.fromZero);
    if (all((a, k) => k + '1. ' + shV(a[k]))) return bad(M.glue);
    if (all((a, k) => (k + 1) + '. ' + shV(a[k + 1]))) return bad(M.shift);
    if (all((a, k) => (k + 1) + '. ' + k)) return bad(M.idxOnly);
    if (all((a, k) => shV(a[k]))) return bad(M.noNum);
    if (runs.every((x) => x.r.logs.every((s, k) => strip(s) === strip(wantOf(x.a)[k])))) return bad(M.format);
    if (logs.some((x) => /undefined/.test(x)) && /\[/.test(v3) && !arr.some((x) => String(x) === 'undefined')) return bad(M.und);
    if (itemOk(runs[0]) && !hidOk.every(Boolean)) return bad(M.hidden, true);
    return bad(M.other);
  }
  return bad(M.other);
}
function S7({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s7;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j11bProg') : null;
  const ty1 = useTagTyping({ max: 80 });
  const ty2 = useTagTyping({ max: 40 });
  const ty3 = useTagTyping({ max: 60 });
  const tys = [null, ty1, ty2, ty3];
  const [act, setAct] = useState(1);
  const [kind, setKind] = useState(pr0 ? pr0.kind : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const prog0 = pr0 ? s7Code(S7_NAMES[pr0.kind], pr0.v1, pr0.v2, pr0.v3) : null;
  const [shown, setShown] = useState(prog0);
  const [tr, setTr] = useState(prog0 ? jtr(prog0) : null);
  const [runN, setRunN] = useState(0);
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [rows, setRows] = useState(null);
  const third = useRef(false);
  const hiddenFail = useRef(false), infHit = useRef(false);
  const A = useRun(tr, runN, 380);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const led3 = useIdleLed(canTap && !ok && !!ty1.val && !!ty2.val && !ty3.val, 0);
  const leds = [null, led1, led2, led3];
  const name = S7_NAMES[kind];
  const pickKind = (i) => {
    if (ok || !canTap || i === kind) return;
    sfx('tap', true);
    const was = new RegExp('(^|[^\\w$.])' + S7_NAMES[kind] + '(?![\\w$])', 'g');
    [ty2, ty3].forEach((t) => { if (t.val) t.setVal(t.val.replace(was, '$1' + S7_NAMES[i])); });
    setKind(i); setShown(null); setTr(null); T.setMsg(null); setFlags(null); setRows(null);
  };
  const run = () => {
    if (!canTap || ok) return;
    const v1 = stripSemi(ty1.val), v2 = stripSemi(ty2.val), v3 = stripSemi(ty3.val);
    const res = s7Check(name, v1, v2, v3, lang);
    setFlags(res.flags || null);
    setRows(res.rows && res.m && res.rows.some((x) => !x.ok) ? res.rows : null);
    if (res.code) { setShown(res.code); setTr(res.tr ? viewTr(res.tr) : jtr(res.code)); setRunN((x) => x + 1); }
    if (res.m) {
      if (res.rows && res.rows.some((x) => !x.ok)) hiddenFail.current = true;
      if (res.m === c.msgs.forever) infHit.current = true;
      missN(T, res.m, sayNow); return;
    }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true);
    store.set('j11bProg', { kind: kind, v1: v1, v2: v2, v3: v3, count: res.count });
    put({ done: true });
    log(T.logRec('s7', 'own-loop-arr', Object.assign({ correct: !third.current, card: kind, count: res.count, hiddenFail: hiddenFail.current, infHit: infHit.current, code: s7Code(name, v1, v2, v3).join('\n') }, helpOf(hm, third.current, misses))));
    sayNow(c.ok, 'cheer');
  };
  const code = shown || s7Code(name, '¤1', '¤2', '¤3');
  const ph = [null, c.ph1, c.ph2, c.ph3];
  const gapF = (j) => (
    <span key={'g' + j} className={'kz-gap c1-slot j1-wide' + (leds[j] ? ' kz-gap-led' : '')}>
      <InlineInput value={tys[j].val} onChange={(x) => { tys[j].setVal(x); T.setMsg(null); }} inputRef={tys[j].inputRef} onEnter={run}
        placeholder={ph[j]} label={ph[j]} max={j === 1 ? 80 : j === 2 ? 40 : 60} onFocus={() => setAct(j)} />
    </span>
  );
  const semi = (key) => <span key={key} className="j1-punc">;</span>;
  const all = loopLines(code, tr ? A : null, lang).map((x, i) => {
    if (ok) return x;
    const o = { d: 0, cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) };
    if (i === 0) return codeLine('l0', kp(jsParts('let ' + name + ' ='), 'a').concat([' ', gapF(1), semi('s0')]), o);
    if (i === 1) return codeLine('l1', kp(jsParts('for (let i = 0;'), 'f').concat([' ', gapF(2), semi('s1'), ' '], kp(jsParts('i++) {'), 'e')), o);
    if (i === 2) return codeLine('l2', kp(jsParts('console.log('), 'c').concat([gapF(3)], kp(jsParts(');'), 'z')), Object.assign({}, o, { d: 1 }));
    return x;
  });
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-own j9 j9m j9-own j11 j11-own' + (tr ? '' : ' is-norun')}>
          <div className="kz-col">
            <div className="j7-evs" translate="no">
              {S7_NAMES.map((x, i) => (
                <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickKind(i)} className={'j7-ev' + (kind === i ? ' is-on' : '')}>{pick(c.cards[i])}</button>
              ))}
            </div>
            <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
            <LoopCode key={'k' + kind} A={tr ? A : null} code={code} lang={lang} lines={all} cls="kz-code-sm j1-js j1-num" />
            {rows && !ok ? <RunTable rows={rows} col={UI.runList} cls="j9-tbl2" /> : null}
            {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example)} /> : null}
          </div>
          <div className="kz-col"><J11Side A={tr ? A : null} mem={[]} code={code} tr={tr} /></div>
        </div>
        {!ok ? <KeyRow keys={['[', ']', '(', ')', '"', '+', '<', '.']} ty={tys[act]} canTap={canTap} onCheck={run} ready={ty1.val.trim().length >= 3 && !!ty2.val.trim() && !!ty3.val.trim()} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E2 · ACHIEVEMENT: список ученика по шагам, потом сам вырастает на один элемент (код тот же); плашки; следующий урок ──────
const E2_ROLES = { loop: '#7C3AED', item: '#FA4F28', edge: '#B45309', sum: '#0FA38E' };
function j11bProg(store, lang) {
  const pr = store.get('j11bProg');
  if (pr) { const nm = S7_NAMES[pr.kind]; return { prog: s7Code(nm, pr.v1, pr.v2, pr.v3), v1: pr.v1, v2: pr.v2, v3: pr.v3, name: nm, mine: true }; }
  const nm = 'menu';
  const v1 = arrLit(lang, ['sword', 'shield', 'map']);
  const v2 = 'i < menu.length', v3 = '(i + 1) + ". " + menu[i]';
  return { prog: s7Code(nm, v1, v2, v3), v1: v1, v2: v2, v3: v3, name: nm, mine: false };
}
function E2({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e2;
  const store = useStore();
  const base = j11bProg(store, lang);
  // ownKodi — вариант строки own для запасной программы: в озвучку идёт либо одна, либо другая
  const kodiText = (c.say.find((x) => x.k === 'ownKodi') || {}).text;
  const say0 = c.say.filter((x) => x.k !== 'ownKodi').map((x) => (x.k === 'own' && !base.mine ? { k: x.k, text: kodiText } : x));
  const [speaker, , spoken] = useVoice(say0.map((x, i) => ({ text: x.text, pose: i === say0.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (say0.find((x) => x.text === speaker.text) || {}).k || null;
  // grow: когда звучит own, в конец первой строки сама печатается ещё один элемент, программа запускается заново
  const word = (() => { const a = O('apple', lang); return base.v1.indexOf('"' + a + '"') >= 0 || base.v1.indexOf("'" + a + "'") >= 0 ? O('potion', lang) : a; })();
  const grown = base.v1.replace(/[\s,]*\]\s*$/, '') + ', "' + word + '"]';
  const [gs, setGs] = useState(0); // 0 — прежняя, 1 — печатается, 2 — выросла и запущена заново
  const [typed, setTyped] = useState(0);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  useEffect(() => {
    if (curK !== 'own' || gs !== 0) return;
    setGs(1);
    const add = ', "' + word + '"]';
    const stepMs = reduceMotion() ? 5 : 70;
    for (let i = 1; i <= add.length; i += 1) tms.current.push(setTimeout(() => setTyped(i), stepMs * i));
    tms.current.push(setTimeout(() => setGs(2), stepMs * add.length + 500));
  }, [curK]); // eslint-disable-line react-hooks/exhaustive-deps
  const addTxt = ', "' + word + '"]';
  const prog = gs === 2 ? s7Code(base.name, grown, base.v2, base.v3) : base.prog;
  const tr = useMemo(() => jtr(prog), [prog.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useRun(tr, gs, 520);
  let lines;
  if (gs === 1) {
    const head = 'let ' + base.name + ' = ' + base.v1.replace(/[\s,]*\]\s*$/, '') + addTxt.slice(0, typed);
    lines = loopLines(prog, null, lang).map((x, i) => (i === 0 ? codeLine('l0', jsParts(head).concat([<span key="car" className="j2-caret" aria-hidden="true" />]), { d: 0, cls: 'is-hl j1-line j7-typing' }) : x));
  } else {
    lines = loopLines(prog, A, lang, (i) => ({ cls: gs === 2 && i === 0 ? ' is-new j7-newl' : '' }));
  }
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j11">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' ? ' is-on' : '')}><LoopCode A={gs === 1 ? null : A} code={prog} lang={lang} lines={lines} cls="kz-code-sm j1-js j1-num" /></div>
            <J11Side A={gs === 1 ? null : A} mem={gs === 1 ? memAfter(base.prog.slice(0, 1)) : []} code={prog} tr={tr} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E2_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'edge') ? ' is-on' : '')} style={{ '--jc': E2_ROLES[k] }}>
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
  { id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's1', code: 'SHOW', Comp: ({ p }) => <LoopShow p={p} id="s1" d={S1_D} /> },
  { id: 's2', code: 'PREDICT', Comp: S2 },
  { id: 's3', code: 'LEVEL-1', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: ({ p }) => <LoopShow p={p} id="s4" d={S4_D} /> },
  { id: 's5', code: 'LEVEL-2', Comp: S5 },
  { id: 's6', code: 'CHECK', Comp: S6 },
  { id: 's7', code: 'TRANSFER', Comp: S7 },
  { id: 'e2', code: 'ACHIEVEMENT', Comp: E2 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
const lessonArtifact = (store) => { const pr = store.get('j11bProg'); return pr ? { type: 'js-array-loop', code: s7Code(S7_NAMES[pr.kind], pr.v1, pr.v2, pr.v3).join('\n') } : null; };

// 15.12.2026: платформа не принимает в уроке построение функции из строки и вычисление строки — номер ячейки («3 - 1», «(4 - 1) * 2»)
// считается без них: только числа, пробелы, + - * и скобки; запись, которую JavaScript не принял бы, — ошибка.
function calcJ11b(s) {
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
