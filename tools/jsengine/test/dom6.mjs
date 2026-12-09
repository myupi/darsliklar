// Тесты слоя DOM, часть 6 (dom6.part.jsx; Урок 28 «Ввод: .value и input»). Ожидаемое — Chrome (порядок событий, тексты ошибок).
// Подключён в run.mjs; отдельно: node tools/jsengine/test/dom6.mjs
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { styleDoc } from './dom4.mjs';
const require = createRequire(import.meta.url);
const { transformSync } = require('rolldown/experimental');
const EXPORTS = ['domPage', 'domTrace6', 'dom6Series', 'dom6Vals', 'dom6Rows', 'dom6Snaps', 'dom6Hidden', 'dom6Page', 'dom4Final', 'JE_EXT', 'memVal'];
const stub = 'const React = { createElement: (t, p, ...c) => ({ t, p, c }), Fragment: "F" };'
  + 'const useState = (v) => [v, () => {}], useEffect = () => {}, useRef = () => ({ current: null }), useMemo = (f) => f(), useLayoutEffect = () => {};'
  + 'const usePick = () => (x) => (x && x.ru) || x; const L3 = (uz, ru, en) => ({ uz, ru, en });'
  + 'const UI = {}; const codeLine = () => null; const reduceMotion = () => true; const fillL = (x) => x;'
  + 'const KzCode = () => null; const PaperBrowser = () => null;';
