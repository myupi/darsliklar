// ── Урок 36 · S3 (впиши: команда, условие, количество), S4 (что делать с отобранными), S5 («Kuchlilar» — сборка из кусочков) ──────────────────────────
const S3T = [T_VIS, T_RICH3, T_NONE];
const coinsOf = (h) => S3T[h].map((x) => x[1]).join(', ');
const S3R = [
  { gi: 9, pre: 'let rich = team.', post: '(isRich);', ref: 'filter',
    lines: (v, l, h) => teamOf(l, S3T[h]).concat(RICH, ['let rich = team.' + v + '(isRich);', 'console.log(rich.length);']) },
  { gi: 7, pre: '  return ', post: ';', ref: 'p.coins >= 100',
    lines: (v, l, h) => teamOf(l, S3T[h]).concat(['function isRich(p) {', '  return ' + v + ';', '}', 'let rich = team.filter(isRich);', 'console.log(rich.length);']) },
  { gi: 10, pre: 'console.log(', post: ');', ref: 'rich.length',
    lines: (v, l, h) => teamOf(l, S3T[h]).concat(RICH, ['let rich = team.filter(isRich);', 'console.log(' + v + ');']) }
];
const S3_KEYS = [[], ['.', '>=', '>', '<=', '<', '==='], ['.', 'length']];
const ARR_CMD = /^(push|pop|shift|unshift|splice|sort|reverse)$/;
function s3Check(r, v, l, PM, pick) {
  const R = C.s3.rounds[r], M = R.msgs || {};
  if (!v) return { m: R.empty, empty: true };
  const S = S3R[r], P = PM.blank;
  const mk = (val, h) => { const code = S.lines(val, l, h); return { code, tr: runSer(code, P, []) }; };
  const runs = [0, 1, 2].map((h) => mk(v, h));
  const refs = [0, 1, 2].map((h) => mk(S.ref, h));
  const outOf = (x) => (x.tr.syn ? 'SYN' : errOf(x.tr) ? 'ERR' : logsOf21(x.tr).join('\n'));
  const ok = runs.map((x, i) => outOf(x) !== 'SYN' && outOf(x) !== 'ERR' && outOf(x) === outOf(refs[i]));
  const shown = (x) => (x.tr.syn ? '—' : errOf(x.tr) ? pick(UI.err) : logsOf21(x.tr).join(' · ') || '—');
  const rows = runs.map((x, i) => ({ v: coinsOf(i), want: shown(refs[i]), got: shown(x), ok: ok[i], hidden: i >= 1 }));
  const res = (m, ex) => Object.assign({ m, code: runs[0].code, tr: runs[0].tr, rows }, ex || {});
  const bare = (m) => ({ m });
  if (ok.every(Boolean)) return res(null);
  const t0 = errOf(runs[0].tr) ? errOf(runs[0].tr).text : '';
  const single = /(^|[^=!<>])=(?![=<>])/.test(v);
  const nq = noQ(v);
  if (CYR.test(nq)) return bare(C.cyrJs);
  if (r === 0) {
    if (/[().]/.test(v)) return bare(M.whole36);
    if (runs[0].tr.syn) return res(C.syntaxC);
    if (v.toLowerCase() === 'filter' && v !== 'filter') return res(M.caseF);
    if (v === 'forEach') return res(M.forEachUndef);
    if (ARR_CMD.test(v)) return res(M.arrCmd36);
    if (/is not a function/.test(t0)) return res(M.noMethod36);
    if (v === 'find') return res(M.findOne36);
    if (!ok[0]) return res(M.table36);
    return res(C.hiddenC, { showHid: true });
  }
  if (r === 1) {
    if (/\breturn\b|[{}]/.test(v)) return bare(M.whole35);
    if (single) return res(M.assign36);
    if (/=>|=<|[<>]\s+=/.test(v)) return bare(C.gtEqC);
    if (/(^|[^\w$.])coins\b/.test(nq)) return res(M.noItem36);
    if (/\bteam\s*[.[]/.test(nq)) return res(M.arrName36);
    if (/(^|[^\w$.])p\s*(>=|<=|===|==|!==|>|<)/.test(nq) || /(>=|<=|>|<)\s*p\s*$/.test(nq.trim())) return res(M.wholeObj36);
    if (runs[0].tr.syn) return res(C.syntaxC);
    if (ok[0] && !ok[1] && /\bp\.coins\s*>\s*\d/.test(nq) && !/>=/.test(nq)) return res(M.edge36, { showHid: true });
    if (!ok[0]) return res(M.table36);
    return res(M.hidden36, { showHid: true });
  }
  if (/(^|[^\w$.])length\b/.test(nq)) return res(M.noArr36);
  const pm = /\brich\s*\.\s*(\w+)/.exec(nq);
  if (pm && pm[1] !== 'length' && /^len/i.test(pm[1])) return res(M.typo3);
  if (/\brich\s*\.\s*length\s*\(/.test(nq)) return res(M.call);
  if (/\bteam\s*\.\s*length\b/.test(nq)) return res(M.origLen);
  if (nq.trim() === 'rich') return res(M.wholeArr);
  if (/\brich\s*\.\s*name\b/.test(nq)) return res(M.noName36);
  if (runs[0].tr.syn) return res(C.syntaxC);
  if (!ok[0]) return res(M.table36);
  return res(C.hiddenC, { showHid: true });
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
  const ty = useTagTyping({ max: 40 });
  const TR = c.rounds[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const S = S3R[r];
  const P = PM.blank;
    const [shown, setShown] = useState(solved ? S3R[2].lines('rich.length', lang, 0) : null);
  const [tr, setTr] = useState(() => (solved ? runSer(S3R[2].lines('rich.length', lang, 0), P, []) : null));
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
    if (r < 2) { sfx('ok', true); tm.current = setTimeout(() => { sayNow(TR.right, 'smile'); setWaitNext(true); }, ms); return; }
    put({ done: true });
    const allMiss = stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0);
    const h = helpOf(hm, third.current, allMiss);
    log(T.logRec('s3', 'fill-filter', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, solved: solvedOf(h) }, h)));
    sfx('win', true);
    tm.current = setTimeout(() => sayNow(joinL(TR.right, c.ok), 'cheer'), ms);
  };
  const code = shown || S.lines('¤', lang, 0);
  const gap = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 40, led, false);
  const AA = tr ? A : null;
  const gi = S.gi;
  const lines = codeLines(code, AA).map((x, i) => {
    if (okR || i !== gi) return x;
    return codeLine('l' + gi, kp(jsParts(S.pre.trim()), 'a').concat([<span key="gw" className="j10-gw">{gap}{kp(jsParts(S.post), 'b')}</span>]), { d: indOf(S.pre), cls: 'is-hl j1-line' + execCls(AA, gi + 1) });
  });
  const rowsAll = res && res.rows && !okR ? res.rows : null;
  const rowsVis = rowsAll ? rowsAll.filter((x) => !x.hidden) : [];
  const rowsHid = rowsAll && res.showHid ? rowsAll.filter((x) => x.hidden) : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === 2) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j13-gap j27-s5 j28-s5 j29-s4 j32-s5 j33-s4 j21-s3 j27-r' + r + (tr ? '' : ' is-norun')} left={<>
          <span className="j1-dots">{[0, 1, 2].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {tr ? <CheckTable rows={chkRows(tr, A.k, pick)} /> : null}
          {rowsVis.length ? <PickTable rows={rowsVis} /> : null}
          {rowsHid.length ? <PickTable rows={rowsHid} title={UI.hiddenRows} /> : null}
          {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
        </>} right={<PageSide10 P={P} A={AA} />} />
        {!okR ? <KeyRow keys={S3_KEYS[r]} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 1} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}


