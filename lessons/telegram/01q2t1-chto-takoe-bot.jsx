// Тест 1/5 к теме 2 курса «Telegram-бот» «Как бот понимает: команды и кнопки» — один вопрос в формате CRM «JSX savol / test» (16.12.2026).
// Собрано: node tools/webtest/build.mjs telegram 2 — вручную не править; исходник — tools/webtest/telegram/t02.jsx,
// набор — tools/aitest/kit.jsx и tools/webtest/tg-kit.jsx.
import React, { useEffect, useRef, useState } from 'react';
// =============================================================================
// ТЕСТЫ МОДУЛЯ «ИИ» — НАБОР (13.11.2026). Формат — как тесты CRM «JSX savol / test» (образцы заказчика
// ij-d01-test-01…05), дизайн — экраны «Quiz» CoddyCamp LMS (PDF заказчика), фон — в точку, как в уроках.
// Один файл — один вопрос; к уроку — 5 файлов (lessons/ai/NNtK-<slug>.jsx, K = 1…5).
//
// Договор с платформой (как у образцов): props { lang, mode: 'answer' | 'review', initialAnswer, onReady(bool),
// registerCheck(fn), onSubmit(result) }. Тест сообщает, выбран ли ответ (onReady), отдаёт платформе проверку
// (registerCheck); по её кнопке «Tekshirish» — onSubmit({ correct, questionText, studentAnswer, correctAnswer,
// options, meta: { target, ptype, level, tag } }) и отклик в самом тесте: «Barakalla!» с пояснением или «Maslahat»
// с подсказкой (верный вариант при ошибке не подсвечивается). Одна попытка. В review — отправленный ответ, без выбора.
// Своей кнопки «Tekshirish» у теста нет, как у образцов (заказчик, 13.11.2026): её рисует платформа, в просмотрщике —
// эмуляция платформы src/player/QuizShell.jsx. Отклик — плашка под вариантами, как у образцов.
// Языки: uz, ru (как у образцов) и en для просмотрщика.
// Тот же набор — у тестов курсов HTML и CSS (16.11.2026, tools/webtest/): Q.ptype — 'HTML' / 'CSS', Q.mono — варианты-код.
// =============================================================================

const AQ_LETTERS = ['A', 'B', 'C', 'D'];
const AQ_UI = {
  uz: { chip: 'Eslaymiz', ok: 'Barakalla!', hint: 'Maslahat', review: 'Javob allaqachon yuborilgan.', art: 'Rasm' },
  ru: { chip: 'Вспоминаем', ok: 'Молодец!', hint: 'Подсказка', review: 'Ответ уже отправлен.', art: 'Рисунок' },
  en: { chip: 'Let’s recall', ok: 'Well done!', hint: 'Hint', review: 'The answer has already been sent.', art: 'Picture' }
};
// Метки вопросов формулы — те же цвета, что в уроках модуля.
const AQ_FORMULA = [
  { uz: 'Nima?', ru: 'Что?', en: 'What?', c: '#FA4F28', bg: '#FFF1EC' },
  { uz: 'Nega?', ru: 'Зачем?', en: 'Why?', c: '#7C3AED', bg: '#F3EEFF' },
  { uz: 'Kim uchun?', ru: 'Для кого?', en: 'For whom?', c: '#0D9488', bg: '#E6F7F5' },
  { uz: 'Ichida nima?', ru: 'Что внутри?', en: 'What’s inside?', c: '#DB2777', bg: '#FDECF4' },
  { uz: "Ko'rinishi?", ru: 'Как выглядит?', en: 'How it looks?', c: '#65A30D', bg: '#F0F8E4' },
  { uz: 'Qanday ishlaydi?', ru: 'Как ведёт себя?', en: 'How it behaves?', c: '#B45309', bg: '#FEF3E2' },
  { uz: 'Qoidalar?', ru: 'Какие правила?', en: 'What rules?', c: '#BE123C', bg: '#FDEBEF' }
];

