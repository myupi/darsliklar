// =============================================================================
// ДАННЫЕ И ЭКРАНЫ УРОКА 16 «Массивы и индексы» (решение docs/resheniya-js/urok-16/01 → 02 → 03).
// Движок — tools/jsengine (массив ячейками с индексами, читаемая ячейка `reads` и ячейка-призрак за краем, подпись типа
// JE_UI.arrType). Основа экранов — Уроки 14–15 (j8.data.jsx, j8b.data.jsx): показ фазами, раунды «впиши», Predict с
// мини-консолями и близнецами, FixLine, своё задание с чек-листом. Своё: подсветка индекса в строке и ячейки в «Памяти»
// (j9-rd), числа над элементами на третьей ступени S3 (j9-eln), сборка массива по кусочкам (S6). Тексты — C, OUT, UI в j9.src.jsx.
// =============================================================================
Object.assign(JE_UI, { arrType: UI.arrType });

// ── Общее ──────────────────────────────────────────────────────────────────────
const cLog = (expr) => 'console.log(' + expr + ');';
const O = (k, l) => jssOutL(k, l);
const errOf = (tr) => jsErr(tr.items);
const isRef = (e) => !!e && /ReferenceError/.test(e.text);
const isSyn = (e) => !!e && /SyntaxError/.test(e.text);
const refName = (e) => { const m = e && /ReferenceError: ([\w$]+) is not defined/.exec(e.text); return m ? m[1] : null; };
const reEsc = (x) => x.replace(/[$]/g, '\\$');
const stripSemi = (x) => JS_Q(x).trim().replace(/;\s*$/, '').trim();
// Прогон кода с заменённой строкой: код, трасса, ошибка, строки консоли.
function runLn(code, idx, line) {
  const cd = code.slice();
  if (idx != null) cd[idx] = line;
  const tr = jsTrace(cd);
  return { code: cd, tr, e: errOf(tr), logs: jsLogs(tr.items) };
}
// «Память» после первых строк кода (без запуска всей программы).
const memAfter = (code) => { const t = jsTrace(code); const s = t.steps || []; return s.length ? s[s.length - 1].mem || [] : []; };
// Массив коробки name в «Памяти» после запуска (последний шаг, где он есть) — или null.
function arrOfRun(tr, name) {
  const st = (tr && tr.steps) || [];
  for (let j = st.length - 1; j >= 0; j -= 1) {
    const b = (st[j].mem || []).find((x) => x.name === name && !x.fr && Array.isArray(x.val));
    if (b) return b.val;
  }
  return null;
}
const shV = (x) => (x === undefined ? 'undefined' : String(x));
const things = (l, keys) => keys.map((k) => O(k, l));
const arrLit = (l, keys) => '[' + keys.map((k) => '"' + O(k, l) + '"').join(', ') + ']';
const INV = ['sword', 'shield', 'potion', 'key'];
const invLet = (l, name) => 'let ' + (name || 'inv') + ' = ' + arrLit(l, INV) + ';';

// ── Индекс, который читает строка: подсветка числа в коде и ячейки в «Памяти» ──────────────────────────────────────
const J9_IDX = /(^|[^\w$.])([A-Za-z_$][\w$]*)\[\s*(-?\d+(?:\.\d+)?)\s*\]/g;
function readsAt(code, tr, k) {
  const st = tr && tr.steps && tr.steps[k - 1];
  if (!st) return [];
  const text = String(code[st.line - 1] || '');
  const out = [];
  const re = new RegExp(J9_IDX.source, 'g');
  let m;
  while ((m = re.exec(text))) {
    const b = (st.mem || []).find((x) => x.name === m[2] && !x.fr && Array.isArray(x.val));
    if (b) out.push({ name: m[2], i: Number(m[3]) });
  }
  return out;
}
const frag = (k, x) => <React.Fragment key={k}>{x}</React.Fragment>;
// Строка кода: число в квадратных скобках горит (j9-rd) — как ячейка в «Памяти».
function rdParts(text) {
  const re = new RegExp(J9_IDX.source, 'g');
  const out = [];
  let pos = 0, m, n = 0;
  while ((m = re.exec(text))) {
    const br = m.index + m[1].length + m[2].length;
    const a = text.indexOf(m[3], br);
    out.push(frag('r' + n, jsParts(text.slice(pos, a))));
    out.push(<span key={'n' + n} className="j9-rd">{m[3]}</span>);
    pos = a + m[3].length; n += 1;
  }
  if (!n) return jsParts(text);
  out.push(frag('rt', jsParts(text.slice(pos))));
  return out;
}
const splitTop = (s) => {
  const out = []; let cur = '', q = '';
  for (let i = 0; i < s.length; i += 1) {
    const ch = s[i];
    if (q) { cur += ch; if (ch === q) q = ''; continue; }
    if (ch === '"' || ch === "'" || ch === '`') { q = ch; cur += ch; continue; }
    if (ch === ',') { out.push(cur); cur = ''; continue; }
    cur += ch;
  }
  out.push(cur);
  return out;
};
// Третья ступень S3: над каждым элементом литерала — его номер; номер, который читает код, горит.
function elemParts(text, hi) {
  const m = /^(.*?=\s*\[)(.*)(\];?)$/.exec(text.trim());
  if (!m) return jsParts(text.trim());
  const items = splitTop(m[2]);
  const out = [frag('h', jsParts(m[1]))];
  items.forEach((it, i) => {
    out.push(<span key={'e' + i} className="j9-el"><i className={'j9-eln' + (i === hi ? ' is-rd' : '')} aria-hidden="true">{i}</i>{jsParts(it.trim())}</span>);
    if (i < items.length - 1) { out.push(frag('c' + i, jsParts(','))); out.push(' '); }
  });
  out.push(frag('t', jsParts(m[3])));
  return out;
}
// Строки кода с ходом выполнения; extra(i) → { cls, parts, onTap, disabled }.
function fnLines(code, A, pick, extra) {
  return code.map((t, i) => {
    const n = i + 1;
    const ex = extra ? extra(i) : {};
    const o = Object.assign({}, ex, { cls: (A ? execCls(A, n) : '') + (ex.cls || '') });
    delete o.parts;
    const tt = String(t).trim();
    const parts = ex.parts || (A && A.cur === n && A.k ? rdParts(tt) : jsParts(tt));
    return codeLine('l' + i, parts, Object.assign({ d: indOf(t), cls: 'j1-line' }, o));
  });
}
// «Hisob»: расчёт текущего шага или ближайшего раньше с действием.
const Hisob = ({ code, tr, A }) => { const s = A && A.k && tr && !A.errLine ? lastCalc(code, tr, A.k) : []; return s.length ? <JsCalc steps={s} cls="j9-calc" noTruthy /> : null; };
// Правая колонка: «Память» (читаемая ячейка горит, индекс за краем — ячейка-призрак) и консоль. mem — запасная «Память»,
// если ход выполнения пуст (ошибка разбора: ни одна строка не выполнилась, но массив ученик должен видеть).
function J9Side({ A, mem, items, code, tr }) {
  const reads = A && code && tr && A.k ? readsAt(code, tr, A.k) : null;
  const m = A && A.mem && A.mem.length ? A.mem : (mem || []);
  return (
    <div className="j2-side">
      <JsMem mem={m} reads={reads} />
      <div className="j1-concard"><JsConsole items={A ? A.shown : items || []} empty={UI.conEmpty} /></div>
    </div>
  );
}
function useRun(tr, key) { return useTraceAnim(tr, key); }
// Журнал: высшая ступень помощи за весь экран; selfSolved — третьей ступени не было, helped — была любая.
function useHelpMax(lad) {
  const m = useRef(0);
  if (lad.lv > m.current) m.current = lad.lv;
  return m;
}
const helpOf = (m, third) => ({ selfSolved: !third && m.current < 3, helped: !!third || m.current > 0 });
// У каждого промаха свой невидимый хвост — панель ошибки открывается и на той же причине; в голос хвост не уходит.
const zwN = (m, n) => { if (!m || typeof m !== 'object') return m; const o = {}; for (const k in m) o[k] = m[k] + '​'.repeat(n); return o; };
const missN = (T, m, sayNow) => { T.miss(m, sayNow); T.setMsg(zwN(m, T.st.current.misses)); };
// Строка мини-консоли: 'redErr' — красная ошибка, функция (l) → текст, строка — как есть.
const mcl = (x, l) => (x === 'redErr' ? O('redErr', l) : typeof x === 'function' ? x(l) : x);
const IT = (k) => (l) => O(k, l);

