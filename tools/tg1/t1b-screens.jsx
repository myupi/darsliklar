// =============================================================================
// ЭКРАНЫ УРОКА 1, ЧАСТЬ 2 КУРСА «TELEGRAM-БОТ» «Как бот понимает: команды и кнопки» (15.12.2026).
// Решение — docs/resheniya-tg/urok-01/reshenie.md. Бот кружка роботов: правила /start, /help, команда расписания, кнопки
// «Расписание», «Цены», «Адрес» (у «Адреса» правила нет до s6); всё остальное — «не понял».
// =============================================================================

const START_MSGS = () => [{ id: 1, from: 'me', text: '/start', old: true }, { id: 2, from: 'bot', text: SAY.start, old: true }];
const withManzil = (on) => KLUB_RULES.map((r) => (r.k === 'manzil' ? Object.assign({}, r, { off: !on }) : r));
const KLUB_ON = Object.assign({}, KLUB, { rules: withManzil(true) });

// =============================================================================
// H2. КРЮЧОК «УГАДАЙ ОТВЕТ» — «Привет, как дела?» → любой ответ засчитан → бот: «не понял». Загадка «бот понимает любые слова».
// =============================================================================
function H2({ p }) {
  const pick = usePick();
  const c = C.h2;
  const log = useLog();
  const [rec, put] = useRec('h2');
  const solved = !!(rec && rec.done);
  const chat = useChat(KLUB, solved ? START_MSGS().concat([{ id: 3, from: 'me', text: c.msg, old: true }, { id: 4, from: 'bot', text: SAY.none, old: true }]) : START_MSGS());
  const [ans, setAns] = useState(solved ? rec.a : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'think' : 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const choose = (i) => {
    if (!canTap || ans !== null) return;
    setAns(i);
    log({ screenId: 'h2', type: 'hook-guess', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i, guessRight: i === 1 });
    chat.send(c.msg, () => { put({ done: true, a: i }); sayNow(c.say[1], 'think'); }, 700);
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} />
        <div className="kz-scene tg-scene">
          <TgPhone bot={KLUB} msgs={chat.msgs} menu={KLUB_MENU} />
          <div className="tg-side">
            <div className="tg-will"><span>{pick(UI.youWrite)}:</span><b>{pick(c.msg)}</b></div>
            <div className="tg-opts is-col">
              {c.opts.map((o, i) => (
                <button key={i} type="button" data-v={i} className={'kz-btn tg-opt' + (ans === i ? (i === 1 ? ' is-ok' : ' is-pick') : '') + (ans !== null && i === 1 && ans !== 1 ? ' is-right' : '')}
                  disabled={!canTap || ans !== null} onClick={() => choose(i)}>{pick(o)}</button>
              ))}
            </div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S1. ПОКАЗ «КОМАНДЫ» — /help → правило горит → ответ; «Меню» → список; команда расписания из списка.
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const chat = useChat(KLUB, START_MSGS());
  const [rules, setRules] = useState(solved);
  const [hl, setHl] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setRules(true); } },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { wait: 1300 * ms1(), act: () => { setHl('help'); chat.send('/help', null, 500); } },
    { act: () => { setHl('menu'); setMenuOpen(true); sfx('blip', true); } },
    { say: [{ text: c.steps[2], pose: 'point' }] },
    { wait: 900 * ms1(), act: () => setHl('cmd:jadval') },
    { wait: 1300 * ms1(), act: () => { setMenuOpen(false); setHl('jadval'); chat.send(CMD_J, null, 500); } },
    { say: [{ text: c.steps[3], pose: 'smile' }] },
    { act: () => { setHl(null); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const phHl = hl === 'menu' || (hl && hl.indexOf('cmd:') === 0) ? hl : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene tg-scene">
          <TgPhone bot={KLUB} msgs={chat.msgs} menu={KLUB_MENU} menuOpen={menuOpen} hl={phHl} />
          {rules ? <TgRules rules={withManzil(false)} hl={hl} noneSay={UI.noneShort} cls="kz-a-drop" /> : <div className="tg-rules is-void" />}
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. «КАКУЮ КОМАНДУ ОТПРАВИТЬ?» — три раунда; команда уходит в чат, бот отвечает по правилам; верно — ответ того правила.
// =============================================================================
function S2({ p }) {
  const pick = usePick();
  const c = C.s2;
  const R0 = useChatRounds({ id: 's2', type: 'send-command', c, total: c.rounds.length });
  const chat = useChat(KLUB, START_MSGS());
  const R = c.rounds[R0.r];
  const send = (o) => {
    if (!R0.live) return;
    R0.setBusy(true);
    chat.send(o.t, (res) => R0.judge(res.k === R.a, c.no[o.k]));
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.T.msg} err={!!R0.T.msg} />
        <div className="kz-scene tg-scene">
          <TgPhone bot={KLUB} msgs={chat.msgs} />
          <div className="tg-side">
            <RDots n={c.rounds.length} r={R0.r} ok={R0.okR} />
            <div key={R0.r} className="tg-goal kz-a-drop"><span>{pick(UI.goal)}</span><b>{pick(R.q)}</b></div>
            <div className="tg-chips" translate="no">
              {R.opts.map((o) => (
                <button key={R0.r + o.k} type="button" data-v={o.k} className="tg-chip" disabled={!R0.live} onClick={() => send(o)}>{typeof o.t === 'object' ? pick(o.t) : o.t}</button>
              ))}
            </div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОКАЗ «КНОПКИ» — кнопки вместо клавиатуры; «Цены» → слово в чат → ответ; кнопки под сообщением; кнопка тоже по правилу.
// =============================================================================
const S3_BOT = Object.assign({}, KLUB, { rules: withManzil(false).concat([{ k: 'ha', on: L3('Ha', 'Да', 'Yes'), say: SAY.ha, short: L3('«Ajoyib!»', '«Отлично!»', '“Great!”') }]) });
const S3_BTNS = [{ k: 'ha', label: L3('Ha', 'Да', 'Yes') }, { k: 'later', label: L3('Keyinroq', 'Позже', 'Later') }];
function S3({ p }) {
  const c = C.s3;
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const chat = useChat(S3_BOT, START_MSGS());
  const msgsRef = useRef(chat.msgs);
  msgsRef.current = chat.msgs;
  const [kb, setKb] = useState(solved);
  const [hl, setHl] = useState(null);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  useEffect(() => { if (!solved) { const t = setTimeout(() => { sfx('pop', true); setKb(true); setHl('kb'); }, reduceMotion() ? 50 : 900); return () => clearTimeout(t); } return undefined; }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 400 * ms1(), act: () => { setKb(true); setHl('kb:narx'); } },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { wait: 200 * ms1(), act: () => { setHl('narx'); chat.send(KB_N, null, 500); } },
    { wait: 1400 * ms1(), act: () => { setHl(null); chat.push({ from: 'bot', text: SAY.ask, btns: S3_BTNS }); sfx('pop', true); } },
    { say: [{ text: c.steps[2], pose: 'point' }] },
    { wait: 300 * ms1(), act: () => setHl('btn:ha') },
    { wait: 900 * ms1(), act: () => { const m = lastBtnMsg(msgsRef.current); setHl('ha'); if (m) chat.press(m.id, S3_BTNS[0].label, null, 500); } },
    { say: [{ text: c.steps[3], pose: 'smile' }] },
    { act: () => { setHl(null); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const phHl = hl && (hl === 'kb' || hl.indexOf('kb:') === 0 || hl.indexOf('btn:') === 0) ? hl : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene tg-scene">
          <TgPhone bot={S3_BOT} msgs={chat.msgs} kb={kb ? KLUB_KB : null} menu={KLUB_MENU} hl={phHl} />
          <TgRules rules={S3_BOT.rules} hl={hl} noneSay={UI.noneShort} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. «ПОЛУЧИ НУЖНЫЙ ОТВЕТ» — кнопки и «Меню»; верно — ответ нужного правила; «Адрес» — правила нет (мост к S6).
// =============================================================================
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const R = c.rounds;
  const R0 = useChatRounds({ id: 's4', type: 'tap-button', c, total: R.length, hints: null });
  const [lv, setLv] = useState(0);
  const chat = useChat(KLUB, START_MSGS());
  const [menuOpen, setMenuOpen] = useState(false);
  const cur = R[R0.r];
  const hints = [c.hints[0], c.hints[1], cur.h3];
  useEffect(() => { setLv(0); }, [R0.r]);
  const go = (text) => {
    if (!R0.live) return;
    R0.setBusy(true); setMenuOpen(false);
    chat.send(text, (res) => {
      const ok = res.k === cur.a;
      if (!ok) setLv((x) => Math.min(3, x + 1));
      R0.judge(ok, c.no[res.k] || c.no.none);
    });
  };
  const hintNow = R0.T.msg || (lv >= 2 ? hints[Math.min(lv, 3) - 1] : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={hints[Math.min(lv, 2)]} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : hintNow} err={!!R0.T.msg} />
        <div className="kz-scene tg-scene">
          <TgPhone bot={KLUB} msgs={chat.msgs} kb={KLUB_KB} onKb={R0.live ? (b) => go(b.label) : null}
            menu={KLUB_MENU} menuOpen={menuOpen} onMenu={R0.live ? () => { sfx('tap', true); setMenuOpen((x) => !x); } : null}
            onCmd={R0.live ? (cm) => go(cm.cmd) : null} />
          <div className="tg-side">
            <RDots n={R.length} r={R0.r} ok={R0.okR} />
            <div key={R0.r} className="tg-goal kz-a-drop"><span>{pick(UI.goal)}</span><b>{pick(cur.q)}</b></div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. «УГАДАЙ ОТВЕТ ПО ПРАВИЛАМ» — три раунда; верно — сообщение уходит, бот отвечает тем же.
// =============================================================================
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const R0 = useChatRounds({ id: 's5', type: 'predict-reply', c, total: c.rounds.length });
  const R = c.rounds[R0.r];
  const [bad, setBad] = useState(null);
  const choose = (i) => {
    if (!R0.live) return;
    if (i !== R.a) { setBad(i); setTimeout(() => setBad(null), 600); R0.judge(false, R.no[i]); return; }
    R0.judge(true);
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.T.msg} err={!!R0.T.msg} />
        <div className="kz-scene tg-scene is-pred">
          <TgRules rules={withManzil(false)} noneSay={UI.noneShort} cls="is-small" />
          <div className="tg-side">
            <RDots n={c.rounds.length} r={R0.r} ok={R0.okR} />
            <div key={R0.r} className="tg-will kz-a-drop"><span>{pick(UI.youWrite)}:</span><b translate="no">{typeof R.msg === 'object' ? pick(R.msg) : R.msg}</b></div>
            <div className="tg-bopts">
              {R.opts.map((o, i) => (
                <button key={R0.r + '-' + i} type="button" data-v={i} className={'tg-bopt' + (bad === i ? ' is-bad' : '') + (R0.okR && i === R.a ? ' is-ok' : '')}
                  disabled={!R0.live} onClick={() => choose(i)}><TgText t={o} /></button>
              ))}
            </div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. «ПОЧИНИ КНОПКУ «АДРЕС»» — нажать (не понял) → выбрать правило → нажать снова (адрес).
// =============================================================================
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [phase, setPhase] = useState(solved ? 3 : 0);
  const [bad, setBad] = useState(null);
  const T = useActTask(null);
  const bot = phase >= 2 ? KLUB_ON : KLUB;
  const chat = useChat(bot, solved ? START_MSGS().concat([{ id: 3, from: 'me', text: KB_M, old: true }, { id: 4, from: 'bot', text: SAY.manzil, old: true }]) : START_MSGS());
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const onKb = (b) => {
    if (!canTap || solved) return;
    if (phase === 0) {
      if (b.k !== 'manzil') { T.miss(c.noKb, sayNow); return; }
      T.setMsg(null); setPhase(-1);
      chat.send(b.label, () => { T.setMsg(null); setPhase(1); sayNow(c.say[1], 'think'); });
      return;
    }
    if (phase === 2) {
      if (b.k !== 'manzil') { T.miss(c.noKb, sayNow); return; }
      T.setMsg(null); setPhase(-2);
      chat.send(b.label, () => {
        T.setMsg(null); setPhase(3); put({ done: true }); sfx('ok', true);
        log(logOf(T, 's6', 'fix-button'));
        sayNow(c.right, 'cheer');
      });
    }
  };
  const pickRule = (o) => {
    if (phase !== 1) return;
    if (o.k !== 'ok') { setBad(o.k); setTimeout(() => setBad(null), 600); T.miss(c.no[o.k], sayNow); return; }
    T.hit(); sfx('pop', true); T.setMsg(null); setPhase(2);
    sayNow(c.say[2], 'smile');
  };
  const ask = solved || phase === 3 ? c.askDone : phase === 1 ? c.ask1 : phase >= 2 || phase === -2 ? c.ask2 : c.ask0;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={ask} hint={solved ? null : T.msg} err={!!T.msg} />
        <div className="kz-scene tg-scene">
          <TgPhone bot={bot} msgs={chat.msgs} kb={KLUB_KB} onKb={canTap && (phase === 0 || phase === 2) ? onKb : null}
            hl={phase === 0 || phase === 2 ? 'kb:manzil' : null} />
          <div className="tg-side">
            {phase === 1 ? (
              <div className="tg-ropts">
                {c.opts.map((o) => (
                  <button key={o.k} type="button" data-v={o.k} className={'tg-ropt' + (bad === o.k ? ' is-bad' : '')} disabled={!canTap} onClick={() => pickRule(o)}>
                    <span className="tg-r-if">{pick(UI.ifL)}</span><code className="tg-r-on">{pick(o.on)}</code><span className="tg-r-ar" aria-hidden="true" /><span className="tg-r-say">{pick(o.say)}</span>
                  </button>
                ))}
              </div>
            ) : (
              <TgRules rules={withManzil(phase >= 2 || solved)} born={phase === 2 ? 'manzil' : null} hl={phase === 3 && !solved ? 'manzil' : null} ghost={phase < 1 && phase !== -2} noneSay={UI.noneShort} />
            )}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. «ВЕРНО ИЛИ НЕТ» — четыре утверждения; промах — причина, раунд повторяется.
// =============================================================================
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? c.rounds.length - 1 : 0);
  const [okK, setOkK] = useState(solved ? 'done' : null);
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const first = useRef([]);
  const misses = useRef(0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right[3] : c.say, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const R = c.rounds[r];
  const tap = (k) => {
    if (!canTap || solved || okK) return;
    if (first.current[r] === undefined) first.current[r] = k === R.a;
    if (k !== R.a) {
      misses.current += 1; setBad(k); sfx('soft', true); setTimeout(() => setBad(null), 600);
      const m = zwN(R.no, misses.current); setMsg(m); sayNow(m, 'think');
      return;
    }
    sfx('ok', true); setOkK(k); setMsg(null);
    if (r === c.rounds.length - 1) {
      put({ done: true });
      const fr = first.current.filter(Boolean).length;
      log({ screenId: 's7', type: 'true-false', correct: fr === c.rounds.length, firstTry: misses.current === 0, attempts: c.rounds.length + misses.current, hints: 0, depth: 0, score: fr, max: c.rounds.length });
      sayNow(c.right[3], 'cheer');
      return;
    }
    sayNow(c.right[r % 3], 'smile');
    tm.current = setTimeout(() => { setR((x) => x + 1); setOkK(null); }, reduceMotion() ? 300 : 1300);
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} hint={solved ? null : msg} err={!!msg} />
        <div className="kz-scene tg-quiz">
          <RDots n={c.rounds.length} r={r} ok={okK} />
          <div key={r} className="tg-task kz-a-drop">{pick(R.q)}</div>
          <div className="tg-qb">
            {['t', 'f'].map((k) => (
              <button key={k} type="button" data-v={k} className={'tg-qk is-tf' + (okK === k || (solved && k === R.a) ? ' is-ok' : '') + (bad === k ? ' is-bad' : '')}
                disabled={!canTap || solved || !!okK} onClick={() => tap(k)}>
                <b>{pick(k === 't' ? UI.truthy : UI.falsy)}</b>
              </button>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E2. ВЫВОД — разгадка «бот понимает только своё»; правила клуба целиком, плашки, следующий урок.
// =============================================================================
const E2_ROLES = [['rule', '#FA4F28'], ['cmd', '#3390EC'], ['btn', '#7B5CD6'], ['next', '#12A150']];
const E2_HL = { rule: 'none', cmd: 'help', btn: 'manzil' };
function E2({ p }) {
  const pick = usePick();
  const c = C.e2;
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === 0 ? 'sorry' : i === c.say.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="tg-sheet">
        <div className="kz-scene tg-end">
          <TgRules rules={withManzil(true)} hl={E2_HL[curK] || null} noneSay={UI.noneShort} />
          <div className="kz-roles tg-roles">
            {E2_ROLES.map(([k, col]) => (
              <span key={k} className={'kz-role' + (curK === k ? ' is-on' : '')} style={{ '--c': col, '--tc': col }}>
                <i aria-hidden="true" />{pick(c.roles[k])}
              </span>
            ))}
          </div>
          <div className="kz-next"><Icon name="doc" size={18} /><span>{pick(UI.nextLesson)}: <b>{pick(UI.next)}</b></span></div>
        </div>
      </Sheet>
    </StageB>
  );
}

const SCREENS = [
  { id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's1', code: 'SHOW', Comp: S1 },
  { id: 's2', code: 'LEVEL-1', Comp: S2 },
  { id: 's3', code: 'SHOW', Comp: S3 },
  { id: 's4', code: 'LEVEL-1', Comp: S4 },
  { id: 's5', code: 'LEVEL-2', Comp: S5 },
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'CHECK', Comp: S7 },
  { id: 'e2', code: 'ACHIEVEMENT', Comp: E2 }
];
