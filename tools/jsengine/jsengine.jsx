// СОБРАНО tools/jsengine/build.mjs из jsengine-core.jsx и ui.part.jsx — правки вносить туда.
// =============================================================================
// ОБЩИЙ УЧЕБНЫЙ ДВИЖОК JAVASCRIPT — ЯДРО (без React). Подключается в jsengine.jsx; отдельно — в тестах node.
// Основа — движок урока 13 (tools/js7/j7-engine.jsx: уроки 1–13), доучен всем темам курса до DOM (04.12.2026):
//   блочные области видимости (let / const в блоке, var — в функции), функции (объявление, выражение, стрелочные,
//   параметры, return, замыкание, кадры вызова в «Памяти»), массивы (литерал, индекс, length, push, pop, includes,
//   indexOf, join, forEach, find, filter, map), объекты (литерал, obj.key, obj["key"], изменение и новое свойство),
//   циклы for и while (break, continue, защита от бесконечного цикла), шаблонные строки `…${x}…`, тернарный ?:,
//   null, Math (random с зерном, floor, round, ceil, abs, max, min), setTimeout / setInterval / clearInterval
//   (модель шагов на виртуальном времени), методы строк (length, toUpperCase, toLowerCase, trim, includes).
// Ошибки — тексты V8 (Chrome и node совпадают); проверка — tools/jsengine/test/run.mjs.
// Описание API — tools/jsengine/README.md.
// =============================================================================
const JS_Q = (s) => String(s == null ? '' : s).replace(/[“”„«»]/g, '"').replace(/[‘’]/g, "'");
const ID_RE = /^[\p{L}_$][\p{L}\p{N}_$]*/u;
const JS_KW = { let: 1, const: 1, var: 1 };
const JS_CTL = { if: 1, else: 1 };
const JS_LOOP = { for: 1, while: 1, do: 1 };
const JS_JUMP = { break: 1, continue: 1 };
const JS_LIT = { true: 1, false: 1, typeof: 1, null: 1 };
const JS_FN = { function: 'fn', return: 'ret' };
// Зарезервированные слова, которые нельзя брать именем коробки (`let new = 1` — SyntaxError, как в JS).
const JS_RESERVED = { new: 1, class: 1, this: 1, switch: 1, case: 1, default: 1, try: 1, catch: 1, finally: 1, throw: 1, delete: 1, in: 1, instanceof: 1, void: 1, with: 1, export: 1, import: 1, super: 1, extends: 1, debugger: 1, enum: 1 };
const tokType = (w) => (JS_KW[w] ? 'kw' : JS_CTL[w] ? 'ctl' : JS_LOOP[w] ? 'loop' : JS_JUMP[w] ? 'jump' : JS_FN[w] ? JS_FN[w] : JS_LIT[w] ? (w === 'typeof' ? 'tof' : w === 'null' ? 'null' : 'bool') : JS_RESERVED[w] ? 'rsv' : 'id');
// Шаблонная строка: куски текста и исходники выражений ${…}. Возвращает { end, strs, srcs } или null (не закрыта).
function tplScan(s, i) {
  const strs = [], srcs = [];
  let j = i + 1, cur = '';
  while (j < s.length) {
    const c = s[j];
    if (c === '\\' && j + 1 < s.length) { cur += s[j + 1] === 'n' ? '\n' : s[j + 1]; j += 2; continue; }
    if (c === '`') { strs.push(cur); return { end: j + 1, strs, srcs }; }
    if (c === '$' && s[j + 1] === '{') {
      let d = 1, k = j + 2, q = null;
      while (k < s.length && d > 0) {
        const ch = s[k];
        if (q) { if (ch === q) q = null; } else if (ch === '"' || ch === "'") q = ch; else if (ch === '{') d += 1; else if (ch === '}') d -= 1;
        k += 1;
      }
      if (d > 0) return null;
      strs.push(cur); cur = '';
      srcs.push(s.slice(j + 2, k - 1));
      j = k; continue;
    }
    cur += c; j += 1;
  }
  return null;
}
// Лексер строки. tolerant — для раскраски: незакрытая строка не ошибка.
function jsLex(src, tolerant) {
  const s = JS_Q(src);
  const out = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) { i += 1; if (out.length) out[out.length - 1].sp = true; continue; }
    if (ch === '/' && s[i + 1] === '/') { out.push({ t: 'cm', v: s.slice(i) }); break; }
    if (ch === '`') {
      const r = tplScan(s, i);
      if (!r) { if (tolerant) { out.push({ t: 'str', v: s.slice(i), open: true }); break; } throw { syn: 'Unterminated template literal' }; }
      out.push({ t: 'tpl', v: s.slice(i, r.end), strs: r.strs, srcs: r.srcs });
      i = r.end; continue;
    }
    if (ch === '"' || ch === "'") {
      let j = i + 1, val = '';
      while (j < s.length && s[j] !== ch) { if (s[j] === '\\' && j + 1 < s.length) { val += s[j + 1] === 'n' ? '\n' : s[j + 1] === 't' ? '\t' : s[j + 1]; j += 2; } else { val += s[j]; j += 1; } }
      if (j >= s.length) { if (tolerant) { out.push({ t: 'str', v: s.slice(i), open: true }); break; } throw { syn: 'Invalid or unexpected token' }; }
      out.push({ t: 'str', v: s.slice(i, j + 1), val });
      i = j + 1; continue;
    }
    const num = /^\d+(\.\d+)?(?:[eE][+-]?\d+)?/.exec(s.slice(i));
    if (num) {
      // 5.toString() — в JS «5.» уже число, дальше буква: Invalid or unexpected token (как в Chrome).
      if (!tolerant && (ID_RE.test(s.slice(i + num[0].length)) || (!num[1] && /^\.[A-Za-z_$]/.test(s.slice(i + num[0].length))))) throw { syn: 'Invalid or unexpected token' };
      out.push({ t: 'num', v: num[0], val: Number(num[0]) }); i += num[0].length; continue;
    }
    const id = ID_RE.exec(s.slice(i));
    if (id) { const w = id[0]; out.push({ t: tokType(w), v: w }); i += w.length; continue; }
    const op = /^(\.\.\.|===|!==|==|!=|>=|<=|&&|\|\||=>|[.(),;+\-*\/%=<>!{}&|\[\]:?])/.exec(s.slice(i));
    if (op) { out.push({ t: 'p', v: op[1] }); i += op[1].length; continue; }
    if (tolerant) { out.push({ t: 'bad', v: ch }); i += 1; continue; }
    throw { syn: 'Invalid or unexpected token' };
  }
  return out;
}
const tokDesc = (k) => (!k ? null : k.t === 'id' || k.v === 'let' ? "Unexpected identifier '" + k.v + "'" : k.t === 'str' ? 'Unexpected string' : k.t === 'tpl' ? 'Unexpected template string' : k.t === 'num' ? 'Unexpected number' : (k.t === 'rsv' || k.t === 'kw' || k.t === 'ctl' || k.t === 'loop' || k.t === 'jump' || k.t === 'fn' || k.t === 'ret' || k.t === 'bool' || k.t === 'null' || k.t === 'tof') && k.v !== 'let' ? "Unexpected token '" + k.v + "'" : "Unexpected token '" + k.v + "'");
// Короткое последнее слово ошибки ('x', ===) не отрывается на новую строку консоли (UX-прогон 02.12.2026).
const noOrphan = (t) => String(t).replace(/ (?=\S{1,8}$)/, ' ');
const isNameTok = (k) => !!k && (k.t === 'id' || k.t === 'kw' || k.t === 'ctl' || k.t === 'loop' || k.t === 'jump' || k.t === 'fn' || k.t === 'ret' || k.t === 'bool' || k.t === 'null' || k.t === 'tof' || k.t === 'rsv');
// Разбор списка лексем (у каждой — номер строки ln). Бросает { syn, ln } при синтаксической ошибке.
// opts.expr — разобрать одно выражение (для ${…} шаблонной строки).
function jsParse(ts, lastLn, opts) {
  let i = 0;
  let fnDepth = (opts && opts.fnDepth) || 0;
  let loopDepth = 0;
  const peek = (d) => ts[i + (d || 0)], next = () => ts[i++];
  const isP = (k, v) => !!k && k.t === 'p' && k.v === v;
  const fail = (msg, k) => { throw { syn: msg, ln: k ? k.ln : lastLn }; };
  const want = (v) => { const c = next(); if (!c) fail('Unexpected end of input'); if (!isP(c, v)) fail(tokDesc(c), c); return c; };
  // Стрелочная функция впереди? «x =>» или «( … ) =>».
  const arrowAhead = () => {
    const k = peek();
    if (!k) return false;
    if (k.t === 'id' && isP(peek(1), '=>')) return true;
    if (!isP(k, '(')) return false;
    let d = 0;
    for (let j = i; j < ts.length; j += 1) {
      if (isP(ts[j], '(')) d += 1;
      else if (isP(ts[j], ')')) { d -= 1; if (!d) return isP(ts[j + 1], '=>'); }
    }
    return false;
  };
  const fnBody = (ln) => {
    const sv = loopDepth; loopDepth = 0;
    fnDepth += 1;
    const b = block();
    fnDepth -= 1; loopDepth = sv;
    return b;
  };
  const paramList = () => {
    const params = [];
    if (peek() && isP(peek(), ')')) { next(); return params; }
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
    return params;
  };
  const arrow = () => {
    const k = peek();
    let params;
    if (k.t === 'id') { next(); params = [k.v]; } else { next(); params = paramList(); }
    want('=>');
    if (isP(peek(), '{')) { const b = fnBody(k.ln); return { k: 'fnx', arrow: true, name: '', params, body: b.body, ln: k.ln, to: b.to }; }
    fnDepth += 1;
    const e = assign();
    fnDepth -= 1;
    return { k: 'fnx', arrow: true, name: '', params, body: [{ k: 'ret', val: e, ln: k.ln, imp: true }], ln: k.ln, to: k.ln, exprBody: true };
  };
  const expr = () => assign();
  const assign = () => {
    if (arrowAhead()) return arrow();
    const left = cond();
    const c = peek();
    if (isP(c, '=')) {
      if (!(left.k === 'ref' || left.k === 'idx' || left.k === 'get') || left.p) fail('Invalid left-hand side in assignment', c);
      next();
      return mkSet(left, null, assign());
    }
    if (c && c.t === 'p' && ['+', '-', '*', '/', '%'].indexOf(c.v) >= 0 && isP(peek(1), '=') && !c.sp) {
      if (!(left.k === 'ref' || left.k === 'idx' || left.k === 'get')) fail('Invalid left-hand side in assignment', c);
      next(); next();
      return mkSet(left, c.v, assign());
    }
    return left;
  };
  const mkSet = (target, op, val) => (target.k === 'ref' && target.path.length === 1 ? { k: 'set', name: target.path[0], op: op || undefined, val, ret: true } : { k: 'pset', target, op: op || undefined, val, ret: true });
  const cond = () => {
    const c0 = or();
    if (isP(peek(), '?')) {
      next();
      const a = assign();
      want(':');
      const b = assign();
      return { k: 'tern', c: c0, a, b };
    }
    return c0;
  };
  const binLevel = (ops, sub) => () => {
    let left = sub();
    while (peek() && peek().t === 'p' && ops.indexOf(peek().v) >= 0 && !(isP(peek(1), '=') && !peek().sp)) { const op = next().v; left = { k: 'bin', op, a: left, b: sub() }; }
    return left;
  };
  const argList = () => {
    const args = [];
    if (peek() && isP(peek(), ')')) { next(); return args; }
    for (;;) {
      args.push(expr());
      const c = peek();
      if (!c) fail('missing ) after argument list');
      if (isP(c, ',')) { next(); if (isP(peek(), ')')) { next(); break; } continue; }
      if (isP(c, ')')) { next(); break; }
      fail('missing ) after argument list', c);
    }
    return args;
  };
  // Хвост: .имя, [выражение], (аргументы), постфиксные ++ и --.
  const postfix = (node0) => {
    let node = node0;
    for (;;) {
      const c = peek();
      if (isP(c, '.')) {
        next();
        const m = next();
        if (!m || !isNameTok(m)) fail(m ? tokDesc(m) : 'Unexpected end of input', m);
        node = node.k === 'ref' && !node.p ? { k: 'ref', path: node.path.concat(m.v) } : { k: 'get', o: node, name: m.v };
        continue;
      }
      if (isP(c, '[') && !(c.ln !== ts[i - 1].ln && false)) {
        next();
        const ix = expr();
        const e = next();
        if (!e) fail('Unexpected end of input');
        if (!isP(e, ']')) fail(tokDesc(e), e);
        node = { k: 'idx', o: node, i: ix };
        continue;
      }
      if (isP(c, '(') && c.ln === ts[i - 1].ln) { next(); node = { k: 'call', fn: node, args: argList(), ln: c.ln }; continue; }
      if (c && c.t === 'p' && (c.v === '+' || c.v === '-') && isP(peek(1), c.v) && !c.sp && (node.k === 'ref' || node.k === 'idx' || node.k === 'get') && c.ln === ts[i - 1].ln) {
        next(); next();
        node = { k: 'upd', op: c.v, target: node };
        continue;
      }
      return node;
    }
  };
  const objLit = (open) => {
    const props = [];
    for (;;) {
      const k = next();
      if (!k) fail('Unexpected end of input');
      if (isP(k, '}')) break;
      // { ...obj, x: 1 } (Урок 20 React): свойства obj по одному.
      if (isP(k, '...')) props.push({ key: '...', spread: true, val: expr() });
      else {
        let key;
        if (isNameTok(k)) key = k.v;
        else if (k.t === 'str') key = k.val;
        else if (k.t === 'num') key = String(k.val);
        else fail(tokDesc(k), k);
        const c = peek();
        if (k.t === 'id' && isP(c, '=')) fail('Invalid shorthand property initializer', c);
        if (k.t === 'id' && (isP(c, ',') || isP(c, '}'))) props.push({ key, val: { k: 'ref', path: [key] } });
        else { if (!c) fail('Unexpected end of input'); if (!isP(c, ':')) fail(tokDesc(c), c); next(); props.push({ key, val: expr() }); }
      }
      const e = next();
      if (!e) fail('Unexpected end of input');
      if (isP(e, '}')) break;
      if (!isP(e, ',')) fail(tokDesc(e), e);
    }
    return { k: 'obj', props, ln: open.ln };
  };
  const arrLit = (open) => {
    const items = [];
    for (;;) {
      const c = peek();
      if (!c) fail('Unexpected end of input');
      if (isP(c, ']')) { next(); break; }
      // Многоточие (Урок 20 React): [...arr, x] — элементы arr по одному.
      if (isP(c, '...')) { next(); items.push({ k: 'spread', a: expr(), ln: c.ln }); } else items.push(expr());
      const e = next();
      if (!e) fail('Unexpected end of input');
      if (isP(e, ']')) break;
      if (!isP(e, ',')) fail(tokDesc(e), e);
    }
    return { k: 'arr', items, ln: open.ln };
  };
  const term = () => {
    const k = next();
    if (!k) fail('Unexpected end of input');
    if (k.t === 'num') return postfix({ k: 'num', v: k.val });
    if (k.t === 'str') return postfix({ k: 'str', v: k.val });
    if (k.t === 'tpl') {
      const exprs = k.srcs.map((src) => {
        let lx;
        try { lx = jsLex(src); } catch (e) { fail(e.syn, k); }
        lx = lx.filter((x) => x.t !== 'cm');
        lx.forEach((x) => { x.ln = k.ln; });
        if (!lx.length) fail('Unexpected token \'}\'', k);
        return jsParse(lx, k.ln, { expr: true, fnDepth });
      });
      return postfix({ k: 'tpl', strs: k.strs, exprs });
    }
    if (k.t === 'bool') return postfix({ k: 'bool', v: k.v === 'true' });
    if (k.t === 'null') return postfix({ k: 'null' });
    if (k.t === 'tof') return { k: 'typeof', a: term() };
    // Префиксные ++x / --x (строгая проверка 04.12.2026: раньше молча считались как +(+x) и -(-x)).
    if (k.t === 'p' && (k.v === '+' || k.v === '-') && !k.sp && isP(peek(), k.v)) {
      const k2 = next();
      const t = term();
      if (!(t.k === 'ref' || t.k === 'idx' || t.k === 'get') || t.p) fail('Invalid left-hand side expression in prefix operation', k2);
      return { k: 'upd', op: k.v, target: t, pre: true };
    }
    if (k.t === 'p' && k.v === '-') return { k: 'neg', a: term() };
    if (k.t === 'p' && k.v === '+') return { k: 'pos', a: term() };
    if (k.t === 'p' && k.v === '!') return { k: 'not', a: term() };
    if (k.t === 'p' && k.v === '(') { const e = expr(); const c = next(); if (!c) fail('Unexpected end of input'); if (!isP(c, ')')) fail(tokDesc(c), c); return postfix(Object.assign({}, e, { p: true })); }
    if (k.t === 'p' && k.v === '[') return postfix(arrLit(k));
    if (k.t === 'p' && k.v === '{') return postfix(objLit(k));
    if (k.t === 'fn') {
      let name = '';
      if (peek() && peek().t === 'id') name = next().v;
      want('(');
      const params = paramList();
      if (!peek()) fail('Unexpected end of input');
      if (!isP(peek(), '{')) fail(tokDesc(peek()), peek());
      const b = fnBody(k.ln);
      return postfix({ k: 'fnx', name, params, body: b.body, ln: k.ln, to: b.to });
    }
    if (k.t === 'id') return postfix({ k: 'ref', path: [k.v] });
    if (k.t === 'kw' && k.v === 'let') return postfix({ k: 'ref', path: ['let'] });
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
  if (opts && opts.expr) {
    const e = expr();
    if (i < ts.length) fail(tokDesc(ts[i]), ts[i]);
    return e;
  }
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
  const branch = () => (isP(peek(), '{') ? block() : isP(peek(), ';') ? { body: [], from: next().ln, to: null, bare: true, empty: true } : (() => { const s = stmt(); return { body: s, from: s[0] ? s[0].ln : null, to: s[0] ? s[0].ln : null, bare: true }; })());
  // let / const / var: список объявлений (inFor — в заголовке for: без конца оператора).
  const declList = (k, inFor) => {
    const ln = k.ln;
    const nm = next();
    if (!nm) fail('Unexpected end of input');
    if (nm.t === 'kw') fail(nm.v === 'let' ? 'let is disallowed as a lexically bound name' : "Unexpected token '" + nm.v + "'", nm);
    if (nm.t !== 'id') fail(nm.t === 'str' ? 'Unexpected string' : tokDesc(nm), nm);
    const out = [];
    let name = nm;
    for (;;) {
      if (k.v !== 'var' && out.some((d) => d.name === name.v)) fail("Identifier '" + name.v + "' has already been declared", name);
      const c = peek();
      if (!c || isP(c, ';') || isP(c, '}') || c.ln !== name.ln || (inFor && isP(c, ')'))) {
        if (k.v === 'const') fail('Missing initializer in const declaration', c && c.ln === name.ln ? c : name);
        out.push({ k: 'decl', kind: k.v, name: name.v, init: null, ln }); break;
      }
      if (isP(c, ',')) { out.push({ k: 'decl', kind: k.v, name: name.v, init: null, ln }); next(); const t = peek(); if (!t || t.t !== 'id') fail(t ? tokDesc(t) : 'Unexpected end of input', t); name = next(); continue; }
      if (!isP(c, '=')) fail(tokDesc(c), c);
      next();
      const init = expr();
      if (init.k === 'fnx' && !init.name) init.name = name.v;
      out.push({ k: 'decl', kind: k.v, name: name.v, init, ln });
      if (isP(peek(), ',')) { next(); const t = peek(); if (!t || t.t !== 'id') fail(t ? tokDesc(t) : 'Unexpected end of input', t); name = next(); continue; }
      break;
    }
    return out;
  };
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
      const params = paramList();
      const c = peek();
      if (!c) fail('Unexpected end of input');
      if (!isP(c, '{')) fail(tokDesc(c), c);
      const b = fnBody(ln);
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
    if (k.t === 'jump') {
      next();
      if (!loopDepth) fail(k.v === 'break' ? 'Illegal break statement' : 'Illegal continue statement: no surrounding iteration statement', k);
      endStmt();
      return [{ k: k.v, ln }];
    }
    if (k.t === 'loop') {
      next();
      if (k.v === 'do') fail("Unexpected token 'do'", k);
      want('(');
      if (k.v === 'while') {
        if (peek() && isP(peek(), ')')) fail("Unexpected token ')'", peek());
        const c0 = expr();
        const c = next();
        if (!c) fail('Unexpected end of input');
        if (!isP(c, ')')) fail(tokDesc(c), c);
        if (!peek()) fail('Unexpected end of input');
        loopDepth += 1;
        const body = branch();
        loopDepth -= 1;
        return [{ k: 'while', ln, cond: c0, body }];
      }
      let init = null;
      if (isP(peek(), ';')) next();
      else {
        const f = peek();
        if (f.t === 'kw') { next(); init = declList(f, true); }
        else init = [Object.assign(expr(), { ln })];
        const s = next();
        if (!s) fail('Unexpected end of input');
        if (!isP(s, ';')) fail(tokDesc(s), s);
      }
      let c0 = null;
      if (isP(peek(), ';')) next();
      else { c0 = expr(); const s = next(); if (!s) fail('Unexpected end of input'); if (!isP(s, ';')) fail(tokDesc(s), s); }
      let upd = null;
      if (!isP(peek(), ')')) upd = expr();
      const c = next();
      if (!c) fail('Unexpected end of input');
      if (!isP(c, ')')) fail(tokDesc(c), c);
      if (!peek()) fail('Unexpected end of input');
      loopDepth += 1;
      const body = branch();
      loopDepth -= 1;
      return [{ k: 'for', ln, init, cond: c0, upd, body }];
    }
    if (k.t === 'ctl') {
      next();
      if (k.v === 'else') fail("Unexpected token 'else'", k);
      want('(');
      if (peek() && isP(peek(), ')')) fail("Unexpected token ')'", peek());
      const c0 = expr();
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
      return [{ k: 'if', ln, cond: c0, body, alt, elseLn }];
    }
    if (isP(k, '{')) { const b = block(); return [{ k: 'block', ln, body: b }]; }
    if (isP(k, '}')) fail("Unexpected token '}'", k);
    let out;
    if (k.t === 'kw' && !(k.v === 'let' && peek(1) && !(peek(1).t === 'id' || peek(1).t === 'kw' || peek(1).t === 'str' || peek(1).t === 'num' || peek(1).t === 'rsv' || isP(peek(1), '[') || isP(peek(1), '{')))) {
      next();
      out = declList(k, false);
    } else {
      const e = expr();
      if (isP(peek(), '=')) fail('Invalid left-hand side in assignment', peek());
      // i++ отдельной строкой — как прежде: присваивание с шагом 1 (для «Расчёта»).
      if (e.k === 'upd' && e.target.k === 'ref' && e.target.path.length === 1) out = [{ k: 'set', name: e.target.path[0], op: e.op, val: { k: 'num', v: 1 }, ln, inc: true }];
      else if (e.k === 'set') { delete e.ret; out = [Object.assign(e, { ln })]; }
      else out = [Object.assign(e, { ln })];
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
    // Незакрытая `…` в JS тянется до конца скрипта: Chrome сообщает о конце ввода на последней строке.
    try { lx = jsLex(src); } catch (e) { throw e.syn === 'Unterminated template literal' ? { syn: 'Unexpected end of input', ln: lines.length } : { syn: e.syn, ln: j + 1 }; }
    lx.filter((k) => k.t !== 'cm').forEach((k) => { k.ln = j + 1; ts.push(k); });
  });
  return ts;
}
// Одна строка — список операторов (для «Расчёта»).
function jsParseLine(src) { return jsParse(jsTokens([src]), 1); }

