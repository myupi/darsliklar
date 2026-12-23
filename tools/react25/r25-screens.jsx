// =============================================================================
// ЭКРАНЫ УРОКА 25 «useEffect: основы». Проект «Kodi Run» — движок курса (rxProject): main.jsx со StrictMode и App.jsx.
// Окно Chrome живёт по своим часам (таймеры эффектов, бесконечный цикл); собранный сайт — localhost:4173 без двойного
// запуска. Курсор показа (tools/mysh) жмёт кнопки страницы; кнопки урока не жмёт. Логика — r25-logic.jsx.
// =============================================================================
const R25_CSS = [
  '.app { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; padding: 4px 2px; }',
  'h1 { margin: 0; font-size: 26px; }',
  '.coins { margin: 0; display: inline-flex; align-items: center; gap: 8px; font-size: 18px; font-weight: 700; }',
  ".coins::before { content: ''; width: 17px; height: 17px; border-radius: 50%; background: #F5B301; box-shadow: inset 0 0 0 2.5px #D99A00; }",
  '.btns { display: flex; gap: 8px; flex-wrap: wrap; }',
  '.btns button { padding: 7px 14px; border: 0; border-radius: 8px; background: #FA4F28; color: #fff; font-weight: 700; cursor: pointer; }',
  '.btns button + button { background: #fff; color: #1F2937; box-shadow: inset 0 0 0 1.5px #1F2937; }',
  '.sec { margin: 0; font: 800 44px/1 ui-monospace, Menlo, Consolas, monospace; color: #1F2937; }'
].join('\n');
const filePath = (t) => 'src › ' + t;
const PROMPT = '~/Desktop/kodi-run $';
const TERM_DEV = [{ p: PROMPT, t: ' npm run dev' }, { t: '' }, { t: '  VITE v8.4.3  ready in 312 ms', c: 'g' }, { t: '' }, { t: '  ➜  Local:   http://localhost:5173/' }];
const TERM_BUILD = [{ p: PROMPT, t: ' npm run build' }, { t: 'vite v8.4.3 building for production...' }, { t: '31 modules transformed.', c: 'g' }, { t: 'dist/index.html   0.46 kB', c: 'd' }, { t: 'built in 412ms', c: 'g' },
  { p: PROMPT, t: ' npm run preview' }, { t: '' }, { t: '  ➜  Local:   http://localhost:4173/' }];

