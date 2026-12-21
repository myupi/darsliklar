// =============================================================================
// ДАННЫЕ И ЭКРАНЫ УРОКА 17 «length и последний элемент» (решение docs/resheniya-js/urok-17/01 → 02 → 03; 03 главнее).
// Движок — tools/jsengine (массив ячейками, подпись «length: N» рядом с ячейками, читаемое горит: ячейка — `reads` с индексом,
// подпись — `reads` с i: 'len'; ряд счёта над ячейками — `count`; ячейка-призрак за краем). Основа экранов — Урок 16
// (tools/js9/j9.data.jsx): показ фазами, Predict с мини-консолями и близнецами, сборка по кусочкам, «найди и почини»,
// своё задание с чек-листом; раунды «впиши» с таблицами прогонов — Урок 15 (j8b). Во всех полях сначала проверяется
// успех (все прогоны), потом причины по порядку решения 03, п. 3. Тексты — C, OUT, UI в j9b.src.jsx и texts-файлах.
// =============================================================================
Object.assign(JE_UI, { len: UI.lenLabel, arrType: UI.arrType });

// ── Общее ──────────────────────────────────────────────────────────────────────
const cLog = (expr) => 'console.log(' + expr + ');';
const O = (k, l) => jssOutL(k, l);
const errOf = (tr) => jsErr(tr.items);
const isRef = (e) => !!e && /ReferenceError/.test(e.text);
const isSyn = (e) => !!e && /SyntaxError/.test(e.text);
const refName = (e) => { const m = e && /ReferenceError: ([\w$]+) is not defined/.exec(e.text); return m ? m[1] : null; };
const reEsc = (x) => x.replace(/[$]/g, '\\$');
const stripSemi = (x) => JS_Q(x).trim().replace(/;\s*$/, '').trim();
const unQ = (v) => v.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, '""');
function lev(a, b) {
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, (x, i) => [i].concat(Array(n).fill(0)));
  for (let j = 1; j <= n; j += 1) d[0][j] = j;
  for (let i = 1; i <= m; i += 1) for (let j = 1; j <= n; j += 1) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
const likeLength = (w) => w !== 'length' && (w.toLowerCase() === 'length' || lev(w.toLowerCase(), 'length') <= 2);
// Прогон кода с заменённой строкой: код, трасса, ошибка, строки консоли.
function runLn(code, idx, line) {
  const cd = code.slice();
  if (idx != null) cd[idx] = line;
  const tr = jsTrace(cd);
  return { code: cd, tr, e: errOf(tr), logs: jsLogs(tr.items) };
}
// «Память» после первых строк кода (без запуска всей программы).
const memAfter = (code) => { const t = jsTrace(code); const s = t.steps || []; return s.length ? s[s.length - 1].mem || [] : []; };
// Массив коробки name в «Памяти» после запуска — или null.
function arrOfRun(tr, name) {
  const st = (tr && tr.steps) || [];
  for (let j = st.length - 1; j >= 0; j -= 1) {
    const b = (st[j].mem || []).find((x) => x.name === name && !x.fr && Array.isArray(x.val));
    if (b) return b.val;
  }
  return null;
}
const shV = (x) => (x === undefined ? 'undefined' : String(x));
const arrLit = (l, keys) => '[' + keys.map((k) => '"' + O(k, l) + '"').join(', ') + ']';
// Сумки: вещи по ключам OUT (на языке урока)
const BAG2 = ['sword', 'shield'];
const BAG3 = ['sword', 'shield', 'potion'];
const BAG4 = ['sword', 'shield', 'potion', 'key'];
const BAG5 = ['sword', 'shield', 'potion', 'key', 'map'];
const BAG6 = ['apple', 'sword', 'shield', 'potion', 'key', 'map'];
const BAG7 = ['apple', 'ruby', 'sword', 'shield', 'potion', 'key', 'map'];
const LVL3 = ['desert', 'river', 'castle'];
const LVL5 = ['desert', 'river', 'castle', 'volcano', 'island'];
const LVL1 = ['desert'];
const bagLet = (l, keys, name) => 'let ' + (name || 'inv') + ' = ' + arrLit(l, keys) + ';';
const invLet = (l) => bagLet(l, BAG4);
const lastOf = (keys, l) => O(keys[keys.length - 1], l);

