// =============================================================================
// ДАННЫЕ И ЭКРАНЫ УРОКА 15 «return: функция отдаёт ответ» (решение docs/resheniya-js/urok-15/01 → 02 → 03).
// Движок — tools/jsengine (return: шаг { retVal, val } внутри функции и шаг возврата { ret, val } у строки вызова,
// calcAt: «price(3) → 150», «count * 50 → 3 * 50 → 150»). Основа экранов — Урок 14 (tools/js8/j8.data.jsx): HeadLab,
// fnLines, FnShow, раунды «впиши», Predict с мини-консолями, FixLine, своя функция с чек-листом. Своё: значок «↩ 150»
// у строки вызова (j8-retv), фишка «javob: 150» под «Памятью» (j8-chip), серые строки после выполненного return
// (j8-dead), «Hisob» шага возврата без ответа (bonus(30) → undefined). Тексты — C, OUT, UI в j8b.src.jsx.
// =============================================================================

// ── Общее ──────────────────────────────────────────────────────────────────────
const cLog = (expr) => '  console.log(' + expr + ');';
const O = (k, l) => jssOutL(k, l);
const coinOf = (l) => O('coin', l);
const PRICE = ['function price(count) {', '  return count * 50;', '}'];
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
const refName = (e) => { const m = e && /ReferenceError: ([\w$]+) is not defined/.exec(e.text); return m ? m[1] : null; };
const reEsc = (x) => x.replace(/[$]/g, '\\$');
const unQ = (v) => v.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, '""');
const bareIn = (v, fn) => new RegExp('(^|[^\\w$])' + reEsc(fn) + '(?![\\w$])(?!\\s*\\()').test(unQ(v));
const hasCall = (v) => /[A-Za-z_$][\w$]*\s*\(/.test(unQ(v));
const stripSemi = (x) => JS_Q(x).trim().replace(/;\s*$/, '').trim();
const kwLike = (v, w) => { const w0 = (/^[A-Za-z_$][\w$]*/.exec(v) || [''])[0]; return !!w0 && w0 !== w && (w0.toLowerCase() === w || j7Lev(w0.toLowerCase(), w) <= 2); };
// Прогон кода с заменённой строкой: код, трасса, ошибка, строки консоли.
function runLn(code, idx, line) {
  const cd = code.slice();
  if (idx != null) cd[idx] = line;
  const tr = jsTrace(cd);
  return { code: cd, tr, e: errOf(tr), logs: jsLogs(tr.items) };
}
// «Память» без запуска: что лежит в ней после строк функции.
const memAfter = (code) => { const t = jsTrace(code); const s = t.steps || []; return s.length ? s[s.length - 1].mem || [] : []; };

// Строки блока после выполненного return — серые и зачёркнутые: от строки return до конца тела, пока шаг показан.
function deadLinesOf(tr, k) {
  const dead = {};
  const st = (tr && tr.steps) || [];
  const fns = (tr && tr.fns) || [];
  for (let j = 0; j < Math.min(k, st.length); j += 1) {
    if (!st[j].retVal) continue;
    const fn = fns.find((f) => f.ln < st[j].line && st[j].line < f.to);
    if (fn) for (let x = st[j].line + 1; x < fn.to; x += 1) dead[x] = 1;
  }
  return dead;
}
const withDead = (tr, A) => (A && tr ? Object.assign({}, A, { dead: deadLinesOf(tr, A.k) }) : A);
function useRun(tr, key) { return withDead(tr, useTraceAnim(tr, key)); }

// Метка у заголовка функции: «chaqirilmadi» / «2 marta chaqirildi»; не помещается — короткая «2 marta».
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
// Строки кода с ходом выполнения: метка у заголовка, значок «↩ ответ» у строки вызова на шаге возврата, серые строки
// после return. extra(i) → { cls, parts, onTap, disabled }.
function fnLines(code, A, pick, extra) {
  return code.map((t, i) => {
    const n = i + 1;
    const ex = extra ? extra(i) : {};
    const o = Object.assign({}, ex, { cls: (A ? execCls(A, n) : '') + (ex.cls || '') });
    delete o.parts;
    let parts = ex.parts || jsParts(String(t).trim());
    const h = A && A.heads && A.heads[n];
    const inBlock = h && !h.n && A.k && !(A.wait && A.wait[n + 1]) && (A.callAt || A.errLine);
    if (A && A.dead && A.dead[n]) {
      o.cls += ' j8-dead';
      parts = parts.concat([' ', <span key="dl" className="j8-deadlab">{pick(UI.notRun)}</span>]);
      return codeLine('l' + i, parts, Object.assign({ d: indOf(t) }, o));
    }
    if (A && A.retAt === n && A.step && A.step.ret != null) {
      o.cls += ' j8-hasv';
      parts = parts.concat([' ', <span key="rv" className={'j8-retv' + (A.step.val === undefined ? ' is-und' : '')}>{'↩ ' + memShow(A.step.val)}</span>]);
      return codeLine('l' + i, parts, Object.assign({ d: indOf(t), cls: 'j1-line' }, o));
    }
    if (h && (h.made || h.n) && !inBlock) return codeLine('l' + i, parts.concat([' ', <HeadLab key="hl" n={h.n} />]), Object.assign({ d: indOf(t) }, o));
    return codeLine('l' + i, parts, Object.assign({ d: indOf(t), cls: 'j1-line' }, o));
  });
}
// «Hisob»: расчёт текущего шага или ближайшего раньше с действием; шаг возврата без ответа — «bonus(30) → undefined».
function hisobOf(code, tr, A) {
  if (!tr || !A || !A.k || A.errLine) return [];
  const st = (tr.steps || [])[A.k - 1];
  if (st && st.ret != null && !calcAt(code, tr, A.k).length) {
    for (let j = A.k - 1; j >= 1; j -= 1) {
      const s = tr.steps[j - 1];
      if (s.call === st.ret) { const c = calcAt(code, tr, j); if (c.length) return [c[0], memShow(st.val)]; break; }
    }
  }
  return lastCalc(code, tr, A.k);
}
const Hisob = ({ code, tr, A }) => { const s = hisobOf(code, tr, A); return s.length ? <JsCalc steps={s} cls="j8-calc" /> : null; };
// Правая колонка: «Память», фишка «javob: 150» на шаге return и консоль.
function J8Side({ A, mem, items }) {
  const pick = usePick();
  const chip = A && A.step && A.step.retVal ? memShow(A.step.val) : null;
  return (
    <div className="j2-side">
      <JsMem mem={A ? A.mem : mem} />
      {chip != null ? <div key={'chip' + A.k} className="j8-chip" translate="no">{pick(UI.retChip).replace('{v}', chip)}</div> : null}
      <div className="j1-concard"><JsConsole items={A ? A.shown : items || []} empty={UI.conEmpty} /></div>
    </div>
  );
}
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

// ── H2 · HOOK «Угадай, что выведет код»: любой ответ засчитан, потом код выполняется по шагам ─────────────────────
const H2_CODE = byLang((l) => ['function bonus(amount) {', cLog('amount + "' + coinOf(l) + '"'), '}', 'console.log(bonus(30));']);
const H2_OPTS = [
  [(l) => '30' + coinOf(l)],
  [(l) => '30' + coinOf(l), (l) => '30' + coinOf(l)],
  [(l) => '30' + coinOf(l), 'undefined'],
  ['redErr']
];
const H2_RIGHT = 2;
function H2({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.h2;
  const log = useLog();
  const [rec, put] = useRec('h2');
  const solved = !!(rec && rec.done);
  const [ch, setCh] = useState(solved ? rec.i : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'point' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const code = pick(H2_CODE);
  const tr = useMemo(() => (ch != null ? jsTrace(code) : null), [ch, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useRun(tr, 0);
  const tap = (i) => {
    if (!canTap || ch != null) return;
    sfx(i === H2_RIGHT ? 'ok' : 'pop', true); setCh(i); put({ done: true, i: i });
    log({ screenId: 'h2', type: 'hook-guess', correct: i === H2_RIGHT, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i });
    sayNow(joinL(i === H2_RIGHT ? c.right : c.wrong, c.say[1]), i === H2_RIGHT ? 'smile' : 'wonder');
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ch != null ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ch != null ? c.askDone : c.ask} />
        <div className={'kz-scene j1-scene j1-pair j1-predict j7-pred j8 j8-pred' + (ch != null ? ' j8m' : '')}>
          <div className="kz-col">
            <KzCode lines={fnLines(code, ch != null ? A : null, pick)} cls="kz-code-sm j1-js j1-num" />
            {ch != null && tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            <div className={'j1-opts j7-opts' + (ch != null ? ' is-answered' : '')}>
              {H2_OPTS.map((o, i) => (
                <button key={i} type="button" data-v={'o' + i} disabled={!canTap || ch != null} onClick={() => tap(i)}
                  className={'j1-opt j7-opt kz-a-drop' + (ch != null && i === H2_RIGHT ? ' is-ok' : '') + (ch === i && i !== H2_RIGHT ? ' is-bad' : '')} translate="no">
                  <span className="j7-mc">{o.map((x, j) => <span key={j} className={'j7-mcl' + (x === 'redErr' ? ' is-err' : '')}>{mcl(x, lang)}</span>)}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="kz-col"><J8Side A={ch != null ? A : null} mem={[]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S1, S4, S6 · SHOW: показ фазами (код, остановки, реплики steps), метка у заголовка, значок возврата и «Hisob» ──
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
        steps.push({ act: () => { sfx(st.call != null || st.ret != null || st.retVal ? 'blip' : 'pop', true); setK(ss); } });
        steps.push({ wait: (st.call != null || st.ret != null || st.retVal ? 1100 : 750) * ms });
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
  const A = withDead(trs[ph], traceView(trs[ph], k));
  const newAt = phases[ph].newAt;
  const newSet = Array.isArray(newAt) ? newAt : newAt != null ? [newAt] : [];
  const lines = fnLines(code, k === 0 ? null : A, pick, (i) => ({ cls: (k === 0 ? ' j2-dim' : '') + (newSet.indexOf(i) >= 0 ? ' is-new j7-newl' : '') }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene j1-scene j1-pair j8 j8m j8-show">
          <div className="kz-col">
            {phases.length > 1 ? <span className="j5-runs">{phases.map((x, i) => <i key={i} className={i < ph ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(UI.runN)} {i + 1}</i>)}</span> : null}
            <KzCode key={ph} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {k ? <Hisob code={code} tr={trs[ph]} A={A} /> : null}
          </div>
          <div className="kz-col"><J8Side A={k === 0 ? null : A} mem={[]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}
const S1_D = { phases: [
  { code: byLang((l) => PRICE.concat(['let total = price(3);', cLog('"' + O('total', l) + '" + total')])), stops: [2, 3, 4, 5], poses: ['explain', 'point', 'point', 'smile'] },
  { code: byLang(() => PRICE.concat(['console.log(price(2));'])), stops: [4, 4], newAt: 3, poses: ['point', 'smile'] }
] };
const S4_D = { phases: [
  { code: byLang((l) => PRICE.concat(['let coins = 300;', 'coins = coins - price(2);', cLog('"' + O('left', l) + '" + coins')])), stops: [5, 6], poses: ['explain', 'smile'] },
  { code: byLang((l) => PRICE.concat(['let coins = 120;', 'if (price(3) > coins) {', logL('noMoney', l), '}'])), stops: [6, 7], newAt: [3, 4, 5, 6], poses: ['wonder', 'smile'] }
] };
const S6_D = { phases: [
  { code: byLang((l) => ['function price(count) {', '  return count * 50;', logL('thanks', l), '}', 'let total = price(2);', cLog('"' + O('total', l) + '" + total')]), stops: [3, 5], poses: ['explain', 'point'] },
  { code: byLang((l) => ['function price(count) {', logL('thanks', l), '  return count * 50;', '}', 'let total = price(2);', cLog('"' + O('total', l) + '" + total')]), stops: [4, 6], newAt: [1, 2], poses: ['smile', 'explain'] }
] };

// ── Раунды «впиши» (S2, S5): один компонент. cfg.rounds[r]: { base(l) — строки с «¤», at — индекс строки, ready — длина ввода,
// check(v, l) → { m, code, rows? } (m: null — верно), done(l) → { code, rows? } — готовое состояние }; тексты C[id].rounds[r] ──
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
  const fillIn = (v) => CR.base(lang).map((x) => (x.indexOf('¤') >= 0 ? x.replace('¤', v) : x));
  const dn = solved ? cfg.rounds[last].done(lang) : null;
  const [shown, setShown] = useState(dn ? dn.code : null);
  const [rows, setRows] = useState(dn ? dn.rows || null : null);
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
      setR(1); setOkR(false); setShown(null); setRows(null); setTr(null); ty.setVal(''); T.setMsg(null); T.lad.clear();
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
    setRows(res.rows || null);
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
    i === CR.at && !okR ? gapLine('l' + i, base[CR.at], gapOf('g', ty, T.setMsg, run, c.ph, TR.ask, 60, led, !!CR.wide), { cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) }) : x));
  const mem0 = memAfter(CR.base(lang).slice(0, 3));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-gap j8 j8m ' + cfg.cls}>
          <div className="kz-col">
            <span className="j1-dots">{cfg.rounds.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            <div className="j5-rule">{pick(TR.goal)}</div>
            <KzCode key={r} lines={all} cls="kz-code-sm j1-js j1-num" />
            {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            {rows ? <RunTable rows={rows} col={TR.colIn || cfg.col} cls="j8-tbl" /> : null}
            {!okR && T.lad.lv >= 3 ? <HelpCode code={TR.example} /> : null}
          </div>
          <div className="kz-col"><J8Side A={tr ? A : null} mem={mem0} /></div>
        </div>
        {!okR ? <KeyRow keys={cfg.keys} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= CR.ready} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S2 · LEVEL-1 «Пусть функция отдаст ответ»: R1 — слово return в пропуске, R2 — вся строка; причины — порядок решения 03 ──
const S2_R1 = (l) => ['function price(count) {', '  ¤ count * 50;', '}', 'let total = price(4);', cLog('"' + O('total', l) + '" + total')];
const S2_R2 = (l) => ['function double(coins) {', '  ¤', '}', 'let c = double(25);', cLog('"' + O('coins', l) + '" + c')];
function s2r1(v, l) {
  const M = C.s2.msgs, R = C.s2.rounds[0].msgs;
  if (!v) return { m: M.empty };
  const code = S2_R1(l).map((x) => x.replace('¤', v));
  if (hasCyr(v)) return { m: jssCm('s2').cyr, code };
  if (/\bconsole\b/.test(v)) return { m: R.log, code };
  if (/\b(let|const)\b/.test(v)) return { m: M.letIn, code };
  if (/count|\*|50|\s/.test(v.trim())) return { m: R.dup, code };
  if (v !== 'return' && kwLike(v, 'return')) return { m: M.kwTypo, code };
  const tr = jsTrace(code);
  const e = errOf(tr);
  const logs = jsLogs(tr.items);
  if (isSyn(e)) return { m: M.syntax, code };
  if (!e && logs.length === 1 && logs[0] === O('total', l) + '200') return { m: null, code };
  if (logs.length === 1 && logs[0] === O('total', l) + 'undefined') return { m: R.noRet, code };
  return { m: R.other, code };
}
const S2_VALS = [[25, 50], [7, 14], [0, 0]];
function s2r2(v, l) {
  const M = C.s2.msgs, R = C.s2.rounds[1].msgs;
  if (!v) return { m: M.empty };
  const K = O('coins', l);
  const line = '  ' + v + ';';
  const code = S2_R2(l).map((x) => x.replace('  ¤', line));
  if (hasCyr(v)) return { m: jssCm('s2').cyr, code };
  const runs = S2_VALS.map((x) => Object.assign({ n: x[0], want: x[1] }, runLn(code, 3, 'let c = double(' + x[0] + ');')));
  const vis = runs[0];
  const rows = runs.map((x) => ({ v: x.n, want: K + x.want, ok: !x.e && x.logs.length === 1 && x.logs[0] === K + x.want, got: x.e ? UI.err[l] : x.logs.length ? x.logs.join(' · ') : '—' }));
  const shownCode = vis.code;
  const hasRet = /\breturn\b/.test(v);
  const noRetVal = vis.logs.length && vis.logs[vis.logs.length - 1] === K + 'undefined';
  if (/\bconsole\b/.test(v) && noRetVal) return { m: R.log, code: shownCode };
  if (/\b(let|const)\b/.test(v) && !hasRet) return { m: M.letIn, code: shownCode };
  if (!hasRet && kwLike(v, 'return')) return { m: M.kwTypo, code: shownCode };
  if (v === 'return') return { m: M.retEmpty, code: shownCode };
  if (!hasRet) return { m: R.noRet, code: shownCode };
  if (isRef(vis.e)) return { m: M.name, code: shownCode };
  if (isSyn(vis.e)) return { m: M.syntax, code: shownCode };
  const visOk = !vis.e && vis.logs.length === 1 && vis.logs[0] === K + '50';
  const allOk = rows.every((x) => x.ok);
  const mk = (m) => ({ m, code: shownCode, rows });
  if (visOk && !allOk) {
    const same = runs.slice(1).every((x) => !x.e && x.logs.join('|') === vis.logs.join('|'));
    return mk(same ? M.fixed : R.hidden);
  }
  if (allOk) return mk(null);
  const lastOk = runs.every((x) => !x.e && x.logs.length && x.logs[x.logs.length - 1] === K + x.want);
  if (lastOk) return mk(R.extra);
  return { m: R.other, code: shownCode };
}
const S2_CFG = { type: 'write-return', cls: 'j8-s2', col: UI.colRet, keys: ['*', '+', ';'], rounds: [
  { base: S2_R1, at: 1, ready: 2, check: s2r1, done: (l) => ({ code: S2_R1(l).map((x) => x.replace('¤', 'return')) }) },
  { base: S2_R2, at: 1, ready: 4, wide: true, check: s2r2, done: (l) => { const r = s2r2('return coins * 2', l); return { code: r.code, rows: r.rows }; } }
] };
const S2 = ({ p }) => <GapRounds p={p} id="s2" cfg={S2_CFG} />;

// ── S3 · PREDICT «Что выведет консоль?»: варианты — мини-консоли; R1 — разгадка; близнецы; причины — по варианту ──
const J = (l) => O('total', l);
const S3_ROUNDS = [
  { code: byLang((l) => ['function price(count) {', '  console.log(count * 50);', '}', 'let total = price(3);', cLog('"' + J(l) + '" + total')]), a: 1, keys: ['kodi', null, 'noInner', 'err'],
    opts: [['150', (l) => J(l) + '150'], ['150', (l) => J(l) + 'undefined'], [(l) => J(l) + '150'], ['redErr']],
    twin: { code: byLang((l) => ['function double(n) {', '  console.log(n * 2);', '}', 'let x = double(5);', cLog('"' + O('result', l) + '" + x')]), a: 2,
      opts: [[(l) => O('result', l) + '10'], ['10', (l) => O('result', l) + '10'], ['10', (l) => O('result', l) + 'undefined'], ['redErr']] } },
  { code: byLang((l) => PRICE.concat(['price(3);', logL('ready', l)])), a: 3, keys: ['shows', 'und', 'err', null],
    opts: [['150', (l) => O('ready', l)], ['undefined', (l) => O('ready', l)], ['redErr'], [(l) => O('ready', l)]],
    twin: { code: byLang((l) => ['function double(n) {', '  return n * 2;', '}', 'double(5);', logL('finish', l)]), a: 0,
      opts: [[(l) => O('finish', l)], ['10', (l) => O('finish', l)], ['undefined', (l) => O('finish', l)], ['redErr']] } },
  { code: byLang(() => PRICE.concat(['let a = price(1);', 'let b = price(4);', 'console.log(a + b);'])), a: 0, keys: [null, 'last', 'und', 'shows'],
    opts: [['250'], ['200'], ['undefined'], ['50', '200', '250']],
    twin: { code: byLang(() => ['function double(n) {', '  return n * 2;', '}', 'let x = double(3);', 'let y = double(10);', 'console.log(x + y);']), a: 3,
      opts: [['20'], ['6', '20', '26'], ['undefined'], ['26']] } }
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
  const A = withDead(tr, useTraceAnim(ans != null ? tr : null, r));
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
      log({ screenId: 's3', type: 'predict-return', correct: twinMiss.current === 0, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3, helped: hm.current > 0, rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: RS.filter((x, k) => !x.isTwin && !missR.current[k]).length, riddleAnswer: riddleA.current });
      sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
      return;
    }
    if (!ok && !R.isTwin) speech = joinL(speech, jssUi('twinNext'));
    sayNow(speech, ok ? 'smile' : 'think');
    setWaitNext(true);
  };
  const lit = ans == null && !solved && lad.lv >= 3;
  const litAt = {};
  if (lit) code.forEach((t, i) => { if (/^\s+(return|console)\b/.test(t) || (!/^\s*function\b/.test(t) && /\b(price|double)\s*\(/.test(t))) litAt[i] = 1; });
  const lines = fnLines(code, ans != null ? A : null, pick, (i) => (litAt[i] ? { cls: ' is-hl' } : {}));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <div className={'kz-scene j1-scene j1-pair j1-predict j7-pred j8 j8-pred' + (ans != null ? ' j8m' : '')}>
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
          <div className="kz-col"><J8Side A={ans != null ? A : null} mem={[]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S5 · LEVEL-2 «Хватит ли монет?»: R1 — вызов в условии, R2 — вызов в расчёте; прогоны, в том числе скрытые ──
const S5_R1 = (l) => PRICE.concat(['let coins = 200;', 'if (¤ > coins) {', logL('noMoney', l), '}']);
const S5_R2 = (l) => PRICE.concat(['let coins = 300;', 'coins = ¤;', cLog('"' + O('left', l) + '" + coins')]);
// ошибка имени в S5: имя без «(» — это число или коробка вместо числа в скобках (noBox), иначе — нет такой функции (name)
function s5Ref(v, e) {
  const nm = refName(e);
  return nm && new RegExp('(^|[^\\w$])' + reEsc(nm) + '\\s*\\(').test(unQ(v)) ? C.s5.msgs.name : C.s8.msgs.noBox;
}
function s5r1(v, l) {
  const M = C.s5.msgs, R = C.s5.rounds[0].msgs;
  if (!v) return { m: M.empty };
  if (hasCyr(v)) return { m: jssCm('s5').cyr };
  if (/\bif\b/.test(v)) return { m: M.whole };
  if (/>|\bcoins\b/.test(unQ(v))) return { m: M.dupCmp };
  if (/\bfunction\b/.test(v)) return { m: M.decl };
  if (/\breturn\b/.test(v)) return { m: M.retOut };
  if (/\bconsole\b/.test(v)) return { m: M.log };
  if (/^price\s*\(\s*\)$/.test(v)) return { m: R.noArg };
  if (bareIn(v, 'price')) return { m: M.noParens };
  if (!hasCall(v)) return { m: M.noCall };
  const code = S5_R1(l).map((x) => x.replace('¤', v));
  const vis = runLn(code, 3, 'let coins = 200;');
  const hid = runLn(code, 3, 'let coins = 260;');
  if (isRef(vis.e) || isRef(hid.e)) return { m: s5Ref(v, vis.e || hid.e), code: vis.code };
  if (vis.e || hid.e) return { m: M.syntax, code: vis.code };
  const okV = vis.logs.length === 1 && vis.logs[0] === O('noMoney', l);
  const okH = hid.logs.length === 0;
  if (okV && okH) return { m: null, code: vis.code };
  return { m: /price\s*\(/.test(v) ? R.count : R.other, code: vis.code };
}
function s5r2(v, l) {
  const M = C.s5.msgs, R = C.s5.rounds[1].msgs;
  if (!v) return { m: M.empty };
  if (hasCyr(v)) return { m: jssCm('s5').cyr };
  if (/\bfunction\b/.test(v)) return { m: M.decl };
  if (/\breturn\b/.test(v)) return { m: M.retOut };
  if (/\bconsole\b/.test(v)) return { m: M.log };
  if (/price\s*\(\s*\)/.test(v)) return { m: R.noArg };
  if (bareIn(v, 'price')) return { m: M.noParens };
  if (!hasCall(v)) return { m: M.noCall };
  const code = S5_R2(l).map((x) => x.replace('¤', v));
  const vis = runLn(code, 3, 'let coins = 300;');
  const hid = runLn(code, 3, 'let coins = 500;');
  if (isRef(vis.e) || isRef(hid.e)) return { m: s5Ref(v, vis.e || hid.e), code: vis.code };
  if (vis.e || hid.e) return { m: M.syntax, code: vis.code };
  const K = O('left', l);
  if (!/-/.test(v)) return { m: M.noMinus, code: vis.code };
  if (vis.logs.length === 1 && vis.logs[0] === K + '-100' && /^\s*price\s*\(/.test(v)) return { m: M.flip, code: vis.code };
  const okV = vis.logs.length === 1 && vis.logs[0] === K + '100';
  const okH = hid.logs.length === 1 && hid.logs[0] === K + '300';
  if (okV && okH) return { m: null, code: vis.code };
  if (okV && !/\bcoins\b/.test(v)) return { m: M.fixedCoins, code: vis.code };
  const sum = (v.match(/price\s*\(\s*(\d+)\s*\)/g) || []).reduce((a, x) => a + Number(/(\d+)/.exec(x)[1]), 0);
  if (sum !== 4) return { m: R.count, code: vis.code };
  return { m: M.num, code: vis.code };
}
const S5_CFG = { type: 'use-return', cls: 'j8-s5', keys: ['(', ')', '-'], rounds: [
  { base: S5_R1, at: 4, ready: 3, check: s5r1, done: (l) => ({ code: S5_R1(l).map((x) => x.replace('¤', 'price(5)')) }) },
  { base: S5_R2, at: 4, ready: 6, wide: true, check: s5r2, done: (l) => ({ code: S5_R2(l).map((x) => x.replace('¤', 'coins - price(4)')) }) }
] };
const S5 = ({ p }) => <GapRounds p={p} id="s5" cfg={S5_CFG} />;

// ── S7 · CHECK «Найди и почини»: строку найти, исправление выбрать (три раунда, поломка в разных строках) ───────────
// fixes: [ключ, строка (l)]; fix 'ok' раунда 2 — перенос выше return (move). notes — какая подсказка у не той строки.
const S7_RD = [
  { code: (l) => ['function price(count) {', '¤', '}', 'let total = price(3);', cLog('"' + O('total', l) + '" + total')], at: 1, bad: () => '  console.log(count * 50);',
    fixes: [['ok', () => '  return count * 50;'], ['inLog', () => '  console.log(return count * 50);'], ['letIn', () => '  let total = count * 50;']], notes: { 3: 'callOk', 4: 'logOk' } },
  { code: () => ['function price(count) {', '  return count * 50;', '¤', '}', 'let total = price(2);', 'console.log("Jami: " + total);'], at: 2, bad: (l) => logL('added', l), sayKey: 'r2say',
    fixes: [['ok', null], ['twoRet', (l) => '  return "' + O('added', l) + '";'], ['same', (l) => logL('added', l).replace(/;$/, '')]], notes: { 1: 'retOk', 4: 'callOk' } },
  { code: (l) => ['function price(count) {', '  return count * 50;', '}', logL('shop', l), '¤', 'console.log("Jami: " + total);'], at: 4, bad: () => 'let total = return price(3);', sayKey: 'r3say',
    fixes: [['ok', () => 'let total = price(3);'], ['illegal', () => 'return price(3);'], ['log', () => 'let total = console.log(price(3));']], notes: { 1: 'retOk3', 3: 'below', 5: 'below' } }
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
  const fixedCode = (j) => {
    const f = R.fixes[j];
    if (f[1] == null) { const cd = base.slice(); const i = R.at; cd[i] = cd[i - 1]; cd[i - 1] = R.bad(lang); return cd; }
    return base.map((x) => (x === '¤' ? f[1](lang) : x));
  };
  const code = fix != null ? fixedCode(fix) : base.map((x) => (x === '¤' ? R.bad(lang) : x));
  const tr = useMemo(() => jsTrace(code), [code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A0 = useRun(tr, r + ':' + runN);
  // пока поломка не найдена, серая строка не подсказывает её (решение по оценке 05.12.2026)
  const A = (A0 && !found && !okR) ? Object.assign({}, A0, { dead: null }) : A0;
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => {
    if (!waitNext || !spoken) return;
    setWaitNext(false); setR((x) => x + 1); setOkR(false); setFound(false); setFix(null); setOrder(shuffled(3));
  }, [waitNext, spoken]); // eslint-disable-line react-hooks/exhaustive-deps
  const pr = () => { if (!perR.current[r]) perR.current[r] = { lineMisses: 0, fixMisses: 0 }; return perR.current[r]; };
  const hints = [TR.hint1, TR.hint2, found ? c.hint3 : c.hint3Line];
  const say = (m, pose) => { setMsg(m ? zwN(m, lineMiss.current + fixMiss.current) : null); sayNow(m, pose); };
  const sumOf = (k) => perR.current.reduce((a, x) => a + ((x && x[k]) || 0), 0);
  const finish = () => {
    put({ done: true });
    const misses = sumOf('lineMisses') + sumOf('fixMisses');
    log({ screenId: 's7', type: 'fix-return', correct: !litUsed.current, firstTry: misses === 0, attempts: S7_RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3 && !litUsed.current, helped: hm.current > 0, litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: S7_RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
        <div className="kz-scene j1-scene j1-pair j7-fix j8 j8-fix">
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
                      {f[1] == null ? <span className="j8-move">{pick(TR.moveLabel)}</span> : <code>{jsParts(f[1](lang).trim())}</code>}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
          <div className="kz-col"><J8Side A={A} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S8 · TRANSFER «Своя функция-калькулятор»: товар, return с расчётом, вызов; чек-лист «готово»; скрытые прогоны ──
const S8_ITEMS = ['swords', 'shields', 'apples'];
const s8Code = (fn, v1, v2, l) => ['function ' + fn + '(count) {', '  ' + v1 + ';', '}', 'let total = ' + v2 + ';', cLog('"' + O('total', l) + '" + total')];
const numOf = (logs, l) => { const x = logs.find((s) => s.indexOf(O('total', l)) === 0); return x ? x.slice(O('total', l).length) : null; };
function s8Check(fn, v1, v2, l) {
  const M = C.s8.msgs;
  if (!v1) return { m: M.empty1 };
  if (!v2) return { m: M.empty2 };
  if (hasCyr(v1) || hasCyr(v2)) return { m: jssCm('s8').cyr };
  const flags = {};
  if (/\breturn\b/.test(v2)) return { m: M.retOut, flags };
  if (/\bfunction\b/.test(v2)) return { m: M.decl, flags };
  if (/\bconsole\b/.test(v1) && !/\breturn\b/.test(v1)) return { m: M.logNoRet, flags };
  if (!/\breturn\b/.test(v1)) return { m: M.noRet, flags };
  if (v1 === 'return') return { m: M.retEmpty, flags };
  const code = s8Code(fn, v1, v2, l);
  const tr = jsTrace(code);
  const e = errOf(tr);
  const logs = jsLogs(tr.items);
  const h1 = runLn(code, 3, 'let total = ' + fn + '(1);');
  const h2 = runLn(code, 3, 'let total = ' + fn + '(2);');
  const a1 = numOf(h1.logs, l), a2 = numOf(h2.logs, l);
  const isNum = (x) => x != null && /^-?\d+(\.\d+)?$/.test(x);
  const differ = !h1.e && !h2.e && isNum(a1) && isNum(a2) && a1 !== a2;
  flags.ret = differ;
  flags.call = !e && new RegExp('(^|[^\\w$])' + reEsc(fn) + '\\s*\\(\\s*[^)\\s]').test(unQ(v2));
  const R0 = { code, tr, flags };
  if (isSyn(e)) return Object.assign(R0, { m: M.syntax });
  if (new RegExp('^' + reEsc(fn) + '\\s*\\(\\s*\\)$').test(v2)) return Object.assign(R0, { m: M.noArg });
  if (bareIn(v2, fn)) return Object.assign(R0, { m: M.noParens });
  if (!hasCall(v2)) return Object.assign(R0, { m: M.noCall });
  if (isRef(e) && e.line === 2) return Object.assign(R0, { m: M.paramName });
  if (isRef(e) && e.line === 4) { const nm = refName(e); return Object.assign(R0, { m: nm && new RegExp('(^|[^\\w$])' + reEsc(nm) + '\\s*\\(').test(unQ(v2)) ? M.fnName : M.noBox }); }
  if (e) return Object.assign(R0, { m: M.other });
  const val = numOf(logs, l);
  if (!isNum(val)) return Object.assign(R0, { m: M.und });
  if (!differ) return Object.assign(R0, { m: isNum(a1) && a1 === a2 ? M.fixed : M.und });
  flags.ok = true;
  return Object.assign(R0, { m: null, val });
}
function S8({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s8;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j8bProg') : null;
  const ty1 = useTagTyping({ max: 40 });
  const ty2 = useTagTyping({ max: 40 });
  const tys = [null, ty1, ty2];
  const [act, setAct] = useState(1);
  const [kind, setKind] = useState(pr0 ? pr0.item : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const prog0 = pr0 ? s8Code(S8_ITEMS[pr0.item], pr0.v1, pr0.v2, lang) : null;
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
  const leds = [null, led1, led2];
  const fn = S8_ITEMS[kind];
  const pickKind = (i) => { if (ok || !canTap) return; sfx('tap', true); setKind(i); setShown(null); setTr(null); T.setMsg(null); setFlags(null); };
  const run = () => {
    if (!canTap || ok) return;
    const v1 = stripSemi(ty1.val);
    const v2 = stripSemi(ty2.val);
    const res = s8Check(fn, v1, v2, lang);
    setFlags(res.flags || null);
    if (res.code) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    if (res.m) { missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    T.hit(); sfx('win', true); setOk(true);
    store.set('j8bProg', { item: kind, v1: v1, v2: v2, total: res.val });
    put({ done: true });
    log(T.logRec('s8', 'own-return-fn', Object.assign({ item: kind, code: s8Code(fn, v1, v2, lang).join('\n'), total: String(res.val) }, helpOf(hm, third.current))));
    sayNow(c.ok, 'cheer');
  };
  const tpl = ['function ' + fn + '(count) {', '  ¤', '}', 'let total = ¤;', cLog('"' + O('total', lang) + '" + total')];
  const code = shown || tpl;
  const ph = [null, c.ph1, c.ph2];
  const gapF = (j) => (
    <span key={'g' + j} className={'kz-gap c1-slot j1-wide' + (leds[j] ? ' kz-gap-led' : '')}>
      <InlineInput value={tys[j].val} onChange={(x) => { tys[j].setVal(x); T.setMsg(null); }} inputRef={tys[j].inputRef} onEnter={run}
        placeholder={ph[j]} label={ph[j]} max={40} onFocus={() => setAct(j)} />
    </span>
  );
  const all = fnLines(code, tr ? A : null, pick).map((x, i) => {
    if (ok) return x;
    if (i === 1) return gapLine('l1', tpl[1], gapF(1), { cls: 'is-hl j1-line' + execCls(tr ? A : null, 2) });
    if (i === 3) return gapLine('l3', tpl[3], gapF(2), { cls: 'is-hl j1-line' + execCls(tr ? A : null, 4) });
    return x;
  });
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-own j8 j8-own' + (tr ? '' : ' is-norun')}>
          <div className="kz-col">
            <div className="j7-evs" translate="no">
              {S8_ITEMS.map((x, i) => (
                <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickKind(i)} className={'j7-ev' + (kind === i ? ' is-on' : '')}>{pick(UI.kinds[i])}</button>
              ))}
            </div>
            <Checklist items={c.checklist} keys={['ret', 'call', 'ok']} flags={ok ? { all: true } : flags} />
            <KzCode key={'k' + kind} lines={all} cls="kz-code-sm j1-js j1-num" />
            {!ok && T.lad.lv >= 3 ? <HelpCode code={c.example} /> : null}
          </div>
          <div className="kz-col"><J8Side A={tr ? A : null} mem={[]} /></div>
        </div>
        {!ok ? <KeyRow keys={['(', ')', '*', ';']} ty={tys[act]} canTap={canTap} onCheck={run} ready={ty1.val.trim().length >= 6 && !!ty2.val.trim()} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E2 · ACHIEVEMENT: программа ученика из S8 по шагам (вызов → return → ответ → коробка), плашки, следующий урок ──
const E2_ROLES = { return: '#7C3AED', use: '#FA4F28', log: '#0FA38E', exit: '#B45309' };
function j8bProg(store, lang) {
  const pr = store.get('j8bProg');
  const item = pr ? pr.item : 0;
  const code = s8Code(S8_ITEMS[item], pr ? pr.v1 : 'return count * 10', pr ? pr.v2 : S8_ITEMS[item] + '(3)', lang);
  return code;
}
function E2({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e2;
  const store = useStore();
  const prog = j8bProg(store, lang);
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
        <div className="kz-scene j1-scene j1-end j7-end j8">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' ? ' is-on' : '')}><KzCode lines={fnLines(prog, A, pick)} cls="kz-code-sm j1-js j1-num" /></div>
            <J8Side A={A} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E2_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'log') ? ' is-on' : '')} style={{ '--jc': E2_ROLES[k] }}>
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
  { id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's1', code: 'SHOW', Comp: ({ p }) => <FnShow p={p} id="s1" d={S1_D} /> },
  { id: 's2', code: 'LEVEL-1', Comp: S2 },
  { id: 's3', code: 'PREDICT', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: ({ p }) => <FnShow p={p} id="s4" d={S4_D} /> },
  { id: 's5', code: 'LEVEL-2', Comp: S5 },
  { id: 's6', code: 'SHOW', Comp: ({ p }) => <FnShow p={p} id="s6" d={S6_D} /> },
  { id: 's7', code: 'CHECK', Comp: S7 },
  { id: 's8', code: 'TRANSFER', Comp: S8 },
  { id: 'e2', code: 'ACHIEVEMENT', Comp: E2 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
const lessonArtifact = (store) => { const pr = store.get('j8bProg'); return pr ? { type: 'js-function', code: j8bProg(store, 'uz').join('\n') } : null; };
