// Тесты слоя DOM, часть 7 (dom7.part.jsx; Урок 29 «Выбор: change»). Ожидаемое — Chrome на компьютере (порядок событий, значения).
// Подключён в run.mjs; отдельно: node tools/jsengine/test/dom7.mjs
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { styleDoc } from './dom4.mjs';
const require = createRequire(import.meta.url);
const { transformSync } = require('rolldown/experimental');
const EXPORTS = ['domPage', 'domTrace7', 'dom7Series', 'dom7At', 'dom7Rows', 'dom7Snaps', 'dom7Page', 'dom7Label', 'dom7Bg', 'dom6Vals', 'JE_EXT', 'memVal'];
const stub = 'const React = { createElement: (t, p, ...c) => ({ t, p, c }), Fragment: "F" };'
  + 'const useState = (v) => [v, () => {}], useEffect = () => {}, useRef = () => ({ current: null }), useMemo = (f) => f(), useLayoutEffect = () => {};'
  + 'const usePick = () => (x) => (x && x.ru) || x; const L3 = (uz, ru, en) => ({ uz, ru, en });'
  + 'const UI = {}; const codeLine = () => null; const reduceMotion = () => true; const fillL = (x) => x;'
  + 'const KzCode = () => null; const PaperBrowser = () => null;';
export function loadDom7() {
  const rd = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  const src = ['jsengine.jsx', 'dom.part.jsx', 'dom2.part.jsx', 'dom3.part.jsx', 'dom4.part.jsx', 'dom5.part.jsx', 'dom6.part.jsx', 'dom7.part.jsx'].map(rd).join('\n');
  const code = transformSync('engine.jsx', src, { jsx: { runtime: 'classic' } }).code;
  // eslint-disable-next-line no-new-func
  const E = new Function(stub + code + '\nreturn {' + EXPORTS.join(',') + '};')();
  E.JE_EXT.styleDoc = styleDoc();
  return E;
}
export const PAGE7 = ['<h1 id="title">Kodi Run</h1>', '<label>Qiyinlik <select id="level">', '<option value="easy">Oson</option>', '<option value="hard">Qiyin</option>', '<option>Juda qiyin</option>', '</select></label>',
  '<label><input type="checkbox" id="sound"> Ovoz</label>', '<input id="name" placeholder="Ismingiz">', '<p id="info">Qiyinlik: —</p>', '<button id="go">Boshlash</button>'];
