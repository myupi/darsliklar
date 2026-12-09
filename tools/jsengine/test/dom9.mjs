// Тесты слоя DOM, часть 9 (dom9.part.jsx; Урок 32 «Создаём элементы: createElement и append»). Ожидаемое — Chrome на компьютере.
// Подключён в run.mjs; отдельно: node tools/jsengine/test/dom9.mjs
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { styleDoc } from './dom4.mjs';
const require = createRequire(import.meta.url);
const { transformSync } = require('rolldown/experimental');
const EXPORTS = ['domPage', 'domTrace9', 'dom9At', 'dom9Page', 'dom9On', 'dom9Final', 'dom8Series', 'dom9Info', 'domCalc9', 'dom4PageHtml', 'dom4At', 'JE_EXT', 'memVal'];
const stub = 'const React = { createElement: (t, p, ...c) => ({ t, p, c }), Fragment: "F" };'
  + 'const useState = (v) => [v, () => {}], useEffect = () => {}, useRef = () => ({ current: null }), useMemo = (f) => f(), useLayoutEffect = () => {};'
  + 'const usePick = () => (x) => (x && x.ru) || x; const L3 = (uz, ru, en) => ({ uz, ru, en });'
  + 'const UI = {}; const codeLine = () => null; const reduceMotion = () => true; const fillL = (x) => x;'
  + 'const KzCode = () => null; const PaperBrowser = () => null;';
