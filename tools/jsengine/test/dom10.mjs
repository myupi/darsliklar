// Тесты слоя DOM, часть 10 (dom10.part.jsx; Урок 33 «Удаляем элементы: remove»). Ожидаемое — Chrome на компьютере.
// Подключён в run.mjs; отдельно: node tools/jsengine/test/dom10.mjs
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { styleDoc } from './dom4.mjs';
const require = createRequire(import.meta.url);
const { transformSync } = require('rolldown/experimental');
const EXPORTS = ['domPage', 'domTrace10', 'dom9At', 'dom9On', 'dom9Final', 'dom9Info', 'domCalc10', 'dom10Rem', 'dom10Gone', 'dom8Series', 'dom4PageHtml', 'dom9Page', 'JE_EXT', 'memVal'];
const stub = 'const React = { createElement: (t, p, ...c) => ({ t, p, c }), Fragment: "F" };'
  + 'const useState = (v) => [v, () => {}], useEffect = () => {}, useRef = () => ({ current: null }), useMemo = (f) => f(), useLayoutEffect = () => {};'
  + 'const usePick = () => (x) => (x && x.ru) || x; const L3 = (uz, ru, en) => ({ uz, ru, en });'
  + 'const UI = {}; const codeLine = () => null; const reduceMotion = () => true; const fillL = (x) => x;'
  + 'const KzCode = () => null; const PaperBrowser = () => null;';
