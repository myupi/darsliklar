// =============================================================================
// ДВИЖОК УРОКА 4 КУРСА JAVASCRIPT «Операторы» — движок урока 3 (tools/js3/j3-engine.jsx) + порядок действий и сравнения.
//   Новое: порядок действий как в JS (* / % раньше + -, скобки первыми); сравнения > < >= <=, === !== == !=
//   (результат — true / false); присваивание внутри выражения (console.log(a = 5) → 5, как в Chrome); × и x вместо * —
//   «Invalid or unexpected token» / «Unexpected identifier 'x'».
//   jsCalc(line, mem) — шаги расчёта главного выражения строки: «score + 5 * 2 → 10 + 5 * 2 → 10 + 10 → 20».
//   JsCalc — полоса «Hisob» с шагами по очереди.
// Прежнее (урок 3):
//   Новое: логические значения true / false (True с большой буквы — «True is not defined», как в Chrome); typeof — тип
//   значения строкой ("string", "number", "boolean", "undefined"; typeof у несуществующего имени — "undefined" без ошибки);
//   строка + число склеиваются ("10" + 5 → "105"); числа и true / false в консоли — синие, как в Chrome.
//   «Память»: коробка окрашена по типу значения (string, number, boolean), тип подписан под значением; у const — замок.
//   jsTrace(lines) → { items, mem, n }: строки выполняются сверху вниз, как в браузере.
//     items — вывод консоли [{ type: 'log' | 'err', text, line, num }];
//     mem[i] — «Память» после строки i+1: [{ name, kind: 'let' | 'const' | 'var' | 'global', val, ch, nw }];
//     n — сколько строк выполнено (на ошибке — номер строки с ошибкой; синтаксическая ошибка — 0).
//   Понимает: console.log(…) со строками, числами, + - * /, скобками и переменными; let x = …; const x = …; let x;
//   x = …; x += …; x -= …; x *= …; x /= …; x++; x--.
//   Ошибки — как в Chrome:
//     нет такой переменной (опечатка, другая буква) → «ReferenceError: coin is not defined»;
//     переменная до своей строки let → «ReferenceError: Cannot access 'x' before initialization»;
//     новое значение в const → «TypeError: Assignment to constant variable.»;
//     второй let с тем же именем → «SyntaxError: Identifier 'x' has already been declared» (не выполняется ни одна строка);
//     const без значения → «SyntaxError: Missing initializer in const declaration»;
//     пробел в имени → «SyntaxError: Unexpected identifier 'name'»; имя с цифры (1x) → «Invalid or unexpected token»;
//     "score" = 5 → «SyntaxError: Invalid left-hand side in assignment»; прочее — как в уроке 1.
//   Присваивание без let (score = 5 без объявления) в обычном скрипте Chrome работает: создаётся глобальная
//   переменная — так и здесь (kind 'global'); задания отдельно просят let.
//   jsRun(lines) — только вывод консоли (как в уроке 1).
//   useTraceAnim(tr) — строки загораются по очереди; { cur, shown, errLine, mem } — что видно сейчас.
//   JsMem — панель «Память»: коробки переменных (имя на ярлыке, значение внутри, у const — замок).
// =============================================================================
const JS_Q = (s) => String(s == null ? '' : s).replace(/[“”„«»]/g, '"').replace(/[‘’]/g, "'");
const ID_RE = /^[\p{L}_$][\p{L}\p{N}_$]*/u;
const JS_KW = { let: 1, const: 1, var: 1 };
const JS_LIT = { true: 1, false: 1, typeof: 1 };
// Лексер строки. tolerant — для раскраски: незакрытая строка не ошибка.
function jsLex(src, tolerant) {
  const s = JS_Q(src);
  const out = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) { i += 1; if (out.length) out[out.length - 1].sp = true; continue; }
    if (ch === '/' && s[i + 1] === '/') { out.push({ t: 'cm', v: s.slice(i) }); break; }
    if (ch === '"' || ch === "'" || ch === '`') {
      const j = s.indexOf(ch, i + 1);
      if (j < 0) { if (tolerant) { out.push({ t: 'str', v: s.slice(i), open: true }); break; } throw { syn: 'Invalid or unexpected token' }; }
      out.push({ t: 'str', v: s.slice(i, j + 1), val: s.slice(i + 1, j) });
      i = j + 1; continue;
    }
    const num = /^\d+(\.\d+)?/.exec(s.slice(i));
    if (num) {
      // 1x, 2score — имя не может начинаться с цифры: Chrome — «Invalid or unexpected token».
      if (!tolerant && ID_RE.test(s.slice(i + num[0].length))) throw { syn: 'Invalid or unexpected token' };
      out.push({ t: 'num', v: num[0], val: Number(num[0]) }); i += num[0].length; continue;
    }
    const id = ID_RE.exec(s.slice(i));
    if (id) { out.push({ t: JS_KW[id[0]] ? 'kw' : JS_LIT[id[0]] ? (id[0] === 'typeof' ? 'tof' : 'bool') : 'id', v: id[0] }); i += id[0].length; continue; }
    const op = /^(===|!==|==|!=|>=|<=|[.(),;+\-*\/%=<>!])/.exec(s.slice(i));
    if (op) { out.push({ t: 'p', v: op[1] }); i += op[1].length; continue; }
    if (tolerant) { out.push({ t: 'bad', v: ch }); i += 1; continue; }
    throw { syn: 'Invalid or unexpected token' };
  }
  return out;
}
const tokDesc = (k) => (!k ? null : k.t === 'id' ? "Unexpected identifier '" + k.v + "'" : k.t === 'str' ? 'Unexpected string' : k.t === 'num' ? 'Unexpected number' : "Unexpected token '" + k.v + "'");
// Короткое последнее слово ошибки ('x', ===) не отрывается на новую строку консоли (UX-прогон 02.12.2026).
const noOrphan = (t) => String(t).replace(/ (?=\S{1,8}$)/, '\u00a0');
// Разбор строки в список операторов. Бросает { syn } при синтаксической ошибке.
function jsParseLine(src) {
  const ts = jsLex(src).filter((k) => k.t !== 'cm');
  let i = 0;
  const peek = (d) => ts[i + (d || 0)], next = () => ts[i++];
  const isP = (k, v) => !!k && k.t === 'p' && k.v === v;
  // Уровни, как в JS: присваивание → равенство (=== !== == !=) → сравнение (> < >= <=) → + - → * / % → унарные.
  const expr = () => {
    const k = peek();
    if (k && k.t === 'id' && isP(peek(1), '=')) { next(); next(); return { k: 'set', name: k.v, val: expr(), ret: true }; }
    return eq();
  };
  const binLevel = (ops, sub) => () => {
    let left = sub();
    while (peek() && peek().t === 'p' && ops.indexOf(peek().v) >= 0 && !isP(peek(1), '=')) { const op = next().v; left = { k: 'bin', op, a: left, b: sub() }; }
    return left;
  };
  const mul = binLevel(['*', '/', '%'], () => term());
  const add = binLevel(['+', '-'], mul);
  const rel = binLevel(['>', '<', '>=', '<='], add);
  const eq = binLevel(['===', '!==', '==', '!='], rel);
  const term = () => {
    const k = next();
    if (!k) throw { syn: 'Unexpected end of input' };
    if (k.t === 'num') return { k: 'num', v: k.val };
    if (k.t === 'str') return { k: 'str', v: k.val };
    if (k.t === 'bool') return { k: 'bool', v: k.v === 'true' };
    if (k.t === 'tof') return { k: 'typeof', a: term() };
    if (k.t === 'p' && k.v === '-') return { k: 'neg', a: term() };
    if (k.t === 'p' && k.v === '!') return { k: 'not', a: term() };
    if (k.t === 'p' && k.v === '(') { const e = expr(); const c = next(); if (!c || c.v !== ')') throw { syn: c ? tokDesc(c) : 'missing ) in parenthetical' }; return Object.assign({}, e, { p: true }); }
    if (k.t === 'kw') throw { syn: "Unexpected token '" + k.v + "'" };
    if (k.t === 'id') {
      let node = { k: 'ref', path: [k.v] };
      while (peek() && isP(peek(), '.')) { next(); const m = next(); if (!m || (m.t !== 'id' && m.t !== 'kw')) throw { syn: m ? tokDesc(m) : 'Unexpected end of input' }; node.path.push(m.v); }
      if (peek() && isP(peek(), '(')) {
        next();
        const args = [];
        if (peek() && isP(peek(), ')')) next();
        else {
          for (;;) {
            args.push(expr());
            const c = peek();
            if (!c) throw { syn: 'missing ) after argument list' };
            if (c.v === ',') { next(); continue; }
            if (c.v === ')') { next(); break; }
            throw { syn: c.v === ';' ? 'missing ) after argument list' : tokDesc(c) };
          }
        }
        node = { k: 'call', fn: node, args };
      }
      return node;
    }
    throw { syn: tokDesc(k) };
  };
  const stmt = () => {
    const k = peek();
    // let x = …; const x = …; let x;
    if (k.t === 'kw') {
      next();
      const nm = next();
      if (!nm) throw { syn: 'Unexpected end of input' };
      if (nm.t === 'kw') throw { syn: (nm.v === 'let' ? 'let is disallowed as a lexically bound name' : "Unexpected token '" + nm.v + "'") };
      if (nm.t !== 'id') throw { syn: nm.t === 'str' ? 'Unexpected string' : tokDesc(nm) };
      const c = peek();
      if (!c || isP(c, ';')) { if (k.v === 'const') throw { syn: 'Missing initializer in const declaration' }; return { k: 'decl', kind: k.v, name: nm.v, init: null }; }
      if (isP(c, '=')) {
        next();
        const d = { k: 'decl', kind: k.v, name: nm.v, init: expr() };
        // let a = 1, b = 2 — несколько коробок; 2,5 вместо 2.5 — «Unexpected number», как в Chrome.
        if (isP(peek(), ',')) {
          next(); const t = peek();
          if (!t || t.t !== 'id') throw { syn: t ? tokDesc(t) : 'Unexpected end of input' };
          ts.splice(i, 0, k); return [d].concat(stmt());
        }
        return d;
      }
      throw { syn: tokDesc(c) };
    }
    // x = …; x += …; x++;
    if (k.t === 'id' && isP(peek(1), '=')) { next(); next(); return { k: 'set', name: k.v, val: expr() }; }
    if (k.t === 'id' && peek(1) && peek(1).t === 'p' && ['+', '-', '*', '/', '%'].indexOf(peek(1).v) >= 0 && isP(peek(2), '=')) { next(); const op = next().v; next(); return { k: 'set', name: k.v, op, val: expr() }; }
    if (k.t === 'id' && isP(peek(1), '+') && isP(peek(2), '+')) { next(); next(); next(); return { k: 'set', name: k.v, op: '+', val: { k: 'num', v: 1 } }; }
    if (k.t === 'id' && isP(peek(1), '-') && isP(peek(2), '-')) { next(); next(); next(); return { k: 'set', name: k.v, op: '-', val: { k: 'num', v: 1 } }; }
    const e = expr();
    if (isP(peek(), '=')) throw { syn: 'Invalid left-hand side in assignment' };
    return e;
  };
  const stmts = [];
  while (i < ts.length) {
    if (isP(peek(), ';')) { next(); continue; }
    const st = stmt();
    if (Array.isArray(st)) st.forEach((x) => stmts.push(x)); else stmts.push(st);
    const c = peek();
    if (c && !isP(c, ';')) throw { syn: tokDesc(c) };
  }
  return stmts;
}
// Значение для вывода: строка — как есть, число — по-JS.
const jsShow = (v) => (typeof v === 'number' ? String(v) : v === undefined ? 'undefined' : String(v));
const jsOp = (op, a, b) => {
  if (op === '+') return typeof a === 'string' || typeof b === 'string' ? jsShow(a) + jsShow(b) : a + b;
  if (op === '===') return a === b;
  if (op === '!==') return a !== b;
  if (op === '==') return a == b; // eslint-disable-line eqeqeq
  if (op === '!=') return a != b; // eslint-disable-line eqeqeq
  if (op === '>') return a > b;
  if (op === '<') return a < b;
  if (op === '>=') return a >= b;
  if (op === '<=') return a <= b;
  const x = Number(a), y = Number(b);
  return op === '-' ? x - y : op === '*' ? x * y : op === '%' ? x % y : x / y;
};
function jsEval(n, ctx, line) {
  if (n.k === 'num' || n.k === 'str' || n.k === 'bool') return n.v;
  if (n.k === 'typeof') {
    if (n.a.k === 'ref' && n.a.path.length === 1 && !ctx.env[n.a.path[0]] && n.a.path[0] !== 'console' && n.a.path[0] !== 'alert') return 'undefined';
    const v = jsEval(n.a, ctx, line);
    return v && typeof v === 'object' ? (v.$fn ? 'function' : 'object') : typeof v;
  }
  if (n.k === 'neg') return -jsEval(n.a, ctx, line);
  if (n.k === 'not') return !jsEval(n.a, ctx, line);
  if (n.k === 'bin') return jsOp(n.op, jsEval(n.a, ctx, line), jsEval(n.b, ctx, line));
  if (n.k === 'ref') {
    const p = n.path;
    const v = ctx.env[p[0]];
    if (v) {
      if (!v.init) throw { rt: "ReferenceError: Cannot access '" + p[0] + "' before initialization" };
      return p.length === 1 ? v.val : undefined;
    }
    if (p[0] === 'console') { if (p.length === 1) return { $console: 1 }; return p[1] === 'log' ? { $fn: 'log' } : undefined; }
    if (p[0] === 'alert' && p.length === 1) return { $fn: 'alert' };
    throw { rt: 'ReferenceError: ' + p[0] + ' is not defined' };
  }
  if (n.k === 'call') {
    const f = jsEval(n.fn, ctx, line);
    if (!f || !f.$fn) throw { rt: 'TypeError: ' + n.fn.path.join('.') + ' is not a function' };
    const vals = n.args.map((a) => jsEval(a, ctx, line));
    if (f.$fn === 'log') ctx.out.push({ type: 'log', text: vals.map(jsShow).join(' '), num: vals.length === 1 && (typeof vals[0] === 'number' || typeof vals[0] === 'boolean'), line });
    else ctx.out.push({ type: 'alert', text: jsShow(vals[0]), line });
    return undefined;
  }
  if (n.k === 'decl') {
    const v = ctx.env[n.name];
    v.val = n.init ? jsEval(n.init, ctx, line) : undefined;
    v.init = true; ctx.ch[n.name] = 'nw';
    return undefined;
  }
  if (n.k === 'set') {
    const v = ctx.env[n.name];
    if (v && !v.init) throw { rt: "ReferenceError: Cannot access '" + n.name + "' before initialization" };
    if (!v && n.op) throw { rt: 'ReferenceError: ' + n.name + ' is not defined' };
    const nv = n.op ? jsOp(n.op, v.val, jsEval(n.val, ctx, line)) : jsEval(n.val, ctx, line);
    if (v && v.kind === 'const') throw { rt: 'TypeError: Assignment to constant variable.' };
    if (v) { v.val = nv; ctx.ch[n.name] = ctx.ch[n.name] || 'ch'; }
    else { ctx.env[n.name] = { kind: 'global', val: nv, init: true }; ctx.order.push(n.name); ctx.ch[n.name] = 'nw'; }
    return n.ret ? nv : undefined;
  }
  return undefined;
}
const memSnap = (ctx) => ctx.order.filter((k) => ctx.env[k].init).map((k) => ({ name: k, kind: ctx.env[k].kind, val: ctx.env[k].val, ch: ctx.ch[k] === 'ch', nw: ctx.ch[k] === 'nw' }));
// Выполнить строки скрипта (массив строк). Номер строки — с 1.
function jsTrace(lines, file) {
  const f = file || 'script.js';
  const parsed = [];
  for (let i = 0; i < lines.length; i += 1) {
    try { parsed.push(jsParseLine(lines[i])); } catch (e) {
      if (e && e.syn) return { items: [{ type: 'err', text: 'Uncaught SyntaxError: ' + e.syn, line: i + 1, file: f }], mem: [], n: 0, syn: true };
      throw e;
    }
  }
  // Объявления let / const видны сразу во всём скрипте; повтор имени — синтаксическая ошибка (скрипт не запускается).
  const ctx = { env: {}, order: [], out: [], ch: {} };
  for (let i = 0; i < parsed.length; i += 1) {
    for (const s of parsed[i]) {
      if (s.k !== 'decl') continue;
      if (ctx.env[s.name]) return { items: [{ type: 'err', text: "Uncaught SyntaxError: Identifier '" + s.name + "' has already been declared", line: i + 1, file: f }], mem: [], n: 0, syn: true };
      ctx.env[s.name] = { kind: s.kind, val: undefined, init: false };
      ctx.order.push(s.name);
    }
  }
  const mem = [];
  for (let i = 0; i < parsed.length; i += 1) {
    ctx.ch = {};
    try { parsed[i].forEach((n) => jsEval(n, ctx, i + 1)); } catch (e) {
      if (e && e.rt) { ctx.out.push({ type: 'err', text: 'Uncaught ' + e.rt, line: i + 1, file: f }); mem.push(memSnap(ctx)); return { items: ctx.out, mem, n: i + 1 }; }
      throw e;
    }
    mem.push(memSnap(ctx));
  }
  return { items: ctx.out, mem, n: parsed.length };
}
const jsRun = (lines, file) => jsTrace(lines, file).items;
const jsErr = (items) => (items || []).find((x) => x.type === 'err') || null;
const jsLogs = (items) => (items || []).filter((x) => x.type === 'log').map((x) => x.text);
const memVal = (tr, name) => { const m = tr && tr.mem && tr.mem[tr.mem.length - 1]; const b = m && m.find((x) => x.name === name); return b ? b : null; };

