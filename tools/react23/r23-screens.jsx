// =============================================================================
// ЭКРАНЫ УРОКА 23 «React Router — часть 2». Проект «Kodi Run» — движок курса (rxProject): main.jsx с BrowserRouter и App.jsx;
// в окне Chrome адресная строка настоящая (набранный адрес — загрузка заново, Link и NavLink — без неё). Курсор показа
// (tools/mysh) набирает адрес, жмёт ссылки и кнопку страницы; кнопки урока не жмёт. Логика — r23-logic.jsx.
// =============================================================================

// Проект по тем же файлам — тот же объект (иначе окно Chrome на каждой перерисовке возвращается на начальный адрес).
const PJ = new Map();
const projC = (app, o) => {
  const k = app.join('\n') + '\u0001' + JSON.stringify(o || {});
  let b = PJ.get(k);
  if (!b) { if (PJ.size > 80) PJ.clear(); b = projOf(app, o); PJ.set(k, b); }
  return b;
};
// ── Курсор показа: адрес, ссылки, кнопка ─────────────────────────────────────
const ADDR = '.rx-addr';
const setVal = (el, v) => {
  const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  set.call(el, v);
  el.dispatchEvent(new Event('input', { bubbles: true }));
};
const SPD = { n: { mv: 750, gap: 320, step: 110 }, f: { mv: 420, gap: 180, step: 60 } };
const actMs = (a, s) => (a.indexOf('a:') === 0 ? 150 + s.mv + s.gap + (a.length - 2) * s.step + 400 : 150 + s.mv + s.gap + 500);
const durOf = (acts, fast) => acts.reduce((t, a) => t + actMs(a, fast ? SPD.f : SPD.n), 0);
let MS_N = 0;
function useActor(root, M) {
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const q = (s) => root.current && root.current.querySelector(s);
  // Ссылка по тексту (k:) или по адресу (h:): помечаем её, курсор едет к пометке.
  const linkSel = (a) => {
    const all = root.current ? [...root.current.querySelectorAll('.rx-pg a')] : [];
    const el = all.find((x) => (a.indexOf('k:') === 0 ? x.textContent.trim().toLowerCase() === rxTr(a.slice(2)).toLowerCase() : x.getAttribute('href') === a.slice(2)));
    if (!el) return null;
    const id = 'm' + (++MS_N);
    el.setAttribute('data-ms', id);
    return { el, sel: '[data-ms="' + id + '"]' };
  };
  // «a:/hero/robo» — набрать адрес и Enter; «k:Robo» / «h:/shop» — нажать ссылку; «b» — кнопка страницы.
  const one = (a, s, done) => {
    let t = 150;
    if (a.indexOf('a:') === 0) {
      later(t, () => M.go(ADDR, 0.55, 0.5)); t += s.mv;
      later(t, () => { M.click(); const el = q(ADDR); if (el) { el.focus({ preventScroll: true }); setVal(el, 'localhost:5173'); } }); t += s.gap;
      const path = a.slice(2);
      for (let i = 1; i <= path.length; i++) { const k = i; later(t, () => { const el = q(ADDR); if (el) setVal(el, 'localhost:5173' + path.slice(0, k)); }); t += s.step; }
      later(t + 150, () => { const el = q(ADDR); if (el) el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); });
      t += 400;
    } else {
      const L = a === 'b' ? { sel: '.rx-pg nav button', el: null } : linkSel(a);
      if (L) {
        later(t, () => M.go(L.sel, 0.5, 0.55, { hand: true })); t += s.mv;
        later(t, () => { M.click(); const el = a === 'b' ? q(L.sel) : L.el; if (el) el.click(); }); t += s.gap + 500;
      }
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
function useLineInView(root, n) {
  useEffect(() => {
    const box = root.current && root.current.querySelector('.r22-ed .rx-vs-code');
    if (!box || !n) return;
    const el = [...box.querySelectorAll('.rx-ln')].find((x) => { const no = x.querySelector('.rx-no'); return no && +no.textContent === n; });
    if (!el) return;
    const bt = box.getBoundingClientRect(), et = el.getBoundingClientRect();
    if (et.bottom > bt.bottom - 6) box.scrollTop += et.bottom - bt.bottom + 28;
    else if (et.top < bt.top + 4) box.scrollTop -= bt.top - et.top + 12;
  }, [n]); // eslint-disable-line react-hooks/exhaustive-deps
}
function useSince() {
  const t0 = useRef(Date.now());
  return (ms) => Math.max(0, ms * ms1() - (Date.now() - t0.current));
}

// Окно кода (вкладки файлов; у App.jsx — свёртка fold) и окно Chrome с адресной строкой.
function R23Duo({ files, tab, onTab, ed, fold, b, bkey, under, side, cls, croot, addr, tab0, quiet, flash, onPress, children }) {
  const own = useRef(null);
  const root = croot || own;
  const first = tab0 || 'console';
  const [dt, setDt] = useState(first);
  useEffect(() => { setDt(b && (b.rt || b.overlay) ? 'console' : first); }, [bkey, b]); // eslint-disable-line react-hooks/exhaustive-deps
  const onEv = (rows, h, next) => {
    if (rows.some((x) => x.lvl === 'error') || (next && next.rt)) setDt('console');
    if (onPress) onPress({ rows, next, h });
  };
  const e2 = ed || {};
  useLineInView(root, Math.max(0, ...[].concat(e2.add || [], e2.hl || [])));
  const names = Object.keys(files);
  const cur = tab || names[0];
  const v = fold && cur === AF ? viewOf(files[cur], fold) : { lines: files[cur], nums: null };
  return (
    <div className={'kz-scene r3-duo r12-duo r22-duo r23-duo' + (cls ? ' ' + cls : '')} ref={root}>
      <div className="r3-col r12-c">
        <RxEditor code={v.lines} nums={v.nums || undefined} tabs={names} cur={cur} onTab={onTab} {...e2} cls={'r4-tight r22-ed' + (e2.cls ? ' ' + e2.cls : '')} />
        {under || null}
      </div>
      <div className={'r12-right' + (quiet ? ' is-quiet' : '')}>
        <RxChrome key={bkey} b={b} css={R23_CSS} dev devTab={dt} onDevTab={setDt} react flash={flash} onEv={onEv} cls="r12-br" empty={!b} addr={addr || { can: false }} />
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
const FOLD_H = { fns: ['NotFound'] };

// =============================================================================
// S1. КРЮЧОК — страница-файл и Route на каждого героя (pages/Kodi.jsx … и path="/kodi" …). Ученик жмёт «Qahramon
// qo'shish» — в меню Shamol; по ссылке страница пустая (Route нет: «No routes matched»). Загадка: каждому — свой файл?
// =============================================================================
const S1_FILES = Object.assign({ 'App.jsx': S1_APP }, S1_PAGES);
const S1_HL = ['"/kodi"', '"/robo"', '"/bulut"', '"/uchqun"'].map((x) => lnOf(S1_APP, x));
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 2 : 0);
  const [tab, setTab] = useState('App.jsx');
  const [speaker, , spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }, { text: c.say[1], pose: 'think' }]);
  const canTap = useCanAnswer(spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const onPress = ({ next }) => {
    if (st === 2 || !next) return;
    if (next.loc === '/shamol') {
      setSt(2);
      tm.current = setTimeout(() => {
        put({ done: true }); sfx('soft', true);
        log({ screenId: 's1', type: 'hook-page-per-hero', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
        sayNow(c.say[2], 'think');
      }, 900 * ms1());
      return;
    }
    if (st === 0 && pageOf(next).links.some((l) => l.href === '/shamol')) setSt(1);
  };
  const canGo = useAdvanceGate(solved || st === 2, spoken);
  const ask = st === 2 ? c.askDone : st === 1 ? c.hint : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} />
        <R23Duo files={S1_FILES} tab={tab} onTab={setTab} b={projC(S1_APP, { pages: S1_PAGES })} bkey="s1" cls={'r23-s1' + (canTap && st < 2 ? ' is-try' : '')} quiet={!canTap || st === 2}
          onPress={onPress} ed={{ hl: tab === 'App.jsx' ? S1_HL : [1, 4] }} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «:id и useParams» — Route path="/hero/:id" и HeroPage с useParams; курсор набирает /hero/robo и /hero/uchqun.
// =============================================================================
const S2_APP = appOf({ simple: true });
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 1 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const GO = ['a:/hero/robo', 'a:/hero/uchqun'];
  const t0 = useRef(0);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { setPh(1); t0.current = Date.now(); A.later(900, () => A.run(GO)); }, wait: 200 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => {}, get wait() { return Math.max(0, (900 + durOf(GO)) * ms1() - (Date.now() - t0.current)) + 300; } },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const hl = ph ? [lnOf(S2_APP, 'useParams();'), lnOf(S2_APP, 'Qahramon: {id}')] : [lnOf(S2_APP, '/hero/:id')];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R23Duo files={{ 'App.jsx': S2_APP }} b={projC(S2_APP)} bkey="s2" croot={root} cls="r23-s2 ms-root" quiet tab0="components" addr={{ can: true }} ed={{ hl }}>
          {M.el}
        </R23Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОКАЗ «Одна страница — все герои» — heroes с id, find по id, карточка; меню — Link в map с шаблонной строкой.
// Курсор жмёт Robo, потом Shamol (разгадка).
// =============================================================================
const S3_APP = appOf({});
function S3({ p }) {
  const c = C.s3;
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 2 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[2600, () => A.run(['k:Robo'])]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { setPh(1); A.later(1600, () => A.run(['k:Shamol'])); }, wait: 200 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => setPh(2), wait: 300 },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const hl = ph === 0 ? [lnOf(S3_APP, 'heroes.find'), lnOf(S3_APP, '{hero.name}</h2>')] : ph === 1 ? [lnOf(S3_APP, 'heroes.map')] : [lnOf(S3_APP, '/hero/:id')];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R23Duo files={{ 'App.jsx': S3_APP }} b={projC(S3_APP)} bkey="s3" croot={root} cls="r23-s3 ms-root" quiet addr={{ can: true }} ed={{ hl }}>
          {M.el}
        </R23Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОЛЕ — R1 const ¤ = useParams(); → { id } (other, noBraces, arr, syntax); R2 <Link … to={¤}> → `/hero/${hero.id}`
// (literal, plain, name, colon, noQuote, crash, other2; без «/» — засчитано с пометкой). Проверка — курсор и скрытые прогоны.
// =============================================================================
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const log = useLog();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal2] = useState(solved ? S4_R[1].sample : '');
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
    if (r0.why === 'cyr') { T.miss(c.no.cyr, sayNow); return; }
    setRes(r0); setStamp((k) => k + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok' && r0.why !== 'okSlash') { T.miss(c.no[r0.why] || c.no.other2, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      sayNow(r0.why === 'okSlash' ? c.okSlash : c.ok, 'cheer');
      if (r === 0) {
        A.later(3000, () => { setR(1); setVal2(''); setRes(null); setOk(false); setStamp((k) => k + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
      } else {
        put({ done: true });
        log(logOf(T, 's4', 'gap-param-link', { answer: v }));
      }
    };
    const b0 = projC(r0.lines);
    if (b0.overlay || !isLive(b0)) { fin(); return; }
    setBusy(true);
    A.later(500, () => A.run([r === 0 ? 'a:/hero/robo' : 'k:Robo'], fin, true));
  };
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: pick(c.ph[r]), enter: check, set: (v) => { setVal2(v); if (T.msg) T.setMsg(null); } });
  const code = ok || busy ? res.lines : R.base;
  const edit = ok || busy ? null : (k) => (k === R.line ? slotLine(R.slot, field) : null);
  const b = res ? projC(res.lines) : projC(R.file(r === 0 ? '{ id }' : '"/"'));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R23Duo files={{ 'App.jsx': code }} fold={r === 1 ? {} : null} b={b} bkey={'s4:' + r + ':' + stamp} flash={stamp} croot={root} cls="r23-s4 ms-root" quiet addr={{ can: true }}
          ed={{ edit, dirty: !ok && !busy, add: ok ? [R.line] : [], hl: ok || busy ? [] : [R.line] }}
          under={<CheckRow can={canTap} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} />}>
          {M.el}
        </R23Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: /hero/bulut (близнец /hero/uchqun); /hero/ajdar (близнец /hero/zap); id: 5