export function loadDom6() {
  const rd = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  const src = ['jsengine.jsx', 'dom.part.jsx', 'dom2.part.jsx', 'dom3.part.jsx', 'dom4.part.jsx', 'dom5.part.jsx', 'dom6.part.jsx'].map(rd).join('\n');
  const code = transformSync('engine.jsx', src, { jsx: { runtime: 'classic' } }).code;
  // eslint-disable-next-line no-new-func
  const E = new Function(stub + code + '\nreturn {' + EXPORTS.join(',') + '};')();
  E.JE_EXT.styleDoc = styleDoc();
  return E;
}
export const PAGE6 = ['<h1 id="title">Kodi Run</h1>', '<input id="name" placeholder="Ismingiz">', '<p id="hello">Salom, o\'yinchi!</p>', '<p class="hint">Ismingizni yozing</p>', '<button id="clear">Tozalash</button>'];
// узлы: 0 html, 1 head, 2 title, 3 body, 4 h1, 5 input, 6 p#hello, 7 p.hint, 8 button
const I = 5, HELLO = 6, HINT = 7, CLR = 8;
const HEAD = 'let nameInp = document.querySelector("#name");\nlet hello = document.querySelector("#hello");\n';
export function run() {
  const D = loadDom6();
  const S = [];
  const tr = (code, series, html, fx) => D.domTrace6(code.split('\n'), D.domPage(html || PAGE6), 'script.js', { clicks: D.dom6Series(fx || I, series) });
  const logs = (t) => t.items.map((x) => (x.type === 'err' ? 'ERR ' + x.text : x.text));
  const greet = 'function greet() {\n  hello.textContent = "Salom, " + nameInp.value + "!";\n}\n';
  const txt = (t, ix) => { const x = D.dom6Snaps(t, [ix]); return x.map((r) => r.texts[ix]); };
  let t = tr(HEAD + greet + 'nameInp.addEventListener("input", greet);', [{ type: 'Ali' }, { erase: 1 }]);
  S.push(['input: четыре вызова', t.clicks5.filter((c) => c.n).map((c) => c.calls).join(','), '1,1,1,1']);
  S.push(['input: значения после действий', D.dom6Snaps(t, [HELLO]).map((r) => r.field).join('|'), 'A|Al|Ali|Al']);
  S.push(['input: приветствие на каждой букве', txt(t, HELLO).join('|'), 'Salom, A!|Salom, Al!|Salom, Ali!|Salom, Al!']);
  S.push(['input: статус «ждёт»', t.waiting, true]);
  S.push(['input: журнал — click и input', JSON.stringify(D.dom6Rows(t, t.steps.length).map((r) => [r.type, r.fns.join(',') || '—', r.val])), '[["input","greet","A"],["input","greet","Al"],["input","greet","Ali"],["input","greet","Al"]]']);
  t = tr(HEAD + 'hello.textContent = "Salom, " + nameInp.value + "!";', [{ type: 'Ali' }]);
  S.push(['value вне функции — пусто при запуске', txt(t, HELLO).join('|'), 'Salom, !|Salom, !|Salom, !']);
  S.push(['value вне функции — слушателей нет', JSON.stringify([t.waiting, t.clicks5.filter((c) => c.n).map((c) => c.calls)]), '[false,[0,0,0]]']);
  S.push(['журнал без слушателя — input с «—»', JSON.stringify(D.dom6Rows(t, t.steps.length).map((r) => [r.type, r.fns.length])), '[["input",0],["input",0],["input",0]]']);
  t = tr(HEAD + greet + 'nameInp.addEventListener("input", greet);', [{ type: 'Ali' }], ['<input id="name" placeholder="Ismingiz" value="Kodi">', '<p id="hello">x</p>']);
  S.push(['value="Kodi" в разметке — Kodi при запуске', logs(tr('let a = document.querySelector("#name");\nconsole.log(a.value);', [], ['<input id="name" value="Kodi">'])).join(''), 'Kodi']);
  t = tr('let a = document.querySelector("#name");\nfunction f(e) {\n  console.log(a.value);\n}\na.addEventListener("keydown", f);', [{ type: 'Al' }]);
  S.push(['keydown видит прежнее значение', logs(t).join(','), ',A']);
  t = tr('let a = document.querySelector("#name");\nfunction f(e) {\n  console.log(e.key, a.value);\n}\na.addEventListener("keyup", f);', [{ type: 'Al' }, { erase: 1 }]);
  S.push(['keyup видит новое значение', logs(t).join('|'), 'A A|l Al|Backspace A']);
  t = tr('let a = document.querySelector("#name");\nfunction f(e) {\n  console.log(e.type);\n}\n' + ['focus', 'keydown', 'keypress', 'beforeinput', 'input', 'keyup', 'change'].map((x) => 'a.addEventListener("' + x + '", f);').join('\n'), [{ type: 'A' }, { erase: 1 }]);
  S.push(['порядок событий на букву и стирание', logs(t).join(','), 'focus,keydown,keypress,beforeinput,input,keyup,keydown,beforeinput,input,keyup']);
  S.push(['focus не всплывает, change в серии нет', logs(tr('function f(e) { console.log(e.type); }\ndocument.addEventListener("focus", f);\ndocument.addEventListener("change", f);', [{ type: 'A' }])).length, 0]);
  t = tr('function f(e) {\n  console.log(e.type);\n}\ndocument.addEventListener("input", f);', [{ type: 'A' }]);
  S.push(['input всплывает до document', logs(t).join(','), 'input']);
  t = tr(HEAD + 'function n() {\n  hello.textContent = "Salom, " + nameInp.textContent + "!";\n}\nnameInp.addEventListener("input", n);', [{ type: 'Ali' }]);
  S.push(['textContent у поля — пусто', txt(t, HELLO).join('|'), 'Salom, !|Salom, !|Salom, !']);
  t = tr(HEAD + 'function n() {\n  hello.textContent = "Salom, " + nameInp.Value + "!";\n}\nnameInp.addEventListener("input", n);', [{ type: 'A' }]);
  S.push(['nameInp.Value — undefined', txt(t, HELLO).join('|'), 'Salom, undefined!']);
  t = tr(HEAD + 'function n() {\n  hello.textContent = "Salom, " + nameInp.value() + "!";\n}\nnameInp.addEventListener("input", n);', [{ type: 'A' }]);
  S.push(['value() — TypeError на событии', logs(t).join('|'), 'ERR Uncaught TypeError: nameInp.value is not a function']);
  S.push(['value() — запуск чистый', t.clicks5[0].n === 0 && t.items.filter((x) => x.type === 'err').length === 1, true]);
  t = tr(HEAD + 'function n() {\n  hello.textContent = "Salom, " + value + "!";\n}\nnameInp.addEventListener("input", n);', [{ type: 'A' }]);
  S.push(['value без поля — ReferenceError', logs(t).join('|'), 'ERR Uncaught ReferenceError: value is not defined']);
  t = tr(HEAD + 'console.log("2" + 1);\nconsole.log(Number("2") + 1);\nconsole.log(Number(""));\nconsole.log(Number("2a"));\nconsole.log(typeof nameInp.value);', []);
  S.push(['текст, Number, typeof', logs(t).join('|'), '21|3|0|NaN|string']);
  t = tr('let l = document.querySelector("#lvl");\nfunction f() {\n  console.log(l.value + 1);\n}\nl.addEventListener("input", f);', [{ type: '2' }], ['<input id="lvl" type="number" placeholder="Daraja">'], 4);
  S.push(['type=number — строка, склейка', logs(t).join('|'), '21']);
  t = tr('let l = document.querySelector("#lvl");\nl.value = "abc";\nconsole.log(l.value === "");\nl.value = "5";\nconsole.log(l.value);', [], ['<input id="lvl" type="number">']);
  S.push(['type=number — неверная строка → ""', logs(t).join('|'), 'true|5']);
  t = tr('function e() {\n  nameInp.value = "";\n}\n' + HEAD + 'nameInp.addEventListener("input", function () {\n  console.log("i");\n});\nlet b = document.querySelector("#clear");\nb.addEventListener("click", e);', [{ type: 'Ali' }, { click: CLR }]);
  S.push(['value = "" по кнопке — поле пустое, input не срабатывает', JSON.stringify([D.dom6Vals(t, t.steps.length)[I], logs(t).join('')]), '["","iii"]']);
  t = tr(HEAD + 'nameInp.addEventListener("input", function () {\n  if (nameInp.value = "") {}\n});', [{ type: 'Ali' }]);
  S.push(['if (value = "") — поле пустеет на каждой букве', D.dom6Snaps(t, []).map((r) => r.field).join('|'), '||']);
  t = tr(HEAD + 'nameInp.addEventListener("input", function () {\n  nameInp.value = nameInp.value.toUpperCase();\n});', [{ type: 'Ali' }]);
  S.push(['toUpperCase — в поле ALI, серия — Ali', D.dom6Snaps(t, []).map((r) => r.field + '/' + r.typed).join('|'), 'A/A|AL/Al|ALI/Ali']);
  t = tr(HEAD + greet + 'nameInp.addEventListener("Input", greet);', [{ type: 'Ali' }]);
  S.push(['"Input" — тишина, статус ждёт', JSON.stringify([txt(t, HELLO).slice(-1), t.waiting]), '[["Salom, o\'yinchi!"],true]']);
  t = tr(HEAD + greet + 'nameInp.addEventListener("oninput", greet);', [{ type: 'Ali' }]);
  S.push(['"oninput" — тишина', txt(t, HELLO).slice(-1).join(''), "Salom, o'yinchi!"]);
  t = tr(HEAD + greet + 'nameInp.addEventListener("input", greet());', [{ type: 'Ali' }]);
  S.push(['greet() — слушателя нет, страница «Salom, !»', JSON.stringify([t.waiting, txt(t, HELLO).slice(-1)]), '[false,["Salom, !"]]']);
  t = tr(HEAD + 'let n = 0;\nfunction onType() {\n  n++;\n  hello.textContent = "O\'zgarishlar: " + n;\n}\nnameInp.addEventListener("input", onType);', [{ type: 'Ali' }, { erase: 1 }]);
  S.push(['счётчик input — четыре', txt(t, HELLO).slice(-1).join(''), "O'zgarishlar: 4"]);
  t = tr(HEAD + 'let n = 0;\nfunction onType() {\n  n++;\n  hello.textContent = "O\'zgarishlar: " + n;\n}\nnameInp.addEventListener("input", onType);', [{ type: 'Ok' }, { erase: 2 }]);
  S.push(['«Ok» и два стирания — четыре', txt(t, HELLO).slice(-1).join(''), "O'zgarishlar: 4"]);
  t = tr(HEAD + 'nameInp.addEventListener("input", function () {\n  console.log("x");\n});', [{ erase: 3 }]);
  S.push(['стирание пустого поля пропускается', JSON.stringify([t.clicks5.filter((c) => c.n).length, logs(t).length]), '[0,0]']);
  t = tr(HEAD + 'function f() {\n  let h = document.querySelector(".hint");\n  h.classList.toggle("hidden", nameInp.value !== "");\n}\nnameInp.addEventListener("input", f);', [{ type: 'Al' }, { erase: 2 }], PAGE6);
  S.push(['скрытая подсказка: класс hidden по полю', D.dom6Snaps(t, [HINT]).map((r) => r.hid[HINT] ? 'h' : 'v').join(''), 'hhhv']);
  t = tr('let a = document.querySelector("#name");\na.addEventListener("input", function (e) {\n  console.log(e.target.value, e.data, e.inputType);\n});', [{ type: 'A' }, { erase: 1 }]);
  S.push(['объект события: target.value, data, inputType', logs(t).join('|'), 'A A insertText| null deleteContentBackward']);
  t = tr(HEAD + 'console.log(nameInp.defaultValue === "", nameInp.type);\nnameInp.value = "Kod";\nconsole.log(nameInp.value);', []);
  S.push(['defaultValue, type, запись value', logs(t).join('|'), 'true text|Kod']);
  const pg = D.dom6Page(D.domPage(PAGE6), { [I]: 'Kod' });
  S.push(['страница со значением поля', pg.body.kids.some((n) => n.ix === I && n.attrs.some(([a, v]) => a === 'value' && v === 'Kod')), true]);
  let pass = 0;
  const fails = [];
  S.forEach(([name, a, b]) => { if (a === b) pass += 1; else fails.push({ name, why: 'ждали ' + b + '\nвышло ' + a }); });
  return [{ theme: 'DOM, поле ввода и событие input (Урок 28)', pass, fails }];
}
if (process.argv[1] && process.argv[1].endsWith('dom6.mjs')) {
  const [g] = run();
  console.log((g.fails.length ? '✗ ' : '✓ ') + g.theme + ': ' + g.pass + ' из ' + (g.pass + g.fails.length));
  g.fails.forEach((f) => console.log('   · ' + f.name + '\n     ' + f.why.replace(/\n/g, '\n     ')));
}