// ── КАРТИНКИ ВОПРОСА (лёгкие, без движка уроков) ──
// Короткая запись текста на трёх языках в данных вопроса: const T = aqL(L); T('uz', 'ru', 'en').
const aqL = (L) => (uz, ru, en) => (L === 'ru' ? ru : L === 'en' ? en : uz);
// Поле промпта: rows — [{ q: номер вопроса формулы, t: текст | null (пустая строка «…») }]
// или своя метка { lab, c, bg, t } — например, «1-prompt», «2-prompt» урока 7.
function AqPrompt({ L, rows }) {
  return (
    <div className="aq-prompt">
      {rows.map((r, i) => {
        const f = r.lab ? { c: r.c || '#475569', bg: r.bg || '#F1F5F9' } : AQ_FORMULA[r.q];
        return (
          <div key={i} className="aq-pl">
            <span className="aq-pq" style={{ background: f.c }}>{r.lab || f[L] || f.ru}</span>
            {r.t ? <span className="aq-pv" style={{ background: f.bg, color: f.c }}>{r.t}</span> : <span className="aq-pe">…</span>}
          </div>
        );
      })}
    </div>
  );
}
// Окно браузера — как в уроках модуля (Chrome: вкладка с названием, кнопки окна, адресная строка index.html).
// Сайт внутри — того же вида, что собирает ИИ в уроках (aiSite, tools/ai1/ai1-kit.jsx): меню, баннер с градиентом,
// главная кнопка, карточки, раздел цели, подвал. Страница рисуется в ширину 800 px (на телефоне — 390 px, мобильная
// версия, 480 px) и уменьшается под окно, как в уроках; сайт виден целиком, без прокрутки внутри окна.
// site: { title, em, nav: [3], badge, sub, cta, cards: [{ ic, h, p }], goal: { h, fields: [], btn } | null, foot, noFoot, focus, c, c2, bg }
function AqBrowser({ title, children, phone, compact, innerRef, style, url }) {   // url — адрес строки (тесты React: localhost:5173); без него — index.html
  return (
    <div ref={innerRef} style={style} className={'aq-br' + (phone ? ' is-phone' : '') + (compact ? ' is-compact' : '')}>
      <div className="aq-br-bar">
        <span className="aq-br-tab"><i className="aq-br-fav" /><span className="aq-br-tt">{title}</span><i className="aq-br-x" /></span>
        <i className="aq-br-plus" />
        <span className="aq-br-win"><i className="aq-w-min" /><i className="aq-w-max" /><i className="aq-br-x" /></span>
      </div>
      <div className="aq-br-tool"><span className="aq-br-ar">‹ ›</span><span className="aq-br-url"><i className="aq-br-lock" />{url || 'index.html'}</span></div>
      <div className="aq-br-body">{children}</div>
    </div>
  );
}
// Расширения сайта для вопросов уроков 2–7 (всё необязательно):
//   font — свой шрифт; dark — тёмная страница; radius / shadow ('big' | 'none') — форма карточек; heroBg — свой фон баннера;
//   btn / btnFg — свой цвет кнопок (второй цвет «Ko'rinishi?»); oneBtn — одна кнопка (без кнопки в меню); mobile — телефон (390 px, ☰), bottomBtn — кнопка внизу экрана телефона;
//   info — строка сведений под баннером [{ t, guess }]; blocks — блоки [{ h, items: [{ t, p, guess }], mark }];
//   extras — что ИИ добавил сам { popup, sale, chat }; cursor — 'hover' | 'click' над главной кнопкой; ctaHot — вид
//   кнопки под мышкой { bg, scale }; ctaBig — кнопка всегда огромная; toast — сообщение после нажатия;
//   marks — метки { hero: { t, c }, cta: { t, c }, info: { t, c }, extras: { t, c } }; у блока — свой mark.
function AqPin({ m }) { return m ? <i className="pin" style={{ background: m.c || '#475569' }}>{m.t}</i> : null; }
function AqCursor({ click }) {
  return (
    <span className={'cur' + (click ? ' is-click' : '')} aria-hidden="true">
      {click ? <i className="ring" /> : null}
      <svg viewBox="0 0 24 24"><path d="M5 2.5v17.2l4.6-4.4 3 6.6 2.9-1.3-3-6.5h6.4z" fill="#fff" stroke="#111827" strokeWidth="1.6" strokeLinejoin="round" /></svg>
    </span>
  );
}
// Свободная высота под картинку вопроса: высота .aq-main без отступов и без всех остальных частей (заголовок, варианты,
// плашка). Экран теста не прокручивается (заказчик, 13.11.2026: «нигде не должен быть скрола»): картинка берёт, что осталось.
function aqFree(el) {
  const vis = el && el.closest('.aq-vis'); const main = el && el.closest('.aq-main');
  if (!vis || !main) return null;
  const px = (v) => parseFloat(v) || 0;
  const cs = getComputedStyle(main);
  let free = main.clientHeight - px(cs.paddingTop) - px(cs.paddingBottom);
  const vs = getComputedStyle(vis);
  free -= px(vs.marginTop) + px(vs.marginBottom);
  if (cs.display !== 'grid') {
    for (const ch of main.children) {
      if (ch === vis || ch.tagName === 'STYLE') continue;
      const c = getComputedStyle(ch);
      if (c.display === 'none' || c.position === 'absolute') continue;
      free -= ch.offsetHeight + px(c.marginTop) + px(c.marginBottom);
    }
  }
  return { free: Math.max(0, Math.floor(free)), width: vis.clientWidth, wide: cs.display === 'grid' };
}
// Пересчёт при смене размера окна и когда появляется плашка ответа.
function useAqFit(ref, deps) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const main = ref.current && ref.current.closest('.aq-main');
    if (!main) return undefined;
    let raf = 0;
    const bump = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setTick((t) => t + 1)); };
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(bump) : null;
    if (ro) { ro.observe(main); Array.prototype.forEach.call(main.children, (c) => ro.observe(c)); }
    const mo = typeof MutationObserver !== 'undefined' ? new MutationObserver(() => { if (ro) Array.prototype.forEach.call(main.children, (c) => ro.observe(c)); bump(); }) : null;
    if (mo) mo.observe(main, { childList: true });
    window.addEventListener('resize', bump);
    return () => { cancelAnimationFrame(raf); if (ro) ro.disconnect(); if (mo) mo.disconnect(); window.removeEventListener('resize', bump); };
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
  return tick;
}
// Сайт в окне. Масштаб — по ширине и по свободной высоте; если по высоте сайт стал бы мельче читаемого, окно показывает
// его часть — от элемента S.focus (селектор внутри страницы: '.blk', '.info', '.goal', '.cards' …), как в уроках на телефоне.
// @IKONKALAR-E@ — рисунки вместо эмодзи сайтов «ИИ» (09.12.2026); вставляет node tools/ikonkalar/build.mjs.
const EMO_SVG = {"asbob":"<path d=\"M14 50L38 26\" stroke=\"#64748B\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M36 14a10 10 0 0 0 14 14l-6-6 0-8z\" fill=\"#94A3B8\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M48 50L24 26\" stroke=\"#FA4F28\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M14 14l8 2 4 8-6 2-8-4z\" fill=\"#475569\"/>","avatar":"<circle cx=\"32\" cy=\"32\" r=\"30\" fill=\"#FFCC80\"/><path d=\"M12 54c3-10 11-15 20-15s17 5 20 15a30 30 0 0 1-40 0z\" fill=\"#FA4F28\"/><circle cx=\"32\" cy=\"27\" r=\"12\" fill=\"#FDE3C8\"/><path d=\"M20 25c0-8 6-13 12-13s12 5 12 13c-3-4-8-6-12-6s-9 2-12 6z\" fill=\"#5B3A1E\"/><circle cx=\"27.5\" cy=\"28\" r=\"1.8\" fill=\"#3F2A16\"/><circle cx=\"36.5\" cy=\"28\" r=\"1.8\" fill=\"#3F2A16\"/><path d=\"M28 33c2 2 6 2 8 0\" stroke=\"#3F2A16\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>","belgi":"<circle cx=\"32\" cy=\"32\" r=\"27\" fill=\"#22C55E\"/><path d=\"M19 33l9 9 18-19\" fill=\"none\" stroke=\"#FFF\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>","chat":"<path d=\"M10 10h44a5 5 0 0 1 5 5v24a5 5 0 0 1-5 5H28l-12 10v-10h-6a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5z\" fill=\"#FA4F28\"/><g fill=\"#FFF\"><circle cx=\"21\" cy=\"27\" r=\"3.5\"/><circle cx=\"32\" cy=\"27\" r=\"3.5\"/><circle cx=\"43\" cy=\"27\" r=\"3.5\"/></g>","gul":"<path d=\"M32 36v24\" stroke=\"#16A34A\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M32 50c-8-1-12-6-12-11 6 0 11 4 12 11zM32 46c7-1 11-6 11-10-5 0-10 4-11 10z\" fill=\"#22C55E\"/><g fill=\"#F472B6\"><circle cx=\"32\" cy=\"12\" r=\"8\"/><circle cx=\"43\" cy=\"20\" r=\"8\"/><circle cx=\"39\" cy=\"32\" r=\"8\"/><circle cx=\"25\" cy=\"32\" r=\"8\"/><circle cx=\"21\" cy=\"20\" r=\"8\"/></g><circle cx=\"32\" cy=\"23\" r=\"6\" fill=\"#FBBF24\"/>","joy":"<path d=\"M32 60C20 45 12 34 12 24a20 20 0 0 1 40 0c0 10-8 21-20 36z\" fill=\"#EF4444\" stroke=\"#B91C1C\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"24\" r=\"8\" fill=\"#FFF\"/>","kalendar":"<rect x=\"8\" y=\"12\" width=\"48\" height=\"44\" rx=\"6\" fill=\"#FFF\" stroke=\"#475569\" stroke-width=\"2.5\"/><path d=\"M8 18a6 6 0 0 1 6-6h36a6 6 0 0 1 6 6v8H8z\" fill=\"#EF4444\"/><path d=\"M20 6v12M44 6v12\" stroke=\"#475569\" stroke-width=\"4\" stroke-linecap=\"round\"/><g fill=\"#94A3B8\"><rect x=\"16\" y=\"32\" width=\"7\" height=\"6\" rx=\"1\"/><rect x=\"29\" y=\"32\" width=\"7\" height=\"6\" rx=\"1\"/><rect x=\"42\" y=\"32\" width=\"7\" height=\"6\" rx=\"1\"/><rect x=\"16\" y=\"43\" width=\"7\" height=\"6\" rx=\"1\"/><rect x=\"29\" y=\"43\" width=\"7\" height=\"6\" rx=\"1\"/></g><rect x=\"42\" y=\"43\" width=\"7\" height=\"6\" rx=\"1\" fill=\"#FA4F28\"/>","kitob":"<path d=\"M8 12c8-3 17-3 24 3v41c-7-6-16-6-24-3z\" fill=\"#3B82F6\"/><path d=\"M56 12c-8-3-17-3-24 3v41c7-6 16-6 24-3z\" fill=\"#60A5FA\"/><path d=\"M14 22c5-1 9-1 13 1M14 30c5-1 9-1 13 1M37 23c4-2 8-2 13-1M37 31c4-2 8-2 13-1\" stroke=\"#DBEAFE\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>","kompyuter":"<rect x=\"10\" y=\"10\" width=\"44\" height=\"30\" rx=\"3\" fill=\"#1E293B\"/><rect x=\"14\" y=\"14\" width=\"36\" height=\"22\" fill=\"#38BDF8\"/><path d=\"M4 46h56l-4 8H8z\" fill=\"#94A3B8\"/><path d=\"M26 50h12\" stroke=\"#475569\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>","kubok":"<path d=\"M20 10h24v14c0 9-5 16-12 16s-12-7-12-16z\" fill=\"#FBBF24\" stroke=\"#B45309\" stroke-width=\"2.5\"/><path d=\"M20 16h-8c0 8 4 12 9 13M44 16h8c0 8-4 12-9 13\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"2.5\"/><rect x=\"28\" y=\"40\" width=\"8\" height=\"8\" fill=\"#D97706\"/><rect x=\"18\" y=\"48\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#92400E\"/><path d=\"M32 16l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5z\" fill=\"#FFF\"/>","mold":"<path d=\"M32 6C17 6 6 17 6 30c0 12 9 19 17 17 5-1 5 4 3 7-2 4 2 6 7 6 15 0 25-13 25-28C58 18 47 6 32 6z\" fill=\"#FDE68A\" stroke=\"#B45309\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"20\" cy=\"26\" r=\"5\" fill=\"#EF4444\"/><circle cx=\"31\" cy=\"17\" r=\"5\" fill=\"#3B82F6\"/><circle cx=\"44\" cy=\"22\" r=\"5\" fill=\"#22C55E\"/><circle cx=\"46\" cy=\"37\" r=\"5\" fill=\"#A855F7\"/>","murabbiy":"<rect x=\"34\" y=\"8\" width=\"26\" height=\"18\" rx=\"2\" fill=\"#15803D\" stroke=\"#14532D\" stroke-width=\"2\"/><path d=\"M39 14h12M39 19h8\" stroke=\"#DCFCE7\" stroke-width=\"2\"/><circle cx=\"22\" cy=\"22\" r=\"10\" fill=\"#FDE3C8\"/><path d=\"M12 20c0-7 5-10 10-10s10 3 10 10c-3-3-6-4-10-4s-7 1-10 4z\" fill=\"#3F2A16\"/><path d=\"M6 58c0-12 7-20 16-20s16 8 16 20z\" fill=\"#3B82F6\"/><path d=\"M30 44l10-12\" stroke=\"#FDE3C8\" stroke-width=\"4\" stroke-linecap=\"round\"/>","oyin":"<path d=\"M18 18h28c8 0 13 8 14 20 1 9-3 14-8 14-4 0-6-4-9-8H21c-3 4-5 8-9 8-5 0-9-5-8-14 1-12 6-20 14-20z\" fill=\"#334155\"/><path d=\"M19 27v12M13 33h12\" stroke=\"#FFF\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"43\" cy=\"29\" r=\"3.5\" fill=\"#22C55E\"/><circle cx=\"49\" cy=\"35\" r=\"3.5\" fill=\"#EF4444\"/>","rasm":"<rect x=\"6\" y=\"10\" width=\"52\" height=\"44\" rx=\"5\" fill=\"#E0F2FE\" stroke=\"#475569\" stroke-width=\"2.5\"/><circle cx=\"44\" cy=\"23\" r=\"5\" fill=\"#FBBF24\"/><path d=\"M8 50l16-20 12 13 7-7 13 14v1a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3z\" fill=\"#22C55E\"/>","robot":"<path d=\"M32 6v8\" stroke=\"#475569\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"6\" r=\"3.5\" fill=\"#FA4F28\"/><rect x=\"12\" y=\"14\" width=\"40\" height=\"30\" rx=\"8\" fill=\"#CBD5E1\" stroke=\"#475569\" stroke-width=\"2.5\"/><circle cx=\"24\" cy=\"28\" r=\"5\" fill=\"#38BDF8\"/><circle cx=\"40\" cy=\"28\" r=\"5\" fill=\"#38BDF8\"/><rect x=\"24\" y=\"36\" width=\"16\" height=\"3\" rx=\"1.5\" fill=\"#475569\"/><rect x=\"18\" y=\"46\" width=\"28\" height=\"14\" rx=\"4\" fill=\"#94A3B8\"/>","shaxmat":"<circle cx=\"32\" cy=\"14\" r=\"8\" fill=\"#1E293B\"/><path d=\"M26 22h12l3 20H23z\" fill=\"#1E293B\"/><rect x=\"16\" y=\"44\" width=\"32\" height=\"10\" rx=\"3\" fill=\"#334155\"/><path d=\"M21 42h22\" stroke=\"#475569\" stroke-width=\"4\" stroke-linecap=\"round\"/>","sovga":"<rect x=\"9\" y=\"26\" width=\"46\" height=\"30\" rx=\"3\" fill=\"#EF4444\"/><rect x=\"6\" y=\"18\" width=\"52\" height=\"11\" rx=\"3\" fill=\"#F87171\"/><rect x=\"28\" y=\"18\" width=\"8\" height=\"38\" fill=\"#FBBF24\"/><path d=\"M32 18c-4-9-14-11-14-5s10 5 14 5zM32 18c4-9 14-11 14-5s-10 5-14 5z\" fill=\"none\" stroke=\"#FBBF24\" stroke-width=\"4\" stroke-linejoin=\"round\"/>","suv":"<path d=\"M4 26c7-7 14-7 21 0s14 7 21 0 11-7 14-4v10c-3-3-7-3-14 4s-14 7-21 0-14-7-21 0z\" fill=\"#38BDF8\"/><path d=\"M4 42c7-7 14-7 21 0s14 7 21 0 11-7 14-4v14H4z\" fill=\"#0284C7\"/>","telefon":"<path d=\"M17 6c4-1 7 2 9 8l2 6c1 3-1 5-4 7 2 6 7 11 13 13 2-3 4-5 7-4l6 2c6 2 9 5 8 9-1 6-6 10-12 10C29 57 7 35 7 18 7 12 11 7 17 6z\" fill=\"#22C55E\" stroke=\"#15803D\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>","top":"<circle cx=\"32\" cy=\"32\" r=\"26\" fill=\"#FFF\" stroke=\"#111827\" stroke-width=\"2.5\"/><path d=\"M32 22l9.5 7-3.6 11.2H26.1L22.5 29z\" fill=\"#111827\"/><path d=\"M32 22v-8M41.5 29l7.6-2.5M37.9 40.2l4.7 6.5M26.1 40.2l-4.7 6.5M22.5 29l-7.6-2.5\" stroke=\"#111827\" stroke-width=\"2\"/><path d=\"M26 7.5l6 6.5 6-6.5a26 26 0 0 0-12 0zM49.1 26.5l8.3 3.6a26 26 0 0 0-3.7-11.4zM42.6 46.7l.4 9a26 26 0 0 0 9.7-7.2zM21.4 46.7l-10.1 1.8a26 26 0 0 0 9.7 7.2zM14.9 26.5L10.3 18.7a26 26 0 0 0-3.7 11.4z\" fill=\"#111827\"/>","xat":"<rect x=\"6\" y=\"14\" width=\"52\" height=\"36\" rx=\"5\" fill=\"#FFF\" stroke=\"#475569\" stroke-width=\"2.5\"/><path d=\"M8 17l24 19 24-19\" fill=\"none\" stroke=\"#FA4F28\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>"};
const EMO_MAP = {"✅":"belgi","✔":"belgi","📞":"telefon","📱":"telefon","📍":"joy","🗺":"joy","🗓":"kalendar","📅":"kalendar","🖼":"rasm","📸":"rasm","🎬":"rasm","🏺":"rasm","🎁":"sovga","🧸":"sovga","📚":"kitob","📖":"kitob","📘":"kitob","📗":"kitob","📜":"kitob","📋":"kitob","📊":"kitob","🎮":"oyin","🕹":"oyin","👾":"oyin","🎨":"mold","🖌":"mold","✏":"mold","🏊":"suv","🌊":"suv","🏖":"suv","♟":"shaxmat","🌷":"gul","🌸":"gul","💐":"gul","💻":"kompyuter","📺":"kompyuter","✉":"xat","💬":"chat","⚽":"top","🏀":"top","🎾":"top","🛝":"top","🤖":"robot","🏆":"kubok","🏅":"kubok","🔧":"asbob","📐":"asbob","🧱":"asbob","👩‍🏫":"murabbiy","🧑‍🏫":"murabbiy","👨‍🏫":"murabbiy","🧑‍🍳":"avatar","👩‍🍳":"avatar","👧":"avatar","👥":"avatar","🦸":"avatar","👉":null};
// @/IKONKALAR-E@
// Эмодзи на сайтах «ИИ» → рисунки (09.12.2026: «давай уберем в целом и это и эмодзи»). \u2630 \u2713 \u2715 \u2717 — текст, не эмодзи.
const EMO_RE = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2B55}]\uFE0F?(?:\u200D[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]\uFE0F?)*/gu;
const emoSplit = (s) => {
  const str = String(s); const out = []; let last = 0; let hit = false;
  str.replace(EMO_RE, (m, off) => {
    const key = m.replace(/\uFE0F/g, '');
    if (/^[\u2630\u2713\u2715\u2717]$/.test(key)) return m;
    hit = true;
    let a = str.slice(last, off);
    const name = EMO_MAP[key] || EMO_MAP[key.split('\u200D')[0]] || null;
    if (!name && !a.trim() && out.length === 0) a = '';
    if (a) out.push(a);
    if (name) out.push({ emo: name });
    last = off + m.length;
    if (!name && str.charAt(last) === ' ' && (!a || /\s$/.test(a))) last += 1;
    return m;
  });
  if (!hit) return null;
  if (last < str.length) out.push(str.slice(last));
  return out;
};
const EMO_URI = {};
const emoSrc = (n) => EMO_URI[n] || (EMO_URI[n] = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' + (EMO_SVG[n] || '') + '</svg>'));
const EMO_ST = { width: '1em', height: '1em', verticalAlign: '-0.15em', display: 'inline-block' };
const emoR = (s, key) => {
  if (typeof s !== 'string') return s;
  const p = emoSplit(s);
  if (!p) return s;
  return p.map((x, i) => (typeof x === 'string' ? x : React.createElement('img', { key: (key || 'e') + i, className: 'emo', src: emoSrc(x.emo), alt: '', draggable: false, style: EMO_ST })));
};

function AqSite({ site }) {
  const S = site;
  const frame = useRef(null);
  const docRef = useRef(null);
  const tick = useAqFit(frame, [site]);
  const [fit, setFit] = useState(null);
  useEffect(() => {
    const f = aqFree(frame.current); const doc = docRef.current;
    if (!f || !doc) return;
    const phone = !!S.mobile;
    const narrow = !f.wide && f.width < 560;
    const vw = phone ? 390 : narrow ? 480 : 800;
    const maxW = phone ? Math.min(f.width, 300) : Math.min(f.width, f.wide ? 640 : 520);
    // Высота полос Chrome — по самим полосам: у спрятанного окна высота 0, разность уходила в минус, и окно после ответа
    // мигало «спрятано — показано обрезанным» (тест 03t4 на 360×640; 16.11.2026).
    const barEl = frame.current.querySelector('.aq-br-bar'); const toolEl = frame.current.querySelector('.aq-br-tool');
    let chrome = ((barEl && barEl.offsetHeight) || 31) + ((toolEl && toolEl.offsetHeight) || 0);
    // Телефон и тесно (после ответа на маленьком экране): полоса вкладки прячется — всё место сайту (03t4, 16.11.2026).
    const compact = narrow && f.free - chrome < 90;
    if (compact) chrome = 0;
    const docH = doc.offsetHeight;
    const kW = maxW / vw, kH = (f.free - chrome) / docH;
    const kMin = Math.min(kW, phone ? 0.62 : narrow ? 0.6 : 0.42);   // мельче — текст сайта не прочитать
    const k = Math.max(Math.min(kW, kH), kMin);
    const fullH = Math.round(docH * k);
    const viewH = Math.max(0, Math.min(fullH, f.free - chrome));
    let off = 0;
    if (viewH < fullH && S.focus) {
      const el = doc.querySelector(S.focus);
      if (el) off = Math.min(fullH - viewH, Math.max(0, Math.round((el.offsetTop - 8) * k)));
    }
    const next = { vw, k, viewH, off, compact, hide: viewH < 56 };   // полоса от focus в 56+ px ещё читается (03t4 после ответа; 16.11.2026)
    setFit((p) => (p && p.vw === next.vw && Math.abs(p.k - next.k) < 0.002 && p.viewH === next.viewH && p.off === next.off && p.hide === next.hide && p.compact === next.compact ? p : next));
  }, [tick, site, fit && fit.vw]); // eslint-disable-line react-hooks/exhaustive-deps
  const vw = fit ? fit.vw : (S.mobile ? 390 : 800);
  const k = fit ? fit.k : 0;
  const vars = { '--c': S.c, '--c2': S.c2, '--bg': S.bg, '--rad': (S.radius != null ? S.radius : 16) + 'px' };
  if (S.font) vars.fontFamily = S.font;
  if (S.heroBg) vars['--hero'] = S.heroBg;
  if (S.btn) { vars['--btn'] = S.btn; vars['--btnfg'] = S.btnFg || '#1F2937'; }
  const M = S.marks || {};
  const cls = 'aq-doc' + (vw < 600 ? ' is-m' : '') + (S.dark ? ' is-dark' : '') + (S.shadow === 'big' ? ' sh-big' : S.shadow === 'none' ? ' sh-none' : '') + (S.heroBg ? ' has-hero' : '') + (S.btn ? ' has-btn' : '');
  const hot = S.cursor === 'hover' && S.ctaHot ? { background: S.ctaHot.bg || undefined, color: S.ctaHot.fg || undefined, transform: 'scale(' + (S.ctaHot.scale || 1) + ')' } : null;
  return (
    <AqBrowser title={S.title} phone={!!S.mobile} compact={!!(fit && fit.compact)} innerRef={frame} style={fit ? { width: Math.round(vw * k), visibility: fit.hide ? 'hidden' : 'visible', height: fit.hide ? 0 : undefined } : { visibility: 'hidden' }}>
      <div className="aq-page" style={{ height: fit ? fit.viewH : 1 }}>
        <div className="aq-scale" style={{ transform: fit ? 'translateY(' + -fit.off + 'px)' : undefined }}>
          <div ref={docRef} className={cls} style={Object.assign({ width: vw, transform: 'scale(' + (k || 1) + ')' }, vars)}>
            <div className="nav"><span className="logo">{emoR(S.em + ' ' + S.title.split(/\s+/).slice(0, 2).join(' '), 'lg')}</span>
              {S.mobile ? <span className="burger">☰</span> : <><div className="links">{S.nav.map((x, i) => <span key={i}>{emoR(x)}</span>)}</div>{S.oneBtn ? <span /> : <span className="navbtn">{emoR(S.cta)}</span>}</>}</div>
            <div className="hero">
              {S.badge ? <span className="badge">{emoR(S.badge)}</span> : null}<h1 className="title">{emoR(S.title)}</h1>{S.sub ? <p className="sub">{emoR(S.sub)}</p> : null}
              <span className="cta-w"><button type="button" tabIndex={-1} className={'cta' + (S.ctaBig ? ' is-big' : '')} style={hot || undefined}>{emoR(S.cta)}</button>{S.cursor ? <AqCursor click={S.cursor === 'click'} /> : null}<AqPin m={M.cta} /></span>
              {S.toast ? <div className="toast">{emoR(S.toast)}</div> : null}
              {S.extras && S.extras.sale ? <span className="sale">{emoR(S.extras.sale)}</span> : null}
              <AqPin m={M.hero} />
            </div>
            {S.info && S.info.length ? <div className="info">{S.info.map((x, i) => <span key={i} className={x.guess ? 'is-guess' : ''}>{emoR(x.t)}{x.guess ? <i className="tx">{x.guess}</i> : null}</span>)}<AqPin m={M.info} /></div> : null}
            {S.cards && S.cards.length ? <div className="cards">{S.cards.map((c, i) => <div key={i} className="card"><div className="ic">{emoR(c.ic)}</div><h3 className="ch">{emoR(c.h)}</h3><p className="cp">{emoR(c.p)}</p></div>)}</div> : null}
            {(S.blocks || []).map((b, i) => (
              <div key={i} className="blk"><h2 className="bh">{emoR(b.h)}</h2>
                <div className="row3">{b.items.map((x, j) => <div key={j} className={'it' + (x.wide ? ' wide' : '')}>{x.ic ? <div className="ic">{emoR(x.ic)}</div> : null}{emoR(x.t)}{x.p ? <p className="pr">{emoR(x.p)}{x.guess ? <i className="tx">{x.guess}</i> : null}</p> : x.guess ? <i className="tx">{x.guess}</i> : null}</div>)}</div>
                <AqPin m={b.mark} /></div>
            ))}
            {S.goal ? <div className="goal"><h2 className="gh">{emoR(S.goal.h)}</h2>{S.goal.fields.map((x, i) => <div key={i} className="inp">{emoR(x)}</div>)}<button type="button" tabIndex={-1} className="btn2">{emoR(S.goal.btn)}</button></div> : null}
            {S.bottomBtn ? <div className="bottom"><span>{emoR(S.bottomBtn)}</span></div> : null}
            {S.noFoot ? null : <div className="foot">{emoR('© 2026 ' + S.title + '. ' + S.foot, 'ft')}</div>}
            {S.extras && S.extras.popup ? <div className="popup"><b>{S.extras.popup}</b><span className="inp">{emoR('✉ email', 'em')}</span><AqPin m={M.extras} /></div> : null}
            {S.extras && S.extras.chat ? <span className="chat">{emoR('💬', 'ch')}</span> : null}
          </div>
        </div>
      </div>
    </AqBrowser>
  );
}
// Сообщение клиента — облачко.
function AqMsg({ who, text }) {
  return <div className="aq-msg"><b>{who}</b><span>{text}</span></div>;
}

// ── ВОПРОС ──
// Высота теста — по месту, которое платформа оставила (заказчик, 17.11.2026: «платформа сама ставит верхнюю и нижнюю часть,
// у меня в тестах появляется скролл»). В CRM над тестом — шапка платформы, под ним — её «Tekshirish»; «весь экран минус 80 px»
// оказывался выше свободного места. Тест меряет, где он начинается, оставляет снизу место кнопке и, если страница или
// прокручиваемый родитель всё равно выходят за экран, ужимается ровно на этот хвост. В просмотрщике высоту задаёт QuizShell
// (--aq-h) — там не трогаем.
const AQ_RESERVE = 80, AQ_MIN = 240;
// Сколько низа окна закрывает платформа: её панель «Tekshirish», а после ответа — «Noto'g'ri javob» / монеты + «Keyingisi»
// (на ноутбуке 130–250 px). Снизу вверх ищем первую точку, где под пальцем уже сам тест или его фон (LMS, 17.11.2026).
function aqCover(el) {
  const D = el.ownerDocument, W = D.defaultView;
  if (!D.elementFromPoint) return 0;
  const r = el.getBoundingClientRect();
  let cover = 0;
  for (const x of [r.left + r.width * 0.5, r.left + 30, r.right - 30]) {
    if (x < 1 || x > W.innerWidth - 1) continue;
    for (let y = W.innerHeight - 2; y > W.innerHeight * 0.3; y -= 4) {
      const hit = D.elementFromPoint(x, y);
      if (!hit) break;
      if (el.contains(hit) || hit.contains(el)) { cover = Math.max(cover, W.innerHeight - 2 - y); break; }
    }
  }
  return cover;
}
// Высота теста — от его верха до низа окна минус панель платформы; пересчёт при смене окна и после ответа (панель растёт).
// low — ноутбук с низким окном: раскладка плотнее (.aq.is-low). ver растёт, когда высота поменялась.
// Платформа может держать тест в окне (iframe), высоту которого подгоняет под его содержимое (страница ученика
// go.junior-it.uz, 01.12.2026): тогда «до низа окна минус 80 px» каждый раз отнимает 80 px, тест съёживается до 240 px,
// картинка прячется, а варианты C–D уходят за край — верный ответ не нажать. Признак такого окна: оно ровно по
// документу, а под тестом нет оставленного места. Тогда высота — по содержимому, а не по окну.
// И в любом окне тест не ниже вопроса, вариантов и плашки без картинки: варианты не обрезаются никогда.
function aqRest(el) {   // высота всего, кроме картинки: шапка, вопрос, варианты, плашка, отступы
  const m = el.querySelector('.aq-main');
  if (!m) return AQ_MIN;
  const W = el.ownerDocument.defaultView, cs = W.getComputedStyle(m);
  let h = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
  Array.prototype.forEach.call(m.children, (c) => {
    if (c.classList.contains('aq-vis') || c.tagName === 'STYLE') return;
    const s = W.getComputedStyle(c);
    if (s.display === 'none') return;
    h += c.offsetHeight + (parseFloat(s.marginTop) || 0) + (parseFloat(s.marginBottom) || 0);
  });
  return Math.ceil(h) + 2;
}
function useAqHeight(ref, dep) {
  const [st, setSt] = useState({ low: false, ver: 0, auto: false });
  const fitRef = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const W = el.ownerDocument.defaultView, D = el.ownerDocument.documentElement;
    let ro = null, raf = 0;
    let inFrame = false;
    try { inFrame = W.parent !== W; } catch (e) { inFrame = true; }
    let lastH = -1, auto = false;
    const fit = () => {
      if (W.getComputedStyle(el).getPropertyValue('--aq-h').trim()) el.style.height = '';
      else {
        const rest = aqRest(el);
        const hasVis = !!el.querySelector('.aq-vis');
        const gap = W.innerHeight - el.getBoundingClientRect().bottom;
        if (!auto && inFrame && lastH > 0 && Math.abs(D.scrollHeight - W.innerHeight) <= 2 && gap < AQ_RESERVE - 10) {
          auto = true;
          setSt((p) => ({ ...p, auto: true, ver: p.ver + 1 }));
          const m = el.querySelector('.aq-main');   // высота по содержимому — пересчёт, когда меняется содержимое
          if (m && typeof ResizeObserver !== 'undefined') {
            ro = new ResizeObserver(() => { W.cancelAnimationFrame(raf); raf = W.requestAnimationFrame(fit); });
            Array.prototype.forEach.call(m.children, (c) => ro.observe(c));
            const vc = m.querySelector('.aq-vis > *'); if (vc) ro.observe(vc);
          }
        }
        if (auto) {   // окно растёт под тест: высота по содержимому, картинке — заметное место, но не выше экрана телефона
          const scr = (W.screen && W.screen.availHeight) || 800;
          const vis = el.querySelector('.aq-vis'), card = vis && vis.firstElementChild;
          let want = hasVis ? Math.min(420, Math.max(220, Math.round(el.clientWidth * 0.8))) : 0;
          if (card && card.matches('.aq-prompt, .aq-msg') && !card.style.zoom) want = Math.min(want, card.offsetHeight + (parseFloat(W.getComputedStyle(vis).marginTop) || 0) + 4);
          const cap = Math.max(rest + (hasVis ? 160 : 0), scr - 300);
          el.style.height = Math.max(rest, Math.min(rest + want, cap)) + 'px';
        } else {
          const res = Math.max(AQ_RESERVE, aqCover(el));
          const h = Math.max(AQ_MIN, rest, Math.round(W.innerHeight - el.getBoundingClientRect().top - res));
          el.style.height = h + 'px';
          let over = D.scrollHeight - W.innerHeight;
          for (let p = el.parentElement; p && p !== D && p !== el.ownerDocument.body; p = p.parentElement) {
            const oy = W.getComputedStyle(p).overflowY;
            if ((oy === 'auto' || oy === 'scroll') && p.scrollHeight > p.clientHeight + 1) { over = Math.max(over, p.scrollHeight - p.clientHeight); break; }
          }
          if (over > 1) el.style.height = Math.max(AQ_MIN, rest, h - Math.ceil(over)) + 'px';
        }
      }
      const hh = el.clientHeight;
      if (Math.abs(hh - lastH) > 1) {
        lastH = hh;
        const low = el.clientWidth >= 720 && hh < 600;
        setSt((p) => ({ ...p, low, ver: p.ver + 1 }));
      }
    };
    fitRef.current = fit;
    fit();
    const t1 = setTimeout(fit, 300), t2 = setTimeout(fit, 1200);
    W.addEventListener('resize', fit);
    return () => { clearTimeout(t1); clearTimeout(t2); W.removeEventListener('resize', fit); fitRef.current = null; if (ro) ro.disconnect(); W.cancelAnimationFrame(raf); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {   // после ответа панель платформы вырастает не сразу — меряем ещё несколько раз
    if (!dep) return undefined;
    const t = [60, 400, 1000, 2000].map((ms) => setTimeout(() => { if (fitRef.current) fitRef.current(); }, ms));
    return () => t.forEach(clearTimeout);
  }, [dep]);
  return st;
}
function AqTest({ Q, lang, mode = 'answer', initialAnswer = null, onReady, registerCheck, onSubmit }) {
  const rootRef = useRef(null);
  const L = lang === 'ru' ? 'ru' : lang === 'en' ? 'en' : 'uz';
  const T = Q[L] || Q.ru;
  const U = AQ_UI[L];
  const answering = mode === 'answer', review = mode === 'review';
  const fromAnswer = (a) => {
    const s = typeof a === 'string' ? a : a && typeof a.studentAnswer === 'string' ? a.studentAnswer : null;
    if (s === null) return null;
    for (const l of ['uz', 'ru', 'en']) { const i = Q[l] ? Q[l].opts.indexOf(s) : -1; if (i >= 0) return i; }
    return null;
  };
  const [sel, setSel] = useState(() => (review ? fromAnswer(initialAnswer) : null));
  const [checked, setChecked] = useState(false);
  const sent = useRef(false);
  const fbRef = useRef(null);
  const ok = checked && sel === Q.correct;
  const hgt = useAqHeight(rootRef, checked);
  const check = () => {
    if (!answering || sel === null || sent.current) return;
    sent.current = true; setChecked(true);
    if (onSubmit) onSubmit({ correct: sel === Q.correct, questionText: T.q, studentAnswer: T.opts[sel], correctAnswer: T.opts[Q.correct], options: T.opts.slice(), meta: { target: Q.target, ptype: Q.ptype || 'AI', level: 1, tag: Q.tag } });
  };
  useEffect(() => { if (onReady) onReady(answering && sel !== null && !checked); return () => { if (onReady) onReady(false); }; }, [sel, checked, answering, onReady]);
  useEffect(() => { if (!registerCheck) return undefined; registerCheck(check); return () => registerCheck(null); }); // eslint-disable-line react-hooks/exhaustive-deps
  // Экран не прокручивается: если вопрос с картинкой-промптом всё же не влез (очень низкий телефон), картинка прячется,
  // а вопрос, варианты и плашка остаются целиком. Окно сайта подгоняет себя само (AqSite).
  const mainRef = useRef(null);
  const [tight, setTight] = useState(false);
  // Ноутбук в LMS (is-low): после ответа сначала прячутся невыбранные варианты (slim), картинка остаётся; прячется она, только если и тогда тесно.
  const [slim, setSlim] = useState(false);
  const shrink = () => { if (hgt.auto) return; if (hgt.low && checked && !slim) setSlim(true); else setTight(true); };
  // Огрызок: после ответа картинку сжало до полоски (меньше двух строк кода), хотя до ответа она была заметно больше.
  // Короткий код в 1–2 строки сам по себе низкий — его не трогаем.
  const visMax = useRef(0);
  const aqStub = (v) => v.clientHeight < 72 && visMax.current - v.clientHeight > 12;
  // Картинку спрятали после ответа, а под плашкой осталось много пустого места (сжатие было мгновением перестройки) — вернуть.
  // В плотной раскладке ноутбука (is-low) не возвращаем: там спрятаны и варианты, место считается не так.
  const roomBack = (m) => {
    const last = m.lastElementChild; if (!last) return false;
    const pb = parseFloat(getComputedStyle(m).paddingBottom) || 0;
    return m.getBoundingClientRect().bottom - pb - last.getBoundingClientRect().bottom > 110;
  };
  const fitTick = useAqFit(mainRef, []);
  useEffect(() => { if (tight) setTight(false); if (slim) setSlim(false); }, [hgt.ver]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!checked && slim) setSlim(false); }, [checked]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const m = mainRef.current;
    if (!m) return;
    if (m.querySelector('.aq-br')) {   // окно сайта или страницы подгоняет себя само; после ответа от него осталась полоска — прячем
      const v = m.querySelector('.aq-vis');
      if (v && !checked) visMax.current = Math.max(visMax.current, v.clientHeight);
      if (tight && !checked) setTight(false);
      if (tight && checked && !hgt.low && roomBack(m)) { setTight(false); return undefined; }
      if (checked && v && !tight && aqStub(v)) {   // прячем, только если полоска держится (не мгновение перестройки после ответа)
        const t = setTimeout(() => { if (aqStub(v)) shrink(); }, 450);
        return () => clearTimeout(t);
      }
      return undefined;
    }
    // Карточка промпта или сообщение не влезли (после ответа на маленьком телефоне) — карточка уменьшается целиком,
    // а не срезается снизу; мельче 62% — прячется, как раньше (тесты 02t3, 03t1 на 360×640; 16.11.2026).
    const vis = m.querySelector('.aq-vis'); const card = vis && vis.firstElementChild;
    if (card && card.matches('.aq-prompt, .aq-msg')) {
      card.style.zoom = '';
      const need = card.offsetHeight, have = vis.clientHeight;
      if (need > have + 1) { const k = have / need; if (k >= 0.62) card.style.zoom = String(Math.floor(k * 1000) / 1000); else if (!tight) shrink(); }
    }
    if (!tight && m.scrollHeight > m.clientHeight + 1) shrink();
    // От картинки осталась полоска (ноутбук в LMS после верного ответа: панель с монетами ≈ 250 px) — прячем её целиком.
    if (vis && !checked) visMax.current = Math.max(visMax.current, vis.clientHeight);
    if (tight && checked && !hgt.low && vis && !(card && card.matches('.aq-prompt, .aq-msg')) && roomBack(m)) { setTight(false); return undefined; }
    if (!tight && vis && checked && aqStub(vis)) {
      const t = setTimeout(() => { if (aqStub(vis)) shrink(); }, 450);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [fitTick, checked, tight, slim]);
  const fb = checked ? (
    <div ref={fbRef} className={'aq-fb ' + (ok ? 'is-ok' : 'is-bad')} aria-live="polite">
      <div className="aq-fb-in">
        <span className="aq-fb-ic">{ok ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></svg>}</span>
        <div className="aq-fb-tx"><b>{ok ? U.ok : U.hint}</b><p>{ok ? T.ok : T.hint}</p></div>
      </div>
    </div>
  ) : null;
  return (
    <section ref={rootRef} className={'aq' + (tight ? ' is-tight' : '') + (slim || tight ? ' is-slim' : '') + (hgt.low ? ' is-low' : '') + (checked ? ' is-done' : '')} lang={L}>
      <style>{AQ_CSS}</style>
      <div className="aq-main" ref={mainRef}>
        <span className="aq-chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7v13M3 18.5V5.5a1 1 0 0 1 1-1h5a3 3 0 0 1 3 3 3 3 0 0 1 3-3h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-5a3 3 0 0 0-3 1.5 3 3 0 0 0-3-1.5H4a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>{U.chip}</span>
        <div className="aq-head">
          <h1 className="aq-q">{T.q}</h1>
          {T.ctx ? <p className="aq-ctx">{T.ctx}</p> : null}
        </div>
        {Q.vis ? <div className="aq-vis" role="img" aria-label={T.alt || U.art}>{(typeof window !== 'undefined' && (window.__aqLang = L), Q.vis(L, T, ok))}</div> : null}
        <div className={'aq-opts' + (Q.mono ? ' is-mono' : '') + (T.opts.every((o) => String(o).length <= 14) ? ' is-short' : '') + (T.opts.every((o) => String(o).length <= 18) ? ' is-row' : '')} role="group" aria-label={T.q}>
          {T.opts.map((o, i) => {
            const on = sel === i;
            const st = checked && on ? (i === Q.correct ? ' is-ok' : ' is-bad') : on ? ' is-sel' : '';
            return (
              <button key={i} type="button" data-v={i} className={'aq-opt' + st} aria-pressed={on ? 'true' : 'false'} disabled={!answering || checked} onClick={() => setSel(i)}>
                <span className="aq-badge" aria-hidden="true">{AQ_LETTERS[i]}</span><span className="aq-txt">{o}</span>
              </button>
            );
          })}
        </div>
        {fb}
        {review ? <p className="aq-muted">{U.review}</p> : null}
      </div>
    </section>
  );
}

