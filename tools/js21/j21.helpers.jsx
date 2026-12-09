// =============================================================================
// УРОК 36 «Фильтрация: filter» — общие помощники (основа — tools/js20/j20.helpers.jsx Урока 35; таблица «Проверка» знает и find, и filter; страницы со списком).
// =============================================================================

Object.assign(JE_UI, JEX, { len: UI.lenLabel });
const O = (k, l) => jssOutL(k, l);
const lit = (s) => L3(s, s, s);
const errOf = (tr) => tr.items.find((x) => x.type === 'err' && !x.inf) || null;
const stripSemi = (x) => JS_Q(x).trim().replace(/;\s*$/, '').trim();
const kp = (list, pre) => list.map((x, i) => (React.isValidElement(x) ? React.cloneElement(x, { key: pre + i }) : x));
const CYR = /[Ѐ-ӿ]/;
const noQ = (x) => x.replace(/(["'`])(?:(?!\1).)*\1/g, '');
function useHelpMax(lad) {
  const m = useRef(0);
  if (lad.lv > m.current) m.current = lad.lv;
  return m;
}
const helpOf = (m, third, misses) => ({ selfSolved: !third && m.current < 3 && !misses, helped: !!third || m.current > 0 });
const solvedOf = (h) => (h.selfSolved ? 'self' : 'helped');
const zwN = (m, n) => { if (!m || typeof m !== 'object') return m; const o = {}; for (const k in m) o[k] = m[k] + '​'.repeat(n); return o; };
const missN = (T, m, sayNow) => { T.miss(m, sayNow); T.setMsg(zwN(m, T.st.current.misses)); };
const noop = () => {};
const LIVE_ON = { on: noop, reset: 0, blur: 0 };
const idf = (x) => x;
const plL = (l) => (x) => (x && typeof x === 'object' && x[l] != null ? x[l] : x);

// ── Страницы: blank (только консоль), listP (список #list и сообщение #hint), medalP, teamP (поле, «Chiqarish», список), countP (#count) ──
const H1 = (l, k) => '<h1>' + O(k || 'tourH1', l) + '</h1>';
const KINDS = {
  blank: (l) => [H1(l)],
  listP: (l) => [H1(l, 'shopH1'), '<ul id="list"></ul>', '<p id="hint"></p>'],
  medalP: (l) => [H1(l, 'contestH1'), '<ul id="list"></ul>', '<p id="hint"></p>'],
  teamP: (l) => [H1(l, 'teamH1'), '<input id="name" placeholder="' + O('namePh', l) + '">', '<button id="remove">' + O('remove', l) + '</button>', '<ul id="list"></ul>'],
  countP: (l) => [H1(l, 'heroesH1'), '<p id="count"></p>']
};
const TITLES = { blank: 'tourH1', listP: 'shopH1', medalP: 'contestH1', teamP: 'teamH1', countP: 'heroesH1' };
const CSS_PAGE = ['button { padding: 8px 14px; border-radius: 8px; background-color: lightgray; }', 'input { padding: 6px 8px; }'];
function mkPage(kind, l) {
  const lines = KINDS[kind](l);
  const tt = O(TITLES[kind], l);
  const pg = domPage(lines, { title: tt });
  const byId = (id) => { const n = pg.nodes.find((x) => x.attr && x.attr('id') === id); return n ? n.ix : null; };
  const out = ['hint', 'count'].map(byId).find((x) => x != null);
  return { pg, lines, title: tt, css: CSS_PAGE, kind, view: [0, lines.length], ix: { fld: byId('name'), btn: byId('remove'), btn2: null, sel: null, list: byId('list'), out: out == null ? null : out }, byId };
}
function useLessonPages() {
  const lang = useLang();
  return useMemo(() => { const o = {}; Object.keys(KINDS).forEach((k) => { o[k] = mkPage(k, lang); }); return o; }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps
}

// Прогон: spec — [{ tap: true }, { type: 'Ali' }, { press: true }, { enter: true }]; без spec — только код. Дерево правится слоем dom9–10 и возвращается к index.html.
function runSer(code, P, spec) {
  return domTrace10(code, P.pg, 'script.js', { clicks: dom8Series(P.ix, spec || []) });
}
const PRESS = (n) => Array.from({ length: n }, () => ({ press: true }));
const n0 = (tr) => { const c = tr.clicks5 && tr.clicks5[0]; return c && c.n === 0 ? c.st0 : tr.n; };

// Метка у заголовка функции: «chaqirilmadi» / «2 marta chaqirildi»; не помещается — короткая «2 marta» (как в Уроках 13–14).
function HeadLab({ n }) {
  const pick = usePick();
  const ref = useRef(null);
  const txt = pick(n ? fillL(UI.calledN, { n: n }) : UI.notCalled);
  const [short, setShort] = useState(false);
  const [rs, setRs] = useState(0);
  useLayoutEffect(() => { setShort(false); }, [txt, rs]);
  useLayoutEffect(() => {
    if (short || !n) return;
    const el = ref.current;
    const line = el && el.closest('.kz-line');
    const box = el && el.closest('.kz-code');
    if (line && box && line.offsetWidth > box.clientWidth + 1) setShort(true);
  });
  useEffect(() => {
    const f = () => setRs((x) => x + 1);
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  return <span ref={ref} className={'j7-hlab' + (n ? ' is-n' : '')}>{short && n ? pick(fillL(UI.calledShort, { n: n })) : txt}</span>;
}
function codeLines(code, A, extra) {
  return code.map((t, i) => {
    const n = i + 1;
    const ex = extra ? extra(i) : {};
    const o = Object.assign({}, ex, { cls: (A ? execCls(A, n) : '') + (ex.cls || '') });
    delete o.parts;
    const tt = String(t).trim();
    let parts = ex.parts || (A && !A.scanning && A.cur === n && A.k ? domRdParts(tt, A.mem) : jsParts(tt));
    const h = A && A.heads && A.heads[n];
    if (h && (h.made || h.n)) parts = parts.concat([' ', <HeadLab key="hl" n={h.n} />]);
    return codeLine('l' + i, parts, Object.assign({ d: indOf(t), cls: 'j1-line' }, o));
  });
}
const conItems = (list, pick) => (list || []).map((x) => (x.type === 'more' ? { type: 'more', text: pick(jeFill(JE_UI.more, { n: x.n })), line: x.line } : x.inf && x.why === 'loop' ? { type: 'stop', text: pick(JE_UI.loopStop), line: x.line } : x));

// ── Результат прогона: текст элемента страницы (#out, #hello) после прогона; таблица «Проверка» по шагам find ──
const txtOf = (T, ix) => (ix == null ? '' : dom9TextS(T, dom9At(T, T.steps.length), ix));
function liAt(T, k, ix) {
  const S = dom9At(T, k), S4 = dom4At(T, k);
  return dom9KidsS(T, S, ix).map((x) => {
    const n = dom9Node(T, x);
    const st = S4[x];
    return { ix: x, tag: n.tag, text: dom9TextS(T, S, x), cls: dom4Toks(st && st.c != null ? st.c : n.cls.join(' ')) };
  });
}
const liOf = (T, ix) => liAt(T, T.steps.length, ix);
const texts = (arr) => arr.map((x) => x.text);
const hasEl = (T, ix) => ix != null && dom9On(T, T.steps.length, ix);
const sameArr = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const elShow = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? (v.name != null ? String(v.name) : String(v[Object.keys(v)[0]])) : typeof v === 'string' ? v : memShow(v));
// Последний поиск (find или filter) среди первых k шагов: массив и строки «спросили элемент i → ответил» (ans: ответ функции).
function chkRun(T, k) {
  const st = T.steps || [];
  let run = null;
  for (let j = 0; j < Math.min(k, st.length); j += 1) {
    const s = st[j];
    if (s.cb !== 'find' && s.cb !== 'filter') continue;
    if (s.call != null) {
      if (!run || s.item === 0) run = { arr: (s.args && s.args[2]) || [], rows: [], cb: s.cb };
      run.rows[s.item] = { v: s.args[0], got: false };
    } else if (s.ret != null && run && run.rows[s.item]) { run.rows[s.item].got = true; run.rows[s.item].ans = s.val; }
  }
  return run;
}
// filter спрашивает всех: «olindi» у каждой строки с true; find останавливается на первом true, остальные — «so'ralmadi».
function chkRows(T, k, pick) {
  const run = chkRun(T, k);
  if (!run) return [];
  const isF = run.cb === 'filter';
  let foundAt = -1;
  const out = [];
  run.arr.forEach((v, i) => {
    const r = run.rows[i];
    if (r && r.got) {
      const t = !!r.ans;
      const isB = typeof r.ans === 'boolean';
      const first = t && (isF || foundAt < 0);
      if (first && foundAt < 0) foundAt = i;
      out.push({ n: i + 1, el: elShow(v), ans: isB ? String(r.ans) : memShow(r.ans) + (t ? ' (' + pick(UI.truthy) + ')' : ''), st: first ? 'found' : 'asked', lab: first ? pick(isF ? UI.taken : UI.found) : null });
    } else if (r) out.push({ n: i + 1, el: elShow(v), ans: '…', st: 'now' });
    else out.push({ n: i + 1, el: elShow(v), ans: !isF && foundAt >= 0 ? pick(UI.unchecked) : '·', st: 'skip' });
  });
  return out;
}
function CheckTable({ rows, title, cls }) {
  const pick = usePick();
  if (!rows || !rows.length) return null;
  return (
    <div className={'j29-tbl j21-chk' + (cls ? ' ' + cls : '')}>
      <div className="j29-tcap">{pick(title || UI.checkTable)}</div>
      <div className="j6-tbl j13b-runs" translate="no">
        <div className="j6-tbl-h"><span>{pick(UI.callNo)}</span><span>{pick(UI.itemCol)}</span><span>{pick(UI.ansCol)}</span></div>
        {rows.map((r) => (
          <div key={r.n + ':' + r.st} className={'j6-tbl-r kz-a-drop j21-r-' + r.st + (r.st === 'found' ? ' is-ok' : '')}>
            <b>{r.n}</b><span>{r.el}</span><span>{r.ans}{r.lab ? <em className="j21-found">{r.lab}</em> : null}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
// Таблица прогонов «ожидалось / вышло» на видимых и скрытых данных.
const sideRows = (items) => items.map((x) => ({ v: x.v, want: x.want, got: x.got, ok: x.ok }));

// ── Окно Chrome: страница после шага (dom9), DevTools Elements | Konsol | Hodisalar, «Память» с элементами вне страницы, слушатели ─────────
const inTree = (page, ix) => { let f = false; const w = (n) => { if (n.ix === ix) f = true; n.kids.forEach(w); }; w(page.body); return f; };
function PageSide10({ P, A, live, rows0 }) {
  const pick = usePick();
  const rows = rows0 || (A && A.rows7) || [];
  const page0 = A && A.pg9 ? A.pg9 : P.pg;
  const aug = A ? (A.ev4 || []).concat((A.ev9 || []).filter((e) => (e.op === 'append' || e.op === 'text' || e.op === 'attr') && inTree(page0, e.ix)).map((e) => ({ ix: e.ix })), (A.ev9 || []).filter((e) => e.op === 'remove' && !e.noop && inTree(page0, e.par)).map((e) => ({ ix: e.par }))) : null;
  const A2 = A ? Object.assign({}, A, { rows5: rows, ev4: aug }) : (rows0 ? { k: rows0.length, shown: [], rows5: rows0 } : null);
  const [tab, setTab] = useDevTab5(A2);
  const S = (A && A.w4) || {};
  const S7 = (A && A.st7) || { sel: {}, chk: {} };
  const page = dom7Page(A && A.vals6 ? dom6Page(page0, A.vals6) : page0, S7);
  const chg = aug ? aug.map((e) => e.ix) : null;
  const V = { found: [], fidx: null, hot: A ? A.hot : null, chg, tlab: pick(UI.target), ids: true };
  const html = dom4PageHtml(page, S, V);
  const last = rows.length ? rows[rows.length - 1] : null;
  const on = live && live.on;
  return (
    <div className="j13-side j14b-side j27-side j28-side j29-side j30-side j33-side">
      <DomWin5 title={P.title} frame={<DomFrame7 html={html} css={P.css.join('\n')} cls={on ? '' : 'je6-ro'} onLive={on || null} cur={!on && last && last.ix != null ? last.ix : null} press={rows.length} open={null} flash={!!(A && A.rl8) || !!(live && live.flash)} resetKey={live ? live.reset : 0} blurKey={live ? live.blur : 0} />}
        els={<DomEls10 page={A && A.pg10 ? A.pg10 : page0} S={S} ev={aug} hot={A ? A.hot : null} txt />}
        items={conItems(A ? A.shown : [], pick)} empty={UI.conEmpty} found={null} tab={tab} onTab={setTab}
        labels={{ el: UI.elements, con: UI.colOut, clk: UI.events }} rows={rows} journal={<Dom8Journal rows={rows} empty={UI.clickNo} />} waiting={!!(A && A.wait5)} />
      <DomMem9 mem={A ? A.mem : []} info={A ? A.info9 : null} reads={A ? A.reads : null} />
      <Dom7Vals mem={A ? A.mem : []} S={S7} vals={A ? A.vals6 : null} page={P.pg} />
      <Dom5Ls page={page0} ls={A ? A.ls5 : []} />
    </div>
  );
}
// index.html: строки страницы.
function HtmlSrc({ P }) {
  const [a, b] = P.view;
  return (
    <div className="j29-src" translate="no">
      <span className="j29-sn">index.html</span>
      {P.lines.slice(a, b).map((t, i) => <div key={i} className="j29-ln">{domParts(t)}</div>)}
    </div>
  );
}
function Goal({ text }) {
  const pick = usePick();
  return <div className="j5-rule j14b-goal"><span>{pick(text)}</span></div>;
}
const Scene = ({ cls, left, right }) => (
  <div className={'kz-scene j1-scene j1-pair j9 j9m j13 j14b j27 ' + (cls || '')}>
    <div className="kz-col">{left}</div>
    <div className="kz-col">{right}</div>
  </div>
);
const Runs = ({ phases, ph, pick }) => <span className="j5-runs">{phases.map((x, i) => <i key={i} className={i < ph ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(UI.runN)} {i + 1}</i>)}</span>;
// «Расчёт» шага: создание и вставка видны подписью («sahifada emas», «sahifaga qo'yildi», «qaytadan qo'yildi»).
const Hisob = ({ code, tr, A }) => {
  const pick = usePick();
  const st = A && A.k && tr ? tr.steps[A.k - 1] : null;
  if (!st || st.clickMark || !(st.line > 0) || A.errLine || A.scanning) return null;
  const s = domCalc10(code, tr, A.k, pick);
  return s && s.length ? <JsCalc steps={s} cls="j9-calc" noTruthy /> : null;
};
// Шаг остановки показа: 'main' — после основного кода; { ln, nth } — после n-го выполнения строки; { kind, nth, e } — запись нажатия.
function stopAt(T, at) {
  if (at === 'main') return n0(T);
  if (at === 'start') return 0;
  if (at === 'end' || !at) return T.n;
  if (at.step != null) return Math.min(at.step, T.n);
  if (at.ln) {
    let c = 0;
    for (let j = 0; j < T.steps.length; j += 1) {
      const s = T.steps[j];
      if (s.line === at.ln && s.call == null && s.ret == null) { c += 1; if (c === (at.nth || 1)) return j + 1; }
    }
    return T.n;
  }
  const rs = (T.clicks5 || []).filter((x) => x.n && (!at.kind || x.kind7 === at.kind));
  const c = rs[(at.nth || 1) - 1];
  return c ? (at.e ? c.st1 : c.st0 + 1) : T.n;
}

// ── S2, S4 · показ: фазы — код и страница; остановки по строкам и реплики steps[n]; помощь 1-2-3 ─────────────────────────────────────────────
function ShowF({ p, id, d }) {  // phases[].spec(lang) — серия нажатий (dom8Series), без неё — только код
  const pick = usePick();
  const lang = useLang();
  const c = C[id];
  const PM = useLessonPages();
  const phases = d.phases;
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const codes = useMemo(() => phases.map((ph) => ph.code(lang)), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const trs = useMemo(() => phases.map((ph, i) => runSer(codes[i], PM[ph.pg], ph.spec ? ph.spec(lang, PM[ph.pg]) : [])), [PM, codes]); // eslint-disable-line react-hooks/exhaustive-deps
  const last = phases.length - 1;
  const [ph, setPh] = useState(solved ? last : 0);
  const [k, setK] = useState(solved ? 99999 : 0);
  const [s, setS] = useState(-1);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say, pose: 'explain' }]);
  const rm = reduceMotion() ? 0.05 : 1;
  const steps = [];
  phases.forEach((pl, i) => {
    const T = trs[i];
    const f = (pl.ms || 1) * rm;
    steps.push({ act: () => { setPh(i); setK(0); setS(-1); } });
    steps.push({ wait: 700 * rm });
    let from = 1;
    const stepTo = (to) => {
      for (let x = from; x <= to; x += 1) {
        const xx = x;
        const st = T.steps[xx - 1];
        const vis = st && st.scan ? domScanVis(T.page, st.scan) : [];
        steps.push({ act: () => { sfx('pop', true); setK(xx); setS(vis.length ? 0 : -1); } });
        for (let j = 1; j < vis.length; j += 1) { const jj = j; steps.push({ wait: 220 * rm }); steps.push({ act: () => setS(jj) }); }
        if (vis.length) { steps.push({ wait: 300 * f }); steps.push({ act: () => setS(-1) }); }
        steps.push({ wait: (st && st.ev9 ? 1000 : st && st.act ? 280 : 650) * f });
      }
      from = Math.max(from, to + 1);
    };
    pl.stops.forEach((sp) => {
      stepTo(stopAt(T, sp.at));
      sp.say.forEach((n, j) => steps.push({ say: [{ text: fillL(c.steps[n], d.vars), pose: (sp.poses && sp.poses[j]) || 'point' }] }));
    });
    stepTo(T.n);
    steps.push({ act: () => setK(99999) });
    steps.push({ wait: 400 * rm });
  });
  steps.push({ act: () => put({ done: true }) });
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = codes[ph];
  const T = trs[ph];
  const P = PM[phases[ph].pg];
  const A = k === 0 ? null : domView10(T, k, s, code);
  const lines = codeLines(code, A, (i) => ({ cls: (k === 0 ? ' j2-dim' : '') + (phases[ph].fresh && phases[ph].fresh.indexOf(i) >= 0 ? ' is-new' : '') }));
  const fin = solved || demo.done;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={fin ? c.askDone : c.ask} hint={help.now} />
        <Scene cls={'j27-show j27-' + id + ' j33-' + id + ' j21-' + id} left={<>
          {phases.length > 1 ? <Runs phases={phases} ph={ph} pick={pick} /> : null}
          <KzCode key={ph} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {A ? <Hisob code={code} tr={T} A={A} /> : null}
          {d.chk && A ? <CheckTable rows={chkRows(T, A.k, pick)} /> : null}
          {d.noHtml ? null : <HtmlSrc P={P} />}
        </>} right={<PageSide10 P={P} A={A} />} />
      </Sheet>
    </StageB>
  );
}

// Мини-страница для вариантов: заголовок и список (o.items: строки или { t, gold, ghost }); o.gone — списка нет; o.err — красная строка; o.logs — мини-консоль.
function MiniList({ o }) {
  const pick = usePick();
  if (o.err) return <span className="j30-strip is-err"><span>Uncaught TypeError</span></span>;
  if (o.logs) return <span className="j33-con" translate="no">{o.logs.map((x, i) => <span key={i} className={x.err ? 'is-err' : ''}>{x.err ? 'Uncaught TypeError' : x.t === '' ? '·' : x.t}</span>)}</span>;
  const it = (x, i) => {
    const t = typeof x === 'string' ? x : x.t;
    return <span key={i} className={'j32-li' + (x && x.gold ? ' is-gold' : '') + (x && x.ghost ? ' is-ghost' : '')}>{t}</span>;
  };
  return (
    <span className="j32-mini" translate="no">
      <span className="j33-h">{pick(OUT[o.title || 'tourH1'])}</span>
      {o.gone ? null : <span className="j32-ul">{o.items.map(it)}</span>}
    </span>
  );
}
function PickTable({ rows, cls, title }) {
  const pick = usePick();
  if (!rows || !rows.length) return null;
  return (
    <div className={'j29-tbl' + (cls ? ' ' + cls : '')}>
      <div className="j29-tcap">{pick(title || UI.pickTable)}</div>
      <RunTable rows={rows} col={UI.didWhat} cls="j13b-runs" />
    </div>
  );
}

// ── Тексты после шага: элемент страницы (#out) и вывод консоли ──
const txtAt = (T, k, ix) => (ix == null ? '' : dom9TextS(T, dom9At(T, k), ix));
const logsOf21 = (T) => (T.items || []).filter((x) => x.type === 'log').map((x) => x.text);
const errText = (T) => { const e = errOf(T); return e ? e.text : ''; };
const q = (s) => '"' + s + '"';
// Массив объектов по строкам: ARR('shop', ['{ name: "olma", price: 5 }', …]) → let shop = [ … ];
const ARR = (nm, items) => ['let ' + nm + ' = ['].concat(items.map((x, i) => '  ' + x + (i < items.length - 1 ? ',' : '')), ['];']);
const PRICE = { olma: 5, qalqon: 80, kalit: 30, qilich: 60, non: 3 };
const itemS = (l, k, pr, key) => '{ name: ' + q(O(k, l)) + ', ' + (key || 'price') + ': ' + (pr != null ? pr : PRICE[k]) + ' }';
const shopOf = (l, ks, nm, key) => ARR(nm || 'shop', ks.map((k) => (Array.isArray(k) ? itemS(l, k[0], k[1], key) : itemS(l, k))));
