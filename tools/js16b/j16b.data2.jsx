// ── Урок 29, экраны S4–S7 и E2 (продолжение j16b.data.jsx) ───────────────────────────────────────────────────────────────────
const K_EVENTS = ['click', 'dblclick', 'contextmenu', 'mousedown', 'mouseup', 'mouseover', 'mouseout', 'mouseenter', 'mouseleave', 'mousemove', 'pointerdown', 'pointerup', 'keydown', 'keyup', 'keypress', 'beforeinput', 'input', 'change', 'focus', 'blur', 'focusin', 'focusout', 'submit', 'reset', 'select', 'scroll', 'wheel', 'resize', 'load', 'online', 'offline', 'paste', 'copy', 'cut', 'touchstart', 'touchend', 'drag', 'drop'];
const CLICK_EV = ['click', 'dblclick', 'mousedown', 'mouseup', 'pointerdown', 'pointerup', 'touchstart', 'touchend'];
const KEY_EV = ['keydown', 'keypress', 'keyup'];
const PROPS_SEL = ['id', 'type', 'length', 'name', 'form', 'size', 'multiple', 'disabled', 'className', 'title', 'hidden', 'dir', 'lang', 'style', 'classList', 'outerHTML', 'defaultValue', 'defaultChecked', 'indeterminate', 'checked', 'value', 'textContent', 'innerText', 'innerHTML'];
// Лестница причин события: общая для S4 R2.
function evReason29(v, M) {
  const lc = v.toLowerCase();
  if (lc.slice(0, 2) === 'on' && K_EVENTS.indexOf(lc) < 0 && K_EVENTS.indexOf(lc.slice(2)) >= 0) return M.onPrefix28;
  if (K_EVENTS.indexOf(lc) >= 0 && v !== lc) return M.caseEv28;
  if (v === 'input') return M.inputEach;
  if (KEY_EV.indexOf(v) >= 0) return M.keyEach;
  if (v === 'blur' || v === 'focusout') return M.blurEv;
  if (CLICK_EV.indexOf(v) >= 0) return M.clickEv29;
  if (K_EVENTS.indexOf(v) >= 0) return M.otherEvent29;
  return M.noEvent29;
}
const snapKs = (tr) => (tr.clicks5 || []).filter((c) => c.n).map((c) => c.st1);
const bodyIx = (tr) => tr.page.nodes.find((n) => n.tag === 'body').ix;
// Таблица: по строке на действие. mk(s, k) → { want, got, ok } для снимка s после шага k.
function pickRows29(tr, ixs, mk, pick) {
  const ks = snapKs(tr);
  return dom7Snaps(tr, ixs).map((s, i) => Object.assign({ head: rowHead(s, pick) }, mk(s, ks[i])));
}

// ── S4 · LEVEL «Настройки слушают»: три раунда — свойство value списка, событие change у поля, свойство checked флажка ─────────────
const S4_PAGE = ['menu', 'menuS', 'sound'];
const S4_GI = [3, 5, 3];
const S4_SPEC = (r, l) => (r === 0 ? [{ pick: 'hard' }, { pick: 'easy' }, { pick: 'normal' }] : r === 1 ? [{ type: O('ali', l) }, { enter: true }] : [{ tick: true }, { tick: true }, { tick: true }]);
const s4Code = (r, v, l) => (r === 0 ? [Q_LEVEL, Q_INFO, 'function show() {', '  info.textContent = "' + O('levelPre', l) + '" + level.' + v + ';', '}', LST('level', 'change', 'show')]
  : r === 1 ? [Q_NAME, Q_SAVED, 'function save() {', '  saved.textContent = "' + O('savedPre', l) + '" + nameInp.value;', '}', 'nameInp.addEventListener("' + v + '", save);']
    : [Q_SOUND, Q_SND, 'function show() {', '  snd.textContent = "' + O('sndPre', l) + '" + sound.' + v + ';', '}', LST('sound', 'change', 'show')]);
