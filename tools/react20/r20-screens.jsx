// =============================================================================
// ЭКРАНЫ УРОКА 20 «Формы в React». Проект — движок курса (rxProject, tools/rxengine): App.jsx с формой (массив героев
// свёрнут, как в VS Code) и components/HeroCard.jsx; в окне Chrome форма отправляется по-настоящему (ученик или курсор
// показа — tools/mysh; кнопки урока курсор не нажимает). Под окном — полоса «Holatlar» (heroes: 4 ta, name, power) и путь
// отправки: «Forma yuborildi → heroes: 4 ta → 5 ta → qayta chizildi» или «Sahifa qayta ochildi». Логика — r20-logic.jsx.
// =============================================================================

// ── Курсор показа: печатает в поля формы и жмёт «Qo'shish» ──────────────────
const IN = (i) => '.rx-pg form input:nth-of-type(' + (i + 1) + ')';
const BTN = '.rx-pg form button';
const pageEl = (root, q) => root.current && root.current.querySelector(q);
function setPage(root, i, v) {
  const el = pageEl(root, IN(i));
  if (!el) return;
  el.focus({ preventScroll: true });
  const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  set.call(el, v);
  el.dispatchEvent(new Event('input', { bubbles: true }));
}
// Скорость: обычная (показы) и быстрая (проверка ответа). Длительность серии — durOf.
const SPD = { n: { mv: 850, gap: 380, step: 230 }, f: { mv: 480, gap: 220, step: 95 } };
const actMs = (a, s) => (a === 's' || a[0] === 'k' ? 150 + s.mv + s.gap + 300 : 150 + s.mv + s.gap + (a.length - 3) * s.step + 200);
const durOf = (acts, fast) => acts.reduce((t, a) => t + actMs(a, fast ? SPD.f : SPD.n), 0);
function useActor(root, M) {
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  // Одно действие: «t0:Ali» — печать в поле 0, «k0» — щелчок в поле 0, «s» — «Qo'shish».
  const one = (a, s, done) => {
    let t = 150;
    if (a === 's') {
      later(t, () => M.go(BTN, 0.5, 0.6, { hand: true })); t += s.mv;
      later(t, () => { M.click(); const el = pageEl(root, BTN); if (el) el.click(); }); t += s.gap + 300;
    } else {
      const i = +a.charAt(1);
      later(t, () => M.go(IN(i), 0.25, 0.5)); t += s.mv;
      later(t, () => { M.click(); const el = pageEl(root, IN(i)); if (el) { el.focus({ preventScroll: true }); if (a[0] === 'k') el.click(); } }); t += s.gap;
      if (a[0] === 'k') t += 300;
      for (const ch of rxTr(a.slice(3))) { later(t, () => { const el = pageEl(root, IN(i)); if (el) setPage(root, i, el.value + ch); }); t += s.step; }
      t += 200;
    }
    later(t, done);
  };
  const run = (acts, after, fast) => {
    const s = fast ? SPD.f : SPD.n;
    const step = (k) => { if (k >= acts.length) { M.hide(); if (after) after(); return; } one(acts[k], s, () => step(k + 1)); };
    step(0);
  };
  return { later, run, stop: () => { tm.current.forEach(clearTimeout); tm.current = []; } };
}
// Строка n (настоящий номер) в окне кода — по номеру в .rx-no (массив героев свёрнут).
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
// Ждать конца одного дела перед другим (показ при быстрой речи): when(f) — сейчас или когда done().
function useGate() {
  const g = useRef({ ok: false, q: [] });
  return {
    done: () => { g.current.ok = true; const q = g.current.q; g.current.q = []; q.forEach((f) => f()); },
    when: (f) => { if (g.current.ok) f(); else g.current.q.push(f); },
    reset: () => { g.current = { ok: false, q: [] }; }
  };
}

// Сколько ещё ждать до момента ms от появления экрана (первый показ курсора идёт под первую реплику;
// следующий шаг показа не должен начаться раньше, чем курсор закончил, при любой скорости речи).
function useSince() {
  const t0 = useRef(Date.now());
  return (ms) => Math.max(0, ms * ms1() - (Date.now() - t0.current));
}
const RUN1 = 900 + durOf(TYPE) + 300;

