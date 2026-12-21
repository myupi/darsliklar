// =============================================================================
// ОБЩИЙ УЧЕБНЫЙ ДВИЖОК JAVASCRIPT — СЛОЙ DOM, ЧАСТЬ 2: querySelectorAll и NodeList (Урок 24 «DOM: querySelectorAll», 06.12.2026;
// основа Уроков 25–27). Подключается в исходнике урока меткой FILE сразу после ../jsengine/dom.part.jsx; CSS — ../jsengine/dom2.css
// после dom.css. Решение: docs/resheniya-js/urok-24/03 (п. 5) поверх слоя Урока 23 (urok-23/03, п. 4.3). Эталон — поведение Chrome.
//
// Сам querySelectorAll и значение-список ($dom 'list') уже есть в dom.part.jsx (Урок 23: поиск до конца документа, length, [i], item,
// forEach, запись [i] = … и length = … молча ничего не меняет, push / pop — «… is not a function», в склейке [object NodeList]).
// Здесь — то, чего Уроку 24 не хватало, без изменения поведения Урока 23 (dom.part.jsx не тронут):
//   · консоль как в Chrome: NodeList(3) [button.level, …]; при длине 1 — NodeList [button#start] (без числа); пустой — NodeList [];
//   · item() без аргумента — TypeError, как в Chrome;
//   · «Расчёт»: имя списка остаётся именем (levels[i] → levels[0] → button.level), а не NodeList(3)[0] (точка JE_EXT.cref в ядре);
//   · чтения шага по массиву и списку (domReads): levels[i] — ячейка i, levels.length — подпись length (в «Памяти» и в строке кода);
//   · вид: index.html с несколькими найденными строками (HtmlPane2), страница с нумерованными синими рамками, яркой рамкой читаемого
//     элемента, бледными остальными и отметкой нескольких элементов (DomPage2), «Память» со списком-ячейками (DomMem2), ход выполнения
//     с полосой поиска и сжатой трассой цикла, который не кончается (useDomAnim2, domView2).
// =============================================================================
const DOM1_SHOW = JE_EXT.show;
const DOM1_CALL = JE_EXT.call;
Object.assign(JE_EXT, {
  show: (v, top) => (v && v.$dom === 'list' && top && v.items.length === 1 ? v.kind + ' [' + domLabel(v.items[0].n) + ']' : DOM1_SHOW(v, top)),
  call: (ctx, f, vals, line, nodeSrc) => {
    if (f && f.$this && f.$this.$dom === 'list' && f.$fn === 'item' && !vals.length) throw rtErr("TypeError: Failed to execute 'item' on '" + f.$this.kind + "': 1 argument required, but only 0 present.");
    return DOM1_CALL(ctx, f, vals, line, nodeSrc);
  },
  cref: (v) => v.$dom === 'list'
});
Object.assign(JE_UI, { listType: L3('NodeList', 'NodeList', 'NodeList') });
const isDomList = (v) => !!v && typeof v === 'object' && v.$dom === 'list';
const domSeq = (v) => (Array.isArray(v) ? v : isDomList(v) ? v.items : null);

