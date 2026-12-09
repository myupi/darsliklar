// =============================================================================
// ОБЩИЙ УЧЕБНЫЙ ДВИЖОК JAVASCRIPT — СЛОЙ DOM, ЧАСТЬ 9: создание и вставка элементов (Урок 32 «Создаём элементы: createElement и append», 07.12.2026).
// Подключается в исходнике урока меткой FILE сразу после ../jsengine/dom8.part.jsx; CSS — ../jsengine/dom9.css после dom8.css.
// Решение: docs/resheniya-js/urok-32/03 (п. 5) поверх слоёв Уроков 23–31. Эталон — Chrome на компьютере.
//
// Что умеет (только в прогоне domTrace9 = domTrace8; без него слои Уроков 23–31 ведут себя, как раньше):
//   · document.createElement(тег) — новый элемент ВНЕ страницы (в «Памяти» он есть, на странице и в Elements — нет); имя тега — в строчных
//     буквах; неизвестное (il, chat) — обычный непонятный элемент (HTMLUnknownElement, строчный); InvalidCharacterError на «<li>», «» и пробел;
//     без аргумента — TypeError; createTextNode(строка) — кусочек текста (в Elements — «текст» в кавычках);
//   · вставка: append(…), prepend(…), before(…), after(…), replaceChildren(…), replaceWith(…) — элементы и строки (строка → текст,
//     null → "null", число → "5", не-узел → String), appendChild(узел), insertBefore(узел, место), insertAdjacentElement(где, узел);
//     у document — append/appendChild/prepend: красное (на странице один главный элемент);
//   · элемент, который уже стоит в дереве, переставляется (не копируется); ошибки HierarchyRequestError — как в Chrome: «The new child
//     element contains the parent.», «Only one element on document allowed.», «Nodes of type '#document' may not be inserted inside nodes of type 'DIV'.»;
//   · запись textContent / innerText / innerHTML и атрибутов id, title в прогоне — прямо в дереве (дети уходят из дерева, innerHTML с тегами
//     делает новые узлы); остальное — как слои Уроков 25–26 (expando, classList, className, style);
//   · querySelector / getElementById / children у document и элементов видят дерево после правок (живое);
//   · дерево правится ПРЯМО, а после прогона страница возвращается к index.html: tr.ev9 — события правок, tr.ins9 — журнал вставок
//     { ix, par, last (встал в конец), moved, nm, st }, tr.made9 — число выполненных createElement, tr.created9 — созданные узлы;
//     вид страницы на шаге k — dom9Page(tr, k) (копия body), «на странице ли» — dom9On(tr, k, ix), состояние — dom9At(tr, k);
//   · у шага записи — ev9 (события шага): op create | append | text | attr, ix, label, ch (новое состояние затронутых узлов).
// Ограничения: пробельные узлы index.html не воспроизводятся; remove, removeChild, cloneNode, DocumentFragment — Урок 33 и дальше.
// Точки подключения: dom.part.jsx — domPool (поиск по живому дереву), dom4.part.jsx — «#text» и текст родителя в Elements, dom8.part.jsx — сброс.
// =============================================================================
const DOM9_GET0 = JE_EXT.get, DOM9_SET0 = JE_EXT.set, DOM9_CALL0 = JE_EXT.call;
const DOM9_DOC = { createElement: 1, createTextNode: 1, append: 1, appendChild: 1, prepend: 1 };
const DOM9_EL = { append: 1, appendChild: 1, prepend: 1, before: 1, after: 1, replaceChildren: 1, replaceWith: 1, insertBefore: 1, insertAdjacentElement: 1 };
const dom9Ifc = (nm) => (nm === 'appendChild' || nm === 'insertBefore' ? 'Node' : 'Element');
const dom9Name = /^[A-Za-z_:À-￿][A-Za-z0-9._:\-·À-￿]*$/;
const dom9Ch = (n) => ({ text: n.text, kids: n.kids.map((k) => k.ix), par: n.par ? n.par.ix : null, attrs: n.attrs.map((a) => a.slice()) });
const dom9Anc = (a, b) => { for (let x = b; x; x = x.par) if (x === a) return true; return false; };
const dom9Pool = (pg) => { const a = []; const w = (x) => { a.push(x); x.kids.forEach(w); }; w(pg.html); return a; };
function dom9Mk(W, tag, text) {
  const n = domNode(tag, []);
  W.seq += 1;
  n.ix = W.seq;
  n.created = true;
  n.text = text || '';
  W.created[n.ix] = n;
  return n;
}
const dom9Str = (v) => (v && v.$dom ? String(v) : isObjV(v) ? '[object Object]' : jsShow(prim(v)));
function dom9Doc(ctx, nm, vals) {
  if (nm === 'appendChild' && !vals.length) throw rtErr("TypeError: Failed to execute 'appendChild' on 'Node': 1 argument required, but only 0 present.");
  if (!vals.length) return;
  const v = vals[0];
  if (isDomEl(v)) throw rtErr('HierarchyRequestError: Failed to execute \'' + nm + '\' on \'' + (nm === 'appendChild' ? 'Node' : 'Document') + '\': Only one element on document allowed.');
  if (nm === 'appendChild') throw rtErr("TypeError: Failed to execute 'appendChild' on 'Node': parameter 1 is not of type 'Node'.");
  throw rtErr('HierarchyRequestError: Failed to execute \'' + nm + '\' on \'Document\': Nodes of type \'#text\' may not be inserted inside nodes of type \'#document\'.');
}
// Узлы из аргументов append и родственных: элемент — он сам, всё остальное — новый текстовый узел.
function dom9Nodes(W, nm, parent, vals) {
  return vals.map((v) => {
    if (isDomEl(v)) return v.n;
    if (v && v.$dom === 'doc') throw rtErr('HierarchyRequestError: Failed to execute \'' + nm + '\' on \'' + dom9Ifc(nm) + '\': Nodes of type \'#document\' may not be inserted inside nodes of type \'' + (parent ? parent.tag.toUpperCase() : '') + '\'.');
    return dom9Mk(W, '#text', dom9Str(v));
  });
}
function dom9Check(nm, parent, nodes) {
  nodes.forEach((x) => { if (dom9Anc(x, parent)) throw rtErr('HierarchyRequestError: Failed to execute \'' + nm + '\' on \'' + dom9Ifc(nm) + '\': The new child element contains the parent.'); });
}
// Вставить узлы в parent перед ref (ref === null — в конец); затронутые узлы — в tch.
function dom9Put(ctx, W, parent, ref, nodes, nm, tch) {
  nodes.forEach((x) => {
    const from = x.par;
    if (from) { from.kids.splice(from.kids.indexOf(x), 1); tch.add(from); }
    let at = ref ? parent.kids.indexOf(ref) : parent.kids.length;
    if (at < 0) at = parent.kids.length;
    parent.kids.splice(at, 0, x);
    x.par = parent;
    tch.add(parent); tch.add(x);
    W.ins.push({ ix: x.ix, par: parent.ix, last: parent.kids[parent.kids.length - 1] === x, moved: !!from, nm, st: ctx.steps.length, line: ctx.cur });
  });
}
function dom9Rec(ctx, W, op, n, extra, tch) {
  const ch = {};
  tch.forEach((x) => { ch[x.ix] = dom9Ch(x); });
  W.ev.push(Object.assign({ st: ctx.steps.length, line: ctx.cur, op, ix: n ? n.ix : null, label: n ? domLabel(n) : null, ch }, extra || {}));
}
function dom9Call(ctx, W, f, vals) {
  const o = f.$this, nm = f.$fn, pg = o.page;
  const done = (res) => { ctx.rec(res); return res; };
  if (o.$dom === 'doc') {
    if (nm === 'createElement' || nm === 'createTextNode') {
      if (!vals.length) throw rtErr("TypeError: Failed to execute '" + nm + "' on 'Document': 1 argument required, but only 0 present.");
      const s = domStr(vals[0]);
      let n;
      if (nm === 'createElement') {
        if (!dom9Name.test(s)) throw rtErr("InvalidCharacterError: Failed to execute 'createElement' on 'Document': The tag name provided ('" + s + "') is not a valid name.");
        n = dom9Mk(W, s.toLowerCase(), '');
        W.made += 1;
      } else n = dom9Mk(W, '#text', s);
      const tch = new Set([n]);
      dom9Rec(ctx, W, 'create', n, { tag: n.tag }, tch);
      return done(domEl(pg, n));
    }
    dom9Doc(ctx, nm, vals);
    return done(undefined);
  }
  const n = o.n;
  const tch = new Set();
  const finish = (op, ret, node) => { dom9Rec(ctx, W, op, node || n, { nm }, tch); return done(ret); };
  if (nm === 'append' || nm === 'prepend') {
    const nodes = dom9Nodes(W, nm, n, vals);
    dom9Check(nm, n, nodes);
    const ref = nm === 'prepend' ? n.kids.find((k) => nodes.indexOf(k) < 0) || null : null;
    dom9Put(ctx, W, n, ref, nodes, nm, tch);
    return finish('append', undefined, nodes.length ? nodes[nodes.length - 1] : n);
  }
  if (nm === 'appendChild') {
    if (!vals.length) throw rtErr("TypeError: Failed to execute 'appendChild' on 'Node': 1 argument required, but only 0 present.");
    if (!isDomEl(vals[0])) {
      if (vals[0] && vals[0].$dom === 'doc') dom9Nodes(W, nm, n, vals);
      throw rtErr("TypeError: Failed to execute 'appendChild' on 'Node': parameter 1 is not of type 'Node'.");
    }
    const x = vals[0].n;
    dom9Check(nm, n, [x]);
    dom9Put(ctx, W, n, null, [x], nm, tch);
    return finish('append', vals[0], x);
  }
  if (nm === 'before' || nm === 'after') {
    const nodes = dom9Nodes(W, nm, n.par, vals);
    if (!n.par) return done(undefined);
    dom9Check(nm, n.par, nodes);
    const sib = n.par.kids;
    let ref = null;
    if (nm === 'before') ref = n;
    else { const i = sib.indexOf(n); ref = sib.slice(i + 1).find((k) => nodes.indexOf(k) < 0) || null; }
    if (nm === 'before' && nodes.indexOf(n) >= 0) ref = sib.slice(sib.indexOf(n) + 1).find((k) => nodes.indexOf(k) < 0) || null;
    dom9Put(ctx, W, n.par, ref, nodes, nm, tch);
    return finish('append', undefined, nodes.length ? nodes[nodes.length - 1] : n);
  }
  if (nm === 'insertBefore' || nm === 'insertAdjacentElement') {
    if (vals.length < 2) throw rtErr("TypeError: Failed to execute '" + nm + "' on '" + dom9Ifc(nm) + "': 2 arguments required, but only " + vals.length + ' present.');
    if (nm === 'insertBefore') {
      if (!isDomEl(vals[0])) throw rtErr("TypeError: Failed to execute 'insertBefore' on 'Node': parameter 1 is not of type 'Node'.");
      if (vals[1] !== null && !isDomEl(vals[1])) throw rtErr("TypeError: Failed to execute 'insertBefore' on 'Node': parameter 2 is not of type 'Node'.");
      const x = vals[0].n, ref = vals[1] ? vals[1].n : null;
      if (ref && ref.par !== n) throw rtErr("NotFoundError: Failed to execute 'insertBefore' on 'Node': The node before which the new node is to be inserted is not a child of this node.");
      dom9Check(nm, n, [x]);
      dom9Put(ctx, W, n, ref === x ? (n.kids[n.kids.indexOf(x) + 1] || null) : ref, [x], nm, tch);
      return finish('append', vals[0], x);
    }
    const where = String(domStr(vals[0])).toLowerCase();
    if (['beforebegin', 'afterbegin', 'beforeend', 'afterend'].indexOf(where) < 0) throw rtErr("SyntaxError: Failed to execute 'insertAdjacentElement' on 'Element': The value provided ('" + domStr(vals[0]) + "') is not one of 'beforebegin', 'afterbegin', 'beforeend', or 'afterend'.");
    if (!isDomEl(vals[1])) throw rtErr("TypeError: Failed to execute 'insertAdjacentElement' on 'Element': parameter 2 is not of type 'Element'.");
    const x = vals[1].n;
    const par = where === 'beforebegin' || where === 'afterend' ? n.par : n;
    if (!par) return done(null);
    dom9Check(nm, par, [x]);
    const sib = par.kids;
    const ref = where === 'beforebegin' ? n : where === 'afterbegin' ? sib.find((k) => k !== x) || null : where === 'beforeend' ? null : sib.slice(sib.indexOf(n) + 1).find((k) => k !== x) || null;
    dom9Put(ctx, W, par, ref, [x], nm, tch);
    return finish('append', vals[1], x);
  }
  if (nm === 'replaceChildren') {
    const nodes = dom9Nodes(W, nm, n, vals);
    dom9Check(nm, n, nodes);
    n.kids.slice().forEach((k) => { if (nodes.indexOf(k) < 0) { n.kids.splice(n.kids.indexOf(k), 1); k.par = null; tch.add(k); } });
    tch.add(n);
    dom9Put(ctx, W, n, null, nodes, nm, tch);
    return finish('append', undefined, nodes.length ? nodes[nodes.length - 1] : n);
  }
  // replaceWith
  const nodes = dom9Nodes(W, nm, n.par, vals);
  if (!n.par) return done(undefined);
  dom9Check(nm, n.par, nodes);
  const par = n.par;
  const self = nodes.indexOf(n) >= 0;
  const ref = par.kids.slice(par.kids.indexOf(n) + 1).find((k) => nodes.indexOf(k) < 0) || null;
  if (!self) { par.kids.splice(par.kids.indexOf(n), 1); n.par = null; tch.add(n); tch.add(par); }
  dom9Put(ctx, W, par, ref, nodes, nm, tch);
  return finish('append', undefined, nodes.length ? nodes[nodes.length - 1] : par);
}
// Запись текста и атрибутов id, title — прямо в дереве.
function dom9Set(ctx, W, o, k, v) {
  const n = o.n;
  const tch = new Set([n]);
  if (k === 'textContent' || k === 'innerText' || k === 'innerHTML') {
    const old = dom3Text(n, { tx: {} });
    const s = v === null || (v === undefined && k === 'textContent') ? '' : jsShow(prim(v));
    let text = s, kids = [];
    if (k === 'innerHTML' && s.indexOf('<') >= 0) {
      const pg = domPage([s]);
      text = pg.body.text;
      kids = pg.body.kids;
      const adopt = (x, par) => { W.seq += 1; x.ix = W.seq; x.created = true; x.ln = null; x.par = par; W.created[x.ix] = x; tch.add(x); x.kids.forEach((y) => adopt(y, x)); };
      kids.forEach((x) => adopt(x, n));
    }
    n.kids.forEach((x) => { x.par = null; tch.add(x); });
    n.kids = kids;
    n.text = text;
    dom9Rec(ctx, W, 'text', n, { prop: k, old, val: dom3Text(n, { tx: {} }) }, tch);
    return true;
  }
  if (k === 'id' || k === 'title') {
    const s = v === undefined ? 'undefined' : String(jsShow(prim(v)));
    const a = n.attrs.find((x) => x[0] === k);
    const old = a ? a[1] : null;
    if (a) a[1] = s; else n.attrs.push([k, s]);
    if (k === 'id') n.id = s;
    dom9Rec(ctx, W, 'attr', n, { prop: k, old, val: s }, tch);
    return true;
  }
  return false;
}
Object.assign(JE_EXT, {
  w9: null,
  get: (o, key) => {
    if (JE_EXT.w9) {
      if (o.$dom === 'doc' && DOM9_DOC[key]) return { $fn: key, $dom: 'fn', $this: o };
      if (o.$dom === 'el' && DOM9_EL[key]) return { $fn: key, $dom: 'fn', $this: o };
    }
    return DOM9_GET0(o, key);
  },
  set: (ctx, o, key, v) => {
    const W = JE_EXT.w9;
    if (W && o.$dom === 'el' && dom9Set(ctx, W, o, String(key), v)) return;
    DOM9_SET0(ctx, o, key, v);
  },
  call: (ctx, f, vals, line, nodeSrc) => {
    const W = JE_EXT.w9, o = f && f.$this;
    if (W && o && !f.ctor && ((o.$dom === 'doc' && DOM9_DOC[f.$fn]) || (o.$dom === 'el' && DOM9_EL[f.$fn]))) return dom9Call(ctx, W, f, vals);
    return DOM9_CALL0(ctx, f, vals, line, nodeSrc);
  }
});
// Выполнить скрипт: как domTrace8, плюс tr.ev9 / tr.ins9 / tr.made9 / tr.created9 и ev9 у шагов. Дерево страницы после прогона — как в index.html.
function domTrace9(lines, page, file, opts) {
  const W = { seq: 20000, created: {}, ev: [], ins: [], made: 0, reset: null };
  const snap = page.nodes.map((n) => ({ n, text: n.text, kids: n.kids.slice(), par: n.par, attrs: n.attrs.map((a) => a.slice()), id: n.id }));
  const restore = () => { snap.forEach((s) => { s.n.text = s.text; s.n.kids = s.kids.slice(); s.n.par = s.par; s.n.attrs = s.attrs.map((a) => a.slice()); s.n.id = s.id; }); };
  W.reset = () => { restore(); W.ev.push({ st: -1, op: 'reset' }); };
  JE_EXT.w9 = W;
  let tr;
  try { tr = domTrace8(lines, page, file, opts); } finally {
    JE_EXT.w9 = null;
    restore();
    Object.keys(page.vals).forEach((x) => { if (Number(x) >= 20000) delete page.vals[x]; });
  }
  W.ev.forEach((e) => {
    if (e.op === 'reset') return;
    let j = e.st;
    while (j < tr.steps.length && !(tr.steps[j].line === e.line && tr.steps[j].call == null && tr.steps[j].ret == null)) j += 1;
    if (j >= tr.steps.length) j = Math.min(e.st, tr.steps.length - 1);
    if (j < 0) return;
    const s = tr.steps[j];
    e.stp = j;
    s.ev9 = (s.ev9 || []).concat([e]);
  });
  tr.ev9 = W.ev;
  tr.ins9 = W.ins;
  tr.made9 = W.made;
  tr.created9 = W.created;
  return tr;
}
// Состояние узлов после первых k шагов: { ix: { text, kids: [ix], par, attrs } } — только изменённые.
function dom9At(T, k) {
  const S = {};
  ((T && T.steps) || []).slice(dom8From(T, k), k).forEach((s) => (s.ev9 || []).forEach((e) => { Object.keys(e.ch).forEach((ix) => { S[ix] = Object.assign({}, e.ch[ix]); }); }));
  return S;
}
const dom9Node = (T, ix) => T.page.nodes[ix] || (T.created9 && T.created9[ix]) || null;
// Родитель узла ix в состоянии S.
const dom9Par = (T, S, ix) => (S[ix] ? S[ix].par : (T.page.nodes[ix] && T.page.nodes[ix].par ? T.page.nodes[ix].par.ix : null));
// Узел на странице (дерево доходит до html) в состоянии S.
function dom9OnS(T, S, ix) {
  let x = ix;
  for (let g = 0; g < 200 && x != null; g += 1) { if (x === T.page.html.ix) return true; x = dom9Par(T, S, x); }
  return false;
}
const dom9On = (T, k, ix) => dom9OnS(T, dom9At(T, k), ix);
// Дети узла ix в состоянии S (номера).
const dom9KidsS = (T, S, ix) => (S[ix] ? S[ix].kids : (T.page.nodes[ix] ? T.page.nodes[ix].kids.map((x) => x.ix) : []));
// Копия страницы после первых k шагов (модель и index.html не трогаются): созданные узлы — на своих местах.
function dom9PageS(T, S) {
  if (!Object.keys(S).length) return T.page;
  const cl = (ix, par) => {
    const o = dom9Node(T, ix);
    const s = S[ix];
    const c = Object.assign({}, o, { par });
    if (s) {
      c.text = s.text;
      if (s.attrs) { c.attrs = s.attrs; const id = s.attrs.find((a) => a[0] === 'id'); c.id = id ? id[1] : ''; }
    }
    c.kids = dom9KidsS(T, S, ix).map((x) => cl(x, c));
    return c;
  };
  return Object.assign({}, T.page, { body: cl(T.page.body.ix, null) });
}
const dom9Page = (T, k) => dom9PageS(T, dom9At(T, k));
// Текст узла ix в состоянии S — как textContent.
function dom9TextS(T, S, ix) {
  const o = dom9Node(T, ix);
  const s = S[ix];
  const t = s ? s.text : o.text;
  return [t].concat(dom9KidsS(T, S, ix).map((x) => dom9TextS(T, S, x))).filter(Boolean).join(' ');
}
// Итог прогона — для проверок: S, страница, дети цели, тексты, классы.
function dom9Final(T) {
  const S = dom9At(T, T.steps.length);
  return { S, page: dom9PageS(T, S), kids: (ix) => dom9KidsS(T, S, ix).map((x) => dom9Node(T, x)), text: (ix) => dom9TextS(T, S, ix), on: (ix) => dom9OnS(T, S, ix), node: (ix) => dom9Node(T, ix) };
}
// Что показывает «Память» про элементы: { ix: { label, text, off } } для всех коробок-элементов и списков; off — не на странице.
function dom9Info(T, S, mem, S4) {
  const info = {};
  const add = (el) => {
    if (!el || !el.n || info[el.n.ix]) return;
    const n = el.n;
    const s = S[n.ix];
    const cls = S4 && S4[n.ix] ? dom4Toks(S4[n.ix].c).join('.') : n.cls.join('.');
    const a = s && s.attrs ? s.attrs.find((x) => x[0] === 'id') : null;
    info[n.ix] = { label: n.tag + (a ? '#' + a[1] : n.id ? '#' + n.id : '') + (cls ? '.' + cls : ''), text: dom9TextS(T, S, n.ix), off: !dom9OnS(T, S, n.ix), tag: n.tag };
  };
  (mem || []).forEach((b) => { if (isDomEl(b.val)) add(b.val); else if (isDomList(b.val)) b.val.items.forEach(add); });
  return info;
}
// К виду шага (domView4 / useDomAnim4): pg9 — страница после шага (копия), ev9 — правки шага, info9 — «Память» про элементы.
function dom9Extra(T, A) {
  const c = A.k || 0;
  const k = A.scanning ? Math.max(0, c - 1) : c;
  const S = dom9At(T, k);
  const st = c && T.steps && !A.scanning ? T.steps[c - 1] : null;
  return Object.assign(A, { S9: S, pg9: dom9PageS(T, S), ev9: st && st.ev9 ? st.ev9 : null, info9: dom9Info(T, S, A.mem, A.w4) });
}
const domView9 = (T, k, s, code) => dom9Extra(T, domView8(T, k, s, code));
function useDomAnim9(tr, key, ms, scanMs, code) {
  const A = useDomAnim8(tr, key, ms, scanMs, code);
  return dom9Extra(tr || { items: [], steps: [], n: 0, page: { nodes: [] } }, A);
}
// «Hisob» шага k: к записи слоёв 3–4 добавляется итог создания и вставки: createElement → <li></li>; append → «sahifaga qo'yildi» / «qaytadan qo'yildi».
function domCalc9(code, tr, k, pick) {
  const st = tr && tr.steps ? tr.steps[k - 1] : null;
  const s = domCalc5(code, tr, k, pick) || [];
  const es = st && st.ev9 ? st.ev9.filter((e) => e.op === 'create' || (e.op === 'append' && e.nm)) : [];
  if (!es.length) return s;
  const e = es[es.length - 1];
  const out = s.slice();
  if (e.op === 'create') { const n = dom9Node(tr, e.ix); const tg = n.tag; out.push(n.tag === '#text' ? '"' + n.text + '"' : '<' + tg + '></' + tg + '>'); }
  else {
    const ins = (tr.ins9 || []).filter((x) => x.st === e.st && x.nm === e.nm);
    const m = ins.length && ins[ins.length - 1].moved;
    out.push((pick ? pick(m ? JE_UI.moved : JE_UI.appended) : ''));
  }
  return out;
}
// «Память»: коробки-элементы вне страницы — пунктиром, со значением как в консоли Chrome и пометкой JE_UI.detached; список, null и остальное — как DomMem2.
function DomMem9({ mem, info, reads, lit, cls }) {
  const pick = usePick();
  const list = (mem || []).filter((b) => !b.fr);
  const inf = info || {};
  return (
    <div className={'j2-mem je-dmem je-dmem2 je-dmem9' + (cls ? ' ' + cls : '')} translate="no">
      <div className="j2-mem-h"><i aria-hidden="true" />{pick(UI.mem)}</div>
      <div className="j2-mem-row">
        {list.map((b) => {
          if (isDomList(b.val)) {
            const rd = (reads || []).filter((x) => x.name === b.name).map((x) => x.i);
            const n = b.val.items.length;
            return (
              <div key={b.name} className={'j2-box j3-box je-big je-lbox' + (b.nw ? ' is-new' : '') + (b.ch ? ' is-ch' : '') + (lit === b.name ? ' is-lit' : '')}>
                <span className="j2-box-n">{b.kind === 'const' ? J2_LOCK : null}{b.name}</span>
                <span className={'je-arr je-larr' + (n ? '' : ' is-none')}>
                  {b.val.items.map((x, j) => <span key={j} className={'je-cell je-lcell' + (rd.indexOf(j) >= 0 ? ' is-rd' : '') + (inf[x.n.ix] && inf[x.n.ix].off ? ' is-off' : '')}><b className="je-cv">{(inf[x.n.ix] || { label: domLabel(x.n) }).label}</b><i>{j}</i></span>)}
                  <em className={'je-len' + (rd.indexOf('len') >= 0 ? ' is-rd' : '')}>{pick(JE_UI.len)}: {n}</em>
                </span>
                <span className="j3-type">{pick(JE_UI.listType)}</span>
                {b.kind !== 'global' && b.kind !== 'let' ? <em>{b.kind}</em> : null}
              </div>
            );
          }
          if (isDomEl(b.val)) {
            const x = inf[b.val.n.ix] || { label: domLabel(b.val.n), text: '', off: false, tag: b.val.n.tag };
            const val = x.tag === '#text' ? '"' + x.text + '"' : '<' + x.label + '>' + x.text + '</' + x.tag + '>';
            return (
              <div key={b.name} className={'j2-box j3-box je-elbox is-el' + (x.off ? ' is-off' : '') + (b.nw ? ' is-new' : '') + (b.ch ? ' is-ch' : '') + (lit === b.name ? ' is-lit' : '')}>
                <span className="j2-box-n">{b.kind === 'const' ? J2_LOCK : null}{b.name}</span>
                <b key={'e' + b.val.n.ix + ':' + x.text} className="j2-box-v">{val}</b>
                <span className="j3-type">{x.off ? pick(JE_UI.detached) : pick(JE_UI.elType)}</span>
                {b.kind !== 'global' && b.kind !== 'let' ? <em>{b.kind}</em> : null}
              </div>
            );
          }
          if (b.val === null) {
            return (
              <div key={b.name} className={'j2-box j3-box je-elbox is-null' + (b.nw ? ' is-new' : '') + (b.ch ? ' is-ch' : '') + (lit === b.name ? ' is-lit' : '')}>
                <span className="j2-box-n">{b.kind === 'const' ? J2_LOCK : null}{b.name}</span>
                <b key="null" className="j2-box-v">null</b>
                <span className="j3-type">{pick(JE_UI.nullType)}</span>
                {b.kind !== 'global' && b.kind !== 'let' ? <em>{b.kind}</em> : null}
              </div>
            );
          }
          return <JeBox key={b.name} b={b} lit={lit} reads={reads} />;
        })}
        {!list.length ? <span className="j2-mem-empty">{pick(UI.memEmpty)}</span> : null}
      </div>
    </div>
  );
}
