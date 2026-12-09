// =============================================================================
// ОБЩИЙ УЧЕБНЫЙ ДВИЖОК JAVASCRIPT — СЛОЙ DOM, ЧАСТЬ 3: текст элемента (Урок 25 «Меняем текст на странице», 06.12.2026; основа Уроков 26–27).
// Подключается в исходнике урока меткой FILE сразу после ../jsengine/dom2.part.jsx; CSS — ../jsengine/dom3.css после dom2.css.
// Решение: docs/resheniya-js/urok-25/03 (п. 5) поверх слоёв Уроков 23 (urok-23/03, п. 4.3) и 24 (urok-24/03, п. 5). Эталон — Chrome.
//
// Что умеет (только в прогоне domTrace3; без него слои Уроков 23–24 ведут себя, как раньше):
//   · чтение el.textContent / innerText / innerHTML — текст узла и потомков с учётом записанного в этом прогоне;
//   · запись el.textContent = v (и innerText, innerHTML): дети элемента заменяются одним текстом; приведение как в Chrome —
//     число → строка, null → "" (у textContent и undefined → ""), объект → [object Object], список → [object NodeList],
//     элемент → [object HTML…Element]; += работает; innerHTML со знаком < разбирается разбором index.html;
//   · модель страницы и index.html не меняются: записанное — наложение tr.tx { номер узла: { text, kids } }; вид страницы на шаге k —
//     domPageTx(page, domTxAt(tr, k)); у шага записи — domSet { ix, label, prop, old, val, o } (и domSets — все записи строки);
//   · запись другого имени у элемента или списка (textcontent, text, value, id, hidden …) — своё свойство (expando), как в Chrome:
//     страница прежняя, чтение отдаёт записанное; у списка [i] = … и length = … — молча без изменений; у document — молча;
//   · console.log(el) после записи — элемент с новым текстом;
//   · «Hisob» записи — правая часть по шагам и последний шаг «p#coins.textContent ← "Tangalar: 60"» (domCalc3);
//   · вид: у изменённого элемента is-ch и прежний текст зачёркнутым на миг (st.chg для DomPage2), читаемый el.textContent — яркая рамка.
// Ограничения: пробельные узлы контейнеров не воспроизводятся (текст детей — через пробел, как в слое Урока 23); глобальных свойств
// window (name …) нет — ReferenceError (решение G, 03 п. 1); настоящие id, className, hidden, style, classList — к Уроку 26.
// Точка подключения в ядре: setProp → JE_EXT.set (jsengine-core.jsx, пометка «Урок 25»); в dom2.part.jsx — st.chg у DomPage2.
// =============================================================================
const DOM3_GET0 = JE_EXT.get;
const DOM3_SHOW0 = JE_EXT.show;
const DOM3_TEXT = { textContent: 1, innerText: 1, innerHTML: 1 };
const dom3Own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const dom3Of = (n, W) => (W && W.tx[n.ix]) || null;
function dom3Text(n, W) {
  const o = dom3Of(n, W);
  const text = o ? o.text : n.text;
  const kids = o ? o.kids || [] : n.kids;
  return [text].concat(kids.map((k) => dom3Text(k, W))).filter(Boolean).join(' ');
}
const dom3Esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function dom3Html(n, W) {
  const o = dom3Of(n, W);
  const kids = o ? o.kids || [] : n.kids;
  return dom3Esc(o ? o.text : n.text) + kids.map((k) => {
    const a = k.attrs.map(([x, v]) => ' ' + x + (v == null ? '' : '="' + v + '"')).join('');
    return DOM_VOID[k.tag] ? '<' + k.tag + a + '>' : '<' + k.tag + a + '>' + dom3Html(k, W) + '</' + k.tag + '>';
  }).join('');
}
Object.assign(JE_EXT, {
  w3: null,
  get: (o, key) => {
    const W = JE_EXT.w3;
    if (W && (o.$dom === 'el' || o.$dom === 'list')) { const ex = W.exp.get(o); if (ex && dom3Own(ex, key)) return ex[key]; }
    if (o.$dom === 'el' && DOM3_TEXT[key]) return key === 'innerHTML' ? dom3Html(o.n, W) : dom3Text(o.n, W);
    return DOM3_GET0(o, key);
  },
  set: (ctx, o, key, v) => {
    const W = JE_EXT.w3;
    const k = String(key);
    if (!W || (o.$dom !== 'el' && o.$dom !== 'list')) return;
    if (o.$dom === 'list' && (k === 'length' || /^\d+$/.test(k))) return;
    const rec = { st: ctx.steps.length, line: ctx.cur, prop: k };
    if (o.$dom === 'el' && DOM3_TEXT[k]) {
      const n = o.n;
      const old = dom3Text(n, W);
      const s = v === null || (v === undefined && k === 'textContent') ? '' : jsShow(prim(v));
      let ov = { text: s };
      if (k === 'innerHTML' && s.indexOf('<') >= 0) {
        const pg = domPage([s]);
        const kids = pg.body.kids;
        const renum = (x) => { W.seq += 1; x.ix = 10000 + W.seq; x.ln = null; x.kids.forEach(renum); };
        kids.forEach(renum);
        ov = { text: pg.body.text, kids };
      }
      W.tx[n.ix] = ov;
      W.sets.push(Object.assign(rec, { ix: n.ix, label: domLabel(n), old, val: dom3Text(n, W), o: ov }));
      return;
    }
    let ex = W.exp.get(o);
    if (!ex) { ex = {}; W.exp.set(o, ex); }
    ex[k] = v;
    W.sets.push(Object.assign(rec, { ix: o.$dom === 'el' ? o.n.ix : null, label: o.$dom === 'el' ? domLabel(o.n) : null, exp: true, val: v }));
  },
  show: (v, top) => {
    const W = JE_EXT.w3;
    if (W && top && v && v.$dom === 'el' && W.tx[v.n.ix] && !DOM_VOID[v.n.tag]) {
      const n = v.n, o = W.tx[n.ix];
      return '<' + n.tag + n.attrs.map(([x, y]) => ' ' + x + (y == null ? '' : '="' + y + '"')).join('') + '>' + (o.kids && o.kids.length ? '…' : o.text) + '</' + n.tag + '>';
    }
    return DOM3_SHOW0(v, top);
  }
});
// Выполнить скрипт на странице с записью текста: как domTrace, плюс tr.tx (итоговое наложение), tr.sets и domSet у шагов.
function domTrace3(lines, page, file, opts) {
  const W = { tx: {}, exp: new Map(), sets: [], seq: 0 };
  JE_EXT.w3 = W;
  let tr;
  try { tr = domTrace(lines, page, file, opts); } finally { JE_EXT.w3 = null; }
  W.sets.forEach((e) => {
    let j = e.st;
    while (j < tr.steps.length && !(tr.steps[j].line === e.line && tr.steps[j].call == null && tr.steps[j].ret == null)) j += 1;
    if (j >= tr.steps.length) j = Math.min(e.st, tr.steps.length - 1);
    if (j < 0) return;
    const s = tr.steps[j];
    s.domSets = (s.domSets || []).concat([e]);
    s.domSet = e;
  });
  tr.tx = W.tx;
  tr.sets = W.sets;
  return tr;
}
// Наложение текста после первых c шагов.
function domTxAt(T, c) {
  const tx = {};
  ((T && T.steps) || []).slice(dom8From(T, c), c).forEach((s) => (s.domSets || []).forEach((e) => { if (!e.exp) tx[e.ix] = e.o; }));
  return tx;
}
// Страница с наложением: копия узлов body (модель и index.html не трогаются).
function domPageTx(page, tx) {
  if (!tx || !Object.keys(tx).length) return page;
  const cl = (n, par) => {
    const o = tx[n.ix];
    const c = Object.assign({}, n, { par });
    c.text = o ? o.text : n.text;
    c.kids = (o ? o.kids || [] : n.kids).map((x) => cl(x, c));
    return c;
  };
  return Object.assign({}, page, { body: cl(page.body, null) });
}
// Текст узла ix после всего прогона (для прогонов по странице: S4 R2, S6, S8).
const domTextOf = (tr, ix) => { const n = tr && tr.page ? tr.page.nodes[ix] : null; return n ? dom3Text(n, { tx: tr.tx || {} }) : null; };
// Читаемый элемент шага: коробка-элемент перед .textContent / .innerText / .innerHTML не слева от знака равно.
function domElRead(text, mem) {
  const mask = String(text).replace(/"[^"]*"|'[^']*'|`[^`]*`/g, (s) => ' '.repeat(s.length));
  const re = /([A-Za-z_$][\w$]*)\s*\.\s*(textContent|innerText|innerHTML)\b/g;
  let m;
  while ((m = re.exec(mask))) {
    if (m.index > 0 && /[\w$.\]]/.test(mask[m.index - 1])) continue;
    if (/^\s*(=(?!=)|[-+*/]=)/.test(mask.slice(m.index + m[0].length)) && /^\s*$/.test(mask.slice(0, m.index))) continue;
    const b = (mem || []).find((x) => x.name === m[1] && !x.fr);
    if (b && isDomEl(b.val)) return b.val.n.ix;
  }
  return null;
}
// К виду шага (domView2 / useDomAnim2) — наложение текста tx, смена текста chg { ix, old, k } и рамка читаемого элемента.
function dom3Extra(T, A, code) {
  const c = A.k || 0;
  const tx = domTxAt(T, A.scanning ? Math.max(0, c - 1) : c);
  const st = c && T.steps ? T.steps[c - 1] : null;
  const chg = st && st.domSet && !st.domSet.exp && !A.scanning ? { ix: st.domSet.ix, old: st.domSet.old, k: c } : null;
  const hot = A.hot != null || A.scanning || !code || !st ? A.hot : domElRead(domStepText(code, st), A.mem);
  return Object.assign(A, { tx, chg, hot });
}
const domView3 = (T, k, s, code) => dom3Extra(T, domView2(T, k, s, code), code);
function useDomAnim3(tr, key, ms, scanMs, code) {
  const A = useDomAnim2(tr, key, ms, scanMs, code);
  return dom3Extra(tr || { items: [], steps: [], n: 0 }, A, code);
}
// «Hisob» шага k: у записи — правая часть по шагам (с текстом страницы до этого шага) и «p#coins.textContent ← "…"».
function domCalc3(code, tr, k) {
  const st = tr && tr.steps ? tr.steps[k - 1] : null;
  const sv = JE_EXT.w3;
  JE_EXT.w3 = { tx: domTxAt(tr, Math.max(0, k - 1)), exp: new Map(), sets: [], seq: 0 };
  let s;
  try { s = st && st.domSet ? calcAt(code, tr, k) : lastCalc(code, tr, k); } finally { JE_EXT.w3 = sv; }
  if (st && st.domSet && st.domSet.label) {
    const e = st.domSet;
    s = (s || []).slice();
    const tail = e.label + '.' + e.prop + ' ← ' + (e.exp ? calcVal(e.val) : '"' + e.val + '"');
    if (s.length && s[s.length - 1] !== tail) s.push(tail); else if (!s.length) s = [tail];
  }
  return s || [];
}
