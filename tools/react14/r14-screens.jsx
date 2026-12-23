// =============================================================================
// ЭКРАНЫ УРОКА 14 «useState — часть 2». Проект — движок курса (rxProject, tools/rxengine; с Урока 13 — useState, перерисовка,
// панель Components; с Урока 14 — очередь обновлений rows.queue для ленты «Navbat»). Курсор показа — tools/mysh: в окне страницы
// подъезжает и нажимает кнопку сайта, кнопки урока не нажимает. Логика (файлы, нажатия без экрана, причины) — r14-logic.jsx.
// Общие помощники (курсор, окно кода и Chrome, счёт нажатий и перерисовок, поле) — как в Уроке 13.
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
function R14Duo({ code, ed, b, bkey, under, before, foot, cls, tabs, cur, croot, react, tab0, quiet, flash, count, onPress, children }) {
  const own = useRef(null);
  const root = croot || own;
  const first = tab0 || (react ? 'components' : 'console');
  const [tab, setTab] = useState(b && b.rt ? 'console' : first);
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
        <RxEditor code={code} tabs={tabs || ['App.jsx', PF]} cur={cur || PF} {...e2} cls={'r4-tight r12-ed' + (e2.cls ? ' ' + e2.cls : '')} />
        {under || null}
      </div>
      <div className={'r12-right' + (quiet ? ' is-quiet' : '')}>
        <RxChrome key={bkey} b={b} css={R14_CSS} dev devTab={tab} onDevTab={setTab} react={react} flash={flash} onEv={onEv} cls="r12-br" empty={!b} />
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
// S1. КРЮЧОК — бонус с двумя setCoins(coins + 10). Ученик жмёт дважды: 110, потом 120 — каждый раз только десять. Загадка.
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [n, setN] = useState(solved ? 2 : 0);
  const cnt = useRef(solved ? 2 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useKzDemo({ run: !solved, spoken, sayNow, say, steps: [{ say: [{ text: c.say[1], pose: 'think' }] }] });
  const canGo = useAdvanceGate(solved || n >= 2, spoken);
  const onPress = () => {
    if (cnt.current >= 2) return;
    cnt.current += 1;
    setN(cnt.current);
    if (cnt.current === 2) {
      put({ done: true });
      log({ screenId: 's1', type: 'hook-double-set', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
      sayNow(c.say[2], 'think');
    }
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={n >= 2 ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={n >= 2 ? c.askDone : c.ask} />
        <R14Duo code={S1_CODE} b={pj(PF, S1_CODE)} bkey="s1" react onPress={onPress} cls={'r14-s1' + (n < 2 ? ' r12-tap' : '')} ed={{ hl: [7, 8] }} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «НЕСКОЛЬКО HOLAT» — name ("Kodi"), coins (100), shield (false); плашки типов; курсор жмёт «Robo bo'lish» и «+5» —
// каждая кнопка меняет своё; в Components три строки State.
// =============================================================================
function R14Types({ on }) {
  const pick = usePick();
  const t = C.s2.types;
  return (
    <div className={'r14-types' + (on ? ' is-on' : '')} translate="no">
      <span className="r14-type is-s"><code>"Kodi"</code><small>{pick(t.str)}</small></span>
      <span className="r14-type is-n"><code>100</code><small>{pick(t.num)}</small></span>
      <span className="r14-type is-b"><code>false</code><small>{pick(t.bool)}</small></span>
    </div>
  );
}
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [types, setTypes] = useState(solved);
  const root = useRef(null);
  const M = useMysh(root);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const press = (i) => { M.click(); pressDom(root, i); };
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setTypes(true); }, wait: 500 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => M.go(NTH(0), 0.5, 0.55, { hand: true }), wait: M.slow + 200 },
    { act: () => press(0), wait: 1000 },
    { act: () => M.go(NTH(1), 0.5, 0.55, { hand: true }), wait: M.slow + 200 },
    { act: () => press(1), wait: 900 },
    { act: () => M.hide(), wait: 100 },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R14Duo code={S2_CODE} b={pj(PF, S2_CODE)} bkey="s2" react cls="r14-s2 ms-root" croot={root} ed={{ hl: [4, 5, 6] }}
          under={<R14Types on={types} />}>
          {M.el}
        </R14Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОЛЕ — R1 useState(¤) для имени → "Kodi"; R2 для щита → false (0 — успех с пометкой). Проверка — по значению в Components.
// Причины: noQuotes, caseName (R1); strBool, case, isTrue (R2); other, syntax, empty, cyr.
// =============================================================================
function S3({ p }) {
  const pick = usePick();
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? 'false' : '');
  const [shown, setShown] = useState(solved ? S3_R[1].file('false') : null);
  const [stamp, setStamp] = useState(0);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints[r]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const later = useRef([]);
  useEffect(() => () => later.current.forEach(clearTimeout), []);
  const inRef = useRef(null);
  useEffect(() => { if (canTap && inRef.current) inRef.current.focus({ preventScroll: true }); }, [canTap, r]);
  const R = S3_R[r];
  const check = () => {
    if (!canTap) return;
    const v = val.trim();
    const res = s3Check(v, r);
    if (res.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (!res.b) { T.miss(c.no[res.why], sayNow); return; }
    setShown(res.lines); setStamp((k) => k + 1);
    if (res.why !== 'ok' && res.why !== 'okNum') { T.miss(c.no[res.why] || c.no.other, sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true); sayNow(res.why === 'okNum' ? c.okNum : c.ok, 'cheer');
    if (r === 0) {
      later.current.push(setTimeout(() => { setR(1); setVal(''); setShown(null); setOk(false); setStamp((k) => k + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); }, 2800 * ms1()));
    } else {
      put({ done: true });
      log(logOf(T, 's3', 'gap-state-types', { answer: v }));
    }
  };
  const b = shown ? pj(PF, shown) : r === 0 ? null : pj(PF, S3_R[0].file('"Kodi"'));
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: pick(c.ph), enter: check, set: (v) => { setVal(v); if (T.msg) T.setMsg(null); } });
  const lines = ok ? R.file(r === 0 ? '"Kodi"' : val.trim() || 'false') : R.file('¤');
  const edit = ok ? null : (k) => (k === R.line ? slotLine(R.slot, field) : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R14Duo code={lines} b={b} bkey={'s3:' + stamp} flash={stamp} react cls="r14-s3"
          ed={{ edit, dirty: !ok, add: ok ? [R.line] : [] }}
          under={<CheckRow can={canTap} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОКАЗ «ПЕРЕКЛЮЧАТЕЛЬ» — toggle() { setShield(!shield); }; курсор жмёт дважды — в Components false → true → false (полоса
// значений под кодом); потом <p>Qalqon: {shield}</p> — на странице пусто: React не пишет true и false.
// =============================================================================
function R14Flip({ vals }) {
  const pick = usePick();
  return (
    <div className="r14-flip" translate="no">
      <small>{pick(C.s4.flip)}</small>
      {vals.map((v, i) => <span key={i} className="r14-fv">{i ? <i aria-hidden="true">→</i> : null}<code className={v ? 'is-t' : 'is-f'}>{String(v)}</code></span>)}
    </div>
  );
}
function S4({ p }) {
  const c = C.s4;
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [shown, setShown] = useState(solved);
  const [vals, setVals] = useState(solved ? [false, true, false] : [false]);
  const root = useRef(null);
  const M = useMysh(root);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const press = () => { M.click(); pressDom(root, 0); };
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => M.go(NTH(0), 0.5, 0.55, { hand: true }), wait: M.slow + 200 },
    { act: press, wait: 1000 },
    { act: press, wait: 1000 },
    { act: () => { M.hide(); sfx('pop', true); setShown(true); }, wait: 700 },
    { say: [{ text: c.say[1], pose: 'sorry' }] },
    { act: () => put({ done: true }) }
  ] });
  const onPress = ({ next }) => { if (next) setVals((v) => (v.length < 3 ? v.concat([stK(next, 2)]) : v)); };
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = S4_CODE(shown);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R14Duo code={code} b={pj(PF, code)} bkey={'s4:' + shown} flash={shown} react onPress={onPress} cls="r14-s4 ms-root" croot={root}
          ed={{ hl: shown ? [9, lnOf(code, 'Qalqon: {shield}')] : [9], add: shown && !solved ? [lnOf(code, 'Qalqon: {shield}')] : [] }}
          under={<R14Flip vals={vals} />}>
          {M.el}
        </R14Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: два setCoins(coins + 10) и одно нажатие → 110; useState("5") + 1 → «51»; два нажатия
// переключателя от false → false. Верный вариант считает движок; страница открывается после ответа, курсор нажимает.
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
  const [done, setDone] = useState(solved);
  const [msg, setMsg] = useState(null);
  const miss = useRef(0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.ask, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || done, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const CK = useClicker(root, M);
  const Q = S5_R[r];
  const code = twin ? Q.t : Q.a;
  const opts = twin ? Q.ot : Q.oa;
  const seq = (twin && Q.tseq) || Q.seq;
  const b = pj(PF, code);
  const ri = opts.indexOf(keyOf5(b, seq, Q.read));
  const next = () => {
    if (r + 1 >= S5_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null); setOpen(false);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i); sfx('tap', true);
    if (!twin) log({ screenId: 's5', type: 'predict-state-2', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: opts[i], round: r + 1 });
    CK.later(300, () => setOpen(true));
    CK.later(700, () => CK.run(seq, () => {
      if (ok) { sfx('ok', true); sayNow(c.right, 'cheer'); CK.later(2600, next); return; }
      miss.current += 1;
      const m = zwN(c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      CK.later(3800, () => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); setOpen(false); } });
    }));
  };
  const optView = (o) => (Q.read === 'st'
    ? <span className="r13-mini is-st"><code>shield: <b>{o}</b></code></span>
    : <span className="r13-mini"><b>Tanga: {o}</b></span>);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg && ans !== ri} />
        <R14Duo code={code} b={open ? b : null} bkey={'s5:' + r + ':' + twin + ':' + open} react quiet cls="r14-s5 ms-root" croot={root}
          ed={{ hl: Q.read === 'st' ? [7] : r === 1 ? [4, 7] : [7, 8] }}
          under={(
            <div className="r13-predict">
              <div className="r13-act" translate="no"><Icon name="mouse" size={16} /><span>{pick(fillL(c.act, { n: seq.length }))}</span></div>
              <div className="r12-opts r13-opts" translate="no">
                {opts.map((o, i) => (
                  <button key={r + ':' + twin + ':' + i} type="button" data-v={i} disabled={!canTap || ans !== null || done}
                    className={'r12-opt r13-opt' + (ans === i ? (i === ri ? ' is-ok' : ' is-bad') : '') + (ans !== null && i === ri && open ? ' is-right' : '')} onClick={() => choose(i)}>
                    {optView(o)}
                  </button>
                ))}
              </div>
            </div>
          )}>
          {M.el}
        </R14Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОКАЗ «ИЗ СТАРОГО» — лента «Navbat» по очереди движка: два setCoins(coins + 10) просят 110 и 110 — итог 110; два
// setCoins((c) => c + 10) — c = 100 → 110, c = 110 → 120 — итог 120. Разгадка.
// =============================================================================
function R14Queue({ lanes }) {
  const pick = usePick();
  const q = C.s6.q;
  return (
    <div className="r14-queue" translate="no">
      <div className="r14-q-h">{pick(UI.queue)}</div>
      {lanes.map((ln, li) => (
        <div key={li} className={'r14-q-lane' + (ln.items ? ' is-on' : '') + (ln.fade ? ' is-fade' : '')}>
          {(ln.items || [null, null]).map((it, i) => (
            <span key={i} className={'r14-q-card' + (it ? ' is-on is-' + it.kind : '')}>
              <code>{ln.code}</code>
              {it ? (it.kind === 'fn' ? <small>c = {String(it.from)} → <b>{String(it.to)}</b></small> : <small>{pick(q.num)}: <b>{String(it.to)}</b></small>) : <small>…</small>}
            </span>
          ))}
          <span className={'r14-q-res' + (ln.items ? ' is-on' : '')}>{pick(q.res)}: <b>{ln.items ? String(ln.items[ln.items.length - 1].to) : '?'}</b></span>
        </div>
      ))}
    </div>
  );
}
function S6({ p }) {
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 1 : 0);
  const [qa, setQa] = useState(solved ? [{ kind: 'val', from: 100, to: 110 }, { kind: 'val', from: 110, to: 110 }] : null);
  const [qb, setQb] = useState(solved ? [{ kind: 'fn', from: 100, to: 110 }, { kind: 'fn', from: 110, to: 120 }] : null);
  const root = useRef(null);
  const M = useMysh(root);
  const aDone = useRef(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const pressA = () => { if (aDone.current) return; aDone.current = true; M.click(); pressDom(root, 0); };
  useAt(!solved, [[900, () => M.go(NTH(0), 0.5, 0.55, { hand: true })], [1900, pressA]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: pressA, wait: 600 },
    { act: () => { M.hide(); sfx('pop', true); setSt(1); }, wait: 800 },
    { act: () => M.go(NTH(0), 0.5, 0.55, { hand: true }), wait: M.slow + 200 },
    { act: () => { M.click(); pressDom(root, 0); }, wait: 1100 },
    { act: () => M.hide(), wait: 100 },
    { say: [{ text: c.say[1], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const onPress = ({ rows }) => { const q = (rows.queue || []).map((x) => ({ kind: x.kind, from: x.from, to: x.to })); if (st === 0) setQa(q); else setQb(q); };
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = st ? S6_B : S1_CODE;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R14Duo code={code} b={pj(PF, code)} bkey={'s6:' + st} flash={st} react onPress={onPress} cls="r14-s6 ms-root" croot={root}
          ed={{ hl: [7, 8], add: st && !solved ? [7, 8] : [] }}
          under={<R14Queue lanes={[{ code: 'coins + 10', items: qa, fade: st === 1 }, { code: '(c) => c + 10', items: st ? qb : null }]} />}>
          {M.el}
        </R14Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. ПОЛЕ — R1 setCoins(¤) в двух строках бонуса (вторая повторяет поле) → (c) => c + 10, нажатие — 120; R2 setShield(¤) →
// (s) => !s, два нажатия — true, false; !shield — успех с пометкой. Причины: noArrow, old, str, noFn (R1); stuck, noArrow2 (R2).
// =============================================================================
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? '(s) => !s' : '');
  const [shown, setShown] = useState(solved ? S7_R[1].file('(s) => !s') : null);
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
  const R = S7_R[r];
  const check = () => {
    if (!canTap) return;
    const v = val.trim();
    const res = s7Check(v, r);
    if (res.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (!res.b) { T.miss(c.no[res.why], sayNow); return; }
    setShown(res.lines); setStamp((k) => k + 1);
    const fin = () => {
      setBusy(false);
      if (res.why !== 'ok' && res.why !== 'okBang') { T.miss(c.no[res.why] || c.no.other, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true); sayNow(res.why === 'okBang' ? c.okBang : c.ok, 'cheer');
      if (r === 0) {
        CK.later(2800, () => { setR(1); setVal(''); setShown(null); setOk(false); setStamp((k) => k + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
      } else {
        put({ done: true });
        log(logOf(T, 's7', 'gap-set-fn', { answer: v }));
      }
    };
    if (!isLive(res.b)) { fin(); return; }
    setBusy(true);
    CK.run(r === 0 ? [0] : [0, 0], fin);
  };
  const b = shown ? pj(PF, shown) : pj(PF, R.file(r === 0 ? 'coins' : 'shield'));
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: pick(c.ph), enter: check, set: (v) => { setVal(v); if (T.msg) T.setMsg(null); } });
  const lines = ok ? R.file(val.trim().replace(/;$/, '')) : R.file('¤');
  const edit = ok ? null : (k) => {
    if (k === R.line) return slotLine(R.slot, field);
    if (R.copy && k === R.copy) return <span className="r14-copy"><RxLine t={'    setCoins(' + (val.trim() || '…') + ');'} /></span>;
    return null;
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R14Duo code={lines} b={b} bkey={'s7:' + r + ':' + stamp} flash={stamp} react cls="r14-s7 ms-root" croot={root}
          ed={{ edit, dirty: !ok, add: ok ? [R.line].concat(R.copy ? [R.copy] : []) : [] }}
          under={<CheckRow can={canTap} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} />}>
          {M.el}
        </R14Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — R1 useState(Kodi) (белая страница); R2 setShield(shield) — курсор жмёт «Qalqon» дважды, в Components false;
// R3 useState("100") — курсор жмёт «+1», «1001» (нажатие на строку «+1» — elsewhere). Сначала строка, потом верная правка из трёх.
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
  const R = S8_R[r];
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
  const b = pj(PF, code);
  useEffect(() => { if (!solved && phase === 'line' && R.seq.length) CK.later(900, () => CK.run(R.seq)); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const onLine = (n) => {
    if (!canTap || phase !== 'line') return;
    sfx('tap', true);
    if (n === R.line) { T.hit(); setPhase('fix'); setTryF(null); return; }
    T.miss(n === R.elsewhere ? c.no.elsewhere : c.no.below, sayNow);
  };
  const onFix = (i) => {
    if (!canTap || phase !== 'fix') return;
    const f = R.fixes[i];
    if (!f.ok) {
      setTryF(i); setStamp((s) => s + 1); T.miss(c.no.fix, sayNow);
      if (f.seq) CK.later(700, () => CK.run(f.seq));
      return;
    }
    T.hit(); sfx('ok', true); setTryF(null); setPhase('run'); setStamp((s) => s + 1);
    const after = () => {
      setPhase('ok'); sayNow(c.ok, 'cheer');
      CK.later(2600, () => {
        if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-state-2')); return; }
        setR(r + 1); setPhase('line'); setStamp((s) => s + 1); T.setMsg(null); if (T.lad.clear) T.lad.clear();
        sayNow(c.ask, 'think');
      });
    };
    if (R.seq.length) CK.later(400, () => CK.run(R.seq, after)); else CK.later(500, after);
  };
  const tap = { on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: phase === 'fix' ? R.line : null, onLine };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !!T.msg} />
        <R14Duo code={code} b={b} bkey={'s8:' + r + ':' + stamp} flash={fixed} react cls="r14-s8 ms-root" croot={root}
          ed={{ tap, add: phase === 'ok' || phase === 'run' ? [R.line] : [] }}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes r13-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}>
                  <span className="r5-fixln">{o.t.map((t, j) => <RxLine key={j} t={t.trim()} />)}</span>
                </button>
              ))}
            </div>
          ) : null}>
          {M.el}
        </R14Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЙ ПРОФИЛЬ — три поля: имя в useState(¤), аргумент трёх строк «Super bonus» (одно поле, строки повторяют), строка
// переключателя. После «Saqlash» курсор жмёт «Super bonus» и дважды «Qalqon». Чек-лист: имя — текст · бонус +15 · щит переключается.
// =============================================================================
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const [f, setF] = useState(solved ? rec.f : { a: '', b: '', c: '' });
  const [res, setRes] = useState(solved ? s9Check(rec.f.a, rec.f.b, rec.f.c) : null);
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
    const r0 = s9Check(f.a, f.b, f.c);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (!r0.b) { T.miss(c.no[r0.why], sayNow); return; }
    setRes(r0); setStamp((s) => s + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why], sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      const ff = { a: f.a.trim(), b: f.b.trim(), c: f.c.trim() };
      put({ done: true, f: ff }); store.set('r14Own', ff);
      log(logOf(T, 's9', 'own-profile', { answer: ff, artifact: { type: 'react-usestate-2' } }));
      sayNow(c.ok, 'cheer');
      CK.later(500, () => celebrate());
    };
    if (!isLive(r0.b)) { fin(); return; }
    setBusy(true);
    CK.later(300, () => CK.run([0, 1, 1], fin));
  };
  useCtrlS(canTap, save);
  const inp = (key, ph, w) => fieldOf({ val: f[key], can: canTap, bad: !!T.msg, w, ph: pick(ph), dv: 'in-' + key, label: key, enter: save,
    set: (v) => { setF((o) => Object.assign({}, o, { [key]: v })); if (T.msg) T.setMsg(null); } });
  const bTxt = f.b.trim().replace(/;$/, '') || '…';
  const lines = ok ? s9Of(f.a.trim(), f.b.trim().replace(/;$/, ''), f.c.trim()) : s9Of('¤', '¤', '¤');
  const edit = ok ? null : (n) => {
    if (n === S9_LN.a) return slotLine('  const [name, setName] = useState(¤);', inp('a', c.ph1, 7));
    if (n === S9_LN.b) return slotLine('    setCoins(¤);', inp('b', c.ph2, 13));
    if (n === S9_LN.b2 || n === S9_LN.b3) return <span className="r14-copy"><RxLine t={'    setCoins(' + bTxt + ');'} /></span>;
    if (n === S9_LN.c) return slotLine('  function toggle() { ¤ }', inp('c', c.ph3, 18));
    return null;
  };
  const b = res ? res.b : null;
  const chk = res && res.chk ? res.chk : {};
  const live = [!!chk.name, !!chk.bonus, !!chk.shield];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R14Duo code={lines} b={b} bkey={'s9:' + stamp} flash={stamp} react cls="r14-s9 ms-root" croot={root}
          ed={{ edit, dirty: !ok, add: ok ? [S9_LN.a, S9_LN.b, S9_LN.b2, S9_LN.b3, S9_LN.c] : [] }}
          under={(
            <>
              <div className="r3-row r5-row">
                <SaveBtn can={canTap} onSave={save} />
                {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no"><RxLine t={'useState("Ali")'} /><RxLine t="(c) => c + 5" /><RxLine t="setShield(!shield);" /></span> : null}
              </div>
              <ul className="r3-chk r4-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
            </>
          )}>
          {M.el}
        </R14Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки bir nechta holat · "matn" / false / 100 · !qiymat · (c) => c + 10; профиль: курсор жмёт «Super bonus»
// (100 → 115); код — профиль ученика из S9 (store.r14Own), без него — профиль Kodi. Мост к условному рендерингу.
// =============================================================================
const E1_ROLES = [['many', '#FA4F28'], ['types', '#7B5CD6'], ['bang', '#0FA38E'], ['fn', '#B45309']];
const E1_DEF = { a: '"Kodi"', b: '(c) => c + 5', c: 'setShield(!shield);' };
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const mine = store.get('r14Own') || E1_DEF;
  const own = s9Of(mine.a, String(mine.b).replace(/;$/, ''), mine.c);
  const E1_CODE = isLive(pj(PF, own)) ? own : s9Of(E1_DEF.a, E1_DEF.b, E1_DEF.c);
  const root = useRef(null);
  const M = useMysh(root);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
  const demo = useKzDemo({ run: true, spoken, sayNow, say, steps: [
    { act: () => M.go(NTH(0), 0.5, 0.55, { hand: true }), wait: M.slow + 200 },
    { act: () => { M.click(); pressDom(root, 0); }, wait: 900 },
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
          <R14Duo code={E1_CODE} b={pj(PF, E1_CODE)} bkey="e1" react cls="r12-e1 ms-root" croot={root} ed={{ hl: [4, 5, 6, 8, 12] }}>
            {M.el}
          </R14Duo>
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
  { id: 's3', code: 'LEVEL-1', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: S4 },
  { id: 's5', code: 'PREDICT', Comp: S5 },
  { id: 's6', code: 'SHOW', Comp: S6 },
  { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's8', code: 'LEVEL-3', Comp: S8 },
  { id: 's9', code: 'LEVEL-4', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
