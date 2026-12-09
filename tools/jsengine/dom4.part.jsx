// =============================================================================
// ОБЩИЙ УЧЕБНЫЙ ДВИЖОК JAVASCRIPT — СЛОЙ DOM, ЧАСТЬ 4: классы и вид элемента (Урок 26 «Меняем классы и вид», 07.12.2026; основа Урока 27).
// Подключается в исходнике урока меткой FILE сразу после ../jsengine/dom3.part.jsx; CSS — ../jsengine/dom4.css после dom3.css.
// Решение: docs/resheniya-js/urok-26/03 (п. 5) поверх слоёв Уроков 23–25. Эталон — Chrome.
//
// Что умеет (только в прогоне domTrace4; без него слои Уроков 23–25 ведут себя, как раньше):
//   · el.classList — DOMTokenList как в Chrome: add / remove (несколько имён), toggle(t[, force]), contains, replace, item, length,
//     value, [i]; повтор add и remove отсутствующего — без изменений; "" — SyntaxError «The token provided must not be empty.»,
//     пробельный знак — InvalidCharacterError; el.classList = "x" и classList.value = "x" заменяют весь class; пустой набор — class="";
//     console.log(el.classList) → DOMTokenList(2) ['level', 'active', value: 'level active'];
//   · el.className — чтение и запись строки целиком;
//   · el.style — CSSStyleDeclaration на style вспомогательного элемента документа createHTMLDocument (стандартный режим): приём значения
//     и сериализация (background-color: gold;) — как в Chrome; непринятое — молча, у события ignored; "" и null убирают свойство;
//     style["background-color"], cssText, el.style = "…", setProperty, removeProperty, getPropertyValue; неизвестное имя — своё
//     свойство без вида; известность имени — «имя in style» с учётом регистра. В Node хозяин стиля подставляется: JE_EXT.styleDoc;
//   · модель страницы и index.html не меняются: у шага записи domSet4 { ix, label (до шага), what: 'class' | 'style.<имя>' | 'style',
//     val, ignored, oldC, c, s, ord } (и domSets4); состояние после первых k шагов — dom4At(tr, k) { ix: { c, s, ord } };
//   · console.log(el) — элемент с текущими class и style; ярлыки (Hisob, «Память», консоль) — по текущим классам, имена через CSS.escape
//     (button.level.\.active);
//   · вид: DomFrame — честная страница в iframe srcdoc с <!DOCTYPE html> и style.css урока (рамки и ярлыки — атрибутами data-j*),
//     DomEls — вкладка Elements (is-new / is-old), CssPane — style.css с подсветкой правил, HtmlPane4 — index.html со строкой link,
//     DomWin4 — окно Chrome: страница и DevTools (Elements | Konsol).
// Ограничения: querySelector ищет по классам из index.html (классы, добавленные в прогоне, поиск не видит); classList.forEach и
// перебор for…of не повторяются; специфичность в CssPane — для простых селекторов (тег, .class, #id).
// =============================================================================
const DOM4_GET0 = JE_EXT.get, DOM4_SET0 = JE_EXT.set, DOM4_CALL0 = JE_EXT.call, DOM4_SHOW0 = JE_EXT.show, DOM4_LABEL0 = JE_EXT.label;
let DOM4_DOC = null;
const dom4Doc = () => JE_EXT.styleDoc || DOM4_DOC || (DOM4_DOC = typeof document !== 'undefined' && document.implementation ? document.implementation.createHTMLDocument('') : null);
const dom4Probe = () => { const d = dom4Doc(); if (!d) return null; if (!d.__p) d.__p = d.createElement('div'); d.__p.removeAttribute('style'); return d.__p; };
const dom4Own = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
const dom4Toks = (s) => { const o = []; String(s == null ? '' : s).split(/[\t\n\f\r ]+/).forEach((t) => { if (t && o.indexOf(t) < 0) o.push(t); }); return o; };
const dom4Esc = (t) => { let s = ''; for (let i = 0; i < t.length; i += 1) { const c = t[i]; if (i === 0 && /\d/.test(c)) s += '\\3' + c + ' '; else if (/[\w-]/.test(c) || c.charCodeAt(0) >= 128) s += c; else s += '\\' + c; } return s; };
const dom4Cls = (W, n) => (W && W.c && dom4Own(W.c, n.ix) ? W.c[n.ix] : n.attr('class'));
const dom4Label = (W, n) => n.tag + (n.id ? '#' + n.id : '') + dom4Toks(dom4Cls(W, n)).map((t) => '.' + dom4Esc(t)).join('');
function dom4H(W, n) {
  if (!W.h) W.h = {};
  if (!dom4Own(W.h, n.ix)) {
    const d = dom4Doc();
    let h = null;
    if (d) { h = d.createElement('div'); const s0 = n.attr('style'); if (s0 != null) h.setAttribute('style', s0); }
    W.h[n.ix] = h;
  }
  return W.h[n.ix];
}
const dom4Css = (W, n) => { const h = dom4H(W, n); return h ? h.getAttribute('style') : n.attr('style'); };
const dom4Known = (key) => { if (key === 'cssText') return true; const p = dom4Probe(); return !!p && key in p.style && typeof p.style[key] === 'string'; };
// Значения-обёртки: одно на элемент и прогон (el.classList === el.classList).
function dom4Obj(W, el, kind) {
  const m = kind === 'cl' ? (W.clm || (W.clm = new Map())) : (W.stm || (W.stm = new Map()));
  let o = m.get(el);
  if (!o) {
    o = kind === 'cl'
      ? { $dom: 'cl', el, toString: () => dom4Cls(W, el.n) || '', toJSON: () => 'cl#' + el.n.ix }
      : { $dom: 'st', el, toString: () => '[object CSSStyleDeclaration]', toJSON: () => 'st#' + el.n.ix };
    m.set(el, o);
  }
  return o;
}
// Событие записи: состояние элемента после записи (c — class, s — style, ord — порядок добавленных атрибутов).
function dom4Ev(ctx, W, n, lab, what, val, ignored, oldC) {
  const ix = n.ix;
  if (!W.ord) W.ord = {};
  const o = W.ord[ix] || (W.ord[ix] = []);
  const c = dom4Cls(W, n), s = dom4Css(W, n);
  if (n.attr('class') == null && c != null && o.indexOf('class') < 0) o.push('class');
  if (n.attr('style') == null && s != null && o.indexOf('style') < 0) o.push('style');
  W.sets.push({ st: ctx.steps.length, line: ctx.cur, ix, label: lab, what, val, ignored: !!ignored, oldC, c, s, ord: o.slice() });
}
function dom4SetC(ctx, W, n, raw, lab, val) {
  const old = dom4Cls(W, n);
  W.c[n.ix] = raw;
  if (raw !== old) dom4Ev(ctx, W, n, lab, 'class', val == null ? raw : val, false, old);
}
// Обновление набора (DOMTokenList «update steps»): без атрибута и с пустым набором — ничего.
const dom4Upd = (ctx, W, n, toks, lab) => { if (dom4Cls(W, n) == null && !toks.length) return; dom4SetC(ctx, W, n, toks.join(' '), lab); };
function dom4Tok(m, t) {
  if (t === '') throw rtErr("SyntaxError: Failed to execute '" + m + "' on 'DOMTokenList': The token provided must not be empty.");
  if (/[\t\n\f\r ]/.test(t)) throw rtErr("InvalidCharacterError: Failed to execute '" + m + "' on 'DOMTokenList': The token provided ('" + t + "') contains HTML space characters, which are not valid in tokens.");
  return t;
}
const dom4Need = (m, on, k, n) => { if (n < k) throw rtErr("TypeError: Failed to execute '" + m + "' on '" + on + "': " + k + ' argument' + (k > 1 ? 's' : '') + ' required, but only ' + n + ' present.'); };
function dom4StyleSet(ctx, W, n, key, v, how, pr) {
  const h = dom4H(W, n);
  const lab = dom4Label(W, n);
  const before = h ? h.getAttribute('style') : n.attr('style');
  const s = v === null ? '' : domStr(v);
  let ignored = false, what = 'style.' + key;
  if (how === 'css') { what = 'style'; if (h) h.style.cssText = s; } else {
    if (h) { if (how === 'set') h.style.setProperty(key, s, pr || ''); else h.style[key] = s; }
    if (s !== '') { const p = dom4Probe(); if (p) { if (how === 'set') p.style.setProperty(key, s, pr || ''); else p.style[key] = s; ignored = !p.style.cssText; } }
  }
  const after = h ? h.getAttribute('style') : before;
  if (after !== before || ignored) dom4Ev(ctx, W, n, lab, what, s, ignored);
}
const dom4Q = (t) => chromeQ(String(t));
Object.assign(JE_UI, { styleIgnored: L3('brauzer qabul qilmadi', 'браузер не принял', 'not accepted by the browser') });
Object.assign(JE_EXT, {
  w4: null,
  get: (o, key) => {
    const W = JE_EXT.w4;
    if (!W) return DOM4_GET0(o, key);
    if (o.$dom === 'el') {
      const n = o.n;
      if (key === 'classList') return dom4Obj(W, o, 'cl');
      if (key === 'style') return dom4Obj(W, o, 'st');
      if (key === 'className') return dom4Cls(W, n) || '';
      return DOM4_GET0(o, key);
    }
    if (o.$dom === 'cl') {
      const n = o.el.n, toks = dom4Toks(dom4Cls(W, n));
      if (key === 'length') return toks.length;
      if (key === 'value') return dom4Cls(W, n) || '';
      if (/^\d+$/.test(String(key))) return toks[Number(key)];
      if (['add', 'remove', 'toggle', 'contains', 'replace', 'item'].indexOf(key) >= 0) return { $fn: key, $dom: 'fn', $this: o };
      return W.cx && W.cx.get(o) && dom4Own(W.cx.get(o), key) ? W.cx.get(o)[key] : undefined;
    }
    if (o.$dom === 'st') {
      const n = o.el.n, h = dom4H(W, n);
      if (['setProperty', 'getPropertyValue', 'removeProperty', 'getPropertyPriority', 'item'].indexOf(key) >= 0) return { $fn: key, $dom: 'fn', $this: o };
      const sx = W.sx && W.sx[n.ix];
      if (dom4Own(sx, key)) return sx[key];
      if (key === 'length') return h ? h.style.length : 0;
      if (/^\d+$/.test(String(key))) return h ? h.style[Number(key)] : undefined;
      if (dom4Known(key)) return h ? h.style[key] : '';
      return undefined;
    }
    return DOM4_GET0(o, key);
  },
  set: (ctx, o, key, v) => {
    const W = JE_EXT.w4;
    const k = String(key);
    if (W && o.$dom === 'el' && (k === 'className' || k === 'classList')) { const n = o.n; dom4SetC(ctx, W, n, domStr(v), dom4Label(W, n)); return; }
    if (W && o.$dom === 'el' && k === 'style') { dom4StyleSet(ctx, W, o.n, 'cssText', v, 'css'); return; }
    if (W && o.$dom === 'cl') {
      if (k === 'value') { const n = o.el.n; dom4SetC(ctx, W, n, domStr(v), dom4Label(W, n)); return; }
      if (k === 'length' || /^\d+$/.test(k)) return;
      if (!W.cx) W.cx = new Map();
      if (!W.cx.get(o)) W.cx.set(o, {});
      W.cx.get(o)[k] = v;
      return;
    }
    if (W && o.$dom === 'st') {
      const n = o.el.n;
      if (k === 'cssText') { dom4StyleSet(ctx, W, n, k, v, 'css'); return; }
      if (k === 'length' || /^\d+$/.test(k)) return;
      if (dom4Known(k)) { dom4StyleSet(ctx, W, n, k, v); return; }
      if (!W.sx) W.sx = {};
      (W.sx[n.ix] || (W.sx[n.ix] = {}))[k] = v;
      return;
    }
    if (DOM4_SET0) DOM4_SET0(ctx, o, key, v);
  },
  call: (ctx, f, vals, line, nodeSrc) => {
    const W = JE_EXT.w4;
    const o = f && f.$this;
    if (!W || !o || (o.$dom !== 'cl' && o.$dom !== 'st')) return DOM4_CALL0(ctx, f, vals, line, nodeSrc);
    const nm = f.$fn, n = o.el.n;
    const lab = dom4Label(W, n);
    const ret = (r) => { ctx.rec(r); return r; };
    if (o.$dom === 'st') {
      const h = dom4H(W, n);
      dom4Need(nm, 'CSSStyleDeclaration', nm === 'setProperty' ? 2 : nm === 'getPropertyPriority' || nm === 'getPropertyValue' || nm === 'removeProperty' || nm === 'item' ? 1 : 0, vals.length);
      const a = domStr(vals[0]);
      if (nm === 'getPropertyValue') return ret(h ? h.style.getPropertyValue(a) : '');
      if (nm === 'getPropertyPriority') return ret(h ? h.style.getPropertyPriority(a) : '');
      if (nm === 'item') return ret(h ? h.style.item(Number(prim(vals[0])) || 0) : '');
      if (nm === 'removeProperty') { const old = h ? h.style.getPropertyValue(a) : ''; dom4StyleSet(ctx, W, n, a, '', 'set'); return ret(old); }
      dom4StyleSet(ctx, W, n, a, vals[1] === null || vals[1] === undefined ? '' : vals[1], 'set', vals.length > 2 ? domStr(vals[2]) : '');
      return ret(undefined);
    }
    const toks = dom4Toks(dom4Cls(W, n));
    const args = vals.map((x) => domStr(x));
    if (nm === 'item') { dom4Need(nm, 'DOMTokenList', 1, vals.length); const i = Number(prim(vals[0])); return ret(toks[i] == null ? null : toks[i]); }
    if (nm === 'contains') { dom4Need(nm, 'DOMTokenList', 1, vals.length); return ret(toks.indexOf(args[0]) >= 0); }
    if (nm === 'add' || nm === 'remove') {
      args.forEach((t) => dom4Tok(nm, t));
      const out = nm === 'add' ? toks.concat(args.filter((t, j) => toks.indexOf(t) < 0 && args.indexOf(t) === j)) : toks.filter((t) => args.indexOf(t) < 0);
      dom4Upd(ctx, W, n, out, lab);
      return ret(undefined);
    }
    if (nm === 'toggle') {
      dom4Need(nm, 'DOMTokenList', 1, vals.length);
      const t = dom4Tok(nm, args[0]);
      const has = toks.indexOf(t) >= 0;
      const force = vals.length > 1 && vals[1] !== undefined ? !!vals[1] : null;
      if (has && force !== true) { dom4Upd(ctx, W, n, toks.filter((x) => x !== t), lab); return ret(false); }
      if (!has && force !== false) { dom4Upd(ctx, W, n, toks.concat([t]), lab); return ret(true); }
      return ret(has);
    }
    if (nm === 'replace') {
      dom4Need(nm, 'DOMTokenList', 2, vals.length);
      dom4Tok(nm, args[0]); dom4Tok(nm, args[1]);
      if (toks.indexOf(args[0]) < 0) return ret(false);
      const i2 = toks.indexOf(args[1]);
      const first = i2 >= 0 ? Math.min(toks.indexOf(args[0]), i2) : toks.indexOf(args[0]);
      const out = [];
      toks.forEach((t, j) => { if (j === first) out.push(args[1]); else if (t !== args[0] && t !== args[1]) out.push(t); });
      dom4Upd(ctx, W, n, out, lab);
      return ret(true);
    }
    return DOM4_CALL0(ctx, f, vals, line, nodeSrc);
  },
  show: (v, top) => {
    const W = JE_EXT.w4;
    if (v && v.$dom === 'cl') {
      const raw = W ? dom4Cls(W, v.el.n) || '' : '';
      const toks = dom4Toks(raw);
      return top ? 'DOMTokenList' + (toks.length > 1 ? '(' + toks.length + ')' : '') + ' [' + toks.map(dom4Q).concat(['value: ' + dom4Q(raw)]).join(', ') + ']' : 'DOMTokenList(' + toks.length + ')';
    }
    if (v && v.$dom === 'st') return top ? 'CSSStyleDeclaration {…}' : 'CSSStyleDeclaration';
    if (W && v && v.$dom === 'el') {
      const n = v.n;
      if (!top) return dom4Label(W, n);
      const ch = dom4Own(W.c, n.ix) || (W.h && W.h[n.ix] && W.h[n.ix].getAttribute('style') !== n.attr('style'));
      if (ch) {
        const st = { c: dom4Cls(W, n), s: dom4Css(W, n), ord: (W.ord && W.ord[n.ix]) || [] };
        const a = dom4AttrsOf(n, { [n.ix]: st }).map(([x, y]) => ' ' + x + (y == null ? '' : '="' + y + '"')).join('');
        if (DOM_VOID[n.tag]) return '<' + n.tag + a + '>';
        const W3 = JE_EXT.w3;
        const o3 = W3 && W3.tx[n.ix];
        return '<' + n.tag + a + '>' + (o3 ? (o3.kids && o3.kids.length ? '…' : o3.text) : n.kids.length ? '…' : n.text) + '</' + n.tag + '>';
      }
    }
    if (W && v && v.$dom === 'list') {
      const labs = v.items.map((x) => dom4Label(W, x.n));
      if (!top) return v.kind + '(' + labs.length + ')';
      return v.kind + (labs.length > 1 ? '(' + labs.length + ')' : '') + ' [' + labs.join(', ') + ']';
    }
    return DOM4_SHOW0(v, top);
  },
  label: (v) => {
    const W = JE_EXT.w4;
    if (v.$dom === 'cl' || v.$dom === 'st') return dom4Label(W, v.el.n) + (v.$dom === 'cl' ? '.classList' : '.style');
    if (W && v.$dom === 'el') return dom4Label(W, v.n);
    return DOM4_LABEL0(v);
  }
});
// Атрибуты узла с состоянием st { c, s, ord }: class и style — текущие, новые атрибуты — в конце, как в Chrome.
function dom4AttrsOf(n, S) {
  const st = S && S[n.ix];
  if (!st) return n.attrs;
  const out = n.attrs.map(([k, v]) => [k, k === 'class' && st.c != null ? st.c : k === 'style' && st.s != null ? st.s : v]);
  (st.ord || []).forEach((k) => { const v = k === 'class' ? st.c : st.s; if (v != null) out.push([k, v]); });
  return out;
}
// Выполнить скрипт с классами и видом: как domTrace3, плюс domSet4 / domSets4 у шагов и tr.sets4.
function domTrace4(lines, page, file, opts) {
  const W = { c: {}, sets: [] };
  JE_EXT.w4 = W;
  let tr;
  try { tr = domTrace3(lines, page, file, opts); } finally { JE_EXT.w4 = null; }
  W.sets.forEach((e) => {
    let j = e.st;
    while (j < tr.steps.length && !(tr.steps[j].line === e.line && tr.steps[j].call == null && tr.steps[j].ret == null)) j += 1;
    if (j >= tr.steps.length) j = Math.min(e.st, tr.steps.length - 1);
    if (j < 0) return;
    const s = tr.steps[j];
    s.domSets4 = (s.domSets4 || []).concat([e]);
    s.domSet4 = e;
  });
  tr.sets4 = W.sets;
  return tr;
}
// Состояние элементов после первых k шагов: { ix: { c, s, ord } }.
function dom4At(T, k) {
  const S = {};
  ((T && T.steps) || []).slice(dom8From(T, k), k).forEach((s) => (s.domSets4 || []).forEach((e) => { S[e.ix] = { c: e.c, s: e.s, ord: e.ord }; }));
  return S;
}
const dom4W = (S) => { const c = {}; Object.keys(S || {}).forEach((ix) => { c[ix] = S[ix].c; }); return { c }; };
// Классы и style элемента ix после всего прогона (для проверок).
const dom4Final = (tr, ix) => { const n = tr.page.nodes[ix]; const st = dom4At(tr, tr.steps.length)[ix]; return { cls: dom4Toks(st ? st.c : n.attr('class')), raw: st ? st.c : n.attr('class'), css: st ? st.s : n.attr('style') }; };
// «Память»: коробка-элемент и список — по текущим классам (ярлык button.level.active).
function dom4Mem(mem, S) {
  if (!S || !Object.keys(S).length) return mem;
  const elC = (v) => (S[v.n.ix] ? Object.assign({}, v, { n: Object.assign({}, v.n, { cls: dom4Toks(S[v.n.ix].c).map(dom4Esc) }) }) : v);
  return (mem || []).map((b) => (isDomEl(b.val) ? Object.assign({}, b, { val: elC(b.val) }) : isDomList(b.val) ? Object.assign({}, b, { val: Object.assign({}, b.val, { items: b.val.items.map(elC) }) }) : b));
}
// К виду шага (domView3 / useDomAnim3): w4 — состояние элементов, ev4 — записи шага, mem — «Память» с текущими ярлыками.
function dom4Extra(T, A) {
  const c = A.k || 0;
  const k = A.scanning ? Math.max(0, c - 1) : c;
  const S = dom4At(T, k);
  const st = c && T.steps && !A.scanning ? T.steps[c - 1] : null;
  return Object.assign(A, { w4: S, ev4: st && st.domSets4 ? st.domSets4 : null, k4: c, mem: dom4Mem(A.mem, S) });
}
const domView4 = (T, k, s, code) => dom4Extra(T, domView3(T, k, s, code));
function useDomAnim4(tr, key, ms, scanMs, code) {
  const A = useDomAnim3(tr, key, ms, scanMs, code);
  return dom4Extra(tr || { items: [], steps: [], n: 0 }, A);
}
// «Hisob» шага k: запись в страницу кончается шагом «<ярлык до шага>.<что> ← <значение>»; непринятое — с JE_UI.styleIgnored.
function domCalc4(code, tr, k, pick) {
  const st = tr && tr.steps ? tr.steps[k - 1] : null;
  const sv = JE_EXT.w4;
  JE_EXT.w4 = dom4W(dom4At(tr, Math.max(0, k - 1)));
  let s;
  try {
    if (st && st.domSet4) {
      s = calcAt(code, tr, k).slice();
      if (s.length && s[s.length - 1] === 'undefined') s.pop();
      const e = st.domSet4;
      const what = e.what === 'class' ? 'class' : e.what === 'style' ? 'style' : /^style\.[A-Za-z_$][\w$]*$/.test(e.what) ? e.what : 'style[' + dom4Q(e.what.slice(6)) + ']';
      s.push(e.label + '.' + what + ' ← "' + e.val + '"' + (e.ignored && pick ? ' · ' + pick(JE_UI.styleIgnored) : ''));
    } else s = domCalc3(code, tr, k);
  } finally { JE_EXT.w4 = sv; }
  return s || [];
}

