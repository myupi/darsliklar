// =============================================================================
// ЭКРАНЫ УРОКА 4, ЧАСТЬ 2 КУРСА «TELEGRAM-БОТ» «Кнопки меню и ключевые слова» (15.12.2026).
// Решение — docs/resheniya-tg/urok-04/reshenie.md. Слева чат хозяина с ботом (панель Manybot), справа — правила и чат друга с кнопками.
// =============================================================================

const mm = (key) => ({ k: key, text: M[key].text, tr: M[key].tr });
const mmsg = (key, id) => ({ id: id, from: 'bot', text: M[key].text, tr: M[key].tr, old: true });
const sayTo = (chat, mine, reply, cb, ms) => { chat.push({ from: 'me', text: mine }); sfx('tap', true); chat.botSay(reply, cb, ms); };
const OWNER = () => [{ id: 1, from: 'me', text: '/start', old: true }, mmsg('owner', 2)];
const OWNER_CC = () => OWNER().concat([{ id: 3, from: 'me', text: 'Custom Commands', old: true }, mmsg('cmdMenu', 4)]);
const AT_MENU = () => OWNER_CC().concat([{ id: 11, from: 'me', text: 'Config. Main Menu', old: true }, mmsg('mainMenu', 12)]);
const OWNER_BOT = Object.assign({}, KLUB, { sub: UI.ownerV });
const FRIEND_WHO = Object.assign({}, FRIEND, { pic: 'robot', sub: UI.friendV });
const KB_NARX = { k: 'narx', label: NARX_B };
const KB_JADVAL = { k: 'jadval', label: JADVAL_B };
const R_NARX = { k: 'narx', on: NARX_B, short: SHORT_NARX };
const R_JADVAL = { k: 'jadval', on: JADVAL_B, short: SHORT_JADVAL };
const R_MANZIL = { k: 'manzil', on: '/manzil', short: SHORT_MANZIL };
const cut = (s) => (s.length > 30 ? s.slice(0, 29) + '…' : s);
const fr = (list) => list.map((m, i) => Object.assign({ id: i }, m));
const useMsgsRef = (msgs) => { const r = useRef(msgs); r.current = msgs; return r; };

// Правая колонка: правила бота и чат друга с кнопками внизу.
function RulesFriend({ rules, born, friend, kb, kbHl, start, hl }) {
  return (
    <div className="tg-side tg-rf">
      {rules && rules.length ? <TgRules rules={rules} born={born} hl={hl} cls="is-small" /> : null}
      <TgMini who={FRIEND_WHO} msgs={fr(friend)} cls="is-big" kb={kb} kbHl={kbHl} start={start} />
    </div>
  );
}