// ── Курсор показа: кнопки страницы по тексту ──────────────────────────────────────────
const SPD = { n: { mv: 750, gap: 320 }, f: { mv: 420, gap: 180 } };
const actMs = (s) => 150 + s.mv + s.gap + 500;
const durOf = (acts, fast) => acts.length * actMs(fast ? SPD.f : SPD.n);
let MS_N = 0;
function useActor(root, M) {
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const mark = (a) => {
    const all = root.current ? [...root.current.querySelectorAll('.rx-pg button')] : [];
    const want = rxTr(a.slice(2)).toLowerCase();
    const el = all.find((x) => x.textContent.trim().toLowerCase() === want);
    if (!el) return null;
    const id = 'm' + (++MS_N);
    el.setAttribute('data-ms', id);
    return { el, sel: '[data-ms="' + id + '"]' };
  };
  const one = (a, s, done) => {
    let t = 150;
    const L = mark(a);
    if (L) {
      later(t, () => M.go(L.sel, 0.5, 0.55, { hand: true })); t += s.mv;
      later(t, () => { M.click(); const el = L.el && L.el.isConnected ? L.el : root.current && root.current.querySelector(L.sel); if (el) el.click(); }); t += s.gap + 500;
    }
    later(t, done);
  };
  const run = (acts, after, fast) => {
    const s = fast ? SPD.f : SPD.n;
    const step = (k) => { if (k >= acts.length) { M.hide(); if (after) after(); return; } one(acts[k], s, () => step(k + 1)); };
    step(0);
  };
  return { later, run };
}
function useSince() {
  const t0 = useRef(Date.now());
  return (ms) => Math.max(0, ms * ms1() - (Date.now() - t0.current));
}
function R25Term({ lines }) {
  const body = useRef(null);
  useEffect(() => { const el = body.current; if (el) el.scrollTop = el.scrollHeight; }, [lines.length]);
  return (
    <div className="r9-term r9-term-sm r22-term r25-term" translate="no">
      <div className="r9-term-h">
        <span className="r9-term-lab">TERMINAL</span>
        <div className="r9-term-tabs"><span className="r9-term-tab is-on"><svg viewBox="0 0 16 16" className="r9-term-ico" aria-hidden="true"><path d="M2 3l5 5-5 5M8 13h6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>bash</span></div>
      </div>
      <div className="r9-term-body" ref={body}>
        {lines.map((l, i) => <div key={i} className={'r9-tl' + (l.c ? ' is-' + l.c : '')}>{l.p ? <span className="r9-tp">{l.p}</span> : null}{l.t || ' '}</div>)}
      </div>
    </div>
  );
}
// Лента «что произошло»: r — отрисовка, e — эффект, q — эффект молчит, c — эффект отменён; sep — новое действие.
function R25Lane({ items, title }) {
  const pick = usePick();
  if (!items || !items.length) return null;
  const lab = { r: UI.lnDraw, e: UI.lnFx, q: UI.lnQuiet, c: UI.lnCancel };
  return (
    <div className="r25-lane" translate="no">
      <span className="r25-lane-t">{pick(title || UI.laneT)}</span>
      <div className="r25-lane-row">
        {items.map((x, i) => (x.k === 'sep' ? <span key={i} className="r25-sep">{pick(x.t)}</span> : <span key={i} className={'r25-ch is-' + x.k}>{pick(lab[x.k])}</span>))}
      </div>
    </div>
  );
}
// Сравнение dev и собранного сайта: подпись, лента, число строк — по строке на режим.
function R25Cmp({ rows }) {
  const pick = usePick();
  const lab = { r: UI.lnDraw, e: UI.lnFx, c: UI.lnCancel };
  return (
    <div className="r25-cmp" translate="no">
      {rows.map((x, i) => (
        <div key={i} className={'r25-cmp-r' + (x.ok ? ' is-ok' : '')}>
          <b>{pick(x.t)}</b>
          <span className="r25-lane-row">{x.items.map((y, j) => <span key={j} className={'r25-ch is-' + y.k}>{pick(lab[y.k])}</span>)}</span>
          <span className="r25-cmp-n">{pick(nL(x.n))}</span>
        </div>
      ))}
    </div>
  );
}
// Окно кода (вкладки файлов) и окно Chrome со своими часами.
function R25Duo({ files, tab, onTab, ed, b, bkey, under, side, cls, croot, quiet, flash, clock, speed, onPress, cap, children }) {
  const pick = usePick();
  const own = useRef(null);
  const root = croot || own;
  const [dt, setDt] = useState('console');
  useEffect(() => { setDt('console'); }, [bkey]);
  const onEv = (rows, h, next) => { if (onPress) onPress({ rows, next, h }); };
  const names = Object.keys(files);
  const cur = tab && files[tab] ? tab : names[0];
  const e2 = ed || {};
  return (
    <div className={'kz-scene r3-duo r12-duo r22-duo r25-duo' + (cls ? ' ' + cls : '')} ref={root}>
      <div className="r3-col r12-c">
        <RxEditor code={files[cur]} tabs={names} cur={cur} onTab={onTab} path={filePath(cur)} {...e2} cls={'r4-tight r22-ed' + (e2.cls ? ' ' + e2.cls : '')} />
        {under || null}
      </div>
      <div className={'r12-right' + (quiet ? ' is-quiet' : '')}>
        {cap ? <span className={'r25-cap' + (cap.k ? ' is-' + cap.k : '')} translate="no">{pick(cap.t)}</span> : null}
        <RxChrome key={bkey} b={b} css={R25_CSS} dev devTab={dt} onDevTab={setDt} flash={flash} onEv={onEv} cls="r12-br" empty={!b} addr={{ can: false }} clock={clock} speed={speed} port={cap && cap.k === 'build' ? 4173 : undefined} />
        {side || null}
      </div>
      {children}
    </div>
  );
}
const CheckRow = ({ can, onCheck, sample, show }) => {
  const pick = usePick();
  return (
    <div className="r3-save">
      <button type="button" data-v="check" className="kz-btn r3-savebtn" disabled={!can} onClick={onCheck}>{pick(UI.check)}</button>
      <span className="r3-kbd"><kbd>Enter</kbd></span>
      {show ? <span className="r5-sample" translate="no">{[].concat(sample).map((t, i) => <span key={i} className="r18-sl"><RxLine t={t} /></span>)}</span> : null}
    </div>
  );
};
const fieldOf = (o) => (
  <input ref={o.inRef} className={'rx-in' + (o.bad ? ' is-bad' : '')} value={o.val} disabled={!o.can} placeholder={o.ph || ''} size={Math.max(o.w || 6, o.val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={o.label || 'code'} data-v={o.dv || 'in'}
    onChange={(e) => o.set(e.target.value.slice(0, 100))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); o.enter(); } }} />
);
// Таблица проверки: действие → сколько строк вышло (или что на вкладке).
function R25Runs({ rows }) {
  const pick = usePick();
  if (!rows) return null;
  return (
    <div className="r25-runs" translate="no">
      <span className="r25-lane-t">{pick(UI.runT)}</span>
      {rows.map((x, i) => <span key={i} className={'r25-run' + (x.bad ? ' is-bad' : x.ok ? ' is-ok' : '')}><b>{pick(x.a)}</b><span>{pick(x.v)}</span></span>)}
    </div>
  );
}
const actL = (a) => (a === BUY ? L3(BUY, BUY, BUY) : a === NAME ? L3(NAME, NAME, NAME) : a);
const nL = (n) => (n === 1 ? UI.line1 : fillL(UI.lines, { n: String(n) }));
const lane0 = (b, text) => { const n = logN((b && b.warns) || [], text); return [{ k: 'r' }].concat(n ? Array.from({ length: n }, () => ({ k: 'e' })) : [{ k: 'q' }]); };
const laneStep = (a, rows, next, text) => {
  if (!next) return [{ k: 'sep', t: actL(a) }, { k: 'q' }];
  const n = logN(rows, text);
  return [{ k: 'sep', t: actL(a) }, { k: 'r' }].concat(n ? Array.from({ length: n }, () => ({ k: 'e' })) : [{ k: 'q' }]);
};

