// =============================================================================
// ОБЩИЙ УЧЕБНЫЙ ДВИЖОК JAVASCRIPT — СЛОЙ DOM, ЧАСТЬ 10: убрать элемент со страницы (Урок 33 «Удаляем элементы: remove», 07.12.2026).
// Подключается в исходнике урока меткой FILE сразу после ../jsengine/dom9.part.jsx; CSS — ../jsengine/dom10.css после dom9.css.
// Решение: docs/resheniya-js/urok-33/03 (п. 5) поверх слоёв Уроков 23–32. Эталон — Chrome на компьютере.
//
// Что умеет (только в прогоне domTrace9 / domTrace10; без слоя слои Уроков 23–32 ведут себя, как раньше):
//   · el.remove() — снимает элемент с родителя; аргументы не смотрит (list.remove(vali) убирает list), возвращает undefined;
//     у элемента вне страницы (родителя нет) — ничего не меняет, без ошибки (событие op 'remove' с noop: true);
//   · убранный элемент остаётся жить: читается textContent, id, classList; append(el) возвращает его в конец (слой dom9);
//     «Память» (dom9Info): коробка элемента и коробки его потомков — пунктир «sahifada emas»;
//   · NodeList из querySelectorAll — снимок (слой dom2): length не меняется, убранные элементы в нём остаются;
//   · removeChild(узел) — убирает ребёнка и возвращает его; без аргумента — TypeError; не ребёнок — NotFoundError (как в Chrome);
//   · removeAttribute(имя) — снимает атрибут id/title; без аргумента — TypeError;
//   · события правок: tr.ev9 — op 'remove' { ix, par, pos, noop }; у шага — ev9; для вида: gone10 — убранные на этом шаге узлы,
//     pg10 — страница шага с ними на старых местах (флаг gone) — вкладка Elements зачёркивает их и гасит (DomEls10);
//   · «Hisob» (domCalc10): <ярлык> · JE_UI.removed / JE_UI.notOnPage; remove без вызова — JE_UI.notCalled (вне слоя — как прежде).
// Точки подключения: JE_EXT.get / JE_EXT.call (цепочка с dom9). Страница после прогона возвращается к index.html (dom9: restore).
// =============================================================================
const DOM10_GET0 = JE_EXT.get, DOM10_CALL0 = JE_EXT.call;
const DOM10_EL = { remove: 1, removeChild: 1, removeAttribute: 1 };
function dom10Call(ctx, W, f, vals) {
  const o = f.$this, nm = f.$fn, n = o.n;
  const done = (res) => { ctx.rec(res); return res; };
  const tch = new Set();
  if (nm === 'remove') {
    const par = n.par;
    if (!par) { dom9Rec(ctx, W, 'remove', n, { nm, noop: true }, tch); return done(undefined); }
    const pos = par.kids.indexOf(n);
    par.kids.splice(pos, 1);
    n.par = null;
    tch.add(par); tch.add(n);
    dom9Rec(ctx, W, 'remove', n, { nm, noop: false, par: par.ix, pos }, tch);
    return done(undefined);
  }
  if (nm === 'removeChild') {
    if (!vals.length) throw rtErr("TypeError: Failed to execute 'removeChild' on 'Node': 1 argument required, but only 0 present.");
    if (!isDomEl(vals[0])) throw rtErr("TypeError: Failed to execute 'removeChild' on 'Node': parameter 1 is not of type 'Node'.");
    const x = vals[0].n;
    if (x.par !== n) throw rtErr("NotFoundError: Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node.");
    const pos = n.kids.indexOf(x);
    n.kids.splice(pos, 1);
    x.par = null;
    tch.add(n); tch.add(x);
    dom9Rec(ctx, W, 'remove', x, { nm, noop: false, par: n.ix, pos }, tch);
    return done(vals[0]);
  }
  // removeAttribute
  if (!vals.length) throw rtErr("TypeError: Failed to execute 'removeAttribute' on 'Element': 1 argument required, but only 0 present.");
  const k = String(domStr(vals[0])).toLowerCase();
  const had = n.attrs.some((a) => a[0] === k);
  if (had && (k === 'id' || k === 'title')) {
    n.attrs = n.attrs.filter((a) => a[0] !== k);
    if (k === 'id') n.id = '';
    tch.add(n);
    dom9Rec(ctx, W, 'attr', n, { prop: k, old: 'x', val: null }, tch);
  }
  return done(undefined);
}
Object.assign(JE_EXT, {
  get: (o, key) => {
    if (JE_EXT.w9 && o.$dom === 'el' && DOM10_EL[key]) return { $fn: key, $dom: 'fn', $this: o };
    return DOM10_GET0(o, key);
  },
  call: (ctx, f, vals, line, nodeSrc) => {
    const W = JE_EXT.w9, o = f && f.$this;
    if (W && o && !f.ctor && o.$dom === 'el' && DOM10_EL[f.$fn]) return dom10Call(ctx, W, f, vals);
    return DOM10_CALL0(ctx, f, vals, line, nodeSrc);
  }
});
const domTrace10 = (lines, page, file, opts) => domTrace9(lines, page, file, opts);
// События убирания на шаге k (с реальным убиранием).
const dom10Rem = (T, k) => { const st = T && T.steps ? T.steps[k - 1] : null; return st && st.ev9 ? st.ev9.filter((e) => e.op === 'remove') : []; };
// Страница шага с только что убранными узлами на старых местах (флаг gone; без детей — одной строкой в Elements).
function dom10Gone(T, A) {
  const es = A && A.k && !A.scanning ? dom10Rem(T, A.k).filter((e) => !e.noop) : [];
  if (!es.length || !A.pg9) return { pg: A ? A.pg9 : null, gone: [] };
  const find = (n, ix) => (n.ix === ix ? n : n.kids.reduce((a, c) => a || find(c, ix), null));
  const body = A.pg9.body;
  const gone = [];
  es.forEach((e) => {
    const par = find(body, e.par);
    const o = dom9Node(T, e.ix);
    if (!par || !o) return;
    const g = Object.assign({}, o, { gone: true, kids: [], par, text: dom9TextS(T, A.S9 || {}, e.ix) });
    par.kids.splice(Math.min(e.pos, par.kids.length), 0, g);
    gone.push(e.ix);
  });
  return { pg: A.pg9, gone };
}
const dom10Extra = (T, A) => { const g = dom10Gone(T, A); return Object.assign(A, { gone10: g.gone, pg10: g.pg }); };
const domView10 = (T, k, s, code) => dom10Extra(T, domView9(T, k, s, code));
function useDomAnim10(tr, key, ms, scanMs, code) {
  const A = useDomAnim9(tr, key, ms, scanMs, code);
  return dom10Extra(tr || { items: [], steps: [], n: 0, page: { nodes: [] } }, A);
}
// «Hisob» шага: к записи слоя 9 добавляется итог убирания; remove без скобок — «команда не выполнена».
function domCalc10(code, tr, k, pick) {
  const es = dom10Rem(tr, k);
  const st = tr && tr.steps ? tr.steps[k - 1] : null;
  const src = st && st.line > 0 ? String(code[st.line - 1] || '').trim().replace(/;$/, '') : '';
  if (es.length) {
    const e = es[es.length - 1];
    return [src, '<' + domLabel(dom9Node(tr, e.ix)) + '> · ' + (pick ? pick(e.noop ? JE_UI.notOnPage : JE_UI.removed) : '')];
  }
  const m = /^([A-Za-z_$][\w$]*)\.(remove|removeChild|removeAttribute)$/.exec(src);
  if (m && pick && st && !st.call && !st.ret && !(st.ev9 && st.ev9.length)) return [src, pick(JE_UI.notCalled)];
  return domCalc9(code, tr, k, pick);
}
// Вкладка Elements, как DomEls, но убранные на этом шаге узлы (gone) — зачёркнутой строкой, которая сама гаснет.
function DomEls10({ page, S, ev, hot, txt }) {
  const rows = [];
  const evOf = (ix) => (ev || []).filter((e) => e.ix === ix);
  const walk = (n, d) => {
    if (n.gone) {
      rows.push(<div key={'g' + n.ix} className="je4-er is-gone" style={{ '--d': d }}><s><span className="j1-tb">&lt;</span><span className="j1-tn">{n.tag}</span>{n.id ? <> <span className="j1-an">id</span>=<span className="j1-av">"{n.id}"</span></> : null}<span className="j1-tb">&gt;</span><span className="je-htxt">{n.text}</span><span className="j1-tb">&lt;/</span><span className="j1-tn">{n.tag}</span><span className="j1-tb">&gt;</span></s></div>);
      return;
    }
    if (n.tag === '#text') { rows.push(<div key={n.ix} className={'je4-er' + (evOf(n.ix).length ? ' is-ch' : '')} style={{ '--d': d }}><span className="je-htxt">"{n.text}"</span></div>); return; }
    const es = evOf(n.ix);
    const e = es[es.length - 1];
    const attrs = dom4AttrsOf(n, S).map(([k, v], j) => <React.Fragment key={k + j}>{' '}<span className="j1-an">{k}</span>{v == null ? null : <>=<span className="j1-av">"{v}"</span></>}</React.Fragment>);
    const kids = n.kids || [];
    rows.push(
      <div key={n.ix} className={'je4-er' + (e ? ' is-ch' : '') + (hot === n.ix ? ' is-hot' : '')} style={{ '--d': d }}>
        <span className="j1-tb">&lt;</span><span className="j1-tn">{n.tag}</span>{attrs}<span className="j1-tb">&gt;</span>
        {kids.length ? null : <><span className="je-htxt">{n.text}</span><span className="j1-tb">&lt;/</span><span className="j1-tn">{n.tag}</span><span className="j1-tb">&gt;</span></>}
      </div>
    );
    if (kids.length && txt && n.text) rows.push(<div key={'t' + n.ix} className="je4-er" style={{ '--d': d + 1 }}><span className="je-htxt">{n.text}</span></div>);
    if (kids.length) { kids.forEach((x) => walk(x, d + 1)); rows.push(<div key={'c' + n.ix} className="je4-er" style={{ '--d': d }}><span className="j1-tb">&lt;/</span><span className="j1-tn">{n.tag}</span><span className="j1-tb">&gt;</span></div>); }
  };
  page.body.kids.forEach((n) => walk(n, 0));
  return <div className="je4-els" translate="no">{rows}</div>;
}