// =============================================================================
// H2. КРЮЧОК — друг написал «narx» без косой черты, бот молчит; угадай, как помочь; загадка «учить наизусть».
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
          <TgMini who={FRIEND_WHO} msgs={fr([{ from: 'me', text: 'narx' }, { from: 'sys', text: UI.silent }])} cls="is-big" />
          <div className="tg-opts is-col">
            {[['learn', UI.gLearn], ['btns', UI.gButtons], ['idk', UI.gIdk]].map(([k, l]) => (
              <button key={k} type="button" data-v={k} className={'kz-btn tg-opt' + (ans === k ? ' is-pick' : '')} disabled={!canTap || !!ans} onClick={() => choose(k)}>{pick(l)}</button>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S1. ПОКАЗ «КНОПКА МЕНЮ» — Config. Main Menu → Add Menu Item → команда /narx → «Narxlar»; у друга кнопка внизу; нажал — слово ушло, ответ.
// =============================================================================
function S1({ p }) {
  const pick = usePick();
  const c = C.s1;
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const doneMsgs = AT_MENU().concat([{ id: 5, from: 'me', text: '+ Add Menu Item +', old: true }, mmsg('pickCmd', 6), { id: 7, from: 'me', text: '/narx', old: true }, mmsg('askItem', 8), { id: 9, from: 'me', text: NARX_B, old: true }, mmsg('itemSaved', 10)]);
  const chat = useChat(OWNER_BOT, solved ? doneMsgs : OWNER_CC());
  const [kb, setKb] = useState(solved ? null : CMD_KB);
  const [hl, setHl] = useState(null);
  const [rules, setRules] = useState(solved ? [R_NARX] : []);
  const [fkb, setFkb] = useState(solved ? [KB_NARX] : []);
  const [kbHl, setKbHl] = useState(null);
  const [friend, setFriend] = useState(solved ? [{ from: 'me', text: NARX_B }, { from: 'bot', text: NARX }] : []);
  const stage = useRef(0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 200 * ms1(), act: () => setHl('kb:menu') },
    { wait: 900 * ms1(), act: () => { const n = ++stage.current; setHl(null); setKb(null); sayTo(chat, 'Config. Main Menu', mm('mainMenu'), () => { if (stage.current === n) { setKb(MENU_KB); setHl('kb:add'); } }, 500); } },
    { wait: 1700 * ms1(), act: () => { const n = ++stage.current; setHl(null); setKb(null); sayTo(chat, '+ Add Menu Item +', mm('pickCmd'), () => { if (stage.current === n) setKb(CMD_PICK); }, 500); } },
    { wait: 1200 * ms1(), act: () => {} },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { wait: 200 * ms1(), act: () => setHl('kb:narx') },
    { wait: 900 * ms1(), act: () => { ++stage.current; setHl(null); setKb(null); sayTo(chat, '/narx', mm('askItem'), null, 500); } },
    { wait: 1300 * ms1(), act: () => sayTo(chat, pick(NARX_B), mm('itemSaved'), () => { sfx('ok', true); setRules([R_NARX]); setFkb([Object.assign({ born: true }, KB_NARX)]); }, 600) },
    { wait: 1300 * ms1(), act: () => setKbHl('narx') },
    { say: [{ text: c.steps[2], pose: 'smile' }] },
    { wait: 300 * ms1(), act: () => { sfx('tap', true); setKbHl(null); setFriend([{ from: 'me', text: NARX_B, born: true }]); } },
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
          <RulesFriend rules={rules} born={rules.length && !solved ? 'narx' : null} friend={friend} kb={fkb} kbHl={kbHl} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. «ЧТО БУДЕТ?» — кнопка внизу, кнопка-сайт, команда; три раунда.
// =============================================================================
function S2({ p }) {
  const pick = usePick();
  const c = C.s2;
  const R0 = useRounds({ id: 's2', type: 'button-kinds', c, total: c.rounds.length, getNo: (r, k) => c.no[k] });
  const R = c.rounds[R0.r];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.msg} err={!!R0.msg} />
        <div className="kz-scene tg-quiz">
          <RoundDots n={c.rounds.length} r={R0.r} ok={!!R0.okK} />
          <div key={R0.r} className="tg-goal kz-a-drop"><span>{pick(UI.goal)}</span><b>{pick(R.q)}</b></div>
          <div className="tg-opts is-col">
            {[['word', UI.oWord], ['site', UI.oSite], ['cmd', UI.oCmd]].map(([k, l]) => (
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
// S3. «СВОЯ КНОПКА» — Config. Main Menu → Add Menu Item → команда /jadval → название «Jadval»; друг нажимает. Ввод в голос не идёт.
// =============================================================================
function S3({ p }) {
  const pick = usePick();
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const chat = useChat(OWNER_BOT, solved ? rec.msgs : OWNER_CC());
  const ref = useMsgsRef(chat.msgs);
  const [ph, setPh] = useState(solved ? 4 : 0);
  const [val, setVal] = useState('');
  const [busy, setBusy] = useState(false);
  const [fkb, setFkb] = useState(solved ? [KB_NARX, KB_JADVAL] : [KB_NARX]);
  const [kbHl, setKbHl] = useState(null);
  const [friend, setFriend] = useState(solved ? [{ from: 'me', text: JADVAL_B }, { from: 'bot', text: JADVAL }] : []);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const live = canTap && !busy && !solved;
  const go = (label, reply, nph, line, pose) => { setBusy(true); sayTo(chat, label, reply, () => { setBusy(false); setPh(nph); if (nph === 3) T.lad.clear(); sayNow(line, pose); }, 500); };
  const onKb = (b) => {
    if (!live) return;
    if (ph === 0) { if (b.k !== 'menu') { T.miss(c.no.kb, sayNow); return; } go(b.label, mm('mainMenu'), 1, c.say[1], 'smile'); }
    else if (ph === 1) { if (b.k !== 'add') { T.miss(c.no.back, sayNow); return; } go(b.label, mm('pickCmd'), 2, c.say[2], 'explain'); }
    else if (ph === 2) { if (b.k !== 'jadval') { T.miss(c.no[b.k] || c.no.back, sayNow); return; } go(b.label, mm('askItem'), 3, c.say[3], 'smile'); }
  };
  const onSend = () => {
    const v = val.trim();
    if (!v || !live || ph !== 3) return;
    if (v.charAt(0) === '/') { T.miss(c.no.slash, sayNow); return; }
    if (v.toLowerCase() !== pick(JADVAL_B).toLowerCase()) { T.miss(c.no.other, sayNow); return; }
    setVal(''); setBusy(true); T.hit();
    sayTo(chat, v, mm('itemSaved'), () => {
      sfx('ok', true); T.setMsg(null); setPh(4);
      setFkb([KB_NARX, Object.assign({ born: true }, KB_JADVAL)]);
      chat.later(800, () => setKbHl('jadval'));
      chat.later(1700, () => { sfx('tap', true); setKbHl(null); setFriend([{ from: 'me', text: JADVAL_B, born: true }]); });
      chat.later(2500, () => {
        sfx('pop', true); setFriend((f) => f.concat([{ from: 'bot', text: JADVAL, born: true }])); setBusy(false);
        put({ done: true, msgs: ref.current.map((m) => Object.assign({}, m, { old: true })) });
        log(logOf(T, 's3', 'menu-item', { len: v.length }));
        sayNow(c.right, 'cheer');
      });
    }, 600);
  };
  const ask = solved || ph === 4 ? c.askDone : c.ask[ph];
  const typing = ph === 3;
  const rules = [R_NARX].concat(ph === 4 ? [R_JADVAL] : []);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={typing ? (T.next() || ask) : ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={ask} hint={typing ? T.now() : T.msg} err={!!T.msg} />
        <div className={'kz-scene tg-scene tg-own' + (typing ? ' is-type' : '')}>
          <TgPhone bot={OWNER_BOT} msgs={chat.msgs} kb={ph === 0 ? CMD_KB : ph === 1 ? MENU_KB : ph === 2 ? CMD_PICK : null} onKb={live && ph < 3 ? onKb : null}
            hl={typing && live ? 'input' : null}
            input={ph >= 3 ? { value: val, onChange: setVal, onSend: onSend, disabled: !live || !typing, ph: UI.phBtn, max: 40 } : null} />
          <RulesFriend rules={rules} born={ph === 4 ? 'jadval' : null} friend={friend} kb={fkb} kbHl={kbHl} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОКАЗ «ПОСТ» — Send New Post to Subscribers → текст → Send; друг ничего не писал — пост пришёл сам.
// =============================================================================
const AT_POST = (text) => OWNER().concat([{ id: 3, from: 'me', text: 'Send New Post to Subscribers', old: true }, mmsg('askPost', 4), { id: 5, from: 'me', text: text, old: true }, { id: 7, from: 'me', text: 'Send Post to Subscribers', old: true }, mmsg('postSent', 8)]);
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const chat = useChat(OWNER_BOT, solved ? AT_POST(POST) : OWNER());
  const [kb, setKb] = useState(solved ? null : PANEL);
  const [hl, setHl] = useState(null);
  const [friend, setFriend] = useState(solved ? [{ from: 'me', text: NARX_B }, { from: 'bot', text: NARX }, { from: 'bot', text: POST }] : [{ from: 'me', text: NARX_B }, { from: 'bot', text: NARX }]);
  const sent = useRef(false);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 200 * ms1(), act: () => setHl('kb:post') },
    { wait: 900 * ms1(), act: () => { setHl(null); setKb(null); sayTo(chat, 'Send New Post to Subscribers', mm('askPost'), null, 500); } },
    { wait: 1300 * ms1(), act: () => {} },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { wait: 300 * ms1(), act: () => { chat.push({ from: 'me', text: pick(POST) }); sfx('tap', true); chat.later(500, () => { if (!sent.current) { setKb(SEND_KB); setHl('kb:send'); } }); } },
    { wait: 1900 * ms1(), act: () => { sent.current = true; setHl(null); setKb(null); sayTo(chat, 'Send Post to Subscribers', mm('postSent'), () => sfx('ok', true), 500); } },
    { wait: 1300 * ms1(), act: () => { sfx('pop', true); setFriend((f) => f.concat([{ from: 'bot', text: POST, born: true }])); } },
    { wait: 900 * ms1(), act: () => {} },
    { say: [{ text: c.steps[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene tg-scene tg-own is-post">
          <TgPhone bot={OWNER_BOT} msgs={chat.msgs} kb={kb} hl={hl} />
          <RulesFriend friend={friend} kb={[KB_NARX, KB_JADVAL]} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. «СВОЙ ПОСТ» — Send New Post to Subscribers → свой текст → Send; друг получает. Ввод в голос не идёт.
// =============================================================================
const F_BASE = () => [{ from: 'me', text: NARX_B }, { from: 'bot', text: NARX }];
function S5({ p }) {
  const c = C.s5;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const chat = useChat(OWNER_BOT, solved ? rec.msgs : OWNER());
  const ref = useMsgsRef(chat.msgs);
  const [ph, setPh] = useState(solved ? 3 : 0);
  const [val, setVal] = useState('');
  const [busy, setBusy] = useState(false);
  const [friend, setFriend] = useState(solved ? F_BASE().concat([{ from: 'bot', text: rec.v }]) : F_BASE());
  const [post, setPost] = useState(solved ? rec.v : '');
  const T = useActTask(null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const live = canTap && !busy && !solved;
  const onKb = (b) => {
    if (!live) return;
    if (ph === 0) {
      if (b.k !== 'post') { T.miss(c.no.kb, sayNow); return; }
      setBusy(true); sayTo(chat, b.label, mm('askPost'), () => { setBusy(false); T.setMsg(null); setPh(1); sayNow(c.say[1], 'smile'); }, 500);
    } else if (ph === 2) {
      if (b.k !== 'send') { T.miss(c.no.cancel, sayNow); return; }
      setBusy(true); T.hit();
      sayTo(chat, b.label, mm('postSent'), () => {
        sfx('ok', true); T.setMsg(null); setPh(3); store.set('tg4Post', post);
        chat.later(900, () => {
          sfx('pop', true); setFriend((f) => f.concat([{ from: 'bot', text: post, born: true }])); setBusy(false);
          put({ done: true, v: post, msgs: ref.current.map((m) => Object.assign({}, m, { old: true })) });
          log(logOf(T, 's5', 'post', { len: post.length }));
          sayNow(c.right, 'cheer');
        });
      }, 500);
    }
  };
  const onSend = () => {
    const v = val.trim();
    if (!v || !live || ph !== 1) return;
    if (v.length < 15 || v.split(/\s+/).length < 3) { T.miss(c.no.short, sayNow); return; }
    // 21.12.2026 (проверка Б-4): в посте всем подписчикам — без ссылок и телефона.
    if (/https?:\/\/|www\.|t\.me\/|@[A-Za-z0-9_]{4,}/i.test(v)) { T.miss(c.no.link, sayNow); return; }
    if (/\+?\d[\d\s()-]{6,}\d/.test(v)) { T.miss(c.no.phone, sayNow); return; }
    setVal(''); setBusy(true); setPost(v);
    chat.push({ from: 'me', text: v }); sfx('tap', true); chat.later(500, () => { setBusy(false); T.setMsg(null); setPh(2); sayNow(c.say[2], 'smile'); });
  };
  const ask = solved || ph === 3 ? c.askDone : c.ask[ph];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ask} nav={navOf(p, canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={ask} hint={T.msg} err={!!T.msg} />
        <div className={'kz-scene tg-scene tg-own is-post' + (ph === 1 ? ' is-type' : '')}>
          <TgPhone bot={OWNER_BOT} msgs={chat.msgs} kb={ph === 0 ? PANEL : ph === 2 ? SEND_KB : null} onKb={live && (ph === 0 || ph === 2) ? onKb : null}
            hl={ph === 1 && live ? 'input' : null}
            input={ph >= 1 ? { value: val, onChange: setVal, onSend: onSend, disabled: !live || ph !== 1, ph: ph === 1 ? UI.phPost : UI.msgPh, max: 160 } : null} />
          <RulesFriend friend={friend} kb={[KB_NARX, KB_JADVAL]} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. «ОТВЕТИТ ЛИ БОТ?» — точное слово, опечатка, другое слово, команда; после ответа видно, что было.
// =============================================================================
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const R0 = useRounds({ id: 's6', type: 'keyword-exact', c, total: c.rounds.length, getNo: (r) => c.no[c.rounds[r].a] });
  const R = c.rounds[R0.r];
  const shown = R0.okK || R0.solved;
  const msgs = [{ from: 'me', text: R.msg }].concat(shown ? [R.a === 'reply' ? { from: 'bot', text: R.msg === '/manzil' ? SHORT_MANZIL : NARX, born: true } : { from: 'sys', text: UI.silent, born: true }] : []);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={R0.speaker} done={R0.canGo} hint={c.ask} nav={navOf(p, R0.canGo)}>
      <Sheet cls="tg-sheet">
        <KzAsk text={R0.solved ? c.askDone : c.ask} hint={R0.solved ? null : R0.msg} err={!!R0.msg} />
        <div className="kz-scene tg-why">
          <RoundDots n={c.rounds.length} r={R0.r} ok={!!R0.okK} />
          <div key={R0.r} className="tg-why-row kz-a-drop">
            <TgRules rules={[R_NARX, R_JADVAL, R_MANZIL]} cls="is-small" />
            <TgMini who={FRIEND_WHO} msgs={fr(msgs)} cls="is-big" />
          </div>
          <div className="tg-opts">
            {[['reply', UI.oReply], ['silent', UI.oSilent]].map(([k, l]) => (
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
// S7. «ГДЕ ЭТО ДЕЛАЮТ?» — BotFather или конструктор; четыре раунда.
// =============================================================================
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const R0 = useRounds({ id: 's7', type: 'where-done', c, total: c.rounds.length, getNo: (r, k) => c.no[k] });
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
          <div className="tg-opts">{opt('bf', 'BF', '#3390EC', UI.bf)}{opt('kons', 'MB', '#F0A030', pick(UI.kons))}</div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E2. ВЫВОД — разгадка «учить не нужно»; готовый бот целиком (кнопки, ответ, пост); курс пройден.
// =============================================================================
const E2_ROLES = [['kb', '#3390EC'], ['word', '#12A150'], ['post', '#FA4F28']];
function E2({ p }) {
  const pick = usePick();
  const c = C.e2;
  const store = useStore();
  const post = store.get('tg4Post') || POST;
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === 0 ? 'sorry' : i === c.say.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  const fbot = Object.assign({}, KLUB, { sub: UI.friendV });
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="tg-sheet">
        <div className="kz-scene tg-end">
          <TgPhone bot={fbot} msgs={[{ id: 1, from: 'me', text: NARX_B, old: true }, { id: 2, from: 'bot', text: NARX, old: true }, { id: 3, from: 'bot', text: post, old: true }]}
            kb={[KB_NARX, KB_JADVAL]} mbtn={BTN_T} hl={curK === 'kb' ? 'kb' : curK === 'all' ? 'menu' : null} cls="tg-endph" />
          <div className="kz-roles tg-roles">
            {E2_ROLES.map(([k, col]) => (
              <span key={k} className={'kz-role' + (curK === k ? ' is-on' : '')} style={{ '--c': col, '--tc': col }}>
                <i aria-hidden="true" />{pick(c.roles[k])}
              </span>
            ))}
          </div>
          <div className="kz-next"><Icon name="doc" size={18} /><span><b>{pick(UI.courseDone)}</b></span></div>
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
  { id: 's5', code: 'LEVEL-2', Comp: S5 },
  { id: 's6', code: 'LEVEL-1', Comp: S6 },
  { id: 's7', code: 'CHECK', Comp: S7 },
  { id: 'e2', code: 'ACHIEVEMENT', Comp: E2 }
];
