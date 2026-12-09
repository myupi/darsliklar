// =============================================================================
// ОБЩИЙ УЧЕБНЫЙ ДВИЖОК JAVASCRIPT — СЛОЙ DOM (Уроки 23–27; первый — Урок 23 «DOM: querySelector», 06.12.2026).
// Подключается в исходнике урока меткой FILE сразу после ../jsengine/jsengine.jsx; CSS — ../jsengine/dom.css после jsengine.css.
// Решение: docs/resheniya-js/urok-23/01 (раздел 5) с поправками 03 (п. 4.3). Эталон — поведение Chrome.
//
// Что умеет:
//   · модель страницы из строк index.html (domPage): html → head (свёрнут, с title) → body → элементы; у узла — тег, id, классы,
//     атрибуты, текст, дети, номер строки, порядок в документе; редактор index.html и страница рисуются из одной модели;
//   · document (встроенная коробка, в «Памяти» её нет): body, head, documentElement, title; querySelector, querySelectorAll,
//     getElementById, getElementsByClassName, getElementsByTagName, getElementsByName; у элемента — querySelector(All),
//     getElementsBy…, id, className, tagName, textContent, innerText, children, parentElement;
//   · селекторы: тег (без учёта регистра), .class, #id (с учётом), *, составные, потомок, >, +, ~, список через запятую,
//     [a], [a=v], [a="v"] (и ~= |= ^= $= *=), :first-child, :last-child, :only-child, :nth-child(an+b) …, :first-of-type,
//     :last-of-type, :not(…), :is(…), :where(…), :has(…), :empty, :root; состояния (:hover …) и ::before — ничего не находят;
//     неверный селектор — SyntaxError «… is not a valid selector.», как в Chrome; кириллица в имени — допустимый селектор;
//   · шаги трассы получают scan (порядковые номера проверенных узлов до найденного) и found (номер узла или null);
//   · консоль: элемент — как в Chrome (<button id="start">Boshlash</button>), в массиве — ярлык button#start, document —
//     #document, список — NodeList(3) [...]; в склейке — [object HTMLButtonElement];
//   · ошибки Chrome: `let document` — «Identifier 'document' has already been declared»; querySelector(#start) — «Private field
//     '#start' must be declared in an enclosing class».
// Точки подключения в ядре (jsengine-core.jsx, помечены «DOM (Урок 23)»): объект JE_EXT, isObjV, chromeIn / chromeTop,
// getProp, callBuiltin, refBase, calcVal. Без domTrace (JE_EXT.page пуст) ядро ведёт себя, как раньше.
// Нарочно нет: именованного доступа window.<id>, изменения страницы (textContent =, classList — Уроки 25–26), событий (27).
// =============================================================================
const DOM_VOID = { img: 1, input: 1, br: 1, hr: 1, meta: 1, link: 1, source: 1 };
const DOM_IFACE = { button: 'HTMLButtonElement', p: 'HTMLParagraphElement', h1: 'HTMLHeadingElement', h2: 'HTMLHeadingElement', h3: 'HTMLHeadingElement',
  h4: 'HTMLHeadingElement', h5: 'HTMLHeadingElement', h6: 'HTMLHeadingElement', img: 'HTMLImageElement', div: 'HTMLDivElement', span: 'HTMLSpanElement',
  li: 'HTMLLIElement', ul: 'HTMLUListElement', ol: 'HTMLOListElement', a: 'HTMLAnchorElement', input: 'HTMLInputElement', label: 'HTMLLabelElement',
  html: 'HTMLHtmlElement', head: 'HTMLHeadElement', body: 'HTMLBodyElement', title: 'HTMLTitleElement', textarea: 'HTMLTextAreaElement',
  select: 'HTMLSelectElement', option: 'HTMLOptionElement', form: 'HTMLFormElement', br: 'HTMLBRElement', hr: 'HTMLHRElement' };
