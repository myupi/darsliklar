// =============================================================================
// УРОК 24 «DOM: querySelectorAll» — экраны (решение docs/resheniya-js/urok-24/01 → 02 → 03; главнее urok-23/03, затем 03).
// Слой страницы — ../jsengine/dom.part.jsx (Урок 23) и ../jsengine/dom2.part.jsx (список: HtmlPane2, DomPage2, DomMem2, useDomAnim2).
// Раскладка — как в Уроке 23: слева index.html (только чтение) и script.js, справа окно Chrome (страница и консоль) и «Память».
// =============================================================================
Object.assign(JE_UI, JEX, { len: UI.lenLabel });
const cLog = (expr) => 'console.log(' + expr + ');';
const O = (k, l) => jssOutL(k, l);
const lit = (s) => L3(s, s, s);
const errOf = (tr) => tr.items.find((x) => x.type === 'err' && !x.inf) || null;
const isRef = (e) => !!e && /ReferenceError/.test(e.text);
const isTyp = (e) => !!e && /TypeError/.test(e.text);
const isBadSel = (e) => !!e && /is not a valid selector|The provided selector is empty/.test(e.text);
const isSynE = (tr, e) => !!e && (tr.syn || (/SyntaxError/.test(e.text) && !isBadSel(e)));
const isInf = (tr) => !!tr && tr.items.some((x) => x.inf && x.why === 'loop');
const refName = (e) => { const m = e && /ReferenceError: ([\w$]+) is not defined/.exec(e.text); return m ? m[1] : null; };
const reEsc = (x) => x.replace(/[$]/g, '\\$');
const stripSemi = (x) => JS_Q(x).trim().replace(/;\s*$/, '').trim();
const unQ = (v) => v.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, '""');
const nameIn = (txt, n) => new RegExp('(^|[^\\w$.])' + reEsc(String(n)) + '(?![\\w$])').test(unQ(txt));
const kp = (list, pre) => list.map((x, i) => (React.isValidElement(x) ? React.cloneElement(x, { key: pre + i }) : x));
const frag = (k, x) => <React.Fragment key={k}>{x}</React.Fragment>;
const CYR = /[Ѐ-ӿ]/;
const sameSet = (a, b) => a.length === b.length && a.every((x) => b.indexOf(x) >= 0);
const sameSeq = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
function useHelpMax(lad) {
  const m = useRef(0);
  if (lad.lv > m.current) m.current = lad.lv;
  return m;
}
const helpOf = (m, third, misses) => ({ selfSolved: !third && m.current < 3 && !misses, helped: !!third || m.current > 0 });
// У каждого промаха свой невидимый хвост — панель ошибки открывается и на той же причине; в голос хвост не уходит.
const zwN = (m, n) => { if (!m || typeof m !== 'object') return m; const o = {}; for (const k in m) o[k] = m[k] + '​'.repeat(n); return o; };
const missN = (T, m, sayNow) => { T.miss(m, sayNow); T.setMsg(zwN(m, T.st.current.misses)); };

// ── Страницы (тексты — OUT языка урока; имена class и id — английские) ──────────────────────────────────────────────
const MENU = ['h1', 'score', 'hint', 'l1', 'l2', 'l3', 'start'];
const MENU5 = ['h1', 'score', 'hint', 'l1', 'l2', 'l3', 'l4', 'l5', 'start'];   // S5: скрытая страница — пять уровней
const SHOP = ['sh', 'coins', 'it1', 'it2', 'it3', 'b1', 'b2'];
const SHOP_KEY = ['sh', 'coins', 'it1', 'it2', 'it3', 'key', 'b1', 'b2'];        // S7: скрытая страница «Narsalar», «Abzaslar»
const SHOP_TRADE = ['sh', 'coins', 'it1', 'it2', 'it3', 'b1', 'b2', 'b3'];       // S7: скрытая страница «Tugmalar»
const LINE_OF = {
  h1: (l) => '<h1>' + O('title', l) + '</h1>',
  score: (l) => '<p id="score">' + O('score', l) + '</p>',
  hint: (l) => '<p class="hint">' + O('hint', l) + '</p>',
  l1: (l) => '<button class="level">' + O('level1', l) + '</button>',
  l2: (l) => '<button class="level">' + O('level2', l) + '</button>',
  l3: (l) => '<button class="level">' + O('level3', l) + '</button>',
  l4: (l) => '<button class="level">' + O('level4', l) + '</button>',
  l5: (l) => '<button class="level">' + O('level5', l) + '</button>',
  start: (l) => '<button id="start">' + O('start', l) + '</button>',
  sh: (l) => '<h1>' + O('shop', l) + '</h1>',
  coins: (l) => '<p id="coins">' + O('coins', l) + '</p>',
  it1: (l) => '<p class="item">' + O('sword', l) + '</p>',
  it2: (l) => '<p class="item">' + O('shield', l) + '</p>',
  it3: (l) => '<p class="item">' + O('potion', l) + '</p>',
  key: (l) => '<p class="item">' + O('key', l) + '</p>',
  b1: (l) => '<button class="buy">' + O('buyBtn', l) + '</button>',
  b2: (l) => '<button class="buy">' + O('sellBtn', l) + '</button>',
  b3: (l) => '<button class="buy">' + O('tradeBtn', l) + '</button>'
};
function mkPage(keys, l) {
  const shop = keys[0] === 'sh';
  const title = shop ? O('shop', l) : O('title', l);
  return { pg: domPage(keys.map((k) => LINE_OF[k](l)), { title }), keys, title, shop };
}
const nodeOf = (P, k) => { const i = P.keys.indexOf(k); return P.pg.nodes.find((n) => n.ln === i && n.tag !== 'html') || null; };
const ixOf = (P, k) => { const n = nodeOf(P, k); return n ? n.ix : null; };
const ixsOf = (P, ks) => ks.map((k) => ixOf(P, k)).filter((x) => x != null);
const keyOf = (P, ix) => { const n = P.pg.nodes[ix]; return n && n.ln != null ? P.keys[n.ln] : null; };
const newLines = (P, base) => P.keys.map((k, i) => (base.indexOf(k) < 0 ? i : -1)).filter((i) => i >= 0);
const useLessonPage = (keys) => { const lang = useLang(); return useMemo(() => mkPage(keys, lang), [keys, lang]); }; // eslint-disable-line react-hooks/exhaustive-deps
// Найденное списком в коробке name (номера узлов) или null, если в коробке не список.
const listIx = (tr, name) => { const b = domBox(tr, name); return isDomList(b) ? b.items.map((x) => x.n.ix) : null; };
const logsOf = (tr) => tr.items.filter((x) => x.type === 'log');
// Текст строки консоли для таблицы прогонов: у элемента — его текст, иначе — как в консоли.
const logTxt = (x) => { const v = x.vals && x.vals.length === 1 ? x.vals[0] : undefined; return isDomEl(v) ? v.n.text : x.text; };