// ── ВИД ──────────────────────────────────────────────────────────────────────
const dom4EscA = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
// HTML страницы для DomFrame. V: { found: [ix], fidx: { ix: n }, hot, dim, scanAt, target: [ix] | ix, tlab, chg: [ix], only: [ix], chip }.
function dom4PageHtml(page, S, V) {
  const v = V || {};
  const W = dom4W(S);
  const has = (x, ix) => domHas(x, ix);
  const keep = (n) => !v.only || has(v.only, n.ix) || n.kids.some(keep);
  const one = (v.found || []).length === 1;
  const el = (n) => {
    if (n.tag === '#text') return dom3Esc(n.text); // Урок 32: createTextNode / append("текст")
    const a = dom4AttrsOf(n, S).map(([k, x]) => ' ' + k + (x == null ? '' : '="' + dom4EscA(x) + '"')).join('');
    const f = has(v.found, n.ix);
    let o = '';
    if (v.ids) o += ' data-ji="' + n.ix + '"'; // Урок 27: номер узла — для нажатий на странице
    if (f) o += ' data-jf';
    if (f && v.fidx && v.fidx[n.ix] != null) o += ' data-jn="' + v.fidx[n.ix] + '"';
    if (f && v.hot === n.ix) o += ' data-jh';
    if (f && v.dim && v.hot !== n.ix) o += ' data-jd';
    if (v.scanAt === n.ix) o += ' data-js';
    if (has(v.target, n.ix) && v.tlab) o += ' data-jt="' + dom4EscA(v.tlab) + '"';
    if (has(v.chg, n.ix)) o += ' data-jc';
    if (f && v.chip !== false && (one || v.hot === n.ix)) o += ' data-jl="' + dom4EscA(dom4Label(W, n)) + '"';
    if (!keep(n)) o += ' data-jx';
    if (DOM_VOID[n.tag]) return '<' + n.tag + a + o + '>';
    return '<' + n.tag + a + o + '>' + dom3Esc(n.text) + n.kids.map(el).join('\n') + '</' + n.tag + '>';
  };
  return page.body.kids.map(el).join('\n');
}
const DOM4_FRAME = 'html{background:#fff}body{margin:0;padding:12px 12px 10px;font:500 13px/1.35 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#1F2937;overflow:hidden}'
  + 'h1{margin:0 0 6px;font-size:18px;line-height:1.2}p{margin:0 0 6px}button{font:inherit;font-weight:700;margin:2px 4px 6px 0}li{margin:0 0 3px}ol,ul{margin:0 0 6px;padding-left:22px}';
