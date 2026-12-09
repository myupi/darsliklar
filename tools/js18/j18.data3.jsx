// ── Урок 32 · экраны S7 (найди и почини), S8 (свой список), E1, реестр ──────────────────────────────────────────────────────────────────────────
tx(C, 's7.moveIn', L3("sikl ichiga, 5-qatordan oldin ko'chirish", 'перенести внутрь цикла, перед строкой 5', 'move it inside the loop, before line 5'));
tx(C, 's7.moveAfter', L3("sikldan keyinga ko'chirish", 'перенести после цикла', 'move it after the loop'));
const plL = (l) => (x) => (x && typeof x === 'object' && x[l] != null ? x[l] : x);
const matchItems = (got, want) => got.length === want.length && got.every((g, i) => g.tag === 'li' && g.text === want[i].text && (want[i].cls.indexOf('active') >= 0) === (g.cls.indexOf('active') >= 0));

// ── S7 · CHECK «Найди и почини»: строка → три исправления → запуск; страница и Elements показывают поломку без красного ─────────────────────────
function s7Rounds(l) {
  const m = O('madina', l), k = O('kodi', l), a = O('ali', l), v = O('vali', l), s = O('sardor', l);
  const mk = (tag, last) => [Q_LIST, 'let li = document.createElement("' + tag + '");', 'li.textContent = "' + a + '";', last];
  const names = namesL(l);
  const FOR = 'for (let i = 0; i < names.length; i++) {';
  const loopIn = [Q_LIST, names, FOR, '  let li = document.createElement("li");', '  li.textContent = names[i];', '  list.append(li);', '}'];
  const loopBug = [Q_LIST, names, 'let li = document.createElement("li");', FOR, '  li.textContent = names[i];', '  list.append(li);', '}'];
  const loopAfter = [Q_LIST, names, FOR, '  li.textContent = names[i];', '  list.append(li);', '}', 'let li = document.createElement("li");'];
  const loopQs = loopBug.map((x, i) => (i === 2 ? 'let li = document.querySelector("li");' : x));
  const line = (code, kx, ln) => ({ k: kx, code, line: ln });
  return [
    { bug: 3, wrong: () => 'msgOk', code: mk('li', 'li.append(list);'), want: [m, k, a],
      fixes: [line(mk('li', 'list.append(li);'), 'ok', 'list.append(li);'), line(mk('li', 'li.append(li);'), 'self', 'li.append(li);'), line(mk('li', 'document.append(li);'), 'doc', 'document.append(li);')] },
    { bug: 1, wrong: (i) => (i === 3 ? 'msgOk4' : 'msgOk'), code: mk('il', 'list.append(li);'), want: [m, k, a],
      fixes: [line(mk('li', 'list.append(li);'), 'ok', 'let li = document.createElement("li");'), line(mk('ul', 'list.append(li);'), 'ul', 'let li = document.createElement("ul");'), line(mk('<li>', 'list.append(li);'), 'angle', 'let li = document.createElement("<li>");')] },
    { bug: 2, wrong: (i) => (i === 4 ? 'msgOk5' : i === 5 ? 'msgOk6' : 'msgOk'), code: loopBug, want: [m, k, a, v, s],
      fixes: [{ k: 'ok', code: loopIn, label: C.s7.moveIn }, { k: 'after', code: loopAfter, label: C.s7.moveAfter }, line(loopQs, 'qs', 'let li = document.querySelector("li");')] }
  ];
}
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.players;
  const RD = useMemo(() => s7Rounds(lang), [lang]);
  const [rec, put] = useRec('s7');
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
  const BUG = R.bug;
  const code = fix != null ? fixes[fix].code : R.code;
  const tr = useMemo(() => runSer(code, P, []), [code.join('|'), P]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim9(fix != null ? tr : null, r + ':' + runN, 300, 100, code);
  const A0 = fix != null ? A : domView9(tr, tr.n, -1, code);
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
    log({ screenId: 's7', type: 'fix-append', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
    say(c[R.wrong(i)], 'think');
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
  const lines = codeLines(code, fix != null ? A : null, (i) => ({
    cls: (fix == null && i === BUG && found ? ' is-hl j6-picked' : '') + (fix == null && bad === i ? ' is-bad' : '') + (fix == null && lad.lv >= 3 && !found && !okR && i === BUG ? ' is-hl' : ''),
    onTap: canTap && !solved && !okR ? () => (fix != null ? backToCode() : tapLine(i)) : null, disabled: !canTap || okR
  }));
  const ask = found && !okR ? c.askFix : c.ask;
  const rows = fix != null ? [runRow(pick, tr, P, wl(R.want))] : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j7-fix j13-fix j27-s7 j29-s6 j32-s7 j27-r' + r} left={<>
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
                    {f.label ? <span>{pick(f.label)}</span> : <code>{jsParts(f.line.trim())}</code>}
                  </button>
                );
              })}
            </div>
          ) : null}
          {fix != null ? <Hisob code={code} tr={tr} A={A} /> : null}
          {rows ? <PickTable rows={rows} /> : null}
        </>} right={<PageSide9 P={P} A={A0} />} />
      </Sheet>
    </StageB>
  );
}

