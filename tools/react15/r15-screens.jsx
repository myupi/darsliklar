// =============================================================================
// ЭКРАНЫ УРОКА 15 «Условный рендеринг». Проект — движок курса (rxProject, tools/rxengine; с Урока 15 — теги внутри выражений
// «? :» и «&&», ранний return, ошибки Oxc в фигурных скобках). Курсор показа — tools/mysh: в окне страницы подъезжает и нажимает
// кнопку сайта, кнопки урока не нажимает. Логика (файлы, нажатия без экрана, причины) — r15-logic.jsx.
// Общие помощники (курсор, окно кода и Chrome, счёт нажатий и перерисовок, поле) — как в Уроках 13–14.
// =============================================================================

// ── Курсор и нажатия ─────────────────────────────────────────────────────────
const NTH = (i) => '.rx-pg button:nth-of-type(' + (i + 1) + ')';
const pressDom = (root, i) => { const bs = root.current && root.current.querySelectorAll('.rx-pg button'); const el = bs && bs[i]; if (el) el.click(); };
function useClicker(root, M) {
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const run = (seq, after) => {
    let t = 250, prev = -1;
    seq.forEach((i) => {
      if (i !== prev) { later(t, () => M.go(NTH(i), 0.5, 0.55, { hand: true })); t += 950; prev = i; }
      later(t, () => { M.click(); pressDom(root, i); }); t += 750;
    });
    later(t, () => { M.hide(); if (after) after(); });
  };
  return { run, later, stop: () => { tm.current.forEach(clearTimeout); tm.current = []; } };
}
function useLineInView(root, n) {
  useEffect(() => {
    const box = root.current && root.current.querySelector('.r12-ed .rx-vs-code');
    if (!box || !n) return;
    const el = box.querySelectorAll('.rx-ln')[n - 1];
    if (!el) return;
    const bt = box.getBoundingClientRect(), et = el.getBoundingClientRect();
    if (et.bottom > bt.bottom - 6) box.scrollTop += et.bottom - bt.bottom + 28;
    else if (et.top < bt.top + 4) box.scrollTop -= bt.top - et.top + 12;
  }, [n]); // eslint-disable-line react-hooks/exhaustive-deps
}

// ── Окно кода и окно Chrome со счётом нажатий и перерисовок ──────────────────
function R13Count({ c, r }) {
  const pick = usePick();
  return (
    <div className="r13-cnt" translate="no">
      <span className="r13-cnt-i"><span>{pick(UI.clicks)}</span><b key={'c' + c} className={c ? '' : 'is-0'}>{c}</b></span>
      <span key={'r' + r} className={'r13-cnt-i is-r' + (r ? ' is-on' : '')}>{pick(fillL(UI.redrawn, { n: r }))}</span>
    </div>
  );
}
function R15Duo({ code, path, ed, b, bkey, under, before, foot, cls, croot, react, tab0, quiet, flash, count, onPress, children }) {
  const own = useRef(null);
  const root = croot || own;
  const pth = path || PF;
  const first = tab0 || (react ? 'components' : 'console');
  const [tab, setTab] = useState(b && (b.rt || b.overlay) ? 'console' : first);
  const [n, setN] = useState({ c: 0, r: 0 });
  useEffect(() => { setN({ c: 0, r: 0 }); setTab(b && (b.rt || b.overlay) ? 'console' : first); }, [bkey, b]); // eslint-disable-line react-hooks/exhaustive-deps
  const onEv = (rows, h, next) => {
    const err = rows.some((x) => x.lvl === 'error') || !!(next && next.rt);
    setN((o) => ({ c: o.c + 1, r: o.r + (next ? 1 : 0) }));
    if (err) setTab('console');
    if (onPress) onPress({ rows, next });
  };
  const e2 = ed || {};
  useLineInView(root, Math.max(0, ...[].concat(e2.add || [], e2.hl || [])));
  return (
    <div className={'kz-scene r3-duo r12-duo r13-duo' + (cls ? ' ' + cls : '')} ref={root}>
      <div className="r3-col r12-c">
        {before || null}
        <RxEditor code={code} tabs={['App.jsx', pth]} cur={pth} {...e2} cls={'r4-tight r12-ed' + (e2.cls ? ' ' + e2.cls : '')} />
        {under || null}
      </div>
      <div className={'r12-right' + (quiet ? ' is-quiet' : '')}>
        <RxChrome key={bkey} b={b} css={R15_CSS} dev devTab={tab} onDevTab={setTab} react={react} flash={flash} onEv={onEv} cls="r12-br" empty={!b} />
        {count === false ? null : <R13Count c={n.c} r={n.r} />}
      </div>
      {foot ? <div className="r13-foot">{foot}</div> : null}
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
      {show ? <span className="r5-sample" translate="no">{[].concat(sample).map((t, i) => <RxLine key={i} t={t} />)}</span> : null}
    </div>
  );
};
const fieldOf = (o) => (
  <input ref={o.inRef} className={'rx-in' + (o.bad ? ' is-bad' : '')} value={o.val} disabled={!o.can} placeholder={o.ph || ''} size={Math.max(o.w || 6, o.val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={o.label || 'code'} data-v={o.dv || 'in'}
    onChange={(e) => o.set(e.target.value.slice(0, 60))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); o.enter(); } }} />
);

