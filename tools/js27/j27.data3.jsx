// ── Урок 42 · экраны S6 (найди и почини), S7 (свой интервал), E2, реестр ─────────────────────────────────────────────────────────────────────
const S6_BASE = ['let out = document.querySelector("#out");', 'let n = 3;', 'let id = setInterval(tick, 1000);', 'function tick() {', '  out.textContent = n;', '  n--;', '  if (n < 0) {', '    clearInterval(id);', '  }', '}'];
function s6Rounds() {
  const fx = (k, ln) => ({ k: k, line: ln });
  return [
    { bi: 7, bug: '    clearInterval(tick);', fixes: [fx('ok', '    clearInterval(id);'), fx('quoted', '    clearInterval("id");'), fx('num', '    clearInterval(n);')] },
    { bi: 2, bug: 'setInterval(tick, 1000);', fixes: [fx('ok', 'let id = setInterval(tick, 1000);'), fx('parens', 'let id = setInterval(tick(), 1000);'), fx('fast', 'let id = setInterval(tick, 1);')] },
    { bi: 5, bug: '  n++;', fixes: [fx('ok', '  n--;'), fx('same', '  n = n;'), fx('up', '  n += 1;')] }
  ];
}
const s6Code = (R, ln) => S6_BASE.map((x, i) => (i === R.bi ? ln : x));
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
  const P = PM.outP;
  const TR = c.rounds[r];
  const fixes = R.fixes;
  const BUG = R.bi;
  const code = s6Code(R, fix != null ? fixes[fix].line : R.bug);
  const tr = useMemo(() => runSer(code, P, [], 7), [code.join('|'), P]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim10(fix != null ? tr : null, r + ':' + runN, 160, 60, code);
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
    log({ screenId: 's6', type: 'fix-interval', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
    const ms = domMs2(runSer(s6Code(R, f.line), P, [], 7), 160, 60);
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
        <Scene cls={'j7-fix j13-fix j27-s7 j29-s6 j32-s7 j33-s6 j42-s6 j27-r' + r} left={<>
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

// ── S7 · TRANSFER «Свой интервал»: два поля (строка setInterval и тело tick после показа); три карточки; проверка по трассе виртуального времени ──────────
// Карточки: Raketa (10 → 0 каждую секунду, «Uchdik!»), Sekundomer (0 → 5 каждую секунду, «Tayyor!»), Tanga yomg'iri (каждые полсекунды +1 до 10, «To'ldi!»).
const OUTL = 'let out = document.querySelector("#out");';
const S7_CARDS = [
  { pg: 'rocketP', key: 'rocket', n0: 10, d: -1, ms: 1000, fin: 'flew', min: 9, lo: 0, hi: 10 },
  { pg: 'swP', key: 'watch', n0: 0, d: 1, ms: 1000, fin: 'done', min: 4, lo: 0, hi: 5 },
  { pg: 'coinP', key: 'coin', n0: 0, d: 1, ms: 500, fin: 'full', min: 9, lo: 0, hi: 10 }
];
function s7Cfg(l, ci) {
  const cd = S7_CARDS[ci];
  return Object.assign({}, cd, { seq: [OUTL, 'let n = ' + cd.n0 + ';', { g: 1 }, 'function tick() {', '  out.textContent = n;', { g: 2 }, '}'] });
}
const s7Build = (cd, v1, v2) => cd.seq.map((x) => (typeof x === 'string' ? x : x.g === 1 ? 'let id = ' + v1 + ';' : '  ' + v2));
const S7_KEYS = ['(', ')', ',', '<', '>', '=', '-', '+', '{', '}', '"', ';'];
// Что вышло на странице после каждого срабатывания (тексты #out) — числа и итоговая надпись.
function seqOut(T, ix) {
  const ts = T.timers || [];
  return ts.map((x, i) => txtAt(T, i + 1 < ts.length ? ts[i + 1].st : T.n, ix));
}
function s7Run(ci, v1, v2, PM, l) {
  const cd = s7Cfg(l, ci);
  const code = s7Build(cd, v1, v2);
  const P = PM[cd.pg];
  const tr = runSer(code, P, [], 7);
  const T = fullOf(tr);
  const cs = callsOf(T, 'tick');
  const er = errOf(T);
  const texts = !T.syn && !er ? seqOut(T, P.ix.out) : [];
  const nums = texts.filter((t) => /^-?\d+$/.test(t)).map(Number);
  const fin = !T.syn && !er ? txtOf(T, P.ix.out) : '';
  return { cd, code, tr, T, cs, er, nums, fin, finOk: fin === O(cd.fin, l), endless: isEndless(T) };
}
// Порядок причин (03 + 01): empty → CYR → запуск: caseST / notDef7 / syntax8 → parens41 → swap → seconds / noTime / wrongTime → never42 → wrongStep → stopEarly → stopLate → noFinal → other8.
function s7Check(ci, v1, v2, PM, l) {
  const M = C.s7.msgs;
  const flags = { a: false, b: false, c: false, d: false };
  if (!v1 || !v2) return { m: M.empty, empty: 1, flags };
  if (CYR.test(noQ(v1)) || CYR.test(noQ(v2))) return { m: M.cyrJs, flags };
  const R = s7Run(ci, v1, v2, PM, l);
  const { cd, code, tr, T, cs, er, nums } = R;
  const res = (m, ex) => Object.assign({ m: m, code: code, tr: tr, flags: flags }, ex || {});
  if (T.syn) return res(M.syntax8);
  if (er) {
    if (/is not defined/.test(er.text)) return res(/^setinterval/i.test(v1.trim()) && !/^setInterval/.test(v1.trim()) ? M.caseST : M.notDef7);
    return res(M.other8);
  }
  if (cs.sync > 0) return res(M.parens41);
  if ((T.dead || []).length && !cs.t.length) return res(/^setInterval\s*\(\s*\d/.test(v1.trim()) ? M.swap : M.other8);
  if (!cs.t.length) return res(M.other8);
  const gap = cs.t.length > 1 ? cs.t[1] - cs.t[0] : cs.t[0];
  flags.b = gap === cd.ms;
  const stepOk = nums.length >= 2 && nums[0] === cd.n0 && nums.every((x, i) => i === 0 || x - nums[i - 1] === cd.d);
  flags.a = stepOk;
  flags.d = !R.endless;
  flags.c = R.finOk;
  if (gap < 100) return res(/,/.test(v1) ? M.seconds : M.noTime);
  if (gap !== cd.ms) return res(M.wrongTime);
  if (R.endless) return res(/clearInterval\s*\(\s*tick\s*\)/.test(v2) ? M.fnName : M.never42);
  if (!stepOk && nums.length >= 2) return res(M.wrongStep);
  if (nums.length < cd.min) return res(M.stopEarly);
  if (nums.some((x) => x < cd.lo || x > cd.hi)) return res(M.stopLate);
  if (!R.finOk) return res(M.noFinal);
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
  const pr0 = solved ? store.get('j24bProg') : null;
  const ty1 = useTagTyping({ max: 200 });
  const ty2 = useTagTyping({ max: 200 });
  const tys = [null, ty1, ty2];
  const [act, setAct] = useState(1);
  const [card, setCard] = useState(pr0 ? pr0.card : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const [shown, setShown] = useState(pr0 ? pr0.code : null);
  const cd = s7Cfg(lang, card);
  const P = PM[cd.pg];
  const [tr, setTr] = useState(() => (pr0 ? runSer(pr0.code, PM[s7Cfg(lang, pr0.card).pg], [], 7) : null));
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [runN, setRunN] = useState(0);
  const third = useRef(false), emp = useRef(0);
  const A = useDomAnim10(tr, runN, 140, 60, shown);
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
    store.set('j24bProg', { card: card, code: codeS });
    put({ done: true });
    const h = helpOf(hm, third.current, misses);
    log(T.logRec('s7', 'own-interval', Object.assign({ correct: !third.current, card: cd.key, ownInterval: { card: cd.key, code: codeS.join('\n') }, artifact: { type: 'js-interval', code: codeS.join('\n') } }, h, { solved: solvedOf(h) })));
    tmOk.current = setTimeout(() => sayNow(c.ok, 'cheer'), domMs2(res.tr, 140, 60));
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
      const g = <span key={'gw' + x.g} className="j10-gw">{gapF(x.g)}</span>;
      if (x.g === 1) all.push(codeLine('l' + all.length, kp(jsParts('let id ='), 'a').concat([' ', g], kp(jsParts(';'), 'b')), { d: 0, cls: 'is-hl j1-line' }));
      else all.push(codeLine('l' + all.length, [g], { d: 1, cls: 'is-hl j1-line' }));
    });
  }
  const ready = ty1.val.trim().length >= 3 && ty2.val.trim().length >= 3;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-own j13-own j27-s8 j29-s7 j32-s8 j33-s7 j42-s7' + (tr ? '' : ' is-norun')} left={<>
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

// ── E2 · ACHIEVEMENT: интервал ученика (или запасная ракета Коди); мост к Уроку 43 ───────────────────────────────────────────────────────────
const E2_ROLES = { si: '#FA4F28', id: '#7C3AED', ci: '#0FA38E', cond: '#B45309' };
function j24bProg(store, l) {
  const pr = store.get('j24bProg');
  if (pr && pr.code) return { prog: pr.code, card: pr.card, mine: true };
  const cd = s7Cfg(l, 0);
  return { prog: s7Build(cd, 'setInterval(tick, 1000)', 'n--; if (n < 0) { clearInterval(id); out.textContent = ' + q41(O('flew', l)) + '; }'), card: 0, mine: false };
}
function E2({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e2;
  const store = useStore();
  const PM = useLessonPages();
  const base = j24bProg(store, lang);
  const cd = s7Cfg(lang, base.card);
  const P = PM[cd.pg];
  const say = c.say;
  const seq = [['riddle', say.riddle], ['si', say.si], [base.mine ? 'own' : 'ownKodi', base.mine ? say.own : say.ownKodi], ['bridge', say.bridge]];
  const [speaker, , spoken] = useVoice(seq.map((x, i) => ({ text: x[1], pose: i === seq.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const hit = seq.find((x) => x[1] === speaker.text);
  const curK = hit ? hit[0] : null;
  const prog = base.prog;
  const tr = useMemo(() => runSer(prog, P, [], 7), [prog.join('|'), P, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const [again, setAgain] = useState(0);
  useEffect(() => { if (curK === 'own' || curK === 'ownKodi') setAgain((x) => x + 1); }, [curK]);
  const A = useDomAnim10(tr, again, 160, 70, prog);
  const roleOn = (k) => (curK === 'riddle' && k === 'ci') || (curK === 'si' && k !== 'ci');
  const mineOn = curK === 'own' || curK === 'ownKodi';
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j13 j13-end j14b j14b-end j27 j27-end j32-end j33-end j42-end">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (mineOn ? ' is-on' : '')}>
              <KzCode lines={codeLines(prog, A)} cls="kz-code-sm j1-js j1-num" />
              {mineOn ? <TimerPane T={tr} k={A.k} /> : null}
            </div>
            <PageSide10 P={P} A={A} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E2_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (roleOn(k) ? ' is-on' : '')} style={{ '--jc': E2_ROLES[k] }}>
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
  const pr = store.get('j24bProg');
  return pr && pr.code ? { type: 'js-interval', code: pr.code.join('\n') } : null;
}
