
// =============================================================================
// ОБЩИЙ УЧЕБНЫЙ ДВИЖОК JAVASCRIPT — ВИД (React): раскраска, консоль, шаги, «Память», «Расчёт», таблицы прогонов.
// Нужны из урока (как в уроках 1–13): React, useState, useEffect, useRef, usePick, UI, L3, codeLine, reduceMotion, fillL.
// =============================================================================
// Подписи движка (урок может заменить: Object.assign(JE_UI, { … })).
const JE_UI = {
  inside: L3('{fn} ichida', 'внутри {fn}', 'inside {fn}'),
  anon: L3('funksiya', 'функция', 'function'),
  cb: L3('{m} uchun', 'для {m}', 'for {m}'),
  param: L3('parametr', 'параметр', 'parameter'),
  empty: L3("bo'sh", 'пусто', 'empty'),
  len: L3('uzunligi', 'длина', 'length'),
  iter: L3('{n}-aylanish', '{n}-й круг', 'round {n}'),
  timer: L3('{t} ms', '{t} мс', '{t} ms')
};
const jeFill = (l3, vars) => { const o = {}; Object.keys(l3).forEach((k) => { o[k] = String(l3[k]).replace(/\{(\w+)\}/g, (m, x) => (vars && vars[x] != null ? vars[x] : m)); }); return o; };
// Раскраска строки JS: куски для KzCode (пробел — отдельный кусок ' ').
function jsParts(text, lit) {
  const ts = jsLex(text, true);
  const out = [];
  ts.forEach((k, j) => {
    const prev = ts[j - 1];
    let c = 'j1-id';
    if (k.t === 'str' || k.t === 'tpl') c = 'j1-str';
    else if (k.t === 'num') c = 'j1-num';
    else if (k.t === 'cm') c = 'j1-cm';
    else if (k.t === 'kw' || k.t === 'ctl' || k.t === 'bool' || k.t === 'null' || k.t === 'tof' || k.t === 'fn' || k.t === 'ret' || k.t === 'loop' || k.t === 'jump' || k.t === 'rsv') c = 'j2-kw';
    else if (k.t === 'p') c = 'j1-punc';
    else if (k.t === 'bad') c = 'j1-bad';
    else if (k.t === 'id' && prev && prev.v === '.') c = 'j1-fn';
    else if (k.t === 'id' && (k.v === 'console' || k.v === 'alert' || k.v === 'Math')) c = 'j1-obj';
    else if (k.t === 'id' && ts[j + 1] && ts[j + 1].t === 'p' && ts[j + 1].v === '(') c = 'j1-fn';
    else if (k.t === 'id') c = 'j2-var';
    const on = lit && (lit === k.v || (lit === 'str' && (k.t === 'str' || k.t === 'tpl')) || (lit === 'val' && (k.t === 'str' || k.t === 'num')));
    out.push(<span key={'t' + j} className={c + (on ? ' is-cur' : '')}>{k.v}</span>);
    if (k.sp) out.push(' ');
  });
  return out;
}
// Отступ строки (по 2 пробела) — сдвиг в редакторе; сам текст — без пробелов слева.
const indOf = (text) => Math.floor((/^ */.exec(text)[0].length) / 2);
const jsL = (k, d, text, extra, lit) => codeLine(k, jsParts(String(text).trim(), lit), Object.assign({ d: d || indOf(text), cls: 'j1-line' }, extra || {}));

