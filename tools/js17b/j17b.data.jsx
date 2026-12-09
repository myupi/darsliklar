// =============================================================================
// УРОК 31 «Простая проверка формы» — экраны H2, S1–S3 (решение docs/resheniya-js/urok-31: 03 > 02 разд. 5 > 4 > 3 > 01).
// Общее — j17b.helpers.jsx (из Урока 30), движок — слои dom…dom8 без изменений (length и trim у текста, сравнения, присваивание в условии — уже есть).
// Экраны S4–S5 — j17b.data2.jsx, S6–S7, E2 и реестр — j17b.data3.jsx.
// =============================================================================
const LIVE_ON = { on: noop, reset: 0, blur: 0 };
// ── Код ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Q_FORM = 'let form = document.querySelector("#reg");';
const Q_NAME = 'let nameInp = document.querySelector("#name");';
const Q_MSG = 'let msg = document.querySelector("#msg");';
const HEAD3 = [Q_FORM, Q_NAME, Q_MSG];
const SUB = (n) => 'form.addEventListener("submit", ' + (n || 'send') + ');';
const mset = (l, k, ind) => (ind || '    ') + 'msg.textContent = "' + O(k, l) + '";';
const thanksM = (l, ind) => (ind || '    ') + 'msg.textContent = "' + O('thanksPre', l) + '" + nameInp.value + "!";';
const FN = (body, n) => ['function ' + (n || 'send') + '(event) {', '  event.preventDefault();'].concat(body, ['}']);
const C_H2 = (l, cond) => HEAD3.concat(FN(['  if (' + (cond || 'nameInp.value === ""') + ') {', mset(l, 'needName'), '  } else {', thanksM(l), '  }']), [SUB()]);
const C_LT = (l, cond) => HEAD3.concat(FN(['  if (' + (cond || 'nameInp.value.length < 2') + ') {', mset(l, 'min2'), '  } else {', thanksM(l), '  }']), [SUB()]);
const C_FULL = (l, cond3) => HEAD3.concat(FN(['  if (nameInp.value === "") {', mset(l, 'needName'), '  } else if (' + (cond3 || 'nameInp.value.length < 2') + ') {', mset(l, 'tooShort'), '  } else {', thanksM(l), '    nameInp.value = "";', '  }']), [SUB()]);
const C_COUNT = () => [Q_FORM, Q_NAME].concat(FN(['  console.log(nameInp.value.length);'], 'count'), [SUB('count')]);
const trimStep = (t) => String(t).trim();
// Пары строк кода: имя коробки поля → нужно для «Расчёта» (длина текста в одну строку выражения).
const SER_EMPTY = [{ tap: true }, { press: true }];
const serOne = (l, w) => [{ tap: true }, { type: w }, { press: true }];
const thanksT = (l, e) => O('thanksPre', l) + e + '!';
const isThanks = (l, t) => !!t && String(t).indexOf(O('thanksPre', l)) === 0;
// Тексты #msg после каждой отправки (нажатие кнопки или Enter): ошибка — 'ERR', перезагрузка — '↻'.
function sendTexts(tr, P) {
  return dom7Snaps(tr, [P.msg]).filter((s) => s.kind === 'press' || s.kind === 'enter').map((s) => (s.err ? 'ERR' : s.reload ? '↻' : s.texts[P.msg]));
}
const lenOfRef = (x) => String(x).length;

// ── «Расчёт» (Hisob): отмена, анкета без value и — длина текста: nameInp.value.length → "Ali".length → 3 ─────────────────────
function lenSteps(s, ln, A, P) {
  if (!s || s.length < 2 || !/[\w$]+\.value\.length/.test(s[0]) || !P || P.ix.fld == null) return s;
  const fv = A && A.vals6 ? A.vals6 : {};
  const v = Object.prototype.hasOwnProperty.call(fv, P.ix.fld) ? fv[P.ix.fld] : '';
  const mid = s[0].replace(/[\w$]+\.value\.length/, '"' + String(v) + '".length');
  if (mid === s[0] || s[1] === mid) return s;
  return [s[0], mid].concat(s.slice(1));
}
const Hisob = ({ code, tr, A, P }) => {
  const pick = usePick();
  const st = A && A.k && tr ? tr.steps[A.k - 1] : null;
  let s = [];
  if (st && !st.clickMark && st.line > 0 && !A.errLine && !A.scanning) {
    const ln = String(code[st.line - 1] || '');
    if (/\bevent\.preventDefault\(\)/.test(ln)) s = ['event.preventDefault()', pick(JE_UI.prevented)];
    else if (/\bform\.value\b/.test(ln) && !/\.value\s*=[^=]/.test(ln)) s = ['form.value', 'undefined'];
    else s = lenSteps(domCalc5(code, tr, A.k, pick), ln, A, P);
  }
  return s.length ? <JsCalc steps={s} cls="j9-calc" noTruthy /> : null;
};

