// =============================================================================
// ДВИЖОК УРОКА 13 КУРСА JAVASCRIPT «Функции: создание и вызов» — копия движка урока 12 (tools/js6b/j6b-engine.jsx)
// + функции (общее решение методиста и редактора, docs/resheniya-js/urok-13, раздел 5 черновика методиста):
//   • лексер: function и return — ключевые слова; имя перед «(» — цветом функции;
//   • объявление function имя(параметры) { … } с ошибками Chrome (нет имени, нет скобок, «;» после скобок, нет «}»);
//     return вне функции — «Illegal return statement»;
//   • функции верхнего уровня регистрируются до запуска (как в JS); коробка в «Памяти» появляется на шаге создания или
//     на первом вызове; повтор let и function с одним именем — «already been declared»;
//   • вызов: шаг вызова { call } → строки блока { inFn, depth } → шаг возврата { ret }; кадр вызова (параметры и let
//     внутри функции — задел уроков 14–15), глубина больше 50 — RangeError; console.log(имя) — «ƒ имя()»;
//   • traceView: сколько раз функция вернулась (метка у заголовка), строка вызова, пока JavaScript в блоке (j7-call),
//     шаг возврата (j7-ret), блок ещё не вызванной функции — серый (j7-wait); коробка функции горит, пока внутри.
// Прежнее (урок 12): && и ||.
//   Урок 12 (общее решение методиста и редактора, 04.12.2026):
//   • лексер знает && и || (раньше одиночных знаков), одиночные & и | — побитовые, как в JS (ловит проверка ввода amp);
//   • уровни разбора: … равенство → & → | → && → ||; вычисление ленивое, как в JS: && при ложной левой стороне и || при
//     истинной возвращают левую, правую не считают (значение — как в JS, if проверяет истинность);
//   • «Расчёт» по сторонам (cStep): сначала левая сторона, потом решение — правая считается или становится серой
//     «so'ralmadi» (метки \u0001…\u0002 в строке шага); небулев итог — с пометкой UI.truthy / UI.falsy;
//   • withVals — замена нескольких let сразу; runSet2 — прогоны по наборам значений; sidesOf — левая, правая, итог условия;
//   • RunTable2 — таблица прогонов «значения · левая · правая · итог · консоль».
// Прежнее (урок 11):
//   Новое (общее решение методиста и редактора, 02.12.2026):
//   • у строки «} else if (…) {» свой шаг с условием (cond), номер строки — строка else;
//   • unchecked — строки условий else if ниже первого true: их вопрос «не задавался» (класс j6-unasked, серая метка
//     UI.unchecked вместо true / false; строка не зачёркнута, блоки под ней гаснут, как skip);
//   • condCalc — «Расчёт» условия текущего шага (на строке «не проверялось» он пуст);
//   • runSet — прогоны кода при разных значениях первой строки (let …), RunTable — таблица «значение · нужно · вышло».
// Прежнее (урок 5): скрипт разбирается целиком, if / else и блоки, шаги по очереди (useTraceAnim), ошибки как в Chrome.
// =============================================================================
const JS_Q = (s) => String(s == null ? '' : s).replace(/[“”„«»]/g, '"').replace(/[‘’]/g, "'");
const ID_RE = /^[\p{L}_$][\p{L}\p{N}_$]*/u;
const JS_KW = { let: 1, const: 1, var: 1 };
const JS_CTL = { if: 1, else: 1 };
const JS_LIT = { true: 1, false: 1, typeof: 1 };
const JS_FN = { function: 'fn', return: 'ret' };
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
      if (!tolerant && ID_RE.test(s.slice(i + num[0].length))) throw { syn: 'Invalid or unexpected token' };
      out.push({ t: 'num', v: num[0], val: Number(num[0]) }); i += num[0].length; continue;
    }
    const id = ID_RE.exec(s.slice(i));
    if (id) { const w = id[0]; out.push({ t: JS_KW[w] ? 'kw' : JS_CTL[w] ? 'ctl' : JS_FN[w] ? JS_FN[w] : JS_LIT[w] ? (w === 'typeof' ? 'tof' : 'bool') : 'id', v: w }); i += w.length; continue; }
    const op = /^(===|!==|==|!=|>=|<=|&&|\|\||[.(),;+\-*\/%=<>!{}&|])/.exec(s.slice(i));
    if (op) { out.push({ t: 'p', v: op[1] }); i += op[1].length; continue; }
    if (tolerant) { out.push({ t: 'bad', v: ch }); i += 1; continue; }
    throw { syn: 'Invalid or unexpected token' };
  }
  return out;
}
const tokDesc = (k) => (!k ? null : k.t === 'id' ? "Unexpected identifier '" + k.v + "'" : k.t === 'str' ? 'Unexpected string' : k.t === 'num' ? 'Unexpected number' : "Unexpected token '" + k.v + "'");
// Короткое последнее слово ошибки ('x', ===) не отрывается на новую строку консоли (UX-прогон 02.12.2026).
const noOrphan = (t) => String(t).replace(/ (?=\S{1,8}$)/, '\u00a0');
// Разбор списка лексем (у каждой — номер строки ln). Бросает { syn, ln } при синтаксической ошибке.
function jsParse(ts, lastLn) {
  let i = 0;
  let fnDepth = 0;
  const peek = (d) => ts[i + (d || 0)], next = () => ts[i++];
  const isP = (k, v) => !!k && k.t === 'p' && k.v === v;
  const fail = (msg, k) => { throw { syn: msg, ln: k ? k.ln : lastLn }; };
  const want = (v) => { const c = next(); if (!c) fail('Unexpected end of input'); if (!isP(c, v)) fail(tokDesc(c), c); return c; };
  // Уровни, как в JS: присваивание → равенство → сравнение → + - → * / % → унарные.
  const expr = () => {
    const k = peek();
    if (k && k.t === 'id' && isP(peek(1), '=')) { next(); next(); return { k: 'set', name: k.v, val: expr(), ret: true }; }
    return or();
  };
  const binLevel = (ops, sub) => () => {
    let left = sub();
    while (peek() && peek().t === 'p' && ops.indexOf(peek().v) >= 0 && !isP(peek(1), '=')) { const op = next().v; left = { k: 'bin', op, a: left, b: sub() }; }
    return left;
  };
  const term = () => {
    const k = next();
    if (!k) fail('Unexpected end of input');
    if (k.t === 'num') return { k: 'num', v: k.val };
    if (k.t === 'str') return { k: 'str', v: k.val };
    if (k.t === 'bool') return { k: 'bool', v: k.v === 'true' };
    if (k.t === 'tof') return { k: 'typeof', a: term() };
    if (k.t === 'p' && k.v === '-') return { k: 'neg', a: term() };
    if (k.t === 'p' && k.v === '!') return { k: 'not', a: term() };
    if (k.t === 'p' && k.v === '(') { const e = expr(); const c = next(); if (!c) fail('Unexpected end of input'); if (!isP(c, ')')) fail(tokDesc(c), c); return Object.assign({}, e, { p: true }); }
    if (k.t === 'kw' || k.t === 'ctl' || k.t === 'fn' || k.t === 'ret') fail("Unexpected token '" + k.v + "'", k);
    if (k.t === 'id') {
      let node = { k: 'ref', path: [k.v] };
      while (peek() && isP(peek(), '.')) { next(); const m = next(); if (!m || (m.t !== 'id' && m.t !== 'kw' && m.t !== 'ctl')) fail(m ? tokDesc(m) : 'Unexpected end of input', m); node.path.push(m.v); }
      if (peek() && isP(peek(), '(')) {
        next();
        const args = [];
        if (peek() && isP(peek(), ')')) next();
        else {
          for (;;) {
            args.push(expr());
            const c = peek();
            if (!c) fail('missing ) after argument list');
            if (isP(c, ',')) { next(); continue; }
            if (isP(c, ')')) { next(); break; }
            fail('missing ) after argument list', c);
          }
        }
        node = { k: 'call', fn: node, args };
      }
      return node;
    }
    fail(tokDesc(k), k);
    return null;
  };
  const mul = binLevel(['*', '/', '%'], term);
  const add = binLevel(['+', '-'], mul);
  const rel = binLevel(['>', '<', '>=', '<='], add);
  const eq = binLevel(['===', '!==', '==', '!='], rel);
  const band = binLevel(['&'], eq);
  const bor = binLevel(['|'], band);
  const and = binLevel(['&&'], bor);
  const or = binLevel(['||'], and);
  // Конец простого оператора: «;», «}», конец скрипта или новая строка (как автоматическая «;» в JS).
  const endStmt = () => {
    const c = peek();
    if (!c) return;
    if (isP(c, ';')) { next(); return; }
    if (isP(c, '}')) return;
    const prev = ts[i - 1];
    if (prev && c.ln !== prev.ln) return;
    fail(tokDesc(c), c);
  };
  const block = () => {
    const open = want('{');
    const body = [];
    for (;;) {
      const c = peek();
      if (!c) fail('Unexpected end of input');
      if (isP(c, '}')) { next(); return { body, from: open.ln, to: c.ln }; }
      if (isP(c, ';')) { next(); continue; }
      stmt().forEach((x) => body.push(x));
    }
  };
  const branch = () => (isP(peek(), '{') ? block() : (() => { const s = stmt(); return { body: s, from: s[0] ? s[0].ln : null, to: s[0] ? s[0].ln : null }; })());
  // Возвращает список операторов (let a = 1, b = 2 — два).
  const stmt = () => {
    const k = peek();
    const ln = k.ln;
    // Урок 13: function имя(параметры) { блок } — ошибки как в Chrome.
    if (k.t === 'fn') {
      next();
      const nm = next();
      if (!nm) fail('Unexpected end of input');
      if (isP(nm, '(') || isP(nm, '{')) fail('Function statements require a function name', nm);
      if (nm.t !== 'id') fail(tokDesc(nm), nm);
      const op = next();
      if (!op) fail('Unexpected end of input');
      if (!isP(op, '(')) fail(tokDesc(op), op);
      const params = [];
      if (peek() && isP(peek(), ')')) next();
      else {
        for (;;) {
          const a = next();
          if (!a) fail('Unexpected end of input');
          if (a.t !== 'id') fail(tokDesc(a), a);
          params.push(a.v);
          const c = next();
          if (!c) fail('Unexpected end of input');
          if (isP(c, ',')) continue;
          if (isP(c, ')')) break;
          fail(tokDesc(c), c);
        }
      }
      const c = peek();
      if (!c) fail('Unexpected end of input');
      if (!isP(c, '{')) fail(tokDesc(c), c);
      fnDepth += 1;
      const b = block();
      fnDepth -= 1;
      return [{ k: 'fn', name: nm.v, params, body: b.body, ln, to: b.to }];
    }
    if (k.t === 'ret') {
      next();
      if (!fnDepth) fail('Illegal return statement', k);
      const c = peek();
      const val = !c || isP(c, ';') || isP(c, '}') || c.ln !== k.ln ? null : expr();
      endStmt();
      return [{ k: 'ret', val, ln }];
    }
    if (k.t === 'ctl') {
      next();
      if (k.v === 'else') fail("Unexpected token 'else'", k);
      want('(');
      if (peek() && isP(peek(), ')')) fail("Unexpected token ')'", peek());
      const cond = expr();
      const c = next();
      if (!c) fail('Unexpected end of input');
      if (!isP(c, ')')) fail(tokDesc(c), c);
      if (!peek()) fail('Unexpected end of input');
      const body = branch();
      let alt = null, elseLn = null;
      let elif = false;
      if (peek() && peek().t === 'ctl' && peek().v === 'else') {
        elseLn = next().ln; if (!peek()) fail('Unexpected end of input');
        elif = peek().t === 'ctl' && peek().v === 'if';
        alt = branch();
        if (elif) alt.elif = true;
      }
      return [{ k: 'if', ln, cond, body, alt, elseLn }];
    }
    if (isP(k, '{')) { const b = block(); return [{ k: 'block', ln, body: b }]; }
    if (isP(k, '}')) fail("Unexpected token '}'", k);
    let out;
    if (k.t === 'kw') {
      next();
      const nm = next();
      if (!nm) fail('Unexpected end of input');
      if (nm.t === 'kw') fail(nm.v === 'let' ? 'let is disallowed as a lexically bound name' : "Unexpected token '" + nm.v + "'", nm);
      if (nm.t !== 'id') fail(nm.t === 'str' ? 'Unexpected string' : tokDesc(nm), nm);
      out = [];
      let name = nm;
      for (;;) {
        const c = peek();
        if (!c || isP(c, ';') || isP(c, '}') || c.ln !== name.ln) {
          if (k.v === 'const') fail('Missing initializer in const declaration', c && c.ln === name.ln ? c : name);
          out.push({ k: 'decl', kind: k.v, name: name.v, init: null, ln }); break;
        }
        if (!isP(c, '=')) fail(tokDesc(c), c);
        next();
        out.push({ k: 'decl', kind: k.v, name: name.v, init: expr(), ln });
        if (isP(peek(), ',')) { next(); const t = peek(); if (!t || t.t !== 'id') fail(t ? tokDesc(t) : 'Unexpected end of input', t); name = next(); continue; }
        break;
      }
    } else if (k.t === 'id' && isP(peek(1), '=')) { next(); next(); out = [{ k: 'set', name: k.v, val: expr(), ln }]; }
    else if (k.t === 'id' && peek(1) && peek(1).t === 'p' && ['+', '-', '*', '/', '%'].indexOf(peek(1).v) >= 0 && isP(peek(2), '=')) { next(); const op = next().v; next(); out = [{ k: 'set', name: k.v, op, val: expr(), ln }]; }
    else if (k.t === 'id' && isP(peek(1), '+') && isP(peek(2), '+')) { next(); next(); next(); out = [{ k: 'set', name: k.v, op: '+', val: { k: 'num', v: 1 }, ln }]; }
    else if (k.t === 'id' && isP(peek(1), '-') && isP(peek(2), '-')) { next(); next(); next(); out = [{ k: 'set', name: k.v, op: '-', val: { k: 'num', v: 1 }, ln }]; }
    else {
      const e = expr();
      if (isP(peek(), '=')) fail('Invalid left-hand side in assignment', peek());
      out = [Object.assign(e, { ln })];
    }
    endStmt();
    return out;
  };
  const prog = [];
  while (i < ts.length) {
    if (isP(peek(), ';')) { next(); continue; }
    stmt().forEach((x) => prog.push(x));
  }
  return prog;
}
// Лексемы всех строк с номерами строк.
function jsTokens(lines) {
  const ts = [];
  lines.forEach((src, j) => {
    let lx;
    try { lx = jsLex(src); } catch (e) { throw { syn: e.syn, ln: j + 1 }; }
    lx.filter((k) => k.t !== 'cm').forEach((k) => { k.ln = j + 1; ts.push(k); });
  });
  return ts;
}
// Одна строка — список операторов (для «Расчёта»).
function jsParseLine(src) { return jsParse(jsTokens([src]), 1); }
// Значение для вывода: строка — как есть, число — по-JS.
const jsShow = (v) => (typeof v === 'number' ? String(v) : v === undefined ? 'undefined' : v && v.$user ? 'ƒ ' + v.$user.name + '()' : String(v));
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
  if (op === '&') return a & b; // eslint-disable-line no-bitwise
  if (op === '|') return a | b; // eslint-disable-line no-bitwise
  const x = Number(a), y = Number(b);
  return op === '-' ? x - y : op === '*' ? x * y : op === '%' ? x % y : x / y;
};
// Урок 13: имя ищется в кадре текущего вызова (параметры, let внутри функции), потом — в общей «Памяти».
const varOf = (ctx, name) => {
  const fs = ctx.fstack || [];
  for (let j = fs.length - 1; j >= 0; j -= 1) if (fs[j].env[name]) return fs[j].env[name];
  return ctx.env[name];
};
function jsEval(n, ctx, line) {
  if (n.k === 'num' || n.k === 'str' || n.k === 'bool') return n.v;
  if (n.k === 'typeof') {
    if (n.a.k === 'ref' && n.a.path.length === 1 && !varOf(ctx, n.a.path[0]) && n.a.path[0] !== 'console' && n.a.path[0] !== 'alert') return 'undefined';
    const v = jsEval(n.a, ctx, line);
    return v && typeof v === 'object' ? (v.$fn || v.$user ? 'function' : 'object') : typeof v;
  }
  if (n.k === 'neg') return -jsEval(n.a, ctx, line);
  if (n.k === 'not') return !jsEval(n.a, ctx, line);
  if (n.k === 'bin' && (n.op === '&&' || n.op === '||')) {
    const a = jsEval(n.a, ctx, line);
    if (n.op === '&&' ? !a : a) return a; // ленивое вычисление: правая сторона не считается
    return jsEval(n.b, ctx, line);
  }
  if (n.k === 'bin') return jsOp(n.op, jsEval(n.a, ctx, line), jsEval(n.b, ctx, line));
  if (n.k === 'ref') {
    const p = n.path;
    const v = varOf(ctx, p[0]);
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
    if (f && f.$user) return jsCallUser(f.$user, n.args.map((a) => jsEval(a, ctx, line)), ctx, line);
    if (!f || !f.$fn) throw { rt: 'TypeError: ' + n.fn.path.join('.') + ' is not a function' };
    const vals = n.args.map((a) => jsEval(a, ctx, line));
    if (f.$fn === 'log') ctx.out.push({ type: 'log', text: vals.map(jsShow).join(' '), num: vals.length === 1 && (typeof vals[0] === 'number' || typeof vals[0] === 'boolean'), line, st: ctx.steps.length });
    else ctx.out.push({ type: 'alert', text: jsShow(vals[0]), line, st: ctx.steps.length });
    return undefined;
  }
  if (n.k === 'decl') {
    const v = varOf(ctx, n.name);
    v.val = n.init ? jsEval(n.init, ctx, line) : undefined;
    v.init = true; ctx.ch[n.name] = 'nw';
    return undefined;
  }
  if (n.k === 'set') {
    const v = varOf(ctx, n.name);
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
// Коробка функции видна с шага создания или первого вызова (hid до того); горит (on), пока JavaScript в её блоке.
const memSnap = (ctx) => ctx.order.filter((k) => ctx.env[k].init && !ctx.env[k].hid).map((k) => ({ name: k, kind: ctx.env[k].kind, val: ctx.env[k].val, ch: ctx.ch[k] === 'ch', nw: ctx.ch[k] === 'nw', on: (ctx.fstack || []).some((f) => f.name === k) }));
// Вызов функции урока: шаг вызова → блок в своём кадре → шаг возврата (return — значение возврата, задел урока 15).
const declsIn = (list, acc) => { const out = acc || []; (list || []).forEach((s) => { if (s.k === 'decl') out.push(s); if (s.k === 'if') { declsIn(s.body.body, out); if (s.alt) declsIn(s.alt.body, out); } if (s.k === 'block') declsIn(s.body.body, out); }); return out; };
function jsCallUser(node, vals, ctx, line) {
  if ((ctx.fstack || []).length >= 50) throw { rt: 'RangeError: Maximum call stack size exceeded' };
  const fr = { name: node.name, env: {}, line };
  node.params.forEach((pn, j) => { fr.env[pn] = { kind: 'param', val: vals[j], init: true }; });
  declsIn(node.body).forEach((s) => { fr.env[s.name] = { kind: s.kind, val: undefined, init: false }; });
  const g = ctx.env[node.name];
  if (g && g.hid) { g.hid = false; ctx.ch[node.name] = 'nw'; }
  ctx.fstack.push(fr);
  ctx.steps.push({ line, call: node.name, depth: ctx.fstack.length, mem: memSnap(ctx) });
  let ret;
  try { ctx.run(node.body); } catch (e) { if (e && e.$ret) ret = e.val; else throw e; }
  ctx.fstack.pop();
  ctx.ch = {};
  ctx.cur = line;
  ctx.steps.push({ line, ret: node.name, val: ret, depth: ctx.fstack.length + 1, mem: memSnap(ctx) });
  return ret;
}
// Номера строк всех операторов ветки (и вложенных).
function stLines(list, acc) {
  const out = acc || [];
  (list || []).forEach((s) => {
    if (out.indexOf(s.ln) < 0) out.push(s.ln);
    if (s.k === 'if') { stLines(s.body.body, out); if (s.alt) stLines(s.alt.body, out); if (s.elseLn && out.indexOf(s.elseLn) < 0) out.push(s.elseLn); }
    if (s.k === 'block') stLines(s.body.body, out);
    if (s.k === 'fn') stLines(s.body, out);
  });
  return out;
}
// Строки условий else if ниже этого if (вся цепочка вниз).
function elifLines(s, acc) {
  const out = acc || [];
  if (s && s.alt && s.alt.elif && s.alt.body[0] && s.alt.body[0].k === 'if') { const n = s.alt.body[0]; out.push(n.ln); elifLines(n, out); }
  return out;
}
// Выполнить скрипт (массив строк). Номер строки — с 1.
function jsTrace(lines, file) {
  const f = file || 'script.js';
  let prog;
  try { prog = jsParse(jsTokens(lines), Math.max(1, lines.length)); } catch (e) {
    if (e && e.syn) return { items: [{ type: 'err', text: 'Uncaught SyntaxError: ' + e.syn, line: e.ln || 1, file: f, st: 0 }], steps: [], mem: [], n: 0, syn: true, fns: [] };
    throw e;
  }
  // Объявления let / const видны сразу во всём скрипте; повтор имени — синтаксическая ошибка (скрипт не запускается).
  const ctx = { env: {}, order: [], out: [], ch: {}, steps: [], fstack: [] };
  const decls = [];
  const walk = (list) => (list || []).forEach((s) => { if (s.k === 'decl') decls.push(s); if (s.k === 'if') { walk(s.body.body); if (s.alt) walk(s.alt.body); } if (s.k === 'block') walk(s.body.body); });
  walk(prog);
  // Урок 13: функции верхнего уровня известны до запуска (как в JS); коробка — с шага создания или первого вызова.
  const fns = prog.filter((s) => s.k === 'fn').map((s) => ({ name: s.name, ln: s.ln, to: s.to }));
  const dupErr = (s) => ({ items: [{ type: 'err', text: "Uncaught SyntaxError: Identifier '" + s.name + "' has already been declared", line: s.ln, file: f, st: 0 }], steps: [], mem: [], n: 0, syn: true, fns: [] });
  for (const s of prog) {
    if (s.k !== 'fn') continue;
    if (!ctx.env[s.name]) ctx.order.push(s.name);
    ctx.env[s.name] = { kind: 'function', val: { $user: s }, init: true, hid: true };
  }
  for (const s of decls) {
    if (ctx.env[s.name]) return dupErr(s);
    ctx.env[s.name] = { kind: s.kind, val: undefined, init: false };
    ctx.order.push(s.name);
  }
  // Шаг: строка, «Память» после неё. Несколько операторов одной строки — один шаг. Внутри функции — inFn и depth.
  const step = (ln, extra) => {
    const last = ctx.steps[ctx.steps.length - 1];
    const fs = ctx.fstack;
    const fx = fs.length ? { inFn: fs[fs.length - 1].name, depth: fs.length } : {};
    if (!extra && last && last.line === ln && last.cond == null && !last.call && !last.fnDecl && (last.inFn || null) === (fx.inFn || null)) { last.mem = memSnap(ctx); return; }
    ctx.steps.push(Object.assign({ line: ln, mem: memSnap(ctx) }, fx, extra || {}));
  };
  const run = (list) => {
    for (const s of list) {
      if (s.k === 'fn') {
        ctx.ch = {}; ctx.cur = s.ln;
        const g = ctx.env[s.name];
        if (!g || g.val.$user !== s) { if (!g) ctx.order.push(s.name); ctx.env[s.name] = { kind: 'function', val: { $user: s }, init: true }; }
        if (ctx.env[s.name].hid) ctx.env[s.name].hid = false;
        ctx.ch[s.name] = 'nw';
        step(s.ln, { fnDecl: s.name });
        continue;
      }
      if (s.k === 'ret') {
        ctx.ch = {}; ctx.cur = s.ln;
        const v = s.val ? jsEval(s.val, ctx, s.ln) : undefined;
        step(s.ln, { retVal: true });
        throw { $ret: true, val: v };
      }
      if (s.k === 'if') {
        ctx.ch = {}; ctx.cur = s.ln;
        const v = !!jsEval(s.cond, ctx, s.ln);
        // Цепочка else if: при true вопросы ниже не задаются — их строки «не проверялось», а не «пропущено».
        const unchecked = v ? elifLines(s) : [];
        const skip = (v ? (s.alt ? stLines(s.alt.body) : []) : stLines(s.body.body)).filter((x) => unchecked.indexOf(x) < 0);
        step(s.ln, { cond: v, skip, unchecked });
        if (v) run(s.body.body); else if (s.alt) run(s.alt.body);
        continue;
      }
      if (s.k === 'block') { run(s.body.body); continue; }
      const last = ctx.steps[ctx.steps.length - 1];
      if (!(last && last.line === s.ln && last.cond == null)) ctx.ch = {};
      ctx.cur = s.ln;
      jsEval(s, ctx, s.ln);
      step(s.ln);
    }
  };
  ctx.run = run;
  try { run(prog); } catch (e) {
    if (e && e.rt) {
      const ln = e.ln || (ctx.cur || 0);
      ctx.out.push({ type: 'err', text: 'Uncaught ' + e.rt, line: ln, file: f, st: ctx.steps.length });
      ctx.steps.push({ line: ln, mem: memSnap(ctx), err: true });
      return { items: ctx.out, steps: ctx.steps, mem: ctx.steps.map((x) => x.mem), n: ctx.steps.length, fns };
    }
    throw e;
  }
  return { items: ctx.out, steps: ctx.steps, mem: ctx.steps.map((x) => x.mem), n: ctx.steps.length, fns };
}
const jsRun = (lines, file) => jsTrace(lines, file).items;
const jsErr = (items) => (items || []).find((x) => x.type === 'err') || null;
const jsLogs = (items) => (items || []).filter((x) => x.type === 'log').map((x) => x.text);
const memVal = (tr, name) => { const m = tr && tr.mem && tr.mem[tr.mem.length - 1]; const b = m && m.find((x) => x.name === name); return b ? b : null; };
// Строки, которые выполнились (по шагам).
const ranLines = (tr) => (tr && tr.steps ? tr.steps.map((s) => s.line).filter((x, i, a) => a.indexOf(x) === i) : []);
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
    else if (k.t === 'kw' || k.t === 'ctl' || k.t === 'bool' || k.t === 'tof' || k.t === 'fn' || k.t === 'ret') c = 'j2-kw';
    else if (k.t === 'p') c = 'j1-punc';
    else if (k.t === 'bad') c = 'j1-bad';
    else if (k.t === 'id' && prev && prev.v === '.') c = 'j1-fn';
    else if (k.t === 'id' && (k.v === 'console' || k.v === 'alert')) c = 'j1-obj';
    else if (k.t === 'id' && ts[j + 1] && ts[j + 1].t === 'p' && ts[j + 1].v === '(') c = 'j1-fn';
    else if (k.t === 'id') c = 'j2-var';
    const on = lit && (lit === k.v || (lit === 'str' && k.t === 'str') || (lit === 'val' && (k.t === 'str' || k.t === 'num')));
    out.push(<span key={'t' + j} className={c + (on ? ' is-cur' : '')}>{k.v}</span>);
    if (k.sp) out.push(' ');
  });
  return out;
}
// Отступ строки (по 2 пробела) — сдвиг в редакторе; сам текст — без пробелов слева.
const indOf = (text) => Math.floor((/^ */.exec(text)[0].length) / 2);
const jsL = (k, d, text, extra, lit) => codeLine(k, jsParts(String(text).trim(), lit), Object.assign({ d: d || indOf(text), cls: 'j1-line' }, extra || {}));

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

