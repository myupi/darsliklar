// ── Урок 34 · экраны S6 (найди и почини), S7 (своя программа с forEach), E2, реестр ────────────────────────────────────────────────────────
const repAt = (arr, i, v) => arr.map((x, k) => (k === i ? v : x));
function s6Rounds(l) {
  const base = C_ADD(l);
  const line = (code, kx, ln) => ({ k: kx, code, line: ln });
  const chat = (v) => ['let spams = ' + v + ';', 'function hide(msg) {', '  msg.remove();', '}', 'spams.forEach(hide);'];
  return [
    { bug: 7, pg: 'players0', mode: 'li', wrong: () => 'msgOk', code: repAt(base, 7, 'names.forEach(addLi());'), want: three(l),
      fixes: [line(repAt(base, 7, 'names.forEach(addLi);'), 'ok', 'names.forEach(addLi);'), line(repAt(base, 7, 'names.forEach("addLi");'), 'str', 'names.forEach("addLi");'), line(repAt(base, 7, 'names.forEach(addLi(names));'), 'arg', 'names.forEach(addLi(names));')] },
    { bug: 4, pg: 'players0', mode: 'li', wrong: () => 'msgOk2', code: repAt(base, 4, '  li.textContent = names;'), want: three(l),
      fixes: [line(repAt(base, 4, '  li.textContent = player;'), 'ok', 'li.textContent = player;'), line(repAt(base, 4, '  li.textContent = names[i];'), 'i', 'li.textContent = names[i];'), line(repAt(base, 4, '  li.textContent = names[0];'), 'zero', 'li.textContent = names[0];')] },
    { bug: 0, pg: 'cChat', mode: 'ev', wrong: (i) => (i === 4 ? 'msgBelow' : 'msgOk'), code: chat('document.querySelector(".spam")'), want: [O('kodiHi', l), O('aliHow', l)],
      fixes: [line(chat('document.querySelectorAll(".spam")'), 'ok', 'let spams = document.querySelectorAll(".spam");'), line(chat('document.querySelectorAll("spam")'), 'tag', 'let spams = document.querySelectorAll("spam");'), line(chat('document.querySelectorAll("#spam")'), 'id', 'let spams = document.querySelectorAll("#spam");')] }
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
  const P = PM[R.pg];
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
    log({ screenId: 's6', type: 'fix-foreach', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
  const lines = codeLines(code, fix != null ? A : A0, (i) => ({
    cls: (fix == null && i === BUG && found ? ' is-hl j6-picked' : '') + (fix == null && bad === i ? ' is-bad' : '') + (fix == null && lad.lv >= 3 && !found && !okR && i === BUG ? ' is-hl' : ''),
    onTap: canTap && !solved && !okR ? () => (fix != null ? backToCode() : tapLine(i)) : null, disabled: !canTap || okR
  }));
  const ask = found && !okR ? c.askFix : c.ask;
  const rows = callRows(pick, tr, P, R.mode);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j7-fix j13-fix j27-s7 j29-s6 j32-s7 j33-s6 j19-s6 j27-r' + r} left={<>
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
          {rows.length && (fix != null || r !== 0) ? <CallTable rows={rows} /> : null}
        </>} right={<PageSide10 P={P} A={A0} />} />
      </Sheet>
    </StageB>
  );
}

// ── S7 · TRANSFER «Своя программа»: карточка → два поля (функция для одного элемента и forEach); видимый запуск и скрытая страница ─────────────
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
const pressStates = (T, P) => (T.clicks5 || []).filter((x) => x.kind7 === 'press').map((x) => liAt(T, x.st1, P.ix.list));
const teamLet = (names) => 'let team = [' + names.map((x) => '"' + x + '"').join(', ') + '];';
const S7_CARDS = [
  { key: 'team', pg: 'team0', pg2: 'team0', act: false, press: false,
    names: (l, h) => (h ? [O('sardor', l), O('ali', l), O('kodi', l), O('vali', l)] : [O('ali', l), O('madina', l), O('kodi', l)]),
    seq: (l, h) => [{ t: [teamLet(S7_CARDS[0].names(l, h)), 'let list = document.querySelector("#team");'] }, { g: 1, d: 0 }, { g: 2, d: 0 }],
    want: (l) => [S7_CARDS[0].names(l, false)], wantH: (l) => [S7_CARDS[0].names(l, true)] },
  { key: 'spam', pg: 'cChat', pg2: 'cChat2', act: false, press: false,
    seq: () => [{ g: 1, d: 0 }, { g: 2, d: 0 }],
    want: (l) => [[O('kodiHi', l), O('aliHow', l)]], wantH: (l) => [[O('kodiHi', l), O('aliHow', l)]] },
  { key: 'mark', pg: 'mark3', pg2: 'mark5', act: true, press: true,
    seq: () => [{ t: [Q_BTN] }, { g: 1, d: 0 }, { t: ['function markAll() {'] }, { g: 2, d: 1 }, { t: ['}', 'btn.addEventListener("click", markAll);'] }],
    want: (l) => [three(l)], wantH: (l) => [five(l)] }
];
function s7Code(ci, r1, r2, l, h) {
  const out = [];
  S7_CARDS[ci].seq(l, h).forEach((x) => {
    if (x.t) { x.t.forEach((t) => out.push(t)); return; }
    fmtBody(x.g === 1 ? r1 : r2).forEach((t) => out.push('  '.repeat(x.d) + t));
  });
  return out;
}
const s7Spec = (ci) => (S7_CARDS[ci].press ? PRESS(1) : []);
const s7States = (ci, T, P) => (S7_CARDS[ci].press ? pressStates(T, P) : [liOf(T, P.ix.list)]);
const isAct = (x) => x.cls.indexOf('active') >= 0;
const s7Same = (ci, got, want) => got.length === want.length && got.every((g, i) => sameArr(texts(g), want[i]) && (!S7_CARDS[ci].act || g.every(isAct)));
function s7Rows(ci, T, P, l, hid, pick) {
  const cd = S7_CARDS[ci];
  const want = hid ? cd.wantH(l) : cd.want(l);
  const got = s7States(ci, T, P);
  return want.map((w, i) => ({
    v: <span>{pick(cd.press ? UI.pressed : UI.runRow)}</span>,
    want: w.join(' · ') + (cd.act ? ' (active)' : ''), got: got[i] ? fmtLi(got[i]) : '—',
    ok: !!got[i] && s7Same(ci, [got[i]], [w]), hidden: hid
  }));
}
function feArg(s) {
  const m = /\.forEach\s*\(/i.exec(s);
  if (!m) return null;
  let i = m.index + m[0].length, d = 1, o = '';
  for (; i < s.length; i += 1) { const ch = s[i]; if (ch === '(') d += 1; else if (ch === ')') { d -= 1; if (d === 0) break; } o += ch; }
  return o.trim();
}
const paramOf = (r1) => { const m = /function\s*[\w$]*\s*\(\s*([\w$]+)/.exec(r1) || /\(?\s*([\w$]+)\s*\)?\s*=>/.exec(r1); return m ? m[1] : null; };
function s7Check(ci, r1, r2, l, PM, pick) {
  const cd = S7_CARDS[ci];
  const M = C.s7.msgs;
  const P = PM[cd.pg], P2 = PM[cd.pg2];
  const flags = { a: false, b: false, c: false, d: false };
  const spec = s7Spec(ci);
  const code = s7Code(ci, r1, r2, l, false);
  const res = (m, tr, ex) => Object.assign({ m, code: tr ? code : null, tr: tr || null, flags }, ex || {});
  if (!r1 && !r2) return { m: M.emptyAll34, empty: 1, flags };
  if (!r1) return { m: M.emptyFn34, empty: 1, flags };
  if (!r2) return { m: M.emptyEach34, empty: 1, flags };
  const both = r1 + ' ' + r2;
  if (CYR.test(noQ(both))) return res(M.cyrJs);
  if (/(querySelector|querySelectorAll)\(\s*(["'`])[^"'`]*[Ѐ-ӿ]/.test(both)) return res(M.cyrSel);
  if (!/function|=>/.test(r1)) return res(M.noFunc34);
  if (!/foreach/i.test(both)) return res(M.noForEach34);
  flags.a = true;
  const T = runSer(code, P, spec);
  const joined = code.join(' ');
  const calls = callRows(pick, T, P, cd.key === 'spam' ? 'ev' : 'li');
  const rowsV = s7Rows(ci, T, P, l, false, pick);
  const ex = { rows: rowsV, calls };
  if (T.syn) return res(M.syntax8, T);
  flags.b = calls.length > 0;
  const er = errOf(T);
  if (er) {
    const t = er.text;
    const nm = /([\w$]+) is not defined/.exec(t);
    if (nm) {
      const w = nm[1], par = paramOf(r1);
      if (w === 'i') return res(M.noI34, T);
      if (par && w === par) return res(M.paramOut7, T);
      const fns = []; joined.replace(/function\s+([\w$]+)|let\s+([\w$]+)\s*=\s*(?:\(|[\w$]+\s*=>)/g, (x, a, b) => { fns.push(a || b); return x; });
      if (fns.some((f) => f && f.toLowerCase() === w.toLowerCase() && f !== w)) return res(M.caseFn7, T);
      return res(M.name27, T);
    }
    const fm = /\.(\w+) is not a function/.exec(t);
    if (fm && fm[1].toLowerCase() === 'foreach' && fm[1] !== 'forEach') return res(M.caseFE, T);
    if (fm && fm[1].toLowerCase() === 'remove' && fm[1] !== 'remove') return res(M.caseRemove, T);
    if (fm && fm[1] === 'forEach') {
      const ob = /([\w$]+)\.forEach is not a function/.exec(t);
      if (ob && new RegExp('let\\s+' + reEsc(ob[1]) + '\\s*=\\s*document\\.querySelector\\(').test(joined)) return res(M.oneEl34, T);
      return res(M.noMethod7, T);
    }
    if (fm && fm[1] === 'remove') {
      const ob = /([\w$]+)\.remove is not a function/.exec(t);
      if (ob && new RegExp('let\\s+' + reEsc(ob[1]) + '\\s*=\\s*document\\.querySelectorAll\\(').test(joined)) return res(M.listCmd7, T);
    }
    const a0 = feArg(r2);
    if (a0 && /Cannot read properties of undefined/.test(t) && /^[\w$.]+\s*\(.*\)$/.test(a0) && !/=>|^function/.test(a0)) return res(M.called34, T);
    if (/Cannot read properties of (null|undefined)/.test(t)) return res(/reading 'forEach'/.test(t) ? M.nullSel34 : /reading 'remove'/.test(t) ? M.nobody33 : M.other8, T);
    if (/TypeError/.test(t) || /is not a function/.test(t)) {
      const a = feArg(r2);
      if (a != null) {
        if (/^["'`]/.test(a)) return res(M.strFn34, T);
        if (/^[\w$.]+\s*\(.*\)$/.test(a) && !/=>|^function/.test(a)) return res(M.called34, T);
        if (new RegExp('let\\s+' + reEsc(a) + '\\s*=').test(joined)) return res(M.arrArg, T);
      }
    }
    return res(M.other8, T);
  }
  const got = s7States(ci, T, P);
  const want = cd.want(l);
  const gotAll = got.length ? texts(got[0]) : [];
  if (s7Same(ci, got, want)) {
    flags.c = true;
    if (!/\.forEach\s*\(/.test(joined)) return res(M.noForEachOk34, T, ex);
    const code2 = s7Code(ci, r1, r2, l, true);
    const HT = runSer(code2, P2, s7Spec(ci));
    const gotH = s7States(ci, HT, P2);
    const rowsAll = rowsV.concat(s7Rows(ci, HT, P2, l, true, pick));
    const callsH = callRows(pick, HT, P2, cd.key === 'spam' ? 'ev' : 'li');
    if (HT.syn || errOf(HT) || !s7Same(ci, gotH, cd.wantH(l))) {
      const visible = ci === 0 ? cd.names(l, false) : ci === 2 ? three(l) : [O('kodiHi', l), O('aliHow', l), O('spam1', l), O('spam2', l)];
      const lit = visible.some((x) => new RegExp('(["\'`])' + reEsc(x) + '\\1').test(both));
      if (lit || /\[\s*[012]\s*\]/.test(both)) return res(M.byHand34, T, { rows: rowsAll, calls, callsH, hiddenFail: true });
      return res(M.hidden33, T, { rows: rowsAll, calls, callsH, hiddenFail: true });
    }
    flags.d = true;
    return res(null, T, { flags: { all: true }, rows: rowsAll, calls, okChild: ci === 1 && /removeChild/.test(joined) });
  }
  const fe = joined.split('\n').length && code.findIndex((x) => /\.forEach\s*\(/.test(x));
  const feLine = fe >= 0 ? code[fe] : '';
  if (!calls.length) {
    if (ci !== 2 && /^\s+/.test(feLine)) return res(M.insideFn34, T, ex);
    return res(M.emptyList34, T, ex);
  }
  if (ci === 1 && /\.remove\b(?!\s*\()/.test(r1)) return res(M.noParens7, T, ex);
  if (ci === 2 && /classList\.add\b(?!\s*\()/.test(r1)) return res(M.noParens7, T, ex);
  if (ci === 0) {
    const arr = cd.names(l, false);
    if (gotAll.some((x) => x === arr.join(',') || x.indexOf(',') >= 0)) return res(M.textArr7, T, ex);
    if (gotAll.length > 1 && gotAll.every((x) => x === gotAll[0])) return res(M.sameText34, T, ex);
    return res(M.table34, T, ex);
  }
  if (ci === 2) {
    const g0 = got[0] || [];
    if (g0.filter(isAct).length === 1) return res(M.firstOnly7, T, ex);
    return res(M.table34, T, ex);
  }
  const g1 = got[0] ? texts(got[0]) : [];
  const spams = [O('spam1', l), O('spam2', l)];
  const goneSp = spams.filter((x) => g1.indexOf(x) < 0).length;
  if (goneSp === 1 && want[0].every((x) => g1.indexOf(x) >= 0)) return res(M.firstOnly7, T, ex);
  if (/classList/.test(r1)) return res(M.cls7, T, ex);
  if (want[0].some((x) => g1.indexOf(x) < 0)) return res(M.wrongOut7, T, ex);
  return res(M.table34, T, ex);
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
  const pr0 = solved ? store.get('j19Prog') : null;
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
  const [tr, setTr] = useState(() => (pr0 ? runSer(pr0.code, PM[S7_CARDS[pr0.card].pg], s7Spec(pr0.card)) : null));
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [runN, setRunN] = useState(0);
  const [tbl, setTbl] = useState(null);
  const [calls, setCalls] = useState(null);
  const [callsH, setCallsH] = useState(null);
  const [note, setNote] = useState(null);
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
    setCard(i); setShown(null); setTr(null); setTbl(null); setCalls(null); setCallsH(null); setNote(null); T.setMsg(null); setFlags(null);
  };
  const tmOk = useRef(null);
  useEffect(() => () => clearTimeout(tmOk.current), []);
  const run = () => {
    if (!canTap || ok) return;
    const res = s7Check(card, stripSemi(ty1.val), stripSemi(ty2.val), lang, PM, pick);
    setFlags(res.flags || null);
    if (res.hiddenFail) hiddenFail.current = true;
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    setTbl(res.rows || null); setCalls(res.calls || null); setCallsH(res.callsH || null);
    if (res.empty) { emp.current += 1; T.setMsg(zwN(res.m, emp.current)); sayNow(res.m, 'think'); return; }
    if (res.m) { missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true); setNote(res.okChild ? c.okRemoveChild : null);
    const codeS = res.code;
    store.set('j19Prog', { card, code: codeS });
    put({ done: true });
    const h = helpOf(hm, third.current, misses);
    log(T.logRec('s7', 'own-foreach', Object.assign({ correct: !third.current, card: cd.key, ownForEach: { card: cd.key, code: codeS.join('\n') }, hiddenFail: hiddenFail.current, artifact: { type: 'js-foreach', code: codeS.join('\n') } }, h, { solved: solvedOf(h) })));
    tmOk.current = setTimeout(() => sayNow(c.ok, 'cheer'), domMs2(res.tr, 300, 100));
  };
  const enter = (j) => {
    const nx = [1, 2].map((x) => ((j - 1 + x) % 2) + 1).find((x) => !tys[x].val.trim());
    if (!nx) { run(); return; }
    setAct(nx); const el = tys[nx].inputRef.current; if (el) el.focus();
  };
  const ph = c.ph[card];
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
    all = [];
    cd.seq(lang, false).forEach((x) => {
      if (x.t) { x.t.forEach((t) => all.push(codeLine('l' + all.length, jsParts(t), { d: indOf(t), cls: 'j1-line' }))); return; }
      all.push(codeLine('l' + all.length, [<span key={'gw' + x.g} className="j10-gw">{gapF(x.g)}</span>], { d: x.d, cls: 'is-hl j1-line' }));
    });
  }
  const keys = ['.', '(', ')', '"', '=', '>', '{', '}', ';'];
  const okRows = ok && tr ? s7Rows(card, tr, P, lang, false, pick) : null;
  const rows = tbl || okRows;
  const okCalls = ok && tr ? callRows(pick, tr, P, cd.key === 'spam' ? 'ev' : 'li') : null;
  const callsNow = calls || okCalls;
  const tblNode = rows && rows.some((x) => !x.hidden) ? <PickTable rows={rows.filter((x) => !x.hidden)} /> : null;
  const tblHid = rows && rows.some((x) => x.hidden) ? <PickTable rows={rows.filter((x) => x.hidden)} title={UI.hiddenRows} /> : null;
  const ready = ty1.val.trim().length >= 6 && ty2.val.trim().length >= 6;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-own j13-own j27-s8 j29-s7 j32-s8 j33-s7 j19-s7' + (tr ? '' : ' is-norun')} left={<>
          <div className="j7-evs" translate="no">
            {S7_CARDS.map((x, i) => (
              <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickCard(i)} className={'j7-ev' + (card === i ? ' is-on' : '')}>{pick(c.cards[i])}</button>
            ))}
          </div>
          <Goal text={c.cardGoal[card]} />
          <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
          <KzCode key={'k' + card} lines={all} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={shown || []} tr={tr} A={A} /> : null}
          {callsNow && callsNow.length ? <CallTable rows={callsNow} /> : null}
          {tblNode}
          {tblHid}
          {callsH && callsH.length ? <CallTable rows={callsH} title={UI.hiddenRows} /> : null}
          {note ? <div className="j29-note">{pick(note)}</div> : null}
          {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example)} /> : null}
        </>} right={<PageSide10 P={P} A={AA} live={ok && card < 2 ? LIVE_ON : null} />} />
        {!ok ? <KeyRow keys={keys} ty={tys[act]} canTap={canTap} onCheck={run} ready={ready} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E2 · ACHIEVEMENT: программа ученика (или спам-фильтр Коди); код прошлого урока рядом; мост к следующему уроку ──────────────────────────────
const E2_ROLES = { each: '#7C3AED', param: '#FA4F28', noParens: '#0FA38E', lists: '#B45309' };
const kodiProg = () => ['function hide(msg) {', '  msg.remove();', '}', 'let spams = document.querySelectorAll(".spam");', 'spams.forEach(hide);'];
function j19Prog(store) {
  const pr = store.get('j19Prog');
  if (pr && pr.code) return { prog: pr.code, card: pr.card || 0, mine: true };
  return { prog: kodiProg(), card: 1, mine: false };
}
function E2({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e2;
  const store = useStore();
  const PM = useLessonPages();
  const base = j19Prog(store);
  const prev = store.get('j18bProg');
  const hasPrev = !!(prev && prev.code);
  const cd = S7_CARDS[base.card];
  const P = PM[cd.pg];
  const say = c.say;
  const seq = [['riddle', say.riddle], ['each', say.each], ['param', say.param], ['noParens', say.noParens], ['lists', say.lists]]
    .concat(hasPrev ? [['then', say.then]] : [])
    .concat([[base.mine ? 'own' : 'ownKodi', base.mine ? say.own : say.ownKodi], ['bridge', say.bridge]]);
  const [speaker, , spoken] = useVoice(seq.map((x, i) => ({ text: x[1], pose: i === seq.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const hit = seq.find((x) => x[1] === speaker.text);
  const curK = hit ? hit[0] : null;
  const prog = base.prog;
  const tr = useMemo(() => runSer(prog, P, s7Spec(base.card)), [prog.join('|'), P, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const [again, setAgain] = useState(0);
  useEffect(() => { if (curK === 'own' || curK === 'ownKodi') setAgain((x) => x + 1); }, [curK]);
  const A = useDomAnim10(tr, again, 500, 200, prog);
  const then = curK === 'then';
  const roleOn = (k) => curK === k || (curK === 'riddle' && k === 'lists');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className={'kz-scene j1-scene j1-end j7-end j9 j9m j13 j13-end j14b j14b-end j27 j27-end j32-end j33-end j19-end' + (then ? ' is-then' : '')}>
          <div className="j1-endpair">
            {then ? (
              <div className="j19-prev">
                <span className="j19-cap">{pick(UI.prevLesson)}</span>
                <KzCode lines={codeLines(prev.code)} cls="kz-code-sm j1-js j1-num" />
              </div>
            ) : null}
            <div className={'j4-endcode' + (curK === 'own' || curK === 'ownKodi' || then ? ' is-on' : '')}>
              {then ? <span className="j19-cap">{pick(UI.thisLesson)}</span> : null}
              <KzCode lines={codeLines(prog, then ? null : A)} cls="kz-code-sm j1-js j1-num" />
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
  { id: 's3', code: 'SHOW', Comp: ({ p }) => <ShowF p={p} id="s3" d={S3_D} /> },
  { id: 's4', code: 'LEVEL-1', Comp: S4 },
  { id: 's5', code: 'LEVEL-2', Comp: S5 },
  { id: 's6', code: 'CHECK', Comp: S6 },
  { id: 's7', code: 'TRANSFER', Comp: S7 },
  { id: 'e2', code: 'ACHIEVEMENT', Comp: E2 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
function lessonArtifact(store) {
  const pr = store.get('j19Prog');
  return pr && pr.code ? { type: 'js-foreach', code: pr.code.join('\n') } : null;
}