// ── Мини-картинки вариантов: одна страница (текст #msg и что в поле) или «сразу → через миг» ─────────────────────────────────
function MiniPage({ o }) {
  const pick = usePick();
  if (o.err) return <span className="j30-strip is-err"><span>Uncaught TypeError</span></span>;
  const f = o.a[1];
  return (
    <span className="j30-strip j31-one" translate="no">
      <span className="j30-fr"><span className="j30-m">{o.a[0]}</span>{f != null ? <small>{f === '' ? pick(UI.emptyField) : f === ' ' ? '␣' : f}</small> : null}</span>
    </span>
  );
}
const MiniOpt = ({ o }) => (o.b ? <MiniStrip o={o} /> : <MiniPage o={o} />);

// ── H2 · HOOK «Одна буква»: угадай, что покажет страница (любой ответ засчитывается), потом курсор отправляет пустую анкету и анкету с одной буквой ──
function H2({ p }) {
  const c = C.h2;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.reg;
  const [rec, put] = useRec('h2');
  const solved = !!(rec && rec.done);
  const [ch, setCh] = useState(solved ? rec.i : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'wonder' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const code = useMemo(() => C_H2(lang), [lang]);
  const tr = useMemo(() => runSer(code, P, [{ tap: true }, { press: true }, { tap: true }, { type: O('oneA', lang) }, { press: true }]), [P, code, lang]);
  const A = useDomAnim8(ch != null ? tr : null, 0, 520, 200, code);
  const one = O('oneA', lang);
  const opts = [{ a: [O('needName', lang), one] }, { a: [thanksT(lang, one), one] }, { a: [O('regStart', lang), one] }, { err: true }];
  const RIGHT = 1;
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const tap = (i) => {
    if (!canTap || ch != null) return;
    sfx(i === RIGHT ? 'ok' : 'pop', true); setCh(i);
    log({ screenId: 'h2', type: 'hook-guess', correct: i === RIGHT, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i });
    sayNow(i === RIGHT ? c.right : c.wrong, i === RIGHT ? 'smile' : 'wonder');
    tm.current = setTimeout(() => { put({ done: true, i }); sayNow(c.say[1], 'wonder'); }, domMs2(tr, 520, 200) + 700);
  };
  const on = ch != null;
  const AA = on ? A : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} />
        <Scene cls={'j31-h2 j29-h2' + (on ? ' is-on' : ' is-norun')} left={<>
          <KzCode lines={codeLines(code, AA)} cls="kz-code-sm j1-js j1-num" />
          {on ? <Hisob code={code} tr={tr} A={A} P={P} /> : null}
          <div className={'j1-opts j7-opts j14b-opts j28-opts' + (on ? ' is-answered' : '')}>
            {opts.map((o, i) => (
              <button key={i} type="button" data-v={'o' + i} disabled={!canTap || on} onClick={() => tap(i)}
                className={'j1-opt j7-opt kz-a-drop' + (on && i === RIGHT ? ' is-ok' : '') + (ch === i && i !== RIGHT ? ' is-bad' : '')} translate="no">
                <MiniPage o={o} />
              </button>
            ))}
          </div>
        </>} right={<PageSide8 P={P} A={AA} live={solved ? LIVE_ON : null} />} />
      </Sheet>
    </StageB>
  );
}

