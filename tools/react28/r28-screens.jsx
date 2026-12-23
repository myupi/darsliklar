// =============================================================================
// ЭКРАНЫ УРОКА 28 «Загрузка и ошибки». Проект «Kodi Run» — движок курса (rxProject): main.jsx со StrictMode и App.jsx
// (заголовок в App, список — компонент Guests). Под окном Chrome — переключатель «Internet: tez / sekin / yo'q» и
// «Sahifani yangilash»: режим сети — API_NET.mode (rx-api.jsx), страница открывается заново в выбранном режиме.
// Курсор показа (tools/mysh) жмёт переключатель, обновление и кнопки страницы; кнопки урока не жмёт. Логика — r28-logic.jsx.
// =============================================================================
const R28_CSS = [
  '.app { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 4px 2px; }',
  'h1 { margin: 0; font-size: 24px; }',
  '.app > p { margin: 0; color: #4B5563; font-size: 15px; }',
  '.guests { margin: 0; padding-left: 20px; columns: 2; column-gap: 26px; font-size: 13.5px; line-height: 1.5; }',
  '.err { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 10px 14px; border-radius: 10px; background: #FFF5F1; }',
  '.err p { margin: 0; color: #9A3412; font-weight: 600; font-size: 15px; }',
  '.err button { padding: 6px 14px; border: 0; border-radius: 8px; background: #FA4F28; color: #fff; font-weight: 700; font-size: 13px; cursor: pointer; }',
  '.news { display: flex; flex-direction: column; gap: 6px; width: 100%; }',
  '.card { width: 100%; box-sizing: border-box; padding: 7px 12px; border-radius: 10px; background: #fff; box-shadow: 0 1px 0 #E5E7EB, 0 0 0 1px #E5E7EB; }',
  '.card h3 { margin: 0 0 3px; font-size: 13.5px; }',
  '.card p { margin: 0; font-size: 12px; color: #4B5563; display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }'
].join('\n');
const filePath = (t) => 'src › ' + t;
const NET_L = { fast: 'netFast', slow: 'netSlow', off: 'netOff' };
const netL = (m) => (m === 'retry' ? UI.retryRun : UI[NET_L[m] || 'netFast']);

// ── Курсор показа: кнопки страницы по тексту, вещи сцены по селектору ─────────────────────────────────────
const SPD = { n: { mv: 750, gap: 320 }, f: { mv: 420, gap: 180 } };
let MS_N = 0;
function useActor(root, M) {
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const mark = (a) => {
    if (!root.current) return null;
    let el = null;
    if (a.indexOf('S:') === 0) el = root.current.querySelector(a.slice(2));
    else {
      const want = rxTr(a.slice(2)).toLowerCase();
      el = [...root.current.querySelectorAll('.rx-pg button, .rx-pg a')].find((x) => x.textContent.trim().toLowerCase() === want) || null;
    }
    if (!el) return null;
    const id = 'm' + (++MS_N);
    el.setAttribute('data-ms', id);
    return { el, sel: '[data-ms="' + id + '"]' };
  };
  // f — что сделать вместо щелчка по самой вещи (вещь урока не нажимается: курсор только показывает).
  const one = (a, s, done, f) => {
    let t = 150;
    const L = mark(a);
    if (L) {
      later(t, () => M.go(L.sel, 0.5, 0.55, { hand: true })); t += s.mv;
      later(t, () => { M.click(); if (f) { f(); return; } const el = L.el && L.el.isConnected ? L.el : root.current && root.current.querySelector(L.sel); if (el) el.click(); }); t += s.gap + 500;
    }
    later(t, done);
  };
  const run = (acts, after, fast) => {
    const s = fast ? SPD.f : SPD.n;
    const step = (k) => {
      if (k >= acts.length) { M.hide(); if (after) after(); return; }
      const a = acts[k];
      if (typeof a === 'object') { one(a.a, s, () => step(k + 1), a.f); return; }
      one(a, s, () => step(k + 1));
    };
    step(0);
  };
  return { later, run };
}

