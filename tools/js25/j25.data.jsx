// =============================================================================
// УРОК 40 «Мини-игры со случайностью» — экраны H2, S1, S2 (решение docs/resheniya-js/urok-40: 03 > 02 разд. 5 > 4 > 3 > 01).
// Общее — j25.helpers.jsx (NameStrip, sampleStr), движок — слои dom…dom10. S3–S5 — j25.data2.jsx, S6, S7, E2 и реестр — j25.data3.jsx.
// =============================================================================
const MiniOpt = ({ o }) => {
  const pick = usePick();
  return o.r ? <span className="j25-rng" translate="no">{pick(o.r)}</span> : <MiniList o={o} />;
};
const logsOf = (...xs) => ({ logs: xs.map((t) => (t === 'ERR' ? { err: 'S' } : t === 'ERRR' ? { err: 'R' } : { t })) });
const rn = (x) => ({ r: lit(x) });
const rg = (u, r, e) => ({ r: L3(u, r, e) });
const withK = (key, o) => Object.assign({ k: key }, o);
const q40 = (x) => '"' + x + '"';
const HN = (l, n) => ['h1', 'h2', 'h3', 'h4'].slice(0, n).map((k) => O(k, l));
const heroArr = (l, n, nm) => 'let ' + (nm || 'heroes') + ' = [' + HN(l, n).map(q40).join(', ') + '];';
const colArr = (cols) => 'let colors = [' + cols.map(q40).join(', ') + '];';
const COL3 = ['tomato', 'gold', 'teal'], COL4 = ['tomato', 'gold', 'teal', 'orchid'];
// Сто прогонов кода, где задана коробка v: массив значений (текстом) или null, если случилась ошибка.
const valsOf = (pre, expr, n, s0) => { const x = sampleStr(pre.concat(['let v = ' + expr + ';']), n || SHOW_N, s0 || 5); return x.vals || null; };

// ── H2 · «Как у кубика?»: угадай (любой ответ засчитывается), потом запуск, где выпал undefined ───────────────────────────────────────────
function H2({ p }) {
  const c = C.h2;
  const log = useLog();
  const lang = useLang();
  const PM = useLessonPages();
  const P = PM.blank;
  const [rec, put] = useRec('h2');
  const solved = !!(rec && rec.done);
  const [ch, setCh] = useState(solved ? rec.i : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'wonder' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const code = useMemo(() => [heroArr(lang, 3), 'let i = Math.floor(Math.random() * heroes.length) + 1;', 'console.log(heroes[i]);'], [lang]);
  const tr = useMemo(() => runSer(code, P, [], H2_SEED), [P, code]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim10(ch != null ? tr : null, 0, 520, 160, code);
  const U = (n, l) => HN(l, n);
  const opts = [rg(U(3, 'uz')[0] + ', ' + U(3, 'uz')[1] + ' yoki ' + U(3, 'uz')[2], U(3, 'ru')[0] + ', ' + U(3, 'ru')[1] + ' или ' + U(3, 'ru')[2], U(3, 'en')[0] + ', ' + U(3, 'en')[1] + ' or ' + U(3, 'en')[2]),
    rg(U(3, 'uz')[1] + ', ' + U(3, 'uz')[2] + ' yoki undefined', U(3, 'ru')[1] + ', ' + U(3, 'ru')[2] + ' или undefined', U(3, 'en')[1] + ', ' + U(3, 'en')[2] + ' or undefined'),
    rg('doim ' + U(1, 'uz')[0], 'всегда ' + U(1, 'ru')[0], 'always ' + U(1, 'en')[0]), logsOf('ERRR')];
  const RIGHT = 1;
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const tap = (i) => {
    if (!canTap || ch != null) return;
    sfx(i === RIGHT ? 'ok' : 'pop', true); setCh(i);
    log({ screenId: 'h2', type: 'hook-guess', correct: i === RIGHT, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i });
    sayNow(i === RIGHT ? c.right : c.wrong, i === RIGHT ? 'smile' : 'wonder');
    tm.current = setTimeout(() => { put({ done: true, i }); sayNow(c.say[1], 'wonder'); }, domMs2(tr, 520, 160) + 700);
  };
  const on = ch != null;
  const AA = on ? A : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} />
        <Scene cls={'j33-h2 j32-s3 j29-h2 j25-h2' + (on ? ' is-on' : ' is-norun')} left={<>
          <KzCode lines={codeLines(code, AA)} cls="kz-code-sm j1-js j1-num" />
          {on ? <Hisob code={code} tr={tr} A={A} /> : null}
          <div className={'j1-opts j7-opts j14b-opts j28-opts' + (on ? ' is-answered' : '')}>
            {opts.map((o, i) => (
              <button key={i} type="button" data-v={'o' + i} disabled={!canTap || on} onClick={() => tap(i)}
                className={'j1-opt j7-opt kz-a-drop' + (on && i === RIGHT ? ' is-ok' : '') + (ch === i && i !== RIGHT ? ' is-bad' : '')} translate="no">
                <MiniOpt o={o} />
              </button>
            ))}
          </div>
        </>} right={<PageSide10 P={P} A={AA} />} />
      </Sheet>
    </StageB>
  );
}
const H2_SEED = 2;

