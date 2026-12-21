// =============================================================================
// ЭКРАНЫ УРОКА 4, ЧАСТЬ 1 КУРСА «TELEGRAM-БОТ» «Кнопка, которая открывает свой сайт» (15.12.2026).
// Решение — docs/resheniya-tg/urok-04/reshenie.md. Слева чат с BotFather, справа — бот: кнопка у поля и сайт внутри Telegram.
// На телефоне видно одно окно: пока идёт разговор с BotFather — он, потом бот (класс is-bot у сцены).
// =============================================================================

const fillT = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (v && v[k] !== undefined ? v[k] : m));
const fm = (key) => ({ k: key, text: F[key].text, tr: F[key].tr });
const fmsg = (key, id) => ({ id: id, from: 'bot', text: F[key].text, tr: F[key].tr, old: true });
const sayTo = (chat, mine, reply, cb, ms) => { chat.push({ from: 'me', text: mine }); sfx('tap', true); chat.botSay(reply, cb, ms); };
const useMsgsRef = (msgs) => { const r = useRef(msgs); r.current = msgs; return r; };
const PICK_KB = [{ k: 'klub', label: '@' + KODI_U }, { k: 'test', label: UI.otherBot }];
const BF_URL = () => [{ id: 1, from: 'me', text: '/setmenubutton', old: true }, fmsg('pick', 2), { id: 3, from: 'me', text: '@' + KODI_U, old: true }, fmsg('urlAsk', 4)];
const BF_DONE = (url, title) => BF_URL().concat([{ id: 5, from: 'me', text: url, old: true }, fmsg('titleAsk', 6), { id: 7, from: 'me', text: title, old: true }, fmsg('ok', 8)]);
const URL_RE = /^https:\/\/[^\s/]+\.[^\s]+$/i;
function urlWhy(v) {
  if (/\s/.test(v)) return 'space';
  if (/^http:\/\//i.test(v)) return 'http';
  if (!/^https:\/\//i.test(v)) return 'noHttps';
  if (!URL_RE.test(v)) return 'noDot';
  return null;
}

// =============================================================================
// S1. КРЮЧОК — «Меню» открывает только команды; сайта в боте нет; загадка «нужен программист».
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [open, setOpen] = useState(solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'think' : 'smile' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const onMenu = () => {
    if (!canTap || open) return;
    sfx('tap', true); setOpen(true); put({ done: true });
    log({ screenId: 's1', type: 'hook-menu', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
    setTimeout(() => sayNow(c.say[1], 'think'), 700);
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={open ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={open ? c.askDone : c.ask} />
        <div className="kz-scene tg-scene is-one">
          <TgPhone bot={KLUB} msgs={[{ id: 1, from: 'me', text: '/start', old: true }, { id: 2, from: 'bot', text: L3("Salom! Men Robot klubi botiman.", 'Привет! Я бот Робот-клуба.', 'Hi! I’m the Robot Club bot.'), old: true }]}
            menu={KODI_CMDS} menuOpen={open} onMenu={canTap && !open ? onMenu : null} hl={!open && canTap ? 'menu' : null} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «КНОПКА-САЙТ» — /setmenubutton → бот → ссылка → название → Success; у бота кнопка, нажатие — сайт внутри Telegram.
// =============================================================================
function S2({ p }) {
  const pick = usePick();
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const chat = useChat(FATHER, solved ? BF_DONE(SITE_URL, pick(BTN_T)) : []);
  const [kb, setKb] = useState(null);
  const [hl, setHl] = useState(null);
  const [mb, setMb] = useState(solved ? BTN_T : null);
  const [web, setWeb] = useState(solved);
  const [botSide, setBotSide] = useState(solved);
  const [botHl, setBotHl] = useState(null);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const picked = useRef(false);   // в быстром режиме ответ BotFather приходит позже следующего шага — клавиатура не должна вернуться
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 300 * ms1(), act: () => sayTo(chat, '/setmenubutton', fm('pick'), () => { if (!picked.current) { setKb(PICK_KB); setHl('kb:klub'); } }, 500) },
    { wait: 1600 * ms1(), act: () => { picked.current = true; setKb(null); setHl(null); sayTo(chat, '@' + KODI_U, fm('urlAsk'), null, 500); } },
    { wait: 1200 * ms1(), act: () => {} },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { wait: 300 * ms1(), act: () => sayTo(chat, SITE_URL, fm('titleAsk'), null, 500) },
    { wait: 1300 * ms1(), act: () => sayTo(chat, pick(BTN_T), fm('ok'), () => sfx('ok', true), 500) },
    { wait: 1200 * ms1(), act: () => { setBotSide(true); setMb(BTN_T); setBotHl('menu'); } },
    { say: [{ text: c.steps[2], pose: 'smile' }] },
    { wait: 300 * ms1(), act: () => { sfx('tap', true); setBotHl(null); setWeb(true); } },
    { say: [{ text: c.steps[3], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className={'kz-scene tg-scene tg-two' + (botSide ? ' is-bot' : '')}>
          <TgPhone bot={FATHER} msgs={chat.msgs} kb={kb} hl={hl} cls="tg-bf" />
          <TgPhone bot={KLUB} msgs={[]} menu={mb ? null : KODI_CMDS} mbtn={mb} hl={botHl} web={web ? SITE : null} cls="tg-bot" />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. «КАКУЮ ССЫЛКУ ПРИМЕТ BOTFATHER?» — три раунда; ссылка уходит BotFather, ответ — следующий вопрос или отказ.
// =============================================================================
function S3({ p }) {
  const c = C.s3;
  const R0 = useChatRounds({ id: 's3', type: 'menu-url', c, total: c.rounds.length });
  const chat = useChat(FATHER, BF_URL());
  const R = c.rounds[R0.r];
  useEffect(() => { if (R0.r > 0) chat.setMsgs(BF_URL()); }, [R0.r]); // eslint-disable-line react-hooks/exhaustive-deps
  const send = (o) => {
    if (!R0.live) return;
    R0.setBusy(true);
    sayTo(chat, o.t, o.k === 'ok' ? fm('titleAsk') : fm('badUrl'), () => R0.judge(o.k === 'ok', c.no[o.k]), 600);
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
              {R.opts.map((o) => <button key={R0.r + o.k} type="button" data-v={o.k} className="tg-chip is-u" disabled={!R0.live} onClick={() => send(o)}>{o.t}</button>)}
            </div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. «СВОЯ КНОПКА» — ученик сам: /setmenubutton, бот, своя ссылка, своё название; нажимает свою кнопку. Ввод в голос не идёт.
// =============================================================================
function S4({ p }) {
  const c = C.s4;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const chat = useChat(FATHER, solved ? rec.msgs : []);
  const ref = useMsgsRef(chat.msgs);
  const [ph, setPh] = useState(solved ? 5 : 0);
  const [val, setVal] = useState('');
  const [busy, setBusy] = useState(false);
  const [url, setUrl] = useState(solved ? rec.url : '');
  const [title, setTitle] = useState(solved ? rec.title : '');
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const live = canTap && !busy && !solved;
  const go = (n, line) => { setBusy(false); setPh(n); if (n === 2) T.lad.clear(); sayNow(line, n === 4 ? 'smile' : 'explain'); };
  const onKb = (b) => {
    if (!live || ph !== 1) return;
    if (b.k !== 'klub') { T.miss(c.no.pick, sayNow); return; }
    setBusy(true); sayTo(chat, b.label, fm('urlAsk'), () => go(2, c.say[2]), 500);
  };
  const onSend = () => {
    const v = val.trim();
    if (!v || !live) return;
    if (ph === 0) {
      if (v.toLowerCase() !== '/setmenubutton') { T.miss(c.no.cmd, sayNow); return; }
      setVal(''); setBusy(true); T.hit();
      sayTo(chat, v, fm('pick'), () => go(1, c.say[1]), 500);
    } else if (ph === 2) {
      const why = urlWhy(v);
      setVal(''); setBusy(true);
      if (why) { sayTo(chat, v, fm('badUrl'), () => { setBusy(false); T.miss(c.no[why], sayNow); }, 500); return; }
      T.hit(); setUrl(v);
      sayTo(chat, v, fm('titleAsk'), () => go(3, c.say[3]), 500);
    } else if (ph === 3) {
      if (/^https?:|\.[a-z]{2,}\//i.test(v)) { T.miss(c.no.titleUrl, sayNow); return; }
      if (v.length > 20) { T.miss(c.no.long, sayNow); return; }
      setVal(''); setBusy(true); T.hit(); setTitle(v);
      sayTo(chat, v, fm('ok'), () => { sfx('ok', true); go(4, c.say[4]); }, 500);
    }
  };
  const onBtn = () => {
    if (!live || ph !== 4) return;
    sfx('tap', true); T.setMsg(null); setPh(5); store.set('tg4Site', { url: url, title: title });
    put({ done: true, url: url, title: title, msgs: ref.current.map((m) => Object.assign({}, m, { old: true })) });
    log(logOf(T, 's4', 'menu-button', { len: url.length }));
    setTimeout(() => sayNow(c.right, 'cheer'), 500);
  };
  const ask = solved || ph === 5 ? c.askDone : c.ask[ph];
  const typing = ph === 0 || ph === 2 || ph === 3;
  const phTxt = ph === 0 ? UI.phCmd : ph === 2 ? UI.phUrl : ph === 3 ? UI.phTitle : UI.msgPh;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ph === 0 ? (T.next() || ask) : ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={ask} hint={ph === 0 ? T.now() : T.msg} err={!!T.msg} />
        {ph === 2 && !solved ? <div className="tg-addr" translate="no">{SITE_URL}</div> : null}
        <div className={'kz-scene tg-scene tg-two' + (ph >= 4 ? ' is-bot' : '') + (typing ? ' is-type' : '')}>
          <TgPhone bot={FATHER} msgs={chat.msgs} kb={ph === 1 ? PICK_KB : null} onKb={live && ph === 1 ? onKb : null} cls="tg-bf"
            hl={typing && live ? 'input' : null}
            input={ph < 4 ? { value: val, onChange: setVal, onSend: onSend, disabled: !live || !typing, ph: phTxt, max: 80 } : null} />
          <TgPhone bot={Object.assign({}, KLUB, { name: UI.myBot })} msgs={[]} menu={ph >= 4 ? null : KODI_CMDS} mbtn={ph >= 4 ? title : null}
            onMenu={live && ph === 4 ? onBtn : null} hl={ph === 4 && live ? 'menu' : null} web={ph === 5 ? { url: url, own: true, name: title } : null} cls="tg-bot" />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПОКАЗ «ГЛАЗАМИ ДРУГА» — кнопка у поля видна всем; нажатие — сайт; × — снова чат.
// =============================================================================
function S5({ p }) {
  const c = C.s5;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [web, setWeb] = useState(false);
  const [hl, setHl] = useState(null);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 200 * ms1(), act: () => setHl('menu') },
    { wait: 1800 * ms1(), act: () => {} },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { wait: 200 * ms1(), act: () => { sfx('tap', true); setHl(null); setWeb(true); } },
    { wait: 2200 * ms1(), act: () => setHl('close') },
    { say: [{ text: c.steps[2], pose: 'smile' }] },
    { wait: 300 * ms1(), act: () => { sfx('tap', true); setHl(null); setWeb(false); } },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const fbot = Object.assign({}, KLUB, { sub: UI.friendV });
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene tg-scene is-one">
          <TgPhone bot={fbot} msgs={[{ id: 1, from: 'me', text: '/start', old: true }, { id: 2, from: 'bot', text: L3("Salom! Men Robot klubi botiman.", 'Привет! Я бот Робот-клуба.', 'Hi! I’m the Robot Club bot.'), old: true }]}
            mbtn={BTN_T} hl={hl} web={web ? SITE : null} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. «КАКАЯ КОМАНДА BOTFATHER?» — три раунда.
// =============================================================================
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const R0 = useRounds({ id: 's6', type: 'which-command', c, total: c.rounds.length, getNo: (r, k) => c.no[k] });
  const R = c.rounds[R0.r];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.msg} err={!!R0.msg} />
        <div className="kz-scene tg-quiz">
          <RoundDots n={c.rounds.length} r={R0.r} ok={!!R0.okK} />
          <div key={R0.r} className="tg-goal kz-a-drop"><span>{pick(UI.goal)}</span><b>{pick(R.q)}</b></div>
          <div className="tg-opts is-col" translate="no">
            {UI.cmdOpts.map((k) => (
              <button key={R0.r + k} type="button" data-v={k} className={'kz-btn tg-opt is-code' + (R0.okK === k || (R0.solved && k === R.a) ? ' is-ok' : '') + (R0.bad === k ? ' is-bad' : '')}
                disabled={!R0.canTap || R0.solved || !!R0.okK} onClick={() => R0.tap(k, R.a)}>{k}</button>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. «ПОЧЕМУ НЕ ВЫШЛО?» — нет https (ответ BotFather), опечатка (сайт 404), другой бот (выбран не тот).
// =============================================================================
function Clue({ kind }) {
  if (kind === 'chat') return <TgMini who={FATHER} msgs={[{ from: 'me', text: 'junior-it.uz/robot' }, { from: 'bot', text: F.badUrl.text }]} cls="is-big" />;
  if (kind === 'site') return (
    <div className="tg-clue-site"><TgSite site={{ url: 'https://junior-it.uz/robt', bad: true }} /></div>
  );
  return <TgMini who={FATHER} msgs={[{ from: 'me', text: '/setmenubutton' }, { from: 'me', text: UI.otherBot }, { from: 'me', text: SITE_URL }, { from: 'bot', text: F.ok.text }]} cls="is-big" />;
}
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const R0 = useRounds({ id: 's7', type: 'why-broken', c, total: c.rounds.length, getNo: (r) => c.no[c.rounds[r].a] });
  const R = c.rounds[R0.r];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.msg} err={!!R0.msg} />
        <div className="kz-scene tg-why">
          <RoundDots n={c.rounds.length} r={R0.r} ok={!!R0.okK} />
          <div key={R0.r} className="tg-clue kz-a-drop"><Clue kind={R.kind} /></div>
          <div className="tg-opts is-col">
            {[['https', UI.rHttps], ['typo', UI.rTypo], ['bot', UI.rBot]].map(([k, l]) => (
              <button key={R0.r + k} type="button" data-v={k} className={'kz-btn tg-opt' + (R0.okK === k || (R0.solved && k === R.a) ? ' is-ok' : '') + (R0.bad === k ? ' is-bad' : '')}
                disabled={!R0.canTap || R0.solved || !!R0.okK} onClick={() => R0.tap(k, R.a)}>{pick(l)}</button>
            ))}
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
// E1. ВЫВОД — разгадка «программист не нужен»; бот с кнопкой ученика, плашки, следующий урок.
// =============================================================================
const E1_ROLES = [['cmd', '#3390EC'], ['https', '#12A150'], ['all', '#FA4F28']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const own = store.get('tg4Site');
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === 0 ? 'sorry' : i === c.say.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="tg-sheet">
        <div className="kz-scene tg-end">
          <TgPhone bot={own ? Object.assign({}, KLUB, { name: UI.myBot }) : KLUB} msgs={[]} mbtn={own ? own.title : BTN_T} hl={curK === 'cmd' || curK === 'all' ? 'menu' : null}
            web={own ? { url: own.url, own: true, name: own.title } : SITE} cls="tg-endph" />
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
  { id: 's4', code: 'LEVEL-2', Comp: S4 },
  { id: 's5', code: 'SHOW', Comp: S5 },
  { id: 's6', code: 'LEVEL-1', Comp: S6 },
  { id: 's7', code: 'LEVEL-1', Comp: S7 },
  { id: 's8', code: 'CHECK', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