function s4Rows(r, tr, P, l, pick) {
  const ix = P.byId(r === 0 ? 'info' : r === 1 ? 'saved' : 'snd');
  const init = O('savedPre', l) + '—';
  const ali = O('ali', l);
  return pickRows29(tr, [ix], (s) => {
    const got = s.texts[ix];
    const want = r === 0 ? O('levelPre', l) + (s.state ? s.state.v : '') : r === 1 ? (s.kind === 'enter' ? O('savedPre', l) + ali : init) : O('sndPre', l) + String(!!s.tog);
    return { want, got, ok: got === want };
  }, pick);
}
const s4Ok = (r, t, P, l) => {
  if (t.syn || errOf(t)) return false;
  const rows = s4Rows(r, t, P, l, (x) => x);
  return r === 0 ? rows.length === 3 && rows.every((x) => x.ok) : r === 1 ? rows.length === 4 && rows.every((x) => x.ok) : rows.length === 3 && rows.every((x) => x.ok);
};
function s4Check(r, v, P, l) {
  const R = C.s4.rounds[r], M = R.msgs, G = C.s4.msgs;
  if (!v) return { m: R.empty, empty: true };
  const code = s4Code(r, v, l);
  let tr = null;
  const run = () => { if (!tr) tr = runSer(code, P, S4_SPEC(r, l)); return tr; };
  const res = (m, ran) => ({ m, code: ran ? code : null, tr: ran ? run() : null });
  const bad = (t) => !!t.syn || !!errOf(t);
  if (r === 1) {
    if (CYR.test(v)) return res(M.cyrEv);
    if (/["'`(),;]/.test(v)) return res(M.wholeEv);
    if (bad(run())) return res(G.other, true);
    if (s4Ok(1, run(), P, l)) return res(null, true);
    return res(evReason29(v, M), true);
  }
  if (CYR.test(v)) return res(G.cyrJs);
  const t = run();
  if (s4Ok(r, t, P, l)) return res(null, true);
  if (v[0] === '.') return res(M.dotTwice);
  if (r === 0 && /^value\s*\(/i.test(v)) return res(M.callValue);
  if (r === 2 && /^checked\s*\(/i.test(v)) return res(M.callChecked);
  if (/["'`\s()+=;]/.test(v) || new RegExp('\\b' + (r === 0 ? 'level' : 'sound') + '\\b').test(v)) return res(M.whole);
  if (bad(t)) return res(G.other, true);
  const ix = P.byId(r === 0 ? 'info' : 'snd');
  const txt = dom7Snaps(t, [ix]).map((s) => s.texts[ix]).join(' ');
  const lc = v.toLowerCase();
  if (r === 0) {
    if ((v === 'textContent' || v === 'innerText') && txt.indexOf(O('easy', l)) >= 0 && txt.indexOf(O('hard', l)) >= 0) return res(M.allText, true);
    if (v === 'innerHTML') return res(M.allHtml, true);
    if (v === 'text') return res(M.noText, true);
    if (v === 'selectedIndex') return res(M.index, true);
    if (v === 'checked') return res(M.checkedSel, true);
    if (lc === 'value') return res(M.caseValue, true);
    if (/\[object [A-Za-z]*(Collection|NodeList)\]/.test(txt)) return res(M.collection, true);
    if (/undefined/.test(txt)) return res(M.undef, true);
    return res(M.wrongProp29, true);
  }
  if (v === 'value') return res(M.valueOn, true);
  if (v === 'textContent' || v === 'innerText' || v === 'innerHTML') return res(M.textOfBox, true);
  if (lc === 'checked') return res(M.caseChecked, true);
  if (/undefined/.test(txt)) return res(M.undefBox, true);
  return res(M.wrongPropBox, true);
}
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [okR, setOkR] = useState(solved);
  const ty = useTagTyping({ max: 24 });
  const TR = c.rounds[r];
  const P = PM[S4_PAGE[r]];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const okCode = s4Code(2, 'checked', lang);
  const [shown, setShown] = useState(solved ? okCode : null);
  const [tr, setTr] = useState(() => (solved ? runSer(okCode, PM.sound, S4_SPEC(2, lang)) : null));
  const [runN, setRunN] = useState(0);
  const A = useDomAnim7(tr, r + ':' + runN, 520, 200, shown);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0 });
  const third = useRef(false), emp = useRef(0);
  const [waitNext, setWaitNext] = useState(false);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const led = useIdleLed(canTap && !okR && !ty.val, 0);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => {
    if (!waitNext || !spoken || (tr && A.fresh)) return;
    setWaitNext(false);
    tm.current = setTimeout(() => {
      setR((x) => x + 1); setOkR(false); setShown(null); setTr(null); ty.setVal(''); T.setMsg(null); T.lad.clear();
      rs.current = { tries: 0, misses: 0 };
      sayNow(c.rounds[r + 1].ask, 'explain');
    }, reduceMotion() ? 100 : 700);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = () => {
    if (!canTap || okR || waitNext) return;
    const v = stripSemi(ty.val);
    const res = s4Check(r, v, P, lang);
    if (res.empty) { T.setMsg(zwN(res.m, ++emp.current)); sayNow(res.m, 'think'); return; }
    rs.current.tries += 1;
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    if (res.m) { rs.current.misses += 1; missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0 };
    if (r < 2) { sfx('ok', true); tm.current = setTimeout(() => { sayNow(TR.right, 'smile'); setWaitNext(true); }, domMs2(res.tr, 520, 200)); return; }
    put({ done: true });
    const allMiss = stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0);
    const h = helpOf(hm, third.current, allMiss);
    log(T.logRec('s4', 'fill-change', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, solved: solvedOf(h) }, h)));
    sfx('win', true);
    tm.current = setTimeout(() => sayNow(joinL(TR.right, c.ok), 'cheer'), domMs2(res.tr, 520, 200));
  };
  const code = shown || s4Code(r, '¤', lang);
  const gap = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 24, led, false);
  const AA = tr ? A : null;
  const q = (k) => <span key={k} className="j1-str">"</span>;
  const gi = S4_GI[r];
  const lines = codeLines(code, AA).map((x, i) => {
    if (okR || i !== gi) return x;
    const cls = 'is-hl j1-line' + execCls(AA, gi + 1);
    if (r === 0) return codeLine('l' + gi, kp(jsParts('  info.textContent = "' + O('levelPre', lang) + '" + level.'), 'a').concat([<span key="gw" className="j10-gw">{gap}{kp(jsParts(';'), 'b')}</span>]), { d: 1, cls });
    if (r === 1) return codeLine('l' + gi, kp(jsParts('nameInp.addEventListener('), 'a').concat([<span key="gw" className="j10-gw">{q('q1')}{gap}{q('q2')}{kp(jsParts(', save);'), 'b')}</span>]), { d: 0, cls });
    return codeLine('l' + gi, kp(jsParts('  snd.textContent = "' + O('sndPre', lang) + '" + sound.'), 'a').concat([<span key="gw" className="j10-gw">{gap}{kp(jsParts(';'), 'b')}</span>]), { d: 1, cls });
  });
  const rows = tr ? s4Rows(r, tr, P, lang, pick) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === 2) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j13-gap j27-s5 j28-s5 j29-s4 j27-r' + r + (tr ? '' : ' is-norun')} left={<>
          <span className="j1-dots">{[0, 1, 2].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {rows ? <PickTable rows={rows} /> : null}
          {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
        </>} right={<PageSide7 P={P} A={AA} live={okR ? LIVE_ON : null} />} />
        {!okR ? <KeyRow keys={[]} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 1} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S5 · LEVEL «Тема по выбору»: три места × кусочек → ключ; потом видимая серия и скрытая страница с другим порядком и надписями ─────
const S5_EXP = ['v', 'sea', 'chg'];
const S5_TOK = (l) => [{ id: 'v', t: 'value' }, { id: 'sea', t: '"sea"' }, { id: 'chg', t: '"change"' }, { id: 'tc', t: 'textContent' }, { id: 'ck', t: 'checked' }, { id: 'dz', t: '"' + O('sea', l) + '"' }, { id: 'cl', t: '"click"' }];
const s5Code = (a, b, e) => ['let theme = document.querySelector("#theme");', 'function paint() {', '  if (theme.' + a + ' === ' + b + ') {', '    document.body.classList.add("sea");', '  } else {', '    document.body.classList.remove("sea");', '  }', '}', 'theme.addEventListener(' + e + ', paint);'];
function s5Miss(k, id) {
  const M = C.s5.msgs;
  if (k === 0) return id === 'tc' ? M.allText5 : id === 'ck' ? M.checkedSel5 : M.p1;
  if (k === 1) return id === 'dz' ? M.textPiece : M.p2;
  return id === 'cl' ? M.clickPiece : M.p3;
}
const S5_VIS = [{ pick: 'sea' }, { pick: 'light' }, { pick: 'sea' }];
const S5_HID = [{ pick: 'light' }, { pick: 'sea' }, { pick: 'forest' }];
function s5Rows(tr, pick) {
  const bix = bodyIx(tr);
  return pickRows29(tr, [], (s, k) => { const on = clsAt(tr, bix, k).indexOf('sea') >= 0; const want = s.state && s.state.v === 'sea'; return { want: want ? 'class: sea' : 'class: —', got: on ? 'class: sea' : 'class: —', ok: on === want }; }, pick);
}
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const TOK = useMemo(() => S5_TOK(lang), [lang]);
  const [placed, setPlaced] = useState(solved ? S5_EXP.slice() : []);
  const k = placed.length;
  const [order] = useState(() => shuffled(7));
  const [bad, setBad] = useState(null);
  const [ledK, setLedK] = useState(null);
  const [exK, setExK] = useState(null);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const posMiss = useRef([0, 0, 0]);
  const litUsed = useRef(false), third = useRef(false);
  const [phase, setPhase] = useState(solved ? 2 : 0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tokText = (id) => TOK.find((x) => x.id === id).t;
  const code = useMemo(() => s5Code('value', '"sea"', '"change"'), []);
  const trV = useMemo(() => runSer(code, PM.theme, S5_VIS), [PM, code]);
  const trH = useMemo(() => runSer(code, PM.theme2, S5_HID), [PM, code]);
  const A = useDomAnim7(phase === 1 ? trV : null, phase, 460, 120, code);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const tap = (id) => {
    if (!canTap || k >= 3) return;
    if (S5_EXP[k] !== id) {
      const j = posMiss.current[k]; posMiss.current[k] = j + 1;
      shake(setBad, id);
      const m = j === 0 ? s5Miss(k, id) : j === 1 ? c.hints[1] : j === 2 ? c.hints[2] : c.hintLit;
      if (j === 2) { setExK(k); third.current = true; }
      if (j >= 3) { setLedK(k); third.current = true; }
      missN(T, m, sayNow); return;
    }
    if (ledK === k) litUsed.current = true;
    if (T.lad.lv >= 3) third.current = true;
    T.hit(); sfx('pop', true); setLedK(null); setExK(null); T.lad.clear();
    const np = placed.concat([id]);
    setPlaced(np);
    if (np.length === 3) {
      const hmAt = { current: hm.current }, askedAt = T.lad.asked.current;
      setPhase(1);
      later(() => {
        setPhase(2);
        put({ done: true });
        const misses = posMiss.current.reduce((a, x) => a + x, 0);
        const h = helpOf(hmAt, third.current || litUsed.current, misses);
        log(T.logRec('s5', 'build-change', Object.assign({ correct: !litUsed.current && !third.current, firstTry: misses === 0, hints: askedAt, depth: hmAt.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, solved: solvedOf(h) }, h)));
        sfx('win', true); sayNow(c.ok, 'cheer');
      }, domMs2(trV, 460, 120) + 500);
    }
  };
  const done = k >= 3;
  let lines;
  if (done) lines = codeLines(code, phase === 1 ? A : null);
  else {
    const slot = (key, on) => <span key={key} className={'j7-slot j9-tokslot' + (on ? ' is-now' : '')} aria-hidden="true" />;
    const tokEl = (j) => (j < k ? <span key={'p' + j} className="j13b-tok">{kp(jsParts(tokText(placed[j])), 'p' + j)}</span> : slot('s' + j, j === k));
    lines = codeLines(code, null, () => ({ cls: ' j2-dim' }));
    lines[2] = codeLine('l2', kp(jsParts('  if (theme.'), 'a').concat([tokEl(0)], kp(jsParts(' === '), 'm'), [tokEl(1)], kp(jsParts(') {'), 'b')), { d: 1, cls: 'j1-line is-hl' });
    lines[8] = codeLine('l8', kp(jsParts('theme.addEventListener('), 'a').concat([tokEl(2)], kp(jsParts(', paint);'), 'z')), { d: 0, cls: 'j1-line is-hl' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const rowsV = phase === 2 ? s5Rows(trV, pick) : null;
  const rowsH = phase === 2 ? s5Rows(trH, pick) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-build j13-s6 j27-s6 j29-s5' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')} left={<>
          {!done ? <Goal text={c.goal} /> : null}
          <KzCode key={done ? 'full' + phase : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {done && phase === 1 ? <Hisob code={code} tr={trV} A={A} /> : null}
          <HtmlSrc P={PM.theme} A={phase === 1 ? A : null} />
          {rowsV ? <PickTable rows={rowsV} /> : null}
          {rowsH ? <PickTable rows={rowsH} title={UI.hiddenRows} /> : null}
          {showEx ? <HelpCode code={pick(c.example)} /> : null}
          {!done ? (
            <div className="j7-cards" translate="no">
              {order.map((ix) => {
                const tk = TOK[ix];
                const used = placed.indexOf(tk.id) >= 0;
                const ledB = ledK === k && S5_EXP[k] === tk.id;
                return (
                  <button key={tk.id} type="button" data-v={'c' + tk.id} disabled={!canTap || used} onClick={() => tap(tk.id)}
                    className={'j7-card' + (used ? ' is-used' : '') + (bad === tk.id ? ' is-bad' : '') + (ledB ? ' is-led' : '')}>
                    <code>{jsParts(tk.t)}</code>
                  </button>
                );
              })}
            </div>
          ) : null}
        </>} right={<PageSide7 P={PM.theme} A={phase === 1 ? A : null} live={phase === 2 ? LIVE_ON : null} />} />
      </Sheet>
    </StageB>
  );
}

// ── S6 · CHECK «Найди и почини»: строка → три исправления → запуск (серия); why после верного ─────────────────────────────────────
function s6Rounds(l) {
  const hard = O('hard', l), pre = O('timesPre', l), post = O('timesPost', l);
  const tms = post ? 'saved.textContent = "' + pre + '" + n + "' + post + '";' : 'saved.textContent = "' + pre + '" + n;';
  const soundFn = (cond) => [Q_SOUND, Q_SND, 'function show() {', '  if (' + cond + ') {', '    snd.textContent = "' + O('soundOn', l) + '";', '  } else {', '    snd.textContent = "' + O('soundOff', l) + '";', '  }', '}', LST('sound', 'change', 'show')];
  return [
    { page: 'menu', bug: 3, wrong: (i) => (i === 7 ? 'msgOk8' : 'msgOk'), spec: [{ pick: 'hard' }, { pick: 'easy' }],
      code: [Q_LEVEL, Q_INFO, 'function warn() {', '  if (level.value === "' + hard + '") {', '    info.textContent = "' + O('careful', l) + '";', '  }', '}', LST('level', 'change', 'warn')],
      fixes: [['ok', '  if (level.value === "hard") {'], ['lower', '  if (level.value === "' + hard.toLowerCase() + '") {'], ['text', '  if (level.textContent === "' + hard + '") {']] },
    { page: 'menuT', bug: 7, wrong: () => 'msgOk2', spec: [{ type: O('ali', l) }, { enter: true }],
      code: [Q_NAME, Q_SAVED, 'let n = 0;', 'function save() {', '  n++;', '  ' + tms, '}', LST('nameInp', 'input', 'save')],
      fixes: [['ok', LST('nameInp', 'change', 'save')], ['key', LST('nameInp', 'keydown', 'save')], ['case', LST('nameInp', 'Change', 'save')]] },
    { page: 'sound', bug: 3, wrong: () => 'msgOk3', spec: [{ tick: true }, { tick: true }],
      code: soundFn('sound.checked()'),
      fixes: [['ok', '  if (sound.checked) {'], ['str', '  if (sound.checked === "true") {'], ['on', '  if (sound.value) {']] }
  ];
}
function S6({ p }) {
  const c = C.s6;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const RD = useMemo(() => s6Rounds(lang), [lang]);
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const last = RD.length - 1;
  const [r, setR] = useState(solved ? last : 0);
  const [found, setFound] = useState(false);
  const [fix, setFix] = useState(solved ? 0 : null);
  const [okR, setOkR] = useState(solved);
  const [order, setOrder] = useState(() => shuffled(3));
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const [runN, setRunN] = useState(0);
  const lineMiss = useRef(0), fixMiss = useRef(0), perR = useRef([]);
  const [waitNext, setWaitNext] = useState(false);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  const litUsed = useRef(false);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'wonder' }]);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = RD[r];
  const P = PM[R.page];
  const TR = c.rounds[r];
  const fixes = R.fixes;
  const BUG = R.bug;
  const code = R.code.map((x, i) => (i === BUG && fix != null ? fixes[fix][1] : x));
  const tr = useMemo(() => runSer(code, P, R.spec), [code.join('|'), P]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim7(tr, r + ':' + runN, 460, 180, code);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => {
    if (!waitNext || !spoken) return;
    setWaitNext(false); setR((x) => x + 1); setOkR(false); setFound(false); setFix(null); setOrder(shuffled(3));
  }, [waitNext, spoken]); // eslint-disable-line react-hooks/exhaustive-deps
  const pr = () => { if (!perR.current[r]) perR.current[r] = { lineMisses: 0, fixMisses: 0 }; return perR.current[r]; };
  const hints = [TR.hint1, TR.hint2, found ? c.hint3 : c.hint3Line];
  const say = (m, pose) => { setMsg(m ? zwN(m, lineMiss.current + fixMiss.current) : null); sayNow(m, pose); };
  const sumOf = (kk) => perR.current.reduce((a, x) => a + ((x && x[kk]) || 0), 0);
  const finish = () => {
    put({ done: true });
    const misses = sumOf('lineMisses') + sumOf('fixMisses');
    const h = { selfSolved: hm.current < 3 && !litUsed.current && misses === 0, helped: hm.current > 0 || litUsed.current };
    log({ screenId: 's6', type: 'fix-change', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
    sayNow(joinL(joinL(TR.right, TR.why), c.ok), 'cheer');
  };
  const tapLine = (i) => {
    if (!canTap || solved || okR || waitNext) return;
    if (i === BUG) {
      if (found) return;
      if (lad.lv >= 3) litUsed.current = true;
      sfx('pop', true); setFound(true); setOrder(shuffled(3)); setMsg(null);
      return;
    }
    lineMiss.current += 1; pr().lineMisses += 1; shake(setBad, i); sfx('soft', true);
    say(c[R.wrong(i)], 'think');
    if (pr().lineMisses >= 2) lad.bump();
  };
  const pickFix = (j) => {
    if (!canTap || solved || okR || !found) return;
    const f = fixes[j];
    setFix(j); setRunN((x) => x + 1);
    const ms = domMs2(runSer(R.code.map((x, i) => (i === BUG ? f[1] : x)), P, R.spec), 460, 180);
    if (f[0] === 'ok') {
      if (lad.lv >= 3 || pr().fixMisses >= 2) litUsed.current = true;
      sfx('ok', true); setOkR(true); setMsg(null); pr();
      if (r === last) { tm.current = setTimeout(finish, ms); return; }
      tm.current = setTimeout(() => { sayNow(joinL(TR.right, TR.why), 'smile'); setWaitNext(true); }, ms);
      return;
    }
    fixMiss.current += 1; pr().fixMisses += 1; sfx('soft', true);
    setFound(false);
    tm.current = setTimeout(() => { say(TR.fixNo[f[0]], 'think'); }, Math.min(ms, 2200));
    lad.bump();
  };
  const lines = codeLines(code, A, (i) => ({
    cls: (i === BUG && found && !okR ? ' is-hl j6-picked' : '') + (okR && i === BUG ? ' is-found' : '') + (bad === i ? ' is-bad' : '') + (lad.lv >= 3 && !found && !okR && i === BUG ? ' is-hl' : ''),
    onTap: canTap && !solved && !okR ? () => tapLine(i) : null, disabled: !canTap
  }));
  const ask = found && !okR ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j7-fix j13-fix j27-s7 j29-s6 j27-r' + r + (fix == null ? ' is-norun' : '')} left={<>
          <span className="j1-dots">{RD.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {found && !okR ? (
            <div className="j6-fixes" translate="no">
              {order.map((j) => {
                const f = fixes[j];
                return (
                  <button key={r + ':' + j} type="button" data-v={'f' + f[0]} disabled={!canTap} onClick={() => pickFix(j)}
                    className={'j5-lineb kz-a-drop' + (lad.lv >= 3 && f[0] === 'ok' ? ' is-led' : '')}>
                    <code>{jsParts(f[1].trim())}</code>
                  </button>
                );
              })}
            </div>
          ) : null}
          {tr && fix != null ? <Hisob code={code} tr={tr} A={A} /> : null}
          {r === 0 ? <HtmlSrc P={P} A={fix != null ? A : null} /> : null}
        </>} right={<PageSide7 P={P} A={fix != null ? A : null} live={okR ? LIVE_ON : null} />} />
      </Sheet>
    </StageB>
  );
}