// ── ЧТЕНИЯ ШАГА: list[i] и list.length (массив или список страницы) ─────────────────────────────────────────────
const DOM_FOR_HEAD = /^for\s*\((.*)\)\s*(\{?)\s*$/;
function domIdxOf(src, mem) {
  const box = (n) => (mem || []).find((x) => x.name === n && !x.fr);
  const num = String(src).trim()
    .replace(/([A-Za-z_$][\w$]*)\s*\.\s*length/g, (s, n) => { const b = box(n); const q = b && domSeq(b.val); return q ? String(q.length) : 'NaN'; })
    .replace(/[A-Za-z_$][\w$]*/g, (w) => { const b = box(w); return b && typeof b.val === 'number' ? String(b.val) : 'NaN'; });
  if (!/^[\d\s+\-*()]+$/.test(num)) return null;
  let v;
  try { v = calcDom2(num); } catch (e) { return null; }
  return typeof v === 'number' && isFinite(v) && v >= 0 && v === Math.floor(v) ? v : null;
}
// [{ name, i, sp: [[a, b]] }]: i — индекс или 'len'; sp — что горит в строке кода. Левая часть присваивания — не чтение.
function domReadSpans(text, mem) {
  const mask = String(text).replace(/"[^"]*"|'[^']*'|`[^`]*`/g, (s) => ' '.repeat(s.length));
  const box = (n) => (mem || []).find((x) => x.name === n && !x.fr);
  const lhsAt = (start, end) => /^\s*$/.test(mask.slice(0, start)) && /^\s*(=(?!=)|[-+*/]=|\+\+|--)/.test(mask.slice(end));
  const out = [];
  let m;
  const rc = /([A-Za-z_$][\w$]*)\s*\[([^[\]]+)\]/g;
  while ((m = rc.exec(mask))) {
    if (m.index > 0 && /[\w$.]/.test(mask[m.index - 1])) continue;
    const b = box(m[1]);
    if (!b || !domSeq(b.val) || lhsAt(m.index, m.index + m[0].length)) continue;
    const idx = domIdxOf(m[2], mem);
    if (idx == null) continue;
    const ia = mask.indexOf('[', m.index + m[1].length) + 1;
    out.push({ name: m[1], i: idx, sp: [[ia, ia + m[2].length]] });
  }
  const rl = /([A-Za-z_$][\w$]*)\s*\.\s*(length)(?![\w$]|\s*\()/g;
  while ((m = rl.exec(mask))) {
    if (m.index > 0 && /[\w$.\]]/.test(mask[m.index - 1])) continue;
    const b = box(m[1]);
    if (b && domSeq(b.val)) { const a = m.index + m[0].length - 6; out.push({ name: m[1], i: 'len', sp: [[a, a + 6]] }); }
  }
  return out;
}
// Текст шага: у заголовка for — только его часть (начало, условие, шаг).
function domStepText(code, st) {
  let text = String(code[st.line - 1] || '').trim();
  if (st.loop) {
    const hm = DOM_FOR_HEAD.exec(text);
    const segs = hm ? hm[1].split(';') : [];
    if (segs.length === 3) text = segs[{ init: 0, test: 1, upd: 2 }[st.loop]] || '';
  }
  return text;
}
const domReads = (code, tr, k) => {
  const st = tr && tr.steps && tr.steps[k - 1];
  return st && code ? domReadSpans(domStepText(code, st), st.mem || []).map((x) => ({ name: x.name, i: x.i })) : [];
};
// Узел страницы, который читает шаг (list[i] при i в пределах списка) — его рамка ярче.
function domHotOf(reads, mem) {
  for (const r of reads || []) {
    if (r.i === 'len') continue;
    const b = (mem || []).find((x) => x.name === r.name && !x.fr);
    if (b && isDomList(b.val) && b.val.items[r.i]) return b.val.items[r.i].n.ix;
  }
  return null;
}
// Строка кода: читаемый индекс и length горят (j9-rd), как ячейка и подпись в «Памяти».
function domRdParts(text, mem) {
  const spans = [];
  domReadSpans(text, mem).forEach((x) => x.sp.forEach((s) => spans.push(s)));
  if (!spans.length) return jsParts(text);
  spans.sort((a, b) => a[0] - b[0]);
  const out = [];
  let pos = 0;
  spans.forEach((s, n) => {
    if (s[0] < pos) return;
    out.push(<React.Fragment key={'r' + n}>{jsParts(text.slice(pos, s[0]))}</React.Fragment>);
    out.push(<span key={'n' + n} className="j9-rd">{text.slice(s[0], s[1])}</span>);
    pos = s[1];
  });
  out.push(<React.Fragment key="rt">{jsParts(text.slice(pos))}</React.Fragment>);
  return out;
}

// ── ХОД ВЫПОЛНЕНИЯ: полоса поиска + сжатая трасса цикла, который не кончается ─────────────────────────────────────
// Вид шага k (s — шаг полосы поиска или -1): как domView Урока 23, плюс found — массив найденных узлов (список) или [узел],
// fidx — номера в списке ({ ix: индекс }, только у querySelectorAll), hot — узел, который читает шаг (code нужен для чтений).
function domView2(T, k, s, code) {
  const A = domView(T, k, s);
  const steps = T.steps || [];
  let last = null;
  for (let j = 0; j < Math.min(A.k || 0, steps.length); j += 1) if (steps[j].dom) last = steps[j].dom[steps[j].dom.length - 1];
  if (A.scanning) last = null;
  const all = !!last && last.m === 'querySelectorAll';
  const found = !last ? [] : all ? last.found.slice() : last.found == null ? [] : [last.found];
  const fidx = {};
  if (all) found.forEach((ix, i) => { fidx[ix] = i; });
  const reads = !A.scanning && code && A.k ? domReads(code, T, A.k) : [];
  const hot = domHotOf(reads, A.mem);
  const inLoop = !!(A.loops && Object.keys(A.loops).some((x) => A.loops[x] > 0));
  return Object.assign({}, A, { found, fidx: all ? fidx : null, all, reads, hot, dim: all && !!A.fresh && (hot != null || inLoop), foundOne: found.length === 1 && !all ? found[0] : null });
}
function useDomAnim2(tr, key, ms, scanMs, code) {
  const T = tr || { items: [], steps: [], n: 0 };
  const sig = (key != null ? key + '#' : '') + T.n + '|' + T.items.map((x) => x.type + ':' + x.line + ':' + x.text + ':' + (x.n || '')).join('|') + '|' + (T.steps || []).map((x) => x.line + ':' + (x.found == null ? '' : String(x.found))).join(',');
  const [st, setSt] = useState({ k: 99999, s: -1 });
  useEffect(() => {
    if (!tr || !T.n || T.syn || reduceMotion()) { setSt({ k: 99999, s: -1 }); return undefined; }
    let alive = true;
    const tms = [];
    const later = (f, t) => tms.push(setTimeout(() => { if (alive) f(); }, t));
    let k = 0;
    setSt({ k: 0, s: -1 });
    const gap = () => (T.steps[k - 1] && T.steps[k - 1].reload8 ? 1100 : T.steps[k - 1] && T.steps[k - 1].rl ? 40 : T.view && k >= T.slow ? (k === T.jump ? 650 : 130) : ms || 560);
    const next = () => {
      k += 1;
      if (k > T.n) { setSt({ k: 99999, s: -1 }); return; }
      const step = T.steps[k - 1];
      const vis = step && step.scan && T.page ? domScanVis(T.page, step.scan) : [];
      if (!vis.length) { setSt({ k, s: -1 }); later(next, gap()); return; }
      let i = 0;
      const tick = () => { if (i < vis.length) { setSt({ k, s: i }); i += 1; later(tick, scanMs || 230); } else { setSt({ k, s: -1 }); later(next, gap()); } };
      tick();
    };
    later(next, 120);
    return () => { alive = false; tms.forEach(clearTimeout); };
  }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = domView2(T, st.k > T.n ? 99999 : st.k, st.s, code);
  return Object.assign(A, { fresh: !!tr && st.k <= T.n });
}
// Сколько длится ход (для реплики после запуска).
const domMs2 = (tr, ms, scanMs) => (reduceMotion() ? 150 : (tr && tr.steps ? tr.steps.reduce((a, s, j) => a + (s.reload8 ? 1100 : s.rl ? 40 : tr.view && j + 1 >= tr.slow ? 130 : ms || 560) + (s.scan && tr.page ? domScanVis(tr.page, s.scan).length * (scanMs || 230) : 0), 0) : 0) + 400);
// Цикл, который не кончается: первые круги и остановка (как viewTr Уроков 20–22); шаг с поиском остаётся.
function domViewTr(tr, shown) {
  if (!tr || tr.view) return tr;
  const stop = tr.items.find((x) => x.inf && x.why === 'loop');
  if (!stop) return tr;
  const N = shown || 6;
  const st = tr.steps;
  const logs = tr.items.filter((x) => x.type === 'log');
  let M = logs.length >= N ? logs[N - 1].st + 2 : 1 + 3 * N;
  M = Math.max(1, Math.min(M, st.length - 2));
  const tests = [];
  st.forEach((s, j) => { if (s.loop === 'test') tests.push(j); });
  const slow = tests[3] != null ? Math.min(tests[3] + 1, M) : M;
  const steps = st.slice(0, M).concat(st.slice(-2));
  const last = steps.length - 1;
  steps[last] = Object.assign({}, steps[last], { mem: steps[last - 1].mem });
  const items = logs.filter((x) => x.st < M);
  if (logs.length > items.length) items.push({ type: 'more', n: logs.length - items.length, st: M, line: stop.line });
  items.push(Object.assign({}, stop, { st: M + 1 }));
  return Object.assign({}, tr, { steps, items, n: steps.length, view: true, slow, jump: M });
}

// ── ВИД ───────────────────────────────────────────────────────────────────────────────────────────────────────
const domHas = (x, ix) => (x == null ? false : Array.isArray(x) ? x.indexOf(ix) >= 0 : x instanceof Set ? x.has(ix) : x === ix);
// index.html: найденные строки (массив), горящие строки (lit — номер или массив), полоса поиска.
function HtmlPane2({ page, scanAt, found, lit, newLn, cls }) {
  const foldHit = (found || []).some((ix) => { const n = page.nodes[ix]; return n && (n.tag === 'head' || n.tag === 'title'); });
  const rows = [codeLine('hf', [<span key="f" className="je-fold">{'<head>…</head>'}</span>], { d: 0, cls: 'j1-line je-hrow je-foldrow' + (scanAt === 'fold' ? ' je-scan' : '') + (foldHit ? ' je-found' : '') })];
  page.lines.forEach((t, i) => {
    const n = page.nodes.find((x) => x.ln === i && x.par && x.par.ln !== i);
    const c = (n && scanAt === n.ix ? ' je-scan' : '') + (n && domHas(found, n.ix) ? ' je-found' : '') + (n && domHas(lit, n.ix) ? ' je-lit' : '') + (newLn && newLn.indexOf(i) >= 0 ? ' is-new j7-newl' : '');
    rows.push(codeLine('h' + i, domParts(String(t).trim()), { d: Math.floor((/^ */.exec(t)[0].length) / 2), cls: 'j1-line je-hrow' + c }));
  });
  return <KzCode lines={rows} cls={'kz-code-sm je-html' + (cls ? ' ' + cls : '')} />;
}
// Страница. st: { scanAt, found: [ix], fidx: { ix: номер в списке } | null, hot, dim, target, chosen, ok, bad, extra, miss, led };
// chosen / ok / target — номер, массив или Set. У найденного по списку — номер в углу (je-ix) и ярлык; ярлыки одинаковых
// элементов одного ряда — один раз; ярлык цели «Kerak» — один раз на ряд.
function DomPage2({ page, st, onPick, imgOf, labels, cls }) {
  const pick = usePick();
  const S = st || {};
  const found = S.found || [];
  const isF = (n) => found.indexOf(n.ix) >= 0;
  const stateCls = (n) => ' je-el' + (S.scanAt === n.ix ? ' is-scan' : '') + (isF(n) ? ' is-found' : '') + (isF(n) && S.hot === n.ix ? ' is-hot' : '')
    + (isF(n) && S.dim && S.hot !== n.ix ? ' is-dim' : '') + (domHas(S.target, n.ix) ? ' is-target' : '') + (domHas(S.chosen, n.ix) ? ' is-chosen' : '')
    + (domHas(S.ok, n.ix) ? ' is-ok' : '') + (domHas(S.bad, n.ix) ? ' is-bad' : '') + (domHas(S.extra, n.ix) ? ' is-extra' : '') + (domHas(S.miss, n.ix) ? ' is-miss' : '')
    + (domHas(S.led, n.ix) ? ' is-led' : '') + (onPick ? ' is-pick' : '') + (S.chg && S.chg.ix === n.ix ? ' is-ch' : ''); // Урок 25: is-ch — текст сменился
  // Урок 25: прежний текст на миг над новым, зачёркнутый (st.chg = { ix, old, k } из dom3.part.jsx)
  const old = (n) => (S.chg && S.chg.ix === n.ix && S.chg.old ? <s key={'o' + S.chg.k} className="je-old" aria-hidden="true">{S.chg.old}</s> : null);
  const tap = (n) => (onPick ? (e) => { e.preventDefault(); onPick(n.ix); } : undefined);
  const inline = { button: 1, img: 1, a: 1, span: 1, input: 1, b: 1, i: 1 };
  const badge = (n) => (S.fidx && S.fidx[n.ix] != null ? <i key="ix" className="je-ix" aria-hidden="true">{S.fidx[n.ix]}</i> : null);
  const chips = (list) => {
    const out = [];
    const seen = {};
    list.forEach((n) => { if (isF(n)) { const lb = domLabel(n); if (!seen[lb]) { seen[lb] = 1; out.push(<span key={'fc' + n.ix} className={'je-tag kz-a-pop' + (S.dim && list.every((x) => !isF(x) || S.hot !== x.ix) ? ' is-dim' : '')}>{lb}</span>); } } });
    if (labels && labels.target && list.some((n) => domHas(S.target, n.ix) && !isF(n))) out.push(<span key="tc" className="je-ttag">{pick(labels.target)}</span>);
    return out;
  };
  const el = (n) => {
    const key = 'n' + n.ix;
    const props = { className: (n.cls.length ? n.cls.join(' ') + ' ' : '') + 'je-t-' + n.tag + stateCls(n), 'data-ix': n.ix, 'data-k': n.id || n.cls[0] || n.tag };
    if (n.tag === 'img') {
      const im = imgOf ? imgOf(n) : null;
      return <span key={key} {...props} role={onPick ? 'button' : undefined} onClick={tap(n)}>{badge(n)}{im || <span className="je-broken">{n.attr('alt') || ''}</span>}</span>;
    }
    const kids = n.kids.length ? group(n.kids) : null;
    if (n.tag === 'button') return <button key={key} {...props} type="button" onClick={tap(n)} tabIndex={onPick ? 0 : -1}>{badge(n)}{old(n)}{n.text}{kids}</button>;
    const Tag = /^(h[1-6]|p|div|span|ul|ol|li|a|section|header|footer|main|nav|label|b|i)$/.test(n.tag) ? n.tag : 'div';
    const block = !inline[n.tag];
    return <Tag key={key} {...props} onClick={tap(n)} role={onPick ? 'button' : undefined}>{badge(n)}{block ? <span className="je-tx">{old(n)}{n.text}{kids}</span> : <>{old(n)}{n.text}{kids}</>}{block ? chips([n]) : null}</Tag>;
  };
  function group(list) {
    const rows = [];
    list.forEach((n) => {
      const last = rows[rows.length - 1];
      if (inline[n.tag] && last && last.inl) last.items.push(n);
      else rows.push({ inl: !!inline[n.tag], items: [n] });
    });
    return rows.map((r, i) => (r.inl ? <div key={'r' + i + ':' + r.items[0].ix} className="je-row">{r.items.map(el)}{chips(r.items)}</div> : el(r.items[0])));
  }
  return <div className={'je-page je-page2' + (cls ? ' ' + cls : '')} translate="no">{group(page.body.kids)}</div>;
}
// «Память»: список страницы — ячейки с индексами и ярлыками, «length: N», подпись JE_UI.listType; пустой — без ячеек; читаемая
// ячейка горит, индекс за краем — ячейка-призрак undefined. Элемент и null — как DomMem Урока 23; остальное — JeBox.
function DomMem2({ mem, reads, lit, cls }) {
  const pick = usePick();
  const list = (mem || []).filter((b) => !b.fr);
  return (
    <div className={'j2-mem je-dmem je-dmem2' + (cls ? ' ' + cls : '')} translate="no">
      <div className="j2-mem-h"><i aria-hidden="true" />{pick(UI.mem)}</div>
      <div className="j2-mem-row">
        {list.map((b) => {
          if (isDomList(b.val)) {
            const rd = (reads || []).filter((x) => x.name === b.name).map((x) => x.i);
            const n = b.val.items.length;
            const ghost = rd.filter((j) => typeof j === 'number' && j >= n).sort((a, c) => a - c)[0];
            return (
              <div key={b.name} className={'j2-box j3-box je-big je-lbox' + (b.nw ? ' is-new' : '') + (b.ch ? ' is-ch' : '') + (lit === b.name ? ' is-lit' : '')}>
                <span className="j2-box-n">{b.kind === 'const' ? J2_LOCK : null}{b.name}</span>
                <span className={'je-arr je-larr' + (n ? '' : ' is-none')}>
                  {b.val.items.map((x, j) => <span key={j} className={'je-cell je-lcell' + (rd.indexOf(j) >= 0 ? ' is-rd' : '')}><b className="je-cv">{domLabel(x.n)}</b><i>{j}</i></span>)}
                  {ghost != null ? <span key={'gh' + ghost} className="je-cell je-lcell is-ghost is-rd"><b className="je-cv is-und">undefined</b><i>{ghost}</i></span> : null}
                  <em className={'je-len' + (rd.indexOf('len') >= 0 ? ' is-rd' : '')}>{pick(JE_UI.len)}: {n}</em>
                </span>
                <span className="j3-type">{pick(JE_UI.listType)}</span>
                {b.kind !== 'global' && b.kind !== 'let' ? <em>{b.kind}</em> : null}
              </div>
            );
          }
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
          return <JeBox key={b.name} b={b} lit={lit} reads={reads} />;
        })}
        {!list.length ? <span className="j2-mem-empty">{pick(UI.memEmpty)}</span> : null}
      </div>
    </div>
  );
}

// 15.12.2026: платформа не принимает в уроке построение функции из строки и вычисление строки — номер ячейки («3 - 1», «(4 - 1) * 2»)
// считается без них: только числа, пробелы, + - * и скобки; запись, которую JavaScript не принял бы, — ошибка.
function calcDom2(s) {
  let i = 0;
  const fail = () => { throw new Error('calc'); };
  const sp = () => { while (s[i] === ' ' || s[i] === '\t' || s[i] === '\n' || s[i] === '\r') i++; };
  const atom = () => {
    sp();
    const c = s[i];
    if (c === '(') { i++; const v = expr(); sp(); if (s[i] !== ')') fail(); i++; return v; }
    if (c === '-' || c === '+') { i++; if (s[i] === c) fail(); const v = atom(); return c === '-' ? -v : v; }
    const m = /^\d+/.exec(s.slice(i));
    if (!m) fail();
    i += m[0].length;
    return Number(m[0]);
  };
  const term = () => { let v = atom(); sp(); while (s[i] === '*') { i++; if (s[i] === '*') fail(); v *= atom(); sp(); } return v; };
  const expr = () => { let v = term(); sp(); while (s[i] === '+' || s[i] === '-') { const op = s[i++]; if (s[i] === op) fail(); const r = term(); v = op === '+' ? v + r : v - r; sp(); } return v; };
  const v = expr();
  sp();
  if (i !== s.length) fail();
  return v;
}
