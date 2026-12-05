// Прежние темы (уроки 1–13) не сломаны: код из уроков (corpus-uroki.json, собран из tools/js1…js7) и свои примеры
// идут через прежний движок урока 13 (tools/js7/j7-engine.jsx) и через jsengine; сравниваются вывод, ошибки,
// шаги (строка, условие, пропуски, «не проверялось», вызов, возврат, создание функции) и «Расчёт» каждого шага.
import { readFileSync, existsSync } from 'node:fs';
import { loadEngine, E } from './load.mjs';
const OLD_PATH = new URL('../../js7/j7-engine.jsx', import.meta.url);
const OLD_FALLBACK = new URL('../../js6b/j6b-engine.jsx', import.meta.url);
export function run() {
  const O = loadEngine(existsSync(OLD_PATH) ? OLD_PATH : OLD_FALLBACK);
  const corpus = JSON.parse(readFileSync(new URL('./corpus-uroki.json', import.meta.url), 'utf8'));
  const progs = [];
  corpus.forEach((c) => { progs.push(c); if (c.length > 1) c.forEach((l) => progs.push([l])); });
  // Свои примеры прежних тем.
  [
    ['let a = 5;', 'a = a + 2;', 'console.log(a);'], ['const x = 3;', 'x = 4;'], ['let s = "10" + 5;', 'console.log(s, typeof s);'],
    ['let n = 2 + 3 * 4;', 'console.log((2 + 3) * 4, n);'], ['let ok = 5 > 3 && 2 < 1;', 'console.log(ok || "yo");'],
    ['let score = 70;', 'if (score >= 90) {', '  console.log("A");', '} else if (score >= 60) {', '  console.log("B");', '} else {', '  console.log("C");', '}'],
    ['let k = true;', 'if (k && 5 > 2) console.log("ha");', 'else console.log("yo");'], ['let c = 1;', 'c += 4;', 'c++;', 'c--;', 'c *= 3;', 'console.log(c);'],
    ['function hi() {', '  console.log("Salom");', '}', 'hi();', 'hi();'], ['hi();', 'function hi() {', '  console.log(1);', '}'],
    ['let hi = 5;', 'hi();'], ['function a() {', '  return 2;', '}', 'console.log(a);'], ['console.log(y);', 'let y = 1;'],
    ['let a = 1, b = 2;', 'console.log(a + b);'], ['let t = typeof q;', 'console.log(t);'], ['if (2 > 1) {', '  let z = 3;', '}'],
    ['let x = 0;', 'if (x) console.log("t"); else console.log("f");'], ['let p = "a" && 0;', 'console.log(p);']
  ].forEach((p) => progs.push(p));
  const pickIt = (t) => t.items.map((x) => x.type + '|' + x.text + '|' + x.line).join('\n');
  const pickSt = (t) => (t.steps || []).map((s) => [s.line, s.cond, (s.skip || []).join(','), (s.unchecked || []).join(','), s.call || '', s.ret || '', s.fnDecl || '', s.err ? 'E' : ''].join(':')).join(' ');
  const memN = (t) => (t.steps || []).map((s) => (s.mem || []).filter((b) => !b.fr).map((b) => b.name + '=' + JSON.stringify(b.val && b.val.$user ? 'ƒ' : b.val) + (b.ch ? '*' : '') + (b.nw ? '+' : '')).join(',')).join(' | ');
  // Нарочные улучшения: «Расчёт» имени функции — «ƒ a», а не undefined.
  const KNOWN = { '["function a() {","  return 2;","}","console.log(a);"]': 'calc' };
  let pass = 0; const fails = [];
  for (const p of progs) {
    const a = O.jsTrace(p), b = E.jsTrace(p);
    const why = [];
    if (pickIt(a) !== pickIt(b)) why.push('вывод:\n  было ' + pickIt(a) + '\n  стало ' + pickIt(b));
    if (pickSt(a) !== pickSt(b)) why.push('шаги:\n  было ' + pickSt(a) + '\n  стало ' + pickSt(b));
    if (memN(a) !== memN(b)) why.push('память:\n  было ' + memN(a) + '\n  стало ' + memN(b));
    for (let k = 1; k <= a.n; k += 1) {
      const ca = O.calcAt(p, a, k).join(' → '), cb = E.calcAt(p, b, k).join(' → ');
      // Нарочно: шаг возврата, на котором досчиталась строка вызова, теперь с «Расчётом» строки (было пусто).
      if (!ca && cb && b.steps[k - 1] && b.steps[k - 1].stmt) continue;
      // Нарочно (строгая проверка 04.12.2026): у if с телом в той же строке «Расчёт» условия теперь есть (было пусто).
      if (!ca && cb && b.steps[k - 1] && b.steps[k - 1].cond != null) continue;
      if (ca !== cb && KNOWN[JSON.stringify(p)] !== 'calc') { why.push('расчёт шага ' + k + ':\n  было ' + ca + '\n  стало ' + cb); break; }
    }
    if (why.length) fails.push({ name: JSON.stringify(p), why: why.join('\n') }); else pass += 1;
  }
  return { theme: 'прежние темы (уроки 1–13, сверка с j7)', pass, fails };
}
// Уроки 11–12 (else if, && и ||): корпус собран строгой проверкой 04.12.2026 из экранов tools/js5…js6b (ifCode,
// строки прогонов с ¤ и всеми наборами значений), все операторы на смеси типов, порядок действий, лестницы else if.
// В прежнем корпусе не было ни одного && / ||. Сверка с движком урока 12 (j6b): вывод, шаги, «Память», «Расчёт».
export function runB() {
  const O = loadEngine(new URL('../../js6b/j6b-engine.jsx', import.meta.url));
  const progs = JSON.parse(readFileSync(new URL('./corpus-uroki-11-12.json', import.meta.url), 'utf8'));
  const pickIt = (t) => t.items.map((x) => x.type + '|' + x.text + '|' + x.line).join('\n');
  const pickSt = (t) => (t.steps || []).map((s) => [s.line, s.cond, (s.skip || []).join(','), (s.unchecked || []).join(','), s.err ? 'E' : ''].join(':')).join(' ');
  const memN = (t) => (t.steps || []).map((s) => (s.mem || []).map((b) => b.name + '=' + JSON.stringify(b.val) + (b.ch ? '*' : '') + (b.nw ? '+' : '')).join(',')).join(' | ');
  let pass = 0; const fails = [];
  for (const p of progs) {
    const a = O.jsTrace(p), b = E.jsTrace(p);
    const why = [];
    if (pickIt(a) !== pickIt(b)) why.push('вывод:\n  было ' + pickIt(a) + '\n  стало ' + pickIt(b));
    if (pickSt(a) !== pickSt(b)) why.push('шаги:\n  было ' + pickSt(a) + '\n  стало ' + pickSt(b));
    if (memN(a) !== memN(b)) why.push('память:\n  было ' + memN(a) + '\n  стало ' + memN(b));
    for (let k = 1; k <= a.n; k += 1) {
      const ca = O.calcAt(p, a, k).join(' → '), cb = E.calcAt(p, b, k).join(' → ');
      if (ca !== cb) { why.push('расчёт шага ' + k + ':\n  было ' + ca + '\n  стало ' + cb); break; }
    }
    if (why.length) fails.push({ name: JSON.stringify(p), why: why.join('\n') }); else pass += 1;
  }
  return { theme: 'уроки 11–12: && / ||, else if, операторы (сверка с j6b)', pass, fails };
}
