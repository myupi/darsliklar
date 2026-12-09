// Проверка причин ошибок полей Урока 41 без браузера: тот же движок, те же s3Check / s7Check, что в уроке.
//   node tools/js26/check-inputs.mjs            — прогон всех списков ввода (uz; ключ причины + текст)
//   node tools/js26/check-inputs.mjs ru|en      — другой язык
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { transformSync } = require('rolldown/experimental');
const LANG = process.argv[2] || 'uz';
const rd = (f) => readFileSync(new URL(f, import.meta.url), 'utf8');
const jsx = (n, s) => transformSync(n, s, { jsx: { runtime: 'classic' } }).code.replace(/^export default /m, '');
const stub = 'const React = { createElement: (t, p, ...c) => ({ t, p, c }), Fragment: "F", isValidElement: () => false, cloneElement: (x) => x };'
  + 'const useState = (v) => [v, () => {}], useEffect = () => {}, useRef = () => ({ current: null }), useMemo = (f) => f(), useLayoutEffect = () => {}, useCallback = (f) => f, useContext = () => ({});'
  + 'const LANGS = ["uz","ru","en"]; let PICK = "' + LANG + '"; const useLang = () => PICK; const usePick = () => (x) => (x && typeof x === "object" && !Array.isArray(x) && x.ru != null ? x[PICK] : x);'
  + 'const reduceMotion = () => true; const codeLine = () => null; const KzCode = () => null; const PaperBrowser = () => null; const SPOKEN = {}; const NOT_SPOKEN_IN = {};'
  + 'const joinL = (a, b) => a; const Icon = () => null; const sfx = () => {};';
