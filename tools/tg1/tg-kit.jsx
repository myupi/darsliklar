// =============================================================================
// НАБОР КУРСА «TELEGRAM-БОТ» (15.12.2026): симулятор Telegram (светлый, как приложение на телефоне), карточка «Bot qoidalari»,
// маленький движок бота (правило «если написали X → ответ Y», остальное — «tushunmadim»). Кода нет: бот показан правилами.
// Цвет Telegram (#3390EC) — только внутри окна Telegram, как Chrome в уроках HTML; акцент урока — оранжевый.
// =============================================================================

// Нормализация текста для правил: регистр, пробелы, «умные» знаки.
const tgNorm = (s) => String(s || '').toLowerCase().replace(/[‘’ʻʼ`]/g, "'").replace(/\s+/g, ' ').trim();
// Ответ бота: первое правило, чей триггер совпал с текстом (на языке урока), иначе ответ «tushunmadim».
function tgReply(bot, text, pick) {
  const t = tgNorm(typeof text === 'object' ? pick(text) : text);
  const r = (bot.rules || []).find((x) => !x.off && [].concat(x.on).some((o) => tgNorm(typeof o === 'object' ? pick(o) : o) === t));
  return r ? { k: r.k, text: r.say, btns: r.btns } : { k: 'none', text: bot.none };
}

// Чат: сообщения, отправка от ученика и ответ бота через миг.
// Телефон и ссылка в тексте ученика (22.12.2026): цена и дата — не телефон; номер с точками — телефон.
const tgHasPhone = (v) => {
  const s = String(v)
    .replace(/\b\d{4}([.\/-])\d{1,2}\1\d{1,2}\b/g, ' | ')
    .replace(/\b\d{1,2}([.\/ -])\d{1,2}\1(19|20)\d{2}\b/g, ' | ')
    .replace(/(^|[^\d+])\d{1,3}([ .,\u00a0]\d{3})+(?=\s*(so.?m|сум|sum|uzs|\$|доллар|dollar))/gi, '$1 | ');
  return (s.match(/\+?\(?\d[\d\s().-]*\d/g) || []).some((x) => {
    const n = x.replace(/\D/g, '').length;
    if (x.charAt(0) === '+') return n >= 7;
    return (n >= 9 && n <= 15) || /^\d{3}[\s.-]\d{2}[\s.-]\d{2}$/.test(x);
  });
};
const tgHasLink = (v) => /https?:\/\/|www\.|\b(t|telegram)\.me\b|@[A-Za-z0-9_]{4,}|[a-z0-9-]+\.(uz|com|ru|net|org|io|app|info|online|site|link|xyz|ly|gg|tv|kz|club|shop)(?![a-z'’])/i.test(String(v));

function useChat(bot, init) {
  const pick = usePick();
  const [msgs, setMsgs] = useState(init || []);
  const id = useRef(1000);
  const tm = useRef([]);
  const botRef = useRef(bot);
  botRef.current = bot;
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const push = (m) => setMsgs((x) => x.concat([Object.assign({ id: (id.current += 1) }, m)]));
  const later = (ms, f) => tm.current.push(setTimeout(f, reduceMotion() ? 60 : ms));
  const botSay = (r, cb, ms) => later(ms || 520, () => { push({ from: 'bot', text: r.text, tr: r.tr, btns: r.btns, rk: r.k }); sfx('pop', true); if (cb) cb(r); });
  const send = (text, cb, ms) => {
    push({ from: 'me', text: text });
    sfx('tap', true);
    const r = tgReply(botRef.current, text, pick);
    botSay(r, cb, ms);
    return r;
  };
  // Кнопка под сообщением (inline): в Telegram она не пишет текст в чат — бот сразу отвечает.
  const press = (msgId, label, cb, ms) => {
    setMsgs((x) => x.map((m) => (m.id === msgId ? Object.assign({}, m, { used: true }) : m)));
    sfx('tap', true);
    const r = tgReply(botRef.current, label, pick);
    botSay(r, cb, ms);
    return r;
  };
  return { msgs, setMsgs, push, send, press, botSay, later };
}

// Аватар без фото — цветной кружок с буквами, как в Telegram.
function TgAva({ ini, col, big, pic }) {
  if (pic && TG_PICS[pic]) return <span className={'tg-ava is-pic' + (big ? ' is-big' : '')} aria-hidden="true">{TG_PICS[pic]}</span>;
  return <span className={'tg-ava' + (big ? ' is-big' : '')} style={{ '--ac': col || '#3390EC' }} aria-hidden="true">{ini}</span>;
}
// Картинки для аватара бота (галерея урока 4): рисунки SVG, не эмодзи.
const TG_PICS = {
  robot: <svg viewBox="0 0 48 48"><rect width="48" height="48" fill="#FFE3D9" /><line x1="24" y1="9" x2="24" y2="15" stroke="#1F2433" strokeWidth="2.4" strokeLinecap="round" /><circle cx="24" cy="8" r="3" fill="#FA4F28" /><rect x="11" y="15" width="26" height="22" rx="7" fill="#FA4F28" /><circle cx="19" cy="25" r="3.4" fill="#fff" /><circle cx="29" cy="25" r="3.4" fill="#fff" /><circle cx="19" cy="25" r="1.6" fill="#1F2433" /><circle cx="29" cy="25" r="1.6" fill="#1F2433" /><path d="M19 31.5h10" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /></svg>,
  rocket: <svg viewBox="0 0 48 48"><rect width="48" height="48" fill="#DCEBFF" /><path d="M24 8c6 4 8 11 7 19l-4 4h-6l-4-4c-1-8 1-15 7-19z" fill="#fff" stroke="#1F2433" strokeWidth="2" strokeLinejoin="round" /><circle cx="24" cy="19" r="3.4" fill="#3390EC" stroke="#1F2433" strokeWidth="1.6" /><path d="M17 27l-5 6 7-1M31 27l5 6-7-1" fill="#FA4F28" stroke="#1F2433" strokeWidth="1.6" strokeLinejoin="round" /><path d="M21 33l3 7 3-7" fill="#FFB020" stroke="#1F2433" strokeWidth="1.6" strokeLinejoin="round" /></svg>,
  map: <svg viewBox="0 0 48 48"><rect width="48" height="48" fill="#EAF4E4" /><path d="M0 30L48 18M14 0L22 48M30 0L36 48" stroke="#fff" strokeWidth="4" /><path d="M0 30L48 18M14 0L22 48M30 0L36 48" stroke="#D7E3CF" strokeWidth="1" /><path d="M26 12c-5 0-8 4-8 8 0 6 8 14 8 14s8-8 8-14c0-4-3-8-8-8z" fill="#FA4F28" /><circle cx="26" cy="20" r="3" fill="#fff" /></svg>,
  gear: <svg viewBox="0 0 48 48"><rect width="48" height="48" fill="#E6F7EC" /><g transform="translate(24 24)" fill="#12A150"><circle r="10" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <rect key={a} x="-3" y="-15" width="6" height="7" rx="1.5" transform={'rotate(' + a + ')'} />)}</g><circle cx="24" cy="24" r="4.5" fill="#E6F7EC" /></svg>
};
const TgCheck = () => <svg viewBox="0 0 16 16" className="tg-vchk" aria-hidden="true"><path d="M8 1l1.8 1.4 2.3-.2.6 2.2 1.9 1.3-.8 2.1.8 2.1-1.9 1.3-.6 2.2-2.3-.2L8 15l-1.8-1.4-2.3.2-.6-2.2L1.4 10.3l.8-2.1-.8-2.1 1.9-1.3.6-2.2 2.3.2z" fill="#3390EC" /><path d="M5.2 8.2l1.9 1.9 3.8-4" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const TgMenuIco = () => <svg viewBox="0 0 16 16" className="tg-mico" aria-hidden="true"><path d="M3 4.5h10M3 8h10M3 11.5h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>;
const TgSendIco = () => <svg viewBox="0 0 20 20" className="tg-sico" aria-hidden="true"><path d="M3 10l14-6-5 14-2.4-5.6z" fill="currentColor" /></svg>;
const TgBackIco = () => <svg viewBox="0 0 16 16" className="tg-bico" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;

// Текст сообщения: строка или L3; перенос строк сохраняется.
function TgText({ t }) {
  const pick = usePick();
  const s = t && typeof t === 'object' ? pick(t) : String(t || '');
  return <span className="tg-tx">{s}</span>;
}

// Окно Telegram.
//   bot: { name, ini, col, sub, uname, about } — шапка; time — часы в строке состояния;
//   msgs — [{ id, from: 'me'|'bot', text, btns: [{ k, label }] }]; onBtn(k, msg) — кнопка под сообщением;
//   start / onStart — пустой чат с кнопкой START; kb / onKb — кнопки вместо клавиатуры; menu / onMenu / menuOpen / onCmd — Menyu и список команд;
//   hl — что подсвечено: 'sub' | 'start' | 'menu' | 'kb' | 'cmd:<k>' | 'btn:<k>' | 'kb:<k>'; profile — открыт профиль бота; night — ночные часы.
function TgPhone({ bot, time, msgs, onBtn, start, onStart, kb, onKb, menu, onMenu, menuOpen, onCmd, hl, profile, cls, typing, input, mbtn, web, onWebClose }) {
  const pick = usePick();
  const box = useRef(null);
  useEffect(() => { const el = box.current; if (el) el.scrollTop = el.scrollHeight; }, [msgs && msgs.length, typing, kb && kb.length]);
  // Окно чата меняет высоту (панель подсказки, кнопки) — низ переписки остаётся на виду.
  useEffect(() => {
    const el = box.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(() => { el.scrollTop = el.scrollHeight; });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const h = (k) => (hl === k ? ' is-hl' : '');
  return (
    <div className={'tg-ph' + (cls ? ' ' + cls : '')} translate="no">
      <div className="tg-st"><b>{time || '16:20'}</b><span className="tg-st-r"><i /><i /><i /></span></div>
      <div className="tg-hd">
        <span className="tg-back"><TgBackIco /></span>
        <span className={'tg-hava' + h('pic')}><TgAva ini={bot.ini} col={bot.col} pic={bot.pic} /></span>
        <span className="tg-hn"><b>{pick(bot.name)}{bot.verified ? <TgCheck /> : null}</b><span className={'tg-sub' + h('sub')}>{pick(bot.sub || UI.botSub)}</span></span>
      </div>
      <div className="tg-body" ref={box}>
        {msgs && msgs.length ? msgs.map((m) => (
          <div key={m.id} className={'tg-m is-' + m.from + (m.old ? ' is-old' : ' is-born')}>
            <div className={'tg-bub' + (m.pic ? ' is-pic' : '')}>{m.pic ? <span className="tg-mpic">{TG_PICS[m.pic]}</span> : <TgText t={m.text} />}{m.link ? <span className="tg-link">{m.link}</span> : null}{m.tr && pick(m.tr) ? <span className="tg-tr">{pick(m.tr)}</span> : null}<span className="tg-time">{time || '16:20'}{m.from === 'me' ? <i className="tg-tick" aria-hidden="true" /> : null}</span></div>
            {m.btns && m.btns.length ? (
              <div className="tg-ibs">
                {m.btns.map((b) => (
                  <button key={b.k} type="button" data-v={b.k} className={'tg-ib' + h('btn:' + b.k) + (m.used ? ' is-used' : '')}
                    disabled={!onBtn || m.used} onClick={() => onBtn && onBtn(b.k, m)}>{pick(b.label)}</button>
                ))}
              </div>
            ) : null}
          </div>
        )) : ((bot.desc !== undefined ? bot.desc : bot.about) ? (
          <div className={'tg-about' + h('desc')}><b>{pick(UI.aboutT)}</b><span>{pick(bot.desc !== undefined ? bot.desc : bot.about)}</span></div>
        ) : (bot.desc === '' ? <div className={'tg-about is-empty' + h('desc')}><span>{pick(UI.noMsgs)}</span></div> : null))}
        {typing ? <div className="tg-m is-bot is-born"><div className="tg-bub tg-typing"><i /><i /><i /></div></div> : null}
      </div>
      {start ? (
        <div className="tg-foot">
          <button type="button" data-v="start" className={'tg-start' + h('start')} disabled={!onStart} onClick={() => onStart && onStart()}>START</button>
        </div>
      ) : (
        <div className="tg-foot">
          {menuOpen && menu ? (
            <div className="tg-cmds">
              {menu.map((c) => (
                <button key={c.k} type="button" data-v={'cmd:' + c.k} className={'tg-cmd' + h('cmd:' + c.k)} disabled={!onCmd} onClick={() => onCmd && onCmd(c)}>
                  <b>{pick(c.cmd)}</b><span>{pick(c.desc)}</span>
                </button>
              ))}
            </div>
          ) : null}
          <div className="tg-in">
            {mbtn ? <button type="button" data-v="mbtn" className={'tg-menu is-web' + h('menu')} disabled={!onMenu} onClick={() => onMenu && onMenu()}>{pick(mbtn)}</button>
              : menu ? <button type="button" data-v="menu" className={'tg-menu' + h('menu') + (menuOpen ? ' is-open' : '')} disabled={!onMenu} onClick={() => onMenu && onMenu()}><TgMenuIco />{pick(UI.menuBtn)}</button> : null}
            {input ? (
              <TgInput input={input} hl={h('input')} />
            ) : <><span className="tg-ph-in">{pick(UI.msgPh)}</span><span className="tg-send"><TgSendIco /></span></>}
          </div>
          {kb && kb.length ? (
            <div className={'tg-kb' + h('kb')}>
              {kb.map((b) => (
                <button key={b.k} type="button" data-v={'kb:' + b.k} className={'tg-kbb' + h('kb:' + b.k)} disabled={!onKb} onClick={() => onKb && onKb(b)}>{pick(b.label)}{b.tr && pick(b.tr) ? <small className="tg-kbtr">{pick(b.tr)}</small> : null}</button>
              ))}
            </div>
          ) : null}
        </div>
      )}
      {web ? (
        <div className="tg-web" translate="no">
          <div className="tg-web-h">
            <button type="button" data-v="webclose" className={'tg-web-x' + h('close')} disabled={!onWebClose} onClick={() => onWebClose && onWebClose()} aria-label="Close">×</button>
            <span className="tg-hn"><b>{pick(bot.name)}</b><span className="tg-sub">{pick(UI.botSub)}</span></span>
          </div>
          <TgSite site={web} />
        </div>
      ) : null}
      {profile ? (
        <div className="tg-prof">
          <span className={'tg-pava' + h('pic')}><TgAva ini={bot.ini} col={bot.col} pic={bot.pic} big /></span>
          <b className="tg-pn">{pick(bot.name)}{bot.verified ? <TgCheck /> : null}</b>
          <span className={'tg-sub' + h('sub')}>{pick(bot.sub || UI.botSub)}</span>
          <div className="tg-prow"><span className={'tg-un' + h('uname')}>{bot.uname}</span><i>{pick(UI.unameL)}</i></div>
          {(bot.aboutText !== undefined ? bot.aboutText : bot.about) ? <div className={'tg-prow' + h('abouttext')}><span>{pick(bot.aboutText !== undefined ? bot.aboutText : bot.about)}</span><i>{pick(UI.aboutL)}</i></div> : null}
        </div>
      ) : null}
    </div>
  );
}

// Маленькое окно чата (s3 части 1, раунды «бот или человек»): шапка и одно-два сообщения.
// Пустой чат друга (21.12.2026, проверка А-3: без сообщений он сжимался в пустую зелёную полоску).
const TG_MINI_EMPTY = L3("Hali xabar yo'q", 'Пока сообщений нет', 'No messages yet');
function TgMini({ who, msgs, hl, cls, kb, onKb, kbHl, start, onStart }) {
  const pick = usePick();
  return (
    <div className={'tg-mini' + (hl ? ' is-hl' : '') + (cls ? ' ' + cls : '')} translate="no">
      <div className="tg-mini-h"><TgAva ini={who.ini} col={who.col} pic={who.pic} /><span className="tg-hn"><b>{pick(who.name)}</b><span className="tg-sub">{pick(who.sub)}</span></span></div>
      <div className={'tg-mini-b' + ((msgs || []).length ? '' : ' is-empty')}>
        {(msgs || []).length ? null : <span className="tg-mini-none">{pick(TG_MINI_EMPTY)}</span>}
        {(msgs || []).map((m, i) => (
          <div key={m.id || i} className={'tg-m is-' + m.from + (m.born ? ' is-born' : ' is-old')}>
            <div className={'tg-bub' + (m.pic ? ' is-pic' : '')}>{m.pic ? <span className="tg-mpic">{TG_PICS[m.pic]}</span> : <TgText t={m.text} />}{m.link ? <span className="tg-link">{m.link}</span> : null}{m.t ? <span className="tg-time">{m.t}</span> : null}</div>
            {m.btns ? <div className="tg-ibs">{m.btns.map((b, j) => <span key={j} className="tg-ib">{pick(b)}</span>)}</div> : null}
          </div>
        ))}
      </div>
      {start ? <div className="tg-mkb"><button type="button" data-v="mstart" className={'tg-mkbb is-start' + (kbHl === 'start' ? ' is-hl' : '')} disabled={!onStart} onClick={() => onStart && onStart()}>START</button></div>
        : kb && kb.length ? (
        <div className="tg-mkb">
          {kb.map((b) => <button key={b.k} type="button" data-v={'mkb:' + b.k} className={'tg-mkbb' + (kbHl === b.k ? ' is-hl' : '') + (b.born ? ' is-born' : '')} disabled={!onKb} onClick={() => onKb && onKb(b)}>{pick(b.label)}</button>)}
        </div>
      ) : null}
    </div>
  );
}

// Сайт внутри Telegram (кнопка меню-сайт): адрес и простая страница клуба. site: { url, name? }.
// Карточки сайта клуба (21.12.2026, проверка А-4: пустые белые карточки выглядели недоделанными).
const TG_SITE_CARDS = [['#FA4F28', L3('Darslar', 'Занятия', 'Classes')], ['#12A150', L3('Ustozlar', 'Учителя', 'Teachers')], ['#3390EC', L3('Robotlar', 'Роботы', 'Robots')]];
function TgSite({ site }) {
  const pick = usePick();
  const own = !!site.own;
  return (
    <div className={'tg-site' + (site.bad ? ' is-bad' : '')}>
      <div className="tg-site-url">{site.url}</div>
      {site.bad ? (
        <div className="tg-site-b is-404"><b>404</b><span>{pick(UI.notFound)}</span></div>
      ) : (
        <div className="tg-site-b">
          <div className="tg-site-nav"><i className="tg-site-logo" />{own ? null : <><span /><span /><span /></>}</div>
          <div className="tg-site-hero"><b>{pick(site.name || (own ? UI.siteOwn : UI.siteName))}</b><span>{own ? String(site.url).replace(/^https?:\/\//i, '').replace(/\/$/, '') : pick(UI.siteText)}</span><em>{pick(UI.siteBtn)}</em></div>
          <div className="tg-site-cards">{TG_SITE_CARDS.map(([col, t], i) => <i key={i} style={{ '--c': col }}><b />{pick(t)}</i>)}</div>
        </div>
      )}
    </div>
  );
}

// Карточка «Bot qoidalari»: строки «agar … yozsa → javob». rules — правила бота; hl — ключ горящего; born — только что добавленное; ghost — пустое место.
function TgRules({ rules, hl, born, ghost, title, cls, noneSay }) {
  const pick = usePick();
  return (
    <div className={'tg-rules' + (cls ? ' ' + cls : '')}>
      <div className="tg-rules-h"><i className="tg-rules-ico" aria-hidden="true" />{pick(title || UI.rulesT)}</div>
      <div className="tg-rl">
        {rules.filter((r) => !r.off).map((r) => (
          <div key={r.k} data-k={r.k} className={'tg-r' + (hl === r.k ? ' is-hl' : '') + (born === r.k ? ' is-born' : '')}>
            <span className="tg-r-if">{pick(UI.ifL)}</span>
            <code className="tg-r-on">{pick(r.btnLabel || r.on)}</code>
            <span className="tg-r-ar" aria-hidden="true" />
            <span className="tg-r-say">{pick(r.short || r.say)}</span>
          </div>
        ))}
        {ghost ? <div className="tg-r is-ghost"><span className="tg-r-if">{pick(UI.ifL)}</span><code className="tg-r-on">?</code><span className="tg-r-ar" aria-hidden="true" /><span className="tg-r-say">?</span></div> : null}
        {noneSay ? (
          <div className={'tg-r is-none' + (hl === 'none' ? ' is-hl' : '')}>
            <span className="tg-r-if">{pick(UI.elseL)}</span>
            <span className="tg-r-ar" aria-hidden="true" />
            <span className="tg-r-say">{pick(noneSay)}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}

// Помощь 1-2-3 на показах (как в уроке 1 Git).
const useShowHelp = (help) => {
  const lad = useKzLadder(!!(help && help.length));
  const num = (k) => { const o = {}; LANGS.forEach((l) => { o[l] = k + '/' + help.length + ' · ' + (help[k - 1][l] !== undefined ? help[k - 1][l] : help[k - 1].ru); }); return o; };
  if (!help || !help.length) return { now: null, next: null };
  return { now: lad.lv > 0 ? num(Math.min(lad.lv, help.length)) : null, next: help[Math.min(lad.lv, help.length - 1)] };
};
// Повтор той же причины снова открывает панель ошибки: свой невидимый хвост на каждый промах.
const zwN = (m, n) => { if (!m || typeof m !== 'object') return m; const o = {}; const z = '​'.repeat(n % 4); for (const k in m) o[k] = m[k] + z; return o; };
function useActTask(hints0) {
  const lad = useKzLadder(!!hints0);
  const [msg, setMsg] = useState(null);
  const st = useRef({ tries: 0, misses: 0 });
  return {
    lad, msg, st, setMsg,
    miss: (m, sayNow) => { st.current.tries += 1; st.current.misses += 1; sfx('soft', true); const mm = zwN(m, st.current.misses); setMsg(mm); sayNow(mm, 'think'); if (hints0 && st.current.misses >= 2) lad.bump(); },
    hit: () => { st.current.tries += 1; setMsg(null); },
    now: () => msg || (hints0 ? hintAt(lad.lv, hints0) : null),
    next: () => (hints0 ? hintAt(Math.min(3, lad.lv + 1), hints0) : null)
  };
}
const logOf = (T, id, type, extra) => Object.assign({ screenId: id, type: type, correct: true, firstTry: T.st.current.misses === 0, attempts: T.st.current.tries, hints: T.lad.asked.current, depth: T.lad.lv }, extra || {});
const ms1 = () => (reduceMotion() ? 0.1 : 1);
const sayRound = (r) => (r % 3);
// Последнее сообщение с кнопками, ещё не нажатое.
const lastBtnMsg = (msgs) => { for (let i = msgs.length - 1; i >= 0; i -= 1) if (msgs[i].btns && !msgs[i].used) return msgs[i]; return null; };

// Поле ввода в Telegram: настоящий input; Enter или кнопка — отправить. input: { value, onChange, onSend, ph, max, disabled }.
function TgInput({ input, hl }) {
  const pick = usePick();
  const can = !input.disabled && String(input.value || '').trim().length > 0;
  const fld = useRef(null);
  // QA 15.12.2026: при открытой клавиатуре панель ошибки спрятана — если после отправки открылась ошибка, клавиатура закрывается, причина видна.
  const send = () => {
    if (!can) return;
    input.onSend();
    let n = 0;
    const tick = setInterval(() => {
      n += 1;
      const st = document.querySelector('.stage.has-sheet');
      if (st && !st.classList.contains('is-sheet-ok') && document.querySelector('.stage .b-sheet.is-err')) { if (fld.current) fld.current.blur(); clearInterval(tick); }
      else if (n > 20) clearInterval(tick);
    }, 150);
  };
  return (
    <>
      <input ref={fld} className={'tg-field' + (hl || '')} type="text" value={input.value} placeholder={pick(input.ph || UI.msgPh)} maxLength={input.max || 120}
        disabled={input.disabled} autoComplete="off" autoCapitalize="off" spellCheck={false} enterKeyHint="send"
        onChange={(e) => input.onChange(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); send(); } }} />
      <button type="button" data-v="send" className={'tg-sendb' + (can ? ' is-on' : '')} disabled={!can} onClick={send} aria-label="send"><TgSendIco /></button>
    </>
  );
}

// Поиск Telegram: строка запроса и результаты. items — [{ k, name, uname, ini, col, verified, sub }]; onPick(k).
function TgSearch({ q, items, onPick, bad, ok, hl }) {
  const pick = usePick();
  return (
    <div className="tg-ph tg-srch" translate="no">
      <div className="tg-sq"><i className="tg-sq-ico" aria-hidden="true" /><span>{q}</span></div>
      <div className="tg-sl-h">{pick(UI.searchRes)}</div>
      <div className="tg-sl">
        {items.map((it) => (
          <button key={it.k} type="button" data-v={it.k} className={'tg-si' + (bad === it.k ? ' is-bad' : '') + (ok === it.k ? ' is-ok' : '') + (hl === it.k ? ' is-hl' : '')}
            disabled={!onPick} onClick={() => onPick && onPick(it.k)}>
            <TgAva ini={it.ini} col={it.col} pic={it.pic} />
            <span className="tg-hn"><b>{pick(it.name)}{it.verified ? <TgCheck /> : null}</b><span className="tg-sub">{it.uname}{it.sub ? ' · ' + pick(it.sub) : ''}</span></span>
          </button>
        ))}
      </div>
    </div>
  );
}

// Маска токена: видны начало и конец, середина — точки. Настоящий токен никогда не показываем целиком.
const tgMask = (t) => t.slice(0, 14) + '••••••••••••••' + t.slice(-3);
// Проверка username, как у BotFather: 5–32 знака, латиница, цифры, «_», в конце — bot. Возврат: ok | end | bad | taken.
const TG_TAKEN = ['robotbot', 'robot_bot', 'kodibot', 'kodi_bot', 'testbot', 'test_bot', 'mybot', 'my_bot', 'quizbot', 'quiz_bot', 'robotklubbot', 'robotklub_bot', 'robotklubibot', 'robotklubi_bot', 'botbot', 'salombot', 'salom_bot'];
function tgUname(u) {
  const s = String(u || '').trim();
  if (!/^[A-Za-z0-9_]+$/.test(s)) return 'bad';
  if (!/bot$/i.test(s)) return 'end';
  if (s.length < 5 || s.length > 32 || !/^[A-Za-z]/.test(s)) return 'bad';
  if (TG_TAKEN.indexOf(s.toLowerCase()) >= 0) return 'taken';
  return 'ok';
}

// =============================================================================
// Раунды с двумя-тремя кнопками (S5, S7): промах — причина раунда, раунд повторяется; журнал — по первому ответу.
// =============================================================================
function useRounds({ id, type, c, total, getNo, onRight }) {
  const log = useLog();
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? total - 1 : 0);
  const [okK, setOkK] = useState(solved ? 'done' : null);
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const first = useRef([]);
  const misses = useRef(0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right[c.right.length - 1] : c.say, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const tap = (k, want) => {
    if (!canTap || solved || okK) return;
    if (first.current[r] === undefined) first.current[r] = k === want;
    if (k !== want) {
      misses.current += 1; setBad(k); sfx('soft', true); setTimeout(() => setBad(null), 600);
      const m = zwN(getNo(r, k), misses.current); setMsg(m); sayNow(m, 'think');
      return;
    }
    sfx('ok', true); setOkK(k); setMsg(null);
    if (onRight) onRight(r);
    if (r === total - 1) {
      put({ done: true });
      const fr = first.current.filter(Boolean).length;
      log({ screenId: id, type: type, correct: fr === total, firstTry: misses.current === 0, attempts: total + misses.current, hints: 0, depth: 0, score: fr, max: total });
      sayNow(c.right[c.right.length - 1], 'cheer');
      return;
    }
    sayNow(c.right[r % Math.max(1, c.right.length - 1)], 'smile');
    tm.current = setTimeout(() => { setR((x) => x + 1); setOkK(null); }, reduceMotion() ? 300 : 1400);
  };
  return { solved, r, okK, bad, msg, speaker, canTap, canGo, tap };
}
function RoundDots({ n, r, ok }) {
  return <span className="tg-qdots" aria-hidden="true">{Array.from({ length: n }).map((_, i) => <i key={i} className={i < r || (i === r && ok) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>;
}

// Раунды с ответом в чате: промах — причина, раунд повторяется; новый раунд — ступень подсказки с нуля.
function useChatRounds({ id, type, c, total, hints }) {
  const log = useLog();
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? total - 1 : 0);
  const [okR, setOkR] = useState(solved);
  const [busy, setBusy] = useState(false);
  const first = useRef([]);
  const T = useActTask(hints || null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right[c.right.length - 1] : c.say, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const judge = (ok, why) => {
    setBusy(false);
    if (first.current[r] === undefined) first.current[r] = ok;
    if (!ok) { T.miss(why, sayNow); return; }
    T.hit(); sfx('ok', true); setOkR(true);
    if (r === total - 1) {
      put({ done: true });
      const fr = first.current.filter(Boolean).length;
      log(logOf(T, id, type, { correct: fr === total, score: fr, max: total }));
      sayNow(c.right[c.right.length - 1], 'cheer');
      return;
    }
    sayNow(c.right[r % Math.max(1, c.right.length - 1)], 'smile');
    tm.current = setTimeout(() => { setR((x) => x + 1); setOkR(false); T.lad.clear(); }, reduceMotion() ? 300 : 1500);
  };
  const live = canTap && !solved && !okR && !busy;
  return { solved, r, okR, T, speaker, sayNow, canGo, live, setBusy, judge };
}
function RDots({ n, r, ok }) {
  return <span className="tg-qdots" aria-hidden="true">{Array.from({ length: n }).map((_, i) => <i key={i} className={i < r || (i === r && ok) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>;
}