// узлы: 0 html, 1 head, 2 title, 3 body, 4 h1, 5 label, 6 select, 7 o easy, 8 o hard, 9 o juda, 10 label, 11 checkbox, 12 input, 13 p, 14 button
const SEL = 6, O_EASY = 7, O_HARD = 8, O_JUDA = 9, BOX = 11, FLD = 12, INFO = 13, GO = 14;
const HEAD = 'let level = document.querySelector("#level");\nlet sound = document.querySelector("#sound");\nlet nameInp = document.querySelector("#name");\nlet info = document.querySelector("#info");\n';
const ALL = ['pointerdown', 'mousedown', 'focus', 'focusin', 'input', 'change', 'pointerup', 'mouseup', 'click', 'keydown', 'keypress', 'keyup', 'blur', 'focusout'];
export function run() {
  const D = loadDom7();
  const S = [];
  const IX = { sel: SEL, box: BOX, fld: FLD };
  const tr = (code, series, html) => D.domTrace7(code.split('\n'), D.domPage(html || PAGE7), 'script.js', { clicks: D.dom7Series(IX, series) });
  const logs = (t) => t.items.map((x) => (x.type === 'err' ? 'ERR ' + x.text : x.text));
  const spy = (el, evs) => 'function f(e) {\n  console.log(e.type);\n}\n' + (evs || ALL).map((x) => el + '.addEventListener("' + x + '", f);').join('\n');
  const txt = (t, ix) => D.dom7Snaps(t, [ix]).map((r) => r.texts[ix]);
  let t = tr(HEAD + 'console.log(level.value, level.selectedIndex, level.length, level.type);', []);
  S.push(['select: value, selectedIndex, length, type', logs(t).join(''), 'easy 0 3 select-one']);
  t = tr(HEAD + 'level.value = "hard";\nconsole.log(level.value, level.selectedIndex);\nlevel.value = "nope";\nconsole.log(level.value === "", level.selectedIndex);\nlevel.selectedIndex = 2;\nconsole.log(level.value);', []);
  S.push(['запись value / selectedIndex без событий', logs(t).join('|'), 'hard 1|true -1|Juda qiyin']);
  t = tr(HEAD + 'console.log(level.options.length, level.options[1].value, level.options[2].value, level.options[2].text);\nconsole.log(level.options[0].selected, level.options[1].selected, level.options[1].index, level.options[0].defaultSelected);', []);
  S.push(['option: value, text, selected, index', logs(t).join('|'), '3 hard Juda qiyin Juda qiyin|true false 1 false']);
  t = tr(HEAD + 'console.log(level.text, level.checked, level.Value, level.id, "" + level.options, "" + level.selectedOptions, "" + level.labels);', []);
  S.push(['text / checked / Value — undefined, коллекции', logs(t).join(''), 'undefined undefined undefined level [object HTMLOptionsCollection] [object HTMLCollection] [object NodeList]']);
  t = tr(HEAD + 'console.log(level.textContent);\nconsole.log(level.innerText);', []);
  S.push(['textContent и innerText списка — тексты всех вариантов', logs(t).join('|'), 'Oson Qiyin Juda qiyin|Oson Qiyin Juda qiyin']);
  t = tr(HEAD + 'console.log(sound.checked, sound.value, sound.type, sound.defaultChecked, sound.indeterminate);\nsound.checked = 1;\nconsole.log(sound.checked);\nsound.checked = "";\nconsole.log(sound.checked);', []);
  S.push(['флажок: checked, value «on», приведение к boolean', logs(t).join('|'), 'false on checkbox false false|true|false']);
  t = tr(HEAD + 'console.log(sound.checked);', [], PAGE7.map((x) => x.replace('id="sound"', 'id="sound" checked')));
  S.push(['атрибут checked — true при запуске', logs(t).join(''), 'true']);
  t = tr(HEAD + spy('level'), [{ pick: 'hard' }]);
  S.push(['pick другого варианта: порядок событий', logs(t).join(','), 'pointerdown,mousedown,focus,focusin,input,change,mouseup,click']);
  t = tr(HEAD + spy('level'), [{ pick: 'easy' }]);
  S.push(['pick того же варианта: без input и change', logs(t).join(','), 'pointerdown,mousedown,focus,focusin,mouseup,click']);
  t = tr(HEAD + spy('level'), [{ pick: 'hard' }, { pick: 'hard' }]);
  S.push(['второй pick того же — один focus, нет input и change', logs(t).join(','), 'pointerdown,mousedown,focus,focusin,input,change,mouseup,click,pointerdown,mousedown,mouseup,click']);
  t = tr(HEAD + 'function f() {\n  info.textContent = "Tanlandi: " + level.value;\n}\nlevel.addEventListener("change", f);', [{ pick: 'hard' }, { pick: 'easy' }, { pick: 'Juda qiyin' }]);
  S.push(['change у списка: тексты после выбора', txt(t, INFO).join('|'), 'Tanlandi: hard|Tanlandi: easy|Tanlandi: Juda qiyin']);
  t = tr(HEAD + 'level.addEventListener("click", function () {\n  console.log("click", level.value);\n});', [{ pick: 'hard' }, { pick: 'hard' }]);
  S.push(['click у списка: приходит и без смены, value уже новый', logs(t).join('|'), 'click hard|click hard']);
  t = tr(HEAD + spy('document', ['change', 'input', 'focus', 'click']), [{ pick: 'hard' }]);
  S.push(['change и input всплывают до document, focus — нет', logs(t).join(','), 'input,change,click']);
  t = tr(HEAD + spy('level', ['change']), [{ pick: 'nope' }]);
  S.push(['pick без такого варианта — miss7, событий нет', JSON.stringify([t.miss7.map((m) => m.v), logs(t).length]), '[["nope"],0]']);
  t = tr(HEAD + 'function f(e) {\n  console.log(e.type, sound.checked);\n}\n' + ALL.map((x) => 'sound.addEventListener("' + x + '", f);').join('\n'), [{ tick: true }]);
  S.push(['tick: порядок событий и checked в каждом', logs(t).join('|'), 'pointerdown false|mousedown false|focus false|focusin false|pointerup false|mouseup false|click true|input true|change true']);
  t = tr(HEAD + 'function f() {\n  info.textContent = "Ovoz: " + sound.checked;\n}\nsound.addEventListener("change", f);', [{ tick: true }, { tick: true }, { tick: true }]);
  S.push(['change у флажка: три нажатия', txt(t, INFO).join('|'), 'Ovoz: true|Ovoz: false|Ovoz: true']);
  S.push(['tick: подпись действия — состояние после нажатия', JSON.stringify(D.dom7Snaps(t, []).map((r) => [r.kind, r.tog, r.state.v])), '[["tick",true,true],["tick",false,false],["tick",true,true]]']);
  t = tr(HEAD + 'sound.addEventListener("change", function () {\n  if (sound.checked = true) {\n    console.log("x");\n  }\n});', [{ tick: true }, { tick: true }]);
  S.push(['if (checked = true) — checked всегда true, а нажали «снять»', JSON.stringify(D.dom7Snaps(t, []).map((r) => [r.tog, r.state.v])), '[[true,true],[false,true]]']);
  t = tr(HEAD + 'sound.addEventListener("change", function () {\n  sound.checked();\n});', [{ tick: true }]);
  S.push(['checked() — TypeError на событии, запуск чистый', JSON.stringify([logs(t), t.clicks5[0].n === 0]), '[["ERR Uncaught TypeError: sound.checked is not a function"],true]']);
  t = tr(HEAD + spy('nameInp', ['keydown', 'keypress', 'change', 'keyup']), [{ type: 'Ali' }, { enter: true }]);
  S.push(['enter после ввода: change на keypress, до keyup', logs(t).slice(-4).join(','), 'keydown,keypress,change,keyup']);
  S.push(['enter: change только на Enter, не на буквах', logs(t).filter((x) => x === 'change').length, 1]);
  t = tr(HEAD + spy('nameInp', ['change']), [{ enter: true }, { type: 'A' }, { enter: true }, { enter: true }]);
  S.push(['enter без изменения — change нет; второй enter — нет', logs(t).length, 1]);
  t = tr(HEAD + spy('nameInp', ['change', 'blur', 'focusout']) + '\nlet go = document.querySelector("#go");\ngo.addEventListener("click", f);\ngo.addEventListener("mousedown", f);\ngo.addEventListener("mouseup", f);', [{ type: 'Ali' }, { leave: GO }]);
  S.push(['leave: change → blur → focusout раньше mouseup и click', logs(t).join(','), 'mousedown,change,blur,focusout,mouseup,click']);
  t = tr(HEAD + spy('nameInp', ['change']), [{ type: 'Ali' }, { leave: GO }, { type: 'B' }, { leave: true }]);
  S.push(['leave: change и после повторного ввода', logs(t).length, 2]);
  t = tr(HEAD + spy('nameInp', ['change']), [{ leave: GO }]);
  S.push(['leave без ввода — change нет', logs(t).length, 0]);
  t = tr(HEAD + spy('nameInp', ['change']), [{ type: 'Ali' }, { pick: 'hard' }]);
  S.push(['фокус ушёл на список без leave — change не придумывается', logs(t).length, 0]);
  t = tr(HEAD + 'function f() {\n  info.textContent = "S: " + nameInp.value;\n}\nnameInp.addEventListener("change", f);', [{ type: 'Ali' }]);
  S.push(['change в поле: на буквах не приходит', txt(t, INFO).slice(-1).join(''), 'Qiyinlik: —']);
  t = tr(HEAD + 'function f(e) {\n  console.log(e.key);\n}\nnameInp.addEventListener("keydown", f);', [{ type: 'Ali' }, { enter: true }]);
  S.push(['keydown Enter — e.key Enter, четыре вызова', logs(t).join(','), 'A,l,i,Enter']);
  t = tr(HEAD + spy('level', ['change']) + '\nlevel.value = "hard";', [{ pick: 'hard' }]);
  S.push(['запись value до серии — выбор тот же, change нет', logs(t).length, 0]);
  t = tr(HEAD + 'level.addEventListener("change", function () {\n  console.log(level.value, level.options[level.selectedIndex].text);\n});', [{ pick: 'hard' }, { pick: 'Juda qiyin' }]);
  S.push(['вариант без value — value равен тексту', logs(t).join('|'), 'hard Qiyin|Juda qiyin Juda qiyin']);
  t = tr(HEAD + 'info.textContent = "A " + level.value;\nlevel.addEventListener("change", function () {\n  level.value = "easy";\n});', [{ pick: 'hard' }]);
  S.push(['запись value из обработчика возвращает выбор', JSON.stringify(D.dom7Snaps(t, []).map((r) => r.state.v)), '["easy"]']);
  t = tr(HEAD + 'level.addEventListener("change", function () {\n  info.style.backgroundColor = level.value;\n});', [{ pick: 'gold' }, { pick: 'hard' }], PAGE7.map((x) => x.replace('value="hard"', 'value="gold"')));
  S.push(['фон из value — dom7Bg (непринятое значение — без фона)', D.dom7Snaps(t, [INFO]).map((r) => r.bg[INFO] || '-').join('|'), 'gold|gold']);
  t = tr(HEAD + 'sound.addEventListener("change", function () {\n  info.classList.toggle("hidden", !sound.checked);\n});', [{ tick: true }, { tick: true }]);
  S.push(['показ по галочке: hidden', D.dom7Snaps(t, [INFO]).map((r) => (r.hid[INFO] ? 'h' : 'v')).join(''), 'vh']);
  // строки журнала и ярлыки
  t = tr(HEAD + 'level.addEventListener("change", function show() {});\nsound.addEventListener("change", function onBox() {});', [{ pick: 'hard' }, { tick: true }]);
  const rows = D.dom7Rows(t, t.steps.length);
  S.push(['журнал: типы по порядку', rows.map((r) => r.type).join(','), 'input,change,click,click,input,change']);
  S.push(['журнал: ярлык списка — текст label без вариантов', rows[0].label, 'Qiyinlik']);
  S.push(['журнал: ярлык флажка — текст label', rows[3].label, 'Ovoz']);
  S.push(['журнал: у change значение и слушатель', JSON.stringify([rows[1].fns, rows[1].v7, rows[5].fns, rows[5].v7]), '[["show"],{"k":"sel","v":"hard"},["onBox"],{"k":"chk","v":true}]']);
  S.push(['ярлык: placeholder у поля', D.dom7Label(D.domPage(PAGE7), D.domPage(PAGE7).nodes[FLD]), 'Ismingiz']);
  const pg = D.domPage(PAGE7);
  S.push(['ярлык: текст кнопки', D.dom7Label(pg, pg.nodes[GO]), 'Boshlash']);
  S.push(['ярлык: #id у абзаца с текстом', D.dom7Label(pg, pg.nodes[INFO]), 'Qiyinlik: —']);
  // страница с выбором
  const P2 = D.dom7Page(pg, { sel: { [SEL]: O_HARD }, chk: { [BOX]: true } });
  const has = (n, a) => n.attrs.some((x) => x[0] === a);
  const walk = (n, f) => { f(n); n.kids.forEach((k) => walk(k, f)); };
  const mark = {};
  walk(P2.body, (n) => { mark[n.ix] = has(n, 'selected') || has(n, 'checked'); });
  S.push(['dom7Page: selected у выбранного, checked у флажка', JSON.stringify([mark[O_EASY], mark[O_HARD], mark[O_JUDA], mark[BOX]]), '[false,true,false,true]']);
  let pass = 0;
  const fails = [];
  S.forEach(([name, a, b]) => { if (a === b) pass += 1; else fails.push({ name, why: 'ждали ' + b + '\nвышло ' + a }); });
  return [{ theme: 'DOM, список выбора, флажок и событие change (Урок 29)', pass, fails }];
}
if (process.argv[1] && process.argv[1].endsWith('dom7.mjs')) {
  const [g] = run();
  console.log((g.fails.length ? '✗ ' : '✓ ') + g.theme + ': ' + g.pass + ' из ' + (g.pass + g.fails.length));
  g.fails.forEach((f) => console.log('   · ' + f.name + '\n     ' + f.why.replace(/\n/g, '\n     ')));
}
