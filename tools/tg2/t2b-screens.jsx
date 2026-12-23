// =============================================================================
// ЭКРАНЫ УРОКА 2, ЧАСТЬ 2 КУРСА «TELEGRAM-БОТ» «Внешний вид бота» (15.12.2026).
// Решение — docs/resheniya-tg/urok-02/reshenie.md. Слева чат с BotFather, справа — как выглядит бот (BotPeek).
// =============================================================================

const fillT = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (v && v[k] !== undefined ? v[k] : m));
const fm = (key, vars) => ({ k: key, text: fillT(F[key].text, vars), tr: F[key].tr });
const fmsg = (key, vars, id, extra) => Object.assign({ id: id, from: 'bot', text: fillT(F[key].text, vars), tr: F[key].tr, old: true }, extra || {});
const sayTo = (chat, mine, reply, cb, ms) => { chat.push({ from: 'me', text: mine }); sfx('tap', true); chat.botSay(reply, cb, ms); };
const pickMsg = (what, label) => ({ k: 'pick', text: fillT(F.pick.text, { what: WHAT[what] }), tr: F.pick.tr, btns: [{ k: 'b', label: label || '@' + KODI_U }] });
// Начало разговора с BotFather по команде: команда, выбор бота (нажат), вопрос.
const askBase = (cmd, what, ask, label) => [
  { id: 1, from: 'me', text: cmd, old: true },
  Object.assign({ id: 2, from: 'bot', old: true, used: true }, pickMsg(what, label)),
  fmsg(ask, null, 3)
];
// Нажать кнопку выбора бота в последнем сообщении и получить ответ.
const pressPick = (chat, msgs, reply, cb) => {
  const m = lastBtnMsg(msgs);
  if (!m) return;
  chat.setMsgs((x) => x.map((y) => (y.id === m.id ? Object.assign({}, y, { used: true }) : y)));
  sfx('tap', true);
  chat.botSay(reply, cb, 500);
};
const useMsgsRef = (msgs) => { const r = useRef(msgs); r.current = msgs; return r; };

// Как выглядит бот: шапка, пустой чат с описанием, START или «Меню» со списком команд.
function BotPeek({ bot, start, menu, menuOpen, hl, cls, title }) {
  const pick = usePick();
  const h = (k) => (hl === k ? ' is-hl' : '');
  const desc = bot.desc ? pick(bot.desc) : '';
  return (
    <div className={'tg-peek' + (cls ? ' ' + cls : '')} translate="no">
      {title ? <div className="tg-peek-t">{pick(title)}</div> : null}
      <div className="tg-hd">
        <span className={'tg-hava' + h('pic')}><TgAva ini={bot.ini} col={bot.col} pic={bot.pic} /></span>
        <span className="tg-hn"><b>{pick(bot.name)}</b><span className="tg-sub">{pick(UI.botSub)}</span></span>
      </div>
      <div className="tg-peek-b">
        {desc ? (
          <div key={desc} className={'tg-about is-born' + h('desc')}><b>{pick(UI.aboutT)}</b><span>{desc}</span></div>
        ) : <div className={'tg-about is-empty' + h('desc')}><span>{pick(UI.noMsgs)}</span></div>}
      </div>
      <div className="tg-foot">
        {menuOpen && menu ? (
          <div className="tg-cmds">
            {menu.map((c) => <span key={c.k} className="tg-cmd"><b>{c.cmd}</b><span>{pick(c.desc)}</span></span>)}
          </div>
        ) : null}
        {start || !menu ? <span className={'tg-start' + h('start')}>START</span> : (
          <div className="tg-in"><span className={'tg-menu' + h('menu') + (menuOpen ? ' is-open' : '')}><TgMenuIco />{pick(UI.menuBtn)}</span><span className="tg-ph-in">{pick(UI.msgPh)}</span></div>
        )}
      </div>
    </div>
  );
}