// ── S1, S3 · показы (Show30): S1 — сколько знаков в тексте; S3 — проверка целиком ───────────────────────────────────────────
const S1_D = { phases: [
  { pg: 'reg', code: C_COUNT, ms: 0.55,
    spec: (l) => [{ tap: true }, { type: O('ali', l) }, { press: true }, { tap: true }, { erase: O('ali', l).length }, { type: O('oneA', l) }, { enter: true }, { tap: true }, { erase: 1 }, { type: O('title', l) }, { enter: true }],
    stops: [{ at: { kind: 'press', e: 1 }, say: [0], poses: ['explain'] }, { at: { kind: 'enter', nth: 1, e: 1 }, say: [1], poses: ['point'] }, { at: { kind: 'enter', nth: 2, e: 1 }, say: [2], poses: ['smile'] }] },
  { pg: 'reg', code: (l) => C_LT(l), ms: 0.55,
    spec: (l) => [{ tap: true }, { type: O('oneA', l) }, { press: true }, { tap: true }, { type: O('li', l) }, { enter: true }],
    stops: [{ at: { kind: 'press', e: 1 }, say: [3], poses: ['explain'] }, { at: { kind: 'enter', e: 1 }, say: [4], poses: ['smile'] }] }
] };
const S3_D = { phases: [
  { pg: 'reg', code: (l) => C_FULL(l), ms: 0.55,
    spec: (l) => [{ tap: true }, { press: true }, { tap: true }, { type: O('oneA', l) }, { press: true }, { tap: true }, { type: O('li', l) }, { enter: true }],
    stops: [{ at: 'main', say: [0], poses: ['explain'] }, { at: { kind: 'press', nth: 1, e: 1 }, say: [1], poses: ['point'] }, { at: { kind: 'press', nth: 2, e: 1 }, say: [2], poses: ['point'] }, { at: { kind: 'enter', e: 1 }, say: [3], poses: ['smile'] }] }
] };

// ── S2 · PREDICT «Что будет на странице?»: три раунда (мини-страницы), R1 — разгадка, близнецы ─────────────────────────────────
const S2_MS = 520, S2_SCAN = 200;
function s2Rounds(l) {
  const st = (m, f) => [m, f];
  const nm = O('needName', l), t2 = O('tooShort', l), m2 = O('min2', l), start = O('regStart', l), ali = O('ali', l), one = O('oneA', l);
  const err = { err: true };
  const code2 = HEAD3.concat(['function send(event) {', '  if (nameInp.value === "") {', mset(l, 'needName'), '  } else {', '    event.preventDefault();', thanksM(l), '  }', '}', SUB()]);
  const code3 = HEAD3.concat(FN(['  if (nameInp.value.length < 2) {', mset(l, 'tooShort'), '  } else if (nameInp.value === "") {', mset(l, 'needName'), '  } else {', thanksM(l), '  }']), [SUB()]);
  const code3f = HEAD3.concat(FN(['  if (nameInp.value === "") {', mset(l, 'needName'), '  } else if (nameInp.value.length < 2) {', mset(l, 'tooShort'), '  } else {', thanksM(l), '  }']), [SUB()]);
  return [
    { page: 'reg', code: C_LT(l), spec: SER_EMPTY, a: 1,
      opts: [Object.assign({ a: st(thanksT(l, ''), ''), k: 'kodi' }), { a: st(m2, '') }, Object.assign({ k: 'err' }, err), { a: st(start, ''), k: 'none' }],
      twin: { page: 'reg', code: C_LT(l), spec: [{ tap: true }, { type: ' ' }, { press: true }], a: 2, opts: [{ a: st(thanksT(l, ' '), ' ') }, { a: st(start, ' ') }, { a: st(m2, ' ') }, err] } },
    { page: 'reg', code: code2, spec: SER_EMPTY, a: 2,
      opts: [{ a: st(nm, ''), b: st(nm, ''), k: 'stays' }, { a: st(thanksT(l, ''), ''), b: st(thanksT(l, ''), ''), k: 'thanks' }, { a: st(nm, ''), b: st(start, '') }, Object.assign({ k: 'err2' }, err)],
      twin: { page: 'reg', code: code2, spec: serOne(l, ali), a: 0, opts: [{ a: st(thanksT(l, ali), ali), b: st(thanksT(l, ali), ali) }, { a: st(thanksT(l, ali), ali), b: st(start, '') }, { a: st(nm, ali), b: st(nm, ali) }, err] } },
    { page: 'reg', code: code3, spec: SER_EMPTY, a: 1,
      opts: [{ a: st(nm, ''), k: 'second' }, { a: st(t2, '') }, { a: st(t2, ''), b: st(nm, ''), k: 'both' }, { a: st(thanksT(l, ''), ''), k: 'thanks3' }],
      twin: { page: 'reg', code: code3f, spec: SER_EMPTY, a: 3, opts: [{ a: st(t2, '') }, { a: st(t2, ''), b: st(nm, '') }, { a: st(thanksT(l, ''), '') }, { a: st(nm, '') }] } }
  ];
}

