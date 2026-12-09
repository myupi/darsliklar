// =============================================================================
// УРОК 29 «Выбор: событие change» — экраны (решение docs/resheniya-js/urok-29: 03 > 02 раздел 5 > 4 > 3 > 01).
// Слой выбора — ../jsengine/dom7.part.jsx: domTrace7 (серия: pick / tick / enter / leave и ввод букв Урока 28), DomFrame7 (настоящие список и флажок),
// Dom7Journal («Hodisalar» с change), Dom7Vals («Память»: value у списка, checked у флажка). Экраны S4–S7 и E2 — в j16b.data2.jsx.
// Раскладка: слева script.js, «Hisob», index.html с вариантами, таблицы, справа окно Chrome (страница, DevTools Elements | Konsol | Hodisalar), «Память».
// =============================================================================
Object.assign(JE_UI, JEX, { len: UI.lenLabel });
const O = (k, l) => jssOutL(k, l);
const lit = (s) => L3(s, s, s);
const errOf = (tr) => tr.items.find((x) => x.type === 'err' && !x.inf) || null;
const stripSemi = (x) => JS_Q(x).trim().replace(/;\s*$/, '').trim();
const kp = (list, pre) => list.map((x, i) => (React.isValidElement(x) ? React.cloneElement(x, { key: pre + i }) : x));
const CYR = /[Ѐ-ӿ]/;
function useHelpMax(lad) {
  const m = useRef(0);
  if (lad.lv > m.current) m.current = lad.lv;
  return m;
}
const helpOf = (m, third, misses) => ({ selfSolved: !third && m.current < 3 && !misses, helped: !!third || m.current > 0 });
const solvedOf = (h) => (h.selfSolved ? 'self' : 'helped');
const zwN = (m, n) => { if (!m || typeof m !== 'object') return m; const o = {}; for (const k in m) o[k] = m[k] + '​'.repeat(n); return o; };
const missN = (T, m, sayNow) => { T.miss(m, sayNow); T.setMsg(zwN(m, T.st.current.misses)); };