// ── S4 · показ «Что делать с отобранными»: на страницу через forEach, «убрать» без pop, пустой результат ─────────────────────────────────
const shopLine = (l) => arrLine('shop', ORD0.map((k) => itemS(l, k)));
const S4_D = { chk: false, noHtml: false, phases: [
  { pg: 'listP', code: (l) => [shopLine(l), 'let list = document.querySelector("#list");'].concat(CHEAP, ['function addItem(item) {', '  let li = document.createElement("li");', '  li.textContent = item.name;', '  list.append(li);', '}', 'let arzon = shop.filter(cheap);', 'arzon.forEach(addItem);']), ms: 0.4, stops: [{ at: 'end', say: [0], poses: ['explain'] }] },
  { pg: 'blank', code: (l) => [arrLine('team', ['madina', 'vali', 'sardor', 'ali'].map((k) => '{ name: ' + q(O(k, l)) + ' }')), 'function notVali(p) {', '  return p.name !== ' + q(O('vali', l)) + ';', '}', 'let qolgan = team.filter(notVali);', 'console.log(qolgan.length);', 'console.log(team.length);'], ms: 0.55, stops: [{ at: 'end', say: [1], poses: ['smile'] }] },
  { pg: 'listP', code: (l) => [shopLine(l), 'let hint = document.querySelector("#hint");'].concat(FREE, ['let tekin = shop.filter(free);', 'if (tekin.length === 0) {', '  hint.textContent = ' + q(O('noFree', l)) + ';', '}']), ms: 0.5, stops: [{ at: 'end', say: [2], poses: ['point'] }] }
] };

