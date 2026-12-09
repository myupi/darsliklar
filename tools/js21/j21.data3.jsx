// ── Урок 36 · экраны S6 (найди и почини), S7 (свой отбор), E2, реестр ───────────────────────────────────────────────────────────────────
function s6Rounds(l) {
  const mate = (items) => arrLine('team', items.map((x) => itemS(l, x[0], x[1], 'coins')));
  const t3 = mate([['madina', 60], ['vali', 120], ['sardor', 130]]);
  const tNo = mate([['madina', 60], ['vali', 70], ['sardor', 90]]);
  const line = (code, kx, ln) => ({ k: kx, code, line: ln });
  const r1 = (ln) => [t3].concat(RICH, [ln, 'console.log(rich.length);']);
  const r2 = (ln) => [tNo].concat(RICH, ['let rich = team.filter(isRich);', ln, '  console.log(' + q(O('noRich', l)) + ');', '}']);
  const r3 = (ln) => [t3].concat(RICH, ['let rich = team.filter(isRich);', ln]);
  const a1 = 'let rich = team.filter(isRich);', a2 = 'let rich = team;', a3 = 'let rich = team.find(isRich);';
  const b1 = 'if (rich.length === 0) {', b2 = 'if (rich === null) {', b3 = 'if (rich.length === undefined) {';
  const c1 = 'console.log(rich[0].name);', c2 = 'console.log(team[0].name);', c3 = 'console.log(rich[1].name);';
  return [
    { bug: 4, wrong: (i) => (i === 5 ? 'msgOk3' : 'msgOk'), code: r1('team.filter(isRich);'),
      fixes: [line(r1(a1), 'ok', a1), line(r1(a2), 'all', a2), line(r1(a3), 'find', a3)] },
    { bug: 5, wrong: () => 'msgOk', code: r2('if (rich === undefined) {'),
      fixes: [line(r2(b1), 'ok', b1), line(r2(b2), 'null', b2), line(r2(b3), 'lenUndef', b3)] },
    { bug: 5, wrong: () => 'msgOk', code: r3('console.log(rich.name);'),
      fixes: [line(r3(c1), 'ok', c1), line(r3(c2), 'team', c2), line(r3(c3), 'idx1', c3)] }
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
    log({ screenId: 's6', type: 'fix-filter', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
    say(TR[R.wrong(i)], 'think');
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
  const rows = chkRows(tr, fix != null ? A.k : tr.n, pick);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j7-fix j13-fix j27-s7 j29-s6 j32-s7 j33-s6 j21-s6 j27-r' + r} left={<>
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
          {rows.length ? <CheckTable rows={rows} /> : null}
        </>} right={<PageSide10 P={P} A={A0} />} />
      </Sheet>
    </StageB>
  );
}


// ── S7 · TRANSFER «Свой отбор»: карточка → два поля (функция-проверка и строка отбора); печать списка — через forEach; видимый запуск и скрытые данные ──
function fmtBody(b) {
  const strs = [];
  const m = b.replace(/(["'`])(?:(?!\1).)*\1/g, (x) => { strs.push(x); return '\u0001' + (strs.length - 1) + '\u0002'; });
  const raw = [];
  let cur = '';
  let pd = 0;
  for (const ch of m) {
    if (ch === '(') pd += 1; else if (ch === ')') pd = Math.max(0, pd - 1);
    if (ch === '{' || (ch === ';' && pd === 0)) { cur += ch; raw.push(cur); cur = ''; } else if (ch === '}') { raw.push(cur); cur = ''; raw.push('}'); } else cur += ch;
  }
  raw.push(cur);
  const ls = [];
  raw.map((x) => x.trim()).filter(Boolean).forEach((x) => { if (ls.length && /^else\b/.test(x) && ls[ls.length - 1] === '}') ls[ls.length - 1] = '} ' + x; else ls.push(x); });
  let d = 0;
  return ls.map((x) => (/[;{}]$/.test(x) ? x : x + ';')).map((x) => { if (x[0] === '}') d = Math.max(0, d - 1); const t = '  '.repeat(d) + x; if (/\{$/.test(x)) d += 1; return t; }).map((x) => x.replace(/\u0001(\d+)\u0002/g, (_, i) => strs[+i]));
}
const reEsc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const ADD_L = ['function addItem(item) {', '  let li = document.createElement("li");', '  li.textContent = item.name;', '  list.append(li);', '}'];
const LIST1 = 'let list = document.querySelector("#list");';
const HINT1 = 'let hint = document.querySelector("#hint");';
const SHOP_A = [['qalqon', 80], ['qilich', 60], ['kalit', 30], ['olma', 5], ['non', 3]];
const SHOP_B = [['qalqon', 120], ['qilich', 60], ['kalit', 30], ['olma', 5], ['non', 3]];
const D_SHOP = [{ it: SHOP_A, coins: 40 }, { it: SHOP_B, coins: 60 }, { it: SHOP_A, coins: 2 }];
const D_MEDAL = [[['madina', 60], ['vali', 120], ['sardor', 90], ['ali', 130]], [['madina', 100], ['vali', 70], ['sardor', 130], ['ali', 40]], [['madina', 60], ['vali', 99], ['sardor', 90], ['ali', 40]]];
const D_TEAM = [['madina', 'vali', 'sardor', 'ali'], ['ali', 'madina', 'vali', 'sardor']];
const nameOnly = (l, k) => '{ name: ' + q(O(k, l)) + ' }';
const stOf = (T, P) => {
  const lis = texts(liOf(T, P.ix.list));
  if (lis.length) return lis.join(', ');
  return (P.ix.out != null ? txtOf(T, P.ix.out) : '') || '—';
};
const pressStates = (T, P) => (T.clicks5 || []).filter((x) => x.kind7 === 'press').map((x) => { const lis = texts(liAt(T, x.st1, P.ix.list)); return lis.length ? lis.join(', ') : '—'; });
const jnames = (l, ks) => ks.map((k) => O(k, l)).join(', ');
const shopNames = (l, h) => D_SHOP[h].it.filter((x) => x[1] <= D_SHOP[h].coins).map((x) => x[0]);
const medalNames = (l, h) => D_MEDAL[h].filter((x) => x[1] >= 100).map((x) => x[0]);
const S7_CARDS = [
  { key: 'shop', pg: 'listP', hids: [1, 2], spec: () => [],
    seq: (l, h) => [{ t: [arrLine('shop', D_SHOP[h].it.map((x) => itemS(l, x[0], x[1]))), 'let coins = ' + D_SHOP[h].coins + ';', LIST1, HINT1, ...ADD_L] }, { g: 1, d: 0 }, { g: 2, d: 0 }, { t: ['if (res.length === 0) { hint.textContent = ' + q(O('nothing', l)) + '; }', 'res.forEach(addItem);'] }],
    outs: (T, P) => [stOf(T, P)], labels: null,
    want: (l, h) => [shopNames(l, h).length ? jnames(l, shopNames(l, h)) : O('nothing', l)], all: (l, h) => [jnames(l, D_SHOP[h].it.map((x) => x[0]))], none: (l) => [O('nothing', l)], flip: () => null,
    hand: (r1) => /\b(40|60)\b/.test(r1), edge: true, edgeMsg: 'edge36b' },
  { key: 'team', pg: 'teamP', hids: [1], spec: (l, h) => (h ? [{ type: O('sardor', l) }, { press: true }] : [{ type: O('vali', l) }, { press: true }, { erase: O('vali', l).length }, { type: O('kodi', l) }, { press: true }]),
    seq: (l, h) => [{ t: [arrLine('team', D_TEAM[h].map((k) => nameOnly(l, k))), 'let nameInp = document.querySelector("#name");', LIST1, ...ADD_L] }, { g: 1, d: 0 }, { t: ['function remove() {'] }, { g: 2, d: 1 }, { t: ['  list.textContent = "";', '  res.forEach(addItem);', '}', 'document.querySelector("#remove").addEventListener("click", remove);'] }],
    outs: (T, P) => pressStates(T, P), labels: (l, h) => (h ? [O('sardor', l)] : [O('vali', l), O('kodi', l)]),
    want: (l, h) => (h ? [jnames(l, ['ali', 'madina', 'vali'])] : [jnames(l, ['madina', 'sardor', 'ali']), jnames(l, ['madina', 'vali', 'sardor', 'ali'])]),
    all: (l, h) => (h ? [jnames(l, D_TEAM[1])] : [jnames(l, D_TEAM[0]), jnames(l, D_TEAM[0])]), none: (l, h) => (h ? ['—'] : ['—', '—']),
    flip: (l, h) => (h ? [O('sardor', l)] : [O('vali', l), '—']),
    hand: (r1, l) => new RegExp('(["\'`])(' + ['madina', 'vali', 'sardor', 'ali'].map((k) => reEsc(O(k, l))).join('|') + ')\\1').test(r1), edge: false },
  { key: 'medal', pg: 'medalP', hids: [1, 2], spec: () => [],
    seq: (l, h) => [{ t: [arrLine('players', D_MEDAL[h].map((x) => itemS(l, x[0], x[1], 'score'))), LIST1, HINT1, ...ADD_L] }, { g: 1, d: 0 }, { g: 2, d: 0 }, { t: ['if (res.length === 0) { hint.textContent = ' + q(O('noMedal', l)) + '; }', 'res.forEach(addItem);'] }],
    outs: (T, P) => [stOf(T, P)], labels: null,
    want: (l, h) => [medalNames(l, h).length ? jnames(l, medalNames(l, h)) : O('noMedal', l)], all: (l, h) => [jnames(l, D_MEDAL[h].map((x) => x[0]))], none: (l) => [O('noMedal', l)], flip: () => null,
    hand: (r1, l) => new RegExp('(["\'`])(' + ['madina', 'vali', 'sardor', 'ali'].map((k) => reEsc(O(k, l))).join('|') + ')\\1').test(r1), edge: true }
];
function s7Code(ci, r1, r2, l, h) {
  const out = [];
  S7_CARDS[ci].seq(l, h).forEach((x) => {
    if (x.t) { x.t.forEach((t) => out.push(t)); return; }
    fmtBody(x.g === 1 ? r1 : r2).forEach((t) => out.push('  '.repeat(x.d) + t));
  });
  return out;
}
function s7Rows(ci, l, h, T, P, hid, pick) {
  const cd = S7_CARDS[ci];
  const w = cd.want(l, h), g = cd.outs(T, P), lb = cd.labels ? cd.labels(l, h) : null;
  return w.map((x, i) => ({ v: lb ? lb[i] : pick(UI.runRow), want: x, got: g[i] != null ? g[i] : '—', ok: g[i] === x, hidden: hid }));
}
const PARENS_RE = /\.filter\s*\(\s*[\w$]+\s*\(.*?\)\s*\)/;
const SINGLE_EQ = /(^|[^=!<>])=(?![=<>])/;
function s7Check(ci, r1, r2, l, PM, pick) {
  const cd = S7_CARDS[ci];
  const M = C.s7.msgs;
  const P = PM[cd.pg];
  const flags = { a: false, b: false, c: false, d: false };
  const code0 = s7Code(ci, r1, r2, l, 0);
  const res = (m, tr, ex) => Object.assign({ m, code: tr ? code0 : null, tr: tr || null, flags }, ex || {});
  if (!r1) return { m: M.empty1, empty: 1, flags };
  if (!r2) return { m: M.empty2, empty: 1, flags };
  const both = r1 + ' ' + r2;
  if (CYR.test(noQ(both))) return res(M.cyrJs);
  const hasF = /\.filter\s*\(/.test(r2);
  if (/\.find\s*\(/.test(r2) && !hasF) return res(M.findOne36b);
  if (/\.(push|pop|shift|unshift|splice)\s*\(/.test(r2) && !hasF) return res(M.arrCmd36);
  if (!hasF && /\.filter\s*\(/i.test(r2)) return res(C.s3.rounds[0].msgs.caseF);
  if (!hasF) return res(M.noFilter);
  if (!/\breturn\b/.test(r1) && !/=>/.test(both)) return res(M.noReturn36);
  flags.a = true; flags.b = true;
  if (!/^\s*(let|const|var)\s+res\s*=|^\s*res\s*=/.test(r2)) return res(M.noStore36);
  const T = runSer(code0, P, cd.spec(l, 0));
  if (T.syn) return res(M.syntax8, T);
  const er = errOf(T);
  if (er) {
    const t = er.text;
    if (/ReferenceError/.test(t)) return res(M.name27, T);
    if (/TypeError/.test(t)) {
      if (PARENS_RE.test(r2) && !/=>|function/.test(r2)) return res(M.parens36, T);
      if (/is not a function/.test(t)) return res(M.notFn, T);
    }
    return res(M.other8, T);
  }
  const want = cd.want(l, 0), got = cd.outs(T, P);
  const rowsV = s7Rows(ci, l, 0, T, P, false, pick);
  if (sameArr(got, want)) {
    flags.c = true;
    const hid = cd.hids.map((h) => { const T2 = runSer(s7Code(ci, r1, r2, l, h), P, cd.spec(l, h)); return { h, T2 }; });
    const rowsAll = rowsV.concat(...hid.map((x) => s7Rows(ci, l, x.h, x.T2, P, true, pick)));
    const bad = hid.find((x) => x.T2.syn || errOf(x.T2) || !sameArr(cd.outs(x.T2, P), cd.want(l, x.h)));
    if (bad) {
      if (cd.hand(r1, l)) return res(M.byHand36, T, { rows: rowsAll, hiddenFail: true });
      if (cd.edge && bad.h === 1 && /(?<![<>=!])[<>](?!=)/.test(r1)) return res(M[cd.edgeMsg || 'edge36'], T, { rows: rowsAll, hiddenFail: true });
      return res(M.hidden36, T, { rows: rowsAll, hiddenFail: true });
    }
    flags.d = true;
    return res(null, T, { flags: { all: true }, rows: rowsAll });
  }
  const ex = { rows: rowsV };
  if (cd.hand(r1, l)) return res(M.byHand36, T, ex);
  if (SINGLE_EQ.test(r1.replace(/\b(let|const|var)\s+[\w$]+\s*=/g, ''))) return res(M.assign36b, T, ex);
  if (sameArr(got, cd.all(l, 0))) return res(M.allIn, T, ex);
  if (sameArr(got, cd.none(l, 0))) return res(M.noneIn, T, ex);
  if (cd.flip(l, 0) && sameArr(got, cd.flip(l, 0))) return res(M.flipJamoa, T, ex);
  return res(M.table36, T, ex);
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
  const pr0 = solved ? store.get('j20bProg') : null;
  const ty1 = useTagTyping({ max: 300 });
  const ty2 = useTagTyping({ max: 300 });
  const tys = [null, ty1, ty2];
  const [act, setAct] = useState(1);
  const [card, setCard] = useState(pr0 ? pr0.card : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const [shown, setShown] = useState(pr0 ? pr0.code : null);
  const cd = S7_CARDS[card];
  const P = PM[cd.pg];
  const [tr, setTr] = useState(() => (pr0 ? runSer(pr0.code, PM[S7_CARDS[pr0.card].pg], S7_CARDS[pr0.card].spec(lang, 0)) : null));
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [runN, setRunN] = useState(0);
  const [tbl, setTbl] = useState(null);
  const third = useRef(false), hiddenFail = useRef(false), emp = useRef(0);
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
    setCard(i); setShown(null); setTr(null); setTbl(null); T.setMsg(null); setFlags(null);
  };
  const tmOk = useRef(null);
  useEffect(() => () => clearTimeout(tmOk.current), []);
  const run = () => {
    if (!canTap || ok) return;
    const res = s7Check(card, stripSemi(ty1.val), stripSemi(ty2.val), lang, PM, pick);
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
    store.set('j20bProg', { card, code: codeS });
    put({ done: true });
    const h = helpOf(hm, third.current, misses);
    log(T.logRec('s7', 'own-filter', Object.assign({ correct: !third.current, card: cd.key, ownFilter: { card: cd.key, code: codeS.join('\n') }, hiddenFail: hiddenFail.current, artifact: { type: 'js-filter', code: codeS.join('\n') } }, h, { solved: solvedOf(h) })));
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
        placeholder={pick(ph[j - 1])} label={pick(ph[j - 1])} max={300} onFocus={() => setAct(j)} />
    </span>
  );
  const AA = tr ? A : null;
  let all;
  if (ok) all = codeLines(shown, AA);
  else {
    all = [];
    cd.seq(lang, 0).forEach((x) => {
      if (x.t) { x.t.forEach((t) => all.push(codeLine('l' + all.length, jsParts(t), { d: indOf(t), cls: 'j1-line' }))); return; }
      all.push(codeLine('l' + all.length, [<span key={'gw' + x.g} className="j10-gw">{gapF(x.g)}</span>], { d: x.d, cls: 'is-hl j1-line' }));
    });
  }
  const keys = ['.', '(', ')', '"', '=', '!', '<', '>', '{', '}', ';'];
  const okRows = ok && tr ? s7Rows(card, lang, 0, tr, P, false, pick) : null;
  const rows = tbl || okRows;
  const tblNode = rows && rows.some((x) => !x.hidden) ? <PickTable rows={rows.filter((x) => !x.hidden)} /> : null;
  const tblHid = rows && rows.some((x) => x.hidden) ? <PickTable rows={rows.filter((x) => x.hidden)} title={UI.hiddenRows} /> : null;
  const ready = ty1.val.trim().length >= 6 && ty2.val.trim().length >= 6;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-own j13-own j27-s8 j29-s7 j32-s8 j33-s7 j21-s7' + (tr ? '' : ' is-norun')} left={<>
          <div className="j7-evs" translate="no">
            {S7_CARDS.map((x, i) => (
              <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickCard(i)} className={'j7-ev' + (card === i ? ' is-on' : '')}>{pick(c.cards[i])}</button>
            ))}
          </div>
          <Goal text={c.cardGoal[card]} />
          <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
          <KzCode key={'k' + card} lines={all} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={shown || []} tr={tr} A={A} /> : null}
          {tr ? <CheckTable rows={chkRows(tr, A.k, pick)} /> : null}
          {tblNode}
          {tblHid}
          {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example[card])} /> : null}
        </>} right={<PageSide10 P={P} A={AA} live={ok && card === 1 ? LIVE_ON : null} />} />
        {!ok ? <KeyRow keys={keys} ty={tys[act]} canTap={canTap} onCheck={run} ready={ready} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E2 · ACHIEVEMENT: программа ученика (или запасная Коди «Medallar»); мост к следующему уроку ──────────────────────────────────────────
const E2_ROLES = { filter: '#7C3AED', same: '#FA4F28', empty: '#0FA38E', vs: '#B45309' };
const kodiProg = (l) => s7Code(2, 'function isMedal(p) { return p.score >= 100; }', 'let res = players.filter(isMedal);', l, 0);
function j20bProg(store, l) {
  const pr = store.get('j20bProg');
  if (pr && pr.code) return { prog: pr.code, card: pr.card || 0, mine: true };
  return { prog: kodiProg(l), card: 2, mine: false };
}
function E2({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e2;
  const store = useStore();
  const PM = useLessonPages();
  const base = j20bProg(store, lang);
  const cd = S7_CARDS[base.card];
  const P = PM[cd.pg];
  const say = c.say;
  const seq = [['riddle', say.riddle], ['filter', say.filter], ['same', say.same], ['empty', say.empty], ['vs', say.vs], [base.mine ? 'own' : 'ownKodi', base.mine ? say.own : say.ownKodi], ['bridge', say.bridge]];
  const [speaker, , spoken] = useVoice(seq.map((x, i) => ({ text: x[1], pose: i === seq.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const hit = seq.find((x) => x[1] === speaker.text);
  const curK = hit ? hit[0] : null;
  const prog = base.prog;
  const tr = useMemo(() => runSer(prog, P, cd.spec(lang, 0)), [prog.join('|'), P, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const [again, setAgain] = useState(0);
  useEffect(() => { if (curK === 'own' || curK === 'ownKodi') setAgain((x) => x + 1); }, [curK]);
  const A = useDomAnim10(tr, again, 500, 200, prog);
  const roleOn = (k) => curK === k || (curK === 'riddle' && k === 'same');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j13 j13-end j14b j14b-end j27 j27-end j32-end j33-end j21-end">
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
  const pr = store.get('j20bProg');
  return pr && pr.code ? { type: 'js-filter', code: pr.code.join('\n') } : null;
}