// ── S1 · показ: + 1 (undefined), без него, push и «3» руками, push и length; после каждого запуска — полоса «100 marta» ─────────────────
const S1_RUNS = [
  { n: 3, add: false, plus: true, hand: false },
  { n: 3, add: false, plus: false, hand: false },
  { n: 3, add: true, plus: false, hand: true },
  { n: 3, add: true, plus: false, hand: false }
];
const s1Code = (l, r) => {
  const R = S1_RUNS[r];
  const mul = R.hand ? '3' : 'heroes.length';
  return [heroArr(l, 3)].concat(R.add ? ['heroes.push(' + q40(O('h4', l)) + ');'] : [], ['let i = Math.floor(Math.random() * ' + mul + ')' + (R.plus ? ' + 1' : '') + ';', 'console.log(heroes[i]);']);
};
const S1_SEEDS = [2, 1, 1, 4];
const S1_D = { noHtml: true,
  strips: (l) => S1_RUNS.map((R, r) => { const cd = s1Code(l, r); return { vals: valsOf(cd.slice(0, -1), 'heroes[i]', SHOW_N, 5), names: HN(l, R.add ? 4 : 3) }; }),
  phases: S1_RUNS.map((R, r) => ({ pg: 'blank', seed: S1_SEEDS[r], code: (l) => s1Code(l, r), ms: 0.5, stops: [{ at: 'end', say: [r], poses: [['wonder', 'point', 'explain', 'smile'][r]] }] })) };