// ── ВЫПОЛНЕНИЕ ПО ШАГАМ: шаги загораются по очереди; строка if показывает ответ условия (true / false), строки
// пропущенной ветки гаснут, вывод и «Память» меняются в тот же миг. Синтаксическая ошибка — не выполняется ничего.
// tr — результат jsTrace; key — что-то, что меняется при новом запуске (иначе — по содержимому).
function traceView(T, k) {
  const steps = T.steps || [];
  const n = steps.length;
  const c = Math.min(k, n);
  const past = {}, skip = {}, cond = {}, unasked = {};
  for (let j = 0; j < c; j += 1) {
    const s = steps[j];
    if (j < c - 1 || k > n) past[s.line] = 1;
    if (s.cond != null) { cond[s.line] = s.cond; (s.skip || []).forEach((x) => { skip[x] = 1; }); (s.unchecked || []).forEach((x) => { unasked[x] = 1; }); }
  }
  // Урок 13: функции — сколько раз вернулись (метка у заголовка), начат ли первый вызов, создана ли, строка вызова,
  // пока JavaScript в блоке (стек вызовов), шаг возврата; блок ещё не вызванной функции — серый (wait).
  const calls = {}, started = {}, made = {}, stack = [];
  let retAt = null;
  for (let j = 0; j < c; j += 1) {
    const s = steps[j];
    if (s.fnDecl) made[s.fnDecl] = 1;
    if (s.call) { started[s.call] = 1; made[s.call] = 1; stack.push(s.line); }
    if (s.ret) { calls[s.ret] = (calls[s.ret] || 0) + 1; stack.pop(); }
  }
  const curS = c && k <= n ? steps[c - 1] : null;
  if (curS && curS.ret) retAt = curS.line;
  const heads = {}, wait = {};
  (T.fns || []).forEach((fn) => {
    heads[fn.ln] = { name: fn.name, n: calls[fn.name] || 0, made: !!made[fn.name] };
    if (!started[fn.name]) for (let x = fn.ln + 1; x < fn.to; x += 1) wait[x] = 1;
  });
  const err = T.items.find((x) => x.type === 'err');
  const errIn = err && (T.syn || err.st < c);
  return {
    cur: k > n || !c ? null : steps[c - 1].line,
    k: c,
    past, skip, cond, unasked,
    calls, heads, wait, retAt,
    callAt: stack.length && k <= n ? stack[stack.length - 1] : null,
    shown: T.syn ? T.items : T.items.filter((x) => x.st < c),
    errLine: errIn ? err.line : null,
    mem: c > 0 ? steps[c - 1].mem || [] : [],
    fresh: k <= n
  };
}
function useTraceAnim(tr, key) {
  const T = tr || { items: [], steps: [], n: 0 };
  const sig = (key != null ? key + '#' : '') + T.n + '|' + T.items.map((x) => x.type + ':' + x.line + ':' + x.text).join('|') + '|' + (T.steps || []).map((x) => x.line + (x.cond != null ? String(x.cond) : '')).join(',');
  const last = T.n;
  const [cur, setCur] = useState(99);
  useEffect(() => {
    if (!last || T.syn || reduceMotion()) { setCur(99); return undefined; }
    setCur(0);
    let k = 0;
    const t = setInterval(() => { k += 1; setCur(k); if (k > last) clearInterval(t); }, 560);
    return () => clearInterval(t);
  }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps
  return traceView(T, cur > last ? 99 : cur);
}
// Класс строки кода по ходу выполнения (n — номер строки с 1).
const execCls = (A, n) => (!A ? '' : (A.errLine === n ? ' is-err-line' : A.cur === n ? ' is-exec' : A.unasked && A.unasked[n] ? ' j6-unasked' : A.skip && A.skip[n] ? ' j5-skip' : A.wait && A.wait[n] ? ' j7-wait' : A.past && A.past[n] ? ' is-past' : '')
  + (A.cond && A.cond[n] === true ? ' j5-ct' : A.cond && A.cond[n] === false ? ' j5-cf' : '')
  + (A.callAt === n && A.cur !== n ? ' j7-call' : '') + (A.retAt === n ? ' j7-ret' : ''));
// Консоль отдельно от страницы (DevTools → Console).
function JsOut({ anim, items, empty }) {
  const shown = anim ? anim.shown : items;
  return <div className="j1-concard"><JsConsole items={shown} empty={empty} /></div>;
}

// ── «ПАМЯТЬ»: коробки переменных. Имя — на ярлыке, значение — внутри (строка в кавычках, число — как есть), у const —
// замок. Новая коробка выезжает, новое значение падает в коробку, старое — гаснет.
const J2_LOCK = <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor" /><path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>;
const memShow = (v) => (typeof v === 'string' ? '"' + v + '"' : v === undefined ? 'undefined' : v && v.$user ? 'ƒ' : String(v));
function JsMem({ mem, lit, title, empty, cls }) {
  const pick = usePick();
  const list = mem || [];
  return (
    <div className={'j2-mem' + (cls ? ' ' + cls : '')} translate="no">
      <div className="j2-mem-h"><i aria-hidden="true" />{pick(title || UI.mem)}</div>
      <div className="j2-mem-row">
        {list.map((b) => (
          b.kind === 'function' ? (
            <div key={b.name} className={'j2-box j3-box j7-fbox is-t-function' + (b.nw ? ' is-new' : '') + (b.on ? ' is-on' : '') + (lit === b.name ? ' is-lit' : '')}>
              <span className="j2-box-n">{b.name}</span>
              <b className="j2-box-v j7-fv">ƒ</b>
              <span className="j3-type">function</span>
            </div>
          ) : (
          <div key={b.name} className={'j2-box j3-box is-' + b.kind + ' is-t-' + (b.emp ? 'emp' : typeof b.val) + (b.nw ? ' is-new' : '') + (b.ch ? ' is-ch' : '') + (lit === b.name ? ' is-lit' : '')}>
            <span className="j2-box-n">{b.kind === 'const' ? J2_LOCK : null}{b.name}</span>
            {b.emp ? <b className="j2-box-v is-emp" aria-hidden="true" /> : <b key={memShow(b.val)} className={'j2-box-v' + (typeof b.val === 'string' ? ' is-str' : typeof b.val === 'number' ? ' is-num' : typeof b.val === 'boolean' ? ' is-bool' : ' is-und')}>{memShow(b.val)}</b>}
            {!b.emp ? <span className="j3-type">{typeof b.val}</span> : null}
            {b.kind !== 'global' ? <em>{b.kind}</em> : null}
          </div>)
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
const CALC_SKIP_A = '\u0001', CALC_SKIP_B = '\u0002';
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
  else if (n.k === 'skip') return CALC_SKIP_A + calcPrint(n.a) + CALC_SKIP_B;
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
// ── «РАСЧЁТ» ПО СТОРОНАМ (урок 12): && и || — как в JS: сначала левая сторона (имена → значения → действия);
// когда она стала значением — решение: при «false &&» и «true ||» правая сторона серая «so'ralmadi» (узел skip),
// иначе её имена сразу становятся значениями. Итог — значение решающей стороны (как в JS).
const CALC_LOGIC = { '&&': 1, '||': 1 };
const isLogicN = (n) => !!n && n.k === 'bin' && !!CALC_LOGIC[n.op];
const hasLogic = (n) => !!n && (isLogicN(n) || (n.k === 'bin' && (hasLogic(n.a) || hasLogic(n.b))) || ((n.k === 'neg' || n.k === 'not' || n.k === 'typeof') && hasLogic(n.a)));
const envHas = (env, k) => Object.prototype.hasOwnProperty.call(env, k);
const hasRefN = (n, env) => !!n && n.k !== 'skip' && ((n.k === 'ref' && n.path.length === 1 && envHas(env, n.path[0])) || (n.k === 'bin' && (hasRefN(n.a, env) || hasRefN(n.b, env))) || ((n.k === 'neg' || n.k === 'not' || n.k === 'typeof') && hasRefN(n.a, env)));
const litVal = (n) => (n.k === 'und' ? undefined : n.v);
const shortOf = (op, v) => (op === '&&' ? !v : !!v);
const openSide = (b, env) => (!hasLogic(b) && hasRefN(b, env) ? calcSubst(b, env) : b);
function cStep(n, env) {
  if (!n || isLitN(n) || n.k === 'skip') return null;
  if (n.k === 'ref') return n.path.length === 1 && envHas(env, n.path[0]) ? litOf(env[n.path[0]]) : null;
  if (isLogicN(n)) {
    if (!isLitN(n.a)) {
      const a = cStep(n.a, env);
      if (!a) return null;
      const o = Object.assign({}, n, { a });
      if (isLitN(a)) { o.dec = true; o.b = shortOf(n.op, litVal(a)) ? { k: 'skip', a: n.b } : openSide(n.b, env); }
      return o;
    }
    if (!n.dec) return Object.assign({}, n, { dec: true, b: shortOf(n.op, litVal(n.a)) ? { k: 'skip', a: n.b } : openSide(n.b, env) });
    if (n.b.k === 'skip') return litOf(litVal(n.a));
    if (!isLitN(n.b)) { const b = cStep(n.b, env); return b ? Object.assign({}, n, { b }) : null; }
    return litOf(litVal(n.b));
  }
  if (!hasLogic(n) && hasRefN(n, env)) return calcSubst(n, env);
  if (n.k === 'bin') {
    if (!isLitN(n.a)) { const a = cStep(n.a, env); return a ? Object.assign({}, n, { a }) : null; }
    if (!isLitN(n.b)) { const b = cStep(n.b, env); return b ? Object.assign({}, n, { b }) : null; }
    return litOf(jsOp(n.op, litVal(n.a), litVal(n.b)));
  }
  if (n.k === 'neg' || n.k === 'not' || n.k === 'typeof') {
    if (!isLitN(n.a)) { const a = cStep(n.a, env); return a ? Object.assign({}, n, { a }) : null; }
    const v = litVal(n.a);
    return litOf(n.k === 'neg' ? -v : n.k === 'not' ? !v : typeof v);
  }
  return null;
}
// Шаги главного выражения строки; mem — «Память» до этой строки. Нет действий — пустой список.
const IF_RE = /^\s*(?:\}\s*)?(?:else\s+)?if\s*\((.*)\)\s*\{?\s*$/;
function jsCalc(line, mem) {
  let st;
  const m = IF_RE.exec(JS_Q(line));
  try { st = jsParseLine(m ? m[1] : line); } catch (e) { return []; }
  const s0 = st && st[0];
  if (!s0) return [];
  let node = null;
  if (m) node = s0; // условие if (…)
  else if (s0.k === 'call' && s0.args.length === 1) node = s0.args[0];
  else if (s0.k === 'decl') node = s0.init;
  else if (s0.k === 'set') node = s0.op ? { k: 'bin', op: s0.op, a: { k: 'ref', path: [s0.name] }, b: s0.val } : s0.val;
  if (!node || isLitN(node) || node.k === 'ref' && !(mem || []).some((b) => b.name === node.path[0])) return [];
  const env = {};
  (mem || []).forEach((b) => { env[b.name] = b.val; });
  const steps = [calcPrint(node)];
  let cur;
  if (hasLogic(node)) {
    // Урок 12: стороны && и || по очереди, правая — после решения левой (или серая «so'ralmadi»).
    cur = node;
    for (let g = 0; g < 16; g += 1) {
      const nx = cStep(cur, env);
      if (!nx) break;
      cur = nx; const t = calcPrint(cur);
      if (t !== steps[steps.length - 1]) steps.push(t);
    }
    return steps.length > 1 ? steps : [];
  }
  cur = calcSubst(node, env);
  if (calcPrint(cur) !== steps[0]) steps.push(calcPrint(cur));
  for (let g = 0; g < 12; g += 1) {
    const nx = calcStep(cur);
    if (!nx) break;
    cur = nx; steps.push(calcPrint(cur));
  }
  return steps.length > 1 ? steps : [];
}
// Шаги «Расчёта» для шага k (с 1) по результату jsTrace: строка шага и «Память» до него.
const calcAt = (code, tr, k) => {
  const st = tr && tr.steps && tr.steps[k - 1];
  if (!st || st.err) return [];
  return jsCalc(code[st.line - 1] || '', k > 1 ? tr.steps[k - 2].mem || [] : []);
};
// Шаги «Расчёта» шага upto или ближайшего раньше, где есть действие.
function lastCalc(code, tr, upto) {
  for (let k = Math.min(upto, tr && tr.n ? tr.n : 0); k >= 1; k -= 1) { const st = calcAt(code, tr, k); if (st.length) return st; }
  return [];
}
const J4_CALC = L3('Hisob', 'Расчёт', 'Calculation');
// Строка шага «Расчёта»: обычные куски — раскраской JS, сторона «so'ralmadi» — серой с меткой UI.unchecked.
function calcPieces(t, pick) {
  const parts = String(t).split(/\u0001([^\u0002]*)\u0002/);
  if (parts.length === 1) return jsParts(t);
  return parts.map((x, i) => (i % 2 ? <span key={'s' + i} className="j6b-skip">{jsParts(x)}<i>{pick(UI.unchecked)}</i></span>
    : <React.Fragment key={'n' + i}>{jsParts(x)}</React.Fragment>));
}
// Небулев итог условия (число, текст) — пометка «true kabi» / «false kabi»: так его видит if.
const truthLab = (t) => (/^-?\d+(\.\d+)?$/.test(t) ? (Number(t) ? UI.truthy : UI.falsy) : /^".*"$/.test(t) ? (t.length > 2 ? UI.truthy : UI.falsy) : t === 'undefined' ? UI.falsy : null);
function JsCalc({ steps, cls, still }) {
  const pick = usePick();
  const list = steps || [];
  const sig = list.join('|');
  const [k, setK] = useState(still ? list.length : 1);
  const rowRef = useRef(null);
  // Урок 12: на телефоне «Расчёт» — одной строкой с прокруткой вбок; последний шаг всегда виден.
  useEffect(() => { const el = rowRef.current; if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = el.scrollWidth; }, [k, sig]);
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
      <div className="j4-calc-row" ref={rowRef}>
        {list.slice(0, k).map((t, i) => (
          <span key={i + ':' + t} className="j4-calc-g">
            {i > 0 ? <i className="j4-calc-arr" aria-hidden="true">→</i> : null}
            <code className={'j4-calc-st kz-a-drop' + (i === list.length - 1 ? ' is-res' : '') + (i === k - 1 ? ' is-cur' : '')}>{calcPieces(t, pick)}</code>
            {i === list.length - 1 && i > 0 && truthLab(t) ? <span className="j6b-truthy">{pick(truthLab(t))}</span> : null}
          </span>
        ))}
        {!list.length ? <span className="j4-calc-empty">…</span> : null}
      </div>
    </div>
  );
}

// ── «РАСЧЁТ» УСЛОВИЯ ТЕКУЩЕГО ШАГА (урок 11): условие последнего шага с cond не позже шага k; строки «не проверялось»
// шагов не имеют — на них «Расчёт» пуст. lastCalc (урок 4–5) остаётся только для заданий с полем (GapTask).
function condCalc(code, tr, k) {
  const steps = (tr && tr.steps) || [];
  for (let j = Math.min(k, steps.length); j >= 1; j -= 1) if (steps[j - 1].cond != null) return calcAt(code, tr, j);
  return [];
}

// ── ПРОГОНЫ (урок 11): один и тот же код при разных значениях первой строки («let score = N;»).
//   runSet(codeOf, setLine, values) → [{ v, lines: [вывод], err, tr }]; codeOf() — строки кода, setLine(v) — первая строка.
function runSet(codeOf, setLine, values) {
  const base = codeOf();
  return values.map((v) => {
    const tr = jsTrace(base.map((l, i) => (i === 0 ? setLine(v) : l)));
    const e = jsErr(tr.items);
    return { v, lines: jsLogs(tr.items), err: e ? e.text : null, tr };
  });
}
// Прогон совпал с ожидаемым: ровно одна строка вывода — want, без ошибки.
const runOk = (r, want) => !!r && !r.err && r.lines.length === 1 && r.lines[0] === want;
// Таблица прогонов: значение · нужно · вышло; строка зелёная или красная; не больше 5 строк.
function RunTable({ rows, col, cls }) {
  const pick = usePick();
  const list = (rows || []).slice(0, 5);
  return (
    <div className={'j6-tbl' + (cls ? ' ' + cls : '')} translate="no">
      <div className="j6-tbl-h"><span>{pick(col)}</span><span>{pick(UI.expected)}</span><span>{pick(UI.got)}</span></div>
      {list.map((r, i) => (
        <div key={i + ':' + r.v} className={'j6-tbl-r kz-a-drop ' + (r.ok ? 'is-ok' : 'is-bad')} style={{ '--dl': (i * 0.08) + 's' }}>
          <b>{r.v}</b><span>{r.want}</span><span>{r.got}</span>
        </div>
      ))}
    </div>
  );
}
// Строки таблицы по прогонам: got — вывод через «·», ошибка — «Xato».
const tblRows = (runs, wantOf, pick) => runs.map((r) => ({ v: r.v, want: wantOf(r.v), ok: runOk(r, wantOf(r.v)), got: r.err ? pick(UI.err) : r.lines.length ? r.lines.join(' · ') : '—' }));

// =============================================================================
// УРОК 12: ПРОГОНЫ ПО НАБОРАМ ЗНАЧЕНИЙ И ТАБЛИЦА ПО СТОРОНАМ.
// =============================================================================
// Заменить значения в строках «let имя = …;» (несколько сразу).
const withVals = (code, vals) => code.map((l) => {
  const m = /^(\s*let\s+)([A-Za-z_$][\w$]*)(\s*=\s*)[^;]*;\s*$/.exec(l);
  return m && vals && Object.prototype.hasOwnProperty.call(vals, m[2]) ? m[1] + m[2] + m[3] + memShow(vals[m[2]]) + ';' : l;
});
// Значение для таблицы: true / false / число / "текст".
const valShow = (v) => (typeof v === 'string' ? '"' + v + '"' : v === undefined ? 'undefined' : String(v));
// Стороны условия первого if: { logic, l, r, skipR, res, err }; mem — «Память» перед if.
function sidesOf(cond, mem) {
  let node;
  try { node = jsParseLine(cond)[0]; } catch (e) { return null; }
  if (!node) return null;
  const ctx = { env: {}, order: [], out: [], ch: {}, steps: [] };
  (mem || []).forEach((b) => { ctx.env[b.name] = { kind: b.kind, val: b.val, init: true }; });
  const ev = (n) => jsEval(n, ctx, 0);
  try {
    if (isLogicN(node)) {
      const l = ev(node.a);
      const skipR = shortOf(node.op, l);
      const r = skipR ? undefined : ev(node.b);
      return { logic: node.op, l, r, skipR, res: skipR ? l : r };
    }
    const v = ev(node);
    return { logic: null, l: v, r: undefined, skipR: true, res: v };
  } catch (e) { return { err: true }; }
}
// Прогоны: один и тот же код при разных наборах значений (sets — [{ имя: значение }]).
//   → [{ vals, lines, err, tr, sides }]
function runSet2(code, sets) {
  return sets.map((vals) => {
    const cd = withVals(code, vals);
    const tr = jsTrace(cd);
    const e = jsErr(tr.items);
    const st = (tr.steps || []).findIndex((x) => x.cond != null);
    let sides = null;
    if (st >= 0) {
      const m = IF_RE.exec(JS_Q(cd[tr.steps[st].line - 1] || ''));
      if (m) sides = sidesOf(m[1], st > 0 ? tr.steps[st - 1].mem : []);
    }
    return { vals, code: cd, lines: jsLogs(tr.items), err: e ? e.text : null, tr, sides };
  });
}
// Таблица прогонов по сторонам: значения · левая · правая · итог · консоль. rows — из rows2(): { vals, sides, out, ok }.
//   names — имена коробок (шапка колонки значений); who — подписи строк («1-o'yinchi»), mark — красить строки верно / неверно.
function RunTable2({ rows, names, who, mark, cls, lit }) {
  const pick = usePick();
  const list = rows || [];
  const cell = (v, skip) => (skip ? <span className="j6b-tc is-skip">{pick(UI.unchecked)}</span>
    : <span className={'j6b-tc' + (v === true ? ' is-t' : v === false ? ' is-f' : '')}>{valShow(v)}</span>);
  return (
    <div className={'j6b-tbl' + (who ? ' has-who' : '') + (cls ? ' ' + cls : '')} translate="no">
      <div className="j6b-tr is-h">
        {who ? <span><span className="j6b-twl">{pick(UI.colWho)}</span><span className="j6b-twn">#</span></span> : null}
        <span className="j6b-tv">{(names || []).join(' · ')}</span>
        <span>{pick(UI.colLeft)}</span><span>{pick(UI.colRight)}</span><span>{pick(UI.colRes)}</span><span className="j6b-to">{pick(UI.colOut)}</span>
      </div>
      {list.map((r, i) => {
        const s = r.sides || {};
        const res = s.err ? null : s.res;
        return (
          <div key={i + ':' + JSON.stringify(r.vals)} className={'j6b-tr kz-a-drop' + (mark ? (r.ok ? ' is-ok' : ' is-bad') : '') + (lit === i ? ' is-lit' : '')} style={{ '--dl': (i * 0.08) + 's' }}>
            {who ? <b className="j6b-tw"><span className="j6b-twl">{pick(fillL(UI.player, { n: i + 1 }))}</span><span className="j6b-twn">{i + 1}</span></b> : null}
            <span className="j6b-tv">{(names || []).map((n) => valShow(r.vals[n])).join(' · ')}</span>
            {s.err ? <span className="j6b-tc is-f">{pick(UI.err)}</span> : cell(s.l, false)}
            {s.err || !s.logic ? <span className="j6b-tc">{s.err ? '' : '—'}</span> : cell(s.r, s.skipR)}
            {s.err ? <span className="j6b-tc" /> : <span className={'j6b-tc' + (res ? ' is-t' : ' is-f')}>{valShow(res)}{typeof res !== 'boolean' ? <em>{pick(res ? UI.truthy : UI.falsy)}</em> : null}</span>}
            <span className="j6b-to">{r.out}</span>
          </div>
        );
      })}
    </div>
  );
}
// Строки таблицы по прогонам: out — вывод через «·», ошибка — «Xato»; wantOf(vals) — ожидаемая строка (для mark).
const rows2 = (runs, wantOf, pick) => runs.map((r) => ({ vals: r.vals, sides: r.sides, out: r.err ? pick(UI.err) : r.lines.length ? r.lines.join(' · ') : '—', ok: wantOf ? runOk(r, wantOf(r.vals)) : true }));