// ── Страницы: список сложности (с value, без value у первого пункта, без value совсем), флажок звука, тема, цвет, подсказки ────────────
const selLines = (lab, id, opts) => ['<label>' + lab, '<select id="' + id + '">'].concat(opts.map((o) => (o[0] == null ? '<option>' + o[1] + '</option>' : '<option value="' + o[0] + '">' + o[1] + '</option>')), ['</select>', '</label>']);
const lvOpts = (l, nov) => ['easy', 'normal', 'hard'].map((k, i) => [nov === 'all' || (nov === 'first' && i === 0) ? null : k, O(k, l)]);
const h1L = (l) => '<h1>' + O('title', l) + '</h1>';
const nameL = (l) => '<input id="name" placeholder="' + O('namePh', l) + '">';
const menuP = (l, mid, nov) => [h1L(l), nameL(l), mid].concat(selLines(O('levelLabel', l), 'level', lvOpts(l, nov)), ['<p id="info">' + O('luck', l) + '</p>']);
const boxP = (l, id, txt, tail, chk) => [h1L(l), '<label><input type="checkbox" id="' + id + '"' + (chk ? ' checked' : '') + '> ' + txt + '</label>', tail];
const KINDS = {
  menu: (l) => menuP(l, '<p id="hello">' + O('helloStart', l) + '</p>'),
  menu1: (l) => menuP(l, '<p id="hello">' + O('helloStart', l) + '</p>', 'first'),
  menuN: (l) => menuP(l, '<p id="hello">' + O('helloStart', l) + '</p>', 'all'),
  menuS: (l) => menuP(l, '<p id="saved">' + O('savedPre', l) + '—</p>'),
  menuT: (l) => menuP(l, '<p id="saved">' + O('timesPre', l) + '0' + O('timesPost', l) + '</p>'),
  sound: (l) => boxP(l, 'sound', O('sound', l), '<p id="snd">' + O('soundOff', l) + '</p>'),
  theme: (l) => [h1L(l)].concat(selLines(O('theme', l), 'theme', [['light', O('plain', l)], ['sea', O('sea', l)]])),
  theme2: (l) => [h1L(l)].concat(selLines(O('theme', l), 'theme', [['sea', O('deepSea', l)], ['light', O('plain', l)], ['forest', O('forest', l)]])),
  rang: (l) => [h1L(l)].concat(selLines(O('color', l), 'color', [['lightgray', O('gray', l)], ['gold', O('gold', l)], ['lightgreen', O('green', l)]]), ['<button id="start">' + O('start', l) + '</button>']),
  rang2: (l) => [h1L(l)].concat(selLines(O('color', l), 'color', [['lightblue', O('sky', l)], ['gold', O('sun', l)], ['lightgray', O('gray', l)]]), ['<button id="start">' + O('start', l) + '</button>']),
  lvl: (l) => [h1L(l)].concat(selLines(O('levelLabel', l), 'level', lvOpts(l)), ['<p id="info">' + O('luck', l) + '</p>']),
  lvl2: (l) => [h1L(l)].concat(selLines(O('levelLabel', l), 'level', [['hard', O('hardest', l)], ['normal', O('normal', l)], ['easy', O('easy', l)]]), ['<p id="info">' + O('luck', l) + '</p>']),
  tips: (l) => boxP(l, 'tips', O('tips', l), '<p class="hint hidden">' + O('tipText', l) + '</p>'),
  tips2: (l) => boxP(l, 'tips', O('tips', l), '<p class="hint hidden">' + O('tipText', l) + '</p>', true)
};
const CSS_PAGE = ['button { padding: 8px 14px; border-radius: 8px; background-color: lightgray; }', '.hidden { display: none; }', '.sea { background-color: lightblue; }'];
function mkPage(kind, l) {
  const lines = KINDS[kind](l);
  const pg = domPage(lines, { title: O('title', l) });
  const byId = (id) => { const n = pg.nodes.find((x) => x.attr && x.attr('id') === id); return n ? n.ix : null; };
  const selN = pg.nodes.find((n) => n.tag === 'select');
  const boxN = pg.nodes.find((n) => dom7BoxN(n));
  const el = selN || boxN;
  const lab = el && el.par && el.par.tag === 'label' ? el.par : el;
  return { pg, lines, title: O('title', l), css: CSS_PAGE, kind, view: lab ? [lab.ln, lab.end + 1] : [0, 0], ix: { sel: selN ? selN.ix : null, box: boxN ? boxN.ix : null, fld: byId('name') }, byId };
}
function useLessonPages() {
  const lang = useLang();
  return useMemo(() => { const o = {}; Object.keys(KINDS).forEach((k) => { o[k] = mkPage(k, lang); }); return o; }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps
}
const tagIx = (P, t) => { const n = P.pg.nodes.find((x) => x.tag === t); return n ? n.ix : 3; };
// Прогон: spec — [{ pick: 'hard' }, { tick: true }, { type: 'Ali' }, { erase: 1 }, { enter: true }, { leave: 'h1' }].
function runSer(code, P, spec) {
  const acts = dom7Series(P.ix, (spec || []).map((x) => (typeof x.leave === 'string' ? { leave: tagIx(P, x.leave) } : x)));
  return domTrace7(code, P.pg, 'script.js', { clicks: acts });
}
const n0 = (tr) => { const c = tr.clicks5 && tr.clicks5[0]; return c && c.n === 0 ? c.st0 : tr.n; };
const clsAt = (tr, ix, k) => { const n = tr.page.nodes[ix]; const st = dom4At(tr, k)[ix]; return dom4Toks(st ? st.c : n.attr('class')); };

// ── Код ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Q_LEVEL = 'let level = document.querySelector("#level");';
const Q_INFO = 'let info = document.querySelector("#info");';
const Q_SOUND = 'let sound = document.querySelector("#sound");';
const Q_SND = 'let snd = document.querySelector("#snd");';
const Q_SAVED = 'let saved = document.querySelector("#saved");';
const Q_NAME = 'let nameInp = document.querySelector("#name");';
const Q_HELLO = 'let hello = document.querySelector("#hello");';
const LST = (box, ev, f) => box + '.addEventListener("' + ev + '", ' + f + ');';
const H2_CODE = [Q_LEVEL, 'function show() {', '  console.log(level.value);', '}', LST('level', 'change', 'show')];
const greetFn = (l) => ['function greet() {', '  hello.textContent = "' + O('helloPre', l) + '" + nameInp.value + "!";', '}'];

function codeLines(code, A, extra) {
  return code.map((t, i) => {
    const n = i + 1;
    const ex = extra ? extra(i) : {};
    const o = Object.assign({}, ex, { cls: (A ? execCls(A, n) : '') + (ex.cls || '') });
    delete o.parts;
    const tt = String(t).trim();
    const parts = ex.parts || (A && !A.scanning && A.cur === n && A.k ? domRdParts(tt, A.mem) : jsParts(tt));
    return codeLine('l' + i, parts, Object.assign({ d: indOf(t), cls: 'j1-line' }, o));
  });
}
// «Расчёт»: level.value → "hard"; sound.checked → true; level.value === "hard" → "hard" === "hard" → true; поле — "Ali".
function selCalc(ln, tr, A) {
  const S7 = A.st7 || { sel: {}, chk: {} };
  const rd = (nm, prop) => {
    const b = (A.mem || []).find((x) => x.name === nm && isDomEl(x.val));
    const n = b ? tr.page.nodes[b.val.n.ix] : null;
    if (!n) return null;
    if (prop === 'value' && n.tag === 'select') { const o = dom7Cur(S7, n); return '"' + (o ? dom7OVal(o) : '') + '"'; }
    if (prop === 'value' && dom7BoxN(n)) { const v = n.attr('value'); return '"' + (v == null ? 'on' : v) + '"'; }
    if (prop === 'checked' && dom7BoxN(n)) return String(dom7Chk(S7, n));
    if (prop === 'value' && n.tag === 'input') return '"' + (A.vals6 && Object.prototype.hasOwnProperty.call(A.vals6, n.ix) ? A.vals6[n.ix] : '') + '"';
    return null;
  };
  let m;
  if ((m = /\b([A-Za-z_$][\w$]*)\.(value|checked)\s*(===|!==)\s*("[^"]*"|true|false)/.exec(ln))) {
    const v = rd(m[1], m[2]);
    if (v != null) { const eq = v === m[4]; return [m[1] + '.' + m[2] + ' ' + m[3] + ' ' + m[4], v + ' ' + m[3] + ' ' + m[4], String(m[3] === '===' ? eq : !eq)]; }
  }
  if ((m = /\b([A-Za-z_$][\w$]*)\.(value|checked)\b(?!\s*=[^=])/.exec(ln))) { const v = rd(m[1], m[2]); if (v != null) return [m[1] + '.' + m[2], v]; }
  return [];
}
const Hisob = ({ code, tr, A }) => {
  const pick = usePick();
  const st = A && A.k && tr ? tr.steps[A.k - 1] : null;
  let s = [];
  if (st && !st.clickMark && st.line > 0 && !A.errLine && !A.scanning) {
    const ln = String(code[st.line - 1] || '');
    if (/\.(value|checked)\b/.test(ln) && !/addEventListener/.test(ln) && !/\.(value|checked)\s*=[^=]/.test(ln)) s = selCalc(ln, tr, A);
    if (!s.length) s = domCalc5(code, tr, A.k, pick);
  }
  return s.length ? <JsCalc steps={s} cls="j9-calc" noTruthy /> : null;
};
const conItems = (list, pick) => (list || []).map((x) => (x.type === 'more' ? { type: 'more', text: pick(jeFill(JE_UI.more, { n: x.n })), line: x.line } : x.inf && x.why === 'loop' ? { type: 'stop', text: pick(JE_UI.loopStop), line: x.line } : x));
// Окно Chrome: страница с настоящим списком и флажком (live — ученик выбирает сам), DevTools Elements | Konsol | Hodisalar, «Память» и слушатели.
function PageSide7({ P, A, live }) {
  const pick = usePick();
  const A2 = A ? Object.assign({}, A, { rows5: A.rows7 }) : null;
  const [tab, setTab] = useDevTab5(A2);
  const S = (A && A.w4) || {};
  const S7 = (A && A.st7) || { sel: {}, chk: {} };
  const page0 = A && A.tx ? domPageTx(P.pg, A.tx) : P.pg;
  const page = dom7Page(A && A.vals6 ? dom6Page(page0, A.vals6) : page0, S7);
  const chg = A ? (A.ev4 || []).map((e) => e.ix).concat(A.chg ? [A.chg.ix] : []) : null;
  const V = { found: [], fidx: null, hot: A ? A.hot : null, chg, tlab: pick(UI.target), ids: true };
  const html = dom4PageHtml(page, S, V);
  const rows = (A && A.rows7) || [];
  const last = rows.length ? rows[rows.length - 1] : null;
  const on = live && live.on;
  return (
    <div className="j13-side j14b-side j27-side j28-side j29-side">
      <DomWin5 title={P.title} frame={<DomFrame7 html={html} css={P.css.join('\n')} cls={on ? '' : 'je6-ro'} onLive={on || null} cur={!on && last ? last.ix : null} press={rows.length} open={A ? A.open7 : null} resetKey={live ? live.reset : 0} blurKey={live ? live.blur : 0} />}
        els={<DomEls page={page0} S={S} ev={A ? A.ev4 : null} hot={A ? A.hot : null} />}
        items={conItems(A ? A.shown : [], pick)} empty={UI.conEmpty} found={null} tab={tab} onTab={setTab}
        labels={{ el: UI.elements, con: UI.colOut, clk: UI.events }} rows={rows} journal={<Dom7Journal rows={rows} empty={UI.clickNo} />} waiting={!!(A && A.wait5)} />
      <DomMem2 mem={A ? A.mem : []} reads={A ? A.reads : null} />
      <Dom7Vals mem={A ? A.mem : []} S={S7} vals={A ? A.vals6 : null} page={P.pg} />
      <Dom5Ls page={page0} ls={A ? A.ls5 : []} />
    </div>
  );
}
// index.html: строки блока со списком или флажком; строка выбранного варианта горит.
function HtmlSrc({ P, A }) {
  const [a, b] = P.view;
  const S7 = (A && A.st7) || null;
  let hl = -1;
  if (S7) Object.keys(S7.sel).forEach((k) => { const o = P.pg.nodes[S7.sel[k]]; if (o && o.ln != null) hl = o.ln; });
  return (
    <div className="j29-src" translate="no">
      <span className="j29-sn">index.html</span>
      {P.lines.slice(a, b).map((t, i) => <div key={i} className={'j29-ln' + (hl === a + i ? ' is-hl' : '')}>{domParts(t)}</div>)}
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
function stopAt(T, at) {
  if (at === 'main') return n0(T);
  if (at === 'end' || !at) return T.n;
  const c = (T.clicks5 || []).find((x) => x.n === at.c);
  return c ? (at.e ? c.st1 : c.st0 + 1) : T.n;
}
const noop = () => {};
const LIVE_ON = { on: noop, reset: 0, blur: 0 };

// ── Таблица действий: «что сделали» (подпись и настоящее состояние) · ожидается · вышло ─────────────────────────────────────────
function rowHead(s, pick) {
  const lab = s.kind === 'pick' ? fillL(UI.pickRow, { s: s.label }) : s.kind === 'tick' ? (s.tog ? UI.tickOn : UI.tickOff) : s.kind === 'enter' ? UI.enterRow : s.kind === 'leave' ? UI.leaveRow : s.kind === 'ch' ? fillL(UI.letterRow, { s: s.label }) : L3('click', 'click', 'click');
  const st = s.state ? (s.state.k === 'chk' ? JE_UI.checkedLine.replace('{v}', String(s.state.v)) : JE_UI.valueLine.replace('{v}', s.state.v)) : '';
  return <><span>{pick(lab)}</span>{st ? <small className="j29-st">{st}</small> : null}</>;
}
function PickTable({ rows, cls, title }) {
  const pick = usePick();
  if (!rows || !rows.length) return null;
  return (
    <div className={'j29-tbl' + (cls ? ' ' + cls : '')}>
      <div className="j29-tcap">{pick(title || UI.pickTable)}</div>
      <RunTable rows={rows.map((r) => Object.assign({}, r, { v: r.head }))} col={UI.didWhat} cls="j13b-runs" />
    </div>
  );
}
const pick5 = (a) => (a.length <= 5 ? a : [a[0], a[1], a[Math.floor(a.length / 2)], a[a.length - 2], a[a.length - 1]]);

// ── S1 и S3 · SHOW: фазы — код и серия; остановки по шагам и реплики steps[n]; курсор выбирает сам ─────────────────────────────
function Show29({ p, id, d, html }) {
  const pick = usePick();
  const lang = useLang();
  const c = C[id];
  const PM = useLessonPages();
  const phases = d.phases;
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const codes = useMemo(() => phases.map((ph) => ph.code(lang)), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const trs = useMemo(() => phases.map((ph, i) => runSer(codes[i], PM[ph.pg], ph.spec)), [PM, codes]); // eslint-disable-line react-hooks/exhaustive-deps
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
        steps.push({ wait: (st && st.clickMark ? 700 : st && st.domSets4 ? 1300 : 760) * f });
      }
      from = Math.max(from, to + 1);
    };
    pl.stops.forEach((sp) => {
      stepTo(stopAt(T, sp.at));
      sp.say.forEach((n, j) => steps.push({ say: [{ text: c.steps[n], pose: (sp.poses && sp.poses[j]) || 'point' }] }));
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
  const A = k === 0 ? null : domView7(T, k, s, code);
  const lines = codeLines(code, A, () => ({ cls: k === 0 ? ' j2-dim' : '' }));
  const fin = solved || demo.done;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={fin ? c.askDone : c.ask} hint={help.now} />
        <Scene cls={'j27-show j27-' + id} left={<>
          <Runs phases={phases} ph={ph} pick={pick} />
          <KzCode key={ph} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {A ? <Hisob code={code} tr={T} A={A} /> : null}
          {html ? <HtmlSrc P={P} A={A} /> : null}
        </>} right={<PageSide7 P={P} A={A} live={fin ? LIVE_ON : null} />} />
      </Sheet>
    </StageB>
  );
}
const S1_D = { phases: [
  { pg: 'menu', code: () => H2_CODE, spec: [{ pick: 'hard' }, { pick: 'easy' }], ms: 0.7,
    stops: [{ at: { c: 1, e: 1 }, say: [0], poses: ['explain'] }, { at: { c: 2, e: 1 }, say: [1], poses: ['smile'] }] },
  { pg: 'menu1', code: () => H2_CODE, spec: [{ pick: 'hard' }, { pick: 'easy' }], ms: 0.7,
    stops: [{ at: { c: 2, e: 1 }, say: [2], poses: ['wonder'] }] }
] };
const S3_D = { phases: [
  { pg: 'sound', code: () => [Q_SOUND, 'function show() {', '  console.log(sound.checked);', '}', LST('sound', 'change', 'show')], spec: [{ tick: true }, { tick: true }], ms: 0.7,
    stops: [{ at: 'main', say: [0], poses: ['explain'] }, { at: { c: 2, e: 1 }, say: [1], poses: ['smile'] }] },
  { pg: 'sound', code: () => [Q_SOUND, 'function show() {', '  console.log(sound.value);', '}', LST('sound', 'change', 'show')], spec: [{ tick: true }, { tick: true }], ms: 0.7,
    stops: [{ at: { c: 2, e: 1 }, say: [2], poses: ['wonder'] }] },
  { pg: 'sound', code: (l) => [Q_SOUND, Q_SND, 'function show() {', '  if (sound.checked) {', '    snd.textContent = "' + O('soundOn', l) + '";', '  } else {', '    snd.textContent = "' + O('soundOff', l) + '";', '  }', '}', LST('sound', 'change', 'show')], spec: [{ tick: true }, { tick: true }], ms: 0.7,
    stops: [{ at: { c: 2, e: 1 }, say: [3], poses: ['smile'] }] }
] };

// ── Мини-картинки вариантов: строки консоли, ряд приветствий или красная строка ────────────────────────────────────────────────
function MiniCon({ o }) {
  const pick = usePick();
  if (o.err) return <span className="j28-mini is-err"><span>Uncaught TypeError</span></span>;
  if (o.cells) return <span className="j28-mini j29-cells">{o.cells.map((x, i) => <span key={i}><b>{pick(x[0])}</b> {pick(x[1])}</span>)}</span>;
  if (!o.lines || !o.lines.length) return <span className="j28-mini"><span className="j29-none">{pick(UI.conEmpty)}</span></span>;
  return <span className="j28-mini">{o.lines.map((t, i) => <span key={i}>{t}</span>)}</span>;
}

// ── H2 · HOOK «Что выбрал игрок?»: угадай, что напишет консоль; потом запуск, курсор выбирает «Qiyin», say[1] (неверная догадка Коди) ───
function H2({ p }) {
  const c = C.h2;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.menu;
  const [rec, put] = useRec('h2');
  const solved = !!(rec && rec.done);
  const [ch, setCh] = useState(solved ? rec.i : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'wonder' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tr = useMemo(() => runSer(H2_CODE, P, [{ pick: 'hard' }]), [P]);
  const A = useDomAnim7(ch != null ? tr : null, 0, 600, 240, H2_CODE);
  const opts = [{ lines: [O('hard', lang)] }, { lines: ['hard'] }, { lines: [] }, { err: true }];
  const RIGHT = 1;
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const tap = (i) => {
    if (!canTap || ch != null) return;
    sfx(i === RIGHT ? 'ok' : 'pop', true); setCh(i);
    log({ screenId: 'h2', type: 'hook-guess', correct: i === RIGHT, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i });
    sayNow(i === RIGHT ? c.right : c.wrong, i === RIGHT ? 'smile' : 'wonder');
    tm.current = setTimeout(() => { put({ done: true, i }); sayNow(c.say[1], 'wonder'); }, domMs2(tr, 600, 240) + 700);
  };
  const on = ch != null;
  const AA = on ? A : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} />
        <Scene cls={'j29-h2' + (on ? ' is-on' : ' is-norun')} left={<>
          <KzCode lines={codeLines(H2_CODE, AA)} cls="kz-code-sm j1-js j1-num" />
          {on ? <Hisob code={H2_CODE} tr={tr} A={A} /> : null}
          <div className={'j1-opts j7-opts j14b-opts j28-opts' + (on ? ' is-answered' : '')}>
            {opts.map((o, i) => (
              <button key={i} type="button" data-v={'o' + i} disabled={!canTap || on} onClick={() => tap(i)}
                className={'j1-opt j7-opt kz-a-drop' + (on && i === RIGHT ? ' is-ok' : '') + (ch === i && i !== RIGHT ? ' is-bad' : '')} translate="no">
                <MiniCon o={o} />
              </button>
            ))}
          </div>
        </>} right={<PageSide7 P={P} A={AA} live={solved ? LIVE_ON : null} />} />
      </Sheet>
    </StageB>
  );
}

// ── S2 · PREDICT «Что будет после выбора?»: три раунда — варианты мини-консоли и мини-страницы; R2 — разгадка; близнецы ──────────────
const S2_MS = 520, S2_SCAN = 200;
function s2Rounds(l) {
  const pre = O('pickedPre', l), ch = O('choicePre', l), ali = O('ali', l), start = O('helloStart', l), hp = O('helloPre', l);
  const hello = (e) => hp + e + '!';
  const sh = (a, b, c2, d) => ({ cells: [[ali.slice(0, 1), a], [ali.slice(0, 2), b], [ali, c2], [d[0], d[1]]] });
  const enter = L3('Enter', 'Enter', 'Enter');
  const e1 = O('hard', l), e2 = O('easy', l);
  const cnt = (f) => [Q_LEVEL, 'let n = 0;', 'function count() {', '  n++;', '  console.log("' + ch + '" + n);', '}', LST('level', 'change', 'count')];
  const showL = [Q_LEVEL, 'function show() {', '  console.log("' + pre + '" + level.value);', '}', LST('level', 'change', 'show')];
  const grt = [Q_NAME, Q_HELLO].concat(greetFn(l), [LST('nameInp', 'change', 'greet')]);
  return [
    { page: 'menu', code: showL, spec: [{ pick: 'hard' }, { pick: 'easy' }], a: 0,
      opts: [{ lines: [pre + 'hard', pre + 'easy'] }, { lines: [pre + e1, pre + e2], k: 'text' }, { lines: [pre + '2', pre + '0'], k: 'index' }, { err: true, k: 'err' }],
      twin: { page: 'menuN', code: showL, spec: [{ pick: 'hard' }, { pick: 'easy' }], a: 1, opts: [{ lines: [pre + 'hard', pre + 'easy'] }, { lines: [pre + e1, pre + e2] }, { lines: [pre + '2', pre + '0'] }, { err: true }] } },
    { page: 'menu', code: grt, spec: [{ type: ali }, { enter: true }], a: 2,
      opts: [Object.assign(sh(hello(ali.slice(0, 1)), hello(ali.slice(0, 2)), hello(ali), [enter, hello(ali)]), { k: 'likeInput' }), Object.assign(sh(start, start, start, [enter, start]), { k: 'never' }), sh(start, start, start, [enter, hello(ali)]), { err: true, k: 'err2' }],
      twin: { page: 'menu', code: grt, spec: [{ type: ali }, { leave: 'h1' }], a: 2, opts: [sh(hello(ali.slice(0, 1)), hello(ali.slice(0, 2)), hello(ali), [L3('↗', '↗', '↗'), hello(ali)]), sh(start, start, start, [L3('↗', '↗', '↗'), start]), sh(start, start, start, [L3('↗', '↗', '↗'), hello(ali)]), { err: true }] } },
    { page: 'menu', code: cnt(), spec: [{ pick: 'hard' }, { pick: 'hard' }, { pick: 'normal' }], a: 3,
      opts: [{ lines: [ch + '1'], k: 'once' }, { lines: [ch + '1', ch + '2', ch + '3'], k: 'each' }, { err: true, k: 'err3' }, { lines: [ch + '1', ch + '2'] }],
      twin: { page: 'menu', code: cnt(), spec: [{ pick: 'easy' }, { pick: 'hard' }], a: 0, opts: [{ lines: [ch + '1'] }, { lines: [ch + '1', ch + '2'] }, { lines: [] }, { err: true }] } }
  ];
}
function S2({ p }) {
  const c = C.s2;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => s2Rounds(lang).map((R, i) => Object.assign({}, R, { why: c.rounds[i].why, no: c.rounds[i].no, ri: i, twin: Object.assign({}, R.twin, { why: c.rounds[i].twin.why, ri: i }) })), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const tw = useTwinQueue(base);
  const RS = tw.q;
  const [r, setR] = useState(solved ? base.length - 1 : 0);
  const R = RS[r];
  const code = R.code;
  const P = PM[R.page];
  const [ans, setAns] = useState(solved ? R.a : null);
  const [msg, setMsg] = useState(null);
  const misses = useRef(0), taps = useRef(0), twins = useRef(0), twinMiss = useRef(0), missR = useRef({}), riddleAns = useRef(null);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tr = useMemo(() => runSer(code, P, R.spec), [P, code.join('|'), JSON.stringify(R.spec)]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim7(ans != null ? tr : null, r, S2_MS, S2_SCAN, code);
  const [waitNext, setWaitNext] = useState(false);
  const tm = useRef(null), tmSay = useRef(null);
  useEffect(() => () => { clearTimeout(tm.current); clearTimeout(tmSay.current); }, []);
  useEffect(() => {
    if (!waitNext || !spoken || (ans != null && A.fresh)) return;
    setWaitNext(false);
    tm.current = setTimeout(() => { setR((x) => x + 1); setAns(null); }, reduceMotion() ? 200 : 900);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const RT = c.rounds[R.ri];
  const hints = [RT.hints[0], RT.hints[1], c.hint3];
  const tap = (i) => {
    if (!canTap || solved || ans != null || waitNext) return;
    const ok = i === R.a;
    taps.current += 1;
    setAns(i);
    const riddle = R.ri === 1 && !R.isTwin;
    if (riddle) riddleAns.current = ok ? 'right' : R.opts[i].k;
    let m;
    if (ok) { sfx('ok', true); setMsg(null); m = R.why || null; } else {
      misses.current += 1; sfx('soft', true);
      missR.current[r] = true; if (R.isTwin) twinMiss.current += 1;
      if (misses.current >= 2) lad.bump();
      const key = R.opts[i].k;
      m = R.isTwin ? joinL(c.twinNo, R.why) : (R.why ? joinL(R.no[key], R.why) : R.no[key]);
      if (!R.isTwin && tw.add(r)) twins.current += 1;
    }
    const lastR = (ok || R.isTwin) && r === RS.length - 1;
    const praise = RT.right;
    const speech = ok ? (m ? joinL(praise, m) : praise) : m;
    const twinAfter = !ok && !R.isTwin && !lastR;
    clearTimeout(tmSay.current);
    tmSay.current = setTimeout(() => {
      if (!ok) setMsg(zwN(m, misses.current));
      if (lastR) {
        put({ done: true });
        const soloN = RS.filter((x, kk) => !x.isTwin && !missR.current[kk]).length;
        const h = { selfSolved: hm.current < 3 && misses.current === 0, helped: hm.current > 0 || misses.current > 0 };
        log({ screenId: 's2', type: 'predict-change', correct: twinMiss.current === 0 && hm.current < 3, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: soloN, riddleAnswer: riddleAns.current });
        sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
        return;
      }
      sayNow(speech, ok ? 'smile' : 'think');
      if (riddle) say(c.riddle, 'wonder');
      if (twinAfter) say(jssUi('twinNext'), 'explain');
      setWaitNext(true);
    }, domMs2(tr, S2_MS, S2_SCAN));
  };
  const done = ans != null && !A.fresh;
  const AA = ans != null ? A : null;
  const cells = R.opts.some((o) => o.cells);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j28-s3 j29-s2 j27-s3' + (cells ? ' j29-cellrow' : '') + (ans != null ? ' is-ans' : ' is-norun')} left={<>
          <Dots RS={RS} r={r} done={ans != null} />
          <KzCode key={r} lines={codeLines(code, AA)} cls="kz-code-sm j1-js j1-num" />
          {AA ? <Hisob code={code} tr={tr} A={A} /> : null}
          {R.page === 'menuN' || r === 0 ? <HtmlSrc P={P} A={AA} /> : null}
          <div className={'j1-opts j7-opts j14b-opts j28-opts' + (ans != null ? ' is-answered' : '')}>
            {R.opts.map((o, i) => (
              <button key={r + ':' + i} type="button" data-v={'o' + i} disabled={!canTap || ans != null || solved} onClick={() => tap(i)}
                className={'j1-opt j7-opt kz-a-drop' + (done && i === R.a ? ' is-ok' : '') + (done && ans === i && i !== R.a ? ' is-bad' : '') + (!done && ans === i ? ' is-chosen' : '')} translate="no">
                <MiniCon o={o} />
              </button>
            ))}
          </div>
        </>} right={<PageSide7 P={P} A={AA} live={solved ? LIVE_ON : null} />} />
      </Sheet>
    </StageB>
  );
}
