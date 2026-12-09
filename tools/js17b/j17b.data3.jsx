// ── Урок 31 · экраны S6 (найди и почини), S7 (своя проверка), E2, реестр ──────────────────────────────────────────────────────────
const K_EVENTS = ['click', 'dblclick', 'contextmenu', 'mousedown', 'mouseup', 'mouseover', 'mouseout', 'mouseenter', 'mouseleave', 'mousemove', 'pointerdown', 'pointerup', 'keydown', 'keyup', 'keypress', 'beforeinput', 'input', 'change', 'focus', 'blur', 'focusin', 'focusout', 'submit', 'reset', 'select', 'scroll', 'wheel', 'resize', 'load', 'online', 'offline', 'paste', 'copy', 'cut', 'touchstart', 'touchend', 'drag', 'drop', 'formdata', 'invalid'];
const PRESS_EV = ['click', 'mousedown', 'mouseup', 'pointerdown', 'pointerup'];
const KEY_EV = ['keydown', 'keyup', 'keypress'];
const SKIP_EV = ['formdata', 'invalid', 'submit'];
const plL = (l) => (x) => (x && typeof x === 'object' && x[l] != null ? x[l] : x);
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
const evMsg = (M, k) => (['pressForm', 'inputForm', 'changeForm', 'keyForm'].indexOf(k) >= 0 && M.evTail ? joinL(M[k], M.evTail) : M[k]);

// ── S6 · CHECK «Найди и почини»: строка → три исправления → серия раунда; why после верного ──────────────────────────────────────
function s6Rounds(l) {
  const lt = C_LT(l), h2 = C_H2(l);
  const rep = (a, i, t) => a.map((x, j) => (j === i ? t : x));
  const pl = h2.slice(0, 3).concat(['let player = nameInp.value;'], h2.slice(3));
  const one = O('oneA', l), ali = O('ali', l), li = O('li', l);
  return [
    { bug: 5, wrong: () => 'msgOk', code: rep(lt, 5, '  if (nameInp.length < 2) {'), ref: lt, spec: [{ tap: true }, { type: one }, { press: true }, { tap: true }, { type: li }, { press: true }],
      fixes: [['ok', '  if (nameInp.value.length < 2) {'], ['call', '  if (nameInp.value.length() < 2) {'], ['case', '  if (nameInp.Length < 2) {']] },
    { bug: 6, wrong: (i) => (i === 3 ? 'msgOk2' : 'msgOk'), code: rep(pl, 6, '  if (player === "") {'), ref: h2, spec: [{ tap: true }, { press: true }, { tap: true }, { type: ali }, { press: true }],
      fixes: [['ok', '  if (nameInp.value === "") {'], ['loose', '  if (player == "") {'], ['space', '  if (player === " ") {']] },
    { bug: 5, wrong: () => 'msgOk3', code: rep(h2, 5, '  if (nameInp.value = "") {'), ref: h2, spec: [{ tap: true }, { press: true }, { tap: true }, { type: ali }, { press: true }],
      fixes: [['ok', '  if (nameInp.value === "") {'], ['space3', '  if (nameInp.value === " ") {'], ['el', '  if (nameInp === "") {']] }
  ];
}
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.reg;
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
  const TR = c.rounds[r];
  const fixes = R.fixes;
  const BUG = R.bug;
  const code = R.code.map((x, i) => (i === BUG && fix != null ? fixes[fix][1] : x));
  const tr = useMemo(() => runSer(code, P, R.spec), [code.join('|'), P, r]); // eslint-disable-line react-hooks/exhaustive-deps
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
    log({ screenId: 's6', type: 'fix-check', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
    const ms = domMs2(runSer(R.code.map((x, i) => (i === BUG ? f[1] : x)), P, R.spec), 300, 100);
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
  const rows = tr && fix != null ? stepRows(tr, ref31('s6' + r + lang, R.ref, P, R.spec), P, pick) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j7-fix j13-fix j27-s7 j29-s6 j30-s7 j31-s6 j27-r' + r + (fix == null ? ' is-norun' : '')} left={<>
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
          {tr && fix != null ? <Hisob code={code} tr={tr} A={A} P={P} /> : null}
          {rows ? <PickTable rows={rows} /> : null}
        </>} right={<PageSide8 P={P} A={fix != null ? A : null} live={okR ? LIVE_ON : null} />} />
      </Sheet>
    </StageB>
  );
}

