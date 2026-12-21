// =============================================================================
// ЭКРАНЫ УРОКА 12 КУРСА JAVASCRIPT «И и ИЛИ: && и ||» (облик «Редактор», 04.12.2026).
// Основа — урок 11 (tools/js6/j6-screens.jsx): помощники, показ по шагам, близнецы, задание с полем, «почини код», вывод.
// Своё: крючок «угадай» (H2), показ по игрокам с таблицей по сторонам (RunShow2), «кто войдёт» — отметка карточек (S2),
// выбор знака по правилу (S4), задания с полем и рядом клавиш && || >= <= === (GapTask2: S5, S6, S8 с чек-листом),
// «почини код» с прогоном исправления по таблице (S7), итог с правилом ученика (E2).
// =============================================================================
const sp1 = () => <span className="c1-sp">{' '}</span>;
const spaced1 = (parts) => (parts || []).map((x) => (x === ' ' ? sp1() : x));
const codeLine = (k, parts, extra) => Object.assign({ k, d: 0, place: k, parts: spaced1(parts) }, extra || {});
const CYR_JS = L3("Harflar kirillchada yozilganga o'xshaydi. JavaScript buyruqlari lotin harflarida yoziladi: klaviaturani ingliz tiliga almashtiring.",
  'Похоже, буквы набраны по-русски. Команды JavaScript пишут английскими буквами: переключи клавиатуру на EN.',
  'Looks like some letters are Cyrillic. JavaScript commands use English letters: switch your keyboard to EN.');