// ── Полоса под окном Chrome: состояния и путь отправки ───────────────────────
const hookNames = (code) => code.map((l) => /const \[(\w+), set\w+\] = useState/.exec(l)).filter(Boolean).map((m) => m[1]);
const valT = (v) => (Array.isArray(v) ? fillL(UI.items, { n: v.length }) : typeof v === 'string' ? '"' + v + '"' : v && typeof v === 'object' ? '{…}' : String(v));
function walletsOf(b, names) {
  if (!isLive(b)) return [];
  const st = b.state || {};
  return names.map((n, i) => ({ n, v: 'A:' + i in st ? valT(st['A:' + i]) : null })).filter((w) => w.v != null);
}
function flowOf(rows, names, h) {
  const steps = [{ t: h && h.type === 'onClick' ? UI.flowClick : UI.flowSubmit, k: 'click' }];
  if (rows.reload) { steps.push({ t: UI.flowReload, k: 'reload' }); return steps; }
  const q = rows.queue || [], ch = rows.changed || [];
  if (ch.length) {
    ch.forEach((k) => {
      const es = q.filter((x) => x.key === k);
      if (!es.length) return;
      steps.push({ t: fillL(UI.flowSet, { k: names[+k.split(':')[1]] || k, a: valT(es[0].from), b: valT(es[es.length - 1].to) }), k: 'set' });
    });
    steps.push({ t: UI.flowRedraw, k: 'down' });
  } else steps.push({ t: q.length ? UI.flowSame : UI.flowNone, k: 'none' });
  return steps;
}
function R20Bar({ b, names, fl, flk }) {
  const pick = usePick();
  const ws = walletsOf(b, names);
  return (
    <div className="r19-bar r20-bar" translate="no">
      {ws.length ? (
        <div className="r19-ws"><span className="r19-wl">{pick(UI.wallets)}</span>{ws.map((w) => { const v = typeof w.v === 'string' ? w.v : pick(w.v); return <span key={w.n + ':' + v} className={'r19-w' + (w.n === names[0] ? ' is-app' : '')}><span>{w.n}</span><b>{v}</b></span>; })}</div>
      ) : null}
      {fl ? (
        <div key={flk} className="r19-fl">
          {fl.map((s, i) => <span key={i} className={'r19-st is-' + s.k} style={{ '--i': i }}>{i ? <i aria-hidden="true">{s.k === 'down' ? '↓' : '→'}</i> : null}<span>{pick(s.t)}</span></span>)}
        </div>
      ) : null}
    </div>
  );
}
// Окно кода и окно Chrome. fold — свернуть массив героев; onPress({ rows, h, next }) — после каждого события страницы.
function R20Duo({ code, ed, b, bkey, under, cls, croot, tab0, quiet, flash, onPress, nofold, children }) {
  const own = useRef(null);
  const root = croot || own;
  const first = tab0 || 'console';
  const [tab, setTab] = useState(first);
  const [cur, setCur] = useState(b);
  const [fl, setFl] = useState(null);
  const [flk, setFlk] = useState(0);
  const names = hookNames(code);
  useEffect(() => { setCur(b); setFl(null); setTab(b && (b.rt || b.overlay) ? 'console' : first); }, [bkey, b]); // eslint-disable-line react-hooks/exhaustive-deps
  const onEv = (rows, h, next) => {
    const sub = h && (h.type === 'onSubmit' || h.submit || h.form);
    if (sub || rows.reload) { setFl(flowOf(rows, names, h)); setFlk((k) => k + 1); }
    if (next) setCur(next);
    if (rows.some((x) => x.lvl === 'error') || (next && next.rt)) setTab('console');
    if (onPress) onPress({ rows, next, h });
  };
  const e2 = ed || {};
  useLineInView(root, Math.max(0, ...[].concat(e2.add || [], e2.hl || [])));
  const f = nofold ? { lines: code, nums: null } : foldOf(code);
  return (
    <div className={'kz-scene r3-duo r12-duo r13-duo r19-duo r20-duo' + (cls ? ' ' + cls : '')} ref={root}>
      <div className="r3-col r12-c">
        <RxEditor code={f.lines} nums={f.nums || undefined} tabs={[AF]} cur={AF} {...e2} cls={'r4-tight r12-ed' + (e2.cls ? ' ' + e2.cls : '')} />
        {under || null}
      </div>
      <div className={'r12-right' + (quiet ? ' is-quiet' : '')}>
        <RxChrome key={bkey} b={b} css={R20_CSS} dev devTab={tab} onDevTab={setTab} react flash={flash} onEv={onEv} cls="r12-br" empty={!b} />
        <R20Bar b={cur} names={names} fl={fl} flk={flk} />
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
    onChange={(e) => o.set(e.target.value.slice(0, 90))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); o.enter(); } }} />
);

