// =============================================================================
// ЭКРАНЫ УРОКА 3, ЧАСТЬ 1 КУРСА «TELEGRAM-БОТ» «Конструктор: подключаем бота» (15.12.2026).
// Решение — docs/resheniya-tg/urok-03/reshenie.md. Manybot говорит по-английски, под сообщением — перевод.
// =============================================================================

const fillT = (s, v) => (s && typeof s === 'object' ? s : String(s).replace(/\{(\w+)\}/g, (m, k) => (v && v[k] !== undefined ? v[k] : m)));
const mm = (key, vars) => ({ k: key, text: fillT(M[key].text, vars), tr: M[key].tr });
const mmsg = (key, vars, id) => ({ id: id, from: 'bot', text: fillT(M[key].text, vars), tr: M[key].tr, old: true });
const sayTo = (chat, mine, reply, cb, ms) => { chat.push({ from: 'me', text: mine }); sfx('tap', true); chat.botSay(reply, cb, ms); };
const TOKEN_M = tgMask(KODI_TOKEN);

// Цепочка «odam → bot → konstruktor» с ключом-токеном. hl: 'person' | 'bot' | 'kons' | 'key' | 'all'.
function ChainCard({ hl, keyOn, cls }) {
  const pick = usePick();
  const on = (k) => (hl === k || hl === 'all' ? ' is-on' : '');
  return (
    <div className={'tg-chain' + (cls ? ' ' + cls : '')} translate="no">
      <div className={'tg-cn' + on('person')}><TgAva ini="OD" col="#12A150" /><b>{pick(UI.person)}</b><span>{pick(UI.writes)}</span></div>
      <i className="tg-carr" aria-hidden="true" />
      <div className={'tg-cn' + on('bot')}><TgAva ini={KLUB.ini} col={KLUB.col} pic="robot" /><b>{pick(UI.bot)}</b><span>BotFather: {pick(UI.bfDoes)}</span></div>
      <span className={'tg-ckey' + (keyOn ? ' is-key' : '') + on('key')}><TgKeyIco /><em>{pick(UI.token)}</em></span>
      <div className={'tg-cn' + on('kons')}><TgAva ini="MB" col={MANY.col} /><b>{pick(UI.kons)}</b><span>{pick(UI.konsDoes)}</span></div>
    </div>
  );
}
const TgKeyIco = () => <svg viewBox="0 0 24 24" className="tg-key" aria-hidden="true"><circle cx="8" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M12.5 12H21M18 12v3.5M21 12v2.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>;