// ── ЗНАЧЕНИЯ ─────────────────────────────────────────────────────────────────
// Функции урока: { $user: узел, $clo: область создания }; встроенные: { $fn: 'log' | 'push' …, $this }.
const isFnV = (v) => !!v && typeof v === 'object' && !Array.isArray(v) && !!(v.$user || v.$fn);
const isObjV = (v) => !!v && typeof v === 'object' && !Array.isArray(v) && !isFnV(v) && !v.$console && !v.$math && !v.$dom; // DOM (Урок 23): $dom — значения страницы
const fnName = (v) => (v.$user ? v.$user.name || '' : v.$fn || '');
const typeOfV = (v) => (v === null ? 'object' : isFnV(v) ? 'function' : typeof v);
// Строка для console.log в духе Chrome: верхний уровень — текст как есть; внутри массива и объекта текст в '…';
// вложенные массив и объект — свёрнуто: Array(2), {…} (как предпросмотр Chrome).
const fnShow = (v) => (v.$user ? (v.$user.arrow ? '(' + v.$user.params.join(', ') + ') => {…}' : 'ƒ ' + (v.$user.name || '') + '()') : 'ƒ ' + String(v.$fn).replace(/^Math\./, '') + '()');
// Кавычки строки внутри массива и объекта — как в Chrome: '…', а если внутри есть ' (o'yin) — "…", если и " — `…`.
const chromeQ = (v) => (v.indexOf("'") < 0 ? "'" + v + "'" : v.indexOf('"') < 0 ? '"' + v + '"' : v.indexOf('`') < 0 ? '`' + v + '`' : "'" + v.replace(/'/g, "\\'") + "'");
function chromeIn(v) {
  if (v && v.$dom && JE_EXT.show) return JE_EXT.show(v, false); // DOM (Урок 23)
  if (JE_EXT.oshow && isObjV(v)) { const o = JE_EXT.oshow(v, false); if (o != null) return o; } // Promise и ответ axios (Урок 27 React, rx-api.jsx)
  if (typeof v === 'string') return chromeQ(v);
  if (Array.isArray(v)) return 'Array(' + v.length + ')';
  if (isFnV(v)) return 'ƒ';
  if (isObjV(v)) return '{…}';
  return jsShow(v);
}
function chromeTop(v) {
  if (v && v.$dom && JE_EXT.show) return JE_EXT.show(v, true); // DOM (Урок 23)
  if (JE_EXT.oshow && isObjV(v)) { const o = JE_EXT.oshow(v, true); if (o != null) return o; } // Promise и ответ axios (Урок 27 React, rx-api.jsx)
  if (Array.isArray(v)) return (v.length > 1 ? '(' + v.length + ') ' : '') + '[' + v.map(chromeIn).join(', ') + ']';
  if (isObjV(v)) return '{' + Object.keys(v).map((k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : "'" + k + "'") + ': ' + chromeIn(v[k])).join(', ') + '}';
  if (isFnV(v)) return fnShow(v);
  return jsShow(v);
}
// Значение для вывода: строка — как есть, число — по-JS.
const jsShow = (v) => (typeof v === 'number' ? String(v) : v === undefined ? 'undefined' : v === null ? 'null' : isFnV(v) ? fnShow(v) : Array.isArray(v) ? v.map((x) => (x == null ? '' : jsShowJoin(x))).join(',') : isObjV(v) ? '[object Object]' : String(v));
const jsShowJoin = (x) => (Array.isArray(x) ? jsShow(x) : isObjV(x) ? '[object Object]' : jsShow(x));
const prim = (v) => (Array.isArray(v) || isObjV(v) || isFnV(v) ? jsShow(v) : v);
const jsOp = (op, a, b) => {
  if (op === '&&') return a && b;
  if (op === '||') return a || b;
  if (op === '+') { const x = prim(a), y = prim(b); return typeof x === 'string' || typeof y === 'string' ? jsShow(x) + jsShow(y) : x + y; }
  if (op === '===') return a === b;
  if (op === '!==') return a !== b;
  if (op === '==') return a == b; // eslint-disable-line eqeqeq
  if (op === '!=') return a != b; // eslint-disable-line eqeqeq
  if (op === '>') return prim(a) > prim(b);
  if (op === '<') return prim(a) < prim(b);
  if (op === '>=') return prim(a) >= prim(b);
  if (op === '<=') return prim(a) <= prim(b);
  if (op === '&') return a & b; // eslint-disable-line no-bitwise
  if (op === '|') return a | b; // eslint-disable-line no-bitwise
  const x = Number(prim(a)), y = Number(prim(b));
  return op === '-' ? x - y : op === '*' ? x * y : op === '%' ? x % y : x / y;
};
// Копия значения для снимка «Памяти» (массивы и объекты меняются на месте).
function snapV(v, d) {
  if (Array.isArray(v)) return (d || 0) > 4 ? [] : v.map((x) => snapV(x, (d || 0) + 1));
  if (isObjV(v)) { const o = {}; if ((d || 0) <= 4) Object.keys(v).forEach((k) => { o[k] = snapV(v[k], (d || 0) + 1); }); return o; }
  return v;
}
// Текст выражения для сообщений V8: a.b, a[0], f().
function srcOf(n) {
  if (!n) return '';
  if (n.k === 'ref') return n.path.join('.');
  if (n.k === 'get') return srcOf(n.o) + '.' + n.name;
  if (n.k === 'idx') return srcOf(n.o) + '[' + (n.i.k === 'num' ? n.i.v : n.i.k === 'str' ? '"' + n.i.v + '"' : srcOf(n.i)) + ']';
  if (n.k === 'call') return srcOf(n.fn) + '(...)';
  if (n.k === 'num') return String(n.v);
  if (n.k === 'str') return '"' + n.v + '"';
  if (n.k === 'null') return 'null';
  if (n.k === 'bool') return String(n.v);
  if (n.k === 'arr') return '[]';
  if (n.k === 'obj') return '{}';
  if (n.k === 'fnx') return '(intermediate value)';
  return '(intermediate value)';
}

// ── ОБЛАСТИ ВИДИМОСТИ ─────────────────────────────────────────────────────────
// Область: { vars: { имя: { kind, val, init, hid } }, order, up, fr } — fr: кадр (0 — весь скрипт, далее — вызовы).
const mkScope = (up, fr, kind) => ({ vars: {}, order: [], up, fr, kind });
const scDef = (sc, name, box) => { if (!sc.vars[name]) sc.order.push(name); sc.vars[name] = box; };
// Имя ищется от текущей области вверх (кадр вызова, блоки, общая «Память»).
const varOf = (ctx, name) => {
  for (let s = ctx.sc; s; s = s.up) if (s.vars[name]) return s.vars[name];
  return ctx.env ? ctx.env[name] : undefined;
};
// Объявления, которые видны сразу при входе в блок (let, const, function); var — на уровне функции.
function hoist(ctx, list, sc, fnLevel) {
  (list || []).forEach((s) => {
    if (s.k === 'decl' && s.kind !== 'var') scDef(sc, s.name, { kind: s.kind, val: undefined, init: false });
    if (s.k === 'fn') scDef(sc, s.name, { kind: 'function', val: { $user: s, $clo: sc }, init: true, hid: true });
  });
  if (fnLevel) {
    const vars = [];
    const walk = (l) => (l || []).forEach((s) => {
      if (s.k === 'decl' && s.kind === 'var') vars.push(s.name);
      if (s.k === 'if') { walk(s.body.body); if (s.alt) walk(s.alt.body); }
      if (s.k === 'block') walk(s.body.body);
      if (s.k === 'for') { walk(s.init || []); walk(s.body.body); }
      if (s.k === 'while') walk(s.body.body);
    });
    walk(list);
    vars.forEach((nm) => { if (!sc.vars[nm]) scDef(sc, nm, { kind: 'var', val: undefined, init: true }); });
  }
}
// Повтор имени в одной области — SyntaxError до запуска (как в JS). Возвращает узел-повтор или null.
function dupCheck(list, params) {
  const seen = {};
  (params || []).forEach((p) => { seen[p] = 'param'; });
  const varNames = [];
  const walkVar = (l) => (l || []).forEach((s) => {
    if (s.k === 'decl' && s.kind === 'var') varNames.push(s);
    if (s.k === 'if') { walkVar(s.body.body); if (s.alt) walkVar(s.alt.body); }
    if (s.k === 'block') walkVar(s.body.body);
    if (s.k === 'for') { walkVar(s.init || []); walkVar(s.body.body); }
    if (s.k === 'while') walkVar(s.body.body);
  });
  for (const s of list || []) {
    if ((s.k === 'decl' && s.kind !== 'var') || s.k === 'fn') {
      if (seen[s.name] && !(seen[s.name] === 'param' && s.k === 'fn')) return s;
      seen[s.name] = s.k === 'fn' ? 'fn' : 'lex';
    }
  }
  walkVar(list);
  for (const s of varNames) if (seen[s.name] === 'lex') return s;
  // Вложенные блоки и функции.
  for (const s of list || []) {
    let d = null;
    if (s.k === 'if') d = dupCheck(s.body.body) || (s.alt && dupCheck(s.alt.body));
    if (s.k === 'block') d = dupCheck(s.body.body);
    if (s.k === 'while') d = dupCheck(s.body.body);
    if (s.k === 'for') d = dupCheck((s.init || []).concat([])) || dupCheck(s.body.body);
    if (s.k === 'fn') d = dupCheck(s.body, s.params);
    if (d) return d;
    const fx = [];
    exprFns(s, fx);
    for (const f of fx) { d = dupCheck(f.body, f.params); if (d) return d; }
  }
  return null;
}
// Функции-выражения внутри оператора (для проверки повторов).
function exprFns(n, acc) {
  if (!n || typeof n !== 'object') return;
  if (n.k === 'fnx') { acc.push(n); return; }
  if (n.k === 'if' || n.k === 'block' || n.k === 'for' || n.k === 'while' || n.k === 'fn') return;
  Object.keys(n).forEach((k) => { const v = n[k]; if (Array.isArray(v)) v.forEach((x) => exprFns(x, acc)); else if (v && typeof v === 'object' && v.k) exprFns(v, acc); else if (v && typeof v === 'object' && k === 'props') v.forEach((p) => exprFns(p.val, acc)); });
}

// ── ВЫЧИСЛЕНИЕ ───────────────────────────────────────────────────────────────
const JS_LIMITS = { steps: 10000, loop: 1000, depth: 50, timers: 200, interval: 30 };
const rtErr = (t) => ({ rt: t });
// DOM (Урок 23): точки подключения слоя страницы (dom.part.jsx заполняет: page, ref, get, call, show, label). Пусто — ядро как раньше.
// DOM (Урок 25): set — запись свойства значения страницы (dom3.part.jsx), вызывается из setProp.
const JE_EXT = {};
// Свойство значения (массив, строка, объект, встроенное). name — строка или число.
function getProp(o, key, srcText) {
  if (o === undefined || o === null) throw rtErr("TypeError: Cannot read properties of " + (o === null ? 'null' : 'undefined') + " (reading '" + String(key) + "')");
  if (Array.isArray(o)) {
    if (key === 'length') return o.length;
    if (/^\d+$/.test(String(key))) return o[Number(key)];
    if (ARR_M[key]) return { $fn: key, $this: o };
    return undefined;
  }
  if (typeof o === 'string') {
    if (key === 'length') return o.length;
    if (/^\d+$/.test(String(key))) return o[Number(key)];
    if (STR_M[key]) return { $fn: key, $this: o };
    return undefined;
  }
  if (o.$dom && JE_EXT.get) return JE_EXT.get(o, key); // DOM (Урок 23)
  if (o.$console) return key === 'log' ? { $fn: 'log' } : undefined;
  if (o.$math) { if (MATH_M[key]) return { $fn: 'Math.' + key }; if (key === 'PI') return Math.PI; return undefined; }
  if (isFnV(o)) return key === 'name' ? fnName(o) : key === 'length' ? (o.$user ? o.$user.params.length : 0) : undefined;
  if (isObjV(o)) return Object.prototype.hasOwnProperty.call(o, key) ? o[key] : undefined;
  if (typeof o === 'number') return key === 'toFixed' || key === 'toString' ? { $fn: key, $this: o } : undefined;
  if (typeof o === 'boolean') return key === 'toString' ? { $fn: key, $this: o } : undefined;
  return undefined;
}
function setProp(ctx, o, key, v) {
  if (o === undefined || o === null) throw rtErr("TypeError: Cannot set properties of " + (o === null ? 'null' : 'undefined') + " (setting '" + String(key) + "')");
  if (o.$dom && JE_EXT.set) { JE_EXT.set(ctx, o, key, v); return; } // DOM (Урок 25): запись свойства элемента страницы (dom3.part.jsx); без JE_EXT.set — молча, как раньше
  if (Array.isArray(o)) {
    if (key === 'length') { o.length = Number(v); return; }
    if (/^\d+$/.test(String(key))) { const ix = Number(key); if (ix > 10000) throw rtErr('RangeError: Invalid array length'); o[ix] = v; for (let j = 0; j < o.length; j += 1) if (!(j in o)) o[j] = undefined; return; }
    return;
  }
  if (isObjV(o)) { o[key] = v; return; }
  // Строки и числа: присваивание молча не действует (как в JS без strict).
}
const ARR_M = { at: 1, push: 1, pop: 1, includes: 1, indexOf: 1, lastIndexOf: 1, join: 1, forEach: 1, find: 1, filter: 1, map: 1, shift: 1, unshift: 1, slice: 1, findIndex: 1, some: 1, every: 1, sort: 1, reverse: 1, concat: 1, toString: 1 };
const STR_M = { at: 1, toUpperCase: 1, toLowerCase: 1, trim: 1, includes: 1, indexOf: 1, lastIndexOf: 1, slice: 1, split: 1, repeat: 1, startsWith: 1, endsWith: 1, replace: 1, replaceAll: 1, padStart: 1, toString: 1 };
const MATH_M = { random: 1, floor: 1, round: 1, ceil: 1, abs: 1, max: 1, min: 1, sqrt: 1, pow: 1, trunc: 1 };
const CB_M = { forEach: 1, find: 1, filter: 1, map: 1, findIndex: 1, some: 1, every: 1 };
// Зерно случайных чисел (mulberry32): одинаковое зерно — одинаковые числа в показе и в тестах.
function jsRng(seed) {
  let a = (seed >>> 0) || 1; // eslint-disable-line no-bitwise
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; // eslint-disable-line no-bitwise
}
// Как V8 называет не-функцию в «… is not a function» у forEach / map …: number 3, string "x", object null.
const v8What = (v) => (v === undefined ? 'undefined' : v === null ? 'object null' : typeof v === 'string' ? 'string "' + v + '"' : typeof v === 'number' || typeof v === 'boolean' ? typeof v + ' ' + String(v) : 'object');
// Вызов встроенной функции. f — { $fn, $this }.
function callBuiltin(ctx, f, vals, line, nodeSrc) {
  if (f.$dom && JE_EXT.call) return JE_EXT.call(ctx, f, vals, line, nodeSrc); // DOM (Урок 23)
  const nm = f.$fn, o = f.$this;
  if (nm === 'log') {
    const one = vals.length === 1 ? vals[0] : null;
    ctx.out.push({ type: 'log', text: vals.map(chromeTop).join(' '), num: vals.length === 1 && (typeof one === 'number' || typeof one === 'boolean'), line, st: ctx.steps.length, t: ctx.now, vals: vals.map((x) => snapV(x)) });
    return undefined;
  }
  if (nm === 'alert') { ctx.out.push({ type: 'alert', text: jsShow(vals[0]), line, st: ctx.steps.length, t: ctx.now }); ctx.rec(undefined); return undefined; }
  if (nm.indexOf('Math.') === 0) {
    const m = nm.slice(5);
    if (m === 'random') { const r = ctx.rand(); ctx.rec(r); return r; }
    const nums = vals.map((x) => Number(prim(x)));
    return Math[m].apply(null, nums);
  }
  if (nm === 'setTimeout' || nm === 'setInterval') {
    const cb = vals[0];
    // Не функция (setTimeout(hi(), 1000) — hi уже вызвана, передан undefined) или встроенная (setTimeout(setTimeout, 5)): в уроке ничего не запланируется (в Chrome — таймер без дела); «мёртвый» таймер попадает в dead.
    if (!isFnV(cb) || !cb.$user) { ctx.tid += 1; (ctx.dead = ctx.dead || []).push({ id: ctx.tid, show: typeof cb === 'string' ? '"' + cb + '"' : jsShow(cb), sst: ctx.steps.length, line, rep: nm === 'setInterval' }); ctx.rec(ctx.tid); return ctx.tid; }
    ctx.tid += 1;
    const ms = Math.max(nm === 'setInterval' ? 1 : 0, Number(vals[1]) || 0);
    ctx.seq = (ctx.seq || 0) + 1;
    ctx.timers.push({ id: ctx.tid, at: ctx.now + ms, ms, cb, rep: nm === 'setInterval', args: vals.slice(2), seq: ctx.seq, line, runs: 0, name: fnName(cb), sst: ctx.steps.length });
    (ctx.tmSets = ctx.tmSets || []).push({ id: ctx.tid, at: ctx.now + ms, ms, rep: nm === 'setInterval', line, name: fnName(cb), sst: ctx.steps.length }); // журнал постановок (Урок 42): строка таймера виднеется с момента постановки
    ctx.rec(ctx.tid);
    return ctx.tid;
  }
  if (nm === 'clearTimeout' || nm === 'clearInterval') { const live = ctx.timers.some((t) => t.id === vals[0]); ctx.timers = ctx.timers.filter((t) => t.id !== vals[0]); ctx.cleared[vals[0]] = 1; (ctx.tmClears = ctx.tmClears || []).push({ id: vals[0], st: ctx.steps.length, at: ctx.now, line, live }); ctx.rec(undefined); return undefined; } // tmClears — журнал остановок (Урок 42; не sets: так назван журнал записей текста слоя dom3)
  // Ответ встроенной функции идёт в очередь «Расчёта» (иначе «Расчёт» строки с ней останавливался или брал чужой ответ).
  if (nm === 'String') { const r = jsShow(prim(vals[0])); ctx.rec(r); return r; }
  if (nm === 'Number') { const r = Number(prim(vals[0])); ctx.rec(r); return r; }
  if (nm === 'parseInt') { const r = parseInt(prim(vals[0]), vals[1]); ctx.rec(r); return r; }
  if (nm === 'toFixed') { const r = o.toFixed(vals[0]); ctx.rec(r); return r; }
  if (nm === 'isNaN') { const r = isNaN(prim(vals[0])); ctx.rec(r); return r; }
  if (nm === 'toString' && typeof o !== 'string') { const r = typeof o === 'number' ? o.toString(vals[0]) : jsShow(o); ctx.rec(r); return r; }
  // sort с функцией сравнения: каждое сравнение — вызов функции ученика (порядок сравнений — как у самого V8).
  if (nm === 'sort' && Array.isArray(o) && vals.length && vals[0] !== undefined) {
    const cb = vals[0];
    if (!isFnV(cb)) throw rtErr("TypeError: The comparison function must be either a function or undefined: " + jsShow(cb));
    o.sort((x, y) => { const svR = ctx.recs; ctx.recs = []; try { return Number(prim(callFn(ctx, cb, [x, y], line, { cbOf: 'sort' }))) || 0; } finally { ctx.recs = svR; } });
    ctx.mut = true; ctx.rec(o);
    return o;
  }
  if (typeof o === 'string') { const r = String.prototype[nm].apply(o, vals.map(prim)); ctx.rec(r); return r; }
  if (Array.isArray(o)) {
    if (CB_M[nm]) {
      const cb = vals[0];
      if (!isFnV(cb)) throw rtErr('TypeError: ' + v8What(cb) + ' is not a function');
      const res = nm === 'map' ? [] : nm === 'filter' ? [] : undefined;
      const len = o.length;
      for (let j = 0; j < len; j += 1) {
        // Встроенная функция колбэком (map(String)) свой ответ в очередь «Расчёта» строки не кладёт.
        const svR = ctx.recs; ctx.recs = [];
        let r;
        try { r = callFn(ctx, cb, [o[j], j, o], line, { cbOf: nm, item: j }); } finally { ctx.recs = svR; }
        if (nm === 'map') res.push(r);
        else if (nm === 'filter') { if (r) res.push(o[j]); }
        else if (nm === 'find' && r) { ctx.rec(o[j]); return o[j]; }
        else if (nm === 'findIndex' && r) { ctx.rec(j); return j; }
        else if (nm === 'some' && r) { ctx.rec(true); return true; }
        else if (nm === 'every' && !r) { ctx.rec(false); return false; }
      }
      const out = nm === 'map' || nm === 'filter' ? res : nm === 'find' ? undefined : nm === 'findIndex' ? -1 : nm === 'some' ? false : nm === 'every' ? true : undefined;
      ctx.rec(out);
      return out;
    }
    const r = Array.prototype[nm].apply(o, vals);
    if (nm !== 'at') ctx.mut = true;
    ctx.rec(r);
    return r;
  }
  throw rtErr('TypeError: ' + nodeSrc + ' is not a function');
}
// Вызов любой функции (урока или встроенной) с готовыми значениями.
function callFn(ctx, f, vals, line, info) {
  if (f.$user) return jsCallUser(f, vals, ctx, line, info);
  return callBuiltin(ctx, f, vals, line, '');
}
function refBase(ctx, name) {
  const v = varOf(ctx, name);
  if (v) {
    if (!v.init) throw rtErr("ReferenceError: Cannot access '" + name + "' before initialization");
    return v.val;
  }
  if (name === 'console') return { $console: 1 };
  if (name === 'Math') return { $math: 1 };
  if (name === 'undefined') return undefined;
  if (name === 'NaN') return NaN;
  if (name === 'length') return 0;   // как в Chrome: window.length (окон-фреймов нет)
  if (name === 'alert' || name === 'setTimeout' || name === 'setInterval' || name === 'clearTimeout' || name === 'clearInterval' || name === 'String' || name === 'Number' || name === 'parseInt' || name === 'isNaN') return { $fn: name };
  if (JE_EXT.page) { const g = JE_EXT.ref(name); if (g !== undefined) return g; } // DOM (Урок 23): document, window
  throw rtErr('ReferenceError: ' + name + ' is not defined');
}
function jsEval(n, ctx, line) {
  if (ctx.guard) ctx.guard();
  if (n.k === 'num' || n.k === 'str' || n.k === 'bool') return n.v;
  if (n.k === 'null') return null;
  if (n.k === 'und') return undefined;
  if (n.k === 'lit') return n.v;
  if (n.k === 'tpl') { let s = n.strs[0]; n.exprs.forEach((e, j) => { s += jsShow(prim(jsEval(e, ctx, line))) + n.strs[j + 1]; }); return s; }
  if (n.k === 'arr') {
    // Многоточие (Урок 20 React): массив и строка раскладываются; остальное — «x is not iterable», как в Chrome.
    const out = [];
    n.items.forEach((x) => {
      if (x.k !== 'spread') { out.push(jsEval(x, ctx, line)); return; }
      const v = jsEval(x.a, ctx, line);
      if (Array.isArray(v)) v.forEach((y) => out.push(y));
      else if (typeof v === 'string') Array.from(v).forEach((y) => out.push(y));
      else throw rtErr('TypeError: ' + srcOf(x.a) + ' is not iterable');
    });
    return out;
  }
  if (n.k === 'obj') {
    const o = {};
    n.props.forEach((p) => {
      if (!p.spread) { o[p.key] = jsEval(p.val, ctx, line); return; }
      const v = jsEval(p.val, ctx, line);
      if (typeof v === 'string') Array.from(v).forEach((y, j) => { o[j] = y; });
      else if (v && typeof v === 'object' && !('$user' in v)) Object.keys(v).forEach((k) => { o[k] = v[k]; });
    });
    return o;
  }
  if (n.k === 'fnx') return { $user: n, $clo: ctx.sc };
  if (n.k === 'typeof') {
    if (n.a.k === 'ref' && n.a.path.length === 1 && !varOf(ctx, n.a.path[0])) { try { return typeOfV(refBase(ctx, n.a.path[0])); } catch (e) { return 'undefined'; } }
    return typeOfV(jsEval(n.a, ctx, line));
  }
  if (n.k === 'neg') return -prim(jsEval(n.a, ctx, line));
  if (n.k === 'pos') return +prim(jsEval(n.a, ctx, line));
  if (n.k === 'not') return !jsEval(n.a, ctx, line);
  if (n.k === 'tern') return jsEval(n.c, ctx, line) ? jsEval(n.a, ctx, line) : jsEval(n.b, ctx, line);
  if (n.k === 'bin' && (n.op === '&&' || n.op === '||')) {
    const a = jsEval(n.a, ctx, line);
    if (n.op === '&&' ? !a : a) return a; // ленивое вычисление: правая сторона не считается
    return jsEval(n.b, ctx, line);
  }
  if (n.k === 'bin') return jsOp(n.op, jsEval(n.a, ctx, line), jsEval(n.b, ctx, line));
  if (n.k === 'ref') {
    const p = n.path;
    let v = refBase(ctx, p[0]);
    for (let j = 1; j < p.length; j += 1) {
      if (v === undefined || v === null) throw rtErr('TypeError: Cannot read properties of ' + (v === null ? 'null' : 'undefined') + " (reading '" + p[j] + "')");
      v = getProp(v, p[j]);
    }
    return v;
  }
  if (n.k === 'get') return getProp(jsEval(n.o, ctx, line), n.name);
  if (n.k === 'idx') { const o = jsEval(n.o, ctx, line); const k = jsEval(n.i, ctx, line); return getProp(o, typeof k === 'number' ? k : jsShow(prim(k))); }
  if (n.k === 'call') {
    let f, self;
    const fnN = n.fn;
    if (fnN.k === 'ref' && fnN.path.length > 1) {
      const base = jsEval({ k: 'ref', path: fnN.path.slice(0, -1) }, ctx, line);
      self = base;
      f = getProp(base, fnN.path[fnN.path.length - 1]);
    } else if (fnN.k === 'get') { self = jsEval(fnN.o, ctx, line); f = getProp(self, fnN.name); }
    else if (fnN.k === 'idx') { self = jsEval(fnN.o, ctx, line); const k = jsEval(fnN.i, ctx, line); f = getProp(self, k); }
    else f = jsEval(fnN, ctx, line);
    if (!isFnV(f)) throw rtErr('TypeError: ' + srcOf(fnN) + ' is not a function');
    const vals = n.args.map((a) => jsEval(a, ctx, line));
    // Безымянная функция в коробке (let add5 = make(5)) зовётся по имени коробки — как её назвал ученик.
    if (f.$user) { const r = jsCallUser(f, vals, ctx, line, f.$user.name ? undefined : { as: srcOf(fnN) }); ctx.rec(r); return r; }
    return callBuiltin(ctx, f, vals, line, srcOf(fnN));
  }
  if (n.k === 'upd') {
    const old = jsEval(n.target, ctx, line);
    const nv = jsOp(n.op, Number(prim(old)), 1);
    assignTo(ctx, n.target, nv, line);
    if (n.pre) return nv;
    return typeof old === 'number' ? old : Number(prim(old));
  }
  if (n.k === 'decl') {
    const v = varOf(ctx, n.name);
    if (n.kind === 'var' && !n.init) return undefined;
    v.val = n.init ? jsEval(n.init, ctx, line) : undefined;
    v.init = true; ctx.ch[n.name] = 'nw';
    return undefined;
  }
  if (n.k === 'set') {
    const v = varOf(ctx, n.name);
    if (v && !v.init) throw rtErr("ReferenceError: Cannot access '" + n.name + "' before initialization");
    if (!v && n.op) throw rtErr('ReferenceError: ' + n.name + ' is not defined');
    const nv = n.op ? jsOp(n.op, v.val, jsEval(n.val, ctx, line)) : jsEval(n.val, ctx, line);
    if (v && v.kind === 'const') throw rtErr('TypeError: Assignment to constant variable.');
    if (v) { v.val = nv; ctx.ch[n.name] = ctx.ch[n.name] || 'ch'; }
    else { const g = ctx.global || ctx.sc; if (g) scDef(g, n.name, { kind: 'global', val: nv, init: true }); else ctx.env[n.name] = { kind: 'global', val: nv, init: true }; if (ctx.order) ctx.order.push(n.name); ctx.ch[n.name] = 'nw'; }
    return nv;
  }
  if (n.k === 'pset') {
    const cur = n.op ? jsEval(n.target, ctx, line) : undefined;
    const nv = n.op ? jsOp(n.op, cur, jsEval(n.val, ctx, line)) : null;
    if (n.op) { assignTo(ctx, n.target, nv, line); return nv; }
    // Как в JS: сначала объект и ключ, потом значение.
    const tgt = n.target;
    let o, key;
    if (tgt.k === 'ref') { o = jsEval({ k: 'ref', path: tgt.path.slice(0, -1) }, ctx, line); key = tgt.path[tgt.path.length - 1]; }
    else if (tgt.k === 'get') { o = jsEval(tgt.o, ctx, line); key = tgt.name; }
    else { o = jsEval(tgt.o, ctx, line); const k = jsEval(tgt.i, ctx, line); key = typeof k === 'number' ? k : jsShow(prim(k)); }
    const v = jsEval(n.val, ctx, line);
    setProp(ctx, o, key, v);
    ctx.mut = true;
    return v;
  }
  return undefined;
}
function assignTo(ctx, tgt, v, line) {
  if (tgt.k === 'ref' && tgt.path.length === 1) { jsEval({ k: 'set', name: tgt.path[0], val: { k: 'lit', v } }, Object.assign(ctx, {}), line); return; }
  let o, key;
  if (tgt.k === 'ref') { o = jsEval({ k: 'ref', path: tgt.path.slice(0, -1) }, ctx, line); key = tgt.path[tgt.path.length - 1]; }
  else if (tgt.k === 'get') { o = jsEval(tgt.o, ctx, line); key = tgt.name; }
  else { o = jsEval(tgt.o, ctx, line); const k = jsEval(tgt.i, ctx, line); key = typeof k === 'number' ? k : jsShow(prim(k)); }
  setProp(ctx, o, key, v);
  ctx.mut = true;
}

// ── «ПАМЯТЬ» ─────────────────────────────────────────────────────────────────
// Снимок: коробки всего скрипта (fr 0) и коробки кадров вызова (fr 1, 2 … — «add ichida»), снизу вверх по стеку.
// Коробка: { name, kind, val, ch, nw, on, fr, fn, cells }. val — копия (массив и объект — на этот шаг).
// cells — для массива и объекта: индексы / ключи, которые изменились на этом шаге (подсветка ячейки).
// Сравнение ячеек «Памяти»: функция (в ней ссылка на свою область — круг) сравнивается по себе, а не текстом.
const FN_IDS = typeof WeakMap === 'function' ? new WeakMap() : null;
let fnIdN = 0;
const sameKey = (v) => JSON.stringify(v, (k, x) => (isFnV(x) ? 'ƒ#' + (FN_IDS ? (FN_IDS.get(x.$user) || (FN_IDS.set(x.$user, ++fnIdN), fnIdN)) : fnName(x)) : x === undefined ? '\u0000u' : x));
function memSnap(ctx) {
  const out = [];
  const prev = ctx.lastMem || [];
  const pv = {};
  prev.forEach((b) => { pv[b.fr + ':' + b.name] = b; });
  const add = (sc, nm, fr, fnm) => {
    const b = sc.vars[nm];
    if (!b.init || b.hid) return;
    const val = snapV(b.val);
    const old = pv[fr + ':' + nm];
    let ch = ctx.ch[nm] === 'ch', nw = ctx.ch[nm] === 'nw';
    let cells = null;
    let outs = null;
    let lenCh = false;
    let nks = null;
    if ((Array.isArray(val) || isObjV(val)) && old && (Array.isArray(old.val) || isObjV(old.val))) {
      cells = [];
      const keys = Array.isArray(val) ? val.map((x, j) => j) : Object.keys(val);
      // массив объектов (Урок 22): если в ячейке и до, и после шага объект — в cells ключи пар «индекс.ключ» ('1.coins'),
      // чтобы мигала только своя пара, а не вся ячейка; новая ячейка (push) и замена объекта не-объектом — по-прежнему индекс
      keys.forEach((k) => {
        if (sameKey(old.val[k]) === sameKey(val[k])) return;
        if (Array.isArray(val) && isObjV(val[k]) && isObjV(old.val[k])) {
          const ks = Object.keys(val[k]).filter((x) => sameKey(old.val[k][x]) !== sameKey(val[k][x]));
          if (ks.length && Object.keys(old.val[k]).every((x) => Object.prototype.hasOwnProperty.call(val[k], x))) { ks.forEach((x) => cells.push(k + '.' + x)); return; }
        }
        cells.push(k);
      });
      // pop и укорочение: 'len' в cells (как раньше); любое изменение длины — lenCh (подпись «length: N» мигает и при push);
      // уходящие ячейки — outs [{ i, v }] (вид: ячейка поднимается и тает)
      if (Array.isArray(val) && Array.isArray(old.val) && old.val.length > val.length) { cells.push('len'); outs = old.val.slice(val.length).map((v, j) => ({ i: val.length + j, v })); }
      if (Array.isArray(val) && Array.isArray(old.val) && old.val.length !== val.length) lenCh = true;
      if ((cells.length || lenCh) && !nw) ch = true;
      // объект: ключи, которых раньше не было, — новые пары (вид: въезжают в конец коробки, а не мигают как изменённые)
      if (isObjV(val) && isObjV(old.val)) { nks = Object.keys(val).filter((k) => !Object.prototype.hasOwnProperty.call(old.val, k)); if (!nks.length) nks = null; }
      if (!cells.length) cells = null;
    }
    if (!old && fr > 0) nw = true;
    out.push({ name: nm, kind: b.kind, val, ch, nw, cells, outs, lenCh, nks, on: !!(ctx.callStack || []).some((f) => f.box === b), fr, fn: fnm || '' });
  };
  const frames = ctx.frames || [];
  frames.forEach((f, fi) => f.scopes.forEach((sc) => sc.order.forEach((nm) => add(sc, nm, fi, f.name))));
  if (!frames.length && ctx.env) Object.keys(ctx.env).forEach((nm) => { const b = ctx.env[nm]; if (b.init) out.push({ name: nm, kind: b.kind, val: snapV(b.val), fr: 0, fn: '' }); });
  ctx.lastMem = out;
  return out;
}

// Вызов функции урока: шаг вызова → блок в своём кадре → шаг возврата.
function jsCallUser(f, vals, ctx, line, info) {
  const node = f.$user;
  if ((ctx.callStack || []).length >= ((ctx.L && ctx.L.depth) || JS_LIMITS.depth)) throw rtErr('RangeError: Maximum call stack size exceeded');
  const sc = mkScope(f.$clo || ctx.global, ctx.frames.length, 'fn');
  node.params.forEach((pn, j) => scDef(sc, pn, { kind: 'param', val: vals[j], init: true }));
  hoist(ctx, node.body, sc, true);
  const label = node.name || (info && (info.cbOf || info.via || info.as)) || '';
  const box = node.name ? varOf(Object.assign({}, ctx, { sc: f.$clo || ctx.global }), node.name) : null;
  ctx.ch = {};
  if (box && box.hid && box.val && box.val.$user === node) { box.hid = false; ctx.ch[node.name] = 'nw'; }
  const fr = { name: label, scopes: [sc], line };
  const svSc = ctx.sc;
  const svRecs = ctx.recs;
  ctx.recs = [];
  ctx.frames.push(fr);
  ctx.callStack.push({ name: label, box, line });
  ctx.sc = sc;
  const bind = node.params.map((pn, j) => ({ name: pn, val: snapV(vals[j]) }));
  ctx.pushStep({ line, call: label, depth: ctx.callStack.length, bind, args: vals.map((x) => snapV(x)), cb: info && info.cbOf ? info.cbOf : undefined, item: info ? info.item : undefined, fnLn: node.ln }, true);
  let ret;
  try { ctx.run(node.body); } catch (e) { if (e && e.$ret) ret = e.val; else { ctx.sc = svSc; ctx.recs = svRecs; throw e; } }
  ctx.recs = svRecs;
  ctx.frames.pop();
  ctx.callStack.pop();
  ctx.sc = svSc;
  ctx.ch = {};
  ctx.cur = line;
  ctx.pushStep({ line, ret: label, val: snapV(ret), depth: ctx.callStack.length + 1, cb: info && info.cbOf ? info.cbOf : undefined, item: info ? info.item : undefined }, true);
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
    if (s.k === 'for' || s.k === 'while') stLines(s.body.body, out);
  });
  return out;
}
// Строки условий else if ниже этого if (вся цепочка вниз).
function elifLines(s, acc) {
  const out = acc || [];
  if (s && s.alt && s.alt.elif && s.alt.body[0] && s.alt.body[0].k === 'if') { const n = s.alt.body[0]; out.push(n.ln); elifLines(n, out); }
  return out;
}
// Функции, объявленные в скрипте (все уровни): для меток «N marta» и серых блоков.
function allFns(list, acc) {
  const out = acc || [];
  (list || []).forEach((s) => {
    if (s.k === 'fn') { out.push({ name: s.name, ln: s.ln, to: s.to }); allFns(s.body, out); }
    if (s.k === 'if') { allFns(s.body.body, out); if (s.alt) allFns(s.alt.body, out); }
    if (s.k === 'block' || s.k === 'for' || s.k === 'while') allFns(s.body.body, out);
    if (s.k === 'decl' && s.init && s.init.k === 'fnx' && s.init.to > s.init.ln) { out.push({ name: s.name, ln: s.init.ln, to: s.init.to, expr: true }); allFns(s.init.body, out); }
  });
  return out;
}
const JS_BREAK = { $brk: 1 }, JS_CONT = { $cont: 1 };
// Выполнить скрипт (массив строк). Номер строки — с 1.
//   opts: { seed — зерно Math.random (по умолчанию 7), random — список чисел для Math.random по очереди,
//           limits — свои пределы { steps, loop, depth, timers, interval } }
function jsTrace(lines, file, opts) {
  const f = file || 'script.js';
  const o = opts || {};
  let prog;
  const synRes = (msg, ln) => ({ items: [{ type: 'err', text: 'Uncaught SyntaxError: ' + msg, line: ln || 1, file: f, st: 0 }], steps: [], mem: [], n: 0, syn: true, fns: [], timers: [] });
  try { prog = jsParse(jsTokens(lines), Math.max(1, lines.length)); } catch (e) {
    if (e && e.syn) return synRes(e.syn, e.ln);
    throw e;
  }
  const dup = dupCheck(prog);
  if (dup) return synRes("Identifier '" + dup.name + "' has already been declared", dup.ln);
  const L = Object.assign({}, JS_LIMITS, o.limits || {});
  const rnd = o.random ? (() => { let j = 0; const a = o.random; return () => a[(j++) % a.length]; })() : jsRng(o.seed == null ? 7 : o.seed);
  let global = mkScope(null, 0, 'global');
  const ctx = { global, sc: global, frames: [{ name: '', scopes: [global] }], callStack: [], out: [], ch: {}, steps: [], fstack: [], now: 0, tid: 0, seq: 0, timers: [], cleared: {}, rand: rnd, recs: [], lastMem: [] };
  ctx.fstack = ctx.callStack;
  ctx.L = L; // пределы (opts.limits) видны и вызовам функций
  ctx.rec = (v) => { ctx.recs.push(snapV(v)); };
  let nSteps = 0;
  ctx.guard = () => { nSteps += 1; if (nSteps > L.steps * 20) throw { inf: true, why: 'steps', ln: ctx.cur }; };
  hoist(ctx, prog, global, true);
  const fns = allFns(prog);
  // Шаг: строка, «Память» после неё. Несколько операторов одной строки — один шаг. Внутри функции — inFn и depth.
  // force — свой шаг всегда (вызов, возврат, проверка цикла).
  ctx.pushStep = (st, force) => {
    const last = ctx.steps[ctx.steps.length - 1];
    const cs = ctx.callStack;
    const fx = cs.length ? { inFn: cs[cs.length - 1].name, depth: cs.length } : {};
    const tm = ctx.inTimer ? { timer: ctx.inTimer, t: ctx.now } : {};
    // Ответы вызовов строки (calls) достаются шагу самой строки, а не шагам вызова и возврата внутри неё.
    if (!force && last && last.line === st.line && last.cond == null && last.call == null && !last.fnDecl && !last.loop && (last.inFn || null) === (fx.inFn || null) && (last.timer || null) === (tm.timer || null) && Object.keys(st).length === 1) {
      last.mem = memSnap(ctx);
      if (last.ret != null) last.stmt = true; // строка вызова досчиталась на шаге возврата: у шага есть «Расчёт» строки
      if (ctx.recs.length) { last.calls = (last.calls || []).concat(ctx.recs); ctx.recs = []; }
      return;
    }
    if (ctx.steps.length >= L.steps) throw { inf: true, why: 'steps', ln: st.line };
    const own = st.call == null && st.ret == null;
    const rec = own && ctx.recs.length ? { calls: ctx.recs } : {};
    if (own) ctx.recs = [];

    ctx.steps.push(Object.assign({ line: st.line, mem: memSnap(ctx) }, fx, tm, ctx.rl ? { rl: true } : {}, rec, st));
  };
  const step = (ln, extra) => ctx.pushStep(Object.assign({ line: ln }, extra || {}), !!extra);
  // Блок со своей областью (let / const внутри видны только в нём).
  const inBlock = (body, fn, hold) => {
    const sc = mkScope(ctx.sc, ctx.frames.length - 1, 'block');
    hoist(ctx, body, sc, false);
    const fr = ctx.frames[ctx.frames.length - 1];
    const sv = ctx.sc;
    ctx.sc = sc; fr.scopes.push(sc);
    if (hold) hold.cur = sc;
    // hold.cur — область, которая сейчас в кадре (for заменяет её копией на каждом круге).
    try { return fn(); } finally { ctx.sc = sv; const ix = fr.scopes.indexOf(hold ? hold.cur : sc); if (ix >= 0) fr.scopes.splice(ix, 1); }
  };
  const loopGuard = (count, ln) => { if (count > L.loop) throw { inf: true, why: 'loop', ln }; };
  const run = (list) => {
    for (const s of list) {
      if (s.k === 'fn') {
        ctx.ch = {}; ctx.cur = s.ln;
        const g = varOf(ctx, s.name);
        if (g && g.hid) g.hid = false;
        ctx.ch[s.name] = 'nw';
        step(s.ln, { fnDecl: s.name });
        continue;
      }
      if (s.k === 'ret') {
        ctx.ch = {}; ctx.cur = s.ln;
        const v = s.val ? jsEval(s.val, ctx, s.ln) : undefined;
        step(s.ln, { retVal: true, val: snapV(v), cx: s });
        throw { $ret: true, val: v };
      }
      if (s.k === 'break' || s.k === 'continue') { ctx.ch = {}; ctx.cur = s.ln; step(s.ln, { jump: s.k }); throw s.k === 'break' ? JS_BREAK : JS_CONT; }
      if (s.k === 'if') {
        ctx.ch = {}; ctx.cur = s.ln;
        const v = !!jsEval(s.cond, ctx, s.ln);
        // Цепочка else if: при true вопросы ниже не задаются — их строки «не проверялось», а не «пропущено».
        const unchecked = v ? elifLines(s) : [];
        const skip = (v ? (s.alt ? stLines(s.alt.body) : []) : stLines(s.body.body)).filter((x) => unchecked.indexOf(x) < 0);
        step(s.ln, { cond: v, skip, unchecked, cx: s.cond });
        if (v) inBlock(s.body.body, () => run(s.body.body)); else if (s.alt) inBlock(s.alt.body, () => run(s.alt.body));
        continue;
      }
      if (s.k === 'block') { inBlock(s.body.body, () => run(s.body.body)); continue; }
      if (s.k === 'while') {
        let it = 0;
        for (;;) {
          ctx.ch = {}; ctx.cur = s.ln;
          const v = !!jsEval(s.cond, ctx, s.ln);
          step(s.ln, { cond: v, loop: 'while', iter: it, ex: s.cond, skip: v || it ? [] : stLines(s.body.body) });
          if (!v) break;
          it += 1; loopGuard(it, s.ln);
          try { inBlock(s.body.body, () => run(s.body.body)); } catch (e) { if (e === JS_BREAK) break; if (e !== JS_CONT) throw e; }
        }
        continue;
      }
      if (s.k === 'for') {
        const lexFor = !!(s.init && s.init[0] && s.init[0].k === 'decl' && s.init[0].kind !== 'var');
        const loopSc = { cur: null };
        inBlock(s.init && s.init[0] && s.init[0].k === 'decl' ? s.init : [], () => {
          ctx.ch = {}; ctx.cur = s.ln;
          if (s.init) { s.init.forEach((x) => jsEval(x, ctx, s.ln)); step(s.ln, { loop: 'init', ex: s.init[0].k === 'decl' ? s.init[0].init : s.init[0] }); }
          let it = 0;
          for (;;) {
            ctx.ch = {}; ctx.cur = s.ln;
            const v = s.cond ? !!jsEval(s.cond, ctx, s.ln) : true;
            step(s.ln, { cond: v, loop: 'test', iter: it, ex: s.cond, skip: v || it ? [] : stLines(s.body.body) });
            if (!v) break;
            it += 1; loopGuard(it, s.ln);
            let brk = false;
            try { inBlock(s.body.body, () => run(s.body.body)); } catch (e) { if (e === JS_BREAK) brk = true; else if (e !== JS_CONT) throw e; }
            if (brk) break;
            ctx.ch = {}; ctx.cur = s.ln;
            // Как в JS: у каждого круга своя коробка let (функции из прошлых кругов, например в setTimeout, помнят своё i).
            if (lexFor) {
              const fr = ctx.frames[ctx.frames.length - 1];
              const old = ctx.sc, nsc = mkScope(old.up, old.fr, 'block');
              old.order.forEach((nm) => scDef(nsc, nm, Object.assign({}, old.vars[nm])));
              const ix = fr.scopes.indexOf(old);
              if (ix >= 0) fr.scopes[ix] = nsc;
              ctx.sc = nsc; loopSc.cur = nsc;
            }
            if (s.upd) { jsEval(s.upd, ctx, s.ln); step(s.ln, { loop: 'upd', iter: it, ex: s.upd }); }
          }
        }, loopSc);
        continue;
      }
      const last = ctx.steps[ctx.steps.length - 1];
      if (!(last && last.line === s.ln && last.cond == null)) ctx.ch = {};
      ctx.cur = s.ln;
      jsEval(s, ctx, s.ln);
      step(s.ln);
      const lst = ctx.steps[ctx.steps.length - 1];
      if (lst && lst.line === s.ln && !lst.cx && lst.cond == null && !lst.loop && !lst.retVal) lst.cx = s;
    }
  };
  ctx.run = run;
  ctx.prog = prog;
  const result = () => ({ items: ctx.out, steps: ctx.steps, mem: ctx.steps.map((x) => x.mem), n: ctx.steps.length, fns, timers: ctx.timerLog || [], end: ctx.now, dead: ctx.dead || [], tmSets: ctx.tmSets || [], tmClears: ctx.tmClears || [] });
  const fail = (e) => {
    if (e && e.rt) {
      const ln = e.ln || (ctx.cur || 0);
      ctx.out.push({ type: 'err', text: 'Uncaught ' + e.rt, line: ln, file: f, st: ctx.steps.length, t: ctx.now });
      ctx.steps.push({ line: ln, mem: memSnap(ctx), err: true });
      return true;
    }
    if (e && e.inf) {
      // Бесконечный цикл: в Chrome вкладка зависла бы; здесь — понятная остановка (inf: true — урок пишет своё объяснение).
      const ln = e.ln || ctx.cur || 0;
      // why: 'loop' — один цикл сделал больше L.loop кругов (почти наверняка бесконечный); 'steps' — вся программа
      // длиннее L.steps шагов (длинная, но, может быть, честная: урок не должен называть её бесконечной).
      const why = e.why || 'loop';
      ctx.out.push({ type: 'err', inf: true, why, text: why === 'loop' ? 'Uncaught RangeError: Loop stopped: more than ' + L.loop + ' repeats' : 'Uncaught RangeError: Program stopped: more than ' + L.steps + ' steps', line: ln, file: f, st: ctx.steps.length, t: ctx.now });
      ctx.steps.push({ line: ln, mem: memSnap(ctx), err: true, inf: true, why });
      return true;
    }
    if (e && e.$ret) return false;
    throw e;
  };
  // Ошибка основного кода останавливает его, но уже поставленные таймеры в Chrome всё равно срабатывают.
  const resetStack = () => { ctx.callStack.length = 0; ctx.frames.length = 1; ctx.frames[0].scopes.length = 1; ctx.sc = global; ctx.inTimer = null; };
  // Страница открылась заново (Урок 30, dom8.part.jsx): скрипт выполняется с нуля — новая область переменных, свои шаги с пометкой rl, слушатели ставит сам код.
  ctx.rerun = () => {
    const g = mkScope(null, 0, 'global');
    global = g; ctx.global = g; ctx.sc = g; ctx.frames = [{ name: '', scopes: [g] }]; ctx.callStack.length = 0; ctx.inTimer = null;
    ctx.timers = []; ctx.ch = {}; ctx.recs = [];
    ctx.rl = true;
    ctx.steps.push({ line: 0, mem: memSnap(ctx), reload8: true, rl: true });
    let stop = false;
    try { hoist(ctx, prog, g, true); run(prog); } catch (e) { if (fail(e) && e.inf) stop = true; else resetStack(); }
    ctx.rl = false;
    return stop;
  };
  // События (Урок 27): JE_EXT.evOn — прогон со слушателями (dom5.part.jsx); после основного кода (даже с ошибкой) слушатели живут и ждут нажатий.
  const ev = JE_EXT.evOn && JE_EXT.evOn();
  try { run(prog); } catch (e) { if (fail(e) && (e.inf || (!ctx.timers.length && !ev))) return result(); resetStack(); }
  if (ev && JE_EXT.after(ctx, fail, resetStack, f)) return result(); // «События (Урок 27)»
  // Таймеры: после основного кода — по виртуальному времени (раньше — раньше; одно время — по порядку создания).
  ctx.timerLog = [];
  let fired = 0;
  while (ctx.timers.length) {
    ctx.timers.sort((a, b) => a.at - b.at || a.seq - b.seq);
    const t = ctx.timers.shift();
    fired += 1;
    if (fired > L.timers) break;
    ctx.now = t.at;
    t.runs += 1;
    ctx.inTimer = t.id;
    ctx.timerLog.push({ id: t.id, at: t.at, rep: t.rep, n: t.runs, st: ctx.steps.length, ms: t.ms, name: t.name, sst: t.sst, line: t.line });
    if (t.rep) { if (t.runs < L.interval) { t.at += t.ms; ctx.seq += 1; t.seq = ctx.seq + 100000; ctx.timers.push(t); } else ctx.timerLog[ctx.timerLog.length - 1].cut = true; }
    // Ошибка в одном таймере не останавливает другие (как в Chrome).
    try { jsCallUser(t.cb, t.args, ctx, t.line, { timer: t.id, via: t.rep ? 'setInterval' : 'setTimeout' }); } catch (e) { ctx.callStack.length = 0; ctx.frames.length = 1; ctx.frames[0].scopes.length = 1; ctx.sc = global; ctx.inTimer = null; if (fail(e) && e.inf) return result(); }
    ctx.inTimer = null;
  }
  return result();
}
const jsRun = (lines, file, opts) => jsTrace(lines, file, opts).items;
const jsErr = (items) => (items || []).find((x) => x.type === 'err') || null;
const jsLogs = (items) => (items || []).filter((x) => x.type === 'log').map((x) => x.text);
const memVal = (tr, name) => { const m = tr && tr.mem && tr.mem[tr.mem.length - 1]; const b = m && m.find((x) => x.name === name && !x.fr); return b ? b : (m && m.find((x) => x.name === name)) || null; };
// Строки, которые выполнились (по шагам).
const ranLines = (tr) => (tr && tr.steps ? tr.steps.map((s) => s.line).filter((x, i, a) => a.indexOf(x) === i) : []);