const AQ_CSS = `
.aq { box-sizing: border-box; display: flex; flex-direction: column; height: var(--aq-h, calc(100dvh - 80px)); overflow: hidden; width: 100%; color: #1E1B39; font-family: Inter, "Segoe UI", Roboto, system-ui, -apple-system, Arial, sans-serif; -webkit-text-size-adjust: 100%;
  background-color: #F4F5F7; background-image: radial-gradient(circle, #D5DAE1 1px, transparent 1.4px); background-size: 20px 20px; background-position: -10px -10px; }
.aq * { box-sizing: border-box; }
/* Экран теста — ровно в высоту окна, без прокрутки (заказчик, 13.11.2026). Картинка берёт оставшееся место. */
/* В CRM платформа рисует «Tekshirish» под тестом (≈ 80 px: отступы 12 + 24, кнопка 42) — тест оставляет ей место, иначе кнопка
   за краем и нужна прокрутка (валидатор IT, S07; 15.11.2026). В просмотрщике высоту задаёт QuizShell (--aq-h: 100%). */
.aq-main { display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; width: 100%; max-width: 760px; margin: 0 auto; padding: 16px 16px 12px; }
.aq-main > * { flex: none; }
.aq.is-tight .aq-vis { display: none; }
.aq-chip { align-self: flex-start; display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 14px; border-radius: 999px; background: #E1F5FF; color: #009BE7; font-size: 12px; font-weight: 600; white-space: nowrap; }
.aq-chip svg { width: 16px; height: 16px; flex: none; }
.aq-head { display: flex; flex-direction: column; margin-top: 16px; }
.aq-q { margin: 0; font-size: 22px; font-weight: 700; line-height: 1.3; color: #000; overflow-wrap: break-word; }
.aq-ctx { margin: 8px 0 0; font-size: 14px; font-weight: 500; line-height: 1.4; color: #6E6A85; overflow-wrap: break-word; }
/* Карточка промпта и сообщение — во всю ширину вариантов, по левому краю (заказчик, 14.11.2026). */
.aq-main > .aq-vis { flex: 0 1 auto; min-height: 0; overflow: hidden; display: flex; justify-content: center; align-items: flex-start; margin-top: 14px; }
.aq-opts { display: flex; flex-wrap: wrap; margin-top: 18px; }
.aq-opt { display: flex; align-items: center; width: 100%; min-height: 56px; margin: 5px 0; padding: 8px 16px; background: #fff; border: solid #E9E7EF; border-width: 2px 2px 4px; border-radius: 14px;
  font: inherit; font-size: 16px; font-weight: 500; line-height: 1.3; color: #1E1B39; text-align: left; cursor: pointer; -webkit-tap-highlight-color: transparent; touch-action: manipulation; }
.aq-opt:disabled { cursor: default; }
.aq-opt:not(:disabled):hover { border-color: #D5D2DE; }
.aq-badge { flex: 0 0 34px; width: 34px; height: 34px; margin-right: 14px; border-radius: 10px; background: #F4F4F7; color: #77738F; display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 700; }
.aq-txt { min-width: 0; flex: 1 1 auto; overflow-wrap: break-word; }
/* Варианты-код (тесты HTML и CSS, Q.mono): моноширинный шрифт, как в редакторе. */
.aq-opts.is-mono .aq-txt { font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: .9em; font-weight: 600; white-space: pre-wrap; }
.aq-opt.is-sel { background: #FFF2ED; border-color: #FA4F28; }
.aq-opt.is-sel .aq-badge { background: #FA4F28; color: #fff; }
.aq-opt.is-ok { background: #ECFAF5; border-color: #09B163; }
.aq-opt.is-ok .aq-badge { background: #09B163; color: #fff; }
.aq-opt.is-bad { background: #FFF1F1; border-color: #D93A3A; }
.aq-opt.is-bad .aq-badge { background: #D93A3A; color: #fff; }
.aq-muted { margin: 14px 0 0; font-size: 14px; color: #6E6A85; }
/* Отклик: «Barakalla!» / «Maslahat» — плашка под вариантами, как в тестах CRM (заказчик, 13.11.2026). */
.aq-fb { margin-top: 18px; border: 2px solid; border-radius: 20px; }
.aq-fb.is-ok { background: linear-gradient(180deg, #E9FAF1, #F5FCF8); border-color: #3DBE7A; }
.aq-fb.is-bad { background: linear-gradient(180deg, #FDE8E8, #FFF5F5); border-color: #E05252; }
.aq-fb-in { display: flex; align-items: center; gap: 14px; max-width: 760px; margin: 0 auto; padding: 14px 16px; }
.aq-fb-ic { flex: 0 0 36px; width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
.aq-fb-ic svg { width: 20px; height: 20px; }
.aq-fb.is-ok .aq-fb-ic { background: #22A060; }
.aq-fb.is-bad .aq-fb-ic { background: #D32F2F; }
.aq-fb-tx { flex: 1 1 auto; min-width: 0; }
.aq-fb-tx b { display: block; font-size: 18px; font-weight: 700; line-height: 1.2; }
.aq-fb.is-ok .aq-fb-tx b { color: #1F9D57; }
.aq-fb.is-bad .aq-fb-tx b { color: #C62828; }
.aq-fb-tx p { margin: 4px 0 0; font-size: 14.5px; font-weight: 500; line-height: 1.45; color: #1E1B39; }
/* Картинки: поле промпта, сайт, сообщение клиента. */
.aq-prompt { display: flex; flex-direction: column; gap: 8px; width: 100%; box-sizing: border-box; padding: 14px 16px; border-radius: 18px; background: #fff; box-shadow: 0 0 0 1px #E2E8F0, 0 6px 18px rgba(15, 23, 42, .06); }
.aq-pl { display: flex; align-items: center; gap: 8px; min-width: 0; }
.aq-pq { flex: none; padding: 2px 10px; border-radius: 999px; color: #fff; font-size: 12px; font-weight: 700; white-space: nowrap; }
.aq-pv { min-width: 0; padding: 2px 8px; border-radius: 6px; font-size: 15px; font-weight: 600; overflow-wrap: anywhere; }
.aq-pe { display: inline-block; min-width: 72px; padding: 0 10px; border: 1.5px dashed #CBD5E1; border-radius: 6px; color: #94A3B8; text-align: center; font-weight: 700; }
/* Окно браузера — как в уроках (Chrome). */
.aq-br { width: min(100%, 480px); border-radius: 10px; overflow: hidden; background: #DEE1E6; box-shadow: inset 0 0 0 1px #C7CBD1, 0 10px 26px rgba(15, 23, 42, .10); }
.aq-br-bar { display: flex; align-items: flex-end; gap: 6px; height: 31px; padding: 0 0 0 10px; }
.aq-br-tab { display: flex; align-items: center; gap: 7px; max-width: 62%; height: 25px; padding: 0 10px; border-radius: 8px 8px 0 0; background: #fff; color: #202124; font-size: 12px; font-weight: 500; }
.aq-br-fav { flex: none; width: 11px; height: 11px; border-radius: 3px; background: #E44D26; }
.aq-br-tt { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.aq-br-x { flex: none; position: relative; width: 9px; height: 9px; opacity: .6; }
.aq-br-x::before, .aq-br-x::after { content: ''; position: absolute; left: 4px; top: -1px; width: 1.5px; height: 11px; background: #202124; rotate: 45deg; }
.aq-br-x::after { rotate: -45deg; }
.aq-br-plus { position: relative; flex: none; align-self: center; width: 12px; height: 12px; margin-top: 4px; }
.aq-br-plus::before, .aq-br-plus::after { content: ''; position: absolute; left: 5px; top: 0; width: 2px; height: 12px; background: #5F6368; }
.aq-br-plus::after { rotate: 90deg; }
.aq-br-win { margin-left: auto; align-self: center; display: flex; align-items: center; gap: 14px; padding-right: 12px; margin-top: 2px; }
.aq-w-min { width: 10px; height: 1.5px; background: #202124; opacity: .8; }
.aq-w-max { width: 9px; height: 9px; border: 1px solid #202124; border-radius: 1px; opacity: .8; }
.aq-br-tool { display: flex; align-items: center; gap: 10px; height: 30px; padding: 0 10px; background: #fff; box-shadow: inset 0 -1px 0 #DADCE0; }
.aq-br-ar { flex: none; color: #5F6368; font-size: 15px; letter-spacing: 6px; line-height: 1; }
.aq-br-url { flex: 1; display: flex; align-items: center; gap: 7px; height: 21px; padding: 0 12px; border-radius: 999px; background: #F1F3F4; color: #202124; font-size: 12px; }
.aq-br-lock { flex: none; width: 9px; height: 9px; border-radius: 50%; box-shadow: inset 0 0 0 1.6px #5F6368; }
.aq-br-body { background: #fff; }
.aq-page { overflow: hidden; background: #F8FAFC; } /* сайт виден целиком — без прокрутки внутри окна */
.aq-scale { position: relative; overflow: hidden; }
/* Сайт — те же правила, что у сайта ИИ в уроках (aiSite). */
.aq-doc { transform-origin: 0 0; background-color: #F8FAFC; font-family: Inter, system-ui, sans-serif; color: #0F172A; text-align: left; }
.aq-doc .nav { display: flex; justify-content: space-between; align-items: center; padding: 14px 32px; background-color: white; box-shadow: 0 1px 0 #E2E8F0; }
.aq-doc .logo { font-weight: 800; font-size: 18px; color: var(--c2); }
.aq-doc .links { display: flex; gap: 22px; font-size: 14px; color: #475569; }
.aq-doc .navbtn { background-color: var(--c); color: white; padding: 8px 14px; border-radius: 999px; font-size: 13px; font-weight: 700; }
.aq-doc .hero { padding: 34px 28px; background-image: linear-gradient(135deg, var(--c), var(--c2)); color: white; text-align: center; }
.aq-doc .badge { display: inline-block; padding: 5px 14px; border-radius: 999px; background-color: rgba(255, 255, 255, 0.2); font-size: 13px; font-weight: 600; }
.aq-doc .title { margin: 10px 0 8px; font-size: 38px; font-weight: 800; line-height: 1.1; }
.aq-doc .sub { margin: 0 0 16px; font-size: 17px; opacity: 0.92; }
.aq-doc .cta { background-color: white; color: var(--c2); padding: 12px 24px; border: none; border-radius: 12px; font: inherit; font-size: 17px; font-weight: 800; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.18); }
.aq-doc .cards { display: flex; gap: 14px; padding: 18px 28px 6px; }
.aq-doc .card { flex: 1; background-color: white; border-radius: 16px; padding: 14px; box-shadow: 0 6px 18px rgba(15, 23, 42, 0.08); }
.aq-doc .ic { font-size: 28px; }
.aq-doc .ch { margin: 8px 0 4px; font-size: 18px; font-weight: 700; }
.aq-doc .cp { margin: 0; font-size: 14px; color: #64748B; }
.aq-doc .goal { margin: 14px 28px 6px; padding: 16px 18px; border-radius: 18px; background-color: var(--bg); }
.aq-doc .gh { margin: 0 0 12px; font-size: 22px; font-weight: 800; color: var(--c2); }
.aq-doc .inp { background-color: white; border: 1px solid #CBD5E1; border-radius: 10px; padding: 11px 14px; color: #94A3B8; margin: 0 0 10px; font-size: 15px; }
.aq-doc .btn2 { background-color: var(--c); color: white; padding: 12px 22px; border: none; border-radius: 10px; font: inherit; font-size: 15px; font-weight: 700; }
.aq-doc .foot { padding: 14px 28px; color: #64748B; font-size: 13px; text-align: center; }
.aq-br.is-phone { width: min(100%, 300px); }
.aq-br.is-compact .aq-br-bar { display: none; }   /* тесно на телефоне — без полосы вкладки, всё место сайту */
.aq-doc { position: relative; }
.aq-doc .cards .card, .aq-doc .it, .aq-doc .goal { border-radius: var(--rad); }
.aq-doc.sh-big .card, .aq-doc.sh-big .it { box-shadow: 0 18px 40px rgba(15, 23, 42, 0.22); }
.aq-doc.sh-none .card, .aq-doc.sh-none .it { box-shadow: none; border: 2px solid #CBD5E1; }
.aq-doc.has-hero .hero { background-image: var(--hero); }
.aq-doc.has-btn .navbtn, .aq-doc.has-btn .btn2, .aq-doc.has-btn .cta { background-color: var(--btn); color: var(--btnfg); }
.aq-doc.is-dark { background-color: #0B1020; color: #E2E8F0; }
.aq-doc.is-dark .nav { background-color: #0F172A; box-shadow: 0 1px 0 #1E293B; }
.aq-doc.is-dark .links { color: #94A3B8; }
.aq-doc.is-dark .card, .aq-doc.is-dark .it { background-color: #111827; color: #E2E8F0; }
.aq-doc.is-dark .foot { color: #64748B; }
.aq-doc .burger { font-size: 26px; color: var(--c2); }
.aq-doc.is-dark .burger { color: #E2E8F0; }
.aq-doc .cta-w { position: relative; display: inline-block; }
.aq-doc .cta.is-big { padding: 30px 64px; font-size: 30px; }
.aq-doc .cur { position: absolute; right: -34px; bottom: -34px; width: 40px; height: 40px; }
.aq-doc .cur svg { width: 40px; height: 40px; filter: drop-shadow(0 2px 3px rgba(0, 0, 0, .35)); }
.aq-doc .cur .ring { position: absolute; left: -14px; top: -14px; width: 36px; height: 36px; border-radius: 50%; border: 4px solid #FBBF24; }
.aq-doc .hero { position: relative; }
.aq-doc .sale { position: absolute; left: 24px; top: 20px; padding: 8px 16px; border-radius: 12px; background-color: #DC2626; color: white; font-size: 22px; font-weight: 800; rotate: -6deg; }
.aq-doc .info { position: relative; display: flex; flex-wrap: wrap; gap: 10px 22px; justify-content: center; padding: 14px 24px; background-color: white; box-shadow: 0 1px 0 #E2E8F0; font-size: 16px; font-weight: 600; color: #0F172A; }
.aq-doc .info .is-guess { color: #64748B; }
.aq-doc .blk { position: relative; margin: 14px 28px 4px; }
.aq-doc .bh { margin: 0 0 8px; font-size: 20px; font-weight: 800; color: var(--c2); }
.aq-doc.is-dark .bh { color: var(--c); }
.aq-doc .row3 { display: flex; flex-wrap: wrap; gap: 12px; }
.aq-doc .it { flex: 1; background-color: white; padding: 10px 14px; box-shadow: 0 4px 14px rgba(15, 23, 42, 0.07); font-size: 15px; font-weight: 600; }
.aq-doc .it .ic { font-size: 26px; margin-bottom: 2px; }
.aq-doc .wide { flex-basis: 100%; }
.aq-doc .pr { margin: 4px 0 0; font-size: 20px; font-weight: 800; color: var(--c2); }
.aq-doc .tx { display: inline-block; margin-left: 8px; padding: 2px 9px; border-radius: 999px; background-color: #475569; color: white; font-size: 13px; font-weight: 700; font-style: normal; vertical-align: middle; }
.aq-doc .pin { position: absolute; right: 10px; top: 10px; z-index: 3; padding: 4px 12px; border-radius: 999px; color: white; font-size: 16px; font-weight: 800; font-style: normal; white-space: nowrap; box-shadow: 0 3px 8px rgba(0, 0, 0, .2); }
.aq-doc .cta-w .pin { right: auto; left: calc(100% + 14px); top: 50%; translate: 0 -50%; }
.aq-doc .info .pin { top: 50%; translate: 0 -50%; }
.aq-doc .popup { position: absolute; left: 20px; bottom: 20px; z-index: 2; display: flex; flex-direction: column; gap: 8px; width: 250px; padding: 16px; border-radius: 16px; background-color: white; box-shadow: 0 16px 40px rgba(15, 23, 42, .3); font-size: 15px; }
.aq-doc .popup .pin { top: -16px; }
.aq-doc .popup .inp { margin: 0; }
.aq-doc .chat { position: absolute; right: 20px; bottom: 20px; z-index: 2; width: 62px; height: 62px; border-radius: 50%; background-color: #16A34A; display: flex; align-items: center; justify-content: center; font-size: 30px; box-shadow: 0 10px 24px rgba(0, 0, 0, .25); }
.aq-doc .toast { display: block; width: fit-content; margin: 16px auto 0; padding: 12px 22px; border-radius: 14px; background-color: #0F172A; color: white; font-size: 17px; font-weight: 700; white-space: nowrap; box-shadow: 0 12px 28px rgba(0, 0, 0, .3); }
.aq-doc .bottom { padding: 14px 18px; background-color: rgba(255, 255, 255, .95); box-shadow: 0 -1px 0 #E2E8F0; }
.aq-doc .bottom span { display: block; padding: 14px; border-radius: 12px; background-color: var(--c); color: white; text-align: center; font-size: 17px; font-weight: 800; }
.aq-doc.is-m .blk { margin: 12px 20px 4px; } .aq-doc.is-m .it { flex: 1 1 28%; padding: 12px 14px; }
.aq-doc.is-m .links { display: none; } .aq-doc.is-m .nav { padding: 12px 18px; } .aq-doc.is-m .hero { padding: 28px 20px; } .aq-doc.is-m .title { font-size: 32px; }
.aq-doc.is-m .cards { gap: 10px; padding: 14px 20px 4px; } .aq-doc.is-m .card { padding: 12px; } .aq-doc.is-m .ch { font-size: 16px; } .aq-doc.is-m .cp { font-size: 13px; } .aq-doc.is-m .goal { margin: 12px 20px 6px; } .aq-doc.is-m .btn2 { white-space: nowrap; }
.aq-msg { display: flex; flex-direction: column; gap: 4px; width: 100%; box-sizing: border-box; padding: 12px 16px; border-radius: 18px 18px 18px 4px; background: #fff; box-shadow: 0 0 0 1px #E2E8F0, 0 6px 18px rgba(15, 23, 42, .06); }
.aq-msg b { font-size: 11px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: #7C3AED; }
.aq-msg span { font-size: 15px; font-weight: 600; line-height: 1.4; color: #1E1B39; }
/* Ноутбук: варианты по два в ряд, вопрос крупнее, строка контекста — над вопросом (как в макете). */
@media (min-width: 720px) {
  .aq-main { padding: 28px 24px 20px; }
  .aq-chip { height: 34px; padding: 0 16px; font-size: 13px; }
  .aq-head { flex-direction: column-reverse; margin-top: 18px; }
  .aq-ctx { margin: 0 0 6px; font-size: 16px; }
  .aq-q { font-size: 28px; line-height: 1.3; letter-spacing: -.3px; color: #1E1B39; }
  .aq-main > .aq-vis { margin-top: 20px; }
  .aq-opts { margin: 18px -6px -6px; }
  .aq-opt { width: calc(50% - 12px); margin: 6px; min-height: 64px; font-size: 18px; border-radius: 16px; }
  .aq-fb-in { padding: 18px 24px; }
}
/* Телефон: плотнее, окно сайта — без адресной строки и кнопок окна (как в уроках модуля на телефоне). */
@media (max-width: 719px) {
  .aq-br-tool, .aq-br-win, .aq-br-plus { display: none; }
  .aq-chip { height: 28px; padding: 0 12px; font-size: 11.5px; }
  .aq-head { margin-top: 10px; }
  .aq-q { font-size: 19px; line-height: 1.28; }
  .aq-ctx { margin-top: 4px; font-size: 13.5px; line-height: 1.35; }
  .aq-main > .aq-vis { margin-top: 10px; }
  .aq-opts { margin-top: 10px; }
  .aq-opt { min-height: 46px; margin: 3px 0; padding: 6px 12px; font-size: 15px; border-radius: 12px; }
  .aq-badge { flex-basis: 28px; width: 28px; height: 28px; margin-right: 10px; font-size: 13px; border-radius: 8px; }
  /* Короткие варианты (до 14 знаков: теги, свойства — тесты HTML и CSS) — по два в ряд, чтобы картинке осталось место. */
  .aq-opts.is-short { gap: 0 8px; }
  .aq-opts.is-short .aq-opt { width: calc(50% - 4px); }
  .aq-fb { margin-top: 10px; border-radius: 16px; }
  .aq-fb-in { padding: 10px 12px; gap: 10px; }
  .aq-fb-ic { flex-basis: 30px; width: 30px; height: 30px; }
  .aq-fb-tx b { font-size: 16px; }
  .aq-fb-tx p { margin-top: 2px; font-size: 13.5px; line-height: 1.35; }
  .aq-prompt { padding: 10px 12px; gap: 6px; }
  .aq-msg { padding: 10px 14px; }
  .aq-msg span { font-size: 14px; }
}
@media (max-width: 719px) and (max-height: 680px) {
  .aq-main { padding-top: 12px; }
  .aq-q { font-size: 17.5px; }
  .aq-ctx { font-size: 13px; }
  .aq-opt { min-height: 42px; margin: 2px 0; padding: 5px 10px; font-size: 14px; }
  .aq-badge { flex-basis: 26px; width: 26px; height: 26px; margin-right: 9px; font-size: 12.5px; }
}

/* Ноутбук с низким окном (в LMS при 100%: шапка платформы сверху, её панель снизу; 17.11.2026) — плотнее, код не прячется. */
.aq.is-low .aq-main { padding: 12px 24px 10px; }
.aq.is-low .aq-chip { display: none; }
.aq.is-low .aq-head { margin-top: 0; }
.aq.is-low .aq-q { font-size: 24px; }
.aq.is-low .aq-ctx { margin-bottom: 4px; font-size: 15px; }
.aq.is-low .aq-main > .aq-vis { margin-top: 12px; }
.aq.is-low .aq-opts { margin-top: 8px; }
.aq.is-low .aq-opt { min-height: 50px; margin: 4px 6px; padding: 6px 14px; font-size: 17px; }
.aq.is-low .aq-opts.is-row .aq-opt { width: calc(25% - 12px); }
.aq.is-low .aq-fb { margin-top: 10px; border-radius: 16px; }
.aq.is-low .aq-fb-in { padding: 10px 18px; }
.aq.is-low.is-done .aq-ctx { display: none; }
.aq.is-low.is-done .aq-main { padding-bottom: 4px; }
.aq.is-low.is-done .aq-fb-in { padding: 8px 18px; }
.aq.is-low.is-done .aq-main > .aq-vis { margin-top: 8px; }
/* Совсем тесно (панель с монетами): картинка уже спрятана — из вариантов остаётся только выбранный. */
.aq.is-low.is-done.is-slim .aq-opt:not(.is-ok):not(.is-bad) { display: none; }
.aq.is-low.is-done.is-slim .aq-opt { width: calc(100% - 12px); }
`;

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

