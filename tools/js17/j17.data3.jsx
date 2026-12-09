// ── Урок 30, экраны S8 и E1, реестр (продолжение j17.data2.jsx) ──────────────────────────────────────────────────────────────
// S8 · TRANSFER «Своя анкета»: карточка → три поля (имя функции, тело, строка подписки); проверка — прогон видимой серии и скрытой страницы,
// сверка с верной программой карточки по таблице «что сделали → что на странице», причины — документ 03, раздел 3.
const S8_BUSY = ['document', 'console', 'window', 'let', 'const', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'do', 'true', 'false', 'null',
  'undefined', 'new', 'class', 'this', 'typeof', 'switch', 'case', 'break', 'continue', 'default', 'in', 'of', 'delete', 'void', 'with', 'yield', 'await',
  'try', 'catch', 'finally', 'throw', 'import', 'export', 'super', 'extends', 'enum', 'static', 'location', 'top', 'NaN', 'Infinity', 'event'];
const plL = (l) => (x) => (x && typeof x === 'object' && x[l] != null ? x[l] : x);
const REF_SUB = 'form.addEventListener("submit", send);';
const S8_CARDS = [
  { key: 'reg', lab: 'cardReg', pg: 'card0', pg2: 'card0', names: ['form', 'nameInp', 'msg'], fbox: 'nameInp',
    q: () => [Q_FORM, Q_NAME, Q_MSG],
    body: (l) => ['event.preventDefault();', thanksL(l, 'nameInp.value').trim()],
    vis: (l) => [{ tap: true }, { type: O('ali', l) }, { press: true }, { tap: true }, { type: O('aliAdd', l) }, { enter: true }],
    hid: (l) => [{ tap: true }, { type: O('madina', l) }, { enter: true }], data: (l) => [O('ali', l), O('ali', l) + O('aliAdd', l)] },
  { key: 'order', lab: 'orderTitle', pg: 'card1', pg2: 'card1h', names: ['form', 'nameInp', 'food', 'msg'], fbox: 'nameInp',
    q: () => ['let form = document.querySelector("#order");', Q_NAME, 'let food = document.querySelector("#food");', Q_MSG],
    body: () => ['event.preventDefault();', 'msg.textContent = nameInp.value + ": " + food.value;'],
    vis: (l) => [{ tap: true }, { type: O('ali', l) }, { pick: 'pizza' }, { press: true }, { pick: 'somsa' }, { tap: true }, { enter: true }],
    hid: (l) => [{ tap: true }, { type: O('madina', l) }, { pick: 'osh' }, { press: true }], data: (l) => [O('ali', l), 'pizza', 'somsa'] },
  { key: 'review', lab: 'reviewTitle', pg: 'card2', pg2: 'card2', names: ['form', 'textInp', 'msg'], fbox: 'textInp',
    q: () => ['let form = document.querySelector("#review");', 'let textInp = document.querySelector("#text");', Q_MSG],
    body: (l) => ['event.preventDefault();', 'msg.textContent = "' + O('lastReviewPre', l) + '" + textInp.value;', 'textInp.value = "";'],
    vis: (l) => [{ tap: true }, { type: O('great', l) }, { press: true }, { tap: true }, { type: O('awesome', l) }, { enter: true }],
    hid: (l) => [{ tap: true }, { type: O('nice', l) }, { enter: true }], data: (l) => [O('great', l), O('awesome', l)] }
];
const s8Code = (cd, name, bl, sub, l) => cd.q(l).concat(['function ' + name + '(event) {'], bl.map((x) => '  ' + x), ['}', sub]);
const noQ = (x) => x.replace(/(["'`])(?:(?!\1).)*\1/g, '');
function bodyLinesOf(b) {
  if (!b) return [];
  const t = /[;}]$/.test(b) ? b : b + ';';
  if (noQ(t).split(';').length !== t.split(';').length) return [t];
  return t.replace(/;\s*(?=\S)/g, ';\n').split('\n');
}
const s8Ref = (card, l, P2) => { const cd = S8_CARDS[card]; const pg = P2 ? cd.pg2 : cd.pg; return { code: s8Code(cd, 'send', cd.body(l), REF_SUB, l), pg, spec: P2 ? cd.hid(l) : cd.vis(l) }; };
function s8Check(card, name, bodyRaw, sub, l, PM) {
  const cd = S8_CARDS[card];
  const G = M8, MS = C.s8.msgs;
  const P = PM[cd.pg], P2 = PM[cd.pg2];
  if (!name) return { m: MS.empty1, empty: 1 };
  if (!bodyRaw) return { m: MS.empty2, empty: 1 };
  if (!sub) return { m: MS.empty3, empty: 1 };
  const bl = bodyLinesOf(bodyRaw);
  const body = bl.join(' ');
  const code = s8Code(cd, name, bl, sub, l);
  const flags = { a: false, b: false, c: false, d: false };
  const res = (m, tr, ex) => Object.assign({ m, code: tr ? code : null, tr: tr || null, flags }, ex || {});
  if (CYR.test(noQ(name)) || CYR.test(noQ(bodyRaw)) || CYR.test(noQ(sub))) return res(G('cyrJs'));
  const sn = sub.replace(/\s+/g, '');
  const mm = /\.addEventListener\((["'`])([^"'`]*)\1,(.+)\)$/.exec(sn);
  const ev = mm ? mm[2] : null, arg = mm ? mm[3] : '';
  if (ev && CYR.test(ev)) return res(G('cyrEv'));
  if (!/^[A-Za-z_$][\w$]*$/.test(name)) return res(G('nameBadFn'));
  if (S8_BUSY.indexOf(name) >= 0) return res(G('nameBusyFn'));
  const own = (body.match(/\b(?:let|const|var)\s+([A-Za-z_$][\w$]*)/g) || []).map((x) => x.split(/\s+/)[1]);
  if (cd.names.indexOf(name) >= 0 || own.indexOf(name) >= 0) return res(G('nameTaken'));
  if (!/addeventlistener/i.test(sn)) return res(G('noListen30'));
  flags.a = true;
  const VT = runSer(code, P, cd.vis(l));
  const lerr = launchErr(VT);
  if (VT.syn) return res(/already been declared/.test(((VT.items.find((x) => x.type === 'err') || {}).text) || '') ? G('dupBox') : G('syntax8'), VT);
  const calledCall = !!arg && new RegExp('^' + name + '\\(').test(arg);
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
    if (/\.value is not a function/.test(t)) return res(G('callValue'), VT);
    if (/of null/.test(t) && /querySelector\(/.test(body)) return res(G('typeNull30'), VT);
    if (/TypeError/.test(t)) return res(G('typeType30'), VT);
    return res(G('other8'), VT);
  }
  const R1 = s8Ref(card, l, false);
  const ref = refTr('s8' + card + l, R1.code, P, R1.spec);
  const tab = subTable(VT, ref, P, plL(l), { fld: true });
  const sv = dom7Snaps(VT, [P.msg]);
  const sends = sv.filter((s) => s.kind === 'press' || s.kind === 'enter');
  const calledAll = sends.length > 0 && sends.every((s) => s.fns && s.fns.length > 0);
  flags.b = calledAll;
  const same = tab.same;
  flags.c = same && calledAll;
  const xm = /^([\w$.]+)\.addEventListener/.exec(sn);
  const X = xm ? xm[1] : '';
  const onForm = ['form', 'document', 'window', 'document.body', 'body'].indexOf(X) >= 0;
  const ex = { table: tab.rows };
  const reloaded = reloadOf(VT);
  const evk = ev ? evKey(ev) : null;
  if (same && calledAll) {
    const R2 = s8Ref(card, l, true);
    const HT = runSer(code, P2, R2.spec);
    const RH = refTr('s8h' + card + l, R2.code, P2, R2.spec);
    const th = subTable(HT, RH, P2, plL(l), { fld: true });
    const hs = dom7Snaps(HT, [P2.msg]).filter((s) => s.kind === 'press' || s.kind === 'enter');
    if (!goodRun(HT) || !th.same || !hs.every((s) => s.fns && s.fns.length > 0)) {
      const rows = tab.rows.concat(th.rows.map((r) => Object.assign({}, r, { hidden: true })));
      const quoted = (bodyRaw.match(/(["'`])((?:(?!\1).)*)\1/g) || []).map((x) => x.slice(1, -1).toLowerCase());
      if (quoted.some((q) => cd.data(l).some((d) => q === d.toLowerCase()))) return res(G('byHand30'), VT, { table: rows, hiddenFail: true });
      if (card === 1) {
        if (/\bselectedIndex\b/.test(body)) return res(G('indexOrder'), VT, { table: rows, hiddenFail: true });
        if (/\.(text|label)\b|\boptions\b/.test(body) || quoted.some((q) => [O('osh', l), O('pizza', l), O('somsa', l), O('palov', l)].some((o) => o.toLowerCase() === q))) return res(G('labelHidden'), VT, { table: rows, hiddenFail: true });
      }
      return res(G('hiddenSend'), VT, { table: rows, hiddenFail: true });
    }
    flags.d = true;
    const note = ev === 'click' && X !== 'form' ? UI.clickToo30 : null;
    return res(null, VT, { flags: { all: true }, note, table: tab.rows });
  }
  if (!calledOf(VT)) {
    if (calledCall) return res(G('called30'), VT, ex);
    if (ev === 'submit' && !onForm) return res(G('submitNotForm'), VT, ex);
    if (evk === 'onPrefix28' || evk === 'caseEv28' || evk === 'otherEvent30' || evk === 'noEvent30') return res(evMsg(C.s5.rounds[0].msgs, evk) || G(evk), VT, ex);
    return res(G('silent30'), VT, ex);
  }
  if (reloaded) {
    if (/preventDefault(?!\s*\()/.test(body)) return res(G('noParens30'), VT, ex);
    const pressOnForm = evk !== 'pressForm' || onForm;
    if (evk && ['pressForm', 'inputForm', 'changeForm', 'keyForm'].indexOf(evk) >= 0 && pressOnForm) return res(evMsg(C.s5.rounds[0].msgs, evk), VT, ex);
    if (evk === 'otherEvent30') return res(C.s5.rounds[0].msgs.otherEvent30, VT, ex);
    if (/stopPropagation\(|stopImmediatePropagation\(/.test(body) && !/preventDefault|returnValue/.test(body)) return res(G('stopProp'), VT, ex);
    if (!/preventDefault|returnValue/.test(body)) return res(G('noPrevent'), VT, ex);
    return res(G('reload30'), VT, ex);
  }
  const cells = cellsOf(VT, P);
  const firstTap = sv.find((s) => s.kind === 'tap');
  const refSn = dom7Snaps(ref, [P.msg]);
  if (evk === 'pressForm' && onForm && firstTap && refSn[0] && firstTap.texts[P.msg] !== refSn[0].texts[P.msg]) return res(evMsg(C.s5.rounds[0].msgs, 'pressForm'), VT, ex);
  if (/\bform\.value\b/.test(body) && /undefined/.test(cells)) return res(G('formValue'), VT, ex);
  if (/\bevent\b(?!\s*\.\s*(preventDefault|returnValue))/.test(body) && /undefined|\[object/.test(cells)) return res(G('eventValue'), VT, ex);
  if (new RegExp('\\b' + cd.fbox + '\\.(textContent|innerText|innerHTML)\\b').test(body)) return res(G('textOfInput8'), VT, ex);
  if (card === 1 && /\bfood\.(textContent|innerText|innerHTML)\b/.test(body)) return res(G('allText7'), VT, ex);
  if (/\[object HTML(Input|Select)Element\]/.test(cells)) return res(G('elInText30'), VT, ex);
  if (card === 2 && refSn.length) {
    const ps = sv.findIndex((s) => s.kind === 'press');
    if (ps >= 0 && sv[ps].texts[P.msg] === refSn[ps].texts[P.msg]) {
      const fv = dom6Vals(VT, (VT.clicks5.filter((c) => c.n)[ps] || {}).st1 || 0);
      if (P.ix.fld != null && fv[P.ix.fld]) return res(G('noClear'), VT, ex);
    }
  }
  return res(G('table30'), VT, ex);
}
function S8({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s8;
  const log = useLog();
  const store = useStore();
  const PM = useLessonPages();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j17Prog') : null;
  const ty1 = useTagTyping({ max: 20 });
  const ty2 = useTagTyping({ max: 200 });
  const ty3 = useTagTyping({ max: 80 });
  const tys = [null, ty1, ty2, ty3];
  const [act, setAct] = useState(1);
  const [card, setCard] = useState(pr0 ? pr0.card : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const [shown, setShown] = useState(pr0 ? pr0.code : null);
  const cd = S8_CARDS[card];
  const P = PM[cd.pg];
  const [tr, setTr] = useState(() => (pr0 ? runSer(pr0.code, PM[S8_CARDS[pr0.card].pg], S8_CARDS[pr0.card].vis(lang)) : null));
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
  const led3 = useIdleLed(canTap && !ok && !!ty1.val && !!ty2.val && !ty3.val, 0);
  const leds = [null, led1, led2, led3];
  const pickCard = (i) => {
    if (ok || !canTap || i === card) return;
    sfx('tap', true);
    setCard(i); setShown(null); setTr(null); setTbl(null); setNote(null); T.setMsg(null); setFlags(null);
  };
  const tmOk = useRef(null);
  useEffect(() => () => clearTimeout(tmOk.current), []);
  const run = () => {
    if (!canTap || ok) return;
    const res = s8Check(card, ty1.val.trim(), stripSemi(ty2.val), stripSemi(ty3.val), lang, PM);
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
    store.set('j17Prog', { card, code: codeS });
    put({ done: true });
    const h = helpOf(hm, third.current, misses);
    log(T.logRec('s8', 'own-submit', Object.assign({ correct: !third.current, card: cd.key, ownSubmit: { card: cd.key, code: codeS.join('\n') }, hiddenFail: hiddenFail.current, artifact: { type: 'js-form-submit', code: codeS.join('\n') } }, h, { solved: solvedOf(h) })));
    tmOk.current = setTimeout(() => sayNow(c.ok, 'cheer'), domMs2(res.tr, 300, 100));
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
        placeholder={ph[j - 1]} label={ph[j - 1]} max={[0, 20, 200, 80][j]} onFocus={() => setAct(j)} />
    </span>
  );
  const code = shown || s8Code(cd, '¤1', ['¤2'], '¤3', lang);
  const AA = tr ? A : null;
  const all = ok ? codeLines(code, AA) : codeLines(cd.q(lang), null).concat([
    codeLine('l' + cd.q(lang).length, kp(jsParts('function'), 'a').concat([' ', gapF(1), kp(jsParts('(event) {'), 'b')]), { d: 0, cls: 'is-hl j1-line' }),
    codeLine('l' + (cd.q(lang).length + 1), [<span key="gw2" className="j10-gw">{gapF(2, true)}</span>], { d: 1, cls: 'is-hl j1-line' }),
    codeLine('l' + (cd.q(lang).length + 2), jsParts('}'), { d: 0, cls: 'j1-line' }),
    codeLine('l' + (cd.q(lang).length + 3), [<span key="gw3" className="j10-gw">{gapF(3, true)}</span>], { d: 0, cls: 'is-hl j1-line' })
  ]);
  const ex = card === 2 ? c.exampleB : c.exampleA;
  const keys = act === 1 ? ['_'] : act === 2 ? ['.', '(', ')', '"', ';', '=', '+', ':'] : ['.', '(', ')', '"', ','];
  const okRows = ok && tr ? (() => { const R1 = s8Ref(card, lang, false); return stepRows(tr, refTr('s8' + card + lang, R1.code, P, R1.spec), P, pick); })() : null;
  const rows = tbl || okRows;
  const tblNode = rows ? <PickTable rows={rows.filter((r) => !r.hidden)} /> : null;
  const tblHid = rows && rows.some((r) => r.hidden) ? <PickTable rows={rows.filter((r) => r.hidden)} title={UI.hiddenRows} /> : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-own j13-own j27-s8 j29-s7 j30-s8' + (tr ? '' : ' is-norun')} left={<>
          <div className="j7-evs" translate="no">
            {S8_CARDS.map((x, i) => (
              <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickCard(i)} className={'j7-ev' + (card === i ? ' is-on' : '')}>{pick(OUT[x.lab])}</button>
            ))}
          </div>
          <Goal text={c.cardGoal[card]} />
          <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
          <KzCode key={'k' + card} lines={all} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {tblNode}
          {tblHid}
          {note ? <div className="j29-note">{pick(note)}</div> : null}
          {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(ex)} /> : null}
        </>} right={<PageSide8 P={P} A={AA} live={ok ? LIVE_ON : null} />} />
        {!ok ? <KeyRow keys={keys} ty={tys[act]} canTap={canTap} onCheck={run} ready={!!ty1.val.trim() && ty2.val.trim().length >= 3 && ty3.val.trim().length >= 10} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E1 · ACHIEVEMENT: программа ученика (или «Ro'yxat» Коди); курсор печатает и отправляет; плашки; мост к следующему уроку ──────
const E1_ROLES = { submit: '#FA4F28', prevent: '#7C3AED', event: '#0FA38E', data: '#B45309' };
function j17Prog(store, l) {
  const pr = store.get('j17Prog');
  if (pr && pr.code) return { prog: pr.code, card: pr.card || 0, mine: true };
  const cd = S8_CARDS[0];
  return { prog: s8Code(cd, 'send', cd.body(l), REF_SUB, l), card: 0, mine: false };
}
function E1({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e1;
  const store = useStore();
  const PM = useLessonPages();
  const base = j17Prog(store, lang);
  const cd = S8_CARDS[base.card];
  const P = PM[cd.pg];
  const say = c.say;
  const seq = [['riddle', say.riddle], ['submit', say.submit], ['prevent', say.prevent], ['event', say.event], ['data', say.data], [base.mine ? 'own' : 'ownKodi', base.mine ? say.own : say.ownKodi], ['bridge', say.bridge]];
  const [speaker, , spoken] = useVoice(seq.map((x, i) => ({ text: x[1], pose: i === seq.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const hit = seq.find((x) => x[1] === speaker.text);
  const curK = hit ? hit[0] : null;
  const prog = base.prog;
  const tr = useMemo(() => runSer(prog, P, cd.vis(lang)), [prog.join('|'), P, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const [again, setAgain] = useState(0);
  useEffect(() => { if (curK === 'own' || curK === 'ownKodi') setAgain((x) => x + 1); }, [curK]);
  const A = useDomAnim8(tr, again, 500, 200, prog);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j13 j13-end j14b j14b-end j27 j27-end j29-end j30-end">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' || curK === 'ownKodi' ? ' is-on' : '')}>
              <KzCode lines={codeLines(prog, A)} cls="kz-code-sm j1-js j1-num" />
            </div>
            <PageSide8 P={P} A={A} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E1_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'prevent') ? ' is-on' : '')} style={{ '--jc': E1_ROLES[k] }}>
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
  { id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: ({ p }) => <Show30 p={p} id="s2" d={S2_D} /> },
  { id: 's3', code: 'PREDICT', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: ({ p }) => <Show30 p={p} id="s4" d={S4_D} /> },
  { id: 's5', code: 'LEVEL-1', Comp: S5 },
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'CHECK', Comp: S7 },
  { id: 's8', code: 'TRANSFER', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
function lessonArtifact(store) {
  const pr = store.get('j17Prog');
  return pr && pr.code ? { type: 'js-form-submit', code: pr.code.join('\n') } : null;
}