// Сеть экрана: переключатель и страница, открытая в своём режиме (pg.mode). Пока экран жив, API_NET.mode — режим
// переключателя: нажатие «Qayta urinish» шлёт запрос с ним.
function useNetPage(init) {
  const [net, setNet0] = useState(init || 'fast');
  const [pg, setPg] = useState({ mode: init || 'fast', n: 0 });
  API_NET.mode = net;
  const setNet = (v) => { API_NET.mode = v; setNet0(v); };
  const reload = () => setPg((o) => ({ mode: API_NET.mode, n: o.n + 1 }));
  return { net, setNet, pg, reload };
}
const WIFI = (m) => (
  <svg viewBox="0 0 24 24" className="r28-wifi" aria-hidden="true">
    <path d="M3 9.5a13 13 0 0 1 18 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity={m === 'fast' ? 1 : 0.25} />
    <path d="M6.5 13a8 8 0 0 1 11 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity={m === 'off' ? 0.25 : 1} />
    <circle cx="12" cy="17" r="1.8" fill="currentColor" opacity={m === 'off' ? 0.35 : 1} />
    {m === 'off' ? <path d="M4 4l16 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /> : null}
  </svg>
);
// Переключатель «Internet: tez / sekin / yo'q» и «Sahifani yangilash». try — что подсветить (режим или reload).
function R28Net({ N, can, tryOn }) {
  const pick = usePick();
  return (
    <div className="r28-net" translate="no">
      <span className="r28-net-l">{pick(UI.net)}:</span>
      <div className="r28-net-chips">
        {['fast', 'slow', 'off'].map((m) => (
          <button key={m} type="button" data-v={'net-' + m} className={'r28-chip is-' + m + (N.net === m ? ' is-on' : '') + (tryOn === m ? ' is-try' : '')} disabled={!can} onClick={() => { sfx('tap', true); N.setNet(m); }}>
            {WIFI(m)}{pick(netL(m))}
          </button>
        ))}
      </div>
      <button type="button" data-v="reload" className={'r28-reload' + (tryOn === 'reload' ? ' is-try' : '')} disabled={!can} onClick={() => { sfx('pop', true); N.reload(); }}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.05-4.95M19 4.5V9h-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        {pick(UI.reload)}
      </button>
    </div>
  );
}
// Таблица прогонов (S4, S7, S9): режим сети — что видно.
function R28Runs({ runs }) {
  const pick = usePick();
  if (!runs || !runs.length) return null;
  return (
    <div className="r28-runs" translate="no">
      <span className="r28-runs-t">{pick(UI.runT)}</span>
      {runs.map((r, i) => (
        <div key={i} className={'r28-run' + (r.ok ? ' is-ok' : ' is-bad')}>
          <i aria-hidden="true" />
          <span className="r28-run-m">{pick(netL(r.mode))}{r.late ? ', ' + pick(UI.late) : ''}</span>
          <span className="r28-run-k">{pick(UI.kinds[r.kind] || UI.kinds.empty)}</span>
        </div>
      ))}
    </div>
  );
}
// Окно кода и окно Chrome с DevTools (Console, Network; react — ещё Components).
function R28Duo({ files, ed, b, bkey, under, side, cls, croot, flash, speed, dev0, react, onPress, children }) {
  const own = useRef(null);
  const root = croot || own;
  const [dt, setDt] = useState(dev0 || 'console');
  const [ns, setNs] = useState(null);
  useEffect(() => { setDt(dev0 || 'console'); setNs(null); }, [bkey, dev0]);
  const onEv = (rows, h, next) => { if (onPress) onPress({ rows, next, h }); };
  const names = Object.keys(files);
  const e2 = ed || {};
  // App в редакторе свёрнута, как в VS Code: номера строк — настоящие.
  const v = rxFold(files[names[0]], ['App']);
  useLineInView(root, v.nums.indexOf(Math.max(0, ...[].concat(e2.hl || [], e2.add || []))) + 1);
  return (
    <div className={'kz-scene r3-duo r12-duo r22-duo r25-duo r28-duo' + (cls ? ' ' + cls : '')} ref={root}>
      <div className="r3-col r12-c">
        <RxEditor code={v.lines} nums={v.nums} tabs={[names[0]]} cur={names[0]} path={filePath(names[0])} {...e2} cls={'r4-tight r22-ed' + (e2.cls ? ' ' + e2.cls : '')} />
        {under || null}
      </div>
      <div className="r12-right is-quiet">
        <RxChrome key={bkey} b={b} css={R28_CSS} dev devTab={dt} onDevTab={setDt} flash={flash} onEv={onEv} cls="r12-br r28-br" empty={!b} speed={speed} react={react}
          net netSel={ns} onNetSel={(i) => setNs(ns === i ? null : i)} />
        {side || null}
      </div>
      {children}
    </div>
  );
}
const appOnly = (lines) => ({ [AF]: lines });
// Редактор сам подъезжает к строке k (номер в показанном, свёрнутом коде).
function useLineInView(root, k) {
  useEffect(() => {
    const box = root.current && root.current.querySelector('.rx-vs-code');
    if (!box || !k) return;
    const el = box.querySelectorAll('.rx-ln')[k - 1];
    if (!el) return;
    const bt = box.getBoundingClientRect(), et = el.getBoundingClientRect();
    if (et.bottom > bt.bottom - 6) box.scrollTop += et.bottom - bt.bottom + 28;
    else if (et.top < bt.top + 4) box.scrollTop -= bt.top - et.top + 12;
  }, [k]); // eslint-disable-line react-hooks/exhaustive-deps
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

// =============================================================================
// S1. КРЮЧОК — страница гостей Урока 27. Ученик ставит «sekin» и обновляет: три секунды пусто; ставит «yo'q» и обновляет:
// пусто навсегда, в консоли красное. Коди: «React сам напишет пользователю» (загадка).
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const N = useNetPage(solved ? 'off' : 'fast');
  const [st, setSt] = useState(solved ? 2 : 0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const canTap = useCanAnswer(spoken) && !solved && st < 2;
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const want = st === 0 ? 'slow' : 'off';
  const reload = () => {
    N.reload();
    const m = API_NET.mode;
    if (st === 0 && m === 'slow') { setSt(0.5); later(3900, () => { sfx('soft', true); setSt(1); sayNow(c.say[1], 'think'); }); }
    if (st === 1 && m === 'off') {
      setSt(1.5);
      later(2600, () => {
        setSt(2); put({ done: true }); sfx('soft', true);
        log({ screenId: 's1', type: 'hook-loading', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
        sayNow(c.say[2], 'think');
      });
    }
  };
  const done = solved || st === 2;
  const canGo = useAdvanceGate(done, spoken);
  const busy = st === 0.5 || st === 1.5;
  const N2 = Object.assign({}, N, { reload });
  const b = buildOf(filesOf(S1_APP), N.pg.mode);
  const ask = done ? c.askDone : st >= 1 ? c.ask2 : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} />
        <R28Duo files={appOnly(S1_APP)} b={b} bkey={'s1:' + N.pg.n} flash={N.pg.n} cls="r28-s1" dev0={st >= 1.5 ? 'console' : 'network'}
          side={<R28Net N={N2} can={canTap && !busy} tryOn={canTap && !busy ? (N.net === want ? 'reload' : want) : null} />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «Загрузка» — useState(true), setLoading(false) в then, if (loading) return «Yuklanmoqda…». Курсор ставит
// «sekin» и обновляет: три секунды надпись, потом список; Components — loading true → false. Помощь 1-2-3.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const N = useNetPage(solved ? 'slow' : 'fast');
  const [ph, setPh] = useState(solved ? 1 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setPh(1); N.reload(); }, wait: 400 },
    { act: () => A.later(600, () => A.run([{ a: 'S:[data-v="net-slow"]', f: () => N.setNet('slow') }, { a: 'S:[data-v="reload"]', f: () => { sfx('pop', true); N.reload(); } }], null, true)), wait: 2600 },
    { say: [{ text: c.say[1], pose: 'think' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const app = ph ? S2_APP : S1_APP;
  const b = buildOf(filesOf(app), N.pg.mode);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R28Duo files={appOnly(app)} b={b} bkey={'s2:' + ph + ':' + N.pg.n} flash={N.pg.n} croot={root} cls="r28-s2 ms-root" dev0="components" react
          ed={{ hl: ph ? S2_HL : [], add: ph && !solved && !demo.done ? S2_HL : [] }}
          side={<R28Net N={N} can={solved || demo.done} />}>
          {M.el}
        </R28Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОКАЗ «Ошибка и catch» — интернета нет: «Yuklanmoqda…» навсегда, в консоли Uncaught AxiosError (загадка разгадана:
// React молчит). Коди добавляет .catch и if (error): «Server javob bermadi». Помощь 1-2-3.
// =============================================================================
function S3({ p }) {
  const c = C.s3;
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const N = useNetPage(solved ? 'off' : 'fast');
  const [ph, setPh] = useState(solved ? 1 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
  useEffect(() => {
    if (solved) return;
    A.later(500, () => A.run([{ a: 'S:[data-v="net-off"]', f: () => N.setNet('off') }, { a: 'S:[data-v="reload"]', f: () => { sfx('pop', true); N.reload(); } }], null, true));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => { sfx('pop', true); setPh(1); N.reload(); }, wait: 1400 },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const app = ph ? S3_APP : S2_APP;
  const b = buildOf(filesOf(app), N.pg.mode);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R28Duo files={appOnly(app)} b={b} bkey={'s3:' + ph + ':' + N.pg.n} flash={N.pg.n} croot={root} cls="r28-s3 ms-root" dev0="console"
          ed={{ hl: ph ? S3_HL : [], add: ph && !solved && !demo.done ? S3_HL : [] }}
          side={<R28Net N={N} can={solved || demo.done} />}>
          {M.el}
        </R28Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОЛЕ — R1 .¤((err) => …) → catch (then — текст ошибки при успехе; error / Catch — «is not a function»);
// R2 if (¤) → loading (!loading, error, setLoading, "loading"). Проверка — три режима сети; скрыто — адрес 404.
// =============================================================================
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const log = useLog();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  useNetPage('fast');
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal2] = useState(solved ? 'loading' : '');
  const [res, setRes] = useState(null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints[r]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const inRef = useRef(null);
  useEffect(() => { if (canTap && inRef.current) inRef.current.focus({ preventScroll: true }); }, [canTap, r]);
  const R = S4_R[r];
  const check = () => {
    if (!canTap) return;
    const r0 = s4Check(val, r);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (r0.why === 'cyr') { T.miss(c.no.cyr, sayNow); return; }
    setRes(r0); setStamp((x) => x + 1); setBusy(true);
    later(r === 1 ? 3900 : 1900, () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      sayNow(c.ok, 'cheer');
      if (r === 0) {
        later(3400, () => { setR(1); setVal2(''); setRes(null); setOk(false); setStamp((x) => x + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
      } else {
        put({ done: true });
        log(logOf(T, 's4', 'gap-catch-loading', { answer: val.trim() }));
      }
    });
  };
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: pick(c.ph[r]), enter: check, set: (v) => { setVal2(v); if (T.msg) T.setMsg(null); } });
  const ln = lnOf(S3_APP, R.at);
  const lines0 = S3_APP.map((x, i) => (i + 1 === ln ? R.line('…') : x));
  const shown = (ok || busy) && res && res.lines ? res.lines : lines0;
  const edit = ok || busy ? null : (k) => (k === ln ? slotLine(R.slot, field) : null);
  const b = res && res.lines ? buildOf(filesOf(res.lines), res.why === 'ok' ? (r === 0 ? 'off' : 'slow') : res.mode) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R28Duo files={appOnly(shown)} b={b} bkey={'s4:' + r + ':' + stamp} flash={stamp} cls="r28-s4" dev0="console"
          ed={{ edit, dirty: !ok && !busy, add: ok ? [ln] : [], hl: ok || busy ? [] : [ln] }}
          under={<CheckRow can={canTap} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} />}
          side={res && !busy ? <R28Runs runs={res.runs} /> : null} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПОКАЗ «finally» — .finally(() => setLoading(false)) вместо двух строк; запрос — в loadUsers (setLoading(true),
// setError(null)); кнопка «Qayta urinish». Курсор: «yo'q» → обновить (ошибка) → «tez» → «Qayta urinish» → список.
// =============================================================================
function S5({ p }) {
  const c = C.s5;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const N = useNetPage(solved ? 'fast' : 'fast');
  const [ph, setPh] = useState(solved ? 2 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setPh(1); N.reload(); }, wait: 300 },
    { say: [{ text: c.say[1], pose: 'think' }] },
    { act: () => { setPh(2); A.later(300, () => A.run([{ a: 'S:[data-v="net-off"]', f: () => N.setNet('off') }, { a: 'S:[data-v="reload"]', f: () => { sfx('pop', true); N.reload(); } },
      { a: 'S:[data-v="net-fast"]', f: () => N.setNet('fast') }, 'B:Qayta urinish'], null, true)); }, wait: 700 },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const app = ph ? S5_APP : S3_APP;
  const b = buildOf(filesOf(app), N.pg.mode);
  const hl = ph === 0 ? [] : ph === 1 ? [S5_HL.fin] : [S5_HL.fn, S5_HL.reset, S5_HL.btn];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R28Duo files={appOnly(app)} b={b} bkey={'s5:' + (ph ? 1 : 0) + ':' + N.pg.n} flash={N.pg.n} croot={root} cls="r28-s5 ms-root" dev0="network"
          ed={{ hl, add: !solved && !demo.done ? hl : [] }}
          side={<R28Net N={N} can={solved || demo.done} />}>
          {M.el}
        </R28Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПРЕДСКАЗАНИЕ — три раунда с близнецами: нет setLoading(false) (вечная загрузка); адрес 404 (catch — текст ошибки;
// после ответа — почему); false только в then и интернета нет (вечная загрузка). Ответ считает движок.
// =============================================================================
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  useNetPage('fast');
  const [r, setR] = useState(solved ? 2 : 0);
  const [twin, setTwin] = useState(false);
  const [ans, setAns] = useState(null);
  const [open, setOpen] = useState(solved);
  const [shown, setShown] = useState(solved);
  const [done, setDone] = useState(solved);
  const [msg, setMsg] = useState(null);
  const miss = useRef(0);
  const Q = twin ? S6_R[r].t : S6_R[r].a;
  const right = useMemo(() => s6Right(Q), [r, twin]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.right : c.ask, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || done, spoken);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const next = () => {
    if (r + 1 >= S6_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null); setOpen(false); setShown(false);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === right;
    setAns(i); sfx('tap', true);
    if (!twin) log({ screenId: 's6', type: 'predict-loading', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: S6_OPTS[i], round: r + 1 });
    setOpen(true);
    later(2400, () => {
      setShown(true);
      if (ok) {
        sfx('ok', true); sayNow(c.right, 'cheer');
        if (S6_R[r].why && !twin) { say(c.why, 'explain'); later(9500, next); } else later(2800, next);
        return;
      }
      miss.current += 1;
      const m = zwN(c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      later(4500, () => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); setOpen(false); setShown(false); } });
    });
  };
  const app = S6_APP[Q.app];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg && ans !== null && ans !== right} />
        <R28Duo files={appOnly(app)} b={open ? buildOf(filesOf(app), Q.mode) : null} bkey={'s6:' + r + ':' + twin + ':' + open} cls="r28-s6" dev0="console"
          ed={{ hl: [lnOf(app, S6_HL[Q.app])] }}
          under={(
            <>
              <div className="r22-act r28-act" translate="no">{WIFI(Q.mode)}{pick(fillL(c.q, { m: netL(Q.mode) }))}</div>
              <div className="r12-opts r13-opts r18-opts" translate="no">
                {S6_OPTS.map((o, i) => (
                  <button key={r + ':' + twin + ':' + i} type="button" data-v={i} disabled={!canTap || ans !== null || done}
                    className={'r12-opt r13-opt' + (ans === i ? (!shown ? ' is-on' : i === right ? ' is-ok' : ' is-bad') : '') + (shown && i === right ? ' is-right' : '')} onClick={() => choose(i)}>
                    <span className="r18-opt">{pick(c.o[o])}</span>
                  </button>
                ))}
              </div>
            </>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. СБОРКА «Три вида» — семь мест по порядку: if (loading) { return …; } if (error) { return …; } return список.
// Лишние: if (users) { (пустой массив — true, вечная загрузка), if (!loading) {. Неверный кусочек ненадолго встаёт;
// в конце — прогон «sekin» и «yo'q».
// =============================================================================
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  useNetPage('fast');
  const good = S7_PIECES.filter((x) => !x.why);
  const [picked, setPicked] = useState(solved ? good.map((x) => x.t) : []);
  const [used, setUsed] = useState(solved ? good.map((x) => x.id) : []);
  const [bad, setBad] = useState(null);
  const [trial, setTrial] = useState(null);
  const [ok, setOk] = useState(solved);
  const [runs, setRuns] = useState(null);
  const [stamp, setStamp] = useState(0);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !trial;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const k = picked.length;
  const full = k >= 7;
  const pickP = (pc) => {
    if (!canTap || full) return;
    sfx('tap', true);
    if (pc.place !== k) { setBad(pc.id); T.miss(pc.place === 6 ? c.no.order : c.no.place, sayNow); return; }
    if (pc.why) {
      setBad(pc.id); setTrial(pc.why); setStamp((s) => s + 1);
      T.miss(c.no[pc.why], sayNow);
      later(5600, () => { setTrial(null); setBad(null); setStamp((s) => s + 1); });
      return;
    }
    T.hit(); setBad(null);
    const np = picked.concat(pc.t);
    setPicked(np); setUsed(used.concat(pc.id));
    if (np.length >= 7) {
      const f = filesOf(s7Lines(np));
      const sl = simRun(f, 'slow', [1000, 3600]).shots.map((x) => x.kind);
      const off = simRun(f, 'off', [1500]).shots[0].kind;
      setOk(true); setStamp((s) => s + 1);
      later(4000, () => {
        setRuns([{ mode: 'slow', kind: sl[0], ok: sl[0] === 'loading' }, { mode: 'slow', kind: sl[1], ok: sl[1] === 'list', late: true }, { mode: 'off', kind: off, ok: off === 'error' }]);
        sfx('ok', true); sayNow(c.ok, 'cheer');
        put({ done: true }); log(logOf(T, 's7', 'build-three-states', { answer: np.join(' ') }));
      });
    }
  };
  const code = trial ? s7Variant(trial) : s7Lines(picked);
  const lnK = S7_LN0 + k;
  const edit = full || trial ? null : (n) => (n === lnK ? slotLine((k < 6 ? S7_IND[k] : '  ') + '¤', <span className="r22-slot" translate="no">{pick(UI.slot)}</span>) : null);
  const left = S7_PIECES.filter((x) => used.indexOf(x.id) < 0);
  const b = trial || full ? buildOf(filesOf(code), 'slow') : null;
  const doneLns = full ? [0, 1, 2, 3, 4, 5, 6].map((i) => S7_LN0 + i) : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R28Duo files={appOnly(code)} b={b} bkey={'s7:' + stamp} flash={stamp} cls="r28-s7" dev0="console"
          ed={{ edit, hl: full || trial ? [] : [lnK], add: doneLns }}
          under={full ? null : (
            <div className="r22-pieces r28-pieces" translate="no">
              {left.map((pc) => <button key={pc.id} type="button" data-v={pc.id} className={'r22-pc' + (bad === pc.id ? ' is-bad' : '')} disabled={!canTap} onClick={() => pickP(pc)}><RxLine t={pc.t} /></button>)}
            </div>
          )}
          side={(
            <>
              <div className="r25-goal" translate="no">{WIFI('slow')}{pick(c.goal)}</div>
              <R28Runs runs={runs} />
            </>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — R1 нет .catch (yo'q — вечная загрузка; пустышка после then), R2 finally ставит true, R3 повтор
// не сбрасывает ошибку (пустышка после setLoading(true); курсор: «tez» и «Qayta urinish»). Сначала строка, потом правка.
// =============================================================================
function S8({ p }) {
  const pick = usePick();
  const c = C.s8;
  const log = useLog();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const R = S8_R[r];
  const N = useNetPage(R.mode);
  const [phase, setPhase] = useState(solved ? 'done' : 'line');
  const [tryF, setTryF] = useState(null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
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
  const app = s8App(R, cur);
  const b = buildOf(filesOf(app), N.pg.mode);
  // R3: страница открыта без интернета — курсор включает «tez» и жмёт «Qayta urinish».
  const retryDemo = (after) => A.later(1800, () => A.run([{ a: 'S:[data-v="net-fast"]', f: () => N.setNet('fast') }, 'B:Qayta urinish'], after, true));
  useEffect(() => { if (R.retry && phase === 'line' && !solved) retryDemo(); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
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
    N.setNet(R.mode); N.reload();
    if (f.ok) setPhase('ok');
    const fin = () => {
      setBusy(false);
      if (!f.ok) { T.miss(c.no.fix, sayNow); return; }
      T.hit(); sfx('ok', true); sayNow(c.ok, 'cheer');
      A.later(2800, () => {
        if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-loading')); return; }
        const nr = r + 1;
        setR(nr); setPhase('line'); setTryF(null); setStamp((s) => s + 1); T.setMsg(null); if (T.lad.clear) T.lad.clear();
        N.setNet(S8_R[nr].mode); N.reload();
        sayNow(c.ask, 'think');
      });
    };
    if (R.retry) { retryDemo(() => A.later(1400, fin)); return; }
    A.later(2600, fin);
  };
  const ghost = R.ghost && !fixed && tryF == null;
  const edit = ghost ? (n) => {
    if (n !== R.ln) return null;
    if (phase === 'line') return <button type="button" data-v={'l' + n} className="r6-ghost" disabled={!canTap} onClick={() => onLine(n)}>{pick(c.ghost)}</button>;
    return <span className="r6-ghost is-pick">{pick(c.ghost)}</span>;
  } : null;
  const tap = { on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: phase === 'fix' && !R.ghost ? R.ln : null, onLine };
  const shownApp = ghost ? app.slice(0, R.ln - 1).concat([''], app.slice(R.ln - 1)) : app;
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !busy && !!T.msg} />
        <R28Duo files={appOnly(shownApp)} b={b} bkey={'s8:' + r + ':' + stamp + ':' + N.pg.n} flash={N.pg.n} croot={root} cls="r28-s8 ms-root" dev0="console"
          ed={{ tap, edit, add: phase === 'ok' ? [R.ln] : [], hl: [] }}
          side={(
            <>
              <div className="r25-goal" translate="no">{WIFI(R.mode)}{pick(c.goal[r])}</div>
              <R28Net N={N} can={false} />
            </>
          )}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes r18-fixes r22-fixes r28-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}>
                  <span className="r5-fixln"><span className="r18-sl"><RxLine t={o.t.trim()} /></span></span>
                </button>
              ))}
            </div>
          ) : null}>
          {M.el}
        </R28Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЙ «Yangiliklar» — шесть мест: начало loading, сброс ошибки в loadPosts, .catch, .finally, условие загрузки, кнопка.
// Проверка — sekin, yo'q, yo'q → tez и «Qayta urinish», адрес с опечаткой. После верного — переключатель свой.
// =============================================================================
const S9_EMPTY = { a: '', b: '', c: '', d: '', e: '', f: '' };
const S9_SAMPLE = ['useState(true)', 'setError(null);', '.catch(…)', '.finally(…)', 'if (loading)', 'onClick={loadPosts}'];
const S9_CHK = ['load', 'err', 'retry', 'clean'];
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const N = useNetPage('slow');
  const [f, setF] = useState(solved ? rec.f : S9_EMPTY);
  const [res, setRes] = useState(solved ? s9Check(rec.f) : null);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, fn) => tm.current.push(setTimeout(fn, ms * ms1()));
  const focusKey = (k) => { const el = document.querySelector('[data-v="in-' + k + '"]'); if (el) el.focus(); };
  // В каком режиме показать страницу после проверки: там, где видно, что не так.
  const show = (why) => (why === 'forever' || why === 'retry' ? 'off' : why === 'then' ? 'fast' : 'slow');
  const save = () => {
    if (!canTap) return;
    const r0 = s9Check(f);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); const nx = S9_NEED.find((x) => !f[x].trim()); if (nx) focusKey(nx); return; }
    if (r0.why === 'cyr') { T.miss(c.no.cyr, sayNow); return; }
    setRes(r0); setBusy(true);
    N.setNet(show(r0.why)); N.reload();
    later(r0.why === 'ok' || r0.why === 'stuck' ? 4000 : 2000, () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      put({ done: true, f: r0.v }); store.set('r28Own', { f: r0.v });
      log(logOf(T, 's9', 'own-loading', { answer: r0.v, artifact: { type: 'react-loading' } }));
      sayNow(c.ok, 'cheer');
      later(500, () => celebrate());
    });
  };
  useCtrlS(canTap, save);
  const inp = (key) => fieldOf({ val: f[key], can: canTap, bad: !!T.msg, w: Math.max(S9_W[key], pick(c.ph[key]).length + 1), ph: pick(c.ph[key]), dv: 'in-' + key, label: key,
    enter: () => { const nx = S9_NEED.find((x) => x !== key && !f[x].trim()); if (nx) { focusKey(nx); return; } save(); },
    set: (v) => { setF((o) => Object.assign({}, o, { [key]: v })); if (T.msg) T.setMsg(null); } });
  const tpl = s9Lines({}, true);
  const showRes = (ok || busy) && res && res.lines;
  const shown = showRes ? res.lines : tpl.map((x) => x.replace(/¤[a-f]/, '…'));
  const edit = ok || busy ? null : (n) => { const m = /¤([a-f])/.exec(tpl[n - 1] || ''); return m ? slotLine(tpl[n - 1].replace('¤' + m[1], '¤'), inp(m[1])) : null; };
  const b = res && res.lines ? buildOf(filesOf(res.lines), N.pg.mode) : null;
  const chk = res && res.checks && !busy ? res.checks : {};
  const addLns = ok ? S9_KEYS.map((k) => lnOf(res.lines, k === 'b' ? 'setError(null)' : k === 'a' ? 'useState(' + res.v.a : k === 'c' ? '.' + res.v.c + '(' : k === 'd' ? '.' + res.v.d + '(' : k === 'e' ? 'if (' + res.v.e : 'onClick={')).filter(Boolean) : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R28Duo files={appOnly(shown)} b={b} bkey={'s9:' + N.pg.n} flash={N.pg.n} cls="r28-s9" dev0="console"
          ed={{ edit, dirty: !ok, add: addLns }}
          under={(
            <div className="r3-row r5-row">
              <SaveBtn can={canTap} onSave={save} />
              {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no">{S9_SAMPLE.map((x, i) => <span key={i} className="r18-sl"><RxLine t={x} /></span>)}</span> : null}
            </div>
          )}
          side={(
            <>
              {ok ? <R28Net N={N} can /> : null}
              <ul className="r3-chk r4-chk r22-chk r28-chk" translate="no">{S9_CHK.map((k) => <li key={k} className={chk[k] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(c.checks[k])}</li>)}</ul>
            </>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки «loading · .catch · .finally · uch holat · qayta urinish»; «Yangiliklar» ученика
// (store.r28Own; без неё — эталон) с переключателем сети. Мост к Уроку 29 «Сайт в интернете: GitHub и Vercel».
// =============================================================================
const E1_ROLES = [['loading', '#FA4F28'], ['catch', '#7B5CD6'], ['finally', '#0FA38E'], ['three', '#B45309'], ['retry', '#2563EB']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const N = useNetPage('slow');
  const mine = store.get('r28Own');
  const own = mine && mine.f ? s9Lines(mine.f) : null;
  const lines = useMemo(() => (own && s9Check(mine.f).why === 'ok' ? own : s9Lines(S9_OK)), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
  const demo = useKzDemo({ run: true, spoken, sayNow, say, steps: [
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { say: [{ text: c.say[2], pose: 'celebrate' }] }
  ] });
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const hl = [lnOf(lines, 'useState(true)'), lnOf(lines, '.catch('), lnOf(lines, '.finally(')];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo || demo.done} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r12-end r13-end">
          <R28Duo files={appOnly(lines)} b={buildOf(filesOf(lines), N.pg.mode)} bkey={'e1:' + N.pg.n} flash={N.pg.n} cls="r12-e1 r22-e1 r25-e1 r28-e1" ed={{ hl }}
            side={<R28Net N={N} can />} />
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
  { id: 'nt', code: 'SHOW', Comp: SNt },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