// ТЕСТЫ К ТЕМЕ 2 «Как бот понимает: команды и кнопки» (урок 1, часть 2 курса «Telegram-бот», 16.12.2026) — 5 вопросов.
// Тема: бот понимает только слова из правил; команда — с косой чертой; «Меню» — список команд; кнопка отправляет свою надпись;
// кнопке тоже нужно правило. Верные ответы: A, B, B, C, A.
const SLUG = 'chto-takoe-bot';
const TQ_ROBOT = { name: { uz: 'Robot klubi', ru: 'Робот-клуб', en: 'Robot Club' }, pic: 'robot' };
const TQ_NONE = { t: { uz: "Kechirasiz, tushunmadim. /help buyrug'ini yuboring.", ru: 'Извини, не понял. Отправь команду /help.', en: 'Sorry, I didn’t understand. Send the /help command.' } };
const TQ_R2 = [['/start', { uz: 'salom va tugmalar', ru: 'привет и кнопки', en: 'hello and buttons' }], ['/help', { uz: "buyruqlar ro'yxati", ru: 'список команд', en: 'list of commands' }],
  ['/jadval', { uz: 'darslar jadvali', ru: 'расписание', en: 'class times' }], [{ uz: 'Narxlar', ru: 'Цены', en: 'Prices' }, { uz: 'narx', ru: 'цена', en: 'price' }]];
