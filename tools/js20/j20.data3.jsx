// ── Урок 35 · экраны S6 (найди и почини), S7 (свой поиск), E1, реестр ──────────────────────────────────────────────────────────────────
function s6Rounds(l) {
  const kal = q(O('kalit', l));
  const b3 = bag1(l, ['olma', 'kalit', 'qilich']);
  const bNo = bag1(l, ['olma', 'non', 'qilich']);
  const fn = (body) => ['function isKey(item) {', body, '}'];
  const line = (code, kx, ln) => ({ k: kx, code, line: ln });
  const r1 = (ln) => [b3].concat(fn(ln), ['let res = bag.find(isKey);', 'console.log(res);']);
  const r2 = (ln) => [b3].concat(fn('  return item.name === ' + kal + ';'), [ln, 'console.log(res.name);']);
  const r3 = (ln) => [bNo].concat(fn('  return item.name === ' + kal + ';'), ['let res = bag.find(isKey);', ln]);
  const a1 = 'return item.name === ' + kal + ';', a2 = 'console.log(item.name === ' + kal + ');', a3 = 'return item.name = ' + kal + ';';
  const c3 = 'console.log(res.name);';
  return [
    { bug: 2, wrong: () => 'msgOk', code: r1('  item.name === ' + kal + ';'),
      fixes: [line(r1('  ' + a1), 'ok', a1), line(r1('  ' + a2), 'log', a2), line(r1('  ' + a3), 'assign', a3)] },
    { bug: 4, wrong: (i) => (i === 2 ? 'msgOk2' : 'msgOk'), code: r2('let res = bag.find(isKey());'),
      fixes: [line(r2('let res = bag.find(isKey);'), 'ok', 'let res = bag.find(isKey);'), line(r2('let res = bag.find("isKey");'), 'quoted', 'let res = bag.find("isKey");'), line(r2('let res = isKey(bag);'), 'direct', 'let res = isKey(bag);')] },
    { bug: 5, wrong: () => 'msgOk', code: r3(c3),
      fixes: [line(r3('if (res) { ' + c3 + ' }'), 'ok', 'if (res) { ' + c3 + ' }'), line(r3('if (res.name) { ' + c3 + ' }'), 'stillRead', 'if (res.name) { ' + c3 + ' }'), line(r3('if (res !== null) { ' + c3 + ' }'), 'null', 'if (res !== null) { ' + c3 + ' }')] }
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
    log({ screenId: 's6', type: 'fix-find', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
        <Scene cls={'j7-fix j13-fix j27-s7 j29-s6 j32-s7 j33-s6 j20-s6 j27-r' + r} left={<>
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

// ── S7 · TRANSFER «Свой поиск»: карточка → два поля (функция-проверка и строка поиска); видимый запуск и скрытые данные ─────────────────────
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
const SHOP7 = [[['qalqon', 80], ['qilich', 60], ['kalit', 30], ['olma', 5], ['non', 3]], [['qalqon', 120], ['qilich', 60], ['kalit', 30], ['olma', 5], ['non', 3]]];
const COINS7 = [40, 100];
const PLAY7 = [[['madina', 60], ['vali', 120], ['sardor', 90]], [['sardor', 40], ['madina', 100], ['vali', 130]], [['madina', 40], ['vali', 70], ['sardor', 99]]];
const FR7 = [[['ali', 'cTosh'], ['madina', 'cSam'], ['vali', 'cBux']], [['madina', 'cSam'], ['vali', 'cBux'], ['ali', 'cTosh']]];
const frItem = (l, a) => '{ name: ' + q(O(a[0], l)) + ', city: ' + q(O(a[1], l)) + ' }';
const S7_CARDS = [
  { key: 'shop', pg: 'shopP', hids: [1], spec: () => [],
    seq: (l, h) => [{ t: shopOf(l, SHOP7[h], 'shop').concat(['let coins = ' + COINS7[h] + ';', 'let out = document.querySelector("#out");']) }, { g: 1, d: 0 }, { g: 2, d: 0 }, { t: ['if (res) { out.textContent = res.name; }', 'else { out.textContent = ' + q(O('noMoney', l)) + '; }'] }],
    outs: (T, P) => [txtAt(T, T.n, P.ix.out)], labels: null,
    want: (l, h) => [O(h ? 'qilich' : 'kalit', l)], first: (l) => [O('qalqon', l)], none: (l) => [O('noMoney', l)], hand: (r1) => /\b40\b/.test(r1) },
  { key: 'contest', pg: 'contestP', hids: [1, 2], spec: () => [],
    seq: (l, h) => [{ t: shopOf(l, PLAY7[h], 'players', 'score') }, { g: 1, d: 0 }, { g: 2, d: 0 }, { t: ['if (res) { console.log(' + q(O('winnerPre', l)) + ' + res.name); }', 'else { console.log(' + q(O('noWinner', l)) + '); }'] }],
    outs: (T) => logsOf20(T), labels: null,
    want: (l, h) => [h === 2 ? O('noWinner', l) : O('winnerPre', l) + O(h === 1 ? 'madina' : 'vali', l)], first: (l, h) => [O('winnerPre', l) + O(PLAY7[h][0][0], l)], none: (l) => [O('noWinner', l)], hand: () => false },
  { key: 'friends', pg: 'friendsP', hids: [1], spec: (l, h) => (h ? [{ type: O('vali', l) }, { press: true }] : [{ type: O('ali', l) }, { press: true }, { erase: O('ali', l).length }, { type: O('kodi', l) }, { press: true }]),
    seq: (l, h) => [{ t: ARR('friends', FR7[h].map((a) => frItem(l, a))).concat(['let nameInp = document.querySelector("#name");', 'let out = document.querySelector("#out");']) }, { g: 1, d: 0 }, { t: ['function search() {'] }, { g: 2, d: 1 }, { t: ['  if (res) { out.textContent = res.city; }', '  else { out.textContent = ' + q(O('noFriend', l)) + '; }', '}', 'document.querySelector("#search").addEventListener("click", search);'] }],
    outs: (T, P) => pressSt(T).map((x) => txtAt(T, x.st1, P.ix.out)), labels: (l, h) => (h ? [O('vali', l)] : [O('ali', l), O('kodi', l)]),
    want: (l, h) => (h ? [O('cBux', l)] : [O('cTosh', l), O('noFriend', l)]), first: (l) => [O('cTosh', l), O('cTosh', l)], none: (l, h) => (h ? [O('noFriend', l)] : [O('noFriend', l), O('noFriend', l)]),
    hand: (r1, l) => new RegExp('(["\'`])(' + ['ali', 'madina', 'vali'].map((k) => reEsc(O(k, l))).join('|') + ')\\1').test(r1) }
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
const PARENS_RE = /\.find\s*\(\s*[\w$]+\s*\(.*?\)\s*\)/;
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
  if (!/\.find\s*\(/.test(r2)) return res(M.noFind);
  if (!/\breturn\b/.test(r1) && !/=>/.test(both)) return res(M.noReturn35);
  flags.a = true; flags.b = true;
  const T = runSer(code0, P, cd.spec(l, 0));
  if (T.syn) return res(M.syntax8, T);
  const er = errOf(T);
  if (er) {
    const t = er.text;
    if (/ReferenceError/.test(t)) return res(M.name27, T);
    if (/TypeError/.test(t)) {
      if (PARENS_RE.test(r2) && !/=>|function/.test(r2)) return res(M.parens7, T);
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
      if (cd.hand(r1, l)) return res(M.byHand35b, T, { rows: rowsAll, hiddenFail: true });
      if (ci === 1 && bad.h === 1 && /(^|[^>=])>(?!=)\s*\d/.test(r1)) return res(M.edge35, T, { rows: rowsAll, hiddenFail: true });
      return res(M.hidden35, T, { rows: rowsAll, hiddenFail: true });
    }
    flags.d = true;
    return res(null, T, { flags: { all: true }, rows: rowsAll });
  }
  const ex = { rows: rowsV };
  if (/\.find\s*\([^)]*\)\s*[\[.]/.test(r2)) return res(M.table35, T, ex);
  if (/(^|[^=!<>])=(?![=<>])/.test(r1.replace(/\b(let|const|var)\s+[\w$]+\s*=/g, ''))) return res(M.assign35, T, ex);
  if (sameArr(got, cd.first(l, 0))) return res(M.alwaysFirst, T, ex);
  if (sameArr(got, cd.none(l, 0))) return res(M.none35, T, ex);
  return res(M.table35, T, ex);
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
  const pr0 = solved ? store.get('j20Prog') : null;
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
    store.set('j20Prog', { card, code: codeS });
    put({ done: true });
    const h = helpOf(hm, third.current, misses);
    log(T.logRec('s7', 'own-find', Object.assign({ correct: !third.current, card: cd.key, ownFind: { card: cd.key, code: codeS.join('\n') }, hiddenFail: hiddenFail.current, artifact: { type: 'js-find', code: codeS.join('\n') } }, h, { solved: solvedOf(h) })));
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
  const keys = ['.', '(', ')', '"', '=', '<', '>', '{', '}', ';'];
  const okRows = ok && tr ? s7Rows(card, lang, 0, tr, P, false, pick) : null;
  const rows = tbl || okRows;
  const tblNode = rows && rows.some((x) => !x.hidden) ? <PickTable rows={rows.filter((x) => !x.hidden)} /> : null;
  const tblHid = rows && rows.some((x) => x.hidden) ? <PickTable rows={rows.filter((x) => x.hidden)} title={UI.hiddenRows} /> : null;
  const ready = ty1.val.trim().length >= 6 && ty2.val.trim().length >= 6;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-own j13-own j27-s8 j29-s7 j32-s8 j33-s7 j20-s7' + (tr ? '' : ' is-norun')} left={<>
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
        </>} right={<PageSide10 P={P} A={AA} live={ok && card === 2 ? LIVE_ON : null} />} />
        {!ok ? <KeyRow keys={keys} ty={tys[act]} canTap={canTap} onCheck={run} ready={ready} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E1 · ACHIEVEMENT: программа ученика (или запасная Коди «Do'kon»); мост к следующему уроку ──────────────────────────────────────────
const E1_ROLES = { check: '#7C3AED', find: '#FA4F28', stop: '#0FA38E', none: '#B45309' };
const kodiProg = (l) => s7Code(0, 'function afford(item) { return item.price <= coins; }', 'let res = shop.find(afford);', l, 0);
function j20Prog(store, l) {
  const pr = store.get('j20Prog');
  if (pr && pr.code) return { prog: pr.code, card: pr.card || 0, mine: true };
  return { prog: kodiProg(l), card: 0, mine: false };
}
function E1({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e1;
  const store = useStore();
  const PM = useLessonPages();
  const base = j20Prog(store, lang);
  const cd = S7_CARDS[base.card];
  const P = PM[cd.pg];
  const say = c.say;
  const seq = [['riddle', say.riddle], ['check', say.check], ['find', say.find], ['stop', say.stop], ['none', say.none], [base.mine ? 'own' : 'ownKodi', base.mine ? say.own : say.ownKodi], ['bridge', say.bridge]];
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
  const roleOn = (k) => curK === k || (curK === 'riddle' && k === 'stop');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j13 j13-end j14b j14b-end j27 j27-end j32-end j33-end j20-end">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' || curK === 'ownKodi' ? ' is-on' : '')}>
              <KzCode lines={codeLines(prog, A)} cls="kz-code-sm j1-js j1-num" />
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
  const pr = store.get('j20Prog');
  return pr && pr.code ? { type: 'js-find', code: pr.code.join('\n') } : null;
}
