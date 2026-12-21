// ── КАРТИНКА ВОПРОСА ТЕСТОВ КУРСА «TELEGRAM-БОТ» (16.12.2026) ──
// Как в уроках курса (tools/tg1/tg-kit.jsx): окно чата Telegram (шапка с «bot», пустой чат с «Что умеет этот бот?» и START,
// пузыри, кнопки под сообщением, кнопки вместо клавиатуры, «Меню» со списком команд, сайт поверх чата), карточка
// «правила бота» (agar … → javob), поиск Telegram, профиль бота. Сообщения BotFather и Manybot — по-английски, как в
// настоящих (сверено вживую 16.12.2026), под ними серый перевод (`tr`, в английском — пусто).
// Данные вопроса без JSX (tools/webtest/telegram/tNN.jsx): chat, chat2, rules, search, profile — см. tqAutoVis.
// Пузырь «___» — «?» на месте ответа; `real` — что в нём покажется после верного ответа.
// Картинка ужимается целиком (zoom) по свободному месту теста; на ноутбуке части рядом, на телефоне — друг под другом.
const tqL = (x, L) => (x && typeof x === 'object' && !Array.isArray(x) && !x.$$typeof ? (x[L] != null ? x[L] : x.uz) : x);
const TQ_UI = {
  bot: { uz: 'bot', ru: 'бот', en: 'bot' },
  about: { uz: 'Bu bot nima qila oladi?', ru: 'Что умеет этот бот?', en: 'What can this bot do?' },
  menu: { uz: 'Menyu', ru: 'Меню', en: 'Menu' },
  msg: { uz: 'Xabar', ru: 'Сообщение', en: 'Message' },
  rules: { uz: 'Bot qoidalari', ru: 'Правила бота', en: 'Bot rules' },
  agar: { uz: 'agar', ru: 'если', en: 'if' },
  rest: { uz: 'boshqa hammasi', ru: 'всё остальное', en: 'anything else' },
  none: { uz: 'tushunmadim', ru: 'не понял', en: "didn't understand" },
  search: { uz: 'Qidiruv natijalari', ru: 'Результаты поиска', en: 'Search results' },
  uname: { uz: 'username', ru: 'имя пользователя', en: 'username' },
  aboutL: { uz: 'bot haqida', ru: 'о боте', en: 'about' },
  empty: { uz: "Hali xabar yo'q", ru: 'Сообщений пока нет', en: 'No messages yet' }
};
const TG_PICS = {
  robot: <svg viewBox="0 0 48 48"><rect width="48" height="48" fill="#FFE3D9" /><line x1="24" y1="9" x2="24" y2="15" stroke="#1F2433" strokeWidth="2.4" strokeLinecap="round" /><circle cx="24" cy="8" r="3" fill="#FA4F28" /><rect x="11" y="15" width="26" height="22" rx="7" fill="#FA4F28" /><circle cx="19" cy="25" r="3.4" fill="#fff" /><circle cx="29" cy="25" r="3.4" fill="#fff" /><circle cx="19" cy="25" r="1.6" fill="#1F2433" /><circle cx="29" cy="25" r="1.6" fill="#1F2433" /><path d="M19 31.5h10" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /></svg>,
  rocket: <svg viewBox="0 0 48 48"><rect width="48" height="48" fill="#DCEBFF" /><path d="M24 8c6 4 8 11 7 19l-4 4h-6l-4-4c-1-8 1-15 7-19z" fill="#fff" stroke="#1F2433" strokeWidth="2" strokeLinejoin="round" /><circle cx="24" cy="19" r="3.4" fill="#3390EC" stroke="#1F2433" strokeWidth="1.6" /><path d="M17 27l-5 6 7-1M31 27l5 6-7-1" fill="#FA4F28" stroke="#1F2433" strokeWidth="1.6" strokeLinejoin="round" /><path d="M21 33l3 7 3-7" fill="#FFB020" stroke="#1F2433" strokeWidth="1.6" strokeLinejoin="round" /></svg>,
  map: <svg viewBox="0 0 48 48"><rect width="48" height="48" fill="#EAF4E4" /><path d="M0 30L48 18M14 0L22 48M30 0L36 48" stroke="#fff" strokeWidth="4" /><path d="M0 30L48 18M14 0L22 48M30 0L36 48" stroke="#D7E3CF" strokeWidth="1" /><path d="M26 12c-5 0-8 4-8 8 0 6 8 14 8 14s8-8 8-14c0-4-3-8-8-8z" fill="#FA4F28" /><circle cx="26" cy="20" r="3" fill="#fff" /></svg>,
  gear: <svg viewBox="0 0 48 48"><rect width="48" height="48" fill="#E6F7EC" /><g transform="translate(24 24)" fill="#12A150"><circle r="10" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <rect key={a} x="-3" y="-15" width="6" height="7" rx="1.5" transform={'rotate(' + a + ')'} />)}</g><circle cx="24" cy="24" r="4.5" fill="#E6F7EC" /></svg>
};
const TqCheck = () => <svg viewBox="0 0 16 16" className="tq-vchk" aria-hidden="true"><path d="M8 1l1.8 1.4 2.3-.2.6 2.2 1.9 1.3-.8 2.1.8 2.1-1.9 1.3-.6 2.2-2.3-.2L8 15l-1.8-1.4-2.3.2-.6-2.2L1.4 10.3l.8-2.1-.8-2.1 1.9-1.3.6-2.2 2.3.2z" fill="#3390EC" /><path d="M5.2 8.2l1.9 1.9 3.8-4" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const TqSlot = () => <span className="tq-slot">?</span>;
// подсветка того, о чём спрашивают (поле hl вопроса): t — кусок текста в пузыре, остальное — целые части картинки
const tqMark = (txt, hl) => {
  const parts = (hl && hl.t) || [];
  if (typeof txt !== 'string' || !parts.length) return txt;
  const out = []; let rest = txt;
  for (;;) {
    let at = -1, w = '';
    parts.forEach((x) => { const i = rest.indexOf(x); if (i >= 0 && (at < 0 || i < at)) { at = i; w = x; } });
    if (at < 0) { out.push(rest); break; }
    out.push(rest.slice(0, at), <mark key={out.length} className="tq-hlt">{w}</mark>); rest = rest.slice(at + w.length);
  }
  return out;
};
const tqHit = (hl, key, v) => !!(hl && hl[key] && (hl[key] === true || hl[key].some((x) => (Array.isArray(x) ? x[0] === v[0] && x[1] === v[1] : x === v))));
function TqAva({ c }) {
  if (c.pic && TG_PICS[c.pic]) return <span className="tq-ava is-pic" aria-hidden="true">{TG_PICS[c.pic]}</span>;
  return <span className="tq-ava" style={{ background: c.col || '#3390EC' }} aria-hidden="true">{c.ini || String(tqL(c.name, 'en') || '?').slice(0, 1)}</span>;
}
function TqMsg({ m, L, ok, hl, on }) {
  const T = (x) => tqL(x, L);
  const slot = m.t === '___' && !(ok && m.real);
  const t = m.t === '___' && ok && m.real ? m.real : m;
  const tr = t.tr ? T(t.tr) : '';
  return (
    <div className={'tq-m' + (m.me ? ' is-me' : '') + (ok && m.real ? ' is-fresh' : '') + (on ? ' is-hl' : '')}>
      <div className="tq-bub">
        {slot ? <TqSlot /> : t.pic && TG_PICS[t.pic] ? <span className="tq-mpic">{TG_PICS[t.pic]}</span> : <span className="tq-tx">{tqMark(T(t.t), hl)}</span>}
        {!slot && t.link ? <span className="tq-link">{t.link}</span> : null}
        {!slot && tr ? <span className="tq-tr">{tr}</span> : null}
      </div>
      {!slot && t.btns ? <div className="tq-inl">{t.btns.map((r, i) => <div key={i} className="tq-inl-r">{r.map((b, j) => <span key={j}>{T(b)}</span>)}</div>)}</div> : null}
    </div>
  );
}
function TqChat({ c, L, ok, hl }) {
  const T = (x) => tqL(x, L);
  return (
    <div className="tq-ph">
      <div className="tq-head">
        <span className="tq-back">‹</span><TqAva c={c} />
        <span className="tq-hn"><b>{T(c.name)}{c.verified ? <TqCheck /> : null}</b><span className="tq-sub">{c.sub === '___' ? <TqSlot /> : T(c.sub || TQ_UI.bot)}</span></span>
      </div>
      <div className="tq-body">
        {c.start ? (
          <div className={'tq-about' + (tqHit(hl, 'a') ? ' is-hl' : '')}><b>{T(TQ_UI.about)}</b><span>{c.start === true ? T(TQ_UI.empty) : c.start === '___' ? <TqSlot /> : T(c.start)}</span></div>
        ) : null}
        {(c.msgs || []).map((m, i) => <TqMsg key={i} m={m} L={L} ok={ok} hl={hl} on={tqHit(hl, 'm', i)} />)}
        {c.site ? (
          <div className="tq-site"><div className="tq-site-h"><span>✕</span><b>{T(c.site.title)}</b></div><div className="tq-site-b"><b>{T(c.site.title)}</b><span>{T(c.site.text)}</span></div></div>
        ) : null}
        {c.menu ? <div className="tq-menu">{c.menu.map((r, i) => <div key={i} className="tq-cmd"><b>{r[0]}</b><span>{T(r[1])}</span></div>)}</div> : null}
      </div>
      {c.start ? <div className="tq-start">START</div>
        : c.kb ? <div className={'tq-kb' + (tqHit(hl, 'kb') ? ' is-hl' : '')}>{c.kb.map((r, i) => <div key={i} className="tq-kb-r">{r.map((b, j) => <span key={j} className={(b === '___' ? 'is-q' : '') + (tqHit(hl, 'k', [i, j]) ? ' is-hl' : '')}>{b === '___' ? <TqSlot /> : T(b)}</span>)}</div>)}</div>
          : <div className="tq-in">{c.mbtn !== false ? <span className={'tq-mbtn' + (tqHit(hl, 'b') ? ' is-hl' : '')}>{c.mbtn === '___' ? <TqSlot /> : T(c.mbtn || TQ_UI.menu)}</span> : null}<span className="tq-field">{T(c.input || TQ_UI.msg)}</span></div>}
    </div>
  );
}
function TqRules({ r, L, hl }) {
  const T = (x) => tqL(x, L);
  return (
    <div className="tq-rules">
      <div className="tq-rules-h">{T(r.title || TQ_UI.rules)}</div>
      {r.rows.map((x, i) => <div key={i} className={'tq-rule' + (tqHit(hl, 'r', i) ? ' is-hl' : '')}><i>{T(TQ_UI.agar)}</i><code>{x[0] === '___' ? <TqSlot /> : T(x[0])}</code><span className="tq-ar">→</span><span>{x[1] === '___' ? <TqSlot /> : T(x[1])}</span></div>)}
      {r.none ? <div className="tq-rule is-rest"><i>{T(TQ_UI.rest)}</i><span className="tq-ar">→</span><span>{T(TQ_UI.none)}</span></div> : null}
    </div>
  );
}
function TqSearch({ s, L }) {
  const T = (x) => tqL(x, L);
  return (
    <div className="tq-ph tq-srch">
      {s.query ? <div className="tq-sbar"><span>{s.query}</span></div> : null}
      <div className="tq-sl-h">{T(s.title || TQ_UI.search)}</div>
      {s.items.map((it, i) => (
        <div key={i} className="tq-sr"><span className="tq-num">{'ABCD'[i] && s.abc ? 'ABCD'[i] : ''}</span><TqAva c={it} /><span className="tq-hn"><b>{T(it.name)}{it.verified ? <TqCheck /> : null}</b><span className="tq-sub">{it.u}{it.sub ? ' · ' + T(it.sub) : ''}</span></span></div>
      ))}
    </div>
  );
}
function TqProfile({ p, L, hl }) {
  const T = (x) => tqL(x, L);
  return (
    <div className="tq-ph tq-prof">
      <div className="tq-prof-top"><TqAva c={p} /><b>{T(p.name)}</b><span>{T(p.sub || TQ_UI.bot)}</span></div>
      <div className={'tq-prof-row' + (tqHit(hl, 'p', 'about') ? ' is-hl' : '')}><span>{T(TQ_UI.aboutL)}</span><b>{p.about === '___' ? <TqSlot /> : T(p.about)}</b></div>
      <div className="tq-prof-row"><span>{T(TQ_UI.uname)}</span><b className="tq-u">{p.u === '___' ? <TqSlot /> : p.u}</b></div>
    </div>
  );
}
function TqVis({ q, L, ok }) {
  const box = useRef(null); const inner = useRef(null);
  const tick = useAqFit(box, [ok]);
  useEffect(() => {
    const f = aqFree(box.current); const el = inner.current;
    if (!f || !el) return;
    const parts = el.children.length;
    el.style.zoom = '1'; el.style.setProperty('--tqz', '1'); el.removeAttribute('data-row'); el.removeAttribute('data-solo'); el.removeAttribute('data-full'); el.style.width = '';
    el.querySelectorAll('.tq-body').forEach((b) => { b.style.maxHeight = ''; b.style.minHeight = ''; });
    if (parts > 1 && f.width >= 600) el.setAttribute('data-row', '');
    const fit = () => Math.min((f.free - 4) / Math.max(1, el.scrollHeight), f.width / Math.max(1, el.scrollWidth));
    let z = fit();
    // телефон, тесно: вторая часть (правила, второй чат) прячется, если первая — главное (q.solo задаёт, что главное)
    if (z < 0.62 && parts > 1 && !el.hasAttribute('data-row') && q.solo !== false) { el.setAttribute('data-solo', ''); z = fit(); }
    // не мельче 0.6: переписка показывает свой конец (там ответ)
    if (z < 0.6) {
      z = 0.6;
      const need = el.scrollHeight - (f.free - 4) / z;
      const b = Array.prototype.filter.call(el.querySelectorAll('.tq-body'), (x) => x.offsetParent).sort((x, y) => y.offsetHeight - x.offsetHeight)[0];
      if (b && need > 0) { b.style.minHeight = '0'; b.style.maxHeight = Math.max(34, b.offsetHeight - need - 2) + 'px'; b.scrollTop = b.scrollHeight; }
      z = Math.min(z, fit());
    }
    const zz = Math.max(0.45, Math.min(1.35, Math.floor(z * 100) / 100));
    el.style.zoom = String(zz); el.style.setProperty('--tqz', String(zz));
    // 21.12.2026 (заказчик: картинка уже вариантов под ней): окна растягиваются во всю ширину колонки теста.
    // Края окон — по краям кнопок-вариантов (они ровно по краям .aq-vis); боковых полей у .tq-inn тогда нет.
    el.setAttribute('data-full', ''); el.style.width = Math.floor(f.width / zz) + 'px';
  }, [tick, ok]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div ref={box} className="tq-vis">
      <div ref={inner} className="tq-inn">
        {q.search ? <TqSearch s={q.search} L={L} /> : null}
        {q.chat ? <TqChat c={q.chat} L={L} ok={ok} hl={q.hl} /> : null}
        {q.chat2 ? <TqChat c={q.chat2} L={L} ok={ok} /> : null}
        {q.profile ? <TqProfile p={q.profile} L={L} hl={q.hl} /> : null}
        {q.rules ? <TqRules r={q.rules} L={L} hl={q.hl} /> : null}
      </div>
    </div>
  );
}
function tqAutoVis(list) {
  list.forEach((q) => {
    ['uz', 'ru', 'en'].forEach((L) => { if (q[L] && !q[L].opts && q.opts) q[L].opts = q.opts; });
    if (!q.vis && (q.chat || q.rules || q.search || q.profile)) q.vis = (L, T, ok) => <TqVis q={q} L={L} ok={ok} />;
  });
  return list;
}
const TQ_CSS = `
.tq-vis { width: 100%; display: flex; justify-content: center; min-height: 0; }
.tq-inn { display: flex; flex-direction: column; align-items: stretch; gap: 12px; width: max-content; font-family: Inter, system-ui, sans-serif; color: #1F2433; text-align: left; }
.tq-inn[data-row] { flex-direction: row; align-items: flex-start; }
.tq-inn[data-solo] > :not(:first-child) { display: none; }
.tq-inn[data-full] { flex: none; padding-left: 0 !important; padding-right: 0 !important; }
.tq-inn[data-full] > :is(.tq-ph, .tq-rules) { width: auto; align-self: stretch; }
.tq-inn[data-full][data-row] > * { flex: 1 1 0; min-width: 0; }
.tq-slot { display: inline-flex; align-items: center; justify-content: center; min-width: 26px; height: 1.35em; padding: 0 7px; border-radius: 6px; background: #FA4F28; color: #fff; font-weight: 800; vertical-align: middle; }
.tq-ph { width: 300px; display: flex; flex-direction: column; background: #fff; border: 1.5px solid #D5D9E3; border-radius: 22px; overflow: hidden; box-shadow: 0 10px 26px rgba(15, 23, 42, .10); }
.tq-head { display: flex; align-items: center; gap: 9px; padding: 8px 12px; border-bottom: 1px solid #E3E6EE; background: #fff; }
.tq-back { color: #3390EC; font-size: 24px; line-height: 1; margin-top: -3px; }
.tq-ava { flex: none; width: 34px; height: 34px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; color: #fff; font: 700 13px/1 Inter, system-ui, sans-serif; overflow: hidden; }
.tq-ava.is-pic svg { width: 100%; height: 100%; display: block; }
.tq-hn { display: flex; flex-direction: column; min-width: 0; }
.tq-hn b { display: inline-flex; align-items: center; gap: 4px; font-size: 14.5px; font-weight: 700; white-space: nowrap; }
.tq-vchk { width: 15px; height: 15px; flex: none; }
.tq-sub { font-size: 12px; color: #707991; }
.tq-body { display: flex; flex-direction: column; gap: 6px; padding: 10px 10px 12px; background: #DCE7D3; background-image: radial-gradient(rgba(255,255,255,.35) 1px, transparent 1.4px); background-size: 14px 14px; min-height: 90px; overflow: hidden; position: relative; }
.tq-m { display: flex; flex-direction: column; align-items: flex-start; max-width: 88%; }
.tq-m.is-me { align-self: flex-end; align-items: flex-end; }
.tq-bub { padding: 6px 10px; border-radius: 14px; border-bottom-left-radius: 5px; background: #fff; box-shadow: 0 1px 1px rgba(0,0,0,.08); font-size: 13.5px; line-height: 1.35; white-space: pre-line; overflow-wrap: anywhere; display: flex; flex-direction: column; gap: 3px; }
.tq-m.is-me .tq-bub { background: #EFFDDE; border-bottom-left-radius: 14px; border-bottom-right-radius: 5px; }
.tq-m.is-fresh .tq-bub { animation: tqIn .5s ease-out; }
@keyframes tqIn { from { opacity: .2; transform: translateY(4px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .tq-m.is-fresh .tq-bub { animation: none; } }
.tq-tr { font-size: 11.5px; color: #7A8395; border-top: 1px dashed #E3E6EE; padding-top: 3px; }
.tq-link { color: #3390EC; text-decoration: underline; }
.tq-mpic { display: block; width: 130px; height: 90px; border-radius: 10px; overflow: hidden; }
.tq-mpic svg { width: 100%; height: 100%; display: block; }
.tq-inl { display: flex; flex-direction: column; gap: 4px; margin-top: 4px; width: 100%; min-width: 180px; }
.tq-inl-r { display: flex; gap: 4px; }
.tq-inl-r span { flex: 1; text-align: center; padding: 6px 8px; border-radius: 9px; background: rgba(255,255,255,.75); color: #2A6FB8; font-size: 12.5px; font-weight: 600; white-space: nowrap; }
.tq-about { align-self: center; max-width: 90%; display: flex; flex-direction: column; gap: 3px; padding: 9px 12px; border-radius: 14px; background: #fff; font-size: 12.5px; line-height: 1.35; text-align: center; }
.tq-about b { font-size: 13px; }
.tq-start { padding: 12px; text-align: center; font-weight: 700; font-size: 14px; letter-spacing: .06em; color: #3390EC; border-top: 1px solid #E3E6EE; }
.tq-kb { display: flex; flex-direction: column; gap: 5px; padding: 6px 8px 8px; background: #F2F3F6; border-top: 1px solid #E6E8EE; }
.tq-kb-r { display: flex; gap: 5px; }
.tq-kb-r span { flex: 1; text-align: center; padding: 8px 6px; border-radius: 9px; background: #fff; box-shadow: 0 1px 1px rgba(0,0,0,.12); font-size: 12.5px; font-weight: 600; white-space: nowrap; }
.tq-kb-r span.is-q { background: #FFF1EC; }
.tq-in { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-top: 1px solid #E3E6EE; }
.tq-mbtn { flex: none; padding: 5px 10px; border-radius: 999px; background: #3390EC; color: #fff; font-size: 12.5px; font-weight: 700; }
.tq-field { flex: 1; color: #9AA1B1; font-size: 13px; }
.tq-menu { display: flex; flex-direction: column; margin: 4px -10px -12px; background: #fff; border-top: 1px solid #E3E6EE; }
.tq-cmd { display: flex; gap: 10px; padding: 7px 14px; font-size: 12.5px; border-bottom: 1px solid #F1F2F6; }
.tq-cmd b { color: #3390EC; font-weight: 700; }
.tq-site { margin: 4px -10px -12px; background: #fff; border-radius: 16px 16px 0 0; box-shadow: 0 -6px 18px rgba(0,0,0,.12); }
.tq-site-h { display: flex; gap: 10px; align-items: center; padding: 8px 12px; border-bottom: 1px solid #E3E6EE; font-size: 13px; }
.tq-site-b { display: flex; flex-direction: column; gap: 4px; padding: 14px; background: #FFF7F2; min-height: 70px; }
.tq-site-b b { color: #FA4F28; font-size: 17px; } .tq-site-b span { font-size: 12.5px; }
.tq-rules { width: 290px; background: #fff; border: 1.5px solid #E3E6EE; border-radius: 16px; padding: 10px 12px; box-shadow: 0 10px 26px rgba(15, 23, 42, .08); display: flex; flex-direction: column; gap: 5px; align-self: center; }
.tq-rules-h { font-size: 11.5px; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: #707991; padding-bottom: 3px; border-bottom: 1px solid #F1F2F6; }
.tq-rule { display: grid; grid-template-columns: auto auto auto 1fr; align-items: center; gap: 6px; font-size: 12.5px; }
.tq-rule i { font-style: normal; color: #707991; font-size: 11.5px; }
.tq-rule code { padding: 2px 7px; border-radius: 6px; background: #EEF5FF; color: #2A6FB8; font: 600 12px/1.3 ui-monospace, Menlo, monospace; white-space: nowrap; }
.tq-rule.is-rest { grid-template-columns: auto auto 1fr; color: #707991; }
.tq-ar { color: #FA4F28; font-weight: 700; }
.tq-srch .tq-sbar { margin: 10px 12px 4px; padding: 7px 12px; border-radius: 999px; background: #F1F3F6; font-size: 13px; }
.tq-sl-h { padding: 4px 14px 4px; font-size: 12px; font-weight: 700; color: #3390EC; }
.tq-sr { display: flex; align-items: center; gap: 9px; padding: 6px 12px; border-top: 1px solid #F1F2F6; }
.tq-num { width: 14px; font-weight: 800; color: #FA4F28; font-size: 13px; }
.tq-prof { padding-bottom: 6px; }
.tq-prof-top { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 14px 12px 10px; }
.tq-prof-top .tq-ava { width: 60px; height: 60px; font-size: 20px; }
.tq-prof-top b { font-size: 16px; } .tq-prof-top span { font-size: 12px; color: #707991; }
.tq-prof-row { display: flex; flex-direction: column; gap: 1px; padding: 6px 14px; border-top: 1px solid #F1F2F6; font-size: 13px; }
.tq-prof-row span { font-size: 11.5px; color: #707991; } .tq-u { color: #3390EC; }
/* 18.12.2026: тень не обрезается рамкой теста, углы на экране всегда 12 px при любом ужатии, окна ряда одной высоты */
.tq-inn { padding: 8px 10px 12px; --tqr: calc(12px / var(--tqz, 1)); }
.tq-ph, .tq-rules { border-radius: var(--tqr) !important; box-shadow: 0 3px 10px rgba(15, 23, 42, .10) !important; }
.tq-inn[data-row] { align-items: stretch; }
.tq-inn[data-row] > .tq-rules { align-self: stretch; }
.tq-site { border-radius: var(--tqr) var(--tqr) 0 0; }
.tq-kb-r span, .tq-inl-r span { white-space: normal; line-height: 1.25; min-width: 0; overflow-wrap: anywhere; display: flex; align-items: center; justify-content: center; }
/* подсветка того, о чём спрашивают */
.tq-m.is-hl .tq-bub { outline: 2.5px solid #FA4F28; outline-offset: 2px; box-shadow: 0 0 0 6px rgba(250, 79, 40, .16); }
.tq-hlt { background: rgba(250, 79, 40, .22); color: inherit; border-radius: 4px; padding: 0 2px; box-shadow: inset 0 -2px 0 #FA4F28; }
.tq-kb-r span.is-hl, .tq-mbtn.is-hl, .tq-about.is-hl { outline: 2.5px solid #FA4F28; outline-offset: 2px; }
.tq-kb.is-hl { box-shadow: inset 0 0 0 2.5px #FA4F28; background: #FFF1EC; }
.tq-rule.is-hl { margin: 0 -6px; padding: 3px 6px; border-radius: 8px; background: rgba(250, 79, 40, .12); box-shadow: inset 3px 0 0 #FA4F28; }
@media (max-width: 719px) { .tq-inn { padding: 4px 3px 7px; } .tq-kb-r span { padding: 6px 4px; font-size: 12px; } }
.tq-body:empty { min-height: 40px; }
.tq-prof-row.is-hl { background: rgba(250, 79, 40, .10); box-shadow: inset 3px 0 0 #FA4F28; }
`;
