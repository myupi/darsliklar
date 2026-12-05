// =============================================================================
// ДАННЫЕ И ЭКРАНЫ УРОКА 21 «Объекты: свойства через точку» (решение docs/resheniya-js/urok-21/01 → 02 → 03; 03 главнее).
// Движок — tools/jsengine (объект парами «имя: значение»; читаемое свойство горит `je-kv.is-rd`, новая пара въезжает в конец коробки
// `je-kv.is-new`, изменённая мигает `is-ch`; подпись типа «obyekt» — JE_UI.objType). Основа экранов — Уроки 18 и 20 (tools/js10,
// tools/js11b): показ фазами, Predict с мини-консолями и близнецами, «впиши» с таблицами прогонов, сборка по кусочкам, «найди и
// почини», своё задание с чек-листом. Во всех полях сначала проверяется успех (все прогоны, в том числе скрытые), потом причины
// по порядку решения 03, п. 3. Слово и число ученика в озвучку не идут. Тексты — C, OUT, UI (j12.src.jsx, texts).
// =============================================================================
Object.assign(JE_UI, { objType: UI.objType, arrType: UI.arrType });

// ── Общее ──────────────────────────────────────────────────────────────────────
const cLog = (expr) => 'console.log(' + expr + ');';
const O = (k, l) => jssOutL(k, l);
const IT = (k) => (l) => O(k, l);
const lit = (s) => L3(s, s, s);
const errOf = (tr) => tr.items.find((x) => x.type === 'err' && !x.inf) || null;
const isRef = (e) => !!e && /ReferenceError/.test(e.text);
const isSyn = (e) => !!e && /SyntaxError/.test(e.text);
const isTyp = (e) => !!e && /TypeError/.test(e.text);
const notDef = (e) => isRef(e) && / is not defined/.test(e.text);
const refName = (e) => { const m = e && /ReferenceError: ([\w$]+) is not defined/.exec(e.text); return m ? m[1] : null; };
const reEsc = (x) => x.replace(/[$]/g, '\\$');
const stripSemi = (x) => JS_Q(x).trim().replace(/;\s*$/, '').trim();
const unQ = (v) => v.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, '""');
const maskQ = (v) => v.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, (s) => ' '.repeat(s.length));
const sameLines = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
const kp = (list, pre) => list.map((x, i) => (React.isValidElement(x) ? React.cloneElement(x, { key: pre + i }) : x));
const frag = (k, x) => <React.Fragment key={k}>{x}</React.Fragment>;
function lev(a, b) {
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, (x, i) => [i].concat(Array(n).fill(0)));
  for (let j = 1; j <= n; j += 1) d[0][j] = j;
  for (let i = 1; i <= m; i += 1) for (let j = 1; j <= n; j += 1) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