// =============================================================================
// S1. КРЮЧОК — Коди пишет if внутри фигурных скобок; ученик жмёт «Saqlash» — красная плашка Vite «Unexpected token». Загадка.
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [saved, setSaved] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useKzDemo({ run: !solved, spoken, sayNow, say, steps: [{ say: [{ text: c.say[1], pose: 'think' }] }] });
  const canTap = useCanAnswer(spoken) && !saved;
  const canGo = useAdvanceGate(solved || saved, spoken);
  const save = () => {
    if (!canTap) return;
    setSaved(true); sfx('soft', true); put({ done: true });
    log({ screenId: 's1', type: 'hook-if-in-jsx', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
    sayNow(c.say[2], 'sorry');
  };
  useCtrlS(canTap, save);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={saved ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={saved ? c.askDone : c.ask} />
        <R15Duo code={S1_CODE} path={PF} b={pj(PF, saved ? S1_CODE : S1_OLD)} bkey={'s1:' + saved} react cls="r15-s1" ed={{ hl: [9], dirty: !saved }}
          under={saved ? null : <SaveBtn can={canTap} onSave={save} />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «if ДО return» — лавка: if (coins < 50) { return <p>Tanga yetmaydi</p>; } после useState; курсор жмёт «Sarflash»:
// 60 → 40, вместо всей лавки — одна надпись. Помощь 1-2-3.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const root = useRef(null);
  const M = useMysh(root);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => M.go(NTH(0), 0.5, 0.55, { hand: true }), wait: M.slow + 200 },
    { act: () => { M.click(); pressDom(root, 0); }, wait: 1300 },
    { act: () => M.hide(), wait: 200 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R15Duo code={S2_CODE} path={SF} b={pj(SF, S2_CODE)} bkey="s2" react cls="r15-s2 ms-root" croot={root} ed={{ hl: [6, 7, 8] }}>
          {M.el}
        </R15Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОКАЗ «? :» — <p>{shield ? "Qalqon: bor" : "Qalqon: yo'q"}</p>: части загораются по очереди (условие · ? · A · : · B);
// курсор жмёт «Qalqon» дважды — горит выбранный вариант. Разгадка: в скобках — выражение, «? :» даёт значение.
// =============================================================================
function R15Tern({ lit, on }) {
  const pick = usePick();
  const t = C.s3.parts;
  const items = [['cond', 'shield'], ['q', '?'], ['a', T_BOR], ['colon', ':'], ['b', T_YOQ]];
  return (
    <div className="r15-tern" translate="no">
      {items.map(([k, code], i) => (
        <span key={k} className={'r15-tp is-' + k + (i < lit ? ' is-on' : '') + (on != null && ((k === 'a' && on) || (k === 'b' && !on)) ? ' is-pick' : '')}>
          <code>{code}</code><small>{pick(t[k])}</small>
        </span>
      ))}
    </div>
  );
}
function S3({ p }) {
  const c = C.s3;
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [lit, setLit] = useState(solved ? 5 : 0);
  const [on, setOn] = useState(solved ? false : null);
  const root = useRef(null);
  const M = useMysh(root);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[1500, () => setLit(1)], [2700, () => setLit(2)], [3900, () => setLit(3)], [5100, () => setLit(4)], [6300, () => setLit(5)]]);
  const press = () => { M.click(); pressDom(root, 0); };
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { setLit(5); setOn(false); }, wait: 300 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => M.go(NTH(0), 0.5, 0.55, { hand: true }), wait: M.slow + 200 },
    { act: press, wait: 1300 },
    { act: press, wait: 1100 },
    { act: () => M.hide(), wait: 200 },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const onPress = ({ next }) => { if (next) setOn(!!stK(next, 0)); };
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R15Duo code={S3_CODE} path={PF} b={pj(PF, S3_CODE)} bkey="s3" react onPress={onPress} cls="r15-s3 ms-root" croot={root} ed={{ hl: [9] }}
          under={<R15Tern lit={lit} on={on} />}>
          {M.el}
        </R15Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОЛЕ — R1 {shield ¤ "Qalqon: bor" : "Qalqon: yo'q"} → «?» (курсор жмёт «Qalqon»); R2 {¤ ? "Sotib olsa bo'ladi" : …} →
// coins >= 50, прогоны 49 / 50 / 80 строками под кодом. Причины: qq, colon (R1); edge, assign, dir, byHand, noCoins (R2).
// =============================================================================
function R15Runs({ runs }) {
  const pick = usePick();
  const c = C.s4;
  return (
    <div className="r15-runs" translate="no">
      <small>{pick(c.runs)}</small>
      {runs.map((x) => {
        const want = x.n >= 50 ? "Sotib olsa bo'ladi" : 'Tanga yetmaydi';
        return (
          <span key={x.n} className={'r15-run' + (x.t === want ? ' is-ok' : ' is-bad')}>
            <b>{x.n}</b><small>{pick(c.coins)}</small><i aria-hidden="true">→</i><code>{x.t == null ? '—' : x.t || '…'}</code>
          </span>
        );
      })}
    </div>
  );
}
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const log = useLog();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? 'coins >= 50' : '');
  const [res, setRes] = useState(solved ? s4Check('coins >= 50', 1) : null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints[r]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const CK = useClicker(root, M);
  const inRef = useRef(null);
  useEffect(() => { if (canTap && inRef.current) inRef.current.focus({ preventScroll: true }); }, [canTap, r]);
  const R = S4_R[r];
  const check = () => {
    if (!canTap) return;
    const v = val.trim();
    const r0 = s4Check(v, r);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (!r0.b) { T.miss(c.no[r0.why], sayNow); return; }
    setRes(r0); setStamp((k) => k + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true); sayNow(r === 0 ? c.ok1 : c.ok, 'cheer');
      if (r === 0) {
        CK.later(2800, () => { setR(1); setVal(''); setRes(null); setOk(false); setStamp((k) => k + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
      } else {
        put({ done: true });
        log(logOf(T, 's4', 'gap-condition', { answer: v }));
      }
    };
    if (r === 0 && isLive(r0.b)) { setBusy(true); CK.later(300, () => CK.run([0], fin)); return; }
    fin();
  };
  const b = res ? res.b : r === 0 ? pj(PF, S3_CODE) : pj(SF, S4_BASE);
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: pick(c.ph[r]), enter: check, set: (v) => { setVal(v); if (T.msg) T.setMsg(null); } });
  const lines = ok ? R.file(val.trim()) : R.file('¤');
  const edit = ok ? null : (k) => (k === R.line ? slotLine(R.slot, field) : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R15Duo code={lines} path={R.path} b={b} bkey={'s4:' + r + ':' + stamp} flash={stamp} react cls="r15-s4 ms-root" croot={root}
          ed={{ edit, dirty: !ok, add: ok ? [R.line] : [] }}
          under={(
            <>
              <CheckRow can={canTap} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} />
              {r === 1 && res && res.runs ? <R15Runs runs={res.runs} /> : null}
            </>
          )}>
          {M.el}
        </R15Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПОКАЗ «&&» — {coins >= 50 && <button>Qilich</button>}: курсор жмёт «+20» (40 → 60, меч появился) и «-20» (60 → 40, исчез).
// Правило: два варианта — «? :», показать или спрятать — «&&». Помощь 1-2-3.
// =============================================================================
function S5({ p }) {
  const c = C.s5;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const root = useRef(null);
  const M = useMysh(root);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => M.go(NTH(0), 0.5, 0.55, { hand: true }), wait: M.slow + 200 },
    { act: () => { M.click(); pressDom(root, 0); }, wait: 1300 },
    { act: () => M.go(NTH(1), 0.5, 0.55, { hand: true }), wait: M.slow + 200 },
    { act: () => { M.click(); pressDom(root, 1); }, wait: 1100 },
    { act: () => M.hide(), wait: 200 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R15Duo code={S5_CODE} path={SF} b={pj(SF, S5_CODE)} bkey="s5" react cls="r15-s5 ms-root" croot={root} ed={{ hl: [11] }}>
          {M.el}
        </R15Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: {false && <p>A</p>} — ничего; {items.length && <p>Bor</p>} при пустой сумке — «0»
// (после раунда — почему); {lives > 0 ? <p>O'yin</p> : <p>Tamom</p>} при 0 — «Tamom». Верный вариант считает движок.
// =============================================================================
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
  const miss = useRef(0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.ask, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || done, spoken);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const Q = S6_R[r];
  const code = twin ? Q.t : Q.a;
  const opts = twin ? Q.ot : Q.oa;
  const ri = opts.indexOf(keyOf6(code));
  const next = () => {
    if (r + 1 >= S6_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null); setOpen(false);
  };
  // После раунда с нулём — почему ноль выходит на страницу.
  const after = () => { if (Q.why) { setMsg(c.why); sayNow(c.why, 'explain'); later(9500, next); } else next(); };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i); sfx('tap', true);
    if (!twin) log({ screenId: 's6', type: 'predict-conditional', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: opts[i], round: r + 1 });
    later(400, () => {
      setOpen(true);
      if (ok) { sfx('ok', true); sayNow(c.right, 'cheer'); later(2600, after); return; }
      miss.current += 1;
      const m = zwN(c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      later(3800, () => { if (twin) after(); else { setTwin(true); setAns(null); setMsg(null); setOpen(false); } });
    });
  };
  const optView = (o) => <span className="r15-mini">{o === '' ? <i>{pick(c.empty)}</i> : <b>{o}</b>}</span>;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg && ans !== null && ans !== ri} />
        <R15Duo code={code} path={BF} b={open ? pj(BF, code) : null} bkey={'s6:' + r + ':' + twin + ':' + open} quiet count={false} cls="r15-s6"
          ed={{ hl: [lnOf(code, Q.mark)] }}
          under={(
            <div className="r12-opts r13-opts r15-opts" translate="no">
              {opts.map((o, i) => (
                <button key={r + ':' + twin + ':' + i} type="button" data-v={i} disabled={!canTap || ans !== null || done}
                  className={'r12-opt r13-opt' + (ans === i ? (i === ri ? ' is-ok' : ' is-bad') : '') + (ans !== null && i === ri && open ? ' is-right' : '')} onClick={() => choose(i)}>
                  {optView(o)}
                </button>
              ))}
            </div>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. НАЙДИ И ПОЧИНИ — R1 if в скобках (плашка Vite); R2 bag.length && … — «0» на странице; R3 «?» без «:» (плашка). Сначала
// строка, потом верная правка из трёх; неверная показывает свою страницу.
// =============================================================================
function S7({ p }) {
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [phase, setPhase] = useState(solved ? 'done' : 'line');
  const [tryF, setTryF] = useState(null);
  const [stamp, setStamp] = useState(0);
  const R = S7_R[r];
  const T = useActTask([c.hints[0], c.hints[1], c.last[r]]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || phase === 'done', spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const CK = useClicker(root, M);
  const fixed = phase === 'ok' || phase === 'done' || phase === 'run';
  const okF = R.fixes.find((o) => o.ok);
  const code = fixed ? okF.file : tryF != null ? R.fixes[tryF].file : R.broken;
  const b = pj(R.path, code);
  const onLine = (n) => {
    if (!canTap || phase !== 'line') return;
    sfx('tap', true);
    if (n === R.line) { T.hit(); setPhase('fix'); setTryF(null); return; }
    T.miss(c.no.below, sayNow);
  };
  const onFix = (i) => {
    if (!canTap || phase !== 'fix') return;
    const f = R.fixes[i];
    if (!f.ok) { setTryF(i); setStamp((s) => s + 1); T.miss(c.no.fix, sayNow); return; }
    T.hit(); sfx('ok', true); setTryF(null); setPhase('run'); setStamp((s) => s + 1);
    const after = () => {
      setPhase('ok'); sayNow(c.ok, 'cheer');
      CK.later(2600, () => {
        if (r + 1 >= S7_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's7', 'fix-conditional')); return; }
        setR(r + 1); setPhase('line'); setStamp((s) => s + 1); T.setMsg(null); if (T.lad.clear) T.lad.clear();
        sayNow(c.ask, 'think');
      });
    };
    if (f.seq && f.seq.length) CK.later(400, () => CK.run(f.seq, after)); else CK.later(500, after);
  };
  const tap = { on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: phase === 'fix' ? R.line : null, onLine };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !!T.msg} />
        <R15Duo code={code} path={R.path} b={b} bkey={'s7:' + r + ':' + stamp} flash={fixed} react cls="r15-s7 ms-root" croot={root}
          ed={{ tap, add: phase === 'ok' || phase === 'run' ? [R.line] : [] }}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes r13-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}>
                  <span className="r5-fixln">{o.t.map((t, j) => <span key={j} className="r15-fl"><RxLine t={t.trim()} /></span>)}</span>
                </button>
              ))}
            </div>
          ) : null}>
          {M.el}
        </R15Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. СБОРКА «GAME OVER» — строка 17 Arena.jsx из кусочков: {lives > 0 · ? · <Game /> · : · <GameOver /> · }; лишние — if, &&,
