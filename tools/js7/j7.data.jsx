// =============================================================================
// ДАННЫЕ И ЭКРАНЫ УРОКА 13 «Функции: создание и вызов» (решение docs/resheniya-js/urok-13/01 → 02 → 03).
// Движок — tools/jsengine (функции: jsTrace → fns, шаги fnDecl / call / ret; traceView → heads, wait, callAt, retAt;
// коробка «ƒ» в «Памяти»). Экраны библиотеки tools/jsscreens метку у заголовка функции не рисуют, поэтому все экраны
// урока — свои Comp на помощниках библиотеки (useRunTask, RunBar, gapLine, gapOf, useTwinQueue, Checklist, HelpCode,
// useShowHelp, Dots, shake, zwOdd, praiseAt, jssCm, logL). Тексты — C, OUT, UI в j7.src.jsx.
// =============================================================================

// ── Общее ──────────────────────────────────────────────────────────────────────
const top = (k, l) => logL(k, l).trim();
const fnOf = (name, keys, l) => ['function ' + name + '() {'].concat(keys.map((k) => logL(k, l)), ['}']);
const J7_RESERVED = { function: 1, if: 1, else: 1, let: 1, const: 1, var: 1, true: 1, false: 1, typeof: 1, return: 1, console: 1 };
const J7_NAME_RE = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
const j7Lev = (a, b) => {
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, (x, i) => [i].concat(Array(n).fill(0)));
  for (let j = 1; j <= n; j += 1) d[0][j] = j;
  for (let i = 1; i <= m; i += 1) for (let j = 1; j <= n; j += 1) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
};
const errOf = (tr) => jsErr(tr.items);
const isRef = (e) => !!e && /ReferenceError/.test(e.text);
const isSyn = (e) => !!e && /SyntaxError/.test(e.text);
// «Память» без запуска: что лежит в ней после строк функции (коробка «ƒ» уже на месте).
const memAfter = (code) => { const t = jsTrace(code); const s = t.steps || []; return s.length ? s[s.length - 1].mem || [] : []; };
const memNoOn = (mem) => (mem || []).map((b) => Object.assign({}, b, { on: false, nw: false, ch: false }));