// числом и /hero/5 — не найден (близнец — id: "5" текстом). После ответа курсор набирает адрес; ответ — после прогона.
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
  const Q = S5_R[r];
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.ask, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || done, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const code = twin ? Q.t : Q.a;
  const go = twin ? Q.gt : Q.ga;
  const opts = twin ? Q.ot : Q.oa;
  const ri = useMemo(() => opts.indexOf(kindOf(code, go)), [r, twin]); // eslint-disable-line react-hooks/exhaustive-deps
  const next = () => {
    if (r + 1 >= S5_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null); setOpen(false); setShown(false);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i); sfx('tap', true);
    if (!twin) log({ screenId: 's5', type: 'predict-param', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: opts[i], round: r + 1 });
    const verdict = () => {
      setShown(true);
      if (ok) {
        sfx('ok', true);
        if (Q.why && !twin) { sayNow(c.why, 'explain'); A.later(7500, next); } else { sayNow(c.right, 'cheer'); A.later(2800, next); }
        return;
      }
      miss.current += 1;
      const m = zwN(Q.why && !twin ? c.why : c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      A.later(Q.why && !twin ? 7500 : 4500, () => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); setOpen(false); setShown(false); } });
    };
    A.later(400, () => { setOpen(true); A.later(700, () => A.run(['a:' + go], verdict, true)); });
  };
  const optL = (o) => (o.indexOf('card:') === 0 ? fillL(c.opts.card, { n: o.slice(5) }) : c.opts[o]);
  const hl = [lnOf(code, 'heroes.find')].concat(Q.data ? [lnOf(code, 'name: "Shamol"')] : []);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg && ans !== null && ans !== ri} />
        <R23Duo files={{ 'App.jsx': code }} b={open ? projC(code) : null} bkey={'s5:' + r + ':' + twin + ':' + open} quiet croot={root} cls="r23-s5 ms-root" addr={{ can: true }}
          ed={{ hl }}
          under={(
            <>
              <div className="r22-act" translate="no">{pick(fillL(UI.goTo, { q: 'localhost:5173' + go }))}</div>
              <div className="r12-opts r13-opts r18-opts" translate="no">
                {opts.map((o, i) => (
                  <button key={r + ':' + twin + ':' + i} type="button" data-v={i} disabled={!canTap || ans !== null || done}
                    className={'r12-opt r13-opt' + (ans === i ? (!shown ? ' is-on' : i === ri ? ' is-ok' : ' is-bad') : '') + (shown && i === ri ? ' is-right' : '')} onClick={() => choose(i)}>
                    <span className="r18-opt">{pick(optL(o))}</span>
                  </button>
                ))}
              </div>
            </>
          )}>
          {M.el}
        </R23Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОКАЗ «404» — /kontakt без Route «*» — пусто и «No routes matched»; Коди добавляет NotFound и Route path="*" последним;