const src = rd('j26.src.jsx');
const a = src.indexOf('const META'), b = src.indexOf('/*@FILE:j26.texts.part.jsx@*/');
const head = src.slice(a, b);
const eng = ['jsengine.jsx', 'dom.part.jsx', 'dom2.part.jsx', 'dom3.part.jsx', 'dom4.part.jsx', 'dom5.part.jsx', 'dom6.part.jsx', 'dom7.part.jsx', 'dom8.part.jsx', 'dom9.part.jsx', 'dom10.part.jsx'].map((f) => rd('../jsengine/' + f)).join('\n');
const core = rd('../jsscreens/jss-core.jsx');
const parts = ['j26.texts.part.jsx', 'j26.texts2.part.jsx', 'j26.helpers.jsx', 'j26.data.jsx', 'j26.data2.jsx', 'j26.data3.jsx'].map(rd);
parts[5] = parts[5].slice(0, parts[5].indexOf('const SCREENS = '));
const all = jsx('t.jsx', head + '\n' + parts[0] + '\n' + parts[1] + '\n' + eng + '\n' + core + '\n' + parts.slice(2).join('\n'));
const EX = 'C, UI, OUT, s3R, s3Check, s7Check, useLessonPages, mkPage, KINDS, jssOutL';
let T;
try { T = new Function('REQ', stub + all + '\nreturn {' + EX + ', JE_EXT, domPage};')(require); } catch (e) { console.log('LOAD ERROR', e.message); process.exit(1); } // eslint-disable-line no-new-func
import { styleDoc } from '../jsengine/test/dom4.mjs';
T.JE_EXT.styleDoc = styleDoc();
const { C, s3Check, s7Check, mkPage } = T;
const PM = {}; Object.keys(T.KINDS).forEach((k) => { PM[k] = mkPage(k, LANG); });
const pick = (x) => (x && typeof x === 'object' && x[LANG] != null ? x[LANG] : x);
const keyOf = (m, M) => { if (!m) return 'OK'; for (const k of Object.keys(M)) if (M[k] === m) return k; for (const k of Object.keys(C)) if (C[k] === m) return 'C.' + k; return '?'; };
const show = (tag, v, r, M) => console.log(tag.padEnd(5), JSON.stringify(v).padEnd(96), '→', (r.empty ? 'empty' : keyOf(r.m, M)).padEnd(14), r.m ? String(pick(r.m)).slice(0, 70) : (r.plus ? '(плюс)' : ''));
const IN = {
  0: ['', '2000', '2', '2s', '2 sekund', '20000', '3000', '1000', '"2000"', '2*1000', '2 * 1000', '2000ms', '2000.5', '0', '200', '2e3', '-1', 'ms', 'Salom', 'Икки', '1500', '5000', '(2000)', '2,000', '2 000', 'two thousand', '2000 )', 'openChest()', '100', '99', '10000', '"2"'],
  1: ['', 'openChest', 'openChest()', '"openChest"', 'openchest', 'OpenChest', 'openChes', 'showPrize', 'openChest;', '() => openChest()', 'function() { openChest(); }', '`openChest`', 'открыть', 'openChest, 2000', 'open Chest', "'openChest'", 'openChest.call', 'let x', '(openChest)', 'openChest ', '2000', 'setTimeout', 'null', 'undefined'],
  2: ['', 'setTimeout(showHint, 1500)', 'setTimeout(showHint, 1500);', 'settimeout(showHint, 1500)', 'SetTimeout(showHint, 1500)', 'setTimeout(1500, showHint)', 'setTimeout(showHint(), 1500)', 'setTimeout(showHint, 1.5)', 'setTimeout(showHint, 15000)', 'setTimeout(showHint)', 'setTimeout(showHint, 0)',
    'setTimeout("showHint", 1500)', 'setTimeout(showHint 1500)', 'setTimeout(showHint, 1500', 'setTimeout (showHint, 1500)', 'setTimeout(showHint,1500)', 'setTimeout(() => showHint(), 1500)', 'setTimeout(function() { showHint(); }, 1500)', 'setTimeout(showhint, 1500)', 'setInterval(showHint, 1500)',
    'setTimeout(showHint, 1000 + 500)', 'setTimeout(showHint, 3000)', 'showHint()', 'setTimeout(show, 1500)', 'setTimeout(showHint, "1500")', 'setTimeout(showHint, 1500); setTimeout(showHint, 1500)', 'setTimeout(showHint, 150)', 'setTimeout(1500)', 'setTimeout(showHint, 2000)', 'Ожидание', 'setTimeout(showHint, 1500))', 'setTimeOut(showHint, 1500)']
};
for (let r = 0; r < 3; r++) {
  const M = C.s3.rounds[r].msgs || {};
  IN[r].forEach((v) => { const res = s3Check(r, v.replace(/;\s*$/, '').trim(), PM, LANG); show('S3R' + r, v, res, Object.assign({}, M, { empty: C.s3.rounds[r].empty })); if (!res.m && res.note) console.log('      (плашка numToo)'); });
}
const I7 = [
  [['out.textContent = prize;', 'setTimeout(later, 2000);'], ['out.textContent = prize', 'setTimeout(later, 2000)'], ['out.textContent = "50 tanga!";', 'setTimeout(later, 2000);'], ['out.textContent = prize;', 'setTimeout(later, 20000);'], ['out.textContent = prize;', 'setTimeout(later(), 2000);'], ['out.textContent = prize;', 'setTimeout(2000, later);'],
    ['out.textContent = prize;', 'setTimeout(later, 2);'], ['out.textContent = prize;', 'setTimeout(later);'], ['out.textContent = prize;', 'settimeout(later, 2000);'], ['', 'setTimeout(later, 2000);'], ['out.textContent = prizes;', 'setTimeout(later, 2000);'], ['console.log(prize);', 'setTimeout(later, 2000);'],
    ['out.textContent = prize;', 'later();'], ['out.textContent = pri;', 'setTimeout(later, 2000);'], ['out.textContent = prize;', 'setTimeout(later, 3000);'], ['out.textContent = prize;', 'setTimeout(later, 2000); setTimeout(later, 2000);'], ['out.textContent = prize;', 'setInterval(later, 2000);'],
    ['out.textContent = prize;', 'setTimeout(later, 2000'], ['out.textContent = prize;', 'setTimeout("later", 2000);'], ['out.textContent = prize;', ''], ['out.textContent = prize;', 'setTimeout(later, 2 * 1000);'], ['out.textContent = prize;', 'setTimeout(() => later(), 2000);'], ['out.textContent = "Kalit!";', 'setTimeout(later, 2000);'], ['out.textContent = prize;', 'setTimeout(later, 0);']],
  [['light.classList.add("green");', 'setTimeout(later, 3000);'], ['light.style.backgroundColor = "green";', 'setTimeout(later, 3000);'], ['light.classList.add("red");', 'setTimeout(later, 3000);'], ['light.classList.add("green");', 'setTimeout(later, 2000);'], ['light.classList.add("green");', 'setTimeout(later, 3);'],
    ['light.classList.add("green");', 'setTimeout(later(), 3000);'], ['light.classlist.add("green");', 'setTimeout(later, 3000);'], ['light.classList.add("green")', 'settimeout(later, 3000)'], ['out.textContent = "green";', 'setTimeout(later, 3000);'], ['light.classList.remove("green");', 'setTimeout(later, 3000);']],
  [['out.textContent = `Sir: ${secret}`;', 'setTimeout(later, 1500);'], ['out.textContent = "Sir: " + secret;', 'setTimeout(later, 1500);'], ['out.textContent = "Sir: kalit";', 'setTimeout(later, 1500);'], ['out.textContent = secret;', 'setTimeout(later, 1500);'], ['out.textContent = `Sir: ${secret}`;', 'setTimeout(later, 15000);'],
    ['out.textContent = `Sir: ${secret}`;', 'setTimeout(later, 1.5);'], ['out.textContent = `Sir: ${secre}`;', 'setTimeout(later, 1500);'], ['out.textContent = `Sir: ${secret}`;', 'setTimeout(later, 2000);'], ['out.textContent = `Sir: ${secret}`', 'setTimeout(later,1500)']]
];
I7.forEach((list, ci) => {
  const M = C.s7.msgs;
  list.forEach(([a, b]) => { const res = s7Check(ci, a.replace(/;\s*$/, '').trim(), b.replace(/;\s*$/, '').trim(), PM, LANG); show('S7c' + ci, a + ' | ' + b, res, M); });
});