// Раскраска строки JS: куски для KzCode (пробел — отдельный кусок ' ').
function jsParts(text, lit) {
  const ts = jsLex(text, true);
  const out = [];
  ts.forEach((k, j) => {
    const prev = ts[j - 1];
    let c = 'j1-id';
    if (k.t === 'str') c = 'j1-str';
    else if (k.t === 'num') c = 'j1-num';
    else if (k.t === 'cm') c = 'j1-cm';
    else if (k.t === 'kw' || k.t === 'bool' || k.t === 'tof') c = 'j2-kw';
    else if (k.t === 'p') c = 'j1-punc';
    else if (k.t === 'bad') c = 'j1-bad';
    else if (k.t === 'id' && prev && prev.v === '.') c = 'j1-fn';
    else if (k.t === 'id' && (k.v === 'console' || k.v === 'alert')) c = 'j1-obj';
    else if (k.t === 'id') c = 'j2-var';
    const on = lit && (lit === k.v || (lit === 'str' && k.t === 'str') || (lit === 'val' && (k.t === 'str' || k.t === 'num')));
    out.push(<span key={'t' + j} className={c + (on ? ' is-cur' : '')}>{k.v}</span>);
    if (k.sp) out.push(' ');
  });
  return out;
}
const jsL = (k, d, text, extra, lit) => codeLine(k, jsParts(text, lit), Object.assign({ d, cls: 'j1-line' }, extra || {}));

