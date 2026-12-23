// =============================================================================
// ОБЩИЕ ЭКРАНЫ КУРСА «GIT И GITHUB» (12.12.2026). Урок описывает экран данными (cfg), экран-шаблон делает остальное:
//   GkShow    — показ: команды печатаются и выполняются сами под речь Коди (useKzDemo), помощь 1-2-3;
//   GkGuess   — крючок «угадай»: команда напечатана, любой ответ засчитан, потом она выполняется и звучит загадка;
//   GkPredict — предсказание раундами (и «близнец» после промаха), команда выполняется после верного ответа;
//   GkFill    — ввод в терминал раундами: успех — по состоянию учебного Git, причины — функцией урока;
//   GkFix     — «найди и почини»: история Коди, нажать сломанную строку, исправить, история доигрывается;
//   GkOrder   — карточки команд по порядку, проверка запуском;
//   GkOwn     — своё задание: свободный терминал, кнопки-правки, чек-лист условий «готово»;
//   GkTF      — «верно или нет»;
//   GkFinal   — вывод: разгадка, плашки, следующий урок.
// Тексты экрана — C[id] (из решения редактора, tools/gitkit/texts.mjs) + печатные eyebrow/ask/askDone урока.
// =============================================================================
const GK_UI2 = {
  sample: L3('Namuna', 'Образец', 'Example'),
  yes: L3("To'g'ri", 'Верно', 'True'),
  no: L3("Noto'g'ri", 'Неверно', 'False'),
  again: L3('Qaytadan', 'Заново', 'Start again'),
  undo: L3('Qaytarish', 'Вернуть', 'Undo'),
  notRun: L3('ishga tushmadi', 'не запустилась', 'did not run'),
  ready: L3('Tayyor', 'Готово', 'Done'),
  check: L3('Tekshirish', 'Проверить', 'Check'),
  tapLine: L3('Muammoli qatorni bosing', 'Нажми строку с проблемой', 'Tap the line with the problem'),
  fixIt: L3("Qatorni tuzatib, Enter bosing", 'Исправь строку и нажми Enter', 'Fix the line and press Enter'),
  order: L3('Tartib', 'Порядок', 'Order'),
  reset: L3('Tozalash', 'Сбросить', 'Clear')
};
// Причины и подсказки на случай, когда у урока своих нет (23.12.2026, проверка курса): молчаливого отказа быть не должно.
const GK_WHY = {
  empty: L3('Buyruqni terminalga yozing va Enter bosing.', 'Напиши команду в терминал и нажми Enter.', 'Type a command in the terminal and press Enter.'),
  cyr: L3('Klaviatura ruschada qolibdi: lotin harflari bilan yozing.', 'Раскладка русская: пиши латиницей.', 'The keyboard is in Russian: type in Latin letters.'),
  case: L3('Terminal katta harfni boshqa buyruq deb biladi. Kichik harflar bilan yozing.', 'Терминал считает заглавную букву другой командой. Пиши маленькими.', 'The terminal treats a capital letter as a different command. Use small letters.'),
  glued: L3("So'zlar o'rtasida bo'sh joy kerak.", 'Между словами нужен пробел.', 'Words need a space between them.'),
  wrongCmd: L3("Terminal bu so'zni tanimadi. Harflarini tekshiring.", 'Терминал не знает такого слова. Проверь буквы.', "The terminal doesn't know this word. Check the letters."),
  gitTypo: L3("Git bu so'zni tanimadi. Uning javobini o'qing.", 'Git не узнал слово. Прочитай его ответ.', "Git didn't know the word. Read its answer."),
  read: L3("Buyruq ishlamadi. Terminal javobini o'qing: sababi o'sha yerda.", 'Команда не сработала. Прочитай ответ терминала: причина там.', "The command didn't work. Read the terminal's answer: the reason is there."),
  other: L3("Buyruq ishladi, lekin bu yerda boshqasi kerak. Topshiriqni yana bir o'qing.", 'Команда сработала, но здесь нужна другая. Перечитай задание.', 'The command worked, but a different one is needed here. Read the task again.'),
  fine: L3("Bu qator to'g'ri. Muammo pastroqda.", 'Эта строка верная. Проблема ниже.', 'This line is fine. The problem is below.'),
  below: L3("Bu qator to'g'ri. Muammo tepada.", 'Эта строка верная. Проблема выше.', 'This line is fine. The problem is above.'),
  guess: L3("Har qanday javob bo'ladi: taxmin qiling, keyin birga tekshiramiz.", 'Подойдёт любой ответ: угадай, а потом вместе проверим.', 'Any answer is fine: guess, and then we check together.'),
  fix: L3("Har bir qator ostidagi javobni o'qing. Qayerda kerakli natija chiqmagan?", 'Прочитай ответ под каждой строкой. Где вышло не то, что нужно?', 'Read the answer under each line. Where is the result not what we need?')
};
const GK_FIRST = L3('Birinchi qator', 'Первая строка', 'The first line');
const gkFirstL = (code) => { const o = {}; LANGS.forEach((l) => { o[l] = GK_FIRST[l] + ': ' + gkTr(code, l); }); return o; };
// Подсказки раунда: c.hints — массив на весь экран или { R1: […], R2: […], R2t: […] (близнец) } по раундам.
const gkHintsOf = (c, key, base) => (!c.hints ? null : Array.isArray(c.hints) ? c.hints : c.hints[key] || c.hints[base] || null);
const gkL = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : null);
const gkAt = (arr, i) => (Array.isArray(arr) ? arr[i % arr.length] : arr);
const gkRight = (c, i) => gkAt(c.right, i || 0) || PRAISE[(i || 0) % PRAISE.length];
// Повтор той же причины снова открывает панель: через раз к тексту — невидимый U+200B (как в уроках JS).
const gkZw = (m, n) => { if (!m || typeof m !== 'object' || n % 2 === 0) return m; const o = {}; for (const k in m) o[k] = typeof m[k] === 'string' ? m[k] + '​' : m[k]; return o; };
const gkSampleL = (code) => { const o = {}; LANGS.forEach((l) => { o[l] = GK_UI2.sample[l] + ': ' + code; }); return o; };
// Ступени подсказки задания: hints[0], hints[1], образец кода.
function useGkTask(hints, sample) {
  const lad = useKzLadder(!!(hints || sample));
  const [msg, setMsg] = useState(null);
  const st = useRef({ tries: 0, misses: 0 });
  const steps = (hints || []).slice(0, sample ? 2 : 3).concat(sample ? [gkSampleL(sample)] : []);
  // Нажали лампочку — разбор прошлой ошибки уступает место подсказке; выше последней ступени панель открывается снова.
  const n0 = useRef(lad.n);
  useEffect(() => { if (lad.n !== n0.current) { n0.current = lad.n; if (steps.length) setMsg(null); } }, [lad.n]); // eslint-disable-line react-hooks/exhaustive-deps
  return {
    lad, msg, st, setMsg,
    miss: (m, sayNow) => { st.current.tries += 1; st.current.misses += 1; sfx('soft', true); const mm = gkZw(m, st.current.misses); setMsg(mm); if (mm) sayNow(mm, 'think'); if (steps.length && st.current.misses >= 2) lad.bump(); },
    hit: () => { st.current.tries += 1; setMsg(null); },
    now: () => msg || (!steps.length || !lad.lv ? null : lad.lv < steps.length ? steps[lad.lv - 1] : gkZw(steps[steps.length - 1], lad.n)),
    next: () => (steps.length ? hintAt(Math.min(steps.length, lad.lv + 1), steps) : null),
    clear: () => { setMsg(null); lad.clear(); }
  };
}
const gkRec = (T, id, type, extra) => Object.assign({ screenId: id, type: type, correct: true, firstTry: T.st.current.misses === 0, attempts: T.st.current.tries, hints: T.lad.asked.current, depth: T.lad.lv }, extra || {});
function useGkHelp(help) {
  const lad = useKzLadder(!!(help && help.length));
  const num = (k) => { const o = {}; LANGS.forEach((l) => { o[l] = k + '/' + help.length + ' · ' + (help[k - 1][l] !== undefined ? help[k - 1][l] : help[k - 1].ru); }); return o; };
  if (!help || !help.length) return { now: null, next: null };
  return { now: lad.lv > 0 ? gkZw(num(Math.min(lad.lv, help.length)), lad.lv >= help.length ? lad.n : 0) : null, next: help[Math.min(lad.lv, help.length - 1)] };
}
// Ответ разрешён, как только прозвучала первая реплика экрана; разбор ошибки ввод уже не блокирует.
function useGkReady(spoken) {
  const c = useCanAnswer(spoken);
  const r = useRef(false);
  if (c) r.current = true;
  return c || r.current;
}
const gkMs = () => (reduceMotion() ? 0.1 : 1);
const gkTypeMs = (line) => (reduceMotion() ? 200 : 120 + line.length * 34 + 260 + 450);
// Общая раскладка: строка задания, сцена «терминал + боковая панель».
function GkLayout({ p, c, speaker, canGo, ask, hint, err, help, children, nav, cls, sceneCls }) {
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help || ask} nav={nav || navOf(p, canGo)}>
      <Sheet cls={'gk-sheet' + (cls ? ' ' + cls : '')}>
        <KzAsk text={ask} hint={hint} err={err} />
        <div className={'kz-scene gk-scene' + (sceneCls ? ' ' + sceneCls : '')}>{children}</div>
      </Sheet>
    </StageB>
  );
}
const gkStart = (cfg) => { const x = typeof cfg.init === 'function' ? cfg.init() : cfg.init; return x && x.S ? x : { S: x, hist: [] }; };

