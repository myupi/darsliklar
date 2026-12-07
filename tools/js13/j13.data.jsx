// =============================================================================
// УРОК 23 «DOM: querySelector» — экраны (решение docs/resheniya-js/urok-23/01 → 02 → 03; 03 главнее).
// Слой страницы — ../jsengine/dom.part.jsx: domPage, domTrace (шаги со scan / found), HtmlPane, DomPage, DomWin, DomMem, useDomAnim.
// Раскладка: слева index.html (только чтение) и script.js, справа окно Chrome (страница и консоль) и «Память».
// =============================================================================
const cLog = (expr) => 'console.log(' + expr + ');';
const O = (k, l) => jssOutL(k, l);
const lit = (s) => L3(s, s, s);
const errOf = (tr) => tr.items.find((x) => x.type === 'err' && !x.inf) || null;
const isRef = (e) => !!e && /ReferenceError/.test(e.text);
const isTyp = (e) => !!e && /TypeError/.test(e.text);
const isBadSel = (e) => !!e && /is not a valid selector|The provided selector is empty/.test(e.text);
const refName = (e) => { const m = e && /ReferenceError: ([\w$]+) is not defined/.exec(e.text); return m ? m[1] : null; };
const reEsc = (x) => x.replace(/[$]/g, '\\$');
const stripSemi = (x) => JS_Q(x).trim().replace(/;\s*$/, '').trim();
const unQ = (v) => v.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, '""');
const frag = (k, x) => <React.Fragment key={k}>{x}</React.Fragment>;
const kp = (list, pre) => list.map((x, i) => (React.isValidElement(x) ? React.cloneElement(x, { key: pre + i }) : x));
const CYR = /[Ѐ-ӿ]/;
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
const MENU_SW = ['h1', 'hint', 'score', 'l1', 'l2', 'l3', 'start'];        // S3 R3: строки p#score и p.hint поменяны
const MENU_TW3 = ['h1', 'hint', 'score', 'start', 'l1', 'l2', 'l3'];       // близнец R3: button#start первой среди кнопок
// S5 (правка М1 оценки): свои цели — button#sound и p.best (их не было в S2 и S3); строки p.hint нет — страница 8 строк
const MENU5 = ['h1', 'score', 'best', 'l1', 'l2', 'l3', 'start', 'sound'];
// Профиль героя (правка М2): у каждой цели первый элемент её тега — не цель (img.bg, p#name, button.back)
const PROF = ['h1', 'bg', 'avatar', 'name', 'lives', 'coins', 'back', 'buy'];
const LINE_OF = {
  best: (l) => '<p class="best">' + O('best', l) + '</p>',
  sound: (l) => '<button id="sound">' + O('sound', l) + '</button>',
  bg: () => '<img class="bg" src="fon.png" alt="">',
  name: () => '<p id="name">Kodi</p>',
  back: (l) => '<button class="back">' + O('back', l) + '</button>',
  h1: (l) => '<h1>' + O('title', l) + '</h1>',
  score: (l) => '<p id="score">' + O('score', l) + '</p>',
  hint: (l) => '<p class="hint">' + O('hint', l) + '</p>',
  l1: (l) => '<button class="level">' + O('level1', l) + '</button>',
  l2: (l) => '<button class="level">' + O('level2', l) + '</button>',
  l3: (l) => '<button class="level">' + O('level3', l) + '</button>',
  start: (l) => '<button id="start">' + O('start', l) + '</button>',
  ph1: (l) => '<h1>' + O('hero', l) + '</h1>',
  avatar: () => '<img id="avatar" src="kodi.png" alt="' + 'Kodi' + '">',
  lives: (l) => '<p class="stat">' + O('lives', l) + '</p>',
  coins: (l) => '<p class="stat">' + O('coins', l) + '</p>',
  buy: (l) => '<button id="buy">' + O('buy', l) + '</button>'
};
function mkPage(keys, l) {
  const prof = keys === PROF;
  const lines = keys.map((k) => (prof && k === 'h1' ? LINE_OF.ph1(l) : LINE_OF[k](l)));
  const pg = domPage(lines, { title: prof ? O('hero', l) : O('title', l) });
  return { pg, keys, title: prof ? O('hero', l) : O('title', l) };
}
const nodeOf = (P, k) => { const i = P.keys.indexOf(k); return P.pg.nodes.find((n) => n.ln === i && n.tag !== 'html') || null; };
const ixOf = (P, k) => { const n = nodeOf(P, k); return n ? n.ix : null; };
const keyOf = (P, ix) => { const n = P.pg.nodes[ix]; return n && n.ln != null ? P.keys[n.ln] : null; };
const useLessonPage = (keys) => { const lang = useLang(); return useMemo(() => mkPage(keys, lang), [keys, lang]); }; // eslint-disable-line react-hooks/exhaustive-deps
// Картинка профиля — Коди (рисунок, не эмодзи)
const KODI_PIC = (
  <svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" className="j13-kodi">
    <rect x="8" y="14" width="48" height="40" rx="12" fill="#FA4F28" />
    <rect x="15" y="22" width="34" height="22" rx="8" fill="#fff" />
    <circle cx="25" cy="33" r="4.5" fill="#1F2937" /><circle cx="39" cy="33" r="4.5" fill="#1F2937" />
    <path d="M27 40q5 4 10 0" stroke="#1F2937" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M32 14V7" stroke="#FA4F28" strokeWidth="3" strokeLinecap="round" /><circle cx="32" cy="6" r="3.5" fill="#FDBA74" />
  </svg>
);
// Фон профиля fon.png — рисунок (небо, солнце, холмы), без текста
const FON_PIC = (
  <svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" className="j13-fon">
    <rect x="2" y="6" width="60" height="52" rx="10" fill="#BAE6FD" />
    <circle cx="46" cy="20" r="7" fill="#FCD34D" />
    <path d="M2 46q14-16 28-4t32-6v12a10 10 0 0 1-10 10H12A10 10 0 0 1 2 48z" fill="#4ADE80" />
    <path d="M2 52q18-10 34-2t26-2v2a10 10 0 0 1-10 8H12A10 10 0 0 1 2 50z" fill="#16A34A" />
  </svg>
);
const imgOf = (n) => (n.attr('src') === 'kodi.png' ? KODI_PIC : n.attr('src') === 'fon.png' ? FON_PIC : null);