// Консоль Chrome (DevTools → Console): сообщения, ошибки красным с ⊗ и «script.js:N» справа.
const J1W = { elements: 'Elements', console: 'Console', sources: 'Sources', filter: 'Filter', top: 'top' };
function JsConsole({ items, hl, empty, cls }) {
  const pick = usePick();
  const list = items || [];
  const ref = useRef(null);
  useEffect(() => { const el = ref.current; if (el) el.scrollTop = el.scrollHeight; }, [list.length, list.map((x) => x.text).join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className={'j1-con' + (cls ? ' ' + cls : '')} translate="no" aria-live="polite">
      <div className="j1-con-tabs"><span>{J1W.elements}</span><b>{J1W.console}</b><span>{J1W.sources}</span><i aria-hidden="true">⋮</i></div>
      <div className="j1-con-bar"><i aria-hidden="true">⊘</i><span>{J1W.top} ▾</span><em>{J1W.filter}</em></div>
      <div className="j1-con-list" ref={ref}>
        {list.map((x, i) => (
          <div key={i} className={'j1-con-row is-' + x.type + (hl === i ? ' is-hl' : '') + (x.t ? ' je-late' : '') + ' kz-a-drop'} style={{ '--dl': (i * 0.12) + 's' }}>
            {x.type === 'err' ? <i className="j1-con-x" aria-hidden="true">×</i> : null}
            <span className={'j1-con-t' + (x.num ? ' is-num' : '')}>{x.type === 'alert' ? 'alert: ' + x.text : x.type === 'err' ? noOrphan(x.text) : x.text}</span>
            <em>{(x.file || 'script.js') + ':' + x.line}</em>
          </div>
        ))}
        {!list.length && empty ? <div className="j1-con-empty">{pick(empty)}</div> : null}
        <div className="j1-con-prompt" aria-hidden="true">›</div>
      </div>
    </div>
  );
}

// ── ВЫПОЛНЕНИЕ ПО ШАГАМ: шаги загораются по очереди; строка if / for / while показывает ответ условия
// (true / false), строки пропущенной ветки гаснут, вывод и «Память» меняются в тот же миг.
// Новое (jsengine): loops — номер круга у строки цикла (loops[строка] = сколько раз тело началось),
//   timer — id таймера текущего шага и now — виртуальное время (мс), cb — вызов колбэка (forEach …) и номер элемента.
function traceView(T, k) {
  const steps = T.steps || [];
  const n = steps.length;
  const c = Math.min(k, n);
  const past = {}, skip = {}, cond = {}, unasked = {}, loops = {};
  for (let j = 0; j < c; j += 1) {
    const s = steps[j];
    if (j < c - 1 || k > n) past[s.line] = 1;
    if (s.call != null && s.clk != null) { [skip, cond, unasked].forEach((o) => { Object.keys(o).forEach((x) => { delete o[x]; }); }); } // Урок 31: каждая отправка (вызов от события) начинает метки веток заново
    if (s.cond != null) { cond[s.line] = s.cond; (s.skip || []).forEach((x) => { skip[x] = 1; }); (s.unchecked || []).forEach((x) => { unasked[x] = 1; }); }
    if (s.loop === 'test' || s.loop === 'while') loops[s.line] = s.cond ? s.iter + 1 : s.iter;
  }
  // Функции — сколько раз вернулись (метка у заголовка), начат ли первый вызов, создана ли, строка вызова,
  // пока JavaScript в блоке (стек вызовов), шаг возврата; блок ещё не вызванной функции — серый (wait).
  const calls = {}, started = {}, made = {}, stack = [];
  let retAt = null;
  for (let j = 0; j < c; j += 1) {
    const s = steps[j];
    if (s.fnDecl) made[s.fnDecl] = 1;
    if (s.call != null) { started[s.call] = 1; made[s.call] = 1; if (s.fnLn) started['@' + s.fnLn] = 1; stack.push(s.line); }
    if (s.ret != null) { calls[s.ret] = (calls[s.ret] || 0) + 1; stack.pop(); }
  }
  const curS = c && k <= n ? steps[c - 1] : null;
  if (curS && curS.ret != null) retAt = curS.line;
  const heads = {}, wait = {};
  (T.fns || []).forEach((fn) => {
    heads[fn.ln] = { name: fn.name, n: calls[fn.name] || 0, made: !!made[fn.name] };
    if (!started[fn.name] && !started['@' + fn.ln]) for (let x = fn.ln + 1; x < fn.to; x += 1) wait[x] = 1;
  });
  const err = T.items.find((x) => x.type === 'err');
  const errIn = err && (T.syn || err.st < c);
  return {
    cur: k > n || !c ? null : steps[c - 1].line,
    k: c,
    past, skip, cond, unasked, loops,
    calls, heads, wait, retAt,
    callAt: stack.length && k <= n ? stack[stack.length - 1] : null,
    step: curS,
    timer: curS && curS.timer ? curS.timer : null,
    now: curS && curS.t != null ? curS.t : 0,
    shown: T.syn ? T.items : T.items.filter((x) => x.st < c),
    errLine: errIn ? err.line : null,
    mem: c > 0 ? steps[c - 1].mem || [] : [],
    fresh: k <= n
  };
}
// ms — пауза между шагами (по умолчанию 560 мс; длинный цикл — урок может дать меньше).
function useTraceAnim(tr, key, ms) {
  const T = tr || { items: [], steps: [], n: 0 };
  const sig = (key != null ? key + '#' : '') + T.n + '|' + T.items.map((x) => x.type + ':' + x.line + ':' + x.text).join('|') + '|' + (T.steps || []).map((x) => x.line + (x.cond != null ? String(x.cond) : '')).join(',');
  const last = T.n;
  const [cur, setCur] = useState(99999);
  useEffect(() => {
    if (!last || T.syn || reduceMotion()) { setCur(99999); return undefined; }
    setCur(0);
    let k = 0;
    const t = setInterval(() => { k += 1; setCur(k); if (k > last) clearInterval(t); }, ms || 560);
    return () => clearInterval(t);
  }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps
  return traceView(T, cur > last ? 99999 : cur);
}
// Класс строки кода по ходу выполнения (n — номер строки с 1).
const execCls = (A, n) => (!A ? '' : (A.errLine === n ? ' is-err-line' : A.cur === n ? ' is-exec' : A.unasked && A.unasked[n] ? ' j6-unasked' : A.skip && A.skip[n] ? ' j5-skip' : A.wait && A.wait[n] ? ' j7-wait' : A.past && A.past[n] ? ' is-past' : '')
  + (A.cond && A.cond[n] === true ? ' j5-ct' : A.cond && A.cond[n] === false ? ' j5-cf' : '')
  + (A.callAt === n && A.cur !== n ? ' j7-call' : '') + (A.retAt === n ? ' j7-ret' : ''));
// Консоль отдельно от страницы (DevTools → Console).
function JsOut({ anim, items, empty }) {
  const shown = anim ? anim.shown : items;
  return <div className="j1-concard"><JsConsole items={shown} empty={empty} /></div>;
}

// ── «ПАМЯТЬ»: коробки переменных. Имя — на ярлыке, значение — внутри (строка в кавычках, число — как есть), у const —
// замок. Массив — ряд ячеек с индексами 0, 1, 2 … и длиной; объект — пары «ключ: значение»; изменённая ячейка горит.
// Коробки кадра вызова (параметры, let внутри функции) — группой «add ichida» под общими; группа исчезает после return.
const J2_LOCK = <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor" /><path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>;
const jeCls = (v) => (typeof v === 'string' ? ' is-str' : typeof v === 'number' ? ' is-num' : typeof v === 'boolean' ? ' is-bool' : ' is-und');
function JeVal({ v, cells, rd, count, outs, lenCh, nks }) {
  const pick = usePick();
  const has = (k) => !!cells && cells.indexOf(k) >= 0;
  const rds = rd || [];
  if (Array.isArray(v)) {
    // rd — индексы, которые читает шаг: ячейка горит своим цветом; индекс за краем — пунктирная ячейка-призрак «undefined».
    const ghost = rds.filter((j) => j >= v.length && j === Math.floor(j)).sort((a, b) => a - b)[0];
    // новые ячейки (push) въезжают по очереди: у изменённой ячейки задержка по порядку среди изменённых
    const chs = (cells || []).filter((x) => typeof x === 'number');
    // массив объектов (Урок 22): ячейка — строкой «индекс │ пары», ячейки столбиком; читаемая ячейка горит, а в ней — читаемая пара
    // (rd: 'индекс.ключ'), изменённая пара мигает (cells: 'индекс.ключ'); массивы простых значений — как раньше
    if (v.some((x) => isObjV(x))) {
      const sub = (j, k2) => j + '.' + k2;
      return (
        <span className="je-arr is-objs">
          {v.map((x, j) => {
            const rdCell = rds.indexOf(j) >= 0 || rds.some((r) => typeof r === 'string' && r.indexOf(j + '.') === 0);
            return (
              <span key={j} className={'je-cell je-ocell' + (has(j) ? ' is-ch' : '') + (rdCell ? ' is-rd' : '')} style={chs.length > 1 && chs.indexOf(j) > 0 ? { '--cd': (chs.indexOf(j) * 0.4) + 's' } : undefined}>
                <i>{j}</i>
                {isObjV(x) ? (
                  <span className="je-obj">
                    {Object.keys(x).map((k2) => (
                      <span key={k2} className={'je-kv' + (has(sub(j, k2)) ? ' is-ch' : '') + (rds.indexOf(sub(j, k2)) >= 0 ? ' is-rd' : '')}><i>{k2}</i><b key={memShow(x[k2])} className={'je-cv' + jeCls(x[k2])}>{memShow(x[k2])}</b></span>
                    ))}
                  </span>
                ) : <b key={memShow(x)} className={'je-cv' + jeCls(x)}>{memShow(x)}</b>}
              </span>
            );
          })}
          {outs ? outs.map((o) => (
            <span key={'out' + o.i} className="je-cell je-ocell is-out" aria-hidden="true"><i>{o.i}</i><b className={'je-cv' + jeCls(o.v)}>{memShow(o.v)}</b></span>
          )) : null}
          {ghost != null ? <span key={'gh' + ghost} className="je-cell je-ocell is-ghost is-rd"><i>{ghost}</i><b className="je-cv is-und">undefined</b></span> : null}
          <em key={'len' + v.length} className={'je-len' + (has('len') || lenCh ? ' is-ch' : '') + (rds.indexOf('len') >= 0 ? ' is-rd' : '')}>{pick(JE_UI.len)}: {v.length}</em>
        </span>
      );
    }
    return (
      <span className="je-arr">
        {v.map((x, j) => (
          <span key={j} className={'je-cell' + (has(j) ? ' is-ch' : '') + (rds.indexOf(j) >= 0 ? ' is-rd' : '')} style={chs.length > 1 && chs.indexOf(j) > 0 ? { '--cd': (chs.indexOf(j) * 0.4) + 's' } : undefined}>
            {count ? <u className="je-cn">{j + 1}</u> : null}<b key={memShow(x)} className={'je-cv' + jeCls(x)}>{memShow(x)}</b><i>{j}</i>
          </span>
        ))}
        {outs ? outs.map((o) => (
          <span key={'out' + o.i} className="je-cell is-out" aria-hidden="true"><b className={'je-cv' + jeCls(o.v)}>{memShow(o.v)}</b><i>{o.i}</i></span>
        )) : null}
        {ghost != null ? <span key={'gh' + ghost} className="je-cell is-ghost is-rd"><b className="je-cv is-und">undefined</b><i>{ghost}</i></span> : null}
        {!v.length && ghost == null ? <span className="je-cell is-empty"><b>{pick(JE_UI.empty)}</b></span> : null}
        <em key={'len' + v.length} className={'je-len' + (has('len') || lenCh ? ' is-ch' : '') + (rds.indexOf('len') >= 0 ? ' is-rd' : '')}>{pick(JE_UI.len)}: {v.length}</em>
      </span>
    );
  }
  if (isObjV(v)) {
    return (
      <span className="je-obj">
        {Object.keys(v).map((k2) => (
          <span key={k2} className={'je-kv' + (nks && nks.indexOf(k2) >= 0 ? ' is-new' : has(k2) ? ' is-ch' : '') + (rds.indexOf(k2) >= 0 ? ' is-rd' : '')}><i>{k2}</i><b key={memShow(v[k2])} className={'je-cv' + jeCls(v[k2])}>{memShow(v[k2])}</b></span>
        ))}
        {!Object.keys(v).length ? <span className="je-kv is-empty"><b>{pick(JE_UI.empty)}</b></span> : null}
      </span>
    );
  }
  return null;
}
function JeBox({ b, lit, reads, count, land }) {
  const pick = usePick();
  if (b.kind === 'function' || isFnV(b.val)) {
    return (
      <div className={'j2-box j3-box j7-fbox is-t-function' + (b.nw ? ' is-new' : '') + (b.on ? ' is-on' : '') + (lit === b.name ? ' is-lit' : '')}>
        <span className="j2-box-n">{b.kind === 'const' ? J2_LOCK : null}{b.name}</span>
        <b className="j2-box-v j7-fv">ƒ</b>
        <span className="j3-type">function</span>
      </div>
    );
  }
  const big = Array.isArray(b.val) || isObjV(b.val);
  const tp = b.val === null ? 'null' : Array.isArray(b.val) ? 'array' : typeof b.val;
  return (
    <div className={'j2-box j3-box is-' + b.kind + ' is-t-' + (b.emp ? 'emp' : tp) + (big ? ' je-big' : '') + (b.nw ? ' is-new' : '') + (b.ch ? ' is-ch' : '') + (lit === b.name ? ' is-lit' : '') + (b.nw && !big && land && land.indexOf(memShow(b.val)) >= 0 ? ' je-land' : '')}>
      <span className="j2-box-n">{b.kind === 'const' ? J2_LOCK : null}{b.name}</span>
      {b.emp ? <b className="j2-box-v is-emp" aria-hidden="true" /> : big ? <JeVal v={b.val} cells={b.cells} outs={b.outs} lenCh={b.lenCh} nks={b.nks} count={count} rd={reads ? reads.filter((x) => x.name === b.name).map((x) => (x.k != null ? x.i + '.' + x.k : x.i)) : null} /> : <b key={memShow(b.val)} className={'j2-box-v' + jeCls(b.val)}>{memShow(b.val)}</b>}
      {!b.emp ? <span className="j3-type">{Array.isArray(b.val) ? (JE_UI.arrType ? pick(JE_UI.arrType) : 'object · array') : isObjV(b.val) && JE_UI.objType ? pick(JE_UI.objType) : b.val === null ? 'object' : typeof b.val}</span> : null}
      {b.kind !== 'global' ? <em>{b.kind === 'param' ? pick(JE_UI.param) : b.kind}</em> : null}
    </div>
  );
}
function JsMem({ mem, lit, title, empty, cls, reads, count }) {
  const pick = usePick();
  const list = mem || [];
  const top = list.filter((b) => !b.fr);
  // вещь, ушедшая из массива на этом шаге (pop): новая коробка с тем же значением «прилетает» (je-land)
  const land = [];
  list.forEach((b) => { if (b.outs) b.outs.forEach((o) => land.push(memShow(o.v))); });
  const frs = [];
  list.filter((b) => b.fr).forEach((b) => { let g = frs.find((x) => x.fr === b.fr); if (!g) { g = { fr: b.fr, fn: b.fn, boxes: [] }; frs.push(g); } g.boxes.push(b); });
  return (
    <div className={'j2-mem' + (cls ? ' ' + cls : '')} translate="no">
      <div className="j2-mem-h"><i aria-hidden="true" />{pick(title || UI.mem)}</div>
      <div className="j2-mem-row">
        {top.map((b) => <JeBox key={b.name} b={b} lit={lit} reads={reads} count={count} land={land} />)}
        {!list.length ? <span className="j2-mem-empty">{pick(empty || UI.memEmpty)}</span> : null}
      </div>
      {frs.map((g) => (
        <div key={'f' + g.fr} className="je-frame kz-a-drop">
          <div className="je-frame-h">{pick(jeFill(JE_UI.inside, { fn: g.fn && !CB_M[g.fn] ? g.fn : g.fn ? pick(jeFill(JE_UI.cb, { m: g.fn })) : pick(JE_UI.anon) }))}</div>
          <div className="j2-mem-row">{g.boxes.map((b) => <JeBox key={b.name} b={b} lit={lit} />)}</div>
        </div>
      ))}
    </div>
  );
}
// Правая колонка: «Память» сверху, консоль снизу.
function JsSide({ anim, items, mem, empty, lit }) {
  return (
    <div className="j2-side">
      <JsMem mem={anim ? anim.mem : mem} lit={lit} />
      <JsOut anim={anim} items={items} empty={empty || UI.conEmpty} />
    </div>
  );
}

// ── «РАСЧЁТ» — полоса шагов выражения (данные — calcAt / lastCalc / condCalc / jsCalc из ядра).
const J4_CALC = L3('Hisob', 'Расчёт', 'Calculation');
// Строка шага «Расчёта»: обычные куски — раскраской JS, сторона «so'ralmadi» — серой с меткой UI.unchecked.
function calcPieces(t, pick) {
  const parts = String(t).split(/\u0001([^\u0002]*)\u0002/);
  if (parts.length === 1) return jsParts(t);
  return parts.map((x, i) => (i % 2 ? <span key={'s' + i} className="j6b-skip">{jsParts(x)}<i>{pick(UI.unchecked)}</i></span>
    : <React.Fragment key={'n' + i}>{jsParts(x)}</React.Fragment>));
}
// Небулев итог условия (число, текст) — пометка «true kabi» / «false kabi»: так его видит if.
const truthLab = (t) => (/^-?\d+(\.\d+)?$/.test(t) ? (Number(t) ? UI.truthy : UI.falsy) : /^".*"$/.test(t) ? (t.length > 2 ? UI.truthy : UI.falsy) : t === 'undefined' || t === 'null' ? UI.falsy : null);
function JsCalc({ steps, cls, still, noTruthy }) {
  const pick = usePick();
  const list = steps || [];
  const sig = list.join('|');
  const [k, setK] = useState(still ? list.length : 1);
  const rowRef = useRef(null);
  useEffect(() => { const el = rowRef.current; if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = el.scrollWidth; }, [k, sig]);
  useEffect(() => {
    if (still || reduceMotion()) { setK(list.length); return undefined; }
    setK(1);
    let i = 1;
    const t = setInterval(() => { i += 1; setK(i); if (i >= list.length) clearInterval(t); }, 700);
    return () => clearInterval(t);
  }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className={'j4-calc' + (list.length ? '' : ' is-empty') + (cls ? ' ' + cls : '')} translate="no" aria-live="polite">
      <span className="j4-calc-h">{pick(J4_CALC)}</span>
      <div className="j4-calc-row" ref={rowRef}>
        {list.slice(0, k).map((t, i) => (
          <span key={i + ':' + t} className="j4-calc-g">
            {i > 0 ? <i className="j4-calc-arr" aria-hidden="true">→</i> : null}
            <code className={'j4-calc-st kz-a-drop' + (i === list.length - 1 ? ' is-res' : '') + (i === k - 1 ? ' is-cur' : '')}>{calcPieces(t, pick)}</code>
            {!noTruthy && i === list.length - 1 && i > 0 && truthLab(t) ? <span className="j6b-truthy">{pick(truthLab(t))}</span> : null}
          </span>
        ))}
        {!list.length ? <span className="j4-calc-empty">…</span> : null}
      </div>
    </div>
  );
}

// ── ТАБЛИЦЫ ПРОГОНОВ (уроки 11–12).
function RunTable({ rows, col, cls }) {
  const pick = usePick();
  const list = (rows || []).slice(0, 5);
  return (
    <div className={'j6-tbl' + (cls ? ' ' + cls : '')} translate="no">
      <div className="j6-tbl-h"><span>{pick(col)}</span><span>{pick(UI.expected)}</span><span>{pick(UI.got)}</span></div>
      {list.map((r, i) => (
        <div key={i + ':' + r.v} className={'j6-tbl-r kz-a-drop ' + (r.ok ? 'is-ok' : 'is-bad')} style={{ '--dl': (i * 0.08) + 's' }}>
          <b>{r.v}</b><span>{r.want}</span><span>{r.got}</span>
        </div>
      ))}
    </div>
  );
}
const tblRows = (runs, wantOf, pick) => runs.map((r) => ({ v: r.v, want: wantOf(r.v), ok: runOk(r, wantOf(r.v)), got: r.err ? pick(UI.err) : r.lines.length ? r.lines.join(' · ') : '—' }));
function RunTable2({ rows, names, who, mark, cls, lit }) {
  const pick = usePick();
  const list = rows || [];
  const cell = (v, skip) => (skip ? <span className="j6b-tc is-skip">{pick(UI.unchecked)}</span>
    : <span className={'j6b-tc' + (v === true ? ' is-t' : v === false ? ' is-f' : '')}>{valShow(v)}</span>);
  return (
    <div className={'j6b-tbl' + (who ? ' has-who' : '') + (cls ? ' ' + cls : '')} translate="no">
      <div className="j6b-tr is-h">
        {who ? <span><span className="j6b-twl">{pick(UI.colWho)}</span><span className="j6b-twn">#</span></span> : null}
        <span className="j6b-tv">{(names || []).join(' · ')}</span>
        <span>{pick(UI.colLeft)}</span><span>{pick(UI.colRight)}</span><span>{pick(UI.colRes)}</span><span className="j6b-to">{pick(UI.colOut)}</span>
      </div>
      {list.map((r, i) => {
        const s = r.sides || {};
        const res = s.err ? null : s.res;
        return (
          <div key={i + ':' + JSON.stringify(r.vals)} className={'j6b-tr kz-a-drop' + (mark ? (r.ok ? ' is-ok' : ' is-bad') : '') + (lit === i ? ' is-lit' : '')} style={{ '--dl': (i * 0.08) + 's' }}>
            {who ? <b className="j6b-tw"><span className="j6b-twl">{pick(fillL(UI.player, { n: i + 1 }))}</span><span className="j6b-twn">{i + 1}</span></b> : null}
            <span className="j6b-tv">{(names || []).map((n) => valShow(r.vals[n])).join(' · ')}</span>
            {s.err ? <span className="j6b-tc is-f">{pick(UI.err)}</span> : cell(s.l, false)}
            {s.err || !s.logic ? <span className="j6b-tc">{s.err ? '' : '—'}</span> : cell(s.r, s.skipR)}
            {s.err ? <span className="j6b-tc" /> : <span className={'j6b-tc' + (res ? ' is-t' : ' is-f')}>{valShow(res)}{typeof res !== 'boolean' ? <em>{pick(res ? UI.truthy : UI.falsy)}</em> : null}</span>}
            <span className="j6b-to">{r.out}</span>
          </div>
        );
      })}
    </div>
  );
}
const rows2 = (runs, wantOf, pick) => runs.map((r) => ({ vals: r.vals, sides: r.sides, out: r.err ? pick(UI.err) : r.lines.length ? r.lines.join(' · ') : '—', ok: wantOf ? runOk(r, wantOf(r.vals)) : true }));