// ── Что читает строка: подпись length (i: 'len') и ячейка по индексу (в том числе inv[inv.length - 1]) ───────────────
const J9_LEN = /(^|[^\w$.])([A-Za-z_$][\w$]*)\s*\.\s*length(?![\w$]|\s*\()/g;
const J9_BR = /(^|[^\w$.])([A-Za-z_$][\w$]*)\[([^\[\]]+)\]/g;
function readsAt(code, tr, k) {
  const st = tr && tr.steps && tr.steps[k - 1];
  if (!st) return [];
  const text = unQ(String(code[st.line - 1] || ''));
  const arrOf = (n) => { const b = (st.mem || []).find((x) => x.name === n && !x.fr && Array.isArray(x.val)); return b ? b.val : null; };
  const out = [];
  let m;
  const r1 = new RegExp(J9_LEN.source, 'g');
  while ((m = r1.exec(text))) if (arrOf(m[2])) out.push({ name: m[2], i: 'len' });
  const r2 = new RegExp(J9_BR.source, 'g');
  while ((m = r2.exec(text))) {
    const a = arrOf(m[2]);
    if (!a) continue;
    const num = m[3].trim().replace(/([A-Za-z_$][\w$]*)\s*\.\s*length/g, (s, n) => { const b = arrOf(n); return b ? String(b.length) : 'NaN'; });
    if (!/^[\d\s+\-*()]+$/.test(num)) continue;
    let v;
    try { v = calcJ9b(num); } catch (e) { continue; }
    if (typeof v === 'number' && isFinite(v) && v >= 0 && v === Math.floor(v)) out.push({ name: m[2], i: v });
  }
  return out;
}
const frag = (k, x) => <React.Fragment key={k}>{x}</React.Fragment>;
// Строка кода: число в квадратных скобках и слово length после точки горят (j9-rd) — как ячейка и подпись в «Памяти».
function rdParts(text) {
  const spans = [];
  let m;
  const rn = /(^|[^\w$.])([A-Za-z_$][\w$]*)\[\s*(-?\d+(?:\.\d+)?)\s*\]/g;
  while ((m = rn.exec(text))) { const br = m.index + m[1].length + m[2].length; const a = text.indexOf(m[3], br); spans.push([a, a + m[3].length]); }
  const rl = /\.\s*(length)(?![\w$]|\s*\()/g;
  while ((m = rl.exec(text))) { const a = m.index + m[0].indexOf('length'); spans.push([a, a + 6]); }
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
// Третья ступень S2: над каждым элементом литерала — счёт 1, 2, 3… (серый) и индекс 0, 1, 2… (оранжевый); последний горит.
function elemParts(text, hi) {
  const m = /^(.*?=\s*\[)(.*)(\];?)$/.exec(text.trim());
  if (!m) return jsParts(text.trim());
  const items = splitTop(m[2]);
  const out = [frag('h', jsParts(m[1]))];
  items.forEach((it, i) => {
    out.push(<span key={'e' + i} className="j9-el has-cnt"><i className={'j9-cnt' + (i === hi ? ' is-rd' : '')} aria-hidden="true">{i + 1}</i><i className={'j9-eln is-idx' + (i === hi ? ' is-rd' : '')} aria-hidden="true">{i}</i>{jsParts(it.trim())}</span>);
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
// Правая колонка: «Память» (читаемая ячейка и подпись горят, индекс за краем — ячейка-призрак) и консоль.
function J9Side({ A, mem, items, code, tr, count }) {
  const reads = A && code && tr && A.k ? readsAt(code, tr, A.k) : null;
  const m = A && A.mem && A.mem.length ? A.mem : (mem || []);
  return (
    <div className="j2-side">
      <JsMem mem={m} reads={reads} count={count} />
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
const numWordOf = (n) => (UI.numWord[n] || L3(String(n), String(n), String(n)));

// ── H2 · HOOK «Угадай, что выведет код»: любой ответ засчитан, потом код выполняется по шагам ─────────────────────
const H2_CODE = byLang((l) => [invLet(l), cLog('inv.length'), cLog('inv[inv.length]')]);
const H2_OPTS = [
  ['4', IT('key')],
  ['3', IT('key')],
  ['4', 'undefined'],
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
        <div className={'kz-scene j1-scene j1-pair j1-predict j7-pred j9 j9-pred' + (ch != null ? ' j9m' : '')}>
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
          <div className="kz-col"><J9Side A={ch != null ? A : null} mem={[]} code={code} tr={tr} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S1, S4 · SHOW: показ фазами (код, остановки, реплики steps), читаемая ячейка/подпись, «Hisob»; у S4 — таблица ────
// Таблица S4: сумки из 2, 4, 5, 6 вещей × `inv[3]` и `inv[inv.length - 1]`; красным — ответ не последняя вещь.
const S4_BAGS = [BAG2, BAG4, BAG5, BAG6];
function lenTableRows(l) {
  return S4_BAGS.map((keys) => {
    const last = lastOf(keys, l);
    const a = runLn([bagLet(l, keys), cLog('inv[3]')], null);
    const b = runLn([bagLet(l, keys), cLog('inv[inv.length - 1]')], null);
    return { n: keys.length, a: a.logs[0], b: b.logs[0], okA: a.logs[0] === last, okB: b.logs[0] === last };
  });
}
function LenTable({ rows }) {
  const pick = usePick();
  return (
    <div className="j6-tbl j9-tbl" translate="no">
      <div className="j6-tbl-h"><span>{pick(UI.runBag)}</span><span>inv[3]</span><span>inv[inv.length - 1]</span></div>
      {rows.map((r, i) => (
        <div key={i} className="j6-tbl-r kz-a-drop" style={{ '--dl': (i * 0.08) + 's' }}>
          <b>{r.n}</b><span className={r.okA ? 'is-t' : 'is-f'}>{r.a}</span><span className={r.okB ? 'is-t' : 'is-f'}>{r.b}</span>
        </div>
      ))}
    </div>
  );
}
function ArrShow({ p, id, d }) {
  const pick = usePick();
  const lang = useLang();
  const c = C[id];
  const phases = d.phases;
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const codes = phases.map((ph) => pick(ph.code));
  const trs = useMemo(() => codes.map((cd) => jsTrace(cd)), [codes.map((x) => x.join('|')).join('#')]); // eslint-disable-line react-hooks/exhaustive-deps
  const last = phases.length - 1;
  const [ph, setPh] = useState(solved ? last : 0);
  const [k, setK] = useState(solved ? 99 : 0);
  const [tbl, setTbl] = useState(!!(solved && d.table));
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
      if (pl.tbl === j) { steps.push({ act: () => { sfx('pop', true); setTbl(true); } }); steps.push({ wait: 700 * ms }); }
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
  const rows = useMemo(() => (d.table ? lenTableRows(lang) : null), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className={'kz-scene j1-scene j1-pair j9 j9m j9-show' + (tbl ? ' has-tbl' : '')}>
          <div className="kz-col">
            {phases.length > 1 ? <span className="j5-runs">{phases.map((x, i) => <i key={i} className={i < ph ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(UI.runN)} {i + 1}</i>)}</span> : null}
            <KzCode key={ph} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {k ? <Hisob code={code} tr={trs[ph]} A={A} /> : null}
            {tbl && rows ? <LenTable rows={rows} /> : null}
          </div>
          <div className="kz-col"><J9Side A={k === 0 ? null : A} mem={[]} code={code} tr={trs[ph]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}
const BAG6_LET = (l) => bagLet(l, BAG6);
const S1_D = { phases: [
  { code: byLang((l) => [invLet(l), cLog('inv'), cLog('inv.length')]), stops: [1, 2, 3], poses: ['explain', 'point', 'smile'] },
  { code: byLang((l) => [BAG6_LET(l), cLog('inv'), cLog('inv.length')]), stops: [3], newAt: 0, poses: ['smile'] }
] };
const S4_D = { table: true, phases: [
  { code: byLang((l) => [bagLet(l, BAG5), cLog('"' + O('lastFound', l) + '" + inv[3]')]), stops: [2], poses: ['wonder'] },
  { code: byLang((l) => [bagLet(l, BAG5), cLog('"' + O('lastFound', l) + '" + inv[inv.length - 1]')]), stops: [2, 2, 2], tbl: 1, newAt: 1, poses: ['smile', 'explain', 'point'] }
] };

// ── S2 · PREDICT «Что выведет консоль?»: варианты — мини-консоли; R1 — разгадка; близнецы; причины — по варианту ───
const S2_ROUNDS = [
  { code: byLang((l) => [invLet(l), cLog('inv[inv.length - 1]')]), hi: 3, a: 2, keys: ['lenIsLast', 'edge', null, 'idx'],
    opts: [[IT('potion')], ['undefined'], [IT('key')], ['3']],
    twin: { code: byLang((l) => [bagLet(l, ['ruby', 'emerald', 'diamond'], 'gems'), cLog('gems[gems.length - 1]')]), hi: 2, a: 3, opts: [[IT('emerald')], ['undefined'], ['2'], [IT('diamond')]] } },
  { code: byLang((l) => [BAG6_LET(l), cLog('inv[inv.length - 1]')]), hi: 5, a: 0, keys: [null, 'same3', 'len', 'edge'],
    opts: [[IT('map')], [IT('potion')], ['6'], ['undefined']],
    twin: { code: byLang(() => ['let stars = [3, 7, 6, 9, 4];', cLog('stars[stars.length - 1]')]), hi: 4, a: 2, opts: [['5'], ['9'], ['4'], ['undefined']] } },
  { code: byLang((l) => [bagLet(l, BAG3), cLog('inv.length - 1')]), hi: 2, a: 1, keys: ['item', null, 'len', 'und'],
    opts: [[IT('potion')], ['2'], ['3'], ['undefined']],
    twin: { code: byLang(() => ['let prizes = [50, 20, 100, 70];', cLog('prizes.length - 1')]), hi: 3, a: 0, opts: [['3'], ['70'], ['4'], ['undefined']] } }
];
function S2({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s2;
  const log = useLog();
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => S2_ROUNDS.map((R, i) => Object.assign({}, R, { why: c.rounds[i].why, no: c.rounds[i].no, ri: i, twin: Object.assign({}, R.twin, { why: c.rounds[i].twin.why, ri: i }) })), []); // eslint-disable-line react-hooks/exhaustive-deps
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
      log({ screenId: 's2', type: 'predict-length', correct: twinMiss.current === 0, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3, helped: hm.current > 0, rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: RS.filter((x, k) => !x.isTwin && !missR.current[k]).length, riddleAnswer: riddleA.current });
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
  const showCount = !R.isTwin && R.ri === 0 && ans != null;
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
          <div className="kz-col"><J9Side A={ans != null ? A : null} mem={[]} code={code} tr={tr} count={showCount} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S3 · LEVEL-1 «Панель считает сама»: R1 — значение после текста, R2 — всё условие; прогоны, таблицы, причины — решение 03 ──
const EX = {
  r1: L3('let pets = ["mushuk", "it"];\nconsole.log("Uyda: " + pets.length);', 'let pets = ["кошка", "собака"];\nconsole.log("Дома: " + pets.length);', 'let pets = ["cat", "dog"];\nconsole.log("At home: " + pets.length);'),
  r2: L3('let cups = ["A", "B", "C"];\nif (cups.length >= 3) {\n  console.log("To\'plam tayyor!");\n}', 'let cups = ["A", "B", "C"];\nif (cups.length >= 3) {\n  console.log("Набор готов!");\n}', 'let cups = ["A", "B", "C"];\nif (cups.length >= 3) {\n  console.log("The set is ready!");\n}')
};
const S3_R1 = (l) => [invLet(l), 'console.log("' + O('count', l) + '" + ¤);'];
const S3_R2 = (l) => [bagLet(l, BAG5), 'if (¤) {', '  ' + cLog('"' + O('full', l) + '"'), '}', cLog('"' + O('game', l) + '"')];
// Слова inv.<слово> в поле: первое, которое движок читает как undefined без ошибки
function undefProp(v, l, name) {
  const re = new RegExp('(^|[^\\w$.])' + reEsc(name || 'inv') + '\\s*\\.\\s*([A-Za-z_$][\\w$]*)', 'g');
  let m;
  while ((m = re.exec(unQ(v)))) {
    if (m[2] === 'length') continue;
    const t = runLn([bagLet(l, BAG4, name), cLog((name || 'inv') + '.' + m[2])], null);
    if (!t.e && t.logs.length === 1 && t.logs[0] === 'undefined') return m[2];
  }
  return null;
}
// length без «.» перед ним (пробелы не считаются): length, inv length, length inv
function bareLength(v) {
  const t = unQ(v);
  const re = /\blength\b/g;
  let m;
  while ((m = re.exec(t))) {
    let j = m.index - 1;
    while (j >= 0 && /\s/.test(t[j])) j -= 1;
    if (j < 0 || t[j] !== '.') return true;
  }
  return false;
}
const callName = (v, e) => { const n = refName(e); return !!n && new RegExp('(^|[^\\w$.])' + reEsc(n) + '\\s*\\(').test(unQ(v)); };
const S3_SIZES1 = [BAG4, BAG6, BAG2];
function s3r1(v, l) {
  const R = C.s3.rounds[0].msgs;
  if (!v) return { m: R.empty };
  const code = S3_R1(l).map((x) => x.replace('¤', v));
  if (hasCyr(v)) return { m: jssCm('s3').cyr, code };
  const K = O('count', l);
  const runs = S3_SIZES1.map((keys) => Object.assign({ n: keys.length }, runLn(code, 0, bagLet(l, keys))));
  const rows = runs.map((x) => ({ v: String(x.n), want: K + x.n, ok: !x.e && x.logs.length === 1 && x.logs[0] === K + x.n, got: x.e ? UI.err[l] : x.logs.length ? x.logs.join(' · ') : '—' }));
  const vis = runs[0];
  const mk = (m, tbl) => (tbl ? { m, code: vis.code, rows } : { m, code: vis.code });
  if (rows.every((x) => x.ok)) return mk(null, true);
  if (quoted(v)) return mk(R.quoted);
  if (/console/.test(v)) return mk(R.whole);
  if (v.toLowerCase().indexOf(K.trim().toLowerCase()) >= 0) return mk(R.dupText);
  if (/length\s*\(/.test(v)) return mk(R.call);
  if (/\d/.test(v) && !/[A-Za-z]/.test(v)) return mk(R.byHand, true);
  if (bareLength(v)) return mk(R.noName);
  if (/[A-Za-z_$][\w$]*\s*\[/.test(unQ(v))) return mk(R.item);
  if (/length\s*-\s*1/.test(v)) return mk(R.minus);
  if (v === 'inv') return mk(R.wholeArr);
  if (/[A-Za-z]/.test(unQ(v)) && !/inv/i.test(unQ(v))) return mk(R.noInv);
  const pw = undefProp(v, l);
  if (pw && !vis.e) return mk(likeLength(pw) ? R.typo : R.noProp);
  if (isRef(vis.e) && callName(v, vis.e)) return mk(R.noFn);
  if (isRef(vis.e)) return mk(R.name);
  if (isSyn(vis.e)) return mk(R.syntax);
  if (!vis.e && vis.logs.length === 1 && vis.logs[0] === K + '4') return mk(R.hidden, true);
  return mk(R.other);
}
const S3_SIZES2 = [BAG3, BAG4, BAG5, BAG7];
const s3Want2 = (n, l) => (n >= 5 ? [O('full', l), O('game', l)] : [O('game', l)]);
function s3r2(v0, l) {
  const R = C.s3.rounds[1].msgs;
  const v = v0.replace(/^\}\s*/, '').replace(/\s*\{$/, '').trim();
  if (!v) return { m: R.empty };
  const code = S3_R2(l).map((x) => x.replace('¤', v));
  if (hasCyr(v)) return { m: jssCm('s3').cyr, code };
  const runs = S3_SIZES2.map((keys) => Object.assign({ n: keys.length }, runLn(code, 0, bagLet(l, keys))));
  const exp = (x) => s3Want2(x.n, l);
  const rows = runs.map((x) => ({ v: String(x.n), want: exp(x).join(' · '), ok: !x.e && x.logs.join('|') === exp(x).join('|'), got: x.e ? UI.err[l] : x.logs.length ? x.logs.join(' · ') : '—' }));
  const vis = runs[2];
  const mk = (m, tbl) => (tbl ? { m, code: vis.code, rows } : { m, code: vis.code });
  // М8: решение без length (inv[4], !== undefined) проходит прогоны, но урок про length — просим length
  if (rows.every((x) => x.ok)) return /length/.test(unQ(v)) ? mk(null, true) : mk(R.noLen);
  if (quoted(v)) return mk(R.quoted);
  if (/\b(if|console)\b/.test(v)) return mk(R.whole2);
  if (/length\s*\(/.test(v)) return mk(R.call);
  if (/=>|=</.test(v)) return mk(R.gtEq);
  if (/(^|[^=!<>])=(?![=>])/.test(unQ(v))) return mk(R.assign);
  const pw = undefProp(v, l);
  if (pw && !vis.e) return mk(likeLength(pw) ? R.typo2 : R.noProp2);
  if (!/length/.test(v)) return mk(R.noLen);
  if (bareLength(v)) return mk(R.noName);
  if (isRef(vis.e) && callName(v, vis.e)) return mk(R.noFn);
  if (isRef(vis.e)) return mk(R.name);
  if (isSyn(vis.e)) return mk(R.syntax2);
  if (runs.some((x) => x.e)) return mk(R.other2);
  const has = (x) => x.logs.indexOf(O('full', l)) >= 0;
  const earlyRun = runs.find((x) => x.n < 5 && has(x));
  if (earlyRun) return mk(Object.assign({}, R.early, { _n: earlyRun.n }), true);
  const at5 = has(runs[2]), at7 = has(runs[3]);
  if (!at5 && at7) return mk(R.late, true);
  if (at5 && !at7) return mk(R.exact, true);
  return mk(R.never, true);
}
const S3_CFG = { type: 'use-length', keys: ['.', '>', '='], col: UI.runBag, rounds: [
  { base: S3_R1, at: 1, ready: 3, check: s3r1, done: (l) => { const r = s3r1('inv.length', l); return { code: r.code, rows: r.rows }; } },
  { base: S3_R2, at: 1, ready: 4, wide: true, check: s3r2, done: (l) => { const r = s3r2('inv.length >= 5', l); return { code: r.code, rows: r.rows }; } }
] };
// {n} в early — размер сумки словом из UI.numWord (набор прогонов фиксирован, не ввод ученика)
const withN = (m) => (m && m._n ? fillL(m, { n: numWordOf(m._n) }) : m);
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
  const [rows, setRows] = useState(dn ? dn.rows || null : null);
  const [tr, setTr] = useState(dn ? jsTrace(dn.code) : null);
  const [runN, setRunN] = useState(0);
  const A = useRun(tr, runN);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0, hiddenFail: false });
  const hid = useRef([]);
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
      missN(T, withN(res.m), sayNow); return;
    }
    if (T.lad.lv >= 3) third.current = true;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: rs.current.misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3, helped: T.lad.lv > 0, hiddenFail: rs.current.hiddenFail };
    if (r < last) { sfx('ok', true); sayNow(TR.right, 'smile'); setWaitNext(true); return; }
    sfx('win', true); put({ done: true });
    log(T.logRec(id, cfg.type, Object.assign({ correct: true, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current }, helpOf(hm, third.current))));
    sayNow(c.ok, 'cheer');
  };
  const base = CR.base(lang);
  const code = shown || base;
  const all = fnLines(code, tr ? A : null, pick, undefined).map((x, i) => (
    i === CR.at && !okR ? gapLine('l' + i, base[CR.at], gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 60, led, !!CR.wide), { cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) }) : x));
  const mem0 = memAfter(base.slice(0, 1));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <div className="kz-scene j1-scene j1-pair j7-gap j9 j9m j9-s3">
          <div className="kz-col">
            <span className="j1-dots">{cfg.rounds.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            <div className="j5-rule">{pick(TR.goal)}</div>
            <KzCode key={r} lines={all} cls="kz-code-sm j1-js j1-num" />
            {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            {rows ? <RunTable rows={rows} col={cfg.col} cls="j9-tbl2" /> : null}
            {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(r === 0 ? EX.r1 : EX.r2)} /> : null}
          </div>
          <div className="kz-col"><J9Side A={tr ? A : null} mem={mem0} code={code} tr={tr} /></div>
        </div>
        {!okR ? <KeyRow keys={cfg.keys} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= CR.ready} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}
const S3 = ({ p }) => <GapRounds p={p} id="s3" cfg={S3_CFG} />;

// ── S5 · LEVEL-2 «Последний уровень»: запись по кусочкам в строке 2; лишние кусочки; причины по месту; скрытые прогоны ──
const S5_TOK = [
  { id: 'lv', t: () => 'levels' }, { id: 'lb', t: () => '[' }, { id: 'ln', t: () => 'levels.length' }, { id: 'mn', t: () => '-' },
  { id: 'one', t: () => '1' }, { id: 'rb', t: () => ']' },
  { id: 'pl', t: () => '+' }, { id: 'zr', t: () => '0' }, { id: 'lc', t: () => 'levels.length()' }, { id: 'inv', t: () => 'inv' }
];
const S5_EXP = ['lv', 'lb', 'ln', 'mn', 'one', 'rb'];
const S5_N = 6;
const s5Fits = (k0, id) => S5_EXP[k0] === id;
function s5Miss(k0, id) {
  const M = C.s5.msgs;
  if (k0 === 0) return id === 'inv' ? M.otherArr : M.p1;
  if (k0 === 1) return M.p2;
  if (k0 === 2) return id === 'one' || id === 'zr' ? M.handNum : id === 'lc' ? M.call : id === 'rb' ? M.early : M.p3;
  if (k0 === 3) return id === 'pl' ? M.plus : id === 'rb' ? M.edgeClose : M.p4;
  if (k0 === 4) return id === 'zr' ? M.zero : M.p5;
  return M.close;
}
const S5_EX = 'let cars = ["A", "B"];\nconsole.log(cars[cars.length - 1]);';
const s5Code = (l, ids, keys) => [bagLet(l, keys || LVL3, 'levels'), cLog('"' + O('level', l) + '" + ' + ids.map((id) => (id === 'mn' ? ' - ' : S5_TOK.find((x) => x.id === id).t())).join('').trim())];
function S5({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s5;
  const log = useLog();
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [placed, setPlaced] = useState(solved ? S5_EXP.slice() : []);
  const k = placed.length;
  const [order] = useState(() => shuffled(S5_TOK.length));
  const [bad, setBad] = useState(null);
  const [ledK, setLedK] = useState(null);
  const [exK, setExK] = useState(null);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const posMiss = useRef([0, 0, 0, 0, 0, 0]);
  const litUsed = useRef(false), third = useRef(false);
  const [fin, setFin] = useState(solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || fin, spoken);
  const fullCode = (ids) => s5Code(lang, ids);
  const [tr, setTr] = useState(solved ? jsTrace(fullCode(S5_EXP)) : null);
  const [rows, setRows] = useState(null);
  const [runN, setRunN] = useState(0);
  const A = useTraceAnim(tr, runN);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const hidRows = (ids) => {
    const code = fullCode(ids);
    const K = O('level', lang);
    return [[LVL3, LVL3], [LVL5, LVL5], [LVL1, LVL1]].map((x) => {
      const rr = runLn(code, 0, bagLet(lang, x[0], 'levels'));
      const want = K + lastOf(x[1], lang);
      return { v: String(x[0].length), want: want, ok: !rr.e && rr.logs.length === 1 && rr.logs[0] === want, got: rr.e ? UI.err[lang] : rr.logs.length ? rr.logs.join(' · ') : '—' };
    });
  };
  const tap = (id) => {
    if (!canTap || k >= S5_N) return;
    if (!s5Fits(k, id)) {
      const j = posMiss.current[k]; posMiss.current[k] = j + 1;
      shake(setBad, id);
      const m = j === 0 ? s5Miss(k, id) : j === 1 ? c.hints[1] : j === 2 ? c.hints[2] : c.hintLit;
      if (j === 2) { setExK(k); third.current = true; }
      if (j >= 3) { setLedK(k); third.current = true; }
      missN(T, m, sayNow); return;
    }
    if (ledK === k) litUsed.current = true;
    if (T.lad.lv >= 3) third.current = true;
    T.hit(); sfx('pop', true); setLedK(null); setExK(null); T.lad.clear();
    const np = placed.concat([id]);
    setPlaced(np);
    if (np.length === S5_N) {
      const t1 = jsTrace(fullCode(np));
      setTr(t1); setRunN((x) => x + 1);
      later(() => {
        setRows(hidRows(np));
        put({ done: true });
        log(T.logRec('s5', 'build-last', Object.assign({ correct: !litUsed.current, depth: hm.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current }, helpOf(hm, third.current))));
        sfx('win', true); sayNow(c.ok, 'cheer'); setFin(true);
      }, (t1.n + 1) * 560 + 300);
    }
  };
  const done = k >= S5_N;
  const tokText = (id) => S5_TOK.find((x) => x.id === id).t();
  let lines;
  if (done) {
    lines = fnLines(fullCode(placed), A, pick);
  } else {
    const head = 'console.log("' + O('level', lang) + '" + ' + placed.map((id) => (id === 'mn' ? ' - ' : tokText(id))).join('');
    const parts = jsParts(head.trimEnd()).concat([!placed.length || placed[placed.length - 1] === 'mn' ? ' ' : null, <span key="sl" className="j7-slot j9-tokslot is-now" aria-hidden="true" />, frag('sc', jsParts(');'))]);
    lines = [codeLine('l0', jsParts(bagLet(lang, LVL3, 'levels')), { d: 0, cls: 'j1-line j2-dim' }), codeLine('l1', parts.filter((x) => x != null), { d: 0, cls: 'is-hl j1-line' })];
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-build j9 j9m j9-s5' + (done ? '' : ' is-part')}>
          <div className="kz-col">
            {!done ? <div className="j5-rule">{pick(c.goal)}</div> : null}
            <KzCode key={done ? 'full' : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {done && tr ? <Hisob code={fullCode(placed)} tr={tr} A={A} /> : null}
            {rows ? <RunTable rows={rows} col={UI.runLv} cls="j9-tbl2" /> : null}
            {showEx ? <HelpCode code={S5_EX} /> : null}
            {!done ? (
              <div className="j7-cards" translate="no">
                {order.map((ix) => {
                  const tk = S5_TOK[ix];
                  const used = placed.indexOf(tk.id) >= 0;
                  const led = ledK === k && s5Fits(k, tk.id);
                  return (
                    <button key={tk.id} type="button" data-v={'c' + tk.id} disabled={!canTap || used} onClick={() => tap(tk.id)}
                      className={'j7-card' + (used ? ' is-used' : '') + (bad === tk.id ? ' is-bad' : '') + (led ? ' is-led' : '')}>
                      <code>{jsParts(tk.t())}</code>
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

// ── S6 · CHECK «Найди и почини»: три поломки — красная ошибка, тихая «за краем», тихая опечатка в условии ──────────────
const cnt = (l) => cLog('"' + O('count', l) + '" + inv.length');
const S6_RD = [
  { code: (l) => [bagLet(l, BAG3), '¤', cLog('"' + O('last', l) + '" + inv[inv.length - 1]')], at: 1, bad: (l) => cLog('"' + O('count', l) + '" + inv.length()'),
    fixes: [['ok', (l) => cnt(l)], ['case', (l) => cLog('"' + O('count', l) + '" + inv.Length')], ['len', (l) => cLog('"' + O('count', l) + '" + len(inv)')]], notes: { 0: 'arrOk', 2: 'belowRt' } },
  { code: (l) => [invLet(l), cnt(l), '¤'], at: 2, bad: (l) => cLog('"' + O('last', l) + '" + inv[inv.length]'), sayKey: 'r2say',
    fixes: [['ok', (l) => cLog('"' + O('last', l) + '" + inv[inv.length - 1]')], ['plus', (l) => cLog('"' + O('last', l) + '" + inv[inv.length + 1]')], ['minus2', (l) => cLog('"' + O('last', l) + '" + inv[inv.length - 2]')]], notes: { 0: 'arrOk', 1: 'lenOk' } },
  { code: (l) => [bagLet(l, BAG5), '¤', '  ' + cLog('"' + O('full', l) + '"'), '}', cLog('"' + O('game', l) + '"')], at: 1, bad: () => 'if (inv.lenght >= 5) {', sayKey: 'r3say',
    fixes: [['ok', () => 'if (inv.length >= 5) {'], ['sign', () => 'if (inv.lenght > 4) {'], ['call', () => 'if (inv.length() >= 5) {']], notes: { 0: 'arrOk', 2: 'msgOk', 3: 'wrong', 4: 'wrong' } }
];
function S6({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const last = S6_RD.length - 1;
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
  useEffect(() => { lad.clear(); setMsg(null); if (r > 0 && !solved && S6_RD[r].sayKey) sayNow(c[S6_RD[r].sayKey], 'explain'); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = S6_RD[r];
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
    log({ screenId: 's6', type: 'fix-length', correct: !litUsed.current, firstTry: misses === 0, attempts: S6_RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3 && !litUsed.current, helped: hm.current > 0, litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: S6_RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
    say((nk && TR[nk]) || TR.wrong, 'think');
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
            <span className="j1-dots">{S6_RD.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            {TR.goal ? <div className="j5-rule">{pick(TR.goal)}</div> : null}
            <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {r === last && tr && !(found && !okR) ? <Hisob code={code} tr={tr} A={A} /> : null}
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

// ── S7 · TRANSFER «Своё хранилище»: три поля (массив, «Jami», «Oxirgisi»); чек-лист «готово»; скрытые прогоны ───────────
const S7_NAMES = ['shelf', 'basket', 'pack'];
const s7Code = (name, v1, v2, v3, l) => ['let ' + name + ' = ' + v1 + ';', cLog('"' + O('total', l) + '" + ' + v2), cLog('"' + O('last', l) + '" + ' + v3)];
const quoted = (v) => /^\s*(["'`])[^"'`]*\1\s*$/.test(v);
// слово после «name.» в поле — первое, которое движок читает как undefined без ошибки
const S7_HID = [['P', 'Q'], ['P', 'Q', 'R', 'S', 'T', 'U']];
function s7Check(name, v1, v2, v3, l) {
  const M = C.s7.msgs;
  if (!v1) return { m: M.empty1 };
  if (!v2) return { m: M.empty2 };
  if (!v3) return { m: M.empty3 };
  if (hasCyr(v1) || hasCyr(v2) || hasCyr(v3)) return { m: jssCm('s7').cyr };
  const flags = {};
  if (v1[0] === '(') return { m: M.round, flags };
  if (v1[0] === '{') return { m: M.curly, flags };
  if (v1[0] !== '[') return { m: M.noBracket, flags };
  if (v1[v1.length - 1] !== ']') return { m: M.noClose, flags };
  const T = O('total', l), L = O('last', l);
  const code = s7Code(name, v1, v2, v3, l);
  const tr = jsTrace(code);
  const e = errOf(tr);
  const logs = jsLogs(tr.items);
  const arr = arrOfRun(jsTrace([code[0]]), name) || [];
  const len = arr.length;
  const hid = S7_HID.map((x) => runLn(code, 0, 'let ' + name + ' = [' + x.map((y) => '"' + y + '"').join(', ') + '];'));
  const expOf = (a) => [T + a.length, L + shV(a[a.length - 1])];
  const errW = UI.err[l] || UI.err.ru;
  const tbl = [{ v: String(len), want: len ? expOf(arr).join(' · ') : '—', ok: !e && len >= 3 && logs.length === 2 && logs[0] === expOf(arr)[0] && logs[1] === expOf(arr)[1], got: e ? errW : logs.join(' · ') || '—' }]
    .concat(hid.map((r, i) => ({ v: String(S7_HID[i].length), want: expOf(S7_HID[i]).join(' · '), ok: !r.e && r.logs.length === 2 && r.logs[0] === expOf(S7_HID[i])[0] && r.logs[1] === expOf(S7_HID[i])[1], got: r.e ? errW : r.logs.join(' · ') || '—' })));
  const R0 = { code, tr, flags, rows: tbl };
  const okRun = (r, a) => !r.e && r.logs.length === 2 && r.logs[0] === expOf(a)[0] && r.logs[1] === expOf(a)[1];
  const visOk = !e && len >= 3 && logs.length === 2 && logs[0] === expOf(arr)[0] && logs[1] === expOf(arr)[1];
  const hidOk = hid.map((r, i) => okRun(r, S7_HID[i]));
  flags.a = len >= 3 && !(isSyn(e) && e.line === 1) && !(isRef(e) && e.line === 1);
  const lineOk = (idx, expIdx, a) => (r) => !r.e && r.logs.length === 2 && r.logs[idx] === expOf(a(r))[expIdx];
  flags.b = !e && logs.length === 2 && logs[0] === expOf(arr)[0] && hid.every((r, i) => !r.e && r.logs.length === 2 && r.logs[0] === expOf(S7_HID[i])[0]);
  flags.c = !e && logs.length === 2 && logs[1] === expOf(arr)[1] && hid.every((r, i) => !r.e && r.logs.length === 2 && r.logs[1] === expOf(S7_HID[i])[1]);
  flags.clean = !e && !logs.some((x) => /undefined/.test(x)) && hid.every((r) => !r.e);
  if (visOk && hidOk.every(Boolean)) { flags.ok = true; return Object.assign(R0, { m: null, count: len }); }
  const bad = (m) => Object.assign(R0, { m });
  const U2 = unQ(v2), U3 = unQ(v3);
  if (/length\s*\(/.test(v2) || /length\s*\(/.test(v3)) return bad(M.call);
  if (bareLength(v2) || bareLength(v3)) return bad(M.noName);
  const re = new RegExp('(^|[^\\w$.])' + reEsc(name) + '\\s*\\(');
  if (re.test(U3)) return bad(M.roundBr);
  if (re.test(U2)) return bad(M.roundBr2);
  if (quoted(v3)) return bad(M.literal);
  if (quoted(v2)) return bad(M.literal2);
  if (v2 === name) return bad(M.wholeArr);
  if (v3 === name) return bad(M.wholeArr3);
  if (isSyn(e) && e.line === 1) {
    if (/\w'\w/.test(v1) && /(^|[\[,]\s*)'/.test(v1)) return bad(M.apos);
    return bad(/Unexpected (string|identifier|number)/.test(e.text) ? M.comma : M.syntax1);
  }
  if (isSyn(e)) return bad(M.syntax);
  if (isRef(e) && e.line === 1) return bad(M.noQuote);
  if (len < 3) return bad(M.few);
  if (isRef(e) && (e.line === 2 || e.line === 3)) {
    const v = e.line === 2 ? v2 : v3;
    if (callName(v, e)) return bad(M.noFn);
    const n = refName(e);
    if (n && /\[[^\]]*[A-Za-z_$]/.test(v) && new RegExp('\\[[^\\]]*\\b' + reEsc(n) + '\\b').test(v)) return bad(M.idxWord);
    return bad(M.arrName);
  }
  if (new RegExp('^' + reEsc(name) + '\\s*\\[\\s*-\\s*1\\s*\\]$').test(v3)) return bad(M.neg);
  if (new RegExp('^' + reEsc(name) + '\\s*\\[\\s*' + reEsc(name) + '\\s*\\.\\s*length\\s*\\]$').test(v3)) return bad(M.edge);
  const w2 = undefProp(v2, l, name), w3 = undefProp(v3, l, name);
  if (w2 && /undefined/.test(logs[0] || '')) return bad(likeLength(w2) ? M.typo : M.noProp);
  if (w3 && /undefined/.test(logs[1] || '')) return bad(likeLength(w3) ? M.typo : M.noProp);
  if (!e && logs[1] === L + String(len - 1) && v3.indexOf('[') < 0) return bad(M.idxNotItem);
  if (!e && logs.some((x) => /undefined/.test(x)) && !arr.some((x) => String(x) === 'undefined')) return bad(M.und);
  if (e) return bad(M.other);
  if (logs[0] !== expOf(arr)[0]) return bad(M.cnt);
  if (logs[1] !== expOf(arr)[1]) {
    const el = arr.some((x) => logs[1] === L + shV(x));
    return bad(el ? M.notLast : M.other);
  }
  if (!hidOk[0] || !hidOk[1]) {
    const tBad = hid.some((r, i) => !(!r.e && r.logs[0] === expOf(S7_HID[i])[0]));
    const lBad = hid.some((r, i) => !(!r.e && r.logs[1] === expOf(S7_HID[i])[1]));
    if (tBad && !/[A-Za-z]/.test(unQ(v2))) return bad(M.cntHand);
    if (!tBad && lBad && new RegExp('^' + reEsc(name) + '\\s*\\[[^A-Za-z\\]]*\\]$').test(v3)) return bad(M.lastHand);
  }
  return bad(M.hidden);
}
function S7({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s7;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j9bProg') : null;
  const ty1 = useTagTyping({ max: 80 });
  const ty2 = useTagTyping({ max: 40 });
  const ty3 = useTagTyping({ max: 40 });
  const tys = [null, ty1, ty2, ty3];
  const [act, setAct] = useState(1);
  const [kind, setKind] = useState(pr0 ? pr0.kind : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const prog0 = pr0 ? s7Code(S7_NAMES[pr0.kind], pr0.v1, pr0.v2, pr0.v3, lang) : null;
  const [shown, setShown] = useState(prog0);
  const [tr, setTr] = useState(prog0 ? jsTrace(prog0) : null);
  const [runN, setRunN] = useState(0);
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const [rows, setRows] = useState(null);
  const third = useRef(false);
  const hiddenFail = useRef(false);
  const A = useRun(tr, runN);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const led3 = useIdleLed(canTap && !ok && !!ty1.val && !!ty2.val && !ty3.val, 0);
  const leds = [null, led1, led2, led3];
  const name = S7_NAMES[kind];
  const pickKind = (i) => {
    if (ok || !canTap || i === kind) return;
    sfx('tap', true);
    const was = new RegExp('(^|[^\\w$.])' + S7_NAMES[kind] + '(?![\\w$])', 'g');
    [ty2, ty3].forEach((t) => { if (t.val) t.setVal(t.val.replace(was, '$1' + S7_NAMES[i])); });
    setKind(i); setShown(null); setTr(null); T.setMsg(null); setFlags(null); setRows(null);
  };
  const run = () => {
    if (!canTap || ok) return;
    const v1 = stripSemi(ty1.val), v2 = stripSemi(ty2.val), v3 = stripSemi(ty3.val);
    const res = s7Check(name, v1, v2, v3, lang);
    setFlags(res.flags || null);
    setRows(res.m && (res.m === c.msgs.hidden || res.m === c.msgs.cntHand || res.m === c.msgs.lastHand) ? res.rows : null);
    if (res.code) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    if (res.m) { if (res.m === c.msgs.hidden || res.m === c.msgs.cntHand || res.m === c.msgs.lastHand) hiddenFail.current = true; missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    T.hit(); sfx('win', true); setOk(true);
    store.set('j9bProg', { kind: kind, v1: v1, v2: v2, v3: v3, count: res.count });
    put({ done: true });
    log(T.logRec('s7', 'own-length', Object.assign({ kind: kind, count: res.count, hiddenFail: hiddenFail.current, code: s7Code(name, v1, v2, v3, lang).join('\n') }, helpOf(hm, third.current))));
    sayNow(c.ok, 'cheer');
  };
  const tpl = ['let ' + name + ' = ¤;', 'console.log("' + O('total', lang) + '" + ¤);', 'console.log("' + O('last', lang) + '" + ¤);'];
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
              {S7_NAMES.map((x, i) => (
                <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickKind(i)} className={'j7-ev' + (kind === i ? ' is-on' : '')}>{pick(UI.kinds[i])}</button>
              ))}
            </div>
            <Checklist items={c.checklist} keys={['a', 'b', 'c', 'clean']} flags={ok ? { all: true } : flags} />
            <KzCode key={'k' + kind} lines={all} cls="kz-code-sm j1-js j1-num" />
            {rows && !ok ? <RunTable rows={rows} col={UI.runStore} cls="j9-tbl2" /> : null}
            {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example)} /> : null}
          </div>
          <div className="kz-col"><J9Side A={tr ? A : null} mem={[]} code={code} tr={tr} /></div>
        </div>
        {!ok ? <KeyRow keys={['[', ']', '"', '.']} ty={tys[act]} canTap={canTap} onCheck={run} ready={ty1.val.trim().length >= 3 && !!ty2.val.trim() && !!ty3.val.trim()} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E2 · ACHIEVEMENT: хранилище ученика по шагам, потом само вырастает на одну вещь (код тот же); плашки; следующий урок ─
const E2_ROLES = { len: '#7C3AED', last: '#FA4F28', edge: '#B45309', use: '#0FA38E' };
function j9bProg(store, lang) {
  const pr = store.get('j9bProg');
  const kind = pr ? pr.kind : 0;
  const nm = S7_NAMES[kind];
  if (pr) return { prog: s7Code(nm, pr.v1, pr.v2, pr.v3, lang), v1: pr.v1, v2: pr.v2, v3: pr.v3, name: nm, mine: true };
  const v1 = arrLit(lang, ['shield', 'key', 'map']);
  const v2 = nm + '.length', v3 = nm + '[' + nm + '.length - 1]';
  return { prog: s7Code(nm, v1, v2, v3, lang), v1: v1, v2: v2, v3: v3, name: nm, mine: false };
}
function E2({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e2;
  const store = useStore();
  const base = j9bProg(store, lang);
  const say0 = c.say.map((x) => (x.k === 'own' && !base.mine ? { k: x.k, text: c.ownKodi } : x));
  const [speaker, , spoken] = useVoice(say0.map((x, i) => ({ text: x.text, pose: i === say0.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (say0.find((x) => x.text === speaker.text) || {}).k || null;
  // grow: когда звучит own, в конец первой строки сама печатается ещё одна вещь, программа запускается заново
  const word = (() => { const a = O('apple', lang); return base.v1.indexOf('"' + a + '"') >= 0 || base.v1.indexOf("'" + a + "'") >= 0 ? O('potion', lang) : a; })();
  const grown = base.v1.replace(/[\s,]*\]\s*$/, '') + ', "' + word + '"]';
  const [gs, setGs] = useState(0); // 0 — прежняя, 1 — печатается, 2 — выросла и запущена заново
  const [typed, setTyped] = useState(0);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  useEffect(() => {
    if (curK !== 'own' || gs !== 0) return;
    setGs(1);
    const add = ', "' + word + '"]';
    const stepMs = reduceMotion() ? 5 : 70;
    for (let i = 1; i <= add.length; i += 1) tms.current.push(setTimeout(() => setTyped(i), stepMs * i));
    tms.current.push(setTimeout(() => setGs(2), stepMs * add.length + 500));
  }, [curK]); // eslint-disable-line react-hooks/exhaustive-deps
  const addTxt = ', "' + word + '"]';
  const prog = gs === 2 ? s7Code(base.name, grown, base.v2, base.v3, lang) : base.prog;
  const tr = useMemo(() => jsTrace(prog), [prog.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useRun(tr, gs);
  let lines;
  if (gs === 1) {
    const head = 'let ' + base.name + ' = ' + base.v1.replace(/[\s,]*\]\s*$/, '') + addTxt.slice(0, typed);
    lines = fnLines(prog, null, pick).map((x, i) => (i === 0 ? codeLine('l0', jsParts(head).concat([<span key="car" className="j2-caret" aria-hidden="true" />]), { d: 0, cls: 'is-hl j1-line j7-typing' }) : x));
  } else {
    lines = fnLines(prog, A, pick, (i) => ({ cls: gs === 2 && i === 0 ? ' is-new j7-newl' : '' }));
  }
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' ? ' is-on' : '')}><KzCode lines={lines} cls="kz-code-sm j1-js j1-num" /></div>
            <J9Side A={gs === 1 ? null : A} mem={gs === 1 ? memAfter(base.prog.slice(0, 1)) : []} code={prog} tr={tr} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E2_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'last') ? ' is-on' : '')} style={{ '--jc': E2_ROLES[k] }}>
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
  { id: 's1', code: 'SHOW', Comp: ({ p }) => <ArrShow p={p} id="s1" d={S1_D} /> },
  { id: 's2', code: 'PREDICT', Comp: S2 },
  { id: 's3', code: 'LEVEL-1', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: ({ p }) => <ArrShow p={p} id="s4" d={S4_D} /> },
  { id: 's5', code: 'LEVEL-2', Comp: S5 },
  { id: 's6', code: 'CHECK', Comp: S6 },
  { id: 's7', code: 'TRANSFER', Comp: S7 },
  { id: 'e2', code: 'ACHIEVEMENT', Comp: E2 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
const lessonArtifact = (store) => { const pr = store.get('j9bProg'); return pr ? { type: 'js-array-length', code: j9bProg(store, 'uz').prog.join('\n') /* артефакт — на языке кода урока (uz) */ } : null; };

// 15.12.2026: платформа не принимает в уроке построение функции из строки и вычисление строки — номер ячейки («3 - 1», «(4 - 1) * 2»)
// считается без них: только числа, пробелы, + - * и скобки; запись, которую JavaScript не принял бы, — ошибка.
function calcJ9b(s) {
  let i = 0;
  const fail = () => { throw new Error('calc'); };
  const sp = () => { while (s[i] === ' ' || s[i] === '\t' || s[i] === '\n' || s[i] === '\r') i++; };
  const atom = () => {
    sp();
    const c = s[i];
    if (c === '(') { i++; const v = expr(); sp(); if (s[i] !== ')') fail(); i++; return v; }
    if (c === '-' || c === '+') { i++; if (s[i] === c) fail(); const v = atom(); return c === '-' ? -v : v; }
    const m = /^\d+/.exec(s.slice(i));
    if (!m) fail();
    i += m[0].length;
    return Number(m[0]);
  };
  const term = () => { let v = atom(); sp(); while (s[i] === '*') { i++; if (s[i] === '*') fail(); v *= atom(); sp(); } return v; };
  const expr = () => { let v = term(); sp(); while (s[i] === '+' || s[i] === '-') { const op = s[i++]; if (s[i] === op) fail(); const r = term(); v = op === '+' ? v + r : v - r; sp(); } return v; };
  const v = expr();
  sp();
  if (i !== s.length) fail();
  return v;
}