// ── Показ ────────────────────────────────────────────────────────────────────
// cfg.script — шаги: { say:i } реплика c.steps[i] (pose), { cmd:'…' } напечатать и выполнить, { act:(term)=>… }, { wait:ms }.
function GkShow({ p, cfg }) {
  const c = C[cfg.id];
  const [rec, put] = useRec(cfg.id);
  const solved = !!(rec && rec.done);
  const init = useMemo(() => gkStart(cfg), []); // eslint-disable-line react-hooks/exhaustive-deps
  const done0 = useMemo(() => (cfg.final ? gkStart({ init: cfg.final }) : null), []); // eslint-disable-line react-hooks/exhaustive-deps
  const term = useTerm(solved && done0 ? done0.S : init.S, solved && done0 ? done0.hist : init.hist);
  const ctx = useRef({ flash: null });
  const [, force] = useState(0);
  const lines = (cfg.script || []).map((s) => {
    // 21.12.2026 (React, урок 2, docs/resheniya-react/ujatie-rechi.md): { say:i, go:ms } — реплика без ожидания:
    // Коди говорит, а через ms показ идёт дальше (указатель нажимает под речь). sayNow не обрывает звучащую фразу —
    // следующая реплика встанет за ней. Без go — как раньше.
    if (s.say !== undefined && s.go) return { wait: s.go * gkMs(), act: () => sayNow(gkAt(c.steps, s.say), s.pose || 'explain') };
    if (s.say !== undefined) return { say: [{ text: gkAt(c.steps, s.say), pose: s.pose || 'explain' }] };
    if (s.cmd) return { wait: gkTypeMs(s.cmd), act: () => term.type(s.cmd, (r) => { if (s.then) s.then(r, term, ctx.current); force((x) => x + 1); }) };
    if (s.act) return { wait: (s.wait || 500) * gkMs(), act: () => { s.act(term, ctx.current); force((x) => x + 1); } };
    return { wait: (s.wait || 400) * gkMs() };
  });
  const first = cfg.script && cfg.script[0] && cfg.script[0].say !== undefined ? cfg.script[0] : null;
  // 14.12.2026: показ, который начинается с команды, раньше сначала произносил steps[0], а потом тот же
  // { say: 0 } ещё раз — ученик слышал первую реплику дважды. Теперь такой показ начинает молча:
  // сразу команда, реплики — на своих местах в сценарии. Пройденный экран — как раньше.
  const silent0 = !first && !solved && (cfg.script || []).some((s) => s.say !== undefined);
  const [speaker, say, spoken, sayNow] = useVoice(silent0 ? [] : [{ text: first ? gkAt(c.steps, first.say) : (c.say ? gkAt(c.say, 0) : c.steps[0]), pose: (first && first.pose) || 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: (first ? lines.slice(1) : lines).concat([{ act: () => put({ done: true }) }]) });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useGkHelp(c.help);
  const ask = solved || demo.done ? (c.askDone || c.ask) : c.ask;
  return (
    <GkLayout p={p} c={c} speaker={speaker} canGo={canGo} ask={ask} hint={help.now} help={help.next} cls={cfg.cls} sceneCls={cfg.sceneCls}>
      {cfg.view ? cfg.view(term, ctx.current, { done: solved || demo.done, step: demo.step }) : <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed} />}
    </GkLayout>
  );
}

// ── Крючок «угадай» ──────────────────────────────────────────────────────────
// cfg: { id, init, cmd, opts (по умолчанию c.opts), view(term, phase) }; c.say[0] — вопрос, c.say[1] — после запуска (загадка).
function GkGuess({ p, cfg }) {
  const pick = usePick();
  const c = C[cfg.id];
  const log = useLog();
  const [rec, put] = useRec(cfg.id);
  const solved = !!(rec && rec.done);
  const init = useMemo(() => gkStart(cfg), []); // eslint-disable-line react-hooks/exhaustive-deps
  const after = useMemo(() => { const r = gkHist(init.S, [cfg.cmd]); return { S: r.S, hist: init.hist.concat(r.hist) }; }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const term = useTerm(solved ? after.S : init.S, solved ? after.hist : init.hist);
  const [ans, setAns] = useState(solved ? rec.a : null);
  const [ran, setRan] = useState(solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'wonder' : 'curious' }]);
  const canTap = useGkReady(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const opts = cfg.opts || c.opts;
  const T = useGkTask([GK_WHY.guess], null);
  const choose = (i) => {
    if (!canTap || ans !== null) return;
    sfx('tap', true); setAns(i);
    log({ screenId: cfg.id, type: cfg.log || 'hook-guess', correct: i === (cfg.a || 0), firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i });
    term.type(cfg.cmd, () => { setRan(true); put({ done: true, a: i }); sayNow(c.say[1], 'wonder'); });
  };
  const ask = ran ? c.askDone : (c.ask || c.askDone);
  return (
    <GkLayout p={p} c={c} speaker={speaker} canGo={canGo} ask={ask} hint={ans === null ? T.now() : null} help={ans === null ? GK_WHY.guess : ask} cls={cfg.cls} sceneCls={'has-opts ' + (cfg.sceneCls || '')}>
      {cfg.view ? cfg.view(term, { ran, typed: ans === null ? cfg.cmd : null }) : <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null ? term.typed : (ans === null ? cfg.cmd : null)} />}
      <div className="gk-opts">
        {opts.map((o, i) => (
          <button key={i} type="button" data-v={i} className={'kz-btn gk-opt' + (o.one ? ' is-code' : '') + (ans === i ? ' is-pick' : '') + (ran && i === (cfg.a || 0) ? ' is-right' : '')}
            disabled={!canTap || ans !== null} onClick={() => choose(i)}>{pick(o)}</button>
        ))}
      </div>
    </GkLayout>
  );
}

