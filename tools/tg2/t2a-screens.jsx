// =============================================================================
// ЭКРАНЫ УРОКА 2, ЧАСТЬ 1 КУРСА «TELEGRAM-БОТ» «BotFather: создаём своего бота» (15.12.2026).
// Решение — docs/resheniya-tg/urok-02/reshenie.md. BotFather говорит по-английски, как настоящий; под сообщением — перевод.
// =============================================================================

const fillT = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (v && v[k] !== undefined ? v[k] : m));
const fm = (key, vars) => ({ k: key, text: fillT(F[key].text, vars), tr: F[key].tr });
const fmsg = (key, vars, id) => ({ id: id, from: 'bot', text: fillT(F[key].text, vars), tr: F[key].tr, old: true });
const KODI_U = 'RobotKlubiUz_bot';
// Отправить своё сообщение и получить заданный ответ BotFather.
const sayTo = (chat, mine, reply, cb, ms) => { chat.push({ from: 'me', text: mine }); sfx('tap', true); chat.botSay(reply, cb, ms); };
const KLUB_N = L3('Robot klubi', 'Робот-клуб', 'Robot Club');
const START_F = () => [{ id: 1, from: 'me', text: '/start', old: true }, fmsg('start', null, 2)];

// =============================================================================
// S1. КРЮЧОК — Коди хочет бота и думает, что нужен код (загадка); ученик открывает BotFather и жмёт START.
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const chat = useChat(FATHER, solved ? START_F() : []);
  const [started, setStarted] = useState(solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'smile' : 'think' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const onStart = () => {
    if (!canTap || started) return;
    setStarted(true);
    sayTo(chat, '/start', fm('start'), () => {
      put({ done: true });
      log({ screenId: 's1', type: 'hook-father', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
      sayNow(c.say[1], 'smile');
    }, 500);
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved || started ? c.askDone : c.ask} />
        <div className="kz-scene tg-scene is-one">
          <TgPhone bot={FATHER} msgs={chat.msgs} start={!started} onStart={canTap ? onStart : null} hl={!started && canTap ? 'start' : null} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «НАСТОЯЩИЙ BOTFATHER» — поиск: несколько ботов; галочка; username ровно BotFather; остальные — подделки.
// =============================================================================
const S2_ITEMS = ['rr', 'real', 'pro', 'uz'];
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [hl, setHl] = useState(solved ? 'fakes' : null);
  const [shown, setShown] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  useEffect(() => { if (!solved) { const t = setTimeout(() => setShown(true), reduceMotion() ? 50 : 700); return () => clearTimeout(t); } return undefined; }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 300 * ms1(), act: () => { sfx('blip', true); setHl('real'); } },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { say: [{ text: c.steps[2], pose: 'point' }] },
    { wait: 200 * ms1(), act: () => setHl('fakes') },
    { say: [{ text: c.steps[3], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className={'kz-scene tg-scene is-one' + (hl === 'fakes' ? ' is-fakes' : '')}>
          {shown ? <TgSearch q="BotFather" items={S2_ITEMS.map((k) => FAKES[k])} hl={hl ? 'real' : null} /> : <TgSearch q="BotFather" items={[]} />}
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. «КАКОЙ BOTFATHER НАСТОЯЩИЙ?» — три списка поиска; промах — причина подделки.
// =============================================================================
function S3({ p }) {
  const c = C.s3;
  const R0 = useRounds({ id: 's3', type: 'find-father', c, total: c.rounds.length, getNo: (r, k) => c.no[k] });
  const R = c.rounds[R0.r];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.msg} err={!!R0.msg} />
        <div className="kz-scene tg-quiz">
          <RoundDots n={c.rounds.length} r={R0.r} ok={R0.okK} />
          <TgSearch key={R0.r} q="BotFather" items={R.items.map((k) => FAKES[k])} bad={R0.bad} ok={R0.okK || (R0.solved ? 'real' : null)}
            onPick={R0.canTap && !R0.solved && !R0.okK ? (k) => R0.tap(k, 'real') : null} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОКАЗ «/newbot» — имя, username без bot (отказ), верный username, Done и токен (скрыт).
// =============================================================================
function S4({ p }) {
  const c = C.s4;
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const doneMsgs = START_F().concat([
    { id: 3, from: 'me', text: '/newbot', old: true }, fmsg('name', null, 4), { id: 5, from: 'me', text: KLUB_N, old: true }, fmsg('uname', null, 6),
    { id: 7, from: 'me', text: 'RobotKlubiUz', old: true }, fmsg('end', null, 8), { id: 9, from: 'me', text: KODI_U, old: true }, fmsg('done', { u: KODI_U, t: tgMask(KODI_TOKEN) }, 10)
  ]);
  const chat = useChat(FATHER, solved ? doneMsgs : START_F());
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 1300 * ms1(), act: () => sayTo(chat, '/newbot', fm('name'), null, 500) },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { wait: 1300 * ms1(), act: () => sayTo(chat, KLUB_N, fm('uname'), null, 500) },
    { say: [{ text: c.steps[2], pose: 'point' }] },
    { wait: 1300 * ms1(), act: () => sayTo(chat, 'RobotKlubiUz', fm('end'), null, 500) },
    { say: [{ text: c.steps[3], pose: 'think' }] },
    { wait: 1500 * ms1(), act: () => sayTo(chat, KODI_U, fm('done', { u: KODI_U, t: tgMask(KODI_TOKEN) }), null, 600) },
    { say: [{ text: c.steps[4], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene tg-scene is-one">
          <TgPhone bot={FATHER} msgs={chat.msgs} input={{ value: '', onChange: () => {}, onSend: () => {}, disabled: true }} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. «КАКОЙ USERNAME ПРИМЕТ BOTFATHER?» — три раунда; выбранный уходит BotFather, ответ — как у настоящего.
// =============================================================================
const S5_BASE = () => [{ id: 3, from: 'me', text: '/newbot', old: true }, fmsg('name', null, 4), { id: 5, from: 'me', text: KLUB_N, old: true }, fmsg('uname', null, 6)];
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const R0 = useChatRounds({ id: 's5', type: 'pick-username', c, total: c.rounds.length });
  const chat = useChat(FATHER, S5_BASE());
  const R = c.rounds[R0.r];
  useEffect(() => { if (R0.r > 0) chat.setMsgs(S5_BASE()); }, [R0.r]); // eslint-disable-line react-hooks/exhaustive-deps
  const send = (o) => {
    if (!R0.live) return;
    R0.setBusy(true);
    const u = typeof o.u === 'object' ? pick(o.u) : o.u;
    const reply = o.k === 'ok' ? fm('done', { u: u, t: tgMask(KODI_TOKEN) }) : fm(o.k === 'space' || o.k === 'dash' || o.k === 'cyr' ? 'bad' : o.k);
    sayTo(chat, u, reply, () => R0.judge(o.k === 'ok', c.no[o.k]), 600);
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
              {R.opts.map((o) => (
                <button key={R0.r + o.k} type="button" data-v={o.k} className="tg-chip is-u" disabled={!R0.live} onClick={() => send(o)}>{typeof o.u === 'object' ? pick(o.u) : o.u}</button>
              ))}
            </div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. «СВОЙ БОТ» — ученик печатает имя и username; BotFather проверяет по своим правилам. Введённое в голос не идёт.
// =============================================================================
const S6_BASE = () => [{ id: 3, from: 'me', text: '/newbot', old: true }, fmsg('name', null, 4)];
const myToken = () => { const d = '0123456789', a = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'; let t = '6'; for (let i = 0; i < 9; i += 1) t += d[Math.floor(Math.random() * 10)]; t += ':AA'; for (let i = 0; i < 32; i += 1) t += a[Math.floor(Math.random() * a.length)]; return t; };
function S6({ p }) {
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const chat = useChat(FATHER, solved ? rec.msgs : S6_BASE());
  const msgsRef = useRef(chat.msgs);
  msgsRef.current = chat.msgs;
  const [phase, setPhase] = useState(solved ? 'done' : 'name');
  const [val, setVal] = useState('');
  const [busy, setBusy] = useState(false);
  const tok = useRef(myToken());
  const nameRef = useRef('');
  const store = useStore();
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const onSend = () => {
    const v = val.trim();
    if (!v || busy || !canTap || phase === 'done') return;
    setVal(''); setBusy(true);
    if (phase === 'name') {
      nameRef.current = v;
      sayTo(chat, v, fm('uname'), () => { setBusy(false); setPhase('uname'); sayNow(c.say[1], 'smile'); }, 600);
      return;
    }
    const res = tgUname(v);
    // QA 15.12.2026: разбор называет одну настоящую причину, а не все правила сразу.
    const why = res !== 'bad' ? res : !/^[A-Za-z0-9_]+$/.test(v) ? 'bad' : v.length < 5 ? 'len' : v.length > 32 ? 'long' : 'first';
    sayTo(chat, v, res === 'ok' ? fm('done', { u: v, t: tgMask(tok.current) }) : fm(res), () => {
      setBusy(false);
      if (res !== 'ok') { T.miss(c.no[why] || c.no.bad, sayNow); return; }
      T.hit(); sfx('ok', true); setPhase('done');
      store.set('tg2Bot', { name: nameRef.current, u: v, t: tok.current });   // итог урока показывает бота ученика
      setTimeout(() => put({ done: true, msgs: msgsRef.current.map((m) => Object.assign({}, m, { old: true })) }), 0);
      log(logOf(T, 's6', 'create-bot'));
      sayNow(c.right, 'cheer');
    }, 600);
  };
  const ask = phase === 'done' ? c.askDone : phase === 'uname' ? c.askUname : c.askName;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={phase === 'uname' ? (T.next() || ask) : ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={ask} hint={phase === 'uname' ? T.now() : null} err={!!T.msg} />
        <div className="kz-scene tg-scene is-one is-type">
          <TgPhone bot={FATHER} msgs={chat.msgs} hl={phase !== 'done' && canTap ? 'input' : null}
            input={{ value: val, onChange: setVal, onSend: onSend, disabled: !canTap || busy || phase === 'done', ph: phase === 'uname' ? UI.phUname : phase === 'name' ? UI.phName : UI.msgPh, max: phase === 'uname' ? 40 : 64 }} />
        </div>
      </Sheet>
    </StageB>
  );
}

// Карточка токена: ok — у тебя; shot — скриншот с закрашенной строкой; leak — попал в чат; new — старый не работает, новый.
const TgKeyIco = () => <svg viewBox="0 0 24 24" className="tg-key" aria-hidden="true"><circle cx="8" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M12.5 12H21M18 12v3.5M21 12v2.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>;
function TokenCard({ st, mini, tok }) {
  const pick = usePick();
  return (
    <div className={'tg-tok is-' + st + (mini ? ' is-mini' : '')} translate="no">
      <div className="tg-tok-h"><TgKeyIco /><b>{pick(UI.token)}</b><span className="tg-tok-c">{pick(st === 'leak' ? UI.tokenLeak : st === 'new' ? UI.tokenNew : st === 'shot' ? UI.shot : UI.tokenOk)}</span></div>
      {st === 'shot' ? (
        <div className="tg-shot">
          <i /><i className="is-s" /><span className="tg-shot-tok"><em>{tgMask(KODI_TOKEN)}</em><b className="tg-paint" /></span><i className="is-s" />
        </div>
      ) : (
        <>
          <code className={'tg-tok-v' + (st === 'new' ? ' is-old' : '')}>{tgMask(tok || KODI_TOKEN)}</code>
          {st === 'new' ? <><span className="tg-tok-old">{pick(UI.tokenOld)}</span><code className="tg-tok-v is-new">{tgMask(KODI_TOKEN2)}</code></> : null}
        </>
      )}
    </div>
  );
}

// =============================================================================
// S7. ПОКАЗ «ТОКЕН» — ключ от бота; скриншот — закрашиваем; утёк — /revoke, выбор бота, новый токен.
// =============================================================================
function S7({ p }) {
  const c = C.s7;
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const base = [{ id: 9, from: 'me', text: KODI_U, old: true }, fmsg('done', { u: KODI_U, t: tgMask(KODI_TOKEN) }, 10)];
  const chat = useChat(FATHER, solved ? base.concat([{ id: 11, from: 'me', text: '/revoke', old: true }, { id: 12, from: 'bot', text: F.pickRevoke.text, tr: F.pickRevoke.tr, btns: [{ k: 'b', label: '@' + KODI_U }], used: true, old: true }, fmsg('revoke', { t: tgMask(KODI_TOKEN2) }, 13)]) : base);
  const msgsRef = useRef(chat.msgs);
  msgsRef.current = chat.msgs;
  const [st, setSt] = useState(solved ? 'new' : 'ok');
  const [hl, setHl] = useState(null);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 300 * ms1(), act: () => setSt('shot') },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { wait: 300 * ms1(), act: () => { sfx('soft', true); setSt('leak'); } },
    { say: [{ text: c.steps[2], pose: 'explain' }] },
    { wait: 1300 * ms1(), act: () => sayTo(chat, '/revoke', { k: 'pick', text: F.pickRevoke.text, tr: F.pickRevoke.tr, btns: [{ k: 'b', label: '@' + KODI_U }] }, null, 500) },
    { wait: 900 * ms1(), act: () => setHl('btn:b') },
    { wait: 1300 * ms1(), act: () => { const m = lastBtnMsg(msgsRef.current); setHl(null); if (m) { chat.setMsgs((x) => x.map((y) => (y.id === m.id ? Object.assign({}, y, { used: true }) : y))); sfx('tap', true); chat.botSay(fm('revoke', { t: tgMask(KODI_TOKEN2) }), null, 500); } } },
    { wait: 600 * ms1(), act: () => { sfx('ok', true); setSt('new'); } },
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
          <TgPhone bot={FATHER} msgs={chat.msgs} hl={hl} />
          <div className="tg-side"><TokenCard st={st} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6S. «БЕЗОПАСНЫЙ БОТ» (21.12.2026, проверка модуля Б-2, Б-3) — три правила и три раунда: username, описание, аккаунт.
// =============================================================================
function S6S({ p }) {
  const pick = usePick();
  const c = C.s6s;
  const R0 = useRounds({ id: 's6s', type: 'bot-safety', c, total: c.rounds.length, getNo: (r, k) => c.rounds[r].no[+String(k).slice(1)] });
  const R = c.rounds[R0.r];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.msg} err={!!R0.msg} />
        <div className="kz-scene tg-quiz">
          <div className="tg-safe">{c.rules.map((x, i) => <span key={i} className="tg-safe-r"><i aria-hidden="true">{i + 1}</i>{pick(x)}</span>)}</div>
          <RoundDots n={c.rounds.length} r={R0.r} ok={!!R0.okK} />
          <div key={R0.r} className="tg-goal kz-a-drop"><span>{pick(UI.goal)}</span><b>{pick(R.q)}</b></div>
          <div className="tg-opts is-col">
            {R.opts.map((o, i) => (
              <button key={R0.r + '-' + i} type="button" data-v={'o' + i} translate="no" className={'kz-btn tg-opt' + (R0.okK === 'o' + i || (R0.solved && i === R.a) ? ' is-ok' : '') + (R0.bad === 'o' + i ? ' is-bad' : '')}
                disabled={!R0.canTap || R0.solved || !!R0.okK} onClick={() => R0.tap('o' + i, 'o' + R.a)}>{pick(o)}</button>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. «ЧТО ДЕЛАТЬ С ТОКЕНОМ?» — три случая, по три ответа.
// =============================================================================
function S8({ p }) {
  const pick = usePick();
  const c = C.s8;
  const R0 = useRounds({ id: 's8', type: 'token-safety', c, total: c.rounds.length, getNo: (r, k) => c.rounds[r].no[+String(k).slice(1)] });
  const R = c.rounds[R0.r];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.msg} err={!!R0.msg} />
        <div className="kz-scene tg-quiz">
          <RoundDots n={c.rounds.length} r={R0.r} ok={!!R0.okK} />
          <div key={R0.r} className="tg-goal kz-a-drop"><span>{pick(UI.goal)}</span><b>{pick(R.q)}</b></div>
          <div className="tg-opts is-col">
            {R.opts.map((o, i) => (
              <button key={R0.r + '-' + i} type="button" data-v={'o' + i} className={'kz-btn tg-opt' + (R0.okK === 'o' + i || (R0.solved && i === R.a) ? ' is-ok' : '') + (R0.bad === 'o' + i ? ' is-bad' : '')}
                disabled={!R0.canTap || R0.solved || !!R0.okK} onClick={() => R0.tap('o' + i, 'o' + R.a)}>{pick(o)}</button>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка «без кода»; паспорт бота Коди, плашки, следующий урок.
// =============================================================================
const E1_ROLES = [['father', '#3390EC'], ['newbot', '#FA4F28'], ['uname', '#7B5CD6'], ['token', '#12A150']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === 0 ? 'sorry' : i === c.say.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  const store = useStore();
  const my = store.get('tg2Bot');
  const bname = my && my.name ? my.name : pick(KLUB_N);
  const ini = bname.replace(/[^A-Za-z0-9\u0400-\u04FF ]/g, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || 'RK';
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="tg-sheet">
        <div className="kz-scene tg-end">
          <div className="tg-pass" translate="no">
            <TgAva ini={ini} col="#7B5CD6" big />
            <span className="tg-hn"><b>{bname}</b><span className={'tg-sub' + (curK === 'uname' ? ' is-on' : '')}>@{my ? my.u : KODI_U}</span></span>
            <TokenCard st="ok" mini tok={my ? my.t : null} />
          </div>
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
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's6s', code: 'LEVEL-1', Comp: S6S },
  { id: 's7', code: 'SHOW', Comp: S7 },
  { id: 's8', code: 'CHECK', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
