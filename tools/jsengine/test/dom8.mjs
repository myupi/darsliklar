// Тесты слоя DOM, часть 8 (dom8.part.jsx; Урок 30 «Формы: submit»). Ожидаемое — Chrome на компьютере (порядок событий, отмена, перезагрузка).
// Подключён в run.mjs; отдельно: node tools/jsengine/test/dom8.mjs
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { styleDoc } from './dom4.mjs';
const require = createRequire(import.meta.url);
const { transformSync } = require('rolldown/experimental');
const EXPORTS = ['domPage', 'domTrace8', 'dom8Series', 'dom8Rows', 'dom7Snaps', 'dom6Vals', 'dom4At', 'domTxAt', 'dom5Ls', 'JE_EXT', 'memVal'];
const stub = 'const React = { createElement: (t, p, ...c) => ({ t, p, c }), Fragment: "F" };'
  + 'const useState = (v) => [v, () => {}], useEffect = () => {}, useRef = () => ({ current: null }), useMemo = (f) => f(), useLayoutEffect = () => {};'
  + 'const usePick = () => (x) => (x && x.ru) || x; const L3 = (uz, ru, en) => ({ uz, ru, en });'
  + 'const UI = {}; const codeLine = () => null; const reduceMotion = () => true; const fillL = (x) => x;'
  + 'const KzCode = () => null; const PaperBrowser = () => null;';
export function loadDom8() {
  const rd = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  const src = ['jsengine.jsx', 'dom.part.jsx', 'dom2.part.jsx', 'dom3.part.jsx', 'dom4.part.jsx', 'dom5.part.jsx', 'dom6.part.jsx', 'dom7.part.jsx', 'dom8.part.jsx'].map(rd).join('\n');
  const code = transformSync('engine.jsx', src, { jsx: { runtime: 'classic' } }).code;
  // eslint-disable-next-line no-new-func
  const E = new Function(stub + code + '\nreturn {' + EXPORTS.join(',') + '};')();
  E.JE_EXT.styleDoc = styleDoc();
  return E;
}
export const PAGE8 = ['<h1>Turnir</h1>', '<form id="reg">', '<input id="name" placeholder="Ismingiz">', '<label>Qiyinlik <select id="level">', '<option value="easy">Oson</option>', '<option value="hard">Qiyin</option>', '</select></label>',
  '<button id="send">Yuborish</button>', '</form>', '<p id="msg">Kutilyapti</p>'];
