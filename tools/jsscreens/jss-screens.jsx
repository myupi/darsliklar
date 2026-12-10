// =============================================================================
// БИБЛИОТЕКА ЭКРАНОВ КУРСА JAVASCRIPT — ЭКРАНЫ (облик «Редактор», основа — уроки 11–12: tools/js6, tools/js6b).
// Экран берёт данные (код, раунды, ответы, причины) и тексты C[id] и рисует всё сам. Подключается после
// ../jsengine/jsengine.jsx и jss-core.jsx. Описание API и формата данных — tools/jsscreens/README.md.
//   JssHook   — крючок «угадай вывод» (любой ответ засчитан, код выполняется)
//   JssShow   — показ по шагам: phases (несколько кодов с остановками) или sets (один код, значения меняются, таблица)
//   JssPredict — «угадай вывод» по раундам с близнецами
//   JssCards  — «кто пройдёт»: отметить карточки прогонов
//   JssPick   — выбор вставки в пропуск (знак, слово) с прогоном по таблице и близнецами из набора
//   JssGap    — вписать в пропуск; проверка прогонами (в том числе скрытыми); своё задание с чек-листом
//   JssOrder  — порядок карточек (ветки по порядку)
//   JssFix    — найди строку и почини (выбор исправления, прогон по таблице)
//   JssFinal  — вывод / итог: программа ученика, таблица, плашки «что умеем», следующий урок
//   JssLesson — корень урока по реестру экранов
// =============================================================================
// Ноутбук с панелями браузера (1366×657, 10.12.2026, снимки проверяющих): по ходу экрана сцена растёт (запуск кода, «Память»,
// таблицы, страница после нажатий) и уходила под нижнюю полосу. Если не помещается — сцена чуть уменьшается (zoom, не меньше 0.8),
// на новом экране — снова полный размер. Только ширина от 760 px (планшет и ноутбук): на телефоне своя раскладка.
(function jssFitScene() {
  if (typeof window === 'undefined' || typeof document === 'undefined' || window.__jssFit) return;
  window.__jssFit = true;
  let busy = false;
  const clipped = (e, sc) => { for (let p = e.parentElement; p && p !== sc; p = p.parentElement) { const o = getComputedStyle(p).overflowY; if (o !== 'visible') return true; } return false; };
  const fit = () => {
    busy = false;
    const st = document.querySelector('.stage-content'), sc = st && st.querySelector('.r28 .j1-sheet .kz-scene');
    if (!sc) return;
    if (window.innerWidth < 760) { if (sc.style.zoom) sc.style.zoom = ''; return; }
    const key = (document.querySelector('.b-count') || {}).textContent;   // номер экрана «5/9»: на новом экране — с полного размера
    if (sc.__fitKey !== key) { sc.__fitKey = key; if (sc.style.zoom) { sc.style.zoom = ''; ask(); return; } }
    const z = +sc.style.zoom || 1, top = sc.getBoundingClientRect().top;
    let sb = st.getBoundingClientRect().bottom - 4;
    for (let n = sc.nextElementSibling; n; n = n.nextElementSibling) { if (n.offsetHeight && getComputedStyle(n).position !== 'absolute') { sb = Math.min(sb, n.getBoundingClientRect().top - 6); break; } }   // ряд кнопок под сценой
    let m = top; for (const e of sc.querySelectorAll('*')) { if (!e.offsetHeight) continue; const b = e.getBoundingClientRect().bottom; if (b > m && !clipped(e, sc)) m = b; }
    const have = sb - top, need = m - top; if (have < 120 || need < 1) return;
    if (need <= have + 1) return;   // только уменьшение: обратный рост перестраивал сцену и раскачивал её (новый экран — новая сцена, с полного размера)
    const nz = Math.max(0.8, Math.min(1, Math.floor(z * have / need * 100) / 100));
    if (Math.abs(nz - z) >= 0.01) sc.style.zoom = nz === 1 ? '' : String(nz);
  };
  const ask = () => { if (!busy) { busy = true; setTimeout(fit, 120); } };
  const start = () => {
    new MutationObserver(ask).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    window.addEventListener('resize', ask);
    ask();
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
const sp1 = () => <span className="c1-sp">{' '}</span>;
const spaced1 = (parts) => (parts || []).map((x) => (x === ' ' ? sp1() : x));
const codeLine = (k, parts, extra) => Object.assign({ k, d: 0, place: k, parts: spaced1(parts) }, extra || {});
const HELP_CODE = L3('Namuna', 'Образец', 'Example');
const JSS_UI = {
  twinNext: L3("Endi shunga o'xshash savol.", 'Теперь похожий вопрос.', 'Now a similar one.'),
  player: L3("{n}-o'yinchi", 'Игрок {n}', 'Player {n}'),
  passed: L3('Kirdi', 'Прошёл', 'In'),
  stayed: L3('Kirmadi', 'Не прошёл', 'Out'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson')
};
const jssUi = (k) => (UI[k] !== undefined ? UI[k] : JSS_UI[k]);
function HelpCode({ code }) {
  const pick = usePick();
  // Образец может прийти трёхъязычным (L3) — без выбора языка React падал (Урок 15, S2, третья ступень; 10.12.2026).
  const txt = code && typeof code === 'object' && !Array.isArray(code) && !code.$$typeof ? pick(code) : code;
  return <div className="kz-helpcode" translate="no"><span>{pick(HELP_CODE)}</span><code>{txt}</code></div>;
}
// Помощь 1-2-3 на показе (лампочка): help — три L3.
function useShowHelp(help) {
  const lad = useKzLadder(!!(help && help.length));
  const num = (k) => { const o = {}; LANGS.forEach((l) => { o[l] = k + '/' + help.length + ' · ' + (help[k - 1][l] !== undefined ? help[k - 1][l] : help[k - 1].ru); }); return o; };
  if (!help || !help.length) return { now: null, next: null };
  return { now: lad.lv > 0 ? num(Math.min(lad.lv, help.length)) : null, next: help[Math.min(lad.lv, help.length - 1)] };
}
const shake = (set, k) => { set(k); setTimeout(() => set(null), 700); };
// Очередь раундов с близнецами: промах в раунде вставляет после него близнеца — свой (поле twin раунда) или
// случайный ещё не использованный из набора pool (у каждого поле k). Возвращает { q, add(r) }.
function useTwinQueue(rounds, pool) {
  const [q, setQ] = useState(rounds);
  const added = useRef({}), used = useRef({});
  const add = (r) => {
    const R = q[r];
    if (!R || R.isTwin || added.current[r]) return false;
    let T = R.twin || null;
    if (!T && pool && pool.length) {
      const free = pool.filter((x) => !used.current[x.k]);
      if (!free.length) return false;
      T = free[Math.floor(Math.random() * free.length)];
      used.current[T.k] = true;
    }
    if (!T) return false;
    added.current[r] = true;
    setQ((x) => x.slice(0, r + 1).concat([Object.assign({ isTwin: true }, T)], x.slice(r + 1)));
    return true;
  };
  return { q, add };
}
// Номер раунда без близнецов до r (для текстов rounds[t], ok[t]).
const realIdx = (RS, r) => RS.slice(0, r).filter((x) => !x.isTwin).length;
function RunBar({ onRun, ready, canTap, label }) {
  const pick = usePick();
  return (
    <div className="keys j1-runbar" translate="no">
      <button type="button" className={'key-b key-go' + (ready ? ' is-ready' : '')} disabled={!canTap} onClick={onRun}><svg width="0.8em" height="0.8em" viewBox="0 0 10 10" aria-hidden="true" style={{ verticalAlign: '-.05em' }}><path d="M2 1l7 4-7 4z" fill="currentColor" /></svg> {pick(label || UI.run)}</button>
    </div>
  );
}
// Ход задания: промах (своя причина, через раз с U+200B, ступень помощи со второго промаха), попадание, журнал.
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
// Строка шаблона с пропуском «¤»: куски кода вокруг и gap (поле или плашка) на месте пропуска.
function gapLine(k, tpl, gap, extra) {
  const [a, b] = tpl.split('¤');
  const rk = (list, pre) => list.map((x, i) => (React.isValidElement(x) ? React.cloneElement(x, { key: pre + i }) : x));
  const pa = a.trim() ? rk(jsParts(a.trim()), 'a') : [];
  if (a.trim() && /\s$/.test(a)) pa.push(' ');
  const pb = b.trim() ? rk(jsParts(b.trim()), 'b') : [];
  if (b.trim() && /^\s/.test(b)) pb.unshift(' ');
  return codeLine(k, pa.concat([gap]).concat(pb), Object.assign({ d: indOf(tpl), cls: 'is-hl j1-line' }, extra || {}));
}
// Строки кода с ходом выполнения; у строки, чей вопрос не задавался, — серая метка «so'ralmadi».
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
// Таблица прогонов по сторонам (как в уроке 12): значения · левая · правая · итог · консоль. Непроверенная сторона —
// её ответ серым и метка «so'ralmadi» (поле rs из jssRuns); «Расчёт» остаётся без значения. rows — из rows2().
function JssTable2({ rows, names, who, mark, cls, lit }) {
  const pick = usePick();
  const list = rows || [];
  const cell = (v, skip) => (skip ? <span className="j6b-tc is-skip">{typeof v === 'boolean' || typeof v === 'number' ? <><span className="j6b-tsv">{valShow(v)}</span><span className="j6b-tsd"> · </span></> : null}<span className="j6b-tsl">{pick(UI.unchecked)}</span></span>
    : <span className={'j6b-tc' + (v === true ? ' is-t' : v === false ? ' is-f' : '')}>{valShow(v)}</span>);
  return (
    <div className={'j6b-tbl' + (who ? ' has-who' : '') + (cls ? ' ' + cls : '')} translate="no">
      <div className="j6b-tr is-h">
        {who ? <span><span className="j6b-twl">{pick(UI.colWho)}</span><span className="j6b-twn">#</span></span> : null}
        <span className="j6b-tv">{(names || []).join(' · ')}</span>
        <span>{pick(UI.colLeft)}</span><span>{pick(UI.colRight)}</span><span>{pick(UI.colRes)}</span><span className="j6b-to">{pick(UI.colOut)}</span>
      </div>
      {list.map((r, i) => {
        const s = r.sides || {};
        const res = s.err ? null : s.res;
        return (
          <div key={i + ':' + JSON.stringify(r.vals)} className={'j6b-tr kz-a-drop' + (mark ? (r.ok ? ' is-ok' : ' is-bad') : '') + (lit === i ? ' is-lit' : '')} style={{ '--dl': (i * 0.08) + 's' }}>
            {who ? <b className="j6b-tw"><span className="j6b-twl">{pick(fillL(UI.player, { n: i + 1 }))}</span><span className="j6b-twn">{i + 1}</span></b> : null}
            <span className="j6b-tv">{(names || []).map((n) => valShow(r.vals[n])).join(' · ')}</span>
            {s.err ? <span className="j6b-tc is-f">{pick(UI.err)}</span> : cell(s.l, false)}
            {s.err || !s.logic ? <span className="j6b-tc">{s.err ? '' : '—'}</span> : cell(s.skipR ? s.rs : s.r, s.skipR)}
            {s.err ? <span className="j6b-tc" /> : <span className={'j6b-tc' + (res ? ' is-t' : ' is-f')}>{valShow(res)}{typeof res !== 'boolean' ? <em>{pick(res ? UI.truthy : UI.falsy)}</em> : null}</span>}
            <span className="j6b-to">{r.out}</span>
          </div>
        );
      })}
    </div>
  );
}
const runMs = (tr) => (reduceMotion() ? 150 : ((tr && tr.n) || 1) * 560 + 700);
const playerL = (n) => fillL(jssUi('player'), { n: n });
const calcOf = (kind, code, tr, k) => (kind === 'last' ? lastCalc(code, tr, k) : condCalc(code, tr, k));
const Dots = ({ RS, r, done }) => <span className="j1-dots">{RS.map((x, i) => <i key={i} className={(i < r || (i === r && done) ? 'is-done' : i === r ? 'is-now' : '') + (x.isTwin ? ' j4x-twin' : '')} />)}</span>;
// Подсказки экрана: hints — массив, иначе hint1…hint3.
const hintsOf = (c) => c.hints || [c.hint1, c.hint2, c.hint3].filter(Boolean);

// =============================================================================
// JssHook — крючок «угадай». d: { code (L3 строк), right = 0 (верный вариант), errOpt = 2 (вариант «красная ошибка»),
//   calc = 'cond' }. Тексты C[id]: eyebrow, ask, opts (L3 массивов), say[0] — вопрос, say[1] — после запуска.
// =============================================================================
function JssHook({ p, id, d }) {
  const pick = usePick();
  const c = C[id];
  const log = useLog();
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const right = d.right == null ? 0 : d.right;
  const errOpt = d.errOpt == null ? 2 : d.errOpt;
  const [ch, setCh] = useState(solved ? rec.i : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'point' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const code = pick(d.code);
  const opts = arrOf(pick, c.opts);
  const tr = useMemo(() => (ch != null ? jsTrace(code) : null), [ch, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useTraceAnim(tr, 0);
  const tap = (i) => {
    if (!canTap || ch != null) return;
    sfx(i === right ? 'ok' : 'pop', true); setCh(i); put({ done: true, i: i });
    log({ screenId: id, type: d.type || 'hook-guess', correct: i === right, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i });
    sayNow(c.say[1], i === right ? 'smile' : 'wonder');
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} />
        <div className="kz-scene j1-scene j1-pair j1-predict">
          <div className="kz-col">
            <KzCode lines={runLines(code, ch != null ? A : null, pick)} cls="kz-code-sm j1-js j1-num" />
            {ch != null && tr ? <JsCalc steps={calcOf(d.calc, code, tr, A.k)} /> : null}
            <div className={'j1-opts' + (ch != null ? ' is-answered' : '')}>
              {opts.map((o, i) => (
                <button key={i} type="button" data-v={'o' + i} disabled={!canTap || ch != null} onClick={() => tap(i)} translate="no"
                  className={'j1-opt kz-a-drop' + (ch != null && i === right ? ' is-ok' : '') + (ch === i && i !== right ? ' is-bad' : '') + (i === errOpt ? ' is-err' : '')}>{o}</button>
              ))}
            </div>
          </div>
          <div className="kz-col"><JsSide anim={tr ? A : null} mem={[]} items={[]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}
const arrOf = (pick, x) => (Array.isArray(x) ? x : pick(x));

// =============================================================================
// JssShow — показ по шагам (без действий ученика; вещи меняются сами под речь Коди, useKzDemo).
//   d.phases: [{ code, stops?: [номер шага…], poses?: [...] }] — несколько кодов; после каждой остановки — реплика
//     C[id].steps[по счёту], «Память» и консоль справа (урок 11).
//   d.sets + d.code + d.names: один код, значения let меняются сами (прогоны jssRuns), справа таблица по сторонам и
//     консоль; после прогона i — реплика steps[i]; лишние steps — после всех прогонов (урок 12). d.poses: { i: поза }.
//   d.calc = 'cond' | 'last'. Тексты: eyebrow, ask, askDone, say, steps, help (три L3 — лампочка 1-2-3).
// =============================================================================
function JssShow({ p, id, d }) {
  return d.sets ? <JssShowSets p={p} id={id} d={d} /> : <JssShowPhases p={p} id={id} d={d} />;
}
function JssShowPhases({ p, id, d }) {
  const pick = usePick();
  const c = C[id];
  const phases = d.phases;
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const codes = phases.map((ph) => codeOfL(pick, ph.code));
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
    steps.push({ wait: 500 * ms });
    let from = 1;
    (pl.stops || [n]).forEach((stop, j) => {
      for (let s = from; s <= stop; s += 1) { const ss = s; steps.push({ act: () => { sfx(trs[i].steps[ss - 1] && trs[i].steps[ss - 1].cond != null ? 'blip' : 'pop', true); setK(ss); } }); steps.push({ wait: 700 * ms }); }
      from = Math.max(from, stop + 1);
      steps.push({ say: [{ text: c.steps[si], pose: (pl.poses && pl.poses[j]) || pl.pose || 'point' }] });
      si += 1;
    });
    if (from <= n) for (let s = from; s <= n; s += 1) { const ss = s; steps.push({ act: () => setK(ss) }); steps.push({ wait: 650 * ms }); }
    steps.push({ act: () => setK(99) });
  });
  steps.push({ act: () => put({ done: true }) });
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = codes[ph];
  const tr = trs[ph];
  const A = traceView(tr, k);
  const lines = runLines(code, k === 0 ? null : A, pick, (i) => ({ cls: (k === 0 ? ' j2-dim' : '') + (ph > 0 && i === 0 && k === 0 ? ' is-new' : '') }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className={'kz-scene j1-scene j1-pair' + (d.cls ? ' ' + d.cls : '')}>
          <div className="kz-col">
            {phases.length > 1 ? <span className="j5-runs">{phases.map((x, i) => <i key={i} className={i < ph ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(UI.runN)} {i + 1}</i>)}</span> : null}
            <KzCode key={ph} lines={lines} cls="kz-code-sm j1-js j1-num" />
            <JsCalc steps={k ? calcOf(d.calc, code, tr, A.k) : []} />
          </div>
          <div className="kz-col"><JsSide mem={A.mem} items={A.shown} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}
function JssShowSets({ p, id, d }) {
  const pick = usePick();
  const c = C[id];
  const sets = d.sets;
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const code0 = pick(d.code);
  const sig = code0.join('|');
  const runs = useMemo(() => jssRuns(code0, sets), [sig]); // eslint-disable-line react-hooks/exhaustive-deps
  const last = sets.length - 1;
  const [ph, setPh] = useState(solved ? last : 0);
  const [k, setK] = useState(solved ? 99 : 0);
  const [nRows, setNRows] = useState(solved ? sets.length : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say, pose: 'explain' }]);
  const ms = reduceMotion() ? 0.1 : 1;
  const poses = d.poses || {};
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
    steps.push({ say: [{ text: c.steps[i], pose: poses[i] || 'point' }] });
  });
  c.steps.slice(sets.length).forEach((t) => steps.push({ say: [{ text: t, pose: 'explain' }] }));
  steps.push({ act: () => put({ done: true }) });
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const R = runs[ph];
  const A = traceView(R.tr, k);
  const lines = runLines(R.code, k === 0 ? null : A, pick, () => ({ cls: k === 0 ? ' j2-dim' : '' }));
  const who = d.who || playerL;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className={'kz-scene j1-scene j1-pair j6-tblscene' + (d.cls ? ' ' + d.cls : ' j6b-show')}>
          <div className="kz-col">
            <span className="j5-runs">{runs.map((x, i) => <i key={i} className={i < ph || (i === ph && k === 99) ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(who(i + 1))}</i>)}</span>
            <KzCode key={ph} lines={lines} cls="kz-code-sm j1-js j1-num" />
            <JsCalc steps={k ? calcOf(d.calc, R.code, R.tr, A.k) : []} />
          </div>
          <div className="kz-col">
            <JssTable2 rows={rows2(runs.slice(0, nRows), null, pick)} names={d.names} who />
            <JsOut items={k ? A.shown : []} empty={UI.conEmpty} />
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// JssPredict — «угадай вывод» по раундам. Код запускается после любого ответа. Промах → причина (no[ключ варианта]
//   или why) и близнец; промах в близнеце → его разбор, раунд засчитан «с помощью». Третья ступень открывает «Расчёт».
//   d: { rounds: [{ code, a, opts?, why?, no?: { ключ: L3 }, twin? }], pool?, optKeys?, peek = 2, calc, type, cls }
//   Тексты C[id]: eyebrow, ask, say, opts (общие варианты), hints | hint1…3, right (похвалы), ok.
// =============================================================================
function JssPredict({ p, id, d }) {
  const pick = usePick();
  const c = C[id];
  const log = useLog();
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const tw = useTwinQueue(d.rounds, d.pool);
  const RS = tw.q;
  const [r, setR] = useState(solved ? d.rounds.length - 1 : 0);
  const [ans, setAns] = useState(solved ? d.rounds[d.rounds.length - 1].a : null);
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const misses = useRef(0), helped = useRef(0), twins = useRef(0), taps = useRef(0), twinMiss = useRef(0), missR = useRef({});
  const lad = useKzLadder(!solved);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = RS[r];
  const code = pick(R.code);
  const opts = arrOf(pick, R.opts || c.opts);
  const tr = useMemo(() => jsTrace(code), [r, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useTraceAnim(ans != null ? tr : null, r);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const hints = hintsOf(c);
  const tap = (i) => {
    if (!canTap || solved || ans != null) return;
    const ok = i === R.a;
    taps.current += 1;
    setAns(i);
    let m;
    if (ok) { sfx('ok', true); setMsg(null); m = R.why; }
    else {
      misses.current += 1; helped.current += 1; sfx('soft', true); shake(setBad, i);
      missR.current[r] = true; if (R.isTwin) twinMiss.current += 1;
      if (misses.current >= 2) lad.bump();
      if (R.isTwin) m = R.why;
      else { m = (R.no && d.optKeys && R.no[d.optKeys[i]]) || (R.no && R.no[i]) || R.why; if (tw.add(r)) twins.current += 1; }
      setMsg(zwOdd(m, misses.current));
    }
    const last = (ok || R.isTwin) && r === RS.length - 1;
    if (last) {
      put({ done: true });
      log({ screenId: id, type: d.type || 'predict', correct: twinMiss.current === 0, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: lad.lv, helped: helped.current > 0, rounds: d.rounds.length, twins: twins.current, twinMisses: twinMiss.current, solo: RS.filter((x, k) => !x.isTwin && !missR.current[k]).length });
      sayNow(m ? joinL(m, c.ok) : c.ok, ok ? 'cheer' : 'smile');
      return;
    }
    if (ok) sayNow(m ? joinL(praiseAt(c.right, r), m) : praiseAt(c.right, r), 'smile');
    else sayNow(R.isTwin ? m : joinL(m, jssUi('twinNext')), 'think');
    tm.current = setTimeout(() => { setR((x) => x + 1); setAns(null); }, reduceMotion() ? 300 : (tr.n + 1) * 560 + 3200);
  };
  const peek = ans == null && lad.lv >= 3 && d.peek !== false ? calcAt(code, tr, d.peek || 2) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved ? null : (msg || hintAt(lad.lv, hints))} err={!!msg} />
        <div className={'kz-scene j1-scene j1-pair j1-predict' + (d.cls ? ' ' + d.cls : '')}>
          <div className="kz-col">
            <Dots RS={RS} r={r} done={ans != null} />
            <KzCode key={r} lines={runLines(code, ans != null ? A : null, pick)} cls="kz-code-sm j1-js j1-num" />
            {ans != null ? <JsCalc steps={calcOf(d.calc, code, tr, A.k)} /> : peek ? <JsCalc steps={peek} still /> : null}
            <div className={'j1-opts' + (opts.length > 3 ? ' j6-opts4' : '') + (ans != null ? ' is-answered' : '')} key={'o' + r}>
              {opts.map((o, i) => (
                <button key={i} type="button" data-v={'o' + i} disabled={!canTap || solved || ans != null}
                  className={'j1-opt kz-a-drop' + (ans != null && i === R.a ? ' is-ok' : '') + (bad === i || (ans === i && i !== R.a) ? ' is-bad' : '')} onClick={() => tap(i)} translate="no">{o}</button>
              ))}
            </div>
          </div>
          <div className="kz-col"><JsSide anim={ans != null ? A : null} mem={[]} items={[]} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// JssCards — «кто пройдёт?»: карточки прогонов (значения let); отметить всех, у кого выйдет pass → «Tekshirish».
//   Верно — прогоны по очереди, таблица загорается, на карточках «прошёл / не прошёл». Неверно — прогон спорной
//   карточки и причина reason(ctx); промах в первом раунде — близнец после него.
//   d: { rounds: [{ code, names, sets, twin? }], pass: ключ OUT, reason(ctx) → { m, j } (ctx: { runs, sel, want, extra,
//   missed, R, M, ord(j) }), type }. Тексты C[id]: say, ask, rounds[t].say (t ≥ 1), twin { say, ok }, ok[t], hints, msgs.
// =============================================================================
function JssCards({ p, id, d }) {
  const pick = usePick();
  const c = C[id];
  const log = useLog();
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const tw = useTwinQueue(d.rounds);
  const RS = tw.q;
  const [r, setR] = useState(solved ? RS.length - 1 : 0);
  const [marks, setMarks] = useState({});
  const [view, setView] = useState(null);
  const [seq, setSeq] = useState(solved ? 99 : null);
  const [bad, setBad] = useState(null);
  const [waitNext, setWaitNext] = useState(false);
  const T = useRunTask(hintsOf(c));
  const missR = useRef({}), twins = useRef(0), twinMiss = useRef(0);
  const okAt = (rr) => (RS[rr] && RS[rr].isTwin ? c.twin.ok : praiseAt(c.ok, Math.min(c.ok.length - 1, realIdx(RS, rr))));
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? okAt(RS.length - 1) : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = RS[r];
  const code0 = pick(R.code);
  const runs = useMemo(() => jssRuns(code0, R.sets), [r, code0.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const passT = jssText(pick, d.pass);
  const want = runs.map((x) => x.lines.indexOf(passT) >= 0);
  const okText = okAt(r);
  useEffect(() => {
    if (solved || r === 0) return;
    T.lad.clear(); T.setMsg(null);
    sayNow(R.isTwin ? c.twin.say : c.rounds[realIdx(RS, r)].say, 'explain');
  }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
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
      if (r === RS.length - 1) {
        sfx('win', true); put({ done: true });
        log(T.logRec(id, d.type || 'mark-cards', { correct: twinMiss.current === 0, twinMisses: twinMiss.current, rounds: d.rounds.length, twins: twins.current, solo: RS.filter((x, j) => !x.isTwin && !missR.current[j]).length }));
        sayNow(okText, 'cheer');
        return;
      }
      sayNow(okText, 'smile'); setWaitNext(true);
      return;
    }
    const res = d.reason({ runs, sel, want, extra, missed, R, M: c.msgs, ord: (j) => (UI.ord ? UI.ord[j] : j + 1) }) || {};
    const j = res.j == null ? null : res.j;
    missR.current[r] = true; if (R.isTwin) twinMiss.current += 1;
    if (!R.isTwin && r === 0 && tw.add(0)) twins.current += 1;
    if (j != null) { shake(setBad, j); setView(j); }
    T.miss(res.m, sayNow);
  };
  const ruleCode = code0.filter((l) => !/^\s*let\s/.test(l));
  const lines = shownRun ? runLines(shownRun.code, A, pick) : runLines(ruleCode, null, pick);
  const doneRows = seq == null ? [] : runs.slice(0, Math.min(seq, runs.length));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? okText : c.ask} hint={solved || seq != null ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j6-tblscene' + (d.cls ? ' ' + d.cls : ' j6b-s2')}>
          <div className="kz-col">
            <Dots RS={RS} r={r} done={seq != null} />
            <KzCode key={r + ':' + (shownRun ? 'run' : 'rule')} lines={lines} cls="kz-code-sm j1-js j1-num" />
            <div className="j6b-cards" key={'c' + r}>
              {runs.map((x, i) => {
                const res = seq != null && i < seq ? (want[i] ? 'in' : 'out') : null;
                return (
                  <button key={i} type="button" data-v={'p' + (i + 1)} disabled={!canTap || busy || solved} onClick={() => toggle(i)} translate="no"
                    className={'j6b-card kz-a-drop' + (marks[i] ? ' is-sel' : '') + (bad === i ? ' is-bad' : '') + (view === i ? ' is-view' : '') + (res ? ' is-' + res : '') + (seq === i ? ' is-run' : '')}>
                    <b>{pick((d.who || playerL)(i + 1))}{res ? <em>{pick(jssUi(res === 'in' ? 'passed' : 'stayed'))}</em> : null}</b>
                    {R.names.map((n) => <code key={n}>{jsParts(n + ' = ' + valShow(x.vals[n]))}</code>)}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="kz-col">
            {seq != null ? <JssTable2 rows={rows2(doneRows, null, pick)} names={R.names} who /> : null}
            <JsOut items={shownRun ? A.shown : []} empty={UI.conEmpty} />
          </div>
        </div>
        {!solved ? <RunBar onRun={check} ready={Object.keys(marks).some((x) => marks[x]) && !busy} canTap={canTap && !busy} label={UI.check} /> : null}
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// JssPick — правило словами, в коде пропуск «¤»; ученик нажимает вариант (знак, слово), код прогоняется на наборе
//   значений (таблица, неверные строки красные). Промах → причина раунда (no) и близнец из набора; промах в близнеце →
//   его разбор, раунд засчитан «с помощью».
//   d: { rounds: [{ cond: 'hasKey ¤ lives > 0', names, a, yes, no, sets }], pool: [{ k, …тот же вид }],
//   options = ['&&', '||'], dataV(opt), codeOf?(R, opt) → L3 строк, type }. Тексты C[id]: say, ask, rounds[t] { goal, no },
//   twins[k] { goal, no }, hints, right, ok.
// =============================================================================
const pickCode = (R, sign) => byLang((l) => letsOf(R.names, R.sets[0]).concat(['if (' + R.cond.replace('¤', sign) + ') {', logL(R.yes, l), '} else {', logL(R.no, l), '}']));
function JssPick({ p, id, d }) {
  const pick = usePick();
  const c = C[id];
  const log = useLog();
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const rounds0 = useMemo(() => d.rounds.map((x, i) => Object.assign({}, x, { t: i })), []); // eslint-disable-line react-hooks/exhaustive-deps
  const tw = useTwinQueue(rounds0, d.pool);
  const RS = tw.q;
  const codeOf = d.codeOf || pickCode;
  const options = d.options || ['&&', '||'];
  const dataV = d.dataV || ((sg) => (sg === '&&' ? 'and' : sg === '||' ? 'or' : sg));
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
  const hints = hintsOf(c);
  const wantCode = pick(codeOf(R, R.a));
  const wantRuns = useMemo(() => jssRuns(wantCode, R.sets), [r, wantCode.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const wantOf = (vals) => { const j = R.sets.indexOf(vals); return wantRuns[j] ? wantRuns[j].lines[0] : null; };
  const code = ans ? pick(codeOf(R, ans)) : null;
  const runs = useMemo(() => (code ? jssRuns(code, R.sets) : null), [r, ans, code ? code.join('|') : '']); // eslint-disable-line react-hooks/exhaustive-deps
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
    if (r === RS.length - 1 && (ok || R.isTwin)) {
      put({ done: true });
      log({ screenId: id, type: d.type || 'pick-gap', correct: twinMiss.current === 0, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: lad.lv, rounds: d.rounds.length, twins: twins.current, twinMisses: twinMiss.current, solo: RS.filter((x, k) => !x.isTwin && !missR.current[k]).length });
      sayNow(joinL(m, c.ok), ok ? 'cheer' : 'smile');
      return;
    }
    if (ok) sayNow(m, 'smile');
    else sayNow(R.isTwin ? m : joinL(m, jssUi('twinNext')), 'think');
    setWaitNext(true);
  };
  const tplCode = pick(codeOf(R, '¤'));
  const slot = <span key="slot" className={'j6b-slot' + (ans ? ' is-set' : '') + (lad.lv >= 3 && !ans ? ' is-led' : '')}>{ans || '?'}</span>;
  const lines = runs ? runLines(shown.code, A, pick) : tplCode.map((t, i) => (t.indexOf('¤') >= 0 ? gapLine('l' + i, t, slot) : jsL('l' + i, 0, t)));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.ok : c.ask} hint={solved ? null : (msg || hintAt(lad.lv, hints))} err={!!msg} />
        <div className={'kz-scene j1-scene j1-pair j6-tblscene' + (d.cls ? ' ' + d.cls : ' j6b-s4')}>
          <div className="kz-col">
            <Dots RS={RS} r={r} done={!!ans} />
            <div className="j5-rule kz-a-drop" key={'g' + r}>{pick(T4.goal)}</div>
            <KzCode key={r + ':' + (ans || '')} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {!ans ? (
              <div className="j1-opts j6b-signs" key={'o' + r}>
                {options.map((sg) => (
                  <button key={sg} type="button" data-v={dataV(sg)} disabled={!canTap || solved || !!ans}
                    className={'j1-opt j6b-sign kz-a-drop' + (bad === sg ? ' is-bad' : '')} onClick={() => tap(sg)} translate="no">{sg}</button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="kz-col">
            {runs ? <JssTable2 rows={rows2(runs, wantOf, pick)} names={R.names} mark lit={failI >= 0 ? failI : null} /> : null}
            <JsOut items={runs ? A.shown : []} empty={UI.conEmpty} />
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// JssGap — условие (или кусок строки) в пропуск «¤» пишет ученик; «Запустить»; проверка прогонами jssGapCheck
//   (jss-core.jsx): пусто → русские буквы → разбор ввода → свои причины урока → «wrong» с первым неверным прогоном.
//   d: { tpl (L3 строк с «¤»), gapAt, sets, show, want | pass, reasons | check, varsOf, names, keys, max = 40,
//   ready(val), calc, type, okText(v), store (ключ: { cond: v } после верного), checklist (флаги из check: два-три
//   ключа по порядку C[id].checklist), who, cls }. Тексты C[id]: eyebrow, ask, goal?, ph, example, say, hints, msgs, ok.
// =============================================================================
const CHECK_SVG = <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
function Checklist({ items, keys, flags }) {
  const pick = usePick();
  const f = flags || {};
  return (
    <div className="j6b-check" translate="no">
      {items.map((t, i) => {
        const on = !!(f.all || f[keys[i]]);
        return <span key={i} className={'j6b-ci' + (on ? ' is-on' : flags ? ' is-off' : '')}><i>{on ? CHECK_SVG : null}</i>{pick(t)}</span>;
      })}
    </div>
  );
}
function JssGap({ p, id, d }) {
  const pick = usePick();
  const c = C[id];
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const max = d.max || 40;
  const ty = useTagTyping({ max });
  const [ok, setOk] = useState(solved);
  const [runN, setRunN] = useState(0);
  const base = pick(d.tpl);
  const codeOf = (v) => base.map((l) => l.replace('¤', v));
  const rowsOk = (v) => jssRowsFor(d, pick, jssRuns(codeOf(v), d.sets), null);
  const [shown, setShown] = useState(solved ? codeOf(rec.v) : null);
  const [tr, setTr] = useState(solved ? jsTrace(codeOf(rec.v)) : null);
  const [rows, setRows] = useState(solved ? rowsOk(rec.v) : null);
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const A = useTraceAnim(tr, runN);
  const T = useRunTask(hintsOf(c));
  const cm = jssCm(id, d.cm);
  const okT = solved && d.okText ? d.okText(rec.v, pick) : c.ok;
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? okT : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led = useIdleLed(canTap && !ok && !ty.val, 0);
  const [okNow, setOkNow] = useState(okT);
  const gapAt = d.gapAt != null ? d.gapAt : base.findIndex((l) => l.indexOf('¤') >= 0);
  const show = (code) => { setShown(code); setTr(jsTrace(code)); setRunN((x) => x + 1); };
  const run = () => {
    if (!canTap || ok) return;
    const v = gapAnswer(ty.val);
    if (!v) { T.miss(cm.empty, sayNow); return; }
    if (hasCyr(v)) { show(codeOf(v)); setRows(null); T.miss(cm.cyr, sayNow); return; }
    const res = jssGapCheck(d, id, v, codeOf, pick);
    setRows(res && res.rows ? res.rows : null);
    setFlags(res && res.flags ? res.flags : null);
    show(res && res.at ? withVals(codeOf(v), res.at) : codeOf(v));
    if (res && res.m) { T.miss(res.m, sayNow); return; }
    setRows(rowsOk(v));
    const t = d.okText ? d.okText(v, pick) : c.ok;
    setOkNow(t);
    T.hit(); sfx('win', true); setOk(true); put({ done: true, v: v });
    if (d.store) store.set(d.store, { cond: v });
    log(T.logRec(id, d.type || 'write-gap', d.store ? { ownRule: v } : null));
    sayNow(t, 'cheer');
  };
  const all = runLines(shown || base, tr ? A : null, pick, (i) => ({ cls: tr ? '' : (i > gapAt ? ' j2-dim' : '') })).map((x, i) => (
    i === gapAt && !ok ? gapLine('l' + i, base[i], gapOf('g', ty, T.setMsg, run, c.ph || L3('…', '…', '…'), c.ask, max, led, true), { cls: 'is-hl j1-line' + execCls(tr ? A : null, i + 1) }) : x));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? okNow : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j6-tblscene' + (d.cls ? ' ' + d.cls : '')}>
          <div className="kz-col">
            {c.goal ? <div className="j5-rule">{pick(c.goal)}</div> : null}
            {d.checklist ? <Checklist items={c.checklist} keys={d.checklist} flags={ok ? { all: true } : flags} /> : null}
            <KzCode lines={all} cls="kz-code-sm j1-js j1-num" />
            {tr && !jsErr(tr.items) ? <JsCalc steps={calcOf(d.calc, shown, tr, A.k)} /> : null}
            {!ok && T.lad.lv >= 3 && c.example ? <HelpCode code={pick(c.example)} /> : null}
          </div>
          <div className="kz-col">
            {rows ? <JssTable2 rows={rows} names={d.names} mark who={!!d.who} /> : null}
            {rows ? <JsOut anim={tr ? A : null} items={[]} empty={UI.conEmpty} /> : <JsSide anim={tr ? A : null} mem={[]} items={[]} />}
          </div>
        </div>
        {!ok ? <KeyRow keys={d.keys || []} ty={ty} canTap={canTap} onCheck={run} ready={d.ready ? d.ready(ty.val) : ty.val.trim().length > 4} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// JssOrder — порядок карточек (урок 11, сундуки): у Коди неверный порядок, ученик нажимает карточки по порядку;
//   последняя встаёт сама; в конце — таблица прогонов по значениям.
//   d: { cards: [{ key, label (код карточки), out (ключ OUT) }], order: [ключи], first: [ключи] (порядок Коди),
//   codeOf(order, lang, { val, open }) → строки, vals, letOf(n) → строка let, want(n) → ключ OUT, col (подпись столбца),
//   miss({ k, key, j }) → L3 (k — место, j — какой промах на этом месте), type }. Тексты C[id]: say, ask, ok, hints.
// =============================================================================
function JssOrder({ p, id, d }) {
  const pick = usePick();
  const lang = useLang();
  const c = C[id];
  const log = useLog();
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const N = d.order.length;
  const [k, setK] = useState(solved ? N : 0);
  const [bad, setBad] = useState(null);
  const [ledK, setLedK] = useState(null);
  const T = useRunTask(hintsOf(c));
  useEffect(() => { T.lad.clear(); }, [k]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'wonder' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || k >= N, spoken);
  const kodi = useMemo(() => d.codeOf(d.first, lang, {}), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const full = useMemo(() => d.codeOf(d.order, lang, {}), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const tr = useMemo(() => (k >= N ? jsTrace(full) : k === 0 ? jsTrace(kodi) : null), [k, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useTraceAnim(tr, k);
  const posMiss = useRef({});
  const wantOf = (n) => jssText(pick, d.want(n));
  const rows = k >= N ? tblRows(runSet(() => full, d.letOf, d.vals), wantOf, pick) : null;
  const tap = (key) => {
    if (!canTap || k >= N) return;
    if (key !== d.order[k]) {
      const j = posMiss.current[k] || 0; posMiss.current[k] = j + 1;
      shake(setBad, key);
      const hs = hintsOf(c);
      const m = j === 0 ? d.miss({ k, key, j }) : j === 1 ? hs[1] : hs[2];
      if (j >= 2) setLedK(k);
      T.miss(m, sayNow); return;
    }
    T.hit(); sfx('pop', true); setLedK(null);
    const nk = k + 1 >= N - 1 ? N : k + 1;
    setK(nk);
    if (nk >= N) {
      sfx('win', true); put({ done: true });
      log(T.logRec(id, d.type || 'order-cards', { missesByPlace: d.order.slice(0, N - 1).map((x, i) => posMiss.current[i] || 0) }));
      sayNow(c.ok, 'cheer');
    }
  };
  let lines;
  if (k === 0 || k >= N) lines = runLines(k === 0 ? kodi : full, A, pick);
  else {
    const part = d.codeOf(d.order.slice(0, k), lang, { open: true });
    const was = d.codeOf(d.order.slice(0, k - 1), lang, { open: true }).length;
    lines = runLines(part, null, pick, (i) => ({ cls: i >= was ? ' is-new' : '' }));
    lines.push(codeLine('cur', [<span key="cur" className="j2-caret" aria-hidden="true" />], { cls: 'is-hl j1-line' }));
  }
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={k >= N ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={k >= N ? c.ok : c.ask} hint={k >= N ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j6-tblscene' + (d.cls ? ' ' + d.cls : ' j6-s5')}>
          <div className="kz-col">
            <KzCode key={k === 0 ? 'kodi' : 'own'} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {k < N ? (
              <div className="j6-cards" translate="no">
                {d.cards.map((cd) => {
                  const used = d.order.slice(0, k).indexOf(cd.key) >= 0;
                  const led = (T.lad.lv >= 3 || ledK === k) && cd.key === d.order[k];
                  return (
                    <button key={cd.key} type="button" data-v={'c' + cd.key} disabled={!canTap || used} onClick={() => tap(cd.key)}
                      className={'j6-card' + (used ? ' is-used' : '') + (bad === cd.key ? ' is-bad' : '') + (led ? ' is-led' : '')}>
                      <code>{jsParts(cd.label)}</code><i aria-hidden="true">→</i><span>{pick(OUT[cd.out])}</span>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
          <div className="kz-col">
            {rows ? <RunTable rows={rows} col={d.col} /> : null}
            <JsOut anim={tr ? A : null} items={[]} empty={UI.conEmpty} />
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// JssFix — найди и почини: нажать сломанную строку → под кодом исправления (перемешаны) → код прогоняется по таблице.
//   Неверное исправление → причина (fixNo[ключ]) и ступень помощи; строку нужно нажать снова. Ступени: hint1 → hint2 →
//   hint3Line (строка не найдена) / hint3 (варианты открыты).
//   d: { rounds: [{ code (L3 строк с «¤»), at (строка с поломкой, с 0), bad (условие с поломкой),
//   fixes: [['ok', условие], [ключ, условие] …], names, sets, want(vals) → [ключи OUT по порядку], notes?: { строка: ключ
//   текста }, sayKey? (реплика начала раунда) }], fixLine(cond) → текст варианта (по умолчанию 'if (…) {'), type }.
//   Тексты C[id]: say, ask, askFix, rounds[r] { why, fixNo, wrongLine, hint1, hint2, …notes }, hint3, hint3Line, right, ok.
// =============================================================================
function JssFix({ p, id, d }) {
  const pick = usePick();
  const c = C[id];
  const log = useLog();
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const RD = d.rounds;
  const last = RD.length - 1;
  const [r, setR] = useState(solved ? last : 0);
  const [found, setFound] = useState(false);
  const [fix, setFix] = useState(solved ? 0 : null);
  const [okR, setOkR] = useState(solved);
  const [order, setOrder] = useState(() => shuffled(RD[0].fixes.length));
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const [runN, setRunN] = useState(0);
  const lineMiss = useRef(0), fixMiss = useRef(0);
  const [waitNext, setWaitNext] = useState(false);
  const lad = useKzLadder(!solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'wonder' }]);
  useEffect(() => { lad.clear(); setMsg(null); if (r > 0 && !solved && RD[r].sayKey) sayNow(c[RD[r].sayKey] || c.rounds[r][RD[r].sayKey], 'explain'); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const R = RD[r];
  const TR = c.rounds[r];
  const base = pick(R.code);
  const codeWith = (cond) => base.map((l) => l.replace('¤', cond));
  const runs = useMemo(() => (fix != null ? jssRuns(codeWith(R.fixes[fix][1]), R.sets, R.at + 1) : null), [r, fix, base.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const okRun = (x) => !x.err && x.lines.join('\n') === R.want(x.vals).map((k) => jssText(pick, k)).join('\n');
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
      sfx('pop', true); setFound(true); setFix(null); setOrder(shuffled(R.fixes.length)); setMsg(null);
      return;
    }
    lineMiss.current += 1; shake(setBad, i); sfx('soft', true);
    const nk = R.notes && R.notes[i];
    say(nk ? (TR[nk] || c[nk]) : TR.wrongLine, 'think');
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
        log({ screenId: id, type: d.type || 'fix-line', correct: true, firstTry: lineMiss.current + fixMiss.current === 0, attempts: RD.length + lineMiss.current + fixMiss.current, hints: lad.asked.current, depth: lad.lv, lineMisses: lineMiss.current, fixMisses: fixMiss.current });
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
  const fixLine = d.fixLine || ((cond) => 'if (' + cond + ') {');
  const ask = found && !okR ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || hintAt(lad.lv, hints))} err={!!msg} />
        <div className={'kz-scene j1-scene j1-pair j6-tblscene' + (d.cls ? ' ' + d.cls : ' j6-s7')}>
          <div className="kz-col">
            <span className="j1-dots">{RD.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {found && !okR ? (
              <div className="j6-fixes" translate="no">
                {order.map((j) => (
                  <button key={r + ':' + j} type="button" data-v={'f' + R.fixes[j][0]} disabled={!canTap} onClick={() => pickFix(j)}
                    className={'j5-lineb kz-a-drop' + (lad.lv >= 3 && R.fixes[j][0] === 'ok' ? ' is-led' : '')}><code>{jsParts(fixLine(R.fixes[j][1]))}</code></button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="kz-col">
            {runs && (okR || !found) ? <JssTable2 rows={runs.map((x) => ({ vals: x.vals, sides: x.sides, out: x.err ? pick(UI.err) : x.lines.length ? x.lines.join(' · ') : '—', ok: okRun(x) }))} names={R.names} mark lit={failI >= 0 ? failI : null} /> : null}
            <JsSide anim={A} />
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// JssFinal — вывод части / итог урока: программа ученика (из store) по шагам, таблица прогонов (если есть sets),
//   плашки «что умеем» (загораются под свою реплику), следующий урок, «Завершить» (finish: true) или «Дальше».
//   d: { prog(store, pick, lang) → строки кода, sets?, names?, pass?, roles: { ключ: цвет }, calc, finish = true, cls }.
//   Тексты C[id]: eyebrow, ask, roles { ключ: L3 }, say: [{ k, text }] (k — какая плашка горит; 'own' — таблица).
//   UI.next — название следующего урока.
// =============================================================================
function JssFinal({ p, id, d }) {
  const pick = usePick();
  const lang = useLang();
  const c = C[id];
  const store = useStore();
  const prog = d.prog(store, pick, lang);
  const runs = useMemo(() => (d.sets ? jssRuns(prog, d.sets) : null), [prog.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === c.say.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  const tr = useMemo(() => (runs ? runs[0].tr : jsTrace(prog)), [prog.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useTraceAnim(tr);
  const passT = jssText(pick, d.pass);
  const fin = d.finish !== false;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={fin ? <><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></> : navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <div className={'kz-scene j1-scene j1-end' + (d.cls ? ' ' + d.cls : '')}>
          <div className="j1-endpair">
            <div className="j4-endcode"><KzCode lines={runLines(prog, A, pick)} cls="kz-code-sm j1-js j1-num" /><JsCalc steps={calcOf(d.calc, prog, tr, A.k)} /></div>
            {runs ? <JssTable2 rows={rows2(runs, null, pick).map((x, i) => Object.assign(x, { ok: passT ? runs[i].lines.indexOf(passT) >= 0 : true }))} names={d.names} who mark cls={curK === 'own' ? 'is-on' : ''} /> : <JsSide anim={A} />}
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(d.roles).map((k) => (
              <span key={k} className={'kz-role' + (curK === k ? ' is-on' : '')} style={{ '--jc': d.roles[k] }}>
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
// РЕЕСТР И КОРЕНЬ. Экран урока — { id, code, kind, d } (kind: hook, show, predict, cards, pick, gap, order, fix, final)
//   или { id, code, Comp } — свой экран урока. JssLesson — корень; урок экспортирует его со своими META и SCREENS.
// =============================================================================
const JSS_KINDS = { hook: JssHook, show: JssShow, predict: JssPredict, cards: JssCards, pick: JssPick, gap: JssGap, order: JssOrder, fix: JssFix, final: JssFinal };
function jssScreens(list) {
  return list.map((s) => {
    if (s.Comp) return s;
    const K = JSS_KINDS[s.kind];
    if (!K) throw new Error('jsscreens: неизвестный вид экрана ' + s.kind);
    const Comp = ({ p }) => <K p={p} id={s.id} d={s.d || {}} />;
    return Object.assign({}, s, { Comp });
  });
}
function JssLesson({ props, screens, meta, artifact }) {
  const { studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit } = props;
  setLmsVoice(voiceGender);
  const R = useLessonRoot({
    meta: meta, total: screens.length, studentName, lang, ttsApiBase, ttsKey, studentUuid: studentUuid || student_uuid, onFinished, startAt, onExit,
    extraPayload: (store) => ({ artifact: artifact ? artifact(store) : null })
  });
  useParallax();
  const cur = screens[R.i];
  const Comp = cur.Comp;
  const nextId = screens[R.i + 1] && screens[R.i + 1].id;
  useEffect(() => {
    if (!R.audio || !R.audio.warm) return undefined;
    const t = setTimeout(() => {
      R.audio.warm(heroLines(C[cur.id], R.lang).concat(heroLines(C[nextId], R.lang)).map((s) => spokenHtml(s, R.lang)));
    }, 700);
    return () => clearTimeout(t);
  }, [cur.id, nextId, R.lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = useKzTransition(cur.id + ':' + R.runN);
  const p = { screen: R.i, total: screens.length, next: go(R.next, 1), prev: R.i > 0 ? go(R.prev, -1) : null, finish: R.finish, name: R.displayName };
  return (
    <R.Shell css={LESSON_CSS + CANON_UI_CSS}>
      <SpokenTags>
        {!R.done ? <Comp key={cur.id + ':' + R.runN} p={p} /> : null}
      </SpokenTags>
    </R.Shell>
  );
}