// =============================================================================
// H2. КРЮЧОК — два бота: пустой и оформленный; где нажмёшь START? Любой ответ засчитан; загадка «создавать заново».
// =============================================================================
function H2({ p }) {
  const c = C.h2;
  const log = useLog();
  const [rec, put] = useRec('h2');
  const solved = !!(rec && rec.done);
  const [pickK, setPick] = useState(solved ? rec.k : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'think' : 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const choose = (k) => {
    if (!canTap || pickK) return;
    sfx('tap', true); setPick(k); put({ done: true, k: k });
    log({ screenId: 'h2', type: 'hook-look', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: k });
    sayNow(c.say[1], 'think');
  };
  const card = (k, bot, t) => (
    <button key={k} type="button" data-v={k} className={'tg-pick' + (pickK === k ? ' is-on' : '') + (pickK && pickK !== k ? ' is-off' : '')} disabled={!canTap || !!pickK} onClick={() => choose(k)}>
      <BotPeek bot={bot} start title={t} />
    </button>
  );
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={pickK ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={pickK ? c.askDone : c.ask} />
        <div className="kz-scene tg-two">
          {card('a', BOT0, UI.botA)}
          {card('b', BOT1, UI.botB)}
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S1. ПОКАЗ «ЧТО ГДЕ ВИДНО» — описание в пустом чате, картинка в шапке, «о боте» в профиле, команды в «Меню».
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [hl, setHl] = useState(null);
  const [prof, setProf] = useState(false);
  const [menu, setMenu] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 200 * ms1(), act: () => { sfx('blip', true); setHl('desc'); } },
    { wait: 300 * ms1(), act: () => setHl('pic') },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { wait: 300 * ms1(), act: () => { setProf(true); setHl('abouttext'); } },
    { say: [{ text: c.steps[2], pose: 'point' }] },
    { wait: 300 * ms1(), act: () => { setProf(false); setMenu(true); setHl('menu'); } },
    { say: [{ text: c.steps[3], pose: 'explain' }] },
    { act: () => { setHl(null); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene tg-scene is-one">
          <TgPhone bot={BOT1} msgs={[]} start={!menu} menu={menu ? KODI_CMDS : null} menuOpen={menu} profile={prof} hl={hl} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. «КАКАЯ КОМАНДА НУЖНА?» — четыре задачи, четыре команды BotFather.
// =============================================================================
function S2({ p }) {
  const pick = usePick();
  const c = C.s2;
  const R0 = useRounds({ id: 's2', type: 'pick-command', c, total: c.rounds.length, getNo: (r, k) => c.no[k] });
  const R = c.rounds[R0.r];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.msg} err={!!R0.msg} />
        <div className="kz-scene tg-quiz">
          <RoundDots n={c.rounds.length} r={R0.r} ok={!!R0.okK} />
          <div key={R0.r} className="tg-goal kz-a-drop"><span>{pick(UI.goal)}</span><b>{pick(R.q)}</b></div>
          <div className="tg-chips is-2" translate="no">
            {UI.cmdChips.map((k) => (
              <button key={R0.r + k} type="button" data-v={k} className={'tg-chip' + (R0.okK === k || (R0.solved && k === R.a) ? ' is-ok' : '') + (R0.bad === k ? ' is-bad' : '')}
                disabled={!R0.canTap || R0.solved || !!R0.okK} onClick={() => R0.tap(k, R.a)}>{k}{UI.cmdTr && pick(UI.cmdTr[k]) ? <small className="tg-chtr">{pick(UI.cmdTr[k])}</small> : null}</button>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОКАЗ «/setdescription» — команда, выбор бота кнопкой, текст, Success; справа появляется описание.
// =============================================================================
function S3({ p }) {
  const pick = usePick();
  const c = C.s3;
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const doneMsgs = askBase('/setdescription', 'desc', 'descAsk').concat([{ id: 4, from: 'me', text: KODI_DESC, old: true }, fmsg('descOk', null, 5)]);
  const chat = useChat(FATHER, solved ? doneMsgs : []);
  const ref = useMsgsRef(chat.msgs);
  const [bot, setBot] = useState(solved ? Object.assign({}, BOT0, { desc: KODI_DESC }) : BOT0);
  const [hl, setHl] = useState(null);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 300 * ms1(), act: () => sayTo(chat, '/setdescription', pickMsg('desc'), null, 500) },
    { wait: 900 * ms1(), act: () => setHl('btn:b') },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { wait: 300 * ms1(), act: () => { setHl(null); pressPick(chat, ref.current, fm('descAsk')); } },
    { wait: 1200 * ms1(), act: () => {} },
    { say: [{ text: c.steps[2], pose: 'explain' }] },
    { wait: 300 * ms1(), act: () => sayTo(chat, pick(KODI_DESC), fm('descOk'), () => { sfx('ok', true); setBot(Object.assign({}, BOT0, { desc: KODI_DESC })); }, 600) },
    { wait: 1300 * ms1(), act: () => {} },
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
          <TgPhone bot={FATHER} msgs={chat.msgs} hl={hl} />
          <div className="tg-side"><BotPeek bot={bot} start title={UI.preview} hl={bot.desc ? 'desc' : null} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. «СВОЁ ОПИСАНИЕ» — ученик пишет описание своего бота; справа оно появляется. Введённое в голос не идёт.
// =============================================================================
const MY_BOT = { name: UI.myBot, ini: 'MB', col: '#12A150', desc: '' };
const MY_U = '@MeningBotim_bot';
function S4({ p }) {
  const c = C.s4;
  const log = useLog();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const base = askBase('/setdescription', 'desc', 'descAsk', MY_U);
  const chat = useChat(FATHER, solved ? base.concat([{ id: 4, from: 'me', text: rec.v, old: true }, fmsg('descOk', null, 5)]) : base);
  const [val, setVal] = useState('');
  const [busy, setBusy] = useState(false);
  const [desc, setDesc] = useState(solved ? rec.v : '');
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.say, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const onSend = () => {
    const v = val.trim();
    if (!v || busy || !canTap || solved) return;
    const ok = v.length >= 15 && /\S\s+\S/.test(v);
    if (!ok) { T.miss(c.no.short, sayNow); return; }
    if (tgHasPhone(v)) { T.miss(c.no.phone, sayNow); return; }   // 21.12.2026: телефон в описании — нет (Б-3)
    if (tgHasLink(v)) { T.miss(c.no.link, sayNow); return; }
    setVal(''); setBusy(true);
    sayTo(chat, v, fm('descOk'), () => {
      setBusy(false); T.hit(); sfx('ok', true); setDesc(v);
      put({ done: true, v: v });
      log(logOf(T, 's4', 'write-description', { len: v.length }));
      sayNow(c.right, 'cheer');
    }, 600);
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? c.askDone : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} hint={solved ? null : T.now()} err={!!T.msg} />
        <div className="kz-scene tg-scene tg-duo is-type">
          <TgPhone bot={FATHER} msgs={chat.msgs} hl={!solved && canTap ? 'input' : null}
            input={{ value: val, onChange: setVal, onSend: onSend, disabled: !canTap || busy || solved, ph: solved ? UI.msgPh : UI.phDesc, max: 200 }} />
          <div className="tg-side"><BotPeek bot={Object.assign({}, MY_BOT, { desc: desc })} start title={UI.preview} hl={desc ? 'desc' : null} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. «КАРТИНКА» — команда (выбор), кнопка бота, картинка из галереи; аватар меняется в шапке.
// =============================================================================
const BOT_D = Object.assign({}, BOT0, { desc: KODI_DESC });
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const doneMsgs = askBase('/setuserpic', 'pic', 'picAsk').concat([{ id: 4, from: 'me', pic: 'robot', old: true }, fmsg('picOk', null, 5)]);
  const chat = useChat(FATHER, solved ? doneMsgs : []);
  const ref = useMsgsRef(chat.msgs);
  const [ph, setPh] = useState(solved ? 3 : 0);
  const [busy, setBusy] = useState(false);
  const [bad, setBad] = useState(null);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const live = canTap && !busy && !solved;
  const flash = (k) => { setBad(k); setTimeout(() => setBad(null), 600); };
  const onCmd = (k) => {
    if (!live || ph !== 0) return;
    if (k !== '/setuserpic') { flash(k); T.miss(c.no.cmd, sayNow); return; }
    T.hit(); setBusy(true);
    sayTo(chat, k, pickMsg('pic'), () => { setBusy(false); T.setMsg(null); setPh(1); T.lad.clear(); sayNow(c.say[1], 'smile'); }, 500);
  };
  const onBtn = () => {
    if (!live || ph !== 1) return;
    setBusy(true);
    pressPick(chat, ref.current, fm('picAsk'), () => { setBusy(false); T.setMsg(null); setPh(2); sayNow(c.say[2], 'explain'); });
  };
  const onPic = (k) => {
    if (!live || ph !== 2) return;
    if (k !== 'robot') { flash(k); T.miss(c.no.pic, sayNow); return; }
    T.hit(); setBusy(true);
    chat.push({ from: 'me', pic: 'robot' }); sfx('tap', true);
    chat.botSay(fm('picOk'), () => {
      setBusy(false); T.setMsg(null); setPh(3); sfx('ok', true); put({ done: true });
      log(logOf(T, 's5', 'set-userpic'));
      sayNow(c.right, 'cheer');
    }, 600);
  };
  const ask = solved || ph === 3 ? c.askDone : c.ask[ph];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ph === 0 ? (T.next() || ask) : ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={ask} hint={ph === 0 ? T.now() : ph === 2 ? T.msg : null} err={!!T.msg} />
        <div className="kz-scene tg-scene tg-duo">
          <TgPhone bot={FATHER} msgs={chat.msgs} onBtn={ph === 1 && live ? onBtn : null} hl={ph === 1 && live ? 'btn:b' : null} />
          <div className="tg-side">
            <BotPeek bot={Object.assign({}, BOT_D, ph === 3 ? { pic: 'robot' } : null)} start title={UI.preview} hl={ph === 3 ? 'pic' : null} cls="is-head" />
            {ph === 0 ? (
              <div className="tg-chips is-2" translate="no">
                {UI.cmdChips.map((k) => <button key={k} type="button" data-v={k} className={'tg-chip' + (bad === k ? ' is-bad' : '')} disabled={!live} onClick={() => onCmd(k)}>{k}</button>)}
              </div>
            ) : null}
            {ph === 2 ? (
              <div className="tg-gal kz-a-drop">
                <span>{pick(UI.gallery)}</span>
                <div>{GALLERY.map((k) => <button key={k} type="button" data-v={k} className={'tg-gpic' + (bad === k ? ' is-bad' : '')} disabled={!live} onClick={() => onPic(k)}>{TG_PICS[k]}</button>)}</div>
              </div>
            ) : null}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОКАЗ «/setcommands» — формат «команда - описание»; справа появляется «Меню» со списком.
// =============================================================================
const BOT_DP = Object.assign({}, BOT_D, { pic: 'robot' });
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const doneMsgs = askBase('/setcommands', 'cmd', 'cmdAsk').concat([{ id: 4, from: 'me', text: CMDS_TEXT, old: true }, fmsg('cmdOk', null, 5)]);
  const chat = useChat(FATHER, solved ? doneMsgs : []);
  const ref = useMsgsRef(chat.msgs);
  const [menu, setMenu] = useState(solved);
  const [open, setOpen] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 1400 * ms1(), act: () => sayTo(chat, '/setcommands', pickMsg('cmd'), null, 500) },
    { wait: 1300 * ms1(), act: () => pressPick(chat, ref.current, fm('cmdAsk')) },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { say: [{ text: c.steps[2], pose: 'explain' }] },
    { wait: 1400 * ms1(), act: () => sayTo(chat, pick(CMDS_TEXT), fm('cmdOk'), () => { sfx('ok', true); setMenu(true); }, 600) },
    { wait: 500 * ms1(), act: () => setOpen(true) },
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
          <TgPhone bot={FATHER} msgs={chat.msgs} />
          <div className="tg-side"><BotPeek bot={BOT_DP} menu={menu ? KODI_CMDS : null} menuOpen={open} title={UI.preview} hl={open ? 'menu' : null} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. «КАКУЮ СТРОКУ ПРИМЕТ BOTFATHER?» — три раунда; строка уходит BotFather, ответ Success или «invalid».
// =============================================================================
const S7_BASE = () => askBase('/setcommands', 'cmd', 'cmdAsk');
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const R0 = useChatRounds({ id: 's7', type: 'command-line', c, total: c.rounds.length });
  const chat = useChat(FATHER, S7_BASE());
  const R = c.rounds[R0.r];
  useEffect(() => { if (R0.r > 0) chat.setMsgs(S7_BASE()); }, [R0.r]); // eslint-disable-line react-hooks/exhaustive-deps
  const send = (o) => {
    if (!R0.live) return;
    R0.setBusy(true);
    sayTo(chat, o.t, fm(o.k === 'ok' ? 'cmdOk' : 'cmdBad'), () => R0.judge(o.k === 'ok', c.no[o.k]), 600);
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.T.msg} err={!!R0.T.msg} />
        <div className="kz-scene tg-scene">
          <TgPhone bot={FATHER} msgs={chat.msgs} />
          <div className="tg-side">
            <RDots n={c.rounds.length} r={R0.r} ok={R0.okR} />
            <div className="tg-chips is-col" translate="no">
              {R.opts.map((o) => <button key={R0.r + o.k} type="button" data-v={o.k} className="tg-chip is-u" disabled={!R0.live} onClick={() => send(o)}>{typeof o.t === 'object' ? pick(o.t) : o.t}</button>)}
            </div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E2. ВЫВОД — разгадка «тот же бот»; оформленный бот Коди, плашки, следующий урок.
// =============================================================================
const E2_ROLES = [['desc', '#FA4F28'], ['about', '#7B5CD6'], ['pic', '#3390EC'], ['cmd', '#12A150']];
function E2({ p }) {
  const pick = usePick();
  const c = C.e2;
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === 0 ? 'sorry' : i === c.say.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  const on = (k) => curK === k || (curK === 'desc' && k === 'about') || (curK === 'pic' && k === 'cmd');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="tg-sheet">
        <div className="kz-scene tg-end tg-end2">
          <BotPeek bot={BOT1} menu={KODI_CMDS} menuOpen={curK === 'pic' || curK === 'cmd'} hl={curK === 'desc' ? 'desc' : curK === 'pic' ? 'pic' : null} cls="is-end" />
          <div className="tg-end-r">
            <div className="kz-roles tg-roles">
              {E2_ROLES.map(([k, col]) => (
                <span key={k} className={'kz-role' + (on(k) ? ' is-on' : '')} style={{ '--c': col, '--tc': col }}>
                  <i aria-hidden="true" />{pick(c.roles[k])}
                </span>
              ))}
            </div>
            <div className="kz-next"><Icon name="doc" size={18} /><span>{pick(UI.nextLesson)}: <b>{pick(UI.next)}</b></span></div>
          </div>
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
  { id: 's4', code: 'LEVEL-2', Comp: S4 },
  { id: 's5', code: 'LEVEL-2', Comp: S5 },
  { id: 's6', code: 'SHOW', Comp: S6 },
  { id: 's7', code: 'CHECK', Comp: S7 },
  { id: 'e2', code: 'ACHIEVEMENT', Comp: E2 }
];
