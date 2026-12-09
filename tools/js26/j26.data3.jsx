// ── Урок 41 · экраны S6 (найди и почини), S7 (свой таймер), E1, реестр ─────────────────────────────────────────────────────────────────────
const S6_OK = 'setTimeout(showPrize, 3000);';
function s6Rounds() {
  const L = (ln) => ln;
  const fx = (k, ln) => ({ k: k, line: ln });
  return [
    { bug: 'setTimeout(showPrize(), 3000);', fixes: [fx('ok', S6_OK), fx('quoted', 'setTimeout("showPrize", 3000);'), fx('brk', 'setTimeout(showPrize(), 1000);')] },
    { bug: 'settimeout(showPrize, 3000);', fixes: [fx('ok', S6_OK), fx('cap0', 'Settimeout(showPrize, 3000);'), fx('capO', 'setTimeOut(showPrize, 3000);')] },
    { bug: 'setTimeout(3000, showPrize);', fixes: [fx('ok', S6_OK), fx('syn', 'setTimeout(showPrize 3000);'), fx('swapCall', 'setTimeout(3000, showPrize());')] }
  ];
}
const s6Code = (l, ln) => fnPrize(l).concat([OPEN_L(l), ln]);
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const RD = useMemo(() => s6Rounds(), []);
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
  const P = PM.blank;
  const TR = c.rounds[r];
  const fixes = R.fixes;
  const BUG = 4;
  const code = s6Code(lang, fix != null ? fixes[fix].line : R.bug);
  const tr = useMemo(() => runSer(code, P, [], 7), [code.join('|'), P]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim10(fix != null ? tr : null, r + ':' + runN, 300, 100, code);
  const A0 = fix != null ? A : domView10(tr, tr.n, -1, code);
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
    log({ screenId: 's6', type: 'fix-timeout', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
    say(c.msgOk, 'think');
    if (pr().lineMisses >= 2) lad.bump();
  };
  const backToCode = () => { setFix(null); setFound(false); setMsg(null); setRunN((x) => x + 1); };
  const pickFix = (j) => {
    if (!canTap || solved || okR || !found) return;
    const f = fixes[j];
    setFix(j); setRunN((x) => x + 1);
    const ms = domMs2(runSer(s6Code(lang, f.line), P, [], 7), 300, 100);
    if (f.k === 'ok') {
      if (lad.lv >= 3 || pr().fixMisses >= 2) litUsed.current = true;
      sfx('ok', true); setOkR(true); setMsg(null); pr();
      if (r === last) { tm.current = setTimeout(finish, ms); return; }
      tm.current = setTimeout(() => { sayNow(joinL(TR.right, TR.why), 'smile'); setWaitNext(true); }, ms);
      return;
    }
    fixMiss.current += 1; pr().fixMisses += 1; sfx('soft', true);
    setFound(false);
    tm.current = setTimeout(() => { say(TR.fixNo[f.k], 'think'); }, Math.min(ms, 2200));
    lad.bump();
  };
  const lines = codeLines(code, fix != null ? A : A0, (i) => ({
    cls: (fix == null && i === BUG && found ? ' is-hl j6-picked' : '') + (fix == null && bad === i ? ' is-bad' : '') + (fix == null && lad.lv >= 3 && !found && !okR && i === BUG ? ' is-hl' : ''),
    onTap: canTap && !solved && !okR ? () => (fix != null ? backToCode() : tapLine(i)) : null, disabled: !canTap || okR
  }));
  const ask = found && !okR ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j7-fix j13-fix j27-s7 j29-s6 j32-s7 j33-s6 j26-s6 j27-r' + r} left={<>
          <span className="j1-dots">{RD.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r + ':' + (fix != null ? fixes[fix].k : 'x')} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {found && !okR ? (
            <div className="j6-fixes" translate="no">
              {order.map((j) => {
                const f = fixes[j];
                return (
                  <button key={r + ':' + j} type="button" data-v={'f' + f.k} disabled={!canTap} onClick={() => pickFix(j)}
                    className={'j5-lineb kz-a-drop' + (lad.lv >= 3 && f.k === 'ok' ? ' is-led' : '')}>
                    <code>{jsParts(f.line.trim())}</code>
                  </button>
                );
              })}
            </div>
          ) : null}
          {fix != null ? <Hisob code={code} tr={tr} A={A} /> : null}
          <TimerPane T={tr} k={fix != null ? A.k : tr.n} />
        </>} right={<PageSide10 P={P} A={A0} />} />
      </Sheet>
    </StageB>
  );
}