const domIface = (t) => DOM_IFACE[t] || 'HTMLElement';
// Атрибуты тега: name="v", name='v', name=v, name.
function domAttrs(s) {
  const out = [];
  const re = /([^\s=/>"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>"']+)))?/g;
  let m;
  while ((m = re.exec(s))) out.push([m[1].toLowerCase(), m[2] != null ? m[2] : m[3] != null ? m[3] : m[4] != null ? m[4] : null]);
  return out;
}
const domNode = (tag, attrs, ln) => {
  const n = { tag, attrs: attrs || [], kids: [], text: '', ln: ln == null ? null : ln, par: null, ix: 0 };
  const get = (k) => { const a = n.attrs.find((x) => x[0] === k); return a ? (a[1] == null ? '' : a[1]) : null; };
  n.id = get('id') || '';
  n.cls = String(get('class') || '').split(/\s+/).filter(Boolean);
  n.attr = get;
  return n;
};
// Страница из строк index.html (строки — содержимое body). opts: { title, files }.
function domPage(lines, opts) {
  const o = opts || {};
  const html = domNode('html', [['lang', 'uz']]);
  const head = domNode('head', []);
  const title = domNode('title', []);
  title.text = o.title || '';
  const body = domNode('body', []);
  const add = (p, n) => { n.par = p; p.kids.push(n); };
  add(html, head); add(head, title); add(html, body);
  const stack = [body];
  (lines || []).forEach((src, ln) => {
    const re = /<\/\s*([A-Za-z][\w-]*)\s*>|<([A-Za-z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|([^<]+)/g;
    let m;
    while ((m = re.exec(src))) {
      const top = stack[stack.length - 1];
      if (m[1]) {
        const t = m[1].toLowerCase();
        for (let j = stack.length - 1; j > 0; j -= 1) if (stack[j].tag === t) { stack[j].end = ln; stack.length = j; break; }
      } else if (m[2]) {
        const t = m[2].toLowerCase();
        const rest = m[3] || '';
        const n = domNode(t, domAttrs(rest.replace(/\/\s*$/, '')), ln);
        add(top, n);
        if (!DOM_VOID[t] && !/\/\s*$/.test(rest)) stack.push(n); else n.end = ln;
      } else if (m[4] && m[4].trim()) {
        top.text = top.text ? top.text + ' ' + m[4].trim() : m[4].trim();
      }
    }
  });
  const nodes = [];
  const walk = (n) => { n.ix = nodes.length; nodes.push(n); n.kids.forEach(walk); };
  walk(html);
  const page = { lines: (lines || []).slice(), nodes, html, head, title, body, files: o.files || {}, vals: {} };
  page.doc = { $dom: 'doc', page, toString: () => '[object HTMLDocument]', toJSON: () => '#document' };
  page.win = { $dom: 'win', page, toString: () => '[object Window]', toJSON: () => 'window' };
  return page;
}
// Значение-элемент: одно на узел (=== между двумя поисками одного элемента — true).
function domEl(page, n) {
  if (!n) return null;
  if (!page.vals[n.ix]) page.vals[n.ix] = { $dom: 'el', page, n, toString: () => '[object ' + domIface(n.tag) + ']', toJSON: () => 'el#' + n.ix };
  return page.vals[n.ix];
}
const domList = (page, kind, ns) => ({ $dom: 'list', kind, page, items: ns.map((n) => domEl(page, n)), toString: () => '[object ' + kind + ']', toJSON: () => kind + ':' + ns.map((n) => n.ix).join(',') });
const isDomEl = (v) => !!v && typeof v === 'object' && v.$dom === 'el';
// Ярлык как в DevTools: button#start, p.hint, h1.
const domLabel = (n) => n.tag + (n.id ? '#' + n.id : '') + n.cls.map((c) => '.' + c).join('');
const domText = (n) => [n.text].concat(n.kids.map(domText)).filter(Boolean).join(' ');
// Элемент в консоли — как в Chrome: текст внутри, дети-элементы свёрнуты «…».
function domOuter(n) {
  const a = n.attrs.map(([k, v]) => ' ' + k + (v == null ? '' : '="' + v + '"')).join('');
  if (DOM_VOID[n.tag]) return '<' + n.tag + a + '>';
  return '<' + n.tag + a + '>' + (n.kids.length ? '…' : n.text) + '</' + n.tag + '>';
}

// ── СЕЛЕКТОРЫ ──────────────────────────────────────────────────────────────
const CSS_START = /[A-Za-z_\u0080-￿]/;
const CSS_CHAR = /[A-Za-z0-9_\-\u0080-￿]/;
function cssIdent(s, i) {
  let j = i, out = '';
  const okStart = (c) => !!c && (CSS_START.test(c) || c === '\\');
  if (s[j] === '-') {
    out += '-'; j += 1;
    if (s[j] === '-') { out += '-'; j += 1; } else if (!okStart(s[j])) return null;
  } else if (!okStart(s[j])) return null;
  while (j < s.length) {
    const c = s[j];
    if (c === '\\') { if (j + 1 >= s.length) return null; out += s[j + 1]; j += 2; continue; }
    if (CSS_CHAR.test(c)) { out += c; j += 1; continue; }
    break;
  }
  return [out, j];
}
const CSS_PC = { 'first-child': 1, 'last-child': 1, 'only-child': 1, 'first-of-type': 1, 'last-of-type': 1, 'only-of-type': 1, empty: 1, root: 1,
  checked: 1, disabled: 1, enabled: 1, hover: 1, focus: 1, active: 1, visited: 1, link: 1, 'any-link': 1, 'focus-within': 1, 'focus-visible': 1,
  target: 1, required: 1, optional: 1, 'read-only': 1, 'read-write': 1, 'placeholder-shown': 1, default: 1, indeterminate: 1, valid: 1, invalid: 1, scope: 1, defined: 1 };
const CSS_PCF = { 'nth-child': 'nth', 'nth-last-child': 'nth', 'nth-of-type': 'nth', 'nth-last-of-type': 'nth', not: 'sel', is: 'sel', where: 'sel', has: 'rel' };
const CSS_PE = { before: 1, after: 1, 'first-line': 1, 'first-letter': 1, marker: 1, placeholder: 1, selection: 1, backdrop: 1 };
const CSS_PE1 = { before: 1, after: 1, 'first-line': 1, 'first-letter': 1 };
function cssNth(t) {
  const m = /^\s*(?:(odd)|(even)|([+-]?\d*)n\s*(?:([+-])\s*(\d+))?|([+-]?\d+))\s*$/i.exec(t);
  if (!m) return null;
  if (m[1]) return [2, 1];
  if (m[2]) return [2, 0];
  if (m[6] != null) return [0, Number(m[6])];
  const a = m[3] === '' || m[3] === '+' ? 1 : m[3] === '-' ? -1 : Number(m[3]);
  return [a, m[5] ? (m[4] === '-' ? -Number(m[5]) : Number(m[5])) : 0];
}
const skipWs = (s, j) => { while (j < s.length && /\s/.test(s[j])) j += 1; return j; };
// Деление по запятым верхнего уровня (не внутри (), [] и кавычек).
function cssSplit(s) {
  const out = [];
  let d = 0, q = null, from = 0;
  for (let j = 0; j < s.length; j += 1) {
    const c = s[j];
    if (q) { if (c === '\\') j += 1; else if (c === q) q = null; continue; }
    if (c === '"' || c === "'") q = c;
    else if (c === '(' || c === '[') d += 1;
    else if (c === ')' || c === ']') d -= 1;
    else if (c === ',' && d === 0) { out.push(s.slice(from, j)); from = j + 1; }
  }
  if (q || d !== 0) return null;
  out.push(s.slice(from));
  return out;
}
function cssCompound(s, i) {
  const c = { tag: null, ids: [], cls: [], attrs: [], ps: [], pe: false };
  let j = i, any = false;
  if (s[j] === '*') { c.tag = '*'; j += 1; any = true; } else { const id = cssIdent(s, j); if (id) { c.tag = id[0].toLowerCase(); j = id[1]; any = true; } }
  for (;;) {
    const ch = s[j];
    if (ch === '#' || ch === '.') {
      const id = cssIdent(s, j + 1);
      if (!id) return null;
      (ch === '#' ? c.ids : c.cls).push(id[0]); j = id[1]; any = true;
    } else if (ch === '[') {
      j = skipWs(s, j + 1);
      const nm = cssIdent(s, j);
      if (!nm) return null;
      j = skipWs(s, nm[1]);
      const at = { name: nm[0].toLowerCase(), op: null, val: null, ci: false };
      if (s[j] !== ']') {
        const om = /^(=|~=|\|=|\^=|\$=|\*=)/.exec(s.slice(j));
        if (!om) return null;
        at.op = om[1]; j = skipWs(s, j + om[1].length);
        if (s[j] === '"' || s[j] === "'") {
          const q = s[j]; let k = j + 1, v = '';
          while (k < s.length && s[k] !== q) { if (s[k] === '\\') { v += s[k + 1] || ''; k += 2; } else { v += s[k]; k += 1; } }
          if (k >= s.length) return null;
          at.val = v; j = k + 1;
        } else { const v = cssIdent(s, j); if (!v) return null; at.val = v[0]; j = v[1]; }
        j = skipWs(s, j);
        if (/[iIsS]/.test(s[j] || '') && !CSS_CHAR.test(s[j + 1] || '')) { at.ci = /[iI]/.test(s[j]); j = skipWs(s, j + 1); }
      }
      if (s[j] !== ']') return null;
      j += 1; c.attrs.push(at); any = true;
    } else if (ch === ':') {
      if (c.pe) return null;
      if (s[j + 1] === ':') {
        const nm = cssIdent(s, j + 2);
        if (!nm || !CSS_PE[nm[0].toLowerCase()]) return null;
        c.pe = true; j = nm[1]; any = true;
        continue;
      }
      const nm = cssIdent(s, j + 1);
      if (!nm) return null;
      const name = nm[0].toLowerCase();
      j = nm[1];
      if (s[j] === '(') {
        const kind = CSS_PCF[name];
        if (!kind) return null;
        let d = 1, k = j + 1, q = null;
        for (; k < s.length; k += 1) {
          const x = s[k];
          if (q) { if (x === '\\') k += 1; else if (x === q) q = null; continue; }
          if (x === '"' || x === "'") q = x; else if (x === '(') d += 1; else if (x === ')') { d -= 1; if (d === 0) break; }
        }
        if (d !== 0) return null;
        const arg = s.slice(j + 1, k);
        j = k + 1;
        if (kind === 'nth') { const nn = cssNth(arg); if (!nn) return null; c.ps.push({ name, nth: nn }); } else if (kind === 'sel') {
          const lst = cssList(arg);
          if (!lst) return null;
          c.ps.push({ name, list: lst });
        } else {
          const t = arg.trim();
          const rel = /^[>+~]/.test(t) ? t[0] : ' ';
          const lst = cssList(rel === ' ' ? t : t.slice(1));
          if (!lst) return null;
          c.ps.push({ name, rel, list: lst });
        }
      } else if (CSS_PC[name]) c.ps.push({ name });
      else if (CSS_PE1[name]) c.pe = true;
      else return null;
      any = true;
    } else break;
  }
  return any ? { c, end: j } : null;
}
function cssComplex(str) {
  const s = str;
  let j = skipWs(s, 0);
  const parts = [], combs = [];
  while (j < s.length) {
    if (parts.length) {
      const k = skipWs(s, j);
      const ws = k > j;
      j = k;
      if (j >= s.length) break;
      let comb = ' ';
      if (s[j] === '>' || s[j] === '+' || s[j] === '~') { comb = s[j]; j = skipWs(s, j + 1); } else if (!ws) return null;
      combs.push(comb);
    }
    const r = cssCompound(s, j);
    if (!r) return null;
    parts.push(r.c); j = r.end;
  }
  if (!parts.length || combs.length !== parts.length - 1) return null;
  return { parts, combs };
}
// Список селекторов; null — неверный (как «is not a valid selector» в Chrome).
function cssList(s) {
  const t = String(s);
  if (!t.trim()) return null;
  const ps = cssSplit(t);
  if (!ps) return null;
  const out = [];
  for (const p of ps) { const x = cssComplex(p); if (!x) return null; out.push(x); }
  return out;
}
const elKids = (n) => (n && n.kids) || [];
const sibsOf = (n) => (n.par ? n.par.kids : [n]);
function cssPseudo(n, p, ci) {
  const nm = p.name;
  const sib = sibsOf(n);
  const ix = sib.indexOf(n);
  if (nm === 'first-child') return ix === 0;
  if (nm === 'last-child') return ix === sib.length - 1;
  if (nm === 'only-child') return sib.length === 1;
  if (nm === 'first-of-type' || nm === 'last-of-type' || nm === 'only-of-type') {
    const same = sib.filter((x) => x.tag === n.tag);
    return nm === 'first-of-type' ? same[0] === n : nm === 'last-of-type' ? same[same.length - 1] === n : same.length === 1;
  }
  if (p.nth) {
    const list = /of-type/.test(nm) ? sib.filter((x) => x.tag === n.tag) : sib;
    const pos = /last/.test(nm) ? list.length - list.indexOf(n) : list.indexOf(n) + 1;
    const [a, b] = p.nth;
    if (a === 0) return pos === b;
    return (pos - b) / a >= 0 && Number.isInteger((pos - b) / a);
  }
  if (nm === 'empty') return !n.kids.length && !n.text;
  if (nm === 'root') return n.tag === 'html';
  if (nm === 'not') return !p.list.some((sel) => cssMatch(n, sel, ci));
  if (nm === 'is' || nm === 'where') return p.list.some((sel) => cssMatch(n, sel, ci));
  if (nm === 'has') {
    const pool = [];
    if (p.rel === '>') pool.push(...n.kids);
    else if (p.rel === '+' || p.rel === '~') { const s2 = sibsOf(n).slice(ix + 1); pool.push(...(p.rel === '+' ? s2.slice(0, 1) : s2)); }
    else { const w = (x) => x.kids.forEach((k) => { pool.push(k); w(k); }); w(n); }
    return pool.some((x) => p.list.some((sel) => cssMatch(x, sel, ci)));
  }
  const form = { button: 1, input: 1, select: 1, textarea: 1, option: 1 };
  if (nm === 'checked') return n.attr('checked') != null || (n.tag === 'option' && n.attr('selected') != null);
  if (nm === 'disabled') return !!form[n.tag] && n.attr('disabled') != null;
  if (nm === 'enabled') return !!form[n.tag] && n.attr('disabled') == null;
  if (nm === 'link' || nm === 'any-link') return n.tag === 'a' && n.attr('href') != null;
  if (nm === 'scope') return n.tag === 'html';
  if (nm === 'defined') return true;
  return false; // :hover, :focus, :active … — на статичной странице ничего
}
function cssCompMatch(n, c, ci) {
  if (c.pe) return false;
  const eq = (a, b) => (ci ? String(a).toLowerCase() === String(b).toLowerCase() : a === b);
  if (c.tag && c.tag !== '*' && n.tag !== c.tag) return false;
  for (const id of c.ids) if (!n.id || !eq(n.id, id)) return false;
  for (const k of c.cls) if (!n.cls.some((x) => eq(x, k))) return false;
  for (const at of c.attrs) {
    const v = n.attr(at.name);
    if (v == null) return false;
    if (!at.op) continue;
    const a = at.ci || ci ? v.toLowerCase() : v, b = at.ci || ci ? at.val.toLowerCase() : at.val;
    if (at.op === '=' && a !== b) return false;
    if (at.op === '~=' && a.split(/\s+/).indexOf(b) < 0) return false;
    if (at.op === '|=' && !(a === b || a.indexOf(b + '-') === 0)) return false;
    if (at.op === '^=' && !(b && a.indexOf(b) === 0)) return false;
    if (at.op === '$=' && !(b && a.slice(-b.length) === b)) return false;
    if (at.op === '*=' && !(b && a.indexOf(b) >= 0)) return false;
  }
  for (const p of c.ps) if (!cssPseudo(n, p, ci)) return false;
  return true;
}
function cssMatchAt(n, sel, k, ci) {
  if (!cssCompMatch(n, sel.parts[k], ci)) return false;
  if (k === 0) return true;
  const comb = sel.combs[k - 1];
  if (comb === '>') return !!n.par && cssMatchAt(n.par, sel, k - 1, ci);
  if (comb === ' ') { for (let p = n.par; p; p = p.par) if (cssMatchAt(p, sel, k - 1, ci)) return true; return false; }
  const sib = sibsOf(n);
  const ix = sib.indexOf(n);
  if (comb === '+') return ix > 0 && cssMatchAt(sib[ix - 1], sel, k - 1, ci);
  for (let j = ix - 1; j >= 0; j -= 1) if (cssMatchAt(sib[j], sel, k - 1, ci)) return true;
  return false;
}
const cssMatch = (n, sel, ci) => cssMatchAt(n, sel, sel.parts.length - 1, ci);
// Поиск: root — узел или null (весь документ). → { found: [узлы], scan: [номера проверенных] }; first — до первого.
// Узлы для поиска по всему документу: по умолчанию все узлы index.html; в прогоне со вставкой (Урок 32) — те, что в дереве сейчас.
const domPool = (pg) => { if (!JE_EXT.w9) return pg.nodes; const a = []; const w = (x) => { a.push(x); x.kids.forEach(w); }; w(pg.html); return a; };
function domQuery(page, root, sel, first, ci) {
  const list = typeof sel === 'string' ? cssList(sel) : sel;
  if (!list) return null;
  const pool = root ? [] : domPool(page); // Урок 32: domPool — живое дерево, если страницу правят (JE_EXT.w9)
  if (root) { const w = (x) => x.kids.forEach((k) => { pool.push(k); w(k); }); w(root); }
  const found = [], scan = [];
  for (const n of pool) {
    scan.push(n.ix);
    if (list.some((s) => cssMatch(n, s, ci))) { found.push(n); if (first) break; }
  }
  return { found, scan };
}
// Нашёл бы селектор элемент без учёта регистра (для причины «буквы должны совпадать»)?
const domFindCi = (page, sel) => { const r = domQuery(page, null, sel, true, true); return r && r.found.length ? r.found[0] : null; };

// ── ПОДКЛЮЧЕНИЕ К ЯДРУ (JE_EXT объявлен в jsengine-core.jsx) ─────────────────
const DOM_CTORS = { Document: 1, Window: 1, Element: 1, HTMLElement: 1, Node: 1, NodeList: 1, HTMLCollection: 1 };
const DOM_DOC_M = { querySelector: 1, querySelectorAll: 1, getElementById: 1, getElementsByClassName: 1, getElementsByTagName: 1, getElementsByName: 1 };
const DOM_EL_M = { querySelector: 1, querySelectorAll: 1, getElementsByClassName: 1, getElementsByTagName: 1 };
const domStr = (v) => jsShow(prim(v));
Object.assign(JE_EXT, {
  page: null,
  log: null,
  ref: (name) => {
    const pg = JE_EXT.page;
    if (!pg) return undefined;
    if (name === 'document') return pg.doc;
    if (name === 'window') return pg.win;
    // Document, Window … в Chrome есть (конструкторы): Document.querySelector — «is not a function», а не «is not defined».
    if (DOM_CTORS[name]) return { $fn: name, $dom: 'fn', ctor: 1 };
    return undefined;
  },
  get: (o, key) => {
    if (o.ctor) return key === 'name' ? o.$fn : undefined;
    const pg = o.page;
    if (o.$dom === 'doc') {
      if (DOM_DOC_M[key]) return { $fn: key, $dom: 'fn', $this: o };
      if (key === 'body') return domEl(pg, pg.body);
      if (key === 'head') return domEl(pg, pg.head);
      if (key === 'documentElement') return domEl(pg, pg.html);
      if (key === 'title') return pg.title.text;
      return undefined;
    }
    if (o.$dom === 'win') return key === 'document' ? pg.doc : key === 'console' ? { $console: 1 } : key === 'Math' ? { $math: 1 } : undefined;
    if (o.$dom === 'el') {
      const n = o.n;
      if (DOM_EL_M[key]) return { $fn: key, $dom: 'fn', $this: o };
      if (key === 'id') return n.id;
      if (key === 'className') return n.cls.join(' ');
      if (key === 'tagName') return n.tag.toUpperCase();
      if (key === 'textContent' || key === 'innerText') return domText(n);
      if (key === 'children') return domList(pg, 'HTMLCollection', n.kids);
      if (key === 'parentElement') return n.par ? domEl(pg, n.par) : null;
      if (key === 'src' || key === 'alt' || key === 'href' || key === 'type' || key === 'value' || key === 'placeholder') { const v = n.attr(key); return v == null ? '' : v; }
      return undefined;
    }
    if (o.$dom === 'list') {
      if (key === 'length') return o.items.length;
      if (/^\d+$/.test(String(key))) return o.items[Number(key)];
      if (key === 'item' || (key === 'forEach' && o.kind === 'NodeList')) return { $fn: key, $dom: 'fn', $this: o };
      return undefined;
    }
    return undefined;
  },
  call: (ctx, f, vals, line, nodeSrc) => {
    if (f.ctor) throw rtErr("TypeError: Failed to construct '" + f.$fn + "': Please use the 'new' operator, this DOM object constructor cannot be called as a function.");
    const o = f.$this, nm = f.$fn, pg = o.page;
    const on = o.$dom === 'doc' ? 'Document' : 'Element';
    const need = () => { if (!vals.length) throw rtErr("TypeError: Failed to execute '" + nm + "' on '" + on + "': 1 argument required, but only 0 present."); };
    if (o.$dom === 'list') {
      if (nm === 'item') { const r = o.items[Number(prim(vals[0])) || 0] || null; ctx.rec(r); return r; }
      const cb = vals[0];
      if (!isFnV(cb)) throw rtErr("TypeError: Failed to execute 'forEach' on 'NodeList': parameter 1 is not of type 'Function'.");
      o.items.slice().forEach((el, j) => { const svR = ctx.recs; ctx.recs = []; try { callFn(ctx, cb, [el, j, o], line, { cbOf: 'forEach', item: j }); } finally { ctx.recs = svR; } });
      ctx.rec(undefined);
      return undefined;
    }
    if (nm === 'querySelector' || nm === 'querySelectorAll') {
      need();
      const sel = domStr(vals[0]);
      if (sel === '') throw rtErr("SyntaxError: Failed to execute '" + nm + "' on '" + on + "': The provided selector is empty.");
      const r = domQuery(pg, o.$dom === 'doc' ? null : o.n, sel, nm === 'querySelector');
      if (!r) throw rtErr("SyntaxError: Failed to execute '" + nm + "' on '" + on + "': '" + sel + "' is not a valid selector.");
      const res = nm === 'querySelector' ? (r.found.length ? domEl(pg, r.found[0]) : null) : domList(pg, 'NodeList', r.found);
      if (JE_EXT.log) JE_EXT.log.push({ st: ctx.steps.length, line, m: nm, sel, scan: r.scan, found: nm === 'querySelector' ? (r.found.length ? r.found[0].ix : null) : r.found.map((x) => x.ix) });
      ctx.rec(res);
      return res;
    }
    need();
    const arg = domStr(vals[0]);
    const pool = o.$dom === 'doc' ? domPool(pg) : (() => { const a = []; const w = (x) => x.kids.forEach((k) => { a.push(k); w(k); }); w(o.n); return a; })();
    let res;
    if (nm === 'getElementById') res = domEl(pg, pool.find((n) => n.id === arg) || null);
    else if (nm === 'getElementsByClassName') { const ks = arg.split(/\s+/).filter(Boolean); res = domList(pg, 'HTMLCollection', ks.length ? pool.filter((n) => ks.every((k) => n.cls.indexOf(k) >= 0)) : []); } else if (nm === 'getElementsByTagName') { const t = arg.toLowerCase(); res = domList(pg, 'HTMLCollection', pool.filter((n) => t === '*' || n.tag === t)); } else res = domList(pg, 'NodeList', pool.filter((n) => n.attr('name') === arg));
    ctx.rec(res);
    return res;
  },
  // Консоль: верх (top) — элемент целиком, внутри массива — ярлык (как предпросмотр Chrome).
  show: (v, top) => {
    if (v.$dom === 'el') return top ? domOuter(v.n) : domLabel(v.n);
    if (v.$dom === 'doc') return '#document';
    if (v.$dom === 'win') return 'Window';
    if (v.$dom === 'list') return top ? v.kind + (v.items.length ? '(' + v.items.length + ')' : '') + ' [' + v.items.map((x) => domLabel(x.n)).join(', ') + ']' : v.kind + '(' + v.items.length + ')';
    return String(v);
  },
  // «Расчёт»: document.querySelector("#start") → button#start
  label: (v) => (v.$dom === 'el' ? domLabel(v.n) : v.$dom === 'list' ? v.kind + '(' + v.items.length + ')' : v.$dom === 'doc' ? 'document' : 'window')
});
const DOM_RESTRICTED = { document: 1, window: 1, location: 1, top: 1 };
// Первый недопустимый знак кода вне строк и комментариев: «#имя» (личное поле класса) — { name, ln }; иное — null.
function domPrivateField(lines) {
  let q = null, blk = false;
  for (let ln = 0; ln < lines.length; ln += 1) {
    const s = JS_Q(lines[ln]);
    if (q && q !== '`') return null;
    for (let j = 0; j < s.length; j += 1) {
      const c = s[j];
      if (blk) { if (c === '*' && s[j + 1] === '/') { blk = false; j += 1; } continue; }
      if (q) { if (c === '\\') { j += 1; continue; } if (c === q) q = null; continue; }
      if (c === '/' && s[j + 1] === '/') break;
      if (c === '/' && s[j + 1] === '*') { blk = true; j += 1; continue; }
      if (c === '"' || c === "'" || c === '`') { q = c; continue; }
      if (/[\s\w$.,;:(){}[\]+\-*/%=!<>&|^~?]/.test(c) || /\p{L}/u.test(c)) continue;
      if (c === '#') { const m = /^#([A-Za-z_$][\w$]*)/.exec(s.slice(j)); return m ? { name: '#' + m[1], ln: ln + 1 } : null; }
      return null;
    }
  }
  return null;
}
// Выполнить скрипт на странице page (domPage). Как jsTrace, плюс у шагов scan / found, tr.dom — журнал поисков, tr.page.
function domTrace(lines, page, file, opts) {
  const f = file || 'script.js';
  let prog = null;
  try { prog = jsParse(jsTokens(lines), Math.max(1, lines.length)); } catch (e) { prog = null; }
  if (prog && !dupCheck(prog)) {
    const bad = prog.find((s) => s.k === 'decl' && s.kind !== 'var' && DOM_RESTRICTED[s.name]);
    if (bad) return { items: [{ type: 'err', text: "Uncaught SyntaxError: Identifier '" + bad.name + "' has already been declared", line: bad.ln, file: f, st: 0 }], steps: [], mem: [], n: 0, syn: true, fns: [], timers: [], dom: [], page };
  }
  JE_EXT.page = page; JE_EXT.log = [];
  let tr, log;
  try { tr = jsTrace(lines, f, opts); } finally { log = JE_EXT.log; JE_EXT.page = null; JE_EXT.log = null; }
  if (tr.syn && tr.items[0] && /Invalid or unexpected token$/.test(tr.items[0].text)) {
    const pf = domPrivateField(lines);
    if (pf) tr.items[0] = Object.assign({}, tr.items[0], { text: "Uncaught SyntaxError: Private field '" + pf.name + "' must be declared in an enclosing class", line: pf.ln });
  }
  (log || []).forEach((e) => {
    let j = e.st;
    while (j < tr.steps.length && !(tr.steps[j].line === e.line && tr.steps[j].call == null && tr.steps[j].ret == null)) j += 1;
    if (j >= tr.steps.length) j = Math.min(e.st, tr.steps.length - 1);
    if (j < 0) return;
    const s = tr.steps[j];
    s.dom = (s.dom || []).concat([e]);
    s.scan = e.scan; s.found = e.found; s.sel = e.sel;
  });
  tr.dom = log || [];
  tr.page = page;
  return tr;
}
const domRun = (lines, page, file, opts) => domTrace(lines, page, file, opts).items;
// Значение коробки name после всей программы (или undefined, если коробки нет).
const domBox = (tr, name) => { const b = memVal(tr, name); return b ? b.val : undefined; };

// ── ВИД (React) ──────────────────────────────────────────────────────────────
Object.assign(JE_UI, {
  elType: L3('element', 'элемент', 'element'),
  nullType: L3('hech narsa', 'ничего', 'nothing')
});
// Строка HTML в редакторе: теги, атрибуты, текст (цвета — как htmlTag урока 1: j1-tb, j1-tn, j1-an, j1-av).
function domParts(text) {
  const out = [];
  const re = /(<\/?)([A-Za-z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*)(>)|([^<]+)/g;
  let m, k = 0;
  while ((m = re.exec(String(text)))) {
    if (m[5] != null) { out.push(<span key={'x' + (k += 1)} className="je-htxt">{m[5]}</span>); continue; }
    out.push(<span key={'a' + (k += 1)} className="j1-tb">{m[1]}</span>, <span key={'b' + (k += 1)} className="j1-tn">{m[2]}</span>);
    const are = /(\s+)([^\s=/>"']+)(?:(\s*=\s*)("[^"]*"|'[^']*'|[^\s>"']+))?|(\s*\/)/g;
    let a;
    while ((a = are.exec(m[3]))) {
      if (a[5]) { out.push(<span key={'s' + (k += 1)} className="j1-tb">{a[5].trim()}</span>); continue; }
      out.push(' ', <span key={'n' + (k += 1)} className="j1-an">{a[2]}</span>);
      if (a[4] != null) out.push(<span key={'e' + (k += 1)} className="j1-tb">=</span>, <span key={'v' + (k += 1)} className="j1-av">{a[4]}</span>);
    }
    out.push(<span key={'c' + (k += 1)} className="j1-tb">{m[4]}</span>);
  }
  return out;
}
// Видимый ход поиска: узлы body и строка свёрнутого head ('fold'); html и body строк не имеют.
function domScanVis(page, scan) {
  const out = [];
  (scan || []).forEach((ix) => {
    const n = page.nodes[ix];
    if (!n) return;
    const v = n.ln != null ? ix : n.tag === 'head' || n.tag === 'title' ? 'fold' : null;
    if (v != null && out[out.length - 1] !== v) out.push(v);
  });
  return out;
}
// index.html из модели: строка свёрнутого head, строки body; scanAt — где сейчас полоса поиска, found — найденный узел.
function HtmlPane({ page, scanAt, found, newLn, cls, lit }) {
  const fd = found != null ? page.nodes[found] : null;
  const foldHit = fd && (fd.tag === 'head' || fd.tag === 'title');
  const rows = [codeLine('hf', [<span key="f" className="je-fold">{'<head>…</head>'}</span>], { d: 0, cls: 'j1-line je-hrow je-foldrow' + (scanAt === 'fold' ? ' je-scan' : '') + (foldHit ? ' je-found' : '') })];
  page.lines.forEach((t, i) => {
    const n = page.nodes.find((x) => x.ln === i && x.par && x.par.ln !== i);
    const c = (n && scanAt === n.ix ? ' je-scan' : '') + (n && found === n.ix ? ' je-found' : '') + (n && lit != null && lit === n.ix ? ' je-lit' : '') + (newLn && newLn.indexOf(i) >= 0 ? ' is-new j7-newl' : '');
    rows.push(codeLine('h' + i, domParts(String(t).trim()), { d: Math.floor((/^ */.exec(t)[0].length) / 2), cls: 'j1-line je-hrow' + c }));
  });
  return <KzCode lines={rows} cls={'kz-code-sm je-html' + (cls ? ' ' + cls : '')} />;
}
// Страница из модели. st: { scanAt, found, target, chosen, ok, bad }; onPick(ix) — нажатие элемента (Predict нажатием);
// imgOf(node) — картинка для src; labels: { target: L3 } — ярлык пунктира.
function DomPage({ page, st, onPick, imgOf, labels, cls }) {
  const pick = usePick();
  const S = st || {};
  const fd = S.found != null ? page.nodes[S.found] : null;
  const pageHit = fd && (fd.tag === 'html' || fd.tag === 'body');
  const chip = (n) => {
    const out = [];
    if (S.found === n.ix) out.push(<span key="fc" className="je-tag kz-a-pop">{domLabel(n)}</span>);
    if (S.target === n.ix && labels && labels.target && S.found !== n.ix) out.push(<span key="tc" className="je-ttag">{pick(labels.target)}</span>);
    return out;
  };
  const stateCls = (n) => ' je-el' + (S.scanAt === n.ix ? ' is-scan' : '') + (S.found === n.ix ? ' is-found' : '') + (S.target === n.ix ? ' is-target' : '')
    + (S.chosen === n.ix ? ' is-chosen' : '') + (S.ok === n.ix ? ' is-ok' : '') + (S.bad === n.ix ? ' is-bad' : '') + (S.led === n.ix ? ' is-led' : '') + (onPick ? ' is-pick' : '');
  const tap = (n) => (onPick ? (e) => { e.preventDefault(); onPick(n.ix); } : undefined);
  const inline = { button: 1, img: 1, a: 1, span: 1, input: 1, b: 1, i: 1 };
  const el = (n) => {
    const key = 'n' + n.ix;
    const props = { className: (n.cls.length ? n.cls.join(' ') + ' ' : '') + 'je-t-' + n.tag + stateCls(n), 'data-ix': n.ix, 'data-k': n.id || n.cls[0] || n.tag };
    if (n.tag === 'img') {
      const src = n.attr('src') || '';
      const im = imgOf ? imgOf(n) : null;
      return <span key={key} {...props} role={onPick ? 'button' : undefined} onClick={tap(n)} title={src}>{im || <span className="je-broken">{n.attr('alt') || ''}</span>}</span>;
    }
    const kids = n.kids.length ? group(n.kids) : null;
    if (n.tag === 'button') return <button key={key} {...props} type="button" onClick={tap(n)} tabIndex={onPick ? 0 : -1}>{n.text}{kids}</button>;
    const Tag = /^(h[1-6]|p|div|span|ul|ol|li|a|section|header|footer|main|nav|label|b|i)$/.test(n.tag) ? n.tag : 'div';
    const block = !inline[n.tag];
    return <Tag key={key} {...props} onClick={tap(n)} role={onPick ? 'button' : undefined}>{block ? <span className="je-tx">{n.text}{kids}</span> : <>{n.text}{kids}</>}{block ? chip(n) : null}</Tag>;
  };
  // Подряд стоящие строчные элементы (кнопки, картинки) — в один ряд, как в браузере; ярлык найденного — в конце своего ряда.
  function group(list) {
    const rows = [];
    list.forEach((n) => {
      const last = rows[rows.length - 1];
      if (inline[n.tag] && last && last.inl) last.items.push(n);
      else rows.push({ inl: !!inline[n.tag], items: [n] });
    });
    return rows.map((r, i) => (r.inl ? (
      <div key={'r' + i + ':' + r.items[0].ix} className="je-row">{r.items.map(el)}{r.items.map(chip)}</div>
    ) : el(r.items[0])));
  }
  return (
    <div className={'je-page' + (pageHit ? ' is-found-page' : '') + (cls ? ' ' + cls : '')} translate="no">
      {group(page.body.kids)}
      {pageHit ? <span className="je-tag je-ptag kz-a-pop">{domLabel(fd)}</span> : null}
    </div>
  );
}
// Консоль Chrome со страницей: элемент — раскраской Elements, null — серым; строка найденного элемента светится.
function DomConsole({ items, empty, found, cls }) {
  const pick = usePick();
  const list = items || [];
  const ref = useRef(null);
  useEffect(() => { const el = ref.current; if (el) el.scrollTop = el.scrollHeight; }, [list.length, list.map((x) => x.text).join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className={'j1-con je-con' + (cls ? ' ' + cls : '')} translate="no" aria-live="polite">
      <div className="j1-con-tabs"><span>{J1W.elements}</span><b>{J1W.console}</b><span>{J1W.sources}</span><i aria-hidden="true">⋮</i></div>
      <div className="j1-con-list" ref={ref}>
        {list.map((x, i) => {
          const one = x.type === 'log' && x.vals && x.vals.length === 1 ? x.vals[0] : undefined;
          const isEl = isDomEl(one);
          return (
            <div key={i} className={'j1-con-row is-' + x.type + (isEl ? ' je-crow' : '') + (isEl && found != null && one.n.ix === found ? ' is-found' : '') + ' kz-a-drop'} style={{ '--dl': (i * 0.12) + 's' }}>
              {x.type === 'err' ? <i className="j1-con-x" aria-hidden="true">×</i> : null}
              <span className={'j1-con-t' + (x.num ? ' is-num' : '') + (one === null ? ' je-null' : '')}>{isEl ? domParts(x.text) : x.type === 'err' ? noOrphan(x.text) : x.text}</span>
              <em>{(x.file || 'script.js') + ':' + x.line}</em>
            </div>
          );
        })}
        {!list.length && empty ? <div className="j1-con-empty">{pick(empty)}</div> : null}
      </div>
    </div>
  );
}
// Окно Chrome: страница сверху, консоль снизу (как DevTools).
function DomWin({ title, children, items, empty, found, cls }) {
  return (
    <PaperBrowser title={title} url="index.html" cls={'c1-br j1-br je-br has-con' + (cls ? ' ' + cls : '')}>
      <div className="j1-win je-win">
        <div className="j1-pagearea je-pagearea">{children}</div>
        <DomConsole items={items} empty={empty} found={found} />
      </div>
    </PaperBrowser>
  );
}
// «Память»: коробка-элемент — ярлык DevTools и синяя рамка, подпись JE_UI.elType; коробка null — серая, подпись JE_UI.nullType.
function DomMem({ mem, lit, cls }) {
  const pick = usePick();
  const list = (mem || []).filter((b) => !b.fr);
  return (
    <div className={'j2-mem je-dmem' + (cls ? ' ' + cls : '')} translate="no">
      <div className="j2-mem-h"><i aria-hidden="true" />{pick(UI.mem)}</div>
      <div className="j2-mem-row">
        {list.map((b) => {
          if (isDomEl(b.val) || b.val === null) {
            const el = isDomEl(b.val);
            return (
              <div key={b.name} className={'j2-box j3-box je-elbox' + (el ? ' is-el' : ' is-null') + (b.nw ? ' is-new' : '') + (b.ch ? ' is-ch' : '') + (lit === b.name ? ' is-lit' : '')}>
                <span className="j2-box-n">{b.kind === 'const' ? J2_LOCK : null}{b.name}</span>
                <b key={el ? 'e' + b.val.n.ix : 'null'} className="j2-box-v">{el ? domLabel(b.val.n) : 'null'}</b>
                <span className="j3-type">{pick(el ? JE_UI.elType : JE_UI.nullType)}</span>
                {b.kind !== 'global' && b.kind !== 'let' ? <em>{b.kind}</em> : null}
              </div>
            );
          }
          return <JeBox key={b.name} b={b} lit={lit} />;
        })}
        {!list.length ? <span className="j2-mem-empty">{pick(UI.memEmpty)}</span> : null}
      </div>
    </div>
  );
}
// Вид шага с поиском: пока идёт полоса поиска (s ≥ 0), «Память» и консоль — как до строки; потом — найденный узел.
function domView(T, k, s) {
  const A = traceView(T, k);
  const page = T.page;
  const step = A.step;
  const vis = step && page && step.scan ? domScanVis(page, step.scan) : [];
  if (s != null && s >= 0 && vis.length && k <= T.n) {
    const P = traceView(T, Math.max(0, k - 1));
    return Object.assign({}, A, { mem: k > 1 ? P.mem : [], shown: P.shown, scanAt: vis[Math.min(s, vis.length - 1)], scanning: true, found: null });
  }
  let found = null;
  const steps = T.steps || [];
  for (let j = 0; j < A.k; j += 1) if (steps[j].dom) found = steps[j].found;
  return Object.assign({}, A, { found, scanning: false, scanAt: null });
}
// Ход выполнения с полосой поиска: шаг с поиском держится, пока полоса не пройдёт по всем проверенным строкам.
function useDomAnim(tr, key, ms, scanMs) {
  const T = tr || { items: [], steps: [], n: 0 };
  const sig = (key != null ? key + '#' : '') + T.n + '|' + T.items.map((x) => x.type + ':' + x.line + ':' + x.text).join('|') + '|' + (T.steps || []).map((x) => x.line + ':' + (x.found == null ? '' : x.found)).join(',');
  const [st, setSt] = useState({ k: 99999, s: -1 });
  useEffect(() => {
    if (!tr || !T.n || T.syn || reduceMotion()) { setSt({ k: 99999, s: -1 }); return undefined; }
    let alive = true;
    const tms = [];
    const later = (f, t) => tms.push(setTimeout(() => { if (alive) f(); }, t));
    let k = 0;
    setSt({ k: 0, s: -1 });
    const next = () => {
      k += 1;
      if (k > T.n) { setSt({ k: 99999, s: -1 }); return; }
      const step = T.steps[k - 1];
      const vis = step && step.scan && T.page ? domScanVis(T.page, step.scan) : [];
      if (!vis.length) { setSt({ k, s: -1 }); later(next, ms || 560); return; }
      let i = 0;
      const tick = () => { if (i < vis.length) { setSt({ k, s: i }); i += 1; later(tick, scanMs || 230); } else { setSt({ k, s: -1 }); later(next, ms || 560); } };
      tick();
    };
    later(next, 120);
    return () => { alive = false; tms.forEach(clearTimeout); };
  }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps
  return domView(T, st.k > T.n ? 99999 : st.k, st.s);
}

// Начало отрезка после последнего «страница открылась заново» (Урок 30, dom8.part.jsx): состояние страницы и слушатели считаются с него.
function dom8From(T, k) {
  const st = (T && T.steps) || [];
  for (let x = Math.min(k, st.length) - 1; x >= 0; x -= 1) if (st[x].reload8) return x;
  return 0;
}
