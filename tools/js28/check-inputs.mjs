// Проверка причин ошибок полей Урока 43 без браузера: тот же движок, те же CHECKS / s11Check, что в уроке.
//   node tools/js28/check-inputs.mjs [uz|ru|en] [станция…]
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { transformSync } = require('rolldown/experimental');
const LANG = process.argv[2] && /^(uz|ru|en)$/.test(process.argv[2]) ? process.argv[2] : 'uz';
const ONLY = process.argv.slice(2).filter((x) => /^\d+$/.test(x)).map(Number);
const rd = (f) => readFileSync(new URL(f, import.meta.url), 'utf8');
const jsx = (n, s) => transformSync(n, s, { jsx: { runtime: 'classic' } }).code.replace(/^export default /m, '');
const stub = 'const React = { createElement: (t, p, ...c) => ({ t, p, c }), Fragment: "F", isValidElement: () => false, cloneElement: (x) => x };'
  + 'const useState = (v) => [v, () => {}], useEffect = () => {}, useRef = () => ({ current: null }), useMemo = (f) => f(), useLayoutEffect = () => {}, useCallback = (f) => f, useContext = () => ({});'
  + 'const LANGS = ["uz","ru","en"]; let PICK = "' + LANG + '"; const useLang = () => PICK; const usePick = () => (x) => (x && typeof x === "object" && !Array.isArray(x) && x.ru != null ? x[PICK] : x);'
  + 'const reduceMotion = () => true; const codeLine = () => null; const KzCode = () => null; const PaperBrowser = () => null; const SPOKEN = {}; const NOT_SPOKEN_IN = {};'
  + 'const joinL = (a, b) => a; const Icon = () => null; const sfx = () => {}; const CHECK_SVG = null;';