// ── S7 · TRANSFER «Свой таймер»: два поля (внутри later и внутри go); три карточки; проверка по трассе со временем ───────────────────────────
// lines: массив строк кода; { g: 1|2 } — поле. Карточки: Sandiq (приз через 2 с), Svetofor (зелёный через 3 с), Sirli xabar (секрет через 1,5 с).
const OUTL = 'let out = document.querySelector("#out");';
const GO = ['function go() {', '  out.textContent = ' + q41('') + ';'];
const goHead = (l) => ['function go() {', '  out.textContent = ' + q41(O('waitBtn', l)) + ';'];
const LISTEN = 'document.querySelector("#btn").addEventListener("click", go);';
function s7Cfg(l, ci, hid) {
  const goL = goHead(l);
  if (ci === 0) {
    const pz = hid ? ['Medal!', 'Xarita!'] : [O('prize', l), O('p2', l), O('pkey', l)];
    return { pg: 'chestP', key: 'chest', ms: 2000, prizes: pz,
      seq: [OUTL, 'let prizes = [' + pz.map(q41).join(', ') + '];', 'function later() {', '  let prize = prizes[Math.floor(Math.random() * prizes.length)];', { g: 1 }, '}'].concat(goL, [{ g: 2 }, '}', LISTEN]) };
  }
  if (ci === 1) {
    return { pg: 'lightP', key: 'light', ms: 3000,
      seq: ['let light = document.querySelector("#light");', OUTL, 'function later() {', { g: 1 }, '}'].concat(goL, [{ g: 2 }, '}', LISTEN]) };
  }
  const sc = hid ? 'xarita' : O('secretV', l);
  return { pg: 'secP', key: 'secret', ms: 1500, secret: sc,
    seq: [OUTL, 'let secret = ' + q41(sc) + ';', 'function later() {', { g: 1 }, '}'].concat(goL, [{ g: 2 }, '}', LISTEN]) };
}
const s7Build = (cd, v1, v2) => {
  const out = [];
  cd.seq.forEach((x) => { if (typeof x === 'string') out.push(x); else out.push('  ' + (x.g === 1 ? v1 : v2)); });
  return out;
};
const S7_KEYS = ['(', ')', ',', '.', '=', '"', '`', '$', '{', '}'];
// Прогон одной страницы: что вышло по таблице времени и по странице.
function s7Run(ci, v1, v2, PM, l, hid) {
  const cd = s7Cfg(l, ci, hid);
  const code = s7Build(cd, v1, v2);
  const P = PM[cd.pg];
  const tr = runSer(code, P, PRESS(1), 7);
  const cs = callsOf(tr, 'later');
  const er = errOf(tr);
  const waitTxt = O('waitBtn', l);
  let res = null;
  if (!tr.syn && !er) {
    if (ci === 1) { const f = dom4Final(tr, P.byId("light")); res = f.cls.indexOf("green") >= 0 || /green/.test(String(f.css || "")); }
    else {
      const t = txtOf(tr, P.ix.out);
      res = ci === 0 ? cd.prizes.indexOf(t) >= 0 : t === fillT('secretT', l, { n: cd.secret });
      if (t === waitTxt) res = 'none';
    }
  }
  return { cd, code, tr, cs, er, res };
}
function s7Check(ci, v1, v2, PM, l) {
  const M = C.s7.msgs;
  const flags = { a: false, b: false, c: false, d: false };
  if (!v1 || !v2) return { m: M.empty, empty: 1, flags };
  if (CYR.test(noQ(v1)) || CYR.test(noQ(v2))) return { m: M.cyrJs, flags };
  const R = s7Run(ci, v1, v2, PM, l, false);
  const { cd, code, tr, cs, er } = R;
  const res = (m, ex) => Object.assign({ m: m, code: code, tr: tr, flags: flags }, ex || {});
  if (tr.syn) return res(M.syntax8);
  flags.a = true;
  if (er) {
    if (/is not defined/.test(er.text)) return res(/^settimeout/i.test(v2.trim()) && !/^setTimeout/.test(v2.trim()) ? M.caseST : M.notDef7);
    return res(M.other8);
  }
  flags.c = cs.t.length === 1 && cs.sync === 0;
  if (cs.sync > 0) return res(M.parens41);
  if ((tr.dead || []).length && !cs.t.length) return res(/^setTimeout\s*\(\s*\d/.test(v2.trim()) ? M.swap : M.other8);
  if (!cs.t.length) return res(M.other8);
  if (cs.t.length > 1) return res(M.other8);
  const at = cs.t[0];
  flags.d = at === cd.ms;
  if (at === 0) return res(M.noTime);
  if (at < 100) return res(M.seconds);
  if (at !== cd.ms) return res(M.wrongTime);
  if (R.res === 'none' || R.res === false) { flags.b = false; return res(R.res === 'none' ? M.noLater : M.other8); }
  flags.b = true;
  if (ci !== 1) {
    const H = s7Run(ci, v1, v2, PM, l, true);
    if (H.er || H.tr.syn || H.res !== true) return res(M.byHand41);
  }
  return res(null, { flags: { all: true } });
}
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const lang = useLang();
  const log = useLog();
  const store = useStore();
  const PM = useLessonPages();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j24Prog') : null;
  const ty1 = useTagTyping({ max: 200 });
  const ty2 = useTagTyping({ max: 200 });
  const tys = [null, ty1, ty2];
  const [act, setAct] = useState(1);
  const [card, setCard] = useState(pr0 ? pr0.card : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const [shown, setShown] = useState(pr0 ? pr0.code : null);
  const cd = s7Cfg(lang, card, false);
  const P = PM[cd.pg];
  const [tr, setTr] = useState(() => (pr0 ? runSer(pr0.code, PM[s7Cfg(lang, pr0.card, false).pg], PRESS(1), 7) : null));
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [runN, setRunN] = useState(0);
  const third = useRef(false), emp = useRef(0);
  const A = useDomAnim10(tr, runN, 300, 100, shown);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const leds = [null, led1, led2];
  const pickCard = (i) => {
    if (ok || !canTap || i === card) return;
    sfx('tap', true);
    setCard(i); setShown(null); setTr(null); T.setMsg(null); setFlags(null);
  };
  const tmOk = useRef(null);
  useEffect(() => () => clearTimeout(tmOk.current), []);
  const run = () => {
    if (!canTap || ok) return;
    const res = s7Check(card, stripSemi(ty1.val), stripSemi(ty2.val), PM, lang);
    setFlags(res.flags || null);
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    if (res.empty) { emp.current += 1; T.setMsg(zwN(res.m, emp.current)); sayNow(res.m, 'think'); return; }
    if (res.m) { missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true);
    const codeS = res.code;
    store.set('j24Prog', { card: card, code: codeS });
    put({ done: true });
    const h = helpOf(hm, third.current, misses);
    log(T.logRec('s7', 'own-timeout', Object.assign({ correct: !third.current, card: cd.key, ownTimeout: { card: cd.key, code: codeS.join('\n') }, artifact: { type: 'js-timeout', code: codeS.join('\n') } }, h, { solved: solvedOf(h) })));
    tmOk.current = setTimeout(() => sayNow(c.ok, 'cheer'), domMs2(res.tr, 300, 100));
  };
  const enter = (j) => {
    const nx = [1, 2].map((x) => ((j - 1 + x) % 2) + 1).find((x) => !tys[x].val.trim());
    if (!nx) { run(); return; }
    setAct(nx); const el = tys[nx].inputRef.current; if (el) el.focus();
  };
  const gapF = (j) => (
    <span key={'g' + j} className={'kz-gap c1-slot j1-wide' + (leds[j] ? ' kz-gap-led' : '')}>
      <InlineInput value={tys[j].val} onChange={(x) => { tys[j].setVal(x); T.setMsg(null); }} inputRef={tys[j].inputRef} onEnter={() => enter(j)}
        placeholder={pick(c.ph[j - 1])} label={pick(c.ph[j - 1])} max={200} onFocus={() => setAct(j)} />
    </span>
  );
  const AA = tr ? A : null;
  let all;
  if (ok) all = codeLines(shown, AA);
  else {
    all = [];
    cd.seq.forEach((x) => {
      if (typeof x === 'string') { all.push(codeLine('l' + all.length, jsParts(x.trim()), { d: indOf(x), cls: 'j1-line' })); return; }
      all.push(codeLine('l' + all.length, [<span key={'gw' + x.g} className="j10-gw">{gapF(x.g)}</span>], { d: 1, cls: 'is-hl j1-line' }));
    });
  }
  const ready = ty1.val.trim().length >= 3 && ty2.val.trim().length >= 3;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-own j13-own j27-s8 j29-s7 j32-s8 j33-s7 j26-s7' + (tr ? '' : ' is-norun')} left={<>
          <div className="j7-evs" translate="no">
            {[0, 1, 2].map((i) => (
              <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickCard(i)} className={'j7-ev' + (card === i ? ' is-on' : '')}>{pick(c.cards[i])}</button>
            ))}
          </div>
          <Goal text={c.cardGoal[card]} />
          <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
          <KzCode key={'k' + card} lines={all} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={shown || []} tr={tr} A={A} /> : null}
          {tr ? <TimerPane T={tr} k={A.k} /> : null}
          {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example[card])} /> : null}
        </>} right={<PageSide10 P={P} A={AA} />} />
        {!ok ? <KeyRow keys={S7_KEYS} ty={tys[act]} canTap={canTap} onCheck={run} ready={ready} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E1 · ACHIEVEMENT: таймер ученика (или запасной сундук Коди); мост к следующему уроку ──────────────────────────────────────────────────
const E1_ROLES = { st: '#FA4F28', ms: '#7C3AED', go: '#0FA38E', name: '#B45309' };
function j24Prog(store, l) {
  const pr = store.get('j24Prog');
  if (pr && pr.code) return { prog: pr.code, card: pr.card, mine: true };
  const cd = s7Cfg(l, 0, false);
  return { prog: s7Build(cd, 'out.textContent = prize;', 'setTimeout(later, 2000);'), card: 0, mine: false };
}
function E1({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e1;
  const store = useStore();
  const PM = useLessonPages();
  const base = j24Prog(store, lang);
  const cd = s7Cfg(lang, base.card, false);
  const P = PM[cd.pg];
  const say = c.say;
  const seq = [['riddle', say.riddle], ['st', say.st], [base.mine ? 'own' : 'ownKodi', base.mine ? say.own : say.ownKodi], ['bridge', say.bridge]];
  const [speaker, , spoken] = useVoice(seq.map((x, i) => ({ text: x[1], pose: i === seq.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const hit = seq.find((x) => x[1] === speaker.text);
  const curK = hit ? hit[0] : null;
  const prog = base.prog;
  const tr = useMemo(() => runSer(prog, P, PRESS(1), 7), [prog.join('|'), P, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const [again, setAgain] = useState(0);
  useEffect(() => { if (curK === 'own' || curK === 'ownKodi') setAgain((x) => x + 1); }, [curK]);
  const A = useDomAnim10(tr, again, 500, 200, prog);
  const roleOn = (k) => (curK === 'riddle' && k === 'go') || (curK === 'st' && k !== 'go');
  const mineOn = curK === 'own' || curK === 'ownKodi';
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j13 j13-end j14b j14b-end j27 j27-end j32-end j33-end j26-end">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (mineOn ? ' is-on' : '')}>
              <KzCode lines={codeLines(prog, A)} cls="kz-code-sm j1-js j1-num" />
              {mineOn ? <TimerPane T={tr} k={A.k} /> : null}
            </div>
            <PageSide10 P={P} A={A} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E1_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (roleOn(k) ? ' is-on' : '')} style={{ '--jc': E1_ROLES[k] }}>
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
  { id: 's1', code: 'SHOW', Comp: ({ p }) => <ShowF p={p} id="s1" d={S1_D} /> },
  { id: 's2', code: 'PREDICT', Comp: S2 },
  { id: 's3', code: 'LEVEL-1', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: ({ p }) => <ShowF p={p} id="s4" d={S4_D} /> },
  { id: 's5', code: 'LEVEL-2', Comp: S5 },
  { id: 's6', code: 'CHECK', Comp: S6 },
  { id: 's7', code: 'TRANSFER', Comp: S7 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
function lessonArtifact(store) {
  const pr = store.get('j24Prog');
  return pr && pr.code ? { type: 'js-timeout', code: pr.code.join('\n') } : null;
}
