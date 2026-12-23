// =============================================================================
// ЭКРАНЫ УРОКА 19 «Данные от ребёнка к родителю». Проект — движок курса (rxProject, tools/rxengine): файл App.jsx с двумя
// компонентами; кнопки страницы нажимаются по-настоящему (ученик или курсор показа — tools/mysh, кнопки урока курсор не
// нажимает). Под окном Chrome — полоса «Holatlar» (чьё состояние сколько) и путь последнего нажатия: кто нажат →
// чья функция → чьё состояние → кто перерисован. Логика (файлы, нажатия без экрана, причины) — r19-logic.jsx.
// =============================================================================

// ── Курсор показа: нажимает кнопки страницы и печатает в поле ───────────────
const IN = '.rx-pg input';
const BTN = (i) => '.rx-pg .shop > button:nth-of-type(' + (i + 1) + ')';
const pageEl = (root, q) => root.current && root.current.querySelector(q);
function setPage(root, v) {
  const el = pageEl(root, IN);
  if (!el) return;
  el.focus({ preventScroll: true });
  const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  set.call(el, v);
  el.dispatchEvent(new Event('input', { bubbles: true }));
}
function useActor(root, M) {
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  // Кнопки idxs по очереди: курсор подъезжает, щёлкает, кнопка страницы нажимается.
  const press = (idxs, after, gap) => {
    let t = 150;
    idxs.forEach((i) => {
      later(t, () => M.go(BTN(i), 0.5, 0.6, { hand: true })); t += 850;
      later(t, () => { M.click(); const el = pageEl(root, BTN(i)); if (el) el.click(); }); t += gap || 900;
    });
    later(t, () => { M.hide(); if (after) after(); });
  };
  const type = (text, after, step) => {
    let t = 150;
    later(t, () => M.go(IN, 0.2, 0.5)); t += 950;
    later(t, () => { M.click(); const el = pageEl(root, IN); if (el) el.focus({ preventScroll: true }); }); t += 380;
    for (const ch of String(text)) { later(t, () => { const el = pageEl(root, IN); if (el) setPage(root, el.value + ch); }); t += step || 300; }
    later(t + 250, () => { M.hide(); if (after) after(); });
  };
  return { later, press, type, stop: () => { tm.current.forEach(clearTimeout); tm.current = []; } };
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

// ── Полоса под окном Chrome: состояния и путь нажатия ───────────────────────
const instName = (b, id) => { const x = ((b && b.insts) || []).find((y) => y.id === String(id)); return x ? x.name : 'App'; };
function walletsOf(b) {
  if (!isLive(b)) return [];
  const st = b.state || {};
  return (b.insts || []).filter((x) => Object.keys(st).some((k) => k.split(':')[0] === x.id)).map((x) => {
    const k = Object.keys(st).find((y) => y.split(':')[0] === x.id);
    const pr = (b.props && b.props[x.id]) || {};
    return { id: x.id, n: typeof pr.name === 'string' ? pr.name : x.name, v: rxValText(st[k]), app: x.id === 'A' };
  });
}
// Путь нажатия по строкам движка: rows.queue (чьё состояние, было → стало), rows.sub (кто перерисован).
function flowOf(cur, rows, h, fn, arg) {
  if (!rows || errRows(rows).length) return null;
  const by = hixComp(cur, h && h.hix);
  const q = (rows.queue || []).filter((x) => x.from !== x.to);
  const steps = [{ t: fillL(UI.flowClick, { c: by }), k: 'click' }];
  if (!q.length) { steps.push({ t: UI.flowNone, k: 'none' }); return steps; }
  const u = q[q.length - 1];
  const own = instName(cur, u.key.split(':')[0]);
  const d = arg && typeof q[0].from === 'number' && typeof u.to === 'number' ? String(q[0].from - u.to) : '';
  if (own !== by && fn) steps.push({ t: fn + '(' + d + ') → ' + own, k: 'up' });
  steps.push({ t: fillL(UI.flowSet, { o: own, a: rxValText(q[0].from), b: rxValText(u.to) }), k: 'set' });
  const cnt = {};
  (rows.sub || []).forEach((id) => { const n = instName(cur, id); cnt[n] = (cnt[n] || 0) + 1; });
  const l = Object.keys(cnt).map((n) => n + (cnt[n] > 1 ? ' ×' + cnt[n] : '')).join(', ');
  if (l) steps.push({ t: fillL(UI.flowRedraw, { l }), k: 'down' });
  return steps;
}
function R19Bar({ b, fl, flk }) {
  const pick = usePick();
  const ws = walletsOf(b);
  return (
    <div className="r19-bar" translate="no">
      {ws.length ? (
        <div className="r19-ws"><span className="r19-wl">{pick(UI.wallets)}</span>{ws.map((w) => <span key={w.id + ':' + w.v} className={'r19-w' + (w.app ? ' is-app' : '')}><span>{w.n}</span><b>{w.v}</b></span>)}</div>
      ) : null}
      {fl ? (
        <div key={flk} className="r19-fl">
          {fl.map((s, i) => <span key={i} className={'r19-st is-' + s.k} style={{ '--i': i }}>{i ? <i aria-hidden="true">{s.k === 'up' ? '↑' : s.k === 'down' ? '↓' : '→'}</i> : null}<span>{typeof s.t === 'string' ? s.t : pick(s.t)}</span></span>)}
        </div>
      ) : null}
    </div>
  );
}
// Зависшая вкладка: окно Chrome «Page Unresponsive» поверх белой страницы (кнопки окна не нажимаются).
function R19Hang() {
  const pick = usePick();
  return (
    <div className="r19-hang" translate="no">
      <div className="r19-hang-box">
        <b>{pick(UI.hangT)}</b>
        <span>{pick(UI.hangD)}</span>
        <div className="r19-hang-row"><span className="r19-hang-b">{pick(UI.hangA)}</span><span className="r19-hang-b is-main">{pick(UI.hangB)}</span></div>
      </div>
    </div>
  );
}
// Окно кода и окно Chrome. fn — имя функции-props для пути нажатия; tabTo — открыть вкладку DevTools (ключ меняется).
function R19Duo({ code, ed, b, bkey, under, before, foot, cls, croot, tab0, quiet, flash, onPress, fn, arg, tabTo, children }) {
  const own = useRef(null);
  const root = croot || own;
  const first = tab0 || 'console';
  const [tab, setTab] = useState(b && (b.rt || b.overlay) ? 'console' : first);
  const [cur, setCur] = useState(b);
  const [fl, setFl] = useState(null);
  const [flk, setFlk] = useState(0);
  const curR = useRef(b);
  useEffect(() => { setCur(b); curR.current = b; setFl(null); setTab(b && (b.rt || b.overlay) ? 'console' : first); }, [bkey, b]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (tabTo) setTab(tabTo.t); }, [tabTo && tabTo.k]); // eslint-disable-line react-hooks/exhaustive-deps
  const onEv = (rows, h, next) => {
    const was = curR.current;
    const err = rows.some((x) => x.lvl === 'error') || !!(next && next.rt);
    setFl(flowOf(was, rows, h, fn, arg)); setFlk((k) => k + 1);
    if (next) { setCur(next); curR.current = next; }
    if (err) setTab('console');
    if (onPress) onPress({ rows, next, h, text: h && h.el ? String(h.el.textContent || '') : '' });
  };
  const e2 = ed || {};
  useLineInView(root, Math.max(0, ...[].concat(e2.add || [], e2.hl || [])));
  const hang = !!(b && b.hang);
  return (
    <div className={'kz-scene r3-duo r12-duo r13-duo r19-duo' + (cls ? ' ' + cls : '')} ref={root}>
      <div className="r3-col r12-c">
        {before || null}
        <RxEditor code={code} tabs={[AF]} cur={AF} {...e2} cls={'r4-tight r12-ed' + (e2.cls ? ' ' + e2.cls : '')} />
        {under || null}
      </div>
      <div className={'r12-right' + (quiet ? ' is-quiet' : '')}>
        <RxChrome key={bkey} b={b} css={R19_CSS} dev devTab={tab} onDevTab={setTab} react flash={flash} onEv={onEv} cls="r12-br" empty={!b}>
          {hang ? <R19Hang /> : null}
        </RxChrome>
        <R19Bar b={cur} fl={fl} flk={flk} />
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
const shopHl = (lines) => [lnOf(lines, 'onClick='), lnOf(lines, 'function buy'), lnOf(lines, 'name="Qilich"'), lnOf(lines, 'name="Qalqon"'), lnOf(lines, 'name="Kalit"')].filter((n) => n > 0);

// =============================================================================
// S1. КРЮЧОК — у каждой кнопки свой useState: ученик нажимает «Qilich» и «Qalqon», кнопки считают свои монеты, вверху 100.
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [got, setGot] = useState({});
  const [tried, setTried] = useState(solved);
  const [tabTo, setTabTo] = useState(null);
  const root = useRef(null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }, { text: c.say[1], pose: 'think' }]);
  const canTap = useCanAnswer(spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const onPress = ({ text }) => {
    if (tried) return;
    const n = /^Qilich/.test(text) ? 'q' : /^Qalqon/.test(text) ? 'k' : null;
    if (!n) return;
    const g = Object.assign({}, got, { [n]: 1 });
    setGot(g);
    if (g.q && g.k && !tm.current) {
      tm.current = setTimeout(() => {
        setTried(true); put({ done: true }); sfx('soft', true); setTabTo({ t: 'components', k: 1 });
        log({ screenId: 's1', type: 'hook-own-state', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
        sayNow(c.say[2], 'think');
      }, 900 * ms1());
    }
  };
  const canGo = useAdvanceGate(solved || tried, spoken);
  const ln = [lnOf(S1_APP, 'useState(100)'), lnOf(S1_APP, 'setCoins(coins - 50)'), lnOf(S1_APP, 'Tanga:')];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={tried ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={tried ? c.askDone : c.ask} />
        <R19Duo code={S1_APP} b={pj(S1_APP)} bkey="s1" croot={root} cls={'r19-s1' + (canTap && !tried ? ' is-try' : '')} tab0="console" tabTo={tabTo} onPress={onPress} ed={{ hl: ln }} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «Функция в props» — useState только в App, onBuy={buy}; курсор нажимает «Qilich» и «Qalqon»: вверху 50, 0.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 1 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setPh(1), wait: 600 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => A.press([0, 1], null, 1500), wait: 300 },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = ph ? S2_APP : S1_APP;
  const hl = ph ? shopHl(S2_APP) : [lnOf(S1_APP, 'useState(100)')];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R19Duo code={code} b={pj(code)} bkey={'s2:' + ph} flash={ph} croot={root} cls="r19-s2 ms-root" fn="onBuy" ed={{ hl, add: ph && !solved ? hl : [] }}>
          {M.el}
        </R19Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОЛЕ — R1 атрибут первого тега BuyButton целиком (два других повторяют его): onBuy={buy} (called — Too many re-renders,
// nameMismatch, quoted); R2 что вызывает кнопка: onBuy (called — зависшая вкладка, parentName, propsDot, noCall).
// После проверки курсор нажимает «Qilich» и «Qalqon», итог — после нажатий.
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
  const A = useActor(root, M);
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
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true); sayNow(c.ok, 'cheer');
      if (r === 0) {
        A.later(3000, () => { setR(1); setVal(''); setRes(null); setOk(false); setStamp((k) => k + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
      } else {
        put({ done: true });
        log(logOf(T, 's3', 'gap-onbuy', { answer: v }));
      }
    };
    if (!isLive(r0.b)) { fin(); return; }
    setBusy(true);
    A.later(400, () => A.press([0, 1], fin, 900));
  };
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: pick(c.ph[r]), enter: check, set: (v) => { setVal(v); if (T.msg) T.setMsg(null); } });
  const shown = val.trim() || '…';
  const code = ok || busy ? R.file(val.trim()) : R.file(shown);
  const edit = ok || busy ? null : (k) => (k === R.line ? slotLine(R.slot, field) : null);
  const b = res ? res.b : pj(R.base);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R19Duo code={code} b={b} bkey={'s3:' + r + ':' + stamp} flash={stamp} croot={root} cls="r19-s3 ms-root" fn="onBuy"
          ed={{ edit, dirty: !ok && !busy, add: ok ? [R.line] : [] }}
          under={<CheckRow can={canTap} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} />}>
          {M.el}
        </R19Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: свой useState в кнопке — вверху 100 (близнец onBuy — 50); onBuy и нажатие — 50
// (близнец «() => onBuy» — 100); onBuy() в кнопке — вкладка зависла (близнец «() => onBuy()» — 50). Верный — kind4; после
// ответа страница открывается, курсор нажимает.
// =============================================================================
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const log = useLog();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [twin, setTwin] = useState(false);
  const [ans, setAns] = useState(null);
  const [open, setOpen] = useState(solved);
  const [done, setDone] = useState(solved);
  const [msg, setMsg] = useState(null);
  const miss = useRef(0);
  const Q = S4_R[r];
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.ask, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || done, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const code = twin ? Q.t : Q.a;
  const presses = twin ? Q.pt : Q.pa;
  const opts = twin ? Q.ot : Q.oa;
  const kind = kind4(code, presses);
  const ri = opts.indexOf(kind);
  const next = () => {
    if (r + 1 >= S4_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null); setOpen(false);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i); sfx('tap', true);
    if (!twin) log({ screenId: 's4', type: 'predict-flow', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: opts[i], round: r + 1 });
    const verdict = () => {
      if (ok) { sfx('ok', true); sayNow(c.right, 'cheer'); A.later(2800, next); return; }
      miss.current += 1;
      const m = zwN(c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      A.later(4000, () => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); setOpen(false); } });
    };
    A.later(400, () => {
      setOpen(true);
      if (presses.length && isLive(pj(code))) A.later(500, () => A.press(presses, verdict, 900));
      else A.later(700, verdict);
    });
  };
  const ln = twin ? Q.lineT : Q.line;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg && ans !== null && ans !== ri} />
        <R19Duo code={code} b={open ? pj(code) : null} bkey={'s4:' + r + ':' + twin + ':' + open} quiet croot={root} cls="r19-s4 ms-root" fn="onBuy"
          ed={{ hl: [ln] }}
          under={(
            <div className="r12-opts r13-opts r18-opts" translate="no">
              {opts.map((o, i) => (
                <button key={r + ':' + twin + ':' + i} type="button" data-v={i} disabled={!canTap || ans !== null || done}
                  className={'r12-opt r13-opt' + (ans === i ? (i === ri ? ' is-ok' : ' is-bad') : '') + (ans !== null && i === ri && open ? ' is-right' : '')} onClick={() => choose(i)}>
                  <span className="r18-opt">{pick(c.opts[o])}</span>
                </button>
              ))}
            </div>
          )}>
          {M.el}
        </R19Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПОКАЗ «Значение вверх» — цена вниз props price, вверх — onBuy(price); курсор нажимает «Qilich» (−50) и «Kalit» (−20).
