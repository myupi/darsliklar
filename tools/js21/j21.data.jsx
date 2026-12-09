// =============================================================================
// УРОК 36 «Фильтрация: filter» — экраны H2, S1, S2 (решение docs/resheniya-js/urok-36: 03 > 02 разд. 5 > 4 > 3 > 01 с П9–П13).
// Общее — j21.helpers.jsx, движок — слои dom…dom10. S3–S5 — j21.data2.jsx, S6, S7, E2 и реестр — j21.data3.jsx.
// =============================================================================
const MiniOpt = ({ o }) => <MiniList o={o} />;
const logsOf = (...xs) => ({ logs: xs.map((t) => (t === 'ERR' ? { err: true } : { t })) });
const CHEAP = ['function cheap(item) {', '  return item.price < 50;', '}'];
const FREE = ['function free(item) {', '  return item.price === 0;', '}'];
const ORD0 = ['olma', 'qalqon', 'kalit'];
const RICH = ['function isRich(p) {', '  return p.coins >= 100;', '}'];
// Команда: [имя, монеты] — teamOf(l, [['madina', 60], …]) → let team = [ … ];
const teamOf = (l, ps) => shopOf(l, ps, 'team', 'coins');
const T_VIS = [['madina', 60], ['vali', 120], ['sardor', 90], ['ali', 130]];
const T_RICH3 = [['madina', 100], ['vali', 120], ['sardor', 90], ['ali', 130]];
const T_RICH3B = [['madina', 110], ['vali', 120], ['sardor', 90], ['ali', 130]];
const T_NONE = [['madina', 60], ['vali', 99], ['sardor', 90], ['ali', 40]];
// Одна строка: компактный массив (для показов и «найди и почини»).
const arrLine = (nm, items) => 'let ' + nm + ' = [' + items.join(', ') + '];';
tx(C, 's1.steps[4]', C.s1.riddle);

// ── H2 · «Сколько вещей в лавке?»: угадай (любой ответ засчитывается), потом запуск с таблицей «Проверка» ───────────────────────────────
function H2({ p }) {
  const c = C.h2;
  const pick = usePick();
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.blank;
  const [rec, put] = useRec('h2');
  const solved = !!(rec && rec.done);
  const [ch, setCh] = useState(solved ? rec.i : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'wonder' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const code = useMemo(() => shopOf(lang, ORD0).concat(CHEAP, ['shop.filter(cheap);', 'console.log(shop.length);']), [lang]);
  const tr = useMemo(() => runSer(code, P, []), [P, code]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim10(ch != null ? tr : null, 0, 420, 160, code);
  const opts = [logsOf('3'), logsOf('2'), logsOf('1'), logsOf('ERR')];
  const RIGHT = 0;
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const tap = (i) => {
    if (!canTap || ch != null) return;
    sfx(i === RIGHT ? 'ok' : 'pop', true); setCh(i);
    log({ screenId: 'h2', type: 'hook-guess', correct: i === RIGHT, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i });
    sayNow(i === RIGHT ? c.right : c.wrong, i === RIGHT ? 'smile' : 'wonder');
    tm.current = setTimeout(() => { put({ done: true, i }); sayNow(c.say[1], 'wonder'); }, domMs2(tr, 420, 160) + 700);
  };
  const on = ch != null;
  const AA = on ? A : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} />
        <Scene cls={'j33-h2 j32-s3 j29-h2 j21-h2' + (on ? ' is-on' : ' is-norun')} left={<>
          <KzCode lines={codeLines(code, AA)} cls="kz-code-sm j1-js j1-num" />
          {on ? <Hisob code={code} tr={tr} A={A} /> : null}
          {on ? <CheckTable rows={chkRows(tr, A.k, pick)} /> : null}
          <div className={'j1-opts j7-opts j14b-opts j28-opts' + (on ? ' is-answered' : '')}>
            {opts.map((o, i) => (
              <button key={i} type="button" data-v={'o' + i} disabled={!canTap || on} onClick={() => tap(i)}
                className={'j1-opt j7-opt kz-a-drop' + (on && i === RIGHT ? ' is-ok' : '') + (ch === i && i !== RIGHT ? ' is-bad' : '')} translate="no">
                <MiniOpt o={o} />
              </button>
            ))}
          </div>
        </>} right={<PageSide10 P={P} A={AA} />} />
      </Sheet>
    </StageB>
  );
}