// слово отличается от эталона только регистром или не больше чем на 2 буквы
const likeWord = (w, ref) => w !== ref && (w.toLowerCase() === ref.toLowerCase() || lev(w.toLowerCase(), ref.toLowerCase()) <= 2);
const SINGLE_EQ = /(^|[^=!<>])=(?![=<>])/;
const quoted = (v) => /^\s*(["'`])[^"'`]*\1\s*$/.test(v) && !/\$\{/.test(v);
const hasKey = (o, k) => !!o && typeof o === 'object' && Object.prototype.hasOwnProperty.call(o, k);
const shV = (x) => (x === undefined ? 'undefined' : String(x));
// Слово n без «.» перед ним (пробелы не считаются) и вне кавычек: coins, hero coins, hero . coins — нет; hero.coins — нет.
function bareName(v, n) {
  const t = unQ(v);
  const re = new RegExp('(^|[^\\w$])' + reEsc(n) + '(?![\\w$])', 'g');
  let m;
  while ((m = re.exec(t))) {
    let j = m.index + m[1].length - 1;
    while (j >= 0 && /\s/.test(t[j])) j -= 1;
    if (j < 0 || t[j] !== '.') return true;
  }
  return false;
}
const callName = (v, e) => { const n = refName(e); return !!n && new RegExp('(^|[^\\w$.])' + reEsc(n) + '\\s*\\(').test(unQ(v)); };
// Две пары «имя: значение» стоят подряд только через пробел (нет запятой): «"Kodi" lives:», «50 level:»
const missingComma = (v) => /(""|[\w$.)\]}])\s+(""|[A-Za-z_$][\w$]*)\s*:/.test(unQ(v).replace(/^\s*\{/, ''));
// Незакрытая кавычка: нечётное число одинаковых кавычек вне закрытых пар
function openQuote(v) {
  const t = v.replace(/[“”„]/g, '"').replace(/[‘’]/g, "'");
  const rest = t.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, '');
  return /["'`]/.test(rest);
}
// Прогон кода с заменённой строкой: код, трасса, ошибка, строки консоли.
function runLn(code, idx, line) {
  const cd = code.slice();
  if (idx != null) cd[idx] = line;
  const tr = jsTrace(cd);
  return { code: cd, tr, e: errOf(tr), logs: jsLogs(tr.items) };
}
// «Память» после первых строк кода (без запуска всей программы).
const memAfter = (code) => { const t = jsTrace(code); const s = t.steps || []; return s.length ? s[s.length - 1].mem || [] : []; };
// Объект коробки name после последнего шага со строкой ln — или undefined.
function objAt(tr, ln, name) {
  const st = (tr && tr.steps) || [];
  for (let j = st.length - 1; j >= 0; j -= 1) {
    if (st[j].line !== ln) continue;
    const b = (st[j].mem || []).find((x) => x.name === name && !x.fr);
    return b && b.val && typeof b.val === 'object' && !Array.isArray(b.val) ? b.val : undefined;
  }
  return undefined;
}

// Герой и вещи в коде (на языке урока: имя героя и меча — из OUT)
const heroLet = (l, coins, withLives) => 'let hero = { name: "' + O('kodi', l) + '", ' + (withLives === false ? '' : 'lives: 3, ') + 'coins: ' + (coins == null ? 50 : coins) + ' };';
const swordLet = (l) => 'let sword = { name: "' + O('swordName', l) + '", power: 7 };';

// ── Что читает шаг: свойство объекта через точку (hero.coins) — пара горит в «Памяти» и слово горит в строке кода ───────
// Левая часть присваивания (hero.coins = …, +=, ++) — не чтение: её показывает мигающая пара.
function propSpans(text) {
  const mask = maskQ(text);
  const out = [];
  const re = /([A-Za-z_$][\w$]*)\s*\.\s*([A-Za-z_$][\w$]*)/g;
  let m;
  while ((m = re.exec(mask))) {
    const before = m.index > 0 ? mask[m.index - 1] : '';
    if (/[\w$.]/.test(before)) continue;
    const after = mask.slice(m.index + m[0].length);
    if (/^\s*\(/.test(after)) continue;
    const a = m.index + m[0].length - m[2].length;
    const lhs = /^\s*$/.test(mask.slice(0, m.index)) && /^\s*(=(?!=)|[-+*\/]=|\+\+|--)/.test(after);
    out.push({ name: m[1], key: m[2], a, b: a + m[2].length, lhs });
  }
  return out;
}
function readsAt(code, tr, k) {
  const st = tr && tr.steps && tr.steps[k - 1];
  if (!st) return [];
  const text = String(code[st.line - 1] || '').trim();
  const out = [];
  propSpans(text).forEach((s) => {
    if (s.lhs) return;
    const b = (st.mem || []).find((x) => x.name === s.name && !x.fr);
    if (b && b.val && typeof b.val === 'object' && !Array.isArray(b.val) && hasKey(b.val, s.key)) out.push({ name: s.name, i: s.key });
  });
  return out;
}
// Строка кода: слово-свойство, которое читает шаг, горит (j9-rd) — как пара в «Памяти».
function rdParts(text, reads) {
  const spans = propSpans(text).filter((s) => !s.lhs && (reads || []).some((r) => r.name === s.name && r.i === s.key)).map((s) => [s.a, s.b]);
  if (!spans.length) return jsParts(text);
  spans.sort((a, b) => a[0] - b[0]);
  const out = [];
  let pos = 0;
  spans.forEach((s, n) => {
    if (s[0] < pos) return;
    out.push(frag('r' + n, jsParts(text.slice(pos, s[0]))));
    out.push(<span key={'n' + n} className="j9-rd">{text.slice(s[0], s[1])}</span>);
    pos = s[1];
  });
  out.push(frag('rt', jsParts(text.slice(pos))));
  return out;
}
// Строки кода с ходом выполнения; extra(i) → { cls, parts, onTap, disabled }.
function fnLines(code, A, tr, extra) {
  return code.map((t, i) => {
    const n = i + 1;
    const ex = extra ? extra(i) : {};
    const o = Object.assign({}, ex, { cls: (A ? execCls(A, n) : '') + (ex.cls || '') });
    delete o.parts;
    const tt = String(t).trim();
    const parts = ex.parts || (A && A.cur === n && A.k && tr ? rdParts(tt, readsAt(code, tr, A.k)) : jsParts(tt));
    return codeLine('l' + i, parts, Object.assign({ d: indOf(t), cls: 'j1-line' }, o));
  });
}
// «Hisob»: расчёт текущего шага или ближайшего раньше с действием (hero.coins + 10 → 70 + 10 → 80).
const Hisob = ({ code, tr, A }) => {
  const s = A && A.k && tr && !A.errLine ? lastCalc(code, tr, A.k) : [];
  return s.length ? <JsCalc steps={s} cls="j9-calc" noTruthy /> : null;
};
// Правая колонка: «Память» (читаемое свойство горит, новая пара въезжает, изменённая мигает) и консоль.
// lit — коробка, обведённая рамкой; rd — свои чтения (разгадка в S3).
function ObjSide({ A, mem, items, code, tr, lit, rd }) {
  const reads = rd || (A && code && tr && A.k ? readsAt(code, tr, A.k) : null);
  const m = A && A.mem && A.mem.length ? A.mem : (mem || []);
  return (
    <div className="j2-side">
      <JsMem mem={m} reads={reads} lit={lit} />
      <div className="j1-concard"><JsConsole items={A ? A.shown : items || []} empty={UI.conEmpty} /></div>
    </div>
  );
}
function useRun(tr, key, ms) { return useTraceAnim(tr, key, ms); }
const runMsAt = (tr, ms) => (reduceMotion() ? 120 : ((tr && tr.n) || 1) * (ms || 560) + 300);
// Журнал: высшая ступень помощи за весь экран; selfSolved — без промахов и без третьей ступени.
function useHelpMax(lad) {
  const m = useRef(0);
  if (lad.lv > m.current) m.current = lad.lv;
  return m;
}
const helpOf = (m, third, misses) => ({ selfSolved: !third && m.current < 3 && !misses, helped: !!third || m.current > 0 });
// У каждого промаха свой невидимый хвост — панель ошибки открывается и на той же причине; в голос хвост не уходит.
const zwN = (m, n) => { if (!m || typeof m !== 'object') return m; const o = {}; for (const k in m) o[k] = m[k] + '​'.repeat(n); return o; };
const missN = (T, m, sayNow) => { T.miss(m, sayNow); T.setMsg(zwN(m, T.st.current.misses)); };
// Строка мини-консоли: 'redErr' — красная ошибка, функция (l) → текст, строка — как есть.
const mcl = (x, l) => (x === 'redErr' ? O('redErr', l) : typeof x === 'function' ? x(l) : x);
const MiniCon = ({ o, lang }) => <span className="j7-mc">{o.map((x, j) => <span key={j} className={'j7-mcl' + (x === 'redErr' ? ' is-err' : '')}>{mcl(x, lang)}</span>)}</span>;

// ── S1 · HOOK «Три коробки героя»: запуск; Коди говорит two, под кодом печатается строка с объектом, потом загадка ───────
const S1_CODE = (l) => ['let heroName = "' + O('kodi', l) + '";', 'let heroLives = 3;', 'let heroCoins = 50;', cLog('heroName + ": " + heroCoins')];
function S1({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const code = S1_CODE(lang);
  const [tr, setTr] = useState(solved ? jsTrace(code) : null);
  const [runN, setRunN] = useState(0);
  const [finished, setFinished] = useState(solved);
  const [obj, setObj] = useState(solved);
  const A = useTraceAnim(tr, runN);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.riddle : c.say, pose: solved ? 'curious' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || finished, spoken);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 30 : ms)); };
  const run = () => {
    if (!canTap || tr) return;
    const t = jsTrace(code);
    sfx('pop', true); setTr(t); setRunN((x) => x + 1);
    later(() => {
      sayNow(c.two, 'wonder');
      later(() => {
        setObj(true);
        later(() => {
          setFinished(true); put({ done: true });
          log({ screenId: 's1', type: 'hook', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0, selfSolved: true, helped: false });
          say(c.riddle, 'curious');
        }, 900);
      }, 700);
    }, (t.n + 1) * 560 + 200);
  };
  const done = solved || finished;
  const lines = fnLines(code, tr ? A : null, tr);
  if (obj) lines.push(codeLine('lx', jsParts(heroLet(lang, 50)), { d: 0, cls: 'j1-line is-new j7-newl' }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.askDone : c.ask} />
        <div className="kz-scene j1-scene j1-pair j9 j9m j9-s1">
          <div className="kz-col">
            <KzCode lines={lines} cls="kz-code-sm j1-js j1-num" />
            {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          </div>
          <div className="kz-col"><ObjSide A={tr ? A : null} mem={[]} code={code} tr={tr} /></div>
        </div>
        {!tr ? <RunBar onRun={run} ready={canTap} canTap={canTap} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S2, S5 · SHOW: показ фазами (код, остановки с репликами, читаемое свойство, новая пара, «Hisob») ───────────────────
// phases[i]: { code, stops: [{ at: шаг, say: ['s0', …], poses }], newAt }. Ключ реплики: sN — steps[N].
const keyText = (c, key) => c.steps[Number(key.slice(1))];
function ObjShow({ p, id, d }) {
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
  phases.forEach((pl, i) => {
    const n = trs[i].n;
    steps.push({ act: () => { setPh(i); setK(0); } });
    steps.push({ wait: 600 * ms });
    let from = 1;
    pl.stops.forEach((st) => {
      for (let s = from; s <= st.at; s += 1) {
        const ss = s;
        steps.push({ act: () => { sfx('pop', true); setK(ss); } });
        steps.push({ wait: 900 * ms });
      }
      from = Math.max(from, st.at + 1);
      st.say.forEach((key, j) => steps.push({ say: [{ text: keyText(c, key), pose: (st.poses && st.poses[j]) || 'point' }] }));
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
  const lines = fnLines(code, k === 0 ? null : A, trs[ph], (i) => ({ cls: (k === 0 ? ' j2-dim' : '') + (newSet.indexOf(i) >= 0 ? ' is-new j7-newl' : '') }));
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
          <div className="kz-col"><ObjSide A={k === 0 ? null : A} mem={[]} code={code} tr={trs[ph]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}
const heroObj = (l) => heroLet(l, 50);
const S2_D = { phases: [
  { code: byLang((l) => ['let hero = ["' + O('kodi', l) + '", 3, 50];', cLog('hero[2]')]),
    stops: [{ at: 2, say: ['s0'], poses: ['wonder'] }] },
  { code: byLang((l) => [heroObj(l), cLog('hero')]),
    stops: [{ at: 1, say: ['s1'], poses: ['explain'] }, { at: 2, say: ['s2'], poses: ['point'] }], newAt: [0, 1] },
  { code: byLang((l) => [heroObj(l), cLog('"' + O('coins', l) + '" + hero.coins')]),
    stops: [{ at: 2, say: ['s3'], poses: ['smile'] }], newAt: 1 }
] };
const S5_D = { phases: [
  { code: byLang((l) => [heroObj(l), 'hero.coins = 70;', 'hero.coins += 10;', 'hero.level = 2;', cLog('hero')]),
    stops: [{ at: 2, say: ['s0'], poses: ['explain'] }, { at: 3, say: ['s1'], poses: ['point'] }, { at: 4, say: ['s2'], poses: ['smile'] }] },
  { code: byLang((l) => [heroObj(l), 'hero = { coins: 70 };', 'hero.coins += 10;', 'hero.level = 2;', cLog('hero')]),
    stops: [{ at: 2, say: ['s3'], poses: ['wonder'] }, { at: 5, say: ['s4'], poses: ['explain'] }], newAt: 1 }
] };

// ── S3 · PREDICT «Что выведет консоль?»: варианты — мини-консоли; причины по индексу варианта; близнецы; R1 — разгадка ──────
const bodyL = (e) => '  ' + cLog(e);
const S3_ROUNDS = [
  { code: byLang((l) => [heroObj(l), cLog('coins')]), a: 2, keys: ['kodi', 'und', null, 'text'],
    opts: [['50'], ['undefined'], ['redErr'], ['hero.coins']],
    twin: { code: byLang((l) => [swordLet(l), cLog('power')]), a: 1, opts: [['7'], ['redErr'], ['undefined'], ['sword.power']] } },
  { code: byLang((l) => [heroObj(l), cLog('hero.Coins')]), a: 0, keys: [null, 'case', 'err', 'text'],
    opts: [['undefined'], ['50'], ['redErr'], ['Coins']],
    twin: { code: byLang((l) => [swordLet(l), cLog('sword.Power')]), a: 1, opts: [['7'], ['undefined'], ['redErr'], ['Power']] } },
  { code: byLang((l) => [heroObj(l), 'if (hero.coins >= 60) {', bodyL('"' + O('bought', l) + '"'), '} else {', bodyL('"' + O('noCoins', l) + '"'), '}']), a: 1, keys: ['buy', null, 'both', 'err'],
    opts: [[IT('bought')], [IT('noCoins')], [IT('bought'), IT('noCoins')], ['redErr']],
    twin: { code: byLang((l) => ['let hero = { name: "' + O('kodi', l) + '", lives: 3 };', 'if (hero.lives > 0) {', bodyL('"' + O('goOn', l) + '"'), '} else {', bodyL('"' + O('over', l) + '"'), '}']), a: 2, opts: [[IT('over')], ['redErr'], [IT('goOn')], [IT('over'), IT('goOn')]] } }
];
const S3_MS = 420;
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
  const [riddleOn, setRiddleOn] = useState(false);
  const misses = useRef(0), taps = useRef(0), twins = useRef(0), twinMiss = useRef(0), missR = useRef({}), riddleAns = useRef(null);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  useEffect(() => { lad.clear(); setMsg(null); setRiddleOn(false); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = RS[r];
  const code = pick(R.code);
  const tr = useMemo(() => jsTrace(code), [r, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useRun(ans != null ? tr : null, r, S3_MS);
  const [waitNext, setWaitNext] = useState(false);
  const tm = useRef(null), tmSay = useRef(null);
  useEffect(() => () => { clearTimeout(tm.current); clearTimeout(tmSay.current); }, []);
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
    if (R.ri === 0 && !R.isTwin) riddleAns.current = i;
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
    const riddle = R.ri === 0 && !R.isTwin;
    let speech = ok ? joinL(praiseAt(c.right, R.ri), m) : m;
    if (riddle) speech = joinL(speech, c.riddle);
    if (!ok && !R.isTwin && !lastR) speech = joinL(speech, jssUi('twinNext'));
    // реакция звучит после запуска кода: сначала «Память» и консоль, потом Коди
    const delay = runMsAt(tr, S3_MS);
    clearTimeout(tmSay.current);
    tmSay.current = setTimeout(() => {
      if (riddle) setRiddleOn(true);
      if (lastR) {
        put({ done: true });
        const soloN = RS.filter((x, k) => !x.isTwin && !missR.current[k]).length;
        log({ screenId: 's3', type: 'predict-obj', correct: twinMiss.current === 0, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3 && misses.current === 0 && soloN === base.length, helped: hm.current > 0 || misses.current > 0, rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: soloN, riddleAnswer: riddleAns.current });
        sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
        return;
      }
      sayNow(speech, ok ? 'smile' : 'think');
      setWaitNext(true);
    }, delay);
  };
  const lines = fnLines(code, ans != null ? A : null, tr);
  const peek = ans == null && !solved && lad.lv >= 3;
  const mem0 = peek ? memAfter(code.slice(0, 1)) : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <div className={'kz-scene j1-scene j1-pair j1-predict j7-pred j9 j9-pred' + (ans != null ? ' j9m' : '')}>
          <div className="kz-col">
            <Dots RS={RS} r={r} done={ans != null} />
            <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {ans != null && tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            <div className={'j1-opts j7-opts j11-opts' + (ans != null ? ' is-answered' : '')} key={'o' + r}>
              {R.opts.map((o, i) => (
                <button key={i} type="button" data-v={'o' + i} disabled={!canTap || solved || ans != null || waitNext}
                  className={'j1-opt j7-opt j11-opt kz-a-drop' + (ans != null && i === R.a ? ' is-ok' : '') + (bad === i || (ans === i && i !== R.a) ? ' is-bad' : '')} onClick={() => tap(i)} translate="no">
                  <MiniCon o={o} lang={lang} />
                </button>
              ))}
            </div>
          </div>
          <div className="kz-col">
            <ObjSide A={ans != null ? A : null} mem={mem0} code={code} tr={tr} lit={riddleOn ? 'hero' : null} rd={riddleOn ? [{ name: 'hero', i: 'coins' }] : null} />
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S4 · LEVEL-1 «Профиль героя»: R1 — свойство после текста (скрытые прогоны coins 80 и 5), R2 — объект меча целиком ────────
const S4_R1 = (l) => [heroLet(l, 50), 'console.log("' + O('coins', l) + '" + ¤);'];
const S4_R2 = () => ['let sword = ¤;', cLog('sword.name + ": " + sword.power')];
const S4_SETS = [50, 80, 5];
const swordWant = (l) => O('swordName', l) + ': 7';
function s4r1(v, l) {
  const M = C.s4.rounds[0].msgs;
  if (!v) return { m: M.empty };
  const code = S4_R1(l).map((x) => x.replace('¤', () => v));
  if (hasCyr(v)) return { m: jssCm('s4').cyr, code };
  const U = unQ(v);
  const runs = S4_SETS.map((n) => Object.assign({ n }, runLn(code, 0, heroLet(l, n))));
  const rows = runs.map((x) => ({ v: String(x.n), want: O('coins', l) + x.n, ok: !x.e && sameLines(x.logs, [O('coins', l) + x.n]), got: x.e ? UI.err[l] : x.logs.join(' · ') || '—' }));
  const vis = runs[0];
  const mk = (m, tbl) => (tbl ? { m, code: vis.code, rows } : { m, code: vis.code });
  if (rows.every((x) => x.ok)) return mk(null, true);
  if (nameIn(v, 'console')) return mk(M.whole);
  if (v.toLowerCase().indexOf(O('coins', l).trim().toLowerCase()) >= 0) return mk(M.dupText);
  if (/\d/.test(v) && !/[A-Za-z]/.test(v)) return mk(M.byHand, true);
  if (quoted(v)) return mk(M.literal);
  if (/hero\s*\.\s*coins\s*\(/.test(U)) return mk(M.call);
  if (bareName(v, 'coins')) return mk(M.noObj);
  if (v === 'hero') return mk(M.wholeObj);
  if (/hero\s*\[\s*\d/.test(U)) return mk(M.idx);
  const pm = /^hero\s*\.\s*([A-Za-z_$][\w$]*)$/.exec(v);
  if (pm && !vis.e && pm[1] !== 'coins') {
    if (pm[1] === 'name' || pm[1] === 'lives') return mk(M.wrongKey);
    if (vis.logs[0] === O('coins', l) + 'undefined') return mk(likeWord(pm[1], 'coins') ? M.typoKey : M.noProp);
  }
  if (isSyn(vis.e)) return mk(M.syntax);
  if (isRef(vis.e) && callName(v, vis.e)) return mk(M.other);
  if (isRef(vis.e)) { const rn = refName(vis.e); return mk(rn && (rn === 'hero' || likeWord(rn, 'hero')) ? M.name : M.name2); }
  if (runs.some((x) => x.e)) return mk(M.other);
  if (rows[0].ok) return mk(M.hidden, true);
  return mk(M.other);
}
function s4r2(v, l) {
  const M = C.s4.rounds[1].msgs;
  if (!v) return { m: M.empty };
  const code = S4_R2().map((x) => x.replace('¤', () => v));
  const U = unQ(v);
  const r = runLn(code, null);
  const mk = (m) => ({ m, code: r.code });
  // незакрытая кавычка — раньше русских букв: кириллица внутри кавычки без пары не «вне кавычек»
  if (openQuote(v)) return mk(/\w'\w/.test(v) && /:\s*'/.test(v) ? M.apos : M.noEndQuote);
  if (hasCyr(v)) return { m: jssCm('s4').cyr, code };
  if (!r.e && sameLines(r.logs, [swordWant(l)])) {
    const o0 = objAt(r.tr, 1, 'sword');
    return mk(o0 && typeof o0.power !== 'number' ? M.strNum : null);
  }
  if (nameIn(v, 'let') || nameIn(v, 'console')) return mk(M.whole2);
  if (v[0] === '[') return mk(M.arrNot);
  if (v[0] === '(') return mk(M.round);
  if (v[0] !== '{') return mk(M.noCurly);
  if (v[v.length - 1] !== '}') return mk(M.noClose);
  if (SINGLE_EQ.test(U)) return mk(M.eqNot);
  if (/;/.test(U)) return mk(M.semiNot);
  if (isSyn(r.e)) return mk(missingComma(v) ? M.comma : M.syntax);
  if (notDef(r.e) && !callName(v, r.e)) return mk(M.noQuote);
  if (r.e) return mk(M.other);
  const o = objAt(r.tr, 1, 'sword');
  if (!hasKey(o, 'name') || !hasKey(o, 'power')) return mk(M.keyMiss);
  return mk(M.val);
}
const S4_CFG = { type: 'obj-read-make', rounds: [
  { base: S4_R1, at: 1, max: 40, ready: 3, keys: ['.', '(', ')', '"', '+'], check: s4r1, col: lit('hero.coins'), done: (l) => { const r = s4r1('hero.coins', l); return { code: r.code, rows: r.rows }; } },
  { base: S4_R2, at: 0, max: 70, ready: 5, keys: ['{', '}', ':', ',', '"'], check: s4r2, done: (l) => { const r = s4r2('{ name: "' + O('swordName', l) + '", power: 7 }', l); return { code: r.code, rows: null }; } }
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
  const ty = useTagTyping({ max: 70 });
  const TR = c.rounds[r];
  const CR = cfg.rounds[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const dn = solved ? cfg.rounds[last].done(lang) : null;
  const [shown, setShown] = useState(dn ? dn.code : null);
  const [rows, setRows] = useState(dn ? dn.rows || null : null);
  const [tr, setTr] = useState(dn ? jsTrace(dn.code) : null);
  const [runN, setRunN] = useState(0);
  const A = useRun(tr, runN, 460);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0, hiddenFail: false });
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
      rs.current = { tries: 0, misses: 0, hiddenFail: false };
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
    if (res.m) {
      rs.current.misses += 1;
      if (res.rows && res.rows.some((x) => !x.ok)) rs.current.hiddenFail = true;
      missN(T, res.m, sayNow); return;
    }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0, hiddenFail: rs.current.hiddenFail };
    if (r < last) { sfx('ok', true); sayNow(TR.right, 'smile'); setWaitNext(true); return; }
    sfx('win', true); put({ done: true });
    log(T.logRec(id, cfg.type, Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, hiddenFail: stat.current.some((x) => x && x.hiddenFail) }, helpOf(hm, third.current, stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0)))));
    sayNow(c.ok, 'cheer');
  };
  const baseL = CR.base(lang);
  const code = shown || baseL;
  // хвост строки после поля («);», «;») держится вместе с полем; если места мало, поле с хвостом уходит на вторую строку
  const [tplA, tplB] = baseL[CR.at].split('¤');
  const gapNode = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, CR.max, led, r === 1);
  const gapWrap = tplB && tplB.trim() ? <span key="gw" className="j10-gw">{gapNode}{React.Children.toArray(jsParts(tplB.trim()))}</span> : gapNode;
  const all = fnLines(code, tr ? A : null, tr).map((x, i) => (
    i === CR.at && !okR ? gapLine('l' + i, tplA + '¤', gapWrap, { cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) }) : x));
  const mem0 = CR.at > 0 ? memAfter(baseL.slice(0, CR.at)) : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-gap j9 j9m j9-s3 j12-gap j12-r' + r}>
          <div className="kz-col">
            <span className="j1-dots">{cfg.rounds.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            <div className="j5-rule">{pick(TR.goal)}</div>
            <KzCode key={r} lines={all} cls="kz-code-sm j1-js j1-num" />
            {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            {rows ? <RunTable rows={rows} col={CR.col} cls="j9-tbl2" /> : null}
            {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
          </div>
          <div className="kz-col"><ObjSide A={tr ? A : null} mem={mem0} code={code} tr={tr} /></div>
        </div>
        {!okR ? <KeyRow keys={CR.keys} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= CR.ready} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}
const S4 = ({ p }) => <GapRounds p={p} id="s4" cfg={S4_CFG} />;
// nameIn — слово вне кавычек (без учёта точки): для console, let, for
const nameIn = (txt, n) => new RegExp('(^|[^\\w$.])' + reEsc(String(n)) + '(?![\\w$])').test(unQ(txt));

// ── S6 · LEVEL-2 «Покупка в лавке»: строка hero.coins -= potion.price по кусочкам; причины по месту; скрытые прогоны ──────
const S6_TOK = [
  { id: 'hc', t: 'hero.coins' }, { id: 'me', t: '-=' }, { id: 'pp', t: 'potion.price' },
  { id: 'co', t: 'coins' }, { id: 'he', t: 'hero' }, { id: 'po', t: 'potion' }, { id: 'hp', t: 'hero.price' },
  { id: 'eq', t: '=' }, { id: 'mi', t: '-' }, { id: 'tw', t: '20' }
];
const S6_EXP = ['hc', 'me', 'pp'];
const S6_N = 3;
const s6Fits = (k0, id) => S6_EXP[k0] === id;
function s6Miss(k0, id) {
  const M = C.s6.msgs;
  if (k0 === 0) return id === 'co' ? M.noObj : id === 'pp' || id === 'po' ? M.swap : id === 'he' ? M.wholeObj : id === 'hp' ? M.noKey : M.p1;
  if (k0 === 1) return id === 'eq' ? M.set : id === 'mi' ? M.minusOnly : M.p2;
  return id === 'tw' ? M.handNum : id === 'hp' ? M.noKey3 : id === 'po' ? M.wholeObj3 : id === 'co' ? M.noObj : M.p3;
}
const s6Code = (l, line, coins, price) => [
  'let hero = { name: "' + O('kodi', l) + '", coins: ' + coins + ' };',
  'let potion = { name: "' + O('potionName', l) + '", price: ' + price + ' };',
  line,
  cLog('"' + O('coins', l) + '" + hero.coins')
];
const S6_HID = [[35, 50], [20, 100]]; // [цена, монеты]
function S6({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [placed, setPlaced] = useState(solved ? S6_EXP.slice() : []);
  const k = placed.length;
  const [order] = useState(() => shuffled(S6_TOK.length));
  const [bad, setBad] = useState(null);
  const [ledK, setLedK] = useState(null);
  const [exK, setExK] = useState(null);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const posMiss = useRef([0, 0, 0]);
  const litUsed = useRef(false), third = useRef(false);
  const [fin, setFin] = useState(solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || fin, spoken);
  const tokText = (id) => S6_TOK.find((x) => x.id === id).t;
  const lineOf = (ids) => ids.map(tokText).join(' ') + ';';
  const fullCode = (ids) => s6Code(lang, lineOf(ids), 50, 20);
  const [tr, setTr] = useState(solved ? jsTrace(fullCode(S6_EXP)) : null);
  const [rows, setRows] = useState(null);
  const [runN, setRunN] = useState(0);
  const A = useRun(tr, runN, 460);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const hidRows = (ids) => [[20, 50]].concat(S6_HID).map((pc) => {
    const rr = runLn(s6Code(lang, lineOf(ids), pc[1], pc[0]), null);
    const want = O('coins', lang) + (pc[1] - pc[0]);
    return { v: pc[0] + ' · ' + pc[1], want: want, ok: !rr.e && sameLines(rr.logs, [want]), got: rr.e ? UI.err[lang] : rr.logs.join(' · ') || '—' };
  });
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
        setRows(hidRows(np));
        put({ done: true });
        const misses = posMiss.current.reduce((a, x) => a + x, 0);
        log(T.logRec('s6', 'build-obj', Object.assign({ correct: !litUsed.current && !third.current, depth: hm.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current }, helpOf(hm, third.current || litUsed.current, misses))));
        sfx('win', true); sayNow(c.ok, 'cheer'); setFin(true);
      }, runMsAt(t1, 460) + 300);
    }
  };
  const done = k >= S6_N;
  let lines;
  if (done) {
    lines = fnLines(fullCode(placed), A, tr);
  } else {
    const head = placed.map(tokText).join(' ');
    const parts = (placed.length ? jsParts(head) : []).concat([placed.length ? ' ' : null, <span key="sl" className="j7-slot j9-tokslot is-now" aria-hidden="true" />, frag('sc', jsParts(';'))]).filter((x) => x != null);
    lines = fnLines(s6Code(lang, '', 50, 20), null, null, () => ({ cls: ' j2-dim' }));
    lines[2] = codeLine('l2', parts, { d: 0, cls: 'is-hl j1-line' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-build j9 j9m j9-s6 j12-s6' + (done ? '' : ' is-part')}>
          <div className="kz-col">
            {!done ? <div className="j5-rule">{pick(c.goal)}</div> : null}
            <KzCode key={done ? 'full' : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {done && tr ? <Hisob code={fullCode(placed)} tr={tr} A={A} /> : null}
            {rows ? <RunTable rows={rows} col={lit('potion.price · hero.coins')} cls="j9-tbl2" /> : null}
            {showEx ? <HelpCode code={pick(c.example)} /> : null}
            {!done ? (
              <div className="j7-cards" translate="no">
                {order.map((ix) => {
                  const tk = S6_TOK[ix];
                  const used = placed.indexOf(tk.id) >= 0;
                  const ledB = ledK === k && s6Fits(k, tk.id);
                  return (
                    <button key={tk.id} type="button" data-v={'c' + tk.id} disabled={!canTap || used} onClick={() => tap(tk.id)}
                      className={'j7-card' + (used ? ' is-used' : '') + (bad === tk.id ? ' is-bad' : '') + (ledB ? ' is-led' : '')}>
                      <code>{jsParts(tk.t)}</code>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
          <div className="kz-col"><ObjSide A={tr ? A : null} mem={memAfter(s6Code(lang, '', 50, 20).slice(0, 2))} code={done ? fullCode(placed) : null} tr={tr} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S7 · CHECK «Найди и почини»: три поломки — нет запятой (красная), coins без hero (красная), объект переписан (тихая) ────
const S7_RD = [
  { code: byLang((l) => ['¤', cLog('hero.name + ": " + hero.coins')]), at: 0,
    bad: (l) => 'let hero = { name: "' + O('kodi', l) + '" lives: 3, coins: 50 };',
    fixes: [['ok', (l) => heroLet(l, 50)],
      ['semi', (l) => 'let hero = { name: "' + O('kodi', l) + '"; lives: 3, coins: 50 };'],
      ['eq', (l) => 'let hero = { name = "' + O('kodi', l) + '", lives: 3, coins: 50 };']],
    notes: { 1: 'below' } },
  { code: byLang((l) => [heroLet(l, 50), '¤', cLog('"' + O('coins', l) + '" + hero.coins')]), at: 1, sayKey: 'r2say',
    bad: () => 'coins += 10;',
    fixes: [['ok', () => 'hero.coins += 10;'], ['set', () => 'hero.coins = 10;'], ['case', () => 'hero.Coins += 10;']],
    notes: { 0: 'objOk', 2: 'belowRt' } },
  { code: byLang((l) => [heroLet(l, 50), '¤', cLog('hero.name + ": " + hero.coins')]), at: 1, sayKey: 'r3say',
    bad: () => 'hero = { coins: 60 };',
    fixes: [['ok', () => 'hero.coins = 60;'], ['cmp', () => 'hero.coins == 60;'], ['obj', () => 'hero.coins = { coins: 60 };']],
    notes: { 0: 'objOk', 2: 'msgOk' } }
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
  const baseL = pick(R.code);
  const code = baseL.map((x) => (x === '¤' ? (fix != null ? R.fixes[fix][1](lang) : R.bad(lang)) : x));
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
    log({ screenId: 's7', type: 'fix-obj', correct: !litUsed.current, firstTry: misses === 0, attempts: S7_RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3 && !litUsed.current && misses === 0, helped: hm.current > 0 || litUsed.current, litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: S7_RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
    const key = R.notes[i];
    say(TR[key] || c[key], 'think');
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
  const lines = fnLines(code, A, tr, (i) => ({
    cls: (i === R.at && found && !okR ? ' is-hl j6-picked' : '') + (okR && i === R.at ? ' is-found' : '') + (bad === i ? ' is-bad' : '') + (lad.lv >= 3 && !found && !okR && i === R.at ? ' is-hl' : ''),
    onTap: canTap && !solved && !okR ? () => tapLine(i) : null, disabled: !canTap
  }));
  const ask = found && !okR ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <div className="kz-scene j1-scene j1-pair j7-fix j9 j9m j9-fix j12-fix">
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
          <div className="kz-col"><ObjSide A={A} mem={[]} code={code} tr={tr} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S8 · TRANSFER «Свой объект»: три поля (объект, изменить число, новое свойство); три карточки; чек-лист; скрытый прогон ──
const S8_CARDS = [
  { A: 'pet', K: 'age', d: 1, k0: 5, k1: 9 },
  { A: 'car', K: 'speed', d: 10, k0: 40, k1: 70 },
  { A: 'player', K: 'goals', d: 1, k0: 2, k1: 6 }
];
const s8Code = (A, K, v1, v2, v3) => ['let ' + A + ' = ' + v1 + ';', v2 + ';', v3 + ';', cLog(A + '.name + ": " + ' + A + '.' + K), cLog(A)];
const S8_EX = ['let book = { title: "{t}", pages: 40 };', 'book.pages += 10;', 'book.read = true;'];
const sameKeys = (a, b) => hasKey(a, '') === hasKey(b, '') && Object.keys(a).length === Object.keys(b).length && Object.keys(a).every((k) => hasKey(b, k));
const newKeysOf = (o2, o3) => Object.keys(o3).filter((k) => !hasKey(o2, k));
const keepsAll = (from, to, except) => Object.keys(from).every((k) => k === except || (hasKey(to, k) && to[k] === from[k]));
function s8Eval(code, A, K, d, ln1) {
  const cd = ln1 == null ? code : code.map((x, i) => (i === 0 ? ln1 : x));
  const tr = jsTrace(cd);
  const o1 = objAt(tr, 1, A), o2 = objAt(tr, 2, A), o3 = objAt(tr, 3, A);
  const nk = o2 && o3 ? newKeysOf(o2, o3) : [];
  const flags = {
    a: !!o1 && typeof o1.name === 'string' && typeof o1[K] === 'number',
    b: !!o1 && !!o2 && typeof o1[K] === 'number' && o2[K] === o1[K] + d && sameKeys(o1, o2) && keepsAll(o1, o2, K),
    c: !!o2 && !!o3 && nk.length > 0 && nk.every((k) => o3[k] !== undefined) && keepsAll(o2, o3, null)
  };
  const e = errOf(tr);
  const logs = jsLogs(tr.items);
  return { tr, e, logs, o1, o2, o3, nk, flags, ok: !e && flags.a && flags.b && flags.c, d: !e && !logs.some((x) => /undefined/.test(x)) };
}
function s8Check(card, v1, v2, v3, l) {
  const M = C.s8.msgs;
  const { A, K, d } = S8_CARDS[card];
  v1 = String(v1 || '').replace(/[\s;]+$/, '');
  if (!v1) return { m: M.empty1 };
  if (!v2) return { m: M.empty2 };
  if (!v3) return { m: M.empty3 };
  const code = s8Code(A, K, v1, v2, v3);
  const flags = {};
  const res = (m, ex) => Object.assign({ m, code, flags, rows: null }, ex || {});
  // незакрытая кавычка в любом поле — раньше русских букв (кириллица внутри кавычки без пары не «вне кавычек»)
  const qs = [[v1, /:\s*'/], [v2, /=\s*'/], [v3, /=\s*'/]];
  for (let qi = 0; qi < qs.length; qi += 1) if (openQuote(qs[qi][0])) return res(/\w'\w/.test(qs[qi][0]) && qs[qi][1].test(qs[qi][0]) ? M.apos : M.noEndQuote);
  if (hasCyr(v1) || hasCyr(v2) || hasCyr(v3)) return { m: jssCm('s8').cyr };
  if (/^(let|const|var)\b/.test(v1)) return res(M.whole1);
  const U1 = unQ(v1);
  if (v1[0] === '[') return res(M.arrNot);
  if (v1[0] === '(') return res(M.round);
  if (v1[0] !== '{') return res(M.noCurly);
  if (v1[v1.length - 1] !== '}') return res(M.noClose);
  if (SINGLE_EQ.test(U1)) return res(M.eqNot);
  if (/;/.test(U1)) return res(M.semiNot);
  if (/^(let|const|var)\b/.test(v2) || /^(let|const|var)\b/.test(v3)) return res(M.newBox);
  const reW = new RegExp('^' + A + '\\s*=(?!=)\\s*\\{');
  const reW2 = new RegExp('^' + A + '\\s*(\\+\\+|--|[-+*/]?=(?!=))');
  if (reW.test(v2) || reW.test(v3)) return res(M.rewrite);
  if (reW2.test(v2) || reW2.test(v3)) return res(M.rewrite2);
  if (bareName(v2, K) || bareName(v3, K)) return res(M.noObj);
  // скрытый прогон: объект с name и числом K; число не совпадает с тем, что у ученика
  const vis = s8Eval(code, A, K, d);
  const k0 = vis.o1 && vis.o1[K] === S8_CARDS[card].k0 ? S8_CARDS[card].k1 : S8_CARDS[card].k0;
  const hid = s8Eval(code, A, K, d, 'let ' + A + ' = { name: "P", ' + K + ': ' + k0 + ' };');
  Object.assign(flags, { a: vis.flags.a && hid.flags.a, b: vis.flags.b && hid.flags.b, c: vis.flags.c && hid.flags.c, d: vis.d && hid.d });
  if (vis.ok && hid.ok) { flags.ok = true; return res(null, { vis }); }
  const e = vis.e;
  const asLine = (x) => (x && x.line) || 0;
  if (isSyn(e)) {
    if (asLine(e) === 1) {
      if (/\w'\w/.test(v1) && /:\s*'/.test(v1)) return res(M.apos);
      if (openQuote(v1)) return res(M.noEndQuote);
      return res(missingComma(v1) ? M.comma : M.syntax1);
    }
    return res(M.syntax);
  }
  if (isRef(e)) {
    if (asLine(e) === 1) return res(notDef(e) && !callName(v1, e) ? M.noQuote : M.other);
    if (notDef(e)) {
      const n = refName(e);
      const t = unQ(asLine(e) === 2 ? v2 : v3);
      if (n && new RegExp('(^|[^\\w$.])' + reEsc(n) + '\\s*\\.').test(t)) return res(M.objName);
      if (n && new RegExp('(^|[^\\w$.])' + reEsc(n) + '\\s*\\(').test(t)) return res(M.other);
      return res(M.noQuote);
    }
    return res(M.other);
  }
  if (isTyp(e) && / is not a function/.test(e.text) && asLine(e) >= 2) return res(M.call);
  if (e) return res(M.other);
  if (!vis.flags.a) return res(vis.o1 && typeof vis.o1.name === 'string' ? M.needNum : M.needName);
  const o1 = vis.o1, o2 = vis.o2, o3 = vis.o3;
  if (!o2 || !o3) return res(M.other);
  if (o2[K] === o1[K]) return res(newKeysOf(o1, o2).some((k) => likeWord(k, K)) ? M.typoNum : M.noChange);
  if (o2[K] !== o1[K] + d) return res(typeof o2[K] === 'number' ? M.wrongStep : M.other);
  if (!vis.flags.b) return res(M.other);
  if (!vis.nk.length) return res(M.noNew);
  if (vis.nk.some((k) => o3[k] === undefined)) return res(M.newUnd);
  if (!vis.flags.c) return res(M.other);
  if (vis.ok && !hid.ok) {
    const hm = new RegExp('^' + A + '\\s*\\.\\s*' + K + '\\s*=\\s*\\d+\\s*$').test(v2);
    return res(hm ? M.handNum : M.hidden, { hidden: true });
  }
  return res(M.other);
}
function S8({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s8;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j12Prog') : null;
  const ty1 = useTagTyping({ max: 90 });
  const ty2 = useTagTyping({ max: 60 });
  const ty3 = useTagTyping({ max: 60 });
  const tys = [null, ty1, ty2, ty3];
  const [act, setAct] = useState(1);
  const [kind, setKind] = useState(pr0 ? pr0.card : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const prog0 = pr0 ? s8Code(S8_CARDS[pr0.card].A, S8_CARDS[pr0.card].K, pr0.v1, pr0.v2, pr0.v3) : null;
  const [shown, setShown] = useState(prog0);
  const [tr, setTr] = useState(prog0 ? jsTrace(prog0) : null);
  const [runN, setRunN] = useState(0);
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [rows, setRows] = useState(null);
  const third = useRef(false);
  const hiddenFail = useRef(false);
  const A = useRun(tr, runN, 460);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const led3 = useIdleLed(canTap && !ok && !!ty1.val && !!ty2.val && !ty3.val, 0);
  const leds = [null, led1, led2, led3];
  const { A: nm, K, d } = S8_CARDS[kind];
  const pickKind = (i) => {
    if (ok || !canTap || i === kind) return;
    sfx('tap', true);
    const was = S8_CARDS[kind], now = S8_CARDS[i];
    const swap = (s) => s.replace(new RegExp('(^|[^\\w$])' + was.A + '(?![\\w$])', 'g'), '$1' + now.A).replace(new RegExp('(^|[^\\w$])' + was.K + '(?![\\w$])', 'g'), '$1' + now.K);
    [ty1, ty2, ty3].forEach((t) => { if (t.val) t.setVal(swap(t.val)); });
    setKind(i); setShown(null); setTr(null); T.setMsg(null); setFlags(null); setRows(null);
  };
  const run = () => {
    if (!canTap || ok) return;
    const v1 = stripSemi(ty1.val), v2 = stripSemi(ty2.val), v3 = stripSemi(ty3.val);
    const res = s8Check(kind, v1, v2, v3, lang);
    setFlags(res.flags || null);
    setRows(res.hidden && res.rows ? res.rows : null);
    if (res.code) { setShown(res.code); setTr(jsTrace(res.code)); setRunN((x) => x + 1); }
    if (res.m) {
      if (res.hidden) hiddenFail.current = true;
      missN(T, res.m, sayNow); return;
    }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true);
    store.set('j12Prog', { card: kind, v1: v1, v2: v2, v3: v3 });
    put({ done: true });
    log(T.logRec('s8', 'own-obj', Object.assign({ correct: !third.current, card: kind, hiddenFail: hiddenFail.current, code: s8Code(nm, K, v1, v2, v3).join('\n') }, helpOf(hm, third.current, misses))));
    sayNow(c.ok, 'cheer');
  };
  const code = shown || s8Code(nm, K, '¤1', '¤2', '¤3');
  const ph = [null, c.ph1, c.ph2, c.ph3];
  const gapF = (j) => (
    <span key={'g' + j} className={'kz-gap c1-slot j1-wide' + (leds[j] ? ' kz-gap-led' : '')}>
      <InlineInput value={tys[j].val} onChange={(x) => { tys[j].setVal(x); T.setMsg(null); }} inputRef={tys[j].inputRef} onEnter={run}
        placeholder={ph[j]} label={ph[j]} max={j === 1 ? 90 : 60} onFocus={() => setAct(j)} />
    </span>
  );
  const semi = (key) => <span key={key} className="j1-punc">;</span>;
  const all = fnLines(code, tr ? A : null, tr).map((x, i) => {
    if (ok) return x;
    const o = { d: 0, cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) };
    if (i === 0) return codeLine('l0', kp(jsParts('let ' + nm + ' ='), 'a').concat([' ', gapF(1), semi('s0')]), o);
    if (i === 1) return codeLine('l1', [gapF(2), semi('s1')], o);
    if (i === 2) return codeLine('l2', [gapF(3), semi('s2')], o);
    return x;
  });
  const exLines = S8_EX.map((x) => x.replace('{t}', O('tale', lang))).join('\n');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-own j9 j9m j9-own j12-own' + (tr ? '' : ' is-norun')}>
          <div className="kz-col">
            <div className="j7-evs" translate="no">
              {S8_CARDS.map((x, i) => (
                <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickKind(i)} className={'j7-ev' + (kind === i ? ' is-on' : '')}>{pick(c.cards[i])}</button>
              ))}
            </div>
            <div className="j5-rule">{pick(c.goals[kind])}</div>
            <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
            <KzCode key={'k' + kind} lines={all} cls="kz-code-sm j1-js j1-num" />
            {rows && !ok ? <RunTable rows={rows} col={lit(nm + '.' + K)} cls="j9-tbl2" /> : null}
            {!ok && T.lad.lv >= 3 ? <HelpCode code={exLines} /> : null}
          </div>
          <div className="kz-col"><ObjSide A={tr ? A : null} mem={[]} code={code} tr={tr} /></div>
        </div>
        {!ok ? <KeyRow keys={act === 1 ? ['{', '}', ':', ',', '"'] : ['.', '+', '-', '=', '"']} ty={tys[act]} canTap={canTap} onCheck={run} ready={ty1.val.trim().length >= 3 && !!ty2.val.trim() && !!ty3.val.trim()} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E1 · ACHIEVEMENT: объект ученика по шагам (мигает число, новое свойство въезжает в конец); плашки; следующий урок ───
const E1_ROLES = { obj: '#7C3AED', dot: '#FA4F28', set: '#0FA38E', add: '#B45309' };
function j12Prog(store, lang) {
  const pr = store.get('j12Prog');
  if (pr) { const cd = S8_CARDS[pr.card]; return { prog: s8Code(cd.A, cd.K, pr.v1, pr.v2, pr.v3), mine: true }; }
  const v1 = '{ name: "' + O('petName', lang) + '", age: 3 }';
  return { prog: s8Code('pet', 'age', v1, 'pet.age += 1', 'pet.color = "' + O('white', lang) + '"'), mine: false };
}
function E1({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e1;
  const store = useStore();
  const base = j12Prog(store, lang);
  // ownKodi — вариант строки own для запасной программы: в озвучку идёт либо одна, либо другая
  const kodiText = (c.say.find((x) => x.k === 'ownKodi') || {}).text;
  const say0 = c.say.filter((x) => x.k !== 'ownKodi').map((x) => (x.k === 'own' && !base.mine ? { k: x.k, text: kodiText } : x));
  const [speaker, , spoken] = useVoice(say0.map((x, i) => ({ text: x.text, pose: i === say0.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (say0.find((x) => x.text === speaker.text) || {}).k || null;
  const prog = base.prog;
  const tr = useMemo(() => jsTrace(prog), [prog.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useRun(tr, 0);
  const lines = fnLines(prog, A, tr);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' ? ' is-on' : '')}><KzCode lines={lines} cls="kz-code-sm j1-js j1-num" /></div>
            <ObjSide A={A} mem={[]} code={prog} tr={tr} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E1_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'dot') ? ' is-on' : '')} style={{ '--jc': E1_ROLES[k] }}>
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
  { id: 's2', code: 'SHOW', Comp: ({ p }) => <ObjShow p={p} id="s2" d={S2_D} /> },
  { id: 's3', code: 'PREDICT', Comp: S3 },
  { id: 's4', code: 'LEVEL-1', Comp: S4 },
  { id: 's5', code: 'SHOW', Comp: ({ p }) => <ObjShow p={p} id="s5" d={S5_D} /> },
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'CHECK', Comp: S7 },
  { id: 's8', code: 'TRANSFER', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
const lessonArtifact = (store) => { const pr = store.get('j12Prog'); return pr ? { type: 'js-object', code: s8Code(S8_CARDS[pr.card].A, S8_CARDS[pr.card].K, pr.v1, pr.v2, pr.v3).join('\n') } : null; };