// ── S1 · HOOK «Коробок без счёта»: запуск, четыре коробки; под реплику печатается пятая; загадка ─────────────────────
const S1_CODE = (l, five) => INV.map((k, i) => 'let item' + (i + 1) + ' = "' + O(k, l) + '";').concat(five ? ['let item5 = "' + O('map', l) + '";'] : [], [cLog('item1')]);
function S1({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const base = S1_CODE(lang, false);
  const five = S1_CODE(lang, true);
  const [tr, setTr] = useState(solved ? jsTrace(five) : null);
  const [runN, setRunN] = useState(0);
  const [phase, setPhase] = useState(solved ? 3 : 0); // 0 — до запуска, 1 — запуск, 2 — печать item5, 3 — пять коробок
  const [typed, setTyped] = useState(null);
  const A = useTraceAnim(tr, runN);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.riddle : c.say, pose: solved ? 'curious' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 30 : ms)); };
  const run = () => {
    if (!canTap || tr) return;
    const t = jsTrace(base);
    sfx('pop', true); setTr(t); setRunN((x) => x + 1); setPhase(1);
    later(() => {
      sayNow(c.two, 'wonder');
      later(() => {
        setPhase(2);
        const line = 'let item5 = "' + O('map', lang) + '";';
        for (let i = 1; i <= line.length; i += 1) later(() => setTyped(line.slice(0, i)), 60 * i);
        later(() => {
          setTyped(null); setPhase(3); setTr(jsTrace(five)); setRunN((x) => x + 1); sfx('pop', true);
          put({ done: true });
          log({ screenId: 's1', type: 'hook', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0, selfSolved: true, helped: false });
          say(c.riddle, 'curious');
        }, 60 * line.length + 500);
      }, 900);
    }, (t.n + 1) * 560 + 200);
  };
  const done = solved || phase >= 3;
  let lines;
  if (phase === 2) {
    lines = fnLines(base.slice(0, 4), null, pick);
    lines.push(codeLine('typed', jsParts(typed || '').concat([<span key="car" className="j2-caret" aria-hidden="true" />]), { d: 0, cls: 'is-hl j1-line j7-typing' }));
    lines.push(codeLine('l9', jsParts(base[4]), { d: 0, cls: 'j1-line' }));
  } else {
    const code = phase >= 3 ? five : base;
    lines = fnLines(code, tr ? A : null, pick, (i) => ({ cls: phase >= 3 && i === 4 ? ' is-new j7-newl' : '' }));
  }
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.askDone : c.ask} />
        <div className="kz-scene j1-scene j1-pair j9 j9m j9-s1">
          <div className="kz-col">
            <KzCode lines={lines} cls="kz-code-sm j1-js j1-num" />
          </div>
          <div className="kz-col"><J9Side A={tr ? A : null} mem={[]} code={phase >= 3 ? five : base} tr={tr} /></div>
        </div>
        {!tr ? <RunBar onRun={run} ready={canTap} canTap={canTap} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S2, S5 · SHOW: показ фазами (код, остановки, реплики steps), читаемая ячейка и «Hisob» ─────────────────────────
function ArrShow({ p, id, d }) {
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
        steps.push({ act: () => { sfx('pop', true); setK(ss); } });
        steps.push({ wait: 900 * ms });
      }
      from = Math.max(from, stop + 1);
      steps.push({ say: [{ text: c.steps[si], pose: (pl.poses && pl.poses[j]) || 'point' }] });
      si += 1;
    });
    for (let s = from; s <= n; s += 1) { const ss = s; steps.push({ act: () => setK(ss) }); steps.push({ wait: 800 * ms }); }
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
  const newSet = Array.isArray(newAt) ? newAt : newAt != null ? [newAt] : [];
  const lines = fnLines(code, k === 0 ? null : A, pick, (i) => ({ cls: (k === 0 ? ' j2-dim' : '') + (newSet.indexOf(i) >= 0 ? ' is-new j7-newl' : '') }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene j1-scene j1-pair j9 j9m j9-show">
          <div className="kz-col">
            {phases.length > 1 ? <span className="j5-runs">{phases.map((x, i) => <i key={i} className={i < ph ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(UI.runN)} {i + 1}</i>)}</span> : null}
            <KzCode key={ph} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {k ? <Hisob code={code} tr={trs[ph]} A={A} /> : null}
          </div>
          <div className="kz-col"><J9Side A={k === 0 ? null : A} mem={[]} code={code} tr={trs[ph]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}
const S2_D = { phases: [
  { code: byLang((l) => [invLet(l), cLog('inv')]), stops: [1, 2], poses: ['explain', 'point'] },
  { code: byLang((l) => [invLet(l), cLog('inv[2]')]), stops: [2, 2], newAt: 1, poses: ['point', 'smile'] }
] };
const S5_D = { phases: [
  { code: byLang((l) => [invLet(l), 'if (inv[3] === "' + O('key', l) + '") {', logL('door', l), '}', cLog('"' + O('road', l) + '"')]), stops: [2, 4], poses: ['wonder', 'smile'] },
  { code: byLang((l) => [invLet(l), 'if (inv[4] === "' + O('key', l) + '") {', logL('door', l), '}', cLog('"' + O('road', l) + '"')]), stops: [2, 4], newAt: 1, poses: ['wonder', 'explain'] }
] };

// ── S3 · PREDICT «Что достанет индекс?»: варианты — мини-консоли; R1 — разгадка; близнецы; причины — по варианту ───
const GEMS = ['ruby', 'emerald', 'diamond'];
const S3_ROUNDS = [
  { code: byLang((l) => [invLet(l), 'console.log(inv[1]);']), hi: 1, a: 1, keys: ['kodi', null, 'idx', 'err'],
    opts: [[IT('sword')], [IT('shield')], ['1'], ['redErr']],
    twin: { code: byLang((l) => ['let gems = ' + arrLit(l, GEMS) + ';', 'console.log(gems[1]);']), hi: 1, a: 3, opts: [[IT('ruby')], ['1'], ['redErr'], [IT('emerald')]] } },
  { code: byLang((l) => [invLet(l), 'console.log(inv[0]);']), hi: 0, a: 2, keys: ['zeroNone', 'err', null, 'plusOne'],
    opts: [['undefined'], ['redErr'], [IT('sword')], [IT('shield')]],
    twin: { code: byLang((l) => ['let gems = ' + arrLit(l, GEMS) + ';', 'console.log(gems[0]);']), hi: 0, a: 0, opts: [[IT('ruby')], ['undefined'], [IT('emerald')], ['redErr']] } },
  { code: byLang(() => ['let prizes = [50, 20, 100];', 'console.log(prizes[2]);']), hi: 2, a: 0, keys: [null, 'fromOne', 'idx', 'edge'],
    opts: [['100'], ['20'], ['2'], ['undefined']],
    twin: { code: byLang(() => ['let stars = [3, 7, 5];', 'console.log(stars[1]);']), hi: 1, a: 2, opts: [['3'], ['1'], ['7'], ['undefined']] } }
];
function S3({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => S3_ROUNDS.map((R, i) => Object.assign({}, R, { why: c.rounds[i].why, no: c.rounds[i].no, ri: i, twin: Object.assign({}, R.twin, { why: c.rounds[i].twin.why, ri: i }) })), []); // eslint-disable-line react-hooks/exhaustive-deps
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
  const hints = [c.hints[0], c.hints[1], c.hint3];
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
      log({ screenId: 's3', type: 'predict-index', correct: twinMiss.current === 0, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3, helped: hm.current > 0, rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: RS.filter((x, k) => !x.isTwin && !missR.current[k]).length, riddleAnswer: riddleA.current });
      sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
      return;
    }
    if (!ok && !R.isTwin) speech = joinL(speech, jssUi('twinNext'));
    sayNow(speech, ok ? 'smile' : 'think');
    setWaitNext(true);
  };
  const lit = ans == null && !solved && lad.lv >= 3;
  const lines = fnLines(code, ans != null ? A : null, pick, (i) => {
    if (!lit) return {};
    if (i === 0) return { parts: elemParts(code[0], R.hi), cls: ' j9-numline' };
    return { parts: rdParts(String(code[i]).trim()) };
  });
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <div className={'kz-scene j1-scene j1-pair j1-predict j7-pred j9 j9-pred' + (ans != null ? ' j9m' : '')}>
          <div className="kz-col">
            <Dots RS={RS} r={r} done={ans != null} />
            <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {ans != null && tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            <div className={'j1-opts j7-opts' + (ans != null ? ' is-answered' : '')} key={'o' + r}>
              {R.opts.map((o, i) => (
                <button key={i} type="button" data-v={'o' + i} disabled={!canTap || solved || ans != null || waitNext}
                  className={'j1-opt j7-opt kz-a-drop' + (ans != null && i === R.a ? ' is-ok' : '') + (bad === i || (ans === i && i !== R.a) ? ' is-bad' : '')} onClick={() => tap(i)} translate="no">
                  <span className="j7-mc">{o.map((x, j) => <span key={j} className={'j7-mcl' + (x === 'redErr' ? ' is-err' : '')}>{mcl(x, lang)}</span>)}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="kz-col"><J9Side A={ans != null ? A : null} mem={[]} code={code} tr={tr} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── Раунды «впиши» (S4): R1 — число внутри inv[¤], R2 — всё значение после let hand = ; причины — порядок решения 03 ──
const S4_R1 = (l) => [invLet(l), 'console.log(inv[¤]);'];
const S4_R2 = (l) => [invLet(l), 'let hand = ¤;', 'console.log("' + O('hand', l) + '" + hand);'];
const lettersIn = (v) => /[A-Za-zА-Яа-яЁё]/.test(v);
// Буквы внутри квадратных скобок: inv[qalqon], inv["qalqon"]
const lettersInBr = (v) => /\[[^\]]*[A-Za-zА-Яа-яЁё]/.test(v);
function s4r1(v, l) {
  const R = C.s4.rounds[0].msgs;
  if (!v) return { m: R.empty };
  if (hasCyr(v)) return { m: jssCm('s4').cyr };
  if (/inv/i.test(v)) return { m: R.whole };
  const code = S4_R1(l).map((x) => x.replace('¤', v));
  if (lettersIn(v)) return { m: R.byName, code };
  const tr = jsTrace(code);
  const e = errOf(tr);
  const logs = jsLogs(tr.items);
  if (isSyn(e)) return { m: R.syntax, code };
  if (!e && logs.length === 1 && logs[0] === O('key', l)) return { m: null, code };
  if (!e && logs.length === 1 && logs[0] === 'undefined') return { m: R.edge, code };
  return { m: R.other, code };
}
function s4r2(v, l) {
  const R = C.s4.rounds[1].msgs;
  if (!v) return { m: R.empty };
  if (hasCyr(v)) return { m: jssCm('s4').cyr };
  if (/\blet\b/.test(v)) return { m: R.whole2 };
  if (/console/.test(v)) return { m: R.log };
  if (/^["'`]/.test(v)) return { m: R.literal };
  const code = S4_R2(l).map((x) => x.replace('¤', v));
  if (/inv\.\d/i.test(v)) return { m: R.dotIdx, code };
  if (/inv\(/i.test(v)) return { m: R.roundBr, code };
  if (/\[/.test(v) && !/\]/.test(v)) return { m: R.noClose, code };
  if (lettersInBr(v)) return { m: R.byName, code };
  if (!/inv/i.test(v)) return { m: R.noInv, code };
  const tr = jsTrace(code);
  const e = errOf(tr);
  const logs = jsLogs(tr.items);
  const H = O('hand', l);
  if (isRef(e)) return { m: R.name, code };
  if (isSyn(e)) return { m: R.syntax2, code };
  if (!e && logs.length === 1 && logs[0] === H + O('shield', l)) return { m: null, code };
  if (!e && logs.length === 1 && logs[0] === H + things(l, INV).join(',')) return { m: R.wholeArr, code };
  if (!e && logs.length === 1 && logs[0] === H + O('potion', l)) return { m: R.fromOne, code };
  if (!e && logs.length === 1 && logs[0] === H + 'undefined') return { m: R.edge2, code };
  return { m: R.other2, code };
}
const S4_CFG = { type: 'get-element', keys: ['[', ']', '"'], rounds: [
  { base: S4_R1, at: 1, ready: 1, check: s4r1, done: (l) => ({ code: S4_R1(l).map((x) => x.replace('¤', '3')) }) },
  { base: S4_R2, at: 1, ready: 4, wide: true, check: s4r2, done: (l) => ({ code: S4_R2(l).map((x) => x.replace('¤', 'inv[1]')) }) }
] };
function GapRounds({ p, id, cfg }) {
  const pick = usePick();
  const lang = useLang();
  const c = C[id];
  const log = useLog();
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const last = cfg.rounds.length - 1;
  const [r, setR] = useState(solved ? last : 0);
  const [okR, setOkR] = useState(solved);
  const ty = useTagTyping({ max: 60 });
  const TR = c.rounds[r];
  const CR = cfg.rounds[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const dn = solved ? cfg.rounds[last].done(lang) : null;
  const [shown, setShown] = useState(dn ? dn.code : null);
  const [tr, setTr] = useState(dn ? jsTrace(dn.code) : null);
  const [runN, setRunN] = useState(0);
  const A = useRun(tr, runN);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0 });
  const third = useRef(false);
  const [waitNext, setWaitNext] = useState(false);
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
      setR(1); setOkR(false); setShown(null); setTr(null); ty.setVal(''); T.setMsg(null); T.lad.clear();
      rs.current = { tries: 0, misses: 0 };
      sayNow(c.rounds[1].say, 'explain');
    }, reduceMotion() ? 100 : 700);
  }, [waitNext, spoken, A && A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = () => {
    if (!canTap || okR || waitNext) return;
    const v = stripSemi(ty.val);
    rs.current.tries += 1;
    const res = CR.check(v, lang);
    if (res.code) { setShown(res.code); setTr(jsTrace(res.code)); setRunN((x) => x + 1); }
    if (res.m) { rs.current.misses += 1; missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: rs.current.misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3, helped: T.lad.lv > 0 };
    if (r < last) { sfx('ok', true); sayNow(TR.right, 'smile'); setWaitNext(true); return; }
    sfx('win', true); put({ done: true });
    log(T.logRec(id, cfg.type, Object.assign({ correct: true, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current }, helpOf(hm, third.current))));
    sayNow(c.ok, 'cheer');
  };
  const base = CR.base(lang);
  const code = shown || base;
  const all = fnLines(code, tr ? A : null, pick, undefined).map((x, i) => (
    i === CR.at && !okR ? gapLine('l' + i, base[CR.at], gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 60, led, !!CR.wide), { cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) }) : x));
  const memRun = tr ? memAfter(base.slice(0, 1)) : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <div className="kz-scene j1-scene j1-pair j7-gap j9 j9m j9-s4">
          <div className="kz-col">
            <span className="j1-dots">{cfg.rounds.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            <div className="j5-rule">{pick(TR.goal)}</div>
            <KzCode key={r} lines={all} cls="kz-code-sm j1-js j1-num" />
            {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
          </div>
          <div className="kz-col"><J9Side A={tr ? A : null} mem={memRun} code={code} tr={tr} /></div>
        </div>
        {!okR ? <KeyRow keys={cfg.keys} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= CR.ready} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}
const S4 = ({ p }) => <GapRounds p={p} id="s4" cfg={S4_CFG} />;

// ── S6 · LEVEL-2 «Сундук, который откроется»: массив по кусочкам в одной строке; лишние кусочки; причины по месту ─────
const S6_TOK = [
  { id: 'lb', t: () => '[' }, { id: 'rb', t: () => ']' }, { id: 'c1', t: () => ',' }, { id: 'c2', t: () => ',' },
  { id: 'a', t: (l) => '"' + O('apple', l) + '"' }, { id: 'k', t: (l) => '"' + O('key', l) + '"' }, { id: 'x', t: (l) => '"' + O('map', l) + '"' },
  { id: 'rd', t: () => '(' }, { id: 'cu', t: () => '{' }, { id: 'kw', t: (l) => O('key', l) }, { id: 'sm', t: () => ';' }
];
const S6_N = 7;
const S6_EXP = ['lb', 'item', 'comma', 'key', 'comma', 'item', 'rb'];
const s6Fits = (k0, id) => {
  const e = S6_EXP[k0];
  if (e === 'lb') return id === 'lb';
  if (e === 'rb') return id === 'rb';
  if (e === 'comma') return id === 'c1' || id === 'c2';
  if (e === 'key') return id === 'k';
  return id === 'a' || id === 'x';
};
const S6_TAIL = (l) => ['if (chest[1] === "' + O('key', l) + '") {', '  ' + cLog('"' + O('chest', l) + '"'), '}'];
function s6Miss(k0, id) {
  const M = C.s6.msgs;
  if (id === 'kw') return M.noQuote;
  if (k0 === 0) return id === 'rd' ? M.round : id === 'cu' ? M.curly : M.p1;
  if (id === 'rd' || id === 'cu') return M.bracket;
  if (id === 'sm') return k0 === 6 ? M.close : (k0 === 2 || k0 === 4) ? M.semi : M.emptyItem;
  if (id === 'c1' || id === 'c2') return k0 === 6 ? M.close : M.emptyItem;
  if (id === 'rb') return M.early;
  // оставшиеся — вещи
  if (k0 === 2 || k0 === 4) return M.comma;
  if (k0 === 6) return M.close;
  return M.keyPlace;
}
function S6({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [placed, setPlaced] = useState(solved ? ['lb', 'a', 'c1', 'k', 'c2', 'x', 'rb'] : []);
  const k = placed.length;
  const [order] = useState(() => shuffled(S6_TOK.length));
  const [bad, setBad] = useState(null);
  const [ledK, setLedK] = useState(null);
  const [exK, setExK] = useState(null);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const posMiss = useRef([0, 0, 0, 0, 0, 0, 0]);
  const litUsed = useRef(false), third = useRef(false);
  const [fin, setFin] = useState(solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || fin, spoken);
  const tokText = (id) => S6_TOK.find((x) => x.id === id).t(lang);
  const joinTok = (ids) => ids.map((id, i) => tokText(id) + (id === 'c1' || id === 'c2' ? ' ' : '')).join('').trim();
  const fullCode = (ids) => ['let chest = ' + joinTok(ids) + ';'].concat(S6_TAIL(lang));
  const [tr, setTr] = useState(solved ? jsTrace(fullCode(placed)) : null);
  const [runN, setRunN] = useState(0);
  const A = useTraceAnim(tr, runN);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const tap = (id) => {
    if (!canTap || k >= S6_N) return;
    if (!s6Fits(k, id)) {
      const j = posMiss.current[k]; posMiss.current[k] = j + 1;
      shake(setBad, id);
      const m = j === 0 ? s6Miss(k, id) : j === 1 ? c.hints[1] : j === 2 ? c.hints[2] : c.hintLit;
      if (j === 2) { setExK(k); third.current = true; }
      if (j >= 3) { setLedK(k); third.current = true; }
      missN(T, m, sayNow); return;
    }
    if (ledK === k) litUsed.current = true;
    if (T.lad.lv >= 3) third.current = true;
    T.hit(); sfx('pop', true); setLedK(null); setExK(null); T.lad.clear();
    const np = placed.concat([id]);
    setPlaced(np);
    if (np.length === S6_N) {
      const t1 = jsTrace(fullCode(np));
      setTr(t1); setRunN((x) => x + 1);
      later(() => {
        put({ done: true });
        log(T.logRec('s6', 'build-array', Object.assign({ correct: !litUsed.current, depth: hm.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, order: np[1] }, helpOf(hm, third.current))));
        sfx('win', true); sayNow(c.ok, 'cheer'); setFin(true);
      }, (t1.n + 1) * 560 + 300);
    }
  };
  const tail = S6_TAIL(lang);
  let lines;
  if (k >= S6_N) {
    lines = fnLines(fullCode(placed), A, pick);
  } else {
    const head = 'let chest = ' + joinTok(placed) + (placed.length && placed[placed.length - 1] ? (/^c/.test(placed[placed.length - 1]) ? ' ' : '') : '');
    const parts = jsParts(head.trimEnd()).concat([placed.length ? ' ' : null, <span key="sl" className="j7-slot j9-tokslot is-now" aria-hidden="true" />, frag('sc', jsParts(';')[0])]);
    lines = [codeLine('l0', parts.filter((x) => x != null), { d: 0, cls: 'is-hl j1-line' })];
    tail.forEach((t, i) => lines.push(jsL('t' + i, indOf(t), t.trim(), { cls: ' j2-dim' })));
  }
  const showEx = k < S6_N && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const done = k >= S6_N;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-build j9 j9m j9-s6' + (done ? '' : ' is-part')}>
          <div className="kz-col">
            {!done ? <div className="j5-rule">{pick(c.goal)}</div> : null}
            <KzCode key={done ? 'full' : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {done && tr ? <Hisob code={fullCode(placed)} tr={tr} A={A} /> : null}
            {showEx ? <HelpCode code={pick(c.example)} /> : null}
            {!done ? (
              <div className="j7-cards" translate="no">
                {order.map((ix) => {
                  const tk = S6_TOK[ix];
                  const used = placed.indexOf(tk.id) >= 0;
                  const led = ledK === k && s6Fits(k, tk.id);
                  return (
                    <button key={tk.id} type="button" data-v={'c' + tk.id} disabled={!canTap || used} onClick={() => tap(tk.id)}
                      className={'j7-card' + (used ? ' is-used' : '') + (bad === tk.id ? ' is-bad' : '') + (led ? ' is-led' : '')}>
                      <code>{jsParts(tk.t(lang))}</code>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
          <div className="kz-col"><J9Side A={tr ? A : null} mem={[]} code={done ? fullCode(placed) : null} tr={tr} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S7 · CHECK «Почини инвентарь»: найти сломанную строку и выбрать исправление; три поломки разного вида ───────────
const S7_RD = [
  { code: (l) => ['¤', cLog('"' + O('bag', l) + '"'), cLog('inv[0]')], at: 0, bad: (l) => 'let inv = ["' + O('sword', l) + '" "' + O('shield', l) + '", "' + O('potion', l) + '"];',
    fixes: [['ok', (l) => 'let inv = ["' + O('sword', l) + '", "' + O('shield', l) + '", "' + O('potion', l) + '"];'],
      ['plus', (l) => 'let inv = ["' + O('sword', l) + '" + "' + O('shield', l) + '", "' + O('potion', l) + '"];'],
      ['semi', (l) => 'let inv = ["' + O('sword', l) + '"; "' + O('shield', l) + '", "' + O('potion', l) + '"];']], notes: { 1: 'below', 2: 'below' } },
  { code: (l) => ['let inv = ["' + O('sword', l) + '", "' + O('shield', l) + '", "' + O('potion', l) + '"];', '¤', cLog('"' + O('go', l) + '"')], at: 1, bad: (l) => cLog('"' + O('firstItem', l) + '" + inv[1]'), sayKey: 'r2say',
    fixes: [['ok', (l) => cLog('"' + O('firstItem', l) + '" + inv[0]')], ['byName', (l) => cLog('"' + O('firstItem', l) + '" + inv["' + O('sword', l) + '"]')], ['round', (l) => cLog('"' + O('firstItem', l) + '" + inv(0)')]],
    notes: { 0: 'arrOk', 2: 'wrong' } },
  { code: (l) => ['let inv = ["' + O('sword', l) + '", "' + O('shield', l) + '", "' + O('key', l) + '"];', '¤', '  ' + cLog('"' + O('door', l) + '"'), '}', cLog('"' + O('road', l) + '"')], at: 1, bad: (l) => 'if (inv[3] === "' + O('key', l) + '") {', sayKey: 'r3say',
    fixes: [['ok', (l) => 'if (inv[2] === "' + O('key', l) + '") {'], ['value', (l) => 'if (inv[3] === "' + O('shield', l) + '") {'], ['quote', (l) => 'if (inv[2] === ' + O('key', l) + ') {']],
    notes: { 0: 'arrOk', 2: 'doorOk', 3: 'wrong', 4: 'wrong' } }
];
function S7({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const last = S7_RD.length - 1;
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
  const [speaker, , spoken, sayNow] = useVoice(solved ? [{ text: c.ok, pose: 'smile' }] : [{ text: c.say, pose: 'wonder' }, { text: c.r1say, pose: 'point' }]);
  useEffect(() => { lad.clear(); setMsg(null); if (r > 0 && !solved && S7_RD[r].sayKey) sayNow(c[S7_RD[r].sayKey], 'explain'); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = S7_RD[r];
  const TR = c.rounds[r];
  const base = R.code(lang);
  const code = base.map((x) => (x === '¤' ? (fix != null ? R.fixes[fix][1](lang) : R.bad(lang)) : x));
  const tr = useMemo(() => jsTrace(code), [code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useRun(tr, r + ':' + runN);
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
    log({ screenId: 's7', type: 'fix-array', correct: !litUsed.current, firstTry: misses === 0, attempts: S7_RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3 && !litUsed.current, helped: hm.current > 0, litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: S7_RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
    sayNow(joinL(joinL(praiseAt(c.right, r), TR.why), c.ok), 'cheer');
  };
  const tapLine = (i) => {
    if (!canTap || solved || okR || waitNext) return;
    if (i === R.at) {
      if (found) return;
      if (lad.lv >= 3) litUsed.current = true;
      sfx('pop', true); setFound(true); setOrder(shuffled(3)); setMsg(null);
      return;
    }
    lineMiss.current += 1; pr().lineMisses += 1; shake(setBad, i); sfx('soft', true);
    const nk = R.notes[i];
    say(nk === 'below' ? c.below : (nk && TR[nk]) || TR.wrong, 'think');
    if (pr().lineMisses >= 2) lad.bump();
  };
  const pickFix = (j) => {
    if (!canTap || solved || okR || !found) return;
    const f = R.fixes[j];
    setFix(j); setRunN((x) => x + 1);
    if (f[0] === 'ok') {
      if (lad.lv >= 3) litUsed.current = true;
      sfx('ok', true); setOkR(true); setMsg(null); pr();
      if (r === last) { finish(); return; }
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
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <div className="kz-scene j1-scene j1-pair j7-fix j9 j9m j9-fix">
          <div className="kz-col">
            <span className="j1-dots">{S7_RD.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            {TR.goal ? <div className="j5-rule">{pick(TR.goal)}</div> : null}
            <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {found && !okR ? (
              <div className="j6-fixes" translate="no">
                {order.map((j) => {
                  const f = R.fixes[j];
                  return (
                    <button key={r + ':' + j} type="button" data-v={'f' + f[0]} disabled={!canTap} onClick={() => pickFix(j)}
                      className={'j5-lineb kz-a-drop' + (lad.lv >= 3 && f[0] === 'ok' ? ' is-led' : '')}>
                      <code>{jsParts(f[1](lang).trim())}</code>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
          <div className="kz-col"><J9Side A={A} mem={[]} code={code} tr={tr} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S8 · TRANSFER «Своя сумка»: три поля (массив, первая, третья вещь); чек-лист «готово»; скрытый прогон ───────────
const S8_NAMES = ['bag', 'pocket', 'shop'];
const s8Code = (name, v1, v2, v3, l) => ['let ' + name + ' = ' + v1 + ';', cLog('"' + O('first', l) + '" + ' + v2), cLog('"' + O('third', l) + '" + ' + v3)];
const unQ = (v) => v.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, '""');
function s8Check(name, v1, v2, v3, l) {
  const M = C.s8.msgs;
  if (!v1) return { m: M.empty1 };
  if (!v2) return { m: M.empty2 };
  if (!v3) return { m: M.empty3 };
  if (hasCyr(v1) || hasCyr(v2) || hasCyr(v3)) return { m: jssCm('s8').cyr };
  const flags = {};
  if (v1[0] === '(') return { m: M.round, flags };
  if (v1[0] === '{') return { m: M.curly, flags };
  if (v1[0] !== '[') return { m: M.noBracket, flags };
  if (v1[v1.length - 1] !== ']') return { m: M.noClose, flags };
  const code = s8Code(name, v1, v2, v3, l);
  const tr = jsTrace(code);
  const e = errOf(tr);
  const R0 = { code, tr, flags };
  const logs = jsLogs(tr.items);
  const arr = arrOfRun(jsTrace([code[0]]), name);
  const len = arr ? arr.length : 0;
  flags.a = len >= 3 && !(isSyn(e) && e.line === 1) && !(isRef(e) && e.line === 1);
  if (isSyn(e) && e.line === 1) {
    if (/\w'\w/.test(v1) && /(^|[\[,]\s*)'/.test(v1)) return Object.assign(R0, { m: M.apos });
    return Object.assign(R0, { m: /Unexpected (string|identifier)/.test(e.text) ? M.comma : M.syntax1 });
  }
  if (isRef(e) && e.line === 1) return Object.assign(R0, { m: M.noQuote });
  if (len < 3) return Object.assign(R0, { m: M.few });
  const re = new RegExp('(^|[^\\w$.])' + reEsc(name) + '\\s*\\(');
  if (re.test(unQ(v2)) || re.test(unQ(v3))) return Object.assign(R0, { m: M.roundBr });
  const idxLetters = (v) => /\[[^\]]*[^\]\s\d+\-*\/][^\]]*\]/.test(v) || /\[[^\]]*["'`]/.test(v);
  if (idxLetters(v2) || idxLetters(v3)) return Object.assign(R0, { m: M.idxWord });
  if (isRef(e) && (e.line === 2 || e.line === 3)) {
    const v = e.line === 2 ? v2 : v3;
    return Object.assign(R0, { m: v.indexOf('[') < 0 ? M.noIdx : M.arrName });
  }
  if (isSyn(e)) return Object.assign(R0, { m: M.syntax });
  if (/^["'`]/.test(v2) || /^["'`]/.test(v3)) return Object.assign(R0, { m: M.literal });
  if (v2 === name || v3 === name) return Object.assign(R0, { m: M.wholeArr });
  if (e) return Object.assign(R0, { m: M.other });
  const out1 = logs[0], out2 = logs[1];
  const E1v = O('first', l) + shV(arr[0]), E3v = O('third', l) + shV(arr[2]);
  if (v2.indexOf('[') < 0 || v3.indexOf('[') < 0) return Object.assign(R0, { m: M.noIdx });
  const lab1 = O('first', l), lab3 = O('third', l);
  const isEl = (out, lab) => typeof out === 'string' && out.indexOf(lab) === 0 && arr.some((x) => out === lab + shV(x));
  flags.clean = out1 !== lab1 + 'undefined' && out2 !== lab3 + 'undefined';
  if (!flags.clean) return Object.assign(R0, { m: M.edge });
  flags.b = out1 === E1v;
  flags.c = out2 === E3v;
  if (!flags.b) return Object.assign(R0, { m: isEl(out1, lab1) ? M.fromOne1 : M.other });
  if (!flags.c) return Object.assign(R0, { m: isEl(out2, lab3) ? M.fromOne3 : M.other });
  const h = runLn(code, 0, 'let ' + name + ' = ["P", "Q", "R", "S"];');
  const okH = !h.e && h.logs.length === 2 && h.logs[0] === O('first', l) + 'P' && h.logs[1] === O('third', l) + 'R';
  if (!okH) { flags.b = flags.b && h.logs[0] === O('first', l) + 'P'; flags.c = flags.c && h.logs[1] === O('third', l) + 'R'; return Object.assign(R0, { m: M.hidden }); }
  flags.ok = true;
  return Object.assign(R0, { m: null, count: len });
}
function S8({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s8;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j9Prog') : null;
  const ty1 = useTagTyping({ max: 80 });
  const ty2 = useTagTyping({ max: 40 });
  const ty3 = useTagTyping({ max: 40 });
  const tys = [null, ty1, ty2, ty3];
  const [act, setAct] = useState(1);
  const [kind, setKind] = useState(pr0 ? pr0.kind : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const prog0 = pr0 ? s8Code(S8_NAMES[pr0.kind], pr0.v1, pr0.v2, pr0.v3, lang) : null;
  const [shown, setShown] = useState(prog0);
  const [tr, setTr] = useState(prog0 ? jsTrace(prog0) : null);
  const [runN, setRunN] = useState(0);
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const third = useRef(false);
  const A = useRun(tr, runN);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const led3 = useIdleLed(canTap && !ok && !!ty1.val && !!ty2.val && !ty3.val, 0);
  const leds = [null, led1, led2, led3];
  const name = S8_NAMES[kind];
  const pickKind = (i) => {
    if (ok || !canTap || i === kind) return;
    sfx('tap', true);
    const was = new RegExp('(^|[^\\w$.])' + S8_NAMES[kind] + '(?![\\w$])', 'g');
    [ty2, ty3].forEach((t) => { if (t.val) t.setVal(t.val.replace(was, '$1' + S8_NAMES[i])); });
    setKind(i); setShown(null); setTr(null); T.setMsg(null); setFlags(null);
  };
  const run = () => {
    if (!canTap || ok) return;
    const v1 = stripSemi(ty1.val), v2 = stripSemi(ty2.val), v3 = stripSemi(ty3.val);
    const res = s8Check(name, v1, v2, v3, lang);
    setFlags(res.flags || null);
    if (res.code) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    if (res.m) { missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    T.hit(); sfx('win', true); setOk(true);
    store.set('j9Prog', { kind: kind, v1: v1, v2: v2, v3: v3, count: res.count });
    put({ done: true });
    log(T.logRec('s8', 'own-array', Object.assign({ kind: kind, count: res.count, code: s8Code(name, v1, v2, v3, lang).join('\n') }, helpOf(hm, third.current))));
    sayNow(c.ok, 'cheer');
  };
  const tpl = ['let ' + name + ' = ¤;', 'console.log("' + O('first', lang) + '" + ¤);', 'console.log("' + O('third', lang) + '" + ¤);'];
  const code = shown || tpl;
  const ph = [null, c.ph1, c.ph2, c.ph3];
  const gapF = (j) => (
    <span key={'g' + j} className={'kz-gap c1-slot j1-wide' + (leds[j] ? ' kz-gap-led' : '')}>
      <InlineInput value={tys[j].val} onChange={(x) => { tys[j].setVal(x); T.setMsg(null); }} inputRef={tys[j].inputRef} onEnter={run}
        placeholder={ph[j]} label={ph[j]} max={j === 1 ? 80 : 40} onFocus={() => setAct(j)} />
    </span>
  );
  const all = fnLines(code, tr ? A : null, pick).map((x, i) => (ok ? x : gapLine('l' + i, tpl[i], gapF(i + 1), { cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) })));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-own j9 j9m j9-own' + (tr ? '' : ' is-norun')}>
          <div className="kz-col">
            <div className="j7-evs" translate="no">
              {S8_NAMES.map((x, i) => (
                <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickKind(i)} className={'j7-ev' + (kind === i ? ' is-on' : '')}>{pick(UI.kinds[i])}</button>
              ))}
            </div>
            <Checklist items={c.checklist} keys={['a', 'b', 'c', 'clean']} flags={ok ? { all: true } : flags} />
            <KzCode key={'k' + kind} lines={all} cls="kz-code-sm j1-js j1-num" />
            {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example)} /> : null}
          </div>
          <div className="kz-col"><J9Side A={tr ? A : null} mem={[]} code={code} tr={tr} /></div>
        </div>
        {!ok ? <KeyRow keys={['[', ']', '"', ',']} ty={tys[act]} canTap={canTap} onCheck={run} ready={ty1.val.trim().length >= 3 && !!ty2.val.trim() && !!ty3.val.trim()} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E1 · ACHIEVEMENT: программа ученика из S8 по шагам, плашки, следующий урок ───────────────────────────────────────
const E1_ROLES = { arr: '#7C3AED', idx: '#FA4F28', val: '#0FA38E', edge: '#B45309' };
function j9Prog(store, lang) {
  const pr = store.get('j9Prog');
  const kind = pr ? pr.kind : 0;
  const nm = S8_NAMES[kind];
  if (pr) return s8Code(nm, pr.v1, pr.v2, pr.v3, lang);
  return s8Code(nm, '["' + O('apple', lang) + '", "' + O('key', lang) + '", "' + O('map', lang) + '"]', nm + '[0]', nm + '[2]', lang);
}
function E1({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e1;
  const store = useStore();
  const prog = j9Prog(store, lang);
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === c.say.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  const tr = useMemo(() => jsTrace(prog), [prog.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useRun(tr);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' ? ' is-on' : '')}><KzCode lines={fnLines(prog, A, pick)} cls="kz-code-sm j1-js j1-num" /></div>
            <J9Side A={A} mem={[]} code={prog} tr={tr} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E1_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'idx') ? ' is-on' : '')} style={{ '--jc': E1_ROLES[k] }}>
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
  { id: 's2', code: 'SHOW', Comp: ({ p }) => <ArrShow p={p} id="s2" d={S2_D} /> },
  { id: 's3', code: 'PREDICT', Comp: S3 },
  { id: 's4', code: 'LEVEL-1', Comp: S4 },
  { id: 's5', code: 'SHOW', Comp: ({ p }) => <ArrShow p={p} id="s5" d={S5_D} /> },
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'CHECK', Comp: S7 },
  { id: 's8', code: 'TRANSFER', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
const lessonArtifact = (store) => { const pr = store.get('j9Prog'); return pr ? { type: 'js-array', code: j9Prog(store, 'uz').join('\n') } : null; };