const DOM4_OVL = '[data-jf],[data-jt],[data-js],[data-jc],[data-jn],[data-jl]{position:relative}'
  + '[data-jf]{outline:2px solid #3B82F6;outline-offset:2px}[data-jf][data-jd]{outline-color:rgba(59,130,246,.38)}[data-jh]{outline:3px solid #1D4ED8}'
  + '[data-js]{box-shadow:0 0 0 3px #FCD34D}[data-jt]{outline:2px dashed #FA4F28;outline-offset:3px}'
  + '[data-jn]::before{content:attr(data-jn);position:absolute;left:-8px;top:-9px;z-index:3;min-width:15px;height:15px;padding:0 3px;box-sizing:border-box;border-radius:8px;background:#1D4ED8;color:#fff;font:800 10px/15px ui-monospace,Menlo,monospace;text-align:center;box-shadow:0 0 0 2px #fff}'
  + '[data-jl]::after,[data-jt]:not([data-jl])::after{content:attr(data-jl);position:absolute;left:-4px;top:-11px;z-index:3;padding:0 5px;border-radius:4px;background:#1E3A8A;color:#fff;font:700 10px/1.5 ui-monospace,Menlo,monospace;white-space:nowrap}'
  + '[data-jn][data-jl]::after{left:12px}'
  + '[data-jt]:not([data-jl])::after{content:attr(data-jt);background:#fff;color:#C2410C;border:1.5px dashed #FA4F28;font-family:inherit}'
  + '[data-jc]{animation:jc 1.1s ease-out}@keyframes jc{0%{box-shadow:0 0 0 5px rgba(250,204,21,.85)}100%{box-shadow:0 0 0 0 rgba(250,204,21,0)}}'
  + '[data-jx]{display:none!important}@media (prefers-reduced-motion:reduce){[data-jc]{animation:none}}';
