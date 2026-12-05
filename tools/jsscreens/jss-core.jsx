// =============================================================================
// БИБЛИОТЕКА ЭКРАНОВ КУРСА JAVASCRIPT — ЯДРО (без JSX и без React): код урока на трёх языках, разбор ввода ученика,
// проверка пропуска прогонами, своё задание с чек-листом. Подключается после ../jsengine/jsengine.jsx, перед
// jss-screens.jsx; отдельно — в тестах (tools/jsscreens/test/). Описание — tools/jsscreens/README.md.
// От урока нужны: L3, fillL, LANGS, OUT (строки консоли: { ключ: L3 }), UI, C.
// =============================================================================

// ── Код урока: строки консоли на языке урока; код каждого языка свой.
const jssOutL = (k, l) => { const o = typeof OUT !== 'undefined' && OUT[k]; if (!o) return String(k); return o[l] !== undefined ? o[l] : o.ru; };
const logL = (k, l) => '  console.log("' + jssOutL(k, l) + '");';
const byLang = (fn) => L3(fn('uz'), fn('ru'), fn('en'));
// if с let-строками: lets — строки «let …;», cond — условие, yes / no — ключи OUT (no — ветка else, можно без неё).
const ifCode = (lets, cond, yes, no) => byLang((l) => lets.concat(['if (' + cond + ') {', logL(yes, l)], no ? ['} else {', logL(no, l)] : [], ['}']));
// Строки let по именам и значениям: letsOf(['hasKey', 'lives'], { hasKey: true, lives: 3 }).
const letsOf = (names, vals) => names.map((n) => 'let ' + n + ' = ' + valShow(vals[n]) + ';');
const codeOfL = (pick, x) => (Array.isArray(x) ? x : pick(x));
// Ожидаемый вывод: ключ OUT, L3 или готовый текст → текст на языке урока.
const jssText = (pick, x) => (x == null ? null : typeof x === 'string' ? (typeof OUT !== 'undefined' && OUT[x] ? pick(OUT[x]) : x) : pick(x));