// =============================================================================
// S1. КРЮЧОК — document.title и console.log("Sahifa ochildi") в теле App. Ученик трижды жмёт «Sotib olish»: вкладка
// «Tanga: 70», в консоли 8 строк (2 при открытии + по 2 на нажатие: StrictMode). Подводка к useEffect.
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [n, setN] = useState(solved ? 3 : 0);
  const nR = useRef(solved ? 3 : 0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }, { text: c.say[1], pose: 'think' }]);
  const canTap = useCanAnswer(spoken) && !solved && n < 3;
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const onPress = ({ next }) => {
    if (!canTap || !next) return;
    nR.current += 1;
    setN(nR.current);
    sfx('tap', true);
    if (nR.current === 3) {
      tm.current = setTimeout(() => {
        put({ done: true }); sfx('soft', true);
        log({ screenId: 's1', type: 'hook-body', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
        sayNow(c.say[2], 'think');
      }, 900 * ms1());
    }
  };
  const done = solved || n >= 3;
  const canGo = useAdvanceGate(done, spoken);
  const files = { [AF]: S1_APP, [MF]: MAIN };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={done ? c.askDone : c.ask} />
        <R25Duo files={files} b={projOf(files)} bkey="s1" cls={'r25-s1' + (canTap ? ' is-try' : '')} quiet={!canTap && !done} onPress={onPress} ed={{ hl: S1_HL }}
          side={<div className="r25-count" translate="no"><b>{n}</b> / 3</div>} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «useEffect» — import useEffect, useEffect(() => { console.log(…) }, []). Лента: отрисовка → эффект (в dev
// дважды); курсор дважды жмёт «Sotib olish» — отрисовка, эффект молчит. Загадка: два раза — сломался? Помощь 1-2-3.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const files = { [AF]: S2_APP, [MF]: MAIN };
  const b = projOf(files);
  const [ph, setPh] = useState(solved ? 1 : 0);
  const [lane, setLane] = useState(solved ? lane0(b, 'Sahifa ochildi') : []);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[2600, () => { sfx('pop', true); setPh(1); setLane(lane0(b, 'Sahifa ochildi')); }]]);
  const G = ['B:' + BUY, 'B:' + BUY];
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { setPh(1); A.run(G); }, wait: durOf(G) + 300 },
    { say: [{ text: c.say[1], pose: 'think' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const onPress = ({ rows, next }) => setLane((l) => l.concat(laneStep(BUY, rows, next, 'Sahifa ochildi')));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R25Duo files={files} b={ph ? b : null} bkey={'s2:' + ph} croot={root} cls="r25-s2 ms-root" quiet onPress={onPress} ed={{ hl: S2_HL, add: ph && !solved ? S2_HL : [] }}
          side={<R25Lane items={lane} />}>
          {M.el}
        </R25Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОКАЗ «Массив зависимостей» — три запуска: без массива, [], [coins] (document.title, цена 50). Курсор жмёт
// «Sotib olish» и «Ism o'zgarsin». Справа — сколько строк дал каждый запуск. Помощь 1-2-3.
// =============================================================================
const s3Total = (r) => { const s = runSim(filesOf(r.app), r.acts.map((a) => a.slice(2)), undefined, 'Effekt ishladi'); return logN(s.load, 'Effekt ishladi') + s.steps.reduce((a, x) => a + x.n, 0); };
function S3({ p }) {
  const c = C.s3;
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [k, setK] = useState(solved ? 2 : 0);
  const [doneK, setDoneK] = useState(solved ? 3 : 0);
  const totals = useMemo(() => S3_RUNS.map(s3Total), []);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const left = useSince();
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const R0 = S3_RUNS[0].acts, R2 = S3_RUNS[2].acts;
  useAt(!solved, [
    [2200, () => A.run(R0, () => setDoneK(1), true)],
    [2200 + durOf(R0, true) + 600, () => { sfx('pop', true); setK(1); }],
    [2200 + durOf(R0, true) + 1700, () => A.run(S3_RUNS[1].acts, () => setDoneK(2), true)]
  ]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => {}, get wait() { return left(2200 + 2 * durOf(R0, true) + 2400); } },
    { act: () => { sfx('pop', true); setK(2); A.later(2400, () => A.run(R2, () => setDoneK(3))); }, wait: 300 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => { setDoneK(3); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const R = S3_RUNS[k];
  const files = { [AF]: R.app, [MF]: MAIN };
  const rows = UI.runs.slice(0, doneK).map((t, i) => ({ a: t, v: nL(totals[i]) }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R25Duo files={files} b={projOf(files)} bkey={'s3:' + k} flash={k} croot={root} cls="r25-s3 ms-root" quiet ed={{ hl: [R.hl], add: k && !solved ? [R.hl] : [] }}
          side={rows.length ? <R25Runs rows={rows} /> : null}>
          {M.el}
        </R25Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОЛЕ — R1 }, ¤); → [] (none, coins, obj — предупреждение, fill1, other1); R2 }, [¤]); → coins (name, setter, str,
// other2). Проверка — курсор жмёт «Sotib olish» дважды и «Ism o'zgarsin»; справа — что вышло после каждого шага.
// =============================================================================
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const log = useLog();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal2] = useState(solved ? 'coins' : '');
  const [res, setRes] = useState(null);
  const [runs, setRuns] = useState(null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints[r]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const inRef = useRef(null);
  useEffect(() => { if (canTap && inRef.current) inRef.current.focus({ preventScroll: true }); }, [canTap, r]);
  const R = S4_R[r];
  const runsOf = (r0) => {
    const s = r0.sim;
    if (r === 0) return [{ a: UI.runOpen, v: nL(logN(s.load, R.text)) }].concat(s.steps.map((x) => ({ a: actL(x.a), v: nL(x.n), bad: x.n > 0 })));
    return [{ a: UI.runOpen, v: L3(s.b0.title, s.b0.title, s.b0.title) }].concat(s.steps.map((x, i) => ({ a: actL(x.a), v: L3(x.title, x.title, x.title), bad: i < 2 && x.title === s.b0.title })));
  };
  const check = () => {
    if (!canTap) return;
    const r0 = s4Check(val, r);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (r0.why === 'cyr') { T.miss(c.no.cyr, sayNow); return; }
    setRes(r0); setStamp((x) => x + 1); setBusy(true); setRuns(null);
    const fin = () => {
      setBusy(false);
      if (isLive(r0.b)) setRuns(runsOf(r0));
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.other1, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      sayNow(c.ok, 'cheer');
      if (r === 0) {
        A.later(3400, () => { setR(1); setVal2(''); setRes(null); setRuns(null); setOk(false); setStamp((x) => x + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
      } else {
        put({ done: true });
        log(logOf(T, 's4', 'gap-effect-deps', { answer: val.trim() }));
      }
    };
    if (!isLive(r0.b)) { A.later(700, fin); return; }
    A.later(900, () => A.run(S4_ACTS.map((a) => 'B:' + a), fin, true));
  };
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: pick(c.ph[r]), enter: check, set: (v) => { setVal2(v); if (T.msg) T.setMsg(null); } });
  const base = R.tpl('…');
  const shown = (ok || busy) && res ? res.lines : base;
  const files = { [AF]: shown, [MF]: MAIN };
  const ln = R.line;
  const edit = ok || busy ? null : (k) => (k === ln ? slotLine(R.slot, field) : null);
  const b = res ? res.b : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R25Duo files={files} b={b} bkey={'s4:' + r + ':' + stamp} flash={stamp} croot={root} cls="r25-s4 ms-root" quiet
          ed={{ edit, dirty: !ok && !busy, add: ok ? [ln] : [], hl: ok || busy ? [] : [ln] }}
          under={<CheckRow can={canTap} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} />}
          side={<R25Runs rows={runs} />}>
          {M.el}
        </R25Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПРЕДСКАЗАНИЕ — собранный сайт (localhost:4173, без двойного запуска): [] и 3 нажатия → 1; без массива и 3 → 4;
// [coins], 2 покупки и имя → 3. Близнецы. Ответ — после прогона курсором.
// =============================================================================
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [twin, setTwin] = useState(false);
  const [ans, setAns] = useState(null);
  const [open, setOpen] = useState(solved);
  const [shown, setShown] = useState(solved);
  const [done, setDone] = useState(solved);
  const [msg, setMsg] = useState(null);
  const miss = useRef(0);
  const Q = twin ? S5_R[r].t : S5_R[r].a;
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.ask, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || done, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const ri = useMemo(() => s5Right(Q), [r, twin]); // eslint-disable-line react-hooks/exhaustive-deps
  const next = () => {
    if (r + 1 >= S5_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null); setOpen(false); setShown(false);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i); sfx('tap', true);
    if (!twin) log({ screenId: 's5', type: 'predict-effect', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: S5_OPTS[i], round: r + 1 });
    const verdict = () => {
      setShown(true);
      if (ok) { sfx('ok', true); sayNow(c.right, 'cheer'); A.later(2800, next); return; }
      miss.current += 1;
      const m = zwN(c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      A.later(4500, () => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); setOpen(false); setShown(false); } });
    };
    A.later(400, () => { setOpen(true); A.later(900, () => A.run(Q.acts.map((a) => 'B:' + a), verdict, true)); });
  };
  const app = s5App(Q.deps);
  const files = { [AF]: app, [MF]: MAIN };
  const hl = lnOf(app, Q.deps == null ? '});' : '}, ' + Q.deps);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg && ans !== null && ans !== ri} />
        <R25Duo files={files} b={open ? projOf(files, { prod: true }) : null} bkey={'s5:' + r + ':' + twin + ':' + open} quiet croot={root} cls="r25-s5 ms-root" cap={{ t: UI.build, k: 'build' }}
          ed={{ hl: [hl] }}
          under={(
            <>
              <div className="r22-act" translate="no">{pick(fillL(UI.press, { q: Q.acts.map((a) => (a === BUY ? BUY : NAME)).join(', ') }))}</div>
              <div className="r12-opts r13-opts r18-opts" translate="no">
                {S5_OPTS.map((o, i) => (
                  <button key={r + ':' + twin + ':' + i} type="button" data-v={i} disabled={!canTap || ans !== null || done}
                    className={'r12-opt r13-opt' + (ans === i ? (!shown ? ' is-on' : i === ri ? ' is-ok' : ' is-bad') : '') + (shown && i === ri ? ' is-right' : '')} onClick={() => choose(i)}>
                    <span className="r18-opt">{pick(fillL(c.opt, { n: String(o) }))}</span>
                  </button>
                ))}
              </div>
            </>
          )}>
          {M.el}
        </R25Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОКАЗ «Почему дважды» — main.jsx: App внутри StrictMode. В npm run dev React запускает эффект, отменяет и запускает
// снова (лента); npm run build и preview — собранный сайт на 4173: одна строка. Разгадка. Помощь 1-2-3.
// =============================================================================
function S6({ p }) {
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 1 : 0);
  const [tab, setTab] = useState(MF);
  const files = { [MF]: MAIN, [AF]: S6_APP };
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[9000, () => setTab(AF)]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setPh(1); }, wait: 1600 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const side = <R25Cmp rows={[{ t: UI.dev, items: [{ k: 'r' }, { k: 'e' }, { k: 'c' }, { k: 'e' }], n: 2 }].concat(ph ? [{ t: UI.build, items: [{ k: 'r' }, { k: 'e' }], n: 1, ok: true }] : [])} />;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R25Duo files={files} tab={tab} onTab={solved || demo.done ? setTab : undefined} b={projOf(files, ph ? { prod: true } : undefined)} bkey={'s6:' + ph} flash={ph} cls="r25-s6" quiet
          cap={ph ? { t: UI.build, k: 'build' } : { t: UI.dev }} ed={{ hl: tab === MF ? MAIN_SM : S2_HL }}
          under={<R25Term lines={ph ? TERM_BUILD : TERM_DEV} />} side={side} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. ПОКАЗ «Бесконечный цикл» — useEffect(() => { setCoins(coins + 1); }); без массива: эффект → set → отрисовка →