const QS = [
  { id: 'telegram-01q2t1', target: 'telegram-01q2', ptype: 'Telegram', hl: { m: [0] }, tag: 'only-rules', correct: 0,
    chat: Object.assign({}, TQ_ROBOT, { msgs: [{ me: true, t: { uz: 'Salom, qalaysan?', ru: 'Привет, как дела?', en: 'Hi, how are you?' } }, Object.assign({ t: '___', real: TQ_NONE })] }),
    rules: { rows: TQ_R2, none: true },
    uz: { ctx: "Robot klubi botiga oddiy gap yozildi.", q: "Bot «Salom, qalaysan?» gapiga nima deydi?",
      opts: ["«Kechirasiz, tushunmadim. /help yuboring»", "«Yaxshi, rahmat! O'zingiz-chi, ishlar qalay?»", "Salom beradi va darslar jadvalini yuboradi", "Hech narsa demaydi, jim turib qoladi"],
      ok: "To'g'ri! Bu gap qoidalarda yo'q, shuning uchun «boshqa hammasi» qoidasi ishladi: «tushunmadim».", hint: "Qoidalarda «Salom, qalaysan» bormi? Yo'q bo'lsa, qaysi qator ishlaydi?", alt: "Robot klubi boti bilan chat va qoidalar" },
    ru: { ctx: 'Боту Робот-клуба написали обычную фразу.', q: "Что бот ответит на «Привет, как дела?»?",
      opts: ["«Извини, не понял. Отправь /help»", "«Хорошо, спасибо! А у тебя как?»", "Поздоровается и пришлёт расписание", "Ничего не скажет, просто промолчит"],
      ok: 'Верно! Этой фразы нет в правилах, поэтому сработала строка «всё остальное»: «не понял».', hint: 'Есть ли в правилах «Привет, как дела»? Если нет, какая строка сработает?', alt: 'Чат с ботом Робот-клуба и правила' },
    en: { ctx: 'Someone wrote an ordinary phrase to the Robot club bot.', q: 'What will the bot answer to "Hi, how are you?"?',
      opts: ["\"Sorry, I didn’t understand. Send /help\"", "\"Fine, thanks! And how are you?\"", "It says hi and sends the class times", "Nothing, it just stays silent"],
      ok: 'Right! This phrase isn’t in the rules, so the "anything else" line worked: "didn’t understand".', hint: 'Is "Hi, how are you" in the rules? If not, which line works?', alt: 'A chat with the Robot club bot and its rules' } },
  { id: 'telegram-01q2t2', target: 'telegram-01q2', ptype: 'Telegram', hl: { m: [0] }, tag: 'slash', correct: 1,
    chat: Object.assign({}, TQ_ROBOT, { msgs: [{ me: true, t: 'start' }, TQ_NONE] }),
    rules: { rows: TQ_R2, none: true },
    uz: { ctx: "Qaytadan boshlash uchun botga start deb yozishdi.", q: "Bot nega start so'ziga salom bermadi?",
      opts: ["Bot buzildi, uni qaytadan yaratish kerak", "Qiya chiziqsiz start oddiy so'z, bunday qoida yo'q", "Bot kechasi uxlaydi, faqat kunduzi javob beradi", "start'ni katta harflar bilan yozish kerak edi"],
      ok: "Aynan! Buyruq qiya chiziq bilan boshlanadi: /start. Chiziqsiz bu oddiy so'z.", hint: "Qoidalardagi start bilan yozilgan start'ni solishtiring. Boshida nima yetishmayapti?", alt: "start yozilgan chat va qoidalar" },
    ru: { ctx: "Чтобы начать с начала, боту написали start.", q: "Почему бот не поздоровался на «start»?",
      opts: ["Бот сломался, его надо создать заново", "Без косой черты start — просто слово", "Бот ночью спит и отвечает только днём", "start надо было писать заглавными буквами"],
      ok: 'Именно! Команда начинается с косой черты: /start. Без неё это обычное слово.', hint: 'Сравни start в правилах и в сообщении. Чего не хватает в начале?', alt: 'Чат со словом start и правила' },
    en: { ctx: "To start over, someone wrote start to the bot.", q: 'Why didn’t the bot say hello to "start"?',
      opts: ["The bot broke, it must be created again", "Without the slash, start is just a word", "The bot sleeps at night and answers only by day", "start had to be typed in capital letters"],
      ok: 'Exactly! A command begins with a slash: /start. Without it, it’s a plain word.', hint: 'Compare start in the rules and in the message. What is missing at the beginning?', alt: 'A chat with the word start and the rules' } },
  { id: 'telegram-01q2t3', target: 'telegram-01q2', ptype: 'Telegram', hl: { k: [[0, 1]] }, tag: 'button-sends-text', correct: 1,
    chat: Object.assign({}, TQ_ROBOT, { msgs: [{ t: { uz: "Salom! Men Robot klubi botiman. Pastdagi tugmalarni bosing yoki /help deb yozing.", ru: 'Привет! Я бот Робот-клуба. Нажимай кнопки внизу или напиши /help.', en: 'Hi! I’m the Robot club bot. Tap the buttons below or write /help.' } }],
      kb: [[{ uz: 'Jadval', ru: 'Расписание', en: 'Schedule' }, { uz: 'Narxlar', ru: 'Цены', en: 'Prices' }, { uz: 'Manzil', ru: 'Адрес', en: 'Address' }]] }),
    uz: { ctx: "Chat pastida klaviatura o'rnida tugmalar turibdi.", q: "Narxlar tugmasini bossangiz nima bo'ladi?",
      opts: ["Narxlar yozilgan alohida sayt Telegram ichida ochiladi", "Chatga «Narxlar» so'zi ketadi, bot uning qoidasini topadi", "Bot narxni o'zi o'ylab topib, javob yozadi", "Botning hamma buyruqlari ro'yxati pastdan ochiladi"],
      ok: "To'g'ri! Tugma botga o'z yozuvini yuboradi. Bot esa shu so'zga qoida qidiradi.", hint: "Tugmani bosish — uning yozuvini yozib yuborish bilan bir xil. Bot keyin nima qiladi?", alt: "Pastida tugmalari bor chat" },
    ru: { ctx: 'Внизу чата вместо клавиатуры стоят кнопки.', q: 'Что будет, если нажать «Цены»?',
      opts: ["Внутри Telegram откроется отдельный сайт с ценами", "В чат уйдёт слово «Цены», бот найдёт его правило", "Бот сам придумает цену и напишет ответ", "Снизу откроется список всех команд бота"],
      ok: 'Верно! Кнопка отправляет боту свою надпись. А бот ищет правило для этого слова.', hint: 'Нажать кнопку — то же, что написать и отправить её надпись. Что бот делает потом?', alt: 'Чат с кнопками внизу' },
    en: { ctx: 'At the bottom of the chat there are buttons instead of the keyboard.', q: 'What happens if you tap Prices?',
      opts: ["A separate price website opens inside Telegram", "The word “Prices” goes to the chat, the bot finds its rule", "The bot makes up the price itself and writes back", "A list of all the bot’s commands opens at the bottom"],
      ok: 'Right! A button sends the bot its own label. Then the bot looks for a rule for that word.', hint: 'Tapping a button is the same as typing and sending its label. What does the bot do next?', alt: 'A chat with buttons at the bottom' } },
  { id: 'telegram-01q2t4', target: 'telegram-01q2', ptype: 'Telegram', tag: 'menu-list', correct: 2,
    chat: Object.assign({}, TQ_ROBOT, { msgs: [{ t: { uz: "Salom! Men Robot klubi botiman. Buyruqni tanlang.", ru: 'Привет! Я бот Робот-клуба. Выбери команду.', en: 'Hi! I’m the Robot club bot. Choose a command.' } }], mbtn: '___' }),
    uz: { ctx: "Robot klubi boti buyruq tanlashni so'rayapti.", q: "Buyruqlarni unutsangiz, ularni qayerdan ko'rasiz?",
      opts: ["Botni biladigan do'stdan so'rayman", "Bot javob berguncha so'zlarni tanlab yozaman", "Yozish maydoni yonidagi Menyu tugmasini bosaman", "Botga «qanday buyruqlar bor?» deb yozaman"],
      ok: "Ha! Menyu tugmasi buyruqlar ro'yxatini ochadi. Buyruqni yodlash shart emas.", hint: "Yozish maydonining chap tomonida ko'k tugma bor. U nimani ochadi?", alt: "Yozish maydoni yonida yashirin tugma" },
    ru: { ctx: "Бот Робот-клуба просит выбрать команду.", q: "Где посмотреть команды бота, если забыл их?",
      opts: ['Спрошу у друга, который знает бота', 'Буду писать слова, пока бот не ответит', 'Нажму кнопку «Меню» у поля ввода', 'Напишу боту «какие есть команды?»'],
      ok: 'Да! «Меню» открывает список команд. Запоминать их не нужно.', hint: 'Слева от поля ввода есть синяя кнопка. Что она открывает?', alt: 'Скрытая кнопка у поля ввода' },
    en: { ctx: "The Robot club bot asks you to choose a command.", q: "You forgot the bot’s commands. Where can you see them?",
      opts: ['I’ll ask a friend who knows the bot', 'I’ll type words until the bot answers', 'I’ll tap the Menu button by the input field', 'I’ll write "what commands are there?"'],
      ok: 'Yes! Menu opens the list of commands. You don’t need to remember them.', hint: 'There is a blue button to the left of the input field. What does it open?', alt: 'A hidden button by the input field' } },
  { id: 'telegram-01q2t5', target: 'telegram-01q2', ptype: 'Telegram', hl: { m: [0], k: [[0, 2]] }, tag: 'button-needs-rule', correct: 0,
    chat: Object.assign({}, TQ_ROBOT, { msgs: [{ me: true, t: { uz: 'Manzil', ru: 'Адрес', en: 'Address' } }, TQ_NONE],
      kb: [[{ uz: 'Jadval', ru: 'Расписание', en: 'Schedule' }, { uz: 'Narxlar', ru: 'Цены', en: 'Prices' }, { uz: 'Manzil', ru: 'Адрес', en: 'Address' }]] }),
    rules: { rows: TQ_R2, none: true },
    uz: { ctx: "Chat pastida uchta tugma, yonida — bot qoidalari.", q: "Manzil tugmasiga bot nega «tushunmadim» dedi?",
      opts: ["Bu tugma uchun qoida yo'q", "Tugmani ikki marta bosish kerak edi", "Manzil sir, bot uni aytmaydi", "Tugma /manzil buyrug'ini qiya chiziq bilan yubordi"],
      ok: "Topdingiz! Tugma ham faqat qoida bo'lsa ishlaydi. Qoida qo'shsak, bot manzilni aytadi.", hint: "Qoidalarni o'qing. «Manzil» so'zi uchun qator bormi?", alt: "Manzil tugmasi va qoidalar" },
    ru: { ctx: "Внизу чата три кнопки, рядом — правила бота.", q: "Почему на кнопку «Адрес» бот сказал «не понял»?",
      opts: ['Для этой кнопки нет правила', 'Кнопку надо было нажать два раза', 'Адрес — секрет, бот его не говорит', 'Кнопка отправила команду /adres с косой чертой'],
      ok: 'Точно! Кнопка тоже работает, только если есть правило. Добавим правило — бот назовёт адрес.', hint: 'Прочитай правила. Есть ли строка для слова «Адрес»?', alt: 'Кнопка «Адрес» и правила' },
    en: { ctx: "Three buttons under the chat, the bot rules next to it.", q: 'Why did the bot say "didn’t understand" to Address?',
      opts: ['There is no rule for this button', 'The button had to be tapped twice', 'The address is secret, the bot won’t tell it', 'The button sent the /address command with a slash'],
      ok: 'Found it! A button works only if there is a rule for it. Add a rule and the bot will give the address.', hint: 'Read the rules. Is there a line for the word "Address"?', alt: 'The Address button and the rules' } }
];

tqAutoVis(QS);
export default function TelegramTest01Q2t1(props) { return <><style>{TQ_CSS}</style><AqTest Q={QS[0]} {...props} /></>; }
