// =============================================================================
// ЭКРАНЫ УРОКА 21 «Поиск и фильтрация». Проект — движок курса (rxProject, tools/rxengine): App.jsx с полем поиска (массив
// героев свёрнут, как в VS Code) и components/HeroCard.jsx; в окне Chrome поле настоящее — печатает ученик или курсор
// показа (tools/mysh; кнопки урока курсор не нажимает). Под окном — полоса «Holatlar» (heroes: 4 ta, query "Ro") и
// «Topildi: N ta» — сколько карточек на странице. Логика — r21-logic.jsx.
// =============================================================================

// ── Курсор показа: печатает в поле поиска и стирает ───────────────────────────
const IN0 = '.rx-pg input';
const pageEl = (root, q) => root.current && root.current.querySelector(q);
function setPage(root, v) {
  const el = pageEl(root, IN0);
  if (!el) return;
  el.focus({ preventScroll: true });
  const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  set.call(el, v);
  el.dispatchEvent(new Event('input', { bubbles: true }));
}
// Скорость: обычная (показы) и быстрая (проверка ответа). Длительность серии — durOf.
const SPD = { n: { mv: 800, gap: 360, step: 260 }, f: { mv: 450, gap: 200, step: 110 } };
const actMs = (a, s, len) => (a === 'x' ? 150 + s.gap + (len || 3) * s.step + 250 : 150 + s.mv + s.gap + (a.length - 2) * s.step + 250);
const durOf = (acts, fast) => { let len = 0; return acts.reduce((t, a) => { const d = actMs(a, fast ? SPD.f : SPD.n, len); len = a === 'x' ? 0 : len + a.length - 2; return t + d; }, 0); };
function useActor(root, M) {
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const val = () => { const el = pageEl(root, IN0); return el ? el.value : ''; };
  // Одно действие: «t:Ro» — щелчок в поле и печать по букве, «x» — стереть всё по букве.
  const one = (a, s, done) => {
    let t = 150;
    if (a === 'x') {
      later(t, () => { const el = pageEl(root, IN0); if (el) el.focus({ preventScroll: true }); });
      t += s.gap;
      const n = val().length;
      for (let i = 0; i < n; i++) { later(t, () => setPage(root, val().slice(0, -1))); t += s.step; }
    } else {
      later(t, () => M.go(IN0, 0.3, 0.5)); t += s.mv;
      later(t, () => { M.click(); const el = pageEl(root, IN0); if (el) el.focus({ preventScroll: true }); }); t += s.gap;
      for (const ch of a.slice(2)) { later(t, () => setPage(root, val() + ch)); t += s.step; }
    }
    t += 250;
    later(t, done);
  };
  const run = (acts, after, fast) => {
    const s = fast ? SPD.f : SPD.n;
    const step = (k) => { if (k >= acts.length) { M.hide(); if (after) after(); return; } one(acts[k], s, () => step(k + 1)); };
    step(0);
  };
  return { later, run };
}
// Строка n (настоящий номер) в окне кода — по номеру в .rx-no (массив свёрнут).
function useLineInView(root, n) {
  useEffect(() => {
    const box = root.current && root.current.querySelector('.r12-ed .rx-vs-code');
    if (!box || !n) return;
    const el = [...box.querySelectorAll('.rx-ln')].find((x) => { const no = x.querySelector('.rx-no'); return no && +no.textContent === n; });
    if (!el) return;
    const bt = box.getBoundingClientRect(), et = el.getBoundingClientRect();
    if (et.bottom > bt.bottom - 6) box.scrollTop += et.bottom - bt.bottom + 28;
    else if (et.top < bt.top + 4) box.scrollTop -= bt.top - et.top + 12;
  }, [n]); // eslint-disable-line react-hooks/exhaustive-deps
}
// Ждать конца одного дела перед другим: when(f) — сейчас или когда done().
function useGate() {
  const g = useRef({ ok: false, q: [] });
  return {
    done: () => { g.current.ok = true; const q = g.current.q; g.current.q = []; q.forEach((f) => f()); },
    when: (f) => { if (g.current.ok) f(); else g.current.q.push(f); }
  };
}
// Сколько ещё ждать до момента ms от появления экрана (следующий шаг показа не начинается раньше конца курсора).
function useSince() {
  const t0 = useRef(Date.now());
  return (ms) => Math.max(0, ms * ms1() - (Date.now() - t0.current));
}