// ── S8 · TRANSFER «Свой список»: карточка → два поля; проверка — видимый прогон (для «Urinishlar» — три нажатия) и скрытая страница ─────────────────
function fmtBody(b) {
  const strs = [];
  const m = b.replace(/(["'`])(?:(?!\1).)*\1/g, (x) => { strs.push(x); return '\u0001' + (strs.length - 1) + '\u0002'; });
  const raw = [];
  let cur = '';
  for (const ch of m) {
    if (ch === '{' || ch === ';') { cur += ch; raw.push(cur); cur = ''; } else if (ch === '}') { raw.push(cur); cur = ''; raw.push('}'); } else cur += ch;
  }
  raw.push(cur);
  const ls = [];
  raw.map((x) => x.trim()).filter(Boolean).forEach((x) => { if (ls.length && /^else\b/.test(x) && ls[ls.length - 1] === '}') ls[ls.length - 1] = '} ' + x; else ls.push(x); });
  let d = 0;
  return ls.map((x) => { if (x[0] === '}') d = Math.max(0, d - 1); const t = '  '.repeat(d) + x; if (/\{$/.test(x)) d += 1; return t; }).map((x) => x.replace(/\u0001(\d+)\u0002/g, (_, i) => strs[+i]));
}
const hidNames = (l) => 'let names = ["' + O('h4a', l) + '", "' + O('h4b', l) + '", "' + O('h4c', l) + '", "' + O('h4d', l) + '"];';
const FOR32 = 'for (let i = 0; i < names.length; i++) {';
const S8_CARDS = [
  { key: 'team', pg: 'team', pg2: 'team', spec: [], hspec: [], pre: (l) => [namesL(l)], mid: [FOR32], post: ['}'], dMid: 1,
    ini: () => [], fin: (l) => wl([O('ali', l), O('vali', l), O('sardor', l)]), finH: (l) => wl([O('h4a', l), O('h4b', l), O('h4c', l), O('h4d', l)]),
    f1: (l) => ['let team = document.querySelector("#team");'], f2: (l) => ['let li = document.createElement("li");', 'li.textContent = names[i];', 'team.append(li);'] },
  { key: 'tries', pg: 'tries', pg2: 'tries', spec: PRESS(3), hspec: PRESS(5), pre: () => ['let btn = document.querySelector("#go");'], mid: ['function addTry() {'], post: ['}', 'btn.addEventListener("click", addTry);'], dMid: 1,
    ini: () => [], per: (l, n) => wl(Array.from({ length: n }, (x, i) => O('tryPre', l) + (i + 1))) },
  { key: 'medals', pg: 'medals', pg2: 'medalsH', spec: [], hspec: [], pre: () => [], mid: [], post: [], dMid: 0,
    ini: (l) => wl([O('bronze', l), O('silver', l)]), fin: (l) => [{ text: O('bronze', l), cls: [] }, { text: O('silver', l), cls: [] }, { text: O('gold', l), cls: ['active'] }],
    finH: (l) => [{ text: O('bronze', l), cls: [] }, { text: O('silver', l), cls: [] }, { text: O('part', l), cls: [] }, { text: O('gold', l), cls: ['active'] }] }
];
function s8Code(ci, b1, b2, l, hid) {
  const cd = S8_CARDS[ci];
  const f1 = fmtBody(b1), f2 = fmtBody(b2).map((x) => (cd.dMid ? '  ' + x : x));
  const pre = ci === 0 && hid ? [hidNames(l)] : cd.pre(l);
  return pre.concat(f1, cd.mid, f2, cd.post);
}
function s8Match(ci, T, P, l, hid) {
  const cd = S8_CARDS[ci];
  if (ci === 1) {
    if (liAt(T, n0(T), P.ix.list).length) return false;
    const cs = (T.clicks5 || []).filter((x) => x.n);
    const want = hid ? 5 : 3;
    return cs.length === want && cs.every((x, i) => matchItems(liAt(T, x.st1, P.ix.list), cd.per(l, i + 1)));
  }
  return matchItems(liOf(T, P.ix.list), hid ? cd.finH(l) : cd.fin(l));
}
function s8Rows(ci, T, P, l, hid) {
  const cd = S8_CARDS[ci];
  const pk = plL(l);
  if (ci === 1) return clickRows(pk, T, P, Array.from({ length: hid ? 5 : 3 }, (x, i) => cd.per(l, i + 1)), { hidden: hid });
  return [Object.assign(runRow(pk, T, P, hid ? cd.finH(l) : cd.fin(l)), { hidden: hid })];
}
function s8Check(ci, r1, r2, l, PM) {
  const cd = S8_CARDS[ci];
  const G = C.s8.msgs;
  const P = PM[cd.pg], P2 = PM[cd.pg2];
  if (!r1 && !r2) return { m: G.emptyAll32, empty: 1 };
  const code = s8Code(ci, r1, r2, l, false);
  const flags = { a: false, b: false, c: false, d: false };
  const res = (m, tr, ex) => Object.assign({ m, code: tr ? code : null, tr: tr || null, flags }, ex || {});
  const both = r1 + ' ' + r2;
  if (CYR.test(noQ(both))) return res(G.cyrJs);
  if (/(createElement|querySelector)\(\s*(["'`])[^"'`]*[Ѐ-ӿ]/.test(both)) return res(G.cyrTag);
  if (!/createelement/i.test(both)) return res(/innerHTML/.test(both) ? G.innerHtml32 : G.noCreate);
  flags.a = true;
  const T = runSer(code, P, cd.spec);
  const joined = code.join(' ');
  if (T.syn) return res(G.syntax8, T);
  const er = errOf(T);
  if (er) {
    const t = er.text;
    const atClick = er.st >= n0(T);
    const arg = /createElement\(\s*([A-Za-z_$][\w$]*)\s*\)/.exec(joined);
    const rm = /([\w$]+) is not defined/.exec(t) || /Cannot access '([\w$]+)' before initialization/.exec(t);
    if (/is not defined|before initialization/.test(t)) {
      if (rm && arg && arg[1] === rm[1]) return res(G.boxNotTag8, T);
      if (/is not defined/.test(t)) return res(atClick ? G.clickName : G.name27, T);
      return res(G.other8, T);
    }
    if (/InvalidCharacterError/.test(t)) return res(G.angle8, T);
    if (/HierarchyRequestError/.test(t)) return res(G.hier8, T);
    if (/TypeError/.test(t)) {
      if (/Cannot read properties of (null|undefined)/.test(t) && /querySelector\(/.test(joined)) return res(atClick ? G.clickNull : G.nullParent, T);
      const fm = /\.(\w+) is not a function/.exec(t);
      if (fm) {
        const lc = fm[1].toLowerCase();
        if (lc === 'createelement' && fm[1] !== 'createElement') return res(G.caseCreate, T);
        if (lc === 'append' && fm[1] !== 'append') return res(G.caseAppend, T);
        if (fm[1] === 'push') return res(G.push32, T);
      }
      return res(atClick ? G.clickType : G.other8, T);
    }
    return res(G.other8, T);
  }
  const list = P.ix.list;
  const got = liOf(T, list);
  const ini = cd.ini(l);
  const ok1 = s8Match(ci, T, P, l, false);
  const rows = s8Rows(ci, T, P, l, false);
  const ex = { table: rows };
  if (ok1) {
    flags.b = true; flags.c = true;
    const HT = runSer(s8Code(ci, r1, r2, l, true), P2, cd.hspec);
    const ok2 = !HT.syn && !errOf(HT) && s8Match(ci, HT, P2, l, true);
    if (!ok2) {
      const ex2 = { table: rows.concat(s8Rows(ci, HT, P2, l, true)), hiddenFail: true };
      const gotH = texts(liOf(HT, P2.ix.list));
      if (ci === 0 && sameArr(gotH, texts(cd.fin(l)))) return res(G.byHand32, T, ex2);
      return res(G.hidden32, T, ex2);
    }
    flags.d = true;
    return res(null, T, { flags: { all: true }, table: rows, okChild: /appendChild/.test(joined) });
  }
  if (ci === 1 && liAt(T, n0(T), list).length) return res(G.runNow8, T, ex);
  const made = createdEls(T);
  const here = made.filter((ix) => isHere(T, ix));
  const same0 = sameArr(texts(got), texts(ini));
  if (made.length && !here.length && same0) return res(G.notAppended, T, ex);
  if (here.length && !here.some((ix) => got.some((x) => x.ix === ix))) return res(G.wrongParent, T, ex);
  flags.b = got.length > ini.length;
  if ((T.ins9 || []).some((x) => x.par === list && !x.last)) return res(G.notLast, T, ex);
  const added = got.slice(ini.length);
  if (added.some((x) => x.tag !== 'li')) return res(G.wrongTag, T, ex);
  const finLen = ci === 1 ? 3 : cd.fin(l).length;
  if (ci === 0 && got.length === 1 && T.made9 === 1) return res(G.oneLoop, T, ex);
  if (ci === 1) {
    const cs = (T.clicks5 || []).filter((x) => x.n);
    const lastN = cs.length ? liAt(T, cs[cs.length - 1].st1, list).length : 0;
    if (lastN === 1 && T.made9 === 1) return res(G.oneClick, T, ex);
  }
  if (added.length && added.every((x) => x.text === '')) return res(G.emptyText, T, ex);
  if (ci === 0 && added.length && added.every((x) => x.text === [O('ali', l), O('vali', l), O('sardor', l)].join(','))) return res(G.wholeArr32, T, ex);
  const flat = (x) => String(x).toLowerCase().replace(/\s+/g, '');
  const wantT = ci === 1 ? texts(cd.per(l, 3)) : texts(cd.fin(l)).slice(ini.length);
  const gotT = ci === 1 ? (() => { const cs = (T.clicks5 || []).filter((x) => x.n); return cs.length ? texts(liAt(T, cs[cs.length - 1].st1, list)) : []; })() : texts(added);
  if (ci === 1 && gotT.length && gotT.every((x) => x === O('tryPre', l) + '1') && /\blet\b/.test(r2)) return res(G.resetInside, T, ex);
  if (gotT.length === wantT.length && gotT.some((x, i) => x !== wantT[i]) && gotT.every((x, i) => flat(x) === flat(wantT[i]))) return res(G.textNear, T, ex);
  if (ci === 2 && sameArr(texts(got), texts(cd.fin(l))) && !got[got.length - 1].cls.length) { flags.c = false; return res(G.noClass32, T, ex); }
  flags.c = false;
  void finLen; void P2;
  return res(G.table32, T, ex);
}
function S8({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s8;
  const log = useLog();
  const store = useStore();
  const PM = useLessonPages();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j18Prog') : null;
  const ty1 = useTagTyping({ max: 300 });
  const ty2 = useTagTyping({ max: 300 });
  const tys = [null, ty1, ty2];
  const [act, setAct] = useState(1);
  const [card, setCard] = useState(pr0 ? pr0.card : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const [shown, setShown] = useState(pr0 ? pr0.code : null);
  const cd = S8_CARDS[card];
  const P = PM[cd.pg];
  const [tr, setTr] = useState(() => (pr0 ? runSer(pr0.code, PM[S8_CARDS[pr0.card].pg], S8_CARDS[pr0.card].spec) : null));
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [runN, setRunN] = useState(0);
  const [tbl, setTbl] = useState(null);
  const [note, setNote] = useState(null);
  const third = useRef(false), hiddenFail = useRef(false), emp = useRef(0);
  const A = useDomAnim9(tr, runN, 300, 100, shown);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const leds = [null, led1, led2];
  const pickCard = (i) => {
    if (ok || !canTap || i === card) return;
    sfx('tap', true);
    setCard(i); setShown(null); setTr(null); setTbl(null); setNote(null); T.setMsg(null); setFlags(null);
  };
  const tmOk = useRef(null);
  useEffect(() => () => clearTimeout(tmOk.current), []);
  const run = () => {
    if (!canTap || ok) return;
    const res = s8Check(card, stripSemi(ty1.val), stripSemi(ty2.val), lang, PM);
    setFlags(res.flags || null);
    if (res.hiddenFail) hiddenFail.current = true;
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    setTbl(res.table || null);
    if (res.empty) { emp.current += 1; T.setMsg(zwN(res.m, emp.current)); sayNow(res.m, 'think'); return; }
    if (res.m) { missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true); setNote(res.okChild ? c.okChild : null);
    const codeS = res.code;
    store.set('j18Prog', { card, code: codeS });
    put({ done: true });
    const h = helpOf(hm, third.current, misses);
    log(T.logRec('s8', 'own-create', Object.assign({ correct: !third.current, card: cd.key, ownList: { card: cd.key, code: codeS.join('\n') }, hiddenFail: hiddenFail.current, artifact: { type: 'js-create-element', code: codeS.join('\n') } }, h, { solved: solvedOf(h) })));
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
        placeholder={ph[j - 1]} label={ph[j - 1]} max={300} onFocus={() => setAct(j)} />
    </span>
  );
  const AA = tr ? A : null;
  let all;
  if (ok) all = codeLines(shown, AA);
  else {
    const pre = cd.pre(lang);
    const mk = (arr, off) => arr.map((t, i) => codeLine('l' + (off + i), jsParts(t), { d: indOf(t), cls: 'j1-line' }));
    const gl = (j, off, d) => codeLine('l' + off, [<span key={'gw' + j} className="j10-gw">{gapF(j)}</span>], { d, cls: 'is-hl j1-line' });
    const n1 = pre.length, n2 = n1 + 1 + cd.mid.length;
    all = mk(pre, 0).concat([gl(1, n1, 0)], mk(cd.mid, n1 + 1), [gl(2, n2, cd.dMid)], mk(cd.post, n2 + 1));
  }
  const ex = card === 0 ? c.exampleA : c.exampleB;
  const keys = ['.', '(', ')', '"', '=', '[', ']', ';', '+'];
  const okRows = ok && tr ? s8Rows(card, tr, P, lang, false) : null;
  const rows = tbl || okRows;
  const tblNode = rows ? <PickTable rows={rows.filter((x) => !x.hidden)} /> : null;
  const tblHid = rows && rows.some((x) => x.hidden) ? <PickTable rows={rows.filter((x) => x.hidden)} title={UI.hiddenRows} /> : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-own j13-own j27-s8 j29-s7 j32-s8' + (tr ? '' : ' is-norun')} left={<>
          <div className="j7-evs" translate="no">
            {S8_CARDS.map((x, i) => (
              <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickCard(i)} className={'j7-ev' + (card === i ? ' is-on' : '')}>{pick(c.cards[i])}</button>
            ))}
          </div>
          <Goal text={c.cardGoal[card]} />
          <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
          <KzCode key={'k' + card} lines={all} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={shown || []} tr={tr} A={A} /> : null}
          {tblNode}
          {tblHid}
          {note ? <div className="j29-note">{pick(note)}</div> : null}
          {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(ex)} /> : null}
        </>} right={<PageSide9 P={P} A={AA} live={ok && card === 1 ? LIVE_ON : null} />} />
        {!ok ? <KeyRow keys={keys} ty={tys[act]} canTap={canTap} onCheck={run} ready={ty1.val.trim().length >= 8 && ty2.val.trim().length >= 8} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E1 · ACHIEVEMENT: программа ученика (или список команды Коди); плашки; мост к следующему уроку ────────────────────────────────────────────────
const E1_ROLES = { create: '#7C3AED', text: '#FA4F28', append: '#0FA38E', one: '#B45309' };
const kodiProg = (l) => [namesL(l), 'let team = document.querySelector("#team");', FOR32, '  let li = document.createElement("li");', '  li.textContent = names[i];', '  team.append(li);', '}'];
function j18Prog(store, l) {
  const pr = store.get('j18Prog');
  if (pr && pr.code) return { prog: pr.code, card: pr.card || 0, mine: true };
  return { prog: kodiProg(l), card: 0, mine: false };
}
function E1({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e1;
  const store = useStore();
  const PM = useLessonPages();
  const base = j18Prog(store, lang);
  const cd = S8_CARDS[base.card];
  const P = PM[cd.pg];
  const say = c.say;
  const seq = [['riddle', say.riddle], ['create', say.create], ['text', say.text], ['append', say.append], ['one', say.one], [base.mine ? 'own' : 'ownKodi', base.mine ? say.own : say.ownKodi], ['bridge', say.bridge]];
  const [speaker, , spoken] = useVoice(seq.map((x, i) => ({ text: x[1], pose: i === seq.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const hit = seq.find((x) => x[1] === speaker.text);
  const curK = hit ? hit[0] : null;
  const prog = base.prog;
  const tr = useMemo(() => runSer(prog, P, cd.spec), [prog.join('|'), P, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const [again, setAgain] = useState(0);
  useEffect(() => { if (curK === 'own' || curK === 'ownKodi') setAgain((x) => x + 1); }, [curK]);
  const A = useDomAnim9(tr, again, 500, 200, prog);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j13 j13-end j14b j14b-end j27 j27-end j32-end">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' || curK === 'ownKodi' ? ' is-on' : '')}>
              <KzCode lines={codeLines(prog, A)} cls="kz-code-sm j1-js j1-num" />
            </div>
            <PageSide9 P={P} A={A} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E1_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'create') ? ' is-on' : '')} style={{ '--jc': E1_ROLES[k] }}>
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
  { id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: ({ p }) => <Show32 p={p} id="s2" d={S2_D} /> },
  { id: 's3', code: 'PREDICT', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: ({ p }) => <Show32 p={p} id="s4" d={S4_D} /> },
  { id: 's5', code: 'LEVEL-1', Comp: S5 },
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'CHECK', Comp: S7 },
  { id: 's8', code: 'TRANSFER', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
function lessonArtifact(store) {
  const pr = store.get('j18Prog');
  return pr && pr.code ? { type: 'js-create-element', code: pr.code.join('\n') } : null;
}
