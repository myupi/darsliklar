// =============================================================================
// ЭКРАНЫ УРОКА 18 «Input и useState». Проект — движок курса (rxProject, tools/rxengine; с Урока 18 — поле ввода: в поле
// страницы можно печатать, onChange на каждую букву, поле без onChange не печатается). Курсор показа — tools/mysh: подъезжает
// к полю страницы и печатает по букве, кнопки урока не нажимает. Под окном Chrome — счёт onChange и перерисовок.
// Логика (файлы, печать без экрана, причины) — r18-logic.jsx.
// =============================================================================

// ── Поле страницы и курсор-печатник ──────────────────────────────────────────
const IN = '.rx-pg input';
const pageIn = (root) => root.current && root.current.querySelector(IN);
// Текст в поле страницы — как при печати: значение и событие input (его слушает React).
function setPage(root, v) {
  const el = pageIn(root);
  if (!el) return;
  el.focus({ preventScroll: true });
  const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  set.call(el, v);
  el.dispatchEvent(new Event('input', { bubbles: true }));
}
function useTyper(root, M) {
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  // Курсор подъезжает к полю, щёлкает и печатает text по букве; erase — стирает n букв с конца.
  const go = (body, after) => {
    let t = 150;
    later(t, () => M.go(IN, 0.2, 0.5)); t += 950;
    later(t, () => { M.click(); const el = pageIn(root); if (el) el.focus({ preventScroll: true }); }); t += 380;
    t = body(t);
    later(t + 250, () => { M.hide(); if (after) after(); });
  };
  const type = (text, after, step) => go((t0) => {
    let t = t0;
    for (const ch of String(text)) { later(t, () => { const el = pageIn(root); if (el) setPage(root, el.value + ch); }); t += step || 300; }
    return t;
  }, after);
  const erase = (n, after, step) => go((t0) => {
    let t = t0;
    for (let i = 0; i < n; i++) { later(t, () => { const el = pageIn(root); if (el) setPage(root, el.value.slice(0, -1)); }); t += step || 450; }
    return t;
  }, after);
  return { later, type, erase, stop: () => { tm.current.forEach(clearTimeout); tm.current = []; } };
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

// ── Окно кода и окно Chrome со счётом onChange и перерисовок ─────────────────
function R18Count({ c, r }) {
  const pick = usePick();
  return (
    <div className="r13-cnt" translate="no">
      <span className="r13-cnt-i"><span>onChange</span><b key={'c' + c} className={c ? '' : 'is-0'}>{c}</b></span>
      <span key={'r' + r} className={'r13-cnt-i is-r' + (r ? ' is-on' : '')}>{pick(fillL(UI.redrawn, { n: r }))}</span>
    </div>
  );
}
function R18Duo({ code, ed, b, bkey, under, before, foot, cls, croot, tab0, quiet, flash, onPress, children }) {
  const own = useRef(null);
  const root = croot || own;
  const first = tab0 || 'components';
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
    <div className={'kz-scene r3-duo r12-duo r13-duo r18-duo' + (cls ? ' ' + cls : '')} ref={root}>
      <div className="r3-col r12-c">
        {before || null}
        <RxEditor code={code} tabs={[AF]} cur={AF} {...e2} cls={'r4-tight r12-ed' + (e2.cls ? ' ' + e2.cls : '')} />
        {under || null}
      </div>
      <div className={'r12-right' + (quiet ? ' is-quiet' : '')}>
        <RxChrome key={bkey} b={b} css={R18_CSS} dev devTab={tab} onDevTab={setTab} react flash={flash} onEv={onEv} cls="r12-br" empty={!b} />
        <R18Count c={n.c} r={n.r} />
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
      {show ? <span className="r5-sample" translate="no">{[].concat(sample).map((t, i) => <span key={i} className="r18-sl"><RxLine t={t} /></span>)}</span> : null}
    </div>
  );
};
const fieldOf = (o) => (
  <input ref={o.inRef} className={'rx-in' + (o.bad ? ' is-bad' : '')} value={o.val} disabled={!o.can} placeholder={o.ph || ''} size={Math.max(o.w || 6, o.val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={o.label || 'code'} data-v={o.dv || 'in'}
    onChange={(e) => o.set(e.target.value.slice(0, 90))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); o.enter(); } }} />
);

