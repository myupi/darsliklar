// ── Урок 30, экраны S5–S8 и E1 (продолжение j17.data.jsx) ───────────────────────────────────────────────────────────────────
const K_EVENTS = ['click', 'dblclick', 'contextmenu', 'mousedown', 'mouseup', 'mouseover', 'mouseout', 'mouseenter', 'mouseleave', 'mousemove', 'pointerdown', 'pointerup', 'keydown', 'keyup', 'keypress', 'beforeinput', 'input', 'change', 'focus', 'blur', 'focusin', 'focusout', 'submit', 'reset', 'select', 'scroll', 'wheel', 'resize', 'load', 'online', 'offline', 'paste', 'copy', 'cut', 'touchstart', 'touchend', 'drag', 'drop', 'formdata', 'invalid'];
const PRESS_EV = ['click', 'mousedown', 'mouseup', 'pointerdown', 'pointerup'];
const KEY_EV = ['keydown', 'keyup', 'keypress'];
const SKIP_EV = ['formdata', 'invalid', 'submit'];
Object.assign(OUT, { cardReg: L3("Ro'yxat", 'Запись', 'Sign-up') });
const idf = (x) => x;
// Ключ причины по имени события (общий для S5 R1 и S8).
function evKey(ev) {
  const lc = ev.toLowerCase();
  const known = (x) => K_EVENTS.indexOf(x) >= 0;
  if (lc.slice(0, 2) === 'on' && !known(lc) && known(lc.slice(2))) return 'onPrefix28';
  if (known(lc) && ev !== lc) return 'caseEv28';
  if (PRESS_EV.indexOf(ev) >= 0) return 'pressForm';
  if (ev === 'input') return 'inputForm';
  if (ev === 'change') return 'changeForm';
  if (KEY_EV.indexOf(ev) >= 0) return 'keyForm';
  if (known(ev) && SKIP_EV.indexOf(ev) < 0) return 'otherEvent30';
  if (!known(ev)) return 'noEvent30';
  return null;
}
const M8 = (k) => C.s8.msgs[k] || C.s5.rounds[0].msgs[k] || C.s5.rounds[1].msgs[k] || C.s5.rounds[2].msgs[k] || C.s5.msgs[k] || C.s5.rounds[0].msgs.evTail;
const evMsg = (M, k) => (['pressForm', 'inputForm', 'changeForm', 'keyForm', 'otherEvent30', 'noEvent30'].indexOf(k) >= 0 && M.evTail && k !== 'otherEvent30' && k !== 'noEvent30' ? joinL(M[k], M.evTail) : M[k]);
const evErrs = (tr) => { const cut = n0(tr); return tr.items.filter((x) => x.type === 'err' && !x.inf && x.st >= cut); };
const launchErr = (tr) => { const cut = n0(tr); return tr.items.find((x) => x.type === 'err' && !x.inf && x.st < cut) || null; };
const cellsOf = (tr, P) => { const sn = dom7Snaps(tr, [P.msg]); return sn.map((s) => s.texts[P.msg] || '').join(' | '); };
const refCache = {};
function refTr(key, code, P, spec) {
  const k = key + '|' + code.join('\n');
  if (!refCache[k]) refCache[k] = runSer(code, P, spec);
  return refCache[k];
}
const goodRun = (tr) => !tr.syn && !errOf(tr);
const sameAs = (tr, ref, P) => goodRun(tr) && subTable(tr, ref, P, idf, { fld: true }).same;
const stepRows = (tr, ref, P, pick) => (tr ? subTable(tr, ref, P, pick, { fld: true }).rows : null);

