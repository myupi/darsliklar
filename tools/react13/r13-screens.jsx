// =============================================================================
// ЭКРАНЫ УРОКА 13 «useState — часть 1». Проект — движок курса (rxProject, tools/rxengine; с Урока 13 — useState: перерисовка
// по set, панель Components в DevTools, подсветка перерисованного компонента). Курсор показа — tools/mysh: в окне страницы
// подъезжает и нажимает кнопку сайта, кнопки урока не нажимает. Под окном Chrome — счёт нажатий и перерисовок.
// Логика (файлы, нажатия без экрана, причины) — r13-logic.jsx.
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
function R13Duo({ code, ed, b, bkey, under, before, foot, cls, tabs, cur, croot, react, tab0, quiet, flash, count, onPress, children }) {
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
        <RxEditor code={code} tabs={tabs || ['App.jsx', SB]} cur={cur || SB} {...e2} cls={'r4-tight r12-ed' + (e2.cls ? ' ' + e2.cls : '')} />
        {under || null}
      </div>
      <div className={'r12-right' + (quiet ? ' is-quiet' : '')}>
        <RxChrome key={bkey} b={b} css={R13_CSS} dev devTab={tab} onDevTab={setTab} react={react} flash={flash} onEv={onEv} cls="r12-br" empty={!b} />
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
// S1. КРЮЧОК — let coins = 100 внутри компонента, buy уменьшает и пишет в консоль. Ученик нажимает «Qilich» трижды: в консоли
// 50, 0, −50, на странице всё «Tanga: 100», перерисовок 0. Загадка: qutini o'zgartirsak, sahifa o'zi yangilanadimi?
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [n, setN] = useState(solved ? 3 : 0);
  const cnt = useRef(solved ? 3 : 0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const canGo = useAdvanceGate(solved || n >= 3, spoken);
  const onPress = () => {
    if (cnt.current >= 3) return;
    cnt.current += 1;
    setN(cnt.current);
    if (cnt.current === 3) {
      put({ done: true });
      log({ screenId: 's1', type: 'hook-let', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
      sayNow(c.say[1], 'think');
    }
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={n >= 3 ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={n >= 3 ? c.askDone : c.ask} />
        <R13Duo code={S1_CODE} b={pj(SB, S1_CODE)} bkey="s1" onPress={onPress} cls={'r13-s1' + (n < 3 ? ' r12-tap' : '')}
          ed={{ hl: n >= 3 ? [2, 5, 11] : [5, 6] }} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «useState» — import сверху и const [coins, setCoins] = useState(100); в buy — setCoins(coins - 50). Курсор нажимает:
// на странице 50, компонент вспыхивает, в Components — State 100 → 50.
// =============================================================================
const S2_MID = shopOf({ body: ['    coins = coins - 50;', '    console.log(coins);'] });
const S2_SH = [S1_CODE, S2_MID, S2_CODE];
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 2 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[5200, () => setSt((v) => { if (v < 1) sfx('pop', true); return Math.max(v, 1); })]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setSt(2); }, wait: 700 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => M.go(NTH(0), 0.5, 0.55, { hand: true }), wait: M.slow + 200 },
    { act: () => { M.click(); pressDom(root, 0); }, wait: 1100 },
    { act: () => M.hide(), wait: 200 },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = S2_SH[st];
  const ed = st === 0 ? { hl: [2] } : st === 1 ? { add: solved ? [] : [1, 4], hl: [4] } : { add: solved ? [] : [7], hl: [4, 7] };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R13Duo code={code} b={pj(SB, code)} bkey={'s2:' + st} flash={st} react={st > 0} cls="r13-s2 ms-root" croot={root} ed={ed}>
          {M.el}
        </R13Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОЛЕ — R1 const [coins, setCoins] = ¤(100) → useState; R2 строка в buy целиком → setCoins(coins - 50). Проверка: курсор
// нажимает дважды — Tanga 50, потом 0. Причины: case, whole, syntax, other (R1); assign, coinsCall, case, minus, amount, noCall,
// syntax, other (R2); empty, cyr. R2 — поле на всю строку: иначе причины assign и minus недостижимы.
// =============================================================================
function S3({ p }) {
  const pick = usePick();
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? S3_R[1].ans : '');
  const [shown, setShown] = useState(solved ? S3_R[1].file(S3_R[1].ans) : null);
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
  const R = S3_R[r];
  const check = () => {
    if (!canTap) return;
    const v = val.trim();
    const res = s3Check(v, r);
    if (res.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (!res.b) { T.miss(c.no[res.why], sayNow); return; }
    setShown(res.lines); setStamp((k) => k + 1);
    const fin = () => {
      setBusy(false);
      if (res.why !== 'ok') { T.miss(c.no[res.why] || c.no.other, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true); sayNow(c.ok, 'cheer');
      if (r === 0) {
        CK.later(2800, () => { setR(1); setVal(''); setShown(null); setOk(false); setStamp((k) => k + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
      } else {
        put({ done: true });
        log(logOf(T, 's3', 'gap-usestate', { answer: v }));
      }
    };
    if (!isLive(res.b)) { fin(); return; }
    setBusy(true);
    CK.run([0, 0], fin);
  };
  const b = shown ? pj(SB, shown) : r === 0 ? null : pj(SB, shopOf({ body: ['    '] }));
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: pick(r === 0 ? c.ph : c.ph2), enter: check, set: (v) => { setVal(v); if (T.msg) T.setMsg(null); } });
  const lines = ok ? R.file(R.ans) : r === 0 ? shopOf({ box: '  const [coins, setCoins] = ¤(100);' }) : shopOf({ body: ['    ¤'] });
  const edit = ok ? null : (k) => (k === R.line ? slotLine(R.slot, field) : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R13Duo code={lines} b={b} bkey={'s3:' + stamp} flash={stamp} react cls="r13-s3 ms-root" croot={root}
          ed={{ edit, dirty: !ok, add: ok ? [R.line] : [], hl: r === 1 ? [4] : [1] }}
          under={<CheckRow can={canTap} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} />}>
          {M.el}
        </R13Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОКАЗ «ПАРА» — useState(100) → [100, ƒ] → coins и setCoins по порядку; потом имена gold и setGold — работает так же.
// =============================================================================
function R13Pair({ lit, gold, v }) {
  const pick = usePick();
  const c = C.s4;
  const n1 = gold ? 'gold' : 'coins', n2 = gold ? 'setGold' : 'setCoins';
  return (
    <div className="r13-pair" translate="no">
      <code className={'r13-call' + (lit >= 1 ? ' is-on' : '')}>useState(100)</code>
      <span className={'r13-ar' + (lit >= 1 ? ' is-on' : '')} aria-hidden="true">→</span>
      <span className={'r13-tuple' + (lit >= 1 ? ' is-on' : '')}>
        <small className="r13-tlab">{pick(c.pair)}</small>
        <b>[</b><span key={'v' + v} className={'r13-cell is-v' + (lit >= 2 ? ' is-go' : '')}>{v}</span><b>,</b><span className={'r13-cell is-f' + (lit >= 3 ? ' is-go' : '')}>ƒ</span><b>]</b>
      </span>
      <span className={'r13-ar' + (lit >= 2 ? ' is-on' : '')} aria-hidden="true">→</span>
      <span className="r13-boxes">
        <span className={'r13-box is-v' + (lit >= 2 ? ' is-on' : '')}><code key={n1}>{n1}</code><b key={'b' + v}>{v}</b><small>{pick(c.val)}</small></span>
        <span className={'r13-box is-f' + (lit >= 3 ? ' is-on' : '')}><code key={n2}>{n2}</code><b>ƒ</b><small>{pick(c.fn)}</small></span>
      </span>
    </div>
  );
}
const S4_GOLD = goldOf(S2_CODE);
function S4({ p }) {
  const c = C.s4;
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [lit, setLit] = useState(solved ? 3 : 0);
  const [gold, setGold] = useState(solved);
  const [v, setV] = useState(solved ? 50 : 100);
  const root = useRef(null);
  const M = useMysh(root);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[1400, () => setLit((v) => Math.max(v, 1))], [4600, () => setLit((v) => Math.max(v, 2))], [7400, () => setLit(3)]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { setLit(3); sfx('pop', true); setGold(true); }, wait: 900 },
    { act: () => M.go(NTH(0), 0.5, 0.55, { hand: true }), wait: M.slow + 200 },
    { act: () => { M.click(); pressDom(root, 0); }, wait: 900 },
    { act: () => M.hide(), wait: 100 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = gold ? S4_GOLD : S2_CODE;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R13Duo code={code} b={pj(SB, code)} bkey={'s4:' + gold} flash={gold} react onPress={({ next }) => { if (next) setV(stOf(next)); }} cls="r13-s4 ms-root" croot={root}
          ed={{ hl: [4], add: gold && !solved ? [4, 7, 12] : [] }}
          under={<R13Pair lit={lit} gold={gold} v={v} />}>
          {M.el}
        </R13Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: R1 setCoins(coins - 10) и 2 нажатия → 80; R2 useState(5) → «Tanga: 5»; R3 coins = 0 →
// ошибка в консоли, страница прежняя. Верный вариант считает движок; страница открывается после ответа, курсор нажимает.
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
  const b = pj(SB, code);
  const ri = opts.indexOf(keyOf5(b, Q.n));
  const next = () => {
    if (r + 1 >= S5_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null); setOpen(false);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i); sfx('tap', true);
    if (!twin) log({ screenId: 's5', type: 'predict-state', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: opts[i], round: r + 1 });
    CK.later(300, () => setOpen(true));
    CK.later(700, () => CK.run(Array.from({ length: Q.n }, () => 0), () => {
      if (ok) { sfx('ok', true); sayNow(c.right, 'cheer'); CK.later(2600, next); return; }
      miss.current += 1;
      const m = zwN(c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      CK.later(3800, () => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); setOpen(false); } });
    }));
  };
  const optView = (o) => {
    if (o === 'w') return <span className="r13-mini is-w">{pick(c.white)}</span>;
    const err = /!$/.test(o);
    return <span className="r13-mini"><b>Tanga: {o.replace('!', '')}</b>{err ? <i>{pick(c.err)}</i> : null}</span>;
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg && ans !== ri} />
        <R13Duo code={code} b={open ? b : null} bkey={'s5:' + r + ':' + twin + ':' + open} react quiet cls="r13-s5 ms-root" croot={root}
          ed={{ hl: r === 1 ? [4] : [7] }}
          under={(
            <div className="r13-predict">
              <div className="r13-act" translate="no"><Icon name="mouse" size={16} /><span>{pick(c.act[r])}</span></div>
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
        </R13Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОКАЗ «ПЕРЕРИСОВКА» — курсор нажимает трижды; лента: при каждом set функция ShopButton() выполняется снова, useState отдаёт
// новое значение (100, 50, 0, −50), счётчик «Qayta chizildi: 3 marta». Ниже — let coins = 100: каждый раз снова 100. Разгадка.
// =============================================================================
function R13Tape({ vals, letOn }) {
  const pick = usePick();
  const t = C.s6.t;
  const cols = [0, 1, 2, 3];
  return (
    <div className="r13-tape" translate="no">
      <span />
      {cols.map((i) => <span key={i} className={'r13-th' + (i < vals.length ? ' is-on' : '')}>{i ? pick(fillL(t.click, { n: i })) : pick(t.open)}<small>ShopButton()</small></span>)}
      <code className="r13-rl">useState(100)</code>
      {cols.map((i) => <span key={i} className={'r13-tv is-s' + (i < vals.length ? ' is-on' : '')}>{i < vals.length ? vals[i] : ''}</span>)}
      <code className={'r13-rl is-let' + (letOn ? ' is-on' : '')}>let coins = 100</code>
      {cols.map((i) => <span key={i} className={'r13-tv is-l' + (letOn && i < vals.length ? ' is-on' : '')}>{letOn && i < vals.length ? '100' : ''}</span>)}
    </div>
  );
}
function S6({ p }) {
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [vals, setVals] = useState(solved ? [100, 50, 0, -50] : [100]);
  const [letOn, setLetOn] = useState(solved);
  const root = useRef(null);
  const M = useMysh(root);
  const CK = useClicker(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[700, () => CK.run([0, 0, 0])]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { M.hide(); setLetOn(true); sfx('pop', true); }, wait: 500 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const onPress = ({ next }) => { if (next) setVals((v) => (v.length < 4 ? v.concat([stOf(next)]) : v)); };
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R13Duo code={S2_CODE} b={pj(SB, S2_CODE)} bkey="s6" react onPress={onPress} cls="r13-s6 ms-root" croot={root}
          ed={{ hl: [4, 7] }}
          under={<R13Tape vals={vals} letOn={letOn} />}>
          {M.el}
        </R13Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. СБОРКА — LikeButton из кусочков по местам сверху вниз: import → useState(0) → addLike → кнопка → <p>{likes}</p>.
// Лишние: likes = likes + 1 (assign), useState(likes) (badStart), onClick={addLike()} (called). Страница растёт по готовым
// строкам; в конце курсор нажимает трижды — 3.
// =============================================================================
function S7({ p }) {
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [k, setK] = useState(solved ? 5 : 0);
  const [badP, setBadP] = useState(null);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && k < 5 && !busy;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const CK = useClicker(root, M);
  const tap = (pc) => {
    if (!canTap) return;
    sfx('tap', true);
    if (pc.id === S7_ORDER[k]) {
      T.hit(); setBadP(null); setK(k + 1);
      if (k + 1 === 5) {
        setBusy(true);
        CK.later(500, () => CK.run([0, 0, 0], () => {
          setBusy(false); setOk(true); sfx('ok', true); sayNow(c.ok, 'cheer'); put({ done: true }); log(logOf(T, 's7', 'build-usestate'));
        }));
      }
      return;
    }
    setBadP(pc.id); T.miss(c.no[pc.bad || 'order'], sayNow);
  };
  const lines = s7Lines(k);
  const nextLn = k < 5 ? LIKE_SLOTS[S7_ORDER[k]] : 0;
  const edit = (n) => {
    const id = S7_ORDER.find((x) => LIKE_SLOTS[x] === n);
    if (!id || S7_ORDER.indexOf(id) < k) return null;
    return <span className={'r13-slot' + (n === nextLn ? ' is-next' : '')} />;
  };
  const lit = T.lad.lv >= 3 && k < 5 ? S7_ORDER[k] : null;
  const added = S7_ORDER.slice(0, k).map((id) => LIKE_SLOTS[id]);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R13Duo code={lines} b={pj(LB, lines)} bkey={'s7:' + k} flash={k} react cls="r13-s7 ms-root" croot={root} tabs={['App.jsx', LB]} cur={LB}
          ed={{ edit, add: solved ? [] : added }}
          foot={(
            <div className="r4-pieces r11-pieces r13-pieces" translate="no">
              {S7_P.map((pc) => {
                const used = S7_ORDER.indexOf(pc.id) >= 0 && S7_ORDER.indexOf(pc.id) < k;
                return <button key={pc.id} type="button" data-v={pc.id} className={'r4-piece' + (used ? ' is-used' : '') + (badP === pc.id ? ' is-bad' : '') + (lit === pc.id ? ' is-lit' : '')} disabled={!canTap || used} onClick={() => tap(pc)}><RxLine t={pc.t} /></button>;
              })}
            </div>
          )}>
          {M.el}
        </R13Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — R1 нет import (белая страница, строка-пустышка); R2 likes++ (TypeError при нажатии — курсор нажимает сам);
// R3 useState внутри addLike (белая страница, ReferenceError на строке {likes} — нажатие на неё: elsewhere). Сначала строка,
// потом верная правка из трёх; неверная показывает свою страницу (R3: <p>0</p> — курсор нажимает, Invalid hook call).
// =============================================================================
function S8({ p }) {
  const pick = usePick();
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
  const b = pj(LB, code);
  useEffect(() => { if (!solved && phase === 'line' && R.clicks) CK.later(900, () => CK.run([0])); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const onLine = (n) => {
    if (!canTap || phase !== 'line') return;
    sfx('tap', true);
    if (n === R.line) { T.hit(); setPhase('fix'); setTryF(null); return; }
    T.miss(n === R.elsewhere ? c.no[R.why || 'elsewhere'] : c.no.below, sayNow);
  };
  const onFix = (i) => {
    if (!canTap || phase !== 'fix') return;
    const f = R.fixes[i];
    if (!f.ok) {
      setTryF(i); setStamp((s) => s + 1); T.miss(c.no.fix, sayNow);
      if (f.clicks) CK.later(700, () => CK.run([0]));
      return;
    }
    T.hit(); sfx('ok', true); setTryF(null); setPhase('run'); setStamp((s) => s + 1);
    CK.later(400, () => CK.run([0], () => {
      setPhase('ok'); sayNow(c.ok, 'cheer');
      CK.later(2600, () => {
        if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-usestate')); return; }
        setR(r + 1); setPhase('line'); setStamp((s) => s + 1); T.setMsg(null); if (T.lad.clear) T.lad.clear();
        sayNow(c.ask, 'think');
      });
    }));
  };
  const ghostOn = R.ghost && !fixed && tryF == null;
  const edit = (n) => {
    if (!ghostOn || n !== 1) return null;
    if (phase === 'line') return <button type="button" data-v="l1" className="r6-ghost" disabled={!canTap} onClick={() => onLine(1)}>{pick(c.ghost)}</button>;
    return <span className="r6-ghost is-pick">{pick(c.ghost)}</span>;
  };
  const tap = { on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: phase === 'fix' ? R.line : null, onLine };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !!T.msg} />
        <R13Duo code={code} b={b} bkey={'s8:' + r + ':' + stamp} flash={fixed} react cls="r13-s8 ms-root" croot={root} tabs={['App.jsx', LB]} cur={LB}
          ed={{ tap, edit, add: phase === 'ok' || phase === 'run' ? (r === 2 ? [4] : [R.line]) : [] }}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes r13-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}>
                  <span className="r5-fixln">{o.t.map((t, j) => <RxLine key={j} t={t.trim() ? t.replace(/^ {6}/, '') : t} />)}</span>
                </button>
              ))}
            </div>
          ) : null}>
          {M.el}
        </R13Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЙ СЧЁТЧИК — карточки «Sakrash» (+1 с 0), «Jon» (−1 с 3), «Tanga yomg'iri» (+10 с 0). Три поля: начало в useState(¤),
// строка обработчика, вывод в <p>. После «Saqlash» курсор нажимает трижды; сверка с образцом карточки. Чек-лист из трёх пунктов.
// =============================================================================
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const [ci, setCi] = useState(solved ? rec.ci : 0);
  const cd = S9_CARDS[ci];
  const [f, setF] = useState(solved ? rec.f : { a: '', b: '', c: '' });
  const [res, setRes] = useState(solved ? s9Check(S9_CARDS[rec.ci], rec.f.a, rec.f.b, rec.f.c) : null);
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
  const pickCard = (i) => {
    if (!canTap || i === ci) return;
    sfx('tap', true); setCi(i); setF({ a: '', b: '', c: '' }); setRes(null); setStamp((s) => s + 1); T.setMsg(null);
  };
  const save = () => {
    if (!canTap) return;
    const r0 = s9Check(cd, f.a, f.b, f.c);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (!r0.b) { T.miss(c.no[r0.why], sayNow); return; }
    setRes(r0); setStamp((s) => s + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why], sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      const ff = { a: f.a.trim(), b: f.b.trim(), c: f.c.trim() };
      put({ done: true, ci, f: ff }); store.set('r13Own', { card: cd.k, f: ff });
      log(logOf(T, 's9', 'own-usestate', { answer: Object.assign({ card: cd.k }, ff), artifact: { type: 'react-usestate' } }));
      sayNow(c.ok, 'cheer');
      CK.later(500, () => celebrate());
    };
    if (!isLive(r0.b)) { fin(); return; }
    setBusy(true);
    CK.later(300, () => CK.run([0, 0, 0], fin));
  };
  useCtrlS(canTap, save);
  const inp = (key, ph, w) => fieldOf({ val: f[key], can: canTap, bad: !!T.msg, w, ph: pick(ph), dv: 'in-' + key, label: key, enter: save,
    set: (v) => { setF((o) => Object.assign({}, o, { [key]: v })); if (T.msg) T.setMsg(null); } });
  const lines = ok ? s9Of(cd, f.a.trim(), f.b.trim(), f.c.trim()) : s9Of(cd, '¤', '¤', '¤');
  const edit = ok ? null : (n) => {
    if (n === S9_LN.a) return slotLine('  const [' + cd.v + ', ' + cd.set + '] = useState(¤);', inp('a', c.ph1, 6));
    if (n === S9_LN.b) return slotLine('  function ' + cd.fn + '() { ¤ }', inp('b', c.ph2, 20));
    if (n === S9_LN.c) return slotLine('      <p>' + cd.lab + ': ¤</p>', inp('c', c.ph3, 8));
    return null;
  };
  const b = res ? res.b : null;
  const chk = res && res.chk ? res.chk : {};
  const live = [!!chk.start, !!chk.set, !!chk.shown];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R13Duo code={lines} b={b} bkey={'s9:' + stamp} flash={stamp} react cls="r13-s9 ms-root" croot={root} tabs={['App.jsx', s9Path(cd)]} cur={s9Path(cd)}
          ed={{ edit, dirty: !ok, add: ok ? [S9_LN.a, S9_LN.b, S9_LN.c] : [] }}
          before={(
            <div className="r13-cards" translate="no">
              {S9_CARDS.map((x, i) => (
                <button key={x.k} type="button" data-v={'card-' + x.k} className={'r13-card' + (i === ci ? ' is-on' : '')} disabled={!canTap && i !== ci} onClick={() => pickCard(i)}>
                  <b>{pick(c.cards[x.k].t)}</b><small>{pick(c.cards[x.k].d)}</small>
                </button>
              ))}
            </div>
          )}
          under={(
            <>
              <div className="r3-row r5-row">
                <SaveBtn can={canTap} onSave={save} />
                {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no"><RxLine t={'useState(' + cd.start + ')'} /><RxLine t={s9Want(cd)} /><RxLine t={'{' + cd.v + '}'} /></span> : null}
              </div>
              <ul className="r3-chk r4-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
            </>
          )}>
          {M.el}
        </R13Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки holat (state) · [qiymat, setQiymat] · qayta chizish · faqat set orqali; лавка: курсор покупает
// меч — на странице 50, компонент вспыхивает. Мост к части 2.
// =============================================================================
const E1_ROLES = [['state', '#FA4F28'], ['pair', '#7B5CD6'], ['redraw', '#0FA38E'], ['set', '#B45309']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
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
          <R13Duo code={S2_CODE} b={pj(SB, S2_CODE)} bkey="e1" react cls="r12-e1 ms-root" croot={root} ed={{ hl: [1, 4, 7] }}>
            {M.el}
          </R13Duo>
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
  { id: 'dt', code: 'SHOW', Comp: SDt },
  { id: 's2', code: 'SHOW', Comp: S2 },
  { id: 's3', code: 'LEVEL-1', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: S4 },
  { id: 's5', code: 'PREDICT', Comp: S5 },
  { id: 's6', code: 'SHOW', Comp: S6 },
  { id: 'pk', code: 'SHOW', Comp: SPk },
  { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's8', code: 'LEVEL-3', Comp: S8 },
  { id: 's9', code: 'LEVEL-4', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
