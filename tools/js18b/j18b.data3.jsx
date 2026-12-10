// ── Урок 33 · экраны S6 (найди и почини), S7 (своя кнопка), E2, реестр ──────────────────────────────────────────────────────────────────────
// ── S6 · CHECK «Найди и почини»: строка → три исправления → запуск; страница и Elements показывают поломку без красного ────────────────────────
function s6Rounds(l) {
  const m = O('madina', l), v = O('vali', l), s = O('sardor', l);
  const line = (code, kx, ln) => ({ k: kx, code, line: ln });
  const r1 = (x) => [Q_LIST, Q_VALI, x];
  const afterFn = [Q_BTN, 'function out() {', '  items[items.length - 1].remove();', '}', 'let items = document.querySelectorAll("li");', 'btn.addEventListener("click", out);'];
  return [
    { bug: 2, pg: 'players', wrong: () => 'msgOk', code: r1('list.remove(vali);'), want: [[m, s]],
      fixes: [line(r1('vali.remove();'), 'ok', 'vali.remove();'), line(r1('list.remove();'), 'list', 'list.remove();'), line(r1('vali.classList.remove();'), 'cls', 'vali.classList.remove();')] },
    { bug: 1, pg: 'out', spec: PRESS(2), wrong: (i) => (i === 3 ? 'msgOk4' : 'msgOk'), code: C_OUT_STALE, want: [[m, v], [m]],
      fixes: [{ k: 'ok', code: C_OUT, label: C.s6.moveIn }, { k: 'after', code: afterFn, label: C.s6.moveAfter }, line(C_OUT_STALE.map((x, i) => (i === 1 ? 'let items = document.querySelectorAll("ul");' : x)), 'ul', 'let items = document.querySelectorAll("ul");')] },
    { bug: 1, pg: 'players', wrong: () => 'msgOk', code: [Q_VALI, 'vali.remove;'], want: [[m, s]],
      fixes: [line([Q_VALI, 'vali.remove();'], 'ok', 'vali.remove();'), line([Q_VALI, 'vali.Remove();'], 'case', 'vali.Remove();'), line(['let vali = document.querySelector("#vali");', 'remove(vali);'], 'bare', 'remove(vali);')] }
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
  const spec = R.spec || [];
  const tr = useMemo(() => runSer(code, P, spec), [code.join('|'), P]); // eslint-disable-line react-hooks/exhaustive-deps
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
    log({ screenId: 's6', type: 'fix-remove', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
    const ms = domMs2(runSer(f.code, P, spec), 300, 100);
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
  const rows = fix != null ? (R.spec ? clickRows(pick, tr, P, R.want.map(wl), {}) : [runRow(pick, tr, P, wl(R.want[0]))]) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j7-fix j13-fix j27-s7 j29-s6 j32-s7 j33-s6 j27-r' + r} left={<>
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
        </>} right={<PageSide10 P={P} A={A0} />} />
      </Sheet>
    </StageB>
  );
}

// ── S7 · TRANSFER «Своя кнопка»: карточка → поля; проверка — видимая серия и скрытая страница; образца нет до третьей ступени ───────────────────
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
const typedSpec = (names) => { const o = []; names.forEach((nm, i) => { o.push({ tap: true }); if (i > 0) o.push({ erase: names[i - 1].length }); o.push({ type: nm }); o.push({ press: true }); }); return o; };
const taskTexts = (l) => [O('task1', l), O('task2', l), O('task3', l)];
const actSpec = (P, acts) => acts.map((a) => ({ press: a === 'u' ? P.ix.btn2 : true }));
const phIx = (card, j) => (card === 0 ? 0 : card === 1 ? 1 : j + 1);
const S7_CARDS = [
  { key: 'out', pg: 'cOut', pg2: 'cOut5', fields: 1,
    seq: () => [{ t: ['let nameInp = document.querySelector("#name");', Q_BTN, 'function out() {', '  let items = document.querySelectorAll("li");', '  for (let i = 0; i < items.length; i++) {'] }, { g: 1, d: 2 }, { t: ['  }', '}', 'btn.addEventListener("click", out);'] }],
    spec: (l) => typedSpec([O('vali', l), 'Kodi']), hspec: (l) => typedSpec([O('h4a', l), O('madina', l)]),
    want: (l) => [[O('madina', l), O('sardor', l)], [O('madina', l), O('sardor', l)]], wantH: (l) => [[O('madina', l), O('vali', l), O('sardor', l), O('h4b', l)], [O('vali', l), O('sardor', l), O('h4b', l)]],
    labels: (l) => [O('vali', l), 'Kodi'], labelsH: (l) => [O('h4a', l), O('madina', l)] },
  { key: 'undo', pg: 'cTasks', pg2: 'cTasks', fields: 2,
    seq: () => [{ t: ['let list = document.querySelector("#tasks");', 'let doneBtn = document.querySelector("#done");', 'let undoBtn = document.querySelector("#undo");', 'let last = null;', 'function done() {'] }, { g: 1, d: 1 }, { t: ['}', 'function undo() {'] }, { g: 2, d: 1 }, { t: ['}', 'doneBtn.addEventListener("click", done);', 'undoBtn.addEventListener("click", undo);'] }],
    spec: (l, P) => actSpec(P, ['d', 'd', 'u']), hspec: (l, P) => actSpec(P, ['d', 'u', 'd', 'd', 'u']),
    want: (l) => { const [a, b, k] = taskTexts(l); return [[b, k], [k], [k, b]]; },
    wantH: (l) => { const [a, b, k] = taskTexts(l); return [[b, k], [b, k, a], [k, a], [a], [a, k]]; },
    labels: (l) => [O('doneBtn', l), O('doneBtn', l), O('undoBtn', l)], labelsH: (l) => [O('doneBtn', l), O('undoBtn', l), O('doneBtn', l), O('doneBtn', l), O('undoBtn', l)] },
  { key: 'spam', pg: 'cChat', pg2: 'cChat2', fields: 2,
    seq: () => [{ g: 1, d: 0 }, { g: 2, d: 0 }],
    spec: () => [], hspec: () => [],
    want: (l) => [[O('kodiHi', l), O('aliHow', l)]], wantH: (l) => [[O('kodiHi', l), O('aliHow', l)]],
    labels: () => [''], labelsH: () => [''] }
];
function s7Code(ci, r1, r2, l) {
  const out = [];
  S7_CARDS[ci].seq(l).forEach((x) => {
    if (x.t) { x.t.forEach((t) => out.push(t)); return; }
    fmtBody(x.g === 1 ? r1 : r2).forEach((t) => out.push('  '.repeat(x.d) + t));
  });
  return out;
}
const pressStates = (T, P) => (T.clicks5 || []).filter((x) => x.kind7 === 'press').map((x) => liAt(T, x.st1, P.ix.list));
// Состояния после действий: у карточки без нажатий — одна запись, итог страницы.
const statesOf = (ci, T, P) => (ci === 2 ? [liOf(T, P.ix.list)] : pressStates(T, P));
const sameStates = (got, want) => got.length === want.length && got.every((g, i) => sameArr(texts(g), want[i]));
function s7Rows(ci, T, P, l, hid, pick) {
  const cd = S7_CARDS[ci];
  const want = hid ? cd.wantH(l) : cd.want(l);
  const got = statesOf(ci, T, P);
  const labs = hid ? cd.labelsH(l) : cd.labels(l);
  return want.map((w, i) => ({
    v: <span>{ci === 0 ? pick(UI.inField) + ': «' + labs[i] + '» · ' + pick(UI.pressed) : ci === 1 ? pick(UI.pressed) + ': «' + labs[i] + '»' : pick(UI.runRow)}</span>,
    want: w.length ? w.join(' · ') : '—', got: got[i] ? (got[i].map((x) => x.text).join(' · ') || '—') : '—',
    ok: !!got[i] && sameArr(texts(got[i]), w), hidden: hid
  }));
}
function s7Check(ci, r1, r2, l, PM, pick) {
  const cd = S7_CARDS[ci];
  const M = C.s7.msgs;
  const P = PM[cd.pg], P2 = PM[cd.pg2];
  const flags = { a: false, b: false, c: false, d: false };
  const code = s7Code(ci, r1, r2, l);
  const res = (m, tr, ex) => Object.assign({ m, code: tr ? code : null, tr: tr || null, flags }, ex || {});
  if (ci === 0 && !r1) return { m: M.emptyOut, empty: 1, flags };
  if (ci === 1 && !r1) return { m: M.emptyDone, empty: 1, flags };
  if (ci === 1 && !r2) return { m: M.emptyUndo, empty: 1, flags };
  if (ci === 2 && !r1 && !r2) return { m: M.emptySpam, empty: 1, flags };
  const both = r1 + ' ' + r2;
  if (CYR.test(noQ(both))) return res(M.cyrJs);
  if (/(querySelector|querySelectorAll)\(\s*(["'`])[^"'`]*[Ѐ-ӿ]/.test(both)) return res(M.cyrSel);
  if (!/remove/i.test(both)) return res(/(innerHTML|textContent)\s*=\s*(""|'')/.test(both) ? M.innerEmpty33 : M.noRemove);
  flags.a = true;
  if (ci === 0) {
    const cond = /\bif\s*\(([^)]*)\)/.exec(r1);
    if (cond && /(^|[^=!<>])=([^=]|$)/.test(cond[1].replace(/===|==|!==|!=|<=|>=/g, ''))) return res(M.assign);
  }
  const T = runSer(code, P, cd.spec(l, P));
  const joined = code.join(' ');
  if (T.syn) return res(M.syntax8, T);
  const er = errOf(T);
  if (er) {
    const t = er.text;
    const atClick = er.st >= n0(T);
    if (/is not defined/.test(t)) return res(M.name27, T);
    if (/Cannot access .* before initialization/.test(t)) return res(M.other8, T);
    const fm = /\.(\w+) is not a function/.exec(t);
    if (fm && fm[1].toLowerCase() === 'remove' && fm[1] !== 'remove') return res(M.caseRemove, T);
    if (fm && fm[1].toLowerCase() === 'append' && fm[1] !== 'append') return res(M.caseAppend, T);
    if (/Cannot read properties of (null|undefined)/.test(t) && /reading 'remove'/.test(t)) return res(M.nobody33, T);
    if (fm && fm[1] === 'remove') {
      const names = []; joined.replace(/let\s+([\w$]+)\s*=\s*document\.querySelectorAll/g, (x, n) => { names.push(n); return x; });
      const ob = /([\w$]+)\.remove is not a function/.exec(t);
      if (ob && names.indexOf(ob[1]) >= 0) return res(M.wholeList33, T);
    }
    if (/NotFoundError/.test(t)) return res(M.notChild33, T);
    if (/HierarchyRequestError/.test(t)) return res(M.hier8, T);
    return res(atClick ? M.clickType : M.other8, T);
  }
  const got = statesOf(ci, T, P);
  const want = cd.want(l);
  const rowsV = s7Rows(ci, T, P, l, false, pick);
  const ex = { rows: rowsV };
  flags.b = got.length > 0;
  if (sameStates(got, want)) {
    flags.c = true;
    const HT = runSer(code, P2, cd.hspec(l, P2));
    const gotH = statesOf(ci, HT, P2);
    const wantH = cd.wantH(l);
    const rowsAll = rowsV.concat(s7Rows(ci, HT, P2, l, true, pick));
    if (HT.syn || errOf(HT) || !sameStates(gotH, wantH)) {
      if (ci === 0 && new RegExp('(["\'`])' + reEsc(O('vali', l)) + '\\1').test(r1)) return res(M.byHand33, T, { rows: rowsAll, hiddenFail: true });
      return res(M.hidden33, T, { rows: rowsAll, hiddenFail: true });
    }
    flags.d = true;
    return res(null, T, { flags: { all: true }, rows: rowsAll, okChild: /removeChild/.test(joined) });
  }
  if (ci === 0) {
    const initial = [O('madina', l), O('vali', l), O('sardor', l)];
    const g0 = got[0] ? texts(got[0]) : null;
    if (g0 && sameArr(g0, initial)) return res(M.noMatch33, T, ex);
    if (g0 && g0.length <= 1) return res(M.allGone33, T, ex);
    if (got[1] && got[0] && !sameArr(texts(got[1]), texts(got[0])) && sameArr(g0, want[0])) return res(M.wrongOut33, T, ex);
    return res(M.table33, T, ex);
  }
  if (ci === 1) {
    const [a, b, k] = taskTexts(l);
    const d1 = got[0] ? texts(got[0]) : [], d2 = got[1] ? texts(got[1]) : [], u = got[2] ? texts(got[2]) : [];
    if (sameArr(d1, [b, k]) && sameArr(d2, [k]) && got[2]) {
      const hasNull = u.indexOf('null') >= 0;
      if (hasNull && /(let|const)\s+last\b/.test(r1)) return res(M.localLast, T, ex);
      if (hasNull) return res(M.nullBack33, T, ex);
      if (sameArr(u, [k]) && !/querySelector/.test(r2)) return res(M.noBack33, T, ex);
      if (/querySelector/.test(r2) && u.indexOf(b) < 0) return res(M.moveNotBack33, T, ex);
      if (u.indexOf(b) >= 0 && !sameArr(u, [k, b])) return res(M.backNotLast, T, ex);
    }
    void a;
    return res(M.table33, T, ex);
  }
  const g = got[0] ? texts(got[0]) : [];
  if (!onPage(T, P.ix.list)) return res(M.chatGone, T, ex);
  if (want[0].some((x) => g.indexOf(x) < 0)) return res(M.wrongMsg, T, ex);
  if (g.some((x) => want[0].indexOf(x) < 0)) return res(M.fewSpam, T, ex);
  return res(M.table33, T, ex);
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
  const pr0 = solved ? store.get('j18bProg') : null;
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
  const [tr, setTr] = useState(() => (pr0 ? runSer(pr0.code, PM[S7_CARDS[pr0.card].pg], S7_CARDS[pr0.card].spec(lang, PM[S7_CARDS[pr0.card].pg])) : null));
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [runN, setRunN] = useState(0);
  const [tbl, setTbl] = useState(null);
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
    setCard(i); setShown(null); setTr(null); setTbl(null); setNote(null); T.setMsg(null); setFlags(null);
  };
  const tmOk = useRef(null);
  useEffect(() => () => clearTimeout(tmOk.current), []);
  const run = () => {
    if (!canTap || ok) return;
    const res = s7Check(card, stripSemi(ty1.val), cd.fields === 2 ? stripSemi(ty2.val) : '', lang, PM, pick);
    setFlags(res.flags || null);
    if (res.hiddenFail) hiddenFail.current = true;
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    setTbl(res.rows || null);
    if (res.empty) { emp.current += 1; T.setMsg(zwN(res.m, emp.current)); sayNow(res.m, 'think'); return; }
    if (res.m) { missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true); setNote(res.okChild ? c.okRemoveChild : null);
    const codeS = res.code;
    store.set('j18bProg', { card, code: codeS });
    put({ done: true });
    const h = helpOf(hm, third.current, misses);
    log(T.logRec('s7', 'own-remove', Object.assign({ correct: !third.current, card: cd.key, ownRemove: { card: cd.key, code: codeS.join('\n') }, hiddenFail: hiddenFail.current, artifact: { type: 'js-remove-element', code: codeS.join('\n') } }, h, { solved: solvedOf(h) })));
    tmOk.current = setTimeout(() => sayNow(c.ok, 'cheer'), domMs2(res.tr, 300, 100));
  };
  const enter = (j) => {
    if (cd.fields === 1) { run(); return; }
    const nx = [1, 2].map((x) => ((j - 1 + x) % 2) + 1).find((x) => !tys[x].val.trim());
    if (!nx) { run(); return; }
    setAct(nx); const el = tys[nx].inputRef.current; if (el) el.focus();
  };
  const ph = c.ph;
  const gapF = (j) => (
    <span key={'g' + j} className={'kz-gap c1-slot j1-wide' + (leds[j] ? ' kz-gap-led' : '')}>
      <InlineInput value={tys[j].val} onChange={(x) => { tys[j].setVal(x); T.setMsg(null); }} inputRef={tys[j].inputRef} onEnter={() => enter(j)}
        placeholder={ph[phIx(card, j)]} label={ph[phIx(card, j)]} max={300} onFocus={() => setAct(j)} />
    </span>
  );
  const AA = tr ? A : null;
  let all;
  if (ok) all = codeLines(shown, AA);
  else {
    all = [];
    cd.seq(lang).forEach((x) => {
      if (x.t) { x.t.forEach((t) => all.push(codeLine('l' + all.length, jsParts(t), { d: indOf(t), cls: 'j1-line' }))); return; }
      all.push(codeLine('l' + all.length, [<span key={'gw' + x.g} className="j10-gw">{gapF(x.g)}</span>], { d: x.d, cls: 'is-hl j1-line' }));
    });
  }
  const ex = card === 0 ? c.exampleA : c.exampleB;
  const keys = ['.', '(', ')', '"', '=', '[', ']', '{', '}', ';'];
  const okRows = ok && tr ? s7Rows(card, tr, P, lang, false, pick) : null;
  const rows = tbl || okRows;
  const tblNode = rows && rows.some((x) => !x.hidden) ? <PickTable rows={rows.filter((x) => !x.hidden)} /> : null;
  const tblHid = rows && rows.some((x) => x.hidden) ? <PickTable rows={rows.filter((x) => x.hidden)} title={UI.hiddenRows} /> : null;
  const ready = ty1.val.trim().length >= 6 && (cd.fields === 1 || ty2.val.trim().length >= 6);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-own j13-own j27-s8 j29-s7 j32-s8 j33-s7 j18b-own' + (tr ? '' : ' is-norun')} left={<>
          <div className="j7-evs" translate="no">
            {S7_CARDS.map((x, i) => (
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
        </>} right={<PageSide10 P={P} A={AA} live={ok && card < 2 ? LIVE_ON : null} />} />
        {!ok ? <KeyRow keys={keys} ty={tys[act]} canTap={canTap} onCheck={run} ready={ready} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E2 · ACHIEVEMENT: программа ученика (или спам-фильтр Коди); плашки; мост к следующему уроку ──────────────────────────────────────────────
const E2_ROLES = { remove: '#7C3AED', who: '#FA4F28', box: '#0FA38E', fresh: '#B45309' };
const kodiProg = () => ['let spam = document.querySelectorAll(".spam");', 'for (let k = 0; k < spam.length; k++) {', '  spam[k].remove();', '}'];
function j18bProg(store) {
  const pr = store.get('j18bProg');
  if (pr && pr.code) return { prog: pr.code, card: pr.card || 0, mine: true };
  return { prog: kodiProg(), card: 2, mine: false };
}
function E2({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e2;
  const store = useStore();
  const PM = useLessonPages();
  const base = j18bProg(store);
  const cd = S7_CARDS[base.card];
  const P = PM[cd.pg];
  const say = c.say;
  const seq = [['riddle', say.riddle], ['remove', say.remove], ['who', say.who], ['box', say.box], ['fresh', say.fresh], [base.mine ? 'own' : 'ownKodi', base.mine ? say.own : say.ownKodi], ['bridge', say.bridge]];
  const [speaker, , spoken] = useVoice(seq.map((x, i) => ({ text: x[1], pose: i === seq.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const hit = seq.find((x) => x[1] === speaker.text);
  const curK = hit ? hit[0] : null;
  const prog = base.prog;
  const tr = useMemo(() => runSer(prog, P, cd.spec(lang, P)), [prog.join('|'), P, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const [again, setAgain] = useState(0);
  useEffect(() => { if (curK === 'own' || curK === 'ownKodi') setAgain((x) => x + 1); }, [curK]);
  const A = useDomAnim10(tr, again, 500, 200, prog);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j13 j13-end j14b j14b-end j27 j27-end j32-end j33-end">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' || curK === 'ownKodi' ? ' is-on' : '')}>
              <KzCode lines={codeLines(prog, A)} cls="kz-code-sm j1-js j1-num" />
            </div>
            <PageSide10 P={P} A={A} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E2_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'who') ? ' is-on' : '')} style={{ '--jc': E2_ROLES[k] }}>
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
  { id: 's1', code: 'PREDICT', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: ({ p }) => <Show33 p={p} id="s2" d={S2_D} /> },
  { id: 's3', code: 'SHOW', Comp: ({ p }) => <Show33 p={p} id="s3" d={S3_D} /> },
  { id: 's4', code: 'LEVEL-1', Comp: S4 },
  { id: 's5', code: 'LEVEL-2', Comp: S5 },
  { id: 's6', code: 'CHECK', Comp: S6 },
  { id: 's7', code: 'TRANSFER', Comp: S7 },
  { id: 'e2', code: 'ACHIEVEMENT', Comp: E2 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
function lessonArtifact(store) {
  const pr = store.get('j18bProg');
  return pr && pr.code ? { type: 'js-remove-element', code: pr.code.join('\n') } : null;
}