// Консоль Chrome (DevTools → Console): сообщения, ошибки красным с ⊗ и «script.js:N» справа.
const J1W = { elements: 'Elements', console: 'Console', sources: 'Sources', filter: 'Filter', top: 'top' };
function JsConsole({ items, hl, empty, cls }) {
  const pick = usePick();
  const list = items || [];
  const ref = useRef(null);
  useEffect(() => { const el = ref.current; if (el) el.scrollTop = el.scrollHeight; }, [list.length, list.map((x) => x.text).join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className={'j1-con' + (cls ? ' ' + cls : '')} translate="no" aria-live="polite">
      <div className="j1-con-tabs"><span>{J1W.elements}</span><b>{J1W.console}</b><span>{J1W.sources}</span><i aria-hidden="true">⋮</i></div>
      <div className="j1-con-bar"><i aria-hidden="true">⊘</i><span>{J1W.top} ▾</span><em>{J1W.filter}</em></div>
      <div className="j1-con-list" ref={ref}>
        {list.map((x, i) => (
          <div key={i} className={'j1-con-row is-' + x.type + (hl === i ? ' is-hl' : '') + ' kz-a-drop'} style={{ '--dl': (i * 0.12) + 's' }}>
            {x.type === 'err' ? <i className="j1-con-x" aria-hidden="true">×</i> : null}
            <span className={'j1-con-t' + (x.num ? ' is-num' : '')}>{x.type === 'alert' ? 'alert: ' + x.text : x.type === 'err' ? noOrphan(x.text) : x.text}</span>
            <em>{(x.file || 'script.js') + ':' + x.line}</em>
          </div>
        ))}
        {!list.length && empty ? <div className="j1-con-empty">{pick(empty)}</div> : null}
        <div className="j1-con-prompt" aria-hidden="true">›</div>
      </div>
    </div>
  );
}

// ── ВЫПОЛНЕНИЕ ПО СТРОКАМ: строки загораются по очереди сверху вниз; вывод строки и её коробки в «Памяти» меняются
// в тот же миг. Синтаксическая ошибка — не выполняется ни одна строка, сразу красное сообщение.
// tr — результат jsTrace; key — что-то, что меняется при новом запуске (иначе — по содержимому).
function useTraceAnim(tr, key) {
  const T = tr || { items: [], mem: [], n: 0 };
  const sig = (key != null ? key + '#' : '') + T.n + '|' + T.items.map((x) => x.type + ':' + x.line + ':' + x.text).join('|') + '|' + JSON.stringify(T.mem[T.mem.length - 1] || []);
  const last = T.n;
  const [cur, setCur] = useState(99);
  useEffect(() => {
    if (!last || T.syn || reduceMotion()) { setCur(99); return undefined; }
    setCur(0);
    let k = 0;
    const t = setInterval(() => { k += 1; setCur(k); if (k > last) clearInterval(t); }, 520);
    return () => clearInterval(t);
  }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps
  const err = T.items.find((x) => x.type === 'err');
  const c = Math.min(cur, last);
  return {
    cur: cur > last ? null : cur,
    shown: T.items.filter((x) => x.line <= cur),
    errLine: err && err.line <= cur ? err.line : null,
    mem: c > 0 ? T.mem[c - 1] || [] : [],
    fresh: cur <= last,
    k: c   // строка, до которой дошло выполнение (после конца — последняя): для lastCalc угадайки h2Guess (calc: true), 02.12.2026
  };
}
// Класс строки кода по ходу выполнения (n — номер строки с 1).
const execCls = (A, n) => (!A ? '' : A.errLine === n ? ' is-err-line' : A.cur === n ? ' is-exec' : A.cur != null && A.cur > n ? ' is-past' : '');
// Консоль отдельно от страницы (DevTools → Console).
function JsOut({ anim, items, empty }) {
  const shown = anim ? anim.shown : items;
  return <div className="j1-concard"><JsConsole items={shown} empty={empty} /></div>;
}

// ── «ПАМЯТЬ»: коробки переменных. Имя — на ярлыке, значение — внутри (строка в кавычках, число — как есть), у const —
// замок. Новая коробка выезжает, новое значение падает в коробку, старое — гаснет.
const J2_LOCK = <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor" /><path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>;
const memShow = (v) => (typeof v === 'string' ? '"' + v + '"' : v === undefined ? 'undefined' : String(v));
function JsMem({ mem, lit, title, empty, cls }) {
  const pick = usePick();
  const list = mem || [];
  return (
    <div className={'j2-mem' + (cls ? ' ' + cls : '')} translate="no">
      <div className="j2-mem-h"><i aria-hidden="true" />{pick(title || UI.mem)}</div>
      <div className="j2-mem-row">
        {list.map((b) => (
          <div key={b.name} className={'j2-box j3-box is-' + b.kind + ' is-t-' + (b.emp ? 'emp' : typeof b.val) + (b.nw ? ' is-new' : '') + (b.ch ? ' is-ch' : '') + (lit === b.name ? ' is-lit' : '')}>
            <span className="j2-box-n">{b.kind === 'const' ? J2_LOCK : null}{b.name}</span>
            {b.emp ? <b className="j2-box-v is-emp" aria-hidden="true" /> : <b key={memShow(b.val)} className={'j2-box-v' + (typeof b.val === 'string' ? ' is-str' : typeof b.val === 'number' ? ' is-num' : typeof b.val === 'boolean' ? ' is-bool' : ' is-und')}>{memShow(b.val)}</b>}
            {!b.emp ? <span className="j3-type">{typeof b.val}</span> : null}
            {b.kind !== 'global' ? <em>{b.kind}</em> : null}
          </div>
        ))}
        {!list.length ? <span className="j2-mem-empty">{pick(empty || UI.memEmpty)}</span> : null}
      </div>
    </div>
  );
}
// Правая колонка: «Память» сверху, консоль снизу.
function JsSide({ anim, items, mem, empty, lit }) {
  return (
    <div className="j2-side">
      <JsMem mem={anim ? anim.mem : mem} lit={lit} />
      <JsOut anim={anim} items={items} empty={empty || UI.conEmpty} />
    </div>
  );
}

// ── РАСЧЁТ ПО ШАГАМ (урок 4): главное выражение строки — шаг за шагом, в порядке JavaScript.
// «score + 5 * 2» → «10 + 5 * 2» (имена — значениями из «Памяти») → «10 + 10» (сначала умножение) → «20».
const isLitN = (n) => n && (n.k === 'num' || n.k === 'str' || n.k === 'bool' || n.k === 'und');
const litOf = (v) => (typeof v === 'number' ? { k: 'num', v } : typeof v === 'string' ? { k: 'str', v } : typeof v === 'boolean' ? { k: 'bool', v } : { k: 'und' });
function calcPrint(n) {
  if (!n) return '';
  let t;
  if (n.k === 'num') t = n.v < 0 ? '-' + String(-n.v) : String(n.v);
  else if (n.k === 'str') t = '"' + n.v + '"';
  else if (n.k === 'bool') t = String(n.v);
  else if (n.k === 'und') t = 'undefined';
  else if (n.k === 'ref') t = n.path.join('.');
  else if (n.k === 'bin') t = calcPrint(n.a) + ' ' + n.op + ' ' + calcPrint(n.b);
  else if (n.k === 'neg') t = '-' + calcPrint(n.a);
  else if (n.k === 'not') t = '!' + calcPrint(n.a);
  else if (n.k === 'typeof') t = 'typeof ' + calcPrint(n.a);
  else t = '…';
  return n.p && !isLitN(n) ? '(' + t + ')' : t;
}
function calcSubst(n, env) {
  if (!n) return n;
  if (n.k === 'ref') return n.path.length === 1 && Object.prototype.hasOwnProperty.call(env, n.path[0]) ? litOf(env[n.path[0]]) : n;
  if (n.k === 'bin') return Object.assign({}, n, { a: calcSubst(n.a, env), b: calcSubst(n.b, env) });
  if (n.k === 'neg' || n.k === 'not' || n.k === 'typeof') return Object.assign({}, n, { a: calcSubst(n.a, env) });
  return n;
}
// Один шаг: первое вычислимое место в порядке JavaScript (слева направо, глубже — раньше).
function calcStep(n) {
  if (!n || isLitN(n)) return null;
  if (n.k === 'bin') {
    if (!isLitN(n.a)) { const a = calcStep(n.a); return a ? Object.assign({}, n, { a }) : null; }
    if (!isLitN(n.b)) { const b = calcStep(n.b); return b ? Object.assign({}, n, { b }) : null; }
    return litOf(jsOp(n.op, n.a.k === 'und' ? undefined : n.a.v, n.b.k === 'und' ? undefined : n.b.v));
  }
  if (n.k === 'neg' || n.k === 'not' || n.k === 'typeof') {
    if (!isLitN(n.a)) { const a = calcStep(n.a); return a ? Object.assign({}, n, { a }) : null; }
    const v = n.a.k === 'und' ? undefined : n.a.v;
    return litOf(n.k === 'neg' ? -v : n.k === 'not' ? !v : typeof v);
  }
  return null;
}
// Шаги главного выражения строки; mem — «Память» до этой строки. Нет действий — пустой список.
function jsCalc(line, mem) {
  let st;
  try { st = jsParseLine(line); } catch (e) { return []; }
  const s0 = st && st[0];
  if (!s0) return [];
  let node = null;
  if (s0.k === 'call' && s0.args.length === 1) node = s0.args[0];
  else if (s0.k === 'decl') node = s0.init;
  else if (s0.k === 'set') node = s0.op ? { k: 'bin', op: s0.op, a: { k: 'ref', path: [s0.name] }, b: s0.val } : s0.val;
  if (!node || isLitN(node) || node.k === 'ref' && !(mem || []).some((b) => b.name === node.path[0])) return [];
  const env = {};
  (mem || []).forEach((b) => { env[b.name] = b.val; });
  const steps = [calcPrint(node)];
  let cur = calcSubst(node, env);
  if (calcPrint(cur) !== steps[0]) steps.push(calcPrint(cur));
  for (let g = 0; g < 12; g += 1) {
    const nx = calcStep(cur);
    if (!nx) break;
    cur = nx; steps.push(calcPrint(cur));
  }
  return steps.length > 1 ? steps : [];
}
// Шаги строки n (с 1) по результату jsTrace: «Память» до неё.
const calcAt = (code, tr, n) => (n ? jsCalc(code[n - 1], n > 1 && tr && tr.mem ? tr.mem[n - 2] || [] : []) : []);
const J4_CALC = L3('Hisob', 'Расчёт', 'Calculation');
function JsCalc({ steps, cls, still }) {
  const pick = usePick();
  const list = steps || [];
  const sig = list.join('|');
  const [k, setK] = useState(still ? list.length : 1);
  useEffect(() => {
    if (still || reduceMotion()) { setK(list.length); return undefined; }
    setK(1);
    let i = 1;
    const t = setInterval(() => { i += 1; setK(i); if (i >= list.length) clearInterval(t); }, 700);
    return () => clearInterval(t);
  }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className={'j4-calc' + (list.length ? '' : ' is-empty') + (cls ? ' ' + cls : '')} translate="no" aria-live="polite">
      <span className="j4-calc-h">{pick(J4_CALC)}</span>
      <div className="j4-calc-row">
        {list.slice(0, k).map((t, i) => (
          <span key={i + ':' + t} className="j4-calc-g">
            {i > 0 ? <i className="j4-calc-arr" aria-hidden="true">→</i> : null}
            <code className={'j4-calc-st kz-a-drop' + (i === list.length - 1 ? ' is-res' : '') + (i === k - 1 ? ' is-cur' : '')}>{jsParts(t)}</code>
          </span>
        ))}
        {!list.length ? <span className="j4-calc-empty">…</span> : null}
      </div>
    </div>
  );
}