// ── «РАСЧЁТ» ПО ШАГАМ ────────────────────────────────────────────────────────
// Главное выражение строки — шаг за шагом, в порядке JavaScript.
// «score + 5 * 2» → «10 + 5 * 2» (имена — значениями из «Памяти») → «10 + 10» → «20».
// Массив и объект — коротко: [5, 7, 9], {name: "Kodi"}; coins.length → [5, 7, 9].length → 3; a[1] → [5, 7, 9][1] → 7.
// Вызовы (функции урока, Math.random, методы) берут ответ из записи шага (calls) по порядку.
const CALC_SKIP_A = '\u0001', CALC_SKIP_B = '\u0002';
const isLitN = (n) => n && (n.k === 'num' || n.k === 'str' || n.k === 'bool' || n.k === 'und' || n.k === 'null' || n.k === 'val' || n.k === 'oref' || n.k === 'fnx');
const litOf = (v) => (typeof v === 'number' ? { k: 'num', v } : typeof v === 'string' ? { k: 'str', v } : typeof v === 'boolean' ? { k: 'bool', v } : v === null ? { k: 'null' } : v === undefined ? { k: 'und' } : { k: 'val', v });
const litVal = (n) => (n.k === 'und' ? undefined : n.k === 'null' ? null : n.v);
// Имя массива или объекта в «Расчёте» остаётся именем (oref: a[2], h.name), а не длинной записью значения.
const crefOf = (name, v) => (Array.isArray(v) || isObjV(v) || isFnV(v) || (v && v.$dom && JE_EXT.cref && JE_EXT.cref(v)) ? { k: 'oref', name, v } : litOf(v)); // JE_EXT.cref — список страницы (dom2.part.jsx, Урок 24)
// Короткая запись значения для «Расчёта»: строка в "…", массив [..], объект {ключ: …}, функция ƒ имя.
function calcVal(v, d) {
  if (v && v.$dom && JE_EXT.label) return JE_EXT.label(v); // DOM (Урок 23): button#start
  if (typeof v === 'string') return '"' + v + '"';
  if (Array.isArray(v)) return (d || 0) > 1 ? '[…]' : '[' + v.map((x) => calcVal(x, (d || 0) + 1)).join(', ') + ']';
  if (isFnV(v)) return 'ƒ ' + fnName(v);
  if (isObjV(v)) return (d || 0) > 1 ? '{…}' : '{' + Object.keys(v).map((k) => k + ': ' + calcVal(v[k], (d || 0) + 1)).join(', ') + '}';
  return jsShow(v);
}
function calcPrint(n) {
  if (!n) return '';
  let t;
  if (n.k === 'num') t = n.v < 0 ? '-' + String(-n.v) : String(n.v);
  else if (n.k === 'str') t = '"' + n.v + '"';
  else if (n.k === 'bool') t = String(n.v);
  else if (n.k === 'und') t = 'undefined';
  else if (n.k === 'null') t = 'null';
  else if (n.k === 'val') t = calcVal(n.v);
  else if (n.k === 'oref') t = n.name;
  else if (n.k === 'ref') t = n.path.join('.');
  else if (n.k === 'get') t = calcPrint(n.o) + '.' + n.name;
  else if (n.k === 'idx') t = calcPrint(n.o) + '[' + calcPrint(n.i) + ']';
  else if (n.k === 'call') t = calcPrint(n.fn) + '(' + n.args.map(calcPrint).join(', ') + ')';
  else if (n.k === 'bin') t = calcPrint(n.a) + ' ' + n.op + ' ' + calcPrint(n.b);
  else if (n.k === 'neg') t = '-' + calcPrint(n.a);
  else if (n.k === 'pos') t = '+' + calcPrint(n.a);
  else if (n.k === 'not') t = '!' + calcPrint(n.a);
  else if (n.k === 'typeof') t = 'typeof ' + calcPrint(n.a);
  else if (n.k === 'tern') t = calcPrint(n.c) + ' ? ' + calcPrint(n.a) + ' : ' + calcPrint(n.b);
  else if (n.k === 'arr') t = '[' + n.items.map(calcPrint).join(', ') + ']';
  else if (n.k === 'spread') t = '...' + calcPrint(n.a);
  else if (n.k === 'obj') t = '{' + n.props.map((p) => (p.spread ? '...' : p.key + ': ') + calcPrint(p.val)).join(', ') + '}';
  else if (n.k === 'tpl') { t = '`' + n.strs[0]; n.exprs.forEach((e, j) => { t += '${' + calcPrint(e) + '}' + n.strs[j + 1]; }); t += '`'; }
  else if (n.k === 'fnx') t = n.arrow ? '(' + n.params.join(', ') + ') => …' : 'function (' + n.params.join(', ') + ') {…}';
  else if (n.k === 'upd') t = n.pre ? n.op + n.op + calcPrint(n.target) : calcPrint(n.target) + n.op + n.op;
  else if (n.k === 'skip') return CALC_SKIP_A + calcPrint(n.a) + CALC_SKIP_B;
  else t = '…';
  return n.p && !isLitN(n) ? '(' + t + ')' : t;
}
const envHas = (env, k) => Object.prototype.hasOwnProperty.call(env, k);
// Имена — значениями из «Памяти»; a.b.c — имя значением, хвост — чтением свойства (get).
function calcSubst(n, env) {
  if (!n) return n;
  if (n.k === 'ref') {
    if (!envHas(env, n.path[0])) return n;
    // a.length, h.name — сразу значением; само имя массива / объекта — именем (oref).
    let v = env[n.path[0]];
    for (let j = 1; j < n.path.length; j += 1) { const r = safeGet(v, n.path[j]); if (r && r.$bad) return n; v = r; }
    return n.path.length > 1 ? litOf(v) : crefOf(n.path[0], v);
  }
  if (n.k === 'bin') return Object.assign({}, n, { a: calcSubst(n.a, env), b: calcSubst(n.b, env) });
  if (n.k === 'neg' || n.k === 'not' || n.k === 'typeof' || n.k === 'pos') return Object.assign({}, n, { a: calcSubst(n.a, env) });
  if (n.k === 'get') return Object.assign({}, n, { o: calcSubst(n.o, env) });
  if (n.k === 'idx') return Object.assign({}, n, { o: calcSubst(n.o, env), i: calcSubst(n.i, env) });
  if (n.k === 'tern') return Object.assign({}, n, { c: calcSubst(n.c, env) });
  if (n.k === 'call') return Object.assign({}, n, { args: n.args.map((a) => calcSubst(a, env)), fn: n.fn.k === 'ref' ? n.fn : calcSubst(n.fn, env) });
  if (n.k === 'tpl') return Object.assign({}, n, { exprs: n.exprs.map((e) => calcSubst(e, env)) });
  if (n.k === 'arr') return Object.assign({}, n, { items: n.items.map((e) => calcSubst(e, env)) });
  if (n.k === 'obj') return Object.assign({}, n, { props: n.props.map((p) => Object.assign({}, p, { val: calcSubst(p.val, env) })) });
  return n;
}
const safeGet = (o, k) => { try { return getProp(o, k); } catch (e) { return { $bad: 1 }; } };
// Один шаг: первое вычислимое место в порядке JavaScript (слева направо, глубже — раньше). q — очередь ответов вызовов.
function calcStep(n, q) {
  if (!n || isLitN(n)) return null;
  const sub = (key) => { const x = calcStep(n[key], q); return x ? Object.assign({}, n, { [key]: x }) : null; };
  if (n.k === 'bin') {
    if (!isLitN(n.a)) return sub('a');
    if (!isLitN(n.b)) return sub('b');
    return litOf(jsOp(n.op, litVal(n.a), litVal(n.b)));
  }
  if (n.k === 'neg' || n.k === 'not' || n.k === 'typeof' || n.k === 'pos') {
    if (!isLitN(n.a)) return sub('a');
    const v = litVal(n.a);
    return litOf(n.k === 'neg' ? -prim(v) : n.k === 'pos' ? +prim(v) : n.k === 'not' ? !v : typeOfV(v));
  }
  if (n.k === 'get') {
    // массив объектов (Урок 22): team[0].coins → 50 одним шагом, без промежуточной записи всего объекта {name: …, coins: …}.coins
    if (n.o && n.o.k === 'idx' && isLitN(n.o.o) && isLitN(n.o.i)) {
      const el = safeGet(litVal(n.o.o), litVal(n.o.i));
      if (isObjV(el) && !(el && el.$bad)) { const r = safeGet(el, n.name); if (!(r && r.$bad) && !isFnV(r)) return litOf(r); }
    }
    if (!isLitN(n.o)) return sub('o');
    const r = safeGet(litVal(n.o), n.name);
    return r && r.$bad ? null : isFnV(r) ? null : litOf(r);
  }
  if (n.k === 'idx') {
    if (!isLitN(n.o)) return sub('o');
    if (!isLitN(n.i)) return sub('i');
    const r = safeGet(litVal(n.o), litVal(n.i));
    return r && r.$bad ? null : litOf(r);
  }
  if (n.k === 'tern') {
    if (!isLitN(n.c)) return sub('c');
    const br = litVal(n.c) ? n.a : n.b;
    return q && q.env ? calcSubst(br, q.env) : br;
  }
  if (n.k === 'tpl') {
    for (let j = 0; j < n.exprs.length; j += 1) if (!isLitN(n.exprs[j])) { const x = calcStep(n.exprs[j], q); if (!x) return null; const ex = n.exprs.slice(); ex[j] = x; return Object.assign({}, n, { exprs: ex }); }
    let s = n.strs[0]; n.exprs.forEach((e, j) => { s += jsShow(prim(litVal(e))) + n.strs[j + 1]; });
    return litOf(s);
  }
  if (n.k === 'arr') {
    if (n.items.some((x) => x.k === 'spread')) return null;
    for (let j = 0; j < n.items.length; j += 1) if (!isLitN(n.items[j])) { const x = calcStep(n.items[j], q); if (!x) return null; const it = n.items.slice(); it[j] = x; return Object.assign({}, n, { items: it }); }
    if (n.items.some((x) => x.k === 'fnx')) return null; // функцию внутри «Расчёт» не раскрывает (было: undefined)
    return litOf(n.items.map(litVal));
  }
  if (n.k === 'obj') {
    if (n.props.some((p) => p.spread)) return null;
    for (let j = 0; j < n.props.length; j += 1) if (!isLitN(n.props[j].val)) { const x = calcStep(n.props[j].val, q); if (!x) return null; const ps = n.props.slice(); ps[j] = { key: ps[j].key, val: x }; return Object.assign({}, n, { props: ps }); }
    if (n.props.some((p) => p.val.k === 'fnx')) return null;
    const o = {}; n.props.forEach((p) => { o[p.key] = litVal(p.val); });
    return litOf(o);
  }
  if (n.k === 'call') {
    for (let j = 0; j < n.args.length; j += 1) if (!isLitN(n.args[j])) { const x = calcStep(n.args[j], q); if (!x) return null; const a = n.args.slice(); a[j] = x; return Object.assign({}, n, { args: a }); }
    const fp = n.fn.k === 'ref' ? n.fn.path.join('.') : '';
    if (/^Math\.(floor|round|ceil|abs|max|min|sqrt|pow|trunc)$/.test(fp)) return litOf(Math[fp.slice(5)].apply(null, n.args.map((a) => Number(prim(litVal(a))))));
    if (fp === 'console.log') return null;
    if (q && q.length) return litOf(q.shift());
    return null;
  }
  return null;
}
// ── «РАСЧЁТ» ПО СТОРОНАМ (урок 12): && и || — как в JS: сначала левая сторона (имена → значения → действия);
// когда она стала значением — решение: при «false &&» и «true ||» правая сторона серая «so'ralmadi» (узел skip),
// иначе её имена сразу становятся значениями. Итог — значение решающей стороны (как в JS).
const CALC_LOGIC = { '&&': 1, '||': 1 };
const isLogicN = (n) => !!n && n.k === 'bin' && !!CALC_LOGIC[n.op];
// Дети узла в порядке вычисления JS (для && / || в любом месте: внутри ? :, шаблона, аргументов, массива …).
const calcKids = (n) => (!n ? [] : n.k === 'bin' ? [n.a, n.b] : (n.k === 'neg' || n.k === 'not' || n.k === 'typeof' || n.k === 'pos') ? [n.a] : n.k === 'tern' ? [n.c, n.a, n.b] : n.k === 'tpl' ? n.exprs : n.k === 'call' ? n.args : n.k === 'arr' ? n.items : n.k === 'obj' ? n.props.map((p) => p.val) : n.k === 'get' ? [n.o] : n.k === 'idx' ? [n.o, n.i] : []);
const hasLogic = (n) => !!n && n.k !== 'skip' && (isLogicN(n) || calcKids(n).some(hasLogic));
const hasRefN = (n, env) => !!n && n.k !== 'skip' && ((n.k === 'ref' && envHas(env, n.path[0])) || (n.k === 'bin' && (hasRefN(n.a, env) || hasRefN(n.b, env))) || ((n.k === 'neg' || n.k === 'not' || n.k === 'typeof') && hasRefN(n.a, env)) || ((n.k === 'get') && hasRefN(n.o, env)) || (n.k === 'idx' && (hasRefN(n.o, env) || hasRefN(n.i, env))) || (n.k === 'call' && n.args.some((a) => hasRefN(a, env))));
const shortOf = (op, v) => (op === '&&' ? !v : !!v);
const openSide = (b, env) => (!hasLogic(b) && hasRefN(b, env) ? calcSubst(b, env) : b);
function cStep(n, env, q) {
  if (!n || isLitN(n) || n.k === 'skip') return null;
  if (n.k === 'ref') return envHas(env, n.path[0]) ? calcSubst(n, env) : null;
  if (isLogicN(n)) {
    if (!isLitN(n.a)) {
      const a = cStep(n.a, env, q);
      if (!a) return null;
      const o = Object.assign({}, n, { a });
      if (isLitN(a)) { o.dec = true; o.b = shortOf(n.op, litVal(a)) ? { k: 'skip', a: n.b } : openSide(n.b, env); }
      return o;
    }
    if (!n.dec) return Object.assign({}, n, { dec: true, b: shortOf(n.op, litVal(n.a)) ? { k: 'skip', a: n.b } : openSide(n.b, env) });
    if (n.b.k === 'skip') return litOf(litVal(n.a));
    if (!isLitN(n.b)) { const b = cStep(n.b, env, q); return b ? Object.assign({}, n, { b }) : null; }
    return litOf(litVal(n.b));
  }
  if (!hasLogic(n) && hasRefN(n, env)) return calcSubst(n, env);
  if (n.k === 'bin') {
    if (!isLitN(n.a)) { const a = cStep(n.a, env, q); return a ? Object.assign({}, n, { a }) : null; }
    if (!isLitN(n.b)) { const b = cStep(n.b, env, q); return b ? Object.assign({}, n, { b }) : null; }
    return litOf(jsOp(n.op, litVal(n.a), litVal(n.b)));
  }
  if (n.k === 'neg' || n.k === 'not' || n.k === 'typeof') {
    if (!isLitN(n.a)) { const a = cStep(n.a, env, q); return a ? Object.assign({}, n, { a }) : null; }
    const v = litVal(n.a);
    return litOf(n.k === 'neg' ? -v : n.k === 'not' ? !v : typeOfV(v));
  }
  // ? : — сначала условие; выбранная ветка с && / || остаётся именами (раскроется лениво), без них — значениями.
  if (n.k === 'tern') {
    if (!isLitN(n.c)) { const c = cStep(n.c, env, q); return c ? Object.assign({}, n, { c }) : null; }
    const br = litVal(n.c) ? n.a : n.b;
    return hasLogic(br) ? br : calcSubst(br, env);
  }
  // Шаблон, аргументы вызова, массив, объект, свойство, индекс: первый невычисленный ребёнок по порядку JS.
  const repl = (child, nw) => {
    if (n.k === 'tpl') return Object.assign({}, n, { exprs: n.exprs.map((x) => (x === child ? nw : x)) });
    if (n.k === 'call') return Object.assign({}, n, { args: n.args.map((x) => (x === child ? nw : x)) });
    if (n.k === 'arr') return Object.assign({}, n, { items: n.items.map((x) => (x === child ? nw : x)) });
    if (n.k === 'obj') return Object.assign({}, n, { props: n.props.map((p) => (p.val === child ? Object.assign({}, p, { val: nw }) : p)) });
    if (n.k === 'get') return Object.assign({}, n, { o: nw });
    if (n.k === 'idx') return Object.assign({}, n, n.o === child ? { o: nw } : { i: nw });
    return null;
  };
  for (const ch of calcKids(n)) {
    if (isLitN(ch)) continue;
    const x = cStep(ch, env, q);
    return x ? repl(ch, x) : null;
  }
  return calcStep(n, q);
}
// Шаги выражения node; mem — «Память» до строки; calls — ответы вызовов по порядку. Нет действий — пустой список.
function calcNode(node, mem, calls) {
  if (!node || isLitN(node)) return [];
  const env = {};
  (mem || []).forEach((b) => { if (!envHas(env, b.name) || b.fr) env[b.name] = b.val; });
  if (node.k === 'ref' && !envHas(env, node.path[0])) return [];
  if (node.k === 'ref' && node.path.length === 1) { const v = env[node.path[0]]; return [node.path[0], calcVal(v)]; }
  const q = (calls || []).slice();
  q.env = env; // ветки ? : ленивые: имена выбранной ветки становятся значениями, когда её выбрали
  const steps = [calcPrint(node)];
  let cur;
  if (hasLogic(node)) {
    cur = node;
    for (let g = 0; g < 24; g += 1) {
      const nx = cStep(cur, env, q);
      if (!nx) break;
      cur = nx; const t = calcPrint(cur);
      if (t !== steps[steps.length - 1]) steps.push(t);
    }
    return steps.length > 1 ? steps : [];
  }
  cur = calcSubst(node, env);
  if (calcPrint(cur) !== steps[0]) steps.push(calcPrint(cur));
  for (let g = 0; g < 24; g += 1) {
    const nx = calcStep(cur, q);
    if (!nx) break;
    cur = nx; const t = calcPrint(cur);
    if (t !== steps[steps.length - 1]) steps.push(t);
  }
  return steps.length > 1 ? steps : [];
}
// Шаги главного выражения строки; mem — «Память» до этой строки.
const IF_RE = /^\s*(?:\}\s*)?(?:else\s+)?if\s*\((.*)\)\s*\{?\s*$/;
const WHILE_RE = /^\s*while\s*\((.*)\)\s*\{?\s*$/;
function jsCalc(line, mem, calls) {
  let st;
  const m = IF_RE.exec(JS_Q(line)) || WHILE_RE.exec(JS_Q(line));
  try { st = jsParse(jsTokens([m ? m[1] : line]), 1, { fnDepth: 1 }); } catch (e) { return []; }
  const s0 = st && st[0];
  if (!s0) return [];
  return calcNode(m ? s0 : calcPick(s0), mem, calls); // m — условие if (…) / while (…)
}
// Главное выражение оператора для «Расчёта»: console.log(x) → x, let a = … → …, return … → …, a += 1 → a + 1.
function calcPick(s0) {
  let node = null;
  if (!s0) return null;
  if (s0.k === 'call' && s0.fn.k === 'ref' && s0.fn.path.join('.') === 'console.log' && s0.args.length === 1) node = s0.args[0];
  else if (s0.k === 'call') node = s0;
  else if (s0.k === 'decl') node = s0.init;
  else if (s0.k === 'ret') node = s0.val;
  else if (s0.k === 'set') node = s0.op ? { k: 'bin', op: s0.op, a: { k: 'ref', path: [s0.name] }, b: s0.val } : s0.val;
  else if (s0.k === 'upd') node = { k: 'bin', op: s0.op, a: s0.target, b: { k: 'num', v: 1 } };
  else if (s0.k === 'pset') node = s0.op ? { k: 'bin', op: s0.op, a: s0.target, b: s0.val } : s0.val;
  else node = s0;
  if (node && node.k === 'call' && node.fn.k === 'ref' && /^console\./.test(node.fn.path.join('.'))) return null;
  return node;
}
// Шаги «Расчёта» для шага k (с 1) по результату jsTrace: строка шага и «Память» до него.
//   Шаг вызова: «bonus(30) → amount = 30»; шаг цикла — его часть (начало, условие, i++).
const calcAt = (code, tr, k) => {
  const st = tr && tr.steps && tr.steps[k - 1];
  if (!st || st.err) return [];
  const before = k > 1 ? tr.steps[k - 2].mem || [] : [];
  if (st.call != null && !st.cb && st.bind) {
    const head = (st.call || 'ƒ') + '(' + (st.args || []).map((v) => calcVal(v)).join(', ') + ')';
    return st.bind.length ? [head, st.bind.map((b) => b.name + ' = ' + calcVal(b.val)).join(', ')] : [];
  }
  if (st.ret != null && !st.stmt) return [];
  if (st.ex) return calcNode(st.ex.k === 'upd' && st.ex.target.k === 'ref' ? { k: 'bin', op: st.ex.op, a: st.ex.target, b: { k: 'num', v: 1 } } : st.ex, before, st.calls);
  if (st.loop) return [];
  // cx — сам выполненный оператор шага (условие if; return; оператор в одну строку с if / for / стрелкой).
  if (st.cx) {
    const r = calcNode(st.cond != null ? st.cx : calcPick(st.cx), before, st.calls);
    // Голый вызов hi(); — ответ никуда не идёт: «hi() → undefined» только мешал бы.
    if (st.cx.k === 'call' && r.length === 2 && r[1] === 'undefined') return [];
    return r;
  }
  return jsCalc(code[st.line - 1] || '', before, st.calls);
};
// Шаги «Расчёта» шага upto или ближайшего раньше, где есть действие.
function lastCalc(code, tr, upto) {
  for (let k = Math.min(upto, tr && tr.n ? tr.n : 0); k >= 1; k -= 1) { const st = calcAt(code, tr, k); if (st.length) return st; }
  return [];
}
// «Расчёт» условия текущего шага (урок 11): условие последнего шага с cond не позже шага k.
function condCalc(code, tr, k) {
  const steps = (tr && tr.steps) || [];
  for (let j = Math.min(k, steps.length); j >= 1; j -= 1) if (steps[j - 1].cond != null) return calcAt(code, tr, j);
  return [];
}

// ── ПРОГОНЫ (уроки 11–12) ───────────────────────────────────────────────────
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
// Заменить значения в строках «let имя = …;» (несколько сразу).
const memShow = (v) => (typeof v === 'string' ? '"' + v + '"' : v === undefined ? 'undefined' : isFnV(v) ? 'ƒ' : Array.isArray(v) || isObjV(v) ? calcVal(v) : String(v));
const withVals = (code, vals) => code.map((l) => {
  const m = /^(\s*let\s+)([A-Za-z_$][\w$]*)(\s*=\s*)[^;]*;\s*$/.exec(l);
  return m && vals && Object.prototype.hasOwnProperty.call(vals, m[2]) ? m[1] + m[2] + m[3] + memShow(vals[m[2]]) + ';' : l;
});
// Значение для таблицы: true / false / число / "текст".
const valShow = (v) => (typeof v === 'string' ? '"' + v + '"' : v === undefined ? 'undefined' : Array.isArray(v) || isObjV(v) ? calcVal(v) : String(v));
// Стороны условия первого if: { logic, l, r, skipR, res, err }; mem — «Память» перед if.
function sidesOf(cond, mem) {
  let node;
  try { node = jsParseLine(cond)[0]; } catch (e) { return null; }
  if (!node) return null;
  const g = mkScope(null, 0, 'global');
  (mem || []).forEach((b) => { scDef(g, b.name, { kind: b.kind, val: b.val, init: true }); });
  const ctx = { global: g, sc: g, frames: [{ name: '', scopes: [g] }], callStack: [], out: [], ch: {}, steps: [], rec: () => {}, rand: Math.random, timers: [], cleared: {}, pushStep: () => {}, run: () => {} };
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

// =============================================================================
// ОБЩИЙ УЧЕБНЫЙ ДВИЖОК JAVASCRIPT — ВИД (React): раскраска, консоль, шаги, «Память», «Расчёт», таблицы прогонов.
// Нужны из урока (как в уроках 1–13): React, useState, useEffect, useRef, usePick, UI, L3, codeLine, reduceMotion, fillL.
// =============================================================================
// Подписи движка (урок может заменить: Object.assign(JE_UI, { … })).
const JE_UI = {
  inside: L3('{fn} ichida', 'внутри {fn}', 'inside {fn}'),
  anon: L3('funksiya', 'функция', 'function'),
  cb: L3('{m} uchun', 'для {m}', 'for {m}'),
  param: L3('parametr', 'параметр', 'parameter'),
  empty: L3("bo'sh", 'пусто', 'empty'),
  len: L3('uzunligi', 'длина', 'length'),
  iter: L3('{n}-aylanish', '{n}-й круг', 'round {n}'),
  timer: L3('{t} ms', '{t} мс', '{t} ms')
};
const jeFill = (l3, vars) => { const o = {}; Object.keys(l3).forEach((k) => { o[k] = String(l3[k]).replace(/\{(\w+)\}/g, (m, x) => (vars && vars[x] != null ? vars[x] : m)); }); return o; };
// Раскраска строки JS: куски для KzCode (пробел — отдельный кусок ' ').
function jsParts(text, lit) {
  const ts = jsLex(text, true);
  const out = [];
  ts.forEach((k, j) => {
    const prev = ts[j - 1];
    let c = 'j1-id';
    if (k.t === 'str' || k.t === 'tpl') c = 'j1-str';
    else if (k.t === 'num') c = 'j1-num';
    else if (k.t === 'cm') c = 'j1-cm';
    else if (k.t === 'kw' || k.t === 'ctl' || k.t === 'bool' || k.t === 'null' || k.t === 'tof' || k.t === 'fn' || k.t === 'ret' || k.t === 'loop' || k.t === 'jump' || k.t === 'rsv') c = 'j2-kw';
    else if (k.t === 'p') c = 'j1-punc';
    else if (k.t === 'bad') c = 'j1-bad';
    else if (k.t === 'id' && prev && prev.v === '.') c = 'j1-fn';
    else if (k.t === 'id' && (k.v === 'console' || k.v === 'alert' || k.v === 'Math')) c = 'j1-obj';
    else if (k.t === 'id' && ts[j + 1] && ts[j + 1].t === 'p' && ts[j + 1].v === '(') c = 'j1-fn';
    else if (k.t === 'id') c = 'j2-var';
    const on = lit && (lit === k.v || (lit === 'str' && (k.t === 'str' || k.t === 'tpl')) || (lit === 'val' && (k.t === 'str' || k.t === 'num')));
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
          <div key={i} className={'j1-con-row is-' + x.type + (hl === i ? ' is-hl' : '') + (x.t ? ' je-late' : '') + ' kz-a-drop'} style={{ '--dl': (i * 0.12) + 's' }}>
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

// ── ВЫПОЛНЕНИЕ ПО ШАГАМ: шаги загораются по очереди; строка if / for / while показывает ответ условия
// (true / false), строки пропущенной ветки гаснут, вывод и «Память» меняются в тот же миг.
// Новое (jsengine): loops — номер круга у строки цикла (loops[строка] = сколько раз тело началось),
//   timer — id таймера текущего шага и now — виртуальное время (мс), cb — вызов колбэка (forEach …) и номер элемента.
function traceView(T, k) {
  const steps = T.steps || [];
  const n = steps.length;
  const c = Math.min(k, n);
  const past = {}, skip = {}, cond = {}, unasked = {}, loops = {};
  for (let j = 0; j < c; j += 1) {
    const s = steps[j];
    if (j < c - 1 || k > n) past[s.line] = 1;
    if (s.call != null && s.clk != null) { [skip, cond, unasked].forEach((o) => { Object.keys(o).forEach((x) => { delete o[x]; }); }); } // Урок 31: каждая отправка (вызов от события) начинает метки веток заново
    if (s.cond != null) { cond[s.line] = s.cond; (s.skip || []).forEach((x) => { skip[x] = 1; }); (s.unchecked || []).forEach((x) => { unasked[x] = 1; }); }
    if (s.loop === 'test' || s.loop === 'while') loops[s.line] = s.cond ? s.iter + 1 : s.iter;
  }
  // Функции — сколько раз вернулись (метка у заголовка), начат ли первый вызов, создана ли, строка вызова,
  // пока JavaScript в блоке (стек вызовов), шаг возврата; блок ещё не вызванной функции — серый (wait).
  const calls = {}, started = {}, made = {}, stack = [];
  let retAt = null;
  for (let j = 0; j < c; j += 1) {
    const s = steps[j];
    if (s.fnDecl) made[s.fnDecl] = 1;
    if (s.call != null) { started[s.call] = 1; made[s.call] = 1; if (s.fnLn) started['@' + s.fnLn] = 1; stack.push(s.line); }
    if (s.ret != null) { calls[s.ret] = (calls[s.ret] || 0) + 1; stack.pop(); }
  }
  const curS = c && k <= n ? steps[c - 1] : null;
  if (curS && curS.ret != null) retAt = curS.line;
  const heads = {}, wait = {};
  (T.fns || []).forEach((fn) => {
    heads[fn.ln] = { name: fn.name, n: calls[fn.name] || 0, made: !!made[fn.name] };
    if (!started[fn.name] && !started['@' + fn.ln]) for (let x = fn.ln + 1; x < fn.to; x += 1) wait[x] = 1;
  });
  const err = T.items.find((x) => x.type === 'err');
  const errIn = err && (T.syn || err.st < c);
  return {
    cur: k > n || !c ? null : steps[c - 1].line,
    k: c,
    past, skip, cond, unasked, loops,
    calls, heads, wait, retAt,
    callAt: stack.length && k <= n ? stack[stack.length - 1] : null,
    step: curS,
    timer: curS && curS.timer ? curS.timer : null,
    now: curS && curS.t != null ? curS.t : 0,
    shown: T.syn ? T.items : T.items.filter((x) => x.st < c),
    errLine: errIn ? err.line : null,
    mem: c > 0 ? steps[c - 1].mem || [] : [],
    fresh: k <= n
  };
}
// ms — пауза между шагами (по умолчанию 560 мс; длинный цикл — урок может дать меньше).
function useTraceAnim(tr, key, ms) {
  const T = tr || { items: [], steps: [], n: 0 };
  const sig = (key != null ? key + '#' : '') + T.n + '|' + T.items.map((x) => x.type + ':' + x.line + ':' + x.text).join('|') + '|' + (T.steps || []).map((x) => x.line + (x.cond != null ? String(x.cond) : '')).join(',');
  const last = T.n;
  const [cur, setCur] = useState(99999);
  useEffect(() => {
    if (!last || T.syn || reduceMotion()) { setCur(99999); return undefined; }
    setCur(0);
    let k = 0;
    const t = setInterval(() => { k += 1; setCur(k); if (k > last) clearInterval(t); }, ms || 560);
    return () => clearInterval(t);
  }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps
  return traceView(T, cur > last ? 99999 : cur);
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
// замок. Массив — ряд ячеек с индексами 0, 1, 2 … и длиной; объект — пары «ключ: значение»; изменённая ячейка горит.
// Коробки кадра вызова (параметры, let внутри функции) — группой «add ichida» под общими; группа исчезает после return.
const J2_LOCK = <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor" /><path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>;
const jeCls = (v) => (typeof v === 'string' ? ' is-str' : typeof v === 'number' ? ' is-num' : typeof v === 'boolean' ? ' is-bool' : ' is-und');
function JeVal({ v, cells, rd, count, outs, lenCh, nks }) {
  const pick = usePick();
  const has = (k) => !!cells && cells.indexOf(k) >= 0;
  const rds = rd || [];
  if (Array.isArray(v)) {
    // rd — индексы, которые читает шаг: ячейка горит своим цветом; индекс за краем — пунктирная ячейка-призрак «undefined».
    const ghost = rds.filter((j) => j >= v.length && j === Math.floor(j)).sort((a, b) => a - b)[0];
    // новые ячейки (push) въезжают по очереди: у изменённой ячейки задержка по порядку среди изменённых
    const chs = (cells || []).filter((x) => typeof x === 'number');
    // массив объектов (Урок 22): ячейка — строкой «индекс │ пары», ячейки столбиком; читаемая ячейка горит, а в ней — читаемая пара
    // (rd: 'индекс.ключ'), изменённая пара мигает (cells: 'индекс.ключ'); массивы простых значений — как раньше
    if (v.some((x) => isObjV(x))) {
      const sub = (j, k2) => j + '.' + k2;
      return (
        <span className="je-arr is-objs">
          {v.map((x, j) => {
            const rdCell = rds.indexOf(j) >= 0 || rds.some((r) => typeof r === 'string' && r.indexOf(j + '.') === 0);
            return (
              <span key={j} className={'je-cell je-ocell' + (has(j) ? ' is-ch' : '') + (rdCell ? ' is-rd' : '')} style={chs.length > 1 && chs.indexOf(j) > 0 ? { '--cd': (chs.indexOf(j) * 0.4) + 's' } : undefined}>
                <i>{j}</i>
                {isObjV(x) ? (
                  <span className="je-obj">
                    {Object.keys(x).map((k2) => (
                      <span key={k2} className={'je-kv' + (has(sub(j, k2)) ? ' is-ch' : '') + (rds.indexOf(sub(j, k2)) >= 0 ? ' is-rd' : '')}><i>{k2}</i><b key={memShow(x[k2])} className={'je-cv' + jeCls(x[k2])}>{memShow(x[k2])}</b></span>
                    ))}
                  </span>
                ) : <b key={memShow(x)} className={'je-cv' + jeCls(x)}>{memShow(x)}</b>}
              </span>
            );
          })}
          {outs ? outs.map((o) => (
            <span key={'out' + o.i} className="je-cell je-ocell is-out" aria-hidden="true"><i>{o.i}</i><b className={'je-cv' + jeCls(o.v)}>{memShow(o.v)}</b></span>
          )) : null}
          {ghost != null ? <span key={'gh' + ghost} className="je-cell je-ocell is-ghost is-rd"><i>{ghost}</i><b className="je-cv is-und">undefined</b></span> : null}
          <em key={'len' + v.length} className={'je-len' + (has('len') || lenCh ? ' is-ch' : '') + (rds.indexOf('len') >= 0 ? ' is-rd' : '')}>{pick(JE_UI.len)}: {v.length}</em>
        </span>
      );
    }
    return (
      <span className="je-arr">
        {v.map((x, j) => (
          <span key={j} className={'je-cell' + (has(j) ? ' is-ch' : '') + (rds.indexOf(j) >= 0 ? ' is-rd' : '')} style={chs.length > 1 && chs.indexOf(j) > 0 ? { '--cd': (chs.indexOf(j) * 0.4) + 's' } : undefined}>
            {count ? <u className="je-cn">{j + 1}</u> : null}<b key={memShow(x)} className={'je-cv' + jeCls(x)}>{memShow(x)}</b><i>{j}</i>
          </span>
        ))}
        {outs ? outs.map((o) => (
          <span key={'out' + o.i} className="je-cell is-out" aria-hidden="true"><b className={'je-cv' + jeCls(o.v)}>{memShow(o.v)}</b><i>{o.i}</i></span>
        )) : null}
        {ghost != null ? <span key={'gh' + ghost} className="je-cell is-ghost is-rd"><b className="je-cv is-und">undefined</b><i>{ghost}</i></span> : null}
        {!v.length && ghost == null ? <span className="je-cell is-empty"><b>{pick(JE_UI.empty)}</b></span> : null}
        <em key={'len' + v.length} className={'je-len' + (has('len') || lenCh ? ' is-ch' : '') + (rds.indexOf('len') >= 0 ? ' is-rd' : '')}>{pick(JE_UI.len)}: {v.length}</em>
      </span>
    );
  }
  if (isObjV(v)) {
    return (
      <span className="je-obj">
        {Object.keys(v).map((k2) => (
          <span key={k2} className={'je-kv' + (nks && nks.indexOf(k2) >= 0 ? ' is-new' : has(k2) ? ' is-ch' : '') + (rds.indexOf(k2) >= 0 ? ' is-rd' : '')}><i>{k2}</i><b key={memShow(v[k2])} className={'je-cv' + jeCls(v[k2])}>{memShow(v[k2])}</b></span>
        ))}
        {!Object.keys(v).length ? <span className="je-kv is-empty"><b>{pick(JE_UI.empty)}</b></span> : null}
      </span>
    );
  }
  return null;
}
function JeBox({ b, lit, reads, count, land }) {
  const pick = usePick();
  if (b.kind === 'function' || isFnV(b.val)) {
    return (
      <div className={'j2-box j3-box j7-fbox is-t-function' + (b.nw ? ' is-new' : '') + (b.on ? ' is-on' : '') + (lit === b.name ? ' is-lit' : '')}>
        <span className="j2-box-n">{b.kind === 'const' ? J2_LOCK : null}{b.name}</span>
        <b className="j2-box-v j7-fv">ƒ</b>
        <span className="j3-type">function</span>
      </div>
    );
  }
  const big = Array.isArray(b.val) || isObjV(b.val);
  const tp = b.val === null ? 'null' : Array.isArray(b.val) ? 'array' : typeof b.val;
  return (
    <div className={'j2-box j3-box is-' + b.kind + ' is-t-' + (b.emp ? 'emp' : tp) + (big ? ' je-big' : '') + (b.nw ? ' is-new' : '') + (b.ch ? ' is-ch' : '') + (lit === b.name ? ' is-lit' : '') + (b.nw && !big && land && land.indexOf(memShow(b.val)) >= 0 ? ' je-land' : '')}>
      <span className="j2-box-n">{b.kind === 'const' ? J2_LOCK : null}{b.name}</span>
      {b.emp ? <b className="j2-box-v is-emp" aria-hidden="true" /> : big ? <JeVal v={b.val} cells={b.cells} outs={b.outs} lenCh={b.lenCh} nks={b.nks} count={count} rd={reads ? reads.filter((x) => x.name === b.name).map((x) => (x.k != null ? x.i + '.' + x.k : x.i)) : null} /> : <b key={memShow(b.val)} className={'j2-box-v' + jeCls(b.val)}>{memShow(b.val)}</b>}
      {!b.emp ? <span className="j3-type">{Array.isArray(b.val) ? (JE_UI.arrType ? pick(JE_UI.arrType) : 'object · array') : isObjV(b.val) && JE_UI.objType ? pick(JE_UI.objType) : b.val === null ? 'object' : typeof b.val}</span> : null}
      {b.kind !== 'global' ? <em>{b.kind === 'param' ? pick(JE_UI.param) : b.kind}</em> : null}
    </div>
  );
}
function JsMem({ mem, lit, title, empty, cls, reads, count }) {
  const pick = usePick();
  const list = mem || [];
  const top = list.filter((b) => !b.fr);
  // вещь, ушедшая из массива на этом шаге (pop): новая коробка с тем же значением «прилетает» (je-land)
  const land = [];
  list.forEach((b) => { if (b.outs) b.outs.forEach((o) => land.push(memShow(o.v))); });
  const frs = [];
  list.filter((b) => b.fr).forEach((b) => { let g = frs.find((x) => x.fr === b.fr); if (!g) { g = { fr: b.fr, fn: b.fn, boxes: [] }; frs.push(g); } g.boxes.push(b); });
  return (
    <div className={'j2-mem' + (cls ? ' ' + cls : '')} translate="no">
      <div className="j2-mem-h"><i aria-hidden="true" />{pick(title || UI.mem)}</div>
      <div className="j2-mem-row">
        {top.map((b) => <JeBox key={b.name} b={b} lit={lit} reads={reads} count={count} land={land} />)}
        {!list.length ? <span className="j2-mem-empty">{pick(empty || UI.memEmpty)}</span> : null}
      </div>
      {frs.map((g) => (
        <div key={'f' + g.fr} className="je-frame kz-a-drop">
          <div className="je-frame-h">{pick(jeFill(JE_UI.inside, { fn: g.fn && !CB_M[g.fn] ? g.fn : g.fn ? pick(jeFill(JE_UI.cb, { m: g.fn })) : pick(JE_UI.anon) }))}</div>
          <div className="j2-mem-row">{g.boxes.map((b) => <JeBox key={b.name} b={b} lit={lit} />)}</div>
        </div>
      ))}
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

// ── «РАСЧЁТ» — полоса шагов выражения (данные — calcAt / lastCalc / condCalc / jsCalc из ядра).
const J4_CALC = L3('Hisob', 'Расчёт', 'Calculation');
// Строка шага «Расчёта»: обычные куски — раскраской JS, сторона «so'ralmadi» — серой с меткой UI.unchecked.
function calcPieces(t, pick) {
  const parts = String(t).split(/\u0001([^\u0002]*)\u0002/);
  if (parts.length === 1) return jsParts(t);
  return parts.map((x, i) => (i % 2 ? <span key={'s' + i} className="j6b-skip">{jsParts(x)}<i>{pick(UI.unchecked)}</i></span>
    : <React.Fragment key={'n' + i}>{jsParts(x)}</React.Fragment>));
}
// Небулев итог условия (число, текст) — пометка «true kabi» / «false kabi»: так его видит if.
const truthLab = (t) => (/^-?\d+(\.\d+)?$/.test(t) ? (Number(t) ? UI.truthy : UI.falsy) : /^".*"$/.test(t) ? (t.length > 2 ? UI.truthy : UI.falsy) : t === 'undefined' || t === 'null' ? UI.falsy : null);
function JsCalc({ steps, cls, still, noTruthy }) {
  const pick = usePick();
  const list = steps || [];
  const sig = list.join('|');
  const [k, setK] = useState(still ? list.length : 1);
  const rowRef = useRef(null);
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
            {!noTruthy && i === list.length - 1 && i > 0 && truthLab(t) ? <span className="j6b-truthy">{pick(truthLab(t))}</span> : null}
          </span>
        ))}
        {!list.length ? <span className="j4-calc-empty">…</span> : null}
      </div>
    </div>
  );
}

// ── ТАБЛИЦЫ ПРОГОНОВ (уроки 11–12).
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
const tblRows = (runs, wantOf, pick) => runs.map((r) => ({ v: r.v, want: wantOf(r.v), ok: runOk(r, wantOf(r.v)), got: r.err ? pick(UI.err) : r.lines.length ? r.lines.join(' · ') : '—' }));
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
const rows2 = (runs, wantOf, pick) => runs.map((r) => ({ vals: r.vals, sides: r.sides, out: r.err ? pick(UI.err) : r.lines.length ? r.lines.join(' · ') : '—', ok: wantOf ? runOk(r, wantOf(r.vals)) : true }));