// ── Сцена: код (заголовок for с частями, читаемое горит), «Hisob», окно Chrome, «Память» ─────────────────────────────
function forParts(tt, A, n) {
  const m = DOM_FOR_HEAD.exec(tt);
  if (!m) return null;
  const segs = m[1].split(';');
  if (segs.length !== 3) return null;
  const on = A && A.step && A.step.line === n && A.step.loop ? { init: 0, test: 1, upd: 2 }[A.step.loop] : -1;
  let out = kp(jsParts('for ('), 'f');
  segs.forEach((s, j) => {
    const inner = on === j ? domRdParts(s.trim(), A.mem) : jsParts(s.trim());
    out.push(<span key={'p' + j} className={'j11-pt' + (on === j ? ' is-on' : '')}>{React.Children.toArray(spaced1(kp(inner, 'q' + j)))}</span>);
    if (j < 2) out.push(<span key={'sc' + j} className="j1-punc">;</span>, ' ');
  });
  return out.concat(kp(jsParts(')' + (m[2] ? ' {' : '')), 'e'));
}
function codeLines(code, A, extra) {
  return code.map((t, i) => {
    const n = i + 1;
    const ex = extra ? extra(i) : {};
    const o = Object.assign({}, ex, { cls: (A ? execCls(A, n) : '') + (ex.cls || '') });
    delete o.parts;
    const tt = String(t).trim();
    const parts = ex.parts || forParts(tt, A, n) || (A && !A.scanning && A.cur === n && A.k ? domRdParts(tt, A.mem) : jsParts(tt));
    return codeLine('l' + i, parts, Object.assign({ d: indOf(t), cls: 'j1-line' }, o));
  });
}
function LoopCode({ A, code, ...rest }) {
  const lang = useLang();
  const hi = code ? code.findIndex((l) => /^\s*for\s*\(/.test(l)) : -1;
  const cnt = A && A.loops && hi >= 0 ? A.loops[hi + 1] : 0;
  return (
    <div className="j11-cw">
      <KzCode {...rest} />
      {cnt > 0 ? <span key={'lap' + cnt} className="j11-lap" translate="no">{fillL(JE_UI.iter, { n: cnt })[lang]}</span> : null}
    </div>
  );
}
const Hisob = ({ code, tr, A }) => {
  const s = A && A.k && tr && !A.errLine && !A.scanning ? lastCalc(code, tr, A.k) : [];
  return s.length ? <JsCalc steps={s} cls="j9-calc" noTruthy /> : null;
};
// Консоль: «… ещё N строк» и спокойная строка остановки цикла (как в Уроках 19–22).
const conItems = (list, pick) => (list || []).map((x) => (x.type === 'more' ? { type: 'more', text: pick(jeFill(JE_UI.more, { n: x.n })), line: x.line } : x.inf && x.why === 'loop' ? { type: 'stop', text: pick(JE_UI.loopStop), line: x.line } : x));
function DomSide({ P, A, st, onPick, empty }) {
  const pick = usePick();
  const S = Object.assign({ scanAt: A ? A.scanAt : null, found: A ? A.found : [], fidx: A ? A.fidx : null, hot: A ? A.hot : null, dim: A ? A.dim : false }, st || {});
  return (
    <div className="j13-side">
      <DomWin title={P.title} items={conItems(A ? A.shown : [], pick)} empty={empty || UI.conEmpty} found={A ? A.foundOne : null}>
        <DomPage2 page={P.pg} st={S} onPick={onPick} labels={{ target: UI.target }} cls={P.shop ? 'j13b-shop' : ''} />
      </DomWin>
      <DomMem2 mem={A ? A.mem : []} reads={A ? A.reads : null} />
    </div>
  );
}
const HtmlSide = ({ P, A, scanAt, newLn, found, lit }) => (
  <HtmlPane2 page={P.pg} scanAt={scanAt !== undefined ? scanAt : A ? A.scanAt : null} found={found || (A ? A.found : [])} lit={lit !== undefined ? lit : A ? A.hot : null} newLn={newLn} />
);
// Таблица кругов (Урок 20): i · условие · list[i]; строка на каждую проверку условия, последняя — false; upto — сколько шагов показано.
function lapRows(code, tr, upto, name) {
  const st = (tr && tr.steps) || [];
  const tests = [];
  st.forEach((s, j) => { if (s.loop === 'test' && s.cond != null) tests.push(j); });
  return tests.filter((j) => upto == null || j + 1 <= upto).map((j) => {
    const s = st[j];
    const bi = (s.mem || []).find((x) => x.name === 'i' && !x.fr);
    const bl = (s.mem || []).find((x) => x.name === name && !x.fr);
    const q = bl ? domSeq(bl.val) : null;
    const i = bi ? bi.val : null;
    let val = '—', und = false;
    if (s.cond) { const it = q && typeof i === 'number' ? q[i] : undefined; und = !it; val = it ? domLabel(it.n) : 'undefined'; }
    return { i: bi ? String(i) : '', cond: !!s.cond, val, und };
  });
}
function LapTable({ code, tr, upto, name }) {
  const pick = usePick();
  const rows = lapRows(code, tr, upto, name).slice(0, 12);
  return (
    <div className="j6-tbl j11-tbl j13b-tbl" translate="no">
      <div className="j6-tbl-h"><span>{pick(UI.colI)}</span><span>{pick(UI.colCond)}</span><span>{name + '[i]'}</span></div>
      {rows.map((r, i) => (
        <div key={i} className={'j6-tbl-r kz-a-drop ' + (r.cond ? 'is-t' : 'is-f')} style={{ '--dl': (i * 0.06) + 's' }}>
          <b>{r.i}</b><span className={r.cond ? 'is-t' : 'is-f'}>{r.cond ? 'true' : 'false'}</span><span className={r.und ? 'is-u' : ''}>{r.val}</span>
        </div>
      ))}
    </div>
  );
}
// Полоса поиска без запуска: проходит по строкам до конца; hits — подходящие узлы, уже пройденные полосой (третья ступень S2).
function useScanPass(page, scan, on, loop, hitSet) {
  const vis = useMemo(() => (page && scan ? domScanVis(page, scan) : []), [page, scan]);
  const [st, setSt] = useState({ at: null, hits: [] });
  useEffect(() => {
    if (!on || !vis.length) { setSt({ at: null, hits: [] }); return undefined; }
    let i = 0, alive = true, hits = [];
    const tms = [];
    const tick = () => {
      if (!alive) return;
      if (i < vis.length) { const v = vis[i]; if (hitSet && hitSet.indexOf(v) >= 0) hits = hits.concat([v]); setSt({ at: v, hits }); i += 1; tms.push(setTimeout(tick, reduceMotion() ? 40 : 300)); return; }
      if (loop) { i = 0; tms.push(setTimeout(() => { hits = []; setSt({ at: null, hits: [] }); tms.push(setTimeout(tick, 700)); }, 1200)); } else tms.push(setTimeout(() => setSt({ at: null, hits }), 500));
    };
    tick();
    return () => { alive = false; tms.forEach(clearTimeout); };
  }, [on, vis]); // eslint-disable-line react-hooks/exhaustive-deps
  return st;
}
const L_LEVELS = 'let levels = document.querySelectorAll(".level");';
const LOOP_OF = (name, cond) => ['for (let i = 0; ' + cond + '; i++) {', '  ' + cLog(name + '[i]'), '}'];

// ── H2 · HOOK «Все сразу»: варианты — мини-консоли; первая фраза сразу, потом запуск, потом Коди ошибается ─────────────
const H2_CODE = [L_LEVELS, cLog('levels')];
const H2_RIGHT = 1;
const btnL = (k) => (l) => LINE_OF[k](l);
const H2_OPTS = [[btnL('l1')], ['NodeList(3) [button.level, button.level, button.level]'], [btnL('l1'), btnL('l2'), btnL('l3')], ['null']];
const mcl = (x, l) => (typeof x === 'function' ? x(l) : x);
const MiniCon = ({ o, lang }) => <span className="j7-mc j13b-mc">{o.map((x, j) => { const s = mcl(x, lang); const er = s[0] === '!'; return <span key={j} className={'j7-mcl' + (s === 'null' || s === 'undefined' ? ' je-null' : '') + (er ? ' is-err' : '')}>{er ? s.slice(1) : s}</span>; })}</span>;
function H2({ p }) {
  const lang = useLang();
  const c = C.h2;
  const log = useLog();
  const P = useLessonPage(MENU);
  const [rec, put] = useRec('h2');
  const solved = !!(rec && rec.done);
  const [ch, setCh] = useState(solved ? rec.i : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'wonder' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tr = useMemo(() => (ch != null ? domTrace(H2_CODE, P.pg) : null), [ch, P]);
  const A = useDomAnim2(tr, 0, 560, 240, H2_CODE);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const tap = (i) => {
    if (!canTap || ch != null) return;
    const t = domTrace(H2_CODE, P.pg);
    sfx(i === H2_RIGHT ? 'ok' : 'pop', true); setCh(i);
    log({ screenId: 'h2', type: 'hook-guess', correct: i === H2_RIGHT, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i });
    sayNow(i === H2_RIGHT ? c.right : c.wrong, i === H2_RIGHT ? 'smile' : 'wonder');
    tm.current = setTimeout(() => { put({ done: true, i: i }); sayNow(c.say[1], 'wonder'); }, domMs2(t, 560, 240) + 300);
  };
  const on = ch != null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} />
        <div className={'kz-scene j1-scene j1-pair j1-predict j7-pred j9 j9m j13 j13b j13b-h2' + (on ? ' is-on' : ' is-norun')}>
          <div className="kz-col">
            <HtmlSide P={P} A={on ? A : null} />
            <KzCode lines={codeLines(H2_CODE, on ? A : null)} cls="kz-code-sm j1-js j1-num" />
            {on && tr ? <Hisob code={H2_CODE} tr={tr} A={A} /> : null}
            <div className={'j1-opts j7-opts j11-opts j13b-opts' + (on ? ' is-answered' : '')}>
              {H2_OPTS.map((o, i) => (
                <button key={i} type="button" data-v={'o' + i} disabled={!canTap || on} onClick={() => tap(i)}
                  className={'j1-opt j7-opt kz-a-drop' + (on && i === H2_RIGHT ? ' is-ok' : '') + (ch === i && i !== H2_RIGHT ? ' is-bad' : '')} translate="no">
                  <MiniCon o={o} lang={lang} />
                </button>
              ))}
            </div>
          </div>
          <div className="kz-col"><DomSide P={P} A={on ? A : null} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S1, S3 · SHOW: запуски фазами; полоса идёт до конца index.html; остановки по шагу, кругу или в конце ──────────────
// phases[i]: { code, stops: [{ at: шаг | 'end', lap: круг, say: [номер steps | 'riddle'], poses }], newAt, ms (доля паузы), scan (мс), table }.
function stopAt(code, tr, st) {
  if (st.at != null) return st.at === 'end' ? tr.n : st.at;
  const body = code.findIndex((l) => /^\s*for\s*\(/.test(l)) + 2;
  let n = 0;
  for (let j = 0; j < tr.steps.length; j += 1) if (tr.steps[j].line === body && !tr.steps[j].loop) { n += 1; if (n === st.lap) return j + 1; }
  return tr.n;
}
function DomShow({ p, id, d }) {
  const pick = usePick();
  const c = C[id];
  const P = useLessonPage(MENU);
  const phases = d.phases;
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const lang = useLang();
  const codes = useMemo(() => phases.map((ph) => (typeof ph.code === 'function' ? ph.code(lang) : ph.code)), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const trs = useMemo(() => codes.map((cd) => domTrace(cd, P.pg)), [codes, P]);
  const last = phases.length - 1;
  const [ph, setPh] = useState(solved ? last : 0);
  const [k, setK] = useState(solved ? 99999 : 0);
  const [s, setS] = useState(-1);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say, pose: 'explain' }]);
  const rm = reduceMotion() ? 0.05 : 1;
  const steps = [];
  phases.forEach((pl, i) => {
    const T = trs[i];
    const f = (pl.ms || 1) * rm;
    const sc = (pl.scan || 260) * rm;
    steps.push({ act: () => { setPh(i); setK(0); setS(-1); } });
    steps.push({ wait: 700 * rm });
    let from = 1;
    const stepTo = (to) => {
      for (let x = from; x <= to; x += 1) {
        const xx = x;
        const st = T.steps[xx - 1];
        const vis = st && st.scan ? domScanVis(T.page, st.scan) : [];
        steps.push({ act: () => { sfx('pop', true); setK(xx); setS(vis.length ? 0 : -1); } });
        for (let j = 1; j < vis.length; j += 1) { const jj = j; steps.push({ wait: sc }); steps.push({ act: () => setS(jj) }); }
        if (vis.length) { steps.push({ wait: 320 * f }); steps.push({ act: () => setS(-1) }); }
        steps.push({ wait: 800 * f });
      }
      from = Math.max(from, to + 1);
    };
    pl.stops.forEach((sp) => {
      stepTo(stopAt(codes[i], T, sp));
      sp.say.forEach((n, j) => steps.push({ say: [{ text: n === 'riddle' ? c.riddle : c.steps[n], pose: (sp.poses && sp.poses[j]) || 'point' }] }));
    });
    stepTo(T.n);
    steps.push({ act: () => setK(99999) });
    steps.push({ wait: 400 * rm });
  });
  steps.push({ act: () => put({ done: true }) });
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = codes[ph];
  const T = trs[ph];
  const A = k === 0 ? null : domView2(T, k, s, code);
  const newAt = phases[ph].newAt || [];
  const lines = codeLines(code, A, (i) => ({ cls: (k === 0 ? ' j2-dim' : '') + (newAt.indexOf(i) >= 0 ? ' is-new j7-newl' : '') }));
  const tbl = phases[ph].table && A && A.loops && Object.keys(A.loops).length;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className={'kz-scene j1-scene j1-pair j9 j9m j13 j13b j13-show j13b-show' + (tbl ? ' has-tbl' : '')}>
          <div className="kz-col">
            <span className="j5-runs">{phases.map((x, i) => <i key={i} className={i < ph ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(UI.runN)} {i + 1}</i>)}</span>
            <HtmlSide P={P} A={A} />
            <LoopCode key={ph} A={A} code={code} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {A ? <Hisob code={code} tr={T} A={A} /> : null}
            {tbl ? <LapTable code={code} tr={T} upto={A.k} name={phases[ph].list || 'levels'} /> : null}
          </div>
          <div className="kz-col"><DomSide P={P} A={A} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}
const S1_D = { phases: [
  { code: [L_LEVELS, cLog('levels')], stops: [{ at: 'end', say: [0], poses: ['explain'] }] },
  { code: [L_LEVELS, cLog('levels.length'), cLog('levels[2]')], newAt: [1, 2], stops: [{ at: 'end', say: [1], poses: ['point'] }] },
  { code: [L_LEVELS].concat(LOOP_OF('levels', 'i < levels.length')), newAt: [1, 2, 3], ms: 0.7, table: true, stops: [{ lap: 1, say: [2], poses: ['explain'] }, { at: 'end', say: [3], poses: ['smile'] }] }
] };
const L_COINS = 'let coins = document.querySelectorAll(".coin");';
const S3_D = { phases: [
  { code: [L_COINS, cLog('coins')], stops: [{ at: 'end', say: ['riddle'], poses: ['shy'] }] },
  { code: (l) => [L_COINS, cLog('coins.length')].concat(LOOP_OF('coins', 'i < coins.length'), [cLog('"' + O('done', l) + '"')]), newAt: [1, 2, 3, 4, 5], ms: 0.85, stops: [{ at: 'end', say: [0], poses: ['point'] }] },
  { code: ['let one = document.querySelector(".coin");', 'let all = document.querySelectorAll(".coin");', cLog('one'), cLog('all')], newAt: [0, 1, 2, 3], ms: 0.75, scan: 170, stops: [{ at: 'end', say: [1], poses: ['smile'] }] }
] };

// ── S2 · PREDICT «Отметь всё, что найдётся»: нажатие отмечает / снимает; «Tekshirish»; запуск; реакция после запуска ───
const S2_ROUNDS = [
  { sel: 'button', twin: { sel: '.level' } },
  { sel: '#start', twin: { sel: '#score' } },
  { sel: 'p', twin: { sel: '.hint' } }
];
const S2_MS = 460, S2_SCAN = 220;
const s2Code = (sel) => ['let found = document.querySelectorAll("' + sel + '");', cLog('found')];
function S2({ p }) {
  const pick = usePick();
  const c = C.s2;
  const log = useLog();
  const P = useLessonPage(MENU);
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => S2_ROUNDS.map((R, i) => Object.assign({}, R, { ri: i, why: c.rounds[i].why, extra: c.rounds[i].extra, twin: Object.assign({}, R.twin, { ri: i, why: c.rounds[i].twin.why }) })), []); // eslint-disable-line react-hooks/exhaustive-deps
  const tw = useTwinQueue(base);
  const RS = tw.q;
  const [r, setR] = useState(solved ? base.length - 1 : 0);
  const R = RS[r];
  const code = s2Code(R.sel);
  const tr = useMemo(() => domTrace(code, P.pg), [P, code[0]]); // eslint-disable-line react-hooks/exhaustive-deps
  const F = useMemo(() => listIx(tr, 'found') || [], [tr]);
  const [marked, setMarked] = useState(solved ? F : []);
  const [checked, setChecked] = useState(solved);
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const misses = useRef(0), taps = useRef(0), twins = useRef(0), twinMiss = useRef(0), picked = useRef([]);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const A = useDomAnim2(checked ? tr : null, r, S2_MS, S2_SCAN, code);
  const [waitNext, setWaitNext] = useState(false);
  const tm = useRef(null), tmSay = useRef(null);
  useEffect(() => () => { clearTimeout(tm.current); clearTimeout(tmSay.current); }, []);
  useEffect(() => {
    if (!waitNext || !spoken || (checked && A.fresh)) return;
    setWaitNext(false);
    tm.current = setTimeout(() => { setR((x) => x + 1); setMarked([]); setChecked(false); }, reduceMotion() ? 200 : 900);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  // Третья ступень: полоса до конца index.html, подходящие строки загораются; на странице отметок нет.
  const scan0 = tr.steps[0] ? tr.steps[0].scan : null;
  const pass = useScanPass(P.pg, scan0, !checked && !solved && lad.lv >= 3, true, F);
  const hints = [c.hints[0], c.hints[1], c.hint3];
  const toggle = (ix) => {
    if (!canTap || solved || checked || waitNext || !keyOf(P, ix)) return;
    sfx('tap', true);
    setMarked((m) => (m.indexOf(ix) >= 0 ? m.filter((x) => x !== ix) : m.concat([ix])));
  };
  const check = () => {
    if (!canTap || solved || checked || waitNext || !marked.length) return;
    taps.current += 1;
    picked.current.push(marked.length);
    const ok = sameSet(marked, F);
    const extra = marked.filter((x) => F.indexOf(x) < 0);
    const miss = F.filter((x) => marked.indexOf(x) < 0);
    setChecked(true);
    let m = null;
    if (ok) { sfx('ok', true); setMsg(null); } else {
      misses.current += 1; sfx('soft', true); if (extra.length) shake(setBad, extra[0]);
      if (R.isTwin) twinMiss.current += 1;
      if (misses.current >= 2) lad.bump();
      const first = F.length > 1 && marked.length === 1 && marked[0] === F[0];
      if (R.isTwin) m = joinL(first ? c.msgs.firstOnly : extra.length ? c.msgs.extraTwin : c.msgs.miss, R.why);
      else m = first ? c.msgs.firstOnly : extra.length ? R.extra : R.ri === 0 && miss.length === 1 && miss[0] === ixOf(P, 'start') ? c.msgs.missStart : c.msgs.miss;
      if (!R.isTwin && tw.add(r)) twins.current += 1;
    }
    const mz = m && zwN(m, misses.current);
    const lastR = (ok || R.isTwin) && r === RS.length - 1;
    const speech = ok ? joinL(praiseAt(c.right, R.ri), R.why) : m;
    const twinAfter = !ok && !R.isTwin && !lastR;
    clearTimeout(tmSay.current);
    tmSay.current = setTimeout(() => {
      if (mz) setMsg(mz); // М9: панель — когда рамки уже нарисованы, вместе с речью
      if (lastR) {
        put({ done: true });
        const solo = RS.filter((x) => !x.isTwin).length - twins.current;
        log({ screenId: 's2', type: 'predict-all', correct: twinMiss.current === 0 && hm.current < 3, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3 && misses.current === 0, helped: hm.current > 0 || misses.current > 0, rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo, picked: picked.current.slice() });
        sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
        return;
      }
      sayNow(speech, ok ? 'smile' : 'think');
      if (twinAfter) say(jssUi('twinNext'), 'explain');
      setWaitNext(true);
    }, domMs2(tr, S2_MS, S2_SCAN));
  };
  const done = checked && !A.fresh;
  const okS = done ? marked.filter((x) => F.indexOf(x) >= 0) : [];
  const st = { chosen: checked && done ? marked.filter((x) => F.indexOf(x) < 0) : marked, ok: okS, bad };
  if (pass.at != null || pass.hits.length) { st.scanAt = pass.at; }
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <div className="kz-scene j1-scene j1-pair j9 j9m j13 j13b j13-pred j13b-s2">
          <div className="kz-col">
            <Dots RS={RS} r={r} done={checked} />
            <HtmlSide P={P} A={checked ? A : null} scanAt={pass.at != null ? pass.at : undefined} found={!checked && pass.hits.length ? pass.hits : undefined} />
            <KzCode key={r} lines={codeLines(code, checked ? A : null, () => ({ cls: checked ? '' : ' j2-dim' }))} cls="kz-code-sm j1-js j1-num" />
          </div>
          <div className="kz-col">
            <DomSide P={P} A={checked ? A : null} st={st} onPick={!solved && !checked && canTap ? toggle : null} />
          </div>
        </div>
        {!solved ? (
          <div className="keys j1-runbar" translate="no">
            <button type="button" data-v="check" className={'key-b key-go' + (marked.length && !checked ? ' is-ready' : '')} disabled={!canTap || checked || waitNext || !marked.length} onClick={check}>{pick(UI.check)}</button>
          </div>
        ) : null}
      </Sheet>
    </StageB>
  );
}

// ── S4 · LEVEL-1 «Собери нужное»: R1 — поле в кавычках селектора; R2 — поле на месте команды; причины строго по 03, п. 3 ─
const DOC_METHODS = ['getElementById', 'getElementsByClassName', 'getElementsByTagName', 'getElementsByName', 'createElement', 'createTextNode', 'createComment',
  'write', 'writeln', 'open', 'close', 'append', 'prepend', 'contains', 'hasFocus', 'getSelection', 'elementFromPoint', 'replaceChildren'];
const S4_CFG = [
  { v: 'levels', target: ['l1', 'l2', 'l3'], code: (x, l) => ['let levels = document.querySelectorAll("' + x + '");', cLog('"' + O('levelsLabel', l) + '" + levels.length')] },
  { v: 'all', target: ['score', 'hint'], code: (x) => ['let all = document.' + x + '("p");', cLog('all.length')] },
  // R3 (М2) — предсказание мини-консолями: на странице меню нет li; верный — последний
  { v: 'found', target: [], pred: 2, keys: ['null', 'undef'], code: () => ['let found = document.querySelectorAll("li");', cLog('found'), cLog('found.length')],
    opts: [['null', "!Uncaught TypeError: Cannot read properties of null (reading 'length')"], ['undefined', 'undefined'], ['NodeList []', '0']] }
];
function s4Check(r, v, P, l) {
  const cf = S4_CFG[r];
  const M = C.s4.rounds[r].msgs;
  if (!v) return { m: M.empty };
  const code = cf.code(v, l);
  const want = ixsOf(P, cf.target);
  const run = () => domTrace(code, P.pg);
  const res = (m, tr, ex) => Object.assign({ m, code: tr ? code : null, tr }, ex || {});
  if (r === 0) {
    const tr = run();
    const e = errOf(tr);
    const got = e ? null : listIx(tr, 'levels');
    if (got && sameSet(got, want)) return res(null, tr);
    if (CYR.test(v)) return res(M.cyrSel, tr);
    if (/["'`;]/.test(v) || /document|queryselector/i.test(v) || /^\(/.test(v) || (v.match(/\)/g) || []).length > (v.match(/\(/g) || []).length) return res(M.whole, null);
    if (isBadSel(e)) return res(M.badSel, tr);
    if (e) return res(M.other, tr);
    if (got && !got.length) {
      if (v === 'level') return res(M.noDot, tr, { emptyHit: true });
      if (v === '#level') return res(M.hashCls, tr, { emptyHit: true });
      const low = v.toLowerCase();
      if (low !== v) { const t2 = domTrace(cf.code(low, l), P.pg); const g2 = errOf(t2) ? null : listIx(t2, 'levels'); if (g2 && sameSet(g2, want)) return res(M.caseA, tr, { emptyHit: true }); }
      return res(M.emptyOther, tr, { emptyHit: true });
    }
    if (got) return res(sameSet(got, want.concat([ixOf(P, 'start')])) ? M.plusStart : M.wrongSet, tr);
    return res(M.other, tr);
  }
  if (v === 'querySelectorAll') return res(null, run());
  if (hasCyr(v)) return res(M.cyr, null);
  if (/[()"'`.]/.test(v) || /document/.test(v)) return res(M.whole3, null);
  if (v === 'querySelector') return res(M.one, run());
  if (v.toLowerCase() === 'queryselectorall') return res(M.qsaCase, run());
  if (DOC_METHODS.indexOf(v) >= 0) return res(M.otherMethod, null);
  const tr = run();
  const e = errOf(tr);
  if (isTyp(e) && / is not a function/.test(e.text)) return res(M.noMethod, tr);
  return res(M.other, tr);
}
function S4({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s4;
  const log = useLog();
  const P = useLessonPage(MENU);
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const last = S4_CFG.length - 1;
  const [r, setR] = useState(solved ? last : 0);
  const [ch, setCh] = useState(solved ? S4_CFG[last].pred : null);
  const [outs, setOuts] = useState([]);
  const [okR, setOkR] = useState(solved);
  const ty = useTagTyping({ max: 40 });
  const TR = c.rounds[r];
  const cf = S4_CFG[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const [shown, setShown] = useState(solved ? S4_CFG[last].code() : null);
  const [tr, setTr] = useState(() => (solved ? domTrace(S4_CFG[last].code(), P.pg) : null));
  const [runN, setRunN] = useState(0);
  const A = useDomAnim2(tr, r + ':' + runN, 460, 200, shown);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0, emptyHit: false });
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
      setR(r + 1); setOkR(false); setShown(null); setTr(null); ty.setVal(''); T.setMsg(null); T.lad.clear();
      rs.current = { tries: 0, misses: 0, emptyHit: false };
    }, reduceMotion() ? 100 : 700);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = () => {
    if (!canTap || okR || waitNext) return;
    const v = stripSemi(ty.val);
    rs.current.tries += 1;
    const res = s4Check(r, v, P, lang);
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    if (res.m) {
      rs.current.misses += 1;
      if (res.emptyHit) rs.current.emptyHit = true;
      missN(T, res.m, sayNow); return;
    }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0, emptyHit: rs.current.emptyHit };
    // раунды с полем — не последние (последний — предсказание, итог пишет tap)
    sfx('ok', true); sayNow(TR.right, 'smile'); setWaitNext(true);
  };
  // R3: две попытки. Первый промах — код не запускается, неверный вариант гаснет, панель ошибки; второй выбор — итог
  const tap = (i) => {
    if (!canTap || okR || waitNext || outs.indexOf(i) >= 0) return;
    const ok = i === cf.pred;
    const n = outs.length + 1;
    setCh(i);
    if (!ok && n === 1) { setOuts([i]); sfx('soft', true); sayNow(TR.msgs[cf.keys[i]], 'think'); return; }
    if (!ok) setOuts(outs.concat([i]));
    const t = domTrace(cf.code(), P.pg);
    setShown(cf.code()); setTr(t); setRunN((x) => x + 1); setOkR(true); put({ done: true });
    const f1 = n === 1 && ok;
    stat.current[r] = { firstTry: f1, attempts: n, tries: n, correct: f1, depth: 0, selfSolved: f1, helped: false, answer: n === 1 ? i : outs[0] };
    sfx(ok ? 'win' : 'pop', true);
    log(T.logRec('s4', 'fill-all', Object.assign({ correct: !third.current && f1, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, emptyHit: stat.current.some((x) => x && x.emptyHit) }, helpOf(hm, third.current, stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0)))));
    sayNow(joinL(ok ? TR.right : TR.msgs[cf.keys[i]], TR.why), ok ? 'cheer' : 'wonder');
  };
  // М2: промах в предсказании — панель ошибки с текстом промаха (не «Barakalla!»); why — голосом и строкой задания
  const predMiss = !!cf.pred && ch != null && ch !== cf.pred && (!okR || !spoken);
  const code = shown || cf.code('¤', lang);
  const gap = gapOf('g', ty, T.setMsg, run, r === 0 ? c.ph1 : c.ph2, TR.ask, 40, led, false);
  const lines = codeLines(code, tr ? A : null).map((x, i) => {
    if (i !== 0 || okR || cf.pred) return x;
    const cls = 'is-hl j1-line' + execCls(tr ? A : null, 1);
    if (r === 0) return codeLine('l0', kp(jsParts('let levels = document.querySelectorAll('), 'a').concat([<span key="q1" className="j1-str">"</span>, <span key="gw" className="j10-gw">{gap}<span className="j1-str">"</span>{kp(jsParts(');'), 'b')}</span>]), { d: 0, cls });
    return codeLine('l0', kp(jsParts('let all = document.'), 'a').concat([<span key="gw" className="j10-gw">{gap}{kp(jsParts('("p");'), 'b')}</span>]), { d: 0, cls });
  });
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo && ch === cf.pred} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={cf.pred && okR ? TR.why : solved ? c.ok : TR.ask} hint={predMiss ? TR.msgs[cf.keys[ch]] : okR ? null : T.now()} err={predMiss || !!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j9 j9m j13 j13b j13-gap j13b-s4 j13-r' + r + (tr ? '' : ' is-norun') + (cf.pred && okR ? ' is-ans' : '')}>
          <div className="kz-col">
            <span className="j1-dots">{S4_CFG.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            {TR.goal ? <div className="j5-rule">{pick(TR.goal)}</div> : null}
            <HtmlSide P={P} A={tr ? A : null} />
            <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {tr && !cf.pred ? <Hisob code={code} tr={tr} A={A} /> : null}
            {!okR && T.lad.lv >= 3 && TR.example ? <HelpCode code={pick(TR.example)} /> : null}
            {cf.pred ? (
              <div className={'j1-opts j7-opts j11-opts j13b-opts' + (okR ? ' is-answered' : '')}>
                {cf.opts.map((o, i) => (
                  <button key={i} type="button" data-v={'o' + i} disabled={!canTap || okR || waitNext || outs.indexOf(i) >= 0} onClick={() => tap(i)}
                    className={'j1-opt j7-opt kz-a-drop' + (okR && i === cf.pred ? ' is-ok' : '') + (outs.indexOf(i) >= 0 ? ' is-bad is-out' : '')} translate="no">
                    <MiniCon o={o} lang={lang} />
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="kz-col"><DomSide P={P} A={tr ? A : null} st={{ target: ixsOf(P, cf.target) }} /></div>
        </div>
        {!okR && !cf.pred ? <KeyRow keys={r === 0 ? ['#', '.'] : []} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 2} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S5 · LEVEL-2 «Пройди по всем»: два места × кусочек → ключ; второй промах на месте — hints[1], третий — образец, четвёртый —
// подсветка; после сборки — запуск, затем скрытая страница из пяти уровней и таблица прогонов ─────────────────────────
const S5_TOK = [
  { id: 'c', t: 'i < levels.length' }, { id: 'b', t: 'levels[i]' }, { id: 'lte', t: 'i <= levels.length' }, { id: 'hand', t: 'i < 3' },
  { id: 'whole', t: 'levels' }, { id: 'zero', t: 'levels[0]' }, { id: 'idx', t: 'i' }
];
const S5_EXP = ['c', 'b'];
function s5Miss(k0, id) {
  const M = C.s5.msgs;
  if (k0 === 0) return id === 'lte' ? M.lte : id === 'hand' ? M.byHand : M.p1;
  return id === 'whole' ? M.wholeList : id === 'zero' ? M.zeroOnly : id === 'idx' ? M.idxOnly : M.p2;
}
const s5Code = (cond, body) => [L_LEVELS, 'for (let i = 0; ' + cond + '; i++) {', '  ' + cLog(body), '}'];
function S5({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s5;
  const log = useLog();
  const P = useLessonPage(MENU);
  const P5 = useLessonPage(MENU5);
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
  const posMiss = useRef([0, 0]);
  const litUsed = useRef(false), third = useRef(false);
  const [phase, setPhase] = useState(solved ? 2 : 0);   // 0 — сборка, 1 — видимый прогон, 2 — скрытая страница и таблица
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || phase === 2, spoken);
  const tokText = (id) => S5_TOK.find((x) => x.id === id).t;
  const full = s5Code(tokText('c'), tokText('b'));
  const trV = useMemo(() => domTrace(full, P.pg), [P]); // eslint-disable-line react-hooks/exhaustive-deps
  const trH = useMemo(() => domTrace(full, P5.pg), [P5]); // eslint-disable-line react-hooks/exhaustive-deps
  const PP = phase === 2 ? P5 : P;
  const trA = phase === 2 ? trH : phase === 1 ? trV : null;
  const A = useDomAnim2(trA, phase, phase === 2 ? 200 : 380, phase === 2 ? 90 : 140, full);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const tap = (id) => {
    if (!canTap || k >= 2) return;
    if (S5_EXP[k] !== id) {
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
    if (np.length === 2) {
      setPhase(1);
      later(() => {
        setPhase(2); put({ done: true });
        const misses = posMiss.current.reduce((a, x) => a + x, 0);
        log(T.logRec('s5', 'build-loop-all', Object.assign({ correct: !litUsed.current && !third.current, depth: hm.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current }, helpOf(hm, third.current || litUsed.current, misses))));
        sfx('win', true); sayNow(c.ok, 'cheer');
      }, domMs2(trV, 380, 140));
    }
  };
  const done = k >= 2;
  let lines;
  if (done) lines = codeLines(full, trA ? A : null);
  else {
    const slot = (key) => <span key={key} className="j7-slot j9-tokslot is-now" aria-hidden="true" />;
    lines = codeLines(full, null, (i) => ({ cls: ' j2-dim' }));
    lines[1] = codeLine('l1', kp(jsParts('for (let i = 0;'), 'a').concat([' ', k === 0 ? slot('s1') : <span key="p1" className="j13b-tok">{kp(jsParts(tokText(placed[0])), 'p')}</span>, frag('sc', jsParts('; i++) {'))]), { d: 0, cls: 'j1-line' + (k === 0 ? ' is-hl' : '') });
    lines[2] = codeLine('l2', kp(jsParts('console.log('), 'c').concat([k === 1 ? slot('s2') : <span key="s2d" className="j7-slot j9-tokslot" aria-hidden="true" />, frag('cl', jsParts(');'))]), { d: 1, cls: 'j1-line' + (k === 1 ? ' is-hl' : ' j2-dim') });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const runRow = (Pg, tr, keysN) => {
    const want = ixsOf(Pg, Pg.keys.filter((x) => /^l\d$/.test(x)));
    const got = logsOf(tr).map(logTxt);
    const wantT = want.map((ix) => Pg.pg.nodes[ix].text);
    return { v: pick(fillL(UI.runs, { n: keysN })), want: wantT.join(' · '), got: got.join(' · ') || '—', ok: sameSeq(got, wantT) };
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-build j9 j9m j13 j13b j13-s6 j13b-s5' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')}>
          <div className="kz-col">
            {!done ? <div className="j5-rule">{pick(c.goal)}</div> : null}
            <HtmlSide P={PP} A={trA ? A : null} newLn={phase === 2 ? newLines(P5, MENU) : null} />
            <LoopCode key={done ? 'full' : 'part'} A={trA ? A : null} code={full} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {done && trA ? <Hisob code={full} tr={trA} A={A} /> : null}
            {phase === 2 ? <RunTable rows={[runRow(P, trV, 3), runRow(P5, trH, 5)]} col={lit('index.html')} cls="j13b-runs" /> : null}
            {showEx ? <HelpCode code={pick(c.example)} /> : null}
            {!done ? (
              <div className="j7-cards" translate="no">
                {order.map((ix) => {
                  const tk = S5_TOK[ix];
                  const used = placed.indexOf(tk.id) >= 0;
                  const ledB = ledK === k && S5_EXP[k] === tk.id;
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
          <div className="kz-col"><DomSide P={PP} A={trA ? A : null} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S6 · CHECK «Найди и почини»: строка → три исправления → запуск; why после верного; каждый раунд — исходная страница ────
const S6_RD = [
  { bugAt: 0, code: [L_LEVELS.replace('querySelectorAll', 'querySelector'), null],
    fixes: [['ok', L_LEVELS], ['still', 'let levels = document.querySelector("button");'], ['four', 'let levels = document.querySelectorAll("button");']],
    notes: { 1: 'msgOk' } },
  { bugAt: 0, sayKey: 'r2say', code: ['let levels = document.querySelectorAll(".Level");'].concat(LOOP_OF('levels', 'i < levels.length'), [null]),
    fixes: [['ok', L_LEVELS], ['tag', 'let levels = document.querySelectorAll("level");'], ['hash', 'let levels = document.querySelectorAll("#level");']],
    notes: { 1: 'loopOk', 2: 'bodyOk', 3: 'wrong', 4: 'doneOk' } },
  { bugAt: 1, sayKey: 'r3say', code: [L_LEVELS].concat(LOOP_OF('levels', 'i <= levels.length')),
    fixes: [['ok', 'for (let i = 0; i < levels.length; i++) {'], ['from1', 'for (let i = 1; i <= levels.length; i++) {'], ['short', 'for (let i = 0; i < levels.length - 1; i++) {']],
    notes: { 0: 'listOk', 2: 'bodyOk', 3: 'wrong' } }
];
// Строки, зависящие от языка: «Darajalar: » (R1) и «Tayyor» (R2).
const s6Base = (R, r, l) => R.code.map((x, i) => (x != null ? x : r === 0 ? cLog('"' + O('levelsLabel', l) + '" + levels.length') : cLog('"' + O('done', l) + '"')));
function S6({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s6;
  const log = useLog();
  const P = useLessonPage(MENU);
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
  const base = s6Base(R, r, lang);
  const code = base.map((x, i) => (i === R.bugAt && fix != null ? R.fixes[fix][1] : x));
  const tr = useMemo(() => domTrace(code, P.pg), [code.join('|'), P]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim2(tr, r + ':' + runN, 420, 180, code);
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
    log({ screenId: 's6', type: 'fix-all', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: S6_RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3 && !litUsed.current && misses === 0, helped: hm.current > 0 || litUsed.current, litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: S6_RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
    sayNow(joinL(joinL(praiseAt(c.right, r), TR.why), c.ok), 'cheer');
  };
  const tapLine = (i) => {
    if (!canTap || solved || okR || waitNext) return;
    if (i === R.bugAt) {
      if (found) return;
      if (lad.lv >= 3) litUsed.current = true;
      sfx('pop', true); setFound(true); setOrder(shuffled(3)); setMsg(null);
      return;
    }
    lineMiss.current += 1; pr().lineMisses += 1; shake(setBad, i); sfx('soft', true);
    const key = R.notes[i];
    say((key && (TR[key] || c[key])) || c.below, 'think');
    if (pr().lineMisses >= 2) lad.bump();
  };
  const pickFix = (j) => {
    if (!canTap || solved || okR || !found) return;
    const f = R.fixes[j];
    setFix(j); setRunN((x) => x + 1);
    if (f[0] === 'ok') {
      if (lad.lv >= 3 || pr().fixMisses >= 2) litUsed.current = true;
      sfx('ok', true); setOkR(true); setMsg(null); pr();
      if (r === last) { tm.current = setTimeout(finish, domMs2(domTrace(base.map((x, i) => (i === R.bugAt ? f[1] : x)), P.pg), 420, 180)); return; }
      tm.current = setTimeout(() => { sayNow(joinL(praiseAt(c.right, r), TR.why), 'smile'); setWaitNext(true); }, domMs2(domTrace(base.map((x, i) => (i === R.bugAt ? f[1] : x)), P.pg), 420, 180));
      return;
    }
    fixMiss.current += 1; pr().fixMisses += 1; sfx('soft', true);
    setFound(false);
    say(TR.fixNo[f[0]], 'think');
    lad.bump();
  };
  const lines = codeLines(code, A, (i) => ({
    cls: (i === R.bugAt && found && !okR ? ' is-hl j6-picked' : '') + (okR && i === R.bugAt ? ' is-found' : '') + (bad === i ? ' is-bad' : '') + (lad.lv >= 3 && !found && !okR && i === R.bugAt ? ' is-hl' : ''),
    onTap: canTap && !solved && !okR ? () => tapLine(i) : null, disabled: !canTap
  }));
  const ask = found && !okR ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <div className={'kz-scene j1-scene j1-pair j7-fix j9 j9m j13 j13b j13-fix j13b-s6 j13b-r' + r}>
          <div className="kz-col">
            <span className="j1-dots">{S6_RD.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            {TR.goal ? <div className="j5-rule">{pick(TR.goal)}</div> : null}
            <HtmlSide P={P} A={A} />
            <LoopCode key={r} A={A} code={code} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {found && !okR ? (
              <div className="j6-fixes" translate="no">
                {order.map((j) => {
                  const f = R.fixes[j];
                  return (
                    <button key={r + ':' + j} type="button" data-v={'f' + f[0]} disabled={!canTap} onClick={() => pickFix(j)}
                      className={'j5-lineb kz-a-drop' + (lad.lv >= 3 && f[0] === 'ok' ? ' is-led' : '')}>
                      <code>{jsParts(f[1])}</code>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
          <div className="kz-col"><DomSide P={P} A={A} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S7 · TRANSFER «Лавка игры»: let ¤1 = ¤2; for (let i = 0; ¤3; i++) { console.log(<имя>[i]); }; карточки; чек-лист;
// скрытая страница с ещё одним подходящим элементом; причины строго по 03, п. 3 ─────────────────────────────────────────
const S7_CARDS = [
  { set: ['it1', 'it2', 'it3'], hidden: SHOP_KEY, hset: ['it1', 'it2', 'it3', 'key'] },
  { set: ['coins', 'it1', 'it2', 'it3'], hidden: SHOP_KEY, hset: ['coins', 'it1', 'it2', 'it3', 'key'] },
  { set: ['b1', 'b2'], hidden: SHOP_TRADE, hset: ['b1', 'b2', 'b3'] }
];
const S7_BUSY = ['document', 'console', 'window', 'let', 'const', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'do', 'true', 'false', 'null',
  'undefined', 'new', 'class', 'this', 'typeof', 'switch', 'case', 'break', 'continue', 'default', 'in', 'of', 'delete', 'void', 'with', 'yield', 'await',
  'try', 'catch', 'finally', 'throw', 'import', 'export', 'super', 'extends', 'enum', 'static', 'location', 'top', 'NaN', 'Infinity'];
const OTHER_M = /getElementById|getElementsByClassName|getElementsByTagName|getElementsByName/;
const s7Code = (name, q, cond) => ['let ' + name + ' = ' + q + ';'].concat(LOOP_OF(name, cond));
// М3: слово после точки похоже на length (≤ 2 правки) — опечатка, иначе — чужое свойство
const lev = (a, b) => { let d = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[b.length]; };
const selArgAll = (q) => { const m = /querySelectorAll\s*\(\s*(["'`])([^"'`]*)\1\s*\)/.exec(q); return m ? m[2] : null; };
function s7Run(code, Pg, set) {
  const tr = domTrace(code, Pg.pg);
  const e = errOf(tr);
  const want = ixsOf(Pg, set);
  const got = tr.syn ? null : listIx(tr, code[0].replace(/^let\s+([\w$]+).*$/, '$1'));
  const logs = logsOf(tr);
  const inf = isInf(tr);
  const len = got ? got.length : null;
  return { tr, e, want, got, logs, inf, len, listOk: !!got && sameSeq(got, want), cntOk: !e && !inf && got != null && logs.length === got.length && logs.every((x) => !(x.vals && x.vals[0] === undefined)) };
}
function s7Check(card, v1, v2, v3, l) {
  const M = C.s7.msgs;
  const name = String(v1 || '').trim();
  const q = stripSemi(v2 || '');
  const cond = String(v3 || '').trim();
  if (!name) return { m: M.empty1, empty: 1 };
  if (!q) return { m: M.empty2, empty: 1 };
  if (!cond) return { m: M.empty3, empty: 1 };
  const cd = S7_CARDS[card];
  const PV = mkPage(SHOP, l), PH = mkPage(cd.hidden, l);
  const code = s7Code(name, q, cond);
  const validName = /^[A-Za-z_$][\w$]*$/.test(name) && name !== 'i' && S7_BUSY.indexOf(name) < 0;
  const qn = q.replace(/\s+/g, '');
  const hasQsa = /document\.querySelectorAll\(/.test(qn);
  const flagsOf = (V, H) => ({ a: validName, b: hasQsa, c: !!(V && H && V.listOk && H.listOk), d: !!(V && H && V.cntOk && H.cntOk) });
  const res = (m, V, H, ex) => Object.assign({ m, code: V ? code : null, tr: V ? V.tr : null, V, H, flags: flagsOf(V, H) }, ex || {});
  const runs = () => [s7Run(code, PV, cd.set), s7Run(code, PH, cd.hset)];
  // успех — до причин
  if (validName && hasQsa) {
    const [V, H] = runs();
    if (!V.e && !H.e && !V.inf && !H.inf && V.listOk && H.listOk && V.cntOk && H.cntOk) return res(null, V, H, { flags: { all: true } });
  }
  // до запуска
  if (hasCyr(name) || hasCyr(q) || hasCyr(cond)) return res(M.cyr);
  if (CYR.test(q)) return res(M.cyrSel);
  if (name === 'i') return res(M.nameI);
  if (S7_BUSY.indexOf(name) >= 0) return res(M.nameBusy);
  if (!/^[A-Za-z_$][\w$]*$/.test(name)) return res(M.nameBad);
  if (/^let\b/.test(q)) return res(M.whole2);
  if (OTHER_M.test(q)) return res(M.otherMethod);
  if (!/queryselector/i.test(q)) return res(M.noQsa);
  const cu = unQ(cond);
  if (/;|\bfor\b|\+\+|\blet\b/.test(cu)) return res(M.whole);
  if (/(^|[^\w$.])i\s*=(?![=<>])/.test(cu)) return res(M.assign);
  if (/=>|=</.test(cu)) return res(M.gtEq);
  if (/[<>!]\s+=/.test(cu)) return res(M.signGap);
  if (!nameIn(cond, 'i')) return res(M.noI);
  // после запуска
  const [V, H] = runs();
  const e = V.e || H.e;
  const tr = V.e ? V.tr : H.tr;
  if (isSynE(tr, e)) return res(/\(\s*[#.]/.test(q) ? M.noQuotesSel : M.syntax, V, H);
  if (isRef(e)) {
    if (/before initialization/.test(e.text)) return res(M.other, V, H);
    const n = refName(e);
    if (n === 'Document') return res(M.docCase, V, H);
    if (n && new RegExp('\\(([^)]*[^\\w$.])?' + reEsc(n) + '(?![\\w$])').test(unQ(q))) return res(M.noQuotes2, V, H);
    if (n && nameIn(cond, n)) return res(M.listName, V, H);
    return res(M.name, V, H);
  }
  if (isTyp(e) && / is not a function/.test(e.text) && e.line === 1) {
    if (/^document\s*\.\s*[A-Za-z_$][\w$]*\s*\(.*\)$/.test(q)) return res(M.qsaName, V, H);
    if (qn.indexOf('document.querySelectorAll(') !== 0) return res(M.notDoc, V, H);
    return res(M.other, V, H);
  }
  if (isBadSel(e)) return res(M.badSel, V, H);
  const box = domBox(V.tr, name);
  const qsOne = /querySelector\s*\(/.test(q);
  // М4: в коробке не список — красное в строке цикла
  if (isTyp(e) && e.line === 2 && /Cannot read properties of (null|undefined)/.test(e.text)) {
    if (domBox(tr, name) === null && qsOne) return res(M.oneNull, V, H);
    if (!isDomList(domBox(tr, name))) return res(M.notList, V, H);
  }
  if (isTyp(e) && /\.\s*length\s*\(/.test(cond)) return res(M.call, V, H);
  if (e || V.tr.items.some((x) => x.inf && x.why !== 'loop') || H.tr.items.some((x) => x.inf && x.why !== 'loop')) return res(M.other, V, H);
  if (!isDomList(box)) {
    if (isDomEl(box) && qsOne) return res(M.oneEl, V, H);
    if (box === null && qsOne) return res(M.oneNull, V, H);
    return res(M.notList, V, H);
  }
  if (!V.got.length) {
    const sel = selArgAll(q);
    if (sel != null) {
      const s = sel.trim();
      const ids = PV.pg.nodes.map((n) => n.id).filter(Boolean);
      const cls = [].concat(...PV.pg.nodes.map((n) => n.cls));
      if (/^[A-Za-z]+$/.test(s) && (ids.indexOf(s) >= 0 || cls.indexOf(s) >= 0)) return res(M.noMark, V, H);
      if (/^\.[A-Za-z_-][\w-]*$/.test(s) && ids.indexOf(s.slice(1)) >= 0) return res(M.dotId2, V, H);
      if (/^#[A-Za-z_-][\w-]*$/.test(s) && cls.indexOf(s.slice(1)) >= 0) return res(M.hashCls2, V, H);
      if (domFindCi(PV.pg, s)) return res(M.caseA, V, H);
    }
    return res(M.emptyOther2, V, H);
  }
  if (!V.listOk) return res(M.wrongSet, V, H);
  if (V.inf || H.inf) return res(M.forever, V, H, { infHit: true });
  if (!V.logs.length) {
    const w = (unQ(cond).match(/\.\s*([A-Za-z_$][\w$]*)/g) || []).map((x) => x.replace(/^\.\s*/, '')).find((x) => x !== 'length');
    if (w) return res(w.toLowerCase() === 'length' || lev(w.toLowerCase(), 'length') <= 2 ? M.typo2 : M.noProp2, V, H);
    return res(M.never, V, H);
  }
  const RR = [V, H];
  if (RR.some((x) => x.got && x.logs.length !== x.got.length)) {
    const tbl = { table: true };
    if (/\d/.test(cond) && !/length/.test(cond)) return res(M.byHand, V, H, tbl);
    if (RR.every((x) => x.got && x.logs.length === x.got.length + 1 && x.logs[x.logs.length - 1].text === 'undefined')) return res(M.lte, V, H, tbl);
    if (RR.every((x) => x.got && x.logs.length === x.got.length - 1)) return res(M.short1, V, H, tbl);
    return res(M.count, V, H, tbl);
  }
  if (V.listOk && V.cntOk && !(H.listOk && H.cntOk)) return res(M.hidden, V, H, { table: true, hiddenFail: true });
  if (V.listOk && V.cntOk && H.listOk && H.cntOk && !hasQsa) return res(M.notDoc, V, H);
  return res(M.other, V, H);
}
function S7({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s7;
  const log = useLog();
  const store = useStore();
  const P = useLessonPage(SHOP);
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j13bProg') : null;
  const ty1 = useTagTyping({ max: 20 });
  const ty2 = useTagTyping({ max: 60 });
  const ty3 = useTagTyping({ max: 40 });
  const tys = [null, ty1, ty2, ty3];
  const [act, setAct] = useState(1);
  const [card, setCard] = useState(pr0 ? pr0.card : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const [shown, setShown] = useState(pr0 ? pr0.code : null);
  const [tr, setTr] = useState(pr0 ? domTrace(pr0.code, P.pg) : null);
  const [tbl, setTbl] = useState(null);
  const [runN, setRunN] = useState(0);
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const third = useRef(false), hiddenFail = useRef(false), infHit = useRef(false), emp = useRef(0);
  const trV = useMemo(() => (tr ? domViewTr(tr) : null), [tr]);
  const A = useDomAnim2(trV, runN, 380, 160, shown);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const led3 = useIdleLed(canTap && !ok && !!ty1.val && !!ty2.val && !ty3.val, 0);
  const leds = [null, led1, led2, led3];
  const pickCard = (i) => {
    if (ok || !canTap || i === card) return;
    sfx('tap', true);
    setCard(i); setShown(null); setTr(null); setTbl(null); T.setMsg(null); setFlags(null);
  };
  const run = () => {
    if (!canTap || ok) return;
    const res = s7Check(card, ty1.val, ty2.val, ty3.val, lang);
    setFlags(res.flags || null);
    if (res.hiddenFail) hiddenFail.current = true;
    if (res.infHit) infHit.current = true;
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    setTbl(res.table && res.V && res.H ? [res.V, res.H] : null);
    if (res.empty) { emp.current += 1; T.setMsg(zwN(res.m, emp.current)); sayNow(res.m, 'think'); return; }
    if (res.m) { missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true);
    store.set('j13bProg', { card, name: ty1.val.trim(), code: res.code });
    put({ done: true });
    log(T.logRec('s7', 'own-all', Object.assign({ correct: !third.current, card: ['items', 'paragraphs', 'buttons'][card], name: ty1.val.trim(), code: res.code.join('\n'), hiddenFail: hiddenFail.current, infHit: infHit.current }, helpOf(hm, third.current, misses))));
    sayNow(c.ok, 'cheer');
  };
  // М7: Enter — в первое пустое поле (следующее раньше), иначе проверка
  const enter = (j) => {
    const k = [j + 1, j + 2, j + 3, j + 4].map((x) => ((x - 1) % 3) + 1).find((x) => x !== j && !tys[x].val.trim());
    if (!k) { run(); return; }
    setAct(k); const el = tys[k].inputRef.current; if (el) el.focus();
  };
  const nm = ty1.val.trim();
  const code = shown || s7Code('¤1', '¤2', '¤3');
  const ph = [null, c.ph1, c.ph2, c.ph3];
  const gapF = (j) => (
    <span key={'g' + j} className={'kz-gap c1-slot' + (j === 2 ? ' j1-wide' : '') + (leds[j] ? ' kz-gap-led' : '')}>
      <InlineInput value={tys[j].val} onChange={(x) => { tys[j].setVal(x); T.setMsg(null); }} inputRef={tys[j].inputRef} onEnter={() => enter(j)}
        placeholder={ph[j]} label={ph[j]} max={j === 1 ? 20 : j === 2 ? 60 : 40} onFocus={() => setAct(j)} />
    </span>
  );
  const AA = tr ? A : null;
  const all = ok ? codeLines(code, AA) : [
    codeLine('l0', kp(jsParts('let'), 'a').concat([' ', gapF(1), ' ', <span key="eq" className="j1-punc">=</span>, ' ', <span key="gw" className="j10-gw">{gapF(2)}<span className="j1-punc">;</span></span>]), { d: 0, cls: 'is-hl j1-line' + execCls(AA, 1) }),
    codeLine('l1', kp(jsParts('for (let i = 0;'), 'f').concat([' ', <span key="gw3" className="j10-gw">{gapF(3)}{kp(jsParts('; i++) {'), 'h')}</span>]), { d: 0, cls: 'is-hl j1-line' + execCls(AA, 2) }),
    codeLine('l2', jsParts(cLog((nm || '…') + '[i]')), { d: 1, cls: 'j1-line' + (nm ? '' : ' j2-dim') + execCls(AA, 3) }),
    codeLine('l3', jsParts('}'), { d: 0, cls: 'j1-line' + execCls(AA, 4) })
  ];
  const tRows = tbl ? tbl.map((x, j) => {
    const Pg = mkPage(j === 0 ? SHOP : S7_CARDS[card].hidden, lang);
    const wantT = x.want.map((ix) => Pg.pg.nodes[ix].text);
    const gotT = x.e ? pick(UI.err) : x.inf ? '∞' : x.logs.length ? x.logs.map(logTxt).join(' · ') : '—';
    return { v: pick(fillL(UI.runs, { n: x.want.length })), want: wantT.join(' · '), got: gotT, ok: x.listOk && x.cntOk };
  }) : null;
  const keys = act === 1 ? ['_'] : act === 2 ? ['.', '(', ')', '"', '#'] : ['<', '.', '='];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-own j9 j9m j13 j13b j13-own j13b-s7' + (tr ? '' : ' is-norun') + (tRows ? ' has-tbl' : '')}>
          <div className="kz-col">
            <div className="j7-evs" translate="no">
              {S7_CARDS.map((x, i) => (
                <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickCard(i)} className={'j7-ev' + (card === i ? ' is-on' : '')}>{pick(c.cards[i])}</button>
              ))}
            </div>
            <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
            <HtmlSide P={P} A={AA} lit={tr ? undefined : ixsOf(P, S7_CARDS[card].set)} />
            <LoopCode key={'k' + card} A={AA} code={code} lines={all} cls="kz-code-sm j1-js j1-num" />
            {trV ? <Hisob code={code} tr={trV} A={A} /> : null}
            {tRows ? <RunTable rows={tRows} col={lit('index.html')} cls="j13b-runs" /> : null}
            {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example)} /> : null}
          </div>
          <div className="kz-col"><DomSide P={P} A={AA} st={{ target: ixsOf(P, S7_CARDS[card].set) }} /></div>
        </div>
        {!ok ? <KeyRow keys={keys} ty={tys[act]} canTap={canTap} onCheck={run} ready={!!ty1.val.trim() && ty2.val.trim().length >= 10 && !!ty3.val.trim()} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E2 · ACHIEVEMENT: лавка и программа ученика по шагам (полоса, рамки с номерами, список, круги); плашки; мостик ──────
const E2_ROLES = { all: '#7C3AED', idx: '#FA4F28', loop: '#B45309', empty: '#0FA38E' };
const E2_FALLBACK = ['let items = document.querySelectorAll(".item");'].concat(LOOP_OF('items', 'i < items.length'));
function j13bProg(store) {
  const pr = store.get('j13bProg');
  return pr && pr.code ? { prog: pr.code, mine: true } : { prog: E2_FALLBACK, mine: false };
}
function E2({ p }) {
  const pick = usePick();
  const c = C.e2;
  const store = useStore();
  const P = useLessonPage(SHOP);
  const base = j13bProg(store);
  // ownKodi — вариант строки own для запасной программы: в озвучку идёт либо одна, либо другая
  const kodiText = (c.say.find((x) => x.k === 'ownKodi') || {}).text;
  const say0 = c.say.filter((x) => x.k !== 'ownKodi').map((x) => (x.k === 'own' && !base.mine ? { k: x.k, text: kodiText } : x));
  const [speaker, , spoken] = useVoice(say0.map((x, i) => ({ text: x.text, pose: i === say0.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (say0.find((x) => x.text === speaker.text) || {}).k || null;
  const prog = base.prog;
  const tr = useMemo(() => domTrace(prog, P.pg), [prog.join('|'), P]); // eslint-disable-line react-hooks/exhaustive-deps
  const [again, setAgain] = useState(0);
  useEffect(() => { if (curK === 'own') setAgain((x) => x + 1); }, [curK]);
  const A = useDomAnim2(tr, again, 420, 200, prog);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j13 j13b j13-end j13b-end">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' ? ' is-on' : '')}>
              <LoopCode A={A} code={prog} lines={codeLines(prog, A)} cls="kz-code-sm j1-js j1-num" />
            </div>
            <DomSide P={P} A={A} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E2_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'empty') ? ' is-on' : '')} style={{ '--jc': E2_ROLES[k] }}>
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
  { id: 's1', code: 'SHOW', Comp: ({ p }) => <DomShow p={p} id="s1" d={S1_D} /> },
  { id: 's2', code: 'PREDICT', Comp: S2 },
  { id: 's3', code: 'SHOW', Comp: ({ p }) => <DomShow p={p} id="s3" d={S3_D} /> },
  { id: 's4', code: 'LEVEL-1', Comp: S4 },
  { id: 's5', code: 'LEVEL-2', Comp: S5 },
  { id: 's6', code: 'CHECK', Comp: S6 },
  { id: 's7', code: 'TRANSFER', Comp: S7 },
  { id: 'e2', code: 'ACHIEVEMENT', Comp: E2 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
const lessonArtifact = (store) => { const pr = store.get('j13bProg'); return pr && pr.code ? { type: 'js-dom-select-all', code: pr.code.join('\n') } : null; };
