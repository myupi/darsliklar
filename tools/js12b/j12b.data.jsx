// =============================================================================
// ДАННЫЕ И ЭКРАНЫ УРОКА 22 «Массив объектов» (решение docs/resheniya-js/urok-22/01 → 02 → 03; 03 главнее).
// Движок — tools/jsengine: массив, в ячейках которого объекты, рисуется столбиком, ячейка — строкой «индекс │ пары» (`je-ocell`);
// читаемая ячейка горит, в ней горит читаемая пара (reads: { name, i, k }), изменённая пара мигает (cells: 'индекс.ключ'); «Hisob» цепочки
// team[i].coins → team[0].coins → 50. Основа экранов — Уроки 20 и 21 (tools/js11b, tools/js12): показ фазами, Predict с мини-консолями и
// близнецами, «впиши» с таблицами прогонов, сборка по кусочкам, «найди и почини», своё задание с чек-листом; «верно или нет» — свой экран.
// Во всех полях сначала проверяется успех (все прогоны, в том числе скрытые), потом причины строго по порядку решения 03, п. 3.
// Слово, имя и число ученика в озвучку не идут. Тексты — C, OUT, UI (j12b.src.jsx, texts).
// =============================================================================
Object.assign(JE_UI, JEX, { objType: UI.objType, arrType: UI.arrType, len: UI.lenLabel });

