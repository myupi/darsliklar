// =============================================================================
// ОБЩИЙ УЧЕБНЫЙ ДВИЖОК JAVASCRIPT — СЛОЙ DOM, ЧАСТЬ 7: список выбора, флажок и событие change (Урок 29 «Выбор: change», 07.12.2026).
// Подключается в исходнике урока меткой FILE сразу после ../jsengine/dom6.part.jsx; CSS — ../jsengine/dom7.css после dom6.css.
// Решение: docs/resheniya-js/urok-29/03 (п. 5) поверх слоёв Уроков 23–28. Эталон — Chrome на компьютере.
//
// Что умеет (только в прогоне domTrace7; без него слои Уроков 23–28 ведут себя, как раньше):
//   · <select> с <option>: value (value выбранного варианта; у варианта без атрибута — его текст с ужатыми пробелами; нет вариантов — ""),
//     selectedIndex, options (HTMLOptionsCollection), selectedOptions, length, type «select-one», labels, textContent / innerText (тексты всех
//     вариантов), innerHTML (разметка вариантов); text, checked, Value и прочее — undefined; запись value / selectedIndex выбирает вариант
//     без событий (нет такого value — ничего не выбрано), атрибуты в Elements не меняются; атрибута selected нет — выбран первый вариант;
//   · у <option>: value, text, label, selected, index, defaultSelected; у флажка (input type=checkbox): checked (boolean), defaultChecked,
//     value (атрибут или «on»), type, indeterminate; запись checked приводится к boolean, событий не вызывает;
//   · шаги серии opts.clicks (с act): { act: 'pick', ix, v } — выбрать вариант value v в списке ix (pointerdown → mousedown → focus →
//     [значение меняется → input → change, если вариант другой] → mouseup → click; pointerup на список не приходит; нет такого варианта —
//     tr.miss7); { act: 'tick', ix } — нажать на флажок ix (pointerdown → mousedown → focus → pointerup → mouseup → галочка меняется →
//     click → input → change); { act: 'enter', ix } — Enter в поле (keydown → keypress → change, если значение изменилось с фокуса или
//     прошлого change → keyup); { act: 'leave', ix } — нажать на другой элемент ix (pointerdown → mousedown → change → blur → focusout →
//     focus / focusin на ix, если он фокусируется → pointerup → mouseup → click); ввод букв — Урок 28;
//   · input и change всплывают до document и window, focus и blur — нет; нажатия на флажок и список в журнале «Hodisalar» — всегда click,
//     input, change (остальные — при слушателе);
//   · у шага-метки действия — act7, ix, open7 (у pick: открытый список { ix, hl }); у шага смены — sel7 { ix, opt } / tog7 { ix, val };
//     запись из кода — у шага dom7w { kind: 'sel' | 'chk', ix, opt | val };
//   · результат: tr.sel7 / tr.chk7 (в конце), tr.miss7, tr.clicks5[…] с kind7, tog, opt, evs[…].v7 { k: 'sel' | 'chk' | 'val', v };
//     dom7At(T, k), dom7Rows(T, k), dom7Snaps(T, spec), dom7Page(page, S), dom7Label(page, n).
// Точки подключения в ядре — те же, что у Уроков 27–28 (JE_EXT.act6 из dom5.part.jsx).
// =============================================================================
const DOM7_GET0 = JE_EXT.get, DOM7_SET0 = JE_EXT.set, DOM7_ACT0 = JE_EXT.act6;
const DOM7_ACTS = { pick: 1, tick: 1, enter: 1, leave: 1 };
const dom7Tag = (o, t) => !!o && o.$dom === 'el' && o.n.tag === t;
const dom7IsBox = (o) => dom6IsIn(o) && dom6Type(o.n) === 'checkbox';
const dom7BoxN = (n) => n.tag === 'input' && dom6Type(n) === 'checkbox';
function dom7Opts(n) {
  const r = [];
  const w = (x) => x.kids.forEach((k) => { if (k.tag === 'option') r.push(k); else if (k.tag === 'optgroup') w(k); });
  w(n);
  return r;
}
const dom7OText = (o) => String(o.text || '').replace(/\s+/g, ' ').trim();
const dom7OVal = (o) => { const v = o.attr('value'); return v == null ? dom7OText(o) : v; };
// Выбранный вариант (узел) или null: запись W.sel / состояние S.sel, иначе атрибут selected, иначе первый.
function dom7Cur(S, n) {
  const os = dom7Opts(n);
  if (S && S.sel && Object.prototype.hasOwnProperty.call(S.sel, n.ix)) { const ox = S.sel[n.ix]; return ox < 0 ? null : os.find((x) => x.ix === ox) || null; }
  return os.find((x) => x.attr('selected') != null) || os[0] || null;
}
const dom7Chk = (S, n) => (S && S.chk && Object.prototype.hasOwnProperty.call(S.chk, n.ix) ? S.chk[n.ix] : n.attr('checked') != null);
const dom7Has = (a, b) => { for (let x = b; x; x = x.par) if (x === a) return true; return false; };
function dom7Labels(pg, n) {
  return pg.nodes.filter((x) => x.tag === 'label' && ((n.id && x.attr('for') === n.id) || dom7Has(x, n)));
}
function dom7Fields(n) { // у элемента есть вложенные поля
  return n.kids.some((k) => k.tag === 'input' || k.tag === 'select' || k.tag === 'textarea' || dom7Fields(k));
}
// Ярлык строки «Hodisalar»: placeholder → текст label (без текста вложенных полей) → собственный текст элемента без вложенных полей → #id.
function dom7Label(page, n) {
  const ph = n.tag === 'input' ? dom6Attr(n, 'placeholder') : '';
  if (ph) return ph;
  const lb = dom7Labels(page, n)[0];
  const lt = lb ? String(lb.text || '').replace(/\s+/g, ' ').trim() : '';
  if (lt) return lt;
  if (!dom7Fields(n) && n.text) return String(n.text).replace(/\s+/g, ' ').trim();
  return n.id ? '#' + n.id : n.tag;
}
Object.assign(JE_UI, { checkedLine: 'checked: {v}' });
Object.assign(JE_EXT, {
  w7: null,
  get: (o, key) => {
    const W = JE_EXT.w7;
    if (W && o && o.$dom === 'el') {
      const k = String(key), pg = JE_EXT.page, n = o.n;
      if (n.tag === 'select') {
        const os = dom7Opts(n), cur = dom7Cur(W, n);
        if (k === 'value') return cur ? dom7OVal(cur) : '';
        if (k === 'selectedIndex') return cur ? os.indexOf(cur) : -1;
        if (k === 'options') return domList(pg, 'HTMLOptionsCollection', os);
        if (k === 'selectedOptions') return domList(pg, 'HTMLCollection', cur ? [cur] : []);
        if (k === 'length') return os.length;
        if (k === 'type') return 'select-one';
        if (k === 'labels') return domList(pg, 'NodeList', dom7Labels(pg, n));
        if (k === 'textContent' || k === 'innerText') return os.map(dom7OText).join(' ');
        if (k === 'innerHTML') return os.map((x) => '<option' + x.attrs.map(([a, v]) => ' ' + a + (v == null ? '' : '="' + v + '"')).join('') + '>' + dom7OText(x) + '</option>').join('');
        if (k === 'text' || k === 'checked' || k === 'src' || k === 'href' || k === 'alt' || k === 'placeholder') return undefined;
      } else if (n.tag === 'option') {
        const sel = dom7Opts(n.par && n.par.tag === 'optgroup' ? n.par.par : n.par || n);
        if (k === 'value') return dom7OVal(n);
        if (k === 'text') return dom7OText(n);
        if (k === 'label') { const l = n.attr('label'); return l == null || l === '' ? dom7OText(n) : l; }
        if (k === 'selected') { const s = n.par ? dom7Cur(W, n.par.tag === 'optgroup' ? n.par.par : n.par) : null; return s === n; }
        if (k === 'index') return sel.indexOf(n);
        if (k === 'defaultSelected') return n.attr('selected') != null;
        if (k === 'disabled') return n.attr('disabled') != null;
      } else if (dom7BoxN(n)) {
        if (k === 'checked') return dom7Chk(W, n);
        if (k === 'defaultChecked') return n.attr('checked') != null;
        if (k === 'value') { const v = n.attr('value'); return v == null ? 'on' : v; }
        if (k === 'indeterminate') return false;
      }
    }
    return DOM7_GET0(o, key);
  },
  set: (ctx, o, key, v) => {
    const W = JE_EXT.w7;
    if (W && o && o.$dom === 'el') {
      const k = String(key), n = o.n;
      if (n.tag === 'select') {
        if (k === 'value' || k === 'selectedIndex') {
          const os = dom7Opts(n);
          let t = null;
          if (k === 'value') { const s = jsShow(prim(v)); t = os.find((x) => dom7OVal(x) === s) || null; } else { const i = Math.trunc(Number(prim(v))); t = Number.isFinite(i) && i >= 0 ? os[i] || null : null; }
          W.sel[n.ix] = t ? t.ix : -1;
          W.writes.push({ st: ctx.steps.length, line: ctx.cur, kind: 'sel', ix: n.ix, opt: W.sel[n.ix] });
          return;
        }
        if (k === 'textContent' || k === 'innerText' || k === 'innerHTML') return;
      } else if (dom7BoxN(n) && k === 'checked') {
        W.chk[n.ix] = !!v;
        W.writes.push({ st: ctx.steps.length, line: ctx.cur, kind: 'chk', ix: n.ix, val: !!v });
        return;
      }
    }
    DOM7_SET0(ctx, o, key, v);
  },
  // Действия страницы после основного кода (вызывается из dom5.after): выбор в списке, нажатие на флажок, Enter, уход из поля.
  act6: (c, i, U) => {
    const W = JE_EXT.w7;
    const t = c.act;
    const W6 = JE_EXT.w6;
    const { ctx, mk, done, fire, pg } = U;
    if (!W) return DOM7_ACT0(c, i, U);
    const node = pg.nodes[c.ix];
    const fval = (ix) => { const x = pg.nodes[ix]; return x && x.tag === 'input' && !dom7BoxN(x) ? dom6Val(W6, pg, ix) : undefined; };
    const stateOf = (ix) => { const x = pg.nodes[ix]; if (!x) return undefined; if (x.tag === 'select') { const cu = dom7Cur(W, x); return { k: 'sel', v: cu ? dom7OVal(cu) : '' }; } if (dom7BoxN(x)) return { k: 'chk', v: dom7Chk(W, x) }; const f = fval(ix); return f === undefined ? undefined : { k: 'val', v: f }; };
    if (!DOM7_ACTS[t]) {
      if ((t === 'ch' || t === 'er') && node && W.foc !== c.ix) { W.foc = c.ix; W.base[c.ix] = fval(c.ix) || ''; if (W6) W6.focused = false; } // ввод в другое поле — снова focus
      return DOM7_ACT0(c, i, U);
    }
    if (!node) return false;
    let stop = false, r = null;
    const f = (type, ix, detail, props, nob) => {
      if (stop) return;
      const n0 = r.evs.length;
      if (fire(r, type, ix, detail || 0, props || null, nob)) stop = true;
      if (type === 'change' && r.evs.length === n0) r.evs.push({ type: 'change', fns: [], val: undefined });
      if (r.evs.length > n0) r.evs[n0].v7 = stateOf(ix);
    };
    const baseOf = (ix) => (Object.prototype.hasOwnProperty.call(W.base, ix) ? W.base[ix] : dom6Attr(pg.nodes[ix], 'value'));
    const focusTo = (ix) => {
      if (W.foc === ix) return;
      if (W.foc != null) { f('blur', W.foc, 0, null, true); f('focusout', W.foc); }
      f('focus', ix, 0, null, true); f('focusin', ix);
      W.foc = ix;
      const v = fval(ix);
      if (v !== undefined) W.base[ix] = v;
      if (W6) W6.focused = v !== undefined;
    };
    const changeIf = (ix) => { const v = fval(ix); if (v !== undefined && v !== baseOf(ix)) { W.base[ix] = v; f('change', ix); } };
    const mark = (extra) => { ctx.steps.push(Object.assign({ line: 0, mem: memSnap(ctx), clickMark: i + 1, ix: c.ix, act7: t }, extra || {})); r = mk(i + 1, { ix: c.ix, kind7: t, st0: ctx.steps.length - 1 }); };
    const mid = (extra) => ctx.steps.push(Object.assign({ line: 0, mem: memSnap(ctx), act7: t }, extra));
    if (t === 'pick') {
      if (node.tag !== 'select') return false;
      const tgt = dom7Opts(node).find((x) => dom7OVal(x) === String(c.v));
      mark({ open7: { ix: c.ix, hl: tgt ? tgt.ix : null } });
      if (!tgt) { W.miss.push({ i, v: c.v, ix: c.ix }); r.miss = true; done(r); return false; }
      r.opt = dom7OText(tgt);
      f('pointerdown', c.ix, 1); f('mousedown', c.ix, 1); focusTo(c.ix);
      const was = dom7Cur(W, node);
      W.sel[c.ix] = tgt.ix;
      mid({ sel7: { ix: c.ix, opt: tgt.ix, same: was === tgt } });
      if (was !== tgt) { f('input', c.ix); f('change', c.ix); }
      f('mouseup', c.ix, 1); f('click', c.ix, 1);
    } else if (t === 'tick') {
      if (!dom7BoxN(node)) return false;
      mark();
      f('pointerdown', c.ix, 1); f('mousedown', c.ix, 1); focusTo(c.ix); f('pointerup', c.ix, 1); f('mouseup', c.ix, 1);
      const nv = !dom7Chk(W, node);
      W.chk[c.ix] = nv;
      r.tog = nv;
      mid({ tog7: { ix: c.ix, val: nv } });
      f('click', c.ix, 1); f('input', c.ix); f('change', c.ix);
    } else if (t === 'enter') {
      mark({ val7: fval(c.ix) });
      focusTo(c.ix);
      f('keydown', c.ix, 0, { key: 'Enter' }); f('keypress', c.ix, 0, { key: 'Enter' });
      changeIf(c.ix);
      if (!(JE_EXT.enter8 && JE_EXT.enter8(c, U, f, r))) f('keyup', c.ix, 0, { key: 'Enter' }); // неявная отправка анкеты (Урок 30, dom8.part.jsx)
    } else {
      mark();
      f('pointerdown', c.ix, 1); f('mousedown', c.ix, 1);
      if (W.foc != null) { const was = W.foc; changeIf(was); f('blur', was, 0, null, true); f('focusout', was); W.foc = null; if (W6) W6.focused = false; }
      if (node.tag === 'input' || node.tag === 'select' || node.tag === 'textarea' || node.tag === 'button' || node.tag === 'a') { f('focus', c.ix, 0, null, true); f('focusin', c.ix); W.foc = c.ix; const v = fval(c.ix); if (v !== undefined) { W.base[c.ix] = v; if (W6) W6.focused = true; } }
      f('pointerup', c.ix, 1); f('mouseup', c.ix, 1); f('click', c.ix, 1);
    }
    done(r);
    return stop;
  }
});
// Выполнить скрипт на странице со списком и флажком: как domTrace6, плюс dom7w у шагов записи, tr.sel7, tr.chk7, tr.miss7.
function domTrace7(lines, page, file, opts) {
  const W = { sel: {}, chk: {}, foc: null, base: {}, writes: [], miss: [] };
  JE_EXT.w7 = W;
  let tr;
  try { tr = domTrace6(lines, page, file, opts); } finally { JE_EXT.w7 = null; }
  W.writes.forEach((e) => {
    let j = e.st;
    while (j < tr.steps.length && !(tr.steps[j].line === e.line && tr.steps[j].call == null && tr.steps[j].ret == null)) j += 1;
    if (j >= tr.steps.length) j = Math.min(e.st, tr.steps.length - 1);
    if (j < 0) return;
    tr.steps[j].dom7w = e;
  });
  tr.sel7 = Object.assign({}, W.sel);
  tr.chk7 = Object.assign({}, W.chk);
  tr.miss7 = W.miss;
  return tr;
}
// Серия из описания: [{ pick: 'hard' }, { tick: true }, { type: 'Ali' }, { enter: true }, { leave: ix }, { click: ix }] → действия для opts.clicks.
// sel — номер списка, box — номер флажка, fld — номер поля ввода; leave без номера — нажатие на body.
function dom7Series(ix, spec) {
  const out = [];
  const x6 = ix.fld != null ? ix.fld : ix.sel != null ? ix.sel : ix.box;
  (spec || []).forEach((x) => {
    if (x.pick != null) out.push({ act: 'pick', ix: ix.sel, v: x.pick, dt: x.dt });
    else if (x.tick != null) out.push({ act: 'tick', ix: ix.box, dt: x.dt });
    else if (x.enter != null) out.push({ act: 'enter', ix: ix.fld, dt: x.dt });
    else if (x.leave != null) out.push({ act: 'leave', ix: x.leave === true ? 3 : x.leave, dt: x.dt });
    else dom6Series(x6, [x]).forEach((a) => out.push(a));
  });
  return out;
}
// Состояние выбора после первых k шагов: { sel: { ix: номер варианта }, chk: { ix: boolean } }.
function dom7At(T, k) {
  const S = { sel: {}, chk: {} };
  ((T && T.steps) || []).slice(dom8From(T, k), k).forEach((s) => {
    if (s.sel7) S.sel[s.sel7.ix] = s.sel7.opt;
    if (s.tog7) S.chk[s.tog7.ix] = s.tog7.val;
    if (s.dom7w) { if (s.dom7w.kind === 'sel') S.sel[s.dom7w.ix] = s.dom7w.opt; else S.chk[s.dom7w.ix] = s.dom7w.val; }
  });
  return S;
}
const dom7Show = (v) => (v == null ? '' : v.k === 'chk' ? JE_UI.checkedLine.replace('{v}', String(v.v)) : JE_UI.valueLine.replace('{v}', v.v));
// Строки журнала «Hodisalar»: как dom6Rows, ярлык по правилу F, в конце строки — v7 (значение списка, галочка, поле).
function dom7Rows(T, k) {
  const rows = [];
  let n = 0;
  ((T && T.clicks5) || []).forEach((c) => {
    if (c.n === 0 || k < c.st0 + 1) return;
    const finished = k >= c.st1;
    const lines = (T.items || []).slice(c.out0, c.out1).filter((x) => x.type === 'log');
    (c.evs || []).forEach((e, j) => {
      n += 1;
      const node = T.page.nodes[c.ix];
      rows.push({ n, type: e.type, ix: c.ix, label: node ? dom7Label(T.page, node) : '', fns: e.fns, v7: e.v7, val: e.val, out: finished && lines[0] ? lines[0].text : undefined, done: finished, cur: !finished && j === c.evs.length - 1 });
    });
  });
  return rows;
}
// Страница с текущим выбором: копия узлов — у выбранного варианта атрибут selected (у остальных нет), у флажка — checked; нет выбранного — data-jsel="-1".
function dom7Page(page, S) {
  if (!S || (!Object.keys(S.sel).length && !Object.keys(S.chk).length)) return page;
  const mkc = (n, par, attrs) => { const c = Object.assign({}, n, { par }); if (attrs) { c.attrs = attrs; c.attr = (k) => { const a = attrs.find((x) => x[0] === k); return a ? (a[1] == null ? '' : a[1]) : null; }; } return c; };
  const cl = (n, par) => {
    let attrs = null;
    if (n.tag === 'option') {
      const sel = n.par && n.par.tag === 'select' ? n.par : n.par && n.par.par && n.par.par.tag === 'select' ? n.par.par : null;
      if (sel && Object.prototype.hasOwnProperty.call(S.sel, sel.ix)) { attrs = n.attrs.filter((x) => x[0] !== 'selected'); if (S.sel[sel.ix] === n.ix) attrs.push(['selected', '']); }
    } else if (n.tag === 'select' && Object.prototype.hasOwnProperty.call(S.sel, n.ix)) {
      attrs = n.attrs.filter((x) => x[0] !== 'data-jsel'); if (S.sel[n.ix] < 0) attrs.push(['data-jsel', '-1']);
    } else if (dom7BoxN(n) && Object.prototype.hasOwnProperty.call(S.chk, n.ix)) {
      attrs = n.attrs.filter((x) => x[0] !== 'checked'); if (S.chk[n.ix]) attrs.push(['checked', '']);
    }
    const c = mkc(n, par, attrs);
    c.kids = n.kids.map((x) => cl(x, c));
    return c;
  };
  return Object.assign({}, page, { body: cl(page.body, null) });
}
// Вычисленный фон элемента (из style) после k шагов: значение background-color или ''.
function dom7Bg(tr, ix, k) {
  const n = tr.page.nodes[ix];
  if (!n) return '';
  const st = dom4At(tr, k == null ? tr.steps.length : k)[ix];
  const css = st ? st.s : n.attr('style');
  const m = /(?:^|;)\s*background(?:-color)?\s*:\s*([^;]+)/i.exec(css || '');
  return m ? m[1].trim().toLowerCase() : '';
}
// Таблица действий: снимок после каждого действия серии (и нажатия): что сделано, состояние, вызовы, вывод, ошибка, тексты, показ, фон.
// ixs — узлы, чьи тексты, показ и фон нужны. Возвращает [{ n, kind, ix, label, tog, state, typed, calls, fns, out, err, texts, hid, bg, miss }].
function dom7Snaps(tr, ixs) {
  const typed = {};
  const rows = [];
  (tr.clicks5 || []).forEach((c) => {
    if (!c.n) return;
    if (c.act) typed[c.ix] = c.act === 'ch' ? (typed[c.ix] || '') + c.ch : (typed[c.ix] || '').slice(0, -1);
    const k = c.st1;
    const x = tr.page.nodes[c.ix];
    const S = dom7At(tr, k);
    const vals = dom6Vals(tr, k);
    const tx = domTxAt(tr, k);
    const texts = {}, hid = {}, bg = {};
    (ixs || []).forEach((ix) => { const n = tr.page.nodes[ix]; texts[ix] = n ? dom3Text(n, { tx }) : ''; hid[ix] = dom6Hidden(tr, ix, k); bg[ix] = dom7Bg(tr, ix, k); });
    const out = (tr.items || []).slice(c.out0, c.out1).filter((y) => y.type === 'log').map((y) => y.text);
    const er = (tr.items || []).slice(c.out0, c.out1).find((y) => y.type === 'err');
    let state = null;
    if (x && x.tag === 'select') { const cu = dom7Cur(S, x); state = { k: 'sel', v: cu ? dom7OVal(cu) : '' }; } else if (x && dom7BoxN(x)) state = { k: 'chk', v: dom7Chk(S, x) };
    else if (x && x.tag === 'input' && Object.prototype.hasOwnProperty.call(vals, c.ix)) state = { k: 'val', v: vals[c.ix] };
    rows.push({ n: c.n, kind: c.kind7 || (c.act ? c.act : 'click'), ix: c.ix, label: c.opt != null ? c.opt : c.ch != null ? c.ch : '', tog: c.tog, state, typed: c.act ? typed[c.ix] : null, calls: c.calls, fns: c.fns, out, err: er ? er.text : null, texts, hid, bg, miss: !!c.miss, reload: !!c.reload8 });
  });
  return rows;
}

