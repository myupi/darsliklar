// =============================================================================
// ЭКРАНЫ УРОКА 16 «Массивы и map()». Проект — движок курса (rxProject, tools/rxengine; с Урока 16 — тег как значение: map и
// функция с тегом, key, предупреждения React о key; ключ React у пунктов — как в живом React: при key={номер} галочка «прыгает»).
// Курсор показа — tools/mysh: в окне страницы ставит галочку и жмёт кнопку сайта, кнопки урока не нажимает.
// Логика (файлы, разбор страницы, причины) — r16-logic.jsx. Общие помощники — как в Уроках 13–15.
// =============================================================================

// ── Курсор и нажатия ─────────────────────────────────────────────────────────
const NTH = (i) => '.rx-pg button:nth-of-type(' + (i + 1) + ')';
const pressDom = (root, i) => { const bs = root.current && root.current.querySelectorAll('.rx-pg button'); const el = bs && bs[i]; if (el) el.click(); };
function useClicker(root, M) {
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  return { later, stop: () => { tm.current.forEach(clearTimeout); tm.current = []; } };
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

// ── Окно кода и окно Chrome ───────────────────────────────────────────────────
// tab — вкладка DevTools, которую показ ставит сам (Console — предупреждение о key, Elements — key на странице не виден).
function R16Duo({ code, path, ed, b, bkey, under, before, foot, cls, croot, tab, quiet, flash, children }) {
  const own = useRef(null);
  const root = croot || own;
  const first = tab || 'console';
  const [tb, setTb] = useState(first);
  useEffect(() => { setTb(b && (b.rt || b.overlay) ? 'console' : first); }, [bkey, b, tab]); // eslint-disable-line react-hooks/exhaustive-deps
  const e2 = ed || {};
  useLineInView(root, Math.max(0, ...[].concat(e2.add || [], e2.hl || [])));
  return (
    <div className={'kz-scene r3-duo r12-duo r13-duo' + (cls ? ' ' + cls : '')} ref={root}>
      <div className="r3-col r12-c">
        {before || null}
        <RxEditor code={code} tabs={['App.jsx', path]} cur={path} {...e2} cls={'r4-tight r12-ed' + (e2.cls ? ' ' + e2.cls : '')} />
        {under || null}
      </div>
      <div className={'r12-right' + (quiet ? ' is-quiet' : '')}>
        <RxChrome key={bkey} b={b} css={R16_CSS} dev devTab={tb} onDevTab={setTb} flash={flash} cls="r12-br" empty={!b} />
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
      {show ? <span className="r5-sample" translate="no">{[].concat(sample).map((t, i) => <span key={i} className="r16-sl"><RxLine t={t} /></span>)}</span> : null}
    </div>
  );
};
const fieldOf = (o) => (
  <input ref={o.inRef} className={'rx-in' + (o.bad ? ' is-bad' : '')} value={o.val} disabled={!o.can} placeholder={o.ph || ''} size={Math.max(o.w || 6, o.val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={o.label || 'code'} data-v={o.dv || 'in'}
    onChange={(e) => o.set(e.target.value.slice(0, 90))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); o.enter(); } }} />
);
const R16Tag = ({ text, on }) => { const pick = usePick(); return <span className={'r16-tag' + (on ? ' is-on' : '')} translate="no">{pick(text)}</span>; };

