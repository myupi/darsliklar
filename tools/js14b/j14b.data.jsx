// =============================================================================
// УРОК 26 «Меняем классы и вид» — экраны (решение docs/resheniya-js/urok-26/03 > 02 раздел 5 > 4 > 3 > 01).
// Слой страницы — ../jsengine/dom.part.jsx (Урок 23), dom2.part.jsx (Урок 24), dom3.part.jsx (Урок 25) и dom4.part.jsx (Урок 26:
// classList, className, style; честная страница DomFrame со style.css, DevTools Elements | Konsol, CssPane, HtmlPane4).
// Раскладка: слева script.js, «Hisob» и файлы index.html | style.css (на телефоне — вкладками), справа окно Chrome и «Память».
// index.html от записи не меняется — меняются страница и вкладка Elements.
// =============================================================================
Object.assign(JE_UI, JEX, { len: UI.lenLabel });
const O = (k, l) => jssOutL(k, l);
const lit = (s) => L3(s, s, s);
const errOf = (tr) => tr.items.find((x) => x.type === 'err' && !x.inf) || null;
const isRef = (e) => !!e && /ReferenceError/.test(e.text);
const isTyp = (e) => !!e && /TypeError/.test(e.text);
const isBadSel = (e) => !!e && /is not a valid selector|The provided selector is empty/.test(e.text);
const isInf = (tr) => !!tr && tr.items.some((x) => x.inf);
const refName = (e) => { const m = e && /ReferenceError: ([\w$]+) is not defined/.exec(e.text); return m ? m[1] : null; };
const reEsc = (x) => x.replace(/[$]/g, '\\$');
const stripSemi = (x) => JS_Q(x).trim().replace(/;\s*$/, '').trim();
// Вне кавычек: строки "…" и '…' — пусто; у шаблона `…` остаётся только то, что в ${…}.
const unQ = (v) => String(v).replace(/`[^`]*`/g, (s) => '""' + (s.match(/\$\{[^}]*\}/g) || []).map((x) => ' ' + x.slice(2, -1) + ' ').join('') + '""').replace(/"[^"]*"|'[^']*'/g, '""');
const inQ = (v) => (String(v).match(/"[^"]*"|'[^']*'|`[^`]*`/g) || []).map((x) => x.slice(1, -1));
const kp = (list, pre) => list.map((x, i) => (React.isValidElement(x) ? React.cloneElement(x, { key: pre + i }) : x));
const frag = (k, x) => <React.Fragment key={k}>{x}</React.Fragment>;
const CYR = /[Ѐ-ӿ]/;
// Кириллица вне кавычек; незакрытая кавычка — до конца поля тоже «в кавычках».
const cyrOut = (s) => CYR.test(unQ(s).replace(/""/g, ' ').replace(/["'`].*$/, ''));
const noSp = (s) => String(s).replace(/\s+/g, '');
const sameSet = (a, b) => a.length === b.length && a.every((x) => b.indexOf(x) >= 0);
const sameSeq = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
function useHelpMax(lad) {
  const m = useRef(0);
  if (lad.lv > m.current) m.current = lad.lv;
  return m;
}
const helpOf = (m, third, misses) => ({ selfSolved: !third && m.current < 3 && !misses, helped: !!third || m.current > 0 });
const solvedOf = (h) => (h.selfSolved ? 'self' : 'helped');
// У каждого промаха свой невидимый хвост — панель ошибки открывается и на той же причине; в голос хвост не уходит.
const zwN = (m, n) => { if (!m || typeof m !== 'object') return m; const o = {}; for (const k in m) o[k] = m[k] + '​'.repeat(n); return o; };
const missN = (T, m, sayNow) => { T.miss(m, sayNow); T.setMsg(zwN(m, T.st.current.misses)); };

// ── Страницы (тексты — OUT языка урока; имена class и id — английские) и их style.css (03 п. 4.5 (1), 01 S7) ─────────
const MENU = ['h1', 'score', 'hint', 'l1', 'l2', 'l3', 'start'];
const MENU5 = ['h1', 'score', 'hint', 'l1', 'l2', 'l3', 'l4', 'l5', 'start'];   // S5: скрытая страница — пять уровней
const SHOP = ['sh', 'coins', 'it1', 'it2', 'it3', 'b1', 'b2'];
const SHOP_KEY = ['sh', 'coins', 'it1', 'it2', 'it3', 'key', 'b1', 'b2'];        // S7: «Kalit» после «Eliksir»
const SHOP_TRADE = ['sh', 'coins', 'it1', 'it2', 'it3', 'b1', 'b2', 'b3'];       // S7: «Almashish» в конце
const CSS_MENU = [
  'button { padding: 8px 14px; border-radius: 8px; background-color: lightgray; }',
  '.level { background-color: lightblue; }',
  '.active { background-color: gold; border: 3px solid orange; }',
  '.locked { color: gray; text-decoration: line-through; }',
  '.hidden { display: none; }'
];
const CSS_SHOP = [
  '.item { padding: 6px; background-color: white; }',
  '.sold { color: gray; text-decoration: line-through; }',
  '.sale { color: red; font-weight: bold; }',
  '.buy { background-color: lightgreen; }',
  '.off { background-color: lightgray; color: gray; }',
  '.hidden { display: none; }'
];
const cssClasses = (lines) => lines.map((t) => (/^\s*\.([\w-]+)\s*\{/.exec(t) || [])[1]).filter(Boolean);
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
  b3: (l) => '<button class="buy">' + O('trade', l) + '</button>'
};
function mkPage(keys, l) {
  const shop = keys[0] === 'sh';
  const title = shop ? O('shop', l) : O('title', l);
  return { pg: domPage(keys.map((k) => LINE_OF[k](l)), { title }), keys, title, shop, css: shop ? CSS_SHOP : CSS_MENU };
}
const nodeOf = (P, k) => { const i = P.keys.indexOf(k); return P.pg.nodes.find((n) => n.ln === i && n.tag !== 'html') || null; };
const ixOf = (P, k) => { const n = nodeOf(P, k); return n ? n.ix : null; };
const ixsOf = (P, ks) => ks.map((k) => ixOf(P, k)).filter((x) => x != null);
const newLines = (P, base) => P.keys.map((k, i) => (base.indexOf(k) < 0 ? i : -1)).filter((i) => i >= 0);
const useLessonPage = (keys) => { const lang = useLang(); return useMemo(() => mkPage(keys, lang), [keys, lang]); }; // eslint-disable-line react-hooks/exhaustive-deps
const listIx = (tr, name) => { const b = domBox(tr, name); return isDomList(b) ? b.items.map((x) => x.n.ix) : null; };
const run4 = (code, P) => domTrace4(code, P.pg);
const clsOf = (tr, ix) => dom4Final(tr, ix).cls;
// Кусок страницы для мини-картинки: строки LINE_OF с заменой class (c) и добавленным style (s).
function miniLine(k, ov, l) {
  let ln = LINE_OF[k](l);
  if (ov && ov.c != null) ln = /class="[^"]*"/.test(ln) ? ln.replace(/class="[^"]*"/, 'class="' + ov.c + '"') : ln.replace(/^<(\w+)/, '<$1 class="' + ov.c + '"');
  if (ov && ov.s) ln = ln.replace(/^<(\w+)/, '<$1 style="' + ov.s + '"');
  return ln;
}
const miniHtml = (keys, ov, l) => keys.map((k) => miniLine(k, ov && ov[k], l)).join('\n');
const Q_FIRST = 'let first = document.querySelector(".level");';
const Q_START = 'let start = document.querySelector("#start");';
const Q_HINT = 'let hint = document.querySelector(".hint");';
const Q_LEVELS = 'let levels = document.querySelectorAll(".level");';
const qsCall = (sel, m, c) => 'document.querySelector("' + sel + '").classList.' + m + '("' + c + '");';
// Стиль элемента по строке атрибута style — хозяином стиля (документ createHTMLDocument слоя dom4).
function styleOf(css) {
  const d = dom4Doc();
  if (!d) return null;
  const el = d.createElement('div');
  if (css) el.setAttribute('style', css);
  return el.style;
}
const styleProps = (st) => { const o = []; if (st) for (let i = 0; i < st.length; i += 1) o.push(st[i]); return o; };
let STYLE_NAMES = null;
const styleNames = () => {
  if (STYLE_NAMES) return STYLE_NAMES;
  const st = styleOf('');
  const o = [];
  if (st) for (const k in st) if (typeof st[k] === 'string' && !/^\d+$/.test(k)) o.push(k); // eslint-disable-line guard-for-in
  STYLE_NAMES = o;
  return o;
};
const styleKnownCi = (v) => styleNames().some((k) => k.toLowerCase() === String(v).toLowerCase());

// ── Сцена: script.js (заголовок for с частями, читаемое горит), «Hisob», файлы index.html | style.css, окно Chrome, «Память» ─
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
// «Hisob»: запись в страницу кончается шагом «<ярлык>.<что> ← <значение>» (03 п. 5.9); непринятое — с JE_UI.styleIgnored.
const Hisob = ({ code, tr, A }) => {
  const pick = usePick();
  const s = A && A.k && tr && !A.errLine && !A.scanning ? domCalc4(code, tr, A.k, pick) : [];
  return s.length ? <JsCalc steps={s} cls="j9-calc" noTruthy /> : null;
};
const conItems = (list, pick) => (list || []).map((x) => (x.type === 'more' ? { type: 'more', text: pick(jeFill(JE_UI.more, { n: x.n })), line: x.line } : x.inf && x.why === 'loop' ? { type: 'stop', text: pick(JE_UI.loopStop), line: x.line } : x));
// Окно Chrome: честная страница со style.css, под ней DevTools (Elements | Konsol); «Память» под окном.
function PageSide({ P, A, st }) {
  const pick = usePick();
  const [tab, setTab] = useDevTab(A);
  const S = (A && A.w4) || {};
  const page = A && A.tx ? domPageTx(P.pg, A.tx) : P.pg;
  const chg = A ? (A.ev4 || []).map((e) => e.ix).concat(A.chg ? [A.chg.ix] : []) : null;
  const V = Object.assign({ found: A ? A.found : [], fidx: A ? A.fidx : null, hot: A ? A.hot : null, dim: A ? A.dim : false, scanAt: A ? A.scanAt : null, chg, tlab: pick(UI.target) }, st || {});
  const html = dom4PageHtml(page, S, V);
  return (
    <div className="j13-side j14b-side">
      <DomWin4 title={P.title} frame={<DomFrame html={html} css={P.css.join('\n')} />}
        els={<DomEls page={page} S={S} ev={A ? A.ev4 : null} hot={A ? A.hot : null} />}
        items={conItems(A ? A.shown : [], pick)} empty={UI.conEmpty} found={A ? A.foundOne : null} tab={tab} onTab={setTab} labels={{ el: UI.elements, con: UI.colOut }} />
      <DomMem2 mem={A ? A.mem : []} reads={A ? A.reads : null} />
    </div>
  );
}
// Файлы index.html и style.css: на ноутбуке — оба, на телефоне — вкладками (03 п. 7): поиск и строка link открывают index.html,
// смена class — style.css; ученик переключает сам.
function FilesPane({ P, A, T, linkLit, newLn, cssL, lit, found, tabs }) {
  const L = cssL !== undefined ? cssL : dom4CssL(T, A);
  const scanning = !!(A && A.scanAt != null);
  const [tab, setTab] = useState('css');
  useEffect(() => { if (linkLit || scanning) setTab('html'); }, [linkLit, scanning]);
  const fresh = !!(L && L.fresh);
  useEffect(() => { if (fresh) setTab('css'); }, [fresh, L && L.k]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className={'j14b-files is-' + tab + (tabs ? ' is-tabbed' : '')}>
      <div className="j14b-ftabs" translate="no">
        {[['html', 'index.html'], ['css', 'style.css']].map(([k, t]) => <button key={k} type="button" className={tab === k ? 'is-on' : ''} onClick={() => setTab(k)}>{t}</button>)}
      </div>
      <HtmlPane4 page={P.pg} scanAt={A ? A.scanAt : null} found={found || (A ? A.found : [])} lit={lit !== undefined ? lit : A ? A.hot : null} newLn={newLn} linkLit={linkLit} cls="j14b-fh" />
      <CssPane lines={P.css} L={L} cls="j14b-fc" />
    </div>
  );
}
// «Kerak»: мини-картинка нужного вида рядом с целью (03: пунктир «Kerak» с видом).
function MiniFrame({ keys, ov, P, cls }) {
  const lang = useLang();
  return <DomFrame html={miniHtml(keys, ov, lang)} css={P.css.join('\n')} mini cls={'j14b-mpf' + (cls ? ' ' + cls : '')} />;
}
function Goal({ text, keys, ov, P }) {
  const pick = usePick();
  return <div className="j5-rule j14b-goal"><span>{pick(text)}</span><MiniFrame keys={keys} ov={ov} P={P} /></div>;
}
// Вариант-картинка: кусок страницы (и строка Elements) или красная строка консоли.
function MiniOpt({ o, P, el }) {
  const lang = useLang();
  if (o.err) return <span className="j14b-mp is-err"><span className="j14b-mp-con"><i aria-hidden="true">×</i>Uncaught TypeError</span></span>;
  return (
    <span className="j14b-mp">
      <MiniFrame keys={o.keys} ov={o.ov} P={P} />
      {el ? <code className="j14b-mp-el">{domParts(miniLine(o.keys[0], o.ov && o.ov[o.keys[0]], lang))}</code> : null}
    </span>
  );
}
const Scene = ({ cls, left, right }) => (
  <div className={'kz-scene j1-scene j1-pair j9 j9m j13 j14b ' + (cls || '')}>
    <div className="kz-col">{left}</div>
    <div className="kz-col">{right}</div>
  </div>
);

// ── H2 · HOOK «Кнопка в новой одежде»: угадай кнопку и её class; потом запуск, say[1], askDone ───────────────────────
const H2_CODE = [Q_FIRST, 'first.classList.add("active");'];
const H2_OPTS = [{ keys: ['l1'], ov: { l1: { c: 'active' } } }, { keys: ['l1'], ov: { l1: { c: 'level active' } } }, { keys: ['l1'], ov: {} }, { err: true }];
const H2_RIGHT = 1;
function H2({ p }) {
  const c = C.h2;
  const log = useLog();
  const P = useLessonPage(MENU);
  const [rec, put] = useRec('h2');
  const solved = !!(rec && rec.done);
  const [ch, setCh] = useState(solved ? rec.i : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'wonder' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tr = useMemo(() => (ch != null ? run4(H2_CODE, P) : null), [ch, P]);
  const A = useDomAnim4(tr, 0, 600, 240, H2_CODE);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const tap = (i) => {
    if (!canTap || ch != null) return;
    const t = run4(H2_CODE, P);
    sfx(i === H2_RIGHT ? 'ok' : 'pop', true); setCh(i);
    log({ screenId: 'h2', type: 'hook-guess', correct: i === H2_RIGHT, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i });
    sayNow(i === H2_RIGHT ? c.right : c.wrong, i === H2_RIGHT ? 'smile' : 'wonder');
    tm.current = setTimeout(() => { put({ done: true, i: i }); sayNow(c.say[1], 'wonder'); }, domMs2(t, 600, 240) + 600);
  };
  const on = ch != null;
  const AA = on ? A : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} />
        <Scene cls={'j14b-h2' + (on ? ' is-on' : ' is-norun')} left={<>
          <KzCode lines={codeLines(H2_CODE, AA)} cls="kz-code-sm j1-js j1-num" />
          {on && tr ? <Hisob code={H2_CODE} tr={tr} A={A} /> : null}
          {on ? <FilesPane P={P} A={AA} T={tr} /> : null}
          <div className={'j1-opts j7-opts j14b-opts j14b-opts4' + (on ? ' is-answered' : '')}>
            {H2_OPTS.map((o, i) => (
              <button key={i} type="button" data-v={'o' + i} disabled={!canTap || on} onClick={() => tap(i)}
                className={'j1-opt j7-opt kz-a-drop' + (on && i === H2_RIGHT ? ' is-ok' : '') + (ch === i && i !== H2_RIGHT ? ' is-bad' : '')} translate="no">
                <MiniOpt o={o} P={P} el />
              </button>
            ))}
          </div>
        </>} right={<PageSide P={P} A={AA} />} />
      </Sheet>
    </StageB>
  );
}

// ── S1, S3 · SHOW: запуски фазами от файла; остановки по шагу, кругу или в конце; смена class — Elements и style.css ──────
// phases[i]: { code, stops: [{ at: шаг | 'end', lap: круг, say: [номер steps], poses }], newAt, ms (доля паузы) }.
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
  const codes = phases.map((ph) => ph.code);
  const trs = useMemo(() => codes.map((cd) => run4(cd, P)), [P]); // eslint-disable-line react-hooks/exhaustive-deps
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
    const sc = 260 * rm * Math.min(1, pl.ms || 1);   // скан быстрее в длинных фазах: без речи не дольше ~6 с (помощник бездействия — 8 с)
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
        steps.push({ wait: (st && st.domSets4 ? 1500 : 800) * f });
      }
      from = Math.max(from, to + 1);
    };
    pl.stops.forEach((sp) => {
      stepTo(stopAt(codes[i], T, sp));
      sp.say.forEach((n, j) => steps.push({ say: [{ text: c.steps[n], pose: (sp.poses && sp.poses[j]) || 'point' }] }));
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
  const A = k === 0 ? null : domView4(T, k, s, code);
  const newAt = phases[ph].newAt || [];
  const lines = codeLines(code, A, (i) => ({ cls: (k === 0 ? ' j2-dim' : '') + (newAt.indexOf(i) >= 0 ? ' is-new j7-newl' : '') }));
  const linkLit = !!d.link && speaker.text === c.say;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <Scene cls={'j13-show j14b-show j14b-' + id} left={<>
          <span className="j5-runs">{phases.map((x, i) => <i key={i} className={i < ph ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(UI.runN)} {i + 1}</i>)}</span>
          <LoopCode key={ph} A={A} code={code} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {A ? <Hisob code={code} tr={T} A={A} /> : null}
          <FilesPane P={P} A={A} T={T} linkLit={linkLit} />
        </>} right={<PageSide P={P} A={A} />} />
      </Sheet>
    </StageB>
  );
}
const S1_D = { link: true, phases: [
  { code: H2_CODE, stops: [{ at: 'end', say: [0], poses: ['explain'] }] },
  { code: [Q_FIRST, 'first.classList.remove("level");'], newAt: [1], stops: [{ at: 'end', say: [1], poses: ['point'] }] },
  { code: [Q_LEVELS, 'for (let i = 0; i < levels.length; i++) {', '  levels[i].classList.add("locked");', '}'], newAt: [0, 1, 2, 3], ms: 0.7,
    stops: [{ lap: 1, say: [2], poses: ['explain'] }, { at: 'end', say: [3], poses: ['smile'] }] }
] };
const S3_D = { phases: [
  { code: [Q_START, 'start.style.backgroundColor = "gold";'], stops: [{ at: 'end', say: [0], poses: ['explain'] }] },
  { code: [Q_HINT, 'hint.style.fontSize = "24px";'], newAt: [0, 1], stops: [{ at: 'end', say: [1], poses: ['point'] }] },
  { code: [Q_FIRST, 'first.classList.add("active");', Q_START, 'start.style.backgroundColor = "gold";'], newAt: [0, 1, 2, 3], ms: 0.5, stops: [{ at: 'end', say: [2], poses: ['smile'] }] }
] };

