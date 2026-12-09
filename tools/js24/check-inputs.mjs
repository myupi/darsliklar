// Проверка причин ошибок полей Урока 38 без браузера: тот же движок, те же s3Check / s7Check, что в уроке.
//   node tools/js23/check-inputs.mjs            — прогон всех списков ввода (uz; ключ причины + текст)
//   node tools/js23/check-inputs.mjs ru|en      — другой язык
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
const src = rd('j24.src.jsx');
const a = src.indexOf('const META'), b = src.indexOf('/*@FILE:j24.texts.part.jsx@*/');
const head = src.slice(a, b);
const eng = ['jsengine.jsx', 'dom.part.jsx', 'dom2.part.jsx', 'dom3.part.jsx', 'dom4.part.jsx', 'dom5.part.jsx', 'dom6.part.jsx', 'dom7.part.jsx', 'dom8.part.jsx', 'dom9.part.jsx', 'dom10.part.jsx'].map((f) => rd('../jsengine/' + f)).join('\n');
const core = rd('../jsscreens/jss-core.jsx');
const parts = ['j24.texts.part.jsx', 'j24.texts2.part.jsx', 'j24.helpers.jsx', 'j24.data.jsx', 'j24.data2.jsx', 'j24.data3.jsx'].map(rd);
parts[5] = parts[5].slice(0, parts[5].indexOf('const SCREENS = '));
const all = jsx('t.jsx', head + '\n' + parts[0] + '\n' + parts[1] + '\n' + eng + '\n' + core + '\n' + parts.slice(2).join('\n'));
const EX = 'C, UI, OUT, S3R, s3Check, s7Check, S7_CARDS, useLessonPages, mkPage, KINDS, jssOutL, S5_MISS';
let T;
try { T = new Function('REQ', stub + all + '\nreturn {' + EX + ', JE_EXT, domPage};')(require); } catch (e) { console.log('LOAD ERROR', e.message); process.exit(1); } // eslint-disable-line no-new-func
const { C, s3Check, s7Check, mkPage } = T;
const PM = {}; Object.keys(T.KINDS).forEach((k) => { PM[k] = mkPage(k, LANG); });
const pick = (x) => (x && typeof x === 'object' && x[LANG] != null ? x[LANG] : x);
const keyOf = (m, M) => { if (!m) return 'OK'; for (const k of Object.keys(M)) if (M[k] === m) return k; for (const k of Object.keys(C)) if (C[k] === m) return 'C.' + k; return '?'; };
const show = (tag, v, r, M) => console.log(tag.padEnd(5), JSON.stringify(v).padEnd(64), '→', (r.empty ? 'empty' : keyOf(r.m, M)).padEnd(14), r.m ? String(pick(r.m)).slice(0, 70) : (r.plus ? '(плюс)' : ''));
const IN = {
  0: ['', '6', '5', '7', '10', '60', '0', '1', '-6', '6.5', '6;', ' 6', '"6"', 'six', 'Math.random()', 'Math.floor(6)', 'Math.floor(Math.random() * 6)', '(6)', '3 + 3', '12 / 2', '06', 'Кубик', '6 6', '6)', '5.9999', '6.0', '100', '2'],
  1: ['', 'floor', 'Floor', 'FLOOR', 'round', 'ceil', 'trunc', 'random', 'abs', 'foo', 'floor()', 'floor ', ' floor', 'Math.floor', 'math.floor', 'Flor', 'flor', 'floor;', 'max', 'min', 'pow', 'sqrt', 'Round', 'пол'],
  2: ['', 'Math.floor(Math.random() * 100) + 1', 'Math.floor(Math.random() * 100)', 'Math.floor(Math.random() * 101)', 'Math.floor(Math.random() * 99) + 1', 'Math.floor(Math.random() * 99) + 2', 'Math.floor(Math.random() * 100) + 1;', 'math.floor(Math.random() * 100) + 1', 'Math.Floor(Math.random() * 100) + 1', 'Math.floor(Math.Random() * 100) + 1', 'Math.floor(Math.random * 100) + 1', 'Math.random() * 100', 'Math.round(Math.random() * 100)', 'Math.ceil(Math.random() * 100)', 'Math.floor(Math.random() * 100) + 1 ', 'Math.floor( Math.random() * 100 ) + 1', 'Math.floor(Math.random()*100)+1', '1 + Math.floor(Math.random() * 100)', 'Math.floor(Math.random() * 100 + 1)', 'Math.floor(Math.random() * 100) +', '100', 'Math.floor(Math.random() * 12) + 1', 'Math.floor(Math.random() * 6) + 1', 'Math.floor(Math.random() * 50) + 1', 'Math.floor(Math.random()) + 1', 'foo', 'Math.floor(Math.random() * 100) + 1)', '(Math.floor(Math.random() * 100) + 1)', 'Math.trunc(Math.random() * 100) + 1', 'Math.floor(Math.random() * 100) + 1 - 0', 'Math.floor(Math.random() * 100) + 0', 'Math.floor(Math.random() * 100) - 1', 'Math.random', 'Math.floor(Math.random() * "100") + 1', 'Кубик', 'Math.floor(Math.random() * 100) + 1 + 1']
};
const SIX = (e) => e;
const I7 = [['Math.floor(Math.random() * 6) + 1', 'Math.floor(Math.random() * 50) + 1', 'Math.floor(Math.random() * 10) + 1', 'Math.floor(Math.random() * 7) + 1', 'Math.floor(Math.random() * 6)', 'Math.floor(Math.random() * 5) + 1', 'Math.random() * 6', 'Math.floor(Math.random() * 6) + 1;', '3', 'Math.round(Math.random() * 6)', 'math.floor(Math.random() * 6) + 1', 'Math.Floor(Math.random() * 6) + 1', 'Math.floor(Math.random * 6) + 1', 'Math.floor(Math.random() * 6) + 1)', 'Кубик', 'Math.floor(Math.random() * 100) + 1', 'Math.floor(Math.random() * 6.5) + 1', 'Math.ceil(Math.random() * 6)', 'Math.floor(Math.random() * 6) + 2', 'Math.floor(Math.random() * 6 + 1)', ''],
  ['Math.floor(Math.random() * 50) + 1', 'Math.floor(Math.random() * 6) + 1', 'Math.floor(Math.random() * 10) + 1', 'Math.floor(Math.random() * 51) + 1', 'Math.floor(Math.random() * 49) + 1', 'Math.floor(Math.random() * 50)', 'Math.ceil(Math.random() * 50)'],
  ['Math.floor(Math.random() * 10) + 1', 'Math.floor(Math.random() * 6) + 1', 'Math.floor(Math.random() * 100) + 1', 'Math.floor(Math.random() * 10)', 'Math.floor(Math.random() * 11) + 1']];
for (let r = 0; r < 3; r++) {
  const M = C.s3.rounds[r].msgs || {};
  IN[r].forEach((v) => { const res = s3Check(r, v.replace(/;\s*$/, '').trim(), PM); show('S3R' + r, v, res, Object.assign({}, M, { empty: C.s3.rounds[r].empty })); });
}
I7.forEach((list, ci) => {
  const M = C.s7.msgs;
  list.forEach((v) => { const res = s7Check(ci, v.replace(/;\s*$/, '').trim(), PM); show('S7c' + ci, v, res, M); });
});
