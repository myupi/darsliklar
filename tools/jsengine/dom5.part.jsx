// =============================================================================
// ОБЩИЙ УЧЕБНЫЙ ДВИЖОК JAVASCRIPT — СЛОЙ DOM, ЧАСТЬ 5: события и нажатия (Урок 27 «Клик: addEventListener», 07.12.2026).
// Подключается в исходнике урока меткой FILE сразу после ../jsengine/dom4.part.jsx; CSS — ../jsengine/dom5.css после dom4.css.
// Решение: docs/resheniya-js/urok-27/03 (п. 5) поверх слоёв Уроков 23–26. Эталон — Chrome.
//
// Что умеет (только в прогоне domTrace5; без него слои Уроков 23–26 ведут себя, как раньше):
//   · addEventListener(тип, функция) у элемента, document и window: тип — строка с учётом регистра (неизвестный тип — молча, но слушатель
//     встаёт); null и undefined вместо функции — молча (так бывает со скобками: start() отдаёт undefined); число и строка — TypeError
//     «… parameter 2 is not of type 'Object'.»; объект без функции — молча; одну и ту же функцию на тот же тип и элемент — один раз;
//     меньше двух значений — «2 arguments required, but only N present.»; removeEventListener снимает; el.onclick = функция — тоже слушатель
//     (одна на тип, повторная запись заменяет); у NodeList и чисел addEventListener — «… is not a function»;
//   · после основного кода (даже с ошибкой в нём) страница ждёт: DOMContentLoaded на document и load на window срабатывают сами;
//   · нажатия opts.clicks [{ ix, touch?, dt? }] (ix — номер узла страницы, dt — миллисекунды после прошлого нажатия, по умолчанию 1000):
//     pointerdown → mousedown → pointerup → mouseup → click (касание: pointerdown, touchstart, pointerup, touchend, mousedown, mouseup, click),
//     второе нажатие по тому же элементу быстрее 500 мс — ещё dblclick; событие всплывает от элемента до body, document и window;
//   · слушатель вызывается как обычная функция урока: шаг вызова → блок → возврат, первый параметр — объект события (type, target,
//     currentTarget, isTrusted, detail); в консоли — PointerEvent {isTrusted: true, …}; ошибка внутри слушателя («Uncaught …») следующие
//     слушатели и нажатия не отменяет;
//   · каждое нажатие начинается шагом-меткой (line: 0, clickMark: n, ix); шаги нажатия — s.clk = n;
//   · результат: tr.clicks5 [{ n, ix, text, touch, dbl, st0, st1, out0, out1, types, fns, calls, err }] (n: 0 — DOMContentLoaded и load),
//     tr.regs5 (записи слушателей; у шага — s.domReg), tr.waiting (после кода остался слушатель), tr.ls5 (слушатели в конце).
// Точки подключения в ядре: JE_EXT.evOn / JE_EXT.after (jsengine-core.jsx, пометка «События (Урок 27)»); в dom4.part.jsx — data-ji.
// =============================================================================
const DOM5_GET0 = JE_EXT.get, DOM5_SET0 = JE_EXT.set, DOM5_CALL0 = JE_EXT.call, DOM5_SHOW0 = JE_EXT.show, DOM5_LABEL0 = JE_EXT.label;
const DOM5_TYPES = {};
('click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave contextmenu wheel pointerdown pointerup pointermove pointercancel pointerover pointerout '
  + 'pointerenter pointerleave touchstart touchend touchmove touchcancel keydown keyup keypress input change focus blur submit reset scroll resize load error select copy cut paste '
  + 'DOMContentLoaded').split(' ').forEach((t) => { DOM5_TYPES[t] = 1; });
