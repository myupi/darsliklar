// =============================================================================
// УРОК 43 «Финальный проект» — экраны S10 («Nega ishlamayapti?»), S11 («Своя игра»), S12 (итог курса), реестр.
// =============================================================================
// ── S10 · три поломки на стыке тем: сломанная строка → верное исправление; прогон показывает последствия (тихие и красные) ────────────────────────────
const S10_SEED2 = 4;
function s10Rounds() {
  const fx = (k, ln) => ({ k: k, line: ln });
  return [
    { rg: 'hit', bug: 'inc', bugT: '    score + 1;', click: true, seed: 7, fixes: [fx('ok', '    score++;'), fx('minus', '    score - 1;'), fx('down', '    score--;')] },
    { rg: 'move', bug: 'sel', bugT: '  coinCell = cells[Math.floor(Math.random() * cells.length) + 1];', click: false, seed: S10_SEED2, fixes: [fx('ok', '  coinCell = cells[Math.floor(Math.random() * cells.length)];'), fx('minus', '  coinCell = cells[Math.floor(Math.random() * cells.length) - 1];'), fx('inside', '  coinCell = cells[Math.floor(Math.random() * cells.length + 1)];')] },
    { rg: 'tick', bug: 'stop', bugT: '    clearInterval(timeId);', click: false, seed: 7, cap: 14000, fixes: [fx('ok', '    clearInterval(coinId);'), fx('fn', '    clearInterval(moveCoin);'), fx('tick', '    clearInterval(tick);')] }
  ];
}
function S10({ p }) {
  const pick = usePick();
  const c = C.s10;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.game;
  const RD = useMemo(() => s10Rounds(), []);
  const [rec, put] = useRec('s10');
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
  const runOf = (line) => runGame(P, lang, 9, null, { sub: { [R.bug]: line }, click: R.click, seed: R.seed, cap: R.cap });
  const cur = fix != null ? fixes[fix].line : R.bugT;
  const rn = useMemo(() => runOf(cur), [cur, r, lang, P]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim10(fix != null ? rn.tr : null, r + ':' + runN, 26, 40, rn.code);
  const A0 = fix != null ? A : domView10(rn.tr, rn.tr.n, -1, rn.code);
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
    log({ screenId: 's10', type: 'fix-final', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses') });
    sayNow(joinL(joinL(TR.right, TR.why), c.ok), 'cheer');
  };
  const bugIdx = rn.ln.findIndex((x) => x.id === R.bug);
  const tapLine = (i) => {
    if (!canTap || solved || okR || waitNext) return;
    if (i === bugIdx) {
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
    const ms = domMs2(runGame(P, lang, 9, null, { sub: { [R.bug]: f.line }, click: R.click, seed: R.seed, cap: R.cap }).tr, 26, 40);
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
  const A1 = fix != null ? A : A0;
  const rows = gameRows(rn.code, rn.ln, fix != null ? A : null, {
    vis: (x) => x.rg === R.rg,
    extra: (i) => ({ cls: (fix == null && i === bugIdx && found ? ' is-hl j6-picked' : '') + (fix == null && bad === i ? ' is-bad' : '') + (fix == null && lad.lv >= 3 && !found && !okR && i === bugIdx ? ' is-hl' : ''),
      onTap: canTap && !solved && !okR ? () => (fix != null ? backToCode() : tapLine(i)) : null, disabled: !canTap || okR })
  });
  const ask = found && !okR ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.ok : ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'g28-sc g28-fix j6-fix-r' + r} left={<>
          <span className="j1-dots">{RD.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r + ':' + (fix != null ? fixes[fix].k : 'x')} lines={rows} cls="kz-code-sm j1-js g28-code" />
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
          {R.rg === 'tick' && fix != null ? <TimerPane T={rn.tr} k={A.k} /> : null}
        </>} right={<PageSide10 P={P} A={A1} />} />
      </Sheet>
    </StageB>
  );
}

// ── S11 · «Своя игра»: время, скорость монеты и итоговая надпись; чек-лист; после проверки ученик играет в свою игру ───────────────────────────────────────
const S11_KEYS = ['(', ')', '`', '$', '{', '}', '"', '+', ',', '.'];
const evalEnd = (v, n) => {
  const tr = jsTrace(['let score = ' + n + ';', 'console.log(' + v + ');'], 'script.js', { seed: 1 });
  const lg = (tr.items || []).filter((x) => x.type === 'log');
  return lg.length ? lg[lg.length - 1].text : '';
};
function s11Check(v1, v2, v3, P, l) {
  const M = C.s11.msgs;
  const flags = { a: false, b: false, c: false, d: false };
  if (!v1 || !v2 || !v3) return { m: C.s11.empty, empty: true, flags: flags };
  if (CYR.test(noQ(v1)) || CYR.test(noQ(v2)) || CYR.test(noQ(v3))) return { m: C.cyrJs, flags: flags };
  const run = runGame(P, l, 9, { time: v1, speed: v2, end: v3 }, { click: true });
  const T = run.T;
  const res = (m) => ({ m: m, run: run, flags: flags, v: [v1, v2, v3] });
  const num1 = /^\d+$/.test(v1), num2 = /^\d+$/.test(v2);
  if (T.syn) return res(M.syntax8);
  const er = errOf(T);
  if ((!num1 || !num2) && (er || !run.tr.n)) return res(M.notNum);
  const t = Number(v1), s = Number(v2);
  flags.a = num1 && t >= 5 && t <= 30;
  flags.b = num2 && s >= 400 && s <= 1500;
  flags.c = /\bscore\b/.test(v3);
  flags.d = !er && !isEndless(run.tr) && !!txtOf(T, P.byId('info'));
  if (num2 && s < 100) return res(M.seconds);
  if (num1 && t < 5) return res(M.tooShort);
  if (num1 && t > 30) return res(M.tooLongT);
  if (num2 && s < 400) return res(M.tooFast);
  if (num2 && s > 1500) return res(M.tooSlow);
  if (/^["'][\s\S]*\$\{/.test(v3)) return res(M.plainQuotes);
  if (/`[\s\S]*[^$]\{\s*score\s*\}/.test(v3) && !/\$\{/.test(v3)) return res(M.noDollar);
  if (!flags.c) return res(M.noScore);
  if (er || !flags.d) return res(M.other8);
  return { m: null, run: run, flags: { all: true }, v: [v1, v2, v3] };
}
function S11({ p }) {
  const pick = usePick();
  const c = C.s11;
  const lang = useLang();
  const log = useLog();
  const store = useStore();
  const PM = useLessonPages();
  const P = PM.game;
  const [rec, put] = useRec('s11');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j25Prog') : null;
  const ty1 = useTagTyping({ max: 120 });
  const ty2 = useTagTyping({ max: 120 });
  const ty3 = useTagTyping({ max: 160 });
  const tys = [null, ty1, ty2, ty3];
  const [act, setAct] = useState(1);
  const T = useRunTask(c.hints.concat([c.hint3]));
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [run, setRun] = useState(null);
  const [runN, setRunN] = useState(0);
  const [mine, setMine] = useState(pr0 || null);
  const third = useRef(false), emp = useRef(0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const led3 = useIdleLed(canTap && !ok && !!ty1.val && !!ty2.val && !ty3.val, 0);
  const leds = [null, led1, led2, led3];
  const A = useDomAnim10(run ? run.tr : null, runN, 18, 40, run ? run.code : null);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const doRun = () => {
    if (!canTap || ok) return;
    const out = s11Check(stripSemi(ty1.val), stripSemi(ty2.val), stripSemi(ty3.val), P, lang);
    setFlags(out.flags || null);
    if (out.run) { setRun(out.run); setRunN((x) => x + 1); }
    if (out.empty) { emp.current += 1; T.setMsg(zwN(out.m, emp.current)); sayNow(out.m, 'think'); return; }
    if (out.m) { missN(T, out.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true);
    const prog = { time: out.v[0], speed: out.v[1], end: out.v[2] };
    store.set('j25Prog', prog); setMine(prog);
    put({ done: true });
    const h = helpOf(hm, third.current, misses);
    log(T.logRec('s11', 'own-final', Object.assign({ correct: !third.current, ownFinal: prog, artifact: { type: 'js-game', code: buildCode(lang, 9, prog).code.join('\n') } }, h, { solved: solvedOf(h) })));
    tm.current = setTimeout(() => sayNow(joinL(c.ok, c.play), 'cheer'), domMs2(out.run.tr, 18, 40));
  };
  const enter = (j) => {
    const nx = [1, 2, 3].map((x) => ((j - 1 + x) % 3) + 1).find((x) => !tys[x].val.trim());
    if (!nx) { doRun(); return; }
    setAct(nx); const el = tys[nx].inputRef.current; if (el) el.focus();
  };
  const gapF = (j) => (
    <span key={'g' + j} className={'kz-gap c1-slot j1-wide' + (leds[j] ? ' kz-gap-led' : '')}>
      <InlineInput value={tys[j].val} onChange={(x) => { tys[j].setVal(x); T.setMsg(null); }} inputRef={tys[j].inputRef} onEnter={() => enter(j)}
        placeholder={pick(c.ph[j - 1])} label={pick(c.ph[j - 1])} max={j === 3 ? 160 : 120} onFocus={() => setAct(j)} />
    </span>
  );
  const vals = ok && mine ? { time: mine.time, speed: mine.speed, end: mine.end } : null;
  const bc = buildCode(lang, 9, vals);
  const code = run ? run.code : bc.code;
  const rows = gameRows(code, bc.ln, run ? A : null, { vis: (x) => x.gap === 'time' || x.gap === 'speed' || x.gap === 'end', gaps: ok ? null : { time: gapF(1), speed: gapF(2), end: gapF(3) } });
  const ready = ty1.val.trim() && ty2.val.trim() && ty3.val.trim();
  const endOf = mine ? (n) => evalEnd(mine.end, n) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <Scene cls={'g28-sc g28-own' + (run ? '' : ' is-norun')} left={<>
          <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
          <KzCode lines={rows} cls="kz-code-sm j1-js g28-code" />
          {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example)} /> : null}
        </>} right={ok && mine ? <GameBoard time0={Number(mine.time)} speed={Number(mine.speed)} endOf={endOf} idle cls="g28-own-board" /> : <PageSide10 P={P} A={run ? A : null} />} />
        {!ok ? <KeyRow keys={S11_KEYS} ty={tys[act]} canTap={canTap} onCheck={doRun} ready={!!ready} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S12 · итог курса: загадка разгадана — каждая строка игры из пройденных тем; своя игра ученика; финальная фраза ──────────────────────────────────────
const TP_COL = ['#FA4F28', '#7C3AED', '#0FA38E', '#B45309', '#2563EB', '#BE123C', '#0E7490', '#4D7C0F', '#C2410C', '#6D28D9', '#047857'];
function S12({ p }) {
  const pick = usePick();
  const c = C.s12;
  const lang = useLang();
  const store = useStore();
  const [rec, put] = useRec('s12');
  const mine = store.get('j25Prog');
  const own = mine || { time: '10', speed: '1000', end: tplOf('over', lang, 'score') };
  const bc = useMemo(() => buildCode(lang, 9, own), [lang, own.time, own.speed, own.end]); // eslint-disable-line react-hooks/exhaustive-deps
  const seq = [['riddle', c.say.riddle], ['topics', c.say.topics], ['own', c.say.own], ['end', c.say.end]];
  const [speaker, , spoken] = useVoice(seq.map((x, i) => ({ text: x[1], pose: i === 3 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const hit = seq.find((x) => x[1] === speaker.text);
  const curK = hit ? hit[0] : null;
  const names = pick(UI.topics);
  const [lit, setLit] = useState(-1);
  useEffect(() => {
    if (curK !== 'topics') { setLit(curK === 'own' || curK === 'end' ? 99 : -1); return; }
    let i = 0; setLit(0);
    const t = setInterval(() => { i += 1; setLit(i); if (i > names.length) clearInterval(t); }, reduceMotion() ? 120 : 780);
    return () => clearInterval(t);
  }, [curK]); // eslint-disable-line react-hooks/exhaustive-deps
  const tintAll = curK === 'riddle' || curK === 'topics' || curK === 'own' || curK === 'end';
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end g28-end">
          <div className="j1-endpair g28-endpair">
            <div className="g28-endcode">
              <div className="g28-lines" translate="no">
                {bc.code.map((t, i) => {
                  const x = bc.ln[i];
                  const on = tintAll && x.tp && x.tp.length && (curK !== 'topics' || x.tp.some((q) => q <= lit));
                  return <div key={i} className={'g28-ln' + (on ? ' is-tp' : '')} style={on ? { '--jc': TP_COL[x.tp[0] % TP_COL.length] } : undefined}><code>{jsParts(String(t).trim())}</code></div>;
                })}
              </div>
            </div>
            <GameBoard time0={Number(own.time)} speed={Number(own.speed)} endOf={(n) => evalEnd(own.end, n)} idle cls="g28-own-board" />
          </div>
          <div className="kz-roles j1-endroles">
            {names.map((nm, i) => (
              <span key={i} className={'kz-role' + (curK === 'riddle' || curK === 'own' || curK === 'end' || (curK === 'topics' && lit >= i) ? ' is-on' : '')} style={{ '--jc': TP_COL[i % TP_COL.length] }}>
                <i aria-hidden="true" />{nm}
              </span>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

const SCREENS = jssScreens([
  { id: 'h1', code: 'HOOK', Comp: Hook1 },
  { id: 's2', code: 'LEVEL-1', Comp: ({ p }) => <Station p={p} k={2} /> },
  { id: 's3', code: 'LEVEL-1', Comp: ({ p }) => <Station p={p} k={3} /> },
  { id: 's4', code: 'LEVEL-1', Comp: ({ p }) => <Station p={p} k={4} /> },
  { id: 's5', code: 'LEVEL-1', Comp: ({ p }) => <Station p={p} k={5} /> },
  { id: 's6', code: 'LEVEL-2', Comp: ({ p }) => <Station p={p} k={6} /> },
  { id: 's7', code: 'LEVEL-2', Comp: ({ p }) => <Station p={p} k={7} /> },
  { id: 's8', code: 'LEVEL-2', Comp: ({ p }) => <Station p={p} k={8} /> },
  { id: 's9', code: 'SHOW', Comp: S9 },
  { id: 's10', code: 'CHECK', Comp: S10 },
  { id: 's11', code: 'TRANSFER', Comp: S11 },
  { id: 's12', code: 'ACHIEVEMENT', Comp: S12 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
function lessonArtifact(store) {
  const pr = store.get('j25Prog');
  return pr ? { type: 'js-game', code: buildCode(LANGS[0], 9, pr).code.join('\n') } : null;
}