const src = rd('j28.src.jsx');
const a = src.indexOf('const META'), b = src.indexOf('/*@FILE:j28.texts.part.jsx@*/');
const head = src.slice(a, b);
const eng = ['jsengine.jsx', 'dom.part.jsx', 'dom2.part.jsx', 'dom3.part.jsx', 'dom4.part.jsx', 'dom5.part.jsx', 'dom6.part.jsx', 'dom7.part.jsx', 'dom8.part.jsx', 'dom9.part.jsx', 'dom10.part.jsx'].map((f) => rd('../jsengine/' + f)).join('\n');
const core = rd('../jsscreens/jss-core.jsx');
const parts = ['j28.texts.part.jsx', 'j28.texts2.part.jsx', '../js27/j27.helpers.jsx', 'j28.helpers.jsx', 'j28.data.jsx', 'j28.data2.jsx'].map(rd);
parts[5] = parts[5].slice(0, parts[5].indexOf('const SCREENS = '));
const all = jsx('t.jsx', head + '\n' + parts[0] + '\n' + parts[1] + '\n' + eng + '\n' + core + '\n' + parts.slice(2).join('\n'));
const EX = 'C, UI, OUT, CHECKS, s11Check, useLessonPages, mkPage, KINDS, runGame, buildCode, sampleCell, gameLines, fullOf, isEndless, JE_EXT, domPage, domTrace10';
let T;
try { T = new Function('REQ', stub + all + '\nreturn {' + EX + '};')(require); } catch (e) { console.log('LOAD ERROR', e.message); process.exit(1); } // eslint-disable-line no-new-func
import { styleDoc } from '../jsengine/test/dom4.mjs';
T.JE_EXT.styleDoc = styleDoc();
const { C, CHECKS, s11Check, mkPage } = T;
const P = mkPage('game', LANG);
const pick = (x) => (x && typeof x === 'object' && x[LANG] != null ? x[LANG] : x);
const keyOf = (m, M) => { if (!m) return 'OK'; for (const k of Object.keys(M)) if (M[k] === m) return k; for (const k of Object.keys(C)) if (C[k] === m) return 'C.' + k; return '?'; };
const IN = {
  '2:0': ['0', '00', '"0"', "'0'", '1', '10', 'zero', 'let score = 0', '0;', '', 'null', '0 0', '(0', '0.0', '-0'],
  '2:1': ['10', '"10"', '9', '11', '5', 'ten', '10.0', 'const time = 10', '1 0', '010', '0'],
  '3:0': ['9', '8', '10', '0', '"9"', '9;', 'cells.length', 'i', '1000000', '9)', 'nine', '3*3', '9 + 0', '08'],
  '4:0': ['cells[Math.floor(Math.random() * cells.length)]', 'cells[Math.floor(Math.random() * 9)]', 'cells[Math.floor(Math.random() * cells.length) + 1]', 'cells[Math.floor(Math.random() * (cells.length + 1))]', 'cells[Math.random() * cells.length]', 'Math.floor(Math.random() * cells.length)', 'cells[Math.round(Math.random() * cells.length)]', 'cells[Math.floor(Math.random() * cells.length - 1)]', 'cells[0]', 'cells[Math.floor(Math.random() * cells.length)', 'cells[math.floor(Math.random() * cells.length)]', 'cells[Math.Floor(Math.random() * cells.length)]', 'cells[Math.floor(Math.random()) * cells.length]', 'cells[Math.floor(Math.random() * cells.length - 0)]', 'cells[Math.floor(Math.random() * 16)]', 'cells[Math.trunc(Math.random() * cells.length)]', 'cells[~~(Math.random() * cells.length)]'],
  '5:0': ['clearCoin', 'clearCoin()', '"clearCoin"', 'clearcoin', 'moveCoin', 'coinCell', 'c => c.classList.remove("coin")', '', 'clearCoin;', 'console.log'],
  '6:0': ['event.target === coinCell', 'coinCell === event.target', 'event.target == coinCell', 'event.target', 'true', 'event.target = coinCell', 'target === coinCell', 'event.target === cells', 'event.target !== coinCell', 'false', 'event.target === coinCell)', 'event.target =>= coinCell', 'event.Target === coinCell', 'coinCell', 'score === 1', 'event.target.classList.contains("coin")'],
  '7:0': ['`Ochko: ${score}`', '"Ochko: " + score', '"Ochko: ${score}"', "'Ochko: ${score}'", '`Ochko: {score}`', '`Ochko: 1`', '"Ochko: 1"', 'score', '`Ochko ${score}`', '`Ochko: ${scor}`', '`Ochko: ${score}', 'Ochko: score', '`ochko: ${score}`', '"Ochko: " + score + ""', '`Очки: ${score}`', '`Ochko: ${score + 0}`', '`Score: ${score}`'],
  '8:0': ['===', '==', '<=', '<', '>', '>=', '!==', '=', '=>', '=<', '< =', '!=', '=== -1', '===='],
  '8:1': ['coinId', 'timeId', 'moveCoin', 'tick', '"coinId"', 'coinId()', 'coin', 'coinid', '', 'null', 'coinId;', '(coinId)', 'id', 'info']
};
const run1 = (k, r, v) => {
  const t0 = Date.now();
  const out = CHECKS[k](v, { r: r, P: P, l: LANG });
  const M = C['s' + k].msgs;
  const tg = (k + ':' + r).padEnd(4) + ' ' + JSON.stringify(v).padEnd(70);
  console.log(tg, '→', keyOf(out.m, M).padEnd(10), out.m ? String(pick(out.m)).slice(0, 60) : (out.note ? '(плюс)' : ''), ' ' + (Date.now() - t0) + 'ms');
};
Object.keys(IN).forEach((key) => {
  const [k, r] = key.split(':').map(Number);
  if (ONLY.length && ONLY.indexOf(k) < 0) return;
  IN[key].forEach((v) => { try { run1(k, r, v); } catch (e) { console.log(key, JSON.stringify(v), 'EXC', e.message.slice(0, 120)); } });
});
if (!ONLY.length || ONLY.indexOf(11) >= 0) {
  const S = [['10', '1000', '`Tugadi: ${score}`'], ['5', '400', '"Ochko: " + score'], ['30', '1500', '`${score}`'], ['4', '1000', '`${score}`'], ['31', '1000', '`${score}`'], ['10', '399', '`${score}`'], ['10', '1501', '`${score}`'], ['10', '1', '`${score}`'], ['10', '1000', '`Tugadi`'], ['10', '1000', '"Tugadi ${score}"'], ['10', '1000', '`Tugadi {score}`'], ['10', 'tez', '`${score}`'], ['on', '1000', '`${score}`'], ['10', '1000', '`Tugadi ${score}'], ['10', '1000', '"Tugadi: " + score'], ['', '1000', '`${score}`'], ['10', '1000', 'score']];
  S.forEach(([a, b2, c]) => { const t0 = Date.now(); const o = s11Check(a, b2, c, P, LANG); console.log('s11 ', JSON.stringify([a, b2, c]).padEnd(54), '→', keyOf(o.m, C.s11.msgs).padEnd(9), o.flags ? JSON.stringify(o.flags) : '', (Date.now() - t0) + 'ms'); });
}
if (process.argv.includes('s10')) {
  const SUB = { sel: '  coinCell = cells[Math.floor(Math.random() * cells.length) + 1];' };
  const found = [];
  for (let sd = 1; sd <= 30; sd += 1) {
    const rn = T.runGame(P, LANG, 9, null, { sub: SUB, seed: sd });
    const er = rn.T.items.find((x) => x.type === 'err');
    if (er) found.push(sd + ':' + er.text.slice(0, 70));
  }
  console.log('R2 seeds with error:', found.slice(0, 6).join(' | '));
  const r1 = T.runGame(P, LANG, 9, null, { sub: { inc: '    score + 1;' }, click: true, seed: 7 });
  const sc = (T.domTrace10 && 0) || null;
  console.log('R1 clicks', r1.clicks.length, 'items', JSON.stringify(r1.T.items.slice(0, 2)));
  const r3 = T.runGame(P, LANG, 9, null, { sub: { stop: '    clearInterval(timeId);' }, seed: 7, cap: 14000 });
  console.log('R3 endless', T.isEndless(r3.tr), 'timers', r3.tr.timers.length, 'n', r3.tr.n);
  const r3ok = T.runGame(P, LANG, 9, null, { seed: 7, cap: 14000 });
  console.log('R3 ok endless', T.isEndless(r3ok.tr), 'n', r3ok.tr.n);
}
if (process.argv.includes('s10b')) {
  const L = 'coinCell = cells[Math.floor(Math.random() * cells.length)';
  const V = { bug: '  ' + L + ' + 1];', minus: '  ' + L + ' - 1];', inside: '  coinCell = cells[Math.floor(Math.random() * cells.length + 1)];', ok: '  ' + L + '];' };
  for (let sd = 1; sd <= 40; sd += 1) {
    const out = Object.keys(V).map((k) => { const rn = T.runGame(P, LANG, 9, null, { sub: { sel: V[k] }, seed: sd }); const er = rn.T.items.find((x) => x.type === 'err'); return k + ':' + (er ? (er.t === 0 ? 'ERR@0' : 'err') : '-'); });
    console.log(sd, out.join(' '));
  }
}
if (process.argv.includes('ms')) {
  for (const k of [8]) {
    const code = T.buildCode(LANG, k, null).code;
    const rn = T.runGame(P, LANG, k, null, {});
    const tr = rn.T || rn.tr;
    console.log('steps', tr.steps.length, 'n', tr.n, 'view', !!tr.view, 'slow', tr.slow, 'items', tr.items.length);
  }
}