// ── Мелкие общие помощники уроков 11–12.
const hasCyr = (s) => /[Ѐ-ӿ]/.test(String(s || '').replace(/(["'`]).*?\1/g, ''));
const praiseAt = (x, r) => (Array.isArray(x) ? x[r % x.length] : x);
// Та же причина ещё раз: через раз к тексту дописывается невидимый U+200B, и панель ошибки открывается снова.
const zwOdd = (m, n) => { if (!m || typeof m !== 'object' || n % 2 === 0) return m; const o = {}; for (const k in m) o[k] = m[k] + '​'; return o; };
const shuffled = (n) => { const a = Array.from({ length: n }, (x, i) => i); for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
// Ответ в пропуск: умные кавычки → обычные, без «;», без «}» в начале и «{» в конце (их ученик мог дописать).
const gapAnswer = (x) => JS_Q(x).trim().replace(/;$/, '').trim().replace(/^\}\s*/, '').replace(/\s*\{$/, '').trim();
const ASSIGN_RE = /(^|[^=!<>])=([^=]|$)/;
const CMP_OPS = /(===|!==|==|!=|>=|<=|>|<)/g;
const isLogicV = (v) => /&&|\|\|/.test(v);
const cmpCount = (v) => (String(v).match(CMP_OPS) || []).length;
const jssNode = (v) => { try { return jsParseLine(v)[0]; } catch (e) { return null; } };
// Стороны условия: листья цепочки && / ||; имена коробок в стороне.
const leavesOf = (n, acc) => { const out = acc || []; if (isLogicN(n)) { leavesOf(n.a, out); leavesOf(n.b, out); } else out.push(n); return out; };
const refsOf = (n, acc) => { const out = acc || []; if (!n || typeof n !== 'object') return out; if (n.k === 'ref') out.push(n.path[0]); ['a', 'b'].forEach((k) => refsOf(n[k], out)); return out; };

// ── Общие причины ввода (слово ученика в них не звучит). Урок может заменить любую: C.cm = { … } или cm у экрана.
const JSS_CM = {
  empty: L3("Bo'sh joyga shart yozing.", 'Впиши условие в пропуск.', 'Type the condition into the gap.'),
  cyr: L3("Kodda rus harflari bor. Kod faqat lotin harflari bilan yoziladi.", 'В коде есть русские буквы. Код пишется только латиницей.', 'There are Russian letters in the code. Code is written in Latin letters only.'),
  assign: L3("Bitta tenglik belgisi qutiga soladi, solishtirmaydi. Bu yerda solishtirish kerak.", 'Один знак равно кладёт в коробку, а не сравнивает. Здесь нужно сравнение.', 'One equals sign puts into a box; it doesn\'t compare. Here you need a comparison.'),
  gtEq: L3("Bunday belgida tenglik belgisi doim ikkinchi turadi, oldida bo'sh joy bo'lmaydi. Tugmalar qatoridan oling.", 'В таком знаке знак равно всегда стоит вторым, без пробела перед ним. Возьми его из ряда клавиш.', 'In this sign, the equals sign always comes second, with no space before it. Take it from the key row.'),
  amp: L3("Bitta belgi yetmaydi: ikkita bir xil belgi ketma-ket kerak. Tugmalar qatoridan oling.", 'Одного значка мало: нужны два одинаковых подряд. Возьми из ряда клавиш.', 'One sign isn\'t enough: you need two of the same in a row. Take it from the key row.'),
  word: L3("JavaScript so'zni tushunmaydi, inglizchasini ham. Unga belgi kerak: tugmalar qatoridan oling.", 'JavaScript не понимает слово, даже английское. Ему нужен знак: возьми из ряда клавиш.', 'JavaScript doesn\'t understand words here, not even English ones. It needs a sign: take it from the key row.'),
  halfL: L3("Chap tomonda quti nomi yo'q. Har bir tomon to'liq savol bo'ladi: quti nomi, belgi, son. Quti nomini yana bir marta yozing.", 'Слева нет имени коробки. Каждая сторона — полный вопрос: имя коробки, знак, число. Напиши имя коробки ещё раз.', 'There\'s no box name on the left. Each side is a full question: box name, sign, number. Write the box name again.'),
  half: L3("O'ng tomonda quti nomi yo'q. Har bir tomon to'liq savol bo'ladi: quti nomi, belgi, son. Quti nomini yana bir marta yozing.", 'Справа нет имени коробки. Каждая сторона — полный вопрос: имя коробки, знак, число. Напиши имя коробки ещё раз.', 'There\'s no box name on the right. Each side is a full question: box name, sign, number. Write the box name again.'),
  name: L3("Bunday quti yo'q. Xotiradagi quti nomlariga qarang: harflari xuddi shunday bo'lsin.", 'Такой коробки нет. Посмотри на имена в «Памяти»: буквы должны совпадать.', 'There\'s no such box. Look at the names in Memory: the letters must match exactly.'),
  syntax: L3("Konsolda qizil xabar chiqdi: JavaScript shartni tushunmadi. Har bir tomonni tekshiring: quti nomi, belgi, son.", 'В консоли красное сообщение: JavaScript не понял условие. Проверь каждую сторону: имя коробки, знак, число.', 'There\'s a red message in the console: JavaScript didn\'t understand the condition. Check each side: box name, sign, number.')
};
const jssCm = (id, extra) => Object.assign({}, JSS_CM, (typeof C !== 'undefined' && C.cm) || {}, (C[id] && C[id].cm) || {}, extra || {});

// Разбор ввода условия (порядок — решение урока 12): gtEq → assign → amp → word → halfL / half (SyntaxError или
// сторона — голое число) → name → syntax. Пустое и русские буквы проверяет экран раньше. M — тексты (jssCm).
function jssInput(v, runs, M) {
  if (/=>|=<|[<>]\s+=/.test(v)) return M.gtEq;
  if (ASSIGN_RE.test(v)) return M.assign;
  if (/(^|[^&])&(?!&)/.test(v) || /(^|[^|])\|(?!\|)/.test(v)) return M.amp;
  if (/(^|[^\p{L}\p{N}_$])(and|or|va|yoki)(?![\p{L}\p{N}_$])/iu.test(v)) return M.word;
  const syn = runs.some((x) => x.tr.syn);
  if (syn) {
    if (/^\s*(&&|\|\||===|!==|==|!=|>=|<=|>|<)/.test(v)) return M.halfL;
    if (/(&&|\|\|)\s*(===|!==|==|!=|>=|<=|>|<|$)/.test(v)) return M.half;
  }
  const node = jssNode(v);
  if (node && isLogicN(node)) {
    const ni = leavesOf(node).findIndex((n) => n.k === 'num');
    if (ni >= 0) return ni === 0 ? M.halfL : M.half;
  }
  if (!syn && runs.some((x) => x.err && /is not defined/.test(x.err))) return M.name;
  if (runs.some((x) => x.err)) return M.syntax;
  return null;
}

// ── Проверка пропуска прогонами. cfg экрана gap: sets — значения let всех прогонов (первые show — в таблице,
// остальные скрытые), want(vals) → ключ OUT / L3 / текст, reasons(ctx) → null | L3 | { m, at }, varsOf(vals) → {…}
// для текста C[id].msgs.wrong, check(ctx) — своя проверка целиком (своё задание), pass — ключ OUT «прошёл» для
// таблицы без want. Возвращает null (верно) или { m, at (vals прогона на экране), rows, flags }.
function jssRowsFor(cfg, pick, runs, fail) {
  const show = cfg.show == null ? runs.length : cfg.show;
  const vis = runs.filter((x, i) => i < show || x === fail);
  if (!cfg.want) {
    const pass = jssText(pick, cfg.pass);
    return rows2(vis, null, pick).map((x, i) => Object.assign(x, { ok: pass ? vis[i].lines.indexOf(pass) >= 0 : true }));
  }
  return rows2(vis, (vals) => jssText(pick, cfg.want(vals)), pick);
}
function jssCtx(cfg, id, v, codeOf, pick) {
  const M = (C[id] && C[id].msgs) || {};
  const runs = jssRuns(codeOf(v), cfg.sets);
  const wantOf = cfg.want ? (vals) => jssText(pick, cfg.want(vals)) : null;
  const fails = wantOf ? runs.filter((x) => !runOk(x, wantOf(x.vals))) : [];
  const same = (a, b) => Object.keys(b).every((k) => a[k] === b[k]);
  return {
    v, runs, fails, wantOf, pick, M, cm: jssCm(id, cfg.cm), node: jssNode(v),
    logic: isLogicV(v), cmpN: cmpCount(v),
    has: (x, k) => !!x && x.lines.indexOf(jssText(pick, k)) >= 0,
    at: (vals) => runs.find((x) => same(x.vals, vals)),
    fill: fillL
  };
}
function jssGapCheck(cfg, id, v, codeOf, pick) {
  const ctx = jssCtx(cfg, id, v, codeOf, pick);
  ctx.iss = jssInput(v, ctx.runs, ctx.cm);
  const rowsAt = (x) => jssRowsFor(cfg, pick, ctx.runs, x);
  if (cfg.check) {
    const r = cfg.check(ctx);
    if (!r) return null;
    return { m: r.m, at: r.at ? r.at.vals : null, rows: r.rows === false ? null : r.rows || (r.iss ? null : rowsAt(r.at || null)), flags: r.flags || null };
  }
  if (ctx.iss) return { m: ctx.iss };
  if (!ctx.fails.length) return null;
  let r = cfg.reasons ? cfg.reasons(ctx) : null;
  if (r && !r.m) r = { m: r, at: ctx.fails[0] };
  if (!r) {
    const f = ctx.fails[0];
    const vars = Object.assign({}, cfg.varsOf ? cfg.varsOf(f.vals) : f.vals, { need: ctx.wantOf(f.vals), got: f.lines.length ? f.lines.join(' · ') : '—' });
    r = { m: fillL(ctx.M.wrong, vars), at: f };
  }
  const at = r.at || ctx.fails[0];
  return { m: r.m, at: at.vals, rows: rowsAt(at) };
}

// ── Своё задание «условие из двух сторон» (урок 12, S8) как готовая проверка: cfg.check = jssOwnLogic({ … }).
//   two — две стороны через && / ||, full — каждая сторона полный вопрос (голое имя можно только из bareOk),
//   diff — разные коробки, mix — кто-то прошёл, кто-то нет (pass — ключ OUT «прошёл»). Причины — C[id].msgs:
//   single, bare, same, always, never. Флаги чек-листа: { two, full, mix }.
function jssOwnLogic(o) {
  const okBare = o.bareOk || [];
  const bareLeaf = (n) => !!n && ((n.k === 'ref' && !(n.path.length === 1 && okBare.indexOf(n.path[0]) >= 0)) || n.k === 'num' || n.k === 'str' || n.k === 'bool');
  return (ctx) => {
    const M = ctx.M;
    const node = ctx.node;
    const two = !!node && hasLogic(node);
    const full = !!node && !leavesOf(node).some(bareLeaf);
    const boxes = {};
    if (node) leavesOf(node).forEach((n) => refsOf(n).forEach((x) => { boxes[x] = 1; }));
    const diff = Object.keys(boxes).length >= 2;
    const pass = ctx.runs.filter((x) => ctx.has(x, o.pass)).length;
    const all = ctx.runs.length;
    const mix = pass > 0 && pass < all;
    const flags = { two: two && diff, full, mix };
    if (ctx.iss) return { m: ctx.iss, iss: true }; // поломку ввода чек-лист не оценивает
    if (!two) return { m: M.single, flags };
    if (!full) return { m: M.bare, flags };
    if (!diff) return { m: M.same, flags };
    if (pass === all) return { m: M.always, flags };
    if (pass === 0) return { m: M.never, flags };
    return null;
  };
}
// Сколько прогонов прошло (для похвалы «пропустило {n} из четырёх»).
const jssPassCount = (pick, code, sets, pass) => jssRuns(code, sets).filter((x) => x.lines.indexOf(jssText(pick, pass)) >= 0).length;

// ── Прогоны с таблицей по сторонам — как в уроке 12 (tools/js6b/j6b-engine.jsx). В общем движке tools/jsengine
// sidesOf не отдаёт rs (ответ непроверенной стороны: серым в таблице, plan12/06 п. 1), а runSet2 не принимает ln
// (строку if для сторон; в «почини» первый if может быть чужим). Пока движок их не умеет — свои (записка в README).
function jssSidesOf(cond, mem) {
  const s = sidesOf(cond, mem);
  if (!s || s.err || !s.logic) return s;
  let rs;
  if (s.skipR) {
    try {
      const node = jsParseLine(cond)[0];
      const g = mkScope(null, 0, 'global');
      (mem || []).forEach((b) => { scDef(g, b.name, { kind: b.kind, val: b.val, init: true }); });
      const ctx = { global: g, sc: g, frames: [{ name: '', scopes: [g] }], callStack: [], out: [], ch: {}, steps: [], rec: () => {}, rand: Math.random, timers: [], cleared: {}, pushStep: () => {}, run: () => {} };
      rs = jsEval(node.b, ctx, 0);
    } catch (e) { rs = undefined; }
  }
  return { logic: s.logic, l: s.l, r: s.r, skipR: s.skipR, rs, res: s.res };
}
// Прогоны одного кода при наборах значений let: → [{ vals, code, lines, err, tr, sides }]; ln — строка if для сторон
// (с 1; по умолчанию первый if).
function jssRuns(code, sets, ln) {
  return sets.map((vals) => {
    const cd = withVals(code, vals);
    const tr = jsTrace(cd);
    const e = jsErr(tr.items);
    const st = (tr.steps || []).findIndex((x) => x.cond != null && (!ln || x.line === ln));
    let sides = null;
    if (st >= 0) {
      const m = IF_RE.exec(JS_Q(cd[tr.steps[st].line - 1] || ''));
      if (m) sides = jssSidesOf(m[1], st > 0 ? tr.steps[st - 1].mem : []);
    }
    return { vals, code: cd, lines: jsLogs(tr.items), err: e ? e.text : null, tr, sides };
  });
}
