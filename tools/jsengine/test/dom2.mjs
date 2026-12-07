// Тесты слоя DOM, часть 2 (dom2.part.jsx; Урок 24 «DOM: querySelectorAll»). Ожидаемое — вывод настоящего Chrome (сверено 06.12.2026
// headless Chrome: страница меню, тот же код; список в консоли — как в DevTools: NodeList(3) [button.level, …], при длине 1 —
// NodeList [button#start], пустой — NodeList []). Подключён в run.mjs; отдельно: node tools/jsengine/test/dom2.mjs
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { MENU } from './dom.mjs';
const require = createRequire(import.meta.url);
const { transformSync } = require('rolldown/experimental');
const EXPORTS = ['domPage', 'domTrace', 'domBox', 'domLabel', 'lastCalc', 'calcAt', 'domReads', 'domView2', 'domViewTr', 'isDomList'];
const stub = 'const React = { createElement: (t, p, ...c) => ({ t, p, c }), Fragment: "F" };'
  + 'const useState = (v) => [v, () => {}], useEffect = () => {}, useRef = () => ({ current: null });'
  + 'const usePick = () => (x) => (x && x.ru) || x; const L3 = (uz, ru, en) => ({ uz, ru, en });'
  + 'const UI = {}; const codeLine = () => null; const reduceMotion = () => true; const fillL = (x) => x;'
  + 'const KzCode = () => null; const PaperBrowser = () => null;';
