// =============================================================================
// УРОК 25 «Меняем текст на странице» — экраны (решение docs/resheniya-js/urok-25/03 > 02 раздел 4 > 02 раздел 3 > 01).
// Слой страницы — ../jsengine/dom.part.jsx (Урок 23), dom2.part.jsx (Урок 24) и dom3.part.jsx (Урок 25: textContent — чтение и запись,
// наложение текста на страницу, is-ch и прежний текст зачёркнутым). Раскладка — как в Уроках 23–24: слева index.html (только чтение)
// и script.js, справа окно Chrome (страница и консоль) и «Память». index.html от записи не меняется — меняется страница в окне.
// =============================================================================
Object.assign(JE_UI, JEX, { len: UI.lenLabel });
const cLog = (expr) => 'console.log(' + expr + ');';
const O = (k, l) => jssOutL(k, l);
const errOf = (tr) => tr.items.find((x) => x.type === 'err' && !x.inf) || null;
const isRef = (e) => !!e && /ReferenceError/.test(e.text);
const isTyp = (e) => !!e && /TypeError/.test(e.text);
const isBadSel = (e) => !!e && /is not a valid selector|The provided selector is empty/.test(e.text);
const isSynE = (tr, e) => !!e && (tr.syn || (/SyntaxError/.test(e.text) && !isBadSel(e)));
const refName = (e) => { const m = e && /ReferenceError: ([\w$]+) is not defined/.exec(e.text); return m ? m[1] : null; };
const reEsc = (x) => x.replace(/[$]/g, '\\$');
const stripSemi = (x) => JS_Q(x).trim().replace(/;\s*$/, '').trim();
// Вне кавычек: строки "…" и '…' — пусто; у шаблона `…` остаётся только то, что в ${…} (это код, а не буквы).
const unQ = (v) => String(v).replace(/`[^`]*`/g, (s) => '""' + (s.match(/\$\{[^}]*\}/g) || []).map((x) => ' ' + x.slice(2, -1) + ' ').join('') + '""').replace(/"[^"]*"|'[^']*'/g, '""');
const nameIn = (txt, n) => new RegExp('(^|[^\\w$.])' + reEsc(String(n)) + '(?![\\w$])').test(unQ(txt));
const kp = (list, pre) => list.map((x, i) => (React.isValidElement(x) ? React.cloneElement(x, { key: pre + i }) : x));
const CYR = /[Ѐ-ӿ]/;
// Кириллица вне кавычек; незакрытая кавычка — до конца поля тоже «в кавычках» (подпись по-русски с потерянной кавычкой — это синтаксис, а не раскладка).
const cyrOut = (s) => CYR.test(unQ(s).replace(/""/g, ' ').replace(/["'`].*$/, ''));
const noSp = (s) => String(s).replace(/\s+/g, '');
const lev = (a, b) => { let d = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[b.length]; };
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

// ── Страницы (тексты — OUT языка урока; имена class и id — английские) ──────────────────────────────────────────────
const SHOP = ['sh', 'coins', 'it1', 'it2', 'it3', 'b1', 'b2'];
const BOARD = ['rh', 'ol', 'r1', 'r2', 'r3', 'olc'];
const CARD = ['ch', 'info'];
const LINE_OF = {
  sh: (l) => '<h1>' + O('shop', l) + '</h1>',
  coins: (l) => '<p id="coins">' + O('coins', l) + '</p>',
  it1: (l) => '<p class="item">' + O('sword', l) + '</p>',
  it2: (l) => '<p class="item">' + O('shield', l) + '</p>',
  it3: (l) => '<p class="item">' + O('potion', l) + '</p>',
  b1: (l) => '<button class="buy">' + O('buyBtn', l) + '</button>',
  b2: (l) => '<button class="buy">' + O('sellBtn', l) + '</button>',
  rh: (l) => '<h1>' + O('records', l) + '</h1>',
  ol: () => '<ol>',
  r1: (l) => '  <li class="score">' + O('dash', l) + '</li>',
  r2: (l) => '  <li class="score">' + O('dash', l) + '</li>',
  r3: (l) => '  <li class="score">' + O('dash', l) + '</li>',
  olc: () => '</ol>',
  ch: () => '<h1>?</h1>',
  info: () => '<p id="info">?</p>'
};
function mkPage(keys, l) {
  const shop = keys[0] === 'sh';
  const title = shop ? O('shop', l) : keys[0] === 'rh' ? O('records', l) : O('title', l);
  return { pg: domPage(keys.map((k) => LINE_OF[k](l)), { title }), keys, title, shop };
}
const nodeOf = (P, k) => { const i = P.keys.indexOf(k); return P.pg.nodes.find((n) => n.ln === i && n.tag !== 'html') || null; };
const ixOf = (P, k) => { const n = nodeOf(P, k); return n ? n.ix : null; };
const useLessonPage = (keys) => { const lang = useLang(); return useMemo(() => mkPage(keys, lang), [keys, lang]); }; // eslint-disable-line react-hooks/exhaustive-deps
const run3 = (code, P) => domTrace3(code, P.pg);
const textAt = (tr, P, k) => domTextOf(tr, ixOf(P, k));
const qsLet = (v, sel) => 'let ' + v + ' = document.querySelector("' + sel + '");';
const Q_COINS = qsLet('coinsEl', '#coins');
const Q_TITLE = qsLet('title', 'h1');
const Q_ITEMS = 'let items = document.querySelectorAll(".item");';
const strL = (k, l, tail) => '"' + O(k, l) + (tail || '') + '"';

// ── Сцена: код (заголовок for с частями, читаемое горит), «Hisob», окно Chrome (страница с наложением текста), «Память» ─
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
  const s = A && A.k && tr && !A.errLine && !A.scanning ? domCalc3(code, tr, A.k) : [];
  return s.length ? <JsCalc steps={s} cls="j9-calc" noTruthy /> : null;
};
const conItems = (list, pick) => (list || []).map((x) => (x.type === 'more' ? { type: 'more', text: pick(jeFill(JE_UI.more, { n: x.n })), line: x.line } : x.inf && x.why === 'loop' ? { type: 'stop', text: pick(JE_UI.loopStop), line: x.line } : x));
function DomSide({ P, A, st }) {
  const pick = usePick();
  // После прогона, где текст сменился, ярлыки найденного (li.score …) не закрывают новый текст.
  const clean = !!A && !A.fresh && !!A.tx && Object.keys(A.tx).length > 0;
  const S = Object.assign({ scanAt: A ? A.scanAt : null, found: A && !clean ? A.found : [], fidx: A && !clean ? A.fidx : null, hot: A ? A.hot : null, dim: A && !clean ? A.dim : false, chg: A ? A.chg : null }, st || {});
  const page = A && A.tx ? domPageTx(P.pg, A.tx) : P.pg;
  return (
    <div className="j13-side">
      <DomWin title={P.title} items={conItems(A ? A.shown : [], pick)} empty={UI.conEmpty} found={A ? A.foundOne : null}>
        <DomPage2 page={page} st={S} labels={{ target: UI.target }} cls={P.shop ? 'j13b-shop' : ''} />
      </DomWin>
      <DomMem2 mem={A ? A.mem : []} reads={A ? A.reads : null} />
    </div>
  );
}
const HtmlSide = ({ P, A, newLn }) => (
  <HtmlPane2 page={P.pg} scanAt={A ? A.scanAt : null} found={A ? A.found : []} lit={A ? A.hot : null} newLn={newLn} />
);
// Таблица прогонов по странице: значение · UI.expected · UI.colPage (03 п. 5.11).
function PageTable({ head, rows }) {
  const pick = usePick();
  return (
    <div className="j6-tbl j13b-runs" translate="no">
      <div className="j6-tbl-h"><span>{head}</span><span>{pick(UI.expected)}</span><span>{pick(UI.colPage)}</span></div>
      {(rows || []).map((r, i) => (
        <div key={i + ':' + r.v} className={'j6-tbl-r kz-a-drop ' + (r.ok ? 'is-ok' : 'is-bad')} style={{ '--dl': (i * 0.08) + 's' }}>
          <b>{r.v}</b><span>{r.want}</span><span>{r.got}</span>
        </div>
      ))}
    </div>
  );
}