// ── S2 · PREDICT «Какой станет страница?»: варианты — мини-картинки; запуск после ответа, реакция после запуска;
// R2 — разгадка (после реакции звучит riddle, style.css пробегает скан); промах — близнец (twinNo + twin.why) (03 п. 3) ──
const S2_ROUNDS = [
  { code: [qsCall('.hint', 'add', 'hidden')], a: 1, keys: ['same', null, 'locked'], view: ['score', 'hint'],
    opts: [{ ov: {} }, { ov: { hint: { c: 'hint hidden' } } }, { ov: { hint: { c: 'hint locked' } } }],
    twin: { code: [qsCall('#start', 'add', 'locked')], a: 0, view: ['l3', 'start'], opts: [{ ov: { start: { c: 'locked' } } }, { ov: {} }, { ov: { start: { c: 'hidden' } } }] } },
  { code: [qsCall('.level', 'add', 'gold')], a: 2, keys: ['gold', 'err', null], view: ['l1', 'l2'],
    opts: [{ ov: { l1: { s: 'background-color: gold' } } }, { err: true }, { ov: {} }],
    twin: { code: [qsCall('#start', 'add', 'blue')], a: 0, view: ['l3', 'start'], opts: [{ ov: {} }, { ov: { start: { s: 'background-color: royalblue; color: white' } } }, { err: true }] } },
  { code: [qsCall('.level', 'remove', 'level')], a: 0, keys: [null, 'gone', 'same'], view: ['l1', 'l2'],
    opts: [{ ov: { l1: { c: '' } } }, { ov: { l1: { c: 'hidden' } } }, { ov: {} }],
    twin: { code: [qsCall('#start', 'remove', 'active')], a: 1, view: ['l3', 'start'], opts: [{ ov: { start: { c: 'hidden' } } }, { ov: {} }, { ov: { start: { c: 'active' } } }] } }
];
const S2_MS = 560, S2_SCAN = 220;
function S2({ p }) {
  const c = C.s2;
  const log = useLog();
  const P = useLessonPage(MENU);
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => S2_ROUNDS.map((R, i) => Object.assign({}, R, { why: c.rounds[i].why, no: c.rounds[i].no, ri: i, twin: Object.assign({}, R.twin, { why: c.rounds[i].twin.why, ri: i }) })), []); // eslint-disable-line react-hooks/exhaustive-deps
  const tw = useTwinQueue(base);
  const RS = tw.q;
  const [r, setR] = useState(solved ? base.length - 1 : 0);
  const R = RS[r];
  const code = R.code;
  const [ans, setAns] = useState(solved ? R.a : null);
  const [msg, setMsg] = useState(null);
  const misses = useRef(0), taps = useRef(0), twins = useRef(0), twinMiss = useRef(0), missR = useRef({}), riddleAns = useRef(null);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tr = useMemo(() => run4(code, P), [P, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim4(ans != null ? tr : null, r, S2_MS, S2_SCAN, code);
  // Разгадка R2: пока звучит riddle, style.css пробегает скан — правила gold нет, ничего не загорается.
  const riddleOn = speaker.text === c.riddle;
  const cssL = riddleOn ? { n: nodeOf(P, 'l1'), oldC: 'level', newC: 'level gold', fresh: true, k: 'rd' } : undefined;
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
    const riddle = R.ri === 1 && !R.isTwin;
    if (riddle) riddleAns.current = ok ? 'right' : R.keys[i];
    let m;
    if (ok) { sfx('ok', true); setMsg(null); m = R.why || null; } else {
      misses.current += 1; sfx('soft', true);
      missR.current[r] = true; if (R.isTwin) twinMiss.current += 1;
      if (misses.current >= 2) lad.bump();
      m = R.isTwin ? joinL(c.twinNo, R.why) : (R.why ? joinL(R.no[R.keys[i]], R.why) : R.no[R.keys[i]]);
      if (!R.isTwin && tw.add(r)) twins.current += 1;
    }
    const lastR = (ok || R.isTwin) && r === RS.length - 1;
    const praise = praiseAt(c.right, R.ri);
    const speech = ok ? (m ? joinL(praise, m) : praise) : m;
    const twinAfter = !ok && !R.isTwin && !lastR;
    clearTimeout(tmSay.current);
    tmSay.current = setTimeout(() => {
      if (!ok) setMsg(zwN(m, misses.current)); // промах — панель ошибки вместе с речью, когда запуск уже показан
      if (lastR) {
        put({ done: true });
        const soloN = RS.filter((x, kk) => !x.isTwin && !missR.current[kk]).length;
        const h = { selfSolved: hm.current < 3 && misses.current === 0, helped: hm.current > 0 || misses.current > 0 };
        log({ screenId: 's2', type: 'predict-look', correct: twinMiss.current === 0 && hm.current < 3, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: soloN, riddleAnswer: riddleAns.current });
        sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
        return;
      }
      sayNow(speech, ok ? 'smile' : 'think');
      if (riddle) say(c.riddle, 'wonder');
      if (twinAfter) say(jssUi('twinNext'), 'explain');
      setWaitNext(true);
    }, domMs2(tr, S2_MS, S2_SCAN));
  };
  const done = ans != null && !A.fresh;
  const AA = ans != null ? A : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved || riddleOn ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg && !riddleOn} />
        <Scene cls={'j14b-s2' + (ans != null ? ' is-ans' : ' is-norun')} left={<>
          <Dots RS={RS} r={r} done={ans != null} />
          <KzCode key={r} lines={codeLines(code, AA)} cls="kz-code-sm j1-js j1-num" />
          {AA ? <Hisob code={code} tr={tr} A={A} /> : null}
          <div className={'j1-opts j7-opts j14b-opts' + (ans != null ? ' is-answered' : '')}>
            {R.opts.map((o, i) => (
              <button key={r + ':' + i} type="button" data-v={'o' + i} disabled={!canTap || ans != null || solved} onClick={() => tap(i)}
                className={'j1-opt j7-opt kz-a-drop' + (done && i === R.a ? ' is-ok' : '') + (done && ans === i && i !== R.a ? ' is-bad' : '') + (!done && ans === i ? ' is-chosen' : '')} translate="no">
                <MiniOpt o={Object.assign({ keys: R.view }, o)} P={P} />
              </button>
            ))}
          </div>
          <FilesPane P={P} A={AA} T={tr} cssL={cssL} tabs />
        </>} right={<PageSide P={P} A={AA} />} />
      </Sheet>
    </StageB>
  );
}