// Честная страница: iframe srcdoc с <!DOCTYPE html>, без скриптов; style.css урока — тегом <style>; после шага меняется body.
function DomFrame({ html, css, cls, mini }) {
  const ref = useRef(null);
  const [h, setH] = useState(mini ? 48 : 120);
  const src = useMemo(() => '<!DOCTYPE html><html><head><meta charset="utf-8"><style>' + DOM4_FRAME + (mini ? 'body{padding:9px 8px 6px;font-size:12px}h1{font-size:15px}' : '@media (max-width:440px){html{zoom:.76}}') + (css || '') + DOM4_OVL + '</style></head><body></body></html>', [css, mini]);
  const put = () => {
    const f = ref.current;
    const d = f && f.contentDocument;
    if (!d || !d.body) return;
    if (d.body.__h !== html) { d.body.innerHTML = html; d.body.__h = html; }
    const nh = Math.ceil(d.body.getBoundingClientRect().height);
    if (nh > 0) setH((x) => (Math.abs(x - nh) > 1 ? nh : x));
  };
  useLayoutEffect(put);
  return <iframe ref={ref} className={'je4-frame' + (cls ? ' ' + cls : '')} srcDoc={src} sandbox="allow-same-origin" onLoad={put} style={{ height: h + 'px' }} tabIndex={-1} aria-hidden="true" title="page" scrolling="no" />;
}
// Вкладка Elements: элементы body с текущими class и style; изменённое — is-new, снятый класс на миг зачёркнут (is-old).
function DomEls({ page, S, ev, hot, txt }) {
  const rows = [];
  const evOf = (ix) => (ev || []).filter((e) => e.ix === ix);
  const walk = (n, d) => {
    if (n.tag === '#text') { rows.push(<div key={n.ix} className={'je4-er' + (evOf(n.ix).length ? ' is-ch' : '')} style={{ '--d': d }}><span className="je-htxt">"{n.text}"</span></div>); return; } // Урок 32
    const es = evOf(n.ix);
    const e = es[es.length - 1];
    const fresh = (e && e.ord) || [];
    const attrs = dom4AttrsOf(n, S).map(([k, v], j) => {
      let val;
      if (k === 'class' && e && es.some((x) => x.what === 'class')) {
        const old = dom4Toks(es[0].oldC), now = dom4Toks(v);
        val = now.map((t) => <span key={'n' + t} className={old.indexOf(t) < 0 ? 'is-new' : ''}>{t}</span>).concat(old.filter((t) => now.indexOf(t) < 0).map((t) => <s key={'o' + t} className="is-old">{t}</s>));
        val = val.reduce((a, x, i) => (i ? a.concat([' ', x]) : [x]), []);
      } else val = <span className={k === 'style' && e && es.some((x) => x.what !== 'class' && !x.ignored) ? 'is-new' : ''}>{v}</span>;
      const nw = e && fresh.indexOf(k) >= 0 && !(n.attrs.some((x) => x[0] === k));
      return <React.Fragment key={k + j}>{' '}<span className={'j1-an' + (nw ? ' is-new' : '')}>{k}</span>{v == null ? null : <>=<span className="j1-av">"{val}"</span></>}</React.Fragment>;
    });
    const kids = n.kids || [];
    rows.push(
      <div key={n.ix} className={'je4-er' + (e ? ' is-ch' : '') + (hot === n.ix ? ' is-hot' : '')} style={{ '--d': d }}>
        <span className="j1-tb">&lt;</span><span className="j1-tn">{n.tag}</span>{attrs}<span className="j1-tb">&gt;</span>
        {kids.length ? null : <><span className="je-htxt">{n.text}</span><span className="j1-tb">&lt;/</span><span className="j1-tn">{n.tag}</span><span className="j1-tb">&gt;</span></>}
      </div>
    );
    if (kids.length && txt && n.text) rows.push(<div key={'t' + n.ix} className="je4-er" style={{ '--d': d + 1 }}><span className="je-htxt">{n.text}</span></div>); // Урок 32: текст родителя перед детьми
    if (kids.length) { kids.forEach((x) => walk(x, d + 1)); rows.push(<div key={'c' + n.ix} className="je4-er" style={{ '--d': d }}><span className="j1-tb">&lt;/</span><span className="j1-tn">{n.tag}</span><span className="j1-tb">&gt;</span></div>); }
  };
  page.body.kids.forEach((n) => walk(n, 0));
  return <div className="je4-els" translate="no">{rows}</div>;
}
// style.css: правила по строкам «селектор { свойство: значение; … }».
function dom4Rules(lines) {
  return (lines || []).map((t, i) => {
    const m = /^\s*([^{]+?)\s*\{([^}]*)\}\s*$/.exec(t);
    if (!m) return { i, t, sel: null, decls: [] };
    const decls = m[2].split(';').map((x) => x.trim()).filter(Boolean).map((d) => { const j = d.indexOf(':'); return { p: d.slice(0, j).trim(), v: d.slice(j + 1).trim() }; });
    const s = m[1];
    const spec = [(s.match(/#[\w-]+/g) || []).length, (s.match(/\.[\w-]+/g) || []).length, (s.replace(/[#.][\w-]+/g, ' ').match(/[A-Za-z][\w-]*/g) || []).length];
    return { i, t, sel: s, list: cssList(s), decls, spec };
  });
}
const dom4Match = (R, n, raw) => !!R.list && R.list.some((sel) => cssMatch(Object.assign({}, n, { cls: dom4Toks(raw) }), sel));
const dom4SpecCmp = (a, b) => a.spec[0] - b.spec[0] || a.spec[1] - b.spec[1] || a.spec[2] - b.spec[2] || a.i - b.i;
// Подсветка правил для элемента n: прежние классы oldC → новые newC (fresh — шаг смены класса).
function dom4RuleState(rules, n, oldC, newC, fresh) {
  const now = rules.filter((R) => dom4Match(R, n, newC));
  const was = fresh ? rules.filter((R) => dom4Match(R, n, oldC)) : now;
  const st = {};
  rules.forEach((R) => { const a = now.indexOf(R) >= 0, b = was.indexOf(R) >= 0; st[R.i] = a && !b ? 'is-new' : b && !a ? 'is-old' : a ? 'is-on' : ''; });
  const x = {};
  const win = {};
  now.slice().sort(dom4SpecCmp).forEach((R) => R.decls.forEach((d) => { win[d.p] = R.i; }));
  now.forEach((R) => R.decls.forEach((d, j) => { if (win[d.p] !== R.i) x[R.i + ':' + j] = 1; }));
  const added = dom4Toks(newC).filter((t) => dom4Toks(oldC).indexOf(t) < 0);
  return { st, x, scan: !!fresh && added.length > 0 && !rules.some((R) => st[R.i] === 'is-new') };
}
function cssLineParts(R, x) {
  if (!R.sel) return [<span key="r" className="c1-punc">{R.t}</span>];
  const out = [<span key="s" className="c1-sel">{R.sel}</span>, <span key="b" className="c1-punc">{' { '}</span>];
  R.decls.forEach((d, j) => out.push(<span key={'d' + j} className={'je4-decl' + (x && x[R.i + ':' + j] ? ' is-x' : '')}><span className="c1-prop">{d.p}</span><span className="c1-punc">: </span><span className="c1-val">{d.v}</span><span className="c1-punc">; </span></span>));
  out.push(<span key="e" className="c1-punc">{'}'}</span>);
  return out;
}
// Вкладка style.css (только чтение). L: { n — узел, oldC, newC, fresh } — подсветка; без L — тихо.
function CssPane({ lines, L, cls }) {
  const rules = useMemo(() => dom4Rules(lines), [lines.join('\n')]); // eslint-disable-line react-hooks/exhaustive-deps
  const H = L && L.n ? dom4RuleState(rules, L.n, L.oldC, L.newC, L.fresh) : null;
  const rows = rules.map((R) => codeLine('c' + R.i, cssLineParts(R, H && H.x), { d: 0, cls: 'j1-line je4-cr ' + (H ? H.st[R.i] : ''), style: H && H.scan ? { '--dl': (R.i * 0.11) + 's' } : undefined }));
  return <KzCode key={H && H.scan ? 'scan' + L.k : 'css'} lines={rows} cls={'kz-code-sm je4-css' + (H && H.scan ? ' is-scan' : '') + (cls ? ' ' + cls : '')} />;
}
// Подсветка style.css на шаге: последняя смена class не позже шага (на самом шаге — новые / погасшие правила или скан).
function dom4CssL(T, A) {
  if (!T || !A || !A.k) return null;
  const c = A.scanning ? A.k - 1 : Math.min(A.k, T.steps.length);
  for (let j = c; j >= 1; j -= 1) {
    const es = (T.steps[j - 1].domSets4 || []).filter((e) => e.what === 'class');
    if (es.length) { const e = es[es.length - 1]; return { n: T.page.nodes[e.ix], oldC: es[0].oldC, newC: e.c, fresh: j === c, k: j }; }
  }
  return null;
}
// index.html: head свёрнут, строка link видна всегда (lit — горит); строки body — как HtmlPane2.
function HtmlPane4({ page, scanAt, found, lit, newLn, linkLit, cls }) {
  const rows = [codeLine('hf', [<span key="a" className="je-fold">{'<head>…'}</span>, ' '].concat(domParts('<link rel="stylesheet" href="style.css">').map((x, i) => <span key={'l' + i} className={linkLit ? 'je4-link is-on' : 'je4-link'}>{x}</span>)).concat([' ', <span key="z" className="je-fold">{'</head>'}</span>]), { d: 0, cls: 'j1-line je-hrow je-foldrow' + (scanAt === 'fold' ? ' je-scan' : '') + (linkLit ? ' je-lit' : '') })];
  page.lines.forEach((t, i) => {
    const n = page.nodes.find((x) => x.ln === i && x.par && x.par.ln !== i);
    const c = (n && scanAt === n.ix ? ' je-scan' : '') + (n && domHas(found, n.ix) ? ' je-found' : '') + (n && domHas(lit, n.ix) ? ' je-lit' : '') + (newLn && newLn.indexOf(i) >= 0 ? ' is-new j7-newl' : '');
    rows.push(codeLine('h' + i, domParts(String(t).trim()), { d: Math.floor((/^ */.exec(t)[0].length) / 2), cls: 'j1-line je-hrow' + c }));
  });
  return <KzCode lines={rows} cls={'kz-code-sm je-html' + (cls ? ' ' + cls : '')} />;
}
// Вкладка DevTools: «Elements» после записи в class / style, «Konsol» после вывода; ученик может переключить сам.
function useDevTab(A) {
  const [tab, setTab] = useState('el');
  const n = A ? (A.shown || []).length : 0;
  const ev = !!(A && A.ev4 && A.ev4.length);
  const k = A ? A.k : -1;
  const prev = useRef(0);
  useEffect(() => {
    if (!A) { prev.current = 0; return; }
    if (n > prev.current) setTab('con'); else if (ev) setTab('el');
    prev.current = n;
  }, [k, n, ev]); // eslint-disable-line react-hooks/exhaustive-deps
  return [tab, setTab];
}
// Окно Chrome: честная страница сверху, под ней DevTools — Elements и Konsol (от 768 px — обе сразу).
function DomWin4({ title, frame, els, items, empty, found, tab, onTab, labels, cls }) {
  const pick = usePick();
  return (
    <PaperBrowser title={title} url="index.html" cls={'c1-br j1-br je-br has-con je4-br' + (cls ? ' ' + cls : '')}>
      <div className="j1-win je-win">
        <div className="j1-pagearea je-pagearea">{frame}</div>
        <div className={'je4-dt is-' + tab}>
          <div className="je4-tabs" role="tablist">
            {[['el', labels.el], ['con', labels.con]].map(([k, l]) => (
              <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? 'is-on' : ''} onClick={() => onTab(k)}>{pick(l)}</button>
            ))}
          </div>
          <div className="je4-panes">
            <div className="je4-pane is-el">{els}</div>
            <div className="je4-pane is-con"><DomConsole items={items} empty={empty} found={found} /></div>
          </div>
        </div>
      </div>
    </PaperBrowser>
  );
}