// =============================================================================
// S1. КРЮЧОК — красивый бот молчит на START; загадка «бот станет чужим».
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const done0 = [{ id: 1, from: 'me', text: '/start', old: true }, { id: 2, from: 'sys', text: UI.silent, old: true }];
  const chat = useChat(KLUB, solved ? done0 : []);
  const [started, setStarted] = useState(solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'think' : 'smile' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const onStart = () => {
    if (!canTap || started) return;
    setStarted(true);
    chat.push({ from: 'me', text: '/start' }); sfx('tap', true);
    chat.later(2200, () => {
      chat.push({ from: 'sys', text: UI.silent });
      put({ done: true });
      log({ screenId: 's1', type: 'hook-silent', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
      sayNow(c.say[1], 'think');
    });
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved || started ? c.askDone : c.ask} />
        <div className="kz-scene tg-scene is-one">
          <TgPhone bot={KLUB} msgs={chat.msgs} start={!started} onStart={canTap ? onStart : null} hl={!started && canTap ? 'start' : null}
            menu={started ? KODI_CMDS : null} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «КОНСТРУКТОР» — цепочка: человек пишет, бот сам не отвечает, конструктор — готовая программа, ключ — токен.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [hl, setHl] = useState(solved ? 'all' : 'person');
  const [keyOn, setKey] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 200 * ms1(), act: () => setHl('bot') },
    { say: [{ text: c.steps[1], pose: 'think' }] },
    { wait: 300 * ms1(), act: () => { sfx('blip', true); setHl('kons'); } },
    { say: [{ text: c.steps[2], pose: 'explain' }] },
    { wait: 300 * ms1(), act: () => { sfx('ok', true); setKey(true); setHl('key'); } },
    { say: [{ text: c.steps[3], pose: 'point' }] },
    { act: () => { setHl('all'); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene tg-quiz"><ChainCard hl={hl} keyOn={keyOn} /></div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. «BOTFATHER ИЛИ КОНСТРУКТОР?» — четыре дела.
// =============================================================================
function S3({ p }) {
  const pick = usePick();
  const c = C.s3;
  const R0 = useRounds({ id: 's3', type: 'who-does', c, total: c.rounds.length, getNo: (r, k) => c.no[k] });
  const R = c.rounds[R0.r];
  const opt = (k, ini, col, label) => (
    <button key={R0.r + k} type="button" data-v={k} className={'tg-qk tg-who' + (R0.okK === k || (R0.solved && k === R.a) ? ' is-ok' : '') + (R0.bad === k ? ' is-bad' : '')}
      disabled={!R0.canTap || R0.solved || !!R0.okK} onClick={() => R0.tap(k, R.a)}><TgAva ini={ini} col={col} /><b>{label}</b></button>
  );
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.msg} err={!!R0.msg} />
        <div className="kz-scene tg-quiz">
          <RoundDots n={c.rounds.length} r={R0.r} ok={!!R0.okK} />
          <div key={R0.r} className="tg-goal kz-a-drop"><span>{pick(UI.goal)}</span><b>{pick(R.q)}</b></div>
          <div className="tg-opts">{opt('bf', 'BF', '#3390EC', 'BotFather')}{opt('kons', 'MB', MANY.col, pick(UI.kons))}</div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОКАЗ «ПОДКЛЮЧАЕМ MANYBOT» — START, /addbot, токен из BotFather, Congratulations.
// =============================================================================
function TokenCopy({ on }) {
  const pick = usePick();
  return (
    <div className={'tg-copy' + (on ? ' is-on' : '')} translate="no">
      <div className="tg-copy-h"><TgAva ini="BF" col="#3390EC" /><b>BotFather</b></div>
      <code>{TOKEN_M}</code>
      {on ? <span className="tg-copy-ok kz-a-drop">{pick(UI.copied)}</span> : null}
    </div>
  );
}
const S4_BASE = () => [{ id: 1, from: 'me', text: '/start', old: true }, mmsg('lang', null, 2), { id: 3, from: 'me', text: 'English', old: true }, mmsg('start', null, 4),
  { id: 5, from: 'me', text: '/addbot', old: true }, mmsg('addbot', null, 6), { id: 7, from: 'me', text: COPIED_KB[0].label, old: true }, mmsg('askToken', null, 8)];
function S4({ p }) {
  const c = C.s4;
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const doneMsgs = S4_BASE().concat([{ id: 9, from: 'me', text: TOKEN_M, old: true }, mmsg('askDesc', { u: KODI_U }, 10), { id: 11, from: 'me', text: 'Skip', old: true }, mmsg('connected', { u: KODI_U }, 12)]);
  const chat = useChat(MANY, solved ? doneMsgs : []);
  const [copy, setCopy] = useState(solved);
  const [kb, setKb] = useState(null);
  const [hl, setHl] = useState(null);
  const press = (label, reply, nextKb, ms) => { setKb(null); setHl(null); sayTo(chat, label, reply, () => { if (nextKb) setKb(nextKb); }, ms || 500); };
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 300 * ms1(), act: () => press('/start', mm('lang'), LANG_KB) },
    { wait: 1200 * ms1(), act: () => setHl('kb:en') },
    { wait: 700 * ms1(), act: () => press('English', mm('start'), START_KB) },
    { wait: 1400 * ms1(), act: () => {} },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { wait: 300 * ms1(), act: () => press('/addbot', mm('addbot'), COPIED_KB) },
    { wait: 1300 * ms1(), act: () => {} },
    { say: [{ text: c.steps[2], pose: 'explain' }] },
    { wait: 300 * ms1(), act: () => { sfx('pop', true); setCopy(true); setHl('kb:copied'); } },
    { wait: 900 * ms1(), act: () => press(COPIED_KB[0].label, mm('askToken'), null) },
    { wait: 1200 * ms1(), act: () => {} },
    { say: [{ text: c.steps[3], pose: 'explain' }] },
    { wait: 300 * ms1(), act: () => press(TOKEN_M, mm('askDesc', { u: KODI_U }), SKIP_KB, 700) },
    { wait: 1500 * ms1(), act: () => setHl('kb:skip') },
    { wait: 700 * ms1(), act: () => press('Skip', mm('connected', { u: KODI_U }), null) },
    { wait: 1200 * ms1(), act: () => { sfx('ok', true); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene tg-scene">
          <TgPhone bot={MANY} msgs={chat.msgs} start={!chat.msgs.length} kb={kb} hl={hl} />
          <div className="tg-side"><TokenCopy on={copy} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. «ЧТО ОТПРАВИТЬ MANYBOT?» — username, имя или токен; ответ Manybot.
// =============================================================================
const S5_BASE = S4_BASE;
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const R0 = useChatRounds({ id: 's5', type: 'send-token', c, total: 1 });
  const chat = useChat(MANY, R0.solved ? S5_BASE().concat([{ id: 9, from: 'me', text: TOKEN_M, old: true }, mmsg('askDesc', { u: KODI_U }, 10)]) : S5_BASE());
  const send = (o) => {
    if (!R0.live) return;
    R0.setBusy(true);
    const ok = o.k === 'token';
    sayTo(chat, ok ? TOKEN_M : o.t, ok ? mm('askDesc', { u: KODI_U }) : mm('notToken'), () => R0.judge(ok, c.no[o.k]), 600);
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.T.msg} err={!!R0.T.msg} />
        <div className="kz-scene tg-scene">
          <TgPhone bot={MANY} msgs={chat.msgs} />
          <div className="tg-side">
            <div className="tg-chips is-col" translate="no">
              {c.rounds[0].opts.map((o) => <button key={o.k} type="button" data-v={o.k} className="tg-chip is-u" disabled={!R0.live} onClick={() => send(o)}>{o.k === 'token' ? TOKEN_M : typeof o.t === 'object' ? pick(o.t) : o.t}</button>)}
            </div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОКАЗ «ПАНЕЛЬ ХОЗЯИНА» — свой бот узнаёт хозяина и показывает кнопки; друг видит обычного бота.
// =============================================================================
const OWNER_MSGS = [{ id: 1, from: 'me', text: '/start', old: true }, mmsg('owner', null, 2)];
const FRIEND_MSGS = [{ from: 'me', text: '/start' }, { from: 'bot', text: M.owner.text }];
function S6({ p }) {
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const chat = useChat(KLUB, solved ? OWNER_MSGS : []);
  const [kb, setKb] = useState(solved);
  const [hl, setHl] = useState(null);
  const [fr, setFr] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 300 * ms1(), act: () => sayTo(chat, '/start', mm('owner'), () => { sfx('pop', true); setKb(true); setHl((h) => h || 'kb'); }, 600) },
    { wait: 900 * ms1(), act: () => setHl('kb:cmds') },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { wait: 300 * ms1(), act: () => setHl('kb:post') },
    { wait: 900 * ms1(), act: () => setHl('kb:set') },
    { say: [{ text: c.steps[2], pose: 'explain' }] },
    { wait: 300 * ms1(), act: () => { setHl(null); sfx('blip', true); setFr(true); } },
    { say: [{ text: c.steps[3], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene tg-scene tg-duo">
          <TgPhone bot={Object.assign({}, KLUB, { sub: UI.ownerV })} msgs={chat.msgs} kb={kb ? PANEL : null} hl={hl} />
          <div className="tg-side">
            {fr ? <TgMini who={Object.assign({}, KLUB, { sub: UI.friendV })} msgs={FRIEND_MSGS.map((m, i) => Object.assign({ born: !solved }, m, { id: i }))} cls="is-big kz-a-drop" /> : <div className="tg-mini is-void" />}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. «КАКАЯ КНОПКА ПАНЕЛИ?» — три задачи, кнопки панели в боте.
// =============================================================================
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const R0 = useRounds({ id: 's7', type: 'panel-button', c, total: c.rounds.length, getNo: (r, k) => c.no[k] });
  const R = c.rounds[R0.r];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.msg} err={!!R0.msg} />
        <div className="kz-scene tg-scene">
          <TgPhone bot={Object.assign({}, KLUB, { sub: UI.ownerV })} msgs={OWNER_MSGS} kb={PANEL}
            onKb={R0.canTap && !R0.solved && !R0.okK ? (b) => R0.tap(b.k, R.a) : null}
            hl={R0.okK ? 'kb:' + R0.okK : R0.bad ? 'kb:' + R0.bad : null} cls={R0.bad ? 'is-badkb' : ''} />
          <div className="tg-side">
            <RoundDots n={c.rounds.length} r={R0.r} ok={!!R0.okK} />
            <div key={R0.r} className="tg-goal kz-a-drop"><span>{pick(UI.goal)}</span><b>{pick(R.q)}</b></div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. ВЕРНО ИЛИ НЕТ — четыре утверждения.
// =============================================================================
function S8({ p }) {
  const pick = usePick();
  const c = C.s8;
  const R0 = useRounds({ id: 's8', type: 'true-false', c, total: c.rounds.length, getNo: (r) => c.rounds[r].no || c.no[c.rounds[r].a] });
  const R = c.rounds[R0.r];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.msg} err={!!R0.msg} />
        <div className="kz-scene tg-quiz">
          <RoundDots n={c.rounds.length} r={R0.r} ok={!!R0.okK} />
          <div key={R0.r} className="tg-goal kz-a-drop"><span>{pick(UI.stmt)}</span><b>{pick(R.q)}</b></div>
          <div className="tg-opts">
            {[['t', UI.yes], ['f', UI.no]].map(([k, l]) => (
              <button key={R0.r + k} type="button" data-v={k} className={'tg-qk is-tf' + (R0.okK === k || (R0.solved && k === R.a) ? ' is-ok' : '') + (R0.bad === k ? ' is-bad' : '')}
                disabled={!R0.canTap || R0.solved || !!R0.okK} onClick={() => R0.tap(k, R.a)}><b>{pick(l)}</b></button>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка «бот всё равно твой»; цепочка, плашки, следующий урок.
// =============================================================================
const E1_ROLES = [['kons', '#F0A030'], ['token', '#12A150'], ['panel', '#7B5CD6'], ['mine', '#FA4F28']];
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
          <ChainCard hl={curK === 'kons' ? 'kons' : curK === 'token' ? 'key' : curK === 'mine' ? 'bot' : null} keyOn cls="is-small" />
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
  { id: 's3', code: 'LEVEL-1', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: S4 },
  { id: 's5', code: 'LEVEL-1', Comp: S5 },
  { id: 's6', code: 'SHOW', Comp: S6 },
  { id: 's7', code: 'LEVEL-1', Comp: S7 },
  { id: 's8', code: 'CHECK', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
