// Тесты слоя DOM, часть 4 (dom4.part.jsx; Урок 26 «Меняем классы и вид»). Ожидаемое — настоящий Chrome (классы, style, тексты ошибок
// сверены 07.12.2026 в headless Chrome тем же кодом обычным <script> на странице с <!DOCTYPE html>; строки консоли для DOMTokenList и
// CSSStyleDeclaration — по решению urok-26/03 п. 5.2, 5.4).
// В Node документа нет: хозяин style — маленькая подмена (JE_EXT.styleDoc) с проверкой значений для свойств урока (цвета, размеры, display,
// text-decoration, border, background); в уроке им служит style элемента createHTMLDocument самого браузера.
// cls — class элементов body после прогона (null — атрибута нет), css — style элементов body (null — атрибута нет).
// Подключён в run.mjs; отдельно: node tools/jsengine/test/dom4.mjs
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { transformSync } = require('rolldown/experimental');
const EXPORTS = ['domPage', 'domTrace4', 'dom4At', 'dom4Final', 'domCalc4', 'dom4PageHtml', 'dom4Rules', 'dom4RuleState', 'dom4Mem', 'JE_EXT', 'memVal'];
const stub = 'const React = { createElement: (t, p, ...c) => ({ t, p, c }), Fragment: "F" };'
  + 'const useState = (v) => [v, () => {}], useEffect = () => {}, useRef = () => ({ current: null }), useMemo = (f) => f(), useLayoutEffect = () => {};'
  + 'const usePick = () => (x) => (x && x.ru) || x; const L3 = (uz, ru, en) => ({ uz, ru, en });'
  + 'const UI = {}; const codeLine = () => null; const reduceMotion = () => true; const fillL = (x) => x;'
  + 'const KzCode = () => null; const PaperBrowser = () => null;';
export function loadDom4() {
  const rd = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  const src = ['jsengine.jsx', 'dom.part.jsx', 'dom2.part.jsx', 'dom3.part.jsx', 'dom4.part.jsx'].map(rd).join('\n');
  const code = transformSync('engine.jsx', src, { jsx: { runtime: 'classic' } }).code;
  // eslint-disable-next-line no-new-func
  const E = new Function(stub + code + '\nreturn {' + EXPORTS.join(',') + '};')();
  E.JE_EXT.styleDoc = styleDoc();
  return E;
}