export function loadDom9() {
  const rd = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  const src = ['jsengine.jsx', 'dom.part.jsx', 'dom2.part.jsx', 'dom3.part.jsx', 'dom4.part.jsx', 'dom5.part.jsx', 'dom6.part.jsx', 'dom7.part.jsx', 'dom8.part.jsx', 'dom9.part.jsx'].map(rd).join('\n');
  const code = transformSync('engine.jsx', src, { jsx: { runtime: 'classic' } }).code;
  // eslint-disable-next-line no-new-func
  const E = new Function(stub + code + '\nreturn {' + EXPORTS.join(',') + '};')();
  E.JE_EXT.styleDoc = styleDoc();
  return E;
}
export const PAGE9 = ['<h1>Kodi Run turniri</h1>', '<form id="reg">', '<input id="name" placeholder="Ismingiz">', '<button id="send">Yuborish</button>', '</form>', '<ul id="players">', '<li>Madina</li>', '<li>Kodi</li>', '</ul>'];
const HEAD = 'let list = document.querySelector("#players");\n';
export function run() {
  const D = loadDom9();
  const S = [];
  const pg = D.domPage(PAGE9);
  const LIST = pg.nodes.find((n) => n.id === 'players').ix;
  const tr = (code, opts) => D.domTrace9(code.split('\n'), pg, 'script.js', opts);
  const logs = (t) => t.items.map((x) => (x.type === 'err' ? 'ERR ' + x.text : x.text));
  const items = (t) => { const F = D.dom9Final(t); return F.kids(LIST).map((n) => F.text(n.ix)).join('|'); };
  const tags = (t) => { const F = D.dom9Final(t); return F.kids(LIST).map((n) => n.tag).join('|'); };
  // создание без вставки: страница прежняя, элемент вне страницы
  let t = tr(HEAD + 'let li = document.createElement("li");\nli.textContent = "Ali";');
  S.push(['без append список прежний', items(t), 'Madina|Kodi']);
  const made = Object.keys(t.created9)[0];
  S.push(['созданный элемент вне страницы', D.dom9On(t, t.steps.length, Number(made)), false]);
  S.push(['создан один элемент', t.made9, 1]);
  S.push(['элемент вне страницы виден в «Памяти» с текстом', D.dom9Info(t, D.dom9At(t, t.steps.length), t.steps[t.steps.length - 1].mem)[made].text, 'Ali']);
  // append: в конец, на странице
  t = tr(HEAD + 'let li = document.createElement("li");\nli.textContent = "Ali";\nlist.append(li);');
  S.push(['append: в конец', items(t), 'Madina|Kodi|Ali']);
  S.push(['append: теги', tags(t), 'li|li|li']);
  S.push(['append: элемент на странице', D.dom9On(t, t.steps.length, Number(Object.keys(t.created9)[0])), true]);
  S.push(['append: журнал вставок — последний', JSON.stringify(t.ins9.map((x) => [x.last, x.moved])), '[[true,false]]']);
  S.push(['страница после прогона — как index.html', pg.nodes[LIST].kids.length, 2]);
  S.push(['модель после прогона — без созданных', Object.keys(pg.vals).filter((x) => Number(x) >= 20000).length, 0]);
  // текст после append виден на странице
  t = tr(HEAD + 'let li = document.createElement("li");\nlist.append(li);\nli.textContent = "Ali";');
  S.push(['текст после append', items(t), 'Madina|Kodi|Ali']);
  // цикл: три createElement — три пункта; один createElement до цикла — один пункт
  const NAMES = 'let names = ["Ali", "Vali", "Sardor"];\n';
  t = tr(HEAD + NAMES + 'for (let i = 0; i < names.length; i++) {\n  let li = document.createElement("li");\n  li.textContent = names[i];\n  list.append(li);\n}');
  S.push(['цикл: три пункта по порядку', items(t), 'Madina|Kodi|Ali|Vali|Sardor']);
  S.push(['цикл: createElement выполнен трижды', t.made9, 3]);
  t = tr(HEAD + NAMES + 'let li = document.createElement("li");\nfor (let i = 0; i < names.length; i++) {\n  li.textContent = names[i];\n  list.append(li);\n}');
  S.push(['один createElement: один пункт с последним именем', items(t), 'Madina|Kodi|Sardor']);
  S.push(['один createElement: вставки — переставленные', JSON.stringify(t.ins9.map((x) => x.moved)), '[false,true,true]']);
  // состояние на шаге: после createElement ещё нет в списке, после append — есть
  t = tr(HEAD + 'let li = document.createElement("li");\nli.textContent = "Ali";\nlist.append(li);');
  const ixs = (k) => D.dom9At(t, k)[LIST];
  S.push(['после createElement список не изменён', ixs(2) === undefined || ixs(2).kids.length === 2, true]);
  S.push(['после append список — три', D.dom9At(t, t.steps.length)[LIST].kids.length, 3]);
  S.push(['страница на шаге: html с новым пунктом', D.dom4PageHtml(D.dom9Page(t, t.steps.length), {}).replace(/\n/g, '').slice(-45), '<li>Madina</li><li>Kodi</li><li>Ali</li></ul>']);
  // неизвестный тег: строчный, пункт без точки
  t = tr(HEAD + 'let li = document.createElement("il");\nli.textContent = "Ali";\nlist.append(li);');
  S.push(['createElement("il") — тег il', tags(t), 'li|li|il']);
  t = tr(HEAD + 'let li = document.createElement("LI");\nlist.append(li);');
  S.push(['createElement("LI") — строчные буквы', tags(t), 'li|li|li']);
  // append: родитель и ребёнок местами — список уходит со страницы
  t = tr(HEAD + 'let li = document.createElement("li");\nli.textContent = "Ali";\nli.append(list);');
  S.push(['li.append(list): список уходит со страницы', D.dom9Final(t).on(LIST), false]);
  S.push(['li.append(list): ошибки нет', logs(t).length, 0]);
  // ошибки как в Chrome
  const err = (code) => logs(tr(code)).join('|');
  S.push(['createElement("<li>")', err(HEAD + 'document.createElement("<li>");'), "ERR Uncaught InvalidCharacterError: Failed to execute 'createElement' on 'Document': The tag name provided ('<li>') is not a valid name."]);
  S.push(['createElement("")', err(HEAD + 'document.createElement("");'), "ERR Uncaught InvalidCharacterError: Failed to execute 'createElement' on 'Document': The tag name provided ('') is not a valid name."]);
  S.push(['createElement()', err(HEAD + 'document.createElement();'), "ERR Uncaught TypeError: Failed to execute 'createElement' on 'Document': 1 argument required, but only 0 present."]);
  S.push(['createElement(li) — коробка ещё не заведена', err('let li = document.createElement(li);'), "ERR Uncaught ReferenceError: Cannot access 'li' before initialization"]);
  S.push(['CreateElement — регистр', err('document.CreateElement("li");'), 'ERR Uncaught TypeError: document.CreateElement is not a function']);
  S.push(['document.append(li)', err('let li = document.createElement("li");\ndocument.append(li);'), "ERR Uncaught HierarchyRequestError: Failed to execute 'append' on 'Document': Only one element on document allowed."]);
  S.push(['p.append(p)', err('let p = document.createElement("p");\np.append(p);'), "ERR Uncaught HierarchyRequestError: Failed to execute 'append' on 'Element': The new child element contains the parent."]);
  S.push(['list.append(list)', err(HEAD + 'list.append(list);'), "ERR Uncaught HierarchyRequestError: Failed to execute 'append' on 'Element': The new child element contains the parent."]);
  S.push(['list.append(document)', err(HEAD + 'list.append(document);'), "ERR Uncaught HierarchyRequestError: Failed to execute 'append' on 'Element': Nodes of type '#document' may not be inserted inside nodes of type 'UL'."]);
  S.push(['"chat".append', err('let chat = "chat";\nlet p = document.createElement("p");\nchat.append(p);'), 'ERR Uncaught TypeError: chat.append is not a function']);
  S.push(['push у элемента', err(HEAD + 'list.push(1);'), 'ERR Uncaught TypeError: list.push is not a function']);
  S.push(['appendChild("x")', err(HEAD + 'list.appendChild("x");'), "ERR Uncaught TypeError: Failed to execute 'appendChild' on 'Node': parameter 1 is not of type 'Node'."]);
  S.push(['insertBefore с одним аргументом', err(HEAD + 'let li = document.createElement("li");\nlist.insertBefore(li);'), "ERR Uncaught TypeError: Failed to execute 'insertBefore' on 'Node': 2 arguments required, but only 1 present."]);
  S.push(['listt.append — опечатка в имени', err(HEAD + 'let li = document.createElement("li");\nlistt.append(li);'), 'ERR Uncaught ReferenceError: listt is not defined']);
  S.push(['пустой селектор → null → красное', err('let l = document.querySelector("#tem");\nlet li = document.createElement("li");\nl.append(li);'), "ERR Uncaught TypeError: Cannot read properties of null (reading 'append')"]);
  // другие способы вставки
  const mk = 'let li = document.createElement("li");\nli.textContent = "Sardor";\n';
  t = tr(HEAD + mk + 'list.prepend(li);');
  S.push(['prepend — в начало', items(t), 'Sardor|Madina|Kodi']);
  S.push(['prepend: журнал — не последний', t.ins9[0].last, false]);
  t = tr(HEAD + mk + 'list.appendChild(li);');
  S.push(['appendChild — в конец', items(t), 'Madina|Kodi|Sardor']);
  t = tr(HEAD + mk + 'list.before(li);');
  S.push(['before — перед списком, не внутри', items(t) + ' / ' + D.dom9Final(t).on(Number(Object.keys(t.created9)[0])), 'Madina|Kodi / true']);
  t = tr(HEAD + mk + 'list.after(li);');
  S.push(['after — после списка, не внутри', items(t), 'Madina|Kodi']);
  t = tr(HEAD + mk + 'list.replaceChildren(li);');
  S.push(['replaceChildren — старые пропали', items(t), 'Sardor']);
  t = tr(HEAD + 'let kodi = document.querySelector("li:last-child");\n' + mk + 'kodi.before(li);');
  S.push(['before у пункта — в середину', items(t) + ' ' + t.ins9[0].last, 'Madina|Sardor|Kodi false']);
  t = tr(HEAD + 'let first = document.querySelector("li");\n' + mk + 'first.replaceWith(li);');
  S.push(['replaceWith — на место', items(t), 'Sardor|Kodi']);
  t = tr(HEAD + 'let first = document.querySelector("li");\n' + mk + 'list.insertBefore(li, first);');
  S.push(['insertBefore — перед пунктом', items(t), 'Sardor|Madina|Kodi']);
  t = tr(HEAD + mk + 'list.insertAdjacentElement("afterbegin", li);');
  S.push(['insertAdjacentElement afterbegin', items(t), 'Sardor|Madina|Kodi']);
  // append строки и null: текстовые узлы
  t = tr(HEAD + 'list.append("x");\nlist.append(null);\nlist.append(5);');
  S.push(['append(строка, null, число) — тексты', D.dom9Final(t).kids(LIST).slice(2).map((n) => n.text).join('|'), 'x|null|5']);
  // существующий элемент переставляется, а не копируется
  t = tr(HEAD + 'let first = document.querySelector("li");\nlist.append(first);');
  S.push(['append готового пункта — переставил, не скопировал', items(t) + ' ' + t.ins9[0].moved, 'Kodi|Madina true']);
  // поиск по живому дереву
  t = tr(HEAD + mk + 'list.append(li);\nconsole.log(document.querySelectorAll("li").length);\nconsole.log(list.children.length);');
  S.push(['querySelectorAll видит новый пункт', logs(t).join(','), '3,3']);
  // createTextNode и innerHTML
  t = tr(HEAD + 'let tx = document.createTextNode("Ali");\nlist.append(tx);');
  S.push(['createTextNode — кусочек текста', D.dom9Final(t).kids(LIST).map((n) => n.tag).join('|'), 'li|li|#text']);
  t = tr(HEAD + 'list.innerHTML = "<li>A</li><li>B</li>";');
  S.push(['innerHTML с тегами — новые пункты', items(t), 'A|B']);
  t = tr(HEAD + 'list.textContent = "";\n' + mk + 'list.append(li);');
  S.push(['очистить textContent и вставить', items(t), 'Sardor']);
  // id у созданного
  t = tr(HEAD + mk + 'li.id = "x";\nlist.append(li);\nconsole.log(document.querySelector("#x").textContent);');
  S.push(['id у созданного — настоящий атрибут', logs(t).join(','), 'Sardor']);
  // нажатия: функция создаёт новый пункт при каждом нажатии
  const pg2 = D.domPage(['<h1>Urinishlar</h1>', '<ul id="tries"></ul>', '<button id="go">Urinish</button>']);
  const BTN = pg2.nodes.find((n) => n.tag === 'button').ix, TRIES = pg2.nodes.find((n) => n.id === 'tries').ix;
  const clk = (code, n) => D.domTrace9(code.split('\n'), pg2, 'script.js', { clicks: Array.from({ length: n }, () => ({ ix: BTN })) });
  const CODE = 'let tries = document.querySelector("#tries");\nlet btn = document.querySelector("#go");\nlet n = 0;\nfunction addTry() {\n  n++;\n  let li = document.createElement("li");\n  li.textContent = "Urinish " + n;\n  tries.append(li);\n}\nbtn.addEventListener("click", addTry);';
  t = clk(CODE, 3);
  { const F = D.dom9Final(t); S.push(['нажатия: три пункта', F.kids(TRIES).map((x) => F.text(x.ix)).join('|') + ' / ' + t.made9, 'Urinish 1|Urinish 2|Urinish 3 / 3']); }
  t = clk(CODE.replace('  let li = document.createElement("li");\n', '').replace('let n = 0;', 'let n = 0;\nlet li = document.createElement("li");'), 3);
  { const F = D.dom9Final(t); S.push(['нажатия: один createElement — один пункт', F.kids(TRIES).map((x) => F.text(x.ix)).join('|') + ' / ' + t.made9, 'Urinish 3 / 1']); }
  // повторный прогон на той же странице — то же самое (страница возвращается)
  const a = items(tr(HEAD + mk + 'list.append(li);')), b = items(tr(HEAD + mk + 'list.append(li);'));
  S.push(['повторный прогон: то же', a === b, true]);
  // Hisob: у create и append — тексты итога
  t = tr(HEAD + mk + 'list.append(li);');
  const pk = (x) => (x === 'D' ? 'detached' : 'put');
  S.push(['Hisob create — <li></li>', D.domCalc9(HEAD + mk + 'list.append(li);', t, 2, pk).join(' | '), 'document.createElement("li") | li | <li></li>']);
  const pass = [], fails = [];
  S.forEach(([name, got, want]) => (String(got) === String(want) ? pass.push(name) : fails.push({ name, why: 'ожидали: ' + want + '\n  вышло: ' + got })));
  return [{ theme: 'DOM, createElement и вставка элементов (Урок 32)', pass: pass.length, fails }];
}
if (import.meta.url === 'file://' + process.argv[1]) { const [g] = run(); console.log(g.theme + ': ' + g.pass + ' из ' + (g.pass + g.fails.length)); g.fails.forEach((f) => console.log(' · ' + f.name + '\n   ' + f.why)); process.exit(g.fails.length ? 1 : 0); }