// ── S1 · показ «Новый массив»: три запуска — filter спрашивает всех (разгадка), ничего не подошло, find и filter рядом ─────────────────────
const S1_D = { chk: true, noHtml: true, phases: [
  { pg: 'blank', code: (l) => shopOf(l, ORD0).concat(CHEAP, ['let arzon = shop.filter(cheap);', 'console.log(arzon.length);', 'console.log(shop.length);']), ms: 0.7, stops: [{ at: { step: 5 }, say: [0], poses: ['explain'] }, { at: 'end', say: [4], poses: ['wonder'] }] },
  { pg: 'blank', code: (l) => shopOf(l, ORD0).concat(FREE, ['let tekin = shop.filter(free);', 'console.log(tekin);', 'console.log(tekin.length);']), ms: 0.5, stops: [{ at: 'end', say: [1], poses: ['point'] }] },
  { pg: 'blank', code: (l) => shopOf(l, ORD0).concat(CHEAP, ['let a = shop.find(cheap);', 'let b = shop.filter(cheap);', 'console.log(a.name);', 'console.log(b.name);', 'console.log(b[0].name);']), ms: 0.4, stops: [{ at: 'end', say: [2], poses: ['smile'] }] }
] };

// ── S2 · PREDICT «Что выведет консоль?»: три раунда, мини-консоли, близнецы ──────────────────────────────────────────────────────────
const S2_MS = 520, S2_SCAN = 200;
function s2Rounds(l) {
  const n = (k) => O(k, l);
  const shop0 = shopOf(l, ORD0);
  const k = (key, o) => Object.assign({ k: key }, o);
  return [
    { page: 'blank', code: teamOf(l, T_VIS).concat(RICH, ['let rich = team.filter(isRich);', 'console.log(rich.length);']), a: 1,
      opts: [k('all', logsOf('4')), logsOf('2'), k('findLike', logsOf('1')), k('ans', logsOf('true'))],
      twin: { page: 'blank', code: teamOf(l, T_RICH3B).concat(RICH, ['let rich = team.filter(isRich);', 'console.log(rich.length);']), a: 2, opts: [logsOf('2'), logsOf('4'), logsOf('3'), logsOf('1')] } },
    { page: 'blank', code: teamOf(l, T_VIS).concat(RICH, ['let rich = team.filter(isRich);', 'console.log(team.length);']), a: 2,
      opts: [k('cut', logsOf('2')), k('zero', logsOf('0')), logsOf('4'), k('err', logsOf('ERR'))],
      twin: { page: 'blank', code: shop0.concat(FREE, ['let tekin = shop.filter(free);', 'console.log(shop.length);']), a: 3, opts: [logsOf('0'), logsOf('1'), logsOf('2'), logsOf('3')] } },
    { page: 'blank', code: shop0.concat(CHEAP, ['let b = shop.filter(cheap);', 'console.log(b.name);']), a: 1,
      opts: [k('findLike', logsOf(n('olma'))), logsOf('undefined'), k('err', logsOf('ERR')), k('names', logsOf(n('olma') + ', ' + n('kalit')))],
      twin: { page: 'blank', code: shop0.concat(CHEAP, ['let b = shop.filter(cheap);', 'console.log(b[1].name);']), a: 0, opts: [logsOf(n('kalit')), logsOf(n('olma')), logsOf('undefined'), logsOf('ERR')] } }
  ];
}
function S2({ p }) {
  const pick = usePick();
  const c = C.s2;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => s2Rounds(lang).map((R, i) => Object.assign({}, R, { why: c.rounds[i].why, no: c.rounds[i].no, ri: i, twin: Object.assign({}, R.twin, { why: c.rounds[i].twin.why, ri: i }) })), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const tw = useTwinQueue(base);
  const RS = tw.q;
  const [r, setR] = useState(solved ? base.length - 1 : 0);
  const R = RS[r];
  const code = R.code;
  const P = PM[R.page];
  const [ans, setAns] = useState(solved ? R.a : null);
  const [msg, setMsg] = useState(null);
  const misses = useRef(0), taps = useRef(0), twins = useRef(0), twinMiss = useRef(0), missR = useRef({});
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tr = useMemo(() => runSer(code, P, []), [P, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim10(ans != null ? tr : null, r, S2_MS, S2_SCAN, code);
  const [waitNext, setWaitNext] = useState(false);
  const tm = useRef(null), tmSay = useRef(null);
  useEffect(() => () => { clearTimeout(tm.current); clearTimeout(tmSay.current); }, []);
  useEffect(() => {
    if (!waitNext || !spoken || (ans != null && A.fresh)) return;
    setWaitNext(false);
    tm.current = setTimeout(() => { setR((x) => x + 1); setAns(null); }, reduceMotion() ? 200 : 900);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const RT = c.rounds[R.ri];
  const hints = [RT.hints[0], RT.hints[1], c.hint3];
  const tap = (i) => {
    if (!canTap || solved || ans != null || waitNext) return;
    const ok = i === R.a;
    taps.current += 1;
    setAns(i);
    let m;
    if (ok) { sfx('ok', true); setMsg(null); m = R.why || null; } else {
      misses.current += 1; sfx('soft', true);
      missR.current[r] = true; if (R.isTwin) twinMiss.current += 1;
      if (misses.current >= 2) lad.bump();
      const no = R.no && R.no[R.opts[i].k];
      m = R.isTwin ? joinL(c.twinNo, R.why) : (R.why ? joinL(no || c.twinNo, R.why) : (no || c.twinNo));
      if (!R.isTwin && tw.add(r)) twins.current += 1;
    }
    const lastR = (ok || R.isTwin) && r === RS.length - 1;
    const praise = RT.right;
    const speech = ok ? (m ? joinL(praise, m) : praise) : m;
    const twinAfter = !ok && !R.isTwin && !lastR;
    clearTimeout(tmSay.current);
    tmSay.current = setTimeout(() => {
      if (!ok) setMsg(zwN(m, misses.current));
      if (lastR) {
        put({ done: true });
        const soloN = RS.filter((x, kk) => !x.isTwin && !missR.current[kk]).length;
        const h = { selfSolved: hm.current < 3 && misses.current === 0, helped: hm.current > 0 || misses.current > 0 };
        log({ screenId: 's2', type: 'predict-filter', correct: twinMiss.current === 0 && hm.current < 3, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: soloN });
        sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
        return;
      }
      sayNow(speech, ok ? 'smile' : 'think');
      if (twinAfter) say(jssUi('twinNext'), 'explain');
      setWaitNext(true);
    }, domMs2(tr, S2_MS, S2_SCAN));
  };
  const done = ans != null && !A.fresh;
  const AA = ans != null ? A : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j28-s3 j29-s2 j29-cellrow j27-s3 j32-s3 j33-s1 j21-s2' + (ans != null ? ' is-ans' : ' is-norun')} left={<>
          <Dots RS={RS} r={r} done={ans != null} />
          <KzCode key={r} lines={codeLines(code, AA)} cls="kz-code-sm j1-js j1-num" />
          {AA ? <Hisob code={code} tr={tr} A={A} /> : null}
          {AA ? <CheckTable rows={chkRows(tr, A.k, pick)} /> : null}
          <div className={'j1-opts j7-opts j14b-opts j28-opts' + (ans != null ? ' is-answered' : '')}>
            {R.opts.map((o, i) => (
              <button key={r + ':' + i} type="button" data-v={'o' + i} disabled={!canTap || ans != null || solved}
                onClick={() => tap(i)}
                className={'j1-opt j7-opt kz-a-drop' + (done && i === R.a ? ' is-ok' : '') + (done && ans === i && i !== R.a ? ' is-bad' : '') + (!done && ans === i ? ' is-chosen' : '')} translate="no">
                <MiniOpt o={o} />
              </button>
            ))}
          </div>
        </>} right={<PageSide10 P={P} A={AA} />} />
      </Sheet>
    </StageB>
  );
}