// ── S1 · HOOK «Монеты не меняются»: запуск находит абзац; потом Коди загадывает и печатает строку coinsEl = "…" (без запуска) ─
const S1_CODE = [Q_COINS];
function S1({ p }) {
  const c = C.s1;
  const lang = useLang();
  const log = useLog();
  const P = useLessonPage(SHOP);
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [ran, setRan] = useState(solved);
  const [shownLine, setShownLine] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say, pose: 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tr = useMemo(() => (ran ? run3(S1_CODE, P) : null), [ran, P]);
  const A = useDomAnim3(tr, 0, 560, 240, S1_CODE);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const go = () => {
    if (!canTap || ran) return;
    sfx('pop', true); setRan(true);
    log({ screenId: 's1', type: 'hook', firstTry: true, attempts: 1, hints: 0, depth: 0, helped: false });
    const t = run3(S1_CODE, P);
    tm.current.push(setTimeout(() => {
      sayNow(c.two, 'point');
      say(c.riddle, 'smile');
      tm.current.push(setTimeout(() => { setShownLine(true); put({ done: true }); }, reduceMotion() ? 100 : 2600));
    }, domMs2(t, 560, 240)));
  };
  const code = shownLine ? S1_CODE.concat(['coinsEl = ' + strL('coinsLabel', lang, '60') + ';']) : S1_CODE;
  const lines = codeLines(code, ran ? A : null, (i) => ({ cls: (!ran ? ' j2-dim' : '') + (i === 1 ? ' is-new j7-newl j2-dim' : '') }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={shownLine ? null : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={shownLine ? c.askDone : c.ask} />
        <div className={'kz-scene j1-scene j1-pair j9 j9m j13 j13b j14-s1' + (ran ? '' : ' is-norun')}>
          <div className="kz-col">
            <HtmlSide P={P} A={ran ? A : null} />
            <KzCode lines={lines} cls="kz-code-sm j1-js j1-num" />
          </div>
          <div className="kz-col"><DomSide P={P} A={ran ? A : null} /></div>
        </div>
        {!ran ? <RunBar onRun={go} ready canTap={canTap} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S2, S5 · SHOW: запуски фазами; остановки по шагу, кругу или в конце; смена текста — вспышка и прежний текст зачёркнут ──
// phases[i]: { code(l), stops: [{ at: шаг | 'end', lap: круг, say: [номер steps], poses }], newAt, ms (доля паузы) }.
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
  const P = useLessonPage(SHOP);
  const phases = d.phases;
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const lang = useLang();
  const codes = useMemo(() => phases.map((ph) => ph.code(lang)), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const trs = useMemo(() => codes.map((cd) => run3(cd, P)), [codes, P]);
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
    const sc = 260 * rm;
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
        steps.push({ wait: (st && st.domSet ? 1300 : 800) * f });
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
  const A = k === 0 ? null : domView3(T, k, s, code);
  const newAt = phases[ph].newAt || [];
  const lines = codeLines(code, A, (i) => ({ cls: (k === 0 ? ' j2-dim' : '') + (newAt.indexOf(i) >= 0 ? ' is-new j7-newl' : '') }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className={'kz-scene j1-scene j1-pair j9 j9m j13 j13b j13-show j14-show'}>
          <div className="kz-col">
            <span className="j5-runs">{phases.map((x, i) => <i key={i} className={i < ph ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(UI.runN)} {i + 1}</i>)}</span>
            <HtmlSide P={P} A={A} />
            <LoopCode key={ph} A={A} code={code} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {A ? <Hisob code={code} tr={T} A={A} /> : null}
          </div>
          <div className="kz-col"><DomSide P={P} A={A} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}
const S2_D = { phases: [
  { code: () => [Q_COINS, cLog('coinsEl.textContent')], stops: [{ at: 'end', say: [0], poses: ['explain'] }] },
  { code: (l) => [Q_COINS, 'coinsEl.textContent = ' + strL('coinsLabel', l, '60') + ';'], newAt: [1], stops: [{ at: 'end', say: [1, 2], poses: ['point', 'explain'] }] },
  { code: (l) => ['let coins = 60;', Q_COINS, 'coinsEl.textContent = ' + strL('coinsLabel', l) + ' + coins;'], newAt: [0, 2], ms: 0.85, stops: [{ at: 'end', say: [3], poses: ['smile'] }] }
] };
const S5_D = { phases: [
  { code: (l) => [Q_ITEMS, 'items.textContent = ' + strL('sold', l) + ';'], stops: [{ at: 'end', say: [0], poses: ['explain'] }] },
  { code: () => [Q_ITEMS, 'for (let i = 0; i < items.length; i++) {', '  items[i].textContent = (i + 1) + ". " + items[i].textContent;', '}'], newAt: [1, 2, 3], ms: 0.6,
    stops: [{ lap: 1, say: [1], poses: ['explain'] }, { at: 'end', say: [2], poses: ['smile'] }] }
] };

// ── S3 · PREDICT «Что станет со страницей?»: варианты — мини-страницы; запуск после ответа, реакция после запуска;
// R1 — разгадка (после реакции звучит riddle, на миг — верная строка и вспышка); промах — близнец (twinNo + twin.why) ─────
// opt: { k: 'says' | 'same' | 'quiet' | 'empty' | 'err' | 'con' | 'conSame', el: 'p' | 'h1', t: ключ OUT текста, n: число в конце, raw: текст как есть }
// R4 (07.12.2026, В2 оценки) — ученик сам читает textContent: console.log(coinsEl.textContent), страница не меняется
const S3_ROUNDS = [
  { code: (l) => [Q_COINS, 'coinsEl = ' + strL('coinsLabel', l, '60') + ';'], a: 1, keys: ['kodi', null, 'err', 'empty'],
    opts: [{ k: 'says', el: 'p', t: 'coinsLabel', n: '60' }, { k: 'same', el: 'p' }, { k: 'err' }, { k: 'empty', el: 'p' }],
    twin: { code: (l) => [Q_TITLE, 'title = ' + strL('bazaar', l) + ';'], a: 2, opts: [{ k: 'says', el: 'h1', t: 'bazaar' }, { k: 'err' }, { k: 'same', el: 'h1' }, { k: 'empty', el: 'h1' }] } },
  { code: (l) => [Q_COINS, 'coinsEl.textcontent = ' + strL('coinsLabel', l, '60') + ';'], a: 0, keys: [null, 'case', 'err2', 'empty'],
    opts: [{ k: 'same', el: 'p' }, { k: 'says', el: 'p', t: 'coinsLabel', n: '60' }, { k: 'err' }, { k: 'empty', el: 'p' }],
    twin: { code: (l) => [Q_TITLE, 'title.TextContent = ' + strL('bazaar', l) + ';'], a: 1, opts: [{ k: 'says', el: 'h1', t: 'bazaar' }, { k: 'same', el: 'h1' }, { k: 'err' }, { k: 'empty', el: 'h1' }] } },
  { code: (l) => [qsLet('msg', '#msg'), 'msg.textContent = ' + strL('hello', l) + ';'], a: 2, keys: ['appear', 'silent', null, 'con'],
    opts: [{ k: 'says', el: 'p', t: 'hello' }, { k: 'quiet', el: 'p' }, { k: 'err' }, { k: 'con', t: 'hello' }],
    twin: { code: (l) => [qsLet('el', '.coins'), 'el.textContent = ' + strL('coinsLabel', l, '60') + ';'], a: 0, opts: [{ k: 'err' }, { k: 'says', el: 'p', t: 'coinsLabel', n: '60' }, { k: 'same', el: 'p' }, { k: 'con', t: 'coinsLabel', n: '60' }] } },
  { code: () => [Q_COINS, 'console.log(coinsEl.textContent);'], a: 1, keys: ['zero', null, 'err', 'empty'],
    opts: [{ k: 'says', el: 'p', t: 'coinsLabel', n: '0' }, { k: 'conSame', t: 'coins' }, { k: 'err' }, { k: 'empty', el: 'p' }],
    twin: { code: () => [Q_TITLE, 'console.log(title.textContent);'], a: 2, opts: [{ k: 'err' }, { k: 'con', raw: 'title' }, { k: 'conSame', t: 'shop' }, { k: 'empty', el: 'h1' }] } }
];
const S3_MS = 520, S3_SCAN = 220;
function MiniPage({ o, lang }) {
  const pick = usePick();
  const t = o.raw ? o.raw : o.t ? O(o.t, lang) + (o.n || '') : '';
  const orig = o.el === 'h1' ? O('shop', lang) : O('coins', lang);
  const cap = o.k === 'says' ? fillL(OUT.pageSays, { t }) : o.k === 'same' ? OUT.pageSame : o.k === 'quiet' ? OUT.pageSameQuiet : o.k === 'empty' ? (o.el === 'h1' ? OUT.hEmpty : OUT.pEmpty) : o.k === 'con' ? fillL(OUT.conSays, { t }) : o.k === 'conSame' ? fillL(OUT.conSame, { t }) : OUT.redErr;
  let view;
  if (o.k === 'err') view = <span className="j14-mp-err">Uncaught TypeError</span>;
  else if (o.k === 'con' || o.k === 'conSame') view = <span className="j14-mp-con">{t}</span>;
  else {
    const txt = o.k === 'says' ? t : o.k === 'empty' ? '' : orig;
    view = <span className={'j14-mp-el is-' + (o.el || 'p') + (o.k === 'empty' ? ' is-empty' : '') + (o.k === 'says' ? ' is-new' : '')}>{txt || ' '}</span>;
  }
  return <span className={'j14-mp is-' + o.k}><span className="j14-mp-win">{view}</span><span className="j14-mp-cap">{pick(cap)}</span></span>;
}
function S3({ p }) {
  const lang = useLang();
  const c = C.s3;
  const log = useLog();
  const P = useLessonPage(SHOP);
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => S3_ROUNDS.map((R, i) => Object.assign({}, R, { why: c.rounds[i].why, no: c.rounds[i].no, ri: i, twin: Object.assign({}, R.twin, { why: c.rounds[i].twin.why, ri: i }) })), []); // eslint-disable-line react-hooks/exhaustive-deps
  const tw = useTwinQueue(base);
  const RS = tw.q;
  const [r, setR] = useState(solved ? base.length - 1 : 0);
  const R = RS[r];
  const code = R.code(lang);
  const [ans, setAns] = useState(solved ? R.a : null);
  const [msg, setMsg] = useState(null);
  const misses = useRef(0), taps = useRef(0), twins = useRef(0), twinMiss = useRef(0), missR = useRef({}), riddleAns = useRef(null);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tr = useMemo(() => run3(code, P), [P, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim3(ans != null ? tr : null, r, S3_MS, S3_SCAN, code);
  // Разгадка R1: пока звучит riddle, на миг — верная строка и вспышка у абзаца.
  const riddleOn = speaker.text === c.riddle;
  const codeR = useMemo(() => [Q_COINS, 'coinsEl.textContent = ' + strL('coinsLabel', lang, '60') + ';'], [lang]);
  const trR = useMemo(() => run3(codeR, P), [codeR, P]);
  const AR = useDomAnim3(riddleOn ? trR : null, 'rd', 700, 120, codeR);
  // Третья ступень: «Память» после строки 1 (до ответа).
  const show3 = ans == null && !solved && lad.lv >= 3;
  const A1 = show3 ? domView3(tr, 1, -1, code) : null;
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
    if (R.ri === 0 && !R.isTwin) riddleAns.current = ok ? 'right' : R.keys[i];
    let m;
    if (ok) { sfx('ok', true); setMsg(null); m = R.why; } else {
      misses.current += 1; sfx('soft', true);
      missR.current[r] = true; if (R.isTwin) twinMiss.current += 1;
      if (misses.current >= 2) lad.bump();
      m = R.isTwin ? joinL(c.twinNo, R.why) : joinL(R.no[R.keys[i]], R.why);
      if (!R.isTwin && tw.add(r)) twins.current += 1;
    }
    const lastR = (ok || R.isTwin) && r === RS.length - 1;
    const riddle = R.ri === 0 && !R.isTwin;
    const speech = ok ? joinL(praiseAt(c.right, R.ri), m) : m;
    const twinAfter = !ok && !R.isTwin && !lastR;
    clearTimeout(tmSay.current);
    tmSay.current = setTimeout(() => {
      if (!ok) setMsg(zwN(m, misses.current)); // промах — панель ошибки вместе с речью, когда запуск уже показан
      if (lastR) {
        put({ done: true });
        const soloN = RS.filter((x, kk) => !x.isTwin && !missR.current[kk]).length;
        const h = { selfSolved: hm.current < 3 && misses.current === 0, helped: hm.current > 0 || misses.current > 0 };
        log({ screenId: 's3', type: 'predict-text', correct: twinMiss.current === 0 && hm.current < 3, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: soloN, riddleAnswer: riddleAns.current });
        sayNow(ok ? joinL(speech, c.ok) : speech, ok ? 'cheer' : 'think');
        return;
      }
      sayNow(speech, ok ? 'smile' : 'think');
      if (riddle) say(c.riddle, 'wonder');
      if (twinAfter) say(jssUi('twinNext'), 'explain');
      setWaitNext(true);
    }, domMs2(tr, S3_MS, S3_SCAN));
  };
  const done = ans != null && !A.fresh;
  const AA = riddleOn ? AR : ans != null ? A : A1;
  const cd = riddleOn ? codeR : code;
  const lines = codeLines(cd, AA, (i) => ({ cls: riddleOn && i === 1 ? ' is-new j7-newl' : '' }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved || riddleOn ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg && !riddleOn} />
        <div className={'kz-scene j1-scene j1-pair j9 j9m j13 j13b j14-s3' + (ans != null ? ' is-ans' : ' is-norun')}>
          <div className="kz-col">
            <Dots RS={RS} r={r} done={ans != null} />
            <HtmlSide P={P} A={AA} />
            <KzCode key={r + (riddleOn ? 'r' : '')} lines={lines} cls="kz-code-sm j1-js j1-num" />
            <div className={'j1-opts j7-opts j11-opts j14-opts' + (ans != null ? ' is-answered' : '')}>
              {R.opts.map((o, i) => (
                <button key={r + ':' + i} type="button" data-v={'o' + i} disabled={!canTap || ans != null || solved} onClick={() => tap(i)}
                  className={'j1-opt j7-opt kz-a-drop' + (done && i === R.a ? ' is-ok' : '') + (done && ans === i && i !== R.a ? ' is-bad' : '') + (!done && ans === i ? ' is-chosen' : '')} translate="no">
                  <MiniPage o={o} lang={lang} />
                </button>
              ))}
            </div>
          </div>
          <div className="kz-col"><DomSide P={P} A={AA} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S4 · LEVEL-1 «Новая вывеска и монеты»: R1 — поле на месте свойства; R2 — поле значения, скрытые прогоны 10 и 120 ─────
const S4_COINS = [75, 10, 120];
const s4Code = (r, v, l, coins) => (r === 0 ? [Q_TITLE, 'title.' + v + ' = ' + strL('bazaar', l) + ';'] : ['let coins = ' + (coins == null ? 75 : coins) + ';', Q_COINS, 'coinsEl.textContent = ' + v + ';']);
function s4Check(r, v, P, l) {
  const M = C.s4.rounds[r].msgs;
  const MO = C.s4.msgs;
  const res = (m, tr, ex) => Object.assign({ m, code: tr ? s4Code(r, v, l) : null, tr }, ex || {});
  if (r === 0) {
    const tr = run3(s4Code(0, v, l), P);
    const e = errOf(tr);
    if (v && !e && textAt(tr, P, 'sh') === O('bazaar', l)) return res(null, tr);
    if (!v) return res(M.empty, null, { empty: true });
    if (CYR.test(v)) return res(MO.cyr);
    if (/=|["'`]|\btitle\s*\./.test(v)) return res(M.whole4);
    if (v === 'outerHTML' || v === 'outerText') return res(M.outer);
    if (v.toLowerCase() === 'textcontent' && v !== 'textContent') return res(M.caseProp1, tr);
    if (isSynE(tr, e)) return res(M.syntax1, tr);
    if (e) return res(MO.other, tr);
    if (textAt(tr, P, 'sh') === O('shop', l)) return res(M.wrongProp, tr);
    return res(MO.other, tr);
  }
  const label = O('coinsLabel', l);
  const runs = S4_COINS.map((n) => { const tr = run3(s4Code(1, v, l, n), P); const e = errOf(tr); return { n, tr, e, text: e ? null : textAt(tr, P, 'coins'), ok: !e && textAt(tr, P, 'coins') === label + n }; });
  const [V] = runs;
  const tbl = (ex) => Object.assign({ runs }, ex || {});
  if (v && runs.every((x) => x.ok)) return res(null, V.tr, tbl());
  if (!v) return res(M.empty, null, { empty: true });
  if (cyrOut(v)) return res(MO.cyr);
  if (/textContent\s*=(?!=)/.test(v) || /^let\b/.test(v)) return res(M.whole5);
  const e = V.e;
  if (isSynE(V.tr, e)) return res(M.syntax2, V.tr);
  if (isRef(e) && !/before initialization/.test(e.text)) {
    const n = refName(e);
    if (n && !new RegExp('(^|[^\\w$.])' + reEsc(n) + '\\s*\\(').test(unQ(v))) return res(n.toLowerCase() === 'coins' || lev(n.toLowerCase(), 'coins') <= 2 ? M.boxTypo : M.noQuote4, V.tr);
    return res(MO.other, V.tr);
  }
  if (e) return res(MO.other, V.tr);
  const t = V.text;
  if (/^(["'])[^"']*\1$/.test(v) || (/^`[^`]*`$/.test(v) && v.indexOf('${') < 0)) return res(M.literal4, V.tr);
  if (/\d/.test(v) && !nameIn(v, 'coins')) return res(M.byHand, V.tr);
  if (/(["'`])[^"'`]*coins[^"'`]*\1/.test(v) && !nameIn(v, 'coins')) return res(M.inQuotes, V.tr);
  if (t.indexOf('[object HTML') >= 0) return res(M.elInText, V.tr);
  if (t === '75') return res(M.noLabel, V.tr);
  if (t.indexOf(O('coins', l)) >= 0) return res(M.selfRef, V.tr);
  if (t !== label + 75 && noSp(t) === noSp(label + 75)) return res(M.format, V.tr);
  const bare = (x) => noSp(x).replace(/:/g, '').toLowerCase();
  if (/^\s*75\D/.test(t) && bare(t) === bare('75' + label)) return res(M.order, V.tr);
  if (V.ok && !runs.every((x) => x.ok)) return res(M.hidden, V.tr, tbl({ hiddenFail: true }));
  return res(MO.other, V.tr);
}
function S4({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s4;
  const log = useLog();
  const P = useLessonPage(SHOP);
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [okR, setOkR] = useState(solved);
  const ty = useTagTyping({ max: 50 });
  const TR = c.rounds[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const okCode = s4Code(1, '"' + O('coinsLabel', lang) + '" + coins', lang);
  const [shown, setShown] = useState(solved ? okCode : null);
  const [tr, setTr] = useState(() => (solved ? run3(okCode, P) : null));
  const [runs, setRuns] = useState(null);
  const [runN, setRunN] = useState(0);
  const A = useDomAnim3(tr, r + ':' + runN, 460, 200, shown);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0 });
  const third = useRef(false), hiddenFail = useRef(false), emp = useRef(0);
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
      setR(1); setOkR(false); setShown(null); setTr(null); setRuns(null); ty.setVal(''); T.setMsg(null); T.lad.clear();
      rs.current = { tries: 0, misses: 0 };
      sayNow(c.rounds[1].say, 'explain');
    }, reduceMotion() ? 100 : 700);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = () => {
    if (!canTap || okR || waitNext) return;
    const v = stripSemi(ty.val);
    const res = s4Check(r, v, P, lang);
    if (res.empty) { T.setMsg(zwN(res.m, ++emp.current)); sayNow(res.m, 'think'); return; } // пустое поле — не промах (как в S8)
    rs.current.tries += 1;
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    setRuns(res.runs && (res.hiddenFail || !res.m) ? res.runs : null);
    if (res.hiddenFail) hiddenFail.current = true;
    if (res.m) { rs.current.misses += 1; missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0, hiddenFail: r === 1 ? hiddenFail.current : undefined };
    if (r === 0) { sfx('ok', true); tm.current = setTimeout(() => { sayNow(TR.right, 'smile'); setWaitNext(true); }, domMs2(res.tr, 460, 200)); return; }
    put({ done: true });
    const allMiss = stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0);
    const h = helpOf(hm, third.current, allMiss);
    log(T.logRec('s4', 'text-write', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current, hiddenFail: hiddenFail.current, solved: solvedOf(h) }, h)));
    sfx('win', true);
    tm.current = setTimeout(() => sayNow(c.ok, 'cheer'), domMs2(res.tr, 460, 200));
  };
  const code = shown || s4Code(r, '¤', lang);
  const gap = gapOf('g', ty, T.setMsg, run, TR.ph, TR.ask, 50, led, r === 1);
  const lines = codeLines(code, tr ? A : null).map((x, i) => {
    if (okR) return x;
    const cls = 'is-hl j1-line' + execCls(tr ? A : null, i + 1);
    if (r === 0 && i === 1) return codeLine('l1', kp(jsParts('title.'), 'a').concat([<span key="gw" className="j10-gw">{gap}{kp(jsParts(' = ' + strL('bazaar', lang) + ';'), 'b')}</span>]), { d: 0, cls });
    if (r === 1 && i === 2) return codeLine('l2', kp(jsParts('coinsEl.textContent ='), 'a').concat([' ', <span key="gw" className="j10-gw">{gap}<span className="j1-punc">;</span></span>]), { d: 0, cls });
    return x;
  });
  const tRows = runs ? runs.map((x) => ({ v: String(x.n), want: O('coinsLabel', lang) + x.n, got: x.e ? pick(UI.err) : x.text, ok: x.ok })) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || (okR && r === 1) ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j9 j9m j13 j13b j13-gap j14-s4 j13-r' + r + (tr ? '' : ' is-norun') + (tRows ? ' has-tbl' : '')}>
          <div className="kz-col">
            <span className="j1-dots">{[0, 1].map((i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            <div className="j5-rule">{pick(TR.goal)}</div>
            <HtmlSide P={P} A={tr ? A : null} />
            <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            {tRows ? <PageTable head="coins" rows={tRows} /> : null}
            {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
          </div>
          <div className="kz-col"><DomSide P={P} A={tr ? A : null} st={{ target: tr ? null : ixOf(P, r === 0 ? 'sh' : 'coins') }} /></div>
        </div>
        {!okR ? <KeyRow keys={r === 0 ? [] : ['"', '+']} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 2} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S6 · LEVEL-2 «Табло рекордов»: три места × кусочек → ключ; второй промах на месте — hints[1], третий — образец,
// четвёртый — подсветка; после сборки — запуск, скрытый прогон [7, 300, 45] и таблица ──────────────────────────────────
const S6_TOK = [
  { id: 'tc', t: 'rows[i].textContent' }, { id: 'eq', t: '=' }, { id: 'sc', t: 'scores[i]' },
  { id: 'lw', t: 'rows.textContent' }, { id: 'cell', t: 'rows[i]' }, { id: 'case', t: 'rows[i].textcontent' }, { id: 'cmp', t: '===' }, { id: 'app', t: '+=' },
  { id: 'arr', t: 'scores' }, { id: 'n120', t: '120' }, { id: 'i', t: 'i' }
];
const S6_EXP = ['tc', 'eq', 'sc'];
const S6_SETS = [[120, 95, 80], [7, 300, 45]];
function s6Miss(k0, id) {
  const M = C.s6.msgs;
  if (k0 === 0) return id === 'lw' ? M.listWhole : id === 'cell' ? M.cellWrite : id === 'case' ? M.caseProp : ['sc', 'arr', 'n120', 'i'].indexOf(id) >= 0 ? M.swap : M.p1;
  if (k0 === 1) return id === 'cmp' ? M.cmp : id === 'app' ? M.append : M.p2;
  return id === 'arr' ? M.wholeArr : id === 'n120' ? M.handNum : id === 'i' ? M.idx : M.p3;
}
const s6Code = (l, set) => ['let scores = [' + set.join(', ') + '];', 'let rows = document.querySelectorAll(".score");', 'for (let i = 0; i < rows.length; i++) {',
  '  rows[i].textContent = scores[i] + ' + strL('points', l) + ';', '}'];
function S6({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s6;
  const log = useLog();
  const P = useLessonPage(BOARD);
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
  const [phase, setPhase] = useState(solved ? 2 : 0);   // 0 — сборка, 1 — видимый прогон, 2 — скрытый прогон и таблица
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const tokText = (id) => S6_TOK.find((x) => x.id === id).t;
  const codeV = s6Code(lang, S6_SETS[0]);
  const codeH = s6Code(lang, S6_SETS[1]);
  const trV = useMemo(() => run3(codeV, P), [P]); // eslint-disable-line react-hooks/exhaustive-deps
  const trH = useMemo(() => run3(codeH, P), [P]); // eslint-disable-line react-hooks/exhaustive-deps
  const trA = phase === 2 ? trH : phase === 1 ? trV : null;
  const code = phase === 2 ? codeH : codeV;
  const A = useDomAnim3(trA, phase, phase === 2 ? 260 : 380, phase === 2 ? 90 : 140, code);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const tap = (id) => {
    if (!canTap || k >= 3) return;
    if (S6_EXP[k] !== id) {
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
    if (np.length === 3) setPhase(1);
  };
  // Видимый прогон, потом скрытый: следующий шаг — когда анимация прогона дошла до конца (а не по оценке времени).
  const seen = useRef({});
  if (trA && A.fresh) seen.current[phase] = true;
  const runEnd = !!trA && !A.fresh && (seen.current[phase] || reduceMotion());
  useEffect(() => {
    if (!runEnd || solved) return;
    if (phase === 1) { later(() => setPhase(2), 600); return; }
    if (phase !== 2) return;
    put({ done: true });
    const misses = posMiss.current.reduce((a, x) => a + x, 0);
    const h = helpOf(hm, third.current || litUsed.current, misses);
    log(T.logRec('s6', 'build-text', Object.assign({ correct: !litUsed.current && !third.current, depth: hm.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current, solved: solvedOf(h) }, h)));
    sfx('win', true); sayNow(c.ok, 'cheer');
  }, [runEnd, phase]); // eslint-disable-line react-hooks/exhaustive-deps
  const canGo = useAdvanceGate(solved || (phase === 2 && runEnd), spoken);
  const done = k >= 3;
  let lines;
  if (done) lines = codeLines(code, trA ? A : null, (i) => ({ cls: phase === 2 && i === 0 ? ' is-new j7-newl' : '' }));
  else {
    const slot = (key, on) => <span key={key} className={'j7-slot j9-tokslot' + (on ? ' is-now' : '')} aria-hidden="true" />;
    const tokEl = (j) => (j < k ? <span key={'p' + j} className="j13b-tok">{kp(jsParts(tokText(placed[j])), 'p' + j)}</span> : slot('s' + j, j === k));
    lines = codeLines(codeV, null, () => ({ cls: ' j2-dim' }));
    lines[3] = codeLine('l3', [tokEl(0), ' ', tokEl(1), ' ', tokEl(2), ' '].concat(kp(jsParts('+ ' + strL('points', lang) + ';'), 'z')), { d: 1, cls: 'j1-line is-hl' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  const rowOf = (set, tr) => {
    const want = set.map((n) => n + O('points', lang));
    const got = ['r1', 'r2', 'r3'].map((x) => textAt(tr, P, x));
    return { v: '[' + set.join(', ') + ']', want: want.join(' · '), got: errOf(tr) ? pick(UI.err) : got.join(' · '), ok: !errOf(tr) && got.every((x, i) => x === want[i]) };
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={phase === 2 && runEnd ? c.ok : done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-build j9 j9m j13 j13b j13-s6 j14-s6' + (done ? '' : ' is-part') + (phase === 2 ? ' has-tbl' : '')}>
          <div className="kz-col">
            {!done ? <div className="j5-rule">{pick(c.goal)}</div> : null}
            <HtmlSide P={P} A={trA ? A : null} />
            <LoopCode key={done ? 'full' + phase : 'part'} A={trA ? A : null} code={code} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {done && trA ? <Hisob code={code} tr={trA} A={A} /> : null}
            {phase === 2 ? <PageTable head="scores" rows={[rowOf(S6_SETS[0], trV), rowOf(S6_SETS[1], trH)]} /> : null}
            {showEx ? <HelpCode code={pick(c.example)} /> : null}
            {!done ? (
              <div className="j7-cards" translate="no">
                {order.map((ix) => {
                  const tk = S6_TOK[ix];
                  const used = placed.indexOf(tk.id) >= 0;
                  const ledB = ledK === k && S6_EXP[k] === tk.id;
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
          <div className="kz-col"><DomSide P={P} A={trA ? A : null} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S7 · CHECK «Почини страницу»: строка → три исправления → запуск; why после верного; каждый раунд — исходная лавка ────
const S7_RD = [
  { bugAt: 1, code: (l) => [Q_TITLE, 'title.textcontent = ' + strL('bazaar', l) + ';'],
    fixes: (l) => [['ok', 'title.textContent = ' + strL('bazaar', l) + ';'], ['case', 'title.TextContent = ' + strL('bazaar', l) + ';'], ['cmp', 'title.textContent == ' + strL('bazaar', l) + ';']],
    notes: { 0: 'selOk' } },
  { bugAt: 0, sayKey: 'r2say', code: (l) => [qsLet('coinsEl', '#coin'), 'coinsEl.textContent = ' + strL('coinsLabel', l, '60') + ';'],
    fixes: () => [['ok', Q_COINS], ['dot', qsLet('coinsEl', '.coins')], ['tag', qsLet('coinsEl', 'coins')]],
    notes: { 1: 'msgOk2' } },
  { bugAt: 2, sayKey: 'r3say', code: (l) => [Q_ITEMS, 'for (let i = 0; i < items.length; i++) {', '  items.textContent = ' + strL('sold', l) + ';', '}'],
    fixes: (l) => [['ok', '  items[i].textContent = ' + strL('sold', l) + ';'], ['one', '  items[0].textContent = ' + strL('sold', l) + ';'], ['cell', '  items[i] = ' + strL('sold', l) + ';']],
    notes: { 0: 'selOk3', 1: 'loopOk', 3: 'endOk' } }
];
function S7({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s7;
  const log = useLog();
  const P = useLessonPage(SHOP);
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
  const fixes = R.fixes(lang);
  const code = base.map((x, i) => (i === R.bugAt && fix != null ? fixes[fix][1] : x));
  const tr = useMemo(() => run3(code, P), [code.join('|'), P]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim3(tr, r + ':' + runN, 420, 180, code);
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
    log({ screenId: 's7', type: 'fix-text', correct: !litUsed.current && hm.current < 3, firstTry: misses === 0, attempts: S7_RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: S7_RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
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
    say(key ? TR[key] : null, 'think');
    if (pr().lineMisses >= 2) lad.bump();
  };
  const pickFix = (j) => {
    if (!canTap || solved || okR || !found) return;
    const f = fixes[j];
    setFix(j); setRunN((x) => x + 1);
    const ms = domMs2(run3(base.map((x, i) => (i === R.bugAt ? f[1] : x)), P), 420, 180);
    if (f[0] === 'ok') {
      if (lad.lv >= 3 || pr().fixMisses >= 2) litUsed.current = true;
      sfx('ok', true); setOkR(true); setMsg(null); pr();
      if (r === last) { tm.current = setTimeout(finish, ms); return; }
      tm.current = setTimeout(() => { sayNow(joinL(praiseAt(c.right, r), TR.why), 'smile'); setWaitNext(true); }, ms);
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
        <div className={'kz-scene j1-scene j1-pair j7-fix j9 j9m j13 j13b j13-fix j14-s7 j13b-r' + r}>
          <div className="kz-col">
            <span className="j1-dots">{S7_RD.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            <div className="j5-rule">{pick(TR.goal)}</div>
            <HtmlSide P={P} A={A} />
            <LoopCode key={r} A={A} code={code} lines={lines} cls="kz-code-sm j1-js j1-num" />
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
          </div>
          <div className="kz-col"><DomSide P={P} A={A} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S8 · TRANSFER «Своя карточка»: let infoEl = ¤1; ¤2; ¤3; карточки меняют объект; чек-лист; скрытый объект; причины 03 п. 3 ─
const S8_CARDS = [
  { v: 'pet', K: 'age', nm: 'petName', n: 3, lab: 'ageLabel' },
  { v: 'car', K: 'speed', nm: 'carName', n: 60, lab: 'speedLabel' },
  { v: 'hero', K: 'coins', nm: 'heroName', n: 50, lab: 'coinsLabel' }
];
const s8Obj = (cd, l, hid) => 'let ' + cd.v + ' = { name: "' + (hid ? 'P' : O(cd.nm, l)) + '", ' + cd.K + ': ' + (hid ? 9 : cd.n) + ' };';
const s8Code = (cd, l, v1, v2, v3, hid) => [s8Obj(cd, l, hid), Q_TITLE.replace('title', 'titleEl'), 'let infoEl = ' + v1 + ';', v2 + ';', v3 + ';'];
const TXT_PROPS = ['textContent', 'innerText', 'innerHTML'];
function s8Run(code, P, want) {
  const tr = run3(code, P);
  const e = errOf(tr);
  const h = e ? null : textAt(tr, P, 'ch');
  const inf = e ? null : textAt(tr, P, 'info');
  return { tr, e, h, inf, hOk: !e && h === want[0], iOk: !e && inf === want[1] };
}
function s8Check(card, a1, a2, a3, l) {
  const M = C.s8.msgs;
  const v1 = stripSemi(a1 || ''), v2 = stripSemi(a2 || ''), v3 = stripSemi(a3 || '');
  if (!v1) return { m: M.empty1, empty: 1 };
  if (!v2) return { m: M.empty2, empty: 1 };
  if (!v3) return { m: M.empty3, empty: 1 };
  const cd = S8_CARDS[card];
  const P = mkPage(CARD, l);
  const lab = O(cd.lab, l);
  const wantV = [O(cd.nm, l), lab + cd.n], wantH = ['P', lab + 9];
  const code = s8Code(cd, l, v1, v2, v3);
  const runs = () => [s8Run(code, P, wantV), s8Run(s8Code(cd, l, v1, v2, v3, true), P, wantH)];
  const flagsOf = (V, H) => ({ a: !!(V && V.hOk), b: !!(V && V.iOk), c: !!(V && !V.e), d: !!(V && H && V.hOk && V.iOk && H.hOk && H.iOk) });
  const res = (m, V, H, ex) => Object.assign({ m, code: V ? code : null, tr: V ? V.tr : null, V, H, flags: V ? flagsOf(V, H) : null }, ex || {});
  // успех — до причин
  {
    const [V, H] = runs();
    if (V.hOk && V.iOk && H.hOk && H.iOk) return res(null, V, H, { flags: { all: true } });
  }
  // до запуска
  if (cyrOut(v1) || cyrOut(v2) || cyrOut(v3)) return res(M.cyr);
  if (CYR.test(v1)) return res(M.cyrSel);
  if (/^(let|const)\b/.test(v1) || /infoEl\s*=(?!=)/.test(unQ(v1))) return res(M.whole8);
  if (/querySelectorAll/.test(v1)) return res(M.qsaOne);
  const two = [v2, v3];
  if (two.some((v) => /^(let|const)\b/.test(v))) return res(M.newBox);
  if (two.some((v) => /\.\s*outer(HTML|Text)\b/.test(unQ(v)))) return res(M.outer8);
  if (two.some((v) => { const m = /^(titleEl|infoEl)\s*=(?![=>])\s*(.*)$/.exec(v); return !!m && !/^document\s*\./.test(m[2]); })) return res(M.boxAssign);
  if (two.some((v) => /^[A-Za-z_$][\w$]*\s*\.\s*[A-Za-z_$][\w$]*\s*===?/.test(v))) return res(M.cmp);
  // после запуска
  const [V, H] = runs();
  const e = V.e || H.e;
  const tr = V.e ? V.tr : H.tr;
  const v1n = noSp(v1);
  if (isSynE(tr, e)) return res(/\(\s*[#.]/.test(v1) ? M.noQuotesSel : e.line === 3 ? M.syntaxQ : M.syntax, V, H);
  if (isRef(e)) {
    if (/before initialization/.test(e.text)) return res(M.other, V, H);
    const n = refName(e);
    if (e.line === 3) {
      if (n === 'Document') return res(M.docCase, V, H);
      if (n && new RegExp('\\(([^)]*[^\\w$.])?' + reEsc(n) + '(?![\\w$])').test(unQ(v1))) return res(M.noQuotes2, V, H);
      return res(M.name, V, H);
    }
    const ln = e.line === 4 ? v2 : v3;
    if (n === 'name' || n === cd.K) return res(M.noObj, V, H);
    if (n && new RegExp('(^|[^\\w$.])' + reEsc(n) + '\\s*\\.').test(unQ(ln))) return res(M.boxName, V, H);
    return res(M.noQuote8, V, H);
  }
  if (isTyp(e)) {
    if (/Cannot (set|read) properties of null/.test(e.text) && /^document\s*\.\s*\w+\s*\(/.test(v1)) return res(M.nullEl, V, H);
    if (/ is not a function/.test(e.text)) {
      if (e.line === 3) {
        if (/^Document\s*\./.test(v1)) return res(M.docCase, V, H); // Document в Chrome есть (интерфейс): не ReferenceError, а «is not a function»
        if (/^document\s*\.\s*[A-Za-z_$][\w$]*\s*\(.*\)$/.test(v1)) return res(M.qsCase, V, H);
        if (v1n.indexOf('document.querySelector(') !== 0) return res(M.notDoc, V, H);
        return res(M.other, V, H);
      }
      const m = /TypeError: (.*) is not a function/.exec(e.text);
      const w = m ? m[1].split('.').pop().trim().toLowerCase() : '';
      return res(['textcontent', 'innertext', 'innerhtml'].indexOf(w) >= 0 ? M.callProp : M.noCmd, V, H);
    }
    return res(M.other, V, H);
  }
  if (isBadSel(e)) return res(M.badSel, V, H);
  if (e) return res(M.other, V, H);
  // по видимому прогону, ошибки нет
  for (const v of two) {
    const m = /\.\s*([A-Za-z_$][\w$]*)\s*=(?!=)/.exec(unQ(v));
    if (!m) continue;
    const w = m[1];
    if (w.toLowerCase() === 'textcontent' && w !== 'textContent') return res(M.caseProp, V, H);
    if (TXT_PROPS.map((x) => x.toLowerCase()).indexOf(w.toLowerCase()) < 0) return res(M.wrongProp, V, H);
  }
  if (V.h === '?') return res(M.noTitle, V, H);
  if (V.inf === '?') return res(M.noInfo, V, H);
  if (V.h === wantV[1] && V.inf === wantV[0]) return res(M.swap, V, H);
  if (V.h.indexOf('[object Object]') >= 0 || V.inf.indexOf('[object Object]') >= 0) return res(M.wholeObj, V, H);
  if (V.inf !== wantV[1] && noSp(V.inf) === noSp(wantV[1])) return res(M.format, V, H);
  if (V.inf === String(cd.n)) return res(M.noLabel2, V, H);
  if (V.h !== wantV[0]) return res(M.valTitle, V, H);
  if (V.inf !== wantV[1]) return res(M.valInfo, V, H);
  // по скрытому прогону
  if (!(H.hOk && H.iOk)) {
    const hand = two.some((v) => v.indexOf('"' + wantV[0] + '"') >= 0 || v.indexOf("'" + wantV[0] + "'") >= 0 || v.indexOf('`' + wantV[0] + '`') >= 0 || nameIn(v, String(cd.n)));
    return res(hand ? M.handText : M.hidden, V, H, { table: true, hiddenFail: true });
  }
  return res(M.other, V, H);
}
function S8({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s8;
  const log = useLog();
  const store = useStore();
  const P = useLessonPage(CARD);
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j14Prog') : null;
  const ty1 = useTagTyping({ max: 60 });
  const ty2 = useTagTyping({ max: 60 });
  const ty3 = useTagTyping({ max: 60 });
  const tys = [null, ty1, ty2, ty3];
  const [act, setAct] = useState(1);
  const [card, setCard] = useState(pr0 ? pr0.card : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const [shown, setShown] = useState(pr0 ? pr0.code : null);
  const [tr, setTr] = useState(pr0 ? run3(pr0.code, P) : null);
  const [tbl, setTbl] = useState(null);
  const [runN, setRunN] = useState(0);
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const third = useRef(false), hiddenFail = useRef(false), emp = useRef(0);
  const A = useDomAnim3(tr, runN, 420, 180, shown);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const led3 = useIdleLed(canTap && !ok && !!ty1.val && !!ty2.val && !ty3.val, 0);
  const leds = [null, led1, led2, led3];
  const cd = S8_CARDS[card];
  const pickCard = (i) => {
    if (ok || !canTap || i === card) return;
    sfx('tap', true);
    setCard(i); setShown(null); setTr(null); setTbl(null); T.setMsg(null); setFlags(null);
  };
  const run = () => {
    if (!canTap || ok) return;
    const res = s8Check(card, ty1.val, ty2.val, ty3.val, lang);
    setFlags(res.flags || null);
    if (res.hiddenFail) hiddenFail.current = true;
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    setTbl(res.table && res.V && res.H ? [res.V, res.H] : null);
    if (res.empty) { emp.current += 1; T.setMsg(zwN(res.m, emp.current)); sayNow(res.m, 'think'); return; }
    if (res.m) { missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true);
    store.set('j14Prog', { card, code: res.code });
    put({ done: true });
    const h = helpOf(hm, third.current, misses);
    const own = { card: ['pet', 'car', 'hero'][card], code: res.code.join('\n') };
    log(T.logRec('s8', 'own-text', Object.assign({ correct: !third.current, card: own.card, code: own.code, ownCard: own, hiddenFail: hiddenFail.current, solved: solvedOf(h) }, h)));
    tmOk.current = setTimeout(() => sayNow(c.ok, 'cheer'), domMs2(res.tr, 420, 180));
  };
  const tmOk = useRef(null);
  useEffect(() => () => clearTimeout(tmOk.current), []);
  // Enter — в первое пустое поле (следующее раньше), иначе проверка
  const enter = (j) => {
    const k = [j + 1, j + 2, j + 3, j + 4].map((x) => ((x - 1) % 3) + 1).find((x) => x !== j && !tys[x].val.trim());
    if (!k) { run(); return; }
    setAct(k); const el = tys[k].inputRef.current; if (el) el.focus();
  };
  const code = shown || s8Code(cd, lang, '¤1', '¤2', '¤3');
  const ph = [null, c.ph1, c.ph2, c.ph3];
  const gapF = (j) => (
    <span key={'g' + j} className={'kz-gap c1-slot j1-wide' + (leds[j] ? ' kz-gap-led' : '')}>
      <InlineInput value={tys[j].val} onChange={(x) => { tys[j].setVal(x); T.setMsg(null); }} inputRef={tys[j].inputRef} onEnter={() => enter(j)}
        placeholder={ph[j]} label={ph[j]} max={60} onFocus={() => setAct(j)} />
    </span>
  );
  const AA = tr ? A : null;
  const all = ok ? codeLines(code, AA) : codeLines(code.slice(0, 2), AA).concat([
    codeLine('l2', kp(jsParts('let infoEl ='), 'a').concat([' ', <span key="gw" className="j10-gw">{gapF(1)}<span className="j1-punc">;</span></span>]), { d: 0, cls: 'is-hl j1-line' + execCls(AA, 3) }),
    codeLine('l3', [<span key="gw" className="j10-gw">{gapF(2)}<span className="j1-punc">;</span></span>], { d: 0, cls: 'is-hl j1-line' + execCls(AA, 4) }),
    codeLine('l4', [<span key="gw" className="j10-gw">{gapF(3)}<span className="j1-punc">;</span></span>], { d: 0, cls: 'is-hl j1-line' + execCls(AA, 5) })
  ]);
  const tRows = tbl ? tbl.map((x, j) => {
    const want = j === 0 ? [O(cd.nm, lang), O(cd.lab, lang) + cd.n] : ['P', O(cd.lab, lang) + 9];
    return { v: j === 0 ? O(cd.nm, lang) + ' · ' + cd.n : 'P · 9', want: want.join(' · '), got: x.e ? pick(UI.err) : x.h + ' · ' + x.inf, ok: x.hOk && x.iOk };
  }) : null;
  const keys = act === 1 ? ['.', '(', ')', '"', '#'] : ['.', '=', '+', '"'];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-own j9 j9m j13 j13b j13-own j13b-s7 j14-s8' + (tr ? '' : ' is-norun') + (tRows ? ' has-tbl' : '')}>
          <div className="kz-col">
            <div className="j7-evs" translate="no">
              {S8_CARDS.map((x, i) => (
                <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickCard(i)} className={'j7-ev' + (card === i ? ' is-on' : '')}>{pick(c.cards[i])}</button>
              ))}
            </div>
            <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
            <HtmlSide P={P} A={AA} />
            <KzCode key={'k' + card} lines={all} cls="kz-code-sm j1-js j1-num" />
            {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            {tRows ? <PageTable head={cd.v} rows={tRows} /> : null}
            {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example)} /> : null}
          </div>
          <div className="kz-col"><DomSide P={P} A={AA} /></div>
        </div>
        {!ok ? <KeyRow keys={keys} ty={tys[act]} canTap={canTap} onCheck={run} ready={ty1.val.trim().length >= 10 && !!ty2.val.trim() && !!ty3.val.trim()} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E1 · ACHIEVEMENT: карточка и программа ученика по шагам (поиск с рамкой, вспышки «было → стало»); плашки; мостик ────────
const E1_ROLES = { read: '#7C3AED', write: '#FA4F28', box: '#0FA38E', loop: '#B45309' };
const e1Fallback = (l) => s8Code(S8_CARDS[0], l, 'document.querySelector("#info")', 'titleEl.textContent = pet.name', 'infoEl.textContent = "' + O('ageLabel', l) + '" + pet.age');
function j14Prog(store, l) {
  const pr = store.get('j14Prog');
  return pr && pr.code ? { prog: pr.code, mine: true } : { prog: e1Fallback(l), mine: false };
}
function E1({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.e1;
  const store = useStore();
  const P = useLessonPage(CARD);
  const base = j14Prog(store, lang);
  // ownKodi — вариант строки own для запасной программы: в озвучку идёт либо одна, либо другая
  const kodiText = (c.say.find((x) => x.k === 'ownKodi') || {}).text;
  const say0 = c.say.filter((x) => x.k !== 'ownKodi').map((x) => (x.k === 'own' && !base.mine ? { k: x.k, text: kodiText } : x));
  const [speaker, , spoken] = useVoice(say0.map((x, i) => ({ text: x.text, pose: i === say0.length - 1 ? 'celebrate' : i === 0 ? 'shy' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (say0.find((x) => x.text === speaker.text) || {}).k || null;
  const prog = base.prog;
  const tr = useMemo(() => run3(prog, P), [prog.join('|'), P]); // eslint-disable-line react-hooks/exhaustive-deps
  const [again, setAgain] = useState(0);
  useEffect(() => { if (curK === 'own') setAgain((x) => x + 1); }, [curK]);
  const A = useDomAnim3(tr, again, 520, 200, prog);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className={'kz-scene j1-scene j1-end j7-end j9 j9m j13 j13b j13-end j13b-end j14-end' + (curK === 'write' ? ' is-html' : '')}>
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' ? ' is-on' : '')}>
              <HtmlSide P={P} A={A} />
              <KzCode lines={codeLines(prog, A)} cls="kz-code-sm j1-js j1-num" />
            </div>
            <DomSide P={P} A={A} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E1_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'box') ? ' is-on' : '')} style={{ '--jc': E1_ROLES[k] }}>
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
  { id: 's2', code: 'SHOW', Comp: ({ p }) => <DomShow p={p} id="s2" d={S2_D} /> },
  { id: 's3', code: 'PREDICT', Comp: S3 },
  { id: 's4', code: 'LEVEL-1', Comp: S4 },
  { id: 's5', code: 'SHOW', Comp: ({ p }) => <DomShow p={p} id="s5" d={S5_D} /> },
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'CHECK', Comp: S7 },
  { id: 's8', code: 'TRANSFER', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
const lessonArtifact = (store) => { const pr = store.get('j14Prog'); return pr && pr.code ? { type: 'js-dom-text', code: pr.code.join('\n'), card: ['pet', 'car', 'hero'][pr.card] } : null; };