// Коробки S3: push кладёт в старую коробку (React: «та же»), три точки высыпают героев в новую.
const BOX0 = ['Kodi', 'Robo', 'Zap', 'Lola'];
function R20Boxes({ ph }) {
  const pick = usePick();
  if (!ph) return null;
  return (
    <div className="r20-boxes" translate="no">
      <div className={'r20-box' + (ph === 1 ? ' is-on' : '')}>
        <b>{pick(UI.boxOld)}</b>
        <div className="r20-chips">{BOX0.map((n) => <span key={n}>{n}</span>)}{ph >= 1 ? <span className="is-push">Ali</span> : null}</div>
        <em className="is-same">{pick(UI.eyeSame)}</em>
      </div>
      {ph >= 2 ? (
        <div className="r20-box is-new is-on">
          <b>{pick(UI.boxNew)}</b>
          <div className="r20-chips">{BOX0.map((n, i) => <span key={n} className="is-pour" style={{ '--i': i }}>{n}</span>)}<span className="is-push is-pour" style={{ '--i': 4 }}>Ali</span></div>
          <em className="is-new">{pick(UI.eyeNew)}</em>
        </div>
      ) : null}
    </div>
  );
}

// =============================================================================
// S1. КРЮЧОК — 1) форма без preventDefault: ученик добавляет героя — страница мигнула, всё пропало (адрес «/?»);
// 2) с preventDefault и push: в консоли 5, на странице 4. После второй отправки страница закрыта (буква в поле
// перерисовала бы App и показала героя из push).
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 2 : 0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const silent = useCanAnswer();
  const [wait, setWait] = useState(false);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  // Поля закрыты, пока Коди говорит: буква в поле перерисовала бы App и показала героя из push раньше времени.
  const onPress = ({ rows, h }) => {
    if (!(h && (h.type === 'onSubmit' || h.submit)) || wait) return;
    if (st === 0 && rows.reload) {
      setWait(true);
      later(1300, () => { sfx('soft', true); sayNow(c.say[1], 'sorry'); });
      later(3200, () => { setSt(1); setWait(false); });
    } else if (st === 1 && !rows.reload) {
      setSt(2);
      later(1300, () => {
        put({ done: true }); sfx('soft', true);
        log({ screenId: 's1', type: 'hook-form-push', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
        sayNow(c.say[2], 'think');
      });
    }
  };
  const canGo = useAdvanceGate(solved || st === 2, spoken);
  const code = st === 0 ? S1A_APP : S1B_APP;
  const hl = st === 0 ? [lnOf(S1A_APP, '<form')] : [lnOf(S1B_APP, 'preventDefault'), lnOf(S1B_APP, 'heroes.push'), lnOf(S1B_APP, 'console.log')];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={st === 2 ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={st === 2 ? c.askDone : c.ask} />
        <R20Duo code={code} b={pj(code)} bkey={'s1:' + Math.min(st, 1)} flash={st} cls={'r20-s1' + (canTap && silent && !wait && st < 2 ? ' is-try' : '')} quiet={st === 2 || wait || !canTap || !silent} onPress={onPress} ed={{ hl, add: st === 1 ? [lnOf(S1B_APP, 'preventDefault')] : [] }} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «onSubmit» — onSubmit у формы, preventDefault первой строкой, newHero из состояний; курсор печатает «Ali», «50»
// и жмёт «Qo'shish»: в консоли объект нового героя, страница на месте.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [hl, setHl] = useState(solved ? 1 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[700, () => setHl(1)]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { setHl(2); A.run(TYPE); }, wait: 600 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => put({ done: true }), wait: Math.max(300, durOf(TYPE) - 4000) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const lines = hl >= 2 ? [lnOf(S2_APP, 'const [name'), lnOf(S2_APP, 'const [power'), lnOf(S2_APP, 'const newHero')] : [lnOf(S2_APP, '<form'), lnOf(S2_APP, 'handleSubmit(event)'), lnOf(S2_APP, 'preventDefault')];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R20Duo code={S2_APP} b={pj(S2_APP)} bkey="s2" croot={root} cls="r20-s2 ms-root" ed={{ hl: hl ? lines : [] }}>
          {M.el}
        </R20Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОКАЗ «Новый массив» — push и setHeroes(heroes): курсор добавляет героя — ничего (коробка та же); [...heroes, newHero]:
// курсор добавляет — пятая карточка (разгадка). Под кодом — две коробки.
// =============================================================================
function S3({ p }) {
  const c = C.s3;
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 2 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const G = useGate();
  const left = useSince();
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[900, () => A.run(TYPE, () => { setPh(1); G.done(); })]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => G.when(() => A.later(1400, () => setPh(2))), get wait() { return left(RUN1) + 1800; } },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => A.run(TYPE), wait: durOf(TYPE) + 300 },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = ph >= 2 ? S3B_APP : S3A_APP;
  const hl = ph >= 2 ? [lnOf(S3B_APP, 'setHeroes([...')] : [lnOf(S3A_APP, 'heroes.push'), lnOf(S3A_APP, 'setHeroes(heroes)')];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R20Duo code={code} b={pj(code)} bkey={'s3:' + (ph >= 2 ? 1 : 0)} flash={ph >= 2} croot={root} cls="r20-s3 ms-root" ed={{ hl, add: ph >= 2 && !solved ? hl : [] }} under={<R20Boxes ph={ph} />}>
          {M.el}
        </R20Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОЛЕ — R1 <form ¤={handleSubmit}> → onSubmit (onClick: щелчок в поле добавляет пустого героя; onsubmit — перезагрузка);
// R2 event.¤; → preventDefault() (без скобок, preventdefault(), stopPropagation() — перезагрузка). Проверка — курсор
// щёлкает в поле, печатает и жмёт «Qo'shish».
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
  const noOf = (w) => c.no[w === 'other' && r === 1 ? 'other2' : w] || c.no.other;
  const check = () => {
    if (!canTap) return;
    const v = val.trim();
    const r0 = s4Check(v, r);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (r0.why === 'cyr' || !r0.b) { T.miss(noOf(r0.why), sayNow); return; }
    setRes(r0); setStamp((k) => k + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(noOf(r0.why), sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true); sayNow(c.ok, 'cheer');
      if (r === 0) {
        A.later(3000, () => { setR(1); setVal(''); setRes(null); setOk(false); setStamp((k) => k + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
      } else {
        put({ done: true });
        log(logOf(T, 's4', 'gap-submit', { answer: v }));
      }
    };
    if (!isLive(r0.b)) { fin(); return; }
    setBusy(true);
    A.later(500, () => A.run(S4_ACTS, fin, true));
  };
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: pick(c.ph[r]), enter: check, set: (v) => { setVal(v); if (T.msg) T.setMsg(null); } });
  const base = r === 0 ? appOf({ form: 'id="hero"' }) : appOf({ body: ['event.…;', NH, SPREAD] });
  const code = ok || busy ? R.file(val.trim()) : base;
  const edit = ok || busy ? null : (k) => (k === R.line ? slotLine(R.slot, field) : null);
  const b = res ? res.b : pj(r === 0 ? base : appOf({ body: [NH, SPREAD] }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R20Duo code={code} b={b} bkey={'s4:' + r + ':' + stamp} flash={stamp} croot={root} cls="r20-s4 ms-root" quiet={!busy}
          ed={{ edit, dirty: !ok && !busy, add: ok ? [R.line] : [], hl: ok || busy ? [] : [R.line] }}
          under={<CheckRow can={canTap} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} />}>
          {M.el}
        </R20Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПОЛЕ — setHeroes(¤) → [...heroes, newHero] (push — число и белая страница; [heroes, newHero] — пустая карточка и
// предупреждение key; [newHero] — старые пропали; newHero — белая страница; [newHero, ...heroes] — новый сверху).
// Проверка — курсор добавляет героя; скрыто — вторая отправка, героев шесть.
// =============================================================================
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [val, setVal] = useState(solved ? S5_SAMPLE : '');
  const [res, setRes] = useState(null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const inRef = useRef(null);
  useEffect(() => { if (canTap && inRef.current) inRef.current.focus({ preventScroll: true }); }, [canTap]);
  const check = () => {
    if (!canTap) return;
    const v = val.trim();
    const r0 = s5Check(v);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (r0.why === 'cyr' || !r0.b) { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
    setRes(r0); setStamp((k) => k + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true); sayNow(c.ok, 'cheer');
      put({ done: true });
      log(logOf(T, 's5', 'gap-spread', { answer: v }));
    };
    if (!isLive(r0.b)) { fin(); return; }
    setBusy(true);
    A.later(500, () => A.run(TYPE, fin, true));
  };
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: 21, ph: pick(c.ph), enter: check, set: (v) => { setVal(v); if (T.msg) T.setMsg(null); } });
  const base = appOf({ body: [PD, NH] });
  const code = ok || busy ? s5File(val.trim()) : base.slice(0, S5_LINE - 1).concat(['    setHeroes(…);'], base.slice(S5_LINE - 1));
  const edit = ok || busy ? null : (k) => (k === S5_LINE ? slotLine(S5_SLOT, field) : null);
  const b = res ? res.b : pj(base);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R20Duo code={code} b={b} bkey={'s5:' + stamp} flash={stamp} croot={root} cls="r20-s5 ms-root" quiet={!busy}
          ed={{ edit, dirty: !ok && !busy, add: ok ? [S5_LINE] : [], hl: ok || busy ? [] : [S5_LINE] }}
          under={<CheckRow can={canTap} onCheck={check} sample={S5_SAMPLE} show={T.lad.lv >= 3 && !ok} />}>
          {M.el}
        </R20Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: без preventDefault — перезагрузка (близнец — новый в конце); [newHero, ...heroes] —
// новый сверху (близнец — в конце); пустая отправка без проверки — пустая карточка (близнец с проверкой — ничего).
// Верный вариант — kindOf; после ответа страница открывается, курсор отправляет форму.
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
  const Q = S6_R[r];
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.ask, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || done, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const code = twin ? Q.t : Q.a;
  const opts = twin ? Q.ot : Q.oa;
  const kind = kindOf(code, Q.acts);
  const ri = opts.indexOf(kind);
  const next = () => {
    if (r + 1 >= S6_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null); setOpen(false);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i); sfx('tap', true);
    if (!twin) log({ screenId: 's6', type: 'predict-form', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: opts[i], round: r + 1 });
    const verdict = () => {
      if (ok) { sfx('ok', true); sayNow(c.right, 'cheer'); A.later(2800, next); return; }
      miss.current += 1;
      const m = zwN(c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      A.later(4000, () => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); setOpen(false); } });
    };
    A.later(400, () => { setOpen(true); A.later(500, () => A.run(Q.acts, verdict, true)); });
  };
  const ln = [Q.line];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg && ans !== null && ans !== ri} />
        <R20Duo code={code} b={open ? pj(code) : null} bkey={'s6:' + r + ':' + twin + ':' + open} quiet croot={root} cls="r20-s6 ms-root"
          ed={{ hl: ln }}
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
        </R20Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. ПОКАЗ «Очистка и проверка» — поля остаются полными; setName(""), setPower("") — поля пустые; if (name === "") return —