// ── Подмена style (CSSStyleDeclaration) для Node ─────────────────────────────────────────────────────────────────────
const COLORS = 'red gold blue green gray grey white black orange lightblue lightgray lightgrey lightgreen transparent yellow purple pink brown navy teal silver crimson tomato'.split(' ');
const isColor = (v) => COLORS.indexOf(v.toLowerCase()) >= 0 || /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(v) || /^rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(,\s*[\d.]+\s*)?\)$/i.test(v);
const isLen = (v) => /^-?\d*\.?\d+(px|em|rem|%|pt|vw|vh)$/i.test(v) || v === '0';
const KW = (list) => (v) => list.indexOf(v.toLowerCase()) >= 0;
const PROPS = {
  color: isColor, 'background-color': isColor, background: isColor,
  'font-size': (v) => isLen(v) || KW(['small', 'medium', 'large', 'x-large', 'smaller', 'larger'])(v),
  'font-weight': (v) => KW(['normal', 'bold', 'bolder', 'lighter', '100', '200', '300', '400', '500', '600', '700', '800', '900'])(v),
  display: KW(['none', 'block', 'inline', 'inline-block', 'flex', 'grid']), 'text-decoration': KW(['none', 'underline', 'line-through', 'overline']),
  'text-decoration-line': KW(['none', 'underline', 'line-through', 'overline']), 'text-align': KW(['left', 'right', 'center', 'justify']),
  border: (v) => /^(\d+px\s+)?(solid|dashed|dotted|none)(\s+\S+)?$/i.test(v) && (!/\s(\S+)$/.test(v) || isColor(/\s(\S+)$/.exec(v)[1]) || /px$|solid|dashed|dotted|none/.test(/\s(\S+)$/.exec(v)[1])),
  width: isLen, height: isLen, padding: isLen, margin: isLen, 'border-radius': isLen, opacity: (v) => /^[01]?(\.\d+)?$/.test(v)
};
const camel = (p) => p.replace(/-([a-z])/g, (m, c) => c.toUpperCase());
const NAMES = {};
Object.keys(PROPS).forEach((p) => { NAMES[p] = p; NAMES[camel(p)] = p; });
const STYLE_M = { setProperty: 1, getPropertyValue: 1, removeProperty: 1, getPropertyPriority: 1, item: 1 };
function mkStyle(owner) {
  const decl = [];   // [[prop, value]]
  const sync = () => { owner.attr = decl.length || owner.attr != null ? decl.map(([p, v]) => p + ': ' + v + ';').join(' ') : null; };
  const get = (p) => { const d = decl.find((x) => x[0] === p); if (d) return d[1]; if (p === 'background-color') { const b = decl.find((x) => x[0] === 'background'); return b ? b[1] : ''; } return ''; };
  const set = (p, v) => {
    const s = String(v).trim();
    const j = decl.findIndex((x) => x[0] === p);
    if (s === '') { if (j >= 0) { decl.splice(j, 1); sync(); } return; }
    if (!PROPS[p](s)) return;
    if (j >= 0) decl[j][1] = s; else decl.push([p, s]);
    sync();
  };
  const api = {
    setProperty: (p, v) => { if (NAMES[p] === p) set(p, v == null ? '' : v); },
    getPropertyValue: (p) => (NAMES[p] === p ? get(p) : ''),
    removeProperty: (p) => { const o = get(p); if (NAMES[p] === p) set(p, ''); return o; },
    getPropertyPriority: () => '',
    item: (i) => (decl[i] ? decl[i][0] : '')
  };
  const load = (txt) => { decl.length = 0; String(txt || '').split(';').forEach((d) => { const k = d.indexOf(':'); if (k < 0) return; const p = d.slice(0, k).trim().toLowerCase(), v = d.slice(k + 1).trim(); if (NAMES[p] === p && PROPS[p](v)) decl.push([p, v]); }); };
  const st = new Proxy({}, {
    has: (t, k) => k === 'cssText' || k === 'length' || !!STYLE_M[k] || !!NAMES[k],
    get: (t, k) => {
      if (k === 'cssText') return decl.map(([p, v]) => p + ': ' + v + ';').join(' ');
      if (k === 'length') return decl.length;
      if (STYLE_M[k]) return api[k];
      if (typeof k === 'string' && /^\d+$/.test(k)) return decl[Number(k)] ? decl[Number(k)][0] : undefined;
      if (NAMES[k]) return get(NAMES[k]);
      return undefined;
    },
    set: (t, k, v) => {
      if (k === 'cssText') { load(v); owner.attr = String(v).trim() === '' && !decl.length ? (owner.attr == null ? null : '') : decl.map(([p, x]) => p + ': ' + x + ';').join(' '); return true; }
      if (NAMES[k]) set(NAMES[k], v);
      return true;
    }
  });
  return { st, load };
}
export function styleDoc() {
  return {
    createElement: () => {
      const el = { attr: null };
      const S = mkStyle(el);
      el.style = S.st;
      el.getAttribute = (k) => (k === 'style' ? el.attr : null);
      el.setAttribute = (k, v) => { if (k === 'style') { el.attr = String(v); S.load(v); } };
      el.removeAttribute = (k) => { if (k === 'style') { el.attr = null; S.load(''); } };
      return el;
    }
  };
}

