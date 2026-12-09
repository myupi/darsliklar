// ── Урок 40 · экраны S6 (найди и почини), S7 (своя мини-игра), E2, реестр ───────────────────────────────────────────────────────────────
const S6_OK = 'let i = Math.floor(Math.random() * colors.length);';
function s6Rounds() {
  const L = (ln) => [colArr(COL3), ln, 'console.log(colors[i]);'];
  const fx = (k, ln) => ({ k: k, code: L(ln), line: ln });
  return [
    { bug: 1, code: L('let i = Math.floor(Math.random() * colors.length) + 1;'), fixes: [fx('ok', S6_OK), fx('minus', 'let i = Math.floor(Math.random() * colors.length) - 1;'), fx('inner', 'let i = Math.floor(Math.random() * (colors.length + 1));')] },
    { bug: 1, code: L('let i = Math.random() * colors.length;'), fixes: [fx('ok', S6_OK), fx('outer', 'let i = Math.floor(Math.random()) * colors.length;'), fx('ceil', 'let i = Math.ceil(Math.random() * colors.length);')] },
    { bug: 1, code: L('let i = Math.floor(Math.random() * colors.length());'), fixes: [fx('ok', S6_OK), fx('cap', 'let i = Math.floor(Math.random() * colors.Length);'), fx('size', 'let i = Math.floor(Math.random() * colors.size);')] }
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
  const sv = useMemo(() => { const x = sampleStr([code[0], code[1], 'let v = colors[i];'], SHOW_N, 5); return x.vals || null; }, [code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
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
    log({ screenId: 's6', type: 'fix-pick', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
        <Scene cls={'j7-fix j13-fix j27-s7 j29-s6 j32-s7 j33-s6 j25-s6 j27-r' + r} left={<>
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
          {sv && (fix == null || !A.fresh) ? <NameStrip vals={sv} names={COL3} tint /> : null}
        </>} right={<PageSide10 P={P} A={A0} />} />
      </Sheet>
    </StageB>
  );
}

// ── S7 · TRANSFER «Своя мини-игра»: одно поле — выбор из массива; три карточки; прогон 2500 раз и полоса «100 marta» ───────────────────
function s7Cfg(l, ci) {
  if (ci === 1) {
    return { pg: 'colorP', key: 'color', names: COL4, hnames: COL6, tint: true, gapLine: 4, d: 1,
      code: (v) => [BTN_L, BOX_L, colArr(COL4), 'function play() {', '  box.style.backgroundColor = ' + v + ';', '}', 'btn.addEventListener("click", play);'],
      smp: (v, hid) => [colArr(hid ? COL6 : COL4), 'let v = ' + v + ';'],
      segs: [{ t: 'box.style.backgroundColor =' }, 'gap', { t: ';' }] };
  }
  const nm = ci === 0 ? HN(l, 3) : ['fort0', 'fort1', 'fort2', 'fort3'].map((k) => O(k, l));
  const hid = ci === 0 ? HN(l, 4).concat(['Dilshod']) : nm.concat(['Albatta', 'Hech qachon']);
  const an = ci === 0 ? 'heroes' : 'answers';
  const arr = (x) => 'let ' + an + ' = [' + x.map(q40).join(', ') + '];';
  return { pg: ci === 0 ? 'nameP' : 'fortP', key: ci === 0 ? 'names' : 'fortune', names: nm, hnames: hid, tint: false, gapLine: 4, d: 1,
    code: (v) => [BTN_L, OUT_L, arr(nm), 'function play() {', '  let pick = ' + v + ';', '  out.textContent = pick;', '}', 'btn.addEventListener("click", play);'],
    smp: (v, hid2) => [arr(hid2 ? hid : nm), 'let v = ' + v + ';'],
    segs: [{ t: 'let pick =' }, 'gap', { t: ';' }] };
}
function s7Check(ci, v, PM, l) {
  const cd = s7Cfg(l, ci);
  const M = Object.assign({}, C.s7.msgs, { other: C.s7.msgs.other8 });
  const flags = { a: false, b: false, c: false, d: false };
  if (!v) return { m: M.empty, empty: 1, flags };
  if (CYR.test(noQ(v))) return { m: M.cyrJs, flags };
  const code = cd.code(v);
  const tr = runSer(code, PM[cd.pg], PRESS(3), 7);
  const res = (m, ex) => Object.assign({ m: m, code: code, tr: tr, flags: flags }, ex || {});
  if (tr.syn) return res(M.syntax8);
  if (ci === 1 && /^\s*(["'`])[\s\S]*\1\s*$/.test(v)) return res(M.quoted40);
  const sm = sampleStr(cd.smp(v, false), RUN_N, 3);
  if (sm.syn) return res(M.syntax8);
  if (sm.err) {
    const e = sm.err;
    if (/\bmath is not defined/.test(e)) return res(M.mathCase);
    if (/length is not a function/.test(e)) return res(M.call);
    if (/is not a function/.test(e)) return res(/Math\s*\.\s*[A-Z]/.test(v) ? M.caseF39 : M.other8);
    return res(/not defined/.test(e) ? M.notDef7 : M.other8);
  }
  const st = strStat(sm.vals, cd.names);
  const ex = { vals: sm.vals.slice(0, SHOW_N), names: cd.names, tint: cd.tint };
  flags.a = !st.num && !st.unk; flags.b = !st.num && st.miss.length === 0; flags.c = !st.num && st.und === 0;
  let m = pickWhy(st, sm.vals, v, M, 1);
  if (!m) {
    const sh = sampleStr(cd.smp(v, true), RUN_N, 3);
    if (sh.err || sh.syn || !strStat(sh.vals, cd.hnames).ok) m = M.byHand40;
    else flags.d = true;
  }
  if (!m) return res(null, Object.assign(ex, { flags: { all: true } }));
  return res(m, ex);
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
  const pr0 = solved ? store.get('j23bProg') : null;
  const ty = useTagTyping({ max: 120 });
  const [card, setCard] = useState(pr0 ? pr0.card : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const [shown, setShown] = useState(pr0 ? pr0.code : null);
  const cd = s7Cfg(lang, card);
  const P = PM[cd.pg];
  const [tr, setTr] = useState(() => (pr0 ? runSer(pr0.code, PM[s7Cfg(lang, pr0.card).pg], PRESS(3), 7) : null));
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [runN, setRunN] = useState(0);
  const [sres, setSres] = useState(() => { if (!(solved && pr0)) return null; const c0 = s7Cfg(lang, pr0.card); const x = sampleStr(c0.smp(pr0.expr || c0.names[0], false), SHOW_N, 5); return x.vals ? { vals: x.vals, names: c0.names, tint: c0.tint } : null; });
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
    const res = s7Check(card, v, PM, lang);
    setFlags(res.flags || null);
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    setSres(res.vals ? { vals: res.vals, names: res.names, tint: res.tint } : null);
    if (res.empty) { emp.current += 1; T.setMsg(zwN(res.m, emp.current)); sayNow(res.m, 'think'); return; }
    if (res.m) { missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true);
    const codeS = res.code;
    store.set('j23bProg', { card: card, code: codeS, expr: v });
    put({ done: true });
    const h = helpOf(hm, third.current, misses);
    log(T.logRec('s7', 'own-pick', Object.assign({ correct: !third.current, card: cd.key, ownPick: { card: cd.key, code: codeS.join('\n') }, artifact: { type: 'js-random-pick', code: codeS.join('\n') } }, h, { solved: solvedOf(h) })));
    tmOk.current = setTimeout(() => sayNow(c.ok, 'cheer'), domMs2(res.tr, 300, 100));
  };
  const gap = gapOf('g', ty, T.setMsg, run, c.ph, c.ph, 120, led, true);
  const AA = tr ? A : null;
  let all;
  if (ok) all = codeLines(shown, AA);
  else {
    all = codeLines(cd.code('¤'), null).map((x, i) => {
      if (i !== cd.gapLine) return x;
      return codeLine('l' + i, segParts(cd.segs, gap), { d: cd.d, cls: 'is-hl j1-line' });
    });
  }
  const ready = ty.val.trim().length >= 1;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-own j13-own j27-s8 j29-s7 j32-s8 j33-s7 j25-s7' + (tr ? '' : ' is-norun') + (sres ? ' has-tbl' : '')} left={<>
          <div className="j7-evs" translate="no">
            {[0, 1, 2].map((i) => (
              <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickCard(i)} className={'j7-ev' + (card === i ? ' is-on' : '')}>{pick(c.cards[i])}</button>
            ))}
          </div>
          <Goal text={c.cardGoal[card]} />
          <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
          <KzCode key={'k' + card} lines={all} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={shown || []} tr={tr} A={A} /> : null}
          {sres && (!tr || !A.fresh) ? <NameStrip vals={sres.vals} names={sres.names} tint={sres.tint} /> : null}
          {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example[card])} /> : null}
        </>} right={<PageSide10 P={P} A={AA} />} />
        {!ok ? <KeyRow keys={S3_KEYS} ty={ty} canTap={canTap} onCheck={run} ready={ready} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E2 · ACHIEVEMENT: мини-игра ученика (или запасная Коди «Bashorat»); мост к следующему уроку ──────────────────────────────────────
const E2_ROLES = { pick: '#FA4F28', zero: '#7C3AED', len: '#0FA38E', chance: '#B45309' };
const KODI_EXPR = 'answers[Math.floor(Math.random() * answers.length)]';
function j23bProg(store, l) {
  const pr = store.get('j23bProg');
  if (pr && pr.code) return { prog: pr.code, card: pr.card, expr: pr.expr, mine: true };
  return { prog: s7Cfg(l, 2).code(KODI_EXPR), card: 2, expr: KODI_EXPR, mine: false };
}
function E2({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e2;
  const store = useStore();
  const PM = useLessonPages();
  const base = j23bProg(store, lang);
  const cd = s7Cfg(lang, base.card);
  const P = PM[cd.pg];
  const say = c.say;
  const seq = [['riddle', say.riddle], ['pick', say.pick], [base.mine ? 'own' : 'ownKodi', base.mine ? say.own : say.ownKodi], ['bridge', say.bridge]];
  const [speaker, , spoken] = useVoice(seq.map((x, i) => ({ text: x[1], pose: i === seq.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const hit = seq.find((x) => x[1] === speaker.text);
  const curK = hit ? hit[0] : null;
  const prog = base.prog;
  const tr = useMemo(() => runSer(prog, P, PRESS(3), 7), [prog.join('|'), P, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const sv = useMemo(() => { const x = sampleStr(cd.smp(base.expr, false), SHOW_N, 5); return x.vals || null; }, [base.expr, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const [again, setAgain] = useState(0);
  useEffect(() => { if (curK === 'own' || curK === 'ownKodi') setAgain((x) => x + 1); }, [curK]);
  const A = useDomAnim10(tr, again, 500, 200, prog);
  const roleOn = (k) => (curK === 'riddle' && k === 'zero') || (curK === 'pick' && k !== 'zero');
  const mineOn = curK === 'own' || curK === 'ownKodi';
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j13 j13-end j14b j14b-end j27 j27-end j32-end j33-end j25-end">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (mineOn ? ' is-on' : '')}>
              <KzCode lines={codeLines(prog, A)} cls="kz-code-sm j1-js j1-num" />
              {mineOn && sv ? <NameStrip vals={sv} names={cd.names} tint={cd.tint} /> : null}
            </div>
            <PageSide10 P={P} A={A} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E2_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (roleOn(k) || (curK === 'bridge' && false) ? ' is-on' : '')} style={{ '--jc': E2_ROLES[k] }}>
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
  { id: 'e2', code: 'ACHIEVEMENT', Comp: E2 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
function lessonArtifact(store) {
  const pr = store.get('j23bProg');
  return pr && pr.code ? { type: 'js-random-pick', code: pr.code.join('\n') } : null;
}