const hasCyr = (s) => /[Ѐ-ӿ]/.test(String(s || '').replace(/(["'`]).*?\1/g, ''));
const HELP_CODE = L3('Namuna', 'Образец', 'Example');
function HelpCode({ code }) {
  const pick = usePick();
  return <div className="kz-helpcode" translate="no"><span>{pick(HELP_CODE)}</span><code>{code}</code></div>;
}
function useShowHelp(help) {
  const lad = useKzLadder(!!(help && help.length));
  const num = (k) => { const o = {}; LANGS.forEach((l) => { o[l] = k + '/' + help.length + ' · ' + (help[k - 1][l] !== undefined ? help[k - 1][l] : help[k - 1].ru); }); return o; };
  if (!help || !help.length) return { now: null, next: null };
  return { now: lad.lv > 0 ? num(Math.min(lad.lv, help.length)) : null, next: help[Math.min(lad.lv, help.length - 1)] };
}
const shake = (set, k) => { set(k); setTimeout(() => set(null), 700); };
const praiseAt = (x, r) => (Array.isArray(x) ? x[r % x.length] : x);
// Раунды с близнецом (s3; из уроков 4–5): промах в раунде с полем twin вставляет после него похожий раунд.
function useTwins(rounds) {
  const [q, setQ] = useState(rounds);
  const added = useRef({});
  const add = (r) => {
    const R = q[r];
    if (!R || !R.twin || added.current[r]) return false;
    added.current[r] = true;
    setQ((x) => x.slice(0, r + 1).concat([Object.assign({ isTwin: true }, R.twin)], x.slice(r + 1)));
    return true;
  };
  return { q, add };
}
const arrOf = (pick, x) => (Array.isArray(x) ? x : pick(x));
function RunBar({ onRun, ready, canTap, label }) {
  const pick = usePick();
  return (
    <div className="keys j1-runbar" translate="no">
      <button type="button" className={'key-b key-go' + (ready ? ' is-ready' : '')} disabled={!canTap} onClick={onRun}><svg width="0.8em" height="0.8em" viewBox="0 0 10 10" aria-hidden="true" style={{ verticalAlign: "-.05em" }}><path d="M2 1l7 4-7 4z" fill="currentColor" /></svg> {pick(label || UI.run)}</button>
    </div>
  );
}
// Та же причина ещё раз: через раз к тексту дописывается невидимый U+200B, и панель открывается снова.
const zwOdd = (m, n) => { if (!m || typeof m !== 'object' || n % 2 === 0) return m; const o = {}; for (const k in m) o[k] = m[k] + '​'; return o; };
function useRunTask(hints) {
  const lad = useKzLadder(true);
  const [msg, setMsg] = useState(null);
  const st = useRef({ tries: 0, misses: 0 });
  return {
    lad, msg, setMsg, st,
    miss: (m, sayNow) => { st.current.tries += 1; st.current.misses += 1; sfx('soft', true); setMsg(zwOdd(m, st.current.misses)); sayNow(m, 'think'); if (st.current.misses >= 2) lad.bump(); },
    hit: () => { st.current.tries += 1; setMsg(null); },
    now: () => msg || hintAt(lad.lv, hints),
    next: () => hintAt(Math.min(3, lad.lv + 1), hints),
    logRec: (id, type, extra) => Object.assign({ screenId: id, type: type, correct: true, firstTry: st.current.misses === 0, attempts: st.current.tries, hints: lad.asked.current, depth: lad.lv }, extra || {})
  };
}
const gapOf = (k, ty, setMsg, onEnter, ph, label, max, led, wide) => (
  <span key={k} className={'kz-gap c1-slot' + (wide ? ' j1-wide' : '') + (led ? ' kz-gap-led' : '')}>
    <InlineInput value={ty.val} onChange={(x) => { ty.setVal(x); setMsg(null); }} inputRef={ty.inputRef} onEnter={onEnter} placeholder={ph} label={label} max={max} />
  </span>
);
const codeOfL = (pick, x) => (Array.isArray(x) ? x : pick(x));
function gapLine(k, tpl, gap, extra) {
  const [a, b] = tpl.split('¤');
  const rk = (list, pre) => list.map((x, i) => (React.isValidElement(x) ? React.cloneElement(x, { key: pre + i }) : x));
  const pa = a.trim() ? rk(jsParts(a.trim()), 'a') : [];
  if (a.trim() && /\s$/.test(a)) pa.push(' ');
  const pb = b.trim() ? rk(jsParts(b.trim()), 'b') : [];
  if (b.trim() && /^\s/.test(b)) pb.unshift(' ');
  return codeLine(k, pa.concat([gap]).concat(pb), Object.assign({ d: indOf(tpl), cls: 'is-hl j1-line' }, extra || {}));
}
const ranLine = (t, n) => ranLines(t).indexOf(n) >= 0;
const ASSIGN_RE = /(^|[^=!<>])=([^=]|$)/;

// ── КОД УРОКА: строки консоли — на языке урока (OUT); код каждого языка — свой.
const outL = (k, l) => (OUT[k][l] !== undefined ? OUT[k][l] : OUT[k].ru);
const logL = (k, l) => '  console.log("' + outL(k, l) + '");';
const byLang = (fn) => L3(fn('uz'), fn('ru'), fn('en'));
// Строки кода с ходом выполнения; у строки else if, чей вопрос не задавался, — серая метка «so'ralmadi».
const UNASK = (pick) => <span key="ua" className="j6-ulab">{pick(UI.unchecked)}</span>;
function runLines(code, A, pick, extra) {
  return code.map((t, i) => {
    const n = i + 1;
    const ex = extra ? extra(i) : {};
    const cls = (A ? execCls(A, n) : '') + (ex.cls || '');
    const o = Object.assign({}, ex, { cls });
    if (A && A.unasked && A.unasked[n] && !A.errLine) return codeLine('l' + i, jsParts(String(t).trim()).concat([' ', UNASK(pick)]), Object.assign({ d: indOf(t) }, o));
    return jsL('l' + i, 0, t, o);
  });
}


// Код if с let-строками: lets — строки «let …;», cond — условие, yes / no — ключи OUT (no — ветка else).
const ifCode = (lets, cond, yes, no) => byLang((l) => lets.concat(['if (' + cond + ') {', logL(yes, l)], no ? ['} else {', logL(no, l)] : [], ['}']));
const runMs = (tr) => (reduceMotion() ? 150 : ((tr && tr.n) || 1) * 560 + 700);
// Ответ в пропуск: без «;», без «}» в начале и «{» в конце — их ученик мог дописать, как в строке выше.
const gapAnswer = (x) => JS_Q(x).trim().replace(/;$/, '').trim().replace(/^\}\s*/, '').replace(/\s*\{$/, '').trim();
const playerL = (n) => fillL(UI.player, { n: n });

// =============================================================================
// H2. КРЮЧОК «УГАДАЙ» — `coins >= 50 || hasKey`; загадка: «yoki — что-то одно; у меня оба, дверь не откроется».
//   Любой ответ засчитывается, код выполняется, «Расчёт» показывает: правая сторона «so'ralmadi».
// =============================================================================
const H2_CODE = ifCode(['let coins = 80;', 'let hasKey = true;'], 'coins >= 50 || hasKey', 'opened', 'closed');
function H2({ p }) {
  const pick = usePick();
  const c = C.h2;
  const log = useLog();
  const [rec, put] = useRec('h2');
  const solved = !!(rec && rec.done);
  const [ch, setCh] = useState(solved ? rec.i : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'point' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const code = pick(H2_CODE);
  const opts = pick(c.opts);
  const tr = useMemo(() => (ch != null ? jsTrace(code) : null), [ch, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useTraceAnim(tr, 0);
  const tap = (i) => {
    if (!canTap || ch != null) return;
    sfx(i === 0 ? 'ok' : 'pop', true); setCh(i); put({ done: true, i: i });
    log({ screenId: 'h2', type: 'hook-guess', correct: i === 0, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i });
    sayNow(c.say[1], i === 0 ? 'smile' : 'wonder');
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} />
        <div className="kz-scene j1-scene j1-pair j1-predict">
          <div className="kz-col">
            <KzCode lines={runLines(code, ch != null ? A : null, pick)} cls="kz-code-sm j1-js j1-num" />
            {ch != null && tr ? <JsCalc steps={condCalc(code, tr, A.k)} /> : null}
            <div className={'j1-opts' + (ch != null ? ' is-answered' : '')}>
              {opts.map((o, i) => (
                <button key={i} type="button" data-v={'o' + i} disabled={!canTap || ch != null} onClick={() => tap(i)} translate="no"
                  className={'j1-opt kz-a-drop' + (ch != null && i === 0 ? ' is-ok' : '') + (ch === i && i !== 0 ? ' is-bad' : '') + (i === 2 ? ' is-err' : '')}>{o}</button>
              ))}
            </div>
          </div>
          <div className="kz-col"><JsSide anim={tr ? A : null} mem={[]} items={[]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// ПОКАЗ ПО ИГРОКАМ (S1 — «va», S3 — «yoki»): один код, значения let меняются сами; строки загораются, «Расчёт» —
//   по сторонам, после каждого прогона — строка таблицы и реплика Коди (steps[i]); лишние steps — после всех прогонов.
// =============================================================================
function RunShow2({ p, id, base, sets, names }) {
  const pick = usePick();
  const c = C[id];
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const code0 = pick(base);
  const sig = code0.join('|');
  const runs = useMemo(() => runSet2(code0, sets), [sig]); // eslint-disable-line react-hooks/exhaustive-deps
  const last = sets.length - 1;
  const [ph, setPh] = useState(solved ? last : 0);
  const [k, setK] = useState(solved ? 99 : 0);
  const [nRows, setNRows] = useState(solved ? sets.length : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say, pose: 'explain' }]);
  const ms = reduceMotion() ? 0.1 : 1;
  const steps = [];
  runs.forEach((r, i) => {
    const n = r.tr.n;
    steps.push({ act: () => { setPh(i); setK(0); } });
    steps.push({ wait: 500 * ms });
    for (let s = 1; s <= n; s += 1) {
      const ss = s;
      steps.push({ act: () => { sfx(r.tr.steps[ss - 1] && r.tr.steps[ss - 1].cond != null ? 'blip' : 'pop', true); setK(ss); } });
      steps.push({ wait: (r.tr.steps[ss - 1] && r.tr.steps[ss - 1].cond != null ? 2600 : 700) * ms });
    }
    steps.push({ act: () => { setK(99); setNRows(i + 1); } });
    steps.push({ wait: 300 * ms });
    steps.push({ say: [{ text: c.steps[i], pose: id === 's3' && i === 2 ? 'shy' : 'point' }] });
  });
  c.steps.slice(sets.length).forEach((t) => steps.push({ say: [{ text: t, pose: 'explain' }] }));
  steps.push({ act: () => put({ done: true }) });
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const R = runs[ph];
  const A = traceView(R.tr, k);
  const lines = runLines(R.code, k === 0 ? null : A, pick, () => ({ cls: k === 0 ? ' j2-dim' : '' }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene j1-scene j1-pair j6-tblscene j6b-show">
          <div className="kz-col">
            <span className="j5-runs">{runs.map((x, i) => <i key={i} className={i < ph || (i === ph && k === 99) ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(playerL(i + 1))}</i>)}</span>
            <KzCode key={ph} lines={lines} cls="kz-code-sm j1-js j1-num" />
            <JsCalc steps={k ? condCalc(R.code, R.tr, A.k) : []} />
          </div>
          <div className="kz-col">
            <RunTable2 rows={rows2(runs.slice(0, nRows), null, pick)} names={names} who />
            <JsOut items={k ? A.shown : []} empty={UI.conEmpty} />
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}
const S1_BASE = ifCode(['let hasKey = true;', 'let lives = 3;'], 'hasKey && lives > 0', 'boss', 'closed');
const S1 = ({ p }) => <RunShow2 p={p} id="s1" base={S1_BASE} names={['hasKey', 'lives']} sets={[{ hasKey: true, lives: 3 }, { hasKey: true, lives: 0 }, { hasKey: false, lives: 3 }]} />;
const S3_BASE = ifCode(['let isVip = false;', 'let coins = 150;'], 'isVip || coins >= 100', 'disc', 'noDisc');
const S3 = ({ p }) => <RunShow2 p={p} id="s3" base={S3_BASE} names={['isVip', 'coins']} sets={[{ isVip: false, coins: 150 }, { isVip: true, coins: 20 }, { isVip: true, coins: 150 }, { isVip: false, coins: 20 }]} />;

// =============================================================================
// S2. КТО ВОЙДЁТ? — 4 карточки игроков; отметить всех, кто войдёт, → «Tekshirish». Верно — игроки по очереди проходят
//   через код, таблица загорается, на карточках «Kirdi / Kirmadi». Неверно — прогон первого спорного игрока и причина
//   (none → лишний: noKey / noLives / fewCoins / lowLevel → edge → missed); повтор. Промах в раунде 1 — близнец после него.
// =============================================================================
const S2_CODE1 = ifCode(['let hasKey = true;', 'let lives = 3;'], 'hasKey && lives > 0', 'boss', 'closed');
const S2_CODE2 = ifCode(['let coins = 100;', 'let level = 3;'], 'coins >= 100 && level > 2', 'boss', 'closed');
const S2_ROUNDS = [
  { code: S2_CODE1, names: ['hasKey', 'lives'], sets: [{ hasKey: true, lives: 3 }, { hasKey: false, lives: 5 }, { hasKey: true, lives: 0 }, { hasKey: false, lives: 0 }],
    twin: { code: S2_CODE1, names: ['hasKey', 'lives'], sets: [{ hasKey: false, lives: 2 }, { hasKey: true, lives: 1 }, { hasKey: true, lives: 0 }, { hasKey: false, lives: 0 }] } },
  { code: S2_CODE2, names: ['coins', 'level'], sets: [{ coins: 100, level: 3 }, { coins: 150, level: 2 }, { coins: 99, level: 5 }, { coins: 200, level: 4 }] }
];
function S2({ p }) {
  const pick = usePick();
  const c = C.s2;
  const M = c.msgs;
  const log = useLog();
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const tw = useTwins(S2_ROUNDS);
  const RS = tw.q;
  const [r, setR] = useState(solved ? RS.length - 1 : 0);
  const [marks, setMarks] = useState({});
  const [view, setView] = useState(null); // игрок, чей прогон на экране (промах)
  const [seq, setSeq] = useState(solved ? 99 : null); // прогоны всех игроков после верного ответа
  const [bad, setBad] = useState(null);
  const [waitNext, setWaitNext] = useState(false);
  const T = useRunTask(c.hints);
  const missR = useRef({}), twins = useRef(0), twinMiss = useRef(0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok[1] : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = RS[r];
  const code0 = pick(R.code);
  const runs = useMemo(() => runSet2(code0, R.sets), [r, code0.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const boss = pick(OUT.boss);
  const want = runs.map((x) => x.lines.indexOf(boss) >= 0);
  const okText = R.isTwin ? c.twin.ok : c.ok[Math.min(1, RS.slice(0, r).filter((x) => !x.isTwin).length)];
  useEffect(() => {
    if (solved || r === 0) return;
    T.lad.clear(); T.setMsg(null);
    sayNow(R.isTwin ? c.twin.say : c.rounds[1].say, 'explain');
  }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  // Прогоны всех игроков по очереди после верного ответа.
  const cur = seq != null && seq < runs.length ? runs[seq] : null;
  const shownRun = cur || (view != null ? runs[view] : seq != null ? runs[runs.length - 1] : null);
  const A = useTraceAnim(shownRun ? shownRun.tr : null, r + ':' + (seq != null ? 's' + seq : 'v' + view));
  useEffect(() => {
    if (seq == null || seq >= runs.length) return undefined;
    const t = setTimeout(() => setSeq(seq + 1), runMs(runs[seq].tr));
    return () => clearTimeout(t);
  }, [seq, r]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!waitNext || !spoken || seq == null || seq < runs.length) return;
    setWaitNext(false); setSeq(null); setView(null); setMarks({}); setR((x) => x + 1);
  }, [waitNext, spoken, seq]); // eslint-disable-line react-hooks/exhaustive-deps
  const busy = seq != null && !solved;
  const toggle = (i) => {
    if (!canTap || busy || solved) return;
    sfx('pop', true); T.setMsg(null); setView(null);
    setMarks((m) => Object.assign({}, m, { [i]: !m[i] }));
  };
  const check = () => {
    if (!canTap || busy || solved) return;
    const sel = runs.map((x, i) => !!marks[i]);
    const extra = sel.findIndex((v, i) => v && !want[i]);
    const missed = sel.findIndex((v, i) => !v && want[i]);
    if (extra < 0 && missed < 0) {
      T.hit(); sfx('ok', true); setView(null); setSeq(0);
      const lastR = r === RS.length - 1;
      if (lastR) {
        sfx('win', true); put({ done: true });
        log(T.logRec('s2', 'who-gets-in', { correct: twinMiss.current === 0, twinMisses: twinMiss.current, rounds: 2, twins: twins.current, solo: RS.filter((x, j) => !x.isTwin && !missR.current[j]).length }));
        sayNow(okText, 'cheer');
        return;
      }
      sayNow(okText, 'smile'); setWaitNext(true);
      return;
    }
    let m, j;
    if (!sel.some(Boolean)) { m = M.none; j = null; }
    else if (extra >= 0) {
      j = extra;
      const s = runs[j].sides || {};
      const first = R.names[0];
      m = first === 'hasKey' ? (s.l === false ? M.noKey : M.noLives) : (s.l === false ? M.fewCoins : M.lowLevel);
    } else {
      j = missed;
      m = R.names[0] === 'coins' && runs[j].vals.coins === 100 ? M.edge : M.missed;
    }
    missR.current[r] = true; if (R.isTwin) twinMiss.current += 1;
    if (!R.isTwin && r === 0 && tw.add(0)) twins.current += 1;
    if (j != null) { shake(setBad, j); setView(j); }
    T.miss(j != null ? fillL(m, { n: UI.ord[j] }) : m, sayNow); // {n} — порядковое словами (plan12/07)
  };
  const ruleCode = code0.filter((l) => !/^\s*let\s/.test(l));
  const lines = shownRun ? runLines(shownRun.code, A, pick) : runLines(ruleCode, null, pick);
  const doneRows = seq == null ? [] : runs.slice(0, Math.min(seq, runs.length));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? okText : c.ask} hint={solved || seq != null ? null : T.now()} err={!!T.msg} />
        <div className="kz-scene j1-scene j1-pair j6-tblscene j6b-s2">
          <div className="kz-col">
            <span className="j1-dots">{RS.map((x, i) => <i key={i} className={(i < r || (i === r && seq != null) ? 'is-done' : i === r ? 'is-now' : '') + (x.isTwin ? ' j4x-twin' : '')} />)}</span>
            <KzCode key={r + ':' + (shownRun ? 'run' : 'rule')} lines={lines} cls="kz-code-sm j1-js j1-num" />
            <div className="j6b-cards" key={'c' + r}>
              {runs.map((x, i) => {
                const res = seq != null && i < seq ? (want[i] ? 'in' : 'out') : null;
                return (
                  <button key={i} type="button" data-v={'p' + (i + 1)} disabled={!canTap || busy || solved} onClick={() => toggle(i)} translate="no"
                    className={'j6b-card kz-a-drop' + (marks[i] ? ' is-sel' : '') + (bad === i ? ' is-bad' : '') + (view === i ? ' is-view' : '') + (res ? ' is-' + res : '') + (seq === i ? ' is-run' : '')}>
                    <b>{pick(playerL(i + 1))}{res ? <em>{pick(res === 'in' ? UI.passed : UI.stayed)}</em> : null}</b>
                    {R.names.map((n) => <code key={n}>{jsParts(n + ' = ' + valShow(x.vals[n]))}</code>)}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="kz-col">
            {seq != null ? <RunTable2 rows={rows2(doneRows, null, pick)} names={R.names} who /> : null}
            <JsOut items={shownRun ? A.shown : []} empty={UI.conEmpty} />
          </div>
        </div>
        {!solved ? <RunBar onRun={check} ready={Object.keys(marks).some((x) => marks[x]) && !busy} canTap={canTap && !busy} label={UI.check} /> : null}
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. && ИЛИ ||? — правило словами, в строке if — пропуск; ученик нажимает знак, код прогоняется на 4 игроках
//   (таблица, неверные строки красные). Промах → причина (no раунда) и близнец; промах в близнеце → его разбор,
//   раунд засчитан «с помощью». Ступени помощи — после двух промахов, в каждом раунде с нуля.
// =============================================================================
const S4_R = [
  { cond: 'hasKey ¤ lives > 0', names: ['hasKey', 'lives'], a: '&&', yes: 'boss', no: 'closed', sets: [{ hasKey: true, lives: 3 }, { hasKey: true, lives: 0 }, { hasKey: false, lives: 2 }, { hasKey: false, lives: 0 }] },
  { cond: 'hasKey ¤ hasStone', names: ['hasKey', 'hasStone'], a: '||', yes: 'opened', no: 'closed', sets: [{ hasKey: true, hasStone: false }, { hasKey: false, hasStone: true }, { hasKey: true, hasStone: true }, { hasKey: false, hasStone: false }] },
  { cond: 'isVip ¤ coins >= 100', names: ['isVip', 'coins'], a: '||', yes: 'disc', no: 'noDisc', sets: [{ isVip: true, coins: 150 }, { isVip: true, coins: 20 }, { isVip: false, coins: 150 }, { isVip: false, coins: 20 }] },
  { cond: 'level > 5 ¤ isNight', names: ['level', 'isNight'], a: '&&', yes: 'night', no: 'noBonus', sets: [{ level: 8, isNight: true }, { level: 8, isNight: false }, { level: 3, isNight: true }, { level: 3, isNight: false }] }
];
// Общий набор близнецов (plan12/06, п. 2): после промаха в раунде вставляется случайный из ещё не использованных —
// знак близнеца не зависит от раунда (иначе после промаха на && ответ «другой знак» угадывался бы перебором).
const S4_TWINS = [
  { k: 'medal', cond: 'isDone ¤ score >= 50', names: ['isDone', 'score'], a: '&&', yes: 'medal', no: 'noMedal', sets: [{ isDone: true, score: 80 }, { isDone: true, score: 30 }, { isDone: false, score: 90 }, { isDone: false, score: 10 }] },
  { k: 'boat', cond: 'hasBoat ¤ hasBridge', names: ['hasBoat', 'hasBridge'], a: '||', yes: 'crossed', no: 'bank', sets: [{ hasBoat: true, hasBridge: false }, { hasBoat: false, hasBridge: true }, { hasBoat: true, hasBridge: true }, { hasBoat: false, hasBridge: false }] },
  { k: 'birthday', cond: 'isBirthday ¤ friends >= 10', names: ['isBirthday', 'friends'], a: '||', yes: 'gift', no: 'noGift', sets: [{ isBirthday: true, friends: 12 }, { isBirthday: true, friends: 3 }, { isBirthday: false, friends: 15 }, { isBirthday: false, friends: 2 }] },
  { k: 'sword', cond: 'isHero ¤ coins >= 1000', names: ['isHero', 'coins'], a: '&&', yes: 'sword', no: 'noSword', sets: [{ isHero: true, coins: 1500 }, { isHero: true, coins: 200 }, { isHero: false, coins: 2000 }, { isHero: false, coins: 100 }] }
];
// Тексты раунда (goal, no) — из C.s4.rounds[t] или C.s4.twins[k].
const S4_ROUNDS = S4_R.map((x, i) => Object.assign({}, x, { t: i }));
function useTwinPool(rounds, pool) {
  const [q, setQ] = useState(rounds);
  const added = useRef({}), used = useRef({});
  const add = (r) => {
    if (!q[r] || q[r].isTwin || added.current[r]) return false;
    const free = pool.filter((x) => !used.current[x.k]);
    if (!free.length) return false;
    const T = free[Math.floor(Math.random() * free.length)];
    added.current[r] = true; used.current[T.k] = true;
    setQ((x) => x.slice(0, r + 1).concat([Object.assign({ isTwin: true }, T)], x.slice(r + 1)));
    return true;
  };
  return { q, add };
}
const s4Code = (R, sign) => byLang((l) => R.names.map((n) => 'let ' + n + ' = ' + valShow(R.sets[0][n]) + ';').concat(['if (' + R.cond.replace('¤', sign) + ') {', logL(R.yes, l), '} else {', logL(R.no, l), '}']));
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const log = useLog();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const tw = useTwinPool(S4_ROUNDS, S4_TWINS);
  const RS = tw.q;
  const [r, setR] = useState(solved ? RS.length - 1 : 0);
  const [ans, setAns] = useState(solved ? RS[RS.length - 1].a : null);
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const [waitNext, setWaitNext] = useState(false);
  const misses = useRef(0), taps = useRef(0), twins = useRef(0), twinMiss = useRef(0), missR = useRef({});
  const lad = useKzLadder(!solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = RS[r];
  const T4 = R.isTwin ? c.twins[R.k] : c.rounds[R.t];
  const hints = c.hints;
  const wantCode = pick(s4Code(R, R.a));
  const wantRuns = useMemo(() => runSet2(wantCode, R.sets), [r, wantCode.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const wantOf = (vals) => { const j = R.sets.indexOf(vals); return wantRuns[j] ? wantRuns[j].lines[0] : null; };
  const code = ans ? pick(s4Code(R, ans)) : null;
  const runs = useMemo(() => (code ? runSet2(code, R.sets) : null), [r, ans, code ? code.join('|') : '']); // eslint-disable-line react-hooks/exhaustive-deps
  const failI = runs ? runs.findIndex((x) => !runOk(x, wantOf(x.vals))) : -1;
  const shown = runs ? runs[failI >= 0 ? failI : 0] : null;
  const A = useTraceAnim(shown ? shown.tr : null, r + ':' + ans);
  useEffect(() => {
    if (!waitNext || !spoken) return;
    setWaitNext(false); setAns(null); setR((x) => x + 1);
  }, [waitNext, spoken]); // eslint-disable-line react-hooks/exhaustive-deps
  const tap = (sign) => {
    if (!canTap || solved || ans || waitNext) return;
    const ok = sign === R.a;
    taps.current += 1;
    setAns(sign);
    let m;
    if (ok) { sfx('ok', true); setMsg(null); m = praiseAt(c.right, r); }
    else {
      misses.current += 1; sfx('soft', true); shake(setBad, sign);
      missR.current[r] = true; if (R.isTwin) twinMiss.current += 1;
      if (misses.current >= 2) lad.bump();
      if (!R.isTwin && tw.add(r)) twins.current += 1;
      m = T4.no;
      setMsg(zwOdd(m, misses.current));
    }
    const lastR = r === RS.length - 1 && (ok || R.isTwin);
    if (lastR) {
      put({ done: true });
      log({ screenId: 's4', type: 'pick-and-or', correct: twinMiss.current === 0, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: lad.lv, rounds: S4_R.length, twins: twins.current, twinMisses: twinMiss.current, solo: RS.filter((x, k) => !x.isTwin && !missR.current[k]).length });
      sayNow(joinL(m, c.ok), ok ? 'cheer' : 'smile');
      return;
    }
    if (ok) sayNow(m, 'smile');
    else sayNow(R.isTwin ? m : joinL(m, UI.twinNext), 'think');
    setWaitNext(true);
  };
  const tplCode = pick(s4Code(R, '¤'));
  const slot = <span key="slot" className={'j6b-slot' + (ans ? ' is-set' : '') + (lad.lv >= 3 && !ans ? ' is-led' : '')}>{ans || '?'}</span>;
  const lines = runs ? runLines(shown.code, A, pick) : tplCode.map((t, i) => (t.indexOf('¤') >= 0 ? gapLine('l' + i, t, slot) : jsL('l' + i, 0, t)));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.ok : c.ask} hint={solved ? null : (msg || hintAt(lad.lv, hints))} err={!!msg} />
        <div className="kz-scene j1-scene j1-pair j6-tblscene j6b-s4">
          <div className="kz-col">
            <span className="j1-dots">{RS.map((x, i) => <i key={i} className={(i < r || (i === r && ans) ? 'is-done' : i === r ? 'is-now' : '') + (x.isTwin ? ' j4x-twin' : '')} />)}</span>
            <div className="j5-rule kz-a-drop" key={'g' + r}>{pick(T4.goal)}</div>
            <KzCode key={r + ':' + (ans || '')} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {!ans ? (
              <div className="j1-opts j6b-signs" key={'o' + r}>
                {['&&', '||'].map((sg) => (
                  <button key={sg} type="button" data-v={sg === '&&' ? 'and' : 'or'} disabled={!canTap || solved || !!ans}
                    className={'j1-opt j6b-sign kz-a-drop' + (bad === sg ? ' is-bad' : '')} onClick={() => tap(sg)} translate="no">{sg}</button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="kz-col">
            {runs ? <RunTable2 rows={rows2(runs, wantOf, pick)} names={R.names} mark lit={failI >= 0 ? failI : null} /> : null}
            <JsOut items={runs ? A.shown : []} empty={UI.conEmpty} />
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// ЗАДАНИЕ С ПОЛЕМ (S5, S6, S8) — условие if пишет ученик; «Запустить»; проверка — check(v, t, codeOf) → null (верно)
//   или { m, at, rows, flags }: m — причина, at — значения let прогона, который показывается, rows — строки таблицы.
//   Общие причины ввода (C.cm, порядок plan12/03 и 06): empty, cyr, gtEq, assign, amp, word, halfL, half, bareNum
//   (сторона — голое число: текст halfL / half по стороне), name, syntax.
// =============================================================================
const CMP_OPS = /(===|!==|==|!=|>=|<=|>|<)/g;
function inputIssue(v, runs) {
  const M = C.cm;
  if (/=>|=<|[<>]\s+=/.test(v)) return M.gtEq;
  if (ASSIGN_RE.test(v)) return M.assign;
  if (/(^|[^&])&(?!&)/.test(v) || /(^|[^|])\|(?!\|)/.test(v)) return M.amp;
  if (/(^|[^\p{L}\p{N}_$])(and|or|va|yoki)(?![\p{L}\p{N}_$])/iu.test(v)) return M.word;
  const syn = runs.some((x) => x.tr.syn);
  if (syn) {
    if (/^\s*(&&|\|\||===|!==|==|!=|>=|<=|>|<)/.test(v)) return M.halfL;
    if (/(&&|\|\|)\s*(===|!==|==|!=|>=|<=|>|<|$)/.test(v)) return M.half;
  }
  let node = null;
  try { node = jsParseLine(v)[0]; } catch (e) { node = null; }
  if (node && isLogicN(node)) {
    const ni = leavesOf(node).findIndex((n) => n.k === 'num');
    if (ni >= 0) return ni === 0 ? M.halfL : M.half;
  }
  if (!syn && runs.some((x) => x.err && /is not defined/.test(x.err))) return M.name;
  if (runs.some((x) => x.err)) return M.syntax;
  return null;
}
const isLogicV = (v) => /&&|\|\|/.test(v);
function GapTask2({ p, id, tpl, gapAt, check, rowsOf, names, keys, max, example, type, okText, onOk, top, cls }) {
  const pick = usePick();
  const c = C[id];
  const log = useLog();
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const ty = useTagTyping({ max: max || 40 });
  const [ok, setOk] = useState(solved);
  const [runN, setRunN] = useState(0);
  const base = pick(tpl);
  const codeOf = (v) => base.map((l) => l.replace('¤', v));
  const [shown, setShown] = useState(solved ? codeOf(rec.v) : null);
  const [tr, setTr] = useState(solved ? jsTrace(codeOf(rec.v)) : null);
  const [rows, setRows] = useState(solved ? rowsOf(rec.v, codeOf) : null);
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const A = useTraceAnim(tr, runN);
  const T = useRunTask(c.hints);
  const okT = solved && okText ? okText(rec.v) : c.ok;
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? okT : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led = useIdleLed(canTap && !ok && !ty.val, 0);
  const [okNow, setOkNow] = useState(okT);
  const show = (code) => { setShown(code); setTr(jsTrace(code)); setRunN((x) => x + 1); };
  const run = () => {
    if (!canTap || ok) return;
    const v = gapAnswer(ty.val);
    if (!v) { T.miss(C.cm.empty, sayNow); return; }
    if (hasCyr(v)) { show(codeOf(v)); setRows(null); T.miss(C.cm.cyr, sayNow); return; }
    const res = check(v, codeOf);
    setRows(res && res.rows ? res.rows : null);
    setFlags(res && res.flags ? res.flags : null);
    show(res && res.at ? withVals(codeOf(v), res.at) : codeOf(v));
    if (res && res.m) { T.miss(res.m, sayNow); return; }
    setRows(rowsOf(v, codeOf));
    const t = okText ? okText(v) : c.ok;
    setOkNow(t);
    T.hit(); sfx('win', true); setOk(true); put({ done: true, v: v });
    if (onOk) onOk(v);
    log(T.logRec(id, type, onOk ? { ownRule: v } : null));
    sayNow(t, 'cheer');
  };
  const all = runLines(shown || base, tr ? A : null, pick, (i) => ({ cls: tr ? '' : (i > gapAt ? ' j2-dim' : '') })).map((x, i) => (
    i === gapAt && !ok ? gapLine('l' + i, base[i], gapOf('g', ty, T.setMsg, run, c.ph, c.ask, max || 40, led, true), { cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) }) : x));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? okNow : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j6-tblscene' + (cls ? ' ' + cls : '')}>
          <div className="kz-col">
            {c.goal ? <div className="j5-rule">{pick(c.goal)}</div> : null}
            {top ? top(ok ? { all: true } : flags) : null}
            <KzCode lines={all} cls="kz-code-sm j1-js j1-num" />
            {tr && !jsErr(tr.items) ? <JsCalc steps={condCalc(shown, tr, A.k)} /> : null}
            {!ok && T.lad.lv >= 3 && example ? <HelpCode code={pick(example)} /> : null}
          </div>
          <div className="kz-col">
            {rows ? <RunTable2 rows={rows} names={names} mark who={id === 's8'} /> : null}
            {rows ? <JsOut anim={tr ? A : null} items={[]} empty={UI.conEmpty} /> : <JsSide anim={tr ? A : null} mem={[]} items={[]} />}
          </div>
        </div>
        {!ok ? <KeyRow keys={keys} ty={ty} canTap={canTap} onCheck={run} ready={ty.val.trim().length > 4} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}
const AO_KEYS = ['&&', '||', '>=', '<=', '==='];

// S5. Промежуток: bonus sandiq — с 10 по 20 включительно. Прогоны 9, 10, 15, 20, 21; скрытые 5, 25, 30.
const S5_TPL = byLang((l) => ['let level = 15;', 'if (¤) {', logL('bonus', l), '} else {', logL('noBonus', l), '}']);
const S5_VALS = [9, 10, 15, 20, 21, 5, 25, 30];
const S5_SHOW = [9, 10, 15, 20, 21];
const s5Want = (pick) => (vals) => pick(vals.level >= 10 && vals.level <= 20 ? OUT.bonus : OUT.noBonus);
const s5RowsFor = (pick) => (runs, fail) => rows2(runs.filter((x) => S5_SHOW.indexOf(x.vals.level) >= 0 || x === fail), s5Want(pick), pick);
const s5Check = (pick) => (v, codeOf) => {
  const M = C.s5.msgs;
  const bonus = pick(OUT.bonus);
  const wantOf = s5Want(pick);
  const rowsFor = s5RowsFor(pick);
  const runs = runSet2(codeOf(v), S5_VALS.map((n) => ({ level: n })));
  const iss = inputIssue(v, runs);
  if (iss) return { m: iss };
  const fails = runs.filter((x) => !runOk(x, wantOf(x.vals)));
  if (!fails.length) return null;
  const chest = (x) => x.lines.indexOf(bonus) >= 0;
  const fp = runs.find((x) => chest(x) && wantOf(x.vals) !== bonus);
  const cmpN = (v.match(CMP_OPS) || []).length;
  const out = (m, at) => ({ m, at: at.vals, rows: rowsFor(runs, at) });
  if (!isLogicV(v) && cmpN >= 2 && fp) return out(fillL(M.chain, { n: fp.vals.level }), fp);
  if (/\|\|/.test(v) && fp) return out(fillL(M.or, { n: fp.vals.level }), fp);
  if (!isLogicV(v) && cmpN <= 1 && fp) return out(fillL(M.one, { n: fp.vals.level }), fp);
  if (fails.every((x) => x.vals.level === 10 || x.vals.level === 20)) return out(fillL(M.edge, { n: fails[0].vals.level }), fails[0]);
  if (!runs.some(chest)) return out(M.never, fails[0]);
  const f = fails[0];
  return out(fillL(M.wrong, { n: f.vals.level, need: wantOf(f.vals), got: f.lines.length ? f.lines.join(' · ') : '—' }), f);
};
const S5 = ({ p }) => {
  const pick = usePick();
  const rowsOf = (v, codeOf) => s5RowsFor(pick)(runSet2(codeOf(v), S5_VALS.map((n) => ({ level: n }))), null);
  return <GapTask2 p={p} id="s5" tpl={S5_TPL} gapAt={1} check={s5Check(pick)} rowsOf={rowsOf} names={['level']} keys={AO_KEYS} max={40} example={C.s5.example} type="write-range-and" cls="j6b-gap" />;
};

// S6. Конец игры: жизни 0 или время 0. Прогоны (3,10) (0,10) (3,0) (0,0); скрытые (1,1) (5,0).
const S6_TPL = byLang((l) => ['let lives = 3;', 'let time = 10;', 'if (¤) {', logL('over', l), '} else {', logL('cont', l), '}']);
const S6_SETS = [{ lives: 3, time: 10 }, { lives: 0, time: 10 }, { lives: 3, time: 0 }, { lives: 0, time: 0 }, { lives: 1, time: 1 }, { lives: 5, time: 0 }];
const s6Want = (pick) => (vals) => pick(vals.lives === 0 || vals.time === 0 ? OUT.over : OUT.cont);
const s6RowsFor = (pick) => (runs, fail) => rows2(runs.filter((x, i) => i < 4 || x === fail), s6Want(pick), pick);
const s6Check = (pick) => (v, codeOf) => {
  const M = C.s6.msgs;
  const over = pick(OUT.over);
  const wantOf = s6Want(pick);
  const rowsFor = s6RowsFor(pick);
  const runs = runSet2(codeOf(v), S6_SETS);
  const iss = inputIssue(v, runs);
  if (iss) return { m: iss };
  const fails = runs.filter((x) => !runOk(x, wantOf(x.vals)));
  if (!fails.length) return null;
  const R = (l, t) => runs.find((x) => x.vals.lives === l && x.vals.time === t);
  const isOver = (x) => x.lines.indexOf(over) >= 0;
  const out = (m, at) => ({ m, at: at.vals, rows: rowsFor(runs, at) });
  let node = null;
  try { node = jsParseLine(v)[0]; } catch (e) { node = null; }
  // bare — только голое имя коробки сбоку (plan12/03): тогда при (3, 10) игра правда кончилась.
  const bareName = (n) => !!n && n.k === 'ref' && n.path.length === 1 && (n.path[0] === 'lives' || n.path[0] === 'time');
  if (node && isLogicN(node) && (bareName(node.a) || bareName(node.b)) && isOver(R(3, 10))) return out(M.bare, R(3, 10));
  if (isOver(R(3, 10)) && !isOver(R(0, 0))) return out(M.flip, R(3, 10)); // flip раньше and (plan12/06, п. 3)
  if (/&&/.test(v) && !isOver(R(0, 10))) return out(M.and, R(0, 10));
  const lt = (x) => ({ l: x.vals.lives, t: x.vals.time });
  if (!isLogicV(v)) { const f1 = fails.find((x) => wantOf(x.vals) === over && !isOver(x)); if (f1) return out(fillL(M.one, lt(f1)), f1); }
  const f = fails[0];
  return out(fillL(M.wrong, Object.assign(lt(f), { need: wantOf(f.vals), got: f.lines.length ? f.lines.join(' · ') : '—' })), f);
};
const S6 = ({ p }) => {
  const pick = usePick();
  const rowsOf = (v, codeOf) => s6RowsFor(pick)(runSet2(codeOf(v), S6_SETS), null);
  return <GapTask2 p={p} id="s6" tpl={S6_TPL} gapAt={2} check={s6Check(pick)} rowsOf={rowsOf} names={['lives', 'time']} keys={AO_KEYS} max={40} example={C.s6.example} type="write-or" cls="j6b-gap" />;
};

// =============================================================================
// S7. НАЙДИ И ПОЧИНИ — 2 раунда: строка → исправление; после выбора код прогоняется по таблице игроков / уровней
//   (раунд 2: 12, 5, 25 — plan12/03), неверное исправление показывает первый неверный прогон.
// =============================================================================
const S7_R = [
  // Раунд 1 (plan12/06, п. 7): 9 строк — магазин работает верно (строка 4, нажатие → shopLine), поломка в строке 7.
  { code: byLang((l) => ['let hasKey = false;', 'let lives = 3;', 'let coins = 40;', 'if (coins >= 10 && lives > 0) {', logL('shop', l), '}', 'if (¤) {', logL('boss', l), '}']),
    at: 6, shop: 3, bad: 'lives > 0 || hasKey',
    fixes: [['ok', 'lives > 0 && hasKey'], ['lives3', 'lives > 3 || hasKey'], ['same', 'lives > 0 || hasKey === true']],
    names: ['hasKey', 'lives'], sets: [{ hasKey: false, lives: 3 }, { hasKey: true, lives: 3 }, { hasKey: false, lives: 5 }, { hasKey: true, lives: 0 }],
    want: (v) => (v.lives > 0 ? ['shop'] : []).concat(v.hasKey && v.lives > 0 ? ['boss'] : []) },
  { code: byLang((l) => ['let level = 12;', 'console.log("' + outL('check', l) + '");', 'if (¤) {', logL('bonus', l), '} else {', logL('noBonus', l), '}']), at: 2, bad: 'level >= 10 && <= 20',
    fixes: [['ok', 'level >= 10 && level <= 20'], ['chain', 'level >= 10 <= 20'], ['or', 'level >= 10 || level <= 20']],
    names: ['level'], sets: [{ level: 12 }, { level: 5 }, { level: 25 }],
    want: (v) => ['check', v.level >= 10 && v.level <= 20 ? 'bonus' : 'noBonus'] }
];
const shuffled = (n) => { const a = Array.from({ length: n }, (x, i) => i); for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const last = S7_R.length - 1;
  const [r, setR] = useState(solved ? last : 0);
  const [found, setFound] = useState(false);
  const [fix, setFix] = useState(solved ? 0 : null);
  const [okR, setOkR] = useState(solved);
  const [order, setOrder] = useState(() => shuffled(3));
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const [runN, setRunN] = useState(0);
  const lineMiss = useRef(0), fixMiss = useRef(0);
  const [waitNext, setWaitNext] = useState(false);
  const lad = useKzLadder(!solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'wonder' }]);
  useEffect(() => { lad.clear(); setMsg(null); if (r === 1 && !solved) sayNow(c.r2say, 'explain'); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = S7_R[r];
  const TR = c.rounds[r];
  const base = pick(R.code);
  const codeWith = (cond) => base.map((l) => l.replace('¤', cond));
  const runs = useMemo(() => (fix != null ? runSet2(codeWith(R.fixes[fix][1]), R.sets, R.at + 1) : null), [r, fix, base.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  // Ожидаемый вывод прогона — все строки консоли по порядку (в раунде 1 — магазин и босс).
  const okRun = (x) => !x.err && x.lines.join('\n') === R.want(x.vals).map((k) => pick(OUT[k])).join('\n');
  const failI = runs ? runs.findIndex((x) => !okRun(x)) : -1;
  const code = runs ? runs[failI >= 0 ? failI : 0].code : codeWith(R.bad);
  const tr = useMemo(() => jsTrace(code), [code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useTraceAnim(tr, r + ':' + runN);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => {
    if (!waitNext || !spoken) return;
    setWaitNext(false); setR((x) => x + 1); setOkR(false); setFound(false); setFix(null);
  }, [waitNext, spoken]); // eslint-disable-line react-hooks/exhaustive-deps
  const hints = [TR.hint1, TR.hint2, found ? c.hint3 : c.hint3Line];
  const say = (m, pose) => { setMsg(m ? zwOdd(m, lineMiss.current + fixMiss.current) : null); sayNow(m, pose); };
  const tapLine = (i) => {
    if (!canTap || solved || okR) return;
    if (i === R.at) {
      if (found) return;
      sfx('pop', true); setFound(true); setFix(null); setOrder(shuffled(3)); setMsg(null);
      return;
    }
    lineMiss.current += 1; shake(setBad, i); sfx('soft', true);
    say(r === 1 && i === 1 ? c.below : R.shop != null && i === R.shop ? TR.shopLine : TR.wrongLine, 'think');
    if (lineMiss.current >= 2) lad.bump();
  };
  const pickFix = (j) => {
    if (!canTap || solved || okR || !found) return;
    const f = R.fixes[j];
    setFix(j); setRunN((x) => x + 1);
    if (f[0] === 'ok') {
      sfx('ok', true); setOkR(true); setMsg(null);
      if (r === last) {
        put({ done: true });
        log({ screenId: 's7', type: 'fix-and-or', correct: true, firstTry: lineMiss.current + fixMiss.current === 0, attempts: S7_R.length + lineMiss.current + fixMiss.current, hints: lad.asked.current, depth: lad.lv, lineMisses: lineMiss.current, fixMisses: fixMiss.current });
        sayNow(joinL(joinL(praiseAt(c.right, r), TR.why), c.ok), 'cheer');
        return;
      }
      sayNow(joinL(praiseAt(c.right, r), TR.why), 'smile');
      tm.current = setTimeout(() => setWaitNext(true), reduceMotion() ? 300 : 1800);
      return;
    }
    fixMiss.current += 1; sfx('soft', true);
    setFound(false);
    say(TR.fixNo[f[0]], 'think');
    lad.bump();
  };
  const lines = runLines(code, A, pick, (i) => ({
    cls: (i === R.at && found && !okR ? ' is-hl j6-picked' : '') + (okR && i === R.at ? ' is-found' : '') + (bad === i ? ' is-bad' : '') + (lad.lv >= 3 && !found && !okR && i === R.at ? ' is-hl' : ''),
    onTap: canTap && !solved && !okR ? () => tapLine(i) : null, disabled: !canTap
  }));
  const ask = found && !okR ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || hintAt(lad.lv, hints))} err={!!msg} />
        <div className="kz-scene j1-scene j1-pair j6-tblscene j6-s7">
          <div className="kz-col">
            <span className="j1-dots">{S7_R.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {found && !okR ? (
              <div className="j6-fixes" translate="no">
                {order.map((j) => (
                  <button key={r + ':' + j} type="button" data-v={'f' + R.fixes[j][0]} disabled={!canTap} onClick={() => pickFix(j)}
                    className={'j5-lineb kz-a-drop' + (lad.lv >= 3 && R.fixes[j][0] === 'ok' ? ' is-led' : '')}><code>{jsParts('if (' + R.fixes[j][1] + ') {')}</code></button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="kz-col">
            {runs && (okR || !found) ? <RunTable2 rows={runs.map((x) => ({ vals: x.vals, sides: x.sides, out: x.err ? pick(UI.err) : x.lines.length ? x.lines.join(' · ') : '—', ok: okRun(x) }))} names={R.names} mark lit={failI >= 0 ? failI : null} /> : null}
            <JsSide anim={A} />
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. СВОЁ ПРАВИЛО — память hasKey, lives, coins; 4 игрока; условие if пишет ученик, верность образцом не проверяется.
//   Готово: две стороны через && или ||, каждая — полный вопрос (сравнение или hasKey), кто-то проходит, кто-то нет.
//   Причины (plan12/03 и 06): empty, cyr, gtEq, assign, amp, word, halfL, half, bareNum, name, syntax, single, bare,
//   same (одна коробка с обеих сторон), always, never.
// =============================================================================
const S8_TPL = byLang((l) => ['let hasKey = true;', 'let lives = 3;', 'let coins = 20;', 'if (¤) {', logL('boss', l), '} else {', logL('closed', l), '}']);
const S8_SETS = [{ hasKey: true, lives: 3, coins: 20 }, { hasKey: false, lives: 5, coins: 150 }, { hasKey: true, lives: 0, coins: 90 }, { hasKey: false, lives: 1, coins: 10 }];
const S8_NAMES = ['hasKey', 'lives', 'coins'];
// Стороны условия: листья цепочки && / ||.
const leavesOf = (n, acc) => { const out = acc || []; if (isLogicN(n)) { leavesOf(n.a, out); leavesOf(n.b, out); } else out.push(n); return out; };
// Имена коробок в стороне условия.
const refsOf = (n, acc) => { const out = acc || []; if (!n || typeof n !== 'object') return out; if (n.k === 'ref') out.push(n.path[0]); ['a', 'b'].forEach((k) => refsOf(n[k], out)); return out; };
const bareLeaf = (n) => !!n && ((n.k === 'ref' && !(n.path.length === 1 && n.path[0] === 'hasKey')) || n.k === 'num' || n.k === 'str' || n.k === 'bool');
const s8Check = (pick) => (v, codeOf) => {
  const M = C.s8.msgs;
  const boss = pick(OUT.boss);
  const runs = runSet2(codeOf(v), S8_SETS);
  const iss = inputIssue(v, runs);
  let node = null;
  try { node = jsParseLine(v)[0]; } catch (e) { node = null; }
  const two = !!node && hasLogic(node);
  const full = !!node && !leavesOf(node).some(bareLeaf);
  const boxes = {};
  if (node) leavesOf(node).forEach((n) => refsOf(n).forEach((x) => { boxes[x] = 1; }));
  const diff = Object.keys(boxes).length >= 2;
  const pass = runs.filter((x) => x.lines.indexOf(boss) >= 0).length;
  const mix = pass > 0 && pass < 4;
  const flags = { two: two && diff, full, mix };
  const rows = rows2(runs, null, pick).map((x, i) => Object.assign(x, { ok: runs[i].lines.indexOf(boss) >= 0 }));
  if (iss) return { m: iss }; // поломку ввода чек-лист не оценивает
  if (!two) return { m: M.single, flags, rows };
  if (!full) return { m: M.bare, flags, rows };
  if (!diff) return { m: M.same, flags, rows };
  if (pass === 4) return { m: M.always, flags, rows };
  if (pass === 0) return { m: M.never, flags, rows };
  return null;
};
const s8Rows = (pick, v, codeOf) => { const boss = pick(OUT.boss); const runs = runSet2(codeOf(v), S8_SETS); return rows2(runs, null, pick).map((x, i) => Object.assign(x, { ok: runs[i].lines.indexOf(boss) >= 0 })); };
const CHECK_SVG = <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
function Checklist({ flags }) {
  const pick = usePick();
  const f = flags || {};
  const on = [f.all || f.two, f.all || f.full, f.all || f.mix];
  return (
    <div className="j6b-check" translate="no">
      {C.s8.checklist.map((t, i) => (
        <span key={i} className={'j6b-ci' + (on[i] ? ' is-on' : flags ? ' is-off' : '')}><i>{on[i] ? CHECK_SVG : null}</i>{pick(t)}</span>
      ))}
    </div>
  );
}
const S8 = ({ p }) => {
  const pick = usePick();
  const store = useStore();
  const boss = pick(OUT.boss);
  const okText = (v) => {
    const n = runSet2(pick(S8_TPL).map((l) => l.replace('¤', v)), S8_SETS).filter((x) => x.lines.indexOf(boss) >= 0).length;
    return C.s8.okN[n - 1] || fillL(C.s8.ok, { n: UI.cnt[n - 1] || n }); // готовая фраза на 1–3 игрока (озвучка ZIP v2)
  };
  return <GapTask2 p={p} id="s8" tpl={S8_TPL} gapAt={3} check={s8Check(pick)} rowsOf={(v, codeOf) => s8Rows(pick, v, codeOf)} names={S8_NAMES} keys={AO_KEYS} max={48}
    example={C.s8.example} type="own-rule" okText={okText} onOk={(v) => store.set('j6bRule', { cond: v })} top={(f) => <Checklist flags={f} />} cls="j6b-gap j6b-s8" />;
};

// =============================================================================
// E2. ИТОГ — разгадка; правило ученика из S8 и его таблица; что умеем; следующий урок.
// =============================================================================
const E2_COLORS = { and: '#7C3AED', or: '#FA4F28', full: '#0FA38E', range: '#2563EB' };
function E2({ p }) {
  const pick = usePick();
  const c = C.e2;
  const store = useStore();
  const rule = (store.get('j6bRule') || { cond: 'coins >= 50 && lives > 1' }).cond;
  const prog = pick(S8_TPL).map((l) => l.replace('¤', rule));
  const runs = useMemo(() => runSet2(prog, S8_SETS), [prog.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const boss = pick(OUT.boss);
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === c.say.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  const tr = runs[0].tr;
  const A = useTraceAnim(tr);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j6b-end">
          <div className="j1-endpair">
            <div className="j4-endcode"><KzCode lines={runLines(prog, A, pick)} cls="kz-code-sm j1-js j1-num" /><JsCalc steps={condCalc(prog, tr, A.k)} /></div>
            <RunTable2 rows={rows2(runs, null, pick).map((x, i) => Object.assign(x, { ok: runs[i].lines.indexOf(boss) >= 0 }))} names={S8_NAMES} who mark cls={curK === 'own' ? 'is-on' : ''} />
          </div>
          <div className="kz-roles j1-endroles">
            {['and', 'or', 'full', 'range'].map((k) => (
              <span key={k} className={'kz-role' + (curK === k ? ' is-on' : '')} style={{ '--jc': E2_COLORS[k] }}>
                <i aria-hidden="true" />{pick(c.roles[k])}
              </span>
            ))}
          </div>
          <div className="kz-next"><Icon name="doc" size={18} /><span>{pick(UI.nextLesson)}: <b>{pick(UI.next)}</b></span></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// РЕЕСТР И КОРЕНЬ
// =============================================================================
const SCREENS = [
  { id: 'h2', code: 'HOOK', Comp: H2 }, { id: 's1', code: 'SHOW', Comp: S1 }, { id: 's2', code: 'LEVEL-1', Comp: S2 },
  { id: 's3', code: 'SHOW', Comp: S3 }, { id: 's4', code: 'LEVEL-1', Comp: S4 }, { id: 's5', code: 'LEVEL-2', Comp: S5 },
  { id: 's6', code: 'LEVEL-2', Comp: S6 }, { id: 's7', code: 'CHECK', Comp: S7 }, { id: 's8', code: 'TRANSFER', Comp: S8 },
  { id: 'e2', code: 'ACHIEVEMENT', Comp: E2 }
];
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));

function lessonJs6bArtifact(store) {
  const pr = store.get('j6bRule');
  return pr ? { type: 'js-and-or', rule: pr.cond } : null;
}

export default function JsUsloviya2q2({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
  setLmsVoice(voiceGender);
  const R = useLessonRoot({
    meta: META, total: SCREENS.length, studentName, lang, ttsApiBase, ttsKey, studentUuid: studentUuid || student_uuid, onFinished, startAt, onExit,
    extraPayload: (store) => ({ artifact: lessonJs6bArtifact(store) })
  });
  useParallax();
  const cur = SCREENS[R.i];
  const Comp = cur.Comp;
  const nextId = SCREENS[R.i + 1] && SCREENS[R.i + 1].id;
  useEffect(() => {
    if (!R.audio || !R.audio.warm) return undefined;
    const t = setTimeout(() => {
      R.audio.warm(heroLines(C[cur.id], R.lang).concat(heroLines(C[nextId], R.lang)).map((s) => spokenHtml(s, R.lang)));
    }, 700);
    return () => clearTimeout(t);
  }, [cur.id, nextId, R.lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = useKzTransition(cur.id + ':' + R.runN);
  const p = { screen: R.i, total: SCREENS.length, next: go(R.next, 1), prev: R.i > 0 ? go(R.prev, -1) : null, finish: R.finish, name: R.displayName };
  return (
    <R.Shell css={LESSON_CSS + CANON_UI_CSS}>
      <SpokenTags>
        {!R.done ? <Comp key={cur.id + ':' + R.runN} p={p} /> : null}
      </SpokenTags>
    </R.Shell>
  );
}