// ── S7 · TRANSFER «Своя проверка»: карточка → два поля (тело check, подписка); проверка — видимая серия и скрытая страница ────────────
const REF_SUB31 = 'form.addEventListener("submit", check);';
const S7_CARDS = [
  { key: 'nick', pg: 'nick', pg2: 'nick', fbox: 'nickInp', refuse: ['needNick', 'nickMin3'], warn: 'nickMin3',
    q: ['let form = document.querySelector("#profile");', 'let nickInp = document.querySelector("#nick");', Q_MSG],
    body: (l) => ['event.preventDefault();', 'if (nickInp.value === "") {', '  msg.textContent = "' + O('needNick', l) + '";', '} else if (nickInp.value.length < 3) {', '  msg.textContent = "' + O('nickMin3', l) + '";', '} else {', '  msg.textContent = "' + O('nickPre', l) + '" + nickInp.value;', '  nickInp.value = "";', '}'],
    vis: (l) => [{ tap: true }, { press: true }, { tap: true }, { type: O('ko', l) }, { press: true }, { tap: true }, { type: O('di', l) }, { enter: true }],
    hid: (l) => [{ tap: true }, { type: O('ali', l) }, { press: true }, { tap: true }, { type: O('short2', l) }, { enter: true }, { tap: true }, { type: O('madina', l) }, { enter: true }],
    hand: (l) => [O('ko', l)] },
  { key: 'order', pg: 'order', pg2: 'orderH', fbox: 'nameInp', refuse: ['needBoth'], warn: null,
    q: ['let form = document.querySelector("#order");', Q_NAME, 'let food = document.querySelector("#food");', Q_MSG],
    body: (l) => ['event.preventDefault();', 'if (nameInp.value === "" || food.value === "") {', '  msg.textContent = "' + O('needBoth', l) + '";', '} else {', '  msg.textContent = nameInp.value + ": " + food.value;', '}'],
    vis: (l) => [{ tap: true }, { type: O('ali', l) }, { press: true }, { pick: 'pizza' }, { press: true }, { tap: true }, { erase: O('ali', l).length }, { enter: true }],
    hid: (l) => [{ tap: true }, { type: O('madina', l) }, { pick: 'osh' }, { enter: true }, { pick: '' }, { press: true }],
    hand: (l) => [O('ali', l), 'pizza'] },
  { key: 'review', pg: 'review', pg2: 'review', fbox: 'textInp', refuse: ['needReview', 'reviewLong'], warn: 'reviewLong',
    q: ['let form = document.querySelector("#review");', 'let textInp = document.querySelector("#text");', Q_MSG],
    body: (l) => ['event.preventDefault();', 'if (textInp.value === "") {', '  msg.textContent = "' + O('needReview', l) + '";', '} else if (textInp.value.length > 20) {', '  msg.textContent = "' + O('reviewLong', l) + '";', '} else {', '  msg.textContent = "' + O('lastReviewPre', l) + '" + textInp.value;', '  textInp.value = "";', '}'],
    vis: (l) => [{ tap: true }, { press: true }, { tap: true }, { type: O('longFb', l) }, { press: true }, { tap: true }, { erase: O('longFb', l).length }, { type: O('great', l) }, { enter: true }],
    hid: (l) => [{ tap: true }, { type: O('nice', l) }, { enter: true }, { tap: true }, { type: O('longFb2', l) }, { press: true }, { tap: true }, { erase: O('longFb2', l).length }, { type: O('edge21', l) }, { press: true }],
    hand: (l) => [O('great', l)] }
];
const s7Code = (cd, bl, sub) => cd.q.concat(['function check(event) {'], bl.map((x) => '  ' + x), ['}', sub]);
const s7Ref = (card, l, hid) => { const cd = S7_CARDS[card]; return { code: s7Code(cd, cd.body(l), REF_SUB31), pg: hid ? cd.pg2 : cd.pg, spec: hid ? cd.hid(l) : cd.vis(l) }; };
function fmtBody(b) {
  const strs = [];
  const m = b.replace(/(["'`])(?:(?!\1).)*\1/g, (x) => { strs.push(x); return '\u0001' + (strs.length - 1) + '\u0002'; });
  const raw = [];
  let cur = '';
  for (const ch of m) {
    if (ch === '{' || ch === ';') { cur += ch; raw.push(cur); cur = ''; } else if (ch === '}') { raw.push(cur); cur = ''; raw.push('}'); } else cur += ch;
  }
  raw.push(cur);
  const ls = [];
  raw.map((x) => x.trim()).filter(Boolean).forEach((x) => { if (ls.length && /^else\b/.test(x) && ls[ls.length - 1] === '}') ls[ls.length - 1] = '} ' + x; else ls.push(x); });
  let d = 0;
  return ls.map((x) => { if (x[0] === '}') d = Math.max(0, d - 1); const t = '  '.repeat(d) + x; if (/\{$/.test(x)) d += 1; return t; }).map((x) => x.replace(/\u0001(\d+)\u0002/g, (_, i) => strs[+i]));
}
// Отправки серии: текст #msg, перезагрузка, вызывалась ли функция, что в поле после отправки.
function sendsOf(tr, P) {
  const cl = (tr.clicks5 || []).filter((c) => c.n);
  const out = [];
  dom7Snaps(tr, [P.msg]).forEach((s, i) => {
    if (s.kind !== 'press' && s.kind !== 'enter') return;
    const fv = cl[i] ? dom6Vals(tr, cl[i].st1) : {};
    out.push({ t: s.err ? 'ERR' : s.reload ? '↻' : s.texts[P.msg], reload: !!s.reload, called: !!(s.fns && s.fns.length), fld: P.ix.fld != null && fv[P.ix.fld] != null ? String(fv[P.ix.fld]) : '' });
  });
  return out;
}
function s7Check(card, bodyRaw, sub, l, PM) {
  const cd = S7_CARDS[card];
  const refuse = cd.refuse.map((k) => O(k, l)); // тексты отказов: в ответах отправок лежит текст, а не ключ
  const G = (k) => C.s7.msgs[k];
  const P = PM[cd.pg], P2 = PM[cd.pg2];
  if (!bodyRaw) return { m: G('emptyBody31'), empty: 1 };
  if (!sub) return { m: G('emptyListen31'), empty: 1 };
  const bl = fmtBody(bodyRaw);
  const body = bl.join(' ');
  const code = s7Code(cd, bl, sub);
  const flags = { a: false, b: false, c: false, d: false };
  const res = (m, tr, ex) => Object.assign({ m, code: tr ? code : null, tr: tr || null, flags }, ex || {});
  if (CYR.test(noQ31(bodyRaw)) || CYR.test(noQ31(sub))) return res(G('cyrJs'));
  const sn = sub.replace(/\s+/g, '');
  const mm = /\.addEventListener\((["'`])([^"'`]*)\1,(.+)\)$/.exec(sn);
  const ev = mm ? mm[2] : null, arg = mm ? mm[3] : '';
  if (ev && CYR.test(ev)) return res(G('cyrEv'));
  if (!/addeventlistener/i.test(sn)) return res(G('noListen30'));
  flags.a = true;
  const VT = runSer(code, P, cd.vis(l));
  const lerr = launchErr(VT);
  if (VT.syn) return res(/already been declared/.test(((VT.items.find((x) => x.type === 'err') || {}).text) || '') ? G('dupBox') : G('syntax8'), VT);
  const calledCall = !!arg && /^check\(/.test(arg);
  if (lerr) {
    const t = lerr.text;
    if (calledCall) return res(G('called30'), VT);
    const rm = /([\w$]+) is not defined/.exec(t);
    if (rm) return res(arg && new RegExp('^' + rm[1].replace(/\$/g, '\\$') + '\\b').test(arg) ? G('noFn8') : G('name27'), VT);
    if (/before initialization/.test(t)) return res(G('other8'), VT);
    if (/parameter 2/.test(t)) return res(/^["'`]/.test(arg) ? G('strFn') : G('other8'), VT);
    if (/Assignment to constant/.test(t)) return res(G('constBox'), VT);
    if (/\.value is not a function/.test(t)) return res(G('callValue'), VT);
    const fm = /\.(\w+) is not a function/.exec(t);
    if (fm && fm[1].toLowerCase() === 'addeventlistener' && fm[1] !== 'addEventListener') return res(G('listenCase'), VT);
    if (/addEventListener is not a function/.test(t)) return res(G('notEl30'), VT);
    return res(G('other8'), VT);
  }
  const ev1 = evErrs(VT)[0];
  if (ev1) {
    const t = ev1.text;
    if (/event is not defined/.test(t)) return res(G('noParam30'), VT);
    if (/preventDefault is not defined/.test(t)) return res(G('bareCmd'), VT);
    if (/\bvalue is not defined/.test(t)) return res(G('bareValue30'), VT);
    if (/is not defined/.test(t)) return res(G('typeName30'), VT);
    if (/before initialization/.test(t)) return res(G('other8'), VT);
    if (/Assignment to constant/.test(t)) return res(G('constBox'), VT);
    const cm = /event\.(\w+) is not a function/.exec(t);
    if (cm && cm[1].toLowerCase() === 'preventdefault') return res(G('caseCmd'), VT);
    if (/([\w$.]+)\.preventDefault is not a function/.test(t)) return res(G('cmdNotEvent'), VT);
    if (/\.length is not a function/.test(t)) return res(G('callLen31'), VT);
    if (/\.value is not a function/.test(t)) return res(G('callValue'), VT);
    if (/of null/.test(t) && /querySelector\(/.test(body)) return res(G('typeNull30'), VT);
    if (/TypeError/.test(t)) return res(G('typeType30'), VT);
    return res(G('other8'), VT);
  }
  const R1 = s7Ref(card, l, false);
  const ref = ref31('s7v' + card + l, R1.code, P, R1.spec);
  const tab = subTable(VT, ref, P, plL(l), { fld: true });
  const sv = sendsOf(VT, P), rv = sendsOf(ref, P);
  const calledAll = sv.length > 0 && sv.every((s) => s.called);
  const noReload = !sv.some((s) => s.reload);
  flags.b = calledAll && noReload;
  const same = tab.same;
  flags.c = same && calledAll;
  const xm = /^([\w$.]+)\.addEventListener/.exec(sn);
  const X = xm ? xm[1] : '';
  const onForm = ['form', 'document', 'window', 'document.body', 'body'].indexOf(X) >= 0;
  const ex = { table: tab.rows };
  const quoted = (bodyRaw.match(/(["'`])((?:(?!\1).)*)\1/g) || []).map((x) => x.slice(1, -1).toLowerCase());
  if (same && calledAll) {
    const R2 = s7Ref(card, l, true);
    const HT = runSer(code, P2, R2.spec);
    const RH = ref31('s7h' + card + l, R2.code, P2, R2.spec);
    const th = subTable(HT, RH, P2, plL(l), { fld: true });
    const hs = sendsOf(HT, P2), rh = sendsOf(RH, P2);
    if (!goodRun(HT) || !th.same || !hs.every((s) => s.called)) {
      const ex2 = { table: tab.rows.concat(th.rows.map((r) => Object.assign({}, r, { hidden: true }))), hiddenFail: true };
      if (quoted.some((q) => cd.hand(l).some((d) => q === d.toLowerCase()))) return res(G('byHand31'), VT, ex2);
      if (card === 1 && /\bselectedIndex\b/.test(body)) return res(G('indexOrder'), VT, ex2);
      if (cd.warn) {
        if (hs[0] && rh[0] && hs[0].t !== rh[0].t && refuse.indexOf(hs[0].t) >= 0) return res(G('okRejected31'), VT, ex2);
        if (hs[1] && rh[1] && hs[1].t !== rh[1].t && refuse.indexOf(rh[1].t) >= 0) return res(G(card === 0 ? 'shortPass31' : 'longPass31'), VT, ex2);
      }
      return res(G('hidden31'), VT, ex2);
    }
    flags.d = true;
    return res(null, VT, { flags: { all: true }, note: ev === 'click' && X !== 'form' ? UI.clickToo30 : null, table: tab.rows });
  }
  const evk = ev ? evKey(ev) : null;
  if (!calledOf(VT)) {
    if (calledCall) return res(G('called30'), VT, ex);
    if (ev === 'submit' && !onForm) return res(G('submitNotForm'), VT, ex);
    if (evk === 'onPrefix28' || evk === 'caseEv28' || evk === 'otherEvent30' || evk === 'noEvent30') return res(evMsg(C.s7.msgs, evk), VT, ex);
    return res(G('silent30'), VT, ex);
  }
  if (reloadOf(VT)) {
    if (/preventDefault(?!\s*\()/.test(body)) return res(G('noParens30'), VT, ex);
    if (evk && ['pressForm', 'inputForm', 'changeForm', 'keyForm'].indexOf(evk) >= 0 && (evk !== 'pressForm' || onForm)) return res(evMsg(C.s7.msgs, evk), VT, ex);
    if (evk === 'otherEvent30') return res(G('otherEvent30'), VT, ex);
    if (ev === 'submit' && calledAll && /preventDefault\s*\(/.test(body) && sv.some((s) => !s.reload)) return res(G('preventLate'), VT, ex);
    if (/stopPropagation\(|stopImmediatePropagation\(/.test(body) && !/preventDefault|returnValue/.test(body)) return res(G('stopProp'), VT, ex);
    if (!/preventDefault|returnValue/.test(body)) return res(G('noPrevent'), VT, ex);
    return res(G('reload30'), VT, ex);
  }
  const cells = cellsOf(VT, P);
  const sn0 = dom7Snaps(VT, [P.msg]), rsn = dom7Snaps(ref, [P.msg]);
  const firstTap = sn0.find((s) => s.kind === 'tap');
  if (evk === 'pressForm' && onForm && firstTap && rsn[0] && firstTap.texts[P.msg] !== rsn[0].texts[P.msg]) return res(evMsg(C.s7.msgs, 'pressForm'), VT, ex);
  const nb = noQ31(body);
  if (/\bif\s*\([^)]*?(?<![=!<>])=(?!=)/.test(nb)) return res(G('assignIf'), VT, ex);
  if (/\b(nickInp|nameInp|textInp)\.length\b/.test(nb)) return res(G('noLen31'), VT, ex);
  if (/\bform\.value\b/.test(body) && /undefined/.test(cells)) return res(G('formValue'), VT, ex);
  if (/\bevent\b(?!\s*\.\s*(preventDefault|returnValue))/.test(body) && /undefined|\[object/.test(cells)) return res(G('eventValue'), VT, ex);
  if (/\[object HTML(Input|Select)Element\]/.test(cells)) return res(G('elInText30'), VT, ex);
  const accepted = (s) => !!s && refuse.indexOf(s.t) < 0;
  const refusedIdx = rv.map((s, i) => (refuse.indexOf(s.t) >= 0 ? i : -1)).filter((i) => i >= 0);
  if (!/\bif\b|\?|\bswitch\b|&&|\|\|/.test(nb) && sv.every((s) => refuse.indexOf(s.t) < 0)) return res(G('noIf31'), VT, ex);
  if (card === 0 && sv[0] && sv[0].t === O('nickMin3', l)) return res(G('orderEmpty'), VT, ex);
  if (card === 1 && /&&/.test(nb) && refusedIdx.some((i) => accepted(sv[i]))) return res(G('andOr'), VT, ex);
  if (card === 1 && quoted.some((q) => q === O('pickFood', l).toLowerCase())) return res(G('dishText'), VT, ex);
  if (cd.warn) {
    if (accepted(sv[1]) && sv[2] && sv[2].t === O(cd.warn, l)) return res(G('dir31'), VT, ex);
    if (accepted(sv[1])) return res(G(card === 0 ? 'shortPass31' : 'longPass31'), VT, ex);
    if (sv[2] && sv[2].t === O(cd.warn, l)) return res(G('okRejected31'), VT, ex);
  }
  if (refusedIdx.some((i) => sv[i] && rv[i] && rv[i].fld !== '' && sv[i].fld === '')) return res(G('clearBad'), VT, ex);
  if (cd.warn && sv[2] && rv[2] && accepted(sv[2]) && sv[2].fld !== '' && rv[2].fld === '') return res(G('noClear31'), VT, ex);
  return res(G('table31'), VT, ex);
}
function S7({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s7;
  const log = useLog();
  const store = useStore();
  const PM = useLessonPages();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j17bProg') : null;
  const ty1 = useTagTyping({ max: 300 });
  const ty2 = useTagTyping({ max: 80 });
  const tys = [null, ty1, ty2];
  const [act, setAct] = useState(1);
  const [card, setCard] = useState(pr0 ? pr0.card : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const [shown, setShown] = useState(pr0 ? pr0.code : null);
  const cd = S7_CARDS[card];
  const P = PM[cd.pg];
  const [tr, setTr] = useState(() => (pr0 ? runSer(pr0.code, PM[S7_CARDS[pr0.card].pg], S7_CARDS[pr0.card].vis(lang)) : null));
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [runN, setRunN] = useState(0);
  const [tbl, setTbl] = useState(null);
  const [note, setNote] = useState(null);
  const third = useRef(false), hiddenFail = useRef(false), emp = useRef(0);
  const A = useDomAnim8(tr, runN, 300, 100, shown);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const leds = [null, led1, led2];
  const pickCard = (i) => {
    if (ok || !canTap || i === card) return;
    sfx('tap', true);
    setCard(i); setShown(null); setTr(null); setTbl(null); setNote(null); T.setMsg(null); setFlags(null);
  };
  const tmOk = useRef(null);
  useEffect(() => () => clearTimeout(tmOk.current), []);
  const run = () => {
    if (!canTap || ok) return;
    const res = s7Check(card, stripSemi(ty1.val), stripSemi(ty2.val), lang, PM);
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
    store.set('j17bProg', { card, code: codeS });
    put({ done: true });
    const h = helpOf(hm, third.current, misses);
    log(T.logRec('s7', 'own-check', Object.assign({ correct: !third.current, card: cd.key, ownCheck: { card: cd.key, code: codeS.join('\n') }, hiddenFail: hiddenFail.current, artifact: { type: 'js-form-check', code: codeS.join('\n') } }, h, { solved: solvedOf(h) })));
    tmOk.current = setTimeout(() => sayNow(c.ok, 'cheer'), domMs2(res.tr, 300, 100));
  };
  const enter = (j) => {
    const nx = [1, 2].map((x) => ((j - 1 + x) % 2) + 1).find((x) => !tys[x].val.trim());
    if (!nx) { run(); return; }
    setAct(nx); const el = tys[nx].inputRef.current; if (el) el.focus();
  };
  const ph = c.ph;
  const gapF = (j) => (
    <span key={'g' + j} className={'kz-gap c1-slot j1-wide' + (leds[j] ? ' kz-gap-led' : '')}>
      <InlineInput value={tys[j].val} onChange={(x) => { tys[j].setVal(x); T.setMsg(null); }} inputRef={tys[j].inputRef} onEnter={() => enter(j)}
        placeholder={ph[j - 1]} label={ph[j - 1]} max={[0, 300, 80][j]} onFocus={() => setAct(j)} />
    </span>
  );
  const code = shown || s7Code(cd, ['¤1'], '¤2');
  const AA = tr ? A : null;
  const nq = cd.q.length;
  const all = ok ? codeLines(code, AA) : codeLines(cd.q, null).concat([
    codeLine('l' + nq, jsParts('function check(event) {'), { d: 0, cls: 'j1-line' }),
    codeLine('l' + (nq + 1), [<span key="gw1" className="j10-gw">{gapF(1)}</span>], { d: 1, cls: 'is-hl j1-line' }),
    codeLine('l' + (nq + 2), jsParts('}'), { d: 0, cls: 'j1-line' }),
    codeLine('l' + (nq + 3), [<span key="gw2" className="j10-gw">{gapF(2)}</span>], { d: 0, cls: 'is-hl j1-line' })
  ]);
  const ex = card === 1 ? c.exampleB : c.exampleA;
  const keys = act === 1 ? ['.', '(', ')', '"', '=', '|', '&', ';', '{', '}'] : ['.', '(', ')', '"', ','];
  const okRows = ok && tr ? (() => { const R1 = s7Ref(card, lang, false); return stepRows(tr, ref31('s7v' + card + lang, R1.code, P, R1.spec), P, pick); })() : null;
  const rows = tbl || okRows;
  const tblNode = rows ? <PickTable rows={rows.filter((r) => !r.hidden)} /> : null;
  const tblHid = rows && rows.some((r) => r.hidden) ? <PickTable rows={rows.filter((r) => r.hidden)} title={UI.hiddenRows} /> : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-own j13-own j27-s8 j29-s7 j30-s8 j31-s7' + (tr ? '' : ' is-norun')} left={<>
          <div className="j7-evs" translate="no">
            {S7_CARDS.map((x, i) => (
              <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickCard(i)} className={'j7-ev' + (card === i ? ' is-on' : '')}>{pick(c.cards[i])}</button>
            ))}
          </div>
          <Goal text={c.cardGoal[card]} />
          <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
          <KzCode key={'k' + card} lines={all} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} P={P} /> : null}
          {tblNode}
          {tblHid}
          {note ? <div className="j29-note">{pick(note)}</div> : null}
          {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(ex)} /> : null}
        </>} right={<PageSide8 P={P} A={AA} live={ok ? LIVE_ON : null} />} />
        {!ok ? <KeyRow keys={keys} ty={tys[act]} canTap={canTap} onCheck={run} ready={ty1.val.trim().length >= 8 && ty2.val.trim().length >= 10} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E2 · ACHIEVEMENT: программа ученика (или проверка Коди из S3); курсор отправляет анкеты; плашки; мост к следующему уроку ──────
const E2_ROLES = { check: '#7C3AED', length: '#FA4F28', order: '#0FA38E', keep: '#B45309' };
function j17bProg(store, l) {
  const pr = store.get('j17bProg');
  if (pr && pr.code) return { prog: pr.code, card: pr.card || 0, mine: true };
  return { prog: C_FULL(l), card: -1, mine: false };
}
function E2({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e2;
  const store = useStore();
  const PM = useLessonPages();
  const base = j17bProg(store, lang);
  const cd = base.card >= 0 ? S7_CARDS[base.card] : null;
  const P = cd ? PM[cd.pg] : PM.reg;
  const say = c.say;
  const seq = [['riddle', say.riddle], ['check', say.check], ['length', say.length], ['order', say.order], ['keep', say.keep], [base.mine ? 'own' : 'ownKodi', base.mine ? say.own : say.ownKodi], ['bridge', say.bridge]];
  const [speaker, , spoken] = useVoice(seq.map((x, i) => ({ text: x[1], pose: i === seq.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const hit = seq.find((x) => x[1] === speaker.text);
  const curK = hit ? hit[0] : null;
  const prog = base.prog;
  const spec = cd ? cd.vis(lang) : [{ tap: true }, { press: true }, { tap: true }, { type: O('oneA', lang) }, { press: true }, { tap: true }, { type: O('li', lang) }, { enter: true }];
  const tr = useMemo(() => runSer(prog, P, spec), [prog.join('|'), P, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const [again, setAgain] = useState(0);
  useEffect(() => { if (curK === 'own' || curK === 'ownKodi') setAgain((x) => x + 1); }, [curK]);
  const A = useDomAnim8(tr, again, 500, 200, prog);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j13 j13-end j14b j14b-end j27 j27-end j29-end j30-end j31-end">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' || curK === 'ownKodi' ? ' is-on' : '')}>
              <KzCode lines={codeLines(prog, A)} cls="kz-code-sm j1-js j1-num" />
            </div>
            <PageSide8 P={P} A={A} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E2_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'length') ? ' is-on' : '')} style={{ '--jc': E2_ROLES[k] }}>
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
  { id: 's1', code: 'SHOW', Comp: ({ p }) => <Show30 p={p} id="s1" d={S1_D} /> },
  { id: 's2', code: 'PREDICT', Comp: S2 },
  { id: 's3', code: 'SHOW', Comp: ({ p }) => <Show30 p={p} id="s3" d={S3_D} /> },
  { id: 's4', code: 'LEVEL-1', Comp: S4 },
  { id: 's5', code: 'LEVEL-2', Comp: S5 },
  { id: 's6', code: 'CHECK', Comp: S6 },
  { id: 's7', code: 'TRANSFER', Comp: S7 },
  { id: 'e2', code: 'ACHIEVEMENT', Comp: E2 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
function lessonArtifact(store) {
  const pr = store.get('j17bProg');
  return pr && pr.code ? { type: 'js-form-check', code: pr.code.join('\n') } : null;
}