// =============================================================================
// S1. КРЮЧОК — поле «Ism» с value={name} без onChange: ученик печатает, а буквы не появляются; в консоли — предупреждение React.
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [tried, setTried] = useState(solved);
  const root = useRef(null);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }, { text: c.say[1], pose: 'think' }]);
  const canTap = useCanAnswer(spoken) && !tried;
  const canR = useRef(false);
  canR.current = canTap;
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    const h = (e) => {
      if (!canR.current || tm.current || !e.target || !e.target.closest || !e.target.closest(IN)) return;
      tm.current = setTimeout(() => {
        setTried(true); put({ done: true }); sfx('soft', true);
        log({ screenId: 's1', type: 'hook-frozen-input', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
        sayNow(c.say[2], 'think');
      }, 1100 * ms1());
    };
    el.addEventListener('keydown', h, true);
    el.addEventListener('input', h, true);
    return () => { el.removeEventListener('keydown', h, true); el.removeEventListener('input', h, true); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const canGo = useAdvanceGate(solved || tried, spoken);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={tried ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={tried ? c.askDone : c.ask} />
        <R18Duo code={S1_APP} b={pj(S1_APP)} bkey="s1" croot={root} cls={'r18-s1' + (canTap ? ' is-try' : '')} tab0="console" ed={{ hl: [lnOf(S1_APP, 'value={name}')] }} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ — handleChange и onChange; курсор печатает «Robo»: поле и приветствие растут по букве, в Components — State.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 1 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const TY = useTyper(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setPh(1), wait: 700 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => TY.type('Robo', null, 700), wait: 300 },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = ph ? S2_APP : S1_APP;
  const hl = ph ? [6, 7, 8, lnOf(S2_APP, A_ON)] : [lnOf(S1_APP, 'value={name}')];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R18Duo code={code} b={pj(code)} bkey={'s2:' + ph} flash={ph} croot={root} cls="r18-s2 ms-root" ed={{ hl, add: ph && !solved ? hl : [] }}>
          {M.el}
        </R18Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОЛЕ — R1 атрибут обработчика целиком (onChange={handleChange}; onInput — засчитан с пометкой; called, lower, quoted,
// frozen); R2 setName(¤) → event.target.value (noTarget, noValue, same, eName, byHand, wholeEv). После проверки курсор
// печатает «Ali» в поле страницы, итог — после печати; скрытая проверка — «Zarina».
// =============================================================================
function S3({ p }) {
  const pick = usePick();
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? S3_R[1].sample : '');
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
  const TY = useTyper(root, M);
  const inRef = useRef(null);
  useEffect(() => { if (canTap && inRef.current) inRef.current.focus({ preventScroll: true }); }, [canTap, r]);
  const R = S3_R[r];
  const check = () => {
    if (!canTap) return;
    const v = val.trim();
    const r0 = s3Check(v, r);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (!r0.b) { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
    setRes(r0); setStamp((k) => k + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok' && r0.why !== 'okInput') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true); sayNow(r0.why === 'okInput' ? c.okInput : c.ok, 'cheer');
      if (r === 0) {
        TY.later(3200, () => { setR(1); setVal(''); setRes(null); setOk(false); setStamp((k) => k + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
      } else {
        put({ done: true });
        log(logOf(T, 's3', 'gap-onchange', { answer: v }));
      }
    };
    if (!isLive(r0.b)) { fin(); return; }
    setBusy(true);
    TY.later(400, () => TY.type(R.text, fin, 320));
  };
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: pick(c.ph[r]), enter: check, set: (v) => { setVal(v); if (T.msg) T.setMsg(null); } });
  const code = ok || busy ? R.file(val.trim()) : R.file('¤');
  const edit = ok || busy ? null : (k) => (k === R.line ? slotLine(R.slot, field) : null);
  const b = res ? res.b : pj(R.file(r === 0 ? '' : ''));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R18Duo code={code} b={b} bkey={'s3:' + r + ':' + stamp} flash={stamp} croot={root} cls="r18-s3 ms-root" tab0="console"
          ed={{ edit, dirty: !ok && !busy, add: ok ? [R.line] : [] }}
          under={<CheckRow can={canTap} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} />}>
          {M.el}
        </R18Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОКАЗ «Стрелкой» — handleChange переезжает внутрь onChange: (e) => setName(e.target.value); курсор печатает «Zap».
// =============================================================================
function S4({ p }) {
  const c = C.s4;
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 1 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const TY = useTyper(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[1800, () => setPh(1)]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setPh(1), wait: 300 },
    { act: () => TY.type('Zap', null, 450), wait: 3400 },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = ph ? S4_APP : S2_APP;
  const hl = ph ? [lnOf(S4_APP, A_ARROW)] : [6, 7, 8, lnOf(S2_APP, A_ON)];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R18Duo code={code} b={pj(code)} bkey={'s4:' + ph} flash={ph} croot={root} cls="r18-s4 ms-root" ed={{ hl, add: ph && !solved ? hl : [] }}>
          {M.el}
        </R18Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: useState("Kodi") — в поле «Kodi»; напечатали «Ali», {name.length} — 3; без onChange —
// не печатается (близнец: без value, с onChange — печатается). Верный вариант считает движок (kind5); после ответа страница
// открывается, курсор печатает.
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
  const Q = S5_R[r];
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.ask, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || done, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const TY = useTyper(root, M);
  const code = twin ? Q.t : Q.a;
  const text = twin ? Q.textT || Q.text : Q.text;
  const opts = twin ? Q.ot : Q.oa;
  const kind = kind5(code, r, text);
  const ri = opts.indexOf(kind);
  const next = () => {
    if (r + 1 >= S5_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null); setOpen(false);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i); sfx('tap', true);
    if (!twin) log({ screenId: 's5', type: 'predict-input', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: opts[i], round: r + 1 });
    const verdict = () => {
      if (ok) { sfx('ok', true); sayNow(c.right, 'cheer'); TY.later(2800, next); return; }
      miss.current += 1;
      const m = zwN(c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      TY.later(4000, () => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); setOpen(false); } });
    };
    TY.later(400, () => {
      setOpen(true);
      if (text && kind !== 'white') TY.later(300, () => TY.type(text, verdict, 300));
      else verdict();
    });
  };
  const ln = twin ? Q.lineT || Q.line : Q.line;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg && ans !== null && ans !== ri} />
        <R18Duo code={code} b={open ? pj(code) : null} bkey={'s5:' + r + ':' + twin + ':' + open} quiet croot={root} cls="r18-s5 ms-root" tab0="console"
          ed={{ hl: [ln] }}
          under={(
            <div className="r12-opts r13-opts r18-opts" translate="no">
              {opts.map((o, i) => (
                <button key={r + ':' + twin + ':' + i} type="button" data-v={i} disabled={!canTap || ans !== null || done}
                  className={'r12-opt r13-opt' + (ans === i ? (i === ri ? ' is-ok' : ' is-bad') : '') + (ans !== null && i === ri && open ? ' is-right' : '')} onClick={() => choose(i)}>
                  <span className="r18-opt">{pick(c.opts[r][o])}</span>
                </button>
              ))}
            </div>
          )}>
          {M.el}
        </R18Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОКАЗ «Живые подсказки» — счётчик {name.length} / 12 и {name.length > 12 && <p>Juda uzun!</p>}: курсор печатает
// длинное имя — появляется предупреждение; стирает две буквы — исчезает.
// =============================================================================
function S6({ p }) {
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const root = useRef(null);
  const M = useMysh(root);
  const TY = useTyper(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  // Стирание — только после того, как курсор допечатал (речь может кончиться раньше печати).
  const typedR = useRef(false), pendR = useRef(false);
  const erase = () => TY.erase(2, null, 650);
  useAt(!solved, [[900, () => TY.type('Abdurahmonbek', () => { typedR.current = true; if (pendR.current) TY.later(300, erase); }, 330)]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => {}, wait: 900 },
    { act: () => { if (typedR.current) erase(); else pendR.current = true; }, wait: 200 },
    { say: [{ text: c.say[1], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const hl = [lnOf(S6_APP, 'name.length} / 12'), lnOf(S6_APP, 'Juda uzun')];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R18Duo code={S6_APP} b={pj(S6_APP)} bkey="s6" croot={root} cls="r18-s6 ms-root" tab0="elements" ed={{ hl }}>
          {M.el}
        </R18Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. СБОРКА «Laqab» — места сверху вниз: состояние → value → onChange → вывод. Лишние: value="nick" (quoted),
// onChange={setNick(…)} (called), useState(nick) (badStart). Собрано — курсор печатает «Bars».
// =============================================================================
function S7({ p }) {
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [k, setK] = useState(solved ? 4 : 0);
  const [badP, setBadP] = useState(null);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && k < 4 && !busy;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const TY = useTyper(root, M);
  const tap = (pc) => {
    if (!canTap) return;
    sfx('tap', true);
    if (pc.id === S7_ORDER[k]) {
      T.hit(); setBadP(null); setK(k + 1);
      if (k + 1 === 4) {
        setBusy(true);
        TY.later(600, () => TY.type('Bars', () => {
          setBusy(false); setOk(true); sfx('ok', true); sayNow(c.ok, 'cheer'); put({ done: true }); log(logOf(T, 's7', 'build-input'));
        }, 380));
      }
      return;
    }
    setBadP(pc.id); T.miss(c.no[pc.bad && pc.at === S7_ORDER[k] ? pc.bad : 'order'], sayNow);
  };
  const lines = s7Lines(k);
  const nextLn = k < 4 ? S7_LN[S7_ORDER[k]] : 0;
  const edit = (n) => {
    const id = S7_ORDER.find((x) => S7_LN[x] === n);
    if (!id || S7_ORDER.indexOf(id) < k) return null;
    return <span className={'r13-slot' + (n === nextLn ? ' is-next' : '')} />;
  };
  const lit = T.lad.lv >= 3 && k < 4 ? S7_ORDER[k] : null;
  const added = S7_ORDER.slice(0, k).map((id) => S7_LN[id]);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R18Duo code={lines} b={pj(lines)} bkey={'s7:' + k} flash={k} croot={root} cls="r18-s7 ms-root" tab0="console"
          ed={{ edit, add: solved ? [] : added }}
          foot={(
            <div className="r4-pieces r11-pieces r13-pieces r18-pieces" translate="no">
              {S7_P.map((pc) => {
                const used = S7_ORDER.indexOf(pc.id) >= 0 && S7_ORDER.indexOf(pc.id) < k;
                return <button key={pc.id} type="button" data-v={pc.id} className={'r4-piece' + (used ? ' is-used' : '') + (badP === pc.id ? ' is-bad' : '') + (lit === pc.id ? ' is-lit' : '')} disabled={!canTap || used} onClick={() => tap(pc)}><RxLine t={pc.t} /></button>;
              })}
            </div>
          )}>
          {M.el}
        </R18Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — R1 поле без onChange; R2 setName(e.value) — буквы есть, приветствие пустое; R3 поле меняет name, а
// выводится nick. В начале раунда курсор печатает «Ali» — видно поломку; сначала строка, потом верная правка из трёх,
// любая правка проверяется печатью.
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
  const TY = useTyper(root, M);
  useEffect(() => { if (!solved && phase === 'line') TY.later(1300, () => TY.type('Ali', null, 330)); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const fixed = phase === 'ok' || phase === 'done';
  const okF = R.fixes.find((o) => o.ok);
  const code = fixed ? okF.file : tryF != null ? R.fixes[tryF].file : R.broken;
  const onLine = (n) => {
    if (!canTap || phase !== 'line') return;
    sfx('tap', true);
    if (n === R.line) { T.hit(); setPhase('fix'); setTryF(null); return; }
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
      TY.later(2600, () => {
        if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-input')); return; }
        setR(r + 1); setPhase('line'); setStamp((s) => s + 1); T.setMsg(null); if (T.lad.clear) T.lad.clear();
        sayNow(c.ask, 'think');
      });
    };
    if (!isLive(pj(f.file))) { TY.later(500, fin); return; }
    TY.later(500, () => TY.type('Ali', fin, 300));
  };
  const tap = { on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: phase === 'fix' ? R.line : null, onLine };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !busy && !!T.msg} />
        <R18Duo code={code} b={pj(code)} bkey={'s8:' + r + ':' + stamp} flash={fixed} croot={root} cls="r18-s8 ms-root" tab0="console"
          ed={{ tap, add: phase === 'ok' ? [R.line] : [] }}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes r18-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}>
                  <span className="r5-fixln"><span className="r18-sl"><RxLine t={o.t} /></span></span>
                </button>
              ))}
            </div>
          ) : null}>
          {M.el}
        </R18Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЁ ПОЛЕ — карточки «Sevimli o'yin», «Shior», «Parol»: строка состояния, value, onChange, вывод. Проверка — печать
// двух текстов (на экране курсор печатает первый); чек-лист «Yoziladi · Darrov ko'rinadi · Konsol toza».
// =============================================================================
const S9_EMPTY = { a: '', b: '', c: '', d: '' };
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const [ci, setCi] = useState(solved ? rec.ci : 0);
  const cd = S9_CARDS[ci];
  const [f, setF] = useState(solved ? rec.f : S9_EMPTY);
  const [res, setRes] = useState(solved ? s9Check(S9_CARDS[rec.ci], rec.f) : null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const TY = useTyper(root, M);
  const pickCard = (i) => {
    if (!canTap || i === ci) return;
    sfx('tap', true); setCi(i); setF(S9_EMPTY); setRes(null); setStamp((s) => s + 1); T.setMsg(null);
  };
  const save = () => {
    if (!canTap) return;
    const r0 = s9Check(cd, f);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (!r0.b) { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
    setRes(r0); setStamp((s) => s + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      put({ done: true, ci, f: r0.f }); store.set('r18Own', { card: cd.k, f: r0.f });
      log(logOf(T, 's9', 'own-input', { answer: Object.assign({ card: cd.k }, r0.f), artifact: { type: 'react-input' } }));
      sayNow(c.ok, 'cheer');
      TY.later(500, () => celebrate());
    };
    if (!isLive(r0.b)) { fin(); return; }
    setBusy(true);
    TY.later(400, () => TY.type(cd.t1, fin, 300));
  };
  useCtrlS(canTap, save);
  const ln = s9Ln(cd);
  const keys = ['a', 'b', 'c', 'd'];
  const inp = (key, i, w) => fieldOf({ val: f[key], can: canTap, bad: !!T.msg, w, ph: pick(c.ph[i]), dv: 'in-' + key, label: key,
    enter: () => {
      const nx = keys.find((x) => !f[x].trim());
      if (nx && nx !== key) { const el = document.querySelector('[data-v="in-' + nx + '"]'); if (el) { el.focus(); return; } }
      save();
    },
    set: (v) => { setF((o) => Object.assign({}, o, { [key]: v })); if (T.msg) T.setMsg(null); } });
  const nf = ok || busy ? s9Norm(f) : null;
  const lines = nf ? s9Of(cd, nf) : s9Of(cd, { a: '¤', b: '¤', c: '¤', d: '¤' });
  const edit = ok || busy ? null : (n) => {
    if (n === ln.a) return slotLine('  ¤', inp('a', 0, 30));
    if (n === ln.b) return slotLine('        ¤', inp('b', 1, 12));
    if (n === ln.c) return slotLine('        ¤', inp('c', 2, 30));
    if (n === ln.d) return slotLine('      ¤', inp('d', 3, 28));
    return null;
  };
  const b = res ? res.b : null;
  const chk = res && res.chk ? res.chk : {};
  const live = [!!chk.typed, !!chk.shown, !!chk.clean];
  const checks = [c.checks[0], cd.k === 'parol' ? c.checkP : c.checks[1], c.checks[2]];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R18Duo code={lines} b={b} bkey={'s9:' + stamp} flash={stamp} croot={root} cls="r18-s9 ms-root" tab0="console"
          ed={{ edit, dirty: !ok, add: ok ? [ln.a, ln.b, ln.c, ln.d] : [] }}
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
                {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no">{cd.sample.map((t, i) => <span key={i} className="r18-sl"><RxLine t={t} /></span>)}</span> : null}
              </div>
              <ul className="r3-chk r4-chk r18-chk">{checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
            </>
          )}>
          {M.el}
        </R18Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки value + onChange · e.target.value · har harfda qayta chizish · jonli ko'rinish; поле ученика из S9
// (store.r18Own; без него — счётчик S6): курсор печатает, ученик может печатать сам. Мост к Уроку 19.
// =============================================================================
const E1_ROLES = [['pair', '#FA4F28'], ['target', '#7B5CD6'], ['redraw', '#0FA38E'], ['live', '#B45309']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const mine = store.get('r18Own');
  const cd = mine ? S9_CARDS.find((x) => x.k === mine.card) : null;
  const own = cd ? s9Of(cd, mine.f) : null;
  const useOwn = !!(own && isLive(pj(own)));
  const code = useOwn ? own : S6_APP;
  const root = useRef(null);
  const M = useMysh(root);
  const TY = useTyper(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
  useAt(true, [[1200, () => TY.type(useOwn ? cd.t1 : 'Kodi', null, 330)]]);
  const demo = useKzDemo({ run: true, spoken, sayNow, say, steps: [
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { say: [{ text: c.say[2], pose: 'celebrate' }] }
  ] });
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const ln = useOwn ? s9Ln(cd) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo || demo.done} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r12-end r13-end">
          <R18Duo code={code} b={pj(code)} bkey="e1" croot={root} cls="r12-e1 ms-root" tab0="components" ed={{ hl: useOwn ? [ln.b, ln.c] : [lnOf(S6_APP, 'value={name}'), lnOf(S6_APP, A_ARROW)] }}>
            {M.el}
          </R18Duo>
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
