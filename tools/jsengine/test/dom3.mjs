// Тесты слоя DOM, часть 3 (dom3.part.jsx; Урок 25 «Меняем текст на странице»). Ожидаемое — настоящий Chrome (сверено 06.12.2026 headless
// Chrome 158: страница лавки и табло, тот же код обычным <script>; консоль — как в DevTools: элемент — его HTML, остальное — текстом).
// want — строки консоли, texts — тексты элементов body после прогона (index.html при этом не меняется).
// Отличия от Chrome (notChrome: true), оба — по решению urok-25/03: глобальных свойств window нет — `name` даёт ReferenceError (решение G,
// в Chrome window.name = ""); `el.textContent() = …` — ранняя SyntaxError «Invalid left-hand side in assignment» (п. 5.5, нужна строка для
// syntaxQ; так движок делал и до Урока 25), в Chrome 158 — TypeError «… is not a function» во время выполнения.
// Подключён в run.mjs; отдельно: node tools/jsengine/test/dom3.mjs
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { transformSync } = require('rolldown/experimental');
const EXPORTS = ['domPage', 'domTrace', 'domTrace3', 'domTextOf', 'domTxAt', 'domPageTx', 'domCalc3', 'domView3', 'domBox', 'memVal'];
const stub = 'const React = { createElement: (t, p, ...c) => ({ t, p, c }), Fragment: "F" };'
  + 'const useState = (v) => [v, () => {}], useEffect = () => {}, useRef = () => ({ current: null });'
  + 'const usePick = () => (x) => (x && x.ru) || x; const L3 = (uz, ru, en) => ({ uz, ru, en });'
  + 'const UI = {}; const codeLine = () => null; const reduceMotion = () => true; const fillL = (x) => x;'
  + 'const KzCode = () => null; const PaperBrowser = () => null;';