// /kontakt — «Bunday sahifa yo'q»; потом сравнение: /hero/ajdar (страница есть, героя нет) и /kontakt (страницы нет).
// =============================================================================
function S6({ p }) {
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 1 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const left = useSince();
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'curious' }]);
  useAt(!solved, [[1200, () => A.run(["a:/kontakt"])], [8200, () => { sfx("pop", true); setPh(1); }]]);
  const G2 = ['a:/hero/ajdar', 'a:/kontakt'];
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setPh(1), get wait() { return left(8400) + 200; } },
    { act: () => A.later(300, () => A.run(['a:/kontakt'])), wait: 300 + durOf(['a:/kontakt']) + 300 },
    { act: () => A.later(2600, () => A.run(G2)), wait: 0 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => {}, wait: 600 },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = ph ? S6_B : S6_A;
  const nfL = lnOf(S6_B, 'function NotFound');
  const added = ph ? [nfL, nfL + 1, nfL + 2, nfL + 3, nfL + 4, nfL + 5, nfL + 6, nfL + 7, nfL + 8, lnOf(S6_B, 'path="*"')] : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R23Duo files={{ 'App.jsx': code }} fold={{}} b={projC(code)} bkey={'s6:' + ph} flash={ph} croot={root} cls="r23-s6 ms-root" quiet addr={{ can: true }}
          ed={{ hl: ph ? [lnOf(S6_B, 'path="*"')] : [], add: ph && !solved ? added : [] }}>
          {M.el}
        </R23Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. ПОКАЗ «NavLink» — меню из Link становится NavLink; в Elements у ссылки текущей страницы class="active"; в App.css