// ── Сцена: слева index.html и script.js, справа Chrome (страница и консоль) и «Память» ───────────────────────────────
function domLines(code, A, extra) {
  return code.map((t, i) => {
    const ex = extra ? extra(i) : {};
    const o = Object.assign({}, ex, { cls: (A ? execCls(A, i + 1) : '') + (ex.cls || '') });
    delete o.parts;
    return codeLine('l' + i, ex.parts || jsParts(String(t).trim()), Object.assign({ d: indOf(t), cls: 'j1-line' }, o));
  });
}
const Hisob = ({ code, tr, A }) => {
  const s = A && A.k && tr && !A.errLine && !A.scanning ? lastCalc(code, tr, A.k) : [];
  return s.length ? <JsCalc steps={s} cls="j9-calc" noTruthy /> : null;
};
function DomSide({ P, A, st, onPick, empty }) {
  const S = Object.assign({ scanAt: A ? A.scanAt : null, found: A ? A.found : null }, st || {});
  return (
    <div className="j13-side">
      <DomWin title={P.title} items={A ? A.shown : []} empty={empty || UI.conEmpty} found={S.found}>
        <DomPage page={P.pg} st={S} onPick={onPick} imgOf={imgOf} labels={{ target: UI.target }} cls={P.keys === PROF ? 'j13-prof' : ''} />
      </DomWin>
      <DomMem mem={A ? A.mem : []} />
    </div>
  );
}
const HtmlSide = ({ P, A, scanAt, newLn, lit: litIx }) => (
  <HtmlPane page={P.pg} scanAt={scanAt !== undefined ? scanAt : A ? A.scanAt : null} found={A ? A.found : null} newLn={newLn} lit={litIx} />
);
const EMPTY_T = { items: [], steps: [], n: 0 };
const domMs = (tr, ms, scanMs) => (reduceMotion() ? 150 : (tr && tr.steps ? tr.steps.reduce((a, s) => a + (ms || 560) + (s.scan && tr.page ? domScanVis(tr.page, s.scan).length * (scanMs || 230) : 0), 0) : 0) + 400);
// Полоса поиска без запуска: проходит по строкам до найденного (повтором — подсказка третьей ступени; один раз — загадка).
function useScanPass(page, scan, on, loop) {
  const vis = useMemo(() => (page && scan ? domScanVis(page, scan) : []), [page, scan]);
  const [at, setAt] = useState(null);
  useEffect(() => {
    if (!on || !vis.length) { setAt(null); return undefined; }
    let i = 0, alive = true;
    const tms = [];
    const tick = () => {
      if (!alive) return;
      if (i < vis.length) { setAt(vis[i]); i += 1; tms.push(setTimeout(tick, reduceMotion() ? 40 : 300)); return; }
      if (loop) { i = 0; tms.push(setTimeout(() => { setAt(null); tms.push(setTimeout(tick, 700)); }, 600)); } else tms.push(setTimeout(() => setAt(null), 500));
    };
    tick();
    return () => { alive = false; tms.forEach(clearTimeout); };
  }, [on, vis]); // eslint-disable-line react-hooks/exhaustive-deps
  return at;
}

