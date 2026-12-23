// =============================================================================
// ЭКРАНЫ УРОКА 17 «Компоненты, props и map». Проект — движок курса (rxProject, tools/rxengine; с Урока 17 — компоненты в map,
// key у тега компонента, styled со стилем от props). Два файла: App.jsx (массив героев и map) и components/HeroCard.jsx;
// вкладки VS Code можно нажимать. Логика (файлы, разбор страницы, причины) — r17-logic.jsx. Помощники — как в Уроках 13–16.
// =============================================================================

const pressDom = (root, i) => { const bs = root.current && root.current.querySelectorAll('.rx-pg button'); const el = bs && bs[i]; if (el) el.click(); };
function useClicker() {
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  return { later, stop: () => { tm.current.forEach(clearTimeout); tm.current = []; } };
}
function useLineInView(root, n, cur) {
  useEffect(() => {
    const box = root.current && root.current.querySelector('.r12-ed .rx-vs-code');
    if (!box || !n) return;
    const el = box.querySelectorAll('.rx-ln')[n - 1];
    if (!el) return;
    const bt = box.getBoundingClientRect(), et = el.getBoundingClientRect();
    if (et.bottom > bt.bottom - 6) box.scrollTop += et.bottom - bt.bottom + 28;
    else if (et.top < bt.top + 4) box.scrollTop -= bt.top - et.top + 12;
  }, [n, cur]); // eslint-disable-line react-hooks/exhaustive-deps
}

// ── Окно кода (два файла вкладками) и окно Chrome ─────────────────────────────
// files — { путь: строки }, cur — открытая вкладка; onTab — ученик может открыть другую вкладку (в показах и заданиях).
function R17Duo({ files, cur, onTab, ed, b, bkey, under, foot, cls, croot, tab, quiet, flash, children }) {
  const own = useRef(null);
  const root = croot || own;
  const first = tab || 'console';
  const [tb, setTb] = useState(first);
  useEffect(() => { setTb(b && (b.rt || b.overlay) ? 'console' : first); }, [bkey, b, tab]); // eslint-disable-line react-hooks/exhaustive-deps
  const e2 = ed || {};
  const tabs = Object.keys(files);
  useLineInView(root, Math.max(0, ...[].concat(e2.add || [], e2.hl || [])), cur);
  return (
    <div className={'kz-scene r3-duo r12-duo r13-duo' + (cls ? ' ' + cls : '')} ref={root}>
      <div className="r3-col r12-c">
        <RxEditor code={files[cur]} tabs={tabs} cur={cur} onTab={onTab} {...e2} cls={'r4-tight r12-ed r17-ed' + (e2.cls ? ' ' + e2.cls : '')} />
        {under || null}
      </div>
      <div className={'r12-right' + (quiet ? ' is-quiet' : '')}>
        <RxChrome key={bkey} b={b} css={R17_CSS} dev devTab={tb} onDevTab={setTb} flash={flash} cls="r12-br r17-br" empty={!b} />
      </div>
      {foot ? <div className="r13-foot">{foot}</div> : null}
      {children}
    </div>
  );
}
// Вкладки: показ ставит свою, ученик может открыть другую; при смене шага показа — снова вкладка показа.
function useCur(want) {
  const [cur, setCur] = useState(want);
  useEffect(() => { setCur(want); }, [want]);
  return [cur, setCur];
}
const CheckRow = ({ can, onCheck, sample, show }) => {
  const pick = usePick();
  return (
    <div className="r3-save">
      <button type="button" data-v="check" className="kz-btn r3-savebtn" disabled={!can} onClick={onCheck}>{pick(UI.check)}</button>
      <span className="r3-kbd"><kbd>Enter</kbd></span>
      {show ? <span className="r5-sample" translate="no">{[].concat(sample).map((t, i) => <span key={i} className="r17-sl"><RxLine t={t} /></span>)}</span> : null}
    </div>
  );
};
const fieldOf = (o) => (
  <input ref={o.inRef} className={'rx-in' + (o.bad ? ' is-bad' : '')} value={o.val} disabled={!o.can} placeholder={o.ph || ''} size={Math.max(o.w || 6, o.val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={o.label || 'code'} data-v={o.dv || 'in'}
    onChange={(e) => o.set(e.target.value.slice(0, 90))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); o.enter(); } }} />
);
const files2 = (app, card, path) => ({ [AF]: app, [path || HF]: card });