// ── Общее ──────────────────────────────────────────────────────────────────────
const cLog = (expr) => 'console.log(' + expr + ');';
const O = (k, l) => jssOutL(k, l);
const IT = (k) => (l) => O(k, l);
const lit = (s) => L3(s, s, s);
// красная ошибка: остановка слишком долгого цикла — не ошибка (у неё inf), её ловит isInf
const errOf = (tr) => tr.items.find((x) => x.type === 'err' && !x.inf) || null;
const isRef = (e) => !!e && /ReferenceError/.test(e.text);
const isSyn = (e) => !!e && /SyntaxError/.test(e.text);
const isTyp = (e) => !!e && /TypeError/.test(e.text);
const isUndRead = (e) => isTyp(e) && /Cannot read properties of undefined/.test(e.text);
const notDef = (e) => isRef(e) && / is not defined/.test(e.text);
const refName = (e) => { const m = e && /ReferenceError: ([\w$]+) is not defined/.exec(e.text); return m ? m[1] : null; };
const reEsc = (x) => x.replace(/[$]/g, '\\$');
const stripSemi = (x) => JS_Q(x).trim().replace(/;\s*$/, '').trim();
const unQ = (v) => v.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, '""');
const maskQ = (v) => v.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, (s) => ' '.repeat(s.length));
// поле без пробелов: «ровно X» в решении 03 сравнивается без учёта пробелов (п. 2.3)
const nsp = (v) => String(v).replace(/\s+/g, '');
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
// слово отличается от эталона только регистром или не больше чем на 2 буквы
const likeWord = (w, ref) => w !== ref && (w.toLowerCase() === ref.toLowerCase() || lev(w.toLowerCase(), ref.toLowerCase()) <= 2);
const likeLength = (w) => likeWord(w, 'length');
const SINGLE_EQ = /(^|[^=!<>])=(?![=<>])/;
const quoted = (v) => /^\s*(["'`])[^"'`]*\1\s*$/.test(v) && !/\$\{/.test(v);
const hasKey = (o, k) => !!o && typeof o === 'object' && Object.prototype.hasOwnProperty.call(o, k);
const isObj = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
const shV = (x) => (x === undefined ? 'undefined' : String(x));
// Незакрытая кавычка: нечётное число одинаковых кавычек вне закрытых пар
function openQuote(v) {
  const t = v.replace(/[“”„]/g, '"').replace(/[‘’]/g, "'");
  const rest = t.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, '');
  return /["'`]/.test(rest);
}
// Русские буквы вне кавычек; текст после незакрытой кавычки — тоже «в кавычках» (иначе текст причины был бы неправдой)
const cyrIn = (s) => hasCyr(openQuote(s) ? String(s).replace(/(["'`])[^"'`]*$/, '') : s);
// Слово n без «.» перед ним (пробелы не считаются) и вне кавычек: age, pets age — да; pets[i].age — нет.
function bareName(v, n) {
  const t = unQ(v);
  const re = new RegExp('(^|[^\\w$])' + reEsc(n) + '(?![\\w$])', 'g');
  let m;
  while ((m = re.exec(t))) {
    let j = m.index + m[1].length - 1;
    while (j >= 0 && /\s/.test(t[j])) j -= 1;
    if (j < 0 || t[j] !== '.') return true;
  }
  return false;
}
// length без «.» перед ним (пробелы не считаются)
const bareLength = (v) => bareName(v, 'length');
const callName = (v, e) => { const n = refName(e); return !!n && new RegExp('(^|[^\\w$.])' + reEsc(n) + '\\s*\\(').test(unQ(v)); };
// Две пары «имя: значение» стоят подряд только через пробел (нет запятой)
const missingComma = (v) => /(""|[\w$.)\]}])\s+(""|[A-Za-z_$][\w$]*)\s*:/.test(unQ(v).replace(/^\s*\{/, ''));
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
const GOT_INF = '∞';
const gotOf = (r, l) => (r.e ? UI.err[l] : r.inf || r.steps ? GOT_INF : r.logs.length ? r.logs.join(' · ') : '—');

// ── Массивы объектов в коде (вещи и герои — из OUT языка урока) ─────────────────────────────────────────
const objLit = (o) => '{ ' + Object.keys(o).map((k) => k + ': ' + (typeof o[k] === 'string' ? '"' + o[k] + '"' : o[k])).join(', ') + ' }';
const arrLines = (name, objs) => ['let ' + name + ' = ['].concat(objs.map((o, j) => '  ' + objLit(o) + (j < objs.length - 1 ? ',' : '')), ['];']);
const BAG = (l) => [{ name: O('sword', l), power: 7 }, { name: O('shield', l), power: 4 }];
const T2 = (l) => [{ name: O('kodi', l), coins: 50 }, { name: O('lola', l), coins: 30 }];
const T3 = (l) => T2(l).concat([{ name: O('timur', l), coins: 80 }]);
const bagL = (l) => arrLines('bag', BAG(l));
const teamL = (objs) => arrLines('team', objs);
const heroes = (list) => list.map((x) => ({ name: x[0], coins: x[1] }));
const namesOf = (objs) => objs.map((o) => o.name).join(', ');
const forLen = (a) => 'for (let i = 0; i < ' + a + '.length; i++) {';
const bodyL = (e) => '  ' + cLog(e);
// мини-консоль: объект так, как его печатает консоль ({name: 'Qilich', power: 7})
const objShow = (o) => (l) => '{' + Object.keys(o(l)).map((k) => k + ': ' + (typeof o(l)[k] === 'string' ? "'" + o(l)[k] + "'" : o(l)[k])).join(', ') + '}';
const bagObj = (j) => objShow((l) => BAG(l)[j]);

// ── Что читает шаг: ячейка массива по индексу (bag[1]), пара в ячейке (team[i].coins), подпись length, свойство объекта (sword.price) ──
// Левая часть присваивания (team[1].coins += 20, bag[1].power = 9) — не чтение: её показывает мигающая пара.
const FOR_HEAD = /^for\s*\((.*)\)\s*(\{?)\s*$/;
function idxOf(src, mem) {
  const arrOf = (n) => { const b = mem.find((x) => x.name === n && !x.fr && Array.isArray(x.val)); return b ? b.val : null; };
  const numOf = (n) => { const b = mem.find((x) => x.name === n && !x.fr && typeof x.val === 'number'); return b ? b.val : undefined; };
  const num = src.trim()
    .replace(/([A-Za-z_$][\w$]*)\s*\.\s*length/g, (s, n) => { const b = arrOf(n); return b ? String(b.length) : 'NaN'; })
    .replace(/[A-Za-z_$][\w$]*/g, (w) => (numOf(w) !== undefined ? String(numOf(w)) : 'NaN'));
  if (!/^[\d\s+\-*()]+$/.test(num)) return null;
  let v;
  try { v = calcJ12b(num); } catch (e) { return null; }
  return typeof v === 'number' && isFinite(v) && v >= 0 && v === Math.floor(v) ? v : null;
}
// Чтения строки text при «Памяти» mem: [{ name, i, k?, sp: [[a, b], …] }] — sp — что горит в строке кода.
function readSpans(text, mem) {
  const mask = maskQ(text);
  const box = (n) => (mem || []).find((x) => x.name === n && !x.fr);
  const lhsAt = (start, end) => /^\s*$/.test(mask.slice(0, start)) && /^\s*(=(?!=)|[-+*\/]=|\+\+|--)/.test(mask.slice(end));
  const out = [];
  let m;
  const rc = /([A-Za-z_$][\w$]*)\s*\[([^\[\]]+)\](?:\s*\.\s*([A-Za-z_$][\w$]*))?/g;
  while ((m = rc.exec(mask))) {
    if (m.index > 0 && /[\w$.]/.test(mask[m.index - 1])) continue;
    const b = box(m[1]);
    if (!b || !Array.isArray(b.val)) continue;
    if (lhsAt(m.index, m.index + m[0].length)) continue;
    const idx = idxOf(m[2], mem);
    if (idx == null) continue;
    const ia = mask.indexOf('[', m.index + m[1].length) + 1;
    const sp = [[ia, ia + m[2].length]];
    const el = b.val[idx];
    const callAfter = /^\s*\(/.test(mask.slice(m.index + m[0].length));
    if (m[3] && !callAfter && idx < b.val.length && isObj(el) && hasKey(el, m[3])) {
      const ka = m.index + m[0].length - m[3].length;
      sp.push([ka, ka + m[3].length]);
      out.push({ name: m[1], i: idx, k: m[3], sp });
    } else out.push({ name: m[1], i: idx, sp });
  }
  const rl = /([A-Za-z_$][\w$]*)\s*\.\s*(length)(?![\w$]|\s*\()/g;
  while ((m = rl.exec(mask))) {
    if (m.index > 0 && /[\w$.\]]/.test(mask[m.index - 1])) continue;
    const b = box(m[1]);
    if (b && Array.isArray(b.val)) { const a = m.index + m[0].length - 6; out.push({ name: m[1], i: 'len', sp: [[a, a + 6]] }); }
  }
  const ro = /([A-Za-z_$][\w$]*)\s*\.\s*([A-Za-z_$][\w$]*)/g;
  while ((m = ro.exec(mask))) {
    if (m.index > 0 && /[\w$.\]]/.test(mask[m.index - 1])) continue;
    const b = box(m[1]);
    if (!b || !isObj(b.val) || !hasKey(b.val, m[2])) continue;
    if (/^\s*\(/.test(mask.slice(m.index + m[0].length)) || lhsAt(m.index, m.index + m[0].length)) continue;
    const a = m.index + m[0].length - m[2].length;
    out.push({ name: m[1], i: m[2], sp: [[a, a + m[2].length]] });
  }
  return out;
}
function stepText(code, st) {
  let text = String(code[st.line - 1] || '').trim();
  if (st.loop) {
    const hm = FOR_HEAD.exec(text);
    const segs = hm ? hm[1].split(';') : [];
    if (segs.length === 3) text = segs[{ init: 0, test: 1, upd: 2 }[st.loop]] || '';
  }
  return text;
}
function readsAt(code, tr, k) {
  const st = tr && tr.steps && tr.steps[k - 1];
  if (!st) return [];
  return readSpans(stepText(code, st), st.mem || []).map((x) => (x.k != null ? { name: x.name, i: x.i, k: x.k } : { name: x.name, i: x.i }));
}
// Строка кода: читаемый индекс, пара и length горят (j9-rd) — как ячейка и пара в «Памяти».
function rdParts(text, mem) {
  const spans = [];
  readSpans(text, mem).forEach((x) => x.sp.forEach((s) => spans.push(s)));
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

// ── Сжатая трасса для показа (цикл, который не кончается, — первые круги и остановка; как в Уроке 20) ──────────────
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

// ── Строки кода: заголовок for с частями и меткой круга (Урок 19–20); читаемое в строке горит ────────────────────
function forParts(tt, A, n) {
  const m = FOR_HEAD.exec(tt);
  if (!m) return null;
  const segs = m[1].split(';');
  if (segs.length !== 3) return null;
  const on = A && A.step && A.step.line === n && A.step.loop ? { init: 0, test: 1, upd: 2 }[A.step.loop] : -1;
  let out = kp(jsParts('for ('), 'f');
  segs.forEach((s, j) => {
    const inner = on === j ? rdParts(s.trim(), A.mem) : jsParts(s.trim());
    out.push(<span key={'p' + j} className={'j11-pt' + (on === j ? ' is-on' : '')}>{React.Children.toArray(spaced1(kp(inner, 'q' + j)))}</span>);
    if (j < 2) out.push(<span key={'sc' + j} className="j1-punc">;</span>, ' ');
  });
  out = out.concat(kp(jsParts(')' + (m[2] ? ' {' : '')), 'e'));
  return out;
}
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
function loopLines(code, A, extra) {
  return code.map((t, i) => {
    const n = i + 1;
    const ex = extra ? extra(i) : {};
    const o = Object.assign({}, ex, { cls: (A ? execCls(A, n) : '') + (ex.cls || '') });
    delete o.parts;
    const tt = String(t).trim();
    const parts = ex.parts || forParts(tt, A, n) || (A && A.cur === n && A.k ? rdParts(tt, A.mem) : jsParts(tt));
    return codeLine('l' + i, parts, Object.assign({ d: indOf(t), cls: 'j1-line' }, o));
  });
}
const Hisob = ({ code, tr, A }) => {
  const s = A && A.k && tr && !A.errLine ? lastCalc(code, tr, A.k) : [];
  return s.length ? <JsCalc steps={s} cls="j9-calc" noTruthy /> : null;
};
// Правая колонка: «Память» (ячейки-объекты столбиком; читаемая ячейка и пара горят) и консоль; rd — свои чтения, lit — рамка коробки.
function Side({ A, mem, items, code, tr, rd, lit }) {
  const pick = usePick();
  const reads = rd || (A && code && tr && A.k ? readsAt(code, tr, A.k) : null);
  const m = A && A.mem && A.mem.length ? A.mem : (mem || []);
  const raw = A ? A.shown : items || [];
  const list = raw.map((x) => (x.type === 'more' ? { type: 'more', text: pick(jeFill(JE_UI.more, { n: x.n })) } : x.inf ? { type: 'stop', text: pick(JE_UI.loopStop) } : x));
  return (
    <div className="j2-side">
      <JsMem mem={m} reads={reads} lit={lit} />
      <div className="j1-concard"><JsConsole items={list} empty={UI.conEmpty} /></div>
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

// ── H2 · HOOK «Сумка из объектов»: любой ответ засчитан; первая фраза сразу, потом запуск, потом Коди ошибается ───────────
const H2_CODE = byLang((l) => bagL(l).concat([forLen('bag'), bodyL('bag[i]'), '}']));
const H2_OPTS = [[IT('sword'), IT('shield')], [bagObj(0), bagObj(1)], ['0', '1'], ['redErr']];
const H2_RIGHT = 1;
function H2({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.h2;
  const log = useLog();
  const [rec, put] = useRec('h2');
  const solved = !!(rec && rec.done);
  const [ch, setCh] = useState(solved ? rec.i : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'wonder' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const code = pick(H2_CODE);
  const tr = useMemo(() => (ch != null ? jsTrace(code) : null), [ch, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useRun(tr, 0, 560);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const tap = (i) => {
    if (!canTap || ch != null) return;
    const t = jsTrace(code);
    sfx(i === H2_RIGHT ? 'ok' : 'pop', true); setCh(i);
    log({ screenId: 'h2', type: 'hook-guess', correct: i === H2_RIGHT, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i });
    // первая фраза — сразу (до запуска она правдива), потом запуск, после него Коди ошибается
    sayNow(i === H2_RIGHT ? c.right : c.wrong, i === H2_RIGHT ? 'smile' : 'wonder');
    tm.current = setTimeout(() => { put({ done: true, i: i }); sayNow(c.say[1], 'wonder'); }, loopMs(t, 560) + 400);
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} />
        <div className={'kz-scene j1-scene j1-pair j1-predict j7-pred j9 j9-pred j11 j12b j12b-h2' + (ch != null ? ' j9m' : '')}>
          <div className="kz-col">
            <LoopCode A={ch != null ? A : null} code={code} lang={lang} lines={loopLines(code, ch != null ? A : null)} cls="kz-code-sm j1-js j1-num" />
            {ch != null && tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            <div className={'j1-opts j7-opts j11-opts j12b-opts' + (ch != null ? ' is-answered' : '')}>
              {H2_OPTS.map((o, i) => (
                <button key={i} type="button" data-v={'o' + i} disabled={!canTap || ch != null} onClick={() => tap(i)}
                  className={'j1-opt j7-opt kz-a-drop' + (ch != null && i === H2_RIGHT ? ' is-ok' : '') + (ch === i && i !== H2_RIGHT ? ' is-bad' : '')} translate="no">
                  <MiniCon o={o} lang={lang} />
                </button>
              ))}
            </div>
          </div>
          <div className="kz-col"><Side A={ch != null ? A : null} mem={[]} code={code} tr={tr} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S1, S4 · SHOW: показ фазами (код, остановки с репликами, читаемая ячейка и пара, метка круга, «Hisob») ─────────────
// phases[i]: { code, stops: [{ at: шаг | 'end' | lap: круг, say: ['s0', …], poses }], newAt, ms }.
const keyText = (c, key) => c.steps[Number(key.slice(1))];
const bodyLn = (code) => code.findIndex((l) => /^\s*for\s*\(/.test(l)) + 2;
function stopAt(code, tr, st) {
  if (st.at != null) return st.at === 'end' ? tr.n : st.at;
  const body = bodyLn(code);
  let n = 0;
  for (let j = 0; j < tr.steps.length; j += 1) if (tr.steps[j].line === body && !tr.steps[j].loop) { n += 1; if (n === st.lap) return j + 1; }
  return tr.n;
}
// шаг, на котором выполнилась строка ln (номер с единицы)
const stepOfLine = (tr, ln) => { const j = tr.steps.findIndex((s) => s.line === ln); return j >= 0 ? j + 1 : tr.n; };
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
      const at = st.line != null ? stepOfLine(tr, st.line) : stopAt(codes[i], tr, st);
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
  const lines = loopLines(code, k === 0 ? null : A, (i) => ({ cls: (k === 0 ? ' j2-dim' : '') + (newSet.indexOf(i) >= 0 ? ' is-new j7-newl' : '') }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className={'kz-scene j1-scene j1-pair j9 j9m j9-show j11 j12b j12b-show j12b-' + id}>
          <div className="kz-col">
            {phases.length > 1 ? <span className="j5-runs">{phases.map((x, i) => <i key={i} className={i < ph ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(UI.runN)} {i + 1}</i>)}</span> : null}
            <LoopCode key={ph} A={k === 0 ? null : A} code={code} lang={lang} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {k ? <Hisob code={code} tr={trs[ph]} A={A} /> : null}
          </div>
          <div className="kz-col"><Side A={k === 0 ? null : A} mem={[]} code={code} tr={trs[ph]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}
// S1: три запуска без цикла (цикл — разгадка S2 R1). Остановки — после строки 4 (массив готов) и в конце.
const S1_D = { phases: [
  { code: byLang((l) => bagL(l).concat([cLog('bag[1]')])), ms: 0.8,
    stops: [{ line: 1, say: ['s0'], poses: ['explain'] }, { at: 'end', say: ['s1'], poses: ['point'] }] },
  { code: byLang((l) => bagL(l).concat([cLog('bag[1].name')])), newAt: 4, ms: 0.8,
    stops: [{ at: 'end', say: ['s2'], poses: ['point'] }] },
  { code: byLang((l) => bagL(l).concat([cLog('bag[0].name + ": " + bag[0].power')])), newAt: 4, ms: 0.8,
    stops: [{ at: 'end', say: ['s3'], poses: ['smile'] }] }
] };
// S4: свойство в ячейке меняется, push кладёт объект, цикл считает монеты всей команды.
const S4_D = { phases: [
  { code: byLang((l) => teamL(T2(l)).concat(['team[1].coins += 20;', 'team.push({ name: "' + O('timur', l) + '", coins: 80 });', cLog('team.length')])), ms: 0.8,
    stops: [{ line: 5, say: ['s0'], poses: ['explain'] }, { line: 6, say: ['s1'], poses: ['point'] }] },
  { code: byLang((l) => teamL(T3(l)).concat(['let total = 0;', forLen('team'), '  total += team[i].coins;', '}', cLog('"' + O('total', l) + '" + total')])), newAt: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], ms: 0.45,
    stops: [{ lap: 1, say: ['s2'], poses: ['point'] }, { at: 'end', say: ['s3'], poses: ['smile'] }] }
] };

// ── S2 · PREDICT «Что выведет консоль?»: мини-консоли; причины по индексу варианта; близнецы; R1 — разгадка (повтор запуска под речь) ──
const S2_ROUNDS = [
  { code: byLang((l) => bagL(l).concat([forLen('bag'), bodyL('bag[i].name'), '}'])), a: 1, keys: ['special', null, 'whole', 'text'],
    opts: [['redErr'], [IT('sword'), IT('shield')], [bagObj(0), bagObj(1)], ['name', 'name']],
    twin: { code: byLang((l) => teamL(T2(l)).concat([forLen('team'), bodyL('team[i].coins'), '}'])), a: 2, opts: [[IT('kodi'), IT('lola')], ['coins', 'coins'], ['50', '30'], ['redErr']] } },
  { code: byLang((l) => bagL(l).concat([cLog('bag[2].name')])), a: 2, keys: ['last', 'und', null, 'first'],
    opts: [[IT('shield')], ['undefined'], ['redErr'], [IT('sword')]],
    twin: { code: byLang((l) => teamL(T2(l)).concat([cLog('team[2].coins')])), a: 1, opts: [['undefined'], ['redErr'], ['30'], ['50']] } },
  { code: byLang((l) => bagL(l).concat([cLog('bag.name')])), a: 0, keys: [null, 'first3', 'all', 'err'],
    opts: [['undefined'], [IT('sword')], [(l) => O('sword', l) + ',' + O('shield', l)], ['redErr']],
    twin: { code: byLang((l) => teamL(T2(l)).concat([cLog('team.coins')])), a: 3, opts: [['50'], ['80'], ['redErr'], ['undefined']] } }
];
const S2_MS = 420;
const S2_RIDDLE_MS = 1000;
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
  const [replay, setReplay] = useState(0);
  const misses = useRef(0), taps = useRef(0), twins = useRef(0), twinMiss = useRef(0), missR = useRef({}), riddleAns = useRef(null);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  useEffect(() => { lad.clear(); setMsg(null); setReplay(0); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = RS[r];
  const code = pick(R.code);
  const tr = useMemo(() => jsTrace(code), [r, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useRun(ans != null ? tr : null, r + ':' + replay, replay ? S2_RIDDLE_MS : S2_MS);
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
    const riddle = R.ri === 0 && !R.isTwin;
    let speech = ok ? joinL(praiseAt(c.right, R.ri), m) : m;
    // R1: запуск → реакция → разгадка; на разгадке код идёт заново медленно — на каждом круге горят ячейка i и пара name
    if (riddle) speech = joinL(speech, c.riddle);
    if (!ok && !R.isTwin && !lastR) speech = joinL(speech, jssUi('twinNext'));
    const delay = loopMs(tr, S2_MS);
    clearTimeout(tmSay.current);
    tmSay.current = setTimeout(() => {
      if (riddle) setReplay((x) => x + 1);
      if (lastR) {
        put({ done: true });
        const soloN = RS.filter((x, k) => !x.isTwin && !missR.current[k]).length;
        log({ screenId: 's2', type: 'predict-arrobj', correct: twinMiss.current === 0, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3 && misses.current === 0 && soloN === base.length, helped: hm.current > 0 || misses.current > 0, rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: soloN, riddleAnswer: riddleAns.current });
        sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
        return;
      }
      sayNow(speech, ok ? 'smile' : 'think');
      setWaitNext(true);
    }, delay);
  };
  const lines = loopLines(code, ans != null ? A : null);
  const peek = ans == null && !solved && lad.lv >= 3;
  const mem0 = peek ? memAfter(code.slice(0, 4)) : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <div className={'kz-scene j1-scene j1-pair j1-predict j7-pred j9 j9-pred j11 j12b j12b-s2' + (ans != null ? ' j9m' : '')}>
          <div className="kz-col">
            <Dots RS={RS} r={r} done={ans != null} />
            <LoopCode key={r} A={ans != null ? A : null} code={code} lang={lang} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {ans != null && tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            <div className={'j1-opts j7-opts j11-opts j12b-opts' + (ans != null ? ' is-answered' : '')} key={'o' + r}>
              {R.opts.map((o, i) => (
                <button key={i} type="button" data-v={'o' + i} disabled={!canTap || solved || ans != null || waitNext}
                  className={'j1-opt j7-opt j11-opt kz-a-drop' + (ans != null && i === R.a ? ' is-ok' : '') + (bad === i || (ans === i && i !== R.a) ? ' is-bad' : '')} onClick={() => tap(i)} translate="no">
                  <MiniCon o={o} lang={lang} />
                </button>
              ))}
            </div>
          </div>
          <div className="kz-col"><Side A={ans != null ? A : null} mem={mem0} code={code} tr={tr} lit={peek ? 'bag' : null} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S3 · LEVEL-1 «Команда»: R1 — имя второго героя после текста, R2 — имя каждого героя в цикле; скрытые прогоны на других командах ──
const S3_HID1 = [heroes([['P', 10], ['Q', 20], ['R', 30]]), heroes([['S', 5], ['T', 7]])];
const S3_HID2 = [heroes([['P', 10], ['Q', 20]]), heroes([['S', 5], ['T', 7], ['U', 9], ['V', 11]])];
const S3_R1 = (l, objs) => teamL(objs || T3(l)).concat(['console.log("' + O('second', l) + '" + ¤);']);
const S3_R2 = (l, objs) => teamL(objs || T3(l)).concat([forLen('team'), '  console.log(¤ + ": " + team[i].coins);', '}']);
const s3M = (r) => Object.assign({}, C.s3.msgs, C.s3.rounds[r].msgs);
// прогоны поля v: видимая команда и скрытые; строки 1–5 заменены другой командой
function s3Runs(l, v, tpl, hid, wantOf) {
  const runs = [T3(l)].concat(hid).map((objs) => Object.assign({ objs }, runLn(tpl(l, objs).map((x) => x.replace('¤', () => v)), null)));
  const rows = runs.map((x) => ({ v: namesOf(x.objs), want: wantOf(x.objs).join(' · '), ok: !x.e && !x.inf && !x.steps && sameLines(x.logs, wantOf(x.objs)), got: gotOf(x, l) }));
  return { runs, rows, vis: runs[0] };
}
const HERO_KEYS = ['name', 'coins'];
function s3r1(v, l) {
  const M = s3M(0);
  if (!v) return { m: M.empty };
  const { runs, rows, vis } = s3Runs(l, v, S3_R1, S3_HID1, (objs) => [O('second', l) + objs[1].name]);
  const mk = (m, tbl) => (tbl ? { m, code: vis.code, rows } : { m, code: vis.code });
  if (rows.every((x) => x.ok)) return mk(null, true);
  if (cyrIn(v)) return { m: jssCm('s3').cyr, code: vis.code };
  const U = unQ(v), N = nsp(v);
  if (nameIn(v, 'console')) return mk(M.whole);
  if (N.toLowerCase().indexOf(nsp(O('second', l)).toLowerCase()) >= 0) return mk(M.dupText);
  if (quoted(v)) return mk(M.literal);
  if (/\.\s*name\s*\(/.test(U)) return mk(M.call);
  if (/(^|[^\w$.])team\s*\.\s*(?!length(?![\w$]))[A-Za-z_$]/.test(U)) return mk(M.noIdx);
  if (N === 'team') return mk(M.wholeArr);
  let mm = /^team\[(\d+)\]$/.exec(N);
  if (mm) return mk(+mm[1] < 3 ? M.wholeCell : M.noCell);
  mm = /^team\[(\d+)\]\.name$/.exec(N);
  if (mm && +mm[1] !== 1) { const n = +mm[1]; return mk(n === 0 ? M.zero : n === 2 ? M.fromOne : M.edge); }
  mm = /^team\[1\]\.([A-Za-z_$][\w$]*)$/.exec(N);
  if (mm && mm[1] !== 'name' && !vis.e) {
    if (HERO_KEYS.indexOf(mm[1]) >= 0) return mk(M.wrongKey);
    if (vis.logs[0] === O('second', l) + 'undefined') return mk(likeWord(mm[1], 'name') ? M.typoKey : M.noProp);
  }
  if (isSyn(vis.e)) return mk(M.syntax);
  if (isRef(vis.e) && callName(v, vis.e)) return mk(M.other);
  if (isRef(vis.e) && refName(vis.e) === 'i') return mk(M.noLoopI); // М3: в коде нет цикла — нет и коробки i
  if (isRef(vis.e)) return mk(M.name);
  if (isUndRead(vis.e)) return mk(M.edge);
  if (runs.some((x) => x.e || x.inf || x.steps)) return mk(M.other);
  if (rows[0].ok) return mk(M.hidden, true);
  return mk(M.other);
}
function s3r2(v, l) {
  const M = s3M(1);
  if (!v) return { m: M.empty };
  const { runs, rows, vis } = s3Runs(l, v, S3_R2, S3_HID2, (objs) => objs.map((o) => o.name + ': ' + o.coins));
  const mk = (m, tbl) => (tbl ? { m, code: vis.code, rows } : { m, code: vis.code });
  if (rows.every((x) => x.ok)) return mk(null, true);
  if (cyrIn(v)) return { m: jssCm('s3').cyr, code: vis.code };
  const U = unQ(v), N = nsp(v);
  if (nameIn(v, 'console') || nameIn(v, 'for') || nameIn(v, 'let')) return mk(M.whole3);
  if (quoted(v)) return mk(M.literal2);
  // М6: хвост строки уже в коде — «: » в кавычках или «.coins» в склейке
  if (/(["'`])[^"'`]*:[^"'`]*\1/.test(v) || (/\.\s*coins(?![\w$])/.test(U) && /\+/.test(U))) return mk(M.dupTail);
  if (/\.\s*name\s*\(/.test(U)) return mk(M.call);
  if (/(^|[^\w$.])team\s*\.\s*(?!length(?![\w$]))[A-Za-z_$]/.test(U)) return mk(M.noIdx);
  let mm = /^team\[(\d+)\]\.name$/.exec(N);
  if (mm && +mm[1] < 3) return mk(M.fixedIdx);
  if (N === 'team[i]') return mk(M.wholeCell);
  if (N === 'i') return mk(M.idxOnly);
  mm = /^team\[i\]\.([A-Za-z_$][\w$]*)$/.exec(N);
  if (mm && mm[1] !== 'name' && !vis.e) {
    if (HERO_KEYS.indexOf(mm[1]) >= 0) return mk(M.wrongKey2);
    if (vis.logs.length && vis.logs.every((s) => /^undefined: /.test(s))) return mk(likeWord(mm[1], 'name') ? M.typoKey : M.noProp);
  }
  if (N === 'team[i+1].name') return mk(M.shift);
  if (isSyn(vis.e)) return mk(M.syntax);
  if (isRef(vis.e) && callName(v, vis.e)) return mk(M.other);
  if (isRef(vis.e) && /^[A-Za-z_$]$/.test(refName(vis.e) || '') && refName(vis.e) !== 'i') return mk(M.counter); // М3: счётчик — i
  if (isRef(vis.e)) return mk(M.name);
  if (isUndRead(vis.e)) return mk(M.edge);
  if (runs.some((x) => x.e || x.inf || x.steps)) return mk(M.other);
  if (rows[0].ok) return mk(M.hidden, true);
  return mk(M.other);
}
const S3_CFG = { type: 'arrobj-read', rounds: [
  { base: (l) => S3_R1(l), at: 5, max: 40, ready: 4, keys: ['[', ']', '.', '"'], check: s3r1, done: (l) => { const r = s3r1('team[1].name', l); return { code: r.code, rows: r.rows }; } },
  { base: (l) => S3_R2(l), at: 6, max: 40, ready: 4, keys: ['[', ']', '.', '"'], check: s3r2, done: (l) => { const r = s3r2('team[i].name', l); return { code: r.code, rows: r.rows }; } }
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
  const ty = useTagTyping({ max: 40 });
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
  const rs = useRef({ tries: 0, misses: 0, hiddenFail: false, reasons: [] });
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
      rs.current = { tries: 0, misses: 0, hiddenFail: false, reasons: [] };
      sayNow(c.rounds[1].say, 'explain');
    }, reduceMotion() ? 100 : 700);
  }, [waitNext, spoken, A && A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const keyOf = (m) => { const M = s3M(r); const k = Object.keys(M).find((x) => M[x] === m); return k || 'cyr'; };
  const run = () => {
    if (!canTap || okR || waitNext) return;
    const v = stripSemi(ty.val);
    rs.current.tries += 1;
    const res = CR.check(v, lang);
    if (res.code) { setShown(res.code); setTr(jtr(res.code)); setRunN((x) => x + 1); }
    setRows(res.rows || null);
    if (res.m) {
      rs.current.misses += 1;
      rs.current.reasons.push(keyOf(res.m));
      if (res.rows && res.rows.some((x) => !x.ok)) rs.current.hiddenFail = true;
      missN(T, res.m, sayNow); return;
    }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0, hiddenFail: rs.current.hiddenFail, reasons: rs.current.reasons.slice() };
    if (r < last) { sfx('ok', true); sayNow(TR.right, 'smile'); setWaitNext(true); return; }
    sfx('win', true); put({ done: true });
    log(T.logRec(id, cfg.type, Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, hiddenFail: stat.current.some((x) => x && x.hiddenFail) }, helpOf(hm, third.current, stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0)))));
    sayNow(c.ok, 'cheer');
  };
  const baseL = CR.base(lang);
  const code = shown || baseL;
  const [tplA, tplB] = baseL[CR.at].split('¤');
  const gapNode = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, CR.max, led, false);
  const gapWrap = tplB && tplB.trim() ? <span key="gw" className="j10-gw">{gapNode}{React.Children.toArray(jsParts(tplB.trim()))}</span> : gapNode;
  const all = loopLines(code, tr ? A : null).map((x, i) => (
    i === CR.at && !okR ? gapLine('l' + i, tplA + '¤', gapWrap, { cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) }) : x));
  const mem0 = memAfter(baseL.slice(0, 5));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-gap j9 j9m j9-s3 j11 j11-s4 j12b j12b-s3 j12b-r' + r}>
          <div className="kz-col">
            <span className="j1-dots">{cfg.rounds.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            <div className="j5-rule">{pick(TR.goal)}</div>
            <LoopCode key={r} A={tr ? A : null} code={code} lang={lang} lines={all} cls="kz-code-sm j1-js j1-num" />
            {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            {rows ? <RunTable rows={rows} col={lit('team')} cls="j9-tbl2" /> : null}
            {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
          </div>
          <div className="kz-col"><Side A={tr ? A : null} mem={mem0} code={code} tr={tr} /></div>
        </div>
        {!okR ? <KeyRow keys={CR.keys} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= CR.ready} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}
const S3 = ({ p }) => <GapRounds p={p} id="s3" cfg={S3_CFG} />;

// ── S5 · LEVEL-2 «Кто купит меч?»: условие team[i].coins >= sword.price по кусочкам; причины по месту; скрытые прогоны по цене ──
const S5_TOK = [
  { id: 'tc', t: 'team[i].coins' }, { id: 'ge', t: '>=' }, { id: 'sp', t: 'sword.price' },
  { id: 'tm', t: 'team.coins' }, { id: 'ti', t: 'team[i]' }, { id: 'co', t: 'coins' }, { id: 'gt', t: '>' },
  { id: 'eq', t: '=' }, { id: 'fi', t: '50' }, { id: 'sw', t: 'sword' }
];
const S5_EXP = ['tc', 'ge', 'sp'];
const S5_N = 3;
const s5Fits = (k0, id) => S5_EXP[k0] === id;
function s5Miss(k0, id) {
  const M = C.s5.msgs;
  if (k0 === 0) return id === 'tm' ? M.noIdx : id === 'ti' ? M.wholeCell : id === 'co' ? M.noObj : id === 'sp' || id === 'sw' ? M.swap : M.p1;
  if (k0 === 1) return id === 'gt' ? M.gtOnly : id === 'eq' ? M.assign : M.p2;
  return id === 'fi' ? M.handNum : id === 'sw' ? M.wholeObj3 : M.p3;
}
const S5_IF = 6; // строка if (индекс)
const s5Code = (l, cond, price) => teamL(T3(l)).concat([
  'let sword = { name: "' + O('sword', l) + '", price: ' + price + ' };', forLen('team'), '  if (' + cond + ') {', '    ' + cLog('team[i].name'), '  }', '}'
]);
const S5_PRICES = [50, 25, 60];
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
  const condOf = (ids) => ids.map(tokText).join(' ');
  const fullCode = (ids, price) => s5Code(lang, condOf(ids), price == null ? 50 : price);
  const [tr, setTr] = useState(solved ? jtr(fullCode(S5_EXP)) : null);
  const [rows, setRows] = useState(null);
  const [runN, setRunN] = useState(0);
  const A = useRun(tr, runN, 380);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const hidRows = (ids) => S5_PRICES.map((pr) => {
    const rr = runLn(fullCode(ids, pr), null);
    const want = T3(lang).filter((o) => o.coins >= pr).map((o) => o.name);
    return { v: String(pr), want: want.join(' · '), ok: !rr.e && !rr.inf && sameLines(rr.logs, want), got: gotOf(rr, lang) };
  });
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
        log(T.logRec('s5', 'build-arrobj', Object.assign({ correct: !litUsed.current && !third.current, firstTry: misses === 0, depth: hm.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current }, helpOf(hm, third.current || litUsed.current, misses))));
        sfx('win', true); sayNow(c.ok, 'cheer'); setFin(true);
      }, loopMs(t1, 380) + 300);
    }
  };
  const done = k >= S5_N;
  let lines;
  if (done) {
    lines = loopLines(fullCode(placed), A);
  } else {
    const head = condOf(placed);
    const parts = kp(jsParts('if ('), 'i').concat(placed.length ? kp(jsParts(head), 'h') : [], [placed.length ? ' ' : null, <span key="sl" className="j7-slot j9-tokslot is-now" aria-hidden="true" />], kp(jsParts(') {'), 'e')).filter((x) => x != null);
    lines = loopLines(s5Code(lang, '', 50), null, () => ({ cls: ' j2-dim' }));
    lines[S5_IF] = codeLine('l' + S5_IF, parts, { d: 1, cls: 'is-hl j1-line' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-build j9 j9m j9-s6 j11 j11-s6 j12b j12b-s5' + (done ? '' : ' is-part')}>
          <div className="kz-col">
            {!done ? <div className="j5-rule">{pick(c.goal)}</div> : null}
            <LoopCode key={done ? 'full' : 'part'} A={done ? A : null} code={done ? fullCode(placed) : null} lang={lang} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {done && tr ? <Hisob code={fullCode(placed)} tr={tr} A={A} /> : null}
            {rows ? <RunTable rows={rows} col={lit('sword.price')} cls="j9-tbl2" /> : null}
            {showEx ? <HelpCode code={pick(c.example)} /> : null}
            {!done ? (
              <div className="j7-cards" translate="no">
                {order.map((ix) => {
                  const tk = S5_TOK[ix];
                  const used = placed.indexOf(tk.id) >= 0;
                  const ledB = ledK === k && s5Fits(k, tk.id);
                  return (
                    <button key={tk.id} type="button" data-v={'c' + tk.id} disabled={!canTap || used} onClick={() => tap(tk.id)}
                      className={'j7-card' + (used ? ' is-used' : '') + (bad === tk.id ? ' is-bad' : '') + (ledB ? ' is-led' : '')}>
                      <code>{jsParts(tk.t)}</code>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
          <div className="kz-col"><Side A={tr ? A : null} mem={done ? [] : memAfter(s5Code(lang, '', 50).slice(0, 6))} code={done ? fullCode(placed) : null} tr={tr} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S6 · CHECK «Верно или нет»: пять утверждений о коде bag; одна попытка; why при любом ответе; консоль (2, 4) или «Память» (1, 5) ──
const S6_ITEMS = [
  { a: true, show: 'mem', rd: [{ name: 'bag', i: 0 }] },
  { a: false, show: 'con', line: cLog('bag.length') },
  { a: false, show: null },
  { a: true, show: 'con', line: cLog('bag[2].name') },
  { a: true, show: 'mem', line: 'bag[1].power = 9;' }
];
function S6({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const N = S6_ITEMS.length;
  const [r, setR] = useState(solved ? N - 1 : 0);
  const [ans, setAns] = useState(solved ? S6_ITEMS[N - 1].a : null);
  const [res, setRes] = useState(solved ? (rec.res || S6_ITEMS.map(() => true)) : []);
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const misses = useRef(0);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const [waitNext, setWaitNext] = useState(false);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => {
    if (!waitNext || !spoken) return;
    setWaitNext(false);
    tm.current = setTimeout(() => { setR((x) => x + 1); setAns(null); setMsg(null); }, reduceMotion() ? 200 : 700);
  }, [waitNext, spoken]); // eslint-disable-line react-hooks/exhaustive-deps
  const code = bagL(lang);
  const R = S6_ITEMS[r];
  const TR = c.items[r];
  const hints = [c.hints[0], c.hints[1], c.hint3];
  const tap = (v) => {
    if (!canTap || solved || ans != null || waitNext) return;
    const ok = v === R.a;
    setAns(v);
    const nr = res.concat([ok]);
    setRes(nr);
    let speech;
    if (ok) { sfx('ok', true); setMsg(null); speech = TR.why; } else {
      misses.current += 1; sfx('soft', true); shake(setBad, String(v)); lad.bump();
      speech = joinL(c.no, TR.why);
      setMsg(zwN(speech, misses.current));
    }
    if (r === N - 1) {
      const all = nr.every(Boolean);
      put({ done: true, res: nr });
      log({ screenId: 's6', type: 'tf-arrobj', correct: all, firstTry: all, attempts: N, hints: lad.asked.current, depth: hm.current, selfSolved: all && hm.current < 3, helped: hm.current > 0, items: nr.slice(), right: nr.filter(Boolean).length });
      sayNow(joinL(speech, all ? c.ok : c.okSome), all ? 'cheer' : 'smile');
      return;
    }
    sayNow(speech, ok ? 'smile' : 'think');
    setWaitNext(true);
  };
  // после ответа: строка консоли (2, 4) или «Память» (1, 5); на третьей ступени — «Память» bag до ответа
  const after = ans != null || solved;
  const peek = !after && lad.lv >= 3;
  let side = null;
  if (after && R.show === 'con') {
    const t = jsTrace(code.concat([R.line]));
    side = <div className="j1-concard j12b-tfcon kz-a-drop"><JsConsole items={t.items} empty={UI.conEmpty} /></div>;
  } else if ((after && R.show === 'mem') || peek) {
    const cd = after && R.line ? code.concat([R.line]) : code;
    side = <div className="j12b-tfmem kz-a-drop"><JsMem mem={memAfter(cd)} reads={after ? R.rd || null : null} lit={peek ? 'bag' : null} /></div>;
  }
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? (res.every(Boolean) ? c.ok : c.okSome) : c.ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <div className="kz-scene j1-scene j1-pair j9 j12b j12b-s6">
          <div className="kz-col">
            <KzCode lines={loopLines(code, null)} cls="kz-code-sm j1-js j1-num" />
            <div className="j1-qcard j12b-qcard">
              <span className="j1-dots">{S6_ITEMS.map((x, i) => <i key={i} className={(i < r || (i === r && after) ? (res[i] === false ? 'is-now j12b-miss' : 'is-done') : i === r ? 'is-now' : '')} />)}</span>
              <b key={r} className="kz-a-drop" translate="no">{pick(TR.text)}</b>
            </div>
            <div className="j1-tf">
              {[true, false].map((v) => (
                <button key={String(v)} type="button" data-v={String(v)} disabled={!canTap || solved || ans != null || waitNext}
                  className={'j1-tfb is-' + v + (after && v === R.a ? ' is-ok' : '') + (bad === String(v) || (ans === v && v !== R.a) ? ' is-bad' : '')} onClick={() => tap(v)}>
                  {pick(v ? UI.tfYes : UI.tfNo)}
                </button>
              ))}
            </div>
          </div>
          {side ? <div className="kz-col">{side}</div> : null}
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S7 · CHECK «Найди и почини»: целые объекты (тихо), лишний круг (красное), бонус одному (тихо) ─────────────────────
const S7_RD = [
  { code: byLang((l) => bagL(l).concat([forLen('bag'), '¤', '}'])), at: 5,
    bad: () => bodyL('bag[i]'),
    fixes: [['ok', () => bodyL('bag[i].name')], ['arr', () => bodyL('bag.name[i]')], ['power', () => bodyL('bag[i].power')]],
    notes: { 0: 'arrOk', 1: 'arrOk', 2: 'arrOk', 3: 'arrOk', 4: 'loopOk', 6: 'below' } },
  { code: byLang((l) => teamL(T2(l)).concat(['¤', bodyL('team[i].name + ": " + team[i].coins'), '}'])), at: 4, sayKey: 'r2say',
    bad: () => 'for (let i = 0; i <= team.length; i++) {',
    fixes: [['ok', () => forLen('team')], ['more', () => 'for (let i = 0; i <= team.length + 1; i++) {'], ['from1', () => 'for (let i = 1; i <= team.length; i++) {']],
    notes: { 0: 'arrOk2', 1: 'arrOk2', 2: 'arrOk2', 3: 'arrOk2', 5: 'msgOk6', 6: 'below' } },
  { code: byLang((l) => teamL(T2(l)).concat([forLen('team'), '¤', '}', cLog('team[0].name + ": " + team[0].coins'), cLog('team[1].name + ": " + team[1].coins')])), at: 5, sayKey: 'r3say',
    bad: () => '  team[0].coins += 10;',
    fixes: [['ok', () => '  team[i].coins += 10;'], ['one', () => '  team[1].coins += 10;'], ['set', () => '  team[i].coins = 10;']],
    notes: { 0: 'arrOk2', 1: 'arrOk2', 2: 'arrOk2', 3: 'arrOk2', 4: 'loopOk3', 6: 'wrong', 7: 'msgOk3', 8: 'msgOk3' } }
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
  const baseL = pick(R.code);
  const code = baseL.map((x) => (x === '¤' ? (fix != null ? R.fixes[fix][1](lang) : R.bad(lang)) : x));
  const tr = useMemo(() => jtr(code), [code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useRun(tr, r + ':' + runN, 420);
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
    log({ screenId: 's7', type: 'fix-arrobj', correct: !litUsed.current, firstTry: misses === 0, attempts: S7_RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3 && !litUsed.current && misses === 0, helped: hm.current > 0 || litUsed.current, litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: S7_RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
  const lines = loopLines(code, A, (i) => ({
    cls: (i === R.at && found && !okR ? ' is-hl j6-picked' : '') + (okR && i === R.at ? ' is-found' : '') + (bad === i ? ' is-bad' : '') + (lad.lv >= 3 && !found && !okR && i === R.at ? ' is-hl' : ''),
    onTap: canTap && !solved && !okR ? () => tapLine(i) : null, disabled: !canTap
  }));
  const ask = found && !okR ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <div className="kz-scene j1-scene j1-pair j7-fix j9 j9m j9-fix j11 j11-fix j12b j12b-fix">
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
          <div className="kz-col"><Side A={A} mem={[]} code={code} tr={tr} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S8 · TRANSFER «Свой список»: push своего объекта, условие цикла, строка вывода; три карточки; чек-лист; скрытые прогоны ──
const S8_CARDS = [
  { A: 'pets', K: 'age', objs: (l) => [[O('petA', l), 3], [O('petB', l), 5]] },
  { A: 'cars', K: 'speed', objs: (l) => [[O('carA', l), 60], [O('carB', l), 90]] },
  { A: 'players', K: 'goals', objs: (l) => [[O('plA', l), 4], [O('plB', l), 2]] }
];
const S8_HID = [[['P', 5]], [['P', 5], ['Q', 6], ['R', 7], ['S', 8]]];
const s8Objs = (K, list) => list.map((x) => { const o = { name: x[0] }; o[K] = x[1]; return o; });
function s8Code(card, l, v1, v2, v3, list) {
  const cd = S8_CARDS[card];
  return arrLines(cd.A, s8Objs(cd.K, list || cd.objs(l))).concat([cd.A + '.push(' + v1 + ');', 'for (let i = 0; ' + v2 + '; i++) {', '  ' + cLog(v3), '}']);
}
const stripCol = (s) => String(s).replace(/[\s:]/g, '');
function s8Check(card, v1, v2, v3, l) {
  const M = C.s8.msgs;
  const { A, K } = S8_CARDS[card];
  v1 = String(v1 || '').replace(/[\s;]+$/, '');
  if (!v1) return { m: M.empty1 };
  if (!v2) return { m: M.empty2 };
  if (!v3) return { m: M.empty3 };
  const code = s8Code(card, l, v1, v2, v3);
  const lists = [S8_CARDS[card].objs(l)].concat(S8_HID);
  const runs = lists.map((list, i) => { const rr = runLn(i === 0 ? code : s8Code(card, l, v1, v2, v3, list), null); return Object.assign(rr, { arr: arrOfRun(rr.tr, A) || [] }); });
  const vis = runs[0];
  const want = (x) => x.arr.map((o) => shV(o && o.name) + ': ' + shV(o && o[K]));
  const clean = (x) => !x.e && !x.inf && !x.steps;
  const lastOk = (x) => { const o = x.arr[x.arr.length - 1]; return isObj(o) && typeof o.name === 'string' && typeof o[K] === 'number'; };
  const linesN = (x) => clean(x) && x.logs.length === x.arr.length;
  const linesOk = (x) => linesN(x) && sameLines(x.logs, want(x));
  const flags = {
    a: runs.every((x) => lastOk(x)),
    b: runs.every(linesN),
    c: runs.every(linesOk),
    d: runs.every((x) => clean(x) && !x.logs.some((s) => /undefined/.test(s)))
  };
  const rows = runs.map((x) => ({ v: namesOf(x.arr.filter(isObj)), want: want(x).join(' · ') || '—', ok: lastOk(x) && linesOk(x), got: gotOf(x, l) }));
  const res = (m, tbl) => ({ m, code, flags, rows: tbl ? rows : null });
  if (runs.every((x) => lastOk(x) && linesOk(x) && !x.logs.some((s) => /undefined/.test(s)))) { flags.ok = true; return res(null); }
  if (cyrIn(v1) || cyrIn(v2) || cyrIn(v3)) return { m: jssCm('s8').cyr };
  const U1 = unQ(v1), U2 = unQ(v2), U3 = unQ(v3);
  // ¤1 — объект в push
  if (/(^|[^\w$])push(?![\w$])/.test(U1)) return res(M.wholePush); // М8
  if (v1[0] === '[') return res(M.arrNot1);
  if (v1[0] === '(') return res(M.round);
  if (v1[0] !== '{') return res(M.noCurly);
  if (v1[v1.length - 1] !== '}') return res(M.noClose);
  if (SINGLE_EQ.test(U1)) return res(M.eqNot);
  if (/;/.test(U1)) return res(M.semiNot);
  // ¤2, ¤3 — целые строки
  if (/;/.test(U2) || nameIn(v2, 'for') || /\+\+/.test(U2) || nameIn(v2, 'let')) return res(M.whole);
  if (nameIn(v3, 'console')) return res(M.wholeLog);
  if (SINGLE_EQ.test(U2)) return res(M.assign);
  if (/=>|=</.test(U2)) return res(M.gtEq);
  if (/length\s*\(/.test(U2)) return res(M.call);
  if (bareLength(v2)) return res(M.noName);
  if (!nameIn(v2, 'i')) return res(M.noI);
  // ¤3 по тексту (до запуска)
  const N3 = nsp(v3), NU3 = nsp(U3);
  if (N3 === A) return res(M.wholeArr3b);
  if (N3 === A + '[i]') return res(M.wholeCell3);
  if (quoted(v3)) return res(M.literal3);
  const fx = new RegExp('(^|[^\\w$.])' + A + '\\[(\\d+)\\]').exec(NU3);
  if (fx && +fx[2] < 3) return res(M.fixedIdx3);
  if (new RegExp('(^|[^\\w$.])' + A + '\\s*\\.\\s*(?!length(?![\\w$]))[A-Za-z_$]').test(U3)) return res(M.noIdx3);
  if (bareName(v3, K)) return res(M.noObj3);
  // ошибки видимого прогона
  const e = vis.e;
  const ln = e ? e.line : 0;
  if (isSyn(e) && ln === 5) {
    if (/\w'\w/.test(v1) && /:\s*'/.test(v1)) return res(M.apos);
    return res(missingComma(v1) ? M.comma : M.syntax1);
  }
  if (isSyn(e)) return res(M.syntax);
  if (isRef(e) && ln === 5) return res(notDef(e) && !callName(v1, e) ? M.noQuote : M.other);
  if (isRef(e) && (ln === 6 || ln === 7)) {
    if (ln === 6 && callName(v2, e)) return res(M.noFn);
    if (ln === 7 && callName(v3, e)) return res(M.other);
    const n = refName(e);
    if (n && new RegExp('(^|[^\\w$.])' + reEsc(n) + '\\s*[.\\[]').test(unQ(ln === 6 ? v2 : v3))) return res(M.arrName);
    if (ln === 7 && n && /^[A-Za-z_$]$/.test(n) && n !== 'i') return res(M.counter); // М3: счётчик — i
    return res(M.other);
  }
  if (isUndRead(e)) return res((/<=/.test(U2) && /length/.test(U2)) || /\+\s*1(?!\d)/.test(U2) ? M.lte3 : M.edge3);
  if (e) return res(M.other);
  // слово после точки в условии, которое читается как undefined (pets.lenght, pets.size)
  const um = new RegExp('(^|[^\\w$.])' + A + '\\s*\\.\\s*([A-Za-z_$][\\w$]*)(?!\\s*\\(|[\\w$])', 'g');
  let w2 = null, mm;
  while ((mm = um.exec(U2)) && !w2) {
    if (mm[2] === 'length') continue;
    const t = runLn(arrLines(A, s8Objs(K, S8_CARDS[card].objs(l))).concat([cLog(A + '.' + mm[2])]), null);
    if (!t.e && t.logs.length === 1 && t.logs[0] === 'undefined') w2 = mm[2];
  }
  if (w2) return res(likeLength(w2) ? M.typo2 : M.noProp2);
  if (runs.some((x) => x.inf || x.steps)) return res(M.forever);
  if (!vis.logs.length) return res(M.never);
  const lastV = vis.arr[vis.arr.length - 1];
  if (!isObj(lastV) || typeof lastV.name !== 'string') return res(M.needName);
  if (typeof lastV[K] !== 'number') return res(M.needNum2);
  // число строк (ошибка в скрытом прогоне — тоже «строк не столько»: таблица покажет «Xato»)
  if (!runs.every(linesN)) {
    if (/\d/.test(U2) && !/length/.test(U2)) return res(M.byHand, true);
    if (runs.every((x) => !x.e && x.logs.length === x.arr.length - 1)) return res(M.short1, true);
    return res(M.count, true);
  }
  if (runs.some((x) => x.logs.some((s) => /undefined/.test(s)))) {
    const rk = new RegExp('(^|[^\\w$.])' + A + '\\[i\\]\\.([A-Za-z_$][\\w$]*)', 'g');
    let km, typo = false;
    while ((km = rk.exec(NU3))) if (!vis.arr.some((o) => hasKey(o, km[2]))) typo = true;
    if (typo) return res(M.typoKey3);
  }
  if (runs.every((x) => x.logs.length && x.logs.every((s, k) => isObj(x.arr[k]) && s === shV(x.arr[k].name)))) return res(M.noNum3); // М7
  if (runs.every((x) => x.logs.every((s, k) => stripCol(s) === stripCol(want(x)[k])))) return res(M.format);
  if (lastOk(vis) && linesOk(vis)) return res(M.hidden, true);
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
  const pr0 = solved ? store.get('j12bProg') : null;
  const ty1 = useTagTyping({ max: 60 });
  const ty2 = useTagTyping({ max: 40 });
  const ty3 = useTagTyping({ max: 60 });
  const tys = [null, ty1, ty2, ty3];
  const [act, setAct] = useState(1);
  const [kind, setKind] = useState(pr0 ? pr0.card : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const prog0 = pr0 ? s8Code(pr0.card, lang, pr0.v1, pr0.v2, pr0.v3) : null;
  const [shown, setShown] = useState(prog0);
  const [tr, setTr] = useState(prog0 ? jtr(prog0) : null);
  const [runN, setRunN] = useState(0);
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [rows, setRows] = useState(null);
  const third = useRef(false);
  const hiddenFail = useRef(false);
  const reasons = useRef([]);
  const A = useRun(tr, runN, 380);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const led3 = useIdleLed(canTap && !ok && !!ty1.val && !!ty2.val && !ty3.val, 0);
  const leds = [null, led1, led2, led3];
  const { A: nm, K } = S8_CARDS[kind];
  const pickKind = (i) => {
    if (ok || !canTap || i === kind) return;
    sfx('tap', true);
    const was = S8_CARDS[kind], now = S8_CARDS[i];
    const swap = (s) => s.replace(new RegExp('(^|[^\\w$])' + was.A + '(?![\\w$])', 'g'), '$1' + now.A).replace(new RegExp('(^|[^\\w$])' + was.K + '(?![\\w$])', 'g'), '$1' + now.K);
    [ty1, ty2, ty3].forEach((t) => { if (t.val) t.setVal(swap(t.val)); });
    setKind(i); setShown(null); setTr(null); T.setMsg(null); setFlags(null); setRows(null);
  };
  const keyOf = (m) => { const k = Object.keys(c.msgs).find((x) => c.msgs[x] === m); return k || 'cyr'; };
  const run = () => {
    if (!canTap || ok) return;
    const v1 = stripSemi(ty1.val), v2 = stripSemi(ty2.val), v3 = stripSemi(ty3.val);
    const res = s8Check(kind, v1, v2, v3, lang);
    setFlags(res.flags || null);
    setRows(res.m && res.rows ? res.rows : null);
    if (res.code) { setShown(res.code); setTr(jtr(res.code)); setRunN((x) => x + 1); }
    if (res.m) {
      reasons.current.push(keyOf(res.m));
      if (res.m === c.msgs.hidden || (res.rows && res.rows[0].ok && res.rows.slice(1).some((x) => !x.ok))) hiddenFail.current = true;
      missN(T, res.m, sayNow); return;
    }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true);
    store.set('j12bProg', { card: kind, v1: v1, v2: v2, v3: v3, code: s8Code(kind, lang, v1, v2, v3).join('\n') });
    put({ done: true });
    log(T.logRec('s8', 'own-arrobj', Object.assign({ correct: !third.current, card: kind, firstTry: misses === 0, depth: hm.current, hiddenFail: hiddenFail.current, reasons: reasons.current.slice(), code: s8Code(kind, lang, v1, v2, v3).join('\n') }, helpOf(hm, third.current, misses))));
    sayNow(c.ok, 'cheer');
  };
  const code = shown || s8Code(kind, lang, '¤1', '¤2', '¤3');
  const ph = [null, c.ph1, c.ph2, c.ph3];
  const gapF = (j) => (
    <span key={'g' + j} className={'kz-gap c1-slot j1-wide' + (leds[j] ? ' kz-gap-led' : '')}>
      <InlineInput value={tys[j].val} onChange={(x) => { tys[j].setVal(x); T.setMsg(null); }} inputRef={tys[j].inputRef} onEnter={run}
        placeholder={ph[j]} label={ph[j]} max={j === 2 ? 40 : 60} onFocus={() => setAct(j)} />
    </span>
  );
  const all = loopLines(code, tr ? A : null).map((x, i) => {
    if (ok) return x;
    const o = { d: 0, cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) };
    if (i === 4) return codeLine('l4', kp(jsParts(nm + '.push('), 'a').concat([gapF(1)], kp(jsParts(');'), 'z')), o);
    if (i === 5) return codeLine('l5', kp(jsParts('for (let i = 0;'), 'f').concat([' ', gapF(2), <span key="s1" className="j1-punc">;</span>, ' '], kp(jsParts('i++) {'), 'e')), o);
    if (i === 6) return codeLine('l6', kp(jsParts('console.log('), 'c').concat([gapF(3)], kp(jsParts(');'), 'z')), Object.assign({}, o, { d: 1 }));
    return x;
  });
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-own j9 j9m j9-own j11 j11-own j12b j12b-own' + (tr ? '' : ' is-norun')}>
          <div className="kz-col">
            <div className="j7-evs" translate="no">
              {S8_CARDS.map((x, i) => (
                <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickKind(i)} className={'j7-ev' + (kind === i ? ' is-on' : '')}>{pick(c.cards[i])}</button>
              ))}
            </div>
            <div className="j5-rule">{pick(c.goals[kind])}</div>
            <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
            <LoopCode key={'k' + kind} A={tr ? A : null} code={code} lang={lang} lines={all} cls="kz-code-sm j1-js j1-num" />
            {rows && !ok ? <RunTable rows={rows} col={lit(nm)} cls="j9-tbl2" /> : null}
            {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example)} /> : null}
          </div>
          <div className="kz-col"><Side A={tr ? A : null} mem={tr ? [] : memAfter(code.slice(0, 4))} code={code} tr={tr} /></div>
        </div>
        {!ok ? <KeyRow keys={act === 1 ? ['{', '}', ':', ',', '"'] : act === 2 ? ['<', '.'] : ['[', ']', '.', '+', '"', ':']} ty={tys[act]} canTap={canTap} onCheck={run} ready={ty1.val.trim().length >= 3 && !!ty2.val.trim() && !!ty3.val.trim()} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E2 · ACHIEVEMENT: программа ученика по шагам (новая ячейка-объект въезжает, ячейки горят по кругам); плашки; следующий урок ──
const E2_ROLES = { arr: '#7C3AED', chain: '#FA4F28', loop: '#0FA38E', edge: '#B45309' };
function j12bProg(store, lang) {
  const pr = store.get('j12bProg');
  if (pr) return { prog: s8Code(pr.card, lang, pr.v1, pr.v2, pr.v3), mine: true };
  return { prog: s8Code(0, lang, '{ name: "' + O('newPet', lang) + '", age: 1 }', 'i < pets.length', 'pets[i].name + ": " + pets[i].age'), mine: false };
}
function E2({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e2;
  const store = useStore();
  const base = j12bProg(store, lang);
  // ownKodi — вариант строки own для запасной программы: в озвучку идёт либо одна, либо другая
  const kodiText = (c.say.find((x) => x.k === 'ownKodi') || {}).text;
  const say0 = c.say.filter((x) => x.k !== 'ownKodi').map((x) => (x.k === 'own' && !base.mine ? { k: x.k, text: kodiText } : x));
  const [speaker, , spoken] = useVoice(say0.map((x, i) => ({ text: x.text, pose: i === say0.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (say0.find((x) => x.text === speaker.text) || {}).k || null;
  const prog = base.prog;
  const tr = useMemo(() => jtr(prog), [prog.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useRun(tr, 0, 520);
  const lines = loopLines(prog, A);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j11 j12b j12b-end">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' ? ' is-on' : '')}><LoopCode A={A} code={prog} lang={lang} lines={lines} cls="kz-code-sm j1-js j1-num" /></div>
            <Side A={A} mem={[]} code={prog} tr={tr} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E2_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'loop') ? ' is-on' : '')} style={{ '--jc': E2_ROLES[k] }}>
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
  { id: 's7', code: 'CHECK', Comp: S7 },
  { id: 's8', code: 'TRANSFER', Comp: S8 },
  { id: 'e2', code: 'ACHIEVEMENT', Comp: E2 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
const lessonArtifact = (store) => { const pr = store.get('j12bProg'); return pr ? { type: 'js-array-objects', code: pr.code } : null; };

// 15.12.2026: платформа не принимает в уроке построение функции из строки и вычисление строки — номер ячейки («3 - 1», «(4 - 1) * 2»)
// считается без них: только числа, пробелы, + - * и скобки; запись, которую JavaScript не принял бы, — ошибка.
function calcJ12b(s) {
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
