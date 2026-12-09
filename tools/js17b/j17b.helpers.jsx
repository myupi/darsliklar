// =============================================================================
// УРОК 31 «Простая проверка формы» — общие помощники (выбраны из экранов Урока 30: tools/js17/j17.data.jsx и j17.data2.jsx; правки: Hisob с длиной текста, пробел в таблице).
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
const orderP = (l, ord) => ['<h1>' + O('orderTitle', l) + '</h1>', '<form id="order">', nameIn(l)].concat(selLines(O('foodLabel', l), 'food', [['', O('pickFood', l)]].concat(foodOpts(l, ord))), ['<button id="send">' + O('orderBtn', l) + '</button>', '</form>', '<p id="msg">' + O('noOrder', l) + '</p>']);
const KINDS = {
  reg: (l) => regP(l),
  chat: (l) => ['<h1>' + O('chatTitle', l) + '</h1>', '<form id="chat">', '<input id="text" placeholder="' + O('msgPh', l) + '">', '<button id="send">' + O('send', l) + '</button>', '</form>', '<p id="last">' + O('lastPre', l) + '—</p>'],
  nick: (l) => ['<h1>' + O('nickTitle', l) + '</h1>', '<form id="profile">', '<input id="nick" placeholder="' + O('nickPh', l) + '">', '<button id="send">' + O('saveBtn', l) + '</button>', '</form>', '<p id="msg">' + O('nickPre', l) + '—</p>'],
  order: (l) => orderP(l, [['osh', 'osh'], ['pizza', 'pizza'], ['somsa', 'somsa']]),
  orderH: (l) => orderP(l, [['somsa', 'somsa'], ['osh', 'palov'], ['pizza', 'pizza']]),
  review: (l) => ['<h1>' + O('reviewTitle', l) + '</h1>', '<form id="review">', '<input id="text" placeholder="' + O('reviewPh', l) + '">', '<button id="send">' + O('send', l) + '</button>', '</form>', '<p id="msg">' + O('lastReviewPre', l) + '—</p>']
};
const CSS_PAGE = ['button { padding: 8px 14px; border-radius: 8px; background-color: lightgray; }', '.hidden { display: none; }'];
function mkPage(kind, l) {
  const lines = KINDS[kind](l);
  const pg = domPage(lines, { title: O('tourTitle', l) });
  const byId = (id) => { const n = pg.nodes.find((x) => x.attr && x.attr('id') === id); return n ? n.ix : null; };
  const form = pg.nodes.find((n) => n.tag === 'form');
  const selN = pg.nodes.find((n) => n.tag === 'select');
  const fld = byId('name') != null ? byId('name') : byId('nick') != null ? byId('nick') : byId('text');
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
  const tv = (s.kind === 'ch' || s.kind === 'er') && typeof r.fval === 'string' ? r.fval : s.typed; // настоящее значение поля: скрипт мог его стереть
  const lab = (s.kind === 'ch' || s.kind === 'er') && tv === ' ' ? UI.spaceRow : s.kind === 'tap' ? UI.tapRow : s.kind === 'ch' || s.kind === 'er' ? fillL(UI.typedRow, { s: tv != null ? tv : s.label }) : s.kind === 'pick' ? fillL(UI.pickRow, { s: s.label }) : s.kind === 'press' ? fillL(UI.sendRow, { s: s.label }) : s.kind === 'enter' ? UI.enterRow : L3('click', 'click', 'click');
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
          {A ? <Hisob code={code} tr={T} A={A} P={P} /> : null}
          <HtmlSrc P={P} A={A} />
        </>} right={<PageSide8 P={P} A={A} live={fin ? LIVE_ON : null} />} />
      </Sheet>
    </StageB>
  );
}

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

const idf = (x) => x;
const evErrs = (tr) => { const cut = n0(tr); return tr.items.filter((x) => x.type === 'err' && !x.inf && x.st >= cut); };
const launchErr = (tr) => { const cut = n0(tr); return tr.items.find((x) => x.type === 'err' && !x.inf && x.st < cut) || null; };
const cellsOf = (tr, P) => { const sn = dom7Snaps(tr, [P.msg]); return sn.map((s) => s.texts[P.msg] || '').join(' | '); };
const refCache = {};
function refTr(key, code, P, spec) {
  const k = key + '|' + code.join('\n');
  if (!refCache[k]) refCache[k] = runSer(code, P, spec);
  return refCache[k];
}
const goodRun = (tr) => !tr.syn && !errOf(tr);
const sameAs = (tr, ref, P) => goodRun(tr) && subTable(tr, ref, P, idf, { fld: true }).same;
const stepRows = (tr, ref, P, pick) => (tr ? subTable(tr, ref, P, pick, { fld: true }).rows : null);
