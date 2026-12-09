// =============================================================================
// УРОК 42 «setInterval и обратный отсчёт» — общие помощники (основа — Урок 41; страницы blank, outP, watchP, lampP, gameP, rocketP, swP, coinP; полоса времени «Vaqt» и журнал «Taymerlar» с повторами и остановкой — TimerPane; cutT — сжатая трасса бесконечного интервала).
// =============================================================================

Object.assign(JE_UI, JEX, { len: UI.lenLabel });
const O = (k, l) => jssOutL(k, l);
const lit = (s) => L3(s, s, s);
const errOf = (tr) => tr.items.find((x) => x.type === 'err' && !x.inf) || null;
const stripSemi = (x) => JS_Q(x).trim().replace(/;\s*$/, '').trim();
const kp = (list, pre) => list.map((x, i) => (React.isValidElement(x) ? React.cloneElement(x, { key: pre + i }) : x));
const CYR = /[Ѐ-ӿ]/;
const noQ = (x) => x.replace(/(["'`])(?:(?!\1).)*\1/g, '').replace(/(["'`])(?:(?!\1).)*$/, '');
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

// ── Страницы: blank (только консоль), outP (абзац #out), watchP (кнопка #btn и #out), lampP (#lamp), gameP (кнопка и #out), rocketP / swP / coinP (карточки своего интервала) ──
const H1 = (l, k) => '<h1>' + O(k || 'tourH1', l) + '</h1>';
const KINDS = {
  blank: (l) => [H1(l)],
  outP: (l) => [H1(l), '<p id="out">' + O('ready', l) + '</p>'],
  watchP: (l) => [H1(l, 'swH1'), '<button id="btn">' + O('startB', l) + '</button>', '<p id="out"></p>'],
  lampP: (l) => [H1(l, 'lampH1'), '<div id="lamp">' + O('lampT', l) + '</div>'],
  gameP: (l) => [H1(l, 'click'), '<button id="btn">' + O('tapB', l) + '</button>', '<p id="out"></p>'],
  rocketP: (l) => [H1(l, 'rocketH1'), '<p id="out"></p>'],
  swP: (l) => [H1(l, 'swH1'), '<p id="out"></p>'],
  coinP: (l) => [H1(l, 'coinH1'), '<p id="out"></p>']
};
const TITLES = { blank: 'tourH1', outP: 'tourH1', watchP: 'swH1', lampP: 'lampH1', gameP: 'click', rocketP: 'rocketH1', swP: 'swH1', coinP: 'coinH1' };
const CSS_PAGE = ['button { padding: 8px 14px; border-radius: 8px; background-color: lightgray; }',
  '#lamp { padding: 12px; border-radius: 10px; background-color: lightgray; text-align: center; font-weight: 700; }', '#lamp.on { background-color: gold; }'];
function mkPage(kind, l) {
  const lines = KINDS[kind](l);
  const tt = O(TITLES[kind], l);
  const pg = domPage(lines, { title: tt });
  const byId = (id) => { const n = pg.nodes.find((x) => x.attr && x.attr('id') === id); return n ? n.ix : null; };
  return { pg, lines, title: tt, css: CSS_PAGE, kind, view: [0, lines.length], ix: { fld: null, btn: byId('btn'), btn2: null, sel: null, list: null, out: byId('out'), box: byId('lamp') }, byId };
}
function useLessonPages() {
  const lang = useLang();
  return useMemo(() => { const o = {}; Object.keys(KINDS).forEach((k) => { o[k] = mkPage(k, lang); }); return o; }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps
}

// Прогон: spec — [{ tap: true }, { type: 'Ali' }, { press: true }, { enter: true }]; без spec — только код. Дерево правится слоем dom9–10 и возвращается к index.html.
const CAP42 = 6000;
function runSer(code, P, spec, seed, cap) {
  const tr = domTrace10(code, P.pg, 'script.js', { clicks: dom8Series(P.ix, spec || []), seed: seed == null ? 7 : seed });
  return cutT(tr, cap || CAP42);
}
// Интервал, который никто не остановил (в журнале есть запись cut — движок остановил его на 30-м срабатывании): для показа — только первые ms миллисекунд и серая строка;
// полный прогон — tr.full (по нему проверяются ответы); endless: true.
function cutT(tr, ms) {
  if (!(tr.timers || []).some((x) => x.cut)) return tr;
  const st = tr.steps || [];
  let j = st.findIndex((x) => x.t > ms);
  if (j < 0) j = st.length;
  const items = tr.items.filter((x) => x.st < j);
  const sl = (tr.tmSets || []).find((x) => x.rep);
  items.push({ type: 'stop', endless: true, st: Math.max(0, j - 1), t: 0, line: sl ? sl.line : 1, file: 'script.js' });
  return Object.assign({}, tr, { steps: st.slice(0, j), mem: tr.mem.slice(0, j), n: j, items: items, timers: tr.timers.filter((x) => x.at <= ms), tmClears: (tr.tmClears || []).filter((x) => x.at <= ms), end: ms, endless: true, full: tr });
}
const fullOf = (tr) => (tr && tr.full) || tr;
const isEndless = (tr) => !!(tr && (tr.endless || (tr.timers || []).some((x) => x.cut)));
const PRESS = (n) => Array.from({ length: n }, () => ({ press: true }));
// Основной код (и нажатия) закончился на шаге mainN; дальше идут только шаги таймеров.
const mainN = (tr) => { const j = (tr.steps || []).findIndex((x) => x.timer != null); return j < 0 ? tr.n : j; };
const fmtT = (ms) => (ms / 1000).toFixed(1) + ' s';
// Вызовы функции nm: sync — сразу, t — времена срабатываний по таймеру.
function callsOf(tr, nm) {
  const r = { t: [], sync: 0 };
  (tr.steps || []).forEach((s) => { if (s.call === nm) { if (s.timer != null) r.t.push(s.t || 0); else r.sync += 1; } });
  return r;
}

function codeLines(code, A, extra) {
  return code.map((t, i) => {
    const n = i + 1;
    const ex = extra ? extra(i) : {};
    const o = Object.assign({}, ex, { cls: (A ? execCls(A, n) : '') + (ex.cls || '') });
    delete o.parts;
    const tt = String(t).trim();
    let parts = ex.parts || (A && !A.scanning && A.cur === n && A.k ? domRdParts(tt, A.mem) : jsParts(tt));
    return codeLine('l' + i, parts, Object.assign({ d: indOf(t), cls: 'j1-line' }, o));
  });
}
const conItems = (list, pick) => (list || []).map((x) => (x.type === 'more' ? { type: 'more', text: pick(jeFill(JE_UI.more, { n: x.n })), line: x.line } : x.endless ? { type: 'stop', text: pick(UI.tmEndless), line: x.line } : x.inf && x.why === 'loop' ? { type: 'stop', text: pick(JE_UI.loopStop), line: x.line } : x.t > 0 ? Object.assign({}, x, { file: fmtT(x.t) + ' · script.js' }) : x));

// ── Результат прогона: текст элемента страницы (#out) ──
const txtOf = (T, ix) => (ix == null ? '' : dom9TextS(T, dom9At(T, T.steps.length), ix));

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
const Runs = ({ phases, ph, pick }) => <span className="j5-runs">{phases.map((x, i) => <i key={i} className={i < ph ? 'is-done' : i === ph ? 'is-now' : ''}>{phases.length > 3 ? '' : pick(UI.runN) + ' '}{i + 1}</i>)}</span>;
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
  if (at === 'main') return mainN(T);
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
  const trs = useMemo(() => phases.map((ph, i) => runSer(codes[i], PM[ph.pg], ph.spec ? ph.spec(lang, PM[ph.pg]) : [], ph.seed)), [PM, codes]); // eslint-disable-line react-hooks/exhaustive-deps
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
    let from = 1, prevT = 0;
    const stepTo = (to) => {
      for (let x = from; x <= to; x += 1) {
        const xx = x;
        const st = T.steps[xx - 1];
        if (st && st.t > prevT) { prevT = st.t; steps.push({ wait: 900 * rm * (pl.tw || 1) }); } // полоса времени едет к срабатыванию таймера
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
        <Scene cls={'j27-show j27-' + id + ' j33-' + id + ' j42-' + id} left={<>
          {phases.length > 1 ? <Runs phases={phases} ph={ph} pick={pick} /> : null}
          <KzCode key={ph} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {A ? <Hisob code={code} tr={T} A={A} /> : null}
          {k > 0 ? <TimerPane T={T} k={k} /> : null}
          {d.noHtml ? null : <HtmlSrc P={P} />}
        </>} right={<PageSide10 P={P} A={A} />} />
      </Sheet>
    </StageB>
  );
}

// Мини-страница для вариантов: заголовок и список (o.items: строки или { t, gold, ghost }); o.gone — списка нет; o.err — красная строка; o.logs — мини-консоль.
function MiniList({ o }) {
  const pick = usePick();
  if (o.err) return <span className="j30-strip is-err"><span>Uncaught {o.err === 'R' ? 'ReferenceError' : 'SyntaxError'}</span></span>;
  if (o.logs) return <span className="j33-con" translate="no">{o.logs.map((x, i) => <span key={i} className={x.err ? 'is-err' : ''}>{x.err ? 'Uncaught ' + (x.err === 'R' ? 'ReferenceError' : 'SyntaxError') : x.t === '' ? '·' : x.t}</span>)}</span>;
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
const logsOf22 = (T) => (T.items || []).filter((x) => x.type === 'log').map((x) => x.text);
const errText = (T) => { const e = errOf(T); return e ? e.text : ''; };
const q = (s) => '"' + s + '"';
// Строка страницы на языке урока: OUT-ключ с полями {n}, {c}… → поля заменяются текстом (в коде — «${name}», в выводе — настоящее значение).
const fillT = (k, l, m) => O(k, l).replace(/\{(\w)\}/g, (_, a) => (m[a] != null ? m[a] : '{' + a + '}'));
const nums = (nm, xs) => 'let ' + nm + ' = [' + xs.join(', ') + '];';
const BT = '`';
const tplLit = (k, l, m) => BT + fillT(k, l, m) + BT;

// ── Полоса времени «Vaqt» и журнал «Taymerlar» (повторяющиеся таймеры и остановка clearInterval) ──────────────────────────────────────────────────
// Что видно после k шагов: каждая постановка (sets) — строкой журнала; срабатывания (timers) — кружками на полосе (у интервала — по номеру запуска, ближайший следующий — пунктиром);
// остановка (clears) — квадратиком на полосе; «мёртвые» таймеры (в первый аргумент попало не функция); бегунок now (мс) и ось 0…max.
function timerView(T, k) {
  const steps = (T && T.steps) || [];
  const kk = Math.min(k, steps.length);
  const mn = mainN(T);
  const fl = ((T && T.timers) || []).map((x) => Object.assign({}, x, { fired: kk >= x.st + 1 }));
  const cl = ((T && T.tmClears) || []).filter((x) => x.live).map((x) => Object.assign({}, x, { on: kk >= x.st + 1 }));
  const rows = ((T && T.tmSets) || []).filter((s) => kk >= s.sst + 1).map((s) => {
    const mine = fl.filter((x) => x.id === s.id);
    const c = cl.find((x) => x.id === s.id && x.on) || null;
    const ran = mine.filter((x) => x.fired).length;
    return Object.assign({}, s, { fires: mine.filter((x) => x.fired), ran, cleared: c, pend: c ? null : mine.find((x) => !x.fired) || null });
  });
  const dead = ((T && T.dead) || []).map((x) => Object.assign({}, x, { set: kk >= x.sst + 1 }));
  let now = 0;
  for (let j = 0; j < kk; j += 1) if (steps[j].t) now = Math.max(now, steps[j].t);
  const pend = rows.filter((r) => r.pend).map((r) => r.pend).sort((a, b) => a.at - b.at);
  const waiting = kk > 0 && kk >= mn && pend.length > 0 && !(T && T.endless);
  if (waiting) now = Math.max(now, pend[0].at);
  const top = Math.max.apply(null, [1000].concat(fl.map((x) => x.at), cl.map((x) => x.at)));
  return { rows, dead, cl: cl.filter((x) => x.on), now, waiting, max: Math.ceil(top / 1000) * 1000 };
}
function TimerPane({ T, k }) {
  const pick = usePick();
  const V = timerView(T, k);
  const deadShown = V.dead.filter((x) => x.set);
  const pct = (ms) => Math.min(100, (ms / V.max) * 100) + '%';
  const ticks = [];
  for (let t = 0; t <= V.max; t += 500) ticks.push(t);
  return (
    <div className="j42-vt" translate="no">
      <div className="j42-vcap"><span>{pick(UI.time)}</span>{V.waiting ? <em>{pick(UI.tmDone)}</em> : null}<b>{fmtT(V.now)}</b></div>
      <div className="j42-vline">
        <i className="j42-vax" />
        {ticks.map((t) => <u key={t} className={'j42-vtk' + (t % 1000 ? ' is-half' : '')} style={{ left: pct(t) }}>{t % 1000 ? '' : t === 0 ? '0' : t / 1000 + ' ' + pick(UI.sec)}</u>)}
        {V.rows.map((r) => r.fires.map((x) => <span key={r.id + ':' + x.n} className={'j42-vchip is-done' + (r.rep ? ' is-rep' : '')} style={{ left: pct(x.at) }}>{r.rep ? x.n : r.id}</span>))}
        {V.rows.map((r) => (r.pend ? <span key={r.id + 'p'} className={'j42-vchip is-pend' + (r.rep ? ' is-rep' : '')} style={{ left: pct(r.pend.at) }}>{r.rep ? r.pend.n : r.id}</span> : null))}
        {V.cl.map((c) => <span key={'c' + c.id + ':' + c.st} className="j42-vstop" style={{ left: pct(c.at) }} />)}
        <i className="j42-vph" style={{ left: pct(V.now) }} />
      </div>
      <div className="j42-vjr">
        <div className="j42-vjt">{pick(UI.timers)}</div>
        {!V.rows.length && !deadShown.length ? <div className="j42-vrow is-none">—</div> : null}
        {V.rows.map((r) => (
          <div key={r.id} className={'j42-vrow' + (r.cleared ? ' is-stop' : r.rep ? (r.ran ? ' is-run' : '') : r.ran ? ' is-done' : '')}>
            <span className="j42-vn">{r.id}</span><code>{r.name || '() =>'}</code><i>{r.rep ? pick(jeFill(UI.tmEvery, { ms: r.ms })) : r.ms + ' ms'}</i>{r.rep && r.ran ? <em className="j42-vx">{'×' + r.ran}</em> : null}
            <b>{pick(r.cleared ? UI.tmStopped : r.rep ? (r.ran ? UI.tmRunning : UI.tmWait) : r.ran ? UI.tmFired : UI.tmWait)}</b>
          </div>
        ))}
        {deadShown.map((x) => (
          <div key={'d' + x.id} className="j42-vrow is-dead">
            <span className="j42-vn">{x.id}</span><code>{x.show}</code><b>{pick(UI.tmNoFn)}</b>
          </div>
        ))}
      </div>
    </div>
  );
}
