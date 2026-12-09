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
const src = rd('j23.src.jsx');
const a = src.indexOf('const META'), b = src.indexOf('/*@FILE:j23.texts.part.jsx@*/');
const head = src.slice(a, b);
const eng = ['jsengine.jsx', 'dom.part.jsx', 'dom2.part.jsx', 'dom3.part.jsx', 'dom4.part.jsx', 'dom5.part.jsx', 'dom6.part.jsx', 'dom7.part.jsx', 'dom8.part.jsx', 'dom9.part.jsx', 'dom10.part.jsx'].map((f) => rd('../jsengine/' + f)).join('\n');
const core = rd('../jsscreens/jss-core.jsx');
const parts = ['j23.texts.part.jsx', 'j23.texts2.part.jsx', 'j23.helpers.jsx', 'j23.data.jsx', 'j23.data2.jsx', 'j23.data3.jsx'].map(rd);
parts[5] = parts[5].slice(0, parts[5].indexOf('const SCREENS = '));
const all = jsx('t.jsx', head + '\n' + parts[0] + '\n' + parts[1] + '\n' + eng + '\n' + core + '\n' + parts.slice(2).join('\n'));
const EX = 'C, UI, OUT, S3R, s3Check, s7Check, S7_CARDS, useLessonPages, mkPage, KINDS, jssOutL';
let T;
try { T = new Function('REQ', stub + all + '\nreturn {' + EX + ', JE_EXT, domPage};')(require); } catch (e) { console.log('LOAD ERROR', e.message); process.exit(1); } // eslint-disable-line no-new-func
const { C, s3Check, s7Check, mkPage } = T;
const PM = {}; Object.keys(T.KINDS).forEach((k) => { PM[k] = mkPage(k, LANG); });
const pick = (x) => (x && typeof x === 'object' && x[LANG] != null ? x[LANG] : x);
const keyOf = (m, M) => { if (!m) return 'OK'; for (const k of Object.keys(M)) if (M[k] === m) return k; for (const k of Object.keys(C)) if (C[k] === m) return 'C.' + k; return '?'; };
const show = (tag, v, r, M) => console.log(tag.padEnd(5), JSON.stringify(v).padEnd(64), '→', (r.empty ? 'empty' : keyOf(r.m, M)).padEnd(14), r.m ? String(pick(r.m)).slice(0, 70) : (r.plus ? '(плюс)' : ''));
const L = LANG;
const tpl = (s) => '`' + s + '`';
const hello = (n, c) => T.C && null;
const IN = {
  0: ['', 'coins', '"coins"', "'coins'", '${coins}', '`coins`', 'coin', 'Coins', '50', 'name', 'coins ', ' coins', 'coins;', 'coins + 1', '(coins)', 'coins * 1', 'coins + 0', '80', 'Cyr'],
  1: ['', 'hero.name', 'hero', 'name', 'hero.nme', 'hero.Name', 'hero.power', '"hero.name"', 'hero["name"]', 'Hero.name', '`hero.name`', 'hero.name ', '${hero.name}', 'hero.nam', 'hero.name.toUpperCase()', 'Kodi'],
};
const H = (n, c, k) => k;
const tplHello = tpl(pick(T.OUT.hello).replace('{n}', '${name}').replace('{c}', '${coins}'));
const plainHello = '"' + pick(T.OUT.hello).replace('{n}', '${name}').replace('{c}', '${coins}') + '"';
const sglHello = "'" + pick(T.OUT.hello).replace('{n}', '${name}').replace('{c}', '${coins}') + "'";
const sp = (t) => tpl(pick(T.OUT.hello).replace('{n}', '${name}').replace('{c}', '${coins}').replace(' ', '  '));
const noSpace = tpl(pick(T.OUT.hello).replace('{n}', '${name}').replace('{c}', '${coins}').replace('! ', '!'));
const hand = tpl(pick(T.OUT.hello).replace('{n}', 'Vali').replace('{c}', '50'));
const nodollar = tpl(pick(T.OUT.hello).replace('{n}', '{name}').replace('{c}', '{coins}'));
const dnb = tpl(pick(T.OUT.hello).replace('{n}', '$name').replace('{c}', '$coins'));
const plus = '"' + pick(T.OUT.hello).split('{n}')[0] + '" + name + "' + pick(T.OUT.hello).split('{n}')[1].split('{c}')[0] + '" + coins + "' + pick(T.OUT.hello).split('{c}')[1] + '"';
const unclosed = '`' + pick(T.OUT.hello).replace('{n}', '${name}').replace('{c}', '${coins}');
const wrongText = tpl('Hello ${name}');
IN[2] = ['', tplHello, plainHello, sglHello, sp(), noSpace, hand, nodollar, dnb, plus, unclosed, wrongText, tplHello + ';', 'name + coins', 'hello', tpl('${name}${coins}'), '`Привет ${name}`' ];
let n = 0;
for (let r = 0; r < 3; r++) {
  const M = C.s3.rounds[r].msgs || {};
  IN[r].forEach((v) => { const res = s3Check(r, v.replace(/;\s*$/, '').trim(), L, PM, pick); show('S3R' + r, v, res, Object.assign({}, M, { empty: C.s3.rounds[r].empty })); n += 1; });
}
// S7: карточки
const I7 = (ci) => {
  const pat = { 0: pick(T.OUT.profile), 1: pick(T.OUT.receipt), 2: pick(T.OUT.greet) }[ci];
  const obj = ['player', 'item', 'friend'][ci];
  const sub = (f) => pat.replace(/\{(\w)\}/g, (_, k) => f(k));
  const good = { 0: (k) => ({ n: '${player.name}', l: '${player.level}', c: '${player.coins}' }[k]), 1: (k) => ({ k: '${count}', t: '${item.name}', s: '${item.price * count}' }[k]), 2: (k) => ({ n: '${friend.name}', a: '${friend.age}' }[k]) }[ci];
  const sample = { 0: ['Vali', '3', '50'], 1: [], 2: [] };
  return ['', tpl(sub(good)), '"' + sub(good) + '"', tpl(sub(good).replace(/\$\{/g, '{')), tpl(sub(good).replace(/\$\{([^}]*)\}/g, '$$$1')), tpl(sub(good)).replace(/\}`$/, '}'), tpl(sub((k) => good(k).replace(/\.\w+(?=\})/, ''))), tpl(sub(good)).replace('  ', ' ').replace(' ', '  '), tpl(sub(good)).replace(/ /, ''), tpl(sub(good)) + ' + 1', sub((k) => '"' + k + '"'), 'x', tpl('abc'), tpl(sub(good)).replace(/\$\{[^}]*level\}|\$\{[^}]*\.coins\}/, '7'), tpl(sub(good)).replace(/\$\{player\.name\}/, '${player.coins}'), tpl(sub(good)).replace('${friend.name}', 'Vali')].concat(ci === 0 ? [tpl(sub(good)).replace('${player.name}', 'Vali'), tpl(sub(good)).replace('${player.coins}', '50'), 'player.name + " \u00b7 " + player.level + "-daraja \u00b7 " + player.coins + " tanga"'] : ci === 1 ? [tpl(sub(good)).replace('${item.price * count}', '30'), tpl(sub(good)).replace('${item.name}', 'Olma')] : []);
};
for (let ci = 0; ci < 3; ci++) I7(ci).forEach((v) => { const res = s7Check(ci, v, L, PM, pick); show('S7c' + ci, v, res, C.s7.msgs); n += 1; });
console.log('прогонов:', n);