// ── S2 · PREDICT «Что выпадет?»: три раунда, карточки-наборы, близнецы; после ответа — полоса «100 marta» ───────────────────────────────
const S2_MS = 520, S2_SCAN = 200;
function s2Rounds(l) {
  const lg = (cd, i) => 'console.log(' + cd + ');';
  const tp = (nm, expr) => ({ page: 'blank', code: [colArr(nm), 'console.log(' + expr + ');'], smp: [colArr(nm), 'let v = ' + expr + ';'], names: nm, tint: true });
  const R = (t, a, opts, twin) => Object.assign({ page: 'blank', a: a, opts: opts }, t, { twin: Object.assign({ page: 'blank' }, twin.t, { a: twin.a, opts: twin.opts }) });
  const g = HN(l, 1)[0];
  const ch = (o) => ({ page: 'blank', code: o.code, smp: o.smp, names: o.names });
  const gold = q40(O('gold', l)), plain = q40(O('plain', l));
  const chance = (p) => { const nm = [O('gold', l), O('plain', l)]; return { page: 'blank', code: ['if (Math.random() < ' + p + ') {', '  console.log(' + gold + ');', '} else {', '  console.log(' + plain + ');', '}'], smp: ['let v;', 'if (Math.random() < ' + p + ') { v = ' + gold + '; } else { v = ' + plain + '; }'], names: nm }; };
  const E = logsOf('ERRR');
  return [
    R(tp(COL3, 'colors[Math.floor(Math.random() * 4)]'), 1,
      [withK('only', rg('faqat uchta rang', 'только три цвета', 'only three colors')), rg('uchta rang yoki undefined', 'три цвета или undefined', 'three colors or undefined'), withK('four', rg("to'rtta rang", 'четыре цвета', 'four colors')), withK('err', E)],
      { t: tp(['tomato', 'gold'], 'colors[Math.floor(Math.random() * 3)]'), a: 1, opts: [rg('faqat ikkita rang', 'только два цвета', 'only two colors'), rg('ikkita rang yoki undefined', 'два цвета или undefined', 'two colors or undefined'), rg('uchta rang', 'три цвета', 'three colors'), E] }),
    R(tp(COL3, 'colors[Math.random() * colors.length]'), 1,
      [withK('any', rg('istalgan rang', 'любой цвет', 'any color')), rg('doim undefined', 'всегда undefined', 'always undefined'), withK('err', E), withK('first', rg('birinchi rang', 'первый цвет', 'the first color'))],
      { t: tp(COL3, 'colors[1.5]'), a: 0, opts: [rg('doim undefined', 'всегда undefined', 'always undefined'), rn('gold'), rn('teal'), E] }),
    R(chance('0.1'), 0,
      [rg("taxminan o'nta", 'примерно десять', 'about ten'), withK('exact', rg("roppa-rosa o'nta", 'ровно десять', 'exactly ten')), withK('many', rg("taxminan to'qsonta", 'примерно девяносто', 'about ninety')), withK('none', rg('birorta ham', 'ни одного', 'none'))],
      { t: chance('0.5'), a: 0, opts: [rg('taxminan ellikta', 'примерно пятьдесят', 'about fifty'), rg("taxminan o'nta", 'примерно десять', 'about ten'), rg("taxminan to'qsonta", 'примерно девяносто', 'about ninety'), rg('birorta ham', 'ни одного', 'none')] })
  ];
}
function S2({ p }) {
  const pick = usePick();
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
  const misses = useRef(0), taps = useRef(0), twins = useRef(0), twinMiss = useRef(0), missR = useRef({});
  const lad = useKzLadder(!solved);
  const hm = useHelpMax(lad);
  useEffect(() => { lad.clear(); setMsg(null); }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tr = useMemo(() => runSer(code, P, []), [P, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const sv = useMemo(() => { const x = sampleStr(R.smp, SHOW_N, 5); return x.vals || null; }, [R.smp.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useDomAnim10(ans != null ? tr : null, r, S2_MS, S2_SCAN, code);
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
    let m;
    if (ok) { sfx('ok', true); setMsg(null); m = R.why || null; } else {
      misses.current += 1; sfx('soft', true);
      missR.current[r] = true; if (R.isTwin) twinMiss.current += 1;
      if (misses.current >= 2) lad.bump();
      const no = R.no && R.no[R.opts[i].k];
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
        log({ screenId: 's2', type: 'predict-pick', correct: twinMiss.current === 0 && hm.current < 3, firstTry: misses.current === 0, attempts: taps.current, hints: lad.asked.current, depth: hm.current, selfSolved: h.selfSolved, helped: h.helped, solved: solvedOf(h), rounds: base.length, twins: twins.current, twinMisses: twinMiss.current, solo: soloN });
        sayNow(joinL(speech, c.ok), ok ? 'cheer' : 'smile');
        return;
      }
      sayNow(speech, ok ? 'smile' : 'think');
      if (twinAfter) say(jssUi('twinNext'), 'explain');
      setWaitNext(true);
    }, domMs2(tr, S2_MS, S2_SCAN));
  };
  const done = ans != null && !A.fresh;
  const AA = ans != null ? A : null;
  const ask = RT.ask || c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (hintAt(Math.min(3, lad.lv + 1), hints) || ask)} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={ask} hint={solved ? null : (msg || zwN(hintAt(lad.lv, hints), r))} err={!!msg} />
        <Scene cls={'j28-s3 j29-s2 j29-cellrow j27-s3 j32-s3 j33-s1 j25-s2' + (ans != null ? ' is-ans' : ' is-norun')} left={<>
          <Dots RS={RS} r={r} done={ans != null} />
          <KzCode key={r} lines={codeLines(code, AA)} cls="kz-code-sm j1-js j1-num" />
          {AA ? <Hisob code={code} tr={tr} A={A} /> : null}
          {(done || solved) && sv ? <NameStrip vals={sv} names={R.names} tint={R.tint} /> : null}
          <div className={'j1-opts j7-opts j14b-opts j28-opts' + (ans != null ? ' is-answered' : '')}>
            {R.opts.map((o, i) => (
              <button key={r + ':' + i} type="button" data-v={'o' + i} disabled={!canTap || ans != null || solved}
                onClick={() => tap(i)}
                className={'j1-opt j7-opt kz-a-drop' + (done && i === R.a ? ' is-ok' : '') + (done && ans === i && i !== R.a ? ' is-bad' : '') + (!done && ans === i ? ' is-chosen' : '')} translate="no">
                <MiniOpt o={o} />
              </button>
            ))}
          </div>
        </>} right={<PageSide10 P={P} A={AA} />} />
      </Sheet>
    </StageB>
  );
}