// =============================================================================
// S1. КРЮЧОК — map рисует четыре пустые карточки; Коди поставил key на div внутри HeroCard — «Saqlash», предупреждение то же.
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [saved, setSaved] = useState(solved);
  const [cur, setCur] = useCur(HF);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }, { text: c.say[1], pose: 'think' }]);
  const canTap = useCanAnswer(spoken) && !saved;
  const canGo = useAdvanceGate(solved || saved, spoken);
  const save = () => {
    if (!canTap) return;
    setSaved(true); setCur(HF); sfx('soft', true); put({ done: true });
    log({ screenId: 's1', type: 'hook-key-place', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
    sayNow(c.say[2], 'think');
  };
  useCtrlS(canTap, save);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={saved ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={saved ? c.askDone : c.ask} />
        <R17Duo files={files2(S1_APP, S1_CARD)} cur={cur} onTab={setCur} b={pj(S1_APP, saved ? S1_CARD : S1_OLD)} bkey={'s1:' + saved} flash={saved} cls="r17-s1" tab="console"
          ed={{ hl: cur === HF ? [3] : [13], dirty: !saved && cur === HF }}
          under={saved ? null : <SaveBtn can={canTap} onSave={save} />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ — props из объекта (name={hero.name} …): четыре разных героя; потом key переезжает на тег HeroCard — консоль чистая.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 2 : 0);
  const [cur, setCur] = useCur(AF);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[1600, () => setPh(1)]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setPh(2), wait: 700 },
    { say: [{ text: c.say[1], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const app = ph === 0 ? S1_APP : ph === 1 ? S2_APP1 : S2_APP2;
  const card = ph < 2 ? S1_CARD : CARD0;
  const hl = cur === HF ? [3] : ph === 0 ? [13] : ph === 1 ? [15, 16, 17] : [15];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R17Duo files={files2(app, card)} cur={cur} onTab={setCur} b={pj(app, card)} bkey={'s2:' + ph} flash={ph} cls="r17-s2" tab="console"
          ed={{ hl, add: cur === AF && ph === 1 ? [15, 16, 17] : cur === AF && ph === 2 && !solved ? [15] : [] }} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОЛЕ — R1 name={¤} → hero.name (bare, quoted, arr, obj); R2 key={¤} → hero.id или hero.name (wholeObj, fixed).
// Скрытый прогон — шесть других героев.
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
  const [cur, setCur] = useCur(AF);
  const T = useActTask(c.hints[r]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const CK = useClicker();
  const inRef = useRef(null);
  useEffect(() => { if (canTap && inRef.current) inRef.current.focus({ preventScroll: true }); }, [canTap, r, cur]);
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
      CK.later(2800, () => { setR(1); setVal(''); setRes(null); setOk(false); setCur(AF); setStamp((k) => k + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
    } else {
      put({ done: true });
      log(logOf(T, 's3', 'gap-props-key', { answer: v }));
    }
  };
  const b = res ? res.b : pj(r === 0 ? S1_APP : S2_APP1, CARD0);
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: pick(c.ph[r]), enter: check, set: (v) => { setVal(v); if (T.msg) T.setMsg(null); } });
  const app = ok ? R.file(val.trim()) : R.file('¤');
  const edit = ok || cur !== AF ? null : (k) => (k === R.line ? slotLine(R.slot, field) : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R17Duo files={files2(app, CARD0)} cur={cur} onTab={setCur} b={b} bkey={'s3:' + r + ':' + stamp} flash={stamp} cls="r17-s3" tab={r === 0 ? 'elements' : 'console'}
          ed={{ edit, dirty: !ok && cur === AF, add: ok && cur === AF ? [R.line] : [] }}
          under={<CheckRow can={canTap && cur === AF} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: hero.Power — сила пустая; key внутри HeroCard — предупреждение остаётся;
// пятый объект — пять карточек. Верный вариант считает движок (kind4).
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
  const want = twin ? Q.tabT || Q.tab : Q.tab;
  const [cur, setCur] = useCur(want);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.ask, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || done, spoken);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const fs = twin ? Q.t : Q.a;
  const opts = twin ? Q.ot : Q.oa;
  const kind = kind4(pj(fs[0], fs[1]), r);
  const ri = opts.indexOf(kind);
  const next = () => {
    if (r + 1 >= S4_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null); setOpen(false);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i); sfx('tap', true);
    if (!twin) log({ screenId: 's4', type: 'predict-props-map', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: opts[i], round: r + 1 });
    later(400, () => {
      setOpen(true);
      if (ok) { sfx('ok', true); sayNow(c.right, 'cheer'); later(2800, next); return; }
      miss.current += 1;
      const m = zwN(c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      later(4000, () => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); setOpen(false); } });
    });
  };
  const line = cur === want ? (twin ? Q.lineT || Q.line : Q.line) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg && ans !== null && ans !== ri} />
        <R17Duo files={files2(fs[0], fs[1])} cur={cur} onTab={setCur} b={open ? pj(fs[0], fs[1]) : null} bkey={'s4:' + r + ':' + twin + ':' + open} quiet cls="r17-s4" tab="console"
          ed={{ hl: line ? [line] : [] }}
          under={(
            <div className="r12-opts r13-opts r17-opts" translate="no">
              {opts.map((o, i) => (
                <button key={r + ':' + twin + ':' + i} type="button" data-v={i} disabled={!canTap || ans !== null || done}
                  className={'r12-opt r13-opt' + (ans === i ? (i === ri ? ' is-ok' : ' is-bad') : '') + (ans !== null && i === ri && open ? ' is-right' : '')} onClick={() => choose(i)}>
                  <span className="r17-opt">{pick(c.opts[o])}</span>
                </button>
              ))}
            </div>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПОКАЗ «данные отдельно» — в массиве появляется пятый герой (карточка сама), у Robo меняется сила (полоска короче).
// =============================================================================
function S5({ p }) {
  const c = C.s5;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 2 : 0);
  const [cur, setCur] = useCur(AF);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[1500, () => setPh(1)], [5200, () => setPh(2)]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setPh(2), wait: 400 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const app = ph === 0 ? S5_A : ph === 1 ? S5_B : S5_C;
  const hl = ph === 0 ? [4, 5, 6, 7] : ph === 1 ? [8] : [5];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R17Duo files={files2(app, CARD0)} cur={cur} onTab={setCur} b={pj(app, CARD0)} bkey={'s5:' + ph} flash={ph} cls="r17-s5" tab="elements"
          ed={{ hl: cur === AF ? hl : [], add: cur === AF && ph > 0 && !solved ? hl : [] }} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОКАЗ «стиль от props» — App даёт color={hero.color}, HeroCard становится styled: ${(props) => props.$color}, <Card $color>.
// Рамки разного цвета; без $ — тот же вид, но в Elements у div атрибут color.
// =============================================================================
function S6({ p }) {
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 3 : 0);
  const want = ph === 1 ? AF : HF;
  const [cur, setCur] = useCur(want);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[1400, () => setPh(1)], [4600, () => setPh(2)]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setPh(2), wait: 400 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => setPh(3), wait: 1200 },
    { say: [{ text: c.say[3], pose: 'point' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const app = ph === 0 ? FULL : S6_APP;
  const card = ph < 2 ? CARD0 : ph === 2 ? S6_CARD : S6_CARD_NO;
  const hl = cur === AF ? (ph >= 1 ? [19] : []) : ph === 2 ? [4, 9] : ph === 3 ? [4, 9] : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R17Duo files={files2(app, card)} cur={cur} onTab={setCur} b={pj(app, card)} bkey={'s6:' + ph} flash={ph} cls="r17-s6" tab="elements"
          ed={{ hl, add: !solved && ((cur === AF && ph === 1) || (cur === HF && ph >= 2)) ? hl : [] }} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. ПОЛЕ — R1 в шаблоне styled: ${¤} → (props) => props.$color (noDollar, bare, noArrow); R2 <Card ¤={color}> → $color
// (noDollar — рамки нет и атрибут color в HTML; style — белая страница).
// =============================================================================
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? S7_R[1].sample : '');
  const [res, setRes] = useState(solved ? s7Check(S7_R[1].sample, 1) : null);
  const [stamp, setStamp] = useState(0);
  const [ok, setOk] = useState(solved);
  const [cur, setCur] = useCur(HF);
  const T = useActTask(c.hints[r]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const CK = useClicker();
  const inRef = useRef(null);
  useEffect(() => { if (canTap && inRef.current) inRef.current.focus({ preventScroll: true }); }, [canTap, r, cur]);
  const R = S7_R[r];
  const check = () => {
    if (!canTap) return;
    const v = val.trim();
    const r0 = s7Check(v, r);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (r0.b) { setRes(r0); setStamp((k) => k + 1); }
    if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true); sayNow(c.ok, 'cheer');
    if (r === 0) {
      CK.later(2800, () => { setR(1); setVal(''); setRes(null); setOk(false); setCur(HF); setStamp((k) => k + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
    } else {
      put({ done: true });
      log(logOf(T, 's7', 'gap-styled-props', { answer: v }));
    }
  };
  const b = res ? res.b : r === 0 ? pj(S6_APP, CARD0) : pj(S6_APP, scCardOf(SC_OK, ''));
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: pick(c.ph[r]), enter: check, set: (v) => { setVal(v); if (T.msg) T.setMsg(null); } });
  const card = ok ? R.file(val.trim()) : r === 0 ? scCardOf('${¤}', '$color={color}') : R.file('¤');
  const edit = ok || cur !== HF ? null : (k) => (k === R.line ? slotLine(R.slot, field) : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R17Duo files={files2(S6_APP, card)} cur={cur} onTab={setCur} b={b} bkey={'s7:' + r + ':' + stamp} flash={stamp} cls="r17-s7" tab="elements"
          ed={{ edit, dirty: !ok && cur === HF, add: ok && cur === HF ? [R.line] : [] }}
          under={<CheckRow can={canTap && cur === HF} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — R1 нет key у HeroCard (App); R2 name={hero}; R3 ${props.$color} без стрелки (HeroCard).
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
  const [cur, setCur] = useCur(R.tab);
  const T = useActTask([c.hints[0], c.hints[1], c.last[r]]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || phase === 'done', spoken);
  const CK = useClicker();
  const fixed = phase === 'ok' || phase === 'done';
  const okF = R.fixes.find((o) => o.ok);
  const fs = fixed ? okF.files : tryF != null ? R.fixes[tryF].files : R.broken;
  const onLine = (n) => {
    if (!canTap || phase !== 'line') return;
    sfx('tap', true);
    if (n === R.line && cur === R.tab) { T.hit(); setPhase('fix'); setTryF(null); return; }
    T.miss(c.no.below, sayNow);
  };
  const onFix = (i) => {
    if (!canTap || phase !== 'fix') return;
    const f = R.fixes[i];
    if (!f.ok) { setTryF(i); setStamp((s) => s + 1); T.miss(c.no.fix, sayNow); return; }
    T.hit(); sfx('ok', true); setTryF(null); setPhase('ok'); setStamp((s) => s + 1); sayNow(c.ok, 'cheer');
    CK.later(2800, () => {
      if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-props-map')); return; }
      const nr = r + 1;
      setR(nr); setPhase('line'); setStamp((s) => s + 1); T.setMsg(null); if (T.lad.clear) T.lad.clear();
      sayNow(c.ask, 'think');
    });
  };
  const tap = { on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: phase === 'fix' && cur === R.tab ? R.line : null, onLine };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !!T.msg} />
        <R17Duo files={files2(fs[0], fs[1])} cur={cur} onTab={setCur} b={pj(fs[0], fs[1])} bkey={'s8:' + r + ':' + stamp} flash={fixed} cls="r17-s8" tab="console"
          ed={{ tap, add: phase === 'ok' && cur === R.tab ? [R.line] : [] }}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes r17-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}>
                  <span className="r5-fixln"><span className="r17-sl"><RxLine t={o.t.trim()} /></span></span>
                </button>
              ))}
            </div>
          ) : null} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЙ МАГАЗИН — три предмета (id, name, price, color) и key у ItemCard; ramka — цветом из данных ($color в ItemCard).
// Скрытый прогон — четвёртый предмет. Чек-лист: 3 карточки · цена и цвет · key на месте · консоль чистая.
// =============================================================================
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const [f, setF] = useState(solved ? rec.f : { a1: '', a2: '', a3: '', k: '' });
  const [res, setRes] = useState(solved ? s9Check(rec.f) : null);
  const [stamp, setStamp] = useState(0);
  const [ok, setOk] = useState(solved);
  const [cur, setCur] = useCur(AF);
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
    T.hit(); sfx('ok', true); setOk(true); setCur(AF);
    put({ done: true, f: r0.f }); store.set('r17Own', r0.f);
    log(logOf(T, 's9', 'own-shop', { answer: r0.f, artifact: { type: 'react-cards' } }));
    sayNow(c.ok, 'cheer');
    CK.later(500, () => celebrate());
  };
  useCtrlS(canTap, save);
  const inp = (key, ph, w) => fieldOf({ val: f[key], can: canTap, bad: !!T.msg, w, ph: pick(ph), dv: 'in-' + key, label: key, enter: () => {
    const ks = ['a1', 'a2', 'a3', 'k'];
    const nx = ks.find((x) => !f[x].trim());
    if (nx && nx !== key) { const el = document.querySelector('[data-v="in-' + nx + '"]'); if (el) { el.focus(); return; } }
    save();
  }, set: (v) => { setF((o) => Object.assign({}, o, { [key]: v })); if (T.msg) T.setMsg(null); } });
  const nf = ok ? s9Norm(f) : null;
  const app = ok ? shopOf([nf.a1, nf.a2, nf.a3], nf.k) : shopOf(['¤', '¤', '¤'], '¤');
  const edit = ok || cur !== AF ? null : (n) => {
    if (n === S9_LN.a1) return slotLine('  { ¤ },', inp('a1', c.ph[0], 34));
    if (n === S9_LN.a2) return slotLine('  { ¤ },', inp('a2', c.ph[0], 34));
    if (n === S9_LN.a3) return slotLine('  { ¤ },', inp('a3', c.ph[0], 34));
    if (n === S9_LN.k) return slotLine('          key={¤}', inp('k', c.ph[1], 8));
    return null;
  };
  const b = res ? res.b : null;
  const chk = res && res.chk ? res.chk : {};
  const live = [!!chk.three, !!chk.data, !!chk.key, !!chk.clean];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R17Duo files={files2(app, ITEM_CARD, IF)} cur={cur} onTab={setCur} b={b} bkey={'s9:' + stamp} flash={stamp} cls="r17-s9" tab="console"
          ed={{ edit, dirty: !ok && cur === AF, add: ok && cur === AF ? [S9_LN.a1, S9_LN.a2, S9_LN.a3, S9_LN.k] : [] }}
          under={(
            <>
              <div className="r3-row r5-row">
                <SaveBtn can={canTap} onSave={save} />
                {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no">{[S9_DEF.a1, 'key={' + S9_DEF.k + '}'].map((t, i) => <span key={i} className="r17-sl"><RxLine t={t} /></span>)}</span> : null}
              </div>
              <ul className="r3-chk r4-chk r17-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
            </>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка, плашки «obyektlar massivi · hero.name → props · key map'da · ${(props) => …}»; лавка ученика из S9
// (store.r17Own; без неё — герои Коди с рамками). Мост к input и useState.
// =============================================================================
const E1_ROLES = [['obj', '#FA4F28'], ['props', '#7B5CD6'], ['key', '#0FA38E'], ['sc', '#B45309']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const mine = store.get('r17Own');
  const own = mine ? pjs([mine.a1, mine.a2, mine.a3], mine.k) : null;
  const useOwn = own && isLive(own);
  const fs = useOwn ? files2(shopOf([mine.a1, mine.a2, mine.a3], mine.k), ITEM_CARD, IF) : files2(S6_APP, S6_CARD);
  const b = useOwn ? own : pj(S6_APP, S6_CARD);
  const [cur, setCur] = useCur(AF);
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
          <R17Duo files={fs} cur={cur} onTab={setCur} b={b} bkey="e1" cls="r12-e1" tab="elements" ed={{ hl: cur === AF ? (useOwn ? [S9_LN.k] : [15]) : [] }} />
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