// пустая отправка ничего не добавляет.
// =============================================================================
function S7({ p }) {
  const c = C.s7;
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 2 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const G = useGate();
  const left = useSince();
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[900, () => A.run(TYPE, () => G.done())]]);
  const B2 = ['t0:Bo', 't1:40', 's'];
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    // 21.12.2026 (docs/resheniya-react/ujatie-rechi.md): очистка полей идёт под вторую реплику, курсор быстрее —
    // раньше после первой реплики было ~9 с тишины.
    { act: () => G.when(() => { setPh(1); A.later(500, () => A.run(B2, null, true)); }), get wait() { return left(RUN1) + 300; } },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { get wait() { return left(RUN1 + 500 + durOf(B2, true) + 400); } },
    { say: [{ text: c.say[2], pose: 'explain' }] },
    { act: () => { setPh(2); A.later(700, () => A.run(['s'])); }, wait: 900 + durOf(['s']) + 600 },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = ph === 0 ? S7A_APP : ph === 1 ? S7B_APP : S7C_APP;
  const hl = ph === 0 ? [] : ph === 1 ? [lnOf(S7B_APP, 'setName("")'), lnOf(S7B_APP, 'setPower("")')] : [15, 16, 17];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R20Duo code={code} b={pj(code)} bkey={'s7:' + ph} flash={ph} croot={root} cls="r20-s7 ms-root" ed={{ hl, add: !solved ? hl : [] }}>
          {M.el}
        </R20Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — R1 нет preventDefault (перезагрузка); R2 push и setHeroes(heroes) (ничего, сразу после отправки);