const dom5Key = (o) => (o.$dom === 'el' ? o.n.ix : o.$dom === 'doc' ? 'd' : 'w');
const dom5Fid = (f) => (f.$user ? 'u' + f.$user.ln : 'b' + f.$fn);
const dom5Name = (f) => (f.$user ? f.$user.name || 'function' : String(f.$fn).replace(/^Math\./, ''));
const dom5Iface = (t) => (t === 'submit' ? 'SubmitEvent' : /^pointer/.test(t) || t === 'click' ? 'PointerEvent' : /^(mouse|dblclick|contextmenu)/.test(t) ? 'MouseEvent' : /^touch/.test(t) ? 'TouchEvent' : /^key/.test(t) ? 'KeyboardEvent' : /input$/.test(t) ? 'InputEvent' : /^(focus|blur)$/.test(t) ? 'FocusEvent' : 'Event');
// Узел по номеру: страница или созданный в прогоне (Урок 43 «Финальный проект»: нажатие по созданной клетке; JE_EXT.w9 ставит dom9.part.jsx).
const dom5N = (pg, ix) => pg.nodes[ix] || (JE_EXT.w9 && JE_EXT.w9.created && JE_EXT.w9.created[ix]) || null;
const dom5Val = (pg, key) => (key === 'd' ? pg.doc : key === 'w' ? pg.win : domEl(pg, dom5N(pg, key)));
function dom5Reg(ctx, W, line, key, type, f, add, none) {
  W.regs.push({ st: ctx.steps.length, line, key, type, fname: f ? dom5Name(f) : '', fid: f ? dom5Fid(f) : '', add: !!add, none: !!none });
}
Object.assign(JE_UI, { noListener: L3("tinglovchi yo'q", 'слушателя нет', 'no listener') });
Object.assign(JE_EXT, {
  w5: null,
  evOn: () => !!JE_EXT.w5,
  get: (o, key) => {
    const W = JE_EXT.w5;
    if (W && (o.$dom === 'el' || o.$dom === 'doc' || o.$dom === 'win')) {
      if (key === 'addEventListener' || key === 'removeEventListener') return { $fn: key, $dom: 'fn', $this: o };
      if (/^on[a-z]+$/.test(String(key)) && DOM5_TYPES[String(key).slice(2)]) { const e = W.ls.find((x) => x.prop && x.key === dom5Key(o) && x.type === String(key).slice(2)); return e ? e.fn : null; }
    }
    if (W && o.$dom === 'ev') {
      if (key === 'preventDefault' || key === 'stopPropagation' || key === 'stopImmediatePropagation') return { $fn: key, $dom: 'fn', $this: o }; // команды события (Урок 30)
      if (key === 'defaultPrevented') return !!o.prevented;
      if (key === 'returnValue') return !o.prevented;
      if (key === 'submitter') return o.type === 'submit' ? (o.p && o.p.submitter != null ? dom5Val(JE_EXT.page, o.p.submitter) : null) : undefined;
      if (key === 'type') return o.type;
      if (key === 'target') return o.tgt;
      if (key === 'currentTarget') return o.cur;
      if (key === 'isTrusted' || key === 'bubbles') return true;
      if (key === 'detail') return o.detail;
      if (o.p && Object.prototype.hasOwnProperty.call(o.p, key)) return o.p[key]; // ввод (Урок 28): key, data, inputType
      return undefined;
    }
    return DOM5_GET0(o, key);
  },
  set: (ctx, o, key, v) => {
    const W = JE_EXT.w5;
    const k = String(key);
    if (W && (o.$dom === 'el' || o.$dom === 'doc' || o.$dom === 'win') && /^on[a-z]+$/.test(k) && DOM5_TYPES[k.slice(2)]) {
      const type = k.slice(2), kk = dom5Key(o);
      const i = W.ls.findIndex((x) => x.prop && x.key === kk && x.type === type);
      if (isFnV(v)) {
        if (i >= 0) W.ls[i].fn = v; else W.ls.push({ key: kk, type, fn: v, line: ctx.cur, prop: true });
        dom5Reg(ctx, W, ctx.cur, kk, type, v, true);
      } else if (i >= 0) { W.ls.splice(i, 1); dom5Reg(ctx, W, ctx.cur, kk, type, null, false); }
      return;
    }
    if (W && o.$dom === 'ev') { if (k === 'returnValue' && v === false) o.prevented = true; return; } // returnValue = false отменяет (Урок 30); остальное — свойство без действия
    if (DOM5_SET0) DOM5_SET0(ctx, o, key, v);
  },
  call: (ctx, f, vals, line, nodeSrc) => {
    const W = JE_EXT.w5;
    const o = f && f.$this;
    if (W && o && o.$dom === 'ev' && f.$dom === 'fn') { // команды события (Урок 30)
      if (f.$fn === 'preventDefault') o.prevented = true; else if (f.$fn === 'stopPropagation') o.stopped = true; else if (f.$fn === 'stopImmediatePropagation') { o.stopped = true; o.now = true; }
      ctx.rec(undefined);
      return undefined;
    }
    if (!W || !o || (f.$fn !== 'addEventListener' && f.$fn !== 'removeEventListener') || (o.$dom !== 'el' && o.$dom !== 'doc' && o.$dom !== 'win')) return DOM5_CALL0(ctx, f, vals, line, nodeSrc);
    const nm = f.$fn;
    if (vals.length < 2) throw rtErr("TypeError: Failed to execute '" + nm + "' on 'EventTarget': 2 arguments required, but only " + vals.length + ' present.');
    const type = domStr(vals[0]), fn = vals[1], key = dom5Key(o);
    if (nm === 'addEventListener') {
      if (fn === null || fn === undefined || (!isFnV(fn) && typeof fn === 'object')) dom5Reg(ctx, W, line, key, type, null, false, true);
      else if (!isFnV(fn)) throw rtErr("TypeError: Failed to execute 'addEventListener' on 'EventTarget': parameter 2 is not of type 'Object'.");
      else if (!W.ls.some((x) => !x.prop && x.key === key && x.type === type && dom5Fid(x.fn) === dom5Fid(fn))) { W.ls.push({ key, type, fn, line }); dom5Reg(ctx, W, line, key, type, fn, true); }
    } else if (isFnV(fn)) {
      const i = W.ls.findIndex((x) => !x.prop && x.key === key && x.type === type && dom5Fid(x.fn) === dom5Fid(fn));
      if (i >= 0) { W.ls.splice(i, 1); dom5Reg(ctx, W, line, key, type, fn, false); }
    }
    ctx.rec(undefined);
    return undefined;
  },
  show: (v, top) => {
    if (v && v.$dom === 'ev') return top ? v.iface + ' {isTrusted: true, …}' : v.iface;
    return DOM5_SHOW0(v, top);
  },
  label: (v) => (v.$dom === 'ev' ? v.iface : DOM5_LABEL0(v)),
  // После основного кода: DOMContentLoaded, load, потом нажатия. Возвращает true, если нужно остановиться (бесконечный цикл).
  after: (ctx, fail, reset, file) => {
    const W = JE_EXT.w5;
    const pg = JE_EXT.page;
    const mk = (n, extra) => Object.assign({ n, ix: null, text: '', touch: false, dbl: false, st0: ctx.steps.length, st1: ctx.steps.length, out0: ctx.out.length, out1: ctx.out.length, types: [], fns: [], calls: 0, err: false, evs: [] }, extra || {});
    // props — свойства события (Урок 28: key, data, inputType); nob — без всплытия (focus); evs — события для журнала «Hodisalar» (click и input всегда, остальные — при слушателе)
    const fire = (rec, type, tgt, detail, props, nob) => {
      const path = [];
      if (typeof tgt === 'number') { if (nob) path.push(tgt); else { for (let n = dom5N(pg, tgt); n; n = n.par) path.push(n.ix); path.push('d', 'w'); } } else if (tgt === 'd') path.push('d', 'w'); else path.push('w');
      const ev = { $dom: 'ev', type, iface: dom5Iface(type), detail: detail || 0, p: props || null, tgt: dom5Val(pg, tgt), cur: null, prevented: false, stopped: false, now: false, toString: () => '[object ' + dom5Iface(type) + ']', toJSON: () => 'ev:' + type };
      const names = [];
      let stop = false;
      for (const key of path) {
        for (const l of W.ls.filter((x) => x.key === key && x.type === type)) {
          if (W.ls.indexOf(l) < 0) continue;
          ev.cur = dom5Val(pg, key);
          rec.calls += 1;
          const nm = dom5Name(l.fn);
          if (rec.fns.indexOf(nm) < 0) rec.fns.push(nm);
          if (names.indexOf(nm) < 0) names.push(nm);
          if (rec.types.indexOf(type) < 0) rec.types.push(type);
          ctx.recs = [];
          try { callFn(ctx, l.fn, [ev], 0, { as: 'function' }); } catch (e) { reset(); rec.err = true; if (fail(e) && e.inf) { stop = true; break; } }
          if (ev.now) break;
        }
        if (stop || ev.stopped) break;
      }
      ctx.lastEv8 = ev;
      if (type === 'click' || type === 'input' || type === 'submit' || names.length) rec.evs.push({ type, fns: names, ix: typeof tgt === 'number' ? tgt : undefined, val: JE_EXT.w6 && typeof tgt === 'number' ? JE_EXT.w6.valOf(tgt) : undefined });
      return stop;
    };
    const done = (rec) => { rec.st1 = ctx.steps.length; rec.out1 = ctx.out.length; W.clicks.push(rec); };
    let r = mk(0, { types: [] });
    if (fire(r, 'DOMContentLoaded', 'd', 0) || fire(r, 'load', 'w', 0)) { done(r); return true; }
    done(r);
    W.waiting = W.ls.length > 0;
    let prev = null;
    const cl = (W.opts && W.opts.clicks) || [];
    for (let i = 0; i < cl.length; i += 1) {
      const c = cl[i], node = dom5N(pg, c.ix);
      if (c.act && JE_EXT.act6) { if (JE_EXT.act6(c, i, { ctx, mk, done, fire, pg, fail, reset })) return true; prev = null; continue; } // ввод в поле (Урок 28, dom6.part.jsx)
      if (!node) continue;
      const dt = c.dt == null ? 1000 : c.dt;
      const dbl = !!prev && prev.ix === c.ix && dt < 500 && !prev.dbl;
      const text = dom3Text(node, JE_EXT.w3);
      ctx.steps.push({ line: 0, mem: memSnap(ctx), clickMark: i + 1, ix: c.ix });
      r = mk(i + 1, { ix: c.ix, text, touch: !!c.touch, dbl, st0: ctx.steps.length - 1 });
      const seq = (c.touch ? ['pointerdown', 'touchstart', 'pointerup', 'touchend', 'mousedown', 'mouseup', 'click'] : ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']).concat(dbl ? ['dblclick'] : []);
      let stop = false;
      for (const t of seq) { if (fire(r, t, c.ix, t === 'dblclick' ? 2 : 1)) { stop = true; break; } }
      done(r);
      prev = { ix: c.ix, dbl };
      if (stop) return true;
    }
    return false;
  }
});
// Выполнить скрипт на странице со слушателями и нажатиями: как domTrace4, плюс tr.clicks5, tr.regs5, tr.waiting, tr.ls5; у шагов domReg и clk.
function domTrace5(lines, page, file, opts) {
  const W = { ls: [], regs: [], clicks: [], waiting: false, opts: opts || {} };
  JE_EXT.w5 = W;
  let tr;
  try { tr = domTrace4(lines, page, file, opts); } finally { JE_EXT.w5 = null; }
  W.regs.forEach((e) => {
    let j = e.st;
    while (j < tr.steps.length && !(tr.steps[j].line === e.line && tr.steps[j].call == null && tr.steps[j].ret == null)) j += 1;
    if (j >= tr.steps.length) j = Math.min(e.st, tr.steps.length - 1);
    if (j < 0) return;
    const s = tr.steps[j];
    s.domReg = (s.domReg || []).concat([e]);
  });
  W.clicks.forEach((c) => { if (c.n) for (let j = c.st0; j < c.st1 && j < tr.steps.length; j += 1) tr.steps[j].clk = c.n; });
  tr.regs5 = W.regs;
  tr.clicks5 = W.clicks;
  tr.waiting = !tr.syn && W.waiting;
  tr.ls5 = W.ls.map((x) => ({ key: x.key, type: x.type, fname: dom5Name(x.fn), fid: dom5Fid(x.fn) }));
  return tr;
}
// Слушатели после первых k шагов: [{ key, type, fname, fid }] (key — номер узла, 'd' — document, 'w' — window).
function dom5Ls(T, k) {
  let out = [];
  ((T && T.steps) || []).slice(dom8From(T, k), k).forEach((s) => (s.domReg || []).forEach((e) => {
    if (e.none) return;
    const same = (x) => x.key === e.key && x.type === e.type && x.fid === e.fid;
    if (e.add) { if (!out.some(same)) out.push({ key: e.key, type: e.type, fname: e.fname, fid: e.fid }); } else { const i = out.findIndex(same); if (i >= 0) out.splice(i, 1); }
  }));
  return out;
}
// Журнал нажатий после k шагов: строка появляется на шаге-метке; done — нажатие закончено; cur — идёт сейчас.
function dom5Rows(T, k) {
  return ((T && T.clicks5) || []).filter((c) => c.n > 0 && k >= c.st0 + 1).map((c) => Object.assign({}, c, { done: k >= c.st1, cur: k < c.st1, out: k >= c.st1 ? ((T.items || []).slice(c.out0, c.out1).find((x) => x.type === 'log') || {}).text : undefined }));
}
// «Hisob» шага k: запись слушателя кончается строкой «button#start ← click: start» (без функции — undefined).
function domCalc5(code, tr, k, pick) {
  const st = tr && tr.steps ? tr.steps[k - 1] : null;
  if (!st || !st.domReg || !st.domReg.length) return domCalc4(code, tr, k, pick);
  let s = domCalc4(code, tr, k, pick).slice();
  if (!s.length || !/addEventListener|removeEventListener|\bon[a-z]+\s*=/.test(s[0])) s = []; // строка вызова без «Расчёта» — расчёт чужой строки не нужен
  if (s.length && s[s.length - 1] === 'undefined') s.pop();
  const e = st.domReg[st.domReg.length - 1];
  const W = dom4W(dom4At(tr, Math.max(0, k - 1)));
  const lab = e.key === 'd' ? 'document' : e.key === 'w' ? 'window' : dom4Label(W, tr.page.nodes[e.key]);
  s.push(lab + ' ← ' + e.type + ': ' + (e.fname || 'undefined') + (e.none && pick ? ' · ' + pick(JE_UI.noListener) : ''));
  return s;
}

// ── ВИД (Урок 27) ────────────────────────────────────────────────────────────
// Вид шага: к виду Урока 26 — rows5 (журнал нажатий), ls5 (слушатели), press5 (элемент, нажатый на этом шаге), wait5 («страница ждёт»).
function dom5Extra(T, A) {
  const n = ((T && T.steps) || []).length;
  const k = Math.min(A.k || 0, n);
  const st = k && n ? T.steps[k - 1] : null;
  const main = T && T.clicks5 && T.clicks5[0] ? T.clicks5[0].st0 : 0;
  return Object.assign(A, { rows5: T && T.clicks5 ? dom5Rows(T, k) : [], ls5: T && T.ls5 ? dom5Ls(T, k) : [], press5: st && st.clickMark ? st.ix : null, wait5: !!(T && T.waiting) && k >= main && k > 0 });
}
const domView5 = (T, k, s, code) => dom5Extra(T, domView4(T, k, s, code));
function useDomAnim5(tr, key, ms, scanMs, code) {
  const A = useDomAnim4(tr, key, ms, scanMs, code);
  return dom5Extra(tr || { steps: [] }, A);
}
// Честная страница, на которой можно нажимать: onTap(номер узла, касание), стрелка мыши cur (номер узла) с нажатием по смене press.
function DomFrame5({ html, css, cls, onTap, cur, press }) {
  const ref = useRef(null);
  const tap = useRef(onTap);
  tap.current = onTap;
  const [h, setH] = useState(120);
  const [pos, setPos] = useState(null);
  const src = useMemo(() => '<!DOCTYPE html><html><head><meta charset="utf-8"><style>' + DOM4_FRAME + '@media (max-width:440px){html{zoom:.76}}' + (css || '') + DOM4_OVL + (onTap ? 'html{cursor:pointer}' : '') + '</style></head><body></body></html>', [css, !!onTap]);
  const put = () => {
    const f = ref.current;
    const d = f && f.contentDocument;
    if (!d || !d.body) return;
    if (!d.__t5) {
      d.__t5 = 1;
      d.addEventListener('click', (e) => {
        const t = e.target && e.target.closest ? e.target.closest('[data-ji]') : null;
        if (tap.current) tap.current(t ? Number(t.getAttribute('data-ji')) : 3, e.pointerType === 'touch');
      });
    }
    if (d.body.__h !== html) { d.body.innerHTML = html; d.body.__h = html; }
    const nh = Math.ceil(d.body.getBoundingClientRect().height);
    if (nh > 0) setH((x) => (Math.abs(x - nh) > 1 ? nh : x));
    const el = cur != null ? d.querySelector('[data-ji="' + cur + '"]') : null;
    if (el) { const r = el.getBoundingClientRect(); const np = { x: Math.round(r.left + r.width * 0.62), y: Math.round(r.top + r.height * 0.7) }; setPos((o) => (o && o.x === np.x && o.y === np.y ? o : np)); } else setPos((o) => (o ? null : o));
  };
  useLayoutEffect(put);
  return (
    <div className="je5-fw">
      <iframe ref={ref} className={'je4-frame' + (cls ? ' ' + cls : '')} srcDoc={src} sandbox="allow-same-origin" onLoad={put} style={{ height: h + 'px' }} tabIndex={-1} aria-hidden="true" title="page" scrolling="no" />
      {pos ? <span key={'c' + (press || 0)} className={'je5-cur' + (press ? ' is-press' : '')} style={{ left: pos.x + 'px', top: pos.y + 'px' }} aria-hidden="true"><svg viewBox="0 0 16 22" width="16" height="22"><path d="M1 1l0 17 4.5-4.2 3.2 7.4 3-1.3-3.2-7.2 6.2-.2z" fill="#111" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" /></svg></span> : null}
    </div>
  );
}
// Журнал нажатий: «1 · Boshlash → start · первая строка вывода»; без слушателя — «—» серым.
function Dom5Journal({ rows, empty }) {
  const pick = usePick();
  if (!rows || !rows.length) return <div className="je5-clk is-empty">{pick(empty || UI.clickNo)}</div>;
  return (
    <div className="je5-clk" translate="no">
      {rows.map((r) => (
        <div key={r.n} className={'je5-row' + (r.cur ? ' is-cur' : '') + (r.fns && r.fns.length ? '' : ' is-none')}>
          <span className="je5-n">{r.n}</span><span className="je5-d"> · </span><span className="je5-t">{String(r.text).slice(0, 18)}</span><span className="je5-d"> → </span>
          {r.fns && r.fns.length ? <b className="je5-f">{r.fns.join(', ')}</b> : <span className="je5-f is-none">{UI.clickNo}</span>}
          {r.out != null ? <span className="je5-o"> · {r.out}</span> : null}
        </div>
      ))}
    </div>
  );
}
// Вкладка DevTools по ходу: смена class и style — Elements, вывод — Konsol, нажатие без смены — Bosishlar.
function useDevTab5(A) {
  const [tab, setTab] = useState('con');
  const n = A ? (A.shown || []).length : 0;
  const ev = !!(A && A.ev4 && A.ev4.length);
  const rn = A ? (A.rows5 || []).length : 0;
  const k = A ? A.k : -1;
  const prev = useRef({ n: 0, r: 0 });
  useEffect(() => {
    if (!A) { prev.current = { n: 0, r: 0 }; return; }
    if (n > prev.current.n) setTab('con'); else if (ev) setTab('el'); else if (rn > prev.current.r) setTab('clk');
    prev.current = { n, r: rn };
  }, [k, n, ev, rn]); // eslint-disable-line react-hooks/exhaustive-deps
  return [tab, setTab];
}
// Окно Chrome: страница сверху, под ней DevTools — Elements, Konsol, Bosishlar (от 768 px — все три сразу); статус под страницей.
function DomWin5({ title, frame, els, items, empty, found, tab, onTab, labels, rows, waiting, cls, journal }) {
  const pick = usePick();
  const [a, b] = [pick(UI.done), pick(UI.waiting)];
  return (
    <PaperBrowser title={title} url="index.html" cls={'c1-br j1-br je-br has-con je4-br je5-br' + (cls ? ' ' + cls : '')}>
      <div className="j1-win je-win">
        <div className="j1-pagearea je-pagearea">{frame}</div>
        {waiting ? <div className="je5-wait" translate="no">{a} · {b}</div> : null}
        <div className={'je4-dt je5-dt is-' + tab}>
          <div className="je4-tabs" role="tablist">
            {[['el', labels.el], ['con', labels.con], ['clk', labels.clk]].map(([k, l]) => (
              <button key={k} type="button" role="tab" aria-selected={tab === k} className={(tab === k ? 'is-on' : '') + (k === 'clk' && rows && rows.length ? ' has-n' : '')} onClick={() => onTab(k)}>{pick(l)}{k === 'clk' && rows && rows.length ? ' ' + rows.length : ''}</button>
            ))}
          </div>
          <div className="je4-panes">
            <div className="je4-pane is-el">{els}</div>
            <div className="je4-pane is-con"><DomConsole items={items} empty={empty} found={found} /></div>
            <div className="je4-pane is-clk">{journal || <Dom5Journal rows={rows} />}</div>
          </div>
        </div>
      </div>
    </PaperBrowser>
  );
}
// Слушатели страницы в «Памяти»: «button#start · click → start».
function Dom5Ls({ page, ls, cls }) {
  if (!ls || !ls.length) return null;
  const lab = (key) => (key === 'd' ? 'document' : key === 'w' ? 'window' : domLabel(page.nodes[key]));
  return <div className={'je5-ls' + (cls ? ' ' + cls : '')} translate="no">{ls.map((x, i) => <div key={i} className="je5-lr"><span className="je5-lt">{lab(x.key)}</span><span className="je5-lk">{x.type}</span><span className="je5-la"> → </span><b>{x.fname}</b></div>)}</div>;
}