// ── Страницы и случаи ────────────────────────────────────────────────────────────────────────────────────────────
export const MENU = ['<h1>Kodi Run</h1>', '<p id="score">Ochko: 0</p>', '<p class="hint">Darajani tanlang</p>', '<button class="level">1-daraja</button>', '<button class="level">2-daraja</button>', '<button class="level">3-daraja</button>', '<button id="start">Boshlash</button>'];
const F = 'let first = document.querySelector(".level");';
const ST = 'let start = document.querySelector("#start");';
const C0 = [null, null, 'hint', 'level', 'level', 'level', null];
const C = (ix, v) => C0.map((x, j) => (j === ix ? v : x));
const S0 = C0.map(() => null);
const Sx = (ix, v) => S0.map((x, j) => (j === ix ? v : x));
// { name, code, want, cls?, css?, page? }
export const CASES = [
  { name: 'add — к прежнему', code: [F, 'first.classList.add("active");', 'console.log(first.className);'], want: ['level active'], cls: C(3, 'level active') },
  { name: 'add(".x") — класс с точкой', code: [F, 'first.classList.add(".active");', 'console.log(first.classList.contains(".active"));'], want: ['true'], cls: C(3, 'level .active') },
  { name: 'add("A") — другой регистр, другой класс', code: [F, 'first.classList.add("Active");', 'console.log(first.classList.contains("active"));'], want: ['false'], cls: C(3, 'level Active') },
  { name: 'add("") — SyntaxError', code: [F, 'first.classList.add("");'], want: ["Uncaught SyntaxError: Failed to execute 'add' on 'DOMTokenList': The token provided must not be empty."], cls: C0 },
  { name: 'add("a b") — InvalidCharacterError', code: [F, 'first.classList.add("a b");'], want: ["Uncaught InvalidCharacterError: Failed to execute 'add' on 'DOMTokenList': The token provided ('a b') contains HTML space characters, which are not valid in tokens."], cls: C0 },
  { name: 'повторный add — без изменений', code: [F, 'first.classList.add("level");', 'console.log(first.classList.length);'], want: ['1'], cls: C0 },
  { name: 'remove отсутствующего — молча', code: [F, 'first.classList.remove("gold");'], want: [], cls: C0 },
  { name: 'remove последнего — class=""', code: [F, 'first.classList.remove("level");', 'console.log(first.className === "");'], want: ['true'], cls: C(3, '') },
  { name: 'add("a", "b")', code: [F, 'first.classList.add("a", "b");'], want: [], cls: C(3, 'level a b') },
  { name: 'toggle дважды', code: [F, 'console.log(first.classList.toggle("on"));', 'console.log(first.classList.toggle("on"));'], want: ['true', 'false'], cls: C0 },
  { name: 'toggle(t, false)', code: [F, 'console.log(first.classList.toggle("level", false));', 'console.log(first.classList.toggle("x", false));'], want: ['false', 'false'], cls: C(3, '') },
  { name: 'contains', code: [F, 'console.log(first.classList.contains("level"));'], want: ['true'], cls: C0 },
  { name: 'replace', code: [F, 'console.log(first.classList.replace("level", "locked"));', 'console.log(first.classList.replace("zz", "a"));'], want: ['true', 'false'], cls: C(3, 'locked') },
  { name: 'className = "x"', code: [F, 'first.className = "locked";'], want: [], cls: C(3, 'locked') },
  { name: 'className += " x"', code: [F, 'first.className += " locked";'], want: [], cls: C(3, 'level locked') },
  { name: 'classList = "x" (PutForwards)', code: [F, 'first.classList = "locked";'], want: [], cls: C(3, 'locked') },
  { name: 'classList.value = "x"', code: [F, 'first.classList.value = "a b";', 'console.log(first.classList.length);'], want: ['2'], cls: C(3, 'a b') },
  { name: 'класс у элемента без class', code: [ST, 'start.classList.add("gold");'], want: [], cls: C(6, 'gold') },
  { name: 'remove у элемента без class — атрибута нет', code: [ST, 'start.classList.remove("gold");'], want: [], cls: C0 },
  { name: 'console.log(classList)', code: [F, 'first.classList.add("active");', 'console.log(first.classList);'], want: ["DOMTokenList(2) ['level', 'active', value: 'level active']"], cls: C(3, 'level active') },
  { name: 'console.log(el) — новый class', code: [F, 'first.classList.add("active");', 'console.log(first);'], want: ['<button class="level active">1-daraja</button>'], cls: C(3, 'level active') },
  { name: 'console.log(el) — новый style последним', code: [ST, 'start.style.backgroundColor = "gold";', 'console.log(start);'], want: ['<button id="start" style="background-color: gold;">Boshlash</button>'], css: Sx(6, 'background-color: gold;') },
  { name: 'style.fontSize = "24" — не принято', code: ['let hint = document.querySelector(".hint");', 'hint.style.fontSize = "24";', 'console.log(hint.style.fontSize === "");'], want: ['true'], css: S0 },
  { name: 'style.fontSize = 24 — не принято', code: ['let hint = document.querySelector(".hint");', 'hint.style.fontSize = 24;'], want: [], css: S0 },
  { name: 'style.fontSize = "24 px" — не принято', code: ['let hint = document.querySelector(".hint");', 'hint.style.fontSize = "24 px";'], want: [], css: S0 },
  { name: 'style.fontSize = "24px"', code: ['let hint = document.querySelector(".hint");', 'hint.style.fontSize = "24px";', 'console.log(hint.style.fontSize);'], want: ['24px'], css: Sx(2, 'font-size: 24px;') },
  { name: 'style.color = red — ReferenceError', code: [ST, 'start.style.color = red;'], want: ['Uncaught ReferenceError: red is not defined'], css: S0 },
  { name: 'style.background-color = … — ранняя SyntaxError', code: [ST, 'start.style.background-color = "gold";'], want: ['Uncaught SyntaxError: Invalid left-hand side in assignment'], css: S0 },
  { name: 'style.backgroundcolor — тихо', code: [ST, 'start.style.backgroundcolor = "gold";', 'console.log(start.style.backgroundcolor);'], want: ['gold'], css: S0 },
  { name: 'style["background-color"] = "gold"', code: [ST, 'start.style["background-color"] = "gold";'], want: [], css: Sx(6, 'background-color: gold;') },
  { name: 'style.background = "gold"', code: [ST, 'start.style.background = "gold";', 'console.log(start.style.backgroundColor);'], want: ['gold'] },
  { name: 'style = "…" → cssText', code: [ST, 'start.style = "color: red";', 'console.log(start.style.color);'], want: ['red'], css: Sx(6, 'color: red;') },
  { name: 'setProperty / getPropertyValue / removeProperty', code: [ST, 'start.style.setProperty("color", "red");', 'console.log(start.style.getPropertyValue("color"));', 'console.log(start.style.removeProperty("color"));'], want: ['red', 'red'], css: Sx(6, '') },
  { name: 'style = "" убирает свойство', code: [ST, 'start.style.color = "red";', 'start.style.color = "";'], want: [], css: Sx(6, '') },
  { name: 'levels.classList.add — TypeError', code: ['let levels = document.querySelectorAll(".level");', 'levels.classList.add("locked");'], want: ["Uncaught TypeError: Cannot read properties of undefined (reading 'add')"], cls: C0 },
  { name: 'i.classList.add — TypeError', code: ['let i = 0;', 'i.classList.add("locked");'], want: ["Uncaught TypeError: Cannot read properties of undefined (reading 'add')"] },
  { name: 'classList.Add — не функция', code: [F, 'first.classList.Add("x");'], want: ['Uncaught TypeError: first.classList.Add is not a function'] },
  { name: 'className.add — не функция', code: [F, 'first.className.add("x");'], want: ['Uncaught TypeError: first.className.add is not a function'] },
  { name: 'classlist — undefined', code: [F, 'first.classlist.add("x");'], want: ["Uncaught TypeError: Cannot read properties of undefined (reading 'add')"] },
  { name: 'null.classList', code: ['let x = document.querySelector("#nope");', 'x.classList.add("a");'], want: ["Uncaught TypeError: Cannot read properties of null (reading 'classList')"] },
  { name: 'add(name) — ReferenceError', code: [F, 'first.classList.add(active);'], want: ['Uncaught ReferenceError: active is not defined'], cls: C0 },
  { name: 'add(items) — InvalidCharacterError', code: ['let items = document.querySelectorAll(".level");', 'items[0].classList.add(items);'], want: ["Uncaught InvalidCharacterError: Failed to execute 'add' on 'DOMTokenList': The token provided ('[object NodeList]') contains HTML space characters, which are not valid in tokens."], cls: C0 },
  { name: 'цикл: класс каждому', code: ['let levels = document.querySelectorAll(".level");', 'for (let i = 0; i < levels.length; i++) {', '  levels[i].classList.add("locked");', '}'], want: [], cls: [null, null, 'hint', 'level locked', 'level locked', 'level locked', null] },
  { name: 'вариант страницы с добавленным элементом', page: MENU.slice(0, 6).concat(['<button class="level">4-daraja</button>', '<button id="start">Boshlash</button>']), code: ['let levels = document.querySelectorAll(".level");', 'for (let i = 0; i < levels.length; i++) {', '  levels[i].classList.add("locked");', '}'], want: [], cls: [null, null, 'hint', 'level locked', 'level locked', 'level locked', 'level locked', null] }
];
export function run() {
  const D = loadDom4();
  const fails = [];
  let pass = 0;
  CASES.forEach((c) => {
    const pg = D.domPage(c.page || MENU, { title: 'Kodi Run' });
    const tr = D.domTrace4(c.code, pg);
    const got = tr.items.map((x) => x.text);
    const fin = pg.body.kids.map((n) => D.dom4Final(tr, n.ix));
    const cls = fin.map((x) => x.raw), css = fin.map((x) => x.css);
    const ok = JSON.stringify(got) === JSON.stringify(c.want) && (!c.cls || JSON.stringify(cls) === JSON.stringify(c.cls)) && (!c.css || JSON.stringify(css) === JSON.stringify(c.css));
    if (ok) pass += 1; else fails.push({ name: c.name, why: 'ждали ' + JSON.stringify(c.want) + ' ' + JSON.stringify(c.cls || '') + ' ' + JSON.stringify(c.css || '') + '\nвышло ' + JSON.stringify(got) + ' ' + JSON.stringify(cls) + ' ' + JSON.stringify(css) });
  });
  const S = [];
  const pg = D.domPage(MENU, { title: 'Kodi Run' });
  const code = [F, 'first.classList.add("active");'];
  const tr = D.domTrace4(code, pg);
  S.push(['модель и index.html не тронуты', pg.lines[3] + ' ' + pg.body.kids[3].cls.join(' '), '<button class="level">1-daraja</button> level']);
  const e = tr.steps[1].domSet4;
  S.push(['domSet4 у шага', JSON.stringify(e && [e.label, e.what, e.oldC, e.c]), JSON.stringify(['button.level', 'class', 'level', 'level active'])]);
  S.push(['«Hisob» класса', D.domCalc4(code, tr, 2).join(' → '), 'button.level.class ← "level active"']);
  const code2 = [ST, 'start.style.backgroundColor = "gold";'];
  S.push(['«Hisob» style', D.domCalc4(code2, D.domTrace4(code2, pg), 2).join(' → '), 'button#start.style.backgroundColor ← "gold"']);
  const code3 = ['let hint = document.querySelector(".hint");', 'hint.style.fontSize = "24";'];
  S.push(['«Hisob» непринятого', D.domCalc4(code3, D.domTrace4(code3, pg), 2, (x) => x.ru).join(' → '), 'p.hint.style.fontSize ← "24" · браузер не принял']);
  const code4 = [F, 'first.classList.add(".active");', 'console.log(first);'];
  const tr4 = D.domTrace4(code4, pg);
  const mem = D.dom4Mem(tr4.steps[2].mem, D.dom4At(tr4, 3));
  S.push(['«Память»: ярлык с CSS.escape', mem[0].val.n.cls.join('.'), 'level.\\.active']);
  S.push(['консоль: class с точкой', tr4.items[0].text, '<button class="level .active">1-daraja</button>']);
  S.push(['страница: новый class в HTML', D.dom4PageHtml(pg, D.dom4At(tr, 2), {}).split('\n')[3], '<button class="level active">1-daraja</button>']);
  const rules = D.dom4Rules(['button { background-color: lightgray; }', '.level { background-color: lightblue; }', '.active { background-color: gold; border: 3px solid orange; }', '.hidden { display: none; }']);
  const H = D.dom4RuleState(rules, pg.body.kids[3], 'level', 'level active', true);
  S.push(['style.css: правила и перекрытые', JSON.stringify([H.st, Object.keys(H.x).sort(), H.scan]), JSON.stringify([{ 0: 'is-on', 1: 'is-on', 2: 'is-new', 3: '' }, ['0:0', '1:0'], false])]);
  const H2 = D.dom4RuleState(rules, pg.body.kids[3], 'level', 'level gold', true);
  S.push(['style.css: класс без правила — скан', H2.scan, true]);
  const H3 = D.dom4RuleState(rules, pg.body.kids[3], 'level', '', true);
  S.push(['style.css: снятый класс — правило гаснет', H3.st[1], 'is-old']);
  S.push(['"Color" in style — нет', 'Color' in D.JE_EXT.styleDoc.createElement('div').style, false]);
  S.forEach(([name, a, b]) => { if (a === b) pass += 1; else fails.push({ name, why: 'ждали ' + b + '\nвышло ' + a }); });
  return [{ theme: 'DOM, классы и вид (Урок 26)', pass, fails }];
}
if (process.argv[1] && process.argv[1].endsWith('dom4.mjs')) {
  const [g] = run();
  console.log((g.fails.length ? '✗ ' : '✓ ') + g.theme + ': ' + g.pass + ' из ' + (g.pass + g.fails.length));
  g.fails.forEach((f) => console.log('   · ' + f.name + '\n     ' + f.why.replace(/\n/g, '\n     ')));
}
