// =============================================================================
// УРОК 30 «Формы: submit» — экраны (решение docs/resheniya-js/urok-30: 03 > 02 раздел 5 > 4 > 3 > 01).
// Слой анкеты — ../jsengine/dom8.part.jsx: dom8Series (шаги tap / press / enter поверх pick, type), domTrace8, Dom8Journal («Hodisalar» с submit и разделителем «↻»),
// перезагрузка страницы при отправке без preventDefault. Экраны S5–S8 и E1 — в j17.data2.jsx.
// Раскладка: слева script.js, «Hisob», index.html (блок анкеты), таблицы, справа окно Chrome (страница, DevTools Elements | Konsol | Hodisalar), «Память».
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

// ── Страницы «Kodi Run»: Turnir (reg), reg с value="Kodi" в разметке (regK), чат (chat), карточки S8 (card0, card1, card1h, card2) ─────────────
const selLines = (lab, id, opts) => ['<label>' + lab, '<select id="' + id + '">'].concat(opts.map((o) => '<option value="' + o[0] + '">' + o[1] + '</option>'), ['</select>', '</label>']);
const h1L = (l) => '<h1>' + O('tourTitle', l) + '</h1>';
const nameIn = (l, val) => '<input id="name" placeholder="' + O('namePh', l) + '"' + (val ? ' value="' + val + '"' : '') + '>';
const regP = (l, val) => [h1L(l), '<form id="reg">', nameIn(l, val)].concat(selLines(O('levelLabel', l), 'level', [['easy', O('easy', l)], ['hard', O('hard', l)]]), ['<button id="send">' + O('send', l) + '</button>', '</form>', '<p id="msg">' + O('regStart', l) + '</p>']);
const foodOpts = (l, a) => a.map((k) => [k[0], O(k[1], l)]);
const KINDS = {
  reg: (l) => regP(l),
  regK: (l) => regP(l, 'Kodi'),
  chat: (l) => ['<h1>' + O('chatTitle', l) + '</h1>', '<form id="chat">', '<input id="text" placeholder="' + O('msgPh', l) + '">', '<button id="send">' + O('send', l) + '</button>', '</form>', '<p id="last">' + O('lastPre', l) + '—</p>'],
  card1: (l) => ['<h1>' + O('orderTitle', l) + '</h1>', '<form id="order">', nameIn(l)].concat(selLines(O('foodLabel', l), 'food', foodOpts(l, [['osh', 'osh'], ['pizza', 'pizza'], ['somsa', 'somsa']])), ['<button id="send">' + O('orderBtn', l) + '</button>', '</form>', '<p id="msg">' + O('noOrder', l) + '</p>']),
  card1h: (l) => ['<h1>' + O('orderTitle', l) + '</h1>', '<form id="order">', nameIn(l)].concat(selLines(O('foodLabel', l), 'food', foodOpts(l, [['somsa', 'somsa'], ['osh', 'palov'], ['pizza', 'pizza']])), ['<button id="send">' + O('orderBtn', l) + '</button>', '</form>', '<p id="msg">' + O('noOrder', l) + '</p>']),
  card2: (l) => ['<h1>' + O('reviewTitle', l) + '</h1>', '<form id="review">', '<input id="text" placeholder="' + O('reviewPh', l) + '">', '<button id="send">' + O('send', l) + '</button>', '</form>', '<p id="msg">' + O('lastReviewPre', l) + '—</p>']
};
KINDS.card0 = KINDS.reg;
const CSS_PAGE = ['button { padding: 8px 14px; border-radius: 8px; background-color: lightgray; }', '.hidden { display: none; }'];
function mkPage(kind, l) {
  const lines = KINDS[kind](l);
  const pg = domPage(lines, { title: O('tourTitle', l) });
  const byId = (id) => { const n = pg.nodes.find((x) => x.attr && x.attr('id') === id); return n ? n.ix : null; };
  const form = pg.nodes.find((n) => n.tag === 'form');
  const selN = pg.nodes.find((n) => n.tag === 'select');
  const fld = byId('name') != null ? byId('name') : byId('text');
  const msg = byId('msg') != null ? byId('msg') : byId('last');
  return { pg, lines, title: O('tourTitle', l), css: CSS_PAGE, kind, view: form ? [form.ln, form.end + 1] : [0, 0], ix: { fld, btn: byId('send'), sel: selN ? selN.ix : null }, byId, msg, form: form ? form.ix : null };
}
function useLessonPages() {
  const lang = useLang();
  return useMemo(() => { const o = {}; Object.keys(KINDS).forEach((k) => { o[k] = mkPage(k, lang); }); return o; }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps
}
// Прогон: spec — [{ tap: true }, { type: 'Ali' }, { pick: 'hard' }, { press: true }, { enter: true }, { erase: 1 }].
function runSer(code, P, spec) {
  return domTrace8(code, P.pg, 'script.js', { clicks: dom8Series(P.ix, spec || []) });
}
const n0 = (tr) => { const c = tr.clicks5 && tr.clicks5[0]; return c && c.n === 0 ? c.st0 : tr.n; };

// ── Код ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Q_FORM = 'let form = document.querySelector("#reg");';
const Q_NAME = 'let nameInp = document.querySelector("#name");';
const Q_MSG = 'let msg = document.querySelector("#msg");';
const Q_LEVEL = 'let level = document.querySelector("#level");';
const thanksL = (l, e) => '  msg.textContent = "' + O('thanksPre', l) + '" + ' + e + ' + "!";';
const SEND_OK = (l) => [Q_FORM, Q_NAME, Q_MSG, 'function send(event) {', '  event.preventDefault();', thanksL(l, 'nameInp.value'), '}', 'form.addEventListener("submit", send);'];
const SERA = (l) => [{ tap: true }, { type: O('ali', l) }, { press: true }];
const SERB = (add) => (add ? [{ tap: true }, { type: add }, { enter: true }] : [{ tap: true }, { enter: true }]);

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
// «Расчёт»: чтение value (как Урок 28) и отмена — event.preventDefault() → «обычное действие отменено».
const Hisob = ({ code, tr, A }) => {
  const pick = usePick();
  const st = A && A.k && tr ? tr.steps[A.k - 1] : null;
  let s = [];
  if (st && !st.clickMark && st.line > 0 && !A.errLine && !A.scanning) {
    const ln = String(code[st.line - 1] || '');
    if (/\bevent\.preventDefault\(\)/.test(ln)) s = ['event.preventDefault()', pick(JE_UI.prevented)];
    else if (/\bform\.value\b/.test(ln) && !/\.value\s*=[^=]/.test(ln)) s = ['form.value', 'undefined'];
    else s = domCalc5(code, tr, A.k, pick);
  }
  return s.length ? <JsCalc steps={s} cls="j9-calc" noTruthy /> : null;
};
const conItems = (list, pick) => (list || []).map((x) => (x.type === 'more' ? { type: 'more', text: pick(jeFill(JE_UI.more, { n: x.n })), line: x.line } : x.inf && x.why === 'loop' ? { type: 'stop', text: pick(JE_UI.loopStop), line: x.line } : x));
// Окно Chrome: страница с настоящей анкетой (live — ученик печатает и отправляет сам), DevTools Elements | Konsol | Hodisalar, «Память» и слушатели.
function PageSide8({ P, A, live, rows0 }) {
  const pick = usePick();
  const rows = rows0 || (A && A.rows7) || [];
  const A2 = A ? Object.assign({}, A, { rows5: rows }) : (rows0 ? { k: rows0.length, shown: [], rows5: rows0 } : null);
  const [tab, setTab] = useDevTab5(A2);
  const S = (A && A.w4) || {};
  const S7 = (A && A.st7) || { sel: {}, chk: {} };
  const page0 = A && A.tx ? domPageTx(P.pg, A.tx) : P.pg;
  const page = dom7Page(A && A.vals6 ? dom6Page(page0, A.vals6) : page0, S7);
  const chg = A ? (A.ev4 || []).map((e) => e.ix).concat(A.chg ? [A.chg.ix] : []) : null;
  const V = { found: [], fidx: null, hot: A ? A.hot : null, chg, tlab: pick(UI.target), ids: true };
  const html = dom4PageHtml(page, S, V);
  const last = rows.length ? rows[rows.length - 1] : null;
  const on = live && live.on;
  return (
    <div className="j13-side j14b-side j27-side j28-side j29-side j30-side">
      <DomWin5 title={P.title} frame={<DomFrame7 html={html} css={P.css.join('\n')} cls={on ? '' : 'je6-ro'} onLive={on || null} cur={!on && last && last.ix != null ? last.ix : null} press={rows.length} open={null} flash={!!(A && A.rl8) || !!(live && live.flash)} resetKey={live ? live.reset : 0} blurKey={live ? live.blur : 0} />}
        els={<DomEls page={page0} S={S} ev={A ? A.ev4 : null} hot={A ? A.hot : null} />}
        items={conItems(A ? A.shown : [], pick)} empty={UI.conEmpty} found={null} tab={tab} onTab={setTab}
        labels={{ el: UI.elements, con: UI.colOut, clk: UI.events }} rows={rows} journal={<Dom8Journal rows={rows} empty={UI.clickNo} />} waiting={!!(A && A.wait5)} />
      <DomMem2 mem={A ? A.mem : []} reads={A ? A.reads : null} />
      <Dom7Vals mem={A ? A.mem : []} S={S7} vals={A ? A.vals6 : null} page={P.pg} />
      <Dom5Ls page={page0} ls={A ? A.ls5 : []} />
    </div>
  );
}
// index.html: строки блока анкеты.
function HtmlSrc({ P, A }) {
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
// Шаг остановки: 'main' — после основного кода; { kind, nth, e } — в записи нажатия, e — в конце; { kind, nth, line } — на строке в кадре функции.
function stopAt(T, at) {
  if (at === 'main') return n0(T);
  if (at === 'end' || !at) return T.n;
  const rs = (T.clicks5 || []).filter((x) => x.n && (!at.kind || x.kind7 === at.kind));
  const c = rs[(at.nth || 1) - 1];
  if (!c) return T.n;
  if (at.line) { const j = T.steps.findIndex((s, x) => x > c.st0 && x < c.st1 && s.line === at.line); return j >= 0 ? j + 1 : c.st1; }
  return at.e ? c.st1 : c.st0 + 1;
}
const noop = () => {};
const LIVE_ON = { on: noop, reset: 0, blur: 0 };

// ── Таблица отправки: строка на действие — «что сделали» (подпись и value поля) · ожидается · вышло (текст #msg, «↻», красное) ──────
const textLine = (l, k, s) => fillL(UI[k], { s });
function actRows(tr, P, pick, o) {
  const ixs = [P.msg];
  const cs = (tr.clicks5 || []).filter((c) => c.n);
  const sn = dom7Snaps(tr, ixs);
  const rows = [];
  sn.forEach((s, i) => {
    const c = cs[i];
    const fv = dom6Vals(tr, c.st1);
    const fval = P.ix.fld != null && Object.prototype.hasOwnProperty.call(fv, P.ix.fld) ? fv[P.ix.fld] : '';
    const nx = sn[i + 1];
    if (s.kind === 'ch' && nx && nx.kind === 'ch') return;
    const cell = s.reload ? '↻' : s.err ? pick(UI.err) : s.texts[P.msg];
    rows.push({ s, c, fval, cell, sig: JSON.stringify([!!s.reload, s.err ? 'E' : s.texts[P.msg], o && o.fld ? fval : null]), calls: s.fns && s.fns.length ? s.fns.length : 0 });
  });
  return rows;
}
function headOf(r, pick, lang) {
  const s = r.s;
  const lab = s.kind === 'tap' ? UI.tapRow : s.kind === 'ch' || s.kind === 'er' ? fillL(UI.typedRow, { s: s.typed != null ? s.typed : s.label }) : s.kind === 'pick' ? fillL(UI.pickRow, { s: s.label }) : s.kind === 'press' ? fillL(UI.sendRow, { s: s.label }) : s.kind === 'enter' ? UI.enterRow : L3('click', 'click', 'click');
  const st = s.kind === 'pick' ? JE_UI.valueLine.replace('{v}', s.state ? s.state.v : '') : JE_UI.valueLine.replace('{v}', r.fval);
  return <><span>{pick(lab)}</span>{s.kind === 'ch' || s.kind === 'er' || s.kind === 'tap' || s.kind === 'press' || s.kind === 'enter' ? <small className="j29-st">{st}</small> : null}</>;
}
// Таблица для ученика и образца: tr — ученик, ref — образец (или null: тогда «ожидается» пусто). Возвращает { rows, same }.
function subTable(tr, ref, P, pick, o) {
  const a = actRows(tr, P, pick, o);
  const b = ref ? actRows(ref, P, pick, o) : [];
  const rows = a.map((r, i) => ({ v: headOf(r, pick), want: b[i] ? b[i].cell : '', got: r.cell, ok: !ref || (!!b[i] && b[i].sig === r.sig) }));
  const same = !ref || (a.length === b.length && a.every((r, i) => b[i].sig === r.sig));
  return { rows, same, a, b };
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
// Вызывалась ли функция слушателя хоть раз (по журналу): есть событие с непустым fns. Перезагрузка в серии — есть строка с reload.
const calledOf = (tr) => (tr.clicks5 || []).some((c) => (c.evs || []).some((e) => e.fns && e.fns.length));
const reloadOf = (tr) => (tr.clicks5 || []).some((c) => c.reload8);

// ── S1 · HOOK «Анкета всё стирает»: ученик сам отправляет анкету → страница открывается заново → код Коди → запуск → отправка → мелькнуло и пропало ─
const S1_KODI = (l) => ['let btn = document.querySelector("#send");', Q_NAME, Q_MSG, 'function thanks() {', thanksL(l, 'nameInp.value'), '}', 'btn.addEventListener("click", thanks);'];
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.reg;
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const code = useMemo(() => S1_KODI(lang), [lang]);
  const [stage, setStage] = useState(solved ? 3 : 0);   // 0 — отправляет без кода, 1 — код и запуск, 2 — отправляет с кодом, 3 — готово
  const [play, setPlay] = useState(null);                // { tr, key, kind } — идущий прогон
  const [last, setLast] = useState(() => (solved ? runSer(S1_KODI(lang), P, SERA(lang)) : null));
  const [runN, setRunN] = useState(0);
  const [blurK, setBlurK] = useState(0);
  const sends = useRef(0), typed = useRef(''), viaEnter = useRef(false), tm = useRef(null);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.riddle : c.say[0], pose: solved ? 'wonder' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || stage === 3, spoken);
  const An = useDomAnim8(play ? play.tr : null, 'p' + runN, 520, 180, play ? play.code : code);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => {
    if (!play || An.fresh) return;
    const kind = play.kind;
    setLast(play.tr); setPlay(null);
    if (kind === 0) { setStage(1); sayNow(c.say[1], 'explain'); say(c.say[2], 'smile'); } else if (kind === 1) { setStage(2); } else {
      put({ done: true }); setBlurK((x) => x + 1); setStage(3);
      log({ screenId: 's1', type: 'hook-send', correct: true, firstTry: true, attempts: sends.current, hints: 0, depth: 0, sends: sends.current });
      sayNow(c.riddle, 'wonder');
    }
  }, [play, An.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const startPlay = (kind, tr, cd) => { setRunN((x) => x + 1); setBlurK((x) => x + 1); setPlay({ tr, kind, code: cd }); };
  const onLive = (e) => {
    if (e.k === 'ch') typed.current += e.ch; else if (e.k === 'er') typed.current = typed.current.slice(0, -1);
    else if (e.k === 'enter') viaEnter.current = true;
    else if (e.k === 'send') {
      if (!canTap || play || (stage !== 0 && stage !== 2)) return;
      sends.current += 1;
      const spec = viaEnter.current ? [{ tap: true }, { type: typed.current }, { enter: true }] : [{ tap: true }, { type: typed.current }, { press: true }];
      viaEnter.current = false; typed.current = '';
      if (stage === 0) startPlay(0, runSer([], P, spec), []); else startPlay(2, runSer(code, P, spec), code);
    }
  };
  const run = () => {
    if (!canTap || stage !== 1 || play) return;
    typed.current = '';
    startPlay(1, runSer(code, P, []), code);
  };
  const A = play ? An : last ? domView8(last, last.n, -1, stage >= 1 ? code : []) : null;
  const showCode = stage >= 1;
  const ask = stage === 0 ? c.ask[0] : stage === 1 ? c.ask[1] : stage === 2 ? c.ask[2] : c.askDone;
  const liveOn = !play && (stage === 0 || stage === 2);
  const cd = play ? play.code : code;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} />
        <Scene cls={'j27-hook j30-s1' + (stage === 0 ? ' j27-solo' : '')} left={!showCode ? null : <>
          <KzCode lines={codeLines(code, play && play.kind > 0 ? An : stage >= 2 ? A : null, () => ({ cls: stage <= 1 && !play ? ' j2-dim' : '' }))} cls="kz-code-sm j1-js j1-num" />
          {(play && play.kind > 0) || stage >= 2 ? <Hisob code={cd} tr={play ? play.tr : last} A={A} /> : null}
        </>} right={<PageSide8 P={P} A={A} live={{ on: liveOn ? onLive : null, reset: runN, blur: blurK }} />} />
        {stage === 1 && !play ? <RunBar onRun={run} ready canTap={canTap} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S2, S4 · SHOW: фазы — код и серия; остановки по шагам и реплики steps[n]; курсор печатает, выбирает, нажимает; помощь 1-2-3 ─────────
function Show30({ p, id, d }) {
  const pick = usePick();
  const lang = useLang();
  const c = C[id];
  const PM = useLessonPages();
  const phases = d.phases;
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const codes = useMemo(() => phases.map((ph) => ph.code(lang)), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const trs = useMemo(() => phases.map((ph, i) => runSer(codes[i], PM[ph.pg], ph.spec(lang))), [PM, codes]); // eslint-disable-line react-hooks/exhaustive-deps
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
        steps.push({ wait: (st && st.reload8 ? 1300 : st && st.clickMark ? 650 : st && st.domSets4 ? 1100 : st && st.act ? 280 : 650) * f });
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
  const A = k === 0 ? null : domView8(T, k, s, code);
  const lines = codeLines(code, A, () => ({ cls: k === 0 ? ' j2-dim' : '' }));
  const fin = solved || demo.done;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={fin ? c.askDone : c.ask} hint={help.now} />
        <Scene cls={'j27-show j27-' + id + ' j30-' + id} left={<>
          {phases.length > 1 ? <Runs phases={phases} ph={ph} pick={pick} /> : null}
          <KzCode key={ph} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {A ? <Hisob code={code} tr={T} A={A} /> : null}
          <HtmlSrc P={P} A={A} />
        </>} right={<PageSide8 P={P} A={A} live={fin ? LIVE_ON : null} />} />
      </Sheet>
    </StageB>
  );
}
const S2_D = { phases: [
  { pg: 'reg', code: SEND_OK, spec: (l) => [{ tap: true }, { type: O('kodi', l) }, { press: true }, { tap: true }, { type: O('kodiAdd', l) }, { enter: true }], ms: 0.55,
    stops: [{ at: 'main', say: [0], poses: ['explain'] }, { at: { kind: 'press', line: 5 }, say: [1], poses: ['point'] }, { at: { kind: 'press', e: 1 }, say: [2], poses: ['smile'] }, { at: { kind: 'enter', e: 1 }, say: [3], poses: ['point'] }] }
] };
const logLine = (e) => '  console.log(' + e + ');';
const S4_BASE = [Q_FORM, Q_NAME, Q_LEVEL];
const S4_D = { phases: [
  { pg: 'reg', code: () => S4_BASE.concat(['function send(event) {', '  event.preventDefault();', logLine('nameInp.value'), logLine('level.value'), '}', 'form.addEventListener("submit", send);']),
    spec: (l) => [{ tap: true }, { type: O('ali', l) }, { pick: 'hard' }, { press: true }, { tap: true }, { type: O('aliAdd', l) }, { enter: true }], ms: 0.55,
    stops: [{ at: { kind: 'press', e: 1 }, say: [0], poses: ['explain'] }, { at: { kind: 'enter', e: 1 }, say: [1], poses: ['smile'] }] },
  { pg: 'reg', code: () => S4_BASE.concat(['function send(event) {', '  event.preventDefault();', logLine('form.value'), logLine('level.value'), '}', 'form.addEventListener("submit", send);']),
    spec: (l) => [{ tap: true }, { type: O('ali', l) }, { pick: 'hard' }, { press: true }], ms: 0.55,
    stops: [{ at: { kind: 'press', e: 1 }, say: [2], poses: ['wonder'] }] },
  { pg: 'reg', code: (l) => [Q_FORM, Q_NAME, Q_MSG, 'function send(event) {', '  event.preventDefault();', thanksL(l, 'nameInp.value'), '  nameInp.value = "";', '}', 'form.addEventListener("submit", send);'],
    spec: (l) => SERA(l), ms: 0.55,
    stops: [{ at: { kind: 'press', e: 1 }, say: [3], poses: ['smile'] }] }
] };

// ── Мини-полосы S3: «сразу» → «через миг»: текст #msg и поле; красное — OUT.redErr ──────────────────────────────────────────────
function MiniStrip({ o }) {
  const pick = usePick();
  if (o.err) return <span className="j30-strip is-err"><span>Uncaught TypeError</span></span>;
  const fr = (t) => <span className="j30-fr"><span className="j30-m">{t[0]}</span>{t[1] != null ? <small>{t[1] === '' ? pick(UI.emptyField) : t[1]}</small> : null}</span>;
  return (
    <span className="j30-strip" translate="no">
      <span className="j30-col"><b>{pick(UI.now)}</b>{fr(o.a)}</span>
      <i aria-hidden="true">→</i>
      <span className="j30-col"><b>{pick(UI.later)}</b>{fr(o.b)}</span>
    </span>
  );
}
// ── S3 · PREDICT «Что будет после отправки?»: три раунда, варианты — мини-полосы из двух кадров; R1 — разгадка; близнецы ────────────────
const S3_MS = 520, S3_SCAN = 200;
function s3Rounds(l) {
  const ali = O('ali', l), thanks = (e) => O('thanksPre', l) + e + '!', start = O('regStart', l);
  const st = (m, f) => [m, f];
  const ev = { a: st(thanks(ali), ali), b: st(start, '') };
  const thanksFn = [Q_FORM, Q_NAME, Q_MSG, 'function thanks() {', thanksL(l, 'nameInp.value'), '}'];
  const thanksB = thanksFn.concat(['form.addEventListener("submit", thanks);']);
  const R2code = ['let btn = document.querySelector("#send");', Q_NAME, Q_MSG, 'function send(event) {', '  event.preventDefault();', thanksL(l, 'nameInp.value'), '}', 'btn.addEventListener("submit", send);'];
  const R3code = [Q_FORM, Q_NAME, Q_MSG, 'let player = nameInp.value;', 'function send(event) {', '  event.preventDefault();', thanksL(l, 'player'), '}', 'form.addEventListener("submit", send);'];
  const err = { err: true };
  return [
    { page: 'reg', code: thanksB, spec: SERA(l), a: 1,
      opts: [{ a: st(thanks(ali), ali), b: st(thanks(ali), ali), k: 'kodi' }, ev, { a: st(start, ali), b: st(start, ali), k: 'silent' }, Object.assign({ k: 'err' }, err)],
      twin: { page: 'reg', code: thanksB, spec: [{ tap: true }, { type: ali }, { enter: true }], a: 3, opts: [{ a: st(start, ali), b: st(start, ali) }, { a: st(thanks(ali), ali), b: st(thanks(ali), ali) }, err, ev] } },
    { page: 'reg', code: R2code, spec: SERA(l), a: 2,
      opts: [{ a: st(thanks(ali), ali), b: st(thanks(ali), ali), k: 'works' }, Object.assign({ k: 'flash' }, ev), { a: st(start, ali), b: st(start, ''), k: 'x' }, Object.assign({ k: 'err2' }, err)],
      twin: { page: 'reg', code: thanksFn.concat(['form.addEventListener("Submit", thanks);']), spec: SERA(l), a: 0, opts: [{ a: st(start, ali), b: st(start, '') }, { a: st(thanks(ali), ali), b: st(thanks(ali), ali) }, ev, err] } },
    { page: 'reg', code: R3code, spec: SERA(l), a: 1,
      opts: [{ a: st(thanks(ali), ali), b: st(thanks(ali), ali), k: 'once' }, { a: st(thanks(''), ali), b: st(thanks(''), ali), k: 'x' }, Object.assign({ k: 'reset3' }, ev), Object.assign({ k: 'err3' }, err)],
      twin: { page: 'regK', code: R3code, spec: [{ tap: true }, { type: ali }, { press: true }], a: 2, opts: [{ a: st(thanks('Kodi' + ali), 'Kodi' + ali), b: st(thanks('Kodi' + ali), 'Kodi' + ali) }, { a: st(thanks(''), 'Kodi' + ali), b: st(thanks(''), 'Kodi' + ali) }, { a: st(thanks('Kodi'), 'Kodi' + ali), b: st(thanks('Kodi'), 'Kodi' + ali) }, err] } }
  ];
}
function S3({ p }) {
  const c = C.s3;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => s3Rounds(lang).map((R, i) => Object.assign({}, R, { why: c.rounds[i].why, no: c.rounds[i].no, ri: i, twin: Object.assign({}, R.twin, { why: c.rounds[i].twin.why, ri: i }) })), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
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
  const A = useDomAnim8(ans != null ? tr : null, r, S3_MS, S3_SCAN, code);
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
    const riddle = R.ri === 0 && !R.isTwin;
    if (riddle) riddleAns.current = ok ? 'right' : R.opts[i].k;
    let m;
    if (ok) { sfx('ok', true); setMsg(null); m = R.why || null; } else {
      misses.current += 1; sfx('soft', true);
      missR.current[r] = true; if (R.isTwin) twinMiss.current += 1;
      if (misses.current >= 2) lad.bump();
      const key = R.opts[i].k;
      const no = R.no && R.no[key];
      m = R.isTwin ? joinL(c.twinNo, R.why) : (R.why ? joinL(no || c.twinNo, R.why) : (no || c.twinNo));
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
        log({ screenId: 's3', type: 'predict-submit', correct: twinMiss.current === 0 && hm.current < 3, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: soloN, riddleAnswer: riddleAns.current });
        sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
        return;
      }
      sayNow(speech, ok ? 'smile' : 'think');
      if (riddle) say(c.riddle, 'wonder');
      if (twinAfter) say(jssUi('twinNext'), 'explain');
      setWaitNext(true);
    }, domMs2(tr, S3_MS, S3_SCAN));
  };
  const done = ans != null && !A.fresh;
  const AA = ans != null ? A : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j28-s3 j29-s2 j29-cellrow j27-s3 j30-s3' + (ans != null ? ' is-ans' : ' is-norun')} left={<>
          <Dots RS={RS} r={r} done={ans != null} />
          <KzCode key={r} lines={codeLines(code, AA)} cls="kz-code-sm j1-js j1-num" />
          {AA ? <Hisob code={code} tr={tr} A={A} /> : null}
          <div className={'j1-opts j7-opts j14b-opts j28-opts' + (ans != null ? ' is-answered' : '')}>
            {R.opts.map((o, i) => (
              <button key={r + ':' + i} type="button" data-v={'o' + i} disabled={!canTap || ans != null || solved}
                onClick={() => tap(i)}
                className={'j1-opt j7-opt kz-a-drop' + (done && i === R.a ? ' is-ok' : '') + (done && ans === i && i !== R.a ? ' is-bad' : '') + (!done && ans === i ? ' is-chosen' : '')} translate="no">
                <MiniStrip o={o} />
              </button>
            ))}
          </div>
        </>} right={<PageSide8 P={P} A={AA} live={solved ? LIVE_ON : null} />} />
      </Sheet>
    </StageB>
  );
}
