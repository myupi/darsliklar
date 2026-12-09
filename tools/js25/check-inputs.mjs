// Проверка причин ошибок полей Урока 40 без браузера: тот же движок, те же s3Check / s7Check, что в уроке.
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
const src = rd('j25.src.jsx');
const a = src.indexOf('const META'), b = src.indexOf('/*@FILE:j25.texts.part.jsx@*/');
const head = src.slice(a, b);
const eng = ['jsengine.jsx', 'dom.part.jsx', 'dom2.part.jsx', 'dom3.part.jsx', 'dom4.part.jsx', 'dom5.part.jsx', 'dom6.part.jsx', 'dom7.part.jsx', 'dom8.part.jsx', 'dom9.part.jsx', 'dom10.part.jsx'].map((f) => rd('../jsengine/' + f)).join('\n');
const core = rd('../jsscreens/jss-core.jsx');
const parts = ['j25.texts.part.jsx', 'j25.texts2.part.jsx', 'j25.helpers.jsx', 'j25.data.jsx', 'j25.data2.jsx', 'j25.data3.jsx'].map(rd);
parts[5] = parts[5].slice(0, parts[5].indexOf('const SCREENS = '));
const all = jsx('t.jsx', head + '\n' + parts[0] + '\n' + parts[1] + '\n' + eng + '\n' + core + '\n' + parts.slice(2).join('\n'));
const EX = 'C, UI, OUT, s3R, s3Check, s7Check, useLessonPages, mkPage, KINDS, jssOutL, S5_MISS';
let T;
try { T = new Function('REQ', stub + all + '\nreturn {' + EX + ', JE_EXT, domPage};')(require); } catch (e) { console.log('LOAD ERROR', e.message); process.exit(1); } // eslint-disable-line no-new-func
const { C, s3Check, s7Check, mkPage } = T;
const PM = {}; Object.keys(T.KINDS).forEach((k) => { PM[k] = mkPage(k, LANG); });
const pick = (x) => (x && typeof x === 'object' && x[LANG] != null ? x[LANG] : x);
const keyOf = (m, M) => { if (!m) return 'OK'; for (const k of Object.keys(M)) if (M[k] === m) return k; for (const k of Object.keys(C)) if (C[k] === m) return 'C.' + k; return '?'; };
const show = (tag, v, r, M) => console.log(tag.padEnd(5), JSON.stringify(v).padEnd(64), '→', (r.empty ? 'empty' : keyOf(r.m, M)).padEnd(14), r.m ? String(pick(r.m)).slice(0, 70) : (r.plus ? '(плюс)' : ''));
const H = (a, extra) => (extra || []).concat([
  a + '[Math.floor(Math.random() * ' + a + '.length)]', a + '[Math.floor(Math.random() * 3)]', a + '[Math.floor(Math.random() * ' + a + '.length) + 1]', a + '[Math.random() * ' + a + '.length]', 'Math.floor(Math.random() * ' + a + '.length)',
  a + '[Math.floor(Math.random * ' + a + '.length)]', a + '[Math.Floor(Math.random() * ' + a + '.length)]', 'math.floor(Math.random() * ' + a + '.length)', a + '[math.floor(Math.random() * ' + a + '.length)]', a + '[Math.floor(Math.random() * ' + a + '.length - 1)]',
  a + '[0]', a, 'items[Math.floor(Math.random() * items.length)]', a + '[Math.floor(Math.random() * ' + a + '.length())]', a + '[Math.round(Math.random() * ' + a + '.length)]', a + '[Math.ceil(Math.random() * ' + a + '.length)]', a + '[Math.floor(Math.random() * ' + a + '.length);',
  a + '[Math.floor(Math.random() * 4)]', a + '[Math.floor(Math.random() * 2)]', a + '[ Math.floor( Math.random() * ' + a + '.length ) ]', a + '[Math.floor(Math.random() * (' + a + '.length))]', '"' + a + '[0]"', "'x'", a + '[Math.floor(Math.random() * 100)]', a + '[Math.floor(Math.random() * ' + a + '.lenght)]', a + '[Math.floor(Math.random() * ' + a + '.Length)]', 'Герой[0]', a + '[Math.floor(Math.random() * ' + a + '.length)];', a + '[Math.floor(Math.random()) * ' + a + '.length]', a + '[Math.floor(Math.random() * 6)]', 'Math.floor(Math.random()) + ' + a]);
const IN = {
  0: ['', 'colors.length', '3', '4', '5', '6', '2', '1', '0', 'colors.length + 1', 'colors.length - 1', 'colors.length * 2', 'length', 'colors.length()', 'colours.length', 'Math.floor(Math.random() * colors.length)', 'colors', 'colors.Length', 'colors.lenght', 'colors . length', '(colors.length)', 'colors.length;', 'Math.random()', 'Цвет', 'colors["length"]', 'colors.length + 0', 'colors.length * 1', 'colors.length / 2', 'colors[0]', '"3"', 'colors.length )', 'let i = 3', 'colors.size', '100', 'colors.length + colors.length', 'color.length', 'Colors.length', '-3', '3.5', 'colors.length - 0.5'],
  1: H('heroes', ['']),
  2: H('colors', ['', 'colors[i]', 'i', '"colors[i]"', "'tomato'", 'tomato', 'colors[Math.floor(Math.random() * colors.length)]'])
};
const I7 = [H('heroes'), H('colors', ['"colors[Math.floor(Math.random() * colors.length)]"']), H('answers', ['heroes[Math.floor(Math.random() * heroes.length)]'])];
for (let r = 0; r < 3; r++) {
  const M = C.s3.rounds[r].msgs || {};
  IN[r].forEach((v) => { const res = s3Check(r, v.replace(/;\s*$/, '').trim(), PM, LANG); show('S3R' + r, v, res, Object.assign({}, M, { empty: C.s3.rounds[r].empty })); });
}
I7.forEach((list, ci) => {
  const M = C.s7.msgs;
  list.forEach((v) => { const res = s7Check(ci, v.replace(/;\s*$/, '').trim(), PM, LANG); show('S7c' + ci, v, res, M); });
});