export function loadDom10() {
  const rd = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  const src = ['jsengine.jsx', 'dom.part.jsx', 'dom2.part.jsx', 'dom3.part.jsx', 'dom4.part.jsx', 'dom5.part.jsx', 'dom6.part.jsx', 'dom7.part.jsx', 'dom8.part.jsx', 'dom9.part.jsx', 'dom10.part.jsx'].map(rd).join('\n');
  const code = transformSync('engine.jsx', src, { jsx: { runtime: 'classic' } }).code;
  // eslint-disable-next-line no-new-func
  const E = new Function(stub + code + '\nreturn {' + EXPORTS.join(',') + '};')();
  E.JE_EXT.styleDoc = styleDoc();
  return E;
}
export const PAGE10 = ['<h1>Ishtirokchilar</h1>', '<ul id="players">', '<li id="madina">Madina</li>', '<li id="vali" class="active">Vali</li>', '<li id="sardor">Sardor</li>', '</ul>', '<button id="out">Oxirgisini chiqarish</button>'];
const H = 'let list = document.querySelector("#players");\nlet vali = document.querySelector("#vali");\n';
export function run() {
  const D = loadDom10();
  const S = [];
  const pg = D.domPage(PAGE10);
  const LIST = pg.nodes.find((n) => n.id === 'players').ix;
  const BTN = pg.nodes.find((n) => n.id === 'out').ix;
  const VALI = pg.nodes.find((n) => n.id === 'vali').ix;
  const tr = (code, opts) => D.domTrace10(code.split('\n'), pg, 'script.js', opts);
  const logs = (t) => t.items.map((x) => (x.type === 'err' ? 'ERR ' + x.text : x.text));
  const items = (t) => { const F = D.dom9Final(t); return F.on(LIST) ? F.kids(LIST).map((n) => F.text(n.ix)).join('|') : '—'; };
  const err = (code) => logs(tr(code)).join('|');
  // vali.remove(): уходит один
  let t = tr(H + 'vali.remove();');
  S.push(['vali.remove() — уходит один', items(t), 'Madina|Sardor']);
  S.push(['vali.remove() — ошибки нет', logs(t).length, 0]);
  S.push(['vali.remove() — Vali вне страницы', D.dom9Final(t).on(VALI), false]);
  S.push(['страница после прогона — как index.html', pg.nodes[LIST].kids.length, 3]);
  // list.remove(vali): аргумент не смотрится, уходит список
  t = tr(H + 'list.remove(vali);');
  S.push(['list.remove(vali) — уходит весь список', items(t), '—']);
  S.push(['list.remove(vali) — Vali остался в списке (вне страницы)', D.dom9Final(t).on(VALI), false]);
  S.push(['list.remove(vali) — ошибки нет', logs(t).length, 0]);
  // дважды
  t = tr(H + 'vali.remove();\nvali.remove();');
  S.push(['remove дважды — второй ничего не делает', items(t) + ' ' + JSON.stringify(D.dom10Rem(t, t.steps.length).map((e) => e.noop)), 'Madina|Sardor [true]']);
  // убранный жив
  t = tr(H + 'vali.remove();\nconsole.log(vali.textContent);\nconsole.log(vali.id);\nconsole.log(vali.classList.contains("active"));');
  S.push(['после remove читаются textContent, id, classList', logs(t).join(','), 'Vali,vali,true']);
  t = tr(H + 'vali.remove();\nlist.append(vali);');
  S.push(['remove, потом append — Vali в конец', items(t), 'Madina|Sardor|Vali']);
  S.push(['remove, потом append — Vali на странице', D.dom9Final(t).on(VALI), true]);
  // classList.remove и hidden
  t = tr(H + 'vali.classList.remove("active");');
  S.push(['classList.remove — пункт на месте', items(t), 'Madina|Vali|Sardor']);
  t = tr(H + 'vali.classList.add("hidden");');
  S.push(['hidden — пункт на месте (Elements)', items(t), 'Madina|Vali|Sardor']);
  // NodeList статичен, у него нет remove
  t = tr(H + 'let items = document.querySelectorAll("li");\nvali.remove();\nconsole.log(items.length);');
  S.push(['NodeList статичен: length прежний', logs(t).join(','), '3']);
  S.push(['items.remove()', err(H + 'let items = document.querySelectorAll("li");\nitems.remove();'), 'ERR Uncaught TypeError: items.remove is not a function']);
  S.push(['document.remove()', err('document.remove();'), 'ERR Uncaught TypeError: document.remove is not a function']);
  S.push(['remove(vali) без точки', err(H + 'remove(vali);'), 'ERR Uncaught ReferenceError: remove is not defined']);
  S.push(['vali.Remove()', err(H + 'vali.Remove();'), 'ERR Uncaught TypeError: vali.Remove is not a function']);
  S.push(['null.remove()', err('let x = document.querySelector("sardor");\nx.remove();'), "ERR Uncaught TypeError: Cannot read properties of null (reading 'remove')"]);
  S.push(['items[length].remove()', err(H + 'let items = document.querySelectorAll("li");\nitems[items.length].remove();'), "ERR Uncaught TypeError: Cannot read properties of undefined (reading 'remove')"]);
  S.push(['items[-1].remove()', err(H + 'let items = document.querySelectorAll("li");\nitems[-1].remove();'), "ERR Uncaught TypeError: Cannot read properties of undefined (reading 'remove')"]);
  S.push(['items[length - 1] без items. — глобальное length', err(H + 'let items = document.querySelectorAll("li");\nitems[length - 1].remove();'), "ERR Uncaught TypeError: Cannot read properties of undefined (reading 'remove')"]);
  S.push(['vali.remove без скобок — тихо', items(tr(H + 'vali.remove;')) + ' ' + logs(tr(H + 'vali.remove;')).length, 'Madina|Vali|Sardor 0']);
  // removeChild
  S.push(['list.removeChild(vali)', items(tr(H + 'list.removeChild(vali);')), 'Madina|Sardor']);
  S.push(['removeChild у не-родителя', err(H + 'let chat = document.querySelector("h1");\nchat.removeChild(vali);'), "ERR Uncaught NotFoundError: Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node."]);
  S.push(['vali.removeChild()', err(H + 'vali.removeChild();'), "ERR Uncaught TypeError: Failed to execute 'removeChild' on 'Node': 1 argument required, but only 0 present."]);
  S.push(['vali.removeAttribute()', err(H + 'vali.removeAttribute();'), "ERR Uncaught TypeError: Failed to execute 'removeAttribute' on 'Element': 1 argument required, but only 0 present."]);
  S.push(['vali.removeEventListener()', err(H + 'vali.removeEventListener();'), "ERR Uncaught TypeError: Failed to execute 'removeEventListener' on 'EventTarget': 2 arguments required, but only 0 present."]);
  S.push(['vali.replaceWith() — убирает', items(tr(H + 'vali.replaceWith();')), 'Madina|Sardor']);
  S.push(['list.innerHTML = "" — дети ушли', items(tr(H + 'list.innerHTML = "";')), '']);
  // очистка циклом: по одному и «только первый»
  const CL = (idx) => H + 'let items = document.querySelectorAll("li");\nfor (let i = 0; i < items.length; i++) {\n  items[' + idx + '].remove();\n}';
  S.push(['очистка items[i] — все ушли', items(tr(CL('i'))), '']);
  S.push(['очистка items[0] — первый ушёл, остальные на месте', items(tr(CL('0'))), 'Vali|Sardor']);
  // нажатия: items внутри функции — уходят по одному; вне — второе нажатие молчит
  const FN = (inside) => 'let btn = document.querySelector("#out");\n' + (inside ? '' : 'let items = document.querySelectorAll("li");\n') + 'function out() {\n' + (inside ? '  let items = document.querySelectorAll("li");\n' : '') + '  items[items.length - 1].remove();\n}\nbtn.addEventListener("click", out);';
  const clk = (code, n) => tr(code, { clicks: Array.from({ length: n }, () => ({ ix: BTN })) });
  S.push(['три нажатия, items внутри — по одному', items(clk(FN(true), 3)), '']);
  S.push(['два нажатия, items внутри — Madina', items(clk(FN(true), 2)), 'Madina']);
  S.push(['два нажатия, items снаружи — второе молчит', items(clk(FN(false), 2)), 'Madina|Vali']);
  // пять игроков, три нажатия
  const pg5 = D.domPage(['<ul id="players">', '<li>A</li>', '<li>B</li>', '<li>C</li>', '<li>D</li>', '<li>E</li>', '</ul>', '<button id="out">x</button>']);
  const B5 = pg5.nodes.find((n) => n.id === 'out').ix, L5 = pg5.nodes.find((n) => n.id === 'players').ix;
  const t5 = D.domTrace10(FN(true).split('\n'), pg5, 'script.js', { clicks: [1, 2, 3].map(() => ({ ix: B5 })) });
  { const F = D.dom9Final(t5); S.push(['скрытая страница: три нажатия — A|B', F.kids(L5).map((n) => F.text(n.ix)).join('|'), 'A|B']); }
  // last внутри функции — null в списке
  const PG = 'let list = document.querySelector("#players");\nlet btn = document.querySelector("#out");\n';
  t = clk(PG + 'let last = null;\nfunction done() {\n  let last = document.querySelector("#vali");\n  last.remove();\n}\nfunction undo() {\n  list.append(last);\n}\nbtn.addEventListener("click", done);\nbtn.addEventListener("click", undo);', 1);
  S.push(['let last внутри done: Vali ушёл, а undo вернёт null', items(t), 'Madina|Sardor|null']);
  t = tr(H + 'list.append(null);');
  S.push(['append(null) — текст null', items(t), 'Madina|Vali|Sardor|null']);
  // события и вид
  t = tr(H + 'vali.remove();');
  const ev = D.dom10Rem(t, t.steps.length);
  S.push(['событие remove: родитель, позиция', JSON.stringify(ev.map((e) => [e.par === LIST, e.pos, e.noop])), '[[true,1,false]]']);
  { const A = { k: t.steps.length, S9: D.dom9At(t, t.steps.length), pg9: D.dom9Page(t, t.steps.length), scanning: false };
    const g = D.dom10Gone(t, A);
    S.push(['dom10Gone: убранный на старом месте', g.gone.length + ' ' + g.pg.body.kids.find((n) => n.tag === 'ul').kids.map((n) => (n.gone ? '~' : '') + n.text).join('|'), '1 Madina|~Vali|Sardor']); }
  // Hisob
  const pk = (x) => (x === 'R' ? 'removed' : 'x');
  S.push(['новый запуск возвращает страницу', items(tr(H)) === 'Madina|Vali|Sardor', true]);
  // «Память»: коробка убранного — вне страницы
  t = tr(H + 'vali.remove();');
  { const k = t.steps.length; const info = D.dom9Info(t, D.dom9At(t, k), t.steps[k - 1].mem); S.push(['«Память»: vali вне страницы, list на странице', info[VALI].off + ' ' + info[LIST].off, 'true false']); }
  void pk;
  // Урок 43: нажатие на созданный кодом элемент (клетки поля) доходит до слушателя (dom5N: ix 20001+ из tr.created9)
  { const pgB = D.domPage(['<div id="board"></div>']);
    const code = 'const board = document.querySelector("#board");\nfor (let i = 0; i < 3; i++) {\n  const c = document.createElement("div");\n  c.addEventListener("click", () => console.log("klik " + i));\n  board.append(c);\n}';
    const t0 = D.domTrace10(code.split('\n'), pgB, 'script.js', {});
    const ixs = Object.keys(t0.created9 || {}).map(Number).sort((a, b) => a - b);
    const t2 = D.domTrace10(code.split('\n'), pgB, 'script.js', { clicks: [{ ix: ixs[1], dt: 100 }, { ix: ixs[2], dt: 100 }] });
    S.push(['созданные узлы: три номера 20001+', ixs.length + ' ' + (ixs[0] >= 20001), '3 true']);
    S.push(['нажатие на созданный элемент доходит до слушателя', logs(t2).join(','), 'klik 1,klik 2']); }
  const pass = [], fails = [];
  S.forEach(([name, got, want]) => (String(got) === String(want) ? pass.push(name) : fails.push({ name, why: 'ожидали: ' + want + '\n  вышло: ' + got })));
  return [{ theme: 'DOM, remove и убирание элементов (Урок 33)', pass: pass.length, fails }];
}
if (import.meta.url === 'file://' + process.argv[1]) { const [g] = run(); console.log(g.theme + ': ' + g.pass + ' из ' + (g.pass + g.fails.length)); g.fails.forEach((f) => console.log(' · ' + f.name + '\n   ' + f.why)); process.exit(g.fails.length ? 1 : 0); }