// ── S5 · LEVEL «Анкета отправляется»: три раунда — событие, команда отмены, откуда имя; проверка — прогон серии и сверка с верной программой ──
const S5_REF = ['submit', 'preventDefault()', 'nameInp.value'];
const S5_GI = [7, 4, 5];
const s5Code = (r, v, l) => [Q_FORM, Q_NAME, Q_MSG, 'function send(event) {', '  event.' + (r === 1 ? v : 'preventDefault()') + ';', thanksL(l, r === 2 ? v : 'nameInp.value'), '}', 'form.addEventListener("' + (r === 0 ? v : 'submit') + '", send);'];
const S5_SPEC = (r, l) => (r < 2 ? [{ tap: true }, { type: O('ali', l) }, { press: true }, { tap: true }, { enter: true }] : [{ tap: true }, { type: O('ali', l) }, { press: true }, { tap: true }, { type: O('aliAdd', l) }, { enter: true }]);
function s5Check(r, v, P, l) {
  const R = C.s5.rounds[r], M = R.msgs, G = C.s5.msgs;
  if (!v) return { m: R.empty, empty: true };
  const code = s5Code(r, v, l);
  let tr = null;
  const run = () => { if (!tr) tr = runSer(code, P, S5_SPEC(r, l)); return tr; };
  const res = (m, ran) => ({ m, code: ran ? code : null, tr: ran ? run() : null });
  const ref = refTr('s5' + r + l, s5Code(r, S5_REF[r], l), P, S5_SPEC(r, l));
  if (r === 0) {
    if (CYR.test(v)) return res(M.cyrEv);
    if (/["'`(),;\s]/.test(v)) return res(M.wholeEv);
    const t = run();
    if (sameAs(t, ref, P)) return res(null, true);
    if (!goodRun(t)) return res(G.other, true);
    const k = evKey(v);
    if (k && (k !== 'otherEvent30' || reloadOf(t))) return res(evMsg(M, k), true);
    return res(G.other, true);
  }
  const t = run();
  if (sameAs(t, ref, P)) return res(null, true);
  if (CYR.test(v)) return res(G.cyrJs);
  if (r === 1) {
    if (v[0] === '.') return res(M.dotTwice30);
    if (/[\s;=]|\bevent\b/.test(v)) return res(M.whole30);
    if (t.syn) return res(G.other, true);
    const ee = t.items.find((x) => x.type === 'err' && !x.inf);
    if (ee) {
      const mm = /event\.(\w+) is not a function/.exec(ee.text);
      if (mm && mm[1].toLowerCase() === 'preventdefault') return res(M.caseCmd, true);
      if (/is not a function/.test(ee.text)) return res(M.noCmd30, true);
      return res(G.other, true);
    }
    if (v === 'preventDefault') return res(M.noParens30, true);
    if (v.toLowerCase() === 'preventdefault') return res(M.caseNoParens, true);
    if (/^(stopPropagation|stopImmediatePropagation)\(/.test(v)) return res(M.stopProp, true);
    if (reloadOf(t)) return res(M.reload30, true);
    return res(G.other, true);
  }
  if (/value\s*\(/i.test(v)) return res(M.callValue);
  if (/["'`+;=]/.test(v)) return res(M.whole3);
  if (t.syn) return res(G.other, true);
  const ee = t.items.find((x) => x.type === 'err' && !x.inf);
  if (ee) {
    const mm = /ReferenceError: ([\w$]+) is not defined/.exec(ee.text) || /([\w$]+) is not defined/.exec(ee.text);
    if (mm) return res(mm[1] === 'value' ? M.bareValue30 : M.noBox30, true);
    return res(G.other, true);
  }
  if (v === 'form.value') return res(M.formValue, true);
  if (/^event/.test(v)) return res(M.eventValue, true);
  if (/^nameInp\.(textContent|innerText|innerHTML)$/.test(v)) return res(M.textOfInput8, true);
  const cells = cellsOf(t, P);
  if (/\[object HTML/.test(cells)) return res(M.elInText30, true);
  if (/^nameInp\.value$/i.test(v) && v !== 'nameInp.value') return res(M.caseValue, true);
  if (/undefined/.test(cells)) return res(M.undef30, true);
  return res(M.wrongProp30, true);
}
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.reg;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [okR, setOkR] = useState(solved);
  const ty = useTagTyping({ max: 30 });
  const TR = c.rounds[r];
  const T = useRunTask([TR.hints[0], TR.hints[1], TR.hints[2]]);
  const hm = useHelpMax(T.lad);
  const okCode = s5Code(2, S5_REF[2], lang);
  const [shown, setShown] = useState(solved ? okCode : null);
  const [tr, setTr] = useState(() => (solved ? runSer(okCode, P, S5_SPEC(2, lang)) : null));
  const [runN, setRunN] = useState(0);
  const A = useDomAnim8(tr, r + ':' + runN, 300, 100, shown);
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
    const res = s5Check(r, v, P, lang);
    if (res.empty) { T.setMsg(zwN(res.m, ++emp.current)); sayNow(res.m, 'think'); return; }
    rs.current.tries += 1;
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    if (res.m) { rs.current.misses += 1; missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0 };
    if (r < 2) { sfx('ok', true); tm.current = setTimeout(() => { sayNow(TR.right, 'smile'); setWaitNext(true); }, domMs2(res.tr, 300, 100)); return; }
    put({ done: true });
    const allMiss = stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0);
    const h = helpOf(hm, third.current, allMiss);
    log(T.logRec('s5', 'fill-submit', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, solved: solvedOf(h) }, h)));
    sfx('win', true);
    tm.current = setTimeout(() => sayNow(joinL(TR.right, c.ok), 'cheer'), domMs2(res.tr, 300, 100));
  };
  const code = shown || s5Code(r, '¤', lang);
  const gap = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 30, led, false);
  const AA = tr ? A : null;
  const q = (k) => <span key={k} className="j1-str">"</span>;
  const gi = S5_GI[r];
  const lines = codeLines(code, AA).map((x, i) => {
    if (okR || i !== gi) return x;
    const cls = 'is-hl j1-line' + execCls(AA, gi + 1);
    if (r === 0) return codeLine('l' + gi, kp(jsParts('form.addEventListener('), 'a').concat([<span key="gw" className="j10-gw">{q('q1')}{gap}{q('q2')}{kp(jsParts(', send);'), 'b')}</span>]), { d: 0, cls });
    if (r === 1) return codeLine('l' + gi, kp(jsParts('  event.'), 'a').concat([<span key="gw" className="j10-gw">{gap}{kp(jsParts(';'), 'b')}</span>]), { d: 1, cls });
    return codeLine('l' + gi, kp(jsParts('  msg.textContent = "' + O('thanksPre', lang) + '" + '), 'a').concat([<span key="gw" className="j10-gw">{gap}{kp(jsParts(' + "!";'), 'b')}</span>]), { d: 1, cls });
  });
  const rows = tr ? stepRows(tr, refTr('s5' + r + lang, s5Code(r, S5_REF[r], lang), P, S5_SPEC(r, lang)), P, pick) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === 2) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j13-gap j27-s5 j28-s5 j29-s4 j30-s5 j27-r' + r + (tr ? '' : ' is-norun')} left={<>
          <span className="j1-dots">{[0, 1, 2].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {rows ? <PickTable rows={rows} /> : null}
          {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
        </>} right={<PageSide8 P={P} A={AA} live={okR ? LIVE_ON : null} />} />
        {!okR ? <KeyRow keys={[]} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 1} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S6 · LEVEL «Чат с Коди»: три места × кусочек → ключ; потом видимая серия и скрытая запись «Rahmat» + Enter ─────────────────────
const S6_EXP = ['pd', 'tv', 'sub'];
const S6_TOK = [{ id: 'pd', t: 'event.preventDefault()' }, { id: 'tv', t: 'textInp.value' }, { id: 'sub', t: '"submit"' }, { id: 'pdn', t: 'event.preventDefault' }, { id: 'cv', t: 'chat.value' }, { id: 'ti', t: 'textInp' }, { id: 'ck', t: '"click"' }];
const s6Code = (l, a, b, e) => ['let chat = document.querySelector("#chat");', 'let textInp = document.querySelector("#text");', 'let last = document.querySelector("#last");', 'function post(event) {', '  ' + a + ';', '  last.textContent = "' + O('lastPre', l) + '" + ' + b + ';', '}', 'chat.addEventListener(' + e + ', post);'];
function s6Miss(k, id) {
  const M = C.s6.msgs;
  if (k === 0) return id === 'pdn' ? M.noParensPiece : M.p1;
  if (k === 1) return id === 'cv' ? M.formPiece : id === 'ti' ? M.elPiece30 : M.p2;
  return id === 'ck' ? M.clickPiece30 : M.p3;
}
const S6_VIS = (l) => [{ tap: true }, { type: O('hi', l) }, { press: true }, { tap: true }, { type: '!' }, { enter: true }];
const S6_HID = (l) => [{ tap: true }, { type: O('thanks', l) }, { enter: true }];
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.chat;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [placed, setPlaced] = useState(solved ? S6_EXP.slice() : []);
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
  const tokText = (id) => S6_TOK.find((x) => x.id === id).t;
  const code = useMemo(() => s6Code(lang, 'event.preventDefault()', 'textInp.value', '"submit"'), [lang]);
  const trV = useMemo(() => runSer(code, P, S6_VIS(lang)), [P, code, lang]);
  const trH = useMemo(() => runSer(code, P, S6_HID(lang)), [P, code, lang]);
  const A = useDomAnim8(phase === 1 ? trV : null, phase, 460, 120, code);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const tap = (id) => {
    if (!canTap || k >= 3) return;
    if (S6_EXP[k] !== id) {
      const j = posMiss.current[k]; posMiss.current[k] = j + 1;
      shake(setBad, id);
      const m = j === 0 ? s6Miss(k, id) : j === 1 ? c.hints[1] : j === 2 ? c.hints[2] : c.hintLit;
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
        log(T.logRec('s6', 'build-submit', Object.assign({ correct: !litUsed.current && !third.current, firstTry: misses === 0, hints: askedAt, depth: hmAt.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, solved: solvedOf(h) }, h)));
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
    lines[4] = codeLine('l4', kp(jsParts('  '), 'a').concat([tokEl(0), ';']), { d: 1, cls: 'j1-line is-hl' });
    lines[5] = codeLine('l5', kp(jsParts('  last.textContent = "' + O('lastPre', lang) + '" + '), 'a').concat([tokEl(1)], kp(jsParts(';'), 'b')), { d: 1, cls: 'j1-line is-hl' });
    lines[7] = codeLine('l7', kp(jsParts('chat.addEventListener('), 'a').concat([tokEl(2)], kp(jsParts(', post);'), 'z')), { d: 0, cls: 'j1-line is-hl' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const rowsV = phase === 2 ? stepRows(trV, trV, P, pick) : null;
  const rowsH = phase === 2 ? stepRows(trH, trH, P, pick) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-build j13-s6 j27-s6 j29-s5 j30-s6' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')} left={<>
          {!done ? <Goal text={c.goal} /> : null}
          <KzCode key={done ? 'full' + phase : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {done && phase === 1 ? <Hisob code={code} tr={trV} A={A} /> : null}
          <HtmlSrc P={P} A={phase === 1 ? A : null} />
          {rowsV ? <PickTable rows={rowsV} /> : null}
          {rowsH ? <PickTable rows={rowsH} title={UI.hiddenRows} /> : null}
          {showEx ? <HelpCode code={pick(c.example)} /> : null}
          {!done ? (
            <div className="j7-cards" translate="no">
              {order.map((ix) => {
                const tk = S6_TOK[ix];
                const used = placed.indexOf(tk.id) >= 0;
                const ledB = ledK === k && S6_EXP[k] === tk.id;
                return (
                  <button key={tk.id} type="button" data-v={'c' + tk.id} disabled={!canTap || used} onClick={() => tap(tk.id)}
                    className={'j7-card' + (used ? ' is-used' : '') + (bad === tk.id ? ' is-bad' : '') + (ledB ? ' is-led' : '')}>
                    <code>{jsParts(tk.t)}</code>
                  </button>
                );
              })}
            </div>
          ) : null}
        </>} right={<PageSide8 P={P} A={phase === 1 ? A : null} live={phase === 2 ? LIVE_ON : null} />} />
      </Sheet>
    </StageB>
  );
}

// ── S7 · CHECK «Найди и почини»: строка → три исправления → запуск серии; why после верного ─────────────────────────────────────
function s7Rounds(l) {
  const base = SEND_OK(l);
  const rep = (i, t) => base.map((x, j) => (j === i ? t : x));
  return [
    { bug: 4, wrong: 'msgOk', code: rep(4, '  event.preventDefault;'),
      fixes: [['ok', '  event.preventDefault();'], ['assign', '  event.preventDefault = true;'], ['bare', '  preventDefault();']] },
    { bug: 8, wrong: 'msgOk2', code: [Q_FORM, 'let btn = document.querySelector("#send");', Q_NAME, Q_MSG, 'function send(event) {', '  event.preventDefault();', thanksL(l, 'nameInp.value'), '}', 'btn.addEventListener("submit", send);'],
      fixes: [['ok', 'form.addEventListener("submit", send);'], ['case', 'btn.addEventListener("Submit", send);'], ['field', 'nameInp.addEventListener("submit", send);']] },
    { bug: 5, wrong: 'msgOk3', code: rep(5, thanksL(l, 'form.value')),
      fixes: [['ok', thanksL(l, 'nameInp.value')], ['text', thanksL(l, 'form.textContent')], ['event', thanksL(l, 'event.value')]] }
  ];
}
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.reg;
  const RD = useMemo(() => s7Rounds(lang), [lang]);
  const [rec, put] = useRec('s7');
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
  const TR = c.rounds[r];
  const fixes = R.fixes;
  const BUG = R.bug;
  const spec = useMemo(() => [{ tap: true }, { type: O('ali', lang) }, { press: true }], [lang]);
  const code = R.code.map((x, i) => (i === BUG && fix != null ? fixes[fix][1] : x));
  const tr = useMemo(() => runSer(code, P, spec), [code.join('|'), P, spec]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim8(tr, r + ':' + runN, 300, 100, code);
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
    log({ screenId: 's7', type: 'fix-submit', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
    say(c[R.wrong], 'think');
    if (pr().lineMisses >= 2) lad.bump();
  };
  const pickFix = (j) => {
    if (!canTap || solved || okR || !found) return;
    const f = fixes[j];
    setFix(j); setRunN((x) => x + 1);
    const ms = domMs2(runSer(R.code.map((x, i) => (i === BUG ? f[1] : x)), P, spec), 300, 100);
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
  const lines = codeLines(code, fix != null ? A : null, (i) => ({
    cls: (i === BUG && found && !okR ? ' is-hl j6-picked' : '') + (okR && i === BUG ? ' is-found' : '') + (bad === i ? ' is-bad' : '') + (lad.lv >= 3 && !found && !okR && i === BUG ? ' is-hl' : ''),
    onTap: canTap && !solved && !okR ? () => tapLine(i) : null, disabled: !canTap
  }));
  const ask = found && !okR ? c.askFix : c.ask;
  const rows = tr && fix != null ? stepRows(tr, refTr('s7' + lang, SEND_OK(lang), P, spec), P, pick) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j7-fix j13-fix j27-s7 j29-s6 j30-s7 j27-r' + r + (fix == null ? ' is-norun' : '')} left={<>
          <span className="j1-dots">{RD.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={c.goal} />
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
          {rows ? <PickTable rows={rows} /> : null}
        </>} right={<PageSide8 P={P} A={fix != null ? A : null} live={okR ? LIVE_ON : null} />} />
      </Sheet>
    </StageB>
  );
}