// .active — оранжевый; курсор жмёт Do'kon и Profil — подсветка переходит.
// =============================================================================
const S7_L = S7_APP('Link'), S7_N = S7_APP('NavLink');
const S7_MENU = [lnOf(S7_N, '>Bosh sahifa<'), lnOf(S7_N, ">Do'kon<"), lnOf(S7_N, '>Profil<')];
function S7({ p }) {
  const c = C.s7;
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 2 : 0);
  const [tab, setTab] = useState(AF);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'curious' }]);
  useAt(!solved, [[3800, () => { sfx('pop', true); setPh(1); }]]);
  const K = ["k:Do'kon", 'k:Profil'];
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { setPh(2); setTab('App.css'); A.later(3400, () => { setTab(AF); A.later(400, () => A.run(K)); }); }, wait: 200 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => {}, wait: 800 },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = ph ? S7_N : S7_L;
  const ed = tab === 'App.css' ? { hl: [5, 6, 7, 8] } : { hl: S7_MENU, add: ph === 1 && !solved ? S7_MENU.concat([1]) : [] };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R23Duo files={{ 'App.jsx': code, 'App.css': S7_CSS }} tab={tab} onTab={solved || demo.done ? setTab : undefined} b={projC(code, { pages: PAGES })} bkey={'s7:' + (ph ? 1 : 0)} flash={ph ? 1 : 0} croot={root} cls="r23-s7 ms-root" quiet tab0="elements" ed={ed}>
          {M.el}
        </R23Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — R1 path="/hero/id" (Robo — 404); R2 id: 5 числом (Shamol — «Qahramon topilmadi»); R3 в карточке