function S2({ p }) {
  const c = C.s2;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const base = useMemo(() => s2Rounds(lang).map((R, i) => Object.assign({}, R, { why: c.rounds[i].why, no: c.rounds[i].no, ri: i, twin: Object.assign({}, R.twin, { why: c.rounds[i].twin.why, ri: i }) })), [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const tw = useTwinQueue(base);
  const RS = tw.q;
  const [r, setR] = useState(solved ? base.length - 1 : 0);
  const R = RS[r];
  const code = R.code;
  const P = PM[R.page];
  const [ans, setAns] = useState(solved ? R.a : null);
  const [msg, setMsg] = useState(null);
  const misses = useRef(0), taps = useRef(0), twins = useRef(0), twinMiss = useRef(0), missR = useRef({}), riddleAns = useRef(null);
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tr = useMemo(() => runSer(code, P, R.spec), [P, code.join('|'), JSON.stringify(R.spec)]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim8(ans != null ? tr : null, r, S2_MS, S2_SCAN, code);
  const [waitNext, setWaitNext] = useState(false);
  const tm = useRef(null), tmSay = useRef(null);
  useEffect(() => () => { clearTimeout(tm.current); clearTimeout(tmSay.current); }, []);
  useEffect(() => {
    if (!waitNext || !spoken || (ans != null && A.fresh)) return;
    setWaitNext(false);
    tm.current = setTimeout(() => { setR((x) => x + 1); setAns(null); }, reduceMotion() ? 200 : 900);
  }, [waitNext, spoken, A.fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const RT = c.rounds[R.ri];
  const hints = [RT.hints[0], RT.hints[1], c.hint3];
  const tap = (i) => {
    if (!canTap || solved || ans != null || waitNext) return;
    const ok = i === R.a;
    taps.current += 1;
    setAns(i);
    const riddle = R.ri === 0 && !R.isTwin;
    if (riddle) riddleAns.current = ok ? 'right' : R.opts[i].k;
    let m;
    if (ok) { sfx('ok', true); setMsg(null); m = R.why || null; } else {
      misses.current += 1; sfx('soft', true);
      missR.current[r] = true; if (R.isTwin) twinMiss.current += 1;
      if (misses.current >= 2) lad.bump();
      const key = R.opts[i].k;
      const no = R.no && R.no[key];
      m = R.isTwin ? joinL(c.twinNo, R.why) : (R.why ? joinL(no || c.twinNo, R.why) : (no || c.twinNo));
      if (!R.isTwin && tw.add(r)) twins.current += 1;
    }
    const lastR = (ok || R.isTwin) && r === RS.length - 1;
    const praise = RT.right;
    const speech = ok ? (m ? joinL(praise, m) : praise) : m;
    const twinAfter = !ok && !R.isTwin && !lastR;
    clearTimeout(tmSay.current);
    tmSay.current = setTimeout(() => {
      if (!ok) setMsg(zwN(m, misses.current));
      if (lastR) {
        put({ done: true });
        const soloN = RS.filter((x, kk) => !x.isTwin && !missR.current[kk]).length;
        const h = { selfSolved: hm.current < 3 && misses.current === 0, helped: hm.current > 0 || misses.current > 0 };
        log({ screenId: 's2', type: 'predict-check', correct: twinMiss.current === 0 && hm.current < 3, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: soloN, riddleAnswer: riddleAns.current });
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
        <KzAsk text={c.ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j28-s3 j29-s2 j29-cellrow j27-s3 j31-s2' + (ans != null ? ' is-ans' : ' is-norun')} left={<>
          <Dots RS={RS} r={r} done={ans != null} />
          <KzCode key={r} lines={codeLines(code, AA)} cls="kz-code-sm j1-js j1-num" />
          {AA ? <Hisob code={code} tr={tr} A={A} P={P} /> : null}
          <div className={'j1-opts j7-opts j14b-opts j28-opts' + (ans != null ? ' is-answered' : '')}>
            {R.opts.map((o, i) => (
              <button key={r + ':' + i} type="button" data-v={'o' + i} disabled={!canTap || ans != null || solved}
                onClick={() => tap(i)}
                className={'j1-opt j7-opt kz-a-drop' + (done && i === R.a ? ' is-ok' : '') + (done && ans === i && i !== R.a ? ' is-bad' : '') + (!done && ans === i ? ' is-chosen' : '')} translate="no">
                <MiniOpt o={o} />
              </button>
            ))}
          </div>
        </>} right={<PageSide8 P={P} A={AA} live={solved ? LIVE_ON : null} />} />
      </Sheet>
    </StageB>
  );
}
