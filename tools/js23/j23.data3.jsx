// ── Урок 38 · экраны S6 (найди и почини), S7 (своя карточка), E2, реестр ───────────────────────────────────────────────────────────────────
function s6Rounds(l) {
  const lvl = (x) => fillT('daraja', l, { x: x });
  const L = (ln) => ['let level = 3;', ln];
  const log = (inner) => 'console.log(' + inner + ');';
  const fx = (code, kx, ln) => ({ k: kx, code, line: ln });
  const ok = log(BT + lvl('${level}') + BT);
  return [
    { bug: 1, code: L(log('"' + lvl('${level}') + '"')),
      fixes: [fx(L(ok), 'ok', ok), fx(L(log("'" + lvl('${level}') + "'")), 'single', log("'" + lvl('${level}') + "'")), fx(L(log('"' + lvl('{level}') + '"')), 'brace', log('"' + lvl('{level}') + '"'))] },
    { bug: 1, code: L(log(BT + lvl('${level}'))),
      fixes: [fx(L(ok), 'ok', ok), fx(L('console.log(' + BT + lvl('${level}') + BT + ';'), 'paren', 'console.log(' + BT + lvl('${level}') + BT + ';'), fx(L(log('"' + lvl('${level}') + '"')), 'double', log('"' + lvl('${level}') + '"'))] },
    { bug: 1, code: L(log(BT + lvl('{level}') + BT)),
      fixes: [fx(L(ok), 'ok', ok), fx(L(log(BT + lvl('$level') + BT)), 'dollar', log(BT + lvl('$level') + BT)), fx(L(log(BT + lvl('$(level)') + BT)), 'round', log(BT + lvl('$(level)') + BT))] }
  ];
}
function S6({ p }) {
  const pick = usePick();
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
  const P = PM.blank;
  const TR = c.rounds[r];
  const fixes = R.fixes;
  const BUG = R.bug;
  const code = fix != null ? fixes[fix].code : R.code;
  const tr = useMemo(() => runSer(code, P, []), [code.join('|'), P]); // eslint-disable-line react-hooks/exhaustive-deps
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
    log({ screenId: 's6', type: 'fix-template', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
    const ms = domMs2(runSer(f.code, P, []), 300, 100);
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
        <Scene cls={'j7-fix j13-fix j27-s7 j29-s6 j32-s7 j33-s6 j23-s6 j27-r' + r} left={<>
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
        </>} right={<PageSide10 P={P} A={A0} />} />
      </Sheet>
    </StageB>
  );
}




// ── S7 · TRANSFER «Своя карточка»: поле — строка шаблона для card.textContent; видимые данные и два других набора ─────────────────────────────
const S7_N = [[['vali', 3, 50], ['sara', 5, 120], ['madina', 7, 15]], [['apple', 10, 3], ['bread', 4, 5], ['key', 25, 2]], [['sara', 12], ['vali', 9], ['madina', 14]]];
const S7_CARDS = [
  { key: 'profile', data: (l, h) => ['let player = { name: ' + nm(l, S7_N[0][h][0]) + ', level: ' + S7_N[0][h][1] + ', coins: ' + S7_N[0][h][2] + ' };'],
    want: (l, h) => fillT('profile', l, { n: O(S7_N[0][h][0], l), l: S7_N[0][h][1], c: S7_N[0][h][2] }),
    vals: (l, h) => [O(S7_N[0][h][0], l), String(S7_N[0][h][1]), String(S7_N[0][h][2])] },
  { key: 'receipt', data: (l, h) => ['let item = { name: ' + nm(l, S7_N[1][h][0]) + ', price: ' + S7_N[1][h][1] + ' };', 'let count = ' + S7_N[1][h][2] + ';'],
    want: (l, h) => fillT('receipt', l, { k: S7_N[1][h][2], t: O(S7_N[1][h][0], l), s: S7_N[1][h][1] * S7_N[1][h][2] }),
    vals: (l, h) => [O(S7_N[1][h][0], l), String(S7_N[1][h][1]), String(S7_N[1][h][2]), String(S7_N[1][h][1] * S7_N[1][h][2])] },
  { key: 'greet', data: (l, h) => ['let friend = { name: ' + nm(l, S7_N[2][h][0]) + ', age: ' + S7_N[2][h][1] + ' };'],
    want: (l, h) => fillT('greet', l, { n: O(S7_N[2][h][0], l), a: S7_N[2][h][1] }),
    vals: (l, h) => [O(S7_N[2][h][0], l), String(S7_N[2][h][1])] }
];
const reEsc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const stripSl = (x) => x.replace(/\$\{[^}]*\}/g, '');
function s7Code(ci, v, l, h) {
  return S7_CARDS[ci].data(l, h).concat(['let card = document.querySelector("#card");', 'card.textContent = ' + v + ';']);
}
const s7Got = (T, P) => txtOf(T, P.ix.out);
function s7Rows(ci, l, h, T, P, hid, pick) {
  const w = S7_CARDS[ci].want(l, h), g = s7Got(T, P);
  return [{ v: hid ? '·' : pick(UI.runRow), want: w, got: g || '—', ok: g === w, hidden: hid }];
}
function s7Check(ci, v, l, PM, pick) {
  const cd = S7_CARDS[ci];
  const M = C.s7.msgs;
  const P = PM.cardP;
  const flags = { a: false, b: false, c: false, d: false };
  const code0 = s7Code(ci, v, l, 0);
  const res = (m, tr, ex) => Object.assign({ m, code: tr ? code0 : null, tr: tr || null, flags }, ex || {});
  if (!v) return { m: M.empty, empty: 1, flags };
  if (CYR.test(noQ(v))) return res(M.cyrJs);
  const ticks = (v.match(/`/g) || []).length;
  const hasSl = /\$\{/.test(v);
  if (ticks === 0 && hasSl) return res(M.plainQuotes7);
  if (ticks > 0) flags.a = true;
  if (ticks > 0 && /(^|[^$])\{\s*\w/.test(v)) return res(M.noDollar);
  if (ticks > 0 && /\$[a-z_]/i.test(v)) return res(M.dollarNoBrace);
  if (!hasSl && !/\+/.test(v)) return res(M.noInsert);
  const T = runSer(code0, P, []);
  if (T.syn) return res(ticks % 2 === 1 ? M.unclosed38 : M.syntax8, T);
  const er = errOf(T);
  if (er) return res(/ReferenceError/.test(er.text) ? M.notDef7 : M.other8, T);
  const want = cd.want(l, 0), got = s7Got(T, P);
  const rowsV = s7Rows(ci, l, 0, T, P, false, pick);
  const ex = { rows: rowsV };
  if (got !== want) {
    if (/(^|[^$])\{\s*\w/.test(v)) return res(M.noDollar, T, ex);
    if (/\$[a-z_]/i.test(v)) return res(M.dollarNoBrace, T, ex);
    if (/object Object/.test(got)) return res(M.wholeObj38, T, ex);
    if (stripWs(got) === stripWs(want)) return res(M.space38, T, ex);
    return res(M.textDiff7, T, ex);
  }
  flags.b = true; flags.c = true;
  const hid = [1, 2].map((h) => ({ h, T2: runSer(s7Code(ci, v, l, h), P, []) }));
  const rowsAll = rowsV.concat(...hid.map((x) => s7Rows(ci, l, x.h, x.T2, P, true, pick)));
  const bad = hid.find((x) => x.T2.syn || errOf(x.T2) || s7Got(x.T2, P) !== cd.want(l, x.h));
  if (bad) {
    const lit = stripSl(v);
    const byHand = cd.vals(l, 0).some((x) => new RegExp('(^|[^\\w])' + reEsc(x) + '([^\\w]|$)').test(lit));
    return res(byHand ? M.byHand38 : M.hidden38, T, { rows: rowsAll, hiddenFail: true });
  }
  flags.d = true;
  return res(null, T, { flags: { all: true }, rows: rowsAll, plus: !hasSl });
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
  const pr0 = solved ? store.get('j22Prog') : null;
  const ty = useTagTyping({ max: 200 });
  const [card, setCard] = useState(pr0 ? pr0.card : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const [shown, setShown] = useState(pr0 ? pr0.code : null);
  const cd = S7_CARDS[card];
  const P = PM.cardP;
  const [tr, setTr] = useState(() => (pr0 ? runSer(pr0.code, PM.cardP, []) : null));
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [runN, setRunN] = useState(0);
  const [tbl, setTbl] = useState(null);
  const third = useRef(false), hiddenFail = useRef(false), emp = useRef(0);
  const A = useDomAnim10(tr, runN, 300, 100, shown);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led = useIdleLed(canTap && !ok && !ty.val, 0);
  const pickCard = (i) => {
    if (ok || !canTap || i === card) return;
    sfx('tap', true);
    setCard(i); setShown(null); setTr(null); setTbl(null); T.setMsg(null); setFlags(null);
  };
  const tmOk = useRef(null);
  useEffect(() => () => clearTimeout(tmOk.current), []);
  const run = () => {
    if (!canTap || ok) return;
    const res = s7Check(card, stripSemi(ty.val), lang, PM, pick);
    setFlags(res.flags || null);
    if (res.hiddenFail) hiddenFail.current = true;
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    setTbl(res.rows || null);
    if (res.empty) { emp.current += 1; T.setMsg(zwN(res.m, emp.current)); sayNow(res.m, 'think'); return; }
    if (res.m) { missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true);
    const codeS = res.code;
    store.set('j22Prog', { card, code: codeS });
    put({ done: true });
    const h = helpOf(hm, third.current, misses);
    log(T.logRec('s7', 'own-template', Object.assign({ correct: !third.current, card: cd.key, ownTemplate: { card: cd.key, code: codeS.join('\n') }, hiddenFail: hiddenFail.current, artifact: { type: 'js-template', code: codeS.join('\n') } }, h, { solved: solvedOf(h) })));
    tmOk.current = setTimeout(() => sayNow(res.plus ? joinL(c.ok, UI.plusToo) : c.ok, 'cheer'), domMs2(res.tr, 300, 100));
  };
  const gap = gapOf('g', ty, T.setMsg, run, c.ph, c.ph, 200, led, true);
  const AA = tr ? A : null;
  let all;
  if (ok) all = codeLines(shown, AA);
  else {
    all = codeLines(s7Code(card, '¤', lang, 0), null).map((x, i, arr) => {
      if (i !== arr.length - 1) return x;
      return codeLine('l' + i, kp(jsParts('card.textContent ='), 'a').concat([' ', <span key="gw" className="j10-gw">{gap}</span>], kp(jsParts(';'), 'b')), { d: 0, cls: 'is-hl j1-line' });
    });
  }
  const okRows = ok && tr ? s7Rows(card, lang, 0, tr, P, false, pick) : null;
  const rows = tbl || okRows;
  const tblNode = rows && rows.some((x) => !x.hidden) ? <PickTable rows={rows.filter((x) => !x.hidden)} /> : null;
  const tblHid = rows && rows.some((x) => x.hidden) ? <PickTable rows={rows.filter((x) => x.hidden)} title={UI.hiddenRows} /> : null;
  const ready = ty.val.trim().length >= 3;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-own j13-own j27-s8 j29-s7 j32-s8 j33-s7 j23-s7' + (tr ? '' : ' is-norun') + (tbl ? ' has-tbl' : '')} left={<>
          <div className="j7-evs" translate="no">
            {S7_CARDS.map((x, i) => (
              <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickCard(i)} className={'j7-ev' + (card === i ? ' is-on' : '')}>{pick(c.cards[i])}</button>
            ))}
          </div>
          <Goal text={pick(c.cardGoal[card]) + ' «' + cd.want(lang, 0) + '»'} />
          <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
          <KzCode key={'k' + card} lines={all} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={shown || []} tr={tr} A={A} /> : null}
          {tblNode}
          {tblHid}
          {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example[card])} /> : null}
        </>} right={<PageSide10 P={P} A={AA} />} />
        {!ok ? <KeyRow keys={S3_KEYS} ty={ty} canTap={canTap} onCheck={run} ready={ready} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E2 · ACHIEVEMENT: карточка ученика (или запасная Коди «Профиль»); мост к следующему уроку ──────────────────────────────────────────
const E2_ROLES = { tick: '#7C3AED', slot: '#FA4F28', expr: '#0FA38E', plain: '#B45309' };
const kodiProg = (l) => s7Code(0, BT + fillT('profile', l, { n: '${player.name}', l: '${player.level}', c: '${player.coins}' }) + BT, l, 0);
function j22Prog(store, l) {
  const pr = store.get('j22Prog');
  if (pr && pr.code) return { prog: pr.code, mine: true };
  return { prog: kodiProg(l), mine: false };
}
function E2({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e2;
  const store = useStore();
  const PM = useLessonPages();
  const base = j22Prog(store, lang);
  const P = PM.cardP;
  const say = c.say;
  const seq = [['riddle', say.riddle], ['slot', say.slot], ['plus', say.plus], [base.mine ? 'own' : 'ownKodi', base.mine ? say.own : say.ownKodi], ['bridge', say.bridge]];
  const [speaker, , spoken] = useVoice(seq.map((x, i) => ({ text: x[1], pose: i === seq.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const hit = seq.find((x) => x[1] === speaker.text);
  const curK = hit ? hit[0] : null;
  const prog = base.prog;
  const tr = useMemo(() => runSer(prog, P, []), [prog.join('|'), P, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const [again, setAgain] = useState(0);
  useEffect(() => { if (curK === 'own' || curK === 'ownKodi') setAgain((x) => x + 1); }, [curK]);
  const A = useDomAnim10(tr, again, 500, 200, prog);
  const roleOn = (k) => curK === k || (curK === 'slot' && k === 'expr') || (curK === 'riddle' && k === 'plain') || (curK === 'plus' && k === 'tick');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j13 j13-end j14b j14b-end j27 j27-end j32-end j33-end j23-end">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' || curK === 'ownKodi' ? ' is-on' : '')}>
              <KzCode lines={codeLines(prog, A)} cls="kz-code-sm j1-js j1-num" />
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
  const pr = store.get('j22Prog');
  return pr && pr.code ? { type: 'js-template', code: pr.code.join('\n') } : null;
}