// Link to="hero/robo" без «/» (с /hero/kodi уходит на /hero/kodi/hero/robo — 404). Курсор показывает поломку, потом
// ученик жмёт строку и выбирает правку; правку проверяет курсор.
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
  const acts = R.acts.map((x) => 'k:' + x.slice(5));
  useEffect(() => { if (!solved && phase === 'line') { setBusy(true); A.later(1300, () => A.run(acts, () => setBusy(false), true)); } }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const fixed = phase === 'ok' || phase === 'done';
  const okF = R.fixes.find((o) => o.ok);
  const lines = fixed ? okF.lines : tryF != null ? R.fixes[tryF].lines : R.broken;
  const b = projC(lines, { loc: R.start });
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
        if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-params')); return; }
        setR(r + 1); setPhase('line'); setTryF(null); setStamp((s) => s + 1); T.setMsg(null); if (T.lad.clear) T.lad.clear();
        sayNow(c.ask, 'think');
      });
    };
    A.later(700, () => A.run(acts, fin, true));
  };
  const tap = { on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: phase === 'fix' ? R.ln : null, onLine };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !busy && !!T.msg} />
        <R23Duo files={{ 'App.jsx': lines }} fold={R.data ? { heroes: false, fns: ['NotFound'] } : FOLD_H} b={b} bkey={'s8:' + r + ':' + stamp} flash={fixed} croot={root} cls="r23-s8 ms-root" quiet={!busy} addr={{ can: false }}
          ed={{ tap, add: phase === 'ok' ? [R.ln] : [], hl: [] }}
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
        </R23Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОИ СТРАНИЦЫ — лавка items с id: ученик пишет адрес ссылки в списке, useParams и условие find в ItemPage, path
