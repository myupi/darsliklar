// =============================================================================
// ЭКРАНЫ УРОКА 3, ЧАСТЬ 2 КУРСА «TELEGRAM-БОТ» «Свои команды» (15.12.2026).
// Решение — docs/resheniya-tg/urok-03/reshenie.md. Слева чат хозяина с ботом (панель Manybot), справа — правила и чат друга.
// =============================================================================

const fillT = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (v && v[k] !== undefined ? v[k] : m));
const mm = (key, vars) => ({ k: key, text: fillT(M[key].text, vars), tr: M[key].tr });
const mmsg = (key, vars, id) => ({ id: id, from: 'bot', text: fillT(M[key].text, vars), tr: M[key].tr, old: true });
const sayTo = (chat, mine, reply, cb, ms) => { chat.push({ from: 'me', text: mine }); sfx('tap', true); chat.botSay(reply, cb, ms); };
// После ответа Manybot просит нажать Save (инструкция Medium 2021); потом — «сохранено».
const withSave = (chat, c, cb, ms) => chat.botSay(mm('askSave', { c: c }), () => chat.later(800 * ms1(), () => { chat.push({ from: 'me', text: 'Save' }); sfx('tap', true); chat.botSay(mm('saved', { c: c }), cb, 500); }), ms || 600);
const SAVE_MSGS = (c, id) => [mmsg('askSave', { c: c }, id), { id: id + 1, from: 'me', text: 'Save', old: true }, mmsg('saved', { c: c }, id + 2)];
const OWNER = () => [{ id: 1, from: 'me', text: '/start', old: true }, mmsg('owner', null, 2)];
const AT_MENU = () => OWNER().concat([{ id: 3, from: 'me', text: 'Custom Commands', old: true }, mmsg('cmdMenu', null, 4)]);
const AT_NAME = () => AT_MENU().concat([{ id: 5, from: 'me', text: 'Create Command', old: true }, mmsg('askName', null, 6)]);
const OWNER_BOT = Object.assign({}, KLUB, { sub: UI.ownerV });
const FRIEND_WHO = Object.assign({}, FRIEND, { pic: 'robot', sub: UI.friendV });
const JAD_DEF = L3('Dush, Chor, Juma 16:00', 'Пн, Ср, Пт 16:00', 'Mon, Wed, Fri 4 pm');
const cut = (s) => (s.length > 30 ? s.slice(0, 29) + '…' : s);
const rulesOf = (keys, jad) => keys.map((k) => ({ k: k, on: '/' + k, short: k === 'jadval' ? (jad ? cut(jad) : JAD_DEF) : SHORT[k] }));
const NAME_OK = (v) => /^\/?[A-Za-z0-9_]+$/.test(v);
const SL = (v) => (v.charAt(0) === '/' ? v : '/' + v);
const useMsgsRef = (msgs) => { const r = useRef(msgs); r.current = msgs; return r; };

// Правая колонка: правила бота и чат друга.
function RulesFriend({ rules, born, friend, hl }) {
  return (
    <div className="tg-side tg-rf">
      {rules.length ? <TgRules rules={rules} born={born} hl={hl} cls="is-small" /> : null}
      <TgMini who={FRIEND_WHO} msgs={friend} cls="is-big" />
    </div>
  );
}
const fr = (list) => list.map((m, i) => Object.assign({ id: i }, m));

