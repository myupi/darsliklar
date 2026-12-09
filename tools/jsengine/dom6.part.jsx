// =============================================================================
// ОБЩИЙ УЧЕБНЫЙ ДВИЖОК JAVASCRIPT — СЛОЙ DOM, ЧАСТЬ 6: поле ввода и событие input (Урок 28 «Ввод: .value и input», 07.12.2026).
// Подключается в исходнике урока меткой FILE сразу после ../jsengine/dom5.part.jsx; CSS — ../jsengine/dom6.css после dom5.css.
// Решение: docs/resheniya-js/urok-28/03 (п. 5) поверх слоёв Уроков 23–27. Эталон — Chrome.
//
// Что умеет (только в прогоне domTrace6; без него слои Уроков 23–27 ведут себя, как раньше):
//   · у <input>: value — настоящая строка («что в поле сейчас»): начальное из атрибута value или "", запись приводится к строке
//     (null → ""), у type="number" неверная строка → ""; defaultValue, type (маленькими буквами, неизвестный → "text"); textContent,
//     innerText, innerHTML при чтении — "", запись молча не видна; остальные имена — своё свойство (expando), как раньше;
//   · серия действий opts.clicks с act: { act: 'ch', ch, ix } (буква: focus один раз → keydown → keypress → beforeinput → значение →
//     input → keyup), { act: 'er', ix } (стирание: без keypress; пустое поле не стирается — действие пропускается), { ix } без act —
//     нажатие Урока 27; слушатели видят прежнее значение на keydown / keypress / beforeinput; input и события клавиш всплывают
//     до document, focus — нет; change в серии не срабатывает; запись value из кода событий не вызывает;
//   · у шага-метки действия — act, ch, ix, val (значение в поле после действия); запись value из кода — у шага domVal { ix, val };
//   · результат: tr.clicks5[…].evs [{ type, fns, val }] — события для журнала «Hodisalar» (click и input всегда, остальные — при слушателе),
//     tr.val6 (значения в конце); dom6Vals(T, k) — значения полей после k шагов, dom6Rows(T, k) — строки журнала.
// Точки подключения в ядре — те же, что у Урока 27 (JE_EXT.evOn / after); в dom5.part.jsx — JE_EXT.act6, props и evs у fire, journal у DomWin5.
// =============================================================================
const DOM6_GET0 = JE_EXT.get, DOM6_SET0 = JE_EXT.set;
const DOM6_TYPES = { text: 1, number: 1, password: 1, email: 1, search: 1, tel: 1, url: 1, date: 1, color: 1, range: 1, checkbox: 1, radio: 1, hidden: 1, file: 1, submit: 1, button: 1, reset: 1, image: 1, time: 1, week: 1, month: 1 };
const dom6IsIn = (o) => !!o && o.$dom === 'el' && o.n.tag === 'input';
const dom6Attr = (n, k) => { const v = n.attr(k); return v == null ? '' : v; };
const dom6Type = (n) => { const t = String(dom6Attr(n, 'type')).toLowerCase(); return DOM6_TYPES[t] ? t : 'text'; };
const dom6Num = (s) => s === '' || /^-?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s);
function dom6Val(W, pg, ix) {
  if (W && Object.prototype.hasOwnProperty.call(W.val, ix)) return W.val[ix];
  const n = pg && pg.nodes ? pg.nodes[ix] : null;
  return n ? dom6Attr(n, 'value') : '';
}
Object.assign(JE_UI, { valueLine: 'value: "{v}"' });
Object.assign(JE_EXT, {
  w6: null,
  get: (o, key) => {
    const W = JE_EXT.w6;
    if (W && dom6IsIn(o)) {
      const k = String(key);
      if (k === 'value') return dom6Val(W, JE_EXT.page, o.n.ix);
      if (k === 'textContent' || k === 'innerText' || k === 'innerHTML') return '';
      if (k === 'defaultValue') return dom6Attr(o.n, 'value');
      if (k === 'type') return dom6Type(o.n);
    }
    return DOM6_GET0(o, key);
  },
  set: (ctx, o, key, v) => {
    const W = JE_EXT.w6;
    if (W && dom6IsIn(o)) {
      const k = String(key);
      if (k === 'value') {
        let s = v === null ? '' : jsShow(prim(v));
        if (dom6Type(o.n) === 'number' && !dom6Num(s.trim())) s = '';
        W.val[o.n.ix] = s;
        W.writes.push({ st: ctx.steps.length, line: ctx.cur, ix: o.n.ix, val: s });
        return;
      }
      if (k === 'textContent' || k === 'innerText' || k === 'innerHTML') return;
    }
    DOM6_SET0(ctx, o, key, v);
  },
  // Действие ввода после основного кода (вызывается из dom5.after): буква, стирание.
  act6: (c, i, U) => {
    const W = JE_EXT.w6;
    const { ctx, mk, done, fire, pg } = U;
    const ix = c.ix;
    if (!pg.nodes[ix]) return false;
    const cur = dom6Val(W, pg, ix);
    if (c.act === 'er' && !cur) return false;
    const ch = c.act === 'ch' ? String(c.ch) : '';
    const nv = c.act === 'ch' ? cur + ch : cur.slice(0, -1);
    ctx.steps.push({ line: 0, mem: memSnap(ctx), clickMark: i + 1, ix, act: c.act, ch, val: nv });
    const r = mk(i + 1, { ix, act: c.act, ch, st0: ctx.steps.length - 1 });
    let stop = false;
    const f = (t, p, nob) => { if (!stop && fire(r, t, ix, 0, p, nob)) stop = true; };
    const key = c.act === 'ch' ? ch : 'Backspace';
    if (!W.focused) { W.focused = true; f('focus', null, true); }
    f('keydown', { key });
    if (c.act === 'ch') f('keypress', { key });
    const ip = { data: c.act === 'ch' ? ch : null, inputType: c.act === 'ch' ? 'insertText' : 'deleteContentBackward' };
    f('beforeinput', ip);
    W.val[ix] = nv;
    f('input', ip);
    f('keyup', { key });
    done(r);
    return stop;
  }
});
// Выполнить скрипт на странице с полем ввода: как domTrace5, плюс domVal у шагов с записью value, tr.val6, tr.writes6.
function domTrace6(lines, page, file, opts) {
  const W = { val: {}, writes: [], focused: false, valOf: null };
  W.valOf = (ix) => (JE_EXT.page && JE_EXT.page.nodes[ix] && JE_EXT.page.nodes[ix].tag === 'input' ? dom6Val(W, JE_EXT.page, ix) : undefined);
  JE_EXT.w6 = W;
  let tr;
  try { tr = domTrace5(lines, page, file, opts); } finally { JE_EXT.w6 = null; }
  W.writes.forEach((e) => {
    let j = e.st;
    while (j < tr.steps.length && !(tr.steps[j].line === e.line && tr.steps[j].call == null && tr.steps[j].ret == null)) j += 1;
    if (j >= tr.steps.length) j = Math.min(e.st, tr.steps.length - 1);
    if (j < 0) return;
    const s = tr.steps[j];
    s.domVal = e;
  });
  tr.val6 = Object.assign({}, W.val);
  tr.writes6 = W.writes;
  return tr;
}
// Серия из описания: [{ type: 'Ali' }, { erase: 2 }, { click: ix }] → действия для opts.clicks; ix — номер поля ввода.
function dom6Series(ix, spec) {
  const out = [];
  (spec || []).forEach((x) => {
    if (x.type != null) String(x.type).split('').forEach((ch) => out.push({ act: 'ch', ch, ix, dt: x.dt }));
    else if (x.erase != null) for (let j = 0; j < x.erase; j += 1) out.push({ act: 'er', ix });
    else if (x.click != null) out.push({ ix: x.click, dt: x.dt });
  });
  return out;
}
// Значения полей после первых k шагов: { ix: строка }.
function dom6Vals(T, k) {
  const v = {};
  ((T && T.steps) || []).slice(dom8From(T, k), k).forEach((s) => { if (s.act) v[s.ix] = s.val; if (s.domVal) v[s.domVal.ix] = s.domVal.val; });
  return v;
}
const dom6Label = (n) => (n.tag === 'input' && dom6Attr(n, 'placeholder') ? dom6Attr(n, 'placeholder') : n.text || '#' + (n.id || n.tag));
// Строки журнала «Hodisalar» после k шагов: { n, type, ix, label, fns, val, out, done, cur }.
function dom6Rows(T, k) {
  const rows = [];
  let n = 0;
  ((T && T.clicks5) || []).forEach((c) => {
    if (c.n === 0 || k < c.st0 + 1) return;
    const node = T.page.nodes[c.ix];
    const finished = k >= c.st1;
    const lines = (T.items || []).slice(c.out0, c.out1).filter((x) => x.type === 'log');
    (c.evs || []).forEach((e, j) => {
      n += 1;
      rows.push({ n, type: e.type, ix: c.ix, label: node ? dom6Label(node) : '', fns: e.fns, val: e.val, out: finished && lines[0] ? lines[0].text : undefined, done: finished, cur: !finished && j === c.evs.length - 1 });
    });
  });
  return rows;
}
// Страница с текущими значениями полей: копия узлов, у <input> атрибут value — текущее значение (модель и index.html не трогаются).
function dom6Page(page, vals) {
  const ks = Object.keys(vals || {});
  if (!ks.length) return page;
  const cl = (n, par) => {
    const c = Object.assign({}, n, { par });
    if (n.tag === 'input' && Object.prototype.hasOwnProperty.call(vals, n.ix)) {
      const v = vals[n.ix];
      let done = false;
      c.attrs = n.attrs.map(([a, x]) => { if (a === 'value') { done = true; return [a, v]; } return [a, x]; });
      if (!done) c.attrs.push(['value', v]);
    }
    c.kids = n.kids.map((x) => cl(x, c));
    return c;
  };
  return Object.assign({}, page, { body: cl(page.body, null) });
}
// Состояние элемента после всего прогона: спрятан ли (класс hidden при правиле .hidden { display: none } или style display: none).
function dom6Hidden(tr, ix, k) {
  const n = tr.page.nodes[ix];
  if (!n) return false;
  const st = dom4At(tr, k == null ? tr.steps.length : k)[ix];
  const raw = st ? st.c : n.attr('class');
  const css = st ? st.s : n.attr('style');
  const d = /(?:^|;)\s*display\s*:\s*([a-z-]+)/i.exec(css || '');
  if (d) return d[1].toLowerCase() === 'none';
  return dom4Toks(raw).indexOf('hidden') >= 0;
}
// Таблица ввода: снимок после каждого события input (и нажатия): что в поле (по шагам), что на странице, вызовы, вывод, ошибка.
// ixs — узлы, чьи тексты и показ нужны. Возвращает [{ n, act, ch, typed, field, calls, out: [строки], err, texts: {ix: текст}, hid: {ix: bool} }].
function dom6Snaps(tr, ixs) {
  const typed = {};
  const rows = [];
  (tr.clicks5 || []).forEach((c) => {
    if (!c.n) return;
    if (c.act) typed[c.ix] = c.act === 'ch' ? (typed[c.ix] || '') + c.ch : (typed[c.ix] || '').slice(0, -1);
    const k = c.st1;
    const vals = dom6Vals(tr, k);
    const tx = domTxAt(tr, k);
    const texts = {}, hid = {};
    (ixs || []).forEach((ix) => { const n = tr.page.nodes[ix]; texts[ix] = n ? dom3Text(n, { tx }) : ''; hid[ix] = dom6Hidden(tr, ix, k); });
    const out = (tr.items || []).slice(c.out0, c.out1).filter((x) => x.type === 'log').map((x) => x.text);
    const er = (tr.items || []).slice(c.out0, c.out1).find((x) => x.type === 'err');
    rows.push({ n: c.n, act: c.act || 'click', ch: c.ch, ix: c.ix, typed: c.act ? typed[c.ix] : null, field: c.act ? vals[c.ix] : null, calls: c.calls, fns: c.fns, out, err: er ? er.text : null, texts, hid });
  });
  return rows;
}