// ── Предсказание раундами ────────────────────────────────────────────────────
// cfg.rounds: [{ init, cmd?, opts:[L3], a, no (L3, иначе c.no.R<n>), q? (L3 — вопрос раунда), view?(term, phase), twin? (раунд-близнец) }]
function GkPredict({ p, cfg }) {
  const pick = usePick();
  const c = C[cfg.id];
  const log = useLog();
  const [rec, put] = useRec(cfg.id);
  const solved = !!(rec && rec.done);
  const [list, setList] = useState(() => cfg.rounds.map((r, i) => Object.assign({ key: 'R' + (i + 1) }, r)));
  const [r, setR] = useState(solved ? list.length - 1 : 0);
  const R = list[r];
  const mk = (RR) => { const x = gkStart(RR); return x; };
  const term = useTerm(mk(R).S, mk(R).hist);
  const [picked, setPicked] = useState([]);
  const [ok, setOk] = useState(solved);
  const [ran, setRan] = useState(solved);
  const missed = useRef(false);
  const stats = useRef({ first: 0, misses: 0 });
  const T = useGkTask(gkHintsOf(c, R.key, R.base), null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? gkRight(c, 0) : (gkL(c.say) || gkAt(c.say, 0) || c.ask), pose: solved ? 'cheer' : 'curious' }]);
  const canTap = useGkReady(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => { if (solved && R.cmd) { const x = mk(R); const h = gkHist(x.S, [R.cmd]); term.reset(h.S, x.hist.concat(h.hist)); } }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const no = R.no || (c.no && (c.no[R.key] || c.no[R.base || ''] || c.no.R1));
  const choose = (i) => {
    if (!canTap || ok || picked.indexOf(i) >= 0) return;
    if (i !== R.a) {
      missed.current = true; stats.current.misses += 1;
      setPicked(picked.concat(i)); T.miss(R.noOf ? R.noOf(i) : no, sayNow);
      return;
    }
    T.hit(); sfx('ok', true); setOk(true);
    if (!missed.current) stats.current.first += 1;
    const fin = () => {
      setRan(true);
      // промах — после раунда «близнец»
      if (missed.current && R.twin && !R.isTwin) {
        const tw = Object.assign({ key: R.key + 't', base: R.key, isTwin: true }, R.twin);
        setList((L) => L.slice(0, r + 1).concat([tw], L.slice(r + 1)));
      }
      const last = r === list.length - 1 && !(missed.current && R.twin && !R.isTwin);
      if (last) {
        put({ done: true });
        log({ screenId: cfg.id, type: cfg.log || 'predict', correct: stats.current.misses === 0, firstTry: stats.current.misses === 0, attempts: list.length + stats.current.misses, hints: 0, depth: 0, score: stats.current.first, max: cfg.rounds.length });
        sayNow(R.right || gkRight(c, r), 'cheer');
        return;
      }
      sayNow(R.right || (missed.current && c.twin ? joinL(gkRight(c, r), c.twin) : gkRight(c, r)), 'smile');
      tm.current = setTimeout(() => {
        const nx = r + 1;
        const RN = (missed.current && R.twin && !R.isTwin) ? Object.assign({ key: R.key + 't', base: R.key, isTwin: true }, R.twin) : list[nx];
        const x = mk(RN);
        term.reset(x.S, x.hist);
        setR(nx); setPicked([]); setOk(false); setRan(false); missed.current = false; T.clear();
      }, (reduceMotion() ? 600 : 2600));
    };
    if (R.cmd) term.type(R.cmd, fin); else fin();
  };
  const phase = { ran, ok, typed: !ran && R.cmd ? R.cmd : null };
  const ask = solved ? c.askDone : (R.q || c.ask);
  return (
    <GkLayout p={p} c={c} speaker={speaker} canGo={canGo} ask={ask} hint={solved || ok ? null : T.now()} err={!!T.msg} help={solved ? null : (T.next() || ask)} cls={cfg.cls} sceneCls={'has-opts ' + (cfg.sceneCls || '')}>
      <span className="gk-dots" aria-hidden="true">{list.map((x, i) => <i key={i} className={i < r || (i === r && ok) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
      {(R.view || cfg.view) ? (R.view || cfg.view)(term, phase, R) : (R.cmd ? <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null ? term.typed : phase.typed} /> : null)}
      <div className={'gk-opts' + (R.opts.length > 4 ? ' is-many' : '')}>
        {R.opts.map((o, i) => (
          <button key={r + '-' + i} type="button" data-v={i} className={'kz-btn gk-opt' + (o.one || (R.code && /[\/.~]/.test(pick(o))) ? ' is-code' : '') + (picked.indexOf(i) >= 0 ? ' is-bad' : '') + (ok && i === R.a ? ' is-ok' : '')}
            disabled={!canTap || ok || picked.indexOf(i) >= 0} onClick={() => choose(i)}>{pick(o)}</button>
        ))}
      </div>
    </GkLayout>
  );
}

// ── Ввод в терминал раундами ─────────────────────────────────────────────────
// cfg.rounds: [{ init, goal(res, line, S0) → bool, why(line, res, S0) → ключ c.why | L3 | null, sample, keep (сохранять состояние
//   прошлого раунда), undoMiss (отменить команду при промахе, история остаётся), ask? }]; c.ask.R<n>, c.why, c.right, c.hints.
function GkFill({ p, cfg }) {
  const c = C[cfg.id];
  const log = useLog();
  const [rec, put] = useRec(cfg.id);
  const solved = !!(rec && rec.done);
  const rounds = cfg.rounds;
  const [r, setR] = useState(solved ? rounds.length - 1 : 0);
  const R = rounds[r];
  const x0 = useMemo(() => gkStart(rounds[0]), []); // eslint-disable-line react-hooks/exhaustive-deps
  const term = useTerm(x0.S, x0.hist);
  const [val, setVal] = useState('');
  const [ok, setOk] = useState(solved);
  const inRef = useRef(null);
  const hints = gkHintsOf(c, 'R' + (r + 1));
  const T = useGkTask(hints, typeof R.sample === 'function' ? R.sample(term.S) : R.sample); // раунд из двух команд: образец — следующая
  const stats = useRef({ first: 0, miss: 0, rmiss: 0 });
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? gkRight(c, 0) : (c.say ? gkAt(c.say, 0) : (c.ask && c.ask.R1) || c.ask), pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useGkReady(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => { if (canTap && !solved && inRef.current && window.matchMedia && window.matchMedia('(min-width: 760px)').matches) inRef.current.focus({ preventScroll: true }); }, [canTap, r]); // eslint-disable-line react-hooks/exhaustive-deps
  // заготовка строки (команда с пустым местом): курсор ставится внутрь, туда, где писать
  useEffect(() => {
    if (solved || !R.pre) return;
    setVal(R.pre);
    const at = R.pre.length - (R.back || 0);
    const t = setTimeout(() => { const i = inRef.current; if (i && document.activeElement === i) { try { i.setSelectionRange(at, at); } catch (e) { /* поле без выделения */ } } }, 30);
    return () => clearTimeout(t);
  }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = (line) => {
    if (!canTap || ok) return;
    const S0 = term.get();
    if (!line.trim()) { T.miss(gkWhyL(c, 'empty'), sayNow); return; }
    const pre = R.guard ? R.guard(line, S0) : null;
    let res;
    if (pre) { // учебный терминал: опасную команду не выполняем
      term.setHist((h) => h.concat([{ k: 'cmd', p: gkPrompt(S0), t: line }]));
      res = { S: S0, out: [], r: { blocked: true } };
    } else res = term.exec(line);
    setVal('');
    const goal = !pre && R.goal(res, line, S0, term.get());
    if (goal) {
      T.hit(); sfx('ok', true); setOk(true);
      if (stats.current.rmiss === 0) stats.current.first += 1;
      const note = R.note ? R.note(line, res) : null;
      const last = r === rounds.length - 1;
      if (last) {
        put({ done: true });
        log({ screenId: cfg.id, type: cfg.log || 'fill', correct: stats.current.miss === 0, firstTry: stats.current.miss === 0, attempts: rounds.length + stats.current.miss, hints: T.lad.asked.current, depth: T.lad.lv, score: stats.current.first, max: rounds.length });
        sayNow(note ? joinL(gkRight(c, r), note) : gkRight(c, r), 'cheer');
        return;
      }
      sayNow(note ? joinL(gkRight(c, r), note) : gkRight(c, r), 'smile');
      tm.current = setTimeout(() => {
        const nx = rounds[r + 1];
        if (!nx.keep) { const x = gkStart(nx); term.reset(x.S, x.hist); }
        setR(r + 1); setOk(false); T.clear(); stats.current.rmiss = 0;
      }, reduceMotion() ? 500 : 1800);
      return;
    }
    const wt = R.wait ? R.wait(res, line, S0, term.get()) : null;
    if (wt) { T.hit(); T.clear(); sfx('tap', true); if (wt !== true) sayNow(wt, 'smile'); return; } // верный шаг из двух
    stats.current.miss += 1; stats.current.rmiss += 1;
    // команда Git, которая изменила проект не туда, отменяется: иначе раунд можно завести в тупик (23.12.2026)
    if (!pre && (R.undoMiss || gkGitDid(res, S0, term.get()))) term.set(S0);
    if (R.pre) setVal(R.pre); // заготовка возвращается — писать заново не нужно
    const k = pre || (R.why ? R.why(line, res, S0, term.get()) : null);
    T.miss(gkReason(c, k, line, res, hints && hints[1]), sayNow);
  };
  const askR = c.ask && (c.ask['R' + (r + 1)] || (gkL(c.ask) && c.ask.uz ? c.ask : null));
  const ask = solved ? (c.askDone || askR) : (R.ask || askR);
  return (
    <GkLayout p={p} c={c} speaker={speaker} canGo={canGo} ask={ask} hint={solved ? null : T.now()} err={!!T.msg} help={solved ? null : (T.next() || ask)} cls={cfg.cls} sceneCls={cfg.sceneCls}>
      {rounds.length > 1 ? <span className="gk-dots" aria-hidden="true">{rounds.map((x, i) => <i key={i} className={i < r || (i === r && ok) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span> : null}
      {(R.view || cfg.view)
        ? (R.view || cfg.view)(term, { val, setVal, run, inRef, disabled: !canTap || ok || solved, ok, r })
        : <GTerm hist={term.hist} prompt={gkPrompt(term.S)} onRun={run} value={val} setValue={setVal} inputRef={inRef} disabled={!canTap || ok || solved} />}
    </GkLayout>
  );
}
// Терминал с вводом для своего вида (view): props из второго аргумента view.
const GkInTerm = ({ term, f, cls, ph }) => <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed} onRun={f.run} value={f.val} setValue={f.setVal} inputRef={f.inRef} disabled={f.disabled} cls={cls} ph={ph} />;

// Общие причины ввода (порядок задаёт урок): пусто, русская раскладка, заглавные, неизвестная команда, опечатка в git-команде.
const GK_CYR = /[Ѐ-ӿ]/;
function gkBaseWhy(line, res) {
  const t = String(line || '').trim();
  if (!t) return 'empty';
  if (GK_CYR.test(t.replace(/"[^"]*"/g, ''))) return 'cyr';
  const w = t.split(/\s+/)[0];
  if (res && res.r && res.r.notFound && res.code === 127) return w !== w.toLowerCase() && GK_CMDS[w.toLowerCase()] ? 'case' : /^(git|cd|ls)\S/i.test(w) ? 'glued' : 'wrongCmd';
  if (res && res.r && res.r.near) return 'gitTypo';
  return null;
}

const gkWhyL = (c, k) => (c.why && c.why[k]) || GK_WHY[k] || null;
// Команда git сработала и поменяла проект (не просто показала ответ).
const gkGitDid = (res, S0, S) => !!res && !res.code && !!res.argv && res.argv[0] === 'git' && res.argv[1] !== 'config' && !(res.r && res.r.created) && S0 !== S;
// Причина промаха: терминал не узнал саму команду — это главное, что бы ни решил урок; потом причина урока, потом общие.
function gkReason(c, k, line, res, last) {
  const b = gkBaseWhy(line, res);
  if (b === 'case') return GK_WHY.case;
  if (b === 'wrongCmd' && (!k || (typeof k === 'string' && ['glued', 'cyr', 'typo', 'case'].indexOf(k) < 0))) return gkWhyL(c, b);
  if (k && typeof k !== 'string') return k;
  if (k && gkWhyL(c, k)) return gkWhyL(c, k);
  if (c.why && c.why.other) return c.why.other;
  if (b) return gkWhyL(c, b);
  return (res && res.code ? GK_WHY.read : last) || GK_WHY.other;
}

// ── Найди и почини ───────────────────────────────────────────────────────────
// cfg.rounds: [{ init (S до истории), lines:[команды Коди], bad (номер сломанной), fix(res, line, Sfinal) → bool, why?(line,res) → ключ }]
// c.say, c.why.R<n>, c.why.below (нажата строка ниже поломки), c.why.fine (строка без проблемы).
function GkFix({ p, cfg }) {
  const c = C[cfg.id];
  const log = useLog();
  const [rec, put] = useRec(cfg.id);
  const solved = !!(rec && rec.done);
  const rounds = cfg.rounds;
  const [r, setR] = useState(solved ? rounds.length - 1 : 0);
  const R = rounds[r];
  // история Коди: строки до поломки и сама поломка выполнены, строки после неё — только написаны (не запустились)
  const build = (RR, upto) => {
    const x = gkStart(RR);
    const h = gkHist(x.S, RR.lines.slice(0, upto === undefined ? RR.bad + 1 : upto));
    const rest = upto === undefined ? RR.lines.slice(RR.bad + 1).map((t) => ({ k: 'cmd', p: gkPrompt(h.S), t: t })) : [];
    return { S: h.S, hist: x.hist.concat(h.hist, rest), pre: x };
  };
  const offOf = (RR) => gkStart(RR).hist.filter((h) => h.k === 'cmd').length;
  const b0 = useMemo(() => build(rounds[0]), []); // eslint-disable-line react-hooks/exhaustive-deps
  const term = useTerm(b0.S, b0.hist);
  const [sel, setSel] = useState(null);
  const [val, setVal] = useState('');
  const [ok, setOk] = useState(solved);
  const inRef = useRef(null);
  // без своих подсказок: 1 — где смотреть, 2 — причина этого раунда, 3 — образец
  const hints = gkHintsOf(c, 'R' + (r + 1)) || [GK_WHY.fix].concat((c.why && c.why['R' + (r + 1)]) || []);
  const T = useGkTask(hints, R.sample);
  const stats = useRef({ first: 0, miss: 0, rmiss: 0 });
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? gkRight(c, 0) : gkAt(c.say, 0), pose: solved ? 'cheer' : 'sorry' }]);
  const canTap = useGkReady(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const nCmd = R.lines.length;
  const off = offOf(R);
  const dim = []; for (let i = R.bad + 1; i < nCmd; i += 1) dim.push(off + i);
  const tap = (n) => {
    const i = n - off;
    if (i < 0) return;
    if (!canTap || ok) return;
    if (i === R.bad) { sfx('tap', true); setSel(i); setVal(R.lines[i]); T.setMsg(null); setTimeout(() => inRef.current && inRef.current.focus({ preventScroll: true }), 60); return; }
    stats.current.miss += 1; stats.current.rmiss += 1;
    T.miss(gkWhyL(c, i > R.bad ? 'below' : 'fine'), sayNow);
  };
  const fixRun = (line) => {
    if (!canTap || ok || sel === null) return;
    if (!line.trim()) { T.miss(GK_WHY.empty, sayNow); return; }
    // переиграть историю: строки до поломки, исправленная, остальные
    const x = gkStart(R);
    const before = gkHist(x.S, R.lines.slice(0, R.bad));
    const fixed = gkHist(before.S, [line]);
    const rest = gkHist(fixed.S, R.lines.slice(R.bad + 1));
    const res = gkRun(before.S, line);
    term.reset(rest.S, x.hist.concat(before.hist, fixed.hist, rest.hist));
    if (R.fix(res, line, rest.S)) {
      T.hit(); sfx('ok', true); setOk(true); setSel(null);
      if (stats.current.rmiss === 0) stats.current.first += 1;
      const last = r === rounds.length - 1;
      const why = c.why && c.why['R' + (r + 1)];
      if (last) {
        put({ done: true });
        log({ screenId: cfg.id, type: cfg.log || 'fix', correct: stats.current.miss === 0, firstTry: stats.current.miss === 0, attempts: rounds.length + stats.current.miss, hints: T.lad.asked.current, depth: T.lad.lv, score: stats.current.first, max: rounds.length });
        sayNow(why ? joinL(gkRight(c, r), why) : gkRight(c, r), 'cheer');
        return;
      }
      sayNow(why ? joinL(gkRight(c, r), why) : gkRight(c, r), 'smile');
      tm.current = setTimeout(() => { const b = build(rounds[r + 1]); term.reset(b.S, b.hist); setR(r + 1); setOk(false); T.clear(); stats.current.rmiss = 0; setVal(''); }, reduceMotion() ? 500 : 2400);
      return;
    }
    stats.current.miss += 1; stats.current.rmiss += 1;
    const k = R.why ? R.why(line, res) : null;
    const b = gkBaseWhy(line, res);
    T.miss(b ? gkReason(c, b, line, res) : (k && c.why && c.why[k]) || (k && typeof k === 'object' ? k : null) || (c.why && c.why['R' + (r + 1)]) || (res.code ? GK_WHY.read : hints[1] || GK_WHY.other), sayNow);
    // строку снова можно нажать и поправить
    const b1 = build(R); term.reset(b1.S, b1.hist); setSel(R.bad);
  };
  // раунд в файле: лишняя строка удаляется нажатием (R.file, R.badLine(t, i))
  const fLines = R.file ? (gkSiteFiles(term.S)[R.file] || []) : null;
  const tapFile = (i) => {
    if (!canTap || ok) return;
    if (R.badLine(fLines[i], i)) {
      sfx('ok', true); term.set(gkEdit(term.get(), R.file, fLines.filter((x, j) => j !== i)));
      T.hit(); setOk(true); if (stats.current.rmiss === 0) stats.current.first += 1;
      const why = c.why && c.why['R' + (r + 1)];
      sayNow(why ? joinL(gkRight(c, r), why) : gkRight(c, r), 'smile');
      tm.current = setTimeout(() => { const b = build(rounds[r + 1]); term.reset(b.S, b.hist); setR(r + 1); setOk(false); T.clear(); stats.current.rmiss = 0; setVal(''); }, reduceMotion() ? 500 : 2400);
      return;
    }
    stats.current.miss += 1; stats.current.rmiss += 1;
    T.miss(gkWhyL(c, 'fine'), sayNow);
  };
  const ask = solved ? c.askDone : (sel !== null ? GK_UI2.fixIt : (c.ask || GK_UI2.tapLine));
  return (
    <GkLayout p={p} c={c} speaker={speaker} canGo={canGo} ask={ask} hint={solved ? null : T.now()} err={!!T.msg} help={solved ? null : (T.next() || ask)} cls={cfg.cls} sceneCls={cfg.sceneCls}>
      {rounds.length > 1 ? <span className="gk-dots" aria-hidden="true">{rounds.map((x, i) => <i key={i} className={i < r || (i === r && ok) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span> : null}
      {R.file
        ? <GConflict name={R.file} lines={fLines} mode="manual" onTap={tapFile} dis={!canTap || ok || solved} />
        : <GTerm hist={term.hist} prompt={sel !== null ? gkPrompt(build(R, R.bad).S) : gkPrompt(term.S)} onTap={!ok && canTap && !solved ? tap : null} picked={sel === null ? null : off + sel} dim={ok ? [] : dim}
          onRun={sel !== null && !ok ? fixRun : null} value={val} setValue={setVal} inputRef={inRef} disabled={!canTap || ok} />}
      {cfg.side ? cfg.side(term, { ok, r }) : null}
    </GkLayout>
  );
}

// ── Порядок карточек ─────────────────────────────────────────────────────────
// cfg: { init, cards:[команды в перемешанном порядке], goal(res, Sfinal, order) → bool, why(order, Sfinal) → ключ, side }
function GkOrder({ p, cfg }) {
  const c = C[cfg.id];
  const log = useLog();
  const [rec, put] = useRec(cfg.id);
  const solved = !!(rec && rec.done);
  const x0 = useMemo(() => gkStart(cfg), []); // eslint-disable-line react-hooks/exhaustive-deps
  const term = useTerm(x0.S, x0.hist);
  const [ord, setOrd] = useState(solved ? rec.ord : []);
  const [ok, setOk] = useState(solved);
  // ступени: две наводящие (c.hints) и первая строка порядка (cfg.first)
  const T = useGkTask((c.hints || []).slice(0, 2).concat(cfg.first ? [gkFirstL(cfg.first)] : []), null);
  const tr = useGkTr();
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? gkRight(c, 0) : gkAt(c.say, 0), pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useGkReady(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const misses = useRef(0);
  useEffect(() => { if (solved) { const h = gkHist(x0.S, rec.ord.map((i) => cfg.cards[i]), cfg.ev); term.reset(h.S, x0.hist.concat(h.hist)); } }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const tap = (i) => {
    if (!canTap || ok || ord.indexOf(i) >= 0) return;
    sfx('tap', true);
    const nx = ord.concat(i);
    setOrd(nx);
    if (nx.length < cfg.cards.length) return;
    const lines = nx.map((k) => cfg.cards[k]);
    const h = gkHist(x0.S, lines, cfg.ev);
    term.reset(h.S, x0.hist.concat(h.hist));
    if (cfg.goal(h.S, lines)) {
      T.hit(); sfx('ok', true); setOk(true); put({ done: true, ord: nx });
      log(gkRec(T, cfg.id, cfg.log || 'order'));
      sayNow(gkRight(c, 0), 'cheer');
      return;
    }
    misses.current += 1;
    const k = cfg.why ? cfg.why(lines, h.S) : null;
    T.miss((k && c.why && c.why[k]) || (c.hints && c.hints[misses.current > 1 ? 1 : 0]), sayNow);
    setTimeout(() => { setOrd([]); term.reset(x0.S, x0.hist); }, reduceMotion() ? 300 : 2600);
  };
  return (
    <GkLayout p={p} c={c} speaker={speaker} canGo={canGo} ask={ok ? (c.askDone || c.ask) : c.ask} hint={ok ? null : T.now()} err={!!T.msg} help={ok ? null : (T.next() || c.ask)} cls={cfg.cls} sceneCls={(cfg.sceneCls || '') + ' gk-ord-scene'}>
      <div className="gk-ord">
        <div className="gk-ord-pool">
          {cfg.cards.map((t, i) => (
            <button key={i} type="button" data-v={i} className={'gk-card' + (ord.indexOf(i) >= 0 ? ' is-used' : '')} disabled={!canTap || ok || ord.indexOf(i) >= 0} onClick={() => tap(i)}>
              {ord.indexOf(i) >= 0 ? <b className="gk-card-n">{ord.indexOf(i) + 1}</b> : null}<code>{tr(t)}</code>
            </button>
          ))}
        </div>
      </div>
      <GTerm hist={term.hist} prompt={gkPrompt(term.S)} />
      {cfg.side ? cfg.side(term, { ok }) : null}
    </GkLayout>
  );
}

// ── Своё задание ─────────────────────────────────────────────────────────────
// cfg: { init, checks:[(S, ctx) → bool] (подписи — c.check[i]), why(line, res, S, done) → ключ, actions:[{ label, act(S) → S }],
//   view(term, f), store(S) → артефакт в хранилище, sample }
function GkOwn({ p, cfg }) {
  const pick = usePick();
  const c = C[cfg.id];
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec(cfg.id);
  const solved = !!(rec && rec.done);
  const x0 = useMemo(() => gkStart(cfg), []); // eslint-disable-line react-hooks/exhaustive-deps
  const term = useTerm(solved && rec.S ? rec.S : x0.S, solved && rec.hist ? rec.hist : x0.hist);
  const [val, setVal] = useState('');
  const [ok, setOk] = useState(solved);
  const [acts, setActs] = useState(solved ? (rec.acts || {}) : {});
  const ctx = useRef({ ran: [], acts: {} });
  const [runK, setRunK] = useState(0);
  const inRef = useRef(null);
  const T = useGkTask(c.hints, cfg.sample);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? gkRight(c, 0) : gkAt(c.say, 0), pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useGkReady(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const checks = cfg.checks.map((f) => !!f(term.S, Object.assign({}, ctx.current, { acts })));
  const finish = (S) => {
    T.hit(); sfx('ok', true); setOk(true);
    put({ done: true, S: S, hist: null, acts });
    if (cfg.store) store.set(cfg.store.key, cfg.store.val(S, ctx.current));
    log(gkRec(T, cfg.id, cfg.log || 'own', cfg.artifact ? { artifact: cfg.artifact } : {}));
    sayNow(c.tip ? joinL(gkRight(c, 0), c.tip) : gkRight(c, 0), 'cheer');
  };
  const run = (line) => {
    if (!canTap || ok) return;
    const S0 = term.get();
    if (!line.trim()) { T.miss(GK_WHY.empty, sayNow); return; }
    const pre = cfg.guard ? cfg.guard(line, S0) : null;
    let res;
    if (pre) { term.setHist((h) => h.concat([{ k: 'cmd', p: gkPrompt(S0), t: line }])); res = { S: S0, out: [], r: { blocked: true } }; }
    else res = term.exec(line);
    setVal('');
    ctx.current.ran = ctx.current.ran.concat([{ line, r: res.r, code: res.code, cmd: res.cmd, argv: res.argv, cwd: S0.cwd.join('/'), out: res.out }]);
    const S = term.get();
    const all = cfg.checks.every((f) => f(S, Object.assign({}, ctx.current, { acts })));
    if (all) { finish(S); return; }
    const k = pre || (cfg.dead ? cfg.dead(S, ctx.current) : null) || (cfg.why ? cfg.why(line, res, S0, S, ctx.current) : null);
    if (k || res.code) { T.miss(pre ? pre : gkReason(c, k, line, res), sayNow); return; }
    T.setMsg(null); // верный шаг: разбор прошлой ошибки больше не нужен
  };
  // «Заново»: экран с начала — выход из любого неверного пути (раньше его не было: Уроки 7, 8, 9)
  const again = () => {
    if (ok) return;
    sfx('tap', true); ctx.current = { ran: [], acts: {} }; setActs({}); setVal(''); T.setMsg(null);
    term.reset(x0.S, x0.hist); setRunK((n) => n + 1);
  };
  const moved = !ok && (ctx.current.ran.length > 0 || Object.keys(acts).length > 0);
  // проверки могут сойтись и без команды (сборка Pages закончилась сама)
  useEffect(() => { if (!ok && !solved && ctx.current.ran.length && cfg.checks.every((f) => f(term.S, Object.assign({}, ctx.current, { acts })))) finish(term.S); }, [term.S]); // eslint-disable-line react-hooks/exhaustive-deps
  const doAct = (a, i) => {
    if (!canTap || ok) return;
    sfx('pop', true);
    term.set(a.act(term.get()));
    const na = Object.assign({}, acts, { [i]: true }); setActs(na); ctx.current.acts = na; T.setMsg(null);
    if (a.say) sayNow(a.say, 'smile');
  };
  return (
    <GkLayout p={p} c={c} speaker={speaker} canGo={canGo} ask={ok ? (c.askDone || c.ask) : c.ask} hint={ok ? null : T.now()} err={!!T.msg} help={ok ? null : (T.next() || c.ask)} cls={cfg.cls} sceneCls={'gk-own ' + (cfg.sceneCls || '')}>
      <React.Fragment key={'v' + runK}>{cfg.view ? cfg.view(term, { val, setVal, run, inRef, disabled: !canTap || ok, ok }) : <GTerm hist={term.hist} prompt={gkPrompt(term.S)} onRun={run} value={val} setValue={setVal} inputRef={inRef} disabled={!canTap || ok} />}</React.Fragment>
      <div className="gk-own-side">
        {cfg.actions ? <div className="gk-acts">{cfg.actions.map((a, i) => <button key={i} type="button" className={'kz-btn gk-act' + (acts[i] ? ' is-done' : '')} disabled={!canTap || ok || (a.once && acts[i])} onClick={() => doAct(a, i)}>{pick(a.label)}</button>)}</div> : null}
        <div className={'gk-ckw' + (c.check ? '' : ' is-bare')}>{c.check ? <ul className="gk-check">{c.check.map((t, i) => <li key={i} className={checks[i] || ok ? 'is-ok' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul> : null}
        {ok ? null : <button type="button" className="kz-btn gk-again" disabled={!moved || !canTap} onClick={again}>{pick(GK_UI2.again)}</button>}</div>
      </div>
    </GkLayout>
  );
}

// ── Верно или нет ────────────────────────────────────────────────────────────
// c.items — утверждения с mark (true = верно); c.why — объяснения по номеру (необязательно).
function GkTF({ p, cfg }) {
  const pick = usePick();
  const c = C[cfg.id];
  const log = useLog();
  const [rec, put] = useRec(cfg.id);
  const solved = !!(rec && rec.done);
  const items = cfg.items || c.items;
  const [r, setR] = useState(solved ? items.length - 1 : 0);
  const [okK, setOkK] = useState(solved ? 'y' : null);
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const misses = useRef(0); const first = useRef(0); const rm = useRef(0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? gkRight(c, 0) : gkAt(c.say, 0), pose: solved ? 'cheer' : 'curious' }]);
  const canTap = useGkReady(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const it = items[r];
  const why = (c.why && (Array.isArray(c.why) ? c.why[r] : c.why['R' + (r + 1)])) || (cfg.why && cfg.why[r]);
  const tap = (v) => {
    if (!canTap || solved || okK) return;
    const right = !!it.mark;
    if (v !== right) {
      misses.current += 1; rm.current += 1; setBad(v ? 'y' : 'n'); sfx('soft', true); setTimeout(() => setBad(null), 600);
      const m = gkZw(why || (c.hints && c.hints[0]), misses.current); setMsg(m); if (m) sayNow(m, 'think');
      return;
    }
    if (rm.current === 0) first.current += 1;
    sfx('ok', true); setOkK(v ? 'y' : 'n'); setMsg(null);
    const last = r === items.length - 1;
    if (last) {
      put({ done: true });
      log({ screenId: cfg.id, type: cfg.log || 'true-false', correct: misses.current === 0, firstTry: misses.current === 0, attempts: items.length + misses.current, hints: 0, depth: 0, score: first.current, max: items.length });
      sayNow(gkRight(c, items.length), 'cheer');
      return;
    }
    if (why && rm.current === 0) sayNow(why, 'smile'); else sayNow(gkRight(c, r), 'smile');
    tm.current = setTimeout(() => { setR(r + 1); setOkK(null); rm.current = 0; }, reduceMotion() ? 400 : (why && rm.current === 0 ? 3800 : 1500));
  };
  return (
    <GkLayout p={p} c={c} speaker={speaker} canGo={canGo} ask={solved ? c.askDone : c.ask} hint={solved ? null : msg} err={!!msg} cls={cfg.cls} sceneCls="gk-tf">
      <span className="gk-dots" aria-hidden="true">{items.map((x, i) => <i key={i} className={i < r || (i === r && okK) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
      <div key={r} className="gk-tf-q kz-a-drop">{pick(it)}</div>
      <div className="gk-tf-b">
        {[['y', true], ['n', false]].map(([k, v]) => (
          <button key={k} type="button" data-v={k} className={'kz-btn gk-tf-k is-' + k + (okK === k ? ' is-ok' : '') + (bad === k ? ' is-bad' : '')} disabled={!canTap || solved || !!okK} onClick={() => tap(v)}>
            {pick(v ? GK_UI2.yes : GK_UI2.no)}
          </button>
        ))}
      </div>
    </GkLayout>
  );
}

// ── Вывод ────────────────────────────────────────────────────────────────────
// cfg: { id, roles:[[ключ, цвет]] (тексты — c.roles массив или объект), view() }; c.say — реплики; UI.next — следующий урок.
function GkFinal({ p, cfg }) {
  const pick = usePick();
  const c = C[cfg.id];
  const says = (Array.isArray(c.say) ? c.say : [c.say]).map((x) => (x && x.text ? x.text : x));
  const [speaker, , spoken] = useVoice(says.map((x, i) => ({ text: x, pose: i === 0 ? 'sorry' : i === says.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const roles = Array.isArray(c.roles) ? c.roles : Object.values(c.roles || {});
  const cols = ['#FA4F28', '#7952B3', '#0FA38E', '#24292F', '#E44D26', '#2563EB', '#B45309'];
  const nx = c.eyebrowNext || null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="gk-sheet">
        <div className="kz-scene gk-end">
          {cfg.view ? <div className="gk-endv">{cfg.view()}</div> : null}
          <div className="kz-roles gk-roles">
            {roles.map((t, i) => <span key={i} className="kz-role" style={{ '--c': cols[i % cols.length] }}><i aria-hidden="true" />{pick(t)}</span>)}
          </div>
          {UI.next ? <div className="kz-next"><Icon name="doc" size={18} /><span>{nx ? pick(nx) : <>{pick(UI.nextLesson)}: <b>{pick(UI.next)}</b></>}</span></div> : null}
        </div>
      </Sheet>
    </StageB>
  );
}
// ── Нажми строку ответа Git (найти commit, автора, строку diff) ───────────────
// cfg.rounds: [{ init, input?: { goal(res, line, S0, S), why(line, res) → ключ c.why | L3, sample, ask } — сначала команда,
//   ask, can(h, i) — строку можно нажать, ok(h, i) — верная, no(h, i) → L3 | ключ c.no | null, right?, after?(S) → состояние для показа }]
function GkTap({ p, cfg }) {
  const c = C[cfg.id];
  const log = useLog();
  const [rec, put] = useRec(cfg.id);
  const solved = !!(rec && rec.done);
  const rounds = cfg.rounds;
  const [r, setR] = useState(solved ? rounds.length - 1 : 0);
  const R = rounds[r];
  const x0 = useMemo(() => gkStart(rounds[0]), []); // eslint-disable-line react-hooks/exhaustive-deps
  const term = useTerm(x0.S, x0.hist);
  const [inDone, setInDone] = useState(!rounds[0].input);
  const [val, setVal] = useState('');
  const [sel, setSel] = useState(null);
  const [bad, setBad] = useState(null);
  const [ok, setOk] = useState(solved);
  const inRef = useRef(null);
  const T = useGkTask(gkHintsOf(c, 'R' + (r + 1)), R.input && !inDone ? R.input.sample : null);
  const stats = useRef({ first: 0, miss: 0, rmiss: 0 });
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? gkRight(c, 0) : (c.say ? gkAt(c.say, 0) : c.ask), pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useGkReady(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const run = (line) => {
    if (!canTap || ok || inDone) return;
    if (!line.trim()) { T.miss(GK_WHY.empty, sayNow); return; }
    const S0 = term.get();
    const res = term.exec(line);
    setVal('');
    if (R.input.goal(res, line, S0, term.get())) { T.hit(); sfx('pop', true); setInDone(true); T.clear(); if (R.input.then) sayNow(R.input.then, 'point'); return; }
    stats.current.miss += 1; stats.current.rmiss += 1;
    const k = R.input.why ? R.input.why(line, res) : null;
    T.miss(gkReason(c, typeof k === 'string' ? (c.no && c.no[k]) || k : k, line, res, c.hints && c.hints[0]), sayNow);
  };
  const tap = (h, i) => {
    if (!canTap || ok || !inDone) return;
    if (R.ok(h, i, term.hist)) {
      T.hit(); sfx('ok', true); setOk(true); setSel(i); setBad(null);
      if (stats.current.rmiss === 0) stats.current.first += 1;
      if (R.after) term.set(R.after(term.get(), h));
      const last = r === rounds.length - 1;
      const rt = R.right || gkRight(c, r);
      if (last) {
        put({ done: true });
        log({ screenId: cfg.id, type: cfg.log || 'tap-line', correct: stats.current.miss === 0, firstTry: stats.current.miss === 0, attempts: rounds.length + stats.current.miss, hints: T.lad.asked.current, depth: T.lad.lv, score: stats.current.first, max: rounds.length });
        sayNow(rt, 'cheer');
        return;
      }
      sayNow(rt, 'smile');
      tm.current = setTimeout(() => {
        const nx = rounds[r + 1];
        if (!nx.keep) { const x = gkStart(nx); term.reset(x.S, x.hist); }
        setR(r + 1); setOk(false); setSel(null); setInDone(!nx.input); T.clear(); stats.current.rmiss = 0;
      }, reduceMotion() ? 500 : 2400);
      return;
    }
    stats.current.miss += 1; stats.current.rmiss += 1; setBad(i);
    const k = R.no ? R.no(h, i) : null;
    T.miss(!k ? (c.hints && c.hints[0]) || null : typeof k === 'string' ? (c.no && c.no[k]) : k, sayNow);
  };
  const askR = (c.ask && (c.ask['R' + (r + 1)] || (c.ask.uz ? c.ask : null)));
  const ask = solved ? (c.askDone || askR) : (!inDone && R.input && R.input.ask) || R.ask || askR;
  const outTap = inDone && !ok && !solved ? { ok: (h, i) => (R.can ? R.can(h, i) : !!String(h.t || '').trim()), on: tap, sel: sel, bad: bad } : (ok ? { ok: (h, i) => i === sel, on: () => {}, good: sel } : null);
  const f = { val, setVal, run, inRef, disabled: !canTap || ok || inDone };
  return (
    <GkLayout p={p} c={c} speaker={speaker} canGo={canGo} ask={ask} hint={solved ? null : T.now()} err={!!T.msg} help={solved ? null : (T.next() || ask)} cls={cfg.cls} sceneCls={cfg.sceneCls}>
      {rounds.length > 1 ? <span className="gk-dots" aria-hidden="true">{rounds.map((x, i) => <i key={i} className={i < r || (i === r && ok) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span> : null}
      <GTerm hist={term.hist} prompt={gkPrompt(term.S)} onRun={!inDone ? run : null} value={val} setValue={setVal} inputRef={inRef} disabled={f.disabled} outTap={outTap} />
      {(R.side || cfg.side) ? (R.side || cfg.side)(term, { ok, r, sel, inDone }) : null}
    </GkLayout>
  );
}
// Экран по описанию: { id, code, kind, ...cfg }
// ── Реши конфликт в файле: кнопками VS Code или удалением строк нажатием (Урок 9) ──
// cfg.rounds: [{ init, keep, file, mode: 'buttons'|'manual', goal(lines, S), why(lines, x, S) → ключ c.no | L3 | null, keepLine?(t) — нужная строка, ask, right }]
//   cfg.view(term, { conf }) — раскладка (по умолчанию редактор и окно сайта); «Qaytarish» — шаг назад.
function GkConf({ p, cfg }) {
  const pick = usePick();
  const c = C[cfg.id];
  const log = useLog();
  const [rec, put] = useRec(cfg.id);
  const solved = !!(rec && rec.done);
  const rounds = cfg.rounds;
  const [r, setR] = useState(solved ? rounds.length - 1 : 0);
  const R = rounds[r];
  const x0 = useMemo(() => gkStart(rounds[0]), []); // eslint-disable-line react-hooks/exhaustive-deps
  const term = useTerm(x0.S, x0.hist);
  const [stack, setStack] = useState([]);
  const [ok, setOk] = useState(solved);
  const T = useGkTask(c.hints, null);
  const stats = useRef({ first: 0, miss: 0, rmiss: 0 });
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? gkRight(c, 0) : gkAt(c.say, 0), pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useGkReady(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const lines = gkSiteFiles(term.S)[R.file] || [];
  const win = () => {
    T.hit(); sfx('ok', true); setOk(true); setStack([]);
    if (stats.current.rmiss === 0) stats.current.first += 1;
    const msg = R.right || gkRight(c, r);
    if (r === rounds.length - 1) {
      put({ done: true });
      log({ screenId: cfg.id, type: cfg.log || 'conf', correct: stats.current.miss === 0, firstTry: stats.current.miss === 0, attempts: rounds.length + stats.current.miss, hints: T.lad.asked.current, depth: T.lad.lv, score: stats.current.first, max: rounds.length });
      sayNow(msg, 'cheer'); return;
    }
    sayNow(msg, 'smile');
    tm.current = setTimeout(() => { const nx = rounds[r + 1]; if (!nx.keep) { const x = gkStart(nx); term.reset(x.S, x.hist); } setR(r + 1); setOk(false); T.clear(); stats.current.rmiss = 0; }, reduceMotion() ? 500 : 1800);
  };
  const miss = (k) => {
    stats.current.miss += 1; stats.current.rmiss += 1;
    T.miss(!k ? (c.hints && c.hints[0]) : typeof k === 'string' ? ((c.no && c.no[k]) || (c.why && c.why[k]) || null) : k, sayNow);
  };
  const put1 = (nl) => { const S0 = term.get(); setStack((st) => st.concat([S0])); const S = gkEdit(S0, R.file, nl); term.set(S); return S; };
  const accept = (kind) => {
    if (!canTap || ok) return;
    sfx('pop', true);
    const nl = gkAccept(lines, kind); const S = put1(nl);
    if (R.goal(nl, S)) { win(); return; }
    miss(R.why ? R.why(nl, kind, S) : null);
  };
  const tapLine = (i) => {
    if (!canTap || ok) return;
    sfx('tap', true);
    const t = lines[i]; const nl = lines.filter((x, j) => j !== i); const S = put1(nl);
    if (R.goal(nl, S)) { win(); return; }
    if (R.keepLine && R.keepLine(t)) { miss(R.why ? R.why(nl, t, S) : 'keep'); return; }
    T.setMsg(null);
  };
  const undo = () => { if (!stack.length || ok) return; sfx('tap', true); term.set(stack[stack.length - 1]); setStack((st) => st.slice(0, -1)); T.setMsg(null); };
  const conf = (
    <div className="gk-cfw">
      <GConflict name={R.file} lines={lines} mode={R.mode} onAccept={accept} onTap={tapLine} dis={!canTap || ok || solved || (R.mode === 'buttons' && stack.length > 0)} />
      {stack.length && !ok ? <button type="button" className="kz-btn gk-act gk-undo" onClick={undo}>{pick(GK_UI2.undo)}</button> : null}
    </div>
  );
  const ask = solved ? (c.askDone || c.ask) : (R.ask || c.ask);
  return (
    <GkLayout p={p} c={c} speaker={speaker} canGo={canGo} ask={ask} hint={solved ? null : T.now()} err={!!T.msg} help={solved ? null : (T.next() || ask)} cls={cfg.cls} sceneCls={'gk-conf ' + (cfg.sceneCls || '')}>
      {rounds.length > 1 ? <span className="gk-dots" aria-hidden="true">{rounds.map((x, i) => <i key={i} className={i < r || (i === r && ok) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span> : null}
      {cfg.view ? cfg.view(term, { conf, ok, r }) : <>{conf}<div className="gk-col"><GPage files={gkSiteFiles(term.S)} /></div></>}
    </GkLayout>
  );
}
// ── Задание по шагам на GitHub и в терминале (Уроки 10–14) ──────────────────
// cfg: { init → { S, hist }, page, v — начальная страница GitHub и поля; steps: [шаг], view(term, { hub, f, X, cmd }) }
//   шаг на GitHub: { pt, ask, do(id, val, X) → { S?, page?, v?, ok?, why? } | null } — X = { S, page, v }; why — ключ c.why | L3
//   шаг в терминале: { cmd: true, ask, sample, goal(res, line, S0, S), why(line, res, S0, S), then?(S) → { page?, v? } }
function GkHub({ p, cfg }) {
  const c = C[cfg.id];
  const log = useLog();
  const [rec, put] = useRec(cfg.id);
  const solved = !!(rec && rec.done);
  const x0 = useMemo(() => gkStart(cfg), []); // eslint-disable-line react-hooks/exhaustive-deps
  const term = useTerm(x0.S, x0.hist);
  const [i, setI] = useState(solved ? cfg.steps.length : 0);
  const [page, setPage] = useState(cfg.page || 'home');
  const [v, setV] = useState(cfg.v || {});
  const [val, setVal] = useState('');
  const inRef = useRef(null);
  const st = cfg.steps[Math.min(i, cfg.steps.length - 1)];
  const T = useGkTask(gkHintsOf(c, 'R' + (i + 1)), st && st.sample);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? gkRight(c, 0) : gkAt(c.say, 0), pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useGkReady(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const done = solved || i >= cfg.steps.length;
  const later = useRef(null);
  useEffect(() => () => clearTimeout(later.current), []);
  const apply = (res) => {
    if (res.S) term.set(res.S);
    if (res.later) { clearTimeout(later.current); later.current = setTimeout(() => { term.set(res.later.S(term.get())); if (res.later.page) setPage(res.later.page); }, (res.later.ms || 2500) * (reduceMotion() ? 0.3 : 1)); }
    if (res.page) setPage(res.page);
    if (res.v) setV((o) => Object.assign({}, o, res.v));
  };
  const next = () => {
    sfx('ok', true); T.hit();
    if (i + 1 >= cfg.steps.length) {
      setI(cfg.steps.length); put({ done: true });
      log(gkRec(T, cfg.id, cfg.log || 'hub', cfg.artifact ? { artifact: cfg.artifact } : {}));
      sayNow(gkRight(c, 0), 'cheer'); return;
    }
    setI(i + 1); T.clear();
  };
  const miss = (k) => T.miss(typeof k === 'string' ? (c.why && c.why[k]) || null : k, sayNow);
  const on = (id, value) => {
    if (!canTap || done || st.cmd) return;
    const res = st.do(id, value, { S: term.get(), page, v });
    if (!res) { if (id !== 'name' && id !== 'title') { sfx('tap', true); miss(null); } return; }
    apply(res);
    if (res.why) { miss(res.why); return; }
    if (res.ok) next(); else T.setMsg(null);
  };
  const run = (line) => {
    if (!canTap || done || !st.cmd) return;
    const S0 = term.get();
    if (!line.trim()) { T.miss(GK_WHY.empty, sayNow); return; }
    const res = term.exec(line); setVal('');
    if (st.goal(res, line, S0, term.get())) { if (st.then) apply(st.then(term.get())); next(); return; }
    const k = st.why ? st.why(line, res, S0, term.get()) : null;
    if (gkGitDid(res, S0, term.get())) term.set(S0); // шаг не туда отменяется, чтобы не завести в тупик
    T.miss(gkReason(c, k, line, res, st.no), sayNow);
  };
  const ptNow = done || st.cmd ? null : typeof st.pt === 'function' ? st.pt({ S: term.S, page, v }) : st.pt;
  const hub = <GHub S={term.S} name={cfg.repo || 'sayt'} page={page} v={v} on={on} pt={ptNow} dis={!canTap || done} />;
  const f = { val, setVal, run, inRef, disabled: !canTap || done || !st.cmd };
  const ask = done ? (c.askDone || c.ask) : (st.ask || c.ask);
  return (
    <GkLayout p={p} c={c} speaker={speaker} canGo={canGo} ask={ask} hint={done ? null : T.now()} err={!!T.msg} help={done ? null : (T.next() || ask)} cls={cfg.cls} sceneCls={'gk-hubs ' + (cfg.sceneCls || '')}>
      {cfg.steps.length > 1 ? <span className="gk-dots" aria-hidden="true">{cfg.steps.map((x, j) => <i key={j} className={j < i ? 'is-done' : j === i ? 'is-now' : ''} />)}</span> : null}
      {cfg.view ? cfg.view(term, { hub, f, X: { page, v }, cmd: !done && st.cmd, on, pt: ptNow, done }) : <><GkInTerm term={term} f={f} /><div className="gk-col">{hub}</div></>}
    </GkLayout>
  );
}
const GK_KINDS = { hub: GkHub, conf: GkConf, tap: GkTap, show: GkShow, guess: GkGuess, predict: GkPredict, fill: GkFill, fix: GkFix, order: GkOrder, own: GkOwn, tf: GkTF, final: GkFinal };
const gkScreens = (list) => list.map((cfg) => ({ id: cfg.id, code: cfg.code, Comp: cfg.Comp || (({ p }) => { const K = GK_KINDS[cfg.kind]; return <K p={p} cfg={cfg} />; }) }));