// Метка у заголовка функции: «chaqirilmadi» / «2 marta chaqirildi». Не помещается в строку — короткая «2 marta»
// (правка E решения 03). Сначала рисуется длинная, замер — по ширине своей строки и окна кода.
function HeadLab({ n }) {
  const pick = usePick();
  const ref = useRef(null);
  const txt = pick(n ? fillL(UI.calledN, { n: n }) : UI.notCalled);
  const [short, setShort] = useState(false);
  const [rs, setRs] = useState(0);
  useLayoutEffect(() => { setShort(false); }, [txt, rs]);
  useLayoutEffect(() => {
    if (short || !n) return;
    const el = ref.current;
    const line = el && el.closest('.kz-line');
    const box = el && el.closest('.kz-code');
    if (line && box && line.offsetWidth > box.clientWidth + 1) setShort(true);
  });
  useEffect(() => {
    const f = () => setRs((x) => x + 1);
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  return <span ref={ref} className={'j7-hlab' + (n ? ' is-n' : '')}>{short && n ? pick(fillL(UI.calledShort, { n: n })) : txt}</span>;
}
// Строки кода с ходом выполнения и меткой у заголовка функции (после того как функция создана или вызвана).
function fnLines(code, A, pick, extra) {
  return code.map((t, i) => {
    const n = i + 1;
    const ex = extra ? extra(i) : {};
    const o = Object.assign({}, ex, { cls: (A ? execCls(A, n) : '') + (ex.cls || '') });
    const h = A && A.heads && A.heads[n];
    if (h && (h.made || h.n)) return codeLine('l' + i, jsParts(String(t).trim()).concat([' ', <HeadLab key="hl" n={h.n} />]), Object.assign({ d: indOf(t) }, o));
    return jsL('l' + i, 0, t, o);
  });
}
// Правая колонка: «Память» и консоль; строка консоли hl — красная (крючок).
function J7Side({ A, mem, items, hl }) {
  return (
    <div className="j2-side">
      <JsMem mem={A ? A.mem : mem} />
      <div className="j1-concard"><JsConsole items={A ? A.shown : items || []} hl={hl} cls={hl != null ? 'j7-con-bad' : ''} empty={UI.conEmpty} /></div>
    </div>
  );
}

// Журнал (решение 06, п. 4): высшая ступень помощи за весь экран — lad.clear() сбрасывает её между раундами.
// selfSolved — третьей ступени не было ни в одном раунде; helped — была любая ступень.
function useHelpMax(lad) {
  const m = useRef(0);
  if (lad.lv > m.current) m.current = lad.lv;
  return m;
}
const helpOf = (m, third) => ({ selfSolved: !third && m.current < 3, helped: !!third || m.current > 0 });

// Панель ошибки закрывается по тексту, а zwOdd различает тексты только по чётности промаха: та же причина через
// чётное число промахов (в S6 — «Yonib turgan kartochkani bosing» на втором месте) панель не открывала.
// Здесь у каждого промаха свой невидимый хвост; в голос он не уходит (sayNow получает исходный текст).
const zwN = (m, n) => { if (!m || typeof m !== 'object') return m; const o = {}; for (const k in m) o[k] = m[k] + '\u200B'.repeat(n); return o; };
const missN = (T, m, sayNow) => { T.miss(m, sayNow); T.setMsg(zwN(m, T.st.current.misses)); };

// ── S1 · HOOK «Три копии» ──────────────────────────────────────────────────────
const S1_CODE = byLang((l) => ['lvl1', 'done', 'p20', 'lvl2', 'done', 'p20', 'lvl3', 'done', 'p10'].map((k) => top(k, l)));
function S1({ p }) {
  const pick = usePick();
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const code = pick(S1_CODE);
  const [tr, setTr] = useState(solved ? jsTrace(code) : null);
  const [runN, setRunN] = useState(0);
  const A = useTraceAnim(tr, runN);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.riddle : c.say, pose: solved ? 'curious' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const run = () => {
    if (!canTap || tr) return;
    const t = jsTrace(code);
    sfx('pop', true); setTr(t); setRunN((x) => x + 1);
    tm.current = setTimeout(() => {
      sfx('soft', true); put({ done: true });
      log({ screenId: 's1', type: 'hook', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0, selfSolved: true, helped: false });
      sayNow(c.two, 'wonder'); say(c.riddle, 'curious');
    }, (t.n + 1) * 560 * (reduceMotion() ? 0.05 : 1) + 200);
  };
  const done = solved || !!(tr && !A.fresh);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.askDone : c.ask} />
        <div className="kz-scene j1-scene j1-pair j7-s1">
          <div className="kz-col">
            <KzCode lines={fnLines(code, tr ? A : null, pick, (i) => ({ cls: done && i === 8 ? ' j7-bad' : '' }))} cls="kz-code-sm j1-js j1-num" />
          </div>
          <div className="kz-col"><J7Side A={tr ? A : null} mem={[]} hl={done ? 8 : null} /></div>
        </div>
        {!tr ? <RunBar onRun={run} ready={canTap} canTap={canTap} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S2, S4 · SHOW: показ фазами (код, остановки, реплики steps) с меткой у заголовка, без «Расчёта» ──────
function FnShow({ p, id, d }) {
  const pick = usePick();
  const c = C[id];
  const phases = d.phases;
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const codes = phases.map((ph) => pick(ph.code));
  const trs = useMemo(() => codes.map((cd) => jsTrace(cd)), [codes.map((x) => x.join('|')).join('#')]); // eslint-disable-line react-hooks/exhaustive-deps
  const last = phases.length - 1;
  const [ph, setPh] = useState(solved ? last : 0);
  const [k, setK] = useState(solved ? 99 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say, pose: 'explain' }]);
  const ms = reduceMotion() ? 0.1 : 1;
  const steps = [];
  let si = 0;
  phases.forEach((pl, i) => {
    const n = trs[i].n;
    steps.push({ act: () => { setPh(i); setK(0); } });
    steps.push({ wait: 600 * ms });
    let from = 1;
    (pl.stops || [n]).forEach((stop, j) => {
      for (let s = from; s <= stop; s += 1) {
        const ss = s;
        const st = trs[i].steps[ss - 1] || {};
        steps.push({ act: () => { sfx(st.call != null || st.ret != null ? 'blip' : 'pop', true); setK(ss); } });
        steps.push({ wait: (st.call != null || st.ret != null ? 1100 : 750) * ms });
      }
      from = Math.max(from, stop + 1);
      steps.push({ say: [{ text: c.steps[si], pose: (pl.poses && pl.poses[j]) || 'point' }] });
      si += 1;
    });
    for (let s = from; s <= n; s += 1) { const ss = s; steps.push({ act: () => setK(ss) }); steps.push({ wait: 700 * ms }); }
    steps.push({ act: () => setK(99) });
    steps.push({ wait: 500 * ms });
  });
  steps.push({ act: () => put({ done: true }) });
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = codes[ph];
  const A = traceView(trs[ph], k);
  const newAt = phases[ph].newAt;
  const lines = fnLines(code, k === 0 ? null : A, pick, (i) => ({ cls: (k === 0 ? ' j2-dim' : '') + (newAt === i ? ' is-new j7-newl' : '') }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene j1-scene j1-pair j7-show">
          <div className="kz-col">
            {phases.length > 1 ? <span className="j5-runs">{phases.map((x, i) => <i key={i} className={i < ph ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(UI.runN)} {i + 1}</i>)}</span> : null}
            <KzCode key={ph} lines={lines} cls="kz-code-sm j1-js j1-num" />
          </div>
          <div className="kz-col"><J7Side A={k === 0 ? null : A} mem={[]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}
const BONUS = byLang((l) => fnOf('bonus', ['done', 'p20'], l));
const S2_D = { phases: [
  { code: BONUS, stops: [1], poses: ['explain'] },
  { code: byLang((l) => fnOf('bonus', ['done', 'p20'], l).concat(['bonus();'])), stops: [2, 5], newAt: 4, poses: ['point', 'smile'] },
  { code: byLang((l) => fnOf('bonus', ['done', 'p20'], l).concat(['bonus;'])), stops: [2, 2], newAt: 4, poses: ['think', 'explain'] }
] };
const S4_D = { phases: [
  { code: byLang((l) => fnOf('bonus', ['done', 'p20'], l).concat(['bonus();', 'bonus();'])), stops: [2, 5, 9, 9], poses: ['point', 'explain', 'point', 'smile'] }
] };

// ── S3 · LEVEL-1 «Вызови функцию»: пропуск под функцией, два раунда; причины — порядок решения 03 ─────────
const S3_R = [
  { fn: 'bonus', block: ['done', 'p20'], want: ['done', 'p20'] },
  { fn: 'jump', block: ['hop'], want: ['hop', 'hop'] }
];
// Имя fn без скобок где-то в строке / только голые имена fn (через «;» и пробелы) — правка 06, п. 1–2.
const reEsc = (x) => x.replace(/\$/g, '\\$');
// Имя внутри кавычек — текст, а не голое имя: строки срезаются до проверки.
const unQ = (v) => v.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, '""');
const bareIn = (v, fn) => new RegExp('(^|[^\\w$])' + reEsc(fn) + '(?![\\w$])(?!\\s*\\()').test(unQ(v));
const onlyBare = (v, fn) => new RegExp('^(' + reEsc(fn) + '\\s*;?\\s*)+$').test(v);
// Причина промаха раунда r (v — ввод после trim, «;» в конце срезан; raw — как написан). m: null — верно.
// Порядок — решение 06, п. 1: R1 empty, cyr, decl, brace, log, quoted, noParens, name, syntax, halfParens, extra1, other;
// R2 … quoted, sep, oldName, name, syntax, noParens, halfParens, once, many, other.
function s3Reason(r, raw, v, l) {
  const R = S3_R[r];
  const M = C.s3.msgs;
  if (!v) return { m: M.empty };
  if (hasCyr(v)) return { m: jssCm('s3').cyr, run: true };
  if (/\bfunction\b/.test(v)) return { m: M.decl };
  if (/[{}]/.test(v)) return { m: M.brace };
  if (/console\s*\.\s*log/.test(v)) return { m: M.log };
  if (/["'`]/.test(v) && !/\(/.test(v)) return { m: M.quoted, run: true };
  const code = fnOf(R.fn, R.block, l).concat([raw]);
  const tr = jsTrace(code);
  const e = errOf(tr);
  const logs = jsLogs(tr.items);
  const out = (k) => jssOutL(k, l);
  const same = (want) => !e && logs.join('\n') === want.map(out).join('\n');
  if (r === 0) {
    if (!e && onlyBare(v, R.fn)) return { m: M.noParens, tr };
    if (isRef(e)) return { m: M.name, tr };
    if (isSyn(e)) return { m: M.syntax, tr };
    if (!e && bareIn(v, R.fn)) return { m: C.cm.halfParens, tr };
    const blk = R.block.map(out);
    if (!e && logs.length >= blk.length * 2 && logs.length % blk.length === 0 && logs.every((x, i) => x === blk[i % blk.length])) return { m: M.extra1, tr };
    if (same(R.want)) return { m: null, tr };
    return { m: M.other, tr };
  }
  if (isSyn(e) && /jump\s*\([^;]*\)\s*jump\s*\(/.test(v)) return { m: M.sep, tr };
  if (/\bbonus\b/.test(v)) return { m: M.oldName, tr };
  if (isRef(e)) return { m: M.name, tr };
  if (isSyn(e)) return { m: M.syntax, tr };
  if (!e && onlyBare(v, R.fn)) return { m: M.noParens, tr };
  if (!e && bareIn(v, R.fn)) return { m: C.cm.halfParens, tr };
  const hops = logs.filter((x) => x === out('hop')).length;
  if (!e && hops === 1 && logs.length === 1) return { m: M.once, tr };
  if (!e && hops >= 3 && hops === logs.length) return { m: hops > 5 ? M.manyX : fillL(M.many, { n: hops }), tr };
  if (same(R.want)) return { m: null, tr };
  return { m: M.other, tr };
}
function S3({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const last = S3_R.length - 1;
  const [r, setR] = useState(solved ? last : 0);
  const [okR, setOkR] = useState(solved);
  const ty = useTagTyping({ max: 40 });
  const TR = c.rounds[r];
  const R = S3_R[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const base = fnOf(R.fn, R.block, lang).concat(['¤']);
  const gapAt = base.length - 1;
  const [shown, setShown] = useState(solved ? fnOf(R.fn, R.block, lang).concat(['jump(); jump();']) : null);
  const [tr, setTr] = useState(solved ? jsTrace(fnOf(R.fn, R.block, lang).concat(['jump(); jump();'])) : null);
  const [runN, setRunN] = useState(0);
  const A = useTraceAnim(tr, runN);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0 });
  const [waitNext, setWaitNext] = useState(false);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const led = useIdleLed(canTap && !okR && !ty.val, 0);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => {
    if (!waitNext || !spoken) return;
    setWaitNext(false);
    tm.current = setTimeout(() => {
      setR(1); setOkR(false); setShown(null); setTr(null); ty.setVal(''); T.setMsg(null); T.lad.clear();
      rs.current = { tries: 0, misses: 0 };
      sayNow(c.rounds[1].say, 'explain');
    }, reduceMotion() ? 100 : 700);
  }, [waitNext, spoken]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = () => {
    if (!canTap || okR || waitNext) return;
    const raw = JS_Q(ty.val).trim();
    const v = raw.replace(/;\s*$/, '').trim();
    rs.current.tries += 1;
    const res = s3Reason(r, raw, v, lang);
    if (res.tr || res.run) {
      const cd = fnOf(R.fn, R.block, lang).concat([raw]);
      setShown(cd); setTr(res.tr || jsTrace(cd)); setRunN((x) => x + 1);
    }
    if (res.m) { rs.current.misses += 1; missN(T, res.m, sayNow); return; }
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: rs.current.misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3, helped: T.lad.lv > 0 };
    if (r < last) { sfx('ok', true); sayNow(TR.right, 'smile'); setWaitNext(true); return; }
    sfx('win', true); put({ done: true });
    log(T.logRec('s3', 'write-call', Object.assign({ correct: true, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current }, helpOf(hm))));
    sayNow(c.ok, 'cheer');
  };
  const code = shown || base;
  const all = fnLines(code, tr ? A : null, pick).map((x, i) => (
    i === gapAt && !okR ? gapLine('l' + i, '¤', gapOf('g', ty, T.setMsg, run, c.ph, c.ask, 40, led, true), { cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) }) : x));
  const mem0 = memAfter(fnOf(R.fn, R.block, lang));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.ok : c.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <div className="kz-scene j1-scene j1-pair j7-gap j7-s3">
          <div className="kz-col">
            <span className="j1-dots">{S3_R.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            <div className="j5-rule">{pick(TR.goal)}</div>
            <KzCode key={r} lines={all} cls="kz-code-sm j1-js j1-num" />
            {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
          </div>
          <div className="kz-col"><J7Side A={tr ? A : null} mem={mem0} /></div>
        </div>
        {!okR ? <KeyRow keys={['(', ')', ';']} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 3} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S5 · PREDICT: варианты — мини-консоли; R1 — разгадка загадки; близнецы; третья ступень — строки-вызовы ──
const S5_ROUNDS = [
  { code: byLang((l) => fnOf('bonus', ['done'], l).concat([top('lvl1', l), 'bonus();', top('lvl2', l)])), a: 1,
    opts: [['done', 'lvl1', 'lvl2'], ['lvl1', 'done', 'lvl2'], ['done', 'lvl1', 'done', 'lvl2'], ['lvl1', 'lvl2']], keys: ['kodi', null, 'twice', 'none'],
    twin: { code: byLang((l) => fnOf('gift', ['gift'], l).concat([top('start', l), 'gift();', top('finish', l)])), a: 3,
      opts: [['gift', 'start', 'finish'], ['start', 'finish'], ['gift', 'start', 'gift', 'finish'], ['start', 'gift', 'finish']] } },
  { code: byLang((l) => fnOf('hello', ['hello'], l).concat(['hello();', top('started', l), 'hello();'])), a: 2,
    opts: [['hello', 'hello', 'started'], ['started', 'hello', 'hello'], ['hello', 'started', 'hello'], ['hello', 'started']], keys: ['grouped', 'after', null, 'once'],
    twin: { code: byLang((l) => fnOf('hit', ['hit'], l).concat(['hit();', top('boss', l), 'hit();'])), a: 0,
      opts: [['hit', 'boss', 'hit'], ['hit', 'hit', 'boss'], ['hit', 'boss'], ['boss', 'hit', 'hit']] } },
  { code: byLang((l) => fnOf('bonus', ['done'], l).concat([top('lvl1', l), 'bonus;'])), a: 0,
    opts: [['lvl1'], ['lvl1', 'done'], ['redErr'], ['done', 'lvl1']], keys: [null, 'call', 'err', 'top'],
    twin: { code: byLang((l) => fnOf('win', ['win'], l).concat([top('final', l), 'win;'])), a: 2,
      opts: [['win', 'final'], ['final', 'win'], ['final'], ['redErr']] } }
];
const isCallLine = (t) => /^[A-Za-z_$][\w$]*\s*\(\s*\)\s*;?$/.test(String(t).trim());
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => S5_ROUNDS.map((R, i) => Object.assign({}, R, { why: c.rounds[i].why, no: c.rounds[i].no, ri: i, twin: Object.assign({}, R.twin, { why: c.rounds[i].twin.why, ri: i }) })), []); // eslint-disable-line react-hooks/exhaustive-deps
  const tw = useTwinQueue(base);
  const RS = tw.q;
  const [r, setR] = useState(solved ? base.length - 1 : 0);
  const [ans, setAns] = useState(solved ? base[base.length - 1].a : null);
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const misses = useRef(0), taps = useRef(0), twins = useRef(0), twinMiss = useRef(0), missR = useRef({}), riddleA = useRef(null);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = RS[r];
  const code = pick(R.code);
  const tr = useMemo(() => jsTrace(code), [r, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useTraceAnim(ans != null ? tr : null, r);
  const [waitNext, setWaitNext] = useState(false);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => {
    if (!waitNext || !spoken || (ans != null && A.fresh)) return;
    setWaitNext(false);
    tm.current = setTimeout(() => { setR((x) => x + 1); setAns(null); }, reduceMotion() ? 200 : 900);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const hasCalls = code.some(isCallLine);
  const hints = [c.hints[0], c.hints[1], hasCalls ? c.hint3 : c.hint3None];
  const tap = (i) => {
    if (!canTap || solved || ans != null || waitNext) return;
    const ok = i === R.a;
    taps.current += 1;
    setAns(i);
    if (r === 0 && riddleA.current == null) riddleA.current = i;
    let m;
    if (ok) { sfx('ok', true); setMsg(null); m = R.why; } else {
      misses.current += 1; sfx('soft', true); shake(setBad, i);
      missR.current[r] = true; if (R.isTwin) twinMiss.current += 1;
      if (misses.current >= 2) lad.bump();
      m = R.isTwin ? R.why : ((R.keys && R.keys[i] && R.no[R.keys[i]]) || R.why);
      if (!R.isTwin && tw.add(r)) twins.current += 1;
      setMsg(zwN(m, misses.current));
    }
    const lastR = (ok || R.isTwin) && r === RS.length - 1;
    const isR1 = !R.isTwin && R.ri === 0;
    let speech = ok ? joinL(praiseAt(c.right, R.ri), m) : m;
    if (isR1) speech = joinL(speech, c.riddle);
    if (lastR) {
      put({ done: true });
      log({ screenId: 's5', type: 'predict-call', correct: twinMiss.current === 0, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3, helped: hm.current > 0, rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: RS.filter((x, k) => !x.isTwin && !missR.current[k]).length, riddleAnswer: riddleA.current });
      sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
      return;
    }
    if (!ok && !R.isTwin) speech = joinL(speech, jssUi('twinNext'));
    sayNow(speech, ok ? 'smile' : 'think');
    setWaitNext(true);
  };
  const lit = ans == null && !solved && lad.lv >= 3;
  const lines = fnLines(code, ans != null ? A : null, pick, (i) => ({ cls: lit ? (isCallLine(code[i]) ? ' is-hl j7-lit' : ' j7-dimb') : '' }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved ? null : (msg || hintAt(lad.lv, hints))} err={!!msg} />
        <div className="kz-scene j1-scene j1-pair j1-predict j7-pred">
          <div className="kz-col">
            <Dots RS={RS} r={r} done={ans != null} />
            <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
            <div className={'j1-opts j7-opts' + (ans != null ? ' is-answered' : '')} key={'o' + r}>
              {R.opts.map((o, i) => (
                <button key={i} type="button" data-v={'o' + i} disabled={!canTap || solved || ans != null || waitNext}
                  className={'j1-opt j7-opt kz-a-drop' + (ans != null && i === R.a ? ' is-ok' : '') + (bad === i || (ans === i && i !== R.a) ? ' is-bad' : '')} onClick={() => tap(i)} translate="no">
                  <span className="j7-mc">{o.map((k, j) => <span key={j} className={'j7-mcl' + (k === 'redErr' ? ' is-err' : '')}>{pick(OUT[k])}</span>)}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="kz-col"><J7Side A={ans != null ? A : null} mem={[]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S6 · LEVEL-2 «Собери функцию»: четыре пустые строки, карточки по порядку; потом замена «+20» → «+30» ──────
const S6_CARDS = [
  { key: 'A', text: () => 'function bonus() {' },
  { key: 'B', text: (l) => logL('done', l) },
  { key: 'C', text: (l) => logL('p20', l) },
  { key: 'D', text: () => '}' },
  { key: 'X1', text: () => 'bonus() {' },
  { key: 'X2', text: () => 'function bonus {' },
  { key: 'X3', text: () => 'bonus();' }
];
const S6_ORDER = ['A', 'B', 'C', 'D'];
const S6_TAIL = (l) => [top('lvl1', l), 'bonus();', top('lvl2', l), 'bonus();'];
// Причина по месту (0…3) и карточке — таблица решения 03.
function s6Miss(k, key) {
  const M = C.s6.miss;
  if (key === 'X3') return M.call;
  if (k === 0) return key === 'D' ? M.p1Close : key === 'X1' ? M.noKw : key === 'X2' ? M.noParen : M.p1Body;
  if (k === 3) return M.headClose;
  if (key === 'C') return M.order;
  if (key === 'D') return M.early;
  return M.headBody;
}
function S6({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const N = S6_ORDER.length;
  const [k, setK] = useState(solved ? N : 0);
  const [order] = useState(() => shuffled(S6_CARDS.length));
  const [bad, setBad] = useState(null);
  const [ledK, setLedK] = useState(null);
  const [exK, setExK] = useState(null);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const posMiss = useRef([0, 0, 0, 0]);
  const litUsed = useRef(false), third = useRef(false);
  // После нажатия подсвеченной карточки Коди говорит litWhy[место]; нажатия ждут, пока он договорит (решение 06, п. 7).
  const [litHold, setLitHold] = useState(null); // null | 'next' | 'fin'
  const [phase, setPhase] = useState(solved ? 3 : 0); // 0 — сборка, 1 — первый запуск, 2 — печать «+30», 3 — второй запуск
  const [typed, setTyped] = useState(null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'wonder' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || phase === 3, spoken);
  const full = (prize) => fnOf('bonus', ['done', prize], lang).concat(S6_TAIL(lang));
  const [tr, setTr] = useState(solved ? jsTrace(full('p30')) : null);
  const [runN, setRunN] = useState(0);
  const A = useTraceAnim(tr, runN);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  // ok — после первого запуска; когда отзвучит — печать «+30» и swap, второй запуск под неё.
  const [okSaid, setOkSaid] = useState(false);
  useEffect(() => {
    if (phase !== 1 || !okSaid || !spoken) return;
    setPhase(2);
    const from = jssOutL('p20', lang), to = jssOutL('p30', lang);
    const steps = [];
    for (let i = from.length; i >= 1; i -= 1) steps.push(from.slice(0, i));
    for (let i = 1; i <= to.length; i += 1) steps.push(to.slice(0, i));
    sayNow(c.swap, 'explain');
    steps.forEach((s, i) => later(() => setTyped(s), 70 * i));
    later(() => {
      setTyped(null); setPhase(3); setTr(jsTrace(full('p30'))); setRunN((x) => x + 1); sfx('pop', true);
      put({ done: true });
    }, 70 * steps.length + 300);
  }, [phase, okSaid, spoken]); // eslint-disable-line react-hooks/exhaustive-deps
  const finish = () => {
    sfx('win', true);
    log(T.logRec('s6', 'build-function', Object.assign({ correct: !litUsed.current, depth: hm.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current }, helpOf(hm, third.current))));
    const t1 = jsTrace(full('p20'));
    setTr(t1); setRunN((x) => x + 1); setPhase(1);
    later(() => { sayNow(c.ok, 'cheer'); setOkSaid(true); }, (t1.n + 1) * 560 + 400);
  };
  useEffect(() => {
    if (!litHold || !spoken) return;
    const w = litHold;
    setLitHold(null);
    if (w === 'fin') finish();
  }, [litHold, spoken]); // eslint-disable-line react-hooks/exhaustive-deps
  const tap = (key) => {
    if (!canTap || k >= N || litHold) return;
    if (key !== S6_ORDER[k]) {
      const j = posMiss.current[k]; posMiss.current[k] = j + 1;
      shake(setBad, key);
      const m = j === 0 ? s6Miss(k, key) : j === 1 ? c.hints[1] : j === 2 ? c.hints[2] : c.hintLit;
      if (j === 2) { setExK(k); third.current = true; }
      if (j >= 3) { setLedK(k); third.current = true; }
      missN(T, m, sayNow); return;
    }
    const wasLit = ledK === k;
    if (T.lad.lv >= 3) third.current = true;
    T.hit(); sfx('pop', true); setLedK(null); setExK(null); T.lad.clear();
    const nk = k + 1;
    setK(nk);
    if (wasLit) {
      litUsed.current = true;
      sayNow(c.litWhy[k], 'explain');
      setLitHold(nk >= N ? 'fin' : 'next');
      return;
    }
    if (nk >= N) finish();
  };
  let lines;
  if (k >= N) {
    const prize = phase >= 2 ? 'p30' : 'p20';
    const code = full(prize);
    lines = fnLines(code, A, pick, (i) => ({ cls: i === 2 && phase === 2 ? ' is-hl j7-typing' : '' }));
    if (phase === 2 && typed != null) lines[2] = codeLine('l2', jsParts('console.log("' + typed + '");').concat([<span key="car" className="j2-caret" aria-hidden="true" />]), { d: 1, cls: 'is-hl j1-line j7-typing' });
  } else {
    const placed = S6_ORDER.slice(0, k).map((key) => S6_CARDS.find((x) => x.key === key).text(lang));
    lines = placed.map((t, i) => jsL('p' + i, 0, t, { cls: i === k - 1 ? ' is-new' : '' }));
    for (let i = k; i < N; i += 1) lines.push(codeLine('s' + i, [<span key="sl" className={'j7-slot' + (i === k ? ' is-now' : '')} aria-hidden="true" />], { d: i === 1 || i === 2 ? 1 : 0, cls: i === k ? 'is-hl j1-line' : 'j2-dim' }));
    S6_TAIL(lang).forEach((t, i) => lines.push(jsL('t' + i, 0, t, { cls: ' j2-dim' })));
  }
  const showEx = k < N && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={k >= N ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={k >= N && !litHold ? c.ok : c.ask} hint={k >= N ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-build' + (k < N ? ' is-part' : '')}>
          <div className="kz-col">
            <div className="j5-rule">{pick(c.goal)}</div>
            <KzCode key={k >= N ? 'full' : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {showEx ? <HelpCode code={'function fly() {\n' + logL('fly', lang) + '\n}'} /> : null}
            {k < N ? (
              <div className="j7-cards" translate="no">
                {order.map((ix) => {
                  const cd = S6_CARDS[ix];
                  const used = S6_ORDER.slice(0, k).indexOf(cd.key) >= 0;
                  const led = (ledK === k) && cd.key === S6_ORDER[k];
                  return (
                    <button key={cd.key} type="button" data-v={'c' + cd.key} disabled={!canTap || used || !!litHold} onClick={() => tap(cd.key)}
                      className={'j7-card' + (used ? ' is-used' : '') + (bad === cd.key ? ' is-bad' : '') + (led ? ' is-led' : '')}>
                      <code>{jsParts(cd.text(lang).trim())}</code>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
          <div className="kz-col"><J7Side A={tr ? A : null} mem={[]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S7 · LEVEL-2 «Заголовок для сундука»: пропуск на месте заголовка; «;» в конце — своя причина ──────────
const S7_TAIL = (l) => [logL('chest', l), logL('p50', l), '}', top('room1', l), 'chest();', top('room2', l), 'chest();'];
const S7_WANT = ['room1', 'chest', 'p50', 'room2', 'chest', 'p50'];
function s7Reason(raw, l) {
  const M = C.s7.msgs;
  let v = raw.replace(/\s*\{\s*$/, '').trim();
  if (!v) return { m: M.empty };
  const code = (h) => [h + ' {'].concat(S7_TAIL(l));
  if (hasCyr(v)) return { m: jssCm('s7').cyr, v, code: code(v) };
  const w0 = (/^[A-Za-z_$][\w$]*/.exec(v) || [''])[0];
  const fnLike = (w) => !!w && w !== 'function' && (w.toLowerCase() === 'function' || j7Lev(w.toLowerCase(), 'function') <= 2);
  if (/;\s*$/.test(v) && (w0 === 'function' || fnLike(w0))) return { m: M.semi, v, code: code(v) };
  v = v.replace(/[;\s]+$/, '').trim();
  const cd = code(v);
  if (/[{}]/.test(v)) return { m: M.brace, v, code: cd };
  if (fnLike(w0)) return { m: M.kwTypo, v, code: cd };
  if (w0 !== 'function') return { m: M.noKw, v, code: cd };
  if (/^function\s+[A-Za-z_$][\w$]*$/.test(v)) return { m: M.noParen, v, code: cd };
  const tr = jsTrace(cd);
  const e = errOf(tr);
  if (isSyn(e)) return { m: M.syntax, v, code: cd, tr };
  if (isRef(e)) return { m: M.name, v, code: cd, tr };
  if (!e && jsLogs(tr.items).join('\n') === S7_WANT.map((k) => jssOutL(k, l)).join('\n')) return { m: null, v, code: cd, tr };
  return { m: M.other, v, code: cd, tr };
}
function S7({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const ty = useTagTyping({ max: 40 });
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const base = ['¤ {'].concat(S7_TAIL(lang));
  const doneCode = ['function chest() {'].concat(S7_TAIL(lang));
  const [ok, setOk] = useState(solved);
  const [shown, setShown] = useState(solved ? doneCode : null);
  const [tr, setTr] = useState(solved ? jsTrace(doneCode) : null);
  const [runN, setRunN] = useState(0);
  const A = useTraceAnim(tr, runN);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led = useIdleLed(canTap && !ok && !ty.val, 0);
  const run = () => {
    if (!canTap || ok) return;
    const res = s7Reason(JS_Q(ty.val).trim(), lang);
    if (res.code) { setShown(res.code); setTr(res.tr || jsTrace(res.code)); setRunN((x) => x + 1); }
    if (res.m) { missN(T, res.m, sayNow); return; }
    T.hit(); sfx('win', true); setOk(true); put({ done: true, v: res.v });
    log(T.logRec('s7', 'write-function-head', helpOf(hm)));
    sayNow(c.ok, 'cheer');
  };
  const code = shown || base;
  const all = fnLines(code, tr ? A : null, pick, (i) => ({ cls: tr ? '' : (i > 0 ? ' j2-dim' : '') })).map((x, i) => (
    i === 0 && !ok ? gapLine('l0', '¤ {', gapOf('g', ty, T.setMsg, run, c.ph, c.ask, 40, led, true), { cls: 'is-hl j1-line' + execCls(tr ? A : null, 1) }) : x));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <div className="kz-scene j1-scene j1-pair j7-gap">
          <div className="kz-col">
            <div className="j5-rule">{pick(c.goal)}</div>
            <KzCode lines={all} cls="kz-code-sm j1-js j1-num" />
            {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example)} /> : null}
          </div>
          <div className="kz-col"><J7Side A={tr ? A : null} mem={[]} /></div>
        </div>
        {!ok ? <KeyRow keys={['(', ')']} ty={ty} canTap={canTap} onCheck={run} ready={ty.val.trim().length >= 8} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S8 · CHECK «Найди и почини»: три раунда, поломка в разных строках; справа «Память» и консоль ────────────
const S8_RD = [
  { code: (l) => fnOf('bonus', ['done'], l).concat([top('lvl1', l), 'bonus();', top('lvl2', l), '¤']), at: 6, bad: 'bonus;',
    fixes: [['ok', 'bonus();'], ['brace', 'bonus{}'], ['decl', 'function bonus();']], notes: { 0: 'fnOk', 1: 'fnOk', 2: 'fnOk', 3: 'wrong', 4: 'wrongLine5', 5: 'wrong' } },
  { code: (l) => fnOf('bonus', ['done'], l).concat([top('lvl1', l), '¤', top('lvl2', l)]), at: 4, bad: 'Bonus();', sayKey: 'r2say',
    fixes: [['ok', 'bonus();'], ['caps', 'Bonus;'], ['noParens', 'bonus;']], notes: { 0: 'fnOk', 1: 'fnOk', 2: 'fnOk', 3: 'wrong', 5: 'belowRt' } },
  { code: (l) => ['¤'].concat([logL('done', l), '}', top('lvl1', l), 'bonus();']), at: 0, bad: 'function bonus {', sayKey: 'r3say',
    fixes: [['ok', 'function bonus() {'], ['noKw', 'bonus() {'], ['noName', 'function () {']], notes: { 1: 'below', 2: 'below', 3: 'below', 4: 'below' } }
];
function S8({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s8;
  const log = useLog();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const last = S8_RD.length - 1;
  const [r, setR] = useState(solved ? last : 0);
  const [found, setFound] = useState(false);
  const [fix, setFix] = useState(solved ? 0 : null);
  const [okR, setOkR] = useState(solved);
  const [order, setOrder] = useState(() => shuffled(S8_RD[0].fixes.length));
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const [runN, setRunN] = useState(0);
  const lineMiss = useRef(0), fixMiss = useRef(0), perR = useRef([]);
  const [waitNext, setWaitNext] = useState(false);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  const litUsed = useRef(false);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'wonder' }]);
  useEffect(() => { lad.clear(); setMsg(null); if (r > 0 && !solved && S8_RD[r].sayKey) sayNow(c[S8_RD[r].sayKey], 'explain'); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = S8_RD[r];
  const TR = c.rounds[r];
  const base = R.code(lang);
  const codeWith = (t) => base.map((x) => x.replace('¤', t));
  const code = codeWith(fix != null ? R.fixes[fix][1] : R.bad);
  const tr = useMemo(() => jsTrace(code), [code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useTraceAnim(tr, r + ':' + runN);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => {
    if (!waitNext || !spoken) return;
    setWaitNext(false); setR((x) => x + 1); setOkR(false); setFound(false); setFix(null); setOrder(shuffled(3));
  }, [waitNext, spoken]); // eslint-disable-line react-hooks/exhaustive-deps
  const pr = () => { if (!perR.current[r]) perR.current[r] = { lineMisses: 0, fixMisses: 0 }; return perR.current[r]; };
  const hints = [TR.hint1, TR.hint2, found ? c.hint3 : c.hint3Line];
  const say = (m, pose) => { setMsg(m ? zwN(m, lineMiss.current + fixMiss.current) : null); sayNow(m, pose); };
  const tapLine = (i) => {
    if (!canTap || solved || okR || waitNext) return;
    if (i === R.at) {
      if (found) return;
      if (lad.lv >= 3) litUsed.current = true; // строка была подсвечена третьей ступенью
      sfx('pop', true); setFound(true); setOrder(shuffled(R.fixes.length)); setMsg(null);
      return;
    }
    lineMiss.current += 1; pr().lineMisses += 1; shake(setBad, i); sfx('soft', true);
    const nk = R.notes[i] || 'wrong';
    say(TR[nk] || c[nk], 'think');
    if (lineMiss.current >= 2) lad.bump();
  };
  const pickFix = (j) => {
    if (!canTap || solved || okR || !found) return;
    const f = R.fixes[j];
    setFix(j); setRunN((x) => x + 1);
    if (f[0] === 'ok') {
      if (lad.lv >= 3) litUsed.current = true; // исправление было подсвечено третьей ступенью
      sfx('ok', true); setOkR(true); setMsg(null); pr();
      if (r === last) {
        put({ done: true });
        log({ screenId: 's8', type: 'fix-function', correct: !litUsed.current, firstTry: lineMiss.current + fixMiss.current === 0, attempts: S8_RD.length + lineMiss.current + fixMiss.current, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3, helped: hm.current > 0, litUsed: litUsed.current, lineMisses: lineMiss.current, fixMisses: fixMiss.current, rounds: perR.current.map((x) => x || { lineMisses: 0, fixMisses: 0 }) });
        sayNow(joinL(joinL(praiseAt(c.right, r), TR.why), c.ok), 'cheer');
        return;
      }
      sayNow(joinL(praiseAt(c.right, r), TR.why), 'smile');
      tm.current = setTimeout(() => setWaitNext(true), reduceMotion() ? 300 : 1800);
      return;
    }
    fixMiss.current += 1; pr().fixMisses += 1; sfx('soft', true);
    setFound(false);
    say(TR.fixNo[f[0]], 'think');
    lad.bump();
  };
  const lines = fnLines(code, A, pick, (i) => ({
    cls: (i === R.at && found && !okR ? ' is-hl j6-picked' : '') + (okR && i === R.at ? ' is-found' : '') + (bad === i ? ' is-bad' : '') + (lad.lv >= 3 && !found && !okR && i === R.at ? ' is-hl' : ''),
    onTap: canTap && !solved && !okR ? () => tapLine(i) : null, disabled: !canTap
  }));
  const ask = found && !okR ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || hintAt(lad.lv, hints))} err={!!msg} />
        <div className="kz-scene j1-scene j1-pair j7-fix">
          <div className="kz-col">
            <span className="j1-dots">{S8_RD.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {found && !okR ? (
              <div className="j6-fixes" translate="no">
                {order.map((j) => (
                  <button key={r + ':' + j} type="button" data-v={'f' + R.fixes[j][0]} disabled={!canTap} onClick={() => pickFix(j)}
                    className={'j5-lineb kz-a-drop' + (lad.lv >= 3 && R.fixes[j][0] === 'ok' ? ' is-led' : '')}><code>{jsParts(R.fixes[j][1])}</code></button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="kz-col"><J7Side A={A} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S9 · TRANSFER «Своя функция»: событие, имя, вызовы; чек-лист «готово»; без образца до третьей ступени ────
const S9_EV = [['ev1a', 'ev1b'], ['ev2a', 'ev2b'], ['ev3a', 'ev3b']];
const s9Code = (name, call, ev, l) => fnOf(name, S9_EV[ev], l).concat([call]);
const s9Name = (x) => JS_Q(x).trim().replace(/^function\s+/, '').replace(/\s*\{\s*$/, '').replace(/\(\s*\)?\s*$/, '').trim();
// Причина (порядок решения 06, п. 3) и флаги чек-листа. m: null — готово (ошибки нет и calls >= 2).
function s9Check(n1, v2, ev, l) {
  const M = C.s9.msgs;
  if (!n1) return { m: M.empty1 };
  if (!v2) return { m: M.empty2 };
  if (hasCyr(n1) || hasCyr(v2)) return { m: jssCm('s9').cyr };
  const nameOk = J7_NAME_RE.test(n1) && !J7_RESERVED[n1];
  if (!nameOk) return { m: M.badName, flags: { name: false } };
  if (/\bfunction\b/.test(v2)) return { m: M.decl, flags: { name: true } };
  const code = s9Code(n1, v2, ev, l);
  const tr = jsTrace(code);
  const e = errOf(tr);
  const calls = (tr.steps || []).filter((s) => s.call === n1 && s.depth === 1).length;
  const flags = { name: true, calls: calls >= 2, noErr: !e };
  const bare = bareIn(v2, n1);
  const R0 = { code, tr, flags, calls };
  if (isSyn(e) && /\)\s*[A-Za-z_$][\w$]*\s*\(/.test(v2)) return Object.assign(R0, { m: M.sep });
  if (isSyn(e)) return Object.assign(R0, { m: M.syntax });
  if (isRef(e)) return Object.assign(R0, { m: M.name });
  if (e) return Object.assign(R0, { m: M.syntax });
  if (bare && calls >= 1) return Object.assign(R0, { m: C.cm.halfParens, flags: Object.assign({}, flags, { calls: false }) });
  if (bare) return Object.assign(R0, { m: M.noParens });
  if (calls >= 2) return Object.assign(R0, { m: null });
  if (/console\s*\.\s*log/.test(v2)) return Object.assign(R0, { m: M.log });
  if (!calls) return Object.assign(R0, { m: M.none });
  return Object.assign(R0, { m: M.once });
}
function S9({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j7Prog') : null;
  const ty1 = useTagTyping({ max: 24 });
  const ty2 = useTagTyping({ max: 60 });
  const [act, setAct] = useState(1);
  const [ev, setEv] = useState(pr0 ? pr0.ev : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const [shown, setShown] = useState(pr0 ? s9Code(pr0.name, pr0.call, pr0.ev, lang) : null);
  const [tr, setTr] = useState(pr0 ? jsTrace(s9Code(pr0.name, pr0.call, pr0.ev, lang)) : null);
  const [runN, setRunN] = useState(0);
  const [flags, setFlags] = useState(solved ? { name: true, calls: true, noErr: true } : null);
  const A = useTraceAnim(tr, runN);
  const okText = (n) => (n > 5 ? c.okMany : (c.okN[n - 2] || fillL(c.ok, { n: n })));
  const [okNow, setOkNow] = useState(pr0 ? okText(pr0.calls) : c.ok);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? okNow : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const pickEv = (i) => { if (ok || !canTap) return; sfx('tap', true); setEv(i); setShown(null); setTr(null); T.setMsg(null); setFlags(null); };
  const run = () => {
    if (!canTap || ok) return;
    const n1 = s9Name(ty1.val);
    const v2 = JS_Q(ty2.val).trim();
    if (n1 !== ty1.val && n1) ty1.setVal(n1);
    const res = s9Check(n1, v2, ev, lang);
    setFlags(res.flags || null);
    if (res.code) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    if (res.m) { missN(T, res.m, sayNow); return; }
    const t = okText(res.calls);
    setOkNow(t);
    T.hit(); sfx('win', true); setOk(true);
    store.set('j7Prog', { name: n1, ev: ev, calls: res.calls, call: v2 });
    put({ done: true });
    log(T.logRec('s9', 'own-function', Object.assign({ name: n1, ev: ev, calls: res.calls }, helpOf(hm))));
    sayNow(t, 'cheer');
  };
  const tpl = ['function ¤() {'].concat(S9_EV[ev].map((k) => logL(k, lang)), ['}', '¤']);
  const code = shown || tpl;
  const tyOf = (j) => (j === 1 ? ty1 : ty2);
  const gapF = (j) => (
    <span key={'g' + j} className={'kz-gap c1-slot j1-wide' + ((j === 1 ? led1 : led2) ? ' kz-gap-led' : '')}>
      <InlineInput value={tyOf(j).val} onChange={(x) => { tyOf(j).setVal(x); T.setMsg(null); }} inputRef={tyOf(j).inputRef} onEnter={run}
        placeholder={j === 1 ? c.ph1 : c.ph2} label={j === 1 ? c.ph1 : c.ph2} max={j === 1 ? 24 : 60} onFocus={() => setAct(j)} />
    </span>
  );
  const all = fnLines(code, tr ? A : null, pick).map((x, i) => {
    if (ok) return x;
    if (i === 0) return gapLine('l0', 'function ¤() {', gapF(1), { cls: 'is-hl j1-line' + execCls(tr ? A : null, 1) });
    if (i === 4) return gapLine('l4', '¤', gapF(2), { cls: 'is-hl j1-line' + execCls(tr ? A : null, 5) });
    return x;
  });
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? okNow : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <div className="kz-scene j1-scene j1-pair j7-own">
          <div className="kz-col">
            <div className="j7-evs" translate="no">
              {S9_EV.map((e, i) => (
                <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickEv(i)} className={'j7-ev' + (ev === i ? ' is-on' : '')}>{pick(OUT[e[0]])}</button>
              ))}
            </div>
            <Checklist items={c.checklist} keys={['name', 'calls', 'noErr']} flags={ok ? { all: true } : flags} />
            <KzCode key={'ev' + ev} lines={all} cls="kz-code-sm j1-js j1-num" />
            {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example)} /> : null}
          </div>
          <div className="kz-col"><J7Side A={tr ? A : null} mem={[]} /></div>
        </div>
        {!ok ? <KeyRow keys={['(', ')', ';']} ty={tyOf(act)} canTap={canTap} onCheck={run} ready={!!ty1.val.trim() && ty2.val.trim().length >= 3} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E1 · ACHIEVEMENT: программа ученика из S9 по шагам (метка «N marta», коробка «ƒ»), плашки, следующий урок ──
const E1_ROLES = { function: '#7C3AED', call: '#FA4F28', again: '#0FA38E', parens: '#B45309' };
function j7Prog(store, lang) {
  const pr = store.get('j7Prog');
  if (!pr) return fnOf('chest', S9_EV[0], lang).concat(['chest();', 'chest();']);
  const calls = /^[^"'`]*$/.test(pr.call) ? pr.call.split(';').map((x) => x.trim()).filter(Boolean).map((x) => x + ';') : [pr.call];
  return fnOf(pr.name, S9_EV[pr.ev] || S9_EV[0], lang).concat(calls);
}
function E1({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e1;
  const store = useStore();
  const prog = j7Prog(store, lang);
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === c.say.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  const tr = useMemo(() => jsTrace(prog), [prog.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useTraceAnim(tr);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' ? ' is-on' : '')}><KzCode lines={fnLines(prog, A, pick)} cls="kz-code-sm j1-js j1-num" /></div>
            <J7Side A={A} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E1_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'call') ? ' is-on' : '')} style={{ '--jc': E1_ROLES[k] }}>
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

// =============================================================================
// РЕЕСТР
// =============================================================================
const SCREENS = jssScreens([
  { id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: ({ p }) => <FnShow p={p} id="s2" d={S2_D} /> },
  { id: 's3', code: 'LEVEL-1', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: ({ p }) => <FnShow p={p} id="s4" d={S4_D} /> },
  { id: 's5', code: 'PREDICT', Comp: S5 },
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's8', code: 'CHECK', Comp: S8 },
  { id: 's9', code: 'TRANSFER', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
const lessonArtifact = (store) => { const pr = store.get('j7Prog'); return pr ? { type: 'js-function', code: j7Prog(store, 'uz').join('\n') } : null; };
