// ── Урок 38 · S3 (впиши: коробка, свойство, вся строка), S4 (где пригодится шаблон), S5 («Чек лавки» — сборка из кусочков) ──────────────────
const S3_KEYS = [BT, '${', '}', '.', '"', '+'];
const COINS_H = [50, 80, 120];
const HERO_H = [['kodi', 90], ['madina', 70], ['sardor', 85]];
const CARD_H = [['vali', 50], ['sara', 120], ['madina', 75]];
const heroAt = (l, h) => 'let hero = { name: ' + nm(l, HERO_H[h][0]) + ', power: ' + HERO_H[h][1] + ' };';
const cardVars = (l, h) => ['let name = ' + nm(l, CARD_H[h][0]) + ';', 'let coins = ' + CARD_H[h][1] + ';'];
const helloRef = (l) => BT + fillT('hello', l, HELLO_V) + BT;
// Куски строки с полем: { c: 'code' | 'str', t } и 'gap'
const segParts = (segs, gap) => {
  const out = [];
  segs.forEach((x, i) => {
    if (x === 'gap') out.push(<span key={'g' + i} className="j10-gw">{gap}</span>);
    else if (x.c === 'str') out.push(<span key={'s' + i} className="j1-str">{x.t}</span>);
    else kp(jsParts(x.t), 'c' + i).forEach((y) => out.push(y));
  });
  return out;
};
const S3R = [
  { gi: 1, ref: 'coins',
    lines: (v, l, h) => ['let coins = ' + COINS_H[h] + ';', 'console.log(' + BT + fillT('coinsLine', l, { x: '${' + v + '}' }) + BT + ');'],
    segs: (l) => { const [a, b] = O('coinsLine', l).split('{x}'); return [{ c: 'code', t: 'console.log(' }, { c: 'str', t: BT + a + '${' }, 'gap', { c: 'str', t: '}' + b + BT }, { c: 'code', t: ');' }]; },
    desc: (l, h) => 'coins = ' + COINS_H[h] },
  { gi: 1, ref: 'hero.name',
    lines: (v, l, h) => [heroAt(l, h), 'console.log(' + BT + '${' + v + '} — ${hero.power}' + BT + ');'],
    segs: () => [{ c: 'code', t: 'console.log(' }, { c: 'str', t: BT + '${' }, 'gap', { c: 'str', t: '} — ${hero.power}' + BT }, { c: 'code', t: ');' }],
    desc: (l, h) => 'hero = ' + O(HERO_H[h][0], l) + ', ' + HERO_H[h][1] },
  { gi: 2, ref: null,
    lines: (v, l, h) => cardVars(l, h).concat(['console.log(' + (v === '¤' ? v : v) + ');']),
    segs: () => [{ c: 'code', t: 'console.log(' }, 'gap', { c: 'code', t: ');' }],
    desc: (l, h) => O(CARD_H[h][0], l) + ', ' + CARD_H[h][1] }
];
const S3_REF = (r, l) => (r === 2 ? helloRef(l) : S3R[r].ref);
const outOf38 = (x) => (x.tr.syn ? 'SYN' : errOf(x.tr) ? 'ERR' : logsOf22(x.tr).join('\n'));
const stripWs = (x) => x.replace(/\s+/g, '');
function s3Check(r, v, l, PM, pick) {
  const R = C.s3.rounds[r], M = R.msgs || {};
  if (!v) return { m: R.empty, empty: true };
  const S = S3R[r], P = PM.blank;
  const ref = S3_REF(r, l);
  const mk = (val, h) => { const code = S.lines(val, l, h); return { code, tr: runSer(code, P, []) }; };
  const runs = [0, 1, 2].map((h) => mk(v, h));
  const refs = [0, 1, 2].map((h) => mk(ref, h));
  const ok = runs.map((x, i) => outOf38(x) !== 'SYN' && outOf38(x) !== 'ERR' && outOf38(x) === outOf38(refs[i]));
  const shown = (x) => (x.tr.syn ? '—' : errOf(x.tr) ? pick(UI.err) : logsOf22(x.tr).join(' · ') || '—');
  const rows = runs.map((x, i) => ({ v: S.desc(l, i), want: shown(refs[i]), got: shown(x), ok: ok[i], hidden: i >= 1 }));
  const res = (m, ex) => Object.assign({ m, code: runs[0].code, tr: runs[0].tr, rows }, ex || {});
  const bare = (m) => ({ m });
  if (ok.every(Boolean)) return res(null, { plus: r === 2 && /\+/.test(v) && !/\$\{/.test(v) });
  const t0 = errOf(runs[0].tr) ? errOf(runs[0].tr).text : '';
  const nq = noQ(v);
  if (CYR.test(nq)) return bare(C.cyrJs);
  const ticks = (v.match(/`/g) || []).length;
  if (r === 0) {
    if (/\$|[{}`]/.test(v)) return bare(M.whole38);
    if (/^["']/.test(v)) return bare(M.quoted38);
    if (/ReferenceError/.test(t0)) return res(M.notDef);
    if (runs[0].tr.syn) return res(C.syntaxC);
    if (!ok[0]) return res(M.table);
    return res(M.byHand38, { showHid: true });
  }
  if (r === 1) {
    if (/\$|[{}]/.test(v)) return bare(M.whole38);
    if (/^["'`]/.test(v)) return bare(M.quoted38);
    if (/^hero$/.test(v)) return res(M.wholeObj38);
    if (/^name$/.test(v)) return res(M.noObj38);
    if (runs[0].tr.syn) return res(C.syntaxC);
    const hm = /^hero\s*\.\s*(\w+)$/.exec(v);
    if (hm && hm[1] !== 'name' && /^n/i.test(hm[1])) return res(M.typoKey);
    if (/ReferenceError/.test(t0)) return res(M.notDef);
    if (!ok[0]) return res(M.other);
    return res(C.hiddenC, { showHid: true });
  }
  if (ticks % 2 === 1) return res(M.unclosed38);
  if (/^["']/.test(v) && /\$\{/.test(v)) return res(M.plainQuotes);
  if (/(^|[^$])\{\s*\w/.test(v) && ticks > 0) return res(M.noDollar);
  if (/\$[a-z_]/i.test(v)) return res(M.dollarNoBrace);
  if (runs[0].tr.syn) return res(C.syntaxC);
  if (/ReferenceError/.test(t0)) return res(M.notDef);
  const g0 = outOf38(runs[0]), w0 = outOf38(refs[0]);
  if (!ok[0] && stripWs(g0) === stripWs(w0)) return res(M.space38);
  if (!ok[0]) return res(M.textDiff);
  return res(M.byHand38, { showHid: true });
}
function S3({ p }) {
  const pick = usePick();
  const c = C.s3;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [okR, setOkR] = useState(solved);
  const ty = useTagTyping({ max: 120 });
  const TR = c.rounds[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const S = S3R[r];
  const P = PM.blank;
  const refCode = (rr) => S3R[rr].lines(S3_REF(rr, lang), lang, 0);
  const [shown, setShown] = useState(solved ? refCode(2) : null);
  const [tr, setTr] = useState(() => (solved ? runSer(refCode(2), P, []) : null));
  const [res, setRes] = useState(null);
  const [runN, setRunN] = useState(0);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0 });
  const third = useRef(false), emp = useRef(0);
  const [waitNext, setWaitNext] = useState(false);
  const A = useDomAnim10(tr, r + ':' + runN, 260, 90, shown);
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
      setR((x) => x + 1); setOkR(false); setShown(null); setTr(null); setRes(null); ty.setVal(''); T.setMsg(null); T.lad.clear();
      rs.current = { tries: 0, misses: 0 };
      sayNow(c.rounds[r + 1].ask, 'explain');
    }, reduceMotion() ? 100 : 700);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = () => {
    if (!canTap || okR || waitNext) return;
    const v = stripSemi(ty.val);
    const out = s3Check(r, v, lang, PM, pick);
    if (out.empty) { T.setMsg(zwN(out.m, ++emp.current)); sayNow(out.m, 'think'); return; }
    rs.current.tries += 1;
    if (out.code && out.tr) { setShown(out.code); setTr(out.tr); setRunN((x) => x + 1); } else { setShown(null); setTr(null); }
    setRes(out);
    if (out.m) { rs.current.misses += 1; missN(T, out.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0 };
    const ms = domMs2(out.tr, 260, 90);
    const praise = out.plus ? joinL(TR.right, UI.plusToo) : TR.right;
    if (r < 2) { sfx('ok', true); tm.current = setTimeout(() => { sayNow(praise, 'smile'); setWaitNext(true); }, ms); return; }
    put({ done: true });
    const allMiss = stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0);
    const h = helpOf(hm, third.current, allMiss);
    log(T.logRec('s3', 'fill-template', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, solved: solvedOf(h) }, h)));
    sfx('win', true);
    tm.current = setTimeout(() => sayNow(joinL(praise, c.ok), 'cheer'), ms);
  };
  const code = shown || S.lines('¤', lang, 0);
  const gap = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 120, led, r === 2);
  const AA = tr ? A : null;
  const gi = S.gi;
  const lines = codeLines(code, AA).map((x, i) => {
    if (okR || i !== gi) return x;
    return codeLine('l' + gi, segParts(S.segs(lang), gap), { d: 0, cls: 'is-hl j1-line' + execCls(AA, gi + 1) });
  });
  const rowsAll = res && res.rows && !okR ? res.rows : null;
  const rowsVis = rowsAll ? rowsAll.filter((x) => !x.hidden) : [];
  const rowsHid = rowsAll && res.showHid ? rowsAll.filter((x) => x.hidden) : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === 2) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j13-gap j27-s5 j28-s5 j29-s4 j32-s5 j33-s4 j23-s3 j27-r' + r + (tr ? '' : ' is-norun') + (rowsAll ? ' has-tbl' : '')} left={<>
          <span className="j1-dots">{[0, 1, 2].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {rowsVis.length ? <PickTable rows={rowsVis} /> : null}
          {rowsHid.length ? <PickTable rows={rowsHid} title={UI.hiddenRows} /> : null}
          {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
        </>} right={<PageSide10 P={P} A={AA} />} />
        {!okR ? <KeyRow keys={S3_KEYS} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 1} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S4 · показ «Где пригодится шаблон»: на страницу, в map прошлого урока, расчёт внутри ──────────────────────────────────────────────
const S4_D = { noHtml: false, phases: [
  { pg: 'cardP', code: (l) => [HERO_L(l), 'let card = document.querySelector("#card");', 'card.textContent = ' + tplLit('powerLine', l, { n: '${hero.name}', p: '${hero.power}' }) + ';'], ms: 0.3, stops: [{ at: 'end', say: [0], poses: ['explain'] }] },
  { pg: 'blank', code: (l) => ['let heroes = [{ name: ' + nm(l, 'kodi') + ', power: 90 }, { name: ' + nm(l, 'madina') + ', power: 70 }];', 'function label(h) {', '  return ' + BT + '${h.name}: ${h.power}' + BT + ';', '}', 'let labels = heroes.map(label);', 'console.log(labels);'], ms: 0.4, stops: [{ at: 'end', say: [1], poses: ['smile'] }] },
  { pg: 'blank', code: () => ['console.log(' + BT + '${"10" + 5}' + BT + ');', 'console.log(' + BT + '${10 + 5}' + BT + ');'], ms: 0.5, stops: [{ at: 'end', say: [2], poses: ['point'] }] }
] };

// ── S5 · LEVEL-2 «Чек лавки»: кавычки и два места вставки; потом страница на видимом и другом товаре ─────────────────────────────────────
const S5_EXP = ['tick', 'cnt', 'tot'];
const S5_TOK = [{ id: 'tick', t: BT }, { id: 'dq', t: '"' }, { id: 'sq', t: "'" }, { id: 'cnt', t: 'count' }, { id: 'qcnt', t: '"count"' }, { id: 'icnt', t: 'item.count' }, { id: 'tot', t: 'item.price * count' }, { id: 'plus', t: 'item.price + count' }, { id: 'noitem', t: 'price * count' }];
const S5_MISS = [{ dq: 'plainQuotes', sq: 'plainQuotes' }, { qcnt: 'quoted38', icnt: 'noProp38' }, { plus: 'plus38', noitem: 'noObj38b' }];
const S5_V = { it: 'item', pr: 40, k: 2 };
const S5_H = { it: 'key', pr: 25, k: 3 };
const s5Parts = (l) => O('check', l).split(/(\{[kts]\})/).filter((x) => x !== '');
const s5Line = (l, tk) => 'check.textContent = ' + tk[0] + s5Parts(l).map((x) => (x === '{k}' ? '${' + tk[1] + '}' : x === '{t}' ? '${item.name}' : x === '{s}' ? '${' + tk[2] + '}' : x)).join('') + tk[0] + ';';
const s5Code = (l, D, tk) => ['let item = { name: ' + nm(l, D.it) + ', price: ' + D.pr + ' };', 'let count = ' + D.k + ';', 'let check = document.querySelector("#check");', s5Line(l, tk)];
const s5Want = (l, D) => fillT('check', l, { k: D.k, t: O(D.it, l), s: D.pr * D.k });
function s5Rows(T, P, l, D, hid, pick) {
  const got = txtOf(T, P.ix.out);
  const want = s5Want(l, D);
  return [{ v: hid ? '·' : pick(UI.runRow), want, got: got || '—', ok: got === want, hidden: !!hid }];
}

function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.checkP;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [placed, setPlaced] = useState(solved ? S5_EXP.slice() : []);
  const k = placed.length;
  const [order] = useState(() => shuffled(S5_TOK.length));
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
  const tokText = (id) => S5_TOK.find((x) => x.id === id).t;
  const tkOk = ['`', 'count', 'item.price * count'];
  const code = useMemo(() => s5Code(lang, S5_V, tkOk), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const codeH = useMemo(() => s5Code(lang, S5_H, tkOk), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const trV = useMemo(() => runSer(code, P, []), [P, code]);
  const trH = useMemo(() => runSer(codeH, P, []), [P, codeH]);
  const A = useDomAnim10(phase === 1 ? trV : null, phase, 300, 100, code);
  const A2 = domView10(trV, trV.n, -1, code);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const tap = (id) => {
    if (!canTap || k >= 3) return;
    if (S5_EXP[k] !== id) {
      const j = posMiss.current[k]; posMiss.current[k] = j + 1;
      shake(setBad, id);
      const m = j === 0 ? (c.msgs[S5_MISS[k][id]] || c.hints[0]) : j === 1 ? c.hints[1] : j === 2 ? c.hints[2] : c.hintLit;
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
        log(T.logRec('s5', 'build-template', Object.assign({ correct: !litUsed.current && !third.current, firstTry: misses === 0, hints: askedAt, depth: hmAt.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, solved: solvedOf(h) }, h)));
        sfx('win', true); sayNow(c.ok, 'cheer');
      }, domMs2(trV, 300, 100) + 500);
    }
  };
  const done = k >= 3;
  let lines;
  if (done) lines = codeLines(code, phase === 1 ? A : null);
  else {
    const slot = (key, on) => <span key={key} className={'j7-slot j9-tokslot' + (on ? ' is-now' : '')} aria-hidden="true" />;
    const tokEl = (j, key) => (j < k ? <span key={key} className="j13b-tok">{kp(jsParts(tokText(placed[j])), key)}</span> : slot(key, j === k));
    lines = codeLines(code, null, () => ({ cls: ' j2-dim' }));
    const sp = (t, key) => <span key={key} className="j1-str">{t}</span>;
    const ps = s5Parts(lang).map((x, i) => (x === '{k}' ? [sp('${', 'sa' + i), tokEl(1, 'tk' + i), sp('}', 'sb' + i)] : x === '{t}' ? [sp('${item.name}', 'st' + i)] : x === '{s}' ? [sp('${', 'sc' + i), tokEl(2, 'ts' + i), sp('}', 'sd' + i)] : [sp(x, 'sx' + i)]));
    lines[3] = codeLine('l3', kp(jsParts('check.textContent ='), 'a').concat([' ', tokEl(0, 'q0')], [].concat(...ps), [tokEl(0, 'q1')], kp(jsParts(';'), 'b')), { d: 0, cls: 'j1-line is-hl' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const rowsV = phase === 2 ? s5Rows(trV, P, lang, S5_V, false, pick) : null;
  const rowsH = phase === 2 ? s5Rows(trH, P, lang, S5_H, true, pick) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-build j13-s6 j27-s6 j29-s5 j32-s6 j33-s5 j23-s5' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')} left={<>
          {!done ? <Goal text={c.goal} /> : null}
          <KzCode key={done ? 'full' + phase : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {done && phase === 1 ? <Hisob code={code} tr={trV} A={A} /> : null}
          {phase === 2 ? null : <HtmlSrc P={P} />}
          {rowsV ? <PickTable rows={rowsV} /> : null}
          {rowsH ? <PickTable rows={rowsH} title={UI.hiddenRows} /> : null}
          {showEx ? <HelpCode code={pick(c.example)} /> : null}
          {!done ? (
            <div className="j7-cards" translate="no">
              {order.map((ix) => {
                const tk = S5_TOK[ix];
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
        </>} right={<PageSide10 P={P} A={phase === 1 ? A : phase === 2 ? A2 : null} />} />
      </Sheet>
    </StageB>
  );
}