const HEAD = 'let form = document.querySelector("#reg");\nlet nameInp = document.querySelector("#name");\nlet msg = document.querySelector("#msg");\n';
const THANKS = 'function thanks(event) {\n  msg.textContent = "Rahmat, " + nameInp.value + "!";\n}\n';
export function run() {
  const D = loadDom8();
  const S = [];
  const pg = D.domPage(PAGE8);
  const idx = (f) => pg.nodes.find(f).ix;
  const IX = { fld: idx((n) => n.tag === 'input'), btn: idx((n) => n.tag === 'button'), sel: idx((n) => n.tag === 'select') };
  const FORM = idx((n) => n.tag === 'form'), MSG = idx((n) => n.tag === 'p');
  const tr = (code, series) => D.domTrace8(code.split('\n'), pg, 'script.js', { clicks: D.dom8Series(IX, series) });
  const logs = (t) => t.items.map((x) => (x.type === 'err' ? 'ERR ' + x.text : x.text));
  const typesOf = (t) => (t.clicks5 || []).filter((c) => c.n > 0).map((c) => c.evs.map((e) => e.type).join(',')).join(' | ');
  const msgs = (t) => D.dom7Snaps(t, [MSG]).map((r) => r.texts[MSG]);
  const SER = [{ tap: true }, { type: 'Ali' }, { press: true }];
  const ON = (extra) => HEAD + THANKS + 'form.addEventListener("submit", thanks);' + (extra || '');
  // без отмены: submit приходит к анкете, функция вызвана, потом страница открывается заново (текст пропал, поле очищено)
  let t = tr(ON(), SER);
  S.push(['submit без отмены: перезагрузка', [t.clicks5.slice(1).map((c) => !!c.reload8).join(','), msgs(t).join('|')].join(' / '), 'false,false,false,false,true / Kutilyapti|Kutilyapti|Kutilyapti|Kutilyapti|Kutilyapti']);
  S.push(['submit без отмены: события нажатия кнопки', t.clicks5[t.clicks5.length - 1].evs.map((e) => e.type).join(','), 'change,click,submit']);
  S.push(['submit без отмены: функция вызвана до перезагрузки', t.clicks5[t.clicks5.length - 1].fns.join(','), 'thanks']);
  S.push(['после перезагрузки поле пустое', JSON.stringify(D.dom6Vals(t, t.n)), '{}']);
  // с отменой
  t = tr(HEAD + 'function thanks(event) {\n  event.preventDefault();\n  msg.textContent = "Rahmat, " + nameInp.value + "!";\n}\nform.addEventListener("submit", thanks);', SER);
  S.push(['preventDefault: страница остаётся', t.clicks5.some((c) => c.reload8) + ' / ' + msgs(t).pop(), 'false / Rahmat, Ali!']);
  S.push(['preventDefault: значение поля сохранилось', JSON.stringify(D.dom6Vals(t, t.n)[IX.fld]), '"Ali"']);
  // Enter: keydown, keypress, click кнопки, submit; keyup после перезагрузки не приходит
  const KS = ['keydown', 'keypress', 'click', 'submit', 'keyup'].map((x) => 'form.addEventListener("' + x + '", f);').join('\n');
  t = tr(HEAD + 'function f(e) {\n  console.log(e.type);\n}\n' + KS + '', [{ tap: true }, { type: 'A' }, { enter: true }]);
  S.push(['Enter: порядок событий, keyup не приходит после перезагрузки', logs(t).slice(-4).join(','), 'keydown,keypress,click,submit']);
  t = tr(HEAD + 'function f(e) {\n  if (e.type === "submit") {\n    e.preventDefault();\n  }\n  console.log(e.type);\n}\n' + KS, [{ tap: true }, { type: 'A' }, { enter: true }]);
  S.push(['Enter с отменой submit: keyup приходит', logs(t).slice(-5).join(','), 'keydown,keypress,click,submit,keyup']);
  // returnValue = false отменяет; return false, event.preventDefault = true, stopPropagation — нет
  const body = (b) => HEAD + 'function f(event) {\n' + b + '\n}\nform.addEventListener("submit", f);';
  const rl = (b) => tr(body(b), SER).clicks5.some((c) => c.reload8);
  S.push(['returnValue = false отменяет', rl('event.returnValue = false;'), false]);
  S.push(['return false не отменяет', rl('return false;'), true]);
  S.push(['event.preventDefault = true не отменяет', rl('event.preventDefault = true;'), true]);
  S.push(['stopPropagation не отменяет', rl('event.stopPropagation();'), true]);
  // отмена click у кнопки: нет submit
  t = tr(HEAD + 'function f(e) {\n  e.preventDefault();\n}\nlet b = document.querySelector("#send");\nb.addEventListener("click", f);\nform.addEventListener("submit", thanks);\nfunction thanks() {\n  console.log("s");\n}', SER);
  S.push(['click кнопки с отменой — submit не приходит', logs(t).join(',') + ' ' + t.clicks5.some((c) => c.reload8), ' false']);
  // слушатель на document и window ловит submit (всплытие)
  t = tr(HEAD + 'function f(e) {\n  e.preventDefault();\n  console.log(e.type);\n}\ndocument.addEventListener("submit", f);', SER);
  S.push(['submit всплывает до document', logs(t).join(','), 'submit']);
  // ошибки
  t = tr(HEAD + 'function f(event) {\n  preventDefault();\n}\nform.addEventListener("submit", f);', SER);
  S.push(['preventDefault() без event', logs(t).join('|'), 'ERR Uncaught ReferenceError: preventDefault is not defined']);
  t = tr(HEAD + 'function f(event) {\n  event.preventdefault();\n}\nform.addEventListener("submit", f);', SER);
  S.push(['event.preventdefault() — регистр', logs(t).join('|'), 'ERR Uncaught TypeError: event.preventdefault is not a function']);
  t = tr(HEAD + 'function f(event) {\n  form.preventDefault();\n}\nform.addEventListener("submit", f);', SER);
  S.push(['form.preventDefault()', logs(t).join('|'), 'ERR Uncaught TypeError: form.preventDefault is not a function']);
  t = tr(HEAD + 'function f() {\n  event.preventDefault();\n}\nform.addEventListener("submit", f);', SER);
  S.push(['event без параметра (решение G)', logs(t).join('|'), 'ERR Uncaught ReferenceError: event is not defined']);
  t = tr(HEAD + 'function f(event) {\n  event.preventDefault();\n}\nform.addEventListener("submit", f());', SER);
  S.push(['f() в подписке: ошибка при запуске', logs(t)[0], "ERR Uncaught TypeError: Cannot read properties of undefined (reading 'preventDefault')"]);
  t = tr(HEAD + 'form.addEventListener("submit", undefined);\nform.addEventListener("submit", "send");', []);
  S.push(['addEventListener со строкой вместо функции', logs(t).join('|'), "ERR Uncaught TypeError: Failed to execute 'addEventListener' on 'EventTarget': parameter 2 is not of type 'Object'."]);
  // данные анкеты
  t = tr(HEAD + 'console.log(form.value);', []);
  S.push(['form.value — undefined', logs(t)[0], 'undefined']);
  // перезагрузка: скрипт выполнен заново, консоль не очищена, слушатели прошлой страницы пропали
  t = tr('console.log("run");\nlet form = document.querySelector("#reg");\nform.addEventListener("submit", function () {\n  console.log("sub");\n});', [{ press: true }, { press: true }]);
  S.push(['скрипт выполняется заново после перезагрузки', logs(t).join(','), 'run,sub,run,sub,run']);
  S.push(['слушатели: после перезагрузки снова один', JSON.stringify(D.dom5Ls(t, t.n).length), '1']);
  S.push(['записи с перезагрузкой помечены', t.clicks5.filter((c) => c.n > 0).map((c) => String(!!c.reload8)).join(','), 'true,true']);
  // тексты страницы: перезагрузка возвращает «Kutilyapti»
  t = tr(HEAD + 'form.addEventListener("submit", function () {\n  msg.textContent = "x";\n});', [{ press: true }]);
  S.push(['текст после перезагрузки прежний', msgs(t).join('|'), 'Kutilyapti']);
  // Урок 31: простая проверка в обработчике — пусто, коротко, верно; поле очищается только у принятого
  const CHK = HEAD + 'function send(event) {\n  event.preventDefault();\n  if (nameInp.value === "") {\n    msg.textContent = "Ismingizni yozing";\n  } else if (nameInp.value.length < 3) {\n    msg.textContent = "Qisqa";\n  } else {\n    msg.textContent = "Rahmat, " + nameInp.value + "!";\n    nameInp.value = "";\n  }\n}\nform.addEventListener("submit", send);';
  t = tr(CHK, [{ press: true }, { tap: true }, { type: 'Al' }, { press: true }, { type: 'i' }, { press: true }]);
  const sends = (x) => D.dom7Snaps(x, [MSG]).filter((r) => r.kind === 'press').map((r) => r.texts[MSG]).join('|');
  S.push(['проверка: пусто, коротко, верно', sends(t), 'Ismingizni yozing|Qisqa|Rahmat, Ali!']);
  S.push(['проверка: принятое поле очищено', JSON.stringify(D.dom6Vals(t, t.n)[IX.fld]), '""']);
  t = tr(CHK, [{ tap: true }, { type: 'Al' }, { press: true }]);
  S.push(['проверка: короткое поле не очищено', JSON.stringify(D.dom6Vals(t, t.n)[IX.fld]), '"Al"']);
  t = tr(HEAD + 'function send(event) {\n  event.preventDefault();\n  console.log(nameInp.value.length);\n  console.log(nameInp.length);\n}\nform.addEventListener("submit", send);', [{ tap: true }, { type: 'Ali' }, { press: true }]);
  S.push(['length у текста из поля — число, у самого поля — undefined', logs(t).join(','), '3,undefined']);
  t = tr(HEAD + 'function send(event) {\n  event.preventDefault();\n  if (nameInp.value = "") {\n    msg.textContent = "x";\n  }\n}\nform.addEventListener("submit", send);', [{ tap: true }, { type: 'Ali' }, { press: true }]);
  S.push(['одно = в условии записывает пустую строку в поле', JSON.stringify(D.dom6Vals(t, t.n)[IX.fld]), '""']);
  const pass = [], fails = [];
  S.forEach(([name, got, want]) => (String(got) === String(want) ? pass.push(name) : fails.push({ name, why: 'ожидали: ' + want + '\n  вышло: ' + got })));
  return [{ theme: 'DOM, анкета, submit, перезагрузка и простая проверка (Уроки 30–31)', pass: pass.length, fails }];
}
if (import.meta.url === 'file://' + process.argv[1]) { const [g] = run(); console.log(g.theme + ': ' + g.pass + ' из ' + (g.pass + g.fails.length)); g.fails.forEach((f) => console.log(' · ' + f.name + '\n   ' + f.why)); process.exit(g.fails.length ? 1 : 0); }