// =============================================================================
function S5({ p }) {
  const c = C.s5;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 2 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[900, () => setPh(1)]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setPh(2), wait: 300 },
    { act: () => A.press([0, 2], null, 1400), wait: 300 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = ph ? S5_APP : S2_APP;
  const hl = ph === 1 ? [13, 14, 15] : ph === 2 ? [lnOf(S5_APP, 'onBuy(price)'), lnOf(S5_APP, 'function buy')] : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R19Duo code={code} b={pj(code)} bkey={'s5:' + Math.min(ph, 1)} flash={ph} croot={root} cls="r19-s5 ms-root" fn="onBuy" arg ed={{ hl, add: ph === 1 && !solved ? [4, 9, 13, 14, 15] : [] }}>
          {M.el}
        </R19Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОКАЗ «Состояние у общего родителя» — поле хранит query у себя: курсор печатает «Ro», список пуст; query в App:
// «Ro» — и список видит.
// =============================================================================
function S6({ p }) {
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 1 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  // Порядок: первая печать (поле хранит своё) → смена кода → вторая печать; при быстрой речи шаги ждут друг друга.
  const sq = useRef({ done1: false, want1: false, ph1: false, want2: false });
  const type2 = () => A.later(500, () => A.type('Ro', null, 650));
  const toPh1 = () => { sq.current.ph1 = true; setPh(1); if (sq.current.want2) type2(); };
  useAt(!solved, [[900, () => A.type('Ro', () => { sq.current.done1 = true; if (sq.current.want1) A.later(300, toPh1); }, 600)]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sq.current.want1 = true; if (sq.current.done1) toPh1(); }, wait: 600 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => { sq.current.want2 = true; if (sq.current.ph1) type2(); }, wait: 300 },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = ph ? S6_APP : S6_OWN;
  const hl = ph ? [lnOf(S6_APP, 'const [query'), lnOf(S6_APP, '<SearchBox value'), lnOf(S6_APP, '<HeroList query')] : [lnOf(S6_OWN, 'const [query')];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R19Duo code={code} b={pj(code)} bkey={'s6:' + ph} flash={ph} croot={root} cls="r19-s6 ms-root" fn="onChange" ed={{ hl, add: ph && !solved ? hl : [] }}>
          {M.el}
        </R19Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. ПОЛЕ — R1 что вызывает поле в SearchBox: onChange(e.target.value) (setQuery, noValue, target, noCall, same); R2 имя
// props у HeroList: query (otherName, whole). После проверки курсор печатает «Ro», скрыто — «Zap».
// =============================================================================
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? S7_R[1].sample : '');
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
  const R = S7_R[r];
  const check = () => {
    if (!canTap) return;
    const v = val.trim();
    const r0 = s7Check(v, r);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (!r0.b) { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
    setRes(r0); setStamp((k) => k + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true); sayNow(c.ok, 'cheer');
      if (r === 0) {
        A.later(3000, () => { setR(1); setVal(''); setRes(null); setOk(false); setStamp((k) => k + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
      } else {
        put({ done: true });
        log(logOf(T, 's7', 'gap-lift', { answer: v }));
      }
    };
    if (!isLive(r0.b)) { fin(); return; }
    setBusy(true);
    A.later(400, () => A.type('Ro', fin, 380));
  };
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: pick(c.ph[r]), enter: check, set: (v) => { setVal(v); if (T.msg) T.setMsg(null); } });
  const code = ok || busy ? R.file(val.trim()) : R.file(r === 0 ? '…' : 'q');
  const edit = ok || busy ? null : (k) => (k === R.line ? slotLine(R.slot, field) : null);
  const b = res ? res.b : pj(R.base);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R19Duo code={code} b={b} bkey={'s7:' + r + ':' + stamp} flash={stamp} croot={root} cls="r19-s7 ms-root" fn="onChange"
          ed={{ edit, dirty: !ok && !busy, add: ok ? [R.line] : [], hl: ok || busy ? [] : [R.line] }}
          under={<CheckRow can={canTap} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} />}>
          {M.el}
        </R19Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — R1 свой useState в кнопке (вверху 100); R2 onBuy={buy()} у «Qalqon» (белая страница); R3 «() => onBuy»
// (ничего). В начале раунда курсор нажимает кнопку — видно поломку; сначала строка, потом верная правка из трёх.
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
  useEffect(() => { if (!solved && phase === 'line' && isLive(pj(R.broken))) A.later(1300, () => A.press([R.press], null, 700)); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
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
        if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-flow')); return; }
        setR(r + 1); setPhase('line'); setStamp((s) => s + 1); T.setMsg(null); if (T.lad.clear) T.lad.clear();
        sayNow(c.ask, 'think');
      });
    };
    if (!isLive(pj(f.file))) { A.later(500, fin); return; }
    A.later(500, () => A.press([R.press], fin, 900));
  };
  const tap = { on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: phase === 'fix' ? R.lines[R.lines.length - 1] : null, onLine };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !busy && !!T.msg} />
        <R19Duo code={code} b={pj(code)} bkey={'s8:' + r + ':' + stamp} flash={fixed} croot={root} cls="r19-s8 ms-root" fn="onBuy"
          ed={{ tap, add: phase === 'ok' ? [R.lines[0]] : [] }}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes r18-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}>
                  <span className="r5-fixln">{o.t.map((t, j) => <span key={j} className="r18-sl"><RxLine t={t} /></span>)}</span>
                </button>
              ))}
            </div>
          ) : null}>
          {M.el}
        </R19Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЯ ЛАВКА — три места: функция buy в App, props на теге BuyButton (три тега повторяют его), вызов в кнопке. Цены
