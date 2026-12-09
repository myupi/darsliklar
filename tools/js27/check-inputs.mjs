// Проверка причин ошибок полей Урока 42 без браузера: тот же движок, те же s3Check / s7Check, что в уроке.
//   node tools/js27/check-inputs.mjs            — прогон всех списков ввода (uz; ключ причины + текст)
//   node tools/js27/check-inputs.mjs ru|en      — другой язык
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
const src = rd('j27.src.jsx');
const a = src.indexOf('const META'), b = src.indexOf('/*@FILE:j27.texts.part.jsx@*/');
const head = src.slice(a, b);
const eng = ['jsengine.jsx', 'dom.part.jsx', 'dom2.part.jsx', 'dom3.part.jsx', 'dom4.part.jsx', 'dom5.part.jsx', 'dom6.part.jsx', 'dom7.part.jsx', 'dom8.part.jsx', 'dom9.part.jsx', 'dom10.part.jsx'].map((f) => rd('../jsengine/' + f)).join('\n');
const core = rd('../jsscreens/jss-core.jsx');
const parts = ['j27.texts.part.jsx', 'j27.texts2.part.jsx', 'j27.helpers.jsx', 'j27.data.jsx', 'j27.data2.jsx', 'j27.data3.jsx'].map(rd);
parts[5] = parts[5].slice(0, parts[5].indexOf('const SCREENS = '));
const all = jsx('t.jsx', head + '\n' + parts[0] + '\n' + parts[1] + '\n' + eng + '\n' + core + '\n' + parts.slice(2).join('\n'));
const EX = "C, UI, OUT, s3R, s3Check, s7Check, useLessonPages, mkPage, KINDS, jssOutL, runSer, fullOf, isEndless, logsOf42";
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
  0: ['', '1000', '1', '1s', '1 sekund', '10000', '2000', '"1000"', '1 * 1000', '1000ms', '0', '100', '99', '500', '1e3', 'Salom', 'Икки', '(1000)', '1000)', 'tick()', '1,000', '999', '1001', '60000'],
  1: ['', 'id', 'tick', 'tick()', '"id"', "'id'", 'ID', 'idd', 'n', 'Id', 'id;', '1', '2', 'setInterval', 'undefined', '`id`', 'id()', '() => id', 'let id', 'timer', 'Ид', '(id)', 'id ', 'null'],
  2: ['', 'n < 0', 'n === -1', 'n == -1', 'n <= -1', 'n < -0', 'n === 0', 'n <= 0', 'n < 1', 'n < -1', 'n === -2', 'n = 0', 'n = -1', 'n => 0', 'n =< 0', 'n < = 0', 'n > 0', 'n > -1', 'n !== 0', 'true', 'false', 'n', '-1 === n', '0 > n', 'n<0', '(n < 0)', 'n < 0;', 'n < 0 )', 'n === "-1"', 'n === 5', 'n < 5', 'Nol', 'n === -1 || n === 0']
};
for (let r = 0; r < 3; r++) {
  const M = C.s3.rounds[r].msgs || {};
  IN[r].forEach((v) => { const res = s3Check(r, v.replace(/;\s*$/, '').trim(), PM, LANG); show('S3R' + r, v, res, Object.assign({}, M, { empty: C.s3.rounds[r].empty })); if (!res.m && res.note) console.log('      (плашка numToo)'); });
}
const FL = (ci) => ({ 0: 'Uchdik!', 1: 'Tayyor!', 2: "To'ldi!" })[ci];
const I7 = [
  [['setInterval(tick, 1000)', 'n--; if (n < 0) { clearInterval(id); out.textContent = "Uchdik!"; }'], ['setInterval(tick, 1000)', 'n--; if (n === 0) { clearInterval(id); out.textContent = "Uchdik!"; }'], ['setInterval(tick, 1000)', 'n--; if (n === 1) { clearInterval(id); out.textContent = "Uchdik!"; }'], ['setInterval(tick, 1000)', 'n -= 2; if (n < 0) { clearInterval(id); out.textContent = "Uchdik!"; }'],
    ['setInterval(tick, 1000)', 'n++; if (n < 0) { clearInterval(id); out.textContent = "Uchdik!"; }'], ['setInterval(tick, 1000)', 'n--; if (n < -3) { clearInterval(id); out.textContent = "Uchdik!"; }'], ['setInterval(tick, 1000)', 'n--; if (n < 0) { clearInterval(id); }'], ['setInterval(tick, 1000)', 'n--; if (n < 0) { clearInterval(id); out.textContent = "Boom!"; }'],
    ['setInterval(tick, 2000)', 'n--; if (n < 0) { clearInterval(id); out.textContent = "Uchdik!"; }'], ['setInterval(tick, 1)', 'n--; if (n < 0) { clearInterval(id); out.textContent = "Uchdik!"; }'], ['setInterval(tick)', 'n--; if (n < 0) { clearInterval(id); out.textContent = "Uchdik!"; }'], ['setInterval(tick(), 1000)', 'n--; if (n < 0) { clearInterval(id); out.textContent = "Uchdik!"; }'],
    ['setInterval(1000, tick)', 'n--; if (n < 0) { clearInterval(id); out.textContent = "Uchdik!"; }'], ['setinterval(tick, 1000)', 'n--; if (n < 0) { clearInterval(id); out.textContent = "Uchdik!"; }'], ['setInterval(tick, 1000)', 'n--; if (n < 0) { clearInterval(idd); out.textContent = "Uchdik!"; }'], ['setInterval(tick, 1000', 'n--;'], ['', 'n--;'], ['setInterval(tick, 1000)', 'n--; if (n < 0) { clearInterval(tick); out.textContent = "Uchdik!"; }'],
    ['setInterval(tick, 1000)', 'n--; if (n <= -1) { clearInterval(id); out.textContent = "Uchdik!"; }'], ['setInterval(tick, 1000)', 'n = n - 1; if (n < 0) { clearInterval(id); out.textContent = `Uchdik!`; }'], ['setInterval(tick, 1000)', 'n--; if (n < 0) { clearInterval(id); out.textContent = "Uchdik"; }'], ['setInterval(tick, 1000)', 'n--; if (n < 0) { clearInterval(id); out.textContent = "Старт"; }']],
  [['setInterval(tick, 1000)', 'n++; if (n > 5) { clearInterval(id); out.textContent = "Tayyor!"; }'], ['setInterval(tick, 1000)', 'n++; if (n === 5) { clearInterval(id); out.textContent = "Tayyor!"; }'], ['setInterval(tick, 1000)', 'n++; if (n === 4) { clearInterval(id); out.textContent = "Tayyor!"; }'], ['setInterval(tick, 1000)', 'n--; if (n < 0) { clearInterval(id); out.textContent = "Tayyor!"; }'], ['setInterval(tick, 1000)', 'n++; if (n > 9) { clearInterval(id); out.textContent = "Tayyor!"; }'],
    ['setInterval(tick, 500)', 'n++; if (n > 5) { clearInterval(id); out.textContent = "Tayyor!"; }']],
  [['setInterval(tick, 500)', 'n++; if (n > 10) { clearInterval(id); out.textContent = "To\'ldi!"; }'], ['setInterval(tick, 500)', 'n++; if (n === 10) { clearInterval(id); out.textContent = "To\'ldi!"; }'], ['setInterval(tick, 1000)', 'n++; if (n === 10) { clearInterval(id); out.textContent = "To\'ldi!"; }'], ['setInterval(tick, 500)', 'n += 2; if (n > 10) { clearInterval(id); out.textContent = "To\'ldi!"; }'], ['setInterval(tick, 500)', 'n++; if (n === 5) { clearInterval(id); out.textContent = "To\'ldi!"; }'], ['setInterval(tick, 500)', 'n++; if (n > 20) { clearInterval(id); out.textContent = "To\'ldi!"; }']]
];
I7.forEach((list, ci) => {
  const M = C.s7.msgs;
  list.forEach(([a, b]) => { const res = s7Check(ci, a.replace(/;\s*$/, '').trim(), b.replace(/;\s*$/, '').trim(), PM, LANG); show('S7c' + ci, a + ' | ' + b, res, M); });
});
if (process.env.DBG) {
  const R = T.s3R()[1];
  const tr = T.runSer(R.code('n'), PM.blank, [], 7);
  const F = T.fullOf(tr);
  console.log('endless', T.isEndless(F), 'logs', T.logsOf42(F).join(','), 'timers', (F.timers || []).length, (F.timers || []).some((x) => x.cut));
}
