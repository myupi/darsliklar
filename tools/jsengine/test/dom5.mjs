// Тесты слоя DOM, часть 5 (dom5.part.jsx; Урок 27 «Клик: addEventListener»). Ожидаемое — Chrome (порядок событий, тексты ошибок).
// Подключён в run.mjs; отдельно: node tools/jsengine/test/dom5.mjs
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { styleDoc } from './dom4.mjs';
const require = createRequire(import.meta.url);
const { transformSync } = require('rolldown/experimental');
const EXPORTS = ['domPage', 'domTrace5', 'dom5Ls', 'dom5Rows', 'domCalc5', 'dom4Final', 'JE_EXT', 'memVal'];
const stub = 'const React = { createElement: (t, p, ...c) => ({ t, p, c }), Fragment: "F" };'
  + 'const useState = (v) => [v, () => {}], useEffect = () => {}, useRef = () => ({ current: null }), useMemo = (f) => f(), useLayoutEffect = () => {};'
  + 'const usePick = () => (x) => (x && x.ru) || x; const L3 = (uz, ru, en) => ({ uz, ru, en });'
  + 'const UI = {}; const codeLine = () => null; const reduceMotion = () => true; const fillL = (x) => x;'
  + 'const KzCode = () => null; const PaperBrowser = () => null;';