// ── ВИД (Урок 29) ────────────────────────────────────────────────────────────
// Вид шага: к виду Урока 28 — st7 (выбор), rows7 (журнал), open7 (открытый список на шаге-метке выбора).
function dom7Extra(T, A) {
  const n = ((T && T.steps) || []).length;
  const k = Math.min(A.k || 0, n);
  const st = k && n ? T.steps[k - 1] : null;
  return Object.assign(A, { st7: dom7At(T, k), rows7: T && T.clicks5 ? dom7Rows(T, k) : [], open7: st && st.open7 ? st.open7 : null });
}
const domView7 = (T, k, s, code) => dom7Extra(T, domView6(T, k, s, code));
function useDomAnim7(tr, key, ms, scanMs, code) {
  const A = useDomAnim6(tr, key, ms, scanMs, code);
  return dom7Extra(tr || { steps: [] }, A);
}
// Честная страница с настоящими полем, списком и галочкой: ученик нажимает и выбирает в iframe; onLive({ k, ix, … }) — по действию:
// { k: 'ch' | 'er', ix, ch } (поле, как в Уроке 28), { k: 'pick', ix, v }, { k: 'tick', ix }, { k: 'enter', ix }, { k: 'leave', ix } (поле потеряло фокус),
// { k: 'click', ix }. open — открытый список показа { ix, hl }: рисуется поверх страницы под элементом (нет места — над ним), cur — стрелка мыши.
function DomFrame7({ html, css, cls, onLive, cur, press, open, resetKey, blurKey, flash }) {
  const ref = useRef(null);
  const live = useRef(onLive);
  live.current = onLive;
  const [h, setH] = useState(120);
  const [pos, setPos] = useState(null);
  const [dd, setDd] = useState(null);
  const src = useMemo(() => '<!DOCTYPE html><html><head><meta charset="utf-8"><style>' + DOM4_FRAME + '@media (max-width:440px){html{zoom:.76}}input,select{font:inherit;box-sizing:border-box;padding:5px 8px;border:1.5px solid #CBD5E1;border-radius:8px;max-width:100%}input[type=checkbox]{padding:0;width:16px;height:16px;vertical-align:-3px;margin:0 6px 0 0}select{background:#fff}input:focus,select:focus{outline:2px solid #FA4F28;outline-offset:1px;border-color:#FA4F28}input::placeholder{color:#9CA3AF}label{display:block;margin:0 0 6px}button{font:inherit;cursor:pointer}' + (css || '') + DOM4_OVL + '</style></head><body></body></html>', [css]);
  const put = () => {
    const f = ref.current;
    const d = f && f.contentDocument;
    if (!d || !d.body) return;
    if (!d.__t7) {
      d.__t7 = 1;
      d.__old = {};
      const ixOf = (e) => { const t = e.target && e.target.closest ? e.target.closest('[data-ji]') : null; return t ? Number(t.getAttribute('data-ji')) : null; };
      d.addEventListener('click', (e) => {
        const ix = ixOf(e);
        if (!live.current || ix == null) return;
        const t = e.target;
        if (t && t.tagName === 'INPUT' && t.type === 'checkbox') return; // галочка — в change
        if (t && t.tagName === 'SELECT') return;
        live.current({ k: 'click', ix });
      });
      d.addEventListener('change', (e) => {
        const t = e.target;
        if (!t || !live.current) return;
        const ix = Number(t.getAttribute('data-ji'));
        if (t.tagName === 'SELECT') { const o = t.options[t.selectedIndex]; live.current({ k: 'pick', ix, v: o ? (o.hasAttribute('value') ? o.getAttribute('value') : o.textContent.replace(/\s+/g, ' ').trim()) : '' }); } else if (t.tagName === 'INPUT' && t.type === 'checkbox') live.current({ k: 'tick', ix });
      });
      d.addEventListener('submit', (e) => { e.preventDefault(); const f = e.target && e.target.closest ? e.target.closest('[data-ji]') : null; if (live.current) live.current({ k: 'send', ix: f ? Number(f.getAttribute('data-ji')) : null }); }); // анкета (Урок 30): страница не уходит, урок решает сам
      d.addEventListener('keydown', (e) => {
        const t = e.target;
        if (e.key === 'Enter' && t && t.tagName === 'INPUT' && t.type !== 'checkbox' && live.current) live.current({ k: 'enter', ix: Number(t.getAttribute('data-ji')) });
      });
      d.addEventListener('focusout', (e) => {
        const t = e.target;
        if (t && t.tagName === 'INPUT' && t.type !== 'checkbox' && live.current) { const to = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('[data-ji]') : null; live.current({ k: 'leave', ix: Number(t.getAttribute('data-ji')), to: to ? Number(to.getAttribute('data-ji')) : null }); }
      });
      d.addEventListener('input', (e) => {
        const t = e.target;
        if (!t || t.tagName !== 'INPUT' || t.type === 'checkbox' || !live.current) return;
        const ix = Number(t.getAttribute('data-ji'));
        const was = d.__old[ix] != null ? d.__old[ix] : '';
        const now = t.value;
        d.__old[ix] = now;
        if (now.length > was.length && now.slice(0, was.length) === was) now.slice(was.length).split('').forEach((ch) => live.current({ k: 'ch', ix, ch }));
        else if (now.length < was.length && was.slice(0, now.length) === now) for (let j = 0; j < was.length - now.length; j += 1) live.current({ k: 'er', ix });
        else { for (let j = 0; j < was.length; j += 1) live.current({ k: 'er', ix }); now.split('').forEach((ch) => live.current({ k: 'ch', ix, ch })); }
      });
    }
    const body = d.body;
    if (body.__h !== html) {
      const tmp = d.createElement('div');
      tmp.innerHTML = html;
      const same = (a, b) => a.nodeType === b.nodeType && (a.nodeType !== 1 || (a.tagName === b.tagName && a.getAttribute('data-ji') === b.getAttribute('data-ji') && a.childNodes.length === b.childNodes.length));
      const deep = (a, b) => {
        if (a.childNodes.length !== b.childNodes.length) return false;
        for (let i = 0; i < a.childNodes.length; i += 1) if (!same(a.childNodes[i], b.childNodes[i])) return false;
        for (let i = 0; i < a.childNodes.length; i += 1) if (a.childNodes[i].nodeType === 1 && !deep(a.childNodes[i], b.childNodes[i])) return false;
        return true;
      };
      const syncSel = (x, y) => {
        const miss = y.getAttribute('data-jsel') === '-1';
        const si = Array.from(y.querySelectorAll('option')).findIndex((o) => o.hasAttribute('selected'));
        const want = miss ? -1 : si < 0 ? 0 : si;
        if (x.selectedIndex !== want) x.selectedIndex = want;
      };
      const patch = (a, b) => {
        for (let i = 0; i < a.childNodes.length; i += 1) {
          const x = a.childNodes[i], y = b.childNodes[i];
          if (x.nodeType === 3) { if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue; continue; }
          const focused = x === d.activeElement;
          const names = {};
          for (const at of Array.from(y.attributes)) { names[at.name] = 1; if (x.getAttribute(at.name) !== at.value && !(focused && at.name === 'value')) x.setAttribute(at.name, at.value); }
          for (const at of Array.from(x.attributes)) if (!names[at.name] && !(focused && at.name === 'value')) x.removeAttribute(at.name);
          if (x.tagName === 'INPUT' && x.type === 'checkbox') { const c = y.hasAttribute('checked'); if (x.checked !== c) x.checked = c; }
          else if (x.tagName === 'INPUT' && !focused) { const v = y.getAttribute('value') || ''; if (x.value !== v) x.value = v; d.__old[Number(x.getAttribute('data-ji'))] = v; }
          patch(x, y);
          if (x.tagName === 'SELECT') syncSel(x, y);
        }
      };
      if (body.__h != null && deep(body, tmp)) patch(body, tmp); else { body.innerHTML = html; body.querySelectorAll('select').forEach((x) => syncSel(x, x)); }
      body.__h = html;
      body.querySelectorAll('input[data-ji]').forEach((x) => { if (x.type !== 'checkbox' && x !== d.activeElement && d.__old[Number(x.getAttribute('data-ji'))] == null) d.__old[Number(x.getAttribute('data-ji'))] = x.value; });
    }
    const nh = Math.ceil(body.getBoundingClientRect().height);
    if (nh > 0) setH((x) => (Math.abs(x - nh) > 1 ? nh : x));
    const el = cur != null ? d.querySelector('[data-ji="' + cur + '"]') : null;
    if (el) { const r = el.getBoundingClientRect(); const np = { x: Math.round(r.left + Math.min(r.width * 0.62, 90)), y: Math.round(r.top + r.height * 0.7) }; setPos((o) => (o && o.x === np.x && o.y === np.y ? o : np)); } else setPos((o) => (o ? null : o));
    const se = open ? d.querySelector('select[data-ji="' + open.ix + '"]') : null;
    if (se) {
      const r = se.getBoundingClientRect();
      const items = Array.from(se.options).map((o, j) => ({ t: o.textContent.replace(/\s+/g, ' ').trim(), cur: j === se.selectedIndex, hl: open.hl != null && o.getAttribute('data-ji') === String(open.hl) }));
      const want = items.length * 26 + 8;
      const below = Math.max(nh, d.documentElement.clientHeight || nh) - r.bottom;
      const up = below < want && r.top > below;
      const nd = { x: Math.round(r.left), w: Math.round(r.width), y: Math.round(up ? Math.max(0, r.top - want - 2) : r.bottom + 2), items };
      setDd((o) => (o && JSON.stringify(o) === JSON.stringify(nd) ? o : nd));
    } else setDd((o) => (o ? null : o));
  };
  useLayoutEffect(put);
  // Сброс (запуск кода, вход на экран): поля пустеют, галочки и списки — как в разметке, как после перезагрузки страницы.
  useEffect(() => {
    const d = ref.current && ref.current.contentDocument;
    if (!d || !d.body) return;
    d.body.querySelectorAll('input[data-ji]').forEach((x) => { if (x.type === 'checkbox') x.checked = x.hasAttribute('checked'); else { x.value = x.getAttribute('value') || ''; d.__old[Number(x.getAttribute('data-ji'))] = x.value; } });
    d.body.querySelectorAll('select[data-ji]').forEach((x) => { const si = Array.from(x.options).findIndex((o) => o.hasAttribute('selected')); x.selectedIndex = x.getAttribute('data-jsel') === '-1' ? -1 : si < 0 ? 0 : si; });
  }, [resetKey]);
  useEffect(() => {
    const d = ref.current && ref.current.contentDocument;
    if (d && d.activeElement && d.activeElement.blur) d.activeElement.blur();
    const f = ref.current;
    if (f && f.blur) f.blur();
  }, [blurKey]);
  return (
    <div className={'je5-fw' + (flash ? ' is-rl' : '')}>
      <iframe ref={ref} className={'je4-frame' + (cls ? ' ' + cls : '')} srcDoc={src} sandbox="allow-same-origin allow-forms" onLoad={put} style={{ height: h + 'px' }} title="page" scrolling="no" />
      {dd ? <div className="je7-dd" style={{ left: dd.x + 'px', top: dd.y + 'px', minWidth: dd.w + 'px' }} aria-hidden="true">{dd.items.map((o, j) => <div key={j} className={'je7-di' + (o.hl ? ' is-hl' : '') + (o.cur ? ' is-cur' : '')}><i>{o.cur ? '✓' : ''}</i>{o.t}</div>)}</div> : null}
      {pos ? <span key={'c' + (press || 0)} className={'je5-cur' + (press ? ' is-press' : '')} style={{ left: pos.x + 'px', top: pos.y + 'px' }} aria-hidden="true"><svg viewBox="0 0 16 22" width="16" height="22"><path d="M1 1l0 17 4.5-4.2 3.2 7.4 3-1.3-3.2-7.2 6.2-.2z" fill="#111" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" /></svg></span> : null}
    </div>
  );
}
// Журнал «Hodisalar»: «3 · change · Qiyinlik → show · value: "hard"»; без слушателя — «—» серым.
function Dom7Journal({ rows, empty }) {
  const pick = usePick();
  if (!rows || !rows.length) return <div className="je5-clk is-empty">{pick(empty || UI.clickNo)}</div>;
  return (
    <div className="je5-clk je6-ev" translate="no">
      {rows.map((r) => (
        <div key={r.n} className={'je5-row' + (r.cur ? ' is-cur' : '') + (r.fns && r.fns.length ? '' : ' is-none')}>
          <span className="je5-n">{r.n}</span><span className="je5-d"> · </span><span className="je6-ty">{r.type}</span><span className="je5-d"> · </span><span className="je5-t">{String(r.label).slice(0, 14)}</span><span className="je5-d"> → </span>
          {r.fns && r.fns.length ? <b className="je5-f">{r.fns.join(', ')}</b> : <span className="je5-f is-none">—</span>}
          {r.v7 ? <span className="je5-o"> · {r.v7.k === 'chk' ? JE_UI.checkedLine.replace('{v}', String(r.v7.v)) : r.v7.k === 'sel' ? '"' + r.v7.v + '"' : '"' + r.v7.v + '"'}</span> : r.val != null ? <span className="je5-o"> · "{r.val}"</span> : r.out != null ? <span className="je5-o"> · {r.out}</span> : null}
        </div>
      ))}
    </div>
  );
}
// Значения в «Памяти»: список — value: "hard"; флажок — checked: true и value: "on"; поле — value: "Kod" (по именам коробок с элементом).
function Dom7Vals({ mem, S, vals, page, cls }) {
  const list = (mem || []).filter((b) => !b.fr && isDomEl(b.val) && (b.val.n.tag === 'select' || b.val.n.tag === 'input'));
  if (!list.length) return null;
  return (
    <div className={'je6-vl' + (cls ? ' ' + cls : '')} translate="no">
      {list.map((b) => {
        const n = b.val.n;
        const nn = page.nodes[n.ix] || n;
        if (n.tag === 'select') { const cu = dom7Cur(S, nn); const v = cu ? dom7OVal(cu) : ''; return <div key={b.name} className="je6-vr"><span className="je6-vn">{b.name}</span><code key={v}>{JE_UI.valueLine.replace('{v}', v)}</code></div>; }
        if (dom7BoxN(nn)) { const c = dom7Chk(S, nn); const vv = nn.attr('value'); return <div key={b.name} className="je6-vr"><span className="je6-vn">{b.name}</span><code key={String(c)} className={'je7-b is-' + c}>{JE_UI.checkedLine.replace('{v}', String(c))}</code><code className="je7-on">{JE_UI.valueLine.replace('{v}', vv == null ? 'on' : vv)}</code></div>; }
        const v = vals && Object.prototype.hasOwnProperty.call(vals, n.ix) ? vals[n.ix] : dom6Attr(nn, 'value');
        return <div key={b.name} className="je6-vr"><span className="je6-vn">{b.name}</span><code key={v}>{JE_UI.valueLine.replace('{v}', v)}</code></div>;
      })}
    </div>
  );
}