// ── S7 · TRANSFER «Своя настройка»: карточка → три поля (имя, тело, строка подписки); проверка — состояние страницы после каждого
// действия серии как у образца карточки: видимая серия и скрытая страница с другим порядком, надписями или стартовой галочкой ──────
const S7_BUSY = ['document', 'console', 'window', 'let', 'const', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'do', 'true', 'false', 'null',
  'undefined', 'new', 'class', 'this', 'typeof', 'switch', 'case', 'break', 'continue', 'default', 'in', 'of', 'delete', 'void', 'with', 'yield', 'await',
  'try', 'catch', 'finally', 'throw', 'import', 'export', 'super', 'extends', 'enum', 'static', 'location', 'top', 'NaN', 'Infinity'];
const S7_CARDS = [
  { key: 'color', lab: 'color', pg: 'rang', pg2: 'rang2', box: 'color', tgt: 'start', kind: 'sel', name: 'paint', body: () => 'start.style.backgroundColor = color.value;',
    q: ['let color = document.querySelector("#color");', 'let start = document.querySelector("#start");'], vis: [{ pick: 'gold' }, { pick: 'lightgreen' }, { pick: 'lightgray' }], hid: [{ pick: 'gold' }, { pick: 'lightblue' }] },
  { key: 'level', lab: 'levelLabel', pg: 'lvl', pg2: 'lvl2', box: 'level', tgt: 'info', kind: 'sel', name: 'warn',
    body: (l) => 'if (level.value === "hard") { info.textContent = "' + O('careful', l) + '"; } else { info.textContent = "' + O('luck', l) + '"; }',
    q: ['let level = document.querySelector("#level");', 'let info = document.querySelector("#info");'], vis: [{ pick: 'hard' }, { pick: 'normal' }, { pick: 'hard' }], hid: [{ pick: 'easy' }, { pick: 'hard' }] },
  { key: 'tips', lab: 'tips', pg: 'tips', pg2: 'tips2', box: 'tips', tgt: 'hint', kind: 'box', name: 'toggleHint', body: () => 'hint.classList.toggle("hidden", !tips.checked);',
    q: ['let tips = document.querySelector("#tips");', 'let hint = document.querySelector(".hint");'], vis: [{ tick: true }, { tick: true }, { tick: true }], hid: [{ tick: true }, { tick: true }] }
];
const s7Code = (cd, name, body, sub) => cd.q.concat(['function ' + name + '() {', '  ' + body, '}', sub]);
const s7Tgt = (P, cd) => (cd.tgt === 'hint' ? P.pg.nodes.find((n) => n.attr && /\bhint\b/.test(n.attr('class') || '')).ix : P.byId(cd.tgt));
// Что стоит на странице после шага: цвет кнопки, текст подписи или показ подсказки.
function s7Cell(cd, s, ix, l) { return cd.key === 'color' ? (s.bg[ix] || '—') : cd.key === 'level' ? s.texts[ix] : O(s.hid[ix] ? 'hidden' : 'shown', l); }
const s7Sig = (cd, s, ix) => (cd.key === 'color' ? s.bg[ix] : cd.key === 'level' ? s.texts[ix] : String(s.hid[ix]));
function s7Rows(cd, snaps, ref, ix, l, pick) {
  return snaps.map((s, i) => ({ s, w: ref[i] })).map((x) => ({ head: rowHead(x.s, pick), want: x.w ? s7Cell(cd, x.w, ix, l) : '', got: s7Cell(cd, x.s, ix, l), ok: !!x.w && s7Sig(cd, x.s, ix) === s7Sig(cd, x.w, ix) }));
}
const noQ = (x) => x.replace(/(["'`])(?:(?!\1).)*\1/g, '');
const unq = (x) => (CYR.test(noQ(x)) ? true : false);
function s7Check(card, name, body, sub, l, PM) {
  const M = C.s7.msgs;
  const cd = S7_CARDS[card];
  const P = PM[cd.pg], P2 = PM[cd.pg2];
  if (!name) return { m: M.empty1, empty: 1 };
  if (!body) return { m: M.empty2, empty: 1 };
  if (!sub) return { m: M.empty3, empty: 1 };
  const code = s7Code(cd, name, body, sub);
  const flags = { a: false, b: false, c: false, d: false };
  const res = (m, tr, ex) => Object.assign({ m, code: tr ? code : null, tr: tr || null, flags }, ex || {});
  if (unq(name) || unq(body) || unq(sub)) return res(M.cyrJs);
  if (!/^[A-Za-z_$][\w$]*$/.test(name)) return res(M.nameBadFn);
  if (S7_BUSY.indexOf(name) >= 0) return res(M.nameBusyFn);
  const own = (body.match(/\b(?:let|const|var)\s+([A-Za-z_$][\w$]*)/g) || []).map((x) => x.split(/\s+/)[1]);
  if ([cd.box, cd.tgt].indexOf(name) >= 0 || own.indexOf(name) >= 0) return res(M.nameTaken);
  const sn = sub.replace(/\s+/g, '');
  if (!/addeventlistener/i.test(sn)) return res(M.noListen29);
  if (!/\.addEventListener\(/.test(sn)) return res(M.listenCase);
  const mm = /\.addEventListener\((["'`])([^"'`]*)\1,(.+)\)$/.exec(sn);
  const ev = mm ? mm[2] : null, arg = mm ? mm[3] : '';
  if (ev && CYR.test(ev)) return res(M.cyrEv);
  flags.a = true;
  const VT = runSer(code, P, cd.vis);
  const errs = VT.items.filter((x) => x.type === 'err' && !x.inf);
  const cut = n0(VT);
  const e0 = errs.find((x) => x.st < cut) || null;
  if (VT.syn) return res(/already been declared/.test((errs[0] || {}).text || '') ? M.dupBox : M.syntax8, VT);
  if (e0) {
    const t = e0.text;
    const rm = /ReferenceError: ([\w$]+) is not defined/.exec(t);
    if (rm) return res(arg && new RegExp('^' + rm[1].replace(/\$/g, '\\$') + '\\b').test(arg) ? M.noFn8 : M.name27, VT);
    if (/before initialization/.test(t)) return res(M.other8, VT);
    if (/Assignment to constant/.test(t)) return res(M.constBox, VT);
    if (/parameter 2/.test(t)) return res(/^["'`]/.test(arg) ? M.strFn : new RegExp('^' + name + '\\(').test(arg) ? M.called28 : M.other8, VT);
    if (/\.(value|checked) is not a function/.test(t)) return res(M.callProp, VT);
    if (/addEventListener is not a function/.test(t)) return res(M.notEl29, VT);
    return res(M.other8, VT);
  }
  const listCard = cd.kind === 'sel';
  const okEv = listCard ? ['change', 'input'] : ['change', 'input', 'click'];
  if (ev && okEv.indexOf(ev) < 0) {
    const lc = ev.toLowerCase();
    if (lc.slice(0, 2) === 'on' && K_EVENTS.indexOf(lc) < 0 && K_EVENTS.indexOf(lc.slice(2)) >= 0) return res(M.onPrefix28, VT);
    if (K_EVENTS.indexOf(lc) >= 0 && ev !== lc) return res(M.caseEv28, VT);
    if (listCard && ['click', 'mousedown', 'mouseup', 'pointerdown'].indexOf(ev) >= 0) return res(M.clickSel, VT);
    if (!listCard && ['mousedown', 'mouseup', 'pointerdown', 'pointerup'].indexOf(ev) >= 0) return res(M.pressBox, VT);
    if (KEY_EV.indexOf(ev) >= 0) return res(M.keyEv29, VT);
    return res(K_EVENTS.indexOf(ev) >= 0 ? M.otherEvent29s : (M.noEvent29 || C.s4.rounds[1].msgs.noEvent29), VT);
  }
  flags.b = true;
  const ixV = s7Tgt(P, cd);
  const ev1 = errs.find((x) => x.st >= cut);
  if (ev1) {
    const t = ev1.text;
    if (/(value|checked) is not defined/.test(t)) return res(M.bareProp, VT);
    if (/is not defined/.test(t)) return res(M.typeName29, VT);
    if (/before initialization/.test(t)) return res(M.other8, VT);
    if (/Assignment to constant/.test(t)) return res(M.constBox, VT);
    if (/\.(value|checked) is not a function/.test(t)) return res(M.callProp, VT);
    if (/of null/.test(t) && /querySelector\(/.test(body)) return res(M.typeNull29, VT);
    if (/TypeError/.test(t)) return res(M.typeType29, VT);
    return res(M.other8, VT);
  }
  const sv = dom7Snaps(VT, [ixV]);
  if (sv.some((s) => s.miss)) return res(M.other8, VT);
  flags.c = sv.length > 0 && sv.every((s) => s.fns && s.fns.length > 0);
  if (!sv.some((s) => s.fns && s.fns.length)) return res(M.silent29, VT);
  const ref = s7Code(cd, cd.name, cd.body(l), LST(cd.box, 'change', cd.name));
  const RT = runSer(ref, P, cd.vis);
  const sr = dom7Snaps(RT, [ixV]);
  const same = sv.length === sr.length && sv.every((s, i) => s7Sig(cd, s, ixV) === s7Sig(cd, sr[i], ixV));
  const pickS = (x) => (x && typeof x === "object" ? (x[l] !== undefined ? x[l] : x.ru) : x);
  if (!same || !flags.c) {
    const ex = { table: s7Rows(cd, sv, sr, ixV, l, pickS) };
    const sets = VT.sets4 || [];
    const rx = (re) => re.test(body);
    if (card === 0 && sets.some((e) => e.ignored)) return res(M.colorIgnored, VT, ex);
    if (listCard) {
      if (rx(new RegExp('\\b' + cd.box + '\\.(textContent|innerHTML|innerText)\\b'))) return res(M.allText7, VT, ex);
      const labels = [].concat(Object.keys(OUT).filter((k) => ['easy', 'normal', 'hard', 'gold', 'gray', 'green'].indexOf(k) >= 0).map((k) => O(k, l).toLowerCase()));
      const qs = (body.match(/(["'`])((?:(?!\1).)*)\1/g) || []).map((x) => x.slice(1, -1).toLowerCase());
      if (qs.some((q) => labels.indexOf(q) >= 0)) return res(M.textNotValue, VT, ex);
      if (card === 1 && /\bif\b/.test(body) && !/\belse\b/.test(body) && sv.some((s) => s.texts[ixV] === O('careful', l))) return res(M.noElse, VT, ex);
      return res(M.table29, VT, ex);
    }
    if (rx(/\bif\s*\([^)]*\bchecked\s*=[^=]/)) return res(M.assignCheck, VT, ex);
    if (rx(new RegExp('\\b' + cd.box + '\\.value\\b'))) return res(M.valueOn7, VT, ex);
    if (rx(/checked\s*[=!]==?\s*["'`](true|false)["'`]/)) return res(M.strBool, VT, ex);
    if (rx(new RegExp('\\b' + cd.box + '\\.(textContent|innerText|innerHTML)\\b'))) return res(M.textOfBox7, VT, ex);
    if (rx(/\.toggle\(\s*(["'`])[^"'`]*\1\s*\)/)) return res(M.flipBox, VT, ex);
    return res(M.table29, VT, ex);
  }
  const ixH = s7Tgt(P2, cd);
  const HT = runSer(code, P2, cd.hid), RH = runSer(ref, P2, cd.hid);
  const sh = dom7Snaps(HT, [ixH]), srh = dom7Snaps(RH, [ixH]);
  const sameH = !errOf(HT) && sh.length === srh.length && sh.every((s, i) => s7Sig(cd, s, ixH) === s7Sig(cd, srh[i], ixH) && s.fns && s.fns.length > 0);
  if (!sameH) {
    const ex = { hiddenFail: true, table: s7Rows(cd, sv, sr, ixV, l, pickS).concat(s7Rows(cd, sh, srh, ixH, l, pickS).map((r) => Object.assign({}, r, { hidden: true }))) };
    const m = listCard ? (rx0(body, /\bselectedIndex\b/) ? M.indexOrder : rx0(body, /\.(text|label)\b|\boptions\b/) || rx0(body, /\btextContent\b|\binnerText\b/) ? M.labelHidden : M.hiddenPick)
      : (rx0(body, /\.toggle\(\s*(["'`])[^"'`]*\1\s*\)/) ? M.flipBox : M.hiddenBox);
    return res(m, VT, ex);
  }
  flags.d = true;
  const note = ev === 'input' ? UI.inputToo : ev === 'click' ? UI.clickToo : null;
  return res(null, VT, { flags: { all: true }, note });
}
const rx0 = (b, re) => re.test(b);
const sevRows = (cd, tr, P, l, pick) => (tr ? s7Rows(cd, dom7Snaps(tr, [s7Tgt(P, cd)]), dom7Snaps(runSer(s7Code(cd, cd.name, cd.body(l), LST(cd.box, 'change', cd.name)), P, cd.vis), [s7Tgt(P, cd)]), s7Tgt(P, cd), l, pick) : null);
function S7({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s7;
  const log = useLog();
  const store = useStore();
  const PM = useLessonPages();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j16bProg') : null;
  const ty1 = useTagTyping({ max: 20 });
  const ty2 = useTagTyping({ max: 140 });
  const ty3 = useTagTyping({ max: 70 });
  const tys = [null, ty1, ty2, ty3];
  const [act, setAct] = useState(1);
  const [card, setCard] = useState(pr0 ? pr0.card : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const [shown, setShown] = useState(pr0 ? pr0.code : null);
  const cd = S7_CARDS[card];
  const P = PM[cd.pg];
  const [tr, setTr] = useState(() => (pr0 ? runSer(pr0.code, PM[S7_CARDS[pr0.card].pg], S7_CARDS[pr0.card].vis) : null));
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [runN, setRunN] = useState(0);
  const [tbl, setTbl] = useState(null);
  const [note, setNote] = useState(null);
  const third = useRef(false), hiddenFail = useRef(false), emp = useRef(0);
  const A = useDomAnim7(tr, runN, 460, 160, shown);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const led3 = useIdleLed(canTap && !ok && !!ty1.val && !!ty2.val && !ty3.val, 0);
  const leds = [null, led1, led2, led3];
  const pickCard = (i) => {
    if (ok || !canTap || i === card) return;
    sfx('tap', true);
    setCard(i); setShown(null); setTr(null); setTbl(null); setNote(null); T.setMsg(null); setFlags(null);
  };
  const tmOk = useRef(null);
  useEffect(() => () => clearTimeout(tmOk.current), []);
  const bodyOf = () => { const b = stripSemi(ty2.val); return b ? (/\}$/.test(b) ? b : b + ';') : ''; };
  const run = () => {
    if (!canTap || ok) return;
    const res = s7Check(card, ty1.val.trim(), bodyOf(), stripSemi(ty3.val), lang, PM);
    setFlags(res.flags || null);
    if (res.hiddenFail) hiddenFail.current = true;
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    setTbl(res.table || null);
    if (res.empty) { emp.current += 1; T.setMsg(zwN(res.m, emp.current)); sayNow(res.m, 'think'); return; }
    if (res.m) { missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true); setNote(res.note || null);
    const codeS = res.code;
    store.set('j16bProg', { card, code: codeS });
    put({ done: true });
    const h = helpOf(hm, third.current, misses);
    log(T.logRec('s7', 'own-change', Object.assign({ correct: !third.current, card: cd.key, ownChange: { card: cd.key, code: codeS.join('\n') }, hiddenFail: hiddenFail.current, artifact: { type: 'js-change', code: codeS.join('\n') } }, h, { solved: solvedOf(h) })));
    tmOk.current = setTimeout(() => sayNow(c.ok, 'cheer'), domMs2(res.tr, 460, 160));
  };
  const enter = (j) => {
    const nx = [1, 2, 3].map((x) => ((j - 1 + x) % 3) + 1).find((x) => !tys[x].val.trim());
    if (!nx) { run(); return; }
    setAct(nx); const el = tys[nx].inputRef.current; if (el) el.focus();
  };
  const ph = c.ph;
  const gapF = (j, wide) => (
    <span key={'g' + j} className={'kz-gap c1-slot' + (wide ? ' j1-wide' : '') + (leds[j] ? ' kz-gap-led' : '')}>
      <InlineInput value={tys[j].val} onChange={(x) => { tys[j].setVal(x); T.setMsg(null); }} inputRef={tys[j].inputRef} onEnter={() => enter(j)}
        placeholder={ph[j - 1]} label={ph[j - 1]} max={[0, 20, 140, 70][j]} onFocus={() => setAct(j)} />
    </span>
  );
  const code = shown || s7Code(cd, '¤1', '¤2', '¤3');
  const AA = tr ? A : null;
  const all = ok ? codeLines(code, AA) : codeLines(cd.q.concat(['x', 'x', 'x', 'x']).slice(0, 2), null).concat([
    codeLine('l2', kp(jsParts('function'), 'a').concat([' ', gapF(1), kp(jsParts('() {'), 'b')]), { d: 0, cls: 'is-hl j1-line' }),
    codeLine('l3', [<span key="gw2" className="j10-gw">{gapF(2, true)}</span>], { d: 1, cls: 'is-hl j1-line' }),
    codeLine('l4', jsParts('}'), { d: 0, cls: 'j1-line' }),
    codeLine('l5', [<span key="gw3" className="j10-gw">{gapF(3, true)}</span>], { d: 0, cls: 'is-hl j1-line' })
  ]);
  const ex = card === 2 ? c.exampleB : c.exampleA;
  const keys = act === 1 ? ['_'] : act === 2 ? ['.', '(', ')', '"', ';', '=', '!', '{', '}'] : ['.', '(', ')', '"', ','];
  const rows = tbl ? tbl : (tr && !ok ? null : null);
  const okRows = ok && tr ? sevRows(cd, tr, P, lang, pick) : null;
  const tblNode = (rows || okRows) ? <PickTable rows={(rows || okRows).filter((r) => !r.hidden)} /> : null;
  const tblHid = rows && rows.some((r) => r.hidden) ? <PickTable rows={rows.filter((r) => r.hidden)} title={UI.hiddenRows} /> : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-own j13-own j27-s8 j29-s7' + (tr ? '' : ' is-norun')} left={<>
          <div className="j7-evs" translate="no">
            {S7_CARDS.map((x, i) => (
              <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickCard(i)} className={'j7-ev' + (card === i ? ' is-on' : '')}>{pick(OUT[x.lab])}</button>
            ))}
          </div>
          <Goal text={c.cardGoal[card]} />
          <Checklist items={c.checklist.map((x) => (x && x.pick ? (cd.kind === 'sel' ? x.pick : x.box) : x))} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
          <KzCode key={'k' + card} lines={all} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {tblNode}
          {tblHid}
          {note ? <div className="j29-note">{pick(note)}</div> : null}
          {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(ex)} /> : null}
        </>} right={<PageSide7 P={P} A={AA} live={ok ? LIVE_ON : null} />} />
        {!ok ? <KeyRow keys={keys} ty={tys[act]} canTap={canTap} onCheck={run} ready={!!ty1.val.trim() && ty2.val.trim().length >= 3 && ty3.val.trim().length >= 10} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E2 · ACHIEVEMENT: программа ученика (или «Rang»); курсор выбирает дважды или ставит и снимает галочку; плашки; мост к следующему уроку ──
const E2_ROLES = { value: '#7C3AED', change: '#FA4F28', field: '#0FA38E', checked: '#B45309' };
const E2_SPEC = [[{ pick: 'gold' }, { pick: 'lightgreen' }], [{ pick: 'hard' }, { pick: 'normal' }], [{ tick: true }, { tick: true }]];
function j16bProg(store, l) {
  const pr = store.get('j16bProg');
  if (pr && pr.code) return { prog: pr.code, card: pr.card || 0, mine: true };
  const cd = S7_CARDS[0];
  return { prog: s7Code(cd, cd.name, cd.body(l), LST(cd.box, 'change', cd.name)), card: 0, mine: false };
}
function E2({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e2;
  const store = useStore();
  const PM = useLessonPages();
  const base = j16bProg(store, lang);
  const cd = S7_CARDS[base.card];
  const P = PM[cd.pg];
  const kodiText = (c.say.find((x) => x.k === 'ownKodi') || {}).text;
  const say0 = c.say.filter((x) => x.k !== 'ownKodi').map((x) => (x.k === 'own' && !base.mine ? { k: x.k, text: kodiText } : x));
  const [speaker, , spoken] = useVoice(say0.map((x, i) => ({ text: x.text, pose: i === say0.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (say0.find((x) => x.text === speaker.text) || {}).k || null;
  const prog = base.prog;
  const tr = useMemo(() => runSer(prog, P, E2_SPEC[base.card]), [prog.join('|'), P]); // eslint-disable-line react-hooks/exhaustive-deps
  const [again, setAgain] = useState(0);
  useEffect(() => { if (curK === 'own' || curK === 'ownKodi') setAgain((x) => x + 1); }, [curK]);
  const A = useDomAnim7(tr, again, 500, 200, prog);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j13 j13-end j14b j14b-end j27 j27-end j29-end">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' ? ' is-on' : '')}>
              <KzCode lines={codeLines(prog, A)} cls="kz-code-sm j1-js j1-num" />
            </div>
            <PageSide7 P={P} A={A} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E2_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'change') ? ' is-on' : '')} style={{ '--jc': E2_ROLES[k] }}>
                <i aria-hidden="true" />{pick(c.roles[k])}
              </span>
            ))}
          </div>
          <div className="kz-next"><Icon name="doc" size={18} /><span>{pick(jssUi('nextLesson'))}: <b>{pick(UI.next)}</b></span></div>
        </div>
      </Sheet>
    </StageB>
  );
}

const SCREENS = jssScreens([
  { id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's1', code: 'SHOW', Comp: ({ p }) => <Show29 p={p} id="s1" d={S1_D} html /> },
  { id: 's2', code: 'PREDICT', Comp: S2 },
  { id: 's3', code: 'SHOW', Comp: ({ p }) => <Show29 p={p} id="s3" d={S3_D} html /> },
  { id: 's4', code: 'LEVEL-1', Comp: S4 },
  { id: 's5', code: 'LEVEL-2', Comp: S5 },
  { id: 's6', code: 'CHECK', Comp: S6 },
  { id: 's7', code: 'TRANSFER', Comp: S7 },
  { id: 'e2', code: 'ACHIEVEMENT', Comp: E2 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
function lessonArtifact(store) {
  const pr = store.get('j16bProg');
  return pr && pr.code ? { type: 'js-change', code: pr.code.join('\n') } : null;
}