// 40, 30, 20: курсор нажимает три кнопки — 60, 30, 10; скрыто — другие цены. Чек-лист из четырёх пунктов.
// =============================================================================
const S9_EMPTY = { a: '', b: '', c: '' };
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
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (!r0.b) { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
    setRes(r0); setStamp((s) => s + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      put({ done: true, f: r0.f }); store.set('r19Own', { f: r0.f });
      log(logOf(T, 's9', 'own-shop', { answer: r0.f, artifact: { type: 'react-lift' } }));
      sayNow(c.ok, 'cheer');
      A.later(500, () => celebrate());
    };
    if (!isLive(r0.b)) { fin(); return; }
    setBusy(true);
    A.later(400, () => A.press([0, 1, 2], fin, 850));
  };
  useCtrlS(canTap, save);
  const keys = ['a', 'b', 'c'];
  const inp = (key, i, w) => fieldOf({ val: f[key], can: canTap, bad: !!T.msg, w, ph: pick(c.ph[i]), dv: 'in-' + key, label: key,
    enter: () => {
      const nx = keys.find((x) => !f[x].trim());
      if (nx && nx !== key) { const el = document.querySelector('[data-v="in-' + nx + '"]'); if (el) { el.focus(); return; } }
      save();
    },
    set: (v) => { setF((o) => Object.assign({}, o, { [key]: v })); if (T.msg) T.setMsg(null); } });
  const nf = ok || busy ? s9Norm(f) : null;
  const lines = nf ? s9Of(nf) : s9Of({ a: '¤', b: f.b.trim() || '…', c: '¤' });
  const edit = ok || busy ? null : (n) => {
    if (n === S9_LN.a) return slotLine('  ¤', inp('a', 0, 34));
    if (n === S9_LN.b) return slotLine('      <BuyButton name="Qilich" price={40} ¤ />', inp('b', 1, 12));
    if (n === S9_LN.c) return slotLine('  return <button onClick={¤}>{name}</button>;', inp('c', 2, 16));
    return null;
  };
  const b = res ? res.b : null;
  const chk = res && res.chk ? res.chk : {};
  const live = [!!chk.app, !!chk.prices, !!chk.total, !!chk.noKid];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R19Duo code={lines} b={b} bkey={'s9:' + stamp} flash={stamp} croot={root} cls="r19-s9 ms-root" fn="onBuy" arg
          ed={{ edit, dirty: !ok, add: ok ? [S9_LN.a, S9_LN.b, S9_LN.c] : [] }}
          under={(
            <>
              <div className="r3-row r5-row">
                <SaveBtn can={canTap} onSave={save} />
                {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no">{[S9_SAMPLE.a, S9_SAMPLE.b, S9_SAMPLE.c].map((t, i) => <span key={i} className="r18-sl"><RxLine t={t} /></span>)}</span> : null}
              </div>
              <ul className="r3-chk r4-chk r19-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
            </>
          )}>
          {M.el}
        </R19Duo>
      </Sheet>
    </StageB>
  );
}
const S9_SAMPLE = { a: 'function buy(price) { setCoins((c) => c - price); }', b: 'onBuy={buy}', c: '() => onBuy(price)' };