// lives = 0, else. Собрано — курсор жмёт «Jon -1» трижды: «O'yin tugadi».
// =============================================================================
function S8({ p }) {
  const c = C.s8;
  const log = useLog();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const [k, setK] = useState(solved ? 6 : 0);
  const [badP, setBadP] = useState(null);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && k < 6 && !busy;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const CK = useClicker(root, M);
  const tap = (pc) => {
    if (!canTap) return;
    sfx('tap', true);
    if (pc.id === S8_ORDER[k]) {
      T.hit(); setBadP(null); setK(k + 1);
      if (k + 1 === 6) {
        setBusy(true);
        CK.later(600, () => CK.run([0, 0, 0], () => {
          setBusy(false); setOk(true); sfx('ok', true); sayNow(c.ok, 'cheer'); put({ done: true }); log(logOf(T, 's8', 'build-ternary'));
        }));
      }
      return;
    }
    setBadP(pc.id); T.miss(c.no[pc.bad || 'order'], sayNow);
  };
  const lines = k >= 6 ? S8_FULL : arenaOf(s8Slot(k));
  const b = pj(AF, k >= 6 ? S8_FULL : arenaOf(null));
  const edit = k >= 6 ? null : (n) => (n === S8_LN ? <><RxLine t={'      ' + s8Slot(k)} /><span className="r13-slot is-next" /></> : null);
  const lit = T.lad.lv >= 3 && k < 6 ? S8_ORDER[k] : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R15Duo code={lines} path={AF} b={b} bkey={'s8:' + (k >= 6)} flash={k >= 6} react cls="r15-s8 ms-root" croot={root}
          ed={{ edit, hl: [S8_LN], add: k >= 6 && !solved ? [S8_LN] : [] }}
          foot={(
            <div className="r4-pieces r11-pieces r13-pieces r15-pieces" translate="no">
              {S8_P.map((pc) => {
                const used = S8_ORDER.indexOf(pc.id) >= 0 && S8_ORDER.indexOf(pc.id) < k;
                return <button key={pc.id} type="button" data-v={pc.id} className={'r4-piece' + (used ? ' is-used' : '') + (badP === pc.id ? ' is-bad' : '') + (lit === pc.id ? ' is-lit' : '')} disabled={!canTap || used} onClick={() => tap(pc)}><RxLine t={pc.t} /></button>;
              })}
            </div>
          )}>
          {M.el}
        </R15Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЙ ПРОФИЛЬ — имя из Урока 14 (store.r14Own); два поля: надпись щита <p>{¤}</p> через «? :» и значок {¤} через «&&».
// После «Saqlash» курсор жмёт «+100» дважды и «Qalqon». Чек-лист: надпись меняется · «Boy!» только от 200 · нет нуля и пустой надписи.
// =============================================================================
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const name = s9Name(store.get('r14Own'));
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const [f, setF] = useState(solved ? rec.f : { a: '', b: '' });
  const [res, setRes] = useState(solved ? s9Check(rec.f.a, rec.f.b, name) : null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const CK = useClicker(root, M);
  const save = () => {
    if (!canTap) return;
    const r0 = s9Check(f.a, f.b, name);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (!r0.b) { T.miss(c.no[r0.why], sayNow); return; }
    setRes(r0); setStamp((s) => s + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      const ff = { name, a: clean(f.a), b: clean(f.b) };
      put({ done: true, f: ff }); store.set('r15Own', ff);
      log(logOf(T, 's9', 'own-conditional', { answer: ff, artifact: { type: 'react-conditional' } }));
      sayNow(c.ok, 'cheer');
      CK.later(500, () => celebrate());
    };
    // Ноль виден сразу, до нажатий: курсор не жмёт, иначе «0» уйдёт со страницы раньше, чем Коди о нём скажет.
    if (!isLive(r0.b) || r0.why === 'zero') { fin(); return; }
    setBusy(true);
    CK.later(300, () => CK.run([0, 0, 1], fin));
  };
  useCtrlS(canTap, save);
  const inp = (key, ph, w) => fieldOf({ val: f[key], can: canTap, bad: !!T.msg, w, ph: pick(ph), dv: 'in-' + key, label: key, enter: save,
    set: (v) => { setF((o) => Object.assign({}, o, { [key]: v })); if (T.msg) T.setMsg(null); } });
  const lines = ok ? s9Of(name, clean(f.a), clean(f.b), 0) : s9Of(name, '¤', '¤', 0);
  const edit = ok ? null : (n) => {
    if (n === S9_LN.a) return slotLine('      <p>{¤}</p>', inp('a', c.ph1, 22));
    if (n === S9_LN.b) return slotLine('      {¤}', inp('b', c.ph2, 22));
    return null;
  };
  const b = res ? res.b : null;
  const chk = res && res.chk ? res.chk : {};
  const live = [!!chk.text, !!chk.badge, !!chk.clean];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R15Duo code={lines} path={PF} b={b} bkey={'s9:' + stamp} flash={stamp} react cls="r15-s9 ms-root" croot={root}
          ed={{ edit, dirty: !ok, add: ok ? [S9_LN.a, S9_LN.b] : [] }}
          under={(
            <>
              <div className="r3-row r5-row">
                <SaveBtn can={canTap} onSave={save} />
                {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no"><RxLine t={'shield ? "Bor" : "Yo\'q"'} /><RxLine t="coins >= 200 && <b>Boy!</b>" /></span> : null}
              </div>
              <ul className="r3-chk r4-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
            </>
          )}>
          {M.el}
        </R15Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки if + return · shart ? A : B · shart && teg · 0 tuzog'i; профиль ученика из S9 (store.r15Own; без
// него — профиль Kodi): курсор жмёт «+100» дважды (появляется «Boy!») и «Qalqon». Мост к массивам и map.
// =============================================================================
const E1_ROLES = [['ret', '#FA4F28'], ['tern', '#7B5CD6'], ['and', '#0FA38E'], ['zero', '#B45309']];
const E1_DEF = { a: 'shield ? "Qalqon: bor" : "Qalqon: yo\'q"', b: 'coins >= 200 && <b>Boy!</b>' };
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const mine = store.get('r15Own');
  const nm = (mine && mine.name) || s9Name(store.get('r14Own'));
  const own = mine ? s9Of(nm, mine.a, mine.b, 0) : null;
  const E1_CODE = own && isLive(pj(PF, own)) ? own : s9Of(nm, E1_DEF.a, E1_DEF.b, 0);
  const root = useRef(null);
  const M = useMysh(root);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
  const press = (i) => { M.click(); pressDom(root, i); };
  const demo = useKzDemo({ run: true, spoken, sayNow, say, steps: [
    { act: () => M.go(NTH(0), 0.5, 0.55, { hand: true }), wait: M.slow + 200 },
    { act: () => press(0), wait: 900 },
    { act: () => press(0), wait: 1100 },
    { act: () => M.go(NTH(1), 0.5, 0.55, { hand: true }), wait: M.slow + 200 },
    { act: () => press(1), wait: 900 },
    { act: () => M.hide(), wait: 200 },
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
          <R15Duo code={E1_CODE} path={PF} b={pj(PF, E1_CODE)} bkey="e1" react cls="r12-e1 ms-root" croot={root} ed={{ hl: [S9_LN.a, S9_LN.b] }}>
            {M.el}
          </R15Duo>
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
  { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's8', code: 'LEVEL-3', Comp: S8 },
  { id: 's9', code: 'LEVEL-4', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