// ── ВИД (Урок 28) ────────────────────────────────────────────────────────────
// Вид шага: к виду Урока 27 — vals6 (значения полей), rows6 (журнал «Hodisalar»).
function dom6Extra(T, A) {
  const n = ((T && T.steps) || []).length;
  const k = Math.min(A.k || 0, n);
  return Object.assign(A, { vals6: dom6Vals(T, k), rows6: T && T.clicks5 ? dom6Rows(T, k) : [] });
}
const domView6 = (T, k, s, code) => dom6Extra(T, domView5(T, k, s, code));
function useDomAnim6(tr, key, ms, scanMs, code) {
  const A = useDomAnim5(tr, key, ms, scanMs, code);
  return dom6Extra(tr || { steps: [] }, A);
}
// Честная страница с настоящим полем: ученик нажимает и печатает в iframe; onLive({ k: 'click' | 'ch' | 'er', ix, ch }) — по действию;
// поле держит своё значение, пока в нём курсор (страница не пересоздаётся — клавиатура на телефоне не закрывается); остальное обновляется на месте.
function DomFrame6({ html, css, cls, onLive, cur, press, resetKey, blurKey }) {
  const ref = useRef(null);
  const live = useRef(onLive);
  live.current = onLive;
  const [h, setH] = useState(120);
  const [pos, setPos] = useState(null);
  const src = useMemo(() => '<!DOCTYPE html><html><head><meta charset="utf-8"><style>' + DOM4_FRAME + '@media (max-width:440px){html{zoom:.76}}input{font:inherit;box-sizing:border-box;padding:5px 8px;border:1.5px solid #CBD5E1;border-radius:8px;max-width:100%}input:focus{outline:2px solid #FA4F28;outline-offset:1px;border-color:#FA4F28}input::placeholder{color:#9CA3AF}' + (css || '') + DOM4_OVL + '</style></head><body></body></html>', [css]);
  const put = () => {
    const f = ref.current;
    const d = f && f.contentDocument;
    if (!d || !d.body) return;
    if (!d.__t6) {
      d.__t6 = 1;
      d.__old = {};
      const ixOf = (e) => { const t = e.target && e.target.closest ? e.target.closest('[data-ji]') : null; return t ? Number(t.getAttribute('data-ji')) : null; };
      d.addEventListener('click', (e) => { const ix = ixOf(e); if (live.current && ix != null) live.current({ k: 'click', ix }); });
      d.addEventListener('input', (e) => {
        const t = e.target;
        if (!t || t.tagName !== 'INPUT' || !live.current) return;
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
      const walk = (a, b) => {
        if (a.childNodes.length !== b.childNodes.length) return false;   // число узлов body изменилось — перерисовать целиком (иначе b.childNodes[i] — undefined, вылет; 09.12.2026, Урок 28 экран 4)
        for (let i = 0; i < a.childNodes.length; i += 1) if (!same(a.childNodes[i], b.childNodes[i])) return false;
        return true;
      };
      const deep = (a, b) => {
        if (!walk(a, b)) return false;
        for (let i = 0; i < a.childNodes.length; i += 1) if (a.childNodes[i].nodeType === 1 && !deep(a.childNodes[i], b.childNodes[i])) return false;
        return true;
      };
      const patch = (a, b) => {
        for (let i = 0; i < a.childNodes.length; i += 1) {
          const x = a.childNodes[i], y = b.childNodes[i];
          if (x.nodeType === 3) { if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue; continue; }
          const focused = x === d.activeElement;
          const names = {};
          for (const at of Array.from(y.attributes)) { names[at.name] = 1; if (x.getAttribute(at.name) !== at.value && !(focused && at.name === 'value')) x.setAttribute(at.name, at.value); }
          for (const at of Array.from(x.attributes)) if (!names[at.name] && !(focused && at.name === 'value')) x.removeAttribute(at.name);
          if (x.tagName === 'INPUT' && !focused) { const v = y.getAttribute('value') || ''; if (x.value !== v) x.value = v; d.__old[Number(x.getAttribute('data-ji'))] = v; }
          patch(x, y);
        }
      };
      if (body.__h != null && deep(body, tmp)) patch(body, tmp); else { body.innerHTML = html; }
      body.__h = html;
      body.querySelectorAll('input[data-ji]').forEach((x) => { if (x !== d.activeElement && d.__old[Number(x.getAttribute('data-ji'))] == null) d.__old[Number(x.getAttribute('data-ji'))] = x.value; });
    }
    const nh = Math.ceil(body.getBoundingClientRect().height);
    if (nh > 0) setH((x) => (Math.abs(x - nh) > 1 ? nh : x));
    const el = cur != null ? d.querySelector('[data-ji="' + cur + '"]') : null;
    if (el) { const r = el.getBoundingClientRect(); const np = { x: Math.round(r.left + Math.min(r.width * 0.62, 90)), y: Math.round(r.top + r.height * 0.7) }; setPos((o) => (o && o.x === np.x && o.y === np.y ? o : np)); } else setPos((o) => (o ? null : o));
  };
  useLayoutEffect(put);
  // Сброс (запуск кода, вход на экран): поля пустеют, как после перезагрузки страницы.
  useEffect(() => {
    const d = ref.current && ref.current.contentDocument;
    if (!d || !d.body) return;
    d.body.querySelectorAll('input[data-ji]').forEach((x) => { x.value = x.getAttribute('value') || ''; d.__old[Number(x.getAttribute('data-ji'))] = x.value; });
  }, [resetKey]);
  // Поле теряет курсор (клавиатура на телефоне закрывается) по смене blurKey.
  useEffect(() => {
    const d = ref.current && ref.current.contentDocument;
    if (d && d.activeElement && d.activeElement.blur) d.activeElement.blur();
    const f = ref.current;
    if (f && f.blur) f.blur();
  }, [blurKey]);
  return (
    <div className="je5-fw">
      <iframe ref={ref} className={'je4-frame' + (cls ? ' ' + cls : '')} srcDoc={src} sandbox="allow-same-origin" onLoad={put} style={{ height: h + 'px' }} title="page" scrolling="no" />
      {pos ? <span key={'c' + (press || 0)} className={'je5-cur' + (press ? ' is-press' : '')} style={{ left: pos.x + 'px', top: pos.y + 'px' }} aria-hidden="true"><svg viewBox="0 0 16 22" width="16" height="22"><path d="M1 1l0 17 4.5-4.2 3.2 7.4 3-1.3-3.2-7.2 6.2-.2z" fill="#111" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" /></svg></span> : null}
    </div>
  );
}
// Журнал «Hodisalar»: «3 · input · Ismingiz → greet · "Kod"»; без слушателя — «—» серым.
function Dom6Journal({ rows, empty }) {
  const pick = usePick();
  if (!rows || !rows.length) return <div className="je5-clk is-empty">{pick(empty || UI.clickNo)}</div>;
  return (
    <div className="je5-clk je6-ev" translate="no">
      {rows.map((r) => (
        <div key={r.n} className={'je5-row' + (r.cur ? ' is-cur' : '') + (r.fns && r.fns.length ? '' : ' is-none')}>
          <span className="je5-n">{r.n}</span><span className="je5-d"> · </span><span className="je6-ty">{r.type}</span><span className="je5-d"> · </span><span className="je5-t">{String(r.label).slice(0, 14)}</span><span className="je5-d"> → </span>
          {r.fns && r.fns.length ? <b className="je5-f">{r.fns.join(', ')}</b> : <span className="je5-f is-none">—</span>}
          {r.val != null ? <span className="je5-o"> · "{r.val}"</span> : r.out != null ? <span className="je5-o"> · {r.out}</span> : null}
        </div>
      ))}
    </div>
  );
}
// Значения полей в «Памяти»: «nameInp · value: "Kod"» (по именам коробок с элементом-полем).
function Dom6Vals({ mem, vals, page, cls }) {
  const list = (mem || []).filter((b) => !b.fr && isDomEl(b.val) && b.val.n.tag === 'input');
  if (!list.length) return null;
  return (
    <div className={'je6-vl' + (cls ? ' ' + cls : '')} translate="no">
      {list.map((b) => {
        const ix = b.val.n.ix;
        const v = vals && Object.prototype.hasOwnProperty.call(vals, ix) ? vals[ix] : dom6Attr(page.nodes[ix] || b.val.n, 'value');
        return <div key={b.name} className="je6-vr"><span className="je6-vn">{b.name}</span><code key={v}>{JE_UI.valueLine.replace('{v}', v)}</code></div>;
      })}
    </div>
  );
}