// R3 поля не чистятся. В начале раунда курсор отправляет форму — видно поломку; сначала строка, потом правка из трёх.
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
        if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-form')); return; }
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
        <R20Duo code={code} b={pj(code)} bkey={'s8:' + r + ':' + stamp} flash={fixed} croot={root} cls="r20-s8 ms-root" quiet={!busy}
          ed={{ tap, add: phase === 'ok' ? R.lines : [] }}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes r18-fixes r20-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}>
                  <span className="r5-fixln">{o.t.map((t, j) => <span key={j} className="r18-sl"><RxLine t={t} /></span>)}</span>
                </button>
              ))}
            </div>
          ) : null}>
          {M.el}
        </R20Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЯ ФОРМА ЛАВКИ — пять мест: event.¤; if (¤) { return; }, setItems(¤);, строка очистки, <form ¤={handleSubmit}>.
// Проверка — курсор добавляет «Qilich 50», «Kalit 20» и отправляет пустую форму; список сверяется сразу после каждой
// отправки; скрыто — другие товары. Чек-лист из четырёх пунктов.
// =============================================================================
const S9_EMPTY = { pd: '', chk: '', set: '', clr: '', at: '' };
const S9_SLOT = { pd: '    event.¤;', chk: '    if (¤) { return; }', set: '    setItems(¤);', clr: '    ¤', at: '      <form ¤={handleSubmit}>' };
const S9_W = { pd: 17, chk: 12, set: 18, clr: 26, at: 9 };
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
      // Пятое поле (атрибут формы) ниже края окна кода — курсор встаёт в первое пустое, окно доезжает до него.
      T.note(c.no.fill, sayNow);
      const nx = ['pd', 'chk', 'set', 'clr', 'at'].find((x) => !f[x].trim());
      const el = nx && document.querySelector('[data-v="in-' + nx + '"]');
      if (el) el.focus();
      return;
    }
    if (r0.why === 'cyr' || r0.why === 'syntax') { setRes(r0); setStamp((s) => s + 1); T.miss(c.no[r0.why], sayNow); return; }
    setRes(r0); setStamp((s) => s + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.hidden, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      put({ done: true, f: r0.f }); store.set('r20Own', { f: r0.f });
      log(logOf(T, 's9', 'own-form', { answer: r0.f, artifact: { type: 'react-form' } }));
      sayNow(c.ok, 'cheer');
      A.later(500, () => celebrate());
    };
    if (!isLive(r0.b)) { fin(); return; }
    setBusy(true);
    A.later(500, () => A.run(S9_RUN, fin, true));
  };
  useCtrlS(canTap, save);
  const keys = ['pd', 'chk', 'set', 'clr', 'at'];
  const inp = (key) => fieldOf({ val: f[key], can: canTap, bad: !!T.msg, w: S9_W[key], ph: pick(c.ph[key]), dv: 'in-' + key, label: key,
    enter: () => {
      const nx = keys.find((x) => !f[x].trim());
      if (nx && nx !== key) { const el = document.querySelector('[data-v="in-' + nx + '"]'); if (el) { el.focus(); return; } }
      save();
    },
    set: (v) => { setF((o) => Object.assign({}, o, { [key]: v })); if (T.msg) T.setMsg(null); } });
  const lines = (ok || busy) && res ? shopOf(res.f) : shopOf({ pd: '…', chk: '…', set: '…', clr: '', at: 'on…' });
  const edit = ok || busy ? null : (n) => {
    const k = keys.find((x) => S9_LN[x] === n);
    return k ? slotLine(S9_SLOT[k], inp(k)) : null;
  };
  const b = res && res.b ? res.b : pj(shopOf({ pd: 'type', chk: 'false', set: 'items', clr: '', at: 'onSubmit' }));
  const chk = res && res.chk && !busy ? res.chk : {};
  const live = [!!chk.noReload, !!chk.end, !!chk.noEmpty, !!chk.clean];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R20Duo code={lines} b={b} bkey={'s9:' + stamp} flash={stamp} croot={root} cls="r20-s9 ms-root" nofold quiet={!busy}
          ed={{ edit, dirty: !ok, add: ok ? keys.map((k) => S9_LN[k]) : [] }}
          under={(
            <>
              <div className="r3-row r5-row">
                <SaveBtn can={canTap} onSave={save} />
                {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no">{['event.' + S9_OK.pd + ';', 'if (' + S9_OK.chk + ') { return; }', 'setItems(' + S9_OK.set + ');', S9_OK.clr, '<form ' + S9_OK.at + '={handleSubmit}>'].map((t, i) => <span key={i} className="r18-sl"><RxLine t={t} /></span>)}</span> : null}
              </div>
              <ul className="r3-chk r4-chk r19-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
            </>
          )}>
          {M.el}
        </R20Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки onSubmit · preventDefault() · [...eski, yangi] · tozalash; форма ученика из S9 (store.r20Own;
// без неё — форма героев): курсор добавляет товар (героя). Мост к Уроку 21 «Поиск и фильтрация».
// =============================================================================
const E1_ROLES = [['sub', '#FA4F28'], ['pd', '#7B5CD6'], ['spread', '#0FA38E'], ['clean', '#B45309']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const mine = store.get('r20Own');
  const own = mine ? shopOf(mine.f) : null;
  const useOwn = !!(own && isLive(pj(own)));
  const code = useOwn ? own : GOOD;
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
  useAt(true, [[1200, () => A.run(useOwn ? ['t0:Uzuk', 't1:40', 's'] : TYPE)]]);
  const demo = useKzDemo({ run: true, spoken, sayNow, say, steps: [
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { say: [{ text: c.say[2], pose: 'celebrate' }] }
  ] });
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const hl = useOwn ? [S9_LN.pd, S9_LN.set, S9_LN.clr, S9_LN.at] : [lnOf(code, 'preventDefault'), lnOf(code, 'setHeroes([...'), lnOf(code, '<form')];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo || demo.done} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r12-end r13-end">
          <R20Duo code={code} b={pj(code)} bkey="e1" croot={root} cls="r12-e1 r19-e1 r20-e1 ms-root" nofold={useOwn} ed={{ hl }}>
            {M.el}
          </R20Duo>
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
  { id: 's5', code: 'LEVEL-2', Comp: S5 },
  { id: 's6', code: 'PREDICT', Comp: S6 },
  { id: 's7', code: 'SHOW', Comp: S7 },
  { id: 's8', code: 'LEVEL-3', Comp: S8 },
  { id: 's9', code: 'LEVEL-4', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
