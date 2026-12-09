// ── Урок 39 · экраны S6 (найди и почини), S7 (своя кнопка), E1, реестр ───────────────────────────────────────────────────────────────────
const S6_OK = 'let roll = Math.floor(Math.random() * 6) + 1;';
function s6Rounds() {
  const L = (ln) => [ln, 'console.log(roll);'];
  const fx = (k, ln) => ({ k: k, code: L(ln), line: ln });
  return [
    { bug: 0, code: L('let roll = Math.floor(Math.random * 6) + 1;'), fixes: [fx('ok', S6_OK), fx('arg', 'let roll = Math.floor(Math.random(6)) + 1;'), fx('plus', 'let roll = Math.floor(Math.random + 6) + 1;')] },
    { bug: 0, code: L('let roll = Math.Floor(Math.random() * 6) + 1;'), fixes: [fx('ok', S6_OK), fx('lowM', 'let roll = math.floor(Math.random() * 6) + 1;'), fx('randCap', 'let roll = Math.floor(Math.Random() * 6) + 1;')] },
    { bug: 0, code: L('let roll = Math.floor(Math.random() * 6);'), fixes: [fx('ok', S6_OK), fx('seven', 'let roll = Math.floor(Math.random() * 7);'), fx('minus', 'let roll = Math.floor(Math.random() * 6) - 1;')] }
  ];
}
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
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
  const BUG = R.bug;
  const code = fix != null ? fixes[fix].code : R.code;
  const tr = useMemo(() => runSer(code, P, [], 7), [code.join('|'), P]); // eslint-disable-line react-hooks/exhaustive-deps
  const sv = useMemo(() => { const x = sampleRun([code[0], 'let v = roll;'], SHOW_N, 5); return x.vals && !x.vals.some((y) => y !== y) ? x.vals : null; }, [code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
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
    log({ screenId: 's6', type: 'fix-random', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
    const ms = domMs2(runSer(f.code, P, [], 7), 300, 100);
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
        <Scene cls={'j7-fix j13-fix j27-s7 j29-s6 j32-s7 j33-s6 j24-s6 j27-r' + r} left={<>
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
          {sv && (fix == null || !A.fresh) ? <RollStrip vals={sv} lo={1} hi={6} /> : null}
        </>} right={<PageSide10 P={P} A={A0} />} />
      </Sheet>
    </StageB>
  );
}

// ── S7 · TRANSFER «Своя кнопка»: одно поле — выражение для n; три карточки; прогон 3000 раз и полоса «100 marta» ───────────────────────
const S7_CARDS = [{ kind: 'dieP', hi: 6, key: 'die' }, { kind: 'chestP', hi: 50, key: 'chest' }, { kind: 'luckP', hi: 10, key: 'lucky' }];
const S7_HI = S7_CARDS.map((x) => x.hi);
function s7Code(v) {
  return ['let btn = document.querySelector("#btn");', 'let out = document.querySelector("#out");', 'function roll() {', '  let n = ' + v + ';', '  out.textContent = n;', '}', 'btn.addEventListener("click", roll);'];
}
function s7Check(ci, v, PM) {
  const cd = S7_CARDS[ci];
  const M = C.s7.msgs;
  const flags = { a: false, b: false, c: false, d: false };
  if (!v) return { m: M.empty, empty: 1, flags };
  if (CYR.test(noQ(v))) return { m: M.cyrJs, flags };
  const code = s7Code(v);
  const tr = runSer(code, PM[cd.kind], PRESS(3), 7);
  const res = (m, ex) => Object.assign({ m: m, code: code, tr: tr, flags: flags }, ex || {});
  if (tr.syn) return res(M.syntax8);
  const sm = sampleRun(['let v = ' + v + ';'], RUN_N, 3);
  if (sm.syn) return res(M.syntax8);
  if (sm.err) {
    if (/\bmath is not defined/.test(sm.err)) return res(M.mathCase);
    if (/is not a function/.test(sm.err)) return res(/Math\s*\.\s*[A-Z]/.test(v) ? M.caseF39 : M.other8);
    return res(/not defined/.test(sm.err) ? M.notDef39 : M.other8);
  }
  const st = rollStat(sm.vals, 1, cd.hi);
  const vals = st.nan ? null : sm.vals.slice(0, SHOW_N);
  const ex = { vals: vals, hi: cd.hi };
  flags.a = !st.nan && st.ints; flags.b = flags.a && st.mn === 1; flags.c = flags.a && st.mx === cd.hi; flags.d = !st.nan && st.k > 1;
  if (st.ok) return res(null, Object.assign(ex, { flags: { all: true } }));
  let m;
  if (st.nan) m = /random/.test(v) ? M.nan : M.other8;
  else if (st.k === 1) m = M.constOut;
  else if (!st.ints) m = M.fraction;
  else if (st.mn < 1) m = M.zeroIn;
  else if (st.mn === 1 && st.k === st.mx && st.mx !== cd.hi && S7_HI.indexOf(st.mx) >= 0) m = M.cardMax;
  else if (st.mx < cd.hi) m = M.short;
  else if (st.mx > cd.hi) m = M.over;
  else m = M.other8;
  return res(m, ex);
}
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const log = useLog();
  const store = useStore();
  const PM = useLessonPages();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j23Prog') : null;
  const ty = useTagTyping({ max: 120 });
  const [card, setCard] = useState(pr0 ? pr0.card : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const [shown, setShown] = useState(pr0 ? pr0.code : null);
  const cd = S7_CARDS[card];
  const P = PM[cd.kind];
  const [tr, setTr] = useState(() => (pr0 ? runSer(pr0.code, PM[S7_CARDS[pr0.card].kind], PRESS(3), 7) : null));
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [runN, setRunN] = useState(0);
  const [sres, setSres] = useState(solved && pr0 ? { vals: rollOf(pr0.expr || '1').vals, hi: S7_CARDS[pr0.card].hi } : null);
  const third = useRef(false), emp = useRef(0);
  const A = useDomAnim10(tr, runN, 300, 100, shown);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led = useIdleLed(canTap && !ok && !ty.val, 0);
  const pickCard = (i) => {
    if (ok || !canTap || i === card) return;
    sfx('tap', true);
    setCard(i); setShown(null); setTr(null); setSres(null); T.setMsg(null); setFlags(null);
  };
  const tmOk = useRef(null);
  useEffect(() => () => clearTimeout(tmOk.current), []);
  const run = () => {
    if (!canTap || ok) return;
    const v = stripSemi(ty.val);
    const res = s7Check(card, v, PM);
    setFlags(res.flags || null);
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    setSres(res.vals ? { vals: res.vals, hi: res.hi } : null);
    if (res.empty) { emp.current += 1; T.setMsg(zwN(res.m, emp.current)); sayNow(res.m, 'think'); return; }
    if (res.m) { missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true);
    const codeS = res.code;
    store.set('j23Prog', { card: card, code: codeS, expr: v });
    put({ done: true });
    const h = helpOf(hm, third.current, misses);
    log(T.logRec('s7', 'own-random', Object.assign({ correct: !third.current, card: cd.key, ownRandom: { card: cd.key, code: codeS.join('\n') }, artifact: { type: 'js-random', code: codeS.join('\n') } }, h, { solved: solvedOf(h) })));
    tmOk.current = setTimeout(() => sayNow(c.ok, 'cheer'), domMs2(res.tr, 300, 100));
  };
  const gap = gapOf('g', ty, T.setMsg, run, c.ph, c.ph, 120, led, true);
  const AA = tr ? A : null;
  let all;
  if (ok) all = codeLines(shown, AA);
  else {
    all = codeLines(s7Code('¤'), null).map((x, i) => {
      if (i !== 3) return x;
      return codeLine('l3', kp(jsParts('let n ='), 'a').concat([' ', <span key="gw" className="j10-gw">{gap}</span>], kp(jsParts(';'), 'b')), { d: 1, cls: 'is-hl j1-line' });
    });
  }
  const ready = ty.val.trim().length >= 1;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-own j13-own j27-s8 j29-s7 j32-s8 j33-s7 j24-s7' + (tr ? '' : ' is-norun') + (sres ? ' has-tbl' : '')} left={<>
          <div className="j7-evs" translate="no">
            {S7_CARDS.map((x, i) => (
              <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickCard(i)} className={'j7-ev' + (card === i ? ' is-on' : '')}>{pick(c.cards[i])}</button>
            ))}
          </div>
          <Goal text={c.cardGoal[card]} />
          <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
          <KzCode key={'k' + card} lines={all} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={shown || []} tr={tr} A={A} /> : null}
          {sres && (!tr || !A.fresh) ? <RollStrip vals={sres.vals} lo={1} hi={sres.hi} /> : null}
          {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example[card])} /> : null}
        </>} right={<PageSide10 P={P} A={AA} />} />
        {!ok ? <KeyRow keys={S3_KEYS} ty={ty} canTap={canTap} onCheck={run} ready={ready} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E1 · ACHIEVEMENT: кнопка ученика (или запасная Коди «Кубик»); мост к следующему уроку ──────────────────────────────────────────────
const E1_ROLES = { random: '#B45309', mul: '#7C3AED', floor: '#FA4F28', plus: '#0FA38E' };
const KODI_EXPR = 'Math.floor(Math.random() * 6) + 1';
function j23Prog(store) {
  const pr = store.get('j23Prog');
  if (pr && pr.code) return { prog: pr.code, card: pr.card, expr: pr.expr, mine: true };
  return { prog: s7Code(KODI_EXPR), card: 0, expr: KODI_EXPR, mine: false };
}
function E1({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e1;
  const store = useStore();
  const PM = useLessonPages();
  const base = j23Prog(store);
  const cd = S7_CARDS[base.card];
  const P = PM[cd.kind];
  const say = c.say;
  const seq = [['riddle', say.riddle], ['recipe', say.recipe], [base.mine ? 'own' : 'ownKodi', base.mine ? say.own : say.ownKodi], ['bridge', say.bridge]];
  const [speaker, , spoken] = useVoice(seq.map((x, i) => ({ text: x[1], pose: i === seq.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const hit = seq.find((x) => x[1] === speaker.text);
  const curK = hit ? hit[0] : null;
  const prog = base.prog;
  const tr = useMemo(() => runSer(prog, P, PRESS(3), 7), [prog.join('|'), P, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const sv = useMemo(() => rollOf(base.expr).vals, [base.expr]);
  const [again, setAgain] = useState(0);
  useEffect(() => { if (curK === 'own' || curK === 'ownKodi') setAgain((x) => x + 1); }, [curK]);
  const A = useDomAnim10(tr, again, 500, 200, prog);
  const roleOn = (k) => (curK === 'riddle' && k === 'random') || (curK === 'recipe' && k !== 'random');
  const mineOn = curK === 'own' || curK === 'ownKodi';
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j13 j13-end j14b j14b-end j27 j27-end j32-end j33-end j24-end">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (mineOn ? ' is-on' : '')}>
              <KzCode lines={codeLines(prog, A)} cls="kz-code-sm j1-js j1-num" />
              {mineOn ? <RollStrip vals={sv} lo={1} hi={cd.hi} /> : null}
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
  const pr = store.get('j23Prog');
  return pr && pr.code ? { type: 'js-random', code: pr.code.join('\n') } : null;
}