// ── S5 · LEVEL-2 «Kuchlilar»: три места × кусочек; потом страница с числом на видимых и других данных ───────────────────────────────────
const HER_V = [['Kodi', 70], ['Robo', 30], ['Zor', 90]];
const HER_H = [['Kodi', 60], ['Robo', 80], ['Zor', 90], ['Pixel', 20]];
const heroLine = (hs) => 'let heroes = [' + hs.map((h) => '{ name: ' + q(h[0]) + ', power: ' + h[1] + ' }').join(', ') + '];';
const S5_EXP = ['pw', 'filter', 'len'];
const s5Tok = () => [{ id: 'pw', t: 'h.power > 50' }, { id: 'filter', t: 'filter' }, { id: 'len', t: 'strong.length' }, { id: 'asg', t: 'h.power = 50' }, { id: 'nit', t: 'power > 50' }, { id: 'arr', t: 'heroes.power > 50' }, { id: 'find', t: 'find' }, { id: 'push', t: 'push' }, { id: 'orig', t: 'heroes.length' }, { id: 'nm', t: 'strong.name' }];
const S5_MISS = [{ asg: 'assign36', nit: 'noItem36', arr: 'arrName36' }, { find: 'findOne36', push: 'arrCmd36' }, { orig: 'origLen', nm: 'noName36' }];
const CNT = '        document.querySelector("#count").textContent = '.trim() + ' ';
const cntSplit = (l) => (l === 'ru' ? [CNT + '"Сильных героев: " + ', ';'] : l === 'en' ? [CNT, ' + " strong heroes";'] : [CNT, ' + " ta kuchli qahramon";']);
const cntTxt = (l, n) => (l === 'ru' ? 'Сильных героев: ' + n : l === 'en' ? n + ' strong heroes' : n + ' ta kuchli qahramon');
const s5Code = (l, a, b, c, hs) => [heroLine(hs), 'function isStrong(h) {', '  return ' + a + ';', '}', 'let strong = heroes.' + b + '(isStrong);', cntSplit(l)[0] + c + cntSplit(l)[1]];
function s5Rows(T, P, l, n, hid, pick) {
  const got = txtAt(T, T.n, P.ix.out);
  const want = cntTxt(l, n);
  return [{ v: hid ? '·' : pick(UI.runRow), want, got: got || '—', ok: got === want, hidden: !!hid }];
}

function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.countP;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [placed, setPlaced] = useState(solved ? S5_EXP.slice() : []);
  const k = placed.length;
  const TOK = useMemo(() => s5Tok(), []);
  const [order] = useState(() => shuffled(10));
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
  const tokText = (id) => TOK.find((x) => x.id === id).t;
  const code = useMemo(() => s5Code(lang, 'h.power > 50', 'filter', 'strong.length', HER_V), [lang]);
  const codeH = useMemo(() => s5Code(lang, 'h.power > 50', 'filter', 'strong.length', HER_H), [lang]);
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
        log(T.logRec('s5', 'build-filter', Object.assign({ correct: !litUsed.current && !third.current, firstTry: misses === 0, hints: askedAt, depth: hmAt.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, solved: solvedOf(h) }, h)));
        sfx('win', true); sayNow(c.ok, 'cheer');
      }, domMs2(trV, 300, 100) + 500);
    }
  };
  const done = k >= 3;
  let lines;
  if (done) lines = codeLines(code, phase === 1 ? A : null);
  else {
    const slot = (key, on) => <span key={key} className={'j7-slot j9-tokslot' + (on ? ' is-now' : '')} aria-hidden="true" />;
    const tokEl = (j) => (j < k ? <span key={'p' + j} className="j13b-tok">{kp(jsParts(tokText(placed[j])), 'p' + j)}</span> : slot('s' + j, j === k));
    lines = codeLines(code, null, () => ({ cls: ' j2-dim' }));
    const sp = cntSplit(lang);
    lines[2] = codeLine('l2', kp(jsParts('  return '), 'a').concat([tokEl(0)], kp(jsParts(';'), 'b')), { d: 1, cls: 'j1-line is-hl' });
    lines[4] = codeLine('l4', kp(jsParts('let strong = heroes.'), 'a').concat([tokEl(1)], kp(jsParts('(isStrong);'), 'b')), { d: 0, cls: 'j1-line is-hl' });
    lines[5] = codeLine('l5', kp(jsParts(sp[0]), 'a').concat([tokEl(2)], kp(jsParts(sp[1]), 'b')), { d: 0, cls: 'j1-line is-hl' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const rowsV = phase === 2 ? s5Rows(trV, P, lang, 2, false, pick) : null;
  const rowsH = phase === 2 ? s5Rows(trH, P, lang, 3, true, pick) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-build j13-s6 j27-s6 j29-s5 j32-s6 j33-s5 j21-s5' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')} left={<>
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
                const tk = TOK[ix];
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