// ── S1 · HOOK «Мёртвая кнопка»: страница меню, строка Коди в script.js не запускается; нажатие «Boshlash» — дрожь ─────────
const S1_CODE = ['let btn = document.querySelector("button");'];
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const P = useLessonPage(MENU);
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [tapped, setTapped] = useState(solved);
  const [shk, setShk] = useState(null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: c.say, pose: 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || (tapped && spoken), spoken);
  const startIx = ixOf(P, 'start');
  const led = useIdleLed(canTap && !tapped, 0);
  const onPick = (ix) => {
    if (!canTap || tapped || ix !== startIx) return;
    sfx('soft', true); shake(setShk, ix);
    setTapped(true); put({ done: true });
    log({ screenId: 's1', type: 'hook-dom', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0, selfSolved: true, helped: false });
    sayNow(c.dead, 'embarrassed');
  };
  const done = solved || tapped;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.askDone : c.ask} />
        <div className="kz-scene j1-scene j1-pair j9 j9m j13 j13-s1">
          <div className="kz-col">
            <HtmlSide P={P} />
            <KzCode lines={domLines(S1_CODE, null, () => ({ cls: ' j2-dim' }))} cls="kz-code-sm j1-js j1-num" />
          </div>
          <div className="kz-col">
            <DomSide P={P} A={null} st={{ bad: shk, led: led && !tapped ? startIx : null }} onPick={!done ? onPick : null} />
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S2, S4 · SHOW: запуски по фазам; у шага с поиском полоса идёт по строкам index.html и элементам страницы ─────────────
// phases[i]: { code(l), stops: [{ at: шаг, say: [номер steps], poses }], newAt }.
function DomShow({ p, id, d }) {
  const lang = useLang();
  const pick = usePick();
  const c = C[id];
  const P = useLessonPage(MENU);
  const phases = d.phases;
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const codes = useMemo(() => phases.map((ph) => ph.code(lang)), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const trs = useMemo(() => codes.map((cd) => domTrace(cd, P.pg)), [codes, P]);
  const last = phases.length - 1;
  const [ph, setPh] = useState(solved ? last : 0);
  const [k, setK] = useState(solved ? 99999 : 0);
  const [s, setS] = useState(-1);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say, pose: 'explain' }]);
  const ms = reduceMotion() ? 0.05 : 1;
  const steps = [];
  phases.forEach((pl, i) => {
    const T = trs[i];
    steps.push({ act: () => { setPh(i); setK(0); setS(-1); } });
    steps.push({ wait: 700 * ms });
    let from = 1;
    const stepTo = (to) => {
      for (let x = from; x <= to; x += 1) {
        const xx = x;
        const st = T.steps[xx - 1];
        const vis = st && st.scan ? domScanVis(T.page, st.scan) : [];
        steps.push({ act: () => { sfx('pop', true); setK(xx); setS(vis.length ? 0 : -1); } });
        for (let j = 1; j < vis.length; j += 1) { const jj = j; steps.push({ wait: 260 * ms }); steps.push({ act: () => setS(jj) }); }
        if (vis.length) { steps.push({ wait: 320 * ms }); steps.push({ act: () => setS(-1) }); }
        steps.push({ wait: 800 * ms });
      }
      from = Math.max(from, to + 1);
    };
    pl.stops.forEach((sp) => {
      stepTo(sp.at);
      sp.say.forEach((n, j) => steps.push({ say: [{ text: c.steps[n], pose: (sp.poses && sp.poses[j]) || 'point' }] }));
    });
    stepTo(T.n);
    steps.push({ act: () => setK(99999) });
    steps.push({ wait: 400 * ms });
  });
  steps.push({ act: () => put({ done: true }) });
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = codes[ph];
  const T = trs[ph];
  const A = k === 0 ? null : domView(T, k, s);
  const newAt = phases[ph].newAt || [];
  const lines = domLines(code, A, (i) => ({ cls: (k === 0 ? ' j2-dim' : '') + (newAt.indexOf(i) >= 0 ? ' is-new j7-newl' : '') }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene j1-scene j1-pair j9 j9m j13 j13-show">
          <div className="kz-col">
            {phases.length > 1 ? <span className="j5-runs">{phases.map((x, i) => <i key={i} className={i < ph ? 'is-done' : i === ph ? 'is-now' : ''}>{pick(UI.runN)} {i + 1}</i>)}</span> : null}
            <HtmlSide P={P} A={A} />
            <KzCode key={ph} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {A ? <Hisob code={code} tr={T} A={A} /> : null}
          </div>
          <div className="kz-col"><DomSide P={P} A={A} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}
const qsLet = (v, sel) => 'let ' + v + ' = document.querySelector("' + sel + '");';
const S2_D = { phases: [
  { code: () => [qsLet('title', 'h1'), cLog('title')], stops: [{ at: 1, say: [0], poses: ['explain'] }, { at: 2, say: [1], poses: ['point'] }] },
  { code: () => [qsLet('score', '#score'), cLog('score')], stops: [{ at: 2, say: [2], poses: ['point'] }], newAt: [0, 1] },
  { code: () => [qsLet('hint', '.hint'), cLog('hint')], stops: [{ at: 2, say: [3], poses: ['smile'] }], newAt: [0, 1] }
] };
const S4_D = { phases: [
  { code: () => [qsLet('coin', '#coin'), cLog('coin')], stops: [{ at: 2, say: [0], poses: ['explain'] }] },
  { code: () => [qsLet('score', 'score'), cLog('score')], stops: [{ at: 2, say: [1], poses: ['point'] }], newAt: [0, 1] },
  { code: () => [qsLet('score', '#Score'), cLog('score')], stops: [{ at: 2, say: [2], poses: ['wonder'] }], newAt: [0] }
] };

// ── S3 · PREDICT «Что найдёт?»: нажатие на странице; запуск после ответа, реакция после запуска; R1 — разгадка; близнецы ──
const S3_ROUNDS = [
  { keys: MENU, v: 'btn', sel: 'button', a: 'l1', noKey: (k) => (k === 'start' ? 'kodi' : k === 'l2' || k === 'l3' ? 'notFirst' : 'notBtn'),
    twin: { keys: MENU, v: 'btn', sel: '.level', a: 'l1' } },
  { keys: MENU, v: 'btn', sel: '#start', a: 'start', noKey: () => 'idOnly', twin: { keys: MENU, v: 'score', sel: '#score', a: 'score' } },
  { keys: MENU_SW, newLn: [1, 2], v: 'msg', sel: 'p', a: 'hint', noKey: (k) => (k === 'score' ? 'order' : 'notP'),
    twin: { keys: MENU_TW3, newLn: [3], v: 'btn', sel: 'button', a: 'start' } }
];
const S3_MS = 480, S3_SCAN = 240;
function S3({ p }) {
  const lang = useLang();
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => S3_ROUNDS.map((R, i) => Object.assign({}, R, { why: c.rounds[i].why, no: c.rounds[i].no, ri: i, twin: Object.assign({}, R.twin, { why: c.rounds[i].twin.why, ri: i }) })), []); // eslint-disable-line react-hooks/exhaustive-deps
  const tw = useTwinQueue(base);
  const RS = tw.q;
  const [r, setR] = useState(solved ? base.length - 1 : 0);
  const R = RS[r];
  const P = useMemo(() => mkPage(R.keys, lang), [R, lang]);
  const [ans, setAns] = useState(solved ? ixOf(P, R.a) : null);
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const misses = useRef(0), taps = useRef(0), twins = useRef(0), twinMiss = useRef(0), missR = useRef({}), riddleAns = useRef(null);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const code = [qsLet(R.v, R.sel)];
  const tr = useMemo(() => domTrace(code, P.pg), [P, code[0]]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim(ans != null ? tr : null, r, S3_MS, S3_SCAN);
  const [waitNext, setWaitNext] = useState(false);
  const tm = useRef(null), tmSay = useRef(null);
  useEffect(() => () => { clearTimeout(tm.current); clearTimeout(tmSay.current); }, []);
  useEffect(() => {
    if (!waitNext || !spoken || (ans != null && A.fresh)) return;
    setWaitNext(false);
    tm.current = setTimeout(() => { setR((x) => x + 1); setAns(null); }, reduceMotion() ? 200 : 900);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  // Разгадка R1: пока звучит riddle, полоса снова проходит по index.html и останавливается на первой кнопке.
  const riddleOn = speaker.text === c.riddle;
  const scan0 = tr.steps[0] ? tr.steps[0].scan : null;
  const riddleAt = useScanPass(P.pg, scan0, riddleOn, false);
  // Третья ступень: полоса поиска без синей рамки в конце, повтором.
  const loopAt = useScanPass(P.pg, scan0, ans == null && !solved && lad.lv >= 3, true);
  const hints = [c.hints[0], c.hints[1], c.hint3];
  const tap = (ix) => {
    const k = keyOf(P, ix);
    if (!canTap || solved || ans != null || waitNext || !k) return;
    const ok = k === R.a;
    taps.current += 1;
    setAns(ix);
    if (R.ri === 0 && !R.isTwin) riddleAns.current = k;
    let m;
    if (ok) { sfx('ok', true); setMsg(null); m = R.why; } else {
      misses.current += 1; sfx('soft', true); shake(setBad, ix);
      missR.current[r] = true; if (R.isTwin) twinMiss.current += 1;
      if (misses.current >= 2) lad.bump();
      // правка D: в близнеце — twinNo, затем twin.why; ключи основного раунда к близнецу не применяются
      m = R.isTwin ? joinL(c.twinNo, R.why) : (R.no[R.noKey(k)] || R.why);
      if (!R.isTwin && tw.add(r)) twins.current += 1;
      setMsg(zwN(m, misses.current));
    }
    const lastR = (ok || R.isTwin) && r === RS.length - 1;
    const riddle = R.ri === 0 && !R.isTwin;
    const speech = ok ? joinL(praiseAt(c.right, R.ri), m) : m;
    const twinAfter = !ok && !R.isTwin && !lastR;
    clearTimeout(tmSay.current);
    tmSay.current = setTimeout(() => {
      if (lastR) {
        put({ done: true });
        const soloN = RS.filter((x, kk) => !x.isTwin && !missR.current[kk]).length;
        log({ screenId: 's3', type: 'predict-dom', correct: twinMiss.current === 0, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3 && misses.current === 0 && soloN === base.length, helped: hm.current > 0 || misses.current > 0, rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: soloN, riddleAnswer: riddleAns.current });
        sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
        return;
      }
      sayNow(speech, ok ? 'smile' : 'think');
      if (riddle) say(c.riddle, 'wonder');
      if (twinAfter) say(jssUi('twinNext'), 'explain');
      setWaitNext(true);
    }, domMs(tr, S3_MS, S3_SCAN));
  };
  const okIx = ixOf(P, R.a);
  const done = ans != null && !A.fresh;
  const st = { chosen: ans != null && !done ? ans : null, ok: done && ans === okIx ? ans : null, bad: bad != null ? bad : done && ans !== okIx ? ans : null };
  if (loopAt != null) { st.scanAt = loopAt; st.found = null; }
  if (riddleAt != null) st.scanAt = riddleAt;
  const lines = domLines(code, ans != null ? A : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} hint={solved || riddleOn ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg && !riddleOn} />
        <div className="kz-scene j1-scene j1-pair j9 j9m j13 j13-pred">
          <div className="kz-col">
            <Dots RS={RS} r={r} done={ans != null} />
            <HtmlSide P={P} A={ans != null ? A : null} scanAt={loopAt != null ? loopAt : riddleAt != null ? riddleAt : undefined} newLn={R.newLn} />
            <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {ans != null ? <Hisob code={code} tr={tr} A={A} /> : null}
          </div>
          <div className="kz-col">
            <DomSide P={P} A={ans != null ? A : null} st={st} onPick={!solved && ans == null && canTap ? tap : null} />
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S5 · LEVEL-1 «Найди нужное»: поле внутри кавычек; цель — пунктир «Kerak»; причины строго по 03, п. 3 ─────────────────
// Страница — в исходном порядке (правка E); найдено — значение коробки после строки 1.
const S5_CFG = [
  { v: 'sound', target: 'sound', name: 'sound', tag: 'button', first: 'l1', firstKey: 'first', nullKey: 'nullOther', bare: 'noHash', wrongMark: '.sound', wrongMarkKey: 'dotId', okSel: ['#sound', 'button#sound'] },
  { v: 'best', target: 'best', name: 'best', tag: 'p', first: 'score', firstKey: 'firstP', nullKey: 'nullOther2', bare: 'noDot', wrongMark: '#best', wrongMarkKey: 'hashCls', okSel: ['.best', 'p.best'] }
];
const s5Code = (cf, sel) => [qsLet(cf.v, sel), cLog(cf.v)];
function s5Check(r, v, P) {
  const cf = S5_CFG[r];
  const M = Object.assign({}, C.s5.msgs, C.s5.rounds[r].msgs);
  if (!v) return { m: M.empty };
  const code = s5Code(cf, v);
  const tr = domTrace(code, P.pg);
  const e = errOf(tr);
  const box = e ? undefined : domBox(tr, cf.v);
  const res = (m, ex) => Object.assign({ m, code, tr }, ex || {});
  // успех — до причин
  if (!e && isDomEl(box) && box.n === nodeOf(P, cf.target)) return res(null);
  if (CYR.test(v)) return res(M.cyrSel);
  // скобки — признак «вписан весь код» только при ошибке селектора (p:nth-child(2), :not(.level) — своя причина по прогону)
  if (/["'`;]/.test(v) || /document|queryselector/i.test(v) || (/[()]/.test(v) && e)) return res(M.whole);
  if (isBadSel(e)) return res(M.badSel);
  if (!e && box === null) {
    const low = v.toLowerCase();
    if (v === cf.name) return res(M[cf.bare], { nullHit: true });
    if (v === cf.wrongMark) return res(M[cf.wrongMarkKey], { nullHit: true });
    if (low !== v && cf.okSel.indexOf(low) >= 0) return res(M.case, { nullHit: true });
    return res(M[cf.nullKey], { nullHit: true });
  }
  if (!e && isDomEl(box)) {
    if (box.n === nodeOf(P, cf.first) && v.indexOf('#') < 0) return res(M[cf.firstKey], { firstHit: true });
    return res(M.wrongEl);
  }
  return res(M.other);
}
function S5({ p }) {
  const pick = usePick();
  const lang = useLang();
  const c = C.s5;
  const log = useLog();
  const P = useLessonPage(MENU5);
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const last = S5_CFG.length - 1;
  const [r, setR] = useState(solved ? last : 0);
  const [okR, setOkR] = useState(solved);
  const ty = useTagTyping({ max: 40 });
  const TR = c.rounds[r];
  const cf = S5_CFG[r];
  const T = useRunTask(TR.hints);
  const hm = useHelpMax(T.lad);
  const done0 = solved ? s5Check(last, '.best', P) : null;
  const [shown, setShown] = useState(done0 ? done0.code : null);
  const [tr, setTr] = useState(done0 ? done0.tr : null);
  const [runN, setRunN] = useState(0);
  const A = useDomAnim(tr, r + ':' + runN, 460, 220);
  const stat = useRef([]);
  const rs = useRef({ tries: 0, misses: 0, nullHit: false, firstHit: false });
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
      rs.current = { tries: 0, misses: 0, nullHit: false, firstHit: false };
    }, reduceMotion() ? 100 : 700);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = () => {
    if (!canTap || okR || waitNext) return;
    const v = stripSemi(ty.val);
    rs.current.tries += 1;
    const res = s5Check(r, v, P);
    if (res.code) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    if (res.m) {
      rs.current.misses += 1;
      if (res.nullHit) rs.current.nullHit = true;
      if (res.firstHit) rs.current.firstHit = true;
      missN(T, res.m, sayNow); return;
    }
    if (T.lad.lv >= 3) third.current = true;
    const misses = rs.current.misses;
    T.hit(); setOkR(true);
    stat.current[r] = { firstTry: misses === 0, attempts: rs.current.tries, depth: T.lad.lv, selfSolved: T.lad.lv < 3 && misses === 0, helped: T.lad.lv > 0, nullHit: rs.current.nullHit, firstHit: rs.current.firstHit };
    if (r < last) { sfx('ok', true); sayNow(TR.right, 'smile'); setWaitNext(true); return; }
    sfx('win', true); put({ done: true });
    log(T.logRec('s5', 'fill-selector', Object.assign({ correct: !third.current, firstTry: stat.current.every((x) => x && x.firstTry), depth: hm.current, rounds: stat.current }, helpOf(hm, third.current, stat.current.reduce((a, x) => a + (x && x.firstTry ? 0 : 1), 0)))));
    sayNow(joinL(TR.right, c.ok), 'cheer');
  };
  const code = shown || s5Code(cf, '¤');
  const gap = gapOf('g', ty, T.setMsg, run, c.ph, TR.ask, 40, led, false);
  const lines = domLines(code, tr ? A : null).map((x, i) => (i === 0 && !okR ? codeLine('l0',
    kp(jsParts('let ' + cf.v + ' = document.querySelector('), 'a').concat([<span key="q1" className="j1-str">"</span>, <span key="gw" className="j10-gw">{gap}<span className="j1-str">"</span>{kp(jsParts(');'), 'b')}</span>]),
    { d: 0, cls: 'is-hl j1-line' + execCls(tr ? A : null, 1) }) : x));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={okR ? null : (T.next() || TR.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.ok : TR.ask} hint={okR ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j9 j9m j13 j13-gap j13-r' + r + (tr ? '' : ' is-norun')}>
          <div className="kz-col">
            <span className="j1-dots">{S5_CFG.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            <div className="j5-rule">{pick(TR.goal)}</div>
            <HtmlSide P={P} A={tr ? A : null} />
            <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            {!okR && T.lad.lv >= 3 ? <HelpCode code={pick(TR.example)} /> : null}
          </div>
          <div className="kz-col"><DomSide P={P} A={tr ? A : null} st={{ target: ixOf(P, cf.target) }} /></div>
        </div>
        {!okR ? <KeyRow keys={['#', '.']} ty={ty} canTap={canTap && !waitNext} onCheck={run} ready={ty.val.trim().length >= 2} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── S6 · LEVEL-2 «Собери поиск»: три места × кусочек → ключ; второй промах на месте — hints[1], третий — образец, четвёртый — подсветка ─
const S6_TOK = [
  { id: 'doc', t: 'document' }, { id: 'qs', t: '.querySelector' }, { id: 'sel', t: '(".level")' },
  { id: 'Doc', t: 'Document' }, { id: 'con', t: 'console' }, { id: 'qsl', t: '.queryselector' }, { id: 'log', t: '.log' },
  { id: 'nq', t: '(level)' }, { id: 'nd', t: '("level")' }, { id: 'hl', t: '("#level")' }
];
const S6_EXP = ['doc', 'qs', 'sel'];
const S6_N = 3;
function s6Miss(k0, id) {
  const M = C.s6.msgs;
  if (k0 === 0) return id === 'Doc' ? M.docCase : id === 'con' ? M.consoleObj : M.p1;
  if (k0 === 1) return id === 'qsl' ? M.qsCase : id === 'log' ? M.log : M.p2;
  return id === 'nq' ? M.noQuotes : id === 'nd' ? M.noDot : id === 'hl' ? M.hashCls : M.p3;
}
const s6Code = (expr) => ['let level = ' + expr + ';', cLog('level')];
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const P = useLessonPage(MENU);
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
  const exprOf = (ids) => ids.map(tokText).join('');
  const [tr, setTr] = useState(solved ? domTrace(s6Code(exprOf(S6_EXP)), P.pg) : null);
  const [runN, setRunN] = useState(0);
  const A = useDomAnim(tr, runN, 460, 220);
  const tms = useRef([]);
  useEffect(() => () => tms.current.forEach(clearTimeout), []);
  const later = (f, ms) => { tms.current.push(setTimeout(f, reduceMotion() ? 50 : ms)); };
  const tap = (id) => {
    if (!canTap || k >= S6_N) return;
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
    if (np.length === S6_N) {
      const t1 = domTrace(s6Code(exprOf(np)), P.pg);
      setTr(t1); setRunN((x) => x + 1);
      later(() => {
        put({ done: true });
        const misses = posMiss.current.reduce((a, x) => a + x, 0);
        log(T.logRec('s6', 'build-qs', Object.assign({ correct: !litUsed.current && !third.current, depth: hm.current, missesByPlace: posMiss.current.slice(), litUsed: litUsed.current }, helpOf(hm, third.current || litUsed.current, misses))));
        sfx('win', true); sayNow(c.ok, 'cheer'); setFin(true);
      }, domMs(t1, 460, 220));
    }
  };
  const done = k >= S6_N;
  let lines;
  if (done) lines = domLines(s6Code(exprOf(placed)), A);
  else {
    const parts = kp(jsParts('let level ='), 'a').concat([' '], placed.length ? kp(jsParts(exprOf(placed)), 'p') : [], [<span key="sl" className="j7-slot j9-tokslot is-now" aria-hidden="true" />, frag('sc', jsParts(';'))]);
    lines = domLines(s6Code(''), null, () => ({ cls: ' j2-dim' }));
    lines[0] = codeLine('l0', parts, { d: 0, cls: 'is-hl j1-line' });
  }
  const showEx = !done && (T.lad.lv >= 3 || exK === k);
  if (showEx) third.current = true;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={done ? c.goal : c.ask} hint={done ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-build j9 j9m j13 j13-s6' + (done ? '' : ' is-part')}>
          <div className="kz-col">
            {!done ? <div className="j5-rule">{pick(c.goal)}</div> : null}
            <HtmlSide P={P} A={tr ? A : null} />
            <KzCode key={done ? 'full' : 'part'} lines={lines} cls="kz-code-sm j1-js j1-num" />
            {done && tr ? <Hisob code={s6Code(exprOf(placed))} tr={tr} A={A} /> : null}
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
          <div className="kz-col"><DomSide P={P} A={tr ? A : null} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S7 · CHECK «Почини меню»: строка → три исправления → запуск; why после верного; страница в исходном порядке ───────────
const S7_RD = [
  { v: 'btn', target: 'start', bad: 'let btn = document.querySelector(#start);',
    fixes: [['ok', 'let btn = document.querySelector("#start");'], ['noHash', 'let btn = document.querySelector("start");'], ['oneQuote', "let btn = document.querySelector('#start);"]],
    notes: { 1: 'below' } },
  { v: 'hint', target: 'hint', bad: 'let hint = document.querySelector(".Hint");', sayKey: 'r2say',
    fixes: [['ok', 'let hint = document.querySelector(".hint");'], ['tag', 'let hint = document.querySelector("hint");'], ['hash', 'let hint = document.querySelector("#hint");']],
    notes: { 1: 'msgOk' } },
  { v: 'title', target: 'h1', bad: 'let title = document.queryselector("h1");', sayKey: 'r3say',
    fixes: [['ok', 'let title = document.querySelector("h1");'], ['doc', 'let title = Document.querySelector("h1");'], ['quotes', 'let title = document.querySelector(h1);']],
    notes: { 1: 'belowRt' } }
];
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const log = useLog();
  const P = useLessonPage(MENU);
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
  const code = [fix != null ? R.fixes[fix][1] : R.bad, cLog(R.v)];
  const tr = useMemo(() => domTrace(code, P.pg), [code.join('|'), P]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim(tr, r + ':' + runN, 460, 200);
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
    log({ screenId: 's7', type: 'fix-dom', correct: !litUsed.current && perR.current.every((x) => !x || x.fixMisses < 2), firstTry: misses === 0, attempts: S7_RD.length + misses, hints: lad.asked.current, depth: hm.current, selfSolved: hm.current < 3 && !litUsed.current && misses === 0, helped: hm.current > 0 || litUsed.current, litUsed: litUsed.current, lineMisses: sumOf('lineMisses'), fixMisses: sumOf('fixMisses'), rounds: S7_RD.map((x, i) => perR.current[i] || { lineMisses: 0, fixMisses: 0 }) });
    sayNow(joinL(joinL(praiseAt(c.right, r), TR.why), c.ok), 'cheer');
  };
  const tapLine = (i) => {
    if (!canTap || solved || okR || waitNext) return;
    if (i === 0) {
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
  const lines = domLines(code, A, (i) => ({
    cls: (i === 0 && found && !okR ? ' is-hl j6-picked' : '') + (okR && i === 0 ? ' is-found' : '') + (bad === i ? ' is-bad' : '') + (lad.lv >= 3 && !found && !okR && i === 0 ? ' is-hl' : ''),
    onTap: canTap && !solved && !okR ? () => tapLine(i) : null, disabled: !canTap
  }));
  const ask = found && !okR ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <div className="kz-scene j1-scene j1-pair j7-fix j9 j9m j13 j13-fix">
          <div className="kz-col">
            <span className="j1-dots">{S7_RD.map((x, i) => <i key={i} className={i < r || (i === r && okR) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
            {TR.goal ? <div className="j5-rule">{pick(TR.goal)}</div> : null}
            <HtmlSide P={P} A={A} />
            <KzCode key={r} lines={lines} cls="kz-code-sm j1-js j1-num" />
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
          <div className="kz-col"><DomSide P={P} A={A} st={{ target: ixOf(P, R.target) }} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ── S8 · TRANSFER «Страница героя»: let ¤1 = ¤2; console.log(<имя>); карточки переносят пунктир; чек-лист; причины по 03 ───
const S8_CARDS = ['avatar', 'lives', 'buy'];
const S8_BUSY = ['document', 'console', 'window', 'let', 'const', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'do', 'true', 'false', 'null',
  'undefined', 'new', 'class', 'this', 'typeof', 'switch', 'case', 'break', 'continue', 'default', 'in', 'of', 'delete', 'void', 'with', 'yield', 'await',
  'try', 'catch', 'finally', 'throw', 'import', 'export', 'super', 'extends', 'enum', 'static', 'location', 'top', 'NaN', 'Infinity'];
const OTHER_M = /getElementById|getElementsByClassName|getElementsByTagName|getElementsByName/;
const s8Code = (name, v2) => ['let ' + name + ' = ' + v2 + ';', cLog(name)];
const selArg = (v2) => { const m = /querySelector\s*\(\s*(["'`])([^"'`]*)\1\s*\)/.exec(v2); return m ? m[2] : null; };
function s8Check(card, v1, v2, P) {
  const M = C.s8.msgs;
  const name = String(v1 || '').trim();
  const q = stripSemi(v2 || '');
  if (!name) return { m: M.empty1 };
  if (!q) return { m: M.empty2 };
  const code = s8Code(name, q);
  const validName = /^[A-Za-z_$][\w$]*$/.test(name);
  const tr = validName ? domTrace(code, P.pg) : null;
  const e = tr ? errOf(tr) : null;
  const box = tr && !e ? domBox(tr, name) : undefined;
  const target = nodeOf(P, S8_CARDS[card]);
  const flags = {
    a: validName && S8_BUSY.indexOf(name) < 0,
    b: /document\s*\.\s*querySelector\s*\(/.test(q),
    c: /querySelector\s*\(\s*(["'`])[^"'`]*\1\s*\)/.test(q),
    d: isDomEl(box) && box.n === target
  };
  const res = (m, ex) => Object.assign({ m, code, tr, flags }, ex || {});
  // успех — до причин: ошибки нет, в ¤2 есть document.querySelector(, в коробке — элемент карточки
  if (tr && !e && flags.b && flags.d) return res(null, { flags: { all: true } });
  if (CYR.test(name) || hasCyr(q)) return res(M.cyr);
  if (CYR.test(q)) return res(M.cyrSel);
  if (S8_BUSY.indexOf(name) >= 0) return res(M.nameBusy);
  if (!validName) return res(M.nameBad);
  if (/^let\b/.test(q)) return res(M.whole2);
  if (OTHER_M.test(q)) return res(M.otherMethod);
  if (!/queryselector/i.test(q)) return res(M.noQs);
  if (e && tr.syn) return res(/\(\s*[#.]/.test(q) ? M.noQuotesSel : M.syntax);
  if (isRef(e)) {
    if (/before initialization/.test(e.text)) return res(M.other);
    const n = refName(e);
    if (n === 'Document') return res(M.docCase);
    if (n && new RegExp('\\(([^)]*[^\\w$.])?' + reEsc(n) + '(?![\\w$])').test(unQ(q))) return res(M.noQuotes2);
    return res(M.name);
  }
  if (isTyp(e) && / is not a function/.test(e.text)) {
    // В Chrome Document есть (конструктор): Document.querySelector — «is not a function», не «is not defined» — та же причина docCase
    if (/^Document\s*\./.test(q)) return res(M.docCase);
    if (/^document\s*\.\s*[A-Za-z_$][\w$]*\s*\(.*\)$/.test(q)) return res(M.qsName);
    return res(M.notDoc);
  }
  if (isBadSel(e)) return res(M.badSel);
  if (e) return res(M.other);
  if (box !== null && !isDomEl(box)) return res(M.notEl);
  if (box === null) {
    const sel = selArg(q);
    if (sel != null) {
      const s = sel.trim();
      const ids = P.pg.nodes.map((n) => n.id).filter(Boolean);
      const cls = [].concat(...P.pg.nodes.map((n) => n.cls));
      if (/^[A-Za-z]+$/.test(s) && (ids.indexOf(s) >= 0 || cls.indexOf(s) >= 0)) return res(M.noMark);
      if (/^\.[A-Za-z_-][\w-]*$/.test(s) && ids.indexOf(s.slice(1)) >= 0) return res(M.dotId2);
      if (/^#[A-Za-z_-][\w-]*$/.test(s) && cls.indexOf(s.slice(1)) >= 0) return res(M.hashCls2);
      if (domFindCi(P.pg, s)) return res(M.case);
    }
    return res(M.nullOther3);
  }
  if (isDomEl(box) && box.n !== target) return res(M.wrongEl);
  return res(M.other);
}
function S8({ p }) {
  const pick = usePick();
  const c = C.s8;
  const log = useLog();
  const store = useStore();
  const P = useLessonPage(PROF);
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const pr0 = solved ? store.get('j13Prog') : null;
  const ty1 = useTagTyping({ max: 24 });
  const ty2 = useTagTyping({ max: 60 });
  const tys = [null, ty1, ty2];
  const [act, setAct] = useState(1);
  const [card, setCard] = useState(pr0 ? pr0.card : 0);
  const T = useRunTask(c.hints);
  const hm = useHelpMax(T.lad);
  const [ok, setOk] = useState(solved);
  const [shown, setShown] = useState(pr0 ? pr0.code : null);
  const [tr, setTr] = useState(pr0 ? domTrace(pr0.code, P.pg) : null);
  const [runN, setRunN] = useState(0);
  const [flags, setFlags] = useState(solved ? { all: true } : null);
  const third = useRef(false);
  const A = useDomAnim(tr, runN, 460, 220);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || ok, spoken);
  const led1 = useIdleLed(canTap && !ok && !ty1.val, 0);
  const led2 = useIdleLed(canTap && !ok && !!ty1.val && !ty2.val, 0);
  const leds = [null, led1, led2];
  const pickCard = (i) => {
    if (ok || !canTap || i === card) return;
    sfx('tap', true);
    setCard(i); setShown(null); setTr(null); T.setMsg(null); setFlags(null);
  };
  const run = () => {
    if (!canTap || ok) return;
    const res = s8Check(card, ty1.val, ty2.val, P);
    setFlags(res.flags || null);
    if (res.code && res.tr) { setShown(res.code); setTr(res.tr); setRunN((x) => x + 1); }
    if (res.m) { missN(T, res.m, sayNow); return; }
    if (T.lad.lv >= 3) third.current = true;
    const misses = T.st.current.misses;
    T.hit(); sfx('win', true); setOk(true);
    store.set('j13Prog', { card, name: ty1.val.trim(), code: res.code });
    put({ done: true });
    log(T.logRec('s8', 'own-dom', Object.assign({ correct: !third.current, card: S8_CARDS[card], name: ty1.val.trim(), code: res.code.join('\n') }, helpOf(hm, third.current, misses))));
    sayNow(c.ok, 'cheer');
  };
  const nm = ty1.val.trim();
  const code = shown || s8Code('¤1', '¤2');
  const ph = [null, c.ph1, c.ph2];
  const gapF = (j) => (
    <span key={'g' + j} className={'kz-gap c1-slot' + (j === 2 ? ' j1-wide' : '') + (leds[j] ? ' kz-gap-led' : '')}>
      <InlineInput value={tys[j].val} onChange={(x) => { tys[j].setVal(x); T.setMsg(null); }} inputRef={tys[j].inputRef} onEnter={run}
        placeholder={ph[j]} label={ph[j]} max={j === 1 ? 24 : 60} onFocus={() => setAct(j)} />
    </span>
  );
  const all = ok ? domLines(code, tr ? A : null) : [
    codeLine('l0', kp(jsParts('let'), 'a').concat([' ', gapF(1), ' ', <span key="eq" className="j1-punc">=</span>, ' ', <span key="gw" className="j10-gw">{gapF(2)}<span className="j1-punc">;</span></span>]), { d: 0, cls: 'is-hl j1-line' + execCls(tr ? A : null, 1) }),
    codeLine('l1', jsParts(cLog(nm || '…')), { d: 0, cls: 'j1-line' + (nm ? '' : ' j2-dim') + execCls(tr ? A : null, 2) })
  ];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ok ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ok ? c.ok : c.ask} hint={ok ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene j1-scene j1-pair j7-own j9 j9m j13 j13-own' + (tr ? '' : ' is-norun')}>
          <div className="kz-col">
            <div className="j7-evs" translate="no">
              {S8_CARDS.map((x, i) => (
                <button key={i} type="button" data-v={'e' + i} disabled={!canTap || ok} onClick={() => pickCard(i)} className={'j7-ev' + (card === i ? ' is-on' : '')}>{pick(c.cards[i])}</button>
              ))}
            </div>
            <Checklist items={c.checklist} keys={['a', 'b', 'c', 'd']} flags={ok ? { all: true } : flags} />
            <HtmlSide P={P} A={tr ? A : null} />
            <KzCode key={'k' + card} lines={all} cls="kz-code-sm j1-js j1-num" />
            {tr ? <Hisob code={code} tr={tr} A={A} /> : null}
            {!ok && T.lad.lv >= 3 ? <HelpCode code={pick(c.example)} /> : null}
          </div>
          <div className="kz-col"><DomSide P={P} A={tr ? A : null} st={{ target: ixOf(P, S8_CARDS[card]) }} /></div>
        </div>
        {!ok ? <KeyRow keys={act === 1 ? ['_'] : ['.', '(', ')', '"', '#']} ty={tys[act]} canTap={canTap} onCheck={run} ready={!!ty1.val.trim() && ty2.val.trim().length >= 10} label={UI.run} /> : null}
      </Sheet>
    </StageB>
  );
}

// ── E1 · ACHIEVEMENT: страница героя и программа ученика по шагам (полоса, синяя рамка, коробка, консоль); плашки; мостик ──
const E1_ROLES = { find: '#7C3AED', sel: '#FA4F28', first: '#B45309', null: '#0FA38E' };
const E1_FALLBACK = ['let buy = document.querySelector("#buy");', cLog('buy')];
function j13Prog(store) {
  const pr = store.get('j13Prog');
  return pr && pr.code ? { prog: pr.code, mine: true } : { prog: E1_FALLBACK, mine: false };
}
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const P = useLessonPage(PROF);
  const base = j13Prog(store);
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
  const A = useDomAnim(tr, again, 480, 240);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={jssUi('finish')} /></>}>
      <Sheet cls="j1-sheet">
        <div className="kz-scene j1-scene j1-end j7-end j9 j9m j13 j13-end">
          <div className="j1-endpair">
            <div className={'j4-endcode' + (curK === 'own' ? ' is-on' : '')}>
              <KzCode lines={domLines(prog, A)} cls="kz-code-sm j1-js j1-num" />
            </div>
            <DomSide P={P} A={A} />
          </div>
          <div className="kz-roles j1-endroles">
            {Object.keys(E1_ROLES).map((k) => (
              <span key={k} className={'kz-role' + (curK === k || (curK === 'riddle' && k === 'first') ? ' is-on' : '')} style={{ '--jc': E1_ROLES[k] }}>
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
  { id: 's4', code: 'SHOW', Comp: ({ p }) => <DomShow p={p} id="s4" d={S4_D} /> },
  { id: 's5', code: 'LEVEL-1', Comp: S5 },
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'CHECK', Comp: S7 },
  { id: 's8', code: 'TRANSFER', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
]);
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
const lessonArtifact = (store) => { const pr = store.get('j13Prog'); return pr && pr.code ? { type: 'js-dom-select', code: pr.code.join('\n') } : null; };