// ── S4 · LEVEL-1 «Оформи меню»: R1 — поле в кавычках класса; R2 — поле на месте имени свойства (03 п. 3) ─────────────
const s4Code = (r, v) => (r === 0 ? [Q_FIRST, 'first.classList.add("' + v + '");'] : [Q_START, 'start.style.' + v + ' = "gold";']);
const S4_GOAL = [{ keys: ['l1'], ov: { l1: { c: 'level active' } } }, { keys: ['start'], ov: { start: { s: 'background-color: gold' } } }];
// Фон золотой, и ничего, кроме фона, не дописано (рамка и цвет текста прежние).
const onlyGoldBg = (css) => { const st = styleOf(css); return !!st && st.backgroundColor === 'gold' && styleProps(st).every((x) => /^background/.test(x)); };
function s4Check(r, v, P) {
  const M = C.s4.rounds[r].msgs;
  const MO = C.s4.msgs;
  const code = s4Code(r, v);
  const tr = run4(code, P);
  const e = errOf(tr);
  const res = (m, ran) => ({ m, code: ran ? code : null, tr: ran ? tr : null });
  if (r === 0) {
    if (v && !e && clsOf(tr, ixOf(P, 'l1')).indexOf('active') >= 0) return res(null, true);
    if (!v) return { m: M.empty, empty: true };   // пустое поле (и одна «;») — не промах (пакет правок, В3)
    if (CYR.test(v)) return res(M.cyrCls);
    if (/["'`();]/.test(v)) return res(M.whole);
    if (e) return res(/InvalidCharacterError/.test(e.text) ? M.space : MO.other, true);
    if (v[0] === '.') return res(M.dot, true);
    if (v[0] === '#') return res(M.hash, true);
    if (v.toLowerCase() === 'active') return res(M.case, true);
    if (v === 'level') return res(M.already, true);
    if (v === 'locked' || v === 'hidden') return res(M.otherLook, true);
    return res(M.noRule, true);
  }
  if (v && !e && onlyGoldBg(dom4Final(tr, ixOf(P, 'start')).css)) return res(null, true);
  if (!v) return { m: M.empty, empty: true };
  if (cyrOut(v)) return res(M.cyr);
  if (/[="'`;()]/.test(v) || /^\./.test(v) || /^style\b/.test(v)) return res(M.whole3);
  if (tr.syn) return res(v.indexOf('-') >= 0 ? M.dash : M.syntax4, true);
  if (e) return res(MO.other, true);
  if (!dom4Known(v) && styleKnownCi(v)) return res(M.camel, true);
  if (v === 'color') return res(M.textColor, true);
  if (dom4Known(v)) return res(M.otherProp, true);
  return res(M.noProp, true);
}
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const log = useLog();
  const P = useLessonPage(MENU);
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [okR, setOkR] = useState(solved);
  const ty = useTagTyping({ max: 30 });
  const TR = c.rounds[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const okCode = s4Code(1, 'backgroundColor');
  const [shown, setShown] = useState(solved ? okCode : null);
  const [tr, setTr] = useState(() => (solved ? run4(okCode, P) : null));
  const [runN, setRunN] = useState(0);
  const A = useDomAnim4(tr, r + ':' + runN, 520, 200, shown);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0 });
  const third = useRef(false), emp = useRef(0);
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
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = () => {
    if (!canTap || okR || waitNext) return;
    const v = stripSemi(ty.val);
    const res = s4Check(r, v, P);
    if (res.empty) { T.setMsg(zwN(res.m, ++emp.current)); sayNow(res.m, 'think'); return; }
    rs.current.tries += 1;
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    if (res.m) { rs.current.misses += 1; missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0 };
    if (r === 0) { sfx('ok', true); tm.current = setTimeout(() => { sayNow(TR.right, 'smile'); setWaitNext(true); }, domMs2(res.tr, 520, 200)); return; }
    put({ done: true });
    const allMiss = stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0);
    const h = helpOf(hm, third.current, allMiss);
    log(T.logRec('s4', 'fill-look', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, solved: solvedOf(h) }, h)));
    sfx('win', true);
    tm.current = setTimeout(() => sayNow(joinL(TR.right, c.ok), 'cheer'), domMs2(res.tr, 520, 200));
  };
  const code = shown || s4Code(r, '¤');
  const gap = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 30, led, false);
  const AA = tr ? A : null;
  const q = (k) => <span key={k} className="j1-str">"</span>;
  const lines = codeLines(code, AA).map((x, i) => {
    if (okR || i !== 1) return x;
    const cls = 'is-hl j1-line' + execCls(AA, 2);
    if (r === 0) return codeLine('l1', kp(jsParts('first.classList.add('), 'a').concat([<span key="gw" className="j10-gw">{q('q1')}{gap}{q('q2')}{kp(jsParts(');'), 'b')}</span>]), { d: 0, cls });
    return codeLine('l1', kp(jsParts('start.style.'), 'a').concat([<span key="gw" className="j10-gw">{gap}{kp(jsParts(' = "gold";'), 'b')}</span>]), { d: 0, cls });
  });
  const G = S4_GOAL[r];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === 1) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j13-gap j14b-s4 j14b-r' + r + (tr ? '' : ' is-norun')} left={<>
          <span className="j1-dots">{[0, 1].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} keys={G.keys} ov={G.ov} P={P} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
          {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
          <FilesPane P={P} A={AA} T={tr} tabs />
        </>} right={<PageSide P={P} A={AA} st={{ target: tr ? null : ixOf(P, r === 0 ? 'l1' : 'start') }} />} />
        {!okR ? <KeyRow keys={r === 0 ? [] : []} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 1} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S5 · LEVEL-2 «Закрой все уровни»: два места × кусочек → ключ; второй промах на месте — hints[1], третий — образец,