export function loadDom5() {
  const rd = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  const src = ['jsengine.jsx', 'dom.part.jsx', 'dom2.part.jsx', 'dom3.part.jsx', 'dom4.part.jsx', 'dom5.part.jsx'].map(rd).join('\n');
  const code = transformSync('engine.jsx', src, { jsx: { runtime: 'classic' } }).code;
  // eslint-disable-next-line no-new-func
  const E = new Function(stub + code + '\nreturn {' + EXPORTS.join(',') + '};')();
  E.JE_EXT.styleDoc = styleDoc();
  return E;
}
export const PAGE5 = ['<h1 id="title">Kodi Run</h1>', '<p class="hint">Tayyormisiz?</p>', '<button id="start">Boshlash</button>'];
// узлы: 0 html, 1 head, 2 title, 3 body, 4 h1, 5 p, 6 button
const B = 6, H = 4;
const SEL = 'let btn = document.querySelector("#start");';
export function run() {
  const D = loadDom5();
  const S = [];
  const tr = (code, clicks) => D.domTrace5(code.split('\n'), D.domPage(PAGE5), 'script.js', { clicks });
  const logs = (t) => t.items.map((x) => (x.type === 'err' ? 'ERR ' + x.text : x.text));
  const fn = 'function start() {\n  console.log("O\'yin boshlandi!");\n}\n';
  let t = tr(fn + SEL + '\nbtn.addEventListener("click", start);', [{ ix: B }, { ix: B }, { ix: H }]);
  S.push(['click: два нажатия — два вывода', logs(t).join('|'), "O'yin boshlandi!|O'yin boshlandi!"]);
  S.push(['click: журнал — функции', JSON.stringify(t.clicks5.filter((c) => c.n).map((c) => c.fns)), '[["start"],["start"],[]]']);
  S.push(['click: статус «ждёт»', t.waiting, true]);
  S.push(['click: слушатель в конце', JSON.stringify(t.ls5.map((x) => [x.key, x.type, x.fname])), '[[6,"click","start"]]']);
  S.push(['click: тексты нажатых', t.clicks5.filter((c) => c.n).map((c) => c.text).join('|'), 'Boshlash|Boshlash|Kodi Run']);
  S.push(['click: у шагов нажатия clk', t.steps.filter((s) => s.clk === 1).map((s) => (s.clickMark ? 'M' : s.call ? 'call' : s.ret ? 'ret' : 'l' + s.line)).join(','), 'M,call,l2,ret']);
  S.push(['click: dom5Rows после первого нажатия', JSON.stringify(D.dom5Rows(t, t.clicks5[1].st1).map((r) => [r.n, r.done, r.out])), '[[1,true,"O\'yin boshlandi!"]]']);
  S.push(['click: dom5Ls до регистрации', D.dom5Ls(t, 1).length, 0]);
  S.push(['click: dom5Ls после', D.dom5Ls(t, t.steps.length).length, 1]);
  S.push(['click: Расчёт регистрации', D.domCalc5((fn + SEL + '\nbtn.addEventListener("click", start);').split('\n'), t, t.steps.findIndex((x) => x.domReg) + 1).join(' → '), 'button#start ← click: start']);
  t = tr(fn + SEL + '\nbtn.addEventListener("click", start());', [{ ix: B }, { ix: B }]);
  S.push(['скобки: вывод при запуске, нажатия молчат', logs(t).join('|'), "O'yin boshlandi!"]);
  S.push(['скобки: слушателя нет', JSON.stringify([t.waiting, t.ls5.length, t.regs5[t.regs5.length - 1].none]), '[false,0,true]']);
  S.push(['скобки: Расчёт', D.domCalc5((fn + SEL + '\nbtn.addEventListener("click", start());').split('\n'), t, t.steps.findIndex((x) => x.domReg) + 1).join(' → '), 'btn.addEventListener("click", start()) → btn.addEventListener("click", undefined) → button#start ← click: undefined']);
  t = tr(fn + SEL + '\nbtn.addEventListener("Click", start);', [{ ix: B }]);
  S.push(['Click с большой — молча, слушатель стоит', JSON.stringify([logs(t), t.waiting, t.clicks5[1].fns]), '[[],true,[]]']);
  t = tr(fn + SEL + '\nbtn.addEventListener("onclick", start);', [{ ix: B }]);
  S.push(['onclick как тип — молча', logs(t).length, 0]);
  t = tr(fn + SEL + '\nbtn.addEventListener("click", "start");', []);
  S.push(['строка вместо функции', logs(t).join('|'), "ERR Uncaught TypeError: Failed to execute 'addEventListener' on 'EventTarget': parameter 2 is not of type 'Object'."]);
  t = tr(SEL + '\nbtn.addEventListener("click");', []);
  S.push(['один аргумент', logs(t).join('|'), "ERR Uncaught TypeError: Failed to execute 'addEventListener' on 'EventTarget': 2 arguments required, but only 1 present."]);
  t = tr('let all = document.querySelectorAll("p");\nall.addEventListener("click", function () {});', []);
  S.push(['у NodeList нет метода', logs(t).join('|'), 'ERR Uncaught TypeError: all.addEventListener is not a function']);
  t = tr('let b = document.querySelector("#no");\nb.addEventListener("click", function () {});', []);
  S.push(['у null', logs(t).join('|'), "ERR Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')"]);
  t = tr(fn + SEL + '\nbtn.addEventListener("click", start);\nbtn.addEventListener("click", start);', [{ ix: B }]);
  S.push(['одна функция дважды — один вызов', t.clicks5[1].calls, 1]);
  t = tr('function f() {\n  console.log(x);\n}\nfunction g() {\n  console.log("g");\n}\n' + SEL + '\nbtn.addEventListener("click", f);\nbtn.addEventListener("click", g);', [{ ix: B }, { ix: B }]);
  S.push(['ошибка в слушателе не мешает следующему', logs(t).join('|'), 'ERR Uncaught ReferenceError: x is not defined|g|ERR Uncaught ReferenceError: x is not defined|g']);
  t = tr(fn + 'document.addEventListener("click", start);', [{ ix: B }]);
  S.push(['всплытие до document', t.clicks5[1].calls, 1]);
  t = tr(fn + 'window.addEventListener("click", start);', [{ ix: H }]);
  S.push(['всплытие до window', t.clicks5[1].calls, 1]);
  t = tr('let h = document.querySelector("h1");\nh.addEventListener("click", function () {\n  console.log("h1");\n});\nlet b = document.body;\nb.addEventListener("click", function () {\n  console.log("body");\n});', [{ ix: H }]);
  S.push(['всплытие: сначала элемент, потом body', logs(t).join('|'), 'h1|body']);
  t = tr(SEL + '\nfunction light() {\n  btn.classList.toggle("active");\n}\nbtn.addEventListener("click", light);', [{ ix: B }, { ix: B }, { ix: B }]);
  S.push(['toggle по нажатиям', JSON.stringify(D.dom4Final(t, B).cls), '["active"]']);
  t = tr(fn + SEL + '\nbtn.onclick = start;\nconsole.log(btn.onclick === start);', [{ ix: B }]);
  S.push(['onclick = функция', logs(t).join('|'), 'true|' + "O'yin boshlandi!"]);
  t = tr(fn + SEL + '\nbtn.onclick = start;\nbtn.onclick = null;', [{ ix: B }]);
  S.push(['onclick = null снимает', JSON.stringify([logs(t), t.waiting]), '[[],false]']);
  t = tr(fn + SEL + '\nbtn.addEventListener("click", start);\nbtn.removeEventListener("click", start);', [{ ix: B }]);
  S.push(['removeEventListener', JSON.stringify([logs(t), t.waiting]), '[[],false]']);
  const h = 'function h(e) {\n  console.log(e.type);\n}\n' + SEL + '\n' + ['pointerdown', 'touchstart', 'pointerup', 'touchend', 'mousedown', 'mouseup', 'click', 'dblclick'].map((x) => 'btn.addEventListener("' + x + '", h);').join('\n');
  t = tr(h, [{ ix: B }]);
  S.push(['порядок событий мышью', logs(t).join(','), 'pointerdown,mousedown,pointerup,mouseup,click']);
  t = tr(h, [{ ix: B, touch: true }]);
  S.push(['порядок событий касанием', logs(t).join(','), 'pointerdown,touchstart,pointerup,touchend,mousedown,mouseup,click']);
  t = tr(h, [{ ix: B }, { ix: B, dt: 200 }]);
  S.push(['dblclick при быстром втором', logs(t).slice(-2).join(','), 'click,dblclick']);
  t = tr(h, [{ ix: B }, { ix: B, dt: 900 }]);
  S.push(['без dblclick при медленном втором', logs(t).slice(-1).join(','), 'click']);
  t = tr('function f(e) {\n  console.log(e);\n  console.log(e.target.textContent, e.currentTarget === e.target, e.detail);\n}\n' + SEL + '\nbtn.addEventListener("click", f);', [{ ix: B }]);
  S.push(['объект события', logs(t).join('|'), 'PointerEvent {isTrusted: true, …}|Boshlash true 1']);
  t = tr('let n = 0;\nfunction add() {\n  n++;\n  document.querySelector("p").textContent = "Ochko: " + n;\n}\n' + SEL + '\nbtn.addEventListener("click", add);', [{ ix: B }, { ix: B }, { ix: B }]);
  S.push(['счётчик и страница', JSON.stringify([D.memVal(t, 'n').val]), '[3]']);
  t = tr('console.log("a");\nundefinedFn();\n' + SEL + '\nbtn.addEventListener("click", function () {\n  console.log("x");\n});', [{ ix: B }]);
  S.push(['ошибка до регистрации — слушателя нет', JSON.stringify([t.waiting, logs(t)]), '[false,["a","ERR Uncaught ReferenceError: undefinedFn is not defined"]]']);
  t = tr(SEL + '\nbtn.addEventListener("click", function () {\n  console.log("x");\n});\nundefinedFn();', [{ ix: B }]);
  S.push(['ошибка после регистрации — слушатель живёт', JSON.stringify([t.waiting, logs(t)]), '[true,["ERR Uncaught ReferenceError: undefinedFn is not defined","x"]]']);
  t = tr('document.addEventListener("DOMContentLoaded", function () {\n  console.log("ready");\n});\nwindow.addEventListener("load", function () {\n  console.log("loaded");\n});', []);
  S.push(['DOMContentLoaded и load', logs(t).join(','), 'ready,loaded']);
  t = tr('function f() {\n  while (true) {}\n}\n' + SEL + '\nbtn.addEventListener("click", f);\nbtn.addEventListener("click", function () { console.log("no"); });', [{ ix: B }]);
  S.push(['бесконечный цикл в слушателе останавливает прогон', t.items.filter((x) => x.inf).length, 1]);
  let pass = 0;
  const fails = [];
  S.forEach(([name, a, b]) => { if (a === b) pass += 1; else fails.push({ name, why: 'ждали ' + b + '\nвышло ' + a }); });
  return [{ theme: 'DOM, события и нажатия (Урок 27)', pass, fails }];
}
if (process.argv[1] && process.argv[1].endsWith('dom5.mjs')) {
  const [g] = run();
  console.log((g.fails.length ? '✗ ' : '✓ ') + g.theme + ': ' + g.pass + ' из ' + (g.pass + g.fails.length));
  g.fails.forEach((f) => console.log('   · ' + f.name + '\n     ' + f.why.replace(/\n/g, '\n     ')));
}
