// Тесты слоя DOM (dom.part.jsx; Урок 23 «DOM: querySelector»). Ожидаемое — вывод настоящего Chrome (сверено 06.12.2026
// headless Chrome: страница в iframe, тот же код, элемент в консоли — как domOuter, вне верха — ярлык tag#id.class).
// Подключён в run.mjs; отдельно: node tools/jsengine/test/dom.mjs
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { transformSync } = require('rolldown/experimental');
const EXPORTS = ['jsTrace', 'domPage', 'domTrace', 'domRun', 'domBox', 'domQuery', 'domFindCi', 'cssList', 'domLabel', 'domScanVis', 'calcAt', 'lastCalc', 'memShow'];
const stub = 'const React = { createElement: (t, p, ...c) => ({ t, p, c }), Fragment: "F" };'
  + 'const useState = (v) => [v, () => {}], useEffect = () => {}, useRef = () => ({ current: null });'
  + 'const usePick = () => (x) => (x && x.ru) || x; const L3 = (uz, ru, en) => ({ uz, ru, en });'
  + 'const UI = {}; const codeLine = () => null; const reduceMotion = () => true; const fillL = (x) => x;'
  + 'const KzCode = () => null; const PaperBrowser = () => null;';
export function loadDom() {
  const src = readFileSync(new URL('../jsengine.jsx', import.meta.url), 'utf8') + '\n' + readFileSync(new URL('../dom.part.jsx', import.meta.url), 'utf8');
  const code = transformSync('engine.jsx', src, { jsx: { runtime: 'classic' } }).code;
  // eslint-disable-next-line no-new-func
  return new Function(stub + code + '\nreturn {' + EXPORTS.join(',') + '};')();
}
export const MENU = [
  '<h1>Kodi Run</h1>',
  '<p id="score">Ochko: 0</p>',
  '<p class="hint">Darajani tanlang</p>',
  '<button class="level">1-daraja</button>',
  '<button class="level">2-daraja</button>',
  '<button class="level">3-daraja</button>',
  '<button id="start">Boshlash</button>'
];
export const PROFILE = [
  '<h1>Qahramon</h1>',
  '<img id="avatar" src="kodi.png" alt="Kodi">',
  '<p class="stat">Jon: 3</p>',
  '<p class="stat">Tanga: 50</p>',
  '<button id="buy">Qilich sotib olish</button>'
];
export const NEST = [
  '<div id="box" class="card big">',
  '  <h2>Sarlavha</h2>',
  '  <p class="t">Matn <b>qalin</b></p>',
  '  <ul>',
  '    <li>bir</li>',
  '    <li class="x">ikki</li>',
  '    <li>uch</li>',
  '  </ul>',
  '</div>',
  '<p class="t">Tashqarida</p>',
  '<a href="https://example.com" data-k="v">Havola</a>',
  '<input type="text" name="ism" disabled>'
];
const q = (sel) => 'console.log(document.querySelector(' + JSON.stringify(sel) + '));';
// { name, page: 'MENU' | 'PROFILE' | 'NEST', code: [строки], want: [строки консоли] }
export const CASES = [
  // ── урок 23: основные селекторы
  { name: 'тег — первый', page: 'MENU', code: [q('button')], want: ['<button class="level">1-daraja</button>'] },
  { name: 'id', page: 'MENU', code: [q('#start')], want: ['<button id="start">Boshlash</button>'] },
  { name: 'class', page: 'MENU', code: [q('.hint')], want: ['<p class="hint">Darajani tanlang</p>'] },
  { name: 'h1', page: 'MENU', code: [q('h1')], want: ['<h1>Kodi Run</h1>'] },
  { name: 'p — первый', page: 'MENU', code: [q('p')], want: ['<p id="score">Ochko: 0</p>'] },
  { name: 'без # — null', page: 'MENU', code: [q('start')], want: ['null'] },
  { name: 'id с большой — null', page: 'MENU', code: [q('#Start')], want: ['null'] },
  { name: 'тег большими — находит', page: 'MENU', code: [q('BUTTON')], want: ['<button class="level">1-daraja</button>'] },
  { name: 'class с большой — null', page: 'MENU', code: [q('.Hint')], want: ['null'] },
  { name: 'точка у id — null', page: 'MENU', code: [q('.start')], want: ['null'] },
  { name: '# у class — null', page: 'MENU', code: [q('#hint')], want: ['null'] },
  { name: 'составной button#start', page: 'MENU', code: [q('button#start')], want: ['<button id="start">Boshlash</button>'] },
  { name: 'составной p.hint', page: 'MENU', code: [q('p.hint')], want: ['<p class="hint">Darajani tanlang</p>'] },
  { name: 'button.level — первая', page: 'MENU', code: [q('button.level')], want: ['<button class="level">1-daraja</button>'] },
  { name: '[id=start]', page: 'MENU', code: [q('[id=start]')], want: ['<button id="start">Boshlash</button>'] },
  { name: '[class="level"]', page: 'MENU', code: [q('[class="level"]')], want: ['<button class="level">1-daraja</button>'] },
  { name: 'button:last-child', page: 'MENU', code: [q('button:last-child')], want: ['<button id="start">Boshlash</button>'] },
  { name: 'button:first-of-type', page: 'MENU', code: [q('button:first-of-type')], want: ['<button class="level">1-daraja</button>'] },
  { name: 'p:last-of-type', page: 'MENU', code: [q('p:last-of-type')], want: ['<p class="hint">Darajani tanlang</p>'] },
  { name: ':nth-child(5)', page: 'MENU', code: [q('button:nth-child(5)')], want: ['<button class="level">2-daraja</button>'] },
  { name: ':nth-child(2n)', page: 'MENU', code: [q('body > :nth-child(2n)')], want: ['<p id="score">Ochko: 0</p>'] },
  { name: ':not(.level)', page: 'MENU', code: [q('button:not(.level)')], want: ['<button id="start">Boshlash</button>'] },
  { name: 'p:hover — null', page: 'MENU', code: [q('p:hover')], want: ['null'] },
  { name: 'p::before — null', page: 'MENU', code: [q('p::before')], want: ['null'] },
  { name: ':foo — ошибка', page: 'MENU', code: [q(':foo')], want: ["Uncaught SyntaxError: Failed to execute 'querySelector' on 'Document': ':foo' is not a valid selector."] },
  { name: 'пустая строка — ошибка', page: 'MENU', code: [q('')], want: ["Uncaught SyntaxError: Failed to execute 'querySelector' on 'Document': The provided selector is empty."] },
  { name: '# без имени — ошибка', page: 'MENU', code: [q('#')], want: ["Uncaught SyntaxError: Failed to execute 'querySelector' on 'Document': '#' is not a valid selector."] },
  { name: 'точка без имени — ошибка', page: 'MENU', code: [q('.')], want: ["Uncaught SyntaxError: Failed to execute 'querySelector' on 'Document': '.' is not a valid selector."] },
  { name: '#1 — ошибка (цифра)', page: 'MENU', code: [q('#1')], want: ["Uncaught SyntaxError: Failed to execute 'querySelector' on 'Document': '#1' is not a valid selector."] },
  { name: 'запятая в конце — ошибка', page: 'MENU', code: [q('h1,')], want: ["Uncaught SyntaxError: Failed to execute 'querySelector' on 'Document': 'h1,' is not a valid selector."] },
  { name: 'список через запятую — первый по документу', page: 'MENU', code: [q('#start, h1')], want: ['<h1>Kodi Run</h1>'] },
  { name: 'кириллица — null', page: 'MENU', code: [q('кнопка')], want: ['null'] },
  { name: 'пробелы вокруг', page: 'MENU', code: [q('  #start  ')], want: ['<button id="start">Boshlash</button>'] },
  { name: '* — html', page: 'MENU', code: [q('*')], want: ['<html lang="uz">…</html>'] },
  { name: 'body', page: 'MENU', code: [q('body')], want: ['<body>…</body>'] },
  { name: 'title', page: 'MENU', code: [q('title')], want: ['<title>Kodi Run</title>'] },
  { name: ':root', page: 'MENU', code: [q(':root')], want: ['<html lang="uz">…</html>'] },
  { name: 'body > p:first-child — null', page: 'MENU', code: [q('body > p:first-child')], want: ['null'] },
  { name: 'h1 + p', page: 'MENU', code: [q('h1 + p')], want: ['<p id="score">Ochko: 0</p>'] },
  { name: 'h1 ~ button', page: 'MENU', code: [q('h1 ~ button')], want: ['<button class="level">1-daraja</button>'] },
  // ── коробки, склейка, typeof, сравнение
  { name: 'в коробке и typeof', page: 'MENU', code: ['let btn = document.querySelector("#start");', 'console.log(typeof btn);', 'console.log(btn === document.querySelector("button#start"));'], want: ['object', 'true'] },
  { name: 'склейка — [object …]', page: 'MENU', code: ['let t = document.querySelector("h1");', 'console.log("Topildi: " + t);'], want: ['Topildi: [object HTMLHeadingElement]'] },
  { name: 'склейка null', page: 'MENU', code: ['console.log("Bor: " + document.querySelector("#yoq"));'], want: ['Bor: null'] },
  { name: 'textContent и id', page: 'MENU', code: ['let s = document.querySelector("#score");', 'console.log(s.textContent);', 'console.log(s.id, s.tagName);'], want: ['Ochko: 0', 'score P'] },
  { name: 'className', page: 'MENU', code: ['console.log(document.querySelector(".hint").className);'], want: ['hint'] },
  { name: 'неизвестное свойство — undefined', page: 'MENU', code: ['console.log(document.querySelector("h1").rang);'], want: ['undefined'] },
  { name: 'свойство у null — TypeError', page: 'MENU', code: ['let x = document.querySelector("#Start");', 'console.log(x.textContent);'], want: ["Uncaught TypeError: Cannot read properties of null (reading 'textContent')"] },
  { name: 'console.log(document)', page: 'MENU', code: ['console.log(document);'], want: ['#document'] },
  { name: 'document.title', page: 'MENU', code: ['console.log(document.title);'], want: ['Kodi Run'] },
  { name: 'document.rang — undefined', page: 'MENU', code: ['console.log(document.rang);'], want: ['undefined'] },
  { name: 'document.body.querySelector', page: 'MENU', code: [ 'console.log(document.body.querySelector("button"));'], want: ['<button class="level">1-daraja</button>'] },
  { name: 'элемент.querySelector — только внутри', page: 'NEST', code: ['let box = document.querySelector("#box");', 'console.log(box.querySelector("p.t"));', 'console.log(box.querySelector("a"));'], want: ['<p class="t">…</p>', 'null'] },
  { name: 'элемент с детьми — свёрнут', page: 'NEST', code: [q('ul')], want: ['<ul>…</ul>'] },
  { name: 'потомок', page: 'NEST', code: [q('#box li.x')], want: ['<li class="x">ikki</li>'] },
  { name: '> li:nth-child(3)', page: 'NEST', code: [q('ul > li:nth-child(3)')], want: ['<li>uch</li>'] },
  { name: 'li:only-child — null', page: 'NEST', code: [q('li:only-child')], want: ['null'] },
  { name: 'b:only-child', page: 'NEST', code: [q('b:only-child')], want: ['<b>qalin</b>'] },
  { name: '[data-k]', page: 'NEST', code: [q('[data-k]')], want: ['<a href="https://example.com" data-k="v">Havola</a>'] },
  { name: '[href^="https"]', page: 'NEST', code: [q('a[href^="https"]')], want: ['<a href="https://example.com" data-k="v">Havola</a>'] },
  { name: 'input:disabled', page: 'NEST', code: [q('input:disabled')], want: ['<input type="text" name="ism" disabled>'] },
  { name: ':empty — null у текста', page: 'NEST', code: [q('li:empty')], want: ['null'] },
  { name: '.card.big', page: 'NEST', code: [q('.card.big')], want: ['<div id="box" class="card big">…</div>'] },
  { name: 'div:has(> ul)', page: 'NEST', code: [q('div:has(> ul)')], want: ['<div id="box" class="card big">…</div>'] },
  // ── другие команды поиска
  { name: 'getElementById', page: 'PROFILE', code: ['console.log(document.getElementById("buy"));'], want: ['<button id="buy">Qilich sotib olish</button>'] },
  { name: 'getElementById с # — null', page: 'PROFILE', code: ['console.log(document.getElementById("#buy"));'], want: ['null'] },
  { name: 'getElementsByClassName', page: 'PROFILE', code: ['console.log(document.getElementsByClassName("stat"));'], want: ['HTMLCollection(2) [p.stat, p.stat]'] },
  { name: 'getElementsByTagName', page: 'PROFILE', code: ['console.log(document.getElementsByTagName("img"));'], want: ['HTMLCollection(1) [img#avatar]'] },
  { name: 'querySelectorAll', page: 'MENU', code: ['let all = document.querySelectorAll(".level");', 'console.log(all.length);', 'console.log(all[2]);'], want: ['3', '<button class="level">3-daraja</button>'] },
  { name: 'querySelectorAll пусто', page: 'MENU', code: ['console.log(document.querySelectorAll("img"));'], want: ['NodeList []'] },
  { name: 'img в профиле', page: 'PROFILE', code: [q('img')], want: ['<img id="avatar" src="kodi.png" alt="Kodi">'] },
  { name: '.stat — первый', page: 'PROFILE', code: [q('.stat')], want: ['<p class="stat">Jon: 3</p>'] },
  // ── ошибки урока (п. 10 решения)
  { name: 'queryselector — not a function', page: 'MENU', code: [q('h1').replace('querySelector', 'queryselector')], want: ['Uncaught TypeError: document.queryselector is not a function'] },
  { name: 'Document — есть, но querySelector у него нет', page: 'MENU', code: [q('h1').replace('document', 'Document')], want: ['Uncaught TypeError: Document.querySelector is not a function'] },
  { name: 'Documnet — not defined', page: 'MENU', code: [q('h1').replace('document', 'Documnet')], want: ['Uncaught ReferenceError: Documnet is not defined'] },
  { name: 'пробел в селекторе-строке', page: 'MENU', code: [q(' ')], want: ["Uncaught SyntaxError: Failed to execute 'querySelector' on 'Document': ' ' is not a valid selector."] },
  { name: 'window.document', page: 'MENU', code: ['console.log(window.document.querySelector("h1"));'], want: ['<h1>Kodi Run</h1>'] },
  { name: 'лишняя точка #start.', page: 'MENU', code: [q('#start.')], want: ["Uncaught SyntaxError: Failed to execute 'querySelector' on 'Document': '#start.' is not a valid selector."] },
  { name: 'два знака ##start', page: 'MENU', code: [q('##start')], want: ["Uncaught SyntaxError: Failed to execute 'querySelector' on 'Document': '##start' is not a valid selector."] },
  { name: '#-start — null', page: 'MENU', code: [q('#-start')], want: ['null'] },
  { name: 'button #start — null (потомок)', page: 'MENU', code: [q('button #start')], want: ['null'] },
  { name: 'button, — ошибка', page: 'MENU', code: [q('button,')], want: ["Uncaught SyntaxError: Failed to execute 'querySelector' on 'Document': 'button,' is not a valid selector."] },
  { name: '"#start"; в строке', page: 'MENU', code: [q('#start;')], want: ["Uncaught SyntaxError: Failed to execute 'querySelector' on 'Document': '#start;' is not a valid selector."] },
  { name: 'кавычки внутри', page: 'MENU', code: ['console.log(document.querySelector("\'#start\'"));'], want: ["Uncaught SyntaxError: Failed to execute 'querySelector' on 'Document': ''#start'' is not a valid selector."] },
  { name: 'number как селектор', page: 'MENU', code: ['console.log(document.querySelector(5));'], want: ["Uncaught SyntaxError: Failed to execute 'querySelector' on 'Document': '5' is not a valid selector."] },
  { name: '#старт — null', page: 'MENU', code: [q('#старт')], want: ['null'] },
  { name: 'h1.title — null', page: 'MENU', code: [q('h1.title')], want: ['null'] },
  { name: 'Document()', page: 'MENU', code: ['Document();'], want: ["Uncaught TypeError: Failed to construct 'Document': Please use the 'new' operator, this DOM object constructor cannot be called as a function."] },
  { name: 'getElementByID — not a function', page: 'MENU', code: ['console.log(document.getElementByID("start"));'], want: ['Uncaught TypeError: document.getElementByID is not a function'] },
  { name: 'без кавычек #start — private field', page: 'MENU', code: ['let b = document.querySelector(#start);'], want: ["Uncaught SyntaxError: Private field '#start' must be declared in an enclosing class"] },
  { name: 'без кавычек .hint', page: 'MENU', code: ['let b = document.querySelector(.hint);'], want: ["Uncaught SyntaxError: Unexpected token '.'"] },
  { name: 'без кавычек h1', page: 'MENU', code: ['let b = document.querySelector(h1);'], want: ['Uncaught ReferenceError: h1 is not defined'] },
  { name: 'своя коробка в скобках — before initialization', page: 'PROFILE', code: ['let pic = document.querySelector(pic);'], want: ["Uncaught ReferenceError: Cannot access 'pic' before initialization"] },
  { name: 'без аргумента', page: 'MENU', code: ['console.log(document.querySelector());'], want: ["Uncaught TypeError: Failed to execute 'querySelector' on 'Document': 1 argument required, but only 0 present."] },
  { name: 'console.querySelector — not a function', page: 'MENU', code: ['console.log(console.querySelector("h1"));'], want: ['Uncaught TypeError: console.querySelector is not a function'] },
  { name: 'одна кавычка', page: 'MENU', code: ["let b = document.querySelector('#start);"], want: ['Uncaught SyntaxError: Invalid or unexpected token'] },
  { name: 'let document — уже объявлен', page: 'MENU', script: true, code: ['let document = 1;'], want: ["Uncaught SyntaxError: Identifier 'document' has already been declared"] },
  { name: 'const window — уже объявлен', page: 'MENU', script: true, code: ['const window = 1;'], want: ["Uncaught SyntaxError: Identifier 'window' has already been declared"] },
  { name: 'let console можно', page: 'MENU', code: ['let console2 = document.querySelector("h1");', 'console.log(console2.textContent);'], want: ['Kodi Run'] },
  { name: 'запятая в селекторе-строке у getElementsByClassName — два класса', page: 'NEST', code: ['console.log(document.getElementsByClassName("card big").length);'], want: ['1'] }
];
const PAGES = { MENU, PROFILE, NEST };
export function run() {
  const D = loadDom();
  const fails = [];
  let pass = 0;
  CASES.forEach((c) => {
    const pg = D.domPage(PAGES[c.page], { title: c.page === 'MENU' ? 'Kodi Run' : 'Qahramon' });
    const got = D.domTrace(c.code, pg).items.map((x) => x.text);
    if (JSON.stringify(got) === JSON.stringify(c.want)) pass += 1; else fails.push({ name: c.name, why: 'ждали ' + JSON.stringify(c.want) + '\nвышло ' + JSON.stringify(got) });
  });
  // Шаги: scan и found, «Расчёт», «Память»
  const S = [];
  const pg = D.domPage(MENU, { title: 'Kodi Run' });
  const code1 = ['let btn = document.querySelector("#start");', 'console.log(btn);'];
  const tr = D.domTrace(code1, pg);
  S.push(['scan до #start — все узлы по порядку', JSON.stringify(tr.steps[0].scan), JSON.stringify([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10])]);
  S.push(['found — button#start', tr.steps[0].found, 10]);
  S.push(['видимый ход: head свёрнут, затем строки', JSON.stringify(D.domScanVis(pg, tr.steps[0].scan)), JSON.stringify(['fold', 4, 5, 6, 7, 8, 9, 10])]);
  S.push(['«Расчёт» → button#start', (D.lastCalc(code1, tr, 1) || []).join(' → '), 'document.querySelector("#start") → button#start']);
  S.push(['«Память» — элемент', D.domLabel(D.domBox(tr, 'btn').n), 'button#start']);
  const code2 = ['let s = document.querySelector("score");'];
  const tr2 = D.domTrace(code2, pg);
  S.push(['null: scan по всем, found null', tr2.steps[0].found + ':' + tr2.steps[0].scan.length, 'null:11']);
  S.push(['«Расчёт» → null', (D.lastCalc(code2, tr2, 1) || []).join(' → '), 'document.querySelector("score") → null']);
  S.push(['без учёта регистра находит #Start', D.domFindCi(pg, '#Start') ? D.domLabel(D.domFindCi(pg, '#Start')) : null, 'button#start']);
  S.push(['неверный селектор — cssList null', D.cssList('p:foo'), null]);
  S.push(['одна страница — один элемент (===)', String(D.domTrace(['console.log(document.querySelector("h1") === document.querySelector("h1"));'], pg).items[0].text), 'true']);
  S.forEach(([name, got, want]) => { if (got === want) pass += 1; else fails.push({ name, why: 'ждали ' + JSON.stringify(want) + '\nвышло ' + JSON.stringify(got) }); });
  return [{ theme: 'DOM: querySelector, страница, scan / found (урок 23)', pass, fails }];
}
if (import.meta.url === 'file://' + process.argv[1]) {
  const [g] = run();
  console.log((g.fails.length ? '✗ ' : '✓ ') + g.theme + ': ' + g.pass + ' из ' + (g.pass + g.fails.length));
  g.fails.forEach((f) => console.log('   · ' + f.name + '\n     ' + f.why.replace(/\n/g, '\n     ')));
}