// эффект… Монеты бегут, в консоли красное «Maximum update depth exceeded». Помощь 1-2-3.
// =============================================================================
function S7({ p }) {
  const c = C.s7;
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [run, setRun] = useState(false);
  const files = { [AF]: S7_APP, [MF]: MAIN };
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setRun(true); }, wait: 3600 },
    { say: [{ text: c.say[1], pose: 'sorry' }] },
    { act: () => { setRun(false); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R25Duo files={files} b={projOf(files)} bkey="s7" cls="r25-s7" quiet clock={run} ed={{ hl: S7_HL }} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. СБОРКА «Sayohat sekundomeri» — шесть мест по порядку; лишние: setSeconds(seconds + 1) (stale — секунды стоят),
// }, [seconds]) (успех с пометкой okDeps), конец эффекта на месте return (noClean — секунды по две). Неверный кусочек
// ненадолго встаёт и показывает себя в окне.
// =============================================================================
function S8({ p }) {
  const pick = usePick();
  const c = C.s8;
  const log = useLog();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const all = S8_PIECES.filter((x) => !x.why && !x.deps);
  const [picked, setPicked] = useState(solved ? all.map((x) => x.t) : []);
  const [used, setUsed] = useState(solved ? all.map((x) => x.id) : []);
  const [bad, setBad] = useState(null);
  const [trial, setTrial] = useState(null);
  const [ok, setOk] = useState(solved);
  const [stamp, setStamp] = useState(0);
  const T = useActTask(c.hints);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !trial;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const k = picked.length;
  const full = k >= 6;
  const pickP = (pc) => {
    if (!canTap || full) return;
    sfx('tap', true);
    if (k === 4 && pc.place === 5) {
      setBad(pc.id); setTrial('noClean'); setStamp((s) => s + 1);
      T.miss(c.no.noClean, sayNow);
      later(4200, () => { setTrial(null); setBad(null); setStamp((s) => s + 1); });
      return;
    }
    if (pc.place !== k) { setBad(pc.id); T.miss(c.no.place, sayNow); return; }
    if (pc.why === 'stale') {
      setBad(pc.id); setTrial('stale'); setStamp((s) => s + 1);
      T.miss(c.no.stale, sayNow);
      later(4200, () => { setTrial(null); setBad(null); setStamp((s) => s + 1); });
      return;
    }
    T.hit(); setBad(null);
    const np = picked.concat(pc.t);
    setPicked(np); setUsed(used.concat(pc.id));
    if (np.length >= 6) {
      setOk(true); setStamp((s) => s + 1);
      later(2600, () => {
        sfx('ok', true);
        if (pc.deps) { sayNow(c.okDeps, 'explain'); say(c.ok, 'cheer'); } else sayNow(c.ok, 'cheer');
        say(c.say, 'explain');
        put({ done: true }); log(logOf(T, 's8', 'build-effect-timer', { answer: np.join(' ') }));
      });
    }
  };
  const eff = trial ? null : s8Eff(picked);
  const code = trial ? s8Variant(picked, trial) : secApp(eff);
  const files = { [AF]: code, [MF]: MAIN };
  const ln0 = lnOf(code, 'useState(0)') + 1;
  const edit = full || trial ? null : (n) => (n === ln0 + k ? slotLine(S8_IND[k] + '¤', <span className="r22-slot" translate="no">{pick(UI.slot)}</span>) : null);
  const left = S8_PIECES.filter((x) => used.indexOf(x.id) < 0);
  const b = trial || full ? projOf(files) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R25Duo files={files} b={b} bkey={'s8:' + stamp} flash={stamp} cls="r25-s8" quiet
          ed={{ edit, hl: full || trial ? [] : [ln0 + k], add: full ? [ln0, ln0 + 1, ln0 + 2, ln0 + 3, ln0 + 4, ln0 + 5] : [] }}
          under={full ? null : (
            <div className="r22-pieces r25-pieces" translate="no">
              {left.map((pc) => <button key={pc.id} type="button" data-v={pc.id} className={'r22-pc' + (bad === pc.id ? ' is-bad' : '')} disabled={!canTap} onClick={() => pickP(pc)}><RxLine t={pc.t} /></button>)}
            </div>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. НАЙДИ И ПОЧИНИ — R1 document.title в теле (счётчик записей вкладки: на смену имени тоже); R2 [] вместо [coins] —
// вкладка застыла; R3 нет return () => clearInterval(id) — секунды по две (строка-пустышка). Сначала строка, потом правка;
// правку проверяет курсор (в R3 — ожидание три секунды).
// =============================================================================
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [phase, setPhase] = useState(solved ? 'done' : 'line');
  const [tryF, setTryF] = useState(null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [wN, setWN] = useState(null);
  const R = S9_R[r];
  const T = useActTask([c.hints[0], c.hints[1], c.last[r]]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !busy;
  const canGo = useAdvanceGate(solved || phase === 'done', spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const fixed = phase === 'ok' || phase === 'done';
  const okF = R.fixes.find((o) => o.ok);
  const cur = fixed ? okF : tryF != null ? R.fixes[tryF] : null;
  const files = { [AF]: s9App(R, cur), [MF]: MAIN };
  const b = projOf(files);
  const kind = cur ? 'fx' : 'body';
  const wb = useRef(null);
  useEffect(() => { wb.current = b; setWN(R.writes ? writesLoad(b, kind) : null); }, [r, stamp]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!solved && phase === 'line' && R.acts) { setBusy(true); A.later(1300, () => A.run(R.acts, () => setBusy(false), true)); } }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const onPress = ({ next }) => {
    if (!R.writes || !next) return;
    const add = writesStep(wb.current, next, kind);
    wb.current = next;
    if (add) setWN((x) => (x || 0) + add);
  };
  const onLine = (n) => {
    if (!canTap || phase !== 'line') return;
    sfx('tap', true);
    if (n === R.ln) { T.hit(); setPhase('fix'); setTryF(null); return; }
    T.miss(c.no.below, sayNow);
  };
  const onFix = (i) => {
    if (!canTap || phase !== 'fix') return;
    const f = R.fixes[i];
    sfx('tap', true);
    setTryF(f.ok ? null : i); setStamp((s) => s + 1); setBusy(true);
    if (f.ok) setPhase('ok');
    const fin = () => {
      setBusy(false);
      if (!f.ok) { T.miss(c.no.fix, sayNow); return; }
      T.hit(); sfx('ok', true); sayNow(c.ok, 'cheer');
      A.later(2800, () => {
        if (r + 1 >= S9_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's9', 'fix-effect')); return; }
        setR(r + 1); setPhase('line'); setTryF(null); setStamp((s) => s + 1); T.setMsg(null); if (T.lad.clear) T.lad.clear();
        sayNow(c.ask, 'think');
      });
    };
    if (R.wait) { A.later(3600, fin); return; }
    A.later(700, () => A.run(R.check, fin, true));
  };
  const ghost = R.ghost && !fixed && tryF == null;
  const edit = ghost ? (n) => {
    if (n !== R.ln) return null;
    if (phase === 'line') return <button type="button" data-v={'l' + n} className="r6-ghost" disabled={!canTap} onClick={() => onLine(n)}>{pick(c.ghost)}</button>;
    return <span className="r6-ghost is-pick">{pick(c.ghost)}</span>;
  } : null;
  const tap = { on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: phase === 'fix' && !R.ghost ? R.ln : null, onLine };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  const filesShown = ghost ? { [AF]: files[AF].slice(0, R.ln - 1).concat([''], files[AF].slice(R.ln - 1)), [MF]: MAIN } : files;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !busy && !!T.msg} />
        <R25Duo files={filesShown} b={b} bkey={'s9:' + r + ':' + stamp} flash={fixed} croot={root} cls="r25-s9 ms-root" quiet onPress={onPress}
          ed={{ tap, edit, add: phase === 'ok' ? [R.ln] : [], hl: [] }}
          side={(
            <div className="r25-side">
              <div className="r25-goal" translate="no">{pick(c.goal[r])}</div>
              {wN != null ? <div className="r25-writes" translate="no">{pick(fillL(UI.writes, { n: String(wN) }))}</div> : null}
              {R.wait && phase === 'fix' && busy ? <div className="r22-act" translate="no">{pick(UI.waitSec)}</div> : null}
            </div>
          )}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes r18-fixes r22-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}>
                  <span className="r5-fixln"><span className="r18-sl"><RxLine t={o.t.trim()} /></span></span>
                </button>
              ))}
            </div>
          ) : null}>
          {M.el}
        </R25Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S10. СВОЙ ПРОФИЛЬ — два эффекта: «Profil ochildi» один раз (поле массива) и вкладка с именем и монетами (выражение и
// массив). Проверка — собранный сайт: курсор жмёт «Sotib olish» и «Ism o'zgarsin»; скрыто — другое имя и монеты.
// =============================================================================
const whoOf = (m) => { const v = m && /^["'`]([A-Za-z][A-Za-z0-9 ]{0,13})["'`]$/.exec(String(m.a || '').trim()); return v ? v[1] : 'Kodi'; };
const S10_EMPTY = { a: '', b: '', c: '' };
const S10_SAMPLE = ['}, []);', 'document.title = name + ": " + coins;', '}, [name, coins]);'];
function S10({ p }) {
  const pick = usePick();
  const c = C.s10;
  const log = useLog();
  const store = useStore();
  const who = whoOf(store.get('r14Own'));
  const [rec, put] = useRec('s10');
  const solved = !!(rec && rec.done);
  const [f, setF] = useState(solved ? rec.f : S10_EMPTY);
  const [res, setRes] = useState(solved ? s10Check(rec.f, who) : null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const focusKey = (k) => { const el = document.querySelector('[data-v="in-' + k + '"]'); if (el) el.focus(); };
  const save = () => {
    if (!canTap) return;
    const r0 = s10Check(f, who);
    if (r0.why === 'fill') { T.note(c.no.fill, sayNow); const nx = S10_KEYS.find((x) => !f[x].trim()); if (nx) focusKey(nx); return; }
    if (r0.why === 'cyr') { T.miss(c.no.cyr, sayNow); return; }
    setRes(r0); setStamp((s) => s + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.white, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      put({ done: true, f: r0.f }); store.set('r25Own', { f: r0.f, who });
      log(logOf(T, 's10', 'own-effect', { answer: r0.f, artifact: { type: 'react-effect' } }));
      sayNow(c.ok, 'cheer');
      A.later(500, () => celebrate());
    };
    if (!isLive(r0.b) || r0.why === 'loop') { A.later(r0.why === 'loop' ? 2400 : 400, fin); return; }
    setBusy(true);
    A.later(600, () => A.run(S10_ACTS.map((a) => 'B:' + a), fin, true));
  };
  useCtrlS(canTap, save);
  const inp = (key) => fieldOf({ val: f[key], can: canTap, bad: !!T.msg, w: S10_W[key], ph: pick(c.ph[key]), dv: 'in-' + key, label: key,
    enter: () => { const nx = S10_KEYS.find((x) => x !== key && !f[x].trim()); if (nx) { focusKey(nx); return; } save(); },
    set: (v) => { setF((o) => Object.assign({}, o, { [key]: v })); if (T.msg) T.setMsg(null); } });
  const tpl = s10App({ a: '¤a', b: '¤b', c: '¤c' }, who);
  const showRes = (ok || busy) && res && res.files;
  const files = showRes ? { [AF]: res.files[AF], [MF]: MAIN } : { [AF]: tpl.map((x) => x.replace(/¤[abc]/, '…')), [MF]: MAIN };
  const edit = ok || busy ? null : (n) => { const kk = S10_KEYS.find((x) => S10_LN[x] === n); return kk ? slotLine(tpl[n - 1].replace('¤' + kk, '¤'), inp(kk)) : null; };
  const loop = res && res.why === 'loop';
  const b = res && res.b ? res.b : null;
  const chk = res && res.chk && !busy ? res.chk : {};
  const live = [!!chk.one, !!chk.tab, !!chk.noLoop];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R25Duo files={files} b={b} bkey={'s10:' + stamp} flash={stamp} croot={root} cls="r25-s10 ms-root" quiet clock={loop ? true : undefined}
          cap={b && !loop ? { t: UI.build, k: 'build' } : null}
          ed={{ edit, dirty: !ok, add: ok ? [S10_LN.a, S10_LN.b, S10_LN.c] : [] }}
          under={(
            <div className="r3-row r5-row">
              <SaveBtn can={canTap} onSave={save} />
              {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no">{S10_SAMPLE.map((x, i) => <span key={i} className="r18-sl"><RxLine t={x} /></span>)}</span> : null}
            </div>
          )}
          side={(
            <div className="r25-side">
              <div className="r25-goal" translate="no">{pick(c.card)}</div>
              <ul className="r3-chk r4-chk r22-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
            </div>
          )}>
          {M.el}
        </R25Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки «effekt chizishdan keyin · [] bir marta · [coins] o'zgarganda · dev'da ikki marta ·
// tozalash»; профиль ученика из S10 (store.r25Own; без него — эталон) на собранном сайте: курсор жмёт «Sotib olish» и
// «Ism o'zgarsin». Мост к Уроку 26 «Что такое API».
// =============================================================================
const E1_ROLES = [['after', '#FA4F28'], ['once', '#7B5CD6'], ['deps', '#0FA38E'], ['dev', '#B45309'], ['clean', '#2563EB']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const mine = store.get('r25Own');
  const who = mine && mine.who ? mine.who : 'Kodi';
  const own = mine && mine.f ? s10Files(mine.f, who) : null;
  const files = own && isLive(projOf(own, { prod: true })) ? own : s10Files(S10_OK, who);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
  useAt(true, [[1600, () => A.run(S10_ACTS.map((a) => 'B:' + a))]]);
  const demo = useKzDemo({ run: true, spoken, sayNow, say, steps: [
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { say: [{ text: c.say[2], pose: 'celebrate' }] }
  ] });
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo || demo.done} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r12-end r13-end">
          <R25Duo files={{ [AF]: files[AF] }} b={projOf(files, { prod: true })} bkey="e1" croot={root} cls="r12-e1 r22-e1 r25-e1 ms-root" quiet cap={{ t: UI.build, k: 'build' }} ed={{ hl: [S10_LN.a, S10_LN.b, S10_LN.c] }}>
            {M.el}
          </R25Duo>
          <div className="kz-roles r3-roles">
            {E1_ROLES.map(([k, col]) => <span key={k} className="kz-role" style={{ '--rc': col }} translate="no"><i aria-hidden="true" />{pick(c.roles[k])}</span>)}
          </div>
          <div className="kz-next"><Icon name="doc" size={18} /><span>{pick(UI.nextLesson)}: <b>{pick(UI.next)}</b></span></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// РЕЕСТР
// =============================================================================
const SCREENS = [
  { id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 },
  { id: 's3', code: 'SHOW', Comp: S3 },
  { id: 'pk', code: 'SHOW', Comp: SPk },
  { id: 's4', code: 'LEVEL-1', Comp: S4 },
  { id: 's6', code: 'SHOW', Comp: S6 },
  { id: 's5', code: 'PREDICT', Comp: S5 },
  { id: 's7', code: 'SHOW', Comp: S7 },
  { id: 's8', code: 'LEVEL-2', Comp: S8 },
  { id: 's9', code: 'LEVEL-3', Comp: S9 },
  { id: 's10', code: 'LEVEL-4', Comp: S10 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