// четвёртый — подсветка; после сборки — запуск, скрытый прогон (пять уровней) и таблица UI.runs ────────────────────────
const S5_TOK = [
  { id: 'li', t: 'levels[i]' }, { id: 'lk', t: '"locked"' },
  { id: 'lv', t: 'levels' }, { id: 'l0', t: 'levels[0]' }, { id: 'i', t: 'i' }, { id: 'dot', t: '".locked"' }, { id: 'nq', t: 'locked' }, { id: 'up', t: '"Locked"' },
  { id: 'ac', t: '"active"' }   // пакет правок, М1: класс есть в style.css, но вид другой
];
const S5_EXP = ['li', 'lk'];
const S5_CODE = [Q_LEVELS, 'for (let i = 0; i < levels.length; i++) {', '  levels[i].classList.add("locked");', '}'];
function s5Miss(k0, id) {
  const M = C.s5.msgs;
  if (k0 === 0) return id === 'lv' ? M.wholeList : id === 'l0' ? M.zeroOnly : id === 'i' ? M.idxOnly : M.p1;
  // М1: кусочек места 1 на месте 2 — p2wrong; "active" — своя реакция
  return id === 'dot' ? M.dot : id === 'nq' ? M.noQuotes : id === 'up' ? M.case : id === 'ac' ? M.active : /^(li|lv|l0|i)$/.test(id) ? M.p2wrong : M.p2;
}
function S5({ p }) {
  const pick = usePick();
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
  const [phase, setPhase] = useState(solved ? 2 : 0);   // 0 — сборка, 1 — видимый прогон, 2 — скрытый прогон и таблица
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);   // «Davom etish» — после скрытого прогона и записи в журнал
  const tokText = (id) => S5_TOK.find((x) => x.id === id).t;
  const trV = useMemo(() => run4(S5_CODE, P), [P]);
  const trH = useMemo(() => run4(S5_CODE, P5), [P5]);
  const trA = phase === 2 ? trH : phase === 1 ? trV : null;
  const PP = phase === 2 ? P5 : P;
  const A = useDomAnim4(trA, phase, phase === 2 ? 300 : 420, phase === 2 ? 90 : 140, S5_CODE);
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
      // Помощь считается до сборки: во время прогонов помощник бездействия мигает лампочкой — это не подсказка ученику.
      const hmAt = { current: hm.current }, askedAt = T.lad.asked.current;
      setPhase(1);
      later(() => {
        setPhase(2);
        later(() => {
          put({ done: true });
          const misses = posMiss.current.reduce((a, x) => a + x, 0);
          const h = helpOf(hmAt, third.current || litUsed.current, misses);
          log(T.logRec('s5', 'build-class-all', Object.assign({ correct: !litUsed.current && !third.current, firstTry: misses === 0, hints: askedAt, depth: hmAt.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, solved: solvedOf(h) }, h)));
          sfx('win', true); sayNow(c.ok, 'cheer');
        }, domMs2(trH, 300, 90));
      }, domMs2(trV, 420, 140) + 500);
    }
  };
  const done = k >= 2;
  let lines;
  if (done) lines = codeLines(S5_CODE, trA ? A : null);
  else {
    const slot = (key, on) => <span key={key} className={'j7-slot j9-tokslot' + (on ? ' is-now' : '')} aria-hidden="true" />;
    const tokEl = (j) => (j < k ? <span key={'p' + j} className="j13b-tok">{kp(jsParts(tokText(placed[j])), 'p' + j)}</span> : slot('s' + j, j === k));
    lines = codeLines(S5_CODE, null, () => ({ cls: ' j2-dim' }));
    lines[2] = codeLine('l2', [tokEl(0)].concat(kp(jsParts('.classList.add('), 'm'), [tokEl(1)], kp(jsParts(');'), 'z')), { d: 1, cls: 'j1-line is-hl' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const runRow = (Pg, tr) => {
    const set = ixsOf(Pg, Pg.keys.filter((x) => /^l\d$/.test(x)));
    const n = set.filter((ix) => clsOf(tr, ix).indexOf('locked') >= 0).length;
    return { v: pick(fillL(UI.runs, { n: set.length })), want: 'locked × ' + set.length, got: errOf(tr) ? pick(UI.err) : 'locked × ' + n, ok: !errOf(tr) && n === set.length };
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-build j13-s6 j14b-s5' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')} left={<>
          {!done ? <Goal text={c.goal} keys={['l1', 'l2', 'l3']} ov={{ l1: { c: 'level locked' }, l2: { c: 'level locked' }, l3: { c: 'level locked' } }} P={P} /> : null}
          <LoopCode key={done ? 'full' + phase : 'part'} A={trA ? A : null} code={S5_CODE} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {done && trA ? <Hisob code={S5_CODE} tr={trA} A={A} /> : null}
          {phase === 2 ? <RunTable rows={[runRow(P, trV), runRow(P5, trH)]} col={lit('index.html')} cls="j13b-runs" /> : null}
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
          {done ? <FilesPane P={PP} A={trA ? A : null} T={trA} newLn={phase === 2 ? newLines(P5, MENU) : null} tabs /> : null}
        </>} right={<PageSide P={PP} A={trA ? A : null} st={{ target: trA ? null : ixsOf(P, ['l1', 'l2', 'l3']) }} />} />
      </Sheet>
    </StageB>
  );
}

