// Шаги, «Память» и «Расчёт» новых тем: то, что видит ученик, а не только вывод.
import { E } from './load.mjs';
const T = (code, opts) => ({ code, tr: E.jsTrace(code, 'script.js', opts) });
const calc = (x, k) => E.calcAt(x.code, x.tr, k).join(' → ');
const memAt = (x, k) => (x.tr.steps[k - 1].mem || []).map((b) => (b.fr ? b.fn + '/' : '') + b.name + '=' + JSON.stringify(b.val && b.val.$user ? 'ƒ' : b.val)).join(' ');
const stepWhere = (x, f) => x.tr.steps.findIndex(f) + 1;
const CHECKS = {
  'шаги и «Память»: функции и область видимости': [
    ['параметр — коробка «bonus ichida» на шаге вызова', () => { const x = T(['function bonus(amount) {', '  console.log(amount);', '}', 'bonus(30);']); const k = stepWhere(x, (s) => s.call === 'bonus'); return memAt(x, k) === 'bonus="ƒ" bonus/amount=30' && x.tr.steps[k - 1].mem[1].kind === 'param'; }],
    ['после возврата коробки вызова нет', () => { const x = T(['function bonus(amount) {', '  console.log(amount);', '}', 'bonus(30);']); return memAt(x, x.tr.n) === 'bonus="ƒ"'; }],
    ['«Расчёт» вызова: bonus(30) → amount = 30', () => { const x = T(['function bonus(amount) {', '  console.log(amount);', '}', 'bonus(30);']); return calc(x, stepWhere(x, (s) => s.call === 'bonus')) === 'bonus(30) → amount = 30'; }],
    ['«Расчёт» ответа функции: add(2, 3) → 5', () => { const x = T(['function add(a, b) {', '  return a + b;', '}', 'let t = add(2, 3);']); return calc(x, x.tr.n) === 'add(2, 3) → 5'; }],
    ['шаг return несёт значение', () => { const x = T(['function f() {', '  return 7;', '}', 'f();']); const s = x.tr.steps.find((y) => y.retVal); return s && s.val === 7 && s.line === 2; }],
    ['let внутри функции — в кадре, не в общей «Памяти»', () => { const x = T(['function f() {', '  let r = 2;', '  console.log(r);', '}', 'f();']); return memAt(x, 3) === 'f="ƒ" f/r=2'; }],
    ['вложенный вызов: два кадра', () => { const x = T(['function a() {', '  b(1);', '}', 'function b(n) {', '  console.log(n);', '}', 'a();']); const k = stepWhere(x, (s) => s.call === 'b'); return x.tr.steps[k - 1].depth === 2 && memAt(x, k).indexOf('b/n=1') >= 0; }],
    ['traceView: «N marta» и серый блок не вызванной функции', () => { const x = T(['function hi() {', '  console.log(1);', '}', 'hi();', 'hi();']); const v0 = E.traceView(x.tr, 1), v = E.traceView(x.tr, 99999); return v0.wait[2] === 1 && v.heads[1].n === 2; }],
    ['стрелочная функция в const: шаги вызова и возврата', () => { const x = T(['const dbl = (x) => x * 2;', 'console.log(dbl(4));']); return x.tr.steps.some((s) => s.call === 'dbl') && x.tr.steps.some((s) => s.ret === 'dbl' && s.val === 8); }]
  ],
  'шаги и «Память»: массивы и объекты': [
    ['массив — значением-копией на каждом шаге', () => { const x = T(['let a = [5];', 'a.push(7);']); return JSON.stringify(x.tr.steps[0].mem[0].val) === '[5]' && JSON.stringify(x.tr.steps[1].mem[0].val) === '[5,7]'; }],
    ['push: изменённая ячейка 1 горит', () => { const x = T(['let a = [5];', 'a.push(7);']); const b = x.tr.steps[1].mem[0]; return b.ch && JSON.stringify(b.cells) === '[1]'; }],
    ['pop: уходящая ячейка (outs) и мигание длины; push: мигание длины без «len» в cells', () => { const x = T(['let a = [5, 7, 9];', 'let u = a.pop();', 'a.push(1, 2);']); const m1 = x.tr.steps[1].mem, m2 = x.tr.steps[2].mem; const a1 = m1.find((b) => b.name === 'a'), a2 = m2.find((b) => b.name === 'a'); return JSON.stringify(a1.outs) === '[{"i":2,"v":9}]' && a1.lenCh && m1.find((b) => b.name === 'u').nw && !a2.outs && a2.lenCh && JSON.stringify(a2.cells) === '[2,3]'; }],
    ['«Расчёт»: у отдельного a.push(…) — ответ длина, у let u = a.pop() — вещь', () => { const x = T(['let a = [5, 7];', 'a.push(9);', 'let u = a.pop();']); return calc(x, 2) === 'a.push(9) → 3' && calc(x, 3) === 'a.pop() → 9'; }],
    ['pop: горит длина', () => { const x = T(['let a = [5, 7];', 'a.pop();']); return (x.tr.steps[1].mem[0].cells || []).indexOf('len') >= 0; }],
    ['объект: горит изменённый ключ', () => { const x = T(['let h = { lv: 1, hp: 3 };', 'h.lv = 2;']); return JSON.stringify(x.tr.steps[1].mem[0].cells) === '["lv"]'; }],
    ['«Расчёт» индекса: a[a.length - 1] → a[3 - 1] → a[2] → 9', () => { const x = T(['let a = [5, 7, 9];', 'console.log(a[a.length - 1]);']); return calc(x, 2) === 'a[a.length - 1] → a[3 - 1] → a[2] → 9'; }],
    ['«Расчёт» push: a.push(9) → 3', () => { const x = T(['let a = [5, 7];', 'a.push(9);']); return calc(x, 2) === 'a.push(9) → 3'; }],
    ['«Расчёт» свойства: h.lv + 1 → 1 + 1 → 2', () => { const x = T(['let h = { lv: 1 };', 'h.lv = h.lv + 1;']); return calc(x, 2) === 'h.lv + 1 → 1 + 1 → 2'; }],
    ['«Расчёт» имени массива: a → [5, 7]', () => { const x = T(['let a = [5, 7];', 'console.log(a);']); return calc(x, 2) === 'a → [5, 7]'; }],
    ['console.log массива — как в Chrome', () => E.jsLogs(E.jsRun(['console.log([1, "a", [2], { b: 1 }]);']))[0] === "(4) [1, 'a', Array(1), {…}]"]
  ],
  'шаги: циклы, колбэки, таймеры, случайность': [
    ['for: шаги начала, проверки, i++ и номер круга', () => { const x = T(['for (let i = 0; i < 2; i++) {', '  console.log(i);', '}']); return x.tr.steps.map((s) => s.loop || 'b').join(',') === 'init,test,b,upd,test,b,upd,test' && x.tr.steps[7].cond === false; }],
    ['for: «Расчёт» условия i < 2 → 1 < 2 → true', () => { const x = T(['for (let i = 0; i < 2; i++) {', '  console.log(i);', '}']); return calc(x, 5) === 'i < 2 → 1 < 2 → true'; }],
    ['for: коробка i есть в цикле и исчезает после него', () => { const x = T(['for (let i = 0; i < 1; i++) {', '}', 'let z = 1;']); return memAt(x, 1) === 'i=0' && memAt(x, x.tr.n) === 'z=1'; }],
    ['traceView.loops: сколько кругов началось', () => { const x = T(['for (let i = 0; i < 3; i++) {', '  console.log(i);', '}']); return E.traceView(x.tr, 99999).loops[1] === 3 && E.traceView(x.tr, 2).loops[1] === 1; }],
    ['while: тело ни разу — строки тела пропущены', () => { const x = T(['let n = 0;', 'while (n > 0) {', '  n--;', '}']); return x.tr.steps[1].cond === false && x.tr.steps[1].skip.indexOf(3) >= 0; }],
    ['бесконечный цикл: остановка с inf и строкой цикла', () => { const x = T(['let i = 0;', 'while (i < 3) {', '  console.log(i);', '}']); const e = E.jsErr(x.tr.items); return e && e.inf && e.line === 2 && x.tr.steps[x.tr.n - 1].inf; }],
    ['forEach: вызов на каждый элемент, кадр «forEach», номер элемента', () => { const x = T(['[3, 4].forEach((n) => {', '  console.log(n);', '});']); const cs = x.tr.steps.filter((s) => s.call != null); return cs.length === 2 && cs[1].cb === 'forEach' && cs[1].item === 1 && x.tr.steps[0].mem[0].fn === 'forEach'; }],
    ['map: «Расчёт» строки берёт ответ метода', () => { const x = T(['let a = [1, 2];', 'let d = a.map((n) => n * 2);']); return calc(x, x.tr.n) === 'a.map((n) => …) → [2, 4]'; }],
    ['таймер: шаги колбэка с id и временем, вывод с t', () => { const x = T(['setTimeout(() => {', '  console.log("x");', '}, 1000);']); return x.tr.steps[1].timer === 1 && x.tr.steps[1].t === 1000 && x.tr.items[0].t === 1000 && x.tr.timers.length === 1; }],
    ['setInterval без clearInterval: не больше 30 запусков', () => { const x = T(['setInterval(() => console.log("tik"), 1000);']); return x.tr.items.length === 30 && x.tr.timers[29].cut === true; }],
    ['Math.random: одно зерно — одни числа, «Расчёт» с выпавшим числом', () => { const a = T(['let d = Math.floor(Math.random() * 6) + 1;'], { seed: 5 }), b = T(['let d = Math.floor(Math.random() * 6) + 1;'], { seed: 5 }); return JSON.stringify(a.tr.mem) === JSON.stringify(b.tr.mem) && /→ \d \+ 1 → \d$/.test(calc(a, 1)); }],
    ['Math.random: свой список чисел (random)', () => E.jsLogs(E.jsRun(['console.log(Math.random(), Math.random());'], 'script.js', { random: [0.25, 0.5] }))[0] === '0.25 0.5'],
    ['шаблонная строка: «Расчёт» подставляет значение', () => { const x = T(['let n = "Kodi";', 'console.log(`Salom, ${n}!`);']); return calc(x, 2) === '`Salom, ${n}!` → `Salom, ${"Kodi"}!` → "Salom, Kodi!"'; }],
    ['раскраска: for, шаблонная строка, Math', () => { const p = E.jsParts('for (let i = 0; i < `${n}`.length; i++) Math.floor(1);'); const cls = p.filter((x) => x && x.p).map((x) => x.p.className.split(' ')[0] + ':' + x.c[0]); return cls.indexOf('j2-kw:for') >= 0 && cls.some((y) => y.indexOf('j1-str:`') === 0) && cls.indexOf('j1-obj:Math') >= 0; }]
  ]
};
// Строгая проверка 04.12.2026: каждая строка — найденная и исправленная ошибка показа (или то, что надо удержать).
const cAll = (x) => x.tr.steps.map((st, j) => calc(x, j + 1)).filter(Boolean);
CHECKS['строго: шаги, «Память» и «Расчёт»'] = [
  ['for (let i): у круга своя коробка, i++ горит, после цикла i нет', () => { const x = T(['for (let i = 0; i < 2; i++) {', '}', 'let z = 1;']); const u = stepWhere(x, (s) => s.loop === 'upd'); return memAt(x, u) === 'i=1' && x.tr.steps[u - 1].mem[0].ch && memAt(x, x.tr.n) === 'z=1'; }],
  ['for (let i): функции из кругов помнят своё i (0 10 20)', () => E.jsLogs(E.jsRun(['let fs = [];', 'for (let i = 0; i < 3; i++) {', '  fs.push(() => i * 10);', '}', 'console.log(fs[0](), fs[1](), fs[2]());']))[0] === '0 10 20'],
  ['if с телом в той же строке: «Расчёт» условия', () => { const x = T(['let n = 0;', 'if (n === 0) console.log("nol");']); return calc(x, 2) === 'n === 0 → 0 === 0 → true'; }],
  ['return в той же строке, что if: «Расчёт» return', () => { const x = T(['function f(n) {', '  if (n > 1) return n * 2;', '  return 0;', '}', 'f(3);']); const k = stepWhere(x, (s) => s.retVal); return calc(x, k) === 'n * 2 → 3 * 2 → 6'; }],
  ['стрелка в map: «Расчёт» каждого ответа', () => { const x = T(['let a = [1, 2];', 'let d = a.map((x) => x * 2);']); return cAll(x).join(' | ') === 'x * 2 → 1 * 2 → 2 | x * 2 → 2 * 2 → 4 | a.map((x) => …) → [2, 4]'; }],
  ['тело for в одну строку: «Расчёт» тела', () => { const x = T(['let s = 0;', 'for (let i = 1; i <= 2; i++) s += i;']); return x.tr.steps.filter((st) => !st.loop).length === 3 && calc(x, 4) === 's + i → 0 + 1 → 1'; }],
  ['? : — выбранная ветка считается до конца', () => { const x = T(['let x = 3;', 'let r = x > 5 ? x * 2 : x - 1;']); return calc(x, 2) === 'x > 5 ? x * 2 : x - 1 → 3 > 5 ? x * 2 : x - 1 → false ? x * 2 : x - 1 → 3 - 1 → 2'; }],
  ['&& / || внутри ? : — лениво и с верным итогом (было false && true → 0)', () => { const x = T(['let x = 0;', 'let r = x > 0 && x < 5 ? "ha" : x || 7;']); const c = E.calcAt(x.code, x.tr, 2); return c[c.length - 1] === '7' && c.some((t) => t.indexOf('\u0001x < 5\u0002') >= 0) && !c.some((t) => /false && true/.test(t)); }],
  ['|| внутри шаблона и аргумента', () => { const x = T(['let x = 0;', 'let m = Math.max(x || 2, 1);']); return calc(x, 2) === 'Math.max(x || 2, 1) → Math.max(0 || 2, 1) → Math.max(2, 1) → 2'; }],
  ['объект с функцией: «Расчёт» не пишет undefined вместо функции', () => { const x = T(['let p = { hp: 2, hit: (d) => d };']); return cAll(x).every((t) => t.indexOf('undefined') < 0); }],
  ['безымянная функция в коробке зовётся её именем: add5(1) → x = 1', () => { const x = T(['function make(k) {', '  return (x) => x + k;', '}', 'let add5 = make(5);', 'add5(1);']); const k = stepWhere(x, (s) => s.call === 'add5'); return k > 0 && calc(x, k) === 'add5(1) → x = 1' && memAt(x, k).indexOf('add5/x=1') >= 0; }],
  ['голый вызов hi(); без «→ undefined», а let t = hi() — с ним', () => { const x = T(['function hi() {', '  console.log(1);', '}', 'hi();', 'let t = hi();']); return calc(x, stepWhere(x, (s) => s.ret && s.line === 4)) === '' && calc(x, x.tr.n) === 'hi() → undefined'; }],
  ['рекурсия: три кадра f, у каждого своё n', () => { const x = T(['function f(n) {', '  if (n === 0) return 0;', '  return n + f(n - 1);', '}', 'f(2);']); const k = stepWhere(x, (s) => s.call === 'f' && s.depth === 3); return memAt(x, k) === 'f="ƒ" f/n=2 f/n=1 f/n=0'; }],
  ['функция в массиве: «Память» не падает, новая ячейка горит', () => { const x = T(['let fs = [];', 'fs.push(() => 1);']); return JSON.stringify(x.tr.steps[1].mem[0].cells) === '[0]'; }],
  ['честный длинный цикл 1…1000 не объявляется бесконечным', () => E.jsLogs(E.jsRun(['let s = 0;', 'for (let i = 1; i <= 1000; i++) {', '  s += i;', '}', 'console.log(s);']))[0] === '500500'],
  ['бесконечный цикл: why = loop; слишком длинная программа: why = steps', () => { const a = E.jsErr(E.jsRun(['while (true) {', '}'])); const b = E.jsErr(E.jsRun(['let s = 0;', 'for (let i = 0; i < 900; i++) {', '  s++;', '}'], 'script.js', { limits: { steps: 500 } })); return a.inf && a.why === 'loop' && b.inf && b.why === 'steps'; }],
  ['limits.depth действует и на вызовы', () => { const e = E.jsErr(E.jsRun(['function f(n) {', '  return n ? f(n - 1) : 0;', '}', 'f(10);'], 'script.js', { limits: { depth: 5 } })); return !!e && /Maximum call stack/.test(e.text); }],
  ['ошибка основного кода: таймер всё равно срабатывает, после ошибки', () => { const it = E.jsRun(['setTimeout(() => console.log("t"), 10);', 'oops();']); return it.length === 2 && it[0].type === 'err' && it[1].text === 't' && it[1].t === 10; }],
  ['++x: «Расчёт» и запись в коде', () => { const x = T(['let x = 1;', 'let y = ++x * 2;']); return memAt(x, 2) === 'x=2 y=4'; }]
];
// Урок 20 «Перебор массива циклом» (05.12.2026): то, что видит ученик при переборе, суммах и ошибках перебора.
CHECKS['шаги: перебор массива циклом (урок 20)'] = [
  ['total + prices[i]; отдельной строкой в теле: без ошибки, total не меняется («Jami: 0»)', () => { const x = T(['let prices = [5, 10];', 'let total = 0;', 'for (let i = 0; i < prices.length; i++) {', '  total + prices[i];', '}', 'console.log("Jami: " + total);']); return !E.jsErr(x.tr.items) && E.jsLogs(x.tr.items).join('|') === 'Jami: 0'; }],
  ['«Расчёт» total += prices[i]: total + prices[i] → 0 + prices[0] → 0 + 5 → 5', () => { const x = T(['let prices = [5, 10];', 'let total = 0;', 'for (let i = 0; i < prices.length; i++) {', '  total += prices[i];', '}']); return calc(x, 5) === 'total + prices[i] → 0 + prices[0] → 0 + 5 → 5' && calc(x, 8) === 'total + prices[i] → 5 + prices[1] → 5 + 10 → 15'; }],
  ['console.log(inv[i]) после цикла: ReferenceError i is not defined с номером строки, без остановки', () => { const x = T(['let inv = ["a", "b"];', 'for (let i = 0; i < inv.length; i++) {', '  console.log(inv[i]);', '}', 'console.log(inv[i]);']); const e = E.jsErr(x.tr.items); return !!e && /ReferenceError: i is not defined/.test(e.text) && e.line === 5 && !e.inf && E.jsLogs(x.tr.items).join('|') === 'a|b'; }],
  ['i < inv.length + 1: последняя строка undefined без ошибки, «Расчёт» тела — inv[2] → undefined', () => { const x = T(['let inv = ["a", "b"];', 'for (let i = 0; i < inv.length + 1; i++) {', '  console.log(inv[i]);', '}']); return !E.jsErr(x.tr.items) && E.jsLogs(x.tr.items).join('|') === 'a|b|undefined' && calc(x, 10) === 'inv[i] → inv[2] → undefined'; }],
  ['i <= inv.length: на шаге тела последнего круга i равно длине массива (ячейка за краем)', () => { const x = T(['let inv = ["a", "b"];', 'for (let i = 0; i <= inv.length; i++) {', '  console.log(inv[i]);', '}']); const k = x.tr.steps.map((s, j) => (!s.loop && s.line === 3 ? j + 1 : 0)).filter(Boolean).pop(); const m = x.tr.steps[k - 1].mem; return m.find((b) => b.name === 'i').val === 2 && m.find((b) => b.name === 'inv').val.length === 2; }],
  ['i !== inv.lenght: остановка why = loop, в «Расчёте» условия виден undefined', () => { const x = T(['let inv = ["a", "b"];', 'for (let i = 0; i !== inv.lenght; i++) {', '  console.log(inv[i]);', '}']); const e = E.jsErr(x.tr.items); return !!e && e.inf && e.why === 'loop' && e.line === 2 && calc(x, 3) === 'i !== inv.lenght → 0 !== undefined → true'; }],
  ['inv.count() в условии: TypeError, ни одного круга и ни одного вывода', () => { const x = T(['let inv = ["a", "b"];', 'for (let i = 0; i < inv.count(); i++) {', '  console.log(inv[i]);', '}']); const e = E.jsErr(x.tr.items); return !!e && /TypeError: inv.count is not a function/.test(e.text) && !e.inf && E.jsLogs(x.tr.items).length === 0 && !x.tr.steps.some((s) => !s.loop && s.line === 3); }],
  ['(i + 1) + ". " + inv[i]: «Расчёт» склейки и вывод «1. a»', () => { const x = T(['let inv = ["a", "b"];', 'for (let i = 0; i < inv.length; i++) {', '  console.log((i + 1) + ". " + inv[i]);', '}']); return E.jsLogs(x.tr.items).join('|') === '1. a|2. b'; }],
  ['"" + i + "1. " + inv[i]: в первой строке «01. a» (склейка с текстом)', () => { const x = T(['let inv = ["a", "b"];', 'for (let i = 0; i < inv.length; i++) {', '  console.log("" + i + "1. " + inv[i]);', '}']); return E.jsLogs(x.tr.items).join('|') === '01. a|11. b'; }]
];
// Урок 21 «Объекты: свойства через точку» (05.12.2026): то, что видит ученик при чтении и изменении свойств.
CHECKS['шаги: объекты и свойства через точку (урок 21)'] = [
  ['hero.coins += 10: «Расчёт» hero.coins + 10 → 50 + 10 → 60, пара coins мигает, новых ключей нет', () => { const x = T(['let hero = { name: "Kodi", coins: 50 };', 'hero.coins += 10;']); const b = x.tr.steps[1].mem.find((m) => m.name === 'hero'); return calc(x, 2) === 'hero.coins + 10 → 50 + 10 → 60' && b.val.coins === 60 && !b.nks && b.ch === true && b.cells.indexOf('coins') >= 0; }],
  ['hero.level = 2: новое свойство — в nks, старые пары на месте', () => { const x = T(['let hero = { name: "Kodi", coins: 50 };', 'hero.level = 2;']); const b = x.tr.steps[1].mem.find((m) => m.name === 'hero'); return JSON.stringify(b.nks) === '["level"]' && Object.keys(b.val).join(',') === 'name,coins,level'; }],
  ['hero = { coins: 70 }: объект заменён целиком, name и level пропали, nks нет', () => { const x = T(['let hero = { name: "Kodi", coins: 50 };', 'hero = { coins: 70 };']); const b = x.tr.steps[1].mem.find((m) => m.name === 'hero'); return Object.keys(b.val).join(',') === 'coins' && !b.nks; }],
  ['hero.Coins += 10: без ошибки, в объекте новое Coins = NaN, coins прежний', () => { const x = T(['let hero = { coins: 50 };', 'hero.Coins += 10;', 'console.log(hero.coins);']); const b = x.tr.steps[1].mem.find((m) => m.name === 'hero'); return !E.jsErr(x.tr.items) && E.jsLogs(x.tr.items)[0] === '50' && Number.isNaN(b.val.Coins); }],
  ['console.log(coins) при объекте hero: ReferenceError coins is not defined с номером строки', () => { const x = T(['let hero = { coins: 50 };', 'console.log(coins);']); const e = E.jsErr(x.tr.items); return !!e && /ReferenceError: coins is not defined/.test(e.text) && e.line === 2; }],
  ['hero.Coins читается без ошибки: undefined', () => { const x = T(['let hero = { coins: 50 };', 'console.log(hero.Coins);']); return !E.jsErr(x.tr.items) && E.jsLogs(x.tr.items)[0] === 'undefined'; }],
  ['hero.coins(): TypeError hero.coins is not a function', () => { const x = T(['let hero = { coins: 50 };', 'console.log(hero.coins());']); const e = E.jsErr(x.tr.items); return !!e && /TypeError: hero\.coins is not a function/.test(e.text); }],
  ['пара без запятой: SyntaxError Unexpected identifier \'lives\' на первой строке', () => { const x = T(['let hero = { name: "Kodi" lives: 3 };', 'console.log(hero.name);']); const e = E.jsErr(x.tr.items); return !!e && /SyntaxError: Unexpected identifier 'lives'/.test(e.text) && e.line === 1 && E.jsLogs(x.tr.items).length === 0; }],
  ['знак равно вместо двоеточия: Invalid shorthand property initializer', () => { const x = T(['let hero = { name = "Kodi" };']); const e = E.jsErr(x.tr.items); return !!e && /SyntaxError: Invalid shorthand property initializer/.test(e.text); }],
  ['hero.coins - potion.price: «Расчёт» 50 - 20 → 30 из двух объектов', () => { const x = T(['let hero = { coins: 50 };', 'let potion = { price: 20 };', 'hero.coins -= potion.price;']); return calc(x, 3) === 'hero.coins - potion.price → 50 - 20 → 30'; }],
  ['let sword = { name: sword }: Cannot access \'sword\' before initialization', () => { const x = T(['let sword = { name: sword, power: 7 };']); const e = E.jsErr(x.tr.items); return !!e && /Cannot access 'sword' before initialization/.test(e.text); }]
];
export function run() {
  return Object.keys(CHECKS).map((theme) => {
    let pass = 0; const fails = [];
    CHECKS[theme].forEach(([name, fn]) => { let ok = false; try { ok = fn(); } catch (e) { ok = false; name += ' — ' + e.message; } if (ok) pass += 1; else fails.push({ name, why: 'проверка не прошла' }); });
    return { theme, pass, fails };
  });
}
