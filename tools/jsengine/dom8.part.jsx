// =============================================================================
// ОБЩИЙ УЧЕБНЫЙ ДВИЖОК JAVASCRIPT — СЛОЙ DOM, ЧАСТЬ 8: анкета, submit, preventDefault и перезагрузка (Урок 30 «Формы: submit», 07.12.2026).
// Подключается в исходнике урока меткой FILE сразу после ../jsengine/dom7.part.jsx; CSS — ../jsengine/dom8.css после dom7.css.
// Решение: docs/resheniya-js/urok-30/03 (п. 5) поверх слоёв Уроков 23–29. Эталон — Chrome на компьютере.
//
// Что умеет (только в прогоне domTrace8 = domTrace7; без него слои Уроков 23–29 ведут себя, как раньше):
//   · событие — объект первого параметра слушателя (dom5.part.jsx): type, target, defaultPrevented, returnValue, submitter (у submit),
//     команды preventDefault(), stopPropagation(), stopImmediatePropagation(); запись returnValue = false отменяет, любая другая запись
//     (event.preventDefault = true) — свойство без действия; window.event нет (event без параметра — ReferenceError);
//   · шаги серии (dom8Series): { tap: ix } — нажать на элемент (как leave Урока 29: уход с прошлого, фокус), { press: ix } — нажать кнопку
//     отправки: tap → click → если не отменён — submit у анкеты (всплывает до document и window) → если не отменён — страница открывается
//     заново; { enter } — Enter в поле анкеты с кнопкой: keydown → keypress → change (если значение менялось) → синтетический click кнопки →
//     submit → перезагрузка; keyup — только если страница не открылась заново; остальные шаги — Уроки 28–29 (type, erase, pick);
//   · перезагрузка: шаг-метка reload8, затем скрипт выполняется с нуля (шаги с пометкой rl — вид не растягивает их по времени), значения,
//     тексты, классы и слушатели прошлой страницы пропадают (dom8From в dom.part.jsx); консоль и «Hodisalar» остаются;
//   · у записи действия: kind7 'tap' | 'press' | 'enter', reload8 (была перезагрузка), rl0 (номер шага-метки).
// =============================================================================
const DOM8_ACT0 = JE_EXT.act6, DOM8_GET0 = JE_EXT.get;
const dom8Has = (a, b) => { for (let x = b; x; x = x.par) if (x === a) return true; return false; };
const dom8Form = (n) => { for (let x = n; x; x = x.par) if (x.tag === 'form') return x; return null; };
const dom8IsSubmit = (n) => !!n && ((n.tag === 'button' && (n.attr('type') == null || n.attr('type') === 'submit')) || (n.tag === 'input' && n.attr('type') === 'submit'));
const dom8Btn = (pg, form) => pg.nodes.find((x) => dom8IsSubmit(x) && dom8Has(form, x)) || null;
// Страница открылась заново: забыть правки страницы, слушатели и выбранное; скрипт — с нуля.
function dom8Reload(U, r) {
  const ctx = U.ctx;
  const W5 = JE_EXT.w5, w3 = JE_EXT.w3, w4 = JE_EXT.w4, w6 = JE_EXT.w6, w7 = JE_EXT.w7;
  r.reload8 = true;
  r.rl0 = ctx.steps.length;
  if (w3) { w3.tx = {}; w3.exp = new Map(); }
  if (w4) w4.c = {};
  if (w6) { w6.val = {}; w6.focused = false; }
  if (w7) { w7.sel = {}; w7.chk = {}; w7.foc = null; w7.base = {}; }
  if (JE_EXT.w9) JE_EXT.w9.reset(); // Урок 32: дерево страницы — как в index.html
  W5.ls.length = 0;
  const stop = ctx.rerun();
  W5.waiting = W5.ls.length > 0;
  r.st1 = ctx.steps.length;
  r.out1 = ctx.out.length;
  return stop;
}
Object.assign(JE_EXT, {
  get: (o, key) => (o && o.$dom === 'el' && o.n.tag === 'form' && String(key) === 'value' ? undefined : DOM8_GET0(o, key)), // у анкеты value нет (Урок 30)
  // Неявная отправка: Enter в поле анкеты с кнопкой — браузер сам нажимает кнопку (click), потом submit. Возвращает true, если страница открылась заново.
  enter8: (c, U, f, r) => {
    const pg = U.pg, ctx = U.ctx, node = pg.nodes[c.ix];
    if (!node || node.tag !== 'input') return false;
    const form = dom8Form(node);
    const btn = form ? dom8Btn(pg, form) : null;
    if (!btn) return false;
    ctx.lastEv8 = null;
    f('click', btn.ix, 0);
    let ev = ctx.lastEv8;
    if (!ev || ev.prevented) return false;
    ctx.lastEv8 = null;
    f('submit', form.ix, 0, { submitter: btn.ix });
    ev = ctx.lastEv8;
    if (!ev || ev.prevented) return false;
    dom8Reload(U, r);
    return true;
  },
  act6: (c, i, U) => {
    if (c.act !== 'tap' && c.act !== 'press') return DOM8_ACT0(c, i, U);
    const ctx = U.ctx, pg = U.pg, W5 = JE_EXT.w5;
    const node = pg.nodes[c.ix];
    const stop = DOM8_ACT0(Object.assign({}, c, { act: 'leave' }), i, U);
    const r = W5.clicks[W5.clicks.length - 1];
    if (r) { r.kind7 = c.act; if (c.act === 'press' && node) r.opt = String(node.text || '').replace(/\s+/g, ' ').trim(); }
    if (stop || c.act !== 'press' || !node || !dom8IsSubmit(node) || !r) return stop;
    const form = dom8Form(node);
    const ev = ctx.lastEv8;
    if (!form || !ev || ev.type !== 'click' || ev.prevented) return false;
    ctx.lastEv8 = null;
    const st = U.fire(r, 'submit', form.ix, 0, { submitter: node.ix });
    r.st1 = ctx.steps.length; r.out1 = ctx.out.length;
    if (st) return true;
    const e2 = ctx.lastEv8;
    if (!e2 || e2.prevented) return false;
    return dom8Reload(U, r);
  }
});
// Серия: как dom7Series, плюс { tap: ix | true (поле) } и { press: ix | true (кнопка) }; ix — { fld, btn, sel }.
function dom8Series(ix, spec) {
  const out = [];
  (spec || []).forEach((x) => {
    if (x.tap != null) out.push({ act: 'tap', ix: x.tap === true ? ix.fld : x.tap, dt: x.dt });
    else if (x.press != null) out.push({ act: 'press', ix: x.press === true ? ix.btn : x.press, dt: x.dt });
    else dom7Series(ix, [x]).forEach((a) => out.push(a));
  });
  return out;
}
const domTrace8 = (lines, page, file, opts) => domTrace7(lines, page, file, opts);
// Строки «Hodisalar»: как dom7Rows, ярлык — у цели события (у анкеты — '@form'), после записи с перезагрузкой — разделитель { reload: true }.
function dom8Rows(T, k) {
  const rows = [];
  let n = 0;
  ((T && T.clicks5) || []).forEach((c) => {
    if (c.n === 0 || k < c.st0 + 1) return;
    const finished = k >= c.st1;
    const lines = (T.items || []).slice(c.out0, c.out1).filter((x) => x.type === 'log');
    (c.evs || []).forEach((e, j) => {
      n += 1;
      const ix = e.ix != null ? e.ix : c.ix;
      const node = T.page.nodes[ix];
      rows.push({ n, type: e.type, ix, label: !node ? '' : node.tag === 'form' ? '@form' : dom7Label(T.page, node), fns: e.fns, v7: e.v7, val: e.val, out: finished && lines[0] ? lines[0].text : undefined, done: finished, cur: !finished && j === c.evs.length - 1 });
    });
    if (c.reload8 && k > c.rl0) rows.push({ n: 'r' + c.n, reload: true });
  });
  return rows;
}
function dom8Extra(T, A) {
  const n = ((T && T.steps) || []).length;
  const k = Math.min(A.k || 0, n);
  const st = k && n ? T.steps[k - 1] : null;
  return Object.assign(A, { rl8: !!(st && st.reload8), rows7: T && T.clicks5 ? dom8Rows(T, k) : [] });
}
const domView8 = (T, k, s, code) => dom8Extra(T, domView7(T, k, s, code));
function useDomAnim8(tr, key, ms, scanMs, code) {
  const A = useDomAnim7(tr, key, ms, scanMs, code);
  return dom8Extra(tr || { steps: [] }, A);
}
// «Hodisalar» с разделителем перезагрузки и ярлыком анкеты.
function Dom8Journal({ rows, empty }) {
  const pick = usePick();
  if (!rows || !rows.length) return <div className="je5-clk is-empty">{pick(empty || UI.clickNo)}</div>;
  return (
    <div className="je5-clk je6-ev" translate="no">
      {rows.map((r) => (r.reload ? <div key={r.n} className="je8-rl">{'↻ '}{pick(UI.reloaded)}</div> : (
        <div key={r.n} className={'je5-row' + (r.cur ? ' is-cur' : '') + (r.fns && r.fns.length ? '' : ' is-none')}>
          <span className="je5-n">{r.n}</span><span className="je5-d"> · </span><span className="je6-ty">{r.type}</span><span className="je5-d"> · </span><span className="je5-t">{r.label === '@form' ? pick(UI.formLbl) : String(r.label).slice(0, 14)}</span><span className="je5-d"> → </span>
          {r.fns && r.fns.length ? <b className="je5-f">{r.fns.join(', ')}</b> : <span className="je5-f is-none">—</span>}
          {r.v7 ? <span className="je5-o"> · {r.v7.k === 'chk' ? JE_UI.checkedLine.replace('{v}', String(r.v7.v)) : '"' + r.v7.v + '"'}</span> : r.val != null ? <span className="je5-o"> · "{r.val}"</span> : r.out != null ? <span className="je5-o"> · {r.out}</span> : null}
        </div>
      )))}
    </div>
  );
}