// ── S6 · CHECK «Найди и почини»: строка → три исправления → запуск; why после верного; каждый раунд — исходное меню ────
const S6_RD = [
  { bug: 1, code: [Q_FIRST, 'first.classList.add(".active");'], goal: { keys: ['l1'], ov: { l1: { c: 'level active' } } },
    fixes: [['ok', 'first.classList.add("active");'], ['case', 'first.classList.add("Active");'], ['remove', 'first.classList.remove("active");']] },
  { sayKey: 'r2say', bug: 0, code: ['let size = "24";', Q_HINT, 'hint.style.fontSize = size;'], goal: { keys: ['hint'], ov: { hint: { s: 'font-size: 24px' } } },
    fixes: [['ok', 'let size = "24px";'], ['num', 'let size = 24;'], ['gap', 'let size = "24 px";']] },
  { sayKey: 'r3say', bug: 2, code: [Q_START, 'console.log(start);', 'start.style.backgroundColor = gold;'], goal: { keys: ['start'], ov: { start: { s: 'background-color: gold' } } },
    fixes: [['ok', 'start.style.backgroundColor = "gold";'], ['oneQuote', 'start.style.backgroundColor = "gold;'], ['badValue', 'start.style.backgroundColor = "golden";']] }
];
// Пакет правок, М2: поломка в разных местах — R1 строка 2 из 2, R2 строка 1 из 3 (значение в коробке size), R3 строка 3 из 3.
// Верная строка-сосед — своя реплика: msgOk у строки 2, msgOk2 у второй верной строки.
function S6({ p }) {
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
  const fixes = R.fixes;
  const BUG = R.bug;
  const code = R.code.map((x, i) => (i === BUG && fix != null ? fixes[fix][1] : x));
  const tr = useMemo(() => run4(code, P), [code.join('|'), P]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim4(tr, r + ':' + runN, 460, 180, code);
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
    log({ screenId: 's6', type: 'fix-look', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: S6_RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: S6_RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
    sayNow(joinL(joinL(praiseAt(c.right, r), TR.why), c.ok), 'cheer');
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
    say(R.code.length > 2 && i === (BUG === 0 ? 2 : 1) ? TR.msgOk2 : TR.msgOk, 'think');
    if (pr().lineMisses >= 2) lad.bump();
  };
  const pickFix = (j) => {
    if (!canTap || solved || okR || !found) return;
    const f = fixes[j];
    setFix(j); setRunN((x) => x + 1);
    const ms = domMs2(run4(R.code.map((x, i) => (i === BUG ? f[1] : x)), P), 460, 180);
    if (f[0] === 'ok') {
      if (lad.lv >= 3 || pr().fixMisses >= 2) litUsed.current = true;
      sfx('ok', true); setOkR(true); setMsg(null); pr();
      if (r === last) { tm.current = setTimeout(finish, ms); return; }
      tm.current = setTimeout(() => { sayNow(joinL(praiseAt(c.right, r), TR.why), 'smile'); setWaitNext(true); }, ms);
      return;
    }
    fixMiss.current += 1; pr().fixMisses += 1; sfx('soft', true);
    setFound(false);
    tm.current = setTimeout(() => { say(TR.fixNo[f[0]], 'think'); }, Math.min(ms, 2200));
    lad.bump();
  };
  const lines = codeLines(code, A, (i) => ({
    cls: (i === BUG && found && !okR ? ' is-hl j6-picked' : '') + (okR && i === BUG ? ' is-found' : '') + (bad === i ? ' is-bad' : '') + (lad.lv >= 3 && !found && !okR && i === BUG ? ' is-hl' : ''),
    onTap: canTap && !solved && !okR ? () => tapLine(i) : null, disabled: !canTap
  }));
  const ask = found && !okR ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j7-fix j13-fix j14b-s6 j14b-r' + r} left={<>
          <span className="j1-dots">{S6_RD.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <Goal text={TR.goal} keys={R.goal.keys} ov={R.goal.ov} P={P} />
          <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
          {found && !okR ? (
            <div className="j6-fixes" translate="no">
              {order.map((j) => {
                const f = fixes[j];
                return (
                  <button key={r + ':' + j} type="button" data-v={'f' + f[0]} disabled={!canTap} onClick={() => pickFix(j)}
                    className={'j5-lineb kz-a-drop' + (lad.lv >= 3 && f[0] === 'ok' ? ' is-led' : '')}>
                    <code>{jsParts(f[1].trim())}</code>
                  </button>
                );
              })}
            </div>
          ) : null}
          <FilesPane P={P} A={A} T={tr} tabs />
        </>} right={<PageSide P={P} A={A} />} />
      </Sheet>
    </StageB>
  );
}

// ── S7 · TRANSFER «Лавка в новой одежде»: let ¤1 = ¤2; for (…<имя>.length…) { <имя>[i].¤3; }; карточки; чек-лист;
// скрытая страница с ещё одним элементом; причины строго по 03, п. 3 ─────────────────────────────────────────────────
const S7_CARDS = [
  { key: 'sold', cls: 'sold', set: ['it1', 'it2', 'it3'], hidden: SHOP_KEY, hset: ['it1', 'it2', 'it3', 'key'] },
  { key: 'sale', cls: 'sale', set: ['it1', 'it2', 'it3'], hidden: SHOP_KEY, hset: ['it1', 'it2', 'it3', 'key'] },
  { key: 'off', cls: 'off', set: ['b1', 'b2'], hidden: SHOP_TRADE, hset: ['b1', 'b2', 'b3'] }
];
const S7_BUSY = ['document', 'console', 'window', 'let', 'const', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'do', 'true', 'false', 'null',
  'undefined', 'new', 'class', 'this', 'typeof', 'switch', 'case', 'break', 'continue', 'default', 'in', 'of', 'delete', 'void', 'with', 'yield', 'await',
  'try', 'catch', 'finally', 'throw', 'import', 'export', 'super', 'extends', 'enum', 'static', 'location', 'top', 'NaN', 'Infinity'];
const OTHER_M = /getElementById|getElementsByClassName|getElementsByTagName|getElementsByName/;
const s7Code = (name, q, v3) => ['let ' + name + ' = ' + q + ';', 'for (let i = 0; i < ' + name + '.length; i++) {', '  ' + name + '[i].' + v3 + ';', '}'];
const selArgAll = (q) => { const m = /querySelectorAll\s*\(\s*(["'`])([^"'`]*)\1\s*\)/.exec(q); return m ? m[2] : null; };
// Прогон по странице: найденное, классы набора (прежние + класс карточки), остальное не тронуто.
function s7Run(code, Pg, set, name, cls) {
  const tr = domTrace4(code, Pg.pg);
  const e = errOf(tr);
  const inf = isInf(tr);
  const want = ixsOf(Pg, set);
  const got = tr.syn ? null : listIx(tr, name);
  const els = Pg.pg.nodes.filter((n) => n.par && n.tag !== 'html' && n.tag !== 'head' && n.tag !== 'body' && n.tag !== 'title');
  const fin = {};
  els.forEach((n) => { fin[n.ix] = tr.syn ? { cls: dom4Toks(n.attr('class')), css: n.attr('style') } : dom4Final(tr, n.ix); });
  const orig = (n) => dom4Toks(n.attr('class'));
  const setOk = !e && !inf && want.every((ix) => { const n = Pg.pg.nodes[ix]; const o = orig(n); return sameSet(fin[ix].cls, o.indexOf(cls) >= 0 ? o : o.concat([cls])); });
  const restOk = els.every((n) => want.indexOf(n.ix) >= 0 || (sameSet(fin[n.ix].cls, orig(n)) && (fin[n.ix].css || null) === (n.attr('style') || null)));
  const setCss = want.every((ix) => (fin[ix].css || null) === (Pg.pg.nodes[ix].attr('style') || null));
  const diff = want.map((ix) => { const o = orig(Pg.pg.nodes[ix]); const f = fin[ix].cls; return { add: f.filter((x) => o.indexOf(x) < 0), lost: o.filter((x) => f.indexOf(x) < 0) }; });
  const cnt = want.filter((ix) => fin[ix].cls.indexOf(cls) >= 0).length;
  return { tr, e, inf, want, got, listOk: !!got && sameSeq(got, want), ok: setOk && restOk && setCss, setOk: setOk && setCss, restOk, diff, cnt };
}
function s7Check(card, a1, a2, a3, l) {
  const M = C.s7.msgs;
  const name = String(a1 || '').trim();
  const q = stripSemi(a2 || '');
  const v3 = stripSemi(a3 || '');
  if (!name) return { m: M.empty1, empty: 1 };
  if (!q) return { m: M.empty2, empty: 1 };
  if (!v3) return { m: M.empty3, empty: 1 };
  const cd = S7_CARDS[card];
  const PV = mkPage(SHOP, l), PH = mkPage(cd.hidden, l);
  const code = s7Code(name, q, v3);
  const validName = /^[A-Za-z_$][\w$]*$/.test(name) && name !== 'i' && S7_BUSY.indexOf(name) < 0;
  const qn = noSp(q);
  const hasQsa = qn.indexOf('document.querySelectorAll(') >= 0;
  const flagsOf = (V, H) => ({ a: validName, b: hasQsa && !!(V && V.listOk), c: !!(V && V.ok), d: !!(V && H && V.ok && H.ok) });
  const res = (m, V, H, ex) => Object.assign({ m, code: V ? code : null, tr: V ? V.tr : null, V, H, flags: flagsOf(V, H) }, ex || {});
  const runs = () => [s7Run(code, PV, cd.set, name, cd.cls), s7Run(code, PH, cd.hset, name, cd.cls)];
  // успех — до причин
  if (validName && hasQsa) {
    const [V, H] = runs();
    if (V.ok && H.ok) return res(null, V, H, { flags: { all: true } });
  }
  // до запуска
  if (cyrOut(name) || cyrOut(q) || cyrOut(v3)) return res(M.cyr);
  if (CYR.test(q)) return res(M.cyrSel);
  if (CYR.test(v3)) return res(M.cyrCls);
  if (name === 'i') return res(M.nameI);
  if (S7_BUSY.indexOf(name) >= 0) return res(M.nameBusy);
  if (!/^[A-Za-z_$][\w$]*$/.test(name)) return res(M.nameBad);
  if (/^let\b/.test(q)) return res(M.whole2);
  if (OTHER_M.test(q)) return res(M.otherMethod);
  if (!/queryselector/i.test(q)) return res(M.noQsa);
  const u3 = unQ(v3);
  if (new RegExp('^' + reEsc(name) + '\\s*[[.]').test(v3) || /;/.test(u3) || /\bfor\b/.test(u3)) return res(M.whole4);
  if (/^style\b/.test(v3)) return res(M.useClass);
  if (!/classlist|classname/i.test(u3)) return res(M.noClassList);
  // после запуска (состав коробки — до ошибок строк 2–3)
  const [V, H] = runs();
  const e = V.e || H.e;
  const tr = V.e ? V.tr : H.tr;
  if (V.tr.syn || H.tr.syn) return res(/\(\s*[#.]/.test(q) ? M.noQuotesSel : /\(\s*[#.]/.test(v3) ? M.dotNoQuotes : M.syntax, V, H);
  if (e && e.line === 1) {
    if (isRef(e)) {
      if (/before initialization/.test(e.text)) return res(M.other, V, H);
      const n = refName(e);
      if (n === 'Document') return res(M.docCase, V, H);
      if (n && new RegExp('\\(([^)]*[^\\w$.])?' + reEsc(n) + '(?![\\w$])').test(unQ(q))) return res(M.noQuotes2, V, H);
      return res(M.name, V, H);
    }
    if (isTyp(e) && / is not a function/.test(e.text)) {
      if (/^document\s*\.\s*[A-Za-z_$][\w$]*\s*\(.*\)$/.test(q)) return res(M.qsaName, V, H);
      if (qn.indexOf('document.querySelectorAll(') !== 0) return res(M.notDoc, V, H);
      return res(M.other, V, H);
    }
    if (isBadSel(e)) return res(M.badSel, V, H);
    return res(M.other, V, H);
  }
  const box = domBox(V.tr, name);
  const qsOne = /querySelector\s*\(/.test(q);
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
  if (e) {
    if (e.line === 3 && isRef(e)) {
      if (/before initialization/.test(e.text)) return res(M.other, V, H);
      const n = refName(e);
      if (n && new RegExp('\\(([^)]*[^\\w$.])?' + reEsc(n) + '(?![\\w$])').test(u3)) return res(M.noQuotesCls, V, H);
      if (n && new RegExp('(^|[^\\w$.])' + reEsc(n) + '\\s*\\.').test(u3)) return res(M.boxName, V, H);
      return res(M.noQuote8, V, H);
    }
    if (e.line === 3 && isTyp(e)) {
      if (/Cannot read properties of undefined \(reading '/.test(e.text) && /^classlist/i.test(v3) && !/^classList/.test(v3)) return res(M.clCase, V, H);
      if (/ is not a function/.test(e.text)) {
        if (/className\s*\.\s*(add|remove)\s*\(/.test(u3)) return res(M.cnAdd, V, H);
        const m = /classlist\s*\.\s*(add|remove)\s*\(/i.exec(u3);
        if (m && !/classList\s*\.\s*(add|remove)\s*\(/.test(m[0])) return res(M.addCase, V, H);
        return res(M.other, V, H);
      }
      return res(M.other, V, H);
    }
    if (e.line === 3 && /InvalidCharacterError/.test(e.text)) return res(inQ(v3).some((x) => /\s/.test(x)) ? M.space : M.other, V, H);
    if (e.line === 3 && /must not be empty/.test(e.text)) return res(M.emptyTok, V, H);
    return res(M.other, V, H);
  }
  if (V.inf || H.inf) return res(M.other, V, H);
  // итог по классам набора (видимый прогон)
  if (!V.ok) {
    const D = V.diff;
    if (/\.\s*remove\s*\(/.test(u3)) return res(M.removeNo, V, H);
    if (D.every((x) => !x.add.length && !x.lost.length)) return res(M.noneAdded, V, H);
    const lost = D.some((x) => x.lost.length);
    if (lost && /\bclassName\b/.test(u3)) return res(M.className, V, H);
    if (lost && D.some((x) => x.add.length)) return res(M.lostCls, V, H);
    if (D.some((x) => x.add.length > 1)) return res(M.extraCls, V, H);
    const one = D.find((x) => x.add.length === 1);
    if (one) {
      const t = one.add[0];
      if (t[0] === '.') return res(M.dot, V, H);
      if (t[0] === '#') return res(M.hash, V, H);
      if (t.toLowerCase() === cd.cls) return res(M.case, V, H);
      if (cssClasses(CSS_SHOP).indexOf(t) >= 0 && t !== cd.cls) return res(M.otherLook7, V, H);
      if (cssClasses(CSS_SHOP).indexOf(t) < 0) return res(M.noRule, V, H);
    }
    return res(M.other, V, H);
  }
  if (!H.ok) return res(M.hidden, V, H, { table: true, hiddenFail: true });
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
  const pr0 = solved ? store.get('j14bProg') : null;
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
  const [tr, setTr] = useState(() => (pr0 ? run4(pr0.code, P) : null));
  const [tbl, setTbl] = useState(null);
  const [runN, setRunN] = useState(0);
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const third = useRef(false), hiddenFail = useRef(false), emp = useRef(0);
  const trV = useMemo(() => (tr ? domViewTr(tr) : null), [tr]);
  const A = useDomAnim4(trV, runN, 420, 160, shown);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const led3 = useIdleLed(canTap && !ok && !!ty1.val && !!ty2.val && !ty3.val, 0);
  const leds = [null, led1, led2, led3];
  const cd = S7_CARDS[card];
  const pickCard = (i) => {
    if (ok || !canTap || i === card) return;
    sfx('tap', true);
    setCard(i); setShown(null); setTr(null); setTbl(null); T.setMsg(null); setFlags(null);
  };
  const tmOk = useRef(null);
  useEffect(() => () => clearTimeout(tmOk.current), []);
  const run = () => {
    if (!canTap || ok) return;
    const res = s7Check(card, ty1.val, ty2.val, ty3.val, lang);
    setFlags(res.flags || null);
    if (res.hiddenFail) hiddenFail.current = true;
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    setTbl(res.table && res.V && res.H ? [res.V, res.H] : null);
    if (res.empty) { emp.current += 1; T.setMsg(zwN(res.m, emp.current)); sayNow(res.m, 'think'); return; }
    if (res.m) { missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true);
    const nm = ty1.val.trim();
    store.set('j14bProg', { card, name: nm, code: res.code });
    put({ done: true });
    const own = { card: cd.key, name: nm, code: res.code.join('\n') };
    log(T.logRec('s7', 'own-class', Object.assign({ correct: !third.current, card: own.card, name: own.name, code: own.code, ownClass: own, hiddenFail: hiddenFail.current }, helpOf(hm, third.current, misses), { solved: solvedOf(helpOf(hm, third.current, misses)) })));
    tmOk.current = setTimeout(() => sayNow(c.ok, 'cheer'), domMs2(res.tr, 420, 160));
  };
  // Enter — в первое пустое поле (следующее раньше), иначе проверка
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
  const nmT = nm || '…';
  const all = ok ? codeLines(code, AA) : [
    codeLine('l0', kp(jsParts('let'), 'a').concat([' ', gapF(1), ' ', <span key="eq" className="j1-punc">=</span>, ' ', <span key="gw" className="j10-gw">{gapF(2)}<span className="j1-punc">;</span></span>]), { d: 0, cls: 'is-hl j1-line' + execCls(AA, 1) }),
    codeLine('l1', jsParts('for (let i = 0; i < ' + nmT + '.length; i++) {'), { d: 0, cls: 'j1-line' + (nm ? '' : ' j2-dim') + execCls(AA, 2) }),
    codeLine('l2', kp(jsParts(nmT + '[i].'), 'b').concat([<span key="gw3" className="j10-gw">{gapF(3)}<span className="j1-punc">;</span></span>]), { d: 1, cls: 'is-hl j1-line' + execCls(AA, 3) }),
    codeLine('l3', jsParts('}'), { d: 0, cls: 'j1-line' + execCls(AA, 4) })
  ];
  const tRows = tbl ? tbl.map((x) => ({ v: pick(fillL(UI.runs, { n: x.want.length })), want: cd.cls + ' × ' + x.want.length, got: x.e ? pick(UI.err) : cd.cls + ' × ' + x.cnt, ok: x.ok })) : null;
  const keys = act === 1 ? ['_'] : act === 2 ? ['.', '(', ')', '"', '#'] : ['.', '(', ')', '"'];
  const goalOv = {};
  cd.set.forEach((k) => { goalOv[k] = { c: (k[0] === 'b' ? 'buy ' : 'item ') + cd.cls }; });
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <Scene cls={'j7-own j13-own j14b-s7' + (tr ? '' : ' is-norun') + (tRows ? ' has-tbl' : '')} left={<>
          <div className="j7-evs" translate="no">
            {S7_CARDS.map((x, i) => (
              <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickCard(i)} className={'j7-ev' + (card === i ? ' is-on' : '')}>{pick(c.cards[i])}</button>
            ))}
          </div>
          <Goal text={c.goal} keys={cd.set} ov={goalOv} P={P} />
          <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
          <LoopCode key={'k' + card} A={AA} code={code} lines={all} cls="kz-code-sm j1-js j1-num" />
          {trV ? <Hisob code={code} tr={trV} A={A} /> : null}
          {tRows ? <RunTable rows={tRows} col={lit('index.html')} cls="j13b-runs" /> : null}
          {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example)} /> : null}
          <FilesPane P={P} A={AA} T={trV} lit={tr ? undefined : ixsOf(P, cd.set)} tabs />
        </>} right={<PageSide P={P} A={AA} st={{ target: tr ? null : ixsOf(P, cd.set) }} />} />
        {!ok ? <KeyRow keys={keys} ty={tys[act]} canTap={canTap} onCheck={run} ready={!!ty1.val.trim() && ty2.val.trim().length >= 10 && ty3.val.trim().length >= 3} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E2 · ACHIEVEMENT: лавка и программа ученика по шагам (рамки, круги, классы в Elements, правила style.css); плашки; мостик ─
const E2_ROLES = { cls: '#7C3AED', css: '#0FA38E', style: '#FA4F28', loop: '#B45309' };
const E2_FALLBACK = s7Code('items', 'document.querySelectorAll(".item")', 'classList.add("sold")');
function j14bProg(store) {
  const pr = store.get('j14bProg');
  return pr && pr.code ? { prog: pr.code, mine: true } : { prog: E2_FALLBACK, mine: false };
}
function E2({ p }) {
  const pick = usePick();
  const c = C.e2;
  const store = useStore();
  const P = useLessonPage(SHOP);
  const base = j14bProg(store);
  // ownKodi — вариант строки own для запасной программы: в озвучку идёт либо одна, либо другая
  const kodiText = (c.say.find((x) => x.k === 'ownKodi') || {}).text;
  const say0 = c.say.filter((x) => x.k !== 'ownKodi').map((x) => (x.k === 'own' && !base.mine ? { k: x.k, text: kodiText } : x));
  const [speaker, , spoken] = useVoice(say0.map((x, i) => ({ text: x.text, pose: i === say0.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (say0.find((x) => x.text === speaker.text) || {}).k || null;
  const prog = base.prog;
  const tr = useMemo(() => domViewTr(run4(prog, P)), [prog.join('|'), P]); // eslint-disable-line react-hooks/exhaustive-deps
  const [again, setAgain] = useState(0);
  useEffect(() => { if (curK === 'own') setAgain((x) => x + 1); }, [curK]);
  const A = useDomAnim4(tr, again, 480, 200, prog);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j13 j13-end j14b j14b-end">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' ? ' is-on' : '')}>
              <LoopCode A={A} code={prog} lines={codeLines(prog, A)} cls="kz-code-sm j1-js j1-num" />
            </div>
            <PageSide P={P} A={A} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E2_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'css') ? ' is-on' : '')} style={{ '--jc': E2_ROLES[k] }}>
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
const lessonArtifact = (store) => { const pr = store.get('j14bProg'); return pr && pr.code ? { type: 'js-dom-class', code: pr.code.join('\n') } : null; };