// ── Полоса под окном Chrome: состояния и «Topildi» ─────────────────────────────
const hookNames = (code) => code.map((l) => /const \[(\w+), set\w+\] = useState/.exec(l)).filter(Boolean).map((m) => m[1]);
const valT = (v) => (Array.isArray(v) ? fillL(UI.items, { n: v.length }) : typeof v === 'string' ? '"' + v + '"' : v && typeof v === 'object' ? '{…}' : String(v));
function R21Bar({ b, names }) {
  const pick = usePick();
  if (!isLive(b)) return <div className="r19-bar r21-bar" />;
  const st = b.state || {};
  const ws = names.map((n, i) => ({ n, v: 'A:' + i in st ? valT(st['A:' + i]) : null })).filter((w) => w.v != null);
  const pg = pageOf(b);
  return (
    <div className="r19-bar r21-bar" translate="no">
      <div className="r19-ws">
        <span className="r19-wl">{pick(UI.wallets)}</span>
        {ws.map((w) => { const v = typeof w.v === 'string' ? w.v : pick(w.v); return <span key={w.n + ':' + v} className={'r19-w' + (w.n === names[0] ? ' is-app' : '')}><span>{w.n}</span><b>{v}</b></span>; })}
        {pg ? <span key={'f' + pg.list.length} className="r21-found">{pick(fillL(UI.found, { n: pg.list.length }))}</span> : null}
      </div>
    </div>
  );
}
// Консоль Chrome для S2: выражение печатается, ниже — ответ (его считает ядро).
function R21Repl({ rows }) {
  return (
    <div className="rx-dev r21-repl" translate="no">
      <div className="rx-dev-tabs"><button type="button" tabIndex={-1}>Elements</button><button type="button" className="is-on" tabIndex={-1}>Console</button></div>
      <div className="rx-con">
        {rows.map((r, i) => (
          <React.Fragment key={i}>
            <div className="rx-con-row r21-in"><i aria-hidden="true">›</i><span>{r.typed}{r.out == null ? <em className="r21-caret" /> : null}</span></div>
            {r.out != null ? <div className="rx-con-row r21-out"><i aria-hidden="true">←</i><b className={'is-' + r.out}>{r.out}</b></div> : null}
          </React.Fragment>
        ))}
        <div className="rx-con-row is-prompt">›</div>
      </div>
    </div>
  );
}
// Окно кода и окно Chrome. onPress({ rows, next, h }) — после каждого события страницы; repl — вместо DevTools консоль S2.
function R21Duo({ code, ed, b, bkey, under, side, cls, croot, tab0, tabTo, quiet, flash, onPress, nofold, repl, children }) {
  const own = useRef(null);
  const root = croot || own;
  const first = tab0 || 'console';
  const [tab, setTab] = useState(first);
  const [cur, setCur] = useState(b);
  const names = hookNames(code);
  useEffect(() => { setCur(b); setTab(b && (b.rt || b.overlay) ? 'console' : first); }, [bkey, b]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (tabTo) setTab(tabTo.t); }, [tabTo && tabTo.k]); // eslint-disable-line react-hooks/exhaustive-deps
  const onEv = (rows, h, next) => {
    if (next) setCur(next);
    if (rows.some((x) => x.lvl === 'error') || (next && next.rt)) setTab('console');
    if (onPress) onPress({ rows, next, h });
  };
  const e2 = ed || {};
  useLineInView(root, Math.max(0, ...[].concat(e2.add || [], e2.hl || [])));
  const f = nofold ? { lines: code, nums: null } : foldOf(code);
  return (
    <div className={'kz-scene r3-duo r12-duo r13-duo r19-duo r21-duo' + (cls ? ' ' + cls : '')} ref={root}>
      <div className="r3-col r12-c">
        <RxEditor code={f.lines} nums={f.nums || undefined} tabs={[AF]} cur={AF} {...e2} cls={'r4-tight r12-ed' + (e2.cls ? ' ' + e2.cls : '')} />
        {under || null}
      </div>
      <div className={'r12-right' + (quiet ? ' is-quiet' : '')}>
        <RxChrome key={bkey} b={b} css={R21_CSS} dev={!repl} devTab={tab} onDevTab={setTab} react flash={flash} onEv={onEv} cls="r12-br" empty={!b} />
        {repl ? <R21Repl rows={repl} /> : null}
        <R21Bar b={cur} names={names} />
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
const lnShown = (code) => lnOf(code, 'const shown');

// =============================================================================
// S1. КРЮЧОК — setHeroes(heroes.filter(…)) в обработчике поля: ученик пишет «Ro» — остался Robo; стирает — Robo один,
// остальные пропали (загадка). Поле закрыто, пока Коди говорит.
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 2 : 0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }, { text: c.say[1], pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  // Сначала в поле что-то есть и героев меньше, потом поле пустое — значит, ученик написал и стёр.
  const onPress = ({ next }) => {
    if (!next || st === 2) return;
    const inp = inputOf(next), pg = pageOf(next);
    const v = inp && inp.v != null ? String(inp.v) : '';
    if (v && pg && pg.list.length < HEROES.length && st === 0) setSt(1);
    if (!v && st === 1 && !tm.current) {
      setSt(2);
      tm.current = setTimeout(() => {
        put({ done: true }); sfx('soft', true);
        log({ screenId: 's1', type: 'hook-filter-state', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
        sayNow(c.say[2], 'think');
      }, 900 * ms1());
    }
  };
  const canGo = useAdvanceGate(solved || st === 2, spoken);
  const hl = [lnOf(S1_APP, 'setHeroes(heroes.filter'), lnOf(S1_APP, 'heroes.map')];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={st === 2 ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={st === 2 ? c.askDone : c.ask} />
        <R21Duo code={S1_APP} b={pj(S1_APP)} bkey="s1" cls={'r21-s1' + (canTap && st < 2 ? ' is-try' : '')} quiet={st === 2 || !canTap} tab0="components" onPress={onPress} ed={{ hl }} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «includes» — в консоли Chrome печатаются три выражения, ответы считает ядро: true, false, false.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const outs = useMemo(() => S2_EXPR.map(replOf), []);
  const full = S2_EXPR.map((x, i) => ({ typed: x, out: outs[i] }));
  const [rows, setRows] = useState(solved ? full : []);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  // Печать выражения по букве, потом ответ.
  const typeRow = (i) => {
    const x = S2_EXPR[i];
    let t = 0;
    for (let k = 1; k <= x.length; k++) { const n = k; tm.current.push(setTimeout(() => setRows((r) => r.slice(0, i).concat([{ typed: x.slice(0, n), out: null }])), t * ms1())); t += 55; }
    tm.current.push(setTimeout(() => setRows((r) => r.slice(0, i).concat([{ typed: x, out: outs[i] }])), (t + 350) * ms1()));
  };
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const left = useSince();
  useAt(!solved, [[1800, () => typeRow(0)], [5200, () => typeRow(1)]]);
  // Третье выражение — после первых двух, при любой скорости речи.
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => tm.current.push(setTimeout(() => typeRow(2), left(7000))), get wait() { return left(7000) + 1900; } },
    { say: [{ text: c.say[1], pose: 'think' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R21Duo code={S1_APP} b={pj(S1_APP)} bkey="s2" quiet cls="r21-s2" repl={rows} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОКАЗ «Считаем при отрисовке» — код S1: курсор пишет «Ro» и стирает — остальные не вернулись; const shown = … и
// shown.map: курсор пишет «Ro» и стирает — все четыре вернулись, в Components heroes всегда 4 (разгадка).
// =============================================================================
function S3({ p }) {
  const c = C.s3;
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 1 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const left = useSince();
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const RO = ['t:Ro', 'x'];
  useAt(!solved, [[900, () => A.run(RO)]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => A.later(left(900 + durOf(RO) + 300), () => setPh(1)), get wait() { return left(900 + durOf(RO) + 300) + 900; } },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => A.run(RO), wait: 900 },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = ph ? GOOD1 : S1_APP;
  const hl = ph ? [lnShown(GOOD1), lnOf(GOOD1, 'shown.map')] : [lnOf(S1_APP, 'setHeroes(heroes.filter')];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R21Duo code={code} b={pj(code)} bkey={'s3:' + ph} flash={ph} croot={root} tab0="components" cls="r21-s3 ms-root" quiet ed={{ hl, add: ph && !solved ? hl : [] }}>
          {M.el}
        </R21Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОЛЕ — R1 heroes.filter((hero) => ¤) → hero.name.includes(query) (obj, exact, reversed, arr, noReturn, noProp…);
// R2 {¤.map(…)} → shown (heroes — фильтр не действует, query — query.map is not a function). Проверка — курсор пишет «Ro»,
// стирает и пишет «Bu»; скрыто — другие герои и запросы.
// =============================================================================
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const log = useLog();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? S4_R[1].sample : '');
  const [res, setRes] = useState(null);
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
  const check = () => {
    if (!canTap) return;
    const v = val.trim();
    const r0 = s4Check(v, r);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (r0.why === 'cyr' || !r0.b) { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
    setRes(r0); setStamp((k) => k + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true); sayNow(c.ok, 'cheer');
      if (r === 0) {
        A.later(3000, () => { setR(1); setVal(''); setRes(null); setOk(false); setStamp((k) => k + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
      } else {
        put({ done: true });
        log(logOf(T, 's4', 'gap-filter', { answer: v }));
      }
    };
    if (!isLive(r0.b)) { fin(); return; }
    setBusy(true);
    A.later(500, () => A.run(S4_ACTS, fin, true));
  };
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: pick(c.ph[r]), enter: check, set: (v) => { setVal(v); if (T.msg) T.setMsg(null); } });
  // До ответа страница показывает всех: R1 — фильтр «true», R2 — уже готовый shown.
  const base = r === 0 ? appOf({ pre: [shownL('true')] }) : GOOD1;
  const code = ok || busy ? res.lines : base;
  const edit = ok || busy ? null : (k) => (k === R.line ? slotLine(R.slot, field) : null);
  const b = res ? res.b : pj(base);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R21Duo code={code} b={b} bkey={'s4:' + r + ':' + stamp} flash={stamp} croot={root} cls="r21-s4 ms-root" quiet={!busy}
          ed={{ edit, dirty: !ok && !busy, add: ok ? [R.line] : [], hl: ok || busy ? [] : [R.line] }}
          under={<CheckRow can={canTap} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} />}>
          {M.el}
        </R21Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПОКАЗ «toLowerCase» — курсор пишет «robo» — пусто; обе стороны в маленьких буквах — Robo нашёлся; «ROBO» — тоже.
// =============================================================================
function S5({ p }) {
  const c = C.s5;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 1 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const left = useSince();
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const R1 = ['t:robo'];
  const R2 = ['t:robo', 'x', 't:ROBO'];
  useAt(!solved, [[900, () => A.run(R1)]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => A.later(left(900 + durOf(R1) + 300), () => setPh(1)), get wait() { return left(900 + durOf(R1) + 300) + 700; } },
    { act: () => A.run(R2), wait: 900 },
    { say: [{ text: c.say[1], pose: 'smile' }] },
    { act: () => put({ done: true }), get wait() { return left(0) + 300; } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = ph ? LOW_APP : GOOD1;
  const hl = [lnShown(code)];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R21Duo code={code} b={pj(code)} bkey={'s5:' + ph} flash={ph} croot={root} cls="r21-s5 ms-root" quiet ed={{ hl, add: ph && !solved ? hl : [] }}>
          {M.el}
        </R21Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: пустой поиск (близнец — «===»); «UCH» без toLowerCase (близнец — с ним);
// setHeroes(filter) и стирание (близнец — shown). Верный вариант — по прогону; после ответа курсор делает то же.
// =============================================================================
const actLabel = (acts) => {
  if (!acts.length) return UI.actEmpty;
  const q = acts[0].slice(2);
  return acts.indexOf('x') >= 0 ? fillL(UI.actErase, { q }) : fillL(UI.actType, { q });
};
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [twin, setTwin] = useState(false);
  const [ans, setAns] = useState(null);
  const [open, setOpen] = useState(solved);
  const [done, setDone] = useState(solved);
  const [msg, setMsg] = useState(null);
  const [shown, setShown] = useState(solved);
  const miss = useRef(0);
  const Q = S6_R[r];
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.ask, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || done, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const code = twin ? Q.t : Q.a;
  const opts = twin ? Q.ot : Q.oa;
  const ri = useMemo(() => opts.indexOf(kindOf(code, Q.acts)), [r, twin]); // eslint-disable-line react-hooks/exhaustive-deps
  const next = () => {
    if (r + 1 >= S6_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null); setOpen(false); setShown(false);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i); sfx('tap', true);
    if (!twin) log({ screenId: 's6', type: 'predict-search', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: opts[i], round: r + 1 });
    const verdict = () => {
      setShown(true);
      if (ok) {
        sfx('ok', true);
        // Пустой поиск: почему все на месте — сразу после верного ответа.
        if (Q.why && !twin) { sayNow(c.why, 'explain'); A.later(6500, next); } else { sayNow(c.right, 'cheer'); A.later(2800, next); }
        return;
      }
      miss.current += 1;
      const m = zwN(Q.why && !twin ? c.why : c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      A.later(Q.why && !twin ? 6500 : 4000, () => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); setOpen(false); setShown(false); } });
    };
    A.later(400, () => { setOpen(true); A.later(600, () => (Q.acts.length ? A.run(Q.acts, verdict, true) : verdict())); });
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg && ans !== null && ans !== ri} />
        <R21Duo code={code} b={open ? pj(code) : null} bkey={'s6:' + r + ':' + twin + ':' + open} quiet croot={root} cls="r21-s6 ms-root"
          ed={{ hl: [twin ? lnShown(code) : Q.line] }}
          under={(
            <>
              <div className="r21-act" translate="no">{pick(actLabel(Q.acts))}</div>
              <div className="r12-opts r13-opts r18-opts" translate="no">
                {opts.map((o, i) => (
                  <button key={r + ':' + twin + ':' + i} type="button" data-v={i} disabled={!canTap || ans !== null || done}
                    className={'r12-opt r13-opt' + (ans === i ? (!shown ? ' is-on' : i === ri ? ' is-ok' : ' is-bad') : '') + (shown && i === ri ? ' is-right' : '')} onClick={() => choose(i)}>
                    <span className="r18-opt">{pick(c.opts[o])}</span>
                  </button>
                ))}
              </div>
            </>
          )}>
          {M.el}
        </R21Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. ПОКАЗ «Ничего не найдено» — «Topildi: N ta» над списком и «Hech narsa topilmadi» под ним: курсор пишет «zzz» и стирает.
// =============================================================================
function S7({ p }) {
  const c = C.s7;
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const left = useSince();
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const Z = ['t:zzz'];
  useAt(!solved, [[1200, () => A.run(Z)]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => {}, get wait() { return left(1200 + durOf(Z) + 300) + 300; } },
    { act: () => A.run(['x', 't:Ro']), wait: 900 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const hl = [lnOf(MSG_APP, 'className="count"'), lnOf(MSG_APP, 'shown.length === 0')];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R21Duo code={MSG_APP} b={pj(MSG_APP)} bkey="s7" croot={root} cls="r21-s7 ms-root" quiet ed={{ hl, add: solved ? [] : hl }}>
          {M.el}
        </R21Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — R1 setHeroes(…) в обработчике (стёрли — герои не вернулись); R2 hero.name === query (никого);
// R3 toLowerCase с одной стороны («Ro» — никого). В начале раунда курсор показывает поломку; сначала строка, потом правка.
// =============================================================================
function S8({ p }) {
  const c = C.s8;
  const log = useLog();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [phase, setPhase] = useState(solved ? 'done' : 'line');
  const [tryF, setTryF] = useState(null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const R = S8_R[r];
  const T = useActTask([c.hints[0], c.hints[1], c.last[r]]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !busy;
  const canGo = useAdvanceGate(solved || phase === 'done', spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  useEffect(() => { if (!solved && phase === 'line') { setBusy(true); A.later(1300, () => A.run(R.acts, () => setBusy(false), true)); } }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const fixed = phase === 'ok' || phase === 'done';
  const okF = R.fixes.find((o) => o.ok);
  const code = fixed ? okF.file : tryF != null ? R.fixes[tryF].file : R.broken;
  const onLine = (n) => {
    if (!canTap || phase !== 'line') return;
    sfx('tap', true);
    if (R.lines.indexOf(n) >= 0) { T.hit(); setPhase('fix'); setTryF(null); return; }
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
      A.later(2600, () => {
        if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-search')); return; }
        setR(r + 1); setPhase('line'); setStamp((s) => s + 1); T.setMsg(null); if (T.lad.clear) T.lad.clear();
        sayNow(c.ask, 'think');
      });
    };
    if (!isLive(pj(f.file))) { A.later(500, fin); return; }
    A.later(600, () => A.run(R.acts, fin, true));
  };
  const tap = { on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: phase === 'fix' ? R.lines[0] : null, onLine };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !busy && !!T.msg} />
        <R21Duo code={code} b={pj(code)} bkey={'s8:' + r + ':' + stamp} flash={fixed} croot={root} cls="r21-s8 ms-root" quiet={!busy}
          ed={{ tap, add: phase === 'ok' ? R.lines : [] }}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes r18-fixes r21-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}>
                  <span className="r5-fixln">{o.t.map((t, j) => <span key={j} className="r18-sl"><RxLine t={t} /></span>)}</span>
                </button>
              ))}
            </div>
          ) : null}>
          {M.el}
        </R21Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЙ ПОИСК ПО ЛАВКЕ — три места: условие в items.filter, что рисует map, условие сообщения. Проверка — курсор пишет
// «QI», «tosh», «zzz» и каждый раз стирает; скрыто — другие товары и запросы. Чек-лист из трёх пунктов.
// =============================================================================
const S9_EMPTY = { cond: '', src: '', emp: '' };
const S9_SLOT = { cond: '  const shown = items.filter((item) => ¤);', src: '        {¤.map((item) => <li key={item.id}>{item.title}: {item.price} tanga</li>)}', emp: '      {¤ && <p className="empty">Hech narsa topilmadi</p>}' };
const S9_W = { cond: 20, src: 7, emp: 18 };
const S9_KEYS = ['cond', 'src', 'emp'];
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const [f, setF] = useState(solved ? rec.f : S9_EMPTY);
  const [res, setRes] = useState(solved ? s9Check(rec.f) : null);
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
  const save = () => {
    if (!canTap) return;
    const r0 = s9Check(f);
    if (r0.why === 'fill') {
      T.note(c.no.fill, sayNow);
      const nx = S9_KEYS.find((x) => !f[x].trim());
      const el = nx && document.querySelector('[data-v="in-' + nx + '"]');
      if (el) el.focus();
      return;
    }
    if (r0.why === 'cyr' || r0.why === 'syntax') { setRes(r0); setStamp((s) => s + 1); T.miss(c.no[r0.why], sayNow); return; }
    setRes(r0); setStamp((s) => s + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      put({ done: true, f: r0.f }); store.set('r21Own', { f: r0.f });
      log(logOf(T, 's9', 'own-search', { answer: r0.f, artifact: { type: 'react-search' } }));
      sayNow(c.ok, 'cheer');
      A.later(500, () => celebrate());
    };
    if (!isLive(r0.b)) { fin(); return; }
    setBusy(true);
    A.later(500, () => A.run(s9Run(), fin, true));
  };
  useCtrlS(canTap, save);
  const inp = (key) => fieldOf({ val: f[key], can: canTap, bad: !!T.msg, w: S9_W[key], ph: pick(c.ph[key]), dv: 'in-' + key, label: key,
    enter: () => {
      const nx = S9_KEYS.find((x) => !f[x].trim());
      if (nx && nx !== key) { const el = document.querySelector('[data-v="in-' + nx + '"]'); if (el) { el.focus(); return; } }
      save();
    },
    set: (v) => { setF((o) => Object.assign({}, o, { [key]: v })); if (T.msg) T.setMsg(null); } });
  const lines = (ok || busy) && res && res.f ? shopOf(res.f) : shopOf({ cond: '…', src: '…', emp: '…' });
  const edit = ok || busy ? null : (n) => {
    const k = S9_KEYS.find((x) => S9_LN[x] === n);
    return k ? slotLine(S9_SLOT[k], inp(k)) : null;
  };
  const b = res && res.b ? res.b : pj(shopOf({ cond: 'true', src: 'shown', emp: 'false' }));
  const chk = res && res.chk && !busy ? res.chk : {};
  const live = [!!chk.case, !!chk.back, !!chk.msg];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R21Duo code={lines} b={b} bkey={'s9:' + stamp} flash={stamp} croot={root} cls="r21-s9 ms-root" quiet={!busy}
          ed={{ edit, dirty: !ok, add: ok ? S9_KEYS.map((k) => S9_LN[k]) : [] }}
          under={(
            <div className="r3-row r5-row">
              <SaveBtn can={canTap} onSave={save} />
              {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no">{['(item) => ' + S9_OK.cond, S9_OK.src + '.map(…)', '{' + S9_OK.emp + ' && …}'].map((t, i) => <span key={i} className="r18-sl"><RxLine t={t} /></span>)}</span> : null}
            </div>
          )}
          side={<ul className="r3-chk r4-chk r21-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>}>
          {M.el}
        </R21Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки includes · hisoblanadi, saqlanmaydi · toLowerCase · topilmadi; поиск ученика из S9
// (store.r21Own; без него — поиск героев): курсор пишет и стирает. Мост к Уроку 22 «React Router — часть 1».
// =============================================================================
const E1_ROLES = [['inc', '#FA4F28'], ['calc', '#7B5CD6'], ['low', '#0FA38E'], ['none', '#B45309']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const mine = store.get('r21Own');
  const own = mine ? shopOf(mine.f) : null;
  const useOwn = !!(own && isLive(pj(own)));
  const code = useOwn ? own : MSG_APP;
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
  useAt(true, [[1200, () => A.run(useOwn ? ['t:TOSH', 'x'] : ['t:ro', 'x'])]]);
  const demo = useKzDemo({ run: true, spoken, sayNow, say, steps: [
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { say: [{ text: c.say[2], pose: 'celebrate' }] }
  ] });
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const hl = useOwn ? S9_KEYS.map((k) => S9_LN[k]) : [lnShown(code), lnOf(code, 'shown.length === 0')];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo || demo.done} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r12-end r13-end">
          <R21Duo code={code} b={pj(code)} bkey="e1" croot={root} cls="r12-e1 r19-e1 r21-e1 ms-root" quiet ed={{ hl }}>
            {M.el}
          </R21Duo>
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
  { id: 's4', code: 'LEVEL-1', Comp: S4 },
  { id: 's5', code: 'SHOW', Comp: S5 },
  { id: 's6', code: 'PREDICT', Comp: S6 },
  { id: 's7', code: 'SHOW', Comp: S7 },
  { id: 's8', code: 'LEVEL-2', Comp: S8 },
  { id: 's9', code: 'LEVEL-3', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