export function loadDom2() {
  const rd = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  const code = transformSync('engine.jsx', rd('jsengine.jsx') + '\n' + rd('dom.part.jsx') + '\n' + rd('dom2.part.jsx'), { jsx: { runtime: 'classic' } }).code;
  // eslint-disable-next-line no-new-func
  return new Function(stub + code + '\nreturn {' + EXPORTS.join(',') + '};')();
}
// Меню, где уровней пять (скрытый прогон Урока 24).
export const MENU5 = MENU.slice(0, 6).concat(['<button class="level">4-daraja</button>', '<button class="level">5-daraja</button>', MENU[6]]);
const L = 'let levels = document.querySelectorAll(".level");';
const LOOP = (cond) => [L, 'for (let i = 0; ' + cond + '; i++) {', '  console.log(levels[i]);', '}'];
const B = (n) => '<button class="level">' + n + '-daraja</button>';
// { name, page: 'MENU' | 'MENU5', code, want }
export const CASES = [
  { name: 'список из трёх', page: 'MENU', code: [L, 'console.log(levels);'], want: ['NodeList(3) [button.level, button.level, button.level]'] },
  { name: 'length', page: 'MENU', code: [L, 'console.log(levels.length);'], want: ['3'] },
  { name: '[2] — третий элемент', page: 'MENU', code: [L, 'console.log(levels[2]);'], want: [B(3)] },
  { name: 'длина 1 — без числа', page: 'MENU', code: ['console.log(document.querySelectorAll("#start"));'], want: ['NodeList [button#start]'] },
  { name: 'пустой список', page: 'MENU', code: ['let c = document.querySelectorAll(".coin");', 'console.log(c);', 'console.log(c.length);'], want: ['NodeList []', '0'] },
  { name: 'цикл по пустому — ни одного круга', page: 'MENU', code: ['let c = document.querySelectorAll(".coin");', 'for (let i = 0; i < c.length; i++) {', '  console.log(c[i]);', '}', 'console.log("Tayyor");'], want: ['Tayyor'] },
  { name: 'querySelector — length undefined', page: 'MENU', code: ['let one = document.querySelector(".level");', 'console.log(one.length);'], want: ['undefined'] },
  { name: 'цикл по length', page: 'MENU', code: LOOP('i < levels.length'), want: [B(1), B(2), B(3)] },
  { name: '<= — лишний круг undefined', page: 'MENU', code: LOOP('i <= levels.length'), want: [B(1), B(2), B(3), 'undefined'] },
  { name: 'страница из пяти уровней', page: 'MENU5', code: LOOP('i < levels.length'), want: [B(1), B(2), B(3), B(4), B(5)] },
  { name: 'i < 3 на пяти — два потеряны', page: 'MENU5', code: LOOP('i < 3'), want: [B(1), B(2), B(3)] },
  { name: '"h1, p" — в порядке документа', page: 'MENU', code: ['console.log(document.querySelectorAll("p, h1"));'], want: ['NodeList(3) [h1, p#score, p.hint]'] },
  { name: 'push — не функция', page: 'MENU', code: [L, 'levels.push("x");'], want: ['Uncaught TypeError: levels.push is not a function'] },
  { name: '[0] = 1 — ничего не меняет', page: 'MENU', code: [L, 'levels[0] = 1;', 'console.log(levels[0]);'], want: [B(1)] },
  { name: 'length = 10 — ничего не меняет', page: 'MENU', code: [L, 'levels.length = 10;', 'console.log(levels.length);'], want: ['3'] },
  { name: '#1 — неверный селектор', page: 'MENU', code: ['let x = document.querySelectorAll("#1");'], want: ["Uncaught SyntaxError: Failed to execute 'querySelectorAll' on 'Document': '#1' is not a valid selector."] },
  { name: 'querySelectorall — не функция', page: 'MENU', code: ['let x = document.querySelectorall(".level");'], want: ['Uncaught TypeError: document.querySelectorall is not a function'] },
  { name: 'body.querySelectorAll', page: 'MENU', code: ['console.log(document.body.querySelectorAll("button").length);'], want: ['4'] },
  { name: 'button:not(#start)', page: 'MENU', code: ['console.log(document.querySelectorAll("button:not(#start)").length);'], want: ['3'] },
  { name: 'item(1) и item()', page: 'MENU', code: [L, 'console.log(levels.item(1));', 'levels.item();'], want: [B(2), "Uncaught TypeError: Failed to execute 'item' on 'NodeList': 1 argument required, but only 0 present."] },
  { name: 'typeof и склейка', page: 'MENU', code: [L, 'console.log(typeof levels);', 'console.log("x" + levels);'], want: ['object', 'x[object NodeList]'] },
  { name: 'length() — не функция', page: 'MENU', code: [L, 'console.log(levels.length());'], want: ['Uncaught TypeError: levels.length is not a function'] },
  { name: 'список внутри массива — с числом', page: 'MENU', code: ['console.log([document.querySelectorAll("#start")]);'], want: ['[NodeList(1)]'] },
  { name: 'forEach', page: 'MENU', code: [L, 'levels.forEach((b) => console.log(b.textContent));'], want: ['1-daraja', '2-daraja', '3-daraja'] }
];
export function run() {
  const D = loadDom2();
  const PAGES = { MENU, MENU5 };
  const fails = [];
  let pass = 0;
  CASES.forEach((c) => {
    const pg = D.domPage(PAGES[c.page], { title: 'Kodi Run' });
    const got = D.domTrace(c.code, pg).items.map((x) => x.text);
    if (JSON.stringify(got) === JSON.stringify(c.want)) pass += 1; else fails.push({ name: c.name, why: 'ждали ' + JSON.stringify(c.want) + '\nвышло ' + JSON.stringify(got) });
  });
  const S = [];
  const pg = D.domPage(MENU, { title: 'Kodi Run' });
  const code = LOOP('i < levels.length');
  const tr = D.domTrace(code, pg);
  S.push(['found — три уровня', JSON.stringify(tr.steps[0].found), JSON.stringify([7, 8, 9])]);
  S.push(['scan — до конца документа', tr.steps[0].scan.length, 11]);
  S.push(['«Расчёт» поиска', (D.lastCalc(code, tr, 1) || []).join(' → '), 'document.querySelectorAll(".level") → NodeList(3)']);
  const kTest = tr.steps.findIndex((s) => s.loop === 'test') + 1;
  S.push(['«Расчёт» условия: levels.length → 3', (D.lastCalc(code, tr, kTest) || []).join(' → '), 'i < levels.length → 0 < 3 → true']);
  const kBody = tr.steps.findIndex((s) => s.line === 3) + 1;
  S.push(['«Расчёт» тела: имя списка остаётся', (D.lastCalc(code, tr, kBody) || []).join(' → '), 'levels[i] → levels[0] → button.level']);
  S.push(['чтения тела — ячейка 0', JSON.stringify(D.domReads(code, tr, kBody)), JSON.stringify([{ name: 'levels', i: 0 }])]);
  S.push(['чтения условия — length', JSON.stringify(D.domReads(code, tr, kTest)), JSON.stringify([{ name: 'levels', i: 'len' }])]);
  const V = D.domView2(tr, kBody, -1, code);
  S.push(['вид тела: найдено три, читается первый', JSON.stringify([V.found, V.hot, V.all]), JSON.stringify([[7, 8, 9], 7, true])]);
  const trLte = D.domTrace(LOOP('i <= levels.length'), pg);
  const kLast = trLte.steps.map((s, j) => (s.line === 3 ? j + 1 : 0)).filter(Boolean).pop();
  S.push(['чтение за краем — ячейка 3', JSON.stringify(D.domReads(LOOP('i <= levels.length'), trLte, kLast)), JSON.stringify([{ name: 'levels', i: 3 }])]);
  const trInf = D.domTrace([L, 'for (let i = 0; i < levels.length; i--) {', '  console.log(levels[0]);', '}'], pg);
  const vInf = D.domViewTr(trInf);
  S.push(['цикл без конца — сжат, остановка в конце', [vInf.view, vInf.items[vInf.items.length - 1].why, vInf.items.some((x) => x.type === 'more')].join(','), 'true,loop,true']);
  S.push(['шаг поиска в сжатой трассе остаётся', JSON.stringify(vInf.steps[0].found), JSON.stringify([7, 8, 9])]);
  S.push(['isDomList', D.isDomList(D.domBox(tr, 'levels')) + ',' + D.isDomList([1]), 'true,false']);
  S.forEach(([name, got, want]) => { if (got === want) pass += 1; else fails.push({ name, why: 'ждали ' + JSON.stringify(want) + '\nвышло ' + JSON.stringify(got) }); });
  return [{ theme: 'DOM: querySelectorAll, NodeList, чтения и вид (урок 24)', pass, fails }];
}
if (import.meta.url === 'file://' + process.argv[1]) {
  const [g] = run();
  console.log((g.fails.length ? '✗ ' : '✓ ') + g.theme + ': ' + g.pass + ' из ' + (g.pass + g.fails.length));
  g.fails.forEach((f) => console.log('   · ' + f.name + '\n     ' + f.why.replace(/\n/g, '\n     ')));
}