export function loadDom3() {
  const rd = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  const code = transformSync('engine.jsx', rd('jsengine.jsx') + '\n' + rd('dom.part.jsx') + '\n' + rd('dom2.part.jsx') + '\n' + rd('dom3.part.jsx'), { jsx: { runtime: 'classic' } }).code;
  // eslint-disable-next-line no-new-func
  return new Function(stub + code + '\nreturn {' + EXPORTS.join(',') + '};')();
}
export const SHOP = [
  '<h1>Do\'kon</h1>',
  '<p id="coins">Tangalar: 50</p>',
  '<p class="item">Qilich</p>',
  '<p class="item">Qalqon</p>',
  '<p class="item">Eliksir</p>',
  '<button class="buy">Sotib olish</button>',
  '<button class="buy">Sotish</button>'
];
export const BOARD = ['<h1>Rekordlar</h1>', '<ol>', '<li class="score">—</li>', '<li class="score">—</li>', '<li class="score">—</li>', '</ol>'];
export const CARD = ['<h1>?</h1>', '<p id="info">?</p>'];
const Q = 'let coinsEl = document.querySelector("#coins");';
const I = 'let items = document.querySelectorAll(".item");';
const T0 = ["Do'kon", 'Tangalar: 50', 'Qilich', 'Qalqon', 'Eliksir', 'Sotib olish', 'Sotish'];
const T = (ix, v) => T0.map((x, j) => (j === ix ? v : x));
// { name, page, code, want, texts? }
export const CASES = [
  { name: 'чтение textContent', page: 'SHOP', code: [Q, 'console.log(coinsEl.textContent);'], want: ['Tangalar: 50'], texts: T0 },
  { name: 'запись textContent и элемент в консоли', page: 'SHOP', code: [Q, 'coinsEl.textContent = "Tangalar: 60";', 'console.log(coinsEl.textContent);', 'console.log(coinsEl);'], want: ['Tangalar: 60', '<p id="coins">Tangalar: 60</p>'], texts: T(1, 'Tangalar: 60') },
  { name: 'коробка = текст — страница прежняя', page: 'SHOP', code: [Q, 'coinsEl = "Tangalar: 60";', 'console.log(coinsEl);'], want: ['Tangalar: 60'], texts: T0 },
  { name: 'число → строка', page: 'SHOP', code: [Q, 'coinsEl.textContent = 75;', 'console.log(typeof coinsEl.textContent);'], want: ['string'], texts: T(1, '75') },
  { name: 'null → пусто', page: 'SHOP', code: [Q, 'coinsEl.textContent = null;', 'console.log(coinsEl.textContent.length);'], want: ['0'], texts: T(1, '') },
  { name: 'undefined у textContent → пусто', page: 'SHOP', code: [Q, 'coinsEl.textContent = undefined;', 'console.log(coinsEl.textContent.length);'], want: ['0'], texts: T(1, '') },
  { name: 'undefined у innerText → «undefined»', page: 'SHOP', code: [Q, 'coinsEl.innerText = undefined;'], want: [], texts: T(1, 'undefined') },
  { name: 'объект → [object Object]', page: 'SHOP', code: [Q, 'coinsEl.textContent = { a: 1 };'], want: [], texts: T(1, '[object Object]') },
  { name: 'список → [object NodeList]', page: 'SHOP', code: [Q, I, 'coinsEl.textContent = items;'], want: [], texts: T(1, '[object NodeList]') },
  { name: 'элемент → [object HTMLParagraphElement]', page: 'SHOP', code: [Q, 'coinsEl.textContent = coinsEl;'], want: [], texts: T(1, '[object HTMLParagraphElement]') },
  { name: 'textcontent — своё свойство, страница прежняя', page: 'SHOP', code: [Q, 'coinsEl.textcontent = "Tangalar: 60";', 'console.log(coinsEl.textContent);', 'console.log(coinsEl.textcontent);'], want: ['Tangalar: 50', 'Tangalar: 60'], texts: T0 },
  { name: 'items.textContent — список молча', page: 'SHOP', code: [I, 'items.textContent = "Sotildi";', 'console.log(items[0].textContent);', 'console.log(items.textContent);'], want: ['Qilich', 'Sotildi'], texts: T0 },
  { name: 'items[0] = … — без изменений', page: 'SHOP', code: [I, 'items[0] = "Sotildi";', 'console.log(items[0]);'], want: ['<p class="item">Qilich</p>'], texts: T0 },
  { name: 'запись у null', page: 'SHOP', code: ['let msg = document.querySelector("#msg");', 'msg.textContent = "Salom";'], want: ["Uncaught TypeError: Cannot set properties of null (setting 'textContent')"], texts: T0 },
  { name: 'чтение у null', page: 'SHOP', code: ['let msg = document.querySelector("#msg");', 'console.log(msg.textContent);'], want: ["Uncaught TypeError: Cannot read properties of null (reading 'textContent')"], texts: T0 },
  { name: '+=', page: 'SHOP', code: [Q, 'coinsEl.textContent += "!";'], want: [], texts: T(1, 'Tangalar: 50!') },
  { name: 'innerHTML с <b>', page: 'SHOP', code: ['let title = document.querySelector("h1");', 'title.innerHTML = "<b>Bozor</b>";', 'console.log(title.textContent);', 'console.log(title.innerHTML);'], want: ['Bozor', '<b>Bozor</b>'], texts: T(0, 'Bozor') },
  { name: 'innerText — как textContent', page: 'SHOP', code: ['let title = document.querySelector("h1");', 'title.innerText = "Bozor";', 'console.log(title.innerText);'], want: ['Bozor'], texts: T(0, 'Bozor') },
  { name: 'el.textContent("x") — не функция', page: 'SHOP', code: [Q, 'coinsEl.textContent("x");'], want: ['Uncaught TypeError: coinsEl.textContent is not a function'], texts: T0 },
  { name: 'textContent() = … — ранняя SyntaxError', page: 'SHOP', code: ['let title = document.querySelector("h1");', 'title.textContent() = "x";'], want: ['Uncaught SyntaxError: Invalid left-hand side in assignment'], texts: T0, notChrome: true },
  { name: '"?".textContent = … — молча', page: 'SHOP', code: ['"?".textContent = "x";', 'console.log("ok");'], want: ['ok'], texts: T0 },
  { name: 'шаблонная строка', page: 'SHOP', code: ['let coins = 75;', Q, 'coinsEl.textContent = `Tangalar: ${coins}`;'], want: [], texts: T(1, 'Tangalar: 75') },
  { name: 'String(coins)', page: 'SHOP', code: ['let coins = 75;', Q, 'coinsEl.textContent = "Tangalar: " + String(coins);'], want: [], texts: T(1, 'Tangalar: 75') },
  { name: 'склейка с коробкой', page: 'SHOP', code: ['let coins = 60;', Q, 'coinsEl.textContent = "Tangalar: " + coins;'], want: [], texts: T(1, 'Tangalar: 60') },
  { name: 'цикл: номер перед вещью', page: 'SHOP', code: [I, 'for (let i = 0; i < items.length; i++) {', '  items[i].textContent = (i + 1) + ". " + items[i].textContent;', '}'], want: [], texts: ["Do'kon", 'Tangalar: 50', '1. Qilich', '2. Qalqon', '3. Eliksir', 'Sotib olish', 'Sotish'] },
  { name: 'цикл: items[0] — только первая', page: 'SHOP', code: [I, 'for (let i = 0; i < items.length; i++) {', '  items[0].textContent = "Sotildi";', '}'], want: [], texts: T(2, 'Sotildi') },
  { name: 'textContent == … — только сравнение', page: 'SHOP', code: ['let title = document.querySelector("h1");', 'title.textContent == "Bozor";'], want: [], texts: T0 },
  { name: 'TextContent — своё свойство', page: 'SHOP', code: ['let title = document.querySelector("h1");', 'title.TextContent = "Bozor";'], want: [], texts: T0 },
  { name: 'id, value — своё свойство, текст прежний', page: 'SHOP', code: ['let title = document.querySelector("h1");', 'title.value = "Bozor";', 'console.log(title.value);'], want: ['Bozor'], texts: T0 },
  { name: 'name — нет (решение G: в Chrome window.name)', page: 'CARD', code: ['let pet = { name: "Momiq", age: 3 };', 'let titleEl = document.querySelector("h1");', 'titleEl.textContent = name;'], want: ['Uncaught ReferenceError: name is not defined'], texts: ['?', '?'], notChrome: true },
  { name: 'табло: очки из массива', page: 'BOARD', code: ['let scores = [120, 95, 80];', 'let rows = document.querySelectorAll(".score");', 'for (let i = 0; i < rows.length; i++) {', '  rows[i].textContent = scores[i] + " ochko";', '}'], want: [], texts: ['Rekordlar', '120 ochko 95 ochko 80 ochko'] },
  { name: 'карточка: имя и число из объекта', page: 'CARD', code: ['let pet = { name: "Momiq", age: 3 };', 'let titleEl = document.querySelector("h1");', 'let infoEl = document.querySelector("#info");', 'titleEl.textContent = pet.name;', 'infoEl.textContent = "Yoshi: " + pet.age;'], want: [], texts: ['Momiq', 'Yoshi: 3'] },
  { name: 'карточка: объект целиком', page: 'CARD', code: ['let pet = { name: "Momiq", age: 3 };', 'let infoEl = document.querySelector("#info");', 'infoEl.textContent = pet;'], want: [], texts: ['?', '[object Object]'] },
  { name: 'getElementById', page: 'CARD', code: ['let infoEl = document.getElementById("info");', 'infoEl.textContent = "x";'], want: [], texts: ['?', 'x'] },
  { name: 'Cannot access before initialization', page: 'SHOP', code: ['coinsEl.textContent = "x";', Q], want: ["Uncaught ReferenceError: Cannot access 'coinsEl' before initialization"], texts: T0 }
];
const PAGES = { SHOP, BOARD, CARD };
export function run() {
  const D = loadDom3();
  const fails = [];
  let pass = 0;
  CASES.forEach((c) => {
    const pg = D.domPage(PAGES[c.page], { title: 'Kodi Run' });
    const tr = D.domTrace3(c.code, pg);
    const got = tr.items.map((x) => x.text);
    const texts = pg.body.kids.map((n) => D.domTextOf(tr, n.ix));
    const ok = JSON.stringify(got) === JSON.stringify(c.want) && (!c.texts || JSON.stringify(texts) === JSON.stringify(c.texts));
    if (ok) pass += 1; else fails.push({ name: c.name, why: 'ждали ' + JSON.stringify(c.want) + ' ' + JSON.stringify(c.texts) + '\nвышло ' + JSON.stringify(got) + ' ' + JSON.stringify(texts) });
  });
  // Модель и index.html не меняются; шаги записи; «Hisob»; вид шага
  const S = [];
  const pg = D.domPage(SHOP, { title: 'Kodi Run' });
  const code = ['let coins = 60;', Q, 'coinsEl.textContent = "Tangalar: " + coins;'];
  const tr = D.domTrace3(code, pg);
  S.push(['модель не тронута', pg.nodes[pg.body.kids[1].ix].text, 'Tangalar: 50']);
  S.push(['index.html не тронут', pg.lines[1], '<p id="coins">Tangalar: 50</p>']);
  const st = tr.steps[2];
  S.push(['domSet у шага записи', JSON.stringify(st.domSet && [st.domSet.label, st.domSet.prop, st.domSet.old, st.domSet.val]), JSON.stringify(['p#coins', 'textContent', 'Tangalar: 50', 'Tangalar: 60'])]);
  S.push(['«Hisob» записи', D.domCalc3(code, tr, 3).join(' → '), '"Tangalar: " + coins → "Tangalar: " + 60 → "Tangalar: 60" → p#coins.textContent ← "Tangalar: 60"']);
  const code2 = [Q, 'coinsEl.textContent = "Tangalar: 60";'];
  const tr2 = D.domTrace3(code2, pg);
  S.push(['«Hisob» записи текстом', D.domCalc3(code2, tr2, 2).join(' → '), 'p#coins.textContent ← "Tangalar: 60"']);
  S.push(['коробка-элемент прежняя', JSON.stringify(tr2.steps[1].mem.map((b) => [b.name, b.ch || false])), JSON.stringify([['coinsEl', false]])]);
  const V = D.domView3(tr2, 2, -1, code2);
  S.push(['вид: наложение и смена', JSON.stringify([V.tx[pg.body.kids[1].ix] && V.tx[pg.body.kids[1].ix].text, V.chg && V.chg.old]), JSON.stringify(['Tangalar: 60', 'Tangalar: 50'])]);
  const V1 = D.domView3(tr2, 1, -1, code2);
  S.push(['вид до записи: наложения нет', JSON.stringify([Object.keys(V1.tx).length, V1.chg]), JSON.stringify([0, null])]);
  const P2 = D.domPageTx(pg, V.tx);
  S.push(['страница с наложением', P2.body.kids[1].text + ' / ' + pg.body.kids[1].text, 'Tangalar: 60 / Tangalar: 50']);
  const code3 = [I, 'for (let i = 0; i < items.length; i++) {', '  items[i].textContent = (i + 1) + ". " + items[i].textContent;', '}'];
  const tr3 = D.domTrace3(code3, pg);
  const kb = tr3.steps.findIndex((s) => s.line === 3) + 1;
  S.push(['«Hisob» в цикле', D.domCalc3(code3, tr3, kb).join(' → '), '(i + 1) + ". " + items[i].textContent → (0 + 1) + ". " + items[0].textContent → 1 + ". " + items[0].textContent → "1. " + items[0].textContent → "1. " + p.item.textContent → "1. " + "Qilich" → "1. Qilich" → p.item.textContent ← "1. Qilich"']);
  const trR = D.domTrace3([Q, 'console.log(coinsEl.textContent);'], pg);
  const VR = D.domView3(trR, 2, -1, [Q, 'console.log(coinsEl.textContent);']);
  S.push(['чтение: рамка читаемого элемента', VR.hot, pg.body.kids[1].ix]);
  S.forEach(([name, a, b]) => { if (a === b) pass += 1; else fails.push({ name, why: 'ждали ' + b + '\nвышло ' + a }); });
  return [{ theme: 'DOM, текст элемента (Урок 25)', pass, fails }];
}
if (process.argv[1] && process.argv[1].endsWith('dom3.mjs')) {
  const [g] = run();
  console.log((g.fails.length ? '✗ ' : '✓ ') + g.theme + ': ' + g.pass + ' из ' + (g.pass + g.fails.length));
  g.fails.forEach((f) => console.log('   · ' + f.name + '\n     ' + f.why.replace(/\n/g, '\n     ')));
}
