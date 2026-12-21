// =============================================================================
// ЭКРАНЫ УРОКА 1, ЧАСТЬ 1 КУРСА «TELEGRAM-БОТ» «Что такое бот и какие боты бывают» (15.12.2026).
// Решение — docs/resheniya-tg/urok-01/reshenie.md. Кода нет: Telegram — симулятор (tg-kit.jsx), бот показан карточкой правил.
// =============================================================================

const QUIZ_MENU = [{ k: 'start', cmd: '/start', desc: L3('Viktorinani boshlash', 'Начать викторину', 'Start the quiz') }];

// =============================================================================
// S1. КРЮЧОК — ночь, 03:00: ученик жмёт START, бот мгновенно присылает вопрос; ответ — тоже мгновенно. Загадка «за ботом сидит человек».
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const pick = usePick();
  const init = solved ? [
    { id: 1, from: 'me', text: '/start', old: true },
    { id: 2, from: 'bot', text: QUIZ.rules[0].say, btns: QUIZ.rules[0].btns, used: true, old: true },
    { id: 3, from: 'bot', text: QUIZ.rules[1].say, old: true }
  ] : [];
  const chat = useChat(QUIZ, init);
  const [phase, setPhase] = useState(solved ? 2 : 0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[2] : c.say[0], pose: solved ? 'think' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const onStart = () => {
    if (!canTap || phase !== 0) return;
    setPhase(1);
    chat.send('/start', () => sayNow(c.say[1], 'smile'), 420);
  };
  const onBtn = (k, m) => {
    if (phase !== 1) return;
    const b = m.btns.find((x) => x.k === k);
    setPhase(2);
    chat.press(m.id, b.label, () => {
      put({ done: true });
      log({ screenId: 's1', type: 'hook-bot', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: k });
      sayNow(c.say[2], 'think');
    }, 420);
  };
  const ask = solved || phase === 2 ? c.askDone : phase === 1 ? c.ask2 : c.ask;
  void pick;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={ask} />
        <div className="kz-scene tg-scene is-one">
          <TgPhone bot={QUIZ} time="20:30" cls="is-night" msgs={chat.msgs} start={phase === 0 && !solved} onStart={canTap ? onStart : null}
            hl={phase === 0 && canTap ? 'start' : null} onBtn={phase === 1 ? onBtn : null} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «БОТ — ПРОГРАММА С ПРАВИЛАМИ» — рядом с чатом карточка правил; START → строка горит → ответ; «Юпитер» → своя строка.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const done0 = [
    { id: 1, from: 'me', text: '/start', old: true },
    { id: 2, from: 'bot', text: QUIZ.rules[0].say, btns: QUIZ.rules[0].btns, used: true, old: true },
    { id: 3, from: 'bot', text: QUIZ.rules[1].say, old: true }
  ];
  const chat = useChat(QUIZ, solved ? done0 : []);
  const msgsRef = useRef(chat.msgs);
  msgsRef.current = chat.msgs;
  const [rules, setRules] = useState(solved);
  const [hl, setHl] = useState(null);
  const [night, setNight] = useState(false);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setRules(true); } },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { wait: 1300 * ms1(), act: () => { setHl('start'); chat.send('/start', null, 500); } },
    { wait: 1300 * ms1(), act: () => { const m = lastBtnMsg(msgsRef.current); setHl('jup'); if (m) chat.press(m.id, QUIZ.rules[1].on, null, 500); } },
    { say: [{ text: c.steps[2], pose: 'point' }] },
    { act: () => { setHl(null); setNight(true); } },
    { say: [{ text: c.steps[3], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene tg-scene">
          <TgPhone bot={QUIZ} time={night || solved ? '20:30' : '16:20'} cls={night || solved ? 'is-night is-glow' : ''} msgs={chat.msgs} start={!chat.msgs.length} hl={hl === 'start' && !chat.msgs.length ? 'start' : hl === 'jup' ? 'btn:jup' : null} />
          {rules ? <TgRules rules={QUIZ.rules} hl={hl} cls="kz-a-drop" /> : <div className="tg-rules is-void" />}
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПРЕДСКАЗАНИЕ «ТРОЕ СРАЗУ» — любой ответ засчитан; потом ответ приходит во все три чата в один миг. Журнал — по ответу.
// =============================================================================
const S3_WHO = ['madina', 'sardor', 'lola'];
function S3({ p }) {
  const pick = usePick();
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [ans, setAns] = useState(solved ? rec.a : null);
  const [got, setGot] = useState(solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? (rec.a === 0 ? c.right : c.no[rec.a]) : c.say, pose: solved ? 'smile' : 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const choose = (i) => {
    if (!canTap || ans !== null) return;
    sfx('tap', true); setAns(i);
    log({ screenId: 's3', type: 'predict-many', correct: i === 0, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i });
    tm.current = setTimeout(() => {
      sfx('pop', true); setGot(true); put({ done: true, a: i });
      sayNow(i === 0 ? c.right : c.no[i], i === 0 ? 'cheer' : 'explain');
    }, reduceMotion() ? 100 : 800);
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={got ? c.askDone : c.ask} />
        <div className="kz-scene tg-col">
          <div className="tg-minis">
            {S3_WHO.map((w) => (
              <TgMini key={w} who={Object.assign({}, WHO[w], { sub: UI.writesTo })} cls={got ? 'is-got' : ''} msgs={[
                { from: 'me', text: '/start', t: '16:20' }
              ].concat(got ? [{ from: 'bot', text: QUIZ.rules[0].say, t: '16:20', born: !solved }] : [])} />
            ))}
          </div>
          {got ? <div className="tg-sec kz-a-drop">{pick(UI.oneSec)}</div> : null}
          <div className="tg-opts">
            {c.opts.map((o, i) => (
              <button key={i} type="button" data-v={i} className={'kz-btn tg-opt' + (ans === i ? (i === 0 ? ' is-ok' : ' is-pick') : '') + (got && i === 0 && ans !== 0 ? ' is-right' : '')}
                disabled={!canTap || ans !== null} onClick={() => choose(i)}>{pick(o)}</button>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОКАЗ «ПРИМЕТЫ БОТА» — «бот» под именем → профиль: username на bot → START → «Меню».
// =============================================================================
function S4({ p }) {
  const c = C.s4;
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const chat = useChat(QUIZ, solved ? [{ id: 1, from: 'me', text: '/start', old: true }, { id: 2, from: 'bot', text: QUIZ.rules[0].say, btns: QUIZ.rules[0].btns, old: true }] : []);
  const [hl, setHl] = useState(solved ? null : 'sub');
  const [prof, setProf] = useState(false);
  const [started, setStarted] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 300 * ms1(), act: () => { sfx('blip', true); setProf(true); setHl('uname'); } },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { wait: 300 * ms1(), act: () => { setProf(false); setHl('start'); } },
    { say: [{ text: c.steps[2], pose: 'point' }] },
    { wait: 900 * ms1(), act: () => { setStarted(true); setHl(null); chat.send('/start', null, 400); } },
    { wait: 300 * ms1(), act: () => setHl('menu') },
    { say: [{ text: c.steps[3], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene tg-scene is-one">
          <TgPhone bot={QUIZ} time="16:20" msgs={chat.msgs} start={!started} menu={started ? QUIZ_MENU : null} hl={hl} profile={prof} />
        </div>
      </Sheet>
    </StageB>
  );
}

const TgPersonIco = () => <svg viewBox="0 0 40 40" className="tg-kico" aria-hidden="true"><circle cx="20" cy="14" r="7" fill="#FFD9C9" stroke="#1F2433" strokeWidth="2" /><path d="M7 35c1.5-8 7-12 13-12s11.5 4 13 12" fill="#FFE7DF" stroke="#1F2433" strokeWidth="2" strokeLinejoin="round" /></svg>;
const TgBotIco = () => <svg viewBox="0 0 40 40" className="tg-kico" aria-hidden="true"><line x1="20" y1="5" x2="20" y2="10" stroke="#1F2433" strokeWidth="2" strokeLinecap="round" /><circle cx="20" cy="5" r="2.4" fill="#FA4F28" /><rect x="8" y="10" width="24" height="20" rx="6" fill="#DCEBFF" stroke="#1F2433" strokeWidth="2" /><circle cx="15" cy="20" r="2.6" fill="#1F2433" /><circle cx="25" cy="20" r="2.6" fill="#1F2433" /><path d="M15 26h10" stroke="#1F2433" strokeWidth="2" strokeLinecap="round" /></svg>;

// =============================================================================
// S5. «БОТ ИЛИ ЧЕЛОВЕК?» — четыре чата; две кнопки.
// =============================================================================
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const R0 = useRounds({ id: 's5', type: 'bot-or-person', c, total: c.rounds.length, getNo: (r) => c.rounds[r].no });
  const R = c.rounds[R0.r];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.msg} err={!!R0.msg} />
        <div className="kz-scene tg-quiz">
          <RoundDots n={c.rounds.length} r={R0.r} ok={R0.okK} />
          <TgMini key={R0.r} who={WHO[R.who]} msgs={R.msgs} cls="is-big kz-a-drop" />
          <div className="tg-qb">
            {['bot', 'person'].map((k) => (
              <button key={k} type="button" data-v={k} className={'tg-qk' + (R0.okK === k || (R0.solved && k === R.a) ? ' is-ok' : '') + (R0.bad === k ? ' is-bad' : '')}
                disabled={!R0.canTap || R0.solved || !!R0.okK} onClick={() => R0.tap(k, R.a)}>
                {k === 'bot' ? <TgBotIco /> : <TgPersonIco />}<b>{pick(k === 'bot' ? UI.bot : UI.person)}</b>
              </button>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// Карточка вида бота: значок, имя, «ты → бот».
function KindCard({ k, mini, cls, onClick, disabled, dv }) {
  const pick = usePick();
  const K = KINDS[k];
  const inner = (
    <>
      <span className="tg-kind-i" style={{ '--kc': K.col }}>{K.ico}</span>
      <b className="tg-kind-n">{pick(K.name)}</b>
      {mini ? null : (
        <span className="tg-kind-ex">
          <span className="tg-kx is-me">{pick(K.you)}</span>
          <i className="tg-kx-ar" aria-hidden="true" />
          <span className="tg-kx is-bot">{pick(K.gets)}</span>
        </span>
      )}
    </>
  );
  return onClick
    ? <button type="button" data-v={dv || k} className={'tg-kind is-tap' + (cls ? ' ' + cls : '')} disabled={disabled} onClick={onClick}>{inner}</button>
    : <div className={'tg-kind' + (cls ? ' ' + cls : '')}>{inner}</div>;
}
const KIND_ORDER = ['quiz', 'conv', 'stik', 'qr', 'eng', 'ai'];

// =============================================================================
// S6. ПОКАЗ «КАКИЕ БЫВАЮТ БОТЫ» — шесть карточек, по две под реплику.
// =============================================================================
function S6({ p }) {
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [n, setN] = useState(solved ? 6 : 0);
  const [hl, setHl] = useState(-1);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const show = (k) => () => { sfx('pop', true); setN(k); setHl(k - 2); };
  useEffect(() => { if (!solved) { const t = setTimeout(show(2), reduceMotion() ? 50 : 500); return () => clearTimeout(t); } return undefined; }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 200 * ms1(), act: show(4) },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { wait: 200 * ms1(), act: show(6) },
    { say: [{ text: c.steps[2], pose: 'smile' }] },
    { act: () => { setHl(-1); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene tg-kinds">
          {KIND_ORDER.map((k, i) => (i < n
            ? <KindCard key={k} k={k} cls={'kz-a-drop' + (i === hl || i === hl + 1 ? ' is-hl' : '')} />
            : <div key={k} className="tg-kind is-void" />))}
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. «КАКОЙ БОТ НУЖЕН?» — четыре дела, по три бота на выбор.
// =============================================================================
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const R0 = useRounds({ id: 's7', type: 'pick-bot', c, total: c.rounds.length, getNo: (r, k) => c.no[k] });
  const R = c.rounds[R0.r];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.msg} err={!!R0.msg} />
        <div className="kz-scene tg-quiz">
          <RoundDots n={c.rounds.length} r={R0.r} ok={R0.okK} />
          <div key={R0.r} className="tg-task kz-a-drop">{pick(R.q)}</div>
          <div className="tg-k3">
            {R.opts.map((k) => (
              <KindCard key={R0.r + k} k={k} mini onClick={() => R0.tap(k, R.a)} disabled={!R0.canTap || R0.solved || !!R0.okK}
                cls={(R0.okK === k || (R0.solved && k === R.a) ? 'is-ok' : '') + (R0.bad === k ? ' is-bad' : '')} />
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. «КАКИЕ ИМЕНА — БОТЫ?» — шесть username, найти три на «bot». Промах — причина; подсказки на второй промах.
// =============================================================================
function S8({ p }) {
  const pick = usePick();
  const c = C.s8;
  const log = useLog();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const [found, setFound] = useState(solved ? c.items.filter((x) => x.bot).map((x) => x.k) : []);
  const [bad, setBad] = useState(null);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.say, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tap = (it) => {
    if (!canTap || solved || found.indexOf(it.k) >= 0) return;
    if (!it.bot) { setBad(it.k); setTimeout(() => setBad(null), 600); T.miss(c.no[it.k], sayNow); return; }
    T.hit(); sfx('ok', true);
    const nx = found.concat(it.k);
    setFound(nx);
    if (nx.length === 3) {
      put({ done: true });
      log(logOf(T, 's8', 'find-usernames'));
      sayNow(c.right, 'cheer');
      return;
    }
    sayNow(c.hit, 'smile');
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} hint={solved ? null : T.now()} err={!!T.msg} />
        <div className="kz-scene tg-quiz">
          <div className="tg-unames" translate="no">
            {c.items.map((it) => (
              <button key={it.k} type="button" data-v={it.k} className={'tg-uname' + (found.indexOf(it.k) >= 0 ? ' is-ok' : '') + (bad === it.k ? ' is-bad' : '')}
                disabled={!canTap || solved} onClick={() => tap(it)}>
                <span>{found.indexOf(it.k) >= 0 ? <UnameMark u={it.u} /> : it.u}</span>
              </button>
            ))}
          </div>
          <div className="tg-count">{pick(fillL(UI.found, { n: String(found.length) }))}</div>
        </div>
      </Sheet>
    </StageB>
  );
}
// Найденный username: окончание «bot» подсвечено.
function UnameMark({ u }) {
  const i = u.toLowerCase().lastIndexOf('bot');
  return <>{u.slice(0, i)}<b className="tg-umark">{u.slice(i)}</b></>;
}

// =============================================================================
// E1. ВЫВОД — разгадка «бот — программа»; карточка правил викторины, плашки, следующий урок.
// =============================================================================
const E1_ROLES = [['prog', '#FA4F28'], ['rules', '#7B5CD6'], ['signs', '#2AABEE'], ['kinds', '#12A150']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === 0 ? 'sorry' : i === c.say.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="tg-sheet">
        <div className="kz-scene tg-end">
          <TgRules rules={QUIZ.rules} hl={curK === 'rules' ? 'start' : null} />
          <div className="kz-roles tg-roles">
            {E1_ROLES.map(([k, col]) => (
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
  { id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 },
  { id: 's3', code: 'SHOW', Comp: S3 },   // предсказание: любой ответ ведёт дальше, поэтому без «Barakalla!» (QA 15.12.2026)
  { id: 's4', code: 'SHOW', Comp: S4 },
  { id: 's5', code: 'LEVEL-1', Comp: S5 },
  { id: 's6', code: 'SHOW', Comp: S6 },
  { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's8', code: 'CHECK', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