// =============================================================================
// E1. ВЫВОД — разгадка; плашки props pastga · funksiya props'da · onBuy(price) yuqoriga · holat umumiy otada; лавка ученика
// из S9 (store.r19Own; без неё — лавка S5): курсор нажимает две кнопки. Мост к Уроку 20 «Формы в React».
// =============================================================================
const E1_ROLES = [['down', '#FA4F28'], ['fn', '#7B5CD6'], ['up', '#0FA38E'], ['lift', '#B45309']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const mine = store.get('r19Own');
  const own = mine ? s9Of(mine.f) : null;
  const useOwn = !!(own && isLive(pj(own)));
  const code = useOwn ? own : S5_APP;
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
  useAt(true, [[1200, () => A.press([0, 2], null, 1300)]]);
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
          <R19Duo code={code} b={pj(code)} bkey="e1" croot={root} cls="r12-e1 r19-e1 ms-root" fn="onBuy" arg ed={{ hl: [lnOf(code, 'onClick='), lnOf(code, 'function buy'), lnOf(code, 'name="Qilich"')] }}>
            {M.el}
          </R19Duo>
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
  { id: 's4', code: 'PREDICT', Comp: S4 },
  { id: 's5', code: 'SHOW', Comp: S5 },
  { id: 's6', code: 'SHOW', Comp: S6 },
  { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's8', code: 'LEVEL-3', Comp: S8 },
  { id: 's9', code: 'LEVEL-4', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