// =============================================================================
// H2. КРЮЧОК — что конструктор может положить в ответ? Любой ответ; загадка «только текст».
// =============================================================================
function H2({ p }) {
  const pick = usePick();
  const c = C.h2;
  const log = useLog();
  const [rec, put] = useRec('h2');
  const solved = !!(rec && rec.done);
  const [ans, setAns] = useState(solved ? rec.k : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'think' : 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const choose = (k) => {
    if (!canTap || ans) return;
    sfx('tap', true); setAns(k); put({ done: true, k: k });
    log({ screenId: 'h2', type: 'hook-guess', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: k });
    sayNow(c.say[1], 'think');
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ans ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={ans ? c.askDone : c.ask} />
        <div className="kz-scene tg-quiz">
          <TgMini who={FRIEND_WHO} msgs={fr([{ from: 'me', text: '/narx' }, { from: 'sys', text: UI.silent }])} cls="is-big" />
          <div className="tg-opts is-col">
            {[['text', UI.oText], ['pic', UI.oPic], ['all', UI.oAll]].map(([k, l]) => (
              <button key={k} type="button" data-v={k} className={'kz-btn tg-opt' + (ans === k ? ' is-pick' : '')} disabled={!canTap || !!ans} onClick={() => choose(k)}>{pick(l)}</button>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S1. ПОКАЗ «НОВАЯ КОМАНДА» — Custom Commands → Create Command → /narx → ответ → правило → друг получает ответ.
// =============================================================================
function S1({ p }) {
  const pick = usePick();
  const c = C.s1;
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const doneMsgs = AT_NAME().concat([{ id: 7, from: 'me', text: '/narx', old: true }, mmsg('askReply', { c: '/narx' }, 8), { id: 9, from: 'me', text: NARX, old: true }].concat(SAVE_MSGS('/narx', 10)));
  const chat = useChat(OWNER_BOT, solved ? doneMsgs : OWNER());
  const [kb, setKb] = useState(solved ? null : PANEL);
  const [hl, setHl] = useState(null);
  const [rules, setRules] = useState(solved ? ['narx'] : []);
  const [friend, setFriend] = useState(solved ? [{ from: 'me', text: '/narx' }, { from: 'bot', text: NARX }] : []);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 200 * ms1(), act: () => setHl('kb:cmds') },
    { wait: 900 * ms1(), act: () => { setHl(null); setKb(null); sayTo(chat, 'Custom Commands', mm('cmdMenu'), () => { setKb(CMD_KB); setHl('kb:create'); }, 500); } },
    { wait: 1700 * ms1(), act: () => { setHl(null); setKb(null); sayTo(chat, 'Create Command', mm('askName'), null, 500); } },
    { wait: 1200 * ms1(), act: () => {} },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { wait: 300 * ms1(), act: () => sayTo(chat, '/narx', mm('askReply', { c: '/narx' }), null, 500) },
    { wait: 1400 * ms1(), act: () => { chat.push({ from: 'me', text: pick(NARX) }); sfx('tap', true); withSave(chat, '/narx', () => { sfx('ok', true); setRules(['narx']); }); } },
    { wait: 3300 * ms1(), act: () => {} },
    { say: [{ text: c.steps[2], pose: 'smile' }] },
    { wait: 300 * ms1(), act: () => { sfx('tap', true); setFriend([{ from: 'me', text: '/narx', born: true }]); } },
    { wait: 900 * ms1(), act: () => { sfx('pop', true); setFriend((f) => f.concat([{ from: 'bot', text: NARX, born: true }])); } },
    { say: [{ text: c.steps[3], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene tg-scene tg-own">
          <TgPhone bot={OWNER_BOT} msgs={chat.msgs} kb={kb} hl={hl} />
          <RulesFriend rules={rulesOf(rules)} born={rules.length && !solved ? 'narx' : null} friend={fr(friend)} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. «КАКОЕ ИМЯ ПРИМЕТ БОТ?» — три раунда; имя уходит боту, ответ — просьба ответа или отказ.
// =============================================================================
function S2({ p }) {
  const pick = usePick();
  const c = C.s2;
  const R0 = useChatRounds({ id: 's2', type: 'command-name', c, total: c.rounds.length });
  const chat = useChat(OWNER_BOT, AT_NAME());
  const R = c.rounds[R0.r];
  useEffect(() => { if (R0.r > 0) chat.setMsgs(AT_NAME()); }, [R0.r]); // eslint-disable-line react-hooks/exhaustive-deps
  const send = (o) => {
    if (!R0.live) return;
    R0.setBusy(true);
    const t = typeof o.t === 'object' ? pick(o.t) : o.t;
    sayTo(chat, t, o.k === 'ok' ? mm('askReply', { c: t }) : mm('badName'), () => R0.judge(o.k === 'ok', c.no[o.k]), 600);
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.T.msg} err={!!R0.T.msg} />
        <div className="kz-scene tg-scene">
          <TgPhone bot={OWNER_BOT} msgs={chat.msgs} />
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
// S3. «СВОЯ КОМАНДА» — ученик сам: Custom Commands, Create Command, /jadval, свой ответ; друг проверяет. Ввод в голос не идёт.
// =============================================================================
function S3({ p }) {
  const c = C.s3;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const chat = useChat(OWNER_BOT, solved ? rec.msgs : OWNER());
  const ref = useMsgsRef(chat.msgs);
  const [ph, setPh] = useState(solved ? 4 : 0);
  const [val, setVal] = useState('');
  const [busy, setBusy] = useState(false);
  const [jad, setJad] = useState(solved ? rec.v : '');
  const [friend, setFriend] = useState(solved ? [{ from: 'me', text: '/jadval' }, { from: 'bot', text: rec.v }] : []);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const live = canTap && !busy && !solved;
  const onKb = (b) => {
    if (!live) return;
    if (ph === 0) {
      if (b.k !== 'cmds') { T.miss(c.no.kb, sayNow); return; }
      setBusy(true); sayTo(chat, b.label, mm('cmdMenu'), () => { setBusy(false); T.setMsg(null); setPh(1); sayNow(c.say[1], 'smile'); }, 500);
    } else if (ph === 1) {
      if (b.k !== 'create') { T.miss(c.no.back, sayNow); return; }
      setBusy(true); sayTo(chat, b.label, mm('askName'), () => { setBusy(false); T.setMsg(null); setPh(2); T.lad.clear(); sayNow(c.say[2], 'explain'); }, 500);
    } else if (ph === 5) {
      if (b.k !== 'save') { T.miss(c.no.save, sayNow); return; }
      const v = jad;
      setBusy(true); sayTo(chat, 'Save', mm('saved', { c: '/jadval' }), () => {
        sfx('ok', true); T.setMsg(null); setPh(4); store.set('tg3Jadval', v);
        chat.later(700, () => { sfx('tap', true); setFriend([{ from: 'me', text: '/jadval', born: true }]); });
        chat.later(1500, () => {
          sfx('pop', true); setFriend((f) => f.concat([{ from: 'bot', text: v, born: true }])); setBusy(false);
          put({ done: true, v: v, msgs: ref.current.map((m) => Object.assign({}, m, { old: true })) });
          log(logOf(T, 's3', 'create-command', { len: v.length }));
          sayNow(c.right, 'cheer');
        });
      }, 500);
    }
  };
  const onSend = () => {
    const v = val.trim();
    if (!v || !live) return;
    if (ph === 2) {
      if (!NAME_OK(v)) { setVal(''); setBusy(true); sayTo(chat, v, mm('badName'), () => { setBusy(false); T.miss(c.no.format, sayNow); }, 500); return; }
      if (SL(v).toLowerCase() !== '/jadval') { T.miss(c.no.other, sayNow); return; }
      setVal(''); setBusy(true); T.hit();
      sayTo(chat, '/jadval', mm('askReply', { c: '/jadval' }), () => { setBusy(false); T.setMsg(null); setPh(3); sayNow(c.say[3], 'smile'); }, 500);
      return;
    }
    if (ph === 3) {
      if (v.length < 8 || !/\S\s+\S/.test(v)) { T.miss(c.no.short, sayNow); return; }
      setVal(''); setBusy(true); T.hit();
      sayTo(chat, v, mm('askSave', { c: '/jadval' }), () => { setJad(v); setBusy(false); T.setMsg(null); setPh(5); sayNow(c.say[4], 'smile'); }, 600);
    }
  };
  const ask = solved || ph === 4 ? c.askDone : c.ask[ph === 5 ? 4 : ph];
  const typing = ph === 2 || ph === 3;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ph === 2 ? (T.next() || ask) : ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={ask} hint={ph === 2 ? T.now() : T.msg} err={!!T.msg} />
        <div className={'kz-scene tg-scene tg-own' + (typing ? ' is-type' : '')}>
          <TgPhone bot={OWNER_BOT} msgs={chat.msgs} kb={ph === 0 ? PANEL : ph === 1 ? CMD_KB : ph === 5 ? SAVE_KB : null} onKb={live && (ph < 2 || ph === 5) ? onKb : null}
            hl={typing && live ? 'input' : null}
            input={typing || ph >= 4 ? { value: val, onChange: setVal, onSend: onSend, disabled: !live || !typing, ph: ph === 3 ? UI.phReply : ph === 2 ? UI.phName : UI.msgPh, max: 120 } : null} />
          <RulesFriend rules={rulesOf(ph === 4 ? ['jadval'] : [], jad)} born={ph === 4 ? 'jadval' : null} friend={fr(friend)} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОКАЗ «КАРТИНКА И ССЫЛКА» — /manzil с картой, /sayt со ссылкой; друг получает ответы.
// =============================================================================
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const chat = useChat(OWNER_BOT, AT_MENU());
  const [rules, setRules] = useState(solved ? ['narx', 'manzil', 'sayt'] : ['narx']);
  const [born, setBorn] = useState(null);
  const F_DONE = [{ from: 'me', text: '/manzil' }, { from: 'bot', pic: 'map' }, { from: 'bot', text: MANZIL }, { from: 'me', text: '/sayt' }, { from: 'bot', text: SAYT, link: SAYT_LINK }];
  const [friend, setFriend] = useState(solved ? F_DONE : []);
  const addF = (list) => setFriend((f) => f.concat(list.map((m) => Object.assign({ born: true }, m))));
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 300 * ms1(), act: () => sayTo(chat, 'Create Command', mm('askName'), null, 400) },
    { wait: 1100 * ms1(), act: () => sayTo(chat, '/manzil', mm('askReply', { c: '/manzil' }), null, 400) },
    { wait: 1200 * ms1(), act: () => { chat.push({ from: 'me', pic: 'map' }); sfx('tap', true); withSave(chat, '/manzil', () => { sfx('ok', true); setRules((r) => r.concat(['manzil'])); setBorn('manzil'); }); } },
    { wait: 3400 * ms1(), act: () => addF([{ from: 'me', text: '/manzil' }]) },
    { wait: 800 * ms1(), act: () => { sfx('pop', true); addF([{ from: 'bot', pic: 'map' }, { from: 'bot', text: MANZIL }]); } },
    { say: [{ text: c.steps[1], pose: 'smile' }] },
    { wait: 300 * ms1(), act: () => sayTo(chat, 'Create Command', mm('askName'), null, 400) },
    { wait: 1100 * ms1(), act: () => sayTo(chat, '/sayt', mm('askReply', { c: '/sayt' }), null, 400) },
    { wait: 1000 * ms1(), act: () => {} },
    { say: [{ text: c.steps[2], pose: 'explain' }] },
    { wait: 300 * ms1(), act: () => { chat.push({ from: 'me', text: pick(SAYT), link: SAYT_LINK }); sfx('tap', true); withSave(chat, '/sayt', () => { sfx('ok', true); setRules((r) => r.concat(['sayt'])); setBorn('sayt'); }); } },
    { wait: 3400 * ms1(), act: () => addF([{ from: 'me', text: '/sayt' }]) },
    { wait: 800 * ms1(), act: () => { sfx('pop', true); addF([{ from: 'bot', text: SAYT, link: SAYT_LINK }]); } },
    { say: [{ text: c.steps[3], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene tg-scene tg-own">
          <TgPhone bot={OWNER_BOT} msgs={chat.msgs} />
          <RulesFriend rules={rulesOf(rules)} born={born} friend={fr(friend)} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. «ТЕКСТ, КАРТИНКА ИЛИ ССЫЛКА?» — три задачи.
// =============================================================================
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const R0 = useRounds({ id: 's5', type: 'reply-kind', c, total: c.rounds.length, getNo: (r, k) => c.no[k] });
  const R = c.rounds[R0.r];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.msg} err={!!R0.msg} />
        <div className="kz-scene tg-quiz">
          <RoundDots n={c.rounds.length} r={R0.r} ok={!!R0.okK} />
          <div key={R0.r} className="tg-goal kz-a-drop"><span>{pick(UI.goal)}</span><b>{pick(R.q)}</b></div>
          <div className="tg-opts is-3">
            {[['text', UI.tText], ['pic', UI.tPic], ['link', UI.tLink]].map(([k, l]) => (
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
// S6. «ОТВЕТ КАРТИНКОЙ» — ученик пишет /robot и выбирает картинку робота; друг получает картинку.
// =============================================================================
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const doneMsgs = AT_NAME().concat([{ id: 7, from: 'me', text: '/robot', old: true }, mmsg('askReply', { c: '/robot' }, 8), { id: 9, from: 'me', pic: 'robot', old: true }].concat(SAVE_MSGS('/robot', 10)));
  const chat = useChat(OWNER_BOT, solved ? doneMsgs : AT_NAME());
  const [ph, setPh] = useState(solved ? 2 : 0);
  const [val, setVal] = useState('');
  const [busy, setBusy] = useState(false);
  const [bad, setBad] = useState(null);
  const [friend, setFriend] = useState(solved ? [{ from: 'me', text: '/robot' }, { from: 'bot', pic: 'robot' }] : []);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const live = canTap && !busy && !solved;
  const onSend = () => {
    const v = val.trim();
    if (!v || !live || ph !== 0) return;
    if (!NAME_OK(v)) { setVal(''); setBusy(true); sayTo(chat, v, mm('badName'), () => { setBusy(false); T.miss(c.no.format, sayNow); }, 500); return; }
    if (SL(v).toLowerCase() !== '/robot') { T.miss(c.no.other, sayNow); return; }
    setVal(''); setBusy(true); T.hit();
    sayTo(chat, '/robot', mm('askReply', { c: '/robot' }), () => { setBusy(false); T.setMsg(null); setPh(1); sayNow(c.say[1], 'smile'); }, 500);
  };
  const onPic = (k) => {
    if (!live || ph !== 1) return;
    if (k !== 'robot') { setBad(k); setTimeout(() => setBad(null), 600); T.miss(c.no.pic, sayNow); return; }
    T.hit(); setBusy(true);
    chat.push({ from: 'me', pic: 'robot' }); sfx('tap', true);
    chat.botSay(mm('askSave', { c: '/robot' }), () => { setBusy(false); T.setMsg(null); setPh(3); sayNow(c.say[2], 'smile'); }, 600);
  };
  const onSave = (b) => {
    if (!live || ph !== 3) return;
    if (b && b.k !== 'save') { T.miss(c.no.save, sayNow); return; }
    setBusy(true);
    sayTo(chat, 'Save', mm('saved', { c: '/robot' }), () => {
      sfx('ok', true); T.setMsg(null); setPh(2);
      chat.later(700, () => { sfx('tap', true); setFriend([{ from: 'me', text: '/robot', born: true }]); });
      chat.later(1500, () => {
        sfx('pop', true); setFriend((f) => f.concat([{ from: 'bot', pic: 'robot', born: true }])); setBusy(false);
        put({ done: true }); log(logOf(T, 's6', 'picture-command'));
        sayNow(c.right, 'cheer');
      });
    }, 600);
  };
  const ask = solved || ph === 2 ? c.askDone : c.ask[ph === 3 ? 2 : ph];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ph === 0 ? (T.next() || ask) : ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={ask} hint={ph === 0 ? T.now() : T.msg} err={!!T.msg} />
        <div className={'kz-scene tg-scene tg-own' + (ph === 0 ? ' is-type' : '')}>
          <TgPhone bot={OWNER_BOT} msgs={chat.msgs} hl={ph === 0 && live ? 'input' : ph === 3 && live ? 'kb:save' : null} kb={ph === 3 ? SAVE_KB : null} onKb={live && ph === 3 ? onSave : null}
            input={{ value: val, onChange: setVal, onSend: onSend, disabled: !live || ph !== 0, ph: ph === 0 ? UI.phName : UI.msgPh, max: 40 }} />
          <div className="tg-side tg-rf">
            {ph === 1 ? (
              <div className="tg-gal kz-a-drop">
                <span>{pick(UI.gallery)}</span>
                <div>{GALLERY.map((k) => <button key={k} type="button" data-v={k} className={'tg-gpic' + (bad === k ? ' is-bad' : '')} disabled={!live} onClick={() => onPic(k)}>{TG_PICS[k]}</button>)}</div>
              </div>
            ) : ph === 2 ? <TgRules rules={rulesOf(['robot'])} born="robot" cls="is-small" /> : null}
            <TgMini who={FRIEND_WHO} msgs={fr(friend)} cls="is-big" />
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. «ПОЧЕМУ БОТ НЕ ОТВЕТИЛ?» — опечатка, нет косой черты, команды нет.
// =============================================================================
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const R0 = useRounds({ id: 's7', type: 'why-silent', c, total: c.rounds.length, getNo: (r) => c.no[c.rounds[r].a] });
  const R = c.rounds[R0.r];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.msg} err={!!R0.msg} />
        <div className="kz-scene tg-why">
          <RoundDots n={c.rounds.length} r={R0.r} ok={!!R0.okK} />
          <div key={R0.r} className="tg-why-row kz-a-drop">
            <TgRules rules={rulesOf(R.rules)} cls="is-small" />
            <TgMini who={FRIEND_WHO} msgs={fr([{ from: 'me', text: R.msg }, { from: 'sys', text: UI.silent }])} cls="is-big" />
          </div>
          <div className="tg-opts is-col">
            {[['typo', UI.rTypo], ['slash', UI.rSlash], ['none', UI.rNone]].map(([k, l]) => (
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
// E2. ВЫВОД — разгадка «не только текст»; все правила бота, плашки, следующий урок.
// =============================================================================
const E2_ROLES = [['create', '#F0A030'], ['all', '#3390EC'], ['exact', '#12A150']];
function E2({ p }) {
  const pick = usePick();
  const c = C.e2;
  const store = useStore();
  const jad = store.get('tg3Jadval') || '';
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === 0 ? 'sorry' : i === c.say.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="tg-sheet">
        <div className="kz-scene tg-end">
          <TgRules rules={rulesOf(['narx', 'jadval', 'manzil', 'sayt', 'robot'], jad)} hl={curK === 'all' ? 'manzil' : null} />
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
  { id: 's3', code: 'LEVEL-2', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: S4 },
  { id: 's5', code: 'LEVEL-1', Comp: S5 },
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'CHECK', Comp: S7 },
  { id: 'e2', code: 'ACHIEVEMENT', Comp: E2 }
];