// страницы вещи и path «*». Проверка — курсор жмёт Do'kon и Qalqon, набирает /item/yoq и /abc; скрыто — ещё одна вещь.
// Чек-лист из четырёх пунктов под окном Chrome.
// =============================================================================
const S9_EMPTY = { link: '', params: '', find: '', route: '', nf: '' };
const S9_W = { link: 18, params: 7, find: 12, route: 12, nf: 5 };
const S9_SLOT = {};
S9_KEYS.forEach((k) => { S9_SLOT[k] = S9_TPL[S9_LN[k] - 1].replace('¤' + k, '¤'); });
const S9_ACTS = ["k:Do'kon", 'k:Qalqon', 'a:/item/yoq', 'a:/abc'];
const S9_SAMPLE = { link: 'to={`/item/${item.id}`}', params: 'const { id } = useParams();', find: 'items.find((i) => i.id === id)', route: 'path="/item/:id"', nf: 'path="*"' };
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
  const focusKey = (k) => { const el = document.querySelector('[data-v="in-' + k + '"]'); if (el) el.focus(); };
  const save = () => {
    if (!canTap) return;
    const r0 = s9Check(f);
    if (r0.why === 'fill') { T.note(c.no.fill, sayNow); const nx = S9_KEYS.find((x) => !f[x].trim()); if (nx) focusKey(nx); return; }
    if (r0.why === 'cyr') { T.miss(c.no.cyr, sayNow); return; }
    setRes(r0); setStamp((s) => s + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.white, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      put({ done: true, f: r0.f }); store.set('r23Own', { f: r0.f });
      log(logOf(T, 's9', 'own-item-pages', { answer: r0.f, artifact: { type: 'react-router-params' } }));
      sayNow(c.ok, 'cheer');
      A.later(500, () => celebrate());
    };
    if (!isLive(r0.b)) { A.later(400, fin); return; }
    setBusy(true);
    A.later(500, () => A.run(S9_ACTS, fin, true));
  };
  useCtrlS(canTap, save);
  const inp = (key) => fieldOf({ val: f[key], can: canTap, bad: !!T.msg, w: S9_W[key], ph: pick(c.ph[key]), dv: 'in-' + key, label: key,
    enter: () => {
      const nx = S9_KEYS.find((x) => x !== key && !f[x].trim());
      if (nx) { focusKey(nx); return; }
      save();
    },
    set: (v) => { setF((o) => Object.assign({}, o, { [key]: v })); if (T.msg) T.setMsg(null); } });
  const lines = (ok || busy) && res && res.lines ? res.lines : S9_TPL.map((x) => x.replace(/¤(link|params|find|route|nf)/, '…'));
  const edit = ok || busy ? null : (n) => {
    const kk = S9_KEYS.find((x) => S9_LN[x] === n);
    return kk ? slotLine(S9_SLOT[kk], inp(kk)) : null;
  };
  const b = res && res.b ? res.b : null;
  const chk = res && res.chk && !busy ? res.chk : {};
  const live = [!!chk.links, !!chk.msg, !!chk.nf, !!chk.menu];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R23Duo files={{ [AF]: lines }} b={b} bkey={'s9:' + stamp} flash={stamp} croot={root} cls="r23-s9 ms-root" quiet={!busy} addr={{ can: !!b && !busy }}
          ed={{ edit, dirty: !ok, add: ok ? S9_KEYS.map((x) => S9_LN[x]) : [] }}
          under={(
            <div className="r3-row r5-row">
              <SaveBtn can={canTap} onSave={save} />
              {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no">{S9_KEYS.map((x) => <span key={x} className="r18-sl"><RxLine t={S9_SAMPLE[x]} /></span>)}</span> : null}
            </div>
          )}
          side={<ul className="r3-chk r4-chk r22-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>}>
          {M.el}
        </R23Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки «:id · useParams · find + topilmadi · path="*" · NavLink»; лавка ученика из S9 (store.r23Own;
// без неё — эталон): курсор жмёт Do'kon и Kalit, набирает /abc. Мост к Уроку 24 «Сайт на нескольких языках».
// =============================================================================
const E1_ROLES = [['colon', '#FA4F28'], ['params', '#7B5CD6'], ['find', '#0FA38E'], ['star', '#B45309'], ['navlink', '#BE123C']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const mine = store.get('r23Own');
  const own = mine && mine.f ? s9Lines(mine.f) : null;
  const code = own && isLive(projC(own)) ? own : s9Lines(S9_OK);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
  useAt(true, [[1400, () => A.run(["k:Do'kon", 'k:Kalit', 'a:/abc'])]]);
  const demo = useKzDemo({ run: true, spoken, sayNow, say, steps: [
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { say: [{ text: c.say[2], pose: 'celebrate' }] }
  ] });
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const hl = S9_KEYS.map((x) => S9_LN[x]);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo || demo.done} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r12-end r13-end">
          <R23Duo files={{ [AF]: code }} fold={{ heroes: false, fns: ['NotFound'] }} b={projC(code)} bkey="e1" croot={root} cls="r12-e1 r22-e1 r23-e1 ms-root" quiet ed={{ hl }}>
            {M.el}
          </R23Duo>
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
  { id: 's5', code: 'PREDICT', Comp: S5 },
  { id: 's6', code: 'SHOW', Comp: S6 },
  { id: 's7', code: 'SHOW', Comp: S7 },
  { id: 's8', code: 'LEVEL-3', Comp: S8 },
  { id: 's9', code: 'LEVEL-4', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