// =============================================================================
// S1. КРЮЧОК — в массиве четыре вещи, а список написан руками; «Saqlash» — страница та же. Загадка про key.
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [saved, setSaved] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const canTap = useCanAnswer(spoken) && !saved;
  const canGo = useAdvanceGate(solved || saved, spoken);
  const save = () => {
    if (!canTap) return;
    setSaved(true); sfx('soft', true); put({ done: true });
    log({ screenId: 's1', type: 'hook-hand-list', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
    sayNow(c.say[1], 'sorry');
    say(c.say[2], 'think');
  };
  useCtrlS(canTap, save);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={saved ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={saved ? c.askDone : c.ask} />
        <R16Duo code={S1_CODE} path={SF} b={pj(SF, saved ? S1_CODE : S1_OLD)} bkey={'s1:' + saved} flash={saved} cls="r16-s1" tab="elements" ed={{ hl: saved ? [8, 9, 10] : [2], dirty: !saved }}
          under={saved ? null : <SaveBtn can={canTap} onSave={save} />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ — функция toLi и {items.map(toLi)}: четыре пункта; потом коротко стрелкой; в консоли — предупреждение о key.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 3 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setPh(1), wait: 1500 },
    { say: [{ text: c.say[1], pose: 'smile' }] },
    { act: () => setPh(2), wait: 1600 },
    { act: () => setPh(3), wait: 600 },
    { say: [{ text: c.say[2], pose: 'think' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = ph === 0 ? S1_CODE : ph === 1 ? S2_A : S2_B;
  const hl = ph === 0 ? [8, 9, 10] : ph === 1 ? [4, 5, 6, 12] : [8];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R16Duo code={code} path={SF} b={pj(SF, code)} bkey={'s2:' + Math.min(ph, 2)} flash={ph} cls="r16-s2" tab={ph >= 3 ? 'console' : 'elements'} ed={{ hl, add: ph === 1 ? [4, 5, 6, 12] : ph === 2 ? [8] : [] }} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОЛЕ — R1 «items.¤(toLi)» → map (forEach, filter, find, Map — свои причины); R2 «(item) => ¤» → <li>{item}</li>
// (noBraces, noLi, block, str, whole). Скрытый прогон — другой массив из пяти вещей.
// =============================================================================
function S3({ p }) {
  const pick = usePick();
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? S3_R[1].sample : '');
  const [res, setRes] = useState(solved ? s3Check(S3_R[1].sample, 1) : null);
  const [stamp, setStamp] = useState(0);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints[r]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const CK = useClicker();
  const inRef = useRef(null);
  useEffect(() => { if (canTap && inRef.current) inRef.current.focus({ preventScroll: true }); }, [canTap, r]);
  const R = S3_R[r];
  const check = () => {
    if (!canTap) return;
    const v = val.trim();
    const r0 = s3Check(v, r);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (r0.b) { setRes(r0); setStamp((k) => k + 1); }
    if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true); sayNow(c.ok, 'cheer');
    if (r === 0) {
      CK.later(2800, () => { setR(1); setVal(''); setRes(null); setOk(false); setStamp((k) => k + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
    } else {
      put({ done: true });
      log(logOf(T, 's3', 'gap-map', { answer: v }));
    }
  };
  const b = res ? res.b : null; // до проверки окно пустое: код с пропуском страницы не даёт
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: pick(c.ph[r]), enter: check, set: (v) => { setVal(v); if (T.msg) T.setMsg(null); } });
  const lines = ok ? R.file(val.trim()) : R.file('¤');
  const edit = ok ? null : (k) => (k === R.line ? slotLine(R.slot, field) : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R16Duo code={lines} path={SF} b={b} bkey={'s3:' + r + ':' + stamp} flash={stamp} cls="r16-s3" tab="elements"
          ed={{ edit, dirty: !ok, add: ok ? [R.line] : [] }}
          under={<CheckRow can={canTap} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОКАЗ «key» — <li key={item}>: предупреждение ушло; Elements — key на странице не виден. Помощь 1-2-3.
// =============================================================================
function S4({ p }) {
  const c = C.s4;
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 2 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[1400, () => setPh(1)]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setPh(2), wait: 900 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = ph === 0 ? S2_B : S4_B;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R16Duo code={code} path={SF} b={pj(SF, code)} bkey={'s4:' + (ph > 0)} flash={ph} cls="r16-s4" tab={ph >= 2 ? 'elements' : 'console'} ed={{ hl: [8], add: ph >= 1 ? [8] : [] }} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: forEach — ничего; стрелка с { } без return — ничего (потом почему); два одинаковых
// key — список и предупреждение. Верный вариант считает движок (kind5).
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
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const Q = S5_R[r];
  const code = twin ? Q.t : Q.a;
  const opts = twin ? Q.ot : Q.oa;
  const kind = kind5(pj(SF, code));
  const ri = opts.findIndex((o) => (S5_K[o] || o) === kind);
  const next = () => {
    if (r + 1 >= S5_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null); setOpen(false);
  };
  const after = () => { if (Q.why) { setMsg(c.why); sayNow(c.why, 'explain'); later(8500, next); } else next(); };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i); sfx('tap', true);
    if (!twin) log({ screenId: 's5', type: 'predict-map', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: opts[i], round: r + 1 });
    later(400, () => {
      setOpen(true);
      if (ok) { sfx('ok', true); sayNow(c.right, 'cheer'); later(2600, after); return; }
      miss.current += 1;
      const m = zwN(c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      later(3800, () => { if (twin) after(); else { setTwin(true); setAns(null); setMsg(null); setOpen(false); } });
    });
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg && ans !== null && ans !== ri} />
        <R16Duo code={code} path={SF} b={open ? pj(SF, code) : null} bkey={'s5:' + r + ':' + twin + ':' + open} quiet cls="r16-s5" tab="console"
          ed={{ hl: [S5_LN, 2] }}
          under={(
            <div className="r12-opts r13-opts r16-opts" translate="no">
              {opts.map((o, i) => (
                <button key={r + ':' + twin + ':' + i} type="button" data-v={i} disabled={!canTap || ans !== null || done}
                  className={'r12-opt r13-opt' + (ans === i ? (i === ri ? ' is-ok' : ' is-bad') : '') + (ans !== null && i === ri && open ? ' is-right' : '')} onClick={() => choose(i)}>
                  <span className="r16-opt">{pick(c.opts[o])}</span>
                </button>
              ))}
            </div>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОКАЗ «Зачем key» — сумка с галочками: key={i} — галочка у щита, «Birinchisini o'chirish» — галочка прыгнула на ключ;
// key={item} — осталась у щита. Разгадка. Код удаления свёрнут. Помощь 1-2-3.
// =============================================================================
function foldDel(lines) {
  const s = lines.indexOf('  function del() {');
  const out = [], nums = [];
  lines.forEach((x, i) => {
    if (i > s && i <= s + 2) return;
    out.push(i === s ? '  function del() {…}' : x); nums.push(i + 1);
  });
  return { lines: out, nums };
}
const CB = (i) => '.rx-pg li:nth-of-type(' + (i + 1) + ') input';
function S6({ p }) {
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [mode, setMode] = useState(solved ? 'item' : 'i');
  const root = useRef(null);
  const M = useMysh(root);
  const tick = (i) => { M.click(); const el = root.current && root.current.querySelector(CB(i)); if (el) el.click(); };
  const run = () => [
    { act: () => M.go(CB(1), 0.5, 0.5, { hand: true }), wait: M.slow + 200 },
    { act: () => tick(1), wait: 900 },
    { act: () => M.go(NTH(0), 0.5, 0.55, { hand: true }), wait: M.slow + 200 },
    { act: () => { M.click(); pressDom(root, 0); }, wait: 1400 },
    { act: () => M.hide(), wait: 200 }
  ];
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [].concat(
    run(),
    [{ say: [{ text: c.say[1], pose: 'sorry' }] }, { act: () => setMode('item'), wait: 1200 }],
    run(),
    [{ say: [{ text: c.say[2], pose: 'smile' }] }, { say: [{ text: c.say[3], pose: 'explain' }] }, { act: () => put({ done: true }) }]
  ) });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const full = bagOf(mode);
  const view = foldDel(full);
  const hl = S6_LN; // подсветка в свёрнутом коде — по настоящему номеру строки
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R16Duo code={view.lines} path={BF} b={pj(BF, full)} bkey={'s6:' + mode} flash={mode} cls="r16-s6 ms-root" croot={root} tab="elements"
          ed={{ hl: [hl], add: mode === 'item' && !solved ? [hl] : [], nums: view.nums }}
          under={<div className="r16-tags"><R16Tag text={c.tagI} on={mode === 'i'} /><R16Tag text={c.tagN} on={mode === 'item'} /></div>}>
          {M.el}
        </R16Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. СБОРКА — список героев из кусочков: <ul>, строка map до «)}», </ul>; лишние — forEach, стрелка с {, key={1}.
// Собрано — массив вырастает до шести героев, список растёт сам.
// =============================================================================
function S7({ p }) {
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [k, setK] = useState(solved ? 8 : 0);
  const [six, setSix] = useState(solved);
  const [badP, setBadP] = useState(null);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && k < 8;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const CK = useClicker();
  const tap = (pc) => {
    if (!canTap) return;
    sfx('tap', true);
    const want = S7_ORDER[k];
    if (pc.id === want) {
      T.hit(); setBadP(null); setK(k + 1);
      if (k + 1 === 8) {
        CK.later(1800, () => {
          setSix(true); setOk(true); sfx('ok', true); sayNow(c.ok, 'cheer'); put({ done: true }); log(logOf(T, 's7', 'build-map'));
        });
      }
      return;
    }
    setBadP(pc.id); T.miss(c.no[pc.bad && pc.at === want ? pc.bad : 'order'], sayNow);
  };
  const lines = k >= 8 ? S7_FULL(six ? HEROES6 : HEROES) : heroesOf(HEROES, s7Rows(k));
  const b = pj(HF, k >= 8 ? lines : S7_BASE);
  const sl = s7Line(k);
  const edit = k >= 8 ? null : (n) => (n === sl ? <><RxLine t={lines[n - 1]} /><span className="r13-slot is-next" /></> : null);
  const lit = T.lad.lv >= 3 && k < 8 ? S7_ORDER[k] : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R16Duo code={lines} path={HF} b={b} bkey={'s7:' + (k >= 8) + ':' + six} flash={k >= 8 ? (six ? 2 : 1) : 0} cls="r16-s7" tab="elements"
          ed={{ edit, hl: k >= 8 ? [] : [sl], add: six && !solved ? [2] : k >= 8 && !solved ? [7, 8, 9] : [] }}
          foot={(
            <div className="r4-pieces r11-pieces r13-pieces r16-pieces" translate="no">
              {S7_P.map((pc) => {
                const ix = S7_ORDER.indexOf(pc.id);
                const used = ix >= 0 && ix < k;
                return <button key={pc.id} type="button" data-v={pc.id} className={'r4-piece' + (used ? ' is-used' : '') + (badP === pc.id ? ' is-bad' : '') + (lit === pc.id ? ' is-lit' : '')} disabled={!canTap || used} onClick={() => tap(pc)}><RxLine t={pc.t} /></button>;
              })}
            </div>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — R1 forEach; R2 стрелка с { } без return; R3 нет key (страница верна, консоль — предупреждение).
// Сначала строка, потом верная правка из трёх; неверная показывает свою страницу и консоль.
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
  const CK = useClicker();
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
    if (!f.ok) { setTryF(i); setStamp((s) => s + 1); T.miss(c.no.fix, sayNow); return; }
    T.hit(); sfx('ok', true); setTryF(null); setPhase('ok'); setStamp((s) => s + 1); sayNow(c.ok, 'cheer');
    CK.later(2800, () => {
      if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-map')); return; }
      const nr = r + 1;
      setR(nr); setPhase('line'); setStamp((s) => s + 1); T.setMsg(null); if (T.lad.clear) T.lad.clear();
      sayNow(S8_R[nr].say ? c.say3 : c.ask, 'think');
    });
  };
  const tap = { on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: phase === 'fix' ? R.line : null, onLine };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !!T.msg} />
        <R16Duo code={code} path={SF} b={pj(SF, code)} bkey={'s8:' + r + ':' + stamp} flash={fixed} cls="r16-s8" tab="console"
          ed={{ tap, add: phase === 'ok' ? [R.line] : [] }}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes r16-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}>
                  <span className="r5-fixln">{o.t.map((t, j) => <span key={j} className="r16-sl"><RxLine t={t.trim()} /></span>)}</span>
                </button>
              ))}
            </div>
          ) : null} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЙ СПИСОК — массив из 3–6 своих вещей, строка map с key и «Jami: {…} ta». Скрытый прогон добавляет вещь.
// Чек-лист: всё из массива · у каждого key · число верное · консоль чистая.
// =============================================================================
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const [f, setF] = useState(solved ? rec.f : { a: '', m: '', c: '' });
  const [res, setRes] = useState(solved ? s9Check(rec.f) : null);
  const [stamp, setStamp] = useState(0);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const CK = useClicker();
  const save = () => {
    if (!canTap) return;
    const r0 = s9Check(f);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (r0.b) { setRes(r0); setStamp((s) => s + 1); }
    if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true);
    put({ done: true, f: r0.f }); store.set('r16Own', r0.f);
    log(logOf(T, 's9', 'own-map', { answer: r0.f, artifact: { type: 'react-list' } }));
    sayNow(c.ok, 'cheer');
    CK.later(500, () => celebrate());
  };
  useCtrlS(canTap, save);
  const inp = (key, ph, w) => fieldOf({ val: f[key], can: canTap, bad: !!T.msg, w, ph: pick(ph), dv: 'in-' + key, label: key, enter: save,
    set: (v) => { setF((o) => Object.assign({}, o, { [key]: v })); if (T.msg) T.setMsg(null); } });
  const nf = ok ? s9Norm(f) : null;
  const lines = ok ? s9Of(nf.a, nf.m, nf.c) : s9Of('¤', '¤', '¤');
  const edit = ok ? null : (n) => {
    if (n === S9_LN.a) return slotLine('  const items = [¤];', inp('a', c.ph[0], 20));
    if (n === S9_LN.m) return slotLine('        {¤}', inp('m', c.ph[1], 30));
    if (n === S9_LN.c) return slotLine('      <p>Jami: {¤} ta</p>', inp('c', c.ph[2], 10));
    return null;
  };
  const b = res ? res.b : null;
  const chk = res && res.chk ? res.chk : {};
  const live = [!!chk.all, !!chk.key, !!chk.count, !!chk.clean];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R16Duo code={lines} path={MF} b={b} bkey={'s9:' + stamp} flash={stamp} cls="r16-s9" tab="console"
          ed={{ edit, dirty: !ok, add: ok ? [S9_LN.a, S9_LN.m, S9_LN.c] : [] }}
          under={(
            <>
              <div className="r3-row r5-row">
                <SaveBtn can={canTap} onSave={save} />
                {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no">{[S9_DEF.a, S9_DEF.m, S9_DEF.c].map((t, i) => <span key={i} className="r16-sl"><RxLine t={t} /></span>)}</span> : null}
              </div>
              <ul className="r3-chk r4-chk r16-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
            </>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка, плашки «massiv → ro'yxat · map, forEach emas · key · { } bo'lsa return»; список ученика из S9
// (store.r16Own; без него — сумка Коди). Мост к компонентам с map.
// =============================================================================
const E1_ROLES = [['arr', '#FA4F28'], ['map', '#7B5CD6'], ['key', '#0FA38E'], ['ret', '#B45309']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const mine = store.get('r16Own');
  const own = mine ? s9Of(mine.a, mine.m, mine.c) : null;
  const code = own && isLive(pj(MF, own)) ? own : s9Of(S9_DEF.a, S9_DEF.m, S9_DEF.c);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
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
          <R16Duo code={code} path={MF} b={pj(MF, code)} bkey="e1" cls="r12-e1" tab="elements" ed={{ hl: [S9_LN.a, S9_LN.m] }} />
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
